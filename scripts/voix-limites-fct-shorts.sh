#!/usr/bin/env bash
# WAV + marques, les 4 shorts « Limites de fonctions » Tle spé faits sur poste 1 (08/12/2026).
# Modèle : scripts/voix-python-tle.sh (débit −6, convertisseur commun scripts/cues2marques.py).
set -u
cd "$(dirname "$0")/.." || exit 1
for ligne in terminale-lim-fct-infini-short:limfct_infini_short terminale-lim-fct-point-short:limfct_point_short terminale-lim-fct-asymptote-short:limfct_asymptote_short terminale-lim-fct-defi-short:limfct_defi_short; do
  voix="${ligne%%:*}"; script="${ligne##*:}"
  marques="manim/scripts/terminale/${script}_marques.json"
  if [ -f "$marques" ] && [ "${1:-}" != "--refaire" ]; then echo "= $voix : deja fait"; continue; fi
  echo "--- $voix -> $marques"
  powershell -NoProfile -File scripts/generer-voix.ps1 -Fichier "manim/voix/$voix.json" -Debit -6 > /dev/null 2>&1 < /dev/null || { echo "  ERREUR synthese"; continue; }
  powershell -NoProfile -File scripts/marques_dump.ps1 -Fichier "manim/voix/$voix.json" -Sortie "$marques" -Debit -6 > /dev/null 2>&1 < /dev/null || { echo "  ERREUR marques"; continue; }
  python -X utf8 scripts/cues2marques.py "manim/voix/$voix.json" "$marques.cues.tsv" "$marques" < /dev/null || echo "  ERREUR conversion"
done
echo termine.
