#!/bin/bash
# Le dry run des 8 episodes de la serie « FONCTIONS SINUS ET COSINUS », terminale spe.
# ⛔ Recopie de manim/poste2/dry-tvi.sh, qui sert une serie EN PRODUCTION et qu'on ne
#    touche donc pas. Meme convention que trigo_ecrans.py recopie d'analyse_ecrans.py.
#
#   bash manim/poste2/dry-sinus-cosinus.sh                     # les huit
#   bash manim/poste2/dry-sinus-cosinus.sh paysages            # les 4 paysages
#   bash manim/poste2/dry-sinus-cosinus.sh shorts              # les 4 shorts
#   bash manim/poste2/dry-sinus-cosinus.sh trigo_primitives    # un seul
#
# ⛔⛔ PYTHONIOENCODING=utf-8 : sans lui, Manim ecrit de l'Unicode sur une console
# Windows en cp1252 et le rendu meurt en UnicodeEncodeError. Le 27/11, cinq rendus ont
# echoue ainsi EN SILENCE et l'outil de planche a refabrique cinq images a partir de
# MP4 vieux de cinq heures.
#
# ⚠️ `grep "^ECRAN"` SOUS-COMPTE : les signalements tombent sur les barres de
# progression de Manim, qui se terminent par \r. On eclate les \r en \n et on compte
# SANS ancre.
#
# ⭐⭐ LE COMPTE D'ECRANS EST UN CONTROLE A PART ENTIERE : 15 pour un paysage, 6 pour un
# short. Un `au_mot` introuvable arrete la scene en silence pour un controleur statique,
# qui ne lit que les appels LITTERAUX et ne voit pas un extrait passe par une liste.
#
# ⭐ CE QUE LES COMPTEURS VEULENT DIRE MAINTENANT QUE LES WAV EXISTENT :
#   MARQUES      — doit etre present. « SANS MARQUES » = fichier_marques pas pose, et
#                  alors tous les au_mot sont ESTIMES : le dry run ne mesure plus rien.
#   AUDIT-AVANCE — un nombre AFFICHE avant que la voix le dise. Cible : 0 sur les ecrans
#                  d'EXPOSITION. ⛔ Sur les ecrans de QUESTION c'est VOULU : la colonne
#                  porte l'enonce, montre en entier des le debut, et l'eleve lit pendant
#                  qu'on lit. Ne pas les chasser, et surtout ne pas poser `sans_audit`
#                  dessus : c'est une avance d'ecran de question qui a trouve le seul
#                  vrai defaut de la serie continuite.
#   AUDIT-ABSENT — un nombre a l'ecran que la voix ne dit jamais. Doit etre 0.
#   RETARD       — un repere qui regarde EN ARRIERE dans le texte de la voix. `au_pos`
#                  ne recule pas : il imprime et continue, donc le seul effet visible
#                  est que le bloc parait trop tot. A lire un par un.
#   AUDIT-TARD   — un nombre ecrit apres son dernier dit. Informatif : une ligne posee
#                  a la FIN de sa phrase est forcement « en retard » sur son premier
#                  nombre. ⛔ Un AUDIT-TARD n'est pas un defaut ; un AUDIT-AVANCE en est.
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u
CIBLE="${1:-}"
mkdir -p manim/poste2/dry-sinus-cosinus
i=0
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
    *) [ "$CIBLE" = "$script" ] || continue ;;
  esac
  i=$((i+1))
  brut="manim/poste2/dry-sinus-cosinus/$tag-$script.log"
  txt="manim/poste2/dry-sinus-cosinus/$tag-$script.txt"
  AUDIT=1 BORDS=1 python -m manim render -ql --disable_caching --dry_run \
    "manim/scripts/terminale/$script.py" "$scene" \
    --media_dir manim/scripts/terminale/media > "$brut" 2>&1
  code=$?
  tr "\r" "\n" < "$brut" > "$txt"
  ecrans=$(grep -c "ECRAN " "$txt")
  marques=$(grep -c "MARQUES " "$txt")
  sans=$(grep -c "SANS MARQUES" "$txt")
  avance=$(grep -c "AUDIT-AVANCE" "$txt")
  absent=$(grep -c "AUDIT-ABSENT" "$txt")
  tard=$(grep -c "AUDIT-TARD" "$txt")
  retard=$(grep -c "RETARD " "$txt")
  bords=$(grep -c "BORD " "$txt")
  serre=$(grep -c "SERRE" "$txt")
  etat="OK"
  [ "$code" -ne 0 ] && etat="ECHEC(code $code)"
  [ "$ecrans" -ne "$attendu" ] && etat="ECHEC($ecrans ecrans, attendu $attendu)"
  [ "$sans" -ne 0 ] && etat="ECHEC(SANS MARQUES : fichier_marques pas pose)"
  # ⛔⛔ LA BANNIERE POSITIVE N'EXISTE QUE DANS LE SOCLE PAYSAGE. Premier jet de ce
  # script : « aucune banniere MARQUES » = ECHEC, pour tout le monde. Les 4 shorts
  # sortaient donc ECHEC alors que leurs marques etaient bel et bien chargees — une
  # fausse alerte de MON outil, pas un defaut de la serie. La cause : le `dire()` de
  # `trigo_ecrans_short.py` n'imprime QUE la banniere negative (« SANS MARQUES »), il
  # n'a pas de branche positive, contrairement a celui de `trigo_ecrans.py`.
  # ⭐ Le signal reste bon : la banniere negative est un `print` sous la condition
  # « _marques() est vide », dans le meme `dire()` qui imprime les lignes ECRAN. Donc
  # 6 lignes ECRAN + 0 « SANS MARQUES » prouve que `_marques()` a rendu quelque chose.
  # ⭐⭐ ET CE N'EST PAS LA SEULE PREUVE : les 8 classes de scene ont ete interrogees
  # directement (`C.__new__(C)._marques()`), et elles chargent 84 clips / 4332 marques.
  # ⛔ On ne corrige pas le socle pour autant : un rendu le lit a l'import.
  [ "$attendu" = 15 ] && [ "$marques" -eq 0 ] && etat="ECHEC(aucune banniere MARQUES)"
  [ "$absent" -ne 0 ] && etat="A CORRIGER($absent AUDIT-ABSENT)"
  [ "$bords" -ne 0 ] && etat="A CORRIGER($bords bords)"
  [ "$serre" -ne 0 ] && etat="A CORRIGER($serre serre)"
  printf "%-3s %-26s %-36s ecrans %2s/%-2s bords %s serre %s AVANCE %3s ABSENT %s RETARD %3s TARD %3s\n" \
    "$tag" "$script" "$etat" "$ecrans" "$attendu" "$bords" "$serre" "$avance" "$absent" "$retard" "$tard"
done
echo "--- les RETARD, un par un (c'est ce qu'on vient mesurer) ---"
grep -h "RETARD " manim/poste2/dry-sinus-cosinus/*.txt | sort | uniq -c | sort -rn | head -30
echo "--- les ABSENT / BORD / SERRE (doivent etre vides) ---"
grep -h "AUDIT-ABSENT\|BORD \|SERRE" manim/poste2/dry-sinus-cosinus/*.txt | sort | uniq -c | head -20
