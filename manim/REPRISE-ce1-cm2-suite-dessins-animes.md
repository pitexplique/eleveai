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

### CE1 (session « suites CE1 », 28/11) — ✅ FINI
- [x] 8 WAV + instants ; films `films/ce1-suite.js` (dessins + `filmShortCE1`), `ce1-suite-paysage.js` (`filmSuiteCE1`, rebours 8 s), 4 paysages + 4 shorts ;
  planches -ql regardées et corrigées. Ceintures : continuer, pas blanche ; dix-cent, defi jaune.
- [x] Commit `88056a69e` (voix, films, cues, entrées gabarit A), pas de push.
- [x] 8 HD (15 h 26 → 16 h 49, sous le verrou commun) ; paysages continuer et pas RE-RENDUES à 17 h 02 / 17 h 06 avec le correctif short.js
  (dix-cent, defi et les 4 shorts l'avaient déjà). Planches HD regardées : son (≈ −19,5 dB moyen), compteur 8 s, fin « eleveai.fr ou YouTube @eleveai974 »,
  échelle des ceintures sur une ligne. `_muet.mp4` supprimés.
- [x] Miniatures : gabarit A des 4 shorts (dix-cent corrigée : tableau « 140 240 340 / 350 ou 440 ? » au lieu de « 240 340 ? / +100 ») ;
  paysage pas : « quel est le pas ? » au lieu de « de combien ? ». Vignettes webp des 8 miniatures et des 8 MP4.
- [x] R2 `ce1/maths/suite/0N-<ep>/` (32 fichiers) ; manifeste (8 entrées, pas_avant 11 → 14/09/2027), videos-r2, bilans-videos (mes clés seulement) ;
  coach : 8 lignes `notion_ressources` classe ce1 (`brancher-videos-coach.mjs --ecrire --id …`), vues dans `/api/notion-videos?matiere=maths&classe=ce1`.
  Les liens `/video/ce1-suite-*` marcheront après le prochain push (videos-r2.json). Pas de push.

### CE2 (session « suites CE2 », 28/11)
- [x] 8 WAV + instants, 8 films (`films/ce2-suite*`), planches -ql corrigées ; commit `c2cca44b2`, pas de push.
- [ ] HD (fille « suites CE2 HD », 28/11 après-midi) : script copié dans son scratchpad, lancé, attend le verrou ; miniatures PNG des 8 films FAITES (contrôlées). Branchement à écrire juste avant le commit (dates 15 → 18/09 libres, file au 10/09).
  ⚠ CE1 corrige `short.js` (échelle des ceintures sur une ligne en paysage) : re-rendre TOUTE paysage CE2 dont le MP4 est plus vieux que short.js (continuer, au moins).
  Avant : aucune rendue. Script `C:\Users\FRED\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_975e8403-0bdc-42f2-9d6c-c3955e062d84\suites-ce2-hd.sh` (un film à la fois, journal par film dans le scratchpad de la session mère : changer ce chemin).
  ⛔ VERROU HD COMMUN, UN SEUL fichier : `C:\Users\FRED\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_b3fb1aff-2015-48b3-923f-9601de2506e4\hd-verrou.txt` — s'il existe attendre ; sinon l'écrire (« suites-ce2 <ep> <heure> »), RAM ≥ 2,5 Go, lancer, le SUPPRIMER à la fin même en échec.
- [ ] Planches HD (images ffmpeg, jamais de lecture), miniatures `ti-margo-short.mjs … miniature`, vignettes webp.
- [ ] Branchement : `node "C:\Users\FRED\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_975e8403-0bdc-42f2-9d6c-c3955e062d84rancher-ce2-suite.mjs"` (à blanc ; `--ecrire`), dates 15 → 18/09/2027 (relire la file), grille gabarit A, R2, coach `--id`, API ce2.

### CM1 et CM2 (session « suites CM1-CM2 », 29/11) — outils dans `side-session-notes/local_975e8403-…/suites-cm/`
- [x] 16 WAV + instants (`cm1-suite`, `cm1-suite-paysage`, `cm2-suite`, `cm2-suite-paysage`) ; socle `films/cm1-suite.js` (relit ce2-suite.js, ajoute `nbF` : « 2,5 », « 1 800 000 »),
  `films/cm2-suite.js` (relit cm1-suite.js), `films/cm{1,2}-suite-paysage.js` (relisent ce2-suite-paysage.js : `filmSuiteCE2P`). Consignes des films : `suites-cm/BRIEF.md`.
- Ceintures : CM1 continuer, regle, defi orange ; croissante jaune · CM2 continuer, croissante orange ; regle, defi verte.
- [x] 16 films (`films/cm{1,2}-suite[-paysage]-<ep>.js`) + planches -ql regardées et corrigées ; commit `5e520694d` (voix, films, cues), pas de push.
- [x] 16 HD rendus (4 h 54 → 10 h 27, `hd.sh`), planches HD toutes regardées : propres, son ≈ −19 dB, compte à rebours, fin « eleveai.fr ou sur YouTube @eleveai974 ».
- [x] R2 : `cm1/maths/suite` et `cm2/maths/suite`, 24 fichiers chacun (vidéos, miniatures, vignettes webp).
- [x] Dates YouTube FIXES (décision du chef d'orchestre, 29/11) : CM1 05 → 08/11/2027, CM2 09 → 12/11/2027 (après calcul CE1 09 → 26/10 et multiplication CE1 27/10 → 04/11).
- [x] Manifeste, videos-r2, bilans-videos, grille gabarit A (16 entrées) ; miniatures gabarit A regardées (décimaux séparés par « ; ») ; vignettes webp.
- [x] Coach : à blanc sur `cm1-suite-continuer` (UNE ligne cm1|suite_continuer), puis CM1 (8) et CM2 (8) écrits séparément ;
  `/api/notion-videos` : cm1 = ses 8, cm2 = ses 8 ; Terminale (`terminale-spe`, micro `suite_defi`) garde `terminale-suite-defi`.
- [ ] Ceintures choisies par la session : à faire valider par Frédéric. Rien de poussé.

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
