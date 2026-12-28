#!/usr/bin/env bash
# Decideix si aquesta execució automàtica ha de fer la feina. Escriu go=yes o go=no.
#   · Llançada a mà: sempre sí.
#   · cron-job.org (origen=cronjob): sí, si no n'hi ha hagut cap altra de cron-job.org fa menys d'1 hora (avís repetit).
#   · Horari de GitHub: només és el recanvi. Sí, si fa més de 24 hores que cron-job.org no diu res.
# Si no es pot mirar, sí: val més un de més que cap.
set -uo pipefail
say() { echo "[torn] $2"; echo "go=$1" >> "${GITHUB_OUTPUT:-/dev/stdout}"; exit 0; }

if [ "$ORIGEN" = cronjob ]; then window=1; elif [ "$EVENT" = schedule ]; then window=24; else say yes "llançada a mà"; fi

since=$(date -u -d "$window hours ago" +%Y-%m-%dT%H:%M:%SZ)
n=$(gh api "repos/$REPO/actions/workflows/$WORKFLOW/runs?event=workflow_dispatch&per_page=100&created=%3E%3D$since" \
  --jq "[.workflow_runs[] | select((.display_title | contains(\"cron-job.org\")) and .id != $RUN_ID and .conclusion != \"cancelled\")] | length") \
  || say yes "no puc mirar les anteriors: endavant"

if [ "$n" -gt 0 ]; then say no "cron-job.org ja n'ha engegat $n en $window h: no cal fer res"; fi
say yes "cap de cron-job.org en $window h: endavant"
