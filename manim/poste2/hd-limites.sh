#!/bin/bash
# manim/poste2/hd-limites.sh <cle>
# UN SEUL rendu HD de la serie « LIMITES DE FONCTIONS » (Tle spe), sous verrou.
#
# =====================================================================================
# ⛔⛔ RECOPIE de `manim/poste2/hd-derivation.sh`, qui sert les SEIZE episodes de la serie
# « derivation et variations » RENDUS EN HD LE 01/12/2026. On recopie, on ne modifie
# JAMAIS l'outil d'une serie deja servie.
# ⭐ Ce qui a change : la table des DOUZE et `media-lim`.
# ⛔⛔ LE VERROU N'EST PAS TOUCHE : `%TEMP%/eleveai-rendu-hd.lock`, mutex
#   `mkdir`/`rmdir`, est PARTAGE avec les autres series de terminale, et c'est
#   VOULU. On ne le supprime pas « parce qu'il traine », on n'en fabrique pas
#   un second. ⚠️ Verifie le 01/12 : un verrou qui paraissait orphelin etait
#   son propre rendu.
# =====================================================================================
#
#   bash manim/poste2/hd-limites.sh e2
#
# ⭐ Recopie de `hd-logarithme.sh` -- convention terminale : on recopie, on n'importe
# pas, on ne modifie pas l'outil d'une serie deja servie. Le verrou
# `$TEMP/eleveai-rendu-hd.lock` est le MEME : il est partage avec toutes les series de
# la machine, et c'est voulu.
#
# ⚠️⚠️ LA SEULE DIFFERENCE DE FOND AVEC LE MODELE, ET ELLE SE RATE EN SILENCE :
# `MEDIA` vaut ici `media-lim` et non `media`, parce que c'est la que `-ql` de cette
# serie ont ete rendus. Un HD range dans `media` serait comparé par le controle n° 1 a
# un `-ql` ABSENT : le controle dirait « pas de -ql pour comparer » au lieu de mesurer,
# et c'est justement le controle qui voit une scene TRONQUEE.
#
# ⛔⛔ UN SEUL HD A LA FOIS, ET JAMAIS UN LOT. Trois raisons, toutes du vecu : un defaut
# trouve sur le premier epargne les quinze autres ; le verrou est PARTAGE avec les
# autres sessions de la machine et un lot le tient des heures ; et un HD ne sait pas que
# son script a bouge, donc une correction entree au milieu d'un lot rend le reste du lot
# incoherent sans un mot. Ce script prend donc UNE cle, pas une liste -- c'est
# volontaire, ne pas lui ajouter de boucle.
#
# ⛔ LE VERROU NE SE FORCE JAMAIS. `mkdir` est le mutex : il echoue si le dossier
# existe, et c'est exactement le signal « un autre rendu tourne ». On ATTEND. Un verrou
# orphelin bloque toute la machine, mais le supprimer pendant qu'un rendu tourne est
# pire : on ne le fait pas sans la parole du chef d'orchestre.
# ⚠️ `trap ... EXIT` : le verrou est rendu meme si manim echoue ou si on interrompt.
#
# ⚠️ Memoire : au moins 2,5 Go libres avant de lancer (regle de la maison). On MESURE et
# on refuse plutot que de partir vers un MemoryError a la quinzieme minute.
#
# ⭐ Les shorts sortent en 1080x1920 et exigent `-r 1080,1920` : sans lui, `-qh` rend du
# paysage, le rendu reussit et le MP4 a l'air normal. Meme piege qu'en `-ql`.
# ⚠️ Et Manim les range alors dans `1920p60`, PAS `1080p60` : il nomme d'apres la
# HAUTEUR. Un controle qui cherche `1080p60` en dur ne trouve rien sur un short juste.
set -u
cd "$(dirname "$0")/../.." || exit 1
export PYTHONIOENCODING=utf-8

case "${1:-}" in
  e1) SCRIPT=lim_reference;         SCENE=LimReference;              R="" ;;
  e2) SCRIPT=lim_operations;        SCENE=LimOperations;             R="" ;;
  e3) SCRIPT=lim_infini;            SCENE=LimInfini;                 R="" ;;
  e4) SCRIPT=lim_point;             SCENE=LimPoint;                  R="" ;;
  e5) SCRIPT=lim_asymptote;         SCENE=LimAsymptote;              R="" ;;
  e6) SCRIPT=lim_defi;              SCENE=LimDefi;                   R="" ;;
  s1) SCRIPT=lim_reference_short;   SCENE=LimReferenceShort;         R="-r 1080,1920" ;;
  s2) SCRIPT=lim_operations_short;  SCENE=LimOperationsShort;        R="-r 1080,1920" ;;
  s3) SCRIPT=lim_infini_short;      SCENE=LimInfiniShort;            R="-r 1080,1920" ;;
  s4) SCRIPT=lim_point_short;       SCENE=LimPointShort;             R="-r 1080,1920" ;;
  s5) SCRIPT=lim_asymptote_short;   SCENE=LimAsymptoteShort;         R="-r 1080,1920" ;;
  s6) SCRIPT=lim_defi_short;        SCENE=LimDefiShort;              R="-r 1080,1920" ;;
  *)  echo "usage: $0 e1..e6|s1..s6  (UN SEUL)"; exit 2 ;;
esac
CLE="$1"

LIBRE=$(powershell -NoProfile -Command \
  "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,2)" \
  | tr -d '\r' | tr ',' '.')
echo "memoire libre : $LIBRE Go"
if awk "BEGIN{exit !($LIBRE < 2.5)}"; then
  echo "ECHEC : moins de 2,5 Go libres — on n'entre pas dans un rendu HD pour mourir"
  echo "        en MemoryError a la quinzieme minute. Attendre et relancer."
  exit 1
fi

L="$TEMP/eleveai-rendu-hd.lock"
if ! mkdir "$L" 2>/dev/null; then
  echo "VERROU PRIS : un autre rendu HD tourne sur cette machine. ⛔ On ne le force pas."
  echo "              ($L)"
  exit 3
fi
trap 'rmdir "$L" 2>/dev/null' EXIT
echo "verrou pris : $L"

MEDIA=manim/scripts/terminale/media-lim
LOG="manim/poste2/hd-$CLE-$SCRIPT.log"
MP4=$(ls $MEDIA/videos/$SCRIPT/*/"$CLE-hd.mp4" 2>/dev/null | head -1)
[ -n "${MP4:-}" ] && rm -f "$MP4"       # jamais de HD herite

echo "=== HD $CLE  $SCRIPT  $SCENE  $(date +%H:%M:%S) ==="
python -m manim render -qh $R --disable_caching \
  "manim/scripts/terminale/$SCRIPT.py" "$SCENE" \
  -o "$CLE-hd" --media_dir "$MEDIA" > "$LOG" 2>&1
rc=$?
rmdir "$L" 2>/dev/null
trap - EXIT
echo "verrou rendu · manim rc=$rc · $(date +%H:%M:%S)"
if [ $rc -ne 0 ]; then
  echo "ECHEC manim rc=$rc"; tail -20 "$LOG"; exit 1
fi
MP4=$(find $MEDIA/videos/$SCRIPT -name "$CLE-hd.mp4" | head -1)
if [ -z "$MP4" ]; then
  echo "ECHEC : aucun MP4 produit (⚠️ un short se range dans 1920p60, pas 1080p60)"
  exit 1
fi
echo "MP4 : $MP4"
echo "⭐ Maintenant les CINQ controles : python -X utf8 manim/poste2/controler-hd-limites.py $CLE"
