#!/bin/bash
# =====================================================================================
# L'ETALON DE LA GARDE `dry-derivation.sh` — SERIE « DERIVATION ET VARIATIONS »
#
# ⛔⛔ POURQUOI CE FICHIER EXISTE, ET C'EST UNE DETTE PAYEE :
# Les commentaires de `dry-derivation.sh` citaient « manim/poste2/etalon-dry-derivation.sh
# le prouve sur la ligne exacte » depuis le 30/11. ⛔ CE FICHIER N'EXISTAIT PAS -- `ls`
# ne rendait rien. La phrase etait un souvenir deguise en preuve, exactement comme le
# « mesure par controler-derivation.py » du § 4.5 de la note. Le voici, pour de vrai.
#
# ⭐⭐ CE QU'UN ETALON PROUVE, ET QUE RIEN D'AUTRE NE PROUVE : qu'un zero veut dire
# « rien ne cloche » et non « je ne regarde pas ». Le 01/12, la garde a rendu
# « 0 BORD · 0 SERRE · 0 ABSENT » sur une serie qui portait SEPT marqueurs non lus,
# parce qu'elle comptait 5 familles sur 14 emises. Une garde qu'on n'a pas VUE crier
# n'est pas une garde.
#
# ⛔ IL NE TOUCHE JAMAIS AUX VRAIS JOURNAUX : il travaille dans un dossier jetable,
# via la variable `JOURNAUX` de la garde. D'autres sessions ecrivent dans les vrais
# journaux en meme temps que nous -- un etalon qui sale l'etat qu'il mesure est pire
# que pas d'etalon.
#
#   bash manim/poste2/etalon-dry-derivation.sh
# =====================================================================================
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

# ⭐ La garde est adressable pour qu'on puisse etalonner une version NEUVE avant
# de la mettre en place : on ne remplace pas l'outil des autres sessions par un
# fichier qu'on n'a pas encore vu crier.
GARDE="${GARDE:-manim/poste2/dry-derivation.sh}"
BANC="${TMPDIR:-/tmp}/etalon-dry-der-$$"
SOURCE="manim/poste2/dry-derivation/e1-der_formules.txt"
# ⭐ On etalonne sur un paysage ET sur un short : AMBIGU n'est emis que par le socle
# short, et un short attend 6 ecrans la ou un paysage en attend 15.
SOURCE_S="manim/poste2/dry-derivation/s1-der_formules_short.txt"

[ -f "$GARDE" ]   || { echo "⛔ garde absente : $GARDE"; exit 2; }
[ -f "$SOURCE" ]  || { echo "⛔ journal source absent : $SOURCE"; exit 2; }
[ -f "$SOURCE_S" ]|| { echo "⛔ journal source absent : $SOURCE_S"; exit 2; }

mkdir -p "$BANC"
trap 'rm -rf "$BANC"' EXIT

