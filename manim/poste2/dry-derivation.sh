#!/bin/bash
# Le dry run des 16 episodes de la serie « DERIVATION ET VARIATIONS », terminale spe.
# ⛔ Recopie de manim/poste2/dry-logarithme.sh, qui sert une serie EN PRODUCTION
#    et qu'on ne touche donc pas. Meme convention que les socles d'ici, recopies de ceux
#    de la serie sinus : on recopie, on n'importe pas, on ne modifie pas l'outil d'a cote.
#
#   bash manim/poste2/dry-derivation.sh                 # les douze
#   bash manim/poste2/dry-derivation.sh paysages        # les 6 paysages
#   bash manim/poste2/dry-derivation.sh shorts          # les 6 shorts
#   bash manim/poste2/dry-derivation.sh der_variation   # un seul
#
# ⛔⛔ PYTHONIOENCODING=utf-8 : sans lui, Manim ecrit de l'Unicode sur une console
# Windows en cp1252 et le rendu meurt en UnicodeEncodeError, EN SILENCE UTILE.
#
# ⛔⛔ LES COMPTEURS SONT ANCRES EN DEBUT DE LIGNE, et c'est une correction PAYEE ici.
# Les signalements du socle tombent au milieu des barres de progression de Manim, qui se
# terminent par un retour chariot : on eclate donc les retours chariot en sauts de ligne
# avant de compter. La serie voisine comptait ensuite SANS ancre -- et sur cette serie-ci
# le compteur de bords a trouve 1 bord qui n'existe pas : l'ecran 02 de
# ln_equation_inequation affiche « D'ABORD LE DOMAINE », et « ABORD  » contient le motif.
# ⭐ Mesure des deux facons sur les 12 journaux : ECRAN 126/126, AUDIT-ABSENT 4/4,
# AUDIT-AVANCE 27/27, RETARD 9/9, AUDIT-TARD 34/34, MARQUES 6/6 -- identiques. Seul le
# compteur de bords passe de 1 a 0. L'ancre ne perd donc rien et retire un faux positif.
#
# ⭐⭐ LE COMPTE D'ECRANS EST UN CONTROLE A PART ENTIERE : 15 pour un paysage, 6 pour un
# short. Un `au_mot` introuvable arrete la scene en silence pour un controleur statique.
#
# ⭐ CE QUE LES COMPTEURS VEULENT DIRE MAINTENANT QUE LES WAV EXISTENT :
#   MARQUES      — doit etre present (paysages seulement : le socle short n'a pas de
#                  branche positive). « SANS MARQUES » = fichier_marques pas pose, et
#                  alors tous les au_mot sont ESTIMES : le dry run ne mesure plus rien.
#   AUDIT-AVANCE — un nombre AFFICHE avant que la voix le dise. Cible : 0 sur les ecrans
#                  d'EXPOSITION ; sur un ecran de QUESTION c'est VOULU (la colonne porte
#                  l'enonce en entier des le debut).
#   AUDIT-ABSENT — un nombre a l'ecran que la voix ne dit jamais. Doit etre 0.
#   RETARD       — un repere qui regarde EN ARRIERE dans le texte de la voix. A lire un
#                  par un. ⭐ C'est AUSSI le signal d'une marque PERDUE a la conversion :
#                  `au_mot` prend alors la derniere marque AVANT la position visee, donc
#                  le bloc part trop tot.
#   AUDIT-TARD   — un nombre ecrit apres son dernier dit. Informatif, pas un defaut.
export PYTHONIOENCODING=utf-8
# ⛔⛔ DEUX MANIM A LA FOIS DANS LE MEME --media_dir CORROMPENT LE CACHE TEXTE->SVG,
# et c'est mesure (§ 20.5 de REPRISE-logarithme-terminale.md) : ParseError « no element
# found » dans Text(), l'episode sort a 5 ecrans sur 15 -- un ECHEC FRANC qu'on peut
# prendre pour un defaut du code. C'est vrai ENTRE series (media_dir differents) et
# ⛔ FAUX A L'INTERIEUR d'une serie.
# ⭐ Deux sessions ecrivent cette serie en parallele : chacune pose donc son propre
# suffixe de media_dir, et aucune ne marche sur le cache de l'autre.
#     MEDIA_SUFFIXE=-a bash manim/poste2/dry-derivation.sh e4
# ⚠️ Les JOURNAUX, eux, restent partages (dry-derivation/<tag>-<script>.txt) : un nom
# par episode, donc aucun conflit -- et c'est ce que lit le temps de lecture.
cd "$(dirname "$0")/../.." || exit 1
set -u
CIBLE="${1:-}"
# ⭐ LE DOSSIER DES JOURNAUX EST ADRESSABLE, et c'est ce qui rend ce script
# ETALONNABLE : son etalon pose JOURNAUX sur un dossier jetable, y injecte un marqueur
# de chaque famille, verifie que la garde CRIE, puis jette le dossier. ⛔ Les vrais
# journaux ne sont jamais salis -- d'autres sessions ecrivent dedans en meme temps.
DJ="${JOURNAUX:-manim/poste2/dry-derivation}"
mkdir -p "$DJ"

