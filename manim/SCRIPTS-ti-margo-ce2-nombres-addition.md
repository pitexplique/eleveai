# Ti Margo : fin du CE2, lot 1, nombres jusqu'à 10 000 et addition-soustraction (13 micros), paysage + short, 09/12/2026

Décision de Frédéric (09/12) : « continue les vidéos du primaire ». Le CP est fini, le CE1 finit avec son lot 7.
CE2 : 86 micros sans vidéo (`node scripts/inventaire-videos-cm-college.cjs ce2`, 09/12), rangées en 6 lots (voir `REPRISE-ti-margo-ce2-fin.md`).
Ce lot 1 couvre les 7 micros `ce2_entier_*` (notion `nombre_entier`) et les 6 micros de la notion `addition_soustraction`.
Modèles suivis : la fin du CE1, lots 1 à 7 (`SCRIPTS-ti-margo-ce1-nombres.md`, `SCRIPTS-ti-margo-ce1-solides-donnees-algo.md`), validés ;
le périmètre et les pièges des banques du coach (`lib/tutor-v4/questionBank/ce2/maths/nombres-entiers.bank.ts`, `addition-soustraction.bank.ts`).

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL, et la question
  vient de son travail : graveuse, chaudronnier, cordière, guide de montagne, chauffeuse routière, baliseuse de sentiers, maréchal-ferrant,
  paveur, ostréicultrice, souffleur de verre, paludière, plâtrier, planteuse de vanille. 7 femmes, 6 hommes. Aucun métier déjà pris au CE1.
  Aucun lieu nommé. Les shorts partent du sport (foot, course, vélo, basket, tournoi) ou de la nature (fourmilière, cascade, cigognes).
  Seule touche réunionnaise : la vanille (13), 1 contexte sur 39, sous les 4 %.
- Périmètre du CE2 (BO n° 41 du 31/10/2024, repris du coach) : lire, écrire, décomposer, comparer, ranger, encadrer, placer sur une droite
  graduée les nombres jusqu'à 10 000 ; poser une addition et une soustraction avec retenues ; les mots terme, somme, différence ;
  compléter une égalité additive ; contrôler un résultat par estimation ; un défi en deux étapes ou à chiffre caché. Pas d'arrondi au sens du
  cycle 3 : on dit « environ », « presque ».
- Les objets sont calmes, GRANDS et lisibles, un dessin à chaque question : caisses de 1 000, boîtes de 100, sachets de 10, unités seules ;
  bobines ; tableau M C D U (milliers, centaines, dizaines, unités) ; droite graduée qui n'écrit jamais la valeur cherchée ; opération posée
  en colonnes, la retenue en petit, en couleur.
- Les pièges suivent les indices du coach : une place vide prend un zéro (4 007, pas 407 ni 4 070) ; on lit les milliers, puis le reste ;
  le chiffre des centaines n'est pas le nombre de centaines ; un nombre de 4 chiffres bat un nombre de 3 chiffres ; on compare depuis la gauche ;
  trouver le pas, puis compter les traits ; le plus gros chiffre à la place la plus forte ; les unités sous les unités ; ne jamais retourner
  une colonne, casser une dizaine ; la somme et la différence sont des RÉSULTATS ; chemin inverse pour un nombre caché ; estimer pour repérer
  une erreur.
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 39 questions, 13 A, 13 B, 13 C ;
  dans un épisode (paysage et short), jamais deux fois la même lettre ; les choix chiffrés ne sont jamais rangés dans l'ordre ;
  jamais deux choix de même texte.
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit.
  Les nombres de 4 chiffres s'écrivent avec l'espace des milliers (« 3 425 »).
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons du CE1 à vérifier dès la 1re relecture : le titre « Ce que tu as appris » ne mord pas sur l'ardoise ; le poing de Ti Margo ne touche
  pas le bord en fin de paysage.

État : écrit le 09/12/2026, à SOUMETTRE à Frédéric. ⛔ Aucun JSON, WAV ni rendu avant son « go ».

