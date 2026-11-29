# REPRISE — Ti Margo, multiplication du CE1 (9 micros, 18 vidéos), 29/11/2026

Notion `multiplication` du CE1 (9 micros), aucune vidéo avant. 2e série après le calcul CE1 (`manim/REPRISE-ti-margo-ce1-calcul.md`).
Voix VALIDÉES par Frédéric le 29/11 (« oui je valide » ; short 09 « Le relais » : « blessés » au lieu de « malades », bras en écharpe) :
`manim/SCRIPTS-ti-margo-ce1-multiplication.md` (réponses 9 A / 9 B / 9 C) et `manim/voix/margo-mul-ce1-<ep>-{paysage,short}.json`. Ne pas les changer sans lui.

## Socle (session mère, ⛔ ne pas modifier)
- Séries : `films/margo-mul-ce1.json/.js` (shorts), `films/margo-mul-ce1-paysage.json/.js` (paysages) : mêmes fichiers chargés que le calcul CE1
  (dont `films/margo-dessins-ce1-calcul.js`, lecture seule).
- WAV : `public/sons/margo-mul-ce1-*` (135, Julie, débit −6, ignorés par git) ; instants : `films/margo-mul-ce1[-paysage]-cues.js`.
- Films : `films/margo-mul-ce1-<ep>.js` et `films/margo-mul-ce1-paysage-<ep>.js`. Sorties : `manim/sorties/margo-mul-ce1/<num>-ce1-<ep>/`.
- Consignes des filles, durées, avancement : `side-session-notes/local_06fe9108-ca3c-4541-9509-778a680d79aa/ce1-calcul/`
  (`consignes-mul.md`, `durees-wav-mul.json`, `filles-etat-mul.md`).

## Branchement (à la fin, comme le calcul CE1)
Miniatures gabarit A des 9 shorts ; vignettes webp ; R2 `ce1/maths/ti-margo/<num>-ce1-<ep>/` (les noms d'épisodes
diffèrent de ceux du calcul CE1 : pas de collision malgré les mêmes numéros 01-09) ; manifeste : 18 entrées `margo-mul-ce1-<ep>[-short]`,
une paire par jour, à partir du 27/10/2027 (le calcul CE1 occupe 09/10 → 26/10/2027 ; vérifier la dernière date juste avant) ;
notion `multiplication` ; `lib/videos/videos-r2.json` + `bilans-videos.json` PAR CLÉS ; coach : `node scripts/brancher-videos-coach.mjs --ecrire --id …`.
⛔ Jamais `generer-videos-r2.mjs`, jamais de push, jamais lancer la lecture d'une vidéo, commit PAR CHEMIN.

## État
- [x] 29/11 : 9 micros, 18 voix validées ; socle (135 WAV, instants, séries).
- [x] 29/11 : 18 films faits (filles, puis mères 3 et 4) ; 18 HD relues par le relecteur de la mère n° 5 : 13 défauts de mise en page corrigés et HD refaites (ea9b65157 … 3baa79854).
- [x] 29/11 ~14 h (mère n° 5) : BRANCHÉ. Gabarit A des 9 shorts (planche regardée ; 02 et 04 : un choix par ligne), vignettes webp,
  R2 `ce1/maths/ti-margo/<num>-ce1-<ep>/` (54 fichiers, rclone check 0 différence) + copie `manim/sorties/ce1/maths/ti-margo/` ;
  manifeste 18 entrées datées 27/10 → 04/11/2027 ; videos-r2 +18, bilans-videos +18, grille +9 ; coach : 18 lignes notion_ressources (9 micros). Pas poussé.
