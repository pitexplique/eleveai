#!/bin/bash
# Le dry run des 5 episodes de la serie « CONTINUITE ET TVI », terminale spe.
#
#   bash manim/poste2/dry-tvi.sh                 # les cinq
#   bash manim/poste2/dry-tvi.sh e5              # un seul (tag ou nom de script)
#   bash manim/poste2/dry-tvi.sh --familles      # la table contre le code
#   RELIRE=1 bash manim/poste2/dry-tvi.sh        # recompte, sans relancer Manim
#
# ⛔⛔ PYTHONIOENCODING=utf-8 : sans lui, Manim ecrit de l'Unicode sur une console
# Windows en cp1252 et le rendu meurt en UnicodeEncodeError. Le 27/11, cinq rendus ont
# echoue ainsi EN SILENCE et l'outil de planche a refabrique cinq images a partir de
# MP4 vieux de cinq heures. La meme garde vaut ici.
#
# ⭐⭐ LE COMPTE D'ECRANS EST UN CONTROLE A PART ENTIERE : 15, pas 14, pas 11. Un
# `au_mot` introuvable arrete la scene en silence pour `verifier-avant-rendu.py`, qui ne
# lit que les appels LITTERAUX et ne voit pas un extrait passe par une liste (E4 et E5
# nourrissent leurs ecrans par des listes de couples). Le 27/11, E5 s'est arrete a 11
# ecrans sur 15 sans que le controleur statique dise quoi que ce soit.
#
# =====================================================================================
# ⭐⭐⭐ LA GARDE ELARGIE — PORTEE DEPUIS `dry-derivation.sh` LE 01/12/2026
#
# ✅ CETTE SERIE N'AVAIT PAS DE TROU DE FAMILLE : son code emet 5 familles de signal
# et la garde les lisait toutes les 5 (mesure : `familles-marqueurs.py tvi`). Ce que le
# portage apporte ici, c'est ce qui MANQUAIT AUTOUR du compte :
#   1. LE COMPTE DE FAMILLES LUES EST IMPRIME. « 0 defaut » sans denominateur ne dit
#      pas si rien ne cloche ou si on n'a regarde que la moitie des choses.
#   2. UNE FAMILLE INCONNUE DANS UN JOURNAL FAIT CRIER (garde n° 2) : le jour ou le
#      socle apprend un mot neuf, il ne tombe pas dans le trou.
#   3. UNE FAMILLE EMISE PAR LE CODE ET NON DECLAREE ICI FAIT CRIER (`--familles`,
#      garde n° 3). Le n° 2 ne voit une famille que le jour ou elle se declenche ;
#      celui-ci la voit des qu'elle est ECRITE — le seul des trois qui attrape le trou
#      AVANT qu'il coute quelque chose. ⭐ C'est lui qui fait que le 5/5 d'aujourd'hui
#      reste vrai demain.
# ⭐ Etalon : `bash manim/poste2/etalon-dry-tvi.sh`.
# ⚠️ Cette serie est EN PRODUCTION : la garde est elargie, le CONTENU n'est pas touche.
#
# ⛔⛔ ET DEUX CHANGEMENTS DE LECTURE, TOUS LES DEUX MESURES AVANT D'ETRE FAITS :
#
# 1. LES COMPTEURS SONT MAINTENANT ANCRES EN DEBUT DE LIGNE. L'ancien bandeau disait
#    « `grep "^ECRAN"` SOUS-COMPTE » et comptait donc SANS ancre. ⭐ C'etait vrai du
#    journal BRUT, ou les signalements tombent au milieu des barres de progression de
#    Manim : mais le `tr "\r" "\n"` ci-dessous eclate les retours chariot AVANT le
#    comptage, et depuis, l'ancre ne perd plus rien. Mesure des deux facons sur les 5
#    journaux du 01/12 : ECRAN 75/75, MARQUES 5/5, QUESTION 10/10, AUDIT-AVANCE 64/64,
#    AUDIT-ABSENT 0/0, AUDIT-TARD 150/150, RETARD 3/3, BORD 0/0 — identiques.
#    ⭐ Et l'ancre retire le faux positif connu de la serie voisine : l'ecran 02 de
#    `ln_equation_inequation` affiche « D'ABORD LE DOMAINE », et « ABORD  » contient le
#    motif — 1 bord qui n'existe pas. ⛔ Un commentaire qui dit « sous-compte » sans
#    son chiffre est un souvenir : celui-ci porte le sien, des deux cotes.
#
# 2. AUDIT-AVANCE PASSE DE « DEFAUT FRANC » A « A LIRE ». L'ancienne version posait
#    `etat="A CORRIGER"` des le premier AUDIT-AVANCE, et le bandeau disait « Doit etre
#    0 ». ⛔ Mesure : les 5 journaux en portent 64, soit 12,8 par episode — donc les
#    5/5 episodes de cette serie EN PRODUCTION sortaient « A CORRIGER » en permanence,
#    et un instrument qui crie partout ne se lit plus. ⭐ Le registre
#    (`familles-marqueurs.py`) classe AUDIT-AVANCE « A LIRE — 0 sur un ecran
#    d'exposition, VOULU sur une question », et les trois autres series de terminale le
#    lisent ainsi. ⚠️ 12,8 par episode reste SIX FOIS le taux des series voisines
#    (logarithme 2,00 · derivation 2,19) : c'est une ligne a lire, pas un acquittement,
#    et elle est imprimee en entier a la fin de ce script.
# =====================================================================================
#
# Les DEFAUTS FRANCS — la gravite est lue dans le code du socle, pas supposee :
#   BORD         — un objet inscrit sort de la marge utile
#   AUDIT-ABSENT — un nombre a l'ecran que la voix ne dit JAMAIS
FAM_DEFAUT="BORD AUDIT-ABSENT"
# Les A LIRE — pas un defaut en soi, et aucune ne se lit sans son contexte :
#   RETARD       — un repere qui regarde EN ARRIERE dans le texte de la voix. `au_pos`
#                  ne recule pas : il imprime et continue, donc le seul effet visible
#                  est que le bloc parait trop tot. A lire un par un : c'est ce que
#                  personne n'avait vu avant les WAV
#   AUDIT-AVANCE — un nombre AFFICHE avant que la voix le dise. Cible 0 sur un ecran
#                  d'EXPOSITION ; sur un ecran de QUESTION c'est VOULU (la colonne
#                  porte l'enonce en entier des le debut). ⚠️ Voir le point 2 ci-dessus
FAM_A_LIRE="RETARD AUDIT-AVANCE"
# L'INFORMATIVE : AUDIT-TARD, un nombre ecrit apres son dernier dit. ⛔ Une ligne posee
# a la FIN de sa phrase est forcement « en retard » sur son premier nombre : ce n'est
# pas un defaut, un AUDIT-AVANCE en est.
FAM_INFO="AUDIT-TARD"
# Les STRUCTURELLES : elles comptent ce que la scene a produit, pas ce qui cloche.
#   MARQUES — doit etre present. « SANS MARQUES » = fichier_marques pas pose, et alors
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
DJ="${JOURNAUX:-manim/poste2/dry-tvi}"
mkdir -p "$DJ"

