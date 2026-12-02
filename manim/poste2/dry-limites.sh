#!/bin/bash
# Le dry run des 12 episodes de la serie « LIMITES DE FONCTIONS », terminale spe.
#
# =====================================================================================
# ⛔⛔ DE QUOI CET OUTIL EST RECOPIE, ET POURQUOI IL N'EST PAS PARTAGE
# Recopie de `manim/poste2/dry-derivation.sh`, qui sert les SEIZE episodes de la serie
# « derivation et variations » RENDUS EN HD LE 01/12/2026. La convention de terminale
# est de recopier, jamais de modifier l'outil d'une serie deja servie : un outil est
# lu a chaque mesure, et le changer changerait la lecture d'un etat deja rapporte.
# ⭐ Ce qui a change par rapport a lui : la table des 12 couples (6 paysages de 15
# ecrans, 6 shorts de 6), le `--media_dir` (media-lim), les tags e1..e6 / s1..s6, les
# sources de `SOURCES_FAMILLES` (lim_*), la famille FORMES, le garde MARQUES
# DESARME (voir plus bas) et les deux greps finaux, qui sont maintenant construits
# SUR LA TABLE au lieu d'etre recopies a la main.
# =====================================================================================
#
#   bash manim/poste2/dry-limites.sh                 # les douze
#   bash manim/poste2/dry-limites.sh paysages        # les 6 paysages
#   bash manim/poste2/dry-limites.sh shorts          # les 6 shorts
#   bash manim/poste2/dry-limites.sh e4              # un seul, par son TAG
#   bash manim/poste2/dry-limites.sh lim_point       # un seul, par son SCRIPT
#   bash manim/poste2/dry-limites.sh --familles      # les familles emises vs la table
#   RELIRE=1 bash manim/poste2/dry-limites.sh        # recompter sans relancer Manim
#
# ⛔⛔ PYTHONIOENCODING=utf-8 : sans lui, Manim ecrit de l'Unicode sur une console
# Windows en cp1252 et le rendu meurt en UnicodeEncodeError, EN SILENCE UTILE.
#
# ⛔⛔ LES COMPTEURS SONT ANCRES EN DEBUT DE LIGNE, et c'est une correction PAYEE DEUX
# FOIS par les series voisines. Les signalements du socle tombent au milieu des barres
# de progression de Manim, qui se terminent par un retour chariot : on eclate donc les
# retours chariot en sauts de ligne avant de compter. Et sans ancre, `BORD ` tombe sur
# « D'ABORD LE DOMAINE » (serie du logarithme) et sur « g∘f : f agit D'ABORD » (E3 de
# la derivation) -- deux faux positifs mesures.
#
# ⭐⭐ LE COMPTE D'ECRANS EST UN CONTROLE A PART ENTIERE : 15 pour un paysage, 6 pour un
# short. Un `au_mot` introuvable arrete la scene en silence pour un controleur statique.
# ⭐ Et le compte de la SERIE est 126 : 6 x 15 = 90 + 6 x 6 = 36. ⛔ Pas 72.
export PYTHONIOENCODING=utf-8
# ⛔⛔ DEUX MANIM A LA FOIS DANS LE MEME --media_dir CORROMPENT LE CACHE TEXTE->SVG,
# et c'est mesure (§ 20.5 de REPRISE-logarithme-terminale.md) : ParseError « no element
# found » dans Text(), l'episode sort a 5 ecrans sur 15 -- un ECHEC FRANC qu'on peut
# prendre pour un defaut du code. C'est vrai ENTRE series (media_dir differents) et
# ⛔ FAUX A L'INTERIEUR d'une serie : un seul Manim a la fois par media_dir.
# ⭐ Si deux sessions ecrivent cette serie en parallele, chacune pose son suffixe :
#     MEDIA_SUFFIXE=-a bash manim/poste2/dry-limites.sh e4
# ⛔ Le palliatif ne vaut QUE pendant l'ecriture, jamais pour les planches ni les HD.
# ⚠️ Les JOURNAUX, eux, restent partages (dry-limites/<tag>-<script>.txt) : un nom par
# episode, donc aucun conflit -- et c'est ce que lit le temps de lecture.
cd "$(dirname "$0")/../.." || exit 1
set -u
CIBLE="${1:-}"
# ⭐ LE DOSSIER DES JOURNAUX EST ADRESSABLE, et c'est ce qui rend ce script
# ETALONNABLE : son etalon pose JOURNAUX sur un dossier jetable, y injecte un marqueur
# de chaque famille, verifie que la garde CRIE, puis jette le dossier. ⛔ Les vrais
# journaux ne sont jamais salis -- d'autres sessions ecrivent dedans en meme temps.
DJ="${JOURNAUX:-manim/poste2/dry-limites}"
mkdir -p "$DJ"

