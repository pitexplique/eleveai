# Ti Margo : GRANDE SECTION, LOT 4 — « Composer les nombres » et « Le rang », épisodes 14 → 23 (16/12/2026)

✅ VALIDÉ par Frédéric le 16/12 (« Go, lance ») : voix JSON, WAV (Julie −6) et instants faits ; films à écrire.

Lot : deux notions entières du coach, dans l'ordre du coach (10 micros, 20 vidéos).
- `composition` (5 micros) : composer, décomposer, le repère cinq, les doubles, surcompter.
- `rang` (5 micros) : premier et dernier, trouver le rang, partir de l'autre bout, la bande numérique, avancer et reculer.

Mêmes règles que les lots 1 à 3 (`manim/SCRIPTS-ti-margo-gs-quantite.md`, `manim/SCRIPTS-ti-margo-gs-comparer-comptine.md`) : rien à lire sauf
les chiffres, un chiffre n'apparaît que quand la voix le dit, aucun + ni =, jamais « zéro », « un, et encore un, ça fait deux » (« une, et encore
une » pour un nom féminin), réponse avec le corps puis A/B/C en dessins, compte à rebours 10 s, aucune touche réunionnaise, phrase de fin,
short = question aux parents. Choix par couleur : la couleur dite = celle du dessin.
Limites du BO : nombres et rangs jusqu'à 10 ; les doubles se disent « deux et deux, ça fait quatre » ; surcompter = mettre le plus grand nombre
dans sa tête ; avancer, c'est ajouter, reculer, c'est enlever. Jamais « gauche » ni « droite » dans la voix (autre notion) : le départ est un objet
qu'on voit (le chariot, la locomotive, l'arbre, la fontaine, le tronc).
Exception voulue : sur le chemin de carreaux (22), les pierres (22), le plateau (23) et les fleurs (23), les chiffres de 1 à 10 restent affichés, comme
sur la vraie bande numérique ; tous les nombres utiles à la question sont quand même dits.

Bonnes réponses (30 questions : 10 A, 10 B, 10 C ; jamais deux fois la même lettre dans une paysage).
Métiers : fleuriste, marionnettiste, potière, mécanicien, conductrice de bus, marchand de glaces, cheminote, peintre, carreleuse, menuisière
(aucun déjà pris en GS) ; shorts dans la nature.

| N° | Micro | Épisode | Ceinture | Paysage | Short | Bonnes réponses (paysage Q1, Q2 · short) |
|---|---|---|---|---|---|---|
| 14 | `gs_compo_composer` | composer | blanche | Les bouquets de la fleuriste | Les moutons du pré | B, C · A |
| 15 | `gs_compo_decomposer` | decomposer | jaune | Les marionnettes derrière le rideau | Les marmottes de la montagne | A, B · C |
| 16 | `gs_compo_cinq` | cinq | blanche | Les étagères de la potière | Les hirondelles sur les fils | C, A · B |
| 17 | `gs_compo_doubles` | doubles | jaune | Les roues du mécanicien | Les points de la coccinelle | B, A · C |
| 18 | `gs_calcul_surcompter` | surcompter | jaune | Le bus sous la pluie | Les fourmis rentrent à la maison | C, B · A |
| 19 | `gs_rang_premier_dernier` | premier-dernier | blanche | La file du marchand de glaces | La course des escargots | A, C · B |
| 20 | `gs_rang_compter` | rang | jaune | Les wagons de la cheminote | Les couleurs de la chenille | B, C · A |
| 21 | `gs_rang_sens` | sens | jaune | Les portes du peintre | Les perroquets de la branche | C, A · B |
| 22 | `gs_rang_bande` | bande | blanche | Les carreaux de la carreleuse | Les pierres de la rivière | A, B · C |
| 23 | `gs_rang_avancer` | avancer | jaune | Le jeu de la menuisière | Les sauts de la sauterelle | B, C · A |

Séries : `margo-gs` et `margo-gs-paysage` (épisodes libres à vérifier au moment des JSON). Sorties `manim/sorties/margo-gs/<NN>-gs-<ep>/`.

---

## 14 — « Trois et deux, ça fait… » (`gs_compo_composer`)

