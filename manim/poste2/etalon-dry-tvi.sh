#!/bin/bash
# =====================================================================================
# L'ETALON DE LA GARDE `dry-tvi.sh` — SERIE « CONTINUITE ET TVI »
#
# ✅ CETTE SERIE N'AVAIT PAS DE TROU DE FAMILLE : son code emet 5 familles de signal, et
# la garde les lisait toutes les 5. Ce que le portage du 01/12 a apporte, c'est ce qui
# MANQUAIT AUTOUR du compte — le denominateur imprime, et les deux gardes anti-rechute.
# ⭐⭐ Et c'est justement pour ca que cet etalon compte : un 5/5 qu'on n'a pas vu crier
# n'est pas une mesure, c'est une impression. Avant lui, rien ne distinguait « la garde
# lit les cinq » de « la garde n'en lit aucune ».
#
# ⛔ IL NE TOUCHE JAMAIS AUX VRAIS JOURNAUX : il travaille dans un dossier jetable, via
# la variable `JOURNAUX` de la garde.
#
# ⚠️ CETTE SERIE N'A QUE DES PAYSAGES (5 episodes, 15 ecrans chacun, aucun short) :
# l'etalon n'a donc pas de volet « socle short », contrairement aux trois autres.
#
#   bash manim/poste2/etalon-dry-tvi.sh
# =====================================================================================
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

GARDE="${GARDE:-manim/poste2/dry-tvi.sh}"
BANC="${TMPDIR:-/tmp}/etalon-dry-tvi-$$"
# ⭐ e2 et non e1 : `e1-continuite_reconnaitre.txt` porte un RETARD, donc les
# contre-epreuves y seraient faussees. Un etalon se pose sur un echantillon dont on a
# MESURE l'etat — e2 porte 0 RETARD et 0 defaut franc.
SOURCE="manim/poste2/dry-tvi/e2-tvi_appliquer.txt"

[ -f "$GARDE" ]  || { echo "⛔ garde absente : $GARDE"; exit 2; }
[ -f "$SOURCE" ] || { echo "⛔ journal source absent : $SOURCE"; exit 2; }

mkdir -p "$BANC"
trap 'rm -rf "$BANC"' EXIT

