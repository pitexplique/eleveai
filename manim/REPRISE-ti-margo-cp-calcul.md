# REPRISE — Ti Margo, calcul du CP (20 micros, 40 vidéos), 28/11/2026

Micros : `addition_soustraction` (9) et `calcul_mental` (11) du CP, aucune vidéo avant (vérifié le 28/11 : absentes du manifeste, aucune masquée).
Voix VALIDÉES par Frédéric le 28/11 (« OK, lance ») : `manim/SCRIPTS-ti-margo-cp-calcul.md` (tableau des 20 épisodes, bonnes réponses 20 A / 20 B / 20 C)
et `manim/voix/margo-cal-cp-<ep>-{paysage,short}.json`. Ne pas les changer sans lui.
Modèle suivi à l'identique : `manim/REPRISE-ti-margo-problemes-cp.md` (étapes, verrou HD, rclone, branchement, miniatures gabarit A).

## Socle (session mère, ⛔ ne pas modifier)
- Séries : `films/margo-cal-cp.json/.js` (shorts), `films/margo-cal-cp-paysage.json/.js` (paysages) ; elles relisent celles des problèmes CP
  (cp-entier, cp-entier2/3, idriss-dessins*, margo-dessins.js, margo-dessins-cp.js) puis `films/margo-dessins-cp-calcul.js`
  (`dominoCal`, `deCal`, `trouCal`, `poseeCal`, `balanceCal`).
- WAV : `public/sons/margo-cal-cp-*` (Julie, débit −6, ignorés par git) ; instants : `films/margo-cal-cp[-paysage]-cues.js` (séries PROPRES :
  si une voix change, `python scripts/ti-margo-cues.py margo-cal-cp[-paysage] <ep>`).
- Films : `films/margo-cal-cp-<ep>.js` et `films/margo-cal-cp-paysage-<ep>.js`. Sorties : `manim/sorties/margo-cal/<num>-cp-<ep>/`.
- Consignes des filles et durées des WAV : dossier de notes `side-session-notes/local_06fe9108-ca3c-4541-9509-778a680d79aa/`
  (`cp-calcul-consignes-filles.md`, `cp-calcul-durees-wav.json`, avancement `cp-calcul-filles-etat.md`).

## Branchement (à la fin, comme les problèmes CP)
Miniatures gabarit A des 20 shorts (`scripts/miniatures-shorts-grille.py`, clés `margo-cal-cp-<ep>-short`) ; vignettes webp ; R2 `cp/maths/ti-margo/<num>-cp-<ep>/` ;
manifeste : 40 entrées `margo-cal-cp-<ep>[-short]` datées à la suite des dates existantes ; `lib/videos/videos-r2.json` + `bilans-videos.json` PAR CLÉS
(modifs non commitées d'autres sessions : n'ajouter que nos clés) ; coach : `node scripts/brancher-videos-coach.mjs --ecrire --id …` (20 micros).
⛔ Jamais `generer-videos-r2.mjs`, jamais de push, jamais lancer la lecture d'une vidéo, commit PAR CHEMIN.

## État
- [x] 28/11 : liste des 20 micros, script des 40 voix ; validé par Frédéric (« OK, lance »).
- [x] 28/11 ~13 h 30 : socle : 40 JSON de voix, 300 WAV, instants (2 séries), séries, `margo-dessins-cp-calcul.js` contrôlé (image de test).
- [ ] Trois filles (au plus 3 sessions vidéo) : 01 → 07, 08 → 14, 15 → 20 : films → planches -ql → HD sous verrou → planches HD → miniatures sources, commit de leurs films.
- [ ] Branchement (miniatures gabarit A, R2, manifeste, videos-r2 + bilans, coach) et commit par chemin.
