# REPRISE — Ti Margo, FIN DU CM1 (111 micros, 222 vidéos), par lots — commencé le 16/12/2026

Décision du 16/12 (Frédéric : « on lance le lot suivant » ; mémoire `objectif-cp-6e-toutes-micros-videos-devant-ixl.md`) :
toutes les micros CP → 6e en dessin animé Ti Margo. CP, CE1 et CE2 sont finis (CE2 lot 6 poussé et branché au coach le 16/12).
Inventaire : `node scripts/inventaire-videos-cm-college.cjs cm1` → 176 micros, 65 finies, **111 sans paysage ni short (222 vidéos)**.
Modèle : la fin du CE2, `REPRISE-ti-margo-ce2-fin.md` (même chaîne, mêmes outils dans `side-session-notes/local_fff498f8-…/ce2-fin/`).

## Déjà fait au CM1 (ne pas refaire)
Paysage + short déjà au manifeste (65 micros) : aire (5), contenance (4), longueur (5), masse (5), périmètre triangle / quadrilatère / polygone / défi (4),
`duree_calculer` (1), entiers lire / comparer / décomposer / arrondir / multiple / défi (6), fractions lire, représenter, droite, comparer, équivalente,
décimale, unité, supérieure à 1, défi (9), `decimal_droite` (1), probabilités vocabulaire, hasard, comparer, roue-de-sac, défi (5), proportionnalité (5),
solides prisme / patron / défi (3), suites (4), tableaux (4), graphiques lire / compléter / interpréter / défi (4).
Ces vidéos sont en Manim, rangées dans `cm1/maths/<notion>/…` : le dessin animé ne les double pas.

## Les lots (par notion du BO, lots de 8 à 12 micros, une grosse notion = plusieurs lots de suite ; consigne du chef d'orchestre avec Frédéric, 16/12)
Ordre de `lib/tutor-v4/knowledge/maths/cm1/microSkills.ts`. UN LOT À LA FOIS : voix soumises → « go » de Frédéric → production → lot suivant.
| Lot | Notion | Micros | Nb | N° | Script | Séries | Dates YouTube |
|---|---|---|---|---|---|---|---|
| 1 | Entiers, fractions, décimaux (1/2) | `entier_droite`, `entier_diviseur`, `entier_encadrer` ; `fraction_additionner`, `fraction_mixte_regrouper` ; `decimal_lire`, `decimal_fraction`, `decimal_valeur_chiffre` | 8 | 01-08 | `SCRIPTS-ti-margo-cm1-nombres-decimaux.md` | `margo-nd-cm1[-paysage]` | 20/08 → 27/08/2028 (réservé 16/12) |
| 2 | Nombres décimaux (2/2) | `decimal_comparer`, `decimal_ordonner`, `decimal_arrondir`, `decimal_somme_fractions`, `fraction_decimale_comparer`, `decimal_puissance_dix`, `decimal_ajouter_dixiemes`, `decimal_defi` | 8 | 09-16 | même fichier (voix déjà écrites le 16/12) | `margo-de-cm1[-paysage]` | 28/08 → 04/09/2028 (réservé 16/12) |
| 3 | Tables de multiplication (1/2) | `table_2` → `table_10` (9), `tables_melangees`, `tables_trous` | 11 | 17-27 | `SCRIPTS-ti-margo-cm1-tables.md` | `margo-ta-cm1[-paysage]` | 05/09 → 15/09/2028 (réservé 16/12) |
| 4 | Tables (2/2) et calcul | `tables_defi` ; `calcul_mental`, `calcul_addition_posee`, `calcul_soustraction_posee`, `calcul_multiplication_posee`, `calcul_decimal_addition`, `calcul_decimal_soustraction`, `calcul_priorite`, `calcul_estimer`, `calcul_procedures`, `calcul_defi` | 11 | 28-38 | `SCRIPTS-ti-margo-cm1-calcul.md` | `margo-ca-cm1[-paysage]` | 16/09 → 26/09/2028 (réservé 17/12) |
| 5 | Multiplication et division | `multiplication_*` (6 : mental, posee, puissance_dix, probleme, decimale_posee, defi) ; `division_*` (6 : sens, lien_multiplication, posee, reste, probleme, defi) | 12 | 39-50 | `SCRIPTS-ti-margo-cm1-multiplication-division.md` | `margo-mu-cm1[-paysage]` | 27/09 → 08/10/2028 (pré-réservé) |
| 6 | Algèbre | `algebre_*` (8 : egalite, completer_egalite, nombre_inconnu, schema_barre, motif, relation, programme_calcul, defi) | 8 | 51-58 | | `margo-al-cm1[-paysage]` | 09/10 → 16/10/2028 (pré-réservé) |
| 7 | Problèmes et durées | `probleme_*` (6 : choisir_operation, une_etape, plusieurs_etapes, rediger, verifier, defi) ; `duree_lire`, `duree_convertir`, `duree_probleme`, `duree_positionner_aiguilles`, `duree_defi` | 11 | 59-69 | | `margo-pd-cm1[-paysage]` | 17/10 → 27/10/2028 (pré-réservé) |
| 8 | Périmètre, données, solides, droites | `perimetre_comprendre` ; `graphique_courbe_lire`, `graphique_nuage_points`, `probabilite_issues` ; `solide_reconnaitre`, `solide_sommet_arete_face`, `solide_face` ; `droite_*` (5 : reconnaitre, parallele, perpendiculaire, tracer, defi) | 12 | 70-81 | | `margo-sd-cm1[-paysage]` | 28/10 → 08/11/2028 (pré-réservé) |
| 9 | Angles et symétrie | `angle_*` (6 : reconnaitre, droit, type, notation, comparer_sans_mesure, defi) ; `symetrie_*` (5 : axe, completer, construire, propriete, defi) | 11 | 82-92 | | `margo-as-cm1[-paysage]` | 09/11 → 19/11/2028 (pré-réservé) |
| 10 | Figures planes | `figure_triangle`, `figure_quadrilatere`, `figure_cercle`, `figure_propriete`, `figure_construire`, `figure_codage`, `cercle_ensemble_points`, `figure_defi` | 8 | 93-100 | | `margo-fi-cm1[-paysage]` | 20/11 → 27/11/2028 (pré-réservé) |
| 11 | Repérage et algorithmique | `reperage_*` (5 : quadrillage, coordonnees, placer_point, deplacement, defi) ; `algo_*` (6 : instruction, logique, deplacement, programme, repetition, defi) | 11 | 101-111 | | `margo-ra-cm1[-paysage]` | 28/11 → 08/12/2028 (pré-réservé) |

