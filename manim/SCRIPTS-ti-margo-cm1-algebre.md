# Ti Margo : fin du CM1, lot 6, algèbre (8 micros, n° 51 à 58), paysage + short, 21/12/2026

Plan : `manim/REPRISE-ti-margo-cm1-fin.md` (lot 6). Micros dans l'ordre de `lib/tutor-v4/knowledge/maths/cm1/microSkills.ts`.
Périmètre, méthodes et erreurs d'élève : banque du coach `algebre.bank.ts` et `algebre-outils.ts`.
Voisins relus : CM2 (58-65, algèbre) ; aucun de ses métiers, sports ni animaux n'est repris, ni ceux du CM1 lots 1 à 5.

Règles suivies (les mêmes qu'au lot 5, plus la demande du 21/12 : des animaux, des personnages, des objets) :
- Ti Margo raconte. Chaque paysage : quelqu'un qui travaille, un animal ou des objets à compter, et la question vient de son travail.
- Le signe = veut dire « autant des deux côtés », jamais « voici le résultat ». Un nombre caché se retrouve avec l'opération contraire, puis on vérifie.
- Schéma en barres : le tout, les parties ; ou deux barres à comparer. Aucune lettre, aucune équation.
- Compte à rebours de 8 s, barre visible. 24 questions : 8 A, 8 B, 8 C ; A, B et C une fois par épisode ; choix chiffrés jamais rangés ;
  chaque mauvais choix vient d'une erreur expliquée par la voix.
- Ceinture blanche. Chaque nombre dit est écrit au moment où il est dit ; jamais le résultat avant la réponse. Aucune touche réunionnaise dans ce lot.

État : voix écrites le 21/12/2026 ; « Go voix lot 6 » de Frédéric le 22/12, sans retouche. JSON, WAV (Julie, débit −6) et instants faits le 22/12 (« pas à pas . », « leur V . », « sept . » dans les JSON pour garder les pauses).

Séries prévues : `margo-al-cm1` (shorts) et `margo-al-cm1-paysage`. Dossiers R2 : `cm1/maths/ti-margo/<num>-cm1-<ep>/`. YouTube : 09/10 → 16/10/2028 (pré-réservé).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 51 | `algebre_egalite` | egalite | La perche de la funambule | Le lama | B, C · A | 09/10/2028 |
| 52 | `algebre_completer_egalite` | completer-egalite | Les rapaces de la fauconnière | Les macareux | C, A · B | 10/10/2028 |
| 53 | `algebre_nombre_inconnu` | nombre-inconnu | Les chiens de la conductrice de traîneau | Le caméléon | A, B · C | 11/10/2028 |
| 54 | `algebre_schema_barre` | schema-barres | Les pensionnaires du refuge | Le wombat | C, A · B | 12/10/2028 |
| 55 | `algebre_motif` | motif | Les coraux du biologiste marin | Le vol des oies | C, A · B | 13/10/2028 |
| 56 | `algebre_relation` | relation | Les calèches de la cochère | L'orang-outan et son petit | B, C · A | 14/10/2028 |
| 57 | `algebre_programme_calcul` | programme-calcul | Les recettes du parfumeur | Le perroquet savant | A, B · C | 15/10/2028 |
| 58 | `algebre_defi` | algebre-defi | Les os du paléontologue | Les pandas roux | C, B · A | 16/10/2028 |

---

## 51 — `algebre_egalite` — « Comprendre une égalité »

### Paysage (≈ 1 min 30) — « La perche de la funambule »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chapiteau de cirque ; Inès, collants bleus, avance sur un fil très haut, une longue perche dans les mains ; des colombes tournent autour d'elle. | Salut ! Inès est funambule : elle marche sur un fil, tout en haut du cirque. Pour garder l'équilibre, elle tient une longue perche. Et ses colombes adorent s'y poser ! |
| 01-perche | À gauche de la perche, 5 colombes blanches et 3 grises ; à droite, 6 blanches et 2 grises ; « 8 » s'écrit de chaque côté ; la perche est droite. | À gauche, cinq colombes blanches et trois grises. À droite, six blanches et deux grises. Huit colombes de chaque côté : la perche reste bien droite ! |
| 02-signe | « 5 + 3 = 6 + 2 » ; le signe « = » grandit ; « autant des deux côtés ». | J'écris : cinq plus trois égale six plus deux. Le signe égal, c'est comme la perche : il veut dire qu'il y a autant des deux côtés. |
| 03-verifier | « 6 × 4 = 30 − 6 » ; sous chaque côté, « 24 » ; « vraie ✔ ». | Six fois quatre égale trente moins six : est-ce vrai ? Je calcule chaque côté, l'un après l'autre. Vingt-quatre à gauche, vingt-quatre à droite : l'égalité est vraie ! |
| 04-question | Le carnet d'Inès : « 15 pas, puis 9 pas, puis 4 pas en arrière » ; « 15 + 9 = 24 − 4 = 20 », écrit au crayon ; « Est-ce bien écrit ? ». Choix A « Oui, le résultat est 20 », B « Non, 15 + 9 ne vaut pas 24 − 4 », C « Non, 20 est faux ». | Question ! Inès avance de quinze pas, puis de neuf, et recule de quatre. Elle écrit : quinze plus neuf égale vingt-quatre moins quatre égale vingt. Est-ce bien écrit ? A : oui, le résultat est vingt. B : non, quinze plus neuf ne vaut pas vingt-quatre moins quatre. C : non, vingt est faux. Mets pause, et choisis ! |
| 04b-reponse | « 15 + 9 = 24 » ; « 24 − 4 = 20 » ; sous A : « bon résultat, mais égalité fausse » ; sous C : « 20 est juste » ; le choix B s'éclaire. | Réponse B ! Quinze plus neuf, vingt-quatre. Vingt-quatre moins quatre, vingt. Ce n'est pas pareil : il fallait écrire deux égalités ! A regarde seulement le résultat. Et C se trompe : vingt est juste ! |
| 05-question | « 8 rangées de 5 spectateurs » ; « 8 × 5 = … » ; « Quelle égalité est vraie ? ». Choix A « 8 × 5 = 40 + 5 », B « 8 × 5 = 8 + 5 », C « 8 × 5 = 50 − 10 ». | Question ! Huit rangées de cinq spectateurs regardent Inès. Quelle égalité est vraie ? A : huit fois cinq égale quarante plus cinq. B : huit fois cinq égale huit plus cinq. C : huit fois cinq égale cinquante moins dix. Mets pause, et choisis ! |
| 05b-reponse | « 8 × 5 = 40 » ; « 50 − 10 = 40 » ; sous A : « 40 + 5 = 45 » ; sous B : « 8 + 5 = 13 » ; le choix C s'éclaire. | Réponse C ! Huit fois cinq, quarante. Cinquante moins dix, quarante aussi ! A écrit le résultat, puis continue : quarante-cinq. Et B remplace la multiplication par une addition : treize ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. = veut dire : autant des deux côtés » ; « 2. je calcule chaque côté » ; « 3. même nombre : l'égalité est vraie ». | Le signe égal veut dire : autant des deux côtés. Pour savoir si une égalité est vraie, je calcule chaque côté. Même nombre ? Elle est vraie ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le lama »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sentier de montagne ; un lama porte deux gros sacs, un de chaque côté ; Ti Margo, bonnet à pompons, tient la corde. | Salut ! Ce lama porte mes bagages. Il lui faut le même poids à gauche et à droite, sinon tout glisse ! |
| 01-question | À gauche : 3 paquets de « 4 kg » ; à droite : « ? » ; « 3 × 4 = … ». Choix A « 8 + 4 », B « 3 + 4 », C « 12 + 4 ». | Question ! À gauche, trois paquets de quatre kilos. Que faut-il mettre à droite ? A : huit plus quatre. B : trois plus quatre. C : douze plus quatre. Mets pause, et choisis ! |
| 01b-reponse | « 3 × 4 = 12 » ; « 8 + 4 = 12 » ; le lama repart, bien droit ; sous B : « 3 + 4 = 7 » ; sous C : « 12 + 4 = 16 » ; le choix A s'éclaire. | Réponse A ! Trois fois quatre, douze kilos. Huit plus quatre, douze aussi ! B additionne : sept kilos, trop léger. Et C ajoute encore quatre : seize kilos, trop lourd ! |
| 02-commentaire | « à gauche : 5 × 4 » ; « à droite : 10 + ? ». | À toi : à gauche, cinq fois quatre kilos. À droite, dix kilos, plus combien ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 52 — `algebre_completer_egalite` — « Compléter une égalité »

### Paysage (≈ 1 min 30) — « Les rapaces de la fauconnière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une prairie au pied d'un château ; Anouk, gros gant de cuir à la main gauche, y porte un faucon ; une chouette et une buse sur des perchoirs. | Salut ! Anouk est fauconnière : elle apprend à des oiseaux, comme les faucons et les chouettes, à voler tout autour d'elle, puis à revenir se poser sur son gant. |
| 01-trou | Une petite balance ; « 90 g de viande par jour » ; « déjà 55 g » ; « 55 + ? = 90 » ; « 90 − 55 = 35 ». | Le faucon mange quatre-vingt-dix grammes de viande par jour. Il en a déjà cinquante-cinq. Cinquante-cinq plus combien égale quatre-vingt-dix ? Quatre-vingt-dix moins cinquante-cinq : il manque trente-cinq grammes. |
| 02-fois | « 54 oiseaux, 6 volières pareilles » ; « 6 × ? = 54 » ; « 6 × 9 = 54 ✔ ». | Cinquante-quatre oiseaux dans six volières pareilles. Six fois combien, cinquante-quatre ? Je cherche dans la table de six : neuf ! |
| 03-deux-cotes | « la chouette : 14 vols + 10 vols » ; « la buse : 16 vols + ? » ; « 14 + 10 = 16 + ? » ; « 24 » sous la gauche ; « 24 − 16 = 8 » ; « 14 + 10 = 16 + 8 ✔ ». | La chouette et la buse font autant de vols. Quatorze plus dix égale seize plus combien ? Je calcule d'abord le côté complet : vingt-quatre. Puis vingt-quatre moins seize, huit ! |
| 04-question | Un sac de friandises ; « Anouk en prend 15 » ; « il en reste 40 » ; « ? − 15 = 40 ». Choix A « 40 », B « 25 », C « 55 ». | Question ! Dans son sac, Anouk prend quinze friandises. Il en reste quarante. Combien moins quinze égale quarante ? A : quarante. B : vingt-cinq. C : cinquante-cinq. Mets pause, et choisis ! |
| 04b-reponse | « 40 + 15 = 55 » ; « 55 − 15 = 40 ✔ » ; sous A : « ce qui reste » ; sous B : « 40 − 15 » ; le choix C s'éclaire. | Réponse C ! Je remets les quinze friandises dans le sac : quarante plus quinze, cinquante-cinq. Je vérifie : cinquante-cinq moins quinze, quarante ! A donne ce qui reste, pas le départ. Et B enlève encore quinze ! |
| 05-question | Deux tribunes, autant de monde ; « 28 + 12 = 25 + ? ». Choix A « 15 », B « 65 », C « 40 ». | Question ! Autant de spectateurs dans les deux tribunes : vingt-huit plus douze égale vingt-cinq plus combien ? A : quinze. B : soixante-cinq. C : quarante. Mets pause, et choisis ! |
| 05b-reponse | « 28 + 12 = 40 » ; « 40 − 25 = 15 » ; « 28 + 12 = 25 + 15 ✔ » ; sous B : « tout ajouté » ; sous C : « le côté gauche seulement » ; le choix A s'éclaire. | Réponse A ! À gauche, quarante spectateurs. Quarante moins vingt-cinq, quinze ! B ajoute les trois nombres. Et C écrit le résultat de gauche, sans regarder le vingt-cinq ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je calcule le côté complet » ; « 2. je cherche ce qui manque » ; « 3. je vérifie : autant des deux côtés ». | Je calcule d'abord le côté complet. Puis je cherche ce qui manque de l'autre côté. Et je vérifie toujours : autant des deux côtés ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les macareux »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une falaise verte au-dessus de la mer ; deux macareux au bec orange, des petits poissons plein le bec ; Ti Margo couchée dans l'herbe, jumelles aux yeux. | Salut ! Voici des macareux ! Ils portent plusieurs poissons à la fois dans leur gros bec orange. |
| 01-question | Macareux de gauche : « 9 le matin, 7 le soir » ; macareux de droite : « 11 le matin, ? le soir » ; « 9 + 7 = 11 + ? ». Choix A « 16 », B « 5 », C « 27 ». | Question ! À gauche, neuf poissons le matin et sept le soir. À droite, onze le matin. Ils en rapportent autant l'un que l'autre. Combien, le soir, à droite ? A : seize. B : cinq. C : vingt-sept. Mets pause, et choisis ! |
| 01b-reponse | « 9 + 7 = 16 » ; « 16 − 11 = 5 » ; sous A : « le total de gauche » ; sous C : « tout ajouté » ; le choix B s'éclaire. | Réponse B ! Neuf plus sept, seize poissons. Seize moins onze, cinq ! A donne le total de gauche, et C ajoute tous les poissons ! |
| 02-commentaire | « 8 + 7 = 9 + ? ». | À toi : huit plus sept égale neuf plus combien ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 53 — `algebre_nombre_inconnu` — « Trouver un nombre inconnu »

### Paysage (≈ 1 min 30) — « Les chiens de la conductrice de traîneau »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt enneigée ; Solveig, parka rouge, debout à l'arrière d'un traîneau ; des chiens aux yeux bleus tirent, langue dehors. | Salut ! Solveig est conductrice de traîneau : dans la neige, elle guide ses chiens avec sa voix, sans volant ni moteur. Elle les nourrit, les soigne, et connaît chacun par son nom. |
| 01-plus | « ? + 9 = 41 » ; 9 chiots dans la paille ; « 41 − 9 = 32 » ; « 32 + 9 = 41 ✔ ». | Neuf chiots viennent de naître : maintenant, elle a quarante et un chiens. Et avant ? Combien plus neuf égale quarante et un ? Je fais le contraire : quarante et un moins neuf, trente-deux chiens. |
| 02-fois | « ? × 4 = 48 » ; « 48 ÷ 4 = 12 » ; « 12 × 4 = 48 ✔ ». | Chaque chien de l'équipe reçoit quatre poissons : quarante-huit poissons en tout. Combien de chiens ? Le contraire de fois quatre, c'est divisé par quatre : douze chiens. |
| 03-divise | Une corde coupée en 5 morceaux de 8 m ; « ? ÷ 5 = 8 » ; « 8 × 5 = 40 ». | Elle coupe une corde en cinq morceaux de huit mètres. Quelle longueur, au départ ? Le contraire de divisé par cinq, c'est fois cinq : huit fois cinq, quarante mètres ! |
| 04-question | L'enclos ; « 14 chiens partent en course » ; « il en reste 28 » ; « ? − 14 = 28 ». Choix A « 42 », B « 14 », C « 32 ». | Question ! Quatorze chiens partent en course. Il en reste vingt-huit dans l'enclos. Combien y en avait-il avant ? A : quarante-deux. B : quatorze. C : trente-deux. Mets pause, et choisis ! |
| 04b-reponse | « 28 + 14 = 42 » ; « 42 − 14 = 28 ✔ » ; sous B : « 28 − 14 » ; sous C : « retenue oubliée » ; le choix A s'éclaire. | Réponse A ! Des chiens sont partis : je les fais revenir ! Vingt-huit plus quatorze, quarante-deux chiens. B enlève encore quatorze chiens. Et C oublie la retenue de l'addition ! |
| 05-question | La piste sur la carte ; « le matin : ? km » ; « l'après-midi : 26 km » ; « en tout : 75 km » ; « ? + 26 = 75 » ; « Quel calcul ? ». Choix A « 75 + 26 », B « 75 − 26 », C « 75 × 26 ». | Question ! Solveig glisse toute la matinée, puis vingt-six kilomètres l'après-midi : soixante-quinze kilomètres en tout. Quel calcul donne les kilomètres du matin ? A : soixante-quinze plus vingt-six. B : soixante-quinze moins vingt-six. C : soixante-quinze fois vingt-six. Mets pause, et choisis ! |
| 05b-reponse | « 75 − 26 = 49 » ; « 49 + 26 = 75 ✔ » ; sous A : « 101 km : plus que toute la journée ! » ; sous C : « le contraire de + n'est pas × » ; le choix B s'éclaire. | Réponse B ! Le contraire de plus vingt-six, c'est moins vingt-six : quarante-neuf kilomètres le matin. A trouverait cent un kilomètres, plus que toute la journée ! Et C se trompe : le contraire de plus, ce n'est pas fois. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le contraire de + : − » ; « 2. le contraire de × : ÷ » ; « 3. je vérifie en repartant du début ». | Pour trouver un nombre caché, je fais le contraire. Le contraire de plus, c'est moins. Le contraire de fois, c'est divisé par. Et je vérifie en repartant du début ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le caméléon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une branche ; un caméléon vert lance sa longue langue sur un criquet ; Ti Margo, à côté, ouvre de grands yeux. | Salut ! Regarde ce caméléon ! Il attrape des criquets avec sa langue : elle est plus longue que son corps ! |
| 01-question | « chaque jour : ? criquets » ; « en 7 jours : 63 criquets » ; « ? × 7 = 63 ». Choix A « 56 », B « 70 », C « 9 ». | Question ! Il en mange autant chaque jour. En sept jours, soixante-trois criquets. Combien par jour ? A : cinquante-six. B : soixante-dix. C : neuf. Mets pause, et choisis ! |
| 01b-reponse | « 63 ÷ 7 = 9 » ; « 9 × 7 = 63 ✔ » ; sous A : « 63 − 7 » ; sous B : « 63 + 7 » ; le choix C s'éclaire. | Réponse C ! Combien de fois sept, soixante-trois ? Neuf ! Neuf criquets par jour. A enlève sept, et B ajoute sept : ils oublient que c'est une multiplication ! |
| 02-commentaire | « ? × 6 = 48 ». | À toi : combien fois six égale quarante-huit ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 54 — `algebre_schema_barre` — « Utiliser un schéma en barres simple »

### Paysage (≈ 1 min 30) — « Les pensionnaires du refuge »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cour d'un refuge ; Élodie, bottes et sweat vert, un chiot dans les bras ; des chiens qui jouent, des chats sur un mur. | Salut ! Élodie s'occupe d'un refuge : elle accueille les chiens et les chats abandonnés, les soigne, les caresse, et leur cherche une nouvelle famille. |
| 01-le-tout | Un schéma : deux parties « 27 chiens » et « 18 chats » ; au-dessus, la barre entière « ? animaux » ; « 27 + 18 = 45 ». | Vingt-sept chiens et dix-huit chats. Je dessine une barre avec deux parties. Le point d'interrogation est sur toute la barre : je cherche le tout. Vingt-sept plus dix-huit, quarante-cinq animaux. |
| 02-une-partie | La barre entière « 62 animaux » ; parties « 35 chiens » et « ? chats » ; « 62 − 35 = 27 ». | L'hiver, il y a soixante-deux animaux, dont trente-cinq chiens. Cette fois, je connais le tout, et je cherche une partie. Soixante-deux moins trente-cinq, vingt-sept chats. |
| 03-comparer | Deux barres l'une sous l'autre : Oscar « 24 kg », Plume « ? » ; l'écart : « 19 kg » ; « 24 − 19 = 5 ». | Et pour comparer ? Deux barres ! Oscar, le gros chien, pèse vingt-quatre kilos. Plume, la petite chatte, pèse dix-neuf kilos de moins. Vingt-quatre moins dix-neuf, cinq kilos. |
| 04-question | La barre entière « 80 kg de croquettes » ; parties « 46 kg pour les chiens » et « ? pour les chats ». Choix A « 44 kg », B « 126 kg », C « 34 kg ». | Question ! Élodie reçoit quatre-vingts kilos de croquettes : quarante-six pour les chiens, le reste pour les chats. Combien pour les chats ? A : quarante-quatre kilos. B : cent vingt-six kilos. C : trente-quatre kilos. Mets pause, et choisis ! |
| 04b-reponse | « 80 − 46 = 34 » ; « 46 + 34 = 80 ✔ » ; sous A : « une dizaine en trop » ; sous B : « 80 + 46 » ; le choix C s'éclaire. | Réponse C ! Je connais le tout et une partie : quatre-vingts moins quarante-six, trente-quatre kilos. A oublie d'enlever la dizaine cassée. Et B ajoute : la partie serait plus grande que le tout ! |
| 05-question | Deux barres : chats « 38 adoptions » ; chiens « 38 » et « 15 de plus », « ? » au bout. Choix A « 53 », B « 15 », C « 23 ». | Question ! Cette année, trente-huit chats sont adoptés. Et quinze chiens de plus que de chats ! Combien de chiens sont adoptés ? A : cinquante-trois. B : quinze. C : vingt-trois. Mets pause, et choisis ! |
| 05b-reponse | « 38 + 15 = 53 » ; la barre des chiens dépasse ; sous B : « l'écart seulement » ; sous C : « 38 − 15 : 15 de moins » ; le choix A s'éclaire. | Réponse A ! La barre des chiens est plus longue : trente-huit plus quinze, cinquante-trois chiens. B donne seulement ce qui dépasse. Et C fait quinze de moins ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je cherche le tout : + » ; « 2. je cherche une partie : − » ; « 3. pour comparer : deux barres ». | Je cherche le tout ? J'ajoute les parties. Je cherche une partie ? J'enlève au tout ce que je connais. Et pour comparer, je dessine deux barres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le wombat »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La nuit, une prairie d'Australie ; un wombat tout rond marche ; derrière lui, de petits cubes bruns ; Ti Margo se pince le nez et rit. | Salut ! Voici le wombat, et son secret… il fait des crottes en forme de cube ! Ça ne roule pas ! |
| 01-question | La barre entière « 90 crottes » ; parties « 36 sur les pierres » et « ? dans l'herbe ». Choix A « 126 », B « 54 », C « 64 ». | Question ! Cette nuit, quatre-vingt-dix crottes : trente-six sur les pierres, les autres dans l'herbe. Combien dans l'herbe ? A : cent vingt-six. B : cinquante-quatre. C : soixante-quatre. Mets pause, et choisis ! |
| 01b-reponse | « 90 − 36 = 54 » ; « 36 + 54 = 90 ✔ » ; sous A : « 90 + 36 » ; sous C : « une dizaine en trop » ; le choix B s'éclaire. | Réponse B ! Le tout moins une partie : quatre-vingt-dix moins trente-six, cinquante-quatre crottes. A ajoute la partie au tout. Et C oublie d'enlever la dizaine cassée ! |
| 02-commentaire | « 70 crottes, 28 sur les pierres : ? dans l'herbe ». | À toi : soixante-dix crottes, vingt-huit sur les pierres. Combien dans l'herbe ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 55 — `algebre_motif` — « Reconnaître et poursuivre un motif évolutif simple »

### Paysage (≈ 1 min 30) — « Les coraux du biologiste marin »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le fond d'une mer claire ; Loïc, masque et palmes, attache un petit bout de corail sur une étoile en métal ; des poissons-clowns curieux. | Salut ! Loïc est biologiste marin : il étudie la vie dans la mer. En ce moment, il replante du corail, petit bout par petit bout, pour que les poissons retrouvent une maison. |
| 01-etapes | Une étoile à 3 branches : 1 corail au centre et 1 sur chaque branche ; « étape 1 : 4 » ; « étape 2 : 7 » ; « étape 3 : 10 ». | Il plante en étoile. Étape un : quatre coraux. Étape deux : sept. Étape trois : dix. |
| 02-regle | À chaque étape, le nouveau corail de chaque branche s'allume ; « 4 + 3 = 7 » ; « 7 + 3 = 10 » ; « la règle : + 3 ». | Qu'est-ce qui change ? Un corail de plus au bout de chaque branche. Trois branches : trois coraux de plus. Quatre plus trois, sept. Sept plus trois, dix. C'est la règle ! |
| 03-continuer | « étape 4 : 10 + 3 = 13 » ; « étape 5 : 13 + 3 = 16 » ; l'étoile grandit. | Je continue avec la même règle. Étape quatre : dix plus trois, treize coraux. Étape cinq : treize plus trois, seize coraux ! |
| 04-question | Des plots posés en carré sur le sable : « étape 1 : 4 plots », « étape 2 : 8 », « étape 3 : 12 », « étape 4 : ? ». Choix A « 13 », B « 24 », C « 16 ». | Question ! Loïc pose des plots en carré. Étape un : quatre plots. Étape deux : huit. Étape trois : douze. Combien à l'étape quatre ? A : treize. B : vingt-quatre. C : seize. Mets pause, et choisis ! |
| 04b-reponse | Un plot de plus sur chacun des 4 côtés : « 12 + 4 = 16 » ; sous A : « 12 + 1 » ; sous B : « 12 × 2 » ; le choix C s'éclaire. | Réponse C ! Un plot de plus sur chacun des quatre côtés : quatre de plus. Douze plus quatre, seize plots ! A n'en ajoute qu'un seul. Et B double ! |
| 05-question | L'étoile : « étape 3 : 10 coraux », « + 3 à chaque étape », « étape 6 : ? ». Choix A « 19 », B « 20 », C « 13 ». | Question ! Revenons à l'étoile. Étape trois : dix coraux, et trois de plus à chaque étape. Combien à l'étape six ? A : dix-neuf. B : vingt. C : treize. Mets pause, et choisis ! |
| 05b-reponse | « étape 4 : 13 », « étape 5 : 16 », « étape 6 : 19 » ; sous B : « 10 × 2 » ; sous C : « étape 4 seulement » ; le choix A s'éclaire. | Réponse A ! J'avance pas à pas. Étape quatre : treize. Étape cinq : seize. Étape six : dix-neuf coraux ! B double dix, mais l'étape six n'est pas le double de l'étape trois. Et C s'arrête à l'étape quatre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je regarde ce qui s'ajoute » ; « 2. je vérifie la règle à chaque étape » ; « 3. j'avance pas à pas ». | Je regarde ce qui s'ajoute d'une étape à l'autre : c'est la règle. Je vérifie qu'elle marche à chaque fois. Puis j'avance, pas à pas ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le vol des oies »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un ciel d'automne ; des oies sauvages volent en V ; Ti Margo, dans une barque sur l'étang, les montre du doigt. | Salut ! Les oies sauvages s'en vont pour l'hiver. Regarde : elles volent en forme de V ! |
| 01-question | Le V dessiné : « étape 1 : 3 oies », « étape 2 : 5 », « étape 3 : 7 », « étape 5 : ? ». Choix A « 9 », B « 11 », C « 8 ». | Question ! Je dessine leur V. Étape un : trois oies. Étape deux : cinq. Étape trois : sept. Combien à l'étape cinq ? A : neuf. B : onze. C : huit. Mets pause, et choisis ! |
| 01b-reponse | Une oie de plus sur chaque aile du V : « + 2 » ; « étape 4 : 9 » ; « étape 5 : 11 » ; sous A : « étape 4 seulement » ; sous C : « 7 + 1 » ; le choix B s'éclaire. | Réponse B ! Une oie de plus de chaque côté : deux de plus à chaque étape. Étape quatre : neuf. Étape cinq : onze oies ! A s'arrête une étape trop tôt, et C n'ajoute qu'une oie ! |
| 02-commentaire | « étape 7 : ? ». | À toi : et à l'étape sept ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 56 — `algebre_relation` — « Décrire une relation entre deux quantités »

### Paysage (≈ 1 min 30) — « Les calèches de la cochère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une allée de château ; Apolline, veste rouge et chapeau noir, assise à l'avant d'une calèche ; deux chevaux gris attelés. | Salut ! Apolline est cochère : elle conduit une calèche tirée par des chevaux. Elle promène les visiteurs dans les allées du château, et brosse ses chevaux chaque soir. |
| 01-tableau | Un tableau ; « calèches : 1, 2, 3, 5 » ; « chevaux : 2, 4, 6, 10 ». | Une calèche, deux chevaux. Deux calèches, quatre chevaux. Trois calèches, six chevaux. Et cinq calèches ? Dix chevaux ! |
| 02-regle | Une flèche « × 2 » du haut vers le bas ; « Le nombre de chevaux est 2 fois le nombre de calèches. » | Quelle est la règle ? Le nombre de chevaux, c'est deux fois le nombre de calèches. Elle marche pour chaque colonne du tableau : c'est la bonne ! |
| 03-de-plus | La jument Étoile et son poulain ; « Étoile : 4 ans de plus » ; « poulain 1 an, Étoile 5 ans » ; « poulain 6 ans, Étoile 10 ans ». | Autre règle : la jument Étoile a quatre ans de plus que son poulain. Le poulain a un an, Étoile en a cinq. Quand il aura six ans, elle en aura dix : l'écart reste toujours de quatre. |
| 04-question | Un tableau ; « calèches : 2, 3, 5 » ; « passagers : 12, 18, 30 » ; « Quelle règle ? ». Choix A « + 10 », B « × 6 », C « + 6 ». | Question ! Deux calèches : douze passagers. Trois : dix-huit. Cinq : trente. Comment passer des calèches aux passagers ? A : on ajoute dix. B : on multiplie par six. C : on ajoute six. Mets pause, et choisis ! |
| 04b-reponse | « 2 × 6 = 12 », « 3 × 6 = 18 », « 5 × 6 = 30 » ; sous A : « 3 + 10 = 13, pas 18 » ; sous C : « 2 + 6 = 8, pas 12 » ; le choix B s'éclaire. | Réponse B ! Deux fois six, douze. Trois fois six, dix-huit. Cinq fois six, trente ! A marche pour la première colonne seulement : trois plus dix, treize, pas dix-huit. Et C donne huit, pas douze ! |
| 05-question | « 1 cheval : 4 fers » ; « 36 fers : ? chevaux ». Choix A « 32 », B « 144 », C « 9 ». | Question ! Un cheval porte quatre fers. Le maréchal-ferrant vient de poser trente-six fers neufs. Combien de chevaux a-t-il ferrés ? A : trente-deux. B : cent quarante-quatre. C : neuf. Mets pause, et choisis ! |
| 05b-reponse | « ? × 4 = 36 » ; « 36 ÷ 4 = 9 » ; sous A : « 36 − 4 » ; sous B : « 36 × 4 » ; le choix C s'éclaire. | Réponse C ! Le nombre de fers, c'est quatre fois le nombre de chevaux. Combien fois quatre, trente-six ? Neuf chevaux ! A enlève seulement les fers d'un cheval. Et B multiplie : plus de chevaux que de fers, impossible ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. fois plus, ou de plus ? » ; « 2. j'écris la règle avec une phrase » ; « 3. elle doit marcher pour chaque colonne ». | Je cherche ce qui relie les deux nombres : fois plus, ou de plus. J'écris la règle avec une phrase. Et je vérifie qu'elle marche pour chaque colonne ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'orang-outan et son petit »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande forêt ; une maman orang-outan, dans un arbre, serre son petit contre elle ; Ti Margo les regarde d'une branche voisine. | Salut ! Voici une maman orang-outan. Son petit reste avec elle pendant des années ! |
| 01-question | « le petit : 2 ans », « la maman : 15 ans » ; « le petit : 9 ans », « la maman : ? ». Choix A « 22 ans », B « 24 ans », C « 15 ans ». | Question ! Le petit a deux ans, et sa maman quinze. Quand il aura neuf ans, quel âge aura-t-elle ? A : vingt-deux ans. B : vingt-quatre ans. C : quinze ans. Mets pause, et choisis ! |
| 01b-reponse | « 15 − 2 = 13 : 13 ans de plus » ; « 9 + 13 = 22 » ; sous B : « 9 + 15 » ; sous C : « elle vieillit aussi ! » ; le choix A s'éclaire. | Réponse A ! Quinze moins deux : elle a treize ans de plus. L'écart ne change jamais : neuf plus treize, vingt-deux ans ! B ajoute son âge, pas l'écart. Et C oublie que la maman vieillit aussi ! |
| 02-commentaire | « le petit : 12 ans », « la maman : ? ». | À toi : et quand le petit aura douze ans ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 57 — `algebre_programme_calcul` — « Exécuter un programme de calcul »

### Paysage (≈ 1 min 30) — « Les recettes du parfumeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de petits flacons colorés ; Amir, blouse blanche, sent une bandelette de papier ; un chat gris dort entre des bouquets de lavande. | Salut ! Amir est parfumeur : avec son nez, il reconnaît des centaines d'odeurs, et il les mélange, goutte après goutte. Pour ne jamais se tromper, il suit un programme. |
| 01-programme | Une fiche : « gouttes de rose », « × 3 », « + 5 », « gouttes de citron » ; « 6 » entre ; « 6 × 3 = 18 » ; « 18 + 5 = 23 ». | Son programme : je prends le nombre de gouttes de rose, je multiplie par trois, puis j'ajoute cinq. J'obtiens les gouttes de citron. Avec six gouttes de rose : six fois trois, dix-huit. Plus cinq, vingt-trois ! |
| 02-ordre | Les étapes échangées ; « 6 + 5 = 11 » ; « 11 × 3 = 33 » ; « 33 ✘ ». | Et si je change l'ordre ? Six plus cinq, onze. Onze fois trois, trente-trois : trop de citron ! L'ordre des étapes est important. |
| 03-autre | « 10 » entre dans le même programme ; « 10 × 3 = 30 » ; « 30 + 5 = 35 ». | Même programme, avec un autre nombre au départ : dix gouttes de rose. Dix fois trois, trente. Plus cinq, trente-cinq gouttes de citron. |
| 04-question | Une nouvelle fiche : « je choisis un nombre », « × 4 », « − 7 » ; « 9 » entre. Choix A « 29 », B « 8 », C « 36 ». | Question ! Nouveau programme : je multiplie par quatre, puis j'enlève sept. Je pars de neuf. Quel nombre j'obtiens ? A : vingt-neuf. B : huit. C : trente-six. Mets pause, et choisis ! |
| 04b-reponse | « 9 × 4 = 36 » ; « 36 − 7 = 29 » ; sous B : « 9 − 7, puis × 4 : ordre changé » ; sous C : « dernière étape oubliée » ; le choix A s'éclaire. | Réponse A ! Neuf fois quatre, trente-six. Moins sept, vingt-neuf ! B change l'ordre : neuf moins sept, puis fois quatre. Et C oublie la dernière étape ! |
| 05-question | Une fiche tachée : « 7 », « × 2 », une tache, « 20 » ; « Quelle étape sous la tache ? ». Choix A « + 13 », B « + 6 », C « × 6 ». | Question ! Oh non, une tache ! Je pars de sept, je multiplie par deux, puis… mystère. Et j'obtiens vingt. Quelle étape est sous la tache ? A : j'ajoute treize. B : j'ajoute six. C : je multiplie par six. Mets pause, et choisis ! |
| 05b-reponse | « 7 × 2 = 14 » ; « 14 + 6 = 20 » ; sous A : « 7 + 13 : × 2 oublié » ; sous C : « 14 × 6 = 84 » ; le choix B s'éclaire. | Réponse B ! Sept fois deux, quatorze. De quatorze à vingt, j'ajoute six ! A part de sept, et oublie de multiplier par deux. Et C obtient quatre-vingt-quatre, beaucoup trop ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je suis les étapes dans l'ordre » ; « 2. j'écris chaque résultat » ; « 3. l'ordre change tout ». | Je suis les étapes dans l'ordre, une par une. J'écris le résultat de chaque étape. Et je fais attention : si je change l'ordre, le résultat change ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le perroquet savant »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon ; un perroquet rouge et bleu sur son perchoir, le bec grand ouvert ; « Double ! » puis « Ajoute 4 ! » dans des bulles ; Ti Margo, un crayon derrière l'oreille. | Salut ! Mon perroquet répète tout, même un programme de calcul : « Double ! Ajoute quatre ! » |
| 01-question | « 8 » ; bulles du perroquet : « × 2 », « + 4 ». Choix A « 16 », B « 24 », C « 20 ». | Question ! Je pars de huit. Je prends le double, puis j'ajoute quatre. Quel nombre j'obtiens ? A : seize. B : vingt-quatre. C : vingt. Mets pause, et choisis ! |
| 01b-reponse | « 8 × 2 = 16 » ; « 16 + 4 = 20 » ; sous A : « dernière étape oubliée » ; sous B : « + 4 d'abord : 12 × 2 » ; le choix C s'éclaire. | Réponse C ! Le double de huit, seize. Plus quatre, vingt ! A oublie la dernière étape. Et B ajoute quatre d'abord : douze fois deux ! |
| 02-commentaire | « 15 » ; « × 2 », « + 4 » ; « ? ». | À toi : même programme, avec quinze ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 58 — `algebre_defi` — « Résoudre un défi d'algèbre »

### Paysage (≈ 1 min 30) — « Les os du paléontologue »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un désert de pierres ; Gabin, chapeau de toile, dégage au pinceau un énorme crâne de dinosaure ; des os numérotés sur une bâche. | Salut ! Gabin est paléontologue : il cherche des os de dinosaures cachés dans la roche. Il les dégage au pinceau, tout doucement, puis il reconstruit l'animal, comme un puzzle géant. |
| 01-remonter | « ? », « × 5 », « + 3 », « 48 » ; on remonte : « 48 − 3 = 45 » ; « 45 ÷ 5 = 9 ». | Son énigme : je pense à un nombre. Je le multiplie par cinq, puis j'ajoute trois : j'obtiens quarante-huit. Je remonte depuis la fin : quarante-huit moins trois, quarante-cinq. Divisé par cinq, neuf ! |
| 02-balance | Une balance équilibrée : à gauche 3 os pareils « ? » et un sac « 6 kg » ; à droite « 30 kg » ; « 30 − 6 = 24 » ; « 24 ÷ 3 = 8 ». | Trois os pareils et un sac de six kilos : trente kilos en tout. J'enlève le sac : vingt-quatre. Je partage entre les trois os : huit kilos chacun. |
| 03-partage | Deux barres : premier musée « ? », second musée « ? » et « + 10 » ; « 50 os » ; « 50 − 10 = 40 » ; « 40 ÷ 2 = 20 » ; « 20 + 10 = 30 ». | Cinquante os pour deux musées, et le second en veut dix de plus. J'enlève ces dix : quarante, à partager en deux. Vingt os pour le premier, trente pour le second ! |
| 04-question | Une caisse sur la balance : 4 vertèbres pareilles et un marteau de « 2 kg » ; « 26 kg » en tout. Choix A « 7 kg », B « 24 kg », C « 6 kg ». | Question ! Quatre os du dos, tous pareils, et un marteau de deux kilos pèsent vingt-six kilos. Combien pèse un os ? A : sept kilos. B : vingt-quatre kilos. C : six kilos. Mets pause, et choisis ! |
| 04b-reponse | « 26 − 2 = 24 » ; « 24 ÷ 4 = 6 » ; sous A : « 26 + 2, puis ÷ 4 » ; sous B : « les 4 os ensemble » ; le choix C s'éclaire. | Réponse C ! J'enlève le marteau : vingt-quatre kilos. Je partage en quatre : six kilos par os. A ajoute le marteau au lieu de l'enlever. Et B donne le poids des quatre os ensemble ! |
| 05-question | Deux dinosaures bout à bout : « 21 m » ; barres : tricératops « ? », tyrannosaure « ? » et « + 5 m ». Choix A « 16 m », B « 8 m », C « 13 m ». | Question ! Bout à bout, un tricératops et un tyrannosaure mesurent vingt et un mètres. Le tyrannosaure mesure cinq mètres de plus. Combien mesure le tricératops ? A : seize mètres. B : huit mètres. C : treize mètres. Mets pause, et choisis ! |
| 05b-reponse | « 21 − 5 = 16 » ; « 16 ÷ 2 = 8 » ; « 8 + 13 = 21 ✔ » ; sous A : « il faut encore partager » ; sous C : « le tyrannosaure » ; le choix B s'éclaire. | Réponse B ! J'enlève les cinq mètres de plus : seize. Je partage en deux : huit mètres pour le tricératops. Et treize pour le tyrannosaure : huit plus treize, vingt et un ! A oublie de partager, et C donne la longueur de l'autre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je pars de la fin et je remonte » ; « 2. j'enlève d'abord ce qui est en plus » ; « 3. je partage, puis je vérifie ». | Pour un défi, je pars de la fin, et je remonte. J'enlève d'abord ce qui est en plus. Je partage, puis je vérifie ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les pandas roux »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt de bambous ; un papa panda roux et son petit grignotent, assis sur une branche ; Ti Margo leur tend une feuille. | Salut ! Des pandas roux ! Ils sont à peine plus gros qu'un chat, et ils adorent le bambou. |
| 01-question | Deux barres : le petit, 1 part ; le papa, 4 parts pareilles, « 4 fois plus » ; « 45 feuilles » en tout. Choix A « 9 », B « 41 », C « 36 ». | Question ! Le papa mange quatre fois plus de feuilles que son petit. À eux deux, quarante-cinq feuilles. Combien pour le petit ? A : neuf. B : quarante et une. C : trente-six. Mets pause, et choisis ! |
| 01b-reponse | « 1 + 4 = 5 parts » ; « 45 ÷ 5 = 9 » ; sous B : « 45 − 4 : 4 de moins » ; sous C : « le papa : 4 × 9 » ; le choix A s'éclaire. | Réponse A ! Une part pour le petit, quatre pour le papa : cinq parts. Quarante-cinq divisé par cinq, neuf feuilles ! B enlève seulement quatre feuilles. Et C donne les feuilles du papa ! |
| 02-commentaire | « 3 fois plus » ; « 32 feuilles en tout » ; « le petit : ? ». | À toi : trois fois plus, et trente-deux feuilles en tout. Combien pour le petit ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
