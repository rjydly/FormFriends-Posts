"""Client mínim de l'API de Gemini (Google AI Studio) per REST.

- Tria el model per ordre de preferència entre els que la teva clau pot fer servir (ListModels),
  i si un falla (no disponible, quota exhaurida, error del servidor) salta al següent.
- Demana sempre el màxim de tokens de sortida que el model declara (outputTokenLimit).
- Si la resposta es talla per límit de sortida (finishReason MAX_TOKENS), li demana que continuï
  exactament on s'ha aturat i enganxa els trossos.
"""
import base64
import os
import re
import time
import wave

import requests

API = "https://generativelanguage.googleapis.com/v1beta"
CONTINUE = ("Your previous answer was cut off by the output limit. Continue EXACTLY where it stopped, "
            "starting with the very next character. Do not repeat anything, do not add explanations, "
            "do not open or close code fences.")
WAITS = (60, 180, 300, 600, 900)  # si TOTS els models fallen per saturació: esperes (s) abans de tornar a començar
HOLD_FLASH = 3  # amb hold_flash=True, quantes d'aquestes esperes es fan abans d'acceptar un model Flash
RETRIABLE = {404, 408, 429, 500, 502, 503, 504}
VARIANT_WORDS = ("tts", "image", "live", "audio", "embedding", "vision", "robotics", "computer-use")


class GeminiError(Exception):
    pass


def _norm(s):
    return re.sub(r"[^a-z0-9.]", "", s.lower().replace("models/", ""))


def _short(m):
    return m["name"].split("/", 1)[-1]


