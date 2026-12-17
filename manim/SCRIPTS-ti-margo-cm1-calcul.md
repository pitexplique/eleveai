# Ti Margo : fin du CM1, lot 4, défi des tables et calcul (11 micros, n° 28 à 38), paysage + short, 17/12/2026

Plan : `manim/REPRISE-ti-margo-cm1-fin.md` (lot 4). Micros, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm1/microSkills.ts` : `tables_defi`, puis les dix
`calcul_*`. Périmètre, méthodes et erreurs d'élève : banques du coach `calcul.bank.ts`, `calcul-trous.bank.ts` (estimer, procédures) et
`multiplication-table.bank.ts` (défi), dans `lib/tutor-v4/questionBank/cm1/maths/`.
Voisins relus : CM2 lot 5 (41-48, mêmes notions, nombres plus grands) et CE2 (pavés, huîtres). Aucun métier, sport ni animal de ces épisodes n'est repris.

Règles suivies (les mêmes qu'aux lots 1 à 3) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, et la question vient de son travail. Métiers aux noms COURANTS :
  artificier, monitrice d'auto-école, capitaine de ferry, contrôleur de train, plongeur de restaurant, laborantine, cascadeur, régisseuse de théâtre,
  puéricultrice, kinésithérapeute, astronaute (6 femmes, 5 hommes). Grep du 17/12 sur les `manim/SCRIPTS-ti-margo-*.md` : aucun déjà pris
  (écarté : plombier, pris au CE1). Aucun lieu nommé. Métiers dangereux : la voix dit de ne pas les imiter (28, 34).
- Shorts : sport et jeux (frisbee, canicross, patinage artistique, ricochets, jongles, paddle) et nature (étoiles de mer, phoques, éléphants, serpents,
  papillons monarques). Aucune touche réunionnaise dans ce lot.
- Soustraction : le mot « casser » (CE2, CM2). Le chiffre cassé est barré, le nouveau s'écrit au-dessus. Retenues en orange.
- Multiplication : la retenue s'ajoute APRÈS avoir multiplié ; deux lignes pour un nombre à deux chiffres, le 0 de la deuxième ligne en rouge.
  Le lot 5 (`multiplication_posee`) prendra un autre angle : le zéro au milieu (306 × 5) et « le résultat est-il possible ? ».
- Décimaux : virgules alignées, zéro ajouté en rouge ; 10 dixièmes = 1 unité.
- `calcul_mental` (29) : dizaines puis unités, compléments à 100, doubles. Les raccourcis + 9, + 19, × 5 et « je coupe » restent pour `calcul_procedures` (37).
- Compte à rebours de 8 s, barre visible. 33 questions : 11 A, 11 B, 11 C ; dans un épisode, A, B et C une fois chacune ; choix chiffrés jamais rangés.
  Chaque mauvais choix est produit par l'erreur que la voix explique (recalculé un par un, par script).
- Ceinture blanche. Chaque nombre dit est écrit à l'écran au moment où il est dit ; jamais le résultat avant la réponse.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons des lots passés : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; objets à compter bien séparés ; espaces des milliers insécables ;
  « sept. » suivi d'une phrase : écrire « sept . » dans le JSON.

État : « Go voix 28-38 » de Frédéric le 17/12/2026, sans retouche. Socle fait : JSON, WAV, instants des mots, séries, dessins communs `films/margo-dessins-cm1-calcul.js`.

Séries prévues : `margo-ca-cm1` (shorts) et `margo-ca-cm1-paysage`. YouTube : une paire par jour, du 16/09/2028 au 26/09/2028 (réservé 17/12).
Dossiers R2 : `cm1/maths/ti-margo/<num>-cm1-<ep>/`, numéros 28 à 38.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 28 | `tables_defi` | tables-defi | Les fusées de l'artificier | Les étoiles de mer | B, C · A | 16/09/2028 |
| 29 | `calcul_mental` | calcul-mental | Les trajets de la monitrice d'auto-école | Le frisbee | C, A · B | 17/09/2028 |
| 30 | `calcul_addition_posee` | addition-posee | Les passagers de la capitaine de ferry | Les phoques | B, C · A | 18/09/2028 |
| 31 | `calcul_soustraction_posee` | soustraction-posee | Les voyageurs du contrôleur de train | Les éléphants | A, C · B | 19/09/2028 |
| 32 | `calcul_multiplication_posee` | multiplication-posee | Les assiettes du plongeur | Le canicross | A, B · C | 20/09/2028 |
| 33 | `calcul_decimal_addition` | ajouter-decimaux | Les tubes de la laborantine | Le patinage artistique | C, B · A | 21/09/2028 |
| 34 | `calcul_decimal_soustraction` | soustraire-decimaux | Les câbles du cascadeur | Les grands serpents | B, C · A | 22/09/2028 |
| 35 | `calcul_priorite` | priorites | Les projecteurs de la régisseuse | Les ricochets | A, B · C | 23/09/2028 |
| 36 | `calcul_estimer` | estimer | Les couches de la puéricultrice | Les papillons monarques | C, A · B | 24/09/2028 |
| 37 | `calcul_procedures` | procedures | Les exercices du kinésithérapeute | Les jongles | B, A · C | 25/09/2028 |
| 38 | `calcul_defi` | calcul-defi | Les repas de l'astronaute | Le paddle | B, A · C | 26/09/2028 |

---

## 28 — `tables_defi` — « Résoudre un défi sur les tables »

### Paysage (≈ 1 min 30) — « Les fusées de l'artificier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand pré au coucher du soleil ; Tristan, casque et gilet, règle un tube de lancement ; des boîtes de fusées rouges et bleues. | Salut ! Tristan est artificier : il installe les fusées, règle leur ordre, et fait partir le feu d'artifice en musique. C'est son métier : ne touche jamais une fusée toi-même ! |
| 01-deux-tables | 6 boîtes de 8 fusées rouges, 3 boîtes de 9 bleues ; « 6 × 8 = 48 » ; « 3 × 9 = 27 » ; « 48 + 27 = 75 ». | Six boîtes de huit fusées rouges : quarante-huit. Trois boîtes de neuf fusées bleues : vingt-sept. Deux tables, puis une addition : quarante-huit plus vingt-sept, soixante-quinze fusées. |
| 02-reste | 30 fusées ; des rampes de 7 places ; « 4 × 7 = 28 » ; « 30 − 28 = 2 » ; 2 fusées à côté. | Il pose trente fusées sur des rampes de sept. Trente n'est pas dans la table de sept. Juste avant, il y a quatre fois sept, vingt-huit : quatre rampes pleines, et il reste deux fusées. |
| 03-devinette | « entre 20 et 30 » ; « table de 4 : 20, 24, 28 » ; « table de 6 : 24, 30 » ; le « 24 » s'allume deux fois. | Une devinette : je suis entre vingt et trente, dans la table de quatre et dans la table de six. Table de quatre : vingt, vingt-quatre, vingt-huit. Table de six : vingt-quatre, trente. C'est vingt-quatre ! |
| 04-question | 7 boîtes « 6 dorées » et 4 boîtes « 9 vertes », sans total ; « 7 × 6 et 4 × 9 ». Choix A « 42 », B « 78 », C « 26 ». | Question ! Sept boîtes de six fusées dorées, et quatre boîtes de neuf fusées vertes. Combien de fusées en tout ? A : quarante-deux. B : soixante-dix-huit. C : vingt-six. Mets pause, et choisis ! |
| 04b-reponse | « 7 × 6 = 42 » ; « 4 × 9 = 36 » ; « 42 + 36 = 78 » ; sous A : « seulement les dorées » ; sous C : « 7 + 6 + 4 + 9 » ; le choix B s'éclaire. | Réponse B ! Sept fois six, quarante-deux. Quatre fois neuf, trente-six. En tout, soixante-dix-huit fusées. A oublie les vertes, et C additionne tous les nombres ! |
| 05-question | 50 fusées en tas ; des rampes de 8 places, vides ; « reste = ? ». Choix A « 10 », B « 42 », C « 2 ». | Question ! Tristan pose cinquante fusées sur des rampes de huit. Il remplit le plus de rampes possible. Combien de fusées restent ? A : dix. B : quarante-deux. C : deux. Mets pause, et choisis ! |
| 05b-reponse | « 6 × 8 = 48 » ; « 50 − 48 = 2 » ; 6 rampes pleines, 2 fusées à côté ; sous A : « 50 − 40 = 10 » ; sous B : « 50 − 8 » ; le choix C s'éclaire. | Réponse C ! Six fois huit, quarante-huit : six rampes pleines, et il reste deux fusées. A s'arrête à cinq rampes : avec dix fusées, on en remplit encore une. Et B ne remplit qu'une seule rampe ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. deux tables, puis une addition » ; « 2. le reste : je cherche juste avant » ; « 3. devinette : j'écris les deux tables ». | Deux sortes de boîtes : deux tables, puis une addition. Pour un reste, je cherche le résultat juste avant dans la table. Et pour une devinette, j'écris les deux tables. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les étoiles de mer »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une eau claire, des rochers ; Ti Margo, masque et tuba, devant une étoile de mer orange et une pieuvre ; « 5 bras », « 8 bras ». | Salut ! Sous l'eau, une étoile de mer a cinq bras. Une pieuvre en a huit. |
| 01-question | 7 étoiles de mer et 2 pieuvres, sans total. Choix A « 51 », B « 35 », C « 45 ». | Question ! Je vois sept étoiles de mer et deux pieuvres. Combien de bras en tout ? A : cinquante et un. B : trente-cinq. C : quarante-cinq. Mets pause, et choisis ! |
| 01b-reponse | « 7 × 5 = 35 » ; « 2 × 8 = 16 » ; « 35 + 16 = 51 » ; sous B : « sans les pieuvres » ; sous C : « 9 × 5 » ; le choix A s'éclaire. | Réponse A ! Sept fois cinq, trente-cinq. Deux fois huit, seize. En tout, cinquante et un bras. B oublie les pieuvres. Et C donne cinq bras à tout le monde ! |
| 02-commentaire | 3 étoiles de mer, 5 pieuvres ; « ? bras ». | À toi : trois étoiles de mer et cinq pieuvres. Combien de bras ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 29 — `calcul_mental` — « Calculer mentalement »

### Paysage (≈ 1 min 30) — « Les trajets de la monitrice d'auto-école »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite voiture blanche avec un panneau sur le toit ; Nadège, assise à droite, montre la route à une élève au volant. | Salut ! Nadège est monitrice d'auto-école : elle apprend aux élèves à conduire. Assise à côté de l'élève, elle a ses propres pédales, et elle compte les kilomètres de tête ! |
| 01-ajouter | « 46 km + 38 km » ; « 40 + 30 = 70 » ; « 6 + 8 = 14 » ; « 70 + 14 = 84 ». | Lundi, quarante-six kilomètres. Mardi, trente-huit. Les dizaines d'abord : quarante plus trente, soixante-dix. Puis les unités : six plus huit, quatorze. Soixante-dix plus quatorze, quatre-vingt-quatre kilomètres. |
| 02-completer | Une droite : « 65 → 70 → 100 » ; sauts « + 5 » et « + 30 » ; « 35 ». | Une élève a roulé soixante-cinq kilomètres. Combien pour arriver à cent ? Je vais à la dizaine : plus cinq, soixante-dix. Puis à cent : plus trente. Il manque trente-cinq kilomètres. |
| 03-double | Un aller, puis un retour : « 45 km » ; « 40 + 40 = 80 » ; « 5 + 5 = 10 » ; « 80 + 10 = 90 km ». | Un aller de quarante-cinq kilomètres, puis le même retour ? C'est le double. Quarante et quarante, quatre-vingts. Cinq et cinq, dix. Quatre-vingt-dix kilomètres ! |
| 04-question | « matin : 57 km » ; « après-midi : 36 km ». Choix A « 83 », B « 21 », C « 93 ». | Question ! Cinquante-sept kilomètres le matin, trente-six l'après-midi. Combien en tout ? A : quatre-vingt-trois. B : vingt et un. C : quatre-vingt-treize. Mets pause, et choisis ! |
| 04b-reponse | « 50 + 30 = 80 » ; « 7 + 6 = 13 » ; « 80 + 13 = 93 » ; sous A : « une dizaine oubliée » ; sous B : « 57 − 36 » ; le choix C s'éclaire. | Réponse C ! Cinquante plus trente, quatre-vingts. Sept plus six, treize. Quatre-vingt-treize kilomètres. A oublie la dizaine de treize, et B fait une soustraction ! |
| 05-question | Un compteur « 64 km » ; un drapeau « 100 km » ; « 64 + ? = 100 ». Choix A « 36 », B « 164 », C « 46 ». | Question ! Cet élève a roulé soixante-quatre kilomètres. Combien lui en manque-t-il pour arriver à cent ? A : trente-six. B : cent soixante-quatre. C : quarante-six. Mets pause, et choisis ! |
| 05b-reponse | Droite « 64 → 70 → 100 » ; « + 6 », « + 30 » ; « 64 + 36 = 100 » ; sous B : « 100 + 64 » ; sous C : « 64 + 46 = 110 » ; le choix A s'éclaire. | Réponse A ! Plus six, soixante-dix. Plus trente, cent. Il manque trente-six kilomètres. B ajoute cent. Et avec quarante-six, on arrive à cent dix : une dizaine de trop ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. les dizaines, puis les unités » ; « 2. pour aller à 100 : d'abord la dizaine » ; « 3. le double : deux fois pareil ». | Pour ajouter, je prends les dizaines, puis les unités. Pour aller à cent, je passe par la dizaine. Et un aller-retour, c'est le double. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le frisbee »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand parc ; Ti Margo lance un disque jaune, qui file dans l'air ; « 38 m ». | Salut ! Je lance mon frisbee : trente-huit mètres ! |
| 01-question | Deux lancers sur une même ligne : « 38 m » et « le double : ? ». Choix A « 66 », B « 76 », C « 40 ». | Question ! Ma copine le lance deux fois plus loin. Combien de mètres ? A : soixante-six. B : soixante-seize. C : quarante. Mets pause, et choisis ! |
| 01b-reponse | « 30 + 30 = 60 » ; « 8 + 8 = 16 » ; « 60 + 16 = 76 » ; sous A : « une dizaine oubliée » ; sous C : « 38 + 2 » ; le choix B s'éclaire. | Réponse B ! Le double de trente-huit : trente et trente, soixante. Huit et huit, seize. Soixante-seize mètres ! A oublie la dizaine de seize. Et C ajoute deux au lieu de doubler ! |
| 02-commentaire | « la moitié de 70 m = ? ». | À toi : et la moitié de soixante-dix mètres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 30 — `calcul_addition_posee` — « Poser une addition »

### Paysage (≈ 1 min 30) — « Les passagers de la capitaine de ferry »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un port ; un grand bateau, l'avant ouvert, des voitures qui entrent ; Maëlys, casquette et veste blanche, au poste de pilotage. | Salut ! Maëlys est capitaine de ferry : elle conduit un grand bateau qui transporte des passagers, et même des voitures ! Chaque jour, elle compte ses passagers. |
| 01-poser | « matin : 467 » ; « soir : 385 » ; l'addition posée, les rangs alignés ; « 7 + 5 = 12 » ; le « 2 » sous les unités, le « 1 » orange au-dessus des dizaines. | Quatre cent soixante-sept passagers le matin, trois cent quatre-vingt-cinq le soir. Je pose les unités sous les unités. Sept plus cinq, douze : j'écris deux, et je retiens une dizaine. |
| 02-retenues | « 6 + 8 + 1 = 15 » ; « 4 + 3 + 1 = 8 » ; « 852 ». | Les dizaines : six plus huit, plus un, quinze. J'écris cinq, et je retiens une centaine. Les centaines : quatre plus trois, plus un, huit. Huit cent cinquante-deux passagers ! |
| 03-pourquoi | 10 petits cubes deviennent une barre ; « 10 unités = 1 dizaine ». | La retenue, qu'est-ce que c'est ? Dix unités font une dizaine. Alors cette dizaine va avec les autres dizaines ! |
| 04-question | « 1 278 + 645 », posée, sans résultat. Choix A « 1 813 », B « 1 923 », C « 633 ». | Question ! Samedi, mille deux cent soixante-dix-huit passagers. Dimanche, six cent quarante-cinq. Combien en tout ? A : mille huit cent treize. B : mille neuf cent vingt-trois. C : six cent trente-trois. Mets pause, et choisis ! |
| 04b-reponse | « 8 + 5 = 13 » ; « 7 + 4 + 1 = 12 » ; « 2 + 6 + 1 = 9 » ; « 1 923 » ; sous A : « retenues oubliées » ; sous C : « 1 278 − 645 » ; le choix B s'éclaire. | Réponse B ! Huit plus cinq, treize : trois, je retiens un. Sept plus quatre plus un, douze : deux, je retiens un. Deux plus six plus un, neuf. Et un millier. Mille neuf cent vingt-trois ! A oublie les retenues, et C soustrait ! |
| 05-question | « 158 voitures », « 74 motos », « 209 vélos », en ligne. Choix A « 431 », B « 321 », C « 441 ». | Question ! Dans le bateau : cent cinquante-huit voitures, soixante-quatorze motos et deux cent neuf vélos. Combien de véhicules ? A : quatre cent trente et un. B : trois cent vingt et un. C : quatre cent quarante et un. Mets pause, et choisis ! |
| 05b-reponse | Les trois nombres posés, unités alignées ; « 8 + 4 + 9 = 21 » ; « 5 + 7 + 0 + 2 = 14 » ; « 1 + 2 + 1 = 4 » ; « 441 » ; sous A : « retenue 1 au lieu de 2 » ; sous B : « retenues oubliées » ; le choix C s'éclaire. | Réponse C ! Huit plus quatre plus neuf, vingt et un : un, et je retiens deux ! Cinq plus sept plus zéro plus deux, quatorze : quatre, je retiens un. Un plus deux plus un, quatre. Quatre cent quarante et un ! A retient un au lieu de deux, et B oublie les retenues ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. les unités sous les unités » ; « 2. je commence par la droite » ; « 3. 10 unités = 1 dizaine : je retiens ». | Je pose les unités sous les unités. Je commence par la droite. Et quand j'ai dix unités, elles font une dizaine : c'est ma retenue. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les phoques »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plage de sable gris ; des phoques couchés au soleil ; Ti Margo les observe de loin, aux jumelles ; « 386 phoques ». | Salut ! Chut ! Les phoques se reposent. Sur la plage, j'en compte trois cent quatre-vingt-six. |
| 01-question | « plage : 386 » ; « rochers : 247 » ; « 386 + 247 », posée. Choix A « 633 », B « 139 », C « 523 ». | Question ! Il y en a aussi deux cent quarante-sept sur les rochers. Combien de phoques en tout ? A : six cent trente-trois. B : cent trente-neuf. C : cinq cent vingt-trois. Mets pause, et choisis ! |
| 01b-reponse | « 6 + 7 = 13 » ; « 8 + 4 + 1 = 13 » ; « 3 + 2 + 1 = 6 » ; « 633 » ; sous B : « 386 − 247 » ; sous C : « retenues oubliées » ; le choix A s'éclaire. | Réponse A ! Six plus sept, treize : trois, je retiens un. Huit plus quatre plus un, treize : trois, je retiens un. Trois plus deux plus un, six. Six cent trente-trois phoques ! B soustrait, et C oublie les retenues ! |
| 02-commentaire | « 458 + 276 = ? ». | À toi : quatre cent cinquante-huit plus deux cent soixante-seize ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 31 — `calcul_soustraction_posee` — « Poser une soustraction »

### Paysage (≈ 1 min 30) — « Les voyageurs du contrôleur de train »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | L'allée d'un train ; Baptiste, uniforme bleu, vérifie le billet d'une dame avec un petit appareil. | Salut ! Baptiste est contrôleur de train : il vérifie les billets, aide les voyageurs, et donne le signal du départ. |
| 01-poser | « 534 voyageurs » ; « 268 descendent » ; « 534 − 268 », posée ; « 4 − 8 ? » en rouge. | Dans le train, cinq cent trente-quatre voyageurs. Deux cent soixante-huit descendent. Je pose la soustraction, le plus grand nombre en haut. Quatre moins huit ? Impossible ! |
| 02-casser | Le 3 des dizaines barré, « 2 » au-dessus ; « 14 − 8 = 6 ». | Je casse une dizaine : il en reste deux, et quatre unités deviennent quatorze. Quatorze moins huit, six. |
| 03-fin | Le 5 des centaines barré, « 4 » au-dessus ; « 12 − 6 = 6 » ; « 4 − 2 = 2 » ; « 266 ». | Deux moins six ? Je casse une centaine : il en reste quatre. Douze moins six, six. Quatre moins deux, deux. Il reste deux cent soixante-six voyageurs. |
| 04-question | « 452 − 178 », posée, sans résultat. Choix A « 274 », B « 384 », C « 326 ». | Question ! Dans un autre train, quatre cent cinquante-deux voyageurs. Cent soixante-dix-huit descendent. Combien en reste-t-il ? A : deux cent soixante-quatorze. B : trois cent quatre-vingt-quatre. C : trois cent vingt-six. Mets pause, et choisis ! |
| 04b-reponse | « 12 − 8 = 4 » ; « 14 − 7 = 7 » ; « 3 − 1 = 2 » ; « 274 » ; sous B : « rangs cassés, pas diminués » ; sous C : « colonnes à l'envers » ; le choix A s'éclaire. | Réponse A ! Je casse une dizaine : douze moins huit, quatre. Je casse une centaine : quatorze moins sept, sept. Trois moins un, deux. Deux cent soixante-quatorze ! B oublie de diminuer les rangs cassés, et C calcule les colonnes à l'envers ! |
| 05-question | « 503 places » ; « 267 occupées » ; « 503 − 267 », posée, sans résultat. Choix A « 346 », B « 364 », C « 236 ». | Question ! Un train a cinq cent trois places. Deux cent soixante-sept sont occupées. Combien de places libres ? A : trois cent quarante-six. B : trois cent soixante-quatre. C : deux cent trente-six. Mets pause, et choisis ! |
| 05b-reponse | Pas de dizaine : « 5 c → 4 c et 10 d » ; « 10 d → 9 d et 10 u » ; « 13 − 7 = 6 » ; « 9 − 6 = 3 » ; « 4 − 2 = 2 » ; « 236 » ; sous A : « rangs cassés, pas diminués » ; sous B : « colonnes à l'envers » ; le choix C s'éclaire. | Réponse C ! Trois moins sept ? Il n'y a pas de dizaine : je casse une centaine, puis une dizaine. Treize moins sept, six. Neuf moins six, trois. Quatre moins deux, deux. Deux cent trente-six places ! A oublie de diminuer les rangs cassés, et B calcule les colonnes à l'envers ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. trop petit en haut ? je casse le rang d'à côté » ; « 2. je le diminue de 1 » ; « 3. je vérifie : 236 + 267 = 503 ». | Si le chiffre du haut est trop petit, je casse le rang d'à côté, et je le diminue de un. Puis je vérifie par une addition : deux cent trente-six plus deux cent soixante-sept, cinq cent trois ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les éléphants »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La savane ; Ti Margo, chapeau de brousse, entre un éléphant et un rhinocéros ; « 4 250 kg », « 2 380 kg ». | Salut ! Cet éléphant pèse quatre mille deux cent cinquante kilos. Et ce rhinocéros, deux mille trois cent quatre-vingts ! |
| 01-question | « 4 250 − 2 380 », posée. Choix A « 2 130 », B « 1 870 », C « 2 970 ». | Question ! Combien de kilos l'éléphant pèse-t-il de plus ? A : deux mille cent trente. B : mille huit cent soixante-dix. C : deux mille neuf cent soixante-dix. Mets pause, et choisis ! |
| 01b-reponse | « 0 − 0 = 0 » ; « 15 − 8 = 7 » ; « 11 − 3 = 8 » ; « 3 − 2 = 1 » ; « 1 870 kg » ; sous A : « colonnes à l'envers » ; sous C : « rangs cassés, pas diminués » ; le choix B s'éclaire. | Réponse B ! Zéro moins zéro, zéro. Je casse une centaine : quinze moins huit, sept. Je casse un millier : onze moins trois, huit. Trois moins deux, un. Mille huit cent soixante-dix kilos ! A calcule à l'envers, et C oublie de diminuer les rangs cassés ! |
| 02-commentaire | Un hippopotame « 1 640 kg » ; « 4 250 − 1 640 = ? ». | À toi : un hippopotame pèse mille six cent quarante kilos. Combien de kilos l'éléphant pèse-t-il de plus que lui ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 32 — `calcul_multiplication_posee` — « Poser une multiplication simple »

### Paysage (≈ 1 min 30) — « Les assiettes du plongeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cuisine d'un restaurant ; Ibrahim, tablier et gants, devant un évier plein de mousse ; des piles d'assiettes brillantes. | Salut ! Ibrahim est plongeur. Pas dans la mer : dans la cuisine d'un restaurant ! Il lave les assiettes, les verres et les casseroles. Sans lui, pas de repas ! |
| 01-unites | « 128 × 3 », posée ; « 8 × 3 = 24 » ; le « 4 » sous les unités, le « 2 » orange au-dessus des dizaines. | Cent vingt-huit assiettes à chaque service, et trois services. Je commence par les unités : huit fois trois, vingt-quatre. J'écris quatre, et je retiens deux dizaines. |
| 02-retenue | « 2 × 3 = 6 » ; « 6 + 2 = 8 » ; « 1 × 3 = 3 » ; « 384 ». | Deux fois trois, six. Et j'ajoute la retenue après : huit. Un fois trois, trois. Trois cent quatre-vingt-quatre assiettes ! |
| 03-deux-lignes | « 36 × 24 », posée ; « 36 × 4 = 144 » ; « 36 × 20 = 720 », le 0 en rouge ; « 144 + 720 = 864 ». | Vingt-quatre paniers de trente-six verres ? Vingt-quatre, c'est quatre plus vingt : il faut deux lignes. Trente-six fois quatre, cent quarante-quatre. Trente-six fois vingt, sept cent vingt. J'additionne : huit cent soixante-quatre verres. |
| 04-question | « 167 × 4 », posée, sans résultat. Choix A « 668 », B « 1 628 », C « 448 ». | Question ! Cent soixante-sept assiettes par jour, pendant quatre jours. Combien d'assiettes ? A : six cent soixante-huit. B : mille six cent vingt-huit. C : quatre cent quarante-huit. Mets pause, et choisis ! |
| 04b-reponse | « 7 × 4 = 28 » ; « 6 × 4 + 2 = 26 » ; « 1 × 4 + 2 = 6 » ; « 668 » ; sous B : « retenue ajoutée avant » ; sous C : « retenues oubliées » ; le choix A s'éclaire. | Réponse A ! Sept fois quatre, vingt-huit : huit, je retiens deux. Six fois quatre, vingt-quatre, plus deux, vingt-six : six, je retiens deux. Un fois quatre, quatre, plus deux, six. Six cent soixante-huit ! B ajoute la retenue avant de multiplier, et C l'oublie ! |
| 05-question | 23 paniers de 48 fourchettes ; « 48 × 23 », posée, sans résultat. Choix A « 240 », B « 1 104 », C « 1 004 ». | Question ! Pour un mariage, Ibrahim lave vingt-trois paniers de quarante-huit fourchettes. Combien de fourchettes ? A : deux cent quarante. B : mille cent quatre. C : mille quatre. Mets pause, et choisis ! |
| 05b-reponse | « 48 × 3 = 144 » ; « 48 × 20 = 960 », le 0 en rouge ; « 144 + 960 = 1 104 » ; sous A : « 48 × 2 au lieu de 48 × 20 » ; sous C : « une retenue oubliée » ; le choix B s'éclaire. | Réponse B ! Quarante-huit fois trois, cent quarante-quatre. Quarante-huit fois vingt, neuf cent soixante. En tout, mille cent quatre fourchettes. A multiplie par deux au lieu de vingt. Et C oublie une retenue dans l'addition ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je multiplie, PUIS j'ajoute la retenue » ; « 2. × 24 : une ligne pour × 4, une ligne pour × 20 ». | Je multiplie d'abord, et j'ajoute la retenue après. Et pour multiplier par vingt-quatre, j'écris une ligne pour quatre, et une ligne pour vingt. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le canicross »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chemin en forêt ; Ti Margo court, relié par une longe à un chien qui file devant ; un panneau « 1 boucle = 475 m ». | Salut ! Je fais du canicross : je cours avec mon chien ! Une boucle mesure quatre cent soixante-quinze mètres. |
| 01-question | « 475 × 4 », posée. Choix A « 1 680 », B « 2 860 », C « 1 900 ». | Question ! Nous courons quatre boucles. Combien de mètres ? A : mille six cent quatre-vingts. B : deux mille huit cent soixante. C : mille neuf cents. Mets pause, et choisis ! |
| 01b-reponse | « 5 × 4 = 20 » ; « 7 × 4 + 2 = 30 » ; « 4 × 4 + 3 = 19 » ; « 1 900 m » ; sous A : « retenues oubliées » ; sous B : « retenue ajoutée avant » ; le choix C s'éclaire. | Réponse C ! Cinq fois quatre, vingt : zéro, je retiens deux. Sept fois quatre, vingt-huit, plus deux, trente : zéro, je retiens trois. Quatre fois quatre, seize, plus trois, dix-neuf. Mille neuf cents mètres ! A oublie les retenues, et B les ajoute trop tôt ! |
| 02-commentaire | « 365 × 3 = ? ». | À toi : trois boucles de trois cent soixante-cinq mètres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 33 — `calcul_decimal_addition` — « Additionner des nombres décimaux simples »

### Paysage (≈ 1 min 30) — « Les tubes de la laborantine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un laboratoire clair ; Inaya, blouse blanche, lunettes et gants, verse un liquide bleu dans un tube gradué en millilitres. | Salut ! Inaya est laborantine : dans un laboratoire, elle mesure, mélange et observe des liquides. Ses tubes sont gradués en millilitres. |
| 01-aligner | « 4,7 mL » et « 3,5 mL » ; l'addition posée, virgule sous virgule ; « 7 + 5 = 12 dixièmes ». | Quatre virgule sept millilitres, plus trois virgule cinq. Je pose la virgule sous la virgule. Sept dixièmes plus cinq dixièmes, douze dixièmes. |
| 02-retenue | 10 dixièmes sur 12 remplissent une unité ; « 12 dixièmes = 1 unité et 2 dixièmes » ; « 4 + 3 + 1 = 8 » ; « 8,2 mL ». | Dix dixièmes font une unité : j'écris deux, et je retiens un. Quatre plus trois plus un, huit. Huit virgule deux millilitres ! |
| 03-zero | « 2,5 + 1,25 » ; « 2,5 = 2,50 », le 0 en rouge ; « 0 + 5 = 5 » ; « 5 + 2 = 7 » ; « 2 + 1 = 3 » ; « 3,75 mL ». | Et deux virgule cinq plus un virgule vingt-cinq ? Deux virgule cinq, c'est deux virgule cinquante. Zéro plus cinq, cinq. Cinq plus deux, sept. Deux plus un, trois. Trois virgule soixante-quinze millilitres. |
| 04-question | Deux tubes : « 6,8 mL » et « 2,6 mL ». Choix A « 8,4 », B « 8,14 », C « 9,4 ». | Question ! Inaya mélange six virgule huit millilitres et deux virgule six millilitres. Combien en tout ? A : huit virgule quatre. B : huit virgule quatorze. C : neuf virgule quatre. Mets pause, et choisis ! |
| 04b-reponse | « 8 + 6 = 14 dixièmes » ; « 6 + 2 + 1 = 9 » ; « 9,4 mL » ; sous A : « retenue oubliée » ; sous B : « 14 dixièmes écrits en entier » ; le choix C s'éclaire. | Réponse C ! Huit plus six, quatorze dixièmes : quatre, et je retiens une unité. Six plus deux plus un, neuf. Neuf virgule quatre millilitres. A oublie la retenue. Et B écrit quatorze après la virgule ! |
| 05-question | Deux tubes : « 3,4 mL » et « 1,25 mL ». Choix A « 4,29 », B « 4,65 », C « 1,59 ». | Question ! Puis trois virgule quatre millilitres et un virgule vingt-cinq millilitre. Combien en tout ? A : quatre virgule vingt-neuf. B : quatre virgule soixante-cinq. C : un virgule cinquante-neuf. Mets pause, et choisis ! |
| 05b-reponse | « 3,4 = 3,40 » ; « 0 + 5 = 5 » ; « 4 + 2 = 6 » ; « 3 + 1 = 4 » ; « 4,65 mL » ; sous A : « 4 + 25 » ; sous C : « virgules mal alignées » ; le choix B s'éclaire. | Réponse B ! Trois virgule quatre, c'est trois virgule quarante. Zéro plus cinq, cinq. Quatre plus deux, six. Trois plus un, quatre. Quatre virgule soixante-cinq ! A ajoute quatre et vingt-cinq, mais ce sont des dixièmes et des centièmes. Et C aligne mal les virgules ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. virgule sous virgule » ; « 2. 10 dixièmes = 1 unité » ; « 3. un zéro si besoin : 2,5 = 2,50 ». | Je mets la virgule sous la virgule. Dix dixièmes font une unité. Et j'ajoute un zéro si besoin : deux virgule cinq égale deux virgule cinquante. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le patinage artistique »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une patinoire, des lumières ; Ti Margo, costume à paillettes, tourne sur ses patins ; deux panneaux de notes. | Salut ! Je fais du patinage artistique. Le jury me donne deux notes : une pour les sauts, et une pour la danse. |
| 01-question | « sauts : 7,5 » ; « danse : 8,7 » ; « 7,5 + 8,7 = ? ». Choix A « 16,2 », B « 15,12 », C « 15,2 ». | Question ! Sept virgule cinq pour les sauts, huit virgule sept pour la danse. Combien de points en tout ? A : seize virgule deux. B : quinze virgule douze. C : quinze virgule deux. Mets pause, et choisis ! |
| 01b-reponse | « 5 + 7 = 12 dixièmes » ; « 7 + 8 + 1 = 16 » ; « 16,2 » ; sous B : « 12 dixièmes écrits en entier » ; sous C : « retenue oubliée » ; le choix A s'éclaire. | Réponse A ! Cinq plus sept, douze dixièmes : deux, et je retiens une unité. Sept plus huit plus un, seize. Seize virgule deux points ! B écrit douze après la virgule, et C oublie la retenue ! |
| 02-commentaire | « 6,9 + 8,4 = ? ». | À toi : six virgule neuf plus huit virgule quatre ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 34 — `calcul_decimal_soustraction` — « Soustraire des nombres décimaux simples »

### Paysage (≈ 1 min 30) — « Les câbles du cascadeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un plateau de cinéma ; Youssef, genouillères et harnais, au-dessus d'un énorme matelas ; un câble enroulé, un mètre à ruban. | Salut ! Youssef est cascadeur : au cinéma, il tombe et il saute à la place des acteurs. Son secret ? Il mesure tout, au dixième de mètre. Surtout, ne fais jamais ça chez toi ! |
| 01-aligner | Un câble « 7,4 m » ; il coupe « 2,6 m » ; la soustraction posée, virgule sous virgule ; « 4 − 6 ? » en rouge. | Son câble mesure sept virgule quatre mètres. Il coupe deux virgule six mètres. Je pose la virgule sous la virgule. Quatre dixièmes moins six ? Impossible ! |
| 02-casser | Le 7 barré, « 6 » au-dessus ; « 1 unité = 10 dixièmes » ; « 14 − 6 = 8 » ; « 6 − 2 = 4 » ; « 4,8 m ». | Je casse une unité : elle donne dix dixièmes. Quatorze moins six, huit. Il reste six unités : six moins deux, quatre. Quatre virgule huit mètres. |
| 03-zero | « 6,5 − 2,25 » ; « 6,5 = 6,50 », le 0 en rouge ; « 10 − 5 = 5 » ; « 4 − 2 = 2 » ; « 6 − 2 = 4 » ; « 4,25 m ». | Et six virgule cinq moins deux virgule vingt-cinq ? Six virgule cinq, c'est six virgule cinquante. Je casse un dixième : dix moins cinq, cinq. Quatre moins deux, deux. Six moins deux, quatre. Quatre virgule vingt-cinq mètres. |
| 04-question | Un câble « 8,2 m » ; coupé : « 3,5 m » ; « 8,2 − 3,5 = ? ». Choix A « 5,3 », B « 4,7 », C « 5,7 ». | Question ! Dans un câble de huit virgule deux mètres, Youssef coupe trois virgule cinq mètres. Combien reste-t-il ? A : cinq virgule trois. B : quatre virgule sept. C : cinq virgule sept. Mets pause, et choisis ! |
| 04b-reponse | « 12 − 5 = 7 » ; « 7 − 3 = 4 » ; « 4,7 m » ; sous A : « dixièmes à l'envers » ; sous C : « unité cassée, pas enlevée » ; le choix B s'éclaire. | Réponse B ! Je casse une unité : douze moins cinq, sept. Il reste sept unités : sept moins trois, quatre. Quatre virgule sept mètres. A calcule les dixièmes à l'envers, et C oublie d'enlever l'unité cassée ! |
| 05-question | Un mur de 5 m ; un matelas « 1,4 m » ; la hauteur entre les deux : « 5 − 1,4 = ? ». Choix A « 4,4 », B « 4,6 », C « 3,6 ». | Question ! Il saute d'un mur de cinq mètres, sur un matelas épais de un virgule quatre mètre. De quelle hauteur tombe-t-il ? A : quatre virgule quatre. B : quatre virgule six. C : trois virgule six. Mets pause, et choisis ! |
| 05b-reponse | « 5 = 5,0 », le 0 en rouge ; « 10 − 4 = 6 » ; « 4 − 1 = 3 » ; « 3,6 m » ; sous A : « 4 recopié » ; sous B : « unité cassée, pas enlevée » ; le choix C s'éclaire. | Réponse C ! Cinq, c'est cinq virgule zéro. Je casse une unité : dix moins quatre, six. Quatre moins un, trois. Trois virgule six mètres. A recopie le quatre, et B oublie d'enlever l'unité cassée ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. virgule sous virgule » ; « 2. 5 = 5,0 » ; « 3. trop petit ? je casse une unité : 10 dixièmes » ; « 4. je vérifie : 3,6 + 1,4 = 5 ». | Je mets la virgule sous la virgule. Cinq, c'est cinq virgule zéro. Si c'est trop petit, je casse une unité : dix dixièmes. Et je vérifie : trois virgule six plus un virgule quatre, cinq ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les grands serpents »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt chaude et humide ; Ti Margo, chapeau d'explorateur, tient un mètre à ruban devant deux serpents calmes ; « python : 6,2 m », « boa : 2,8 m ». | Salut ! Ce python mesure six virgule deux mètres. Et ce boa, deux virgule huit mètres. Impressionnant ! |
| 01-question | Les deux serpents étendus, alignés à gauche ; « 6,2 − 2,8 = ? ». Choix A « 3,4 », B « 4,6 », C « 4,4 ». | Question ! Combien de mètres le python mesure-t-il de plus que le boa ? A : trois virgule quatre. B : quatre virgule six. C : quatre virgule quatre. Mets pause, et choisis ! |
| 01b-reponse | « 12 − 8 = 4 » ; « 5 − 2 = 3 » ; « 3,4 m » ; sous B : « dixièmes à l'envers » ; sous C : « unité cassée, pas enlevée » ; le choix A s'éclaire. | Réponse A ! Je casse une unité : douze moins huit, quatre. Cinq moins deux, trois. Trois virgule quatre mètres ! B calcule les dixièmes à l'envers, et C oublie d'enlever l'unité cassée ! |
| 02-commentaire | Un anaconda « 5,1 m » ; « 5,1 − 2,8 = ? ». | À toi : un anaconda mesure cinq virgule un mètres. Combien de mètres de plus que le boa ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 35 — `calcul_priorite` — « Utiliser des priorités opératoires simples »

### Paysage (≈ 1 min 30) — « Les projecteurs de la régisseuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une scène de théâtre ; Ophélie, habillée en noir, casque-micro sur les oreilles, devant une table pleine de boutons ; des projecteurs au plafond. | Salut ! Ophélie est régisseuse de théâtre : cachée dans le noir, elle allume les projecteurs, lance les sons et fait bouger les décors. |
| 01-fois-dabord | 6 projecteurs seuls, puis 4 barres de 5 ; « 6 + 4 × 5 » ; « 4 × 5 = 20 » entouré ; « 6 + 20 = 26 ». | Au plafond : six projecteurs, plus quatre barres de cinq. Six plus quatre fois cinq. La multiplication d'abord : quatre fois cinq, vingt. Six plus vingt, vingt-six projecteurs. |
| 02-pourquoi | « 6 + 4 = 10 » ; « 10 × 5 = 50 » barré, à côté du dessin des 26 projecteurs. | Et si je commence par six plus quatre ? Dix, fois cinq, cinquante. Regarde le plafond : il n'y a pas cinquante projecteurs ! |
| 03-parentheses | 3 scènes, chacune 5 lampes blanches et 2 bleues ; « 3 × (5 + 2) » ; « 5 + 2 = 7 » entouré ; « 3 × 7 = 21 ». | Trois scènes. Pour chacune, cinq lampes blanches et deux lampes bleues. Je mets des parenthèses : cinq plus deux. Les parenthèses passent en premier : sept. Trois fois sept, vingt et une lampes. |
| 04-question | 7 lampes seules et 5 barres de 4 ; « 7 + 5 × 4 = ? ». Choix A « 27 », B « 48 », C « 16 ». | Question ! Sept lampes, plus cinq barres de quatre lampes : sept plus cinq fois quatre. Combien de lampes ? A : vingt-sept. B : quarante-huit. C : seize. Mets pause, et choisis ! |
| 04b-reponse | « 5 × 4 = 20 » entouré ; « 7 + 20 = 27 » ; sous B : « 7 + 5 d'abord » ; sous C : « tout ajouté » ; le choix A s'éclaire. | Réponse A ! La multiplication d'abord : cinq fois quatre, vingt. Sept plus vingt, vingt-sept lampes. B commence par sept plus cinq, et C ajoute tout ! |
| 05-question | 3 coffres ouverts, dans chacun 8 câbles noirs et 2 rouges. Choix A « 3 × 8 + 2 », B « 3 × (8 + 2) », C « 8 + 2 × 3 ». | Question ! Trois coffres. Dans chacun, huit câbles noirs et deux câbles rouges. Quel calcul donne le nombre de câbles ? A : trois fois huit, plus deux. B : trois fois, entre parenthèses, huit plus deux. C : huit, plus deux fois trois. Mets pause, et choisis ! |
| 05b-reponse | « 8 + 2 = 10 » entouré ; « 3 × 10 = 30 » ; sous A : « 26 : rouges d'un seul coffre » ; sous C : « 14 : noirs d'un seul coffre » ; le choix B s'éclaire. | Réponse B ! Un coffre, c'est huit plus deux : dix câbles. Trois fois dix, trente câbles. Avec A, vingt-six : il ne compte les rouges que d'un seul coffre. Avec C, quatorze : il ne compte les noirs que d'un seul coffre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. les parenthèses » ; « 2. les multiplications » ; « 3. les additions et les soustractions » ; « 6 + 4 × 5 = 26 ». | D'abord, les parenthèses. Ensuite, les multiplications. Et à la fin, les additions et les soustractions. Six plus quatre fois cinq, vingt-six ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les ricochets »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un lac tranquille ; Ti Margo lance un caillou plat qui rebondit sur l'eau ; « 3 rebonds ». | Salut ! Je fais des ricochets sur le lac. Premier caillou : trois rebonds ! |
| 01-question | 1 caillou « 3 rebonds » et 4 cailloux « 5 rebonds » ; « 3 + 4 × 5 = ? ». Choix A « 35 », B « 12 », C « 23 ». | Question ! Puis quatre cailloux, qui font cinq rebonds chacun. Trois plus quatre fois cinq : combien de rebonds ? A : trente-cinq. B : douze. C : vingt-trois. Mets pause, et choisis ! |
| 01b-reponse | « 4 × 5 = 20 » entouré ; « 3 + 20 = 23 » ; sous A : « 3 + 4 d'abord » ; sous B : « tout ajouté » ; le choix C s'éclaire. | Réponse C ! La multiplication d'abord : quatre fois cinq, vingt. Trois plus vingt, vingt-trois rebonds ! A commence par trois plus quatre, et B ajoute tout ! |
| 02-commentaire | « 2 + 6 × 3 = ? ». | À toi : deux plus six fois trois ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 36 — `calcul_estimer` — « Estimer le résultat d'une opération »

### Paysage (≈ 1 min 30) — « Les couches de la puéricultrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une maternité, des petits lits transparents ; Marjorie, blouse à motifs, berce un bébé ; une étagère pleine de paquets de couches. | Salut ! Marjorie est puéricultrice : à la maternité, elle s'occupe des bébés. Elle les pèse, les lave et les change. Et elle commande beaucoup de couches ! |
| 01-arrondir | « 512 + 287 » ; « 512 ≈ 500 » ; « 287 ≈ 300 » ; « 500 + 300 = 800 » ; « environ 800 ». | Cinq cent douze couches en mai, deux cent quatre-vingt-sept en juin. Combien, à peu près ? Je prends les centaines les plus proches : cinq cents, et trois cents. Environ huit cents couches. |
| 02-multiplier | « 3 cartons de 198 » ; « 198 ≈ 200 » ; « 3 × 200 = 600 » ; « environ 600 ». | Trois cartons de cent quatre-vingt-dix-huit couches ? C'est presque deux cents. Trois fois deux cents : environ six cents. |
| 03-controler | Une calculatrice : « 5 940 » barré ; « environ 600 » ; puis « 594 ✔ ». | Sur sa calculatrice, elle lit cinq mille neuf cent quarante. Impossible : j'attends environ six cents ! Elle a tapé un zéro de trop. Elle recommence : cinq cent quatre-vingt-quatorze. Là, c'est possible ! |
| 04-question | « 5 cartons de 196 couches » ; « environ ? ». Choix A « 200 », B « 100 », C « 1 000 ». | Question ! Marjorie commande cinq cartons de cent quatre-vingt-seize couches. Combien de couches, à peu près ? A : deux cents. B : cent. C : mille. Mets pause, et choisis ! |
| 04b-reponse | « 196 ≈ 200 » ; « 5 × 200 = 1 000 » ; sous A : « un seul carton » ; sous B : « un zéro oublié » ; le choix C s'éclaire. | Réponse C ! Cent quatre-vingt-seize, c'est presque deux cents. Cinq fois deux cents, mille : environ mille couches. A ne compte qu'un seul carton, et B oublie un zéro ! |
| 05-question | « 612 couches » ; « 289 utilisées » ; « il en reste environ ? ». Choix A « 300 », B « 900 », C « 30 ». | Question ! Elle avait six cent douze couches. Elle en a utilisé deux cent quatre-vingt-neuf. Combien en reste-t-il, à peu près ? A : trois cents. B : neuf cents. C : trente. Mets pause, et choisis ! |
| 05b-reponse | « 612 ≈ 600 » ; « 289 ≈ 300 » ; « 600 − 300 = 300 » ; sous B : « 600 + 300 » ; sous C : « un zéro oublié » ; le choix A s'éclaire. | Réponse A ! Six cents moins trois cents : il reste environ trois cents couches. B ajoute : neuf cents, c'est plus qu'au départ ! Et C oublie un zéro ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je prends des nombres ronds » ; « 2. je calcule de tête » ; « 3. je contrôle la calculatrice ». | Je remplace chaque nombre par un nombre rond tout proche. Je calcule de tête. Et je m'en sers pour contrôler ma calculatrice ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les papillons monarques »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un ciel doux ; des papillons orange et noirs volent au-dessus d'un champ ; Ti Margo les suit des yeux ; « 78 km par jour ». | Salut ! Les papillons monarques font un voyage immense. Celui-ci vole soixante-dix-huit kilomètres par jour ! |
| 01-question | « 5 jours de 78 km » ; « environ ? ». Choix A « 80 », B « 400 », C « 40 ». | Question ! Combien de kilomètres en cinq jours, à peu près ? A : quatre-vingts. B : quatre cents. C : quarante. Mets pause, et choisis ! |
| 01b-reponse | « 78 ≈ 80 » ; « 5 × 80 = 400 » ; sous A : « un seul jour » ; sous C : « un zéro oublié » ; le choix B s'éclaire. | Réponse B ! Soixante-dix-huit, c'est presque quatre-vingts. Cinq fois quatre-vingts, quatre cents kilomètres environ ! A ne compte qu'un seul jour, et C oublie un zéro ! |
| 02-commentaire | « 6 jours de 82 km : environ ? ». | À toi : et six jours de quatre-vingt-deux kilomètres, à peu près ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 37 — `calcul_procedures` — « Choisir une procédure de calcul mental (+ 9, × 5, décomposer) »

### Paysage (≈ 1 min 30) — « Les exercices du kinésithérapeute »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle avec un tapis, un gros ballon et des élastiques ; Quentin, polo blanc, aide un garçon à plier le genou. | Salut ! Quentin est kinésithérapeute : après une blessure, il aide les gens à bouger de nouveau. Pour chaque exercice, il compte les mouvements. Et il connaît des raccourcis ! |
| 01-presque-rond | « 36 + 19 » ; « 36 + 20 = 56 » ; « 56 − 1 = 55 ». | Trente-six flexions, puis dix-neuf. Dix-neuf, c'est presque vingt. Trente-six plus vingt, cinquante-six. Un de trop, je l'enlève : cinquante-cinq. |
| 02-fois-5 | « 18 × 5 » ; « 18 × 10 = 180 » ; flèche « la moitié » ; « 90 ». | Cinq séries de dix-huit ? Cinq, c'est la moitié de dix. Dix-huit fois dix, cent quatre-vingts. La moitié : quatre-vingt-dix. |
| 03-decomposer | Un rectangle coupé en deux ; « 14 × 6 » ; « 10 × 6 = 60 » ; « 4 × 6 = 24 » ; « 60 + 24 = 84 ». | Six séries de quatorze ? Je coupe quatorze : dix plus quatre. Dix fois six, soixante. Quatre fois six, vingt-quatre. Quatre-vingt-quatre ! |
| 04-question | « 47 + 18 = ? ». Choix A « 67 », B « 65 », C « 69 ». | Question ! Quarante-sept pas sur le tapis, puis dix-huit. Combien de pas en tout ? A : soixante-sept. B : soixante-cinq. C : soixante-neuf. Mets pause, et choisis ! |
| 04b-reponse | « 47 + 20 = 67 » ; « 67 − 2 = 65 » ; sous A : « 2 de trop » ; sous C : « + 2 au lieu de − 2 » ; le choix B s'éclaire. | Réponse B ! Dix-huit, c'est vingt moins deux. Quarante-sept plus vingt, soixante-sept. Deux de trop : soixante-cinq pas. A oublie de les enlever, et C les ajoute encore ! |
| 05-question | « 13 × 7 = ? ». Choix A « 91 », B « 70 », C « 73 ». | Question ! Sept séries de treize étirements. Combien d'étirements ? A : quatre-vingt-onze. B : soixante-dix. C : soixante-treize. Mets pause, et choisis ! |
| 05b-reponse | « 13 = 10 + 3 » ; « 10 × 7 = 70 » ; « 3 × 7 = 21 » ; « 70 + 21 = 91 » ; sous B : « seulement 10 × 7 » ; sous C : « 70 + 3 » ; le choix A s'éclaire. | Réponse A ! Dix fois sept, soixante-dix. Trois fois sept, vingt et un. Quatre-vingt-onze étirements. B oublie le trois. Et C ajoute trois, au lieu de trois fois sept ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. + 19 : + 20, puis − 1 » ; « 2. × 5 : × 10, puis la moitié » ; « 3. 14 × 6 : je coupe 14 ». | Je regarde d'abord les nombres, puis je choisis. Plus dix-neuf : plus vingt, moins un. Fois cinq : fois dix, puis la moitié. Et un grand nombre, je le coupe ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les jongles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de foot ; Ti Margo en maillot, un ballon qui rebondit sur son pied ; « 24 jongles ». | Salut ! Je fais des jongles : le ballon ne doit pas toucher le sol. Vingt-quatre d'affilée ! |
| 01-question | « 5 séries de 24 » ; « 24 × 5 = ? ». Choix A « 240 », B « 100 », C « 120 ». | Question ! Je fais cinq séries de vingt-quatre jongles. Combien de jongles ? A : deux cent quarante. B : cent. C : cent vingt. Mets pause, et choisis ! |
| 01b-reponse | « 24 × 10 = 240 » ; « la moitié de 240 = 120 » ; sous A : « fois 10 » ; sous B : « 20 × 5 » ; le choix C s'éclaire. | Réponse C ! Vingt-quatre fois dix, deux cent quarante. La moitié : cent vingt jongles ! A oublie de prendre la moitié. Et B calcule seulement vingt fois cinq ! |
| 02-commentaire | « 32 × 5 = ? ». | À toi : trente-deux fois cinq ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 38 — `calcul_defi` — « Résoudre un défi de calcul »

### Paysage (≈ 1 min 30) — « Les repas de l'astronaute »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | L'intérieur d'une station spatiale ; Yuna, combinaison bleue, flotte la tête en bas ; un sachet de nourriture flotte devant elle ; la Terre par le hublot. | Salut ! Yuna est astronaute : elle vit dans une station, loin au-dessus de la Terre. Elle fait des expériences, répare la station, et mange des repas en sachet… qui flottent ! |
| 01-etapes | 5 sacs « 12 repas » et 8 repas qui flottent ; « 5 × 12 = 60 » ; « 60 + 8 = 68 ». | Cinq sacs de douze repas, plus huit repas. Un défi, c'est plusieurs étapes. Étape un : cinq fois douze, soixante. Étape deux : soixante plus huit, soixante-huit repas. |
| 02-code | Une porte avec un clavier ; « ? → × 3 → + 5 → 26 ». | Pour ouvrir cette porte, il faut un code secret. On le multiplie par trois, on ajoute cinq, et on trouve vingt-six. Quel est le code ? |
| 03-envers | Les flèches repartent dans l'autre sens ; « 26 − 5 = 21 » ; « 21 ÷ 3 = 7 » ; la porte s'ouvre ; « 7 × 3 + 5 = 26 ✔ ». | Je pars de la fin, et je fais tout à l'envers. J'enlève cinq : vingt et un. Je divise par trois : sept. Je vérifie : sept fois trois, vingt et un, plus cinq, vingt-six. C'est ouvert ! |
| 04-question | 4 caisses « 15 repas » ; « 18 mangés ». Choix A « 78 », B « 42 », C « 60 ». | Question ! Quatre caisses de quinze repas. L'équipage en mange dix-huit. Combien de repas reste-t-il ? A : soixante-dix-huit. B : quarante-deux. C : soixante. Mets pause, et choisis ! |
| 04b-reponse | « 4 × 15 = 60 » ; « 60 − 18 = 42 » ; sous A : « 60 + 18 » ; sous C : « la 1re étape seulement » ; le choix B s'éclaire. | Réponse B ! Étape un : quatre fois quinze, soixante. Étape deux : soixante moins dix-huit, quarante-deux repas. A ajoute les repas mangés. Et C s'arrête à la première étape ! |
| 05-question | Une autre porte ; « ? → × 4 → + 6 → 42 ». Choix A « 9 », B « 36 », C « 12 ». | Question ! Un autre code : on le multiplie par quatre, on ajoute six, et on trouve quarante-deux. Quel est le code ? A : neuf. B : trente-six. C : douze. Mets pause, et choisis ! |
| 05b-reponse | « 42 − 6 = 36 » ; « 36 ÷ 4 = 9 » ; « 9 × 4 + 6 = 42 ✔ » ; sous B : « pas encore divisé » ; sous C : « 42 + 6 = 48 », « 48 ÷ 4 = 12 » ; le choix A s'éclaire. | Réponse A ! À l'envers : quarante-deux moins six, trente-six. Trente-six divisé par quatre, neuf. B oublie de diviser. Et C ajoute six au lieu de l'enlever ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. j'avance étape par étape » ; « 2. un nombre secret : je pars de la fin, à l'envers » ; « 3. je vérifie ». | J'avance étape par étape. Pour trouver un nombre secret, je pars de la fin, et je fais tout à l'envers. Puis je vérifie ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le paddle »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une mer calme ; Ti Margo, gilet de sauvetage, debout sur une grande planche, une pagaie à la main ; au loin, une bouée ; « 125 m ». | Salut ! Je fais du paddle : debout sur ma planche, je pagaie ! De la plage à la bouée, il y a cent vingt-cinq mètres. |
| 01-question | La plage, la bouée, « 125 m » entre les deux ; « 3 allers-retours = ? ». Choix A « 375 », B « 250 », C « 750 ». | Question ! Je fais trois allers-retours. Combien de mètres en tout ? A : trois cent soixante-quinze. B : deux cent cinquante. C : sept cent cinquante. Mets pause, et choisis ! |
| 01b-reponse | « 2 × 125 = 250 » ; « 3 × 250 = 750 » ; sous A : « 3 × 125 » ; sous B : « un seul aller-retour » ; le choix C s'éclaire. | Réponse C ! Un aller-retour : deux fois cent vingt-cinq, deux cent cinquante. Trois fois deux cent cinquante, sept cent cinquante mètres ! A oublie les retours, et B ne compte qu'un seul aller-retour ! |
| 02-commentaire | « 150 m » ; « 2 allers-retours : ? m ». | À toi : une bouée à cent cinquante mètres, et deux allers-retours. Combien de mètres ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---