# =====================================================================================
# ⛔⛔⛔ LA TABLE DES FAMILLES DE MARQUEURS — ET POURQUOI ELLE EXISTE
#
# Le 01/12, ce script comptait CINQ familles (BORD, SERRE, AUDIT-ABSENT, AUDIT-AVANCE,
# AUDIT-RETARD) alors que le socle et les episodes en emettent DOUZE. Les sept autres
# n'etaient ni comptees, ni lues, ni rapportees -- et elles etaient dans les journaux
# depuis 06:51. Toute la journee l'etat de la serie a ete annonce « 0 defaut » sur la
# foi de ce tableau borgne, et la faute a traverse tous les rapports jusqu'a Frederic.
# E2 portait sept marqueurs non lus, dont DEUX RECOUVREMENT -- la famille que le § 6.1
# de la note declarait justement « surveillee par personne ». Elle l'etait. C'est le
# tableau qui ne l'ecoutait pas.
#
# ⭐⭐ D'OU LES TROIS GARDE-FOUS DE CETTE VERSION, ET AUCUN DES TROIS N'EST DECORATIF :
#   1. LE COMPTE DE FAMILLES LUES EST IMPRIME. Un instrument qui ne dit pas combien il
#      a regarde rend un zero qui ne vaut rien. C'est l'absence de ce compte qui a
#      laisse le trou invisible pendant une journee entiere.
#   2. UNE FAMILLE INCONNUE DANS UN JOURNAL FAIT CRIER. Tout marqueur ancre en
#      majuscules qui n'est pas declare ici est signale. C'est ce qui empeche le trou
#      de se recreuser le jour ou le socle apprend un mot neuf.
#   3. UNE FAMILLE EMISE PAR LE CODE ET NON DECLAREE ICI FAIT CRIER (`--familles`).
#      Le garde n° 2 ne voit une famille que le jour ou elle se declenche ; celui-ci
#      la voit des qu'elle est ECRITE. C'est le seul des trois qui aurait attrape la
#      faute du 01/12 AVANT qu'elle coute quelque chose.
#
# ⚠️ SERRE est declaree et n'a AUCUN emetteur dans cette serie -- mesure : ses deux
# `print` sont dans `trigo_ecrans.py` et dans un fichier de 5e, pas dans `der_ecrans*`.
# Son zero ne temoigne donc de RIEN ici. On la garde comptee (coût nul, et le garde
# n° 3 la reclassera si un socle l'apprend), mais le recapitulatif la dit SANS EMETTEUR
# plutot que de laisser lire son zero comme un acquittement.
# =====================================================================================
#
# Les DEFAUTS FRANCS — chacune de ces lignes est un defaut a corriger, et la gravite
# est lue dans le code du socle, pas supposee :
#   BORD         — un objet inscrit sort de la marge utile
#   AUDIT-ABSENT — un nombre a l'ecran que la voix ne dit JAMAIS
#   RECOUVREMENT — aucune place libre : le texte est pose PAR-DESSUS un autre objet
#   HORS-CADRE   — le rectangle (ou le dessin d'un episode) sort du cadre
#   AMBIGU       — un extrait present deux fois : `find` vise la 1re, l'objet avance
#   BAS          — le bloc descend sous −2,15 : il mordra Ti-Margo
# ⛔⛔ ET « SERRE » A ETE RETIRE DE CETTE LISTE LE 01/12, SUR DECISION DU CHEF.
# Il y figurait, et AUCUN socle de cette serie ne l'emet : ses deux seuls `print` sont
# dans `manim/poste2/trigo_ecrans.py` (serie sinus) et `manim/scripts/5e/...`. Son zero
# apparaissait donc dans tous les rapports de la serie comme un acquittement, sans avoir
# jamais rien regarde. ⭐ Un faux temoin coute PLUS cher qu'un temoin absent : une
# famille manquante se trouve en relisant le socle, un zero rassurant ne se cherche pas.
# ⭐⭐ Et le retirer ne cree aucun angle mort, parce que le garde n° 3 prend le relais :
# si un socle de cette serie apprend un jour a dire SERRE, `--familles` criera
# « FAMILLE EMISE ET NON DECLAREE ». La protection ne vient plus d'un compteur qu'on
# espere utile, elle vient d'un controle qui compare le code a la table.
# ⚠️ Mesure a l'appui : `python -X utf8 manim/poste2/familles-marqueurs.py`.
FAM_DEFAUT="BORD AUDIT-ABSENT RECOUVREMENT HORS-CADRE AMBIGU BAS"
# Les A LIRE — pas un defaut en soi, mais aucune ne se lit sans son contexte :
#   HORS-FENETRE — la courbe sort du cadre. ⚠️ `print` et non exception : c'est
#                  PARFOIS VOULU, donc ca se lit, ca ne se corrige pas d'office
#   RETARD       — un repere qui regarde EN ARRIERE dans la voix. ⭐ C'est AUSSI le
#                  signal d'une marque PERDUE a la conversion
#   PLACE        — l'etiquette est passee a l'essai n° k sur n. ⛔⛔ LIRE UN PLACE
#                  C'EST LIRE k ET n : « 5/5 » et « 3/3 » veulent dire que le placeur
#                  etait A BOUT (defaut), « 2/6 » non (informatif). D'ou le compteur
#                  BOUT separe ci-dessous : c'est la seule lecture juste de PLACE
#   AUDIT-AVANCE — un nombre AFFICHE avant que la voix le dise. Cible 0 sur un ecran
#                  d'EXPOSITION ; sur un ecran de QUESTION c'est VOULU
FAM_A_LIRE="HORS-FENETRE RETARD PLACE AUDIT-AVANCE"
# L'INFORMATIVE : AUDIT-TARD, un nombre ecrit apres son dernier dit. Pas un defaut.
FAM_INFO="AUDIT-TARD"
# Les STRUCTURELLES : elles comptent ce que la scene a produit, pas ce qui cloche.
FAM_STRUCT="ECRAN QUESTION MARQUES"
FAM_TOUTES="$FAM_DEFAUT $FAM_A_LIRE $FAM_INFO $FAM_STRUCT"
# ⚠️ « SANS MARQUES » est HORS de cette table et le reste : sa ligne commence par le
# pictogramme ⚠️, donc elle n'est pas ancrable comme les autres. Ancre, ce garde ne se
# declencherait JAMAIS -- un zero qui ne regarde rien. Il est compte a part, non ancre.

