#!/bin/bash
# =====================================================================================
# L'ETALON DE LA GARDE `dry-sinus-cosinus.sh` — SERIE « SINUS ET COSINUS »
#
# ⭐⭐ CE QU'UN ETALON PROUVE, ET QUE RIEN D'AUTRE NE PROUVE : qu'un zero veut dire
# « rien ne cloche » et non « je ne regarde pas ». Avant le 01/12, cette garde comptait
# 6 familles de signal sur 8 emises : AMBIGU et BAS n'etaient ni comptees, ni lues, ni
# rapportees. ✅ Rien n'etait tombe dedans (0 occurrence sur les 8 journaux), mais le
# trou etait ouvert — et un trou ouvert se remplit sans prevenir.
#
# ⭐ ET `SERRE` EST GARDEE ICI, contrairement aux trois autres series : `trigo_ecrans.py`
# l'emet pour de vrai, donc son zero temoigne de quelque chose. Cet etalon le VERIFIE,
# au lieu de le supposer.
#
# ⛔ IL NE TOUCHE JAMAIS AUX VRAIS JOURNAUX : il travaille dans un dossier jetable, via
# la variable `JOURNAUX` de la garde. D'autres sessions lisent ces journaux.
#
#   bash manim/poste2/etalon-dry-sinus-cosinus.sh
# =====================================================================================
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

GARDE="${GARDE:-manim/poste2/dry-sinus-cosinus.sh}"
BANC="${TMPDIR:-/tmp}/etalon-dry-trigo-$$"
SOURCE="manim/poste2/dry-sinus-cosinus/e1-trigo_equation_cos.txt"
# ⭐ On etalonne sur un paysage ET sur un short : AMBIGU n'est emis que par le socle
# short, et un short attend 6 ecrans la ou un paysage en attend 15.
SOURCE_S="manim/poste2/dry-sinus-cosinus/s1-trigo_equation_cos_short.txt"

[ -f "$GARDE" ]   || { echo "⛔ garde absente : $GARDE"; exit 2; }
[ -f "$SOURCE" ]  || { echo "⛔ journal source absent : $SOURCE"; exit 2; }
[ -f "$SOURCE_S" ]|| { echo "⛔ journal source absent : $SOURCE_S"; exit 2; }

mkdir -p "$BANC"
trap 'rm -rf "$BANC"' EXIT

