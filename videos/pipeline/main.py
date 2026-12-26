#!/usr/bin/env python3
"""Genera un short sencer sense intervenció i l'envia per Telegram.

  MODE=full  (per defecte) guió + veu + timestamps + animació + so amb Gemini, render i enviament
  MODE=voices només la veu i els timestamps dels guions escrits a mà (shorts/*/guio.json)
  MODE=test  torna a renderitzar un short que ja és al repo (TEST_SHORT=<carpeta>) i l'envia: serveix
             per provar el paquet de sons, el render i Telegram sense gastar quota de Gemini.

Variables (secrets): GEMINI_API_KEY, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
PUBLISH=yes (amb BUFFER_ACCESS_TOKEN i les claus FTP) també el publica a les xarxes connectades.
Opcionals: GEMINI_MODELS, GEMINI_TTS_MODELS, TTS_VOICE, TTS_STYLE, WHISPER_MODEL, TOPIC, SFX_PACK
"""
import asyncio
import csv
import datetime as dt
import json
import os
import re
import shutil
import subprocess
import sys
import traceback
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import align  # noqa: E402
import audio  # noqa: E402
import prompts  # noqa: E402
import publish  # noqa: E402
import telegram  # noqa: E402
from gemini import Gemini, GeminiError, model_list, strip_fences  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
SHORTS = ROOT / "shorts"
VIDEOS_CSV = SHORTS / "videos.csv"
CSV_FIELDS = ["data", "tema", "titol", "instagram", "model_ia", "model_veu", "carpeta"]
WORK = ROOT / "out"
REVIEW_ROUNDS = int(os.environ.get("REVIEW_ROUNDS") or 1)  # revisions amb captures per part (0 = cap)
SKILL = ROOT / "skill" / "short-studio.md"
KIT = ROOT / "skill" / "kit.js"
EXAMPLE_DIR = SHORTS / "exemple-brunch"  # el vídeo de referència que veu Gemini
EXAMPLE = EXAMPLE_DIR / "scenes.js"
EXAMPLE_SHEET = EXAMPLE_DIR / "captures.jpg"
TAIL = 1.4  # segons que la targeta final es queda a la pantalla quan s'acaba la veu

TEXT_MODELS = model_list("GEMINI_MODELS", "gemini-4-helium,gemini-4-hydrogen,gemini-3.8-flash")
TTS_MODELS = model_list("GEMINI_TTS_MODELS", "")
TTS_VOICE = os.environ.get("TTS_VOICE") or "Puck"
TTS_STYLE = os.environ.get("TTS_STYLE") or ""  # buit = el de prompts.voice_style()
WHISPER_MODEL = os.environ.get("WHISPER_MODEL") or "small.en"
LAST_TOPICS = 30  # quants vídeos enrere no es poden repetir
TOPICS_MD = SHORTS / "temes.md"


def append_video(meta, folder):
    """Només s'apunten els vídeos publicats a alguna xarxa: les proves no veten cap tema."""
    if not meta.get("publicat"):
        print("[registre] vídeo de prova (sense publicar): no l'apunto a videos.csv")
        return
    new = not VIDEOS_CSV.exists()
    models = meta.get("models", {})
    text_models = [models[k] for k in ("guió", "animació", "so") if models.get(k)]
    model_ia = text_models[0] if len(set(text_models)) == 1 else "; ".join(
        f"{k}: {models[k]}" for k in ("guió", "animació", "so") if models.get(k))
    with open(VIDEOS_CSV, "a", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=CSV_FIELDS)
        if new:
            w.writeheader()
        w.writerow({"data": dt.date.today().isoformat(), "tema": meta["topic"], "titol": meta["title"],
                    "instagram": meta["publicat"].get("instagram", ""), "model_ia": model_ia,
                    "model_veu": models.get("veu", ""), "carpeta": folder.name})


def recent_topics():
    """Línies de shorts/temes.md («data · tema · títol»), de la més nova a la més antiga: Gemini no en pot repetir cap."""
    lines = TOPICS_MD.read_text(encoding="utf-8").splitlines() if TOPICS_MD.exists() else []
    found = dict.fromkeys(x[2:].strip() for x in lines if x.startswith("- ") and x[2:].strip())
    return sorted(found, key=lambda x: x[:10], reverse=True)[:LAST_TOPICS]


