"""Publica el vídeo a les xarxes amb Buffer (3 canals gratis) i, si hi ha clau, Zernio (2 comptes gratis).

Buffer no deixa pujar fitxers: agafa el vídeo d'un enllaç públic. Es puja per FTP a formfriends.com si hi ha les claus;
si no, a Zernio, i si tampoc, a la branca video-temporal d'aquest repo (públic), que només guarda l'últim vídeo. La portada és un fotograma del final del mateix vídeo (el posa
tools/render.mjs). Si una xarxa és a tots dos serveis, guanya Zernio.

  python pipeline/publish.py    comprova les claus i envia per Telegram els comptes connectats; no publica res
"""
import ftplib
import json
import os
import subprocess
import sys
import time
import uuid

import requests

ZERNIO = os.environ.get("ZERNIO_API_BASE") or "https://zernio.com/api"
BUFFER = os.environ.get("BUFFER_API_BASE") or "https://api.buffer.com"
RAW = os.environ.get("RAW_BASE") or "https://raw.githubusercontent.com"
NETWORKS = ["instagram", "tiktok", "youtube", "facebook", "snapchat"]
CATEGORY = "23"  # YouTube: Comedy
FTP_KEYS = ("FTP_HOST", "FTP_USER", "FTP_PASS")
POLL = (15, 20) if not os.environ.get("PUBLISH_FAST") else (0.01, 3)  # segons entre mirades, nombre de mirades


class PublishError(Exception):
    pass


DISCONNECTED = set()  # xarxes que hi ha a Buffer però que han perdut la connexió


def _ascii(key):
    return (os.environ.get(key) or "").strip()


# ---------- Zernio ----------
def _zernio(method, path, timeout=60, headers=None, **kw):
    r = requests.request(method, ZERNIO + path, timeout=timeout,
                         headers={"Authorization": f"Bearer {_ascii('ZERNIO_API_KEY')}", **(headers or {})}, **kw)
    try:
        data = r.json()
    except ValueError:
        data = {}
    # si alguna xarxa falla la resposta porta igualment el post, amb el detall de cada una
    if r.status_code >= 400 and not data.get("post"):
        raise PublishError(f"Zernio {r.status_code}: {str(data.get('error') or r.text)[:300]}")
    return data


def zernio_accounts():
    out = {}
    for a in _zernio("GET", "/v1/accounts")["accounts"]:
        if a.get("platform") in NETWORKS and a.get("isActive", True):
            out.setdefault(a["platform"], {"via": "zernio", "id": a["_id"],
                                           "name": a.get("username") or a.get("displayName") or ""})
    return out


def has_ftp():
    return all(_ascii(k) for k in FTP_KEYS)


def upload_ftp(path):
    """Puja un fitxer a formfriends.com/public_slides i en retorna l'enllaç públic."""
    name = f"{uuid.uuid4().hex[:10]}-{os.path.basename(path)}"  # un nom nou cada cop: cap memòria cau serveix el d'ahir
    with ftplib.FTP(*(_ascii(k) for k in FTP_KEYS), timeout=60) as ftp:
        try:
            ftp.cwd("public_html")
        except ftplib.error_perm:
            pass  # el compte ja entra directament a la carpeta del web
        try:
            ftp.cwd("public_slides")
        except ftplib.error_perm:
            ftp.mkd("public_slides")
            ftp.cwd("public_slides")
        with open(path, "rb") as f:
            ftp.storbinary(f"STOR {name}", f)
    return f"https://formfriends.com/public_slides/{name}"


def can_use_github():
    return bool(_ascii("GITHUB_REPOSITORY"))


