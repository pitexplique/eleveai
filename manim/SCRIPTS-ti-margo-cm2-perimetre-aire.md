# Scripts Ti Margo — CM2, PÉRIMÈTRE ET AIRE (lot 7 « Manim → dessin animé », n° 172-183)

Validé par Frédéric le 25/12/2026 (« Oui, je valide », transmis par le chef ao). Règles : en-tête de side-session-notes/…/cm2-da/SCRIPTS-cm2.md.

Shorts déjà en dessin animé (séries `cm2-perimetre`, `cm2-aire`) : mêmes situations (enclos et clôtures, triangle et conversion, rectangle et demi-tour,
polygone collé, carré dont on cherche le côté ; carreaux comptés, unités cm² / m² / km², 1 dm² = 100 cm², rectangle à virgule, triangle moitié,
figure dont on enlève un morceau, aire donnée → longueur), jamais la même question.

| N° | Micro | Épisode | Paysage (métier) | Bonnes réponses (Q1, Q2) |
|---|---|---|---|---|
| 172 | `perimetre_comprendre` | perimetre-comprendre | Les clôtures du poseur de clôtures | B, C |
| 173 | `perimetre_triangle` | perimetre-triangle | Les massifs de l'horticultrice | A, C |
| 174 | `perimetre_quadrilatere` | perimetre-quadrilatere | Les cadres de l'encadreuse | C, B |
| 175 | `perimetre_polygone` | perimetre-polygone | Le kiosque du ferronnier | B, A |
| 176 | `perimetre_defi` | perimetre-defi | L'enclos de la bergère | C, A |
| 177 | `aire_comprendre` | aire-comprendre | La mosaïque du mosaïste | A, B |
| 178 | `aire_unites` | aire-unites | Le plan de l'urbaniste | B, C |
| 179 | `aire_convertir_unites` | aire-convertir-unites | Les vitres du vitrier | C, A |
| 180 | `aire_carre_rectangle` | aire-carre-rectangle | Le parquet du parqueteur | A, B |
| 181 | `aire_triangle_rectangle` | aire-triangle-rectangle | Les voiles de la voilière | B, C |
| 182 | `aire_composer` | aire-composer | Le bureau de l'ébéniste | C, A |
| 183 | `aire_defi` | aire-defi | Le toit de l'installatrice de panneaux solaires | B, A |

24 questions : 8 A, 8 B, 8 C ; jamais deux fois la même lettre dans un épisode ; choix jamais rangés dans l'ordre. Métiers : 6 femmes, 6 hommes,
aucun déjà pris au CM2 (grep du 25/12 sur les 14 `manim/SCRIPTS-ti-margo-cm2-*.md` et les lots 1-6). Prénoms nouveaux au CM2. 0 Réunion.
Ceintures : blanche, sauf 176 et 183 (jaune).

---

## 172 — `perimetre_comprendre` — « Comprendre le périmètre »

### Paysage (≈ 1 min 30) — « Les clôtures du poseur de clôtures »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin au bord d'une maison ; Gilles, gants épais et marteau, enfonce un piquet ; des rouleaux de grillage posés dans l'herbe. | Salut ! Gilles est poseur de clôtures : il entoure les jardins, les prés et les terrains de sport. |
| 01-jardin | Le jardin vu de haut, un rectangle ; « 12 m » sur la longueur, « 8 m » sur la largeur, au mot. | Le jardin est un rectangle : douze mètres de long, et huit mètres de large. Combien de mètres de clôture faut-il, pour en faire le tour ? |
| 02-tour | Ti Margo marche sur le bord ; chaque côté s'éclaire à son tour : « 12 + 8 + 12 + 8 = 40 m ». | Je marche tout autour, et j'ajoute chaque côté : douze, plus huit, plus douze, plus huit. Quarante mètres ! |
| 03-mot | « Le périmètre = la longueur du tour » ; le bord du jardin brille, l'herbe au milieu reste sombre. | La longueur du tour, c'est le périmètre. Il ne compte que le bord : pas l'herbe à l'intérieur. |
| 04-question | Un potager rectangle : « 6 m » et « 2 m ». Choix A « 12 m », B « 16 m », C « 8 m ». | Question ! Gilles entoure un potager de six mètres sur deux mètres. Combien de mètres de clôture ? A : douze mètres. B : seize mètres. C : huit mètres. Mets pause, et choisis ! |
| 04b-reponse | Les 4 côtés s'éclairent : « 6 + 2 + 6 + 2 = 16 m » ; sous A « 6 × 2 » ; sous C « la moitié du tour » ; le choix B s'éclaire. | Réponse B ! Six, plus deux, plus six, plus deux : seize mètres. A multiplie six par deux : ce n'est pas un tour. Et C ajoute seulement deux côtés : la moitié du tour. |
| 05-question | Le potager clôturé, l'herbe dedans. « Le périmètre du potager, c'est… ». Choix A « la place à l'intérieur », B « son plus long côté », C « la longueur du tour ». | Question ! Le périmètre du potager, qu'est-ce que c'est ? A : la place à l'intérieur, pour planter. B : son plus long côté. C : la longueur de son tour. Mets pause, et choisis ! |
| 05b-reponse | Le bord du potager brille tout autour ; sous A « c'est l'aire » ; sous B « un seul côté » ; le choix C s'éclaire. | Réponse C ! Le périmètre, c'est la longueur du tour : là où Gilles pose sa clôture. A parle de la place à l'intérieur : ça, c'est l'aire. Et B ne prend qu'un seul côté. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. périmètre = longueur du tour » ; « 2. j'ajoute TOUS les côtés » ; « 3. l'intérieur ne compte pas ». | Le périmètre, c'est la longueur du tour d'une figure. Pour le trouver, j'ajoute tous ses côtés. Et ce qu'il y a à l'intérieur ne compte pas ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 173 — `perimetre_triangle` — « Calculer le périmètre d'un triangle »

