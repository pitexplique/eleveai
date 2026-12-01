#!/usr/bin/env bash
# manim/poste2/voix-limites-tous-les-wav.sh
#
# =====================================================================================
# ⛔⛔ RECOPIE de `manim/poste2/voix-derivation-tous-les-wav.sh`, qui sert les SEIZE episodes de la serie
# « derivation et variations » RENDUS EN HD LE 01/12/2026. On recopie, on ne modifie
# JAMAIS l'outil d'une serie deja servie.
# ⭐ Ce qui a change : la table des DOUZE voix `terminale-lim-*`.
# ⛔⛔ ET `-Debit -6` RESTE AUX **DEUX** ETAPES (la synthese du WAV ET la pose
#   des marques) : les marques d'un debit ne valent RIEN sur le WAV d'un autre,
#   et rien ne le dirait -- les positions sont justes, les instants faux.
# =====================================================================================
# Les WAV et les marques des 12 episodes de la serie « LIMITES DE FONCTIONS »,
# terminale spe : 6 paysages de 15 clips + 6 shorts de 6 clips = **126 clips**.
# ⛔ Le compte de mots n'est PAS repris de la serie voisine (14 500) : il se
#   mesurera sur les voix de celle-ci. Un chiffre non mesure est un souvenir.
#
# ⛔ RECOPIE de `voix-logarithme-tous-les-wav.sh` (serie en production depuis le
#    01/12 : on ne la touche pas). La convention de terminale est de recopier, jamais
#    de modifier l'outil d'une serie deja servie. Seuls changent : la liste des 16
#    episodes, le prefixe des journaux de durees, et ce bandeau.
#
# ⛔⛔ -Debit -6 AUX DEUX ETAPES. C'est le piege le plus cher de toute la chaine, et il
#    a deja coute une serie entiere :
#      · `scripts/generer-voix.ps1`  a pour defaut  -Debit -18
#      · `scripts/marques_dump.ps1`  a pour defaut  -Debit -10
#    Avec deux debits differents, les marques datent une AUTRE voix que le WAV, TOUS
#    les au_mot et au_fin glissent, et AUCUN OUTIL NE LE DIT -- ni le dry run (il lit
#    les marques, coherentes entre elles), ni l'audit, ni la planche (elle montre la
#    DERNIERE image de chaque ecran). Le defaut ne se voit qu'a l'oreille, sur la
#    video entiere.
#    ⭐ Les deux appels ci-dessous passent -6 EXPLICITEMENT. ⛔ Ne pas les
#      court-circuiter en appelant les .ps1 a la main.
#    ⭐ Le controle qui l'atteste : `manim/poste2/verifier-marques-limites.py`.
# ⚠️ -Hauteur 6 est le defaut des DEUX scripts : ne pas y toucher, pour la meme raison.
# ⚠️ marques_dump.ps1 fixe Julie et fr-FR EN DUR ; generer-voix.ps1 a Julie par defaut.
#    ⛔ Ne jamais passer -Voix a l'un sans l'autre.
#
#   bash manim/poste2/voix-limites-tous-les-wav.sh                   # ce qui manque
#   bash manim/poste2/voix-limites-tous-les-wav.sh --refaire         # tout
#   bash manim/poste2/voix-limites-tous-les-wav.sh --refaire <voix>  # un episode
#
# ⚠️ --refaire REFAIT : un WAV refait, meme a texte identique, est un fichier neuf, et
#    il perime le rendu de son episode (`fraicheur-limites.py` le dira).
#
# ⚠️ Le convertisseur est `cues2marques-espace.py`, celui de la serie espace, qui GARDE
#    les repetitions de chiffres que le commun (`scripts/cues2marques.py`) jette. Une
#    voix de limites en est pleine (« tend vers 0 », « plus l'infini », « 2 sur x »).
#    ⛔ Ne modifier NI le commun NI celui de la serie espace : les deux servent des
#      series livrees. On les APPELLE, on ne les recopie pas (c'est ce que fait aussi
#      le script du logarithme).
#
# ⚠️ Les WAV sortent dans `public/sons/<nom du json sans extension>/` -- c'est
#    `generer-voix.ps1` qui le decide, pas ce script.
set -u
cd "$(dirname "$0")/../.." || exit 1

# voix (manim/voix/<voix>.json) : script Manim (donc nom du fichier de marques)
EPISODES="
terminale-lim-reference:lim_reference
terminale-lim-operations:lim_operations
terminale-lim-infini:lim_infini
terminale-lim-point:lim_point
terminale-lim-asymptote:lim_asymptote
terminale-lim-defi:lim_defi
terminale-lim-reference-short:lim_reference_short
terminale-lim-operations-short:lim_operations_short
terminale-lim-infini-short:lim_infini_short
terminale-lim-point-short:lim_point_short
terminale-lim-asymptote-short:lim_asymptote_short
terminale-lim-defi-short:lim_defi_short
"