def upload_github(path):
    """Puja el fitxer sol a la branca video-temporal, sense historial (així el repo no creix), i en retorna l'enllaç públic."""
    def git(*args, **kw):
        r = subprocess.run(["git", *args], capture_output=True, text=True, **kw)
        if r.returncode:
            raise PublishError(f"git {args[0]}: {r.stderr.strip()[-300:]}")
        return r.stdout.strip()
    name = f"{uuid.uuid4().hex[:10]}{os.path.splitext(path)[1]}"
    tree = git("mktree", input=f"100644 blob {git('hash-object', '-w', os.path.abspath(path))}\t{name}\n")
    commit = git("-c", "user.name=github-actions[bot]", "-c", "user.email=github-actions[bot]@users.noreply.github.com",
                 "commit-tree", tree, "-m", "Vídeo per a Buffer [skip ci]")
    git("push", "--force", "origin", f"{commit}:refs/heads/video-temporal")
    url = f"{RAW}/{_ascii('GITHUB_REPOSITORY')}/{commit}/{name}"
    for _ in range(POLL[1]):
        if requests.head(url, timeout=60).status_code == 200:
            return url
        time.sleep(POLL[0])
    raise PublishError("GitHub no serveix el vídeo pujat (el repo ha de ser públic)")


def upload(path, content_type):
    """Puja un fitxer (FTP, Zernio o GitHub, el primer que hi hagi) i en retorna l'enllaç públic."""
    if has_ftp():
        return upload_ftp(path)
    if not _ascii("ZERNIO_API_KEY"):
        return upload_github(path)
    size = os.path.getsize(path)
    p = _zernio("POST", "/v1/media/presign", json={"filename": os.path.basename(path), "contentType": content_type, "size": size})
    with open(path, "rb") as f:
        r = requests.put(p["uploadUrl"], data=f, headers={"Content-Type": content_type}, timeout=600)
    if r.status_code >= 300:
        raise PublishError(f"no he pogut pujar {os.path.basename(path)} ({r.status_code})")
    return p["publicUrl"]


def _zernio_target(net, account, post):
    t = {"platform": net, "accountId": account["id"]}
    if net == "youtube":
        t["platformSpecificData"] = {"title": post["title"][:100], "visibility": "public", "madeForKids": False,
                                     "categoryId": CATEGORY}
    elif net == "facebook":
        t["platformSpecificData"] = {"contentType": "reel", "title": post["title"][:100], "isAiGenerated": True}
    elif net == "instagram":
        t["platformSpecificData"] = {"shareToFeed": False, "instagramThumbnail": post["cover_url"], "isAiGenerated": True}
    elif net == "tiktok":
        t["platformSpecificData"] = {"privacyLevel": "PUBLIC_TO_EVERYONE", "allowComment": True, "allowDuet": True,
                                     "allowStitch": True, "contentPreviewConfirmed": True, "expressConsentGiven": True,
                                     "videoCoverTimestampMs": post["cover_ms"], "videoMadeWithAi": True}
    elif net == "snapchat":
        t["platformSpecificData"] = {"contentType": "spotlight"}
        t["customContent"] = post["title"][:160]
    return t


def publish_zernio(targets, post):
    body = {"title": post["title"], "content": post["text"], "publishNow": True,
            "mediaItems": [{"type": "video", "url": post["video_url"], "thumbnail": post["cover_url"]}],
            "platforms": [_zernio_target(n, a, post) for n, a in targets.items()]}
    headers = {"Idempotency-Key": str(uuid.uuid4())}  # amb la mateixa clau, repetir la petició no publica dos cops
    for attempt in range(3):
        try:
            data = _zernio("POST", "/v1/posts", timeout=600, headers=headers, json=body)
            break
        except requests.RequestException as e:
            if attempt == 2:
                raise PublishError(f"Zernio no respon ({type(e).__name__}); mira si ha publicat abans de repetir-ho") from e
            time.sleep(POLL[0])
    p = data["post"]
    for _ in range(POLL[1]):
        if all(x.get("status") in ("published", "failed", "cancelled") for x in p["platforms"]):
            break
        time.sleep(POLL[0])
        try:
            p = _zernio("GET", f"/v1/posts/{p['_id']}")["post"]
        except (requests.RequestException, PublishError):
            continue
    out = {}
    for x in p["platforms"]:
        ok = x.get("status")
        why = x.get("errorMessage") or x.get("error") or "Zernio no diu per què"
        out[x["platform"]] = ({"ok": False, "error": str(why)[:300]} if ok in ("failed", "cancelled")
                              else {"ok": True, "url": x.get("platformPostUrl") or "", "pending": ok != "published"})
    return out


