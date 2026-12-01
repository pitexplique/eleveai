#!/bin/bash
# Les planches -ql de la serie « LIMITES DE FONCTIONS » (Tle spe), etape F.
#
# =====================================================================================
# ⛔⛔ RECOPIE de `manim/poste2/planches-derivation.sh`, qui sert les SEIZE episodes de la serie
# « derivation et variations » RENDUS EN HD LE 01/12/2026. On recopie, on ne modifie
# JAMAIS l'outil d'une serie deja servie.
# ⭐ Ce qui a change : la table des DOUZE, `media-lim`, `dry-limites`, les deux socles `lim_*`,
#   et le dossier de sortie `planches-limites/`.
# ⛔⛔ ET CE QU'UNE PLANCHE DE CONTACT NE PROUVE PAS, mesure le 01/12 : elle
#   rate DEUX ecrans par paysage PAR CONSTRUCTION (un ecran de QUESTION n'est
#   jamais efface avant sa reponse, donc les deux sont vus comme UN SEUL et
#   l'image gardee est celle de la REPONSE). ⭐ `ecrans-limites.sh` prend la
#   liste des ecrans dans le JOURNAL du dry run et les extrait UN PAR UN :
#   c'est lui qui regarde les 126, pas la planche.
# =====================================================================================
# -ql SEULEMENT : aucun HD, le verrou de rendu HD n'est PAS pris.
#
# Recopie de `manim/poste2/planches-logarithme.sh` -- la convention terminale est de
# recopier, jamais de modifier l'outil d'une serie deja servie.
#
# ⛔⛔ LES TROIS GARDES DU MODELE, TOUTES PAYEES (lecon du 27/11) :
#   1. PYTHONIOENCODING=utf-8      -- sinon le rendu meurt en UnicodeEncodeError, et
#      `planche-video.py` refabrique une planche a partir du MP4 DEJA PRESENT ;
#   2. rm -f le MP4 AVANT          -- jamais de MP4 herite ;
#   3. le MP4 doit etre PLUS RECENT que son script ET que son socle -- sinon on refuse.
#      ⚠️ Cette garde a attrape, sur la serie du logarithme, une planche anterieure a
#      deux corrections de marge, ajoutee « par acquit de conscience » sur un episode
#      ou elle ne changeait rien.
#
# ⭐⭐ ET LA QUATRIEME GARDE, PROPRE A CETTE ETAPE (§ 10.4 F de la note) :
# ⛔⛔ LA PLANCHE NE MONTRE JAMAIS UN ECRAN DE QUESTION. `planche-video.py` garde la
# DERNIERE image de chaque ecran et detecte la coupure sur la chute de pixels allumes
# d'un `clear()`. Un ecran de question n'est pas efface avant sa reponse (elle herite
# de sa figure) : les deux ecrans sont donc vus comme UN SEUL, et l'image gardee est
# celle de la REPONSE. L'enonce et ses trois propositions ne paraissent sur AUCUNE
# planche -- c'est exactement la qu'etait le seul defaut visuel du logarithme.
#   -> ce script extrait donc les ecrans de question A PART, a `ffmpeg -ss`, depuis la
#      ligne `ECRAN` du journal du dry run, et AU ZOOM (image pleine, pas vignette).
#   ⭐ L'instant pris est celui du debut de la REPONSE moins RECUL secondes : la ou
#      l'enonce est complet et ou la reponse n'est pas encore apparue.
#
#   bash manim/poste2/planches-limites.sh              # les 6 paysages
#   bash manim/poste2/planches-limites.sh shorts       # les 6 shorts (9:16)
#   bash manim/poste2/planches-limites.sh tout         # les 12
#   bash manim/poste2/planches-limites.sh e1           # un seul
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

SORTIE="planches-limites"
SOCLE="manim/scripts/terminale/lim_ecrans.py"
SOCLE_SHORT="manim/scripts/terminale/lim_ecrans_short.py"
MEDIA="manim/scripts/terminale/media-lim"
DJ="manim/poste2/dry-limites"
RECUL="${RECUL:-1.2}"     # secondes avant l'apparition de la reponse
FFMPEG="${FFMPEG:-ffmpeg}"

