# Ti Margo : GRANDE SECTION, LOT 3 — « Comparer des quantités » et « La comptine des nombres », épisodes 05 → 13 (16/12/2026)

⛔ SOUMIS à Frédéric le 16/12 : aucun JSON, WAV ni rendu avant son « go ».

Lot : deux notions entières du coach, dans l'ordre du coach (9 micros, 18 vidéos).
- `comparer` (5 micros) : même nombre, plus/moins, autant, comparer en comptant, ranger. Les épisodes 05 → 08 reprennent les brouillons
  du 16/12 au matin (commit 72decee47, alors numérotés 04 → 07, mis de côté quand le lot 2 a été recentré) ; 09 `ranger` est nouveau.
- `comptine` (4 micros) : le nombre d'après, le compte à rebours, de deux en deux, un de plus / un de moins. Tous nouveaux.

Mêmes règles que le pilote et le lot 2 (`manim/SCRIPTS-ti-margo-gs-quantite.md`) : rien à lire sauf les chiffres, un chiffre n'apparaît que
quand la voix le dit, aucun + ni =, jamais « zéro », « un, et encore un, ça fait deux » (« une, et encore une » pour un nom féminin),
réponse avec le corps puis A/B/C en dessins, compte à rebours 10 s, aucune touche réunionnaise, phrase de fin, short = question aux parents.
Choix « le même nombre » = toujours deux mains qui tapent, jamais un signe =. Choix par couleur : la couleur dite = celle du dessin.
Limites du BO pour la comptine : jusqu'à 30, en partant de n'importe quel nombre ; à rebours de 10 à 1 ; de 2 en 2 jusqu'à 20.
Les nombres au-delà de 10 sont DITS ; leur écriture (12, 18…) peut apparaître en petit sur une bande, mais jamais l'enfant n'a à la lire seul :
chaque choix est aussi dit à la voix.

Bonnes réponses (27 questions : 9 A, 9 B, 9 C ; jamais deux fois la même lettre dans une paysage).
Métiers : soigneuse, boulangère, cuisinière, réparatrice de vélos, agricultrice, coiffeuse, entraîneuse de course, cordonnier, pâtissière
(tous manuels) ; shorts dans la nature.

| N° | Micro | Épisode | Ceinture | Paysage | Short | Bonnes réponses (paysage Q1, Q2 · short) |
|---|---|---|---|---|---|---|
| 05 | `gs_quantite_meme_nombre` | pareil | jaune | Les animaux de la soigneuse | Les baleines et les poissons | C, A · C |
| 06 | `gs_quantite_plus_moins` | plus | blanche | Les croissants de la boulangère | Les noisettes des écureuils | A, B · B |
| 07 | `gs_quantite_autant` | autant | jaune | La table de la cantine | Les abeilles et les fleurs | B, A · C |
| 08 | `gs_quantite_comparer` | comparer | jaune | Les vélos de la réparatrice | Les coquillages de la plage | C, B · A |
| 09 | `gs_quantite_ranger` | ranger | jaune | Les paniers de l'agricultrice | Les nids du grand arbre | B, A · C |
| 10 | `gs_comptine_apres` | apres | blanche | Les tickets de la coiffeuse | Le cache-cache de la forêt | C, B · A |
| 11 | `gs_comptine_rebours` | rebours | blanche | Le départ de la course | Les grenouilles du tronc | A, C · B |
| 12 | `gs_comptine_deux` | deux | jaune | Les chaussures du cordonnier | Les canards de la mare | B, C · A |
| 13 | `gs_quantite_un_de_plus` | un-de-plus | jaune | Les bougies de la pâtissière | Les œufs de la poule | A, B · C |

Séries : `margo-gs` et `margo-gs-paysage` (épisodes libres à vérifier au moment des JSON). Sorties `manim/sorties/margo-gs/<NN>-gs-<ep>/`.

---

## 05 — « Même nombre, objets différents » (`gs_quantite_meme_nombre`)

