#!/bin/bash
# Le dry run des 12 episodes de la serie « FONCTION LOGARITHME NEPERIEN », terminale spe.
#
#   bash manim/poste2/dry-logarithme.sh                 # les douze
#   bash manim/poste2/dry-logarithme.sh paysages        # les 6 paysages
#   bash manim/poste2/dry-logarithme.sh shorts          # les 6 shorts
#   bash manim/poste2/dry-logarithme.sh ln_limite       # un seul
#   bash manim/poste2/dry-logarithme.sh --familles      # la table contre le code
#   RELIRE=1 bash manim/poste2/dry-logarithme.sh        # recompte, sans relancer Manim
#
# ⛔⛔ PYTHONIOENCODING=utf-8 : sans lui, Manim ecrit de l'Unicode sur une console
# Windows en cp1252 et le rendu meurt en UnicodeEncodeError, EN SILENCE UTILE.
#
# ⛔⛔ LES COMPTEURS SONT ANCRES EN DEBUT DE LIGNE. Les signalements du socle tombent
# au milieu des barres de progression de Manim, qui se terminent par un retour chariot :
# on eclate donc les retours chariot en sauts de ligne avant de compter. Sans ancre, le
# compteur de bords trouve 1 bord qui n'existe pas : l'ecran 02 de
# ln_equation_inequation affiche « D'ABORD LE DOMAINE », et « ABORD  » contient le motif.
#
# ⭐⭐ LE COMPTE D'ECRANS EST UN CONTROLE A PART ENTIERE : 15 pour un paysage, 6 pour un
# short. Un `au_mot` introuvable arrete la scene en silence pour un controleur statique.
#
# =====================================================================================
# ⭐⭐⭐ LA GARDE ELARGIE — PORTEE DEPUIS `dry-derivation.sh` LE 01/12/2026
#
# ⛔⛔ CE QUE CETTE VERSION REPARE, ET C'EST MESURE, PAS SUPPOSE :
# l'ancienne comptait CINQ familles (BORD, SERRE, AUDIT-ABSENT, AUDIT-AVANCE, RETARD)
# quand le code de cette serie en emet DOUZE. Quatre familles de signal n'etaient donc
# ni comptees, ni lues, ni rapportees — AMBIGU, BAS, RECOUVREMENT et VALEUR-AXE — et
# ⛔⛔ TROIS MARQUEURS ETAIENT DEJA TOMBES DEDANS, dans les 12 journaux du jour :
#     e1-ln_definition : BAS sous() — le bloc descend a -2.77, sous −2,15
#     e1-ln_definition : VALEUR-AXE 05-appliquer « 1,10 » essai n° 2/4
#     e4-ln_equation_inequation : VALEUR-AXE 02-idee « e » essai n° 2/4
# ⭐ `python -X utf8 manim/poste2/familles-marqueurs.py logarithme` les ressort.
# ⚠️ Cette serie est EN PRODUCTION : la garde est elargie, le CONTENU n'est pas touche.
# Le BAS de e1 est un defaut a lire, pas un defaut corrige par ce fichier.
#
# ⛔⛔ ET `SERRE` A ETE RETIREE DE LA TABLE. Elle y etait comptee et AUCUNE source de
# cette serie ne l'emet : ses `print` sont dans `manim/poste2/trigo_ecrans.py` (serie
# sinus) et dans un fichier de 5e. Son zero figurait donc dans tous les rapports du
# logarithme comme un acquittement, sans avoir jamais rien regarde.
# ⭐ Un faux temoin coute PLUS cher qu'un temoin absent : une famille manquante se
# trouve en relisant le socle, un zero rassurant ne se cherche pas.
# ⭐⭐ Et la retirer ne cree aucun angle mort, parce que le garde n° 3 prend le relais :
# si un socle d'ici apprend un jour a dire SERRE, `--familles` criera « FAMILLE EMISE
# ET NON DECLAREE ». La protection ne vient plus d'un compteur qu'on espere utile, elle
# vient d'un controle qui compare le code a la table.
#
# ⭐⭐ LES TROIS PIECES DE LA GARDE ELARGIE, ET AUCUNE N'EST DECORATIVE :
#   1. LE COMPTE DE FAMILLES LUES EST IMPRIME. Un instrument qui ne dit pas combien il
#      a regarde rend un zero qui ne vaut rien.
#   2. UNE FAMILLE INCONNUE DANS UN JOURNAL FAIT CRIER (garde n° 2). C'est ce qui
#      empeche le trou de se recreuser le jour ou le socle apprend un mot neuf.
#   3. UNE FAMILLE EMISE PAR LE CODE ET NON DECLAREE ICI FAIT CRIER (`--familles`,
#      garde n° 3). Le garde n° 2 ne voit une famille que le jour ou elle se declenche ;
#      celui-ci la voit des qu'elle est ECRITE. C'est le seul des trois qui aurait
#      attrape le trou AVANT qu'il coute quelque chose.
# ⭐ Etalon : `bash manim/poste2/etalon-dry-logarithme.sh` — et une garde qu'on n'a pas
# VUE crier n'est pas une garde.
# =====================================================================================
#
# Les DEFAUTS FRANCS — la gravite est lue dans le code du socle, pas supposee :
#   BORD         — un objet inscrit sort de la marge utile
#   AUDIT-ABSENT — un nombre a l'ecran que la voix ne dit JAMAIS
#   RECOUVREMENT — aucune place libre : le texte est pose PAR-DESSUS un autre objet
#   AMBIGU       — un extrait present deux fois : `find` vise la 1re, l'objet avance
#   BAS          — le bloc descend sous −2,15 : il mordra Ti-Margo
FAM_DEFAUT="BORD AUDIT-ABSENT RECOUVREMENT AMBIGU BAS"
# Les A LIRE — pas un defaut en soi, et aucune ne se lit sans son contexte :
#   RETARD       — un repere qui regarde EN ARRIERE dans la voix. ⭐ C'est AUSSI le
#                  signal d'une marque PERDUE a la conversion
#   VALEUR-AXE   — une valeur d'axe cherche sa place. ⛔⛔ CA SE LIT AVEC SON ESSAI :
#                  a partir de 3 le socle ajoute « DE L AUTRE COTE DE L AXE ». D'ou le
#                  compteur BOUT separe ci-dessous. ⚠️ Et il est compte sans basculer
#                  l'etat : le registre (`familles-marqueurs.py`) le classe « A LIRE »,
#                  pas « DEFAUT », et ce n'est pas a un portage de garde de promouvoir
#                  un marqueur d'une serie en production
#   AUDIT-AVANCE — un nombre AFFICHE avant que la voix le dise. Cible 0 sur un ecran
#                  d'EXPOSITION ; sur un ecran de QUESTION c'est VOULU (la colonne
#                  porte l'enonce en entier des le debut)
FAM_A_LIRE="RETARD VALEUR-AXE AUDIT-AVANCE"
# L'INFORMATIVE : AUDIT-TARD, un nombre ecrit apres son dernier dit. Pas un defaut.
FAM_INFO="AUDIT-TARD"
# Les STRUCTURELLES : elles comptent ce que la scene a produit, pas ce qui cloche.
#   MARQUES — doit etre present (paysages SEULEMENT : `ln_ecrans_short.py` n'a pas de
#             branche positive). « SANS MARQUES » = fichier_marques pas pose, et alors
#             tous les au_mot sont ESTIMES : le dry run ne mesure plus rien.
FAM_STRUCT="ECRAN QUESTION MARQUES"
FAM_TOUTES="$FAM_DEFAUT $FAM_A_LIRE $FAM_INFO $FAM_STRUCT"
# ⚠️ « SANS MARQUES » est HORS de cette table et le reste : la ligne du socle commence
# par le pictogramme ⚠️, donc elle n'est pas ancrable comme les autres. Ancre, ce garde
# ne se declencherait JAMAIS — un zero qui ne regarde rien. Compte a part, non ancre.
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u
CIBLE="${1:-}"
# ⭐ LE DOSSIER DES JOURNAUX EST ADRESSABLE, et c'est ce qui rend ce script
# ETALONNABLE : son etalon pose JOURNAUX sur un dossier jetable, y injecte un marqueur
# de chaque famille, verifie que la garde CRIE, puis jette le dossier. ⛔ Les vrais
# journaux ne sont jamais salis — d'autres sessions ecrivent dedans en meme temps.
DJ="${JOURNAUX:-manim/poste2/dry-logarithme}"
mkdir -p "$DJ"

