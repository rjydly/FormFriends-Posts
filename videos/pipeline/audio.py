"""Neteja de la veu de Gemini TTS: l'esclat de soroll que sovint porta al final.

Mesurat en àudios reals: després de l'última paraula hi ha silenci i, als últims ~0,2 s, un soroll a volum
màxim (RMS entre -3 i -7 dBFS, clipejat). La veu no passa de -10 dBFS.
"""
import subprocess
import wave

import numpy as np

RATE_WINDOW = 0.6   # només es mira el final de l'àudio
LOUD_DB = -9.0      # RMS de 10 ms per sobre d'això...
LOUD_PEAK = 0.85    # ...i pic gairebé a fons = esclat, no veu
FADE = 0.03


def find_end_burst(x, rate):
    """Mostra on comença l'esclat final, o None si no n'hi ha."""
    hop = rate // 100
    for i in range(max(0, len(x) - int(RATE_WINDOW * rate)), len(x), hop):
        s = x[i:i + hop]
        if np.abs(s).max() > LOUD_PEAK and 20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9) > LOUD_DB:
            return max(0, i - hop)
    return None


def trim_end_burst(wav_path):
    """Retalla l'esclat (amb un petit fade-out). Retorna els segons retallats (0.0 si no n'hi havia)."""
    with wave.open(str(wav_path), "rb") as w:
        rate = w.getframerate()
        x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float32) / 32768
    cut = find_end_burst(x, rate)
    if cut is None:
        return 0.0
    y = x[:cut].copy()
    n = min(len(y), int(FADE * rate))
    y[len(y) - n:] *= np.linspace(1, 0, n)
    with wave.open(str(wav_path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())
    return (len(x) - cut) / rate


PAUSE = 0.26        # silenci entre frases
PAUSE_CATCH = 0.55  # abans i després de la paraula de sempre ("Damn."): el silenci és mig acudit
CATCH = {"damn", "great", "cool", "perfect", "hell"}
QUIET_DB = -42.0


def _read(path):
    with wave.open(str(path), "rb") as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float32) / 32768, w.getframerate()


def _quiet_run(x, rate, t0, t1):
    """El tros més llarg en silenci entre t0 i t1, en segons, o None."""
    hop = rate // 100
    i0, best, start = int(t0 * 100), None, None
    n = max(0, int(t1 * 100) - i0)
    for k in range(n + 1):
        s = x[(i0 + k) * hop:(i0 + k + 1) * hop]
        quiet = k < n and len(s) and 20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9) < QUIET_DB
        if quiet and start is None:
            start = k
        elif not quiet and start is not None:
            if best is None or k - start > best[1] - best[0]:
                best = (start, k)
            start = None
    return best and ((i0 + best[0]) / 100, (i0 + best[1]) / 100)


def tighten(wav_path, words):
    """Escurça els silencis entre frases (Gemini TTS en deixa gairebé un segon) i corregeix els temps de les paraules.

    Retorna (paraules, segons retallats). Les pauses de dins d'una frase no es toquen."""
    x, rate = _read(wav_path)
    ends = [i for i, w in enumerate(words) if w["w"].rstrip("\"')")[-1:] in ".!?"]
    cuts = []  # (inici, final) dels trossos que es treuen
    out = [dict(w) for w in words]
    for n, i in enumerate(ends[:-1]):
        a, b = words[i], words[i + 1]
        run = _quiet_run(x, rate, (a["s"] + a["e"]) / 2, (b["s"] + b["e"]) / 2)
        if not run:
            continue
        out[i]["e"], out[i + 1]["s"] = max(run[0], a["s"] + 0.05), min(run[1], b["e"] - 0.05)  # l'àudio és més precís que Whisper
        keep = PAUSE_CATCH if {a["w"].lower().strip(".,!?"), b["w"].lower().strip(".,!?")} & CATCH else PAUSE
        if run[1] - run[0] > keep + 0.03:
            cuts.append((run[0] + keep * 0.6, run[1] - keep * 0.4))
    if not cuts:
        return out, 0.0
    parts, at, fade = [], 0, rate // 200
    for c0, c1 in cuts + [(len(x) / rate, None)]:
        p = x[at:int(c0 * rate)].copy()
        if len(p) > 2 * fade:  # vores suaus: cap clic a la unió
            p[:fade] *= np.linspace(0, 1, fade)
            p[-fade:] *= np.linspace(1, 0, fade)
        parts.append(p)
        at = int(c1 * rate) if c1 else 0
    with wave.open(str(wav_path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes((np.clip(np.concatenate(parts), -1, 1) * 32767).astype("<i2").tobytes())
    new = lambda t: round(t - sum(min(t, c1) - c0 for c0, c1 in cuts if t > c0), 2)
    for w in out:
        w["s"], w["e"] = new(w["s"]), new(w["e"])
    return out, sum(c1 - c0 for c0, c1 in cuts)


EMPHASIS = {"damn"}
SLOW_TO, MAX_SLOW = 0.55, 1.45  # segons que ha de durar la paraula, i com a molt quantes vegades s'allarga
LOUDER_DB, MAX_GAIN_DB = 3.0, 9.0  # per sobre del volum mitjà de la veu


def emphasize(wav_path, words):
    """«Damn.» dit sol: una mica més lent (sense canviar el to) i més fort que la resta. Gemini TTS només en fa cas a mitges.

    Retorna (paraules amb els temps nous, quantes n'ha canviat)."""
    x, rate = _read(wav_path)
    rms = lambda a: 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)
    end = lambda w: w["w"].rstrip("\"')")[-1:] in ".!?"
    voice = rms(np.concatenate([x[int(w["s"] * rate):int(w["e"] * rate)] for w in words]))
    out, parts, at, shift, done = [], [], 0, 0.0, 0
    for i, w in enumerate(words):
        alone = end(w) and (i == 0 or end(words[i - 1]))
        new = {**w, "s": round(w["s"] + shift, 2)}
        if alone and w["w"].lower().strip(".,!?\"'") in EMPHASIS:
            a, b = int(w["s"] * rate), int(w["e"] * rate)
            slow = min(MAX_SLOW, max(1.0, SLOW_TO / (w["e"] - w["s"])))
            raw = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-", "-af", f"atempo={1 / slow:.4f}",
                                  "-f", "f32le", "-"], input=x[a:b].astype("<f4").tobytes(), capture_output=True, check=True).stdout
            y = np.frombuffer(raw, dtype="<f4").copy()
            gain = 10 ** (min(MAX_GAIN_DB, max(0.0, voice + LOUDER_DB - rms(y))) / 20)
            y *= min(gain, max(1.0, 0.95 / (np.abs(y).max() + 1e-9)))
            fade = rate // 200
            y[:fade] *= np.linspace(0, 1, fade)
            y[-fade:] *= np.linspace(1, 0, fade)
            parts += [x[at:a], y]
            at, done = b, done + 1
            shift += (len(y) - (b - a)) / rate
        out.append({**new, "e": round(w["e"] + shift, 2)})
    if done:
        with wave.open(str(wav_path), "wb") as f:
            f.setnchannels(1)
            f.setsampwidth(2)
            f.setframerate(rate)
            f.writeframes((np.clip(np.concatenate(parts + [x[at:]]), -1, 1) * 32767).astype("<i2").tobytes())
    return out, done
