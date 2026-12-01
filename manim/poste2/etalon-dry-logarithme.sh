#!/bin/bash
# L'ETALON DES COMPTEURS de manim/poste2/dry-logarithme.sh.
# ⭐⭐ « Un compte a zero est une panne de l'instrument jusqu'a preuve du contraire. »
# Ce script fabrique un journal TEMOIN qui porte UNE ligne de chaque famille, dans le
# format EXACT que les socles impriment, et verifie que chaque compteur du dry run la
# voit. Un compteur qui rend 0 sur le temoin est un compteur mort.
#
#   bash manim/poste2/etalon-dry-logarithme.sh
set -u
cd "$(dirname "$0")/../.." || exit 1
T="manim/poste2/dry-logarithme/.temoin.txt"
mkdir -p manim/poste2/dry-logarithme
# Les formats, releves dans les socles (ln_ecrans.py l.367 et l.370, ln_ecrans_short.py
# l.176) et dans frac_lotd_commun.py pour BORD.
{
  printf 'ECRAN 03-theoreme\n'
  printf 'MARQUES terminale-ln-definition : 15 clip(s) cales\n'
  printf '\xe2\x9a\xa0\xef\xb8\x8f SANS MARQUES (terminale-ln-definition) \xe2\x80\x94 les au_mot sont ESTIMES\n'
  printf 'AUDIT-AVANCE 03-theoreme « 2 » : 1.20 s\n'
  printf 'AUDIT-ABSENT 07-question « 1 » (1/ln 5)\n'
  printf 'AUDIT-TARD 03-theoreme « 2 » : 0.40 s\n'
  printf 'RETARD 03-theoreme « parce que » : 1.00 s\n'
  printf 'BORD titre 03 x[-7.2, 7.2] y[-4.1, 4.1]\n'
  printf 'SERRE 03 titre/enonce 0.08\n'
  printf 'Animation 47: FadeIn(Text("D@ABORD LE DOMAINE :  ln exige  x > 0")), etc.:   0%%|\n'
} > "$T"
ok=0; mort=0
verifier() {  # nom, motif, attendu
  n=$(grep -c "$2" "$T")
  if [ "$n" -eq "$3" ]; then echo "  OK   $1 : $n (attendu $3)"; ok=$((ok+1))
  else echo "  ⛔ MORT $1 : $n, attendu $3 — motif « $2 »"; mort=$((mort+1)); fi
}
echo "=== etalon des compteurs du dry run (temoin de $(wc -l < "$T") lignes) ==="
verifier "ecrans"       "^ECRAN "        1
verifier "marques"      "^MARQUES "      1
verifier "sans marques" "SANS MARQUES"   1
verifier "avance"       "^AUDIT-AVANCE"  1
verifier "absent"       "^AUDIT-ABSENT"  1
verifier "tard"         "^AUDIT-TARD"    1
verifier "retard"       "^RETARD "       1
verifier "bords"        "^BORD "         1
verifier "serre"        "^SERRE"         1
# ⭐ ET LE FAUX POSITIF QUE L'ANCRE RETIRE : la ligne d'animation porte « ABORD  ».
n=$(grep -c "BORD " "$T"); echo "  (sans ancre, le compteur de bords verrait $n lignes au lieu de 1)"
rm -f "$T"
echo "=== $ok compteur(s) vivant(s), $mort mort(s) ==="
[ "$mort" -eq 0 ] || exit 1
