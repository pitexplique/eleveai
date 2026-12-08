# REPRISE — Ti Margo, FIN DU CE1 (90 micros, 180 vidéos), par lots — commencé le 30/11/2026

Décision du 30/11 (mémoire `priorite-poste1-cp-6e.md`) : le poste 1 finit toutes les micros du CP à la 6e en dessin animé Ti Margo. Pas de planche manga.
Inventaire : `node scripts/inventaire-videos-cm-college.cjs ce1` → 147 micros, 57 finies, 90 sans paysage ni short.
Déjà branchés (ne pas refaire) : calcul CE1, multiplication CE1, suites CE1, problèmes CE1.
Modèles : `REPRISE-ti-margo-problemes-ce1-ce2.md`, `REPRISE-ti-margo-ce1-calcul.md`, mémoire `serie-calcul-ce1-ti-margo.md`.

## Les lots
| Lot | Domaine | Micros | Nb | Script | Séries | Dates YouTube |
|---|---|---|---|---|---|---|
| 1 | Nombres entiers ≤ 1 000 | `ce1_entier_*` | 13 | `SCRIPTS-ti-margo-ce1-nombres.md` | `margo-ent-ce1[-paysage]` | 30/12/2027 → 11/01/2028 (réservé) |
| 2 | Fractions | `ce1_fraction_*` | 13 | `SCRIPTS-ti-margo-ce1-fractions.md` | `margo-fra-ce1[-paysage]` | 22/01 → 03/02/2028 (réservé ; 12/01 → 21/01 = 6e fin) |
| 3 | Longueurs + masses | `ce1_longueur_*`, `ce1_masse_soupeser`, `ce1_masse_comparer` | 11 | `SCRIPTS-ti-margo-ce1-longueurs-masses.md` | `margo-lm-ce1[-paysage]` | 14/02 → 24/02/2028 (réservé) |
| 4 | Durées + ordinaux | `ce1_duree_*` (8), `ce1_ordinal_*` (5) | 13 | `SCRIPTS-ti-margo-ce1-durees-ordinaux.md` | `margo-do-ce1[-paysage]` | 25/02 → 08/03/2028 (réservé) |
| 5 | Repérage + droites et segments | `ce1_espace_*`, `ce1_reperage_*`, `ce1_droite_*` | 13 | `SCRIPTS-ti-margo-ce1-reperage-droites.md` | `margo-rd-ce1[-paysage]` | 18/03 → 30/03/2028 (réservé 04/12 ; 09/03 → 17/03 = 6e lot 3) |
| 6 | Figures planes et angles | `ce1_figure_*` (7), `ce1_angle_*` (3) | 10 | `SCRIPTS-ti-margo-ce1-figures-angles.md` | `margo-fa-ce1[-paysage]` | 09/04 → 18/04/2028 (BRANCHÉ 06/12, 5adb7fbd9 ; 31/03 → 08/04 = 6e lot 4) |
| 7 | Solides + algorithmique | `ce1_solide_*`, `ce1_algo_*` | 10 | | | |
| 8 | Données | `ce1_donnees_*` | 7 | | | |

