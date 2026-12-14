# Ti Margo : fin du CE2, lot 6, repérage, symétrie et algorithmique (13 micros), paysage + short, 14/12/2026

Décision de Frédéric (14/12, vers 15 h 40) : « ok lance le lot 6 après ». Lots 1 à 3 en ligne, lots 4 (durées, données) et 5 (droites, angles, figures)
presque finis. Ce lot 6, le dernier du CE2, couvre les 4 micros de la notion `reperage` (`ce2_reperage_coordonnees`, `ce2_reperage_deplacement`,
`ce2_reperage_plan`, `ce2_reperage_defi`), les 4 micros de la notion `symetrie` (`ce2_symetrie_axe`, `ce2_symetrie_completer`,
`ce2_symetrie_construire`, `ce2_symetrie_defi`) et les 5 micros de la notion `algorithmique` (`ce2_algo_instruction`, `ce2_algo_deplacement`,
`ce2_algo_repetition`, `ce2_algo_corriger`, `ce2_algo_defi`), dans l'ordre de `lib/tutor-v4/knowledge/maths/ce2/microSkills.ts`.
Modèle suivi : le lot 5 du CE2 (`SCRIPTS-ti-margo-ce2-geometrie.md`, et ses 10 retouches du 13/12 : mots précis « au maximum »,
« pas forcément », « à coup sûr » ; l'instrument montré quand on en parle) ; périmètre et pièges des banques du coach
(`lib/tutor-v4/questionBank/ce2/maths/reperage.bank.ts`, `symetrie.bank.ts`, `algorithmique.bank.ts`).
Ce que le CE1 a déjà fait (lots 5 et 7 du CE1 : cases « C2 », flèches case par case, premiers programmes) n'est pas refait : ici, les points
sur les croisements (« trois, deux »), le déplacement calculé (on ajoute, on enlève, l'écart), le plan comparé (même ligne, même colonne),
la symétrie (toute nouvelle dans la série), la répétition multipliée et la correction d'un programme.

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL, et la question
  vient de son travail : sylviculteur, docker, chauffagiste, mytiliculteur, miroitière, dentellière, bottier, métallier, magasinière,
  tailleur de haies, sérigraphe, cordiste, pisciniste. 7 femmes, 6 hommes.
  Aucun métier déjà pris dans un script Ti Margo : contrôlé le 14/12 par grep -i sur le TEXTE ENTIER des 19 `manim/SCRIPTS-ti-margo-*.md`
  (racines sylvicult, docker, chauffagist, mytilicult, miroiti, dentelli, bottier, métalli, magasini, « tailleur de haies », sérigraph,
  cordist, pisciniste : masculin ET féminin), 0 occurrence pour chacun. Écartés car déjà pris : arboriculteur, déménageur, électricienne,
  ostréiculteur, maroquinière, cordonnier, forgeron, maraîcher, paveur, paysagiste, paludière, plombière, poseur de voies. Aucun lieu nommé.
  Les shorts partent du sport (but de foot, régate, gradins du stade, maillot du club, tour du terrain) ou de la nature (parc animalier,
  lapin, papillon, hibou, hérisson, crabe, kangourou, abeille). Aucune touche réunionnaise (règle des ≈ 4 %).
- Périmètre (banques du coach) : ⚠ le repérage et l'algorithmique sont une RÉVISION DU CE1 (la colonne CE2 du BO n° 41 du 31/10/2024 est
  vide pour eux), gardée avec le feu vert de Frédéric ; la symétrie axiale est bien du CE2. Repérage : un point sur un croisement du
  quadrillage, « d'abord vers la droite, puis vers le haut », écrit « (3 ; 2) » et dit « trois, deux » ; jamais « abscisse » ni « ordonnée ».
  Un déplacement : on part d'un point, on ajoute vers la droite ou le haut, on enlève vers la gauche ou le bas ; le déplacement est l'écart.
  Un plan : une case = la lettre de sa colonne, puis le numéro de sa ligne. Symétrie : axe = pliage qui superpose les deux moitiés ;
  rectangle 2 axes, carré 4 ; reflet à la même distance de l'axe, sur la même ligne, de l'autre côté ; pas de symétrie centrale.
  Algorithmique : des instructions dans l'ordre, de haut en bas ; répéter = multiplier ; on corrige UNE instruction ; ni variable ni « si ».
- À l'écran : quadrillage GRAND, croisements bien visibles, le coin de départ marqué ; flèches « → ↑ ← ↓ » épaisses ; l'axe de symétrie en
  trait de couleur vive ; les carreaux comptés s'allument un à un ; les programmes en blocs façon Scratch, gros caractères, le bloc en cours
  éclairé ; « (3 ; 2) » toujours avec le point-virgule.
- Les pièges suivent les indices du coach : l'ordre des deux nombres inversé ; « trois cases à droite », mais à partir d'où ? ; le repère
  d'arrivée pris pour le déplacement ; descendre, c'est enlever ; monter puis redescendre s'annule ; même lettre / même nombre ; la diagonale
  du rectangle ; la distance à l'axe prise pour la distance entre les deux points ; le reflet qui monte ou descend ; la moitié recopiée sans
  la retourner ; deux avancées qui s'additionnent ; avancer puis tourner ≠ tourner puis avancer ; une flèche par case ou une instruction
  qui regroupe ; répéter 3 fois avancer de 2 = 6, pas 5 ; trop loin : on demande moins ; un carré = répéter 4 fois ; les lignes écrites
  ne sont pas les gestes du robot.
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 39 questions, 13 A, 13 B, 13 C ;
  dans un épisode (paysage et short), jamais deux fois la même lettre ; les choix chiffrés ne sont jamais rangés dans l'ordre ;
  jamais deux choix de même texte (vérifié par `verifier-voix.py`).
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit.
  Les signes « = », « × », « − », « ≠ » à l'écran ; à la voix « égale », « fois », « moins ».
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons des lots 1-5 : le titre « Ce que tu as appris » ne mord pas sur l'ardoise ; le poing de Ti Margo ne touche pas le bord
  en fin de paysage ; le compteur reste visible ; les cartes de question coupées à la main, sans mot seul, « Mets pause, et choisis ! » entier ;
  les choix longs (phrases) sur deux lignes au plus, en grand ; les étiquettes à ≥ 15 px des figures et des cadres.

État : écrit le 14/12/2026 ; VALIDÉ par Frédéric le 14/12 (« Go, voix validées »), sans retouche. Socle après le « push fait » du chef.

Séries prévues : `margo-rsa-ce2` (shorts) et `margo-rsa-ce2-paysage` (libres le 14/12 : 0 occurrence dans le manifeste, videos-r2, `dates-youtube-reservees.md` et `prototypes/ti-margo/films/`).
YouTube : une paire par jour, du 07/08/2028 au 19/08/2028 (réservé le 14/12 dans `dates-youtube-reservees.md` ; la dernière plage réservée finissait au 06/08/2028).
Dossiers R2 prévus : `ce2/maths/ti-margo/<num>-ce2-<ep>/`, numéros 74 à 86 à la suite du lot 5 (noms libres le 14/12).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 74 | `ce2_reperage_coordonnees` | coordonnees | Les jeunes arbres du sylviculteur | Le filet du but | B, C · A | 07/08/2028 |
| 75 | `ce2_reperage_deplacement` | deplacement | Les conteneurs du docker | La bouée de la régate | C, A · B | 08/08/2028 |
| 76 | `ce2_reperage_plan` | plan | Le plan de la chauffagiste | Le plan du parc animalier | A, B · C | 09/08/2028 |
| 77 | `ce2_reperage_defi` | reperage-defi | Les bouchots du mytiliculteur | Le terrier du lapin | B, A · C | 10/08/2028 |
| 78 | `ce2_symetrie_axe` | axe-symetrie | Les miroirs de la miroitière | Les ailes du papillon | C, B · A | 11/08/2028 |
| 79 | `ce2_symetrie_completer` | completer-symetrie | La dentelle de la dentellière | Le logo du maillot | A, C · B | 12/08/2028 |
| 80 | `ce2_symetrie_construire` | symetrique-point | Les œillets du bottier | Les yeux du hibou | C, A · B | 13/08/2028 |
| 81 | `ce2_symetrie_defi` | symetrie-defi | Le portail du métallier | Les lettres des gradins | B, C · A | 14/08/2028 |
| 82 | `ce2_algo_instruction` | programme | Le robot de la magasinière | Le hérisson du jardin | A, C · B | 15/08/2028 |
| 83 | `ce2_algo_deplacement` | coder | Le labyrinthe du tailleur de haies | Le crabe sur le sable | B, A · C | 16/08/2028 |
| 84 | `ce2_algo_repetition` | repetition | Les étoiles de la sérigraphe | Les bonds du kangourou | C, B · A | 17/08/2028 |
| 85 | `ce2_algo_corriger` | corriger | La façade de la cordiste | L'abeille et la fleur | A, B · C | 18/08/2028 |
| 86 | `ce2_algo_defi` | algo-defi | La piscine de la pisciniste | Le tour du terrain | C, A · B | 19/08/2028 |

---

## 74 — `ce2_reperage_coordonnees` — « Lire et placer un point sur un quadrillage »

### Paysage (≈ 1 min 30) — « Les jeunes arbres du sylviculteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande clairière ; Bastien, bottes et gants, plante un petit arbre à la bêche ; des ficelles tendues au sol forment un quadrillage ; des plants en godets dans une brouette. | Salut ! Bastien est sylviculteur : il plante de jeunes arbres pour faire pousser une forêt. Il les plante sur un quadrillage, pour bien les espacer. |
| 01-coin | Le quadrillage vu de haut ; chaque petit arbre sur un croisement ; le coin en bas à gauche s'éclaire : « départ » ; les nombres 0 à 5 en bas, 0 à 4 à gauche. | Chaque arbre est planté sur un croisement. Pour le repérer, je pars toujours du coin, en bas à gauche. |
| 02-lire | Un chêne s'éclaire ; depuis le coin, une flèche avance de 3 vers la droite, puis monte de 2 : « → 3, puis ↑ 2 » ; « (3 ; 2) ». | Ce chêne : j'avance de trois vers la droite, puis je monte de deux. On l'écrit trois, deux, entre parenthèses. |
| 03-ordre | Deux arbres s'éclairent, l'un en (3 ; 2), l'autre en (2 ; 3) ; « (3 ; 2) ≠ (2 ; 3) » ; « d'abord →, ensuite ↑ ». | Attention à l'ordre ! Trois, deux et deux, trois, ce ne sont pas les mêmes arbres. D'abord vers la droite, ensuite vers le haut. |
| 04-question | Un hêtre tout juste planté, sur un croisement. Choix A « (1 ; 4) », B « (4 ; 1) », C « (4 ; 4) ». | Question ! Bastien vient de planter un hêtre. Où est-il ? A : un, quatre. B : quatre, un. C : quatre, quatre. Mets pause, et choisis ! |
| 04b-reponse | Depuis le coin : « → 4 », puis « ↑ 1 » ; « (4 ; 1) » ; sous A : « l'ordre inversé » ; sous C : « trop haut » ; le choix B s'éclaire. | Réponse B ! Du coin, j'avance de quatre vers la droite, puis je monte d'un : quatre, un. A, c'est l'ordre inversé : un autre endroit ! Et C, quatre, quatre, c'est trop haut. |
| 05-question | Bastien tient un petit bouleau : « (2 ; 3) » ; trois croisements marqués A (en (3 ; 2)), B (en (2 ; 1)), C (en (2 ; 3)). | Question ! Bastien doit planter un bouleau en deux, trois. À quel croisement ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | Depuis le coin : « → 2 », puis « ↑ 3 » ; le bouleau se pose sur C ; sous A : « (3 ; 2) : l'ordre inversé » ; le choix C s'éclaire. | Réponse C ! Deux vers la droite, puis trois vers le haut : c'est C. Le croisement A, c'est trois, deux : l'ordre est inversé ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je pars du coin » ; « 1. vers la droite » ; « 2. vers le haut » ; « (3 ; 2) ≠ (2 ; 3) ». | Pour repérer un point, je pars du coin. J'avance d'abord vers la droite, puis je monte. Trois, deux, ce n'est pas deux, trois. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le filet du but »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un but de foot ; Ti Margo, crampons, frappe le ballon ; le filet devient un quadrillage ; le coin en bas à gauche du but s'éclaire. | Salut ! Je tire au but. Le filet est un quadrillage, et je veux dire où mon ballon l'a touché. |
| 01-question | Le ballon touche le filet sur un croisement ; les nombres 0 à 6 en bas, 0 à 5 à gauche. Choix A « (5 ; 2) », B « (2 ; 5) », C « (5 ; 5) ». | Question ! En partant du coin en bas à gauche, où mon ballon a-t-il touché le filet ? A : cinq, deux. B : deux, cinq. C : cinq, cinq. Mets pause, et choisis ! |
| 01b-reponse | Depuis le coin : « → 5 », puis « ↑ 2 » ; « (5 ; 2) » ; sous B : « tout près de la barre » ; le choix A s'éclaire ; « BUT ! ». | Réponse A ! Cinq vers la droite, puis deux vers le haut : cinq, deux. Deux, cinq, ce serait tout près de la barre ! Et but ! |
| 02-commentaire | Le filet ; « (3 ; 4) » ; « → ou ↑ d'abord ? ». | À toi : je vise le croisement trois, quatre. Je compte d'abord vers la droite, ou vers le haut ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 75 — `ce2_reperage_deplacement` — « Décrire un déplacement sur un quadrillage »

### Paysage (≈ 1 min 30) — « Les conteneurs du docker »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un port ; des conteneurs de couleur empilés ; Yanis, casque et gilet orange, dans la cabine d'une grande grue de quai ; vu d'en haut, le quai est quadrillé. | Salut ! Yanis est docker : il déplace les conteneurs sur le port. Vu d'en haut, le quai est un quadrillage. |
| 01-depart | Un conteneur rouge sur le croisement (1 ; 1) : « départ : (1 ; 1) » ; « 3 cases à droite… à partir d'où ? ». | Pour décrire un déplacement, il faut d'abord savoir d'où l'on part. Ce conteneur est en un, un. |
| 02-ajouter | Le conteneur glisse de 3 vers la droite : « 1 + 3 = 4 » ; puis de 2 vers le haut : « 1 + 2 = 3 » ; il arrive en « (4 ; 3) ». | Yanis le déplace de trois cases vers la droite : un plus trois, quatre. Puis de deux cases vers le haut : un plus deux, trois. Il arrive en quatre, trois. |
| 03-enlever | Le conteneur descend d'une case : « 3 − 1 = 2 » ; « (4 ; 2) » ; « ↓ ou ← : j'enlève ». | S'il descend d'une case, j'enlève un au second nombre : trois moins un, deux. Il arrive en quatre, deux. |
| 04-question | Un conteneur bleu en « (2 ; 3) » ; la consigne « 3 →, puis 1 ↓ » ; le chemin n'est PAS dessiné. Choix A « (5 ; 3) », B « (5 ; 4) », C « (5 ; 2) ». | Question ! Un conteneur part de deux, trois. Yanis le déplace de trois cases vers la droite, puis d'une case vers le bas. Où arrive-t-il ? A : cinq, trois. B : cinq, quatre. C : cinq, deux. Mets pause, et choisis ! |
| 04b-reponse | Le conteneur fait le chemin : « 2 + 3 = 5 », puis « 3 − 1 = 2 » ; « (5 ; 2) » ; sous A : « oublié de descendre » ; sous B : « monté au lieu de descendre » ; le choix C s'éclaire. | Réponse C ! Deux plus trois, cinq. Puis vers le bas : trois moins un, deux. Cinq, deux ! A a oublié de descendre, et B est monté au lieu de descendre. |
| 05-question | Un conteneur jaune en « (1 ; 2) » ; sa place libre en « (4 ; 4) ». Choix A « 3 → puis 2 ↑ », B « 4 → puis 4 ↑ », C « 2 → puis 3 ↑ ». | Question ! Un conteneur doit aller de un, deux à quatre, quatre. Quel déplacement Yanis doit-il faire ? A : trois vers la droite, puis deux vers le haut. B : quatre vers la droite, puis quatre vers le haut. C : deux vers la droite, puis trois vers le haut. Mets pause, et choisis ! |
| 05b-reponse | « 4 − 1 = 3 → » ; « 4 − 2 = 2 ↑ » ; sous B : « l'arrivée, pas le déplacement » ; sous C : « nombres inversés » ; le choix A s'éclaire. | Réponse A ! De un à quatre, quatre moins un : trois cases vers la droite. De deux à quatre, quatre moins deux : deux cases vers le haut. B donne l'arrivée, pas le déplacement ! Et C a inversé les nombres. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je pars du départ » ; « → ou ↑ : j'ajoute » ; « ← ou ↓ : j'enlève ». | Pour un déplacement, je pars du point de départ. Vers la droite ou vers le haut, j'ajoute. Vers la gauche ou vers le bas, j'enlève. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La bouée de la régate »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une course de petits voiliers ; Ti Margo, gilet de sauvetage, à la barre de son bateau ; la carte de la course est quadrillée ; son bateau en « (1 ; 1) ». | Salut ! Je fais une régate, une course de voiliers. Sur la carte quadrillée, mon bateau est en un, un. |
| 01-question | La consigne « 4 →, puis 2 ↑ » ; trois bouées. Choix A « (4 ; 2) », B « (5 ; 3) », C « (3 ; 5) ». | Question ! Je navigue de quatre cases vers la droite, puis de deux vers le haut. À quelle bouée j'arrive ? A : quatre, deux. B : cinq, trois. C : trois, cinq. Mets pause, et choisis ! |
| 01b-reponse | « 1 + 4 = 5 » ; « 1 + 2 = 3 » ; le voilier contourne la bouée « (5 ; 3) » ; sous A : « le déplacement, pas l'arrivée » ; le choix B s'éclaire. | Réponse B ! Un plus quatre, cinq. Un plus deux, trois. J'arrive à la bouée cinq, trois ! A oublie que je partais de un, un. |
| 02-commentaire | Le voilier en « (5 ; 3) » ; « 2 ↓ » ; « ? ». | À toi : je pars de cinq, trois, et je descends de deux cases. Où j'arrive ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 76 — `ce2_reperage_plan` — « Lire un plan simple »

### Paysage (≈ 1 min 30) — « Le plan de la chauffagiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une maison en travaux ; Inès, bleu de travail et caisse à outils, visse un radiateur au mur ; un plan de la maison déplié sur un escabeau. | Salut ! Inès est chauffagiste : elle installe les radiateurs et les chaudières dans les maisons. Elle travaille avec le plan de la maison. |
| 01-case | Le plan en grand, quadrillé ; colonnes « A B C D » en bas, lignes « 1 2 3 4 » à gauche ; une case s'éclaire : « une case = colonne, puis ligne ». | Sur un plan, on ne repère pas un croisement, mais une case : la lettre de sa colonne, puis le numéro de sa ligne. |
| 02-lire | La chaudière dans la case du coin, en bas à gauche : « A1 » ; « 1re colonne, 1re ligne ». | La chaudière est en A un : la première colonne, et la première ligne. |
| 03-meme-ligne | Deux radiateurs s'éclairent, en « B3 » et en « D3 » ; toute la ligne 3 s'allume : « même nombre : même ligne ». | Deux radiateurs sont en B trois et en D trois. Même nombre : ils sont sur la même ligne. |
| 04-question | Le radiateur de la cuisine en « C2 », celui de la chambre en « C4 ». Choix A « ils sont dans la même colonne », B « ils sont sur la même ligne », C « ils sont dans la même case ». | Question ! Le radiateur de la cuisine est en C deux, celui de la chambre en C quatre. Que peux-tu dire ? A : ils sont dans la même colonne. B : ils sont sur la même ligne. C : ils sont dans la même case. Mets pause, et choisis ! |
| 04b-reponse | Toute la colonne C s'allume ; « même lettre : même colonne » ; sous B : « il faudrait le même nombre » ; le choix A s'éclaire. | Réponse A ! Même lettre, C : ils sont dans la même colonne, l'un au-dessus de l'autre. Pour être sur la même ligne, il faudrait le même nombre ! |
| 05-question | Inès part de la chaudière, en « A1 » ; la consigne « 2 cases →, puis 3 cases ↑ » ; le chemin n'est PAS dessiné. Choix A « B3 », B « C4 », C « D4 ». | Question ! Inès part de la chaudière, en A un. Elle avance de deux cases vers la droite, puis de trois cases vers le haut. Dans quelle case arrive-t-elle ? A : B trois. B : C quatre. C : D quatre. Mets pause, et choisis ! |
| 05b-reponse | Les cases s'éclairent une à une : vers la droite « 1, 2 » (B, C), puis vers le haut « 1, 2, 3 » (lignes 2, 3, 4) ; « C4 » ; sous C : « la case de départ comptée » ; le choix B s'éclaire. | Réponse B ! De A, deux cases vers la droite : B, puis C. De la ligne un, trois cases vers le haut : deux, trois, quatre. C quatre ! D quatre, c'est en comptant la case de départ. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « une case : la colonne, puis la ligne » ; « même lettre : même colonne » ; « même nombre : même ligne ». | Sur un plan, une case se repère par sa colonne, puis par sa ligne. Même lettre, même colonne. Même nombre, même ligne. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le plan du parc animalier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | L'entrée d'un parc animalier ; Ti Margo, casquette et jumelles, déplie le plan quadrillé ; des petits dessins d'animaux dans les cases. | Salut ! Je visite un parc animalier. Sur le plan, les lions sont en B trois, et les zèbres en D trois. |
| 01-question | Le plan : les lions en « B3 », les zèbres en « D3 ». Choix A « même colonne », B « même case », C « même ligne ». | Question ! Que peux-tu dire des lions et des zèbres ? A : même colonne. B : même case. C : même ligne. Mets pause, et choisis ! |
| 01b-reponse | La ligne 3 s'allume ; « même nombre : même ligne » ; la case C3, entre les deux, s'éclaire : un fossé ; le choix C s'éclaire. | Réponse C ! Même nombre, trois : les lions et les zèbres sont sur la même ligne. Heureusement, il y a une case entre eux ! |
| 02-commentaire | Les girafes en « C1 » ; les flamants en « C4 » ; les lions en « B3 » ; « même colonne ? ». | À toi : les girafes sont en C un. Sont-elles dans la même colonne que les lions, en B trois, ou que les flamants, en C quatre ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 77 — `ce2_reperage_defi` — « Défi de repérage »

### Paysage (≈ 1 min 30) — « Les bouchots du mytiliculteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La mer à marée basse ; des rangées de grands pieux de bois couverts de moules ; Erwan, cirés et bottes, sur un petit bateau plat ; vu d'en haut, les pieux forment un quadrillage. | Salut ! Erwan est mytiliculteur : il élève des moules sur de grands pieux plantés dans la mer, les bouchots. Vu d'en haut, les bouchots forment un quadrillage. |
| 01-defi | « Défi ! » ; « 1. le bon départ » ; « 2. → puis ↑ » ; « 3. l'écart ». | Pour un défi de repérage, je garde trois idées : je pars du bon point, je respecte l'ordre, et je calcule l'écart. |
| 02-annule | Le bateau en « (2 ; 1) » monte d'une case, puis redescend d'une case ; « ↑ 1 puis ↓ 1 : ça s'annule ». | Si le bateau monte d'une case, puis redescend d'une case, il revient sur la même ligne : ça s'annule. |
| 03-ecart | Le bateau en « (1 ; 1) », le bouchot à vérifier en « (5 ; 3) » ; « 5 − 1 = 4 → » ; « 3 − 1 = 2 ↑ ». | Pour aller de un, un à cinq, trois : cinq moins un, quatre vers la droite. Trois moins un, deux vers le haut. Le déplacement, c'est l'écart. |
| 04-question | Le bateau en « (1 ; 2) » ; la consigne « 3 →, 2 ↑, puis 2 ↓ » ; le chemin n'est PAS dessiné. Choix A « (4 ; 4) », B « (4 ; 2) », C « (3 ; 2) ». | Question ! Le bateau d'Erwan part de un, deux. Il va de trois cases vers la droite, de deux cases vers le haut, puis de deux cases vers le bas. Où arrive-t-il ? A : quatre, quatre. B : quatre, deux. C : trois, deux. Mets pause, et choisis ! |
| 04b-reponse | « 1 + 3 = 4 » ; « ↑ 2 puis ↓ 2 : ça s'annule » ; « (4 ; 2) » ; sous A : « oublié la descente » ; sous C : « parti de zéro » ; le choix B s'éclaire. | Réponse B ! Un plus trois, quatre. Puis deux vers le haut et deux vers le bas : ça s'annule, il reste sur la ligne deux. Quatre, deux ! A a oublié la descente. Et C a oublié de partir de un ! |
| 05-question | Deux bateaux, le même déplacement « 3 →, puis 1 ↑ » ; l'un part de « (1 ; 1) », l'autre de « (2 ; 3) ». Choix A « non, ils ne partent pas du même point », B « oui, c'est le même déplacement », C « oui, s'ils vont aussi vite ». | Question ! Deux bateaux font le même déplacement : trois vers la droite, puis un vers le haut. L'un part de un, un ; l'autre de deux, trois. Arrivent-ils au même bouchot ? A : non, ils ne partent pas du même point. B : oui, c'est le même déplacement. C : oui, s'ils vont aussi vite. Mets pause, et choisis ! |
| 05b-reponse | Premier bateau : « 1 + 3 = 4 », « 1 + 1 = 2 », « (4 ; 2) » ; second : « 2 + 3 = 5 », « 3 + 1 = 4 », « (5 ; 4) » ; « même déplacement, autre départ : autre arrivée » ; le choix A s'éclaire. | Réponse A ! Le premier : un plus trois, quatre, et un plus un, deux : il arrive en quatre, deux. Le second : deux plus trois, cinq, et trois plus un, quatre : il arrive en cinq, quatre. Même déplacement, mais pas le même départ : pas la même arrivée ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « le bon départ » ; « ↑ puis ↓ du même nombre : ça s'annule » ; « le déplacement = l'écart ». | Dans un défi, je pars du bon point. Monter puis descendre du même nombre, ça s'annule. Et le déplacement, c'est l'écart entre le départ et l'arrivée. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le terrier du lapin »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré au printemps ; un lapin en « (1 ; 1) » ; son terrier en « (4 ; 3) » ; Ti Margo, accroupi derrière une haie, son carnet quadrillé à la main. | Salut ! Un lapin est en un, un. Son terrier est en quatre, trois. Il veut rentrer chez lui ! |
| 01-question | Choix A « 4 → puis 3 ↑ », B « 2 → puis 3 ↑ », C « 3 → puis 2 ↑ ». | Question ! Quel déplacement le ramène à son terrier ? A : quatre vers la droite, puis trois vers le haut. B : deux vers la droite, puis trois vers le haut. C : trois vers la droite, puis deux vers le haut. Mets pause, et choisis ! |
| 01b-reponse | « 4 − 1 = 3 → » ; « 3 − 1 = 2 ↑ » ; le lapin bondit et plonge dans le terrier ; sous A : « le repère du terrier, pas le chemin » ; le choix C s'éclaire. | Réponse C ! Quatre moins un, trois vers la droite. Trois moins un, deux vers le haut. Le lapin plonge dans son terrier ! A, c'est le repère du terrier, pas le chemin. |
| 02-commentaire | Le lapin monte d'une case, puis redescend d'une case ; « ? ». | À toi : le lapin monte d'une case, puis redescend d'une case. Sur quelle ligne est-il, à la fin ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 78 — `ce2_symetrie_axe` — « Reconnaître un ou plusieurs axes de symétrie »

### Paysage (≈ 1 min 30) — « Les miroirs de la miroitière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier lumineux ; Clémence, gants épais et lunettes de protection, découpe un grand miroir avec un coupe-verre ; des patrons en papier épinglés au mur. | Salut ! Clémence est miroitière : elle découpe et pose des miroirs. Avant de couper le verre, elle prépare des patrons en papier. |
| 01-pliage | Un patron en forme de cœur ; un trait de couleur au milieu ; le cœur se plie le long du trait : les deux moitiés se superposent : « axe de symétrie ». | Une figure a un axe de symétrie si, en la pliant le long de cette droite, les deux moitiés se superposent exactement. |
| 02-miroir | Un demi-cœur ; un petit miroir posé sur l'axe ; le reflet complète le cœur. | Si je pose un miroir sur l'axe, la moitié et son reflet refont la figure entière. |
| 03-plusieurs | Un patron rectangle ; un axe dans la largeur, puis un axe dans la hauteur, chacun plié : « rectangle : 2 axes ». | Une figure peut avoir plusieurs axes. Ce patron rectangle en a deux : un dans la largeur, et un dans la hauteur. |
| 04-question | Le patron rectangle (pas un carré) ; sa diagonale tracée. Choix A « oui, ça coupe en deux moitiés égales », B « oui, comme pour le carré », C « non, les moitiés ne se superposent pas ». | Question ! Clémence plie le patron rectangle le long de sa diagonale. Est-ce un axe de symétrie ? A : oui, ça coupe en deux moitiés égales. B : oui, comme pour le carré. C : non, les moitiés ne se superposent pas. Mets pause, et choisis ! |
| 04b-reponse | Le pliage le long de la diagonale : les deux triangles se croisent, deux coins dépassent, éclairés : « des coins dépassent : pas un axe » ; sous A : « égales, mais pas superposées » ; sous B : « un rectangle n'est pas un carré » ; le choix C s'éclaire. | Réponse C ! Plié le long de la diagonale, deux coins dépassent : les moitiés ne se superposent pas. Elles sont égales, mais pas superposées ! Pour le carré, oui. Mais un rectangle n'est pas un carré. |
| 05-question | Un patron carré, codé : 4 petits carrés, le même trait sur les 4 côtés. Choix A « 2 », B « 4 », C « 1 ». | Question ! Clémence découpe un miroir carré. Combien a-t-il d'axes de symétrie ? A : deux. B : quatre. C : un. Mets pause, et choisis ! |
| 05b-reponse | Les axes s'allument un par un : 2 par les milieux des côtés, 2 par les coins : « 1, 2, 3, 4 » ; sous A : « le rectangle » ; le choix B s'éclaire. | Réponse B ! Deux par les milieux des côtés, et deux par les coins, le long des diagonales : un, deux, trois, quatre axes. Deux, c'est le rectangle ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « axe : les 2 moitiés se superposent » ; « rectangle : 2 axes » ; « carré : 4 axes ». | Un axe de symétrie, c'est un pliage où les deux moitiés se superposent. Le rectangle a deux axes. Le carré en a quatre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les ailes du papillon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin fleuri ; un grand papillon aux ailes orange et noires posé sur une fleur ; Ti Margo, à plat ventre dans l'herbe, l'observe à la loupe. | Salut ! Regarde ce papillon : ses ailes sont dessinées pareil, des deux côtés. |
| 01-question | Le papillon en grand. Choix A « le long de son corps », B « en travers des ailes », C « il n'en a pas ». | Question ! Où est l'axe de symétrie du papillon ? A : le long de son corps. B : en travers des ailes. C : il n'en a pas. Mets pause, et choisis ! |
| 01b-reponse | Un trait de couleur le long du corps ; les ailes se replient l'une sur l'autre et se superposent ; le choix A s'éclaire ; le papillon s'envole. | Réponse A ! Je plie le long de son corps : les deux ailes se superposent. Le papillon est symétrique ! |
| 02-commentaire | Une feuille d'arbre et une fleur, côte à côte ; « axe ? ». | À toi : cherche une feuille ou une fleur symétrique. Où est son axe ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 79 — `ce2_symetrie_completer` — « Compléter une figure pour la rendre symétrique »

### Paysage (≈ 1 min 30) — « La dentelle de la dentellière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier calme ; Margaux, un coussin rond sur les genoux, croise des fils autour de petits fuseaux de bois ; à côté, son motif dessiné sur un papier quadrillé. | Salut ! Margaux est dentellière : elle fait de la dentelle à la main, avec des fils et des fuseaux. Elle dessine d'abord son motif sur un quadrillage. |
| 01-moitie | Le papier quadrillé ; un axe vertical de couleur ; la moitié gauche du motif dessinée, la droite vide : « il manque la moitié ». | Margaux a dessiné la moitié de son motif, à gauche de l'axe. Il faut compléter l'autre moitié pour le rendre symétrique. |
| 02-meme-distance | Un point du motif à 3 carreaux de l'axe : les carreaux s'allument « 1, 2, 3 » ; son reflet à 3 carreaux de l'autre côté, sur la même ligne : « 3 carreaux │ 3 carreaux ». | Chaque point a un reflet, de l'autre côté de l'axe, sur la même ligne, et à la même distance. Ce point est à trois carreaux de l'axe : son reflet aussi. |
| 03-sur-axe | Un point posé sur l'axe s'éclaire : « sur l'axe : il ne bouge pas ». | Un point qui est sur l'axe ne bouge pas : son reflet, c'est lui-même. |
| 04-question | Un point du motif, à 2 carreaux à gauche de l'axe. Choix A « à 2 carreaux à droite de l'axe, sur la même ligne », B « à 4 carreaux à droite de l'axe », C « à 2 carreaux à droite, une ligne plus haut ». | Question ! Un point du motif est à deux carreaux à gauche de l'axe. Où est son reflet ? A : à deux carreaux à droite de l'axe, sur la même ligne. B : à quatre carreaux à droite de l'axe. C : à deux carreaux à droite, une ligne plus haut. Mets pause, et choisis ! |
| 04b-reponse | « 1, 2 » jusqu'à l'axe, « 1, 2 » de l'autre côté ; le reflet se place ; sous B : « 4 : du point à son reflet » ; sous C : « monté d'une ligne » ; le choix A s'éclaire. | Réponse A ! Même distance, de l'autre côté, sur la même ligne : deux carreaux à droite. Quatre, c'est la distance entre le point et son reflet, pas jusqu'à l'axe ! Et C est monté d'une ligne. |
| 05-question | Trois apprenties ont complété le motif, chacune sur sa feuille : A (un point décalé d'un carreau), B (la moitié recopiée du même côté, sans la retourner), C (le bon reflet). | Question ! Trois apprenties ont complété le motif. Laquelle l'a rendu symétrique ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | La feuille C se plie le long de l'axe : les deux moitiés se superposent ; sous A : le point décalé clignote, « 1 carreau de trop » ; sous B : « recopié, pas retourné » ; le choix C s'éclaire. | Réponse C ! Pliée le long de l'axe, sa moitié se superpose exactement. A a décalé un point d'un carreau. Et B a recopié la moitié sans la retourner : ce n'est pas un reflet ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « de l'autre côté de l'axe » ; « même ligne, même distance » ; « sur l'axe : il ne bouge pas ». | Pour compléter une figure symétrique, je place chaque reflet de l'autre côté de l'axe, sur la même ligne, à la même distance. Un point sur l'axe ne bouge pas. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le logo du maillot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un vestiaire ; Ti Margo, en maillot de foot, dessine le logo de son club sur un quadrillage : une moitié d'étoile à gauche d'un axe vertical. | Salut ! Je dessine le logo de mon club : une étoile symétrique. J'ai fait la moitié de gauche. |
| 01-question | La pointe du haut de l'étoile touche l'axe. Choix A « à 1 carreau à droite de l'axe », B « sur l'axe, au même endroit », C « à 2 carreaux à droite de l'axe ». | Question ! La pointe du haut touche l'axe. Où est son reflet ? A : à un carreau à droite de l'axe. B : sur l'axe, au même endroit. C : à deux carreaux à droite de l'axe. Mets pause, et choisis ! |
| 01b-reponse | « 0 carreau de l'axe → 0 carreau » ; la pointe clignote, immobile ; l'étoile se complète ; le choix B s'éclaire. | Réponse B ! Elle est à zéro carreau de l'axe : son reflet aussi. Elle ne bouge pas, et mon étoile est complète ! |
| 02-commentaire | Un écusson de club, vide ; « symétrique ? ». | À toi : le logo de ton club préféré est-il symétrique ? Où est son axe ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 80 — `ce2_symetrie_construire` — « Construire le symétrique d'un point sur quadrillage »

### Paysage (≈ 1 min 30) — « Les œillets du bottier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier qui sent le cuir ; Hugo, tablier de cuir, perce le cuir d'une chaussure avec un emporte-pièce et un maillet ; des formes de bois sur l'étagère. | Salut ! Hugo est bottier : il fabrique des chaussures à la main, en cuir. Les trous pour les lacets, les œillets, doivent être symétriques. |
| 01-axe | Le patron de la chaussure posé sur un quadrillage ; un axe vertical au milieu ; les œillets de gauche déjà percés. | Sur son patron, l'axe passe au milieu de la chaussure. Chaque œillet de gauche a son reflet à droite. |
| 02-compter | Un œillet à 3 carreaux de l'axe : « 1, 2, 3 » jusqu'à l'axe ; puis « 1, 2, 3 » de l'autre côté, sur la même ligne ; le reflet s'allume. | Pour placer le reflet d'un point, je compte les carreaux jusqu'à l'axe : un, deux, trois. Puis je reporte trois carreaux de l'autre côté, sur la même ligne. |
| 03-hauteur | Une flèche horizontale de l'œillet à son reflet ; « axe vertical : la gauche va à droite » ; « même hauteur ». | L'axe est vertical : le reflet passe de gauche à droite, mais il reste à la même hauteur. |
| 04-question | Un œillet à 2 carreaux à gauche de l'axe ; trois points de l'autre côté : A (à 4 carreaux, même ligne), B (à 2 carreaux, une ligne plus bas), C (à 2 carreaux, même ligne). | Question ! Cet œillet est à deux carreaux à gauche de l'axe. Où Hugo perce-t-il son reflet ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | « 1, 2 » jusqu'à l'axe, « 1, 2 » de l'autre côté ; l'emporte-pièce perce en C ; sous A : « 4 carreaux : trop loin » ; sous B : « une ligne plus bas » ; le choix C s'éclaire. | Réponse C ! Deux carreaux jusqu'à l'axe, deux carreaux de l'autre côté, sur la même ligne. Le point A est à quatre carreaux de l'axe : trop loin. Et le point B est bien à deux carreaux, mais une ligne plus bas ! |
| 05-question | Un œillet et son reflet, reliés par une flèche : « 6 carreaux » ; l'axe au milieu, sans nombre. Choix A « 3 », B « 12 », C « 6 ». | Question ! Un œillet et son reflet sont à six carreaux l'un de l'autre. À combien de carreaux de l'axe est l'œillet ? A : trois. B : douze. C : six. Mets pause, et choisis ! |
| 05b-reponse | « 6 = 3 + 3 » ; les deux moitiés de la flèche s'éclairent, de part et d'autre de l'axe ; sous C : « entre les 2 points » ; sous B : « le double » ; le choix A s'éclaire. | Réponse A ! L'axe est au milieu : six, c'est trois plus trois. L'œillet est à trois carreaux de l'axe. Six, c'est la distance entre les deux points ! Et douze, c'est le double, au lieu de la moitié. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je compte jusqu'à l'axe » ; « je reporte de l'autre côté » ; « même ligne ». | Pour construire le reflet d'un point, je compte les carreaux jusqu'à l'axe, puis je reporte le même nombre de l'autre côté, sur la même ligne. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les yeux du hibou »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt à la tombée de la nuit ; un hibou sur une branche ; Ti Margo, lampe frontale, le dessine sur un quadrillage, l'axe au milieu du bec ; l'œil gauche à 3 carreaux de l'axe. | Salut ! Je dessine ce hibou. L'axe passe au milieu de son bec. Son œil gauche est à trois carreaux de l'axe. |
| 01-question | Choix A « à 6 carreaux de l'axe », B « à 3 carreaux de l'axe, à la même hauteur », C « à 3 carreaux de l'axe, mais plus bas ». | Question ! Où dois-je dessiner l'œil droit ? A : à six carreaux de l'axe. B : à trois carreaux de l'axe, à la même hauteur. C : à trois carreaux de l'axe, mais plus bas. Mets pause, et choisis ! |
| 01b-reponse | « 1, 2, 3 » de chaque côté ; l'œil droit s'ouvre, à la même hauteur ; le hibou cligne des deux yeux ; le choix B s'éclaire. | Réponse B ! Même distance, de l'autre côté, à la même hauteur. Le hibou me regarde avec ses deux yeux ! |
| 02-commentaire | Le hibou ; « œil gauche : 4 carreaux de l'axe » ; « entre les 2 yeux : ? ». | À toi : si l'œil gauche était à quatre carreaux de l'axe, combien de carreaux y aurait-il entre les deux yeux ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 81 — `ce2_symetrie_defi` — « Défi de symétrie »

### Paysage (≈ 1 min 30) — « Le portail du métallier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de métal ; Antoine, masque relevé et gants de cuir, soude une volute sur un grand portail à deux battants ; des étincelles. | Salut ! Antoine est métallier : il fabrique des portails et des grilles en métal. Ses portails sont symétriques. |
| 01-defi | « Défi ! » ; « je plie » ; « je compte les axes » ; « je reporte à la même distance ». | Pour un défi de symétrie, je plie en pensée, je compte les axes, et je reporte chaque point à la même distance de l'axe. |
| 02-portail | Le portail en grand ; l'axe entre les deux battants ; chaque volute de gauche s'allume avec sa volute de droite. | L'axe du portail passe entre les deux battants. Chaque volute de gauche a sa volute à droite. |
| 03-moitie | Un battant seul, puis son reflet qui apparaît : « la moitié + son reflet = le portail entier ». | Il suffit de dessiner un battant : avec son reflet, on obtient le portail entier. |
| 04-question | Une plaque carrée et une plaque rectangle, posées sur l'établi. Choix A « le rectangle, 2 de plus », B « le carré, 2 de plus », C « autant toutes les deux ». | Question ! Antoine découpe une plaque carrée et une plaque rectangle. Laquelle a le plus d'axes de symétrie ? A : le rectangle, deux de plus. B : le carré, deux de plus. C : autant toutes les deux. Mets pause, et choisis ! |
| 04b-reponse | Le carré et ses 4 axes ; le rectangle et ses 2 axes ; « 4 − 2 = 2 » ; « 4 côtés égaux : les diagonales sont des axes » ; le choix B s'éclaire. | Réponse B ! Le carré a quatre axes, le rectangle deux : quatre moins deux, le carré en a deux de plus. Ce sont ses quatre côtés égaux qui font de ses diagonales des axes ! |
| 05-question | Sur le quadrillage du plan, une barre horizontale part de l'axe et va à 3 carreaux vers la gauche. Choix A « 3 », B « 9 », C « 6 ». | Question ! Antoine soude une barre qui part de l'axe et va à trois carreaux vers la gauche. Avec son reflet, combien de carreaux mesure la barre entière ? A : trois. B : neuf. C : six. Mets pause, et choisis ! |
| 05b-reponse | Le reflet de la barre apparaît à droite : « 3 + 3 = 6 » ; sous A : « la moitié seulement » ; sous B : « 3 × 3 » ; le choix C s'éclaire. | Réponse C ! Trois carreaux à gauche de l'axe, et leur reflet, trois carreaux à droite : trois plus trois, six. Trois, c'est la moitié seulement ! Et neuf, c'est trois fois trois. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « carré : 4 axes, rectangle : 2 » ; « même distance, de l'autre côté » ; « la moitié + son reflet ». | Le carré a quatre axes, le rectangle deux. Chaque point a son reflet à la même distance, de l'autre côté. Et une moitié, avec son reflet, donne la figure entière. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les lettres des gradins »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade ; sur les gradins, des supporters tiennent de grandes lettres blanches ; Ti Margo, écharpe du club, montre la lettre « H ». | Salut ! Au stade, les supporters forment des mots avec de grandes lettres. Regarde ce H ! |
| 01-question | Le « H » en grand. Choix A « 2 », B « 0 », C « 1 ». | Question ! Combien d'axes de symétrie a la lettre H ? A : deux. B : zéro. C : un. Mets pause, et choisis ! |
| 01b-reponse | Le H se plie de haut en bas : il se superpose ; puis de gauche à droite : il se superpose ; « 2 axes » ; le choix A s'éclaire ; les supporters lèvent les bras. | Réponse A ! Je plie le H de gauche à droite : ça marche. Et de haut en bas : ça marche aussi. Deux axes ! |
| 02-commentaire | Des lettres capitales sur les gradins ; « axe ? ». | À toi : écris ton prénom en capitales. Quelles lettres ont un axe de symétrie ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 82 — `ce2_algo_instruction` — « Lire un programme d'instructions »

### Paysage (≈ 1 min 30) — « Le robot de la magasinière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand entrepôt aux étagères chargées de colis ; Nadia, gilet jaune et chaussures de sécurité, scanne un colis ; un petit robot plat à roulettes attend à ses pieds ; le sol est quadrillé. | Salut ! Nadia est magasinière : elle range et prépare les colis dans un grand entrepôt. Un petit robot l'aide à les transporter. Il suit un programme. |
| 01-programme | Les blocs empilés : « avancer de 2 cases », « tourner à gauche », « avancer de 3 cases » ; une flèche de haut en bas. | Un programme, c'est une liste d'instructions. Le robot les fait une par une, de haut en bas, dans l'ordre. |
| 02-suivre | Chaque bloc s'éclaire pendant que le robot l'exécute : 2 cases, le virage, 3 cases ; il arrive devant une étagère. | Avancer de deux cases. Tourner à gauche. Avancer de trois cases. Le robot arrive devant l'étagère. |
| 03-ordre | Deux robots côte à côte : « avancer, puis tourner » et « tourner, puis avancer » ; ils arrivent à deux endroits différents. | Attention : avancer puis tourner, ce n'est pas tourner puis avancer. Le robot n'arrive pas au même endroit ! |
| 04-question | Les blocs « avancer de 2 cases », « avancer de 3 cases », tout droit. Choix A « 5 », B « 2 », C « 3 ». | Question ! Le programme dit : avancer de deux cases, puis avancer de trois cases, tout droit. De combien de cases le robot avance-t-il en tout ? A : cinq. B : deux. C : trois. Mets pause, et choisis ! |
| 04b-reponse | Le robot avance « 1, 2 », puis « 3, 4, 5 » ; « 2 + 3 = 5 » ; sous B et C : « une seule instruction » ; le choix A s'éclaire. | Réponse A ! Deux avancées dans la même direction s'additionnent : deux plus trois, cinq. Deux et trois, ce ne sont que les instructions une par une ! |
| 05-question | Le robot sur le quadrillage, il regarde vers la droite ; les blocs « avancer de 3 cases », « tourner à gauche », « avancer de 2 cases » ; trois colis : C (3 cases à droite, puis 2 vers le haut), A (3 à droite, puis 2 vers le bas), B (2 à droite, puis 3 vers le haut). Le chemin n'est PAS dessiné. | Question ! Le robot regarde vers la droite. Le programme dit : avancer de trois cases, tourner à gauche, avancer de deux cases. Quel colis va-t-il chercher ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | Le robot exécute bloc par bloc : 3 cases vers la droite ; il tourne et regarde vers le haut ; 2 cases vers le haut : colis C ; sous A : « tourné à droite » ; sous B : « nombres échangés » ; le choix C s'éclaire. | Réponse C ! Trois cases vers la droite. Tourner à gauche : il regarde maintenant vers le haut. Puis deux cases vers le haut : le colis C. Le colis A, c'est s'il avait tourné à droite. Et le colis B, en échangeant les deux nombres ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « de haut en bas, dans l'ordre » ; « avancer puis tourner ≠ tourner puis avancer » ; « même direction : j'additionne ». | Un programme se lit de haut en bas, dans l'ordre. Avancer puis tourner, ce n'est pas tourner puis avancer. Et deux avancées dans la même direction s'additionnent. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le hérisson du jardin »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin le soir, sur un quadrillage d'herbe ; un hérisson tourné vers le haut ; trois pommes tombées, marquées A, B, C ; Ti Margo tient les blocs du programme. | Salut ! Mon hérisson a faim. Je lui écris un programme pour qu'il trouve une pomme. |
| 01-question | Les blocs « avancer de 2 cases », « tourner à droite », « avancer d'1 case » ; les pommes : B (2 vers le haut, puis 1 à droite), A (2 vers le haut, puis 1 à gauche), C (2 à droite, puis 1 vers le haut). | Question ! Le hérisson regarde vers le haut. Il avance de deux cases, tourne à droite, et avance d'une case. Quelle pomme trouve-t-il ? A, B, ou C ? Mets pause, et choisis ! |
| 01b-reponse | Le hérisson exécute bloc par bloc : 2 vers le haut, il tourne à droite, 1 case : pomme B ; il croque ; le choix B s'éclaire. | Réponse B ! Deux cases vers le haut, il tourne à droite, une case vers la droite : la pomme B ! Miam ! |
| 02-commentaire | Le hérisson sur la pomme B ; son point de départ clignote ; « ? ». | À toi : écris un programme pour que le hérisson revienne à son point de départ. Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 83 — `ce2_algo_deplacement` — « Coder un déplacement sur un quadrillage »

### Paysage (≈ 1 min 30) — « Le labyrinthe du tailleur de haies »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand labyrinthe de haies vertes, vu d'en haut, posé sur un quadrillage ; Mathis, gants et lunettes, taille une haie avec un taille-haie ; des feuilles volent. | Salut ! Mathis est tailleur de haies : il taille les haies d'un grand labyrinthe de verdure. Pour ne pas se perdre, il code son chemin. |
| 01-coder | « à chaque étape : une direction + un nombre de cases » ; « 3 → = 3 cases vers la droite ». | Pour coder un déplacement, j'écris à chaque étape une direction, et un nombre de cases. |
| 02-code | Un chemin : 3 cases vers la droite, puis 2 vers le haut ; le code s'écrit : « 3 →, 2 ↑ ». | Ce chemin : trois cases vers la droite, puis deux vers le haut. Je le code : trois vers la droite, deux vers le haut. |
| 03-regrouper | Le même chemin codé de deux façons : « → → → ↑ ↑ » (5 flèches) et « 3 →, 2 ↑ » (2 instructions). | Je peux écrire une flèche par case : cinq flèches. Ou regrouper les cases : deux instructions suffisent. |
| 04-question | Le chemin de Mathis dessiné dans le labyrinthe : 2 vers le haut, 4 vers la droite, 1 vers le bas. Choix A « 4 →, 2 ↑, 1 ↓ », B « 2 ↑, 4 →, 1 ↓ », C « 2 ↑, 4 →, 1 ↑ ». | Question ! Quel code décrit le chemin de Mathis ? A : quatre vers la droite, deux vers le haut, un vers le bas. B : deux vers le haut, quatre vers la droite, un vers le bas. C : deux vers le haut, quatre vers la droite, un vers le haut. Mets pause, et choisis ! |
| 04b-reponse | Le chemin s'éclaire étape par étape : « 2 ↑ », « 4 → », « 1 ↓ » ; sous A : Mathis se cogne à une haie, « l'ordre changé » ; sous C : « monte au lieu de descendre » ; le choix B s'éclaire. | Réponse B ! D'abord deux vers le haut, puis quatre vers la droite, puis un vers le bas. A a changé l'ordre : dans le labyrinthe, il se cognerait à la haie ! Et C monte au lieu de descendre. |
| 05-question | Une allée sans haie ; Mathis doit aller « 4 → et 2 ↑ ». Choix A « 2 », B « 6 », C « 4 ». | Question ! Mathis doit aller à quatre cases vers la droite et à deux cases vers le haut. Combien d'instructions lui faut-il, au minimum ? A : deux. B : six. C : quatre. Mets pause, et choisis ! |
| 05b-reponse | « 4 → » : une instruction ; « 2 ↑ » : une autre ; « 2 instructions » ; sous B : « → → → → ↑ ↑ : une flèche par case, 4 + 2 = 6 » ; le choix A s'éclaire. | Réponse A ! Quatre vers la droite, c'est une instruction. Deux vers le haut, c'en est une autre. Deux instructions ! Six, c'est une flèche par case : quatre plus deux. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « une direction + un nombre de cases » ; « dans l'ordre du chemin » ; « je peux regrouper les cases ». | Pour coder un chemin, j'écris à chaque étape une direction et un nombre de cases, dans l'ordre du chemin. Et je peux regrouper les cases. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le crabe sur le sable »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plage ; un petit crabe sur le sable quadrillé ; Ti Margo, seau et pelle, note son chemin : « 3 →, 1 ← ». | Salut ! Ce crabe marche de côté : trois cases vers la droite, puis une case vers la gauche. |
| 01-question | Choix A « 1 → », B « 4 → », C « 2 → ». | Question ! Quel code plus court l'amène au même endroit ? A : un vers la droite. B : quatre vers la droite. C : deux vers la droite. Mets pause, et choisis ! |
| 01b-reponse | « 3 − 1 = 2 » ; le crabe fait « 2 → » d'un coup et s'arrête au même endroit ; sous B : « 3 + 1 : mais il a reculé ! » ; le choix C s'éclaire. | Réponse C ! Trois vers la droite, un vers la gauche : trois moins un, deux. Un seul code : deux vers la droite ! Quatre, ce serait oublier qu'il a reculé. |
| 02-commentaire | Le crabe ; la mer en bas à droite ; « 2 ↓, puis 3 → » ; « en tout : ? cases ». | À toi : pour aller à la mer, le crabe fait deux cases vers le bas, puis trois vers la droite. Combien de cases en tout ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 84 — `ce2_algo_repetition` — « Utiliser une répétition »

### Paysage (≈ 1 min 30) — « Les étoiles de la sérigraphe »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier d'impression ; Élodie, tablier taché d'encre, passe une raclette sur un cadre tendu de toile ; une étoile s'imprime sur un long tissu posé sur un quadrillage. | Salut ! Élodie est sérigraphe : elle imprime des motifs sur des tissus, avec un cadre et de l'encre. Sur un long tissu, elle répète le même geste. |
| 01-repeter | À gauche, six blocs : « imprimer », « avancer de 2 cases », trois fois ; à droite, le même programme : « répéter 3 fois : imprimer, avancer de 2 cases ». | Au lieu d'écrire trois fois les mêmes instructions, j'écris : répéter trois fois. C'est un raccourci d'écriture. |
| 02-bloc | Le bloc « répéter 3 fois » ; les deux instructions à l'intérieur s'éclairent : « imprimer » et « avancer de 2 cases ». | Tout ce qui est à l'intérieur du bloc est répété : ici, deux instructions, imprimer, puis avancer de deux cases. |
| 03-multiplier | « répéter 3 fois : avancer de 2 cases » ; le cadre avance par bonds « 2, 4, 6 » ; « 3 × 2 = 6 » ; « pas 3 + 2 ». | Répéter trois fois avancer de deux cases : trois fois deux, six cases. On multiplie : on n'additionne pas trois et deux. |
| 04-question | Le programme « répéter 4 fois : imprimer une étoile, avancer de 3 cases ». Choix A « 7 », B « 4 », C « 12 ». | Question ! Le programme d'Élodie dit : répéter quatre fois : imprimer une étoile, avancer de trois cases. De combien de cases le cadre avance-t-il en tout ? A : sept. B : quatre. C : douze. Mets pause, et choisis ! |
| 04b-reponse | Le cadre imprime et avance : « 3, 6, 9, 12 » ; « 4 × 3 = 12 » ; sous A : « 4 + 3 » ; sous B : « 4 étoiles » ; le choix C s'éclaire. | Réponse C ! Quatre fois trois, douze cases. Sept, c'est quatre plus trois : on n'additionne pas ! Et quatre, c'est le nombre d'étoiles. |
| 05-question | Élodie veut « 5 cœurs, un toutes les 2 cases ». Choix A « répéter 2 fois : imprimer, avancer de 5 cases », B « répéter 5 fois : imprimer, avancer de 2 cases », C « répéter 5 fois : imprimer ». | Question ! Élodie veut imprimer cinq cœurs, un toutes les deux cases. Quel programme choisir ? A : répéter deux fois : imprimer, avancer de cinq cases. B : répéter cinq fois : imprimer, avancer de deux cases. C : répéter cinq fois : imprimer. Mets pause, et choisis ! |
| 05b-reponse | Le programme B s'exécute : cinq cœurs bien espacés ; sous A : deux cœurs seulement ; sous C : cinq cœurs empilés au même endroit, une grosse tache ; le choix B s'éclaire. | Réponse B ! Cinq cœurs : je répète cinq fois. Et à chaque fois, j'imprime, puis j'avance de deux cases. A a échangé les nombres : deux cœurs seulement ! Et C oublie d'avancer : les cinq cœurs s'imprimeraient au même endroit ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « répéter : un raccourci d'écriture » ; « tout le bloc est répété » ; « répéter 3 fois avancer de 2 : 3 × 2 = 6 ». | Répéter, c'est un raccourci d'écriture : tout le bloc est répété. Et répéter trois fois avancer de deux, c'est trois fois deux : six. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les bonds du kangourou »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande plaine d'herbes sèches ; un kangourou prêt à bondir sur une piste quadrillée ; Ti Margo, chapeau à large bord, tient le programme. | Salut ! Mon kangourou suit un programme : répéter trois fois, bondir de quatre cases. |
| 01-question | Le bloc « répéter 3 fois : bondir de 4 cases ». Choix A « 12 », B « 4 », C « 7 ». | Question ! De combien de cases avance mon kangourou ? A : douze. B : quatre. C : sept. Mets pause, et choisis ! |
| 01b-reponse | Trois bonds : « 4, 8, 12 » ; « 3 × 4 = 12 » ; sous C : « 3 + 4 » ; le choix A s'éclaire. | Réponse A ! Trois fois quatre, douze cases. Hop, hop, hop ! Sept, c'est trois plus quatre : on ne les additionne pas ! |
| 02-commentaire | Le kangourou en plein bond ; « 1 bond : jusqu'à 8 m » ; « répéter 4 fois : ? m ». | À toi : un grand kangourou peut faire des bonds de huit mètres ! S'il répète quatre fois ce bond, combien de mètres parcourt-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 85 — `ce2_algo_corriger` — « Corriger une instruction dans un programme »

### Paysage (≈ 1 min 30) — « La façade de la cordiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La façade d'un grand immeuble, ses fenêtres en quadrillage ; Sarah, casque, harnais et cordes, suspendue en l'air ; une fenêtre fêlée plus bas. | Salut ! Sarah est cordiste : suspendue à des cordes, elle répare les façades des grands immeubles. Son chef lui écrit le chemin jusqu'à la fenêtre à réparer. |
| 01-erreur | Le chemin écrit en blocs ; un bloc clignote en rouge : « une instruction fausse » ; « je ne réécris pas tout ». | Parfois, un programme a une erreur. On ne réécrit pas tout : on cherche l'instruction fausse, et on la corrige. |
| 02-tester | Les blocs « descendre de 3 fenêtres », « aller à droite de 2 fenêtres » ; Sarah descend de 3, glisse de 2 : elle arrive une fenêtre trop loin à droite de la fenêtre fêlée. | Sarah teste le programme : descendre de trois fenêtres, aller à droite de deux. Elle arrive une fenêtre trop loin à droite ! |
| 03-corriger | Le « 2 » du second bloc se change en « 1 » ; Sarah arrive pile devant la fenêtre fêlée ; « trop loin : on demande moins ». | La descente est bonne. C'est la deuxième instruction qui est fausse : à droite d'une fenêtre, pas de deux. Trop loin ? On demande moins. |
| 04-question | Les blocs « descendre de 5 fenêtres », « aller à gauche de 3 fenêtres » ; Sarah arrive une fenêtre trop bas. Choix A « descendre de 4, au lieu de 5 », B « aller à gauche de 2, au lieu de 3 », C « descendre de 6, au lieu de 5 ». | Question ! Le programme dit : descendre de cinq fenêtres, puis aller à gauche de trois. Sarah arrive une fenêtre trop bas. Quelle correction faire ? A : descendre de quatre, au lieu de cinq. B : aller à gauche de deux, au lieu de trois. C : descendre de six, au lieu de cinq. Mets pause, et choisis ! |
| 04b-reponse | « 5 − 1 = 4 » ; le premier bloc se corrige ; Sarah arrive pile devant la fenêtre ; sous B : « le côté était bon » ; sous C : « encore plus bas » ; le choix A s'éclaire. | Réponse A ! Elle est trop bas : elle est descendue trop loin. Je demande moins : cinq moins un, quatre. Le côté gauche était bon, on n'y touche pas ! Et six, ce serait encore plus bas. |
| 05-question | Au pied de l'immeuble, Sarah délimite une zone de sécurité carrée avec un ruban ; le programme « répéter 3 fois : avancer de 4 pas, tourner à droite » ; le ruban ne fait que 3 côtés. Choix A « avancer de 3 pas », B « répéter 4 fois, au lieu de 3 », C « tourner à gauche ». | Question ! En bas, Sarah entoure une zone carrée avec un ruban. Son programme : répéter trois fois : avancer de quatre pas, tourner à droite. Le carré n'est pas fermé ! Que faut-il corriger ? A : avancer de trois pas. B : répéter quatre fois, au lieu de trois. C : tourner à gauche. Mets pause, et choisis ! |
| 05b-reponse | Le « 3 » de « répéter » devient « 4 » ; le quatrième côté se trace et le carré se ferme : « carré : 4 côtés → répéter 4 fois » ; sous A et C : toujours 3 côtés ; le choix B s'éclaire. | Réponse B ! Un carré a quatre côtés : il faut répéter quatre fois. Avec trois pas ou en tournant à gauche, il n'y aurait toujours que trois côtés ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je teste » ; « je trouve l'instruction fausse » ; « trop loin : je demande moins » ; « un carré : répéter 4 fois ». | Pour corriger un programme, je le teste, je trouve l'instruction fausse, et je change seulement elle. Trop loin ? Je demande moins. Et pour un carré, je répète quatre fois. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'abeille et la fleur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un champ de fleurs sur un quadrillage ; une abeille ; Ti Margo, chapeau de paille, montre une fleur violette ; le programme : « avancer de 3 cases », « tourner à gauche », « avancer de 2 cases ». | Salut ! J'ai programmé mon abeille pour aller sur la fleur violette. Mais elle se pose une case trop loin, après le virage ! |
| 01-question | L'abeille posée une case après la fleur violette. Choix A « avancer de 3 cases », B « tourner à gauche », C « avancer de 2 cases ». | Question ! Quelle instruction dois-je corriger ? A : avancer de trois cases. B : tourner à gauche. C : avancer de deux cases. Mets pause, et choisis ! |
| 01b-reponse | Le dernier bloc clignote ; « 2 − 1 = 1 » ; « avancer d'1 case » ; l'abeille se pose sur la fleur violette ; le choix C s'éclaire. | Réponse C ! Après le virage, elle va trop loin : deux moins un, avancer d'une case seulement. Bzz ! Elle butine la bonne fleur. |
| 02-commentaire | Une autre abeille, une case trop loin AVANT le virage ; « quelle instruction ? ». | À toi : si l'abeille allait une case trop loin AVANT le virage, quelle instruction corrigerais-tu ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 86 — `ce2_algo_defi` — « Défi d'algorithmique »

### Paysage (≈ 1 min 30) — « La piscine de la pisciniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin en chantier ; Léonie, casquette et gants, à côté d'une petite pelleteuse ; un petit robot traceur peint une ligne blanche sur l'herbe quadrillée. | Salut ! Léonie est pisciniste : elle construit des piscines. Avant de creuser, elle fait tracer le bord au sol par un petit robot. |
| 01-defi | « Défi ! » ; « 1. dans l'ordre » ; « 2. répéter : je multiplie » ; « 3. je teste ». | Pour un défi de programme, je suis les instructions dans l'ordre, je multiplie les répétitions, et je teste en suivant le robot. |
| 02-carre | Le programme « répéter 4 fois : avancer de 5 cases, tourner à droite » ; le robot trace un carré et revient à son départ. | Pour une piscine carrée, le robot répète quatre fois : avancer de cinq cases, tourner à droite. Il revient à son point de départ. |
| 03-tester | Léonie suit le robot du doigt, case par case ; « le bord se referme ? ». | Avant de creuser, Léonie teste : elle suit le robot case par case, pour être sûre que le bord se referme. |
| 04-question | Le programme « répéter 4 fois : avancer de 3 cases, tourner à droite » ; le petit bassin pas encore tracé. Choix A « 7 », B « 3 », C « 12 ». | Question ! Léonie programme un petit bassin : répéter quatre fois : avancer de trois cases, tourner à droite. Combien de cases le robot parcourt-il en tout ? A : sept. B : trois. C : douze. Mets pause, et choisis ! |
| 04b-reponse | Le robot trace les 4 côtés : « 3, 6, 9, 12 » ; « 4 × 3 = 12 » ; sous A : « 4 + 3 » ; sous B : « un seul côté » ; le choix C s'éclaire. | Réponse C ! Quatre côtés de trois cases : quatre fois trois, douze. Sept, c'est quatre plus trois. Et trois, c'est un seul côté ! |
| 05-question | Le programme de la grande piscine, en blocs : « répéter 4 fois », « avancer de 5 cases », « tourner à droite ». Choix A « 3 », B « 8 », C « 4 ». | Question ! Pour la grande piscine, Léonie a écrit : répéter quatre fois, avancer de cinq cases, tourner à droite. Combien de lignes a-t-elle écrites ? A : trois. B : huit. C : quatre. Mets pause, et choisis ! |
| 05b-reponse | Les 3 lignes s'éclairent : « 1, 2, 3 » ; sous B : « 8 gestes du robot : 4 fois avancer, 4 fois tourner » ; sous C : « 4 tours » ; le choix A s'éclaire. | Réponse A ! Trois lignes : répéter, avancer, tourner. Huit, ce sont les gestes du robot : quatre fois avancer, quatre fois tourner. Et quatre, le nombre de tours ! Je compte les lignes écrites, pas les gestes. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « dans l'ordre » ; « répéter : je multiplie » ; « lignes écrites ≠ gestes du robot ». | Dans un défi, je suis les instructions dans l'ordre, et je multiplie les répétitions. Et les lignes écrites, ce ne sont pas les gestes du robot. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tour du terrain »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de sport rectangle, quadrillé ; Ti Margo, en short et baskets, au coin ; son entraîneur tient un panneau avec le programme. | Salut ! Mon entraîneur me donne un programme pour faire le tour du terrain en courant. |
| 01-question | Le panneau : « répéter 2 fois : courir 5 cases, tourner à gauche, courir 3 cases, tourner à gauche ». Choix A « 8 », B « 16 », C « 10 ». | Question ! Répéter deux fois : courir cinq cases, tourner à gauche, courir trois cases, tourner à gauche. Combien de cases je cours en tout ? A : huit. B : seize. C : dix. Mets pause, et choisis ! |
| 01b-reponse | Ti Margo court : un passage du bloc « 5 + 3 = 8 » ; deux passages « 2 × 8 = 16 » ; il revient au coin ; sous A : « un seul passage » ; sous C : « 5 × 2 : les 3 cases oubliées » ; le choix B s'éclaire. | Réponse B ! Un passage du bloc : cinq plus trois, huit cases. Répété deux fois : deux fois huit, seize ! Huit, c'est un seul passage. Et dix, c'est cinq fois deux, en oubliant les trois cases. |
| 02-commentaire | Un carré de « 6 cases » de côté ; « répéter … fois : … » ; « ? ». | À toi : écris un programme avec une répétition pour faire le tour d'un carré de six cases de côté. Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