# ---------- Buffer ----------
def _buffer(query, variables=None):
    r = requests.post(BUFFER, json={"query": query, "variables": variables or {}}, timeout=120,
                      headers={"Authorization": f"Bearer {_ascii('BUFFER_ACCESS_TOKEN')}"})
    try:
        data = r.json()
    except ValueError:
        data = {}
    if r.status_code >= 400 or data.get("errors"):
        why = "; ".join(e.get("message", "") for e in data.get("errors") or []) or r.text
        raise PublishError(f"Buffer {r.status_code}: {why[:300]}")
    return data["data"]


def buffer_accounts():
    out = {}
    for org in _buffer("query { account { organizations { id } } }")["account"]["organizations"]:
        q = """query Channels($id: OrganizationId!) {
          channels(input: { organizationId: $id }) { id name displayName service isDisconnected } }"""
        for c in _buffer(q, {"id": org["id"]})["channels"]:
            if c["service"] in NETWORKS and c.get("isDisconnected"):
                DISCONNECTED.add(c["service"])
            elif c["service"] in NETWORKS:
                out.setdefault(c["service"], {"via": "buffer", "id": c["id"], "name": c.get("displayName") or c.get("name") or ""})
    return out


def buffer_limits(ids):
    """Quants se n'han publicat en 24 h i quants en deixa Buffer. Al pla gratuït, YouTube només en té 1."""
    return _buffer("""query L($input: DailyPostingLimitsInput!) { dailyPostingLimits(input: $input) {
        channelId isAtLimit limit scheduled sent } }""", {"input": {"channelIds": ids}})["dailyPostingLimits"]


def _is_full(account):
    try:
        return any(x["isAtLimit"] for x in buffer_limits([account["id"]]))
    except (PublishError, requests.RequestException, KeyError, TypeError) as e:
        print(f"[límit] no el puc mirar ({e}): ho provo igualment")
        return False


def _buffer_input(net, account, post):
    video = {"url": post["video_url"]}
    if net in ("instagram", "tiktok"):
        video["metadata"] = {"thumbnailOffset": post["cover_ms"]}
    meta = {"instagram": {"type": "reel", "shouldShareToFeed": False, "isAiGenerated": True},
            "tiktok": {"isAiGenerated": True},
            "facebook": {"type": "reel"},
            "youtube": {"title": post["title"][:100], "categoryId": CATEGORY, "type": "short", "privacy": "public",
                        "madeForKids": False, "isAiGenerated": True}}[net]
    return {"channelId": account["id"], "text": post["text"], "assets": [{"video": video}], "needsApproval": False,
            "mode": "shareNow", "schedulingType": "automatic", "metadata": {net: meta}}


def publish_buffer(net, account, post):
    if net == "snapchat":
        raise PublishError("Buffer no publica a Snapchat")
    if net == "youtube" and _is_full(account):
        return {"ok": False, "skipped": "avui no: Buffer gratuït només en deixa 1 cada 24 h"}
    try:
        r = _buffer("""mutation Create($input: CreatePostInput!) { createPost(input: $input) {
            ... on PostActionSuccess { post { id status } }
            ... on MutationError { message } } }""", {"input": _buffer_input(net, account, post)})["createPost"]
    except requests.RequestException as e:  # no es repeteix: podria publicar-se dos cops
        raise PublishError(f"Buffer no respon ({type(e).__name__}); mira si ha publicat abans de repetir-ho") from e
    if not r.get("post"):
        raise PublishError(f"Buffer: {str(r.get('message'))[:300]}")
    pid, p = r["post"]["id"], r["post"]
    for _ in range(POLL[1]):
        time.sleep(POLL[0])
        try:
            p = _buffer("query { post(input: { id: %s }) { id status externalLink error { message } } }" % json.dumps(pid))["post"]
        except (requests.RequestException, PublishError) as e:
            print(f"[publicar] {net}: no puc mirar l'estat ({e})")
            continue
        if p["status"] == "error":
            raise PublishError(f"Buffer: {str((p.get('error') or {}).get('message') or 'no diu per què')[:300]}")
        if p["status"] == "sent" and p.get("externalLink"):
            break
    return {"ok": True, "url": p.get("externalLink") or "", "pending": p["status"] != "sent"}