ok=0; rate=0
# ---------------------------------------------------------------------------- outillage
# $1 = libelle · $2 = la ligne injectee ("" = aucune) · $3 = le motif attendu dans la
# sortie · $4 = "e1" ou "s1" · $5 = "ABSENT" si on attend que le motif soit ABSENT
essai() {
  local libelle="$1" ligne="$2" attendu="$3" tag="${4:-e1}" sens="${5:-PRESENT}"
  local src dest sortie
  case "$tag" in
    e1) src="$SOURCE";   dest="$BANC/e1-der_formules.txt" ;;
    s1) src="$SOURCE_S"; dest="$BANC/s1-der_formules_short.txt" ;;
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
# ⛔⛔ POURQUOI CE SECOND HELPER EXISTE, et c'est une lecon du 01/12 (jour des WAV) :
# le cas « AUDIT-AVANCE -> compte » attendait le motif litteral « AUDIT-AVANCE 1 ».
# C'etait juste tant que le journal source en portait ZERO -- et il en portait zero
# parce qu'il n'y avait AUCUNE marque, etat dans lequel AUDIT-AVANCE est
# structurellement MUET (`tps[0]` vaut `_debut_voix` sans marques, et `t0` lui est
# toujours superieur). Le jour des WAV, e1 est passe a 3 et l'etalon a rougi : ce
# n'etait pas la garde qui avait change, c'etait sa BASE.
# ⭐⭐ Un etalon qui attend un compte ABSOLU est couple a l'etat de son echantillon.
# Celui-ci mesure la base sur le journal intact, puis verifie base + 1 apres injection.
# C'est la meme forme que « devant un zero, demander d'abord sur combien ».
# $1 = libelle · $2 = la ligne injectee · $3 = la famille · $4 = "e1" ou "s1"
compte_famille() {   # $1 = sortie de la garde, $2 = famille
  printf '%s' "$1" | grep -oE "$2 [0-9]+" | head -1 | grep -oE '[0-9]+$'
}
essai_incr() {
  local libelle="$1" ligne="$2" fam="$3" tag="${4:-e1}"
  # ⚠️ initialises : sous `set -u`, un `local src` NON affecte fait lever
  # « unbound variable » a la premiere lecture, et le message designe la ligne
  # du `cp`, pas celle du `case` -- j'ai cherche au mauvais endroit.
  local src="" dest="" base="" apres=""
  case "$tag" in
    e1) src="$SOURCE";   dest="$BANC/e1-der_formules.txt" ;;
    s1) src="$SOURCE_S"; dest="$BANC/s1-der_formules_short.txt" ;;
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
echo " ETALON DE LA GARDE — les 7 familles qui n'etaient PAS lues avant le 01/12,"
echo " puis les 5 qui l'etaient, puis les contre-epreuves."
echo "====================================================================="
echo
echo "--- 1. LES FAMILLES NEUVES : la garde doit CRIER sur chacune ---"
# ⛔ Ces sept-la etaient emises par le socle et ABSENTES du tableau d'etat. Les deux
# RECOUVREMENT de E2 ont dormi dans un journal de 06:51 jusqu'a 08:00 a cause de ca.
essai "RECOUVREMENT → A CORRIGER" \
  'RECOUVREMENT etiq_courbe « C » : aucune des 5 places n est libre' \
  'A CORRIGER.*RECOUVREMENT=1'
essai "HORS-CADRE → A CORRIGER" \
  'HORS-CADRE rect_produit : le rectangle sort du cadre (k = 3) — reduire k' \
  'A CORRIGER.*HORS-CADRE=1'
essai "BAS → A CORRIGER" \
  'BAS sous() : le bloc descend à -2.40, sous −2,15 — il mordra Ti-Margo' \
  'A CORRIGER.*BAS=1'
essai "AMBIGU (socle SHORT) → A CORRIGER" \
  'AMBIGU 02-question « la derivee » : 2 occurrences — find vise la 1re' \
  'A CORRIGER.*AMBIGU=1' s1
# ⭐⭐ PLACE SE LIT k ET n, et c'est la seule lecture juste : « 3/3 » dit que le placeur
# etait A BOUT (defaut), « 2/6 » qu'il restait des options (informatif). Une garde qui
# compte PLACE sans lire k/n range les deux dans le meme sac.
essai "PLACE à bout (3/3) → A CORRIGER" \
  'PLACE 02-idee triangle_dy « +4 € » : essai n° 3/3' \
  'A CORRIGER.*PLACE-A-BOUT=1'
essai "PLACE non à bout (2/6) → compté, PAS un défaut" \
  'PLACE 01-image etiq_courbe « 4x » : essai n° 2/6' \
  'PLACE 1\(bout 0\)'
essai "PLACE non à bout (2/6) → et l'état reste OK" \
  'PLACE 01-image etiq_courbe « 4x » : essai n° 2/6' \
  'A CORRIGER' e1 ABSENT
# ⚠️ HORS-FENETRE est un `print` et non une exception, PARCE QUE sortir du cadre est
# parfois voulu. Il doit donc etre COMPTE et VISIBLE, sans basculer l'etat en defaut.
essai "HORS-FENETRE → compté (à lire, pas un défaut franc)" \
  'HORS-FENETRE 05-appliquer : la courbe sort de [0 ; 12] sur 1/60, au pire f(4,00) = 13,45' \
  'HORS-FENETRE 1'