Total 8 + 8 + 11 + 11 + 12 + 8 + 11 + 12 + 11 + 8 + 11 = 111. (Premier découpage du 16/12 en 8 lots de 11 à 17 : remplacé le même jour.)
- Séries : les 11 noms `margo-<abr>-cm1[-paysage]` sont libres le 16/12 (0 occurrence dans le manifeste, `videos-r2.json`, `prototypes/ti-margo/films/`).
- Dossiers R2 : `cm1/maths/ti-margo/<num>-cm1-<ep>/` ; AUCUN dossier `cm1/maths/ti-margo/` n'existe le 16/12 (manifeste et `videos-r2.json`).
  Numéros 01 → 111 à la suite, un par micro ; vérifier chaque nom au branchement.
- Dates : une paire par jour (paysage puis short), à la suite de la dernière plage prise (CE2 lot 6 finissait le 19/08/2028).
  Le bloc CM1 entier 20/08 → 08/12/2028 est inscrit dans `side-session-notes/local_06fe9108-…/dates-youtube-reservees.md` (lots 1-2 réservés, lots 3-11
  pré-réservés : à confirmer lot par lot quand ses voix sont écrites, sans déplacer les bornes).
- `duree_lire` et `duree_positionner_aiguilles` : le CE2 Ti Margo a des vidéos voisines (lot 4 CE2) ; on fait quand même les vidéos CM1 (l'inventaire
  les compte à faire), heures plus fines (minutes, « moins le quart ») ; ne pas mettre d'`aussi` sans l'avis de Frédéric.
- `calcul_multiplication_posee` (notion calcul) et `multiplication_posee` (notion multiplication) : deux micros, deux vidéos ;
  lire les deux banques avant d'écrire, pour que les deux voix ne racontent pas la même chose.

