#!/bin/bash
# LES 126 ECRANS DE LA SERIE « LIMITES DE FONCTIONS », UN PAR UN, A L'IMAGE PLEINE.
# ⭐ 126 = 6 paysages x 15 + 6 shorts x 6. ⛔ Pas 72, pas 168 : recompte ici,
# parce qu'un denominateur faux rend tous les « n sur n » faux sans qu'aucun
# instrument ne le dise.
# ⛔ Il ne rend AUCUN Manim : il travaille sur les MP4 `-ql` deja produits par
# `planches-limites.sh` et sur les journaux du dry run. Il ne prend donc pas le
# verrou HD et ne peut pas corrompre un cache.
#
# =====================================================================================
# ⛔⛔ RECOPIE de `manim/poste2/ecrans-derivation.sh`, qui sert les SEIZE episodes de la serie
# « derivation et variations » RENDUS EN HD LE 01/12/2026. On recopie, on ne modifie
# JAMAIS l'outil d'une serie deja servie.
# ⭐ Ce qui a change : la table des DOUZE, `media-lim`, `dry-limites`, les deux socles `lim_*`,
#   et le dossier de sortie `ecrans-limites/`.
# ⭐⭐ C'EST L'OUTIL LE PLUS IMPORTANT DU LOT, et la raison est au-dessus : sur
#   la serie voisine, c'est LUI qui a sorti 12 defauts visuels sur 10 episodes
#   que QUATORZE familles de marqueurs rendaient a zero.
# =====================================================================================
#
# ⛔⛔ POURQUOI IL EXISTE, ET CE N'EST PAS UN LUXE :
# `scripts/planche-video.py` garde la DERNIERE image de chaque ecran et detecte la
# coupure sur la chute de pixels allumes d'un `clear()`. Mesure du 01/12 sur les 16
# planches de cette serie : il detecte 12, 13 ou 14 ecrans la ou il y en a 15, et 5 ou
# 6 la ou il y en a 6. ⭐ Deux ecarts, de natures OPPOSEES :
#   — les ecrans de QUESTION ne sont pas effaces avant leur reponse (elle herite de
#     leur figure) : les deux ecrans sont vus comme UN, et l'image gardee est celle de
#     la REPONSE. L'enonce ne parait sur AUCUNE planche. (-2 par paysage, -1 par short)
#   — et e5 n'en montre que 12, e2 et s6 en montrent UN DE PLUS : la detection par
#     chute de pixels n'est ni exacte ni monotone.
# ⛔⛔ DONC UNE PLANCHE DE CONTACT NE PROUVE PAS QU'ON A VU LES 15 ECRANS. Elle prouve
# qu'on a vu ceux qu'un seuil de luminance a bien voulu couper. Ce script-ci ne devine
# rien : il prend la liste des ecrans dans le JOURNAL, et il en extrait un par un.
#
# ⭐ L'INSTANT CHOISI est celui du debut de l'ecran SUIVANT moins RECUL secondes — la
# ou le contenu de l'ecran est COMPLET et ou le suivant n'a pas commence. Pour le
# dernier ecran, c'est la fin du MP4 moins FIN_RECUL.
#
# ⭐⭐ ET IL DIT COMBIEN D'ECRANS IL A SORTIS SUR COMBIEN D'ATTENDUS, par episode et au
# total. Un dossier de PNG sans ce compte ne dit pas si on a tout regarde.
#
#   bash manim/poste2/ecrans-limites.sh            # les 12 episodes
#   bash manim/poste2/ecrans-limites.sh e5         # un seul
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

SORTIE="${SORTIE:-ecrans-limites}"
SOCLE="manim/scripts/terminale/lim_ecrans.py"
SOCLE_SHORT="manim/scripts/terminale/lim_ecrans_short.py"
MEDIA="manim/scripts/terminale/media-lim"
DJ="manim/poste2/dry-limites"
RECUL="${RECUL:-1.2}"
FIN_RECUL="${FIN_RECUL:-0.5}"
FFMPEG="${FFMPEG:-ffmpeg}"

TOUS=(
  "e1:lim_reference:15:480p15"
  "e2:lim_operations:15:480p15"
  "e3:lim_infini:15:480p15"
  "e4:lim_point:15:480p15"
  "e5:lim_asymptote:15:480p15"
  "e6:lim_defi:15:480p15"
  "s1:lim_reference_short:6:854p15"
  "s2:lim_operations_short:6:854p15"
  "s3:lim_infini_short:6:854p15"
  "s4:lim_point_short:6:854p15"
  "s5:lim_asymptote_short:6:854p15"
  "s6:lim_defi_short:6:854p15"
)

choix="${1:-tout}"
LISTE=()
if [ "$choix" = tout ]; then
  LISTE=("${TOUS[@]}")
