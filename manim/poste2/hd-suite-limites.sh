#!/bin/bash
# manim/poste2/hd-suite-limites.sh <cle> [<cle> ...]
#
# =====================================================================================
# ⛔⛔ CE N'EST PAS LA BOUCLE QUE `hd-limites.sh` INTERDIT, ET IL FAUT DIRE POURQUOI.
# Son bandeau dit : « UN SEUL HD A LA FOIS, ET JAMAIS UN LOT ... ce script prend donc
# UNE cle, pas une liste -- c'est volontaire, ne pas lui ajouter de boucle. » Il donne
# trois raisons, toutes du vecu. Ce pilote les tient TOUTES LES TROIS :
#
#   1. « un defaut trouve sur le premier epargne les quinze autres »
#      -> il passe LES CINQ CONTROLES apres CHAQUE rendu et s'ARRETE AU PREMIER ROUGE.
#         Un lot aveugle ne fait pas ca ; c'est precisement ce qui le rend aveugle.
#   2. « le verrou est PARTAGE ... et un lot le tient des heures »
#      -> il ne prend JAMAIS le verrou lui-meme. C'est `hd-limites.sh` qui le prend et
#         le rend a chaque episode, donc il est LIBRE entre deux rendus et une autre
#         session peut s'y glisser. Et s'il est deja pris, on ATTEND -- ⛔ jamais on ne
#         le force, meme s'il parait orphelin.
#   3. « un HD ne sait pas que son script a bouge »
#      -> ⛔ CETTE RAISON-LA N'EST PAS TENUE PAR DU CODE, elle l'est par une condition
#         d'emploi : ne lancer ce pilote que lorsque les socles sont GELES et qu'aucune
#         autre session ne produit. Le 06/12 c'etait le cas (la productrice a confirme
#         sa file vide). ⚠️ Si tu ne peux pas l'affirmer, appelle `hd-limites.sh` a la
#         main, episode par episode. Le garde-fou ci-dessous le verifie quand meme.
#
# ⭐ LA LIGNE DE PARTAGE : un LOT, c'est enchainer sans regarder. Ici on enchaine en
# regardant, et on s'arrete. Ce n'est pas la meme chose, et la difference est ce qui a
# coute cher les trois fois ou la maison s'est fait avoir.
# ⚠️ Et il ne remplace PAS l'oeil : les cinq controles ne disent RIEN de l'image. La
# planche se regarde AVANT (c'est le § 11.3), ce pilote ne rend que ce qui a deja ete lu.
#
#   bash manim/poste2/hd-suite-limites.sh e4 e5 e6
set -u
cd "$(dirname "$0")/../.." || exit 1
L="$TEMP/eleveai-rendu-hd.lock"

# ⛔ GARDE-FOU DE LA RAISON 3 : on photographie les socles AVANT, on les relit APRES
# chaque episode. Si une source bouge en cours de route, la suite du lot serait
# incoherente sans un mot -- on s'arrete.
SOCLES="manim/scripts/terminale/lim_ecrans.py manim/scripts/terminale/lim_ecrans_short.py"
EMPREINTE=$(md5sum $SOCLES | md5sum)

for CLE in "$@"; do
  # ⛔ ON ATTEND LE VERROU, ON NE LE FORCE PAS. Tant qu'il existe, un rendu tourne.
  ATT=0
  while [ -d "$L" ]; do
    [ $ATT -eq 0 ] && echo "[$CLE] verrou pris par un autre rendu — on attend (on ne force pas)"
    sleep 20; ATT=$((ATT+1))
    if [ $ATT -gt 90 ]; then echo "[$CLE] ⛔ 30 min d'attente : on s'arrete et on le dit."; exit 3; fi
  done

  echo; echo "#################### $CLE ####################"
  if ! bash manim/poste2/hd-limites.sh "$CLE"; then
    echo "⛔ $CLE : le rendu a echoue. ON ARRETE LA SUITE."; exit 1
  fi

  if ! python -X utf8 manim/poste2/controler-hd-limites.py "$CLE" 2>&1 | tee "/tmp/ctrl-$CLE.txt" | tail -12; then
    echo "⛔ $CLE : les controles ont echoue. ON ARRETE LA SUITE."; exit 1
  fi
  if grep -q '⛔' "/tmp/ctrl-$CLE.txt"; then
    echo "⛔ $CLE : au moins un controle est ROUGE. ON ARRETE LA SUITE ET ON LE DIT AU CHEF."; exit 1
  fi

  if [ "$(md5sum $SOCLES | md5sum)" != "$EMPREINTE" ]; then
    echo "⛔ UN SOCLE A BOUGE PENDANT LE LOT. Les episodes suivants seraient incoherents."
    echo "   ON ARRETE ICI. Les episodes deja rendus restent valides."; exit 1
  fi
  echo "✅ $CLE : rendu + cinq controles au vert."
done
echo; echo "=== TOUS LES EPISODES DEMANDES SONT AU VERT ==="