### Paysage (≈ 1 min 30) — « Les massifs de l'horticultrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une serre pleine de fleurs ; Odile, tablier vert et sécateur, sort des plants pour un parc ; un massif de terre en triangle l'attend. | Salut ! Odile est horticultrice : elle fait pousser des fleurs, et elle compose des massifs dans les parcs. |
| 01-massif | Le massif vu de haut : un triangle ; « 4 m », « 5 m », « 6 m » sur les côtés, au mot. | Son massif est un triangle. Ses côtés mesurent quatre mètres, cinq mètres, et six mètres. Elle veut une bordure de briques tout autour. |
| 02-calcul | Les briques se posent côté par côté : « 4 + 5 + 6 = 15 m ». | Un triangle a trois côtés : j'ajoute les trois. Quatre, plus cinq, plus six : quinze mètres de bordure. |
| 03-unite | Un petit triangle « 2 m », « 2 m », « 150 cm » ; « 150 cm = 1,5 m » ; « 2 + 2 + 1,5 = 5,5 m ». | Attention aux unités ! Si un côté est en centimètres, je convertis d'abord : cent cinquante centimètres, un virgule cinq mètre. Deux, plus deux, plus un virgule cinq : cinq virgule cinq mètres. |
| 04-question | Un massif triangle aux trois côtés égaux : « 3 m » sur chaque côté. Choix A « 9 m », B « 3 m », C « 6 m ». | Question ! Un massif a trois côtés égaux, de trois mètres chacun. Combien de mètres de bordure ? A : neuf mètres. B : trois mètres. C : six mètres. Mets pause, et choisis ! |
| 04b-reponse | « 3 + 3 + 3 = 9 m » ; « 3 × 3 = 9 m » ; sous B « un seul côté » ; sous C « deux côtés » ; le choix A s'éclaire. | Réponse A ! Trois, plus trois, plus trois : neuf mètres. C'est aussi trois fois trois. B ne compte qu'un côté. Et C en oublie un. |
| 05-question | Un massif triangle ; « bordure : 12 m » ; deux côtés « 5 m » et « 4 m » ; le troisième « ? ». Choix A « 7 m », B « 9 m », C « 3 m ». | Question ! Odile a posé douze mètres de bordure autour d'un triangle. Deux côtés mesurent cinq mètres et quatre mètres. Combien mesure le troisième ? A : sept mètres. B : neuf mètres. C : trois mètres. Mets pause, et choisis ! |
| 05b-reponse | « 5 + 4 = 9 » ; « 12 − 9 = 3 m » ; vérification « 5 + 4 + 3 = 12 » ; sous A « enlève un seul côté » ; sous B « ajoute au lieu d'enlever » ; le choix C s'éclaire. | Réponse C ! Les deux côtés connus : cinq plus quatre, neuf. Douze moins neuf : trois mètres. Je vérifie : cinq, plus quatre, plus trois, douze. A enlève un seul côté. Et B ajoute les deux côtés, sans les enlever du tour. |
| 06-appris | « Ce que tu as appris » ; « 1. j'ajoute les 3 côtés » ; « 2. côtés égaux : 3 × le côté » ; « 3. même unité d'abord ». | Pour le périmètre d'un triangle, j'ajoute ses trois côtés. S'ils sont égaux, c'est trois fois le côté. Et je mets toujours tout dans la même unité d'abord ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 174 — `perimetre_quadrilatere` — « Calculer le périmètre d'un rectangle ou d'un carré »

