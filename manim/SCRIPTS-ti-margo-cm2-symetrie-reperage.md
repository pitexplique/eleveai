# Ti Margo : fin du CM2, lot 11, symétrie et repérage (10 micros), paysage + short, 19/12/2026

Plan : `manim/REPRISE-ti-margo-cm2-fin.md` (lot 11, n° 97 à 106). Micros, dans l'ordre du plan : `symetrie_axe`, `symetrie_completer`,
`symetrie_construire`, `symetrie_propriete`, `symetrie_defi`, `reperage_quadrillage`, `reperage_coordonnees`, `reperage_placer_point`,
`reperage_deplacement`, `reperage_defi`.
Périmètre et pièges : banques du coach `symetrie.bank.ts`, `symetrie-outils.ts`, `reperage.bank.ts`, `reperage-outils.ts` (CM2). Symétrie : tout se
compte en carreaux depuis l'axe ; axes des figures usuelles (carré 4, rectangle 2, losange 2, triangle équilatéral 3, triangle isocèle 1, hexagone
régulier 6, cercle une infinité) ; le segment qui joint un point à son symétrique est perpendiculaire à l'axe, et l'axe le coupe en son milieu.
Repérage : cases « F2 » (lettre de la colonne, puis nombre de la ligne) ; nœuds « (4 ; 3) » depuis l'origine (0 ; 0), d'abord vers la droite,
ensuite vers le haut ; la voix dit « quatre, trois », jamais « abscisse » ni « ordonnée ». ⛔ Aucun nombre négatif.

## À trancher (le choix le plus simple est déjà pris)
1. **Six femmes et six hommes** : 10 paysages → **5 femmes, 5 hommes** (scientifique, réalisatrice de dessins animés, sculptrice, cartographe, pilote de drone ;
   barbier, pilote de montgolfière, agent de voyages, astronome, volcanologue).
2. **La Réunion** : un seul film, le short 105 (parapente au-dessus du lagon de Saint-Leu). Le volcanologue (106) reste sans lieu nommé, comme
   tous les paysages.
3. **Cases nommées par une lettre** (102) : les lettres A, B, C sont celles des réponses ; les cases montrées sont dans les colonnes D à H
   (« F2 », « G5 ») ; à l'échiquier (short 102), la colonne g, en minuscule.
4. **Symétrique noté E′** (99, 100) : la voix dit « E prime ». Si Frédéric préfère, on dit « le symétrique de E » sans écrire E′.
5. **Le reflet dans l'eau et le miroir** (100) : pris comme images de la symétrie axiale (le haut et le bas s'échangent sur l'eau).

## Règles suivies (les mêmes qu'aux lots 1 à 10)
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, et la question vient de son travail. Métiers aux noms COURANTS, aucun n'a déjà
  son épisode dans les autres `manim/SCRIPTS-ti-margo-*.md` (grep du 19/12). Aucun lieu nommé dans les paysages.