# ---------- comú ----------
def accounts():
    """Retorna ({xarxa: compte}, [problemes])."""
    found, problems = {}, []
    if not _ascii("BUFFER_ACCESS_TOKEN") and not _ascii("ZERNIO_API_KEY"):
        return found, ["falta el secret BUFFER_ACCESS_TOKEN"]
    for key, load in (("BUFFER_ACCESS_TOKEN", buffer_accounts), ("ZERNIO_API_KEY", zernio_accounts)):
        if not _ascii(key):
            continue
        try:
            found.update(load())  # Zernio va l'últim: guanya si una xarxa és a tots dos
        except (PublishError, requests.RequestException, KeyError, TypeError) as e:
            problems.append(f"{key}: {e}")
    return found, problems


def publish(mp4, cover, cover_ms, meta):
    """Publica a tot el que hi hagi connectat. Retorna {xarxa: {ok, url, pending, error}}; mai llança per culpa d'una xarxa."""
    found, problems = accounts()
    for p in problems:
        print(f"[publicar] {p}")
    if not found:
        raise PublishError("no hi ha cap xarxa connectada: " + "; ".join(problems or ["connecta-les a Zernio o Buffer"]))
    if not has_ftp() and not _ascii("ZERNIO_API_KEY") and not can_use_github():
        raise PublishError("no sé on pujar el vídeo: calen les claus FTP, ZERNIO_API_KEY o executar-ho a GitHub Actions")
    text = f"{meta.get('caption', '')}\n\n{' '.join(meta.get('hashtags', []))}".strip()
    try:
        post = {"title": meta["title"], "text": text, "cover_ms": cover_ms,
                "video_url": upload(mp4, "video/mp4"),
                "cover_url": upload(cover, "image/jpeg") if any(a["via"] == "zernio" for a in found.values()) else ""}
    except (requests.RequestException, OSError, ftplib.Error) as e:
        raise PublishError(f"no he pogut pujar el vídeo: {type(e).__name__}") from e
    out = {}
    zernio = {n: a for n, a in found.items() if a["via"] == "zernio"}
    jobs = ([(list(zernio), lambda: publish_zernio(zernio, post))] if zernio else []) + [
        ([n], lambda n=n, a=a: {n: publish_buffer(n, a, post)}) for n, a in found.items() if a["via"] == "buffer"]
    for nets, job in jobs:
        try:
            out.update(job())
        except (PublishError, requests.RequestException, KeyError, TypeError) as e:
            out.update({n: {"ok": False, "error": f"{e}"[:300]} for n in nets})
    for n in DISCONNECTED - set(found):
        out[n] = {"ok": False, "error": "desconnectat a Buffer: torna'l a connectar a buffer.com"}
    for n, r in out.items():
        print(f"[publicar] {n}: {r}")
    return out


def summary(results):
    lines = []
    for n in NETWORKS:
        r = results.get(n)
        if r and r["ok"]:
            lines.append(f"✅ {n}: {r['url'] or ('encara s’està processant' if r.get('pending') else 'publicat')}")
        elif r and r.get("skipped"):
            lines.append(f"⏭ {n}: {r['skipped']}")
        elif r:
            lines.append(f"❌ {n}: {r['error']}")
    return "\n".join(lines)


def _buffer_owner():
    """Correu del compte de Buffer, mig tapat. No s'escriu mai al registre."""
    if not _ascii("BUFFER_ACCESS_TOKEN"):
        return ""
    try:
        fields = [f["name"] for f in (_buffer('query { __type(name: "Account") { fields { name } } }').get("__type") or {}).get("fields") or []]
        print(f"[compte] camps: {fields}")
        email = _buffer("query { account { email } }")["account"]["email"] if "email" in fields else ""
    except (PublishError, requests.RequestException, KeyError, TypeError):
        email = ""
    print(f"[compte] correu trobat: {'sí' if email else 'no'}")
    if "@" not in email:
        return ""
    user, domain = email.split("@", 1)
    return f"\n\n👤 compte de Buffer: {user[:3]}***{user[-2:] if len(user) > 6 else ''}@{domain}"