### Paysage — « Les bouquets de la fleuriste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boutique pleine de fleurs, des seaux, du papier de couleur ; Jade, fleuriste, tablier vert. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis chez Jade. Jade est fleuriste : elle prépare des bouquets. Aujourd'hui, on va mettre des fleurs ensemble, et dire combien il y en a en tout. |
| 01-ensemble | Trois roses dans une main de Jade, deux tulipes dans l'autre ; elle les réunit en un bouquet ; Ti Margo touche chaque fleur, une bulle 1… 5 au-dessus du bouquet. | Jade prend trois roses. Elle prend aussi deux tulipes. Elle met tout ensemble ! Je compte toutes les fleurs du bouquet. Une. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Et encore une, ça fait cinq. Trois et deux, ça fait cinq ! |
| 02-ordre | Le même bouquet défait, puis refait : les tulipes d'abord, les roses ensuite. La bulle « 5 » reste la même. | Et si Jade prend d'abord les deux tulipes, puis les trois roses ? Ce sont les mêmes fleurs. Deux et trois, ça fait cinq aussi ! |
| 03-question | Quatre marguerites dans un vase, deux coquelicots dans un autre ; un grand vase vide au milieu. Choix en dessins : mains + chiffre : A « 4 », B « 6 », C « 5 ». | Question ! Jade a quatre marguerites et deux coquelicots. Elle met tout dans le grand vase. Combien de fleurs en tout ? Montre-le avec tes doigts ! Puis choisis. A : quatre. B : six. C : cinq. |
| 03b-reponse | Les fleurs glissent dans le grand vase ; bulle 1… 6 ; B s'éclaire. | Réponse B ! Je compte toutes les fleurs. Une. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Et encore une, ça fait cinq. Et encore une, ça fait six. Quatre et deux, ça fait six ! Quatre, ce sont les marguerites toutes seules. Et cinq, j'ai oublié une fleur. |
| 04-question | Un client au comptoir lève une main entière. Trois bouquets : A papier rouge (trois œillets, trois iris), B papier bleu (deux œillets, deux iris), C papier vert (quatre œillets, un iris). | Question ! Un monsieur veut un bouquet de cinq fleurs. Quel bouquet Jade lui donne-t-elle ? Compte les fleurs avec ton doigt ! Puis choisis. A : le bouquet rouge. B : le bouquet bleu. C : le bouquet vert. |
| 04b-reponse | Bulle 1… 5 au-dessus du bouquet vert ; C s'éclaire ; puis « 6 » sur le rouge, « 4 » sur le bleu. À côté, le bouquet du début : trois roses et deux tulipes. | Réponse C ! Dans le bouquet vert, quatre et un, ça fait cinq. Dans le rouge, trois et trois, ça fait six. Dans le bleu, deux et deux, ça fait quatre. Tu te souviens ? Trois et deux, ça faisait cinq aussi. On peut faire cinq de plusieurs façons ! |
| 05-appris | Trois dessins sans texte : deux mains qui réunissent des fleurs ; une bulle au-dessus du bouquet ; deux bouquets de cinq différents. Ti Margo pouce levé. | Ce que tu as appris ! Je mets tout ensemble, et je compte tout. Trois et deux, ça fait cinq. Deux et trois, ça fait cinq aussi ! |
| 06-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les moutons du pré »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré vert sur une colline ; des moutons blancs d'un côté, des moutons noirs de l'autre. Ti Margo, assise sur une barrière. | Salut ! Dans le pré, il y a des moutons blancs, et des moutons noirs. Le soir, ils se mettent tous ensemble ! |
| 01-question | Quatre moutons blancs, trois moutons noirs. Choix en dessins : mains + chiffre : A « 7 », B « 4 », C « 8 ». Compte à rebours de 10 s. | Question ! Quatre moutons blancs, et trois moutons noirs. Combien de moutons en tout ? Montre-le avec tes doigts ! Puis choisis. A : sept. B : quatre. C : huit. |
| 01b-reponse | Les moutons se serrent en un seul troupeau ; bulle 1… 7 ; A s'éclaire. | Réponse A ! Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Et encore un, ça fait six. Et encore un, ça fait sept. Quatre et trois, ça fait sept ! Quatre, ce sont les moutons blancs tout seuls. |
| 02-commentaire | Une table : trois pâtes d'un côté, trois boutons de l'autre ; un « ? ». | Et vous, les parents : posez trois pâtes et trois boutons. Demandez-lui combien d'objets il y a en tout. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 15 — « Décomposer un nombre » (`gs_compo_decomposer`)

### Paysage — « Les marionnettes derrière le rideau »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un petit théâtre de bois, rideau rouge ; Victor, marionnettiste, une marionnette à chaque main ; un atelier avec des bouts de tissu et de la colle. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis chez Victor. Victor est marionnettiste : il fabrique des marionnettes, et il les fait parler. Aujourd'hui, on va trouver combien de marionnettes sont cachées. |
| 01-cachees | Cinq marionnettes sur la scène, bulle « 5 » ; le rideau se ferme à moitié : trois restent visibles. Une main de Ti Margo, trois doigts levés, puis deux doigts de plus. | Victor a cinq marionnettes. Il ferme un peu le rideau. J'en vois trois. Combien sont cachées ? Je pars de trois, et je lève un doigt à chaque fois. Trois… et encore une, ça fait quatre. Et encore une, ça fait cinq. J'ai levé deux doigts : deux marionnettes sont cachées ! |
| 02-ouvrir | Le rideau s'ouvre : les deux marionnettes cachées saluent. Puis le rideau se referme autrement : quatre visibles, une cachée. | Victor ouvre le rideau. Deux, c'est bien ça ! Cinq, c'est trois et deux. Et si j'en vois quatre ? Il y en a une de cachée. Cinq, c'est aussi quatre et un. |
| 03-question | Six marionnettes saluent, bulle « 6 » ; le rideau se ferme à moitié : quatre visibles. Choix en dessins : mains + chiffre : A « 2 », B « 4 », C « 3 ». | Question ! Maintenant, Victor a six marionnettes. J'en vois quatre. Combien sont cachées derrière le rideau ? Montre-le avec tes doigts ! Puis choisis. A : deux. B : quatre. C : trois. |
| 03b-reponse | Deux doigts se lèvent, la bulle passe de 4 à 5 puis 6 ; le rideau s'ouvre : deux marionnettes ; A s'éclaire. | Réponse A ! Quatre… et encore une, ça fait cinq. Et encore une, ça fait six. Deux marionnettes sont cachées. Six, c'est quatre et deux ! Quatre, ce sont celles que je vois. Et avec trois cachées, il y en aurait sept. |
| 04-question | Huit petits chapeaux de marionnettes sur l'établi, bulle « 8 » ; Victor en range cinq dans une malle rouge ouverte (on les voit), le reste dans une malle bleue fermée. Choix en dessins : mains + chiffre : A « 5 », B « 3 », C « 4 ». | Question ! Victor range huit chapeaux dans ses deux malles. Il y en a cinq dans la malle rouge. Combien de chapeaux dans la malle bleue ? Montre-le avec tes doigts ! Puis choisis. A : cinq. B : trois. C : quatre. |
| 04b-reponse | Trois doigts se lèvent, la bulle passe de 5 à 6, 7, 8 ; la malle bleue s'ouvre : trois chapeaux ; B s'éclaire. | Réponse B ! Cinq… et encore un, ça fait six. Et encore un, ça fait sept. Et encore un, ça fait huit. Il y a trois chapeaux dans la malle bleue. Huit, c'est cinq et trois ! Cinq, c'est la malle rouge. Et avec quatre, il y aurait neuf chapeaux. |
| 05-appris | Trois dessins sans texte : un rideau à moitié fermé ; des doigts qui se lèvent ; deux malles, une ouverte et une fermée. Ti Margo pouce levé. | Ce que tu as appris ! Pour trouver ce qui est caché, je pars de ce que je vois, et je lève un doigt à chaque fois, jusqu'au nombre que je connais. Mes doigts me disent combien sont cachés ! |
| 06-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les marmottes de la montagne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une montagne, de l'herbe et des rochers ; neuf marmottes au soleil ; un aigle passe très haut : sifflet ! Des marmottes filent dans leur terrier. Ti Margo, bonnet et sac à dos. | Salut ! Dans la montagne, neuf marmottes se chauffent au soleil. Soudain, un sifflet ! Des marmottes se cachent dans le terrier. |
| 01-question | Six marmottes encore dehors ; le trou du terrier, tout noir. Choix en dessins : mains + chiffre : A « 4 », B « 6 », C « 3 ». Compte à rebours de 10 s. | Question ! Il y avait neuf marmottes. J'en vois encore six. Combien sont cachées dans le terrier ? Montre-le avec tes doigts ! Puis choisis. A : quatre. B : six. C : trois. |
| 01b-reponse | Trois têtes sortent du terrier une à une, la bulle passe de 6 à 7, 8, 9 ; C s'éclaire. | Réponse C ! Six… et encore une, ça fait sept. Et encore une, ça fait huit. Et encore une, ça fait neuf. Trois marmottes étaient cachées. Neuf, c'est six et trois ! Six, ce sont celles que je vois. |
| 02-commentaire | Une table : sept pâtes ; une main d'adulte en cache trois ; un « ? ». | Et vous, les parents : comptez ensemble sept pâtes, puis cachez-en trois sous votre main. Demandez-lui combien sont cachées. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 16 — « Le repère cinq » (`gs_compo_cinq`)

