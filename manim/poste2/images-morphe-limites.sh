#!/bin/bash
# LES IMAGES **AU MILIEU** DES MORPHES DU BANC VISUEL — serie « limites », Tle spe.
#
#   bash manim/poste2/images-morphe-limites.sh
#
# =====================================================================================
# ⛔⛔ POURQUOI « AU MILIEU », ET POURQUOI AUCUN AUTRE OUTIL NE SAIT LE FAIRE
# `scripts/planche-video.py` garde la DERNIERE image de chaque ecran : celle ou tout
# est deja propre. `ecrans-limites.sh` prend l'instant du debut de l'ecran SUIVANT
# moins un recul : celle ou tout est deja propre AUSSI. Aucun des deux ne peut montrer
# un morphe a mi-course -- et le morphe des lectures de `g_marcheur` est le seul
# comportement visuel du socle que personne n'avait vu.
#
# ⭐ Il ne DEVINE aucun instant : il les lit dans les lignes
#   `MORPHE <nom> debut=<t> duree=<d> milieu=<t+d/2>`
# que `banc_visuel_limites.py` imprime pour chaque `play`. ⛔ Sans ce journal, viser le
# milieu d'un morphe de 0,8 s a 15 images/s, c'est viser six images a tatons.
#
# ⭐⭐ ET IL SORT TROIS INSTANTS PAR MORPHE (25 %, 50 %, 75 %), PAS UN SEUL.
# Un morphe est un chemin, pas un etat : a 50 % deux glyphes de longueurs differentes
# peuvent se croiser proprement et se recouvrir a 25 %. Un seul instant repond a la
# mauvaise question.
#
# ⭐ Chaque image sort en DEUX versions : la pleine, et un ZOOM sur le repere (x3).
# ⛔ La vignette ne suffit pas : la serie voisine a eu besoin du ZOOM trois fois pour
# voir une etiquette coupee par une courbe.
#
# ⛔ IL DIT COMBIEN D'IMAGES IL A SORTIES SUR COMBIEN D'INSTANTS ATTENDUS. Des PNG
# produits ne sont pas des PNG REGARDES, et un « c'est propre » sans son compte ne
# vaut rien.
# =====================================================================================
export PYTHONIOENCODING=utf-8
cd "$(dirname "$0")/../.." || exit 1
set -u

JOURNAL="${1:-manim/poste2/banc-visuel-limites.txt}"
MP4="${MP4:-manim/scripts/terminale/media-lim-banc/videos/banc_visuel_limites/480p15/BancVisuelLimites.mp4}"
# ⚠️ SOUS `manim/poste2/`, ET PAS A LA RACINE DU DEPOT : la premiere version
# sortait `images-morphe-limites/` a la racine, ou d'autres sessions travaillent.
# ⛔ Je ne touche pas a `.gitignore` : c'est un fichier partage, hors de mon
# territoire. Ranger la sortie chez moi regle le probleme sans y toucher.
SORTIE="${SORTIE:-manim/poste2/images-morphe-limites}"
FFMPEG="${FFMPEG:-/c/ffmpeg/bin/ffmpeg}"
FFPROBE="${FFPROBE:-/c/ffmpeg/bin/ffprobe}"
# ⭐ La fenetre du ZOOM, MESUREE SUR L'IMAGE et non devinee : le repere du banc est
# centre en x = -3,55 avec w = 5,4 et h = 4,0. En 854x480, Manim x dans [-7,11 ; 7,11]
# -> [0 ; 854] et y dans [-4 ; 4] -> [480 ; 0], donc le repere occupe x 52..376 px et
# y 114..354 px.
# ⛔⛔ ET MA PREMIERE FENETRE (370x290+40+85) COUPAIT LA LECTURE EN X. `_m_etiq` la
# pose a l'essai n° 2, soit 0,62 unite SOUS l'axe -- 112 px plus bas que le cadre du
# repere, donc hors du cadrage. J'ai regarde une premiere image en croyant que la
# lecture en x avait disparu : c'etait MON cadrage qui la mangeait. ⭐ Un instrument
# qui coupe ce qu'il doit montrer ment exactement comme un SVG qui coupe ce qui
# depasse -- et il ne le dit pas non plus.
# ⛔⛔ ET J'AI DU LA CORRIGER DEUX FOIS : la deuxieme coupait les VALEURS DE
# L'AXE DES ORDONNEES, qui sont a GAUCHE de l'axe (donc avant x = 45 px). J'ai
# regarde une image en croyant lire « 3 » et « 5 » : c'etaient les restes de
# « 2,5 » ampute. ⭐ Deux cadrages faux de suite sur le meme outil, et aucun des
# deux ne criait : la fenetre finale (400x345+5+95) est VERIFIEE a l'image, elle
# porte les valeurs des DEUX axes et la lecture en x posee 0,62 sous l'axe.
ZOOM="crop=400:345:5:95,scale=iw*3:ih*3:flags=neighbor"