def check():
    import telegram
    found, problems = accounts()
    lines = [f"✅ {n}: {a['name']} ({a['via'].capitalize()})" for n, a in found.items()]
    lines += [f"❌ {n}: desconnectat, torna'l a connectar a buffer.com" if n in DISCONNECTED else f"⚪️ {n}: no connectat" for n in NETWORKS if n not in found]
    lines += [f"⚠️ {p}" for p in problems]
    lines += [f"⚠️ falta el secret {k}" for k in ("GEMINI_API_KEY", "SFX_TOKEN") if not _ascii(k)]
    where = "formfriends.com (FTP)" if has_ftp() else "Zernio" if _ascii("ZERNIO_API_KEY") else "la branca video-temporal de GitHub"
    lines.append(f"📦 el vídeo es puja a: {where}")
    if _ascii("BUFFER_ACCESS_TOKEN"):  # qui és de debò cada compte: el nom visible pot no ser l'usuari
        try:
            fields = [f["name"] for f in (_buffer('query { __type(name: "Channel") { fields { name } } }').get("__type") or {}).get("fields") or []]
            ask = " ".join(f for f in ("name", "displayName", "service", "externalLink", "isDisconnected") if f in fields)
            for org in _buffer("query { account { organizations { id name } } }")["account"]["organizations"]:
                for c in _buffer("query($id: OrganizationId!) { channels(input: { organizationId: $id }) { %s } }" % ask, {"id": org["id"]})["channels"]:
                    print(f"[canal] {c}")
        except (PublishError, requests.RequestException, KeyError, TypeError) as e:
            print(f"[canal] {e}")
    if _ascii("BUFFER_ACCESS_TOKEN"):  # els camps que fem servir han d'existir a l'API de Buffer d'avui
        try:
            found_ids = {a["id"]: n for n, a in found.items() if a["via"] == "buffer"}
            for x in buffer_limits(list(found_ids)):
                print(f"[límit] {found_ids[x['channelId']]}: {x['sent']} de {x['limit']} en 24 h{' (ple)' if x['isAtLimit'] else ''}")
        except (PublishError, requests.RequestException, KeyError, TypeError) as e:
            print(f"[límit] {e}")
        need = {"CreatePostInput": ["channelId", "text", "assets", "needsApproval", "mode", "schedulingType", "metadata"],
                "InstagramPostMetadataInput": ["type", "shouldShareToFeed", "isAiGenerated"],
                "TikTokPostMetadataInput": ["isAiGenerated"], "FacebookPostMetadataInput": ["type"],
                "YoutubePostMetadataInput": ["title", "categoryId", "type", "privacy", "madeForKids", "isAiGenerated"]}
        for name, fields in need.items():
            try:
                t = _buffer('query { __type(name: "%s") { inputFields { name type { name kind ofType { name kind enumValues { name } } enumValues { name } } } } }' % name).get("__type")
                have = [f["name"] for f in (t or {}).get("inputFields") or []]
                print(f"[buffer] {name}: {have}")
                for f in (t or {}).get("inputFields") or []:  # valors admesos (privacy, type...)
                    kind = f["type"].get("ofType") or f["type"]
                    print(f"[buffer]   {f['name']}: {f['type']['kind']} {kind['name']} {[v['name'] for v in kind.get('enumValues') or []]}")
                missing = [f for f in fields if f not in have]
                if have and missing:
                    lines.append(f"⚠️ Buffer ha canviat {name}: falta {', '.join(missing)}")
            except (PublishError, requests.RequestException) as e:
                print(f"[buffer] {name}: {e}")
    text = "🔌 Comptes per publicar (no s'ha publicat res)\n\n" + "\n".join(lines)
    print(text)
    telegram.send_message(text + _buffer_owner())  # el correu, només per Telegram: el registre de GitHub és públic
    return 1 if not found else 0


if __name__ == "__main__":
    sys.exit(check())
