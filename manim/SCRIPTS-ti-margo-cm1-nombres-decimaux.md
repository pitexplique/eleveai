# Ti Margo : fin du CM1, lot 1, nombres entiers, fractions et nombres décimaux (16 micros), paysage + short, 16/12/2026

Décision de Frédéric (16/12) : « on lance le lot suivant » : après le CE2, fini le 16/12, on attaque le CM1 (plan : `manim/REPRISE-ti-margo-cm1-fin.md`).
Ce lot 1 couvre les 3 micros d'entiers sans vidéo (`entier_droite`, `entier_diviseur`, `entier_encadrer`), les 2 micros de fractions sans vidéo
(`fraction_additionner`, `fraction_mixte_regrouper`) et les 11 micros de nombres décimaux sans vidéo (`decimal_lire`, `decimal_fraction`,
`decimal_valeur_chiffre`, `decimal_comparer`, `decimal_ordonner`, `decimal_arrondir`, `decimal_somme_fractions`, `fraction_decimale_comparer`,
`decimal_puissance_dix`, `decimal_ajouter_dixiemes`, `decimal_defi`), dans l'ordre de `lib/tutor-v4/knowledge/maths/cm1/microSkills.ts`.
Modèle suivi : le lot 6 du CE2 (`SCRIPTS-ti-margo-ce2-reperage-symetrie-algo.md`) ; périmètre et pièges des banques du coach
(`lib/tutor-v4/questionBank/cm1/maths/nombres-entiers-trous.bank.ts`, `fractions-decimaux-trous.bank.ts`, `decimaux.bank.ts`).
Ce que le CM1 a déjà en vidéo (Manim : entiers lire, comparer, décomposer, arrondir, multiple ; fractions lire → supérieure à 1 ;
`decimal_droite`) n'est pas refait.

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL, et la question
  vient de son travail : conducteur d'engins, céramiste, imprimeur, modiste, torréfacteur, grutière, verrier, bouchère, scaphandrier, cordière,
  marbrier, doreuse, sellier, tôlière, charcutier, bagagiste. 8 femmes, 8 hommes.
  Aucun métier déjà pris dans un script Ti Margo : contrôlé le 16/12 par grep -i sur le TEXTE ENTIER des `manim/SCRIPTS-ti-margo-*.md`
  (racines « conducteur d'engins », céramist, imprimeu, modist, torréfact, grutier, verrier, boucher, scaphandri, cordier, marbrier, doreu,
  sellier, tôlier, charcuti, bagagist), 0 occurrence pour chacun. Écartés car déjà pris : potier, vitrier, couturière, menuisier, fromagère,
  horloger, chocolatière, pâtissier, maçon, boulangère. Aucun lieu nommé dans les paysages.
- Les shorts partent du sport (semi-marathon, tournoi de foot, finale au stade, piste d'athlétisme, mi-temps, 100 mètres, lancer du poids,
  balade à vélo, course en forêt, saut à la perche, saut en longueur) ou de la nature (crocodile, grenouille, escargots, girafe et autruche,
  baleine à bosse). Une seule touche réunionnaise sur les 32 vidéos (règle des ≈ 4 %) : les baleines à bosse qui viennent près de La Réunion
  chaque hiver (short 12).
- Périmètre (banques du coach, BO du CM1) : entiers jusqu'à 99 999 ; une droite graduée = trouver le pas (écart entre deux nombres écrits ÷
  nombre de petits espaces) ; un diviseur = la division tombe juste, reste 0 ; encadrer à la dizaine, à la centaine, au millier ; intercaler.
  Fractions de même dénominateur seulement ; « 2 + 3/4 = 11/4 » (jamais le mot « fraction mixte »). Décimaux : dixièmes et centièmes
  SEULEMENT (pas de millièmes) ; arrondir à l'unité ; × et ÷ par 10, 100, 1 000 par glissement des chiffres (jamais « on ajoute un zéro »,
  jamais « on déplace la virgule ») ; 10 dixièmes = 1 unité, 10 centièmes = 1 dixième.
- À l'écran : le tableau « unités · dixièmes · centièmes » (avec « dizaines » quand il faut), grand, chaque chiffre dans sa case ; la virgule
  en couleur vive ; les virgules alignées quand on compare ; les droites graduées grandes, nombres écrits gros, petites graduations nettes ;
  les fractions écrites « 3/8 » en écriture empilée, gros chiffres.
- Les pièges suivent les indices du coach : une graduation vaut 1 (ou 100) au lieu du pas ; le reste oublié ; l'encadrement à la dizaine pris
  pour celui à la centaine ; « juste après 4 000, c'est déjà trop » ; les dénominateurs ajoutés ; ajouter au lieu d'enlever ; l'entier oublié
  ou multiplié par le numérateur ; dixièmes et centièmes confondus ; le zéro qui garde la place oublié ; la virgule prise pour la barre de
  fraction ; « plus de chiffres = plus grand » ; « 25 > 8 donc 1,25 > 1,8 » ; couper au lieu d'arrondir ; le chiffre des dixièmes pris pour
  l'arrondi ; « 25/100 > 3/10 parce que 25 > 3 » ; coller un zéro au bout ; ajouter 10 au lieu de multiplier ; un rang de trop ;
  comparer l'arrondi au lieu du vrai nombre à une limite ; l'égalité prise pour « battu ».
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 48 questions, 16 A, 16 B, 16 C ;
  dans un épisode (paysage et short), jamais deux fois la même lettre ; les choix chiffrés ne sont jamais rangés dans l'ordre ;
  jamais deux choix de même texte (vérifié par script).
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit.
  Les signes « = », « + », « − », « × », « ÷ », « < », « > » à l'écran ; à la voix « égale », « plus », « moins », « fois », « divisé par »,
  « plus petit que », « plus grand que ». Les nombres décimaux sont dits « deux virgule soixante-quinze ».
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons du CE2 : le titre « Ce que tu as appris » ne mord pas sur l'ardoise ; le poing de Ti Margo ne touche pas le bord en fin de paysage ;
  le compteur reste visible ; les cartes de question coupées à la main, sans mot seul, « Mets pause, et choisis ! » entier ; les choix longs
  (phrases, rangements) sur deux lignes au plus, en grand ; les étiquettes à ≥ 15 px des figures et des cadres ; les réponses loin des cartes.