# ⛔⛔⛔ CHAQUE DRY RUN A SON PROPRE --media_dir, ET C'EST UNE CORRECTION PAYEE
# (02/12/2026). Avant, il rendait dans `media-lim`, le MEME dossier que
# `planches-limites.sh`. Lance pendant un rendu de planches, il a corrompu le cache
# texte->SVG : `ParseError: no element found`, et `e6` est sorti a **5 ecrans sur 15**.
# ⭐⭐ Et le pire n'est pas l'echec, c'est ce qu'il fait a un TOTAL : la somme des
# douze journaux est passee de 53 a 44 alarmes. **Un plantage ressemble exactement a
# une correction** quand on ne lit que la somme. Le garde-fou est la porte de
# completude de `fraicheur-journaux-limites.py`, qui refuse un journal mort.
# ⭐ Le remede n'est PAS un verrou : un verrou SERIALISERAIT deux rendus qui n'ont
# aucune raison de s'attendre. Un dossier par rendu les rend simplement incapables de
# se corrompre, et ils tournent ensemble.
# ⛔ Le verrou `%TEMP%/eleveai-rendu-hd.lock` reste ce qu'il est, pour les HD : ce
# n'est pas le meme probleme, et on n'y touche pas.
# ⚠️ Un dry run ne produit aucun MP4 (`--dry_run`) et passe deja `--disable_caching` :
# ce dossier ne coute presque rien.
# ⛔⛔ ET IL N'EST PAS EFFACE A LA SORTIE, A DESSEIN. Un `rm -rf` sur une variable qui
# pourrait etre vide est refuse par la garde de securite -- et elle a raison. Mais
# surtout : le dossier d'un rendu est une PIECE A CONVICTION. L'effacer sur `trap
# EXIT` l'effacerait aussi quand le script est interrompu, c'est-a-dire exactement
# quand on a besoin de regarder ce qui s'est passe. Le menage appartient au systeme.
MEDIA_DRY="${MEDIA_DRY:-${TEMP:-/tmp}/eleveai-dry-limites-$$${MEDIA_SUFFIXE:-}}"
mkdir -p "$MEDIA_DRY" 2>/dev/null

# =====================================================================================
# ⛔⛔ LE GARDE « MARQUES » EST DESARME, ET CE N'EST PAS UN OUBLI
#
# Au 01/12/2026, cette serie n'a AUCUN WAV : `fichier_marques = None` dans les deux
# socles, donc les douze journaux porteront « ⚠️ SANS MARQUES » et tous les `au_mot`
# seront ESTIMES au prorata des caracteres. Laisser le garde arme sortirait DOUZE
# lignes rouges sur douze -- et un instrument qui crie partout ne se lit plus (c'est
# la raison ecrite dans dry-derivation.sh, qui a vecu le meme etat).
#
# ⛔⛔ MAIS UN GARDE DESARME NE DOIT PAS RENDRE UN ZERO QUI RESSEMBLE A UNE BONNE
# NOUVELLE. C'est la regle n° 2 du § 7 de la note : un garde conditionne a une donnee
# absente est MUET PAR CONSTRUCTION, et son zero ne vaut rien. Le recapitulatif le dit
# donc en toutes lettres, avec son denominateur : « synchronisation NON MESUREE sur
# n episode(s) sur n ».
#
# ⭐ CE QUI LE REARME, ET QUAND : passer MARQUES_EXIGEES=1 **dans le meme geste** que
# la pose de `fichier_marques` dans les douze episodes, c'est-a-dire le jour ou les
# douze WAV et leurs marques existent. ⛔ Pas avant, pas apres : avant il crie pour
# rien, apres il se taira sur un episode dont on a oublie `fichier_marques` -- et ce
# serait un rendu dont la synchronisation n'est plus mesuree du tout, avec une ligne
# « OK » et ses 15 ecrans.
# ⚠️ Il se passe aussi en variable d'environnement, pour l'etalon :
#     MARQUES_EXIGEES=1 RELIRE=1 bash manim/poste2/dry-limites.sh
# =====================================================================================
MARQUES_EXIGEES="${MARQUES_EXIGEES:-0}"