# ⭐ GARDE N° 3 : les familles que le CODE emet, confrontees a la table ci-dessus.
# ⛔ Et il DIT combien de fichiers il a lus : sans ce denominateur, son zero ne vaut
#    pas plus que celui qu'il remplace.
SOURCES_FAMILLES="manim/scripts/terminale/der_ecrans.py
manim/scripts/terminale/der_ecrans_short.py
manim/canvas_proportion.py
manim/scripts/terminale/proba_bin_defi.py
manim/scripts/stmg/stats_lycee_h2_commun.py
manim/scripts/seconde/signes_expression_2de.py"
controle_familles() {
  local lus=0 f inconnues="" fam
  local emises=""
  for f in $SOURCES_FAMILLES manim/scripts/terminale/der_*.py; do
    [ -f "$f" ] || continue
    lus=$((lus+1))
    emises="$emises
$(grep -hoE 'print\(f?"[A-Z][A-Z-]{2,} ' "$f" 2>/dev/null \
    | sed -E 's/print\(f?"//; s/ $//')"
  done
  emises=$(printf '%s\n' "$emises" | grep -E '^[A-Z]' | sort -u)
  for fam in $emises; do
    case " $FAM_TOUTES " in
      *" $fam "*) ;;
      *) inconnues="$inconnues $fam" ;;
    esac
  done
  local n_emises; n_emises=$(printf '%s\n' "$emises" | grep -c '^[A-Z]')
  echo "--- les familles que le CODE emet, confrontees a la table de ce script ---"
  echo "    $lus fichier(s) de source lu(s) · $n_emises famille(s) trouvee(s) dans leurs print"
  echo "    emises : $(printf '%s' "$emises" | tr '\n' ' ')"
  if [ -n "$inconnues" ]; then
    echo "⛔⛔ FAMILLE EMISE ET NON DECLAREE :$inconnues"
    echo "   ⛔ Ajoute-la a FAM_DEFAUT / FAM_A_LIRE / FAM_INFO de ce script AVANT de"
    echo "      croire un seul de ses zeros. C'est exactement la faute du 01/12."
    return 1
  fi
  echo "    ✅ aucune famille emise hors de la table : les comptes ci-dessous portent"
  echo "       sur TOUT ce que ce code sait dire."
  return 0
}
if [ "${1:-}" = "--familles" ]; then controle_familles; exit $?; fi

