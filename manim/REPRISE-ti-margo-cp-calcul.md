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
- [ ] 28/11 ~13 h 40 : trois filles lancées (margo-cal-01-07 local_88e18053, margo-cal-08-14 local_8806a844, margo-cal-15-20 local_db7f72ca) : 01 → 07, 08 → 14, 15 → 20 : films → planches -ql → HD sous verrou → planches HD → miniatures sources, commit de leurs films.
  - 08 → 14 (local_8806a844, relais à 91 %) : FAIT = films 08-12 (short + paysage) contrôlés -ql, commités bc15d08d4 ; HD 08 short, 08 paysage (re-rendue après correction), 09 short. RESTE = 13 moitie et 14 plus-moins à écrire ; HD 09 paysage (en cours), 10-12 short + paysage, 13-14 ; planches HD 08 paysage et 09 short à revoir ; miniatures sources ; commit final. Verrou HD NON libéré : tenu par la file HD en arrière-plan (09 paysage → 12 paysage), qui le libère seule. Relais : margo-cal-08-14-b (local_7397f340).
  - 08 → 14, relève (local_9c71fba4, relais à 65 %, ~14 h 35) : FAIT = 13 moitie et 14 plus-moins écrits (short + paysage), -ql vus et corrigés, commit 0dba4f8ee ; 09 short et 09 paysage corrigés (0dba4f8ee, ee37a3e5d) ; planches HD vues : 08 paysage OK, 09 short/paysage → corrigés, 10 short OK. RESTE = HD en file (10 paysage → 12, 13, 14, reprises 09 short + paysage), planches HD à regarder, miniatures sources des 14 films, état final. File HD : scratchpad 0a8d2e13…/file.sh (file.txt, faits.txt, hd-planche-*.png).
- [ ] 28/11 15 h 40 (mère) : 25 HD sur 40 rendues et à jour ; reste en file (une fois chacune) 03, 06, 07, 13, 14, 20 (s + p), 05 s, 12 s + p,
  reprises 05 p (mare agrandie, aa54d1bcd), 09 s + p, 10 p, 11 p, 19 p. Détail des 3 files + prompt de reprise :
  `side-session-notes/local_06fe9108-…/cp-calcul-reprise-branchement.md`.
- [ ] 28/11 ~16 h (relève de la mère, local_13a9fe4d) : verrou HD resté posé SANS rendu de 15 h 35 à 15 h 48 (trap de hd.sh 01-07 non joué) → libéré ;
  garde en arrière-plan (scratchpad `garde.sh` : libère un verrou orphelin, rien qui tourne pendant 2 min). Planches HD vues : 02 s/p, 11 s, 16 p, 17 p, 18 p, 19 s →
  corrigés 19 s (barres du défi qui rebondissaient sur « 40 − 1 ») et 16 p (« ? » et rond 60 qui touchaient le livre), commit 6098d56b1, HD ajoutées en file 08-14.
  Miniatures gabarit A faites pour 16 shorts (`dessine()` en direct, planche `manim/sorties/margo-cal/planche-miniatures-shorts.png`) ; restent 03, 06, 07, 20
  (sources après leur HD) et 05 (file.sh refait sa source après la HD → refaire le gabarit).
- [x] 29/11 ~05 h 45 (relève n° 2, local_5705d038) : ✅ SÉRIE FINIE ET BRANCHÉE. 40 HD à jour, planches HD toutes vues ; dernières corrections
  (commits par chemin, HD refaites une fois) : 09 p « ça augmente ?/ça diminue ? » collées (10b421579), 11 p « 4 baissés » agrandi (d77e4e8af),
  12 p titre/formule/barres desserrés (e2a2d500e), 02 p bandeau du « − » vide (f71681432), 14 s HD refaite (numéros des marches agrandis).
  Miniatures gabarit A des 20 shorts ; vignettes webp ; R2 `cp/maths/ti-margo/<num>-cp-<ep>/` : 120 fichiers, `rclone check` 0 différence
  (copie aussi dans `manim/sorties/cp/maths/ti-margo/`) ; manifeste : 40 entrées `margo-cal-cp-<ep>[-short]` datées 15/09 → 04/10/2027
  (après les suites CE1 au 14/09) ; videos-r2 + bilans-videos + `scripts/miniatures-shorts-grille.json` (nos clés seulement) ;
  coach : 40 lignes notion_ressources (20 micros) ; 29/11, décision de Frédéric (« on met Ti Margo ») : sur cp_calcul_complements_10,
  la ligne de `cp-famille-coccinelle` pointe maintenant vers la paysage Ti Margo (la coccinelle reste sur R2 et YouTube). RIEN de poussé (Frédéric décide).
- [x] Branchement PRÊT et testé à blanc (scripts `side-session-notes/local_06fe9108-…/branchement-cal/`, manifeste daté 11/09 → 30/09/2027) :
  miniatures gabarit A, vignettes, R2, `brancher.py --ecrire`, coach, commit par chemin.