class Gemini:
    def __init__(self, api_key):
        self.s = requests.Session()
        self.s.headers["x-goog-api-key"] = api_key
        self._models = None
        self.usage = []  # una entrada per crida: etapa, model, tokens

    # ---------- models ----------
    def models(self):
        if self._models is None:
            out, token = [], None
            while True:
                params = {"pageSize": 1000}
                if token:
                    params["pageToken"] = token
                r = self.s.get(f"{API}/models", params=params, timeout=60)
                if r.status_code != 200:
                    raise GeminiError(f"ListModels ha fallat ({r.status_code}): {r.text[:300]}")
                d = r.json()
                out += d.get("models", [])
                token = d.get("nextPageToken")
                if not token:
                    break
            self._models = [m for m in out if "generateContent" in m.get("supportedGenerationMethods", [])]
        return self._models

    def resolve(self, prefs, tts=False):
        """Models disponibles, en l'ordre de `prefs`. Accepta l'id ('gemini-4-hydrogen') o el nom ('Gemini 4 Hydrogen')."""
        pool = [m for m in self.models() if ("tts" in _short(m).lower()) == tts]
        chosen = []
        for p in prefs:
            want = _norm(p)
            if not want:
                continue
            exact = [m for m in pool if want in (_norm(_short(m)), _norm(m.get("displayName", "")))]
            if not exact:
                fuzzy = [m for m in pool if want in _norm(_short(m)) or want in _norm(m.get("displayName", ""))]
                if not tts:
                    fuzzy = [m for m in fuzzy if not any(w in _short(m).lower() for w in VARIANT_WORDS)]
                exact = sorted(fuzzy, key=lambda m: len(_short(m)))[:1]
            for m in exact:
                if m not in chosen:
                    chosen.append(m)
        return chosen

    def available_names(self, tts=False):
        return sorted(_short(m) for m in self.models() if ("tts" in _short(m).lower()) == tts)

    # ---------- text ----------
    def generate(self, stage, prefs, system, prompt, json_mode=False, temperature=0.9, max_continuations=4,
                 history=None, images=None, waits=WAITS, hold_flash=False):
        """Retorna (text, nom_del_model). Prova els models de `prefs` en ordre.
        `history` = [(prompt, resposta), ...]: torns anteriors del mateix xat.
        `images` = [(etiqueta, bytes_jpeg), ...]: imatges que acompanyen el prompt."""
        models = self.resolve(prefs)
        if not models:
            raise GeminiError(f"Cap dels models {prefs} és disponible per a aquesta clau. "
                              f"Disponibles: {', '.join(self.available_names())}")
        strong = [m for m in models if "flash" not in _short(m)] if hold_flash else []
        pool, waits, rounds = strong or models, list(waits), 0
        while True:
            errors, busy = [], False
            for m in pool:
                try:
                    return self._try_model(stage, m, errors, system, prompt, json_mode, temperature, max_continuations, history, images)
                except _Retry as e:
                    busy = busy or e.busy
            if pool is not models and (not busy or not waits or rounds >= HOLD_FLASH):
                print(f"[gemini] {stage}: els models bons no responen; ara accepto també Flash")
                pool = models
                continue
            if not busy or not waits:  # la quota exhaurida (429) no s'arregla esperant uns minuts
                break
            wait, rounds = waits.pop(0), rounds + 1
            print(f"[gemini] {stage}: models saturats; espero {wait}s i torno a començar")
            time.sleep(wait)
        raise GeminiError(f"{stage}: tots els models han fallat:\n" + "\n".join(errors))

    def _try_model(self, stage, m, errors, system, prompt, json_mode, temperature, max_continuations, history, images):
        for attempt in range(2):
            try:
                return self._generate_one(stage, m, system, prompt, json_mode, temperature, max_continuations, history, images), _short(m)
            except _Retry as e:
                errors.append(f"{_short(m)}: {e}")
                print(f"[gemini] {stage}: {_short(m)} ha fallat ({e})")
                if e.wait and e.wait <= 65 and attempt == 0:
                    print(f"[gemini] espero {e.wait:.0f}s i ho torno a provar")
                    time.sleep(e.wait)
                    continue
                raise

    def _post(self, model, body):
        try:
            r = self.s.post(f"{API}/{model['name']}:generateContent", json=body, timeout=1800)
        except requests.RequestException as e:
            raise _Retry(f"error de connexió: {e}", None, busy=True)
        if r.status_code in RETRIABLE:
            wait = None
            m = re.search(r'"retryDelay":\s*"(\d+(?:\.\d+)?)s"', r.text)
            if m:
                wait = float(m.group(1)) + 1
            quota = ", ".join(sorted(set(re.findall(r'"quotaId":\s*"([^"]+)"', r.text))))  # quin límit s'ha acabat
            raise _Retry(f"HTTP {r.status_code}: {quota or r.text[:300]}", wait, busy=r.status_code >= 500)
        if r.status_code != 200:
            raise GeminiError(f"{_short(model)} HTTP {r.status_code}: {r.text[:500]}")
        return r.json()

    def _generate_one(self, stage, model, system, prompt, json_mode, temperature, max_continuations, history=None, images=None):
        limit = int(model.get("outputTokenLimit") or 8192)
        cfg = {"maxOutputTokens": limit, "temperature": temperature}
        if json_mode:
            cfg["responseMimeType"] = "application/json"
        # Gemini 3 o posterior: pensament al màxim. Els anteriors no accepten thinkingLevel.
        if not re.match(r"gemini-[12]\b", _short(model)):
            cfg["thinkingConfig"] = {"thinkingLevel": os.environ.get("GEMINI_THINKING_LEVEL") or "XHIGH"}
        contents = []
        for asked, answered in history or []:
            contents += [{"role": "user", "parts": [{"text": asked}]}, {"role": "model", "parts": [{"text": answered}]}]
        parts = []
        for label, jpeg in images or []:
            parts += [{"text": label}, {"inlineData": {"mimeType": "image/jpeg", "data": base64.b64encode(jpeg).decode()}}]
        contents.append({"role": "user", "parts": parts + [{"text": prompt}]})
        full = ""
        i = 0
        while True:
            body = {"systemInstruction": {"parts": [{"text": system}]}, "contents": contents, "generationConfig": cfg}
            try:
                d = self._post(model, body)
            except GeminiError as e:
                if "thinking" in str(e).lower() and self._lower_thinking(cfg, model, "no l'accepta"):
                    continue
                raise
            if d.get("promptFeedback", {}).get("blockReason"):
                raise GeminiError(f"{stage}: prompt bloquejat ({d['promptFeedback']['blockReason']})")
            cands = d.get("candidates") or []
            if not cands:
                raise _Retry(f"resposta sense candidats: {str(d)[:300]}", None)
            c = cands[0]
            text = "".join(p.get("text", "") for p in c.get("content", {}).get("parts", []) if not p.get("thought"))
            u = d.get("usageMetadata", {})
            self.usage.append({
                "stage": stage if i == 0 else f"{stage} (continuació {i})",
                "model": _short(model),
                "input": u.get("promptTokenCount", 0),
                "output": u.get("candidatesTokenCount", 0),
                "thinking": u.get("thoughtsTokenCount", 0),
                "limit": limit,
                "level": cfg.get("thinkingConfig", {}).get("thinkingLevel", ""),
                "finish": c.get("finishReason"),
            })
            if c.get("finishReason") == "MAX_TOKENS" and not text.strip():
                # tot el límit de sortida se n'ha anat pensant: no hi ha res per continuar
                if self._lower_thinking(cfg, model, "ha gastat tot el límit pensant"):
                    continue
                raise _Retry("tot el límit de sortida gastat pensant", None)
            full += text
            if c.get("finishReason") != "MAX_TOKENS":
                break
            if i == max_continuations:
                raise _Retry(f"encara tallat després de {max_continuations} continuacions", None)
            print(f"[gemini] {stage}: tallat pel límit de {limit} tokens, demano continuació {i + 1}")
            contents += [{"role": "model", "parts": [{"text": text}]},
                         {"role": "user", "parts": [{"text": CONTINUE}]}]
            i += 1
        if c.get("finishReason") not in (None, "STOP", "MAX_TOKENS"):
            raise _Retry(f"finishReason={c.get('finishReason')}", None)
        return full

    @staticmethod
    def _lower_thinking(cfg, model, why):
        t = cfg.get("thinkingConfig")
        if not t or t["thinkingLevel"] != "XHIGH":
            return False
        t["thinkingLevel"] = "HIGH"
        print(f"[gemini] {_short(model)}: pensament XHIGH {why}; faig servir HIGH")
        return True

    # ---------- veu ----------
    def tts(self, prefs, text, voice, out_wav, style=""):
        """`text` es llegeix tal qual. L'estil va a part (speechMetadata.style): si anés dins del text, el model el
        podria llegir en veu alta. Els TTS anteriors al 3.8 no tenen aquest camp i llegeixen sense estil."""
        models = self.resolve(prefs, tts=True) if prefs else []
        if not models:  # sense preferències vàlides: tots els TTS, els més nous primer
            models = sorted([m for m in self.models() if "tts" in _short(m).lower()],
                            key=lambda m: (_short(m).lower().count("flash"), _short(m)), reverse=True)
        if not models:
            raise GeminiError("Aquesta clau no té cap model TTS disponible")
        errors = []
        for m in models:
            part = {"text": text}
            if style and _has_tts_style(m):
                part["speechMetadata"] = {"style": style}
            elif style:
                print(f"[gemini] TTS {_short(m)}: no admet estil, llegirà el text sense")
            body = {
                "contents": [{"parts": [part]}],
                "generationConfig": {
                    "responseModalities": ["AUDIO"],
                    "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}},
                },
            }
            try:
                d = self._post(m, body)
            except (_Retry, GeminiError) as e:
                errors.append(f"{_short(m)}: {e}")
                print(f"[gemini] TTS {_short(m)} ha fallat ({e})")
                continue
            parts = d.get("candidates", [{}])[0].get("content", {}).get("parts", [])
            audio = next((p["inlineData"] for p in parts if "inlineData" in p), None)
            if not audio:
                errors.append(f"{_short(m)}: sense àudio")
                continue
            rate = int((re.search(r"rate=(\d+)", audio.get("mimeType", "")) or [0, 24000])[1])
            pcm = base64.b64decode(audio["data"])
            with wave.open(out_wav, "wb") as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(rate)
                w.writeframes(pcm)
            u = d.get("usageMetadata", {})
            self.usage.append({"stage": "veu", "model": _short(m), "input": u.get("promptTokenCount", 0),
                               "output": u.get("candidatesTokenCount", 0), "thinking": 0, "limit": None, "finish": "STOP"})
            return _short(m)
        raise GeminiError("TTS: tots els models han fallat:\n" + "\n".join(errors))


def _has_tts_style(model):
    v = re.match(r"gemini-(\d+)(?:\.(\d+))?", _short(model))
    return bool(v) and (int(v[1]), int(v[2] or 0)) >= (3, 8)


class _Retry(Exception):
    def __init__(self, msg, wait, busy=False):
        super().__init__(msg)
        self.busy = busy  # saturació temporal del servidor
        self.wait = wait


def strip_fences(text):
    """Treu ```js ... ``` (també els que queden al mig quan s'enganxen continuacions)."""
    lines = [l for l in text.strip().splitlines() if not re.fullmatch(r"\s*```[a-zA-Z]*\s*", l)]
    return "\n".join(lines).strip() + "\n"


def model_list(env_name, default):
    # Actions passa les variables no definides com a cadena buida: llavors val el valor per defecte.
    return [x.strip() for x in (os.environ.get(env_name) or default).split(",") if x.strip()]
