# Reprise : FINIR LA 6e en vidéo (série « 6e fin », poste 1, à partir du 30/11/2026)

Mère : session « 6e fin », lancée par le chef d'orchestre `local_fff498f8`. Décision du 30/11 : le poste 1 finit le CP → 6e (mémoire `priorite-poste1-cp-6e.md`), PAS de planche manga. Rien n'est poussé.

## Règle de la 6e
- **Paysage = vidéo Manim normale** (méthode, 2 questions-pauses de 5 s, piège, défi corrigé, « Ce que tu as appris »).
- **Short = dessin animé Ti Margo** (règle du 09/11 : dessin animé jusqu'à la 5e ; la paysage en dessin animé ne concerne que CP → CM2). 1 question-pause de 3 s, ceinture blanche, question en commentaire.
- Fin de toute vidéo : « Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! » (`manim/fin_commune.py`).
- Voix validées par Frédéric AVANT tout WAV ; 1 HD à la fois (verrou noclobber `side-session-notes/local_b3fb1aff-…/hd-verrou.txt`), ≥ 2,5 Go libres ; commit PAR CHEMIN ; jamais de push.

## ⚠️ Le vrai reste (l'inventaire surcompte)
`node scripts/inventaire-videos-cm-college.cjs 6e` annonce 71 paysages + 68 shorts, mais il ignore les `aussi.microId` du manifeste (24 micros 6e couvertes par des vidéos CE2 → CM2, voir `REPRISE-6e-perimetre-aire-longueurs.md`). **Vrai reste : 55 paysages + 54 shorts** (script : copie de l'inventaire qui ajoute les `aussi` ; à refaire au besoin, 15 lignes).

## Les lots (ordre : géométrie de la période déc.-janv. d'abord ; aucun chapitre 6e n'est déclaré dans `lib/notion-du-jour.ts` → à confirmer avec Frédéric)
| Lot | Micros | Vidéos | État |
|---|---|---|---|
| 0 | Durées 6e : `duree_calculer`, `duree_decimale`, `duree_probleme` (P + S), `duree_defi` (P), `duree_convertir` (P par `aussi` du 5e `5e-conversion-duree`, à revoir à l'œil) | 5 P + 3 S | voix VALIDÉES le 17/11 (`manim/voix/6e-duree-temps-*.json`, RECAP-durees-cp-6e) ; la série Durées s'est arrêtée au CE1 : à produire ici (commun `manim/scripts/cp/duree_commun.py`) |
| 1 | `distance_definition`, `distance_milieu`, `distance_inegalite`, `distance_defi` ; `cercle_vocabulaire`, `cercle_ensemble`, `cercle_distance`, `cercle_proportionnel`, `cercle_perimetre`, `cercle_defi` | 10 P + 10 S | ✅ voix VALIDÉES par Frédéric le 30/11 (« Go, lance le lot 1 ») ; ✅ WAV (Julie −6) dans `public/sons/6e-distance-*`, `6e-cercle-*` ; dates réservées 12/01 → 21/01/2028 ; production par 2 filles (voir plus bas) |
| 2 | médiatrice (5 : definition, construire, propriete, probleme, defi), bissectrice (4 : definition, construire, probleme, defi), `angle_relations` | 10 + 10 | ✅ voix VALIDÉES par Frédéric le 01/12 (« go ») : `manim/voix/6e-mediatrice-*.json`, `6e-bissectrice-*.json`, `6e-angle-relations*.json`, récap `RECAP-6e-fin-lot2.md` ; dates réservées 04/02 → 13/02/2028 (M1..M5, B1..B4, A1 : une paire par jour) ; production par la session « Relève 6e fin, lot 2 » |
| 3 | cercle circonscrit (3), symétrie axiale (6 : reconnaitre, axe, point, figure, propriete, defi) | 9 + 9 | à écrire |
| 4 | quadrilatères figure (4) + propriétés (5) | 9 + 9 | à écrire |
| 5 | algorithmique (6), algèbre (barres, inconnues, motif, defi) | 10 + 10 | à écrire |
| 6 | `entier_calcul_pose_defi`, `fraction_quotient` (P + S), `aire_longueur_convertir` (short seul) | 2 + 3 | à écrire |

## Lot 1 : choix faits
- Métiers (5 filles, 5 garçons) : Léa géomètre, Nora urbaniste, Malik livreur à vélo, Noah télépilote de drone ; Jade pizzaïola, Hugo agriculteur, Maëlle éleveuse de chèvres, Sami mécanicien, Lina pâtissière, Yohan travaux publics. À marquer `V` dans `lib/matrice/metiers-college.ts` (ajouter livreur, pizzaïola, agriculteur, éleveuse, travaux publics) APRÈS validation.
- Ceintures : verte ; bleue pour les deux défis ; shorts blancs.
- Bonnes réponses (graine 3011) : 10 A, 10 B, 10 C, jamais deux fois la même lettre de suite dans une paysage.
- Réunion : une seule mention (villages Saint-Pierre / Le Tampon / Saint-Joseph, repris de la banque) sur 20 voix.
- Voix : les écritures (AB), [AB], AB sont DITES « avec des parenthèses / avec des crochets / sans rien autour » ; l'écran les écrit.
- Centres proposés (9-11 ans) : histoire-geographie, transports, technologie-ia, cuisine, nature-ecologie, animaux, sport, jeux-defis ; vérifier `node scripts/verifier-centres-age.mjs` avant le manifeste.

## Chaîne après le « go » (modèle : `REPRISE-6e-perimetre-aire-longueurs.md`)
1. Socle commité : `manim/scripts/6e/distance_6e_commun.py`, `cercle_6e_commun.py` (sur `aire_6e_commun.py`) ; films `prototypes/ti-margo/films/6e-distance*.js`, `6e-cercle*.js` (chargent `6e-commun.js`).
2. Filles par paquets (5 micros), relève à 65-70 % ; WAV Julie −6 dans `public/sons/<id>[-short]/` ; dry run AUDIT=1 BORDS=1 → aperçu -ql + planche → HD sous verrou → `verifier-bords-video.py` = 0.
3. Miniatures : paysage style cahier ; shorts gabarit A (`scripts/miniatures-shorts-grille.py`), « Dessin animé », titres « … — 6e #Shorts ».
4. Dates FIXES : réserver la plage dans `side-session-notes/local_06fe9108-…/dates-youtube-reservees.md` AVANT de brancher (le 30/11, la dernière réservée finit le 29/12/2027).
5. R2, manifeste + `videos-r2.json` en « index = HEAD + nos clés », coach `brancher-videos-coach.mjs --id … --ecrire`, `notion_ressources`.
6. Prévenir le chef d'orchestre `local_fff498f8` à chaque lot branché.

## Production du lot 1 (30/11)
- Consignes des filles : `side-session-notes/local_fff498f8-…/6e-fin-consignes-filles.md` ; état : `6e-fin-filles-etat.md` (même dossier).
- Fille DISTANCES (4 micros) : socle `manim/scripts/6e/distance_6e_commun.py` + série `prototypes/ti-margo/films/6e-distance*.js`.
- Fille CERCLE (6 micros) : socle `manim/scripts/6e/cercle_6e_commun.py` + série `prototypes/ti-margo/films/6e-cercle*.js`.
- La mère fait : miniatures gabarit A, manifeste (dates 12/01 → 21/01/2028 : D1..D4 puis C1..C6, une paire par jour), fiches YouTube, R2, videos-r2, coach, notion_ressources, matrice métiers `V`.

## ⏭ RELÈVE de la mère (30/11, arrêt à ~62 % sur consigne du chef local_55c55474)
- Filles en cours (2 au plus, consigne du chef) : `6e-fin-distances` = local_cc24c428-5a0e-4675-9d2e-491245825507 ; `6e-fin-cercle` = local_da1e9e45-3c0e-4e74-bc1f-31d3dab0cf32. Leurs rapports arrivent à la session mère d’origine « 6e fin » (celle qui les a lancées) ; à défaut, lire `side-session-notes/local_fff498f8…/6e-fin-filles-etat.md` et `git log -- manim/scripts/6e/distance* manim/scripts/6e/cercle* prototypes/ti-margo/films/6e-distance* prototypes/ti-margo/films/6e-cercle*`.
- Lot 2 (voix médiatrice / bissectrice / angle_relations) : PROPOSÉ en carte `task_1c2b7294` (pas lancé : limite de sessions). Ne le lancer que quand une fille a fini (2 filles au plus).
- ⛔ 30/11 après-midi, NOUVELLE STRATÉGIE HD du chef (`side-session-notes/local_fff498f8…/file-hd/STRATEGIE.md`) : plus de verrou pris par les filles. Chaque HD = une ligne ajoutée à `file-hd/file.txt` (short : `6e-distance <ep> 6e-fin-distances` ; paysage : `6e-distance-paysage <ep> 6e-fin-distances <manim -qh …>` ; idem `6e-cercle`). Le serveur du chef rend tout un à un ; résultats dans `fait.txt` (0 = OK). La fille écrit, met ses lignes dans la file, note son état et S'ARRÊTE. La relève relit et branche quand `fait.txt` est à 0. Priorité de la file : CP → CE1 lot 1 → 6e lot 1. Consigne transmise aux 2 filles le 30/11.
- Session des voix du lot 2 déjà lancée par la mère : `local_0ddf8d82` (« Voix 6e lot 2 »), qui écrit seulement, sans rendu.
- ⏭ 30/11 20 h 30, ÉTAT pour la relève de la relève (local_37451e5b, arrêt vers 65 %) :
  - DISTANCES : ✅ les 8 HD sont relues et BONNES (shorts 01-04 ; paysages definition 18:22, milieu 18:27, inegalite re-rendue 20:25 après le commit 417e736d6, defi re-rendue 20:28 après le commit 6c3733f37). Toutes dans `manim/sorties/6e/maths/distance/0N-<ep>/`. Miniatures des shorts : sources déjà faites. RESTE à brancher : miniatures des paysages (`python manim/miniature_distance_6e.py`, après les HD), miniatures des shorts gabarit A, manifeste D1-D4 (12 → 15/01/2028, modèle exact : les entrées `6e-aire-rectangle` / `-short` ; questions, lettres et chapitres dans la section DISTANCES de `side-session-notes/local_fff498f8…/6e-fin-filles-etat.md` ; textes dans `manim/voix/6e-distance-*.json`), fiches YouTube, R2, videos-r2, coach, notion_ressources, matrice métiers `V`.
  - CERCLE : shorts C1-C4 BONS. Paysages C1-C4 rendues mais À CORRIGER (C1 compas coupé en haut ; C2 mascotte sur la case C + « 4 cm » sur O ; C3 chèvres museau contre museau alors que la réponse est NON ; C4 « Diamètre (cm) » serré dans sa case). C5 perimetre et C6 defi : à écrire. Tout est dans le brief `side-session-notes/local_55c55474…/6e-cercle-releve-brief.md` = carte task_0bd549ae (pas lancée : l'app refuse un lancement sur un tour automatique). ⚠️ Une 2e carte proposée par la fille, « Cercle 6e : C5 + C6 + miniatures (relève) », n'a PAS ces corrections : ne lancer que task_0bd549ae.
  - Journal de relecture : `side-session-notes/local_55c55474…/6e-fin-releve-relecture-hd.md`. File HD : le chef est maintenant local_d360aa23 ; lignes en append, demandeur `releve-6e`.
- ✅ 01/12 3 h 20, DISTANCES BRANCHÉES (relève de la relève local_37451e5b) : miniatures paysages (`miniature_distance_6e.py`) + shorts gabarit A (sources en `-avant-grille.png`), vignettes webp ; manifeste D1 → D4 (12 → 15/01/2028), videos-r2, bilans, grille : commit 6974d0ffd (index = HEAD + nos clés ; table regénérée identique sur nos 8 clés) ; fiches YouTube ; R2 `6e/maths/distance/` 24 fichiers, `check` 0 différence ; coach 8 vidéos (6 insérées ; sur `distance_definition`, les 2 lignes `bases-notations-geometrie` (Manim, génériques) REMPLACÉES par la paysage 6e + le short dessin animé, script `.tmp-remplacer-distance-definition.mjs`, anciennes url dedans) ; matrice `V` (+ livreur) commit bc2077f6f ; centres 0 écart pour nos 8. Outils : `side-session-notes/local_37451e5b…/distances-branchement/` (entrees.py, brancher.py, finir.py) : À COPIER pour le cercle (10 → 12 clés, notion à lire dans microSkills, dates 16 → 21/01).
- ✅ 01/12 6 h 30, CERCLE BRANCHÉ (même relève) : 12 HD relues (bords 0 dans les journaux de la file ; planches : C5, C6 en entier, retouches C1 158 s, C2 Q2, C3 défi, C4 tableau, shorts C1, C5, C6). Un défaut : short C6, « 1 m » écrit sur les rayons de la roue → mis au-dessus (bcfb56dc0), HD refaite 06:23 et vérifiée. Miniatures shorts gabarit A (échelle des ceintures SANS légende : règle la question de la fille), vignettes ; manifeste C1 → C6 (16 → 21/01/2028), videos-r2, bilans, grille : 600abb86d ; fiches YouTube ; R2 `6e/maths/cercle/` 36 fichiers, 0 différence ; coach 12 vidéos ; matrice `V` (+ pizzaïolo, ouvrier des travaux publics au catalogue) 1c67c38b0. Outils : `side-session-notes/local_37451e5b…/cercle-branchement/`.
- ✅ LOT 1 (distances + cercle, 20 vidéos) ENTIÈREMENT BRANCHÉ, rien de poussé. Suite : lot 2 (voix en attente du « go » de Frédéric, `RECAP-6e-fin-lot2.md`).
- À faire par la relève quand les filles ont fini : vérifier chaque HD (planche, bords 0) → miniatures gabarit A (`scripts/miniatures-shorts-grille.json` + `python scripts/miniatures-shorts-grille.py 6e-distance --planche`, idem cercle) → manifeste (D1 definition 12/01, D2 milieu 13/01, D3 inegalite 14/01, D4 defi 15/01, C1 vocabulaire 16/01, C2 ensemble 17/01, C3 distance 18/01, C4 proportionnel 19/01, C5 perimetre 20/01, C6 defi 21/01/2028 ; paysage + short le même jour ; `questions`, `centres`, `ceinture`) → `python scripts/fiches-youtube.py 6e-distance-` / `6e-cercle-` → R2 (`6e/maths/distance/…`, `6e/maths/cercle/…`) → `node scripts/generer-videos-r2.mjs` (index = HEAD + nos clés) → coach `node scripts/brancher-videos-coach.mjs --id … --ecrire` + `notion_ressources` → matrice métiers `V` (`lib/matrice/metiers-college.ts`) → `node scripts/verifier-centres-age.mjs` → commit par chemin → prévenir le chef → archiver les filles finies.

## Lot 2 : voix écrites (30/11, BROUILLON, ⛔ ni WAV ni rendu avant le « go »)
- Fichiers : `manim/voix/6e-mediatrice-{definition,construire,propriete,probleme,defi}[-short].json`, `6e-bissectrice-{definition,construire,probleme,defi}[-short].json`, `6e-angle-relations[-short].json` ; récap lisible `manim/voix/RECAP-6e-fin-lot2.md`. Script : copie adaptée de celui du lot 1 (scratchpad de la session lot 2, `voix-lot2.cjs`).
- Calées sur `mediatrice.bank.ts`, `bissectrice.bank.ts`, `angles.bank.ts` (★1-★2 de `angle_relations` : adjacents, supplémentaires, opposés par le sommet ; PAS de complémentaires) et `microSkills.ts` (propriété de la médiatrice dans les DEUX sens ; problème = milieu d'une corde + centre perdu ; défi = point équidistant de 3 points + isocèle ; bissectrice = demi-droite, axe de symétrie de l'angle).
- Métiers (5 filles, 5 garçons, 7 manuels ; prénoms absents de toutes les voix 6e) : Elsa charpentière (definition), Rayan jardinier (construire), Alice ingénieure télécoms (propriete), Camille archéologue (probleme), Bastien sapeur-pompier (defi) ; Victor éclairagiste, Louise menuisière, Adam carreleur, Rose couturière (bissectrice definition → defi) ; Ilyes coiffeur (`angle_relations`, les lames des ciseaux). À ajouter / marquer `V` dans `lib/matrice/metiers-college.ts` APRÈS validation (charpentière, jardinier, archéologue, couturière, coiffeur nouveaux).
- Ceintures : verte ; bleue pour `mediatrice_defi` et `bissectrice_defi` ; shorts blancs.
- Bonnes réponses (graine 3012) : 10 A, 10 B, 10 C, jamais deux fois la même lettre de suite dans une paysage (détail par vidéo dans le récap).
- Réunion : une seule mention (antennes Saint-Leu / L'Étang-Salé, reprise de la banque, `mediatrice_propriete`).
- Voix : « l'angle x O y », « la demi-droite O z » dits ; l'écran écrit l'angle avec chapeau et [Oz). Chaque nombre dit est écrit.
- Après le « go » : même chaîne que le lot 1 (socles `mediatrice_6e_commun.py`, `bissectrice_6e_commun.py` ou un seul `angles_6e_commun.py` ; films `6e-mediatrice*.js`, `6e-bissectrice*.js`, `6e-angle-relations*.js` ; réserver 10 jours de dates à la suite du lot 1, après le 21/01/2028).

## ⏭ LOT 2 en production (01/12, mère local_37451e5b)
- ✅ WAV Julie −6 : `public/sons/6e-mediatrice-*`, `6e-bissectrice-*`, `6e-angle-relations*` (20 dossiers, 14/7 fichiers).
- Consignes des filles : `side-session-notes/local_37451e5b…/6e-fin-lot2-consignes-filles.md` ; état : `6e-fin-lot2-etat.md` (même dossier).
- Filles (elles écrivent leur socle commun d'abord, commité seul) : MÉDIATRICE `local_e8240c30` (`mediatrice_6e_commun.py`, films `6e-mediatrice*`) ; BISSECTRICE + ANGLES `local_22bf20ce` (`bissectrice_6e_commun.py`, films `6e-bissectrice*`, `6e-angle-relations*`).
- HD par la file (demandeur `6e-fin-lot2`). Sorties `manim/sorties/6e/maths/{mediatrice,bissectrice,angles}/0N-<ep>/`.
- Reste à la mère : relecture de chaque HD (planche, bords 0, étiquettes, dessin juste avec la réponse) → branchement (outils à copier : `side-session-notes/local_37451e5b…/cercle-branchement/`) ; dates M1-M5 04 → 08/02, B1-B4 09 → 12/02, A1 13/02/2028.
- ⏸ 01/12 : LOT 2 EN PAUSE sur décision de Frédéric (RAM à 1,5 Go, les -ql des filles bloqués). Le chef `local_d360aa23` a demandé aux 2 filles de commiter ce qui est prêt, d'écrire leur état (`6e-fin-lot2-etat.md`) et de s'arrêter. ⛔ Ne rien relancer avant le signal du chef (quand le CE1 lot 2 aura fini ses contrôles) ; alors relancer les filles ou leurs relèves à partir de leur état.
- ▶ 01/12 : PAUSE LEVÉE par le chef (CE1 fractions contrôlé) ; les 2 filles relancées depuis leurs notes. 14 HD CE1 passent d'abord dans la file.
- ✅ 01/12 : MÉDIATRICE écrite et contrôlée (7709199e5, dbb2d52e1, 63463e5eb) ; ses 10 HD sont dans la file (lignes 196 → 205, demandeur `6e-fin-lot2`), pas encore rendues. BISSECTRICE + ANGLES : relève `local_64ce1492` en cours (aperçus -ql) ; la fille d'origine `local_22bf20ce` est arrêtée.
