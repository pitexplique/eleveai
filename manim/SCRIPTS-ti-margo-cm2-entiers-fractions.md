# Ti Margo : fin du CM2, lot 1, entiers (diviseurs, multiples) et calcul sur les fractions (9 micros), paysage + short, 16/12/2026

Décision de Frédéric (16/12) : « priorité finir GS jusqu'à CM2 et 6e » (plan : `manim/REPRISE-ti-margo-cm2-fin.md`, 12 lots, 118 micros).
Ce lot 1 couvre les 5 micros d'entiers sans vidéo (`entier_droite`, `entier_diviseur`, `entier_diviseurs_tous`, `entier_diviseurs_communs`,
`entier_multiples_communs`) et les 4 micros de fractions sans vidéo (`fraction_encadrer`, `fraction_additionner`, `fraction_produit_entier`,
`fraction_quantite`), dans l'ordre de `lib/tutor-v4/knowledge/maths/cm2/microSkills.ts`.
Modèle suivi : le lot 1 du CM1 (`SCRIPTS-ti-margo-cm1-nombres-decimaux.md`) ; périmètre et pièges des banques du coach
(`lib/tutor-v4/questionBank/cm2/maths/entiers-diviseurs.bank.ts`, `fractions-calcul.bank.ts`, `fractions-superieures.bank.ts`).
Ce que le CM2 a déjà en vidéo (Manim : entiers lire, comparer, décomposer, arrondir, multiple, défi ; fractions lire → décimale, défi ;
fractions mixtes écrire, regrouper) n'est pas refait. Le CM1 Ti Margo fait aussi `entier_droite`, `entier_diviseur`, `fraction_additionner`
(conducteur d'engins, céramiste, modiste ; semi-marathon, tournoi de foot, quarts de tour de piste) : ici, autres métiers, autres histoires,
et le niveau CM2 (centaines de mille et millions, milieu de deux points, quotient = diviseur, dénominateurs multiples l'un de l'autre).

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL, et la question
  vient de son travail : conductrice de train, cantinier, étancheur, ambulancière, conducteur de bus, vachère, arboriste-grimpeuse, toiletteuse, éboueur.
  5 femmes, 4 hommes. Aucun métier déjà pris dans un script Ti Margo : contrôlé le 16/12 par grep -i sur le TEXTE ENTIER des
  `manim/SCRIPTS-ti-margo-*.md` (« conductrice de train », cantini, étancheu, ambulanci, « conducteur de bus », vacher, arborist, toiletteu, éboueu),
  0 occurrence pour chacune. Écartés car déjà pris : routière, pizzaïolo, paludière. Aucun lieu nommé dans les paysages.
- Les shorts partent de la nature (sterne arctique, manchots, tortue géante, pailles-en-queue) ou du sport (gymnastique, basket, tours de piste,
  kayak, relais). Une seule touche réunionnaise sur les 18 vidéos (règle des ≈ 4 %) : les pailles-en-queue (short 09).
- Périmètre (banques du coach, BO du CM2) : droites graduées jusqu'aux centaines de mille (le pas = écart ÷ nombre de petits espaces ; le milieu
  = la moitié de l'écart ajoutée au plus petit) ; diviseurs ≤ 100 (la division tombe juste, reste 0 ; le quotient est aussi un diviseur) ;
  TOUS les diviseurs ≤ 30 (par paires de produits) ; diviseurs communs ≤ 30 (les deux listes, le plus grand donne le plus de lots) ;
  multiples communs de deux nombres < 15 (on avance dans la table du plus grand ; les suivants en multipliant). Fractions : encadrer entre
  deux entiers par la division (17/4 = 4 + 1/4) ; ajouter et soustraire avec le même dénominateur, ou un dénominateur multiple de l'autre
  (3/4 + 1/8, 5/6 − 1/12, jamais 1/3 + 1/4) ; entier × fraction = addition répétée, le dénominateur ne bouge pas ; fraction d'une quantité :
  je partage (dénominateur), puis je prends (numérateur). Jamais le mot « fraction mixte ».
- À l'écran : droites graduées grandes, nombres écrits gros, petites graduations nettes ; les listes de diviseurs en paires ; les multiples
  en deux couleurs ; les fractions écrites « 3/8 » en écriture empilée, gros chiffres ; les parts dessinées (tronc en huitièmes, flacons
  en cinquièmes, tas de sacs).
- Les pièges suivent les indices du coach : une graduation vaut 1 (ou 10 000) au lieu du pas ; l'écart pris pour le milieu, ou les deux nombres
  ajoutés ; le reste oublié ; un nombre plus grand pris pour un diviseur ; 1 et le nombre lui-même oubliés ; un diviseur d'un seul des deux
  nombres ; additionner ou multiplier au lieu du premier multiple commun ; un multiple commun qui n'est pas le premier ; des seaux comptés
  comme des bidons ; un entier oublié ; le dénominateur pris pour l'encadrement ; les dénominateurs ajoutés ; les parts de tailles différentes
  mélangées ; le dénominateur multiplié ; l'entier ajouté au numérateur ; une seule part prise ; diviser par le numérateur ; enlever au lieu de
  partager.
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 27 questions, 9 A, 9 B, 9 C ;
  dans un épisode (paysage et short), jamais deux fois la même lettre ; les choix chiffrés ne sont jamais rangés dans l'ordre ;
  jamais deux choix de même texte (vérifié par script, `verifier-voix.py`).
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit.
  Les signes « = », « + », « − », « × », « ÷ », « < » à l'écran ; à la voix « égale », « plus », « moins », « fois », « divisé par »,
  « plus petit que ». Les fractions sont dites « trois huitièmes », « neuf demis », « quinze quarantièmes ».
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons du CE2 et du CM1 : le titre « Ce que tu as appris » ne mord pas sur l'ardoise ; le poing de Ti Margo ne touche pas le bord en fin de
  paysage ; le compteur reste visible ; les cartes de question coupées à la main, sans mot seul, « Mets pause, et choisis ! » entier ; les choix
  longs (phrases, « 500 ÷ 10, puis × 3 ») sur deux lignes au plus, en grand ; les étiquettes à ≥ 15 px des figures et des cadres ; les réponses
  loin des cartes.

État : écrit le 16/12/2026 ; « Go, voix validées » de Frédéric le 16/12 (après une retouche, 3d4610228). Socle en cours.

Séries prévues : `margo-ef-cm2` (shorts) et `margo-ef-cm2-paysage` (libres le 16/12 : 0 occurrence dans le manifeste, videos-r2,
`dates-youtube-reservees.md` et `prototypes/ti-margo/films/`).
YouTube : une paire par jour, du 09/12/2028 au 17/12/2028 (réservé le 16/12 dans `dates-youtube-reservees.md` ; la dernière plage prise,
celle du CM1, finit au 08/12/2028).
Dossiers R2 prévus : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 01 à 09 (aucun dossier `cm2/maths/ti-margo/` n'existe le 16/12).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 01 | `entier_droite` | droite-graduee | Le compteur de la conductrice de train | La sterne arctique | B, C · A | 09/12/2028 |
| 02 | `entier_diviseur` | diviseur | Les petits pains du cantinier | Les rangs de manchots | C, A · B | 10/12/2028 |
| 03 | `entier_diviseurs_tous` | tous-les-diviseurs | Les dalles de l'étancheur | Les gymnastes | A, B · C | 11/12/2028 |
| 04 | `entier_diviseurs_communs` | diviseurs-communs | Les trousses de l'ambulancière | Les kits de basket | C, B · A | 12/12/2028 |
| 05 | `entier_multiples_communs` | multiples-communs | Les deux lignes du conducteur de bus | Les tours de piste | A, C · B | 13/12/2028 |
| 06 | `fraction_encadrer` | encadrer-fraction | Les seaux de la vachère | La tortue géante | B, A · C | 14/12/2028 |
| 07 | `fraction_additionner` | ajouter-fractions | La grimpe de l'arboriste | Le kayak | C, B · A | 15/12/2028 |
| 08 | `fraction_produit_entier` | fois-fraction | Les shampoings de la toiletteuse | Le relais | A, C · B | 16/12/2028 |
| 09 | `fraction_quantite` | fraction-quantite | Le camion de l'éboueur | Les pailles-en-queue | C, B · A | 17/12/2028 |

---

## 01 — `entier_droite` — « Placer un nombre entier sur une demi-droite graduée »

### Paysage (≈ 1 min 30) — « Le compteur de la conductrice de train »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une gare ; Nadia, uniforme et casquette, devant sa locomotive ; dans la cabine, le compteur des kilomètres. | Salut ! Nadia est conductrice de train : elle conduit une grande locomotive, jour et nuit. Son compteur garde tous les kilomètres faits depuis que la locomotive est neuve. |
| 01-nombres | Le carnet d'entretien devient une demi-droite graduée : « 400 000 », « 500 000 », « 600 000 », « 700 000 » écrits en gros ; entre deux nombres écrits, 4 petits espaces. | Dans son carnet, les kilomètres sont rangés sur une droite graduée. On lit quatre cent mille, cinq cent mille, six cent mille, sept cent mille. Entre deux nombres écrits, il y a quatre petits espaces. |
| 02-pas | « 100 000 ÷ 4 = 25 000 » ; les petites graduations s'allument une à une entre 400 000 et 500 000 : « 425 000 », « 450 000 », « 475 000 ». | L'écart est de cent mille. Cent mille divisé par quatre, vingt-cinq mille : chaque petite graduation vaut vingt-cinq mille. Quatre cent vingt-cinq mille, quatre cent cinquante mille, quatre cent soixante-quinze mille. |
| 03-lire | La locomotive sur la droite, 3 petites graduations après 500 000 ; « 500 000 + 3 × 25 000 = 575 000 ». | Aujourd'hui, la locomotive est ici. Je pars de cinq cent mille, et j'avance de trois graduations : cinq cent mille plus trois fois vingt-cinq mille, cinq cent soixante-quinze mille kilomètres. |
| 04-question | Un point V sur la droite, 2 petites graduations après 600 000 ; « vidange ». Choix A « 600 002 », B « 650 000 », C « 620 000 ». | Question ! La prochaine vidange du moteur est marquée ici. Quel nombre ce point repère-t-il ? A : six cent mille deux. B : six cent cinquante mille. C : six cent vingt mille. Mets pause, et choisis ! |
| 04b-reponse | « 600 000 + 2 × 25 000 = 650 000 » ; sous A : « 1 graduation ≠ 1 » ; sous C : « 1 graduation ≠ 10 000 » ; le choix B s'éclaire. | Réponse B ! Je pars de six cent mille, et j'avance de deux graduations de vingt-cinq mille : six cent cinquante mille kilomètres. A compte un par graduation, et C compte dix mille : ici, une graduation vaut vingt-cinq mille ! |
| 05-question | Deux points sur la droite : R « 450 000 » et S « 650 000 » ; entre eux, un point M, « contrôle des freins : au milieu ». Choix A « 1 100 000 », B « 200 000 », C « 550 000 ». | Question ! La locomotive est révisée à quatre cent cinquante mille kilomètres, puis à six cent cinquante mille. Le contrôle des freins se fait juste au milieu. À quel nombre ? A : un million cent mille. B : deux cent mille. C : cinq cent cinquante mille. Mets pause, et choisis ! |
| 05b-reponse | « 650 000 − 450 000 = 200 000 » ; « 200 000 ÷ 2 = 100 000 » ; « 450 000 + 100 000 = 550 000 » ; M s'allume 2 petites graduations après 500 000 ; sous A : « les deux nombres ajoutés » ; sous B : « l'écart, pas le milieu » ; le choix C s'éclaire. | Réponse C ! L'écart est de deux cent mille. Sa moitié, cent mille. Quatre cent cinquante mille plus cent mille : cinq cent cinquante mille kilomètres. A ajoute les deux nombres, et B donne l'écart, pas le milieu ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le pas : 100 000 ÷ 4 = 25 000 » ; « 2. je pars du nombre écrit juste avant » ; « 3. le milieu : la moitié de l'écart, ajoutée au plus petit ». | Sur une droite graduée, je cherche d'abord le pas : cent mille divisé par quatre, vingt-cinq mille. Je pars du nombre écrit juste avant, et j'avance de graduation en graduation. Pour le milieu, j'ajoute la moitié de l'écart au plus petit. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La sterne arctique »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La mer ; Ti Margo, jumelles au cou, sur un petit bateau ; une sterne blanche à calotte noire passe au-dessus ; une banderole : son voyage en demi-droite graduée, en kilomètres. | Salut ! Cette petite sterne vole d'un bout à l'autre de la Terre, chaque année. Son voyage est dessiné sur une droite graduée, en kilomètres. |
| 01-question | La droite : « 0 », « 20 000 », « 40 000 », « 60 000 », « 80 000 » ; entre deux, 5 petits espaces ; la sterne sur la 3e petite graduation après 60 000. Choix A « 72 000 », B « 60 003 », C « 63 000 ». | Question ! Entre deux nombres écrits, il y a cinq petits espaces. Où est la sterne ? A : soixante-douze mille. B : soixante mille trois. C : soixante-trois mille. Mets pause, et choisis ! |
| 01b-reponse | « 20 000 ÷ 5 = 4 000 » ; « 60 000 + 3 × 4 000 = 72 000 » ; sous B et C : « le pas oublié » ; le choix A s'éclaire. | Réponse A ! Vingt mille divisé par cinq : chaque graduation vaut quatre mille. Soixante mille plus trois fois quatre mille : soixante-douze mille kilomètres ! B et C ont oublié de chercher le pas. |
| 02-commentaire | La droite ; une autre sterne à « 52 000 » ; « combien de petites graduations après 40 000 ? ». | À toi : une autre sterne est à cinquante-deux mille kilomètres. Combien de petites graduations après quarante mille ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 02 — `entier_diviseur` — « Savoir si un nombre est un diviseur d'un autre »

### Paysage (≈ 1 min 30) — « Les petits pains du cantinier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cuisine d'une cantine ; Enzo, tablier blanc et charlotte, roule la pâte en petits pains sur le plan de travail ; des plaques de cuisson vides, empilées. | Salut ! Enzo est cantinier : chaque matin, il prépare le repas des élèves. Il roule la pâte en petits pains, et il les range sur des plaques de cuisson. Toutes ses plaques doivent être pleines. |
| 01-ranger | 72 petits pains ; ils se rangent par plaques de 8 : 9 plaques pleines ; « 72 ÷ 8 = 9, reste 0 ». | Ce matin, soixante-douze petits pains. Par plaques de huit : neuf plaques pleines, et il ne reste rien. Soixante-douze divisé par huit, neuf, reste zéro. |
| 02-diviseur | « 8 est un diviseur de 72 » ; « 8 × 9 = 72 » ; « 9 » s'éclaire : « 9 aussi ». | Huit est donc un diviseur de soixante-douze. Et comme huit fois neuf font soixante-douze, neuf aussi est un diviseur de soixante-douze : le quotient en est un, lui aussi ! |
| 03-reste | Par plaques de 7 : 10 plaques pleines, et 2 petits pains seuls ; « 72 ÷ 7 = 10, reste 2 » ; « 7 n'est pas un diviseur de 72 ». | Par plaques de sept ? Dix plaques pleines, et deux petits pains tout seuls. Il reste deux : sept n'est pas un diviseur de soixante-douze. |
| 04-question | Le lendemain : « 84 petits pains » ; « plaques toutes pleines ». Choix A « 8 », B « 9 », C « 7 ». | Question ! Le lendemain, Enzo roule quatre-vingt-quatre petits pains. Avec quelles plaques seront-elles toutes pleines ? Des plaques de… A : huit. B : neuf. C : sept. Mets pause, et choisis ! |
| 04b-reponse | « 7 × 12 = 84 » : 12 plaques de 7, toutes pleines ; sous A : « 84 ÷ 8 = 10, reste 4 » ; sous B : « 84 ÷ 9 = 9, reste 3 » ; le choix C s'éclaire. | Réponse C ! Sept fois douze, quatre-vingt-quatre : douze plaques de sept, toutes pleines. Par huit, il resterait quatre petits pains. Par neuf, il en resterait trois. |
| 05-question | À midi : 8 grandes pizzas, chacune coupée en 12 parts ; « 96 parts » ; « 96 ÷ 8 = 12, reste 0 ». Choix A « 12 », B « 104 », C « 88 ». | Question ! À midi, Enzo coupe huit grandes pizzas, chacune en douze parts : quatre-vingt-seize parts. Huit est un diviseur de quatre-vingt-seize. Quel autre nombre en est un, à coup sûr ? A : douze. B : cent quatre. C : quatre-vingt-huit. Mets pause, et choisis ! |
| 05b-reponse | « 8 × 12 = 96 » ; « 96 ÷ 12 = 8, reste 0 » ; sous B : « 104 > 96 » ; sous C : « 96 ÷ 88 = 1, reste 8 » ; le choix A s'éclaire. | Réponse A ! Huit fois douze, quatre-vingt-seize : douze aussi est un diviseur. Cent quatre est plus grand que quatre-vingt-seize : impossible ! Et avec quatre-vingt-huit, il reste huit. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « la division tombe juste : reste 0 » ; « 72 ÷ 8 = 9, reste 0 : 8 est un diviseur de 72 » ; « 8 × 9 = 72 : 9 aussi ». | Un nombre est un diviseur d'un autre quand la division tombe juste, avec un reste de zéro. Et le quotient est un diviseur, lui aussi : huit fois neuf, soixante-douze. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les rangs de manchots »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une banquise ; Ti Margo, bonnet et doudoune, regarde une colonie de manchots au bord de l'eau ; « 54 manchots ». | Salut ! Je suis sur la banquise. Cinquante-quatre manchots vont plonger, en rangs tous complets. |
| 01-question | « 54 manchots » ; « rangs de combien ? ». Choix A « 8 », B « 9 », C « 5 ». | Question ! Des rangs de combien de manchots, pour qu'aucun ne reste seul ? A : huit. B : neuf. C : cinq. Mets pause, et choisis ! |
| 01b-reponse | « 9 × 6 = 54 » : 6 rangs de 9 ; sous A : « 54 ÷ 8 = 6, reste 6 » ; sous C : « 54 ÷ 5 = 10, reste 4 » ; le choix B s'éclaire. | Réponse B ! Neuf fois six, cinquante-quatre : six rangs de neuf, et aucun manchot seul. Par huit, six resteraient sur la glace. Par cinq, il en resterait quatre. |
| 02-commentaire | « 54 » ; « 4 est-il un diviseur de 54 ? ». | À toi : quatre est-il un diviseur de cinquante-quatre ? Oui ou non ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 03 — `entier_diviseurs_tous` — « Trouver tous les diviseurs d'un nombre »

### Paysage (≈ 1 min 30) — « Les dalles de l'étancheur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un toit plat ; Théo, genouillères et gants, pose des dalles carrées sur la terrasse ; une pile : « 24 dalles ». | Salut ! Théo est étancheur : il rend les toits plats bien étanches, pour que la pluie ne passe pas. Ici, il pose vingt-quatre dalles carrées, en un rectangle sans trou. |
| 01-rectangles | Les 24 dalles forment tour à tour 4 rectangles : « 1 × 24 », « 2 × 12 », « 3 × 8 », « 4 × 6 ». | Une rangée de vingt-quatre. Deux rangées de douze. Trois de huit. Quatre de six. Chaque rectangle donne deux diviseurs de vingt-quatre. |
| 02-paires | Les diviseurs se rangent par paires : « 1 – 24 », « 2 – 12 », « 3 – 8 », « 4 – 6 » ; puis la liste : « 1, 2, 3, 4, 6, 8, 12, 24 ». | Je range les diviseurs par paires : un et vingt-quatre, deux et douze, trois et huit, quatre et six. Vingt-quatre a huit diviseurs. |
| 03-arret | « 24 ÷ 5 = 4, reste 4 » barré ; « 6 × 4 = 4 × 6 : déjà vu, on s'arrête ». | Cinq ? Vingt-quatre divisé par cinq, il reste quatre : non. Et après quatre fois six, je retrouverais six fois quatre : la liste est complète. |
| 04-question | Une autre terrasse : « 28 dalles » ; la liste de Théo : « 1, 2, 4, 14, 28 » ; « il en manque un ». Choix A « 7 », B « 6 », C « 8 ». | Question ! Pour une terrasse de vingt-huit dalles, Théo écrit les diviseurs : un, deux, quatre, quatorze, vingt-huit. Il en a oublié un. Lequel ? A : sept. B : six. C : huit. Mets pause, et choisis ! |
| 04b-reponse | Les paires : « 1 – 28 », « 2 – 14 », « 4 – 7 » ; sous B : « 28 ÷ 6 = 4, reste 4 » ; sous C : « 28 ÷ 8 = 3, reste 4 » ; le choix A s'éclaire. | Réponse A ! Quatre fois sept, vingt-huit : quatre et sept vont ensemble. Les paires : un et vingt-huit, deux et quatorze, quatre et sept. Six et huit laissent un reste. |
| 05-question | Une petite terrasse : « 20 dalles » ; « combien de diviseurs ? ». Choix A « 4 », B « 6 », C « 5 ». | Question ! Une petite terrasse de vingt dalles. Combien de diviseurs a vingt ? A : quatre. B : six. C : cinq. Mets pause, et choisis ! |
| 05b-reponse | Les paires : « 1 – 20 », « 2 – 10 », « 4 – 5 » ; « 6 diviseurs » ; sous A : « 1 et 20 oubliés » ; sous C : « un diviseur oublié » ; le choix B s'éclaire. | Réponse B ! Les paires : un et vingt, deux et dix, quatre et cinq. Six diviseurs ! A oublie un et vingt, et C en oublie un. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je cherche les produits, dans l'ordre : 1 × 24, 2 × 12, 3 × 8, 4 × 6 » ; « 2. chaque produit donne deux diviseurs » ; « 3. 1 et le nombre lui-même sont toujours des diviseurs ». | Pour trouver tous les diviseurs, je cherche les produits, dans l'ordre : un fois vingt-quatre, deux fois douze, trois fois huit, quatre fois six. Chaque produit donne deux diviseurs. Et un et le nombre lui-même en font toujours partie. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les gymnastes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase ; Ti Margo, sifflet au cou, devant 16 gymnastes en justaucorps ; « 16 gymnastes ». | Salut ! Pour le spectacle du club, seize gymnastes doivent se placer en rangs tous égaux. |
| 01-question | « 16 gymnastes » ; « combien de façons ? » ; un seul rang de 16 et une seule file dessinés en petit. Choix A « 4 », B « 3 », C « 5 ». | Question ! Combien de façons de les ranger ? Un seul grand rang de seize, ça compte aussi ! A : quatre. B : trois. C : cinq. Mets pause, et choisis ! |
| 01b-reponse | Les paires : « 1 – 16 », « 2 – 8 », « 4 – 4 » ; « 1, 2, 4, 8, 16 » ; sous A : « un diviseur oublié » ; sous B : « 1 et 16 oubliés » ; le choix C s'éclaire. | Réponse C ! Un et seize, deux et huit, quatre et quatre. Un, deux, quatre, huit, seize : cinq façons ! B oublie un et seize, et A en oublie un. |
| 02-commentaire | « et avec 18 gymnastes ? ». | À toi : avec dix-huit gymnastes, combien de façons ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 04 — `entier_diviseurs_communs` — « Trouver les diviseurs communs de deux nombres »

### Paysage (≈ 1 min 30) — « Les trousses de l'ambulancière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le garage des ambulances ; Léa, en uniforme, prépare des trousses de secours sur une table ; « 12 bandes », « 18 compresses ». | Salut ! Léa est ambulancière : elle transporte les blessés et les malades. Avant de partir, elle prépare des trousses de secours toutes pareilles, sans rien laisser sur la table. |
| 01-listes | « diviseurs de 12 : 1, 2, 3, 4, 6, 12 » ; « diviseurs de 18 : 1, 2, 3, 6, 9, 18 ». | Douze bandes, dix-huit compresses. Le nombre de trousses doit diviser les deux. Les diviseurs de douze : un, deux, trois, quatre, six, douze. Ceux de dix-huit : un, deux, trois, six, neuf, dix-huit. |
| 02-communs | Les nombres présents dans les deux listes s'entourent : « 1, 2, 3, 6 » ; « diviseurs communs ». | Les nombres qui sont dans les deux listes : un, deux, trois, six. Ce sont les diviseurs communs de douze et de dix-huit. |
| 03-plus-grand | « 6 trousses » : dans chacune, « 2 bandes » et « 3 compresses » ; « 12 ÷ 6 = 2 », « 18 ÷ 6 = 3 ». | Le plus grand, six : Léa peut faire six trousses, avec deux bandes et trois compresses dans chacune. |
| 04-question | « 12 bandes », « 18 compresses » ; « moins de trousses, sans reste ». Choix A « 4 », B « 9 », C « 3 ». | Question ! Avec ces douze bandes et ces dix-huit compresses, Léa veut moins de trousses, mais plus grosses. Combien peut-elle en faire, sans reste ? A : quatre. B : neuf. C : trois. Mets pause, et choisis ! |
| 04b-reponse | « 3 : dans les deux listes » ; « 12 ÷ 3 = 4 », « 18 ÷ 3 = 6 » ; sous A : « 18 ÷ 4 = 4, reste 2 » ; sous B : « 12 ÷ 9 = 1, reste 3 » ; le choix C s'éclaire. | Réponse C ! Trois est dans les deux listes : trois trousses, de quatre bandes et six compresses. Quatre divise douze, mais pas dix-huit. Neuf divise dix-huit, mais pas douze. |
| 05-question | Une autre ambulance : « 20 pansements », « 30 paires de gants » ; « le plus de trousses possible ». Choix A « 15 », B « 10 », C « 50 ». | Question ! Pour une autre ambulance : vingt pansements et trente paires de gants. Combien de trousses identiques, au plus ? A : quinze. B : dix. C : cinquante. Mets pause, et choisis ! |
| 05b-reponse | « 20 : 1, 2, 4, 5, 10, 20 » ; « 30 : 1, 2, 3, 5, 6, 10, 15, 30 » ; communs « 1, 2, 5, 10 » ; « 10 trousses : 2 pansements et 3 paires de gants » ; sous A : « 15 ne divise pas 20 » ; sous C : « 20 + 30 » ; le choix B s'éclaire. | Réponse B ! Les diviseurs communs de vingt et de trente : un, deux, cinq, dix. Le plus grand, dix : dix trousses, de deux pansements et trois paires de gants. Quinze ne divise pas vingt, et C ajoute les deux nombres ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. j'écris les diviseurs de chaque nombre » ; « 2. je garde ceux des deux listes : les diviseurs communs » ; « 3. le plus grand donne le plus de lots ». | J'écris les diviseurs de chaque nombre, et je garde ceux qui sont dans les deux listes : ce sont les diviseurs communs. Le plus grand donne le plus de lots identiques. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les kits de basket »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de basket ; Ti Margo, casquette de coach ; « 12 ballons », « 16 chasubles ». | Salut ! J'ai douze ballons et seize chasubles pour mes équipes de basket. Je veux des kits tous pareils, sans rien laisser au vestiaire. |
| 01-question | « 12 ballons », « 16 chasubles » ; « combien de kits, au plus ? ». Choix A « 4 », B « 2 », C « 8 ». | Question ! Combien de kits, au plus ? A : quatre. B : deux. C : huit. Mets pause, et choisis ! |
| 01b-reponse | « 12 : 1, 2, 3, 4, 6, 12 » ; « 16 : 1, 2, 4, 8, 16 » ; communs « 1, 2, 4 » ; « 4 kits : 3 ballons et 4 chasubles » ; sous B : « possible, mais pas le plus » ; sous C : « 8 ne divise pas 12 » ; le choix A s'éclaire. | Réponse A ! Les diviseurs communs : un, deux, quatre. Le plus grand, quatre : quatre kits, de trois ballons et quatre chasubles. B marche, mais ce n'est pas le plus. Et huit ne divise pas douze ! |
| 02-commentaire | « 18 ballons », « 24 chasubles » ; « combien de kits, au plus ? ». | À toi : avec dix-huit ballons et vingt-quatre chasubles, combien de kits au plus ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 05 — `entier_multiples_communs` — « Trouver des multiples communs de deux nombres »

### Paysage (≈ 1 min 30) — « Les deux lignes du conducteur de bus »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La gare des bus, tôt le matin ; Samir, chemise bleue, au volant de son bus rouge ; à côté, un bus vert ; une horloge « 7 h 00 ». | Salut ! Samir est conducteur de bus. Tous les matins, à sept heures pile, sa ligne rouge et la ligne verte partent ensemble de la gare. |
| 01-sauts | Une droite du temps, en minutes : sauts rouges « 6 », « 12 », « 18 », « 24 » ; sauts verts « 8 », « 16 », « 24 ». | Un bus rouge part toutes les six minutes : six, douze, dix-huit, vingt-quatre. Un bus vert, toutes les huit minutes : huit, seize, vingt-quatre. |
| 02-rencontre | « 24 » entouré en rouge et en vert ; « 24 = 6 × 4 = 8 × 3 » ; l'horloge « 7 h 24 ». | Vingt-quatre est dans les deux tables : c'est un multiple commun de six et de huit. Les deux bus repartent ensemble à sept heures vingt-quatre. |
| 03-methode | Dans la table du plus grand : « 8 ? non », « 16 ? non », « 24 ? oui : 24 = 6 × 4 ». | Pour le trouver vite, j'avance dans la table du plus grand, huit : huit, non ; seize, non ; vingt-quatre, oui, il est dans la table de six. C'est le premier multiple commun. |
| 04-question | Deux autres lignes, ensemble à 7 h 00 : « bleue : toutes les 4 min », « jaune : toutes les 10 min ». Choix A « 20 », B « 40 », C « 14 ». | Question ! Deux autres lignes partent ensemble à sept heures : la bleue toutes les quatre minutes, la jaune toutes les dix minutes. Après combien de minutes repartent-elles ensemble ? A : vingt. B : quarante. C : quatorze. Mets pause, et choisis ! |
| 04b-reponse | « 10 ? non », « 20 ? oui : 20 = 4 × 5 » ; sous B : « 4 × 10 : commun, mais pas le premier » ; sous C : « 4 + 10 » ; le choix A s'éclaire. | Réponse A ! J'avance dans la table de dix : dix, pas dans la table de quatre ; vingt, oui ! Quatre fois cinq, vingt minutes. B est aussi un multiple commun, mais pas le premier, et C ajoute les deux nombres. |
| 05-question | Lignes rouge (6 min) et verte (8 min) ; « ensemble à 7 h 24 » ; « et la fois d'après ? ». Choix A « 7 h 32 », B « 7 h 30 », C « 7 h 48 ». | Question ! Après sept heures vingt-quatre, quand les lignes rouge et verte repartent-elles encore ensemble ? A : sept heures trente-deux. B : sept heures trente. C : sept heures quarante-huit. Mets pause, et choisis ! |
| 05b-reponse | « 24 × 2 = 48 » ; « 48 = 6 × 8 = 8 × 6 » ; l'horloge « 7 h 48 » ; sous A : « 7 h 32 : seulement le vert » ; sous B : « 7 h 30 : seulement le rouge » ; le choix C s'éclaire. | Réponse C ! Le multiple commun suivant, c'est deux fois vingt-quatre, quarante-huit : sept heures quarante-huit. À sept heures trente-deux, seul le bus vert part. À sept heures trente, seul le rouge. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. j'avance dans la table du plus grand » ; « 2. je m'arrête au premier nombre de l'autre table : 24 » ; « 3. les suivants : 24 × 2 = 48, 24 × 3 = 72 ». | Pour le premier multiple commun, j'avance dans la table du plus grand, jusqu'à tomber dans l'autre table : vingt-quatre. Pour les suivants, je multiplie : quarante-huit, soixante-douze. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les tours de piste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste d'athlétisme ; Ti Margo, short et baskets, et son amie Lina sur la ligne de départ ; « Ti Margo : 1 tour en 4 min », « Lina : 1 tour en 6 min ». | Salut ! Je fais un tour de piste en quatre minutes. Mon amie Lina, en six minutes. On part ensemble de la ligne. |
| 01-question | « 4 min » et « 6 min » ; « de nouveau ensemble sur la ligne ? ». Choix A « 24 », B « 12 », C « 18 ». | Question ! Après combien de minutes repasserons-nous ensemble sur la ligne ? A : vingt-quatre. B : douze. C : dix-huit. Mets pause, et choisis ! |
| 01b-reponse | « 6 ? non », « 12 ? oui : 12 = 4 × 3 » ; sous A : « 4 × 6 : pas le premier » ; sous C : « 18 n'est pas dans la table de 4 » ; le choix B s'éclaire. | Réponse B ! Dans la table de six : six, pas dans la table de quatre ; douze, oui ! Quatre fois trois, douze minutes. A n'est pas le premier rendez-vous, et dix-huit n'est pas dans la table de quatre. |
| 02-commentaire | « et le rendez-vous d'après ? ». | À toi : après combien de minutes se retrouve-t-on encore une fois sur la ligne ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 06 — `fraction_encadrer` — « Encadrer une fraction entre deux entiers »

### Paysage (≈ 1 min 30) — « Les seaux de la vachère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une étable au petit matin ; Maud, bottes et salopette, trait une vache ; des seaux de lait, des bidons vides. | Salut ! Maud est vachère : elle soigne ses vaches, et elle les trait chaque matin. Il faut quatre seaux de lait pour remplir un bidon. |
| 01-fraction | « 1 seau = 1/4 de bidon » ; 17 seaux alignés ; « 17/4 de bidon ». | Un seau, c'est donc un quart de bidon. Aujourd'hui, Maud a rempli dix-sept seaux : dix-sept quarts de bidon. |
| 02-bidons | Les seaux se vident quatre par quatre : 4 bidons pleins, 1 seau en plus ; « 17 ÷ 4 = 4, reste 1 » ; « 17/4 = 4 + 1/4 ». | Je vide les seaux quatre par quatre : quatre bidons pleins, et il reste un seau. Dix-sept divisé par quatre, quatre, reste un. Dix-sept quarts, c'est quatre plus un quart. |
| 03-encadrer | Une droite graduée de 0 à 6, en quarts ; 17/4 juste après 4 ; « 4 < 17/4 < 5 ». | Sur la droite graduée, dix-sept quarts est entre quatre et cinq : plus de quatre bidons, mais pas encore cinq. Quatre est plus petit que dix-sept quarts, plus petit que cinq. |
| 04-question | « 23 seaux = 23/4 de bidon » ; « entre quels entiers ? ». Choix A « 23 et 24 », B « 5 et 6 », C « 6 et 7 ». | Question ! Le lendemain, Maud remplit vingt-trois seaux : vingt-trois quarts de bidon. Entre quels entiers ? A : vingt-trois et vingt-quatre. B : cinq et six. C : six et sept. Mets pause, et choisis ! |
| 04b-reponse | « 23 ÷ 4 = 5, reste 3 » ; « 23/4 = 5 + 3/4 » ; « 5 < 23/4 < 6 » ; sous A : « des seaux, pas des bidons » ; sous C : « 6 bidons = 24 seaux : 23, c'est moins » ; le choix B s'éclaire. | Réponse B ! Vingt-trois divisé par quatre, cinq, reste trois : cinq bidons pleins, et trois quarts. A compte les seaux comme des bidons. Et C compte un bidon de trop : six bidons, ce serait vingt-quatre seaux ! |
| 05-question | Des grands pots d'un demi-bidon : « 1 pot = 1/2 bidon » ; « 9 pots = 9/2 de bidon ». Choix A « 4 et 5 », B « 9 et 10 », C « 2 et 3 ». | Question ! Le soir, Maud remplit de grands pots d'un demi-bidon. Elle en remplit neuf : neuf demis. Entre quels entiers ? A : quatre et cinq. B : neuf et dix. C : deux et trois. Mets pause, et choisis ! |
| 05b-reponse | « 9 ÷ 2 = 4, reste 1 » ; « 9/2 = 4 + 1/2 » ; « 4 < 9/2 < 5 » ; sous B : « 9 demis, pas 9 bidons » ; sous C : « le 2 est le dénominateur » ; le choix A s'éclaire. | Réponse A ! Neuf divisé par deux, quatre, reste un : neuf demis, c'est quatre bidons et demi. B prend les demis pour des bidons entiers, et C regarde le dénominateur ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 17/4 : 17 ÷ 4 = 4, reste 1 » ; « 17/4 = 4 + 1/4 » ; « 4 < 17/4 < 5 ». | Pour encadrer une fraction entre deux entiers, je divise le numérateur par le dénominateur : dix-sept divisé par quatre, quatre, reste un. Dix-sept quarts est entre quatre et cinq. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La tortue géante »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une prairie ; Ti Margo accroupi à côté d'une tortue géante qui avance lentement ; « 1 pas = 1/3 de mètre ». | Salut ! Je marche à côté d'une tortue géante. À chaque pas, elle avance d'un tiers de mètre. |
| 01-question | « 14 pas = 14/3 m » ; « entre quels nombres de mètres ? ». Choix A « 14 et 15 », B « 3 et 4 », C « 4 et 5 ». | Question ! Elle fait quatorze pas : quatorze tiers de mètre. Entre quels nombres de mètres ? A : quatorze et quinze. B : trois et quatre. C : quatre et cinq. Mets pause, et choisis ! |
| 01b-reponse | « 14 ÷ 3 = 4, reste 2 » ; « 14/3 = 4 + 2/3 » ; « 4 < 14/3 < 5 » ; sous A : « des pas, pas des mètres » ; sous B : « un mètre oublié » ; le choix C s'éclaire. | Réponse C ! Quatorze divisé par trois, quatre, reste deux : quatre mètres et deux tiers. A compte les pas, et B oublie un mètre ! |
| 02-commentaire | « 20 pas = 20/3 m » ; « entre quels nombres de mètres ? ». | À toi : en vingt pas, entre quels nombres de mètres est la tortue ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 07 — `fraction_additionner` — « Additionner et soustraire des fractions »

### Paysage (≈ 1 min 30) — « La grimpe de l'arboriste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand platane ; Inès, casque, baudrier et cordes, grimpe le long du tronc ; une petite scie à la ceinture. | Salut ! Inès est arboriste-grimpeuse : elle soigne les grands arbres, et coupe les branches malades, tout là-haut. Elle grimpe avec des cordes. |
| 01-moitie | Le tronc partagé en 8 parts égales ; Inès monte d'abord « 1/2 » de la hauteur ; « 1/2 = 4/8 ». | L'arbre est partagé en huit parts égales. Inès monte d'abord la moitié : un demi, c'est quatre huitièmes. |
| 02-ajouter | Elle monte encore « 3/8 » ; « 4/8 + 3/8 = 7/8 ». | Puis elle monte encore trois huitièmes. Quatre huitièmes plus trois huitièmes, sept huitièmes : comme quatre pommes plus trois pommes. |
| 03-denominateur | « 1/2 + 3/8 = 4/10 » barré en rouge ; « le dénominateur dit la taille des parts : il ne s'ajoute pas ». | Attention : on n'ajoute jamais les dénominateurs ! Le huit dit la taille des parts. Il faut d'abord des parts de même taille. |
| 04-question | Un autre arbre, en huitièmes : « 3/4 du tronc, puis encore 1/8 ». Choix A « 4/8 », B « 4/12 », C « 7/8 ». | Question ! Sur un autre arbre, Inès monte trois quarts du tronc, puis encore un huitième. Où est-elle ? A : quatre huitièmes. B : quatre douzièmes. C : sept huitièmes. Mets pause, et choisis ! |
| 04b-reponse | « 3/4 = 6/8 » ; « 6/8 + 1/8 = 7/8 » ; sous A : « quarts et huitièmes mélangés » ; sous B : « dénominateurs ajoutés » ; le choix C s'éclaire. | Réponse C ! Trois quarts, c'est six huitièmes. Six huitièmes plus un huitième, sept huitièmes. A ajoute des quarts et des huitièmes comme s'ils étaient pareils, et B ajoute les dénominateurs ! |
| 05-question | Les branches à couper, en douzièmes : « reste : 5/6 » ; « coupé avant midi : 1/12 ». Choix A « 4/6 », B « 9/12 », C « 4/12 ». | Question ! Le matin, il reste cinq sixièmes des branches à couper. Inès en coupe un douzième avant midi. Quelle fraction reste à couper ? A : quatre sixièmes. B : neuf douzièmes. C : quatre douzièmes. Mets pause, et choisis ! |
| 05b-reponse | « 5/6 = 10/12 » ; « 10/12 − 1/12 = 9/12 » ; sous A et C : « sixièmes et douzièmes mélangés » ; le choix B s'éclaire. | Réponse B ! Cinq sixièmes, c'est dix douzièmes. Dix douzièmes moins un douzième, neuf douzièmes. A et C mélangent les sixièmes et les douzièmes : il faut d'abord des parts de même taille ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. des parts de même taille : 3/4 = 6/8 » ; « 2. j'ajoute les numérateurs : 6/8 + 1/8 = 7/8 » ; « 3. le dénominateur ne s'ajoute jamais ». | Pour ajouter ou soustraire des fractions, je prends des parts de même taille : trois quarts, c'est six huitièmes. Puis j'ajoute les numérateurs : sept huitièmes. Le dénominateur ne s'ajoute jamais. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le kayak »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rivière ; Ti Margo dans un kayak jaune, pagaie en main ; « 3/4 km », puis « 3/8 km ». | Salut ! Je descends la rivière en kayak. Je pagaie trois quarts de kilomètre, puis encore trois huitièmes. |
| 01-question | « 3/4 km + 3/8 km » ; « en tout ? ». Choix A « 9/8 », B « 6/12 », C « 6/8 ». | Question ! Combien de kilomètres en tout ? A : neuf huitièmes. B : six douzièmes. C : six huitièmes. Mets pause, et choisis ! |
| 01b-reponse | « 3/4 = 6/8 » ; « 6/8 + 3/8 = 9/8 » ; sous B : « dénominateurs ajoutés » ; sous C : « 3/4 pas changé en huitièmes » ; le choix A s'éclaire. | Réponse A ! Trois quarts, c'est six huitièmes. Six huitièmes plus trois huitièmes : neuf huitièmes de kilomètre ! B ajoute les dénominateurs, et C oublie de changer les quarts en huitièmes. |
| 02-commentaire | « 9/8 km : plus ou moins de 1 km ? ». | À toi : neuf huitièmes de kilomètre, c'est plus ou moins d'un kilomètre ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 08 — `fraction_produit_entier` — « Multiplier une fraction par un entier »

### Paysage (≈ 1 min 30) — « Les shampoings de la toiletteuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon de toilettage ; Jade, tablier imperméable, lave un gros chien dans une baignoire ; des flacons de shampoing ; « 1 gros chien : 2/5 de flacon ». | Salut ! Jade est toiletteuse : elle lave, sèche et coiffe les chiens. Pour un gros chien, elle utilise deux cinquièmes d'un flacon de shampoing. |
| 01-repeter | 3 gros chiens ; « 2/5 + 2/5 + 2/5 = 6/5 ». | Ce matin, trois gros chiens. Deux cinquièmes plus deux cinquièmes plus deux cinquièmes : six cinquièmes de flacon. |
| 02-produit | « 3 × 2/5 = 6/5 » ; « 3 × 2 = 6 » au numérateur ; le « 5 » reste, entouré. | Trois fois deux cinquièmes, c'est six cinquièmes. Je multiplie le numérateur : trois fois deux, six. Le dénominateur ne bouge pas : ce sont toujours des cinquièmes. |
| 03-plus-dun | Deux flacons dessinés en cinquièmes : le premier vidé (5/5), un cinquième du second ; « 6/5 = 1 + 1/5 ». | Six cinquièmes, c'est un flacon entier, plus un cinquième du suivant. |
| 04-question | « 1 caniche : 3/8 de flacon » ; « 5 caniches ». Choix A « 15/8 », B « 15/40 », C « 8/8 ». | Question ! Pour un caniche, Jade utilise trois huitièmes de flacon. Elle lave cinq caniches. Combien de flacons en tout ? A : quinze huitièmes. B : quinze quarantièmes. C : huit huitièmes. Mets pause, et choisis ! |
| 04b-reponse | « 5 × 3/8 = 15/8 » ; « 3/8 + 3/8 + 3/8 + 3/8 + 3/8 » ; sous B : « dénominateur multiplié » ; sous C : « 3 + 5 » ; le choix A s'éclaire. | Réponse A ! Cinq fois trois huitièmes : cinq fois trois, quinze, et toujours des huitièmes. Quinze huitièmes ! B multiplie aussi le dénominateur, et C ajoute cinq à trois ! |
| 05-question | « 4 chats à poils longs » ; « 2/5 de flacon chacun ». Choix A « 6/5 », B « 8/20 », C « 8/5 ». | Question ! L'après-midi, quatre chats à poils longs, avec deux cinquièmes de flacon chacun. Combien de flacons en tout ? A : six cinquièmes. B : huit vingtièmes. C : huit cinquièmes. Mets pause, et choisis ! |
| 05b-reponse | « 4 × 2/5 = 8/5 » ; sous A : « 4 + 2 » ; sous B : « dénominateur multiplié » ; le choix C s'éclaire. | Réponse C ! Quatre fois deux, huit : huit cinquièmes. Le dénominateur reste cinq. A ajoute quatre à deux, et B multiplie le dénominateur ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 3 × 2/5 = 2/5 + 2/5 + 2/5 » ; « = 6/5 : je multiplie le numérateur » ; « le dénominateur ne bouge pas ». | Multiplier une fraction par un entier, c'est l'ajouter plusieurs fois. Trois fois deux cinquièmes, six cinquièmes : je multiplie le numérateur, et le dénominateur ne bouge pas. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le relais »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste ; quatre coureurs, dont Ti Margo, un témoin à la main ; « chacun : 3/4 de tour ». | Salut ! Dans notre relais, nous sommes quatre. Chacun court trois quarts de tour de piste. |
| 01-question | « 4 × 3/4 » ; « combien de tours en tout ? ». Choix A « 12/16 », B « 12/4 », C « 7/4 ». | Question ! Combien de tours en tout ? A : douze seizièmes. B : douze quarts. C : sept quarts. Mets pause, et choisis ! |
| 01b-reponse | « 4 × 3/4 = 12/4 » ; « 12/4 = 3 tours » ; sous A : « dénominateur multiplié » ; sous C : « 4 + 3 » ; le choix B s'éclaire. | Réponse B ! Quatre fois trois quarts, douze quarts : trois tours entiers ! A multiplie aussi le dénominateur, et C ajoute quatre à trois. |
| 02-commentaire | « 6 coureurs » ; « combien de quarts de tour ? ». | À toi : avec six coureurs, combien de quarts de tour en tout ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 09 — `fraction_quantite` — « Prendre une fraction d'une quantité »

### Paysage (≈ 1 min 30) — « Le camion de l'éboueur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rue, tôt le matin ; Bruno, gilet orange, accroché à l'arrière du camion-benne, charge des sacs ; « 40 sacs » ; « 3/8 : du tri ». | Salut ! Bruno est éboueur : chaque matin, il ramasse les sacs de la ville. Ce matin, quarante sacs. Les trois huitièmes sont des sacs de tri, à recycler. |
| 01-partager | Les 40 sacs se rangent en 8 tas égaux de 5 ; « 40 ÷ 8 = 5 ». | D'abord, je partage en huit parts égales. Quarante divisé par huit, cinq sacs par part. |
| 02-prendre | 3 tas sur 8 deviennent jaunes ; « 3 × 5 = 15 » ; « 3/8 de 40 = 15 ». | Puis je prends trois parts : trois fois cinq, quinze. Trois huitièmes de quarante sacs, c'est quinze sacs de tri. |
| 03-ordre | « 1. je partage : le dénominateur » ; « 2. je prends : le numérateur ». | Le dénominateur dit en combien de parts je partage. Le numérateur dit combien de parts je prends. |
| 04-question | Le centre de tri : « 60 kg de déchets » ; « 2/5 : du verre ». Choix A « 12 kg », B « 30 kg », C « 24 kg ». | Question ! Au centre de tri, sur soixante kilos de déchets, deux cinquièmes sont du verre. Combien de kilos de verre ? A : douze kilos. B : trente kilos. C : vingt-quatre kilos. Mets pause, et choisis ! |
| 04b-reponse | « 60 ÷ 5 = 12 » ; « 2 × 12 = 24 » ; sous A : « une seule part » ; sous B : « 60 ÷ 2 » ; le choix C s'éclaire. | Réponse C ! Soixante divisé par cinq, douze kilos par part. Deux parts : vingt-quatre kilos. A ne prend qu'une part, et B divise par deux au lieu de cinq ! |
| 05-question | « 500 kg dans le camion » ; « 3/10 : du carton » ; « dans quel ordre ? ». Choix A « 500 ÷ 3, puis × 10 », B « 500 ÷ 10, puis × 3 », C « 500 − 3, puis ÷ 10 ». | Question ! Le camion transporte cinq cents kilos ; trois dixièmes sont du carton. Comment trouver ces kilos ? A : cinq cents divisé par trois, puis fois dix. B : cinq cents divisé par dix, puis fois trois. C : cinq cents moins trois, puis divisé par dix. Mets pause, et choisis ! |
| 05b-reponse | « 500 ÷ 10 = 50 » ; « 3 × 50 = 150 kg » ; sous A : « les deux nombres échangés » ; sous C : « on n'enlève pas 3 » ; le choix B s'éclaire. | Réponse B ! Je partage en dix : cinq cents divisé par dix, cinquante. Puis je prends trois parts : cent cinquante kilos de carton. A échange les deux nombres, et C enlève trois au lieu de partager ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 3/8 de 40 » ; « 1. je partage : 40 ÷ 8 = 5 » ; « 2. je prends : 3 × 5 = 15 ». | Pour prendre une fraction d'une quantité, je partage d'abord par le dénominateur, puis je prends autant de parts que dit le numérateur. Trois huitièmes de quarante : quarante divisé par huit, cinq ; trois fois cinq, quinze. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les pailles-en-queue »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une falaise au-dessus de la mer, à La Réunion ; Ti Margo, jumelles en main ; des oiseaux blancs à longue queue fine tournoient ; « 32 oiseaux » ; « 3/4 : des adultes ». | Salut ! À La Réunion, je compte les pailles-en-queue, ces oiseaux blancs à longue queue. Trente-deux au-dessus de la falaise ! Les trois quarts sont des adultes. |
| 01-question | « 3/4 de 32 » ; « combien d'adultes ? ». Choix A « 24 », B « 8 », C « 29 ». | Question ! Combien d'adultes ? A : vingt-quatre. B : huit. C : vingt-neuf. Mets pause, et choisis ! |
| 01b-reponse | « 32 ÷ 4 = 8 » ; « 3 × 8 = 24 » ; sous B : « une seule part » ; sous C : « 32 − 3 » ; le choix A s'éclaire. | Réponse A ! Trente-deux divisé par quatre, huit oiseaux par part. Trois parts : vingt-quatre adultes. B ne prend qu'une part, et C enlève trois ! |
| 02-commentaire | « et combien de jeunes ? ». | À toi : combien de jeunes pailles-en-queue au-dessus de la falaise ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
