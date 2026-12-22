# Ti Margo : fin du CM1, lot 8, périmètre, données, solides et droites (12 micros, n° 70 à 81), paysage + short, 21/12/2026

Plan : `manim/REPRISE-ti-margo-cm1-fin.md` (lot 8). Micros dans l'ordre du plan.
Périmètre, méthodes et erreurs d'élève : banques du coach `perimetres`, `graphiques`, `probabilites`, `solides` (et `solides-outils.ts`), `droites`.
Voisins relus : CM2 (75-79, droites), CE2 (59-66) ; aucun de leurs métiers ni animaux n'est repris, ni ceux du CM1 lots 1 à 7.

Règles suivies (les mêmes qu'aux lots 6 et 7) :
- Ti Margo raconte. Chaque paysage : quelqu'un qui travaille, avec des animaux ou des objets, et la question vient de son travail.
- Périmètre : la longueur du tour, en mètres ; jamais la surface du dedans.
- Courbe : je pars d'en bas, je monte jusqu'à la courbe, je lis à gauche. Nuage : chaque point donne deux renseignements.
- Solides : sommets, arêtes et faces cachés comptent aussi. Droites : même écart partout (parallèles), angle droit (perpendiculaires), même penchées.
- Les choix qui sont des dessins ou des mots sont lus en entier par la voix. Une figure ne montre jamais la réponse avant l'heure.
- Compte à rebours de 8 s, barre visible. 36 questions : 12 A, 12 B, 12 C ; A, B et C une fois par épisode ; choix chiffrés jamais rangés ;
  chaque mauvais choix vient d'une erreur expliquée par la voix.
- Ceinture blanche. Chaque nombre dit est écrit au moment où il est dit. Aucune touche réunionnaise dans ce lot.

État : voix écrites le 21/12/2026 ; « Go voix lots 7-11 » de Frédéric le 22/12, sans retouche. JSON, WAV (Julie, débit −6) et instants faits le 22/12 (« sept . », « pas . » et les lettres seules suivies d'un point reçoivent une espace dans les JSON, pour garder les pauses).

Séries prévues : `margo-sd-cm1` (shorts) et `margo-sd-cm1-paysage`. Dossiers R2 : `cm1/maths/ti-margo/<num>-cm1-<ep>/`. YouTube : 28/10 → 08/11/2028 (pré-réservé).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 70 | `perimetre_comprendre` | perimetre | Le parcours de l'éducatrice de chiens | Les cochons d'Inde | B, A · C | 28/10/2028 |
| 71 | `graphique_courbe_lire` | lire-courbe | Le vautour de l'ornithologue | Le lézard au soleil | C, A · B | 29/10/2028 |
| 72 | `graphique_nuage_points` | nuage-de-points | Les chiots de l'éleveur de chiens | La pêche | B, C · A | 30/10/2028 |
| 73 | `probabilite_issues` | issues | Les dés de l'inventrice de jeux | Le hamster | B, A · C | 31/10/2028 |
| 74 | `solide_reconnaitre` | reconnaitre-solides | Les bougies de la fabricante de bougies | La cabane du chat | C, A · B | 01/11/2028 |
| 75 | `solide_sommet_arete_face` | sommets-aretes-faces | Les terrariums du fabricant de terrariums | Le chaton et le carton | B, C · A | 02/11/2028 |
| 76 | `solide_face` | faces-solide | Les nichoirs du bricoleur de nichoirs | La niche | A, C · B | 03/11/2028 |
| 77 | `droite_reconnaitre` | droite-segment | Les rayons du technicien lumière | La taupe | B, C · A | 04/11/2028 |
| 78 | `droite_parallele` | paralleles | Les sillons de la conductrice de tracteur | Le ski nautique | B, A · C | 05/11/2028 |
| 79 | `droite_perpendiculaire` | perpendiculaires | Les tableaux de l'accrocheur de musée | La trottinette | C, A · B | 06/11/2028 |
| 80 | `droite_tracer` | tracer-droites | Les lignes de la traceuse de terrains | Le corbeau malin | A, C · B | 07/11/2028 |
| 81 | `droite_defi` | droites-defi | Les rues de l'urbaniste | La grue en papier | B, C · A | 08/11/2028 |

---

## 70 — `perimetre_comprendre` — « Comprendre ce qu'est un périmètre »

### Paysage (≈ 1 min 30) — « Le parcours de l'éducatrice de chiens »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré, des tunnels et des petites haies ; Noémie, sifflet au cou, court à côté d'un chien noir et blanc qui saute. | Salut ! Noémie est éducatrice de chiens : elle leur apprend à écouter, à sauter des haies, à passer dans des tunnels. Aujourd'hui, elle prépare un nouveau terrain. |
| 01-tour | Le terrain vu d'en haut ; le chien court le long du bord ; le bord s'allume en orange : « périmètre = le tour ». | Le chien court tout le long du bord, et revient à son point de départ. La longueur de ce tour, c'est le périmètre. On suit le bord, on ne passe jamais au milieu ! |
| 02-calcul | Le terrain, un rectangle : « 12 m », « 7 m », « 12 m », « 7 m » ; « 12 + 7 + 12 + 7 = 38 m ». | Le terrain est un rectangle. J'ajoute tous les côtés du tour : douze, plus sept, plus douze, plus sept. Trente-huit mètres ! |
| 03-dedans | Le dedans se colorie en vert : « la surface » ; le bord reste orange : « le tour, en mètres ». | Attention ! L'herbe du dedans, c'est la surface. Le périmètre, lui, est une longueur : je le donne en mètres. |
| 04-question | Trois petits dessins : semer l'herbe, poser une clôture, remplir une gamelle. Choix A « Semer l'herbe du terrain », B « Poser une clôture tout autour », C « Remplir la gamelle d'eau ». | Question ! Pour quel travail Noémie a-t-elle besoin du périmètre ? A : semer l'herbe du terrain. B : poser une clôture tout autour. C : remplir la gamelle d'eau. Mets pause, et choisis ! |
| 04b-reponse | La clôture fait le tour, piquet après piquet ; sous A : « le dedans : la surface » ; sous C : « de l'eau : en litres » ; le choix B s'éclaire. | Réponse B ! La clôture suit le tour du terrain : c'est le périmètre ! Pour semer l'herbe, il faut connaître tout le dedans : la surface. Et l'eau de la gamelle se mesure en litres. |
| 05-question | Un enclos à 4 côtés : « 9 m », « 4 m », « 6 m », « 5 m » ; « le tour : ? ». Choix A « 24 m », B « 36 m », C « 19 m ». | Question ! L'enclos des chiots a quatre côtés : neuf mètres, quatre mètres, six mètres et cinq mètres. Quel est son périmètre ? A : vingt-quatre mètres. B : trente-six mètres. C : dix-neuf mètres. Mets pause, et choisis ! |
| 05b-reponse | Un chiot fait le tour ; « 9 + 4 = 13 », « 13 + 6 = 19 », « 19 + 5 = 24 » ; sous B : « 9 × 4 » ; sous C : « un côté oublié » ; le choix A s'éclaire. | Réponse A ! Je fais tout le tour : neuf plus quatre, treize. Plus six, dix-neuf. Plus cinq, vingt-quatre mètres ! B multiplie deux côtés. Et C oublie le dernier : le tour n'est pas fini ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le périmètre : la longueur du tour » ; « 2. j'ajoute tous les côtés » ; « 3. c'est une longueur : en m, en cm ». | Le périmètre, c'est la longueur du tour. J'ajoute tous les côtés, sans en oublier un seul. Et c'est une longueur : en mètres, en centimètres ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les cochons d'Inde »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin ; deux cochons d'Inde tout ébouriffés mâchent une feuille ; Ti Margo déroule une petite barrière. | Salut ! Mes cochons d'Inde veulent un enclos dans le jardin. Je dois acheter la barrière qui fait le tour ! |
| 01-question | Un rectangle : « 6 m » et « 2 m » écrits sur deux côtés ; « la barrière : ? ». Choix A « 12 m », B « 8 m », C « 16 m ». | Question ! L'enclos est un rectangle de six mètres sur deux mètres. Combien de mètres de barrière ? A : douze mètres. B : huit mètres. C : seize mètres. Mets pause, et choisis ! |
| 01b-reponse | « 6 + 2 + 6 + 2 = 16 » ; sous A : « 6 × 2 : le dedans » ; sous B : « deux côtés seulement » ; le choix C s'éclaire. | Réponse C ! Je fais tout le tour : six plus deux, plus six, plus deux, seize mètres ! A calcule le dedans. Et B ne fait que deux côtés : mes cochons d'Inde vont s'échapper ! |
| 02-commentaire | « un rectangle : 5 m et 3 m ; le tour : ? ». | À toi : un enclos rectangle de cinq mètres sur trois mètres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 71 — `graphique_courbe_lire` — « Lire une courbe »

### Paysage (≈ 1 min 30) — « Le vautour de l'ornithologue »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une falaise au soleil ; Étienne, longue-vue sur trépied, suit un immense vautour qui plane ; une petite balise brille sur le dos de l'oiseau. | Salut ! Étienne est ornithologue : il étudie les oiseaux. Une petite balise, sur le dos de ce vautour, lui envoie son altitude toute la journée. Et ça donne… une courbe ! |
| 01-axes | Un graphique ; en bas « 8 h, 9 h, 10 h, 11 h, 12 h, 13 h » ; à gauche « l'altitude, en mètres » ; la courbe se trace. | En bas, je lis les heures. À gauche, l'altitude, en mètres. Plus la courbe est haute, plus le vautour vole haut ! |
| 02-lire | Une flèche part de « 10 h », monte jusqu'à la courbe, puis file à gauche : « 500 m ». | À dix heures, à quelle altitude vole-t-il ? Je pars de dix heures, en bas. Je monte jusqu'à la courbe. Puis je vais à gauche : cinq cents mètres ! |
| 03-monter | La partie de 8 h à 11 h en vert, le sommet « 11 h : 800 m » entouré, la suite en bleu. | Jusqu'à onze heures, la courbe monte : le vautour s'élève. Tout en haut, à onze heures, huit cents mètres. Ensuite, la courbe descend : lui aussi ! |
| 04-question | La même courbe ; « à 12 h : ? » ; aucune valeur écrite près du point. Choix A « 800 m », B « 12 m », C « 600 m ». | Question ! Regarde la courbe. À douze heures, à quelle altitude vole le vautour ? A : huit cents mètres. B : douze mètres. C : six cents mètres. Mets pause, et choisis ! |
| 04b-reponse | La flèche part de 12 h, monte, puis file à gauche : « 600 m » ; sous A : « le point le plus haut, à 11 h » ; sous B : « 12, c'est l'heure » ; le choix C s'éclaire. | Réponse C ! Je pars de douze heures, je monte jusqu'à la courbe, je vais à gauche : six cents mètres ! A donne le point le plus haut : c'était à onze heures. Et B lit l'heure, pas l'altitude ! |
| 05-question | La courbe ; « 9 h : 300 m » ; « 11 h : 800 m » ; « de combien monte-t-il ? ». Choix A « 500 m », B « 1 100 m », C « 800 m ». | Question ! À neuf heures, trois cents mètres. À onze heures, huit cents mètres. De combien le vautour est-il monté ? A : cinq cents mètres. B : mille cent mètres. C : huit cents mètres. Mets pause, et choisis ! |
| 05b-reponse | « 800 − 300 = 500 » ; une double flèche entre les deux hauteurs ; sous B : « 800 + 300 » ; sous C : « la hauteur d'arrivée » ; le choix A s'éclaire. | Réponse A ! Je cherche l'écart entre les deux hauteurs : huit cents moins trois cents, cinq cents mètres ! B ajoute. Et C donne la hauteur d'arrivée, en oubliant celle du départ ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je pars d'en bas » ; « 2. je monte jusqu'à la courbe » ; « 3. je lis à gauche ». | Je pars d'en bas, je monte jusqu'à la courbe, et je lis à gauche. Quand la courbe monte, la valeur augmente. Quand elle descend, la valeur diminue ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le lézard au soleil »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un muret de pierres ; un lézard vert étalé au soleil, les yeux mi-clos ; Ti Margo, à côté, dans la même position. | Salut ! Mon ami le lézard se chauffe au soleil. Toute la journée, j'ai noté la température de sa pierre ! |
| 01-question | Une courbe ; en bas « 8 h, 10 h, 12 h, 14 h, 16 h » ; elle monte de 8 h à 12 h, reste plate de 12 h à 14 h, puis descend. Choix A « Elle monte », B « Elle reste au même niveau », C « Elle descend ». | Question ! Regarde entre douze heures et quatorze heures. Que fait la courbe ? A : elle monte. B : elle reste au même niveau. C : elle descend. Mets pause, et choisis ! |
| 01b-reponse | La partie plate s'allume : « 35 degrés » à 12 h et à 14 h ; sous A : « avant 12 h » ; sous C : « après 14 h » ; le choix B s'éclaire. | Réponse B ! La courbe est plate : trente-cinq degrés à douze heures, et trente-cinq à quatorze heures. A, c'est le matin, avant douze heures. Et C, c'est après quatorze heures ! |
| 02-commentaire | La même courbe ; « de 14 h à 16 h : la pierre chauffe ou refroidit ? ». | À toi : entre quatorze et seize heures, la pierre chauffe-t-elle, ou refroidit-elle ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 72 — `graphique_nuage_points` — « Lire un nuage de points »

### Paysage (≈ 1 min 30) — « Les chiots de l'éleveur de chiens »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grange claire, de la paille ; Hippolyte, salopette, porte un chiot sur la balance ; quatre autres chiots mordillent ses lacets. | Salut ! Hippolyte élève des chiens de montagne. Chaque semaine, il pèse ses chiots pour vérifier qu'ils grandissent bien. Et il range tout dans un drôle de graphique ! |
| 01-axes | Un graphique ; en bas « l'âge, en semaines » ; à gauche « la masse, en kilos » ; cinq points de couleur, avec un prénom chacun : Oslo, Java, Milo, Nala, Rex. | En bas, l'âge en semaines. À gauche, la masse en kilos. Chaque point, c'est un chiot. Tous ensemble, ils forment un nuage de points ! |
| 02-deux-infos | Le point d'Oslo ; une flèche descend : « 2 semaines » ; une autre va à gauche : « 3 kg ». | Voici Oslo. Je descends tout droit : deux semaines. Je vais à gauche : trois kilos. Un seul point, deux renseignements ! |
| 03-extremes | Le point Rex, le plus à droite et le plus haut : « 10 semaines », « 9 kg ». | Le point le plus à droite, c'est le plus âgé. Le point le plus haut, c'est le plus lourd. Ici, c'est Rex les deux fois : dix semaines, et neuf kilos ! |
| 04-question | Le nuage ; Java au-dessus de 4 et en face de 6 ; Milo au-dessus de 6 ; Nala au-dessus de 8 ; « 4 semaines, 6 kg : qui ? ». Choix A « Milo », B « Java », C « Nala ». | Question ! Quel chiot a quatre semaines, et pèse six kilos ? A : Milo. B : Java. C : Nala. Mets pause, et choisis ! |
| 04b-reponse | De « 4 » en bas, on monte ; de « 6 » à gauche, on avance : on tombe sur Java ; sous A : « 6 semaines : nombres échangés » ; sous C : « 8 semaines » ; le choix B s'éclaire. | Réponse B ! Je pars de quatre, en bas, je monte jusqu'à six : je tombe sur Java ! A échange les deux nombres : Milo a six semaines. Et C se trompe de colonne : Nala a huit semaines. |
| 05-question | Le nuage ; « Oslo 3 kg, Java 6 kg, Milo 8 kg, Nala 5 kg, Rex 9 kg » ; « plus de 5 kg : combien de chiots ? ». Choix A « 4 », B « 5 », C « 3 ». | Question ! Regarde les kilos, à gauche : trois, six, huit, cinq et neuf. Combien de chiots pèsent plus de cinq kilos ? A : quatre. B : cinq. C : trois. Mets pause, et choisis ! |
| 05b-reponse | Une ligne à « 5 kg » ; au-dessus : Java, Milo, Rex ; sous A : « Nala : 5, pas plus de 5 » ; sous B : « tous les chiots » ; le choix C s'éclaire. | Réponse C ! Je trace une ligne à cinq kilos, et je compte les points au-dessus : Java, Milo et Rex. Trois chiots ! A compte aussi Nala : elle pèse cinq kilos, pas plus de cinq. Et B compte tous les chiots ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. un point : deux renseignements » ; « 2. je descends pour lire en bas » ; « 3. je vais à gauche pour lire l'autre ». | Un point donne deux renseignements. Je descends pour lire celui d'en bas. Et je vais à gauche pour lire l'autre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La pêche »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un étang calme ; Ti Margo, chapeau et bottes, tient une épuisette ; un héron cendré lorgne son seau. | Salut ! À la pêche, je mesure et je pèse mes poissons, puis je les remets à l'eau ! |
| 01-question | En bas « la longueur », à gauche « la masse » ; trois points : la truite, en bas à gauche ; la carpe, le plus haut, au milieu ; le brochet, le plus à droite, moins haut que la carpe. Choix A « La carpe », B « Le brochet », C « La truite ». | Question ! En bas, la longueur. À gauche, la masse. Quel poisson est le plus lourd ? A : la carpe. B : le brochet. C : la truite. Mets pause, et choisis ! |
| 01b-reponse | Le point de la carpe, tout en haut, s'allume ; sous B : « le plus à droite : le plus long » ; sous C : « le plus léger » ; le choix A s'éclaire. | Réponse A ! La masse se lit à gauche : le plus lourd, c'est le point le plus haut. La carpe ! B choisit le point le plus à droite : le brochet est le plus long, pas le plus lourd. Et C prend le plus léger ! |
| 02-commentaire | Le même nuage ; « le plus court : ? ». | À toi : et quel poisson est le plus court ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 73 — `probabilite_issues` — « Trouver toutes les issues d'une expérience »

### Paysage (≈ 1 min 30) — « Les dés de l'inventrice de jeux »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier en désordre joyeux ; Lou, un crayon dans les cheveux, entourée de pions, de dés et de cartes ; un chat noir pousse un dé du bout de la patte. | Salut ! Lou invente des jeux de société : elle dessine les cartes, écrit les règles, et joue des centaines de parties pour les essayer. Et son chat est son premier testeur ! |
| 01-de | Un dé à 6 faces ; « 1, 2, 3, 4, 5, 6 » ; « 6 résultats possibles : 6 issues ». | Le chat pousse un dé. Quels résultats sont possibles ? Un, deux, trois, quatre, cinq ou six. Chaque résultat possible s'appelle une issue : il y a six issues. |
| 02-roue | Une roue de 8 cases : 4 bleues, 3 jaunes, 1 rouge ; « bleu, jaune, rouge : 3 issues ». | Une roue de huit cases, avec trois couleurs. Quelle couleur peut sortir ? Bleu, jaune ou rouge : trois issues. Je compte les couleurs, pas les cases ! |
| 03-impossible | Un dé à 12 faces ; « 13 ✘ ». | Un dé à douze faces, numérotées de un à douze. Peut-il donner treize ? Non ! Treize n'est pas une issue : ça n'arrivera jamais. |
| 04-question | Un sac ouvert : 5 billes vertes, 2 bleues, 1 rouge ; « Je tire une bille : combien de couleurs possibles ? ». Choix A « 8 », B « 3 », C « 5 ». | Question ! Dans ce sac, cinq billes vertes, deux bleues et une rouge. Lou tire une bille. Combien de couleurs différentes peuvent sortir ? A : huit. B : trois. C : cinq. Mets pause, et choisis ! |
| 04b-reponse | « vert, bleu, rouge : 3 issues » ; sous A : « toutes les billes » ; sous C : « les vertes seulement » ; le choix B s'éclaire. | Réponse B ! Vert, bleu ou rouge : trois couleurs possibles, trois issues ! A compte toutes les billes. Et C compte seulement les vertes. |
| 05-question | Un dé à 6 faces ; « Je gagne avec au moins 5 » ; « combien de faces gagnantes ? ». Choix A « 2 », B « 1 », C « 5 ». | Question ! Avec un dé à six faces, Lou gagne si elle obtient au moins cinq. Combien de faces la font gagner ? A : deux. B : une. C : cinq. Mets pause, et choisis ! |
| 05b-reponse | Les faces 5 et 6 s'allument ; « 5 et 6 : 2 faces » ; sous B : « le 5 compte aussi » ; sous C : « le nombre 5, pas le nombre de faces » ; le choix A s'éclaire. | Réponse A ! Au moins cinq, c'est cinq ou plus : le cinq et le six. Deux faces ! B oublie que le cinq gagne aussi. Et C répète le nombre cinq, au lieu de compter les faces ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. une issue : un résultat possible » ; « 2. je fais la liste, sans oubli » ; « 3. chaque résultat une seule fois ». | Une issue, c'est un résultat possible. Je fais la liste de toutes les issues, sans en oublier. Et j'écris chaque résultat une seule fois ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le hamster »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande cage ; un hamster roux, les joues pleines de graines, devant 4 tunnels : rouge, bleu, vert, jaune. | Salut ! Mon hamster a quatre tunnels pour rentrer dans sa maison. Lequel va-t-il choisir ? |
| 01-question | Les 4 tunnels ; « Quelle liste donne toutes les issues ? ». Choix A « Rouge, bleu et vert », B « Rouge, bleu, vert, jaune et noir », C « Rouge, bleu, vert et jaune ». | Question ! Quelle liste donne toutes les issues ? A : rouge, bleu et vert. B : rouge, bleu, vert, jaune et noir. C : rouge, bleu, vert et jaune. Mets pause, et choisis ! |
| 01b-reponse | Chaque tunnel s'allume, l'un après l'autre : « 4 issues » ; sous A : « jaune oublié » ; sous B : « pas de tunnel noir » ; le choix C s'éclaire. | Réponse C ! Rouge, bleu, vert et jaune : quatre tunnels, quatre issues ! A oublie le jaune. Et B invente un tunnel noir : il n'existe pas ! |
| 02-commentaire | Un dé à 6 faces ; « un nombre pair : quelles issues ? ». | À toi : avec un dé à six faces, quelles issues donnent un nombre pair ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 74 — `solide_reconnaitre` — « Reconnaître les solides usuels »

### Paysage (≈ 1 min 30) — « Les bougies de la fabricante de bougies »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier qui sent le miel ; Violette, tablier taché de cire, démoule des bougies de toutes les formes ; une abeille se pose sur l'une d'elles. | Salut ! Violette fabrique des bougies : elle fait fondre la cire, ajoute la couleur, la verse dans des moules. Regarde toutes ces formes : ce sont des solides ! |
| 01-plats | Trois bougies : un cube, un pavé droit, une pyramide ; leurs noms s'écrivent. | Ceux-ci n'ont que des faces plates. Le cube : toutes ses faces sont des carrés. Le pavé droit, comme une boîte à chaussures. Et la pyramide, avec sa pointe en haut. |
| 02-roulent | Trois bougies qui roulent : une boule, un cylindre, un cône ; leurs noms s'écrivent. | Ceux-là peuvent rouler. La boule, toute ronde. Le cylindre, avec un disque à chaque bout. Et le cône : un disque en bas, et une pointe. |
| 03-pointe | La pyramide et le cône côte à côte ; « base carrée, faces plates » ; « base ronde, il roule ». | La pyramide et le cône ont tous les deux une pointe. Pour ne pas les confondre, je regarde le dessous : des côtés droits pour la pyramide, un rond pour le cône. |
| 04-question | Une bougie cachée sous un tissu ; « 2 disques », « elle roule ». Choix A « Un cône », B « Une boule », C « Un cylindre ». | Question ! Une bougie mystère ! Elle a deux disques bien plats, et elle peut rouler. Quel est ce solide ? A : un cône. B : une boule. C : un cylindre. Mets pause, et choisis ! |
| 04b-reponse | Le tissu tombe : une grosse bougie cylindrique ; sous A : « 1 seul disque » ; sous B : « aucun disque » ; le choix C s'éclaire. | Réponse C ! Deux disques, et ça roule : c'est un cylindre ! Le cône n'a qu'un seul disque, et une pointe. Et la boule n'a aucune partie plate. |
| 05-question | Une autre bougie sous le tissu ; « 6 faces, toutes carrées ». Choix A « Un cube », B « Un pavé droit, comme une brique », C « Une pyramide ». | Question ! Autre mystère ! Cette bougie a six faces, et toutes sont des carrés. Quel est ce solide ? A : un cube. B : un pavé droit, comme une brique. C : une pyramide. Mets pause, et choisis ! |
| 05b-reponse | Le tissu tombe : un cube jaune ; « 6 carrés » ; sous B : « 6 rectangles » ; sous C : « des triangles et une pointe » ; le choix A s'éclaire. | Réponse A ! Six faces, toutes carrées : c'est un cube ! Une brique a six faces aussi, mais ce sont des rectangles. Et la pyramide a des triangles, avec une pointe. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. des faces plates : cube, pavé droit, pyramide » ; « 2. ça roule : boule, cylindre, cône » ; « 3. je regarde le dessous ». | Des faces plates : le cube, le pavé droit et la pyramide. Des solides qui roulent : la boule, le cylindre et le cône. Et pour choisir, je regarde le dessous ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La cabane du chat »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon ; un gros chat gris devant une petite tente en tissu, pointue, posée sur une base carrée ; Ti Margo, à quatre pattes, regarde dedans. | Salut ! Mon chat a une nouvelle cabane : une petite tente toute pointue, avec un fond carré ! |
| 01-question | La petite tente : une pointe, un fond carré, des côtés en triangle. Choix A « Un cône », B « Une pyramide », C « Un pavé droit ». | Question ! Une pointe en haut, un fond carré, et des côtés bien plats. Quel solide reconnais-tu ? A : un cône. B : une pyramide. C : un pavé droit. Mets pause, et choisis ! |
| 01b-reponse | Le solide se dessine sur la tente ; « fond carré, 4 triangles, une pointe » ; sous A : « fond rond » ; sous C : « pas de pointe » ; le choix B s'éclaire. | Réponse B ! Un fond carré, quatre triangles, une pointe : une pyramide ! Le cône a une pointe aussi, mais son fond est rond. Et le pavé droit n'a pas de pointe. |
| 02-commentaire | Une boîte de pâtée pour chat, ronde ; « quel solide ? ». | À toi : et sa boîte de pâtée, toute ronde, c'est quel solide ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 75 — `solide_sommet_arete_face` — « Identifier sommets, arêtes et faces »

### Paysage (≈ 1 min 30) — « Les terrariums du fabricant de terrariums »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier lumineux ; Elias, gants et lunettes, colle des plaques de verre ; dans un terrarium fini, un gecko orange grimpe à la paroi. | Salut ! Elias fabrique des terrariums : des maisons en verre pour les geckos, les tortues ou les phasmes. Pour les construire, il doit tout compter, même ce qu'on ne voit pas ! |
| 01-faces | Un pavé droit en verre ; les faces s'allument par paires ; « 6 faces ». | Les parties plates, ce sont les faces. Devant, derrière, à gauche, à droite, dessus, dessous : six faces. Six plaques de verre à découper ! |
| 02-aretes | Le gecko marche le long des bords ; « 4 en haut, 4 en bas, 4 debout » ; « 12 arêtes ». | Le bord où deux faces se touchent, c'est une arête. Quatre en haut, quatre en bas, quatre debout : douze arêtes, à coller une par une. |
| 03-sommets | Les coins s'allument ; « 4 en haut, 4 en bas » ; « 8 sommets ». | Les coins pointus, ce sont les sommets. Quatre en haut, quatre en bas : huit sommets. Elias met une petite protection sur chacun ! |
| 04-question | Un terrarium en forme de cube ; « une bande de colle sur chaque arête : combien ? ». Choix A « 6 », B « 12 », C « 8 ». | Question ! Pour ce terrarium en forme de cube, Elias pose une bande de colle sur chaque arête. Combien de bandes ? A : six. B : douze. C : huit. Mets pause, et choisis ! |
| 04b-reponse | « 4 + 4 + 4 = 12 arêtes » ; sous A : « les faces » ; sous C : « les sommets » ; le choix B s'éclaire. | Réponse B ! Quatre en haut, quatre en bas, quatre debout : douze arêtes, comme pour le pavé droit ! A compte les faces. Et C compte les sommets. |
| 05-question | Un terrarium en pyramide à base carrée ; « combien de plaques de verre ? ». Choix A « 4 », B « 8 », C « 5 ». | Question ! Un client veut une pyramide, avec un fond carré. Combien de plaques de verre, avec le fond ? A : quatre. B : huit. C : cinq. Mets pause, et choisis ! |
| 05b-reponse | Les 4 triangles s'allument, puis le carré dessous ; « 4 + 1 = 5 faces » ; sous A : « le fond oublié » ; sous B : « les 8 arêtes » ; le choix C s'éclaire. | Réponse C ! Quatre triangles, plus un carré dessous : cinq faces, cinq plaques ! A oublie le fond : le gecko va s'échapper. Et B compte les huit arêtes ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. les faces : les parties plates » ; « 2. les arêtes : les bords » ; « 3. les sommets : les coins ; et je compte ceux qui sont cachés ». | Les faces, ce sont les parties plates. Les arêtes, les bords. Les sommets, les coins. Et je compte toujours ceux qui sont cachés derrière ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le chaton et le carton »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cuisine ; un chaton rayé saute dans un carton fermé à moitié ; Ti Margo colle une gommette sur un coin. | Salut ! Mon chaton préfère le carton à tous ses jouets ! Je le décore : une gommette sur chaque coin. |
| 01-question | Un carton, un pavé droit ; une gommette sur un coin ; « combien de gommettes ? ». Choix A « 8 », B « 12 », C « 4 ». | Question ! Combien de gommettes, pour tous les coins du carton ? A : huit. B : douze. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | Le carton tourne ; « 4 en haut, 4 en bas : 8 sommets » ; sous B : « les arêtes » ; sous C : « les coins du bas oubliés » ; le choix A s'éclaire. | Réponse A ! Quatre coins en haut, quatre en bas : huit sommets, huit gommettes ! B compte les arêtes. Et C oublie les coins du bas ! |
| 02-commentaire | Le même carton ; « combien de faces à peindre ? ». | À toi : et si je peins toutes les faces, j'en peins combien ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 76 — `solide_face` — « Identifier les faces d'un solide »

### Paysage (≈ 1 min 30) — « Les nichoirs du bricoleur de nichoirs »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier au fond d'un jardin ; Théophile, crayon sur l'oreille, scie une planche ; une mésange bleue l'observe depuis la fenêtre. | Salut ! Théophile fabrique des nichoirs : des petites maisons en bois pour les mésanges et les rouges-gorges. Avant de scier, il dessine chaque face. |
| 01-pave | Un nichoir en pavé droit s'ouvre, face après face ; « 6 rectangles ». | Ce nichoir est un pavé droit. Je l'ouvre : devant, derrière, deux côtés, dessus, dessous. Six faces, et ce sont des rectangles. |
| 02-pareilles | Les faces se rangent deux par deux ; « devant = derrière » ; « gauche = droite » ; « dessus = dessous ». | Et regarde : la face de devant est pareille que celle de derrière. Gauche et droite, pareilles. Dessus et dessous aussi. Il scie donc chaque planche deux fois ! |
| 03-cylindre | Une bûche creuse ; « 2 disques » ; le tour, en bois courbé : « surface courbe ». | Pour les chouettes, une bûche creuse : c'est un cylindre. Il a deux faces plates, des disques. Le tour, lui, n'est pas plat : c'est une surface courbe. |
| 04-question | Une mangeoire en pyramide à base carrée ; « Quelles pièces scier ? ». Choix A « 1 carré et 4 triangles », B « 4 triangles », C « 5 triangles ». | Question ! Une mangeoire en forme de pyramide, avec un fond carré. Quelles pièces Théophile doit-il scier ? A : un carré et quatre triangles. B : quatre triangles. C : cinq triangles. Mets pause, et choisis ! |
| 04b-reponse | La pyramide s'ouvre en étoile ; « 1 carré + 4 triangles » ; sous B : « le fond oublié » ; sous C : « le fond n'est pas un triangle » ; le choix A s'éclaire. | Réponse A ! Le fond est un carré. Et sur chacun de ses quatre côtés, un triangle : un carré et quatre triangles ! B oublie le fond : les graines vont tomber. Et C fait un fond en triangle ! |
| 05-question | Une bûche pleine, un cylindre ; « combien de faces plates ? ». Choix A « 3 », B « 1 », C « 2 ». | Question ! Une bûche a la forme d'un cylindre. Combien a-t-elle de faces plates ? A : trois. B : une. C : deux. Mets pause, et choisis ! |
| 05b-reponse | Les 2 disques s'allument ; le tour roule ; sous A : « le tour n'est pas plat » ; sous B : « le disque caché » ; le choix C s'éclaire. | Réponse C ! Un disque à chaque bout : deux faces plates ! A compte aussi le tour, mais il est courbe : il roule. Et B oublie le disque caché, de l'autre côté. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. j'ouvre le solide dans ma tête » ; « 2. je nomme la forme de chaque face » ; « 3. une surface courbe n'est pas une face plate ». | J'ouvre le solide dans ma tête. Je nomme la forme de chaque face, même du fond. Et si ça roule, il y a une surface courbe ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La niche »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin ; un teckel endormi devant sa niche ; Ti Margo, un pinceau à la main, regarde le toit, un gros bloc en forme de tente. | Salut ! Je répare la niche de mon teckel. Son toit a la forme d'une tente de camping ! |
| 01-question | Le toit seul, un prisme droit à base triangulaire ; « Quelles faces ? ». Choix A « 5 rectangles », B « 2 triangles et 3 rectangles », C « 3 triangles et 2 rectangles ». | Question ! Regarde le toit, avec son dessous. Quelles sont ses faces ? A : cinq rectangles. B : deux triangles et trois rectangles. C : trois triangles et deux rectangles. Mets pause, et choisis ! |
| 01b-reponse | Le toit s'ouvre ; « 2 triangles : devant et derrière » ; « 3 rectangles : les deux pentes et le dessous » ; sous A : « devant, c'est un triangle » ; sous C : « nombres échangés » ; le choix B s'éclaire. | Réponse B ! Devant et derrière, deux triangles. Les deux pentes et le dessous, trois rectangles ! A oublie les triangles. Et C échange les deux nombres ! |
| 02-commentaire | Un dé ; « quelle forme ont ses faces ? combien ? ». | À toi : un dé, c'est un cube. Combien de faces, et de quelle forme ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 77 — `droite_reconnaitre` — « Reconnaître des droites, segments et demi-droites »

### Paysage (≈ 1 min 30) — « Les rayons du technicien lumière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de concert dans le noir ; Nolan, casque et lampe frontale, règle des projecteurs ; un papillon de nuit danse dans un rayon violet. | Salut ! Nolan est technicien lumière : aux concerts, il dirige les projecteurs et les rayons lasers. Son travail, c'est de tracer des lignes… avec de la lumière ! |
| 01-segment | Un fil tendu entre deux crochets A et B ; « segment [AB] » ; les deux bouts clignotent. | Ce fil est tendu entre deux crochets, A et B. Il a un début et une fin : c'est un segment. Je l'écris avec deux crochets, comme sur le mur ! |
| 02-demi-droite | Un rayon part d'une lampe A, passe par B et sort de l'écran ; « demi-droite [AB) ». | Ce rayon part de la lampe A, passe par B, et continue sans fin. Un seul bout : c'est une demi-droite. Un crochet du côté où elle commence, une parenthèse du côté où elle continue. |
| 03-droite | Une ligne traverse tout l'écran, par A et B ; « droite (AB) ». | Et une ligne qui continue sans fin des deux côtés, sans aucun bout ? C'est une droite. Je l'écris entre deux parenthèses. |
| 04-question | Un rayon laser part d'un point S et sort de l'écran ; « Qu'est-ce que c'est ? ». Choix A « Un segment », B « Une demi-droite », C « Une droite ». | Question ! Un laser part du point S, et file dans le ciel, sans fin. Qu'est-ce que c'est ? A : un segment. B : une demi-droite. C : une droite. Mets pause, et choisis ! |
| 04b-reponse | S clignote ; « un seul bout » ; sous A : « deux bouts » ; sous C : « aucun bout » ; le choix B s'éclaire. | Réponse B ! Il commence en S, et il continue sans fin de l'autre côté : un seul bout, c'est une demi-droite ! Un segment a deux bouts. Et une droite n'en a aucun. |
| 05-question | Un câble tendu entre deux poteaux M et N ; « Comment l'écrire ? ». Choix A « (MN) », B « [MN) », C « [MN] ». | Question ! Ce câble est tendu entre les poteaux M et N, et il s'arrête à chaque poteau. Comment l'écrire ? A : avec deux parenthèses. B : avec un crochet et une parenthèse. C : avec deux crochets. Mets pause, et choisis ! |
| 05b-reponse | « [MN] : segment » ; sous A : « droite : sans fin des deux côtés » ; sous B : « demi-droite : sans fin d'un côté » ; le choix C s'éclaire. | Réponse C ! Le câble s'arrête en M et en N : deux bouts, deux crochets. C'est un segment ! A écrit une droite, sans fin des deux côtés. Et B écrit une demi-droite, sans fin d'un seul côté. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. segment [AB] : deux bouts » ; « 2. demi-droite [AB) : un bout » ; « 3. droite (AB) : aucun bout ». | Un segment a deux bouts. Une demi-droite, un seul. Une droite, aucun ! Et le crochet montre toujours l'endroit où ça s'arrête. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La taupe »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pelouse pleine de petits monticules ; une taupe à lunettes sort la tête ; Ti Margo, à plat ventre, face à elle. | Salut ! Voici la taupe, la reine des tunnels ! Elle creuse tout droit, d'un trou à l'autre. |
| 01-question | Une coupe du sol : un tunnel bien droit entre deux trous A et B, bouché à chaque bout. Choix A « Un segment », B « Une droite », C « Une demi-droite ». | Question ! Son tunnel, bien droit, commence au trou A, et s'arrête au trou B. À quoi ressemble-t-il ? A : un segment. B : une droite. C : une demi-droite. Mets pause, et choisis ! |
| 01b-reponse | A et B clignotent ; « deux bouts » ; sous B : « elle ne s'arrête jamais » ; sous C : « un seul bout » ; le choix A s'éclaire. | Réponse A ! Un début, une fin : deux bouts, c'est un segment ! Une droite ne s'arrête jamais : pauvre taupe ! Et une demi-droite continue sans fin d'un côté. |
| 02-commentaire | Un rayon de soleil part du soleil et file ; « segment, demi-droite ou droite ? ». | À toi : un rayon part du soleil, et file dans l'espace, sans fin. Segment, demi-droite ou droite ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 78 — `droite_parallele` — « Reconnaître des droites parallèles »

### Paysage (≈ 1 min 30) — « Les sillons de la conductrice de tracteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand champ brun ; Mathilde, au volant d'un tracteur vert, trace des sillons ; des mouettes la suivent pour attraper les vers. | Salut ! Mathilde est conductrice de tracteur : elle prépare la terre avant de semer. Derrière elle, les mouettes se régalent ! Et ses sillons doivent être parfaits. |
| 01-ecart | Deux sillons vus d'en haut ; « 2 carreaux » mesurés au début, au milieu et au bout. | Regarde deux sillons. Au début, deux carreaux d'écart. Au milieu, deux carreaux. Au bout, encore deux ! L'écart ne change jamais. |
| 02-jamais | Les deux lignes se prolongent très loin, sans se toucher ; « droites parallèles ». | Même si je les prolonge très, très loin, ces deux droites ne se couperont jamais. Elles sont parallèles ! |
| 03-penchees | Tout le champ tourne ; les sillons sont penchés ; « toujours 2 carreaux ». | Et si le champ est de travers ? L'écart reste de deux carreaux : elles sont toujours parallèles. Peu importe si elles sont penchées ! |
| 04-question | Deux sillons qui ne se touchent pas sur le dessin ; écart « 3 carreaux » au début, « 1 carreau » au bout ; « Parallèles ? ». Choix A « Oui, elles ne se touchent pas », B « Non, l'écart change », C « Non, elles sont penchées ». | Question ! Trois carreaux d'écart au début, un seul au bout. Ces deux droites sont-elles parallèles ? A : oui, elles ne se touchent pas. B : non, l'écart change. C : non, elles sont penchées. Mets pause, et choisis ! |
| 04b-reponse | Les deux lignes se prolongent et se coupent plus loin ; sous A : « plus loin, si ! » ; sous C : « penchées, ce n'est pas grave » ; le choix B s'éclaire. | Réponse B ! L'écart change : si je les prolonge, elles se coupent plus loin ! A regarde seulement le dessin, sans prolonger. Et C se trompe : deux droites penchées peuvent être parallèles. |
| 05-question | Trois dessins : une échelle, une paire de ciseaux ouverts, le coin d'un cahier ; « Où sont les droites parallèles ? ». Choix A « Les deux montants d'une échelle », B « Les lames de ciseaux ouverts », C « Les deux bords d'un coin de cahier ». | Question ! Où vois-tu deux droites parallèles ? A : les deux montants d'une échelle. B : les lames de ciseaux ouverts. C : les deux bords d'un coin de cahier. Mets pause, et choisis ! |
| 05b-reponse | L'écart de l'échelle, le même en bas et en haut ; sous B : « elles se croisent » ; sous C : « elles se coupent au coin » ; le choix A s'éclaire. | Réponse A ! Les montants d'une échelle gardent le même écart, de bas en haut : ils sont parallèles ! Les lames des ciseaux se croisent. Et les bords du cahier se coupent au coin. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. parallèles : elles ne se coupent jamais » ; « 2. le même écart partout » ; « 3. même quand elles sont penchées ». | Deux droites parallèles ne se coupent jamais, même très loin. Je vérifie : l'écart est le même partout. Et elles peuvent être penchées ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le ski nautique »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un lac ; Ti Margo, gilet orange, glisse sur deux skis derrière un bateau ; un cygne s'écarte, vexé. | Salut ! Je fais du ski nautique ! Derrière moi, mes deux skis laissent deux traces bien droites. |
| 01-question | Deux traces ; « 40 cm » au départ, « 40 cm » au milieu, « 40 cm » au bout ; « Vont-elles se croiser plus loin ? ». Choix A « Oui, si elles sont très longues », B « Oui, elles sont penchées », C « Non, l'écart ne change pas ». | Question ! L'écart est de quarante centimètres, partout. Mes traces vont-elles se croiser plus loin ? A : oui, si elles sont très longues. B : oui, elles sont penchées. C : non, l'écart ne change pas. Mets pause, et choisis ! |
| 01b-reponse | Les traces filent vers l'horizon ; « toujours 40 cm : parallèles » ; sous A : « même très longues, jamais » ; sous B : « penchées ou pas » ; le choix C s'éclaire. | Réponse C ! L'écart reste de quarante centimètres : elles sont parallèles, et ne se croisent jamais ! A croit qu'elles finiront par se toucher. Et B regarde si elles sont penchées : ça ne change rien ! |
| 02-commentaire | « cherche deux droites parallèles autour de toi ». | À toi : cherche deux droites parallèles autour de toi. Qu'as-tu trouvé ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 79 — `droite_perpendiculaire` — « Reconnaître des droites perpendiculaires »

### Paysage (≈ 1 min 30) — « Les tableaux de l'accrocheur de musée »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de musée ; Gaspard, gants blancs, tient un grand tableau représentant un tigre ; une équerre dépasse de sa poche. | Salut ! Gaspard accroche les tableaux dans un musée. Il porte des gants pour ne pas les abîmer, et il ne se sépare jamais de son équerre ! |
| 01-angle-droit | Un fil vertical et une étagère se croisent ; l'équerre se glisse dans le coin ; un petit carré rouge. | Ce fil et cette étagère se croisent. Je glisse le coin de l'équerre : il rentre parfaitement. C'est un angle droit ! Les deux droites sont perpendiculaires, et je le montre avec un petit carré. |
| 02-pas-droit | Deux barres qui se croisent de travers ; l'équerre laisse un trou. | Ces deux barres se croisent aussi, mais l'équerre ne rentre pas bien : ce n'est pas un angle droit. Elles se coupent, mais elles ne sont pas perpendiculaires. |
| 03-penchees | Le tableau du tigre tourne ; le petit carré reste dans le coin. | Oh, le tableau penche ! Et pourtant, ses bords sont toujours perpendiculaires : l'angle droit a tourné avec lui. |
| 04-question | Deux barres penchées qui se croisent, avec un petit carré rouge au croisement ; « Perpendiculaires ? ». Choix A « Non, elles sont penchées », B « Non, aucune n'est verticale », C « Oui, elles font un angle droit ». | Question ! Ces deux barres sont penchées, et je vois un petit carré au croisement. Sont-elles perpendiculaires ? A : non, elles sont penchées. B : non, aucune n'est verticale. C : oui, elles font un angle droit. Mets pause, et choisis ! |
| 04b-reponse | L'équerre se pose, penchée elle aussi : elle rentre ; sous A et sous B : « l'angle seul compte » ; le choix C s'éclaire. | Réponse C ! Le petit carré montre un angle droit : elles sont perpendiculaires, même penchées ! A et B regardent la position des barres. Mais ce qui compte, c'est l'angle ! |
| 05-question | Deux morceaux de fil qui ne se touchent pas ; en pointillés, rien encore ; « Et si on les prolonge ? » ; un quadrillage montre l'un vertical, l'autre horizontal. Choix A « Oui, prolongés, ils font un angle droit », B « Non, ils ne se touchent pas », C « Non, ils sont parallèles ». | Question ! Ces deux fils ne se touchent pas. L'un monte tout droit, l'autre suit une ligne du quadrillage. Sont-ils sur des droites perpendiculaires ? A : oui, prolongés, ils font un angle droit. B : non, ils ne se touchent pas. C : non, ils sont parallèles. Mets pause, et choisis ! |
| 05b-reponse | Les pointillés prolongent les fils ; petit carré au croisement ; sous B : « il faut prolonger » ; sous C : « des parallèles ne se coupent jamais » ; le choix A s'éclaire. | Réponse A ! Je prolonge les deux fils : ils se croisent en angle droit ! B oublie qu'une droite continue sans fin. Et C se trompe : des droites parallèles ne se couperaient jamais. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. perpendiculaires : un angle droit » ; « 2. je vérifie avec l'équerre » ; « 3. même penchées, même prolongées ». | Deux droites perpendiculaires se coupent en faisant un angle droit. Je vérifie avec l'équerre. Et elles peuvent être penchées ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La trottinette »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc ; Ti Margo répare sa trottinette ; le guidon est de travers ; un écureuil tient une vis. | Salut ! Le guidon de ma trottinette est tout tordu ! Il doit être bien perpendiculaire à la barre. |
| 01-question | Le guidon et la barre se croisent ; « Quel outil pour vérifier l'angle droit ? ». Choix A « La règle », B « L'équerre », C « Le compas ». | Question ! Quel outil me permet de vérifier l'angle droit ? A : la règle. B : l'équerre. C : le compas. Mets pause, et choisis ! |
| 01b-reponse | L'équerre se glisse dans le coin : elle rentre ; petit carré ; sous A : « des longueurs » ; sous C : « des cercles » ; le choix B s'éclaire. | Réponse B ! L'équerre a un angle droit : si elle rentre bien dans le coin, c'est gagné ! La règle mesure des longueurs. Et le compas trace des cercles. |
| 02-commentaire | « cherche deux droites perpendiculaires chez toi ». | À toi : cherche deux droites perpendiculaires chez toi. Qu'as-tu trouvé ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 80 — `droite_tracer` — « Tracer des droites parallèles ou perpendiculaires »

### Paysage (≈ 1 min 30) — « Les lignes de la traceuse de terrains »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pelouse bien verte ; Camille pousse une petite machine à peinture blanche ; un hérisson traverse et laisse des traces de pattes blanches. | Salut ! Camille trace les lignes des terrains de sport. Avec sa machine à peinture, pas le droit de se tromper : elle prépare tout sur un plan, à la règle et à l'équerre. |
| 01-poser | Le plan : la droite (d) et le point P ; un côté de l'angle droit de l'équerre se pose sur (d) ; « 1. je pose ». | Elle veut une ligne perpendiculaire à la droite d, qui passe par le point P. Un : elle pose un côté de l'angle droit de l'équerre le long de la droite. |
| 02-glisser | L'équerre glisse sur (d) jusqu'à toucher P ; le trait se trace ; petit carré ; « 2. je glisse », « 3. je trace ». | Deux : elle fait glisser l'équerre, jusqu'à toucher le point P. Trois : elle trace, et elle code l'angle droit avec un petit carré. |
| 03-parallele | Sur (d), deux perpendiculaires ; « 3 cm » marqués sur chacune ; la règle relie les deux marques. | Et une parallèle, à trois centimètres ? Elle trace deux perpendiculaires. Sur chacune, elle marque trois centimètres. Puis elle relie les deux marques : même écart partout ! |
| 04-question | Une équerre, une règle, un crayon ; la droite (d), le point P ; « Que faire en premier ? ». Choix A « Poser l'équerre le long de la droite », B « Coder l'angle droit », C « Tracer à main levée ». | Question ! Pour tracer la perpendiculaire, que fait Camille en premier ? A : elle pose l'équerre le long de la droite. B : elle code l'angle droit. C : elle trace à main levée. Mets pause, et choisis ! |
| 04b-reponse | Un côté de l'angle droit bien collé à la droite ; sous B : « c'est à la fin » ; sous C : « jamais ! » ; le choix A s'éclaire. | Réponse A ! D'abord, un côté de l'angle droit bien collé à la droite. B code l'angle droit avant de l'avoir tracé : c'est la fin ! Et C trace à main levée : la ligne sera toute tordue. |
| 05-question | La droite (d), le point P ; une droite rouge, petit carré sur (d), qui passe à côté de P ; « perpendiculaire à (d), passant par P : ce tracé est-il juste ? ». Choix A « Oui, il est juste », B « Non, l'angle n'est pas droit », C « Non, il ne passe pas par P ». | Question ! On veut la perpendiculaire à la droite d, qui passe par P. Un stagiaire a tracé cette ligne rouge. Est-ce juste ? A : oui, il est juste. B : non, l'angle n'est pas droit. C : non, il ne passe pas par P. Mets pause, et choisis ! |
| 05b-reponse | L'équerre vérifie l'angle : bon ; P clignote, à côté de la ligne ; sous A : « deux consignes à respecter » ; sous B : « l'angle est bon » ; le choix C s'éclaire. | Réponse C ! L'angle est bien droit, mais la ligne passe à côté du point P ! Il fallait glisser l'équerre un peu plus loin. A oublie une des deux consignes. Et B n'a pas vérifié avec l'équerre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je pose l'équerre sur la droite » ; « 2. je glisse jusqu'au point » ; « 3. je trace et je code ». | Je pose l'équerre le long de la droite. Je la fais glisser jusqu'au point. Je trace, et je code l'angle droit ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le corbeau malin »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table de jardin, une feuille ; un corbeau tient un crayon dans son bec ; Ti Margo, une règle à la main, n'en revient pas. | Salut ! Mon corbeau veut m'aider à tracer deux droites parallèles. Il a déjà fait une marque ! |
| 01-question | La droite (d) ; une marque à « 4 cm » d'un côté ; de l'autre, « ? ». Choix A « 8 cm », B « 4 cm », C « 6 cm ». | Question ! Il a mis une marque à quatre centimètres de la droite. À quelle distance mettre l'autre marque, pour tracer une parallèle ? A : huit centimètres. B : quatre centimètres. C : six centimètres. Mets pause, et choisis ! |
| 01b-reponse | Deux marques à « 4 cm » ; la règle les relie ; sous A et sous C : « 8 = 2 × 4 », « 6 = 4 + 2 » : l'écart change ; le choix B s'éclaire. | Réponse B ! Le même écart des deux côtés : quatre centimètres ! Avec A, il double. Avec C, il grandit de deux centimètres. Dans les deux cas, la ligne s'écarte : elle n'est pas parallèle ! |
| 02-commentaire | « combien de marques pour tracer une droite ? ». | À toi : combien faut-il de marques, au minimum, pour tracer une droite à la règle ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 81 — `droite_defi` — « Résoudre un défi sur les droites »

### Paysage (≈ 1 min 30) — « Les rues de l'urbaniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande maquette de quartier ; Kenza, crayon rouge à la main, dessine une rue ; une famille de canards en plastique traverse le petit pont. | Salut ! Kenza est urbaniste : elle dessine les rues, les parcs et les places d'une ville, pour que tout le monde circule bien. Même les canards de l'étang ! |
| 01-croisees | L'avenue ; la rue des Lilas et l'avenue, petit carré au croisement ; « perpendiculaires ». | L'avenue et la rue des Lilas se croisent en angle droit : elles sont perpendiculaires. Au carrefour, on voit bien arriver les voitures. |
| 02-cote-a-cote | L'avenue et le chemin des canards ; « même écart » en trois endroits ; « parallèles ». | Le chemin des canards reste toujours à la même distance de l'avenue : ils sont parallèles. Les canards ne la croisent jamais ! |
| 03-ni-ni | Une ruelle en biais coupe l'avenue ; l'équerre ne rentre pas ; « ni parallèles, ni perpendiculaires ». | Cette ruelle coupe l'avenue en biais. Elles se coupent : pas parallèles. Pas d'angle droit : pas perpendiculaires. Ni l'un, ni l'autre, ça existe aussi ! |
| 04-question | L'avenue ; la rue des Lilas, puis la rue des Roses, chacune avec un petit carré sur l'avenue ; « les deux rues entre elles : ? ». Choix A « Perpendiculaires », B « Parallèles », C « Ni l'un ni l'autre ». | Question ! La rue des Lilas est perpendiculaire à l'avenue. La rue des Roses aussi. Comment sont ces deux rues, l'une par rapport à l'autre ? A : perpendiculaires. B : parallèles. C : ni l'un ni l'autre. Mets pause, et choisis ! |
| 04b-reponse | Le même écart entre les deux rues, en haut et en bas ; sous A : « avec l'avenue, pas entre elles » ; sous C : « l'écart ne change pas » ; le choix B s'éclaire. | Réponse B ! Elles montent toutes les deux tout droit depuis l'avenue : l'écart ne change jamais. Elles sont parallèles ! A confond : elles sont perpendiculaires à l'avenue, pas entre elles. Et C ne vérifie pas l'écart. |
| 05-question | L'horloge de la place ; trois cadrans : « 3 h 00 », « 9 h 00 », « 2 h 00 » ; « les aiguilles se coupent sans angle droit : quand ? ». Choix A « À 3 h », B « À 9 h », C « À 2 h ». | Question ! Sur la place, une grande horloge. À quelle heure ses deux aiguilles ne sont-elles pas perpendiculaires ? A : à trois heures. B : à neuf heures. C : à deux heures. Mets pause, et choisis ! |
| 05b-reponse | L'équerre sur chaque cadran ; à 2 h, elle ne rentre pas ; sous A « 3 h » et sous B « 9 h » : un angle droit ; le choix C s'éclaire. | Réponse C ! À trois heures et à neuf heures, l'équerre rentre pile entre les aiguilles : un angle droit. À deux heures, elle ne rentre pas : les aiguilles ne sont pas perpendiculaires ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. elles se coupent ? sinon : parallèles » ; « 2. angle droit ? perpendiculaires » ; « 3. ou ni l'un ni l'autre ». | Je me demande d'abord si les droites se coupent. Jamais ? Elles sont parallèles. En angle droit ? Perpendiculaires. Et parfois, ni l'un ni l'autre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La grue en papier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table ; Ti Margo plie une feuille, très concentrée ; des grues en papier de toutes les couleurs pendent au plafond ; une vraie grue regarde par la fenêtre. | Salut ! Je plie une grue en papier. Je plie d'abord la feuille en deux. Puis je replie ce pli exactement sur lui-même ! |
| 01-question | La feuille dépliée ; deux plis qui se croisent au milieu, sans petit carré ; « Comment sont ces deux plis ? ». Choix A « Perpendiculaires », B « Parallèles », C « Ni l'un ni l'autre ». | Question ! Je déplie. Mes deux plis se croisent. Comment sont-ils ? A : perpendiculaires. B : parallèles. C : ni l'un ni l'autre. Mets pause, et choisis ! |
| 01b-reponse | Les quatre coins au croisement se superposent : « 4 angles droits » ; sous B : « ils se croisent » ; sous C : « l'équerre rentre » ; le choix A s'éclaire. | Réponse A ! Autour du croisement, les quatre angles sont pareils : quatre angles droits ! Les plis sont perpendiculaires. B se trompe : des parallèles ne se croisent pas. Et C n'a pas essayé l'équerre ! |
| 02-commentaire | « deux lignes voisines de ton cahier : parallèles ou perpendiculaires ? ». | À toi : deux lignes voisines de ton cahier, elles sont parallèles, ou perpendiculaires ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
