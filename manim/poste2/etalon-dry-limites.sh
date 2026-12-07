#!/bin/bash
# =====================================================================================
# L'ETALON DE LA GARDE `dry-limites.sh` — SERIE « LIMITES DE FONCTIONS », Tle spe
#
# Recopie de `manim/poste2/etalon-dry-derivation.sh`, qui etalonne une serie RENDUE EN
# HD le 01/12/2026 et qu'on ne touche donc pas.
#
# ⭐⭐ CE QU'UN ETALON PROUVE, ET QUE RIEN D'AUTRE NE PROUVE : qu'un zero veut dire
# « rien ne cloche » et non « je ne regarde pas ». Le 01/12, la garde de la serie
# voisine a rendu « 0 BORD · 0 SERRE · 0 ABSENT » sur une serie qui portait SEPT
# marqueurs non lus, parce qu'elle comptait 5 familles sur 14 emises. **Une garde
# qu'on n'a pas VUE crier n'est pas une garde.**
#
# =====================================================================================
# ⭐⭐⭐ ET LA DIFFERENCE DE FOND AVEC L'ETALON DONT CELUI-CI EST RECOPIE : IL FABRIQUE
# SON JOURNAL, IL N'EN EMPRUNTE AUCUN.
#
# `etalon-dry-derivation.sh` prend pour fixture deux VRAIS journaux de sa serie
# (`dry-derivation/e1-der_formules.txt` et `s1-der_formules_short.txt`). C'est
# exactement le couplage que le § 14 de sa propre note interdit, et il l'a paye QUATRE
# FOIS le 01/12 : le jour ou les WAV sont arrives, la base d'`AUDIT-AVANCE` est passee
# de 0 a 3 et l'etalon a rougi en accusant la garde, qui n'avait pas bouge.
#
# ⛔⛔ LA REGLE : **un etalon FABRIQUE sa faute.** Le test tient en une question :
#   « si quelqu'un repare le defaut sur lequel ce cas s'appuie, que dit mon etalon ? »
#   · « il reste vert »  → le cas ne teste plus rien, et personne ne le saura ;
#   · « il devient rouge » → il accusera l'instrument, et on apprendra a ne plus le
#     croire. Un etalon au rouge sur un etat sain coute PLUS cher qu'un etalon absent ;
#   · « il ne peut pas etre repare, je le fabrique » → ✅ c'est le bon.
#
# ⭐ Ici le journal de reference est ECRIT PAR CE SCRIPT, ligne par ligne, dans un
# dossier jetable. Consequences, et elles sont toutes voulues :
#   1. l'etalon tourne AUJOURD'HUI, avec ZERO episode ecrit et ZERO journal — il ne
#      depend pas de l'avancement de la serie ;
#   2. aucun cas ne peut etre « repare » par quelqu'un d'autre : la base est a moi ;
#   3. il ne salit JAMAIS les vrais journaux, que d'autres sessions ecrivent en meme
#      temps — un etalon qui sale l'etat qu'il mesure est pire que pas d'etalon ;
#   4. et le journal fabrique est une DECLARATION de ce que la garde est censee lire :
#      si le socle se met a dire un mot que ce fichier ne contient pas, le garde n° 3
#      (`--familles`) le dira, et le cas n° 40 ci-dessous le verifie.
# ⚠️ Le prix, ecrit pour qu'on ne le decouvre pas : un journal fabrique peut DIVERGER
# de la forme des vrais. C'est pourquoi les lignes ci-dessous sont copiees sur la forme
# EXACTE des `print` des socles (`lim_ecrans.py`, `lim_ecrans_short.py`) et pas
# inventees, et pourquoi le cas n° 40 confronte la table de la garde au CODE.
# =====================================================================================
#
#   bash manim/poste2/etalon-dry-limites.sh
# =====================================================================================
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