Séries prévues : `margo-na-ce2` (shorts) et `margo-na-ce2-paysage` (libres : 0 occurrence dans le manifeste, videos-r2 et `prototypes/ti-margo/films/`).
YouTube : une paire par jour, du 24/05/2028 au 05/06/2028 (réservé dans `dates-youtube-reservees.md` le 09/12 ; la plage précédente, 6e lot 6, finit au 23/05/2028).
Dossiers R2 prévus : `ce2/maths/ti-margo/<num>-ce2-<ep>/` (13 noms vérifiés libres le 09/12 dans le manifeste, videos-r2 et `manim/sorties/` ;
`10-ce2-defi` est pris par les problèmes, d'où `07-ce2-nombre-defi` et `13-ce2-calcul-defi`).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 01 | `ce2_entier_lire_ecrire` | lire-ecrire | Les plaques de la graveuse | Les spectateurs du match | C, A · B | 24/05/2028 |
| 02 | `ce2_entier_milliers` | milliers | Les rivets du chaudronnier | La fourmilière | A, C · B | 25/05/2028 |
| 03 | `ce2_entier_decomposer` | decomposer | Les cordes de la cordière | Le chemin de la cascade | C, A · B | 26/05/2028 |
| 04 | `ce2_entier_comparer` | comparer | Les refuges du guide de montagne | Les deux stades | B, C · A | 27/05/2028 |
| 05 | `ce2_entier_encadrer` | encadrer | Le camion de la chauffeuse routière | Ma course | A, B · C | 28/05/2028 |
| 06 | `ce2_entier_droite` | droite | Les balises de la baliseuse | Le 5 000 mètres | A, C · B | 29/05/2028 |
| 07 | `ce2_entier_defi` | nombre-defi | Les fers du maréchal-ferrant | Le dossard mystère | C, B · A | 30/05/2028 |
| 08 | `ce2_addition_posee` | addition | Les pavés du paveur | Les cigognes | B, C · A | 31/05/2028 |
| 09 | `ce2_soustraction_posee` | soustraction | Les huîtres de l'ostréicultrice | Le tour du lac à vélo | C, A · B | 01/06/2028 |
| 10 | `ce2_add_sous_vocabulaire` | somme-difference | Les verres du souffleur de verre | Le match de basket | B, A · C | 02/06/2028 |
| 11 | `ce2_add_sous_complement` | complement | Le sel de la paludière | La course cycliste | B, C · A | 03/06/2028 |
| 12 | `ce2_add_sous_estimer` | estimer | Les sacs du plâtrier | Les supporters | C, B · A | 04/06/2028 |
| 13 | `ce2_add_sous_defi` | calcul-defi | La vanille de la planteuse | Le tableau du tournoi | B, A · C | 05/06/2028 |

---

# CE2 : les nombres jusqu'à 10 000

## 01 — `ce2_entier_lire_ecrire` — « Lire et écrire les nombres jusqu'à 10 000 »

### Paysage (≈ 1 min 30) — « Les plaques de la graveuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier calme ; Inès, lunettes de protection, grave des chiffres sur une plaque en métal avec une petite machine ; des plaques numérotées au mur. | Salut ! Inès est graveuse : elle grave des numéros sur des plaques en métal. Aujourd'hui, une cliente lui dicte un grand nombre. |
| 01-places | Un tableau à quatre cases : « milliers », « centaines », « dizaines », « unités » ; « 4 527 » s'y range chiffre par chiffre : 4, 5, 2, 7. | Un nombre jusqu'à dix mille a quatre places : les milliers, les centaines, les dizaines, les unités. Quatre mille cinq cent vingt-sept : quatre, cinq, deux, sept. |
| 02-zero | La bulle de la cliente : « quatre mille sept » ; le tableau : 4 aux milliers, puis deux cases vides qui se remplissent d'un 0, puis 7 ; « 4 007 ». | Quatre mille sept : il n'y a ni centaine, ni dizaine. Une place vide prend un zéro. Quatre, zéro, zéro, sept. |
| 03-lire | « 3 250 » ; un trait sépare « 3 » de « 250 » ; dessous : « trois mille » puis « deux cent cinquante ». | Pour lire, je sépare les milliers du reste. Trois, puis deux cent cinquante : trois mille deux cent cinquante. |
| 04-question | La cliente : « six mille quarante ». Trois plaques. Choix A 6 400, B 640, C 6 040. | Question ! La cliente veut le numéro six mille quarante. Quelle plaque Inès doit-elle graver ? A : six, quatre, zéro, zéro. B : six, quatre, zéro. C : six, zéro, quatre, zéro. Mets pause, et choisis ! |
| 04b-reponse | Le tableau : 6, 0, 4, 0 ; « 6 040 » se grave ; le choix C s'éclaire. | Réponse C ! Six milliers, zéro centaine, quatre dizaines, zéro unité : six, zéro, quatre, zéro. Six mille quarante. |
| 05-question | Une vieille plaque rayée : « 2 090 ». Choix A « deux mille quatre-vingt-dix », B « deux mille neuf cents », C « deux cent quatre-vingt-dix ». | Question ! Sur une vieille plaque, c'est écrit deux, zéro, neuf, zéro. Comment le lire ? A : deux mille quatre-vingt-dix. B : deux mille neuf cents. C : deux cent quatre-vingt-dix. Mets pause, et choisis ! |
| 05b-reponse | Un trait sépare « 2 » de « 090 » : « deux mille » puis « quatre-vingt-dix » ; le choix A s'éclaire. | Réponse A ! Deux mille, puis zéro, neuf, zéro : quatre-vingt-dix. Deux mille quatre-vingt-dix. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 4 places : milliers, centaines, dizaines, unités » ; « une place vide : un zéro » ; « je lis les milliers, puis le reste ». | Un grand nombre a quatre places : milliers, centaines, dizaines, unités. Une place vide prend un zéro. Et pour lire, je dis les milliers, puis le reste. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les spectateurs du match »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade de foot ; Ti Margo en tribune, une écharpe au cou ; le haut-parleur grésille. | Salut ! Je suis au stade de foot. Le haut-parleur annonce le nombre de spectateurs ! |
| 01-question | La bulle du haut-parleur : « trois mille cinquante ». Choix A 350, B 3 050, C 3 005. | Question ! Trois mille cinquante spectateurs : comment l'écrire en chiffres ? A : trois, cinq, zéro. B : trois, zéro, cinq, zéro. C : trois, zéro, zéro, cinq. Mets pause, et choisis ! |
| 01b-reponse | Le tableau M C D U : 3, 0, 5, 0 ; « 3 050 » s'affiche sur le grand écran du stade ; le choix B s'éclaire. | Réponse B ! Trois milliers, zéro centaine, cinq dizaines, zéro unité : trois mille cinquante. |
| 02-commentaire | Une feuille et un crayon ; « sept mille huit = ? ». | À toi : écris en chiffres sept mille huit. Écris-le sur une feuille, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 02 — `ce2_entier_milliers` — « Milliers, centaines, dizaines, unités »

### Paysage (≈ 1 min 30) — « Les rivets du chaudronnier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier ; Marc, gants épais, assemble une grande cuve en cuivre avec des rivets ; des caisses de rivets sur l'étagère. | Salut ! Marc est chaudronnier : il assemble de grandes cuves en métal avec des rivets. Il en utilise des milliers ! |
| 01-paquets | Quatre objets en grand, bien espacés : une caisse « 1 000 », une boîte « 100 », un sachet « 10 », un rivet seul « 1 ». | Une caisse, c'est mille rivets. Une boîte, cent. Un sachet, dix. Et un rivet seul, c'est une unité. |
| 02-stock | 3 caisses, 4 boîtes, 2 sachets, 5 rivets ; le tableau M C D U se remplit : 3, 4, 2, 5 ; « 3 425 ». | Marc a trois caisses, quatre boîtes, deux sachets et cinq rivets : trois mille quatre cent vingt-cinq rivets. |
| 03-piege | « chiffre des centaines : 4 » ; puis les 3 caisses s'ouvrent : chacune donne 10 boîtes ; « 30 + 4 = 34 » ; « nombre de centaines : 34 ». | Le chiffre des centaines, c'est quatre. Mais si j'ouvre les caisses, chacune donne dix boîtes de cent. Trente boîtes, plus quatre : trente-quatre centaines en tout. |
| 04-question | Un bon de commande : « 5 817 rivets ». Choix A 8, B 58, C 5. | Question ! Une commande de cinq mille huit cent dix-sept rivets. Quel est le chiffre des centaines ? A : huit. B : cinquante-huit. C : cinq. Mets pause, et choisis ! |
| 04b-reponse | Le tableau M C D U : 5, 8, 1, 7 ; on compte depuis la droite, unités, dizaines, centaines : le 8 s'éclaire ; le choix A s'éclaire. | Réponse A ! Je compte les places depuis la droite : unités, dizaines, centaines. Le chiffre des centaines, c'est huit. |
| 05-question | Les 5 caisses et les 8 boîtes de la commande. Choix A 581, B 8, C 58. | Question ! Pour cinq mille huit cent dix-sept rivets, combien de boîtes de cent en tout, si Marc ouvre les caisses ? A : cinq cent quatre-vingt-un. B : huit. C : cinquante-huit. Mets pause, et choisis ! |
| 05b-reponse | Les 5 caisses s'ouvrent : 50 boîtes ; « 50 + 8 = 58 » ; le choix C s'éclaire. | Réponse C ! Cinq caisses, c'est cinquante boîtes. Plus huit boîtes : cinquante-huit boîtes de cent. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1 millier = 10 centaines » ; « le chiffre des centaines : une seule place » ; « le nombre de centaines : aussi celles des milliers ». | Un millier, c'est dix centaines. Le chiffre des centaines, c'est une seule place. Le nombre de centaines compte aussi celles cachées dans les milliers. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La fourmilière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sous-bois ; Ti Margo, loupe à la main, devant une grande fourmilière ; un panneau du garde : « 4 625 fourmis ». | Salut ! Dans la forêt, j'observe une fourmilière. Le garde a compté quatre mille six cent vingt-cinq fourmis ! |
| 01-question | « 4 625 » en grand. Choix A 46, B 4, C 6. | Question ! Quatre mille six cent vingt-cinq : quel est le chiffre des milliers ? A : quarante-six. B : quatre. C : six. Mets pause, et choisis ! |
| 01b-reponse | Le tableau M C D U : 4, 6, 2, 5 ; on compte depuis la droite : unités, dizaines, centaines, milliers ; le 4 s'éclaire ; le choix B s'éclaire. | Réponse B ! Unités, dizaines, centaines, milliers : le chiffre des milliers, c'est quatre. |
| 02-commentaire | « 4 625 : combien de centaines en tout ? » ; « ? ». | À toi : dans quatre mille six cent vingt-cinq, combien de centaines en tout ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 03 — `ce2_entier_decomposer` — « Décomposer un nombre jusqu'à 10 000 »

### Paysage (≈ 1 min 30) — « Les cordes de la cordière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une longue allée ; Léa tresse une grosse corde ; des bobines de corde rangées le long du mur. | Salut ! Léa est cordière : elle fabrique des cordes pour les bateaux et les ponts de singe. Elle les enroule sur des bobines. |
| 01-bobines | Quatre bobines en grand, bien espacées : « 1 000 m », « 100 m », « 10 m », et un bout « 1 m ». | Une grande bobine, c'est mille mètres de corde. Une moyenne, cent mètres. Une petite, dix mètres. Et un bout, un mètre. |
| 02-decomposer | 2 grandes, 3 moyennes, 4 petites, 6 bouts ; « 2 000 + 300 + 40 + 6 = 2 346 ». | Deux grandes, trois moyennes, quatre petites, et six bouts : deux mille, plus trois cents, plus quarante, plus six. Deux mille trois cent quarante-six mètres. |
| 03-zero | 5 grandes, aucune moyenne, 3 petites, 8 bouts ; « 5 000 + 30 + 8 = 5 038 » ; le 0 des centaines s'éclaire. | Pas de bobine de cent ? Je garde sa place avec un zéro : cinq mille, plus trente, plus huit. Cinq mille trente-huit. |
| 04-question | Une commande : « 6 000 + 400 + 9 ». Choix A 6 490, B 649, C 6 409. | Question ! Un bateau commande six mille, plus quatre cents, plus neuf mètres de corde. Combien de mètres ? A : six mille quatre cent quatre-vingt-dix. B : six cent quarante-neuf. C : six mille quatre cent neuf. Mets pause, et choisis ! |
| 04b-reponse | Le tableau M C D U : 6, 4, 0, 9 ; le 0 des dizaines s'éclaire ; le choix C s'éclaire. | Réponse C ! Six milliers, quatre centaines, zéro dizaine, neuf unités : six mille quatre cent neuf. |
| 05-question | Une étiquette : « 7 093 m ». Choix A « 7 000 + 90 + 3 », B « 7 000 + 900 + 3 », C « 700 + 90 + 3 ». | Question ! Sur une bobine géante, c'est écrit sept mille quatre-vingt-treize mètres. Quelle décomposition est juste ? A : sept mille, plus quatre-vingt-dix, plus trois. B : sept mille, plus neuf cents, plus trois. C : sept cents, plus quatre-vingt-dix, plus trois. Mets pause, et choisis ! |
| 05b-reponse | Le tableau M C D U : 7, 0, 9, 3 ; « 7 000 + 90 + 3 » ; le choix A s'éclaire. | Réponse A ! Sept milliers, zéro centaine, neuf dizaines, trois unités : sept mille, plus quatre-vingt-dix, plus trois. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 2 346 = 2 000 + 300 + 40 + 6 » ; « une place vide : un zéro ». | Décomposer, c'est écrire ce que vaut chaque chiffre : deux mille, plus trois cents, plus quarante, plus six. Et une place vide garde son zéro. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le chemin de la cascade »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sentier en montagne ; Ti Margo, sac au dos, devant un panneau en bois : « Cascade : 2 075 m ». | Salut ! Je pars en randonnée. Le panneau dit : cascade à deux mille soixante-quinze mètres. |
| 01-question | « 2 075 » en grand. Choix A « 2 000 + 700 + 5 », B « 2 000 + 70 + 5 », C « 200 + 70 + 5 ». | Question ! Deux mille soixante-quinze : quelle décomposition est juste ? A : deux mille, plus sept cents, plus cinq. B : deux mille, plus soixante-dix, plus cinq. C : deux cents, plus soixante-dix, plus cinq. Mets pause, et choisis ! |
| 01b-reponse | Le tableau M C D U : 2, 0, 7, 5 ; « 2 000 + 70 + 5 » ; la cascade apparaît au bout du sentier ; le choix B s'éclaire. | Réponse B ! Deux milliers, zéro centaine, sept dizaines, cinq unités : deux mille, plus soixante-dix, plus cinq. |
| 02-commentaire | « 8 601 = … » ; « ? ». | À toi : décompose huit mille six cent un. Écris-le, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 04 — `ce2_entier_comparer` — « Comparer et ranger des nombres jusqu'à 10 000 »

### Paysage (≈ 1 min 30) — « Les refuges du guide de montagne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Des montagnes enneigées ; Paul, une corde à l'épaule, déplie une carte ; des refuges en bois, chacun avec son altitude. | Salut ! Paul est guide de montagne : il emmène des randonneurs vers les sommets. Ce soir, il choisit un refuge. |
| 01-chiffres | Deux panneaux : « 2 845 m » et « 985 m » ; on compte les chiffres : 4 et 3. | Pour comparer, je compte d'abord les chiffres. Deux mille huit cent quarante-cinq en a quatre, neuf cent quatre-vingt-cinq en a trois. Le plus grand, c'est deux mille huit cent quarante-cinq. |
| 02-gauche | « 2 845 » au-dessus de « 2 854 », en colonnes ; de gauche à droite : 2 et 2 « pareil », 8 et 8 « pareil », 4 et 5 : le 4 s'éclaire. | Même nombre de chiffres ? Je compare depuis la gauche. Deux et deux, pareil. Huit et huit, pareil. Quatre et cinq : quatre est plus petit. |
| 03-signe | « 2 845 < 2 854 » ; la pointe du signe clignote vers 2 845. | J'écris : deux mille huit cent quarante-cinq, plus petit que deux mille huit cent cinquante-quatre. La pointe montre le plus petit. |
| 04-question | Deux refuges : « 3 099 m » et « 3 109 m ». Choix A « 3 099 m », B « 3 109 m », C « aussi hauts ». | Question ! Un refuge est à trois mille quatre-vingt-dix-neuf mètres, l'autre à trois mille cent neuf mètres. Lequel est le plus haut ? A : trois mille quatre-vingt-dix-neuf. B : trois mille cent neuf. C : ils sont aussi hauts. Mets pause, et choisis ! |
| 04b-reponse | En colonnes : 3 et 3 « pareil », puis 0 et 1 : le 1 s'éclaire ; le refuge « 3 109 m » monte un peu ; le choix B s'éclaire. | Réponse B ! Trois et trois, pareil. Puis zéro et un : un est plus grand. Trois mille cent neuf mètres, c'est plus haut, même avec des petits chiffres après. |
| 05-question | Trois sommets avec leur altitude. Choix A 4 180, B 4 810, C 4 081. | Question ! Lequel de ces trois sommets est le plus bas ? A : quatre mille cent quatre-vingts. B : quatre mille huit cent dix. C : quatre mille quatre-vingt-un. Mets pause, et choisis ! |
| 05b-reponse | En colonnes : les trois 4 « pareil » ; les centaines : 1, 8, 0 ; le 0 s'éclaire ; le sommet « 4 081 » est le plus bas ; le choix C s'éclaire. | Réponse C ! Les milliers sont pareils. Aux centaines : un, huit, et zéro. Zéro est le plus petit : quatre mille quatre-vingt-un est le plus bas. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « plus de chiffres : plus grand » ; « même nombre de chiffres : je compare depuis la gauche » ; « < : la pointe vers le plus petit ». | Plus de chiffres, c'est plus grand. Avec autant de chiffres, je compare depuis la gauche. Et la pointe du signe montre le plus petit. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les deux stades »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo devant deux stades, un rouge et un bleu, chacun avec son panneau : « 7 980 places », « 8 012 places ». | Salut ! Il y a deux stades dans ma région. Le rouge a sept mille neuf cent quatre-vingts places. Le bleu, huit mille douze. |
| 01-question | Les deux panneaux. Choix A « le stade bleu », B « le stade rouge », C « autant ». | Question ! Quel stade a le plus de places ? A : le stade bleu. B : le stade rouge. C : ils en ont autant. Mets pause, et choisis ! |
| 01b-reponse | En colonnes : 7 et 8 aux milliers ; le 8 s'éclaire ; « 8 012 > 7 980 » ; le stade bleu s'éclaire ; le choix A s'éclaire. | Réponse A ! Huit mille douze a huit milliers ; sept mille neuf cent quatre-vingts n'en a que sept. Le stade bleu gagne ! |
| 02-commentaire | « 3 000 … 2 999 » ; « ? ». | À toi : quel signe mets-tu entre trois mille et deux mille neuf cent quatre-vingt-dix-neuf ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 05 — `ce2_entier_encadrer` — « Encadrer un nombre »

### Paysage (≈ 1 min 30) — « Le camion de la chauffeuse routière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gros camion sur la route ; Sonia au volant ; son compteur en grand : « 3 468 km ». | Salut ! Sonia est chauffeuse routière : elle livre des marchandises avec son gros camion. Regarde son compteur : trois mille quatre cent soixante-huit kilomètres. |
| 01-milliers | Une frise de « 3 000 » à « 4 000 » ; un petit camion se pose sur 3 468, entre les deux. | C'est plus que trois mille, et moins que quatre mille. Trois mille quatre cent soixante-huit est entre trois mille et quatre mille. |
| 02-centaines | La frise zoome : « 3 400 » et « 3 500 » ; le camion entre les deux. | Entre quelles centaines ? Je garde trois mille quatre cents, et la centaine suivante : trois mille cinq cents. |
| 03-dizaines | La frise zoome encore : « 3 460 » et « 3 470 ». | Et entre quelles dizaines ? Trois mille quatre cent soixante, et trois mille quatre cent soixante-dix. |
| 04-question | Le compteur d'un autre camion : « 6 725 km ». Choix A « 6 000 et 7 000 », B « 6 700 et 6 800 », C « 7 000 et 8 000 ». | Question ! Le compteur d'un autre camion marque six mille sept cent vingt-cinq kilomètres. Entre quels milliers ? A : six mille et sept mille. B : six mille sept cents et six mille huit cents. C : sept mille et huit mille. Mets pause, et choisis ! |
| 04b-reponse | La frise de 6 000 à 7 000, le camion sur 6 725 ; le choix A s'éclaire. | Réponse A ! Six mille sept cent vingt-cinq, c'est plus que six mille, et moins que sept mille. Le choix B, ce sont des centaines ! |
| 05-question | Le carnet de Sonia : « ce mois-ci : 1 382 km ». Choix A « 1 000 et 2 000 », B « 1 300 et 1 400 », C « 1 380 et 1 390 ». | Question ! Ce mois-ci, Sonia a roulé mille trois cent quatre-vingt-deux kilomètres. Entre quelles centaines ? A : mille et deux mille. B : mille trois cents et mille quatre cents. C : mille trois cent quatre-vingts et mille trois cent quatre-vingt-dix. Mets pause, et choisis ! |
| 05b-reponse | La frise de 1 300 à 1 400, le camion sur 1 382 ; le choix B s'éclaire. | Réponse B ! Je garde mille trois cents, et la centaine suivante, mille quatre cents. Le choix A, ce sont des milliers ; le choix C, des dizaines. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 3 000 < 3 468 < 4 000 » ; « 3 400 < 3 468 < 3 500 » ; « je regarde le rang demandé ». | Encadrer, c'est trouver le nombre juste en dessous, et celui juste au-dessus. Je regarde bien le rang demandé : milliers, centaines, ou dizaines. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Ma course »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc ; Ti Margo en baskets, essoufflé, regarde sa montre : « 2 730 m ». | Salut ! Je viens de courir. Ma montre dit : deux mille sept cent trente mètres ! |
| 01-question | « 2 730 m » en grand. Choix A « 2 700 et 2 800 », B « 1 000 et 2 000 », C « 2 000 et 3 000 ». | Question ! Deux mille sept cent trente : entre quels milliers ? A : deux mille sept cents et deux mille huit cents. B : mille et deux mille. C : deux mille et trois mille. Mets pause, et choisis ! |
| 01b-reponse | Une frise de 2 000 à 3 000 ; Ti Margo court et s'arrête sur 2 730 ; le choix C s'éclaire. | Réponse C ! Plus que deux mille, moins que trois mille. Le choix A, ce sont des centaines. |
| 02-commentaire | « 5 604 : entre … et … » ; « ? ». | À toi : cinq mille six cent quatre est entre quelles centaines ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 06 — `ce2_entier_droite` — « Placer un nombre sur une droite graduée »

### Paysage (≈ 1 min 30) — « Les balises de la baliseuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sentier en forêt ; Maëlle peint une marque jaune sur un tronc ; sa carte montre le sentier comme une droite graduée. | Salut ! Maëlle est baliseuse : elle peint des marques sur les arbres pour que les randonneurs ne se perdent pas. Sur sa carte, le sentier est une droite graduée. |
| 01-pas | Une droite de « 2 000 » à « 3 000 », 10 pas ; seuls 2 000 et 3 000 sont écrits ; les pas s'éclairent un par un ; « 1 pas = 100 ». | De deux mille à trois mille, il y a dix pas. Dix pas de cent font mille : chaque pas vaut cent. |
| 02-compter | Un doigt avance trait par trait : « 2 100 », « 2 200 », « 2 300 » ; une balise jaune au 3e trait. | Je compte les traits : deux mille cent, deux mille deux cents, deux mille trois cents. La balise est à deux mille trois cents mètres. |
| 03-astuce | « 1. je trouve le pas » ; « 2. je compte les traits ». | Ma méthode : d'abord, je trouve le pas. Ensuite, je compte les traits. |
| 04-question | La même droite ; un refuge au 7e trait. Choix A 2 700, B 7 000, C 2 007. | Question ! Sur la même droite, un refuge est au septième trait. À combien de mètres ? A : deux mille sept cents. B : sept mille. C : deux mille sept. Mets pause, et choisis ! |
| 04b-reponse | Le doigt compte 7 pas de 100 depuis 2 000 ; « 2 700 » ; le choix A s'éclaire. | Réponse A ! Un pas vaut cent. Sept pas après deux mille : deux mille sept cents mètres. |
| 05-question | Une autre carte : de « 4 000 » à « 5 000 », 5 pas. Choix A 500, B 100, C 200. | Question ! Sur une autre carte, il y a cinq pas de quatre mille à cinq mille. Combien vaut un pas ? A : cinq cents. B : cent. C : deux cents. Mets pause, et choisis ! |
| 05b-reponse | On essaie 200 : « 4 200, 4 400, 4 600, 4 800, 5 000 » ; on arrive pile ; le choix C s'éclaire. | Réponse C ! J'essaie deux cents : quatre mille deux cents, quatre mille quatre cents, quatre mille six cents, quatre mille huit cents, cinq mille. Cinq pas, pile ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « d'abord le pas » ; « puis je compte les traits » ; « un trait de plus : un pas de plus ». | Sur une droite graduée, je trouve d'abord le pas. Puis je compte les traits : un trait de plus, c'est un pas de plus. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le 5 000 mètres »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste d'athlétisme ; Ti Margo en dossard ; au-dessus, la course dessinée en droite graduée de « 0 » à « 5 000 », 10 pas. | Salut ! Je cours le cinq mille mètres. Ma course est une droite de zéro à cinq mille, en dix pas. |
| 01-question | Ti Margo au 6e trait. Choix A 600, B 3 000, C 2 500. | Question ! Je suis au sixième trait. Où suis-je ? A : six cents. B : trois mille. C : deux mille cinq cents. Mets pause, et choisis ! |
| 01b-reponse | « 1 pas = 500 » ; on compte 6 pas : « 500, 1 000, 1 500, 2 000, 2 500, 3 000 » ; le choix B s'éclaire. | Réponse B ! Dix pas de cinq cents font cinq mille. Je compte : cinq cents, mille, mille cinq cents, deux mille, deux mille cinq cents, trois mille ! |
| 02-commentaire | La droite, une flèche au 8e trait ; « ? ». | À toi : à combien de mètres est le huitième trait ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 07 — `ce2_entier_defi` — « Défi : les nombres »

### Paysage (≈ 1 min 30) — « Les fers du maréchal-ferrant »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forge ; Karim tient le sabot d'un cheval calme et y ajuste un fer ; une armoire à outils avec un cadenas à 4 chiffres. | Salut ! Karim est maréchal-ferrant : il fabrique et pose les fers des chevaux. Aujourd'hui, il me lance deux défis. |
| 01-indices | Quatre indices en désordre : « 6 dizaines », « 2 milliers », « 4 unités », « 1 centaine » ; chacun file dans sa case M C D U ; « 2 164 ». | Pour un nombre mystère, je range chaque indice à sa place. Deux milliers, une centaine, six dizaines, quatre unités : deux mille cent soixante-quatre. |
| 02-plus-grand | Quatre fers numérotés 4, 1, 7, 2 ; ils se rangent : 7, 4, 2, 1 ; « 7 421 ». | Pour faire le plus grand nombre avec des chiffres, je mets le plus gros chiffre à la place la plus forte. Avec quatre, un, sept, deux : sept mille quatre cent vingt et un. |
| 03-zero | « 0 centaine » ; une case vide prend un 0. | Et si un indice dit zéro, je n'oublie pas sa case. |
| 04-question | Le cadenas ; indices : « 3 unités », « 7 milliers », « 5 dizaines », « 0 centaine ». Choix A 3 750, B 7 530, C 7 053. | Question ! Le code du cadenas : trois unités, sept milliers, cinq dizaines, zéro centaine. Quel est le code ? A : trois mille sept cent cinquante. B : sept mille cinq cent trente. C : sept mille cinquante-trois. Mets pause, et choisis ! |
| 04b-reponse | Les indices filent dans M C D U : 7, 0, 5, 3 ; le cadenas s'ouvre ; le choix C s'éclaire. | Réponse C ! Sept aux milliers, zéro aux centaines, cinq aux dizaines, trois aux unités : sept mille cinquante-trois. Le cadenas s'ouvre ! |
| 05-question | Quatre fers numérotés 3, 8, 0, 5. Choix A 8 503, B 8 530, C 5 830. | Question ! Avec les chiffres trois, huit, zéro et cinq, quel est le plus grand nombre ? A : huit mille cinq cent trois. B : huit mille cinq cent trente. C : cinq mille huit cent trente. Mets pause, et choisis ! |
| 05b-reponse | Les fers se rangent du plus gros au plus petit : 8, 5, 3, 0 ; « 8 530 » ; le choix B s'éclaire. | Réponse B ! Du plus gros au plus petit : huit, cinq, trois, zéro. Huit mille cinq cent trente. Le zéro va aux unités. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je range chaque indice à sa place » ; « le plus grand nombre : le plus gros chiffre à gauche ». | Pour un nombre mystère, je range chaque indice à sa place. Pour le plus grand nombre, je mets le plus gros chiffre à gauche. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le dossard mystère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le départ d'une course ; Ti Margo reçoit un dossard blanc et quatre chiffres : 1, 9, 2, 6. | Salut ! Pour la course, je fabrique mon dossard avec les chiffres un, neuf, deux et six. Je veux le plus petit nombre possible ! |
| 01-question | Les quatre chiffres. Choix A 1 269, B 9 621, C 1 296. | Question ! Quel est le plus petit nombre avec un, neuf, deux et six ? A : mille deux cent soixante-neuf. B : neuf mille six cent vingt et un. C : mille deux cent quatre-vingt-seize. Mets pause, et choisis ! |
| 01b-reponse | Les chiffres se rangent du plus petit au plus gros : 1, 2, 6, 9 ; le dossard « 1 269 » ; le choix A s'éclaire. | Réponse A ! Pour le plus petit, je mets le plus petit chiffre à gauche : un, deux, six, neuf. Mille deux cent soixante-neuf ! |
| 02-commentaire | Quatre chiffres : 4, 0, 9, 1 ; « le plus grand ? ». | À toi : quel est le plus grand nombre avec quatre, zéro, neuf et un ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

# CE2 : addition et soustraction

## 08 — `ce2_addition_posee` — « Poser une addition avec retenues »

### Paysage (≈ 1 min 30) — « Les pavés du paveur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rue en travaux ; Yanis, genouillères, pose des pavés au maillet ; deux tas de pavés : « lundi : 1 268 », « mardi : 1 457 ». | Salut ! Yanis est paveur : il pose des pavés un à un. Lundi, il en a posé mille deux cent soixante-huit ; mardi, mille quatre cent cinquante-sept. Combien en tout ? |
| 01-aligner | L'addition posée en colonnes, « M C D U » en tête ; les unités l'une sous l'autre s'éclairent. | Je pose l'addition : les unités sous les unités, les dizaines sous les dizaines. C'est la colonne qui décide. |
| 02-retenue | Colonne des unités : « 8 + 7 = 15 » ; on écrit 5 ; un petit 1 orange monte sur les dizaines. | Je commence par les unités : huit plus sept, quinze. J'écris cinq, et je retiens un. |
| 03-fin | Dizaines : « 6 + 5 + 1 = 12 », on écrit 2, petit 1 sur les centaines ; centaines : « 2 + 4 + 1 = 7 » ; milliers : « 1 + 1 = 2 » ; « 2 725 ». | Six plus cinq plus un, douze : j'écris deux, je retiens un. Deux plus quatre plus un, sept. Un plus un, deux. Deux mille sept cent vingt-cinq pavés ! |
| 04-question | « mercredi : 1 346 », « jeudi : 1 275 » ; l'addition posée, sans résultat. Choix A 2 611, B 2 621, C 2 511. | Question ! Mercredi, mille trois cent quarante-six pavés ; jeudi, mille deux cent soixante-quinze. Combien en tout ? A : deux mille six cent onze. B : deux mille six cent vingt et un. C : deux mille cinq cent onze. Mets pause, et choisis ! |
| 04b-reponse | Colonne par colonne : « 6 + 5 = 11 », « 4 + 7 + 1 = 12 », « 3 + 2 + 1 = 6 », « 1 + 1 = 2 » ; « 2 621 » ; les deux petits 1 orange brillent ; le choix B s'éclaire. | Réponse B ! Six plus cinq, onze : je retiens un. Quatre plus sept plus un, douze : je retiens un. Trois plus deux plus un, six. Un plus un, deux. Deux mille six cent vingt et un. |
| 05-question | Un apprenti ajoute 58 pavés à 2 346 ; deux façons de poser, une bien alignée, une décalée. Choix A 8 146, B 2 394, C 2 404. | Question ! Yanis avait deux mille trois cent quarante-six pavés, et on lui en livre cinquante-huit. Combien en a-t-il ? A : huit mille cent quarante-six. B : deux mille trois cent quatre-vingt-quatorze. C : deux mille quatre cent quatre. Mets pause, et choisis ! |
| 05b-reponse | Le 58 se cale sous les dizaines et les unités ; « 6 + 8 = 14 », « 4 + 5 + 1 = 10 », « 3 + 1 = 4 », « 2 » ; « 2 404 » ; le choix C s'éclaire. | Réponse C ! Le cinq va sous les dizaines, le huit sous les unités. Avec les deux retenues : deux mille quatre cent quatre. Huit mille cent quarante-six, c'était décalé ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « unités sous unités » ; « je commence par les unités » ; « plus de 9 : je retiens 1 ». | Je pose les unités sous les unités. Je commence par les unités. Et quand une colonne dépasse neuf, je retiens un pour la colonne suivante. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les cigognes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un ciel d'automne ; Ti Margo, jumelles au cou, regarde passer des cigognes ; un carnet : « samedi : 2 475 », « dimanche : 1 386 ». | Salut ! Les cigognes partent vers le sud. Samedi, j'en ai compté deux mille quatre cent soixante-quinze ; dimanche, mille trois cent quatre-vingt-six. |
| 01-question | L'addition posée, sans résultat. Choix A 3 861, B 3 751, C 3 851. | Question ! Combien de cigognes en tout ? A : trois mille huit cent soixante et un. B : trois mille sept cent cinquante et un. C : trois mille huit cent cinquante et un. Mets pause, et choisis ! |
| 01b-reponse | « 5 + 6 = 11 », « 7 + 8 + 1 = 16 », « 4 + 3 + 1 = 8 », « 2 + 1 = 3 » ; « 3 861 » ; le choix A s'éclaire. | Réponse A ! Onze, je retiens un. Seize, je retiens un. Huit. Trois. Trois mille huit cent soixante et un cigognes ! |
| 02-commentaire | « 1 500 + 1 500 = ? ». | À toi : combien font mille cinq cents plus mille cinq cents ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 09 — `ce2_soustraction_posee` — « Poser une soustraction avec retenues »

### Paysage (≈ 1 min 30) — « Les huîtres de l'ostréicultrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc à huîtres à marée basse ; Claire, en bottes, retourne des poches d'huîtres sur des tables en fer ; « 3 250 huîtres », « vendues : 1 175 ». | Salut ! Claire est ostréicultrice : elle élève des huîtres dans la mer. Elle en a trois mille deux cent cinquante, et elle en vend mille cent soixante-quinze. Combien en reste-t-il ? |
| 01-poser | « 3 250 − 1 175 » posée en colonnes ; colonne des unités : « 0 − 5 ? » en rouge. | Je pose la soustraction, les unités sous les unités. Je commence par les unités : zéro moins cinq ? Impossible. |
| 02-casser | Une dizaine se casse : le 5 des dizaines devient 4, le 0 devient 10 ; « 10 − 5 = 5 ». | Alors je casse une dizaine : il reste quatre dizaines, et zéro devient dix. Dix moins cinq, cinq. |
| 03-fin | Dizaines : « 4 − 7 ? » ; une centaine se casse : 2 devient 1, 4 devient 14 ; « 14 − 7 = 7 » ; « 1 − 1 = 0 » ; « 3 − 1 = 2 » ; « 2 075 ». | Quatre moins sept ? Je casse une centaine : quatorze moins sept, sept. Une centaine moins une, zéro. Trois moins un, deux. Il reste deux mille soixante-quinze huîtres. |
| 04-question | Un panier : « 602 huîtres » ; « en bourriches : 348 » ; la soustraction posée, sans résultat. Choix A 264, B 346, C 254. | Question ! Dans un panier de six cent deux huîtres, Claire en met trois cent quarante-huit en bourriches. Combien en reste-t-il ? A : deux cent soixante-quatre. B : trois cent quarante-six. C : deux cent cinquante-quatre. Mets pause, et choisis ! |
| 04b-reponse | Pas de dizaine : on casse une centaine (6 → 5, 0 → 10), puis une dizaine (10 → 9, 2 → 12) ; « 12 − 8 = 4 », « 9 − 4 = 5 », « 5 − 3 = 2 » ; « 254 » ; le choix C s'éclaire. | Réponse C ! Deux moins huit ? Je casse une centaine, puis une dizaine. Douze moins huit, quatre. Neuf moins quatre, cinq. Cinq moins trois, deux. Deux cent cinquante-quatre. Trois cent quarante-six, c'était le calcul à l'envers ! |
| 05-question | « 3 250 − 1 175 = 2 075 » ; Claire veut vérifier. Choix A « 2 075 + 1 175 », B « 2 075 − 1 175 », C « 3 250 + 1 175 ». | Question ! Pour vérifier que trois mille deux cent cinquante moins mille cent soixante-quinze font deux mille soixante-quinze, quel calcul fait Claire ? A : deux mille soixante-quinze, plus mille cent soixante-quinze. B : deux mille soixante-quinze, moins mille cent soixante-quinze. C : trois mille deux cent cinquante, plus mille cent soixante-quinze. Mets pause, et choisis ! |
| 05b-reponse | « 2 075 + 1 175 = 3 250 » ; les huîtres vendues reviennent dans le parc ; le choix A s'éclaire. | Réponse A ! Ce qui reste, plus ce qui est vendu, redonne le départ : deux mille soixante-quinze, plus mille cent soixante-quinze, trois mille deux cent cinquante. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je ne retourne jamais une colonne » ; « trop petit : je casse une dizaine » ; « je vérifie avec une addition ». | Je ne retourne jamais une colonne. Si le chiffre du haut est trop petit, je casse une dizaine, ou une centaine. Et je vérifie avec une addition. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tour du lac à vélo »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un lac bordé d'arbres ; Ti Margo à vélo ; un panneau : « tour du lac : 5 000 m » ; son compteur : « 2 650 m ». | Salut ! Je fais le tour du lac à vélo : cinq mille mètres. Mon compteur dit déjà deux mille six cent cinquante mètres. |
| 01-question | « 5 000 − 2 650 » posée, sans résultat. Choix A 2 450, B 2 350, C 3 650. | Question ! Combien de mètres me reste-t-il ? A : deux mille quatre cent cinquante. B : deux mille trois cent cinquante. C : trois mille six cent cinquante. Mets pause, et choisis ! |
| 01b-reponse | On casse un millier, puis une centaine : « 10 − 5 = 5 », « 9 − 6 = 3 », « 4 − 2 = 2 » ; « 2 350 » ; le choix B s'éclaire. | Réponse B ! Je casse un millier, puis une centaine. Il me reste deux mille trois cent cinquante mètres. Trois mille six cent cinquante, c'était à l'envers ! |
| 02-commentaire | « 1 000 − 1 = ? ». | À toi : combien font mille moins un ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 10 — `ce2_add_sous_vocabulaire` — « Terme, somme et différence »

### Paysage (≈ 1 min 30) — « Les verres du souffleur de verre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier ; un four rougeoie ; Théo souffle dans une longue canne, une boule de verre orange au bout ; des verres bleus et verts sur une étagère. | Salut ! Théo est souffleur de verre : il souffle dans une longue canne pour fabriquer des verres et des vases. |
| 01-somme | « 345 + 128 = 473 » ; 345 verres bleus, 128 verres verts ; flèches : « les termes » sous 345 et 128, « la somme » sous 473. | Il a fait trois cent quarante-cinq verres bleus et cent vingt-huit verres verts. Trois cent quarante-cinq plus cent vingt-huit, quatre cent soixante-treize. Les nombres qu'on ajoute sont les termes. Le résultat, c'est la somme. |
| 02-difference | « 500 − 120 = 380 » ; flèches : « les termes » sous 500 et 120, « la différence » sous 380. | Il doit faire cinq cents vases ; il en a fait cent vingt. Cinq cents moins cent vingt, trois cent quatre-vingts. Ici aussi, les nombres sont les termes. Le résultat, c'est la différence. |
| 03-resultat | « somme : le résultat de + » ; « différence : le résultat de − ». | La somme et la différence sont des résultats : quand on te les demande, il faut calculer ! |
| 04-question | « 345 + 128 = 473 », le 473 entouré. Choix A « un terme », B « la somme », C « la différence ». | Question ! Dans trois cent quarante-cinq plus cent vingt-huit égale quatre cent soixante-treize, comment s'appelle quatre cent soixante-treize ? A : un terme. B : la somme. C : la différence. Mets pause, et choisis ! |
| 04b-reponse | 473 s'éclaire avec l'étiquette « la somme » ; le choix B s'éclaire. | Réponse B ! Quatre cent soixante-treize est le résultat d'une addition : c'est la somme. |
| 05-question | 900 verres et 300 vases sur deux étagères. Choix A 600, B 1 200, C 300. | Question ! Théo a fait neuf cents verres et trois cents vases. Quelle est la différence entre ces deux nombres ? A : six cents. B : mille deux cents. C : trois cents. Mets pause, et choisis ! |
| 05b-reponse | « 900 − 300 = 600 » ; le choix A s'éclaire ; « 1 200 », c'est la somme. | Réponse A ! La différence, c'est le résultat d'une soustraction : neuf cents moins trois cents, six cents. Mille deux cents, c'était la somme. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « termes : les nombres du calcul » ; « somme : résultat de + » ; « différence : résultat de − ». | Les termes sont les nombres du calcul. La somme est le résultat d'une addition. La différence est le résultat d'une soustraction. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le match de basket »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase ; le tableau d'affichage : « nous : 62 », « eux : 48 » ; Ti Margo en maillot, ballon sous le bras. | Salut ! Fin du match de basket ! Nous avons soixante-deux points, eux quarante-huit. |
| 01-question | Le tableau d'affichage. Choix A 26, B 110, C 14. | Question ! Quelle est la différence entre nos points et les leurs ? A : vingt-six. B : cent dix. C : quatorze. Mets pause, et choisis ! |
| 01b-reponse | « 62 − 48 » posée ; on casse une dizaine : « 12 − 8 = 4 », « 5 − 4 = 1 » ; « 14 » ; le choix C s'éclaire. | Réponse C ! La différence, c'est soixante-deux moins quarante-huit : quatorze points d'avance. Cent dix, c'était la somme ! |
| 02-commentaire | « la somme de 250 et 250 = ? ». | À toi : quelle est la somme de deux cent cinquante et deux cent cinquante ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 11 — `ce2_add_sous_complement` — « Compléter une égalité additive »

### Paysage (≈ 1 min 30) — « Le sel de la paludière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Des bassins de sel au soleil ; Agathe ratisse le sel en petits tas blancs ; un grand sac « 1 000 kg » à moitié plein, étiquette « 650 kg ». | Salut ! Agathe est paludière : elle récolte le sel de la mer dans des bassins. Elle remplit un grand sac de mille kilos. Elle en a déjà six cent cinquante. |
| 01-trou | « 650 + … = 1 000 » ; le haut vide du sac s'éclaire. | Combien de kilos manque-t-il ? Six cent cinquante, plus combien, égale mille ? |
| 02-sauts | Une frise : un saut « + 50 » de 650 à 700, un grand saut « + 300 » de 700 à 1 000 ; « 50 + 300 = 350 ». | Je fais des sauts. De six cent cinquante à sept cents : cinquante. De sept cents à mille : trois cents. Cinquante plus trois cents : il manque trois cent cinquante kilos. |
| 03-inverse | « 1 000 − 650 = 350 » ; « chemin inverse ». | Je peux aussi faire le chemin inverse : mille moins six cent cinquante, trois cent cinquante. |
| 04-question | Un autre sac : « 480 kg » ; « 480 + … = 1 000 ». Choix A 620, B 520, C 1 480. | Question ! Dans un autre sac, il y a quatre cent quatre-vingts kilos. Combien en manque-t-il pour arriver à mille ? A : six cent vingt. B : cinq cent vingt. C : mille quatre cent quatre-vingts. Mets pause, et choisis ! |
| 04b-reponse | La frise : « + 20 » de 480 à 500, « + 500 » de 500 à 1 000 ; « 20 + 500 = 520 » ; le choix B s'éclaire. | Réponse B ! De quatre cent quatre-vingts à cinq cents : vingt. De cinq cents à mille : cinq cents. Vingt plus cinq cents : cinq cent vingt kilos. |
| 05-question | « … − 250 = 480 » ; Agathe a vendu 250 kilos, il lui en reste 480. Choix A 230, B 830, C 730. | Question ! Agathe a vendu deux cent cinquante kilos de sel. Il lui en reste quatre cent quatre-vingts. Combien en avait-elle au départ ? A : deux cent trente. B : huit cent trente. C : sept cent trente. Mets pause, et choisis ! |
| 05b-reponse | Le sel vendu revient : « 480 + 250 = 730 » ; le choix C s'éclaire. | Réponse C ! Chemin inverse : ce qui reste, plus ce qui est vendu. Quatre cent quatre-vingts plus deux cent cinquante : sept cent trente kilos. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je fais des sauts jusqu'au nombre rond » ; « nombre caché : le chemin inverse ». | Pour compléter, je fais des sauts jusqu'au nombre rond, puis jusqu'au bout. Pour retrouver un nombre caché, je fais le chemin inverse. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La course cycliste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une route de campagne ; des coureurs à vélo passent ; Ti Margo au bord de la route ; un panneau : « 64 km » ; la ligne d'arrivée annoncée à « 100 km ». | Salut ! Je regarde une course cycliste. Elle fait cent kilomètres, et les coureurs en ont déjà fait soixante-quatre. |
| 01-question | « 64 + … = 100 ». Choix A 36, B 164, C 46. | Question ! Combien de kilomètres leur reste-t-il ? A : trente-six. B : cent soixante-quatre. C : quarante-six. Mets pause, et choisis ! |
| 01b-reponse | La frise : « + 6 » de 64 à 70, « + 30 » de 70 à 100 ; « 6 + 30 = 36 » ; le choix A s'éclaire. | Réponse A ! De soixante-quatre à soixante-dix : six. De soixante-dix à cent : trente. Six plus trente : trente-six kilomètres. |
| 02-commentaire | « 340 + … = 1 000 » ; « ? ». | À toi : trois cent quarante, plus combien, égale mille ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 12 — `ce2_add_sous_estimer` — « Contrôler un résultat par estimation »

### Paysage (≈ 1 min 30) — « Les sacs du plâtrier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chantier ; Bruno, tout blanc de plâtre, lisse un mur ; deux piles de sacs : « lundi : 298 », « mardi : 405 ». | Salut ! Bruno est plâtrier : il fait des murs tout lisses avec du plâtre. Lundi, il a reçu deux cent quatre-vingt-dix-huit sacs ; mardi, quatre cent cinq. |
| 01-presque | « 298 → environ 300 » ; « 405 → environ 400 ». | Deux cent quatre-vingt-dix-huit, c'est presque trois cents. Quatre cent cinq, c'est environ quatre cents. |
| 02-estimer | « 300 + 400 = 700 » ; « environ 700 sacs ». | Trois cents plus quatre cents, sept cents. Il a environ sept cents sacs. C'est une estimation : pas le résultat exact, mais tout près. |
| 03-controler | Le carnet de l'apprenti : « 298 + 405 = 1 003 » ; « environ 700 » à côté ; une croix rouge. | Son apprenti a calculé, et il trouve mille trois. C'est très loin de sept cents : il s'est trompé ! L'estimation sert à repérer les erreurs. |
| 04-question | Deux piles : « 603 » et « 198 ». Choix A « environ 900 », B « environ 600 », C « environ 800 ». | Question ! Mercredi, six cent trois sacs ; jeudi, cent quatre-vingt-dix-huit. Environ combien en tout ? A : environ neuf cents. B : environ six cents. C : environ huit cents. Mets pause, et choisis ! |
| 04b-reponse | « 603 → 600 », « 198 → 200 » ; « 600 + 200 = 800 » ; le choix C s'éclaire. | Réponse C ! Six cent trois, environ six cents. Cent quatre-vingt-dix-huit, environ deux cents. Six cents plus deux cents : environ huit cents. |
| 05-question | Le carnet de l'apprenti : « 412 + 289 = 1 101 ». Choix A « c'est juste », B « faux : c'est environ 700 », C « faux : c'est environ 300 ». | Question ! L'apprenti calcule quatre cent douze plus deux cent quatre-vingt-neuf, et trouve mille cent un. Qu'en penses-tu ? A : c'est juste. B : c'est faux, c'est environ sept cents. C : c'est faux, c'est environ trois cents. Mets pause, et choisis ! |
| 05b-reponse | « 412 → 400 », « 289 → 300 » ; « environ 700 » ; « 1 101 » barré ; le choix B s'éclaire. | Réponse B ! Environ quatre cents, plus environ trois cents : environ sept cents. Mille cent un, c'est bien trop loin : il doit refaire son calcul. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je remplace par un nombre rond tout proche » ; « j'estime, puis je compare ». | Pour estimer, je remplace chaque nombre par un nombre rond tout proche. Puis je compare avec le résultat : s'il est trop loin, il y a une erreur. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les supporters »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade de rugby ; des supporters arrivent en car et en train ; deux panneaux : « en car : 512 », « en train : 289 ». | Salut ! Pour le match de rugby, cinq cent douze supporters arrivent en car, et deux cent quatre-vingt-neuf en train. |
| 01-question | Les deux panneaux. Choix A « environ 800 », B « environ 1 200 », C « environ 700 ». | Question ! Environ combien de supporters en tout ? A : environ huit cents. B : environ mille deux cents. C : environ sept cents. Mets pause, et choisis ! |
| 01b-reponse | « 512 → 500 », « 289 → 300 » ; « 500 + 300 = 800 » ; le choix A s'éclaire. | Réponse A ! Cinq cent douze, environ cinq cents. Deux cent quatre-vingt-neuf, environ trois cents. Environ huit cents supporters ! |
| 02-commentaire | « 301 + 499 ≈ ? ». | À toi : environ combien font trois cent un plus quatre cent quatre-vingt-dix-neuf ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 13 — `ce2_add_sous_defi` — « Défi : addition et soustraction »

### Paysage (≈ 1 min 30) — « La vanille de la planteuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Sous des arbres, des lianes de vanille ; Lucie, chapeau de paille, cueille des gousses vertes une à une ; un panier. | Salut ! Lucie est planteuse de vanille : elle cueille les gousses une à une. Elle me lance deux défis. |
| 01-etape1 | « lundi : 1 250 », « mardi : 875 » ; « 1 250 + 875 = 2 125 ». | Lundi, elle cueille mille deux cent cinquante gousses ; mardi, huit cent soixante-quinze. D'abord, j'additionne : deux mille cent vingt-cinq gousses. |
| 02-etape2 | « vendues : 1 600 » ; « 2 125 − 1 600 = 525 ». | Puis elle en vend mille six cents. Ensuite, je soustrais : deux mille cent vingt-cinq moins mille six cents, il en reste cinq cent vingt-cinq. |
| 03-verifier | « environ 2 100 − 1 600 = 500 » ; une coche verte à côté de 525. | Je vérifie avec une estimation : environ deux mille cent, moins mille six cents, environ cinq cents. Cinq cent vingt-cinq, c'est tout près : c'est bon ! |
| 04-question | « 940 gousses » ; « + 360 cueillies » ; « − 500 vendues ». Choix A 1 300, B 800, C 1 800. | Question ! Mercredi, Lucie a neuf cent quarante gousses. Elle en cueille trois cent soixante, puis elle en vend cinq cents. Combien en reste-t-il ? A : mille trois cents. B : huit cents. C : mille huit cents. Mets pause, et choisis ! |
| 04b-reponse | « 940 + 360 = 1 300 », puis « 1 300 − 500 = 800 » ; le choix B s'éclaire. | Réponse B ! D'abord, neuf cent quarante plus trois cent soixante, mille trois cents. Puis mille trois cents moins cinq cents : huit cents gousses. Mille trois cents, c'était à mi-chemin ! |
| 05-question | Le carnet, une tache cache un chiffre : « 3?4 + 128 = 482 ». Choix A 5, B 6, C 3. | Question ! Sur le carnet de Lucie, une tache cache un chiffre : trois cent quelque chose quatre, plus cent vingt-huit, égale quatre cent quatre-vingt-deux. Quel chiffre est caché ? A : cinq. B : six. C : trois. Mets pause, et choisis ! |
| 05b-reponse | Chemin inverse : « 482 − 128 = 354 » ; le 5 apparaît sous la tache ; le choix A s'éclaire. | Réponse A ! Chemin inverse : quatre cent quatre-vingt-deux moins cent vingt-huit, trois cent cinquante-quatre. Le chiffre caché, c'est cinq. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « un calcul à la fois » ; « je vérifie par une estimation » ; « chiffre caché : le chemin inverse ». | Dans un défi, je fais un calcul à la fois, puis je vérifie avec une estimation. Pour un chiffre caché, je fais le chemin inverse. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tableau du tournoi »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tournoi de handball ; le tableau des points de l'équipe, une tache d'eau sur un chiffre : « 1?5 + 50 = 225 » ; Ti Margo se gratte la tête. | Salut ! Au tournoi de hand, une tache d'eau cache un chiffre sur le tableau : cent quelque chose cinq, plus cinquante, égale deux cent vingt-cinq. |
| 01-question | « 1?5 + 50 = 225 ». Choix A 3, B 2, C 7. | Question ! Quel chiffre est caché ? A : trois. B : deux. C : sept. Mets pause, et choisis ! |
| 01b-reponse | Chemin inverse : « 225 − 50 = 175 » ; le 7 apparaît sous la tache ; le choix C s'éclaire. | Réponse C ! Chemin inverse : deux cent vingt-cinq moins cinquante, cent soixante-quinze. Le chiffre caché, c'est sept ! |
| 02-commentaire | « 2?0 + 100 = 350 » ; « ? ». | À toi : dans deux cent quelque chose zéro, plus cent, égale trois cent cinquante, quel chiffre est caché ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