### Paysage (≈ 1 min 30) — « Les cadres de l'encadreuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier aux murs couverts de cadres ; Rania, crayon derrière l'oreille, scie une baguette de bois doré ; un tableau attend sur l'établi. | Salut ! Rania est encadreuse : elle fabrique des cadres pour les tableaux, les photos et les dessins. |
| 01-tableau | Le tableau rectangle : « 50 cm » en longueur, « 30 cm » en largeur, au mot. | Ce tableau est un rectangle : cinquante centimètres de long, trente centimètres de large. Combien de baguette pour en faire le tour ? |
| 02-rectangle | Les deux longueurs s'éclairent, puis les deux largeurs : « 50 + 30 = 80 » ; « 80 × 2 = 160 cm ». | Un rectangle a deux longueurs et deux largeurs. Une longueur plus une largeur : quatre-vingts. C'est la moitié du tour ! Fois deux : cent soixante centimètres. |
| 03-carre | Un cadre carré « 20 cm » ; ses 4 côtés égaux s'éclairent : « 4 × 20 = 80 cm ». | Un carré a quatre côtés égaux. Pour un carré de vingt centimètres : quatre fois vingt, quatre-vingts centimètres. |
| 04-question | Un cadre carré « 25 cm de côté ». Choix A « 50 cm », B « 625 cm », C « 100 cm ». | Question ! Rania encadre un dessin carré de vingt-cinq centimètres de côté. Combien de centimètres de baguette ? A : cinquante centimètres. B : six cent vingt-cinq centimètres. C : cent centimètres. Mets pause, et choisis ! |
| 04b-reponse | « 4 × 25 = 100 cm » ; sous A « 2 côtés seulement » ; sous B « 25 × 25 » ; le choix C s'éclaire. | Réponse C ! Quatre côtés de vingt-cinq : cent centimètres. A ne compte que deux côtés. Et B multiplie vingt-cinq par vingt-cinq : ce n'est pas le tour. |
| 05-question | Un miroir à 4 côtés tous différents : « 40 cm », « 25 cm », « 30 cm », « 25 cm », au mot. Choix A « 95 cm », B « 120 cm », C « 65 cm ». | Question ! Un miroir a quatre côtés : quarante, vingt-cinq, trente, et vingt-cinq centimètres. Combien de baguette tout autour ? A : quatre-vingt-quinze centimètres. B : cent vingt centimètres. C : soixante-cinq centimètres. Mets pause, et choisis ! |
| 05b-reponse | Les 4 côtés s'éclairent un à un : « 40 + 25 + 30 + 25 = 120 cm » ; sous A « un côté oublié » ; sous C « 2 côtés, comme un demi-tour » ; le choix B s'éclaire. | Réponse B ! Ce n'est pas un rectangle : j'ajoute les quatre côtés. Quarante, plus vingt-cinq, plus trente, plus vingt-cinq : cent vingt centimètres. A oublie un côté. Et C n'en ajoute que deux, comme un demi-tour. |
| 06-appris | « Ce que tu as appris » ; « 1. rectangle : (longueur + largeur) × 2 » ; « 2. carré : 4 × le côté » ; « 3. sinon, j'ajoute les 4 côtés ». | Pour un rectangle : longueur plus largeur, puis fois deux. Pour un carré : quatre fois le côté. Et pour les autres quadrilatères, j'ajoute les quatre côtés ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 175 — `perimetre_polygone` — « Calculer le périmètre d'un polygone »

### Paysage (≈ 1 min 30) — « Le kiosque du ferronnier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forge aux étincelles orange ; Bertrand, tablier de cuir et lunettes, martèle une barre de fer ; dehors, un kiosque à musique à six côtés. | Salut ! Bertrand est ferronnier : il chauffe et tord le fer pour faire des grilles, des portails et des rambardes. |
| 01-kiosque | Le kiosque vu de haut : un hexagone ; « 3 m » sur un côté ; les 6 côtés égaux s'éclairent un à un. | Il pose une rambarde autour du kiosque. Le kiosque a six côtés égaux, de trois mètres chacun. |
| 02-calcul | « 3 + 3 + 3 + 3 + 3 + 3 = 18 m » ; puis « 6 × 3 = 18 m ». | J'ajoute les six côtés : trois, plus trois… dix-huit mètres. Plus vite : six fois trois, dix-huit mètres ! |
| 03-polygone | « polygone = figure à plusieurs côtés droits » ; un triangle, un carré, un hexagone ; « je compte les côtés ». | Une figure fermée à côtés droits, c'est un polygone. Pour son périmètre, je compte bien ses côtés, et je les ajoute tous. |
| 04-question | Une fontaine à 5 côtés égaux : « 4 m » sur chaque côté. Choix A « 16 m », B « 20 m », C « 9 m ». | Question ! Une fontaine a cinq côtés égaux, de quatre mètres chacun. Combien de mètres de grille ? A : seize mètres. B : vingt mètres. C : neuf mètres. Mets pause, et choisis ! |
| 04b-reponse | Les 5 côtés comptés « 1, 2, 3, 4, 5 » ; « 5 × 4 = 20 m » ; sous A « 4 côtés seulement » ; sous C « 5 + 4 » ; le choix B s'éclaire. | Réponse B ! Cinq côtés de quatre mètres : cinq fois quatre, vingt mètres. A ne compte que quatre côtés, comme un carré. Et C ajoute cinq et quatre, au lieu de multiplier. |
| 05-question | Un balcon en L vu de haut ; ses 6 côtés au mot : « 8 m », « 2 m », « 5 m », « 3 m », « 3 m », « 5 m ». Choix A « 26 m », B « 40 m », C « 21 m ». | Question ! Le balcon a la forme d'un L, avec six côtés : huit, deux, cinq, trois, trois et cinq mètres. Combien de mètres de rambarde tout autour ? A : vingt-six mètres. B : quarante mètres. C : vingt et un mètres. Mets pause, et choisis ! |
| 05b-reponse | Les 6 côtés s'éclairent et se comptent : « 8 + 2 + 5 + 3 + 3 + 5 = 26 m » ; sous B « 8 × 5 : une aire » ; sous C « un côté de 5 oublié » ; le choix A s'éclaire. | Réponse A ! Huit, plus deux, plus cinq, plus trois, plus trois, plus cinq : vingt-six mètres. B multiplie huit par cinq : c'est une aire, pas un tour. Et C oublie un côté de cinq mètres. |
| 06-appris | « Ce que tu as appris » ; « 1. je compte les côtés » ; « 2. je les ajoute tous » ; « 3. côtés égaux : nombre de côtés × le côté ». | Pour le périmètre d'un polygone, je compte ses côtés, puis je les ajoute tous. Et si les côtés sont égaux : nombre de côtés fois la longueur d'un côté ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 176 — `perimetre_defi` — « Le grand défi du périmètre » (ceinture jaune)

