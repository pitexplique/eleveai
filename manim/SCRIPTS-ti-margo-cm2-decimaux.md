# Ti Margo : fin du CM2, lot 2, nombres décimaux (11 micros), paysage + short, 16/12/2026

Plan : `manim/REPRISE-ti-margo-cm2-fin.md` (lot 2, n° 10 à 20). Micros, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm2/microSkills.ts` :
`decimal_lire`, `decimal_fraction`, `decimal_somme_fractions`, `fraction_decimale_comparer`, `fraction_decimale_ordonner`,
`decimal_diviser_puissance_dix`, `decimal_valeur_chiffre`, `decimal_comparer`, `decimal_ordonner`, `decimal_arrondir`, `decimal_defi`.
Périmètre et pièges : banques du coach `lib/tutor-v4/questionBank/cm2/maths/nombres-decimaux.bank.ts` et `decimaux-fractions-decimales.bank.ts`
(niveau CM2 : jusqu'aux MILLIÈMES ; fractions sur 10, 100, 1 000 ; diviser par 10, 100, 1 000 avec le tableau de numération).
Le CM1 Ti Margo fait aussi lire, fraction décimale, valeur d'un chiffre, comparer, ranger, arrondir, somme de fractions, défi
(`SCRIPTS-ti-margo-cm1-nombres-decimaux.md` : grutière, verrier, bouchère, scaphandrier, cordière, marbrier, doreuse, sellier, bagagiste… ;
crocodile, grenouille, 100 mètres, lancer du poids, escargots, girafe, baleine, perche) : ici, autres métiers, autres histoires, et les millièmes.

Règles suivies (les mêmes qu'au lot 1, `SCRIPTS-ti-margo-cm2-entiers-fractions.md`) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, métier MANUEL, la question vient de son travail : vendangeuse, carrossier,
  blanchisseuse, pompière, affineur, coursier à vélo, prothésiste dentaire, camionneur, oléicultrice, éclusier, sauveteuse en mer
  (6 femmes, 5 hommes). Contrôlé le 16/12 par grep -i sur le TEXTE ENTIER des `manim/SCRIPTS-ti-margo-*.md` : vendangeu, carrossi, blanchiss,
  pompière, affineu, coursi, prothésiste, camionneu, oléicult, éclusi, sauveteu → 0 occurrence chacun. Aucun lieu nommé dans les paysages.
- Shorts : sport (luge, saut en hauteur, aviron, cyclistes, patinage de vitesse, triple saut, javelot) ou nature (fourmi, mangues, saumons,
  requin-baleine). Une seule touche réunionnaise sur les 22 vidéos (≈ 4 %) : le requin-baleine (short 19).
- À l'écran : nombres décimaux écrits GROS, virgule bien visible ; tableau de numération (unités | dixièmes | centièmes | millièmes) dès qu'on
  parle de rangs ; fractions décimales EMPILÉES ; les chiffres qui glissent d'un rang (15) ; la droite entre deux entiers avec son milieu (19).
- Pièges (indices du coach) : le zéro oublié ou mal placé ; centièmes pris pour des dixièmes ou des millièmes ; le dénominateur qui ne dit pas le
  nombre de chiffres ; le plus de chiffres = le plus grand ; ranger dans le mauvais sens ; multiplier au lieu de diviser ; glisser d'un mauvais
  nombre de rangs ; arrondir au mauvais rang ; ne pas arrondir.
- Compte à rebours de 8 s, barre visible. 33 questions : 11 A, 11 B, 11 C ; dans un épisode, jamais deux fois la même lettre ; les choix chiffrés
  jamais rangés dans l'ordre ; jamais deux choix de même texte (`verifier-voix.py`).
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit. Les nombres sont dits
  « douze virgule trois cent soixante-quinze » ; les signes « < », « > », « = », « ÷ » à l'écran, « plus petit que », « plus grand que », « égal »,
  « divisé par » à la voix.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons du CE2 et du CM1 : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; choix longs (ordres de trois nombres) sur deux lignes au plus, en grand ; étiquettes à ≥ 15 px ; réponses loin des cartes.

État : écrit le 16/12/2026 ; « Go, voix validées » de Frédéric le 16/12, sans retouche. Socle commité.

Séries prévues : `margo-nd-cm2` (shorts) et `margo-nd-cm2-paysage`. YouTube : une paire par jour, du 18/12/2028 au 28/12/2028 (pré-réservé le 16/12
dans `dates-youtube-reservees.md`). Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 10 à 20.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 10 | `decimal_lire` | lire-decimal | La cagette de la vendangeuse | La luge | B, C · A | 18/12/2028 |
| 11 | `decimal_fraction` | fraction-decimale | La peinture du carrossier | La fourmi | C, A · B | 19/12/2028 |
| 12 | `decimal_somme_fractions` | somme-fractions | Les chariots de la blanchisseuse | Le saut en hauteur | A, B · C | 20/12/2028 |
| 13 | `fraction_decimale_comparer` | comparer-fractions | Les réservoirs de la pompière | L'aviron | C, B · A | 21/12/2028 |
| 14 | `fraction_decimale_ordonner` | ranger-fractions | Les fromages de l'affineur | Les mangues | A, C · B | 22/12/2028 |
| 15 | `decimal_diviser_puissance_dix` | diviser-10-100-1000 | Les colis du coursier | Les dix cyclistes | B, A · C | 23/12/2028 |
| 16 | `decimal_valeur_chiffre` | valeur-chiffre | La dent de la prothésiste | Le patinage de vitesse | C, A · B | 24/12/2028 |
| 17 | `decimal_comparer` | comparer-decimaux | Le pont du camionneur | Le triple saut | A, B · C | 25/12/2028 |
| 18 | `decimal_ordonner` | ranger-decimaux | L'huile de l'oléicultrice | Les saumons | B, C · A | 26/12/2028 |
| 19 | `decimal_arrondir` | arrondir | L'écluse de l'éclusier | Le requin-baleine | C, A · B | 27/12/2028 |
| 20 | `decimal_defi` | decimaux-defi | Le canot de la sauveteuse | Le javelot | A, B · C | 28/12/2028 |

---

## 10 — `decimal_lire` — « Lire et écrire un nombre décimal »

### Paysage (≈ 1 min 30) — « La cagette de la vendangeuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une vigne en automne ; Rose, chapeau de paille et sécateur, coupe des grappes et remplit sa cagette ; au bout du rang, une balance. | Salut ! Rose est vendangeuse : elle coupe les grappes de raisin, une à une, et remplit sa cagette. Au bout du rang, une balance pèse chaque cagette, au gramme près. |
| 01-lire | La balance : « 12,375 kg » en gros ; « 12 » en bleu, « 375 » en orange. | La balance affiche douze virgule trois cent soixante-quinze. Avant la virgule, douze : la partie entière, douze kilos. Après la virgule, trois cent soixante-quinze millièmes. |
| 02-rangs | Le tableau « unités · dixièmes · centièmes · millièmes » : « 12 , 3 7 5 » ; le « 5 » s'éclaire sous « millièmes ». | Trois chiffres après la virgule : le dernier est au rang des millièmes. Douze virgule trois cent soixante-quinze, c'est douze unités et trois cent soixante-quinze millièmes. |
| 03-zero | Une petite cagette : « 9,08 kg » ; dans le tableau, « 0 » sous « dixièmes », « 8 » sous « centièmes » ; « aucun dixième ». | Une petite cagette pèse neuf virgule zéro huit : neuf unités et huit centièmes. Le zéro garde la place des dixièmes : il n'y a aucun dixième. |
| 04-question | Le carnet du chef de vigne : « 8 unités et 46 millièmes ». Choix A « 8,46 », B « 8,046 », C « 8,406 ». | Question ! Le chef de vigne note une cagette : huit unités et quarante-six millièmes. Comment s'écrit ce nombre ? A : huit virgule quarante-six. B : huit virgule zéro quarante-six. C : huit virgule quatre cent six. Mets pause, et choisis ! |
| 04b-reponse | Le tableau : « 8 , 0 4 6 » ; le « 6 » sous « millièmes » ; sous A : « 46 centièmes » ; sous C : « 406 millièmes » ; le choix B s'éclaire. | Réponse B ! Quarante-six millièmes : trois chiffres après la virgule, et le six tombe au rang des millièmes. Huit virgule zéro quarante-six. A écrit quarante-six centièmes, et C quatre cent six millièmes ! |
| 05-question | Une cagette : « 15,07 kg ». Choix A « 15 unités et 7 dixièmes », B « 15 unités et 7 millièmes », C « 15 unités et 7 centièmes ». | Question ! Une cagette pèse quinze virgule zéro sept. Comment le dire en unités ? A : quinze unités et sept dixièmes. B : quinze unités et sept millièmes. C : quinze unités et sept centièmes. Mets pause, et choisis ! |
| 05b-reponse | Le tableau : « 15 , 0 7 » ; le « 0 » sous « dixièmes », le « 7 » sous « centièmes » ; sous A : « le 0 oublié » ; sous B : « 3e rang : millièmes » ; le choix C s'éclaire. | Réponse C ! Le zéro est aux dixièmes, et le sept au deuxième rang après la virgule : les centièmes. Quinze unités et sept centièmes. A oublie le zéro, et B va trop loin : les millièmes, c'est le troisième rang ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1er rang après la virgule : dixièmes ; 2e : centièmes ; 3e : millièmes » ; « 12,375 = 12 unités et 375 millièmes » ; « un 0 garde la place ». | Après la virgule viennent les dixièmes, les centièmes, puis les millièmes. Douze virgule trois cent soixante-quinze, c'est douze unités et trois cent soixante-quinze millièmes. Un zéro garde la place d'un rang vide. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La luge »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste de glace qui serpente ; Ti Margo, casque et combinaison, allongé sur sa luge ; un grand chrono. | Salut ! En luge, le chrono est si précis qu'il compte les millièmes de seconde ! |
| 01-question | Le chrono : « 48 s et 35 millièmes ». Choix A « 48,035 », B « 48,35 », C « 48,305 ». | Question ! Mon temps : quarante-huit secondes et trente-cinq millièmes. Comment l'écrire ? A : quarante-huit virgule zéro trente-cinq. B : quarante-huit virgule trente-cinq. C : quarante-huit virgule trois cent cinq. Mets pause, et choisis ! |
| 01b-reponse | Le tableau : « 48 , 0 3 5 » ; sous B : « 35 centièmes » ; sous C : « 305 millièmes » ; le choix A s'éclaire. | Réponse A ! Trente-cinq millièmes : trois chiffres après la virgule, zéro, trois, cinq. B écrit trente-cinq centièmes, et C trois cent cinq millièmes ! |
| 02-commentaire | Le chrono : « 48 s et 7 millièmes ? ». | À toi : comment écris-tu quarante-huit secondes et sept millièmes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 11 — `decimal_fraction` — « Relier fraction décimale et nombre décimal »

### Paysage (≈ 1 min 30) — « La peinture du carrossier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de carrosserie ; Hugo, combinaison et masque, ponce une portière cabossée ; à côté, un pistolet à peinture et une petite jauge. | Salut ! Hugo est carrossier : il répare les voitures cabossées, puis il les repeint. Sa jauge mesure l'épaisseur de la peinture, en millimètres. |
| 01-couche | La jauge sur la portière : « 35/100 mm » (empilé) ; puis « = 0,35 mm ». | La première couche mesure trente-cinq centièmes de millimètre. En nombre décimal : zéro virgule trente-cinq. |
| 02-regle | Trois lignes : « 7/10 = 0,7 » (1 chiffre après la virgule), « 35/100 = 0,35 » (2 chiffres), « 125/1000 = 0,125 » (3 chiffres). | Le dénominateur dit le nombre de chiffres après la virgule : sur dix, un ; sur cent, deux ; sur mille, trois. Sept dixièmes, zéro virgule sept. Cent vingt-cinq millièmes, zéro virgule cent vingt-cinq. |
| 03-unite | « 100/100 = 1 » ; « 245/100 = 2,45 ». | Et deux cent quarante-cinq centièmes ? Cent centièmes font une unité : deux virgule quarante-cinq. |
| 04-question | Le vernis sur la portière : « 4/1000 mm ». Choix A « 0,04 », B « 0,4 », C « 0,004 ». | Question ! La couche de vernis mesure quatre millièmes de millimètre. Quel nombre décimal ? A : zéro virgule zéro quatre. B : zéro virgule quatre. C : zéro virgule zéro zéro quatre. Mets pause, et choisis ! |
| 04b-reponse | « 4/1000 = 0,004 » ; sous A : « 4/100 » ; sous B : « 4/10 » ; le choix C s'éclaire. | Réponse C ! Sur mille : trois chiffres après la virgule. Zéro, zéro, quatre : zéro virgule zéro zéro quatre. A, ce sont quatre centièmes, et B quatre dixièmes ! |
| 05-question | La couche d'apprêt : « 1,06 mm ». Choix A « 106/100 », B « 16/100 », C « 106/10 » (empilés). | Question ! La couche d'apprêt mesure un virgule zéro six millimètre. Quelle fraction décimale ? A : cent six centièmes. B : seize centièmes. C : cent six dixièmes. Mets pause, et choisis ! |
| 05b-reponse | « 1,06 = 106/100 » ; sous B : « 16/100 = 0,16 » ; sous C : « 106/10 = 10,6 » ; le choix A s'éclaire. | Réponse A ! Deux chiffres après la virgule : des centièmes. Un virgule zéro six, c'est cent six centièmes. B oublie l'unité, et C prend des dixièmes : cent six dixièmes, ce serait dix virgule six ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « sur 10 : 1 chiffre après la virgule ; sur 100 : 2 ; sur 1 000 : 3 » ; « 35/100 = 0,35 » ; « 4/1000 = 0,004 ». | Le dénominateur dit combien de chiffres après la virgule : sur dix, un ; sur cent, deux ; sur mille, trois. Trente-cinq centièmes, zéro virgule trente-cinq. Quatre millièmes, zéro virgule zéro zéro quatre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La fourmi »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo à plat ventre dans l'herbe, une loupe à la main ; une grosse fourmi marche le long d'une règle ; « 7 mm = 7/10 cm ». | Salut ! Une fourmi marche le long de ma règle. Elle mesure sept millimètres : sept dixièmes de centimètre. |
| 01-question | « 7/10 cm » ; Choix A « 0,07 », B « 0,7 », C « 0,007 ». | Question ! Sept dixièmes de centimètre, en nombre décimal ? A : zéro virgule zéro sept. B : zéro virgule sept. C : zéro virgule zéro zéro sept. Mets pause, et choisis ! |
| 01b-reponse | « 7/10 = 0,7 » ; sous A : « 7/100 » ; sous C : « 7/1000 » ; le choix B s'éclaire. | Réponse B ! Sur dix : un seul chiffre après la virgule. Zéro virgule sept centimètre ! A, ce sont des centièmes, et C des millièmes. |
| 02-commentaire | Une plus petite fourmi : « 5/10 cm = ? ». | À toi : une autre fourmi mesure cinq dixièmes de centimètre. Écris-le en nombre décimal ! Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 12 — `decimal_somme_fractions` — « Écrire un décimal comme une somme de fractions décimales »

### Paysage (≈ 1 min 30) — « Les chariots de la blanchisseuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande blanchisserie ; Anaïs, blouse et gants, plie des draps à la sortie d'une énorme machine ; un chariot de linge sur une balance. | Salut ! Anaïs est blanchisseuse : elle lave, sèche et plie le linge des hôtels et des hôpitaux. Elle pèse chaque chariot de linge. |
| 01-decouper | La balance : « 35,78 kg » ; puis « 35,78 = 35 + 7/10 + 8/100 » (fractions empilées). | Ce chariot pèse trente-cinq virgule soixante-dix-huit kilos. Je le découpe : trente-cinq, plus sept dixièmes, plus huit centièmes. |
| 02-rangs | Le tableau « 35 , 7 8 » ; une flèche du « 7 » vers « 7/10 », une du « 8 » vers « 8/100 ». | Le premier chiffre après la virgule compte les dixièmes ; le deuxième, les centièmes. |
| 03-zero | Un chariot : « 12,405 kg » ; le tableau « 12 , 4 0 5 » ; « 12,405 = 12 + 4/10 + 5/1000 ». | Avec un zéro : douze virgule quatre cent cinq. Douze, plus quatre dixièmes, plus cinq millièmes. Le zéro des centièmes ne compte rien : on ne l'écrit pas dans la somme. |
| 04-question | Un chariot de serviettes : « 14,07 kg ». Choix A « 14 + 7/100 », B « 14 + 7/10 », C « 14 + 7/1000 ». | Question ! Un chariot de serviettes pèse quatorze virgule zéro sept kilos. Quelle somme est égale ? A : quatorze plus sept centièmes. B : quatorze plus sept dixièmes. C : quatorze plus sept millièmes. Mets pause, et choisis ! |
| 04b-reponse | Le tableau « 14 , 0 7 » ; sous B : « 7 aux dixièmes ? non » ; sous C : « 7 aux millièmes ? non » ; le choix A s'éclaire. | Réponse A ! Le zéro est aux dixièmes, le sept aux centièmes : quatorze plus sept centièmes. B met le sept aux dixièmes, et C aux millièmes ! |
| 05-question | Le carnet d'Anaïs : « 6 + 3/10 + 2/100 + 5/1000 ». Choix A « 6,523 », B « 6,325 », C « 6,352 ». | Question ! Anaïs note : six, plus trois dixièmes, plus deux centièmes, plus cinq millièmes. Quel nombre ? A : six virgule cinq cent vingt-trois. B : six virgule trois cent vingt-cinq. C : six virgule trois cent cinquante-deux. Mets pause, et choisis ! |
| 05b-reponse | Le tableau « 6 , 3 2 5 » ; sous A : « à l'envers » ; sous C : « centièmes et millièmes échangés » ; le choix B s'éclaire. | Réponse B ! Trois aux dixièmes, deux aux centièmes, cinq aux millièmes : six virgule trois cent vingt-cinq. A lit les fractions à l'envers, et C échange les centièmes et les millièmes ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 35,78 = 35 + 7/10 + 8/100 » ; « 1er chiffre : dixièmes ; 2e : centièmes ; 3e : millièmes » ; « un 0 ne s'écrit pas dans la somme ». | Un nombre décimal se découpe en partie entière, dixièmes, centièmes et millièmes. Trente-cinq virgule soixante-dix-huit, c'est trente-cinq plus sept dixièmes plus huit centièmes. Un zéro ne compte rien : on ne l'écrit pas dans la somme. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le saut en hauteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade ; Ti Margo, en tenue d'athlète, devant le tapis ; la barre, et un panneau « 2,05 m ». | Salut ! Au saut en hauteur, la barre est à deux virgule zéro cinq mètres ! |
| 01-question | « 2,05 = ? » ; Choix A « 2 + 5/10 », B « 2 + 5/1000 », C « 2 + 5/100 ». | Question ! Quelle somme est égale à deux virgule zéro cinq ? A : deux plus cinq dixièmes. B : deux plus cinq millièmes. C : deux plus cinq centièmes. Mets pause, et choisis ! |
| 01b-reponse | Le tableau « 2 , 0 5 » ; sous A : « le 0 oublié » ; sous B : « trop loin » ; le choix C s'éclaire. | Réponse C ! Le zéro est aux dixièmes, le cinq aux centièmes : deux plus cinq centièmes. A oublie le zéro, et B va jusqu'aux millièmes ! |
| 02-commentaire | La barre monte : « 2,12 m = ? ». | À toi : la barre monte à deux virgule douze. Écris-le en somme de fractions ! Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 13 — `fraction_decimale_comparer` — « Comparer et encadrer des fractions décimales »

### Paysage (≈ 1 min 30) — « Les réservoirs de la pompière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une caserne ; Clara, casque et veste de feu, vérifie son camion rouge ; deux réservoirs d'eau transparents, à moitié pleins. | Salut ! Clara est pompière : elle éteint les feux et secourt les gens. Dans son camion, il y a deux réservoirs d'eau. |
| 01-deux | Réservoir 1 : « 7/10 » rempli ; réservoir 2 : « 65/100 » rempli ; « lequel contient le plus ? ». | Le premier est rempli aux sept dixièmes ; le second, aux soixante-cinq centièmes. Lequel contient le plus d'eau ? |
| 02-comparer | « 7/10 = 70/100 » ; « 70/100 > 65/100 » ; le réservoir 1 s'éclaire. | Je mets les deux en centièmes : sept dixièmes, c'est soixante-dix centièmes. Soixante-dix centièmes est plus grand que soixante-cinq centièmes : le premier contient le plus. |
| 03-encadrer | « 347/100 = 3,47 » ; « 3 < 347/100 < 4 ». | Pour encadrer trois cent quarante-sept centièmes, je l'écris en décimal : trois virgule quarante-sept. Il est entre trois et quatre. |
| 04-question | Trois tuyaux déroulés : rouge « 4/10 km », jaune « 38/100 km », bleu « 405/1000 km ». Choix A « le rouge », B « le jaune », C « le bleu ». | Question ! Le tuyau rouge fait quatre dixièmes de kilomètre, le jaune trente-huit centièmes, le bleu quatre cent cinq millièmes. Lequel est le plus long ? A : le rouge. B : le jaune. C : le bleu. Mets pause, et choisis ! |
| 04b-reponse | « 4/10 = 400/1000 » ; « 38/100 = 380/1000 » ; « 405/1000 » ; le tuyau bleu s'allonge ; le choix C s'éclaire. | Réponse C ! En millièmes : quatre cents, trois cent quatre-vingts, quatre cent cinq. Le bleu est le plus long. A n'a que quatre cents millièmes, et B est le plus court ! |
| 05-question | La grande échelle dépliée : « 256/10 m ». Choix A « 256 et 257 », B « 25 et 26 », C « 2 560 et 2 561 ». | Question ! La grande échelle monte à deux cent cinquante-six dixièmes de mètre. Entre quels entiers ? A : deux cent cinquante-six et deux cent cinquante-sept. B : vingt-cinq et vingt-six. C : deux mille cinq cent soixante et deux mille cinq cent soixante et un. Mets pause, et choisis ! |
| 05b-reponse | « 256/10 = 25,6 » ; « 25 < 256/10 < 26 » ; sous A : « la virgule oubliée » ; sous C : « × 10 au lieu de ÷ 10 » ; le choix B s'éclaire. | Réponse B ! Deux cent cinquante-six dixièmes, c'est vingt-cinq virgule six : entre vingt-cinq et vingt-six mètres. A oublie la virgule, et C multiplie par dix au lieu de diviser ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « comparer : même dénominateur, 7/10 = 70/100 > 65/100 » ; « encadrer : 347/100 = 3,47, entre 3 et 4 ». | Pour comparer des fractions décimales, je leur donne le même dénominateur : sept dixièmes, c'est soixante-dix centièmes, plus grand que soixante-cinq centièmes. Pour encadrer, je passe au décimal : trois cent quarante-sept centièmes, trois virgule quarante-sept, entre trois et quatre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'aviron »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un plan d'eau ; trois bateaux d'aviron passent la ligne ; Ti Margo dans le dernier ; « Maya : 7/10 s d'avance », « Sarah : 75/100 s d'avance ». | Salut ! À l'aviron, j'arrive le dernier. Maya a sept dixièmes de seconde d'avance sur moi, et Sarah soixante-quinze centièmes. |
| 01-question | « 7/10 » et « 75/100 » ; Choix A « Sarah », B « Maya », C « pareil ». | Question ! Qui a le plus d'avance ? A : Sarah. B : Maya. C : elles ont autant d'avance. Mets pause, et choisis ! |
| 01b-reponse | « 7/10 = 70/100 » ; « 70/100 < 75/100 » ; sous B et C : « pas en centièmes » ; le choix A s'éclaire. | Réponse A ! Sept dixièmes, c'est soixante-dix centièmes : moins que soixante-quinze centièmes. Sarah a le plus d'avance ! B et C n'ont pas tout mis en centièmes. |
| 02-commentaire | « 3/10 km ou 301/1000 km ? ». | À toi : qui rame le plus loin, trois dixièmes de kilomètre, ou trois cent un millièmes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 14 — `fraction_decimale_ordonner` — « Ranger des fractions décimales »

### Paysage (≈ 1 min 30) — « Les fromages de l'affineur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cave fraîche aux murs de pierre ; Louis, tablier et bottes, retourne et brosse des fromages sur des planches de bois. | Salut ! Louis est affineur : dans sa cave fraîche, il retourne et brosse les fromages, jour après jour, jusqu'à ce qu'ils soient bons. |
| 01-trois | Trois petits fromages sur une balance : « 3/10 kg », « 28/100 kg », « 305/1000 kg ». | Trois petits fromages pèsent trois dixièmes, vingt-huit centièmes et trois cent cinq millièmes de kilo. Je les range du plus léger au plus lourd. |
| 02-milliemes | « 3/10 = 300/1000 » ; « 28/100 = 280/1000 » ; « 305/1000 ». | Je mets tout en millièmes : trois cents, deux cent quatre-vingts, trois cent cinq millièmes. |
| 03-ranger | Les fromages se rangent sur la planche : « 28/100 < 3/10 < 305/1000 ». | Du plus léger au plus lourd : vingt-huit centièmes, trois dixièmes, trois cent cinq millièmes. |
| 04-question | Trois tommes : « 125/100 kg », « 12/10 kg », « 1300/1000 kg ». Choix A « 12/10 », B « 1300/1000 », C « 125/100 ». | Question ! Trois tommes pèsent cent vingt-cinq centièmes, douze dixièmes et mille trois cents millièmes de kilo. Laquelle est la plus légère ? A : douze dixièmes. B : mille trois cents millièmes. C : cent vingt-cinq centièmes. Mets pause, et choisis ! |
| 04b-reponse | « 12/10 = 1,2 » ; « 125/100 = 1,25 » ; « 1300/1000 = 1,3 » ; sous B : « grand numérateur, mais la plus lourde » ; le choix A s'éclaire. | Réponse A ! Douze dixièmes, un virgule deux ; cent vingt-cinq centièmes, un virgule vingt-cinq ; mille trois cents millièmes, un virgule trois. La plus légère : douze dixièmes. B a le plus grand numérateur, mais c'est la plus lourde ! |
| 05-question | Trois morceaux : « 6/10 », « 55/100 », « 610/1000 » ; « du plus léger au plus lourd ». Choix A « 6/10 ; 55/100 ; 610/1000 », B « 610/1000 ; 6/10 ; 55/100 », C « 55/100 ; 6/10 ; 610/1000 ». | Question ! Louis range trois morceaux, du plus léger au plus lourd : six dixièmes, cinquante-cinq centièmes, six cent dix millièmes. Quel est le bon ordre ? A : six dixièmes, cinquante-cinq centièmes, six cent dix millièmes. B : six cent dix millièmes, six dixièmes, cinquante-cinq centièmes. C : cinquante-cinq centièmes, six dixièmes, six cent dix millièmes. Mets pause, et choisis ! |
| 05b-reponse | « 550/1000 < 600/1000 < 610/1000 » ; sous A : « l'ordre de l'énoncé » ; sous B : « du plus lourd au plus léger » ; le choix C s'éclaire. | Réponse C ! En millièmes : cinq cent cinquante, six cents, six cent dix. A garde l'ordre de l'énoncé, et B range du plus lourd au plus léger ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. tout avec le même dénominateur : 3/10 = 300/1000 » ; « 2. je compare les numérateurs » ; « 28/100 < 3/10 < 305/1000 ». | Pour ranger des fractions décimales, je leur donne le même dénominateur : trois dixièmes, c'est trois cents millièmes. Puis je compare les numérateurs : vingt-huit centièmes, trois dixièmes, trois cent cinq millièmes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les mangues »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Sous un manguier, Ti Margo pose trois mangues sur une petite balance : « 3/10 kg », « 312/1000 kg », « 27/100 kg ». | Salut ! J'ai cueilli trois mangues. Elles pèsent trois dixièmes, trois cent douze millièmes et vingt-sept centièmes de kilo. |
| 01-question | Choix A « 3/10 », B « 312/1000 », C « 27/100 ». | Question ! Laquelle est la plus lourde ? A : trois dixièmes. B : trois cent douze millièmes. C : vingt-sept centièmes. Mets pause, et choisis ! |
| 01b-reponse | « 300/1000 », « 312/1000 », « 270/1000 » ; la mangue B grossit ; le choix B s'éclaire. | Réponse B ! En millièmes : trois cents, trois cent douze, deux cent soixante-dix. Trois cent douze millièmes : la plus lourde ! A est un peu plus légère, et C est la plus légère. |
| 02-commentaire | « de la plus légère à la plus lourde ? ». | À toi : range mes trois mangues, de la plus légère à la plus lourde ! Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 15 — `decimal_diviser_puissance_dix` — « Diviser un décimal par 10, 100 ou 1 000 »

### Paysage (≈ 1 min 30) — « Les colis du coursier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rue ; Yanis, casque et gros sac sur le dos, pédale sur un vélo-cargo chargé de colis. | Salut ! Yanis est coursier à vélo : il livre des colis dans toute la ville, en pédalant. |
| 01-partager | Un tas « 45,6 kg » se partage en 10 colis égaux ; « 45,6 ÷ 10 ». | Il partage quarante-cinq virgule six kilos de livres en dix colis égaux : quarante-cinq virgule six divisé par dix. |
| 02-glisser | Le tableau « dizaines · unités · dixièmes · centièmes » : « 4 5 , 6 » ; chaque chiffre glisse d'un rang vers la droite → « 4 , 5 6 » ; « 45,6 ÷ 10 = 4,56 ». | Diviser par dix, c'est rendre chaque chiffre dix fois plus petit : chaque chiffre glisse d'un rang vers la droite. Les quatre dizaines deviennent quatre unités : quatre virgule cinquante-six kilos par colis. |
| 03-rangs | « ÷ 10 : 1 rang » ; « ÷ 100 : 2 rangs » ; « ÷ 1 000 : 3 rangs ». | Divisé par cent, deux rangs ; divisé par mille, trois rangs. |
| 04-question | Une palette de boîtes : « 1 000 boîtes : 345 kg » ; « 345 ÷ 1 000 ». Choix A « 3,45 », B « 0,345 », C « 34,5 ». | Question ! Une palette de mille boîtes pèse trois cent quarante-cinq kilos. Combien pèse une boîte ? A : trois virgule quarante-cinq. B : zéro virgule trois cent quarante-cinq. C : trente-quatre virgule cinq. Mets pause, et choisis ! |
| 04b-reponse | Le tableau : les chiffres glissent de 3 rangs ; « 345 ÷ 1 000 = 0,345 » ; sous A : « ÷ 100 » ; sous C : « ÷ 10 » ; le choix B s'éclaire. | Réponse B ! Trois cent quarante-cinq divisé par mille : chaque chiffre glisse de trois rangs. Zéro virgule trois cent quarante-cinq kilo. A divise par cent, et C par dix seulement ! |
| 05-question | « 100 paquets : 7,5 kg de papier » ; « 7,5 ÷ 100 ». Choix A « 0,075 », B « 0,75 », C « 0,0075 ». | Question ! Pour cent petits paquets, Yanis a sept virgule cinq kilos de papier. Combien par paquet ? A : zéro virgule zéro soixante-quinze. B : zéro virgule soixante-quinze. C : zéro virgule zéro zéro soixante-quinze. Mets pause, et choisis ! |
| 05b-reponse | Le tableau : « 7 , 5 » glisse de 2 rangs → « 0 , 0 7 5 » ; « 7,5 ÷ 100 = 0,075 » ; sous B : « 1 rang » ; sous C : « 3 rangs » ; le choix A s'éclaire. | Réponse A ! Divisé par cent : deux rangs. Zéro virgule zéro soixante-quinze kilo par paquet. B ne glisse que d'un rang, et C de trois ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « ÷ 10 : 1 rang ; ÷ 100 : 2 rangs ; ÷ 1 000 : 3 rangs, vers la droite » ; « 45,6 ÷ 10 = 4,56 ». | Diviser par dix, cent ou mille, c'est rendre chaque chiffre dix, cent ou mille fois plus petit : il glisse d'un, deux ou trois rangs vers la droite. Quarante-cinq virgule six divisé par dix, quatre virgule cinquante-six. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les dix cyclistes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une route de campagne ; Ti Margo et neuf cyclistes en maillots de toutes les couleurs ; « 10 cyclistes » ; « 38,5 km ». | Salut ! Dix cyclistes se partagent une course de trente-huit virgule cinq kilomètres, en parts égales. |
| 01-question | « 38,5 ÷ 10 » ; Choix A « 385 », B « 0,385 », C « 3,85 ». | Question ! Combien de kilomètres pour chacun ? A : trois cent quatre-vingt-cinq. B : zéro virgule trois cent quatre-vingt-cinq. C : trois virgule quatre-vingt-cinq. Mets pause, et choisis ! |
| 01b-reponse | Le tableau : « 3 8 , 5 » glisse d'un rang → « 3 , 8 5 » ; sous A : « × 10 » ; sous B : « ÷ 100 » ; le choix C s'éclaire. | Réponse C ! Trente-huit virgule cinq divisé par dix : un rang vers la droite, trois virgule quatre-vingt-cinq kilomètres ! A multiplie, et B divise par cent. |
| 02-commentaire | « et avec 100 cyclistes ? ». | À toi : et si nous étions cent cyclistes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 16 — `decimal_valeur_chiffre` — « Donner la valeur d'un chiffre dans un nombre décimal »

### Paysage (≈ 1 min 30) — « La dent de la prothésiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un petit atelier clair ; Sonia, blouse blanche et lunettes-loupes, sculpte une fausse dent ; un pied à coulisse à côté. | Salut ! Sonia est prothésiste dentaire : dans son atelier, elle fabrique de fausses dents, au millième de millimètre près. |
| 01-tableau | Le pied à coulisse : « 8,436 mm » ; le tableau « unités · dixièmes · centièmes · millièmes » : « 8 , 4 3 6 ». | Cette dent mesure huit virgule quatre cent trente-six millimètres. Dans le tableau : huit unités, quatre dixièmes, trois centièmes, six millièmes. |
| 02-trois | Le « 3 » s'éclaire sous « centièmes » ; « 3 centièmes = 0,03 ». | Le chiffre trois est au rang des centièmes : il vaut trois centièmes, zéro virgule zéro trois. |
| 03-six | Le « 6 » s'éclaire sous « millièmes » ; « 6 millièmes = 0,006 ». | Le six, au rang des millièmes : six millièmes, zéro virgule zéro zéro six. |
| 04-question | Une autre dent : « 7,259 mm » ; « que vaut le 5 ? ». Choix A « 5 dixièmes », B « 5 millièmes », C « 5 centièmes ». | Question ! Une autre dent mesure sept virgule deux cent cinquante-neuf millimètres. Que vaut le chiffre cinq ? A : cinq dixièmes. B : cinq millièmes. C : cinq centièmes. Mets pause, et choisis ! |
| 04b-reponse | Le tableau « 7 , 2 5 9 » ; le « 5 » sous « centièmes » ; sous A : « 1er rang » ; sous B : « 3e rang » ; le choix C s'éclaire. | Réponse C ! Deux aux dixièmes, cinq aux centièmes, neuf aux millièmes : le cinq vaut cinq centièmes. A prend le premier rang, et B le troisième ! |
| 05-question | « le 4 vaut 4 millièmes ? » ; Choix A « 6,014 », B « 6,41 », C « 6,041 ». | Question ! Dans quel nombre le chiffre quatre vaut-il quatre millièmes ? A : six virgule zéro quatorze. B : six virgule quarante et un. C : six virgule zéro quarante et un. Mets pause, et choisis ! |
| 05b-reponse | Trois tableaux : « 6 , 0 1 4 » (le 4 aux millièmes), « 6 , 4 1 » (aux dixièmes), « 6 , 0 4 1 » (aux centièmes) ; le choix A s'éclaire. | Réponse A ! Dans six virgule zéro quatorze, le quatre est au troisième rang après la virgule : les millièmes. Dans B, il vaut quatre dixièmes, et dans C, quatre centièmes ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « la valeur d'un chiffre dépend de son rang » ; « 8,436 : 4 dixièmes, 3 centièmes, 6 millièmes ». | La valeur d'un chiffre dépend de son rang. Dans huit virgule quatre cent trente-six : quatre dixièmes, trois centièmes, six millièmes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le patinage de vitesse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un anneau de glace ; une patineuse en combinaison passe la ligne ; Ti Margo, bonnet, tient le chrono : « 34,08 s ». | Salut ! Sur la glace, la patineuse finit son tour en trente-quatre virgule zéro huit secondes. |
| 01-question | « 34,08 » ; « que vaut le 8 ? ». Choix A « 8 dixièmes », B « 8 centièmes », C « 8 unités ». | Question ! Que vaut le chiffre huit ? A : huit dixièmes. B : huit centièmes. C : huit unités. Mets pause, et choisis ! |
| 01b-reponse | Le tableau « 34 , 0 8 » ; le « 8 » sous « centièmes » ; sous A : « le 0 oublié » ; sous C : « après la virgule ! » ; le choix B s'éclaire. | Réponse B ! Zéro aux dixièmes, huit aux centièmes : huit centièmes de seconde ! A oublie le zéro, et C le croit avant la virgule. |
| 02-commentaire | « et le 3 ? ». | À toi : et le chiffre trois, que vaut-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 17 — `decimal_comparer` — « Comparer des nombres décimaux »

### Paysage (≈ 1 min 30) — « Le pont du camionneur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite route ; Marc, gilet et gants, sanglant des palettes sur son camion ; devant, un vieux pont et un panneau « 3,5 t au plus ». | Salut ! Marc est camionneur : il conduit un gros camion, et il charge lui-même les palettes. Devant lui, un petit pont : trois virgule cinq tonnes au plus. |
| 01-comparer | Le bon de livraison : « 3,45 t » ; « 3,45 ? 3,5 ». | Son chargement pèse trois virgule quarante-cinq tonnes. Peut-il passer ? Je compare trois virgule quarante-cinq et trois virgule cinq. |
| 02-rangs | Les deux nombres l'un sous l'autre, virgules alignées ; unités « 3 = 3 » ; dixièmes « 4 < 5 » ; « 3,45 < 3,5 » ; le camion passe le pont. | Les unités sont pareilles : trois. Aux dixièmes : quatre, et cinq. Quatre est plus petit que cinq : trois virgule quarante-cinq est plus petit que trois virgule cinq. Il passe ! |
| 03-zero | « 3,5 = 3,50 » ; « 50 > 45 ». | Attention : trois virgule cinq, c'est aussi trois virgule cinquante. Un zéro à la fin ne change rien : ce n'est pas le nombre de chiffres qui compte ! |
| 04-question | Deux caisses : « 0,305 t » et « 0,35 t ». Choix A « 0,35 », B « 0,305 », C « pareil ». | Question ! Deux caisses pèsent zéro virgule trois cent cinq tonne et zéro virgule trente-cinq tonne. Laquelle est la plus lourde ? A : zéro virgule trente-cinq. B : zéro virgule trois cent cinq. C : elles pèsent pareil. Mets pause, et choisis ! |
| 04b-reponse | « 0,350 » et « 0,305 », alignés ; centièmes « 5 > 0 » ; « 0,35 > 0,305 » ; sous B : « plus de chiffres, mais plus léger » ; le choix A s'éclaire. | Réponse A ! Aux dixièmes, trois partout. Aux centièmes : cinq, et zéro. Zéro virgule trente-cinq est plus lourd. B a plus de chiffres, mais ce n'est pas ça qui compte, et C se trompe ! |
| 05-question | « 12,7 ? 12,69 » ; Choix A « < », B « > », C « = ». | Question ! Quel signe va entre douze virgule sept et douze virgule soixante-neuf ? A : plus petit que. B : plus grand que. C : égal. Mets pause, et choisis ! |
| 05b-reponse | « 12,70 » et « 12,69 », alignés ; dixièmes « 7 > 6 » ; « 12,7 > 12,69 » ; sous A : « 69 et 7 lus comme des entiers » ; le choix B s'éclaire. | Réponse B ! Aux dixièmes : sept, et six. Sept est plus grand que six : douze virgule sept est plus grand que douze virgule soixante-neuf. A lit soixante-neuf et sept comme des entiers, et C se trompe aussi ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. la partie entière d'abord » ; « 2. puis rang par rang : dixièmes, centièmes, millièmes » ; « 3,5 = 3,50 ». | Pour comparer deux décimaux, je compare d'abord la partie entière, puis les dixièmes, puis les centièmes, puis les millièmes. Trois virgule cinq, c'est trois virgule cinquante : le nombre de chiffres ne compte pas. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le triple saut »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade ; Ti Margo, mètre ruban en main, au bord du bac à sable ; « Tom : 14,8 m », « Léo : 14,75 m ». | Salut ! Au triple saut, Tom saute quatorze virgule huit mètres, et Léo quatorze virgule soixante-quinze. |
| 01-question | Choix A « Léo », B « pareil », C « Tom ». | Question ! Qui saute le plus loin ? A : Léo. B : ils sautent pareil. C : Tom. Mets pause, et choisis ! |
| 01b-reponse | « 14,80 » et « 14,75 », alignés ; dixièmes « 8 > 7 » ; sous A : « 75 n'est pas plus grand que 8 » ; le choix C s'éclaire. | Réponse C ! Quatorze virgule huit, c'est quatorze virgule quatre-vingts. Aux dixièmes : huit, et sept. Tom saute plus loin ! A croit que soixante-quinze est plus grand que huit. |
| 02-commentaire | « 14,9 ou 14,89 ? ». | À toi : qui saute le plus loin, quatorze virgule neuf, ou quatorze virgule quatre-vingt-neuf ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 18 — `decimal_ordonner` — « Ordonner des nombres décimaux »

### Paysage (≈ 1 min 30) — « L'huile de l'oléicultrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une oliveraie ; Amandine, gants et filet étendu sous un olivier, fait tomber les olives ; à côté, un pressoir et des bouteilles d'huile dorée. | Salut ! Amandine est oléicultrice : elle cultive des oliviers, récolte les olives, et en fait de l'huile. |
| 01-trois | Trois bouteilles : « 0,75 L », « 0,5 L », « 0,725 L ». | Elle remplit trois bouteilles : zéro virgule soixante-quinze litre, zéro virgule cinq, et zéro virgule sept cent vingt-cinq. Je les range de la plus petite à la plus grande. |
| 02-zeros | « 0,750 », « 0,500 », « 0,725 », les virgules alignées. | J'écris tout avec trois chiffres après la virgule : sept cent cinquante, cinq cents, sept cent vingt-cinq millièmes. |
| 03-ranger | Les bouteilles se rangent : « 0,5 < 0,725 < 0,75 » ; « ordre croissant ». | Dans l'ordre croissant : zéro virgule cinq, zéro virgule sept cent vingt-cinq, zéro virgule soixante-quinze. |
| 04-question | Trois bidons : « 2,4 L », « 2,38 L », « 2,405 L ». Choix A « 2,38 », B « 2,405 », C « 2,4 ». | Question ! Trois bidons contiennent deux virgule quatre litres, deux virgule trente-huit, et deux virgule quatre cent cinq. Lequel contient le plus ? A : deux virgule trente-huit. B : deux virgule quatre cent cinq. C : deux virgule quatre. Mets pause, et choisis ! |
| 04b-reponse | « 2,400 », « 2,380 », « 2,405 », alignés ; le bidon B s'éclaire ; sous A : « le plus petit » ; sous C : « juste en dessous » ; le choix B s'éclaire. | Réponse B ! Avec trois chiffres : deux virgule quatre cents, deux virgule trois cent quatre-vingts, deux virgule quatre cent cinq. Le plus grand : deux virgule quatre cent cinq. A est le plus petit, et C est juste en dessous ! |
| 05-question | Trois récoltes : « 1,1 t », « 1,9 t », « 1,09 t » ; « du plus grand au plus petit ». Choix A « 1,09 ; 1,1 ; 1,9 », B « 1,9 ; 1,09 ; 1,1 », C « 1,9 ; 1,1 ; 1,09 ». | Question ! Amandine range trois récoltes, de la plus grande à la plus petite. Quel est le bon ordre ? A : un virgule zéro neuf, un virgule un, un virgule neuf. B : un virgule neuf, un virgule zéro neuf, un virgule un. C : un virgule neuf, un virgule un, un virgule zéro neuf. Mets pause, et choisis ! |
| 05b-reponse | Dixièmes « 9 > 1 > 0 » ; « 1,9 > 1,1 > 1,09 » ; sous A : « dans l'autre sens » ; sous B : « le zéro » ; le choix C s'éclaire. | Réponse C ! Aux dixièmes : neuf, un, zéro. Un virgule neuf, un virgule un, un virgule zéro neuf. A range dans l'autre sens, et B se trompe avec le zéro ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. même nombre de chiffres : 0,5 = 0,500 » ; « 2. je compare rang par rang » ; « croissant : du plus petit au plus grand ; décroissant : l'inverse ». | Pour ranger des décimaux, je leur donne le même nombre de chiffres après la virgule : zéro virgule cinq, c'est zéro virgule cinq cents. Puis je compare rang par rang. Croissant : du plus petit au plus grand ; décroissant : du plus grand au plus petit. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les saumons »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rivière à cascades ; Ti Margo sur un rocher, bottes aux pieds ; trois saumons bondissent : « 3,5 m », « 3,05 m », « 3,15 m ». | Salut ! Trois saumons remontent la rivière en sautant : trois virgule cinq mètres, trois virgule zéro cinq, et trois virgule quinze. |
| 01-question | « ordre croissant ? » ; Choix A « 3,05 ; 3,15 ; 3,5 », B « 3,5 ; 3,15 ; 3,05 », C « 3,15 ; 3,05 ; 3,5 ». | Question ! Dans l'ordre croissant ? A : trois virgule zéro cinq, trois virgule quinze, trois virgule cinq. B : trois virgule cinq, trois virgule quinze, trois virgule zéro cinq. C : trois virgule quinze, trois virgule zéro cinq, trois virgule cinq. Mets pause, et choisis ! |
| 01b-reponse | Dixièmes « 0 < 1 < 5 » ; les saumons se rangent ; sous B : « décroissant » ; sous C : « le zéro » ; le choix A s'éclaire. | Réponse A ! Aux dixièmes : zéro, un, cinq. Trois virgule zéro cinq, trois virgule quinze, trois virgule cinq ! B range dans l'ordre décroissant, et C se trompe avec le zéro. |
| 02-commentaire | Un quatrième saumon : « 3,1 m » ; « où le ranger ? ». | À toi : un quatrième saumon saute trois virgule un mètres. Où le ranges-tu ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 19 — `decimal_arrondir` — « Arrondir un nombre décimal »

### Paysage (≈ 1 min 30) — « L'écluse de l'éclusier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un canal ; Paul, gilet et casquette, tourne la grande manivelle d'une porte d'écluse ; une péniche attend ; une règle graduée sur le mur. | Salut ! Paul est éclusier : il ouvre et ferme les grandes portes de l'écluse, pour faire monter ou descendre les bateaux. |
| 01-niveau | La règle du mur : l'eau à « 4,68 m » ; « 4 ou 5 ? ». | Dans l'écluse, l'eau monte à quatre virgule soixante-huit mètres. Arrondi au mètre, c'est quatre ou cinq ? |
| 02-milieu | Une droite de 4 à 5 ; le milieu « 4,5 » ; « 4,68 » placé après le milieu, plus près de 5 ; « 4,68 → 5 ». | Le milieu, c'est quatre virgule cinq. Quatre virgule soixante-huit est après le milieu : plus près de cinq. Arrondi au mètre : cinq mètres. |
| 03-dixieme | Une droite de 4,6 à 4,7 ; « 8 centièmes : je monte » ; « 4,68 → 4,7 ». | Arrondi au dixième : entre quatre virgule six et quatre virgule sept. Le chiffre des centièmes, huit, est cinq ou plus : je monte, quatre virgule sept. |
| 04-question | Une péniche : « 12,43 m » ; « au mètre ? ». Choix A « 12,4 », B « 13 », C « 12 ». | Question ! La péniche mesure douze virgule quarante-trois mètres. Arrondi au mètre ? A : douze virgule quatre. B : treize. C : douze. Mets pause, et choisis ! |
| 04b-reponse | Une droite de 12 à 13 ; le milieu « 12,5 » ; « 12,43 » avant le milieu ; sous A : « au dixième, pas au mètre » ; sous B : « trop haut » ; le choix C s'éclaire. | Réponse C ! Douze virgule quarante-trois est avant le milieu, douze virgule cinq : plus près de douze. B monte trop vite, et A arrondit au dixième, pas au mètre ! |
| 05-question | La porte : « 3,05 t » ; « au dixième ? ». Choix A « 3,1 », B « 3 », C « 3,5 ». | Question ! La porte de l'écluse pèse trois virgule zéro cinq tonnes. Arrondi au dixième ? A : trois virgule un. B : trois. C : trois virgule cinq. Mets pause, et choisis ! |
| 05b-reponse | Une droite de 3,0 à 3,1 ; « 5 centièmes : je monte » ; « 3,05 → 3,1 » ; sous B : « à l'unité » ; sous C : « le 5 n'est pas aux dixièmes » ; le choix A s'éclaire. | Réponse A ! Entre trois virgule zéro et trois virgule un. Le chiffre des centièmes est cinq : je monte, trois virgule un. B arrondit à l'unité, et C met le cinq aux dixièmes ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je regarde le chiffre juste après le rang voulu » ; « de 0 à 4 : je garde ; de 5 à 9 : je monte » ; « 4,68 → 5 au mètre ; 4,7 au dixième ». | Pour arrondir, je regarde le chiffre juste après le rang voulu. De zéro à quatre, je garde ; de cinq à neuf, je monte. Quatre virgule soixante-huit : cinq au mètre, quatre virgule sept au dixième. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le requin-baleine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Sous l'eau bleue, Ti Margo en masque et tuba ; un immense requin-baleine tacheté passe, calme ; « 11,7 m ». | Salut ! Au large de La Réunion, je nage près d'un requin-baleine, un géant tout calme : onze virgule sept mètres de long ! |
| 01-question | « 11,7 m au mètre ? » ; Choix A « 11 », B « 12 », C « 11,7 ». | Question ! Arrondi au mètre, combien mesure-t-il ? A : onze. B : douze. C : onze virgule sept. Mets pause, et choisis ! |
| 01b-reponse | Une droite de 11 à 12 ; « 7 dixièmes : je monte » ; sous A : « gardé » ; sous C : « pas arrondi » ; le choix B s'éclaire. | Réponse B ! Le chiffre des dixièmes, sept, est cinq ou plus : je monte, douze mètres ! A garde onze, et C n'arrondit pas. |
| 02-commentaire | Un autre requin-baleine : « 9,4 m au mètre ? ». | À toi : un autre requin-baleine mesure neuf virgule quatre mètres. Arrondi au mètre ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 20 — `decimal_defi` — « Résoudre un défi sur les nombres décimaux »

### Paysage (≈ 1 min 30) — « Le canot de la sauveteuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un port ; Nina, combinaison orange et gilet, prépare son canot de sauvetage ; à la radio, un appel. | Salut ! Nina est sauveteuse en mer : avec son canot, elle va chercher les bateaux en difficulté. La radio donne la distance d'un voilier en panne, en indices ! |
| 01-indice1 | La carte de mer ; « indice 1 : entre 2,4 et 2,5 km » ; une droite de 2,4 à 2,5. | Indice un : le voilier est entre deux virgule quatre et deux virgule cinq kilomètres. |
| 02-indice2 | « indice 2 : 3 chiffres après la virgule » ; « centièmes : 6 » ; « millièmes : 1 ». | Indice deux : la distance a trois chiffres après la virgule. Le chiffre des centièmes est six, celui des millièmes est un. |
| 03-trouver | Le tableau « 2 , 4 _ _ » se remplit : « 2 , 4 6 1 » ; « 2,461 km » ; le voilier apparaît sur la droite. | Entre deux virgule quatre et deux virgule cinq : je commence par deux virgule quatre. Six aux centièmes, un aux millièmes : deux virgule quatre cent soixante et un kilomètres. |
| 04-question | Un autre appel : « entre 7,2 et 7,3 km, plus près de 7,3 ». Choix A « 7,28 », B « 7,22 », C « 7,38 ». | Question ! Un autre bateau est entre sept virgule deux et sept virgule trois kilomètres, plus près de sept virgule trois. À quelle distance ? A : sept virgule vingt-huit. B : sept virgule vingt-deux. C : sept virgule trente-huit. Mets pause, et choisis ! |
| 04b-reponse | Une droite de 7,2 à 7,3 ; le milieu « 7,25 » ; « 7,28 » après le milieu ; sous B : « plus près de 7,2 » ; sous C : « après 7,3 » ; le choix A s'éclaire. | Réponse A ! Sept virgule vingt-huit est entre sept virgule deux et sept virgule trois, après le milieu, sept virgule vingt-cinq : plus près de sept virgule trois. B est plus près de sept virgule deux, et C est trop loin ! |
| 05-question | « entre 3,9 et 4 ? » ; Choix A « 3,09 », B « 3,95 », C « 3,5 ». | Question ! Quel nombre est entre trois virgule neuf et quatre ? A : trois virgule zéro neuf. B : trois virgule quatre-vingt-quinze. C : trois virgule cinq. Mets pause, et choisis ! |
| 05b-reponse | « 3,9 = 3,90 » ; « 3,90 < 3,95 < 4 » ; sous A : « bien plus petit » ; sous C : « avant 3,9 » ; le choix B s'éclaire. | Réponse B ! Trois virgule neuf, c'est trois virgule quatre-vingt-dix : trois virgule quatre-vingt-quinze est juste après, et avant quatre. A est bien plus petit, et C est avant trois virgule neuf ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. j'encadre : entre 2,4 et 2,5 » ; « 2. je place chaque chiffre à son rang » ; « 3. pour intercaler, j'ajoute un 0 : 3,9 = 3,90 ». | Pour un défi sur les décimaux, j'encadre d'abord, puis je place chaque chiffre à son rang. Et pour trouver un nombre entre deux autres, j'ajoute un zéro : trois virgule neuf, c'est trois virgule quatre-vingt-dix. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le javelot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade ; Ti Margo lance un javelot qui file dans le ciel ; « entre 45 et 46 m » ; « dixièmes : 7 » ; « centièmes : 2 ». | Salut ! Mon lancer de javelot est un nombre mystère : entre quarante-cinq et quarante-six mètres. Le chiffre des dixièmes est sept, celui des centièmes est deux. |
| 01-question | Choix A « 46,72 », B « 45,27 », C « 45,72 ». | Question ! Quelle distance ? A : quarante-six virgule soixante-douze. B : quarante-cinq virgule vingt-sept. C : quarante-cinq virgule soixante-douze. Mets pause, et choisis ! |
| 01b-reponse | Le tableau « 45 , 7 2 » ; sous A : « plus de 46 » ; sous B : « chiffres échangés » ; le choix C s'éclaire. | Réponse C ! Entre quarante-cinq et quarante-six, je commence par quarante-cinq. Sept aux dixièmes, deux aux centièmes : quarante-cinq virgule soixante-douze ! A dépasse quarante-six, et B échange les chiffres. |
| 02-commentaire | « entre 45,7 et 45,8 ? ». | À toi : invente un nombre entre quarante-cinq virgule sept et quarante-cinq virgule huit ! Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
