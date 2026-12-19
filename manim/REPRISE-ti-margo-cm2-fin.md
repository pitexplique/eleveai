# REPRISE — Ti Margo, FIN DU CM2 (118 micros, 236 vidéos), par lots — commencé le 16/12/2026

Décision du 16/12 (Frédéric : « priorité finir GS jusqu'à CM2 et 6e » ; mémoire `priorite-gs-cm2-puis-6e.md`) :
toutes les micros CP → 6e en dessin animé Ti Margo. CP, CE1, CE2 finis ; GS et CM1 en cours (une mère chacune) ; le CM2 est la 3e série.
Inventaire : `node scripts/inventaire-videos-cm-college.cjs cm2` → 185 micros, 67 finies, **118 sans paysage ni short (236 vidéos)**.
Modèle : la fin du CE2, `REPRISE-ti-margo-ce2-fin.md`, et la fin du CM1, `REPRISE-ti-margo-cm1-fin.md` (même chaîne, mêmes outils dans
`side-session-notes/local_fff498f8-…/ce2-fin/`).

## Déjà fait au CM2 (ne pas refaire)
Paysage + short déjà au manifeste (67 micros, vidéos Manim rangées dans `cm2/maths/<notion>/…`) : entiers lire, comparer, décomposer, arrondir,
multiple, défi (6) ; suites (4) ; fractions lire, représenter, droite, comparer, équivalente, décimale, défi (7) ; `fraction_mixte_ecrire`,
`fraction_mixte_regrouper` (2) ; `decimal_droite` (1) ; proportionnalité (4) ; longueurs (4) ; masses (4) ; contenances (4) ; périmètre (5) ;
aire (7) ; solides (6) ; tableaux (4) ; graphiques (4) ; probabilités vocabulaire, hasard, comparer, roue-de-sac, défi (5).
Le dessin animé ne les double pas.

## Les lots (par domaine du BO, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm2/microSkills.ts`)
| Lot | Domaine | Micros | Nb | N° | Script | Séries | Dates YouTube |
|---|---|---|---|---|---|---|---|
| 1 | Entiers (diviseurs, multiples) + calcul sur les fractions | `entier_droite`, `entier_diviseur`, `entier_diviseurs_tous`, `entier_diviseurs_communs`, `entier_multiples_communs` ; `fraction_encadrer`, `fraction_additionner`, `fraction_produit_entier`, `fraction_quantite` | 9 | 01-09 | `SCRIPTS-ti-margo-cm2-entiers-fractions.md` | `margo-ef-cm2[-paysage]` | 09/12 → 17/12/2028 (réservé 16/12) |
| 2 | Nombres décimaux | `decimal_lire`, `decimal_fraction`, `decimal_somme_fractions`, `fraction_decimale_comparer`, `fraction_decimale_ordonner`, `decimal_diviser_puissance_dix`, `decimal_valeur_chiffre`, `decimal_comparer`, `decimal_ordonner`, `decimal_arrondir`, `decimal_defi` | 11 | 10-20 | | `margo-nd-cm2[-paysage]` | 18/12 → 28/12/2028 (pré-réservé) |
| 3 | Multiplication (+ calcul multiplicatif) | `multiplication_*` (7 : table, mental, posee, puissance_dix, decimale_posee, probleme, defi) ; `calcul_multiplier_50`, `calcul_double_decimal` | 9 | 21-29 | | `margo-mu-cm2[-paysage]` | 29/12/2028 → 06/01/2029 (pré-réservé) |
| 4 | Division (+ moitiés) | `division_*` (8 : sens, lien_multiplication, posee, decimale_posee, decimale_dividende, reste, probleme, defi) ; `calcul_diviser_4_8`, `calcul_moitie_impair`, `calcul_moitie_decimal` | 11 | 30-40 | | `margo-dv-cm2[-paysage]` | 07/01 → 17/01/2029 (pré-réservé) |
| 5 | Calcul posé, mental, priorités | `calcul_mental`, `calcul_addition_posee`, `calcul_soustraction_posee`, `calcul_decimal_addition`, `calcul_decimal_soustraction`, `calcul_priorite`, `calcul_ordre_grandeur`, `calcul_defi` | 8 | 41-48 | | `margo-ca-cm2[-paysage]` | 18/01 → 25/01/2029 (RÉSERVÉ) |
| 6 | Problèmes (+ deux épreuves) | `probleme_*` (8 : choisir_operation, une_etape, plusieurs_etapes, rediger, denombrement, toutes_solutions, optimisation, defi) ; `probabilite_deux_etapes` | 9 | 49-57 | | `margo-pb-cm2[-paysage]` | 26/01 → 03/02/2029 (RÉSERVÉ) |
| 7 | Algèbre | `algebre_*` (8 : egalite, completer_egalite, nombre_inconnu, schema_barre, motif, motif_rang, relation, defi) | 8 | 58-65 | | `margo-al-cm2[-paysage]` | 04/02 → 11/02/2029 (RÉSERVÉ) |
| 8 | Pourcentages et échelles | `pourcentage_*` (5 : comprendre, fraction_decimal, calculer, probleme, defi) ; `echelle_*` (4 : comprendre, distance_reelle, distance_plan, defi) | 9 | 66-74 | | `margo-pe-cm2[-paysage]` | 12/02 → 20/02/2029 (RÉSERVÉ) |
| 9 | Droites et angles | `droite_*` (5 : reconnaitre, parallele, perpendiculaire, tracer, defi) ; `angle_*` (7 : reconnaitre, droit, notation, comparer_sans_mesure, somme_multiple, type, defi) | 12 | 75-86 | | `margo-da-cm2[-paysage]` | 21/02 → 04/03/2029 (RÉSERVÉ le 17/12) |
| 10 | Figures planes | `figure_reconnaitre`, `figure_triangle`, `figure_quadrilatere`, `figure_cercle`, `figure_codage`, `cercle_ensemble_points`, `figure_programme_construction`, `figure_propriete`, `figure_construire`, `figure_defi` | 10 | 87-96 | | `margo-fp-cm2[-paysage]` | 05/03 → 14/03/2029 (pré-réservé) |
| 11 | Symétrie et repérage | `symetrie_*` (5 : axe, completer, construire, propriete, defi) ; `reperage_*` (5 : quadrillage, coordonnees, placer_point, deplacement, defi) | 10 | 97-106 | | `margo-sr-cm2[-paysage]` | 15/03 → 24/03/2029 (pré-réservé) |
| 12 | Durées et algorithmique | `duree_*` (6 : lire, positionner_aiguilles, convertir, calculer, probleme, defi) ; `algo_*` (6 : instruction, logique, deplacement, programme, repetition, defi) | 12 | 107-118 | | `margo-ad-cm2[-paysage]` | 25/03 → 05/04/2029 (pré-réservé) |

Total 9 + 11 + 9 + 11 + 8 + 9 + 8 + 9 + 12 + 10 + 10 + 12 = 118.
- Choix de découpage : le calcul (13 micros) est réparti — `calcul_multiplier_50` et `calcul_double_decimal` vont avec la multiplication,
  les moitiés et `calcul_diviser_4_8` avec la division, le reste fait le lot 5. `probabilite_deux_etapes` (seule probabilité sans vidéo) va avec
  `probleme_denombrement` (même arbre des possibilités). Durées (6) et algorithmique (6) partagent le dernier lot : deux petites notions, toutes deux
  « suivre des étapes dans le temps » ; à séparer si Frédéric le préfère.
- Séries : les 12 noms `margo-<abr>-cm2[-paysage]` sont libres le 16/12 (0 occurrence dans le manifeste, `videos-r2.json`, `prototypes/ti-margo/films/`).
- Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/` ; AUCUN dossier `cm2/maths/ti-margo/` n'existe le 16/12 (manifeste et `videos-r2.json`).
  Numéros 01 → 118 à la suite, un par micro ; vérifier chaque nom au branchement.
- Dates : une paire par jour (paysage puis short), à la suite de la dernière plage prise (CM1 pré-réservé jusqu'au 08/12/2028 ; aucune date
  ≥ 12/2028 au manifeste le 16/12). Le bloc CM2 entier 09/12/2028 → 05/04/2029 est inscrit dans
  `side-session-notes/local_06fe9108-…/dates-youtube-reservees.md` (lot 1 réservé, lots 2-12 pré-réservés : à confirmer lot par lot).
- Voisins à ne pas raconter pareil : le CM1 Ti Margo fait aussi `entier_droite`, `entier_diviseur`, `fraction_additionner`, décimaux, tables,
  opérations, problèmes, algèbre, durées, droites, angles, figures, symétrie, repérage, algo (`REPRISE-ti-margo-cm1-fin.md`). Avant chaque lot,
  lire le script CM1 voisin : autres métiers, autres sports, et le niveau CM2 (millions, dénominateurs multiples l'un de l'autre, millièmes…).
- `decimal_valeur_chiffre` : son libellé dans `microSkills.ts` (« Utiliser la multiplication dans un problème ») ne colle pas ; lire sa banque.

## La chaîne (par lot), comme au CE2 et au CM1
1. Voix dans `manim/SCRIPTS-ti-margo-cm2-<domaine>.md` → montrées EN ENTIER à Frédéric → STOP jusqu'à son « go ».
2. JSON `manim/voix/margo-<abr>-cm2-<ep>-{paysage,short}.json` (adapter `ce2-fin/md2json-md.py`), WAV `scripts/generer-voix.ps1 -Fichier <json> -Debit -6`,
   instants `python scripts/ti-margo-cues.py <série> <ep>`.
3. Socle commité PAR CHEMIN (JSON, cues, séries `films/<série>.json`, dessins communs ; WAV ignorés).
4. Filles par groupes d'épisodes (4-6 chacune), 3 séries vidéo au plus en même temps sur le poste (GS et CM1 ont déjà une mère vidéos) ;
   aucune fille sans le feu vert du chef d'orchestre ; relève à 65 % de contexte.
5. Contrôles -ql ; HD UNE à la fois par la file centrale `side-session-notes/local_fff498f8-…/file-hd` ; jamais sous 2,5 Go libres ;
   ne jamais tuer msedge/chrome ni le serveur HD (pid dans `file-hd/serveur.pid`).
6. Relecture image par image (titre « Ce que tu as appris » hors de l'ardoise, poing de Ti Margo loin du bord, compteur visible, étiquettes à ≥ 15 px,
   réponses loin des cartes), gabarit A des shorts (`scripts/miniatures-shorts-grille.py … --planche`).
7. Branchement EN LOCAL (adapter `ce2-fin/branchement-rsa/`) : vignettes, R2, manifeste + videos-r2 + bilans. Coach
   (`brancher-videos-coach.mjs --ecrire --id …`) SEULEMENT APRÈS le push de Frédéric. ⛔ Jamais de push, jamais lancer la lecture d'une vidéo,
   commit PAR CHEMIN ; ne pas toucher aux clés `maths-margo-rsa-ce2-*` non commitées de `lib/videos/videos-r2.json` (CE2, autre session).

## État
- [ ] 16/12 (mère CM2) : inventaire, 12 lots, dates réservées (lot 1) et pré-réservées (lots 2-12). Voix du lot 1 écrites
  (`SCRIPTS-ti-margo-cm2-entiers-fractions.md`), SOUMISES à Frédéric. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
  Commits : plan 5ac500668 ; voix f2a2efad6, 29dbcff0f, 712411fdb (verifier-voix.py : aucune erreur). Voix collées en entier à Frédéric le 16/12.
  Mère arrêtée à 68 % (alerte du chef) ; feuille de reprise : `side-session-notes/local_92174a7c-…/cm2-fin-reprise-mere.md`.
- [x] 16/12 (relève de la mère, local_92174a7c) : voix du lot 1 montrées EN ENTIER à Frédéric ; une phrase remise à l'endroit (06 Q1 « A compte les
  seaux comme des bidons », 3d4610228). « Go, voix validées » de Frédéric le 16/12. Socle : 18 JSON `manim/voix/margo-ef-cm2-*`, 135 WAV (ignorés),
  instants `films/margo-ef-cm2[-paysage]-cues.js`, séries `films/margo-ef-cm2[-paysage].json/.js` (dessins communs relus : fractionE, bandePartsE, droiteNA ;
  pas de nouveau fichier de dessins), sorties `manim/sorties/margo-ef/<num>-cm2-<ep>/`. Outils et consignes : `side-session-notes/local_92174a7c-…/cm2-fin/`.
  Filles : A 01-05 (entiers), B 06-09 (fractions), après le feu vert du chef.
- [ ] 16/12 (relève) : voix du lot 2 écrites (`SCRIPTS-ti-margo-cm2-decimaux.md`, d5a993c4c ; 11 micros n° 10-20, 33 questions 11 A / 11 B / 11 C,
  verifier-voix.py sans erreur), SOUMISES à Frédéric. ⛔ Aucun JSON, WAV ni rendu avant son « go ». Lot 1 : fille A (01-05) proposée (carte),
  fille B (06-09) attend que le chef libère de la RAM.
- [x] 16/12 : lot 2 « Go, voix validées » de Frédéric, sans retouche. Socle : 22 JSON `manim/voix/margo-nd-cm2-*`, 165 WAV (ignorés), instants,
  séries `films/margo-nd-cm2[-paysage].json/.js`, sorties `manim/sorties/margo-nd/<num>-cm2-<ep>/` ; dates 18 → 28/12/2028 RÉSERVÉES.
  Consignes : `side-session-notes/local_92174a7c-…/cm2-fin/consignes-filles-lot2.md` (fille C 10-15, fille D 16-20), après le feu vert du chef.
- [ ] 16/12 (mère n° 3, relève de local_98e4c472) : voix du lot 3 écrites (`SCRIPTS-ti-margo-cm2-multiplication.md` ; 9 micros n° 21-29, 27 questions
  9 A / 9 B / 9 C, verifier-voix.py sans erreur, trios décimaux contrôlés à la main ; 9 métiers manuels nouveaux, grep à 0), SOUMISES à Frédéric.
  ⛔ Aucun JSON, WAV ni rendu avant son « go ». Au go : md2json-mu.py, voix-mu.sh (copies de nd), séries margo-mu-cm2[-paysage], dates 29/12/2028 →
  06/01/2029 RÉSERVÉES, consignes-filles-lot3.md.
- [x] 16/12 : lot 3 « Go, voix validées » de Frédéric, sans retouche. Socle : 18 JSON `manim/voix/margo-mu-cm2-*`, 135 WAV (ignorés), instants,
  séries `films/margo-mu-cm2[-paysage].json/.js` (relisent aussi `tableauND` de `margo-dessins-cm1-nombres.js`), sorties `manim/sorties/margo-mu/<num>-cm2-<ep>/` ;
  dates 29/12/2028 → 06/01/2029 RÉSERVÉES. Consignes : `side-session-notes/local_92174a7c-…/cm2-fin/consignes-filles-lot3.md` (fille E 21-25, fille F 26-29),
  après le feu vert du chef.
- [x] 16/12 (mère n° 3) : lot 4 (division et moitiés, n° 30-40) : « go » de Frédéric ; cinq métiers trop rares remplacés (418a11959 : fermier,
  matelot, garagiste, concierge, chauffeur de taxi) ; socle : 22 voix JSON `margo-dv-cm2-*`, 165 WAV Julie −6 (ignorés), cues, séries
  `margo-dv-cm2[-paysage]` ; 07 → 17/01/2029 RÉSERVÉ. Consignes `consignes-filles-lot4.md` (G 30-34, H 35-40). Reste : films, -ql, HD, miniatures.
- ⛔ Métiers des lots suivants : des mots COURANTS, compris par un élève de CM2 (Frédéric, 16/12).
- [ ] 16/12 (mère n° 4) : voix du lot 5 écrites (`SCRIPTS-ti-margo-cm2-calcul.md` ; 8 micros n° 41-48, 24 questions 8 A / 8 B / 8 C, verifier-voix.py sans
  erreur, 97 égalités et 24 trios contrôlés ; 8 métiers aux noms courants), SOUMISES à Frédéric. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
  Lot 4 : fille G (30-34) PAS lancée, l'app refuse le démarrage par une session ; carte proposée, au clic de Frédéric. Aucun film des n° 06-40 n'existe
  le 16/12 ; l'ordre des filles B à F est demandé au chef.
- [x] 16/12 (mère n° 5) : lot 5 (calcul, n° 41-48) : « go voix 41-48 » de Frédéric, sans retouche ; socle : 16 voix JSON `margo-ca-cm2-*`, 120 WAV
  Julie −6 (ignorés), instants, séries `margo-ca-cm2[-paysage]` ; 18 → 25/01/2029 RÉSERVÉ. Consignes `consignes-filles-lot5.md` (I 42-45, J 41 et 46-48).
  Lot 4 : fille G (30-34) lancée par le chef.
- [ ] 16/12 (mère n° 5) : voix du lot 6 écrites (`SCRIPTS-ti-margo-cm2-problemes.md` ; 9 micros n° 49-57, 27 questions 9 A / 9 B / 9 C, verifier-voix.py
  sans erreur, calculs contrôlés), À SOUMETTRE à Frédéric. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
- [x] 16/12 (mère n° 5) : lot 6 (problèmes, n° 49-57) : « Go voix 49-57 » de Frédéric, sans retouche ; socle : 18 voix JSON `margo-pb-cm2-*`, 135 WAV
  Julie −6 (ignorés), instants, séries `margo-pb-cm2[-paysage]` ; 26/01 → 03/02/2029 RÉSERVÉ. Consignes `consignes-filles-lot6.md` (K 49-53, L 54-57).
- [ ] 16/12 (mère n° 6) : voix du lot 7 écrites (`SCRIPTS-ti-margo-cm2-algebre.md` ; 8 micros n° 58-65, 24 questions 8 A / 8 B / 8 C, verifier-voix.py
  sans erreur, calculs contrôlés), SOUMISES à Frédéric. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
- [x] 16/12 (mères n° 6 et 7) : lot 7 (algèbre, n° 58-65) : « Go voix 58-65 » de Frédéric, sans retouche ; socle : 16 voix JSON `margo-al-cm2-*`, 120 WAV
  Julie −6 (ignorés), instants, séries `margo-al-cm2[-paysage]` ; 04 → 11/02/2029 RÉSERVÉ. Consignes `consignes-filles-lot7.md` (M 58-61, N 62-65).
- [ ] 16/12 (mère n° 7) : voix du lot 8 écrites (`SCRIPTS-ti-margo-cm2-pourcentages-echelles.md` ; 9 micros n° 66-74, 27 questions 9 A / 9 B / 9 C,
  verifier-voix.py sans erreur, calculs contrôlés), À SOUMETTRE à Frédéric. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
- [x] 16/12 (mère n° 7) : lot 8 : « Go voix 66-74 » de Frédéric, sans retouche ; socle : 18 voix JSON `margo-pe-cm2-*`, 135 WAV Julie −6 (ignorés),
  instants, séries `margo-pe-cm2[-paysage]` ; 12 → 20/02/2029 RÉSERVÉ. Consignes `consignes-filles-lot8.md` (O 66-70, P 71-74).
- [x] 16/12 21 h 15 (mère n° 7) : lot 4, épisodes 30-34 branchés en local (0971b65ba), 10 HD relues, R2 vérifié ; coach après le push. Restent 35-40 (fille H).
- [x] 17/12 (mère n° 7) : lots 1 et 2 entiers (01-20) et lot 4 (30-34) : poussés (6b04193b0) et au coach.
- [ ] 17/12 (mère n° 7) : voix du lot 9 écrites (`SCRIPTS-ti-margo-cm2-droites-angles.md` ; 12 micros n° 75-86, 36 questions 12 A / 12 B / 12 C,
  verifier-voix.py sans erreur), À SOUMETTRE à Frédéric. Socle sans voix : 24 JSON `margo-da-cm2-*`, séries `margo-da-cm2[-paysage]`.
  ⛔ Aucun WAV ni film avant son « go ». Au go : corriger le .md puis `md2json-da.py`, `voix-da.sh` (cm2-fin/), durées, dates 21/02 → 04/03/2029 à RÉSERVER,
  consignes-filles-lot9.md. Écouter les lettres seules (« S T », « M . ») : l'espace avant le point évite l'abréviation.
- [x] 17/12 (mère n° 8) : lot 9 : « Go avec 2 retouches » de Frédéric (80 short, question ; 86 paysage, « du côté le plus court ») ; 180 WAV Julie −6 (ignorés),
  pauses contrôlées par calcul (≥ 0,8 s à chaque fin de phrase), instants des mots, durées `durees-wav-da.json` ; 21/02 → 04/03/2029 RÉSERVÉ. ⛔ Aucun film sans ordre
  du chef : 35-40 et 41-74 passent avant. Reste à écrire : consignes-filles-lot9.md.
- [x] 19/12 (mère n° 12) : lot 9 (75-86, droites et angles, 24 vidéos) FINI : 15 tours de relecture HD, 24/24 bons ; branché 4bb14f149, R2 vérifié (0 differences ×12),
  poussé (…3800e74b2), 24 pages /video en 200, COACH BRANCHÉ (24 lignes notion_ressources). YouTube : rien (21/02 → 04/03/2029 réservé, attend le mot de Frédéric).
  Restent les lots 10 (87-96), 11 (97-106), 12 (107-118) : voix pas écrites.
- [ ] 19/12 (mère n° 13) : voix des lots 10, 11 et 12 écrites, SOUMISES à Frédéric. ⛔ Aucun JSON, WAV ni film avant son « go », lot par lot.
  Lot 10 `SCRIPTS-ti-margo-cm2-figures.md` (n° 87-96, 30 questions 10/10/10 ; b6ad7fb84, 8e0cadab9) ; lot 11 `SCRIPTS-ti-margo-cm2-symetrie-reperage.md`
  (n° 97-106, 30 questions ; fe93dbfa9) ; lot 12 `SCRIPTS-ti-margo-cm2-durees-algo.md` (n° 107-118, 36 questions ; be3be3e7b). verifier-voix.py sans erreur
  sur les trois ; métiers grep à 0 sur les autres scripts ; La Réunion : 2 shorts (105 parapente à Saint-Leu, 111 Grand Raid). Chaque fichier
  commence par « À trancher » (10 paysages aux lots 10-11 → 5 femmes, 5 hommes). Au go : md2json-<abr>.py et voix-<abr>.sh (copies de da),
  séries `margo-fp-cm2`, `margo-sr-cm2`, `margo-ad-cm2` [-paysage], dates à RÉSERVER.
- [x] 19/12 (mère n° 13) : « go » de Frédéric pour les voix des lots 10-12, sans retouche. 64 JSON et 6 séries faits ; lots 10 (fp) et 11 (sr) :
  300 WAV Julie −6 (ignorés) et instants faits ; lot 12 (ad) : WAV et instants PAS faits. Dates 05/03 → 05/04/2029 RÉSERVÉES. Commit c01f8f0da.
  Passation à la mère n° 14 : `side-session-notes/local_92174a7c-…/cm2-fin/reprise-mere-13.md` (commandes, pièges) ; consignes des filles :
  `consignes-filles-lots10-12.md`.
- 19/12 (mère n° 14) : lot 12 (ad, 107-118) : 180 WAV Julie −6 (ignorés) et instants faits. Pauses de fin de phrase contrôlées par calcul
  sur les lots 10-12 (480 clips, `side-session-notes/local_92174a7c-…/cm2-fin/pauses.py <abr>`) : 2 manquaient au lot 11 (« ne se superposent
  pas. Mets pause », « il n'en a pas. Mets pause ») → `md2json-lots10-12.py` écrit aussi « pas . » devant une majuscule ; 5 JSON réécrits,
  réenregistrés, instants sr et ad refaits ; 0 pause manquante. Rien poussé, rien en file HD. Suite : consignes des filles, sur l'ordre du chef.
- 19/12 ~06 h 40 PC (mère n° 14, ordre du chef q : films du lot 10 par la mère, un à la fois, sans fille) : n° 87 figures short + paysage
  commités (b4be1625d), aperçus vus, HD en file, miniatures vues. Lots 1-9 : « pas. » présent 7 fois, pauses toutes bonnes, rien à corriger.
  Passation à la mère n° 15 : `side-session-notes/local_92174a7c-…/cm2-fin/reprise-mere-14.md` ; état `filles-etat-lot10.md`. Suite : 88 → 96.
  Mère n° 15 (19/12 08 h 25 PC) : 88, 89, 91, 92 commités et en file HD ; 90, 93, 94 écrits non commités (aperçus en file) ; 95-96 à faire. Passation : side-session-notes/local_92174a7c-…/cm2-fin/reprise-mere-15.md.
  Mère n° 16 (19/12 ~10 h PC) : LOT 10 FINI — 87-96 tous commités et en file HD (20 lignes fp-cm2) ; 90 44d06414c, 93 c38989987, 94 968847a49 (+ dd3c04678), 95 97567d614, 96 22b6ec69b ; miniatures vues sans la réponse. Suite : lots 11-12 après relecture des HD du lot 10. Specs : side-session-notes/local_92174a7c-…/cm2-fin/gen-mere-15/ (s95-96, p95-96 ajoutées).
  Mères n° 17-18 (19/12, ordre du chef q : films du lot 11 par la mère, un à la fois, sans fille) : 97 e09f6f633, 98 a05d9d4b3, 99 852bd0646, 100 dcaddc3e7, 101 f649f33aa, 102 77579fdd6 commités et en file HD (12 lignes sr-cm2), miniatures vues sans la réponse. Reste 103-106. Passation : side-session-notes/local_92174a7c-…/cm2-fin/reprise-mere-18.md ; état filles-etat-lot11.md ; specs gen-mere-17/.
  Mère n° 19 (19/12) : 103 97e858e94, 104 f9aef47d2, 105 10d38498a, 106 1f12cc8a0 commités et en file HD (8 lignes sr-cm2), miniatures vues sans la réponse. LOT 11 FINI (97-106). Lot 12 (107-118) : sur ordre du chef seulement. Passation : cm2-fin/reprise-mere-19.md ; specs s103-s106, p103-p106 dans gen-mere-17/.
  Mères n° 20-21 (19/12) : LOT 12 FINI (107-118, 24 films) — durées 107 9094e3c31, 108 6361f2fae, 109 93b5e0060, 110 691381e35, 111 65fc697f8, 112 68334e27c ; algorithmique 113 a4be3cf74, 114 c24154d0a, 115 81a730dfa, 116 6d307a4f3, 117 9f920fab0, 118 9c7af1589 ; tous en file HD (24 lignes ad-cm2), aperçus et miniatures vus sans la réponse. LE CM2 EST ÉCRIT EN ENTIER (relecture HD des lots 10-12, branchement, R2, YouTube : à faire). Specs : cm2-fin/gen-mere-20/ et gen-mere-21/ (commun-algo.js).