### Paysage — « Les étagères de la potière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de poterie ; Awa, potière, mains pleines d'argile, un bol sur son tour ; deux étagères au mur, cinq places chacune. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis dans l'atelier d'Awa. Awa est potière : elle fabrique des bols et des tasses avec de la terre. Aujourd'hui, on va compter vite, avec le nombre cinq. |
| 01-pleine | Cinq bols se posent sur l'étagère du haut, un par place ; la bulle 1… 5 ; puis l'étagère pleine et une main ouverte s'allument ensemble. | Sur chaque étagère, il y a cinq places. Awa pose ses bols. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. L'étagère est pleine ! Une étagère pleine, c'est cinq, comme les doigts d'une main. |
| 02-depasse | Deux bols se posent sur l'étagère du bas ; la bulle passe de 5 à 6, puis 7. À côté, une main entière et deux doigts. | Awa a encore deux bols : elle les pose en dessous. Je ne recompte pas l'étagère pleine : je sais que c'est cinq. Cinq… et encore un, ça fait six. Et encore un, ça fait sept. Sept, c'est cinq et deux. Comme sur mes mains ! |
| 03-question | Cinq tasses en haut (étagère pleine), quatre tasses en bas. Choix en dessins : mains + chiffre : A « 8 », B « 10 », C « 9 ». | Question ! Awa range ses tasses. L'étagère du haut est pleine. En dessous, il y a encore quatre tasses. Combien de tasses en tout ? Montre-le avec tes doigts ! Puis choisis. A : huit. B : dix. C : neuf. |
| 03b-reponse | L'étagère du haut s'allume d'un coup : « 5 » ; la bulle 6, 7, 8, 9 sur celles du bas ; C s'éclaire ; la place vide du bas clignote. | Réponse C ! L'étagère pleine, c'est cinq. Et encore une, ça fait six. Et encore une, ça fait sept. Et encore une, ça fait huit. Et encore une, ça fait neuf. Neuf, c'est cinq et quatre ! Pour dix, il faudrait que les deux étagères soient pleines. Regarde : il reste une place. |
| 04-question | Un cuisinier en toque au comptoir, bulle « 8 » ; Awa a déjà posé cinq assiettes devant lui. Choix en dessins : doigts + chiffre : A « 3 », B « 5 », C « 2 ». | Question ! Un cuisinier veut huit assiettes. Awa lui en donne déjà cinq. Combien d'assiettes faut-il encore ? Lève une main entière, puis continue sur l'autre main ! Puis choisis. A : trois. B : cinq. C : deux. |
| 04b-reponse | Une main entière, puis trois doigts ; trois assiettes s'ajoutent, la bulle 6, 7, 8 ; A s'éclaire. | Réponse A ! Cinq, c'est ma main entière. Et encore une, ça fait six. Et encore une, ça fait sept. Et encore une, ça fait huit. J'ai levé trois doigts sur l'autre main : huit, c'est cinq et trois. Avec deux assiettes, il y en aurait sept. Et avec cinq, il y en aurait dix ! |
| 05-appris | Trois dessins sans texte : une étagère pleine ; une étagère pleine et deux bols dessous ; une main entière et trois doigts. Ti Margo pouce levé. | Ce que tu as appris ! Cinq, c'est une main entière : je ne la recompte pas. Je dis cinq, et je continue. Sept, c'est cinq et deux. Huit, c'est cinq et trois ! |
| 06-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les hirondelles sur les fils »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un ciel de fin d'été, deux fils entre deux poteaux, des hirondelles se posent. Ti Margo lève la tête. | Salut ! C'est la fin de l'été. Les hirondelles se posent sur les fils, avant leur grand voyage. |
| 01-question | Fil du haut : cinq hirondelles ; fil du bas : trois. Choix en dessins : mains + chiffre : A « 6 », B « 8 », C « 7 ». Compte à rebours de 10 s. | Question ! Sur le fil du haut, il y a cinq hirondelles. Sur le fil du bas, il y en a trois. Combien d'hirondelles en tout ? Lève une main entière, et continue ! Puis choisis. A : six. B : huit. C : sept. |
| 01b-reponse | Le fil du haut s'allume d'un coup : « 5 » ; la bulle 6, 7, 8 sur le fil du bas ; B s'éclaire ; elles s'envolent toutes. | Réponse B ! Cinq sur le fil du haut : je ne les recompte pas. Et encore une, ça fait six. Et encore une, ça fait sept. Et encore une, ça fait huit. Huit, c'est cinq et trois. Bon voyage, les hirondelles ! |
| 02-commentaire | Un enfant, les deux mains fermées devant lui ; un « ? ». | Et vous, les parents : demandez-lui de montrer neuf avec ses doigts. Commence-t-il par une main entière ? Écrivez-le en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 17 — « Les doubles » (`gs_compo_doubles`)

