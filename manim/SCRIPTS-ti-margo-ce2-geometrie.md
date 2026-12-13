# Ti Margo : fin du CE2, lot 5, droites, angles et figures planes (13 micros), paysage + short, 13/12/2026

Décision de Frédéric (12/12) : « lance les lots 3 à 6 du CE2 ». Lots 1 et 2 finis, lot 3 (fractions, calcul mental) soumis, lot 4 (durées, données) validé le 13/12.
Ce lot 5 couvre les 6 micros de la notion `droites_angles` (`ce2_droite_alignement`, `ce2_angle_droit`, `ce2_angle_droit_codage`,
`ce2_segments_codage`, `ce2_droite_perpendiculaire`, `ce2_droite_defi`) et les 7 micros de la notion `figures_planes`
(`ce2_figure_reconnaitre`, `ce2_figure_triangle_rectangle`, `ce2_figure_losange`, `ce2_figure_proprietes`, `ce2_figure_construire`,
`ce2_figure_cercle`, `ce2_figure_defi`), dans l'ordre de `lib/tutor-v4/knowledge/maths/ce2/microSkills.ts`.
Modèle suivi : le lot 4 du CE2 (`SCRIPTS-ti-margo-ce2-durees-donnees.md`) ; périmètre et pièges des banques du coach
(`lib/tutor-v4/questionBank/ce2/maths/droites-angles.bank.ts`, `figures-planes.bank.ts`).

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL, et la question
  vient de son travail : clôturier, escaliéteur, coffreuse, zingueuse, ferrailleur, dalleuse, émailleuse, échafaudeur, marqueteur,
  matelassière, enseigniste, chapelière, orfèvre. 7 femmes, 6 hommes.
  Aucun métier déjà pris dans un script Ti Margo : contrôlé le 13/12 par grep -i sur le TEXTE ENTIER des 18 `manim/SCRIPTS-ti-margo-*.md`
  (racines clôturi, escaliéteu, coffreu, zingu, ferrailleu, dalleu, émaill, échafaudeu, marqueteu, matelassi, enseignist, chapeli,
  orfèvre : masculin ET féminin), 0 occurrence pour chacun. Aucun lieu nommé.
  Les shorts partent du sport (corner, basket, tennis, plots d'entraînement de foot, rond central, skate, baseball, boxe, beach-volley, tapis de gym) ou de la
  nature (canetons, libellule, ronds dans la mare). Aucune touche réunionnaise (règle des ≈ 4 %).
- Périmètre du CE2 (BO n° 41 du 31/10/2024, repris du coach) : points alignés (vérifiés à la règle), segment (deux extrémités) et droite
  (sans fin) ; angle droit reconnu et tracé à l'équerre, même penché ; codage de l'angle droit (petit carré) et des segments de même
  longueur (petits traits) ; deux droites perpendiculaires (elles se coupent en formant un angle droit) ; carré, rectangle, triangle,
  cercle ; triangle rectangle et losange (nouveaux au CE2) ; côtés opposés du rectangle égaux, quatre côtés du carré égaux ; construire à
  la règle graduée et à l'équerre ; tracer un cercle au compas (centre, rayon, diamètre = deux rayons).
- À l'écran, les figures sont GRANDES, traits épais, sommets nommés en capitales ; le petit carré du codage et les petits traits bien
  visibles, d'une couleur vive ; l'équerre est dessinée en vrai (coin de l'équerre éclairé) ; un « jour » entre l'équerre et un angle
  est agrandi pour se voir ; les longueurs s'écrivent « 8 cm ».
- Les pièges suivent les indices du coach : « l'œil se trompe », presque aligné n'est pas aligné ; segment et droite confondus ; la
  règle graduée pour vérifier un angle ; un angle droit penché refusé ; un coin compté droit sans codage ; un trait et deux traits pris
  pour la même longueur ; les côtés d'en face pris pour perpendiculaires ; se couper ne suffit pas ; rectangle aux quatre côtés égaux ;
  losange forcément droit ; deux angles droits dans un triangle ; la pointe du compas sur le bord ; le diamètre pris pour l'écartement ;
  une figure nommée d'après sa position.
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 39 questions, 13 A, 13 B, 13 C ;
  dans un épisode (paysage et short), jamais deux fois la même lettre ; les choix chiffrés ne sont jamais rangés dans l'ordre ;
  jamais deux choix de même texte (vérifié par script).
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit.
  Les signes « = », « ÷ », « ≠ » à l'écran ; à la voix « égale », « divisé par ».
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons des lots 1-4 : le titre « Ce que tu as appris » ne mord pas sur l'ardoise ; le poing de Ti Margo ne touche pas le bord
  en fin de paysage ; le compteur reste visible ; les cartes de question coupées à la main, sans mot seul, « Mets pause, et choisis ! » entier ;
  les choix longs (phrases) sur deux lignes au plus, en grand.

État : écrit le 13/12/2026 ; validé par Frédéric le 13/12 avec 10 retouches.

Séries prévues : `margo-gp-ce2` (shorts) et `margo-gp-ce2-paysage` (libres le 13/12 : 0 occurrence dans le manifeste, videos-r2, `dates-youtube-reservees.md` et `prototypes/ti-margo/films/`).
YouTube : une paire par jour, du 25/07/2028 au 06/08/2028 (réservé le 13/12 dans `dates-youtube-reservees.md` ; la dernière plage réservée finissait au 24/07/2028).
Dossiers R2 prévus : `ce2/maths/ti-margo/<num>-ce2-<ep>/`, numéros 61 à 73 à la suite du lot 4 (noms libres le 13/12).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 61 | `ce2_droite_alignement` | alignement | Les poteaux du clôturier | Les canetons en file | B, A · C | 25/07/2028 |
| 62 | `ce2_angle_droit` | angle-droit | Les marches de l'escaliéteur | Le poteau de corner | C, B · A | 26/07/2028 |
| 63 | `ce2_angle_droit_codage` | codage-angle | Le plan de la coffreuse | Le plan du terrain de basket | A, C · B | 27/07/2028 |
| 64 | `ce2_segments_codage` | codage-segments | Les gouttières de la zingueuse | Les ailes de la libellule | C, A · B | 28/07/2028 |
| 65 | `ce2_droite_perpendiculaire` | perpendiculaires | Les grilles du ferrailleur | Les lignes du court de tennis | B, C · A | 29/07/2028 |
| 66 | `ce2_droite_defi` | droites-defi | Les dalles de la dalleuse | Les plots de l'entraînement | A, B · C | 30/07/2028 |
| 67 | `ce2_figure_reconnaitre` | figures | Les plaques de l'émailleuse | Le rond central | C, B · A | 31/07/2028 |
| 68 | `ce2_figure_triangle_rectangle` | triangle-rectangle | Les barres de l'échafaudeur | La rampe de skate | A, C · B | 01/08/2028 |
| 69 | `ce2_figure_losange` | losange | Les losanges du marqueteur | Les bases du baseball | C, A · B | 02/08/2028 |
| 70 | `ce2_figure_proprietes` | proprietes | Les matelas de la matelassière | Le ring de boxe | B, A · C | 03/08/2028 |
| 71 | `ce2_figure_construire` | construire | L'enseigne de l'enseigniste | Le terrain de beach-volley | A, B · C | 04/08/2028 |
| 72 | `ce2_figure_cercle` | cercle | Les chapeaux de la chapelière | Les ronds dans la mare | C, B · A | 05/08/2028 |
| 73 | `ce2_figure_defi` | figures-defi | Les plaques de l'orfèvre | Le tapis de gym plié | A, C · B | 06/08/2028 |

---

## 61 — `ce2_droite_alignement` — « Points alignés, segments et droites »

### Paysage (≈ 1 min 30) — « Les poteaux du clôturier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand pré, une clôture en construction ; Gaspard, gants de cuir, enfonce un poteau de bois avec une masse ; des poteaux couchés dans l'herbe. | Salut ! Gaspard est clôturier : il plante les poteaux des clôtures autour des prés. Ses poteaux doivent être bien alignés. |
| 01-alignes | Vue de dessus : chaque poteau devient un point ; trois points ; une grande règle se pose sur les trois et les touche tous : « alignés ». | Vu de haut, chaque poteau est un point. Trois points sont alignés quand la même règle les touche tous les trois. |
| 02-segment | Un trait qui s'arrête net à ses deux bouts, les deux bouts éclairés : « segment : 2 extrémités » ; puis un trait qui sort des deux côtés de l'écran : « droite : sans fin ». | Un segment s'arrête à ses deux extrémités. Une droite, elle, continue sans fin des deux côtés : on n'en dessine qu'un morceau. |
| 03-oeil | Trois points qui ont l'air alignés ; la règle posée sur le premier et le dernier ; sous celui du milieu, un tout petit jour, agrandi à la loupe : « pas alignés ». | Attention : l'œil se trompe. On pose la règle sur deux points, et on regarde le troisième. Ici, un tout petit espace : ils ne sont pas alignés. |
| 04-question | Trois nouveaux poteaux vus de haut ; la règle sur les deux du bout ; sous le poteau du milieu, un tout petit espace. Choix A « oui, le petit espace ne compte pas », B « non, ils ne sont pas alignés », C « il faut regarder de plus loin ». | Question ! Gaspard pose sa règle sur deux poteaux. Sous le poteau du milieu, il reste un tout petit espace. Les trois poteaux sont-ils alignés ? A : oui, le petit espace ne compte pas. B : non, ils ne sont pas alignés. C : il faut regarder de plus loin. Mets pause, et choisis ! |
| 04b-reponse | Le jour sous le poteau du milieu, agrandi ; « presque aligné = pas aligné » ; sous C : « c'est la règle qui décide » ; le choix B s'éclaire. | Réponse B ! La règle touche deux poteaux, mais pas le troisième : ils ne sont pas alignés. Presque aligné, ce n'est pas aligné ! Et C, c'est faire confiance à l'œil : c'est la règle qui décide ! |
| 05-question | Gaspard tend un fil de fer d'un poteau à l'autre ; le fil s'arrête aux deux poteaux. Choix A « un segment », B « une droite », C « un point ». | Question ! Gaspard tend un fil de fer entre deux poteaux. Le fil s'arrête aux deux poteaux. En géométrie, c'est quoi ? A : un segment. B : une droite. C : un point. Mets pause, et choisis ! |
| 05b-reponse | Les deux bouts du fil s'éclairent : « 2 extrémités : un segment » ; sous B : « une droite ne s'arrête pas » ; le choix A s'éclaire. | Réponse A ! Le fil s'arrête aux deux poteaux : il a deux extrémités, c'est un segment. Une droite, elle, ne s'arrête jamais ! Et un point, c'est un seul endroit, sans longueur. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « alignés : la règle touche les 3 points » ; « segment : 2 extrémités » ; « droite : sans fin ». | Trois points sont alignés quand la règle les touche tous les trois. Un segment a deux extrémités. Une droite continue sans fin. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les canetons en file »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le bord d'une mare ; trois canetons marchent en file derrière leur mère ; Ti Margo, carnet à la main, les dessine en trois points. | Salut ! Trois canetons marchent en file derrière leur maman. Sont-ils vraiment alignés ? |
| 01-question | Les trois points sur le carnet. Choix A « je regarde de loin », B « je compte les canetons », C « je pose la règle sur deux, et je regarde le troisième ». | Question ! Pour le savoir, que dois-je faire ? A : je regarde de loin. B : je compte les canetons. C : je pose la règle sur deux, et je regarde le troisième. Mets pause, et choisis ! |
| 01b-reponse | La règle se pose sur deux points ; elle touche aussi le troisième : « alignés » ; le choix C s'éclaire. | Réponse C ! La règle sur deux canetons touche aussi le troisième : ils sont alignés. L'œil, lui, peut se tromper ! |
| 02-commentaire | Un segment avec ses deux bouts ; une droite qui sort de l'écran ; « ? ». | À toi : combien d'extrémités a un segment ? Et une droite ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 62 — `ce2_angle_droit` — « Reconnaître et tracer un angle droit à l'équerre »

### Paysage (≈ 1 min 30) — « Les marches de l'escaliéteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de copeaux ; Victor, tablier de toile et crayon à l'oreille, assemble un escalier de bois ; une grande équerre de bois pend au mur. | Salut ! Victor est escaliéteur : il fabrique des escaliers en bois. Le dessus et le devant de chaque marche doivent former un angle droit. |
| 01-equerre | L'équerre en grand ; son coin s'éclaire : « angle droit ». | Pour vérifier, il a son équerre. Le coin de l'équerre est un angle droit : c'est le modèle. |
| 02-verifier | Le coin de l'équerre glisse dans le coin d'une marche ; les deux bords collent : « angle droit » ; puis dans un coin plus ouvert : un jour apparaît, agrandi : « pas droit ». | On pose le coin de l'équerre dans l'angle. Si les deux bords collent, sans jour, l'angle est droit. S'il reste un jour, il n'est pas droit. |
| 03-penche | Un angle droit penché ; l'équerre tourne avec lui et le remplit : « droit, même penché ». | Un angle droit peut être penché. On tourne l'équerre avec lui : il reste droit. |
| 04-question | Trois coins de marches, marqués A, B et C ; l'équerre attend à côté. | Question ! Victor teste trois coins. Lequel est un angle droit ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | L'équerre remplit le coin C : « il colle » ; dans le coin A, un jour : « plus ouvert » ; le coin B ne laisse pas entrer l'équerre : « plus pointu » ; le choix C s'éclaire. | Réponse C ! L'équerre remplit exactement le coin C. Le coin A est plus ouvert : il reste un jour. Et le coin B est plus pointu : le coin de l'équerre n'y entre pas ! |
| 05-question | Sur l'établi : une règle graduée, une équerre, un compas. Choix A « la règle graduée », B « l'équerre », C « le compas ». | Question ! Pour vérifier un angle droit, quel instrument Victor prend-il ? A : la règle graduée. B : l'équerre. C : le compas. Mets pause, et choisis ! |
| 05b-reponse | L'équerre s'éclaire : « elle porte un angle droit » ; sous A : « la règle : des longueurs » ; sous C : « le compas : des cercles » ; le choix B s'éclaire. | Réponse B ! L'équerre porte un angle droit : c'est elle qui vérifie. La règle graduée mesure des longueurs, pas des angles. Et le compas trace des cercles ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « l'équerre : un angle droit » ; « le coin colle : angle droit » ; « droit, même penché ». | L'équerre porte un angle droit. Si son coin colle à l'angle, sans jour, l'angle est droit, même s'il est penché. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le poteau de corner »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le coin d'un terrain de foot, le petit drapeau de corner ; Ti Margo, crampons et ballon, une grande équerre à la main ; les deux lignes blanches qui se rejoignent. | Salut ! Je vais tirer un corner. Mais d'abord, je vérifie le coin du terrain avec mon équerre. |
| 01-question | L'équerre posée dans le coin des deux lignes : les bords collent. Choix A « un angle droit », B « un angle plus pointu », C « un angle plus ouvert ». | Question ! Les bords de l'équerre collent aux deux lignes, sans jour. C'est : A : un angle droit. B : un angle plus pointu. C : un angle plus ouvert. Mets pause, et choisis ! |
| 01b-reponse | Le coin s'éclaire : « il colle : angle droit » ; le choix A s'éclaire ; Ti Margo tire le corner. | Réponse A ! L'équerre colle, sans jour : c'est un angle droit. Je peux tirer mon corner ! |
| 02-commentaire | Une page de cahier ; ses coins ; « ? ». | À toi : combien d'angles droits trouves-tu sur une page de ton cahier ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 63 — `ce2_angle_droit_codage` — « Le codage de l'angle droit »

### Paysage (≈ 1 min 30) — « Le plan de la coffreuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chantier ; Romane, casque et gants, cloue des planches pour faire un grand moule ; un plan déplié sur une palette. | Salut ! Romane est coffreuse : elle fabrique avec des planches les moules où l'on coule le béton. Elle suit toujours son plan. |
| 01-carre | Le plan en grand ; un coin porte un petit carré de couleur : « petit carré = angle droit ». | Sur le plan, ce petit carré dans un coin, c'est un codage. Il veut dire : cet angle est droit. |
| 02-message | « le codage : une information » ; « pas besoin de vérifier ». | Le codage n'est pas une question : c'est une information. Pas besoin de vérifier : l'angle est droit. |
| 03-compter | Un moule en rectangle, un petit carré dans chaque coin, qui s'allument : « 1, 2, 3, 4 » ; « 4 angles droits codés ». | Ce moule a un petit carré dans chaque coin : un, deux, trois, quatre. Quatre angles droits codés. |
| 04-question | Le plan du moule d'un mur de pignon, en forme de maison, à cinq coins ; les 2 coins du bas portent un petit carré ; la pointe du toit a l'air droite, sans codage. Choix A « 2 », B « 5 », C « 3 ». | Question ! Sur ce plan, combien d'angles droits sont codés ? A : deux. B : cinq. C : trois. Mets pause, et choisis ! |
| 04b-reponse | Les petits carrés s'allument : « 1, 2 » ; la pointe du toit : « la pointe du toit : pas de petit carré, on ne compte pas » ; sous B : « tous les coins » ; le choix A s'éclaire. | Réponse A ! Je compte les petits carrés : un, deux. La pointe du toit a l'air droite, mais elle n'a pas de codage : on ne la compte pas ! Et cinq, ce sont tous les coins du moule. |
| 05-question | Un coin du plan avec son petit carré ; Romane tient une équerre. Choix A « oui, toujours », B « seulement si c'est penché », C « non, le codage le dit déjà ». | Question ! Ce coin porte un petit carré. Romane doit-elle le vérifier à l'équerre ? A : oui, toujours. B : seulement si c'est penché. C : non, le codage le dit déjà. Mets pause, et choisis ! |
| 05b-reponse | Le petit carré clignote : « une information sûre » ; sous B : « penché ou pas » ; le choix C s'éclaire. | Réponse C ! Le petit carré dit que l'angle est droit : c'est une information sûre. Et B, c'est un piège : penché ou pas, le codage suffit ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « petit carré = angle droit » ; « une information » ; « je compte seulement les codages ». | Un petit carré dans un coin dit que l'angle est droit. C'est une information. Et on ne compte que les angles codés. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le plan du terrain de basket »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de basket ; Ti Margo, ballon sous le bras, montre un plan du terrain avec ses quatre coins ; deux coins portent un petit carré. | Salut ! Voici le plan de mon terrain de basket. Regarde bien les coins. |
| 01-question | Le plan : quatre coins, deux petits carrés. Choix A « 4 », B « 2 », C « 3 ». | Question ! Combien d'angles droits sont codés sur mon plan ? A : quatre. B : deux. C : trois. Mets pause, et choisis ! |
| 01b-reponse | Les deux petits carrés s'allument : « 1, 2 » ; sous A : « tous les coins » ; le choix B s'éclaire. | Réponse B ! Deux petits carrés : deux angles droits codés. Quatre, c'est compter tous les coins ! |
| 02-commentaire | Un rectangle vide ; « ? petits carrés ». | À toi : pour coder tous les angles droits d'un rectangle, combien de petits carrés faut-il dessiner ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 64 — `ce2_segments_codage` — « Le codage des segments de même longueur »

### Paysage (≈ 1 min 30) — « Les gouttières de la zingueuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Sur un toit, au soleil ; Alice, harnais et gants, plie une plaque de métal gris ; un rouleau de gouttière à ses pieds ; un plan coincé sous une pince. | Salut ! Alice est zingueuse : elle découpe et plie des plaques de zinc pour faire les gouttières. Son plan porte des petits traits. |
| 01-trait | Deux côtés d'une plaque, un petit trait sur chacun, de la même couleur : « même trait = même longueur ». | Quand deux côtés portent le même petit trait, ils ont la même longueur. |
| 02-deux-traits | Un rectangle : deux côtés à 1 trait, deux côtés à 2 traits ; « égaux 2 par 2 » ; « 1 trait ≠ 2 traits ». | Ici, deux côtés ont un trait, et les deux autres ont deux traits. Les côtés sont égaux deux par deux. Mais un trait et deux traits, ce n'est pas la même longueur. |
| 03-reporter | Un côté « 6 cm » avec un trait ; l'autre côté au même trait reçoit « 6 cm ». | Ce côté mesure six centimètres. L'autre porte le même trait : il mesure aussi six centimètres, sans sortir la règle. |
| 04-question | Une plaque : un côté à 2 traits « 8 cm », un côté à 1 trait « 5 cm », un autre côté à 2 traits « ? ». Choix A « 5 cm », B « 13 cm », C « 8 cm ». | Question ! Combien mesure le côté marqué d'un point d'interrogation ? A : cinq centimètres. B : treize centimètres. C : huit centimètres. Mets pause, et choisis ! |
| 04b-reponse | Les deux côtés à 2 traits s'éclairent ensemble : « 8 cm » ; sous A : « 1 seul trait » ; sous B : « 8 + 5 » ; le choix C s'éclaire. | Réponse C ! Le côté inconnu porte deux traits, comme le côté de huit centimètres : il mesure huit centimètres. Cinq, c'est le côté à un seul trait. Et treize, c'est huit plus cinq : pas besoin d'additionner ! |
| 05-question | Une plaque à quatre côtés : deux à 1 trait, deux à 2 traits. Choix A « non, égaux deux par deux », B « oui, tous les quatre », C « non, aucun n'est égal ». | Question ! Les quatre côtés de cette plaque sont-ils égaux ? A : non, égaux deux par deux. B : oui, tous les quatre. C : non, aucun n'est égal. Mets pause, et choisis ! |
| 05b-reponse | Les côtés à 1 trait s'éclairent en bleu, ceux à 2 traits en orange ; « 1 trait ≠ 2 traits » ; le choix A s'éclaire. | Réponse A ! Les côtés à un trait sont égaux entre eux, et les côtés à deux traits aussi. Mais un trait et deux traits, ce n'est pas le même message ! Et C oublie que les côtés codés pareil sont égaux. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « même codage = même longueur » ; « 1 trait ≠ 2 traits » ; « pas besoin de règle ». | Même codage, même longueur. Un trait et deux traits, ce sont deux longueurs différentes. Et le codage évite de mesurer. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les ailes de la libellule »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un étang, des roseaux ; une libellule bleue posée ; Ti Margo dessine ses deux ailes du haut, chacune avec un petit trait ; « 4 cm » sur l'une. | Salut ! Je dessine les ailes de cette libellule. Les deux ailes du haut portent le même petit trait. L'une mesure quatre centimètres. |
| 01-question | L'autre aile : « ? ». Choix A « 8 cm », B « 4 cm », C « 6 cm ». | Question ! Combien mesure l'autre aile ? A : huit centimètres. B : quatre centimètres. C : six centimètres. Mets pause, et choisis ! |
| 01b-reponse | Les deux petits traits clignotent : « même trait = 4 cm » ; sous A : « le double » ; le choix B s'éclaire. | Réponse B ! Même trait, même longueur : quatre centimètres. Huit, c'est le double : le codage ne dit pas ça ! |
| 02-commentaire | Une figure à trois côtés au même trait ; un côté « 7 cm » ; « ? ». | À toi : trois côtés portent le même trait, et l'un mesure sept centimètres. Combien mesurent les deux autres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 65 — `ce2_droite_perpendiculaire` — « Deux droites perpendiculaires »

### Paysage (≈ 1 min 30) — « Les grilles du ferrailleur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chantier ; Karim, casque et gants épais, attache des barres de fer en grille avec du fil, avant qu'on coule le béton. | Salut ! Karim est ferrailleur : il attache des barres de fer en grille, avant qu'on coule le béton. Ses barres doivent se croiser bien droit. |
| 01-def | Deux barres qui se croisent ; l'équerre au croisement colle : « perpendiculaires : elles se coupent en formant un angle droit ». | Deux droites sont perpendiculaires quand elles se coupent en formant un angle droit. |
| 02-deux | « elles se coupent » ; « l'angle est droit » ; puis deux barres qui se croisent de travers, l'équerre laisse un jour : « de travers : pas perpendiculaires ». | Il faut les deux : elles se coupent, et l'angle est droit. Deux barres qui se croisent de travers ne sont pas perpendiculaires. |
| 03-rectangle | Un cadre en rectangle ABCD ; les côtés AB et BC s'éclairent, et le sommet B : « AB et BC : perpendiculaires ». | Dans ce rectangle A B C D, les côtés A B et B C se rejoignent au sommet B, en formant un angle droit : ils sont perpendiculaires. |
| 04-question | Le cadre ABCD ; le côté AB clignote. Choix A « le côté CD », B « le côté BC », C « aucun ». | Question ! Quel côté est perpendiculaire au côté A B ? A : le côté C D. B : le côté B C. C : aucun. Mets pause, et choisis ! |
| 04b-reponse | BC rejoint AB au sommet B, l'équerre colle : « angle droit » ; CD, en face, ne touche pas AB : « en face : ils ne se touchent pas » ; puis AD s'éclaire, l'équerre au sommet A : « AD aussi » ; le choix B s'éclaire. | Réponse B ! B C rejoint A B au sommet B, avec un angle droit. Et C D, c'est le côté d'en face : il ne touche jamais A B, il ne peut pas lui être perpendiculaire ! Le côté A D aussi est perpendiculaire à A B, au sommet A, mais il n'était pas dans les choix. |
| 05-question | Deux barres qui se croisent de travers ; l'équerre au croisement laisse un jour. Choix A « oui, elles se coupent », B « oui, elles sont bien droites », C « non, l'angle n'est pas droit ». | Question ! Ces deux barres se croisent, mais l'équerre laisse un jour. Sont-elles perpendiculaires ? A : oui, elles se coupent. B : oui, elles sont bien droites. C : non, l'angle n'est pas droit. Mets pause, et choisis ! |
| 05b-reponse | Le jour sous l'équerre, agrandi ; « se couper ne suffit pas » ; sous B : « droites, mais de travers » ; le choix C s'éclaire. | Réponse C ! Elles se coupent, mais l'équerre laisse un jour : l'angle n'est pas droit. A oublie la moitié de la règle : se couper ne suffit pas ! Et B : des barres bien droites peuvent quand même se croiser de travers ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « perpendiculaires » ; « elles se coupent » ; « en formant un angle droit ». | Deux droites sont perpendiculaires quand elles se coupent en formant un angle droit. Les deux à la fois ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les lignes du court de tennis »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un court de tennis ; Ti Margo, raquette à la main, debout dans un coin ; la ligne de fond et la ligne de côté s'éclairent et se rejoignent ; Ti Margo sort son équerre. | Salut ! Je suis au coin du court de tennis. La ligne de fond et la ligne de côté se rejoignent juste ici. Je sors mon équerre. |
| 01-question | Le coin du court, l'équerre posée qui colle. Choix A « oui, elles se coupent en formant un angle droit », B « non, elles ne se touchent pas », C « non, elles n'ont pas la même longueur ». | Question ! Ces deux lignes sont-elles perpendiculaires ? A : oui, elles se coupent en formant un angle droit. B : non, elles ne se touchent pas. C : non, elles n'ont pas la même longueur. Mets pause, et choisis ! |
| 01b-reponse | « elles se coupent » ; « angle droit » ; le choix A s'éclaire ; Ti Margo sert. | Réponse A ! Elles se coupent, et l'angle est droit : elles sont perpendiculaires. Leur longueur ne compte pas ! |
| 02-commentaire | Un carré ; son côté du haut s'éclaire : « perpendiculaires au côté du haut : ? ». | À toi : dans un carré, combien de côtés sont perpendiculaires au côté du haut ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 66 — `ce2_droite_defi` — « Défi de droites et d'angles droits »

### Paysage (≈ 1 min 30) — « Les dalles de la dalleuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une allée en travaux ; Céline, genouillères et maillet de caoutchouc, pose de grandes dalles de pierre ; un cordeau tendu entre deux piquets. | Salut ! Céline est dalleuse : elle pose des dalles de pierre dans les cours et les allées. Son plan est plein de codages. |
| 01-codages | Le plan d'une dalle : un petit carré dans chacun des 4 coins, et le même petit trait sur les 4 côtés ; « 2 codages : petits carrés et petits traits ». | Sur le plan, cette dalle porte deux codages : des petits carrés, et des petits traits. |
| 02-lire | Les petits carrés s'allument : « 4 angles droits » ; puis les petits traits : « 4 côtés égaux ». | Quatre petits carrés : quatre angles droits. Le même trait sur les quatre côtés : quatre côtés égaux. |
| 03-defi | « Défi ! » ; « je lis tous les codages » ; « je les mets ensemble ». | Pour un défi, je lis tous les codages, l'un après l'autre, et je les mets ensemble. |
| 04-question | La dalle codée. Choix A « un carré », B « un rectangle », C « un losange ». | Question ! Quel est le nom le plus précis de cette dalle ? A : un carré. B : un rectangle. C : un losange. Mets pause, et choisis ! |
| 04b-reponse | « 4 angles droits ET 4 côtés égaux : un carré » ; sous B : « les angles seulement » ; sous C : « les côtés seulement » ; le choix A s'éclaire. | Réponse A ! Quatre angles droits ET quatre côtés égaux : c'est un carré. Rectangle ne dit que les angles droits, et losange ne dit que les côtés égaux. Carré dit les deux ! |
| 05-question | Deux bordures d'allée qui se coupent ; un petit carré à leur croisement. Choix A « elles sont alignées », B « elles sont perpendiculaires », C « elles ont la même longueur ». | Question ! Deux bordures se coupent, et le plan montre un petit carré à leur croisement. Que peut dire Céline ? A : elles sont alignées. B : elles sont perpendiculaires. C : elles ont la même longueur. Mets pause, et choisis ! |
| 05b-reponse | « elles se coupent » ; « petit carré : angle droit » ; « perpendiculaires » ; sous C : « la même longueur : les petits traits » ; le choix B s'éclaire. | Réponse B ! Elles se coupent, et le petit carré dit que l'angle est droit : elles sont perpendiculaires. C, c'est confondre les codages : la même longueur, ce sont les petits traits ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je lis tous les codages » ; « petit carré : angle droit » ; « petit trait : même longueur ». | Dans un défi, je lis tous les codages. Le petit carré parle des angles droits, le petit trait parle des longueurs. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les plots de l'entraînement »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain d'entraînement de foot ; Ti Margo, crampons et ballon au pied, devant trois plots d'entraînement que le coach a posés en ligne ; ils ont l'air alignés. | Salut ! Avant mon dribble, je regarde ces trois plots d'entraînement que le coach a posés en ligne. Ils ont l'air alignés. |
| 01-question | Ti Margo tend une corde du premier au dernier plot ; la corde passe à côté de celui du milieu. Choix A « alignés », B « presque alignés, donc alignés », C « pas alignés ». | Question ! Je tends une corde du premier au dernier plot. Elle ne touche pas celui du milieu. Les trois plots sont : A : alignés. B : presque alignés, donc alignés. C : pas alignés. Mets pause, et choisis ! |
| 01b-reponse | L'écart entre la corde et le plot du milieu, agrandi ; le choix C s'éclaire. | Réponse C ! La corde ne touche pas le plot du milieu : ils ne sont pas alignés. Presque, ça ne compte pas ! |
| 02-commentaire | Une figure à quatre côtés, le même trait sur chacun, aucun petit carré ; « ? ». | À toi : une figure a quatre côtés avec le même trait, mais aucun petit carré. Comment s'appelle-t-elle ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 67 — `ce2_figure_reconnaitre` — « Reconnaître carré, rectangle, triangle et cercle »

### Paysage (≈ 1 min 30) — « Les plaques de l'émailleuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un petit atelier ; Sarah, tablier et lunettes de protection, pose de la poudre colorée sur des plaques de cuivre ; un petit four rougeoie. | Salut ! Sarah est émailleuse : elle colore des plaques de métal avec de l'émail, puis les fait cuire au four. Ses plaques ont des formes différentes. |
| 01-quatre | Quatre plaques colorées en grand, le nom sous chacune : « carré », « rectangle », « triangle », « cercle ». | Voici ses plaques : un carré, un rectangle, un triangle et un cercle. |
| 02-cotes | Le triangle : « 3 côtés, 3 sommets » ; le carré : « 4 côtés égaux, 4 angles droits » ; le rectangle : « 4 angles droits, côtés opposés égaux ». | Le triangle a trois côtés et trois sommets. Le carré a quatre côtés égaux et quatre angles droits. Le rectangle a quatre angles droits, et ses côtés opposés sont égaux. |
| 03-cercle | Le cercle : son bord s'éclaire en entier : « une ligne courbe » ; « aucun côté, aucun sommet ». | Le cercle est une ligne courbe : il n'a aucun côté, et aucun sommet. |
| 04-question | Les plaques ; « 4 côtés égaux ET 4 angles droits ? ». Choix A « le rectangle », B « le triangle », C « le carré ». | Question ! Quelle plaque a quatre côtés égaux et quatre angles droits ? A : le rectangle. B : le triangle. C : le carré. Mets pause, et choisis ! |
| 04b-reponse | Le carré : les 4 côtés codés égaux, les 4 petits carrés ; sous A : « côtés pas forcément tous égaux » ; le choix C s'éclaire. | Réponse C ! Le carré a les deux : quatre côtés égaux et quatre angles droits. Le rectangle a bien quatre angles droits, mais ses côtés ne sont pas forcément tous égaux ! |
| 05-question | Une plaque en rectangle posée de travers ; ses 4 petits carrés, ses côtés opposés codés égaux. Choix A « un losange », B « un rectangle », C « un triangle ». | Question ! Cette plaque, posée de travers, a quatre angles droits et ses côtés opposés égaux. Qu'est-ce que c'est ? A : un losange. B : un rectangle. C : un triangle. Mets pause, et choisis ! |
| 05b-reponse | La plaque tourne et se redresse sans changer : « un rectangle, même penché » ; sous A : « losange : 4 côtés égaux » ; le choix B s'éclaire. | Réponse B ! Quatre angles droits, côtés opposés égaux : c'est un rectangle, même penché. Si on tourne la feuille, il est bien droit. Le losange, lui, a quatre côtés égaux ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je regarde les côtés » ; « je regarde les angles » ; « pas la position ». | Pour reconnaître une figure, je regarde ses côtés et ses angles, jamais la façon dont elle est posée. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le rond central »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de foot vu d'en haut ; Ti Margo, ballon au pied, au milieu du terrain, dans le grand rond blanc. | Salut ! Je suis au milieu du terrain de foot, pour le coup d'envoi. Regarde le rond tracé autour de moi. |
| 01-question | Le rond central s'éclaire. Choix A « un cercle », B « un carré », C « un triangle ». | Question ! Le rond du milieu du terrain, quelle figure est-ce ? A : un cercle. B : un carré. C : un triangle. Mets pause, et choisis ! |
| 01b-reponse | Le bord du rond s'éclaire : « ligne courbe, aucun côté » ; le choix A s'éclaire ; coup d'envoi. | Réponse A ! Une ligne courbe, sans aucun côté : c'est un cercle. Coup d'envoi ! |
| 02-commentaire | Un triangle et un carré côte à côte ; « ? sommets ». | À toi : combien de sommets a un triangle ? Et un carré ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 68 — `ce2_figure_triangle_rectangle` — « Reconnaître un triangle rectangle »

### Paysage (≈ 1 min 30) — « Les barres de l'échafaudeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le long d'un grand mur ; Malik, casque, harnais et gants, monte un échafaudage de tubes ; il fixe une barre en diagonale. | Salut ! Malik est échafaudeur : il monte des échafaudages le long des murs. Pour qu'ils ne bougent pas, il pose des barres en diagonale. |
| 01-triangle | Un poteau debout, un plancher couché, la barre en diagonale : un triangle s'éclaire ; un petit carré entre le poteau et le plancher : « triangle rectangle ». | Le poteau, le plancher et la barre en diagonale forment un triangle. Le poteau et le plancher font un angle droit : c'est un triangle rectangle. |
| 02-def | « triangle rectangle = un angle droit ». | Un triangle rectangle, c'est un triangle qui a un angle droit. Le mot rectangle annonce l'angle droit. |
| 03-place | Le même triangle qui tourne : son angle droit en bas, puis en haut, puis sur le côté : « toujours rectangle ». | L'angle droit peut être en bas, en haut, ou sur le côté : le triangle reste rectangle. |
| 04-question | « au maximum, combien d'angles droits dans un triangle ? ». Choix A « 1 », B « 3 », C « 2 ». | Question ! Malik se demande : un triangle peut avoir combien d'angles droits, au maximum ? A : un. B : trois. C : deux. Mets pause, et choisis ! |
| 04b-reponse | Un essai avec 2 angles droits : deux poteaux montent tout droit sans jamais se rejoindre : « 2 angles droits : ça ne ferme pas » ; « 1 » ; le choix A s'éclaire. | Réponse A ! Un seul. Avec deux angles droits, les deux côtés monteraient tout droit, sans jamais se rejoindre : le triangle ne se fermerait pas ! |
| 05-question | Trois triangles A, B et C ; le C a un petit carré en haut ; A et B n'en ont pas. | Question ! Lequel est un triangle rectangle ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | Le petit carré du C s'éclaire : « angle droit en haut » ; l'équerre dans les coins de A et B laisse un jour : « aucun angle droit » ; le choix C s'éclaire. | Réponse C ! Son angle droit est en haut, mais il en a un : c'est un triangle rectangle. A et B n'ont aucun angle droit : l'équerre laisse un jour partout ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « triangle rectangle : un angle droit » ; « un seul, au maximum » ; « n'importe où ». | Un triangle rectangle a un angle droit, un seul au maximum, et il peut être n'importe où. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La rampe de skate »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un skatepark ; Ti Margo, casque et genouillères, sur sa planche ; une rampe vue de côté : un triangle, avec un petit carré entre le sol et le fond. | Salut ! Regarde ma rampe de skate, vue de côté. Le sol et le fond font un angle droit. |
| 01-question | Le triangle de la rampe s'éclaire. Choix A « un triangle à trois angles droits », B « un triangle rectangle », C « un rectangle ». | Question ! Vue de côté, ma rampe, c'est : A : un triangle à trois angles droits. B : un triangle rectangle. C : un rectangle. Mets pause, et choisis ! |
| 01b-reponse | « 3 côtés, 1 angle droit » ; sous C : « un rectangle a 4 côtés » ; le choix B s'éclaire ; Ti Margo s'élance. | Réponse B ! Trois côtés et un angle droit : un triangle rectangle. Ce n'est pas un rectangle : il n'a que trois côtés ! |
| 02-commentaire | Une chambre, une étagère, une fenêtre ; « ? ». | À toi : cherche un triangle rectangle autour de toi. Où est-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 69 — `ce2_figure_losange` — « Reconnaître un losange »

### Paysage (≈ 1 min 30) — « Les losanges du marqueteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier calme ; Théo, tablier et loupe sur le front, colle de fines lamelles de bois clair et foncé sur le dessus d'une boîte. | Salut ! Théo est marqueteur : il colle de fines lamelles de bois de couleurs différentes pour décorer les meubles. Aujourd'hui, il fait des losanges. |
| 01-def | Un losange de bois clair ; le même petit trait sur ses 4 côtés : « 4 côtés de même longueur ». | Un losange a quatre côtés de la même longueur. |
| 02-angles | Le losange s'écrase doucement : ses côtés gardent leur trait ; « 2 angles pointus » ; « 2 angles larges ». | Si on l'écrase un peu, ses côtés gardent la même longueur : c'est toujours un losange. Deux angles deviennent pointus, et deux autres larges. |
| 03-carreau | Une carte à jouer : le carreau rouge s'éclaire : « le carreau : un losange ». | Le carreau des cartes à jouer est un losange, posé sur la pointe. |
| 04-question | Un losange pointu de la boîte. Choix A « oui, les quatre », B « oui, deux seulement », C « non, pas forcément ». | Question ! Un losange a-t-il forcément des angles droits ? A : oui, les quatre. B : oui, deux seulement. C : non, pas forcément. Mets pause, et choisis ! |
| 04b-reponse | Le losange pointu : l'équerre laisse un jour ; « losange : 4 côtés égaux, c'est tout » ; puis un losange aux 4 angles droits : « c'est un carré » ; le choix C s'éclaire. | Réponse C ! Un losange demande seulement quatre côtés égaux. Ses angles peuvent être pointus ou larges. Et quand il a aussi quatre angles droits, c'est un carré ! |
| 05-question | Trois pièces de bois : A « 4 côtés de 3 cm », B « 2 côtés de 5 cm, 2 côtés de 3 cm », C « 3 côtés de 4 cm ». | Question ! Quelle pièce est un losange ? A : quatre côtés de trois centimètres. B : deux côtés de cinq centimètres, deux côtés de trois centimètres. C : trois côtés de quatre centimètres. Mets pause, et choisis ! |
| 05b-reponse | La pièce A : « 4 côtés égaux : un losange » ; sous B : « 2 longueurs » ; sous C : « 3 côtés : un triangle » ; le choix A s'éclaire. | Réponse A ! Quatre côtés de trois centimètres : quatre côtés égaux, c'est un losange. B a des côtés de deux longueurs différentes. Et C n'a que trois côtés : c'est un triangle ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « losange : 4 côtés égaux » ; « angles pointus ou larges » ; « 4 angles droits en plus : un carré ». | Un losange a quatre côtés égaux. Ses angles peuvent être pointus ou larges. S'il a en plus quatre angles droits, c'est un carré. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les bases du baseball »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de baseball vu d'en haut ; Ti Margo, casquette et batte ; les quatre bases blanches reliées par quatre lignes, posées sur la pointe. | Salut ! Au baseball, je cours d'une base à l'autre. Les quatre bases sont reliées par quatre côtés de même longueur. |
| 01-question | Les quatre côtés s'éclairent, chacun avec le même petit trait, sans aucun autre codage : « que les petits traits » ; « à coup sûr ? ». Choix A « un triangle », B « un losange », C « un cercle ». | Question ! Je ne vois que les petits traits. Quelle figure je peux nommer à coup sûr ? A : un triangle. B : un losange. C : un cercle. Mets pause, et choisis ! |
| 01b-reponse | « 4 côtés égaux : un losange, à coup sûr » ; puis l'équerre se pose dans chacun des 4 coins et colle : « l'équerre colle aux 4 coins : un carré, posé sur la pointe » ; le choix B s'éclaire. | Réponse B ! Quatre côtés de même longueur : c'est un losange, à coup sûr. Et ici, l'équerre colle aux quatre coins : c'est même un carré, posé sur la pointe ! |
| 02-commentaire | Un losange ; un côté « 6 cm » ; « ? ». | À toi : un côté d'un losange mesure six centimètres. Combien mesurent ses trois autres côtés ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 70 — `ce2_figure_proprietes` — « Angles droits et côtés égaux »

### Paysage (≈ 1 min 30) — « Les matelas de la matelassière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier clair ; Lucie, dé au doigt, coud le bord d'un épais matelas avec une très longue aiguille ; des rouleaux de tissu rayé. | Salut ! Lucie est matelassière : elle coud les matelas à la main, avec de grandes aiguilles. Ses matelas ont la forme d'un rectangle. |
| 01-opposes | Un matelas vu de dessus : « 190 cm » en haut et en bas, « 90 cm » à gauche et à droite ; les côtés d'en face s'éclairent deux par deux. | Dans un rectangle, les côtés opposés, ceux qui se font face, ont la même longueur. Ici, cent quatre-vingt-dix centimètres en haut et en bas, quatre-vingt-dix à gauche et à droite. |
| 02-pas-quatre | « 190 ≠ 90 » ; « pas les 4 côtés égaux ». | Mais la longueur et la largeur sont différentes : les quatre côtés ne sont pas égaux. |
| 03-carre | Un coussin carré : un côté « 40 cm » ; les 3 autres s'allument à leur tour : « 40 cm ». | Dans un carré, au contraire, les quatre côtés sont égaux. Un côté mesure quarante centimètres ? Les trois autres aussi. |
| 04-question | Un matelas : le côté du haut « 120 cm », le côté de gauche « 70 cm », le côté du bas « ? ». Choix A « 70 cm », B « 120 cm », C « 190 cm ». | Question ! Combien mesure le côté du bas de ce matelas ? A : soixante-dix centimètres. B : cent vingt centimètres. C : cent quatre-vingt-dix centimètres. Mets pause, et choisis ! |
| 04b-reponse | Le côté du bas et celui du haut s'éclairent ensemble : « en face : 120 cm » ; sous A : « la largeur, à côté » ; sous C : « 120 + 70 » ; le choix B s'éclaire. | Réponse B ! Le côté du bas fait face au côté du haut : cent vingt centimètres. Soixante-dix, c'est la largeur, le côté d'à côté. Et cent quatre-vingt-dix, c'est cent vingt plus soixante-dix : on ne demandait pas d'additionner ! |
| 05-question | Un apprenti, une bulle : « dans un rectangle, les 4 côtés sont égaux ». Choix A « non, pas forcément », B « oui, toujours », C « oui, s'il est penché ». | Question ! L'apprenti de Lucie dit : dans un rectangle, les quatre côtés sont égaux. A-t-il raison ? A : non, pas forcément. B : oui, toujours. C : oui, s'il est penché. Mets pause, et choisis ! |
| 05b-reponse | Le matelas : les côtés égaux deux par deux : « rectangle : côtés opposés toujours égaux » ; puis un coussin carré : « 4 côtés égaux : seulement quand c'est un carré » ; sous C : « penché ou pas : rien ne change » ; le choix A s'éclaire. | Réponse A ! Dans un rectangle, les côtés opposés sont toujours égaux. Les quatre côtés sont égaux seulement quand c'est un carré. Et penché ou pas, ça ne change rien. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « rectangle : côtés opposés égaux » ; « carré : 4 côtés égaux » ; « 4 angles droits pour les deux ». | Le rectangle a ses côtés opposés égaux. Le carré a ses quatre côtés égaux. Et tous les deux ont quatre angles droits. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le ring de boxe »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de boxe ; Ti Margo, gants rouges, dans un ring carré ; un côté du ring : « 6 m ». | Salut ! Mon ring de boxe est un carré. Ce côté mesure six mètres. |
| 01-question | Le côté d'en face : « ? ». Choix A « 3 m », B « 12 m », C « 6 m ». | Question ! Combien mesure le côté d'en face ? A : trois mètres. B : douze mètres. C : six mètres. Mets pause, et choisis ! |
| 01b-reponse | Les 4 côtés s'allument : « 6 m » ; « carré : 4 côtés égaux » ; le choix C s'éclaire. | Réponse C ! Dans un carré, les quatre côtés sont égaux : six mètres. Trois, c'est la moitié, et douze, le double : rien ne change dans un carré ! |
| 02-commentaire | Une piscine en rectangle ; un côté « 25 m » ; le côté d'en face « ? ». | À toi : une piscine en rectangle a un côté de vingt-cinq mètres. Combien mesure le côté d'en face ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 71 — `ce2_figure_construire` — « Construire une figure à la règle et à l'équerre »

### Paysage (≈ 1 min 30) — « L'enseigne de l'enseigniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de pots de peinture ; Nora, tablier taché, pose une grande planche sur des tréteaux ; une grande règle et une grande équerre à côté. | Salut ! Nora est enseigniste : elle fabrique les enseignes des magasins, en bois ou en métal. Aujourd'hui, elle trace un carré à découper. |
| 01-liste | « un carré de 50 cm de côté » ; « les côtés : la règle graduée » ; « les angles droits : l'équerre ». | Pour un carré de cinquante centimètres de côté, il faut deux choses : la bonne longueur, avec la règle graduée, et les angles droits, avec l'équerre. |
| 02-etapes | Un premier côté tracé à la règle : « 50 cm » ; au bout, l'équerre : un angle droit ; le côté suivant : « 50 cm » ; et ainsi de suite jusqu'au quatrième. | Elle trace un côté à la règle. Au bout, l'équerre donne l'angle droit. Elle mesure le côté suivant, et elle continue jusqu'au quatrième. |
| 03-verifier | « je vérifie : 4 côtés, 4 angles droits ». | À la fin, elle vérifie les quatre côtés et les quatre angles droits. |
| 04-question | Sur la planche : une règle graduée, une équerre, un compas. Choix A « la règle graduée et l'équerre », B « la règle graduée seulement », C « le compas seulement ». | Question ! Pour construire ce carré, de quoi Nora a-t-elle besoin ? A : la règle graduée et l'équerre. B : la règle graduée seulement. C : le compas seulement. Mets pause, et choisis ! |
| 04b-reponse | « la règle : les longueurs » ; « l'équerre : les angles droits » ; sous B : une figure qui penche ; sous C : « le compas : des cercles » ; le choix A s'éclaire. | Réponse A ! La règle graduée donne les longueurs, l'équerre les angles droits. Avec la règle seule, les angles pourraient pencher. Et le compas trace des cercles ! |
| 05-question | Une apprentie trace quatre côtés de 50 cm, sans équerre. Choix A « toujours un carré », B « quatre côtés égaux, peut-être pas un carré », C « un rectangle pas carré ». | Question ! Une apprentie trace quatre côtés de cinquante centimètres, sans équerre. Qu'obtient-elle à coup sûr ? A : toujours un carré. B : quatre côtés égaux, peut-être pas un carré. C : un rectangle pas carré. Mets pause, et choisis ! |
| 05b-reponse | La figure de l'apprentie penche : « 4 côtés égaux, angles pas droits : un losange » ; sous A : « les angles oubliés » ; le choix B s'éclaire. | Réponse B ! Quatre côtés égaux, oui. Mais sans équerre, rien ne garantit les angles droits : la figure peut pencher, et faire un losange. A oublie les angles ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « la règle graduée : les longueurs » ; « l'équerre : les angles droits » ; « je vérifie à la fin ». | Pour construire un carré ou un rectangle, la règle graduée donne les longueurs, l'équerre les angles droits. Et je vérifie à la fin. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le terrain de beach-volley »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plage de sable ; Ti Margo, ballon de volley sous le bras, tend une corde pour tracer un terrain en rectangle. | Salut ! Je trace un terrain de beach-volley en rectangle dans le sable. La corde me donne la longueur des côtés. |
| 01-question | Un coin du terrain ; trois objets : une corde, un cerceau, une grande équerre. Choix A « la corde seule », B « un cerceau », C « une grande équerre ». | Question ! Pour avoir des angles droits aux coins, j'utilise : A : la corde seule. B : un cerceau. C : une grande équerre. Mets pause, et choisis ! |
| 01b-reponse | L'équerre dans le coin : « angle droit » ; sous A : « les coins penchent » ; le choix C s'éclaire. | Réponse C ! L'équerre donne les angles droits. La corde mesure les côtés, mais seule, elle laisse les coins pencher ! |
| 02-commentaire | Un cahier ; un rectangle à tracer ; « ? ». | À toi : quels instruments faut-il pour tracer un rectangle sur ton cahier ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 72 — `ce2_figure_cercle` — « Tracer un cercle au compas »

### Paysage (≈ 1 min 30) — « Les chapeaux de la chapelière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de formes en bois ; Agathe, mètre ruban au cou, étale une grande feuille de feutre ; des chapeaux sur des têtes de bois. | Salut ! Agathe est chapelière : elle fabrique des chapeaux à la main. Pour le bord d'un chapeau, elle trace un cercle sur le feutre. |
| 01-compas | Un grand compas : la pointe se plante sur un point, « centre » ; le crayon tourne et trace le cercle. | Elle prend un grand compas. Elle plante la pointe sur le centre, et fait tourner le crayon sans changer l'écartement. |
| 02-rayon | Un segment du centre au bord : « rayon » ; un segment d'un bord à l'autre, par le centre : « diamètre = 2 rayons ». | Le rayon va du centre au bord. Le diamètre traverse le cercle en passant par le centre : il vaut deux rayons. |
| 03-ecart | L'écartement du compas s'éclaire, posé sur le rayon : « écartement du compas = rayon ». | L'écartement du compas, c'est le rayon. |
| 04-question | Le compas au-dessus du feutre, un point marqué au milieu. Choix A « sur le bord », B « n'importe où », C « sur le centre ». | Question ! Où Agathe doit-elle planter la pointe du compas ? A : sur le bord. B : n'importe où. C : sur le centre. Mets pause, et choisis ! |
| 04b-reponse | La pointe sur le centre, le crayon tourne ; des rayons tous pareils s'allument : « même distance du centre » ; sous A : un cercle mal placé ; le choix C s'éclaire. | Réponse C ! La pointe reste sur le centre, sans bouger : tous les points du cercle sont à la même distance du centre. Sur le bord, on tracerait un autre cercle, mal placé ! |
| 05-question | Le bord d'un chapeau : « diamètre : 40 cm ». Choix A « 80 cm », B « 20 cm », C « 40 cm ». | Question ! Le bord du chapeau a un diamètre de quarante centimètres. De combien Agathe écarte-t-elle son compas ? A : quatre-vingts centimètres. B : vingt centimètres. C : quarante centimètres. Mets pause, et choisis ! |
| 05b-reponse | « écartement = rayon » ; « 40 ÷ 2 = 20 cm » ; sous C : « 2 fois trop grand » ; sous A : « le double » ; le choix B s'éclaire. | Réponse B ! L'écartement, c'est le rayon, la moitié du diamètre : quarante divisé par deux, vingt centimètres. Avec quarante, le cercle serait deux fois trop grand. Et quatre-vingts, c'est le double, au lieu de la moitié ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « la pointe sur le centre » ; « écartement = rayon » ; « diamètre = 2 rayons ». | On plante la pointe sur le centre. L'écartement du compas, c'est le rayon. Et le diamètre vaut deux rayons. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les ronds dans la mare »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une mare calme ; Ti Margo sur une feuille de nénuphar ; une goutte tombe, et des cercles s'agrandissent autour d'elle. | Salut ! Une goutte de pluie tombe dans la mare. Des cercles apparaissent tout autour. |
| 01-question | Les cercles dans l'eau ; le point où la goutte est tombée. Choix A « là où la goutte est tombée », B « sur le bord du plus grand cercle », C « n'importe où ». | Question ! Où est le centre de ces cercles ? A : là où la goutte est tombée. B : sur le bord du plus grand cercle. C : n'importe où. Mets pause, et choisis ! |
| 01b-reponse | Le point de chute s'éclaire : « centre » ; des rayons pareils partent vers le bord ; le choix A s'éclaire. | Réponse A ! Les cercles s'écartent tous de la même façon autour de la goutte : c'est leur centre ! |
| 02-commentaire | Un cercle ; un rayon « 3 cm » ; le diamètre « ? ». | À toi : un cercle a un rayon de trois centimètres. Combien mesure son diamètre ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 73 — `ce2_figure_defi` — « Défi de figures planes »

### Paysage (≈ 1 min 30) — « Les plaques de l'orfèvre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un établi en bois, une petite lampe ; Simon, tablier de cuir, découpe une plaque d'argent avec une scie très fine ; des bijoux en cours sur l'établi. | Salut ! Simon est orfèvre : il travaille l'argent à la main, au marteau et à la scie. Il découpe des plaques pour faire des bijoux. |
| 01-defi | « Défi ! » ; « les côtés » ; « les angles » ; « pas la position ». | Pour nommer une figure, on regarde ses côtés et ses angles, jamais sa position. |
| 02-pointe | Une plaque carrée posée sur la pointe : 4 petits carrés, le même trait sur les 4 côtés : « toujours un carré ». | Cette plaque est posée sur la pointe. Elle a toujours quatre côtés égaux et quatre angles droits : c'est un carré. |
| 03-diagonale | Un trait relie deux sommets opposés du carré : « diagonale ». | Un trait qui relie deux sommets opposés s'appelle une diagonale. |
| 04-question | Simon s'apprête à scier la plaque carrée le long de la diagonale. Choix A « deux triangles rectangles », B « deux rectangles », C « deux carrés plus petits ». | Question ! Simon coupe la plaque carrée en deux, en suivant la diagonale. Qu'obtient-il ? A : deux triangles rectangles. B : deux rectangles. C : deux carrés plus petits. Mets pause, et choisis ! |
| 04b-reponse | Les deux morceaux s'écartent : « 3 côtés : des triangles » ; chacun garde un petit carré : « un angle droit » ; sous B : une coupe par le milieu de deux côtés d'en face ; le choix A s'éclaire. | Réponse A ! Chaque morceau a trois côtés : ce sont des triangles. Et chacun garde un angle droit du carré : deux triangles rectangles. Deux rectangles, c'est en coupant par le milieu, d'un côté au côté d'en face ! |
| 05-question | Une plaque sur la pointe, 4 côtés égaux et 4 angles droits codés ; trois apprentis et leurs bulles : Léa « un carré », Kevin « un losange, car il est sur la pointe », Malia « un rectangle, car il a 4 angles droits ». Choix A « Kevin », B « Malia », C « Léa ». | Question ! Léa dit : un carré. Kevin dit : un losange, car il est sur la pointe. Malia dit : un rectangle, car il a quatre angles droits. Qui donne le nom le plus précis ? A : Kevin. B : Malia. C : Léa. Mets pause, et choisis ! |
| 05b-reponse | « 4 côtés égaux ET 4 angles droits : un carré » ; sous Kevin : « trompé par la position » ; sous Malia : « les angles seulement » ; le choix C s'éclaire. | Réponse C ! Quatre côtés égaux et quatre angles droits : c'est un carré, même sur la pointe. Kevin s'est laissé tromper par la position, et Malia n'a regardé que les angles ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « les côtés ET les angles » ; « pas la position » ; « le nom le plus précis ». | Dans un défi, je regarde les côtés et les angles, jamais la position. Et je donne le nom le plus précis. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tapis de gym plié »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de gym ; Ti Margo, en justaucorps, devant un tapis de gym carré, codé : 4 petits carrés, 4 côtés au même trait. | Salut ! Mon tapis de gym est un carré. Je le plie en deux, d'un coin au coin opposé. |
| 01-question | Le tapis se plie le long de la diagonale. Choix A « un rectangle », B « un triangle rectangle », C « un carré plus petit ». | Question ! Quelle forme a mon tapis plié ? A : un rectangle. B : un triangle rectangle. C : un carré plus petit. Mets pause, et choisis ! |
| 01b-reponse | Le tapis plié : « 3 côtés » ; un coin garde son petit carré : « un angle droit » ; le choix B s'éclaire. | Réponse B ! Trois côtés, et un angle droit du carré : un triangle rectangle ! |
| 02-commentaire | Le tapis carré, une ligne qui va du milieu d'un côté au milieu du côté d'en face ; « ? ». | À toi : et si je plie le tapis en deux, du milieu d'un côté au milieu du côté d'en face, quelle forme j'obtiens ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