# =====================================================================================
# ⛔⛔⛔ LA TABLE DES FAMILLES DE MARQUEURS — ET POURQUOI ELLE EXISTE
#
# Le 01/12, l'outil dont celui-ci est recopie comptait CINQ familles alors que son
# socle et ses episodes en emettaient DOUZE. Les sept autres n'etaient ni comptees, ni
# lues, ni rapportees -- et elles etaient dans les journaux depuis 06:51. Toute la
# journee l'etat de la serie a ete annonce « 0 defaut » sur la foi de ce tableau
# borgne, et la faute a traverse tous les rapports. E2 portait sept marqueurs non lus,
# dont DEUX RECOUVREMENT -- la famille que la note declarait « surveillee par
# personne ». Elle l'etait. C'est le tableau qui ne l'ecoutait pas.
#
# ⭐⭐ D'OU LES TROIS GARDE-FOUS, ET AUCUN DES TROIS N'EST DECORATIF :
#   1. LE COMPTE DE FAMILLES LUES EST IMPRIME. Un instrument qui ne dit pas combien il
#      a regarde rend un zero qui ne vaut rien.
#   2. UNE FAMILLE INCONNUE DANS UN JOURNAL FAIT CRIER. Tout marqueur ancre en
#      majuscules non declare ici est signale -- ce qui empeche le trou de se
#      recreuser le jour ou le socle apprend un mot neuf.
#   3. UNE FAMILLE EMISE PAR LE CODE ET NON DECLAREE ICI FAIT CRIER (`--familles`).
#      Le garde n° 2 ne voit une famille que le jour ou elle se declenche ; celui-ci
#      la voit des qu'elle est ECRITE. C'est le seul des trois qui aurait attrape la
#      faute du 01/12 AVANT qu'elle coute quelque chose.
#
# ⛔⛔ ET « SERRE » N'EST PAS DECLAREE ICI, sur decision prise le 01/12 sur la serie
# voisine : aucun socle de terminale de cette famille ne l'emet (ses seuls `print`
# sont dans `manim/poste2/trigo_ecrans.py` et dans un fichier de 5e). Declaree, son
# zero apparaissait dans tous les rapports comme un acquittement sans avoir jamais
# rien regarde. ⭐ Un faux temoin coute PLUS cher qu'un temoin absent : une famille
# manquante se trouve en relisant le socle, un zero rassurant ne se cherche pas.
# ⭐⭐ Et l'omettre ne cree aucun angle mort, parce que le garde n° 3 prend le relais :
# si un socle de cette serie apprend un jour a dire SERRE, `--familles` criera
# « FAMILLE EMISE ET NON DECLAREE ».
# =====================================================================================
#
# Les DEFAUTS FRANCS — chacune de ces lignes est un defaut a corriger :
#   BORD         — un objet inscrit sort de la marge utile
#   AUDIT-ABSENT — un nombre a l'ecran que la voix ne dit JAMAIS
#   RECOUVREMENT — aucune place libre : le texte est pose PAR-DESSUS un autre objet
#   HORS-CADRE   — un dessin sort du cadre (`g_fleche_infini`, `tab_limites`)
#   AMBIGU       — un extrait present deux fois : `find` vise la 1re, l'objet avance
#   BAS          — le bloc descend sous −2,15 : il mordra Ti-Margo
#   ⭐ EFFACEMENT-VIDE — NEUVE DANS CETTE SERIE, et elle ne ressemble a aucune
#     autre : les six ci-dessus disent « un objet est au mauvais endroit », celle-ci
#     dit « UN GESTE N'A RIEN FAIT ». `g_effacer(G)` a rendu une liste VIDE alors
#     que le repere portait des objets inscrits — donc `self.play(*[])` n'a rien
#     efface, et l'ecran suivant herite de tout. ⛔ Cause mesuree le 01/12 : un
#     episode qui fait `self.add(G)` au lieu de `self.add(G.ax, G.etiq, G.cf)`.
#     ⭐⭐ Un garde qui ne regarde rien doit se TAIRE ; un geste qui ne fait rien
#     doit CRIER. C'est la seule famille de cette table qui porte la seconde regle.
# ⚠️ BAS vit dans `EcransLim.sous()`. Un bloc qui ne passe pas par `sous()` — TOUS
# ceux des shorts — n'est jamais mesure, et BAS rend 0 pour eux. Son zero sur un short
# ne vaut donc rien, et c'est ecrit ici pour qu'on ne le lise pas comme un quitus.
# ⛔⛔ COULOIR-VIDE (02/12/2026) : la bande d'un couloir commence AVANT que la courbe
#   n'y entre. DEFAUT FRANC, et paye par deux fautes de mathematiques que les 17
#   autres familles rendaient a zero -- HORS-FENETRE regarde si la BANDE sort du
#   cadre, jamais si la COURBE est dedans.
FAM_DEFAUT="BORD AUDIT-ABSENT RECOUVREMENT HORS-CADRE AMBIGU BAS EFFACEMENT-VIDE COULOIR-VIDE"
# Les A LIRE — pas un defaut en soi, mais aucune ne se lit sans son contexte :
#   HORS-FENETRE — une courbe, un marcheur, un couloir ou un mur sort du cadre.
#                  ⚠️ `print` et non exception : sortir est PARFOIS VOULU (on prefere
#                  sortir que comprimer l'echelle), donc ca se lit, ca ne se corrige
#                  pas d'office. ⛔ Sauf pour `g_mur` : un mur hors fenetre est un mur
#                  INVISIBLE, donc celui-la est toujours un defaut.
#   RETARD       — un repere qui regarde EN ARRIERE dans la voix. ⭐ C'est AUSSI le
#                  signal d'une marque PERDUE a la conversion. ⚠️ MUET sans marques.
#   PLACE        — l'etiquette est passee a l'essai n° k sur n. ⛔⛔ LIRE UN PLACE
#                  C'EST LIRE k ET n : « 4/4 » veut dire que le placeur etait A BOUT
#                  (defaut), « 2/4 » non (informatif). D'ou le compteur BOUT separe.
#   AUDIT-AVANCE — un nombre AFFICHE avant que la voix le dise. Cible 0 sur un ecran
#                  d'EXPOSITION ; sur un ecran de QUESTION c'est VOULU. ⚠️ MUET sans
#                  marques.
# ⭐⭐ RAPETISSE (01/12/2026) : un texte mis a l'echelle au lieu d'etre replie, par
#   t(larg=), col() ou sous(). A LIRE et non defaut franc -- rapetisser un peu est
#   parfois voulu. Ce qui est un defaut, c'est le CONTRASTE entre deux blocs voisins,
#   donc la ligne imprime le FACTEUR et pas un verdict. Deux defauts trouves a l'oeil
#   avant que cette famille existe : e6 07b (2,12x) et e4 04b (1,46x).
FAM_A_LIRE="HORS-FENETRE RETARD PLACE AUDIT-AVANCE RAPETISSE"
# L'INFORMATIVE : AUDIT-TARD, un nombre ecrit apres son dernier dit. Pas un defaut.
FAM_INFO="AUDIT-TARD"
# Les STRUCTURELLES : elles comptent ce que la scene a PRODUIT, pas ce qui cloche.
#   ECRAN / QUESTION / MARQUES — comme chez la serie voisine ;
#   ⭐ FORMES — NEUVE DANS CETTE SERIE. `tab_limites` imprime, a chaque table posee,
#     combien de cases sont en ROUGE sur combien de cases lues. ⛔ C'est un compte, pas
#     un defaut : il est la pour etre CONFRONTE a ce que le manifeste voulait. « 4 sur
#     16 » est juste si l'ecran voulait les quatre formes indeterminees, et faux s'il
#     en voulait trois. Aucun instrument ne peut trancher ca -- seul l'oeil sur
#     l'ecran, avec le manifeste a cote.
FAM_STRUCT="ECRAN QUESTION MARQUES FORMES"
FAM_TOUTES="$FAM_DEFAUT $FAM_A_LIRE $FAM_INFO $FAM_STRUCT"
# ⚠️ « SANS MARQUES » est HORS de cette table et le reste : sa ligne commence par le
# pictogramme ⚠️, donc elle n'est pas ancrable comme les autres. Ancre, ce garde ne se
# declencherait JAMAIS -- un zero qui ne regarde rien. Il est compte a part, non ancre.