## La chaîne (par lot), comme au CE2
1. Voix dans `manim/SCRIPTS-ti-margo-cm1-<domaine>.md` → montrées EN ENTIER à Frédéric → STOP jusqu'à son « go ».
2. JSON `manim/voix/margo-<abr>-cm1-<ep>-{paysage,short}.json` (adapter `ce2-fin/md2json-md.py`), WAV `scripts/generer-voix.ps1 -Fichier <json> -Debit -6`,
   instants `python scripts/ti-margo-cues.py <série> <ep>`.
3. Socle commité PAR CHEMIN (JSON, cues, séries `films/<série>.json`, dessins communs ; WAV ignorés).
4. Filles par groupes d'épisodes (4-8 chacune), 3 séries vidéo au plus en même temps sur le poste (la Grande section a déjà une mère vidéos) ;
   aucune fille sans le feu vert du chef d'orchestre ; relève à 65 % de contexte.
5. Contrôles -ql ; HD UNE à la fois par la file centrale `side-session-notes/local_fff498f8-…/file-hd` ; jamais sous 2,5 Go libres ;
   ne jamais tuer msedge/chrome ni le serveur HD (pid dans `file-hd/serveur.pid`).
6. Relecture image par image (titre « Ce que tu as appris » hors de l'ardoise, poing de Ti Margo loin du bord, compteur visible, étiquettes à ≥ 15 px,
   réponses loin des cartes), gabarit A des shorts (`scripts/miniatures-shorts-grille.py … --planche`).
7. Branchement EN LOCAL (adapter `ce2-fin/branchement-rsa/`) : vignettes, R2, manifeste + videos-r2 + bilans. Coach
   (`brancher-videos-coach.mjs --ecrire --id …`) SEULEMENT APRÈS le push de Frédéric. ⛔ Jamais de push, jamais lancer la lecture d'une vidéo,
   commit PAR CHEMIN ; ne pas toucher aux clés `maths-margo-rsa-ce2-*` non commitées de `lib/videos/videos-r2.json` (CE2, autre session).

