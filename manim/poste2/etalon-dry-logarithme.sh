#!/bin/bash
# =====================================================================================
# L'ETALON DE LA GARDE `dry-logarithme.sh` — SERIE « FONCTION LOGARITHME NEPERIEN »
#
# ⛔⛔ CE FICHIER A ETE REECRIT LE 01/12/2026, ET SA VERSION PRECEDENTE NE PROUVAIT
# RIEN. Elle fabriquait un journal temoin puis le `grep`AIT ELLE-MEME, famille par
# famille : elle verifiait donc que `grep` sait compter, pas que LA GARDE lit. Une
# garde elargie sans son etalon reste une garde qu'on n'a jamais vue crier.
# ⚠️ Et elle ecrivait son temoin DANS le vrai dossier de journaux
# (`manim/poste2/dry-logarithme/.temoin.txt`), que d'autres sessions lisent : un etalon
# qui sale l'etat qu'il mesure est pire que pas d'etalon.
#
# ⭐⭐ CE QU'UN ETALON PROUVE, ET QUE RIEN D'AUTRE NE PROUVE : qu'un zero veut dire
# « rien ne cloche » et non « je ne regarde pas ». Avant le 01/12, cette garde comptait
# 5 familles sur 9 emises, et TROIS marqueurs dormaient dans ses journaux — dont un
# `BAS` qui est un defaut franc, sur une serie EN PRODUCTION depuis le 01/12.
#
# ⛔ IL NE TOUCHE JAMAIS AUX VRAIS JOURNAUX : il travaille dans un dossier jetable, via
# la variable `JOURNAUX` de la garde.
#
#   bash manim/poste2/etalon-dry-logarithme.sh
# =====================================================================================
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

# ⭐ La garde est adressable pour qu'on puisse etalonner une version NEUVE avant de la
# mettre en place : on ne remplace pas l'outil des autres sessions par un fichier qu'on
# n'a pas encore vu crier.
GARDE="${GARDE:-manim/poste2/dry-logarithme.sh}"
BANC="${TMPDIR:-/tmp}/etalon-dry-ln-$$"
# ⛔⛔ LE PAYSAGE SOURCE N'EST PAS e1, ET C'EST MESURE : `e1-ln_definition.txt` porte un
# vrai `BAS` (le bloc descend a -2.77). Les contre-epreuves « journal intact → aucun
# A CORRIGER » y seraient donc FAUSSES — et elles auraient accuse la garde d'un cri
# legitime. ⭐ Un etalon se pose sur un echantillon dont on a MESURE l'etat.
SOURCE="manim/poste2/dry-logarithme/e2-ln_proprietes.txt"
# ⭐ On etalonne sur un paysage ET sur un short : AMBIGU n'est emis que par le socle
# short, et un short attend 6 ecrans la ou un paysage en attend 15.
SOURCE_S="manim/poste2/dry-logarithme/s1-ln_definition_short.txt"

[ -f "$GARDE" ]   || { echo "⛔ garde absente : $GARDE"; exit 2; }
[ -f "$SOURCE" ]  || { echo "⛔ journal source absent : $SOURCE"; exit 2; }
[ -f "$SOURCE_S" ]|| { echo "⛔ journal source absent : $SOURCE_S"; exit 2; }

mkdir -p "$BANC"
trap 'rm -rf "$BANC"' EXIT