# ⭐ GARDE N° 3 : les familles que le CODE emet, confrontees a la table ci-dessus.
# ⛔ Et il DIT combien de fichiers il a lus : sans ce denominateur, son zero ne vaut
#    pas plus que celui qu'il remplace.
# ⚠️ Les deux socles de CETTE serie, plus les quatre modules dont ils heritent (qui
# sont partages avec les autres series : on les LIT, on n'y touche pas).
SOURCES_FAMILLES="manim/scripts/terminale/lim_ecrans.py
manim/scripts/terminale/lim_ecrans_short.py
manim/canvas_proportion.py
manim/scripts/terminale/proba_bin_defi.py
manim/scripts/stmg/stats_lycee_h2_commun.py
manim/scripts/seconde/signes_expression_2de.py"
controle_familles() {
  local lus=0 f inconnues="" fam
  local emises=""
  # ⚠️ `lim_*.py` ramasse les douze episodes QUAND ILS EXISTERONT. Aujourd'hui il ne
  # ramasse que les deux socles (deja dans SOURCES_FAMILLES, donc comptes une fois
  # chacun grace au `[ -f ]` + dedoublonnage de la liste ci-dessous).
  for f in $(printf '%s\n' $SOURCES_FAMILLES manim/scripts/terminale/lim_*.py \
               | sort -u); do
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
  local n_table; n_table=$(printf '%s\n' $FAM_TOUTES | grep -c .)
  echo "--- les familles que le CODE emet, confrontees a la table de ce script ---"
  echo "    $lus fichier(s) de source lu(s) · $n_emises famille(s) trouvee(s) dans leurs print"
  echo "    (la table de ce script en declare $n_table)"
  echo "    emises : $(printf '%s' "$emises" | tr '\n' ' ')"
  if [ -n "$inconnues" ]; then
    echo "⛔⛔ FAMILLE EMISE ET NON DECLAREE :$inconnues"
    echo "   ⛔ Ajoute-la a FAM_DEFAUT / FAM_A_LIRE / FAM_INFO / FAM_STRUCT de ce"
    echo "      script AVANT de croire un seul de ses zeros. C'est la faute du 01/12."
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

# ⛔⛔ LE COMPTAGE, EN UN SEUL ENDROIT. Il etait inline chez l'ancetre, recopie famille
# par famille, et c'est comme ca qu'on en oublie sept. Une seule boucle sur la table :
# ajouter une famille a la table suffit a la faire compter, la lire ET la rapporter.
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
# ⛔⛔ DEUX COMPTEURS, ET PAS UN : `i` compte les episodes SELECTIONNES par l'argument,
# `lus` ceux dont un journal a REELLEMENT ete compte. Les confondre ferait dire
# « 12 episodes traverses » un jour ou les douze scripts n'existent pas encore -- et
# tous les zeros qui suivent porteraient alors sur rien, en ayant l'air de porter sur
# douze. C'est la regle n° 1 du § 7 : un instrument dit COMBIEN il a regarde.
lus=0
# =====================================================================================
# ⭐⭐⭐ LA TABLE DES DOUZE — script : scene : ecrans attendus : tag
# ⛔ C'EST LA REFERENCE DE LA SERIE. Les filles d'ecriture s'y conforment : un nom de
# scene qui ne correspond pas la fait sortir en ECHEC, et un `--media_dir` partage
# avec une autre serie corrompt le cache.
# =====================================================================================
for couple in "lim_reference:LimReference:15:e1" \
              "lim_operations:LimOperations:15:e2" \
              "lim_infini:LimInfini:15:e3" \
              "lim_point:LimPoint:15:e4" \
              "lim_asymptote:LimAsymptote:15:e5" \
              "lim_defi:LimDefi:15:e6" \
              "lim_reference_short:LimReferenceShort:6:s1" \
              "lim_operations_short:LimOperationsShort:6:s2" \
              "lim_infini_short:LimInfiniShort:6:s3" \
              "lim_point_short:LimPointShort:6:s4" \
              "lim_asymptote_short:LimAsymptoteShort:6:s5" \
              "lim_defi_short:LimDefiShort:6:s6"; do
  script="${couple%%:*}"; reste="${couple#*:}"
  scene="${reste%%:*}"; reste="${reste#*:}"
  attendu="${reste%%:*}"; tag="${reste##*:}"
  case "$CIBLE" in
    "") ;;
    paysages) [ "$attendu" = 15 ] || continue ;;
    shorts)   [ "$attendu" = 6 ]  || continue ;;
    # ⛔⛔ CETTE BRANCHE A MENTI LE 30/11 CHEZ LA SERIE VOISINE, ET EN SILENCE. Elle ne
    # comparait qu'au NOM DE SCRIPT. Un `bash dry-....sh e4` -- le tag, qui est la
    # facon dont la note et les planches nomment les episodes -- ne correspondait a
    # rien, la boucle ne tournait pas une seule fois, et les greps de la fin
    # imprimaient quand meme le recapitulatif des VIEUX journaux. On lisait donc des
    # RETARD et des AUDIT, on les croyait frais, et le fichier n'avait pas bouge.
    # ⭐ Les deux moities du remede : le TAG est accepte, et un argument inconnu
    # REFUSE au lieu de ne rien faire. Un outil qui ne regarde rien doit le dire.
    *) [ "$CIBLE" = "$script" ] || [ "$CIBLE" = "$tag" ] || continue ;;
  esac
  i=$((i+1))
  brut=""$DJ"/$tag-$script.log"
  txt=""$DJ"/$tag-$script.txt"
  # ⛔⛔ UN SHORT SE REND EN -r 480,854 : sans le drapeau la toile fait 854 de LARGE sur
  # 480 de haut (190 px par unite contre 60, facteur 3,2), le repere devient une
  # ellipse ET LE RENDU REUSSIT. Avec : 106,67 contre 106,75, egaux a 0,08 %.
  # ⚠️ Manim range alors dans 854p15, pas 480p15 : il nomme d'apres la HAUTEUR.
  RES=""
  [ "$attendu" = 6 ] && RES="-r 480,854"
  # ⭐⭐ RELIRE=1 RECOMPTE LES JOURNAUX SANS RELANCER MANIM, et ca sert deux fois : pour
  # etalonner ce script, et pour remesurer les douze sans mettre un Manim en vol
  # pendant qu'une autre session rend.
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
    # ⛔⛔ ET LE SCRIPT DE L'EPISODE PEUT NE PAS EXISTER : au 01/12 il n'y en a AUCUN.
    # Manim sortirait alors un code non nul et un journal d'erreur, qu'on lirait comme
    # un ECHEC de rendu. ⭐ On distingue : « pas encore ecrit » n'est pas « casse ».
    if [ ! -f "manim/scripts/terminale/$script.py" ]; then
      printf "%-3s %-26s ⏳ PAS ENCORE ECRIT (%s)\n" \
        "$tag" "$script" "manim/scripts/terminale/$script.py"
      manquants=$((manquants+1))
      continue
    fi
    AUDIT=1 BORDS=1 python -m manim render -ql $RES --disable_caching --dry_run \
      "manim/scripts/terminale/$script.py" "$scene" \
      --media_dir "$MEDIA_DRY" > "$brut" 2>&1
    code=$?
    tr "\r" "\n" < "$brut" > "$txt"
  fi
  compter_journal "$txt"
  lus=$((lus+1))
  ecrans=${CPT[ECRAN]}
  etat="OK"
  [ "$code" -ne 0 ] && etat="ECHEC(code $code)"
  [ "$ecrans" -ne "$attendu" ] && etat="ECHEC($ecrans ecrans, attendu $attendu)"

  # ⭐⭐ L'ETAT EST TIRE DE LA TABLE, PAS D'UNE LISTE RECOPIEE A LA MAIN. C'est la
  # correction de fond du 01/12 : l'ancien etat nommait `absent`, `bords` et `serre`
  # un par un, donc il ne pouvait voir QUE ceux-la.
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

  # ⭐⭐ L'ETAT SE COMPOSE, IL NE S'ECRASE PAS. La premiere version de ce garde chez la
  # serie voisine posait `etat=ECHEC(...)` tout court APRES la ligne « A CORRIGER »,
  # donc un episode a la fois sans marques ET avec un RECOUVREMENT ne montrait plus que
  # le premier : « optimiser une mesure en en cassant une autre ».
  # ⛔⛔ ET IL EST SOUS CONDITION DE `MARQUES_EXIGEES` — voir le bloc en tete. Desarme,
  # il ne pose RIEN sur la ligne, et le recapitulatif dit la non-mesure avec son
  # denominateur. On compte quand meme les episodes concernes : c'est ce compte qui
  # permet de dire « sur combien ».
  if [ "${CPT[SANS_MARQUES]}" -ne 0 ]; then
    [ "$MARQUES_EXIGEES" = 1 ] && etat="SANS-MARQUES+$etat"
    nb_marques=$((nb_marques+1))
  # ⛔⛔ LA BANNIERE POSITIVE N'EXISTE QUE DANS LE SOCLE PAYSAGE : `lim_ecrans.py`
  # imprime « MARQUES ... clip(s) cales », `lim_ecrans_short.py` n'imprime QUE la
  # negative. L'exiger sur un short sortirait 6 faux ECHEC.
  # ⭐⭐ ET CE N'EST PAS UN ANGLE MORT POUR LES SHORTS, parce que la banniere negative
  # est imprimee par `dire()` au PREMIER ecran : un short dont les 6 ECRAN sont la et
  # qui ne porte pas « SANS MARQUES » a donc forcement charge ses marques.
  elif [ "$attendu" = 15 ] && [ "${CPT[MARQUES]}" -eq 0 ]; then
    [ "$MARQUES_EXIGEES" = 1 ] && etat="SANS-BANNIERE+$etat"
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

  # ⭐⭐ LA LIGNE EST CONSTRUITE PAR UNE BOUCLE SUR LA TABLE, PAS NOMMEE A LA MAIN.
  # ⛔⛔ C'est la CONTRE-EPREUVE de l'etalon qui l'a trouvee chez la serie voisine : la
  # premiere version nommait ses douze colonnes une par une, en dur. Le commentaire
  # promettait « ajouter une famille a la table suffit a la faire compter, la lire ET
  # la rapporter » -- et c'etait FAUX pour la troisieme. Ici la table decide, et seule
  # la table. ⚠️ La ligne est large, et c'est un prix assume.
  detail=""
  for fam in $FAM_DEFAUT $FAM_A_LIRE $FAM_INFO $FAM_STRUCT; do
    case "$fam" in ECRAN|MARQUES) continue ;; esac
    detail="$detail $fam ${CPT[$fam]}"
    # ⭐ PLACE ne se lit pas sans son « a bout » : k == n dit que le placeur n'avait
    # plus AUCUNE option, « 2/4 » qu'il en restait deux.
    [ "$fam" = PLACE ] && detail="$detail(bout ${CPT[PLACE_BOUT]})"
  done
  printf "%-3s %-24s %-32s ecr %2s/%-2s │%s\n" \
    "$tag" "$script" "$etat" "$ecrans" "$attendu" "$detail"