### Paysage — « Les roues du mécanicien »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un garage ; Karim, mécanicien, combinaison bleue, une clé à la main ; une voiture sur le pont, des pneus en pile. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis au garage, avec Karim. Karim est mécanicien : il répare les voitures et les camions. Aujourd'hui, on va compter des roues, avec les doubles. |
| 01-deux-deux | La voiture vue de dessus : deux roues d'un côté s'allument, puis deux de l'autre ; la bulle 2, puis 4. | Regarde cette voiture d'en haut. Deux roues de ce côté. Et deux roues de l'autre côté : le même nombre ! Deux et deux, ça fait quatre. Quand j'ai deux fois le même nombre, c'est un double. |
| 02-trois-trois | Un camion vu de dessus : trois roues de chaque côté ; à côté, trois doigts et trois doigts ; la bulle « 6 ». | Voici un camion : trois roues d'un côté, trois roues de l'autre. Trois et trois, ça fait six ! Je le montre avec mes doigts : trois sur une main, trois sur l'autre. |
| 03-mains | Les deux mains de Ti Margo, ouvertes : cinq et cinq ; la bulle « 10 ». | Et mes deux mains ? Cinq doigts ici, cinq doigts là. Cinq et cinq, ça fait dix ! |
| 04-question | Un grand camion vu de dessus : quatre roues de chaque côté. Choix en dessins : mains + chiffre : A « 4 », B « 8 », C « 6 ». | Question ! Karim répare un grand camion. Il y a quatre roues d'un côté, et quatre roues de l'autre. Combien de roues en tout ? Lève quatre doigts sur chaque main ! Puis choisis. A : quatre. B : huit. C : six. |
| 04b-reponse | Les quatre roues d'un côté s'allument : « 4 » ; puis la bulle 5, 6, 7, 8 de l'autre côté ; B s'éclaire. | Réponse B ! Quatre d'un côté. Et encore une, ça fait cinq. Et encore une, ça fait six. Et encore une, ça fait sept. Et encore une, ça fait huit. Quatre et quatre, ça fait huit ! Quatre, c'est un seul côté. Et six, c'est trois et trois. |
| 05-question | Une très longue remorque vue de dessus, sans roues ; dix roues neuves en tas, bulle « 10 ». Choix en dessins : mains + chiffre : A « 5 », B « 10 », C « 4 ». | Question ! Karim a dix roues neuves pour cette longue remorque. Il en met le même nombre de chaque côté. Combien de roues d'un côté ? Regarde tes deux mains ! Puis choisis. A : cinq. B : dix. C : quatre. |
| 05b-reponse | Les roues partent une à une, une d'un côté, une de l'autre : cinq et cinq ; les deux mains ouvertes ; A s'éclaire. | Réponse A ! Une roue ici, une roue là, jusqu'à la dernière. Cinq d'un côté, cinq de l'autre : cinq et cinq, ça fait dix. Comme mes deux mains ! Dix, ce sont toutes les roues. Et quatre et quatre, ça fait huit. |
| 06-appris | Trois dessins sans texte : la voiture et ses deux fois deux roues ; trois doigts et trois doigts ; deux mains ouvertes. Ti Margo pouce levé. | Ce que tu as appris ! Un double, c'est deux fois le même nombre. Deux et deux, quatre. Trois et trois, six. Quatre et quatre, huit. Cinq et cinq, dix. Dis-les comme une comptine ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les points de la coccinelle »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une feuille verte en gros plan, des gouttes de rosée ; une coccinelle rouge grimpe. Ti Margo, une loupe à la main. | Salut ! Regarde cette coccinelle. Elle a des points noirs sur ses deux ailes : le même nombre de chaque côté ! |
| 01-question | La coccinelle vue de dessus : trois points sur chaque aile. Choix en dessins : mains + chiffre : A « 3 », B « 8 », C « 6 ». Compte à rebours de 10 s. | Question ! Trois points sur une aile, et trois points sur l'autre aile. Combien de points en tout ? Lève trois doigts sur chaque main ! Puis choisis. A : trois. B : huit. C : six. |
| 01b-reponse | Une aile s'allume : « 3 » ; l'autre : bulle 4, 5, 6 ; C s'éclaire ; la coccinelle s'envole. | Réponse C ! Trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Et encore un, ça fait six. Trois et trois, ça fait six : c'est un double ! Trois, c'est une seule aile. Et huit, c'est quatre et quatre. |
| 02-commentaire | Deux paires de chaussures d'enfant dans une entrée, deux et deux ; un « ? ». | Et vous, les parents : demandez-lui combien font deux et deux, puis cinq et cinq. Écrivez ses réponses en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 18 — « Surcompter » (`gs_calcul_surcompter`)

