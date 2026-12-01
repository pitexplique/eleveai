# REPRISE — Ti Margo, calcul du CE1 (18 micros, 36 vidéos), 29/11/2026

Micros : `addition_soustraction` (5) et `calcul_mental` (13) du CE1, aucune vidéo avant (inventaire du 29/11). Multiplication CE1 (9) = 2e série.
Voix VALIDÉES par Frédéric le 29/11 (« OK, lance ») : `manim/SCRIPTS-ti-margo-ce1-calcul.md` (réponses 18 A / 18 B / 18 C)
et `manim/voix/margo-cal-ce1-<ep>-{paysage,short}.json`. Ne pas les changer sans lui.
Modèle suivi : le calcul CP (`manim/REPRISE-ti-margo-cp-calcul.md`).

## Socle (session mère, ⛔ ne pas modifier) — commit d335b1e77
- Séries : `films/margo-cal-ce1.json/.js` (shorts), `films/margo-cal-ce1-paysage.json/.js` (paysages) ; elles relisent celles du calcul CP
  et des problèmes CE1, puis `films/margo-dessins-ce1-calcul.js` (`poseeCe1` c d u + retenue + cassage, `plaqueCentE`, `materielE`).
- WAV : `public/sons/margo-cal-ce1-*` (Julie, débit −6, ignorés par git) ; instants : `films/margo-cal-ce1[-paysage]-cues.js`.
- Films : `films/margo-cal-ce1-<ep>.js` et `films/margo-cal-ce1-paysage-<ep>.js`. Sorties : `manim/sorties/margo-cal-ce1/<num>-ce1-<ep>/`.
- Consignes des filles, durées des WAV, avancement : `side-session-notes/local_06fe9108-ca3c-4541-9509-778a680d79aa/ce1-calcul/`
  (`consignes-filles.md`, `durees-wav.json`, `filles-etat.md`).

## Branchement (à la fin, comme le calcul CP)
Miniatures gabarit A des 18 shorts ; vignettes webp ; R2 `ce1/maths/ti-margo/<num>-ce1-<ep>/` ; manifeste : 36 entrées `margo-cal-ce1-<ep>[-short]`
datées à partir du 09/10/2027 ; `lib/videos/videos-r2.json` + `bilans-videos.json` PAR CLÉS ; coach : `node scripts/brancher-videos-coach.mjs --ecrire --id …`.
⛔ Jamais `generer-videos-r2.mjs`, jamais de push, jamais lancer la lecture d'une vidéo, commit PAR CHEMIN.

## État
- [x] 29/11 : 18 micros, 36 voix validées ; socle (WAV, instants, séries, dessins contrôlés sur image de test).
- [x] 29/11 : trois filles : 01-06, 07-12, 13-18 (films → -ql → HD sous verrou → planches HD → miniatures sources → commit de leurs films) ; 36 HD relues et bonnes (mères 3 et 4).
- [x] 29/11 ~12 h (mère n° 5) : BRANCHÉ. Gabarit A des 18 shorts (planche regardée), vignettes webp, R2 `ce1/maths/ti-margo/<num>-ce1-<ep>/` (108 fichiers, rclone check 0 différence)
  + copie `manim/sorties/ce1/maths/ti-margo/` ; manifeste 36 entrées datées 09/10 → 26/10/2027 (une paire par jour) ; videos-r2 +36, bilans-videos +36,
  grille des miniatures +18 ; coach : 36 lignes notion_ressources (18 micros). Pas poussé (Frédéric pousse lui-même).
