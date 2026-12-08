#!/bin/bash
# Envoie sur R2 les SEULS 12 fichiers des 4 shorts « Limites de fonctions » faits sur poste 1 (08/12/2026),
# un par un (jamais `r2-videos.ps1 -Envoyer`, qui copie tout manim/sorties), puis relit la taille SERVIE.
# Modèle : manim/poste2/r2-limites.sh.
set -u
cd "$(dirname "$0")/../.." || exit 1
BASE=https://pub-a5bab809c9be4ab6a33fe47c1aa68b5b.r2.dev
ok=0; ko=0
for m in infini point asymptote defi; do
  D=manim/sorties/terminale/maths/analyse/lim-$m
  C=terminale/maths/analyse/lim-$m
  for ext in mp4 png vignette.webp; do
    n=eleveai-maths-terminale-lim-$m-short.$ext
    powershell -NoProfile -ExecutionPolicy Bypass -File scripts/r2-videos.ps1 -Rclone "copyto $D/$n R2:$C/$n" >/dev/null 2>&1
    loc=$(stat -c %s "$D/$n")
    dist=$(curl -sI "$BASE/$C/$n" | tr -d '\r' | awk -F': ' 'tolower($1)=="content-length"{print $2}')
    if [ "$loc" = "$dist" ]; then ok=$((ok+1)); etat=OK; else ko=$((ko+1)); etat=ECART; fi
    printf '%-6s %-55s local=%s R2=%s\n' "$etat" "$n" "$loc" "${dist:-rien}"
  done
done
echo "=== $ok servis a la taille exacte, $ko ecarts ==="
[ "$ko" = 0 ]
