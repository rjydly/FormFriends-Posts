"""Timestamps per paraula: Whisper (faster-whisper) sobre la veu, alineat al guió.

El text final és sempre el del guió (així no hi ha errors de transcripció com "2" + ",000" o noms mal
escrits) i els temps són els de Whisper. Les paraules que Whisper no troba s'interpolen.
"""
import difflib
import re
import wave

import numpy as np

MAX_WORD = 2.0   # una paraula més llarga també vol dir que els temps estan malament
MAX_PAUSE = 1.5  # cap pausa de la veu dura tant: si n'hi ha una, és que falta text


def _n(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())


_models = {}


def transcribe(wav_path, language="en", model_name="small.en", prompt=None, clip=None):
    """Paraules amb temps. `clip` = (inici, final) en segons: només escolta aquell tros."""
    from faster_whisper import WhisperModel, decode_audio

    if model_name not in _models:
        _models[model_name] = WhisperModel(model_name, device="cpu", compute_type="int8")
    sound, t0 = wav_path, 0.0
    if clip:
        t0 = max(0.0, clip[0])
        sound = decode_audio(wav_path, sampling_rate=16000)[int(t0 * 16000):int(clip[1] * 16000)]
    segments, _ = _models[model_name].transcribe(sound, language=language, word_timestamps=True, beam_size=5,
                                                 initial_prompt=prompt, vad_filter=False,
                                                 condition_on_previous_text=not clip)
    words = []
    for seg in segments:
        for w in seg.words or []:
            t = w.word.strip()
            if t:
                words.append({"w": t, "s": float(w.start) + t0, "e": float(w.end) + t0})
    return words


def script_start(script_words, heard):
    """Segon on comença el guió a l'àudio si abans hi ha parla que no n'és part; 0.0 si comença bé."""
    a = [_n(w) for w in script_words[:6]]
    b = [_n(h["w"]) for h in heard]
    if not a or not b:
        return 0.0
    best, at = 0.0, 0
    for i in range(len(b)):
        score = difflib.SequenceMatcher(a=a, b=b[i:i + len(a)], autojunk=False).ratio()
        if score > best:
            best, at = score, i
    # 3 paraules o més abans de l'inici del guió = hi ha text de més (menys és soroll de Whisper)
    return heard[at]["s"] if best >= 0.6 and at >= 3 else 0.0


def _matches(script_words, heard):
    """{índex al guió: índex a heard} de les paraules que coincideixen."""
    sm = difflib.SequenceMatcher(a=[_n(w) for w in script_words], b=[_n(h["w"]) for h in heard], autojunk=False)
    return {i + k: j + k for i, j, n in sm.get_matching_blocks() for k in range(n)}


def holes(script_words, heard, total_dur):
    """Trossos del guió que Whisper s'ha saltat: [(primera paraula, última + 1, segon inicial, segon final)].

    Una paraula només és de fiar si en coincideixen 3 de seguides sense cap salt de temps: una "The" solta
    enmig d'un tros perdut no serveix per situar res."""
    m, n = _matches(script_words, heard), len(script_words)
    ok = lambda i: i in m and heard[m[i]]["e"] - heard[m[i]]["s"] < MAX_WORD
    linked = [ok(i) and ok(i + 1) and m[i + 1] == m[i] + 1 and heard[m[i + 1]]["s"] - heard[m[i]]["e"] < MAX_PAUSE
              for i in range(n)]
    good, i = [False] * n, 0
    while i < n:
        j = i
        while j < n and linked[j]:
            j += 1
        if j - i >= 2:
            good[i:j + 1] = [True] * (j + 1 - i)
        i = j + 1
    out, i = [], 0
    while i < n:
        if good[i]:
            i += 1
            continue
        j = i
        while j < n and not good[j]:
            j += 1
        t0 = heard[m[i - 1]]["e"] if i else 0.0
        t1 = heard[m[j]]["s"] if j < n else total_dur
        missing = sum(k not in m for k in range(i, j))
        if missing >= 4 or t1 - t0 > MAX_PAUSE + 0.8 * (j - i):
            out.append((i, j, t0, t1))
        i = j
    return out


