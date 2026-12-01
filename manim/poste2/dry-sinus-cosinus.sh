#!/bin/bash
# Le dry run des 8 episodes de la serie « SINUS ET COSINUS », terminale spe.
#
#   bash manim/poste2/dry-sinus-cosinus.sh                 # les huit
#   bash manim/poste2/dry-sinus-cosinus.sh paysages        # les 4 paysages
#   bash manim/poste2/dry-sinus-cosinus.sh shorts          # les 4 shorts
#   bash manim/poste2/dry-sinus-cosinus.sh e3              # un seul (tag ou script)
#   bash manim/poste2/dry-sinus-cosinus.sh --familles      # la table contre le code
#   RELIRE=1 bash manim/poste2/dry-sinus-cosinus.sh        # recompte, sans Manim
#
# ⛔⛔ PYTHONIOENCODING=utf-8 : sans lui, Manim ecrit de l'Unicode sur une console
# Windows en cp1252 et le rendu meurt en UnicodeEncodeError, EN SILENCE UTILE.
#
# ⭐⭐ LE COMPTE D'ECRANS EST UN CONTROLE A PART ENTIERE : 15 pour un paysage, 6 pour un
# short. Un `au_mot` introuvable arrete la scene en silence pour un controleur statique.
#
# =====================================================================================
# ⭐⭐⭐ LA GARDE ELARGIE — PORTEE DEPUIS `dry-derivation.sh` LE 01/12/2026
#
# ⛔⛔ CE QUE CETTE VERSION REPARE : l'ancienne comptait SIX familles de signal quand le
# code de cette serie en emet HUIT. AMBIGU (`trigo_ecrans_short.py`) et BAS
# (`trigo_ecrans.py`) n'etaient ni comptees, ni lues, ni rapportees.
# ✅ Mesure avant de crier : RIEN n'est tombe dedans — 0 occurrence des deux familles
# sur les 8 journaux. Le trou etait ouvert, il n'a (pour l'instant) rien coute.
# ⭐ `python -X utf8 manim/poste2/familles-marqueurs.py sinus-cosinus` le remesure.
# ⚠️ Cette serie est EN PRODUCTION : la garde est elargie, le CONTENU n'est pas touche.
#
# ⭐⭐ ET ICI `SERRE` EST UN VRAI TEMOIN, CONTRAIREMENT AUX TROIS AUTRES SERIES. Ses
# `print` sont dans `manim/poste2/trigo_ecrans.py`, qui EST un socle de cette serie :
# son zero temoigne donc de quelque chose. ⛔ Elle a ete retiree de `dry-derivation.sh`
# et de `dry-logarithme.sh` pour la raison inverse — aucune de leurs sources ne l'emet,
# donc leur zero acquittait sans rien regarder. ⭐ La regle n'est pas « SERRE dedans »
# ou « SERRE dehors » : c'est qu'un temoin se branche sur ce qui est REELLEMENT emis,
# et qu'un temoin qui ne regarde rien doit se taire, pas acquitter.
#
# ⭐⭐ LES COMPTEURS SONT MAINTENANT ANCRES EN DEBUT DE LIGNE, et c'est MESURE, pas
# suppose. Les signalements du socle tombent au milieu des barres de progression de
# Manim, qui se terminent par un retour chariot : le `tr "\r" "\n"` ci-dessous les
# eclate AVANT le comptage, donc l'ancre est legitime. Mesure des deux facons sur les
# 8 journaux du 01/12 : ECRAN 84/84, MARQUES 4/4, QUESTION 12/12, AUDIT-AVANCE 34/34,
# AUDIT-ABSENT 0/0, AUDIT-TARD 76/76, RETARD 20/20, BORD 0/0, SERRE 0/0, AMBIGU 0/0,
# BAS 0/0 — identiques. ⭐ L'ancre ne perd donc RIEN ici, et elle retire le faux positif
# connu de la serie voisine (« D'ABORD LE DOMAINE » contient « ABORD  »).
#
# ⭐⭐ LES TROIS PIECES DE LA GARDE ELARGIE, ET AUCUNE N'EST DECORATIVE :
#   1. LE COMPTE DE FAMILLES LUES EST IMPRIME. Un instrument qui ne dit pas combien il
#      a regarde rend un zero qui ne vaut rien.
#   2. UNE FAMILLE INCONNUE DANS UN JOURNAL FAIT CRIER (garde n° 2) : le trou ne se
#      recreuse pas le jour ou le socle apprend un mot neuf.
#   3. UNE FAMILLE EMISE PAR LE CODE ET NON DECLAREE ICI FAIT CRIER (`--familles`,
#      garde n° 3). Le n° 2 ne voit une famille que le jour ou elle se declenche ;
#      celui-ci la voit des qu'elle est ECRITE — le seul des trois qui attrape le trou
#      AVANT qu'il coute quelque chose.
# ⭐ Etalon : `bash manim/poste2/etalon-dry-sinus-cosinus.sh`.
# =====================================================================================
#
# Les DEFAUTS FRANCS — la gravite est lue dans le code du socle, pas supposee :
#   BORD         — un objet inscrit sort de la marge utile
#   AUDIT-ABSENT — un nombre a l'ecran que la voix ne dit JAMAIS
#   AMBIGU       — un extrait present deux fois : `find` vise la 1re, l'objet avance
#   BAS          — le bloc descend sous −2,15 : il mordra Ti-Margo
#   SERRE        — une etiquette ne trouve aucune place libre
FAM_DEFAUT="BORD AUDIT-ABSENT AMBIGU BAS SERRE"
# Les A LIRE — pas un defaut en soi, et aucune ne se lit sans son contexte :
#   RETARD       — un repere qui regarde EN ARRIERE dans le texte de la voix. `au_pos`
#                  ne recule pas : il imprime et continue, donc le seul effet visible
#                  est que le bloc parait trop tot. A lire un par un
#   AUDIT-AVANCE — un nombre AFFICHE avant que la voix le dise. ⛔ Ne pas les chasser
#                  et surtout ne pas poser `sans_audit` dessus : sur un ecran de
#                  QUESTION c'est VOULU (la colonne porte l'enonce en entier des le
#                  debut), et c'est une avance d'ecran de question qui a trouve le seul
#                  vrai defaut de la serie continuite
FAM_A_LIRE="RETARD AUDIT-AVANCE"
# L'INFORMATIVE : AUDIT-TARD, un nombre ecrit apres son dernier dit. ⛔ Une ligne posee
# a la FIN de sa phrase est forcement « en retard » sur son premier nombre : ce n'est
# pas un defaut, un AUDIT-AVANCE en est.
FAM_INFO="AUDIT-TARD"
# Les STRUCTURELLES : elles comptent ce que la scene a produit, pas ce qui cloche.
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
DJ="${JOURNAUX:-manim/poste2/dry-sinus-cosinus}"
mkdir -p "$DJ"

