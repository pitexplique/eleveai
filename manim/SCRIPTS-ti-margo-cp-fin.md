# Ti Margo : fin du CP, 28 micros (paysage + short), 30/11/2026

Les 28 dernières micros du CP sans vidéo (inventaire du 30/11, `node scripts/inventaire-videos-cm-college.cjs cp`) :
longueurs (6), repérage dans l'espace (6), figures et solides (7), tableaux et diagrammes (5), instructions et déplacements codés (4).
Même procédure que le calcul CP (`manim/SCRIPTS-ti-margo-cp-calcul.md`, validé le 28/11) :
- C'est Ti Margo qui raconte (« je »). Contextes de vie variés, aucun lieu nommé ; La Réunion une seule fois (la canne à sucre, CP 05 short).
- Objets calmes, GRANDS, lisibles ; un dessin à chaque question. Compte à rebours de 8 s, barre visible.
- Bonnes réponses : 84 questions, 28 A, 28 B, 28 C ; dans une paysage, jamais deux fois la même lettre de suite.
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Le BO du CP, comme le coach (`lib/tutor-v4/questionBank/cp/maths/longueur|reperage|figures-solides|donnees|algorithmique.bank.ts`) :
  seulement le mètre et le centimètre ; on lit la règle à partir du 0 ; AUCUNE coordonnée (des cases, « vers la droite », « vers le haut ») ;
  « disque », jamais « cercle » ; « face » pour les solides, « côté » et « sommet » pour les figures (jamais « arête ») ;
  jamais « le cube est-il un pavé ? » ; ni équerre ni angle droit ; diagrammes gradués de un en un, aucune valeur écrite sur les barres ;
  dix instructions au plus, dont deux virages ; le robot part toujours tourné vers le haut (sa droite = la droite de l'écran).
- Les pièges du coach sont montrés : comparer sans aligner, lire la règle à partir du 1, la gauche de l'ami qui me fait face,
  le carré posé sur la pointe, l'œil qui croit voir un alignement, les paquets de cinq bâtons, le motif de trois qu'on croit de deux.

État : ⏳ SOUMIS à Frédéric le 30/11. ⛔ Aucun WAV ni rendu avant son « go ».

Séries prévues : `margo-fin-cp` (shorts) et `margo-fin-cp-paysage` (paysages). Sorties : `manim/sorties/margo-fin/<num>-cp-<ep>/`.
Dates YouTube FIXES réservées : 02/12/2027 → 29/12/2027 (une paire par jour, CP 01 → 28).

| N° | Micro | Épisode | Paysage | Short | Bonnes réponses (paysage Q1, Q2 · short) |
|---|---|---|---|---|---|
| CP 01 | `cp_longueur_lexique` | longueur-mots | Les serpents du jardin | Les écharpes de l'hiver | B, C · A |
| CP 02 | `cp_longueur_comparer` | longueur-comparer | Les crayons de la trousse | Les baguettes du tambour | A, C · B |
| CP 03 | `cp_longueur_mesurer_unite` | bandelette | La bandelette de papier | Les trombones | C, A · B |
| CP 04 | `cp_longueur_regle` | regle | La règle de l'écolier | La chenille sur la règle | B, A · C |
| CP 05 | `cp_longueur_m_cm` | metre-cm | Le mètre de la menuisière | La canne à sucre | C, B · A |
| CP 06 | `cp_longueur_defi` | longueur-defi | Les défis du ruban | La course des escargots | A, B · C |
| CP 07 | `cp_reperage_vocabulaire` | sur-sous | Le chat de la chambre | Le ballon caché | C, A · B |
| CP 08 | `cp_reperage_gauche_droite` | gauche-droite | Mes deux mains | Le ballon de mon ami | B, C · A |
| CP 09 | `cp_reperage_quadrillage` | plan-classe | Le plan de la classe | Le doudou caché | A, C · B |
| CP 10 | `cp_reperage_deplacement` | deplacement | Le chemin de la tortue | La souris et le fromage | C, B · A |
| CP 11 | `cp_reperage_assemblage` | assemblage | La tour de cubes | Le petit train de cubes | B, A · C |
| CP 12 | `cp_reperage_defi` | reperage-defi | La chasse au trésor | Le chaton perdu | A, B · C |
| CP 13 | `cp_figure_reconnaitre` | figures | Les formes du goûter | Le cerf-volant | B, C · A |
| CP 14 | `cp_figure_decrire` | cotes-sommets | Les côtés et les sommets | Le panneau de la route | C, A · B |
| CP 15 | `cp_solide_reconnaitre` | solides | Le coffre à jouets | Les courses | A, C · B |
| CP 16 | `cp_solide_faces` | faces | Les faces du dé | La boîte à chaussures | A, B · C |
| CP 17 | `cp_figure_alignement` | alignement | Les cailloux alignés | Les trois fourmis | C, B · A |
| CP 18 | `cp_figure_tracer` | tracer | Le quadrillage magique | La maison à finir | A, B · C |
| CP 19 | `cp_figure_defi` | geometrie-defi | Les défis des formes | Le robot en formes | C, A · B |
| CP 20 | `cp_donnees_lire_tableau` | tableau | Les fruits préférés | Les animaux de la ferme | B, C · A |
| CP 21 | `cp_donnees_barres` | barres | Les jeux de la récré | Les couleurs préférées | A, B · C |
| CP 22 | `cp_donnees_completer_tableau` | double-entree | Les formes et les couleurs | Les chaussettes | C, B · A |
| CP 23 | `cp_donnees_interpreter` | le-plus-le-moins | Le goûter de la classe | Les glaces de l'été | B, A · C |
| CP 24 | `cp_donnees_defi` | donnees-defi | L'enquête des bâtons | Le défi du diagramme | A, C · B |
| CP 25 | `cp_algo_instruction` | instructions | Les cartes du robot | Le robot danseur | C, A · B |
| CP 26 | `cp_algo_deplacement` | coder | Le robot jardinier | Le lapin et la carotte | B, C · A |
| CP 27 | `cp_algo_suite_logique` | suite-rang | Les perles du collier | Les drapeaux de la fête | A, C · B |
| CP 28 | `cp_algo_defi` | algo-defi | Le défi du robot | Le code secret | A, B · C |

---

# Les longueurs

## CP 01 — `cp_longueur_lexique` — « Long, court, près, loin »

### Paysage — « Les serpents du jardin »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin calme. Deux serpents en jouet couchés dans l'herbe, bien droits, l'un long (vert), l'autre court (orange). Ti Margo les regarde. | Salut ! Dans le jardin, j'ai deux serpents en jouet. Ils n'ont pas la même taille. Regarde bien ! |
| 01-long-court | Les deux serpents se posent l'un sous l'autre, départ sur la même ligne. Étiquettes « long » sous le vert, « court » sous l'orange. | Le serpent vert est long. Le serpent orange est court. |
| 02-pres-loin | Ti Margo devant sa maison ; un ballon juste à côté de lui, un arbre au fond du jardin. Étiquettes « près » (ballon), « loin » (arbre). | Et maintenant, près et loin. Le ballon est près de moi. L'arbre est loin de moi. |
| 03-dire | Récapitulatif : les 2 serpents (long / court), le ballon et l'arbre (près / loin). | Long ou court, pour la taille. Près ou loin, pour la place. |
| 04-question | Trois crayons couchés, bien alignés à gauche : A crayon moyen, B crayon très court, C crayon long. | Question ! Quel crayon est le plus court ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | Le crayon B s'éclaire, les autres pâlissent. « court ». | Réponse B ! Le crayon B s'arrête le premier. C'est le plus court. |
| 05-question | Une niche. Un chien couché juste devant la niche, un oiseau sur une branche à mi-distance, un chat tout au fond de la cour. Choix A le chien, B l'oiseau, C le chat. | Question ! Qui est le plus loin de la niche ? A : le chien. B : l'oiseau. C : le chat. Mets pause, et choisis ! |
| 05b-reponse | Une flèche part de la niche jusqu'au chat, la plus longue. « loin ». | Réponse C ! Le chat est tout au fond. C'est lui le plus loin de la niche. Le chien, lui, est tout près. |
| 06-appris | « Ce que tu as appris » ; « 1. long ou court : la taille » ; « 2. près ou loin : la place » ; « 3. je compare en regardant bien ». | Long ou court, c'est pour la taille. Près ou loin, c'est pour la place. Je compare en regardant bien. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les écharpes de l'hiver »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un porte-manteau : deux écharpes pendent, une rouge très longue, une bleue courte. Ti Margo hésite. | Salut ! Il fait froid. Je veux l'écharpe la plus longue ! |
| 01-question | Les deux écharpes posées l'une sous l'autre, bien alignées à gauche. Choix A la rouge, B la bleue, C pareilles. | Question ! Quelle écharpe est la plus longue ? A : la rouge. B : la bleue. C : elles sont pareilles. Mets pause, et choisis ! |
| 01b-reponse | L'écharpe rouge dépasse loin à droite ; Ti Margo l'enroule autour de son cou. « long ». | Réponse A ! La rouge dépasse : c'est la plus longue. Bien au chaud ! |
| 02-commentaire | Une école et deux maisons : une juste à côté de l'école, une au loin sur la colline. « ? ». | À toi : quelle maison est près de l'école ? Celle du bas, ou celle de la colline ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 02 — `cp_longueur_comparer` — « Comparer deux longueurs : j'aligne d'abord »

### Paysage — « Les crayons de la trousse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table. Deux crayons posés n'importe comment : le bleu décalé vers la droite, il a l'air plus long. Ti Margo se gratte la tête. | Salut ! Mon crayon bleu et mon crayon rouge. Lequel est le plus long ? Le bleu a l'air plus long… |
| 01-aligner | Ti Margo pose les deux crayons contre une même ligne au départ, à gauche. Une ligne verticale montre le départ commun. | Attention ! Pour comparer, je mets les deux bouts au même endroit. J'aligne les crayons. |
| 02-comparer | Maintenant le rouge dépasse à droite. Étiquette « le plus long » sur le rouge. | Regarde : c'est le rouge qui dépasse. Le rouge est le plus long ! |
| 03-ranger | Trois baguettes rangées de la plus courte à la plus longue, toutes alignées à gauche, comme des marches. | Avec plusieurs objets, j'aligne tout, puis je range : de la plus courte à la plus longue. |
| 04-question | Deux rubans alignés à gauche : un vert et un jaune, le jaune dépasse à droite. Choix A le jaune, B le vert, C pareils. | Question ! Les rubans sont bien alignés. Lequel est le plus long ? A : le jaune. B : le vert. C : ils sont pareils. Mets pause, et choisis ! |
| 04b-reponse | Le bout du jaune s'éclaire. | Réponse A ! Ils partent du même endroit, et le jaune dépasse. Le jaune est le plus long. |
| 05-question | Deux pailles NON alignées : la violette part plus à droite et dépasse au bout ; une ligne de départ en pointillés. Choix A la violette, B pareilles, C l'orange. | Question ! Attention, ces pailles ne sont pas alignées ! Laquelle est vraiment la plus longue ? A : la violette. B : elles sont pareilles. C : l'orange. Mets pause, et choisis ! |
| 05b-reponse | La violette glisse vers la gauche jusqu'à la ligne de départ : l'orange dépasse maintenant. | Réponse C ! J'aligne les pailles au même départ. C'est l'orange qui dépasse. La violette me trompait ! |
| 06-appris | « Ce que tu as appris » ; « 1. j'aligne les deux bouts » ; « 2. je regarde qui dépasse » ; « 3. je range du plus court au plus long ». | Pour comparer, j'aligne d'abord les deux bouts. Je regarde qui dépasse. Je peux ranger du plus court au plus long. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les baguettes du tambour »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tambour et deux baguettes posées décalées : la marron a l'air plus longue, parce qu'elle part plus loin. | Salut ! Mes deux baguettes de tambour. La marron a l'air plus longue… |
| 01-question | Les deux baguettes décalées. Choix A la marron, B je dois aligner, C la blanche. | Question ! Comment savoir laquelle est la plus longue ? A : c'est la marron. B : je dois les aligner. C : c'est la blanche. Mets pause, et choisis ! |
| 01b-reponse | Les deux baguettes glissent contre une même ligne : elles finissent au même endroit. « pareilles ». | Réponse B ! J'aligne d'abord. Et voilà : elles sont pareilles ! |
| 02-commentaire | Trois serpents de pâte à modeler, alignés à gauche : rouge moyen, bleu long, vert court. « ? ». | À toi : range les serpents du plus court au plus long. Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 03 — `cp_longueur_mesurer_unite` — « Reporter une bandelette »

### Paysage — « La bandelette de papier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La classe. Une table et un banc, chacun à un bout de la salle. Ti Margo tient une bandelette de papier jaune. | Salut ! La table et le banc ne bougent pas. Lequel est le plus long ? Je ne peux pas les mettre côte à côte… |
| 01-reporter | Ti Margo pose la bandelette au bord de la table, fait un trait, la pose encore, bout à bout : 1, 2, 3, 4. « 4 bandelettes ». | J'ai une idée : ma bandelette ! Je la pose bout à bout, sans trou. Un, deux, trois, quatre. La table mesure quatre bandelettes. |
| 02-banc | Même geste sur le banc : 1, 2, 3, 4, 5, 6. « 6 bandelettes ». | Le banc, maintenant : un, deux, trois, quatre, cinq, six. Six bandelettes. |
| 03-comparer | « table : 4 », « banc : 6 » ; le banc s'éclaire. | Six, c'est plus que quatre. Le banc est le plus long ! |
| 04-question | Un tapis avec 5 bandelettes posées bout à bout, et une porte avec 3 bandelettes. Choix A la porte, B pareils, C le tapis. | Question ! Le tapis mesure cinq bandelettes. La porte mesure trois bandelettes. Qui est le plus long ? A : la porte. B : ils sont pareils. C : le tapis. Mets pause, et choisis ! |
| 04b-reponse | « 5 » et « 3 » ; le tapis s'éclaire. | Réponse C ! Cinq bandelettes, c'est plus que trois. Le tapis est le plus long. |
| 05-question | Un tableau : Léo pose sa bandelette avec des trous entre chaque ; Inès la pose bout à bout. Choix A Inès, B Léo, C les deux. | Question ! Qui mesure bien ? A : Inès. B : Léo. C : les deux. Mets pause, et choisis ! |
| 05b-reponse | Les trous de Léo clignotent en rouge ; les bandelettes d'Inès, bien collées, en vert. | Réponse A ! Inès pose sa bandelette bout à bout, sans trou. Léo laisse des trous : il se trompe ! |
| 06-appris | « Ce que tu as appris » ; « 1. je pose la bandelette bout à bout » ; « 2. sans trou » ; « 3. je compte les bandelettes ». | Je pose la bandelette bout à bout, sans laisser de trou. Je compte. Le plus grand nombre, c'est le plus long. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les trombones »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un livre posé à plat, et une rangée de trombones collés bout à bout le long du livre : 7 trombones. | Salut ! Je mesure mon livre avec des trombones, bout à bout. |
| 01-question | La rangée de 7 trombones sous le livre. Choix A 6, B 7, C 8. | Question ! Combien de trombones pour la longueur du livre ? A : six. B : sept. C : huit. Mets pause, et choisis ! |
| 01b-reponse | Les trombones s'allument un à un : 1 à 7. « 7 trombones ». | Réponse B ! Un, deux, trois, quatre, cinq, six, sept. Mon livre mesure sept trombones ! |
| 02-commentaire | Une gomme et ses 2 trombones ; une trousse et ses 5 trombones. « ? ». | À toi : la gomme mesure deux trombones, la trousse cinq. Laquelle est la plus longue ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 04 — `cp_longueur_regle` — « Mesurer avec la règle : je pars du 0 »

### Paysage — « La règle de l'écolier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un bureau. Une grande règle graduée de 0 à 10, les nombres bien lisibles. Un crayon à côté. | Salut ! Voici ma règle. Elle a des petits traits, et des nombres : zéro, un, deux… Elle compte en centimètres. |
| 01-zero | Le « 0 » grossit et clignote. Le crayon se pose : son bout gauche sur le 0. | Pour mesurer, je pose le bout de l'objet sur le zéro. Pas sur le bord de la règle : sur le zéro ! |
| 02-lire | Le bout droit du crayon arrive au 7. Le « 7 » s'éclaire ; « 7 cm ». | Je regarde où finit le crayon : au sept. Mon crayon mesure sept centimètres. |
| 03-cm | « 7 cm » en grand ; « cm » souligné, « centimètres » écrit dessous. | Centimètres, ça s'écrit c, m. Sept centimètres ! |
| 04-question | Une clé posée sur la règle, du 0 au 4. Choix A 5 cm, B 4 cm, C 3 cm. | Question ! La clé part du zéro. Combien mesure-t-elle ? A : cinq centimètres. B : quatre centimètres. C : trois centimètres. Mets pause, et choisis ! |
| 04b-reponse | Le « 4 » s'éclaire ; « 4 cm ». | Réponse B ! La clé finit au quatre. Elle mesure quatre centimètres. |
| 05-question | Le piège : un ruban posé du 1 au 6 sur la règle. Choix A 5 cm, B 6 cm, C 7 cm. | Question ! Attention, ce ruban ne part pas du zéro ! Il va du un au six. Combien mesure-t-il ? A : cinq centimètres. B : six centimètres. C : sept centimètres. Mets pause, et choisis ! |
| 05b-reponse | Le ruban glisse jusqu'au 0 : il finit maintenant au 5. Les cases comptées une à une : 1, 2, 3, 4, 5. « 5 cm ». | Réponse A ! Je ramène le ruban au zéro : il finit au cinq. Ou je compte les espaces : un, deux, trois, quatre, cinq. Cinq centimètres ! |
| 06-appris | « Ce que tu as appris » ; « 1. je pose le bout sur le 0 » ; « 2. je lis où il finit » ; « 3. j'écris cm ». | Je pose le bout sur le zéro. Je lis le nombre où l'objet finit. J'écris c, m, pour centimètres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La chenille sur la règle »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une chenille verte, calme, allongée sur la règle : sa tête au 0, sa queue au 9. | Salut ! Une chenille s'est couchée sur ma règle. Elle part du zéro. |
| 01-question | Choix A 10 cm, B 8 cm, C 9 cm. | Question ! Combien mesure la chenille ? A : dix centimètres. B : huit centimètres. C : neuf centimètres. Mets pause, et choisis ! |
| 01b-reponse | Le « 9 » s'éclaire au bout de la chenille ; « 9 cm ». | Réponse C ! Elle part du zéro et finit au neuf. Neuf centimètres ! |
| 02-commentaire | Un pinceau sur la règle, du 0 au 6. « ? ». | À toi : combien mesure ce pinceau ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 05 — `cp_longueur_m_cm` — « Le mètre et le centimètre : 1 m = 100 cm »

### Paysage — « Le mètre de la menuisière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier. Une menuisière tient un grand mètre ruban jaune déroulé ; Ti Margo tient sa petite règle. | Salut ! Ma règle est petite. Pour mesurer une grande porte, la menuisière a un mètre ! |
| 01-metre | Le mètre déroulé, du 0 au 100. « 1 m ». | Ce ruban mesure un mètre. Un mètre, ça s'écrit m. |
| 02-cent | Les centimètres défilent le long du mètre : « 10, 20, 30… 100 ». « 1 m = 100 cm ». | Dans un mètre, il y a cent centimètres. Un mètre égale cent centimètres. |
| 03-choisir | Une fourmi (petite) à côté de « cm » ; une porte (grande) à côté de « m ». | Pour les petites choses, j'utilise les centimètres. Pour les grandes, les mètres. |
| 04-question | Une trousse sur la table. Choix A 2 cm, B 1 m, C 20 cm. | Question ! Ma trousse mesure plutôt combien ? A : deux centimètres. B : un mètre. C : vingt centimètres. Mets pause, et choisis ! |
| 04b-reponse | La trousse posée sur une règle de 20 cm : elle tient tout juste. Une gomme pour 2 cm, une table pour 1 m. | Réponse C ! Deux centimètres, c'est une gomme. Un mètre, c'est une table. Ma trousse, c'est vingt centimètres. |
| 05-question | Une porte, et Ti Margo debout à côté. Choix A 2 cm, B 2 m, C 20 cm. | Question ! Et la porte de la classe ? A : deux centimètres. B : deux mètres. C : vingt centimètres. Mets pause, et choisis ! |
| 05b-reponse | Deux mètres rubans posés l'un sur l'autre le long de la porte. « 2 m ». | Réponse B ! La porte, c'est grand : deux mètres. Deux mètres rubans, l'un au-dessus de l'autre. |
| 06-appris | « Ce que tu as appris » ; « 1. le centimètre : cm » ; « 2. le mètre : m » ; « 3. 1 m = 100 cm ». | Les petites longueurs en centimètres. Les grandes en mètres. Un mètre égale cent centimètres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La canne à sucre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un champ de canne à sucre. Une canne coupée, couchée au sol, plus grande que Ti Margo. Un mètre ruban posé à côté, deux fois. | Salut ! J'ai mesuré une canne à sucre. Elle fait deux mètres ! |
| 01-question | « 2 m = ? ». Choix A 200 cm, B 2 cm, C 20 cm. | Question ! Deux mètres, c'est combien de centimètres ? A : deux cents centimètres. B : deux centimètres. C : vingt centimètres. Mets pause, et choisis ! |
| 01b-reponse | « 1 m = 100 cm » sous le 1er mètre, encore « 100 cm » sous le 2e ; « 2 m = 200 cm ». | Réponse A ! Un mètre, cent centimètres. Deux mètres, cent et encore cent : deux cents centimètres ! |
| 02-commentaire | Un lit et un timbre. « m ? cm ? ». | À toi : un lit se mesure en mètres ou en centimètres ? Et un timbre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 06 — `cp_longueur_defi` — « Défi des longueurs »

### Paysage — « Les défis du ruban »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table d'atelier : des rubans, une règle, des ciseaux. Titre « Défis ! ». | Salut ! Aujourd'hui, trois défis de longueurs. Prépare ta règle ! |
| 01-defi1 | Un ruban rouge sur la règle, du 0 au 8 ; un ruban bleu en dessous, du 0 au 5. « 8 cm », « 5 cm ». | Défi un. Le ruban rouge mesure huit centimètres. Le bleu, cinq centimètres. |
| 02-ecart | Le bout du rouge qui dépasse s'éclaire : 3 cases. « 8 − 5 = 3 », « 3 cm de plus ». | Le rouge dépasse de trois cases. Huit moins cinq, trois. Le rouge a trois centimètres de plus. |
| 03-construire | Ti Margo trace un trait du 0 au 6 au crayon. « 6 cm ». | Défi deux : tracer un trait de six centimètres. Je pars du zéro, et je m'arrête au six. |
| 04-question | Une ficelle du 0 au 9, un fil du 0 au 4. Choix A 5 cm, B 4 cm, C 13 cm. | Question ! La ficelle mesure neuf centimètres. Le fil, quatre centimètres. La ficelle a combien de plus ? A : cinq centimètres. B : quatre centimètres. C : treize centimètres. Mets pause, et choisis ! |
| 04b-reponse | Le bout qui dépasse : 5 cases. « 9 − 4 = 5 ». | Réponse A ! Neuf moins quatre, cinq. La ficelle a cinq centimètres de plus. |
| 05-question | Deux bâtons : l'un étiqueté « 1 m », l'autre « 100 cm ». Choix A le 1 m, B pareils, C le 100 cm. | Question ! Un bâton d'un mètre, un bâton de cent centimètres. Lequel est le plus long ? A : celui d'un mètre. B : ils sont pareils. C : celui de cent centimètres. Mets pause, et choisis ! |
| 05b-reponse | Les deux bâtons alignés : ils finissent au même endroit. « 1 m = 100 cm ». | Réponse B ! Un mètre égale cent centimètres. Les deux bâtons sont pareils ! |
| 06-appris | « Ce que tu as appris » ; « 1. je lis la règle à partir du 0 » ; « 2. ce qui dépasse, c'est l'écart » ; « 3. 1 m = 100 cm ». | Je lis la règle à partir du zéro. Ce qui dépasse, c'est l'écart. Un mètre égale cent centimètres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La course des escargots »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une ligne de départ ; deux escargots sur une règle géante : le jaune a avancé jusqu'au 7, le rose jusqu'au 4. | Salut ! Course d'escargots ! Ils sont partis du zéro. |
| 01-question | Choix A 11 cm, B 4 cm, C 3 cm. | Question ! Le jaune est au sept, le rose au quatre. Le jaune a combien d'avance ? A : onze centimètres. B : quatre centimètres. C : trois centimètres. Mets pause, et choisis ! |
| 01b-reponse | Les 3 cases entre le 4 et le 7 s'éclairent ; « 7 − 4 = 3 ». | Réponse C ! Du quatre au sept : trois cases. Trois centimètres d'avance ! |
| 02-commentaire | Une règle et un crayon de couleur. « 10 cm ». | À toi : sur ta règle, tu traces un trait de dix centimètres. Tu pars de quel nombre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

# Le repérage dans l'espace

## CP 07 — `cp_reperage_vocabulaire` — « Sur, sous, entre, devant, derrière »

### Paysage — « Le chat de la chambre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une chambre calme : un lit, une chaise, une table. Un chat roux se promène. | Salut ! Mon chat aime se cacher dans ma chambre. Où est-il ? |
| 01-sur-sous | Le chat sur le lit (« sur »), puis sous la table (« sous »). | Le chat est sur le lit. Hop, maintenant, il est sous la table. |
| 02-entre | Le chat entre deux coussins (« entre »). | Le voilà entre les deux coussins : un coussin de chaque côté. |
| 03-devant-derriere | Le chat devant la chaise (« devant »), puis derrière le rideau, sa queue dépasse (« derrière »). | Il est devant la chaise. Et maintenant, derrière le rideau : je vois juste sa queue ! |
| 04-question | Une étagère : un ours en peluche sur l'étagère, une balle sous l'étagère, une poupée à côté. Choix A la poupée, B l'ours, C la balle. | Question ! Qui est sous l'étagère ? A : la poupée. B : l'ours. C : la balle. Mets pause, et choisis ! |
| 04b-reponse | La balle s'éclaire sous l'étagère ; « sous ». | Réponse C ! La balle est en dessous de l'étagère. Elle est sous l'étagère. |
| 05-question | Trois enfants en rang : Lina, Tom, Awa. Choix A Tom, B Lina, C Awa. | Question ! Lina, Tom et Awa sont en rang. Qui est entre les deux autres ? A : Tom. B : Lina. C : Awa. Mets pause, et choisis ! |
| 05b-reponse | Tom s'éclaire au milieu ; deux flèches vers Lina et Awa. « entre ». | Réponse A ! Tom a Lina d'un côté, et Awa de l'autre. Il est entre les deux. |
| 06-appris | « Ce que tu as appris » ; « 1. sur et sous » ; « 2. entre : au milieu de deux » ; « 3. devant et derrière ». | Sur, c'est au-dessus et posé. Sous, c'est en dessous. Entre, c'est au milieu de deux. Et devant, derrière. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le ballon caché »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin : un arbre, un banc, un buisson. Le ballon a disparu. Un bout de ballon dépasse derrière le buisson. | Salut ! J'ai perdu mon ballon dans le jardin. Je le vois un peu… |
| 01-question | Choix A sur le banc, B derrière le buisson, C sous l'arbre. | Question ! Où est mon ballon ? A : sur le banc. B : derrière le buisson. C : sous l'arbre. Mets pause, et choisis ! |
| 01b-reponse | Ti Margo contourne le buisson et trouve le ballon ; « derrière ». | Réponse B ! Le buisson le cache : il est derrière le buisson. Trouvé ! |
| 02-commentaire | Un oiseau perché sur une branche, un chat au pied de l'arbre. « ? ». | À toi : l'oiseau est sur la branche. Et le chat, il est où par rapport à l'arbre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 08 — `cp_reperage_gauche_droite` — « Ma gauche, ma droite… et celle de mon ami »

### Paysage — « Mes deux mains »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo de DOS, face au paysage, comme le spectateur. Il lève ses deux mains. | Salut ! Je me tourne, comme toi. Maintenant, ma gauche est du même côté que ta gauche. |
| 01-droite | Sa main droite (côté droit de l'écran) brille, tenant un crayon ; étiquette « droite ». | Je tiens mon crayon avec ma main droite. Le côté droit, c'est ici. |
| 02-gauche | Sa main gauche (côté gauche de l'écran) brille ; étiquette « gauche ». | Et de l'autre côté, ma main gauche. |
| 03-rangee | Une rangée de fruits devant lui : pomme, banane, poire. La pomme à gauche, la poire à droite. Étiquettes. | Dans cette rangée, la pomme est à gauche. La poire est à droite. La banane est entre les deux. |
| 04-question | Une rangée : un chien, un chat, un lapin (de gauche à droite). Choix A le chien, B le lapin, C le chat. | Question ! Quel animal est tout à droite ? A : le chien. B : le lapin. C : le chat. Mets pause, et choisis ! |
| 04b-reponse | Le lapin s'éclaire au bout droit ; flèche « droite ». | Réponse B ! Tout au bout, du côté droit : le lapin. |
| 05-question | Le piège : Ti Margo se retourne face à nous. Son ami Noah en face de lui lève la main gauche (côté droit de l'écran pour nous). Choix A je ne peux pas savoir, B c'est sa droite, C c'est sa gauche. | Question ! Noah me fait face. Il lève la main de ce côté. C'est sa main droite, ou sa main gauche ? A : je ne peux pas savoir. B : c'est sa droite. C : c'est sa gauche. Mets pause, et choisis ! |
| 05b-reponse | Ti Margo passe derrière Noah et se met dans le même sens : la main levée est bien sa gauche. « gauche ». | Réponse C ! Je me mets à sa place, dans le même sens que lui. C'est sa main gauche ! Quand on se fait face, nos côtés sont inversés. |
| 06-appris | « Ce que tu as appris » ; « 1. ma main droite, ma main gauche » ; « 2. une rangée se lit de gauche à droite » ; « 3. face à face, les côtés s'inversent ». | Je connais ma droite et ma gauche. Une rangée se lit de gauche à droite. Face à face, les côtés s'inversent : je me mets à la place de l'autre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le ballon de mon ami »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo de dos, comme le spectateur. Une balle rouge à sa droite, une balle bleue à sa gauche. | Salut ! Je suis tourné comme toi. Deux balles : une rouge, une bleue. |
| 01-question | Choix A la rouge, B la bleue, C les deux. | Question ! Quelle balle est à ma droite ? A : la rouge. B : la bleue. C : les deux. Mets pause, et choisis ! |
| 01b-reponse | Sa main droite se tend vers la balle rouge ; « droite ». | Réponse A ! Ma main droite attrape la balle rouge. Elle est à ma droite ! |
| 02-commentaire | Une rangée de trois tasses : verte, jaune, rose (de gauche à droite). « ? ». | À toi : quelle tasse est tout à gauche ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 09 — `cp_reperage_quadrillage` — « Se repérer sur un plan de la classe »

### Paysage — « Le plan de la classe »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La classe vue de côté : tableau, bureau de la maîtresse, porte, fenêtre, tables. Puis la vue bascule : on la voit d'en haut. | Salut ! Voici ma classe. Et si je la regardais d'en haut, comme un oiseau ? |
| 01-plan | Le plan dessiné d'en haut : rectangles pour les tables, le tableau en haut, la porte à gauche, la fenêtre à droite. Étiquettes. | C'est un plan. Le tableau est en haut. La porte à gauche. La fenêtre à droite. Chaque rectangle, c'est une table. |
| 02-ma-place | Une table s'éclaire : la première rangée, près de la fenêtre. Un petit Ti Margo dessus. | Ma table est devant, près du tableau, et près de la fenêtre. Sur le plan, je la trouve ici. |
| 03-objet | Un trésor dessiné sous une table du fond, près de la porte : une étoile sur le plan. | Sur le plan, une étoile montre une cachette : au fond, près de la porte. |
| 04-question | Le plan ; trois tables marquées A (devant, côté porte), B (milieu), C (fond, côté fenêtre). Consigne : « près du tableau et de la porte ». | Question ! La table de Jade est près du tableau, et près de la porte. C'est laquelle ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | La table A s'éclaire ; flèches vers le tableau et vers la porte. | Réponse A ! Elle est devant, près du tableau, et du côté de la porte. |
| 05-question | Le plan ; une gomme dessinée entre deux tables du milieu. Trois cases marquées A, B, C ; la gomme est sur la case C. | Question ! La gomme est tombée entre les deux tables du milieu. Où est-elle sur le plan ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | La case C s'éclaire, entre les deux tables du milieu. | Réponse C ! Entre les deux tables du milieu : c'est là ! |
| 06-appris | « Ce que tu as appris » ; « 1. un plan, c'est vu d'en haut » ; « 2. je cherche des repères : tableau, porte, fenêtre » ; « 3. j'utilise près, loin, entre ». | Un plan, c'est la classe vue d'en haut. Je cherche des repères : le tableau, la porte, la fenêtre. Et j'utilise près, loin, entre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le doudou caché »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le plan d'une chambre vu d'en haut : le lit, l'armoire, la fenêtre, la porte. | Salut ! Mon petit frère a caché mon doudou. Il m'a fait un plan ! |
| 01-question | Une étoile sur le plan, au pied du lit, côté fenêtre. Choix A sous l'armoire, B au pied du lit, C près de la porte. | Question ! D'après le plan, où est mon doudou ? A : sous l'armoire. B : au pied du lit. C : près de la porte. Mets pause, et choisis ! |
| 01b-reponse | La vue repasse de côté : le doudou est au pied du lit. | Réponse B ! L'étoile est au pied du lit. Le voilà ! |
| 02-commentaire | Le plan d'une cour : un arbre, un banc, une marelle ; une étoile entre l'arbre et le banc. « ? ». | À toi : sur ce plan, où est caché le ballon ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 10 — `cp_reperage_deplacement` — « Décrire un déplacement »

### Paysage — « Le chemin de la tortue »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un quadrillage NU (aucun nombre) posé sur l'herbe. Une tortue dans une case en bas à gauche, une salade dans une case plus loin. | Salut ! Ma tortue veut sa salade. Je vais lui dire le chemin, case par case. |
| 01-droite | La tortue avance de 3 cases vers la droite ; « 3 cases vers la droite » avec une flèche →. | D'abord, trois cases vers la droite : une, deux, trois. |
| 02-haut | Puis 2 cases vers le haut ; « 2 cases vers le haut » avec une flèche ↑. Elle arrive à la salade. | Puis deux cases vers le haut : une, deux. Elle arrive à sa salade ! |
| 03-dire | Le chemin complet dessiné ; « → → → ↑ ↑ ». | Mon chemin : trois cases vers la droite, puis deux cases vers le haut. |
| 04-question | La tortue en bas à gauche. Consigne écrite « 2 cases vers la droite, puis 1 case vers le haut ». Trois cases marquées A, B, C ; la bonne est C. Le chemin n'est PAS dessiné. | Question ! La tortue avance de deux cases vers la droite, puis d'une case vers le haut. Où arrive-t-elle ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | La tortue fait le chemin case par case et s'arrête sur C. | Réponse C ! Deux vers la droite, un vers le haut. Elle arrive en C. |
| 05-question | Un poussin et son nid, avec le chemin dessiné : 4 cases vers le haut. Choix A 3 cases vers le haut, B 4 cases vers le haut, C 4 cases vers la droite. | Question ! Quel est le chemin du poussin ? A : trois cases vers le haut. B : quatre cases vers le haut. C : quatre cases vers la droite. Mets pause, et choisis ! |
| 05b-reponse | Les 4 cases s'allument une à une, vers le haut : 1, 2, 3, 4. | Réponse B ! Un, deux, trois, quatre : quatre cases vers le haut. |
| 06-appris | « Ce que tu as appris » ; « 1. je compte les cases » ; « 2. je dis la direction : droite, gauche, haut, bas » ; « 3. étape par étape ». | Je compte les cases. Je dis la direction : vers la droite, la gauche, le haut, le bas. J'avance étape par étape. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La souris et le fromage »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un quadrillage nu. Une souris dans une case, un fromage 5 cases plus à droite, sur la même ligne. | Salut ! Ma souris a faim. Le fromage est sur sa ligne. |
| 01-question | Choix A 5 cases vers la droite, B 5 cases vers le haut, C 4 cases vers la droite. | Question ! Quel chemin pour aller au fromage ? A : cinq cases vers la droite. B : cinq cases vers le haut. C : quatre cases vers la droite. Mets pause, et choisis ! |
| 01b-reponse | La souris trotte : 1, 2, 3, 4, 5 cases → et mange le fromage. | Réponse A ! Un, deux, trois, quatre, cinq, vers la droite. Miam ! |
| 02-commentaire | Un chien et son os : l'os est 2 cases vers la droite et 3 cases vers le haut. « ? ». | À toi : dis le chemin du chien jusqu'à son os. Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 11 — `cp_reperage_assemblage` — « Reproduire un assemblage de cubes »

### Paysage — « La tour de cubes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table : un modèle fait de cubes de couleur (une seule épaisseur, tous visibles) : 3 cubes en bas (rouge, bleu, rouge), 1 cube jaune au-dessus du bleu. Un tas de cubes à côté. | Salut ! Mon amie a construit ce modèle. Je veux faire le même ! |
| 01-regarder | Le modèle tourne doucement ; chaque cube s'éclaire. « 4 cubes ». | Je regarde bien. Je compte les cubes : un, deux, trois, quatre. |
| 02-bas | Ti Margo pose d'abord le rang du bas : rouge, bleu, rouge. | Je commence par le bas : rouge, bleu, rouge. |
| 03-haut | Il pose le jaune sur le bleu, au milieu. Les deux assemblages côte à côte : pareils. | Puis le jaune, sur le cube bleu du milieu. Mon assemblage est pareil au modèle ! |
| 04-question | Un modèle : 2 cubes verts en bas, 2 cubes verts posés dessus (un carré de 4). Choix A 3, B 4, C 5. | Question ! Combien de cubes dans ce modèle ? A : trois. B : quatre. C : cinq. Mets pause, et choisis ! |
| 04b-reponse | Les cubes s'éclairent un à un : 1 à 4. | Réponse B ! Deux en bas, deux en haut. Quatre cubes ! |
| 05-question | Un modèle : un pavé bleu couché, un cube rouge posé à droite dessus. Trois copies : A (cube rouge à droite sur le pavé), B (cube à gauche), C (cube sous le pavé). | Question ! Quelle copie est pareille au modèle ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | La copie A se pose sur le modèle : pareille. Les autres pâlissent. | Réponse A ! Le cube rouge est sur le pavé, du côté droit. Comme le modèle ! |
| 06-appris | « Ce que tu as appris » ; « 1. je regarde le modèle » ; « 2. je compte les cubes » ; « 3. je construis du bas vers le haut ». | Je regarde bien le modèle. Je compte les cubes et je repère les couleurs. Je construis du bas vers le haut. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le petit train de cubes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un petit train fait de cubes en ligne : 5 cubes côte à côte, plus 1 cube posé sur le premier (la cheminée). | Salut ! J'ai fait un petit train en cubes, avec sa cheminée ! |
| 01-question | Choix A 5, B 7, C 6. | Question ! Combien de cubes pour mon train ? A : cinq. B : sept. C : six. Mets pause, et choisis ! |
| 01b-reponse | Les cubes du bas s'éclairent (1 à 5), puis la cheminée (6). | Réponse C ! Cinq cubes en bas, et un pour la cheminée. Six cubes ! |
| 02-commentaire | Une tour de 3 cubes, avec un cube posé à côté, en bas à gauche. « ? ». | À toi : combien de cubes pour faire la même chose ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 12 — `cp_reperage_defi` — « Défi de repérage »

### Paysage — « La chasse au trésor »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un quadrillage nu sur le sable d'un parc. Un pirate en jouet, un palmier, un coffre caché. Titre « Défi ! ». | Salut ! Une chasse au trésor ! Il faut bien se repérer. |
| 01-indice1 | Indice écrit : « Le coffre est derrière le palmier. » Le palmier s'éclaire. | Premier indice : le coffre est derrière le palmier. |
| 02-indice2 | Indice écrit : « 2 cases vers la droite, puis 3 cases vers le haut. » Le pirate avance case par case. | Deuxième indice : le pirate fait deux cases vers la droite, puis trois cases vers le haut. |
| 03-trouve | Le pirate arrive derrière le palmier : le coffre s'ouvre. | Il arrive derrière le palmier. Le trésor ! |
| 04-question | Une rangée de 4 coquillages (de gauche à droite) : rose, blanc, bleu, jaune. Consigne « entre le blanc et le jaune ». Choix A bleu, B rose, C blanc. | Question ! Quel coquillage est entre le blanc et le jaune ? A : le bleu. B : le rose. C : le blanc. Mets pause, et choisis ! |
| 04b-reponse | Le bleu s'éclaire, entouré du blanc et du jaune. | Réponse A ! Le bleu a le blanc d'un côté, le jaune de l'autre. |
| 05-question | Un quadrillage nu : un chat dans une case. Consigne « 1 case vers la droite, 2 cases vers le haut ». Trois cases A, B, C ; la bonne est B. Le chemin n'est pas dessiné. | Question ! Le chat va une case vers la droite, puis deux cases vers le haut. Où arrive-t-il ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | Le chat fait le chemin et s'assoit en B. | Réponse B ! Une vers la droite, deux vers le haut. Il arrive en B ! |
| 06-appris | « Ce que tu as appris » ; « 1. j'utilise les mots de la place » ; « 2. je suis un chemin case par case » ; « 3. je vérifie à la fin ». | J'utilise les mots de la place : sur, sous, entre, derrière. Je suis le chemin case par case. Et je vérifie à la fin. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le chaton perdu »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon : un canapé, une lampe, un panier. Un chaton dort quelque part. | Salut ! Mon chaton dort. Mon papa me dit : il est sous le canapé, à gauche de la lampe. |
| 01-question | Trois endroits marqués A (sur le canapé), B (dans le panier), C (sous le canapé, à gauche de la lampe). | Question ! Où dort mon chaton ? A, B, ou C ? Mets pause, et choisis ! |
| 01b-reponse | Ti Margo se penche : le chaton dort sous le canapé, à gauche de la lampe. | Réponse C ! Sous le canapé, et à gauche de la lampe. Chut, il dort ! |
| 02-commentaire | Une étagère avec 3 livres : un rouge entre un bleu et un vert. « ? ». | À toi : quel livre est entre les deux autres ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

# Les figures et les solides

## CP 13 — `cp_figure_reconnaitre` — « Le disque, le carré, le rectangle, le triangle »

### Paysage — « Les formes du goûter »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table de goûter : un biscuit rond, un biscuit carré, une tablette rectangle, une part de gâteau en triangle. | Salut ! Mon goûter a plein de formes. Tu les connais ? |
| 01-disque | Le biscuit rond devient un disque plat de couleur ; « disque ». | Le biscuit rond, c'est un disque. Tout rond, sans coin. |
| 02-carre-rectangle | Le biscuit carré → « carré » (4 côtés pareils) ; la tablette → « rectangle » (2 longs, 2 courts). | Le carré a quatre côtés pareils. Le rectangle a deux côtés longs, et deux côtés courts. |
| 03-triangle | La part de gâteau → « triangle », 3 côtés. Puis le carré tourne et se pose sur sa pointe : toujours « carré ». | Le triangle a trois côtés. Et regarde : si je tourne le carré, il reste un carré ! |
| 04-question | Trois figures : A un disque, B un triangle, C un rectangle. | Question ! Où est le triangle ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | La figure B s'éclaire ; ses 3 côtés comptés : 1, 2, 3. | Réponse B ! Trois côtés : un, deux, trois. C'est le triangle. |
| 05-question | Le piège : un carré posé sur sa pointe (comme un losange). Choix A un triangle, B un rectangle, C un carré. | Question ! Cette figure est penchée. Qu'est-ce que c'est ? A : un triangle. B : un rectangle. C : un carré. Mets pause, et choisis ! |
| 05b-reponse | La figure tourne doucement et se pose à plat : un carré, 4 côtés pareils. | Réponse C ! Je la tourne : quatre côtés pareils. C'est un carré, même penché ! |
| 06-appris | « Ce que tu as appris » ; « 1. le disque est tout rond » ; « 2. carré, rectangle, triangle » ; « 3. une figure tournée garde son nom ». | Le disque est tout rond. Je reconnais le carré, le rectangle et le triangle. Une figure tournée garde son nom. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le cerf-volant »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un ciel bleu. Le cerf-volant de Ti Margo : un grand carré rouge, avec un disque jaune au milieu et deux petits triangles sur la queue. | Salut ! Voici mon cerf-volant. Il est fait de formes ! |
| 01-question | Le disque jaune clignote. Choix A un disque, B un carré, C un triangle. | Question ! La forme jaune au milieu, c'est quoi ? A : un disque. B : un carré. C : un triangle. Mets pause, et choisis ! |
| 01b-reponse | Le disque s'éclaire, tout rond ; « disque ». | Réponse A ! Elle est toute ronde, sans coin. C'est un disque ! |
| 02-commentaire | Le cerf-volant entier. « ? ». | À toi : combien de triangles sur la queue de mon cerf-volant ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 14 — `cp_figure_decrire` — « Les côtés et les sommets »

### Paysage — « Les côtés et les sommets »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un triangle de papier vert posé sur la table. Une coccinelle se promène sur son bord. | Salut ! Une coccinelle se promène sur mon triangle. Elle suit le bord… |
| 01-cotes | Chaque côté s'éclaire quand la coccinelle le parcourt : 1, 2, 3. « 3 côtés ». | Chaque trait droit du bord, c'est un côté. Un, deux, trois : trois côtés. |
| 02-sommets | La coccinelle s'arrête à chaque pointe ; un point rouge s'allume : 1, 2, 3. « 3 sommets ». | Chaque pointe, là où deux côtés se rencontrent, c'est un sommet. Trois sommets. |
| 03-carre | Un carré : 4 côtés s'éclairent, 4 sommets s'allument. « 4 côtés, 4 sommets ». | Le carré a quatre côtés, et quatre sommets. |
| 04-question | Un rectangle de couleur. Choix A 3, B 5, C 4. | Question ! Combien de sommets a ce rectangle ? A : trois. B : cinq. C : quatre. Mets pause, et choisis ! |
| 04b-reponse | Les 4 pointes s'allument une à une : 1 à 4. | Réponse C ! Un, deux, trois, quatre. Quatre sommets ! |
| 05-question | Trois figures : A un triangle, B un carré, C un rectangle. Consigne « 3 côtés ». | Question ! Quelle figure a trois côtés ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | Le triangle A s'éclaire ; ses côtés comptés : 1, 2, 3. | Réponse A ! Un, deux, trois côtés : c'est le triangle. |
| 06-appris | « Ce que tu as appris » ; « 1. un côté : un trait droit du bord » ; « 2. un sommet : une pointe » ; « 3. triangle 3, carré et rectangle 4 ». | Un côté, c'est un trait droit du bord. Un sommet, c'est une pointe. Le triangle en a trois, le carré et le rectangle quatre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le panneau de la route »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Au bord d'une route, un panneau triangle blanc bordé de rouge. Ti Margo à vélo s'arrête. | Salut ! Je m'arrête devant ce panneau. Il a une drôle de forme. |
| 01-question | Choix A 4 côtés, B 3 côtés, C 5 côtés. | Question ! Combien de côtés a ce panneau ? A : quatre. B : trois. C : cinq. Mets pause, et choisis ! |
| 01b-reponse | Les 3 côtés s'éclairent un à un. « 3 côtés : un triangle ». | Réponse B ! Un, deux, trois côtés. C'est un triangle ! |
| 02-commentaire | Une fenêtre carrée. « ? ». | À toi : combien de sommets a cette fenêtre carrée ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 15 — `cp_solide_reconnaitre` — « Le cube, le pavé, la boule… et les autres »

### Paysage — « Le coffre à jouets »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un coffre à jouets ouvert. Dedans : un dé, une boîte, un ballon, un cornet de glace en jouet, une boîte de conserve en jouet. | Salut ! Dans mon coffre à jouets, il y a des solides. On les sort ? |
| 01-boule | Le ballon roule doucement ; « boule ». | Le ballon, c'est une boule. Toute ronde, elle roule partout. |
| 02-cube-pave | Le dé → « cube », toutes ses faces pareilles. La boîte → « pavé », plus longue. | Le dé, c'est un cube : toutes ses faces sont des carrés pareils. La boîte, c'est un pavé : elle est plus longue. |
| 03-cone-cylindre | Le cornet → « cône », avec sa pointe. La boîte de conserve → « cylindre », qui roule tout droit. | Le cornet a une pointe : c'est un cône. La boîte de conserve roule tout droit : c'est un cylindre. |
| 04-question | Un ballon de foot. Choix A une boule, B un cube, C un pavé. | Question ! Le ballon de foot, c'est quel solide ? A : une boule. B : un cube. C : un pavé. Mets pause, et choisis ! |
| 04b-reponse | Le ballon roule partout ; « boule ». | Réponse A ! Il est tout rond, il roule partout. C'est une boule. |
| 05-question | Une boîte de mouchoirs, longue. Choix A une boule, B un cube, C un pavé. | Question ! La boîte de mouchoirs, c'est quel solide ? A : une boule. B : un cube. C : un pavé. Mets pause, et choisis ! |
| 05b-reponse | La boîte tourne : des faces rectangles, plus longue que haute ; « pavé ». | Réponse C ! Elle est longue, avec des faces rectangles. C'est un pavé. |
| 06-appris | « Ce que tu as appris » ; « 1. la boule roule partout » ; « 2. le cube et le pavé » ; « 3. le cône a une pointe ». | La boule roule partout. Le cube a des faces carrées pareilles, le pavé est plus long. Le cône a une pointe, le cylindre roule tout droit. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les courses »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sac de courses : une orange, une brique de lait (pavé), un dé à jouer offert. Ti Margo sort le dé. | Salut ! Dans le sac de courses, il y a une surprise : un dé ! |
| 01-question | Le dé seul. Choix A une boule, B un cube, C un cône. | Question ! Le dé, c'est quel solide ? A : une boule. B : un cube. C : un cône. Mets pause, et choisis ! |
| 01b-reponse | Le dé tourne : toutes ses faces sont des carrés pareils ; « cube ». | Réponse B ! Toutes ses faces sont des carrés pareils. C'est un cube ! |
| 02-commentaire | L'orange et la brique de lait. « ? ». | À toi : l'orange, c'est quel solide ? Et la brique de lait ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 16 — `cp_solide_faces` — « Les faces du cube et du pavé »

### Paysage — « Les faces du dé »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gros dé en bois sur la table, et un tampon encreur. | Salut ! Mon dé a des côtés tout plats. On les appelle des faces. |
| 01-tampon | Ti Margo pose le dé sur une feuille, face par face : des carrés s'impriment, comptés 1 à 6. | Je tamponne chaque face sur ma feuille. Un, deux, trois, quatre, cinq, six. |
| 02-cube | « cube : 6 faces », les 6 carrés pareils. | Le cube a six faces. Et chaque face est un carré. |
| 03-pave | Une boîte longue (pavé) tamponnée : 6 rectangles. « pavé : 6 faces ». | Le pavé a six faces aussi. Mais ses faces sont des rectangles. |
| 04-question | Un dé à jouer. Choix A 6, B 4, C 8. | Question ! Combien de faces a ce dé ? A : six. B : quatre. C : huit. Mets pause, et choisis ! |
| 04b-reponse | Le dé se déplie à plat : 6 carrés, comptés 1 à 6. | Réponse A ! Je le déplie : six faces carrées. |
| 05-question | Une boîte de céréales, longue. Choix A des disques, B des rectangles, C des triangles. | Question ! Les faces de cette boîte de céréales, ce sont quelles figures ? A : des disques. B : des rectangles. C : des triangles. Mets pause, et choisis ! |
| 05b-reponse | Les faces se détachent et se posent à plat : des rectangles. | Réponse B ! Ses faces sont des rectangles. C'est un pavé. |
| 06-appris | « Ce que tu as appris » ; « 1. une face est toute plate » ; « 2. le cube : 6 faces carrées » ; « 3. le pavé : 6 faces rectangles ». | Une face, c'est un côté tout plat du solide. Le cube a six faces carrées. Le pavé a six faces rectangles. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La boîte à chaussures »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boîte à chaussures fermée. Ti Margo la peint, face par face. | Salut ! Je peins ma boîte à chaussures. Une couleur par face ! |
| 01-question | La boîte, quelques faces déjà peintes. Choix A 4, B 5, C 6. | Question ! Combien de couleurs me faut-il, une par face ? A : quatre. B : cinq. C : six. Mets pause, et choisis ! |
| 01b-reponse | La boîte tourne : dessus, dessous, devant, derrière, deux bouts ; comptés 1 à 6. | Réponse C ! Dessus, dessous, devant, derrière, et les deux bouts. Six faces, six couleurs ! |
| 02-commentaire | Un cube en bois. « ? ». | À toi : les faces de ce cube, ce sont des carrés ou des triangles ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 17 — `cp_figure_alignement` — « Des points alignés ? Je vérifie avec la règle »

### Paysage — « Les cailloux alignés »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chemin de sable : trois cailloux blancs. Ils ont l'air bien en ligne. | Salut ! Mes trois cailloux sont-ils bien en ligne ? Ils en ont l'air… |
| 01-regle | Ti Margo pose une grande règle contre les cailloux : le 3e est un peu à côté. | Je ne fais pas confiance à mes yeux : je prends ma règle. Je la pose contre deux cailloux. |
| 02-verdict | Le 3e caillou est décalé de la règle ; « pas alignés ». | Le troisième caillou n'est pas contre la règle. Ils ne sont pas alignés ! |
| 03-alignes | Il déplace le caillou contre la règle ; les trois touchent la règle ; « alignés ». | Je le pousse contre la règle. Maintenant, les trois cailloux sont alignés. |
| 04-question | Trois groupes de 3 points : A pas alignés (en zigzag), B pas alignés, C bien alignés. | Question ! Dans quel groupe les trois points sont-ils alignés ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | Une règle se pose sur C : les 3 points la touchent. | Réponse C ! La règle touche les trois points. Ils sont alignés. |
| 05-question | Trois points presque alignés, le piège. Choix A oui, alignés, B je vérifie avec la règle, C je ne peux pas savoir. | Question ! Ces trois points ont l'air alignés. Que faire ? A : je dis oui. B : je vérifie avec la règle. C : je ne peux pas savoir. Mets pause, et choisis ! |
| 05b-reponse | La règle se pose : le point du milieu dépasse un tout petit peu ; « pas alignés ». | Réponse B ! Je vérifie avec la règle. Tu vois ? Le point du milieu dépasse : ils ne sont pas alignés ! |
| 06-appris | « Ce que tu as appris » ; « 1. alignés : sur une même ligne droite » ; « 2. mes yeux peuvent se tromper » ; « 3. je vérifie avec la règle ». | Alignés, c'est sur une même ligne droite. Mes yeux peuvent se tromper. Alors je vérifie avec la règle. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les trois fourmis »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une feuille blanche : trois fourmis immobiles, en ligne bien droite. Ti Margo pose sa règle. | Salut ! Trois fourmis se sont arrêtées sur ma feuille. Je pose ma règle. |
| 01-question | La règle touche les 3 fourmis. Choix A alignées, B pas alignées, C je ne sais pas. | Question ! La règle touche les trois fourmis. Elles sont… A : alignées. B : pas alignées. C : je ne sais pas. Mets pause, et choisis ! |
| 01b-reponse | Un trait droit se trace le long de la règle, passant par les 3 ; « alignées ». | Réponse A ! La règle les touche toutes les trois. Elles sont alignées ! |
| 02-commentaire | Trois coccinelles : deux contre la règle, une à côté. « ? ». | À toi : ces trois coccinelles sont-elles alignées ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 18 — `cp_figure_tracer` — « Tracer et compléter sur un quadrillage »

### Paysage — « Le quadrillage magique »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une feuille quadrillée (grands carreaux). Un carré de 3 carreaux de côté, à moitié tracé : 2 côtés seulement. | Salut ! Sur mon quadrillage, j'ai commencé un carré. Il manque des côtés ! |
| 01-compter | Le 1er côté : les carreaux comptés 1, 2, 3. « 3 carreaux ». | Je compte les carreaux d'un côté : un, deux, trois. Trois carreaux. |
| 02-tracer | Ti Margo trace avec la règle les 2 côtés qui manquent, 3 carreaux chacun, sur les lignes du quadrillage. | Un carré a ses quatre côtés pareils. Je trace les deux autres côtés, trois carreaux chacun, avec ma règle. |
| 03-fini | Le carré fini s'éclaire. | Mon carré est fini ! Je suis les lignes du quadrillage, et je compte les carreaux. |
| 04-question | Un rectangle à finir : un côté long de 4 carreaux et un côté court de 2 carreaux déjà tracés. Choix A 2 carreaux, B 4 carreaux, C 3 carreaux (pour le côté qui manque en face du côté court). | Question ! Le côté qui manque est en face du côté court. Combien de carreaux ? A : deux carreaux. B : quatre carreaux. C : trois carreaux. Mets pause, et choisis ! |
| 04b-reponse | Le côté manquant se trace : 2 carreaux, pareil au côté d'en face. | Réponse A ! En face du côté court, un côté pareil : deux carreaux. |
| 05-question | Un modèle : un triangle sur quadrillage. Trois copies A, B, C ; la B a ses sommets aux mêmes places. | Question ! Quelle copie est pareille au modèle ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | Les sommets du modèle et de B s'allument aux mêmes carreaux. | Réponse B ! Ses sommets sont sur les mêmes carreaux que le modèle. |
| 06-appris | « Ce que tu as appris » ; « 1. je suis les lignes » ; « 2. je compte les carreaux » ; « 3. je trace avec la règle ». | Je suis les lignes du quadrillage. Je compte les carreaux. Je trace avec ma règle. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La maison à finir »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un quadrillage : une maison à finir, un carré pour le mur, il manque le toit. Deux points marquent le haut des murs. | Salut ! Ma maison n'a pas de toit ! |
| 01-question | Choix A un disque, B un carré, C un triangle. | Question ! Quelle figure je trace pour le toit ? A : un disque. B : un carré. C : un triangle. Mets pause, et choisis ! |
| 01b-reponse | Ti Margo trace deux traits à la règle qui se rejoignent en pointe : un triangle. | Réponse C ! Deux traits qui se rejoignent en pointe, sur le mur : un triangle. Un beau toit ! |
| 02-commentaire | La maison finie ; « ? » sur le mur. | À toi : combien de côtés a le mur carré de ma maison ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 19 — `cp_figure_defi` — « Défi de géométrie »

### Paysage — « Les défis des formes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table : des figures en papier et des solides en bois. Titre « Défi ! ». | Salut ! Défis de formes ! Figures et solides, tout se mélange. |
| 01-defi1 | Une figure : 4 côtés, 2 longs et 2 courts. « Qui suis-je ? » ; elle s'éclaire : rectangle. | Je pense à une figure. Quatre côtés : deux longs, deux courts. C'est le rectangle ! |
| 02-defi2 | Un solide qui roule tout droit et a deux disques aux bouts : « cylindre ». | Un solide qui roule tout droit, avec un disque à chaque bout. C'est le cylindre. |
| 03-defi3 | Un cube qui se déplie à plat : 6 carrés. | Et le cube ? Six faces carrées. |
| 04-question | « J'ai 3 côtés et 3 sommets. » Choix A un carré, B un disque, C un triangle. | Question ! J'ai trois côtés et trois sommets. Qui suis-je ? A : un carré. B : un disque. C : un triangle. Mets pause, et choisis ! |
| 04b-reponse | Le triangle s'éclaire ; côtés et sommets comptés. | Réponse C ! Trois côtés, trois sommets. C'est le triangle ! |
| 05-question | « Je roule partout, je n'ai pas de face plate. » Choix A une boule, B un pavé, C un cube. | Question ! Je roule partout, et je n'ai aucune face plate. Qui suis-je ? A : une boule. B : un pavé. C : un cube. Mets pause, et choisis ! |
| 05b-reponse | La boule roule dans tous les sens. | Réponse A ! Elle roule partout : c'est la boule. |
| 06-appris | « Ce que tu as appris » ; « 1. une figure : côtés et sommets » ; « 2. un solide : des faces » ; « 3. je compte pour être sûr ». | Une figure, je la décris avec ses côtés et ses sommets. Un solide, avec ses faces. Je compte pour être sûr. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le robot en formes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un robot dessiné en formes : tête carrée, corps rectangle, deux roues en disques, une antenne triangle. | Salut ! J'ai dessiné un robot avec des formes. |
| 01-question | Les roues clignotent. Choix A des triangles, B des disques, C des carrés. | Question ! Les roues du robot, ce sont quelles figures ? A : des triangles. B : des disques. C : des carrés. Mets pause, et choisis ! |
| 01b-reponse | Les roues s'éclairent et tournent ; « disques ». | Réponse B ! Toutes rondes : ce sont des disques. Le robot roule ! |
| 02-commentaire | Le robot entier. « ? ». | À toi : la tête du robot, c'est quelle figure ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

# Les tableaux et les diagrammes

## CP 20 — `cp_donnees_lire_tableau` — « Lire un tableau »

### Paysage — « Les fruits préférés »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La classe. Ti Margo tient une feuille : « Quel est ton fruit préféré ? ». Des enfants lèvent la main. | Salut ! J'ai fait une enquête dans ma classe : quel est ton fruit préféré ? |
| 01-tableau | Un tableau de 2 colonnes : « Fruit » / « Enfants ». Lignes : pomme 7, banane 4, fraise 6, kiwi 2. Un dessin de chaque fruit. | J'ai rangé les réponses dans un tableau. À gauche, les fruits. À droite, le nombre d'enfants. |
| 02-lire | Le doigt suit la ligne « fraise » jusqu'au « 6 ». | Pour lire, je suis la ligne du doigt. La fraise… six enfants. |
| 03-dire | « 6 enfants préfèrent la fraise ». | Six enfants préfèrent la fraise. |
| 04-question | Le même tableau. Choix A 7, B 4, C 2. | Question ! Combien d'enfants préfèrent la banane ? A : sept. B : quatre. C : deux. Mets pause, et choisis ! |
| 04b-reponse | Le doigt suit la ligne « banane » jusqu'au « 4 ». | Réponse B ! Je suis la ligne de la banane : quatre enfants. |
| 05-question | Le même tableau. Choix A la pomme, B la fraise, C le kiwi. | Question ! Quel fruit a deux enfants ? A : la pomme. B : la fraise. C : le kiwi. Mets pause, et choisis ! |
| 05b-reponse | Le « 2 » s'éclaire, le doigt remonte la ligne jusqu'au kiwi. | Réponse C ! Je cherche le deux, et je regarde sa ligne : le kiwi. |
| 06-appris | « Ce que tu as appris » ; « 1. un tableau range les réponses » ; « 2. je suis la ligne du doigt » ; « 3. je lis le nombre au bout ». | Un tableau range les réponses. Je suis la ligne du doigt. Je lis le nombre au bout de la ligne. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les animaux de la ferme »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une ferme. Un tableau sur une ardoise : vaches 3, poules 8, moutons 5, avec un dessin de chaque animal. | Salut ! À la ferme, le fermier a compté ses animaux dans un tableau. |
| 01-question | Choix A 8, B 3, C 5. | Question ! Combien de poules ? A : huit. B : trois. C : cinq. Mets pause, et choisis ! |
| 01b-reponse | Le doigt suit la ligne « poules » jusqu'au « 8 ». Huit poules picorent. | Réponse A ! Je suis la ligne des poules : huit poules ! |
| 02-commentaire | Le même tableau. « ? ». | À toi : combien de moutons à la ferme ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 21 — `cp_donnees_barres` — « Lire un diagramme en barres »

### Paysage — « Les jeux de la récré »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cour de récré : des enfants jouent au ballon, à la corde, aux billes, à la marelle. | Salut ! À la récré, à quoi joue-t-on ? J'ai fait une enquête. |
| 01-diagramme | Un diagramme en barres : ballon, corde, billes, marelle. Axe vertical gradué de un en un, de 0 à 8. AUCUNE valeur sur les barres. | Voici un diagramme en barres. Une barre par jeu. Plus la barre est haute, plus il y a d'enfants. |
| 02-lire | Le haut de la barre « corde » ; un trait pointillé jusqu'à l'axe : « 5 ». | Pour lire, je pars du haut de la barre, et je vais tout droit jusqu'aux nombres. La corde : cinq enfants. |
| 03-compter | Les graduations comptées 1 à 5 le long de la barre. | Je peux aussi compter les petits traits : un, deux, trois, quatre, cinq. |
| 04-question | Le diagramme : ballon 7, corde 5, billes 3, marelle 6. Choix A 3, B 4, C 6. | Question ! Combien d'enfants jouent aux billes ? A : trois. B : quatre. C : six. Mets pause, et choisis ! |
| 04b-reponse | Pointillé du haut de la barre « billes » jusqu'au « 3 ». | Réponse A ! Du haut de la barre, tout droit : trois enfants. |
| 05-question | Le même diagramme. Choix A la corde, B le ballon, C les billes. | Question ! Quel jeu a la barre la plus haute ? A : la corde. B : le ballon. C : les billes. Mets pause, et choisis ! |
| 05b-reponse | La barre « ballon » s'éclaire, la plus haute : « 7 ». | Réponse B ! La barre du ballon monte le plus haut : sept enfants. |
| 06-appris | « Ce que tu as appris » ; « 1. une barre par réponse » ; « 2. je lis en haut de la barre » ; « 3. plus haute = plus d'enfants ». | Une barre par réponse. Je lis le nombre en face du haut de la barre. Plus la barre est haute, plus il y a d'enfants. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les couleurs préférées »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un diagramme en barres coloré : rouge, bleu, vert, jaune. Axe gradué de un en un, de 0 à 8. | Salut ! Les couleurs préférées de ma classe, en diagramme ! |
| 01-question | Bleu monte à 8, rouge à 4, vert à 6, jaune à 2. Choix A 6, B 7, C 8. | Question ! Combien d'enfants préfèrent le bleu ? A : six. B : sept. C : huit. Mets pause, et choisis ! |
| 01b-reponse | Pointillé du haut de la barre bleue jusqu'au « 8 ». | Réponse C ! Du haut de la barre bleue, tout droit : huit enfants ! |
| 02-commentaire | Le même diagramme. « ? ». | À toi : quelle couleur a la barre la plus petite ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 22 — `cp_donnees_completer_tableau` — « Le tableau à double entrée »

### Paysage — « Les formes et les couleurs »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boîte de jetons : des disques et des carrés, rouges et bleus. | Salut ! Dans ma boîte, des jetons ronds et carrés, rouges et bleus. Je les range ! |
| 01-tableau | Un tableau : colonnes « rouge », « bleu » ; lignes « disque », « carré ». Cases vides. | Voici un tableau à double entrée. En haut, les couleurs. À gauche, les formes. |
| 02-croiser | Un doigt suit la ligne « carré », un autre la colonne « bleu » : ils se rencontrent dans une case. Un carré bleu s'y dessine. | Pour le carré bleu, je suis la ligne du carré d'une main, la colonne du bleu de l'autre. Là où elles se croisent : sa case ! |
| 03-plein | Les 4 cases se remplissent : disque rouge, disque bleu, carré rouge, carré bleu. | Je fais pareil pour chaque case. Toutes les formes, de toutes les couleurs. |
| 04-question | Un tableau : colonnes « jaune », « vert » ; lignes « triangle », « disque ». Une case marquée « ? » : ligne triangle, colonne vert. Choix A triangle jaune, B disque vert, C triangle vert. | Question ! Que dessiner dans la case du point d'interrogation ? A : un triangle jaune. B : un disque vert. C : un triangle vert. Mets pause, et choisis ! |
| 04b-reponse | Doigts sur la ligne « triangle » et la colonne « vert » ; un triangle vert apparaît. | Réponse C ! La ligne du triangle, la colonne du vert. Un triangle vert ! |
| 05-question | Le tableau des jetons rempli de nombres : disque rouge 3, disque bleu 5, carré rouge 2, carré bleu 4. Choix A 2, B 5, C 3. | Question ! Combien de disques bleus ? A : deux. B : cinq. C : trois. Mets pause, et choisis ! |
| 05b-reponse | Croisement ligne « disque » × colonne « bleu » : « 5 ». | Réponse B ! La ligne du disque, la colonne du bleu. Cinq disques bleus. |
| 06-appris | « Ce que tu as appris » ; « 1. deux entrées : en haut et à gauche » ; « 2. je suis la ligne et la colonne » ; « 3. je lis la case du croisement ». | Un tableau à double entrée a deux entrées : en haut et à gauche. Je suis la ligne et la colonne. Je lis la case où elles se croisent. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les chaussettes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tiroir de chaussettes. Un tableau : colonnes « rayées », « à pois » ; lignes « rouges », « bleues ». Cases : 2, 3 / 1, 4. | Salut ! Je range mes chaussettes dans un tableau. |
| 01-question | Choix A 4, B 1, C 3. | Question ! Combien de chaussettes bleues à pois ? A : quatre. B : un. C : trois. Mets pause, et choisis ! |
| 01b-reponse | Ligne « bleues » × colonne « à pois » : « 4 ». Quatre chaussettes bleues à pois sortent du tiroir. | Réponse A ! La ligne des bleues, la colonne à pois : quatre chaussettes ! |
| 02-commentaire | Le même tableau. « ? ». | À toi : combien de chaussettes rouges rayées ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 23 — `cp_donnees_interpreter` — « Le plus, le moins, autant que »

### Paysage — « Le goûter de la classe »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un diagramme : gâteau, fruit, yaourt, compote. Axe gradué de un en un, de 0 à 8. Gâteau 6, fruit 8, yaourt 3, compote 3. | Salut ! Qu'est-ce qu'on mange au goûter ? Voici le diagramme de ma classe. |
| 01-le-plus | La barre « fruit » s'éclaire, la plus haute. « le plus ». | La barre la plus haute : le fruit. C'est le fruit que les enfants mangent le plus. |
| 02-le-moins | Les barres « yaourt » et « compote » s'éclairent, les plus basses. « le moins ». | Les barres les plus basses : le yaourt et la compote. Ce sont eux le moins. |
| 03-autant | Un trait relie le haut des barres yaourt et compote : même hauteur. « autant que ». | Et regarde : elles ont la même hauteur. Il y a autant d'enfants pour le yaourt que pour la compote. |
| 04-question | Un diagramme : chien 5, chat 7, lapin 2, poisson 4. Choix A le chat, B le lapin, C le poisson. | Question ! Quel animal est choisi le moins ? A : le chat. B : le lapin. C : le poisson. Mets pause, et choisis ! |
| 04b-reponse | La barre « lapin » s'éclaire, la plus basse. | Réponse B ! La barre du lapin est la plus basse. C'est le moins choisi. |
| 05-question | Un diagramme : vélo 4, foot 6, danse 4, judo 2. Choix A le vélo et la danse, B le foot et le judo, C le vélo et le foot. | Question ! Quels sports ont autant d'enfants ? A : le vélo et la danse. B : le foot et le judo. C : le vélo et le foot. Mets pause, et choisis ! |
| 05b-reponse | Un trait relie le haut des barres vélo et danse : même hauteur, « 4 ». | Réponse A ! Le vélo et la danse : même hauteur, quatre enfants chacun. Autant ! |
| 06-appris | « Ce que tu as appris » ; « 1. le plus : la barre la plus haute » ; « 2. le moins : la plus basse » ; « 3. autant : la même hauteur ». | Le plus, c'est la barre la plus haute. Le moins, la plus basse. Autant, c'est la même hauteur. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les glaces de l'été »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un marchand de glaces. Un diagramme : vanille 4, chocolat 7, fraise 5. Axe gradué de un en un, de 0 à 8. | Salut ! Le marchand de glaces a fait un diagramme. |
| 01-question | Choix A la vanille, B la fraise, C le chocolat. | Question ! Quelle glace est vendue le plus ? A : la vanille. B : la fraise. C : le chocolat. Mets pause, et choisis ! |
| 01b-reponse | La barre « chocolat » s'éclaire, la plus haute. | Réponse C ! La barre du chocolat est la plus haute. Le chocolat, c'est le plus ! |
| 02-commentaire | Le même diagramme. « ? ». | À toi : y a-t-il plus de glaces à la vanille ou à la fraise ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 24 — `cp_donnees_defi` — « Défi : des bâtons au diagramme »

### Paysage — « L'enquête des bâtons »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tableau noir : « Comment viens-tu à l'école ? ». À côté de « à pied », Ti Margo trace des bâtons à chaque réponse. Titre « Défi ! ». | Salut ! Défi d'enquête ! Pour chaque réponse, je trace un bâton. |
| 01-paquets | Les bâtons de « à pied » : un paquet de 5 (4 bâtons barrés par un 5e), plus 2 bâtons. | Au cinquième bâton, je barre les quatre autres : ça fait un paquet de cinq. Plus facile à compter ! |
| 02-compter | « 5 » sous le paquet, puis « 6, 7 » sous les bâtons seuls. « à pied : 7 ». | Un paquet, c'est cinq. Puis six, sept. Sept enfants viennent à pied. |
| 03-barre | Le nombre 7 devient une barre dans un diagramme gradué de un en un. | Et dans le diagramme, la barre « à pied » monte jusqu'au sept. |
| 04-question | Deux paquets de 5 bâtons. Choix A 10, B 2, C 8. | Question ! Deux paquets de bâtons, combien d'enfants ? A : dix. B : deux. C : huit. Mets pause, et choisis ! |
| 04b-reponse | « 5 » sous le 1er paquet, « 10 » sous le 2e. | Réponse A ! Un paquet, cinq. Deux paquets, cinq et encore cinq : dix. Pas deux ! |
| 05-question | Un diagramme : à pied 7, en bus 4, à vélo 3, en voiture 6. Choix A 3, B 6, C 4. | Question ! Combien d'enfants de plus à pied qu'à vélo ? A : trois. B : six. C : quatre. Mets pause, et choisis ! |
| 05b-reponse | Les barres « à pied » (7) et « à vélo » (3) côte à côte ; la partie qui dépasse comptée : 4. « 7 − 3 = 4 ». | Réponse C ! La barre à pied dépasse de quatre carreaux. Sept moins trois, quatre enfants de plus. |
| 06-appris | « Ce que tu as appris » ; « 1. un paquet de bâtons = 5 » ; « 2. je compte paquet, puis bâtons » ; « 3. la différence : ce qui dépasse ». | Un paquet de bâtons, c'est cinq. Je compte les paquets, puis les bâtons seuls. La différence, c'est ce qui dépasse. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le défi du diagramme »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un diagramme : tambour 3, flûte 6, guitare 6, piano 5. Axe gradué de un en un, de 0 à 8. | Salut ! Quel instrument préfère ma classe ? Défi ! |
| 01-question | Choix A le piano et la flûte, B la flûte et la guitare, C le tambour et le piano. | Question ! Quels instruments ont autant d'enfants ? A : le piano et la flûte. B : la flûte et la guitare. C : le tambour et le piano. Mets pause, et choisis ! |
| 01b-reponse | Un trait relie le haut des barres flûte et guitare : « 6 ». | Réponse B ! La flûte et la guitare montent à six toutes les deux. Autant ! |
| 02-commentaire | Le même diagramme. « ? ». | À toi : combien d'enfants préfèrent le piano ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

# Les instructions et les déplacements codés

## CP 25 — `cp_algo_instruction` — « Suivre des instructions, dans l'ordre »

### Paysage — « Les cartes du robot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un petit robot rond sur un tapis quadrillé, tourné vers le haut. Trois cartes : « avance de 2 cases », « tourne à droite », « avance de 1 case ». | Salut ! Voici mon robot. Il obéit à des cartes. Il les lit dans l'ordre, une par une. |
| 01-carte1 | La 1re carte s'éclaire ; le robot avance de 2 cases vers le haut. | Première carte : avance de deux cases. Un, deux. |
| 02-carte2 | La 2e carte ; le robot pivote d'un quart de tour : il regarde vers la droite. | Deuxième carte : tourne à droite. Il pivote sur place, il regarde maintenant vers la droite. |
| 03-carte3 | La 3e carte ; il avance d'1 case vers la droite. Une étoile sur sa case. | Troisième carte : avance d'une case. Il est arrivé ! |
| 04-question | Robot tourné vers le haut ; cartes « avance de 3 cases » seule. Trois cases A, B, C au-dessus de lui ; la bonne est C (3 cases). Le chemin n'est pas dessiné. | Question ! Le robot regarde vers le haut. Carte : avance de trois cases. Où arrive-t-il ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | Le robot avance de 3 cases et s'arrête sur C. | Réponse C ! Un, deux, trois cases tout droit. Il arrive en C. |
| 05-question | Le piège de l'ordre : deux suites de cartes, A « tourne à droite, avance de 2 » et B « avance de 2, tourne à droite », et deux arrivées dessinées. Question : « avec quelle suite le robot arrive-t-il à la pomme ? » La pomme est 2 cases à droite du robot. Choix A la suite A, B la suite B, C les deux. | Question ! La pomme est à droite du robot. Quelle suite de cartes l'y amène ? A : tourne à droite, puis avance de deux. B : avance de deux, puis tourne à droite. C : les deux. Mets pause, et choisis ! |
| 05b-reponse | Le robot joue la suite A : il tourne, avance de 2, mange la pomme. Puis la suite B : il monte de 2 et tourne, loin de la pomme. | Réponse A ! Il tourne d'abord, puis il avance : la pomme ! Avec l'autre ordre, il monte, et il rate la pomme. L'ordre des cartes compte ! |
| 06-appris | « Ce que tu as appris » ; « 1. je lis les cartes dans l'ordre » ; « 2. tourner : pivoter sur place » ; « 3. l'ordre change le chemin ». | Je lis les cartes dans l'ordre, une par une. Tourner, c'est pivoter sur place. Si je change l'ordre, je change le chemin. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le robot danseur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le robot sur une petite scène quadrillée, tourné vers le haut. Cartes « avance de 1 case », « tourne à gauche », « avance de 1 case ». | Salut ! Mon robot danse. Il suit ses trois cartes. |
| 01-question | Trois cases A, B, C ; la bonne est B (1 case en haut, puis 1 case à gauche). Le chemin n'est pas dessiné. | Question ! Avance d'une case, tourne à gauche, avance d'une case. Où arrive-t-il ? A, B, ou C ? Mets pause, et choisis ! |
| 01b-reponse | Le robot joue les cartes une à une et s'arrête en B, avec un petit tour de danse. | Réponse B ! Une case vers le haut, il tourne à gauche, une case. Il arrive en B ! |
| 02-commentaire | Le robot tourné vers le haut ; une carte « tourne à droite » deux fois. « ? ». | À toi : si le robot tourne deux fois à droite, il regarde vers où ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 26 — `cp_algo_deplacement` — « Coder un déplacement avec des flèches »

### Paysage — « Le robot jardinier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un potager quadrillé. Un robot jardinier dans une case, un arrosoir à attraper : 3 cases à droite, puis 2 cases en haut. | Salut ! Mon robot jardinier doit aller chercher l'arrosoir. Je vais écrire son chemin avec des flèches. |
| 01-fleches | Les flèches seules en grand : « → » vers la droite, « ↑ » vers le haut, « ← » vers la gauche, « ↓ » vers le bas. | Chaque flèche, c'est une case. Vers la droite, vers le haut, vers la gauche, vers le bas. |
| 02-coder | Le robot avance case par case ; à chaque pas une flèche s'écrit : « → → → ↑ ↑ ». | Trois cases vers la droite : flèche, flèche, flèche. Deux cases vers le haut : flèche, flèche. |
| 03-lire | Le code complet « → → → ↑ ↑ » ; l'arrosoir est attrapé. | Mon code : trois flèches vers la droite, deux vers le haut. Cinq flèches en tout. |
| 04-question | Un hérisson et une pomme : la pomme est 2 cases à droite et 1 case en haut. Choix A « ↑ ↑ → », B « → → ↑ », C « → ↑ ↑ ». | Question ! Quel code mène le hérisson à la pomme ? A : haut, haut, droite. B : droite, droite, haut. C : droite, haut, haut. Mets pause, et choisis ! |
| 04b-reponse | Le hérisson suit « → → ↑ » et attrape la pomme. | Réponse B ! Deux cases vers la droite, une vers le haut. La pomme ! |
| 05-question | Un code « → → → → » et un oiseau. Choix A 3 cases, B 5 cases, C 4 cases. | Question ! Avec ce code, l'oiseau avance de combien de cases ? A : trois. B : cinq. C : quatre. Mets pause, et choisis ! |
| 05b-reponse | Les 4 flèches s'éclairent une à une ; l'oiseau saute 4 cases. | Réponse C ! Une flèche, une case. Quatre flèches, quatre cases. |
| 06-appris | « Ce que tu as appris » ; « 1. une flèche = une case » ; « 2. la flèche montre la direction » ; « 3. j'écris les flèches dans l'ordre ». | Une flèche, c'est une case. La flèche montre la direction. J'écris les flèches dans l'ordre du chemin. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le lapin et la carotte »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un quadrillage nu sur l'herbe. Un lapin, une carotte 3 cases au-dessus de lui. | Salut ! Mon lapin veut sa carotte. Écrivons son code ! |
| 01-question | Choix A « ↑ ↑ ↑ », B « → → → », C « ↑ ↑ ». | Question ! Quel code pour aller à la carotte ? A : haut, haut, haut. B : droite, droite, droite. C : haut, haut. Mets pause, et choisis ! |
| 01b-reponse | Le lapin saute 3 fois vers le haut ; les 3 flèches s'éclairent. | Réponse A ! Trois flèches vers le haut, trois cases. Miam ! |
| 02-commentaire | Un chat et sa pelote, 2 cases à gauche puis 1 case en bas. « ? ». | À toi : écris le code du chat jusqu'à sa pelote, avec des flèches. Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 27 — `cp_algo_suite_logique` — « Une suite qui se répète : trouver le rang »

### Paysage — « Les perles du collier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un fil avec des perles : rouge, bleue, rouge, bleue, rouge, bleue… Ti Margo enfile. | Salut ! Je fais un collier. Rouge, bleue, rouge, bleue… Ça se répète ! |
| 01-motif | Le motif « rouge, bleue » entouré, puis encore, encore. « le motif ». | Le morceau qui se répète, c'est le motif : rouge, bleue. |
| 02-rang | Les perles numérotées 1, 2, 3, 4… : les rouges ont 1, 3, 5, les bleues 2, 4, 6. | Je numérote : la première est rouge, la deuxième bleue, la troisième rouge… |
| 03-pair | « 8e ? » : on continue 7 rouge, 8 bleue. | La huitième ? Je continue : sept, rouge. Huit, bleue ! |
| 04-question | Une suite : soleil, lune, soleil, lune, soleil, lune (6 dessinés), puis « 7e ? ». Choix A un soleil, B une lune, C une étoile. | Question ! Soleil, lune, soleil, lune… Quel est le septième dessin ? A : un soleil. B : une lune. C : une étoile. Mets pause, et choisis ! |
| 04b-reponse | On compte 1 à 6, puis « 7 » : un soleil apparaît. | Réponse A ! Un, deux, trois, quatre, cinq, six… sept : un soleil. |
| 05-question | Le piège : triangle, disque, carré, triangle, disque, carré (6 dessinés), puis « 8e ? ». Choix A un triangle, B un carré, C un disque. | Question ! Attention, ici le motif a trois formes : triangle, disque, carré. Quelle est la huitième forme ? A : un triangle. B : un carré. C : un disque. Mets pause, et choisis ! |
| 05b-reponse | Le motif de 3 entouré ; on continue : 7 triangle, 8 disque. | Réponse C ! Le motif a trois formes. Je continue : sept, triangle. Huit, disque ! |
| 06-appris | « Ce que tu as appris » ; « 1. je trouve le motif » ; « 2. je compte bien ses dessins » ; « 3. je continue jusqu'au rang ». | Je trouve le motif qui se répète. Je compte bien combien il a de dessins. Je continue la suite jusqu'au rang demandé. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les drapeaux de la fête »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une guirlande de petits drapeaux : vert, jaune, vert, jaune, vert, jaune, vert, jaune. | Salut ! Ma guirlande de fête : vert, jaune, vert, jaune… |
| 01-question | « 10e ? ». Choix A vert, B jaune, C rouge. | Question ! Quel est le dixième drapeau ? A : vert. B : jaune. C : rouge. Mets pause, et choisis ! |
| 01b-reponse | On compte 1 à 8, puis 9 vert, 10 jaune. | Réponse B ! Je compte : huit drapeaux, puis neuf, vert. Dix, jaune ! |
| 02-commentaire | Une suite : chat, chien, chat, chien… « 11e ? ». | À toi : chat, chien, chat, chien. Quel est le onzième animal ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 28 — `cp_algo_defi` — « Défi d'instructions »

### Paysage — « Le défi du robot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tapis quadrillé : le robot, tourné vers le haut ; un drapeau d'arrivée ; une flaque à éviter. Titre « Défi ! ». | Salut ! Défi du robot : aller au drapeau sans marcher dans la flaque ! |
| 01-chemin | La flaque est juste au-dessus du robot. Le drapeau : 2 cases à droite, puis 3 cases en haut. | Si le robot monte tout de suite, il tombe dans la flaque. Il faut d'abord aller à droite. |
| 02-code | Le code s'écrit : « → → ↑ ↑ ↑ » ; le robot le suit et contourne la flaque. | Mon code : deux cases vers la droite, puis trois vers le haut. Il évite la flaque ! |
| 03-compter | Les 5 flèches comptées 1 à 5. | Cinq flèches : pas trop longues, mon code est simple. |
| 04-question | Un chien et sa balle : la balle est 1 case à droite et 2 cases en haut. Choix A « → ↑ ↑ », B « ↑ → → », C « → → ↑ ». | Question ! Quel code mène le chien à sa balle ? A : droite, haut, haut. B : haut, droite, droite. C : droite, droite, haut. Mets pause, et choisis ! |
| 04b-reponse | Le chien suit « → ↑ ↑ » et attrape la balle. | Réponse A ! Une case vers la droite, deux vers le haut. La balle ! |
| 05-question | Le code « → → → ↑ » est écrit, mais le robot arrive à côté du drapeau. Le drapeau est 3 cases à droite et 2 en haut. Choix A il manque « → », B il manque « ↑ », C le code est bon. | Question ! Le robot suit droite, droite, droite, haut. Il s'arrête juste sous le drapeau. Que manque-t-il ? A : une flèche droite. B : une flèche haut. C : rien, le code est bon. Mets pause, et choisis ! |
| 05b-reponse | Une flèche « ↑ » s'ajoute au bout ; le robot monte d'une case et touche le drapeau. | Réponse B ! Il lui manque une case vers le haut. J'ajoute une flèche haut : gagné ! |
| 06-appris | « Ce que tu as appris » ; « 1. je regarde les obstacles » ; « 2. j'écris le code dans l'ordre » ; « 3. je vérifie en suivant le code ». | Je regarde d'abord les obstacles. J'écris le code dans l'ordre. Puis je le suis du doigt pour vérifier. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le code secret »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un coffre fermé sur un quadrillage, une clé dans une case. Le code « ↑ → → ↑ » écrit sur un papier. Trois cases A, B, C ; la bonne est C. | Salut ! Un code secret pour trouver la clé : haut, droite, droite, haut. |
| 01-question | Le chemin n'est pas dessiné. Choix A, B, C. | Question ! Où mène le code secret ? A, B, ou C ? Mets pause, et choisis ! |
| 01b-reponse | Un pion suit le code case par case et s'arrête en C : la clé ! | Réponse C ! Haut, droite, droite, haut. La clé est en C. Le coffre s'ouvre ! |
| 02-commentaire | Le code « → → ↓ » et un quadrillage. « ? ». | À toi : avec le code droite, droite, bas, combien de cases le pion avance-t-il ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