PAYSAGES=(
  "e1:lim_reference:LimReference"
  "e2:lim_operations:LimOperations"
  "e3:lim_infini:LimInfini"
  "e4:lim_point:LimPoint"
  "e5:lim_asymptote:LimAsymptote"
  "e6:lim_defi:LimDefi"
)
SHORTS=(
  "s1:lim_reference_short:LimReferenceShort"
  "s2:lim_operations_short:LimOperationsShort"
  "s3:lim_infini_short:LimInfiniShort"
  "s4:lim_point_short:LimPointShort"
  "s5:lim_asymptote_short:LimAsymptoteShort"
  "s6:lim_defi_short:LimDefiShort"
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
              echo "inconnu : $choix  (e1..e8, s1..s8, paysages, shorts, tout)"; exit 2
            fi ;;
esac

mkdir -p "$SORTIE"
faits=0; echecs=0; questions=0; q_echecs=0
debut=$(date +%s)
for couple in "${LISTE[@]}"; do
  cle="${couple%%:*}"; reste="${couple#*:}"
  script="${reste%%:*}"; scene="${reste##*:}"
  src="manim/scripts/terminale/$script.py"
  socle="$SOCLE"; res=(); DOSS="480p15"
  # ⛔⛔ MANIM RANGE SELON LA HAUTEUR EN PIXELS, PAS SELON LA QUALITE. Un paysage -ql
  # sort dans `480p15` ; un short rendu en 480x854 sort dans `854p15`. Chercher
  # `480p15` pour tout le monde allume le garde « aucun MP4 produit » -- ou pire,
  # refabrique la planche a partir d'un vieux MP4 16:9 traine la, et elle a l'air
  # parfaitement normale.
  # ⭐⭐ ET `-r 480,854` N'EST PAS NEGOCIABLE : le socle short impose frame_width 4,5 et
  # frame_height 8,0, donc 480/4,5 = 106,67 contre 854/8,0 = 106,75 -- egaux a 0,08 %
  # pres. Sans le drapeau, le -ql par defaut fait 854 de LARGE sur 480 de HAUT, soit un
  # facteur 3,2 : le cercle devient une ellipse, le haut et le bas sortent de l'image,
  # et le rendu REUSSIT.
  case "$cle" in s*) socle="$SOCLE_SHORT"; res=(-r 480,854); DOSS="854p15" ;; esac
  mp4="$MEDIA/videos/$script/$DOSS/$cle-ql.mp4"
  echo "=== $cle  $script  $scene ==="
  if [ ! -f "$src" ]; then
    echo "PAS ENCORE ECRIT : $src -- passe"; continue
  fi
  rm -f "$mp4"                          # garde 2 : jamais de MP4 herite
  if ! python -m manim render -ql --disable_caching "${res[@]+"${res[@]}"}" \
       "$src" "$scene" -o "$cle-ql" --media_dir "$MEDIA" 2>&1 | tail -3; then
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

  # ----- garde 4 : LES ECRANS DE QUESTION, A PART ET AU ZOOM ----------------------
  jrn="$DJ/$cle-$script.txt"
  if [ ! -f "$jrn" ]; then
    echo "⛔ $cle : journal de dry run introuvable ($jrn) -- AUCUN ecran de question"
    echo "   ne peut etre extrait, et ce sont les seuls qu'aucune planche ne montre."
    q_echecs=$((q_echecs+1))
  else
    duree_mp4=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$mp4")
    nb_q=0
    for qcle in $(awk '$1=="ECRAN" && $2 ~ /question/ {print $2}' "$jrn"); do
      nb_q=$((nb_q+1))
      num="${qcle%%-*}"
      t_rep=$(awk -v n="$num" '$1=="ECRAN" && index($2, n"b-")==1 {sub(/^t=/,"",$3); print $3; exit}' "$jrn")
      t_q=$(awk -v k="$qcle" '$1=="ECRAN" && $2==k {sub(/^t=/,"",$3); print $3; exit}' "$jrn")
      if [ -z "$t_rep" ]; then
        echo "⛔ $cle $qcle : aucun ecran « ${num}b-… » dans le journal -- instant inconnu"
        q_echecs=$((q_echecs+1)); continue
      fi
      t=$(python -c "print(f'{max(0.0, $t_rep - $RECUL):.2f}')")
      # garde : l'instant doit tomber DANS le MP4, et APRES le debut de la question
      hors=$(python -c "print(1 if not ($t_q <= $t < $duree_mp4) else 0)")
      if [ "$hors" = 1 ]; then
        echo "⛔ $cle $qcle : instant $t s hors de [$t_q ; $duree_mp4[ -- le journal et"
        echo "   le MP4 ne datent pas du meme etat du code. Extraction refusee."
        q_echecs=$((q_echecs+1)); continue
      fi
      png="$SORTIE/question-$cle-$qcle.png"
      rm -f "$png"
      "$FFMPEG" -v error -ss "$t" -i "$mp4" -frames:v 1 -y "$png" 2>&1 | tail -2
      if [ ! -s "$png" ]; then
        echo "⛔ $cle $qcle : ffmpeg n'a produit aucune image a $t s"
        q_echecs=$((q_echecs+1)); continue
      fi
      echo "   QUESTION $cle $qcle -> $png  (t=$t s, reponse a $t_rep s)"
      questions=$((questions+1))
    done
    if [ "$nb_q" -eq 0 ]; then
      echo "⛔ $cle : 0 ecran de question dans le journal -- anormal"
      q_echecs=$((q_echecs+1))
    fi
  fi
  echo "OK $cle  (mp4 $(stat -c %y "$mp4" | cut -d. -f1))"
  faits=$((faits+1))
done
duree=$(( $(date +%s) - debut ))
echo "=== TERMINE : $faits planche(s), $questions ecran(s) de question extrait(s),"
echo "              $echecs echec(s) de planche, $q_echecs echec(s) de question, ${duree}s ==="
# ⚠️ Un rendu Manim de paysage prend des DIZAINES de secondes. Si ce total est
# ridiculement bas pour le nombre de planches annoncees, rien n'a ete rendu.
if [ "$faits" -gt 0 ] && [ "$duree" -lt $(( faits * 5 )) ]; then
  echo "⚠️ $faits planche(s) en ${duree}s : c'est trop rapide pour un vrai rendu."
  echo "   Regarder la sortie de Manim ci-dessus AVANT de regarder les planches."
fi
echo "⛔ RAPPEL : une planche faite n'est pas une planche REGARDEE. Les cinq controles"
echo "   du HD ne disent rien de l'image, et ils le disent eux-memes."
[ "$echecs" -eq 0 ] && [ "$q_echecs" -eq 0 ] || exit 1