# ⭐ GARDE N° 3 : les familles que le CODE emet, confrontees a la table ci-dessus.
# ⛔ Et il DIT combien de fichiers il a lus : sans ce denominateur, son zero ne vaut
#    pas plus que celui qu'il remplace.
# ⚠️ Les deux socles de cette serie sont dans `manim/poste2/`, pas dans
#    `manim/scripts/terminale/` : c'est mesure, pas suppose (`familles-marqueurs.py`).
SOURCES_FAMILLES="manim/canvas_proportion.py
manim/poste2/trigo_ecrans.py
manim/poste2/trigo_ecrans_short.py"
controle_familles() {
  local lus=0 f inconnues="" fam
  local emises=""
  for f in $SOURCES_FAMILLES manim/scripts/terminale/trigo_*.py; do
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
# et c'est comme ca qu'on en oublie deux. Une seule boucle sur la table : ajouter une
# famille a la table suffit desormais a la faire compter, la lire ET la rapporter.
declare -A CPT
compter_journal() {  # $1 = le .txt
  local fam
  for fam in $FAM_TOUTES; do
    CPT[$fam]=$(grep -cE "^$fam " "$1")
  done
  # ⛔ « SANS MARQUES » n'est PAS ancre, a dessein : la ligne commence par ⚠️.
  CPT[SANS_MARQUES]=$(grep -c "SANS MARQUES" "$1")
}

i=0
# ⭐ `nb_defaut` / `nb_a_lire` cumulent sur TOUS les episodes traverses, pour que le
# recapitulatif final puisse dire un total et non seulement des lignes.
nb_defaut=0; nb_a_lire=0; nb_inconnues=0; manquants=0; nb_marques=0
for couple in "trigo_equation_cos:TrigoEquationCos:15:e1" \
              "trigo_inequation_cos:TrigoInequationCos:15:e2" \
              "trigo_etude_fonction:TrigoEtudeFonction:15:e3" \
              "trigo_primitives:TrigoPrimitives:15:e4" \
              "trigo_equation_cos_short:TrigoEquationCosShort:6:s1" \
              "trigo_inequation_cos_short:TrigoInequationCosShort:6:s2" \
              "trigo_etude_fonction_short:TrigoEtudeFonctionShort:6:s3" \
              "trigo_primitives_short:TrigoPrimitivesShort:6:s4"; do
  script="${couple%%:*}"; reste="${couple#*:}"
  scene="${reste%%:*}"; reste="${reste#*:}"
  attendu="${reste%%:*}"; tag="${reste##*:}"
  case "$CIBLE" in
    "") ;;
    paysages) [ "$attendu" = 15 ] || continue ;;
    shorts)   [ "$attendu" = 6 ]  || continue ;;
    # ⛔⛔ CETTE BRANCHE NE COMPARAIT QU'AU NOM DE SCRIPT, et elle mentait EN SILENCE :
    # un `dry-sinus-cosinus.sh e3` — le tag, qui est la facon dont les notes et les
    # planches nomment les episodes — ne correspondait a rien, la boucle ne tournait
    # pas une seule fois, et les `grep` de la fin imprimaient quand meme le
    # recapitulatif des VIEUX journaux. On lisait des chiffres frais qui ne l'etaient
    # pas. ⭐ Les deux moities du remede : le TAG est accepte, et un argument inconnu
    # REFUSE au lieu de ne rien faire. Un outil qui ne regarde rien doit le dire.
    *) [ "$CIBLE" = "$script" ] || [ "$CIBLE" = "$tag" ] || continue ;;
  esac
  i=$((i+1))
  brut="$DJ/$tag-$script.log"
  txt="$DJ/$tag-$script.txt"
  # ⭐⭐ RELIRE=1 RECOMPTE LES JOURNAUX SANS RELANCER MANIM : pour etalonner ce script,
  # et pour remesurer les huit sans mettre un Manim en vol pendant qu'une autre session
  # rend. ⛔⛔ DEUX MANIM A LA FOIS DANS LE MEME --media_dir CORROMPENT LE CACHE
  # TEXTE->SVG : l'episode sort a 5 ecrans sur 15, un echec franc qu'on prend pour un
  # defaut du code.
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

  # ⭐⭐ L'ETAT EST TIRE DE LA TABLE, PAS D'UNE LISTE RECOPIEE A LA MAIN. L'ancien
  # nommait `absent`, `bords` et `serre` un par un, donc il ne pouvait voir QUE
  # ceux-la. Celui-ci parcourt FAM_DEFAUT : une famille ajoutee a la table entre
  # d'office dans l'etat.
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
  # un BORD ne montrerait plus que le premier. « Optimiser une mesure en en cassant
  # une autre » — la faute a deja ete commise une fois sur ce patron.
  if [ "${CPT[SANS_MARQUES]}" -ne 0 ]; then
    etat="SANS-MARQUES+$etat"
    nb_marques=$((nb_marques+1))
  # ⛔⛔ LA BANNIERE POSITIVE N'EXISTE QUE DANS LE SOCLE PAYSAGE. Premier jet de ce
  # script : « aucune banniere MARQUES » = ECHEC pour tout le monde, et les 4 shorts
  # sortaient ECHEC alors que leurs marques etaient chargees — une fausse alerte de
  # l'outil, pas un defaut de la serie. Le `dire()` de `trigo_ecrans_short.py`
  # n'imprime QUE la banniere negative, il n'a pas de branche positive.
  # ⭐ Le signal reste bon : la negative est un `print` sous « _marques() est vide »,
  # dans le meme `dire()` qui imprime les lignes ECRAN. Donc 6 ECRAN + 0 « SANS
  # MARQUES » prouve que `_marques()` a rendu quelque chose, et le garde « ecrans !=
  # attendu » ferme l'autre moitie (journal tronque).
  # ⭐⭐ Et ce n'est pas la seule preuve : les 8 classes de scene ont ete interrogees
  # directement (`C.__new__(C)._marques()`), elles chargent 84 clips / 4332 marques.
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
  # ⛔⛔ Sans ca, « ajouter une famille a la table suffit a la faire compter, la lire ET
  # la rapporter » est FAUX pour la troisieme : une famille ajoutee a la table
  # n'apparait sur aucune colonne, donc elle redevient muette.
  detail=""
  for fam in $FAM_DEFAUT $FAM_A_LIRE $FAM_INFO; do
    detail="$detail $fam ${CPT[$fam]}"
  done
  printf "%-3s %-28s %-32s ecr %2s/%-2s │%s\n" \
    "$tag" "$script" "$etat" "$ecrans" "$attendu" "$detail"