else
  for c in "${TOUS[@]}"; do [ "${c%%:*}" = "$choix" ] && LISTE+=("$c"); done
  [ ${#LISTE[@]} -gt 0 ] || { echo "inconnu : $choix (e1..e6, s1..s6, tout)"; exit 2; }
fi

mkdir -p "$SORTIE"
t_sortis=0; t_attendus=0; echecs=0
for couple in "${LISTE[@]}"; do
  cle="${couple%%:*}"; reste="${couple#*:}"
  script="${reste%%:*}"; reste="${reste#*:}"
  attendu="${reste%%:*}"; doss="${reste##*:}"
  mp4="$MEDIA/videos/$script/$doss/$cle-ql.mp4"
  jrn="$DJ/$cle-$script.txt"
  src="manim/scripts/terminale/$script.py"
  socle="$SOCLE"; case "$cle" in s*) socle="$SOCLE_SHORT" ;; esac
  t_attendus=$((t_attendus + attendu))
  echo "=== $cle  $script  ($attendu ecrans attendus) ==="
  if [ ! -f "$mp4" ]; then
    echo "⛔ $cle : MP4 -ql absent ($mp4) — lancer planches-limites.sh d'abord"
    echecs=$((echecs+1)); continue
  fi
  if [ ! -f "$jrn" ]; then
    echo "⛔ $cle : journal absent ($jrn) — la liste des ecrans est INCONNUE"
    echecs=$((echecs+1)); continue
  fi
  # ⛔⛔ LA FRAICHEUR, ET ELLE PORTE SUR LES DEUX : un MP4 plus vieux que son script ou
  # que son socle montre un etat du code qui n'existe plus, et une image extraite de LUI
  # a l'air parfaitement normale. C'est la garde qui a attrape, sur la serie du
  # logarithme, une planche anterieure a deux corrections de marge.
  if [ "$src" -nt "$mp4" ] || [ "$socle" -nt "$mp4" ]; then
    echo "⛔ $cle : le MP4 -ql est PLUS VIEUX que son script ou que son socle —"
    echo "   les images seraient un souvenir. Refuse."
    echecs=$((echecs+1)); continue
  fi
  # ⭐ et le journal doit etre au moins aussi recent que le script : sinon la LISTE
  # d'ecrans et les instants viennent d'un autre etat du code que le film.
  if [ "$src" -nt "$jrn" ]; then
    echo "⛔ $cle : le JOURNAL est plus vieux que son script — ses instants ECRAN ne"
    echo "   datent pas du meme etat du code que le MP4. Refuse."
    echecs=$((echecs+1)); continue
  fi
  duree=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$mp4")
  # la liste « cle<TAB>t » des ecrans, dans l'ordre du journal
  mapfile -t ECR < <(awk '$1=="ECRAN" {sub(/^t=/,"",$3); print $2"\t"$3}' "$jrn")
  n=${#ECR[@]}
  if [ "$n" -ne "$attendu" ]; then
    echo "⛔ $cle : le journal porte $n ligne(s) ECRAN, attendu $attendu — RIEN"
    echo "   n'est extrait : une liste incomplete ferait croire a une couverture."
    echecs=$((echecs+1)); continue
  fi
  sortis=0
  for k in $(seq 0 $((n-1))); do
    ecr_cle=$(printf '%s' "${ECR[$k]}" | cut -f1)
    t_deb=$(printf '%s' "${ECR[$k]}" | cut -f2)
    if [ "$k" -lt $((n-1)) ]; then
      t_fin=$(printf '%s' "${ECR[$((k+1))]}" | cut -f2)
      t=$(python -c "print(f'{max($t_deb, $t_fin - $RECUL):.2f}')")
    else
      t=$(python -c "print(f'{max($t_deb, $duree - $FIN_RECUL):.2f}')")
    fi
    hors=$(python -c "print(1 if not ($t_deb <= $t < $duree) else 0)")
    if [ "$hors" = 1 ]; then
      echo "⛔ $cle $ecr_cle : instant $t hors de [$t_deb ; $duree[ — refuse"
      echecs=$((echecs+1)); continue
    fi
    png=$(printf "%s/%s-%02d-%s.png" "$SORTIE" "$cle" "$((k+1))" "$ecr_cle")
    rm -f "$png"
    "$FFMPEG" -v error -ss "$t" -i "$mp4" -frames:v 1 -y "$png" 2>&1 | tail -1
    if [ ! -s "$png" ]; then
      echo "⛔ $cle $ecr_cle : ffmpeg n'a produit aucune image a $t s"
      echecs=$((echecs+1)); continue
    fi
    sortis=$((sortis+1))
  done
  t_sortis=$((t_sortis + sortis))
  printf "   %s : %s image(s) sur %s attendue(s)%s\n" "$cle" "$sortis" "$attendu" \
    "$([ "$sortis" -ne "$attendu" ] && echo '   ⛔ INCOMPLET')"
done
echo "=== TERMINE : $t_sortis image(s) sur $t_attendus attendue(s), $echecs echec(s) ==="
echo "⛔ RAPPEL : des PNG produits ne sont pas des PNG REGARDES. Les cinq controles du"
echo "   HD ne disent rien de l'image, et ils le disent eux-memes."
[ "$echecs" -eq 0 ] && [ "$t_sortis" -eq "$t_attendus" ] || exit 1