### Paysage — « Les animaux de la soigneuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un zoo ; Sarah, soigneuse, avec un seau et des bottes ; Ti Margo arrive. Ceinture jaune. | Salut ! Je suis au zoo, avec Sarah. Sarah est soigneuse : elle s'occupe des animaux. Aujourd'hui, on va trouver le même nombre, avec des animaux très différents. |
| 01-gros-petits | Dans un enclos, trois éléphants énormes ; à côté, dans une grosse loupe, trois fourmis minuscules. Une bulle au-dessus de chaque groupe : 1, 2, 3. | Regarde : des éléphants, tout gros. Et là, dans la loupe, des fourmis, toutes petites. Je compte les éléphants. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Je compte les fourmis. Une. Et encore une, ça fait deux. Et encore une, ça fait trois. |
| 02-meme | Les deux bulles « 3 » s'allument ensemble ; un trait doux relie chaque éléphant à une fourmi. | Trois éléphants, trois fourmis : c'est le même nombre ! Un éléphant compte pour un, et une fourmi aussi. La taille ne change pas le nombre. |
| 03-place | Deux rangées de flamants roses : quatre serrés, quatre écartés (la rangée est bien plus longue). Bulles 4 et 4. Puis les flamants écartés se rapprochent : les deux rangées sont pareilles. | Et la place ? Ici, des flamants roses serrés. Là, des flamants roses écartés : la rangée est plus longue. Mais si je les compte, il y en a quatre, et quatre. Serrés ou écartés, c'est le même nombre ! |
| 04-question | Quatre girafes serrées dans un enclos ; quatre souris écartées dans l'herbe. Choix en dessins : A une girafe, B une souris, C deux mains qui tapent. | Question ! Y a-t-il plus de girafes, plus de souris, ou le même nombre ? Réponds avec ton corps ! Plus de girafes : lève les bras très haut. Plus de souris : fais-toi tout petit. Le même nombre : tape dans tes mains. Puis choisis. A : la girafe. B : la souris. C : les mains qui tapent. |
| 04b-reponse | Ti Margo touche chaque girafe (bulle 1… 4), puis chaque souris (bulle 1… 4) ; un trait relie chaque girafe à une souris ; C s'éclaire. | Réponse C ! Je compte les girafes. Une. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Je compte les souris. Une. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Quatre girafes, quatre souris : le même nombre ! Les girafes sont grandes, les souris prennent de la place, mais ça ne change rien. |
| 05-question | Six manchots serrés sur la glace ; cinq phoques écartés sur un rocher (leur rangée est plus longue). Choix en dessins : A un manchot, B un phoque, C deux mains qui tapent. | Question ! Les manchots sont serrés sur la glace. Les phoques sont écartés sur le rocher. Y a-t-il plus de manchots, plus de phoques, ou le même nombre ? Montre du doigt les animaux les plus nombreux, ou tape dans tes mains ! Puis choisis. A : le manchot. B : le phoque. C : les mains qui tapent. |
| 05b-reponse | Bulle 1… 6 au-dessus des manchots, 1… 5 au-dessus des phoques ; chaque phoque glisse en face d'un manchot ; un manchot reste seul et s'allume ; A s'éclaire. | Réponse A ! Je compte les manchots. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Et encore un, ça fait six. Je compte les phoques. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Je mets chaque phoque en face d'un manchot : un manchot reste tout seul. Il y a plus de manchots, même si leur rangée est plus courte ! |
| 06-appris | Trois dessins sans texte : un éléphant et une fourmi reliés ; deux rangées, serrée et écartée ; deux mains qui tapent. Ti Margo pouce levé. | Ce que tu as appris ! Pour savoir s'il y en a autant, je compte. Gros ou petits, serrés ou écartés : ça ne change pas le nombre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les baleines et les poissons »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La mer au soleil ; des baleines énormes soufflent leur jet d'eau ; des petits poissons passent. Ti Margo sur un petit bateau. | Salut ! Regarde la mer : des baleines, énormes ! Et des petits poissons. |
| 01-question | Quatre baleines écartées sur toute la largeur ; quatre petits poissons serrés. Choix en dessins : A une baleine, B un poisson, C deux mains qui tapent. Compte à rebours de 10 s. | Question ! Y a-t-il plus de baleines, plus de poissons, ou le même nombre ? Plus de baleines : ouvre grand les bras. Plus de poissons : fais une bouche de poisson. Le même nombre : tape dans tes mains ! Puis choisis. A : la baleine. B : le poisson. C : les mains qui tapent. |
| 01b-reponse | Bulle 1… 4 au-dessus des baleines, 1… 4 au-dessus des poissons ; chaque poisson nage devant une baleine ; C s'éclaire. | Réponse C ! Je compte les baleines. Une. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Je compte les poissons. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Quatre baleines, quatre poissons : le même nombre ! Une baleine compte pour une, comme un petit poisson. |
| 02-commentaire | Une table : cinq grosses pommes écartées, cinq grains de raisin serrés ; un « ? ». | Et vous, les parents : posez cinq grosses pommes, et cinq grains de raisin bien serrés. Demandez-lui où il y en a le plus. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 06 — « Où y en a-t-il plus ? » (`gs_quantite_plus_moins`, comparer sans compter)