# ⭐ GARDE N° 3 : les familles que le CODE emet, confrontees a la table ci-dessus.
# ⛔ Et il DIT combien de fichiers il a lus : sans ce denominateur, son zero ne vaut
#    pas plus que celui qu'il remplace.
# ⭐ `canvas_proportion.py` porte BORD et les trois AUDIT : il est partage par TOUTES
#    les series, donc il entre dans les sources de celle-ci.
SOURCES_FAMILLES="manim/canvas_proportion.py
manim/scripts/terminale/ln_ecrans.py
manim/scripts/terminale/ln_ecrans_short.py"
controle_familles() {
  local lus=0 f inconnues="" fam
  local emises=""
  for f in $SOURCES_FAMILLES manim/scripts/terminale/ln_*.py; do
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
# et c'est comme ca qu'on en oublie quatre. Une seule boucle sur la table : ajouter une
# famille a la table suffit desormais a la faire compter, la lire ET la rapporter.
declare -A CPT
compter_journal() {  # $1 = le .txt
  local fam
  for fam in $FAM_TOUTES; do
    CPT[$fam]=$(grep -cE "^$fam " "$1")
  done
  # ⛔ « SANS MARQUES » n'est PAS ancre, a dessein : la ligne commence par ⚠️.
  CPT[SANS_MARQUES]=$(grep -c "SANS MARQUES" "$1")
  # ⛔⛔ L'ESSAI A BOUT : k == n. `grep -E` ne porte pas de back-reference, donc awk.
  CPT[VALEUR_AXE_BOUT]=$(awk '
    /^VALEUR-AXE / && match($0, /essai n° [0-9]+\/[0-9]+/) {
      s = substr($0, RSTART, RLENGTH); sub(/essai n° /, "", s)
      split(s, a, "/"); if (a[1] == a[2]) n++
    } END { print n+0 }' "$1")
}

i=0
# ⭐ `nb_defaut` / `nb_a_lire` cumulent sur TOUS les episodes traverses, pour que le
# recapitulatif final puisse dire un total et non seulement des lignes.
nb_defaut=0; nb_a_lire=0; nb_inconnues=0; manquants=0; nb_marques=0
for couple in "ln_definition:LnDefinition:15:e1" \
              "ln_proprietes:LnProprietes:15:e2" \
              "ln_deriver:LnDeriver:15:e3" \
              "ln_equation_inequation:LnEquationInequation:15:e4" \
              "ln_limite:LnLimite:15:e5" \
              "ln_defi:LnDefi:15:e6" \
              "ln_definition_short:LnDefinitionShort:6:s1" \
              "ln_proprietes_short:LnProprietesShort:6:s2" \
              "ln_deriver_short:LnDeriverShort:6:s3" \
              "ln_equation_inequation_short:LnEquationInequationShort:6:s4" \
              "ln_limite_short:LnLimiteShort:6:s5" \
              "ln_defi_short:LnDefiShort:6:s6"; do
  script="${couple%%:*}"; reste="${couple#*:}"
  scene="${reste%%:*}"; reste="${reste#*:}"
  attendu="${reste%%:*}"; tag="${reste##*:}"
  case "$CIBLE" in
    "") ;;
    paysages) [ "$attendu" = 15 ] || continue ;;
    shorts)   [ "$attendu" = 6 ]  || continue ;;
    # ⛔⛔ CETTE BRANCHE A MENTI LE 30/11, ET ELLE A MENTI EN SILENCE. Elle ne
    # comparait qu'au NOM DE SCRIPT. Un `bash dry-logarithme.sh e4` -- le tag, qui est
    # la facon dont la note et les planches nomment les episodes -- ne correspondait a
    # rien, la boucle ne tournait pas une seule fois, et les deux `grep` de la fin
    # imprimaient quand meme le recapitulatif des VIEUX journaux. On lisait donc des
    # RETARD et des AUDIT, on les croyait frais, et le fichier n'avait pas bouge.
    # ⭐ Les deux moities du remede : le TAG est accepte, et un argument inconnu
    # REFUSE au lieu de ne rien faire. Un outil qui ne regarde rien doit le dire.
    *) [ "$CIBLE" = "$script" ] || [ "$CIBLE" = "$tag" ] || continue ;;
  esac
  i=$((i+1))
  brut="$DJ/$tag-$script.log"
  txt="$DJ/$tag-$script.txt"
  # ⭐⭐ RELIRE=1 RECOMPTE LES JOURNAUX SANS RELANCER MANIM, et ca sert deux fois :
  # pour etalonner ce script (on injecte un marqueur dans un journal de copie, on
  # verifie qu'il crie, on retire) et pour remesurer les douze sans mettre un Manim
  # en vol pendant qu'une autre session rend. ⛔⛔ DEUX MANIM A LA FOIS DANS LE MEME
  # --media_dir CORROMPENT LE CACHE TEXTE->SVG : l'episode sort a 5 ecrans sur 15.
  # ⛔⛔ ET IL NE REPLIE PAS SUR ZERO SI LE JOURNAL MANQUE : il CRIE et il compte le
  # manquant. Un repli qui rattrape une mesure cache que la mesure est morte.
  if [ "${RELIRE:-0}" = 1 ]; then
    if [ ! -f "$txt" ]; then
      printf "%-3s %-26s ⛔ JOURNAL ABSENT (%s) — RIEN n'a ete lu pour cet episode\n" \
        "$tag" "$script" "$txt"
      manquants=$((manquants+1))
      continue
    fi
    code=0
  else
    AUDIT=1 BORDS=1 python -m manim render -ql --disable_caching --dry_run \
      "manim/scripts/terminale/$script.py" "$scene" \
      --media_dir manim/scripts/terminale/media > "$brut" 2>&1
    code=$?
    tr "\r" "\n" < "$brut" > "$txt"
  fi
  compter_journal "$txt"
  ecrans=${CPT[ECRAN]}
  etat="OK"
  [ "$code" -ne 0 ] && etat="ECHEC(code $code)"
  [ "$ecrans" -ne "$attendu" ] && etat="ECHEC($ecrans ecrans, attendu $attendu)"

  # ⭐⭐ L'ETAT EST TIRE DE LA TABLE, PAS D'UNE LISTE RECOPIEE A LA MAIN. C'est la
  # correction de fond : l'ancien etat nommait `absent`, `bords` et `serre` un par un,
  # donc il ne pouvait voir QUE ceux-la. Celui-ci parcourt FAM_DEFAUT : une famille
  # ajoutee a la table entre d'office dans l'etat.
  d_detail=""; d_total=0
  for fam in $FAM_DEFAUT; do
    [ "${CPT[$fam]}" -ne 0 ] && { d_detail="$d_detail $fam=${CPT[$fam]}"; \
      d_total=$((d_total + CPT[$fam])); }
  done
  [ "$d_total" -ne 0 ] && etat="A CORRIGER($d_detail )"
  nb_defaut=$((nb_defaut + d_total))

  # ✅ LES DEUX GARDES « MARQUES ».
  # ⭐⭐ L'ETAT SE COMPOSE, IL NE S'ECRASE PAS : poser `etat="ECHEC(...)"` tout court
  # apres la ligne « A CORRIGER » ferait qu'un episode a la fois sans marques ET avec
  # un RECOUVREMENT ne montrerait plus que le premier. « Optimiser une mesure en en
  # cassant une autre » — la faute a deja ete commise une fois sur ce patron.
  if [ "${CPT[SANS_MARQUES]}" -ne 0 ]; then
    etat="SANS-MARQUES+$etat"
    nb_marques=$((nb_marques+1))
  # ⛔⛔ LA BANNIERE POSITIVE N'EXISTE QUE DANS LE SOCLE PAYSAGE : `ln_ecrans.py`
  # imprime « MARQUES ... clip(s) cales » ET « SANS MARQUES » ; `ln_ecrans_short.py`
  # n'imprime QUE la negative. L'exiger sur un short sortirait 6 faux ECHEC.
  # ⭐⭐ ET CE N'EST PAS UN ANGLE MORT POUR LES SHORTS : la banniere negative est un
  # `print` du meme `dire()` qui imprime les lignes ECRAN, donc un short dont les 6
  # ECRAN sont la et qui ne porte pas « SANS MARQUES » a forcement charge ses marques.
  # Le garde « ecrans != attendu » ci-dessus ferme l'autre moitie (journal tronque).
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
  # ⛔⛔ Sans ca, le commentaire « ajouter une famille a la table suffit a la faire
  # compter, la lire ET la rapporter » est FAUX pour la troisieme : une famille ajoutee
  # a la table n'apparait sur aucune colonne, donc elle redevient muette.
  # ⚠️ La ligne est large, et c'est un prix assume : une colonne qu'on ne voit pas est
  # une famille qu'on ne lit pas.
  detail=""
  for fam in $FAM_DEFAUT $FAM_A_LIRE $FAM_INFO; do
    detail="$detail $fam ${CPT[$fam]}"
    [ "$fam" = VALEUR-AXE ] && detail="$detail(bout ${CPT[VALEUR_AXE_BOUT]})"
  done
  printf "%-3s %-28s %-32s ecr %2s/%-2s │%s\n" \
    "$tag" "$script" "$etat" "$ecrans" "$attendu" "$detail"