## État
- [ ] 16/12 (mère CM1, local_92174a7c) : inventaire, 8 lots, dates réservées (lot 1) et pré-réservées (lots 2-8). Voix du lot 1 écrites
  (`SCRIPTS-ti-margo-cm1-nombres-decimaux.md`, 25a0bd7aa + 15fbbc799 ; 48 questions 16 A / 16 B / 16 C, `verifier-voix.py` : aucune erreur, aucun trio chiffré rangé à l'écran), SOUMISES à Frédéric. Feuille de reprise : side-session-notes/local_92174a7c…/reprise-mere-cm1.md. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
- [ ] 16/12, consigne du chef d'orchestre (avec Frédéric) : lots de 8 à 12 micros par notion → 11 lots (tableau ci-dessus), un à la fois.
  Les 16 voix déjà écrites deviennent le LOT 1 (01-08, `margo-nd-cm1`) et le LOT 2 (09-16, `margo-de-cm1`), sans changer un mot ni une lettre
  (chaque épisode garde A, B, C une fois). Lot 1 = celui soumis au « go » de Frédéric ; le lot 2 attend son tour (voix prêtes).
- [x] 16/12 (relève de la mère CM1, local_4a5b9fd7) : lot 1 « Go » de Frédéric sans retouche ; socle 4a4faeffb (16 JSON, 120 WAV ignorés, instants, séries `margo-nd-cm1[-paysage]`,
  dessins communs `films/margo-dessins-cm1-nombres.js` : tableauND, decimalND). Outils et consignes des filles : `side-session-notes/local_92174a7c…/cm1-fin/`.
  Fille A (01-04) lancée ; fille B (05-08) attend que le chef libère de la RAM.
- [x] 16/12 : lot 2 montré en entier, « Go lot 2 » sans retouche ; socle `margo-de-cm1[-paysage]` (16 JSON, WAV, instants), sorties `manim/sorties/margo-de/`.
- [ ] 16/12, 16 h 30 (mère CM1 n° 3) : lot 1, les 8 vidéos 01-04 relues ; paysage 02 corrigé (tasses collées, a9ae5f11f), HD en file. Films 05-08 commités (c3a027f28), HD en cours :
  paysage 06 et short 07 bons, short 05 à corriger (fille B). Branchement des 16 vidéos PRÊT et testé à blanc, rien d'écrit : `cm1-fin/branchement-nd/LISEZMOI.md`.
  Fille C lancée sur les films 09-12. Suite : section « PASSATION À LA MÈRE CM1 N° 4 » de `side-session-notes/local_92174a7c…/reprise-mere-cm1-n2.md`.
- [x] 16/12, 17 h 25 (mère CM1 n° 4, local_55c55474) : LOT 1 BRANCHÉ EN LOCAL (413997a09), 16 vidéos relues, R2 vérifié (48 fichiers). Reste : le coach, après « push fait ».
  Lot 2 : films 09-12 commités (b5bb5e4a0, fille C), HD en file, à relire ; 13-16 = fille D, à lancer (carte du chef).
- [ ] 16/12, soir (mère CM1 n° 5, local_3c6399f0) : voix du LOT 3 écrites, `SCRIPTS-ti-margo-cm1-tables.md` (n° 17-27, 33 questions 11 A / 11 B / 11 C, `verifier-voix.py` sans erreur,
  119 égalités et chaque mauvais choix recalculés). À SOUMETTRE à Frédéric. ⛔ Ni JSON ni WAV avant son « go ».
- [x] 16/12, soir (mère CM1 n° 6) : LOT 3, « Go voix CM1 17-27 » sans retouche ; socle `margo-ta-cm1[-paysage]` (22 JSON, 165 WAV ignorés, instants, dessins communs
  `films/margo-dessins-cm1-tables.js`), sorties `manim/sorties/margo-ta/`. Consignes : `cm1-fin/consignes-filles-ta.md` (filles E 17-20, F 21-24, G 25-27), à lancer par le chef.
- [x] 17/12 (mère CM1 n° 6) : LOT 3 ENTIER branché en local (e5f7bf344, 3b6050ba5, 63ad82206). Reste le coach 17-27, après « push fait ».
- [ ] 17/12 (mère CM1 n° 7, local_b4f0003b) : voix du LOT 4 écrites, `SCRIPTS-ti-margo-cm1-calcul.md` (n° 28-38, 33 questions 11 A / 11 B / 11 C, `verifier-voix.py` sans erreur,
  égalités et mauvais choix recalculés par script). SOUMISES à Frédéric. ⛔ Ni JSON ni WAV avant son « go ».
  Lot 5 : `multiplication_posee` prend un autre angle que 32 (zéro au milieu, « le résultat est-il possible ? »).
- [x] 17/12 (mère CM1 n° 7) : LOT 4, « Go voix 28-38 » sans retouche ; socle `margo-ca-cm1[-paysage]` (22 JSON, 165 WAV ignorés, instants, dessins communs
  `films/margo-dessins-cm1-calcul.js`), sorties `manim/sorties/margo-ca/`. Consignes : `cm1-fin/consignes-filles-ca.md` (filles H 28-31, I 32-35, J 36-38), à lancer par le chef.
- [x] 17/12 (mère CM1 n° 7) : coach 17-27 branché (22 sur 22). LOT 4 (28-38) ENTIER relu en HD, R2 sans écart, BRANCHÉ EN LOCAL (3d187cb80). Restent : coach 28-38 après « push fait », puis lot 5 (39-50), voix à écrire (mère n° 8).
- [ ] 18/12 (mère CM1 n° 8) : voix du LOT 5 écrites, `SCRIPTS-ti-margo-cm1-multiplication-division.md` (n° 39-50, 36 questions 12 A / 12 B / 12 C, `verifier-voix.py` sans erreur,
  128 égalités et 119 mauvais choix recalculés par script). SOUMISES à Frédéric. ⛔ Ni JSON ni WAV avant son « go ».
  40 `multiplication_posee` : zéro au milieu (306 × 5) et « le résultat est-il possible ? », comme prévu.
- [ ] 21/12 (mère CM1 lots 6 à 11) : inventaire refait, 61 micros sans vidéo, 51 à 111, exactement le plan. Voix du LOT 6 écrites (`SCRIPTS-ti-margo-cm1-algebre.md`,
  51-58, 8 A / 8 B / 8 C, `verifier-voix.py` sans erreur), SOUMISES à Frédéric. ⛔ Ni JSON ni WAV avant son « go ». Sources compactes, générateur et contrôles :
  `side-session-notes/local_7785aba2…/cm1-lots-6-11/` (`bash go.sh lot6 SCRIPTS-ti-margo-cm1-algebre.md` ; modifier `lotN.txt`, jamais le .md produit).
- [ ] 21/12 (mère CM1 lots 6 à 11) : voix du LOT 7 écrites (`SCRIPTS-ti-margo-cm1-problemes-durees.md`, 59-69, 11 A / 11 B / 11 C), SOUMISES à Frédéric. ⛔ Rien avant son « go ».
- [ ] 21/12 (mère CM1 lots 6 à 11) : voix du LOT 8 écrites (`SCRIPTS-ti-margo-cm1-perimetre-donnees-solides-droites.md`, 70-81, 12 A / 12 B / 12 C), SOUMISES à Frédéric. ⛔ Rien avant son « go ».
- [ ] 21/12 (mère CM1 lots 6 à 11) : voix du LOT 9 écrites (`SCRIPTS-ti-margo-cm1-angles-symetrie.md`, 82-92, 11 A / 11 B / 11 C), SOUMISES à Frédéric. ⛔ Rien avant son « go ».
- [ ] 21/12 (mère CM1 lots 6 à 11) : voix du LOT 10 (`SCRIPTS-ti-margo-cm1-figures.md`, 93-100, 8 A / 8 B / 8 C) et du LOT 11 (`SCRIPTS-ti-margo-cm1-reperage-algorithmique.md`, 101-111, 11 A / 11 B / 11 C) écrites, SOUMISES à Frédéric.
  **Les 122 textes des lots 6 à 11 sont écrits.** Mauvais choix chiffrés recalculés par `calc-mu.py` (même dossier de notes). ⛔ Ni JSON ni WAV avant son « go », lot par lot, et après la fin du lot 5.
- [x] 21/12 (mères CM1 n° 9, 10 et 11) : LOT 5 (39-50) ENTIER, « Go voix 39-50 » du 21/12, 24 vidéos relues en HD, R2 sans écart (72 fichiers), BRANCHÉ EN LOCAL (5a110320a).
  Reste : le coach 39-50, après « push fait ». Rapports de relecture : `side-session-notes/local_7785aba2…/relecture-hd-*.md`.
  À reprendre pour les lots 6 à 11 : personnage assez loin du bord gauche du tableau pendant les questions (bras coupé), aucun objet qui flotte dans un décor, `etiquettes.js` avant la HD.
- [x] 22/12 (mère CM1 lots 6 à 11) : LOT 6, « Go voix lot 6 » sans retouche ; socle `margo-al-cm1[-paysage]` (16 JSON, 120 WAV ignorés, instants ; le chargeur lit déjà `films/margo-dessins-cm1-algebre.js`, à créer avec les films), sorties `manim/sorties/margo-al/` (dossier partagé avec le CM2 : filtrer `cm1`). Suite : films 51-58.
- [x] 22/12 (mère CM1 lots 6 à 11) : LOTS 7 à 11, « Go voix lots 7-11 » sans retouche ; socles `margo-{pd,sd,as,fi,ra}-cm1[-paysage]` (106 JSON, 795 WAV ignorés, instants ; chaque chargeur lit déjà `films/margo-dessins-cm1-<domaine>.js`, à créer avec les films). Pauses contrôlées (pauses.py) : 0 manque. Durées : `side-session-notes/local_7785aba2…/cm1-lots-6-11/durees-wav-<abr>.json`. Films : un lot à la fois, après le lot 6.
- [x] 22/12 (mère CM1 lots 6 à 11) : LOT 6 (51-58) ENTIER : 16 films (2 filles), relus en HD par un second relecteur, 4 corrigés et refaits (p55, p58, s52, s54), R2 0 écart (48 fichiers), BRANCHÉ EN LOCAL (a64959821). Reste : le coach 51-58, après « push fait ». Lots 7 et 8 : films en cours (sessions lancées par le chef ac).