# ⭐ GARDE N° 3 : les familles que le CODE emet, confrontees a la table ci-dessus.
# ⛔ Et il DIT combien de fichiers il a lus : sans ce denominateur, son zero ne vaut
#    pas plus que celui qu'il remplace.
# ⚠️⚠️ ET LES EPISODES SONT NOMMES UN PAR UN, PAS PRIS AU GLOB `tvi_*.py` : le premier
# episode de cette serie s'appelle `continuite_reconnaitre.py`, donc un glob en `tvi_*`
# ne le lit PAS. C'est la meme forme que « une liste a la main a cote d'un registre » :
# ici c'est la table de la boucle qui sait, et c'est elle qui fournit la liste.
SOURCES_FAMILLES="manim/canvas_proportion.py
manim/poste2/analyse_ecrans.py"
EPISODES="continuite_reconnaitre:ContinuiteReconnaitre:e1
tvi_appliquer:TviAppliquer:e2
tvi_unicite:TviUnicite:e3
tvi_rediger:TviRediger:e4
tvi_defi:TviDefi:e5"
controle_familles() {
  local lus=0 f inconnues="" fam couple
  local emises=""
  local liste="$SOURCES_FAMILLES"
  for couple in $EPISODES; do
    liste="$liste
manim/scripts/terminale/${couple%%:*}.py"
  done
  for f in $liste; do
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

# ⛔⛔ LE COMPTAGE, EN UN SEUL ENDROIT, par une boucle sur la table. Il etait inline et
# recopie famille par famille : ajouter une famille a la table suffit desormais a la
# faire compter, la lire ET la rapporter.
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
# ⭐ Les totaux cumulent sur TOUS les episodes traverses, pour que le recapitulatif
# puisse dire un total et non seulement des lignes.
nb_defaut=0; nb_a_lire=0; nb_inconnues=0; manquants=0; nb_marques=0
attendu=15
for couple in $EPISODES; do
  script="${couple%%:*}"; reste="${couple#*:}"
  scene="${reste%%:*}"; tag="${reste##*:}"
  # ⛔⛔ LE FILTRE ETAIT APRES L'INCREMENT DE `i`, donc un `dry-tvi.sh tvi_defi`
  # annoncait « 5 episodes » en n'en mesurant qu'un. Et il ne comparait qu'au NOM DE
  # SCRIPT : le tag (e1..e5), qui est la facon dont les notes nomment les episodes, ne
  # correspondait a rien et la boucle ne tournait pas une seule fois — pendant que les
  # `grep` de la fin imprimaient le recapitulatif des VIEUX journaux.
  case "$CIBLE" in
    "") ;;
    *) [ "$CIBLE" = "$script" ] || [ "$CIBLE" = "$tag" ] || continue ;;
  esac
  i=$((i+1))
  brut="$DJ/$tag-$script.log"
  txt="$DJ/$tag-$script.txt"
  # ⭐⭐ RELIRE=1 RECOMPTE LES JOURNAUX SANS RELANCER MANIM : pour etalonner ce script,
  # et pour remesurer les cinq sans mettre un Manim en vol pendant qu'une autre session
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

  # ⭐⭐ L'ETAT EST TIRE DE LA TABLE, PAS D'UNE LISTE RECOPIEE A LA MAIN : une famille
  # ajoutee a FAM_DEFAUT entre d'office dans l'etat.
  d_detail=""; d_total=0
  for fam in $FAM_DEFAUT; do
    [ "${CPT[$fam]}" -ne 0 ] && { d_detail="$d_detail $fam=${CPT[$fam]}"; \
      d_total=$((d_total + CPT[$fam])); }
  done
  [ "$d_total" -ne 0 ] && etat="A CORRIGER($d_detail )"
  nb_defaut=$((nb_defaut + d_total))

  # ✅ LES DEUX GARDES « MARQUES ». Cette serie n'a que des paysages, donc la banniere
  # positive est exigible sur les cinq.
  # ⭐⭐ L'ETAT SE COMPOSE, IL NE S'ECRASE PAS : poser `etat="ECHEC(...)"` tout court
  # apres la ligne « A CORRIGER » ferait qu'un episode a la fois sans marques ET avec
  # un BORD ne montrerait plus que le premier.
  if [ "${CPT[SANS_MARQUES]}" -ne 0 ]; then
    etat="SANS-MARQUES+$etat"
    nb_marques=$((nb_marques+1))
  elif [ "${CPT[MARQUES]}" -eq 0 ]; then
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

  # ⭐⭐ ET LA LIGNE EST CONSTRUITE PAR UNE BOUCLE SUR LA TABLE, PAS NOMMEE A LA MAIN :
  # sinon une famille ajoutee a la table n'apparait sur aucune colonne, donc elle
  # redevient muette.
  detail=""
  for fam in $FAM_DEFAUT $FAM_A_LIRE $FAM_INFO; do
    detail="$detail $fam ${CPT[$fam]}"
  done
  printf "%-3s %-26s %-32s ecr %2s/%-2s │%s\n" \
    "$tag" "$script" "$etat" "$ecrans" "$attendu" "$detail"