done
# ⛔⛔ LE GARDE QUI MANQUAIT : zero episode rendu, et pourtant un recapitulatif.
# ⭐ Il porte sur `i`, le compte d'episodes REELLEMENT traverses -- la regle de
# manim/REGLES.md : un instrument dit COMBIEN il a regarde avant de dire ce qu'il a vu.
if [ "$i" -eq 0 ]; then
  echo "⛔ ARGUMENT INCONNU : « ${CIBLE} » ne designe aucun episode. RIEN n'a ete rendu."
  echo "   attendus : (vide) = les 12 · paysages · shorts · un tag (e1..e6, s1..s6)"
  echo "   ou un nom de script (ln_definition, ln_defi_short, ...)."
  echo "⛔ Le recapitulatif n'est PAS imprime : il aurait montre de vieux journaux."
  exit 2
fi
# =====================================================================================
# ⭐⭐⭐ LE RECAPITULATIF DIT COMBIEN DE FAMILLES IL A LUES, ET C'EST LE POINT DE TOUT
# CE FICHIER. Sans ce compte, « 0 defaut » est une phrase sans portee : elle peut
# vouloir dire « rien ne cloche » comme « je n'ai regarde que cinq choses sur neuf ».
# Sur cette serie elle voulait dire la seconde, et trois marqueurs dormaient dedans.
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
echo "    ⚠️ SERRE a ete RETIREE : aucune source de cette serie ne l'emet, donc son"
echo "       zero acquittait sans rien regarder. Si un socle l'apprend, --familles criera."
[ "$manquants" -ne 0 ] && echo "⛔⛔ $manquants JOURNAL(AUX) ABSENT(S) : le compte ci-dessous ne porte PAS dessus."
echo "    ⭐ total sur les $i episode(s) : $nb_defaut defaut(s) franc(s) · $nb_a_lire ligne(s) a lire"
# ⛔⛔ LE COMPTE DOIT ETRE DIT, PAS SEULEMENT L'ETAT DE LA LIGNE. Un garde qui
# n'alimente aucun compteur laisse le recapitulatif annoncer « 0 defaut » pendant
# qu'une ligne est rouge.
if [ "$nb_marques" -ne 0 ]; then
  echo "⛔⛔ $nb_marques episode(s) sur $i SANS MARQUES CHARGEES : leurs au_mot sont ESTIMES,"
  echo "   ce dry run ne mesure PAS leur synchronisation. Poser \`fichier_marques\`."
