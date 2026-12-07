#!/bin/bash
# manim/poste2/r2-limites.sh — envoie sur R2 les SEULS fichiers de la serie « LIMITES
# DE FONCTIONS » (Tle spe), un par un, puis RELIT la taille servie par R2.
#
# ⛔⛔ POURQUOI PAS `scripts/r2-videos.ps1 -Envoyer` : il fait `rclone copy manim/sorties
# → bucket`, c'est-a-dire TOUT l'arbre. Il enverrait aussi les sorties d'une autre
# session en cours. Regle de la maison : on mesure partout, on n'ECRIT que dans son
# territoire. Ici : 24 fichiers nommes, pas un de plus.
# ⛔⛔ Et JAMAIS `node scripts/generer-videos-r2.mjs` : il efface du registre toute video
# non declaree. Le registre a ete ecrit a la main, a cote de cet envoi.
#
# ⭐ Le controle n'est pas le code de sortie de rclone : on redemande a R2 la taille du
# fichier SERVI (Content-Length) et on la compare a l'octet pres a la taille locale.
set -u
cd "$(dirname "$0")/../.." || exit 1
BASE=https://pub-a5bab809c9be4ab6a33fe47c1aa68b5b.r2.dev
ok=0; ko=0
for dossier in lim-reference lim-operations lim-infini lim-point lim-asymptote lim-defi; do
  D=manim/sorties/terminale/maths/analyse/$dossier
  C=terminale/maths/analyse/$dossier
  for f in "$D"/*; do
    n=$(basename "$f")
    powershell -NoProfile -ExecutionPolicy Bypass -File scripts/r2-videos.ps1 \
      -Rclone "copyto $D/$n R2:$C/$n" >/dev/null 2>&1
    loc=$(stat -c %s "$f")
    dist=$(curl -sI "$BASE/$C/$n" | tr -d '\r' | awk -F': ' 'tolower($1)=="content-length"{print $2}')
    if [ "$loc" = "$dist" ]; then ok=$((ok+1)); etat=OK; else ko=$((ko+1)); etat=ECART; fi
    printf '%-6s %-62s local=%s R2=%s\n' "$etat" "$n" "$loc" "${dist:-rien}"
  done
done
echo "=== $ok servis a la taille exacte, $ko ecarts ==="
[ "$ko" = 0 ]
