# Ti Margo CM1 « Manim → dessin animé », lot 2 : proportionnalité et hasard (n° 122 à 133), 25/12/2026

Scripts écrits par la mère CM1 (notes : side-session-notes/local_eff2fd92…/cm1-67/SCRIPTS-cm1.md, règles en tête). « Oui, je valide » de Frédéric le 25/12, sans retouche. JSON, WAV (Julie, débit −6) et instants faits le 25/12 (« sept . », « cent . », « pas . » et les lettres seules suivies d'un point reçoivent une espace dans les JSON).

Séries prévues : `margo-pp-cm1` (shorts) et `margo-pp-cm1-paysage` (libres le 25/12). Ceinture blanche ; jaune pour les défis n° 128 et 133.
Métiers jamais pris (grep du 25/12, 0 occurrence) : semencière, coutelière, tuyauteur, chevrier, barista, rémouleur, vélociste, accessoiriste,
recycleuse, herboriste, guide de haute montagne, souffleuse de verre. 6 femmes, 6 hommes. Aucune touche réunionnaise.
Périmètre (BO CM1, banques `proportionnalite.bank.ts`, `probabilites.bank.ts`) : « fois plus », « fois moins », tableau, coefficient, passage
par l'unité (« cherche d'abord le prix d'un ») ; jamais de règle de trois écrite, jamais « l'écart ajouté ». Probabilités : certain, possible,
impossible ; situation de hasard ; comparer des chances en COMPTANT (aucune fraction de probabilité au CM1) ; dé, roue, sac.
36 questions : 12 A, 12 B, 12 C ; A, B, C une fois par épisode.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (P Q1, Q2 · S) | YouTube |
|---|---|---|---|---|---|---|
| 122 | `prop_reconnaitre` | proportion-reconnaitre | Les sachets de la semencière | Le girafon qui grandit | A, C · B | 02/05/2029 |
| 123 | `prop_fois_plus` | proportion-fois-plus | Les rivets de la coutelière | Les graines du hamster | C, B · A | 03/05/2029 |
| 124 | `prop_fois_moins` | proportion-fois-moins | Les tuyaux du tuyauteur | Les ballons du club de basket | B, A · C | 04/05/2029 |
| 125 | `prop_tableau` | proportion-tableau | Le lait du chevrier | Les pattes des araignées | A, B · C | 05/05/2029 |
| 126 | `prop_coefficient` | proportion-coefficient | Le chocolat de la barista | Les paniers à trois points | C, A · B | 06/05/2029 |
| 127 | `prop_probleme` | proportion-probleme | La meule du rémouleur | Les billets du match de rugby | B, C · A | 07/05/2029 |
| 128 | `prop_defi` | proportion-defi | L'atelier du vélociste | Le miel des abeilles | A, C · B | 08/05/2029 |
| 129 | `probabilite_vocabulaire` | hasard-vocabulaire | La malle de l'accessoiriste | Le sac de balles de tennis | B, A · C | 09/05/2029 |
| 130 | `probabilite_hasard` | hasard-situation | La roue de la recycleuse | Le pile ou face de l'arbitre | C, B · A | 10/05/2029 |
| 131 | `probabilite_comparer` | hasard-comparer | Les tisanes de l'herboriste | Le seau du pingouin | A, B · C | 11/05/2029 |
| 132 | `probabilite_roue_de_sac` | hasard-de-roue-sac | Le dé du guide de haute montagne | La roue de la tombola du judo | B, C · A | 12/05/2029 |
| 133 | `probabilite_defi` | hasard-defi | Les billes de la souffleuse de verre | Les dossards de la course | C, A · B | 13/05/2029 |

---

## 122 — `prop_reconnaitre` — « Reconnaître une situation de proportionnalité »

### Paysage (≈ 1 min 30) — « Les sachets de la semencière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de graines ; Léonie, blouse verte, remplit des sachets de graines de tournesol ; un rouge-gorge picore une graine tombée ; « 1 sachet : 3 € ». | Salut ! Léonie est semencière : elle récolte les graines des fleurs et des légumes, et elle les vend en sachets. Un sachet de tournesols coûte trois euros. |
| 01-doubler | « 1 sachet : 3 € » ; « 2 sachets : 6 € » ; « 3 sachets : 9 € ». | Un sachet, trois euros. Deux sachets, six euros. Trois sachets, neuf euros. |
| 02-proportion | « 2 fois plus de sachets → 2 fois plus cher » ; « toujours 3 € le sachet » ; « proportionnel ». | Deux fois plus de sachets, deux fois plus cher : c'est toujours trois euros le sachet. Le prix est proportionnel au nombre de sachets. |
| 03-pas | Un tournesol qui pousse : « 1 mois : 20 cm » ; « 2 mois : 70 cm » ; « pas 2 fois plus haut » ; « pas proportionnel ». | Et la taille d'un tournesol ? À un mois, vingt centimètres ; à deux mois, soixante-dix. Deux fois plus de temps, mais pas deux fois plus haut : ce n'est pas proportionnel. |
| 04-question | Trois étiquettes : A « radis : 1 sachet 2 €, 4 sachets 8 € » ; B « terreau : 1 sac 5 €, 3 sacs 12 € » ; C « carottes : 2 sachets 6 €, 4 sachets 10 € ». | Question ! Quelle étiquette montre un prix proportionnel ? A : un sachet de radis à deux euros, quatre sachets à huit euros. B : un sac de terreau à cinq euros, trois sacs à douze euros. C : deux sachets de carottes à six euros, quatre sachets à dix euros. Mets pause, et choisis ! |
| 04b-reponse | Sur A : « 4 fois plus : 4 × 2 = 8 » ; sous B : « 3 × 5 = 15, pas 12 » ; sous C : « 2 × 6 = 12, pas 10 » ; le choix A s'éclaire. | Réponse A ! Quatre fois plus de sachets, quatre fois plus cher : quatre fois deux, huit. Pour B, trois sacs devraient coûter quinze euros, pas douze. Et pour C, deux fois plus de sachets devraient coûter douze euros, pas dix. |
| 05-question | Trois cartes : A « l'âge d'un arbre et sa hauteur » ; B « l'heure de la journée et la chaleur dehors » ; C « le nombre de sachets et leur poids, 10 g le sachet ». | Question ! Quelle situation est proportionnelle ? A : l'âge d'un arbre et sa hauteur. B : l'heure de la journée et la chaleur dehors. C : le nombre de sachets, et leur poids, à dix grammes le sachet. Mets pause, et choisis ! |
| 05b-reponse | Sur C : « 2 sachets : 20 g ; 3 sachets : 30 g » ; sous A : « un arbre ne grandit pas pareil chaque année » ; sous B : « la chaleur monte, puis redescend » ; le choix C s'éclaire. | Réponse C ! Dix grammes par sachet : deux sachets, vingt grammes ; trois sachets, trente grammes. Un arbre ne grandit pas de la même façon chaque année. Et la chaleur monte, puis redescend le soir. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. 2 fois plus d'un côté → 2 fois plus de l'autre » ; « 2. toujours le même prix pour 1 : 3 € le sachet » ; « 3. sinon : pas proportionnel ». | C'est proportionnel quand deux fois plus d'un côté donne deux fois plus de l'autre : toujours le même prix pour un. Sinon, ce n'est pas proportionnel. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le girafon qui grandit »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une savane ; Ti Margo, carnet à la main, mesure un girafon avec une grande toise. | Salut ! Je suis la croissance d'un girafon. |
| 01-question | « 1 an : 3 m » ; « 2 ans : 4 m » ; « proportionnel ? ». Choix A « oui », B « non », C « oui, à partir de 2 ans ». | Question ! À un an, le girafon mesure trois mètres. À deux ans, quatre mètres. Sa taille est-elle proportionnelle à son âge ? A : oui. B : non. C : oui, à partir de deux ans. Mets pause, et choisis ! |
| 01b-reponse | « 2 fois plus d'âge : 2 × 3 = 6 m ? Non : 4 m » ; sous A et C : « il ne grandit pas toujours pareil » ; le choix B s'éclaire. | Réponse B ! De un à deux ans, deux fois plus d'âge. Mais il ne mesure pas deux fois trois, six mètres : seulement quatre. Ce n'est pas proportionnel ! A et C croient qu'il grandit toujours pareil. Ouf, il ne touchera pas les nuages ! |
| 02-commentaire | « une situation proportionnelle ? ». | À toi : trouve une situation proportionnelle, dans ta vie. Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 123 — `prop_fois_plus` — « Utiliser un raisonnement “fois plus” »

### Paysage (≈ 1 min 30) — « Les rivets de la coutelière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forge ; Salomé, tablier de cuir et gants, polit une lame sur une meule ; un chien couché loin de l'enclume ; « 2 couteaux : 6 rivets ». | Salut ! Salomé est coutelière : elle fabrique des couteaux, de la lame jusqu'au manche. Pour fixer le manche de deux couteaux, il lui faut six rivets. |
| 01-plus | Une commande : « 3 fois plus de couteaux » ; « 2 × 3 = 6 couteaux ». | Une commande arrive : trois fois plus de couteaux. Deux fois trois : six couteaux. |
| 02-calcul | « 3 fois plus de rivets : 6 × 3 = 18 ». | Trois fois plus de couteaux, il faut trois fois plus de rivets : six fois trois, dix-huit rivets. |
| 03-sens | Trois groupes de 2 couteaux, chacun avec ses 6 rivets. | C'est comme si elle refaisait trois fois son travail : trois groupes de deux couteaux, trois fois six rivets. |
| 04-question | « 1 manche : 4 € de bois » ; « 5 fois plus de manches : ? ». Choix A « 9 € », B « 4 € », C « 20 € ». | Question ! Le bois d'un manche coûte quatre euros. Pour cinq fois plus de manches, combien coûte le bois ? A : neuf euros. B : quatre euros. C : vingt euros. Mets pause, et choisis ! |
| 04b-reponse | « 4 × 5 = 20 » ; sous A : « 4 + 5 : ajouté » ; sous B : « un seul manche » ; le choix C s'éclaire. | Réponse C ! Cinq fois plus de manches, cinq fois plus cher : quatre fois cinq, vingt euros. A ajoute cinq au lieu de multiplier, et B donne le prix d'un seul manche. |
| 05-question | « 3 couteaux : 2 h de travail » ; « 6 couteaux : ? ». Choix A « 5 h », B « 4 h », C « 12 h ». | Question ! Pour trois couteaux, Salomé travaille deux heures. Combien d'heures pour six couteaux ? A : cinq heures. B : quatre heures. C : douze heures. Mets pause, et choisis ! |
| 05b-reponse | « 6 = 3 × 2 : 2 fois plus » ; « 2 × 2 = 4 h » ; sous A : « 2 + 3 » ; sous C : « 6 × 2 » ; le choix B s'éclaire. | Réponse B ! Six couteaux, c'est deux fois plus que trois : deux fois plus de travail, deux fois deux heures, quatre heures. A ajoute trois heures. Et C multiplie par six au lieu de deux. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. combien de fois plus : 6 = 2 × 3 » ; « 2. je multiplie l'autre nombre par autant » ; « 3. 2 couteaux : 6 rivets → 6 couteaux : 18 rivets ». | Je cherche combien de fois plus j'en veux. Puis je multiplie l'autre nombre par autant : deux couteaux, six rivets ; trois fois plus de couteaux, dix-huit rivets. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les graines du hamster »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande cage ; Ti Margo verse des graines ; un hamster les fourre dans ses joues ; « 1 jour : 20 g ». | Salut ! Mon hamster mange vingt grammes de graines par jour. |
| 01-question | « 3 fois plus de jours : ? ». Choix A « 60 g », B « 23 g », C « 80 g ». | Question ! Pour trois fois plus de jours, combien de graines ? A : soixante grammes. B : vingt-trois grammes. C : quatre-vingts grammes. Mets pause, et choisis ! |
| 01b-reponse | « 20 × 3 = 60 » ; sous B : « 20 + 3 » ; sous C : « 4 fois, pas 3 » ; le choix A s'éclaire. | Réponse A ! Trois fois plus de jours, trois fois plus de graines : vingt fois trois, soixante grammes. B ajoute trois, et C compte quatre fois. Et lui, il en cache encore dans ses joues ! |
| 02-commentaire | « 7 jours : ? ». | À toi : combien de graines pour une semaine, sept jours ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 124 — `prop_fois_moins` — « Utiliser un raisonnement “fois moins” »

### Paysage (≈ 1 min 30) — « Les tuyaux du tuyauteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une chaufferie en chantier ; Hector, combinaison bleue, cintre un tuyau ; une hirondelle sur une poutre ; « 8 m : 24 € ». | Salut ! Hector est tuyauteur : il assemble les tuyaux qui transportent l'eau chaude dans les grands bâtiments. Huit mètres de tuyau lui coûtent vingt-quatre euros. |
| 01-moins | « 2 fois moins de tuyau : 8 ÷ 2 = 4 m ». | Aujourd'hui, il lui faut deux fois moins de tuyau : huit divisé par deux, quatre mètres. |
| 02-calcul | « 2 fois moins cher : 24 ÷ 2 = 12 € ». | Deux fois moins de tuyau, deux fois moins cher : vingt-quatre divisé par deux, douze euros. |
| 03-sens | Le tuyau de 8 m coupé en 2 morceaux pareils, chacun « 12 € ». | Je coupe le tuyau en deux morceaux pareils : chacun coûte la moitié du prix. |
| 04-question | « 12 raccords : 36 € » ; « 3 fois moins de raccords : ? ». Choix A « 33 € », B « 12 € », C « 108 € ». | Question ! Douze raccords coûtent trente-six euros. Combien coûtent trois fois moins de raccords ? A : trente-trois euros. B : douze euros. C : cent huit euros. Mets pause, et choisis ! |
| 04b-reponse | « 12 ÷ 3 = 4 raccords » ; « 36 ÷ 3 = 12 € » ; sous A : « 36 − 3 » ; sous C : « × 3 au lieu de ÷ 3 » ; le choix B s'éclaire. | Réponse B ! Trois fois moins de raccords : douze divisé par trois, quatre raccords. Trois fois moins cher : trente-six divisé par trois, douze euros. A enlève trois, et C multiplie au lieu de diviser. |
| 05-question | « 10 m posés : 50 min » ; « 5 m : ? ». Choix A « 25 min », B « 45 min », C « 10 min ». | Question ! Pour poser dix mètres de tuyau, Hector met cinquante minutes. Combien de temps pour cinq mètres ? A : vingt-cinq minutes. B : quarante-cinq minutes. C : dix minutes. Mets pause, et choisis ! |
| 05b-reponse | « 5 = 10 ÷ 2 : 2 fois moins » ; « 50 ÷ 2 = 25 min » ; sous B : « 50 − 5 » ; sous C : « ÷ 5 au lieu de ÷ 2 » ; le choix A s'éclaire. | Réponse A ! Cinq mètres, c'est deux fois moins que dix : cinquante divisé par deux, vingt-cinq minutes. B enlève cinq minutes, et C divise par cinq au lieu de deux. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. combien de fois moins : 4 = 8 ÷ 2 » ; « 2. je divise l'autre nombre par autant » ; « 3. 8 m : 24 € → 4 m : 12 € ». | Je cherche combien de fois moins j'en veux. Puis je divise l'autre nombre par autant : huit mètres, vingt-quatre euros ; quatre mètres, douze euros. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les ballons du club de basket »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase ; Ti Margo, maillot de basket, devant un chariot de 6 ballons : « 6 ballons : 48 € ». | Salut ! Pour mon club de basket, six ballons coûtent quarante-huit euros. |
| 01-question | « 2 fois moins de ballons : ? ». Choix A « 46 € », B « 96 € », C « 24 € ». | Question ! Le club achète deux fois moins de ballons. Combien ça coûte ? A : quarante-six euros. B : quatre-vingt-seize euros. C : vingt-quatre euros. Mets pause, et choisis ! |
| 01b-reponse | « 6 ÷ 2 = 3 ballons » ; « 48 ÷ 2 = 24 € » ; sous A : « 48 − 2 » ; sous B : « × 2 au lieu de ÷ 2 » ; le choix C s'éclaire. | Réponse C ! Deux fois moins de ballons : trois ballons. Deux fois moins cher : quarante-huit divisé par deux, vingt-quatre euros. A enlève deux euros, et B multiplie. Et hop, panier ! |
| 02-commentaire | « 2 ballons : 3 fois moins que 6 : ? ». | À toi : combien coûtent deux ballons, trois fois moins que six ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 125 — `prop_tableau` — « Compléter un tableau simple de proportionnalité »

### Paysage (≈ 1 min 30) — « Le lait du chevrier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une prairie de montagne ; Basile, chapeau de feutre, trait une chèvre ; des chevreaux sautent sur un rocher ; « 1 chèvre : 3 L par jour ». | Salut ! Basile est chevrier : il élève des chèvres, et il fait du fromage avec leur lait. Chaque chèvre lui donne trois litres de lait par jour. |
| 01-tableau | Un tableau à 2 lignes : « chèvres : 1, 2, 4, 5 » ; « litres : 3, ?, ?, ? ». | Il range ses calculs dans un tableau : une chèvre, deux, quatre, cinq. En dessous, les litres de lait : trois pour une chèvre. |
| 02-remplir | « 2 → 6 » ; « 4 → 12 » ; flèche « × 3 » du haut vers le bas. | Deux chèvres, deux fois trois, six litres. Quatre chèvres, douze litres. Pour passer du haut au bas, je multiplie toujours par trois. |
| 03-autre | « 5 → 15 » ; à côté : « 1 + 4 = 5 → 3 + 12 = 15 ». | Cinq chèvres : cinq fois trois, quinze litres. Je peux aussi ajouter deux colonnes : une chèvre plus quatre chèvres, trois litres plus douze litres, quinze litres. |
| 04-question | Tableau « chèvres : 2, 6 » ; « litres : 6, ? ». Choix A « 18 », B « 10 », C « 12 ». | Question ! Deux chèvres donnent six litres. Combien de litres pour six chèvres ? A : dix-huit. B : dix. C : douze. Mets pause, et choisis ! |
| 04b-reponse | « 6 = 2 × 3 → 6 × 3 = 18 » ; sous B : « + 4, comme en haut » ; sous C : « 2 fois au lieu de 3 fois » ; le choix A s'éclaire. | Réponse A ! Six chèvres, c'est trois fois plus que deux : trois fois six, dix-huit litres. B ajoute quatre, comme en haut : dans un tableau de proportionnalité, on n'ajoute pas l'écart. Et C ne compte que deux fois plus. |
| 05-question | Tableau « litres : 3, 9, 15 » ; « fromages : 1, 3, ? ». Choix A « 9 », B « 5 », C « 15 ». | Question ! Avec trois litres de lait, Basile fait un fromage ; avec neuf litres, trois fromages. Combien de fromages avec quinze litres ? A : neuf. B : cinq. C : quinze. Mets pause, et choisis ! |
| 05b-reponse | « 15 = 5 × 3 → 5 fromages » ; sous A : « + 6, comme en haut » ; sous C : « 15 recopié » ; le choix B s'éclaire. | Réponse B ! Quinze litres, c'est cinq fois trois litres : cinq fromages. A ajoute six, comme en haut. Et C recopie quinze : il faut trois litres par fromage ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je multiplie toujours par le même nombre : × 3 » ; « 2. ou : 2 fois plus, 3 fois plus d'une colonne » ; « 3. je n'ajoute pas l'écart du haut ». | Dans un tableau de proportionnalité, je multiplie toujours par le même nombre, ici trois. Je peux aussi partir d'une colonne : deux fois plus, trois fois plus. Mais je n'ajoute jamais l'écart du haut. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les pattes des araignées »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin au petit matin ; une toile pleine de rosée ; Ti Margo, loupe à la main, observe des araignées ; « 1 araignée : 8 pattes ». | Salut ! Une araignée a huit pattes. J'en compte plusieurs dans le jardin ! |
| 01-question | Tableau « araignées : 1, 3, 5 » ; « pattes : 8, 24, ? ». Choix A « 32 », B « 26 », C « 40 ». | Question ! Une araignée, huit pattes ; trois araignées, vingt-quatre pattes. Combien de pattes pour cinq araignées ? A : trente-deux. B : vingt-six. C : quarante. Mets pause, et choisis ! |
| 01b-reponse | « 5 × 8 = 40 » ; sous A : « 4 araignées » ; sous B : « 24 + 2 » ; le choix C s'éclaire. | Réponse C ! Cinq araignées, cinq fois huit pattes : quarante. A ne compte que quatre araignées, et B ajoute deux, comme en haut. Ça en fait, des chaussettes ! |
| 02-commentaire | « 10 araignées : ? ». | À toi : combien de pattes pour dix araignées ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 126 — `prop_coefficient` — « Utiliser un coefficient de proportionnalité simple »

### Paysage (≈ 1 min 30) — « Le chocolat de la barista »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un café ; Clémence, tablier noir, prépare des chocolats chauds à une grande machine ; un moineau sur le rebord de la fenêtre ; « 1 tasse : 5 cuillères de cacao ». | Salut ! Clémence est barista : elle prépare les cafés et les chocolats chauds avec une grande machine. Pour chaque tasse de chocolat, elle verse cinq cuillères de cacao. |
| 01-tableau | « tasses : 1, 2, 3, 4 » ; « cuillères : 5, 10, 15, 20 ». | Une tasse, cinq cuillères. Deux tasses, dix. Trois tasses, quinze. Quatre tasses, vingt. |
| 02-coef | Une flèche « × 5 » sous chaque colonne ; « coefficient : 5 ». | À chaque fois, je multiplie le nombre de tasses par cinq. Ce nombre, cinq, s'appelle le coefficient de proportionnalité. |
| 03-utiliser | « 7 tasses : 7 × 5 = 35 cuillères ». | Avec lui, je calcule tout de suite : sept tasses, sept fois cinq, trente-cinq cuillères. |
| 04-question | Tableau « tasses : 3, 4, 6 » ; « morceaux de sucre : 6, 8, 12 » ; « coefficient ? ». Choix A « 3 », B « 6 », C « 2 ». | Question ! Trois tasses, six morceaux de sucre ; quatre tasses, huit ; six tasses, douze. Quel est le coefficient ? A : trois. B : six. C : deux. Mets pause, et choisis ! |
| 04b-reponse | « 3 × 2 = 6 ; 4 × 2 = 8 ; 6 × 2 = 12 » ; sous A : « 3 + 3 : seulement la 1re colonne » ; sous B : « un nombre du tableau » ; le choix C s'éclaire. | Réponse C ! Trois fois deux, six ; quatre fois deux, huit ; six fois deux, douze. Le coefficient est deux. A ajoute trois : ça ne marche que pour la première colonne. Et B prend un nombre du tableau. |
| 05-question | « 1 tasse : 4 biscuits » ; « coefficient : 4 » ; « 9 tasses : ? ». Choix A « 36 », B « 13 », C « 32 ». | Question ! Avec chaque tasse, Clémence sert quatre biscuits : le coefficient est quatre. Combien de biscuits pour neuf tasses ? A : trente-six. B : treize. C : trente-deux. Mets pause, et choisis ! |
| 05b-reponse | « 9 × 4 = 36 » ; sous B : « 9 + 4 » ; sous C : « 8 × 4 » ; le choix A s'éclaire. | Réponse A ! Neuf fois quatre, trente-six biscuits. B ajoute quatre au lieu de multiplier, et C compte huit tasses au lieu de neuf. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le coefficient : le nombre par lequel je multiplie la ligne du haut » ; « 2. 1 tasse → 5 cuillères : × 5 » ; « 3. 7 × 5 = 35 ». | Le coefficient, c'est le nombre par lequel je multiplie la ligne du haut pour avoir celle du bas. Une tasse, cinq cuillères : le coefficient est cinq. Et sept tasses, trente-cinq cuillères. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les paniers à trois points »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de basket en plein air ; Ti Margo tire derrière la ligne à 3 points ; « 1 panier : 3 points ». | Salut ! Au basket, un panier tiré de loin rapporte trois points. |
| 01-question | Tableau « paniers : 2, 5 » ; « points : 6, 15 » ; « coefficient ? ». Choix A « 4 », B « 3 », C « 10 ». | Question ! Deux paniers, six points ; cinq paniers, quinze points. Quel est le coefficient ? A : quatre. B : trois. C : dix. Mets pause, et choisis ! |
| 01b-reponse | « 2 × 3 = 6 ; 5 × 3 = 15 » ; sous A : « 2 + 4 = 6, mais 5 + 4 ≠ 15 » ; sous C : « 15 − 5 » ; le choix B s'éclaire. | Réponse B ! Deux fois trois, six ; cinq fois trois, quinze. A ajoute quatre : ça marche pour deux paniers, pas pour cinq. Et C fait une soustraction. Et ça rentre ! |
| 02-commentaire | « 8 paniers : ? points ». | À toi : combien de points pour huit paniers à trois points ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 127 — `prop_probleme` — « Résoudre un problème simple de proportionnalité »

### Paysage (≈ 1 min 30) — « La meule du rémouleur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une place de marché ; Fernand, casquette et tablier gris, aiguise un couteau sur la meule de sa camionnette ; des étincelles ; un chien attend sa maîtresse ; « 4 couteaux : 12 € ». | Salut ! Fernand est rémouleur : il aiguise les couteaux, les ciseaux et les outils, sur une grande meule. Pour quatre couteaux, il demande douze euros. |
| 01-un | « 1 couteau : 12 ÷ 4 = 3 € ». | Combien pour un seul couteau ? Douze divisé par quatre : trois euros. |
| 02-sept | « 7 couteaux : 7 × 3 = 21 € ». | Une dame apporte sept couteaux. Sept fois trois : vingt et un euros. |
| 03-methode | « 1. le prix d'un » ; « 2. je multiplie ». | D'abord, je cherche le prix d'un seul. Ensuite, je multiplie par le nombre que je veux. |
| 04-question | « 3 paires de ciseaux : 15 € » ; « 5 paires : ? ». Choix A « 17 € », B « 25 € », C « 15 € ». | Question ! Pour trois paires de ciseaux, Fernand demande quinze euros. Combien pour cinq paires ? A : dix-sept euros. B : vingt-cinq euros. C : quinze euros. Mets pause, et choisis ! |
| 04b-reponse | « 15 ÷ 3 = 5 € » ; « 5 × 5 = 25 € » ; sous A : « 15 + 2 » ; sous C : « le prix de 3 paires recopié » ; le choix B s'éclaire. | Réponse B ! Une paire : quinze divisé par trois, cinq euros. Cinq paires : cinq fois cinq, vingt-cinq euros. A ajoute deux euros, et C recopie le prix de trois paires. |
| 05-question | « 6 outils : 30 min » ; « 10 outils : ? ». Choix A « 34 min », B « 300 min », C « 50 min ». | Question ! Fernand aiguise six outils en trente minutes. Combien de temps pour dix outils ? A : trente-quatre minutes. B : trois cents minutes. C : cinquante minutes. Mets pause, et choisis ! |
| 05b-reponse | « 30 ÷ 6 = 5 min » ; « 10 × 5 = 50 min » ; sous A : « 30 + 4 » ; sous B : « 30 × 10 » ; le choix C s'éclaire. | Réponse C ! Un outil : trente divisé par six, cinq minutes. Dix outils : dix fois cinq, cinquante minutes. A ajoute quatre minutes, et B multiplie trente par dix. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. la valeur pour 1 : 12 ÷ 4 = 3 » ; « 2. je multiplie : 7 × 3 = 21 ». | Pour un problème de proportionnalité, je cherche d'abord la valeur pour un : douze divisé par quatre, trois. Puis je multiplie : sept fois trois, vingt et un. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les billets du match de rugby »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le guichet d'un stade ; Ti Margo, écharpe du club au cou ; « 4 billets : 32 € ». | Salut ! Pour le match de rugby, quatre billets coûtent trente-deux euros. |
| 01-question | « 7 billets : ? ». Choix A « 56 € », B « 35 € », C « 224 € ». | Question ! Combien coûtent sept billets ? A : cinquante-six euros. B : trente-cinq euros. C : deux cent vingt-quatre euros. Mets pause, et choisis ! |
| 01b-reponse | « 32 ÷ 4 = 8 € » ; « 7 × 8 = 56 € » ; sous B : « 32 + 3 » ; sous C : « 32 × 7 » ; le choix A s'éclaire. | Réponse A ! Un billet : trente-deux divisé par quatre, huit euros. Sept billets : sept fois huit, cinquante-six euros. B ajoute trois euros, et C multiplie trente-deux par sept. Allez, en tribune ! |
| 02-commentaire | « 10 billets : ? ». | À toi : combien coûtent dix billets ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 128 — `prop_defi` — « Défi : la proportionnalité » (ceinture jaune)

### Paysage (≈ 1 min 30) — « L'atelier du vélociste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de vélos ; Ibrahim, tablier taché de graisse, change une chambre à air ; une mésange sur la selle d'un vélo ; « 4 réparations : 36 € ». | Salut ! Ibrahim est vélociste : il vend et répare les vélos. Ce matin, quatre réparations au même prix lui ont rapporté trente-six euros. |
| 01-un | « 1 réparation : 36 ÷ 4 = 9 € ». | Une réparation : trente-six divisé par quatre, neuf euros. |
| 02-dix | « 10 réparations : 10 × 9 = 90 € ». | Et pour dix réparations ? Dix fois neuf, quatre-vingt-dix euros. |
| 03-autre | « 8 = 2 × 4 → 2 × 36 = 72 € ». | Huit réparations ? C'est deux fois plus que quatre : deux fois trente-six, soixante-douze euros. Deux chemins sont possibles ! |
| 04-question | « 6 chambres à air : 24 € » ; « 9 : ? ». Choix A « 36 € », B « 27 € », C « 216 € ». | Question ! Six chambres à air coûtent vingt-quatre euros. Combien en coûtent neuf ? A : trente-six euros. B : vingt-sept euros. C : deux cent seize euros. Mets pause, et choisis ! |
| 04b-reponse | « 24 ÷ 6 = 4 € » ; « 9 × 4 = 36 € » ; sous B : « 24 + 3 » ; sous C : « 24 × 9 » ; le choix A s'éclaire. | Réponse A ! Une chambre à air : vingt-quatre divisé par six, quatre euros. Neuf : neuf fois quatre, trente-six euros. B ajoute trois euros, et C multiplie vingt-quatre par neuf. |
| 05-question | « 2 vélos loués 1 jour : 50 € » ; « 6 vélos : ? ». Choix A « 100 € », B « 54 € », C « 150 € ». | Question ! Louer deux vélos pour la journée coûte cinquante euros. Combien pour six vélos ? A : cent euros. B : cinquante-quatre euros. C : cent cinquante euros. Mets pause, et choisis ! |
| 05b-reponse | « 6 = 3 × 2 » ; « 3 × 50 = 150 € » ; sous A : « 2 fois au lieu de 3 fois » ; sous B : « 50 + 4 » ; le choix C s'éclaire. | Réponse C ! Six vélos, c'est trois fois plus que deux : trois fois cinquante, cent cinquante euros. A ne compte que deux fois plus, et B ajoute quatre euros. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le prix d'un, puis je multiplie : 36 ÷ 4 = 9 ; 10 × 9 = 90 » ; « 2. ou : combien de fois plus : 8 = 2 × 4 » ; « 3. je n'ajoute pas l'écart ». | Je peux chercher le prix d'un, puis multiplier. Ou chercher combien de fois plus j'en veux. Mais je n'ajoute jamais l'écart entre les nombres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le miel des abeilles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un rucher au bord d'un champ de lavande ; Ti Margo, voile sur la tête, à côté de 3 ruches pareilles ; « 3 ruches : 45 kg de miel ». | Salut ! Dans le rucher, trois ruches pareilles ont donné quarante-cinq kilos de miel. |
| 01-question | « 5 ruches : ? ». Choix A « 47 kg », B « 75 kg », C « 45 kg ». | Question ! Combien de miel pour cinq ruches pareilles ? A : quarante-sept kilos. B : soixante-quinze kilos. C : quarante-cinq kilos. Mets pause, et choisis ! |
| 01b-reponse | « 45 ÷ 3 = 15 kg » ; « 5 × 15 = 75 kg » ; sous A : « 45 + 2 » ; sous C : « le miel de 3 ruches recopié » ; le choix B s'éclaire. | Réponse B ! Une ruche : quarante-cinq divisé par trois, quinze kilos. Cinq ruches : cinq fois quinze, soixante-quinze kilos. A ajoute deux, et C recopie le miel de trois ruches. Merci les abeilles ! |
| 02-commentaire | « 10 ruches : ? ». | À toi : combien de miel pour dix ruches ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 129 — `probabilite_vocabulaire` — « Utiliser les mots certain, impossible, possible »

### Paysage (≈ 1 min 30) — « La malle de l'accessoiriste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Les coulisses d'un théâtre ; Gaspard, mètre ruban au cou, ouvre une grande malle ; un perroquet sur un portant ; « 4 chapeaux de pirate ». | Salut ! Gaspard est accessoiriste : il fabrique et range tous les objets d'une pièce de théâtre. Dans sa malle, il y a quatre chapeaux, tous des chapeaux de pirate. |
| 01-certain | Il tire un chapeau, les yeux fermés : « un chapeau de pirate : CERTAIN ». | Il en tire un, les yeux fermés. Un chapeau de pirate ? C'est certain : il n'y a que ça ! |
| 02-impossible | « un chapeau de roi : IMPOSSIBLE ». | Un chapeau de roi ? C'est impossible : il n'y en a aucun dans la malle. |
| 03-possible | Une autre malle : « 2 épées en bois », « 3 masques » ; « une épée : POSSIBLE ». | Dans une autre malle : deux épées en bois et trois masques. Tirer une épée ? C'est possible, mais pas sûr. |
| 04-question | Une boîte : « 5 perruques, toutes bleues ». Choix A « impossible », B « certain », C « possible, mais pas sûr ». | Question ! Dans une boîte, cinq perruques, toutes bleues. Gaspard en tire une au hasard. Une perruque bleue, c'est… A : impossible. B : certain. C : possible, mais pas sûr. Mets pause, et choisis ! |
| 04b-reponse | « que du bleu : certain » ; sous A : « il y en a 5 » ; sous C : « aucune autre couleur » ; le choix B s'éclaire. | Réponse B ! Il n'y a que des perruques bleues : c'est certain. A dit impossible, alors qu'il y en a cinq. Et C hésite, alors qu'aucune autre couleur n'est dans la boîte. |
| 05-question | La malle « 2 épées, 3 masques » ; « une couronne ? ». Choix A « impossible », B « possible », C « certain ». | Question ! Dans la malle aux deux épées et aux trois masques, Gaspard cherche une couronne, au hasard. Tirer une couronne, c'est… A : impossible. B : possible. C : certain. Mets pause, et choisis ! |
| 05b-reponse | « 0 couronne : impossible » ; sous B : « il faudrait au moins 1 couronne » ; sous C : « il ne faudrait que des couronnes » ; le choix A s'éclaire. | Réponse A ! Il n'y a aucune couronne : c'est impossible. Pour que ce soit possible, il faudrait au moins une couronne. Et pour que ce soit certain, il ne faudrait que des couronnes ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « certain : ça arrive sûrement » ; « impossible : ça ne peut pas arriver » ; « possible : ça peut arriver, ou pas ». | Certain : on est sûr que ça arrive. Impossible : ça ne peut pas arriver. Possible : ça peut arriver, ou pas. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le sac de balles de tennis »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un court de tennis ; Ti Margo plonge la main dans un sac : « 6 balles, toutes jaunes ». | Salut ! Dans mon sac de tennis, il y a six balles, toutes jaunes. |
| 01-question | « une balle rouge ? ». Choix A « certain », B « possible », C « impossible ». | Question ! Je tire une balle sans regarder. Une balle rouge, c'est… A : certain. B : possible. C : impossible. Mets pause, et choisis ! |
| 01b-reponse | « 0 balle rouge : impossible » ; « une jaune : certain » ; le choix C s'éclaire. | Réponse C ! Il n'y a que des balles jaunes : une rouge, c'est impossible. A et B oublient de regarder ce qu'il y a dans le sac. Par contre, une jaune… c'est certain ! |
| 02-commentaire | « que mettre dans le sac ? ». | À toi : que dois-je mettre dans le sac pour qu'une balle rouge devienne possible ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 130 — `probabilite_hasard` — « Reconnaître une situation de hasard »

### Paysage (≈ 1 min 30) — « La roue de la recycleuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une ressourcerie en fête ; Mélodie, gilet orange, répare un grille-pain ; une grande roue en carton à 4 couleurs ; un chien couché sous l'établi. | Salut ! Mélodie est recycleuse : elle répare les objets cassés pour leur donner une deuxième vie. Aujourd'hui, c'est la fête : chacun fait tourner une roue pour gagner un objet réparé. |
| 01-hasard | La roue tourne : « rouge ? bleu ? vert ? jaune ? » ; « on ne sait pas avant : le hasard ». | Avant que la roue s'arrête, on ne peut pas savoir sur quelle couleur elle tombera : rouge, bleu, vert ou jaune. C'est le hasard. |
| 02-pas-hasard | Une horloge : « après 9 h : 10 h » ; « on le sait d'avance : pas le hasard ». | Mais après neuf heures, vient dix heures : ça, on le sait d'avance. Ce n'est pas le hasard. |
| 03-exemples | Quatre images : « un dé », « une roue », « une pièce », « un tirage dans un sac ». | Lancer un dé, tourner une roue, lancer une pièce, tirer dans un sac : ce sont des situations de hasard. |
| 04-question | Trois cartes : A « le soleil se lève demain matin » ; B « Mélodie compte ses 10 doigts » ; C « Mélodie tire un ticket dans un chapeau, sans regarder ». | Question ! Quelle situation est une situation de hasard ? A : le soleil se lève demain matin. B : Mélodie compte ses dix doigts. C : Mélodie tire un ticket dans un chapeau, sans regarder. Mets pause, et choisis ! |
| 04b-reponse | Sur C : « plusieurs tickets possibles » ; sous A : « on le sait d'avance » ; sous B : « toujours 10 » ; le choix C s'éclaire. | Réponse C ! Plusieurs tickets peuvent sortir du chapeau : on ne sait pas lequel avant. Le soleil se lèvera, on le sait. Et Mélodie trouvera toujours dix doigts ! |
| 05-question | Un dé à 6 faces, dessiné en perspective (3 faces visibles). Choix A « 1 », B « 6 », C « 3 ». | Question ! Mélodie lance un dé à six faces, numérotées de un à six. Avant le lancer, combien de résultats peuvent sortir ? A : un. B : six. C : trois. Mets pause, et choisis ! |
| 05b-reponse | Le dé déplié : « 1, 2, 3, 4, 5, 6 » ; sous A : « on ne sait pas lequel » ; sous C : « les faces qu'on voit » ; le choix B s'éclaire. | Réponse B ! Un, deux, trois, quatre, cinq ou six : six résultats peuvent sortir. A croit qu'un seul est possible, et C ne compte que les trois faces qu'on voit sur le dessin. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. hasard : plusieurs résultats, on ne sait pas lequel avant » ; « 2. un dé, une roue, une pièce, un tirage » ; « 3. on le sait d'avance : pas le hasard ». | Avec le hasard, plusieurs résultats sont possibles, et on ne sait pas lequel avant : un dé, une roue, une pièce, un tirage. Si on le sait d'avance, ce n'est pas le hasard. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le pile ou face de l'arbitre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le rond central d'un terrain de foot ; Ti Margo, sifflet au cou, s'apprête à lancer une pièce ; deux capitaines attendent. | Salut ! Avant le match de foot, je lance une pièce pour savoir quelle équipe commence. |
| 01-question | La pièce en l'air ; « pile ? face ? ». Choix A « on ne peut pas savoir : le hasard », B « toujours pile », C « le capitaine le plus grand décide ». | Question ! Qu'est-ce qui va sortir ? A : on ne peut pas savoir, c'est le hasard. B : toujours pile. C : le capitaine le plus grand décide. Mets pause, et choisis ! |
| 01b-reponse | « 2 résultats possibles : pile ou face » ; la pièce retombe : « face » ; le choix A s'éclaire. | Réponse A ! Pile ou face : deux résultats possibles, et personne ne sait lequel avant. B croit que c'est toujours pareil, et C oublie que la pièce ne connaît pas les capitaines ! Face : les bleus commencent ! |
| 02-commentaire | « une autre situation de hasard ? ». | À toi : trouve une autre situation de hasard dans le sport. Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 131 — `probabilite_comparer` — « Comparer des chances simples »

### Paysage (≈ 1 min 30) — « Les tisanes de l'herboriste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une herboristerie aux murs couverts de bocaux ; Margaux, tablier de lin, prépare des sachets ; un escargot sur une feuille de menthe ; un panier : « menthe : 5 », « tilleul : 2 ». | Salut ! Margaux est herboriste : elle connaît les plantes, et elle prépare des tisanes. Dans son panier, elle met cinq sachets de menthe et deux sachets de tilleul. |
| 01-hasard | Un client plonge la main dans le panier sans regarder. | Un client en prend un, au hasard. |
| 02-comparer | « 5 > 2 » ; « plus de chances : la menthe ». | Il y a plus de sachets de menthe que de tilleul : il a plus de chances de tirer de la menthe. |
| 03-autant | Un autre panier : « verveine : 3 », « camomille : 3 » ; « autant de chances ». | Et avec trois sachets de verveine et trois de camomille ? Autant de chances pour les deux. |
| 04-question | Panier : « menthe : 4 », « tilleul : 7 », « verveine : 1 ». Choix A « le tilleul », B « la menthe », C « la verveine ». | Question ! Dans ce panier : quatre sachets de menthe, sept de tilleul, un de verveine. Quelle tisane a le plus de chances de sortir ? A : le tilleul. B : la menthe. C : la verveine. Mets pause, et choisis ! |
| 04b-reponse | « 7 : le plus grand nombre » ; sous B : « 4 < 7 » ; sous C : « 1 seul : le moins de chances » ; le choix A s'éclaire. | Réponse A ! Sept sachets de tilleul : c'est le plus grand nombre, donc le plus de chances. La menthe n'en a que quatre. Et la verveine, un seul : c'est elle qui a le moins de chances. |
| 05-question | Deux paniers : jaune « menthe : 3, tilleul : 1 » ; vert « menthe : 3, tilleul : 5 ». Choix A « le panier vert », B « le panier jaune », C « autant dans les deux ». | Question ! Le panier jaune : trois menthes et un tilleul. Le panier vert : trois menthes et cinq tilleuls. Dans quel panier a-t-on le plus de chances de tirer une menthe ? A : le panier vert. B : le panier jaune. C : autant dans les deux. Mets pause, et choisis ! |
| 05b-reponse | Jaune : « 3 menthes contre 1 tilleul » ; vert : « 3 menthes contre 5 tilleuls » ; sous A : « le tilleul y est le plus nombreux » ; sous C : « les autres sachets oubliés » ; le choix B s'éclaire. | Réponse B ! Dans le panier jaune, la menthe est la plus nombreuse : trois contre un. Dans le vert, c'est le tilleul qui gagne : cinq contre trois. C ne regarde que les trois menthes, et oublie les autres sachets ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je compte chaque sorte » ; « 2. la plus nombreuse a le plus de chances » ; « 3. autant de chaque : autant de chances ». | Je compte chaque sorte. La plus nombreuse a le plus de chances de sortir. Et s'il y en a autant, il y a autant de chances. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le seau du pingouin »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une banquise ; Ti Margo, bonnet et moufles, tient un seau de poissons ; un pingouin attend, bec ouvert ; « sardines : 6 », « harengs : 2 ». | Salut ! Je nourris un pingouin. Dans mon seau : six sardines et deux harengs. |
| 01-question | Le pingouin plonge le bec dans le seau. Choix A « un hareng », B « autant de chances », C « une sardine ». | Question ! Le pingouin attrape un poisson au hasard. Qu'a-t-il le plus de chances d'attraper ? A : un hareng. B : autant de chances pour les deux. C : une sardine. Mets pause, et choisis ! |
| 01b-reponse | « 6 > 2 » ; le pingouin ressort une sardine ; le choix C s'éclaire. | Réponse C ! Six sardines contre deux harengs : la sardine a plus de chances. A choisit le poisson le moins nombreux, et B oublie de compter. Miam ! |
| 02-commentaire | « autant de chances : combien de harengs en plus ? ». | À toi : combien de harengs faut-il ajouter pour avoir autant de chances ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 132 — `probabilite_roue_de_sac` — « Raisonner avec une roue, un dé ou un sac »

### Paysage (≈ 1 min 30) — « Le dé du guide de haute montagne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un refuge de montagne ; Antoine, corde sur l'épaule, prépare une sortie avec des enfants ; un bouquetin sur un rocher ; un gros dé sur la table. | Salut ! Antoine est guide de haute montagne : il emmène les gens sur les sommets, en sécurité. Au refuge, il fait un jeu avec un dé à six faces. |
| 01-de | Le dé déplié : « 1, 2, 3, 4, 5, 6 » ; « pairs : 2, 4, 6 » ; « impairs : 1, 3, 5 ». | Les faces : un, deux, trois, quatre, cinq, six. Les nombres pairs : deux, quatre, six. Les impairs : un, trois, cinq. |
| 02-autant | « pair : 3 faces » ; « impair : 3 faces » ; « autant de chances ». | Trois faces paires, trois faces impaires : autant de chances d'avoir un nombre pair qu'un nombre impair. |
| 03-roue | Une roue en 8 parts pareilles : « bleu : 5 parts », « blanc : 3 parts ». | Avec une roue, je compte les parts : cinq parts bleues, trois blanches. Le bleu a plus de chances. |
| 04-question | Le dé ; trois cartes : A « plus grand que 4 », B « plus petit que 5 », C « un 6 ». | Question ! Antoine lance le dé. Qu'est-ce qui a le plus de chances ? A : un nombre plus grand que quatre. B : un nombre plus petit que cinq. C : un six. Mets pause, et choisis ! |
| 04b-reponse | B : « 1, 2, 3, 4 : 4 faces » ; A : « 5, 6 : 2 faces » ; C : « 6 : 1 face » ; le choix B s'éclaire. | Réponse B ! Plus petit que cinq : un, deux, trois, quatre, quatre faces. Plus grand que quatre : cinq et six, deux faces seulement. Et un six : une seule face. |
| 05-question | Le sac d'Antoine : « mousquetons rouges : 2 », « verts : 2 », « bleu : 1 ». Choix A « rouge », B « vert », C « bleu ». | Question ! Dans son sac, Antoine a deux mousquetons rouges, deux verts et un bleu. Il en prend un au hasard. Quelle couleur a le moins de chances ? A : rouge. B : vert. C : bleu. Mets pause, et choisis ! |
| 05b-reponse | « bleu : 1 seul » ; sous A et B : « 2 chacun : autant de chances » ; le choix C s'éclaire. | Réponse C ! Un seul mousqueton bleu, contre deux rouges et deux verts : le bleu a le moins de chances. Rouge et vert ont autant de chances l'un que l'autre. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. un dé : je compte les faces qui conviennent » ; « 2. une roue : je compte les parts » ; « 3. un sac : je compte les objets ». | Avec un dé, je compte les faces qui conviennent. Avec une roue, les parts. Avec un sac, les objets. Le plus grand nombre a le plus de chances. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La roue de la tombola du judo »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un dojo en fête ; Ti Margo, kimono et ceinture, devant une roue en 6 parts pareilles : 4 jaunes, 2 rouges ; « jaune : un porte-clés », « rouge : un ballon ». | Salut ! À la fête du club de judo, je fais tourner la roue de la tombola. Jaune : on gagne un porte-clés. Rouge : un ballon. |
| 01-question | « jaune : 4 parts », « rouge : 2 parts ». Choix A « le porte-clés », B « le ballon », C « autant de chances ». | Question ! Quatre parts jaunes, deux parts rouges. Qu'ai-je le plus de chances de gagner ? A : le porte-clés. B : le ballon. C : autant de chances pour les deux. Mets pause, et choisis ! |
| 01b-reponse | « 4 > 2 : le jaune » ; le choix A s'éclaire. | Réponse A ! Quatre parts jaunes contre deux rouges : le jaune, donc le porte-clés, a plus de chances. B choisit la couleur la moins présente, et C oublie de compter les parts. |
| 02-commentaire | « autant de chances : combien de parts rouges ? ». | À toi : combien de parts rouges faudrait-il pour avoir autant de chances de gagner le ballon ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 133 — `probabilite_defi` — « Défi : les chances » (ceinture jaune)

### Paysage (≈ 1 min 30) — « Les billes de la souffleuse de verre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier chaud ; Zélie, lunettes de protection, souffle une bille au bout d'une canne ; un poisson rouge dans un bocal sur l'étagère ; un sac : « rouges : 3 », « bleues : 2 », « verte : 1 ». | Salut ! Zélie est souffleuse de verre : elle façonne le verre brûlant, pour faire des vases et des billes. Dans un sac, elle met six billes : trois rouges, deux bleues et une verte. |
| 01-compter | « jaune : 0 ». | Trois rouges, deux bleues, une verte. Et aucune jaune. |
| 02-evenements | « une jaune : impossible » ; « une rouge : possible, le plus de chances » ; « une verte : possible, le moins de chances ». | Tirer une jaune ? Impossible. Une rouge ? Possible, et c'est elle qui a le plus de chances. Une verte ? Possible, mais c'est elle qui a le moins de chances. |
| 03-certain | « une bille de verre : certain ! ». | Et tirer une bille de verre ? C'est certain : elles sont toutes en verre ! |
| 04-question | Le même sac ; trois cartes : A « une bille rouge », B « une bille bleue ou verte », C « une bille orange ». | Question ! Quel tirage est impossible ? A : une bille rouge. B : une bille bleue ou verte. C : une bille orange. Mets pause, et choisis ! |
| 04b-reponse | « orange : 0 » ; sous A : « 3 rouges » ; sous B : « 2 bleues et 1 verte » ; le choix C s'éclaire. | Réponse C ! Il n'y a aucune bille orange : c'est impossible. Des rouges, il y en a trois. Et des bleues ou des vertes, trois aussi : c'est possible. |
| 05-question | Zélie ajoute « 2 billes vertes ». Choix A « le vert », B « le bleu », C « aucune ». | Question ! Zélie ajoute deux billes vertes dans le sac. Quelle couleur a maintenant autant de chances que le rouge ? A : le vert. B : le bleu. C : aucune. Mets pause, et choisis ! |
| 05b-reponse | « vert : 1 + 2 = 3 » ; « rouge : 3 » ; sous B : « 2 bleues seulement » ; sous C : « l'ajout oublié » ; le choix A s'éclaire. | Réponse A ! Une verte plus deux vertes : trois vertes, autant que de rouges. Le bleu n'en a que deux. Et C oublie les deux billes ajoutées. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je compte chaque couleur » ; « 2. aucune : impossible ; toutes : certain » ; « 3. la plus nombreuse : le plus de chances ». | Je compte chaque couleur. Aucune : c'est impossible. Toutes : c'est certain. Et la plus nombreuse a le plus de chances. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les dossards de la course »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le départ d'un cross ; Ti Margo plonge la main dans une boîte ; « dossards de 1 à 10 ». | Salut ! Pour la course, je tire mon dossard au hasard, parmi dix dossards numérotés de un à dix. |
| 01-question | Trois cartes : A « le dossard 12 », B « un nombre pair », C « plus grand que 8 ». | Question ! Qu'ai-je le plus de chances de tirer ? A : le dossard douze. B : un nombre pair. C : un nombre plus grand que huit. Mets pause, et choisis ! |
| 01b-reponse | B : « 2, 4, 6, 8, 10 : 5 dossards » ; C : « 9, 10 : 2 dossards » ; A : « 12 : impossible » ; le choix B s'éclaire. | Réponse B ! Deux, quatre, six, huit, dix : cinq dossards pairs. Plus grand que huit : neuf et dix, deux seulement. Et douze, c'est impossible : il n'existe pas ! Prêts ? Partez ! |
| 02-commentaire | « pair ou impair ? ». | À toi : ai-je plus de chances de tirer un nombre pair, ou un nombre impair ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
