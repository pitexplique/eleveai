#!/bin/bash
# manim/poste2/hd-logarithme.sh <cle>
# UN SEUL rendu HD de la serie « FONCTION LOGARITHME NEPERIEN » (Tle spe), sous verrou.
#
#   bash manim/poste2/hd-logarithme.sh e1
#
# ⭐ Recopie de `hd-sinus-cosinus.sh` -- convention terminale : on recopie, on
# n'importe pas. Le verrou `$TEMP/eleveai-rendu-hd.lock` est le MEME : il est
# partage avec toutes les series de la machine, et c'est voulu.
#
# ⛔⛔ UN SEUL HD A LA FOIS, ET JAMAIS UN LOT. Trois raisons, toutes du vecu (§ 11.2 de
# la note) : un defaut trouve sur le premier epargne les sept autres ; le verrou est
# PARTAGE avec les autres sessions de la machine et un lot le tient des heures ; et un
# HD ne sait pas que son script a bouge, donc une correction entree au milieu d'un lot
# rend le reste du lot incoherent sans un mot. Ce script prend donc UNE cle, pas une
# liste -- c'est volontaire, ne pas lui ajouter de boucle.
#
# ⛔ LE VERROU NE SE FORCE JAMAIS. `mkdir` est le mutex : il echoue si le dossier
# existe, et c'est exactement le signal « un autre rendu tourne ». On ATTEND. Un verrou
# orphelin bloque toute la machine, mais le supprimer pendant qu'un rendu tourne est
# pire : on ne le fait pas sans la parole du chef d'orchestre.
# ⚠️ `trap ... EXIT` : le verrou est rendu meme si manim echoue ou si on interrompt.
#
# ⚠️ Memoire : au moins 2,5 Go libres avant de lancer (regle de la maison). On MESURE
# et on refuse plutot que de partir vers un MemoryError a la quinzieme minute.
#
# ⭐ Les shorts sortent en 1080x1920 et exigent `-r 1080,1920` : sans lui, `-qh` rend
# du paysage, le rendu reussit et le MP4 a l'air normal. Meme piege qu'en `-ql`.
set -u
cd "$(dirname "$0")/../.." || exit 1
export PYTHONIOENCODING=utf-8

case "${1:-}" in
  e1) SCRIPT=ln_definition;                  SCENE=LnDefinition;                R="" ;;
  e2) SCRIPT=ln_proprietes;                  SCENE=LnProprietes;                R="" ;;
  e3) SCRIPT=ln_deriver;                     SCENE=LnDeriver;                   R="" ;;
  e4) SCRIPT=ln_equation_inequation;         SCENE=LnEquationInequation;        R="" ;;
  e5) SCRIPT=ln_limite;                      SCENE=LnLimite;                    R="" ;;
  e6) SCRIPT=ln_defi;                        SCENE=LnDefi;                      R="" ;;
  s1) SCRIPT=ln_definition_short;            SCENE=LnDefinitionShort;           R="-r 1080,1920" ;;
  s2) SCRIPT=ln_proprietes_short;            SCENE=LnProprietesShort;           R="-r 1080,1920" ;;
  s3) SCRIPT=ln_deriver_short;               SCENE=LnDeriverShort;              R="-r 1080,1920" ;;
  s4) SCRIPT=ln_equation_inequation_short;   SCENE=LnEquationInequationShort;   R="-r 1080,1920" ;;
  s5) SCRIPT=ln_limite_short;                SCENE=LnLimiteShort;               R="-r 1080,1920" ;;
  s6) SCRIPT=ln_defi_short;                  SCENE=LnDefiShort;                 R="-r 1080,1920" ;;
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

MEDIA=manim/scripts/terminale/media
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
echo "⭐ Maintenant les CINQ controles : python -X utf8 manim/poste2/controler-hd-logarithme.py $CLE"
