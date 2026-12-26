#!/usr/bin/env bash
# Baixa el paquet de sons a $1 del repo privat oops-sfx (secret SFX_TOKEN).
# Aquest repo és públic i la llicència dels sons no permet publicar-los: no s'hi ha de pujar mai el .sfxpack.
# Sense clau, o si falla, no s'atura res: mix_audio.mjs fa servir sons sintetitzats.
set -uo pipefail
out="$1"

if [ -z "${SFX_TOKEN:-}" ]; then
  echo "::warning::Sense el secret SFX_TOKEN: el vídeo portarà sons sintetitzats."
  exit 0
fi
# amb curl i no amb gh: gh tracta la resposta com a text i malmet el fitxer
if curl -fsSL --retry 3 -H "Authorization: Bearer $SFX_TOKEN" -H "Accept: application/vnd.github.raw+json" \
     "https://api.github.com/repos/$SFX_REPO/contents/captainrivet.sfxpack" -o "$out" && [ "$(head -c 8 "$out")" = "SFXPACK1" ]; then
  echo "[sons] baixats del repo privat $SFX_REPO"
else
  rm -f "$out"
  echo "::warning::SFX_TOKEN no ha pogut baixar els sons de $SFX_REPO (clau caducada o sense permís?): sons sintetitzats."
fi
