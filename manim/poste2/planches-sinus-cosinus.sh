#!/bin/bash
# Les planches -ql de la serie « FONCTIONS SINUS ET COSINUS » (Tle spe).
# -ql seulement : aucun HD, le verrou de rendu HD n'est pas pris.
#
#   bash manim/poste2/planches-sinus-cosinus.sh          # les 4 paysages
#   bash manim/poste2/planches-sinus-cosinus.sh e2       # un seul
#   bash manim/poste2/planches-sinus-cosinus.sh shorts   # les 4 shorts
#
# ⛔⛔ RECOPIE DE `planches-tvi.sh` (serie continuite), ET LES DEUX GARDES SONT
# RECOPIEES AVEC. Elles viennent d'une panne reelle du 27/11 : les 5 rendus Manim
# avaient echoue en UnicodeEncodeError (console Windows en cp1252) et le script avait
# fabrique 5 planches a partir des MP4 DEJA PRESENTS -- dont trois dataient de cinq
# heures plus tot. Les planches avaient l'air normales et montraient un etat du code
# qui n'existait plus. D'ou :
#   · PYTHONIOENCODING=utf-8 ;
#   · le MP4 est EFFACE avant le rendu (jamais de MP4 herite) ;
#   · et s'il reste plus vieux que son script, on REFUSE la planche.
# ⚠️ Pourquoi un script de plus et pas un argument de plus a `planches-tvi.sh` :
# celui-la sert une serie EN PRODUCTION depuis le 27/11, et la regle de la maison
# interdit d'y toucher. C'est la meme raison qui a fait recopier `trigo_ecrans.py`
# depuis `analyse_ecrans.py`. ⛔ Celui-ci REFAIT ; `fraicheur-sinus-cosinus.py` DIT.
# Ne pas en ecrire un troisieme.
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

PAYSAGES=("e2:trigo_inequation_cos:TrigoInequationCos"
          "e3:trigo_etude_fonction:TrigoEtudeFonction"
          "e4:trigo_primitives:TrigoPrimitives"
          "e1:trigo_equation_cos:TrigoEquationCos")
SHORTS=("s1:trigo_equation_cos_short:TrigoEquationCosShort"
        "s2:trigo_inequation_cos_short:TrigoInequationCosShort"
        "s3:trigo_etude_fonction_short:TrigoEtudeFonctionShort"
        "s4:trigo_primitives_short:TrigoPrimitivesShort")

case "${1:-paysages}" in
  shorts)  LOT=("${SHORTS[@]}") ;;
  tout)    LOT=("${PAYSAGES[@]}" "${SHORTS[@]}") ;;
  e1|e2|e3|e4|s1|s2|s3|s4)
           LOT=()
           for c in "${PAYSAGES[@]}" "${SHORTS[@]}"; do
             [ "${c%%:*}" = "$1" ] && LOT+=("$c")
           done ;;
  *)       LOT=("${PAYSAGES[@]}") ;;
esac

mkdir -p planches-sinus-cosinus
echecs=0
for couple in "${LOT[@]}"; do
  cle="${couple%%:*}"; reste="${couple#*:}"
  script="${reste%%:*}"; scene="${reste##*:}"
  src="manim/scripts/terminale/$script.py"
  # ⚠️ MANIM RANGE SELON LA HAUTEUR EN PIXELS, PAS SELON LA QUALITE : un paysage -ql
  # sort dans `480p15`, un short rendu en 480x854 sort dans `854p15`. Le premier jet
  # cherchait `480p15` pour tout le monde -- le rendu reussissait et le garde
  # « aucun MP4 produit » s'allumait. ⭐ Il a bien fait son travail : sans lui, la
  # planche aurait ete refaite a partir du VIEUX mp4 16:9, et elle aurait eu l'air
  # normale. C'est exactement la panne du 27/11, dans une autre robe.
  case "$cle" in s[1-4]) DOSS="854p15" ;; *) DOSS="480p15" ;; esac
  mp4="manim/scripts/terminale/media/videos/$script/$DOSS/$cle-ql.mp4"
  echo "=== ${cle^^}  $script  $scene ==="
  rm -f "$mp4"                      # jamais de MP4 herite
  # ⛔⛔ UN SHORT A BESOIN DE SON -r, MEME EN -ql, ET C'EST UNE MESURE.
  # Premier jet : « -ql suffit, la classe de short pose deja frame_width = 4,5 et
  # frame_height = 8,0 ». FAUX, et la planche de S1 l'a montre : `-ql` impose une
  # TOILE DE PIXELS 854x480, c'est-a-dire du 16:9. Le cadre 9:16 y est ecrase
  # horizontalement -- le cercle devenait une ellipse large, et le haut comme le bas
  # de chaque ecran etaient hors image. ⚠️ Rien ne le dit : le rendu reussit, la
  # planche se fabrique, et elle montre une geometrie qui n'est pas celle du HD.
  # ⭐ 480x854, c'est le 9:16 a la meme hauteur de pixels qu'un -ql de paysage.
  R=""
  case "$cle" in s[1-4]) R="-r 480,854" ;; esac
  if ! python -m manim render -ql $R --disable_caching "$src" "$scene" \
       -o "$cle-ql" --media_dir manim/scripts/terminale/media 2>&1 | tail -3; then
    echo "ECHEC $cle : le rendu Manim a rendu un code non nul"; echecs=$((echecs+1)); continue
  fi
  if [ ! -f "$mp4" ]; then
    echo "ECHEC $cle : aucun MP4 produit"; echecs=$((echecs+1)); continue
  fi
  if [ "$src" -nt "$mp4" ]; then
    echo "ECHEC $cle : le MP4 est PLUS VIEUX que son script -- planche perimee, refusee"
    echecs=$((echecs+1)); continue
  fi
  python scripts/planche-video.py "$mp4" "planches-sinus-cosinus/planche-$cle.png" 4 2>&1 | tail -2
  echo "OK $cle  (mp4 $(stat -c %y "$mp4" | cut -d. -f1))"
done
echo "=== TERMINE : $echecs echec(s) ==="
ls -la planches-sinus-cosinus/