### Paysage — « Les croissants de la boulangère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boulangerie très tôt, la nuit encore dehors ; Nora, boulangère, tablier blanc, sort une plaque du four. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis à la boulangerie, chez Nora. Nora est boulangère : elle fait des croissants très tôt le matin. Aujourd'hui, on va voir où il y en a le plus, sans compter. |
| 01-voir | Deux plateaux : à gauche deux croissants ; à droite neuf croissants en tas. Le gros tas s'allume. Aucun chiffre (aucun nombre n'est dit). | Regarde ces deux plateaux. Ici, juste un petit peu de croissants. Là, beaucoup de croissants ! Je n'ai pas besoin de compter : je vois tout de suite qu'il y en a plus sur ce plateau-là. |
| 02-moins | Le petit plateau s'allume à son tour. | Et sur l'autre plateau, il y en a moins. Plus, moins : quand il y en a beaucoup plus d'un côté, mes yeux suffisent. |
| 03-piege | Deux plateaux : cinq gros pains au chocolat bien écartés (le plateau a l'air plein) ; dix petites chouquettes serrées dans un coin. Puis Nora pose une chouquette devant chaque pain : il reste plein de chouquettes. | Attention, mes yeux peuvent se tromper ! Ici, de gros pains bien écartés : le plateau a l'air plein. Là, des toutes petites chouquettes, bien serrées. Je pose une chouquette devant chaque pain : il reste plein de chouquettes ! Il y a plus de chouquettes que de pains. |
| 04-question | Trois corbeilles de baguettes : A rouge (8 baguettes), B bleue (2), C verte (4). | Question ! Nora remplit ses corbeilles de baguettes. Dans quelle corbeille y a-t-il le plus de baguettes ? Ne compte pas : regarde ! Montre-la du doigt ! Puis choisis. A : la corbeille rouge. B : la corbeille bleue. C : la corbeille verte. |
| 04b-reponse | A s'éclaire, la corbeille rouge grossit ; puis la bleue, puis la verte, s'allument doucement. | Réponse A ! La corbeille rouge est pleine de baguettes : il y en a beaucoup plus. Dans la bleue, il y en a très peu. Dans la verte, un peu, mais beaucoup moins que dans la rouge. |
| 05-question | Trois sachets ouverts de chouquettes : A vert, moyen (6 chouquettes) ; B jaune, le plus grand (2) ; C rose, petit (7, serrées). | Question ! Voici trois sachets de chouquettes. Dans quel sachet y en a-t-il le moins ? Montre-le du doigt ! Puis choisis. A : le sachet vert. B : le sachet jaune. C : le sachet rose. |
| 05b-reponse | B s'éclaire ; le grand sachet jaune se penche : deux chouquettes seulement au fond. | Réponse B ! Le sachet jaune est le plus grand, mais il y a très peu de chouquettes dedans. Il y en a moins que dans les deux autres. Ce n'est pas le sachet qui compte : ce sont les chouquettes ! |
| 06-appris | Trois dessins sans texte : un plateau plein et un plateau presque vide ; une chouquette devant chaque pain ; le grand sachet presque vide. Ti Margo pouce levé. | Ce que tu as appris ! Quand il y en a beaucoup plus d'un côté, je le vois sans compter. Mais je regarde les objets, pas la place qu'ils prennent. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les noisettes des écureuils »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt en automne, feuilles orange ; trois écureuils, chacun au pied de son arbre avec son tas de noisettes. Ti Margo, écharpe. | Salut ! Dans la forêt, les écureuils ramassent des noisettes pour l'hiver. |
| 01-question | A écureuil roux (3 noisettes), B écureuil gris (9 noisettes en tas), C écureuil noir (4 noisettes). Choix en dessins : les trois écureuils. Compte à rebours de 10 s. | Question ! Quel écureuil a le plus de noisettes ? Ne compte pas : regarde ! Montre-le du doigt ! Puis choisis. A : l'écureuil roux. B : l'écureuil gris. C : l'écureuil noir. |
| 01b-reponse | B s'éclaire ; l'écureuil gris saute de joie sur son gros tas. | Réponse B ! L'écureuil gris a un gros tas : il a beaucoup plus de noisettes. Les deux autres en ont juste un petit peu. Pas besoin de compter : ça se voit ! |
| 02-commentaire | Deux mains d'adulte, une avec deux grains de raisin, l'autre avec huit ; un « ? ». | Et vous, les parents : mettez deux grains de raisin dans une main, et huit dans l'autre. Demandez-lui, sans compter, quelle main en a le plus. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 07 — « Autant que » (`gs_quantite_autant`, un pour un)

### Paysage — « La table de la cantine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cantine ; Fatou, cuisinière, toque blanche, devant ses marmites ; une grande table. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis à la cantine, avec Fatou. Fatou est cuisinière : elle prépare le repas des enfants. Aujourd'hui, on va savoir s'il y en a autant, sans compter. |
| 01-un-pour-un | Cinq enfants assis ; Ti Margo pose une assiette devant chaque enfant, une à une ; un trait doux relie chaque enfant à son assiette. | Chaque enfant doit avoir une assiette. Je pose une assiette devant chaque enfant : une pour lui, une pour elle… Tous les enfants ont leur assiette, et il ne reste pas d'assiette. Il y a autant d'assiettes que d'enfants ! |
| 02-pas-autant | Les verres : une place sans verre s'allume. Puis les cuillères : une cuillère reste dans la main de Ti Margo. | Maintenant, les verres. Oh ! Un enfant n'a pas de verre : il y a moins de verres que d'enfants. Et les cuillères : il en reste une dans ma main. Il y a plus de cuillères que d'enfants. |
| 03-question | Cinq enfants à table ; six yaourts en vrac sur un plateau. Choix en dessins : A un enfant, B un yaourt, C deux mains qui tapent. | Question ! Fatou apporte les yaourts. Y a-t-il plus d'enfants, plus de yaourts, ou autant ? Avec ton doigt, relie chaque enfant à un yaourt ! Puis choisis. A : l'enfant. B : le yaourt. C : les mains qui tapent, s'il y en a autant. |
| 03b-reponse | Un yaourt glisse devant chaque enfant ; un yaourt reste sur le plateau et s'allume ; B s'éclaire. | Réponse B ! Je donne un yaourt à chaque enfant : un pour lui, un pour elle… Tous les enfants ont leur yaourt, et il en reste un sur le plateau. Il y a plus de yaourts que d'enfants. |
| 04-question | D'autres enfants arrivent, serrés en file ; des chaises bien écartées le long du mur (la rangée de chaises est plus longue). Huit enfants, sept chaises. Choix en dessins : A un enfant, B une chaise, C deux mains qui tapent. | Question ! D'autres enfants arrivent. Y a-t-il plus d'enfants, plus de chaises, ou autant ? Avec ton doigt, relie chaque enfant à une chaise ! Puis choisis. A : l'enfant. B : la chaise. C : les mains qui tapent. |
| 04b-reponse | Chaque enfant s'assoit ; un enfant reste debout et s'allume ; A s'éclaire. | Réponse A ! Chaque enfant s'assoit sur une chaise. Oh ! Un enfant reste debout : il n'a pas de chaise. Il y a plus d'enfants que de chaises. La rangée de chaises est longue, mais ça ne compte pas ! |
| 05-appris | Trois dessins sans texte : un enfant et son assiette reliés ; une place vide ; une cuillère en trop. Ti Margo pouce levé. | Ce que tu as appris ! Pour savoir s'il y en a autant, je donne un objet à chacun. S'il n'en reste pas, et qu'il n'en manque pas : il y en a autant ! |
| 06-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les abeilles et les fleurs »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré fleuri au printemps ; des fleurs bien écartées ; des abeilles arrivent en bourdonnant. Ti Margo. | Salut ! Dans le pré, les abeilles cherchent des fleurs. Chaque abeille veut sa fleur ! |
| 01-question | Six abeilles serrées en vrac dans le ciel ; six fleurs écartées sur toute la largeur. Choix en dessins : A une abeille, B une fleur, C deux mains qui tapent. Compte à rebours de 10 s. | Question ! Y a-t-il plus d'abeilles, plus de fleurs, ou autant ? Avec ton doigt, relie chaque abeille à une fleur ! Puis choisis. A : l'abeille. B : la fleur. C : les mains qui tapent. |
| 01b-reponse | Chaque abeille se pose sur une fleur ; C s'éclaire. | Réponse C ! Chaque abeille se pose sur une fleur. Toutes les abeilles ont leur fleur, et il ne reste pas de fleur toute seule. Il y en a autant ! |
| 02-commentaire | Une table : six cuillères, cinq bols ; un « ? ». | Et vous, les parents : posez six cuillères et cinq bols. Demandez-lui s'il y a autant de cuillères que de bols. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 08 — « Comparer en comptant » (`gs_quantite_comparer`)

### Paysage — « Les vélos de la réparatrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de vélos ; Amina, réparatrice, tablier de cuir, clé à la main, une roue sur l'établi. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis dans l'atelier d'Amina. Amina répare les vélos. Aujourd'hui, on va compter pour savoir où il y en a le plus. |
| 01-yeux | Deux rangées : six vélos rouges serrés, cinq vélos bleus écartés ; les deux rangées ont presque la même longueur. | Regarde : des vélos rouges, et des vélos bleus. Où y en a-t-il le plus ? Avec mes yeux, je ne sais pas : c'est presque pareil. Alors je compte ! |
| 02-compter | Ti Margo touche chaque vélo rouge (bulle 1… 6), puis chaque vélo bleu (bulle 1… 5). | Les vélos rouges. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Et encore un, ça fait six. Les vélos bleus. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. |
| 03-comparer | Les bulles « 6 » et « 5 » ; une bande 1 → 6 où le 5 puis le 6 s'allument ; le 6 vient après. Les vélos rouges s'allument. | Six vélos rouges, cinq vélos bleus. Quand je compte, je dis cinq, puis six : six vient après cinq. Six, c'est plus que cinq. Il y a plus de vélos rouges ! |
| 04-question | Deux piles de pneus : sept pneus noirs serrés, sept pneus gris écartés. Choix en dessins : A un pneu noir, B un pneu gris, C deux mains qui tapent. | Question ! Amina range ses pneus. Y a-t-il plus de pneus noirs, plus de pneus gris, ou le même nombre ? Compte-les avec ton doigt ! Puis choisis. A : le pneu noir. B : le pneu gris. C : les mains qui tapent. |
| 04b-reponse | Bulle 1… 7 sur les noirs, 1… 7 sur les gris ; C s'éclaire. | Réponse C ! Les pneus noirs. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Et encore un, ça fait six. Et encore un, ça fait sept. Les pneus gris. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Et encore un, ça fait six. Et encore un, ça fait sept. Sept et sept : le même nombre ! |
| 05-question | Deux clients au comptoir : l'entraîneur du club de foot (un ballon) lève une main et deux doigts, la bulle « 7 » ; la maîtresse de l'école (un cartable) lève une main et quatre doigts, la bulle « 9 ». Choix en dessins : A un ballon, B un cartable, C deux mains qui tapent. | Question ! Le club de foot apporte sept vélos à réparer. L'école apporte neuf vélos. Qui apporte le plus de vélos ? Montre sept avec tes doigts, puis neuf ! Puis choisis. A : le ballon, pour le club de foot. B : le cartable, pour l'école. C : les mains qui tapent, si c'est le même nombre. |
| 05b-reponse | Une bande 1 → 9 : les chiffres s'allument au rythme de la voix ; le 7 reste allumé, puis le 9 ; B s'éclaire. | Réponse B ! Je compte : un, deux, trois, quatre, cinq, six, sept, huit, neuf. Neuf vient après sept : neuf, c'est plus que sept. L'école apporte le plus de vélos ! |
| 06-appris | Trois dessins sans texte : deux rangées de vélos et leurs bulles ; la bande où le nombre le plus loin s'allume ; deux mains qui tapent. Ti Margo pouce levé. | Ce que tu as appris ! Quand c'est presque pareil, je compte chaque côté. Le nombre qui vient après, quand je compte, c'est là qu'il y en a le plus. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les coquillages de la plage »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plage, la mer calme ; deux enfants ramassent des coquillages, chacun avec son seau, un rouge et un bleu. Ti Margo, chapeau de soleil. | Salut ! À la plage, deux enfants ramassent des coquillages. Chacun a son seau. |
| 01-question | Les seaux renversés : six coquillages devant le seau rouge (serrés), cinq devant le seau bleu (écartés). Choix en dessins : A le seau rouge, B le seau bleu, C deux mains qui tapent. Compte à rebours de 10 s. | Question ! Qui a le plus de coquillages ? Compte-les avec ton doigt ! Puis choisis. A : le seau rouge. B : le seau bleu. C : les mains qui tapent, si c'est le même nombre. |
| 01b-reponse | Bulle 1… 6 sur les coquillages rouges, 1… 5 sur les bleus ; A s'éclaire. | Réponse A ! Le seau rouge. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Et encore un, ça fait six. Le seau bleu. Un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Six vient après cinq : il y a plus de coquillages dans le seau rouge ! |
| 02-commentaire | Une bulle « 7 » et une bulle « 4 » ; un « ? ». | Et vous, les parents : dites-lui sept, puis quatre. Demandez-lui lequel est le plus grand. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 09 — « Ranger des quantités » (`gs_quantite_ranger`)

### Paysage — « Les paniers de l'agricultrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un champ de tomates au soleil ; Claire, agricultrice, chapeau de paille et bottes, trois paniers à ses pieds. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis dans le champ de Claire. Claire est agricultrice : elle cueille des tomates. Aujourd'hui, on va ranger ses paniers, de celui qui a le moins de tomates à celui qui en a le plus. |
| 01-compter | Trois paniers en vrac : quatre tomates, deux tomates, cinq tomates. Ti Margo touche chaque tomate d'un panier ; une bulle au-dessus du panier : 1… 4, puis 1… 2, puis 1… 5. | Claire a trois paniers. Je compte les tomates de chaque panier. Dans celui-ci : une. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Dans celui-là : une. Et encore une, ça fait deux. Et dans le dernier : une. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Et encore une, ça fait cinq. |
| 02-ranger | Ti Margo glisse les paniers en ligne : 2, puis 4, puis 5 (les bulles suivent leur panier). | Je range les paniers. D'abord celui qui en a le moins : deux tomates. Puis quatre. Et à la fin, celui qui en a le plus : cinq tomates. Quand je compte, je dis deux, puis quatre, puis cinq. Mes paniers sont rangés ! |
| 03-escalier | Sous chaque panier, ses tomates alignées en rangée ; les trois rangées l'une sous l'autre forment un escalier qui grandit. | Regarde : je mets les tomates de chaque panier en rangée, l'une sous l'autre. La rangée grandit à chaque fois, comme un escalier ! |
| 04-question | Trois paniers en vrac : A rouge (six tomates), B bleu (une tomate), C vert (trois tomates). | Question ! Claire range ces paniers, de celui qui a le moins de tomates à celui qui en a le plus. Quel panier met-elle en premier ? Montre-le du doigt ! Puis choisis. A : le panier rouge. B : le panier bleu. C : le panier vert. |
| 04b-reponse | Bulle 1 sur le bleu ; 1… 3 sur le vert ; 1… 6 sur le rouge ; les paniers glissent dans l'ordre bleu, vert, rouge ; B s'éclaire. | Réponse B ! Le panier bleu : une tomate, toute seule. Le panier vert : une. Et encore une, ça fait deux. Et encore une, ça fait trois. Le panier rouge : une. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Et encore une, ça fait cinq. Et encore une, ça fait six. Une, puis trois, puis six : le panier bleu vient en premier. C'est lui qui en a le moins ! |
| 05-question | Deux cagettes de courgettes déjà rangées avec une place vide au milieu : deux courgettes, la place vide, sept courgettes (les chiffres 2 et 7 apparaissent quand ils sont dits). Trois cagettes à côté : A jaune (cinq), B violette (neuf), C orange (une). | Question ! Claire range ses cagettes de courgettes : deux courgettes, puis une place vide, puis sept courgettes. Quelle cagette va au milieu ? Compte avec ton doigt ! Puis choisis. A : la cagette jaune. B : la cagette violette. C : la cagette orange. |
| 05b-reponse | Bulle 1… 5 sur la jaune ; elle glisse au milieu ; A s'éclaire. Puis la violette s'allume à droite du 7, l'orange à gauche du 2. | Réponse A ! Dans la cagette jaune : une. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Et encore une, ça fait cinq. Quand je compte, je dis deux, puis cinq, puis sept : cinq va au milieu ! La violette en a neuf : elle irait à la fin. L'orange en a une seule : elle irait au début. |
| 06-appris | Trois dessins sans texte : trois paniers rangés et leurs bulles ; l'escalier de tomates ; une place vide au milieu d'une rangée. Ti Margo pouce levé. | Ce que tu as appris ! Pour ranger, je compte chaque panier. Je mets d'abord celui qui en a le moins, et à la fin celui qui en a le plus. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les nids du grand arbre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand arbre au printemps ; trois nids sur trois branches, chacun avec son oiseau : bleu, jaune, vert. Ti Margo lève la tête. | Salut ! Dans le grand arbre, trois oiseaux ont fait leur nid. Il y a des œufs dans chaque nid ! |
| 01-question | Les trois nids, oiseaux posés à côté : A oiseau bleu (trois œufs), B oiseau jaune (deux œufs), C oiseau vert (cinq œufs). Choix en dessins : les trois oiseaux. Compte à rebours de 10 s. | Question ! Je range les nids, de celui qui a le moins d'œufs à celui qui en a le plus. Quel nid va à la fin ? Compte avec ton doigt ! Puis choisis. A : le nid de l'oiseau bleu. B : le nid de l'oiseau jaune. C : le nid de l'oiseau vert. |
| 01b-reponse | Bulle 1… 2 sur le nid jaune, 1… 3 sur le bleu, 1… 5 sur le vert ; les nids se rangent jaune, bleu, vert ; C s'éclaire. | Réponse C ! L'oiseau jaune : un. Et encore un, ça fait deux. L'oiseau bleu : un. Et encore un, ça fait deux. Et encore un, ça fait trois. L'oiseau vert : un. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Deux, trois, cinq : le nid de l'oiseau vert va à la fin. C'est lui qui a le plus d'œufs ! |
| 02-commentaire | Une table : trois verres avec un, quatre et deux grains de raisin ; un « ? ». | Et vous, les parents : posez trois verres, avec un, quatre et deux grains de raisin. Demandez-lui de les ranger, du moins au plus. Écrivez en commentaire s'il a réussi ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 10 — « Le nombre d'après » (`gs_comptine_apres`, jusqu'à 30)

### Paysage — « Les tickets de la coiffeuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon de coiffure ; Léa, coiffeuse, ciseaux à la main ; une borne à tickets ; des clients assis qui attendent, chacun un ticket. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis chez Léa. Léa est coiffeuse : elle coupe les cheveux. Ici, chacun prend un ticket avec un nombre, et attend son tour. Aujourd'hui, on va trouver le nombre d'après. |
| 01-apres | Un grand écran d'appel au mur montre 4, puis 5 ; une bande de nombres en bas où 4, 5 puis 6 s'allument au rythme de la voix. | Léa appelle le ticket quatre. Puis le ticket cinq. Et après cinq ? Je dis six ! Le nombre d'après, c'est celui que je dis juste après, quand je compte. |
| 02-partir | Ti Margo tient son ticket 12 ; une bulle de pensée « 12 » ; la bande montre 12, 13, 14, 15 qui s'allument. | Pas besoin de partir de un ! J'ai le ticket douze. Je garde douze dans ma tête, et je continue : treize, quatorze, quinze. |
| 03-loin | La bande défile jusqu'à 30 : 27, 28, 29, 30 s'allument ; Léa sourit. | Et je peux compter très loin. Vingt-sept, vingt-huit, vingt-neuf, trente ! |
| 04-question | L'écran d'appel montre 8. Trois tickets dessinés, de couleurs différentes : A « 7 », B « 10 », C « 9 ». | Question ! Léa vient de coiffer le ticket huit. Quel ticket appelle-t-elle après ? Dis le nombre tout haut ! Puis choisis. A : sept. B : dix. C : neuf. |
| 04b-reponse | La bande : 8 puis 9 s'allument ; C s'éclaire ; le 7 s'allume en arrière, le 10 un cran trop loin. | Réponse C ! Je garde huit dans ma tête, et je continue : neuf. Après huit, c'est neuf. Sept, c'est le nombre d'avant. Et dix, j'ai sauté le neuf ! |
| 05-question | L'écran d'appel montre 19. Trois tickets : A « 18 », B « 20 », C « 21 ». | Question ! Maintenant, c'est le ticket dix-neuf. Quel ticket vient après ? Compte tout haut, à partir de dix-neuf ! Puis choisis. A : dix-huit. B : vingt. C : vingt et un. |
| 05b-reponse | La bande : 19 puis 20 s'allument ; B s'éclaire. | Réponse B ! Dix-neuf… vingt ! Après dix-neuf, c'est vingt. Dix-huit, c'est avant. Et vingt et un, c'est encore après vingt. |
| 06-appris | Trois dessins sans texte : l'écran d'appel ; le ticket de Ti Margo et sa bulle de pensée ; la bande qui s'allume jusqu'à 30. Ti Margo pouce levé. | Ce que tu as appris ! Le nombre d'après, c'est celui que je dis juste après, quand je compte. Et je peux partir de n'importe quel nombre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le cache-cache de la forêt »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt ; Ti Margo, les mains sur les yeux contre un arbre ; des lapins courent se cacher derrière les buissons. | Salut ! Dans la forêt, je joue à cache-cache avec les lapins. Je ferme les yeux, et je compte ! |
| 01-question | Une bulle de pensée « 14 » au-dessus de Ti Margo. Choix en dessins : trois feuilles d'arbre : A « 15 », B « 13 », C « 16 ». Compte à rebours de 10 s. | Question ! J'ai compté jusqu'à quatorze, et je me suis arrêtée. Quel nombre je dis après ? Dis-le tout haut ! Puis choisis. A : quinze. B : treize. C : seize. |
| 01b-reponse | A s'éclaire ; une bande 14 → 20 s'allume au rythme de la voix ; Ti Margo ouvre les yeux, les lapins sortent la tête. | Réponse A ! Quatorze… quinze ! Après quatorze, c'est quinze. Treize, c'est avant. Seize, j'ai sauté le quinze. Je continue : seize, dix-sept, dix-huit, dix-neuf, vingt. Prêts ou pas, j'arrive ! |
| 02-commentaire | Un parent et un enfant face à face ; une bulle « 11 » ; un « ? ». | Et vous, les parents : dites-lui un nombre, par exemple onze, et demandez-lui de continuer à compter. Écrivez en commentaire jusqu'où il est allé ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 11 — « Compte à rebours » (`gs_comptine_rebours`, de 10 à 1)

### Paysage — « Le départ de la course »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade, une piste rouge ; des enfants sur la ligne de départ ; Sofia, entraîneuse, survêtement et sifflet. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis au stade, avec Sofia. Sofia est entraîneuse : elle fait courir les enfants. Avant le départ, elle compte à l'envers. Aujourd'hui, on va compter à rebours, de dix à un. |
| 01-rebours | Sofia lève ses deux mains ouvertes ; à chaque nombre dit, elle baisse un doigt et le chiffre apparaît en grand (10, 9 … 1) ; au « partez », les enfants s'élancent. | Écoute Sofia. Dix, neuf, huit, sept, six, cinq, quatre, trois, deux, un… partez ! À chaque nombre, elle baisse un doigt. |
| 02-moins | La bande de 1 à 10 : le 10 s'allume, puis le 9 ; le 5, puis le 4 ; une petite flèche recule à chaque fois. | Compter à rebours, c'est dire le nombre d'avant. Après dix, je dis neuf. Après cinq, je dis quatre. À chaque fois, un de moins. |
| 03-question | Sofia montre sept doigts, puis six (les chiffres 7 et 6 apparaissent quand ils sont dits). Choix en dessins : mains + chiffre : A « 5 », B « 8 », C « 4 ». | Question ! Sofia compte à rebours : sept, six… Quel nombre dit-elle ensuite ? Dis-le tout haut ! Puis choisis. A : cinq. B : huit. C : quatre. |
| 03b-reponse | Sofia baisse un doigt : 5 ; A s'éclaire ; le 8 s'allume en avançant, le 4 un cran trop loin. | Réponse A ! Sept, six, cinq. Je baisse un doigt : un de moins. Huit, c'est en avançant, pas à rebours. Et quatre, j'ai sauté le cinq ! |
| 04-question | Une deuxième course : Sofia dit 10, 9, 8, puis un trou, puis 6 ; une place vide sur la bande. Choix en dessins : trois dossards : A « 9 », B « 5 », C « 7 ». | Question ! Sofia dit : dix, neuf, huit… six. Elle a oublié un nombre ! Lequel ? Dis le compte à rebours avec elle ! Puis choisis. A : neuf. B : cinq. C : sept. |
| 04b-reponse | Le 7 vient se poser dans la place vide ; C s'éclaire. | Réponse C ! Dix, neuf, huit, sept, six. Elle a oublié sept. Neuf, elle l'a déjà dit. Et cinq, il vient après six. |
| 05-appris | Trois dessins sans texte : deux mains qui baissent un doigt ; la bande avec la flèche qui recule ; des enfants qui s'élancent. Ti Margo pouce levé. | Ce que tu as appris ! À rebours, je compte à l'envers, de dix à un : à chaque fois, un de moins. Dix, neuf, huit, sept, six, cinq, quatre, trois, deux, un ! |
| 06-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les grenouilles du tronc »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une mare ; six grenouilles assises sur un tronc couché ; une grenouille saute dans l'eau, plouf. Ti Margo accroupie au bord. | Salut ! Au bord de la mare, des grenouilles sont assises sur un tronc. Et une par une, elles plongent : plouf ! |
| 01-question | Six grenouilles sur le tronc (bulle « 6 ») ; une saute, plouf. Choix en dessins : mains + chiffre : A « 7 », B « 5 », C « 4 ». Compte à rebours de 10 s. | Question ! Sur le tronc, il y avait six grenouilles. Une plonge : plouf ! Combien en reste-t-il ? Montre-le avec tes doigts ! Puis choisis. A : sept. B : cinq. C : quatre. |
| 01b-reponse | La bulle passe de 6 à 5 ; B s'éclaire ; puis les grenouilles plongent une à une, la bulle 4, 3, 2, 1, et le tronc est vide. | Réponse B ! Six… une plonge… cinq ! Quand une grenouille s'en va, je dis le nombre d'avant : un de moins. Et encore une : quatre. Puis trois, deux, un… plus une seule grenouille sur le tronc ! |
| 02-commentaire | Deux mains d'adulte, dix doigts levés ; un « ? ». | Et vous, les parents : faites avec lui le compte à rebours de dix à un, en baissant un doigt à chaque fois. Écrivez en commentaire s'il est allé jusqu'au bout ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 12 — « De deux en deux » (`gs_comptine_deux`, jusqu'à 20)

### Paysage — « Les chaussures du cordonnier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de cordonnier : établi, marteau, cuir ; des étagères de chaussures rangées par paires ; Hugo, cordonnier, tablier de cuir. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis dans l'atelier de Hugo. Hugo est cordonnier : il répare les chaussures. Les chaussures vont toujours par deux ! Aujourd'hui, on va compter de deux en deux. |
| 01-chuchoter | Une étagère de cinq paires. Ti Margo touche chaque chaussure : pour la première de la paire, une petite bulle grise (1, 3, 5…) ; pour la seconde, une grande bulle (2, 4, 6…). | Un truc : je chuchote un nombre, et je dis le suivant tout fort. Un… deux ! Trois… quatre ! Cinq… six ! Sept… huit ! Neuf… dix ! Les nombres dits tout fort, c'est de deux en deux. |
| 02-paires | La même étagère : chaque paire s'allume d'un coup, avec sa grande bulle 2, 4, 6, 8, 10. | Maintenant, je compte les paires, sans chuchoter. Deux, quatre, six, huit, dix. Dix chaussures ! |
| 03-loin | Une deuxième étagère, cinq paires de plus ; la bande de 10 à 20, où 12, 14, 16, 18, 20 s'allument. | Et je continue avec l'étagère d'à côté. Douze, quatorze, seize, dix-huit, vingt ! |
| 04-question | Hugo pose des paires de bottes : bulles 2, 4, 6. Choix en dessins : trois bottes de couleur : A « 7 », B « 8 », C « 10 ». | Question ! Hugo compte ses bottes de deux en deux : deux, quatre, six… Quel nombre dit-il ensuite ? Dis-le tout haut ! Puis choisis. A : sept. B : huit. C : dix. |
| 04b-reponse | Une petite bulle grise « 7 » (chuchotée), puis la grande « 8 » ; B s'éclaire. | Réponse B ! Six… je chuchote sept… et je dis huit ! Sept, c'est le nombre que je chuchote. Et dix, je suis allé trop loin. |
| 05-question | Quatre paires de sandales sur le comptoir. Choix en dessins : mains + chiffre : A « 4 », B « 6 », C « 8 ». | Question ! Hugo a quatre paires de sandales. Combien de sandales en tout ? Compte de deux en deux ! Puis choisis. A : quatre. B : six. C : huit. |
| 05b-reponse | Chaque paire s'allume avec sa bulle 2, 4, 6, 8 ; C s'éclaire. | Réponse C ! Deux, quatre, six, huit. Huit sandales ! Quatre, c'est le nombre de paires, pas le nombre de sandales. |
| 06-appris | Trois dessins sans texte : une petite bulle et une grande ; une paire de chaussures ; la bande qui s'allume de deux en deux jusqu'à 20. Ti Margo pouce levé. | Ce que tu as appris ! Pour compter de deux en deux, je chuchote un nombre, et je dis le suivant tout fort. Deux, quatre, six, huit, dix ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les canards de la mare »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une mare au soleil ; des canards nagent deux par deux, côte à côte. Ti Margo sur la berge. | Salut ! Sur la mare, les canards nagent deux par deux ! |
| 01-question | Cinq paires de canards. Choix en dessins : mains + chiffre : A « 10 », B « 5 », C « 9 ». Compte à rebours de 10 s. | Question ! Il y a cinq paires de canards. Combien de canards en tout ? Compte de deux en deux ! Puis choisis. A : dix. B : cinq. C : neuf. |
| 01b-reponse | Chaque paire s'allume avec sa bulle 2, 4, 6, 8, 10 ; A s'éclaire. | Réponse A ! Deux, quatre, six, huit, dix. Dix canards ! Cinq, c'est le nombre de paires. Et pour neuf, il faudrait un canard tout seul. |
| 02-commentaire | Un panier de linge : des chaussettes par paires ; un « ? ». | Et vous, les parents : comptez ensemble les chaussettes du linge, de deux en deux. Écrivez en commentaire jusqu'où il est allé ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 13 — « Un de plus, un de moins » (`gs_quantite_un_de_plus`)

### Paysage — « Les bougies de la pâtissière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pâtisserie ; Rose, pâtissière, toque et tablier rose ; des gâteaux d'anniversaire sur le comptoir, avec des bougies. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis chez Rose. Rose est pâtissière : elle fait des gâteaux d'anniversaire. Aujourd'hui, on va voir ce qui se passe quand on ajoute une bougie, ou quand on en enlève une. |
| 01-plus | Un gâteau avec cinq bougies, bulle « 5 » ; Rose plante une bougie de plus ; la bulle devient « 6 ». Sur une bande, 5 puis 6 s'allument. | Sur ce gâteau, il y a cinq bougies. Rose en ajoute une. Cinq, et encore une, ça fait six. Une de plus, c'est le nombre d'après ! |
| 02-moins | Un autre gâteau avec sept bougies, bulle « 7 » ; Rose en retire une ; la bulle devient « 6 ». Sur la bande, 7 puis 6 s'allument. | Ce gâteau-là a une bougie de trop : sept bougies, pour un enfant de six ans. Rose en enlève une. Sept, une de moins, ça fait six. Une de moins, c'est le nombre d'avant ! |
| 03-question | Un gâteau avec quatre bougies, bulle « 4 » ; la main de Rose tient une bougie au-dessus. Choix en dessins : mains + chiffre : A « 5 », B « 3 », C « 6 ». | Question ! Ce gâteau a quatre bougies. Rose en ajoute une. Combien de bougies maintenant ? Montre-le avec tes doigts ! Puis choisis. A : cinq. B : trois. C : six. |
| 03b-reponse | La bougie se plante ; la bulle devient « 5 » ; A s'éclaire. | Réponse A ! Quatre, et encore une, ça fait cinq. Une de plus, c'est le nombre d'après. Trois, c'est une de moins. Et six, c'est deux de plus. |
| 04-question | Un gâteau avec huit bougies, bulle « 8 » ; une bougie tombe sur le comptoir. Choix en dessins : mains + chiffre : A « 9 », B « 7 », C « 6 ». | Question ! Ce gâteau a huit bougies. Oh ! Une bougie tombe. Combien en reste-t-il sur le gâteau ? Montre-le avec tes doigts ! Puis choisis. A : neuf. B : sept. C : six. |
| 04b-reponse | La bulle passe de 8 à 7 ; B s'éclaire. | Réponse B ! Huit, une de moins, ça fait sept. Une de moins, c'est le nombre d'avant. Neuf, c'est une de plus. Et six, c'est deux de moins. |
| 05-appris | Trois dessins sans texte : une bougie qu'on plante ; une bougie qu'on enlève ; la bande où la flèche avance d'un cran puis recule d'un cran. Ti Margo pouce levé. | Ce que tu as appris ! Une de plus, c'est le nombre d'après. Une de moins, c'est le nombre d'avant. Pas besoin de tout recompter ! |
| 06-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les œufs de la poule »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un poulailler au petit matin ; une poule rousse sur son nid de paille. Ti Margo, un panier au bras. | Salut ! Dans le poulailler, la poule est sur son nid. Et ce matin… elle a pondu un œuf de plus ! |
| 01-question | Le nid : six œufs, bulle « 6 » ; la poule se lève, un œuf tout neuf apparaît. Choix en dessins : mains + chiffre : A « 5 », B « 8 », C « 7 ». Compte à rebours de 10 s. | Question ! Hier, il y avait six œufs dans le nid. Ce matin, la poule en a pondu un de plus. Combien d'œufs maintenant ? Montre-le avec tes doigts ! Puis choisis. A : cinq. B : huit. C : sept. |
| 01b-reponse | La bulle passe de 6 à 7 ; C s'éclaire ; la poule se rassoit, fière. | Réponse C ! Six, et encore un, ça fait sept. Un de plus, c'est le nombre d'après. Pas besoin de tout recompter ! |
| 02-commentaire | Une table : cinq pâtes, une main d'adulte en ajoute une ; un « ? ». | Et vous, les parents : posez cinq pâtes sur la table, ajoutez-en une, et demandez-lui combien il y en a, sans recompter. Écrivez sa réponse en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