else
  echo "    ⭐ marques chargees : $i episode(s) sur $i (0 « SANS MARQUES », et la banniere"
  echo "      positive presente sur les paysages)"
fi
[ "$nb_inconnues" -ne 0 ] && echo "⛔⛔ $nb_inconnues episode(s) portent une FAMILLE INCONNUE — voir les lignes ci-dessus."
echo
controle_familles
echo
echo "--- les RETARD, un par un (c'est ce qu'on vient mesurer) ---"
grep -h "^RETARD " "$DJ"/*.txt 2>/dev/null | sort | uniq -c | sort -rn | head -30
# ⛔⛔ CE BLOC NE LISAIT QUE TROIS FAMILLES, et c'est la que BAS et VALEUR-AXE se sont
# caches : ils etaient dans les journaux, personne ne les grepait.
echo "--- les DEFAUTS FRANCS, un par un (doivent etre vides) ---"
grep -nhE "^(AUDIT-ABSENT|BORD |RECOUVREMENT|AMBIGU |BAS )" \
  "$DJ"/*.txt 2>/dev/null | sort | uniq -c | head -30
echo "--- les A LIRE : les VALEUR-AXE (⭐ lire l'essai k ET n : k/k = a bout) ---"
grep -hE "^VALEUR-AXE " "$DJ"/*.txt 2>/dev/null | sort | uniq -c | head -30