done
# ⛔⛔ LE GARDE QUI MANQUAIT CHEZ L'ANCETRE : zero episode rendu, et pourtant un
# recapitulatif. ⭐ Il porte sur `i`, le compte d'episodes REELLEMENT traverses -- la
# regle de manim/REGLES.md : un instrument dit COMBIEN il a regarde avant de dire ce
# qu'il a vu.
if [ "$i" -eq 0 ]; then
  echo "⛔ ARGUMENT INCONNU : « ${CIBLE} » ne designe aucun episode. RIEN n'a ete rendu."
  echo "   attendus : (vide) = les 12 · paysages · shorts · un tag (e1..e6, s1..s6)"
  echo "   ou un nom de script (lim_reference, lim_defi_short, ...)."
  echo "⛔ Le recapitulatif n'est PAS imprime : il aurait montre de vieux journaux."
  exit 2
fi
# =====================================================================================
# ⭐⭐⭐ LE RECAPITULATIF DIT COMBIEN DE FAMILLES IL A LUES, ET C'EST LE POINT DE TOUT
# CE FICHIER. Sans ce compte, « 0 defaut » est une phrase sans portee : elle peut
# vouloir dire « rien ne cloche » comme « je n'ai regarde que cinq choses sur douze ».
# Le 01/12 elle voulait dire la seconde, pendant une journee entiere.
# =====================================================================================
echo "--- $lus journal(aux) LU(S) sur $i episode(s) selectionne(s), sur 12 declares$([ "${RELIRE:-0}" = 1 ] && echo " [RELU, sans relancer Manim]") ---"
if [ "$lus" -eq 0 ]; then
  echo "⛔⛔ AUCUN JOURNAL LU : tous les comptes ci-dessous valent 0 sur 0, et ce zero"
  echo "   ne temoigne de RIEN. C'est l'etat NORMAL avant le premier episode ecrit."
