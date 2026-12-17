# Ti Margo : fin du CM2, lot 9, droites et angles (12 micros), paysage + short, 17/12/2026

Plan : `manim/REPRISE-ti-margo-cm2-fin.md` (lot 9, n° 75 à 86). Micros, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm2/microSkills.ts`, les droites
d'abord : `droite_reconnaitre`, `droite_parallele`, `droite_perpendiculaire`, `droite_tracer`, `droite_defi`, `angle_reconnaitre`, `angle_droit`,
`angle_notation`, `angle_comparer_sans_mesure`, `angle_somme_multiple`, `angle_type`, `angle_defi`. `angle_mesurer` (rapporteur) est masqué au coach du CM2 : pas de film.
Périmètre et pièges : banques du coach `droites.bank.ts`, `angles.bank.ts`, `angles-sans-mesure.bank.ts` (CM2). ⛔ Aucun rapporteur, aucune mesure d'angle :
le repère est l'angle droit (coin de feuille, équerre). Le seul nombre de degrés à retenir est « 90° », dans l'épisode 81, comme au programme
(« 180° » et « 45° » n'y sont que des mauvais choix).

Règles suivies (les mêmes qu'aux lots 1 à 8) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, et la question vient de son travail. Métiers aux noms COURANTS : dessinatrice de
  bandes dessinées, conducteur de tramway, livreur de pizzas, maîtresse d'école, directrice de supermarché, danseuse, installateur de cuisines, pilote
  d'avion, styliste, agent de sécurité, dentiste, chef de gare (6 femmes, 6 hommes). Grep du 17/12 sur les autres `manim/SCRIPTS-ti-margo-*.md` :
  aucun de ces métiers n'a déjà son épisode. Aucun lieu nommé dans les paysages.
- Shorts : sport (slackline, barres parallèles, rugby, balle au prisonnier, course en ville, but de foot, snowboard), nature (homard, Grande Ourse,
  héron, albatros), objet (éolienne). Aucune touche réunionnaise dans ce lot.
- Les points ne s'appellent jamais A, B ni C dans les questions : ces lettres sont celles des réponses.
- Notations à l'écran : segment [EF], demi-droite [EF), droite (EF) ; un angle s'écrit avec trois lettres et un chapeau. La voix dit les lettres une à une.
- Compte à rebours de 8 s, barre visible. 36 questions : 12 A, 12 B, 12 C ; dans un épisode, jamais deux fois la même lettre ; les choix chiffrés
  jamais rangés dans l'ordre ; chaque mauvais choix est une vraie erreur d'élève.
- Ceinture blanche. Chaque nombre dit est écrit à l'écran au moment où il est dit ; jamais le résultat avant la réponse.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Dessins de géométrie JUSTES : deux droites dites parallèles le sont vraiment, un angle dit droit fait 90° au pixel, un angle dit obtus ou aigu
  s'écarte d'au moins 20° de l'angle droit ; l'équerre et le coin de feuille sont posés sommet contre sommet. Les titres et étiquettes ne cachent
  jamais un sommet.
- Leçons des lots passés : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; tableau du résumé rempli dès la première phrase.

État : voix écrites le 17/12/2026 ; « Go avec 2 retouches » de Frédéric le 17/12 (80 short, question ; 86 paysage, « du côté le plus court »), retouches faites, voix enregistrées. Aucun film avant l'ordre du chef.

Séries prévues : `margo-da-cm2` (shorts) et `margo-da-cm2-paysage`. YouTube : une paire par jour, du 21/02/2029 au 04/03/2029 (RÉSERVÉ le 17/12, après le go).
Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 75 à 86.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 75 | `droite_reconnaitre` | droite-segment | Les traits de la dessinatrice | La slackline | B, C · A | 21/02/2029 |
| 76 | `droite_parallele` | paralleles | Les rails du conducteur de tramway | Les barres parallèles | A, B · C | 22/02/2029 |
| 77 | `droite_perpendiculaire` | perpendiculaires | Les rues du livreur de pizzas | Les poteaux de rugby | C, A · B | 23/02/2029 |
| 78 | `droite_tracer` | tracer-droites | La marelle de la maîtresse | La balle au prisonnier | B, A · C | 24/02/2029 |
| 79 | `droite_defi` | droites-defi | Les allées de la directrice de supermarché | La course en ville | C, B · A | 25/02/2029 |
| 80 | `angle_reconnaitre` | angle | Les pas de la danseuse | La pince du homard | A, C · B | 26/02/2029 |
| 81 | `angle_droit` | angle-droit | Les meubles de l'installateur de cuisines | Le but en branches | B, C · A | 27/02/2029 |
| 82 | `angle_notation` | nommer-angle | Les virages du pilote d'avion | La Grande Ourse | C, A · B | 28/02/2029 |
| 83 | `angle_comparer_sans_mesure` | comparer-angles | Les cols de la styliste | Le héron et l'oisillon | A, B · C | 01/03/2029 |
| 84 | `angle_somme_multiple` | ajouter-angles | Les caméras de l'agent de sécurité | Le snowboard | C, B · A | 02/03/2029 |
| 85 | `angle_type` | aigu-obtus-plat | Le fauteuil de la dentiste | L'albatros | B, A · C | 03/03/2029 |
| 86 | `angle_defi` | angles-defi | L'horloge du chef de gare | L'éolienne | A, C · B | 04/03/2029 |

---

## 75 — `droite_reconnaitre` — « Reconnaître des droites, segments et demi-droites »

### Paysage (≈ 1 min 45) — « Les traits de la dessinatrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table à dessin ; Mei, crayon derrière l'oreille, dessine une planche de bande dessinée : une maison, un soleil, l'horizon. | Salut ! Mei est dessinatrice de bandes dessinées. Dans sa case, il y a des traits droits partout ! |
| 01-segment | Le bord du toit s'éclaire, ses deux bouts E et F marqués ; « segment [EF] » ; « 2 extrémités ». | Le bord du toit commence au point E et s'arrête au point F. C'est un segment : il a deux extrémités, et je peux mesurer sa longueur. |
| 02-demi-droite | Un rayon part du soleil, point E, passe par F, et sort de la case ; « demi-droite [EF) » ; « 1 origine ». | Ce trait-là part du point E, passe par F, et continue sans fin. C'est une demi-droite : elle a une seule origine. |
| 03-droite | La ligne d'horizon traverse la case et dépasse des deux côtés ; « droite (EF) » ; « sans fin des 2 côtés ». | Et l'horizon du dessin ? Il continue sans fin des deux côtés : c'est une droite. Je n'en dessine jamais qu'un morceau ! |
| 04-question | Le faisceau d'un phare dessiné : il part du point S, passe par T, et sort de la case. Choix A « la droite (ST) », B « la demi-droite [ST) », C « le segment [ST] ». | Question ! Mei dessine la lumière d'un phare. Elle part du point S, passe par T, et continue sans fin. Qu'est-ce que c'est ? A : la droite S T. B : la demi-droite S T. C : le segment S T. Mets pause, et choisis ! |
| 04b-reponse | « une origine : S » ; une flèche qui sort de la case ; sous A : « sans fin des 2 côtés » ; sous C : « s'arrête en T » ; le choix B s'éclaire. | Réponse B ! Elle a une origine, le point S, et elle continue d'un seul côté : c'est une demi-droite. Une droite continuerait des deux côtés, et un segment s'arrêterait au point T ! |
| 05-question | Le bord d'une fenêtre, ses bouts M et N marqués. Choix A « (MN) », B « [MN) », C « [MN] ». | Question ! Ce bord de fenêtre commence en M et s'arrête en N. Comment l'écrire ? A : entre deux parenthèses. B : un crochet, puis une parenthèse. C : entre deux crochets. Mets pause, et choisis ! |
| 05b-reponse | « [MN] » en grand ; chaque crochet clignote au-dessus de son extrémité ; sous A : « une droite » ; sous B : « une demi-droite » ; le choix C s'éclaire. | Réponse C ! Un crochet, ça veut dire : le trait s'arrête ici. Le segment s'arrête des deux côtés, donc deux crochets ! Avec deux parenthèses, c'est une droite. Avec une seule, c'est une demi-droite. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « segment [EF] : 2 extrémités » ; « demi-droite [EF) : 1 origine » ; « droite (EF) : sans fin ». | Un segment a deux extrémités. Une demi-droite a une seule origine. Et une droite continue sans fin, des deux côtés ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La slackline »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc ; une sangle bien tendue entre deux arbres ; Ti Margo avance dessus, bras écartés. | Salut ! Je marche sur une slackline : une sangle bien tendue entre deux arbres ! |
| 01-question | La sangle, un point à chaque arbre. Choix A « un segment », B « une droite », C « une demi-droite ». | Question ! Ma sangle est bien droite, et elle s'arrête aux deux arbres. Elle ressemble à quoi ? A : un segment. B : une droite. C : une demi-droite. Mets pause, et choisis ! |
| 01b-reponse | Les deux arbres s'éclairent ; « 2 extrémités » ; sous B : « sans fin » ; sous C : « 1 origine » ; le choix A s'éclaire. | Réponse A ! Elle a deux extrémités : c'est un segment. Une droite, elle, traverserait les arbres et ne s'arrêterait jamais. Bonne chance pour arriver au bout ! |
| 02-commentaire | La nuit ; une lampe frontale, son faisceau file tout droit ; « ? ». | À toi : la lumière de ma lampe part d'un point, et file tout droit, sans fin. Segment, droite, ou demi-droite ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 76 — `droite_parallele` — « Reconnaître des droites parallèles »

### Paysage (≈ 1 min 45) — « Les rails du conducteur de tramway »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cabine d'un tramway ; Ousmane, veste bleue, regarde la voie devant lui, toute droite. | Salut ! Ousmane conduit un tramway. Devant lui, deux rails filent tout droit, l'un à côté de l'autre. |
| 01-ecart | La voie vue de dessus ; trois doubles flèches de même longueur entre les rails ; « même écart ». | Je regarde la voie d'en haut. Au début, au milieu, plus loin : l'écart entre les deux rails est toujours le même. |
| 02-paralleles | Les deux rails deviennent deux droites ; « parallèles : elles ne se coupent jamais ». | Deux droites qui gardent toujours le même écart ne se coupent jamais. On dit qu'elles sont parallèles. |
| 03-mesurer | L'équerre posée contre un rail, la règle mesure l'écart bien droit. | Attention ! Pour mesurer l'écart, je pose ma règle bien droit, à angle droit avec le premier rail. De travers, la mesure serait fausse. |
| 04-question | Deux rails neufs, posés côte à côte. Choix A « l'écart, à plusieurs endroits », B « la longueur des rails », C « la largeur d'un rail ». | Question ! On vient de poser deux rails tout droits. Que faut-il mesurer pour savoir s'ils sont parallèles ? A : l'écart, à plusieurs endroits. B : la longueur des rails. C : la largeur d'un rail. Mets pause, et choisis ! |
| 04b-reponse | Deux mesures de l'écart, à deux endroits éloignés ; « même écart → parallèles » ; sous B : « un long et un court peuvent être parallèles » ; le choix A s'éclaire. | Réponse A ! Je mesure l'écart au début, puis plus loin : s'il est le même, les rails sont parallèles. La longueur ne dit rien : un rail long et un rail court peuvent être parallèles ! |
| 05-question | Sur un plan, deux droites qui ne se touchent pas ; écart « 4 cm » à gauche, « 3 cm » à droite. Choix A « oui, elles ne se touchent pas », B « non, elles se couperont plus loin », C « oui, elles sont bien droites ». | Question ! Sur ce plan, l'écart entre deux droites est de quatre centimètres à gauche, et de trois centimètres à droite. Sont-elles parallèles ? A : oui, elles ne se touchent pas. B : non, elles se couperont plus loin. C : oui, elles sont bien droites. Mets pause, et choisis ! |
| 05b-reponse | Les deux droites se prolongent hors du plan et se coupent ; « l'écart diminue » ; le choix B s'éclaire. | Réponse B ! L'écart diminue : si je prolonge les deux droites, elles finissent par se couper. A oublie qu'une droite continue en dehors de la feuille ! Et C : deux droites bien droites peuvent quand même se couper. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « parallèles : toujours le même écart » ; « elles ne se coupent jamais » ; « je mesure à plusieurs endroits ». | Deux droites parallèles gardent toujours le même écart, et ne se coupent jamais. Pour vérifier, je mesure à plusieurs endroits ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les barres parallèles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase ; Ti Margo, en tenue de gym, se balance entre deux barres. | Salut ! En gymnastique, je me balance entre deux barres. On les appelle : les barres parallèles ! |
| 01-question | Les deux barres vues de dessus. Choix A « elles ont la même longueur », B « elles ont la même couleur », C « elles gardent le même écart ». | Question ! Pourquoi dit-on que ces barres sont parallèles ? A : elles ont la même longueur. B : elles ont la même couleur. C : elles gardent le même écart. Mets pause, et choisis ! |
| 01b-reponse | Trois doubles flèches égales entre les barres ; puis une barre coupée plus courte, toujours au même écart ; le choix C s'éclaire. | Réponse C ! D'un bout à l'autre, l'écart ne change pas : elles sont parallèles. Même si j'en coupais une plus courte, elles resteraient parallèles ! |
| 02-commentaire | Un rectangle dessiné au tableau ; « côtés parallèles : ? paires ». | À toi : dans un rectangle, combien y a-t-il de paires de côtés parallèles ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 77 — `droite_perpendiculaire` — « Reconnaître des droites perpendiculaires »

### Paysage (≈ 1 min 45) — « Les rues du livreur de pizzas »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un scooter arrêté, une boîte à pizzas derrière ; Théo, casque sous le bras, regarde un plan de quartier. | Salut ! Théo est livreur de pizzas. Sur son plan, les rues sont des droites, et elles se coupent à chaque carrefour. |
| 01-secantes | Deux rues se coupent en un point qui clignote ; « sécantes : elles se coupent ». | Deux droites qui se coupent en un point s'appellent des droites sécantes. |
| 02-perpendiculaires | Un autre carrefour ; l'équerre colle dans le coin ; un petit carré apparaît ; « perpendiculaires : elles se coupent à angle droit ». | À ce carrefour, mon équerre colle parfaitement dans le coin : l'angle est droit ! Ces deux rues sont perpendiculaires. |
| 03-quatre-coins | Les quatre coins du carrefour s'éclairent l'un après l'autre ; « 1 angle droit → les 4 sont droits ». | Et regarde : si un coin du carrefour est droit, les quatre coins sont droits ! Un seul petit carré suffit pour coder. |
| 04-question | Un carrefour de travers ; l'équerre laisse un jour. Choix A « perpendiculaires », B « parallèles », C « sécantes, mais pas perpendiculaires ». | Question ! La rue du Stade et la rue du Marché se coupent, mais l'équerre ne colle pas. Comment sont ces deux rues ? A : perpendiculaires. B : parallèles. C : sécantes, mais pas perpendiculaires. Mets pause, et choisis ! |
| 04b-reponse | Le point de croisement clignote ; le jour sous l'équerre, agrandi ; sous B : « ne se coupent jamais » ; le choix C s'éclaire. | Réponse C ! Elles se coupent, donc elles sont sécantes. Mais l'angle n'est pas droit, donc elles ne sont pas perpendiculaires. Et des rues parallèles ne se couperaient jamais ! |
| 05-question | Deux rues penchées sur le plan ; l'équerre, penchée aussi, colle au croisement. Choix A « oui, l'angle est droit », B « non, elles sont penchées », C « non, l'une devrait être couchée ». | Question ! Ces deux rues sont penchées sur le plan, et l'équerre colle à leur croisement. Sont-elles perpendiculaires ? A : oui, l'angle est droit. B : non, elles sont penchées. C : non, l'une devrait être couchée. Mets pause, et choisis ! |
| 05b-reponse | Le plan tourne doucement jusqu'à ce que les rues soient droites ; le petit carré n'a pas bougé ; le choix A s'éclaire. | Réponse A ! Je tourne le plan : l'angle droit n'a pas changé ! Penchées ou pas, deux droites sont perpendiculaires dès qu'elles se coupent à angle droit. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « sécantes : elles se coupent » ; « perpendiculaires : à angle droit » ; « même penchées ! ». | Deux droites sécantes se coupent. Si elles se coupent à angle droit, elles sont perpendiculaires, même quand elles sont penchées ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les poteaux de rugby »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de rugby ; les grands poteaux en forme de H ; Ti Margo, ballon ovale en main, vise. | Salut ! Avant de tirer, je regarde les poteaux de rugby : deux grands poteaux, et une barre entre les deux. |
| 01-question | Le H en grand ; un poteau et la barre s'éclairent ; l'équerre colle dans le coin. Choix A « parallèles », B « perpendiculaires », C « alignés ». | Question ! L'équerre colle entre la barre et le poteau. Comment sont-ils tous les deux ? A : parallèles. B : perpendiculaires. C : alignés. Mets pause, et choisis ! |
| 01b-reponse | Le petit carré apparaît dans le coin ; « angle droit » ; le choix B s'éclaire ; le ballon passe entre les poteaux. | Réponse B ! La barre touche le poteau en formant un angle droit : ils sont perpendiculaires. Et ça passe entre les poteaux ! |
| 02-commentaire | Les deux grands poteaux s'éclairent ; « ? ». | À toi : et les deux grands poteaux, entre eux, sont-ils parallèles ou perpendiculaires ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 78 — `droite_tracer` — « Tracer des droites parallèles ou perpendiculaires »

### Paysage (≈ 1 min 50) — « La marelle de la maîtresse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cour d'école ; Claire, craie en main, grande règle et grande équerre en bois à ses pieds ; une ligne déjà tracée au sol. | Salut ! Claire est maîtresse d'école. Pour la récréation, elle trace une grande marelle dans la cour, avec une règle et une équerre ! |
| 01-perpendiculaire | Un côté de l'angle droit de l'équerre glisse sur la ligne jusqu'au point E ; la craie trace ; petit carré. | D'abord, une perpendiculaire. Je pose un côté de l'angle droit de l'équerre sur la ligne. Je glisse jusqu'au point E, et je trace ! |
| 02-caler | L'équerre posée sur la ligne ; la règle vient se coller contre l'autre côté de l'angle droit ; « je cale la règle ». | Maintenant, une parallèle. Je pose l'équerre sur la ligne, et je cale la règle contre son autre côté. |
| 03-glisser | L'équerre glisse le long de la règle ; la craie trace une deuxième ligne ; « je fais glisser l'équerre ». | Je fais glisser l'équerre le long de la règle, et je trace : ma nouvelle ligne est parallèle à la première ! |
| 04-question | Une ligne au sol, un point F au-dessus. Choix A « son coin sur le point F », B « un côté sur la ligne, l'autre qui passe par F », C « au bout de la ligne ». | Question ! Claire veut la perpendiculaire à cette ligne, qui passe par le point F. Le point est au-dessus de la ligne. Comment placer l'angle droit de l'équerre ? A : son coin sur le point F. B : un côté sur la ligne, l'autre qui passe par F. C : au bout de la ligne. Mets pause, et choisis ! |
| 04b-reponse | L'équerre se pose ; la perpendiculaire descend de F à la ligne ; petit carré sur la ligne ; sous A : « l'angle droit doit être sur la ligne » ; sous C : « ça ne passe pas par F » ; le choix B s'éclaire. | Réponse B ! Un côté sur la ligne, l'autre qui passe par F : l'angle droit se forme sur la ligne, là où les deux droites se coupent. A met l'angle droit au mauvais endroit, et C oublie le point F ! |
| 05-question | La règle et l'équerre calées, prêtes à glisser. Choix A « elle ne bouge plus », B « elle glisse avec l'équerre », C « je l'enlève ». | Question ! Pour tracer une parallèle, l'équerre glisse. Et la règle, que fait-elle ? A : elle ne bouge plus. B : elle glisse avec l'équerre. C : je l'enlève. Mets pause, et choisis ! |
| 05b-reponse | Une main tient la règle, l'équerre glisse : parallèles ; puis la règle bouge : la ligne part de travers ; le choix A s'éclaire. | Réponse A ! La règle sert de rail : je la tiens bien fort, et seule l'équerre glisse. Si la règle bouge, ou si je l'enlève, ma ligne part de travers ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « perpendiculaire : l'équerre sur la ligne » ; « parallèle : l'équerre glisse » ; « la règle ne bouge pas ». | Pour une perpendiculaire, je pose l'équerre sur la ligne. Pour une parallèle, je fais glisser l'équerre le long de la règle, et la règle ne bouge pas ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La balle au prisonnier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cour ; Ti Margo, craie en main, ballon sous le bras, devant la ligne du fond. | Salut ! Je trace mon terrain de balle au prisonnier. Il me faut une ligne parallèle à la ligne du fond, à cinq mètres ! |
| 01-question | À un bout de la ligne du fond, 5 m mesurés à angle droit, un point. Choix A « je trace à l'œil », B « je mesure la ligne du fond », C « je mesure 5 m à l'autre bout ». | Question ! À un bout, j'ai mesuré cinq mètres, bien à angle droit, et j'ai marqué un point. Et maintenant ? A : je trace à l'œil. B : je mesure la ligne du fond. C : je mesure cinq mètres à l'autre bout. Mets pause, et choisis ! |
| 01b-reponse | Le deuxième point à 5 m ; la ligne relie les deux points ; « même écart : 5 m » ; le choix C s'éclaire. | Réponse C ! Cinq mètres d'un côté, cinq mètres de l'autre : le même écart ! Je relie les deux points, et ma ligne est parallèle. On joue ? |
| 02-commentaire | Une règle, une équerre, un compas, une gomme ; « ? et ? ». | À toi : quels sont les deux instruments pour tracer une parallèle sur ton cahier ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 79 — `droite_defi` — « Résoudre un défi sur les droites »

### Paysage (≈ 1 min 50) — « Les allées de la directrice de supermarché »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un supermarché ; Nora, gilet et plan du magasin à la main, devant les rayons. | Salut ! Nora est directrice de supermarché. Elle change les allées de place, et elle dessine le nouveau plan. |
| 01-methode | Le plan vide ; « Défi : 1. je dessine » ; « 2. je code » ; « 3. je regarde ». | Dans un défi sur les droites, je fais un dessin, je code tout ce que je sais, et après je regarde. |
| 02-trois-paralleles | L'allée 1 et l'allée 2, même écart ; puis l'allée 3, même écart avec l'allée 2. | Un exemple ! L'allée un est parallèle à l'allée deux. Et l'allée trois est parallèle à l'allée deux, elle aussi. |
| 03-conclure | Les allées 1 et 3 s'éclairent ; « parallèles entre elles ». | Je regarde mon dessin : l'allée un et l'allée trois ne se couperont jamais. Elles sont parallèles entre elles ! |
| 04-question | Deux allées parallèles, 1 et 2 ; le grand passage coupe l'allée 1, petit carré. Choix A « parallèles », B « on ne peut pas savoir », C « perpendiculaires ». | Question ! Les allées un et deux sont parallèles. Le grand passage est perpendiculaire à l'allée un. Comment sont le grand passage et l'allée deux ? A : parallèles. B : on ne peut pas savoir. C : perpendiculaires. Mets pause, et choisis ! |
| 04b-reponse | Le grand passage se prolonge jusqu'à l'allée 2 ; l'équerre glisse de l'allée 1 à l'allée 2 : elle colle encore ; deuxième petit carré ; le choix C s'éclaire. | Réponse C ! Je prolonge le grand passage. L'allée deux a la même direction que l'allée un : l'équerre colle encore ! Le dessin codé suffit pour savoir : ils sont perpendiculaires. |
| 05-question | Le grand passage ; l'allée des jus, petit carré ; l'allée des pains, petit carré. Choix A « perpendiculaires », B « parallèles », C « sécantes ». | Question ! L'allée des jus est perpendiculaire au grand passage. L'allée des pains aussi. Comment sont ces deux allées entre elles ? A : perpendiculaires. B : parallèles. C : sécantes. Mets pause, et choisis ! |
| 05b-reponse | Les deux allées partent du grand passage, même écart partout ; le choix B s'éclaire. | Réponse B ! Elles partent toutes les deux bien droit du grand passage : l'écart reste le même, elles sont parallèles ! A répète le mot perpendiculaire, sans faire le dessin. Et C : elles ne se coupent jamais. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je dessine et je code » ; « deux perpendiculaires à une même droite » ; « → parallèles entre elles ». | Dans un défi, je dessine et je code. Et je retiens : deux droites perpendiculaires à une même droite sont parallèles entre elles ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La course en ville »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une course à pied en ville ; Ti Margo, dossard et bandeau, au milieu des coureurs. | Salut ! Je cours dans les rues de la ville, et à chaque carrefour, je tourne à angle droit ! |
| 01-question | Le parcours vu d'en haut : rue 1, angle droit, rue 2, angle droit, rue 3. Choix A « parallèles », B « perpendiculaires », C « sécantes ». | Question ! La rue deux est perpendiculaire à la rue un. La rue trois est perpendiculaire à la rue deux. Comment sont la rue un et la rue trois ? A : parallèles. B : perpendiculaires. C : sécantes. Mets pause, et choisis ! |
| 01b-reponse | Les rues 1 et 3 s'éclairent ; deux petits carrés sur la rue 2 ; même écart ; le choix A s'éclaire. | Réponse A ! La rue un et la rue trois sont toutes les deux perpendiculaires à la rue deux : elles sont parallèles entre elles ! |
| 02-commentaire | Ti Margo tourne encore une fois, à angle droit, dans la rue 4 ; « rue 4 et rue 1 : ? ». | À toi : je tourne encore une fois à angle droit, dans la rue quatre. Est-elle parallèle ou perpendiculaire à la rue un ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 80 — `angle_reconnaitre` — « Reconnaître un angle »

### Paysage (≈ 1 min 40) — « Les pas de la danseuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un studio de danse, un grand miroir ; Inaya, chignon et justaucorps, une main sur la barre, lève une jambe tendue. | Salut ! Inaya est danseuse. Devant le miroir, elle lève une jambe bien tendue. Entre ses deux jambes, je vois un angle ! |
| 01-angle | Les deux jambes deviennent deux demi-droites de même origine ; un arc entre les deux ; « un angle ». | Un angle, ce sont deux demi-droites qui partent du même point. Je le marque avec un petit arc. |
| 02-mots | Le point commun clignote : « le sommet » ; les deux demi-droites : « les côtés ». | Le point de départ s'appelle le sommet. Et les deux demi-droites s'appellent les côtés de l'angle. |
| 03-ouverture | La jambe monte, l'arc s'ouvre ; « l'angle : l'ouverture ». | Quand sa jambe monte, les côtés s'écartent. L'angle, c'est cette ouverture ! |
| 04-question | La danseuse, une jambe levée, l'arc entre les deux jambes. Choix A « à la hanche », B « au bout du pied », C « au genou ». | Question ! Ses deux jambes tendues forment un angle. Où est le sommet de cet angle ? A : à la hanche. B : au bout du pied. C : au genou. Mets pause, et choisis ! |
| 04b-reponse | La hanche clignote, les deux côtés en partent ; « le sommet : le point de départ » ; le choix A s'éclaire. | Réponse A ! Les deux jambes partent de la hanche : c'est le sommet. Le bout du pied et le genou sont sur un côté de l'angle, mais les deux côtés ne s'y rejoignent pas ! |
| 05-question | Deux images : jambe un peu levée, puis jambe très levée. Choix A « la longueur de ses jambes », B « le sommet », C « l'angle ». | Question ! Inaya écarte encore plus les jambes. Qu'est-ce qui devient plus grand ? A : la longueur de ses jambes. B : le sommet. C : l'angle. Mets pause, et choisis ! |
| 05b-reponse | L'arc grandit ; les jambes gardent la même longueur ; « même longueur, plus ouvert » ; le choix C s'éclaire. | Réponse C ! Les côtés s'écartent, donc l'angle grandit. Ses jambes n'ont pas poussé ! Et le sommet n'est qu'un point : un point ne grandit pas. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « le sommet : le point de départ » ; « les côtés : deux demi-droites » ; « l'angle : l'ouverture ». | Un angle a un sommet et deux côtés. Et ce qui compte, c'est l'ouverture, pas la longueur des côtés ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La pince du homard »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le fond de la mer ; un homard ouvre sa grosse pince ; Ti Margo, masque et tuba, recule. | Salut ! Ce homard ouvre sa grosse pince. Attention à mes doigts : je vois un angle ! |
| 01-question | La pince ouverte, un arc entre ses deux branches. Choix A « deux droites parallèles », B « deux demi-droites de même origine », C « un seul segment ». | Question ! Les deux bords de sa pince forment un angle. De quoi est-il fait ? A : deux droites parallèles. B : deux demi-droites de même origine. C : un seul segment. Mets pause, et choisis ! |
| 01b-reponse | Deux demi-droites se posent sur les branches de la pince ; le sommet clignote ; le choix B s'éclaire. | Réponse B ! Les deux demi-droites partent du même point : le sommet ! Deux droites parallèles ne se rejoignent jamais, elles ne forment pas d'angle. |
| 02-commentaire | Une paire de ciseaux, un livre, une porte ; « ? ». | À toi : trouve autour de toi un objet qui s'ouvre et qui forme un angle. Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 81 — `angle_droit` — « Reconnaître un angle droit »

### Paysage (≈ 1 min 45) — « Les meubles de l'installateur de cuisines »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cuisine en travaux ; Marco, équerre à la ceinture, pousse un meuble vers le coin de deux murs. | Salut ! Marco est installateur de cuisines. Avant de poser un meuble dans un coin, il vérifie que les deux murs forment un angle droit. |
| 01-equerre | Vue de dessus : l'équerre dans le coin, sommet contre sommet ; elle colle aux deux murs ; petit carré. | Je pose l'équerre dans le coin, sommet contre sommet. Elle colle aux deux murs : l'angle est droit, et je dessine un petit carré. |
| 02-degres | L'angle droit en grand ; « angle droit : 90° ». | On mesure les angles en degrés. Un angle droit mesure toujours quatre-vingt-dix degrés. C'est un nombre à retenir ! |
| 03-trop-ferme | Un autre coin ; l'équerre ne rentre pas jusqu'au fond ; « plus petit que l'angle droit ». | Dans ce coin-là, l'équerre ne rentre pas jusqu'au fond : l'angle est trop fermé. Il est plus petit que l'angle droit. |
| 04-question | L'équerre au fond du coin, collée à un mur ; l'autre mur s'écarte. Choix A « il est droit », B « il est plus grand que l'angle droit », C « il est plus petit que l'angle droit ». | Question ! Ici, l'équerre colle au premier mur, mais le deuxième mur s'écarte. Comment est cet angle ? A : il est droit. B : il est plus grand que l'angle droit. C : il est plus petit que l'angle droit. Mets pause, et choisis ! |
| 04b-reponse | L'espace entre l'équerre et le mur s'éclaire ; « plus ouvert que l'équerre » ; le choix B s'éclaire. | Réponse B ! Il reste de la place entre l'équerre et le mur : l'angle est plus ouvert que l'équerre, donc plus grand que l'angle droit. S'il était droit, elle collerait des deux côtés ! |
| 05-question | Marco cherche son équerre ; trois objets. Choix A « un verre rond », B « une ficelle », C « le coin d'une feuille de papier ». | Question ! Marco a oublié son équerre. Que peut-il prendre pour vérifier un angle droit ? A : un verre rond. B : une ficelle. C : le coin d'une feuille de papier. Mets pause, et choisis ! |
| 05b-reponse | Le coin de la feuille se superpose à l'angle droit de l'équerre ; petit carré ; le choix C s'éclaire. | Réponse C ! Le coin d'une feuille est un angle droit : il remplace l'équerre ! Un verre rond n'a pas de coin, et une ficelle toute seule se tord. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je vérifie avec l'équerre » ; « ou avec un coin de feuille » ; « angle droit : 90° ». | Je vérifie un angle droit avec une équerre, ou avec un coin de feuille. Un angle droit mesure quatre-vingt-dix degrés ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le but en branches »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré ; un but de foot fabriqué avec trois branches bien droites ; Ti Margo, ballon au pied. | Salut ! J'ai fabriqué un but de foot avec trois branches. Je veux des coins bien droits ! |
| 01-question | Le coin d'une feuille posé dans un coin du but : il colle. Choix A « 90° », B « 180° », C « 45° ». | Question ! Le coin de ma feuille colle parfaitement dans le coin du but. Combien mesure cet angle ? A : quatre-vingt-dix degrés. B : cent quatre-vingts degrés. C : quarante-cinq degrés. Mets pause, et choisis ! |
| 01b-reponse | Petit carré ; « angle droit : 90° » ; sous B : « deux angles droits » ; sous C : « la moitié » ; le choix A s'éclaire. | Réponse A ! C'est un angle droit : quatre-vingt-dix degrés. Cent quatre-vingts, c'est le double, et quarante-cinq, c'est la moitié. Je tire, et… but ! |
| 02-commentaire | Une porte, vue de face ; « ? angles droits ». | À toi : combien d'angles droits vois-tu sur une porte rectangulaire ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 82 — `angle_notation` — « Lire et écrire un angle avec trois lettres »

### Paysage (≈ 1 min 45) — « Les virages du pilote d'avion »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le poste de pilotage ; Hugo, casque sur les oreilles, regarde sa carte : trois points R, S, T, deux traits. | Salut ! Hugo est pilote d'avion. Sur sa carte, il décolle du point R, il tourne au point S, et il atterrit au point T. |
| 01-sommet | La route R, S, T ; l'arc au point S ; « le sommet : S ». | Son virage forme un angle. L'avion tourne au point S : c'est le sommet de l'angle. |
| 02-ecrire | « RST » s'écrit lettre par lettre, puis le chapeau ; la lettre du milieu clignote. | Cet angle s'écrit avec trois lettres et un chapeau : R, S, T. La lettre du milieu, c'est toujours le sommet ! |
| 03-cotes | Les côtés [SR) et [ST) s'éclairent. | Et les côtés ? Ils partent tous les deux du sommet : l'un va vers R, l'autre va vers T. |
| 04-question | Une autre route : E, F, G, l'arc au point F. Choix A « EGF », B « FEG », C « EFG », chacun avec son chapeau. | Question ! Hugo décolle de E, il tourne en F, et il atterrit en G. Comment s'écrit l'angle de son virage ? A : E G F. B : F E G. C : E F G. Mets pause, et choisis ! |
| 04b-reponse | F clignote sur la carte et au milieu de « EFG » ; sous A : « sommet G » ; sous B : « sommet E » ; le choix C s'éclaire. | Réponse C ! L'avion tourne en F : le sommet F doit être au milieu. A met G au milieu, et B met E au milieu : ce ne sont pas les points du virage ! |
| 05-question | L'angle de sommet L, ses côtés vers K et vers N ; « KLN » avec son chapeau. Choix A « NLK », B « LKN », C « KNL », chacun avec son chapeau. | Question ! Voici l'angle K L N. Quel autre nom peut-on lui donner ? A : N L K. B : L K N. C : K N L. Mets pause, et choisis ! |
| 05b-reponse | L'avion refait la route dans l'autre sens ; « KLN = NLK » ; L reste au milieu ; le choix A s'éclaire. | Réponse A ! L'avion fait la route dans l'autre sens : N, L, K. Le virage est le même, et le sommet L est resté au milieu. Dans B et dans C, le sommet a changé ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 3 lettres et un chapeau » ; « le sommet au milieu » ; « deux sens : le même angle ». | Un angle s'écrit avec trois lettres et un chapeau. Le sommet est toujours au milieu, et je peux lire dans les deux sens ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La Grande Ourse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La nuit ; Ti Margo, couché dans l'herbe, montre la Grande Ourse ; ses sept étoiles s'allument ; trois portent les lettres D, M, P. | Salut ! Regarde la Grande Ourse : on dirait une casserole ! J'ai donné des lettres à trois de ses étoiles : D, M et P. |
| 01-question | L'angle formé par les étoiles D, M, P ; « DMP » avec son chapeau. Choix A « l'étoile D », B « l'étoile M », C « l'étoile P ». | Question ! Je dessine l'angle D M P. Quelle étoile est le sommet ? A : l'étoile D. B : l'étoile M. C : l'étoile P. Mets pause, et choisis ! |
| 01b-reponse | L'étoile M brille plus fort, et la lettre M au milieu du nom ; le choix B s'éclaire. | Réponse B ! Dans D M P, la lettre du milieu, c'est M : voilà le sommet ! D et P sont sur les côtés. |
| 02-commentaire | « DMP = ? » avec son chapeau, sur le ciel. | À toi : donne un autre nom à l'angle D M P. Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 83 — `angle_comparer_sans_mesure` — « Comparer des angles sans les mesurer »

### Paysage (≈ 1 min 50) — « Les cols de la styliste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de mode ; Fatou, mètre ruban autour du cou, dessine des pulls à col en V. | Salut ! Fatou est styliste : elle dessine des vêtements. Aujourd'hui, elle compare des cols en V. Chaque col forme un angle ! |
| 01-ouverture | Deux cols côte à côte, un fermé, un ouvert ; un arc dans chacun. | Pour comparer deux angles, je regarde l'ouverture : le col le plus ouvert a le plus grand angle. |
| 02-calque | Une feuille de calque sur le premier angle ; le crayon recopie ses deux côtés. | Et si c'est trop juste à l'œil ? Je prends un papier calque, et je recopie le premier angle. |
| 03-superposer | Le calque glisse sur le deuxième angle : sommet sur sommet, un côté sur un côté. | Je pose le calque sur le deuxième angle : le sommet sur le sommet, un côté sur un côté. Et je regarde où tombe l'autre côté ! |
| 04-question | Le calque du col 1 posé sur le col 2 ; l'autre côté tombe à l'intérieur. Choix A « le col 1 est moins ouvert », B « le col 1 est plus ouvert », C « ils sont égaux ». | Question ! Fatou pose le calque du col un sur le col deux. L'autre côté tombe à l'intérieur du col deux. Que peut-elle dire ? A : le col un est moins ouvert. B : le col un est plus ouvert. C : ils sont égaux. Mets pause, et choisis ! |
| 04b-reponse | L'espace qui reste dans le col 2 s'éclaire ; sous B : « à l'extérieur » ; sous C : « juste dessus » ; le choix A s'éclaire. | Réponse A ! Le col un tient dans le col deux, et il reste de la place : il est moins ouvert. S'il était plus ouvert, le côté tomberait à l'extérieur. Et s'ils étaient égaux, il tomberait juste dessus ! |
| 05-question | Le col 3, aux côtés longs, peu ouvert ; le col 4, aux côtés courts, très ouvert. Choix A « le col 3 », B « le col 4 », C « les deux angles sont égaux ». | Question ! Le col trois a de longs côtés, mais il est peu ouvert. Le col quatre a des côtés courts, mais il est très ouvert. Quel est le plus grand angle ? A : le col trois. B : le col quatre. C : les deux angles sont égaux. Mets pause, et choisis ! |
| 05b-reponse | Les côtés du col 4 s'allongent : l'angle ne change pas ; le calque du col 3 tient dedans ; le choix B s'éclaire. | Réponse B ! Seule l'ouverture compte. Je peux allonger les côtés du col quatre, son angle ne change pas ! Choisir le col trois, c'est regarder la longueur des côtés. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je regarde l'ouverture » ; « le calque : sommet sur sommet » ; « la longueur des côtés ne compte pas ». | Pour comparer deux angles, je regarde l'ouverture, ou je les superpose avec un calque. La longueur des côtés ne compte pas ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le héron et l'oisillon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le bord d'un étang ; un héron au long bec à peine ouvert ; dans un nid, un oisillon, petit bec grand ouvert ; Ti Margo les observe. | Salut ! Ce héron a un très long bec, à peine ouvert. Et ce petit oisillon affamé ouvre le sien tout grand ! |
| 01-question | Les deux becs côte à côte, un arc dans chacun. Choix A « le bec du héron », B « les deux sont égaux », C « le bec de l'oisillon ». | Question ! Quel bec forme le plus grand angle ? A : le bec du héron. B : les deux sont égaux. C : le bec de l'oisillon. Mets pause, et choisis ! |
| 01b-reponse | L'arc de l'oisillon s'éclaire, plus large ; le choix C s'éclaire ; l'oisillon reçoit une graine. | Réponse C ! Le bec de l'oisillon est plus ouvert, donc son angle est plus grand. Le bec du héron est plus long, mais la longueur ne compte pas ! |
| 02-commentaire | Un angle ; une règle prolonge ses deux côtés ; « ? ». | À toi : si je prolonge les côtés d'un angle avec ma règle, est-ce que l'angle grandit ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 84 — `angle_somme_multiple` — « Ajouter des angles, doubler un angle »

### Paysage (≈ 1 min 50) — « Les caméras de l'agent de sécurité »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand magasin, la nuit ; Bakary, uniforme et talkie-walkie, devant ses écrans ; au plafond, une caméra. | Salut ! Bakary est agent de sécurité. Il surveille un grand magasin avec des caméras. Chaque caméra voit un angle de la salle ! |
| 01-ajouter | La salle vue de dessus ; deux caméras au même point, leurs angles côte à côte, bord contre bord ; « j'ajoute les angles ». | Je mets deux caméras au même endroit, et leurs angles se touchent par un côté. Ensemble, elles voient un plus grand angle : j'ajoute les deux angles ! |
| 02-doubler | Le même angle recopié une fois : « le double » ; puis encore une fois : « le triple ». | Si les deux caméras sont pareilles, l'angle est doublé. Avec trois caméras pareilles, il est triplé ! |
| 03-trois-font-droit | Trois angles égaux remplissent exactement le coin de l'équerre ; « 3 caméras = 1 angle droit ». | Je vérifie avec mon équerre : ces trois caméras, ensemble, voient exactement un angle droit. |
| 04-question | Un mur tout droit, une caméra au milieu ; « angle plat = 2 angles droits ». Choix A « 5 », B « 3 », C « 6 ». | Question ! Trois caméras couvrent un angle droit. Un angle plat, c'est deux angles droits. Combien de caméras pour un angle plat ? A : cinq. B : trois. C : six. Mets pause, et choisis ! |
| 04b-reponse | Six angles égaux remplissent l'angle plat, trois par trois ; « 3 × 2 = 6 » ; sous A : « 3 + 2 » ; sous B : « un seul angle droit » ; le choix C s'éclaire. | Réponse C ! Deux angles droits, trois caméras pour chacun : trois fois deux, six caméras ! A ajoute trois et deux. Et B ne couvre qu'un seul angle droit. |
| 05-question | Une caméra qui voit un angle droit ; à côté, une caméra au petit angle. Choix A « un angle droit », B « un angle plus grand que l'angle droit », C « un angle plus petit que l'angle droit ». | Question ! Une caméra voit un angle droit. Bakary en ajoute une autre à côté, avec un petit angle. Que voient-elles ensemble ? A : un angle droit. B : un angle plus grand que l'angle droit. C : un angle plus petit que l'angle droit. Mets pause, et choisis ! |
| 05b-reponse | L'équerre couvre la première caméra ; le petit angle dépasse ; « droit + un peu » ; le choix B s'éclaire. | Réponse B ! Un angle droit, et encore un peu : ça dépasse l'équerre, c'est plus grand que l'angle droit ! C ne regarde que la petite caméra, et A l'oublie. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « bord contre bord : j'ajoute » ; « le même 2 fois : le double » ; « angle plat = 2 angles droits ». | Pour ajouter deux angles, je les mets bord contre bord. Deux fois le même, c'est le double. Et deux angles droits font un angle plat ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le snowboard »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste de neige ; Ti Margo, casque et bonnet, décolle d'une bosse et tourne dans les airs sur son snowboard. | Salut ! En snowboard, je saute, et je tourne sur moi-même dans les airs : un tour complet, et encore un demi-tour ! |
| 01-question | Le saut vu de dessus : « 1 tour + 1 demi-tour » ; un quart de tour s'éclaire, petit carré. Choix A « 6 », B « 3 », C « 4 ». | Question ! Un quart de tour, c'est un angle droit. Combien d'angles droits dans un tour et demi ? A : six. B : trois. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | Quatre quarts se remplissent, puis deux ; « 4 + 2 = 6 » ; sous B : « 3 demi-tours » ; sous C : « le tour seulement » ; le choix A s'éclaire. | Réponse A ! Un tour complet, quatre angles droits. Un demi-tour, deux. Quatre plus deux, six ! B compte les demi-tours, et C s'arrête au premier tour. |
| 02-commentaire | Le saut vu de dessus : « 2 tours = ? angles droits ». | À toi : si je fais deux tours complets, ça fait combien d'angles droits ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 85 — `angle_type` — « Reconnaître un angle aigu, obtus, plat ou droit »

### Paysage (≈ 1 min 45) — « Le fauteuil de la dentiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un cabinet clair ; Salomé, blouse et masque baissé, appuie sur une pédale ; le dossier du grand fauteuil bouge. | Salut ! Salomé est dentiste. Son fauteuil se règle : entre l'assise et le dossier, il y a un angle qui s'ouvre et se ferme ! |
| 01-droit-aigu | Le fauteuil de profil ; dossier bien droit, petit carré : « droit » ; puis dossier rabattu vers l'assise : « aigu ». | Le dossier est bien droit : c'est un angle droit. S'il se referme, l'angle est plus petit que l'angle droit : il est aigu. |
| 02-obtus | Le dossier part en arrière ; « obtus : plus grand que l'angle droit ». | Le dossier part en arrière : l'angle est plus grand que l'angle droit. On dit qu'il est obtus. |
| 03-plat | Le dossier complètement couché ; assise et dossier sur une même ligne ; « plat ». | Et quand le fauteuil est complètement couché ? L'assise et le dossier sont sur une même ligne : c'est un angle plat ! |
| 04-question | Le dossier incliné vers l'arrière, pas couché ; un coin de feuille dans l'angle : il reste de la place. Choix A « aigu », B « obtus », C « plat ». | Question ! Pour soigner une dent, Salomé incline le dossier. Il est plus ouvert que le coin d'une feuille, mais il n'est pas couché. Comment est cet angle ? A : aigu. B : obtus. C : plat. Mets pause, et choisis ! |
| 04b-reponse | L'angle entre le repère droit et le repère plat ; « droit < obtus < plat » ; le choix B s'éclaire. | Réponse B ! Plus grand que l'angle droit, mais plus petit que l'angle plat : il est obtus. Un angle aigu serait plus fermé que la feuille, et un angle plat serait tout couché ! |
| 05-question | La lampe de la dentiste, son bras plié ; le coin de feuille dépasse de l'angle. Choix A « aigu », B « obtus », C « droit ». | Question ! Le bras de la lampe est plié. Son angle est plus fermé que le coin d'une feuille. Comment est-il ? A : aigu. B : obtus. C : droit. Mets pause, et choisis ! |
| 05b-reponse | Le coin de feuille posé sur l'angle : la feuille dépasse ; « aigu : plus petit que l'angle droit » ; le choix A s'éclaire. | Réponse A ! Il est plus fermé que l'angle droit : il est aigu, comme une pointe. Obtus, c'est le contraire : plus ouvert ! Et droit, la feuille collerait pile. |
| 06-appris | « Ce que tu as appris », en haut, centré ; quatre petits angles : « aigu », « droit », « obtus », « plat », du plus fermé au plus ouvert. | Du plus fermé au plus ouvert : aigu, droit, obtus, plat. Pour savoir, je compare avec le coin d'une feuille ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'albatros »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Au-dessus de l'océan ; un grand albatros plane, ailes étendues, « plus de 3 m » ; Ti Margo, sur un bateau, lève les yeux. | Salut ! Voici l'albatros : ses ailes ouvertes peuvent mesurer plus de trois mètres d'un bout à l'autre ! |
| 01-question | L'oiseau vu de face, « plus de 3 m » effacé ; les deux ailes sur une même ligne, le sommet au milieu du corps. Choix A « un angle droit », B « un angle obtus », C « un angle plat ». | Question ! Il plane, et ses deux ailes sont sur une même ligne. Quel angle forment-elles ? A : un angle droit. B : un angle obtus. C : un angle plat. Mets pause, et choisis ! |
| 01b-reponse | La ligne des ailes s'éclaire ; « plat » ; à côté, un angle droit et son petit carré ; le choix C s'éclaire. | Réponse C ! Les deux côtés sont sur une même ligne : c'est un angle plat. Attention au piège : la ligne est droite, mais l'angle droit, c'est le coin d'une feuille ! |
| 02-commentaire | Une main ouverte, l'arc entre le pouce et l'index ; « ? ». | À toi : écarte le pouce et l'index. Ton angle est-il aigu, droit ou obtus ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 86 — `angle_defi` — « Résoudre un défi sur les angles »

### Paysage (≈ 1 min 50) — « L'horloge du chef de gare »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un quai de gare ; Yann, casquette et sifflet, regarde la grande horloge à aiguilles. | Salut ! Yann est chef de gare. Il regarde toujours la grande horloge du quai. Et les deux aiguilles forment un angle ! |
| 01-douze | Le cadran se partage en 12 angles égaux, de nombre en nombre ; « 12 petits angles égaux ». | D'un nombre au suivant, il y a un petit angle. Sur tout le cadran, ça fait douze petits angles égaux. |
| 02-trois-heures | « 3 h » ; les trois petits angles entre 12 et 3 s'éclairent ; l'équerre colle ; petit carré. | À trois heures pile, il y a trois petits angles entre les aiguilles, et mon équerre colle : trois petits angles font un angle droit ! |
| 03-repere | « moins de 3 : aigu » ; « plus de 3 : je compare » ; le coin de feuille sur le cadran ; entre les deux aiguilles, le côté le plus court s'éclaire (« le côté le plus court »). | Voilà mon repère ! Je compte toujours du côté le plus court. Avec moins de trois petits angles, c'est un angle aigu. Avec plus de trois, l'angle est plus grand que l'angle droit. |
| 04-question | L'horloge à 5 h pile. Choix A « obtus », B « aigu », C « droit ». | Question ! Il est cinq heures pile. Comment est l'angle entre les deux aiguilles ? A : obtus. B : aigu. C : droit. Mets pause, et choisis ! |
| 04b-reponse | Cinq petits angles s'éclairent ; les trois premiers sous l'équerre ; « 5 > 3 » ; les aiguilles pas sur une même ligne ; le choix A s'éclaire. | Réponse A ! De douze à cinq, je compte cinq petits angles : c'est plus que trois, donc plus grand que l'angle droit. Et les aiguilles ne sont pas sur une même ligne : l'angle est obtus ! |
| 05-question | Le cadran vide. Choix A « à midi », B « à 9 h », C « à 6 h ». | Question ! À quelle heure pile les deux aiguilles forment-elles un angle plat ? A : à midi. B : à neuf heures. C : à six heures. Mets pause, et choisis ! |
| 05b-reponse | « 6 h » : les aiguilles sur une même ligne ; six petits angles, « 2 angles droits » ; puis 9 h : petit carré ; puis midi : aiguilles superposées ; le choix C s'éclaire. | Réponse C ! À six heures, une aiguille en haut, l'autre en bas : une même ligne, donc un angle plat. À neuf heures, l'angle est droit. Et à midi, les deux aiguilles sont l'une sur l'autre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je cherche l'angle droit : 3 petits angles » ; « moins : aigu » ; « plus : obtus, puis plat ». | Dans un défi d'angles, je cherche l'angle droit. Plus petit, c'est aigu. Plus grand, c'est obtus. Et sur une même ligne, c'est plat ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'éolienne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une colline ; une grande éolienne à trois pales tourne ; Ti Margo, écharpe au vent, la regarde. | Salut ! Cette éolienne a trois pales, et les trois angles entre ses pales sont égaux ! |
| 01-question | L'hélice de face, les trois angles égaux marqués d'un même arc. Choix A « droit », B « obtus », C « aigu ». | Question ! Trois angles égaux font un tour complet. Comment est chaque angle ? A : droit. B : obtus. C : aigu. Mets pause, et choisis ! |
| 01b-reponse | Trois coins de feuille posés au centre : il reste un vide, « il en faudrait 4 » ; les pales s'écartent ; le choix B s'éclaire. | Réponse B ! Un tour complet, c'est quatre angles droits. Avec trois angles droits, il resterait un trou ! Chaque angle est donc plus grand que l'angle droit : il est obtus. |
| 02-commentaire | Une hélice à quatre pales égales ; « ? ». | À toi : et avec quatre pales, bien réparties, comment est chaque angle ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