### Paysage — « Le bus sous la pluie »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rue sous la pluie ; un bus jaune aux vitres pleines de buée ; Manon, conductrice, au volant, la porte ouverte. Ti Margo, sous un parapluie. Ceinture jaune. | Salut ! Il pleut, alors je prends le bus de Manon. Manon est conductrice de bus. Aujourd'hui, on va compter les voyageurs, même ceux qu'on ne voit pas ! |
| 01-tete | Le bus, vitres embuées, bulle « 6 » ; à l'arrêt, deux voyageurs. La bulle « 6 » vole dans la tête de Ti Margo ; un voyageur monte : 7 ; l'autre : 8. | Dans le bus, il y a déjà six voyageurs. Mais avec la buée, je ne les vois pas ! Deux voyageurs montent. Alors, je mets six dans ma tête. Six… et encore un, ça fait sept. Et encore un, ça fait huit. Huit voyageurs ! |
| 02-piege | Le même arrêt, en arrière : Ti Margo montre le premier voyageur qui monte, « 6 » barré d'une croix douce ; puis « 7 ». | Attention au piège ! Le premier qui monte, ce n'est pas six. Six, ils sont déjà dans le bus. Le premier qui monte, c'est sept ! |
| 03-question | L'arrêt suivant : le bus embué, bulle « 4 » ; trois voyageurs attendent. Choix en dessins : mains + chiffre : A « 6 », B « 8 », C « 7 ». | Question ! Un autre bus arrive. Il y a quatre voyageurs dedans. Trois voyageurs montent. Combien de voyageurs dans le bus ? Mets quatre dans ta tête, et continue avec tes doigts ! Puis choisis. A : six. B : huit. C : sept. |
| 03b-reponse | Les trois voyageurs montent un à un, la bulle 5, 6, 7 ; C s'éclaire. | Réponse C ! Quatre, dans ma tête. Et encore un, ça fait cinq. Et encore un, ça fait six. Et encore un, ça fait sept. Si j'ai trouvé six, j'ai dit quatre pour le premier qui monte : c'est le piège ! Et huit, j'ai compté quelqu'un deux fois. |
| 04-grand | Deux voyageurs dans un petit bus, bulle « 2 » ; cinq enfants en ciré jaune à l'arrêt, bulle « 5 ». La bulle « 5 », la plus grande, vole dans la tête de Ti Margo. | Encore un truc ! Il y a deux voyageurs dans le bus, et cinq enfants montent. Je mets le plus grand nombre dans ma tête : cinq. Et encore un, ça fait six. Et encore un, ça fait sept. C'est plus rapide ! |
| 05-question | Deux mamies assises (bulle « 2 »), sept enfants avec des cartables à l'arrêt (bulle « 7 »). Choix en dessins : mains + chiffre : A « 7 », B « 9 », C « 8 ». | Question ! Dans le bus, il y a deux mamies. Sept enfants montent. Combien de personnes dans le bus ? Mets le plus grand nombre dans ta tête ! Puis choisis. A : sept. B : neuf. C : huit. |
| 05b-reponse | La bulle « 7 » dans la tête ; puis chaque mamie fait signe : 8, 9 ; B s'éclaire. | Réponse B ! Le plus grand, c'est sept : je le mets dans ma tête. Et encore une, ça fait huit. Et encore une, ça fait neuf. Neuf personnes ! Sept, ce sont les enfants tout seuls. Et huit, j'ai oublié une mamie. |
| 06-appris | Trois dessins sans texte : une bulle dans la tête de Ti Margo ; un voyageur qui monte ; deux bulles, la plus grande qui s'envole. Ti Margo pouce levé. | Ce que tu as appris ! Je mets le plus grand nombre dans ma tête, et je continue avec les autres. Pas besoin de tout recompter ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les fourmis rentrent à la maison »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt, une grosse goutte de pluie tombe ; des fourmis courent vers leur fourmilière. Ti Margo, à quatre pattes, regarde. | Salut ! Oh, une goutte de pluie ! Vite, les fourmis rentrent dans leur fourmilière. |
| 01-question | La fourmilière, bulle « 5 » ; trois fourmis devant l'entrée. Choix en dessins : mains + chiffre : A « 8 », B « 5 », C « 7 ». Compte à rebours de 10 s. | Question ! Cinq fourmis sont déjà dans la fourmilière : je ne les vois plus. Trois fourmis arrivent. Combien de fourmis à la maison ? Mets cinq dans ta tête, et continue ! Puis choisis. A : huit. B : cinq. C : sept. |
| 01b-reponse | Les trois fourmis entrent une à une, la bulle 6, 7, 8 ; A s'éclaire ; la pluie tombe. | Réponse A ! Cinq, dans ma tête. Et encore une, ça fait six. Et encore une, ça fait sept. Et encore une, ça fait huit. Huit fourmis bien au sec ! Sept, c'est le piège : j'ai dit cinq pour la première qui arrive. |
| 02-commentaire | Un bol retourné, quatre raisins dessous (bulle « 4 ») ; deux raisins à côté ; un « ? ». | Et vous, les parents : cachez quatre grains de raisin sous un bol, et posez-en deux à côté. Combien en tout ? Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 19 — « Premier, dernier » (`gs_rang_premier_dernier`)

### Paysage — « La file du marchand de glaces »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc en été ; Bruno, marchand de glaces, devant son chariot à parasol ; des enfants à casquette font la queue. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis au parc, devant le chariot de Bruno. Bruno est marchand de glaces : il les fabrique lui-même. Tout le monde fait la queue ! Aujourd'hui, on va dire qui est le premier, et qui est le dernier. |
| 01-premier | Cinq enfants ; en partant du chariot, casquettes rouge, jaune, bleue, rose, verte. La rouge s'allume, puis la verte. | La file commence au chariot. Juste devant le chariot, c'est le premier : il a une casquette rouge. Tout au bout, c'est le dernier : il a une casquette verte. |
| 02-deuxieme | La casquette jaune s'allume ; puis la rose. | Juste après le premier, c'est le deuxième : la casquette jaune. Et juste avant le dernier ? C'est l'avant-dernier : la casquette rose. |
| 03-change | L'enfant à la casquette rouge part avec sa glace ; toute la file avance d'un pas ; la casquette jaune est devant le chariot. | Le premier a sa glace : il s'en va ! La file avance. Maintenant, qui est le premier ? La casquette jaune ! Le deuxième est devenu le premier. |
| 04-question | Une nouvelle file de quatre enfants ; en partant du chariot : bleue, orange, violette, jaune. Choix en dessins : A la casquette jaune, B la bleue, C la violette. | Question ! D'autres enfants arrivent. Qui est le dernier de la file ? Montre-le du doigt ! Puis choisis. A : la casquette jaune. B : la casquette bleue. C : la casquette violette. |
| 04b-reponse | Le doigt de Ti Margo part du chariot et longe la file ; la jaune s'allume au bout ; A s'éclaire ; puis la bleue, puis la violette. | Réponse A ! Je pars du chariot, et je vais jusqu'au bout : la casquette jaune est la dernière. La bleue est juste devant le chariot : c'est la première. Et la violette est l'avant-dernière. |
| 05-question | Une file de six enfants ; en partant du chariot : verte, rose, orange, rouge, bleue, jaune. Choix en dessins : A la jaune, B la rose, C la bleue. | Question ! La file est plus longue. Qui est l'avant-dernier ? Cherche d'abord le dernier ! Puis choisis. A : la casquette jaune. B : la casquette rose. C : la casquette bleue. |
| 05b-reponse | La jaune s'allume au bout, puis la bleue juste avant ; C s'éclaire ; puis la rose, près du chariot. | Réponse C ! La dernière, c'est la casquette jaune. Juste avant elle, il y a la bleue : c'est l'avant-dernière. La casquette rose est deuxième : elle est près du chariot, pas au bout. |
| 06-appris | Trois dessins sans texte : un enfant devant le chariot ; un enfant tout au bout ; la file qui avance d'un pas. Ti Margo mange une glace, pouce levé. | Ce que tu as appris ! Le premier est juste au départ de la file. Le dernier est tout au bout. Juste avant le dernier, c'est l'avant-dernier ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La course des escargots »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un potager après la pluie ; quatre escargots à coquille de couleur avancent vers une belle salade. Ti Margo, un petit drapeau à la main. | Salut ! C'est la course des escargots ! L'arrivée, c'est la salade. |
| 01-question | En partant de la salade : coquilles jaune, bleue, rouge, verte. Choix en dessins : A coquille jaune, B bleue, C verte. Compte à rebours de 10 s. | Question ! Le premier, c'est celui qui est le plus près de la salade. Quel escargot est deuxième ? Montre-le du doigt ! Puis choisis. A : la coquille jaune. B : la coquille bleue. C : la coquille verte. |
| 01b-reponse | La jaune s'allume, puis la bleue ; B s'éclaire ; la verte, loin derrière ; la jaune croque la salade. | Réponse B ! Je pars de la salade. Première : la coquille jaune. Deuxième : la coquille bleue ! La verte est la dernière. Mais la course n'est pas finie… |
| 02-commentaire | Quatre doudous en file devant une porte ; un « ? ». | Et vous, les parents : mettez quatre doudous en file devant la porte. Demandez-lui qui est l'avant-dernier. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 20 — « Trouver le rang » (`gs_rang_compter`)

