# Ti Margo CM1 « Manim → dessin animé », lot 3 : tableaux et graphiques (n° 134 à 141), 25/12/2026

Scripts écrits par la mère CM1 (notes : side-session-notes/local_eff2fd92…/cm1-67/SCRIPTS-cm1.md, règles en tête). « Oui, je valide » de Frédéric le 25/12, sans retouche. JSON, WAV (Julie, débit −6) et instants faits le 25/12 (« sept . », « cent . », « pas . » et les lettres seules suivies d'un point reçoivent une espace dans les JSON).

Séries prévues : `margo-tg-cm1` (shorts) et `margo-tg-cm1-paysage` (libres le 25/12). Ceinture blanche ; jaune pour les défis n° 137 et 141.
Métiers jamais pris (grep du 25/12, 0 occurrence) : garde-pêche, lombricultrice, monteuse d'ascenseurs, accordeur de pianos,
peintre en décors, carillonneur, staffeur, perruquière. 4 femmes, 4 hommes. Aucune touche réunionnaise.
Périmètre (banques `tableaux.bank.ts`, `graphiques.bank.ts`) : lire une case en croisant ligne et colonne ; total = j'additionne ; case qui
manque = je complète jusqu'au total ; le plus, le moins, combien de plus (soustraction) ; diagramme en barres : je lis l'axe (de 1 en 1 ou de
2 en 2), je pars du haut de la barre jusqu'à l'axe ; une barre monte jusqu'au nombre du tableau, ni plus ni moins.
Pièges : la ligne ou la colonne voisine ; le total pris pour la différence ; ajouter au total au lieu de compléter ; compter les traits au lieu
de lire les nombres de l'axe ; une seule barre lue ; un seul match regardé.
24 questions : 8 A, 8 B, 8 C ; A, B, C une fois par épisode.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (P Q1, Q2 · S) | YouTube |
|---|---|---|---|---|---|---|
| 134 | `tableau_lire` | tableau-lire | Le carnet du garde-pêche | Les oiseaux de la mangeoire | B, C · A | 14/05/2029 |
| 135 | `tableau_completer` | tableau-completer | Les bacs de la lombricultrice | Les œufs des poules | C, A · B | 15/05/2029 |
| 136 | `tableau_interpreter` | tableau-interpreter | Les pannes de la monteuse d'ascenseurs | Les buts du tournoi de handball | A, B · C | 16/05/2029 |
| 137 | `tableau_defi` | tableau-defi | Les pianos de l'accordeur | Les kilomètres à vélo | B, A · C | 17/05/2029 |
| 138 | `graphique_lire` | graphique-lire | Les pots de la peintre en décors | Les animaux de la mare | C, B · A | 18/05/2029 |
| 139 | `graphique_completer` | graphique-completer | Les concerts du carillonneur | Les sauts des dauphins | A, C · B | 19/05/2029 |
| 140 | `graphique_interpreter` | graphique-interpreter | Les moulures du staffeur | Les fruits des singes | B, C · A | 20/05/2029 |
| 141 | `graphique_defi` | graphique-defi | Les perruques de la perruquière | Les longueurs de piscine | C, A · B | 21/05/2029 |

---

## 134 — `tableau_lire` — « Lire un tableau »

### Paysage (≈ 1 min 30) — « Le carnet du garde-pêche »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Au bord d'une rivière ; Lucien, gilet vert et bottes, compte les poissons d'une nasse avant de les relâcher ; un héron sur une pierre. | Salut ! Lucien est garde-pêche : il surveille les rivières, et il compte les poissons pour savoir s'ils vont bien. Il note tout dans un tableau. |
| 01-colonnes | Un grand tableau vide : colonnes « truites », « carpes », « brochets » ; lignes « lundi », « mardi ». | En haut, les colonnes : truites, carpes, brochets. À gauche, les lignes : lundi et mardi. |
| 02-remplir | Les cases se remplissent : lundi « 14 », « 9 », « 3 » ; mardi « 11 », « 16 », « 5 ». | Lundi : quatorze truites, neuf carpes, trois brochets. Mardi : onze truites, seize carpes, cinq brochets. |
| 03-croiser | La colonne « carpes » s'allume, puis la ligne « mardi » ; la case « 16 » brille. | Combien de carpes mardi ? Je suis la colonne des carpes, et la ligne de mardi. Là où elles se croisent : seize. |
| 04-question | Le tableau ; « brochets, lundi : ? ». Choix A « 5 », B « 3 », C « 9 ». | Question ! Combien de brochets Lucien a-t-il comptés lundi ? A : cinq. B : trois. C : neuf. Mets pause, et choisis ! |
| 04b-reponse | Colonne « brochets » et ligne « lundi » : la case « 3 » brille ; sous A : « la ligne de mardi » ; sous C : « la colonne des carpes » ; le choix B s'éclaire. | Réponse B ! La colonne des brochets, la ligne de lundi : trois. A lit la ligne de mardi, et C lit la colonne des carpes. |
| 05-question | La case « 11 » entourée ; « quel poisson ? quel jour ? ». Choix A « carpes, lundi », B « truites, lundi », C « truites, mardi ». | Question ! Dans quelle case lit-on onze ? A : carpes, lundi. B : truites, lundi. C : truites, mardi. Mets pause, et choisis ! |
| 05b-reponse | Depuis « 11 », flèche vers le haut : « truites » ; vers la gauche : « mardi » ; sous A : « 9 » ; sous B : « 14 » ; le choix C s'éclaire. | Réponse C ! Depuis la case onze, je monte : truites. Je vais à gauche : mardi. Lundi, il y avait neuf carpes, et quatorze truites. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je choisis la colonne » ; « 2. je choisis la ligne » ; « 3. la réponse est dans la case où elles se croisent ». | Pour lire un tableau, je choisis la bonne colonne, puis la bonne ligne. La réponse est dans la case où elles se croisent. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les oiseaux de la mangeoire »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin enneigé ; Ti Margo, jumelles au cou, note les oiseaux d'une mangeoire. | Salut ! Je compte les oiseaux de ma mangeoire, le matin et le soir. |
| 01-question | Tableau : colonnes « mésanges », « moineaux » ; matin « 7 », « 12 » ; soir « 4 », « 8 ». Choix A « 8 », B « 12 », C « 4 ». | Question ! Le matin : sept mésanges et douze moineaux. Le soir : quatre mésanges et huit moineaux. Combien de moineaux le soir ? A : huit. B : douze. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | Colonne « moineaux », ligne « soir » : « 8 » ; sous B : « le matin » ; sous C : « les mésanges » ; le choix A s'éclaire. | Réponse A ! La colonne des moineaux, la ligne du soir : huit. B lit la ligne du matin, et C lit la colonne des mésanges. Cui-cui ! |
| 02-commentaire | Le tableau ; « les mésanges, le matin ? ». | À toi : dans quelle case lis-tu le nombre de mésanges du matin ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 135 — `tableau_completer` — « Compléter un tableau »

### Paysage (≈ 1 min 30) — « Les bacs de la lombricultrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une serre ; Clarisse, gants et bottes, soulève une poignée de terre où se tortillent des vers ; une poule picore plus loin. | Salut ! Clarisse est lombricultrice : elle élève des vers de terre, qui transforment les épluchures en compost. Elle note le compost de chaque bac dans un tableau. |
| 01-tableau | Tableau : « bac 1 : 12 kg », « bac 2 : 15 kg », « bac 3 : ? », « total : ? ». | Bac un : douze kilos. Bac deux : quinze kilos. Le bac trois n'est pas encore pesé. |
| 02-total | « bac 3 : 9 kg » ; « total : 12 + 15 + 9 = 36 kg ». | Elle pèse le bac trois : neuf kilos. Pour la case du total, j'additionne : douze plus quinze plus neuf, trente-six kilos. |
| 03-manque | Un nouveau tableau, le total rempli, une case vide. | Parfois, c'est le total qu'on connaît, et c'est une case qui manque. |
| 04-question | « bac 1 : 14 kg », « bac 2 : 10 kg », « bac 3 : ? », « total : 40 kg ». Choix A « 24 », B « 64 », C « 16 ». | Question ! Cette semaine : bac un, quatorze kilos ; bac deux, dix kilos ; et le total fait quarante kilos. Combien pour le bac trois ? A : vingt-quatre. B : soixante-quatre. C : seize. Mets pause, et choisis ! |
| 04b-reponse | « 14 + 10 = 24 » ; « 40 − 24 = 16 » ; sous A : « les deux bacs seulement » ; sous B : « ajouté au total » ; le choix C s'éclaire. | Réponse C ! Quatorze plus dix, vingt-quatre. Pour aller jusqu'à quarante, il manque seize kilos. A s'arrête aux deux premiers bacs, et B ajoute au total au lieu de compléter. |
| 05-question | « bac 1 : 30 vers adultes, 20 bébés vers, total : ? ». Choix A « 50 », B « 10 », C « 40 ». | Question ! Dans le bac un : trente vers adultes et vingt bébés vers. Que mettre dans la case du total ? A : cinquante. B : dix. C : quarante. Mets pause, et choisis ! |
| 05b-reponse | « 30 + 20 = 50 » ; sous B : « 30 − 20 » ; sous C : « 20 + 20 » ; le choix A s'éclaire. | Réponse A ! Trente plus vingt : cinquante vers. B fait une soustraction, et C compte deux fois les bébés. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le total : j'additionne les cases » ; « 2. une case qui manque : je complète jusqu'au total » ; « 3. 40 − 24 = 16 ». | Pour la case du total, j'additionne. Pour une case qui manque, je complète jusqu'au total : de vingt-quatre à quarante, seize. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les œufs des poules »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un poulailler ; Ti Margo ramasse des œufs dans un panier ; trois poules caquettent. | Salut ! Chaque jour, je ramasse les œufs de mes poules, et je les note dans un tableau. |
| 01-question | Tableau : « lundi : 6 », « mardi : 5 », « mercredi : ? », « total : 18 ». Choix A « 11 », B « 7 », C « 29 ». | Question ! Lundi, six œufs ; mardi, cinq ; et en trois jours, dix-huit œufs. Combien mercredi ? A : onze. B : sept. C : vingt-neuf. Mets pause, et choisis ! |
| 01b-reponse | « 6 + 5 = 11 » ; « 18 − 11 = 7 » ; sous A : « lundi + mardi seulement » ; sous C : « ajouté au total » ; le choix B s'éclaire. | Réponse B ! Six plus cinq, onze. De onze à dix-huit, il manque sept œufs. A s'arrête à onze, et C ajoute au total. Cot cot ! |
| 02-commentaire | « jeudi : 8 » ; « en 4 jours : ? ». | À toi : jeudi, huit œufs de plus. Combien en quatre jours ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 136 — `tableau_interpreter` — « Interpréter un tableau »

### Paysage (≈ 1 min 30) — « Les pannes de la monteuse d'ascenseurs »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La salle des machines, en haut d'un immeuble ; Awa, casque et lampe frontale, resserre un câble d'ascenseur ; une tourterelle à la lucarne. | Salut ! Awa est monteuse d'ascenseurs : elle installe et répare les ascenseurs des immeubles. Elle note les pannes dans un tableau, pour savoir où aller en premier. |
| 01-tableau | Colonnes « janvier », « février » ; lignes « Les Tilleuls », « Le Phare », « Les Roses » ; janvier « 7 », « 3 », « 5 » ; février « 2 », « 4 », « 9 ». | En janvier : sept pannes aux Tilleuls, trois au Phare, cinq aux Roses. En février : deux aux Tilleuls, quatre au Phare, neuf aux Roses. |
| 02-le-plus | La colonne « février » s'allume ; « 9 » entouré : « Les Roses ». | En février, quel immeuble a eu le plus de pannes ? Je cherche le plus grand nombre de la colonne : neuf, aux Roses. |
| 03-evolution | « Les Roses : 5 → 9 : ça monte » ; « Les Tilleuls : 7 → 2 : ça baisse ». | Aux Roses, les pannes augmentent : de cinq à neuf. Aux Tilleuls, elles baissent : de sept à deux. Awa ira d'abord aux Roses ! |
| 04-question | « janvier : le moins de pannes ? ». Choix A « Le Phare », B « Les Tilleuls », C « Les Roses ». | Question ! En janvier, quel immeuble a eu le moins de pannes ? A : le Phare. B : les Tilleuls. C : les Roses. Mets pause, et choisis ! |
| 04b-reponse | Colonne « janvier » : « 3 » entouré ; sous B : « 7 : le plus » ; sous C : « 5 > 3 » ; le choix A s'éclaire. | Réponse A ! En janvier : trois pannes au Phare, c'est le plus petit nombre. Les Tilleuls en ont le plus, sept. Et les Roses, cinq : c'est plus que trois. |
| 05-question | « janvier + février : le plus de pannes ? ». Choix A « Les Tilleuls », B « Les Roses », C « Le Phare ». | Question ! Sur les deux mois ensemble, quel immeuble a eu le plus de pannes ? A : les Tilleuls. B : les Roses. C : le Phare. Mets pause, et choisis ! |
| 05b-reponse | « Tilleuls : 7 + 2 = 9 » ; « Phare : 3 + 4 = 7 » ; « Roses : 5 + 9 = 14 » ; sous A : « janvier seulement » ; sous C : « le moins » ; le choix B s'éclaire. | Réponse B ! J'additionne chaque ligne : les Tilleuls, sept plus deux, neuf ; le Phare, trois plus quatre, sept ; les Roses, cinq plus neuf, quatorze. A ne regarde que janvier, et le Phare a le moins de pannes. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. le plus, le moins : je cherche le plus grand, le plus petit nombre » ; « 2. je compare les mois : ça monte, ça baisse » ; « 3. en tout : j'additionne la ligne ». | Pour répondre, je cherche le plus grand ou le plus petit nombre. Je compare les mois, pour voir si ça monte ou si ça baisse. Et pour savoir combien en tout, j'additionne la ligne. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les buts du tournoi de handball »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase ; Ti Margo, arbitre de handball, devant le tableau des buts : colonnes « match 1 », « match 2 ». | Salut ! J'arbitre un tournoi de handball. Au tableau, les buts de chaque équipe sur deux matchs. |
| 01-question | « Bleus : 3, 4 » ; « Rouges : 6, 0 » ; « Verts : 2, 6 ». Choix A « les Rouges », B « les Bleus », C « les Verts ». | Question ! Les Bleus ont marqué trois puis quatre buts. Les Rouges, six puis zéro. Les Verts, deux puis six. Qui a marqué le plus en tout ? A : les Rouges. B : les Bleus. C : les Verts. Mets pause, et choisis ! |
| 01b-reponse | « 3 + 4 = 7 » ; « 6 + 0 = 6 » ; « 2 + 6 = 8 » ; sous A : « le match 1 seulement » ; le choix C s'éclaire. | Réponse C ! Les Verts : deux plus six, huit buts. Les Bleus en ont sept, et les Rouges six. A ne regarde que le premier match. Bravo les Verts ! |
| 02-commentaire | « le moins en tout ? ». | À toi : qui a marqué le moins de buts en tout ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 137 — `tableau_defi` — « Défi : les tableaux » (ceinture jaune)

### Paysage (≈ 1 min 30) — « Les pianos de l'accordeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon ; un piano droit ouvert ; Victor, diapason à la main, tourne une cheville ; un canari dans sa cage. | Salut ! Victor est accordeur de pianos : il règle les cordes, une par une, pour que chaque note sonne juste. Il note ses rendez-vous dans un tableau. |
| 01-tableau | Colonnes « lundi », « mardi », « mercredi », « jeudi » ; ligne « pianos : 3, 5, 4, 6 ». | Lundi, trois pianos. Mardi, cinq. Mercredi, quatre. Jeudi, six. |
| 02-total | « 3 + 5 + 4 + 6 = 18 ». | En tout, cette semaine : trois plus cinq plus quatre plus six, dix-huit pianos. |
| 03-ecart | « jeudi − lundi : 6 − 3 = 3 ». | Et jeudi, combien de plus que lundi ? Six moins trois : trois pianos de plus. |
| 04-question | Une 2e ligne « semaine 2 : 3, 4, 2, 5 » ; « semaine 1 : 18 » ; « combien de moins ? ». Choix A « 14 », B « 4 », C « 32 ». | Question ! La semaine suivante : trois pianos lundi, quatre mardi, deux mercredi, cinq jeudi. Combien de pianos de moins que la première semaine, qui en comptait dix-huit ? A : quatorze. B : quatre. C : trente-deux. Mets pause, et choisis ! |
| 04b-reponse | « 3 + 4 + 2 + 5 = 14 » ; « 18 − 14 = 4 » ; sous A : « le total, pas la différence » ; sous C : « 18 + 14 » ; le choix B s'éclaire. | Réponse B ! D'abord le total : trois plus quatre plus deux plus cinq, quatorze. Puis la différence : dix-huit moins quatorze, quatre pianos de moins. A s'arrête au total, et C additionne les deux semaines. |
| 05-question | « mercredi : 4 » ; « vendredi : 2 fois plus que mercredi ». Choix A « 8 », B « 2 », C « 6 ». | Question ! Vendredi, Victor accorde deux fois plus de pianos que mercredi. Combien ? A : huit. B : deux. C : six. Mets pause, et choisis ! |
| 05b-reponse | « mercredi : 4 » ; « 4 × 2 = 8 » ; sous B : « la moitié » ; sous C : « 4 + 2 » ; le choix A s'éclaire. | Réponse A ! Mercredi, quatre pianos. Deux fois plus : quatre fois deux, huit. B prend la moitié, et C ajoute deux. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je lis les cases utiles » ; « 2. je calcule : un total, une différence, un double » ; « 3. étape par étape ». | Pour un défi, je lis les cases utiles, puis je calcule, étape par étape : un total, une différence, un double. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les kilomètres à vélo »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une route de campagne ; Ti Margo à vélo, un compteur au guidon. | Salut ! Je note dans un tableau les kilomètres que je fais à vélo. |
| 01-question | « lundi : 12 km », « mardi : 8 km », « mercredi : 15 km ». Choix A « 23 », B « 35 », C « 7 ». | Question ! Lundi, douze kilomètres ; mardi, huit ; mercredi, quinze. Combien de kilomètres de plus mercredi que mardi ? A : vingt-trois. B : trente-cinq. C : sept. Mets pause, et choisis ! |
| 01b-reponse | « 15 − 8 = 7 » ; sous A : « 15 + 8 » ; sous B : « le total des 3 jours » ; le choix C s'éclaire. | Réponse C ! Quinze moins huit : sept kilomètres de plus. A additionne, et B fait le total des trois jours. Allez, on pédale ! |
| 02-commentaire | « en tout : ? ». | À toi : combien de kilomètres en tout, sur les trois jours ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 138 — `graphique_lire` — « Lire un graphique »

### Paysage (≈ 1 min 30) — « Les pots de la peintre en décors »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand atelier de théâtre ; Héloïse, salopette pleine de taches, peint un ciel sur une toile géante ; une perruche sur un escabeau. | Salut ! Héloïse est peintre en décors : elle peint les décors géants des spectacles. Elle compte ses pots de peinture dans un graphique. |
| 01-axe | Un diagramme en barres ; l'axe qui monte : « 0, 2, 4, 6, 8, 10, 12 » ; en bas : « bleu, vert, rouge, jaune ». | Sur l'axe qui monte, les nombres vont de deux en deux : zéro, deux, quatre, six, huit, dix, douze. En bas, les couleurs. |
| 02-lire | La barre bleue ; un trait part de son sommet jusqu'à l'axe : « 10 ». | Combien de pots bleus ? Je pars du haut de la barre, et je suis le trait jusqu'à l'axe : dix pots. |
| 03-entre | La barre verte s'arrête au milieu, entre « 6 » et « 8 » : « 7 ». | La barre verte s'arrête entre six et huit, juste au milieu : sept pots. |
| 04-question | La barre rouge (sommet à 4). Choix A « 2 », B « 6 », C « 4 ». | Question ! Combien de pots rouges ? A : deux. B : six. C : quatre. Mets pause, et choisis ! |
| 04b-reponse | Le trait du sommet de la barre rouge jusqu'à « 4 » ; sous A : « 2 traits comptés » ; sous B : « la graduation au-dessus » ; le choix C s'éclaire. | Réponse C ! Du haut de la barre rouge, je vais jusqu'à l'axe : quatre pots. A compte deux traits, sans lire les nombres. Et B lit la graduation au-dessus. |
| 05-question | La barre jaune (sommet à 12), la plus haute. Choix A « bleu », B « jaune », C « vert ». | Question ! De quelle couleur Héloïse a-t-elle le plus de pots ? A : bleu. B : jaune. C : vert. Mets pause, et choisis ! |
| 05b-reponse | La barre jaune brille : « 12 » ; sous A : « 10 < 12 » ; sous C : « 7 » ; le choix B s'éclaire. | Réponse B ! La barre la plus haute, c'est la jaune : douze pots. Le bleu en a dix, et le vert sept. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je lis les nombres de l'axe : ici de 2 en 2 » ; « 2. du haut de la barre, je vais jusqu'à l'axe » ; « 3. la plus haute : le plus grand nombre ». | Je lis d'abord les nombres de l'axe : ici, de deux en deux. Puis, du haut de la barre, je vais jusqu'à l'axe. La barre la plus haute, c'est le plus grand nombre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les animaux de la mare »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une mare ; Ti Margo, carnet en main ; un panneau avec un graphique en barres : « grenouilles », « canards », « libellules ». | Salut ! J'ai compté les animaux de la mare, et j'ai fait un graphique. |
| 01-question | L'axe « 0, 2, 4, 6, 8, 10 » ; barres : grenouilles 8, canards 6, libellules 10. Choix A « 6 », B « 3 », C « 8 ». | Question ! Sur l'axe, les nombres vont de deux en deux. Combien de canards ? A : six. B : trois. C : huit. Mets pause, et choisis ! |
| 01b-reponse | Le trait du sommet de la barre des canards jusqu'à « 6 » ; sous B : « 3 traits comptés » ; sous C : « la barre des grenouilles » ; le choix A s'éclaire. | Réponse A ! Du haut de la barre des canards, je vais jusqu'à l'axe : six. B compte les traits sans lire les nombres, et C lit la barre des grenouilles. Coin coin ! |
| 02-commentaire | « les libellules : ? ». | À toi : combien de libellules ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 139 — `graphique_completer` — « Compléter un graphique »

### Paysage (≈ 1 min 30) — « Les concerts du carillonneur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le haut d'une tour ; Aurélien, casque anti-bruit, frappe le clavier d'un grand carillon ; des choucas sur la rambarde. | Salut ! Aurélien est carillonneur : il joue des airs avec les cloches d'un grand carillon, tout en haut d'une tour. Il fait un graphique de ses concerts. |
| 01-donnees | Un tableau : « janvier : 6 », « février : 9 », « mars : 4 », « avril : 7 » ; un graphique, axe « 0 → 10 » de 1 en 1, trois barres, la place d'avril vide. | Janvier, six concerts. Février, neuf. Mars, quatre. Et avril, sept. Sur le graphique, il manque la barre d'avril. |
| 02-monter | La barre d'avril monte et s'arrête pile au « 7 ». | Je monte la barre d'avril jusqu'au sept : ni plus haut, ni plus bas. |
| 03-verifier | Chaque barre clignote avec son nombre du tableau. | Je vérifie chaque barre : sa hauteur doit être le nombre du tableau. |
| 04-question | « mai : 5 concerts » ; trois barres de mai : A (jusqu'à 5), B (jusqu'à 6), C (jusqu'à 4). | Question ! En mai, il a donné cinq concerts. Quelle barre est juste ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | La barre A s'arrête sur « 5 » ; sous B : « une graduation trop haut » ; sous C : « une graduation trop bas » ; le choix A s'éclaire. | Réponse A ! La barre A s'arrête pile au cinq. B monte une graduation trop haut, et C s'arrête une graduation trop bas. |
| 05-question | « janvier → mai : 6, 9, 4, 7, 5 » ; « janvier → juin : 40 en tout » ; « juin : ? ». Choix A « 31 », B « 71 », C « 9 ». | Question ! De janvier à mai, Aurélien a donné six, neuf, quatre, sept et cinq concerts. De janvier à juin, quarante en tout. Combien en juin ? A : trente et un. B : soixante et onze. C : neuf. Mets pause, et choisis ! |
| 05b-reponse | « 6 + 9 + 4 + 7 + 5 = 31 » ; « 40 − 31 = 9 » ; la barre de juin monte jusqu'au « 9 » ; sous A : « le total sans juin » ; sous B : « 40 + 31 » ; le choix C s'éclaire. | Réponse C ! Six plus neuf plus quatre plus sept plus cinq : trente et un. De trente et un à quarante, il manque neuf : la barre de juin monte jusqu'au neuf. A s'arrête au total sans juin, et B ajoute au lieu de compléter. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. la barre monte jusqu'au nombre du tableau » ; « 2. je vérifie sur l'axe » ; « 3. une barre qui manque : je complète jusqu'au total ». | La barre monte jusqu'au nombre du tableau, et je vérifie sur l'axe. S'il manque une barre, je complète jusqu'au total. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les sauts des dauphins »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La mer ; Ti Margo sur un petit bateau regarde des dauphins sauter ; un graphique sur son carnet. | Salut ! Chaque jour, je compte les sauts des dauphins, et j'en fais un graphique. |
| 01-question | L'axe « 0, 2, 4, 6, 8, 10 » ; « aujourd'hui : 8 sauts » ; trois barres : A (jusqu'à 6), B (jusqu'à 8), C (jusqu'à 4). | Question ! Sur l'axe, les nombres vont de deux en deux. Aujourd'hui, huit sauts. Quelle barre est juste ? A, B, ou C ? Mets pause, et choisis ! |
| 01b-reponse | La barre B s'arrête sur « 8 » ; sous A : « 6 » ; sous C : « 4 traits comptés, pas lus » ; le choix B s'éclaire. | Réponse B ! La barre B s'arrête au huit. A s'arrête au six. Et C s'arrête au quatre : elle compte quatre traits, sans lire les nombres. Splash ! |
| 02-commentaire | « demain : 10 sauts » ; « jusqu'où ? ». | À toi : demain, j'en compte dix. Jusqu'où monte la barre ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 140 — `graphique_interpreter` — « Interpréter un graphique »

### Paysage (≈ 1 min 30) — « Les moulures du staffeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un appartement ancien en travaux ; Bruno, blouse blanche pleine de plâtre, pose une moulure au plafond ; une petite araignée dans le coin du plafond. | Salut ! Bruno est staffeur : il fabrique et pose les décorations en plâtre des plafonds, les moulures et les rosaces. Son graphique montre les mètres de moulures posés dans chaque pièce. |
| 01-graphique | Barres « salon : 14 », « chambre : 9 », « cuisine : 5 », « couloir : 11 » ; axe de 2 en 2, de 0 à 16. | Salon : quatorze mètres. Chambre : neuf. Cuisine : cinq. Couloir : onze. |
| 02-le-plus | La barre du salon brille : « la plus haute ». | La barre la plus haute, c'est le salon : c'est là qu'il a posé le plus de moulures. |
| 03-ecart | « couloir − chambre : 11 − 9 = 2 ». | Combien de plus dans le couloir que dans la chambre ? Onze moins neuf : deux mètres de plus. |
| 04-question | « le moins : ? ». Choix A « la chambre », B « la cuisine », C « le couloir ». | Question ! Dans quelle pièce Bruno a-t-il posé le moins de moulures ? A : la chambre. B : la cuisine. C : le couloir. Mets pause, et choisis ! |
| 04b-reponse | La barre de la cuisine brille : « la plus basse : 5 m » ; sous A : « 9 » ; sous C : « 11 » ; le choix B s'éclaire. | Réponse B ! La barre la plus basse, c'est la cuisine : cinq mètres. La chambre en a neuf, et le couloir onze. |
| 05-question | « salon − cuisine : ? ». Choix A « 14 », B « 19 », C « 9 ». | Question ! Combien de mètres de plus dans le salon que dans la cuisine ? A : quatorze. B : dix-neuf. C : neuf. Mets pause, et choisis ! |
| 05b-reponse | « 14 − 5 = 9 » ; sous A : « la barre du salon seule » ; sous B : « 14 + 5 » ; le choix C s'éclaire. | Réponse C ! Quatorze moins cinq : neuf mètres de plus. A ne lit que la barre du salon, et B additionne. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. la plus haute : le plus » ; « 2. la plus basse : le moins » ; « 3. combien de plus : je soustrais ». | La barre la plus haute montre le plus, la plus basse le moins. Et pour savoir combien de plus, je soustrais. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les fruits des singes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc animalier ; Ti Margo, panier de fruits, devant des singes ; un graphique : « bananes », « mangues », « papayes ». | Salut ! Au parc, les singes ont mangé des fruits toute la semaine. Voici le graphique ! |
| 01-question | Barres « bananes : 12 », « mangues : 7 », « papayes : 9 ». Choix A « 5 », B « 19 », C « 12 ». | Question ! Douze bananes, sept mangues, neuf papayes. Combien de bananes de plus que de mangues ? A : cinq. B : dix-neuf. C : douze. Mets pause, et choisis ! |
| 01b-reponse | « 12 − 7 = 5 » ; sous B : « 12 + 7 » ; sous C : « la barre des bananes seule » ; le choix A s'éclaire. | Réponse A ! Douze moins sept : cinq bananes de plus. B additionne, et C ne lit que la barre des bananes. Hou hou hou ! |
| 02-commentaire | « le fruit le moins mangé ? ». | À toi : quel fruit les singes ont-ils le moins mangé ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 141 — `graphique_defi` — « Défi : les graphiques » (ceinture jaune)

### Paysage (≈ 1 min 30) — « Les perruques de la perruquière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de théâtre ; Madeleine, épingles au tablier, coiffe une perruque bouclée sur une tête en bois ; une tortue dans un terrarium. | Salut ! Madeleine est perruquière : elle fabrique des perruques pour le théâtre et le cinéma, cheveu par cheveu. Voici le graphique des perruques qu'elle a faites chaque mois. |
| 01-graphique | Barres « septembre : 6 », « octobre : 10 », « novembre : 4 » ; axe de 2 en 2. | Septembre : six perruques. Octobre : dix. Novembre : quatre. |
| 02-total | « 6 + 10 + 4 = 20 ». | En trois mois : six plus dix plus quatre, vingt perruques. |
| 03-ecart | « octobre − novembre : 10 − 4 = 6 ». | Et d'octobre à novembre ? Dix moins quatre : six perruques de moins. |
| 04-question | « décembre : 2 fois plus que novembre ». Choix A « 6 », B « 2 », C « 8 ». | Question ! En décembre, Madeleine fait deux fois plus de perruques qu'en novembre. Combien ? A : six. B : deux. C : huit. Mets pause, et choisis ! |
| 04b-reponse | « novembre : 4 » ; « 4 × 2 = 8 » ; la barre de décembre monte à « 8 » ; sous A : « 4 + 2 » ; sous B : « la moitié » ; le choix C s'éclaire. | Réponse C ! En novembre, quatre perruques. Deux fois plus : huit. A ajoute deux, et B prend la moitié. |
| 05-question | « objectif : 30 perruques de septembre à décembre » ; « il en manque : ? ». Choix A « 2 », B « 58 », C « 28 ». | Question ! Madeleine voulait faire trente perruques de septembre à décembre. Combien lui en manque-t-il ? A : deux. B : cinquante-huit. C : vingt-huit. Mets pause, et choisis ! |
| 05b-reponse | « 6 + 10 + 4 + 8 = 28 » ; « 30 − 28 = 2 » ; sous B : « 30 + 28 » ; sous C : « le total » ; le choix A s'éclaire. | Réponse A ! Six plus dix plus quatre plus huit : vingt-huit perruques. De vingt-huit à trente, il en manque deux. B ajoute trente, et C s'arrête au total. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je lis chaque barre » ; « 2. un total : j'additionne ; un écart : je soustrais » ; « 3. étape par étape ». | Pour un défi, je lis chaque barre. Pour un total, j'additionne ; pour un écart, je soustrais. Et j'avance étape par étape. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les longueurs de piscine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piscine ; Ti Margo, bonnet sur la tête, devant un tableau blanc avec un graphique : « lundi », « mercredi », « vendredi ». | Salut ! Voici le graphique de mes longueurs de piscine, cette semaine. |
| 01-question | Barres « lundi : 8 », « mercredi : 12 », « vendredi : 10 ». Choix A « 12 », B « 30 », C « 20 ». | Question ! Lundi, huit longueurs ; mercredi, douze ; vendredi, dix. Combien de longueurs en tout ? A : douze. B : trente. C : vingt. Mets pause, et choisis ! |
| 01b-reponse | « 8 + 12 + 10 = 30 » ; sous A : « la barre la plus haute » ; sous C : « un jour oublié » ; le choix B s'éclaire. | Réponse B ! Huit plus douze plus dix : trente longueurs. A ne lit que la barre la plus haute, et C oublie un jour. Plouf ! |
| 02-commentaire | « mercredi − lundi : ? ». | À toi : combien de longueurs de plus mercredi que lundi ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