[ -f "$JOURNAL" ] || { echo "⛔ journal absent : $JOURNAL"; exit 2; }
[ -f "$MP4" ] || { echo "⛔ MP4 absent : $MP4 — rendre le banc d'abord"; exit 2; }
# ⛔⛔ LA FRAICHEUR : un MP4 plus vieux que la scene ou que le socle montre un etat du
# code qui n'existe plus, et une image extraite de LUI a l'air parfaitement normale.
for src in manim/poste2/banc_visuel_limites.py \
           manim/scripts/terminale/lim_ecrans.py; do
  if [ "$src" -nt "$MP4" ]; then
    echo "⛔ $src est PLUS RECENT que le MP4 — les images seraient un souvenir. Refuse."
    exit 1
  fi
done
if [ "$JOURNAL" -ot "manim/poste2/banc_visuel_limites.py" ]; then
  echo "⛔ le journal est plus vieux que la scene — ses instants ne datent pas du"
  echo "   meme etat du code que le MP4. Refuse."
  exit 1
fi

duree=$("$FFPROBE" -v error -show_entries format=duration -of csv=p=0 "$MP4")
mkdir -p "$SORTIE"
rm -f "$SORTIE"/*.png

attendus=0; sortis=0; refuses=0
while IFS= read -r ligne; do
  nom=$(printf '%s' "$ligne" | awk '{print $2}')
  deb=$(printf '%s' "$ligne" | sed -E 's/.*debut=([0-9.]+).*/\1/')
  dur=$(printf '%s' "$ligne" | sed -E 's/.*duree=([0-9.]+).*/\1/')
  for part in 25 50 75; do
    attendus=$((attendus+1))
    t=$(python -c "print(f'{$deb + $dur * $part / 100:.3f}')")
    hors=$(python -c "print(1 if not (0 <= $t < $duree) else 0)")
    if [ "$hors" = 1 ]; then
      echo "⛔ $nom $part% : instant $t hors de [0 ; $duree[ — refuse"
      refuses=$((refuses+1)); continue
    fi
    png="$SORTIE/$nom-$part-plein.png"
    zpng="$SORTIE/$nom-$part-zoom.png"
    "$FFMPEG" -v error -ss "$t" -i "$MP4" -frames:v 1 -y "$png" || true
    "$FFMPEG" -v error -ss "$t" -i "$MP4" -frames:v 1 -vf "$ZOOM" -y "$zpng" || true
    if [ -s "$png" ] && [ -s "$zpng" ]; then
      sortis=$((sortis+1))
      printf '   %-16s %3s%%  t=%-7s %s\n' "$nom" "$part" "$t" "$(basename "$zpng")"
    else
      echo "⛔ $nom $part% : ffmpeg n'a produit aucune image a $t s"
      refuses=$((refuses+1))
    fi
  done
done < <(tr '\r' '\n' < "$JOURNAL" | grep -E '^MORPHE [^-]')

echo "=== $sortis instant(s) sortis sur $attendus attendus, $refuses refus ==="
echo "    (2 PNG par instant : plein + zoom x3)"
echo "⛔ RAPPEL : des PNG produits ne sont pas des PNG REGARDES. Les regarder UN PAR"
echo "   UN, au zoom — c'est la seule mesure qui voie un morphe a mi-course."
[ "$refuses" -eq 0 ] && [ "$sortis" -eq "$attendus" ] || exit 1
