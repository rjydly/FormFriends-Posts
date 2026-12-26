"""Enviament de vídeos i avisos per Telegram (Bot API)."""
import os
import subprocess

import requests

API = "https://api.telegram.org/bot{token}/{method}"
MAX_BYTES = 49 * 1024 * 1024  # els bots poden pujar fins a 50 MB


def _cfg():
    token, chat = os.environ.get("TELEGRAM_BOT_TOKEN"), os.environ.get("TELEGRAM_CHAT_ID")
    return (token, chat) if token and chat else (None, None)


def send_message(text):
    token, chat = _cfg()
    if not token:
        print("[telegram] sense TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID: no envio res")
        return
    for chunk in [text[i:i + 4000] for i in range(0, len(text), 4000)] or [""]:
        r = requests.post(API.format(token=token, method="sendMessage"),
                          data={"chat_id": chat, "text": chunk, "disable_web_page_preview": "true"}, timeout=60)
        if r.status_code != 200:
            print(f"[telegram] sendMessage ha fallat: {r.text[:300]}")


def send_photo(path, caption):
    token, chat = _cfg()
    if not token:
        return
    with open(path, "rb") as f:
        r = requests.post(API.format(token=token, method="sendPhoto"), data={"chat_id": chat, "caption": caption},
                          files={"photo": ("portada.jpg", f, "image/jpeg")}, timeout=120)
    if r.status_code != 200:
        print(f"[telegram] sendPhoto ha fallat: {r.text[:300]}")


def send_video(path, caption, duration):
    token, chat = _cfg()
    if not token:
        print("[telegram] sense TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID: no envio el vídeo")
        return
    if os.path.getsize(path) > MAX_BYTES:  # recomprimeix per cabre al límit dels bots
        small = path.replace(".mp4", "_tg.mp4")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", path, "-c:v", "libx264", "-crf", "27", "-preset", "medium",
                        "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", small], check=True)
        path = small
    with open(path, "rb") as f:
        r = requests.post(API.format(token=token, method="sendVideo"),
                          data={"chat_id": chat, "caption": caption[:1024], "supports_streaming": "true",
                                "width": 1080, "height": 1920, "duration": int(round(duration))},
                          files={"video": ("short.mp4", f, "video/mp4")}, timeout=600)
    if r.status_code != 200:
        raise RuntimeError(f"Telegram sendVideo ha fallat ({r.status_code}): {r.text[:300]}")
    print("[telegram] vídeo enviat")