DEST="$BANC/e2-tvi_appliquer.txt"
ok=0; rate=0
# $1 = libelle · $2 = ligne injectee ("" = aucune) · $3 = motif · $4 = "ABSENT" si on
# attend que le motif soit ABSENT
essai() {
  local libelle="$1" ligne="$2" attendu="$3" sens="${4:-PRESENT}" sortie=""
  rm -f "$BANC"/*.txt
  cp "$SOURCE" "$DEST"
  # ⭐ L'INJECTION EST EN TETE DE FICHIER : les compteurs sont ANCRES en debut de ligne,
  # donc une ligne ajoutee en tete les exerce comme une ligne du socle. ⛔ Injectee au
  # MILIEU d'une ligne, elle ne serait pas ancree et l'etalon passerait au vert sans
  # rien prouver.
  if [ -n "$ligne" ]; then
    printf '%s\n' "$ligne" | cat - "$DEST" > "$DEST.tmp" && mv "$DEST.tmp" "$DEST"
  fi
  sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e2 2>&1)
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
  local libelle="$1" ligne="$2" fam="$3" base="" apres=""
  rm -f "$BANC"/*.txt; cp "$SOURCE" "$DEST"
  base=$(compte_famille "$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e2 2>&1)" "$fam")
  printf '%s\n' "$ligne" | cat - "$DEST" > "$DEST.tmp" && mv "$DEST.tmp" "$DEST"
  apres=$(compte_famille "$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e2 2>&1)" "$fam")
  base="${base:-vide}"; apres="${apres:-vide}"
  if [ "$apres" = "$((base + 1))" ] 2>/dev/null; then
    ok=$((ok+1)); printf "  ✅ %s (base %s -> %s)\n" "$libelle" "$base" "$apres"
  else
    rate=$((rate+1)); printf "  ⛔ %s -- %s n'a PAS augmente de 1 (base %s, apres %s)\n" \
      "$libelle" "$fam" "$base" "$apres"
  fi
}

echo "====================================================================="
echo " ETALON DE LA GARDE — les 5 familles de signal, une par une,"
echo " puis les contre-epreuves, puis les deux gardes anti-rechute."
echo "====================================================================="
echo
echo "--- 1. LES DEUX DEFAUTS FRANCS : la garde doit CRIER ---"
essai "BORD → A CORRIGER" \
  'BORD 02-idee etiq x[-6.80, -0.20] y[1.00, 1.40]' \
  'A CORRIGER.*BORD=1'
essai "AUDIT-ABSENT → A CORRIGER" \
  'AUDIT-ABSENT 05-appliquer « 3 » (original 3) — la voix ne le dit jamais' \
  'A CORRIGER.*AUDIT-ABSENT=1'

echo
echo "--- 2. LES TROIS A LIRE / INFORMATIVES : comptees, SANS basculer l'etat ---"
essai_incr "RETARD compte, SA BASE COMPRISE" \
  'RETARD 04-question pos 12 : -1.40 s' \
  'RETARD'
essai "RETARD → et l'état ne bascule PAS en A CORRIGER" \
  'RETARD 04-question pos 12 : -1.40 s' \
  'A CORRIGER' ABSENT
# ⚠️ AUDIT-AVANCE ETAIT UN DEFAUT FRANC DANS LA VERSION PRECEDENTE, et les 5 episodes
# de cette serie en portent 64 en tout : les 5/5 sortaient donc « A CORRIGER » en
# permanence. Le registre le classe « A LIRE » ; ces deux cas verrouillent le nouveau
# comportement, pour qu'une rechute se voie.
essai_incr "AUDIT-AVANCE compte, SA BASE COMPRISE" \
  'AUDIT-AVANCE 04-question « 5 » (original 5)' \
  'AUDIT-AVANCE'
essai "AUDIT-AVANCE → et l'état ne bascule PAS en A CORRIGER (change le 01/12)" \
  'AUDIT-AVANCE 04-question « 5 » (original 5)' \
  'A CORRIGER' ABSENT
essai_incr "AUDIT-TARD compte (informatif), SA BASE COMPRISE" \
  'AUDIT-TARD 03-theoreme « 2 » (original 2)' \
  'AUDIT-TARD'
essai "AUDIT-TARD → et l'état reste OK" \
  'AUDIT-TARD 03-theoreme « 2 » (original 2)' \
  'A CORRIGER' ABSENT

echo
echo "--- 3. LES DEUX GARDES « MARQUES » ---"
essai "SANS MARQUES : la ligne le dit en TETE de l'etat" \
  '⚠️ SANS MARQUES (terminale-tvi-appliquer) — les au_mot sont ESTIMES' \
  'SANS-MARQUES'
# ⭐⭐ L'ETAT SE COMPOSE, IL NE S'ECRASE PAS : un `etat="ECHEC(...)"` tout court
# effacerait le compte d'ecrans et le detail des familles, en silence.
essai "SANS MARQUES : le compte d'ecrans N'EST PAS efface" \
  '⚠️ SANS MARQUES (terminale-tvi-appliquer) — les au_mot sont ESTIMES' \
  'ecr 15/15'
essai "SANS MARQUES : le recapitulatif le COMPTE, avec son denominateur" \
  '⚠️ SANS MARQUES (terminale-tvi-appliquer) — les au_mot sont ESTIMES' \
  '1 episode[(]s[)] sur 1 SANS MARQUES CHARGEES'
essai "etat intact : le recapitulatif dit les marques CHARGEES" "" \
  'marques chargees : 1 episode'

echo
echo "--- 4. LES DEUX GARDES ANTI-RECHUTE ---"
# ⭐⭐ Les cas ci-dessus ne valent que pour les familles qu'on CONNAIT. Ces deux-ci sont
# les seuls qui attrapent une famille NEUVE — celle que le socle apprendra demain.
essai "une famille INCONNUE dans un journal → la garde la nomme" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  'FAMILLE INCONNUE.*ZORGLUB'
essai "une famille INCONNUE → et elle est comptée dans le récapitulatif" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  '1 episode\(s\) portent une FAMILLE INCONNUE'
# ⭐ SERRE N'EST PAS DECLAREE ICI, et c'est voulu : aucune source de cette serie ne
# l'emet. Si elle sortait quand meme, elle doit etre INCONNUE — pas acquittee.
essai "SERRE, non declaree, redevient INCONNUE si elle sort" \
  'SERRE c_valeurs : « 12 » mord un texte deja pose' \
  'FAMILLE INCONNUE.*SERRE'
# ⭐ Le garde n° 3, celui qui voit une famille des qu'elle est ECRITE dans le code.
sortie=$(bash "$GARDE" --familles 2>&1); code=$?
if [ "$code" -eq 0 ] && printf '%s' "$sortie" | grep -q "aucune famille emise hors de la table"; then
  ok=$((ok+1)); echo "  ✅ --familles : la table couvre tout ce que le code sait dire"
else
  rate=$((rate+1)); echo "  ⛔ --familles : code $code — une famille emise est hors table"
  printf '%s\n' "$sortie" | head -4 | sed 's/^/       /'
fi
# ⚠️⚠️ ET IL DOIT LIRE `continuite_reconnaitre.py`, qui ne repond PAS au glob `tvi_*` :
# c'est le premier episode de la serie, et un glob l'aurait saute en silence.
if printf '%s' "$sortie" | grep -qE "7 fichier\(s\) de source lu\(s\)"; then
  # ⚠️ guillemets SIMPLES : en doubles, les accents graves autour du nom de fichier
  # faisaient EXECUTER « continuite_reconnaitre » comme une commande. Le cas restait
  # au vert et l'erreur partait sur stderr — invisible derriere un grep.
  ok=$((ok+1)); echo '  ✅ --familles lit les 7 sources, continuite_reconnaitre comprise'
else
  rate=$((rate+1)); echo "  ⛔ --familles ne lit pas 7 sources — un episode est saute"
fi

echo
echo "--- 5. LES CONTRE-EPREUVES : la garde doit SE TAIRE quand tout va bien ---"
# ⛔ Un instrument qui crie partout ne se lit plus.
essai "journal intact → aucun A CORRIGER" "" 'A CORRIGER' ABSENT
essai "journal intact → aucune FAMILLE INCONNUE" "" 'FAMILLE INCONNUE' ABSENT
essai "journal intact → 0 defaut franc au total" "" '0 defaut\(s\) franc\(s\)'
essai "journal intact → les 15/15 ecrans tiennent" "" 'ecr 15/15'

echo
echo "--- 6. LE COMPTE DE FAMILLES LUES, ET LE DENOMINATEUR ---"
# ⛔⛔ Sans ce compte, « 0 defaut » peut vouloir dire « rien ne cloche » comme
# « je n'ai regarde que la moitie des choses ».
essai "le récapitulatif annonce les familles lues" "" 'LES FAMILLES LUES : 8 sur 8'
essai "il dit pourquoi SERRE n'est pas declaree" "" "SERRE n'est PAS declaree ici"
essai "il confronte la table au code, avec son dénominateur" "" \
  'fichier\(s\) de source lu\(s\).*famille\(s\) trouvee'

echo
echo "--- 7. LE JOURNAL ABSENT NE DOIT PAS RENDRE UN ZERO ---"
# ⛔⛔ « Un repli qui rattrape une mesure cache que la mesure est morte. »
rm -f "$BANC"/*.txt
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e2 2>&1)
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
echo "--- 8. L'ARGUMENT INCONNU REFUSE, ET LE TAG EST ACCEPTE ---"
# ⛔⛔ AVANT CE PORTAGE, `i` ETAIT INCREMENTE AVANT LE FILTRE : un `dry-tvi.sh tvi_defi`
# annoncait « 5 episodes » en n'en mesurant qu'un. Et le TAG n'etait pas accepte.
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" zzz-inexistant 2>&1); code=$?
if [ "$code" -eq 2 ] && printf '%s' "$sortie" | grep -q "ARGUMENT INCONNU"; then
  ok=$((ok+1)); echo "  ✅ argument inconnu → refus (code 2), pas de recapitulatif"
else
  rate=$((rate+1)); echo "  ⛔ argument inconnu → code $code, et il a imprime quelque chose"
fi
rm -f "$BANC"/*.txt; cp "$SOURCE" "$DEST"
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e2 2>&1)
if printf '%s' "$sortie" | grep -q "1 episode(s) rendu(s)"; then
  ok=$((ok+1)); echo "  ✅ le TAG « e2 » designe UN episode, et le compte dit 1 (pas 5)"
else
  rate=$((rate+1)); echo "  ⛔ le TAG « e2 » ne designe rien, ou le compte ment"
fi
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" tvi_appliquer 2>&1)
if printf '%s' "$sortie" | grep -q "1 episode(s) rendu(s)"; then
  ok=$((ok+1)); echo "  ✅ le NOM DE SCRIPT marche aussi, et compte 1"
else
  rate=$((rate+1)); echo "  ⛔ le nom de script ne designe rien, ou le compte ment"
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
echo " ✅ La garde a ete VUE crier sur les 5 familles de signal emises, vue se taire"
echo "    sur un etat intact, et vue refuser de replier sur zero quand elle ne lit rien."
echo "====================================================================="
