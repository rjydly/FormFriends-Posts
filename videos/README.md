# FormFriends · vídeos d'humor automàtics

Dos cops al dia, GitHub Actions fa sol un vídeo curt (20-32 s) d'humor de parella amb els ninots d'Oops History, per enviar a la parella:
*"You made plans with your girlfriend. She fell back asleep. Damn."* Tot amb serveis gratuïts.

1. **Guió** (Gemini): tria una situació nova i escriu l'acudit. No repeteix cap tema dels últims 30 vídeos, apuntats a `shorts/temes.md`.
2. **Veu** (Gemini TTS), amb la mateixa veu i el mateix prompt que Oops History. Si falla, Edge TTS. Els silencis massa llargs entre frases es retallen, i la paraula de l'acudit («Damn.», «Of course.»...) s'allarga i s'apuja una mica. Les paraules es canvien a `pipeline/catch.py`.
3. **Temps de cada paraula** amb Whisper.
4. **Animació** (Gemini): escriu només les escenes. El ninot, la parella de sempre, el llit, el mòbil, els missatges i els subtítols surten de `skill/`.
   Es prova al navegador i, si falla, Gemini ho repara. Després mira captures i corregeix el que es vegi malament.
5. **Targeta final**: sobre l'última frase ("Send this to your sleepy one.") surt una enquesta de FormFriends i `formfriends.com`.
   La posa sempre `skill/brand.js`, no Gemini: la marca no canvia mai.
6. **So i render**: MP4 1080×1920, 30 fps, amb els sons d'`oops-sfx`.
7. **Telegram**: t'arriben el vídeo i la portada. Si està activat, també es publica per Buffer.

Tot queda a `shorts/AAAA-MM-DD-tema/`. `shorts/exemple-brunch` és el vídeo de referència que veu Gemini cada dia: si el millores, milloren tots.

## Secrets (Settings → Secrets and variables → Actions)

| Secret | D'on surt |
|---|---|
| `GEMINI_API_KEY` | https://aistudio.google.com/apikey. El límit gratuït és compartit amb `oops-history` si la clau és del mateix projecte |
| `SFX_TOKEN` | El mateix que a `oops-history`. Sense, els sons són sintetitzats |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `BUFFER_ACCESS_TOKEN` | Els que ja fan servir els carrusels |
| `FTP_HOST`, `FTP_USER`, `FTP_PASS` | Opcionals. Sense, Buffer agafa el vídeo de la branca `video-temporal`, que només guarda l'últim |

Els workflows són a `.github/workflows` de l'arrel del repo i treballen dins de `videos/`.

- **Prova sense gastar Gemini**: Actions → *Vídeo diari* → *Run workflow* amb `mode: test` i `publish: no`. Torna a fer l'exemple i te l'envia.
- **Vídeo nou**: el mateix amb `mode: full`. A `topic` pots posar la situació que vulguis, p. ex. `she steals your fries`.

## Publicar

Els dos vídeos de cada dia es publiquen sols: TikTok, Instagram (només a Reels) i YouTube, que amb Buffer gratuït n'accepta 1 cada 24 h. Per aturar-ho: `PUBLICAR_CADA_DIA: "no"` a `.github/workflows/daily-short.yml`.
Actions → *Comprovar comptes* t'envia què hi ha connectat, sense publicar res. Per publicar un vídeo ja fet: `mode: test`,
`test_short: <carpeta>`, `publish: yes`.

**Reserva**: amb `chain: yes` fa vídeos un darrere l'altre fins a tenir-ne 10 de guardats, o fins a 2 errors seguits. Si un dia que toca
publicar Gemini no respon, surt el més antic de la reserva.

## Opcions (Variables)

`GEMINI_MODELS`, `GEMINI_TTS_MODELS`, `GEMINI_THINKING_LEVEL`, `TTS_VOICE` (per defecte `Puck`), `TTS_STYLE`, `WHISPER_MODEL` i `REVIEW_ROUNDS` (1). El to dels guions es canvia a `skill/short-studio.md`, seccions 0 i 1.

## Alerta

Aquest repo és públic: **no hi pugis mai el `.sfxpack`** (la llicència dels sons no ho permet; el `.gitignore` ja l'exclou).

## Horari (cron-job.org)

L'horari de GitHub surt hores tard i a vegades se salta dies, així que els vídeos i els carrusels els engega [cron-job.org](https://cron-job.org) a l'hora justa.
L'horari de GitHub queda de recanvi: només fa la feina si fa més de 24 hores que cron-job.org no diu res (`.github/scripts/torn.sh`).

| Tasca | Adreça (POST) | Cos | Hora de Barcelona |
|---|---|---|---|
| Vídeos | `https://api.github.com/repos/rjydly/FormFriends-Posts/actions/workflows/daily-short.yml/dispatches` | `{"ref":"main","inputs":{"origen":"cronjob"}}` | `15 17,22 * * *` |
| Carrusels | `https://api.github.com/repos/rjydly/FormFriends-Posts/actions/workflows/post_workflow.yml/dispatches` | `{"ref":"main","inputs":{"origen":"cronjob"}}` | `0 9,15,21 * * *` |

Capçaleres: `Authorization: Bearer <clau>` i `Accept: application/vnd.github+json`. La clau és un *fine-grained token* només d'aquest repo, amb *Actions: Read and write*.
Va guardada només a cron-job.org: no s'ha de posar mai en aquest repo, que és públic. Quan caduqui, se n'ha de fer una de nova.