### Paysage (≈ 1 min 30) — « L'enclos de la bergère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une prairie en pente ; Amélie, bâton de berger et chien à ses pieds, déroule du grillage ; ses moutons attendent. | Salut ! Amélie est bergère : elle garde ses moutons, les mène aux prés, et elle les protège la nuit. |
| 01-defi | « Le grand défi du périmètre ! » ; un rouleau « 40 m de grillage » ; un enclos rectangle « 12 m de long », « largeur ? ». | C'est le grand défi du périmètre ! Amélie a quarante mètres de grillage. Elle fait un enclos rectangle de douze mètres de long, et elle veut utiliser tout le grillage. Quelle largeur ? |
| 02-moitie | Le tour se coupe en deux moitiés égales : « 40 ÷ 2 = 20 m » ; « une longueur + une largeur = 20 m ». | Le tour d'un rectangle, c'est deux fois une longueur plus une largeur. Donc une longueur plus une largeur : quarante divisé par deux, vingt mètres. |
| 03-largeur | « 20 − 12 = 8 m » ; vérification « 12 + 8 + 12 + 8 = 40 ». | Vingt moins douze : huit mètres de large. Je vérifie : douze, plus huit, plus douze, plus huit, quarante. Tout le grillage ! |
| 04-question | Un rouleau « 30 m » ; un enclos rectangle « 10 m de long », « largeur ? ». Choix A « 15 m », B « 20 m », C « 5 m ». | Question ! Avec trente mètres de grillage, Amélie fait un enclos rectangle de dix mètres de long. Quelle largeur ? A : quinze mètres. B : vingt mètres. C : cinq mètres. Mets pause, et choisis ! |
| 04b-reponse | « 30 ÷ 2 = 15 » ; « 15 − 10 = 5 m » ; sous A « la moitié du tour » ; sous B « 30 − 10 » ; le choix C s'éclaire. | Réponse C ! Trente divisé par deux, quinze : une longueur plus une largeur. Quinze moins dix : cinq mètres. A s'arrête à la moitié du tour. Et B enlève une seule longueur au tour entier. |
| 05-question | Un enclos carré pour les agneaux, collé au mur de la bergerie ; « côté : 6 m » ; le grillage seulement sur 3 côtés. Choix A « 18 m », B « 24 m », C « 12 m ». | Question ! Pour ses agneaux, Amélie fait un enclos carré de six mètres de côté, collé contre le mur de la bergerie. Le mur fait un côté. Combien de mètres de grillage ? A : dix-huit mètres. B : vingt-quatre mètres. C : douze mètres. Mets pause, et choisis ! |
| 05b-reponse | Le mur reste gris ; les 3 côtés grillagés s'éclairent : « 3 × 6 = 18 m » ; sous B « le mur compté » ; sous C « 2 côtés » ; le choix A s'éclaire. | Réponse A ! Le mur fait déjà un côté : il reste trois côtés de six mètres. Trois fois six : dix-huit mètres. B met du grillage contre le mur aussi. Et C oublie un côté. |
| 06-appris | « Ce que tu as appris » ; « 1. rectangle : longueur + largeur = la moitié du tour » ; « 2. je retrouve un côté en soustrayant » ; « 3. un mur : un côté de moins à fermer ». | La moitié du tour d'un rectangle, c'est une longueur plus une largeur. Pour retrouver un côté, je soustrais. Et un mur fait déjà un côté : je ne le compte pas ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 177 — `aire_comprendre` — « Comprendre l'aire »

### Paysage (≈ 1 min 30) — « La mosaïque du mosaïste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de petits carreaux de couleur dans des boîtes ; Lucien, genoux sur un coussin, colle des carreaux sur une table ronde. | Salut ! Lucien est mosaïste : il assemble des milliers de petits carreaux pour faire des images. |
| 01-mosaique | Une mosaïque rectangle, quadrillée : 5 rangées de 6 carreaux, au mot. | Sa mosaïque fait cinq rangées de six carreaux. Quelle place couvre-t-elle ? |
| 02-compter | Les rangées s'éclairent une à une : « 6, 12, 18, 24, 30 » ; « 5 × 6 = 30 carreaux ». | Je compte par rangées : six, douze, dix-huit, vingt-quatre, trente. Cinq fois six : trente carreaux. |
| 03-mot | « L'aire = la place à l'intérieur » ; l'intérieur se colore, le bord reste fin. | La place que couvre une surface, c'est son aire. On la mesure en comptant les carreaux qui la couvrent. Le périmètre, lui, c'est seulement le tour. |
| 04-question | Une mosaïque de 4 rangées de 7 carreaux. Choix A « 28 carreaux », B « 11 carreaux », C « 22 carreaux ». | Question ! Une mosaïque fait quatre rangées de sept carreaux. Quelle est son aire ? A : vingt-huit carreaux. B : onze carreaux. C : vingt-deux carreaux. Mets pause, et choisis ! |
| 04b-reponse | Les rangées s'éclairent : « 4 × 7 = 28 » ; sous B « 4 + 7 » ; sous C « le tour : 7 + 4 + 7 + 4 » ; le choix A s'éclaire. | Réponse A ! Quatre rangées de sept : vingt-huit carreaux. B ajoute quatre et sept. Et C compte les côtés de carreaux tout autour : c'est le périmètre, pas l'aire. |
| 05-question | Deux motifs : un poisson « 12 carreaux entiers et 4 demi-carreaux », un soleil plus haut « 13 carreaux entiers », au mot. Choix A « le soleil », B « le poisson », C « pareil ». | Question ! Le poisson a douze carreaux entiers et quatre demi-carreaux. Le soleil, plus haut, a treize carreaux entiers. Lequel a la plus grande aire ? A : le soleil. B : le poisson. C : les deux, pareil. Mets pause, et choisis ! |
| 05b-reponse | Les demi-carreaux du poisson se rassemblent deux par deux : « 4 demis = 2 carreaux » ; « 12 + 2 = 14 » ; « 14 > 13 » ; sous A « demis oubliés » ; sous C « 4 demis comptés pour 1 » ; le choix B s'éclaire. | Réponse B ! Deux demi-carreaux font un carreau : quatre demis, deux carreaux. Douze plus deux : quatorze. Quatorze, c'est plus que treize. A oublie les demi-carreaux. Et C compte les quatre demis comme un seul carreau. |
| 06-appris | « Ce que tu as appris » ; « 1. aire = place à l'intérieur » ; « 2. je compte les carreaux : rangées × carreaux par rangée » ; « 3. 2 demi-carreaux = 1 carreau ». | L'aire, c'est la place à l'intérieur d'une figure. Je compte les carreaux qui la couvrent : rangées fois carreaux par rangée. Et deux demi-carreaux font un carreau entier ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 178 — `aire_unites` — « Connaître les unités d'aire »