def add_topic(meta):
    """Apunta a dalt de la llista el tema d'un vídeo acabat, publicat o no, i en deixa només els últims LAST_TOPICS."""
    text = TOPICS_MD.read_text(encoding="utf-8") if TOPICS_MD.exists() else ""
    head = [x for x in text.splitlines() if not x.startswith("- ")] or ["# Temes dels últims vídeos", ""]
    clean = [" ".join(str(meta[k]).split()) for k in ("topic", "title")]
    new = " · ".join([dt.date.today().isoformat(), *clean])
    lines = [new] + [x for x in recent_topics() if x != new]
    TOPICS_MD.write_text("\n".join(head).rstrip() + "\n\n" + "\n".join(f"- {x}" for x in lines[:LAST_TOPICS]) + "\n", encoding="utf-8")


def stored_shorts():
    """[(carpeta, meta)] dels shorts del repo que encara no s'han publicat, del més antic al més nou."""
    out = []
    for f in sorted(SHORTS.glob("*/meta.json")):
        meta = json.loads(f.read_text())
        if not meta.get("publicat"):
            out.append((f.parent, meta))
    return out


def reserve():
    """Els que estan acabats i a punt per publicar quan toqui o quan Gemini no respongui."""
    return [(d, m) for d, m in stored_shorts() if m.get("reserva")]


def sh(*cmd):
    print("$", " ".join(str(c) for c in cmd))
    subprocess.run([str(c) for c in cmd], check=True, cwd=ROOT)


def media_duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def load_json_loose(text):
    text = strip_fences(text)
    m = re.search(r"\{.*\}", text, re.S)
    return json.loads(m.group(0) if m else text)


def split_time(words, duration):
    """On es parteix el vídeo en dues parts: la pausa entre frases més propera a la meitat."""
    cuts = [(a["e"] + b["s"]) / 2 for a, b in zip(words, words[1:]) if re.search(r"[.!?][\"')\]]*$", a["w"])]
    cuts = [c for c in cuts if duration * 0.3 < c < duration * 0.7]
    return round(min(cuts, key=lambda c: abs(c - duration / 2)) if cuts else duration / 2, 2)


def validate(folder, start, end):
    """Munta short.html i en renderitza fotogrames entre start i end. Retorna el missatge d'error o None."""
    try:
        sh(sys.executable, "tools/build_short.py", folder, "--check", end)
    except subprocess.CalledProcessError as e:
        return f"build_short.py ha fallat: {e}"
    times = ",".join(f"{start + (end - start) * k / 16:.2f}" for k in range(17))
    r = subprocess.run(["node", "tools/render.mjs", str(folder / "short.html"), "x", "--frames", times,
                        "--out-dir", str(WORK / "frames")], cwd=ROOT, capture_output=True, text=True)
    print(r.stdout[-2000:])
    if r.returncode != 0:
        return (r.stderr or r.stdout)[-3000:]
    return None


def make_voice(g, script, out_wav):
    try:
        return g.tts(TTS_MODELS, script, TTS_VOICE, str(out_wav), TTS_STYLE or prompts.voice_style(script))
    except GeminiError as e:
        if os.environ.get("EDGE_TTS_FALLBACK", "1") == "0":
            raise
        print(f"[veu] Gemini TTS no ha funcionat ({e}); faig servir Edge TTS de reserva")
        import edge_tts
        mp3 = out_wav.with_suffix(".edge.mp3")
        asyncio.run(edge_tts.Communicate(script, os.environ.get("EDGE_VOICE", "en-US-AndrewMultilingualNeural")).save(str(mp3)))
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(mp3), "-ar", "24000", "-ac", "1", str(out_wav)], check=True)
        return "edge-tts (reserva)"


PART2_MARK = "\n// ===== PART 2 =====\n"


def animate(g, system, ask, history, part, before, folder, start, end):
    """Demana una part de scenes.js i la valida (fins a 2 reparacions). Retorna (codi, model)."""
    # A cada reparació només es conserva l'últim intent: el xat no creix sense límit.
    turns, prompt, err = list(history), ask, None
    for attempt in range(3):
        stage = f"animació part {part}" + (f" (reparació {attempt})" if attempt else "")
        raw, model = g.generate(stage, TEXT_MODELS, system, prompt, temperature=0.8, history=turns, hold_flash=True)
        code = strip_fences(raw)
        if part == 1 and "WORDS_JSON_PLACEHOLDER" not in code:
            code = "const WORDS_DATA = WORDS_JSON_PLACEHOLDER;\n" + code
        (folder / "scenes.js").write_text(before + PART2_MARK + code if before else code)
        err = validate(folder, start, end)
        if not err:
            return code, model
        print(f"[{stage}] falla:\n{err}")
        turns = list(history) + [(ask, code)]
        prompt = prompts.STAGE_C_FIX.format(error=err, part=part)
    raise RuntimeError(f"La part {part} de l'animació continua fallant després de 3 intents:\n{err}")