fi
n_fam=$(printf '%s\n' $FAM_TOUTES | grep -c .)
n_def=$(printf '%s\n' $FAM_DEFAUT | grep -c .)
n_lire=$(printf '%s\n' $FAM_A_LIRE | grep -c .)
n_info=$(printf '%s\n' $FAM_INFO | grep -c .)
n_struct=$(printf '%s\n' $FAM_STRUCT | grep -c .)
echo "--- LES FAMILLES LUES : $n_fam sur $n_fam declarees ---"
echo "    $n_def defaut franc : $FAM_DEFAUT"
echo "    $n_lire a lire       : $FAM_A_LIRE"
echo "    $n_info informative  : $FAM_INFO"
echo "    $n_struct structurelles : $FAM_STRUCT"
echo "    + « SANS MARQUES », compte NON ancre (sa ligne commence par ⚠️)"
echo "    ⚠️ SERRE n'est PAS declaree : aucun socle de cette serie ne l'emet, donc son"
echo "       zero acquitterait sans rien regarder. Si un socle l'apprend, --familles crie."
[ "$manquants" -ne 0 ] && echo "⛔⛔ $manquants episode(s) sur 12 ABSENT(S) ou PAS ENCORE ECRIT(S) : le compte ci-dessous ne porte PAS dessus."
echo "    ⭐ total sur les $lus journal(aux) lu(s) : $nb_defaut defaut(s) franc(s) · $nb_a_lire ligne(s) a lire"
# ⛔⛔ LE COMPTE DOIT ETRE DIT, PAS SEULEMENT L'ETAT DE LA LIGNE.
if [ "$MARQUES_EXIGEES" != 1 ]; then
  echo "⚠️⚠️ GARDE « MARQUES » DESARME (MARQUES_EXIGEES=0) : la SYNCHRONISATION N'EST PAS"
  echo "   MESUREE sur $nb_marques episode(s) sur $lus journal(aux) lu(s). Leurs au_mot sont ESTIMES"
  echo "   au prorata des caracteres, donc les zeros de RETARD, AUDIT-AVANCE, AUDIT-TARD"
  echo "   et AUDIT-ABSENT ne valent RIEN -- ils sont MUETS PAR CONSTRUCTION sans marques."
  echo "   ⭐ Rearmer avec MARQUES_EXIGEES=1, dans le MEME geste que la pose de"
  # ⛔⛔ GUILLEMETS SIMPLES : des backticks dans un `echo "..."` sont une
  # SUBSTITUTION DE COMMANDE. Mesure du 01/12 sur ce fichier meme :
  #   dry-limites.sh: line 441: fichier_marques: command not found
  # Le message sortait quand meme, ampute de son mot le plus important, et
  # seule la ligne d'erreur de bash le disait. ⚠️ Le meme defaut dort dans
  # `dry-derivation.sh` (ligne 398) : HORS DE MON PERIMETRE, signale.
  echo '      `fichier_marques` dans les douze episodes.'
