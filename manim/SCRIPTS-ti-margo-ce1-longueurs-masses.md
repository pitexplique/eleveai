# Ti Margo : fin du CE1, lot 3, longueurs + masses (11 micros), paysage + short, 02/12/2026

Suite de la fin du CE1 (`REPRISE-ti-margo-ce1-fin.md`). Le lot 3 couvre les 9 micros `ce1_longueur_*` (notion `longueur`)
et 2 micros de la notion `masse` : `ce1_masse_soupeser` et `ce1_masse_comparer`. Aucune n'a de vidéo.
Modèles suivis : le lot 1 (`SCRIPTS-ti-margo-ce1-nombres.md`) et le lot 2 (`SCRIPTS-ti-margo-ce1-fractions.md`), validés ;
les indices et le périmètre du coach (`lib/tutor-v4/questionBank/ce1/maths/longueur.bank.ts` et `masse.bank.ts`).

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL :
  cantonnière, cordonnier, plombier, électricienne, forgeron, paysagiste, potière, couturière, tresseuse, primeur, meunière.
  Filles et garçons. Aucun métier déjà pris aux lots 1 et 2. Aucun lieu nommé.
  Une seule touche réunionnaise, et elle est discrète : les feuilles de vacoa de la tresseuse (09).
- Périmètre du CE1 (BO 2024, repris du coach) : trois unités de longueur seulement, le mètre, le centimètre et le kilomètre (jamais dm ni mm) ;
  deux unités de masse, le gramme et le kilogramme (jamais de tonne). Pas de virgule : « 1 m 40 cm », « 1 kg 500 g ».
  Les relations : 1 m = 100 cm, 1 km = 1 000 m, 1 kg = 1 000 g. Pas de tableau de conversion.
- À l'écran, les unités s'écrivent « cm », « m », « km », « g », « kg » ; la voix dit le mot entier (« centimètres », « kilogrammes »).
- Chaque question a un dessin calme et grand : la règle graduée (le 0 bien visible), les objets à mesurer, la balance à deux plateaux.
- Les pièges suivent les indices du coach : le 0 de la règle n'est pas toujours au bord ; un objet qui ne part pas du 0 (on compte
  les centimètres entre les deux bouts) ; comparer les NOMBRES au lieu des longueurs (« 90 cm contre 1 m », « 900 g contre 1 kg ») ;
  le plus gros n'est pas toujours le plus lourd (le ballon rempli d'air) ; un kilo de plumes pèse un kilo ; vérifier que l'estimation
  est possible (un vase de 30 m, impossible).
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 33 questions, 11 A, 11 B, 11 C (vérifié par script) ;
  dans une paysage, jamais deux fois la même lettre ; les choix chiffrés ne sont jamais rangés dans l'ordre.
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.

État : ✅ VALIDÉ par Frédéric (« go » du 02/12/2026). Socle : 22 JSON, 165 WAV, instants, séries `margo-lm-ce1[-paysage]`, dessins `films/margo-dessins-ce1-mesures.js`.