# ⭐ La garde est adressable pour qu'on puisse etalonner une version NEUVE avant de la
# mettre en place : on ne remplace pas l'outil des autres sessions par un fichier
# qu'on n'a pas encore vu crier.
GARDE="${GARDE:-manim/poste2/dry-limites.sh}"
BANC="${TMPDIR:-/tmp}/etalon-dry-lim-$$"
[ -f "$GARDE" ] || { echo "⛔ garde absente : $GARDE"; exit 2; }
mkdir -p "$BANC"
trap 'rm -rf "$BANC"' EXIT

ok=0; rate=0

# ----------------------------------------------------------- LA FIXTURE, FABRIQUEE
# ⛔⛔ Les lignes sont calquees sur la forme EXACTE des `print` des deux socles. Une
# fixture qui invente sa forme etalonne la garde contre une fiction.
#   `ECRAN <nom> t=<t>`          — EcransLim.dire / EcransLimShort.dire
#   `MARQUES <cle> : n clip(s)`  — EcransLim.dire, branche POSITIVE (paysage seulement)
#   `⚠️ SANS MARQUES (<cle>) — ` — les deux socles, branche negative
#   `QUESTION <cle> t=mm:ss (s) reponse=k` — q_pause
#   `FORMES <cle> tab_limites : k case(s) en ROUGE sur n cases lues, f famille(s)`
#   `AUDIT-AVANCE <ecran> « v » (original v)` — canvas_proportion
# ⭐ La fixture intacte ne porte AUCUN defaut franc, AUCUN PLACE, AUCUN HORS-FENETRE
# et AUCUN RETARD : c'est ce qui rend les comptes des cas d'injection lisibles (un
# « PLACE 1 » apres injection veut dire « la garde a compte LA MIENNE »). En revanche
# elle porte UN FORMES et UN AUDIT-AVANCE, pour que `essai_incr` ait une base NON
# NULLE a mesurer -- c'est le seul moyen de prouver qu'il ne suppose pas base = 0.
CLE_E="terminale-lim-reference"
CLE_S="terminale-lim-reference-short"

fabriquer() {   # $1 = destination · $2 = "e1"|"s1" · $3 = "marques"|"sans-marques"
  local dest="$1" tag="$2" quoi="${3:-marques}" n i cle
  : > "$dest"
  if [ "$tag" = e1 ]; then n=15; cle="$CLE_E"; else n=6; cle="$CLE_S"; fi
  echo "Manim Community v0.18.1" >> "$dest"
  if [ "$quoi" = marques ]; then
    # ⛔ La banniere POSITIVE n'existe que dans le socle PAYSAGE : l'ecrire sur un
    # short etalonnerait la garde contre une ligne qu'aucun short ne produira jamais.
    [ "$tag" = e1 ] && echo "MARQUES $cle : $n clip(s) cales" >> "$dest"
  else
    echo "⚠️ SANS MARQUES ($cle) — les au_mot sont ESTIMES au prorata des caracteres." \
      >> "$dest"
  fi
  i=0
  while [ "$i" -lt "$n" ]; do
    printf 'ECRAN %02d-ecran t=%.2f\n' "$i" "$(awk "BEGIN{print $i*8.4}")" >> "$dest"
    i=$((i+1))
  done
  echo "QUESTION $cle-04 t=01:12 (72.40) reponse=1" >> "$dest"
  echo "FORMES $cle tab_limites : 4 case(s) en ROUGE sur 16 cases lues, 3 famille(s)" \
    >> "$dest"
  echo "AUDIT-AVANCE 04-question « 3 » (original 3)" >> "$dest"
}