CIBLE="${2:-}"
faits=0; sautes=0; echecs=0
attente=0
for ligne in $EPISODES; do
  voix="${ligne%%:*}"
  script="${ligne##*:}"
  [ -n "$CIBLE" ] && [ "$CIBLE" != "$voix" ] && continue
  marques="manim/scripts/terminale/${script}_marques.json"
  if [ -f "$marques" ] && [ "${1:-}" != "--refaire" ]; then
    echo "= $voix : deja fait"; sautes=$((sautes+1)); continue
  fi
  if [ ! -f "manim/voix/$voix.json" ]; then
    # ⛔⛔ « PAS ENCORE ECRITE » N'EST PAS UNE ERREUR, ET LES CONFONDRE REND CET OUTIL
    # TOUJOURS ROUGE. Au 01/12 les douze voix de cette serie sont dans ce cas : la
    # version dont ce script est recopie sortait « 12 echec(s) » sur un etat sain, et
    # un instrument qui crie partout ne se lit plus. ⭐ On compte a part, et le
    # recapitulatif dit le denominateur.
    echo "  ⏳ $voix : voix pas encore ecrite (manim/voix/$voix.json)"
    attente=$((attente+1)); continue
  fi
  echo "--- $voix -> $marques"
  # ⛔⛔ `voix-lim-`, ET C'ETAIT `voix-der-` A LA RECOPIE. Un journal de durees
  # ecrit sous le nom de la serie voisine se range a cote des siens, et c'est
  # le genre de collision qu'aucun outil ne signale : le fichier existe, il se
  # lit, et il parle d'une AUTRE serie.
  #
  # ⛔⛔⛔ ET CE COMMENTAIRE ETAIT *A L'INTERIEUR* DE LA COMMANDE, entre le `\` de
  # continuation et sa redirection. MESURE sur un banc d'essai le 01/12/2026, en
  # refaisant les deux formes cote a cote :
  #   · la sortie de la synthese partait a L'ECRAN, pas dans le journal ;
  #   · le journal etait cree VIDE -- 0 octet, pour les 12 ;
  #   · et surtout `|| { echecs=... }` ne testait plus LA SYNTHESE mais une simple
  #     redirection, qui reussit toujours. Une synthese en echec aurait donc ete
  #     comptee comme un succes, et le script aurait annonce « 12 produit(s),
  #     0 echec(s) » en n'ayant RIEN produit.
  # ⛔ Et `bash -n` dit « syntaxe OK » : un `#` colle a une continuation est du bash
  #   parfaitement valide -- il commente la fin de la LIGNE LOGIQUE, redirection
  #   comprise. Seule l'EXECUTION le dit, et c'est la regle de la maison :
  #   un generateur se verifie a l'execution, pas a la lecture.
  # ⭐ Un commentaire qui documentait une correction a donc casse le garde qui
  #   l'entourait. Les commentaires se mettent AU-DESSUS de la commande, jamais
  #   entre un `\` et la suite.
  powershell -NoProfile -File scripts/generer-voix.ps1 -Fichier "manim/voix/$voix.json" -Debit -6 \
    > "manim/poste2/voix-lim-$voix.durees.txt" 2>&1 \
    || { echo "  ERREUR synthese (voir manim/poste2/voix-lim-$voix.durees.txt)"; echecs=$((echecs+1)); continue; }
  powershell -NoProfile -File scripts/marques_dump.ps1 -Fichier "manim/voix/$voix.json" \
    -Sortie "$marques" -Debit -6 > /dev/null 2>&1 \
    || { echo "  ERREUR marques"; echecs=$((echecs+1)); continue; }
  python -X utf8 manim/poste2/cues2marques-espace.py "manim/voix/$voix.json" \
    "$marques.cues.tsv" "$marques" || { echo "  ERREUR conversion"; echecs=$((echecs+1)); continue; }
  faits=$((faits+1))
done
echo "=== TERMINE : $faits produit(s), $sautes deja fait(s), $echecs echec(s), sur 12 ==="
if [ "$attente" -ne 0 ]; then
  echo "    ⏳ $attente voix sur 12 PAS ENCORE ECRITE(S) : rien n'a ete synthetise pour"
  echo "       elles, et ce zero ne temoigne de rien."
fi
[ "$echecs" -eq 0 ] || exit 1