### Paysage (≈ 1 min 30) — « Le plan de l'urbaniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un bureau lumineux ; Noémie, lunettes sur le front, dessine le plan d'une ville sur une grande table ; des maquettes de maisons autour. | Salut ! Noémie est urbaniste : elle dessine les villes, et elle décide où mettre les rues, les parcs et les écoles. |
| 01-cm2 | Un petit carré « 1 cm » de côté sur un ongle : « 1 cm² », au mot. | Sur son plan, tout a une aire. Un carré de un centimètre de côté, grand comme un ongle : un centimètre carré. |
| 02-m2 | Un carré « 1 m » de côté tracé à la craie sur le sol, Ti Margo assis dedans : « 1 m² ». | Un carré de un mètre de côté, juste la place pour s'asseoir : un mètre carré. |
| 03-km2 | Vu d'avion, un carré « 1 km » de côté sur tout un quartier : « 1 km² ». | Et un carré de un kilomètre de côté, tout un quartier : un kilomètre carré. Plus la surface est grande, plus l'unité est grande. |
| 04-question | Toute la ville sur le plan. « La ville couvre environ 20… ». Choix A « m² », B « km² », C « cm² ». | Question ! Toute la ville de Noémie couvre environ vingt… A : mètres carrés. B : kilomètres carrés. C : centimètres carrés. Mets pause, et choisis ! |
| 04b-reponse | 20 carrés « 1 km² » se posent sur la ville ; sous A « 20 m² : une chambre » ; sous C « 20 cm² : une carte à jouer » ; le choix B s'éclaire. | Réponse B ! Vingt kilomètres carrés : vingt quartiers. A, vingt mètres carrés, c'est une chambre. Et C, vingt centimètres carrés, c'est à peine une carte à jouer ! |
| 05-question | Une place de parking peinte au sol. « environ 12… ». Choix A « km² », B « cm² », C « m² ». | Question ! Une place de parking, sur le plan, couvre environ douze… A : kilomètres carrés. B : centimètres carrés. C : mètres carrés. Mets pause, et choisis ! |
| 05b-reponse | La place se couvre de 12 carrés « 1 m² » ; sous A « plus grand qu'un quartier » ; sous B « grand comme un timbre » ; le choix C s'éclaire. | Réponse C ! Douze mètres carrés : juste la place d'une voiture. A, ce serait plus grand que douze quartiers. Et B, douze centimètres carrés, c'est grand comme un timbre ! |
| 06-appris | « Ce que tu as appris » ; « 1. cm² : un ongle » ; « 2. m² : de quoi s'asseoir » ; « 3. km² : un quartier ». | Un centimètre carré, c'est un ongle. Un mètre carré, de quoi s'asseoir. Un kilomètre carré, un quartier. Je choisis l'unité qui va avec la taille de la surface ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 179 — `aire_convertir_unites` — « Convertir des unités d'aire »