# ⭐ GARDE N° 2 : un marqueur ancre, en majuscules, absent de la table.
familles_inconnues() {  # $1 = le .txt
  local vues fam dehors=""
  vues=$(grep -oE '^[A-Z][A-Z-]{2,} ' "$1" 2>/dev/null | sed 's/ $//' | sort -u)
  for fam in $vues; do
    case " $FAM_TOUTES " in
      *" $fam "*) ;;
      *) dehors="$dehors $fam" ;;
    esac
  done
  printf '%s' "$dehors"
}

# ⛔⛔ LE COMPTAGE, EN UN SEUL ENDROIT. Il etait inline, recopie famille par famille,
# et c'est comme ca qu'on en oublie sept. Une seule boucle sur la table : ajouter une
# famille a la table suffit desormais a la faire compter, la lire ET la rapporter.
# ⭐ Les compteurs sont ANCRES en debut de ligne, et c'est une correction PAYEE DEUX
# FOIS : ancre, `^BORD ` ne tombe plus sur « D'ABORD LE DOMAINE » (sur-comptage de la
# serie voisine) ni sur le « g∘f : f agit D'ABORD » de E3 d'ici.
declare -A CPT
compter_journal() {  # $1 = le .txt
  local fam
  for fam in $FAM_TOUTES; do
    CPT[$fam]=$(grep -cE "^$fam " "$1")
  done
  # ⛔ « SANS MARQUES » n'est PAS ancre, a dessein : la ligne commence par ⚠️.
  CPT[SANS_MARQUES]=$(grep -c "SANS MARQUES" "$1")
  # ⛔⛔ LE PLACE A BOUT : k == n. `grep -E` ne porte pas de back-reference, donc awk.
  CPT[PLACE_BOUT]=$(awk '
    /^PLACE / && match($0, /essai n° [0-9]+\/[0-9]+/) {
      s = substr($0, RSTART, RLENGTH); sub(/essai n° /, "", s)
      split(s, a, "/"); if (a[1] == a[2]) n++
    } END { print n+0 }' "$1")
}

i=0
# ⭐ `nb_defaut` / `nb_a_lire` cumulent sur TOUS les episodes traverses, pour que le
# recapitulatif final puisse dire un total et non seulement des lignes.
nb_defaut=0; nb_a_lire=0; nb_inconnues=0; manquants=0; nb_marques=0
for couple in "der_formules:DerFormules:15:e1" \
              "der_somme_produit_quotient:DerSommeProduitQuotient:15:e2" \
              "der_composee_ecrire:DerComposeeEcrire:15:e3" \
              "der_composee:DerComposee:15:e4" \
              "der_variation:DerVariation:15:e5" \
              "der_tangente:DerTangente:15:e6" \
              "der_optimisation:DerOptimisation:15:e7" \
              "der_defi:DerDefi:15:e8" \
              "der_formules_short:DerFormulesShort:6:s1" \
              "der_somme_produit_quotient_short:DerSommeProduitQuotientShort:6:s2" \
              "der_composee_ecrire_short:DerComposeeEcrireShort:6:s3" \
              "der_composee_short:DerComposeeShort:6:s4" \
              "der_variation_short:DerVariationShort:6:s5" \
              "der_tangente_short:DerTangenteShort:6:s6" \
              "der_optimisation_short:DerOptimisationShort:6:s7" \
              "der_defi_short:DerDefiShort:6:s8"; do
  script="${couple%%:*}"; reste="${couple#*:}"
  scene="${reste%%:*}"; reste="${reste#*:}"
  attendu="${reste%%:*}"; tag="${reste##*:}"
  case "$CIBLE" in
    "") ;;
    paysages) [ "$attendu" = 15 ] || continue ;;
    shorts)   [ "$attendu" = 6 ]  || continue ;;
    # ⛔⛔ CETTE BRANCHE A MENTI LE 30/11, ET ELLE A MENTI EN SILENCE. Elle ne
    # comparait qu'au NOM DE SCRIPT. Un `bash dry-derivation.sh e4` -- le tag, qui est
    # la facon dont la note et les planches nomment les episodes -- ne correspondait a
    # rien, la boucle ne tournait pas une seule fois, et les deux `grep` de la fin
    # imprimaient quand meme le recapitulatif des VIEUX journaux. On lisait donc des
    # RETARD et des AUDIT, on les croyait frais, et le fichier n'avait pas bouge.
    # ⭐ Les deux moities du remede : le TAG est accepte, et un argument inconnu
    # REFUSE au lieu de ne rien faire. Un outil qui ne regarde rien doit le dire.
    *) [ "$CIBLE" = "$script" ] || [ "$CIBLE" = "$tag" ] || continue ;;
  esac
  i=$((i+1))
  brut=""$DJ"/$tag-$script.log"
  txt=""$DJ"/$tag-$script.txt"
  # ⛔⛔ UN SHORT SE REND EN -r 480,854 : sans le drapeau la toile fait 854 de
  # LARGE sur 480 de haut (190 px par unite contre 60, facteur 3,2), le repere
  # devient une ellipse ET LE RENDU REUSSIT. Avec : 106,67 contre 106,75, egaux a
  # 0,08 %. ⚠️ Manim range alors dans 854p15, pas 480p15 : il nomme d'apres la HAUTEUR.
  RES=""
  [ "$attendu" = 6 ] && RES="-r 480,854"
  # ⭐⭐ RELIRE=1 RECOMPTE LES JOURNAUX SANS RELANCER MANIM, et ca sert deux fois :
  # pour etalonner ce script (on injecte un marqueur dans un journal de copie, on
  # verifie qu'il crie, on retire) et pour remesurer les seize sans mettre un Manim
  # en vol pendant qu'une autre session rend.
  # ⛔⛔ ET IL NE REPLIE PAS SUR ZERO SI LE JOURNAL MANQUE : il CRIE et il compte le
  # manquant. Un repli qui rattrape une mesure cache que la mesure est morte -- c'est
  # la faute qui a fait rendre « 0 BORD · 0 SERRE » a un script qui ne lisait RIEN.
  if [ "${RELIRE:-0}" = 1 ]; then
    if [ ! -f "$txt" ]; then
      printf "%-3s %-26s ⛔ JOURNAL ABSENT (%s) — RIEN n'a ete lu pour cet episode\n" \
        "$tag" "$script" "$txt"
      manquants=$((manquants+1))
      continue
    fi
    code=0
  else
    AUDIT=1 BORDS=1 python -m manim render -ql $RES --disable_caching --dry_run \
      "manim/scripts/terminale/$script.py" "$scene" \
      --media_dir "manim/scripts/terminale/media-der${MEDIA_SUFFIXE:-}" > "$brut" 2>&1
    code=$?
    tr "\r" "\n" < "$brut" > "$txt"
  fi
  compter_journal "$txt"
  ecrans=${CPT[ECRAN]}
  etat="OK"
  [ "$code" -ne 0 ] && etat="ECHEC(code $code)"
  [ "$ecrans" -ne "$attendu" ] && etat="ECHEC($ecrans ecrans, attendu $attendu)"

  # ⭐⭐ L'ETAT EST MAINTENANT TIRE DE LA TABLE, PAS D'UNE LISTE RECOPIEE A LA MAIN.
  # C'est la correction de fond du 01/12 : l'ancien etat nommait `absent`, `bords` et
  # `serre` un par un, donc il ne pouvait voir QUE ceux-la. Celui-ci parcourt
  # FAM_DEFAUT : une famille ajoutee a la table entre d'office dans l'etat.
  d_detail=""; d_total=0
  for fam in $FAM_DEFAUT; do
    [ "${CPT[$fam]}" -ne 0 ] && { d_detail="$d_detail $fam=${CPT[$fam]}"; \
      d_total=$((d_total + CPT[$fam])); }
  done
  # ⛔ Un PLACE a bout (k == n) est un defaut, meme si PLACE en general est informatif.
  [ "${CPT[PLACE_BOUT]}" -ne 0 ] && { d_detail="$d_detail PLACE-A-BOUT=${CPT[PLACE_BOUT]}"; \
    d_total=$((d_total + CPT[PLACE_BOUT])); }
  [ "$d_total" -ne 0 ] && etat="A CORRIGER($d_detail )"
  nb_defaut=$((nb_defaut + d_total))

  # ✅✅ LES DEUX GARDES « MARQUES », REMIS EN ECHEC LE 01/12/2026 AUX WAV, dans le
  # MEME GESTE que la pose de `fichier_marques` dans les 16 episodes -- c'est la
  # condition ecrite au § 9.1 point 3 de la note. Tant qu'il n'y avait aucun WAV,
  # « SANS MARQUES » etait l'etat normal des 16 et les laisser en ECHEC aurait fait
  # 16 lignes rouges sur 16 : un instrument qui crie partout ne se lit plus.
  # ⛔⛔ CE QU'ILS EXISTENT POUR ATTRAPER : un episode dont on a oublie
  # `fichier_marques` rend avec des `au_mot` ESTIMES au prorata des caracteres. Le dry
  # run ne mesure alors plus la synchronisation du tout, et SANS CE GARDE rien ne le
  # dirait -- la ligne sortirait « OK » avec ses 15 ecrans.
  # ⭐ Ils sont poses APRES « A CORRIGER » a dessein : un journal sans marques ne
  # mesure RIEN, donc le fait doit se voir en TETE de la colonne -- sans effacer le
  # reste, voir juste en dessous.
  # ⭐⭐ L'ETAT SE COMPOSE, IL NE S'ECRASE PAS. Premiere version de ce garde : il
  # posait `etat=ECHEC(...)` tout court, APRES la ligne « A CORRIGER » -- donc un
  # episode a la fois sans marques ET avec un RECOUVREMENT ne montrait plus que le
  # premier. C'est « optimiser une mesure en en cassant une autre » (lecon n° 4 de
  # la note) : le detail des familles disparaissait de la colonne sans un mot.
  if [ "${CPT[SANS_MARQUES]}" -ne 0 ]; then
    etat="SANS-MARQUES+$etat"
    nb_marques=$((nb_marques+1))
  # ⛔⛔ LA BANNIERE POSITIVE N'EXISTE QUE DANS LE SOCLE PAYSAGE : `der_ecrans.py`
  # imprime « MARQUES ... clip(s) cales », `der_ecrans_short.py` n'imprime QUE la
  # negative. L'exiger sur un short sortirait 8 faux ECHEC.
  # ⭐⭐ ET CE N'EST PAS UN ANGLE MORT POUR LES SHORTS, parce que la banniere negative
  # est imprimee par `dire()` au PREMIER ecran : un short dont les 6 ECRAN sont la et
  # qui ne porte pas « SANS MARQUES » a donc forcement charge ses marques. Le garde
  # « ecrans != attendu » ci-dessus ferme l'autre moitie (journal tronque).
  elif [ "$attendu" = 15 ] && [ "${CPT[MARQUES]}" -eq 0 ]; then
    etat="SANS-BANNIERE+$etat"
    nb_marques=$((nb_marques+1))
  fi

  l_total=0
  for fam in $FAM_A_LIRE; do l_total=$((l_total + CPT[$fam])); done
  nb_a_lire=$((nb_a_lire + l_total))

  # ⭐ GARDE N° 2, applique a CE journal.
  dehors=$(familles_inconnues "$txt")
  if [ -n "$dehors" ]; then
    etat="⛔ FAMILLE INCONNUE($dehors )"
    nb_inconnues=$((nb_inconnues+1))
  fi

  # ⭐⭐ ET LA LIGNE EST CONSTRUITE PAR UNE BOUCLE SUR LA TABLE, PAS NOMMEE A LA MAIN.
  # ⛔⛔ C'est la correction de fond, et c'est la CONTRE-EPREUVE de l'etalon qui l'a
  # trouvee : la premiere version de cette ligne nommait ses douze colonnes une par une,
  # en dur. Le commentaire promettait « ajouter une famille a la table suffit a la faire
  # compter, la lire ET la rapporter » -- et c'etait FAUX pour la troisieme : une famille
  # ajoutee a la table n'apparaissait sur aucune colonne, donc elle redevenait muette.
  # ⭐ C'est la faute du 01/12 sous une autre forme -- une liste tenue a la main a cote
  # d'une table qui, elle, sait. Ici la table decide, et seule la table.
  # ⚠️ La ligne est large, et c'est un prix assume : une colonne qu'on ne voit pas est
  # une famille qu'on ne lit pas, et c'est ce qui a coûte une journee de rapports faux.
  detail=""
  for fam in $FAM_DEFAUT $FAM_A_LIRE $FAM_INFO; do
    detail="$detail $fam ${CPT[$fam]}"
    # ⭐ PLACE ne se lit pas sans son « a bout » : k == n dit que le placeur n'avait
    # plus AUCUNE option, « 2/6 » qu'il en restait quatre.
    [ "$fam" = PLACE ] && detail="$detail(bout ${CPT[PLACE_BOUT]})"
  done
  printf "%-3s %-24s %-32s ecr %2s/%-2s │%s\n" \
    "$tag" "$script" "$etat" "$ecrans" "$attendu" "$detail"
