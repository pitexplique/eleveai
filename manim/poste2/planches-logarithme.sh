#!/bin/bash
# Les planches -ql de la serie « FONCTION LOGARITHME NEPERIEN » (Tle spe).
# -ql SEULEMENT : aucun HD, le verrou de rendu HD n'est PAS pris. Une autre serie
# peut rendre en meme temps sur cette machine.
#
# Recopie de `manim/poste2/planches-tvi.sh` -- la convention terminale est de recopier,
# jamais de modifier l'outil d'une serie deja servie.
#
# ⛔⛔ LES TROIS GARDES, ET ELLES SONT TOUTES LES TROIS PAYEES (lecon du 27/11).
# La premiere version de ce script testait seulement `-f "$mp4"`. Les 5 rendus Manim
# avaient echoue (UnicodeEncodeError : la console Windows est en cp1252 et Manim ecrit
# de l'Unicode), et `planche-video.py` a fabrique 5 planches a partir des MP4 DEJA
# PRESENTS -- dont trois dataient de cinq heures plus tot. Les planches avaient l'air
# normales, et montraient un etat du code qui n'existait plus. Une planche ne sait pas
# que son script a bouge, exactement comme un HD.
#   1. PYTHONIOENCODING=utf-8      -- sinon le rendu echoue en silence utile ;
#   2. rm -f le MP4 AVANT          -- jamais de MP4 herite ;
#   3. le MP4 doit etre PLUS RECENT que son script ET que son socle -- sinon on refuse.
# ⚠️ Cinq rendus Manim en quinze secondes est le signe que RIEN n'a ete rendu.
#
#   bash manim/poste2/planches-logarithme.sh              # les 6 paysages
#   bash manim/poste2/planches-logarithme.sh shorts       # les 6 shorts (9:16)
#   bash manim/poste2/planches-logarithme.sh tout         # les 12
#   bash manim/poste2/planches-logarithme.sh e1           # un seul
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

SORTIE="planches-logarithme"
SOCLE="manim/scripts/terminale/ln_ecrans.py"
SOCLE_SHORT="manim/scripts/terminale/ln_ecrans_short.py"

PAYSAGES=(
  "e1:ln_definition:LnDefinition"
  "e2:ln_proprietes:LnProprietes"
  "e3:ln_deriver:LnDeriver"
  "e4:ln_equation_inequation:LnEquationInequation"
  "e5:ln_limite:LnLimite"
  "e6:ln_defi:LnDefi"
)
SHORTS=(
  "s1:ln_definition_short:LnDefinitionShort"
  "s2:ln_proprietes_short:LnProprietesShort"
  "s3:ln_deriver_short:LnDeriverShort"
  "s4:ln_equation_inequation_short:LnEquationInequationShort"
  "s5:ln_limite_short:LnLimiteShort"
  "s6:ln_defi_short:LnDefiShort"
)

choix="${1:-paysages}"
LISTE=()
case "$choix" in
  paysages) LISTE=("${PAYSAGES[@]}") ;;
  shorts)   LISTE=("${SHORTS[@]}") ;;
  tout)     LISTE=("${PAYSAGES[@]}" "${SHORTS[@]}") ;;
  *)        for c in "${PAYSAGES[@]}" "${SHORTS[@]}"; do
              [ "${c%%:*}" = "$choix" ] && LISTE+=("$c")
            done
            if [ ${#LISTE[@]} -eq 0 ]; then
              echo "inconnu : $choix  (e1..e6, s1..s6, paysages, shorts, tout)"; exit 2
            fi ;;
esac

mkdir -p "$SORTIE"
faits=0; echecs=0
debut=$(date +%s)
for couple in "${LISTE[@]}"; do
  cle="${couple%%:*}"; reste="${couple#*:}"
  script="${reste%%:*}"; scene="${reste##*:}"
  src="manim/scripts/terminale/$script.py"
  socle="$SOCLE"; res=()
  case "$cle" in s*) socle="$SOCLE_SHORT"; res=(-r 480,854) ;; esac
  mp4="manim/scripts/terminale/media/videos/$script/480p15/$cle-ql.mp4"
  echo "=== $cle  $script  $scene ==="
  if [ ! -f "$src" ]; then
    echo "PAS ENCORE ECRIT : $src -- passe"; continue
  fi
  rm -f "$mp4"                          # garde 2 : jamais de MP4 herite
  if ! python -m manim render -ql --disable_caching "${res[@]+"${res[@]}"}" \
       "$src" "$scene" -o "$cle-ql" --media_dir manim/scripts/terminale/media 2>&1 | tail -3; then
    echo "ECHEC $cle : le rendu Manim a rendu un code non nul"; echecs=$((echecs+1)); continue
  fi
  if [ ! -f "$mp4" ]; then
    echo "ECHEC $cle : aucun MP4 produit"; echecs=$((echecs+1)); continue
  fi
  # garde 3 : plus recent que son script ET que son socle
  if [ "$src" -nt "$mp4" ]; then
    echo "ECHEC $cle : le MP4 est PLUS VIEUX que son script -- planche perimee, refusee"
    echecs=$((echecs+1)); continue
  fi
  if [ "$socle" -nt "$mp4" ]; then
    echo "ECHEC $cle : le MP4 est PLUS VIEUX que $socle -- une correction de socle"
    echo "            perime TOUS les episodes d'un coup. Planche refusee."
    echecs=$((echecs+1)); continue
  fi
  python scripts/planche-video.py "$mp4" "$SORTIE/planche-$cle.png" 4 2>&1 | tail -2
  echo "OK $cle  (mp4 $(stat -c %y "$mp4" | cut -d. -f1))"
  faits=$((faits+1))
done
duree=$(( $(date +%s) - debut ))
echo "=== TERMINE : $faits planche(s), $echecs echec(s), ${duree}s ==="
# ⚠️ Un rendu Manim de paysage prend des DIZAINES de secondes. Si ce total est
# ridiculement bas pour le nombre de planches annoncees, rien n'a ete rendu.
if [ "$faits" -gt 0 ] && [ "$duree" -lt $(( faits * 5 )) ]; then
  echo "⚠️ $faits planche(s) en ${duree}s : c'est trop rapide pour un vrai rendu."
  echo "   Regarder la sortie de Manim ci-dessus AVANT de regarder les planches."
fi
ls -la "$SORTIE/"
[ "$echecs" -eq 0 ] || exit 1