### Paysage — « Les wagons de la cheminote »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une gare de marchandises ; Yasmine, cheminote, gilet orange et gros gants, devant un long train. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis à la gare, avec Yasmine. Yasmine est cheminote : elle prépare les trains et elle charge les wagons. Aujourd'hui, on va trouver le bon wagon. |
| 01-rang | Une locomotive et quatre wagons : sable, planches, voitures, pommes. Chaque wagon s'allume quand sa place est dite. | Devant, c'est la locomotive : elle tire le train. Je pars de la locomotive, et je compte les wagons. Premier : le sable. Deuxième : les planches. Troisième : les voitures. Quatrième : les pommes. |
| 02-un-seul | Les quatre wagons s'allument ensemble ; puis ils s'éteignent, et seul le quatrième reste allumé. | Attention ! Quatre wagons, c'est tout ça. Mais le quatrième wagon, c'est un seul wagon : celui des pommes ! |
| 03-question | Une locomotive et sept wagons : planches, voitures, citrons, sable, vaches, tonneaux, charbon. Choix en dessins : A le sable, B les vaches, C les tonneaux. | Question ! Yasmine doit ouvrir le cinquième wagon. Qu'y a-t-il dedans ? Pars de la locomotive, et compte avec ton doigt ! Puis choisis. A : le sable. B : les vaches. C : les tonneaux. |
| 03b-reponse | Les wagons s'allument un à un ; les vaches passent la tête ; B s'éclaire ; puis la locomotive barrée d'une croix douce. | Réponse B ! Premier, deuxième, troisième, quatrième, cinquième : les vaches ! Si tu as trouvé le sable, tu as compté la locomotive. Mais la locomotive n'est pas un wagon ! Et les tonneaux, c'est le sixième wagon. |
| 04-question | Une locomotive et dix wagons bleus, sauf un wagon rouge, le huitième. Choix en dessins : une plaque avec un chiffre : A « 7 », B « 9 », C « 8 ». | Question ! Dans ce long train, un wagon est rouge. À quelle place est-il ? Pars de la locomotive, et compte avec ton doigt ! Puis choisis. A : septième. B : neuvième. C : huitième. |
| 04b-reponse | Les wagons s'allument un à un, la bulle 1… 8 ; le rouge grossit ; C s'éclaire. | Réponse C ! Premier, deuxième, troisième, quatrième, cinquième, sixième, septième, huitième. Le wagon rouge est le huitième ! Le septième est juste avant lui, et le neuvième juste après. |
| 05-appris | Trois dessins sans texte : un doigt qui part de la locomotive ; un seul wagon allumé ; une locomotive barrée. Ti Margo siffle le départ, pouce levé. | Ce que tu as appris ! Pour trouver une place, je pars du début, et je dis : premier, deuxième, troisième… Le cinquième, c'est un seul wagon ! |
| 06-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les couleurs de la chenille »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande feuille ; une grosse chenille toute en boules de couleur, une tête souriante. Ti Margo, menton dans les mains. | Salut ! Regarde cette chenille : son corps est fait de boules de toutes les couleurs ! |
| 01-question | La tête, puis six boules : jaune, rouge, bleue, violette, orange, rose. Choix en dessins : A boule violette, B bleue, C orange. Compte à rebours de 10 s. | Question ! Pars de la tête, sans la compter. De quelle couleur est la quatrième boule ? Compte avec ton doigt ! Puis choisis. A : violette. B : bleue. C : orange. |
| 01b-reponse | Les boules s'allument une à une ; la violette grossit ; A s'éclaire ; la chenille gigote. | Réponse A ! Première : jaune. Deuxième : rouge. Troisième : bleue. Quatrième : violette ! Si tu as trouvé bleue, tu as compté la tête. Et orange, c'est la cinquième. |
| 02-commentaire | Un escalier de maison, un doudou sur la troisième marche ; un « ? ». | Et vous, les parents : posez un doudou sur une marche de l'escalier. Demandez-lui sur quelle marche il est. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 21 — « Partir de l'autre bout » (`gs_rang_sens`)