### Paysage (≈ 1 min 30) — « Les vitres du vitrier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier aux plaques de verre posées debout ; Valentin, gants et ventouse, soulève une grande vitre ; un coupe-verre sur l'établi. | Salut ! Valentin est vitrier : il découpe et pose les vitres des fenêtres, des portes et des vitrines. |
| 01-m2 | Une vitre carrée « 1 m » de côté, quadrillée en 10 rangées de 10 carrés « 1 dm » ; « 1 m² = 100 dm² ». | Une vitre de un mètre de côté. Un mètre, c'est dix décimètres : dix rangées de dix petits carrés. Cent décimètres carrés ! |
| 02-dm2 | Un petit carré « 1 dm » se quadrille en 10 × 10 : « 1 dm² = 100 cm² ». | Et un décimètre carré, c'est dix rangées de dix centimètres carrés : cent centimètres carrés. |
| 03-regle | « m² → dm² : × 100 » ; « dm² → cm² : × 100 » ; « dans l'autre sens : ÷ 100 ». | Pour les aires, on passe d'une unité à la suivante en multipliant par cent, pas par dix. Et dans l'autre sens, je divise par cent. |
| 04-question | Une grande baie vitrée « 3 m² = ? dm² ». Choix A « 30 dm² », B « 3 000 dm² », C « 300 dm² ». | Question ! Une baie vitrée couvre trois mètres carrés. Combien de décimètres carrés ? A : trente décimètres carrés. B : trois mille décimètres carrés. C : trois cents décimètres carrés. Mets pause, et choisis ! |
| 04b-reponse | 3 grands carrés, chacun « 100 dm² » ; « 3 × 100 = 300 dm² » ; sous A « × 10 » ; sous B « × 1 000 » ; le choix C s'éclaire. | Réponse C ! Un mètre carré, cent décimètres carrés : trois fois cent, trois cents. A multiplie par dix, comme pour les longueurs. Et B multiplie par mille. |
| 05-question | Un petit carreau de porte « 500 cm² = ? dm² ». Choix A « 5 dm² », B « 50 000 dm² », C « 50 dm² ». | Question ! Un carreau de porte couvre cinq cents centimètres carrés. Combien de décimètres carrés ? A : cinq décimètres carrés. B : cinquante mille décimètres carrés. C : cinquante décimètres carrés. Mets pause, et choisis ! |
| 05b-reponse | Les 500 petits carrés se rangent par paquets de 100 : 5 paquets ; « 500 ÷ 100 = 5 dm² » ; sous B « × au lieu de ÷ » ; sous C « ÷ 10 » ; le choix A s'éclaire. | Réponse A ! Cent centimètres carrés font un décimètre carré : cinq cents divisé par cent, cinq. B multiplie au lieu de diviser. Et C divise par dix seulement. |
| 06-appris | « Ce que tu as appris » ; « 1. 1 m² = 100 dm² » ; « 2. 1 dm² = 100 cm² » ; « 3. aires : × 100 ou ÷ 100 ». | Un mètre carré, c'est cent décimètres carrés. Un décimètre carré, cent centimètres carrés. Pour les aires, je multiplie ou je divise par cent, jamais par dix ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 180 — `aire_carre_rectangle` — « Calculer l'aire d'un carré ou d'un rectangle »

### Paysage (≈ 1 min 30) — « Le parquet du parqueteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pièce vide qui sent le bois ; Samuel, genouillères et maillet, emboîte des lames de parquet ; des paquets de lames empilés. | Salut ! Samuel est parqueteur : il pose les parquets en bois, et il les ponce pour qu'ils brillent. |
| 01-chambre | Une chambre rectangle vue de haut : « 4 m » de long, « 3 m » de large, au mot. | Il parquette une chambre de quatre mètres de long et trois mètres de large. Combien de mètres carrés de parquet ? |
| 02-rangees | La chambre se quadrille en carrés « 1 m² » : 3 rangées de 4 ; « 4 × 3 = 12 m² ». | Je la découpe en carrés de un mètre de côté : trois rangées de quatre. Quatre fois trois : douze mètres carrés. |
| 03-formule | « rectangle : longueur × largeur » ; « carré : côté × côté ». | L'aire d'un rectangle : longueur fois largeur. Et pour un carré, côté fois côté. Le résultat est en mètres carrés. |
| 04-question | Un salon carré « 5 m de côté ». Choix A « 25 m² », B « 10 m² », C « 20 m² ». | Question ! Samuel parquette un salon carré de cinq mètres de côté. Quelle est son aire ? A : vingt-cinq mètres carrés. B : dix mètres carrés. C : vingt mètres carrés. Mets pause, et choisis ! |
| 04b-reponse | Le salon se quadrille : 5 rangées de 5 ; « 5 × 5 = 25 m² » ; sous B « 5 + 5 » ; sous C « 4 × 5 : le tour » ; le choix A s'éclaire. | Réponse A ! Cinq rangées de cinq : vingt-cinq mètres carrés. B ajoute cinq et cinq. Et C calcule le tour du salon, vingt mètres : c'est le périmètre. |
| 05-question | Un couloir « 6 m » sur « 1,5 m ». Choix A « 7,5 m² », B « 9 m² », C « 6,5 m² ». | Question ! Un couloir mesure six mètres de long et un virgule cinq mètre de large. Quelle est son aire ? A : sept virgule cinq mètres carrés. B : neuf mètres carrés. C : six virgule cinq mètres carrés. Mets pause, et choisis ! |
| 05b-reponse | « 6 × 1 = 6 » ; « 6 × 0,5 = 3 » ; « 6 + 3 = 9 m² » ; sous A « 6 + 1,5 » ; sous C « 6 × 1, puis + 0,5 » ; le choix B s'éclaire. | Réponse B ! Six fois un, six. Six fois une moitié, trois. Six plus trois : neuf mètres carrés. A ajoute au lieu de multiplier. Et C multiplie le un, mais oublie de multiplier la moitié. |
| 06-appris | « Ce que tu as appris » ; « 1. rectangle : longueur × largeur » ; « 2. carré : côté × côté » ; « 3. mêmes unités, résultat en m² ». | L'aire d'un rectangle, c'est longueur fois largeur ; celle d'un carré, côté fois côté. Les deux côtés dans la même unité, et le résultat en unité carrée ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 181 — `aire_triangle_rectangle` — « Calculer l'aire d'un triangle rectangle »