done
# ⛔⛔ LE GARDE QUI MANQUAIT : zero episode rendu, et pourtant un recapitulatif.
# ⭐ Il porte sur `i`, le compte d'episodes REELLEMENT traverses — la regle de
# manim/REGLES.md : un instrument dit COMBIEN il a regarde avant de dire ce qu'il a vu.
if [ "$i" -eq 0 ]; then
  echo "⛔ ARGUMENT INCONNU : « ${CIBLE} » ne designe aucun episode. RIEN n'a ete rendu."
  echo "   attendus : (vide) = les 8 · paysages · shorts · un tag (e1..e4, s1..s4)"
  echo "   ou un nom de script (trigo_equation_cos, trigo_primitives_short, ...)."
  echo "⛔ Le recapitulatif n'est PAS imprime : il aurait montre de vieux journaux."
  exit 2
fi
# =====================================================================================
# ⭐⭐⭐ LE RECAPITULATIF DIT COMBIEN DE FAMILLES IL A LUES, ET C'EST LE POINT DE TOUT
# CE FICHIER. Sans ce compte, « 0 defaut » est une phrase sans portee : elle peut
# vouloir dire « rien ne cloche » comme « je n'ai regarde que six choses sur huit ».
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
echo "    ⭐ SERRE est GARDEE ici, et c'est un vrai temoin : \`trigo_ecrans.py\` l'emet."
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
# ⛔⛔ CE BLOC NE LISAIT QUE TROIS FAMILLES : AMBIGU et BAS pouvaient tomber dans les
# journaux sans que personne ne les grepe.
echo "--- les DEFAUTS FRANCS, un par un (doivent etre vides) ---"
grep -nhE "^(AUDIT-ABSENT|BORD |SERRE |AMBIGU |BAS )" \
  "$DJ"/*.txt 2>/dev/null | sort | uniq -c | head -30