def reference_image():
    return [("REFERENCE VIDEO (one frame per scene, left to right, top to bottom):", EXAMPLE_SHEET.read_bytes())] if EXAMPLE_SHEET.exists() else []


def capture(folder, part, start, end):
    """Dues captures per escena (reduïdes a 540x960) de l'short.html que hi ha ara mateix a la carpeta."""
    out = WORK / f"captures-{part}"
    shutil.rmtree(out, ignore_errors=True)
    subprocess.run(["node", "tools/render.mjs", str(folder / "short.html"), "x", "--frames", f"auto:{start}:{end}",
                    "--out-dir", str(out)], cwd=ROOT, check=True, capture_output=True, text=True)
    shots = []
    for f in sorted(out.glob("f_*.png"), key=lambda p: float(p.stem[2:])):
        jpg = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-vf", "scale=540:960", "-f", "image2pipe", "-c:v", "mjpeg",
                              "-q:v", "4", "-"], check=True, capture_output=True).stdout
        shots.append((f"t = {float(f.stem[2:]):.2f} s", jpg))
    return shots


def review(g, system, chat, ask, part, code, before, folder, start, end, notes):
    """El model mira captures del que ha fet i ho corregeix. Si res falla, es queda la versió que ja funcionava."""
    write = lambda c: (folder / "scenes.js").write_text(before + PART2_MARK + c if before else c)
    for n in range(REVIEW_ROUNDS):
        stage = f"revisió part {part}" + (f" ({n + 1})" if n else "")
        try:
            raw, _ = g.generate(stage, TEXT_MODELS, system, prompts.review(part), temperature=0.5,
                                history=chat + [(ask, code)], images=reference_image() + capture(folder, part, start, end),
                                waits=())  # és opcional: si estan saturats, no s'espera
            new = strip_fences(raw)
            if len(new) < 200:
                print(f"[{stage}] cap canvi")
                return code
            found = re.search(r"/\*\s*REVIEW:(.*?)\*/", new, re.S)
            if part == 1 and "WORDS_JSON_PLACEHOLDER" not in new:
                new = "const WORDS_DATA = WORDS_JSON_PLACEHOLDER;\n" + new
            err = "la resposta és massa curta, segurament incompleta" if len(new) < 0.6 * len(code) else None
            if not err:
                write(new)
                err = validate(folder, start, end)
        except (GeminiError, subprocess.SubprocessError, OSError) as e:
            err = str(e)
        if err:
            print(f"[{stage}] descartada, em quedo la versió anterior: {err[:600]}")
            notes.append(f"part {part}: revisió descartada")
            write(code)
            sh(sys.executable, "tools/build_short.py", folder)  # short.html també ha de tornar enrere
            return code
        text = " ".join(found.group(1).split()) if found else "(sense explicació)"
        print(f"[{stage}] aplicada: {text}")
        notes.append(f"part {part}: {text}")
        code = new
    return code


def clean_poll(p):
    """L'enquesta de la targeta final, sempre amb mides que hi caben."""
    p = p if isinstance(p, dict) else {}
    try:
        pct = min(97, max(3, int(p.get("pct"))))
    except (TypeError, ValueError):
        pct = 3
    return {"question": str(p.get("question") or "Who is worse?").strip()[:46],
            "a": str(p.get("a") or "ME").strip().upper()[:14], "b": str(p.get("b") or "YOU").strip().upper()[:14], "pct": pct}