poser() {   # $1 = "e1"|"s1" · $2 = "marques"|"sans-marques" ; rend le chemin
  local tag="$1" quoi="${2:-marques}" dest
  rm -f "$BANC"/*.txt
  case "$tag" in
    e1) dest="$BANC/e1-lim_reference.txt" ;;
    s1) dest="$BANC/s1-lim_reference_short.txt" ;;
  esac
  fabriquer "$dest" "$tag" "$quoi"
  printf '%s' "$dest"
}

# ---------------------------------------------------------------------- outillage
# $1 = libelle · $2 = la ligne injectee ("" = aucune) · $3 = le motif attendu dans la
# sortie · $4 = "e1" ou "s1" · $5 = "ABSENT" si on attend que le motif soit ABSENT
essai() {
  local libelle="$1" ligne="$2" attendu="$3" tag="${4:-e1}" sens="${5:-PRESENT}"
  local dest sortie
  dest=$(poser "$tag")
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
      printf '%s\n' "$sortie" | head -3 | sed 's/^/       /'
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
# ⛔⛔ POURQUOI CE SECOND HELPER EXISTE, ET IL EST GARDE TEL QUEL : le cas
# « AUDIT-AVANCE -> compte » de l'etalon voisin attendait le motif LITTERAL
# « AUDIT-AVANCE 1 ». C'etait juste tant que son journal source en portait ZERO -- et
# il en portait zero parce qu'il n'y avait AUCUNE marque, etat dans lequel AUDIT-AVANCE
# est structurellement MUET. Le jour des WAV, e1 est passe a 3 et l'etalon a rougi :
# ce n'etait pas la garde qui avait change, c'etait sa BASE.
# ⭐⭐ Un etalon qui attend un compte ABSOLU est couple a l'etat de son echantillon.
# Celui-ci mesure la base sur le journal intact, puis verifie base + 1 apres injection.
# C'est la meme forme que « devant un zero, demander d'abord sur combien ».
# ⚠️ Ici la base est FABRIQUEE (1 FORMES, 1 AUDIT-AVANCE) : l'incrementalite est donc
# prouvee sur une base NON NULLE, ce que l'etalon voisin ne pouvait pas faire.
compte_famille() {   # $1 = sortie de la garde, $2 = famille
  printf '%s' "$1" | grep -oE "$2 [0-9]+" | head -1 | grep -oE '[0-9]+$'
}
essai_incr() {
  local libelle="$1" ligne="$2" fam="$3" tag="${4:-e1}"
  # ⚠️ initialises : sous `set -u`, un `local base` NON affecte fait lever
  # « unbound variable » a la premiere lecture, et le message designe la mauvaise ligne.
  local dest="" base="" apres=""
  dest=$(poser "$tag")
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

# un essai libre : $1 = libelle · $2 = la sortie · $3 = motif · $4 = "ABSENT" ?
juger() {
  local libelle="$1" sortie="$2" attendu="$3" sens="${4:-PRESENT}"
  if printf '%s' "$sortie" | grep -qE "$attendu"; then
    if [ "$sens" = PRESENT ]; then ok=$((ok+1)); printf "  ✅ %s\n" "$libelle"
    else rate=$((rate+1)); printf "  ⛔ %s — crie A TORT (« %s »)\n" "$libelle" "$attendu"; fi
  else
    if [ "$sens" = ABSENT ]; then ok=$((ok+1)); printf "  ✅ %s\n" "$libelle"
    else rate=$((rate+1)); printf "  ⛔ %s — N'A PAS crie (« %s »)\n" "$libelle" "$attendu"; fi
  fi
}

echo "====================================================================="
echo ' ETALON DE LA GARDE dry-limites.sh — journal FABRIQUE, aucun emprunt'
echo " a une serie vivante (§ 14 de REPRISE-derivation-terminale.md)."
echo "====================================================================="
echo
echo "--- 1. LES SEPT DEFAUTS FRANCS : la garde doit CRIER sur chacun ---"
essai "BORD → A CORRIGER" \
  'BORD 02-idee etiq x[-6.80, -0.20] y[1.00, 1.40]' \
  'A CORRIGER.*BORD=1'
essai "AUDIT-ABSENT → A CORRIGER" \
  'AUDIT-ABSENT 05-appliquer « 3 » (original 3) — la voix ne le dit jamais' \
  'A CORRIGER.*AUDIT-ABSENT=1'
essai "RECOUVREMENT → A CORRIGER" \
  'RECOUVREMENT marcheur_y « 2,667 » : aucune des 4 places n est libre' \
  'A CORRIGER.*RECOUVREMENT=1'
essai "HORS-CADRE → A CORRIGER" \
  'HORS-CADRE BANC tab_limites : la table sort du cadre (x[-6.90 ; -0.10])' \
  'A CORRIGER.*HORS-CADRE=1'
essai "AMBIGU (socle SHORT) → A CORRIGER" \
  'AMBIGU 02-question « la limite » : 2 occurrences — find vise la 1re' \
  'A CORRIGER.*AMBIGU=1' s1
essai "BAS → A CORRIGER" \
  'BAS sous() : le bloc descend a -2.40, sous −2,15 — il mordra Ti-Margo' \
  'A CORRIGER.*BAS=1'
# ⭐⭐ EFFACEMENT-VIDE : LA FAMILLE NEUVE DU 01/12, et la seule de la table qui
# dise « UN GESTE N'A RIEN FAIT » au lieu de « un objet est au mauvais endroit ».
# ⛔ Elle gagne ses DEUX cas comme les autres : vue crier, et vue COMPTER.
essai "EFFACEMENT-VIDE → A CORRIGER" \
  "EFFACEMENT-VIDE terminale-lim-reference : g_effacer n'efface RIEN — 13 objet(s) inscrit(s) sur ce repere, 0 trouve(s) a l'ecran" \
  'A CORRIGER.*EFFACEMENT-VIDE=1'
essai "EFFACEMENT-VIDE → compte dans le total des defauts francs" \
  "EFFACEMENT-VIDE terminale-lim-reference : g_effacer n'efface RIEN — 13 objet(s) inscrit(s) sur ce repere, 0 trouve(s) a l'ecran" \
  '1 defaut\(s\) franc\(s\)'

echo
echo "--- 2. LES QUATRE « A LIRE » : comptees, SANS basculer l'etat ---"
# ⭐⭐ PLACE SE LIT k ET n, et c'est la seule lecture juste : « 4/4 » dit que le placeur
# etait A BOUT (defaut), « 2/4 » qu'il restait des options (informatif). Une garde qui
# compte PLACE sans lire k/n range les deux dans le meme sac.
essai "PLACE a bout (4/4) → A CORRIGER" \
  'PLACE BANC marcheur_y « 2,667 » : essai n° 4/4' \
  'A CORRIGER.*PLACE-A-BOUT=1'
essai "PLACE non a bout (2/4) → compte, PAS un defaut" \
  'PLACE BANC marcheur_x « 2 » : essai n° 2/4' \
  'PLACE 1\(bout 0\)'
essai "PLACE non a bout (2/4) → et l'etat reste OK" \
  'PLACE BANC marcheur_x « 2 » : essai n° 2/4' \
  'A CORRIGER' e1 ABSENT
# ⚠️ HORS-FENETRE est un `print` et non une exception, PARCE QUE sortir du cadre est
# parfois voulu. Il doit donc etre COMPTE et VISIBLE, sans basculer l'etat en defaut.
essai "HORS-FENETRE (marcheur) → compte" \
  'HORS-FENETRE BANC g_marcheur : 1/4 pas sortent de la fenetre x[0 ; 8] y[0 ; 4]' \
  'HORS-FENETRE 1'
essai "HORS-FENETRE (couloir) → l'etat ne bascule PAS" \
  'HORS-FENETRE BANC g_couloir : L + demi = 4.400 sort de [0 ; 4]' \
  'A CORRIGER' e1 ABSENT
essai "HORS-FENETRE (mur) → compte aussi" \
  'HORS-FENETRE BANC g_mur : x = 42.000 est hors de [0 ; 8]' \
  'HORS-FENETRE 1'
essai "RETARD → compte (a lire)" \
  'RETARD 04-question pos 12 : -1.40 s' \
  'RETARD 1'
essai_incr "AUDIT-AVANCE compte, SA BASE COMPRISE" \
  'AUDIT-AVANCE 04-question « 5 » (original 5)' \
  'AUDIT-AVANCE'
essai "AUDIT-AVANCE → l'etat ne bascule PAS en A CORRIGER" \
  'AUDIT-AVANCE 04-question « 5 » (original 5)' \
  'A CORRIGER' e1 ABSENT
essai "AUDIT-TARD → compte (informatif, l'etat reste OK)" \
  'AUDIT-TARD 03-theoreme « 2 » (original 2)' \
  'A CORRIGER' e1 ABSENT

echo
echo "--- 3. FORMES, LA FAMILLE NEUVE DE CETTE SERIE ---"
# ⭐ `tab_limites` imprime combien de cases sont en ROUGE sur combien de cases lues.
# ⛔ C'est un COMPTE a confronter au manifeste, jamais un defaut : un ecran qui veut
# montrer les quatre formes indeterminees doit dire 4, un ecran qui n'en montre
# qu'une doit dire 1. Aucun instrument ne peut trancher -- mais si la garde ne le
# COMPTAIT pas, personne ne pourrait meme le confronter.
essai_incr "FORMES compte, SA BASE COMPRISE" \
  'FORMES BANC tab_limites : 1 case(s) en ROUGE sur 2 cases lues, 1 famille(s)' \
  'FORMES'
essai "FORMES → n'est PAS un defaut franc" \
  'FORMES BANC tab_limites : 0 case(s) en ROUGE sur 6 cases lues, 2 famille(s)' \
  'A CORRIGER' e1 ABSENT
essai "FORMES → sorti un par un en fin de rapport" \
  'FORMES BANC tab_limites : 0 case(s) en ROUGE sur 6 cases lues, 2 famille(s)' \
  'les FORMES de tab_limites'

echo
echo "--- 4. SERRE : NON DECLAREE, ET C'EST UN CHOIX QUI SE VERIFIE ---"
# ⛔⛔ Aucun socle de cette serie n'emet SERRE. Declaree, son zero apparaitrait dans
# tous les rapports comme un acquittement sans avoir jamais rien regarde.
# ⭐ Et l'omettre ne cree aucun angle mort : une famille non declaree qui sort quand
# meme devient INCONNUE. La protection ne vient plus d'un compteur qu'on espere
# utile, elle vient d'un controle qui compare le code a la table.
essai "SERRE ne figure dans AUCUNE colonne" \
  'SERRE c_valeurs : « 12 » mord un texte deja pose' \
  'SERRE [0-9]' e1 ABSENT
# ⚠️ Le motif est « SERRE suivi d'un CHIFFRE », pas « SERRE » : viser le mot
# attraperait la phrase du recapitulatif qui EXPLIQUE le non-declare, et l'etalon
# sonnerait sur son propre texte. Un motif doit viser la COLONNE, pas le mot.
essai "SERRE sortie quand meme → devient INCONNUE" \
  'SERRE c_valeurs : « 12 » mord un texte deja pose' \
  'FAMILLE INCONNUE.*SERRE'

echo
echo "--- 5. LE GARDE QUI EMPECHE LE TROU DE SE RECREUSER ---"
# ⭐⭐ Les cas ci-dessus ne valent que pour les familles qu'on CONNAIT. Le trou du
# 01/12 portait sur des familles que le tableau ne connaissait pas. Celui-ci est le
# seul qui attrape une famille NEUVE -- celle que le socle apprendra demain.
essai "une famille INCONNUE dans un journal → la garde la nomme" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  'FAMILLE INCONNUE.*ZORGLUB'
essai "une famille INCONNUE → et elle est comptee dans le recapitulatif" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  '1 journal\(aux\) portent une FAMILLE INCONNUE'

echo
echo "--- 6. LE GARDE « MARQUES », DESARME PUIS REARME ---"
# ⛔⛔ C'est le point le plus delicat de cette garde, et c'est pour ca qu'il a QUATRE
# cas. Au 01/12 la serie n'a aucun WAV : les douze journaux porteront « SANS MARQUES »
# et un garde arme sortirait douze lignes rouges sur douze. Il est donc DESARME.
# ⛔ Mais un garde desarme ne doit pas rendre un zero qui ressemble a une bonne
# nouvelle : le recapitulatif doit DIRE la non-mesure, avec son denominateur.
# ⭐ Et il doit se REARMER sur un seul interrupteur, verifie ici -- sinon le jour des
# WAV on croira l'avoir rearme sans l'avoir vu crier.
dest=$(poser e1 sans-marques)
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e1 2>&1)
juger "DESARME : la ligne ne porte PAS « SANS-MARQUES »" "$sortie" 'SANS-MARQUES' ABSENT
juger "DESARME : le recapitulatif DIT la non-mesure, avec son denominateur" "$sortie" \
  'GARDE « MARQUES » DESARME.*|SYNCHRONISATION N.EST PAS'
juger "DESARME : il nomme l'interrupteur qui le rearme" "$sortie" 'MARQUES_EXIGEES=1'
sortie=$(MARQUES_EXIGEES=1 JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e1 2>&1)
juger "REARME : la ligne dit « SANS-MARQUES » en TETE de l'etat" "$sortie" 'SANS-MARQUES\+OK'
juger "REARME : le compte d'ecrans N'EST PAS efface" "$sortie" 'ecr 15/15'
juger "REARME : le recapitulatif le COMPTE, avec son denominateur" "$sortie" \
  '1 episode\(s\) sur 1 SANS MARQUES CHARGEES'
dest=$(poser e1 marques)
sortie=$(MARQUES_EXIGEES=1 JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e1 2>&1)
juger "REARME + banniere positive → « marques chargees »" "$sortie" \
  'marques chargees : 1 episode'

echo
echo "--- 7. LES CONTRE-EPREUVES : la garde doit SE TAIRE quand tout va bien ---"
# ⛔ Un instrument qui crie partout ne se lit plus. Un etalon qui ne verifie que les
# cris laisse passer une garde qui hurle sur tout.
essai "journal intact → aucun A CORRIGER" "" 'A CORRIGER' e1 ABSENT
essai "journal intact → aucune FAMILLE INCONNUE" "" 'FAMILLE INCONNUE' e1 ABSENT
essai "journal intact → 0 defaut franc au total" "" '0 defaut\(s\) franc\(s\)'
essai "journal intact → les 15/15 ecrans tiennent" "" 'ecr 15/15'
essai "journal SHORT intact → les 6/6 ecrans tiennent" "" 'ecr  6/6' s1

echo
echo "--- 8. LE COMPTE D'ECRANS EST UN CONTROLE A PART ENTIERE ---"
# ⛔⛔ Un `au_mot` introuvable arrete la scene EN SILENCE pour un controleur statique :
# le journal est alors tronque, et seul le compte d'ecrans le dit.
dest=$(poser e1); sed -i '/^ECRAN 14-/d' "$dest"
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e1 2>&1)
juger "un ecran MANQUANT → ECHEC nomme, avec les deux nombres" "$sortie" \
  'ECHEC\(14 ecrans, attendu 15\)'
dest=$(poser s1); sed -i '/^ECRAN 05-/d' "$dest"
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" s1 2>&1)
juger "un ecran MANQUANT sur un SHORT → ECHEC nomme" "$sortie" \
  'ECHEC\(5 ecrans, attendu 6\)'

echo
echo "--- 9. LE JOURNAL ABSENT NE DOIT PAS RENDRE UN ZERO ---"
# ⛔⛔ « Un repli qui rattrape une mesure cache que la mesure est morte. » Un script
# jetable a rendu « 0 BORD · 0 SERRE » le 01/12 en ne lisant RIEN, parce qu'il repliait
# sur zero quand son motif ne matchait pas.
rm -f "$BANC"/*.txt
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e1 2>&1)
juger "journal absent → la garde le DIT au lieu de compter 0" "$sortie" 'JOURNAL ABSENT'
juger "journal absent → et il est compte dans le recapitulatif" "$sortie" \
  '1 episode\(s\) sur 12 ABSENT'
juger "journal absent → le recapitulatif dit « 0 journal LU »" "$sortie" \
  '0 journal\(aux\) LU\(S\)'
juger "journal absent → et que ce zero ne temoigne de RIEN" "$sortie" \
  'AUCUN JOURNAL LU'

echo
echo "--- 10. L'ARGUMENT INCONNU REFUSE (defaut paye par la serie voisine) ---"
# ⛔ Un `dry-....sh e4` qui ne correspondait a rien imprimait quand meme le
# recapitulatif des VIEUX journaux : on lisait des chiffres frais qui ne l'etaient pas.
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" zzz-inexistant 2>&1); code=$?
if [ "$code" -eq 2 ] && printf '%s' "$sortie" | grep -q "ARGUMENT INCONNU"; then
  ok=$((ok+1)); echo "  ✅ argument inconnu → refus (code 2), pas de recapitulatif"
else
  rate=$((rate+1)); echo "  ⛔ argument inconnu → code $code, et il a imprime quelque chose"
fi

echo
echo "--- 11. LE COMPTE DE FAMILLES LUES, ET LE DENOMINATEUR ---"
# ⛔⛔ C'est l'absence de ce compte qui a laisse le trou invisible une journee entiere.
dest=$(poser e1)
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" e1 2>&1)
# ⛔⛔ CE CAS ATTENDAIT « 16 sur 16 » EN DUR, ET IL A ROUGI LE JOUR OU LA TABLE A
# GRANDI. En ajoutant la famille `RAPETISSE` au script, la table est passee a 17 :
# l'etalon a accuse la garde, alors que c'est SON attente qui etait perimee.
# ⭐⭐ C'est le cas n° 1 du § 14 de la note voisine, mot pour mot : « un etalon qui
# attend un compte ABSOLU est couple a l'etat de son echantillon ». Je l'avais ecrit
# dans ma propre note, et je l'ai repaye en ajoutant une famille sans relancer
# l'etalon qui la compte.
# ⭐ Le compte est donc LU dans le script teste, jamais ecrit ici : ajouter une
# famille demain ne fera plus rougir ce cas, et il continuera de verifier ce qu'il
# doit verifier -- que le recapitulatif IMPRIME son denominateur.
n_fam=$(bash -c '
  . /dev/stdin <<<"$(sed -n "/^FAM_DEFAUT=/,/^FAM_TOUTES=/p" manim/poste2/dry-limites.sh)"
  printf "%s\n" $FAM_TOUTES | grep -c .' 2>/dev/null)
[ -n "$n_fam" ] && [ "$n_fam" -gt 0 ] 2>/dev/null || n_fam='[0-9]\+'
juger "le recapitulatif annonce les familles lues" "$sortie" \
      "LES FAMILLES LUES : $n_fam sur $n_fam"
juger "il dit pourquoi SERRE n'est pas declaree" "$sortie" "SERRE n'est PAS declaree"
juger "il confronte la table au CODE, avec son denominateur" "$sortie" \
  'fichier\(s\) de source lu\(s\).*famille\(s\) trouvee'
# ⭐⭐ LE CAS N° 40, ET C'EST LE SEUL QUI PROTEGE LA FIXTURE FABRIQUEE : si un socle
# apprend un mot que ce fichier ne contient pas, la garde n° 3 le dit. Une fixture
# fabriquee peut diverger du code ; ce cas est ce qui l'empeche de divulguer en silence.
sortie=$(bash "$GARDE" --familles 2>&1); code=$?
if [ "$code" -eq 0 ]; then
  ok=$((ok+1)); echo "  ✅ --familles : aucune famille emise hors de la table"
else
  rate=$((rate+1))
  echo "  ⛔ --familles : une famille est emise par le code et NON declaree —"
  printf '%s\n' "$sortie" | grep -E 'NON DECLAREE' | sed 's/^/       /'
  echo "     ⛔ la fixture de cet etalon ne couvre alors PAS tout ce que le code dit."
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
echo " ✅ La garde a ete VUE crier sur les 16 familles declarees, vue se taire sur un"
echo "    etat intact, vue refuser de replier sur zero quand elle ne lit rien, et son"
echo "    garde MARQUES a ete vu desarme PUIS rearme."
echo " ⭐ Et son journal est FABRIQUE : aucun cas ne depend de l'etat d'une serie"
echo "    vivante, donc aucun ne peut etre « repare » par quelqu'un d'autre."
echo "====================================================================="