done
# ⛔⛔ LE GARDE QUI MANQUAIT : zero episode rendu, et pourtant un recapitulatif.
# ⭐ Il porte sur `i`, le compte d'episodes REELLEMENT traverses — la regle de
# manim/REGLES.md : un instrument dit COMBIEN il a regarde avant de dire ce qu'il a vu.
if [ "$i" -eq 0 ]; then
  echo "⛔ ARGUMENT INCONNU : « ${CIBLE} » ne designe aucun episode. RIEN n'a ete rendu."
  echo "   attendus : (vide) = les 5 · un tag (e1..e5) · ou un nom de script"
  echo "   (continuite_reconnaitre, tvi_appliquer, tvi_unicite, tvi_rediger, tvi_defi)."
  echo "⛔ Le recapitulatif n'est PAS imprime : il aurait montre de vieux journaux."
  exit 2
fi
# =====================================================================================
# ⭐⭐⭐ LE RECAPITULATIF DIT COMBIEN DE FAMILLES IL A LUES, ET C'EST LE POINT DE TOUT
# CE FICHIER. Sans ce compte, « 0 defaut » est une phrase sans portee : elle peut
# vouloir dire « rien ne cloche » comme « je n'ai regarde que la moitie des choses ».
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
echo "    ⚠️ SERRE n'est PAS declaree ici, et c'est VOULU : aucune source de cette"
echo "       serie ne l'emet, donc son zero acquitterait sans rien regarder. Si un"
echo "       socle l'apprend, --familles criera."
[ "$manquants" -ne 0 ] && echo "⛔⛔ $manquants JOURNAL(AUX) ABSENT(S) : le compte ci-dessous ne porte PAS dessus."
echo "    ⭐ total sur les $i episode(s) : $nb_defaut defaut(s) franc(s) · $nb_a_lire ligne(s) a lire"
# ⛔⛔ LE COMPTE DOIT ETRE DIT, PAS SEULEMENT L'ETAT DE LA LIGNE. Un garde qui
# n'alimente aucun compteur laisse le recapitulatif annoncer « 0 defaut » pendant
# qu'une ligne est rouge.
if [ "$nb_marques" -ne 0 ]; then
  echo "⛔⛔ $nb_marques episode(s) sur $i SANS MARQUES CHARGEES : leurs au_mot sont ESTIMES,"
  echo "   ce dry run ne mesure PAS leur synchronisation. Poser \`fichier_marques\`."