Séries prévues : `margo-lm-ce1` (shorts) et `margo-lm-ce1-paysage`. YouTube : une paire par jour, du 14/02/2028 au 24/02/2028
(réservé dans `dates-youtube-reservees.md` le 02/12 ; du 04/02 au 13/02/2028, c'est la fin de la 6e, lot 2).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 01 | `ce1_longueur_unites` | unites | La route de la cantonnière | La corde à sauter | B, C · A | 14/02/2028 |
| 02 | `ce1_longueur_mesurer_cm_m` | mesurer | Le cuir du cordonnier | La gomme sur la règle | A, B · C | 15/02/2028 |
| 03 | `ce1_longueur_choisir_unite` | choisir-unite | Les tuyaux du plombier | Le panneau de la randonnée | C, A · B | 16/02/2028 |
| 04 | `ce1_longueur_convertir_simple` | convertir | Les câbles de l'électricienne | Ma taille sur la porte | B, A · C | 17/02/2028 |
| 05 | `ce1_longueur_comparer` | comparer | Les barres du forgeron | Le saut en longueur | A, C · B | 18/02/2028 |
| 06 | `ce1_longueur_references` | reperes | Le jardin du paysagiste | La porte de ma chambre | C, B · A | 19/02/2028 |
| 07 | `ce1_longueur_estimer` | estimer | Les vases de la potière | Le bus de l'école | B, C · A | 20/02/2028 |
| 08 | `ce1_longueur_tracer` | tracer | La craie de la couturière | Le mât du drapeau | A, B · C | 21/02/2028 |
| 09 | `ce1_longueur_defi` | defi | Les bandes de la tresseuse | La guirlande de la fête | C, A · B | 22/02/2028 |
| 10 | `ce1_masse_soupeser` | soupeser | La balance du primeur | La bascule du parc | A, C · B | 23/02/2028 |
| 11 | `ce1_masse_comparer` | masses | Les sacs de la meunière | Les courses de la semaine | B, A · C | 24/02/2028 |

---

# CE1 : les longueurs et les masses

## 01 — `ce1_longueur_unites` — « Le mètre, le centimètre, le kilomètre »

### Paysage (≈ 1 min 30) — « La route de la cantonnière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite route de campagne bordée d'herbe. Inès, la cantonnière, gilet orange, pousse une brouette ; un mètre pliant jaune dépasse de sa poche ; une borne blanche au bord de la route. | Salut ! Je suis avec Inès, la cantonnière. Elle entretient les routes. Pour son travail, elle mesure tout le temps ! |
| 01-cm | Inès mesure une petite fissure avec son mètre : « 3 cm » ; un doigt posé à côté, « 1 cm ». | Pour les petites choses, elle compte en centimètres. Un centimètre, c'est à peu près la largeur d'un doigt. |
| 02-m | Elle pose un plot orange, puis un autre, un grand pas plus loin : « 1 m ». | Pour les plus grandes longueurs, elle compte en mètres. Un mètre, c'est à peu près un grand pas. |
| 03-km | La borne en gros plan : « 1 km » ; au loin, les toits d'un village. « 1 km = 1 000 m ». | Et jusqu'au village ? C'est très long : je compte en kilomètres. Un kilomètre, c'est mille mètres ! |
| 04-question | Une chenille verte sur une feuille, en grand. Choix A « 3 km », B « 3 cm », C « 3 m ». | Question ! Combien mesure cette chenille ? A : trois kilomètres. B : trois centimètres. C : trois mètres. Mets pause, et choisis ! |
| 04b-reponse | La chenille s'éclaire, trois doigts à côté d'elle : « 3 cm ». | Réponse B ! Une chenille, c'est petit : trois centimètres. Trois mètres, c'est plus haut qu'une porte ! |
| 05-question | Inès sur son vélo au départ de la route ; le village suivant tout au loin. Choix A « 5 cm », B « 5 m », C « 5 km ». | Question ! Inès va à vélo jusqu'au village suivant. Quelle longueur ? A : cinq centimètres. B : cinq mètres. C : cinq kilomètres. Mets pause, et choisis ! |
| 05b-reponse | La route s'éclaire jusqu'à la borne « 5 km ». | Réponse C ! D'un village à l'autre, c'est loin : cinq kilomètres. Cinq mètres, c'est seulement cinq grands pas ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; trois lignes : un doigt « 1 cm », un grand pas « 1 m », une route « 1 km ». | Le centimètre, c'est petit, comme un doigt. Le mètre, c'est un grand pas. Le kilomètre, c'est très long. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La corde à sauter »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cour d'école ; Ti Margo déroule sa corde à sauter par terre. | Salut ! Je déroule ma corde à sauter. Elle est longue ! |
| 01-question | La corde à plat au sol. Choix A « 2 m », B « 2 km », C « 2 cm ». | Question ! Combien mesure ma corde ? A : deux mètres. B : deux kilomètres. C : deux centimètres. Mets pause, et choisis ! |
| 01b-reponse | Deux grands pas d'une copine le long de la corde : « 2 m ». | Réponse A ! Ma corde fait deux grands pas : deux mètres. Hop, je saute ! |
| 02-commentaire | Un crayon de couleur en grand ; « 15 ? ». | À toi : mon crayon mesure quinze… centimètres, mètres, ou kilomètres ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 02 — `ce1_longueur_mesurer_cm_m` — « Mesurer avec une règle »

### Paysage (≈ 1 min 30) — « Le cuir du cordonnier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite échoppe ; Malik, le cordonnier, tablier de cuir, petit marteau ; des chaussures en rangée ; des bandes de cuir et une règle graduée sur l'établi. | Salut ! Malik, le cordonnier, fabrique des sandales. Il doit mesurer des bandes de cuir. |
| 01-zero | La règle en très grand ; le 0 s'éclaire, un peu après le bord de la règle. | Pour mesurer, je pose le début de l'objet sur le zéro de la règle. Attention : le zéro n'est pas toujours tout au bord ! |
| 02-lire | Une bande posée du 0 au 9 ; son bout s'éclaire sur le 9 ; « 9 cm ». | Puis je lis le nombre au bout. Cette bande mesure neuf centimètres. |
| 03-pas-zero | Une autre bande posée du 2 au 7 ; les centimètres entre 2 et 7 s'éclairent un à un : « 1, 2, 3, 4, 5 » ; « 5 cm ». | Et si la bande ne part pas du zéro ? Elle va de deux à sept. Je compte les centimètres entre les deux : un, deux, trois, quatre, cinq. Cinq centimètres ! |
| 04-question | Une bande de cuir posée du 0 au 6 sur la règle. Choix A « 6 cm », B « 7 cm », C « 5 cm ». | Question ! Combien mesure cette bande ? A : six centimètres. B : sept centimètres. C : cinq centimètres. Mets pause, et choisis ! |
| 04b-reponse | Le bout de la bande s'éclaire sur le 6 ; « 6 cm ». | Réponse A ! Elle part du zéro et finit sur six : six centimètres. |
| 05-question | Une lanière posée du 3 au 8 sur la règle. Choix A « 8 cm », B « 5 cm », C « 11 cm ». | Question ! Cette lanière part du trois et finit sur le huit. Combien mesure-t-elle ? A : huit centimètres. B : cinq centimètres. C : onze centimètres. Mets pause, et choisis ! |
| 05b-reponse | Les centimètres entre 3 et 8 s'éclairent un à un : « 1, 2, 3, 4, 5 » ; « 5 cm ». | Réponse B ! Elle ne part pas du zéro. Je compte les centimètres de trois à huit : cinq. Huit, c'était le piège ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; la règle, le 0 éclairé ; « début sur le 0 » ; « sinon, je compte les cm ». | Je pose le début de l'objet sur le zéro, et je lis le nombre au bout. Sinon, je compte les centimètres entre les deux bouts. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La gomme sur la règle »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le bureau de Ti Margo ; une gomme posée sur une règle, du 1 au 4. | Salut ! Je mesure ma gomme. Oups, je l'ai posée sur le un, pas sur le zéro ! |
| 01-question | La gomme du 1 au 4, en grand. Choix A « 4 cm », B « 5 cm », C « 3 cm ». | Question ! Combien mesure ma gomme ? A : quatre centimètres. B : cinq centimètres. C : trois centimètres. Mets pause, et choisis ! |
| 01b-reponse | Les centimètres entre 1 et 4 s'éclairent : « 1, 2, 3 » ; « 3 cm ». | Réponse C ! De un à quatre, je compte : un, deux, trois. Trois centimètres ! |
| 02-commentaire | Un crayon posé du 0 au 12 sur la règle ; « ? ». | À toi : mon crayon va du zéro au douze. Combien mesure-t-il ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 03 — `ce1_longueur_choisir_unite` — « Choisir la bonne unité »

### Paysage (≈ 1 min 30) — « Les tuyaux du plombier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de bains en travaux ; Hugo, le plombier, caisse à outils rouge, clé à molette ; un long tuyau par terre, une petite vis dans sa main ; sa camionnette par la fenêtre. | Salut ! Hugo, le plombier, répare une salle de bains. Il mesure plein de choses. Mais avec quelle unité ? |
| 01-cm | La vis en grand, posée sur une règle : « 2 cm » ; « tient sur une règle : cm ». | Une petite vis tient sur une règle : je la mesure en centimètres. |
| 02-m | Le tuyau déroulé le long du mur : « 3 m » ; « grand comme une pièce : m ». | Un tuyau aussi long que la pièce : je le mesure en mètres. |
| 03-km | La camionnette sur la route du magasin : « 8 km » ; « il faut une voiture : km ». | Et la route jusqu'au magasin ? Il faut la camionnette : je la mesure en kilomètres. |
| 04-question | Un long couloir, Hugo au bout avec son mètre ruban. Choix A « cm », B « km », C « m ». | Question ! Hugo mesure le long couloir de la maison. Quelle unité choisit-il ? A : le centimètre. B : le kilomètre. C : le mètre. Mets pause, et choisis ! |
| 04b-reponse | Le couloir s'éclaire, avec des grands pas : « 6 m ». | Réponse C ! Un couloir, c'est plusieurs grands pas : six mètres. |
| 05-question | Un petit joint rond dans la main d'Hugo, en gros plan. Choix A « cm », B « m », C « km ». | Question ! Et ce petit joint, dans sa main ? A : le centimètre. B : le mètre. C : le kilomètre. Mets pause, et choisis ! |
| 05b-reponse | Le joint posé sur la règle : « 2 cm ». | Réponse A ! Il tient sur une règle : deux centimètres. |
| 06-appris | « Ce que tu as appris », en haut, centré ; trois cases : une règle « cm », une pièce « m », une voiture « km ». | Si ça tient sur une règle : le centimètre. Grand comme une pièce : le mètre. S'il faut une voiture : le kilomètre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le panneau de la randonnée »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sentier de montagne ; Ti Margo, sac à dos, devant un panneau en bois en forme de flèche : « 4 ». | Salut ! Je pars en randonnée avec papa. Le panneau dit quatre… mais quatre quoi ? |
| 01-question | Le panneau, le sentier qui monte jusqu'au sommet. Choix A « 4 cm », B « 4 km », C « 4 m ». | Question ! Le sentier jusqu'au sommet mesure… A : quatre centimètres. B : quatre kilomètres. C : quatre mètres. Mets pause, et choisis ! |
| 01b-reponse | Le panneau complet : « 4 km » ; le sentier serpente jusqu'en haut. | Réponse B ! Jusqu'au sommet, c'est long : quatre kilomètres. Courage ! |
| 02-commentaire | Un petit caillou sorti de la chaussure ; « 1 ? ». | À toi : le caillou dans ma chaussure mesure un… centimètre, mètre, ou kilomètre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 04 — `ce1_longueur_convertir_simple` — « 1 m = 100 cm, 1 km = 1 000 m »

### Paysage (≈ 1 min 30) — « Les câbles de l'électricienne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une maison en construction ; Chloé, l'électricienne, casque blanc et ceinture d'outils ; des rouleaux de câble ; un mètre ruban. | Salut ! Chloé, l'électricienne, pose des câbles dans une maison neuve. Elle compte en mètres, et aussi en centimètres. |
| 01-m-cm | Le mètre ruban déroulé sur 1 m ; les graduations 10, 20… 100 s'éclairent ; « 1 m = 100 cm ». | Dans un mètre, il y a cent centimètres. Un mètre égale cent centimètres. |
| 02-plusieurs | 3 câbles de 1 m bout à bout ; « 100, 200, 300 » ; « 3 m = 300 cm ». | Trois mètres ? Je compte de cent en cent : cent, deux cents, trois cents. Trois mètres, c'est trois cents centimètres. |
| 03-km | Une route avec des bornes ; « 1 km = 1 000 m ». | Et le kilomètre ? Kilo veut dire mille : un kilomètre égale mille mètres. |
| 04-question | Deux câbles de 1 m côte à côte : « 2 m ». Choix A « 20 cm », B « 200 cm », C « 2 cm ». | Question ! Chloé a un câble de deux mètres. Combien de centimètres ? A : vingt centimètres. B : deux cents centimètres. C : deux centimètres. Mets pause, et choisis ! |
| 04b-reponse | « 100 + 100 = 200 » ; « 2 m = 200 cm ». | Réponse B ! Cent, deux cents. Deux mètres, c'est deux cents centimètres. |
| 05-question | Un câble : un morceau de 1 m, puis un morceau de 40 cm ; « 1 m 40 cm ». Choix A « 140 cm », B « 41 cm », C « 104 cm ». | Question ! Un câble mesure un mètre et quarante centimètres. Combien de centimètres en tout ? A : cent quarante centimètres. B : quarante et un centimètres. C : cent quatre centimètres. Mets pause, et choisis ! |
| 05b-reponse | « 100 cm + 40 cm = 140 cm ». | Réponse A ! Un mètre, c'est cent centimètres. Cent plus quarante, cent quarante. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1 m = 100 cm » ; « 1 km = 1 000 m ». | Un mètre, c'est cent centimètres. Un kilomètre, c'est mille mètres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Ma taille sur la porte »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo dos à une porte ; maman trace un petit trait au crayon au-dessus de sa tête : « 1 m 20 cm ». | Salut ! Maman me mesure contre la porte : un mètre et vingt centimètres ! |
| 01-question | Le trait sur la porte, en grand. Choix A « 120 m », B « 12 cm », C « 120 cm ». | Question ! Combien de centimètres ? A : cent vingt mètres. B : douze centimètres. C : cent vingt centimètres. Mets pause, et choisis ! |
| 01b-reponse | « 100 cm + 20 cm = 120 cm ». | Réponse C ! Un mètre, cent centimètres. Plus vingt : cent vingt centimètres. J'ai grandi ! |
| 02-commentaire | « 4 m = ? cm ». | À toi : quatre mètres, c'est combien de centimètres ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 05 — `ce1_longueur_comparer` — « Comparer des longueurs »

### Paysage (≈ 1 min 30) — « Les barres du forgeron »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forge, le feu orange, l'enclume ; Bastien, le forgeron, grand tablier de cuir et gants ; des barres de fer sur un râtelier, une étiquette sur chacune. | Salut ! Bastien, le forgeron, fabrique un portail. Il cherche la barre de fer la plus longue. |
| 01-meme-unite | Deux barres, l'une au-dessus de l'autre : « 3 m » et « 5 m » ; la plus longue s'éclaire. | Quand les deux longueurs ont la même unité, je compare les nombres. Cinq mètres, c'est plus long que trois mètres. |
| 02-piege | Deux barres : « 90 cm » et « 1 m » ; le 90 écrit en gros ; un « ? ». | Mais attention ! Quatre-vingt-dix centimètres, ou un mètre ? Quatre-vingt-dix, c'est plus grand que un… et pourtant ! |
| 03-convertir | « 1 m = 100 cm » ; les deux barres côte à côte : celle de 100 cm dépasse ; « 100 cm > 90 cm ». | Je mets tout en centimètres. Un mètre, c'est cent centimètres. Cent, c'est plus que quatre-vingt-dix : la barre d'un mètre est la plus longue ! |
| 04-question | Trois barres dessinées à la bonne taille : A « 7 m », B « 2 m », C « 4 m ». | Question ! Quelle barre est la plus longue ? A : sept mètres. B : deux mètres. C : quatre mètres. Mets pause, et choisis ! |
| 04b-reponse | La barre A s'éclaire. | Réponse A ! Même unité : je compare les nombres. Sept est le plus grand. |
| 05-question | Deux barres : « 95 cm » et « 1 m ». Choix A « 95 cm », B « pareil », C « 1 m ». | Question ! Quelle barre est la plus longue ? A : quatre-vingt-quinze centimètres. B : pareil. C : un mètre. Mets pause, et choisis ! |
| 05b-reponse | « 1 m = 100 cm » ; « 100 cm > 95 cm » ; la barre C s'éclaire. | Réponse C ! Un mètre, c'est cent centimètres. Cent, c'est plus que quatre-vingt-quinze. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « même unité : je compare les nombres » ; « 1 m = 100 cm ». | Pour comparer deux longueurs, je les écris d'abord dans la même unité. Puis je compare les nombres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le saut en longueur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le bac à sable du stade ; deux traces de saut avec un petit drapeau chacune : Léo « 2 m », Ti Margo « 150 cm ». | Salut ! Au saut en longueur, Léo a sauté deux mètres. Moi, cent cinquante centimètres ! |
| 01-question | Les deux drapeaux. Choix A « Ti Margo », B « Léo », C « pareil ». | Question ! Qui a sauté le plus loin ? A : Ti Margo. B : Léo. C : pareil. Mets pause, et choisis ! |
| 01b-reponse | « 2 m = 200 cm » ; « 200 cm > 150 cm » ; le drapeau de Léo s'éclaire. | Réponse B ! Deux mètres, c'est deux cents centimètres. Deux cents, c'est plus que cent cinquante. Bravo Léo ! |
| 02-commentaire | « 3 m » et « 250 cm » ; « ? ». | À toi : trois mètres, ou deux cent cinquante centimètres : quel est le plus long ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 06 — `ce1_longueur_references` — « Mes repères de longueur »

### Paysage (≈ 1 min 30) — « Le jardin du paysagiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand jardin à aménager, des plantes en pots ; Lucas, le paysagiste, bottes et chapeau ; son mètre ruban est resté dans le camion. | Salut ! Lucas, le paysagiste, prépare un jardin. Oh non, il a oublié son mètre dans le camion ! |
| 01-doigt | Un doigt posé à côté d'une petite pousse : « 1 cm ». | Pas grave : il a des repères ! La largeur d'un doigt, c'est à peu près un centimètre. |
| 02-pas | Lucas fait un grand pas entre deux piquets : « 1 m ». | Un grand pas d'adulte, c'est à peu près un mètre. |
| 03-porte | La porte de la cabane de jardin, Lucas à côté : « 2 m ». | Et une porte, c'est à peu près deux mètres de haut. |
| 04-question | Lucas plante des fleurs ; sa main posée à plat entre deux fleurs. Choix A « 1 m », B « 1 cm », C « 10 cm ». | Question ! Lucas laisse une main entre deux fleurs. À peu près combien ? A : un mètre. B : un centimètre. C : dix centimètres. Mets pause, et choisis ! |
| 04b-reponse | La main entre les fleurs : « à peu près 10 cm ». | Réponse C ! Une main, c'est à peu près dix centimètres. Un centimètre, c'est seulement un doigt. |
| 05-question | Lucas fait 5 grands pas le long d'une allée. Choix A « 5 cm », B « 5 m », C « 50 m ». | Question ! L'allée fait cinq grands pas. À peu près combien mesure-t-elle ? A : cinq centimètres. B : cinq mètres. C : cinquante mètres. Mets pause, et choisis ! |
| 05b-reponse | Les 5 pas s'éclairent un à un : « 1, 2, 3, 4, 5 » ; « à peu près 5 m ». | Réponse B ! Un grand pas, un mètre. Cinq grands pas : à peu près cinq mètres. |
| 06-appris | « Ce que tu as appris », en haut, centré ; quatre repères : un doigt « 1 cm », une main « 10 cm », un grand pas « 1 m », une porte « 2 m ». | Mes repères : un doigt, un centimètre. Une main, dix centimètres. Un grand pas, un mètre. Une porte, deux mètres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La porte de ma chambre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo devant la porte de sa chambre, bien plus haute que lui. | Salut ! Je suis devant la porte de ma chambre. Elle est bien plus haute que moi ! |
| 01-question | La porte en entier. Choix A « 2 m », B « 20 m », C « 2 cm ». | Question ! À peu près combien mesure-t-elle de haut ? A : deux mètres. B : vingt mètres. C : deux centimètres. Mets pause, et choisis ! |
| 01b-reponse | Papa passe sous la porte, de justesse ; « à peu près 2 m ». | Réponse A ! Une porte, c'est à peu près deux mètres. Papa passe dessous de justesse ! |
| 02-commentaire | Une main d'enfant en grand ; « ? ». | À toi : la largeur de ta main, c'est à peu près combien ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 07 — `ce1_longueur_estimer` — « Estimer une longueur »

### Paysage (≈ 1 min 30) — « Les vases de la potière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de poterie ; Awa, la potière, mains pleines d'argile, son tour qui tourne ; des bols, des vases et une grande jarre sur les étagères. | Salut ! Awa, la potière, fabrique des bols et des vases. Sans règle, je devine leur taille ! |
| 01-estimer | Un bol à côté de la main d'Awa : « à peu près 10 cm ». | Estimer, c'est trouver à peu près, sans mesurer. Ce bol fait à peu près une main : dix centimètres. |
| 02-jarre | La grande jarre à côté d'Awa, à hauteur de sa taille : « à peu près 1 m ». | La grande jarre arrive à la taille d'Awa : à peu près un mètre. |
| 03-possible | Une phrase « Ce vase mesure 30 m. », barrée d'une croix rouge douce ; une maison à côté, plus petite que le vase. | Je vérifie toujours : est-ce possible ? Un vase de trente mètres, plus haut qu'une maison ? Impossible ! |
| 04-question | Une tasse sur l'étagère, en grand. Choix A « 1 m », B « 8 cm », C « 8 m ». | Question ! À peu près combien mesure cette tasse de haut ? A : un mètre. B : huit centimètres. C : huit mètres. Mets pause, et choisis ! |
| 04b-reponse | La tasse à côté de la main d'Awa : « à peu près 8 cm ». | Réponse B ! Une tasse, c'est plus petit qu'une main : à peu près huit centimètres. |
| 05-question | La grande table de travail d'Awa, couverte d'argile. Choix A « 2 cm », B « 20 m », C « 2 m ». | Question ! Et la longueur de sa grande table ? A : deux centimètres. B : vingt mètres. C : deux mètres. Mets pause, et choisis ! |
| 05b-reponse | Deux grands pas le long de la table : « à peu près 2 m ». | Réponse C ! La table fait deux grands pas : à peu près deux mètres. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « estimer = à peu près » ; « est-ce possible ? ». | Estimer, c'est trouver à peu près, avec mes repères. Puis je vérifie : est-ce possible ? |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le bus de l'école »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un bus scolaire jaune arrive devant l'école ; Ti Margo sur le trottoir. | Salut ! Mon bus arrive à l'école. Il est long ! |
| 01-question | Le bus en entier, de profil. Choix A « 12 m », B « 12 cm », C « 12 km ». | Question ! À peu près combien mesure le bus ? A : douze mètres. B : douze centimètres. C : douze kilomètres. Mets pause, et choisis ! |
| 01b-reponse | 12 grands pas le long du bus : « à peu près 12 m ». | Réponse A ! Douze grands pas : à peu près douze mètres. Douze kilomètres ? Impossible ! |
| 02-commentaire | Une cuillère en grand ; « ? ». | À toi : à peu près combien mesure une cuillère ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 08 — `ce1_longueur_tracer` — « Tracer un segment »

### Paysage (≈ 1 min 30) — « La craie de la couturière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de couture, des rouleaux de tissu colorés ; Rose, la couturière, mètre ruban autour du cou ; une craie plate et une règle posées sur un tissu bleu. | Salut ! Rose, la couturière, trace des traits sur le tissu avant de couper. |
| 01-point-zero | La règle posée sur le tissu ; un point de craie apparaît en face du 0. | Pour tracer un trait de huit centimètres, je pose la règle. Je fais un point en face du zéro. |
| 02-point-huit | Un deuxième point apparaît en face du 8. | Puis un point en face du huit. |
| 03-relier | La craie relie les deux points le long de la règle ; « 8 cm ». | Je relie les deux points, bien le long de la règle. Mon trait mesure huit centimètres ! |
| 04-question | Trois traits de craie sur des règles : A du 0 au 6, B du 1 au 6, C du 0 au 7. | Question ! Rose veut un trait de six centimètres. Quel trait est juste ? A : du zéro au six. B : du un au six. C : du zéro au sept. Mets pause, et choisis ! |
| 04b-reponse | Le trait A s'éclaire ; « 6 cm ». | Réponse A ! Il part du zéro et s'arrête sur le six. Le B part du un : il ne fait que cinq centimètres. |
| 05-question | La règle, un premier point de craie sur le 2 ; « 4 cm ». Choix A « sur le 4 », B « sur le 6 », C « sur le 2 ». | Question ! Rose part du deux. Elle veut un trait de quatre centimètres. Où fait-elle le deuxième point ? A : sur le quatre. B : sur le six. C : sur le deux. Mets pause, et choisis ! |
| 05b-reponse | Les centimètres de 2 à 6 s'éclairent un à un : « 1, 2, 3, 4 » ; le point sur le 6 ; « 2 + 4 = 6 ». | Réponse B ! Du deux, j'avance de quatre centimètres : trois, quatre, cinq, six. Le point va sur le six. |
| 06-appris | « Ce que tu as appris », en haut, centré ; trois étapes : un point sur le 0, un point sur la longueur, je relie. | Pour tracer, je fais un point sur le zéro, un point sur la longueur voulue, puis je relie le long de la règle. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le mât du drapeau »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le bureau de Ti Margo, une feuille, une règle, un crayon ; un drapeau dessiné sans son mât ; « 10 cm ». | Salut ! Je dessine un drapeau. Pour le mât, il me faut un trait de dix centimètres. |
| 01-question | La règle sur la feuille, un premier point sur le 0. Choix A « sur le 9 », B « sur le 11 », C « sur le 10 ». | Question ! Mon premier point est sur le zéro. Où je mets le deuxième ? A : sur le neuf. B : sur le onze. C : sur le dix. Mets pause, et choisis ! |
| 01b-reponse | Le trait du 0 au 10 ; « 10 cm » ; le drapeau flotte en haut du mât. | Réponse C ! Du zéro au dix : dix centimètres. Mon drapeau est prêt ! |
| 02-commentaire | Une règle, un premier point sur le 3 ; « 5 cm » ; « ? ». | À toi : je pars du trois, pour un trait de cinq centimètres. Où va le deuxième point ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 09 — `ce1_longueur_defi` — « Défi des longueurs »

### Paysage (≈ 1 min 30) — « Les bandes de la tresseuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier lumineux ; Marie, la tresseuse, assise, tresse un panier ; de longues bandes de feuilles de vacoa séchées à côté d'elle. | Salut ! Marie tresse des paniers en feuilles de vacoa. Elle a un défi pour moi ! |
| 01-defi | Une bande « 1 m » ; des ciseaux ; des morceaux de « 25 cm ». | Elle a une bande d'un mètre. Elle la coupe en morceaux de vingt-cinq centimètres. Combien de morceaux ? |
| 02-calcul | « 1 m = 100 cm » ; 4 morceaux s'alignent : « 25, 50, 75, 100 ». | Un mètre, c'est cent centimètres. Vingt-cinq, cinquante, soixante-quinze, cent : quatre morceaux ! |
| 03-astuce | « 1 m = 100 cm » en gros, au centre. | Mon astuce : je mets les mètres en centimètres. Après, je calcule. |
| 04-question | Une bande « 1 m » ; Marie en coupe un morceau de « 30 cm ». Choix A « 30 cm », B « 130 cm », C « 70 cm ». | Question ! Marie coupe trente centimètres dans une bande d'un mètre. Combien reste-t-il ? A : trente centimètres. B : cent trente centimètres. C : soixante-dix centimètres. Mets pause, et choisis ! |
| 04b-reponse | « 100 − 30 = 70 » ; le morceau qui reste s'éclaire : « 70 cm ». | Réponse C ! Un mètre, c'est cent centimètres. Cent moins trente, soixante-dix. |
| 05-question | Deux bandes posées bout à bout : « 60 cm » et « 40 cm ». Choix A « 1 m », B « 2 m », C « 20 cm ». | Question ! Marie met bout à bout deux bandes : soixante centimètres et quarante centimètres. Quelle longueur en tout ? A : un mètre. B : deux mètres. C : vingt centimètres. Mets pause, et choisis ! |
| 05b-reponse | « 60 + 40 = 100 » ; « 100 cm = 1 m ». | Réponse A ! Soixante plus quarante, cent centimètres. Et cent centimètres, c'est un mètre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1 m = 100 cm » ; « tout dans la même unité, puis je calcule ». | Pour un défi de longueurs, je mets tout dans la même unité. Puis je calcule. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La guirlande de la fête »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo sur un tabouret accroche une guirlande au-dessus d'une porte ; « 2 m » sur le rouleau ; « 150 cm » accrochés. | Salut ! J'ai une guirlande de deux mètres. J'en accroche cent cinquante centimètres au-dessus de la porte. |
| 01-question | Le bout de guirlande qui pend, en grand. Choix A « 150 cm », B « 50 cm », C « 1 m ». | Question ! Combien de guirlande me reste-t-il ? A : cent cinquante centimètres. B : cinquante centimètres. C : un mètre. Mets pause, et choisis ! |
| 01b-reponse | « 2 m = 200 cm » ; « 200 − 150 = 50 » ; « 50 cm ». | Réponse B ! Deux mètres, c'est deux cents centimètres. Deux cents moins cent cinquante : cinquante centimètres. |
| 02-commentaire | Une bande « 1 m » coupée en morceaux de « 50 cm » ; « ? ». | À toi : combien de morceaux de cinquante centimètres dans un mètre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 10 — `ce1_masse_soupeser` — « Trouver le plus lourd »

### Paysage (≈ 1 min 30) — « La balance du primeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un étal de marché sous une bâche rayée, des cagettes de fruits et de légumes ; Tom, le primeur, tablier vert ; une balance à deux plateaux. | Salut ! Tom, le primeur, vend des fruits et des légumes. Aujourd'hui, il m'apprend à trouver le plus lourd. |
| 01-soupeser | Tom tient un melon dans une main, une prune dans l'autre ; la main du melon descend un peu. | D'abord, on soupèse : un objet dans chaque main. Celui qui tire le plus sur la main est le plus lourd. |
| 02-balance | Le melon et la prune sur les plateaux ; le plateau du melon descend ; une flèche vers le bas. | Avec une balance, c'est plus sûr. Le plateau qui descend porte le plus lourd. |
| 03-pareil | Deux sacs de pommes sur les plateaux, à la même hauteur ; « pareil ». | Et si les plateaux restent à la même hauteur ? Les deux pèsent pareil ! |
| 04-question | La balance : un ananas à gauche, plateau en bas ; une banane à droite, plateau en haut. Choix A « l'ananas », B « la banane », C « pareil ». | Question ! Sur la balance, qui est le plus lourd ? A : l'ananas. B : la banane. C : pareil. Mets pause, et choisis ! |
| 04b-reponse | Le plateau de l'ananas s'éclaire, en bas. | Réponse A ! Le plateau de l'ananas descend : l'ananas est le plus lourd. |
| 05-question | Un gros ballon gonflé à côté d'une petite pomme de terre. Choix A « le ballon », B « pareil », C « la pomme de terre ». | Question ! Un gros ballon, ou une petite pomme de terre : qui est le plus lourd ? A : le ballon. B : pareil. C : la pomme de terre. Mets pause, et choisis ! |
| 05b-reponse | Sur la balance, le plateau de la pomme de terre descend ; le ballon reste en haut. | Réponse C ! Le ballon est gros, mais il est rempli d'air, et l'air ne pèse presque rien. Le plus gros n'est pas toujours le plus lourd ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; une main qui descend, un plateau qui descend ; « le plus gros n'est pas toujours le plus lourd ». | Pour trouver le plus lourd, je soupèse, ou je prends une balance : le plateau qui descend porte le plus lourd. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La bascule du parc »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc ; une bascule ; Ti Margo d'un côté, sa grande sœur de l'autre ; le côté de la sœur reste en bas. | Salut ! Je joue à la bascule avec ma grande sœur. Son côté reste en bas ! |
| 01-question | La bascule penchée, en grand. Choix A « moi », B « ma sœur », C « pareil ». | Question ! Qui est le plus lourd ? A : moi. B : ma sœur. C : pareil. Mets pause, et choisis ! |
| 01b-reponse | Le côté de la sœur s'éclaire, en bas. | Réponse B ! Le côté qui descend porte le plus lourd : ma sœur. Comme une balance ! |
| 02-commentaire | Une balance : un gros livre sur un plateau, une plume sur l'autre ; « ? ». | À toi : un livre et une plume sur une balance. Quel plateau descend ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 11 — `ce1_masse_comparer` — « Comparer des masses »

### Paysage (≈ 1 min 30) — « Les sacs de la meunière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un moulin à grain, un peu de farine dans l'air ; Zoé, la meunière, foulard sur les cheveux ; des sacs de farine étiquetés ; une balance à deux plateaux. | Salut ! Zoé, la meunière, remplit des sacs de farine. Elle doit comparer leurs masses. |
| 01-meme-unite | Deux sacs : « 3 kg » et « 5 kg » ; le sac de 5 kg s'éclaire. | Quand les deux masses ont la même unité, je compare les nombres. Cinq kilogrammes, c'est plus lourd que trois kilogrammes. |
| 02-piege | Un sac « 1 kg », un sachet « 900 g » ; le 900 écrit en gros ; un « ? ». | Mais attention ! Un kilogramme, ou neuf cents grammes ? Neuf cents, c'est un grand nombre… et pourtant ! |
| 03-convertir | « 1 kg = 1 000 g » ; « 1 000 g > 900 g » ; sur la balance, le sac de 1 kg descend. | Je mets tout en grammes. Un kilogramme, c'est mille grammes. Mille, c'est plus que neuf cents : le sac d'un kilogramme est le plus lourd ! |
| 04-question | Trois sacs : A « 2 kg », B « 6 kg », C « 4 kg ». | Question ! Quel sac est le plus lourd ? A : deux kilogrammes. B : six kilogrammes. C : quatre kilogrammes. Mets pause, et choisis ! |
| 04b-reponse | Le sac B s'éclaire. | Réponse B ! Même unité : je compare les nombres. Six est le plus grand. |
| 05-question | Un petit sac de farine « 1 kg » et un gros sac de plumes « 1 kg ». Choix A « pareil », B « la farine », C « les plumes ». | Question ! Un kilogramme de farine, ou un kilogramme de plumes : qui est le plus lourd ? A : pareil. B : la farine. C : les plumes. Mets pause, et choisis ! |
| 05b-reponse | Les deux sacs sur la balance, plateaux à la même hauteur ; « 1 kg = 1 kg ». | Réponse A ! Un kilogramme, c'est un kilogramme. Le sac de plumes est plus gros, mais il pèse pareil ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « même unité : je compare les nombres » ; « 1 kg = 1 000 g ». | Pour comparer deux masses, je les écris dans la même unité. Un kilogramme, c'est mille grammes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les courses de la semaine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cuisine ; Ti Margo range les courses : un paquet de riz « 1 kg » et une boîte de biscuits « 800 g ». | Salut ! Je range les courses : un paquet de riz d'un kilogramme, et des biscuits de huit cents grammes. |
| 01-question | Le riz et les biscuits côte à côte. Choix A « les biscuits », B « pareil », C « le riz ». | Question ! Qui est le plus lourd ? A : les biscuits. B : pareil. C : le riz. Mets pause, et choisis ! |
| 01b-reponse | « 1 kg = 1 000 g » ; « 1 000 g > 800 g » ; le riz s'éclaire. | Réponse C ! Un kilogramme, c'est mille grammes. Mille, c'est plus que huit cents : le riz est le plus lourd ! |
| 02-commentaire | « 2 kg » et « 1 500 g » ; « ? ». | À toi : deux kilogrammes, ou mille cinq cents grammes : quel est le plus lourd ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