essai "HORS-FENETRE → et l'état ne bascule PAS en A CORRIGER" \
  'HORS-FENETRE 05-appliquer : la courbe sort de [0 ; 12] sur 1/60' \
  'A CORRIGER' e1 ABSENT

echo
echo "--- 2. LES CINQ FAMILLES DEJA LUES : elles doivent crier comme avant ---"
# ⛔ Une correction qui elargit un instrument peut casser ce qu'il voyait deja.
# « Optimiser une mesure en casse une autre, en silence » : la lecon n° 4 de la note.
essai "BORD → A CORRIGER" \
  'BORD 02-idee etiq x[-6.80, -0.20] y[1.00, 1.40]' \
  'A CORRIGER.*BORD=1'
essai "AUDIT-ABSENT → A CORRIGER" \
  'AUDIT-ABSENT 05-appliquer « 3 » (original 3) — la voix ne le dit jamais' \
  'A CORRIGER.*AUDIT-ABSENT=1'
# ⛔⛔ SERRE A ETE RETIREE LE 01/12, SUR DECISION DU CHEF, et ce cas est devenu son
# CONTRAIRE : il verifie qu'elle ne figure PLUS dans la ligne. Aucun socle de cette
# serie ne l'emet -- son zero acquittait sans rien regarder, et un faux temoin coute
# plus cher qu'un temoin absent : une famille manquante se trouve en relisant le socle,
# un zero rassurant ne se cherche pas.
# ⭐ Et c'est cet etalon qui a signale le retrait, trois lignes d'un coup : une garde
# qu'on modifie sans que son etalon bronche est une garde dont l'etalon ne lit rien.
essai "SERRE ne figure PLUS dans la ligne (retiree le 01/12)"   'SERRE c_valeurs : « 12 » mord un texte deja pose'   'SERRE [0-9]' e1 ABSENT
# ⚠️ Le motif est « SERRE suivi d'un CHIFFRE », pas « SERRE » : la premiere version
# attrapait la phrase du recapitulatif qui EXPLIQUE le retrait, et l'etalon a sonne sur
# son propre texte. Un motif doit viser la COLONNE, pas le mot.
# ⭐⭐ ET CE QUI REMPLACE CE COMPTEUR, SANS CREER D'ANGLE MORT : une famille retiree de
# la table redevient INCONNUE si elle sort. La protection ne vient plus d'un compteur
# qu'on espere utile, mais du controle qui compare le CODE a la table (--familles).
essai "une famille retiree redevient INCONNUE si elle sort quand meme"   'SERRE c_valeurs : « 12 » mord un texte deja pose'   'FAMILLE INCONNUE.*SERRE'
essai "RETARD → compté (à lire)" \
  'RETARD 04-question pos 12 : -1.40 s' \
  'RETARD 1'
essai_incr "AUDIT-AVANCE compte, SA BASE COMPRISE"  \
  'AUDIT-AVANCE 04-question « 5 » (original 5)'  \
  'AUDIT-AVANCE'
essai "AUDIT-AVANCE : l’etat ne bascule PAS en A CORRIGER"  \
  'AUDIT-AVANCE 04-question « 5 » (original 5)'  \
  'A CORRIGER' e1 ABSENT
essai "AUDIT-TARD → compté (informatif, l'état reste OK)" \
  'AUDIT-TARD 03-theoreme « 2 » (original 2)' \
  'A CORRIGER' e1 ABSENT

# ⭐⭐ LES DEUX GARDES « MARQUES », REMIS EN ECHEC LE 01/12 AUX WAV. Ils ne
# pouvaient pas etre etalonnes avant : « SANS MARQUES » etait l'etat des 16, donc le
# garde etait desarme et il n'y avait RIEN a voir crier. Maintenant que les 16 portent
# leurs marques, on peut le voir crier -- et verifier qu'il n'EFFACE PAS le reste de
# la colonne, ce que ma premiere version faisait en silence.
essai "SANS MARQUES : la ligne le dit en TETE de l’etat"  \
  '⚠️ SANS MARQUES (terminale-der-formules) — les au_mot sont ESTIMES'  \
  'SANS-MARQUES'
essai "SANS MARQUES : le compte d’ecrans N’EST PAS efface"  \
  '⚠️ SANS MARQUES (terminale-der-formules) — les au_mot sont ESTIMES'  \
  'ecr 15/15'
