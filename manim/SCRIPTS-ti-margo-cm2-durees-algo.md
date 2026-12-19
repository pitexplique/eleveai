# Ti Margo : fin du CM2, lot 12, durées et algorithmique (12 micros), paysage + short, 19/12/2026

Plan : `manim/REPRISE-ti-margo-cm2-fin.md` (lot 12, n° 107 à 118). Micros, dans l'ordre du plan : `duree_lire`, `duree_positionner_aiguilles`,
`duree_convertir`, `duree_calculer`, `duree_probleme`, `duree_defi`, `algo_instruction`, `algo_logique`, `algo_deplacement`, `algo_programme`,
`algo_repetition`, `algo_defi`.
Périmètre et pièges : banques du coach `durees.bank.ts`, `vf-duree.ts`, `algorithmique.bank.ts`, `algorithmique-outils.ts` (CM2). Durées : lire et
placer les aiguilles, heures de l'après-midi (14 h 45), conversions (60 s, 60 min, 24 h, 100 ans ; 0,5 h = 30 min), durées par l'heure ronde,
passage de minuit. Algorithmique : instructions dans l'ordre, suites logiques (motif, règle « + 4 »), codes de flèches, « si … alors … sinon »,
boucle « répète », trouver l'erreur. ⛔ Pas de degrés dans les programmes : « quart de tour », « demi-tour ».

## À trancher (le choix le plus simple est déjà pris)
1. **Six femmes et six hommes** : respecté (sage-femme, pianiste, présentatrice de télévision, gardienne de phare, directrice de cinéma, chorégraphe ;
   animateur radio, pilote de course, acteur, professeur de sport, pilote de robot sur Mars, moniteur de roller).
2. **La Réunion** : un seul film, le short 111 (le Grand Raid, départ jeudi 22 h, arrivée vendredi 18 h). Sur les 64 films des lots 10-12 :
   2 films réunionnais (≈ 3 %).
