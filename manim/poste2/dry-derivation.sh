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
mkdir -p manim/poste2/dry-derivation
i=0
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
  brut="manim/poste2/dry-derivation/$tag-$script.log"
  txt="manim/poste2/dry-derivation/$tag-$script.txt"
  # ⛔⛔ UN SHORT SE REND EN -r 480,854 : sans le drapeau la toile fait 854 de
  # LARGE sur 480 de haut (190 px par unite contre 60, facteur 3,2), le repere
  # devient une ellipse ET LE RENDU REUSSIT. Avec : 106,67 contre 106,75, egaux a
  # 0,08 %. ⚠️ Manim range alors dans 854p15, pas 480p15 : il nomme d'apres la HAUTEUR.
  RES=""
  [ "$attendu" = 6 ] && RES="-r 480,854"
  AUDIT=1 BORDS=1 python -m manim render -ql $RES --disable_caching --dry_run \
    "manim/scripts/terminale/$script.py" "$scene" \
    --media_dir "manim/scripts/terminale/media-der${MEDIA_SUFFIXE:-}" > "$brut" 2>&1
  code=$?
  tr "\r" "\n" < "$brut" > "$txt"
  ecrans=$(grep -c "^ECRAN " "$txt")
  marques=$(grep -c "^MARQUES " "$txt")
  # ⛔⛔ CELUI-LA N'EST PAS ANCRE, ET C'EST MESURE : le socle imprime
  # « ⚠️ SANS MARQUES (...) », donc la ligne commence par le pictogramme, pas par le
  # mot. Ancre, ce garde ne se declencherait JAMAIS -- un zero qui ne regarde rien.
  # ⭐ Etalon : manim/poste2/etalon-dry-derivation.sh le prouve sur la ligne exacte.
  sans=$(grep -c "SANS MARQUES" "$txt")
  avance=$(grep -c "^AUDIT-AVANCE" "$txt")
  absent=$(grep -c "^AUDIT-ABSENT" "$txt")
  tard=$(grep -c "^AUDIT-TARD" "$txt")
  retard=$(grep -c "^RETARD " "$txt")
  bords=$(grep -c "^BORD " "$txt")
  serre=$(grep -c "^SERRE" "$txt")
  etat="OK"
  [ "$code" -ne 0 ] && etat="ECHEC(code $code)"
  [ "$ecrans" -ne "$attendu" ] && etat="ECHEC($ecrans ecrans, attendu $attendu)"
  # ⏳⏳ SANS MARQUES EST L'ETAT NORMAL DE CETTE SERIE, ET CE GARDE EST DONC INVERSE
  # PAR RAPPORT A CELUI DONT IL EST RECOPIE. La serie du logarithme avait ses 12 WAV
  # quand ce script a ete ecrit : « SANS MARQUES » y etait un ECHEC. Ici il n'y a
  # AUCUN WAV, donc les 16 episodes l'impriment, et le laisser en ECHEC rendrait 16
  # lignes rouges sur 16 -- un instrument qui crie partout ne se lit plus.
  # ⭐ On le garde VISIBLE (l'etat dit « sans marques ») sans le compter comme un
  # echec : la banniere du socle, elle, parle a chaque rendu.
  # ⛔⛔ A REMETTRE EN ECHEC LE JOUR DES WAV, et dans le meme geste que la pose de
  # `fichier_marques` : sinon un episode dont on a oublie `fichier_marques` rendrait
  # avec des `au_mot` ESTIMES, le dry run ne mesurerait plus rien, et rien ne le dirait.
  [ "$sans" -ne 0 ] && etat="OK(sans marques)"
  # ⛔⛔ LA BANNIERE POSITIVE N'EXISTE QUE DANS LE SOCLE PAYSAGE — verifie ligne a
  # ligne dans les deux socles d'ici : `ln_ecrans.py` imprime « MARQUES ... clip(s)
  # cales » ET « SANS MARQUES » ; `ln_ecrans_short.py` n'imprime QUE la negative.
  # Exiger la banniere positive sur un short sortirait 6 faux ECHEC -- c'est exactement
  # ce qui est arrive a la serie voisine sur ce meme script recopie.
  # ⭐ Le signal reste bon : la banniere negative est un `print` sous la condition
  # « _marques() est vide », dans le meme `dire()` qui imprime les lignes ECRAN. Donc
  # 6 lignes ECRAN + 0 « SANS MARQUES » prouve que `_marques()` a rendu quelque chose.
  # ⏳ Le garde « aucune banniere MARQUES » est suspendu pour la meme raison.
  # ⛔⛔ A REMETTRE LE JOUR DES WAV.
  # [ "$attendu" = 15 ] && [ "$marques" -eq 0 ] && etat="ECHEC(aucune banniere MARQUES)"
  [ "$absent" -ne 0 ] && etat="A CORRIGER($absent AUDIT-ABSENT)"
  [ "$bords" -ne 0 ] && etat="A CORRIGER($bords bords)"
  [ "$serre" -ne 0 ] && etat="A CORRIGER($serre serre)"
  printf "%-3s %-26s %-36s ecrans %2s/%-2s bords %s serre %s AVANCE %3s ABSENT %s RETARD %3s TARD %3s\n" \
    "$tag" "$script" "$etat" "$ecrans" "$attendu" "$bords" "$serre" "$avance" "$absent" "$retard" "$tard"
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
echo "--- $i episode(s) rendu(s) ---"
echo "--- les RETARD, un par un (c'est ce qu'on vient mesurer) ---"
grep -h "^RETARD " manim/poste2/dry-derivation/*.txt | sort | uniq -c | sort -rn | head -30
echo "--- les ABSENT / BORD / SERRE (doivent etre vides) ---"
grep -h "^AUDIT-ABSENT\|^BORD \|^SERRE" manim/poste2/dry-derivation/*.txt | sort | uniq -c | head -20