elif [ "$nb_marques" -ne 0 ]; then
  echo "⛔⛔ $nb_marques episode(s) sur $lus SANS MARQUES CHARGEES : leurs au_mot sont ESTIMES,"
  echo '   ce dry run ne mesure PAS leur synchronisation. Poser `fichier_marques`.'
else
  echo "    ⭐ marques chargees : $lus episode(s) sur $lus (0 « SANS MARQUES », et la banniere"
  echo "      positive presente sur les paysages)"
fi
[ "$nb_inconnues" -ne 0 ] && echo "⛔⛔ $nb_inconnues journal(aux) portent une FAMILLE INCONNUE — voir les lignes ci-dessus."
echo
controle_familles
echo
# ⛔⛔ ET CES TROIS GREPS SONT CONSTRUITS SUR LA TABLE, PAS RECOPIES A LA MAIN.
# Chez la serie voisine ils nommaient leurs familles en dur, et le dernier portait
# encore « SERRE » apres son retrait de la table -- une liste tenue a la main a cote
# d'un registre qui, lui, sait. C'est la faute du 01/12, une derniere fois, au dernier
# endroit ou elle restait.
motif() { printf '^(%s) ' "$(printf '%s' "$*" | tr ' ' '|')"; }
echo "--- les RETARD, un par un (⚠️ muets sans marques) ---"
grep -hE "$(motif RETARD)" "$DJ"/*.txt 2>/dev/null | sort | uniq -c | sort -rn | head -30
echo "--- les DEFAUTS FRANCS, un par un (doivent etre vides) : $FAM_DEFAUT ---"
grep -hE "$(motif $FAM_DEFAUT)" "$DJ"/*.txt 2>/dev/null | sort | uniq -c | head -30
echo "--- les A LIRE (⭐ lire k ET n sur un PLACE : k/k = a bout) : $FAM_A_LIRE ---"
grep -hE "$(motif $FAM_A_LIRE)" "$DJ"/*.txt 2>/dev/null | sort | uniq -c | head -30
echo "--- les FORMES de tab_limites (⭐ a confronter au manifeste, pas un defaut) ---"
grep -hE "$(motif FORMES)" "$DJ"/*.txt 2>/dev/null | sort | uniq -c | head -15
