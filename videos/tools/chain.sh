#!/usr/bin/env bash
# Cadena de la reserva: decideix si es llança un altre short. S'atura amb 2 errors seguits o amb la reserva plena.
set -euo pipefail
MAX_STORED="${MAX_STORED:-10}"

say() {
  echo "$1"
  [ -z "${TELEGRAM_BOT_TOKEN:-}" ] || curl -sS -o /dev/null --data-urlencode "chat_id=$TELEGRAM_CHAT_ID" --data-urlencode "text=$1" \
    "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/sendMessage" || true
}

fails=0
[ "$OK" = success ] || fails=$(( ${FAILS:-0} + 1 ))
if [ "$fails" -ge 2 ]; then
  say "⏹ Reserva aturada: 2 errors seguits (segurament s'ha acabat el límit gratuït de Gemini)."
  exit 0
fi

git fetch -q --depth 1 origin "$REF" && git reset -q --hard FETCH_HEAD  # el short acabat de fer ja és al remot
stored=$(grep -l '"reserva": true' shorts/20*/meta.json 2>/dev/null | xargs -r grep -L '"publicat"' | wc -l)
echo "vídeos a la reserva: $stored de $MAX_STORED"
if [ "$stored" -ge "$MAX_STORED" ]; then
  say "✅ Reserva plena: $stored vídeos a punt."
  exit 0
fi

gh api -X POST "repos/$REPO/actions/workflows/daily-short.yml/dispatches" -f ref="$REF" \
  -f 'inputs[mode]=full' -f 'inputs[publish]=no' -f 'inputs[chain]=yes' -f "inputs[fails]=$fails"
echo "llançat el següent (errors seguits: $fails)"
