#!/usr/bin/env bash
# manim/poste2/voix-derivation-tous-les-wav.sh
# Les WAV et les marques des 16 episodes de la serie « DERIVATION ET VARIATIONS »,
# terminale spe : 8 paysages de 15 clips + 8 shorts de 6 clips = 168 clips, 14 500 mots.
#
# ⛔ RECOPIE de `voix-logarithme-tous-les-wav.sh` (serie en production depuis le
#    01/12 : on ne la touche pas). La convention de terminale est de recopier, jamais
#    de modifier l'outil d'une serie deja servie. Seuls changent : la liste des 16
#    episodes, le prefixe des journaux de durees, et ce bandeau.
#
# ⛔⛔ -Debit -6 AUX DEUX ETAPES. C'est le piege le plus cher de toute la chaine, et il
#    a deja coute une serie entiere :
#      · `scripts/generer-voix.ps1`  a pour defaut  -Debit -18
#      · `scripts/marques_dump.ps1`  a pour defaut  -Debit -10
#    Avec deux debits differents, les marques datent une AUTRE voix que le WAV, TOUS
#    les au_mot et au_fin glissent, et AUCUN OUTIL NE LE DIT -- ni le dry run (il lit
#    les marques, coherentes entre elles), ni l'audit, ni la planche (elle montre la
#    DERNIERE image de chaque ecran). Le defaut ne se voit qu'a l'oreille, sur la
#    video entiere.
#    ⭐ Les deux appels ci-dessous passent -6 EXPLICITEMENT. ⛔ Ne pas les
#      court-circuiter en appelant les .ps1 a la main.
#    ⭐ Le controle qui l'atteste : `manim/poste2/verifier-marques-derivation.py`.
# ⚠️ -Hauteur 6 est le defaut des DEUX scripts : ne pas y toucher, pour la meme raison.
# ⚠️ marques_dump.ps1 fixe Julie et fr-FR EN DUR ; generer-voix.ps1 a Julie par defaut.
#    ⛔ Ne jamais passer -Voix a l'un sans l'autre.
#
#   bash manim/poste2/voix-derivation-tous-les-wav.sh                   # ce qui manque
#   bash manim/poste2/voix-derivation-tous-les-wav.sh --refaire         # tout
#   bash manim/poste2/voix-derivation-tous-les-wav.sh --refaire <voix>  # un episode
#
# ⚠️ --refaire REFAIT : un WAV refait, meme a texte identique, est un fichier neuf, et
#    il perime le rendu de son episode (`fraicheur-derivation.py` le dira).
#
# ⚠️ Le convertisseur est `cues2marques-espace.py`, celui de la serie espace, qui GARDE
#    les repetitions de chiffres que le commun (`scripts/cues2marques.py`) jette. Une
#    voix de derivation en est pleine (« f prime de 2 », « 2 x », « 0,5 », « moins 1 »).
#    ⛔ Ne modifier NI le commun NI celui de la serie espace : les deux servent des
#      series livrees. On les APPELLE, on ne les recopie pas (c'est ce que fait aussi
#      le script du logarithme).
#
# ⚠️ Les WAV sortent dans `public/sons/<nom du json sans extension>/` -- c'est
#    `generer-voix.ps1` qui le decide, pas ce script.
set -u
cd "$(dirname "$0")/../.." || exit 1

# voix (manim/voix/<voix>.json) : script Manim (donc nom du fichier de marques)
EPISODES="
terminale-der-formules:der_formules
terminale-der-somme-produit-quotient:der_somme_produit_quotient
terminale-der-composee-ecrire:der_composee_ecrire
terminale-der-composee:der_composee
terminale-der-variation:der_variation
terminale-der-tangente:der_tangente
terminale-der-optimisation:der_optimisation
terminale-der-defi:der_defi
terminale-der-formules-short:der_formules_short
terminale-der-somme-produit-quotient-short:der_somme_produit_quotient_short
terminale-der-composee-ecrire-short:der_composee_ecrire_short
terminale-der-composee-short:der_composee_short
terminale-der-variation-short:der_variation_short
terminale-der-tangente-short:der_tangente_short
terminale-der-optimisation-short:der_optimisation_short
terminale-der-defi-short:der_defi_short
"

CIBLE="${2:-}"
faits=0; sautes=0; echecs=0
for ligne in $EPISODES; do
  voix="${ligne%%:*}"
  script="${ligne##*:}"
  [ -n "$CIBLE" ] && [ "$CIBLE" != "$voix" ] && continue
  marques="manim/scripts/terminale/${script}_marques.json"
  if [ -f "$marques" ] && [ "${1:-}" != "--refaire" ]; then
    echo "= $voix : deja fait"; sautes=$((sautes+1)); continue
  fi
  if [ ! -f "manim/voix/$voix.json" ]; then
    echo "  ERREUR : manim/voix/$voix.json absent"; echecs=$((echecs+1)); continue
  fi
  echo "--- $voix -> $marques"
  powershell -NoProfile -File scripts/generer-voix.ps1 -Fichier "manim/voix/$voix.json" -Debit -6 \
    > "manim/poste2/voix-der-$voix.durees.txt" 2>&1 \
    || { echo "  ERREUR synthese (voir manim/poste2/voix-der-$voix.durees.txt)"; echecs=$((echecs+1)); continue; }
  powershell -NoProfile -File scripts/marques_dump.ps1 -Fichier "manim/voix/$voix.json" \
    -Sortie "$marques" -Debit -6 > /dev/null 2>&1 \
    || { echo "  ERREUR marques"; echecs=$((echecs+1)); continue; }
  python -X utf8 manim/poste2/cues2marques-espace.py "manim/voix/$voix.json" \
    "$marques.cues.tsv" "$marques" || { echo "  ERREUR conversion"; echecs=$((echecs+1)); continue; }
  faits=$((faits+1))
done
echo "=== TERMINE : $faits produit(s), $sautes deja fait(s), $echecs echec(s) ==="
[ "$echecs" -eq 0 ] || exit 1