done
# ⛔⛔ LE GARDE QUI MANQUAIT : zero episode rendu, et pourtant un recapitulatif.
# ⭐ Il porte sur `i`, le compte d'episodes REELLEMENT traverses -- la regle de
# manim/REGLES.md : un instrument dit COMBIEN il a regarde avant de dire ce qu'il a vu.
if [ "$i" -eq 0 ]; then
  echo "⛔ ARGUMENT INCONNU : « ${CIBLE} » ne designe aucun episode. RIEN n'a ete rendu."
  echo "   attendus : (vide) = les 16 · paysages · shorts · un tag (e1..e8, s1..s8)"
  echo "   ou un nom de script (der_formules, der_defi_short, ...)."
  echo "⛔ Le recapitulatif n'est PAS imprime : il aurait montre de vieux journaux."
  exit 2
fi
# =====================================================================================
# ⭐⭐⭐ LE RECAPITULATIF DIT COMBIEN DE FAMILLES IL A LUES, ET C'EST LE POINT DE TOUT
# CE FICHIER. Sans ce compte, « 0 defaut » est une phrase sans portee : elle peut
# vouloir dire « rien ne cloche » comme « je n'ai regarde que cinq choses sur douze ».
# Le 01/12 elle voulait dire la seconde, pendant une journee entiere.
# =====================================================================================
echo "--- $i episode(s) rendu(s)$([ "${RELIRE:-0}" = 1 ] && echo " [RELU, sans relancer Manim]") ---"
n_fam=$(printf '%s\n' $FAM_TOUTES | grep -c .)
n_def=$(printf '%s\n' $FAM_DEFAUT | grep -c .)
n_lire=$(printf '%s\n' $FAM_A_LIRE | grep -c .)
echo "--- LES FAMILLES LUES : $n_fam sur $n_fam declarees ---"
echo "    $n_def defaut franc : $FAM_DEFAUT"
echo "    $n_lire a lire       : $FAM_A_LIRE"
echo "    1 informative   : $FAM_INFO"
echo "    3 structurelles : $FAM_STRUCT"
echo "    + « SANS MARQUES », compte NON ancre (sa ligne commence par ⚠️)"
echo "    ⚠️ SERRE a ete RETIREE : aucun socle de cette serie ne l'emet, donc son zero"
echo "       acquittait sans rien regarder. Si un socle l'apprend, --familles criera."
[ "$manquants" -ne 0 ] && echo "⛔⛔ $manquants JOURNAL(AUX) ABSENT(S) : le compte ci-dessous ne porte PAS dessus."
echo "    ⭐ total sur les $i episode(s) : $nb_defaut defaut(s) franc(s) · $nb_a_lire ligne(s) a lire"
# ⛔⛔ LE COMPTE DOIT ETRE DIT, PAS SEULEMENT L'ETAT DE LA LIGNE. Un garde qui
# n'alimente aucun compteur laisse le recapitulatif annoncer « 0 defaut » pendant
# qu'une ligne est rouge -- c'est la faute du 01/12 sous sa forme la plus pure.
if [ "$nb_marques" -ne 0 ]; then
  echo "⛔⛔ $nb_marques episode(s) sur $i SANS MARQUES CHARGEES : leurs au_mot sont ESTIMES,"
  echo "   ce dry run ne mesure PAS leur synchronisation. Poser `fichier_marques`."