- Shorts : nature (étoile de mer, flocon, tortue marine), sport (football, natation synchronisée, gymnastique, échecs, pétanque, parapente, golf).
- Les points ne s'appellent jamais A, B ni C dans les questions : ces lettres sont celles des réponses. La voix dit les lettres une à une.
- Compte à rebours de 8 s, barre visible. 30 questions : 10 A, 10 B, 10 C ; dans un épisode, jamais deux fois la même lettre ; les choix chiffrés
  jamais rangés dans l'ordre ; chaque mauvais choix est une vraie erreur d'élève (ordre inversé, compté depuis le point au lieu de l'axe,
  ajouté au lieu d'enlever…).
- Ceinture blanche. Chaque nombre dit est écrit à l'écran au moment où il est dit ; jamais le résultat avant la réponse.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Dessins JUSTES : quadrillages réguliers, axes en pointillés verts, symétriques au carreau près, coordonnées toujours avec le point-virgule ;
  les points se posent sur les croisements, les cases se colorent en entier.
- Leçons des lots passés : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; tableau du résumé rempli dès la première phrase.

État : voix écrites le 19/12/2026 ; « go » de Frédéric le 19/12, sans retouche ; JSON, WAV (Julie −6) et instants faits. Aucun film sans ordre du chef d'orchestre.

Séries prévues : `margo-sr-cm2` (shorts) et `margo-sr-cm2-paysage`. YouTube : une paire par jour, du 15/03/2029 au 24/03/2029 (RÉSERVÉ le 19/12, après le go).
Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 97 à 106.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 97 | `symetrie_axe` | axe-symetrie | Les feuilles de la scientifique | L'étoile de mer | A, C · B | 15/03/2029 |
| 98 | `symetrie_completer` | completer-symetrie | Le robot de la réalisatrice | Le terrain de foot | B, A · C | 16/03/2029 |
| 99 | `symetrie_construire` | symetrique-point | La moustache du barbier | La natation synchronisée | C, B · A | 17/03/2029 |
| 100 | `symetrie_propriete` | proprietes-symetrie | Le reflet du pilote de montgolfière | Le miroir du gymnase | A, B · C | 18/03/2029 |
| 101 | `symetrie_defi` | symetrie-defi | Les sculptures de la sculptrice | Le flocon de neige | A, C · B | 19/03/2029 |
| 102 | `reperage_quadrillage` | cases-quadrillage | Le plan de l'agent de voyages | L'échiquier | C, A · B | 20/03/2029 |
| 103 | `reperage_coordonnees` | lire-coordonnees | La carte de la cartographe | La pétanque | A, C · B | 21/03/2029 |
| 104 | `reperage_placer_point` | placer-point | Les étoiles de l'astronome | La tortue marine | B, A · C | 22/03/2029 |
| 105 | `reperage_deplacement` | deplacement | Les colis de la pilote de drone | Le parapente | C, B · A | 23/03/2029 |
| 106 | `reperage_defi` | reperage-defi | Les capteurs du volcanologue | Le golf | B, C · A | 24/03/2029 |

---

## 97 — `symetrie_axe` — « Reconnaître un axe de symétrie »

### Paysage (≈ 1 min 45) — « Les feuilles de la scientifique »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt ; Sofia, loupe et carnet, ramasse des feuilles et observe un scarabée. | Salut ! Sofia est scientifique : elle étudie les plantes et les insectes. Et beaucoup sont symétriques ! |
| 01-plier | Une feuille se plie le long de sa nervure : les deux moitiés se superposent ; le pli devient un trait pointillé vert ; « axe de symétrie ». | Je plie cette feuille le long de sa nervure : les deux moitiés se superposent exactement. Ce pli est un axe de symétrie. |
| 02-pas-axe | La feuille se plie en travers : les moitiés ne se superposent pas ; « pas un axe ». | Si je plie ailleurs, les deux moitiés ne se superposent pas : ce n'est pas un axe de symétrie. |
| 03-figures | Un rectangle et ses 2 axes en pointillés verts ; un carré et ses 4 axes ; « rectangle : 2 axes » ; « carré : 4 axes ». | Les figures aussi ont des axes. Le rectangle en a deux. Le carré en a quatre : deux par les milieux des côtés, et deux par les coins. |
| 04-question | Un scarabée vu de dessus, trois traits pointillés : un dans la longueur, au milieu ; un en travers ; un en biais. Choix A « le trait du milieu, dans la longueur », B « le trait en travers », C « le trait en biais ». | Question ! Sofia dessine un scarabée vu de dessus. Lequel de ces traits est un axe de symétrie ? A : le trait du milieu, dans la longueur. B : le trait en travers. C : le trait en biais. Mets pause, et choisis ! |
| 04b-reponse | Le dessin se plie sur le trait A : chaque patte tombe sur sa jumelle ; puis sur le trait B : la tête tombe sur l'arrière ; le choix A s'éclaire. | Réponse A ! Plié dans la longueur, chaque patte tombe sur sa jumelle. Plié en travers, la tête tomberait sur l'arrière du scarabée : ça ne marche pas ! |
| 05-question | Un rectangle du carnet, une diagonale en pointillés. Choix A « oui, elle coupe le rectangle en deux », B « oui, comme dans le carré », C « non, les moitiés ne se superposent pas ». | Question ! Sofia trace une diagonale dans son rectangle. Est-ce un axe de symétrie ? A : oui, elle coupe le rectangle en deux. B : oui, comme dans le carré. C : non, les moitiés ne se superposent pas. Mets pause, et choisis ! |
| 05b-reponse | Le rectangle se plie le long de la diagonale : deux coins dépassent ; le choix C s'éclaire. | Réponse C ! Je plie le long de la diagonale : les coins dépassent ! Couper en deux parties égales ne suffit pas, il faut que les moitiés se superposent. Seul le carré a ses diagonales pour axes. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « axe : les 2 moitiés se superposent par pliage » ; « rectangle : 2 axes » ; « carré : 4 axes ». | Un axe de symétrie partage une figure en deux moitiés qui se superposent par pliage. Le rectangle a deux axes, le carré en a quatre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'étoile de mer »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plage à marée basse ; une étoile de mer orange dans une flaque ; Ti Margo, accroupie. | Salut ! Regarde cette étoile de mer : cinq bras, tous pareils ! |
| 01-question | L'étoile vue de dessus. Choix A « 1 », B « 5 », C « 2 ». | Question ! Combien d'axes de symétrie a mon étoile de mer ? A : un. B : cinq. C : deux. Mets pause, et choisis ! |
| 01b-reponse | Un axe par bras s'allume, un à un : « 1, 2, 3, 4, 5 » ; le choix B s'éclaire. | Réponse B ! Chaque axe passe par le bout d'un bras et par le centre : cinq bras, cinq axes ! |
| 02-commentaire | Un cercle ; « ? axes ». | À toi : combien d'axes de symétrie a un cercle ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 98 — `symetrie_completer` — « Compléter une figure par symétrie »

### Paysage (≈ 1 min 45) — « Le robot de la réalisatrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un studio de dessins animés ; Yasmine, tablette à la main, dessine la moitié du visage d'un robot sur une feuille quadrillée, un axe vertical vert au milieu. | Salut ! Yasmine est réalisatrice de dessins animés. Elle dessine la moitié du visage d'un robot, puis elle complète l'autre moitié par symétrie ! |
| 01-compter | Un coin du visage à « 3 carreaux » à gauche de l'axe ; son symétrique se pose à « 3 carreaux » à droite, sur la même ligne. | Pour chaque point, je compte les carreaux jusqu'à l'axe. Ce coin est à trois carreaux à gauche : son symétrique sera à trois carreaux à droite, sur la même ligne. |
| 02-relier | Les autres coins se placent un à un ; on les relie dans le même ordre. | Je fais pareil pour chaque coin, puis je relie les points dans le même ordre. L'autre moitié apparaît ! |
| 03-verifier | La feuille se plie sur l'axe : les deux moitiés se superposent. | Pour vérifier, je plie le long de l'axe : les deux moitiés doivent se superposer. |
| 04-question | Le trou de l'œil gauche à « 2 carreaux » de l'axe ; à droite, trois places : E à 4 carreaux, F à 2 carreaux sur la même ligne, G à 2 carreaux une ligne plus haut. Choix A « en E, à 4 carreaux », B « en F, à 2 carreaux, sur la même ligne », C « en G, à 2 carreaux, une ligne plus haut ». | Question ! L'œil gauche est à deux carreaux de l'axe. Où dessiner l'œil droit ? A : en E, à quatre carreaux. B : en F, à deux carreaux, sur la même ligne. C : en G, à deux carreaux, une ligne plus haut. Mets pause, et choisis ! |
| 04b-reponse | L'œil se pose en F ; « même distance, même ligne » ; E et G se barrent ; le choix B s'éclaire. | Réponse B ! Même distance de l'axe, et même ligne : F. E est à quatre carreaux, et G est monté d'une ligne : le robot loucherait ! |
| 05-question | À gauche, une antenne part vers la gauche en montant. Choix A « vers la droite, en montant », B « vers la gauche, en montant », C « vers la droite, en descendant ». | Question ! À gauche, l'antenne part vers la gauche, en montant. Comment part l'antenne symétrique, de l'autre côté ? A : vers la droite, en montant. B : vers la gauche, en montant. C : vers la droite, en descendant. Mets pause, et choisis ! |
| 05b-reponse | L'antenne se reflète dans l'axe ; « gauche ↔ droite » ; « le haut reste en haut » ; le choix A s'éclaire. | Réponse A ! Dans le miroir de l'axe, la gauche devient la droite, mais le haut reste en haut. B a recopié l'antenne sans la retourner, et C l'a fait descendre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je compte jusqu'à l'axe » ; « 2. je reporte de l'autre côté, même ligne » ; « 3. je relie dans le même ordre ». | Pour compléter par symétrie, je compte les carreaux jusqu'à l'axe, je reporte de l'autre côté sur la même ligne, puis je relie dans le même ordre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le terrain de foot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de foot vu d'en haut, seule la moitié gauche est tracée ; Ti Margo, craie en main. | Salut ! Je trace le terrain de foot, mais je n'ai fait que la moitié gauche ! |
| 01-question | La ligne du milieu en pointillés verts ; le but gauche collé au bord gauche. Choix A « au milieu du terrain », B « juste à droite de la ligne du milieu », C « collé au bord droit ». | Question ! La ligne du milieu est l'axe de symétrie. Mon but gauche est collé au bord gauche. Où dessiner l'autre but ? A : au milieu du terrain. B : juste à droite de la ligne du milieu. C : collé au bord droit. Mets pause, et choisis ! |
| 01b-reponse | Le but droit se dessine, collé au bord droit ; « même distance de l'axe » ; le choix C s'éclaire. | Réponse C ! Le but gauche est au plus loin de l'axe : son symétrique aussi, collé au bord droit. Coup d'envoi ! |
| 02-commentaire | Le rond central, coupé par la ligne du milieu ; « ? ». | À toi : le rond central, faut-il le compléter, ou est-il déjà symétrique ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 99 — `symetrie_construire` — « Construire le symétrique d'un point ou d'une figure »

### Paysage (≈ 1 min 45) — « La moustache du barbier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon de barbier, fauteuil en cuir ; Ilyes, ciseaux et peigne, dessine un modèle de moustache sur une feuille quadrillée. | Salut ! Ilyes est barbier : il taille les barbes et les moustaches. Une belle moustache doit être symétrique ! |
| 01-axe | L'axe vertical vert passe au milieu du nez ; le bout gauche de la moustache, le point E. | L'axe passe au milieu du nez. Le bout gauche de la moustache est le point E. Je cherche son symétrique, de l'autre côté. |
| 02-perpendiculaire | Depuis E, une flèche va droit vers l'axe, à angle droit, petit carré ; « 4 carreaux ». | Je pars de E, et je vais tout droit vers l'axe, à angle droit : quatre carreaux. |
| 03-reporter | De l'autre côté, encore « 4 carreaux », sur la même ligne ; « E′ » apparaît. | Puis je continue tout droit, encore quatre carreaux, de l'autre côté. Voici le point E prime, le symétrique de E ! |
| 04-question | Le point F, à « 3 carreaux » à droite de l'axe. Choix A « à 3 carreaux à droite de F », B « à 6 carreaux à gauche de l'axe », C « à 3 carreaux à gauche de l'axe ». | Question ! Le point F est à trois carreaux à droite de l'axe. Où est son symétrique ? A : à trois carreaux à droite de F. B : à six carreaux à gauche de l'axe. C : à trois carreaux à gauche de l'axe. Mets pause, et choisis ! |
| 04b-reponse | « 3 carreaux » de chaque côté de l'axe ; F′ se pose ; sous B : « 6 : c'est depuis F » ; le choix C s'éclaire. | Réponse C ! Le symétrique est à la même distance de l'axe, de l'autre côté : trois carreaux à gauche. B a compté six carreaux depuis l'axe : c'est la distance depuis F ! Et A reste du même côté. |
| 05-question | Le point G, pile sur l'axe, au bout du nez. Choix A « un point de l'autre côté, à 1 carreau », B « le point G lui-même », C « il n'en a pas ». | Question ! Le point G est pile sur l'axe, au bout du nez. Quel est son symétrique ? A : un point de l'autre côté, à un carreau. B : le point G lui-même. C : il n'en a pas. Mets pause, et choisis ! |
| 05b-reponse | « G : 0 carreau de l'axe » ; G clignote sans bouger ; le choix B s'éclaire. | Réponse B ! G est à zéro carreau de l'axe : son symétrique est à zéro carreau aussi. C'est G lui-même ! Un point de l'axe ne bouge pas. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. vers l'axe, à angle droit » ; « 2. même distance, de l'autre côté » ; « un point de l'axe ne bouge pas ». | Pour construire le symétrique d'un point, je vais vers l'axe à angle droit, je compte, et je reporte la même distance de l'autre côté. Un point de l'axe ne bouge pas ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La natation synchronisée »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piscine ; deux nageuses font les mêmes gestes, face à face ; Ti Margo, pince-nez, au bord. | Salut ! En natation synchronisée, les nageuses font les mêmes gestes, comme dans un miroir ! |
| 01-question | La piscine vue d'en haut, quadrillée, l'axe vert au milieu ; Ti Margo à « 2 carreaux » à gauche. Choix A « à 2 carreaux à droite », B « à 4 carreaux à droite », C « à 2 carreaux à gauche ». | Question ! Je suis à deux carreaux à gauche de l'axe. Où doit se placer ma partenaire ? A : à deux carreaux à droite. B : à quatre carreaux à droite. C : à deux carreaux à gauche. Mets pause, et choisis ! |
| 01b-reponse | La partenaire se pose à 2 carreaux à droite ; « même distance, de l'autre côté » ; le choix A s'éclaire. | Réponse A ! Même distance de l'axe, de l'autre côté : deux carreaux à droite. Et on lève le bras en même temps ! |
| 02-commentaire | Ti Margo recule de « 3 carreaux » ; « ? ». | À toi : si je m'éloigne de l'axe de trois carreaux, que doit faire ma partenaire ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 100 — `symetrie_propriete` — « Utiliser les propriétés de la symétrie »

### Paysage (≈ 1 min 45) — « Le reflet du pilote de montgolfière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un lac calme au lever du jour ; une montgolfière descend ; Jonas, dans la nacelle, regarde le reflet du ballon dans l'eau. | Salut ! Jonas est pilote de montgolfière. Au-dessus du lac, il voit son ballon, et son reflet dans l'eau : une figure symétrique ! |
| 01-axe | La surface du lac devient un axe horizontal vert ; le ballon au-dessus, le reflet en dessous. | Le bord de l'eau est l'axe de symétrie. Le reflet est le symétrique du ballon. |
| 02-longueurs | Une corde du ballon et son reflet, codées pareil ; « même longueur » ; « mêmes angles ». | La symétrie garde les longueurs : le reflet a exactement la même taille que le ballon. Elle garde aussi les angles. |
| 03-perpendiculaire | Le haut du ballon E et son reflet E′ reliés : le segment coupe l'axe à angle droit, petit carré ; deux moitiés codées pareil. | Je relie le haut du ballon et son reflet : le segment coupe l'axe à angle droit, et l'axe le coupe en son milieu. |
| 04-question | La nacelle à « 12 m » au-dessus de l'eau. Choix A « 12 m sous l'eau », B « 24 m sous l'eau », C « 6 m sous l'eau ». | Question ! La nacelle est à douze mètres au-dessus du lac. À quelle profondeur voit-on son reflet ? A : douze mètres sous l'eau. B : vingt-quatre mètres sous l'eau. C : six mètres sous l'eau. Mets pause, et choisis ! |
| 04b-reponse | « 12 m » au-dessus, « 12 m » en dessous ; sous B : « de la nacelle au reflet » ; sous C : « la moitié » ; le choix A s'éclaire. | Réponse A ! Le reflet est à la même distance de l'axe que la nacelle : douze mètres. B a compté de la nacelle jusqu'au reflet, et C a pris la moitié ! |
| 05-question | Le ballon et son reflet côte à côte. Choix A « le haut reste en haut », B « les longueurs et les angles », C « rien, tout est changé ». | Question ! Dans le reflet, qu'est-ce que la symétrie garde ? A : le haut reste en haut. B : les longueurs et les angles. C : rien, tout est changé. Mets pause, et choisis ! |
| 05b-reponse | Les longueurs codées pareil des deux côtés ; le haut du ballon se retrouve en bas dans l'eau ; le choix B s'éclaire. | Réponse B ! Les longueurs et les angles ne changent pas. Mais le reflet est à l'envers : le haut du ballon se retrouve en bas ! Et C oublie que les tailles sont gardées. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « mêmes longueurs, mêmes angles » ; « même distance de l'axe » ; « [EE′] coupé à angle droit, en son milieu ». | La symétrie garde les longueurs et les angles. Un point et son symétrique sont à la même distance de l'axe, et le segment qui les relie coupe l'axe à angle droit, en son milieu ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le miroir du gymnase »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase, un grand miroir au mur ; Ti Margo, en tenue de gym, devant. | Salut ! Je m'entraîne devant le grand miroir du gymnase ! |
| 01-question | « 2 m » entre Ti Margo et le miroir. Choix A « 2 m », B « 1 m », C « 4 m ». | Question ! Je suis à deux mètres du miroir. À quelle distance de moi est mon reflet ? A : deux mètres. B : un mètre. C : quatre mètres. Mets pause, et choisis ! |
| 01b-reponse | « 2 m » devant, « 2 m » derrière le miroir ; « 2 + 2 = 4 » ; le choix C s'éclaire. | Réponse C ! Mon reflet est à deux mètres derrière le miroir, et moi deux mètres devant : deux plus deux, quatre mètres. A ne compte que jusqu'au miroir ! |
| 02-commentaire | Ti Margo lève la main droite ; « ? ». | À toi : je lève la main droite. Mon reflet lève quelle main ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 101 — `symetrie_defi` — « Résoudre un défi de symétrie »

### Paysage (≈ 1 min 50) — « Les sculptures de la sculptrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de copeaux ; Lise, lunettes de protection, ponce une grande sculpture en bois en forme de figure. | Salut ! Lise est sculptrice. Ses sculptures sont des figures géantes, et elle cherche tous leurs axes de symétrie ! |
| 01-methode | « Défi : 1. je plie dans ma tête » ; « 2. chaque coin retombe sur un coin » ; « 3. je compte tous les axes ». | Dans un défi de symétrie, je plie dans ma tête, je vérifie que chaque coin retombe sur un coin, et je compte tous les axes, sans en oublier. |
| 02-equilateral | Un triangle équilatéral et ses 3 axes, chacun d'un sommet au milieu du côté d'en face. | Ce triangle équilatéral a trois axes : chacun part d'un sommet et coupe le côté d'en face en son milieu. |
| 03-isocele | Un triangle isocèle et son seul axe, entre les deux côtés égaux. | Un triangle isocèle n'en a qu'un seul : celui qui passe entre ses deux côtés égaux. |
| 04-question | Une sculpture en losange, sans angle droit. Choix A « 2 », B « 4 », C « 1 ». | Question ! Combien d'axes de symétrie a ce losange ? A : deux. B : quatre. C : un. Mets pause, et choisis ! |
| 04b-reponse | Les deux diagonales en pointillés verts : les moitiés se superposent ; un pli par les milieux des côtés : ça dépasse ; le choix A s'éclaire. | Réponse A ! Ses deux axes sont ses diagonales. Les plis par les milieux des côtés ne marchent pas : ça, c'est pour le carré. B le confond avec le carré ! |
| 05-question | Trois sculptures : un carré, un hexagone régulier, un grand cercle. Choix A « le carré », B « l'hexagone régulier », C « le cercle ». | Question ! Lise hésite entre trois sculptures : un carré, un hexagone régulier, et un grand cercle. Laquelle a le plus d'axes de symétrie ? A : le carré. B : l'hexagone régulier. C : le cercle. Mets pause, et choisis ! |
| 05b-reponse | « carré : 4 » ; « hexagone régulier : 6 » ; dans le cercle, des diamètres en pointillés tournent sans fin ; le choix C s'éclaire. | Réponse C ! Le carré a quatre axes, l'hexagone régulier six. Mais le cercle en a une infinité : chaque diamètre est un axe ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « triangle équilatéral : 3 » ; « losange : 2 » ; « carré : 4 » ; « cercle : une infinité ». | Dans un défi de symétrie, je plie dans ma tête et je compte tous les axes : trois pour le triangle équilatéral, deux pour le losange, quatre pour le carré, et une infinité pour le cercle ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le flocon de neige »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt sous la neige ; un flocon se pose sur le gant de Ti Margo, en gros plan. | Salut ! Un flocon s'est posé sur mon gant. Regarde : six branches, toutes pareilles ! |
| 01-question | Le flocon en grand. Choix A « 3 », B « 6 », C « 2 ». | Question ! Combien d'axes de symétrie a mon flocon ? A : trois. B : six. C : deux. Mets pause, et choisis ! |
| 01b-reponse | Trois axes par les branches, puis trois entre les branches ; « 3 + 3 = 6 » ; le choix B s'éclaire. | Réponse B ! Trois axes passent par les branches, et trois autres entre les branches : six en tout. A en oublie la moitié ! |
| 02-commentaire | Un prénom en majuscules sur la neige ; « ? ». | À toi : écris ton prénom en majuscules. Quelles lettres ont un axe de symétrie ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 102 — `reperage_quadrillage` — « Se repérer sur un quadrillage »

### Paysage (≈ 1 min 40) — « Le plan de l'agent de voyages »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une agence de voyages ; Sacha, derrière son bureau, déplie pour ses clients le plan quadrillé d'une ville. | Salut ! Sacha est agent de voyages. Pour que ses clients trouvent tout dans la ville, il leur donne un plan quadrillé ! |
| 01-colonnes-lignes | Le plan : une lettre en haut de chaque colonne, un nombre au bout de chaque ligne. | Sur le plan, chaque colonne a une lettre, et chaque ligne a un nombre. |
| 02-case | La colonne E s'éclaire, puis la ligne 3 ; leur case commune se colore ; « E3 ». | Une case se nomme avec sa colonne, puis sa ligne. Cette case est dans la colonne E, sur la ligne trois : c'est la case E trois. |
| 03-ordre | « d'abord la lettre, puis le nombre ». | D'abord la lettre de la colonne, ensuite le nombre de la ligne. |
| 04-question | Une statue de lion dans la case de la colonne F, ligne 2. Choix A « 2F », B « F3 », C « F2 ». | Question ! Dans quelle case est la statue du lion ? A : deux F. B : F trois. C : F deux. Mets pause, et choisis ! |
| 04b-reponse | La colonne F, puis la ligne 2 s'éclairent ; sous A : « le nombre d'abord ? non » ; sous B : « mauvaise ligne » ; le choix C s'éclaire. | Réponse C ! Colonne F, ligne deux : F deux. A met le nombre en premier, et B se trompe de ligne ! |
| 05-question | Le musée en « G5 », une fontaine en « G2 ». Choix A « la même colonne », B « la même ligne », C « rien du tout ». | Question ! Le musée est en G cinq, et la fontaine en G deux. Qu'ont-elles en commun ? A : la même colonne. B : la même ligne. C : rien du tout. Mets pause, et choisis ! |
| 05b-reponse | La colonne G s'éclaire de haut en bas, les deux cases dedans ; le choix A s'éclaire. | Réponse A ! Même lettre G : même colonne. Elles sont l'une au-dessus de l'autre. B confond la lettre et le nombre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « case = lettre de la colonne, puis nombre de la ligne » ; « même lettre : même colonne » ; « même nombre : même ligne ». | Sur un quadrillage, une case se nomme avec la lettre de sa colonne, puis le nombre de sa ligne. Même lettre : même colonne. Même nombre : même ligne ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'échiquier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un club d'échecs ; Ti Margo devant un échiquier, un cavalier à la main ; les lettres en bas, les chiffres sur le côté. | Salut ! Aux échecs, chaque case a un nom : une lettre, puis un chiffre ! |
| 01-question | Le cavalier dans la colonne g, sur la ligne 1. Choix A « 1g », B « g1 », C « h1 ». | Question ! Regarde la colonne et la ligne. Comment s'appelle la case de mon cavalier ? A : un g. B : g un. C : h un. Mets pause, et choisis ! |
| 01b-reponse | La colonne g, puis la ligne 1 s'éclairent ; « g1 » ; le choix B s'éclaire ; le cavalier saute. | Réponse B ! La lettre de la colonne, puis le chiffre de la ligne : g un. Et hop, le cavalier saute ! |
| 02-commentaire | L'échiquier entier ; « 8 colonnes », « 8 lignes » ; « ? cases ». | À toi : huit colonnes, et huit lignes. Combien y a-t-il de cases sur l'échiquier ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 103 — `reperage_coordonnees` — « Lire les coordonnées d'un point »

### Paysage (≈ 1 min 45) — « La carte de la cartographe »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un bureau rempli de cartes ; Maëlys trace une carte de randonnée sur un repère quadrillé. | Salut ! Maëlys est cartographe : elle dessine des cartes. Sur sa carte, chaque refuge a des coordonnées ! |
| 01-origine | Le repère, axes gradués ; le coin en bas à gauche clignote : « (0 ; 0) : l'origine ». | Tout part de l'origine, le point zéro, zéro, en bas à gauche. |
| 02-lire | Le refuge R : depuis l'origine, « → 4 », puis « ↑ 3 » ; « R (4 ; 3) ». | Pour lire les coordonnées du refuge R, je pars de l'origine : j'avance de quatre vers la droite, puis je monte de trois. R a pour coordonnées quatre, trois. |
| 03-ordre | Deux points s'éclairent, (4 ; 3) et (3 ; 4) ; « (4 ; 3) ≠ (3 ; 4) » ; « d'abord →, ensuite ↑ ». | L'ordre compte ! D'abord vers la droite, ensuite vers le haut. Quatre, trois et trois, quatre : deux endroits différents. |
| 04-question | Le lac L, sur un croisement. Choix A « (5 ; 2) », B « (2 ; 5) », C « (5 ; 5) ». | Question ! Quelles sont les coordonnées du lac L ? A : cinq, deux. B : deux, cinq. C : cinq, cinq. Mets pause, et choisis ! |
| 04b-reponse | Depuis l'origine : « → 5 », puis « ↑ 2 » ; sous B : « l'ordre inversé » ; sous C : « trop haut » ; le choix A s'éclaire. | Réponse A ! De l'origine, j'avance de cinq vers la droite, puis je monte de deux : cinq, deux. B inverse l'ordre, et C monte trop haut ! |
| 05-question | Le pont P, posé sur l'axe du bas, à 6. Choix A « (0 ; 6) », B « (6 ; 6) », C « (6 ; 0) ». | Question ! Le pont P est posé sur l'axe du bas, à six. Quelles sont ses coordonnées ? A : zéro, six. B : six, six. C : six, zéro. Mets pause, et choisis ! |
| 05b-reponse | « → 6 », puis « ↑ 0 » ; « (6 ; 0) » ; le choix C s'éclaire. | Réponse C ! J'avance de six vers la droite, et je ne monte pas du tout : six, zéro. A met le zéro au mauvais endroit, et B monte de six ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je pars de l'origine (0 ; 0) » ; « d'abord →, ensuite ↑ » ; « (→ ; ↑) ». | Pour lire les coordonnées, je pars de l'origine : d'abord vers la droite, ensuite vers le haut. Et j'écris les deux nombres dans cet ordre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La pétanque »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de pétanque, un repère tracé dans le sable ; Ti Margo, une boule à la main. | Salut ! Pour savoir qui a gagné, je repère le cochonnet sur mon quadrillage ! |
| 01-question | Le cochonnet sur un croisement. Choix A « (4 ; 3) », B « (3 ; 4) », C « (3 ; 3) ». | Question ! Quelles sont les coordonnées du cochonnet ? A : quatre, trois. B : trois, quatre. C : trois, trois. Mets pause, et choisis ! |
| 01b-reponse | « → 3 », puis « ↑ 4 » ; « (3 ; 4) » ; le choix B s'éclaire. | Réponse B ! Trois vers la droite, puis quatre vers le haut : trois, quatre. Je pointe ou je tire ? |
| 02-commentaire | Une boule en « (5 ; 4) » ; « ? ». | À toi : ma boule est en cinq, quatre. Est-elle à la même hauteur que le cochonnet ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 104 — `reperage_placer_point` — « Placer un point à partir de ses coordonnées »

### Paysage (≈ 1 min 45) — « Les étoiles de l'astronome »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La nuit, un observatoire ; Nolan, l'œil au télescope ; une carte du ciel sur un repère. | Salut ! Nolan est astronome : il observe les étoiles. Sur sa carte du ciel, il place chaque nouvelle étoile avec ses coordonnées ! |
| 01-placer | « (2 ; 5) » ; depuis l'origine, « → 2 », puis « ↑ 5 » ; une étoile se pose. | Pour placer l'étoile deux, cinq, je pars de l'origine. J'avance de deux vers la droite, puis je monte de cinq. Je marque le point. |
| 02-croisement | L'étoile brille sur un croisement de lignes ; une autre, mal posée au milieu d'une case, se barre. | Attention : le point se place sur un croisement de lignes, pas au milieu d'une case. |
| 03-verifier | Sous l'étoile, « 2 » ; à sa hauteur, « 5 ». | Je vérifie : sous mon étoile, je lis deux ; à sa hauteur, je lis cinq. C'est juste ! |
| 04-question | « comète : (6 ; 1) » ; trois croisements marqués : E en (1 ; 6), F en (6 ; 1), G en (6 ; 6). Choix A « en E », B « en F », C « en G ». | Question ! Nolan doit placer une comète en six, un. Où la met-il ? A : en E. B : en F. C : en G. Mets pause, et choisis ! |
| 04b-reponse | « → 6 », puis « ↑ 1 » : la comète se pose en F ; sous A : « (1 ; 6) : l'ordre inversé » ; sous C : « trop haut » ; le choix B s'éclaire. | Réponse B ! Six vers la droite, puis un vers le haut : c'est F. E, c'est un, six : l'ordre inversé. Et G est trop haut ! |
| 05-question | « planète : (0 ; 4) ». Choix A « sur l'axe vertical », B « sur l'axe horizontal », C « à l'origine ». | Question ! Nolan place une planète en zéro, quatre. Où sera-t-elle ? A : sur l'axe vertical. B : sur l'axe horizontal. C : à l'origine. Mets pause, et choisis ! |
| 05b-reponse | « → 0 » : pas un pas ; « ↑ 4 » le long de l'axe vertical ; la planète s'y pose ; le choix A s'éclaire. | Réponse A ! Zéro vers la droite : je ne bouge pas. Puis je monte de quatre, le long de l'axe vertical. L'origine, c'est zéro, zéro ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1er nombre : → » ; « 2e nombre : ↑ » ; « sur un croisement ». | Pour placer un point, je pars de l'origine : le premier nombre vers la droite, le second vers le haut. Et je marque le croisement ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La tortue marine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Sous l'eau, un récif ; une tortue marine nage, une petite balise sur sa carapace ; Ti Margo, masque et tuba. | Salut ! Cette tortue marine porte une balise. Grâce à elle, on la repère sur une grille ! |
| 01-question | « balise : (3 ; 2) » ; trois croisements : E en (2 ; 3), F en (3 ; 3), G en (3 ; 2). Choix A « en E », B « en F », C « en G ». | Question ! La balise de la tortue indique trois, deux. Où est-elle sur la grille ? A : en E. B : en F. C : en G. Mets pause, et choisis ! |
| 01b-reponse | « → 3 », puis « ↑ 2 » : la tortue se pose en G ; le choix C s'éclaire. | Réponse C ! Trois vers la droite, puis deux vers le haut : c'est G. Elle nage tranquille ! |
| 02-commentaire | La tortue avance d'un carreau vers la droite ; « ? ». | À toi : la tortue avance d'un carreau vers la droite. Quelles sont ses nouvelles coordonnées ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 105 — `reperage_deplacement` — « Décrire un déplacement sur quadrillage »

### Paysage (≈ 1 min 45) — « Les colis de la pilote de drone »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un champ ; Léonie, manette en main, fait voler un drone qui porte un petit colis. | Salut ! Léonie est pilote de drone : elle livre des colis dans les villages. Elle guide son drone sur un quadrillage. |
| 01-decrire | Départ « (1 ; 1) » ; flèches « → 3 », puis « ↑ 2 » ; arrivée « (4 ; 3) ». | Le drone part de un, un. Il va de trois carreaux vers la droite, puis de deux vers le haut. Il arrive en quatre, trois. |
| 02-ajouter | « → : 1 + 3 = 4 » ; « ↑ : 1 + 2 = 3 ». | Vers la droite, j'ajoute au premier nombre. Vers le haut, j'ajoute au second. |
| 03-enlever | Flèches « ← » et « ↓ » ; « j'enlève ». | Vers la gauche ou vers le bas, j'enlève. |
| 04-question | Départ « (2 ; 1) », arrivée « (5 ; 4) ». Choix A « 3 vers le haut, 4 vers la droite », B « 4 vers la droite, 3 vers le haut », C « 3 vers la droite, 3 vers le haut ». | Question ! Le drone part de deux, un, et doit arriver en cinq, quatre. Quel déplacement ? A : trois vers le haut, et quatre vers la droite. B : quatre vers la droite, et trois vers le haut. C : trois vers la droite, et trois vers le haut. Mets pause, et choisis ! |
| 04b-reponse | « 5 − 2 = 3 → » ; « 4 − 1 = 3 ↑ » ; le drone suit les flèches ; le choix C s'éclaire. | Réponse C ! De deux à cinq, j'avance de trois vers la droite. De un à quatre, je monte de trois. A et B ont compté un carreau de trop vers la droite ! |
| 05-question | Départ « (6 ; 5) » ; « ← 2 », puis « ↓ 3 ». Choix A « (8 ; 8) », B « (4 ; 2) », C « (4 ; 8) ». | Question ! Le drone est en six, cinq. Il va de deux vers la gauche, puis de trois vers le bas. Où arrive-t-il ? A : huit, huit. B : quatre, deux. C : quatre, huit. Mets pause, et choisis ! |
| 05b-reponse | « 6 − 2 = 4 » ; « 5 − 3 = 2 » ; « (4 ; 2) » ; le choix B s'éclaire. | Réponse B ! Vers la gauche, six moins deux : quatre. Vers le bas, cinq moins trois : deux. Arrivée : quatre, deux. A a tout ajouté, et C a ajouté en descendant ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « → ou ↑ : j'ajoute » ; « ← ou ↓ : j'enlève ». | Pour décrire un déplacement, je compte les carreaux : vers la droite ou vers le haut, j'ajoute ; vers la gauche ou vers le bas, j'enlève ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le parapente »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Au-dessus du lagon de Saint-Leu, à La Réunion ; Ti Margo en parapente, le lagon turquoise en bas ; « Saint-Leu, La Réunion ». | Salut ! Je vole en parapente au-dessus du lagon de Saint-Leu, à La Réunion ! |
| 01-question | Un quadrillage sur la vue : départ « (2 ; 5) », atterrissage « (6 ; 1) ». Choix A « 4 vers la droite, 4 vers le bas », B « 4 vers la droite, 4 vers le haut », C « 6 vers la droite, 1 vers le bas ». | Question ! Je pars de deux, cinq, et j'atterris en six, un. Quel est mon déplacement ? A : quatre vers la droite, quatre vers le bas. B : quatre vers la droite, quatre vers le haut. C : six vers la droite, un vers le bas. Mets pause, et choisis ! |
| 01b-reponse | « 6 − 2 = 4 → » ; « 5 − 1 = 4 ↓ » ; Ti Margo atterrit sur la plage ; le choix A s'éclaire. | Réponse A ! De deux à six : quatre vers la droite. De cinq à un : quatre vers le bas. Atterrissage parfait sur la plage ! |
| 02-commentaire | Le point de départ, tout là-haut ; « ? ». | À toi : pour revenir au départ, quel déplacement dois-je faire ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 106 — `reperage_defi` — « Résoudre un défi de repérage »

### Paysage (≈ 1 min 50) — « Les capteurs du volcanologue »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un volcan qui fume ; Ethan, combinaison orange et casque, pose des capteurs autour du cratère. | Salut ! Ethan est volcanologue : il surveille les volcans. Il pose des capteurs autour du cratère, et il les note sur un repère. |
| 01-methode | « Défi : 1. je dessine » ; « 2. je compte les carreaux » ; « 3. je vérifie ». | Dans un défi de repérage, je dessine sur le quadrillage, je compte les carreaux, et je vérifie mes coordonnées. |
| 02-trois-coins | Trois capteurs en « (1 ; 1) », « (5 ; 1) », « (5 ; 5) » ; trois côtés d'un carré se dessinent. | Un exemple ! Trois capteurs sont en un, un ; cinq, un ; et cinq, cinq. Ils dessinent trois coins d'un carré. |
| 03-quatrieme | Le quatrième coin se pose au-dessus du premier : « (1 ; 5) ». | Le quatrième coin est au-dessus du premier, à la hauteur du troisième : un, cinq. |
| 04-question | Deux capteurs en « (1 ; 3) » et « (7 ; 3) » ; le centre du cratère pile au milieu. Choix A « (3 ; 3) », B « (4 ; 3) », C « (4 ; 6) ». | Question ! Deux capteurs sont en un, trois et en sept, trois. Le centre du cratère est pile au milieu. Quelles sont ses coordonnées ? A : trois, trois. B : quatre, trois. C : quatre, six. Mets pause, et choisis ! |
| 04b-reponse | « de 1 à 7 : 6 carreaux » ; « 6 ÷ 2 = 3 » ; « 1 + 3 = 4 » ; « (4 ; 3) » ; le choix B s'éclaire. | Réponse B ! De un à sept, il y a six carreaux. La moitié, trois. Je pars de un, et j'avance de trois : quatre. Le centre est en quatre, trois. A oublie de partir de un, et C double la hauteur ! |
| 05-question | Le robot d'Ethan part de « (3 ; 2) » : « → 4 », « ↑ 3 », puis « ← 1 ». Choix A « (7 ; 5) », B « (8 ; 5) », C « (6 ; 5) ». | Question ! Le robot d'Ethan part de trois, deux. Il va de quatre vers la droite, de trois vers le haut, puis d'un vers la gauche. Où arrive-t-il ? A : sept, cinq. B : huit, cinq. C : six, cinq. Mets pause, et choisis ! |
| 05b-reponse | « 3 + 4 − 1 = 6 » ; « 2 + 3 = 5 » ; « (6 ; 5) » ; le choix C s'éclaire. | Réponse C ! Trois plus quatre, sept, moins un, six. Et deux plus trois, cinq. Il arrive en six, cinq. A oublie le pas vers la gauche, et B l'ajoute au lieu de l'enlever ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je dessine » ; « je compte les carreaux » ; « je vérifie : d'abord →, ensuite ↑ ». | Dans un défi de repérage, je dessine, je compte les carreaux, et je vérifie chaque nombre : d'abord vers la droite, ensuite vers le haut ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le golf »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un green ; Ti Margo, club en main, la balle devant elle ; un drapeau au-dessus du trou. | Salut ! Au golf, je dois mettre la balle dans le trou, en un minimum de coups ! |
| 01-question | Un quadrillage sur le green : la balle en « (1 ; 2) », le trou en « (5 ; 2) ». Choix A « 4 vers la droite », B « 5 vers la droite », C « 4 vers le haut ». | Question ! Ma balle est en un, deux, et le trou en cinq, deux. Quel déplacement pour la balle ? A : quatre vers la droite. B : cinq vers la droite. C : quatre vers le haut. Mets pause, et choisis ! |
| 01b-reponse | « même 2e nombre : même hauteur » ; « 5 − 1 = 4 → » ; la balle roule dans le trou ; le choix A s'éclaire. | Réponse A ! Même second nombre : la balle reste à la même hauteur. De un à cinq, quatre carreaux vers la droite. Dans le trou ! |
| 02-commentaire | Le trou suivant en « (5 ; 6) » ; « ? ». | À toi : le trou suivant est en cinq, six. Quel déplacement depuis cinq, deux ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