### Paysage (≈ 1 min 30) — « Les voiles de la voilière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand atelier au bord de l'eau ; Agnès, aiguille et paume de cuir, coud une voile blanche étalée sur le sol. | Salut ! Agnès est voilière : elle dessine, coupe et coud les voiles des bateaux. |
| 01-voile | Une voile en triangle à angle droit ; le petit carré de l'angle droit ; « 4 m » et « 3 m » sur les côtés de l'angle droit, au mot. | Cette voile est un triangle rectangle : elle a un angle droit. Les deux côtés de l'angle droit mesurent quatre mètres et trois mètres. |
| 02-moitie | Un rectangle « 4 m × 3 m » se dessine autour ; la diagonale le coupe en deux triangles égaux ; « 4 × 3 = 12 m² » ; « 12 ÷ 2 = 6 m² ». | Je dessine le rectangle autour : quatre fois trois, douze mètres carrés. La voile en est exactement la moitié : douze divisé par deux, six mètres carrés. |
| 03-regle | « triangle rectangle : (côté × côté de l'angle droit) ÷ 2 ». | L'aire d'un triangle rectangle : je multiplie les deux côtés de l'angle droit, puis je divise par deux. |
| 04-question | Une petite voile triangle rectangle : « 6 m » et « 2 m » sur les côtés de l'angle droit. Choix A « 12 m² », B « 6 m² », C « 8 m² ». | Question ! Les côtés de l'angle droit d'une voile mesurent six mètres et deux mètres. Quelle est son aire ? A : douze mètres carrés. B : six mètres carrés. C : huit mètres carrés. Mets pause, et choisis ! |
| 04b-reponse | Le rectangle autour : « 6 × 2 = 12 » ; « 12 ÷ 2 = 6 m² » ; sous A « la moitié oubliée » ; sous C « 6 + 2 » ; le choix B s'éclaire. | Réponse B ! Six fois deux, douze : c'est le rectangle. La voile en est la moitié : six mètres carrés. A oublie de diviser par deux. Et C ajoute au lieu de multiplier. |
| 05-question | Une grande voile : « 5 m » et « 4 m » sur les côtés de l'angle droit, « 6,4 m » sur le grand côté penché, au mot. Choix A « 16 m² », B « 20 m² », C « 10 m² ». | Question ! Les côtés de l'angle droit mesurent cinq mètres et quatre mètres ; le grand côté penché, six virgule quatre mètres. Quelle est l'aire de la voile ? A : seize mètres carrés. B : vingt mètres carrés. C : dix mètres carrés. Mets pause, et choisis ! |
| 05b-reponse | Le rectangle « 5 × 4 » autour, le côté penché grisé ; « 5 × 4 = 20 » ; « 20 ÷ 2 = 10 m² » ; sous A « le côté penché pris » ; sous B « pas ÷ 2 » ; le choix C s'éclaire. | Réponse C ! Je prends les deux côtés de l'angle droit : cinq fois quatre, vingt, divisé par deux, dix mètres carrés. A utilise le grand côté penché : il ne sert pas. Et B oublie de diviser par deux. |
| 06-appris | « Ce que tu as appris » ; « 1. le triangle rectangle = la moitié d'un rectangle » ; « 2. côté × côté de l'angle droit, ÷ 2 » ; « 3. le côté penché ne sert pas ». | Un triangle rectangle, c'est la moitié d'un rectangle. Son aire : les deux côtés de l'angle droit multipliés, puis divisés par deux. Et le grand côté penché ne sert pas ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 182 — `aire_composer` — « Calculer l'aire d'une figure composée »

### Paysage (≈ 1 min 30) — « Le bureau de l'ébéniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de copeaux ; Firmin, crayon de menuisier sur l'oreille, ponce un grand plateau de bois en forme de L. | Salut ! Firmin est ébéniste : il fabrique de beaux meubles en bois, des tables, des bureaux et des armoires. |
| 01-plateau | Le plateau en L vu de haut ; il se coupe d'un trait en deux rectangles : « 8 dm × 3 dm » et « 4 dm × 3 dm », au mot. | Il doit vernir ce bureau en L. Pour son aire, je le coupe en deux rectangles : huit décimètres sur trois, et quatre décimètres sur trois. |
| 02-ajouter | « 8 × 3 = 24 dm² » ; « 4 × 3 = 12 dm² » ; « 24 + 12 = 36 dm² ». | Le premier : huit fois trois, vingt-quatre décimètres carrés. Le second : quatre fois trois, douze. J'ajoute : trente-six décimètres carrés de vernis. |
| 03-methode | « 1. je découpe en figures connues » ; « 2. je calcule chaque aire » ; « 3. j'ajoute ». | Une figure composée se découpe en figures que je connais. Je calcule l'aire de chaque morceau, puis j'ajoute. |
| 04-question | Une étagère en L : deux rectangles « 5 dm × 2 dm » et « 3 dm × 2 dm ». Choix A « 12 dm² », B « 30 dm² », C « 16 dm² ». | Question ! Une étagère en L est faite de deux rectangles : cinq décimètres sur deux, et trois décimètres sur deux. Quelle est son aire ? A : douze décimètres carrés. B : trente décimètres carrés. C : seize décimètres carrés. Mets pause, et choisis ! |
| 04b-reponse | « 5 × 2 = 10 » ; « 3 × 2 = 6 » ; « 10 + 6 = 16 dm² » ; sous A « 5 + 2 + 3 + 2 » ; sous B « 5 × 2 × 3 » ; le choix C s'éclaire. | Réponse C ! Cinq fois deux, dix. Trois fois deux, six. Dix plus six : seize décimètres carrés. A ajoute toutes les longueurs. Et B multiplie tout ensemble. |
| 05-question | Une table : un rectangle « 6 dm × 4 dm » et, au bout, un triangle rectangle « 4 dm » et « 3 dm » sur les côtés de l'angle droit. Choix A « 30 dm² », B « 36 dm² », C « 24 dm² ». | Question ! Une table est faite d'un rectangle de six décimètres sur quatre, et, au bout, d'un triangle rectangle dont les côtés de l'angle droit mesurent quatre et trois décimètres. Quelle est son aire ? A : trente décimètres carrés. B : trente-six décimètres carrés. C : vingt-quatre décimètres carrés. Mets pause, et choisis ! |
| 05b-reponse | « rectangle : 6 × 4 = 24 » ; « triangle : 4 × 3 = 12, ÷ 2 = 6 » ; « 24 + 6 = 30 dm² » ; sous B « triangle pas ÷ 2 » ; sous C « triangle oublié » ; le choix A s'éclaire. | Réponse A ! Le rectangle : six fois quatre, vingt-quatre. Le triangle : quatre fois trois, douze, divisé par deux, six. Vingt-quatre plus six : trente décimètres carrés. B oublie de diviser le triangle par deux. Et C oublie le triangle. |
| 06-appris | « Ce que tu as appris » ; « 1. je découpe en rectangles et triangles » ; « 2. une aire par morceau » ; « 3. j'ajoute les morceaux ». | Pour l'aire d'une figure composée, je la découpe en rectangles et en triangles. Je calcule l'aire de chaque morceau, puis j'ajoute tous les morceaux ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## 183 — `aire_defi` — « Le grand défi des aires » (ceinture jaune)

### Paysage (≈ 1 min 30) — « Le toit de l'installatrice de panneaux solaires »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un toit plat sous le grand soleil ; Coralie, harnais et casque, visse un panneau solaire bleu ; d'autres panneaux attendent, empilés. | Salut ! Coralie est installatrice de panneaux solaires : elle pose sur les toits des panneaux qui font de l'électricité avec le soleil. |
| 01-defi | « Le grand défi des aires ! » ; un toit rectangle « 8 m × 5 m » ; un panneau « 2 m² », au mot. | C'est le grand défi des aires ! Le toit mesure huit mètres sur cinq. Chaque panneau couvre deux mètres carrés. Combien de panneaux peut-elle poser ? |
| 02-aire | « 8 × 5 = 40 m² » ; le toit se colore. | D'abord, l'aire du toit : huit fois cinq, quarante mètres carrés. |
| 03-panneaux | Les panneaux se posent deux mètres carrés par deux : « 40 ÷ 2 = 20 panneaux ». | Chaque panneau prend deux mètres carrés : quarante divisé par deux, vingt panneaux. |
| 04-question | Un toit « 6 m × 4 m » ; un panneau « 2 m² ». Choix A « 20 », B « 12 », C « 24 ». | Question ! Un toit de six mètres sur quatre, des panneaux de deux mètres carrés. Combien de panneaux ? A : vingt. B : douze. C : vingt-quatre. Mets pause, et choisis ! |
| 04b-reponse | « 6 × 4 = 24 m² » ; « 24 ÷ 2 = 12 » ; sous A « le tour du toit » ; sous C « l'aire, pas encore ÷ 2 » ; le choix B s'éclaire. | Réponse B ! Six fois quatre : vingt-quatre mètres carrés. Divisé par deux : douze panneaux. A calcule le tour du toit, vingt mètres. Et C s'arrête à l'aire, sans diviser par deux. |
| 05-question | Deux toits : un carré « 6 m de côté », un rectangle « 9 m × 3 m » ; « même tour : 24 m », au mot. Choix A « le carré », B « le rectangle », C « pareil ». | Question ! Deux toits ont le même tour, vingt-quatre mètres : un carré de six mètres de côté, et un rectangle de neuf mètres sur trois. Lequel peut porter le plus de panneaux ? A : le carré. B : le rectangle. C : les deux, pareil. Mets pause, et choisis ! |
| 05b-reponse | « carré : 6 × 6 = 36 m² » ; « rectangle : 9 × 3 = 27 m² » ; « 36 > 27 » ; le choix A s'éclaire. | Réponse A ! Le carré : six fois six, trente-six mètres carrés. Le rectangle : neuf fois trois, vingt-sept. Le carré a plus de place. B se fie au côté le plus long. Et C croit qu'un même tour donne la même aire : c'est faux ! |
| 06-appris | « Ce que tu as appris » ; « 1. l'aire d'abord » ; « 2. aire ÷ aire d'un objet = nombre d'objets » ; « 3. même périmètre ≠ même aire ». | Pour un défi d'aires, je calcule d'abord l'aire. Je divise par l'aire d'un objet pour savoir combien en poser. Et attention : deux figures au même périmètre n'ont pas toujours la même aire ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