### Paysage — « Les portes du peintre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite rue : un arbre à un bout, une fontaine à l'autre, six portes entre les deux ; Antoine, peintre, échelle et pots de couleur. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis dans la rue, avec Antoine. Antoine est peintre : il peint toutes les portes. Au bout de la rue, il y a un arbre. À l'autre bout, une fontaine. Aujourd'hui, on va compter en partant d'un bout, puis de l'autre ! |
| 01-arbre | Les portes, en partant de l'arbre : jaune, rouge, bleue, verte, violette, orange. Ti Margo part de l'arbre ; la jaune, puis la rouge s'allument. | Je pars de l'arbre. Première porte : la jaune. Deuxième porte : la rouge. La porte rouge est deuxième. |
| 02-fontaine | Ti Margo court à la fontaine et revient vers la porte rouge : orange, violette, verte, bleue, rouge s'allument l'une après l'autre. | Maintenant, je pars de la fontaine. Première : l'orange. Deuxième : la violette. Troisième : la verte. Quatrième : la bleue. Cinquième : la rouge ! Tiens, la porte rouge est cinquième. |
| 03-pas-bouge | La porte rouge grossit ; deux chemins de petits pas : deux pas depuis l'arbre, cinq depuis la fontaine. | La porte rouge n'a pas bougé ! C'est moi qui suis parti d'un autre endroit. Sa place change quand je change de départ. |
| 04-question | La même rue. Choix en dessins : trois portes : A violette, B bleue, C verte. | Question ! Antoine dit : en partant de la fontaine, je repeins la troisième porte. Quelle porte repeint-il ? Pose ton doigt sur la fontaine, et compte ! Puis choisis. A : la porte violette. B : la porte bleue. C : la porte verte. |
| 04b-reponse | Orange, violette, verte s'allument depuis la fontaine ; C s'éclaire ; puis jaune, rouge, bleue depuis l'arbre. | Réponse C ! Je pars de la fontaine. Première : l'orange. Deuxième : la violette. Troisième : la verte ! La bleue, c'est la troisième aussi, mais en partant de l'arbre. Ce n'est pas le bon départ ! |
| 05-question | Une autre rue, cinq portes, en partant de l'arbre : blanche, rose, bleue, grise, jaune. Choix en dessins : une plaque avec un chiffre : A « 4 », B « 2 », C « 5 ». | Question ! Dans cette rue, la porte rose est deuxième en partant de l'arbre. Et en partant de la fontaine ? Compte avec ton doigt ! Puis choisis. A : quatrième. B : deuxième. C : cinquième. |
| 05b-reponse | Depuis la fontaine : jaune, grise, bleue, rose s'allument ; A s'éclaire ; la blanche clignote. | Réponse A ! Je pars de la fontaine. Première : la jaune. Deuxième : la grise. Troisième : la bleue. Quatrième : la rose ! Deuxième, c'est en partant de l'arbre. Et la cinquième, c'est la porte blanche. |
| 06-appris | Trois dessins sans texte : des pas qui partent de l'arbre ; des pas qui partent de la fontaine ; la même porte rouge. Ti Margo, une tache de peinture sur le nez, pouce levé. | Ce que tu as appris ! Avant de compter, je regarde d'où je pars. Si je pars de l'autre bout, la place change. Mais la porte, elle, ne bouge pas ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les perroquets de la branche »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une jungle ; une longue branche qui part d'un gros tronc ; cinq perroquets de couleur. Ti Margo, jumelles autour du cou. | Salut ! Dans la jungle, des perroquets se reposent sur une branche. D'un côté, il y a le tronc. De l'autre, le bout de la branche. |
| 01-question | En partant du tronc : rouge, bleu, vert, blanc, jaune. Le bout de la branche s'allume. Choix en dessins : A perroquet bleu, B blanc, C jaune. Compte à rebours de 10 s. | Question ! Pars du bout de la branche. Quel perroquet est le deuxième ? Pose ton doigt au bout de la branche, et compte ! Puis choisis. A : le bleu. B : le blanc. C : le jaune. |
| 01b-reponse | Depuis le bout : jaune, puis blanc s'allument ; B s'éclaire ; puis le bleu, près du tronc ; ils s'envolent. | Réponse B ! Je pars du bout. Premier : le jaune. Deuxième : le blanc ! Le bleu est deuxième aussi, mais en partant du tronc. |
| 02-commentaire | Cinq petites voitures en ligne entre un verre et une tasse ; un « ? ». | Et vous, les parents : alignez cinq petites voitures. Demandez-lui laquelle est la deuxième, d'un côté, puis de l'autre. Écrivez en commentaire s'il a réussi ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 22 — « La bande numérique » (`gs_rang_bande`)

### Paysage — « Les carreaux de la carreleuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cour d'école ; Nadia, carreleuse, genouillères et truelle, pose un chemin de carreaux. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis dans la cour d'une école, avec Nadia. Nadia est carreleuse : elle pose des carreaux par terre. Aujourd'hui, elle fait un chemin avec les nombres, de un à dix. |
| 01-chemin | Les carreaux se posent un à un ; chaque chiffre de 1 à 10 apparaît quand il est dit. | Je marche sur le chemin, et je dis les nombres. Un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix ! Chaque nombre a sa place. |
| 02-trou | Le carreau 7 manque ; le 6 s'allume, puis le 8, puis le 7 se pose. | Oh ! Il manque un carreau. Je regarde juste avant : c'est six. Juste après six, je dis… sept ! Et après sept, il y a bien huit. Nadia pose le carreau sept. |
| 03-question | Un deuxième chemin : 1 à 7, un trou, 9, 10. Choix en dessins : trois carreaux : A « 8 », B « 6 », C « 9 ». | Question ! Écoute ce chemin : un, deux, trois, quatre, cinq, six, sept… un trou… neuf, dix. Quel carreau manque ? Dis les nombres tout haut ! Puis choisis. A : huit. B : six. C : neuf. |
| 03b-reponse | Le 7 s'allume ; le 8 se pose dans le trou ; A s'éclaire ; le 6 et le 9 du chemin clignotent. | Réponse A ! Juste avant le trou, c'est sept. Après sept, je dis huit. Le carreau huit va dans le trou ! Six est déjà posé, et neuf aussi : regarde ! |
| 04-question | Un troisième chemin : 1, 2, une place rouge, 4, une place bleue, 6, 7, une place verte, 9, 10. Nadia tient le carreau « 5 ». Choix en dessins : A la place rouge, B la bleue, C la verte. | Question ! Écoute ce chemin : un, deux, une place rouge, quatre, une place bleue, six, sept, une place verte, neuf, dix. Nadia tient le carreau cinq. Où le pose-t-elle ? Montre la place du doigt ! Puis choisis. A : la place rouge. B : la place bleue. C : la place verte. |
| 04b-reponse | Le chemin se lit : 1, 2, 3, 4, 5 ; le carreau 5 se pose entre 4 et 6 ; B s'éclaire ; puis 3 sur la rouge, 8 sur la verte. | Réponse B ! Cinq, c'est juste après quatre, et juste avant six : c'est la place bleue ! La place rouge est juste après deux : c'est pour trois. La place verte est juste après sept : c'est pour huit. Le chemin est fini ! |
| 05-appris | Trois dessins sans texte : Ti Margo qui marche sur le chemin ; un trou entre deux carreaux ; un carreau qui se pose. Ti Margo pouce levé. | Ce que tu as appris ! Sur la bande, chaque nombre a sa place. Pour trouver celui qui manque, je regarde le nombre juste avant, et je dis le nombre d'après. |
| 06-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les pierres de la rivière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite rivière claire, huit pierres plates pour traverser, un chiffre à la craie sur chacune ; une vague passe. Ti Margo, les pieds nus. | Salut ! Pour traverser la rivière, j'ai écrit un nombre à la craie sur chaque pierre. Mais une vague en a effacé un ! |
| 01-question | Les pierres 1 à 5, une pierre mouillée sans chiffre, 7, 8 ; Ti Margo saute de pierre en pierre et s'arrête devant. Choix en dessins : trois craies et un chiffre : A « 5 », B « 7 », C « 6 ». Compte à rebours de 10 s. | Question ! Je saute : un, deux, trois, quatre, cinq… Quel nombre était sur la pierre mouillée ? Dis-le tout haut ! Puis choisis. A : cinq. B : sept. C : six. |
| 01b-reponse | Le 6 se redessine à la craie ; Ti Margo saute dessus, puis 7, 8 ; C s'éclaire. | Réponse C ! Après cinq, je dis six. Je le réécris, et je continue : six, sept, huit. J'ai traversé ! |
| 02-commentaire | Dix papiers avec les chiffres de 1 à 10 ; une main d'adulte en retourne un ; un « ? ». | Et vous, les parents : alignez dix papiers, de un à dix, et retournez-en un. Demandez-lui quel nombre se cache. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 23 — « Avancer, reculer » (`gs_rang_avancer`)

