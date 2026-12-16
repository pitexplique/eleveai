# Ti Margo : fin du CM2, lot 8, pourcentages et échelles (9 micros), paysage + short, 16/12/2026

Plan : `manim/REPRISE-ti-margo-cm2-fin.md` (lot 8, n° 66 à 74). Micros, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm2/microSkills.ts` :
`pourcentage_comprendre`, `pourcentage_fraction_decimal`, `pourcentage_calculer`, `pourcentage_probleme`, `pourcentage_defi`, `echelle_comprendre`,
`echelle_distance_reelle`, `echelle_distance_plan`, `echelle_defi`.
Périmètre et pièges : banques du coach `pourcentages.bank.ts` et `echelles.bank.ts` (CM2) : 50 %, 25 %, 75 %, 10 % et les dizaines ; l'échelle est
toujours dite « 1 cm représente … » (jamais « 1/100 ») ; pièges : unité, ajouter au lieu de multiplier, multiplier au lieu de diviser.

Règles suivies (les mêmes qu'aux lots 1 à 7) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, et la question vient de son travail. Métiers aux noms COURANTS : vendeuse,
  informaticien, hôtesse de l'air, brocanteur, enquêtrice, cheffe de chantier, agent immobilier, géomètre, archéologue (5 femmes, 4 hommes). Grep du
  16/12 sur les autres `manim/SCRIPTS-ti-margo-*.md` : aucun de ces métiers n'a déjà son épisode. Aucun lieu nommé dans les paysages.
- Shorts : sport (tirs au but, fléchettes, spéléologie), nature (méduse, iceberg, tortue luth, tyrannosaure, ours polaire, gnous).
  Aucune touche réunionnaise dans ce lot.
- Une fraction s'écrit avec une barre HORIZONTALE dans les films ; « % » se dit « pour cent », et une espace insécable le précède.
- Compte à rebours de 8 s, barre visible. 27 questions : 9 A, 9 B, 9 C ; dans un épisode, jamais deux fois la même lettre ; les choix chiffrés
  jamais rangés dans l'ordre ; chaque mauvais choix est une vraie erreur d'élève.
- Ceinture blanche. Chaque nombre dit est écrit à l'écran au moment où il est dit ; jamais le résultat avant la réponse.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons des lots passés : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; longueurs des dessins de règle JUSTES (chaque centimètre a la même longueur).
- Ordres de grandeur réels (à peu près) : méduse 95 % d'eau, pastèque 92 %, iceberg 90 % sous l'eau, tortue luth 80 œufs par ponte,
  tyrannosaure 12 m, diplodocus 26 m, ours polaire 30 km dans une journée, voyage des gnous 800 km par an.

État : « Go voix 66-74 » de Frédéric le 16/12/2026, sans retouche. Socle fait (voix, instants, séries) ; films à écrire.

Séries prévues : `margo-pe-cm2` (shorts) et `margo-pe-cm2-paysage`. YouTube : une paire par jour, du 12/02/2029 au 20/02/2029 (RÉSERVÉ).
Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 66 à 74.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 66 | `pourcentage_comprendre` | pourcentage | Les étiquettes de la vendeuse | La méduse | B, A · C | 12/02/2029 |
| 67 | `pourcentage_fraction_decimal` | pourcentage-fraction | Les tablettes de l'informaticien | L'iceberg | C, B · A | 13/02/2029 |
| 68 | `pourcentage_calculer` | pourcentage-calculer | Les sièges de l'hôtesse de l'air | Les tirs au but | A, C · B | 14/02/2029 |
| 69 | `pourcentage_probleme` | pourcentage-probleme | Les soldes du brocanteur | La tortue luth | B, C · A | 15/02/2029 |
| 70 | `pourcentage_defi` | pourcentage-defi | Le sondage de l'enquêtrice | Les fléchettes | C, A · B | 16/02/2029 |
| 71 | `echelle_comprendre` | echelle | Le plan de la cheffe de chantier | Le tyrannosaure | A, B · C | 17/02/2029 |
| 72 | `echelle_distance_reelle` | echelle-en-vrai | Les visites de l'agent immobilier | La spéléologie | B, A · C | 18/02/2029 |
| 73 | `echelle_distance_plan` | echelle-sur-le-plan | Les terrains de la géomètre | L'ours polaire | C, B · A | 19/02/2029 |
| 74 | `echelle_defi` | echelle-defi | Les fouilles de l'archéologue | Les gnous | A, C · B | 20/02/2029 |

---

## 66 — `pourcentage_comprendre` — « Comprendre un pourcentage simple »

### Paysage (≈ 1 min 30) — « Les étiquettes de la vendeuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boutique de vêtements ; Aminata, badge sur la veste, plie un pull ; des cintres derrière elle. | Salut ! Aminata est vendeuse dans une boutique de vêtements : elle range les rayons, plie les pulls et conseille les clients. |
| 01-etiquette | Gros plan sur l'étiquette d'un pull : « 60 % coton ». | Sur l'étiquette d'un pull, je lis : soixante pour cent de coton. Que veut dire « pour cent » ? |
| 02-cent-cases | Le pull devient une grille de 100 cases ; 60 cases se colorient ; « 60 % = 60 sur 100 ». | « Pour cent », ça veut dire : sur cent. Je découpe le tissu en cent cases pareilles : soixante cases sont en coton ! |
| 03-reste | Les 40 cases restantes changent de couleur ; « 100 − 60 = 40 » ; « 40 % laine » ; « tout le pull : 100 % ». | Et le reste ? Cent moins soixante, quarante : quarante pour cent de laine ! Le pull entier, c'est toujours cent pour cent. |
| 04-question | Une écharpe ; étiquette « 80 % soie, le reste en laine ». Choix A « 80 % », B « 20 % », C « 100 % ». | Question ! Une écharpe contient quatre-vingts pour cent de soie. Le reste, c'est de la laine. Quel pourcentage de laine ? A : quatre-vingts pour cent. B : vingt pour cent. C : cent pour cent. Mets pause, et choisis ! |
| 04b-reponse | Grille de 100 cases, 80 puis 20 ; « 100 − 80 = 20 » ; sous A : « la soie » ; sous C : « toute l'écharpe » ; le choix B s'éclaire. | Réponse B ! L'écharpe entière, c'est cent pour cent. Cent moins quatre-vingts, vingt pour cent de laine ! A donne la soie, et C donne toute l'écharpe. |
| 05-question | Un tee-shirt ; étiquette « 100 % coton ». Choix A « il est tout en coton », B « il pèse 100 g », C « il est à moitié en coton ». | Question ! Sur un tee-shirt, je lis : cent pour cent coton. Qu'est-ce que ça veut dire ? A : il est tout en coton. B : il pèse cent grammes. C : il est à moitié en coton. Mets pause, et choisis ! |
| 05b-reponse | Grille de 100 cases, toutes coloriées ; « 100 sur 100 = tout » ; sous B : « % n'est pas une masse » ; sous C : « la moitié : 50 % » ; le choix A s'éclaire. | Réponse A ! Cent sur cent, c'est tout : il n'y a que du coton ! B confond avec une masse en grammes. Et C, la moitié, ce serait cinquante pour cent. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. % veut dire : sur 100 » ; « 2. le tout : 100 % » ; « 3. le reste : 100 − … ». | Pour cent veut dire : sur cent. Le tout, c'est cent pour cent. Et pour trouver le reste, je pars de cent, et j'enlève ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La méduse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le fond de la mer ; une méduse transparente flotte ; Ti Margo, masque et tuba, la regarde de loin. | Salut ! Regarde cette méduse : elle est presque toute en eau ! |
| 01-question | « 95 % d'eau » ; « le reste : ? ». Choix A « 15 % », B « 95 % », C « 5 % ». | Question ! Son corps contient environ quatre-vingt-quinze pour cent d'eau. Quel pourcentage n'est pas de l'eau ? A : quinze pour cent. B : quatre-vingt-quinze pour cent. C : cinq pour cent. Mets pause, et choisis ! |
| 01b-reponse | Grille de 100 cases : 95 bleues, 5 roses ; « 100 − 95 = 5 » ; sous A : « 95 + 15 = 110 » ; sous B : « l'eau » ; le choix C s'éclaire. | Réponse C ! Cent moins quatre-vingt-quinze, cinq pour cent seulement ! Avec A, le total ferait cent dix. Et B, c'est l'eau. |
| 02-commentaire | Une tranche de pastèque ; « 92 % d'eau » ; « le reste : ? ». | À toi : une pastèque contient environ quatre-vingt-douze pour cent d'eau. Quel pourcentage n'est pas de l'eau ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 67 — `pourcentage_fraction_decimal` — « Relier pourcentage, fraction et nombre décimal »

### Paysage (≈ 1 min 30) — « Les tablettes de l'informaticien »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier ; Loïc, lunettes, branche une tablette ; des ordinateurs et des câbles sur la table. | Salut ! Loïc est informaticien : il répare les ordinateurs, installe des logiciels et dépanne les écoles. |
| 01-moitie | Une grande batterie à moitié pleine ; « 50 % = 50/100 = 1/2 = 0,5 ». | La batterie de cette tablette est à cinquante pour cent. Cinquante sur cent, c'est la moitié : un demi. En nombre décimal : zéro virgule cinq ! |
| 02-quart | La batterie coupée en 4 parts pareilles, une part pleine ; « 25 % = 25/100 = 1/4 = 0,25 ». | Vingt-cinq pour cent : je coupe la batterie en quatre parts pareilles, et une seule est pleine. C'est un quart ! Vingt-cinq centièmes : zéro virgule vingt-cinq. |
| 03-dixieme | La batterie coupée en 10 parts, une part pleine ; « 10 % = 10/100 = 1/10 = 0,1 ». | Et dix pour cent ? Dix centièmes, c'est un dixième : zéro virgule un ! |
| 04-question | Une barre de téléchargement « 75 % ». Choix A « 1/4 », B « 7/5 », C « 3/4 ». | Question ! Loïc installe un logiciel : soixante-quinze pour cent, c'est déjà fait. Quelle fraction est déjà faite ? A : un quart. B : sept cinquièmes. C : trois quarts. Mets pause, et choisis ! |
| 04b-reponse | La barre en 4 parts de 25 %, trois pleines ; « 75 % = 3 × 25 % = 3/4 » ; sous A : « ce qui reste » ; sous B : « plus que 1 ! » ; le choix C s'éclaire. | Réponse C ! Soixante-quinze, c'est trois fois vingt-cinq : donc trois quarts ! A, c'est ce qui reste à faire. Et B recopie les chiffres sept et cinq : c'est plus grand que un ! |
| 05-question | Un disque dur rempli à « 20 % ». Choix A « 20 », B « 0,2 », C « 2 ». | Question ! Le disque dur est rempli à vingt pour cent. Quel nombre décimal est égal à vingt pour cent ? A : vingt. B : zéro virgule deux. C : deux. Mets pause, et choisis ! |
| 05b-reponse | « 20 % = 20/100 = 2/10 = 0,2 » ; sous A : « “sur 100” oublié » ; sous C : « divisé par 10 seulement » ; le choix B s'éclaire. | Réponse B ! Vingt sur cent : vingt centièmes, c'est deux dixièmes. Zéro virgule deux ! A oublie « sur cent », et C divise par dix au lieu de cent. |
| 06-appris | « Ce que tu as appris », en haut, centré ; trois lignes : « 50 % = 1/2 = 0,5 » ; « 25 % = 1/4 = 0,25 » ; « 10 % = 1/10 = 0,1 ». | Trois à connaître par cœur ! Cinquante pour cent, un demi, zéro virgule cinq. Vingt-cinq pour cent, un quart, zéro virgule vingt-cinq. Dix pour cent, un dixième, zéro virgule un ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'iceberg »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une mer glacée ; un iceberg, on ne voit que sa pointe ; Ti Margo, gros bonnet, dans une barque. | Salut ! De cet iceberg, je ne vois que la pointe. Presque toute la glace est cachée sous l'eau ! |
| 01-question | Coupe de la mer ; sous l'eau « 90 % ». Choix A « 9/10 », B « 1/10 », C « 1/2 ». | Question ! Environ quatre-vingt-dix pour cent de l'iceberg est sous l'eau. Quelle fraction ? A : neuf dixièmes. B : un dixième. C : un demi. Mets pause, et choisis ! |
| 01b-reponse | L'iceberg en 10 parts, 9 sous l'eau ; « 90 % = 90/100 = 9/10 » ; sous B : « la pointe » ; sous C : « 50 % » ; le choix A s'éclaire. | Réponse A ! Quatre-vingt-dix sur cent, c'est neuf sur dix : neuf dixièmes ! B, c'est la pointe que je vois. Et C, ce serait cinquante pour cent. |
| 02-commentaire | « 30 % = ? ». | À toi : trente pour cent, c'est quelle fraction ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 68 — `pourcentage_calculer` — « Calculer un pourcentage simple »

### Paysage (≈ 1 min 30) — « Les sièges de l'hôtesse de l'air »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | L'allée d'un avion ; Mélanie, foulard et uniforme bleu, accueille les passagers. | Salut ! Mélanie est hôtesse de l'air : elle accueille les passagers, explique les consignes de sécurité et sert les repas. |
| 01-moitie | Un avion vu de dessus, « 200 sièges » ; la moitié se colorie ; « 50 % de 200 = 200 ÷ 2 = 100 ». | Son avion a deux cents sièges. Cinquante pour cent sont occupés. Cinquante pour cent, c'est la moitié : deux cents divisé par deux, cent sièges ! |
| 02-quart | Les sièges en 4 parts ; « 25 % de 200 = 200 ÷ 4 = 50 » ; puis 3 parts : « 75 % de 200 = 3 × 50 = 150 ». | Vingt-cinq pour cent, c'est un quart : deux cents divisé par quatre, cinquante. Et soixante-quinze pour cent, c'est trois quarts : trois fois cinquante, cent cinquante ! |
| 03-dixieme | Les sièges en 10 parts ; « 10 % de 200 = 200 ÷ 10 = 20 ». | Dix pour cent, c'est un dixième : deux cents divisé par dix, vingt sièges ! |
| 04-question | Un chariot de repas ; « 120 repas, 75 % de plats chauds ». Choix A « 90 », B « 30 », C « 45 ». | Question ! Mélanie sert cent vingt repas. Soixante-quinze pour cent sont des plats chauds. Combien de plats chauds ? A : quatre-vingt-dix. B : trente. C : quarante-cinq. Mets pause, et choisis ! |
| 04b-reponse | « 120 ÷ 4 = 30 » ; « 3 × 30 = 90 » ; sous B : « un seul quart » ; sous C : « 120 − 75 » ; le choix A s'éclaire. | Réponse A ! Un quart de cent vingt, trente. Trois quarts : trois fois trente, quatre-vingt-dix plats chauds ! B s'arrête à un quart. Et C calcule cent vingt moins soixante-quinze ! |
| 05-question | Un petit avion ; « 60 passagers, 10 % d'enfants ». Choix A « 10 », B « 50 », C « 6 ». | Question ! Dans un petit avion, il y a soixante passagers. Dix pour cent sont des enfants. Combien d'enfants ? A : dix. B : cinquante. C : six. Mets pause, et choisis ! |
| 05b-reponse | « 60 ÷ 10 = 6 » ; sous A : « 10 sur 100, pas sur 60 » ; sous B : « 60 − 10 » ; le choix C s'éclaire. | Réponse C ! Dix pour cent, c'est un dixième : soixante divisé par dix, six enfants ! A, ce serait dix enfants sur cent passagers. Et B enlève dix. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 50 % : ÷ 2 » ; « 25 % : ÷ 4 » ; « 75 % : 3 fois le quart » ; « 10 % : ÷ 10 ». | Cinquante pour cent : je divise par deux. Vingt-cinq pour cent : je divise par quatre. Soixante-quinze pour cent : trois fois le quart. Et dix pour cent : je divise par dix ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les tirs au but »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de foot ; Ti Margo, maillot et crampons, pose le ballon face au but. | Salut ! Aujourd'hui, entraînement de tirs au but. Je tire vingt fois ! |
| 01-question | « 20 tirs, 75 % de buts ». Choix A « 5 », B « 15 », C « 10 ». | Question ! Je marque soixante-quinze pour cent de mes vingt tirs. Combien de buts ? A : cinq. B : quinze. C : dix. Mets pause, et choisis ! |
| 01b-reponse | 20 ballons en 4 groupes de 5, 3 groupes au fond du filet ; « 20 ÷ 4 = 5 » ; « 3 × 5 = 15 » ; sous A : « 25 % » ; sous C : « 50 % » ; le choix B s'éclaire. | Réponse B ! Un quart de vingt, cinq. Trois quarts, quinze buts ! A, c'est vingt-cinq pour cent. Et C, c'est cinquante pour cent. |
| 02-commentaire | « 30 tirs, 10 % arrêtés : ? ». | À toi : trente tirs, et la gardienne en arrête dix pour cent. Combien de tirs arrêtés ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 69 — `pourcentage_probleme` — « Résoudre un problème avec un pourcentage simple »

### Paysage (≈ 1 min 30) — « Les soldes du brocanteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boutique pleine d'objets anciens ; Thibault, casquette, frotte une vieille lampe. | Salut ! Thibault est brocanteur : il cherche de vieux objets, les nettoie et les revend. Aujourd'hui, il fait des soldes ! |
| 01-prix | Une lampe ; étiquette « 80 € », puis « − 25 % » ; « nouveau prix : ? ». | Cette lampe coûte quatre-vingts euros. Thibault baisse le prix de vingt-cinq pour cent. Quel est le nouveau prix ? |
| 02-reduction | « 25 % de 80 = 80 ÷ 4 = 20 € » ; « la réduction ». | Première étape : la réduction. Vingt-cinq pour cent, c'est un quart : quatre-vingts divisé par quatre, vingt euros. Attention, ce n'est pas encore le prix ! |
| 03-nouveau-prix | « 80 − 20 = 60 € » ; l'ancien prix est barré ; « 60 € » s'agrandit. | Deuxième étape : j'enlève la réduction. Quatre-vingts moins vingt : la lampe coûte maintenant soixante euros ! |
| 04-question | Un fauteuil « 120 € », « − 10 % ». Choix A « 110 € », B « 108 € », C « 132 € ». | Question ! Un fauteuil coûte cent vingt euros. Thibault baisse le prix de dix pour cent. Quel est le nouveau prix ? A : cent dix euros. B : cent huit euros. C : cent trente-deux euros. Mets pause, et choisis ! |
| 04b-reponse | « 120 ÷ 10 = 12 € » ; « 120 − 12 = 108 € » ; sous A : « 10 € au lieu de 10 % » ; sous C : « ajouté ! » ; le choix B s'éclaire. | Réponse B ! Dix pour cent de cent vingt, douze euros. Cent vingt moins douze, cent huit euros ! A enlève dix euros, pas dix pour cent. Et C ajoute la réduction ! |
| 05-question | Une caisse de « 60 disques » ; « 75 % vendus » ; « il en reste ? ». Choix A « 25 », B « 45 », C « 15 ». | Question ! Thibault a soixante vieux disques. Il en vend soixante-quinze pour cent. Combien de disques lui reste-t-il ? A : vingt-cinq. B : quarante-cinq. C : quinze. Mets pause, et choisis ! |
| 05b-reponse | La caisse en 4 parts de 15 ; 3 parts s'en vont ; « il reste 25 % : 60 ÷ 4 = 15 » ; sous A : « 25 %, pas 25 disques » ; sous B : « les disques vendus » ; le choix C s'éclaire. | Réponse C ! Il reste vingt-cinq pour cent des disques : un quart de soixante, quinze ! A confond vingt-cinq pour cent et vingt-cinq disques. Et B donne les disques vendus. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je calcule le pourcentage » ; « 2. prix baissé : j'enlève » ; « 3. je relis la question ». | D'abord, je calcule le pourcentage. Si le prix baisse, je l'enlève du prix de départ. Et je relis la question : est-ce qu'on me demande la partie, ou ce qui reste ? |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La tortue luth »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plage, la nuit ; une énorme tortue luth pond dans le sable ; Ti Margo chuchote, accroupi, loin derrière. | Salut ! Chut ! Cette tortue luth vient de pondre quatre-vingts œufs dans le sable. |
| 01-question | « 80 œufs, 25 % n'éclosent pas ». Choix A « 60 », B « 20 », C « 55 ». | Question ! Vingt-cinq pour cent des œufs n'éclosent pas. Combien de bébés tortues sortent du nid ? A : soixante. B : vingt. C : cinquante-cinq. Mets pause, et choisis ! |
| 01b-reponse | « 80 ÷ 4 = 20 » ; « 80 − 20 = 60 » ; les bébés courent vers la mer ; sous B : « les œufs perdus » ; sous C : « 80 − 25 » ; le choix A s'éclaire. | Réponse A ! Un quart de quatre-vingts, vingt œufs perdus. Quatre-vingts moins vingt, soixante bébés ! B compte les œufs perdus. Et C enlève vingt-cinq œufs, pas vingt-cinq pour cent. |
| 02-commentaire | « 70 œufs, 10 % n'éclosent pas : ? bébés ». | À toi : soixante-dix œufs, et dix pour cent n'éclosent pas. Combien de bébés ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 70 — `pourcentage_defi` — « Résoudre un défi de pourcentage »

### Paysage (≈ 1 min 30) — « Le sondage de l'enquêtrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rue ; Leïla, tablette à la main, interroge un passant ; des bulles avec des points d'interrogation. | Salut ! Leïla est enquêtrice : elle prépare des questions, interroge les gens et compte les réponses. |
| 01-disque | « 200 personnes » ; un disque : la moitié « voiture 50 % », un quart « bus 25 % », un quart « vélo ? ». | Elle demande à deux cents personnes : comment allez-vous au travail ? Cinquante pour cent répondent : en voiture. Vingt-cinq pour cent : en bus. Et tous les autres : à vélo ! |
| 02-reste | « 50 + 25 = 75 » ; « 100 − 75 = 25 % » dans la part « vélo ». | Le disque entier, c'est cent pour cent. Cinquante plus vingt-cinq, soixante-quinze. Il reste vingt-cinq pour cent : c'est le vélo ! |
| 03-nombre | « 25 % de 200 = 200 ÷ 4 = 50 » ; 50 petits vélos. | Combien de personnes, à vélo ? Un quart de deux cents : deux cents divisé par quatre, cinquante personnes ! |
| 04-question | « 50 personnes, 30 préfèrent le thé » ; « ? % ». Choix A « 30 % », B « 80 % », C « 60 % ». | Question ! Leïla interroge cinquante personnes. Trente préfèrent le thé. Quel pourcentage ? A : trente pour cent. B : quatre-vingts pour cent. C : soixante pour cent. Mets pause, et choisis ! |
| 04b-reponse | « 30 sur 50 » devient « 60 sur 100 », flèches « × 2 » ; sous A : « 30 sur 100 ? Non, sur 50 » ; sous B : « 50 + 30 » ; le choix C s'éclaire. | Réponse C ! Pour avoir cent personnes, je double : trente sur cinquante, c'est soixante sur cent. Soixante pour cent ! A oublie qu'il n'y a que cinquante personnes. Et B ajoute trente et cinquante ! |
| 05-question | Un quart de disque « non : 20 personnes, 25 % » ; « en tout : ? ». Choix A « 80 », B « 5 », C « 45 ». | Question ! Dans un autre sondage, vingt personnes répondent non. C'est vingt-cinq pour cent de toutes les personnes interrogées. Combien de personnes en tout ? A : quatre-vingts. B : cinq. C : quarante-cinq. Mets pause, et choisis ! |
| 05b-reponse | Le quart se recopie 4 fois ; « 4 × 20 = 80 » ; sous B : « 20 ÷ 4 » ; sous C : « 20 + 25 » ; le choix A s'éclaire. | Réponse A ! Vingt personnes, c'est un quart. Le tout, c'est quatre quarts : quatre fois vingt, quatre-vingts personnes ! B divise vingt par quatre : le tout serait plus petit que la partie ! Et C ajoute vingt et vingt-cinq. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le tout : 100 % » ; « 2. je cherche combien sur 100 » ; « 3. 25 % connu → le tout : × 4 ». | Le tout, c'est cent pour cent. Pour trouver un pourcentage, je cherche combien ça ferait sur cent. Et si je connais un quart, je multiplie par quatre pour trouver le tout ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les fléchettes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de jeux ; Ti Margo vise une cible ; des fléchettes plantées dedans, d'autres à côté. | Salut ! J'ai lancé vingt fléchettes, et treize ont touché la cible ! |
| 01-question | « 13 sur 20 » ; « ? % ». Choix A « 13 % », B « 65 % », C « 26 % ». | Question ! Treize fléchettes réussies sur vingt. Quel pourcentage de réussite ? A : treize pour cent. B : soixante-cinq pour cent. C : vingt-six pour cent. Mets pause, et choisis ! |
| 01b-reponse | « 13 sur 20 » devient « 65 sur 100 », flèches « × 5 » ; sous A : « 13 sur 100 » ; sous C : « × 2 » ; le choix B s'éclaire. | Réponse B ! Cent, c'est cinq fois vingt. Donc je multiplie aussi treize par cinq : soixante-cinq pour cent ! A, ce serait treize sur cent. Et C multiplie par deux, au lieu de cinq. |
| 02-commentaire | « 7 sur 10 = ? % ». | À toi : sept fléchettes réussies sur dix. Quel pourcentage ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 71 — `echelle_comprendre` — « Comprendre une échelle simple »

### Paysage (≈ 1 min 30) — « Le plan de la cheffe de chantier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chantier ; Soraya, casque blanc, déplie un grand plan ; une maison se construit derrière elle. | Salut ! Soraya est cheffe de chantier : elle lit les plans, organise les équipes et surveille la sécurité. |
| 01-echelle | Le plan d'une maison ; en bas, un petit trait « 1 cm » et « 1 cm → 2 m ». | Une maison ne tient pas sur une feuille ! Alors, sur le plan, elle est dessinée en tout petit. L'échelle dit : un centimètre sur le plan représente deux mètres en vrai. |
| 02-mur | Une règle sous un mur du plan : 1, 2, 3 cm ; sous chaque centimètre « 2 m », « 4 m », « 6 m ». | Ce mur mesure trois centimètres sur le plan. Un centimètre, deux mètres. Deux centimètres, quatre mètres. Trois centimètres, six mètres en vrai ! |
| 03-pareil | La vraie maison et le plan, côte à côte ; les murs, les portes, les fenêtres se répondent. | Et tout est rapetissé pareil : les murs, les portes, les fenêtres. C'est pour ça que le plan ressemble à la vraie maison ! |
| 04-question | Le même plan, « 1 cm → 2 m » ; un couloir de « 5 cm ». Choix A « 10 m », B « 7 m », C « 10 cm ». | Question ! Sur ce plan, un centimètre représente deux mètres. Un couloir mesure cinq centimètres sur le plan. Et en vrai ? A : dix mètres. B : sept mètres. C : dix centimètres. Mets pause, et choisis ! |
| 04b-reponse | La règle : 5 cm, « 5 × 2 = 10 m » ; sous B : « 5 + 2 » ; sous C : « des mètres, pas des cm » ; le choix A s'éclaire. | Réponse A ! Cinq centimètres, c'est cinq fois deux mètres : dix mètres ! B ajoute cinq et deux. Et C se trompe d'unité : un couloir de dix centimètres, même moi, je n'y passe pas ! |
| 05-question | Le plan d'un immeuble, « 1 cm → 5 m ». Choix A « le plan mesure 5 m », B « 1 cm du plan, c'est 5 m en vrai », C « 1 cm en vrai, c'est 5 m sur le plan ». | Question ! Sur un autre plan, l'échelle dit : un centimètre représente cinq mètres. Quelle phrase est vraie ? A : le plan mesure cinq mètres. B : un centimètre sur le plan, c'est cinq mètres en vrai. C : un centimètre en vrai, c'est cinq mètres sur le plan. Mets pause, et choisis ! |
| 05b-reponse | « plan : 1 cm » → « en vrai : 5 m » ; sous A : « l'échelle ne dit pas ça » ; sous C : « à l'envers ! » ; le choix B s'éclaire. | Réponse B ! Petit sur le plan, grand en vrai ! A parle de la taille de la feuille : l'échelle ne dit pas ça. Et C dit tout à l'envers. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. 1 cm du plan → une longueur en vrai » ; « 2. tout est rapetissé pareil » ; « 3. attention à l'unité ! ». | Un plan, c'est la réalité en plus petit. L'échelle me dit ce que représente un centimètre. Tout est rapetissé pareil. Et je fais attention à l'unité ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tyrannosaure »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une étagère ; une figurine de tyrannosaure ; Ti Margo pose une règle à côté. | Salut ! Voici mon tyrannosaure. Sur ma figurine, un centimètre représente deux mètres ! |
| 01-question | La figurine et la règle « 6 cm » ; « 1 cm → 2 m ». Choix A « 8 m », B « 12 cm », C « 12 m ». | Question ! Ma figurine mesure six centimètres. Quelle était la longueur du vrai tyrannosaure ? A : huit mètres. B : douze centimètres. C : douze mètres. Mets pause, et choisis ! |
| 01b-reponse | « 6 × 2 = 12 m » ; l'ombre géante du tyrannosaure ; sous A : « 6 + 2 » ; sous B : « l'unité ! » ; le choix C s'éclaire. | Réponse C ! Six fois deux mètres, douze mètres : aussi long qu'un bus ! A ajoute, et B se trompe d'unité. |
| 02-commentaire | Une figurine de diplodocus « 13 cm » ; « 1 cm → 2 m ». | À toi : même échelle, mon diplodocus mesure treize centimètres. Et le vrai ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 72 — `echelle_distance_reelle` — « Calculer une distance réelle avec une échelle »

### Paysage (≈ 1 min 30) — « Les visites de l'agent immobilier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Devant une maison « À vendre » ; Mehdi, veste et trousseau de clés, ouvre la porte à un couple. | Salut ! Mehdi est agent immobilier : il fait visiter les maisons, prend des photos et aide les gens à trouver leur logement. |
| 01-mesurer | Le plan d'un jardin, « 1 cm → 3 m » ; une règle : « 7 cm ». | Un client demande : quelle est la longueur du jardin, en vrai ? Sur le plan, un centimètre représente trois mètres. Je mesure avec ma règle : sept centimètres. |
| 02-multiplier | Sept petits traits de 1 cm, « 3 m » sous chacun ; « 7 × 3 = 21 m ». | Chaque centimètre représente trois mètres. Sept fois trois, vingt et un. Le jardin mesure vingt et un mètres ! |
| 03-unite | Deux colonnes : « sur le plan : cm » et « en vrai : m ». | Attention à l'unité ! Sur le plan, je mesure en centimètres. En vrai, je réponds en mètres. |
| 04-question | La carte du quartier, « 1 cm → 200 m » ; entre la maison et l'école « 4 cm ». Choix A « 204 m », B « 800 m », C « 50 m ». | Question ! Sur la carte du quartier, un centimètre représente deux cents mètres. L'école est à quatre centimètres de la maison. Quelle distance, en vrai ? A : deux cent quatre mètres. B : huit cents mètres. C : cinquante mètres. Mets pause, et choisis ! |
| 04b-reponse | « 4 × 200 = 800 m » ; sous A : « 200 + 4 » ; sous C : « 200 ÷ 4 » ; le choix B s'éclaire. | Réponse B ! Quatre fois deux cents, huit cents mètres ! A ajoute quatre. Et C divise : un seul centimètre fait déjà deux cents mètres, cinquante, c'est trop petit ! |
| 05-question | Le plan de la maison, « 1 cm → 2 m » ; le salon « 3,5 cm ». Choix A « 7 m », B « 5,5 m », C « 6 m ». | Question ! Sur le plan de la maison, un centimètre représente deux mètres. Le salon mesure trois virgule cinq centimètres. Et en vrai ? A : sept mètres. B : cinq virgule cinq mètres. C : six mètres. Mets pause, et choisis ! |
| 05b-reponse | « 3 × 2 = 6 » ; « 0,5 × 2 = 1 » ; « 3,5 × 2 = 7 m » ; sous B : « 3,5 + 2 » ; sous C : « le demi-centimètre oublié » ; le choix A s'éclaire. | Réponse A ! Trois centimètres, six mètres. Et un demi-centimètre, un mètre. En tout, sept mètres ! B ajoute deux. Et C oublie le demi-centimètre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je mesure sur le plan » ; « 2. je multiplie par ce que représente 1 cm » ; « 3. je réponds avec la bonne unité ». | Pour trouver la distance en vrai, je mesure sur le plan. Je multiplie par ce que représente un centimètre. Et je réponds avec la bonne unité ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La spéléologie »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | L'entrée d'une grotte ; Ti Margo, casque et lampe frontale, regarde un plan ; des stalactites. | Salut ! Casque, lampe, et plan de la grotte : je pars explorer sous la terre ! |
| 01-question | Le plan, « 1 cm → 20 m » ; une galerie « 7 cm ». Choix A « 27 m », B « 14 m », C « 140 m ». | Question ! Sur mon plan, un centimètre représente vingt mètres. La galerie mesure sept centimètres. Et en vrai ? A : vingt-sept mètres. B : quatorze mètres. C : cent quarante mètres. Mets pause, et choisis ! |
| 01b-reponse | « 7 × 20 = 140 m » ; sous A : « 20 + 7 » ; sous B : « 7 × 2 » ; le choix C s'éclaire. | Réponse C ! Sept fois vingt, cent quarante mètres ! A ajoute, et B calcule sept fois deux, et oublie le zéro. |
| 02-commentaire | « 1 cm → 20 m » ; une galerie « 9 cm ». | À toi : une autre galerie mesure neuf centimètres sur le même plan. Et en vrai ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 73 — `echelle_distance_plan` — « Calculer une distance sur un plan avec une échelle »

### Paysage (≈ 1 min 30) — « Les terrains de la géomètre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand terrain ; Fanny, gilet jaune, regarde dans un appareil posé sur trois pieds ; des piquets de couleur. | Salut ! Fanny est géomètre : elle mesure les terrains, plante des repères et dessine les plans. |
| 01-en-vrai | Le terrain « 40 m » ; une feuille blanche ; « 1 cm → 10 m » ; « sur le plan : ? cm ». | En vrai, ce terrain mesure quarante mètres de long. Sur le plan de Fanny, un centimètre représente dix mètres. Quelle longueur doit-elle dessiner ? |
| 02-diviser | Les 40 m coupés en 4 morceaux de 10 m ; chacun devient 1 cm ; « 40 ÷ 10 = 4 cm ». | Dans quarante mètres, combien de fois dix mètres ? Quarante divisé par dix, quatre fois. Elle dessine quatre centimètres ! |
| 03-largeur | La largeur « 25 m » ; « 25 ÷ 10 = 2,5 cm » ; le rectangle se ferme sur la feuille. | Et la largeur, vingt-cinq mètres ? Vingt-cinq divisé par dix : deux virgule cinq centimètres. Et voilà le plan ! |
| 04-question | Une route « 600 m » ; « 1 cm → 100 m ». Choix A « 60 cm », B « 500 cm », C « 6 cm ». | Question ! Une route mesure six cents mètres. Sur la carte, un centimètre représente cent mètres. Quelle longueur sur la carte ? A : soixante centimètres. B : cinq cents centimètres. C : six centimètres. Mets pause, et choisis ! |
| 04b-reponse | La route en 6 morceaux de 100 m ; « 600 ÷ 100 = 6 cm » ; sous A : « divisé par 10 » ; sous B : « 600 − 100 » ; le choix C s'éclaire. | Réponse C ! Dans six cents mètres, il y a six fois cent mètres : six centimètres ! A divise par dix seulement. Et B soustrait : cinq cents centimètres, la carte serait immense ! |
| 05-question | Un mur « 30 m » ; « 1 cm → 4 m ». Choix A « 26 cm », B « 7,5 cm », C « 120 cm ». | Question ! Un mur mesure trente mètres. Sur le plan, un centimètre représente quatre mètres. Quelle longueur sur le plan ? A : vingt-six centimètres. B : sept virgule cinq centimètres. C : cent vingt centimètres. Mets pause, et choisis ! |
| 05b-reponse | « 30 ÷ 4 = 7,5 cm » ; vérification « 7,5 × 4 = 30 ✔ » ; sous A : « 30 − 4 » ; sous C : « 30 × 4 » ; le choix B s'éclaire. | Réponse B ! Trente divisé par quatre, sept virgule cinq centimètres ! A soustrait. Et C multiplie, alors que sur un plan, c'est plus petit ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. combien de fois la longueur d'un centimètre ? » ; « 2. je divise » ; « 3. je réponds en cm ». | Pour dessiner sur le plan, je cherche combien de fois il y a la longueur que représente un centimètre. Donc je divise ! Et je réponds en centimètres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'ours polaire »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La banquise ; un ours polaire marche ; Ti Margo, gros manteau, le suit des yeux sur une carte. | Salut ! Pour trouver à manger, cet ours polaire a marché trente kilomètres sur la glace ! |
| 01-question | La carte, « 1 cm → 5 km » ; « 30 km en vrai ». Choix A « 6 cm », B « 150 cm », C « 25 cm ». | Question ! Sur ma carte, un centimètre représente cinq kilomètres. Quelle longueur dois-je dessiner pour trente kilomètres ? A : six centimètres. B : cent cinquante centimètres. C : vingt-cinq centimètres. Mets pause, et choisis ! |
| 01b-reponse | « 30 ÷ 5 = 6 cm » ; le trajet se trace ; sous B : « 30 × 5 » ; sous C : « 30 − 5 » ; le choix A s'éclaire. | Réponse A ! Trente divisé par cinq, six centimètres ! B multiplie : un mètre et demi, ça ne tient pas sur ma carte ! Et C soustrait. |
| 02-commentaire | « 1 cm → 5 km » ; « 45 km en vrai ». | À toi : le lendemain, l'ours marche quarante-cinq kilomètres. Combien de centimètres sur la même carte ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 74 — `echelle_defi` — « Résoudre un défi d’échelle »

### Paysage (≈ 1 min 30) — « Les fouilles de l'archéologue »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chantier de fouilles ; Idir, chapeau et pinceau, nettoie un vase ancien ; des murs en pierre autour. | Salut ! Idir est archéologue : il creuse la terre, nettoie de très vieux objets et dessine tout sur un plan. |
| 01-deux-sens | « 1 cm → 5 m » ; flèche « plan → vrai : × 5 » ; flèche « vrai → plan : ÷ 5 ». | Sur son plan, un centimètre représente cinq mètres. Du plan vers le vrai, je multiplie par cinq. Du vrai vers le plan, je divise par cinq ! |
| 02-trajet | Le plan : tente → puits « 3 cm », puits → mur « 4 cm » ; « 3 + 4 = 7 cm » ; « 7 × 5 = 35 m ». | Idir va de la tente au puits, trois centimètres, puis du puits au mur, quatre centimètres. En tout, sept centimètres. Sept fois cinq : trente-cinq mètres ! |
| 03-trouver-echelle | Un vieux plan ; un mur « 4 cm » ; « en vrai : 8 m » ; « 8 ÷ 4 = 2 » ; « 1 cm → 2 m ». | Voici un vieux plan, sans échelle ! Mais un mur de huit mètres y mesure quatre centimètres. Huit divisé par quatre : un centimètre représente deux mètres ! |
| 04-question | La carte, « 1 cm → 50 m » ; un chemin « 6 cm », puis « 4 cm ». Choix A « 500 m », B « 60 m », C « 300 m ». | Question ! Sur une carte, un centimètre représente cinquante mètres. Un chemin mesure six centimètres, puis encore quatre centimètres. Quelle distance en vrai ? A : cinq cents mètres. B : soixante mètres. C : trois cents mètres. Mets pause, et choisis ! |
| 04b-reponse | « 6 + 4 = 10 cm » ; « 10 × 50 = 500 m » ; sous B : « 10 + 50 » ; sous C : « le premier morceau seulement » ; le choix A s'éclaire. | Réponse A ! Six plus quatre, dix centimètres. Dix fois cinquante, cinq cents mètres ! B ajoute dix et cinquante. Et C ne compte que le premier morceau du chemin ! |
| 05-question | Un plan sans échelle ; un temple « 8 cm » ; « en vrai : 24 m » ; « 1 cm → ? ». Choix A « 16 m », B « 192 m », C « 3 m ». | Question ! Un temple de vingt-quatre mètres mesure huit centimètres sur le plan. Que représente un centimètre ? A : seize mètres. B : cent quatre-vingt-douze mètres. C : trois mètres. Mets pause, et choisis ! |
| 05b-reponse | Les 24 m partagés en 8 morceaux ; « 24 ÷ 8 = 3 » ; « 1 cm → 3 m » ; sous A : « 24 − 8 » ; sous B : « 24 × 8 » ; le choix C s'éclaire. | Réponse C ! Je partage vingt-quatre mètres en huit centimètres : un centimètre représente trois mètres ! A soustrait. Et B multiplie : un seul centimètre serait plus long que tout le temple ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. plan → vrai : je multiplie » ; « 2. vrai → plan : je divise » ; « 3. échelle perdue : je cherche pour 1 cm ». | Du plan vers le vrai, je multiplie. Du vrai vers le plan, je divise. Et si l'échelle est perdue, je cherche ce que représente un seul centimètre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les gnous »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La savane ; des milliers de gnous avancent ; Ti Margo, chapeau, les observe du haut d'un rocher avec une carte. | Salut ! Chaque année, ces gnous font un immense voyage pour trouver de l'herbe fraîche ! |
| 01-question | La carte, « 1 cm → 100 km » ; aller « 4,5 cm », retour « 3,5 cm ». Choix A « 108 km », B « 800 km », C « 450 km ». | Question ! Sur ma carte, un centimètre représente cent kilomètres. L'aller mesure quatre virgule cinq centimètres, et le retour trois virgule cinq. Quelle distance en tout, en vrai ? A : cent huit kilomètres. B : huit cents kilomètres. C : quatre cent cinquante kilomètres. Mets pause, et choisis ! |
| 01b-reponse | « 4,5 + 3,5 = 8 cm » ; « 8 × 100 = 800 km » ; sous A : « 100 + 8 » ; sous C : « l'aller seulement » ; le choix B s'éclaire. | Réponse B ! Quatre virgule cinq plus trois virgule cinq, huit centimètres. Huit fois cent, huit cents kilomètres ! A ajoute cent et huit. Et C ne compte que l'aller. |
| 02-commentaire | Une autre carte, « 1 cm → 200 km » ; « 800 km en vrai ». | À toi : sur une autre carte, un centimètre représente deux cents kilomètres. Combien de centimètres pour huit cents kilomètres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