ok=0; rate=0
# ---------------------------------------------------------------------------- outillage
# $1 = libelle · $2 = la ligne injectee ("" = aucune) · $3 = le motif attendu dans la
# sortie · $4 = "e2" ou "s1" · $5 = "ABSENT" si on attend que le motif soit ABSENT
essai() {
  local libelle="$1" ligne="$2" attendu="$3" tag="${4:-e2}" sens="${5:-PRESENT}"
  local src="" dest="" sortie=""
  case "$tag" in
    e2) src="$SOURCE";   dest="$BANC/e2-ln_proprietes.txt" ;;
    s1) src="$SOURCE_S"; dest="$BANC/s1-ln_definition_short.txt" ;;
  esac
  rm -f "$BANC"/*.txt
  cp "$src" "$dest"
  # ⭐ L'INJECTION EST EN TETE DE FICHIER, et c'est voulu : les compteurs de la garde
  # sont ANCRES en debut de ligne, donc une ligne ajoutee en tete les exerce exactement
  # comme une ligne du socle. ⛔ Injectee au MILIEU d'une ligne, elle ne serait pas
  # ancree et l'etalon passerait au vert sans rien prouver.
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

# ---------------------------------------------------------------- outillage (bis)
# ⛔⛔ UN ETALON QUI ATTEND UN COMPTE ABSOLU EST COUPLE A L'ETAT DE SON ECHANTILLON, et
# il rougit le jour ou l'echantillon change — en accusant la garde. Celui-ci mesure la
# base sur le journal intact, puis verifie base + 1 apres injection. C'est « devant un
# zero, demander d'abord sur combien » applique a un etalon.
compte_famille() {   # $1 = sortie de la garde, $2 = famille
  printf '%s' "$1" | grep -oE "$2 [0-9]+" | head -1 | grep -oE '[0-9]+$'
}
essai_incr() {
  local libelle="$1" ligne="$2" fam="$3" tag="${4:-e2}"
  # ⚠️ initialises : sous `set -u`, un `local src` NON affecte fait lever « unbound
  # variable » a la premiere lecture, et le message designe la ligne du `cp`, pas celle
  # du `case`.
  local src="" dest="" base="" apres=""
  case "$tag" in
    e2) src="$SOURCE";   dest="$BANC/e2-ln_proprietes.txt" ;;
    s1) src="$SOURCE_S"; dest="$BANC/s1-ln_definition_short.txt" ;;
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
echo " ETALON DE LA GARDE — les 4 familles qui n'etaient PAS lues avant le 01/12,"
echo " puis les 5 qui l'etaient, puis les contre-epreuves."
echo "====================================================================="
echo
echo "--- 1. LES FAMILLES NEUVES : la garde doit CRIER sur chacune ---"
# ⛔ Ces quatre-la etaient emises par le code de la serie et ABSENTES du tableau
# d'etat. Un BAS et deux VALEUR-AXE y dormaient deja.
essai "RECOUVREMENT → A CORRIGER" \
  'RECOUVREMENT etiq_courbe « C » : aucune des 5 places n est libre' \
  'A CORRIGER.*RECOUVREMENT=1'
essai "BAS → A CORRIGER (le defaut qui dormait dans e1)" \
  'BAS sous() : le bloc descend à -2.77, sous −2,15 — il mordra Ti-Margo' \
  'A CORRIGER.*BAS=1'
essai "AMBIGU (socle SHORT) → A CORRIGER" \
  'AMBIGU 02-question « le logarithme » : 2 occurrences — find vise la 1re' \
  'A CORRIGER.*AMBIGU=1' s1
# ⭐⭐ VALEUR-AXE SE LIT AVEC SON ESSAI, et c'est la seule lecture juste : a partir de 3
# le socle ajoute « DE L AUTRE COTE DE L AXE ». Une garde qui compte VALEUR-AXE sans
# lire k/n range « 2/4 » et « 4/4 » dans le meme sac.
essai "VALEUR-AXE non à bout (2/4) → compté, PAS un défaut" \
  'VALEUR-AXE 05-appliquer « 1,10 » essai n° 2/4' \
  'VALEUR-AXE 1\(bout 0\)'
essai "VALEUR-AXE à bout (4/4) → compté dans (bout …)" \
  'VALEUR-AXE 02-idee « e » essai n° 4/4' \
  'VALEUR-AXE 1\(bout 1\)'
# ⚠️ Et il NE bascule PAS l'etat : le registre `familles-marqueurs.py` le classe
# « A LIRE », pas « DEFAUT », et ce n'est pas a un portage de garde de promouvoir un
# marqueur d'une serie en production.
essai "VALEUR-AXE → et l'état ne bascule PAS en A CORRIGER" \
  'VALEUR-AXE 02-idee « e » essai n° 4/4' \
  'A CORRIGER' e2 ABSENT

echo
echo "--- 2. LES CINQ FAMILLES DEJA LUES : elles doivent crier comme avant ---"
# ⛔ Une correction qui elargit un instrument peut casser ce qu'il voyait deja.
# « Optimiser une mesure en casse une autre, en silence. »
essai "BORD → A CORRIGER" \
  'BORD 02-idee etiq x[-6.80, -0.20] y[1.00, 1.40]' \
  'A CORRIGER.*BORD=1'
essai "AUDIT-ABSENT → A CORRIGER" \
  'AUDIT-ABSENT 05-appliquer « 3 » (original 3) — la voix ne le dit jamais' \
  'A CORRIGER.*AUDIT-ABSENT=1'
essai_incr "RETARD compte, SA BASE COMPRISE" \
  'RETARD 03-theoreme « parce que » : 1.00 s' \
  'RETARD'
essai_incr "AUDIT-AVANCE compte, SA BASE COMPRISE" \
  'AUDIT-AVANCE 04-question « 5 » (original 5)' \
  'AUDIT-AVANCE'
essai "AUDIT-AVANCE : l'etat ne bascule PAS en A CORRIGER" \
  'AUDIT-AVANCE 04-question « 5 » (original 5)' \
  'A CORRIGER' e2 ABSENT
essai_incr "AUDIT-TARD compte (informatif), SA BASE COMPRISE" \
  'AUDIT-TARD 03-theoreme « 2 » (original 2)' \
  'AUDIT-TARD'
essai "AUDIT-TARD → et l'état reste OK" \
  'AUDIT-TARD 03-theoreme « 2 » (original 2)' \
  'A CORRIGER' e2 ABSENT

echo
echo "--- 2bis. SERRE A ETE RETIREE : elle ne doit PLUS acquitter ---"
# ⛔⛔ Son zero figurait dans tous les rapports de cette serie comme une bonne nouvelle,
# et aucune source d'ici ne l'emet : ses `print` sont dans `trigo_ecrans.py` (serie
# sinus) et dans un fichier de 5e. Un faux temoin coute PLUS cher qu'un temoin absent.
# ⚠️ Le motif vise « SERRE suivi d'un CHIFFRE », pas « SERRE » : sinon il attrape la
# phrase du recapitulatif qui EXPLIQUE le retrait, et l'etalon sonne sur son propre
# texte. Un motif doit viser la COLONNE, pas le mot.
essai "SERRE ne figure PLUS dans la ligne" \
  'SERRE c_valeurs : « 12 » mord un texte deja pose' \
  'SERRE [0-9]' e2 ABSENT
# ⭐⭐ ET CE QUI REMPLACE CE COMPTEUR, SANS CREER D'ANGLE MORT : une famille retiree de
# la table redevient INCONNUE si elle sort quand meme.
essai "une famille retiree redevient INCONNUE si elle sort quand meme" \
  'SERRE c_valeurs : « 12 » mord un texte deja pose' \
  'FAMILLE INCONNUE.*SERRE'

echo
echo "--- 3. LES DEUX GARDES « MARQUES » ---"
essai "SANS MARQUES : la ligne le dit en TETE de l'etat" \
  '⚠️ SANS MARQUES (terminale-ln-proprietes) — les au_mot sont ESTIMES' \
  'SANS-MARQUES'
# ⭐⭐ L'ETAT SE COMPOSE, IL NE S'ECRASE PAS : un `etat="ECHEC(...)"` tout court
# effacerait le compte d'ecrans et le detail des familles, en silence.
essai "SANS MARQUES : le compte d'ecrans N'EST PAS efface" \
  '⚠️ SANS MARQUES (terminale-ln-proprietes) — les au_mot sont ESTIMES' \
  'ecr 15/15'
essai "SANS MARQUES : le recapitulatif le COMPTE, avec son denominateur" \
  '⚠️ SANS MARQUES (terminale-ln-proprietes) — les au_mot sont ESTIMES' \
  '1 episode[(]s[)] sur 1 SANS MARQUES CHARGEES'
essai "etat intact : le recapitulatif dit les marques CHARGEES" "" \
  'marques chargees : 1 episode'

echo
echo "--- 4. LE GARDE QUI EMPECHE LE TROU DE SE RECREUSER ---"
# ⭐⭐ Les etalons ci-dessus ne valent que pour les familles qu'on CONNAIT. Le trou du
# 01/12 portait sur des familles que le tableau ne connaissait pas. Celui-ci est le seul
# qui attrape une famille NEUVE — celle que le socle apprendra demain.
essai "une famille INCONNUE dans un journal → la garde la nomme" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  'FAMILLE INCONNUE.*ZORGLUB'
essai "une famille INCONNUE → et elle est comptée dans le récapitulatif" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  '1 episode\(s\) portent une FAMILLE INCONNUE'

echo
echo "--- 5. LES CONTRE-EPREUVES : la garde doit SE TAIRE quand tout va bien ---"
# ⛔ Un instrument qui crie partout ne se lit plus. Un etalon qui ne verifie que les
# cris laisse passer une garde qui hurle sur tout.
essai "journal intact → aucun A CORRIGER" "" 'A CORRIGER' e2 ABSENT
essai "journal intact → aucune FAMILLE INCONNUE" "" 'FAMILLE INCONNUE' e2 ABSENT
essai "journal intact → 0 defaut franc au total" "" '0 defaut\(s\) franc\(s\)'
essai "journal intact → les 15/15 ecrans tiennent" "" 'ecr 15/15'
essai "journal SHORT intact → les 6/6 ecrans tiennent" "" 'ecr  6/6' s1

echo
echo "--- 6. LE COMPTE DE FAMILLES LUES, ET LE DENOMINATEUR ---"
# ⛔⛔ C'est l'absence de ce compte qui a laisse le trou invisible. Un instrument dit
# COMBIEN il a regarde, sinon son zero ne vaut rien.
essai "le récapitulatif annonce les familles lues" "" 'LES FAMILLES LUES : 12 sur 12'
essai "il dit POURQUOI SERRE a ete retiree" "" 'SERRE a ete RETIREE'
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
echo "--- 8. ET L'ARGUMENT INCONNU REFUSE (defaut paye le 30/11) ---"
# ⛔ Un `dry-logarithme.sh e4` qui ne correspondait a rien imprimait quand meme le
# recapitulatif des VIEUX journaux : on lisait des chiffres frais qui ne l'etaient pas.
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" zzz-inexistant 2>&1); code=$?
if [ "$code" -eq 2 ] && printf '%s' "$sortie" | grep -q "ARGUMENT INCONNU"; then
  ok=$((ok+1)); echo "  ✅ argument inconnu → refus (code 2), pas de recapitulatif"
else
  rate=$((rate+1)); echo "  ⛔ argument inconnu → code $code, et il a imprime quelque chose"
fi
# ⭐ Et le TAG doit etre accepte, puisque c'est la moitie du remede.
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e2 2>&1)
if printf '%s' "$sortie" | grep -q "1 episode(s) rendu(s)"; then
  ok=$((ok+1)); echo "  ✅ le TAG « e2 » designe bien un episode (1 traverse)"
else
  rate=$((rate+1)); echo "  ⛔ le TAG « e2 » ne designe rien — la moitie du remede manque"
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
echo " ✅ La garde a ete VUE crier sur les 9 familles de signal emises, vue se taire"
echo "    sur un etat intact, et vue refuser de replier sur zero quand elle ne lit rien."
echo "====================================================================="