3. **Durées et algorithmique dans un même lot** : gardé comme au plan (deux petites notions) ; séparables en deux séries si Frédéric le préfère.
4. **« 1,5 h » et « 2,5 h »** (109) : gardés, la banque CM2 les emploie ; la voix dit « un virgule cinq heure ».
5. **« 22 h 75 »** (111, mauvais choix) : écrit tel quel, c'est l'erreur des élèves (« soixante-quinze minutes, ça n'existe pas »).

## Règles suivies (les mêmes qu'aux lots 1 à 11)
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, et la question vient de son travail. Métiers aux noms COURANTS, aucun n'a déjà
  son épisode dans les autres `manim/SCRIPTS-ti-margo-*.md` (grep du 19/12). Aucun lieu nommé dans les paysages.
- Shorts : sport (football, vélo, tennis, trail, rugby, slalom, natation, athlétisme, skate, casier du vestiaire), nature (tortue géante, fourmi).
- Les points ne s'appellent jamais A, B ni C dans les questions : ces lettres sont celles des réponses.
- Compte à rebours de 8 s, barre visible. 36 questions : 12 A, 12 B, 12 C ; dans un épisode, jamais deux fois la même lettre ; les choix chiffrés
  jamais rangés dans l'ordre ; chaque mauvais choix est une vraie erreur d'élève (aiguilles inversées, minutes comptées sur cent, minuit oublié,
  instructions dans le désordre, addition au lieu de multiplication…).
- Ceinture blanche. Chaque nombre dit est écrit à l'écran au moment où il est dit ; jamais le résultat avant la réponse.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Horloges JUSTES : la petite aiguille avance avec les minutes (à 3 h 45, aux trois quarts entre 3 et 4) ; frises du temps à l'échelle.
- Leçons des lots passés : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; tableau du résumé rempli dès la première phrase.

État : voix écrites le 19/12/2026 ; « go » de Frédéric le 19/12, sans retouche ; JSON faits. ⛔ WAV et instants PAS faits (15 WAV d'essai d'algo-defi seulement, à refaire) : mère n° 14.

Séries prévues : `margo-ad-cm2` (shorts) et `margo-ad-cm2-paysage`. YouTube : une paire par jour, du 25/03/2029 au 05/04/2029 (RÉSERVÉ le 19/12, après le go).
Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 107 à 118.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 107 | `duree_lire` | lire-heure | Le studio de l'animateur radio | L'horloge du stade | B, C · A | 25/03/2029 |
| 108 | `duree_positionner_aiguilles` | placer-aiguilles | Les naissances de la sage-femme | Le départ de la course de vélo | A, B · C | 26/03/2029 |
| 109 | `duree_convertir` | convertir-durees | Les tours du pilote de course | La tortue géante | C, A · B | 27/03/2029 |
| 110 | `duree_calculer` | calculer-duree | Le concert de la pianiste | Le match de tennis | B, A · C | 28/03/2029 |
| 111 | `duree_probleme` | probleme-durees | Le spectacle de l'acteur | Le Grand Raid | C, B · A | 29/03/2029 |
| 112 | `duree_defi` | durees-defi | Le direct de la présentatrice | Le match de rugby | A, C · B | 30/03/2029 |
| 113 | `algo_instruction` | instructions | L'échauffement du professeur de sport | Le cadenas du vestiaire | C, A · B | 31/03/2029 |
| 114 | `algo_logique` | suite-logique | Les éclats de la gardienne de phare | Les piquets du slalom | B, C · A | 01/04/2029 |
| 115 | `algo_deplacement` | coder-deplacement | Le robot du pilote sur Mars | La fourmi | A, C · B | 02/04/2029 |
| 116 | `algo_programme` | programme | La machine de la directrice de cinéma | Le panneau de la piscine | C, B · A | 03/04/2029 |
| 117 | `algo_repetition` | repetition | Le parcours du moniteur de roller | Les tours de piste | B, A · C | 04/04/2029 |
| 118 | `algo_defi` | algo-defi | La danse de la chorégraphe | Le skate | A, B · C | 05/04/2029 |

---

## 107 — `duree_lire` — « Lire une heure ou une durée »

### Paysage (≈ 1 min 50) — « Le studio de l'animateur radio »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un studio de radio, micro et casque ; Kylian, sourire aux lèvres, sous une grande horloge à aiguilles. | Salut ! Kylian est animateur à la radio. Il doit toujours savoir l'heure exacte, pour annoncer les informations pile à l'heure ! |
| 01-aiguilles | L'horloge en grand ; « petite aiguille : les heures » ; « grande aiguille : les minutes » ; la grande fait un tour : « 1 tour = 60 min ». | Sur l'horloge, la petite aiguille montre les heures, et la grande les minutes. Quand la grande fait un tour complet, une heure passe : soixante minutes. |
| 02-lire | Petite aiguille entre 2 et 3, grande sur le 9 ; « 9 × 5 = 45 » ; « 2 h 45 » ; « l'après-midi : 14 h 45 ». | Ici, la petite aiguille est entre le deux et le trois : il est deux heures passées. La grande est sur le neuf : neuf fois cinq, quarante-cinq minutes. Deux heures quarante-cinq. L'après-midi, on dit quatorze heures quarante-cinq. |
| 03-duree | Une frise : « 14 h 00 → 15 h 30 » ; « durée : 1 h 30 ». | Une heure dit quand ça arrive. Une durée dit combien de temps ça dure. Son émission va de quatorze heures à quinze heures trente : elle dure une heure trente. |
| 04-question | Fin d'après-midi ; petite aiguille juste après le 5, grande sur le 4. Choix A « 17 h 04 », B « 17 h 20 », C « 4 h 25 ». | Question ! C'est la fin de l'après-midi. La petite aiguille est juste après le cinq, la grande est sur le quatre. Quelle heure est-il ? A : dix-sept heures quatre. B : dix-sept heures vingt. C : quatre heures vingt-cinq. Mets pause, et choisis ! |
| 04b-reponse | « 4 × 5 = 20 » ; « 5 h 20 → 17 h 20 » ; sous A : « le 4 n'est pas 4 minutes » ; sous C : « aiguilles inversées » ; le choix B s'éclaire. | Réponse B ! La grande aiguille sur le quatre : quatre fois cinq, vingt minutes. La petite après le cinq : cinq heures, donc dix-sept heures l'après-midi. A lit le quatre comme quatre minutes, et C inverse les aiguilles ! |
| 05-question | Le bulletin météo : « 7 h 55 → 8 h 05 ». Choix A « 50 min », B « 1 h 50 », C « 10 min ». | Question ! Le bulletin météo commence à sept heures cinquante-cinq, et finit à huit heures cinq. Combien de temps dure-t-il ? A : cinquante minutes. B : une heure cinquante. C : dix minutes. Mets pause, et choisis ! |
| 05b-reponse | Une frise : « 7 h 55 → 8 h 00 : 5 min » ; « 8 h 00 → 8 h 05 : 5 min » ; « 10 min » ; le choix C s'éclaire. | Réponse C ! De sept heures cinquante-cinq à huit heures : cinq minutes. Puis encore cinq minutes jusqu'à huit heures cinq : dix minutes en tout. A et B ont soustrait les nombres sans regarder l'horloge ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « petite aiguille : les heures » ; « grande aiguille : les minutes, de 5 en 5 » ; « durée : du début à la fin ». | La petite aiguille donne l'heure, la grande les minutes, de cinq en cinq. Et une durée, c'est le temps entre le début et la fin ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'horloge du stade »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade ; une grande horloge au-dessus des tribunes ; Ti Margo, maillot et crampons. | Salut ! Le match commence à l'heure de la grande horloge du stade. Regarde-la ! |
| 01-question | L'après-midi ; petite aiguille entre le 4 et le 5, grande sur le 6. Choix A « 16 h 30 », B « 6 h 20 », C « 4 h 06 ». | Question ! C'est l'après-midi. La petite aiguille est entre le quatre et le cinq, la grande sur le six. Quelle heure est-il ? A : seize heures trente. B : six heures vingt. C : quatre heures six. Mets pause, et choisis ! |
| 01b-reponse | « 6 × 5 = 30 » ; « 4 h 30 → 16 h 30 » ; le choix A s'éclaire ; l'arbitre siffle. | Réponse A ! La grande aiguille sur le six : trente minutes. Quatre heures trente l'après-midi, c'est seize heures trente. Coup d'envoi ! |
| 02-commentaire | « début : 16 h 30 » ; « durée : 1 h 30 » ; « fin : ? ». | À toi : le match dure une heure trente. À quelle heure finit-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 108 — `duree_positionner_aiguilles` — « Placer les aiguilles pour une heure donnée »

### Paysage (≈ 1 min 45) — « Les naissances de la sage-femme »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une maternité calme ; Jeanne, blouse rose, tient un nouveau-né dans une couverture ; une horloge au mur. | Salut ! Jeanne est sage-femme : elle aide les bébés à naître. À chaque naissance, elle note l'heure exacte ! |
| 01-grande | « 7 h 20 » ; la grande aiguille va sur le 4 ; « 20 ÷ 5 = 4 ». | Ce bébé est né à sept heures vingt. D'abord, la grande aiguille : vingt minutes, c'est vingt divisé par cinq, donc sur le quatre. |
| 02-petite | La petite aiguille se pose un peu après le 7 ; « pas pile sur le 7 ! ». | Puis la petite aiguille : un peu après le sept, car l'heure a déjà avancé de vingt minutes. Elle n'est pas pile sur le sept ! |
| 03-soir | « 19 h 20 » ; les aiguilles restent au même endroit ; « l'horloge fait 12 heures ». | Et à dix-neuf heures vingt ? Les aiguilles sont placées pareil : le cadran ne fait que douze heures. |
| 04-question | « 3 h 45 » ; un cadran vide. Choix A « sur le 9 », B « sur le 3 », C « sur le 4 ». | Question ! Un bébé naît à trois heures quarante-cinq. Où Jeanne place-t-elle la grande aiguille ? A : sur le neuf. B : sur le trois. C : sur le quatre. Mets pause, et choisis ! |
| 04b-reponse | « 45 ÷ 5 = 9 » ; la grande aiguille se pose sur le 9 ; le choix A s'éclaire. | Réponse A ! Quarante-cinq minutes, c'est quarante-cinq divisé par cinq : le neuf. B met la grande aiguille sur l'heure, et C confond quarante-cinq avec le quatre ! |
| 05-question | Toujours « 3 h 45 ». Choix A « pile sur le 3 », B « presque sur le 4 », C « pile sur le 4 ». | Question ! Et la petite aiguille, à trois heures quarante-cinq ? A : pile sur le trois. B : presque sur le quatre. C : pile sur le quatre. Mets pause, et choisis ! |
| 05b-reponse | La petite aiguille avance aux trois quarts entre le 3 et le 4 ; « presque 4 h » ; le choix B s'éclaire. | Réponse B ! Il est presque quatre heures : la petite aiguille a fait les trois quarts du chemin entre le trois et le quatre. Pile sur le quatre, il serait quatre heures ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. la grande : minutes ÷ 5 » ; « 2. la petite : entre deux nombres ». | Je place d'abord la grande aiguille : les minutes divisées par cinq. Puis la petite, entre deux nombres, selon les minutes déjà passées ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le départ de la course de vélo »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une ligne de départ, des cyclistes ; Ti Margo, casque et maillot, sur son vélo ; « départ : 13 h 45 ». | Salut ! Le départ de ma course de vélo est à treize heures quarante-cinq ! |
| 01-question | Trois cadrans. Choix A « grande sur le 1, petite sur le 9 », B « grande sur le 9, petite pile sur le 1 », C « grande sur le 9, petite presque sur le 2 ». | Question ! Comment placer les aiguilles pour treize heures quarante-cinq ? A : la grande sur le un, la petite sur le neuf. B : la grande sur le neuf, la petite pile sur le un. C : la grande sur le neuf, la petite presque sur le deux. Mets pause, et choisis ! |
| 01b-reponse | « 13 h = 1 h de l'après-midi » ; « 45 ÷ 5 = 9 » ; le choix C s'éclaire ; le départ est donné. | Réponse C ! Treize heures, c'est une heure de l'après-midi. Quarante-cinq minutes : la grande sur le neuf, et la petite presque sur le deux. Top départ ! |
| 02-commentaire | Un cadran vide ; « midi pile : ? ». | À toi : où sont les deux aiguilles à midi pile ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 109 — `duree_convertir` — « Convertir des durées »

### Paysage (≈ 1 min 50) — « Les tours du pilote de course »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un circuit ; une voiture de course dans les stands ; Romain, combinaison et casque sous le bras, regarde un chronomètre. | Salut ! Romain est pilote de course. Chaque tour de circuit est chronométré, en minutes et en secondes ! |
| 01-reperes | « 1 min = 60 s » ; « 1 h = 60 min » ; « 1 jour = 24 h » ; « 1 siècle = 100 ans ». | Mes repères : une minute, c'est soixante secondes. Une heure, soixante minutes. Un jour, vingt-quatre heures. Et un siècle, cent ans. |
| 02-convertir | « 1 min 20 s » ; « 60 s + 20 s = 80 s ». | Son premier tour : une minute vingt secondes. Une minute, c'est soixante secondes ; plus vingt : quatre-vingts secondes. |
| 03-demi | « 1,5 h = 1 h + une demi-heure » ; « = 1 h 30 min ». | Attention ! La course dure un virgule cinq heure. Le virgule cinq, c'est une demi-heure : trente minutes, pas cinquante ! |
| 04-question | Le chronomètre : « 2 min 15 s ». Choix A « 215 s », B « 75 s », C « 135 s ». | Question ! Un tour dure deux minutes quinze secondes. Combien de secondes en tout ? A : deux cent quinze secondes. B : soixante-quinze secondes. C : cent trente-cinq secondes. Mets pause, et choisis ! |
| 04b-reponse | « 2 × 60 = 120 » ; « 120 + 15 = 135 » ; sous A : « 2 et 15 collés » ; sous B : « 1 seule minute » ; le choix C s'éclaire. | Réponse C ! Deux minutes, c'est deux fois soixante, cent vingt secondes. Plus quinze : cent trente-cinq. A colle les nombres, et B ne compte qu'une minute ! |
| 05-question | Une course d'endurance : « 2,5 h ». Choix A « 2 h 30 min », B « 2 h 50 min », C « 2 h 05 min ». | Question ! Une course d'endurance dure deux virgule cinq heures. Combien de temps est-ce ? A : deux heures trente minutes. B : deux heures cinquante minutes. C : deux heures cinq minutes. Mets pause, et choisis ! |
| 05b-reponse | « 0,5 h = une demi-heure = 30 min » ; une horloge : la grande aiguille fait un demi-tour ; le choix A s'éclaire. | Réponse A ! Zéro virgule cinq heure, c'est une demi-heure : trente minutes. B et C lisent le cinq comme des minutes, mais une heure compte soixante minutes, pas cent ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 60 s, 60 min, 24 h, 100 ans » ; « une demi-heure = 30 min ». | Pour convertir, j'utilise mes repères : soixante secondes, soixante minutes, vingt-quatre heures, cent ans. Et une demi-heure, c'est trente minutes ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La tortue géante »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une île ; une tortue géante avance lentement ; Ti Margo marche à côté ; « 150 ans ». | Salut ! Les tortues géantes vivent très longtemps : celle-ci a cent cinquante ans ! |
| 01-question | « 150 ans = ? ». Choix A « 15 siècles », B « 1 siècle et 50 ans », C « 1 siècle et 5 ans ». | Question ! Cent cinquante ans, combien de siècles est-ce ? A : quinze siècles. B : un siècle et cinquante ans. C : un siècle et cinq ans. Mets pause, et choisis ! |
| 01b-reponse | « 1 siècle = 100 ans » ; « 150 = 100 + 50 » ; le choix B s'éclaire. | Réponse B ! Un siècle, c'est cent ans. Cent cinquante ans, c'est un siècle et cinquante ans : un siècle et demi. Quelle grand-mère ! |
| 02-commentaire | Un calendrier d'une semaine ; « 7 jours » ; « ? heures ». | À toi : combien d'heures y a-t-il dans une semaine ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 110 — `duree_calculer` — « Calculer une durée »

### Paysage (≈ 1 min 50) — « Le concert de la pianiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de concert ; Lou, robe noire, au piano à queue ; le programme affiché : « début : 20 h 45 ». | Salut ! Lou est pianiste. Ce soir, elle donne un concert. Il commence à vingt heures quarante-cinq. |
| 01-heure-ronde | Une frise : « 20 h 45 → 21 h 00 : 15 min ». | Pour calculer une durée, je passe par l'heure ronde. De vingt heures quarante-cinq à vingt-et-une heures : quinze minutes. |
| 02-suite | La frise continue : « 21 h 00 → 22 h 10 : 1 h 10 min ». | Le concert finit à vingt-deux heures dix. De vingt-et-une heures à vingt-deux heures dix : une heure dix minutes. |
| 03-total | « 15 min + 1 h 10 min = 1 h 25 min ». | J'ajoute : quinze minutes, plus une heure dix minutes. Le concert dure une heure vingt-cinq minutes. |
| 04-question | La répétition : « 14 h 40 → 16 h 15 ». Choix A « 2 h 25 min », B « 1 h 35 min », C « 1 h 75 min ». | Question ! L'après-midi, Lou répète de quatorze heures quarante à seize heures quinze. Combien de temps répète-t-elle ? A : deux heures vingt-cinq minutes. B : une heure trente-cinq minutes. C : une heure soixante-quinze minutes. Mets pause, et choisis ! |
| 04b-reponse | Une frise : « 14 h 40 → 15 h 00 : 20 min » ; « 15 h 00 → 16 h 15 : 1 h 15 min » ; « 1 h 35 min » ; le choix B s'éclaire. | Réponse B ! De quatorze heures quarante à quinze heures : vingt minutes. Puis une heure quinze jusqu'à seize heures quinze. Vingt minutes plus une heure quinze : une heure trente-cinq. A a soustrait les minutes à l'envers, et C oublie qu'une heure n'a que soixante minutes ! |
| 05-question | Un morceau : « début : 21 h 50 » ; « durée : 18 min ». Choix A « 22 h 08 », B « 21 h 68 », C « 22 h 18 ». | Question ! Un morceau commence à vingt-et-une heures cinquante, et dure dix-huit minutes. À quelle heure finit-il ? A : vingt-deux heures huit. B : vingt-et-une heures soixante-huit. C : vingt-deux heures dix-huit. Mets pause, et choisis ! |
| 05b-reponse | « 21 h 50 + 10 min = 22 h 00 » ; « + 8 min = 22 h 08 » ; le choix A s'éclaire. | Réponse A ! Dix minutes pour arriver à vingt-deux heures, puis encore huit : vingt-deux heures huit. B oublie qu'après cinquante-neuf minutes, on passe à l'heure suivante, et C ajoute dix minutes de trop ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je passe par l'heure ronde » ; « j'ajoute les morceaux » ; « 1 h = 60 min ». | Pour calculer une durée, je passe par l'heure ronde, et j'ajoute les morceaux. Une heure, c'est soixante minutes, jamais cent ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le match de tennis »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un court de tennis ; Ti Margo, raquette et bandeau ; un tableau « début : 14 h 50 ». | Salut ! Mon match de tennis a commencé à quatorze heures cinquante. Quel match ! |
| 01-question | Le tableau : « fin : 17 h 05 ». Choix A « 2 h 55 min », B « 3 h 15 min », C « 2 h 15 min ». | Question ! Le match finit à dix-sept heures cinq. Combien de temps a-t-il duré ? A : deux heures cinquante-cinq minutes. B : trois heures quinze minutes. C : deux heures quinze minutes. Mets pause, et choisis ! |
| 01b-reponse | « 14 h 50 → 15 h 00 : 10 min » ; « 15 h 00 → 17 h 05 : 2 h 05 min » ; « 2 h 15 min » ; le choix C s'éclaire. | Réponse C ! Dix minutes jusqu'à quinze heures, puis deux heures cinq : deux heures quinze minutes. Jeu, set et match ! |
| 02-commentaire | « début : 9 h 40 » ; « durée : 1 h 30 » ; « fin : ? ». | À toi : un match commence à neuf heures quarante, et dure une heure trente. À quelle heure finit-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 111 — `duree_probleme` — « Résoudre un problème de durées »

### Paysage (≈ 1 min 50) — « Le spectacle de l'acteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Les coulisses d'un théâtre ; Gabriel se maquille devant un miroir entouré d'ampoules. | Salut ! Gabriel est acteur. Ce soir, il joue au théâtre, et il doit tout prévoir, à la minute près ! |
| 01-donnees | « début : 20 h 30 » ; « 1re partie : 50 min » ; « entracte : 15 min » ; « 2e partie : 40 min ». | Le spectacle commence à vingt heures trente. Première partie : cinquante minutes. Entracte : quinze minutes. Deuxième partie : quarante minutes. |
| 02-total | « 50 + 15 + 40 = 105 min » ; « 105 min = 1 h 45 min ». | J'ajoute les durées : cinquante, plus quinze, plus quarante, cent cinq minutes. Soit une heure quarante-cinq. |
| 03-fin | « 20 h 30 + 1 h 45 = 22 h 15 ». | Vingt heures trente, plus une heure quarante-cinq : le spectacle finit à vingt-deux heures quinze. |
| 04-question | « arriver 1 h 30 avant 20 h 30 ». Choix A « 18 h 30 », B « 19 h 30 », C « 19 h 00 ». | Question ! Gabriel doit arriver une heure trente avant le début, pour se maquiller. À quelle heure arrive-t-il ? A : dix-huit heures trente. B : dix-neuf heures trente. C : dix-neuf heures. Mets pause, et choisis ! |
| 04b-reponse | « 20 h 30 − 1 h = 19 h 30 » ; « 19 h 30 − 30 min = 19 h 00 » ; le choix C s'éclaire. | Réponse C ! Vingt heures trente, moins une heure : dix-neuf heures trente. Moins trente minutes : dix-neuf heures. B n'enlève que l'heure, et A enlève une heure de trop ! |
| 05-question | « départ du théâtre : 22 h 40 » ; « trajet : 35 min ». Choix A « 22 h 15 », B « 23 h 15 », C « 22 h 75 ». | Question ! Gabriel quitte le théâtre à vingt-deux heures quarante, et met trente-cinq minutes pour rentrer. À quelle heure arrive-t-il chez lui ? A : vingt-deux heures quinze. B : vingt-trois heures quinze. C : vingt-deux heures soixante-quinze. Mets pause, et choisis ! |
| 05b-reponse | « 22 h 40 + 20 min = 23 h 00 » ; « + 15 min = 23 h 15 » ; sous C : « 75 min, ça n'existe pas » ; le choix B s'éclaire. | Réponse B ! Vingt minutes jusqu'à vingt-trois heures, puis encore quinze : vingt-trois heures quinze. A oublie de changer d'heure. Et C : soixante-quinze minutes, ça n'existe pas, c'est une heure quinze ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je note les heures et les durées » ; « j'ajoute les durées » ; « je passe par l'heure ronde ». | Pour un problème de durées, je note les heures et les durées, j'ajoute les durées, puis je passe par l'heure ronde ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le Grand Raid »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sentier de montagne la nuit, une file de lampes frontales ; Ti Margo, dossard ; « Grand Raid, La Réunion ». | Salut ! Je cours le Grand Raid, à La Réunion : on traverse l'île à pied, à travers les montagnes ! |
| 01-question | « départ : jeudi 22 h » ; « arrivée : vendredi 18 h ». Choix A « 20 h », B « 4 h », C « 44 h ». | Question ! Je pars jeudi à vingt-deux heures, et j'arrive vendredi à dix-huit heures. Combien de temps ai-je couru ? A : vingt heures. B : quatre heures. C : quarante-quatre heures. Mets pause, et choisis ! |
| 01b-reponse | Une frise : « 22 h → minuit : 2 h » ; « minuit → 18 h : 18 h » ; « 2 + 18 = 20 » ; le choix A s'éclaire ; l'arrivée. | Réponse A ! Jusqu'à minuit, deux heures. Puis dix-huit heures jusqu'à l'arrivée : vingt heures en tout. B a soustrait sans voir qu'on passait la nuit ! |
| 02-commentaire | « 20 h = ? min ». | À toi : vingt heures de course, c'est combien de minutes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 112 — `duree_defi` — « Résoudre un défi de durées »

### Paysage (≈ 1 min 50) — « Le direct de la présentatrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un plateau de télévision, caméras et projecteurs ; Sonia, oreillette et fiches à la main, vérifie son planning. | Salut ! Sonia est présentatrice de télévision. Ce soir, elle présente une grande émission en direct : elle prépare son planning à l'envers, en partant de la fin ! |
| 01-methode | « Défi : 1. je note ce que je sais » ; « 2. je fais une frise » ; « 3. je calcule, puis je vérifie ». | Dans un défi de durées, je note ce que je sais, je dessine une frise du temps, puis je calcule et je vérifie. |
| 02-frise | Une frise : « répétition : 45 min » ; « 1re émission : 2 h 30 » ; « grande soirée : 23 h 00 ». | La grande soirée commence à vingt-trois heures. Avant, une première émission dure deux heures trente. Et avant encore, la répétition : quarante-cinq minutes. |
| 03-a-rebours | « 23 h 00 − 2 h 30 = 20 h 30 » ; « 20 h 30 − 45 min = 19 h 45 ». | Je remonte le temps : vingt-trois heures moins deux heures trente, vingt heures trente. Moins quarante-cinq minutes : la répétition commence à dix-neuf heures quarante-cinq. |
| 04-question | Un autre soir : « début : 23 h 15 » ; « durée : 3 h 50 ». Choix A « 3 h 05 du matin », B « 27 h 05 », C « 2 h 05 du matin ». | Question ! Un autre soir, l'émission commence à vingt-trois heures quinze, et dure trois heures cinquante. À quelle heure finit-il ? A : trois heures cinq du matin. B : vingt-sept heures cinq. C : deux heures cinq du matin. Mets pause, et choisis ! |
| 04b-reponse | Une frise : « 23 h 15 → minuit : 45 min » ; « reste : 3 h 05 » ; « 3 h 05 du matin » ; le choix A s'éclaire. | Réponse A ! Quarante-cinq minutes jusqu'à minuit. Il reste trois heures cinq : l'émission finit à trois heures cinq du matin. B oublie qu'après minuit, on repart de zéro, et C oublie l'heure cachée dans soixante-cinq minutes ! |
| 05-question | « tournage : 16 h 30 » ; avant : « décor : 1 h 15 » et « maquillage : 50 min ». Choix A « 15 h 15 », B « 18 h 35 », C « 14 h 25 ». | Question ! Le tournage commence à seize heures trente. Avant, il faut une heure quinze pour le décor, et cinquante minutes pour le maquillage. À quelle heure l'équipe doit-elle commencer ? A : quinze heures quinze. B : dix-huit heures trente-cinq. C : quatorze heures vingt-cinq. Mets pause, et choisis ! |
| 05b-reponse | « 1 h 15 + 50 min = 2 h 05 » ; « 16 h 30 − 2 h = 14 h 30 » ; « − 5 min = 14 h 25 » ; le choix C s'éclaire. | Réponse C ! Une heure quinze plus cinquante minutes : deux heures cinq. Seize heures trente moins deux heures : quatorze heures trente. Moins cinq minutes : quatorze heures vingt-cinq. A oublie le maquillage, et B ajoute au lieu de remonter le temps ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je fais une frise » ; « pour un début : je remonte le temps » ; « attention à minuit ! ». | Dans un défi de durées, je fais une frise. Pour trouver un début, je remonte le temps. Et je fais attention à minuit ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le match de rugby »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade de rugby ; Ti Margo, ballon ovale sous le bras ; « coup d'envoi : 15 h 00 ». | Salut ! Coup d'envoi du match de rugby à quinze heures ! |
| 01-question | « 2 mi-temps de 40 min » ; « pause : 15 min ». Choix A « 16 h 20 », B « 16 h 35 », C « 15 h 55 ». | Question ! Deux mi-temps de quarante minutes, et une pause de quinze minutes. À quelle heure finit le match ? A : seize heures vingt. B : seize heures trente-cinq. C : quinze heures cinquante-cinq. Mets pause, et choisis ! |
| 01b-reponse | « 40 + 15 + 40 = 95 min = 1 h 35 » ; « 15 h + 1 h 35 = 16 h 35 » ; le choix B s'éclaire. | Réponse B ! Quarante, plus quinze, plus quarante : quatre-vingt-quinze minutes, soit une heure trente-cinq. Fin du match à seize heures trente-cinq. A oublie la pause, et C une mi-temps ! |
| 02-commentaire | « minutes de jeu : ? ». | À toi : combien de minutes de jeu, sans compter la pause ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 113 — `algo_instruction` — « Suivre une suite d'instructions »

### Paysage (≈ 1 min 45) — « L'échauffement du professeur de sport »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase ; Liam, sifflet et survêtement, affiche au tableau une liste d'instructions numérotées. | Salut ! Liam est professeur de sport. Pour l'échauffement, il écrit des instructions, et chaque élève les suit dans l'ordre ! |
| 01-instructions | « 1. Cours jusqu'au plot rouge. » ; « 2. Fais 5 sauts. » ; « 3. Reviens en marchant. » | Une instruction, c'est un ordre clair. Je les suis une par une, dans l'ordre, sans en sauter. |
| 02-ordre | Les lignes 1 et 3 s'échangent ; un élève, perdu, revient avant d'être parti. | Si je change l'ordre, je ne fais plus la même chose : revenir avant d'être parti, c'est impossible ! |
| 03-nombres | « Pars de 4. Ajoute 6. Multiplie par 2. » ; « 4 + 6 = 10 » ; « 10 × 2 = 20 ». | Liam joue aussi avec les nombres. Pars de quatre. Ajoute six : dix. Multiplie par deux : vingt. |
| 04-question | « Pars de 5. Multiplie par 3. Enlève 4. » Choix A « 27 », B « 3 », C « 11 ». | Question ! Pars de cinq. Multiplie par trois. Enlève quatre. Quel nombre trouves-tu ? A : vingt-sept. B : trois. C : onze. Mets pause, et choisis ! |
| 04b-reponse | « 5 × 3 = 15 » ; « 15 − 4 = 11 » ; le choix C s'éclaire. | Réponse C ! Cinq fois trois, quinze. Moins quatre, onze. B a fait les instructions dans le désordre, et A a ajouté au lieu d'enlever ! |
| 05-question | Un quadrillage ; Ti Margo regarde vers le haut ; « Avance de 2. Tourne à droite. Avance de 1. » ; trois cases marquées E, F, G. Choix A « en E », B « en F », C « en G ». | Question ! Je regarde vers le haut. J'avance de deux carreaux, je tourne à droite, et j'avance d'un carreau. Où suis-je ? A : en E. B : en F. C : en G. Mets pause, et choisis ! |
| 05b-reponse | Ti Margo monte de 2, fait un quart de tour à droite, avance de 1 : elle arrive en E ; le choix A s'éclaire. | Réponse A ! Deux carreaux vers le haut, un quart de tour à droite, puis un carreau : j'arrive en E. F, c'est en tournant à gauche. Et G, en faisant les déplacements dans le désordre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « une instruction : un ordre clair » ; « une par une, dans l'ordre » ; « l'ordre change → le résultat change ». | Une instruction est un ordre clair. Je les suis une par une, dans l'ordre : si l'ordre change, le résultat change ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le cadenas du vestiaire »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un vestiaire ; Ti Margo devant son casier, un cadenas à code. | Salut ! J'ai oublié le code de mon cadenas ! Heureusement, j'ai noté des instructions. |
| 01-question | « Pars de 9. Double. Enlève 5. » Choix A « 8 », B « 13 », C « 4 ». | Question ! Pars de neuf. Double. Enlève cinq. Quel est mon code ? A : huit. B : treize. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | « 9 × 2 = 18 » ; « 18 − 5 = 13 » ; le cadenas s'ouvre ; le choix B s'éclaire. | Réponse B ! Neuf, doublé, dix-huit. Moins cinq, treize. Ça s'ouvre ! A a fait les instructions dans le désordre, et C a oublié de doubler. |
| 02-commentaire | « ? ? ? » ; trois lignes d'instructions vides. | À toi : invente un code avec trois instructions, et donne la réponse ! Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 114 — `algo_logique` — « Compléter une suite logique »

### Paysage (≈ 1 min 45) — « Les éclats de la gardienne de phare »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La nuit, en haut d'un phare ; Eva, gardienne de phare, pull marin, vérifie la grande lampe qui tourne. | Salut ! Eva est gardienne de phare. Chaque phare a sa façon de clignoter : une suite logique, un motif qui se répète ! |
| 01-motif | « long, court, court, long, court, court… » ; le motif encadré : « long, court, court ». | Regarde : long, court, court, long, court, court. Le motif, c'est long, court, court. Il se répète toute la nuit. |
| 02-rang | Les éclats numérotés de 1 à 9 ; les longs en 1, 4, 7 ; « motif de 3 éclats ». | Le motif a trois éclats. Les longs tombent à l'éclat un, quatre, sept : je compte de trois en trois. |
| 03-nombres | « 5, 12, 19, 26, … » ; « + 7 » sur chaque flèche. | Une suite de nombres peut aussi avoir une règle : cinq, douze, dix-neuf, vingt-six. Chaque fois, j'ajoute sept. |
| 04-question | Le motif « long, court, court… » ; « éclat n° 10 : ? ». Choix A « court », B « long », C « pas d'éclat ». | Question ! Avec le motif long, court, court, comment est le dixième éclat ? A : court. B : long. C : pas d'éclat. Mets pause, et choisis ! |
| 04b-reponse | « 3 motifs = 9 éclats » ; « éclat n° 10 : le 1er du motif » ; le choix B s'éclaire. | Réponse B ! Trois motifs font neuf éclats. Le dixième recommence le motif : long ! A, c'est le neuvième éclat. |
| 05-question | « 3, 7, 11, 15, … ». Choix A « 18 », B « 20 », C « 19 ». | Question ! Quel nombre vient après : trois, sept, onze, quinze ? A : dix-huit. B : vingt. C : dix-neuf. Mets pause, et choisis ! |
| 05b-reponse | « + 4 » sur chaque flèche ; « 15 + 4 = 19 » ; le choix C s'éclaire. | Réponse C ! De trois à sept, j'ajoute quatre ; de sept à onze, encore quatre. Quinze plus quatre : dix-neuf. A et B se trompent de règle ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je trouve le motif ou la règle » ; « je la continue, sans la changer ». | Dans une suite logique, je cherche le motif ou la règle. Puis je la continue, pas à pas, sans changer de règle ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les piquets du slalom »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste de ski ; des piquets de slalom rouges et bleus ; Ti Margo, skis aux pieds. | Salut ! Sur la piste de slalom, les piquets suivent un motif : rouge, bleu, bleu, rouge, bleu, bleu ! |
| 01-question | « piquet n° 13 : ? ». Choix A « rouge », B « bleu », C « jaune ». | Question ! Quelle est la couleur du treizième piquet ? A : rouge. B : bleu. C : jaune. Mets pause, et choisis ! |
| 01b-reponse | « 4 motifs = 12 piquets » ; « n° 13 : rouge » ; le choix A s'éclaire ; Ti Margo file. | Réponse A ! Quatre motifs font douze piquets. Le treizième recommence le motif : rouge ! Et je file ! |
| 02-commentaire | « piquet n° 20 : ? ». | À toi : quelle est la couleur du vingtième piquet ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 115 — `algo_deplacement` — « Coder un déplacement sur quadrillage »

### Paysage (≈ 1 min 45) — « Le robot du pilote sur Mars »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de contrôle ; sur un grand écran, un robot roule sur le sol rouge de Mars ; Malo, casque-micro, tape un programme. | Salut ! Malo pilote un robot sur la planète Mars, depuis la Terre ! Il lui envoie un code de déplacement, flèche par flèche. |
| 01-fleches | Le sol de Mars quadrillé ; « → : 1 carreau à droite » ; « ↑ : 1 carreau en haut » ; « ← » ; « ↓ ». | Chaque flèche fait avancer le robot d'un carreau : à droite, en haut, à gauche, ou en bas. |
| 02-coder | Le robot va de sa base à un caillou : « → → → ↑ ↑ ». | Pour aller jusqu'à ce caillou, j'écris : flèche droite, trois fois, puis flèche haut, deux fois. |
| 03-obstacle | Un cratère sur le chemin ; un autre code le contourne : « ↑ ↑ → → → ». | Un cratère bloque le chemin ? J'écris un autre code, qui passe d'abord par le haut. Il y a souvent plusieurs bons codes ! |
| 04-question | Le rocher E : 4 carreaux à droite et 1 en bas de la base. Choix A « → → → → ↓ », B « → → → ↓ », C « ↓ ↓ ↓ ↓ → ». | Question ! Quel code mène le robot jusqu'au rocher E ? A : quatre flèches droite, puis une flèche bas. B : trois flèches droite, puis une flèche bas. C : quatre flèches bas, puis une flèche droite. Mets pause, et choisis ! |
| 04b-reponse | Le robot suit le code A, carreau par carreau, et touche le rocher ; le choix A s'éclaire. | Réponse A ! Quatre carreaux vers la droite, puis un vers le bas : le robot touche le rocher. B s'arrête un carreau trop tôt, et C inverse les directions ! |
| 05-question | Le code « ↑ ↑ → ↓ », depuis la base. Choix A « 2 en haut, 1 à droite », B « 3 en haut, 1 à droite », C « 1 en haut, 1 à droite ». | Question ! Le robot part de sa base et suit le code : haut, haut, droite, bas. Où arrive-t-il ? A : deux carreaux en haut, et un à droite. B : trois carreaux en haut, et un à droite. C : un carreau en haut, et un à droite. Mets pause, et choisis ! |
| 05b-reponse | Le robot monte de 2, va à droite de 1, redescend de 1 ; le choix C s'éclaire. | Réponse C ! Deux vers le haut, un vers la droite, puis un vers le bas : il redescend d'un carreau. Au final, un en haut et un à droite. A oublie la flèche bas, et B la compte vers le haut ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « une flèche = un carreau » ; « j'écris dans l'ordre » ; « je lis flèche par flèche ». | Pour coder un déplacement, j'écris une flèche par carreau, dans l'ordre. Et pour lire un code, je le suis flèche par flèche ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La fourmi »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sol de dalles carrées ; une fourmi porte une miette ; Ti Margo, à quatre pattes, la regarde. | Salut ! Cette fourmi rapporte une miette à sa fourmilière, de dalle en dalle ! |
| 01-question | La fourmilière : 2 dalles à gauche et 3 en haut. Choix A « ← ← ↓ ↓ ↓ », B « ← ← ↑ ↑ ↑ », C « → → ↑ ↑ ↑ ». | Question ! La fourmilière est deux dalles à gauche, et trois en haut. Quel code pour la fourmi ? A : deux fois gauche, trois fois bas. B : deux fois gauche, trois fois haut. C : deux fois droite, trois fois haut. Mets pause, et choisis ! |
| 01b-reponse | La fourmi suit le code B jusqu'à la fourmilière ; le choix B s'éclaire. | Réponse B ! Deux flèches gauche, puis trois flèches haut : la miette est à la maison ! |
| 02-commentaire | « ? » ; un autre chemin en pointillés. | À toi : écris un autre code qui marche aussi pour la fourmi. Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 116 — `algo_programme` — « Lire ou compléter un programme simple »

### Paysage (≈ 1 min 45) — « La machine de la directrice de cinéma »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le hall d'un cinéma, des affiches ; Mathilde règle la machine à billets. | Salut ! Mathilde dirige un cinéma. Elle programme la machine à billets : selon l'âge, le prix change ! |
| 01-programme | Des blocs : « si âge < 12 alors prix = 5 € » ; « sinon prix = 8 € ». | Voici son programme. Si la personne a moins de douze ans, alors le billet coûte cinq euros. Sinon, il coûte huit euros. |
| 02-tester | « Léo, 9 ans : 9 < 12 → 5 € » ; « son papa, 40 ans → 8 € ». | Je teste. Léo a neuf ans : neuf est plus petit que douze, donc cinq euros. Son papa a quarante ans : c'est le sinon, huit euros. |
| 03-chaque | Une file ; un bloc « pour chaque personne » entoure le programme. | Et la machine fait ça pour chaque personne de la file. |
| 04-question | « Inès, 12 ans ». Choix A « 5 € », B « 13 € », C « 8 € ». | Question ! Inès a douze ans pile. Combien paie-t-elle ? A : cinq euros. B : treize euros. C : huit euros. Mets pause, et choisis ! |
| 04b-reponse | « 12 < 12 ? non » ; la flèche part vers « sinon : 8 € » ; le choix C s'éclaire. | Réponse C ! Moins de douze ans ? Douze n'est pas plus petit que douze : c'est le sinon, huit euros. B additionne les deux prix, mais la machine n'en choisit qu'un ! |
| 05-question | Une famille : « 7 ans », « 10 ans », « adulte ». Choix A « 21 € », B « 18 € », C « 24 € ». | Question ! Une famille arrive : deux enfants de sept ans et de dix ans, et un adulte. Combien paie-t-elle en tout ? A : vingt-et-un euros. B : dix-huit euros. C : vingt-quatre euros. Mets pause, et choisis ! |
| 05b-reponse | « 5 + 5 + 8 = 18 » ; le choix B s'éclaire. | Réponse B ! Les deux enfants ont moins de douze ans : cinq euros chacun. L'adulte : huit euros. Cinq plus cinq plus huit, dix-huit euros. A compte un enfant comme un adulte, et C fait payer tout le monde comme un adulte ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « si la condition est vraie → alors » ; « sinon → l'autre action ». | Un programme avec si, alors, sinon, choisit : si la condition est vraie, il fait la première action ; sinon, il fait l'autre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le panneau de la piscine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piscine, un panneau à l'entrée ; Ti Margo se mesure contre une toise. | Salut ! À la piscine, un panneau décide où je peux nager ! |
| 01-question | Le panneau : « si taille < 1,40 m alors petit bain » ; « sinon grand bain » ; Ti Margo : « 1,35 m ». Choix A « le petit bain », B « le grand bain », C « les deux à la fois ». | Question ! Le panneau dit : si tu mesures moins de un mètre quarante, alors petit bain ; sinon, grand bain. Je mesure un mètre trente-cinq. Où vais-je ? A : le petit bain. B : le grand bain. C : les deux à la fois. Mets pause, et choisis ! |
| 01b-reponse | « 1,35 < 1,40 → vrai » ; Ti Margo saute dans le petit bain ; le choix A s'éclaire. | Réponse A ! Un mètre trente-cinq, c'est moins que un mètre quarante : la condition est vraie, petit bain ! Plouf ! |
| 02-commentaire | La toise ; « toi : ? ». | À toi : et toi, tu mesures combien ? Où irais-tu nager ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 117 — `algo_repetition` — « Utiliser une répétition simple »

### Paysage (≈ 1 min 45) — « Le parcours du moniteur de roller »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande place vide, des plots ; Lucas, casque et protections, montre un parcours à ses élèves. | Salut ! Lucas est moniteur de roller. Au lieu de répéter dix fois la même consigne, il utilise un mot magique : répète ! |
| 01-repete | Le bloc « répète 4 fois : avance de 5 m, quart de tour à droite » ; le parcours dessine un carré. | Répète quatre fois : avance de cinq mètres, quart de tour à droite. Quatre côtés, quatre quarts de tour : un carré ! |
| 02-compter | « 4 × 5 m = 20 m ». | Pour savoir combien je roule, je multiplie : quatre fois cinq mètres, vingt mètres. |
| 03-court | Deux programmes côte à côte : sans boucle, « 8 lignes » ; avec boucle, « 2 lignes ». | Sans le mot répète, il faudrait écrire huit lignes. Avec, deux suffisent ! |
| 04-question | « répète 6 fois : avance de 15 m ». Choix A « 21 m », B « 90 m », C « 75 m ». | Question ! Lucas écrit : répète six fois, avance de quinze mètres. Combien de mètres en tout ? A : vingt-et-un mètres. B : quatre-vingt-dix mètres. C : soixante-quinze mètres. Mets pause, et choisis ! |
| 04b-reponse | « 6 × 15 = 90 » ; le choix B s'éclaire. | Réponse B ! Six fois quinze, quatre-vingt-dix mètres. A ajoute au lieu de multiplier, et C ne compte que cinq fois ! |
| 05-question | « répète ? fois : avance de 4 m, quart de tour à droite » ; un carré qui revient au départ. Choix A « 4 », B « 2 », C « 3 ». | Question ! Lucas veut un carré, qui revient au départ : répète combien de fois, avance de quatre mètres, quart de tour à droite ? A : quatre fois. B : deux fois. C : trois fois. Mets pause, et choisis ! |
| 05b-reponse | Avec 4 : le carré se ferme ; avec 3 : il manque un côté ; avec 2 : un seul coin ; le choix A s'éclaire. | Réponse A ! Un carré a quatre côtés : il faut quatre fois. Avec trois, il manquerait le dernier côté ; avec deux, on ferait seulement un coin ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « répète : la même action plusieurs fois » ; « carré : répète 4 fois, avance, quart de tour ». | Une boucle répète fait la même action plusieurs fois. Pour un carré : répète quatre fois, avance, quart de tour à droite ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les tours de piste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste d'athlétisme ; Ti Margo, baskets, au départ ; « 1 tour = 400 m » ; « répète 3 fois : 1 tour ». | Salut ! Mon entraîneur m'a donné un programme : répète trois fois, un tour de piste ! |
| 01-question | Choix A « 800 m », B « 403 m », C « 1 200 m ». | Question ! Un tour, c'est quatre cents mètres. Combien de mètres en tout ? A : huit cents mètres. B : quatre cent trois mètres. C : mille deux cents mètres. Mets pause, et choisis ! |
| 01b-reponse | « 3 × 400 = 1 200 » ; le choix C s'éclaire. | Réponse C ! Trois fois quatre cents, mille deux cents mètres. A compte deux tours, et B ajoute trois au lieu de multiplier. Ouf ! |
| 02-commentaire | « 2 000 m = ? tours ». | À toi : combien de tours pour courir deux mille mètres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 118 — `algo_defi` — « Résoudre un défi d'algorithmique »

### Paysage (≈ 1 min 50) — « La danse de la chorégraphe »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de danse ; Zoé, en tenue de répétition, écrit un programme de danse au tableau. | Salut ! Zoé est chorégraphe : elle invente des danses. Elle les écrit comme des programmes, avec des boucles ! |
| 01-methode | « Défi : 1. je lis le programme » ; « 2. je le joue pas à pas » ; « 3. je trouve l'erreur ». | Dans un défi d'algorithme, je lis le programme, je le joue pas à pas, et si le résultat est faux, je cherche l'erreur. |
| 02-programme | « répète 4 fois : 2 pas en avant, quart de tour à droite » ; le danseur dessine un carré et revient à sa place. | Son programme : répète quatre fois, deux pas en avant, un quart de tour à droite. Le danseur dessine un carré, et revient à sa place. |
| 03-bug | « répète 3 fois » ; le danseur s'arrête au dernier coin ; « bug ! ». | Si j'écris répète trois fois, le danseur s'arrête au dernier coin : il manque un côté. C'est un bug ! |
| 04-question | « répète 2 fois : 3 pas en avant, demi-tour ». Choix A « à son point de départ », B « 6 pas devant », C « 3 pas devant ». | Question ! Zoé écrit : répète deux fois, trois pas en avant, puis un demi-tour. Où finit le danseur ? A : à son point de départ. B : six pas devant. C : trois pas devant. Mets pause, et choisis ! |
| 04b-reponse | Le danseur avance de 3, fait demi-tour, revient de 3, fait demi-tour ; le choix A s'éclaire. | Réponse A ! Trois pas en avant, demi-tour, trois pas pour revenir, demi-tour : il est revenu à sa place. B oublie les demi-tours, et C s'arrête après la première fois ! |
| 05-question | « 10 sauts voulus » ; « répète 5 fois : 3 sauts ». Choix A « répète 3 fois : 5 sauts », B « répète 5 fois : 2 sauts », C « répète 10 fois : 10 sauts ». | Question ! Zoé veut dix sauts en tout, mais son programme dit : répète cinq fois, trois sauts. Quel programme est juste ? A : répète trois fois, cinq sauts. B : répète cinq fois, deux sauts. C : répète dix fois, dix sauts. Mets pause, et choisis ! |
| 05b-reponse | « 5 × 3 = 15 : trop ! » ; « 5 × 2 = 10 » ; sous A : « 3 × 5 = 15 » ; sous C : « 10 × 10 = 100 » ; le choix B s'éclaire. | Réponse B ! Cinq fois trois, ça fait quinze sauts : trop. Cinq fois deux, dix sauts, pile ! A fait encore quinze sauts, et C, cent ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je joue le programme pas à pas » ; « résultat faux → je change un nombre ou l'ordre ». | Dans un défi d'algorithme, je joue le programme pas à pas. Si le résultat est faux, je cherche le nombre ou l'ordre à changer ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le skate »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande place ; Ti Margo sur son skate ; « répète 4 fois : roule 10 m, quart de tour à droite ». | Salut ! J'essaie un programme sur mon skate : répète quatre fois, roule dix mètres, quart de tour à droite ! |
| 01-question | Choix A « 40 m devant moi », B « 10 m à droite », C « à mon point de départ ». | Question ! Où vais-je arriver ? A : quarante mètres devant moi. B : dix mètres à droite. C : à mon point de départ. Mets pause, et choisis ! |
| 01b-reponse | Le chemin dessine un carré et se referme ; le choix C s'éclaire. | Réponse C ! Quatre côtés, quatre quarts de tour : je dessine un carré, et je reviens au départ. A oublie les quarts de tour ! |
| 02-commentaire | « répète 3 fois » ; « ? ». | À toi : avec répète trois fois, où serais-je arrivé ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