État : écrit le 16/12/2026, SOUMIS à Frédéric. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
16/12 : LOT 1 (01-08) « Go » de Frédéric sans retouche, socle 4a4faeffb. LOT 2 (09-16) montré en entier puis « Go lot 2 » sans retouche le même jour.
⚠ 16/12, nouveau découpage (consigne du chef d'orchestre avec Frédéric : lots de 8 à 12 micros, un lot à la fois) : ce fichier porte DEUX lots.
LOT 1 = épisodes 01-08 (entiers, fractions, `decimal_lire`, `decimal_fraction`, `decimal_valeur_chiffre`), séries `margo-nd-cm1[-paysage]`,
YouTube 20/08 → 27/08/2028 : c'est lui qui attend le « go ». LOT 2 = épisodes 09-16 (décimaux, suite), séries `margo-de-cm1[-paysage]`,
YouTube 28/08 → 04/09/2028 : voix déjà écrites, produites seulement après le lot 1. Chaque lot garde un tiers de A, B, C (24 questions :
8 A / 8 B / 8 C dans chacun, chaque épisode ayant A, B, C une fois).

Séries prévues : `margo-nd-cm1` (shorts) et `margo-nd-cm1-paysage` (libres le 16/12 : 0 occurrence dans le manifeste, videos-r2,
`dates-youtube-reservees.md` et `prototypes/ti-margo/films/`).
YouTube : une paire par jour, du 20/08/2028 au 04/09/2028 (réservé le 16/12 dans `dates-youtube-reservees.md` ; la dernière plage réservée finissait
au 19/08/2028).
Dossiers R2 prévus : `cm1/maths/ti-margo/<num>-cm1-<ep>/`, numéros 01 à 16 (aucun dossier `cm1/maths/ti-margo/` n'existe le 16/12).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 01 | `entier_droite` | droite-graduee | Les piquets du conducteur d'engins | Le semi-marathon | B, C · A | 20/08/2028 |
| 02 | `entier_diviseur` | diviseur | Les bols de la céramiste | Les équipes du tournoi | C, A · B | 21/08/2028 |
| 03 | `entier_encadrer` | encadrer | Les affiches de l'imprimeur | Les spectateurs du stade | A, B · C | 22/08/2028 |
| 04 | `fraction_additionner` | ajouter-fractions | Les rubans de la modiste | Les quarts de tour de piste | C, B · A | 23/08/2028 |
| 05 | `fraction_mixte_regrouper` | regrouper | Les boîtes du torréfacteur | Les quarts d'orange de la mi-temps | B, A · C | 24/08/2028 |
| 06 | `decimal_lire` | lire-decimal | L'écran de la grutière | Le crocodile du fleuve | A, C · B | 25/08/2028 |
| 07 | `decimal_fraction` | fraction-decimale | Les flacons du verrier | Les sauts de la grenouille | C, A · B | 26/08/2028 |
| 08 | `decimal_valeur_chiffre` | valeur-chiffre | La balance de la bouchère | Le chrono du 100 mètres | B, C · A | 27/08/2028 |
| 09 | `decimal_comparer` | comparer-decimaux | Les plongées du scaphandrier | Le lancer du poids | A, B · C | 28/08/2028 |
| 10 | `decimal_ordonner` | ranger-decimaux | Les cordes de la cordière | La course d'escargots | B, A · C | 29/08/2028 |
| 11 | `decimal_arrondir` | arrondir | Les plaques du marbrier | La girafe et l'autruche | C, B · A | 30/08/2028 |
| 12 | `decimal_somme_fractions` | somme-fractions | Les cadres de la doreuse | La baleine à bosse | A, C · B | 31/08/2028 |
| 13 | `fraction_decimale_comparer` | comparer-fractions | Les lanières du sellier | La gourde du cycliste | B, C · A | 01/09/2028 |
| 14 | `decimal_puissance_dix` | fois-10-100-1000 | Les tôles de la tôlière | Les foulées en forêt | C, A · B | 02/09/2028 |
| 15 | `decimal_ajouter_dixiemes` | ajouter-dixiemes | La balance du charcutier | La barre du saut à la perche | A, B · C | 03/09/2028 |
| 16 | `decimal_defi` | decimaux-defi | Les valises de la bagagiste | Le record du club | B, A · C | 04/09/2028 |

---

## 01 — `entier_droite` — « Placer un nombre entier sur une demi-droite graduée »

### Paysage (≈ 1 min 30) — « Les piquets du conducteur d'engins »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chantier de route neuve ; Karim, casque et gilet jaune, aux commandes d'un rouleau compresseur ; le long de la route, des piquets numérotés. | Salut ! Karim est conducteur d'engins : il construit une route neuve avec son rouleau compresseur. Le long du chantier, des piquets indiquent la distance en mètres. |
| 01-nombres | Le plan du chantier devient une demi-droite graduée : « 0 », « 1 000 », « 2 000 », « 3 000 » écrits en gros ; entre deux nombres écrits, 5 petits espaces. | Sur son plan, la route est une demi-droite graduée. On lit zéro, mille, deux mille, trois mille. Entre deux nombres écrits, il y a cinq petits espaces. |
| 02-pas | « 1 000 ÷ 5 = 200 » ; les petites graduations s'allument une à une entre 0 et 1 000 : « 200 », « 400 », « 600 », « 800 ». | Mille divisé par cinq, deux cents. Chaque petite graduation vaut deux cents : deux cents, quatre cents, six cents, huit cents. |
| 03-lire | Le rouleau compresseur sur la droite, 3 petites graduations après 2 000 ; « 2 000 + 3 × 200 = 2 600 ». | Le rouleau est ici. Je pars de deux mille, et j'avance de trois petites graduations : deux mille plus trois fois deux cents, deux mille six cents mètres. |
| 04-question | Un camion-citerne sur la droite, 2 petites graduations après 1 000. Choix A « 1 002 », B « 1 400 », C « 1 200 ». | Question ! Le camion-citerne de Karim est ici. Quel nombre repère-t-il ? A : mille deux. B : mille quatre cents. C : mille deux cents. Mets pause, et choisis ! |
| 04b-reponse | « 1 000 + 2 × 200 = 1 400 » ; sous A : « 1 graduation ≠ 1 » ; sous C : « 1 graduation ≠ 100 » ; le choix B s'éclaire. | Réponse B ! Je pars de mille, et j'avance de deux graduations de deux cents : mille quatre cents mètres. A compte un par graduation, et C compte cent : une graduation vaut deux cents ! |
| 05-question | Karim tient un piquet neuf : « 2 800 m » ; trois points sur la droite : A (en 1 800), B (en 3 600), C (en 2 800). | Question ! Karim doit planter un piquet à deux mille huit cents mètres. À quel point ? A, B, ou C ? Mets pause, et choisis ! |
| 05b-reponse | « 2 800 = 2 000 + 800 » ; « 800 = 4 × 200 » ; 4 petites graduations après 2 000 s'allument, le piquet se plante sur C ; sous B : « 8 graduations : comme si chacune valait 100 » ; sous A : « parti de 1 000 » ; le choix C s'éclaire. | Réponse C ! Deux mille huit cents, c'est deux mille plus huit cents. Et huit cents, c'est quatre fois deux cents : quatre graduations. B avance de huit graduations, comme si chacune valait cent. Et A est parti de mille ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je trouve le pas : 1 000 ÷ 5 = 200 » ; « 2. je pars du nombre écrit juste avant » ; « 3. j'avance de graduation en graduation ». | Sur une droite graduée, je trouve d'abord le pas : mille divisé par cinq, deux cents. Puis je pars du nombre écrit juste avant, et j'avance de graduation en graduation. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le semi-marathon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une course sur route ; Ti Margo, dossard et casquette, court au milieu des coureurs ; au-dessus, une banderole avec le parcours en demi-droite graduée, en mètres. | Salut ! Je cours un semi-marathon. Le parcours est dessiné sur une droite graduée, en mètres. |
| 01-question | La droite : « 0 », « 5 000 », « 10 000 », « 15 000 », « 20 000 » ; entre deux, 5 petits espaces ; Ti Margo sur la 3e petite graduation après 10 000. Choix A « 13 000 », B « 10 003 », C « 10 300 ». | Question ! Entre deux nombres écrits, il y a cinq petits espaces. Où suis-je ? A : treize mille mètres. B : dix mille trois mètres. C : dix mille trois cents mètres. Mets pause, et choisis ! |
| 01b-reponse | « 5 000 ÷ 5 = 1 000 » ; « 10 000 + 3 × 1 000 = 13 000 » ; sous B et C : « le pas oublié » ; le choix A s'éclaire. | Réponse A ! Cinq mille divisé par cinq : chaque graduation vaut mille. Dix mille plus trois fois mille : treize mille mètres ! B et C ont oublié de chercher le pas. |
| 02-commentaire | La droite ; un ravitaillement à « 18 000 » ; « combien de petites graduations après 15 000 ? ». | À toi : le ravitaillement est à dix-huit mille mètres. Combien de petites graduations après quinze mille ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 02 — `entier_diviseur` — « Savoir si un nombre est un diviseur d'un autre »

### Paysage (≈ 1 min 30) — « Les bols de la céramiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier ; Maëlle, tablier plein de terre, façonne un bol sur son tour ; des bols sèchent sur des étagères ; un grand four ouvert. | Salut ! Maëlle est céramiste : elle façonne des bols en terre, puis elle les cuit dans un grand four. Elle veut remplir ses plaques de cuisson sans laisser de trou. |
| 01-ranger | 24 bols ; ils se rangent par rangées de 6 : 4 rangées pleines ; « 24 ÷ 6 = 4, reste 0 ». | Elle a vingt-quatre bols. Par rangées de six : quatre rangées pleines, et il ne reste rien. Vingt-quatre divisé par six, quatre, reste zéro. |
| 02-diviseur | « 6 est un diviseur de 24 » ; « 6 × 4 = 24 » ; « 4 » s'éclaire aussi. | On dit que six est un diviseur de vingt-quatre : six fois quatre, vingt-quatre. Et quatre aussi est un diviseur de vingt-quatre. |
| 03-reste | Par rangées de 5 : 4 rangées pleines, et 4 bols seuls sur une rangée pas pleine ; « 24 ÷ 5 = 4, reste 4 » ; « 5 n'est pas un diviseur de 24 ». | Par rangées de cinq ? Quatre rangées pleines, et quatre bols tout seuls. Il reste quelque chose : cinq n'est pas un diviseur de vingt-quatre. |
| 04-question | 36 tasses sur l'établi : « 36 tasses » ; « rangées toutes pleines ». Choix A « 8 », B « 5 », C « 9 ». | Question ! Maëlle a trente-six tasses. Pour des rangées toutes pleines, combien de tasses par rangée ? A : huit. B : cinq. C : neuf. Mets pause, et choisis ! |
| 04b-reponse | « 9 × 4 = 36 » : 4 rangées de 9, toutes pleines ; sous A : « 36 ÷ 8 = 4, reste 4 » ; sous B : « 36 ÷ 5 = 7, reste 1 » ; le choix C s'éclaire. | Réponse C ! Neuf fois quatre, trente-six : quatre rangées de neuf, toutes pleines. Par huit, il resterait quatre tasses. Et par cinq, il en resterait une. |
| 05-question | 7 piles de 7 assiettes, et 1 assiette seule ; « 50 ÷ 7 = 7, reste 1 ». Choix A « 7 n'est pas un diviseur de 50 », B « 7 est un diviseur de 50 », C « 50 est un diviseur de 7 ». | Question ! Maëlle range cinquante assiettes par piles de sept : sept piles, et il en reste une. Que peut-on dire ? A : sept n'est pas un diviseur de cinquante. B : sept est un diviseur de cinquante. C : cinquante est un diviseur de sept. Mets pause, et choisis ! |
| 05b-reponse | « reste 1 : pas 0 » ; l'assiette seule clignote ; sous B : « il faudrait un reste de 0 » ; sous C : « à l'envers » ; le choix A s'éclaire. | Réponse A ! Il reste une assiette : le reste n'est pas zéro, donc sept n'est pas un diviseur de cinquante. B oublie le reste, et C dit tout à l'envers ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « la division tombe juste : reste 0 » ; « 24 ÷ 6 = 4, reste 0 : 6 est un diviseur de 24 » ; « 6 × 4 = 24 : 6 et 4 sont des diviseurs de 24 ». | Un nombre est un diviseur d'un autre quand la division tombe juste, avec un reste de zéro. Six fois quatre, vingt-quatre : six et quatre sont des diviseurs de vingt-quatre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les équipes du tournoi »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de foot ; Ti Margo, sifflet au cou, devant 28 enfants en chasubles ; « 28 joueurs ». | Salut ! J'organise un tournoi de foot. Il y a vingt-huit joueurs, et je veux des équipes complètes, sans personne sur le banc. |
| 01-question | « 28 joueurs » ; « des équipes de combien ? ». Choix A « 6 », B « 7 », C « 5 ». | Question ! Des équipes de combien de joueurs, pour que personne ne reste seul ? A : six. B : sept. C : cinq. Mets pause, et choisis ! |
| 01b-reponse | « 7 × 4 = 28 » : 4 équipes de 7 ; sous A : « 28 ÷ 6 = 4, reste 4 » ; sous C : « 28 ÷ 5 = 5, reste 3 » ; le choix B s'éclaire. | Réponse B ! Sept fois quatre, vingt-huit : quatre équipes de sept, et personne sur le banc. Par six, quatre joueurs resteraient seuls. Par cinq, il en resterait trois. |
| 02-commentaire | « 28 » ; « un autre diviseur ? ». | À toi : trouve un autre diviseur de vingt-huit, pour faire d'autres équipes. Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 03 — `entier_encadrer` — « Encadrer et intercaler un nombre entier »

### Paysage (≈ 1 min 30) — « Les affiches de l'imprimeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier d'imprimerie ; Hugo, tablier taché d'encre, surveille une grosse machine ; des piles d'affiches en sortent ; un compteur affiche « 4 738 ». | Salut ! Hugo est imprimeur : sa grosse machine imprime des affiches. Le compteur affiche quatre mille sept cent trente-huit affiches. |
| 01-encadrer | « 4 738 » ; une droite de 4 700 à 4 800 ; « 4 700 < 4 738 < 4 800 ». | Hugo encadre ce nombre à la centaine : il est entre quatre mille sept cents et quatre mille huit cents. Quatre mille sept cents est plus petit, quatre mille huit cents est plus grand. |
| 02-methode | « 4 738 » : les chiffres « 4 7 » restent, « 3 8 » deviennent « 0 0 » : « 4 700 » ; puis « 4 700 + 100 = 4 800 ». | Pour la centaine juste avant, je garde les chiffres jusqu'aux centaines, et je remplace les autres par des zéros : quatre mille sept cents. Puis j'ajoute cent : quatre mille huit cents. |
| 03-dizaine | À la dizaine : « 4 730 < 4 738 < 4 740 » ; au millier : « 4 000 < 4 738 < 5 000 ». | À la dizaine, c'est entre quatre mille sept cent trente et quatre mille sept cent quarante. Au millier, entre quatre mille et cinq mille. |
| 04-question | Le compteur affiche « 6 285 » ; « à la centaine ? ». Choix A « 6 200 < 6 285 < 6 300 », B « 6 280 < 6 285 < 6 290 », C « 6 300 < 6 285 < 6 400 ». | Question ! Le compteur affiche six mille deux cent quatre-vingt-cinq. Quel est l'encadrement à la centaine ? A : entre six mille deux cents et six mille trois cents. B : entre six mille deux cent quatre-vingts et six mille deux cent quatre-vingt-dix. C : entre six mille trois cents et six mille quatre cents. Mets pause, et choisis ! |
| 04b-reponse | « 6 285 → 6 200 » ; « 6 200 + 100 = 6 300 » ; sous B : « à la dizaine » ; sous C : « 6 300 est déjà plus grand » ; le choix A s'éclaire. | Réponse A ! Je garde six mille deux cents, puis j'ajoute cent : six mille trois cents. B est un encadrement à la dizaine. Et C commence à six mille trois cents, qui est déjà plus grand que six mille deux cent quatre-vingt-cinq ! |
| 05-question | « 3 950 < … < 4 000 ». Choix A « 4 010 », B « 3 978 », C « 4 001 ». | Question ! Ce matin, Hugo a imprimé plus de trois mille neuf cent cinquante affiches, mais moins de quatre mille. Combien ? A : quatre mille dix. B : trois mille neuf cent soixante-dix-huit. C : quatre mille un. Mets pause, et choisis ! |
| 05b-reponse | La droite de 3 950 à 4 000 ; 3 978 se place entre les deux ; 4 001 et 4 010 tombent après 4 000 ; sous C : « juste après 4 000 : trop grand » ; le choix B s'éclaire. | Réponse B ! Trois mille neuf cent soixante-dix-huit est plus grand que trois mille neuf cent cinquante, et plus petit que quatre mille. A et C dépassent quatre mille : quatre mille un, c'est déjà trop, même de un ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 4 700 < 4 738 < 4 800 » ; « je garde les premiers chiffres, je mets des 0 » ; « intercaler : plus grand que le premier, plus petit que le second ». | Pour encadrer, je garde les premiers chiffres et je mets des zéros, puis j'ajoute dix, cent ou mille. Pour intercaler, le nombre doit être plus grand que le premier, et plus petit que le second. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les spectateurs du stade »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade plein ; Ti Margo, écharpe du club, dans les tribunes ; le tableau d'affichage : « spectateurs : 8 463 ». | Salut ! Je suis au stade pour la finale. Le tableau affiche huit mille quatre cent soixante-trois spectateurs. |
| 01-question | « 8 463 » ; « à la centaine ? ». Choix A « 8 460 < 8 463 < 8 470 », B « 8 500 < 8 463 < 8 600 », C « 8 400 < 8 463 < 8 500 ». | Question ! À la centaine, entre quels nombres sont les spectateurs ? A : entre huit mille quatre cent soixante et huit mille quatre cent soixante-dix. B : entre huit mille cinq cents et huit mille six cents. C : entre huit mille quatre cents et huit mille cinq cents. Mets pause, et choisis ! |
| 01b-reponse | « 8 463 → 8 400 » ; « 8 400 + 100 = 8 500 » ; sous A : « à la dizaine » ; sous B : « trop haut » ; le choix C s'éclaire. | Réponse C ! Je garde huit mille quatre cents, et j'ajoute cent : huit mille cinq cents. A, c'est à la dizaine ! Et B commence trop haut. |
| 02-commentaire | « 8 463 » ; « au millier : entre … et … ? ». | À toi : au millier, entre quels nombres sont les spectateurs ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 04 — `fraction_additionner` — « Additionner et soustraire des fractions de même dénominateur »

### Paysage (≈ 1 min 30) — « Les rubans de la modiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de chapeaux ; Sana, mètre ruban autour du cou, coud un ruban sur un chapeau de paille ; des rouleaux de rubans de couleur. | Salut ! Sana est modiste : elle fabrique des chapeaux à la main. Pour les décorer, elle coud des rubans. |
| 01-huitiemes | Un ruban d'un mètre partagé en 8 parts égales : « 1 m = 8/8 de m » ; une part s'éclaire : « 1/8 de m ». | Elle mesure ses rubans en huitièmes de mètre : un mètre, c'est huit huitièmes. |
| 02-ajouter | Un chapeau : « 3/8 de m » de ruban rouge ; un autre : « 2/8 de m » ; les parts se mettent bout à bout : « 3/8 + 2/8 = 5/8 ». | Pour un chapeau, trois huitièmes de mètre. Pour un autre, deux huitièmes. En tout : trois huitièmes plus deux huitièmes, cinq huitièmes. J'ajoute les parts, comme trois pommes plus deux pommes. |
| 03-piege | « 3/8 + 2/8 = 5/16 » barré en rouge ; « le dénominateur ne change pas : toujours des huitièmes ». | Attention : ce ne sont pas des seizièmes ! Le dénominateur ne bouge pas : on compte toujours des huitièmes. |
| 04-question | Un ruban bleu : « 7/8 de m » ; Sana en coud « 4/8 de m ». Choix A « 4/8 de m », B « 11/8 de m », C « 3/8 de m ». | Question ! Sana a sept huitièmes de mètre de ruban bleu. Elle en coud quatre huitièmes sur un chapeau. Combien lui en reste-t-il ? A : quatre huitièmes. B : onze huitièmes. C : trois huitièmes. Mets pause, et choisis ! |
| 04b-reponse | « 7/8 − 4/8 = 3/8 » ; 4 parts s'en vont du ruban, 3 restent ; sous A : « ce qu'elle a cousu » ; sous B : « elle a ajouté » ; le choix C s'éclaire. | Réponse C ! Sept huitièmes moins quatre huitièmes, trois huitièmes : il reste trois parts. A, c'est ce qu'elle a cousu, pas ce qui reste. Et B a ajouté au lieu d'enlever ! |
| 05-question | Un ruban vert : « 5/8 de m », puis « 3/8 de m ». Choix A « 8/16 de m », B « 1 m », C « 2/8 de m ». | Question ! Sana coud cinq huitièmes de mètre de ruban vert, puis trois huitièmes de mètre. Combien en tout ? A : huit seizièmes de mètre. B : un mètre. C : deux huitièmes de mètre. Mets pause, et choisis ! |
| 05b-reponse | « 5/8 + 3/8 = 8/8 = 1 » ; les 8 parts forment le mètre entier ; sous A : « on n'ajoute pas les dénominateurs » ; sous C : « une soustraction » ; le choix B s'éclaire. | Réponse B ! Cinq huitièmes plus trois huitièmes, huit huitièmes : c'est le mètre entier ! A a ajouté les dénominateurs, et C a fait une soustraction. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 3/8 + 2/8 = 5/8 » ; « j'ajoute ou j'enlève les numérateurs » ; « le dénominateur ne change pas » ; « 8/8 = 1 ». | Pour ajouter ou enlever des fractions de même dénominateur, je calcule avec les numérateurs, et le dénominateur ne change pas. Huit huitièmes, c'est un. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les quarts de tour de piste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste d'athlétisme vue d'en haut, partagée en 4 parts égales ; Ti Margo, en short, sur la ligne de départ. | Salut ! Je m'entraîne sur la piste. Un tour, c'est quatre quarts de tour. |
| 01-question | « 2/4 de tour », puis « 1/4 de tour ». Choix A « 3/4 de tour », B « 3/8 de tour », C « 1/4 de tour ». | Question ! Je cours deux quarts de tour, je souffle, puis je cours encore un quart de tour. Combien en tout ? A : trois quarts de tour. B : trois huitièmes de tour. C : un quart de tour. Mets pause, et choisis ! |
| 01b-reponse | « 2/4 + 1/4 = 3/4 » ; trois quarts de la piste s'allument ; sous B : « toujours des quarts » ; sous C : « une soustraction » ; le choix A s'éclaire. | Réponse A ! Deux quarts plus un quart, trois quarts de tour. B a ajouté les dénominateurs : mais ce sont toujours des quarts ! Et C a enlevé au lieu d'ajouter. |
| 02-commentaire | « 3/4 + … = 1 tour ». | À toi : combien de quarts de tour me manque-t-il pour finir le tour ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 05 — `fraction_mixte_regrouper` — « Regrouper un entier et une fraction en une seule fraction »

### Paysage (≈ 1 min 30) — « Les boîtes du torréfacteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier qui sent le café ; Malik, tablier de toile, remue des grains dans un grand grilloir ; des sacs de café d'un kilo, et de petites boîtes. | Salut ! Malik est torréfacteur : il fait griller les grains de café. Il vend son café dans des boîtes d'un quart de kilo. |
| 01-quarts | Un sac d'un kilo se vide dans 4 boîtes d'un quart : « 1 = 4/4 ». | Un kilo de café remplit quatre boîtes d'un quart. Un, c'est quatre quarts. |
| 02-regrouper | 2 sacs pleins et 3/4 de sac : « 2 + 3/4 » ; les sacs se vident en boîtes : 4, puis 4, puis 3 ; « 2 = 8/4 » ; « 8/4 + 3/4 = 11/4 ». | Il a deux kilos et trois quarts. Deux kilos, c'est deux fois quatre quarts : huit quarts. Plus trois quarts : onze quarts. Il remplit onze boîtes. |
| 03-methode | « 2 + 3/4 = 11/4 » ; « 2 × 4 = 8 » ; « 8 + 3 = 11 ». | Pour regrouper, je multiplie l'entier par le dénominateur : deux fois quatre, huit. Puis j'ajoute le numérateur, trois : onze quarts. |
| 04-question | 3 sacs pleins et 1/4 de sac : « 3 + 1/4 ». Choix A « 4/4 », B « 13/4 », C « 3/4 ». | Question ! Malik a trois kilos et un quart. Combien de quarts de kilo ? A : quatre quarts. B : treize quarts. C : trois quarts. Mets pause, et choisis ! |
| 04b-reponse | « 3 = 12/4 » ; « 12/4 + 1/4 = 13/4 » ; 13 boîtes alignées ; sous A : « 3 + 1 » ; sous C : « 3 × 1 » ; le choix B s'éclaire. | Réponse B ! Trois kilos, c'est trois fois quatre quarts : douze quarts. Plus un quart : treize quarts, treize boîtes. A a ajouté trois et un, et C a multiplié trois par un : ça ne compte pas les quarts ! |
| 05-question | De petits sachets d'un tiers de kilo : « 1 = 3/3 » ; « 2 + 2/3 ». Choix A « 8/3 », B « 4/3 », C « 6/3 ». | Question ! Pour le café moulu, Malik utilise des sachets d'un tiers de kilo. Il a deux kilos et deux tiers. Combien de tiers ? A : huit tiers. B : quatre tiers. C : six tiers. Mets pause, et choisis ! |
| 05b-reponse | « 2 = 6/3 » ; « 6/3 + 2/3 = 8/3 » ; sous B : « 2 + 2 » ; sous C : « les 2/3 oubliés » ; le choix A s'éclaire. | Réponse A ! Deux kilos, c'est deux fois trois tiers : six tiers. Plus deux tiers : huit tiers. B a ajouté deux et deux, et C a oublié les deux tiers. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 2 + 3/4 = 8/4 + 3/4 = 11/4 » ; « 1. l'entier × le dénominateur » ; « 2. + le numérateur ». | Pour regrouper un entier et une fraction, je multiplie l'entier par le dénominateur, puis j'ajoute le numérateur. Deux et trois quarts, c'est onze quarts. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les quarts d'orange de la mi-temps »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de foot, à la mi-temps ; Ti Margo, gourde à la main, devant une glacière pleine d'oranges coupées en quatre. | Salut ! C'est la mi-temps du match. J'ai coupé les oranges en quatre pour l'équipe. |
| 01-question | « 3 oranges + 2/4 d'orange ». Choix A « 6/4 », B « 5/4 », C « 14/4 ». | Question ! Il me reste trois oranges entières, et deux quarts d'orange. Combien de quarts d'orange en tout ? A : six quarts. B : cinq quarts. C : quatorze quarts. Mets pause, et choisis ! |
| 01b-reponse | « 3 = 12/4 » ; « 12/4 + 2/4 = 14/4 » ; 14 quarts d'orange sur la glacière ; sous A : « 3 × 2 » ; sous B : « 3 + 2 » ; le choix C s'éclaire. | Réponse C ! Trois oranges, c'est trois fois quatre quarts : douze quarts. Plus deux quarts : quatorze quarts d'orange ! A a multiplié trois par deux, et B a ajouté trois et deux. |
| 02-commentaire | « 1 + 3/4 = …/4 ? ». | À toi : une orange et trois quarts, ça fait combien de quarts d'orange ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 06 — `decimal_lire` — « Lire et écrire un nombre décimal »

### Paysage (≈ 1 min 30) — « L'écran de la grutière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chantier ; Jade, casque blanc, dans la cabine tout en haut d'une grue ; une charge de poutres pend au crochet ; son écran affiche « 2,75 t ». | Salut ! Jade est grutière : depuis sa cabine, tout là-haut, elle soulève de lourdes charges. Son écran affiche la masse de chaque charge, en tonnes. |
| 01-virgule | « 2,75 » en grand, la virgule en couleur ; à gauche : « partie entière : 2 » ; à droite : « partie décimale : 7 5 ». | Ce nombre a une virgule. À gauche, la partie entière : deux. À droite, la partie décimale : sept, cinq. |
| 02-rangs | Le tableau « unités · dixièmes · centièmes » : 2 · 7 · 5 ; « 2 unités, 7 dixièmes, 5 centièmes ». | Le premier chiffre après la virgule, ce sont les dixièmes. Le deuxième, les centièmes. Deux unités, sept dixièmes, cinq centièmes. |
| 03-lire | « 2,75 : 2 unités et 75 centièmes » ; « on dit aussi : deux virgule soixante-quinze ». | On le lit : deux unités et soixante-quinze centièmes. On dit aussi deux virgule soixante-quinze. |
| 04-question | L'écran affiche « 0,8 t ». Choix A « huit dixièmes », B « huit centièmes », C « huit unités ». | Question ! L'écran affiche zéro virgule huit tonne. Comment lit-on ce nombre ? A : huit dixièmes. B : huit centièmes. C : huit unités. Mets pause, et choisis ! |
| 04b-reponse | Le tableau : 0 · 8 ; le 8 dans la case « dixièmes » ; sous B : « il faudrait 2 chiffres après la virgule » ; sous C : « la partie entière est 0 » ; le choix A s'éclaire. | Réponse A ! Un seul chiffre après la virgule : ce sont des dixièmes. Huit dixièmes de tonne. Pour des centièmes, il faudrait deux chiffres. Et la partie entière est zéro : pas huit unités ! |
| 05-question | La radio de la cabine : « 3 unités et 5 centièmes de tonne ». Choix A « 3,5 », B « 5,03 », C « 3,05 ». | Question ! À la radio, on annonce à Jade trois unités et cinq centièmes de tonne. Quel nombre doit-elle lire sur l'écran ? A : trois virgule cinq. B : cinq virgule zéro trois. C : trois virgule zéro cinq. Mets pause, et choisis ! |
| 05b-reponse | Le tableau : 3 · 0 · 5 ; « pas de dixièmes : 0 » ; sous A : « 5 dixièmes » ; sous B : « inversé » ; le choix C s'éclaire. | Réponse C ! Trois unités, aucun dixième, cinq centièmes : trois virgule zéro cinq. Le zéro garde la place des dixièmes. A, ce sont cinq dixièmes, et B a tout inversé. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « partie entière , partie décimale » ; « 1er chiffre après la virgule : les dixièmes » ; « 2e chiffre : les centièmes » ; « 3,05 : le 0 garde la place ». | À gauche de la virgule, la partie entière. Juste après, les dixièmes, puis les centièmes. Et un zéro garde la place quand il n'y a pas de dixièmes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le crocodile du fleuve »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand fleuve ; Ti Margo, chapeau de brousse, dans une barque, de loin ; un crocodile se dore au soleil sur la rive ; un panneau « 3,46 m ». | Salut ! Je suis en barque sur le fleuve, de loin, bien sûr. Ce crocodile mesure trois virgule quarante-six mètres ! |
| 01-question | « 3,46 » en grand. Choix A « 3 unités et 46 dixièmes », B « 3 unités, 4 dixièmes et 6 centièmes », C « 34 unités et 6 dixièmes ». | Question ! Dans trois virgule quarante-six, que vaut chaque chiffre ? A : trois unités et quarante-six dixièmes. B : trois unités, quatre dixièmes et six centièmes. C : trente-quatre unités et six dixièmes. Mets pause, et choisis ! |
| 01b-reponse | Le tableau : 3 · 4 · 6 ; « 3,46 m = 3 unités et 46 centièmes » ; sous A : « des dixièmes en trop » ; sous C : « la virgule est après le 3 » ; le choix B s'éclaire. | Réponse B ! Trois unités, quatre dixièmes, six centièmes. Le crocodile mesure trois unités et quarante-six centièmes de mètre ! A compte des dixièmes en trop, et C a déplacé la virgule. |
| 02-commentaire | Un bébé crocodile sort de l'eau : « 0,28 m » ; « comment le lis-tu ? ». | À toi : son petit mesure zéro virgule vingt-huit mètre. Comment lis-tu ce nombre, avec les centièmes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 07 — `decimal_fraction` — « Relier fraction décimale et nombre décimal »

### Paysage (≈ 1 min 30) — « Les flacons du verrier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier chaud ; Louis souffle dans une longue canne au bout de laquelle gonfle une boule de verre orange ; sur une étagère, des flacons de toutes les tailles. | Salut ! Louis est verrier : il souffle le verre chaud pour fabriquer des flacons. Chaque flacon a sa contenance, en litres. |
| 01-dixiemes | Un litre partagé en 10 parts égales ; une part s'éclaire : « 1/10 L = 0,1 L ». | Un litre partagé en dix parts égales : une part, c'est un dixième de litre. On l'écrit un sur dix, ou zéro virgule un. |
| 02-lien | Un flacon « 7/10 L » ; « 7/10 = 0,7 » ; le tableau : 0 · 7, le 7 dans la case « dixièmes ». | Ce flacon contient sept dixièmes de litre : sept sur dix, c'est zéro virgule sept. Le sept est au rang des dixièmes. |
| 03-centiemes | Une petite fiole « 23/100 L » ; « 23/100 = 0,23 » ; le tableau : 0 · 2 · 3. | Une petite fiole contient vingt-trois centièmes de litre : vingt-trois sur cent, zéro virgule vingt-trois. Avec des centièmes, deux chiffres après la virgule. |
| 04-question | Une carafe « 0,4 L ». Choix A « 1/4 », B « 4/100 », C « 4/10 ». | Question ! Louis souffle une carafe de zéro virgule quatre litre. Quelle fraction décimale ? A : un quart. B : quatre centièmes. C : quatre dixièmes. Mets pause, et choisis ! |
| 04b-reponse | « 0,4 » : un seul chiffre après la virgule ; « 0,4 = 4/10 » ; sous A : « pas une fraction décimale » ; sous B : « 4/100 = 0,04 » ; le choix C s'éclaire. | Réponse C ! Un seul chiffre après la virgule : quatre dixièmes, quatre sur dix. A, un quart, ce n'est pas une fraction décimale. Et B, quatre centièmes, ce serait zéro virgule zéro quatre ! |
| 05-question | Un tout petit flacon de parfum : « 5/100 L ». Choix A « 0,05 », B « 5,100 », C « 0,5 ». | Question ! Un tout petit flacon de parfum contient cinq centièmes de litre. Quelle écriture décimale ? A : zéro virgule zéro cinq. B : cinq virgule cent. C : zéro virgule cinq. Mets pause, et choisis ! |
| 05b-reponse | Le tableau : 0 · 0 · 5 ; sous B : « la virgule n'est pas la barre de fraction » ; sous C : « 5 dixièmes : 10 fois plus » ; le choix A s'éclaire. | Réponse A ! Cinq centièmes : le cinq va au rang des centièmes, et un zéro garde la place des dixièmes. B confond la virgule avec la barre de fraction. Et C, ce sont cinq dixièmes : dix fois plus ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 7/10 = 0,7 » ; « 23/100 = 0,23 » ; « 5/100 = 0,05 ». | Des dixièmes : un chiffre après la virgule. Des centièmes : deux chiffres. Sept dixièmes, zéro virgule sept. Cinq centièmes, zéro virgule zéro cinq. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les sauts de la grenouille »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une mare ; Ti Margo, à genoux dans l'herbe, regarde une grenouille verte ; un mètre ruban posé au sol. | Salut ! Je mesure les sauts d'une grenouille, au bord de la mare. |
| 01-question | La grenouille saute : « 6/10 de m ». Choix A « 6,10 m », B « 0,6 m », C « 6 m ». | Question ! Elle saute six dixièmes de mètre. Quelle écriture décimale ? A : six virgule dix mètres. B : zéro virgule six mètre. C : six mètres. Mets pause, et choisis ! |
| 01b-reponse | « 6/10 = 0,6 » ; le tableau : 0 · 6 ; sous A : « la virgule n'est pas la barre » ; sous C : « 6 unités, pas 6 dixièmes » ; le choix B s'éclaire. | Réponse B ! Six dixièmes : zéro virgule six mètre. A confond la virgule avec la barre de fraction, et C, ce sont six unités, pas six dixièmes : un saut de géante ! |
| 02-commentaire | « 0,45 m = …/100 ? ». | À toi : son deuxième saut mesure zéro virgule quarante-cinq mètre. Combien de centièmes de mètre ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 08 — `decimal_valeur_chiffre` — « Donner la valeur d'un chiffre dans un nombre décimal »

### Paysage (≈ 1 min 30) — « La balance de la bouchère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boucherie ; Aïcha, tablier blanc et toque, pose un rôti sur la balance ; l'écran affiche « 1,36 kg ». | Salut ! Aïcha est bouchère : elle découpe la viande et la pèse pour ses clients. Sa balance affiche un virgule trente-six kilo. |
| 01-tableau | Le tableau « unités · dixièmes · centièmes » : 1 · 3 · 6. | Je range chaque chiffre dans le tableau : une unité, trois dixièmes, six centièmes. |
| 02-valeur | « le 3 vaut 3 dixièmes : 0,3 » ; « le 6 vaut 6 centièmes : 0,06 » ; « 1,36 = 1 + 0,3 + 0,06 ». | Le trois vaut trois dixièmes : zéro virgule trois. Le six vaut six centièmes : zéro virgule zéro six. Un virgule trente-six, c'est un, plus zéro virgule trois, plus zéro virgule zéro six. |
| 03-meme-chiffre | « 2,22 » : les trois 2 s'éclairent l'un après l'autre : « 2 », « 0,2 », « 0,02 ». | Un même chiffre ne vaut pas pareil selon sa place. Dans deux virgule vingt-deux : deux, zéro virgule deux, zéro virgule zéro deux. |
| 04-question | L'étiquette du rôti : « 12,45 € » ; le 4 clignote. Choix A « 4 », B « 0,4 », C « 40 ». | Question ! Le rôti coûte douze virgule quarante-cinq euros. Que vaut le chiffre quatre ? A : quatre. B : zéro virgule quatre. C : quarante. Mets pause, et choisis ! |
| 04b-reponse | Le tableau « dizaines · unités · dixièmes · centièmes » : 1 · 2 · 4 · 5 ; « 4 dixièmes : 0,4 € » ; sous A et C : « le 4 est après la virgule » ; le choix B s'éclaire. | Réponse B ! Le quatre est juste après la virgule : quatre dixièmes, zéro virgule quatre euro. Quarante centimes ! A et C le placent avant la virgule. |
| 05-question | Pour un restaurant : « 8,04 kg » ; le 4 clignote. Choix A « 0,4 », B « 4 », C « 0,04 ». | Question ! Pour un restaurant, Aïcha pèse huit virgule zéro quatre kilos de viande. Que vaut le chiffre quatre ? A : zéro virgule quatre. B : quatre. C : zéro virgule zéro quatre. Mets pause, et choisis ! |
| 05b-reponse | Le tableau : 8 · 0 · 4 ; « 4 centièmes : 0,04 » ; sous A : « le 0 est aux dixièmes » ; sous B : « avant la virgule, il y a 8 » ; le choix C s'éclaire. | Réponse C ! Le zéro est aux dixièmes, et le quatre aux centièmes : il vaut zéro virgule zéro quatre. A a oublié le zéro qui garde la place. Et B le met aux unités, où il y a huit ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; le tableau « unités · dixièmes · centièmes » ; « la valeur d'un chiffre dépend de sa place » ; « 1,36 = 1 + 0,3 + 0,06 ». | La valeur d'un chiffre dépend de sa place. Juste après la virgule, des dixièmes ; ensuite, des centièmes. Un virgule trente-six, c'est un, plus trois dixièmes, plus six centièmes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le chrono du 100 mètres »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste ; Ti Margo franchit la ligne d'arrivée ; le chrono géant affiche « 14,28 s ». | Salut ! Je viens de courir le cent mètres. Mon chrono : quatorze virgule vingt-huit secondes. |
| 01-question | « 14,28 » ; le 2 clignote. Choix A « 2 dixièmes de seconde », B « 2 centièmes de seconde », C « 2 secondes ». | Question ! Que vaut le chiffre deux dans mon chrono ? A : deux dixièmes de seconde. B : deux centièmes de seconde. C : deux secondes. Mets pause, et choisis ! |
| 01b-reponse | Le tableau « dizaines · unités · dixièmes · centièmes » : 1 · 4 · 2 · 8 ; « 2 dixièmes = 0,2 s » ; sous B : « les centièmes, c'est le 8 » ; sous C : « le 2 est après la virgule » ; le choix A s'éclaire. | Réponse A ! Le deux est juste après la virgule : deux dixièmes de seconde, zéro virgule deux. Les centièmes, c'est le huit ! Et C le place avant la virgule. |
| 02-commentaire | « 14,28 » ; le 1 clignote ; « que vaut le 1 ? ». | À toi : et le chiffre un, que vaut-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 09 — `decimal_comparer` — « Comparer des nombres décimaux simples »

### Paysage (≈ 1 min 30) — « Les plongées du scaphandrier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un port ; Nathan, dans son lourd scaphandre au casque rond, descend l'échelle d'un ponton ; sur le quai, un carnet « profondeur ». | Salut ! Nathan est scaphandrier : il plonge pour réparer les quais et les coques des bateaux sous l'eau. Il note la profondeur de chaque plongée. |
| 01-piege | Deux plongées : « 2,5 m » et « 2,45 m » ; « plus de chiffres = plus grand ? » barré en rouge. | Ce matin, deux virgule cinq mètres, puis deux virgule quarante-cinq mètres. Laquelle est la plus profonde ? Attention : plus de chiffres, ça ne veut pas dire plus grand ! |
| 02-rang | Les virgules s'alignent : « 2,5 » au-dessus de « 2,45 » ; parties entières : « 2 = 2 » ; dixièmes : « 5 > 4 » ; « 2,5 > 2,45 ». | J'aligne les virgules. Les parties entières sont égales : deux. Je compare les dixièmes : cinq, c'est plus que quatre. Donc deux virgule cinq est plus grand. |
| 03-zero | « 2,5 = 2,50 » ; « 5 dixièmes = 50 centièmes ». | Je peux écrire deux virgule cinq avec un zéro : deux virgule cinquante. Cinq dixièmes, c'est cinquante centièmes. |
| 04-question | Deux plongées : « 3,8 m » et « 3,75 m ». Choix A « 3,8 m », B « 3,75 m », C « elles sont égales ». | Question ! Cet après-midi, Nathan plonge à trois virgule huit mètres, puis à trois virgule soixante-quinze mètres. Quelle plongée est la plus profonde ? A : trois virgule huit mètres. B : trois virgule soixante-quinze mètres. C : elles sont égales. Mets pause, et choisis ! |
| 04b-reponse | « 3,80 » au-dessus de « 3,75 » ; dixièmes : « 8 > 7 » ; sous B : « plus de chiffres, pas plus grand » ; le choix A s'éclaire. | Réponse A ! Mêmes unités, trois. Aux dixièmes, huit, c'est plus que sept : trois virgule huit est plus grand. B s'est fait piéger par le nombre de chiffres ! |
| 05-question | Deux câbles : « 4,6 m » et « 4,60 m » ; « 4,6 … 4,60 ». Choix A « < », B « = », C « > ». | Question ! Nathan a deux câbles : quatre virgule six mètres, et quatre virgule soixante mètres. Quel signe mettre entre les deux ? A : plus petit que. B : égal. C : plus grand que. Mets pause, et choisis ! |
| 05b-reponse | « 4,6 = 4,60 » ; « 6 dixièmes = 60 centièmes » ; les deux câbles côte à côte, de même longueur ; le choix B s'éclaire. | Réponse B ! Six dixièmes, c'est soixante centièmes : les deux câbles ont exactement la même longueur. Le zéro au bout ne change rien. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « j'aligne les virgules » ; « 1. la partie entière » ; « 2. les dixièmes » ; « 3. les centièmes » ; « 2,5 = 2,50 ». | Pour comparer deux nombres décimaux, j'aligne les virgules. Je compare d'abord la partie entière, puis les dixièmes, puis les centièmes. Un zéro au bout ne change rien. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le lancer du poids »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade ; Ti Margo, le poids au creux du cou ; au sol, la marque de Zoé : « 6,89 m ». | Salut ! Concours de lancer du poids ! Ma copine Zoé a lancé à six virgule quatre-vingt-neuf mètres. |
| 01-question | Ti Margo lance ; sa marque : « 6,9 m ». Choix A « Zoé », B « égalité », C « Ti Margo ». | Question ! Moi, j'ai lancé à six virgule neuf mètres. Qui a lancé le plus loin ? A : Zoé. B : égalité. C : moi, Ti Margo. Mets pause, et choisis ! |
| 01b-reponse | « 6,90 » au-dessus de « 6,89 » ; dixièmes : « 9 > 8 » ; « 6,90 − 6,89 = 0,01 » ; Ti Margo lève les bras ; le choix C s'éclaire. | Réponse C ! Aux dixièmes, neuf, c'est plus que huit : six virgule neuf est plus grand. Zéro virgule zéro un mètre d'avance : un tout petit centième ! |
| 02-commentaire | « 7,05 m » ou « 7,5 m » ? | À toi : sept virgule zéro cinq mètres, ou sept virgule cinq mètres : quel lancer est le plus long ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 10 — `decimal_ordonner` — « Ordonner des nombres décimaux simples »

### Paysage (≈ 1 min 30) — « Les cordes de la cordière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une longue corderie ; Chloé tord des fils pour en faire une grosse corde ; des cordes enroulées, chacune avec son étiquette. | Salut ! Chloé est cordière : elle fabrique des cordes, en tordant ensemble des fils. Elle range ses cordes de la plus courte à la plus longue. |
| 01-trois | Trois cordes : « 3,4 m », « 3,08 m », « 3,45 m ». | Elle a trois cordes : trois virgule quatre mètres, trois virgule zéro huit mètres, et trois virgule quarante-cinq mètres. |
| 02-aligner | Les virgules s'alignent ; un zéro apparaît : « 3,40 », « 3,08 », « 3,45 » ; dixièmes : 4, 0, 4 ; puis centièmes : 0 et 5. | J'aligne les virgules et j'ajoute un zéro : trois virgule quarante. Partie entière : trois partout. Aux dixièmes, zéro est le plus petit : trois virgule zéro huit est la plus courte. Puis quarante centièmes avant quarante-cinq centièmes. |
| 03-ranger | « 3,08 < 3,4 < 3,45 » ; « ordre croissant : du plus petit au plus grand ». | Dans l'ordre croissant : trois virgule zéro huit, plus petit que trois virgule quatre, plus petit que trois virgule quarante-cinq. |
| 04-question | Trois cordes : « 1,5 m », « 1,25 m », « 1,8 m » ; « ordre croissant ? ». Choix A « 1,5 < 1,8 < 1,25 », B « 1,25 < 1,5 < 1,8 », C « 1,8 < 1,5 < 1,25 ». | Question ! Trois cordes mesurent un virgule cinq, un virgule vingt-cinq, et un virgule huit mètre. Quel rangement est dans l'ordre croissant ? A : un virgule cinq, un virgule huit, un virgule vingt-cinq. B : un virgule vingt-cinq, un virgule cinq, un virgule huit. C : un virgule huit, un virgule cinq, un virgule vingt-cinq. Mets pause, et choisis ! |
| 04b-reponse | « 1,50 », « 1,25 », « 1,80 » alignés ; dixièmes : 2, 5, 8 ; sous A : « 25 centièmes < 8 dixièmes » ; sous C : « ordre décroissant » ; le choix B s'éclaire. | Réponse B ! Aux dixièmes : deux, puis cinq, puis huit. A croit que vingt-cinq est plus grand que huit : mais ce sont deux dixièmes contre huit dixièmes ! Et C range dans l'ordre décroissant. |
| 05-question | Pour un bateau, trois cordes : « 2,7 m », « 2,07 m », « 2,17 m » ; « de la plus longue à la plus courte ». Choix A « 2,7 > 2,17 > 2,07 », B « 2,07 < 2,17 < 2,7 », C « 2,17 > 2,7 > 2,07 ». | Question ! Pour un bateau, Chloé range trois cordes de la plus longue à la plus courte : deux virgule sept, deux virgule zéro sept, et deux virgule dix-sept mètres. Quel rangement ? A : deux virgule sept, deux virgule dix-sept, deux virgule zéro sept. B : deux virgule zéro sept, deux virgule dix-sept, deux virgule sept. C : deux virgule dix-sept, deux virgule sept, deux virgule zéro sept. Mets pause, et choisis ! |
| 05b-reponse | « 2,70 », « 2,07 », « 2,17 » alignés ; dixièmes : 7, 0, 1 ; sous B : « croissant : de la plus courte à la plus longue » ; sous C : « 2,7 = 2,70 » ; le choix A s'éclaire. | Réponse A ! Aux dixièmes : sept, puis un, puis zéro. De la plus longue à la plus courte, c'est l'ordre décroissant. B range dans l'ordre croissant, et C oublie que deux virgule sept, c'est deux virgule soixante-dix. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « j'aligne les virgules, j'ajoute des 0 » ; « croissant : du plus petit au plus grand » ; « décroissant : du plus grand au plus petit ». | Pour ranger des nombres décimaux, j'aligne les virgules et j'ajoute des zéros. Croissant, du plus petit au plus grand. Décroissant, du plus grand au plus petit. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La course d'escargots »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin après la pluie ; Ti Margo, à plat ventre, regarde trois escargots sur une planche graduée ; chacun porte une pastille : rouge « 0,12 m », bleue « 0,2 m », verte « 0,09 m ». | Salut ! Course d'escargots au jardin ! En une minute, le rouge avance de zéro virgule douze mètre, le bleu de zéro virgule deux, et le vert de zéro virgule zéro neuf. |
| 01-question | Les trois pastilles ; « du plus lent au plus rapide ? ». Choix A « vert, bleu, rouge », B « bleu, rouge, vert », C « vert, rouge, bleu ». | Question ! Du plus lent au plus rapide, quel est l'ordre ? A : vert, bleu, rouge. B : bleu, rouge, vert. C : vert, rouge, bleu. Mets pause, et choisis ! |
| 01b-reponse | « 0,09 < 0,12 < 0,20 » ; sous A : « 0,2 = 0,20 : plus que 0,12 » ; sous B : « du plus rapide au plus lent » ; le choix C s'éclaire ; l'escargot bleu passe la ligne. | Réponse C ! Zéro virgule zéro neuf, plus petit que zéro virgule douze, plus petit que zéro virgule vingt. Le bleu gagne ! A croyait que douze centièmes, c'est plus que deux dixièmes. Et B range à l'envers. |
| 02-commentaire | Un escargot jaune : « 0,15 m » ; « où se place-t-il ? ». | À toi : un escargot jaune avance de zéro virgule quinze mètre. Où se place-t-il dans le classement ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 11 — `decimal_arrondir` — « Arrondir un nombre décimal simple »

### Paysage (≈ 1 min 30) — « Les plaques du marbrier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier poussiéreux ; Samuel, lunettes de protection, scie une grande plaque de marbre blanc ; des plaques posées debout, chacune avec sa longueur. | Salut ! Samuel est marbrier : il découpe des plaques de marbre pour des tables et des escaliers. Pour charger son camion, il arrondit les longueurs au mètre près. |
| 01-droite | Une droite de 2 à 3, graduée en dixièmes ; « 2,7 » placé ; une flèche courte vers 3, une longue vers 2. | Cette plaque mesure deux virgule sept mètres. Sur la droite, elle est entre deux et trois, mais plus près de trois. |
| 02-regle | « 2,7 → 3 » ; « dixièmes 5, 6, 7, 8, 9 : je monte » ; « dixièmes 0, 1, 2, 3, 4 : je garde ». | À l'unité près, deux virgule sept s'arrondit à trois. Si le chiffre des dixièmes est cinq ou plus, je monte. S'il est plus petit que cinq, je garde la partie entière. |
| 03-garder | « 2,3 → 2 » sur la droite, plus près de 2. | Deux virgule trois, lui, est plus près de deux : il s'arrondit à deux. |
| 04-question | Une plaque d'escalier : « 4,6 m ». Choix A « 4 m », B « 6 m », C « 5 m ». | Question ! Une plaque pour un escalier mesure quatre virgule six mètres. Quel est son arrondi à l'unité près ? A : quatre mètres. B : six mètres. C : cinq mètres. Mets pause, et choisis ! |
| 04b-reponse | La droite de 4 à 5 ; 4,6 plus près de 5 ; « 6 : 5 ou plus, je monte » ; sous A : « coupé, pas arrondi » ; sous B : « le chiffre des dixièmes » ; le choix C s'éclaire. | Réponse C ! Le chiffre des dixièmes est six : cinq ou plus, je monte. Cinq mètres. A a juste coupé après la virgule, et B a pris le chiffre des dixièmes ! |
| 05-question | Une plaque de table : « 1,4 m ». Choix A « 2 m », B « 1 m », C « 1,5 m ». | Question ! Une plaque pour une table mesure un virgule quatre mètre. Quel est son arrondi à l'unité près ? A : deux mètres. B : un mètre. C : un virgule cinq mètre. Mets pause, et choisis ! |
| 05b-reponse | La droite de 1 à 2 ; 1,4 plus près de 1 ; « 4 : moins de 5, je garde » ; sous A : « monté pour rien » ; sous C : « pas un nombre entier » ; le choix B s'éclaire. | Réponse B ! Quatre, c'est moins que cinq : je garde un. Un mètre. A monte toujours, même quand il ne faut pas. Et C n'est pas un nombre entier : à l'unité près, on veut un entier ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « arrondir à l'unité : l'entier le plus proche » ; « dixièmes de 0 à 4 : je garde » ; « dixièmes de 5 à 9 : je monte ». | Arrondir à l'unité, c'est trouver l'entier le plus proche. Je regarde les dixièmes : de zéro à quatre, je garde ; de cinq à neuf, je monte. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La girafe et l'autruche »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La savane ; une girafe broute en haut d'un acacia ; Ti Margo, jumelles et chapeau, à côté d'une toise géante : « 5,8 m ». | Salut ! Je suis dans la savane. Cette girafe mesure cinq virgule huit mètres ! |
| 01-question | « 5,8 m » ; « à l'unité près ? ». Choix A « 6 m », B « 5 m », C « 8 m ». | Question ! À l'unité près, combien mesure-t-elle ? A : six mètres. B : cinq mètres. C : huit mètres. Mets pause, et choisis ! |
| 01b-reponse | La droite de 5 à 6 ; 5,8 tout près de 6 ; « 8 : 5 ou plus, je monte » ; sous B : « coupé » ; sous C : « le chiffre des dixièmes » ; le choix A s'éclaire. | Réponse A ! Huit dixièmes, c'est cinq ou plus : je monte, six mètres. B a coupé au lieu d'arrondir, et C a pris le chiffre des dixièmes. |
| 02-commentaire | Une autruche passe devant la toise : « 2,5 m » ; « à l'unité près ? ». | À toi : une autruche passe, elle mesure deux virgule cinq mètres. Quel est son arrondi à l'unité près ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 12 — `decimal_somme_fractions` — « Écrire un nombre décimal comme une somme de fractions décimales »

### Paysage (≈ 1 min 30) — « Les cadres de la doreuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier ; Elsa, pinceau fin à la main, pose une feuille d'or sur un grand cadre en bois ; une règle d'un mètre graduée en décimètres et en centimètres. | Salut ! Elsa est doreuse : elle recouvre les cadres de fines feuilles d'or. Elle mesure chaque cadre au centimètre près. |
| 01-mesure | Le cadre : « 1,36 m » ; sur la règle : « 1 m », puis « 3 dm », puis « 6 cm ». | Ce cadre mesure un virgule trente-six mètre : un mètre, trois décimètres, et six centimètres. |
| 02-fractions | « 1 dm = 1/10 m » ; « 1 cm = 1/100 m » ; « 1,36 = 1 + 3/10 + 6/100 ». | Un décimètre, c'est un dixième de mètre. Un centimètre, un centième. Donc un virgule trente-six, c'est un, plus trois dixièmes, plus six centièmes. |
| 03-tableau | Le tableau : 1 · 3 · 6 ; une flèche du 3 vers « 3/10 », une du 6 vers « 6/100 ». | Chaque chiffre après la virgule devient une fraction : le premier sur dix, le deuxième sur cent. |
| 04-question | Un autre cadre : « 2,45 m ». Choix A « 2 + 4/10 + 5/100 », B « 2 + 45/10 », C « 2 + 4/100 + 5/10 ». | Question ! Un autre cadre mesure deux virgule quarante-cinq mètres. Quelle écriture est juste ? A : deux, plus quatre dixièmes, plus cinq centièmes. B : deux, plus quarante-cinq dixièmes. C : deux, plus quatre centièmes, plus cinq dixièmes. Mets pause, et choisis ! |
| 04b-reponse | Le tableau : 2 · 4 · 5 ; sous B : « 45/10 = 4,5 : beaucoup trop » ; sous C : « rangs inversés » ; le choix A s'éclaire. | Réponse A ! Le quatre est aux dixièmes, le cinq aux centièmes. B fait quarante-cinq dixièmes : c'est quatre virgule cinq, beaucoup trop ! Et C a inversé les rangs. |
| 05-question | Une longue baguette dorée : « 3 + 7/100 m ». Choix A « 3,7 », B « 7,03 », C « 3,07 ». | Question ! Une longue baguette dorée mesure trois mètres, plus sept centièmes de mètre. Quel nombre décimal ? A : trois virgule sept. B : sept virgule zéro trois. C : trois virgule zéro sept. Mets pause, et choisis ! |
| 05b-reponse | Le tableau : 3 · 0 · 7 ; « pas de dixièmes : 0 » ; sous A : « 7 dixièmes » ; sous B : « inversé » ; le choix C s'éclaire. | Réponse C ! Sept centièmes : le sept va au deuxième rang après la virgule, et le zéro garde la place des dixièmes. A, ce sont sept dixièmes, et B a tout inversé. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1,36 = 1 + 3/10 + 6/100 » ; « 1er chiffre après la virgule : …/10 » ; « 2e chiffre : …/100 ». | Un nombre décimal, c'est sa partie entière, plus des dixièmes, plus des centièmes. Le premier chiffre après la virgule va sur dix, le deuxième sur cent. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La baleine à bosse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | L'océan bleu ; une baleine à bosse et son baleineau sautent hors de l'eau ; Ti Margo, gilet de sauvetage, sur un petit bateau ; au loin, une île aux montagnes vertes ; « baleineau : 4,35 m ». | Salut ! Chaque hiver, les baleines à bosse viennent près de La Réunion. Ce baleineau mesure quatre virgule trente-cinq mètres. |
| 01-question | « 4,35 = 4 + …/100 ». Choix A « 3 », B « 35 », C « 5 ». | Question ! Quatre virgule trente-cinq, c'est quatre plus combien de centièmes ? A : trois centièmes. B : trente-cinq centièmes. C : cinq centièmes. Mets pause, et choisis ! |
| 01b-reponse | « 3/10 = 30/100 » ; « 30/100 + 5/100 = 35/100 » ; « 4,35 = 4 + 35/100 » ; sous A : « seulement le 3 » ; sous C : « seulement le 5 » ; le choix B s'éclaire. | Réponse B ! Trois dixièmes, c'est trente centièmes. Plus cinq centièmes : trente-cinq centièmes. A ne garde que le trois, et C que le cinq : les trois dixièmes valent trente centièmes ! |
| 02-commentaire | La maman baleine : « 14,6 m = 14 + …/10 ? ». | À toi : la maman mesure quatorze virgule six mètres. C'est quatorze plus combien de dixièmes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 13 — `fraction_decimale_comparer` — « Comparer, encadrer et ranger des fractions décimales »

### Paysage (≈ 1 min 30) — « Les lanières du sellier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier qui sent le cuir ; Kenji, tablier de cuir, coud une selle de cheval à la main ; des lanières suspendues, chacune avec son étiquette en fraction. | Salut ! Kenji est sellier : il fabrique des selles de cheval en cuir. Il découpe des lanières, et il note leur longueur en fractions de mètre. |
| 01-meme | « 7/10 m » et « 4/10 m » ; « même dénominateur : 7 > 4 ». | Sept dixièmes et quatre dixièmes de mètre : même dénominateur. Sept parts, c'est plus que quatre parts : la première est plus longue. |
| 02-convertir | « 3/10 m » et « 25/100 m » ; « 3/10 = 30/100 » ; « 30/100 > 25/100 ». | Trois dixièmes, et vingt-cinq centièmes. Pour comparer, j'écris tout en centièmes : trois dixièmes, c'est trente centièmes. Trente, c'est plus que vingt-cinq. |
| 03-piege | « 25 > 3… mais 25/100 < 3/10 » ; les deux lanières côte à côte, celle de 3/10 plus longue. | Attention au piège : vingt-cinq est plus grand que trois, mais vingt-cinq centièmes est plus petit que trois dixièmes ! |
| 04-question | Deux lanières : « 6/10 m » et « 58/100 m ». Choix A « 58/100 m », B « 6/10 m », C « elles sont égales ». | Question ! Deux lanières : six dixièmes de mètre, et cinquante-huit centièmes de mètre. Laquelle est la plus longue ? A : cinquante-huit centièmes. B : six dixièmes. C : elles sont égales. Mets pause, et choisis ! |
| 04b-reponse | « 6/10 = 60/100 » ; « 60/100 > 58/100 » ; sous A : « 58 est grand, mais ce sont des centièmes » ; le choix B s'éclaire. | Réponse B ! Six dixièmes, c'est soixante centièmes : plus que cinquante-huit centièmes. A s'est fait piéger : cinquante-huit est grand, mais ce sont de petites parts ! |
| 05-question | Une lanière : « 47/100 m » ; « entre quels dixièmes ? ». Choix A « 4/100 et 5/100 », B « 47/10 et 48/10 », C « 4/10 et 5/10 ». | Question ! Une lanière mesure quarante-sept centièmes de mètre. Entre quels dixièmes est-elle ? A : entre quatre centièmes et cinq centièmes. B : entre quarante-sept dixièmes et quarante-huit dixièmes. C : entre quatre dixièmes et cinq dixièmes. Mets pause, et choisis ! |
| 05b-reponse | « 4/10 = 40/100 » ; « 5/10 = 50/100 » ; « 40/100 < 47/100 < 50/100 » ; une droite de 0 à 1 partagée en dixièmes, le point entre la 4e et la 5e graduation ; sous A : « bien trop petit » ; sous B : « bien trop grand » ; le choix C s'éclaire. | Réponse C ! Quatre dixièmes, c'est quarante centièmes, et cinq dixièmes, cinquante centièmes. Quarante-sept est entre les deux ! A est bien trop petit, et B bien trop grand. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « même dénominateur : je compare les numérateurs » ; « 3/10 = 30/100 » ; « j'écris tout en centièmes ». | Pour comparer des fractions décimales, je les écris avec le même dénominateur : tout en centièmes. Trois dixièmes, c'est trente centièmes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La gourde du cycliste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une route de campagne ; Ti Margo, casque et maillot, s'arrête à vélo et boit à sa gourde d'un litre. | Salut ! Pause pendant ma balade à vélo. Ma gourde contient un litre d'eau. |
| 01-question | « avant la pause : 4/10 L » ; « après la pause : 35/100 L ». Choix A « avant la pause », B « après la pause », C « autant ». | Question ! Avant la pause, j'ai bu quatre dixièmes de litre. Après, trente-cinq centièmes de litre. Quand ai-je bu le plus ? A : avant la pause. B : après la pause. C : autant. Mets pause, et choisis ! |
| 01b-reponse | « 4/10 = 40/100 » ; « 40/100 > 35/100 » ; sous B : « 35 > 4, mais ce sont des centièmes » ; le choix A s'éclaire. | Réponse A ! Quatre dixièmes, c'est quarante centièmes : plus que trente-cinq centièmes. B s'est fait piéger par le trente-cinq ! |
| 02-commentaire | « 40/100 + 35/100 = …/100 ? ». | À toi : combien de centièmes de litre ai-je bus en tout ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 14 — `decimal_puissance_dix` — « Multiplier ou diviser un décimal par 10, 100 ou 1 000 »

### Paysage (≈ 1 min 30) — « Les tôles de la tôlière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier ; Lina, gants épais et lunettes, plie une feuille de métal sur une grande presse ; des tôles empilées ; « une tôle : 0,75 mm ». | Salut ! Lina est tôlière : elle découpe et plie des feuilles de métal, les tôles. Chaque tôle a une épaisseur de zéro virgule soixante-quinze millimètre. |
| 01-fois10 | Une pile de 10 tôles ; le tableau « dizaines · unités · dixièmes · centièmes » : les chiffres 7 et 5 glissent d'un rang vers la gauche ; « 0,75 × 10 = 7,5 ». | Une pile de dix tôles : zéro virgule soixante-quinze fois dix, sept virgule cinq millimètres. Chaque chiffre glisse d'un rang vers la gauche : les dixièmes deviennent des unités. |
| 02-fois100 | Une pile de 100 tôles ; les chiffres glissent de deux rangs ; « 0,75 × 100 = 75 ». | Cent tôles : fois cent, chaque chiffre glisse de deux rangs. Soixante-quinze millimètres. |
| 03-divise | « 75 ÷ 10 = 7,5 » ; les chiffres glissent d'un rang vers la droite. | Et pour diviser par dix, chaque chiffre glisse d'un rang vers la droite : soixante-quinze divisé par dix, sept virgule cinq. |
| 04-question | Une tôle plus épaisse : « 1,2 mm » ; « une pile de 10 ? ». Choix A « 11,2 mm », B « 1,20 mm », C « 12 mm ». | Question ! Une tôle plus épaisse mesure un virgule deux millimètre. Quelle est l'épaisseur d'une pile de dix ? A : onze virgule deux millimètres. B : un virgule vingt millimètre. C : douze millimètres. Mets pause, et choisis ! |
| 04b-reponse | Le tableau : 1,2 devient 12 ; « 1,2 × 10 = 12 » ; sous A : « + 10 » ; sous B : « un 0 au bout ne change rien » ; le choix C s'éclaire. | Réponse C ! Fois dix, chaque chiffre glisse d'un rang vers la gauche : douze millimètres. A a ajouté dix au lieu de multiplier. Et B a juste ajouté un zéro au bout : ça ne change rien ! |
| 05-question | Lina empile 1 000 tôles de « 0,75 mm ». Choix A « 750 mm », B « 75 mm », C « 7 500 mm ». | Question ! Lina empile mille tôles de zéro virgule soixante-quinze millimètre. Quelle hauteur ? A : sept cent cinquante millimètres. B : soixante-quinze millimètres. C : sept mille cinq cents millimètres. Mets pause, et choisis ! |
| 05b-reponse | Le tableau : les chiffres glissent de trois rangs ; « 0,75 × 1 000 = 750 » ; sous B : « c'est × 100 » ; sous C : « un rang de trop » ; le choix A s'éclaire. | Réponse A ! Fois mille, chaque chiffre glisse de trois rangs vers la gauche : sept cent cinquante millimètres. B, c'est fois cent, et C a glissé d'un rang de trop. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « × 10, × 100, × 1 000 : 1, 2, 3 rangs vers la gauche » ; « ÷ 10 : 1 rang vers la droite » ; « pas de 0 collé au bout d'un décimal ». | Fois dix, fois cent, fois mille : chaque chiffre glisse d'un, deux ou trois rangs vers la gauche. Divisé par dix : un rang vers la droite. Et on ne colle pas un zéro au bout d'un nombre décimal ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les foulées en forêt »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chemin de forêt ; Ti Margo court, chaque foulée marquée au sol par une empreinte ; « 1 foulée : 1,25 m ». | Salut ! Je cours dans la forêt. Une de mes foulées mesure un virgule vingt-cinq mètre. |
| 01-question | « 100 foulées : 1,25 × 100 ». Choix A « 101,25 m », B « 125 m », C « 12,5 m ». | Question ! Combien de mètres pour cent foulées ? A : cent un virgule vingt-cinq mètres. B : cent vingt-cinq mètres. C : douze virgule cinq mètres. Mets pause, et choisis ! |
| 01b-reponse | « 1,25 × 100 = 125 » ; les chiffres glissent de deux rangs vers la gauche ; sous A : « + 100 » ; sous C : « × 10 » ; le choix B s'éclaire. | Réponse B ! Fois cent, chaque chiffre glisse de deux rangs vers la gauche : cent vingt-cinq mètres. A a ajouté cent, et C a multiplié par dix seulement. |
| 02-commentaire | « 1,25 × 1 000 = ? ». | À toi : et pour mille foulées, combien de mètres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 15 — `decimal_ajouter_dixiemes` — « Ajouter ou retirer des dixièmes et des centièmes »

### Paysage (≈ 1 min 30) — « La balance du charcutier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une charcuterie ; Mathis, tablier rayé, coupe du jambon en fines tranches ; sa balance affiche « 0,45 kg ». | Salut ! Mathis est charcutier : il prépare les jambons et les saucisses, et il coupe les tranches à la demande. Sa balance affiche zéro virgule quarante-cinq kilo. |
| 01-dixieme | Il ajoute une tranche : « + 0,1 kg » ; « 0,45 + 0,1 = 0,55 » ; seul le chiffre des dixièmes change, en couleur. | Il ajoute une tranche d'un dixième de kilo : zéro virgule quarante-cinq plus zéro virgule un, zéro virgule cinquante-cinq. Seul le chiffre des dixièmes change. |
| 02-centieme | Un petit morceau : « + 0,01 kg » ; « 0,55 + 0,01 = 0,56 » ; seul le chiffre des centièmes change. | Un petit morceau d'un centième de kilo : zéro virgule cinquante-six. Cette fois, c'est le chiffre des centièmes qui change. |
| 03-passage | « 0,95 + 0,1 = 1,05 » ; « 10 dixièmes = 1 unité » ; le chiffre des unités passe à 1. | Et si on dépasse ? Zéro virgule quatre-vingt-quinze plus un dixième : dix dixièmes font une unité. Un virgule zéro cinq. |
| 04-question | Des saucisses sur la balance : « 1,38 kg » ; « + 0,1 kg ». Choix A « 1,48 kg », B « 1,39 kg », C « 2,38 kg ». | Question ! Pour une cliente, la balance affiche un virgule trente-huit kilo de saucisses. Mathis en ajoute un dixième de kilo. Combien maintenant ? A : un virgule quarante-huit. B : un virgule trente-neuf. C : deux virgule trente-huit. Mets pause, et choisis ! |
| 04b-reponse | « 1,38 + 0,1 = 1,48 » ; le 3 des dixièmes devient 4 ; sous B : « + 1 centième » ; sous C : « + 1 unité » ; le choix A s'éclaire. | Réponse A ! Un dixième de plus : le chiffre des dixièmes passe de trois à quatre. Un virgule quarante-huit. B a ajouté un centième, et C une unité entière ! |
| 05-question | Une barquette de pâté : « 2,45 € » ; « remise : 5 centimes ». Choix A « 1,95 € », B « 2,40 € », C « 2,35 € ». | Question ! Une barquette de pâté coûte deux virgule quarante-cinq euros. Mathis fait une remise de cinq centimes. Quel est le nouveau prix ? A : un virgule quatre-vingt-quinze euro. B : deux virgule quarante euros. C : deux virgule trente-cinq euros. Mets pause, et choisis ! |
| 05b-reponse | « 5 centimes = 0,05 € » ; « 2,45 − 0,05 = 2,40 » ; sous A : « retiré 0,5 € » ; sous C : « retiré 0,1 € » ; le choix B s'éclaire. | Réponse B ! Cinq centimes, c'est cinq centièmes d'euro : zéro virgule zéro cinq. Deux virgule quarante-cinq moins zéro virgule zéro cinq, deux virgule quarante euros. A a retiré cinquante centimes, et C dix centimes. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « + 0,1 : le chiffre des dixièmes change » ; « + 0,01 : celui des centièmes » ; « 10 dixièmes = 1 unité » ; « 10 centièmes = 1 dixième ». | Ajouter un dixième change le chiffre des dixièmes ; ajouter un centième, celui des centièmes. Et dix dixièmes font une unité, dix centièmes font un dixième. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La barre du saut à la perche »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade ; Ti Margo, perche à la main, regarde la barre posée à « 2,85 m ». | Salut ! Concours de saut à la perche ! Je viens de passer la barre à deux virgule quatre-vingt-cinq mètres. |
| 01-question | « 2,85 m + 5 cm » ; « 5 cm = 0,05 m ». Choix A « 3,35 m », B « 2,86 m », C « 2,9 m ». | Question ! Le juge monte la barre de cinq centimètres : cinq centièmes de mètre. À quelle hauteur ? A : trois virgule trente-cinq mètres. B : deux virgule quatre-vingt-six mètres. C : deux virgule neuf mètres. Mets pause, et choisis ! |
| 01b-reponse | « 2,85 + 0,05 = 2,90 = 2,9 » ; « 10 centièmes = 1 dixième » ; sous A : « + 0,5 m » ; sous B : « + 0,01 m » ; le choix C s'éclaire. | Réponse C ! Quatre-vingt-cinq centièmes plus cinq centièmes, quatre-vingt-dix centièmes : deux virgule quatre-vingt-dix, c'est deux virgule neuf mètres. A a ajouté cinquante centimètres, et B un seul centimètre ! |
| 02-commentaire | « 2,9 m + 0,1 m = ? ». | À toi : si je passe, le juge monte la barre d'un dixième de mètre. Quelle sera la nouvelle hauteur ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 16 — `decimal_defi` — « Résoudre un défi sur les nombres décimaux »

### Paysage (≈ 1 min 30) — « Les valises de la bagagiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un aéroport, au pied d'un avion ; Rose, gilet fluo et casque anti-bruit, charge des valises sur un tapis roulant ; une balance ; « au plus 23 kg ». | Salut ! Rose est bagagiste : elle charge les valises dans les avions. Pour protéger le dos des bagagistes, une valise ne doit pas dépasser vingt-trois kilos. |
| 01-defi | Trois valises sur la balance : « 22,8 kg », « 23,05 kg », « 22,95 kg ». | Le défi : trois valises arrivent sur sa balance. Vingt-deux virgule huit, vingt-trois virgule zéro cinq, et vingt-deux virgule quatre-vingt-quinze kilos. |
| 02-comparer | Chaque masse comparée à « 23 » : « 22,8 < 23 » ; « 22,95 < 23 » ; « 23,05 > 23 » ; la valise de 23,05 kg s'éclaire en rouge. | Je compare chacune à vingt-trois. Vingt-deux virgule huit et vingt-deux virgule quatre-vingt-quinze ont vingt-deux unités : en dessous. Vingt-trois virgule zéro cinq dépasse, de cinq centièmes ! |
| 03-arrondi | « 23,05 → 23 à l'unité près » barré ; « 23,05 > 23 » ; « pour une limite : le vrai nombre ». | Attention : arrondie à l'unité, elle ferait vingt-trois kilos. Mais pour une limite, je compare le vrai nombre : elle dépasse. |
| 04-question | Une valise : « 23,4 kg » ; « combien retirer, au minimum ? ». Choix A « 4 kg », B « 0,4 kg », C « 1 kg ». | Question ! Une valise pèse vingt-trois virgule quatre kilos. Combien faut-il en retirer, au minimum, pour qu'elle ne dépasse plus ? A : quatre kilos. B : zéro virgule quatre kilo. C : un kilo. Mets pause, et choisis ! |
| 04b-reponse | « 23,4 − 0,4 = 23 » ; sous A : « 4 unités : bien trop » ; sous C : « ça passe, mais ce n'est pas le minimum » ; le choix B s'éclaire. | Réponse B ! Elle dépasse de quatre dixièmes : vingt-trois virgule quatre moins zéro virgule quatre, vingt-trois pile. A prend le quatre pour des unités. Et C retire plus qu'il ne faut ! |
| 05-question | Une valise : « 22,1 kg » ; des livres de « 0,4 kg » ajoutés un par un ; « à partir de combien de livres > 23 kg ? ». Choix A « 3 livres », B « 2 livres », C « 4 livres ». | Question ! Une valise pèse vingt-deux virgule un kilos. Le voyageur y ajoute des livres de zéro virgule quatre kilo, un par un. À partir de combien de livres dépasse-t-elle vingt-trois kilos ? A : trois livres. B : deux livres. C : quatre livres. Mets pause, et choisis ! |
| 05b-reponse | « 22,1 → 22,5 → 22,9 → 23,3 » ; au 3e livre : « 23,3 > 23 » ; sous B : « 22,9 : encore en dessous » ; sous C : « un livre de trop » ; le choix A s'éclaire. | Réponse A ! Un livre : vingt-deux virgule cinq. Deux livres : vingt-deux virgule neuf, encore en dessous. Trois livres : vingt-trois virgule trois, ça dépasse ! B s'arrête trop tôt, et C trop tard. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « pour une limite : le vrai nombre, pas l'arrondi » ; « j'aligne les virgules » ; « j'avance pas à pas ». | Pour une limite, je compare le vrai nombre, pas son arrondi. J'aligne les virgules, je compare les unités, les dixièmes, les centièmes, et j'avance pas à pas. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le record du club »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sac de sable de saut en longueur ; Ti Margo en tenue d'athlète ; un tableau « record du club : 3,6 m » ; « mon saut : 3,45 m ». | Salut ! Le record de mon club au saut en longueur, c'est trois virgule six mètres. Moi, je saute trois virgule quarante-cinq mètres. |
| 01-question | « + 0,05 m à chaque saut » ; « record battu au bout de combien de sauts ? ». Choix A « 3 sauts », B « 2 sauts », C « 4 sauts ». | Question ! À chaque nouveau saut, je gagne cinq centièmes de mètre. Au bout de combien de sauts je bats le record ? A : trois sauts. B : deux sauts. C : quatre sauts. Mets pause, et choisis ! |
| 01b-reponse | « 3,50 → 3,55 → 3,60 → 3,65 » ; au 3e saut : « 3,60 = 3,6 : égalité » ; au 4e : « 3,65 > 3,6 » ; sous A : « égalité, pas battu » ; sous B : « trop tôt » ; le choix C s'éclaire. | Réponse C ! Trois virgule cinquante, trois virgule cinquante-cinq, trois virgule soixante : égalité, pas encore battu ! Au quatrième saut, trois virgule soixante-cinq : record battu ! A s'arrête à l'égalité, et B bien trop tôt. |
| 02-commentaire | « 3,45 m + 0,05 m à chaque saut » ; « 3,8 m : au bout de combien de sauts ? ». | À toi : au bout de combien de sauts j'atteins trois virgule huit mètres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