def voice_over(g, folder, data):
    """Veu, timestamps, script.md i meta.json d'un guió ({topic, title, sentences, ...}). Retorna (meta, words, voice_dur, script)."""
    sentences = [x for x in data["sentences"] if x.get("text", "").strip()]
    script = " ".join(x["text"].strip() for x in sentences)
    # --- veu + timestamps ---
    wav = WORK / "voice.wav"
    voice_model = make_voice(g, script, wav)
    cut_end = audio.trim_end_burst(wav)
    if cut_end:
        print(f"[veu] soroll al final de l'àudio: he retallat {cut_end:.2f}s")
    # sense passar-li el guió com a pista: amb la pista, Whisper de vegades se'n salta un tros sencer
    heard = align.transcribe(str(wav), language="en", model_name=WHISPER_MODEL)
    start = align.script_start(script.split(), heard)
    if start > 0.5:  # la veu ha dit alguna cosa abans del guió: es retalla
        cut = max(0.0, start - 0.1)
        print(f"[veu] hi ha {cut:.1f}s de parla abans del guió: els retallo")
        trimmed = WORK / "voice_trim.wav"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{cut:.2f}", "-i", str(wav), str(trimmed)], check=True)
        trimmed.replace(wav)
        heard = [{**h, "s": h["s"] - cut, "e": h["e"] - cut} for h in heard if h["s"] >= cut]
    voice_dur = media_duration(wav)
    heard = align.fill_holes(script.split(), heard, wav, voice_dur, WHISPER_MODEL)
    words, cut = audio.tighten(wav, align.align(script.split(), heard, voice_dur))
    if cut:
        print(f"[veu] silencis entre frases: he retallat {cut:.1f}s")
        voice_dur = media_duration(wav)
    words, strong = audio.emphasize(wav, words)
    if strong:
        print(f"[veu] més lent i més fort: {', '.join(strong)}")
        voice_dur = media_duration(wav)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(wav), "-c:a", "libmp3lame", "-b:a", "128k",
                    str(folder / "voice.mp3")], check=True)
    words = align.mark_highlights(words, sentences)
    duration = round(max(voice_dur, words[-1]["e"]) + TAIL, 1)
    last = len(script.split()) - len(sentences[-1]["text"].split())  # la targeta final entra amb l'última frase
    outro = round(words[last]["s"] - 0.05, 2)
    (folder / "timestamps.json").write_text(json.dumps(words, ensure_ascii=False, indent=1))
    (folder / "script.md").write_text(
        f"# {data['title']}\n\nSituació: {data['topic']}\n\n" + "\n".join(x["text"].strip() for x in sentences) +
        f"\n\n## Caption\n{data.get('caption', '')}\n{' '.join(data.get('hashtags', []))}\n")
    meta = {"title": data["title"], "topic": data["topic"], "duration": duration, "caption": data.get("caption", ""),
            "hashtags": data.get("hashtags", []), "voice": TTS_VOICE, "models": {"guió": data.get("model", ""), "veu": voice_model},
            "portada": str(data.get("cover") or "").strip(), "outro": outro, "poll": clean_poll(data.get("poll"))}
    (folder / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
    return meta, words, voice_dur, script


def create_short(g):
    skill = SKILL.read_text() + prompts.AUTOMATED
    used = recent_topics()
    print(f"[guió] temes vetats (shorts/temes.md): {len(used)}")

    # --- A: situació i guió ---
    txt, model_a = g.generate("guió", TEXT_MODELS, skill, prompts.stage_a(used, os.environ.get("TOPIC") or None),
                              json_mode=True, temperature=1.0)
    data = load_json_loose(txt)
    sentences = [s for s in data["sentences"] if s.get("text", "").strip()]
    script = " ".join(s["text"].strip() for s in sentences)
    slug = re.sub(r"[^a-z0-9-]+", "-", (data.get("slug") or data["title"]).lower()).strip("-")[:60]
    folder = SHORTS / f"{dt.date.today().isoformat()}-{slug}"
    folder.mkdir(parents=True, exist_ok=True)
    print(f"[guió] {data['topic']} ({len(script.split())} paraules) amb {model_a}")

    meta, words, voice_dur, script = voice_over(g, folder, {**data, "model": model_a})
    duration = meta["duration"]

    # --- C: animació en dues parts dins del mateix xat; cada part es comprova al navegador i es repara si cal ---
    outro = meta["outro"]  # d'aquí al final és la targeta de FormFriends, que la posa build_short.py
    split = split_time(words, outro)
    print(f"[animació] part 1: 0-{split}s, part 2: {split}-{outro}s")
    system = skill + prompts.contract(KIT.read_text())
    ask0 = prompts.plan(data["title"], outro, words, script, EXAMPLE.read_text(), split)
    plan, _ = g.generate("pla", TEXT_MODELS, system, ask0, temperature=0.9, images=reference_image(), hold_flash=True)
    (folder / "pla.md").write_text(plan)
    notes, chat = [], [(ask0, plan)]
    ask1 = prompts.stage_c1(split)
    part1, model_1 = animate(g, system, ask1, chat, 1, "", folder, 0, split)
    part1 = review(g, system, chat, ask1, 1, part1, "", folder, 0, split, notes)
    chat.append((ask1, part1))
    ask2 = prompts.stage_c2(outro, words, split)
    start2 = max(0, split - 0.2)
    part2, model_2 = animate(g, system, ask2, chat, 2, part1, folder, start2, duration)
    part2 = review(g, system, chat, ask2, 2, part2, part1, folder, start2, duration, notes)
    meta["revisio"] = notes
    scenes = part1 + PART2_MARK + part2
    meta["models"]["animació"] = model_1 if model_1 == model_2 else f"{model_1} + {model_2}"

    # --- D: efectes de so ---
    txt, model_d = g.generate("so", TEXT_MODELS, skill, prompts.stage_d(duration, outro, words, scenes),
                              json_mode=True, temperature=0.6)
    sfx = load_json_loose(txt)
    sfx["duration"] = duration
    dropped = [e.get("kind") for e in sfx.get("events", []) if e.get("kind") not in prompts.SFX_KINDS]
    sfx["events"] = [e for e in sfx.get("events", []) if e.get("kind") in prompts.SFX_KINDS]
    if dropped:
        print(f"[so] tipus no permesos descartats: {dropped}")
    (folder / "sfx.json").write_text(json.dumps(sfx, indent=1))
    meta["models"]["so"] = model_d
    meta["reserva"] = True  # acabat: a punt per publicar
    (folder / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
    add_topic(meta)

    return folder, meta


def cover_text(meta):
    """Text de la portada: el que ha escrit el model o, si no n'hi ha o és massa llarg, el títol sense parèntesis."""
    text = meta.get("portada") or ""
    return text if 0 < len(text) <= 40 else " ".join(re.sub(r"\(.*?\)", "", meta["title"]).split()[:7])


def publish_short(folder, meta, mp4, cover, cover_ms):
    """Publica el vídeo i en desa els enllaços. Un error aquí no espatlla la resta: s'explica per Telegram."""
    if meta.get("publicat"):
        telegram.send_message(f"⚠️ {meta['title']}: ja estava publicat, no el torno a pujar.")
        return
    try:
        results = publish.publish(str(mp4), str(cover), cover_ms, meta)
    except Exception as e:  # noqa: BLE001
        traceback.print_exc()
        telegram.send_message(f"❌ No s'ha pogut publicar «{meta['title']}»:\n{str(e)[:1500]}")
        return
    done = {n: r["url"] for n, r in results.items() if r["ok"]}
    if done:
        meta["publicat"] = done
        (folder / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
        append_video(meta, folder)
    telegram.send_message(f"📤 {meta['title']}\n\n{publish.summary(results)}")


def usage_report(g):
    if not g or not g.usage:
        return ""
    lines = ["Tokens per etapa (entrada / sortida / pensament, límit de sortida):"]
    tot_in = tot_out = 0
    for u in g.usage:
        limit = "" if u["limit"] is None else f" (límit {u['limit']:,})"
        finish = "" if u["finish"] in ("STOP", None) else f" {u['finish']}"
        level = f" {u['level']}" if u.get("level") else ""
        lines.append(f"- {u['stage']} [{u['model']}{level}]: {u['input']:,} / {u['output']:,} / {u['thinking']:,}{limit}{finish}")
        tot_in += u["input"]
        tot_out += u["output"] + u["thinking"]
    lines.append(f"Total: {tot_in:,} d'entrada, {tot_out:,} de sortida (amb pensament)")
    return "\n".join(lines)


def make_voices(g):
    """MODE=voices: posa veu i timestamps als guions escrits a mà (shorts/*/guio.json) que encara no en tenen."""
    failed = []
    for f in sorted(SHORTS.glob("*/guio.json")):
        if (f.parent / "timestamps.json").exists():
            continue
        try:
            meta, words, _, _ = voice_over(g, f.parent, json.loads(f.read_text()))
            print(f"[veus] {f.parent.name}: {meta['duration']} s, {len(words)} paraules, {meta['models']['veu']}")
        except Exception as e:  # noqa: BLE001
            traceback.print_exc()
            failed.append(f"{f.parent.name}: {str(e)[:300]}")
    if failed:
        print("[veus] sense veu:\n" + "\n".join(failed))
    return failed


def main():
    WORK.mkdir(exist_ok=True)
    if os.environ.get("MODE") == "voices":
        make_voices(Gemini(os.environ["GEMINI_API_KEY"]))  # els que fallin es poden tornar a demanar
        return
    mode = os.environ.get("MODE", "full")
    run_url = ""
    if os.environ.get("GITHUB_RUN_ID"):
        run_url = f"{os.environ['GITHUB_SERVER_URL']}/{os.environ['GITHUB_REPOSITORY']}/actions/runs/{os.environ['GITHUB_RUN_ID']}"
    g = None
    try:
        if mode == "test":
            folder = SHORTS / (os.environ.get("TEST_SHORT") or "exemple-brunch")
            meta = json.loads((folder / "meta.json").read_text())
            sh(sys.executable, "tools/build_short.py", folder)
        else:
            key = os.environ.get("GEMINI_API_KEY")
            if not key:
                raise RuntimeError("Falta el secret GEMINI_API_KEY")
            g = Gemini(key)
            before = set(SHORTS.iterdir())
            try:
                folder, meta = create_short(g)
            except Exception as e:
                for d in set(SHORTS.iterdir()) - before:  # el short a mitges no s'ha de guardar
                    shutil.rmtree(d, ignore_errors=True)
                spare = reserve() if os.environ.get("PUBLISH") == "yes" else []
                if not spare:
                    raise
                traceback.print_exc()
                folder, meta = spare[0]
                print(f"[reserva] Gemini no ha pogut: publico {folder.name}")
                telegram.send_message(f"♻️ Avui Gemini no ha pogut fer el short ({str(e)[:200]}). Publico un de la reserva: "
                                      f"{meta['title']}. En queden {len(spare) - 1}.")
                sh(sys.executable, "tools/build_short.py", folder)

        mix, mp4 = WORK / "mix.wav", WORK / "final_short.mp4"
        cmd = ["node", "tools/mix_audio.mjs", "--sfx", folder / "sfx.json", "--out", mix, "--duration", meta["duration"]]
        voice = folder / "voice.mp3"
        if voice.exists():
            cmd += ["--voice", voice]
        pack = Path(os.environ.get("SFX_PACK", "sounds.sfxpack"))
        if pack.exists():
            cmd += ["--pack", pack]
        sh(*cmd)
        cover = WORK / "portada.jpg"
        sh("node", "tools/render.mjs", folder / "short.html", mp4, "--audio", mix, "--cover", cover, "--cover-text", cover_text(meta))
        # la portada són els últims 8 fotogrames: s'apunta al mig, comptant des de l'últim fotograma de l'animació
        cover_ms = round((round(meta["duration"] * 30) + 4) / 30 * 1000)

        report = usage_report(g)
        caption = (f"🎬 {meta['title']}\n\n{meta.get('caption', '')}\n{' '.join(meta.get('hashtags', []))}\n\n"
                   f"📁 shorts/{folder.name}" + ("" if voice.exists() else "\n(sense veu: mode prova)"))
        telegram.send_video(str(mp4), caption, meta["duration"])
        if cover.exists():
            telegram.send_photo(str(cover), "🖼 Portada")
        if os.environ.get("PUBLISH") == "yes":
            publish_short(folder, meta, mp4, cover, cover_ms)
        else:
            print("[publicar] vídeo de prova: no el publico ni l'apunto a videos.csv")
        if report:
            models = ", ".join(f"{k}: {v}" for k, v in meta.get("models", {}).items())
            telegram.send_message(f"ℹ️ {meta['topic']}\nModels: {models}\n\n{report}")
        summary = os.environ.get("GITHUB_STEP_SUMMARY")
        if summary:
            with open(summary, "a") as f:
                f.write(f"## {meta['title']}\n\n`shorts/{folder.name}`\n\n```\n{report}\n```\n")
        print(report)
    except Exception as e:
        traceback.print_exc()
        report = usage_report(g)
        telegram.send_message(f"❌ El short d'avui ha fallat:\n{type(e).__name__}: {str(e)[:2500]}\n\n{report}\n{run_url}")
        sys.exit(1)


if __name__ == "__main__":
    main()