else
  echo "    ⭐ marques chargees : $i episode(s) sur $i (0 « SANS MARQUES », banniere"
  echo "      positive presente sur les $i paysages)"
fi
[ "$nb_inconnues" -ne 0 ] && echo "⛔⛔ $nb_inconnues episode(s) portent une FAMILLE INCONNUE — voir les lignes ci-dessus."
echo
controle_familles
echo
echo "--- les RETARD, un par un (c'est ce qu'on vient mesurer) ---"
grep -h "^RETARD " "$DJ"/*.txt 2>/dev/null | sort | uniq -c | sort -rn | head -30
echo "--- les DEFAUTS FRANCS, un par un (doivent etre vides) ---"
grep -nhE "^(AUDIT-ABSENT|BORD )" "$DJ"/*.txt 2>/dev/null | sort | uniq -c | head -30
# ⚠️ 12,8 AUDIT-AVANCE par episode, SIX FOIS le taux des series voisines : la ligne est
# a lire, pas a acquitter. Les plus frequents d'abord.
echo "--- les AUDIT-AVANCE, les plus frequents d'abord (a LIRE, voir le bandeau) ---"
grep -h "^AUDIT-AVANCE " "$DJ"/*.txt 2>/dev/null | sort | uniq -c | sort -rn | head -20
