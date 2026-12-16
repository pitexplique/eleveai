# Ti Margo : fin du CM2, lot 6, les problèmes (9 micros), paysage + short, 16/12/2026

Plan : `manim/REPRISE-ti-margo-cm2-fin.md` (lot 6, n° 49 à 57). Micros, dans l'ordre du plan : `probleme_choisir_operation`, `probleme_une_etape`,
`probleme_plusieurs_etapes`, `probleme_rediger`, `probleme_denombrement`, `probleme_toutes_solutions`, `probleme_optimisation`, `probleme_defi`,
`probabilite_deux_etapes`.
Périmètre et pièges : banques du coach `probleme.bank.ts`, `problemes-recherche.bank.ts` (dénombrer, toutes les solutions, optimiser) et
`aiguilles-patrons-probas.bank.ts` (deux épreuves : arbre, tableau, « 1 chance sur 4 ») ; objectifs du BO cm2-N-problemes-1 à 7.
Voisins : le CE2 choisit déjà l'opération sur des histoires simples ; ici, les mots PIÈGES (« de plus », « de moins », « fois plus »).

Règles suivies (les mêmes qu'aux lots 1 à 5) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, et la question vient de son travail. Métiers aux noms COURANTS : libraire,
  pharmacien, opticienne, journaliste, maquilleuse, animatrice, éleveur, policière, magicien. Grep du 16/12 sur les autres
  `manim/SCRIPTS-ti-margo-*.md` : 0 occurrence pour huit d'entre eux ; « éleveuse » (de poules) y est au CE2, ici ce sont des chèvres.
  Aucun lieu nommé dans les paysages.
- Shorts : sport (karaté, tennis de table, motocross, karting, escrime), nature (toucan, hippopotame, araignées et scarabées), jeu
  (pierre-feuille-ciseaux avec un raton laveur). Aucune touche réunionnaise dans ce lot.
- Compte à rebours de 8 s, barre visible. 27 questions : 9 A, 9 B, 9 C ; dans un épisode, jamais deux fois la même lettre ; les choix chiffrés
  jamais rangés dans l'ordre ; chaque mauvais choix est une vraie erreur d'élève.
- Ceinture blanche. Chaque nombre dit est écrit à l'écran au moment où il est dit ; jamais le résultat avant la réponse.
- Probabilités : toujours « 1 chance sur 4 », jamais une fraction ; le hasard est dit (« au hasard »).
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons des lots passés : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; espaces des milliers INSÉCABLES dans les films (« 1 500 »).

État : « Go voix 49-57 » de Frédéric le 16/12/2026, sans retouche. Socle fait (voix, instants, séries) ; films à écrire.

Séries prévues : `margo-pb-cm2` (shorts) et `margo-pb-cm2-paysage`. YouTube : une paire par jour, du 26/01/2029 au 03/02/2029 (RÉSERVÉ).
Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 49 à 57.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 49 | `probleme_choisir_operation` | choisir-operation | Les livres de la libraire | Le toucan | B, A · C | 26/01/2029 |
| 50 | `probleme_une_etape` | probleme-une-etape | Les étagères du pharmacien | L'hippopotame | C, B · A | 27/01/2029 |
| 51 | `probleme_plusieurs_etapes` | probleme-plusieurs-etapes | Les lunettes de l'opticienne | Le karaté | A, C · B | 28/01/2029 |
| 52 | `probleme_rediger` | rediger-reponse | L'article du journaliste | Le tennis de table | B, C · A | 29/01/2029 |
| 53 | `probleme_denombrement` | compter-possibilites | Les couleurs de la maquilleuse | Le motocross | A, B · C | 30/01/2029 |
| 54 | `probleme_toutes_solutions` | toutes-les-solutions | Les équipes de l'animatrice | Les araignées et les scarabées | C, A · B | 31/01/2029 |
| 55 | `probleme_optimisation` | minimum-maximum | L'enclos de l'éleveur | Le karting | B, A · C | 01/02/2029 |
| 56 | `probleme_defi` | probleme-defi | L'enquête de la policière | L'escrime | C, B · A | 02/02/2029 |
| 57 | `probabilite_deux_etapes` | deux-epreuves | Le tour du magicien | Pierre, feuille, ciseaux | A, C · B | 03/02/2029 |

---

## 49 — `probleme_choisir_operation` — « Choisir la bonne opération dans un problème »

### Paysage (≈ 1 min 30) — « Les livres de la libraire »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une librairie ; Iris, tablier bleu, ouvre un carton et range les livres sur une étagère. | Salut ! Iris est libraire : elle ouvre les cartons, range les livres et conseille les lecteurs. Et elle calcule toute la journée ! |
| 01-reunir-enlever | « 125 BD » et « 75 romans » se rejoignent : « 125 + 75 » ; puis 48 livres partent : « 200 − 48 ». | Cent vingt-cinq BD et soixante-quinze romans : je réunis, donc j'additionne. Deux cents livres. Elle en vend quarante-huit : j'enlève, donc je soustrais. |
| 02-groupes | « 12 cartons de 24 livres » : « 12 × 24 » ; puis « 96 livres sur 8 étagères » : « 96 ÷ 8 ». | Douze cartons de vingt-quatre livres : des groupes pareils, donc je multiplie. Quatre-vingt-seize livres à partager sur huit étagères : je divise. |
| 03-piege | « 20 atlas : 5 de plus que de dictionnaires » ; deux barres, celle des atlas plus longue ; « 20 − 5 = 15 ». | Attention au piège ! Iris a vingt atlas : cinq de plus que de dictionnaires. Les dictionnaires sont donc moins nombreux. Vingt moins cinq, quinze. Le mot « plus » ne veut pas toujours dire additionner ! |
| 04-question | « 360 marque-pages, 15 par paquet » ; « combien de paquets ? ». Choix A « 360 × 15 », B « 360 ÷ 15 », C « 360 − 15 ». | Question ! Iris a trois cent soixante marque-pages. Elle fait des paquets de quinze. Quel calcul donne le nombre de paquets ? A : trois cent soixante fois quinze. B : trois cent soixante divisé par quinze. C : trois cent soixante moins quinze. Mets pause, et choisis ! |
| 04b-reponse | Des paquets de 15 se forment ; « 360 ÷ 15 = 24 » ; sous A : « 360 paquets de 15 » ; sous C : « un seul paquet enlevé » ; le choix B s'éclaire. | Réponse B ! Je cherche combien de fois il y a quinze dans trois cent soixante : je divise. Vingt-quatre paquets ! A, ce serait trois cent soixante paquets, et C n'enlève qu'un seul paquet ! |
| 05-question | « un roman : 12 € » ; « 4 € de moins qu'une BD » ; « prix de la BD ? ». Choix A « 12 + 4 », B « 12 − 4 », C « 12 × 4 ». | Question ! Un roman coûte douze euros. C'est quatre euros de moins qu'une BD. Quel calcul donne le prix de la BD ? A : douze plus quatre. B : douze moins quatre. C : douze fois quatre. Mets pause, et choisis ! |
| 05b-reponse | Deux barres : le roman « 12 € », la BD plus longue de « 4 € » ; « 12 + 4 = 16 » ; sous B : « piégé par « de moins » » ; sous C : « 4 fois plus » ; le choix A s'éclaire. | Réponse A ! Le roman coûte moins cher, donc la BD coûte plus cher. Douze plus quatre, seize euros ! B se laisse piéger par les mots « de moins », et C calcule quatre fois plus ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « réunir : + » ; « enlever ou comparer : − » ; « groupes pareils : × » ; « partager, faire des paquets : ÷ ». | Réunir, c'est une addition. Enlever ou comparer, une soustraction. Des groupes pareils, une multiplication. Partager, ou faire des paquets, une division. Et je me méfie des mots pièges : je fais un dessin ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le toucan »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt tropicale ; un toucan au grand bec orange attrape un fruit ; Ti Margo le regarde ; « 18 fruits par jour ». | Salut ! Ce toucan mange dix-huit fruits par jour avec son grand bec ! |
| 01-question | « 7 jours : combien de fruits ? ». Choix A « 18 + 7 », B « 18 ÷ 7 », C « 18 × 7 ». | Question ! Quel calcul donne le nombre de fruits pour sept jours ? A : dix-huit plus sept. B : dix-huit divisé par sept. C : dix-huit fois sept. Mets pause, et choisis ! |
| 01b-reponse | 7 paniers de 18 fruits ; « 18 × 7 = 126 » ; sous A : « des fruits + des jours » ; sous B : « un partage » ; le choix C s'éclaire. | Réponse C ! Sept jours, sept fois dix-huit fruits : je multiplie. Cent vingt-six fruits ! A ajoute des fruits et des jours, et B fait un partage. |
| 02-commentaire | « 90 fruits, 5 toucans : quel calcul ? ». | À toi : cinq toucans se partagent quatre-vingt-dix fruits. Quel calcul ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 50 — `probleme_une_etape` — « Résoudre un problème à une étape »

### Paysage (≈ 1 min 30) — « Les étagères du pharmacien »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pharmacie ; Basile, blouse blanche, range des boîtes sur une étagère. | Salut ! Basile est pharmacien : il prépare les médicaments, explique comment les prendre, et range ses étagères. |
| 01-lire | « 168 brosses à dents » ; « 12 par boîte » ; « combien de boîtes ? ». | Il reçoit cent soixante-huit brosses à dents. Il les range par douze dans des boîtes. Combien de boîtes ? Je souligne ce que je sais, et j'entoure ce que je cherche. |
| 02-schema | Une longue barre « 168 », coupée en morceaux de « 12 » ; « 168 ÷ 12 = 14 ». | Je dessine une barre : cent soixante-huit, coupée en morceaux de douze. Combien de morceaux ? Je divise : cent soixante-huit divisé par douze, quatorze. |
| 03-verifier | « 14 × 12 = 168 ✔ » ; « Il remplit 14 boîtes. ». | Je vérifie : quatorze fois douze, cent soixante-huit. C'est juste ! Je réponds : il remplit quatorze boîtes. |
| 04-question | Un grand flacon « 750 mL » ; « 3 fois plus que le petit » ; le petit « ? ». Choix A « 747 mL », B « 2 250 mL », C « 250 mL ». | Question ! Un grand flacon de savon contient sept cent cinquante millilitres : trois fois plus que le petit. Combien contient le petit ? A : sept cent quarante-sept. B : deux mille deux cent cinquante. C : deux cent cinquante. Mets pause, et choisis ! |
| 04b-reponse | La barre du grand = 3 barres du petit ; « 750 ÷ 3 = 250 » ; sous A : « 3 de moins » ; sous B : « le petit plus grand ! » ; le choix C s'éclaire. | Réponse C ! Dans le grand, il y a trois fois le petit. Sept cent cinquante divisé par trois, deux cent cinquante millilitres ! A enlève trois, et B multiplie : le petit serait plus grand que le grand ! |
| 05-question | « matin : 48 clients » ; « après-midi : 4 fois plus » ; « ? ». Choix A « 52 », B « 192 », C « 12 ». | Question ! Le matin, Basile sert quarante-huit clients. L'après-midi, quatre fois plus. Combien de clients l'après-midi ? A : cinquante-deux. B : cent quatre-vingt-douze. C : douze. Mets pause, et choisis ! |
| 05b-reponse | Une barre « 48 », puis quatre barres « 48 » ; « 4 × 48 = 192 » ; sous A : « 4 de plus » ; sous C : « 4 fois moins » ; le choix B s'éclaire. | Réponse B ! Quatre fois plus : quatre fois quarante-huit, cent quatre-vingt-douze clients ! A ajoute quatre : c'est quatre de plus, pas quatre fois plus. Et C divise : c'est quatre fois moins ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. ce que je sais, ce que je cherche » ; « 2. un dessin, un calcul » ; « 3. je vérifie et je réponds ». | Je cherche ce que je sais, et ce qu'on me demande. Je fais un dessin, puis un calcul. Je vérifie, et je réponds par une phrase ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'hippopotame »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rivière de savane ; un gros hippopotame sort de l'eau ; un zèbre sur la rive ; « 1 500 kg ». | Salut ! Cet hippopotame pèse mille cinq cents kilos ! |
| 01-question | « 5 fois plus que le zèbre » ; le zèbre « ? ». Choix A « 300 kg », B « 7 500 kg », C « 1 495 kg ». | Question ! Il pèse cinq fois plus que ce zèbre. Combien pèse le zèbre ? A : trois cents kilos. B : sept mille cinq cents kilos. C : mille quatre cent quatre-vingt-quinze kilos. Mets pause, et choisis ! |
| 01b-reponse | La barre de l'hippopotame = 5 barres du zèbre ; « 1 500 ÷ 5 = 300 » ; sous B : « multiplié par 5 » ; sous C : « 5 de moins » ; le choix A s'éclaire. | Réponse A ! Le zèbre est plus léger : je divise. Mille cinq cents divisé par cinq, trois cents kilos ! B multiplie, et C enlève cinq. |
| 02-commentaire | « 2 000 kg : 8 fois plus que le zèbre ; le zèbre ? ». | À toi : un hippopotame de deux mille kilos pèse huit fois plus qu'un autre zèbre. Combien pèse ce zèbre ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 51 — `probleme_plusieurs_etapes` — « Résoudre un problème à plusieurs étapes »

### Paysage (≈ 1 min 30) — « Les lunettes de l'opticienne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un magasin de lunettes ; Awa règle une monture avec un petit tournevis. | Salut ! Awa est opticienne : elle taille les verres, règle les montures, et aide chacun à bien voir. |
| 01-lire | « 5 présentoirs de 24 lunettes » ; « 38 vendues » ; « combien en reste-t-il ? ». | Dans son magasin, cinq présentoirs de vingt-quatre lunettes. Elle en vend trente-huit. Combien en reste-t-il ? |
| 02-cachee | Une bulle : « question cachée : combien au début ? » ; « 5 × 24 = 120 ». | Je ne peux pas répondre tout de suite. Il y a une question cachée : combien de lunettes au début ? Cinq fois vingt-quatre, cent vingt. |
| 03-finir | « 120 − 38 = 82 » ; « Il reste 82 lunettes. ». | Maintenant, je peux finir : cent vingt moins trente-huit, quatre-vingt-deux. Il reste quatre-vingt-deux lunettes. |
| 04-question | « 4 cartons de 15 étuis » ; « 25 étuis de plus » ; « en tout ? ». Choix A « 85 », B « 60 », C « 160 ». | Question ! Awa reçoit quatre cartons de quinze étuis, et encore vingt-cinq étuis dans un sac. Combien d'étuis en tout ? A : quatre-vingt-cinq. B : soixante. C : cent soixante. Mets pause, et choisis ! |
| 04b-reponse | « 4 × 15 = 60 » ; « 60 + 25 = 85 » ; sous B : « le sac oublié » ; sous C : « 4 × (15 + 25) » ; le choix A s'éclaire. | Réponse A ! Quatre fois quinze, soixante étuis dans les cartons. Plus vingt-cinq, quatre-vingt-cinq étuis ! B s'arrête à la première étape, et C compte quatre sacs au lieu d'un ! |
| 05-question | « 3 paires à 45 € » ; « 200 € donnés » ; « monnaie ? ». Choix A « 135 € », B « 155 € », C « 65 € ». | Question ! Une famille achète trois paires de lunettes à quarante-cinq euros. Elle donne deux cents euros. Combien Awa lui rend-elle ? A : cent trente-cinq euros. B : cent cinquante-cinq euros. C : soixante-cinq euros. Mets pause, et choisis ! |
| 05b-reponse | « 3 × 45 = 135 » ; « 200 − 135 = 65 » ; sous A : « le prix, pas la monnaie » ; sous B : « une seule paire » ; le choix C s'éclaire. | Réponse C ! Trois fois quarante-cinq, cent trente-cinq euros à payer. Deux cents moins cent trente-cinq, soixante-cinq euros ! A donne le prix, pas la monnaie, et B ne compte qu'une seule paire ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je cherche la question cachée » ; « 2. une étape, un calcul » ; « 3. je relis la question ». | Je cherche d'abord la question cachée. Une étape, un calcul. Et à la fin, je relis la question : est-ce que j'y ai vraiment répondu ? |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le karaté »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un dojo ; Ti Margo en kimono blanc, devant des rangées d'élèves ; « 6 rangées de 8 ». | Salut ! Au karaté, nous sommes six rangées de huit élèves. |
| 01-question | « 3 équipes égales : combien par équipe ? ». Choix A « 48 », B « 16 », C « 144 ». | Question ! Le professeur forme trois équipes égales. Combien d'élèves par équipe ? A : quarante-huit. B : seize. C : cent quarante-quatre. Mets pause, et choisis ! |
| 01b-reponse | « 6 × 8 = 48 » ; « 48 ÷ 3 = 16 » ; sous A : « tous les élèves » ; sous C : « 48 × 3 » ; le choix B s'éclaire. | Réponse B ! Six fois huit, quarante-huit élèves. Quarante-huit divisé par trois, seize par équipe ! A s'arrête à la première étape, et C multiplie au lieu de partager. |
| 02-commentaire | « et avec 4 équipes ? ». | À toi : et avec quatre équipes égales ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 52 — `probleme_rediger` — « Rédiger une réponse claire à un problème »

### Paysage (≈ 1 min 30) — « L'article du journaliste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | L'arrivée d'une course ; Simon, carnet et micro à la main, interroge une coureuse. | Salut ! Simon est journaliste : il pose des questions, prend des notes, puis écrit son article. Tout le monde doit le comprendre ! |
| 01-calculer | Le carnet : « 248 coureurs au départ » ; « 35 abandonnent » ; « combien finissent ? » ; « 248 − 35 = 213 ». | Deux cent quarante-huit coureurs au départ. Trente-cinq abandonnent. Combien finissent la course ? Deux cent quarante-huit moins trente-cinq, deux cent treize. |
| 02-nombre-seul | Le journal : « 213 » tout seul ; un lecteur se gratte la tête ; « 213 quoi ? ». | Et si Simon écrit seulement : deux cent treize ? Deux cent treize quoi ? Des coureurs ? Des kilomètres ? Des euros ? Le lecteur ne comprend rien ! |
| 03-phrase | « Combien de coureurs finissent la course ? » ; dessous, les mêmes mots éclairés : « 213 coureurs finissent la course. ». | Je reprends les mots de la question, et j'y mets mon résultat : deux cent treize coureurs finissent la course. Là, tout est clair ! |
| 04-question | « 12 pages, 4 photos par page » ; « Combien de photos dans le journal ? ». Choix A « 48 », B « Il y a 48 photos dans le journal. », C « Il y a 48 pages dans le journal. ». | Question ! Le journal a douze pages, avec quatre photos par page. Combien de photos dans le journal ? Quelle est la réponse claire ? A : quarante-huit. B : il y a quarante-huit photos dans le journal. C : il y a quarante-huit pages dans le journal. Mets pause, et choisis ! |
| 04b-reponse | « 12 × 4 = 48 » ; « photos » éclairé dans la question et dans B ; sous A : « 48 quoi ? » ; sous C : « le mauvais mot » ; le choix B s'éclaire. | Réponse B ! Douze fois quatre, quarante-huit. On me demande des photos : il y a quarante-huit photos dans le journal. A ne dit pas quarante-huit quoi, et C parle des pages ! |
| 05-question | « départ : 9 h 15 » ; « arrivée : 10 h 40 » ; « Combien de temps dure le trajet ? ». Choix A « Il arrive à 10 h 40. », B « Le trajet dure 85 km. », C « Le trajet dure 1 h 25 min. ». | Question ! Simon part à neuf heures quinze, et il arrive à dix heures quarante. Combien de temps dure le trajet ? A : il arrive à dix heures quarante. B : le trajet dure quatre-vingt-cinq kilomètres. C : le trajet dure une heure vingt-cinq minutes. Mets pause, et choisis ! |
| 05b-reponse | « 9 h 15 → 10 h 15 → 10 h 40 » ; sauts « + 1 h » et « + 25 min » ; sous A : « une autre question » ; sous B : « la mauvaise unité » ; le choix C s'éclaire. | Réponse C ! De neuf heures quinze à dix heures quinze, une heure. Puis vingt-cinq minutes. Le trajet dure une heure vingt-cinq minutes ! A répond à une autre question, et B se trompe d'unité : un temps ne se compte pas en kilomètres ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. une phrase entière » ; « 2. les mots de la question » ; « 3. le nombre ET son unité ». | Ma réponse est une phrase entière. Elle reprend les mots de la question. Et elle donne le nombre, avec son unité ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tennis de table »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table bleue ; Ti Margo, raquette rouge, renvoie la petite balle ; « 3 manches gagnées », « 11 points chacune ». | Salut ! Au tennis de table, j'ai gagné trois manches, avec onze points à chaque fois. |
| 01-question | « Combien de points ai-je marqués ? ». Choix A « J'ai marqué 33 points. », B « J'ai gagné 33 manches. », C « 3 × 11 = 33 ». | Question ! Combien de points ai-je marqués ? Quelle est la réponse bien écrite ? A : j'ai marqué trente-trois points. B : j'ai gagné trente-trois manches. C : trois fois onze égale trente-trois. Mets pause, et choisis ! |
| 01b-reponse | « points » et « marqué » éclairés dans la question et dans A ; sous B : « le mauvais mot » ; sous C : « un calcul, pas une phrase » ; le choix A s'éclaire. | Réponse A ! Une phrase, avec les mots de la question : j'ai marqué trente-trois points. B se trompe de mot, et C donne le calcul, mais pas de phrase. |
| 02-commentaire | « 4 manches de 11 points : écris ta phrase ! ». | À toi : et avec quatre manches de onze points ? Écris ta phrase en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 53 — `probleme_denombrement` — « Dénombrer toutes les possibilités »

### Paysage (≈ 1 min 30) — « Les couleurs de la maquilleuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une loge, un miroir entouré d'ampoules ; Olivia, pinceau à la main, maquille un acteur en tigre. | Salut ! Olivia est maquilleuse au cinéma : avec ses pinceaux, elle transforme les acteurs en tigres, en fées ou en monstres ! |
| 01-tableau | Trois fards (bleu, vert, doré) en lignes, deux rouges (rouge, rose) en colonnes ; les cases se remplissent une à une. | Pour une fée, elle a trois couleurs pour les yeux : bleu, vert ou doré. Et deux pour les lèvres : rouge ou rose. Combien de maquillages différents ? Je fais un tableau. |
| 02-multiplier | Le tableau plein ; « 3 × 2 = 6 ». | Chaque case, c'est un maquillage. Trois lignes de deux cases. Trois fois deux, six maquillages différents ! |
| 03-pourquoi | Un arbre : chaque couleur des yeux a deux branches ; « 2 + 2 + 2 = 3 × 2 ». | Pourquoi je multiplie ? Parce que pour chaque couleur des yeux, il y a deux choix pour les lèvres. Deux plus deux plus deux, c'est trois fois deux. |
| 04-question | 4 perruques et 5 chapeaux ; « une perruque ET un chapeau ». Choix A « 20 », B « 9 », C « 40 ». | Question ! Olivia a quatre perruques et cinq chapeaux. Chaque acteur porte une perruque et un chapeau. Combien de têtes différentes ? A : vingt. B : neuf. C : quarante. Mets pause, et choisis ! |
| 04b-reponse | Le tableau 4 × 5 ; « 4 × 5 = 20 » ; sous B : « 4 + 5 » ; sous C : « chaque tête comptée deux fois » ; le choix A s'éclaire. | Réponse A ! Pour chaque perruque, cinq chapeaux. Quatre fois cinq, vingt têtes différentes ! B ajoute, et C compte chaque tête deux fois ! |
| 05-question | 3 masques, 2 capes, 4 paires de bottes ; « un de chaque ». Choix A « 9 », B « 24 », C « 6 ». | Question ! Pour un super-héros : trois masques, deux capes et quatre paires de bottes. Il prend un objet de chaque sorte. Combien de costumes différents ? A : neuf. B : vingt-quatre. C : six. Mets pause, et choisis ! |
| 05b-reponse | Un arbre à trois étages ; « 3 × 2 = 6 » ; « 6 × 4 = 24 » ; sous A : « 3 + 2 + 4 » ; sous C : « bottes oubliées » ; le choix B s'éclaire. | Réponse B ! Trois fois deux, six. Et pour chacun, quatre paires de bottes : six fois quatre, vingt-quatre costumes ! A ajoute tout, et C oublie les bottes ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « un tableau ou un arbre » ; « un choix, PUIS un autre : je multiplie » ; « 3 × 2 = 6 ». | Pour compter toutes les possibilités, je fais un tableau ou un arbre. Un choix, puis un autre : je multiplie. Je n'ajoute pas ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le motocross »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste de terre ; Ti Margo, casque et lunettes, sur une petite moto ; la plaque avant est vide ; trois autocollants « 2 », « 5 », « 7 ». | Salut ! Pour ma moto de cross, j'ai trois autocollants : un deux, un cinq et un sept. |
| 01-question | Une plaque à deux places ; « un seul autocollant de chaque ». Choix A « 9 », B « 3 », C « 6 ». | Question ! J'en colle deux pour faire mon numéro. Combien de numéros différents sont possibles ? A : neuf. B : trois. C : six. Mets pause, et choisis ! |
| 01b-reponse | « 25, 27, 52, 57, 72, 75 » ; « 3 × 2 = 6 » ; sous A : « 22, 55, 77 impossibles » ; sous B : « 25 et 52 confondus » ; le choix C s'éclaire. | Réponse C ! Trois choix pour le premier chiffre, puis il en reste deux. Trois fois deux, six numéros ! A répète un autocollant, et B confond vingt-cinq et cinquante-deux. |
| 02-commentaire | « 2, 5, 7 et 8 : combien de numéros ? ». | À toi : et avec un quatrième autocollant, le huit ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 54 — `probleme_toutes_solutions` — « Trouver toutes les solutions d'un problème »

### Paysage (≈ 1 min 30) — « Les équipes de l'animatrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une prairie, des tentes ; Nour, sifflet et casquette, distribue des foulards à des enfants. | Salut ! Nour est animatrice dans un centre de vacances : elle invente des jeux, forme les équipes et prépare les goûters. |
| 01-chercher | « 22 enfants » ; « équipes de 4 ou de 6 » ; « personne tout seul ». | Elle a vingt-deux enfants, à ranger en équipes de quatre ou de six. Personne ne doit rester seul. Je veux trouver toutes les solutions, sans en oublier. |
| 02-essais | Un tableau : « 0 équipe de 6 : reste 22 ✗ » ; « 1 équipe de 6 : reste 16 → 4 équipes de 4 ✔ ». | J'essaie dans l'ordre. Zéro équipe de six : il reste vingt-deux, et on ne peut pas faire des quatre. Une équipe de six : il reste seize, quatre équipes de quatre. Ça marche ! |
| 03-arret | « 2 équipes de 6 : reste 10 ✗ » ; « 3 équipes de 6 : reste 4 → 1 équipe de 4 ✔ » ; « 4 équipes de 6 : 24, trop ! » ; « 2 solutions ». | Deux équipes de six : il reste dix, ça ne va pas. Trois : il reste quatre, une équipe de quatre. Ça marche ! Quatre équipes de six, vingt-quatre : c'est trop, je m'arrête. Il y a deux solutions. |
| 04-question | « un rectangle de 24 m² » ; « des côtés en mètres entiers » ; « combien de rectangles ? ». Choix A « 8 », B « 3 », C « 4 ». | Question ! Nour trace un terrain rectangulaire de vingt-quatre mètres carrés. Ses côtés sont des nombres entiers de mètres. Combien de rectangles différents ? A : huit. B : trois. C : quatre. Mets pause, et choisis ! |
| 04b-reponse | Quatre rectangles : « 1 × 24 », « 2 × 12 », « 3 × 8 », « 4 × 6 » ; sous A : « 4 × 6 et 6 × 4 : le même » ; sous B : « 1 × 24 oublié » ; le choix C s'éclaire. | Réponse C ! Dans l'ordre : un fois vingt-quatre, deux fois douze, trois fois huit, quatre fois six. Quatre rectangles ! A compte deux fois le même rectangle, et B oublie un fois vingt-quatre ! |
| 05-question | « 30 bouteilles d'eau » ; « des packs de 4, des packs de 6, ou les deux » ; « combien de solutions ? ». Choix A « 3 », B « 2 », C « 4 ». | Question ! Nour veut exactement trente bouteilles d'eau : des packs de quatre, des packs de six, ou les deux. Combien de solutions ? A : trois. B : deux. C : quatre. Mets pause, et choisis ! |
| 05b-reponse | « 1 pack de 6 + 6 packs de 4 » ; « 3 packs de 6 + 3 packs de 4 » ; « 5 packs de 6 » ; sous B : « 5 packs de 6 oubliés » ; sous C : « un essai qui ne tombe pas juste » ; le choix A s'éclaire. | Réponse A ! Un pack de six et six packs de quatre. Trois packs de six et trois packs de quatre. Ou cinq packs de six, et aucun de quatre. Trois solutions ! B oublie la dernière, et C garde un essai qui ne tombe pas juste ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. j'essaie dans l'ordre : 0, 1, 2, 3… » ; « 2. je note ce qui marche » ; « 3. je m'arrête quand c'est trop ». | Pour trouver toutes les solutions, j'essaie dans l'ordre : zéro, un, deux, trois. Je note ce qui marche. Et je m'arrête quand c'est trop ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les araignées et les scarabées »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo soulève une grosse pierre ; des pattes dépassent de l'ombre ; « araignée : 8 pattes », « scarabée : 6 pattes ». | Salut ! Sous cette pierre, il y a des petites bêtes. Une araignée a huit pattes, et un scarabée en a six. |
| 01-question | « 48 pattes » ; « des araignées, des scarabées, ou les deux ». Choix A « 1 », B « 3 », C « 2 ». | Question ! Je compte quarante-huit pattes : des araignées, des scarabées, ou les deux. Combien de solutions ? A : une. B : trois. C : deux. Mets pause, et choisis ! |
| 01b-reponse | « 8 scarabées » ; « 3 araignées + 4 scarabées » ; « 6 araignées » ; sous A : « une seule trouvée » ; sous C : « une oubliée » ; le choix B s'éclaire. | Réponse B ! Huit scarabées. Ou trois araignées et quatre scarabées. Ou six araignées. Trois solutions ! A s'arrête trop tôt, et C en oublie une. |
| 02-commentaire | « 24 pattes : combien de solutions ? ». | À toi : et avec vingt-quatre pattes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 55 — `probleme_optimisation` — « Chercher le minimum ou le maximum »

### Paysage (≈ 1 min 30) — « L'enclos de l'éleveur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré ; Gabriel, bottes et chapeau, plante un piquet ; des chèvres le regardent. | Salut ! Gabriel est éleveur de chèvres : il les nourrit, les trait, et construit leurs enclos. |
| 01-chercher | « 24 m de grillage » ; un rectangle ; « longueur + largeur = 12 m » ; « la plus grande surface ? ». | Il a vingt-quatre mètres de grillage pour un enclos rectangulaire. Il veut la plus grande surface possible. La longueur plus la largeur, c'est la moitié du tour : douze mètres. |
| 02-essais | Un tableau qui se remplit, avec les rectangles : « 1 × 11 = 11 » ; « 2 × 10 = 20 » ; « 3 × 9 = 27 » ; « 4 × 8 = 32 ». | J'essaie dans l'ordre. Un fois onze, onze mètres carrés. Deux fois dix, vingt. Trois fois neuf, vingt-sept. Quatre fois huit, trente-deux. Ça grandit ! |
| 03-maximum | « 5 × 7 = 35 » ; « 6 × 6 = 36 » ; le carré s'éclaire ; « maximum : 36 m² ». | Cinq fois sept, trente-cinq. Six fois six, trente-six ! Le maximum, c'est trente-six mètres carrés. Et cet enclos est un carré ! |
| 04-question | « un enclos de 12 m² » ; « des côtés en mètres entiers » ; « le moins de grillage ? ». Choix A « 16 m », B « 14 m », C « 26 m ». | Question ! Pour les chevreaux, un enclos rectangulaire de douze mètres carrés, avec des côtés en mètres entiers. Combien de grillage, au minimum ? A : seize mètres. B : quatorze mètres. C : vingt-six mètres. Mets pause, et choisis ! |
| 04b-reponse | Trois rectangles : « 1 × 12 : 26 m » ; « 2 × 6 : 16 m » ; « 3 × 4 : 14 m » ; sous A : « 2 × 6 » ; sous C : « 1 × 12 » ; le choix B s'éclaire. | Réponse B ! Un sur douze : vingt-six mètres de tour. Deux sur six : seize mètres. Trois sur quatre : quatorze mètres. C'est le minimum ! A et C entourent bien douze mètres carrés, mais avec plus de grillage ! |
| 05-question | « une botte de foin : 7 € » ; « un lot de 5 bottes : 30 € » ; « 13 bottes ». Choix A « 81 € », B « 91 € », C « 90 € ». | Question ! Une botte de foin coûte sept euros, et un lot de cinq bottes, trente euros. Gabriel veut treize bottes. Combien paie-t-il, au minimum ? A : quatre-vingt-un euros. B : quatre-vingt-onze euros. C : quatre-vingt-dix euros. Mets pause, et choisis ! |
| 05b-reponse | « 2 lots : 60 € » ; « 3 bottes : 21 € » ; « 60 + 21 = 81 » ; sous B : « 13 bottes à 7 € » ; sous C : « 3 lots, 2 bottes de trop » ; le choix A s'éclaire. | Réponse A ! Deux lots, soixante euros. Trois bottes de plus, vingt et un euros. En tout, quatre-vingt-un euros ! B achète tout à l'unité, et C prend trois lots, avec deux bottes de trop ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. j'essaie dans l'ordre » ; « 2. je note dans un tableau » ; « 3. je compare TOUS les résultats ». | Pour trouver le minimum ou le maximum, j'essaie dans l'ordre. Je note tout dans un tableau. Et je compare tous les résultats avant de choisir ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le karting »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste bordée de pneus ; Ti Margo, casque jaune, au volant d'un kart ; un panneau : « 1 tour : 4 € », « 5 tours : 17 € ». | Salut ! Au karting, un tour coûte quatre euros, et un carnet de cinq tours, dix-sept euros. |
| 01-question | « 7 tours : prix minimum ? ». Choix A « 28 € », B « 34 € », C « 25 € ». | Question ! Je veux faire sept tours. Combien je paie, au minimum ? A : vingt-huit euros. B : trente-quatre euros. C : vingt-cinq euros. Mets pause, et choisis ! |
| 01b-reponse | « 1 carnet : 17 € » ; « 2 tours : 8 € » ; « 17 + 8 = 25 » ; sous A : « 7 tours à 4 € » ; sous B : « 2 carnets » ; le choix C s'éclaire. | Réponse C ! Un carnet, dix-sept euros, et deux tours, huit euros : vingt-cinq euros ! A paie chaque tour à l'unité, et B achète deux carnets. |
| 02-commentaire | « et pour 9 tours ? ». | À toi : et pour neuf tours, au minimum ? Attention, compare bien ! Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 56 — `probleme_defi` — « Résoudre un défi de problème »

### Paysage (≈ 1 min 30) — « L'enquête de la policière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rue ; Alice, uniforme bleu et carnet, regarde des traces avec une loupe. | Salut ! Alice est policière : elle protège les gens, cherche des indices et mène des enquêtes. Aujourd'hui, une voiture a disparu ! |
| 01-indices | Une plaque « ? ? ? » ; trois indices : « entre 400 et 500 » ; « impair, multiple de 5 » ; « somme des chiffres : 12 ». | Un témoin se souvient du nombre sur la plaque. Il est entre quatre cents et cinq cents. Il est impair, et c'est un multiple de cinq. La somme de ses chiffres est douze. |
| 02-un-par-un | « 4 ? ? » ; « fin : 0 ou 5 » ; 0 barré ; « 4 ? 5 ». | Un indice à la fois. Entre quatre cents et cinq cents : il commence par quatre. Multiple de cinq : il finit par zéro ou cinq. Il est impair, donc il finit par cinq ! |
| 03-trouver | « 4 + 5 = 9 » ; « 12 − 9 = 3 » ; « 435 » ; les trois indices cochés. | Quatre plus cinq, neuf. Pour aller à douze, il manque trois. Le nombre est quatre cent trente-cinq ! Je vérifie chaque indice : tout est juste. |
| 04-question | Un parking : « 12 véhicules : motos et voitures » ; « 34 roues » ; « combien de motos ? ». Choix A « 5 », B « 17 », C « 7 ». | Question ! Sur le parking, il y a douze véhicules : des motos à deux roues, et des voitures à quatre roues. Alice compte trente-quatre roues. Combien de motos ? A : cinq. B : dix-sept. C : sept. Mets pause, et choisis ! |
| 04b-reponse | « 12 motos : 24 roues » ; « 34 − 24 = 10 » ; « 10 ÷ 2 = 5 voitures » ; « 12 − 5 = 7 motos » ; sous A : « les voitures » ; sous B : « 34 ÷ 2 » ; le choix C s'éclaire. | Réponse C ! Douze motos feraient vingt-quatre roues. Il en manque dix. Chaque voiture en ajoute deux : cinq voitures. Douze moins cinq, sept motos ! A donne les voitures, et B oublie qu'il n'y a que douze véhicules ! |
| 05-question | Trois bijoux : « 600 € en tout » ; « la bague = la montre » ; « le collier = 2 montres » ; « prix du collier ? ». Choix A « 200 € », B « 300 € », C « 150 € ». | Question ! Alice retrouve trois bijoux : six cents euros en tout. La bague vaut autant que la montre, et le collier vaut deux fois plus que la montre. Combien vaut le collier ? A : deux cents euros. B : trois cents euros. C : cent cinquante euros. Mets pause, et choisis ! |
| 05b-reponse | Une barre de 4 parts égales : montre 1, bague 1, collier 2 ; « 600 ÷ 4 = 150 » ; « 2 × 150 = 300 » ; sous A : « 600 ÷ 3 » ; sous C : « la montre » ; le choix B s'éclaire. | Réponse B ! Une part pour la montre, une pour la bague, deux pour le collier : quatre parts égales. Six cents divisé par quatre, cent cinquante. Deux parts, trois cents euros ! A partage en trois, et C donne le prix de la montre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. un indice à la fois » ; « 2. un essai ou un dessin » ; « 3. je vérifie tous les indices ». | Pour un défi, je prends un indice à la fois. Je fais un essai, ou un dessin. Et à la fin, je vérifie tous les indices ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'escrime »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste d'escrime ; Ti Margo, tenue blanche et masque relevé, salue son adversaire avec son épée ; « 26 touches à nous deux ». | Salut ! À l'escrime, mon adversaire et moi, nous avons marqué vingt-six touches à nous deux. |
| 01-question | « 4 de plus que mon adversaire » ; « mes touches ? ». Choix A « 15 », B « 17 », C « 13 ». | Question ! J'en ai quatre de plus que mon adversaire. Combien de touches ai-je marquées ? A : quinze. B : dix-sept. C : treize. Mets pause, et choisis ! |
| 01b-reponse | Deux barres, la mienne dépasse de « 4 » ; « 26 − 4 = 22 » ; « 22 ÷ 2 = 11 » ; « 11 + 4 = 15 » ; sous B : « 13 + 4 » ; sous C : « la moitié de 26 » ; le choix A s'éclaire. | Réponse A ! Vingt-six moins quatre, vingt-deux. La moitié, onze : c'est mon adversaire. Et onze plus quatre, quinze pour moi ! B ajoute quatre à la moitié, et C donne juste la moitié. |
| 02-commentaire | « 30 touches, 6 de plus : et moi ? ». | À toi : trente touches à nous deux, et six de plus pour moi. Combien en ai-je ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 57 — `probabilite_deux_etapes` — « Recenser les issues de deux épreuves »

### Paysage (≈ 1 min 30) — « Le tour du magicien »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite scène, un rideau rouge ; Tiago, chapeau et cape, fait disparaître une balle dans sa main. | Salut ! Tiago est magicien : il s'entraîne des heures pour que ses mains aillent plus vite que tes yeux. Mais ici, il n'y a pas de truc, que du hasard ! |
| 01-arbre | Une pièce, puis trois cartes retournées (rouge, bleue, verte) ; l'arbre se dessine : Pile, Face ; puis trois branches chacune. | Il lance une pièce : Pile ou Face. Puis il tire une carte au hasard : rouge, bleue ou verte. Je dessine un arbre. Pour Pile, trois branches. Pour Face, trois branches. |
| 02-compter | Les six bouts de l'arbre s'éclairent ; « 2 × 3 = 6 issues ». | Chaque chemin de l'arbre est une issue : un résultat possible. Deux fois trois, six issues. Elles ont toutes la même chance. |
| 03-chance | Le chemin « Pile, rouge » éclairé ; « 1 chance sur 6 ». | Obtenir Pile, puis la carte rouge ? Un seul chemin sur six : une chance sur six. |
| 04-question | Une pièce lancée deux fois ; « Pile, puis Pile ? ». Choix A « 1 chance sur 4 », B « 1 chance sur 2 », C « 1 chance sur 3 ». | Question ! Tiago lance une pièce deux fois. Quelle chance a-t-il d'obtenir deux fois Pile ? A : une chance sur quatre. B : une chance sur deux. C : une chance sur trois. Mets pause, et choisis ! |
| 04b-reponse | L'arbre : « Pile Pile », « Pile Face », « Face Pile », « Face Face » ; « 1 sur 4 » ; sous B : « un seul lancer » ; sous C : « Pile Face et Face Pile confondus » ; le choix A s'éclaire. | Réponse A ! Pile Pile, Pile Face, Face Pile, Face Face : quatre issues, et une seule avec deux fois Pile. B ne pense qu'à un seul lancer, et C confond Pile Face et Face Pile ! |
| 05-question | Deux paquets de cartes « 1, 2, 3, 4 » ; « une carte de chaque ; somme 5 ? ». Choix A « 1 chance sur 16 », B « 4 chances sur 8 », C « 4 chances sur 16 ». | Question ! Deux paquets, avec les cartes un, deux, trois et quatre. Tiago tire une carte au hasard dans chaque paquet, et il les ajoute. Quelle chance d'obtenir cinq ? A : une chance sur seize. B : quatre chances sur huit. C : quatre chances sur seize. Mets pause, et choisis ! |
| 05b-reponse | Le tableau 4 × 4 des sommes ; les quatre cases « 5 » s'éclairent : « 1 + 4 », « 2 + 3 », « 3 + 2 », « 4 + 1 » ; « 4 sur 16 » ; sous A : « une seule case comptée » ; sous B : « 4 + 4 cases » ; le choix C s'éclaire. | Réponse C ! Je fais un tableau : quatre fois quatre, seize cases. Cinq apparaît quatre fois : un plus quatre, deux plus trois, trois plus deux, quatre plus un. Quatre chances sur seize ! A ne compte qu'une case, et B ajoute quatre et quatre au lieu de multiplier ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. un arbre ou un tableau » ; « 2. je compte toutes les issues » ; « 3. je compte celles que je cherche » ; « 1 chance sur 4 ». | Avec deux épreuves, je fais un arbre ou un tableau. Je compte toutes les issues. Puis je compte celles que je cherche. Par exemple : une chance sur quatre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Pierre, feuille, ciseaux »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une clairière ; Ti Margo et un raton laveur, face à face, une main derrière le dos ; « pierre, feuille, ciseaux ». | Salut ! Je joue à pierre, feuille, ciseaux contre un raton laveur. Chacun choisit au hasard ! |
| 01-question | « égalité : le même signe ». Choix A « 1 chance sur 9 », B « 3 chances sur 9 », C « 1 chance sur 6 ». | Question ! Quelle est la chance de faire égalité, avec le même signe tous les deux ? A : une chance sur neuf. B : trois chances sur neuf. C : une chance sur six. Mets pause, et choisis ! |
| 01b-reponse | Le tableau 3 × 3 ; la diagonale s'éclaire ; « 3 × 3 = 9 issues » ; « 3 égalités » ; sous A : « une seule égalité » ; sous C : « 3 + 3 au lieu de 3 × 3 » ; le choix B s'éclaire. | Réponse B ! Trois fois trois, neuf issues. Deux pierres, deux feuilles ou deux ciseaux : trois chances sur neuf ! A ne compte qu'une égalité, et C ajoute au lieu de multiplier. |
| 02-commentaire | « et la chance que je gagne ? ». | À toi : et quelle est la chance que je gagne ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