### Paysage — « Le jeu de la menuisière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de bois, des copeaux par terre ; Élise, menuisière, ponce un plateau de jeu avec dix cases ; un pion rouge, un dé en bois. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis dans l'atelier d'Élise. Élise est menuisière : elle travaille le bois. Elle vient de fabriquer un jeu, avec un pion et un dé. Aujourd'hui, on joue ! On va avancer, et reculer. |
| 01-avancer | Le plateau, cases 1 à 10 ; le pion sur 2 ; le dé montre trois points ; le pion saute sur 3, 4, 5 ; un point du dé s'éteint à chaque saut. | Mon pion est sur la case deux. Le dé montre trois : je fais trois sauts. Un saut : trois. Deux sauts : quatre. Trois sauts : cinq. J'arrive sur cinq ! |
| 02-piege | Retour : Ti Margo tape le pion sur sa case de départ, croix douce ; puis le premier saut part vers la case d'après. | Attention au piège ! La case où je suis, je ne la compte pas. Je compte les sauts. Le premier saut m'emmène sur la case d'après. |
| 03-reculer | Le pion sur 7 ; une petite case de bois peinte en nuage : « recule » ; il saute sur 6, puis sur 5. | Oh, mon pion est sur la case sept, et je dois reculer de deux. Un saut en arrière : six. Deux sauts : cinq. Quand j'avance, j'ajoute : le nombre devient plus grand. Quand je recule, j'enlève : le nombre devient plus petit. |
| 04-question | Le pion sur 4 ; le dé montre quatre points. Choix en dessins : trois cases : A « 7 », B « 8 », C « 4 ». | Question ! Le pion d'Élise est sur la case quatre. Le dé montre quatre : elle avance. Sur quelle case arrive-t-elle ? Fais les sauts avec ton doigt ! Puis choisis. A : sept. B : huit. C : quatre. |
| 04b-reponse | Le pion saute sur 5, 6, 7, 8 ; B s'éclaire ; puis la case 4, barrée d'une croix douce. | Réponse B ! Elle part de quatre. Un saut : cinq. Deux sauts : six. Trois sauts : sept. Quatre sauts : huit ! Si tu as trouvé sept, tu as compté la case de départ. Et quatre, c'est la case d'où elle part. |
| 05-question | Le pion sur 9 ; la case nuage ; trois doigts d'Élise. Choix en dessins : trois cases : A « 7 », B « 9 », C « 6 ». | Question ! À moi ! Je suis sur la case neuf. Aïe : je dois reculer de trois. Sur quelle case est-ce que j'arrive ? Fais les sauts avec ton doigt ! Puis choisis. A : sept. B : neuf. C : six. |
| 05b-reponse | Le pion saute sur 8, 7, 6 ; C s'éclaire. | Réponse C ! Je pars de neuf. Un saut en arrière : huit. Deux sauts : sept. Trois sauts : six ! Sept, c'est seulement deux sauts. Et neuf, c'est la case d'où je pars. |
| 06-appris | Trois dessins sans texte : un pion qui saute en avant ; un pion qui saute en arrière ; la case de départ barrée. Ti Margo pouce levé. | Ce que tu as appris ! Je compte les sauts, pas la case où je suis. Avancer, c'est ajouter. Reculer, c'est enlever ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les sauts de la sauterelle »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une prairie, dix fleurs en ligne, un chiffre au cœur de chacune ; une sauterelle verte sur la troisième. Ti Margo, couchée dans l'herbe. | Salut ! Dans la prairie, une sauterelle saute de fleur en fleur. Hop ! |
| 01-question | La sauterelle sur la fleur 3 ; la voix dit quatre, quatre petits arcs vides au-dessus d'elle. Choix en dessins : trois fleurs : A « 7 », B « 4 », C « 6 ». Compte à rebours de 10 s. | Question ! La sauterelle est sur la fleur trois. Elle fait quatre sauts en avant. Sur quelle fleur arrive-t-elle ? Fais les sauts avec ton doigt ! Puis choisis. A : sept. B : quatre. C : six. |
| 01b-reponse | Elle saute sur 4, 5, 6, 7 ; A s'éclaire. | Réponse A ! Elle part de trois. Un saut : quatre. Deux sauts : cinq. Trois sauts : six. Quatre sauts : sept ! Quatre, c'est le nombre de sauts. Et si tu as trouvé six, tu as compté la fleur de départ. |
| 02-commentaire | Dix carrés à la craie dans une allée, numérotés ; un enfant sur le 5 ; un « ? ». | Et vous, les parents : tracez une piste de un à dix. Votre enfant se met sur cinq, et il avance de deux cases. Où arrive-t-il ? Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
