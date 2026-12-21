# Ti Margo : fin du CM1, lot 5, multiplication et division (12 micros, n° 39 à 50), paysage + short, 18/12/2026

Plan : `manim/REPRISE-ti-margo-cm1-fin.md` (lot 5). Micros, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm1/microSkills.ts` : les six
`multiplication_*`, puis les six `division_*`. Périmètre, méthodes et erreurs d'élève : banques du coach `multiplication.bank.ts`,
`division.bank.ts` et `calcul-trous.bank.ts` (multiplication d'un décimal : « on multiplie sans la virgule, puis on remet les chiffres après la virgule »),
dans `lib/tutor-v4/questionBank/cm1/maths/`.
Voisins relus : CM1 lot 4 (28-38, surtout 32 « multiplication posée » et 37 « procédures »), CE2 (14-25, multiplication et division), CM2 (21-37).
Aucun métier, sport ni animal de ces épisodes n'est repris.

Règles suivies (les mêmes qu'aux lots 1 à 4) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, et la question vient de son travail. Métiers aux noms COURANTS :
  serveuse, directeur d'école, contrôleuse aérienne, chef d'orchestre, monitrice de ski, pilote d'hélicoptère, skipper, moniteur de surf,
  cheffe de cuisine, organisatrice de mariages, diététicienne, gardien de camping (6 femmes, 6 hommes). Grep du 18/12 sur les
  `manim/SCRIPTS-ti-margo-*.md` : aucun déjà pris (écartés : bibliothécaire, pris au CE1 ; arbitre et météorologue, déjà pris). Aucun lieu nommé.
- Shorts : sport (tir à la corde, planche à voile, cyclisme sur piste, boomerang, rafting, gymnastique rythmique) et nature (gorilles, narvals,
  bisons, cigales, lucioles, morses). Aucune touche réunionnaise dans ce lot.
- `multiplication_posee` (40) : autre angle que 32 (« je multiplie, puis j'ajoute la retenue ; deux lignes pour × 24 ») : le ZÉRO AU MILIEU
  (306 × 5, la retenue passe quand même) et « le résultat est-il possible ? » (j'arrondis : 306 ≈ 300).
- `multiplication_mental` (39) : je découpe (14 × 6 = 10 × 6 + 4 × 6), × 20 = × 2 puis × 10, × 9 = × 10 moins une fois.
  Les raccourcis × 5 et + 9 restent à 37, les doubles à 29.
- × 10, × 100, × 1 000 (41) : les chiffres GLISSENT d'un, deux, trois rangs vers la gauche dans le tableau des rangs ; des zéros arrivent à droite ;
  le zéro du milieu reste. Jamais « on ajoute des zéros » seul.
- Décimal × entier (43) : je multiplie sans la virgule, puis je remets autant de chiffres après la virgule ; j'arrondis pour vérifier.
- Division : partager (combien dans chaque part ?) et grouper (combien de parts ?) ; je cherche dans la table (8 × ? = 56) ; je vérifie en multipliant.
  Division posée (47) en potence, dizaines d'abord ; la dizaine qui reste, « je la casse » en unités (le mot du CE2 et du lot 4).
  Le reste (48) : un groupe de plus (tout le monde doit avoir sa place) ou paquets complets (le reste ne compte pas).
- Compte à rebours de 8 s, barre visible. 36 questions : 12 A, 12 B, 12 C ; dans un épisode, A, B et C une fois chacune ; choix chiffrés jamais rangés.
  Chaque mauvais choix est produit par l'erreur que la voix explique (recalculé un par un, par script).
- Ceinture blanche. Chaque nombre dit est écrit à l'écran au moment où il est dit ; jamais le résultat avant la réponse.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons des lots passés : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; objets à compter bien séparés ; espaces des milliers insécables ;
  « sept. » suivi d'une phrase : écrire « sept . » dans le JSON.

État : voix écrites le 18/12/2026, « go » de Frédéric le 21/12/2026, sans retouche. JSON, WAV et instants faits le 21/12 (mère CM1 n° 9).

Séries prévues : `margo-mu-cm1` (shorts) et `margo-mu-cm1-paysage`. YouTube : une paire par jour, du 27/09/2028 au 08/10/2028 (pré-réservé le 16/12).
Dossiers R2 : `cm1/maths/ti-margo/<num>-cm1-<ep>/`, numéros 39 à 50.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 39 | `multiplication_mental` | multiplier-mental | Les couverts de la serveuse | Le tir à la corde | B, C · A | 27/09/2028 |
| 40 | `multiplication_posee` | poser-multiplication | Les cahiers du directeur d'école | La planche à voile | C, A · B | 28/09/2028 |
| 41 | `multiplication_puissance_dix` | fois-10-100-1000 | Les avions de la contrôleuse aérienne | Les gorilles | A, B · C | 29/09/2028 |
| 42 | `multiplication_probleme` | probleme-multiplication | Les musiciens du chef d'orchestre | Les narvals | B, C · A | 30/09/2028 |
| 43 | `multiplication_decimale_posee` | multiplier-decimal | Les pistes de la monitrice de ski | Le cyclisme sur piste | B, A · C | 01/10/2028 |
| 44 | `multiplication_defi` | multiplication-defi | Les vols du pilote d'hélicoptère | Le boomerang | C, B · A | 02/10/2028 |
| 45 | `division_sens` | division-sens | Les équipages du skipper | Les bisons | A, C · B | 03/10/2028 |
| 46 | `division_lien_multiplication` | division-multiplication | Les élèves du moniteur de surf | Les cigales | C, A · B | 04/10/2028 |
| 47 | `division_posee` | division-posee | Les plateaux de la cheffe de cuisine | Le rafting | A, B · C | 05/10/2028 |
| 48 | `division_reste` | division-reste | Les tables de l'organisatrice de mariages | La gymnastique rythmique | B, C · A | 06/10/2028 |
| 49 | `division_probleme` | probleme-division | Les menus de la diététicienne | Les lucioles | C, A · B | 07/10/2028 |
| 50 | `division_defi` | division-defi | Les tentes du gardien de camping | Les morses | A, B · C | 08/10/2028 |

---

## 39 — `multiplication_mental` — « Multiplier mentalement »

### Paysage (≈ 1 min 30) — « Les couverts de la serveuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La salle d'un restaurant ; Sarah, tablier noir, porte un plateau ; des tables à dresser, des piles d'assiettes et de couverts. | Salut ! Sarah est serveuse : elle accueille les clients, prend les commandes et apporte les plats. Avant l'ouverture, elle dresse les tables, et elle calcule tout de tête ! |
| 01-decouper | 14 tables de 6 couverts ; « 14 × 6 » ; « 14 = 10 + 4 » ; « 10 × 6 = 60 » ; « 4 × 6 = 24 » ; « 60 + 24 = 84 ». | Quatorze tables de six couverts. Je découpe quatorze en dix et quatre. Dix fois six, soixante. Quatre fois six, vingt-quatre. Soixante plus vingt-quatre, quatre-vingt-quatre couverts. |
| 02-fois-20 | 13 clients ; « menu : 20 € » ; « 13 × 20 » ; « 13 × 2 = 26 » ; « 26 × 10 = 260 ». | Treize clients prennent le menu à vingt euros. Fois vingt, c'est fois deux, puis fois dix. Treize fois deux, vingt-six. Fois dix, deux cent soixante euros. |
| 03-fois-9 | 17 plateaux de 9 verres ; « 17 × 9 » ; « 17 × 10 = 170 » ; « 170 − 17 = 153 ». | Dix-sept plateaux de neuf verres ? Fois neuf, c'est fois dix, moins une fois. Dix-sept fois dix, cent soixante-dix. Moins dix-sept, cent cinquante-trois verres. |
| 04-question | 23 tables de 4 chaises, sans total ; « 23 × 4 ». Choix A « 83 », B « 92 », C « 80 ». | Question ! Pour un grand repas, Sarah installe vingt-trois tables de quatre chaises. Combien de chaises ? A : quatre-vingt-trois. B : quatre-vingt-douze. C : quatre-vingts. Mets pause, et choisis ! |
| 04b-reponse | « 20 × 4 = 80 » ; « 3 × 4 = 12 » ; « 80 + 12 = 92 » ; sous A : « 80 + 3 » ; sous C : « 20 × 4 seulement » ; le choix B s'éclaire. | Réponse B ! Vingt fois quatre, quatre-vingts. Trois fois quatre, douze. Quatre-vingts plus douze, quatre-vingt-douze chaises. A ajoute trois au lieu de trois fois quatre. Et C oublie les trois dernières tables ! |
| 05-question | 18 clients ; « dessert : 9 € » ; « 18 × 9 ». Choix A « 171 », B « 180 », C « 162 ». | Question ! Dix-huit clients prennent chacun un dessert à neuf euros. Combien d'euros en tout ? A : cent soixante et onze. B : cent quatre-vingts. C : cent soixante-deux. Mets pause, et choisis ! |
| 05b-reponse | « 18 × 10 = 180 » ; « 180 − 18 = 162 » ; sous A : « 180 − 9 » ; sous B : « rien enlevé » ; le choix C s'éclaire. | Réponse C ! Dix-huit fois dix, cent quatre-vingts. J'enlève une fois dix-huit : cent soixante-deux euros. A enlève neuf au lieu de dix-huit. Et B oublie d'enlever la fois en trop ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je découpe : 14 × 6 = 10 × 6 + 4 × 6 » ; « 2. × 20 : × 2, puis × 10 » ; « 3. × 9 : × 10, moins une fois ». | Je découpe le grand nombre : dix fois six, plus quatre fois six. Fois vingt, c'est fois deux, puis fois dix. Et fois neuf, c'est fois dix, moins une fois. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tir à la corde »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré ; deux équipes tirent sur une grosse corde, un ruban rouge au milieu ; Ti Margo, au bout, tire de toutes ses forces ; « 8 enfants par équipe ». | Salut ! Grand tournoi de tir à la corde ! Dans chaque équipe, il y a huit enfants. |
| 01-question | 12 équipes alignées, sans total ; « 12 × 8 ». Choix A « 96 », B « 80 », C « 82 ». | Question ! Douze équipes jouent au tournoi. Combien d'enfants en tout ? A : quatre-vingt-seize. B : quatre-vingts. C : quatre-vingt-deux. Mets pause, et choisis ! |
| 01b-reponse | « 10 × 8 = 80 » ; « 2 × 8 = 16 » ; « 80 + 16 = 96 » ; sous B : « 10 équipes seulement » ; sous C : « 80 + 2 » ; le choix A s'éclaire. | Réponse A ! Dix fois huit, quatre-vingts. Deux fois huit, seize. Quatre-vingt-seize enfants ! B oublie deux équipes. Et C ajoute deux au lieu de deux fois huit ! |
| 02-commentaire | « 15 × 8 = ? ». | À toi : quinze équipes de huit enfants ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 40 — `multiplication_posee` — « Poser une multiplication simple »

### Paysage (≈ 1 min 30) — « Les cahiers du directeur d'école »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cour d'une école, des enfants qui jouent ; Rémi, chemise bleue, sort d'un bureau, des cartons de fournitures empilés près de la porte. | Salut ! Rémi est directeur d'école : il accueille les élèves, aide les maîtresses et les maîtres, et commande tout le matériel de l'école. |
| 01-zero | « 306 élèves » ; « 5 cahiers chacun » ; « 306 × 5 », posée ; « 6 × 5 = 30 » ; le « 0 » sous les unités, le « 3 » orange au-dessus des dizaines. | Trois cent six élèves, et cinq cahiers pour chacun. Je pose trois cent six fois cinq. Six fois cinq, trente : j'écris zéro, et je retiens trois. |
| 02-zero-milieu | Le zéro du milieu entouré ; « 0 × 5 = 0 » ; « 0 + 3 = 3 » ; « 3 × 5 = 15 » ; « 1 530 ». | Attention au zéro du milieu ! Zéro fois cinq, zéro. Mais j'ajoute la retenue : zéro plus trois, trois. Trois fois cinq, quinze. Mille cinq cent trente cahiers ! |
| 03-possible | « 306 ≈ 300 » ; « 300 × 5 = 1 500 » ; « 1 530 ✔ ». | Le résultat est-il possible ? Trois cent six, c'est presque trois cents. Trois cents fois cinq, mille cinq cents. Mille cinq cent trente, c'est tout près : mon résultat est possible ! |
| 04-question | « 407 élèves » ; « 6 crayons chacun » ; « 407 × 6 », posée, sans résultat. Choix A « 2 402 », B « 282 », C « 2 442 ». | Question ! Dans une plus grande école, quatre cent sept élèves reçoivent six crayons chacun. Combien de crayons ? A : deux mille quatre cent deux. B : deux cent quatre-vingt-deux. C : deux mille quatre cent quarante-deux. Mets pause, et choisis ! |
| 04b-reponse | « 7 × 6 = 42 » ; « 0 × 6 + 4 = 4 » ; « 4 × 6 = 24 » ; « 2 442 » ; sous A : « retenue oubliée sur le zéro » ; sous B : « 47 × 6 : zéro oublié » et « 400 × 6 = 2 400 » ; le choix C s'éclaire. | Réponse C ! Sept fois six, quarante-deux : deux, je retiens quatre. Zéro fois six, zéro, plus quatre, quatre. Quatre fois six, vingt-quatre. Deux mille quatre cent quarante-deux crayons ! A oublie la retenue sur le zéro. Et B oublie le zéro : quatre cents fois six, c'est déjà deux mille quatre cents ! |
| 05-question | Trois cartons « 298 gommes » ; « 298 × 3 » ; « sans poser ! ». Choix A « 894 », B « 674 », C « 1 534 ». | Question ! Rémi reçoit trois cartons de deux cent quatre-vingt-dix-huit gommes. Sans poser l'opération : quel résultat est possible ? A : huit cent quatre-vingt-quatorze. B : six cent soixante-quatorze. C : mille cinq cent trente-quatre. Mets pause, et choisis ! |
| 05b-reponse | « 298 ≈ 300 » ; « 300 × 3 = 900 » ; « 894 ✔ » ; sous B : « retenues oubliées » ; sous C : « retenues ajoutées avant » ; le choix A s'éclaire. | Réponse A ! Deux cent quatre-vingt-dix-huit, c'est presque trois cents. Trois cents fois trois, neuf cents : seul huit cent quatre-vingt-quatorze est tout près. B oublie les retenues, et C les ajoute avant de multiplier ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. un zéro au milieu : 0 × 5 = 0, plus la retenue » ; « 2. 306 ≈ 300 : le résultat est-il possible ? ». | Un zéro au milieu donne zéro, mais je n'oublie pas la retenue. Et pour vérifier, j'arrondis : trois cent six, c'est presque trois cents. Mon résultat doit être tout près. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La planche à voile »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une baie bleue, du vent ; Ti Margo sur une planche à voile, voile orange ; deux bouées, « 805 m » entre elles. | Salut ! Je fais de la planche à voile ! D'une bouée à l'autre, il y a huit cent cinq mètres. |
| 01-question | « 4 traversées » ; « 805 × 4 », posée. Choix A « 3 200 », B « 3 220 », C « 340 ». | Question ! Je fais quatre traversées. Combien de mètres ? A : trois mille deux cents. B : trois mille deux cent vingt. C : trois cent quarante. Mets pause, et choisis ! |
| 01b-reponse | « 5 × 4 = 20 » ; « 0 × 4 + 2 = 2 » ; « 8 × 4 = 32 » ; « 3 220 m » ; sous A : « retenue oubliée sur le zéro » ; sous C : « 85 × 4 : zéro oublié » ; le choix B s'éclaire. | Réponse B ! Cinq fois quatre, vingt : zéro, je retiens deux. Zéro fois quatre, zéro, plus deux, deux. Huit fois quatre, trente-deux. Trois mille deux cent vingt mètres ! A oublie la retenue sur le zéro, et C oublie le zéro ! |
| 02-commentaire | « 608 × 3 = ? ». | À toi : trois traversées de six cent huit mètres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 41 — `multiplication_puissance_dix` — « Multiplier par 10, 100 ou 1 000 »

### Paysage (≈ 1 min 30) — « Les avions de la contrôleuse aérienne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une tour de contrôle vitrée au bord des pistes ; Léonie, casque et micro sur les oreilles, regarde un écran radar ; un avion décolle au loin. | Salut ! Léonie est contrôleuse aérienne. Dans sa tour, elle guide les avions par radio : quand décoller, quand atterrir. Grâce à elle, ils restent toujours bien loin les uns des autres ! |
| 01-fois-10 | Un petit avion « 46 passagers » ; le tableau des rangs (milliers, centaines, dizaines, unités) ; « 46 × 10 » : le 4 et le 6 glissent d'un rang vers la gauche, un « 0 » rouge arrive aux unités ; « 46 × 10 = 460 ». | Un petit avion transporte quarante-six passagers. Et dix avions ? Fois dix, chaque chiffre glisse d'un rang vers la gauche : les unités deviennent des dizaines. Quatre cent soixante passagers ! |
| 02-fois-100-1000 | Même tableau ; « 46 × 100 = 4 600 », deux rangs ; « 46 × 1 000 = 46 000 », trois rangs. | Cent avions ? Les chiffres glissent de deux rangs : quatre mille six cents. Mille avions ? Trois rangs : quarante-six mille passagers ! |
| 03-zero-milieu | Un gros avion « 305 passagers » ; « 305 × 10 = 3 050 » ; le 0 du milieu glisse avec les autres chiffres ; le nouveau 0 en rouge. | Un gros avion transporte trois cent cinq passagers. Dix vols ? Trois mille cinquante. Le zéro du milieu glisse avec les autres chiffres, et un nouveau zéro arrive aux unités. |
| 04-question | « 58 atterrissages par jour » ; « 100 jours » ; « 58 × 100 ». Choix A « 5 800 », B « 580 », C « 58 000 ». | Question ! Chaque jour, cinquante-huit avions atterrissent. En cent jours, combien d'atterrissages ? A : cinq mille huit cents. B : cinq cent quatre-vingts. C : cinquante-huit mille. Mets pause, et choisis ! |
| 04b-reponse | Le tableau : 5 et 8 glissent de deux rangs ; « 58 × 100 = 5 800 » ; sous B : « 1 rang : × 10 » ; sous C : « 3 rangs : × 1 000 » ; le choix A s'éclaire. | Réponse A ! Fois cent, les chiffres glissent de deux rangs : cinq mille huit cents atterrissages. B ne glisse que d'un rang : c'est fois dix. Et C glisse de trois rangs : c'est fois mille ! |
| 05-question | « vol : 207 km » ; « 1 km, c'est 1 000 m » ; « 207 × 1 000 ». Choix A « 27 000 », B « 207 000 », C « 2 070 ». | Question ! Un vol mesure deux cent sept kilomètres. Un kilomètre, c'est mille mètres. Combien de mètres ? A : vingt-sept mille. B : deux cent sept mille. C : deux mille soixante-dix. Mets pause, et choisis ! |
| 05b-reponse | « 207 × 1 000 = 207 000 » ; trois rangs ; sous A : « zéro du milieu oublié » ; sous C : « 1 rang : × 10 » ; le choix B s'éclaire. | Réponse B ! Fois mille, les chiffres glissent de trois rangs : deux cent sept mille mètres. A oublie le zéro du milieu. Et C ne glisse que d'un rang ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. × 10 : 1 rang ; × 100 : 2 rangs ; × 1 000 : 3 rangs » ; « 2. les chiffres glissent à gauche, des zéros arrivent à droite » ; « 3. le zéro du milieu reste ». | Fois dix, les chiffres glissent d'un rang ; fois cent, de deux rangs ; fois mille, de trois rangs. Des zéros arrivent à droite. Et le zéro du milieu ne disparaît jamais ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les gorilles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt dense ; un gros gorille assis mâchonne des feuilles ; Ti Margo l'observe de loin, derrière une fougère ; « 18 kg de plantes par jour ». | Salut ! Chut, un gorille ! Il mange environ dix-huit kilos de plantes par jour. |
| 01-question | « 18 kg × 100 jours ». Choix A « 180 », B « 18 000 », C « 1 800 ». | Question ! Combien de kilos de plantes mange-t-il en cent jours ? A : cent quatre-vingts. B : dix-huit mille. C : mille huit cents. Mets pause, et choisis ! |
| 01b-reponse | « 18 × 100 = 1 800 » ; deux rangs ; sous A : « 1 rang : × 10 » ; sous B : « 3 rangs : × 1 000 » ; le choix C s'éclaire. | Réponse C ! Fois cent, deux rangs : mille huit cents kilos ! A ne glisse que d'un rang, et B glisse de trois rangs ! |
| 02-commentaire | Un éléphant ; « 150 kg par jour » ; « en 10 jours : ? ». | À toi : un éléphant mange environ cent cinquante kilos par jour. Combien en dix jours ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 42 — `multiplication_probleme` — « Utiliser la multiplication dans un problème »

### Paysage (≈ 1 min 30) — « Les musiciens du chef d'orchestre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande salle de concert ; Karim, baguette à la main, face aux musiciens ; des pupitres, des chaises en rangées. | Salut ! Karim est chef d'orchestre : avec sa baguette, il donne le rythme à tous les musiciens. Avant le concert, il prépare tout : les chaises, les pupitres, les partitions. |
| 01-groupes | 7 rangées de 9 chaises ; « 9 + 9 + 9 + 9 + 9 + 9 + 9 » ; puis « 7 × 9 = 63 ». | Sept rangées de neuf chaises. Je pourrais ajouter neuf, sept fois. Mais ce sont des groupes égaux : c'est une multiplication ! Sept fois neuf, soixante-trois chaises. |
| 02-chacun | « 12 violonistes » ; « 8 pages chacun », le mot « chacun » en couleur ; « 12 × 8 = 96 ». | Douze violonistes, et huit pages de partition pour chacun. Chacun la même chose : encore des groupes égaux. Douze fois huit, quatre-vingt-seize pages. |
| 03-phrase | « Il faut 96 pages. », écrit comme une phrase-réponse. | Et je termine toujours par une phrase : il faut quatre-vingt-seize pages. |
| 04-question | 6 classeurs ; « 14 partitions dans chaque classeur ». Choix A « 20 », B « 84 », C « 8 ». | Question ! Karim range ses partitions dans six classeurs, avec quatorze partitions dans chaque classeur. Combien de partitions ? A : vingt. B : quatre-vingt-quatre. C : huit. Mets pause, et choisis ! |
| 04b-reponse | « 6 × 10 = 60 » ; « 6 × 4 = 24 » ; « 6 × 14 = 84 » ; sous A : « 6 + 14 » ; sous C : « 14 − 6 » ; le choix B s'éclaire. | Réponse B ! Six groupes égaux de quatorze : six fois dix, soixante, et six fois quatre, vingt-quatre. Quatre-vingt-quatre partitions ! A additionne, et C soustrait : ils ne comptent pas les groupes. |
| 05-question | « baguette : 9 € » ; « pupitre : 6 fois plus cher ». Choix A « 15 € », B « 63 € », C « 54 € ». | Question ! Une baguette coûte neuf euros. Un pupitre coûte six fois plus cher. Combien coûte le pupitre ? A : quinze euros. B : soixante-trois euros. C : cinquante-quatre euros. Mets pause, et choisis ! |
| 05b-reponse | « 6 fois plus » ; « 9 × 6 = 54 » ; sous A : « 9 + 6 : six de plus » ; sous B : « 9 + 54 : les deux prix » ; le choix C s'éclaire. | Réponse C ! Six fois plus cher : neuf fois six, cinquante-quatre euros. A ajoute six euros : c'est six de plus, pas six fois plus. Et B donne le prix des deux ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. des groupes égaux : × » ; « 2. chacun, fois plus : je multiplie » ; « 3. je finis par une phrase ». | Des groupes égaux, c'est une multiplication. Chacun, ou fois plus : je multiplie. Et je finis toujours par une phrase. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les narvals »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une mer glacée, des blocs de glace ; des narvals nagent, leur longue défense pointée ; Ti Margo, bonnet et parka, sur un bateau. | Salut ! Voici des narvals. Leur longue corne, c'est en fait une dent ! |
| 01-question | 7 groupes de 6 narvals, sans total. Choix A « 42 », B « 1 », C « 13 ». | Question ! Je vois sept groupes de six narvals. Combien de narvals ? A : quarante-deux. B : un. C : treize. Mets pause, et choisis ! |
| 01b-reponse | « 7 × 6 = 42 » ; sous B : « 7 − 6 » ; sous C : « 7 + 6 » ; le choix A s'éclaire. | Réponse A ! Sept groupes égaux de six : sept fois six, quarante-deux narvals. B soustrait, et C additionne ! |
| 02-commentaire | « 9 groupes de 8 : ? ». | À toi : neuf groupes de huit narvals ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 43 — `multiplication_decimale_posee` — « Poser une multiplication d'un décimal par un entier »

### Paysage (≈ 1 min 30) — « Les pistes de la monitrice de ski »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une montagne enneigée, un grand soleil ; Agathe, combinaison rouge, descend devant une file d'enfants en chasse-neige. | Salut ! Agathe est monitrice de ski : elle apprend aux enfants à glisser, à tourner et à freiner. Avec son groupe, elle descend les pistes plusieurs fois par jour. |
| 01-sans-virgule | « piste : 2,4 km » ; « 3 descentes » ; « 2,4 × 3 » ; « 24 × 3 = 72 ». | Une piste de deux virgule quatre kilomètres, descendue trois fois. Je multiplie d'abord sans la virgule : vingt-quatre fois trois, soixante-douze. |
| 02-remettre | « 2,4 : 1 chiffre après la virgule » ; « 7,2 : 1 chiffre après la virgule » ; « 2,4 × 3 = 7,2 km ». | Deux virgule quatre a un chiffre après la virgule. Le résultat aussi : sept virgule deux kilomètres. |
| 03-possible | « 2,4 ≈ 2 » ; « 2 × 3 = 6 » ; « 7,2 : un peu plus que 6 ✔ » ; « 72 km ✘ ». | Est-ce possible ? Deux virgule quatre, c'est un peu plus que deux. Deux fois trois, six : sept virgule deux, c'est un peu plus. Soixante-douze kilomètres, ce serait beaucoup trop ! |
| 04-question | « petite piste : 1,35 km » ; « 4 descentes » ; « 1,35 × 4 ». Choix A « 54 », B « 5,4 », C « 540 ». | Question ! Une petite piste d'un virgule trente-cinq kilomètre, descendue quatre fois. Combien de kilomètres ? A : cinquante-quatre. B : cinq virgule quatre. C : cinq cent quarante. Mets pause, et choisis ! |
| 04b-reponse | « 135 × 4 = 540 » ; « 1,35 : 2 chiffres après la virgule » ; « 5,40 = 5,4 km » ; sous A : « 1 chiffre au lieu de 2 » ; sous C : « virgule oubliée » ; le choix B s'éclaire. | Réponse B ! Cent trente-cinq fois quatre, cinq cent quarante. Deux chiffres après la virgule : cinq virgule quarante, c'est cinq virgule quatre kilomètres. A ne remet qu'un chiffre après la virgule. Et C oublie la virgule : cinq cent quarante kilomètres, impossible ! |
| 05-question | « chocolat chaud : 2,75 € » ; « 6 enfants ». Choix A « 16,50 € », B « 165 € », C « 12,20 € ». | Question ! Après le ski, Agathe offre un chocolat chaud à six enfants. Un chocolat coûte deux euros soixante-quinze. Combien paie-t-elle ? A : seize euros cinquante. B : cent soixante-cinq euros. C : douze euros vingt. Mets pause, et choisis ! |
| 05b-reponse | « 275 × 6 = 1 650 » ; « 2,75 : 2 chiffres après la virgule » ; « 16,50 € » ; sous B : « 1 chiffre au lieu de 2 » ; sous C : « retenues oubliées » ; le choix A s'éclaire. | Réponse A ! Deux cent soixante-quinze fois six, mille six cent cinquante. Deux chiffres après la virgule : seize euros cinquante. B ne remet qu'un chiffre après la virgule, et C oublie les retenues ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je multiplie sans la virgule » ; « 2. je remets autant de chiffres après la virgule » ; « 3. j'arrondis pour vérifier : 2,4 ≈ 2 ». | Je multiplie d'abord sans la virgule. Puis je remets autant de chiffres après la virgule. Et j'arrondis pour vérifier que c'est possible. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le cyclisme sur piste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un vélodrome, la piste en bois relevée dans les virages ; Ti Margo, casque profilé, file sur un vélo de piste ; « 1 tour : 0,25 km ». | Salut ! Je fais du cyclisme sur piste ! Un tour de vélodrome mesure zéro virgule vingt-cinq kilomètre. |
| 01-question | « 8 tours » ; « 0,25 × 8 ». Choix A « 20 », B « 200 », C « 2 ». | Question ! Je fais huit tours. Combien de kilomètres ? A : vingt. B : deux cents. C : deux. Mets pause, et choisis ! |
| 01b-reponse | « 25 × 8 = 200 » ; « 2 chiffres après la virgule » ; « 2,00 = 2 km » ; sous A : « 1 chiffre au lieu de 2 » ; sous B : « virgule oubliée » ; le choix C s'éclaire. | Réponse C ! Vingt-cinq fois huit, deux cents. Deux chiffres après la virgule : deux virgule zéro zéro, c'est deux kilomètres. A ne remet qu'un chiffre après la virgule, et B oublie la virgule ! |
| 02-commentaire | « 12 tours : 0,25 × 12 = ? ». | À toi : douze tours ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 44 — `multiplication_defi` — « Résoudre un défi de multiplication »

### Paysage (≈ 1 min 30) — « Les vols du pilote d'hélicoptère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une aire d'envol au pied des montagnes ; Hugo, casque et combinaison, vérifie son hélicoptère rouge et blanc ; des caisses de matériel à côté. | Salut ! Hugo est pilote d'hélicoptère. Il transporte des secouristes et du matériel jusqu'en montagne, là où les voitures ne passent pas. |
| 01-deux-etapes | « 3 vols de 48 km » ; « 2 vols de 65 km » ; « 3 × 48 = 144 » ; « 2 × 65 = 130 » ; « 144 + 130 = 274 ». | Lundi, trois vols de quarante-huit kilomètres, puis deux vols de soixante-cinq. Trois fois quarante-huit, cent quarante-quatre. Deux fois soixante-cinq, cent trente. En tout, deux cent soixante-quatorze kilomètres. |
| 02-prevoir | « 4 pleins de 198 L » ; « 198 ≈ 200 » ; « 200 × 4 = 800 ». | Quatre pleins de cent quatre-vingt-dix-huit litres de carburant. Avant de calculer, j'arrondis : deux cents fois quatre, huit cents. Le résultat sera un peu moins de huit cents. |
| 03-verifier | « 198 × 4 = 792 » ; « 792 < 800 ✔ ». | Je pose : sept cent quatre-vingt-douze litres. Un peu moins de huit cents : c'est possible ! |
| 04-question | « charge maximale : 500 kg » ; 8 caisses de « 45 kg » ; « encore ? kg ». Choix A « 360 », B « 447 », C « 140 ». | Question ! L'hélicoptère peut porter cinq cents kilos. Hugo charge huit caisses de quarante-cinq kilos. Combien de kilos peut-il encore ajouter ? A : trois cent soixante. B : quatre cent quarante-sept. C : cent quarante. Mets pause, et choisis ! |
| 04b-reponse | « 8 × 45 = 360 » ; « 500 − 360 = 140 » ; sous A : « une étape oubliée » ; sous B : « 500 − 45 − 8 » ; le choix C s'éclaire. | Réponse C ! Huit fois quarante-cinq, trois cent soixante kilos. Cinq cents moins trois cent soixante, cent quarante kilos. A s'arrête au poids des caisses. Et B enlève quarante-cinq et huit, sans multiplier ! |
| 05-question | « 135 km par jour » ; « 26 jours » ; « 135 × 26 », posée. Choix A « 1 080 », B « 3 510 », C « 2 700 ». | Question ! Ce mois-ci, Hugo vole cent trente-cinq kilomètres par jour, pendant vingt-six jours. Combien de kilomètres ? A : mille quatre-vingts. B : trois mille cinq cent dix. C : deux mille sept cents. Mets pause, et choisis ! |
| 05b-reponse | « 135 × 6 = 810 » ; « 135 × 20 = 2 700 », le 0 en rouge ; « 810 + 2 700 = 3 510 » ; sous A : « 135 × 2 au lieu de 135 × 20 » ; sous C : « ligne × 6 oubliée » ; le choix B s'éclaire. | Réponse B ! Cent trente-cinq fois six, huit cent dix. Cent trente-cinq fois vingt, deux mille sept cents. En tout, trois mille cinq cent dix kilomètres ! A multiplie par deux au lieu de vingt, et C oublie la ligne du six ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. deux étapes : ×, puis − » ; « 2. j'arrondis pour prévoir : 198 ≈ 200 » ; « 3. × 26 : une ligne pour × 6, une pour × 20 ». | Un défi, c'est souvent deux étapes : je multiplie, puis j'enlève. J'arrondis pour prévoir le résultat. Et pour fois vingt-six, une ligne pour six, une ligne pour vingt. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le boomerang »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande pelouse ; Ti Margo lance un boomerang qui tourne dans le ciel et revient ; un tableau de points « rattrapé : + 25 », « raté : − 10 ». | Salut ! Concours de boomerang ! Un boomerang rattrapé : vingt-cinq points. Un raté : on perd dix points. |
| 01-question | « 7 rattrapés » ; « 3 ratés ». Choix A « 145 », B « 205 », C « 175 ». | Question ! J'en rattrape sept, et j'en rate trois. Combien de points ? A : cent quarante-cinq. B : deux cent cinq. C : cent soixante-quinze. Mets pause, et choisis ! |
| 01b-reponse | « 7 × 25 = 175 » ; « 3 × 10 = 30 » ; « 175 − 30 = 145 » ; sous B : « 175 + 30 » ; sous C : « ratés oubliés » ; le choix A s'éclaire. | Réponse A ! Sept fois vingt-cinq, cent soixante-quinze. Trois fois dix, trente points perdus. Cent quarante-cinq points ! B ajoute les ratés, et C les oublie ! |
| 02-commentaire | « 8 rattrapés, 4 ratés : ? ». | À toi : huit rattrapés et quatre ratés ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 45 — `division_sens` — « Comprendre le sens de la division »

### Paysage (≈ 1 min 30) — « Les équipages du skipper »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un port de plaisance, des voiliers blancs ; Malo, casquette et ciré jaune, donne des consignes à des marins sur le ponton. | Salut ! Malo est skipper : il commande un voilier, choisit la route et dirige son équipage. Aujourd'hui, il organise une course entre plusieurs bateaux. |
| 01-partager | « 24 marins » ; 4 bateaux ; les marins montent un par un dans chaque bateau ; « 24 ÷ 4 = 6 ». | Vingt-quatre marins, et quatre bateaux. Malo les partage, autant dans chaque bateau. Vingt-quatre divisé par quatre, six marins par bateau. |
| 02-grouper | « 24 marins » ; des équipages de 8 se forment ; « 24 ÷ 8 = 3 ». | Pour une autre course, il fait des équipages de huit marins. Combien d'équipages ? Je cherche combien de fois huit dans vingt-quatre : trois équipages. |
| 03-deux-sens | Deux cadres : « combien dans chaque part ? » et « combien de parts ? » ; au milieu, « ÷ ». | Combien dans chaque part, ou combien de parts : les deux fois, c'est une division ! |
| 04-question | 36 gilets de sauvetage ; 4 bateaux. Choix A « 9 », B « 144 », C « 32 ». | Question ! Malo partage trente-six gilets de sauvetage entre quatre bateaux, autant dans chacun. Combien de gilets par bateau ? A : neuf. B : cent quarante-quatre. C : trente-deux. Mets pause, et choisis ! |
| 04b-reponse | « 36 ÷ 4 = 9 » ; « 4 × 9 = 36 » ; sous B : « 36 × 4 » ; sous C : « 36 − 4 » ; le choix A s'éclaire. | Réponse A ! Trente-six divisé par quatre, neuf gilets par bateau : quatre fois neuf, trente-six. B multiplie : cent quarante-quatre gilets, c'est plus qu'au départ ! Et C enlève seulement quatre gilets. |
| 05-question | 42 bouées ; des sacs de 7. Choix A « 35 », B « 49 », C « 6 ». | Question ! Malo range quarante-deux bouées dans des sacs de sept. Combien de sacs ? A : trente-cinq. B : quarante-neuf. C : six. Mets pause, et choisis ! |
| 05b-reponse | « 42 ÷ 7 = 6 » ; « 6 × 7 = 42 » ; sous A : « 42 − 7 » ; sous B : « 42 + 7 » ; le choix C s'éclaire. | Réponse C ! Combien de fois sept dans quarante-deux ? Six fois sept, quarante-deux : six sacs. A remplit un seul sac, et B ajoute sept bouées ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. partager : combien dans chaque part ? » ; « 2. grouper : combien de parts ? » ; « 3. dans les deux cas : ÷ ». | Partager, c'est chercher combien dans chaque part. Grouper, c'est chercher combien de parts. Dans les deux cas, je divise ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les bisons »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande prairie, des montagnes au loin ; un troupeau de bisons broute ; Ti Margo, jumelles au cou, assise sur un rocher. | Salut ! Dans la grande prairie, voici un troupeau de bisons ! |
| 01-question | « 45 bisons » ; « 5 groupes égaux ». Choix A « 40 », B « 9 », C « 225 ». | Question ! Quarante-cinq bisons se séparent en cinq groupes égaux. Combien de bisons dans chaque groupe ? A : quarante. B : neuf. C : deux cent vingt-cinq. Mets pause, et choisis ! |
| 01b-reponse | « 45 ÷ 5 = 9 » ; « 5 × 9 = 45 » ; sous A : « 45 − 5 » ; sous C : « 45 × 5 » ; le choix B s'éclaire. | Réponse B ! Quarante-cinq divisé par cinq, neuf bisons par groupe. A enlève cinq, et C multiplie ! |
| 02-commentaire | « 45 bisons » ; « des groupes de 9 : combien de groupes ? ». | À toi : et en groupes de neuf, combien de groupes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 46 — `division_lien_multiplication` — « Associer multiplication et division »

### Paysage (≈ 1 min 30) — « Les élèves du moniteur de surf »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plage, de petites vagues ; Yanis, combinaison noire, montre à des enfants allongés sur leurs planches comment ramer. | Salut ! Yanis est moniteur de surf. Sur la plage, il apprend aux enfants à ramer, à se lever sur la planche, et à respecter la mer. |
| 01-chercher | « 56 élèves » ; « groupes de 8 » ; « 56 ÷ 8 = ? » ; « 8 × ? = 56 » ; « 8 × 7 = 56 ». | Cinquante-six élèves, en groupes de huit. Cinquante-six divisé par huit ? Je cherche dans la table de huit : huit fois combien, cinquante-six ? Huit fois sept. Sept groupes ! |
| 02-famille | « 7 × 8 = 56 » ; « 8 × 7 = 56 » ; « 56 ÷ 8 = 7 » ; « 56 ÷ 7 = 8 ». | Avec ces trois nombres, j'écris quatre calculs : sept fois huit, huit fois sept, cinquante-six divisé par huit, cinquante-six divisé par sept. C'est une famille ! |
| 03-verifier | 72 combinaisons, rangées par 9 ; « 72 ÷ 9 = 8 ? » ; « 9 × 8 = 72 ✔ ». | Soixante-douze combinaisons, rangées par neuf : huit rangées ? Pour vérifier une division, je multiplie. Neuf fois huit, soixante-douze : c'est juste ! |
| 04-question | 63 planches ; « par rangées de 9 » ; « 9 × ? = 63 ». Choix A « 6 », B « 54 », C « 7 ». | Question ! Yanis range soixante-trois planches, par rangées de neuf. Combien de rangées ? A : six. B : cinquante-quatre. C : sept. Mets pause, et choisis ! |
| 04b-reponse | « 9 × 7 = 63 » ; « 63 ÷ 9 = 7 » ; sous A : « 9 × 6 = 54 » ; sous B : « 63 − 9 » ; le choix C s'éclaire. | Réponse C ! Neuf fois sept, soixante-trois : sept rangées. A se trompe de ligne dans la table : neuf fois six, c'est cinquante-quatre. Et B enlève une seule rangée ! |
| 05-question | Le cahier d'un élève : « 48 ÷ 6 = 8 » ; « quel calcul le vérifie ? ». Choix A « 6 × 8 », B « 48 × 6 », C « 48 − 6 ». | Question ! Un élève écrit : quarante-huit divisé par six, huit. Quel calcul le vérifie ? A : six fois huit. B : quarante-huit fois six. C : quarante-huit moins six. Mets pause, et choisis ! |
| 05b-reponse | « 6 × 8 = 48 ✔ » ; sous B : « 48 × 6 = 288 » ; sous C : « 48 − 6 = 42 » ; le choix A s'éclaire. | Réponse A ! Six fois huit, quarante-huit : la division est juste. B multiplie le mauvais nombre, et C n'enlève qu'une seule fois six ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. 56 ÷ 8 : je cherche 8 × ? = 56 » ; « 2. une famille : 7 × 8, 8 × 7, 56 ÷ 8, 56 ÷ 7 » ; « 3. je vérifie en multipliant ». | Pour diviser, je cherche dans la table : huit fois combien, cinquante-six ? Trois nombres font une famille de quatre calculs. Et je vérifie toujours en multipliant. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les cigales »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pin sous un grand soleil ; des cigales sur le tronc ; Ti Margo, chapeau de paille, écoute ; « 6 pattes ». | Salut ! Tu entends ? Ce sont des cigales ! Une cigale a six pattes. |
| 01-question | Sur le tronc, « 42 pattes » ; « 6 × ? = 42 ». Choix A « 36 », B « 7 », C « 252 ». | Question ! Sur le tronc, je compte quarante-deux pattes. Combien de cigales ? A : trente-six. B : sept. C : deux cent cinquante-deux. Mets pause, et choisis ! |
| 01b-reponse | « 6 × 7 = 42 » ; « 42 ÷ 6 = 7 » ; sous A : « 42 − 6 » ; sous C : « 42 × 6 » ; le choix B s'éclaire. | Réponse B ! Six fois sept, quarante-deux : sept cigales ! A enlève une seule cigale, et C multiplie ! |
| 02-commentaire | « 54 pattes : ? cigales ». | À toi : cinquante-quatre pattes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 47 — `division_posee` — « Poser une division simple »

### Paysage (≈ 1 min 30) — « Les plateaux de la cheffe de cuisine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cuisine d'un grand restaurant, des casseroles fumantes ; Fatou, toque blanche, goûte une sauce et donne des consignes à deux cuisiniers. | Salut ! Fatou est cheffe de cuisine : elle invente les plats, dirige les cuisiniers, et vérifie chaque assiette avant qu'elle parte en salle. |
| 01-potence | « 84 brochettes » ; « 4 plateaux » ; « 84 ÷ 4 » posée en potence ; « 8 dizaines ÷ 4 = 2 dizaines ». | Quatre-vingt-quatre brochettes, sur quatre plateaux. Je pose la division. D'abord les dizaines : huit dizaines divisé par quatre, deux dizaines. |
| 02-unites | « 4 ÷ 4 = 1 » ; « 21 » ; « 4 × 21 = 84 ✔ ». | Puis les unités : quatre divisé par quatre, un. Vingt et une brochettes par plateau. Je vérifie : quatre fois vingt et un, quatre-vingt-quatre ! |
| 03-casser | « 96 nems » ; « 6 assiettes » ; « 96 ÷ 6 » posée ; « 9 dizaines ÷ 6 : 1 dizaine, reste 3 dizaines » ; « 30 + 6 = 36 » ; « 36 ÷ 6 = 6 » ; « 16 ». | Quatre-vingt-seize nems pour six assiettes ? Neuf dizaines divisé par six : une dizaine, et il reste trois dizaines. Je les casse : trente unités, plus six, trente-six. Trente-six divisé par six, six. Seize nems par assiette ! |
| 04-question | « 72 boulettes » ; « 3 casseroles » ; « 72 ÷ 3 », posée, sans résultat. Choix A « 24 », B « 20 », C « 216 ». | Question ! Fatou partage soixante-douze boulettes entre trois casseroles, autant dans chacune. Combien par casserole ? A : vingt-quatre. B : vingt. C : deux cent seize. Mets pause, et choisis ! |
| 04b-reponse | « 7 ÷ 3 : 2, reste 1 » ; « 10 + 2 = 12 » ; « 12 ÷ 3 = 4 » ; « 24 » ; « 3 × 24 = 72 ✔ » ; sous B : « la dizaine qui reste, oubliée » ; sous C : « 72 × 3 » ; le choix A s'éclaire. | Réponse A ! Sept dizaines divisé par trois : deux dizaines, et il en reste une. Je la casse : dix, plus deux, douze. Douze divisé par trois, quatre. Vingt-quatre boulettes ! B oublie la dizaine qui reste, et C multiplie ! |
| 05-question | « 85 tomates cerises » ; « 5 assiettes » ; « 85 ÷ 5 », posée, sans résultat. Choix A « 16 », B « 17 », C « 11 ». | Question ! Fatou dresse quatre-vingt-cinq tomates cerises sur cinq assiettes, autant sur chacune. Combien par assiette ? A : seize. B : dix-sept. C : onze. Mets pause, et choisis ! |
| 05b-reponse | « 8 ÷ 5 : 1, reste 3 » ; « 30 + 5 = 35 » ; « 35 ÷ 5 = 7 » ; « 17 » ; sous A : « 30 au lieu de 35 » ; sous C : « les 3 dizaines oubliées » ; le choix B s'éclaire. | Réponse B ! Huit dizaines divisé par cinq : une dizaine, il en reste trois. Trente, plus cinq, trente-cinq. Trente-cinq divisé par cinq, sept. Dix-sept tomates ! A oublie les cinq unités : trente au lieu de trente-cinq. Et C oublie les trois dizaines qui restent ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je partage d'abord les dizaines » ; « 2. les dizaines qui restent : je les casse en unités » ; « 3. je vérifie : 3 × 24 = 72 ». | Je partage d'abord les dizaines. Les dizaines qui restent, je les casse en unités. Et je vérifie en multipliant : trois fois vingt-quatre, soixante-douze. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le rafting »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rivière qui bouillonne entre les rochers ; des bateaux gonflables jaunes ; Ti Margo, casque et gilet, pagaie en riant ; « 6 places par bateau ». | Salut ! Je fais du rafting : on descend la rivière en bateau gonflable, casque sur la tête ! Chaque bateau a six places. |
| 01-question | « 78 personnes » ; « 78 ÷ 6 », posée. Choix A « 11 », B « 468 », C « 13 ». | Question ! Soixante-dix-huit personnes veulent descendre la rivière. Combien de bateaux faut-il ? A : onze. B : quatre cent soixante-huit. C : treize. Mets pause, et choisis ! |
| 01b-reponse | « 7 ÷ 6 : 1, reste 1 » ; « 10 + 8 = 18 » ; « 18 ÷ 6 = 3 » ; « 13 » ; sous A : « la dizaine qui reste, oubliée » ; sous B : « 78 × 6 » ; le choix C s'éclaire. | Réponse C ! Sept dizaines divisé par six : une dizaine, il en reste une. Dix, plus huit, dix-huit. Dix-huit divisé par six, trois. Treize bateaux ! A oublie la dizaine qui reste, et B multiplie ! |
| 02-commentaire | « 84 personnes, 6 par bateau : ? ». | À toi : quatre-vingt-quatre personnes, six par bateau ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 48 — `division_reste` — « Interpréter le reste d'une division »

### Paysage (≈ 1 min 30) — « Les tables de l'organisatrice de mariages »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle décorée de guirlandes et de fleurs blanches ; Clémence, carnet à la main, pose des cartons de noms sur des tables rondes. | Salut ! Clémence organise des mariages : la salle, les fleurs, la musique, le repas. Elle place chaque invité, pour que la fête soit réussie. |
| 01-reste | « 50 invités » ; « tables de 8 » ; « 6 × 8 = 48 » ; « 50 − 48 = 2 » ; « 50 ÷ 8 : 6, reste 2 ». | Cinquante invités, des tables de huit. Six fois huit, quarante-huit : six tables pleines, et il reste deux invités. Cinquante divisé par huit : six, reste deux. |
| 02-un-de-plus | Les 2 invités debout, l'air perdu ; une table de plus arrive ; « 6 + 1 = 7 » ; « 7 tables ». | Mais ces deux invités ne vont pas manger debout ! Il faut une table de plus : sept tables. |
| 03-complets | « 75 dragées » ; « sachets de 8 » ; « 9 × 8 = 72 » ; « reste 3 ». | Et les dragées ? Soixante-quinze dragées, en sachets de huit. Neuf fois huit, soixante-douze : neuf sachets complets, et trois dragées de reste. Pas de sachet de plus : les trois dragées, Clémence les croque ! |
| 04-question | « 43 invités » ; « navettes de 8 places ». Choix A « 5 », B « 6 », C « 3 ». | Question ! Après la fête, des navettes de huit places ramènent quarante-trois invités. Combien de navettes faut-il ? A : cinq. B : six. C : trois. Mets pause, et choisis ! |
| 04b-reponse | « 5 × 8 = 40 » ; « reste 3 » ; « 5 + 1 = 6 » ; sous A : « 3 invités oubliés » ; sous C : « le reste » ; le choix B s'éclaire. | Réponse B ! Cinq fois huit, quarante : cinq navettes pleines, et trois invités qui attendent. Il faut une navette de plus : six navettes ! A laisse trois invités sur le trottoir, et C donne le reste, pas le nombre de navettes ! |
| 05-question | « 53 roses » ; « bouquets de 6 » ; « bouquets complets ? ». Choix A « 9 », B « 5 », C « 8 ». | Question ! Clémence a cinquante-trois roses. Elle fait des bouquets de six roses. Combien de bouquets complets ? A : neuf. B : cinq. C : huit. Mets pause, et choisis ! |
| 05b-reponse | « 8 × 6 = 48 » ; « 53 − 48 = 5 » ; « 8 bouquets, reste 5 roses » ; sous A : « un bouquet pas complet » ; sous B : « le reste » ; le choix C s'éclaire. | Réponse C ! Huit fois six, quarante-huit : huit bouquets complets, et cinq roses de reste. Cinq roses, ça ne fait pas un bouquet de six ! A compte un bouquet pas complet, et B donne le reste ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le reste : ce qui ne remplit pas un groupe » ; « 2. tout le monde doit avoir sa place : un de plus » ; « 3. des paquets complets : le reste ne compte pas ». | Le reste, c'est ce qui ne remplit pas un groupe. Si tout le monde doit avoir sa place, j'en ajoute un. Et si je cherche des paquets complets, le reste ne compte pas. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La gymnastique rythmique »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand gymnase ; Ti Margo, justaucorps violet, fait tourner un long ruban ; d'autres gymnastes s'échauffent ; « équipes de 5 ». | Salut ! En gymnastique rythmique, je danse avec un ruban ! Pour le spectacle, on fait des équipes de cinq. |
| 01-question | « 29 gymnastes » ; « équipes complètes ? ». Choix A « 5 », B « 6 », C « 4 ». | Question ! Nous sommes vingt-neuf gymnastes. Combien d'équipes complètes ? A : cinq. B : six. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | « 5 × 5 = 25 » ; « 29 − 25 = 4 » ; « 5 équipes, reste 4 » ; sous B : « une équipe pas complète » ; sous C : « le reste » ; le choix A s'éclaire. | Réponse A ! Cinq fois cinq, vingt-cinq : cinq équipes complètes, et quatre gymnastes de reste. B compte une équipe pas complète, et C donne le reste ! |
| 02-commentaire | « 33 gymnastes » ; « équipes de 5 complètes : ? ». | À toi : trente-trois gymnastes. Combien d'équipes complètes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 49 — `division_probleme` — « Utiliser la division dans un problème »

### Paysage (≈ 1 min 30) — « Les menus de la diététicienne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un bureau lumineux ; Manon, blouse claire, montre à une famille une assiette dessinée : légumes, féculents, fruits. | Salut ! Manon est diététicienne : elle aide les gens à bien manger, avec des repas variés. Elle prépare des menus pour toute la semaine. |
| 01-partage | « 28 fruits » ; « 7 jours » ; une corbeille par jour ; « 28 ÷ 7 = 4 ». | Vingt-huit fruits pour les sept jours de la semaine, autant chaque jour. Vingt-huit divisé par sept, quatre fruits par jour. |
| 02-mots | « autant chaque jour », souligné ; « partage égal » ; « ÷ ». | Je repère les mots : autant chaque jour. C'est un partage égal, donc une division. |
| 03-phrase | « 7 × 4 = 28 ✔ » ; « Il faut 4 fruits par jour. » | Je vérifie : sept fois quatre, vingt-huit. Et je réponds par une phrase : il faut quatre fruits par jour. |
| 04-question | « 90 minutes de marche » ; « 6 sorties égales ». Choix A « 84 », B « 540 », C « 15 ». | Question ! Manon conseille à un patient quatre-vingt-dix minutes de marche par semaine, en six sorties égales. Combien de minutes par sortie ? A : quatre-vingt-quatre. B : cinq cent quarante. C : quinze. Mets pause, et choisis ! |
| 04b-reponse | « 90 ÷ 6 = 15 » ; « 6 × 15 = 90 ✔ » ; sous A : « 90 − 6 » ; sous B : « 90 × 6 » ; le choix C s'éclaire. | Réponse C ! Quatre-vingt-dix divisé par six, quinze minutes par sortie : six fois quinze, quatre-vingt-dix. A enlève six minutes, et B multiplie : cinq cent quarante minutes, c'est bien trop ! |
| 05-question | « 1 sachet de riz : 6 portions » ; « 72 portions ». Choix A « 12 », B « 432 », C « 13 ». | Question ! Un sachet de riz fait six portions. Manon en prévoit soixante-douze. Combien de sachets ? A : douze. B : quatre cent trente-deux. C : treize. Mets pause, et choisis ! |
| 05b-reponse | « 72 ÷ 6 = 12 » ; « 6 × 12 = 72 ✔ » ; « reste 0 » ; sous B : « 72 × 6 » ; sous C : « un sachet en trop » ; le choix A s'éclaire. | Réponse A ! Combien de fois six dans soixante-douze ? Six fois douze, soixante-douze : douze sachets, sans reste. B multiplie. Et C ajoute un sachet, alors qu'il n'y a pas de reste ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. partage égal, ou combien de groupes : ÷ » ; « 2. je vérifie en multipliant » ; « 3. je réponds par une phrase ». | Un partage égal, ou combien de groupes : je divise. Je vérifie en multipliant. Et je réponds par une phrase. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les lucioles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin à la nuit tombée ; de petites lumières vertes clignotent dans les buissons ; Ti Margo, émerveillée, retient son souffle ; « 8 buissons ». | Salut ! La nuit tombe, et les lucioles s'allument ! Il y a huit buissons dans le jardin. |
| 01-question | « 96 lucioles » ; « autant dans chaque buisson ». Choix A « 88 », B « 12 », C « 768 ». | Question ! Je compte quatre-vingt-seize lucioles, autant dans chaque buisson. Combien par buisson ? A : quatre-vingt-huit. B : douze. C : sept cent soixante-huit. Mets pause, et choisis ! |
| 01b-reponse | « 96 ÷ 8 = 12 » ; « 8 × 12 = 96 ✔ » ; sous A : « 96 − 8 » ; sous C : « 96 × 8 » ; le choix B s'éclaire. | Réponse B ! Quatre-vingt-seize divisé par huit, douze lucioles par buisson : huit fois douze, quatre-vingt-seize. A enlève huit, et C multiplie ! |
| 02-commentaire | « 63 lucioles, 7 buissons : ? ». | À toi : soixante-trois lucioles dans sept buissons ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 50 — `division_defi` — « Résoudre un défi de division »

### Paysage (≈ 1 min 30) — « Les tentes du gardien de camping »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un camping sous les arbres, des tentes colorées ; Bastien, casquette verte, accueille une famille devant le portail, un plan à la main. | Salut ! Bastien est gardien de camping : il accueille les campeurs, montre les emplacements, et veille sur tout le monde. |
| 01-deux-etapes | « 60 bûches » ; « 5 feux de camp » ; « 60 ÷ 5 = 12 » ; « chaque feu en brûle 3 » ; « 12 − 3 = 9 ». | Soixante bûches pour cinq feux de camp, autant pour chacun : soixante divisé par cinq, douze bûches. Le premier soir, chaque feu en brûle trois : il en reste neuf par feu. |
| 02-devinette | « ? ÷ 6 = 8 » ; « 8 × 6 = 48 ». | Une devinette de Bastien : je pense à un nombre. Divisé par six, il donne huit. Je remonte avec la multiplication : huit fois six, quarante-huit ! |
| 03-prix | « 6 piles : 18 € » ; « 4 piles : 16 € » ; « 18 ÷ 6 = 3 » ; « 16 ÷ 4 = 4 » ; « 3 € < 4 € ». | À la boutique : six piles pour dix-huit euros, ou quatre piles pour seize euros ? Dix-huit divisé par six, trois euros la pile. Seize divisé par quatre, quatre euros. Le paquet de six est moins cher par pile ! |
| 04-question | « 56 bouteilles » ; « 8 tentes » ; « + 2 bouteilles par tente ». Choix A « 9 », B « 5 », C « 7 ». | Question ! Bastien partage cinquante-six bouteilles d'eau entre huit tentes. Puis il donne deux bouteilles de plus à chaque tente. Combien de bouteilles par tente ? A : neuf. B : cinq. C : sept. Mets pause, et choisis ! |
| 04b-reponse | « 56 ÷ 8 = 7 » ; « 7 + 2 = 9 » ; sous B : « 7 − 2 » ; sous C : « deuxième étape oubliée » ; le choix A s'éclaire. | Réponse A ! Cinquante-six divisé par huit, sept. Plus deux, neuf bouteilles par tente. B enlève deux au lieu d'ajouter, et C oublie la deuxième étape ! |
| 05-question | « 38 scouts » ; « tentes de 3 places ». Choix A « 12 », B « 13 », C « 2 ». | Question ! Trente-huit scouts arrivent. Les tentes ont trois places. Combien de tentes faut-il ? A : douze. B : treize. C : deux. Mets pause, et choisis ! |
| 05b-reponse | « 12 × 3 = 36 » ; « reste 2 » ; « 12 + 1 = 13 » ; sous A : « 2 scouts sans tente » ; sous C : « le reste » ; le choix B s'éclaire. | Réponse B ! Douze fois trois, trente-six : douze tentes pleines, et deux scouts de reste. Eux aussi ont besoin d'une tente : treize tentes ! A laisse deux scouts dehors, et C donne le reste ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. deux étapes : ÷, puis + ou − » ; « 2. ? ÷ 6 = 8 : je remonte avec × » ; « 3. comparer des prix : le prix d'un seul ». | Un défi, c'est souvent deux étapes. Pour retrouver un nombre, je remonte avec la multiplication. Et pour comparer des prix, je cherche le prix d'un seul. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les morses »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une banquise sous un ciel pâle ; des morses aux longues défenses, couchés en groupes ; Ti Margo, bien emmitouflée, les compte de loin. | Salut ! Sur la banquise, des morses se reposent, serrés les uns contre les autres. |
| 01-question | « 63 morses » ; « groupes de 7 » ; « 2 groupes plongent ». Choix A « 7 », B « 61 », C « 49 ». | Question ! Soixante-trois morses forment des groupes de sept. Puis deux groupes plongent dans l'eau. Combien de morses restent sur la glace ? A : sept. B : soixante et un. C : quarante-neuf. Mets pause, et choisis ! |
| 01b-reponse | « 63 ÷ 7 = 9 » ; « 9 − 2 = 7 » ; « 7 × 7 = 49 » ; sous A : « des groupes, pas des morses » ; sous B : « 63 − 2 » ; le choix C s'éclaire. | Réponse C ! Soixante-trois divisé par sept, neuf groupes. Deux groupes plongent : il en reste sept. Sept fois sept, quarante-neuf morses ! A compte les groupes, pas les morses. Et B enlève deux morses au lieu de deux groupes ! |
| 02-commentaire | « 48 morses » ; « groupes de 6 » ; « 3 groupes plongent : ? ». | À toi : quarante-huit morses en groupes de six, et trois groupes plongent. Combien en reste-t-il sur la glace ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---
