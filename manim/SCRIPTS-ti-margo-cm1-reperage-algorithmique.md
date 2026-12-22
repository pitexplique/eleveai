# Ti Margo : fin du CM1, lot 11, repérage et algorithmique (11 micros, n° 101 à 111), paysage + short, 21/12/2026

Plan : `manim/REPRISE-ti-margo-cm1-fin.md` (lot 11, le dernier). Micros dans l'ordre du plan.
Méthodes et erreurs d'élève : banques du coach `reperage` et `algorithmique`.
Voisins relus : CM2 (102-106 et 113-118), CE2 (74-77 et 82-86) ; aucun de leurs métiers ni animaux n'est repris, ni ceux du CM1 lots 1 à 10.

Règles suivies (les mêmes qu'aux lots 6 à 10) :
- Ti Margo raconte. Chaque paysage : quelqu'un qui travaille, avec des animaux ou des objets, et la question vient de son travail.
- Case : la colonne (lettre), puis la ligne (nombre). Point : je pars de 0, j'avance d'abord, je monte ensuite : (4 ; 2) se dit « quatre, deux ».
- Tous les points de la figure tombent sur les nœuds du quadrillage ; les axes partent de 0 et sont gradués.
- Programme : les blocs se lisent de haut en bas ; ce qui est dans « répéter » se refait en entier à chaque tour.
- Une figure ne montre jamais la réponse avant l'heure.
- Compte à rebours de 8 s, barre visible. 33 questions : 11 A, 11 B, 11 C ; A, B et C une fois par épisode ; choix chiffrés jamais rangés ;
  chaque mauvais choix vient d'une erreur expliquée par la voix.
- Ceinture blanche. Chaque nombre dit est écrit au moment où il est dit. Aucune touche réunionnaise dans ce lot.

État : voix écrites le 21/12/2026 ; « Go voix lots 7-11 » de Frédéric le 22/12, sans retouche. JSON, WAV (Julie, débit −6) et instants faits le 22/12 (« sept . », « pas . » et les lettres seules suivies d'un point reçoivent une espace dans les JSON, pour garder les pauses).

Séries prévues : `margo-ra-cm1` (shorts) et `margo-ra-cm1-paysage`. Dossiers R2 : `cm1/maths/ti-margo/<num>-cm1-<ep>/`. YouTube : 28/11 → 08/12/2028 (pré-réservé).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 101 | `reperage_quadrillage` | cases-quadrillage | L'épave de l'archéologue sous-marine | La boîte de chocolats | C, B · A | 28/11/2028 |
| 102 | `reperage_coordonnees` | lire-coordonnees | Les tunnels de l'égoutier | Le fennec du désert | A, C · B | 29/11/2028 |
| 103 | `reperage_placer_point` | placer-point | La fresque du peintre de fresques | La poule et ses œufs | B, A · C | 30/11/2028 |
| 104 | `reperage_deplacement` | deplacement | Les pistes de la conductrice de dameuse | L'âne et la carotte | C, A · B | 01/12/2028 |
| 105 | `reperage_defi` | reperage-defi | La mission du secouriste en montagne | Les noisettes du mulot | B, C · A | 02/12/2028 |
| 106 | `algo_instruction` | instructions | Le robot de la programmeuse de l'hôpital | Le sandwich du blaireau | A, B · C | 03/12/2028 |
| 107 | `algo_logique` | si-alors-sinon | Les wagons de l'opératrice de montagnes russes | Le distributeur de la perruche | C, B · A | 04/12/2028 |
| 108 | `algo_deplacement` | code-deplacement | Le robot du pompier | La voiture téléguidée | B, A · C | 05/12/2028 |
| 109 | `algo_programme` | lire-programme | Les dinosaures de la technicienne en robotique | Le petit dragon | A, C · B | 06/12/2028 |
| 110 | `algo_repetition` | repeter | Les jets d'eau du créateur de fontaines | Le pic-vert | C, A · B | 07/12/2028 |
| 111 | `algo_defi` | algo-defi | La coccinelle de l'inventeur de jouets | La course des sauterelles | B, C · A | 08/12/2028 |

---

## 101 — `reperage_quadrillage` — « Se repérer sur un quadrillage »

### Paysage (≈ 1 min 30) — « L'épave de l'archéologue sous-marine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le fond de la mer ; une vieille épave couverte de cordes tendues ; Olympe, combinaison et palmes, prend des notes ; une pieuvre sort d'une amphore. | Salut ! Olympe est archéologue sous-marine : elle fouille un très vieux bateau, au fond de la mer. Avant de toucher à quoi que ce soit, elle tend des cordes : ça fait un quadrillage ! |
| 01-colonnes | L'épave vue du dessus ; colonnes « A, B, C, D, E », lignes « 1, 2, 3, 4 ». | Les colonnes montent et descendent : elles ont une lettre. Les lignes vont de gauche à droite : elles ont un nombre. Chaque carré, c'est une case. |
| 02-lire | L'ancre ; la colonne B s'allume, puis la ligne 3 ; « B3 ». | Où est l'ancre ? Je cherche sa colonne : B. Puis sa ligne : trois. L'ancre est dans la case B trois ! |
| 03-ordre | « B3 », la lettre puis le nombre ; Olympe écrit sur son ardoise. | D'abord la lettre, ensuite le nombre. Comme ça, toute l'équipe retrouve la bonne case, même dans l'eau trouble ! |
| 04-question | L'épave ; les amphores dans la case de la colonne D, ligne 2 ; « les amphores : ? ». Choix A « D3 », B « C2 », C « D2 ». | Question ! Où sont les amphores ? A : D trois. B : C deux. C : D deux. Mets pause, et choisis ! |
| 04b-reponse | La colonne D s'allume, puis la ligne 2 ; sous A : « la ligne voisine » ; sous B : « la colonne voisine » ; le choix C s'éclaire. | Réponse C ! Je suis la colonne jusqu'à sa lettre : D. Puis la ligne jusqu'à son nombre : deux. Les amphores sont en D deux ! A se trompe de ligne. Et B se trompe de colonne. |
| 05-question | L'ancre en B3 ; la cloche en « B1 », le canon en « D4 », le coffre en « E3 » ; « sur la même ligne que l'ancre : ? ». Choix A « Le canon, en D4 », B « Le coffre, en E3 », C « La cloche, en B1 ». | Question ! L'ancre est en B trois. Quel objet est sur la même ligne qu'elle ? A : le canon, en D quatre. B : le coffre, en E trois. C : la cloche, en B un. Mets pause, et choisis ! |
| 05b-reponse | La ligne 3 s'allume : l'ancre et le coffre ; sous A : « ligne 4 » ; sous C : « même colonne » ; le choix B s'éclaire. | Réponse B ! Même ligne, donc même nombre : trois. C'est le coffre ! Le canon est sur la ligne quatre. Et la cloche est dans la même colonne que l'ancre, pas sur la même ligne. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. la colonne : une lettre » ; « 2. la ligne : un nombre » ; « 3. la case : la lettre, puis le nombre ». | La colonne me donne une lettre. La ligne me donne un nombre. Et j'écris toujours la lettre, puis le nombre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La boîte de chocolats »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande boîte de chocolats ouverte ; un ouistiti, la bouche pleine, se cache derrière le couvercle ; Ti Margo croise les bras. | Salut ! Un chocolat a disparu de ma boîte ! Je crois que mon ouistiti sait quelque chose… |
| 01-question | La boîte, colonnes « A, B, C, D », lignes « 1, 2, 3 » ; une seule case vide : colonne C, ligne 1 ; « la case vide : ? ». Choix A « C1 », B « D1 », C « C2 ». | Question ! Une seule case est vide. Laquelle ? A : C un. B : D un. C : C deux. Mets pause, et choisis ! |
| 01b-reponse | La colonne C s'allume, puis la ligne 1 ; sous B : « la colonne voisine » ; sous C : « la ligne voisine » ; le choix A s'éclaire. | Réponse A ! Colonne C, ligne un : la case C un ! B s'est décalé d'une colonne. Et C, d'une ligne. Quant au ouistiti… il a du chocolat jusqu'aux oreilles ! |
| 02-commentaire | La même boîte ; un chocolat en cœur, colonne B, ligne 3 ; « le cœur : ? ». | À toi : dans quelle case est le chocolat en forme de cœur ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 102 — `reperage_coordonnees` — « Lire des coordonnées »

### Paysage (≈ 1 min 30) — « Les tunnels de l'égoutier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Sous la ville, une galerie éclairée ; Boris, casque, lampe et grandes bottes, tient un plan ; un rat lui fait signe depuis un tuyau. | Salut ! Boris est égoutier : sous la ville, il entretient des kilomètres de tunnels, pour que l'eau sale parte bien. En bas, pas de panneaux ! Alors il lit les coordonnées sur son plan. |
| 01-axes | Le plan quadrillé ; l'axe du bas de 0 à 6, l'axe de gauche de 0 à 5 ; le point 0 clignote. | Tout part de zéro, le coin en bas à gauche. Un axe va vers la droite. L'autre monte. Et les points sont sur les croisements ! |
| 02-lire | L'échelle au point (3 ; 1) ; « j'avance de 3 », « je monte de 1 » ; « (3 ; 1) ». | Où est l'échelle ? Je pars de zéro. J'avance de trois. Je monte de un. Ses coordonnées sont : trois, un. |
| 03-ordre | « (3 ; 1) » et « (1 ; 3) » : deux points différents. | L'ordre est très important ! Trois, un, et un, trois, ce n'est pas le même endroit. J'avance d'abord, je monte ensuite. |
| 04-question | Le plan ; la pompe, 4 vers la droite et 2 vers le haut ; « la pompe : ? ». Choix A « (4 ; 2) », B « (2 ; 4) », C « (5 ; 3) ». | Question ! Regarde la pompe sur le plan. Quelles sont ses coordonnées ? A : quatre, deux. B : deux, quatre. C : cinq, trois. Mets pause, et choisis ! |
| 04b-reponse | « j'avance de 4 », « je monte de 2 » ; sous B : « l'ordre inversé » ; sous C : « compté à partir de 1 » ; le choix A s'éclaire. | Réponse A ! J'avance de quatre, je monte de deux : quatre, deux ! B inverse les deux nombres. Et C commence à compter à un, au lieu de zéro. |
| 05-question | Le plan ; la vanne au point de (2 ; 5), le ventilateur à celui de (5 ; 2), la grille à celui de (2 ; 2), sans coordonnées écrites ; « en (2 ; 5) : ? ». Choix A « Le ventilateur », B « La grille », C « La vanne ». | Question ! Boris doit réparer ce qui se trouve en deux, cinq. Qu'est-ce que c'est ? A : le ventilateur. B : la grille. C : la vanne. Mets pause, et choisis ! |
| 05b-reponse | « j'avance de 2 », « je monte de 5 » : la vanne ; sous A : « (5 ; 2) » ; sous B : « (2 ; 2) » ; le choix C s'éclaire. | Réponse C ! J'avance de deux, je monte de cinq : c'est la vanne ! Le ventilateur est en cinq, deux : l'ordre est inversé. Et la grille est en deux, deux : on n'est pas monté assez haut. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je pars de 0 » ; « 2. j'avance : le premier nombre » ; « 3. je monte : le deuxième nombre ». | Je pars toujours de zéro. J'avance : c'est le premier nombre. Je monte : c'est le deuxième. J'avance d'abord, je monte ensuite ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le fennec du désert »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Des dunes au coucher du soleil ; un fennec aux oreilles immenses creuse ; Ti Margo, un foulard sur la tête, déplie une carte. | Salut ! Voici le fennec, le petit renard du désert ! Sur ma carte, je note l'entrée de son terrier. |
| 01-question | Le quadrillage ; le terrier sur l'axe de gauche, 3 vers le haut, 0 vers la droite ; « le terrier : ? ». Choix A « (3 ; 0) », B « (0 ; 3) », C « (3 ; 3) ». | Question ! Le terrier est juste sur l'axe qui monte. Quelles sont ses coordonnées ? A : trois, zéro. B : zéro, trois. C : trois, trois. Mets pause, et choisis ! |
| 01b-reponse | « j'avance de 0 », « je monte de 3 » ; sous A : « sur l'axe du bas » ; sous C : « 3 pas trop à droite » ; le choix B s'éclaire. | Réponse B ! Je n'avance pas : zéro. Je monte de trois. Le terrier est en zéro, trois ! A inverse : ce point est sur l'axe du bas. Et C avance de trois pour rien. |
| 02-commentaire | « et le point 0, le coin en bas à gauche : ses coordonnées ? ». | À toi : et le coin en bas à gauche, quelles sont ses coordonnées ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 103 — `reperage_placer_point` — « Placer un point »

### Paysage (≈ 1 min 30) — « La fresque du peintre de fresques »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand mur blanc dans une rue ; Tiago, sur une nacelle, trace une immense panthère noire ; des passants lèvent la tête. | Salut ! Tiago peint des fresques sur les murs des villes. Aujourd'hui, une panthère haute comme un immeuble ! Pour que son petit dessin devienne géant, il utilise un quadrillage. |
| 01-point | Le quadrillage sur le mur ; « le nez : (2 ; 4) » ; « j'avance de 2 », « je monte de 4 » ; le nez apparaît. | Sur son carnet, le nez est en deux, quatre. Sur le mur, il part de zéro. Il avance de deux, il monte de quatre. Voilà le nez ! |
| 02-zero | « la patte : (5 ; 0) » ; « j'avance de 5 », « je monte de 0 » ; la patte se pose sur l'axe du bas. | La patte est en cinq, zéro. Il avance de cinq, et il ne monte pas du tout : la patte se pose sur l'axe du bas. |
| 03-relier | Les points se relient ; la panthère se dessine. | Il place tous les points, un par un. Puis il les relie… et la panthère surgit du mur ! |
| 04-question | Le quadrillage ; « l'œil : (3 ; 5) » ; aucun point placé ; « comment le placer ? ». Choix A « Je monte de 3, puis j'avance de 5 », B « J'avance de 3, puis je monte de 5 », C « J'avance de 3, puis je monte de 3 ». | Question ! L'œil est en trois, cinq. Que doit faire Tiago, en partant de zéro ? A : je monte de trois, puis j'avance de cinq. B : j'avance de trois, puis je monte de cinq. C : j'avance de trois, puis je monte de trois. Mets pause, et choisis ! |
| 04b-reponse | Le trajet se trace, l'œil brille ; sous A : « il arrive en (5 ; 3) » ; sous C : « il arrive en (3 ; 3) » ; le choix B s'éclaire. | Réponse B ! Le premier nombre, j'avance : trois. Le deuxième, je monte : cinq ! A inverse les deux : il arrive en cinq, trois. Et C utilise deux fois le premier nombre. |
| 05-question | Le quadrillage ; l'oreille en « (6 ; 2) », la queue en « (1 ; 4) » ; « au-dessus de l'oreille, à la hauteur de la queue : ? ». Choix A « (6 ; 4) », B « (4 ; 6) », C « (1 ; 2) ». | Question ! Un pinceau géant est posé juste au-dessus du point six, deux, et à la même hauteur que le point un, quatre. Où est-il ? A : six, quatre. B : quatre, six. C : un, deux. Mets pause, et choisis ! |
| 05b-reponse | Une ligne monte de (6 ; 2), une autre part de (1 ; 4) ; elles se croisent en (6 ; 4) ; sous B : « l'ordre inversé » ; sous C : « les deux autres nombres » ; le choix A s'éclaire. | Réponse A ! Juste au-dessus : le premier nombre reste six. Même hauteur : le deuxième est quatre. Il est en six, quatre ! B inverse l'ordre. Et C garde les deux mauvais nombres. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. j'avance du premier nombre » ; « 2. je monte du deuxième » ; « 3. un 0 : je ne bouge pas dans ce sens ». | J'avance du premier nombre. Je monte du deuxième. Et si je lis zéro, je ne bouge pas dans ce sens-là ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La poule et ses œufs »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cour de ferme quadrillée à la craie ; une poule rousse marche fièrement ; Ti Margo la suit avec un panier. | Salut ! Ma poule cache ses œufs partout ! Alors je la suis, et je note tout sur mon plan. |
| 01-question | Le quadrillage, la poule en 0 ; « elle monte de 3, puis elle va de 4 vers la droite » ; « l'œuf : ? ». Choix A « (3 ; 4) », B « (7 ; 0) », C « (4 ; 3) ». | Question ! Elle part de zéro. Elle monte de trois, puis elle va de quatre vers la droite. Quelles sont les coordonnées de son œuf ? A : trois, quatre. B : sept, zéro. C : quatre, trois. Mets pause, et choisis ! |
| 01b-reponse | L'œuf apparaît ; « vers la droite : 4 », « vers le haut : 3 » ; sous A : « l'ordre du trajet » ; sous B : « 3 + 4 : tout vers la droite » ; le choix C s'éclaire. | Réponse C ! Le premier nombre, c'est toujours vers la droite : quatre. Ensuite, la hauteur : trois. L'œuf est en quatre, trois ! A suit l'ordre du trajet : c'est le piège. Et B additionne tout. |
| 02-commentaire | « la poule est en (5 ; 0) : est-elle sur l'axe du bas ? ». | À toi : si ma poule est en cinq, zéro, est-elle sur l'axe du bas ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 104 — `reperage_deplacement` — « Décrire un déplacement sur un quadrillage »

### Paysage (≈ 1 min 30) — « Les pistes de la conductrice de dameuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La nuit, une montagne enneigée ; Romane conduit une grosse dameuse aux phares jaunes ; un lièvre blanc détale devant elle. | Salut ! La nuit, quand les skieurs dorment, Romane conduit sa dameuse : une énorme machine qui lisse la neige des pistes. Demain matin, tout sera parfait ! Et le lièvre blanc est toujours réveillé. |
| 01-droite | Le plan ; la dameuse en (1 ; 1) ; 4 carreaux vers la droite ; « (5 ; 1) ». | Elle part de un, un. Elle roule quatre carreaux vers la droite. Le premier nombre augmente de quatre : elle arrive en cinq, un. |
| 02-haut | De (5 ; 1), « 2 vers le haut » ; « (5 ; 3) ». | Puis deux carreaux vers le haut. Cette fois, c'est le deuxième nombre qui augmente de deux : cinq, trois. |
| 03-retour | Flèches gauche et bas : « gauche : le premier nombre diminue » ; « bas : le deuxième diminue ». | Et pour le retour ? Vers la gauche, le premier nombre diminue. Vers le bas, c'est le deuxième qui diminue. |
| 04-question | La dameuse en « (2 ; 1) » ; « 3 vers la droite, puis 2 vers le haut » ; « l'arrivée : ? ». Choix A « (4 ; 4) », B « (3 ; 2) », C « (5 ; 3) ». | Question ! Elle part de deux, un. Elle fait trois carreaux vers la droite, puis deux vers le haut. Où arrive-t-elle ? A : quatre, quatre. B : trois, deux. C : cinq, trois. Mets pause, et choisis ! |
| 04b-reponse | « 2 + 3 = 5 », « 1 + 2 = 3 » ; sous A : « 2 à droite, 3 en haut : inversé » ; sous B : « le départ oublié » ; le choix C s'éclaire. | Réponse C ! Vers la droite : deux plus trois, cinq. Vers le haut : un plus deux, trois. Elle arrive en cinq, trois ! A inverse les deux déplacements. Et B oublie le point de départ. |
| 05-question | La dameuse en « (3 ; 0) » ; le code « ↑ ↑ → » ; « l'arrivée : ? ». Choix A « (4 ; 2) », B « (5 ; 1) », C « (1 ; 2) ». | Question ! Elle part de trois, zéro, et suit ce code : deux flèches vers le haut, une flèche vers la droite. Où arrive-t-elle ? A : quatre, deux. B : cinq, un. C : un, deux. Mets pause, et choisis ! |
| 05b-reponse | « 3 + 1 = 4 », « 0 + 2 = 2 » ; sous B : « 2 à droite, 1 en haut » ; sous C : « le départ oublié » ; le choix A s'éclaire. | Réponse A ! Une flèche à droite : trois plus un, quatre. Deux flèches en haut : zéro plus deux, deux. Quatre, deux ! B échange les flèches. Et C oublie le départ. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. droite ou gauche : le premier nombre change » ; « 2. haut ou bas : le deuxième change » ; « 3. je pars toujours du bon point ». | Droite ou gauche : le premier nombre change. Haut ou bas : c'est le deuxième. Et je pars toujours du point de départ, pas de zéro ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'âne et la carotte »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chemin de campagne ; Ti Margo, sur un âne gris, tend une carotte au bout d'un bâton ; l'âne recule. | Salut ! Mon âne est un peu têtu. Je lui dis d'avancer… et il recule ! |
| 01-question | Le quadrillage ; l'âne en « (6 ; 4) » ; « 3 carreaux vers la gauche » ; « l'arrivée : ? ». Choix A « (6 ; 1) », B « (3 ; 4) », C « (9 ; 4) ». | Question ! Il est en six, quatre. Il recule de trois carreaux vers la gauche. Où est-il ? A : six, un. B : trois, quatre. C : neuf, quatre. Mets pause, et choisis ! |
| 01b-reponse | « 6 − 3 = 3 » ; la hauteur « 4 » ne bouge pas ; sous A : « vers le bas » ; sous C : « vers la droite » ; le choix B s'éclaire. | Réponse B ! Vers la gauche, le premier nombre diminue : six moins trois, trois. La hauteur reste quatre. Il est en trois, quatre ! A descend. Et C part vers la droite : là où je voulais aller ! |
| 02-commentaire | « l'âne en (3 ; 4) monte de 2 : où est-il ? ». | À toi : de trois, quatre, il monte de deux carreaux. Où est-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 105 — `reperage_defi` — « Résoudre un défi de repérage »

### Paysage (≈ 1 min 30) — « La mission du secouriste en montagne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pente enneigée ; Hugo, combinaison rouge, ajuste le harnais d'un berger allemand ; un hélicoptère se pose au loin. | Salut ! Hugo est secouriste en montagne. Avec sa chienne Flèche, il cherche les gens perdus dans la neige. Chaque minute compte : il faut lire la carte, vite et bien ! |
| 01-reperes | La carte ; le refuge « (1 ; 2) », le grand sapin « (4 ; 2) » ; même hauteur. | Le refuge est en un, deux. Le grand sapin, en quatre, deux. Même deuxième nombre : ils sont à la même hauteur sur la carte. |
| 02-chemin | Du refuge au sapin : « 4 − 1 = 3 carreaux ». | Du refuge au sapin, combien de carreaux ? De un à quatre : trois carreaux, tout droit. |
| 03-indice | Un message radio : « 1 carreau au-dessus du sapin » ; « (4 ; 3) ». | La radio grésille : un gant, un carreau au-dessus du sapin. Quatre, trois ! Je pars du repère, puis je compte. |
| 04-question | Hugo en « (1 ; 1) », la skieuse en « (4 ; 3) » ; un quadrillage ; « le plus court chemin, en suivant les lignes : ? ». Choix A « 3 carreaux », B « 5 carreaux », C « 2 carreaux ». | Question ! Hugo est en un, un. Une skieuse est en quatre, trois. En suivant les lignes, combien de carreaux au minimum ? A : trois carreaux. B : cinq carreaux. C : deux carreaux. Mets pause, et choisis ! |
| 04b-reponse | « 3 vers la droite + 2 vers le haut = 5 » ; sous A : « seulement vers la droite » ; sous C : « seulement vers le haut » ; le choix B s'éclaire. | Réponse B ! Trois carreaux vers la droite, puis deux vers le haut : cinq carreaux ! A oublie de monter. Et C oublie d'avancer. Flèche court déjà ! |
| 05-question | Le rocher en « (5 ; 4) » ; « 2 carreaux à gauche, puis 1 carreau en dessous » ; « le sac : ? ». Choix A « (7 ; 3) », B « (3 ; 5) », C « (3 ; 3) ». | Question ! Un rocher est en cinq, quatre. Le sac de la skieuse est deux carreaux à gauche du rocher, puis un carreau en dessous. Où est-il ? A : sept, trois. B : trois, cinq. C : trois, trois. Mets pause, et choisis ! |
| 05b-reponse | « 5 − 2 = 3 », « 4 − 1 = 3 » ; sous A : « à droite » ; sous B : « au-dessus » ; le choix C s'éclaire. | Réponse C ! À gauche : cinq moins deux, trois. En dessous : quatre moins un, trois. Le sac est en trois, trois ! A part à droite. Et B monte, au lieu de descendre. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je pars d'un repère » ; « 2. je suis chaque indice, dans l'ordre » ; « 3. je vérifie sur la carte ». | Je pars d'un repère. Je suis chaque indice, dans l'ordre. Et je vérifie sur la carte. La skieuse est sauvée, et Flèche a droit à un gros câlin ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les noisettes du mulot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sous-bois ; un mulot aux joues gonflées ; Ti Margo, une loupe à la main, devant un quadrillage de feuilles mortes. | Salut ! Le mulot a caché trois noisettes, l'une à côté de l'autre, en ligne droite. À moi de les retrouver ! |
| 01-question | Un quadrillage, colonnes « A à E », lignes « 1 à 5 » ; noisettes trouvées en « D3 » et « D4 » ; « D5 » : vide ; « la troisième : ? ». Choix A « D2 », B « C4 », C « E3 ». | Question ! J'en trouve une en D trois, et une en D quatre. En D cinq, rien du tout ! Où est la troisième ? A : D deux. B : C quatre. C : E trois. Mets pause, et choisis ! |
| 01b-reponse | La colonne D s'allume ; « D5 vide, donc D2 » ; sous B « C4 » et sous C « E3 » : « pas en ligne » ; le choix A s'éclaire. | Réponse A ! Elles sont en ligne droite, dans la colonne D. D cinq est vide, donc je regarde de l'autre côté : D deux ! C quatre et E trois ne sont pas alignées avec les deux autres. |
| 02-commentaire | « 3 noisettes en ligne : B2, C2… et A2 est vide ». | À toi : deux noisettes en B deux et C deux, et rien en A deux. Où est la troisième ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 106 — `algo_instruction` — « Comprendre une instruction »

### Paysage (≈ 1 min 30) — « Le robot de la programmeuse de l'hôpital »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un couloir d'hôpital peint de couleurs vives ; Daphné, un ordinateur sur les genoux, règle un petit robot aux yeux ronds ; un enfant en pyjama serre une peluche koala. | Salut ! Daphné programme un robot dans un hôpital. Il apporte les repas dans les chambres, et il dit bonjour aux enfants. Mais un robot ne devine rien : il faut tout lui dire ! |
| 01-instruction | Trois blocs : « avancer de 1 case », « tourner à droite », « dire « Bonjour ! » » ; le robot fait chaque action. | Une instruction, c'est un ordre précis : une seule action. Avancer d'une case. Tourner à droite. Dire bonjour. Le robot fait exactement ça, et rien d'autre. |
| 02-ordre | Un programme de 3 blocs, lu de haut en bas par une petite flèche. | Mises les unes sous les autres, les instructions font un programme. Le robot les lit de haut en bas, dans l'ordre, sans en sauter une seule. |
| 03-flou | Un bloc « va là-bas » ; le robot affiche un point d'interrogation. | Et si on lui dit : va là-bas ? Il ne bouge pas ! Où ça, là-bas ? Une bonne instruction est toujours précise. |
| 04-question | Le robot, de dessus ; trois blocs ; « changer de direction, sans quitter sa case : ? ». Choix A « Tourner à droite », B « Avancer de 3 cases », C « Dire « Bonjour ! » ». | Question ! Quelle instruction change sa direction, sans qu'il quitte sa case ? A : tourner à droite. B : avancer de trois cases. C : dire bonjour. Mets pause, et choisis ! |
| 04b-reponse | Le robot pivote sur place ; sous B : « il quitte sa case » ; sous C : « il parle seulement » ; le choix A s'éclaire. | Réponse A ! Tourner : le robot pivote sur place, et regarde ailleurs ! Avec B, il quitte sa case. Avec C, il parle, mais il ne tourne pas. |
| 05-question | Le programme : « 1. avancer de 4 cases », « 2. tourner à gauche », « 3. dire « Voilà ton repas ! » », « 4. poser le plateau » ; « la 3e instruction : ? ». Choix A « Tourner à gauche », B « Dire « Voilà ton repas ! » », C « Poser le plateau ». | Question ! Avancer de quatre cases. Tourner à gauche. Dire : voilà ton repas ! Poser le plateau. Quelle est la troisième instruction ? A : tourner à gauche. B : dire « voilà ton repas ». C : poser le plateau. Mets pause, et choisis ! |
| 05b-reponse | La flèche descend : « 1, 2, 3 » ; sous A : « la 2e » ; sous C : « la 4e » ; le choix B s'éclaire. | Réponse B ! Je compte de haut en bas : un, deux, trois. Il dit : voilà ton repas ! A donne la deuxième instruction. Et C, la quatrième, la dernière. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. une instruction : une action précise » ; « 2. un programme : des instructions dans l'ordre » ; « 3. je lis de haut en bas ». | Une instruction, c'est une action précise. Un programme, ce sont des instructions, dans l'ordre. Et je les lis de haut en bas, sans en sauter ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le sandwich du blaireau »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pique-nique en forêt ; un blaireau, une serviette autour du cou, attend devant une planche ; Ti Margo porte une toque. | Salut ! Mon ami le blaireau prépare un sandwich, en suivant mon programme. Mais je crois que j'ai fait une bêtise… |
| 01-question | Le programme : « 1. couper le pain », « 2. fermer le sandwich », « 3. mettre le fromage », « 4. manger » ; « quelle étape est mal placée ? ». Choix A « Couper le pain », B « Manger », C « Fermer le sandwich ». | Question ! Un, couper le pain. Deux, fermer le sandwich. Trois, mettre le fromage. Quatre, manger. Quelle étape est mal placée ? A : couper le pain. B : manger. C : fermer le sandwich. Mets pause, et choisis ! |
| 01b-reponse | Les blocs 2 et 3 s'échangent ; sous A : « bien en premier » ; sous B : « bien en dernier » ; le choix C s'éclaire. | Réponse C ! Il ferme le sandwich avant de mettre le fromage : le fromage reste dehors ! Couper le pain va bien au début. Et manger, à la fin. J'échange le deux et le trois, et c'est délicieux ! |
| 02-commentaire | « écris un programme en 3 instructions pour te laver les dents ». | À toi : écris un programme de trois instructions, pour se laver les dents. Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 107 — `algo_logique` — « Raisonner avec une condition ou un motif »

### Paysage (≈ 1 min 30) — « Les wagons de l'opératrice de montagnes russes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc d'attractions ; des wagons en forme de dragon filent dans un looping ; Joséphine, devant ses boutons, vérifie les barrières. | Salut ! Joséphine fait marcher les montagnes russes. Pour la sécurité, il faut être assez grand pour monter. Et sa barrière automatique suit une règle bien précise. |
| 01-si | Un bloc : « si la taille est de 120 cm ou plus, alors ouvrir la barrière, sinon dire « Reviens bientôt ! » ». | Si la taille est de cent vingt centimètres ou plus, alors la barrière s'ouvre. Sinon, elle dit : reviens bientôt ! |
| 02-vrai | Une enfant sous la toise : « 135 cm » ; « 120 ou plus ? vrai » ; la barrière s'ouvre. | Cent trente-cinq centimètres. Est-ce cent vingt ou plus ? Vrai ! Je fais ce qui est après « alors » : la barrière s'ouvre. |
| 03-faux | Un enfant : « 110 cm » ; « 120 ou plus ? faux » ; la barrière dit « Reviens bientôt ! ». | Cent dix centimètres. Cent vingt ou plus ? Faux ! Je fais ce qui est après « sinon » : reviens bientôt ! |
| 04-question | La toise : « 120 cm » tout juste ; le bloc ; « que fait la barrière ? ». Choix A « Elle dit « Reviens bientôt ! » », B « Elle ne fait rien », C « Elle s'ouvre ». | Question ! Salomon mesure cent vingt centimètres, tout juste. Que fait la barrière ? A : elle dit « reviens bientôt ». B : elle ne fait rien. C : elle s'ouvre. Mets pause, et choisis ! |
| 04b-reponse | « 120 ou plus : vrai » ; sous A : « seulement en dessous de 120 » ; sous B : « il y a toujours une action » ; le choix C s'éclaire. | Réponse C ! Cent vingt ou plus : cent vingt compte aussi ! C'est vrai, elle s'ouvre. A, c'est seulement en dessous de cent vingt. Et B est impossible : avec un « sinon », il se passe toujours quelque chose. |
| 05-question | Les wagons : rouge, rouge, bleu, rouge, rouge, bleu, rouge, « ? » ; « le suivant : ? ». Choix A « Bleu », B « Rouge », C « Vert ». | Question ! Les wagons suivent un motif : rouge, rouge, bleu. Rouge, rouge, bleu. Rouge… De quelle couleur est le suivant ? A : bleu. B : rouge. C : vert. Mets pause, et choisis ! |
| 05b-reponse | Le motif « rouge, rouge, bleu » s'encadre deux fois ; le troisième commence ; sous A : « après deux rouges » ; sous C : « pas dans le motif » ; le choix B s'éclaire. | Réponse B ! Le motif, c'est rouge, rouge, bleu. On vient de poser un rouge : il en faut un deuxième ! A va trop vite : le bleu vient après deux rouges. Et le vert n'est pas dans le motif. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. si la condition est vraie : alors » ; « 2. si elle est fausse : sinon » ; « 3. un motif : je cherche ce qui se répète ». | Si la condition est vraie, je fais ce qui suit « alors ». Si elle est fausse, je fais ce qui suit « sinon ». Et dans un motif, je cherche ce qui se répète ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le distributeur de la perruche »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande volière ; une perruche verte tape du bec sur une machine à graines ; Ti Margo, un tournevis à la main. | Salut ! J'ai programmé un distributeur de graines pour ma perruche. Mais elle voudrait manger toute la journée ! |
| 01-question | Le bloc : « si la mangeoire est vide, alors verser des graines, sinon ne rien faire » ; la mangeoire est à moitié pleine ; « que fait la machine ? ». Choix A « Rien », B « Elle verse des graines », C « Elle vide la mangeoire ». | Question ! Si la mangeoire est vide, alors verser des graines. Sinon, ne rien faire. La mangeoire est à moitié pleine. Que fait la machine ? A : rien. B : elle verse des graines. C : elle vide la mangeoire. Mets pause, et choisis ! |
| 01b-reponse | « vide ? faux » ; le bloc « sinon : ne rien faire » s'allume ; sous B : « seulement si elle est vide » ; sous C : « pas dans le programme » ; le choix A s'éclaire. | Réponse A ! À moitié pleine, ce n'est pas vide : la condition est fausse. La machine ne fait rien ! B, c'est seulement quand elle est vide. Et C n'est même pas dans le programme. Désolée, ma belle ! |
| 02-commentaire | « si le nombre est plus grand que 10, dire « Bravo ! », sinon dire « Encore ! » ; le nombre est 7 ». | À toi : si le nombre est plus grand que dix, dire bravo. Sinon, dire encore. Le nombre est sept. Que dit la machine ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 108 — `algo_deplacement` — « Programmer un déplacement »

### Paysage (≈ 1 min 30) — « Le robot du pompier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un hangar d'entraînement plein de fumée ; Mehdi, casque brillant, pilote un robot à chenilles avec une lance à eau ; un dalmatien suit la scène. | Salut ! Mehdi est pompier. Quand un feu est trop dangereux, il envoie son robot ! Il écrit le chemin, case par case, et le robot fonce. |
| 01-fleches | Un quadrillage ; le robot ; « ↑ → ↓ ← » ; une flèche = une case. | Son code, ce sont des flèches. Une flèche, une case. En haut, à droite, en bas, à gauche. |
| 02-coder | Du robot à la porte : 3 cases à droite, 1 en haut ; « → → → ↑ ». | Pour aller à la porte : trois cases à droite, une case en haut. J'écris : trois flèches à droite, une flèche en haut. Je ne compte pas la case de départ ! |
| 03-tester | Le doigt suit le code, case après case ; un mur ; on corrige. | Puis je teste avec mon doigt, flèche après flèche. Un mur sur le chemin ? Je corrige avant d'envoyer le robot ! |
| 04-question | Le robot, en bas à gauche ; le feu, 2 cases plus à droite et 3 cases plus haut ; « le bon code : ? ». Choix A « → → → ↑ ↑ », B « → → ↑ ↑ ↑ », C « ← ← ↑ ↑ ↑ ». | Question ! Le feu est deux cases à droite, et trois cases plus haut. Quel est le bon code ? A : trois à droite, deux en haut. B : deux à droite, trois en haut. C : deux à gauche, trois en haut. Mets pause, et choisis ! |
| 04b-reponse | Le robot avance : « 2 », puis « 3 » ; l'eau jaillit ; sous A : « 3 et 2 échangés » ; sous C : « du mauvais côté » ; le choix B s'éclaire. | Réponse B ! Deux flèches à droite, trois flèches en haut : le robot arrive pile devant le feu ! A échange les deux nombres. Et C part du mauvais côté. |
| 05-question | Un couloir de cases ; « avancer de 5 cases, puis reculer de 2 cases » ; « à combien de cases du départ ? ». Choix A « 3 », B « 7 », C « 5 ». | Question ! Le robot avance de cinq cases, puis il recule de deux cases. À combien de cases du départ est-il ? A : trois. B : sept. C : cinq. Mets pause, et choisis ! |
| 05b-reponse | « 5 − 2 = 3 » ; sous B : « 5 + 2 = 7 : le chemin parcouru » ; sous C : « le recul oublié » ; le choix A s'éclaire. | Réponse A ! Il avance, puis il revient sur ses pas : cinq moins deux, trois cases ! B compte tout le chemin parcouru : cinq plus deux, sept. Et C oublie qu'il a reculé. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. une flèche : une case » ; « 2. je ne compte pas la case de départ » ; « 3. je teste avec mon doigt ». | Une flèche, une case. Je ne compte pas la case de départ. Et je teste toujours mon code avec le doigt ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La voiture téléguidée »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon ; une petite voiture téléguidée fonce ; un caniche la poursuit en aboyant ; Ti Margo tient la télécommande. | Salut ! Ma voiture téléguidée regarde vers la fenêtre. Attention, demi-tour ! Le caniche arrive ! |
| 01-question | La voiture face à la fenêtre ; « demi-tour », puis « demi-tour » ; « elle regarde : ? ». Choix A « Vers la porte, à l'opposé », B « Vers le canapé, sur le côté », C « Vers la fenêtre, comme au départ ». | Question ! Je lui fais faire un demi-tour, puis encore un demi-tour. Vers quoi regarde-t-elle ? A : vers la porte, à l'opposé. B : vers le canapé, sur le côté. C : vers la fenêtre, comme au départ. Mets pause, et choisis ! |
| 01b-reponse | Un demi-tour : la porte ; deux demi-tours : la fenêtre ; sous A : « un seul demi-tour » ; sous B : « un quart de tour » ; le choix C s'éclaire. | Réponse C ! Deux demi-tours, ça fait un tour complet : elle regarde encore vers la fenêtre ! A n'en fait qu'un seul. Et B, c'est un quart de tour. |
| 02-commentaire | « 4 quarts de tour à droite : vers quoi regarde-t-elle ? ». | À toi : et si elle fait quatre quarts de tour, vers quoi regarde-t-elle ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 109 — `algo_programme` — « Lire un programme par blocs »

### Paysage (≈ 1 min 30) — « Les dinosaures de la technicienne en robotique »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc, une fausse jungle ; un grand tricératops mécanique cligne des yeux ; Louna, tournevis et tablette, est assise sur sa patte. | Salut ! Louna s'occupe de dinosaures… mécaniques ! Ils bougent, ils rugissent, et ils font peur aux visiteurs. À l'intérieur, un programme fait de blocs emboîtés. |
| 01-declencheur | Le premier bloc : « quand le drapeau vert est cliqué » ; un doigt appuie ; tout démarre. | Tout en haut, un bloc spécial : quand le drapeau vert est cliqué. C'est lui qui lance le programme. Sans lui, le dinosaure dort ! |
| 02-ordre | Sous le drapeau : « lever la tête », « fermer les yeux », « avancer de 10 pas » ; chaque bloc s'allume. | Ensuite, les blocs s'exécutent de haut en bas, un par un. Il lève la tête. Il ferme les yeux. Il avance de dix pas… Aïe, il aurait dû les garder ouverts ! |
| 03-corriger | Le bloc « fermer les yeux » est remplacé par « ouvrir les yeux ». | Pour corriger, Louna relit chaque bloc. Elle en change un seul, elle relance, et elle regarde. Voilà, il voit où il marche ! |
| 04-question | Trois blocs séparés ; « lequel lance le programme ? ». Choix A « Quand le drapeau vert est cliqué », B « Avancer de 10 pas », C « Jouer le son « Grrr ! » ». | Question ! Quel bloc lance le programme ? A : quand le drapeau vert est cliqué. B : avancer de dix pas. C : jouer le son « grrr ». Mets pause, et choisis ! |
| 04b-reponse | Le drapeau s'allume, le tricératops se réveille ; sous B et sous C : « une action, pas un départ » ; le choix A s'éclaire. | Réponse A ! Le drapeau vert : on clique, et tout démarre ! Avancer et jouer un son, ce sont des actions. Elles attendent que le programme soit lancé. |
| 05-question | Le programme : « drapeau vert », « lever la tête », « jouer le son « Grrr ! » », « dire « J'ai faim ! » » ; « juste après le son : ? ». Choix A « Il lève la tête », B « Il ne fait plus rien », C « Il dit « J'ai faim ! » ». | Question ! Drapeau vert. Lever la tête. Jouer le son. Dire : j'ai faim ! Que fait le dinosaure juste après le son ? A : il lève la tête. B : il ne fait plus rien. C : il dit « j'ai faim ». Mets pause, et choisis ! |
| 05b-reponse | La flèche passe au bloc du dessous ; sous A : « le bloc d'avant » ; sous B : « il reste un bloc » ; le choix C s'éclaire. | Réponse C ! Je regarde le bloc juste en dessous du son : il dit « j'ai faim » ! Lever la tête, c'était avant. Et le programme n'est pas fini : il reste encore un bloc. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le drapeau vert lance le programme » ; « 2. les blocs, de haut en bas » ; « 3. pour corriger : un bloc à la fois ». | Le drapeau vert lance le programme. Les blocs s'exécutent de haut en bas. Et pour corriger une erreur, je change un seul bloc à la fois ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le petit dragon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un écran d'ordinateur ; un petit dragon vert en dessin attend sur une scène ; Ti Margo, le doigt au-dessus de la souris. | Salut ! J'ai créé un petit dragon sur l'ordinateur. Je clique sur le drapeau vert… Que va-t-il faire ? |
| 01-question | Le programme : « drapeau vert », « devenir rouge », « avancer de 10 pas », « cracher du feu » ; « en premier : ? ». Choix A « Il avance de 10 pas », B « Il devient rouge », C « Il crache du feu ». | Question ! Drapeau vert. Devenir rouge. Avancer de dix pas. Cracher du feu. Que fait-il en premier ? A : il avance de dix pas. B : il devient rouge. C : il crache du feu. Mets pause, et choisis ! |
| 01b-reponse | Le bloc sous le drapeau s'allume ; sous A : « en deuxième » ; sous C : « en dernier » ; le choix B s'éclaire. | Réponse B ! Le premier bloc sous le drapeau : il devient rouge ! Il avance seulement en deuxième. Et il crache du feu en dernier. Attention à mes moustaches… ah non, je n'en ai pas ! |
| 02-commentaire | « quel bloc ajouter pour qu'il dise « Bonjour ! » à la fin ? où ? ». | À toi : je veux qu'il dise bonjour à la fin. Où dois-je mettre le bloc ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 110 — `algo_repetition` — « Utiliser une répétition »

### Paysage (≈ 1 min 30) — « Les jets d'eau du créateur de fontaines »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une place, la nuit ; des jets d'eau dansent en couleurs ; Célestin, devant sa console, bat la mesure ; des canetons barbotent dans le bassin. | Salut ! Célestin crée des fontaines : il fait danser l'eau, en musique et en lumière ! Son secret ? Un petit bloc très malin : répéter. |
| 01-long | Le programme « jet, jet, jet, jet, jet, jet » très long ; il se replie en « répéter 6 fois : jet ». | Il veut six jets. Il pourrait écrire six fois la même chose… ou une seule fois, dans une boucle : répéter six fois. C'est bien plus court ! |
| 02-boucle | « répéter 3 fois : jet haut, jet bas » ; la boucle tourne 3 fois ; un compteur « 1, 2, 3 ». | Répéter trois fois : jet haut, jet bas. À chaque tour, je fais tout ce qui est dans la boucle. Haut, bas. Haut, bas. Haut, bas ! |
| 03-dehors | Un bloc sous la boucle : « lumière rouge », exécuté une seule fois. | Et ce qui est en dessous de la boucle ? Je le fais une seule fois, à la fin. Ici, la lumière devient rouge. |
| 04-question | « répéter 4 fois : jet haut, jet bas » ; « combien de jets en tout ? ». Choix A « 6 », B « 4 », C « 8 ». | Question ! Répéter quatre fois : un jet haut, un jet bas. Combien de jets en tout ? A : six. B : quatre. C : huit. Mets pause, et choisis ! |
| 04b-reponse | La boucle tourne ; « 4 × 2 = 8 » ; sous A : « 4 + 2 » ; sous B : « un seul jet par tour » ; le choix C s'éclaire. | Réponse C ! Deux jets à chaque tour, quatre tours : quatre fois deux, huit jets ! A additionne quatre et deux. Et B ne compte qu'un seul jet par tour. |
| 05-question | « répéter 3 fois : 2 jets bleus », puis en dessous « 1 jet doré » ; « combien de jets en tout ? ». Choix A « 7 », B « 9 », C « 6 ». | Question ! Répéter trois fois : deux jets bleus. Puis, sous la boucle, un jet doré. Combien de jets en tout ? A : sept. B : neuf. C : six. Mets pause, et choisis ! |
| 05b-reponse | « 3 × 2 = 6 », « 6 + 1 = 7 » ; sous B : « 3 × 3 : le doré répété aussi » ; sous C : « le jet doré oublié » ; le choix A s'éclaire. | Réponse A ! Trois fois deux, six jets bleus. Plus un jet doré, sept ! B répète aussi le jet doré, mais il est en dehors de la boucle. Et C l'oublie. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. répéter : refaire toute la boucle » ; « 2. je multiplie : tours × actions » ; « 3. en dessous : une seule fois ». | Répéter, c'est refaire tout ce qui est dans la boucle. Pour compter, je multiplie. Et ce qui est en dessous de la boucle, je ne le fais qu'une seule fois ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le pic-vert »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand chêne ; un pic-vert à tête rouge tape sur le tronc ; Ti Margo, juste en dessous, se bouche les oreilles. | Salut ! Le pic-vert tape sur mon arbre depuis ce matin. On dirait qu'il suit un programme ! |
| 01-question | « répéter 3 fois : taper 4 coups, faire une pause » ; « combien de coups ? ». Choix A « 7 », B « 12 », C « 4 ». | Question ! Répéter trois fois : taper quatre coups, faire une pause. Combien de coups en tout ? A : sept. B : douze. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | « 3 × 4 = 12 » ; toc toc toc toc, trois fois ; sous A : « 3 + 4 » ; sous C : « un seul tour » ; le choix B s'éclaire. | Réponse B ! Quatre coups à chaque tour, trois tours : douze coups ! A additionne trois et quatre. Et C ne fait qu'un seul tour. Oh, il recommence ! |
| 02-commentaire | « répéter 5 fois : taper 2 coups ». | À toi : répéter cinq fois, taper deux coups. Combien de coups ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 111 — `algo_defi` — « Résoudre un défi de programmation »

### Paysage (≈ 1 min 30) — « La coccinelle de l'inventeur de jouets »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de ressorts ; Edgar pose une coccinelle à roulettes sur un quadrillage ; des boutons fléchés brillent sur son dos ; une vraie coccinelle l'inspecte. | Salut ! Edgar invente des jouets. Sa dernière création : une coccinelle que l'on programme avec des boutons ! Mais avant de la vendre, il teste tous les programmes… même les plus bizarres. |
| 01-tableau | « répéter 2 fois : avancer de 2 cases, tourner à droite » ; un tableau note la position après chaque tour. | Son astuce, quand un programme est long : il note ce qui se passe à chaque tour, dans un tableau. Tour un, tour deux. Impossible de se perdre ! |
| 02-tour | « 1 quart de tour à droite » ; « 4 quarts de tour = 1 tour complet ». | Tourner à droite, c'est un quart de tour. Un, deux, trois, quatre quarts de tour, et la coccinelle regarde comme au départ. |
| 03-coincee | « avancer de 1, reculer de 1 », « répéter 5 fois » ; la coccinelle fait du surplace. | Et ça ? Avancer d'une case, reculer d'une case, répéter cinq fois… Elle fait du surplace ! Lire avant de lancer, ça évite les surprises. |
| 04-question | « répéter 2 fois : avancer de 3 cases, reculer de 1 case » ; « à combien de cases du départ ? ». Choix A « 5 », B « 4 », C « 8 ». | Question ! Répéter deux fois : avancer de trois cases, reculer d'une case. À combien de cases du départ finit-elle ? A : cinq. B : quatre. C : huit. Mets pause, et choisis ! |
| 04b-reponse | « un tour : 3 − 1 = 2 » ; « 2 × 2 = 4 » ; sous A : « 6 − 1 = 5 : un seul recul » ; sous C : « 4 + 4 : toutes les cases parcourues » ; le choix B s'éclaire. | Réponse B ! À chaque tour, elle avance de trois et recule d'une : deux cases. Deux tours : quatre cases ! A ne recule qu'une seule fois : six moins un, cinq. Et C compte tout le chemin parcouru. |
| 05-question | « répéter 3 fois : avancer de 4 cases, tourner à droite » ; un carré à moitié rêvé, en pointillés ; « revient-elle au départ ? ». Choix A « Oui, elle revient au départ », B « Non, il faut répéter 2 fois », C « Non, il faut répéter 4 fois ». | Question ! Edgar veut un carré. Il écrit : répéter trois fois, avancer de quatre cases, tourner à droite. Revient-elle au départ ? A : oui, elle revient au départ. B : non, il faut répéter deux fois. C : non, il faut répéter quatre fois. Mets pause, et choisis ! |
| 05b-reponse | Trois côtés tracés, il en manque un ; « un carré : 4 côtés » ; sous A : « 3 côtés : pas fermé » ; sous B : « 2 côtés seulement » ; le choix C s'éclaire. | Réponse C ! Trois répétitions, trois côtés : le carré n'est pas fermé ! Il en faut quatre, une pour chaque côté. Avec A, il manque un côté. Et avec B, il en manque deux. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je suis le programme, tour par tour » ; « 2. je note où j'en suis » ; « 3. un carré : 4 fois avancer et tourner ». | Je suis le programme, tour par tour. Je note où j'en suis. Et pour tracer un carré, je répète quatre fois : avancer, tourner ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La course des sauterelles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré ; deux sauterelles sur une ligne de départ, un dossard chacune ; Ti Margo lève un petit drapeau. | Salut ! Grande course de sauterelles ! Chacune suit son programme. Laquelle ira le plus loin ? |
| 01-question | « Verte : répéter 3 fois, avancer de 5 cases » ; « Jaune : répéter 2 fois, avancer de 6 cases ; puis avancer de 2 cases » ; « la plus loin : ? ». Choix A « La verte », B « La jaune », C « Elles arrivent ensemble ». | Question ! La verte : répéter trois fois, avancer de cinq cases. La jaune : répéter deux fois, avancer de six cases, puis avancer de deux cases. Laquelle va le plus loin ? A : la verte. B : la jaune. C : elles arrivent ensemble. Mets pause, et choisis ! |
| 01b-reponse | « 3 × 5 = 15 » ; « 2 × 6 = 12 », « 12 + 2 = 14 » ; sous B et sous C : « 15 > 14 » ; le choix A s'éclaire. | Réponse A ! La verte : trois fois cinq, quinze cases. La jaune : deux fois six, douze, plus deux, quatorze. La verte gagne, d'une seule case ! La jaune fait de plus grands sauts, mais moins souvent. |
| 02-commentaire | « Rouge : répéter 4 fois, avancer de 4 cases ». | À toi : une rouge répète quatre fois, avancer de quatre cases. Bat-elle la verte ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
