# REPRISE — Suites de nombres CE1 → CM2 en dessin animé (32 vidéos : 16 paysages + 16 shorts), 28/11/2026

Demande (chef d'orchestre pour Frédéric, 28/11) : aucune vidéo pour les suites CE1, CE2, CM1, CM2. Ti Margo, d'un seul trait
depuis la série CP (`manim/REPRISE-cp-suite-dessins-animes.md`), un cran plus haut à chaque classe :
CE1 ≤ 1 000, pas 2/5/10/100 · CE2 ≤ 10 000, règles +, −, ×2, croissante · CM1 décimaux simples, grands nombres, ×, ÷2 · CM2 millions, décimaux fins, ×3, ÷10, règle en deux étapes, rang lointain.

## Micros → épisodes (R2 `<classe>/maths/suite/<num>-<ep>/`, ids `<classe>-suite-<ep>` et `<classe>-suite-<ep>-short`)
| classe | notion coach | 01 | 02 | 03 | 04 |
|---|---|---|---|---|---|
| CE1 | `suite_nombre` | continuer (`ce1_suite_continuer`) | pas (`ce1_suite_pas`) | dix-cent (`ce1_suite_10_100`) | defi (`ce1_suite_defi`) |
| CE2 | `suite_nombre` | continuer (`ce2_suite_continuer`) | regle (`ce2_suite_regle`) | croissante (`ce2_suite_croissante_decroissante`) | defi (`ce2_suite_defi`) |
| CM1 | `suite` | continuer (`suite_continuer`) | regle (`suite_regle`) | croissante (`suite_croissante_decroissante`) | defi (`suite_defi`) |
| CM2 | `suite` | continuer | regle | croissante | defi |

⚠️ CM1, CM2 et Terminale (`terminale-suite-defi`) partagent les MÊMES microId : au branchement, vérifier comment
`brancher-videos-coach.mjs` / `notion_ressources` filtrent la classe, tester UNE ligne avant d'écrire les autres.

## Fichiers
- Voix : `manim/voix/<classe>-suite-<ep>-{paysage,short}.json` (32 fichiers).
- Films (à écrire) : `prototypes/ti-margo/films/<classe>-suite*.js` / `.json` (relire `cp-suite*.js` SANS les modifier).

## Bonnes réponses (par classe : 12 questions, 4 A / 4 B / 4 C ; paysage Q1, Q2 · short)
- CE1 : continuer C, A · B — pas B, C · A — dix-cent A, B · C — defi A, C · B
- CE2 : continuer A, C · B — regle B, A · C — croissante C, B · A — defi B, C · A
- CM1 : continuer B, A · C — regle C, B · A — croissante A, C · B — defi A, B · C
- CM2 : continuer C, B · A — regle A, C · B — croissante B, A · C — defi C, A · B
QCM CP → CM2 : 8 s de compte à rebours (règle du 28/11). La Réunion : 1 fois sur 32 (CM1 defi, Piton des Neiges).

## Organisation après validation
Au plus 2 sous-sessions en même temps (une par classe), chacune n'écrit que ses fichiers ; UNE seule HD à la fois sous `hd-verrou.txt`.

## État
- [x] 28/11 : 32 voix écrites, collées à Frédéric : « VOIX VALIDÉES » (28/11). Ne plus changer leur texte sans son accord.
- Sous-sessions : une par classe, 2 au plus en même temps (CE1 + CE2 d'abord, puis CM1, CM2).
- [ ] WAV, instants, films, planches -ql.
- [ ] HD sous verrou, planches HD, miniatures gabarit A, vignettes webp.
- [ ] R2, manifeste, videos-r2 + bilans (mes clés seulement), coach (test d'une ligne CM1/CM2 d'abord), commit par chemin, pas de push.

### CE1 (session « suites CE1 », 28/11)
- [x] 8 WAV + instants ; films `films/ce1-suite.js` (dessins + `filmShortCE1`), `ce1-suite-paysage.js` (`filmSuiteCE1`, rebours 8 s), 4 paysages + 4 shorts ;
  planches -ql regardées et corrigées. Ceintures : continuer, pas blanche ; dix-cent, defi jaune.
- [x] Commit `88056a69e` (voix, films, cues, entrées gabarit A), pas de push.
- [ ] HD : en cours depuis 15 h 26 par `hd.sh` (copie : dossier de notes `local_975e8403-…/suites-ce1/hd.sh`) : un film à la fois, verrou rendu après chaque film,
  puis `… miniature`. ⛔ VERROU HD COMMUN À TOUT LE POSTE, UN SEUL fichier :
  `C:\Users\FRED\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_b3fb1aff-2015-48b3-923f-9601de2506e4\hd-verrou.txt`
  (s'il existe : attendre ; sinon l'écrire, RAM ≥ 2,5 Go, lancer, le SUPPRIMER à la fin même en cas d'échec).
- [ ] Planches HD regardées (son, compteur 8 s, fin « eleveai.fr ou YouTube @eleveai974 »), puis `python scripts/miniatures-shorts-grille.py ce1-suite --planche`
  (APRÈS le manifeste : le script y lit le chemin des miniatures), vignettes webp (comme cp-suite).
- [ ] Branchement : `python <notes>/suites-ce1/brancher.py ecrire` (8 entrées manifeste datées à la suite de la file, videos-r2, bilans-videos : mes clés seulement) ;
  commit : `git diff --cached --name-only` vide, `brancher.py indexer` (index = HEAD + mes clés), `git add` de la REPRISE si voulu, `git commit` SANS chemins.
  R2 `scripts/r2-videos.ps1 -Rclone "copy manim/sorties/ce1/maths/suite R2:ce1/maths/suite"` ; coach `node scripts/brancher-videos-coach.mjs --ecrire --id …` ;
  vérifier `/api/notion-videos?matiere=maths&classe=ce1`. `bilans-notions.json` ne dépend pas du manifeste : n'y rien toucher.

### CE2 (session « suites CE2 », 28/11)
- [x] 8 WAV + instants, 8 films (`films/ce2-suite*`), planches -ql corrigées ; commit `c2cca44b2`, pas de push.
- [ ] HD (fille « suites CE2 HD », 28/11 après-midi) : script copié dans son scratchpad, lancé, attend le verrou ; miniatures PNG des 8 films FAITES (contrôlées). Branchement à écrire juste avant le commit (dates 15 → 18/09 libres, file au 10/09).
  ⚠ CE1 corrige `short.js` (échelle des ceintures sur une ligne en paysage) : re-rendre TOUTE paysage CE2 dont le MP4 est plus vieux que short.js (continuer, au moins).
  Avant : aucune rendue. Script `C:\Users\FRED\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_975e8403-0bdc-42f2-9d6c-c3955e062d84\suites-ce2-hd.sh` (un film à la fois, journal par film dans le scratchpad de la session mère : changer ce chemin).
  ⛔ VERROU HD COMMUN, UN SEUL fichier : `C:\Users\FRED\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_b3fb1aff-2015-48b3-923f-9601de2506e4\hd-verrou.txt` — s'il existe attendre ; sinon l'écrire (« suites-ce2 <ep> <heure> »), RAM ≥ 2,5 Go, lancer, le SUPPRIMER à la fin même en échec.
- [ ] Planches HD (images ffmpeg, jamais de lecture), miniatures `ti-margo-short.mjs … miniature`, vignettes webp.
- [ ] Branchement : `node "C:\Users\FRED\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_975e8403-0bdc-42f2-9d6c-c3955e062d84rancher-ce2-suite.mjs"` (à blanc ; `--ecrire`), dates 15 → 18/09/2027 (relire la file), grille gabarit A, R2, coach `--id`, API ce2.

## Correctif gabarit `prototypes/ti-margo/short.js` (28/11, ~17 h 20) : échelle des ceintures sur UNE ligne en paysage
Défaut : en paysage, `cp-entier-paysage.js` réduit `#echelle` à 800 px ; 6 × 96 + 150 + 6 × 14 = 810 px > 754 utiles → la ceinture noire passait à la ligne.
Correctif : les 7 ceintures sont dans `#rangCeintures` (flex, `nowrap`), elles rétrécissent un peu si la place manque. Shorts inchangés (contrôlé sur `ce2-suite continuer`).
Toute paysage Ti Margo rendue AVANT ce correctif a le défaut. À RE-RENDRE EN HD une fois les suites finies, sous le verrou commun, une à la fois
(puis remplacer sur R2 au même chemin ; manifeste et coach inchangés) :
- CP nombres entiers (`cp-entier-paysage` / `cp-entier2-paysage`) : 12 paysages, `cp/maths/entier/01-denombre` → `12-defi`.
- CP suites (`cp-suite-paysage`) : 5, `cp/maths/suite/01-avant` → `05-defi`.
- Problèmes Ti Margo (`margo-pb-cp-paysage`, `margo-pb-ce1-paysage`) : 10, `margo-pb/01-cp-identifier` → `10-ce1-defi` (+ copies `cp/maths/ti-margo/01` → `07`).
- Monnaie Idriss (`idriss-paysage`) : 23, `idriss/01-cp-additif` → `23-ce2-defi`.
- Calcul CP (`margo-cal-cp-paysage`) : celles rendues avant 17 h 20 : 01, 02, 04, 05, 08, 09, 10, 11, 15, 16, 17, 18, 19 (les suivantes ont le correctif).
- Suites : CE1 `continuer`, `pas` ; CE2 `continuer` (ces sessions les re-rendent elles-mêmes avant branchement).