ok=0; rate=0
# $1 = libelle · $2 = ligne injectee ("" = aucune) · $3 = motif attendu · $4 = tag
# · $5 = "ABSENT" si on attend que le motif soit ABSENT
essai() {
  local libelle="$1" ligne="$2" attendu="$3" tag="${4:-e1}" sens="${5:-PRESENT}"
  local src="" dest="" sortie=""
  case "$tag" in
    e1) src="$SOURCE";   dest="$BANC/e1-trigo_equation_cos.txt" ;;
    s1) src="$SOURCE_S"; dest="$BANC/s1-trigo_equation_cos_short.txt" ;;
  esac
  rm -f "$BANC"/*.txt
  cp "$src" "$dest"
  # ⭐ L'INJECTION EST EN TETE DE FICHIER : les compteurs de la garde sont ANCRES en
  # debut de ligne, donc une ligne ajoutee en tete les exerce comme une ligne du socle.
  # ⛔ Injectee au MILIEU d'une ligne, elle ne serait pas ancree et l'etalon passerait
  # au vert sans rien prouver.
  if [ -n "$ligne" ]; then
    printf '%s\n' "$ligne" | cat - "$dest" > "$dest.tmp" && mv "$dest.tmp" "$dest"
  fi
  sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" "$tag" 2>&1)
  if [ "$sens" = PRESENT ]; then
    if printf '%s' "$sortie" | grep -qE "$attendu"; then
      ok=$((ok+1)); printf "  ✅ %s\n" "$libelle"
    else
      rate=$((rate+1)); printf "  ⛔ %s — la garde N'A PAS crie (motif « %s »)\n" \
        "$libelle" "$attendu"
      printf '%s\n' "$sortie" | head -2 | sed 's/^/       /'
    fi
  else
    if printf '%s' "$sortie" | grep -qE "$attendu"; then
      rate=$((rate+1)); printf "  ⛔ %s — la garde a crie A TORT (motif « %s »)\n" \
        "$libelle" "$attendu"
    else
      ok=$((ok+1)); printf "  ✅ %s\n" "$libelle"
    fi
  fi
}

# ⛔⛔ UN ETALON QUI ATTEND UN COMPTE ABSOLU EST COUPLE A L'ETAT DE SON ECHANTILLON, et
# il rougit le jour ou l'echantillon change — en accusant la garde. Celui-ci mesure la
# base sur le journal intact, puis verifie base + 1.
compte_famille() { printf '%s' "$1" | grep -oE "$2 [0-9]+" | head -1 | grep -oE '[0-9]+$'; }
essai_incr() {
  local libelle="$1" ligne="$2" fam="$3" tag="${4:-e1}"
  local src="" dest="" base="" apres=""
  case "$tag" in
    e1) src="$SOURCE";   dest="$BANC/e1-trigo_equation_cos.txt" ;;
    s1) src="$SOURCE_S"; dest="$BANC/s1-trigo_equation_cos_short.txt" ;;
  esac
  rm -f "$BANC"/*.txt; cp "$src" "$dest"
  base=$(compte_famille "$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" "$tag" 2>&1)" "$fam")
  printf '%s\n' "$ligne" | cat - "$dest" > "$dest.tmp" && mv "$dest.tmp" "$dest"
  apres=$(compte_famille "$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" "$tag" 2>&1)" "$fam")
  base="${base:-vide}"; apres="${apres:-vide}"
  if [ "$apres" = "$((base + 1))" ] 2>/dev/null; then
    ok=$((ok+1)); printf "  ✅ %s (base %s -> %s)\n" "$libelle" "$base" "$apres"
  else
    rate=$((rate+1)); printf "  ⛔ %s -- %s n'a PAS augmente de 1 (base %s, apres %s)\n" \
      "$libelle" "$fam" "$base" "$apres"
  fi
}

echo "====================================================================="
echo " ETALON DE LA GARDE — les 2 familles qui n'etaient PAS lues avant le 01/12,"
echo " puis les 6 qui l'etaient, puis les contre-epreuves."
echo "====================================================================="
echo
echo "--- 1. LES FAMILLES NEUVES : la garde doit CRIER sur chacune ---"
essai "BAS → A CORRIGER" \
  'BAS sous() : le bloc descend à -2.40, sous −2,15 — il mordra Ti-Margo' \
  'A CORRIGER.*BAS=1'
essai "AMBIGU (socle SHORT) → A CORRIGER" \
  'AMBIGU 02-question « le cosinus » : 2 occurrences — find vise la 1re' \
  'A CORRIGER.*AMBIGU=1' s1

echo
echo "--- 2. LES SIX FAMILLES DEJA LUES : elles doivent crier comme avant ---"
# ⛔ Une correction qui elargit un instrument peut casser ce qu'il voyait deja.
essai "BORD → A CORRIGER" \
  'BORD 02-idee etiq x[-6.80, -0.20] y[1.00, 1.40]' \
  'A CORRIGER.*BORD=1'
essai "AUDIT-ABSENT → A CORRIGER" \
  'AUDIT-ABSENT 05-appliquer « 3 » (original 3) — la voix ne le dit jamais' \
  'A CORRIGER.*AUDIT-ABSENT=1'
# ⭐ SERRE est un VRAI temoin ici : `trigo_ecrans.py` l'emet. On le voit donc crier,
# au lieu de laisser son zero acquitter sans preuve.
essai "SERRE → A CORRIGER (et c'est un vrai temoin ici)" \
  'SERRE c_valeurs : « 12 » mord un texte deja pose' \
  'A CORRIGER.*SERRE=1'
essai_incr "RETARD compte, SA BASE COMPRISE" \
  'RETARD 04-question pos 12 : -1.40 s' \
  'RETARD'
essai_incr "AUDIT-AVANCE compte, SA BASE COMPRISE" \
  'AUDIT-AVANCE 04-question « 5 » (original 5)' \
  'AUDIT-AVANCE'
essai "AUDIT-AVANCE : l'etat ne bascule PAS en A CORRIGER" \
  'AUDIT-AVANCE 04-question « 5 » (original 5)' \
  'A CORRIGER' e1 ABSENT
essai_incr "AUDIT-TARD compte (informatif), SA BASE COMPRISE" \
  'AUDIT-TARD 03-theoreme « 2 » (original 2)' \
  'AUDIT-TARD'
essai "AUDIT-TARD → et l'état reste OK" \
  'AUDIT-TARD 03-theoreme « 2 » (original 2)' \
  'A CORRIGER' e1 ABSENT

echo
echo "--- 3. LES DEUX GARDES « MARQUES » ---"
essai "SANS MARQUES : la ligne le dit en TETE de l'etat" \
  '⚠️ SANS MARQUES (terminale-trigo-equation-cos) — les au_mot sont ESTIMES' \
  'SANS-MARQUES'
# ⭐⭐ L'ETAT SE COMPOSE, IL NE S'ECRASE PAS : un `etat="ECHEC(...)"` tout court
# effacerait le compte d'ecrans et le detail des familles, en silence.
essai "SANS MARQUES : le compte d'ecrans N'EST PAS efface" \
  '⚠️ SANS MARQUES (terminale-trigo-equation-cos) — les au_mot sont ESTIMES' \
  'ecr 15/15'
essai "SANS MARQUES : le recapitulatif le COMPTE, avec son denominateur" \
  '⚠️ SANS MARQUES (terminale-trigo-equation-cos) — les au_mot sont ESTIMES' \
  '1 episode[(]s[)] sur 1 SANS MARQUES CHARGEES'
essai "etat intact : le recapitulatif dit les marques CHARGEES" "" \
  'marques chargees : 1 episode'

echo
echo "--- 4. LE GARDE QUI EMPECHE LE TROU DE SE RECREUSER ---"
# ⭐⭐ Le seul qui attrape une famille NEUVE — celle que le socle apprendra demain.
essai "une famille INCONNUE dans un journal → la garde la nomme" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  'FAMILLE INCONNUE.*ZORGLUB'
essai "une famille INCONNUE → et elle est comptée dans le récapitulatif" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  '1 episode\(s\) portent une FAMILLE INCONNUE'

echo
echo "--- 5. LES CONTRE-EPREUVES : la garde doit SE TAIRE quand tout va bien ---"
# ⛔ Un instrument qui crie partout ne se lit plus.
essai "journal intact → aucun A CORRIGER" "" 'A CORRIGER' e1 ABSENT
essai "journal intact → aucune FAMILLE INCONNUE" "" 'FAMILLE INCONNUE' e1 ABSENT
essai "journal intact → 0 defaut franc au total" "" '0 defaut\(s\) franc\(s\)'
essai "journal intact → les 15/15 ecrans tiennent" "" 'ecr 15/15'
essai "journal SHORT intact → les 6/6 ecrans tiennent" "" 'ecr  6/6' s1

echo
echo "--- 6. LE COMPTE DE FAMILLES LUES, ET LE DENOMINATEUR ---"
essai "le récapitulatif annonce les familles lues" "" 'LES FAMILLES LUES : 11 sur 11'
essai "il dit que SERRE est gardee, et pourquoi" "" 'SERRE est GARDEE ici'
essai "il confronte la table au code, avec son dénominateur" "" \
  'fichier\(s\) de source lu\(s\).*famille\(s\) trouvee'

echo
echo "--- 7. LE JOURNAL ABSENT NE DOIT PAS RENDRE UN ZERO ---"
# ⛔⛔ « Un repli qui rattrape une mesure cache que la mesure est morte. »
rm -f "$BANC"/*.txt
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e1 2>&1)
if printf '%s' "$sortie" | grep -q "JOURNAL ABSENT"; then
  ok=$((ok+1)); echo "  ✅ journal absent → la garde le DIT au lieu de compter 0"
else
  rate=$((rate+1)); echo "  ⛔ journal absent → la garde a replie sur zero EN SILENCE"
fi
if printf '%s' "$sortie" | grep -q "1 JOURNAL(AUX) ABSENT(S)"; then
  ok=$((ok+1)); echo "  ✅ journal absent → et il est compté dans le récapitulatif"
else
  rate=$((rate+1)); echo "  ⛔ journal absent → non compté dans le récapitulatif"
fi

echo
echo "--- 8. ET L'ARGUMENT INCONNU REFUSE, ET LE TAG EST ACCEPTE ---"
# ⛔ Avant ce portage, cette branche ne comparait QU'AU NOM DE SCRIPT : un `e1` ne
# correspondait a rien, la boucle ne tournait pas, et le recapitulatif des VIEUX
# journaux s'imprimait quand meme.
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" zzz-inexistant 2>&1); code=$?
if [ "$code" -eq 2 ] && printf '%s' "$sortie" | grep -q "ARGUMENT INCONNU"; then
  ok=$((ok+1)); echo "  ✅ argument inconnu → refus (code 2), pas de recapitulatif"
else
  rate=$((rate+1)); echo "  ⛔ argument inconnu → code $code, et il a imprime quelque chose"
fi
rm -f "$BANC"/*.txt; cp "$SOURCE" "$BANC/e1-trigo_equation_cos.txt"
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e1 2>&1)
if printf '%s' "$sortie" | grep -q "1 episode(s) rendu(s)"; then
  ok=$((ok+1)); echo "  ✅ le TAG « e1 » designe bien un episode (1 traverse)"
else
  rate=$((rate+1)); echo "  ⛔ le TAG « e1 » ne designe rien — la moitie du remede manque"
fi

echo
echo "====================================================================="
printf " ETALON : %s cas au vert sur %s\n" "$ok" "$((ok + rate))"
if [ "$rate" -ne 0 ]; then
  echo " ⛔⛔ $rate CAS AU ROUGE — ⛔ NE CROIS AUCUN ZERO DE CETTE GARDE avant de"
  echo "    les avoir repares. Une garde qu'on n'a pas vue crier n'est pas une garde."
  echo "====================================================================="
  exit 1
fi
echo " ✅ La garde a ete VUE crier sur les 8 familles de signal emises, vue se taire"
echo "    sur un etat intact, et vue refuser de replier sur zero quand elle ne lit rien."
echo "====================================================================="