Les dates sont FIXES : lire et écrire `side-session-notes/local_06fe9108-…/dates-youtube-reservees.md` AVANT de brancher
(le CP fin a pris 02/12 → 29/12/2027 le 30/11 ; d'autres séries peuvent réserver entre deux lots : relire le fichier à chaque lot).

## La chaîne (par lot), comme pour les problèmes CE1-CE2
1. Voix dans `manim/SCRIPTS-ti-margo-ce1-<domaine>.md` → collées EN ENTIER à Frédéric → STOP jusqu'à son « go ».
2. JSON `manim/voix/margo-<abr>-ce1-<ep>-{paysage,short}.json` (adapter `side-session-notes/local_fff498f8-…/prob/md2json.py`),
   WAV : `powershell -NoProfile -File scripts/generer-voix.ps1 -Fichier <json> -Debit -6`, instants `python scripts/ti-margo-cues.py <série> <ep>`.
3. Socle commité PAR CHEMIN (JSON, WAV, cues, séries `films/<série>.json`, dessins communs).
4. Filles par paquets (4-6 micros chacune), relève à 65-70 % de contexte ; consignes et état dans `side-session-notes/local_fff498f8-…/ce1-fin/`.
5. HD : UNE à la fois sur tout le poste, sous le verrou noclobber `side-session-notes/local_b3fb1aff-…/hd-verrou.txt` ; rien sous 2,5 Go libres.
   Relecture image par image (compteur visible, rien de rogné), miniatures gabarit A des shorts.
6. Branchement : vignettes, R2 `ce1/maths/ti-margo/<num>-ce1-<ep>/`, manifeste + videos-r2 + bilans en « index = HEAD + nos clés »,
   puis `node scripts/brancher-videos-coach.mjs --ecrire --id …` (notion_ressources). Prévenir le chef d'orchestre (local_fff498f8).
7. Pendant le rendu d'un lot, écrire les voix du suivant.

## État
- [x] 30/11 : inventaire, 8 lots définis, voix du lot 1 écrites (39 questions : 13 A / 13 B / 13 C, vérifié par script), SOUMISES à Frédéric.
  Plage YouTube du lot 1 réservée : 30/12/2027 → 11/01/2028. ⛔ Aucun WAV ni rendu avant son « go ».
- [x] 30/11 : lot 1 « go » de Frédéric. Socle 9298e9402 (26 JSON, 195 WAV, instants, séries `margo-ent-ce1[-paysage]`).
  Notes, consignes, durées, hd.sh, md2json-ent.py : `side-session-notes/local_fff498f8-…/ce1-fin/`.
- [ ] Lot 1 : trois filles (01-04, 05-08, 09-13) PROPOSÉES en cartes (l'app refusait de les lancer : 5 sessions déjà au travail) :
  task_023e36f3, task_fb7ab6b0, task_56e03439 → Frédéric les lance d'un clic, ou la mère `start_session` avec `proposal_id`.
  ↳ 30/11 16 h : filles 01-04 (local_7c5688f0) et 05-08 (local_3187c942) AU TRAVAIL ; 09-13 (local_12c365a3) EN PAUSE (2 filles au plus),
    à relancer quand l'une des deux a fini. Mère relevée : local_38684568. Branchement préparé dans `ce1-fin/branchement/`
    (lire_script, extraire, instants, entrees, brancher, finir : copie adaptée de `prob/branchement/` ; R2 `ce1/maths/ti-margo/<num>-ce1-<ep>/`, notion `nombre_entier`).
  Avancement : `ce1-fin/filles-etat-lot1.md`. Puis branchement (recette `prob/reprise-mere.md` § Branchement, scripts `prob/branchement/`).
- [x] 01/12 04 h : LOT 1 FINI ET BRANCHÉ. 26/26 HD relues (correctifs 19f666fb0, eb8c9d82b, b778f6703, ecfcb7439, HD refaites et relues ;
  13 défi a8bbfe261 par la relève 09-13). Gabarit A des 13 shorts, 26 vignettes, R2 `ce1/maths/ti-margo/01-ce1-denombrer` → `13-ce1-defi`
  (78 fichiers, `rclone check` sans différence). Manifeste + videos-r2 + bilans + grille : 26 clés `margo-ent-ce1-<ep>[-short]`, dates 30/12/2027 → 11/01/2028.
  Coach : 26 lignes notion_ressources (`brancher-videos-coach.mjs --ecrire`). Rien poussé.
- [x] 30/11 : voix du lot 2 (fractions, 13 micros, 13 A / 13 B / 13 C) écrites, SOUMISES à Frédéric. ⛔ Aucun WAV avant son « go ».
  Ensuite : adapter `ce1-fin/md2json-ent.py` (script fractions, préfixe `margo-fra-ce1`), voix.sh, séries, socle, filles.
- [x] 01/12 : lot 2 « go » de Frédéric. Socle (26 JSON, 195 WAV ignorés, instants, séries `margo-fra-ce1[-paysage]`, sorties `manim/sorties/margo-fra/`,
  dessins communs `films/margo-dessins-ce1-fractions.js` : fractionE EMPILÉE, disquePartsE, bandePartsE, grillePartsE).
  Outils : `ce1-fin/md2json-fra.py`, `voix-fra.sh`, `durees-wav-fra.json`, `consignes-filles-lot2.md` ; avancement `filles-etat-lot2.md`.
- [x] 02/12 14 h : LOT 2 FINI ET BRANCHÉ, commit c4cede0d6. 26/26 HD relues (mise en page des cartes 71579662e et 97e1a8dbd, 11 HD refaites et relues).
  Gabarit A des 13 shorts, 26 vignettes, R2 `ce1/maths/ti-margo/01-ce1-partage` → `13-ce1-fraction-defi` (78 fichiers, `rclone check` sans différence).
  Manifeste + videos-r2 + bilans + grille : 26 clés `margo-fra-ce1-<ep>[-short]`, dates 22/01 → 03/02/2028. Coach : 26 lignes notion_ressources. Rien poussé.
- [x] 02/12 : voix du lot 3 (longueurs + masses, 11 micros, 11 A / 11 B / 11 C vérifié par script) écrites (f2c37b305), SOUMISES à Frédéric.
  YouTube 14/02 → 24/02/2028 réservé. Mère du lot 3 : local_38684568 (relève).
- [x] 02/12 : lot 3 « go » de Frédéric. Socle 58858b978. Filles lm-ce1-01-06 (local_cba6608c) et lm-ce1-07-11 (local_93942255) lancées ; avancement `ce1-fin/filles-etat-lot3.md`.
- [x] 03/12 3 h 55 : épisodes 01-09 (longueurs) BRANCHÉS, commit 8502dcfda. 18 HD relues 4 fois (4e passe 30746d76f contrôlée aux instants retouchés).
  Manifeste + videos-r2 + bilans + grille : 18 clés `margo-lm-ce1-<ep>[-short]`, dates 14/02 → 22/02/2028. R2 `ce1/maths/ti-margo/01-ce1-unites` → `09-ce1-longueur-defi`
  (54 fichiers, `rclone check` sans différence). Coach : à blanc seulement (18 à brancher, 0 conflit) → `--ecrire` APRÈS le push de Frédéric.
- [x] 03/12 : coach 01-09 ÉCRIT après le push 5f454071b (18 lignes notion_ressources, liens /video, R2 et /coach/serie en 200).
- [x] 03/12 4 h 45 : épisodes 10 soupeser (332767428 + 312db7aaa) et 11 masses (ac5e3796c + f1b1f7558) écrits, HD relues (2 retouches refaites), BRANCHÉS 5c66c122a.
  R2 `10-ce1-soupeser`, `11-ce1-masses` (12 fichiers, 0 différence) ; dates 23/02 et 24/02/2028. LOT 3 COMPLET (22/22). Rien poussé.
  ⚠ Coach : les micros ce1_masse_soupeser et ce1_masse_comparer ont déjà une vidéo (cp-masse-comparer, ce2-masse-comparer) : le script n'y touche pas.
  ✅ DÉCIDÉ par Frédéric (03/12) : « Oui, CE1 à la place ». ⏳ À FAIRE SEULEMENT APRÈS le prochain push (sur son ordre), Vercel en success et
  /video/margo-lm-ce1-soupeser[-short], /video/margo-lm-ce1-masses[-short] en 200 : dans notion_ressources, remplacer les lignes cp-masse-comparer
  et ce2-masse-comparer des micros CE1 ce1_masse_soupeser et ce1_masse_comparer SEULEMENT (ne pas toucher les micros CP et CE2), puis écrire le coach
  de 10-11 et tester les liens. NB : `brancher-videos-coach.mjs --remplacer` ne les marque pas « ↻ » (essai à blanc du 03/12) : vérifier, sinon une
  mise à jour ciblée de ces 4 lignes. Le chef d'orchestre réveille la session après le push.
- [x] 04/12 : coach 10-11 ÉCRIT après le push c441bc694 (« CE1 à la place ») : les 4 lignes notion_ressources CE1 des micros ce1_masse_soupeser
  (cp-masse-comparer[-short] → margo-lm-ce1-soupeser[-short]) et ce1_masse_comparer (ce2-masse-comparer[-short] → margo-lm-ce1-masses[-short])
  mises à jour par id (mise à jour ciblée, `--remplacer` ne les prenait pas) ; micros CP et CE2 intactes. /video (4), /coach/serie (2) et MP4 R2 (4) en 200.
  Reste dans le manifeste : les « aussi » de cp-/ce2-masse-comparer vers ces micros CE1 (le script les affiche « occupée, non touchée », sans effet) ;
  à retirer un jour où le manifeste n'a pas de modifs non commitées des autres. LOT 3 COMPLET, coach compris.

- [x] 03/12 : voix du lot 4 (durées + ordinaux, 13 micros, 39 questions : 13 A / 13 B / 13 C vérifié par script) écrites, SOUMISES à Frédéric.
  Épisodes : 01 heure, 02 aiguilles, 03 matin-soir, 04 heures-minutes, 05 duree-ecoulee, 06 ajouter-durees, 07 calendrier, 08 duree-defi,
  09 ordinaux, 10 rang, 11 file, 12 devant, 13 motif (dossiers R2 `<num>-ce1-<ep>` libres, vérifié). YouTube 25/02 → 08/03/2028 réservé.
- [x] 03/12 : lot 4 « go » de Frédéric. Socle d88d6b5a5 (26 JSON, 195 WAV ignorés, instants, séries `margo-do-ce1[-paysage]`, sorties `manim/sorties/margo-do/`,
  dessins communs `films/margo-dessins-ce1-temps.js` : horlogeDO, friseDO, calendrierDO, semaineDO, rangDO, testés en capture).
  Outils : `ce1-fin/md2json-do.py`, `voix-do.sh`, `durees-wav-do.json`, `consignes-filles-lot4.md` ; avancement `filles-etat-lot4.md`.
  Filles : do-ce1-01-06 et do-ce1-07-13 (2 au plus pour la série).
- [x] 03/12 15 h 50 : LOT 4 FINI ET BRANCHÉ, commit ca0ef1695. 26/26 HD relues 3 fois (notes `ce1-fin/relecture-do/`) ; correctifs 8939e709a, fb442fcf2,
  54391f012, 075722fb7, e1a1e68c8, e71cbeadf, 21f13ac87, de004a6f7, 6bc5aa7e3 (27 HD refaites, toutes relues). Gabarit A des 13 shorts, 26 vignettes,
  R2 `ce1/maths/ti-margo/01-ce1-heure` → `13-ce1-motif` (78 fichiers, `rclone check` sans différence). Manifeste + videos-r2 + bilans + grille :
  26 clés `margo-do-ce1-<ep>[-short]`, dates 25/02 → 08/03/2028. Outils : `ce1-fin/branchement-do/` (LISEZMOI.md). Rien poussé.
  ⏳ Coach : À BLANC seulement (26 à brancher, 0 conflit). APRÈS le push de Frédéric (Vercel en success, /video/margo-do-ce1-heure en 200) :
  `node scripts/brancher-videos-coach.mjs --ecrire --id margo-do-ce1-heure,margo-do-ce1-heure-short,…` (les 26 clés), puis tester les liens.
  Gardés (script validé) : 3 choix chiffrés rangés dans l'ordre (08 Q2 « 16 h, 14 h, 4 h », 08 short, 11 short « 2, 5, 7 ») ; à éviter aux lots suivants.
- [x] 04/12 : coach du lot 4 ÉCRIT après le push c441bc694 (26 lignes notion_ressources) ; /video/margo-do-ce1-* (26) et /coach/serie en 200, MP4 R2 en 206. LOT 4 COMPLET.
⛔ Jamais de push, jamais `generer-videos-r2.mjs`, jamais lancer la lecture d'une vidéo, commit PAR CHEMIN.
- [ ] 04/12 : lot 5 repérage + droites, voix écrites (`SCRIPTS-ti-margo-ce1-reperage-droites.md`, 39 questions : 13 A / 13 B / 13 C, vérifié par script),
  SOUMISES à Frédéric. YouTube réservé 18/03 → 30/03/2028. ⛔ Aucun WAV ni rendu avant son « go ».
- [ ] 05/12 : voix du lot 6 écrites, SOUMISES à Frédéric. ⛔ Aucun JSON/WAV/rendu avant son go.
  `SCRIPTS-ti-margo-ce1-figures-angles.md`, 30 questions : 10 A / 10 B / 10 C, vérifié par script (aucun doublon de choix, aucun trio chiffré rangé).
  Épisodes : 01 figures, 02 triangle-rectangle, 03 decrire, 04 angle-droit, 05 aigu-obtus, 06 code, 07 proprietes, 08 construire,
  09 compas, 10 figure-defi (dossiers R2 `<num>-ce1-<ep>` libres, vérifié). Séries `margo-fa-ce1[-paysage]` libres. YouTube 09/04 → 18/04/2028 réservé (proposé).
- [x] 06/12 : lot 6, Frédéric : on continue (via le chef). Choix de la mère eb0ebe86e (section en tête du script, à présenter à Frédéric) :
  1. pas de « rayon », « diamètre » ni [AB] : gardé ; 2. épisode 10 Q2 : piège « la grande dalle est un rectangle, pas un carré » SUPPRIMÉ →
  devinette directe « 4 côtés égaux et 4 angles droits : quelle dalle ? » (A carré, B rectangle, C triangle rectangle ; toujours A),
  « un carré est un rectangle spécial » retiré de la paysage ; 3. tapis en mètres (07) : gardé ; 4. short 01 (carré sur la pointe) : gardé.
  Vérifié 30 questions, 10 A / 10 B / 10 C, 0 erreur. Socle 51555e340 : 20 JSON, 150 WAV (ignorés), instants (2 × 10 épisodes),
  séries `margo-fa-ce1[-paysage]` (sorties `manim/sorties/margo-fa/<num>-ce1-<ep>/`), dessins communs `films/margo-dessins-ce1-figures.js`
  (figureFA, rectPtsFA, triRectPtsFA, cercleFA, codeFA, angleFA, equerreFA, compasFA, coteFA, marqueFA ; testés sans navigateur seulement).
  Outils : `ce1-fin/md2json-fa.py`, `voix-fa.sh`, `durees-wav-fa.json`, `ql-fa.sh`, `consignes-filles-lot6.md` ; avancement `filles-etat-lot6.md`
  (2 filles proposées : 01-05 et 06-10). R2 prévu `ce1/maths/ti-margo/<num>-ce1-<ep>/`.
- [x] 06/12 19 h 45 : lot 6 FINI ET BRANCHÉ EN LOCAL, commit 5adb7fbd9 (pas poussé). 20 HD relues 3 à 4 fois, toutes définitives
  (correctifs du jour : 8ba5b19d0, 8e2e1180e, 30ce39e04, 564648735, fb19b799b, a7079b62b, 79ff8c749, 994c1ef0c, 73928d2c8 (titre « Ce que tu as appris »
  remonté sur 9 paysages), 3da537c01 (fin des paysages : poing de Ti Margo dégagé), 7e02e39ae, 4625077ed, 21802b354, ec2d5d477, da04554c4, 717472ded,
  2afe812b9, ba6d3842a). Gabarit A des 10 shorts (choix raccourcis 02 « 2 triangles rectangles », 04 « sur le coin »), 20 vignettes,
  R2 `ce1/maths/ti-margo/01-ce1-figures` → `10-ce1-figure-defi` (60 fichiers, 0 différence). Dates 09/04 → 18/04/2028.
  Coach : `--ecrire` APRÈS le push (outils `ce1-fin/branchement-fa/`). Relectures : `ce1-fin/relecture-hd-fa.md`.
- [ ] 08/12 : LOT 7 (le dernier) solides (6) + données (7) + algorithmique (4) : voix écrites `SCRIPTS-ti-margo-ce1-solides-donnees-algo.md`
  (51 questions : 17 A / 17 B / 17 C, vérifié par script : aucune lettre répétée dans une paysage, aucun doublon, aucun trio chiffré rangé), SOUMISES à Frédéric.
  Épisodes 01 solides … 17 algo-defi (dossiers R2 `<num>-ce1-<ep>` libres, vérifié). Séries `margo-sda-ce1[-paysage]` libres.
  YouTube 29/04 → 15/05/2028 réservé. ⛔ Aucun JSON/WAV/rendu avant son « go ».