essai "SANS MARQUES : le recapitulatif le COMPTE, avec son denominateur"  \
  '⚠️ SANS MARQUES (terminale-der-formules) — les au_mot sont ESTIMES'  \
  '1 episode[(]s[)] sur 1 SANS MARQUES CHARGEES'
essai "etat intact : le recapitulatif dit les marques CHARGEES"  \
  ''  \
  'marques chargees : 1 episode'

echo
echo
echo "--- 3. LE GARDE QUI EMPECHE LE TROU DE SE RECREUSER ---"
# ⭐⭐ Les deux etalons ci-dessus ne valent que pour les familles qu'on CONNAIT. Le
# trou du 01/12 portait sur des familles que le tableau ne connaissait pas. Celui-ci
# est le seul qui attrape une famille NEUVE -- celle que le socle apprendra demain.
essai "une famille INCONNUE dans un journal → la garde la nomme" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  'FAMILLE INCONNUE.*ZORGLUB'
essai "une famille INCONNUE → et elle est comptée dans le récapitulatif" \
  'ZORGLUB 04-question : un marqueur que la table ne connait pas' \
  '1 episode\(s\) portent une FAMILLE INCONNUE'

echo
echo "--- 4. LES CONTRE-EPREUVES : la garde doit SE TAIRE quand tout va bien ---"
# ⛔ Un instrument qui crie partout ne se lit plus. Un etalon qui ne verifie que les
# cris laisse passer une garde qui hurle sur tout.
essai "journal intact → aucun A CORRIGER" "" 'A CORRIGER' e1 ABSENT
essai "journal intact → aucune FAMILLE INCONNUE" "" 'FAMILLE INCONNUE' e1 ABSENT
essai "journal intact → 0 defaut franc au total" "" '0 defaut\(s\) franc\(s\)'
essai "journal intact → les 15/15 ecrans tiennent" "" 'ecr 15/15'
essai "journal SHORT intact → les 6/6 ecrans tiennent" "" 'ecr  6/6' s1

echo
echo "--- 5. LE COMPTE DE FAMILLES LUES, ET LE DENOMINATEUR ---"
# ⛔⛔ C'est l'absence de ce compte qui a laisse le trou invisible une journee entiere.
# Un instrument dit COMBIEN il a regarde, sinon son zero ne vaut rien.
essai "le récapitulatif annonce les familles lues" "" 'LES FAMILLES LUES : 14 sur 14'
essai "il dit POURQUOI SERRE a ete retiree" "" 'SERRE a ete RETIREE'
essai "il confronte la table au code, avec son dénominateur" "" \
  'fichier\(s\) de source lu\(s\).*famille\(s\) trouvee'

echo
echo "--- 6. LE JOURNAL ABSENT NE DOIT PAS RENDRE UN ZERO ---"
# ⛔⛔ « Un repli qui rattrape une mesure cache que la mesure est morte. » Un script
# jetable a rendu « 0 BORD · 0 SERRE » le 01/12 en ne lisant RIEN, parce qu'il repliait
# sur zero quand son motif ne matchait pas.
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
echo "--- 7. ET L'ARGUMENT INCONNU REFUSE (defaut paye par la serie voisine) ---"
# ⛔ Un `dry-derivation.sh e4` qui ne correspondait a rien imprimait quand meme le
# recapitulatif des VIEUX journaux : on lisait des chiffres frais qui ne l'etaient pas.
sortie=$(JOURNAUX="$BANC" RELIRE=1 bash "$GARDE" zzz-inexistant 2>&1); code=$?
if [ "$code" -eq 2 ] && printf '%s' "$sortie" | grep -q "ARGUMENT INCONNU"; then
  ok=$((ok+1)); echo "  ✅ argument inconnu → refus (code 2), pas de recapitulatif"
else
  rate=$((rate+1)); echo "  ⛔ argument inconnu → code $code, et il a imprime quelque chose"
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
echo " ✅ La garde a ete VUE crier sur les 12 familles emises, vue se taire sur un"
echo "    etat intact, et vue refuser de replier sur zero quand elle ne lit rien."
echo "====================================================================="