def spread(script_words, wav_path, t0, t1):
    """Últim recurs: reparteix les paraules pel temps amb veu entre t0 i t1, segons la seva llargada."""
    with wave.open(str(wav_path), "rb") as w:
        rate = w.getframerate()
        w.setpos(min(int(t0 * rate), w.getnframes()))
        x = np.frombuffer(w.readframes(int((t1 - t0) * rate)), dtype="<i2").astype(np.float32) / 32768
    hop = rate // 50
    loud = [float(np.sqrt(np.mean(x[i:i + hop] ** 2))) > 0.012 for i in range(0, max(1, len(x) - hop), hop)]
    i = 0
    while i < len(loud):  # els silencis curts són dins de les paraules: compten com a veu
        j = i
        while j < len(loud) and not loud[j]:
            j += 1
        if j > i and j - i < 12:
            loud[i:j] = [True] * (j - i)
        i = j + 1
    ticks = [t0 + k * 0.02 for k, v in enumerate(loud) if v] or [t0, t1]
    size = [len(_n(w)) + 2 for w in script_words]
    at = lambda c: ticks[min(len(ticks) - 1, int(c / sum(size) * len(ticks)))]
    out, c = [], 0
    for w, k in zip(script_words, size):
        out.append({"w": w, "s": at(c), "e": max(at(c) + 0.05, at(c + k - 0.01) + 0.02)})
        c += k
    return out


def fill_holes(script_words, heard, wav_path, total_dur, model_name):
    """Torna a escoltar els trossos que Whisper s'ha saltat; si tampoc els sent, reparteix les paraules per la veu."""
    for retry in (True, False):
        for i, j, t0, t1 in holes(script_words, heard, total_dur):
            text = script_words[i:j]
            print(f"[timestamps] Whisper s'ha saltat {j - i} paraules entre {t0:.1f}s i {t1:.1f}s: "
                  + ("ho torno a escoltar" if retry else "les reparteixo per la veu"))
            new = (transcribe(str(wav_path), model_name=model_name, prompt=" ".join(text), clip=(t0 - 0.1, t1 + 0.1))
                   if retry else spread(text, wav_path, t0, t1))
            new = [h for h in new if t0 - 0.1 <= (h["s"] + h["e"]) / 2 <= t1 + 0.1]
            heard = [h for h in heard if h["e"] <= t0 + 0.01] + new + [h for h in heard if h["s"] >= t1 - 0.01]
    return heard


def align(script_words, heard, total_dur):
    """script_words: llista de paraules del guió. heard: [{w,s,e}] de Whisper. Retorna [{w,s,e}]."""
    a = [_n(w) for w in script_words]
    b = [_n(h["w"]) for h in heard]
    out = [None] * len(script_words)
    sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            for k in range(i2 - i1):
                h = heard[j1 + k]
                out[i1 + k] = (h["s"], h["e"])
        elif op == "replace":
            s, e = heard[j1]["s"], heard[j2 - 1]["e"]
            n = i2 - i1
            for k in range(n):
                out[i1 + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n)
    # forats (paraules del guió que Whisper no ha sentit): interpolació entre veïns
    i = 0
    while i < len(out):
        if out[i] is not None:
            i += 1
            continue
        j = i
        while j < len(out) and out[j] is None:
            j += 1
        s = out[i - 1][1] if i > 0 else 0.0
        e = out[j][0] if j < len(out) else max(s + 0.3 * (j - i), total_dur - 0.2)
        n = j - i
        for k in range(n):
            out[i + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n)
        i = j
    res = []
    for w, (s, e) in zip(script_words, out):
        res.append({"w": w, "s": round(s, 2), "e": round(max(e, s + 0.05), 2)})
    return res


def mark_highlights(words, sentences):
    """sentences: [{"text", "highlight"}]. Marca una paraula clau per frase (pastilla blava de la skill)."""
    idx = 0
    for sent in sentences:
        n = len(sent["text"].split())
        key = _n(sent.get("highlight", ""))
        if key:
            for w in words[idx:idx + n]:
                if _n(w["w"]) == key:
                    w["highlight"] = True
                    break
        idx += n
    return words
