# Ti Margo : fin du CE1, lot 6, figures planes et angles (10 micros), paysage + short, 05/12/2026

Suite de la fin du CE1 (`REPRISE-ti-margo-ce1-fin.md`). Le lot 6 couvre les 7 micros `ce1_figure_*` et les 3 micros `ce1_angle_*`
(toutes de la notion `figures_planes`). Aucune n'a de vidéo, et aucune vidéo du manifeste ne les couvre en `aussi`
(vérifié le 05/12 sur `manim/manifeste-youtube.json` : 0 occurrence de `ce1_figure_` ou `ce1_angle_`).
Modèles suivis : les lots 1 à 5 (`SCRIPTS-ti-margo-ce1-nombres.md`, `-fractions.md`, `-longueurs-masses.md`, `-durees-ordinaux.md`,
`-reperage-droites.md`), validés ; les indices et le périmètre du coach (`lib/tutor-v4/questionBank/ce1/maths/figures-planes.bank.ts`).
Les épisodes du CP sur le même thème (`SCRIPTS-ti-margo-cp-fin.md`, CP 13, 14, 18, 19) ne sont pas repris : ici, on va plus loin
(cercle et compas, triangle rectangle, équerre, angles aigus et obtus, code, propriétés du carré et du rectangle).


## Choix de la mère (06/12), à présenter à Frédéric
Frédéric a dit « on continue » (via le chef d'orchestre). Les 4 points ouverts sont tranchés au plus simple pour un CE1 :
1. Vocabulaire : pas de « rayon » ni « diamètre », pas de [AB] à l'écran : GARDÉ tel quel (CE1 : « même distance du centre »,
   « l'écartement du compas » ; un segment se dit « le segment AB » à l'oral, s'écrit « AB » sans crochets si besoin ; au 09 : « de O jusqu'à B »).
2. Épisode 10, Q2 : le piège « la grande dalle est un rectangle, pas un carré » est SUPPRIMÉ. Nouvelle question, directe, même lettre (A) :
   « Devinette : j'ai quatre côtés égaux et quatre angles droits. Quelle dalle suis-je ? » (A un carré, B un rectangle, C un triangle rectangle).
   La phrase « un carré est un rectangle spécial » est retirée de la paysage (02 et 06-appris) : on garde « carré : 4 côtés égaux, 4 angles droits ;
   rectangle : 2 longs, 2 courts ». Le comptage des figures cachées reste en 03 (5 carrés) et dans le commentaire du short.
3. Épisode 07 : les tapis en mètres (3 m, 2 m, 5 m) : GARDÉ (un tapis se mesure en mètres ; nombres petits).
4. Short 01 (biscuit carré posé sur la pointe), proche du CP 13 : GARDÉ (révision utile ; la paysage traite un rectangle penché).
Vérificateur relancé après ces choix : 30 questions, 10 A / 10 B / 10 C, 0 erreur.

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL :
  vitrailliste, fabricant de voiles, fabricante de cerfs-volants, ébéniste, élagueuse, parqueteur, tisserande, mosaïste,
  tonnelier, marbrière. 5 femmes, 5 hommes. Aucun métier déjà pris aux lots 1 à 5. Aucun lieu nommé.
  Une seule touche réunionnaise, discrète : le grand manguier de l'élagueuse (05).
- Périmètre du CE1 (BO 2024, repris du coach) : reconnaître, nommer et décrire le cercle, le carré, le rectangle, le triangle
  et le triangle rectangle ; le lexique côté, sommet, angle, cercle, centre, angle droit, angle aigu, angle obtus ;
  l'équerre pour vérifier un angle droit ; le code de l'angle droit (le petit carré) ; les angles et les côtés égaux du carré
  et du rectangle ; reproduire sur quadrillage en comptant les carreaux ; le compas pour tracer un cercle.
  Pas de mot « rayon » ni « diamètre » (le coach n'en parle pas : il dit « la même distance du centre », « l'écartement du compas »).
  Pas de crochets [AB] à l'écran (comme au lot 5) : on dit « de O jusqu'à B ». Pas de « losange » ni d'« hexagone » à nommer.
- Chaque question a un dessin calme et grand : les figures en couleurs franches, l'équerre posée dans le coin, le compas
  (pointe, mine), le quadrillage avec ses carreaux, le petit carré du code bien visible.
- Les pièges suivent les indices du coach : une figure penchée garde son nom (ce sont les côtés et les angles qui la font) ;
  un triangle rectangle a UN SEUL angle droit ; un sommet est un point, pas un trait ; on fait le tour de la figure en comptant ;
  le coin de l'équerre sur le sommet ; plus fermé que l'équerre : aigu, plus ouvert : obtus ; le code AFFIRME (plus rien à vérifier),
  un code par angle droit ; les côtés d'en face d'un rectangle sont égaux ; la pointe du compas au centre, l'écartement ne change pas ;
  on compte les petites figures, puis les grandes (pas de « un carré est un rectangle spécial » : choix de la mère du 06/12).
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 30 questions, 10 A, 10 B, 10 C ;
  dans une paysage, jamais deux fois la même lettre ; les choix chiffrés ne sont jamais rangés dans l'ordre (ni croissant ni décroissant) ;
  jamais deux choix de même texte.
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.

Répartition vérifiée par script (`verifier-lot6.mjs`, scratchpad du 05/12) : 30 questions, 10 A / 10 B / 10 C ; aucune lettre répétée dans une paysage ;
aucun doublon de choix ; aucun trio chiffré rangé dans l'ordre.

