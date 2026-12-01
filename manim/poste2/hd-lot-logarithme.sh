#!/bin/bash
# manim/poste2/hd-lot-logarithme.sh <cle> [<cle> ...]
# Enchaine les HD du logarithme UN PAR UN, controles compris, et s'ARRETE a la
# premiere faute.
#
# ⛔⛔ CE N'EST PAS UN LOT AU SENS INTERDIT PAR `hd-logarithme.sh`, ET LA DIFFERENCE
# TIENT EN UNE LIGNE : il ne passe a l'episode suivant QUE si les cinq controles du
# precedent sont au vert. Les trois raisons de l'interdiction sont tenues :
#   · « un defaut trouve sur le premier epargne les suivants » -> on s'arrete dessus ;
#   · « le verrou tenu des heures » -> `hd-logarithme.sh` le prend et le REND a chaque
#     episode, donc il est libre entre deux ;
#   · « une correction entree au milieu rend le reste incoherent » -> on ne touche a
#     aucun script pendant le passage, et la fraicheur est re-controlee a chaque fois.
# ⛔ Ce qu'il ne fait PAS, et qui reste a faire a la main : REGARDER L'IMAGE. Les cinq
# controles ne disent rien de ce qui est a l'ecran.
set -u
cd "$(dirname "$0")/../.." || exit 1
[ $# -ge 1 ] || { echo "usage: $0 e1 e2 ... (au moins une cle)"; exit 2; }
debut=$(date +%s)
for cle in "$@"; do
  echo "######## $cle  $(date +%H:%M:%S) ########"
  if ! bash manim/poste2/hd-logarithme.sh "$cle"; then
    echo "⛔⛔ ARRET sur le RENDU de $cle. Les cles suivantes ne sont PAS rendues."
    exit 1
  fi
  if ! python -X utf8 manim/poste2/controler-hd-logarithme.py "$cle"; then
    echo "⛔⛔ ARRET sur les CONTROLES de $cle. Les cles suivantes ne sont PAS rendues."
    exit 1
  fi
done
echo "######## LOT TERMINE : $# episode(s), $(( $(date +%s) - debut ))s ########"