else
  echo "    ⭐ marques chargees : $i episode(s) sur $i (0 « SANS MARQUES », et la banniere"
  echo "      positive presente sur les 8 paysages)"
fi
[ "$nb_inconnues" -ne 0 ] && echo "⛔⛔ $nb_inconnues episode(s) portent une FAMILLE INCONNUE — voir les lignes ci-dessus."
echo
controle_familles
echo
echo "--- les RETARD, un par un (c'est ce qu'on vient mesurer) ---"
grep -h "^RETARD " "$DJ"/*.txt | sort | uniq -c | sort -rn | head -30
# ⛔⛔ CE BLOC NE LISAIT QUE TROIS FAMILLES, et c'est la ou les deux RECOUVREMENT de E2
# se sont cachees : elles etaient dans les journaux, personne ne les grepait.
echo "--- les DEFAUTS FRANCS, un par un (doivent etre vides) ---"
grep -nhE "^(AUDIT-ABSENT|BORD |SERRE |RECOUVREMENT|HORS-CADRE|AMBIGU |BAS )" \
  "$DJ"/*.txt | sort | uniq -c | head -30
echo "--- les A LIRE : HORS-FENETRE et les PLACE (⭐ lire k ET n : k/k = a bout) ---"
grep -hE "^(HORS-FENETRE|PLACE )" "$DJ"/*.txt | sort | uniq -c | head -30