État : SOUMIS à Frédéric le 05/12/2026 ; « on continue » le 06/12 (via le chef) ; les 4 points ouverts tranchés par la mère (section ci-dessus).

Séries prévues : `margo-fa-ce1` (shorts) et `margo-fa-ce1-paysage` (libres : aucun fichier `prototypes/ti-margo/films/*fa-ce1*`,
0 occurrence de `margo-fa-ce1` dans le manifeste). YouTube : une paire par jour, du 09/04/2028 au 18/04/2028
(proposé, en attente du oui de Frédéric ; réservé dans `dates-youtube-reservees.md` le 05/12, juste après le 6e lot 4 : 31/03 → 08/04/2028).
Dossiers R2 prévus : `ce1/maths/ti-margo/<num>-ce1-<ep>/` (10 noms vérifiés libres dans `manim/sorties/ce1/maths/ti-margo/` et
`lib/videos/videos-r2.json` ; `10-ce1-defi` est pris par un lot précédent, d'où `10-ce1-figure-defi`).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 01 | `ce1_figure_reconnaitre` | figures | Les vitraux d'Anna | Les biscuits du goûter | C, B · A | 09/04/2028 |
| 02 | `ce1_figure_triangle_rectangle` | triangle-rectangle | Les voiles de Gaspard | Le sandwich coupé | C, A · C | 10/04/2028 |
| 03 | `ce1_figure_decrire` | decrire | Les cerfs-volants de Noémie | Ma maison dessinée | A, B · B | 11/04/2028 |
| 04 | `ce1_angle_droit` | angle-droit | Les tiroirs de l'ébéniste | La porte de ma cabane | B, A · C | 12/04/2028 |
| 05 | `ce1_angle_aigu_obtus` | aigu-obtus | Les branches de l'élagueuse | La gueule du crocodile | B, C · A | 13/04/2028 |
| 06 | `ce1_angle_droit_code` | code | Le plan du parqueteur | Le carré de ma sœur | A, C · B | 14/04/2028 |
| 07 | `ce1_figure_proprietes` | proprietes | Les tapis de la tisserande | La nappe de la fête | B, A · A | 15/04/2028 |
| 08 | `ce1_figure_construire` | construire | La mosaïque de Samuel | La copie du drapeau | C, B · C | 16/04/2028 |
| 09 | `ce1_figure_compas` | compas | Les tonneaux du tonnelier | La lune en papier | A, C · B | 17/04/2028 |
| 10 | `ce1_figure_defi` | figure-defi | Les dalles de la marbrière | La devinette de Ti Margo | B, A · C | 18/04/2028 |

---

# CE1 : les figures planes et les angles

## 01 — `ce1_figure_reconnaitre` — « Cercle, carré, rectangle, triangle »

### Paysage (≈ 1 min 30) — « Les vitraux d'Anna »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier lumineux, des plaques de verre de toutes les couleurs ; Anna, la vitrailliste, lunettes de protection, assemble un vitrail sur sa table ; le soleil passe à travers. | Salut ! Anna est vitrailliste : elle assemble des morceaux de verre de couleur pour faire des vitraux. Chaque morceau a une forme. |
| 01-quatre | Quatre morceaux de verre en grand, chacun avec son nom : un cercle rouge « cercle », un carré bleu « carré », un rectangle vert « rectangle », un triangle jaune « triangle ». | Voici quatre figures. Le cercle, tout rond. Le carré. Le rectangle. Et le triangle. |
| 02-cotes | Les côtés de chaque morceau s'éclairent un à un ; « triangle : 3 côtés » ; « carré, rectangle : 4 côtés » ; « cercle : aucun côté droit ». | Pour les reconnaître, je compte les côtés. Le triangle a trois côtés. Le carré et le rectangle en ont quatre. Le cercle n'a aucun côté droit. |
| 03-carre-rectangle | Le carré et le rectangle côte à côte ; sur le carré, « 4 côtés pareils » ; sur le rectangle, « 2 longs, 2 courts ». | Le carré a quatre côtés pareils. Le rectangle a deux côtés longs et deux côtés courts. |
| 04-question | Anna tient un morceau de verre tout penché (un rectangle). Choix A « un carré », B « un triangle », C « un rectangle ». | Question ! Anna tient un morceau de verre tout penché. Quelle figure est-ce ? A : un carré. B : un triangle. C : un rectangle. Mets pause, et choisis ! |
| 04b-reponse | Les côtés du morceau s'éclairent : « 1, 2, 3, 4 » ; les deux longs, puis les deux courts ; le choix C s'éclaire. | Réponse C ! Je compte : un, deux, trois, quatre côtés. Deux longs, deux courts : c'est un rectangle. Penché, il garde son nom ! |
| 05-question | Le vitrail fini, en grand : quatre triangles (dont un la pointe en bas), deux carrés, un cercle. Choix A « 2 », B « 4 », C « 3 ». | Question ! Combien de triangles vois-tu dans le vitrail ? A : deux. B : quatre. C : trois. Mets pause, et choisis ! |
| 05b-reponse | Les triangles s'éclairent un à un : « 1, 2, 3, 4 » ; le triangle la pointe en bas clignote ; le choix B s'éclaire. | Réponse B ! Un, deux, trois, quatre triangles. Même la pointe en bas, un triangle reste un triangle. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 3 côtés : un triangle » ; « 4 côtés : un carré ou un rectangle » ; « tout rond : un cercle » ; « penchée, une figure garde son nom ». | Trois côtés : un triangle. Quatre côtés : un carré ou un rectangle. Tout rond : un cercle. Et une figure penchée garde son nom. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les biscuits du goûter »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cuisine ; une boîte de biscuits de toutes les formes ; la petite sœur de Ti Margo tend la main : « le carré ! ». | Salut ! C'est l'heure du goûter. Ma petite sœur veut le biscuit carré. |
| 01-question | Trois biscuits en grand : A (un carré posé sur la pointe), B (un rectangle), C (un triangle). | Question ! Lequel est le biscuit carré ? A, B, ou C ? Mets pause, et choisis ! |
| 01b-reponse | Le biscuit A tourne doucement et se pose à plat ; ses quatre côtés pareils s'éclairent. | Réponse A ! Il est posé sur la pointe, mais ses quatre côtés sont pareils : c'est un carré. Miam ! |
| 02-commentaire | Une cuisine en ombres : une horloge, une assiette, un tapis ; « ? ». | À toi : cite un objet rond, chez toi. Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 02 — `ce1_figure_triangle_rectangle` — « Le triangle rectangle »

### Paysage (≈ 1 min 30) — « Les voiles de Gaspard »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand atelier au bord de l'eau ; des toiles blanches étalées par terre ; Gaspard, une grosse aiguille et un dé en cuir, coud une voile ; un petit bateau attend dehors. | Salut ! Gaspard fabrique des voiles de bateau. Il les coud à la main. Beaucoup de ses voiles sont des triangles. |
| 01-coin | Une voile en triangle, en grand ; un de ses coins s'éclaire, avec une feuille de papier posée dedans : les coins se collent. « angle droit ». | Regarde ce coin de la voile : il est comme le coin d'une feuille. C'est un angle droit. |
| 02-equerre | L'équerre se pose dans le coin de la voile : elle colle pile ; « triangle rectangle : un triangle avec un angle droit ». | Je le vérifie avec mon équerre : elle colle pile dans le coin. Un triangle avec un angle droit, c'est un triangle rectangle. |
| 03-un-seul | Le triangle rectangle ; « 3 côtés » ; « 1 angle droit » ; l'équerre essaie les deux autres coins : ils sont plus pointus, elle ne colle pas. | Un triangle rectangle a trois côtés, et un seul angle droit. Ses deux autres coins sont plus pointus. |
| 04-question | Trois voiles : A (un triangle très pointu, sans angle droit), B (un triangle large et plat, sans angle droit), C (un triangle rectangle, penché). | Question ! Quelle voile est un triangle rectangle ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | L'équerre se pose dans les coins de chaque voile ; sur la C, elle colle pile ; le choix C s'éclaire. | Réponse C ! L'équerre colle pile dans un coin de la voile C, même penchée. Les voiles A et B n'ont pas d'angle droit. |
| 05-question | Une voile en triangle rectangle. Choix A « 1 », B « 3 », C « 2 ». | Question ! Combien d'angles droits a un triangle rectangle ? A : un. B : trois. C : deux. Mets pause, et choisis ! |
| 05b-reponse | L'angle droit s'éclaire, « 1 » ; les deux autres coins, plus pointus, restent pâles ; le choix A s'éclaire. | Réponse A ! Un seul angle droit. Les deux autres coins sont plus pointus. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « triangle rectangle : 3 côtés, 1 angle droit » ; « je vérifie avec l'équerre ». | Un triangle rectangle a trois côtés, et un seul angle droit. Je le vérifie avec le coin de mon équerre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le sandwich coupé »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La table du pique-nique ; papa coupe un sandwich carré d'un coin à l'autre ; Ti Margo attend, l'eau à la bouche. | Salut ! Papa coupe mon sandwich carré en deux, d'un coin à l'autre. |
| 01-question | Le sandwich coupé, en grand. Choix A « deux carrés », B « deux rectangles », C « deux triangles rectangles ». | Question ! Quelles formes ont les deux morceaux ? A : deux carrés. B : deux rectangles. C : deux triangles rectangles. Mets pause, et choisis ! |
| 01b-reponse | Les deux morceaux s'écartent ; dans chacun, un coin du carré s'éclaire : l'angle droit ; le choix C s'éclaire. | Réponse C ! Deux triangles, et chacun garde un coin du carré : un angle droit. Deux triangles rectangles ! |
| 02-commentaire | L'équerre de Ti Margo, en grand ; « ? ». | À toi : regarde ton équerre. Quelle figure est-ce ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 03 — `ce1_figure_decrire` — « Côtés et sommets »

### Paysage (≈ 1 min 30) — « Les cerfs-volants de Noémie »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de couleurs, des cerfs-volants accrochés au plafond, des baguettes de bois, du tissu ; Noémie coupe une toile. | Salut ! Noémie fabrique des cerfs-volants. Ses clients lui décrivent la forme qu'ils veulent. |
| 01-cote | Un cerf-volant en triangle ; un de ses traits droits s'éclaire : « un côté : un trait droit ». | Un côté, c'est un des traits droits de la figure. |
| 02-sommet | Un coin du triangle s'éclaire, marqué d'un point : « un sommet : un coin, là où deux côtés se rejoignent ». | Un sommet, c'est un coin : là où deux côtés se rejoignent. C'est un point, pas un trait. |
| 03-tour | Un doigt fait le tour du triangle ; les côtés s'éclairent : « 1, 2, 3 » ; puis les sommets : « 1, 2, 3 » ; « 3 côtés, 3 sommets ». | Pour ne rien oublier, je fais le tour de la figure en comptant. Ce cerf-volant a trois côtés, et trois sommets. |
| 04-question | Un cerf-volant à quatre côtés, en forme de pointe de flèche. Choix A « 4 », B « 2 », C « 3 ». | Question ! Combien de sommets a ce cerf-volant ? A : quatre. B : deux. C : trois. Mets pause, et choisis ! |
| 04b-reponse | Le doigt fait le tour ; les coins s'éclairent : « 1, 2, 3, 4 » ; le choix A s'éclaire. | Réponse A ! Je fais le tour : un, deux, trois, quatre coins. Quatre sommets. |
| 05-question | Une cliente, avec une bulle : « 4 côtés : 2 longs et 2 courts ». Choix A « un carré », B « un rectangle », C « un triangle ». | Question ! Une cliente veut un cerf-volant avec quatre côtés : deux longs et deux courts. Quelle figure ? A : un carré. B : un rectangle. C : un triangle. Mets pause, et choisis ! |
| 05b-reponse | Le rectangle se dessine ; ses deux côtés longs, puis ses deux côtés courts s'éclairent ; le choix B s'éclaire. | Réponse B ! Quatre côtés, deux longs et deux courts : c'est un rectangle. Le carré, lui, a quatre côtés pareils. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « côté : un trait droit » ; « sommet : un coin » ; « je fais le tour en comptant ». | Pour décrire une figure, je compte ses côtés, les traits droits, et ses sommets, les coins. Je fais le tour en comptant. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Ma maison dessinée »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le cahier de Ti Margo : une maison, un carré avec un toit en triangle posé dessus ; il repasse le tour en rouge. | Salut ! J'ai dessiné une maison : un carré, avec un toit en triangle. Je repasse le tour en rouge. |
| 01-question | Le tour rouge en grand ; le trait du haut du carré, à l'intérieur, reste gris. Choix A « 7 », B « 5 », C « 6 ». | Question ! Combien de sommets a le tour rouge ? A : sept. B : cinq. C : six. Mets pause, et choisis ! |
| 01b-reponse | Un doigt fait le tour rouge ; les coins s'éclairent : « 1, 2, 3, 4, 5 » ; le trait gris clignote ; le choix B s'éclaire. | Réponse B ! Je fais le tour en comptant les coins : un, deux, trois, quatre, cinq. Le trait gris n'est pas sur le tour ! |
| 02-commentaire | Le même tour rouge ; « ? ». | À toi : et combien de côtés a ce tour rouge ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 04 — `ce1_angle_droit` — « L'angle droit et l'équerre »

### Paysage (≈ 1 min 30) — « Les tiroirs de l'ébéniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier qui sent le bois, des copeaux par terre ; Karim, l'ébéniste, tablier et crayon sur l'oreille, assemble un tiroir ; une commode attend. | Salut ! Karim est ébéniste : il fabrique des meubles en bois. Pour que ses tiroirs glissent bien, leurs coins doivent être droits. |
| 01-angle | Deux côtés d'une planche qui partent du même coin ; l'ouverture entre eux s'éclaire : « un angle ». | Un angle, c'est l'ouverture entre deux côtés qui partent du même sommet. |
| 02-equerre | L'équerre en grand ; son coin s'éclaire : « angle droit » ; une feuille de papier se pose à côté, son coin s'éclaire aussi. | Mon équerre a un coin spécial : un angle droit. Le coin d'une feuille, lui aussi, est un angle droit. |
| 03-verifier | L'équerre se pose sur un coin de planche, son coin sur le sommet, un bord contre un côté ; l'autre bord colle aussi : « colle : angle droit » ; sur un autre coin, un vide apparaît : « ne colle pas : pas droit ». | Je pose le coin de l'équerre sur le sommet, un bord contre un côté. Si l'autre côté colle aussi, l'angle est droit. Sinon, il n'est pas droit. |
| 04-question | Trois coins de planche : A (un peu trop ouvert), B (droit), C (un peu trop fermé). | Question ! Karim vérifie trois coins de planche. Lequel est un angle droit ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | L'équerre se pose sur chaque coin : sur la B, elle colle pile ; sur la A, un vide ; sur la C, elle ne rentre pas. Le choix B s'éclaire. | Réponse B ! L'équerre colle pile au coin B. Au coin A, il reste un vide. Au coin C, l'équerre ne rentre pas. |
| 05-question | Le cadre d'un tiroir, un peu de travers en haut ; ses quatre coins. Choix A « 2 », B « 4 », C « 3 ». | Question ! Karim pose l'équerre sur les quatre coins de ce tiroir. Combien d'angles droits trouve-t-il ? A : deux. B : quatre. C : trois. Mets pause, et choisis ! |
| 05b-reponse | L'équerre fait les quatre coins : en bas, deux ✓ verts ; en haut, deux ✗ rouges ; « 2 » ; le choix A s'éclaire. | Réponse A ! L'équerre colle aux deux coins du bas. En haut, non : le tiroir est de travers. Deux angles droits seulement : Karim le refait ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « angle droit : comme le coin de l'équerre » ; « le coin de l'équerre sur le sommet » ; « les deux côtés collent : droit ». | Un angle droit, c'est comme le coin de l'équerre. Je pose le coin de l'équerre sur le sommet : si les deux côtés collent, l'angle est droit. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La porte de ma cabane »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le salon ; une cabane en carton, avec une porte découpée ; Ti Margo tient son équerre. | Salut ! J'ai construit une cabane en carton. Je vérifie le coin de la porte avec mon équerre. |
| 01-question | Le coin de la porte en grand ; trois places pour l'équerre. Choix A « au milieu d'un côté », B « n'importe où », C « sur le sommet du coin ». | Question ! Où je pose le coin de l'équerre ? A : au milieu d'un côté. B : n'importe où. C : sur le sommet du coin. Mets pause, et choisis ! |
| 01b-reponse | Le coin de l'équerre se pose sur le sommet, un bord contre chaque côté : tout colle ; le choix C s'éclaire. | Réponse C ! Le coin de l'équerre va sur le sommet, un bord contre chaque côté. Ça colle : angle droit ! |
| 02-commentaire | Une chambre en ombres ; « ? ». | À toi : trouve un angle droit dans ta chambre. Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 05 — `ce1_angle_aigu_obtus` — « Aigu, droit ou obtus ? »

### Paysage (≈ 1 min 30) — « Les branches de l'élagueuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand manguier ; Jade, l'élagueuse, casque et harnais, accrochée à une corde dans les branches ; un sécateur à la ceinture. | Salut ! Jade est élagueuse : elle grimpe dans les arbres pour couper les branches trop longues. Aujourd'hui, c'est un grand manguier. |
| 01-comparer | Une branche et le tronc font un angle ; l'équerre se pose dans le coin, pour comparer. | Pour nommer un angle, je le compare au coin de mon équerre. |
| 02-aigu | Une branche qui monte presque contre le tronc ; l'angle, plus fermé que l'équerre, s'éclaire : « aigu : plus fermé ». | Plus fermé que l'équerre, c'est un angle aigu. Il est pointu. |
| 03-obtus | Une branche qui s'écarte beaucoup du tronc ; l'angle, plus ouvert que l'équerre : « obtus : plus ouvert » ; puis une branche bien à l'équerre : « droit : pareil ». | Plus ouvert que l'équerre, c'est un angle obtus. Et pareil que l'équerre, c'est un angle droit. |
| 04-question | Jade ouvre son sécateur, à peine ; les deux lames font un angle. Choix A « un angle droit », B « un angle aigu », C « un angle obtus ». | Question ! Jade ouvre à peine son sécateur. Quel angle font les lames ? A : un angle droit. B : un angle aigu. C : un angle obtus. Mets pause, et choisis ! |
| 04b-reponse | L'équerre se pose entre les lames : les lames sont plus fermées que son coin ; le choix B s'éclaire. | Réponse B ! Les lames sont plus fermées que le coin de l'équerre : c'est un angle aigu. |
| 05-question | Le tronc et trois branches marquées A (presque contre le tronc), B (bien à l'équerre), C (très écartée). | Question ! Quelle branche fait un angle obtus avec le tronc ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | L'équerre se pose à chaque branche : A « aigu », B « droit », C « obtus » ; le choix C s'éclaire. | Réponse C ! La branche C est plus ouverte que le coin de l'équerre : angle obtus. La A fait un angle aigu, la B un angle droit. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je compare au coin de l'équerre » ; « plus fermé : aigu » ; « pareil : droit » ; « plus ouvert : obtus ». | Je compare l'angle au coin de l'équerre. Plus fermé : angle aigu. Pareil : angle droit. Plus ouvert : angle obtus. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La gueule du crocodile »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le zoo ; un crocodile au bord de l'eau ouvre la gueule, très grand ; Ti Margo recule d'un pas. | Salut ! Au zoo, le crocodile ouvre la gueule… très grand ! |
| 01-question | La gueule ouverte en grand, l'angle des mâchoires marqué. Choix A « un angle obtus », B « un angle aigu », C « un angle droit ». | Question ! Sa gueule fait quel angle ? A : un angle obtus. B : un angle aigu. C : un angle droit. Mets pause, et choisis ! |
| 01b-reponse | L'équerre se pose dans la gueule : les mâchoires sont plus ouvertes que son coin ; le choix A s'éclaire. | Réponse A ! La gueule est plus ouverte que le coin de l'équerre : un angle obtus. Je recule ! |
| 02-commentaire | Un livre à peine ouvert ; « ? ». | À toi : ouvre un livre, un tout petit peu. Quel angle fait-il ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 06 — `ce1_angle_droit_code` — « Le code de l'angle droit »

### Paysage (≈ 1 min 30) — « Le plan du parqueteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pièce vide, des lattes de bois empilées ; Bastien, le parqueteur, à genoux, genouillères ; il dessine un plan de la pièce sur une planchette. | Salut ! Bastien pose des parquets : il met des lattes de bois sur le sol. Avant, il dessine un plan de la pièce. |
| 01-code | Le plan en grand ; dans un coin, un petit carré se dessine : « le code de l'angle droit ». | Sur un dessin, un petit carré dans un coin veut dire : cet angle est droit. C'est le code de l'angle droit. |
| 02-affirme | L'équerre s'approche du coin codé, puis repart : « pas besoin de vérifier ». | Quand je vois le code, pas besoin de vérifier : il me dit que l'angle est droit. |
| 03-un-par-angle | Un rectangle ; un petit carré se dessine dans chaque coin : « 1, 2, 3, 4 ». | Je dessine un code par angle droit. Ce rectangle a quatre angles droits : un, deux, trois, quatre codes. |
| 04-question | Le plan ; un petit carré dans un coin clignote. Choix A « un angle droit », B « un carré caché », C « un angle aigu ». | Question ! Que veut dire ce petit carré, dans le coin ? A : un angle droit. B : un carré caché. C : un angle aigu. Mets pause, et choisis ! |
| 04b-reponse | Le petit carré s'éclaire ; « code » ; le choix A s'éclaire. | Réponse A ! Ce petit carré, c'est le code : cet angle est droit. Ce n'est pas une figure à compter. |
| 05-question | Bastien dessine un triangle rectangle. Choix A « 3 », B « 0 », C « 1 ». | Question ! Bastien dessine un triangle rectangle. Combien de codes doit-il dessiner ? A : trois. B : zéro. C : un. Mets pause, et choisis ! |
| 05b-reponse | Un seul petit carré se dessine, dans le coin droit ; « 1 » ; le choix C s'éclaire. | Réponse C ! Un triangle rectangle a un seul angle droit : un seul code. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « petit carré : angle droit » ; « un code par angle droit » ; « le code dit : c'est droit ». | Le petit carré dans un coin, c'est le code de l'angle droit. J'en dessine un par angle droit. Quand il est là, l'angle est droit. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le carré de ma sœur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La table du salon ; la grande sœur de Ti Margo lui montre un carré dessiné : « code tous ses angles droits ! ». | Salut ! Ma grande sœur a dessiné un carré. Elle me dit : code tous ses angles droits ! |
| 01-question | Le carré en grand, sans code. Choix A « 1 », B « 4 », C « 2 ». | Question ! Combien de petits carrés je dessine ? A : un. B : quatre. C : deux. Mets pause, et choisis ! |
| 01b-reponse | Un petit carré se dessine dans chaque coin : « 1, 2, 3, 4 » ; le choix B s'éclaire. | Réponse B ! Un carré a quatre angles droits : un, deux, trois, quatre codes. |
| 02-commentaire | Un rectangle, sans code ; « ? ». | À toi : combien de codes faut-il pour un rectangle ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 07 — `ce1_figure_proprietes` — « Le carré et le rectangle »

### Paysage (≈ 1 min 30) — « Les tapis de la tisserande »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier, de grosses pelotes de laine ; Alice, la tisserande, devant un grand métier à tisser ; des tapis roulés contre le mur. | Salut ! Alice est tisserande : sur son métier à tisser, elle fabrique des tapis. Ses tapis sont des carrés ou des rectangles. |
| 01-rectangle | Un tapis rectangle, à plat ; un code dans chaque coin : « 4 angles droits » ; « 3 m » sur les deux longs côtés, « 2 m » sur les deux courts. | Le rectangle a quatre angles droits. Ce tapis mesure trois mètres de long, et deux mètres de large. En face, c'est pareil : trois mètres, et deux mètres. |
| 02-en-face | Les deux longs côtés s'éclairent ensemble, puis les deux courts : « côtés d'en face : même longueur ». | Dans un rectangle, les côtés d'en face ont la même longueur. |
| 03-carre | Un tapis carré ; un code dans chaque coin : « 4 angles droits » ; « 4 côtés égaux ». | Le carré a, lui aussi, quatre angles droits. Mais ses quatre côtés sont égaux. |
| 04-question | Un tapis rectangle ; « 5 m » sur un long côté, « 2 m » sur un court ; le long côté d'en face clignote, « ? ». Choix A « 6 m », B « 5 m », C « 10 m ». | Question ! Ce tapis rectangle mesure cinq mètres de long, et deux mètres de large. Combien mesure le long côté d'en face ? A : six mètres. B : cinq mètres. C : dix mètres. Mets pause, et choisis ! |
| 04b-reponse | Les deux longs côtés s'éclairent ensemble : « 5 m », « 5 m » ; le choix B s'éclaire. | Réponse B ! Dans un rectangle, les côtés d'en face ont la même longueur : cinq mètres. |
| 05-question | Un tapis carré ; « 2 m » sur un côté. Choix A « 2 m chacun », B « 4 m chacun », C « on ne sait pas ». | Question ! Ce tapis carré a un côté de deux mètres. Combien mesurent ses autres côtés ? A : deux mètres chacun. B : quatre mètres chacun. C : on ne sait pas. Mets pause, et choisis ! |
| 05b-reponse | Les quatre côtés s'éclairent un à un : « 2 m » ; le choix A s'éclaire. | Réponse A ! Un carré a ses quatre côtés égaux : deux mètres chacun. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « carré et rectangle : 4 angles droits » ; « rectangle : côtés d'en face égaux » ; « carré : 4 côtés égaux ». | Le carré et le rectangle ont quatre angles droits. Le rectangle a ses côtés d'en face égaux. Le carré a ses quatre côtés égaux. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La nappe de la fête »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le jardin décoré de guirlandes ; Ti Margo étale une nappe carrée sur la table de la fête. | Salut ! C'est la fête ! J'étale une nappe carrée sur la table. |
| 01-question | La nappe en grand, vue d'en haut. Choix A « 4 », B « 1 », C « 2 ». | Question ! Combien d'angles droits a ma nappe carrée ? A : quatre. B : un. C : deux. Mets pause, et choisis ! |
| 01b-reponse | Un code se dessine dans chaque coin de la nappe : « 1, 2, 3, 4 » ; le choix A s'éclaire. | Réponse A ! Un carré a quatre angles droits, un dans chaque coin. Et vive la fête ! |
| 02-commentaire | Une feuille de cahier, ses deux grands côtés marqués ; « ? ». | À toi : ta feuille de cahier est un rectangle. Ses deux grands côtés ont-ils la même longueur ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 08 — `ce1_figure_construire` — « Reproduire sur un quadrillage »

### Paysage (≈ 1 min 30) — « La mosaïque de Samuel »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier, des bocaux pleins de petits carreaux de couleur ; Samuel, le mosaïste, colle des carreaux sur un mur ; à côté, son modèle sur papier quadrillé. | Salut ! Samuel est mosaïste : il colle de petits carreaux pour faire de grands dessins. Il copie ses modèles sur un quadrillage. |
| 01-compter | Le modèle : un rectangle sur le quadrillage ; les carreaux du long côté s'éclairent, « 6 » ; ceux du petit côté, « 3 ». | Pour reproduire une figure, je compte les carreaux de chaque côté. Ce rectangle a six carreaux de long, et trois carreaux de haut. |
| 02-tracer | Un point se pose sur un nœud : « départ » ; la règle trace le long côté, « 1, 2, 3, 4, 5, 6 », puis le côté suivant. | Je pars d'un nœud. Puis je trace chaque côté à la règle, en comptant les carreaux. |
| 03-en-face | Un rectangle à moitié tracé ; le côté qui manque clignote ; le côté d'en face s'éclaire. | S'il manque un côté, je regarde celui d'en face : il a la même longueur. |
| 04-question | Un carré commencé : le côté du bas, « 4 », et le côté de droite sont tracés ; le côté du haut manque. Choix A « 3 », B « 8 », C « 4 ». | Question ! Samuel trace un carré de quatre carreaux de côté. Combien de carreaux pour le côté du haut ? A : trois. B : huit. C : quatre. Mets pause, et choisis ! |
| 04b-reponse | Le côté du haut se trace : « 1, 2, 3, 4 » ; le choix C s'éclaire. | Réponse C ! Dans un carré, tous les côtés ont la même longueur : quatre carreaux. |
| 05-question | Un rectangle de « 5 » carreaux de long et « 2 » de haut ; le côté de gauche manque. Choix A « 5 », B « 2 », C « 3 ». | Question ! Ce rectangle a cinq carreaux de long, et deux carreaux de haut. Il manque le côté de gauche. Combien de carreaux ? A : cinq. B : deux. C : trois. Mets pause, et choisis ! |
| 05b-reponse | Le côté de droite s'éclaire, « 2 » ; le côté de gauche se trace en face, « 1, 2 » ; le choix B s'éclaire. | Réponse B ! Le côté de gauche est en face du côté de droite : deux carreaux. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je compte les carreaux de chaque côté » ; « je pars d'un nœud » ; « le côté d'en face : même longueur ». | Pour reproduire une figure, je compte les carreaux de chaque côté. Je pars d'un nœud. Et le côté d'en face a la même longueur. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La copie du drapeau »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La classe ; au tableau, un drapeau rectangle dessiné sur un quadrillage ; Ti Margo et deux copains le copient sur leur cahier. | Salut ! En classe, on copie un drapeau sur le quadrillage. |
| 01-question | Le modèle : un rectangle de « 5 » carreaux de long et « 3 » de haut ; trois copies : A (6 carreaux de long), B (2 carreaux de haut), C (pareille). | Question ! Voici le modèle, et trois copies. Laquelle est juste ? A, B, ou C ? Mets pause, et choisis ! |
| 01b-reponse | Les carreaux de la C se comptent : « 5 », puis « 3 » ; sur la A, le carreau en trop clignote ; sur la B, le carreau qui manque ; le choix C s'éclaire. | Réponse C ! Je compte : cinq carreaux, et trois carreaux, comme le modèle. La A est trop longue. La B est trop basse. |
| 02-commentaire | Un quadrillage vide ; « 3 » ; « ? ». | À toi : dessine un carré de trois carreaux de côté. Combien de petits carreaux y a-t-il dedans ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 09 — `ce1_figure_compas` — « Tracer un cercle au compas »

### Paysage (≈ 1 min 30) — « Les tonneaux du tonnelier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier, des planches courbées, des cercles de fer ; Victor, le tonnelier, tablier de cuir, un grand compas de bois à la main, devant une planche. | Salut ! Victor est tonnelier : il fabrique des tonneaux en bois. Pour le fond rond du tonneau, il trace un cercle avec un grand compas. |
| 01-compas | Un compas en grand ; « la pointe » sur une branche, « la mine » sur l'autre. | Le compas a deux branches : une pointe, qui pique, et une mine, qui dessine. |
| 02-tracer | La pointe se pique : « le centre » ; le compas tourne doucement ; la mine dessine le cercle ; l'écartement reste pareil. | Je pique la pointe : c'est le centre du cercle. Puis je tourne doucement, sans bouger la pointe, et sans changer l'écartement. |
| 03-meme-distance | Le cercle tracé, son centre O ; trois traits partent du centre vers le cercle, chacun « 3 cm ». | Tous les points du cercle sont à la même distance du centre : trois centimètres, comme l'écartement du compas. |
| 04-question | Une planche ; un cercle à tracer, son centre marqué. Choix A « au centre », B « sur le cercle », C « n'importe où ». | Question ! Où Victor doit-il piquer la pointe du compas ? A : au centre. B : sur le cercle. C : n'importe où. Mets pause, et choisis ! |
| 04b-reponse | La pointe se pique au centre ; le cercle se dessine, bien rond ; le choix A s'éclaire. | Réponse A ! La pointe va au centre, et elle ne bouge plus pendant tout le tracé. |
| 05-question | « 4 cm » d'écartement ; le cercle tracé, de centre O ; un point B sur le cercle. Choix A « 8 cm », B « 2 cm », C « 4 cm ». | Question ! Victor écarte son compas de quatre centimètres, et trace un cercle de centre O. Le point B est sur le cercle. Combien y a-t-il de O jusqu'à B ? A : huit centimètres. B : deux centimètres. C : quatre centimètres. Mets pause, et choisis ! |
| 05b-reponse | Le compas se repose de O jusqu'à B : il tombe pile ; « 4 cm » ; le choix C s'éclaire. | Réponse C ! B est sur le cercle : il est à la même distance du centre que la mine du compas. Quatre centimètres. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « la pointe au centre » ; « je tourne sans changer l'écartement » ; « tous les points : même distance du centre ». | Pour tracer un cercle, je pique la pointe au centre, et je tourne sans changer l'écartement. Tous les points du cercle sont à la même distance du centre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La lune en papier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le bureau de Ti Margo ; il trace une lune pour décorer sa chambre ; son cercle est tout tordu ; « oups ! ». | Salut ! Je trace une lune en papier avec mon compas. Oups ! Mon cercle est tout tordu ! |
| 01-question | Le cercle tordu en grand. Choix A « j'ai tourné doucement », B « l'écartement a changé », C « la pointe était au centre ». | Question ! Pourquoi mon cercle est-il tordu ? A : j'ai tourné doucement. B : l'écartement a changé. C : la pointe était au centre. Mets pause, et choisis ! |
| 01b-reponse | Les branches du compas s'ouvrent un peu pendant le tracé ; puis Ti Margo tient le compas par le haut et trace une belle lune ronde ; le choix B s'éclaire. | Réponse B ! Mon compas s'est ouvert pendant le tracé. Je le tiens par le haut, et je recommence : une belle lune ronde ! |
| 02-commentaire | Un compas écarté de « 5 cm » ; « ? ». | À toi : ton compas est écarté de cinq centimètres. Un point de ton cercle est à combien du centre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 10 — `ce1_figure_defi` — « Défi : les figures »

### Paysage (≈ 1 min 30) — « Les dalles de la marbrière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de pierre, des dalles de toutes les formes contre le mur ; Maëlle, la marbrière, lunettes et casque anti-bruit, découpe une dalle. | Salut ! Maëlle est marbrière : elle découpe des dalles de pierre de toutes les formes. Aujourd'hui, elle a des défis pour toi ! |
| 01-indices | Une devinette sur un tableau ; « je vérifie chaque indice ». | Pour une devinette, je vérifie chaque indice, sur chaque figure. |
| 02-carre-rectangle | Une dalle carrée et une dalle rectangle côte à côte ; un code dans chaque coin des deux : « 4 angles droits » ; sur le carré, « 4 côtés égaux » ; sur le rectangle, « 2 longs, 2 courts ». | Le carré et le rectangle ont tous les deux quatre angles droits. Le carré a ses quatre côtés égaux. Le rectangle a deux côtés longs et deux côtés courts. |
| 03-caches | Une dalle carrée coupée en quatre petits carrés ; les petits s'éclairent : « 4 » ; puis le grand tout autour : « 4 + 1 = 5 ». | Attention aux figures cachées ! Je compte les quatre petits carrés… et le grand, tout autour. Quatre plus un : cinq carrés. |
| 04-question | La devinette : « J'ai 3 côtés et un angle droit. » Choix A « le carré », B « le triangle rectangle », C « le cercle ». | Question ! Devinette : j'ai trois côtés et un angle droit. Qui suis-je ? A : le carré. B : le triangle rectangle. C : le cercle. Mets pause, et choisis ! |
| 04b-reponse | « 3 côtés » ✓ sur le triangle ; « un angle droit » ✓ avec l'équerre ; le choix B s'éclaire. | Réponse B ! Trois côtés : un triangle. Avec un angle droit : un triangle rectangle. |
| 05-question | Trois dalles posées côte à côte : A (un carré), B (un rectangle), C (un triangle rectangle). La devinette : « J'ai 4 côtés égaux et 4 angles droits. » | Question ! Devinette : j'ai quatre côtés égaux et quatre angles droits. Quelle dalle suis-je ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | Sur la dalle A, un code se dessine dans chaque coin, « 4 angles droits » ✓, puis ses côtés s'éclairent, « 4 côtés égaux » ✓ ; la B : « 2 longs, 2 courts » ✗ ; la C : « 3 côtés » ✗ ; le choix A s'éclaire. | Réponse A ! Quatre angles droits, et quatre côtés égaux : c'est le carré. La dalle B a deux côtés longs et deux courts. La dalle C n'a que trois côtés. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je vérifie chaque indice » ; « carré : 4 côtés égaux, 4 angles droits » ; « je compte les petites figures, puis les grandes ». | Pour une devinette, je vérifie chaque indice. Le carré a quatre côtés égaux et quatre angles droits. Et je compte les petites figures, puis les grandes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La devinette de Ti Margo »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo, un grand point d'interrogation dessiné derrière lui ; une bulle : « Je n'ai ni côté, ni sommet. On me trace au compas. » | Salut ! J'ai une devinette pour toi. Je n'ai ni côté, ni sommet. On me trace au compas. |
| 01-question | Trois figures en grand. Choix A « le carré », B « le triangle », C « le cercle ». | Question ! Qui suis-je ? A : le carré. B : le triangle. C : le cercle. Mets pause, et choisis ! |
| 01b-reponse | Le compas trace le cercle ; le choix C s'éclaire. | Réponse C ! Pas de côté, pas de sommet, et un compas : je suis le cercle ! |
| 02-commentaire | Un triangle coupé par un trait, du sommet du haut jusqu'au côté du bas ; « ? ». | À toi : ce triangle est coupé par un trait. Combien de triangles vois-tu en tout, avec le grand ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
