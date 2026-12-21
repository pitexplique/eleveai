# Ti Margo : GRANDE SECTION, LOT 6 — « Les formes » et « Se repérer dans l'espace », épisodes 32 → 41 (21/12/2026)

⏳ **À VALIDER par Frédéric.** Écriture seulement : aucun JSON de voix, aucun WAV, aucun film avant son « go ».

Lot : 10 micros, 20 vidéos.
- `formes` (5 micros du coach) : la même forme, triangle ou pas, ranger, nommer, assembler.
- 2 micros « avec de vrais objets », hors du coach (plan §3 F) : les solides, tracer à la règle.
- `reperes` (3 micros du coach) : où est-il, gauche et droite, le chemin en flèches.

**Les 28 dernières notions de GS, en trois lots** (59 = 31 déjà écrites + 28) :
- lot 6, ici : 32 → 41, formes et espace (10) ;
- lot 7 : 42 → 52, longueurs, masses et temps (11) ;
- lot 8 : 53 → 59, motifs, dont « inventer un motif » avec de vrais objets (7).

## À trancher
1. **La fin.** « C'est fini. On éteint l'écran, et on joue… », puis un petit jeu avec de vrais objets, puis « À bientôt ! », comme en PS et en MS. Ce jeu remplace la question aux parents « en commentaire » des anciens shorts de GS.
2. **Les solides (37) et la règle (38)** ont ici un paysage ET un short. Le plan ne prévoyait qu'un paysage.
3. **Le bousier (short 37)** : la voix dit le mot « caca ». Les enfants vont rire ; à garder ou à remplacer par « de la crotte ».

## Règles du lot
Mêmes règles que les lots 1 à 5 : rien à lire, un chiffre n'apparaît que quand la voix le dit, on répond avec le corps puis A, B ou C en grands dessins, compte à rebours de 10 s, aucune touche réunionnaise, une personne de métier citée dans le paysage, Ti Margo seul dans le short.
- Limites du BO : carré, rectangle, triangle, disque, dans tous les sens ; « disque », jamais « rond » ; « sommet », jamais « pointe ».
- La voix nomme les choix par leur COULEUR : elle ne donne jamais le nom de la forme cherchée.
- Un carré est aussi un rectangle : on ne dit jamais le contraire, et on ne demande jamais « le rectangle » quand un carré est parmi les choix.
- Solides : seulement de vrais objets (orange, boîte, savon) et leurs traces ; aucun solide de géométrie en perspective.
- Gauche et droite : le personnage est toujours vu DE DOS. Sa droite est celle de l'enfant.

Bonnes réponses : 30 questions, 10 A, 10 B, 10 C ; jamais deux fois la même lettre dans un épisode.
Métiers : verrière, charpentier, agente des routes, décorateur de théâtre, mosaïste, épicier, architecte, employé d'hôtel, livreuse, roboticien (aucun déjà pris en GS). Shorts : sport ou nature, animaux nouveaux en GS.

| N° | Micro | Épisode | Ceinture | Paysage | Short | Bonnes réponses (paysage Q1, Q2 · short) |
|---|---|---|---|---|---|---|
| 32 | `gs_forme_pareille` | forme-pareille | blanche | Les vitres de la verrière | Les cerfs-volants de la dune | B, A · C |
| 33 | `gs_forme_trier` | forme-trier | jaune | Le toit du charpentier | Les voiles des bateaux | C, B · A |
| 34 | `gs_forme_classer` | forme-classer | blanche | Les panneaux de la route | Les tapis de gymnastique | A, C · B |
| 35 | `gs_forme_nommer` | forme-nommer | blanche | Le décor du théâtre | Les cibles du tir à l'arc | B, C · A |
| 36 | `gs_forme_assembler` | forme-assembler | jaune | Les images de la mosaïste | Le pont des ours blancs | C, A · B |
| 37 | `gs_solide_decrire` (vrais objets) | solides | jaune | Les boîtes de l'épicier | La boule du bousier | A, B · C |
| 38 | `gs_regle_tracer` (vrais objets) | regle | jaune | Les plans de l'architecte | Le fil de l'araignée | B, A · C |
| 39 | `gs_espace_position` | position | blanche | Les objets oubliés de l'hôtel | Les animaux de la savane | C, B · A |
| 40 | `gs_espace_gauche_droite` | gauche-droite | jaune | Les pizzas de la livreuse | Le gardien de but | A, C · B |
| 41 | `gs_espace_fleches` | fleches | jaune | Le robot du roboticien | La petite tortue va à la mer | B, C · A |

Séries : `margo-gs` et `margo-gs-paysage` (épisodes libres à vérifier au moment des JSON). Sorties `manim/sorties/margo-gs/<NN>-gs-<ep>/`.

---

## 32 — « La même forme » (`gs_forme_pareille`)

### Paysage — « Les vitres de la verrière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de lumière, de grandes vitres de couleur ; Flora, verrière, gants et tablier. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis dans l'atelier de Flora. Flora est verrière : elle fabrique des fenêtres en verre, de toutes les couleurs. Aujourd'hui, on va retrouver la même forme, même quand elle a tourné ! |
| 01-tourne | Une grande vitre bleue, un triangle ; un doigt suit ses côtés, qui s'allument : 1, 2, 3. Ti Margo la tourne lentement. | Voici une vitre bleue. Je suis ses côtés avec mon doigt. Un côté. Et encore un, ça fait deux. Et encore un, ça fait trois. C'est un triangle. Maintenant, je le tourne… Il a toujours trois côtés. C'est toujours la même forme ! |
| 02-taille | Une petite vitre jaune et une grande vitre rouge : deux triangles de même allure. La petite glisse sur la grande. | Et ces deux vitres ? Une petite jaune, et une grande rouge. La taille change. La couleur change. Mais c'est la même forme : deux triangles ! |
| 03-question | En haut, le modèle : une vitre verte, un carré bien droit. Choix en dessins : A un triangle rouge ; B un petit carré jaune, penché ; C un rectangle bleu. | Question ! Flora me montre une vitre verte. Quelle vitre a la même forme ? Suis les côtés avec ton doigt ! Puis choisis. A : la vitre rouge. B : la vitre jaune. C : la vitre bleue. |
| 03b-reponse | La vitre jaune se redresse, grandit et se pose sur la verte ; ses quatre côtés s'allument ; B s'éclaire. | Réponse B ! Je tourne la vitre jaune. Elle a quatre côtés, tous pareils : c'est un carré, comme la vitre verte. Elle était juste penchée, et plus petite. La rouge a trois côtés. Et la bleue a deux côtés longs, et deux côtés courts. |
| 04-question | Le modèle : une vitre violette, un rectangle debout. Choix en dessins : A un rectangle orange, couché et penché ; B un carré rose ; C un triangle vert. | Question ! Voici une vitre violette. Quelle vitre a la même forme ? Tourne-la dans ta tête ! Puis choisis. A : la vitre orange. B : la vitre rose. C : la vitre verte. |
| 04b-reponse | La vitre orange se redresse et recouvre la violette ; deux côtés longs s'allument, puis deux courts ; A s'éclaire. La fenêtre finie laisse passer des taches de couleur. | Réponse A ! Je redresse la vitre orange. Deux côtés longs, deux côtés courts : c'est un rectangle, comme la violette. La rose a quatre côtés tous pareils. Et la verte a trois côtés. Regarde : la fenêtre est finie ! |
| 05-appris | Trois dessins sans texte : un triangle qui tourne ; un petit et un grand ; un doigt qui suit un côté. Ti Margo pouce levé. | Ce que tu as appris ! Une forme peut tourner, grandir, ou changer de couleur. Je regarde ses côtés, et je la reconnais ! |
| 06-fin | Un livre droit, puis penché. Ti Margo fait au revoir, l'écran s'assombrit. | C'est fini. On éteint l'écran, et on joue… Pose un livre sur la table, et tourne-le. Est-ce qu'il a changé de forme ? À bientôt ! |

### Short — « Les cerfs-volants de la dune »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande dune, du vent ; Ti Margo tient un cerf-volant rouge en triangle, qui danse. | Salut ! Il y a du vent, sur la dune ! Mon cerf-volant rouge monte, tourne, et danse dans le ciel. |
| 01-question | En haut, le cerf-volant rouge, un triangle. Trois grands cerfs-volants : A un carré bleu ; B un disque jaune ; C un triangle vert, plus grand, la tête en bas. Compte à rebours de 10 s. | Question ! Quel cerf-volant a la même forme que le mien ? Montre-le avec ton doigt ! Puis choisis. A : le bleu. B : le jaune. C : le vert. |
| 01b-reponse | Le vert tourne et se met comme le rouge ; trois côtés s'allument sur chacun ; C s'éclaire ; ils volent ensemble. | Réponse C ! Le vert a trois côtés, comme le mien. Il est plus grand, et il a la tête en bas. Mais c'est la même forme : un triangle ! Le bleu a quatre côtés. Et le jaune n'a pas de sommet. |
| 02-fin | Une serviette pliée en triangle, qu'une main tourne. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Avec un grand, plie une serviette en triangle, et fais-la tourner. À bientôt ! |

---

## 33 — « C'est un triangle ou pas ? » (`gs_forme_trier`)

### Paysage — « Le toit du charpentier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une maison sans toit, de grandes poutres ; Basile, charpentier, casque et marteau. Ti Margo arrive, un casque aussi. Ceinture jaune. | Salut ! Je suis sur un chantier, avec Basile. Basile est charpentier : il construit les toits, avec du bois. Et dans un toit, il y a beaucoup de triangles ! Aujourd'hui, on va trouver les vrais triangles. |
| 01-solide | Un carré fait de quatre planches, une vis à chaque coin : Ti Margo pousse, il se penche. Un triangle de trois planches : il pousse, rien ne bouge. | Je pousse ce carré en bois… Oh ! Il se penche. Je pousse ce triangle… Il ne bouge pas ! Un triangle, c'est très solide. Voilà pourquoi Basile en met dans les toits. |
| 02-regle | Trois triangles : un très pointu, un tout plat, un la tête en bas ; leurs côtés s'allument. Puis trois planches qui ne se touchent pas : un trou clignote. | Un triangle a trois côtés, bien droits, et trois sommets. Il peut être très pointu, tout plat, ou la tête en bas. C'est toujours un triangle ! Mais là, regarde : il y a un trou. C'est ouvert : ce n'est pas un triangle. |
| 03-question | Choix en dessins, trois assemblages peints : A bleu, trois planches avec un trou à un coin ; B rouge, quatre côtés, presque un triangle au sommet coupé ; C vert, un triangle tout plat, la tête en bas. | Question ! Une seule de ces formes est un vrai triangle. Laquelle ? Suis le bord avec ton doigt ! Puis choisis. A : la forme bleue. B : la forme rouge. C : la forme verte. |
| 03b-reponse | Un doigt fait le tour de la verte : trois côtés ; C s'éclaire. Le trou de la bleue clignote, puis le quatrième côté de la rouge. | Réponse C ! Je fais le tour de la verte. Trois côtés bien droits, et pas de trou : c'est un triangle, même tout plat ! La bleue est ouverte. Et la rouge a un petit côté en haut : ça fait quatre côtés. |
| 04-question | Choix en dessins : A jaune, un triangle très pointu, penché ; B violet, comme une part de pizza, avec un bord courbé ; C orange, un triangle qui a un coin bien droit, comme un coin de feuille. | Question ! Attention, je cherche maintenant la forme qui n'est PAS un triangle. Regarde bien les côtés ! Puis choisis. A : la forme jaune. B : la forme violette. C : la forme orange. |
| 04b-reponse | Le bord courbé de la violette s'allume ; elle devient une part de pizza ; B s'éclaire. Les deux triangles montent sur le toit. | Réponse B ! La violette a un côté courbé, comme une part de pizza. Un triangle a trois côtés bien droits. La jaune et l'orange ont trois côtés bien droits : ce sont des triangles. Hop, sur le toit ! |
| 05-appris | Trois dessins sans texte : trois côtés allumés ; un triangle plat la tête en bas ; un coin ouvert. Ti Margo pouce levé. | Ce que tu as appris ! Un triangle a trois côtés, bien droits, et il est bien fermé. Pointu, plat ou penché, c'est un triangle ! |
| 06-fin | Trois crayons posés en triangle sur une table. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Prends trois crayons, et fabrique un triangle bien fermé. À bientôt ! |

### Short — « Les voiles des bateaux »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un lac, une course de voiliers ; Ti Margo en gilet de sauvetage dans un petit bateau. | Salut ! C'est la course des voiliers. Le vent gonfle les voiles… En avant ! |
| 01-question | Trois bateaux, de grandes voiles : A rouge, un triangle long et pointu ; B bleue, un carré ; C jaune, une voile au bord courbé. Compte à rebours de 10 s. | Question ! Un seul bateau a une voile en triangle. Lequel ? Suis le bord des voiles avec ton doigt ! Puis choisis. A : la voile rouge. B : la voile bleue. C : la voile jaune. |
| 01b-reponse | Les trois côtés de la voile rouge s'allument ; A s'éclaire ; le bateau rouge file devant. | Réponse A ! La voile rouge a trois côtés bien droits : c'est un triangle. La bleue a quatre côtés. Et la jaune a un bord courbé. Le bateau rouge a gagné ! |
| 02-fin | Un morceau de fromage en triangle, un toit par la fenêtre. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Cherche un triangle dans la maison, et fais le tour avec ton doigt. À bientôt ! |

---

## 34 — « Ranger par formes » (`gs_forme_classer`)

### Paysage — « Les panneaux de la route »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le bord d'une route, un camion orange ; Kenza, agente des routes, gilet jaune ; des panneaux par terre, avec des dessins et aucun mot. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis au bord de la route, avec Kenza. Kenza pose les panneaux, pour que tout le monde roule bien. Oh ! Les panneaux sont tout mélangés. Aujourd'hui, on les range par formes. |
| 01-formes | Trois panneaux passent l'un après l'autre : un triangle, un disque, un carré ; chacun s'allume. | Regarde les formes des panneaux. Un triangle, ça veut dire : attention, danger ! Un disque, c'est un ordre : il faut obéir. Et un carré, ça donne un renseignement. |
| 02-couleur | Un triangle bordé de rouge et un disque bordé de rouge ; la couleur s'éteint, les formes restent ; chacun va dans sa caisse. | Ces deux panneaux ont le même bord rouge. Est-ce que je les range ensemble ? Non ! Je regarde la forme, pas la couleur. Celui-ci a trois côtés : avec les triangles. Celui-là n'a pas de sommet : avec les disques. |
| 03-question | Ti Margo tient un panneau en triangle, un sommet en bas. Choix en dessins : trois caisses ouvertes, deux panneaux dans chacune : A caisse jaune, des triangles ; B caisse bleue, des disques ; C caisse verte, des carrés. | Question ! Dans quelle caisse est-ce que je range ce panneau ? Regarde bien ses côtés ! Puis choisis. A : la caisse jaune. B : la caisse bleue. C : la caisse verte. |
| 03b-reponse | Les trois côtés du panneau s'allument ; il va dans la caisse jaune ; A s'éclaire ; petite image : une voiture qui s'arrête pour en laisser passer une autre. | Réponse A ! Il a trois côtés : c'est un triangle, avec un sommet en bas. Il va avec les triangles ! Et sur la route, il veut dire : laisse passer les autres. |
| 04-question | Choix en dessins : trois caisses : A rose, trois disques et un carré ; B orange, trois rectangles et un triangle ; C violette, trois triangles, un grand, un petit, un penché. | Question ! Une seule caisse est bien rangée : dedans, il n'y a qu'une sorte de forme. Laquelle ? Regarde toutes les formes ! Puis choisis. A : la caisse rose. B : la caisse orange. C : la caisse violette. |
| 04b-reponse | Les trois triangles s'allument ; C s'éclaire ; dans les autres caisses, l'intrus sort et sautille. | Réponse C ! Dans la caisse violette, il n'y a que des triangles : un grand, un petit, et un penché. Dans la rose, un carré s'est glissé avec les disques. Et dans l'orange, il y a un triangle avec les rectangles. Tout est rangé, on peut partir ! |
| 05-appris | Trois dessins sans texte : une couleur qui s'éteint ; trois côtés allumés ; une caisse avec une seule sorte de forme. Ti Margo pouce levé. | Ce que tu as appris ! Pour ranger par formes, je ne regarde pas la couleur. Je regarde les côtés ! |
| 06-fin | Une rue, un panneau au loin. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Dans la rue, avec un grand, cherche un panneau en triangle, puis un panneau en disque. À bientôt ! |

### Short — « Les tapis de gymnastique »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase vu d'en haut, de gros tapis de couleur ; Ti Margo fait une roulade. | Salut ! C'est l'heure de la gymnastique. Je fais une roulade sur les gros tapis. Youpi ! |
| 01-question | Six tapis bien séparés, vus de dessus : trois triangles (un rouge droit, un bleu la tête en bas, un vert tout plat), deux carrés, un disque. Choix en dessins : mains + chiffre : A « 2 », B « 3 », C « 5 ». Compte à rebours de 10 s. | Question ! Je dois ranger tous les tapis en triangle. Combien y en a-t-il ? Montre-le avec tes doigts ! Puis choisis. A : deux. B : trois. C : cinq. |
| 01b-reponse | Les triangles s'allument un à un et glissent ensemble, bulle 1, 2, 3 ; B s'éclaire. | Réponse B ! Un triangle rouge. Et encore un, le bleu, la tête en bas : ça fait deux. Et encore un, le vert, tout plat : ça fait trois. Trois triangles ! Deux, j'ai oublié le tout plat. Et cinq, j'ai compté aussi les deux carrés. |
| 02-fin | Des couvercles et des boîtes sur un tapis, en deux tas. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Avec un grand, prends des couvercles et des livres, et range-les par formes. À bientôt ! |

---

## 35 — « Nommer les formes » (`gs_forme_nommer`)

### Paysage — « Le décor du théâtre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une scène de théâtre, un grand fond bleu nuit ; Martin, décorateur, tout en haut d'une échelle ; de grandes pièces de bois peint par terre. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis au théâtre, avec Martin. Martin est décorateur : il fabrique les décors, des maisons, des châteaux, des forêts. Il est en haut de l'échelle, et il a besoin de moi. Il me dit le nom d'une forme, et je la lui donne ! |
| 01-noms | Quatre grandes pièces ; chacune s'allume, ses côtés aussi ; le disque roule un peu. | Voici le carré : quatre côtés, tous pareils. Voici le rectangle : deux côtés longs, et deux côtés courts. Voici le triangle : trois côtés. Et voici le disque : il n'a pas de sommet, et il roule ! |
| 02-toit | Ti Margo tend le triangle : il devient le toit ; puis le disque : il devient la lune. | Martin dit : donne-moi le triangle ! Tiens ! C'est le toit de la maison. Martin dit : donne-moi le disque ! Tiens ! C'est la lune. |
| 03-question | La maison sans porte. Choix en dessins : A un triangle rouge ; B un rectangle vert, couché ; C un disque bleu. | Question ! Martin dit : donne-moi le rectangle, pour faire la porte ! Quelle pièce est-ce que je lui donne ? Montre-la avec ton doigt ! Puis choisis. A : la pièce rouge. B : la pièce verte. C : la pièce bleue. |
| 03b-reponse | La pièce verte se redresse et devient la porte ; B s'éclaire. | Réponse B ! La verte a deux côtés longs, et deux côtés courts : c'est le rectangle. Il était couché. Je le redresse, et voilà la porte ! La rouge est un triangle. Et la bleue est un disque. |
| 04-question | Le mur sans fenêtre. Choix en dessins : A un rectangle jaune ; B un triangle orange ; C un carré violet, penché sur un sommet. | Question ! Martin dit : donne-moi le carré, pour faire la fenêtre ! Quelle pièce est-ce que je lui donne ? Regarde bien les côtés ! Puis choisis. A : la pièce jaune. B : la pièce orange. C : la pièce violette. |
| 04b-reponse | La pièce violette se redresse, ses quatre côtés pareils s'allument ; elle devient la fenêtre, une lumière s'y allume ; C s'éclaire. | Réponse C ! La violette a quatre côtés, tous pareils : c'est le carré. Il était penché. Je le redresse, et voilà la fenêtre ! La jaune a deux côtés plus longs. Et l'orange a trois côtés. Le décor est prêt : le spectacle commence ! |
| 05-appris | Quatre dessins sans texte : carré, rectangle, triangle, disque, allumés un à un avec la voix. Ti Margo pouce levé. | Ce que tu as appris ! Le carré, le rectangle, le triangle et le disque : je sais dire leur nom, même quand ils sont penchés ! |
| 06-fin | Une fenêtre, une porte, une assiette. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Regarde autour de toi : trouve un disque, puis un rectangle. À bientôt ! |

### Short — « Les cibles du tir à l'arc »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré, trois grandes cibles ; Ti Margo tient un petit arc et une flèche à ventouse. | Salut ! Aujourd'hui, je fais du tir à l'arc. Ma flèche a une ventouse au bout : elle se colle ! |
| 01-question | Trois grandes cibles : A rouge, un triangle la tête en bas ; B bleue, un carré ; C jaune, un disque. Compte à rebours de 10 s. | Question ! Je dois viser le triangle. Quelle est ma cible ? Montre-la avec ton doigt ! Puis choisis. A : la cible rouge. B : la cible bleue. C : la cible jaune. |
| 01b-reponse | La flèche part et se colle au milieu du triangle, poc ; ses côtés s'allument ; A s'éclaire. | Réponse A ! La cible rouge a trois côtés : c'est le triangle. Il a la tête en bas, mais c'est bien lui. La bleue est un carré. Et la jaune est un disque. Attention… Poc ! En plein milieu ! |
| 02-fin | Une chaussette en boule vole vers un coussin carré. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Un grand dit le nom d'une forme, et toi, tu cours la toucher dans la maison. À bientôt ! |

---

## 36 — « Puzzles et pavages » (`gs_forme_assembler`)

### Paysage — « Les images de la mosaïste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier, des pots de carreaux de couleur ; Louise, mosaïste, devant un grand mur blanc. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis chez Louise. Louise est mosaïste : avec des morceaux de carreaux, elle fait de grandes images. C'est comme un puzzle ! Aujourd'hui, on va trouver les bons morceaux. |
| 01-deux | Deux grands triangles pareils glissent l'un vers l'autre et forment un carré ; ils s'écartent, puis se rejoignent. | Regarde : deux triangles pareils. Je les mets l'un contre l'autre… Oh ! Ça fait un carré ! Avec des petites formes, on fabrique une autre forme. |
| 02-trou | Un trou carré dans le mur ; un petit carré : il reste du vide ; un grand carré : il dépasse ; le bon : toc. | Il y a un trou dans le mur. Ce morceau est trop petit : il reste du vide. Celui-ci est trop grand : il dépasse. Et celui-là… toc ! Il faut la bonne forme, et la bonne taille. |
| 03-question | Un grand bateau en mosaïque ; il manque la voile : un trou en triangle. Choix en dessins, à la vraie taille : A un carré jaune ; B un petit triangle vert ; C un triangle rouge de la bonne taille, la tête en bas. | Question ! Il manque la voile du bateau. Quel morceau va dans le trou ? Regarde la forme, et la taille ! Puis choisis. A : le morceau jaune. B : le morceau vert. C : le morceau rouge. |
| 03b-reponse | Le rouge tourne et entre dans le trou, toc ; C s'éclaire ; puis le vert essaie : du vide reste autour. | Réponse C ! Je tourne le morceau rouge… Toc ! Il remplit tout le trou. Le vert est un triangle aussi, mais il est trop petit : il reste du vide. Et le jaune est un carré : il n'entre pas. |
| 04-question | Un grand poisson : un corps en carré penché, coupé en deux grands triangles, et une queue, un petit triangle ; les traits se voient. Choix en dessins : trois boîtes, les pièces en vrac à la même taille : A bleue, deux grands triangles et un petit ; B rose, un grand triangle et un petit ; C orange, deux carrés et un petit triangle. | Question ! Louise veut faire ce poisson. Dans quelle boîte y a-t-il tous les bons morceaux ? Montre chaque morceau avec ton doigt ! Puis choisis. A : la boîte bleue. B : la boîte rose. C : la boîte orange. |
| 04b-reponse | Les morceaux de la boîte bleue s'envolent : les deux grands triangles font le corps, le petit fait la queue ; A s'éclaire ; le poisson fait un clin d'œil. | Réponse A ! Deux grands triangles, l'un contre l'autre : c'est le corps. Et un petit triangle : c'est la queue ! Dans la boîte rose, il manque un grand triangle. Et dans la boîte orange, ce sont des carrés : ça ne va pas. |
| 05-appris | Trois dessins sans texte : deux triangles qui font un carré ; un morceau qui tourne ; un trou bien rempli. Ti Margo pouce levé. | Ce que tu as appris ! Pour remplir un trou, je cherche la bonne forme, et la bonne taille. Et je peux tourner le morceau ! |
| 06-fin | Un carré de papier coupé en deux triangles. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Avec un grand, coupe un carré de papier en deux triangles, et refais le carré. À bientôt ! |

### Short — « Le pont des ours blancs »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La banquise, un grand soleil bas ; un pont de glace avec un trou ; un bébé ours blanc d'un côté, sa maman de l'autre. Ti Margo, bonnet et moufles. | Salut ! Brrr, il fait froid ! Le petit ours blanc veut rejoindre sa maman. Mais il y a un trou dans le pont de glace ! |
| 01-question | Le trou, un long rectangle couché. Choix en dessins, trois blocs vus de face, à la vraie taille : A un rectangle blanc trop court ; B un long rectangle bleu, debout ; C un triangle vert. Compte à rebours de 10 s. | Question ! Quel bloc de glace remplit tout le trou ? Tourne-le dans ta tête ! Puis choisis. A : le bloc blanc. B : le bloc bleu. C : le bloc vert. |
| 01b-reponse | Le bloc bleu se couche et glisse dans le trou, toc ; B s'éclaire ; le bébé traverse et se blottit contre sa maman. | Réponse B ! Je couche le bloc bleu… Toc ! Il remplit tout le trou. Le blanc est trop court : il reste du vide. Et le vert est un triangle : il n'a pas la forme du trou. Le petit ours blanc traverse. Un gros câlin ! |
| 02-fin | Un puzzle avec une pièce à poser. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Prends un puzzle, et tourne chaque pièce avant de la poser. À bientôt ! |

---

## 37 — « Ça roule ou pas ? » (`gs_solide_decrire`, avec de vrais objets)

### Paysage — « Les boîtes de l'épicier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite épicerie, des étagères pleines ; Omar, épicier, tablier bleu ; une grande planche en pente. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis à l'épicerie, chez Omar. Omar est épicier : il vend des boîtes, des paquets et des fruits. Oups, une orange est tombée, et elle roule ! Aujourd'hui, on va voir ce qui roule, et ce qui ne roule pas. |
| 01-pente | Une orange en haut de la planche : elle roule. Un paquet de riz : il reste posé. | Je pose l'orange en haut de la planche. Elle roule ! L'orange est une boule : elle roule dans tous les sens. Je pose un paquet de riz. Il ne roule pas : il est plat de tous les côtés. |
| 02-conserve | Une boîte de conserve couchée roule ; puis debout, elle reste posée. | Et la boîte de conserve ? Je la couche : elle roule ! Je la mets debout : elle ne roule plus. Elle a un côté courbé, et deux bouts plats. |
| 03-question | Omar commence une pile. Choix en dessins : A une boîte de biscuits bien plate ; B une orange ; C une boîte de conserve couchée. | Question ! Omar veut faire une tour. Que met-il tout en bas, pour que la tour ne tombe pas ? Réfléchis : qu'est-ce qui ne roule pas ? Puis choisis. A : la boîte de biscuits. B : l'orange. C : la boîte de conserve, couchée. |
| 03b-reponse | La tour monte sur la boîte de biscuits ; A s'éclaire ; sur l'orange, puis sur la conserve couchée, la tour glisse. | Réponse A ! La boîte de biscuits est plate : elle ne roule pas, et la tour tient bien. L'orange roule. Et la boîte de conserve roule aussi, quand elle est couchée. Patatras ! |
| 04-trace | Un plateau de farine vu d'en haut ; le bout de la boîte de conserve s'appuie, puis se lève : un disque dans la farine. | Maintenant, j'appuie le bout de la boîte de conserve dans la farine. Je la soulève… Elle a laissé une trace. Regarde : c'est un disque ! |
| 05-question | Le plateau vu d'en haut, une trace en carré. Choix en dessins : A la boîte de conserve ; B un gros savon en cube ; C l'orange. | Question ! Voici une autre trace dans la farine : un carré. Qui a laissé cette trace ? Pose chaque objet dans ta tête ! Puis choisis. A : la boîte de conserve. B : le gros savon. C : l'orange. |
| 05b-reponse | Le savon s'appuie sur la trace : elle correspond ; il se tourne, et laisse un autre carré ; B s'éclaire. | Réponse B ! Le savon est un cube : je le pose, et il laisse un carré. Je le tourne : encore un carré ! La boîte de conserve laisse un disque. Et l'orange roule : elle ne laisse pas de carré. |
| 06-appris | Trois dessins sans texte : l'orange qui roule ; la tour sur la boîte plate ; une trace carrée. Ti Margo pouce levé. | Ce que tu as appris ! Une boule roule dans tous les sens. Ce qui est plat ne roule pas, et on peut l'empiler ! |
| 07-fin | Un livre incliné, une balle, une petite boîte. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Avec un grand, penche un grand livre, et essaie : qu'est-ce qui roule ? À bientôt ! |

### Short — « La boule du bousier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chemin de terre au soleil, en gros plan ; un scarabée noir pousse une grosse boule brune avec ses pattes arrière. Ti Margo, à plat ventre, se bouche le nez et rit. | Salut ! Regarde ce petit scarabée : c'est un bousier. Il pousse une énorme boule ! Tu sais en quoi elle est faite ? En caca ! Et c'est son repas. Beurk ! |
| 01-question | Choix en dessins : A une boîte à chaussures ; B une boîte de conserve ; C une balle rouge. Compte à rebours de 10 s. | Question ! La boule du bousier roule dans tous les sens. Quel objet roule dans tous les sens, comme elle ? Fais-les rouler dans ta tête ! Puis choisis. A : la boîte à chaussures. B : la boîte de conserve. C : la balle. |
| 01b-reponse | La balle roule par ici, par là ; C s'éclaire ; la conserve roule seulement tout droit ; la boîte à chaussures ne bouge pas ; le bousier s'en va avec sa boule. | Réponse C ! La balle est une boule : elle roule par ici, par là, dans tous les sens. La boîte de conserve roule seulement quand elle est couchée. Et la boîte à chaussures ne roule pas du tout. Bon appétit, le bousier ! |
| 02-fin | Une balle et un rouleau de carton sur un tapis. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Pousse une balle avec ton nez, comme le bousier ! À bientôt ! |

---

## 38 — « Tracer à la règle » (`gs_regle_tracer`, avec de vrais objets)

### Paysage — « Les plans de l'architecte »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un bureau clair, une grande feuille, une maquette de maison ; Aline, architecte, un crayon derrière l'oreille. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis chez Aline. Aline est architecte : elle dessine les maisons avant qu'on les construise. Les murs doivent être bien droits ! Aujourd'hui, on apprend à tracer un trait avec une règle. |
| 01-sans | Ti Margo trace un trait à main levée : il fait des vagues ; la maison dessinée a un mur tout tordu. | J'essaie sans règle… Oh là là ! Mon trait fait des vagues. Mon mur est tout tordu ! |
| 02-geste | Vu de dessus, en grand : une main à plat au milieu de la règle, les doigts loin du bord ; le crayon glisse le long du bord ; la règle se lève. | Aline me montre. Je pose la règle. J'appuie au milieu, avec ma main bien à plat. Mes doigts restent loin du bord. Puis mon crayon glisse tout le long de la règle. Je lève la règle… Mon trait est bien droit ! |
| 03-question | Choix en dessins, vus de dessus : A règle jaune, un doigt dépasse du bord ; B règle bleue, la main à plat au milieu, les doigts loin du bord ; C règle rouge, un seul doigt tient le bout. | Question ! Quelle règle est bien tenue ? Fais le geste avec ta main ! Puis choisis. A : la règle jaune. B : la règle bleue. C : la règle rouge. |
| 03b-reponse | La bleue : le crayon file droit ; B s'éclaire. La jaune : le crayon contourne le doigt, une bosse. La rouge : la règle tourne, le trait part de travers. | Réponse B ! La main est bien à plat, au milieu : la règle ne bouge pas. Avec la jaune, un doigt dépasse : le trait fait une bosse ! Et avec la rouge, un seul doigt appuie au bout : la règle tourne. |
| 04-question | Une feuille avec deux gros points, un rouge et un bleu. Choix en dessins : A règle verte, son bord touche les deux points ; B règle orange, son bord touche seulement le point rouge ; C règle violette, son bord passe loin des deux points. | Question ! Je veux tracer un trait, du point rouge jusqu'au point bleu. Quelle règle est bien posée ? Suis le bord avec ton doigt ! Puis choisis. A : la règle verte. B : la règle orange. C : la règle violette. |
| 04b-reponse | Le crayon part du point rouge et arrive sur le bleu le long de la verte ; A s'éclaire ; le trait devient le mur d'une maison. | Réponse A ! Le bord de la règle verte touche les deux points. Mon crayon part du rouge… et il arrive au bleu. Bravo ! La règle orange touche un seul point. Et la violette ne touche pas les points. Regarde : mon trait, c'est le mur de la maison ! |
| 05-appris | Trois dessins sans texte : une main à plat sur la règle ; le crayon contre le bord ; un trait entre deux points. Ti Margo pouce levé. | Ce que tu as appris ! Je pose la règle sur les deux points, j'appuie au milieu avec ma main bien à plat, et mon crayon glisse le long du bord ! |
| 06-fin | Une feuille, une règle, un crayon, deux gros points. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Un grand dessine deux gros points, et toi, tu traces le trait avec une règle. À bientôt ! |

### Short — « Le fil de l'araignée »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin plein de rosée ; une petite araignée souriante entre deux grandes fleurs. Ti Margo tient une règle. | Salut ! Regarde cette petite araignée. Elle fabrique un fil, elle le tend, et hop, elle marche dessus ! |
| 01-question | Deux grandes fleurs. Choix en dessins, trois fils épais entre elles : A bleu, il fait des vagues ; B rose, il pend en faisant une grande courbe ; C doré, bien droit. Compte à rebours de 10 s. | Question ! L'araignée veut un fil bien droit, comme un trait fait à la règle. Quel fil est bien droit ? Suis-le avec ton doigt ! Puis choisis. A : le fil bleu. B : le fil rose. C : le fil doré. |
| 01b-reponse | Ti Margo pose sa règle contre le fil doré : il suit tout le bord ; C s'éclaire ; l'araignée traverse. | Réponse C ! Je pose ma règle contre le fil doré. Il touche la règle tout le long : il est bien droit ! Le bleu fait des vagues. Et le rose fait une grande courbe. L'araignée traverse. Bravo, l'acrobate ! |
| 02-fin | Une ficelle tendue entre deux mains. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Avec un grand, tiens une ficelle, chacun son bout. Tirez doucement : elle devient toute droite ! À bientôt ! |

---

## 39 — « Où est-il ? » (`gs_espace_position`)

### Paysage — « Les objets oubliés de l'hôtel »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande chambre d'hôtel, un lit défait, un fauteuil, un rideau ; Denis, employé d'hôtel, des draps dans les bras. Ti Margo arrive. Ceinture blanche. | Salut ! Je suis dans un hôtel, avec Denis. Denis s'occupe des chambres : il fait les lits, et il range tout. Les voyageurs oublient toujours quelque chose ! Aujourd'hui, on va chercher les objets oubliés. |
| 01-sur-sous | Un chapeau posé sur le lit s'allume ; Ti Margo se baisse : deux pantoufles sous le lit. | Le chapeau est sur le lit : il est posé dessus. Et là, en bas ? Des pantoufles ! Elles sont sous le lit. |
| 02-devant | Une valise devant le rideau ; une guitare derrière le rideau : seul le manche dépasse. | La valise est devant le rideau : je la vois en entier. La guitare est derrière le rideau : il en cache un grand bout. |
| 03-question | Un gros fauteuil : un livre posé dessus, un ballon devant, un ours en peluche derrière (la tête et un bras dépassent). Choix en dessins : A le livre ; B le ballon ; C l'ours en peluche. | Question ! Une petite fille a oublié son jouet derrière le fauteuil. Qu'est-ce que c'est ? Montre-le avec ton doigt ! Puis choisis. A : le livre. B : le ballon. C : l'ours en peluche. |
| 03b-reponse | Ti Margo passe derrière le fauteuil et sort l'ours en entier ; C s'éclaire. | Réponse C ! L'ours est derrière le fauteuil : le fauteuil le cache un peu. Le livre est sur le fauteuil. Et le ballon est devant. Je t'ai trouvé, petit ours ! |
| 04-question | Une étagère, cinq objets bien écartés, dans cet ordre : un livre, une lampe, un réveil, un vase, un chapeau. Choix en dessins : A le chapeau ; B le réveil ; C le livre. | Question ! Un monsieur a oublié un objet sur l'étagère. Il est entre la lampe et le vase. Qu'est-ce que c'est ? Pose un doigt sur la lampe, et un doigt sur le vase ! Puis choisis. A : le chapeau. B : le réveil. C : le livre. |
| 04b-reponse | La lampe s'allume d'un côté, le vase de l'autre, puis le réveil, qui sonne ; B s'éclaire. | Réponse B ! D'un côté, il y a la lampe. De l'autre côté, il y a le vase. Et entre les deux, le réveil ! Dring ! Le livre est à côté de la lampe. Et le chapeau est à côté du vase. |
| 05-appris | Quatre dessins sans texte, un même ballon et une boîte : dessus, dessous, derrière, puis entre deux boîtes. Ti Margo pouce levé. | Ce que tu as appris ! Sur, sous, devant, derrière, entre : avec ces mots, je peux dire où sont les choses, et on les retrouve ! |
| 06-fin | Une chaise, un doudou dessous. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Un grand cache ton doudou, et il te dit : il est sous la table, ou derrière le rideau. À toi de le trouver ! À bientôt ! |

### Short — « Les animaux de la savane »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La savane au soleil couchant, un point d'eau ; de grands animaux arrivent. Ti Margo, jumelles et chapeau. | Salut ! Dans la savane, il fait très chaud. Alors, le soir, tous les animaux viennent boire. |
| 01-question | Cinq animaux en rang, bien écartés, de face : l'autruche, le zèbre, le lion, le rhinocéros, l'hippopotame. Choix en dessins : A le lion ; B le zèbre ; C l'hippopotame. Compte à rebours de 10 s. | Question ! Regarde les animaux au bord de l'eau. Qui est au milieu ? Montre-le avec ton doigt ! Puis choisis. A : le lion. B : le zèbre. C : l'hippopotame. |
| 01b-reponse | Deux animaux s'allument d'un côté, puis deux de l'autre, puis le lion seul ; A s'éclaire ; il secoue sa crinière et boit. | Réponse A ! D'un côté, il y a deux animaux. De l'autre côté, il y a aussi deux animaux. Et au milieu, le lion ! Le zèbre est entre l'autruche et le lion. Et l'hippopotame est tout au bout. À ta santé, le lion ! |
| 02-fin | Cinq peluches en rang sur un tapis. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Mets cinq jouets en rang, et montre celui qui est au milieu. À bientôt ! |

---

## 40 — « Gauche, droite » (`gs_espace_gauche_droite`)

### Paysage — « Les pizzas de la livreuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite ville le soir ; Salomé, livreuse, casque et vélo à grosse caisse ; une boîte de pizza qui fume. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis avec Salomé. Salomé est livreuse : elle apporte les pizzas toutes chaudes, à vélo. Pour ne pas se perdre, elle doit connaître sa gauche et sa droite. On apprend avec elle ! |
| 01-mains | Salomé vue de dos, debout, un gant rouge à la main droite, un gant bleu à la main gauche ; Ti Margo, de dos aussi, lève la même main. | Mets-toi derrière Salomé, comme moi. On la voit de dos. Elle lève sa main droite : c'est le gant rouge. Lève ta main droite, du même côté ! Maintenant, elle lève sa main gauche : c'est le gant bleu. Lève ta main gauche ! |
| 02-tourne | Vue de derrière le vélo, un croisement ; Salomé tend le bras droit et tourne à droite ; retour, elle tend le bras gauche et tourne à gauche. | Voici un croisement. Salomé tend sa main droite : elle tourne à droite. Et cette fois, elle tend sa main gauche : elle tourne à gauche. |
| 03-question | Salomé de dos, sans gants : une pizza dans la main gauche, une clé dans la main droite, un sac sur le dos. Choix en dessins : A la pizza ; B la clé ; C le sac. | Question ! Salomé est de dos. Qu'est-ce qu'elle tient dans sa main gauche ? Lève ta main gauche, comme elle ! Puis choisis. A : la pizza. B : la clé. C : le sac. |
| 03b-reponse | Ti Margo, de dos, lève la main gauche ; la même main de Salomé s'allume ; A s'éclaire. | Réponse A ! Je lève ma main gauche. Du même côté, Salomé tient la pizza. La clé est dans sa main droite. Et le sac est sur son dos. |
| 04-question | Vue de derrière le vélo, un croisement, trois grandes maisons : jaune au bout du chemin de gauche, bleue tout droit, verte au bout du chemin de droite. Choix en dessins : A la jaune ; B la bleue ; C la verte. | Question ! Salomé arrive au croisement. Elle doit tourner à droite. Devant quelle maison va-t-elle arriver ? Tends ta main droite ! Puis choisis. A : la maison jaune. B : la maison bleue. C : la maison verte. |
| 04b-reponse | Salomé tend le bras droit, tourne et sonne à la maison verte ; C s'éclaire ; la porte s'ouvre. | Réponse C ! Je tends ma main droite : c'est de ce côté. Salomé tourne à droite, et elle arrive à la maison verte. La maison jaune est à gauche. Et la maison bleue est tout droit. Ding dong ! Bon appétit ! |
| 05-appris | Trois dessins sans texte : Ti Margo de dos, une main levée ; l'autre main ; le vélo qui tourne. Ti Margo pouce levé. | Ce que tu as appris ! Quand quelqu'un est de dos, sa droite est du même côté que ma droite. Et sa gauche, du même côté que ma gauche ! |
| 06-fin | Une main avec un élastique de couleur au poignet. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Un grand dit : droite, ou gauche ! Et toi, tu sautes de ce côté. À bientôt ! |

### Short — « Le gardien de but »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stade, un grand but ; Ti Margo vu DE DOS, gants aux mains, face au terrain. | Salut ! Aujourd'hui, je garde le but. Tu es derrière moi : tu me vois de dos. Personne ne passera ! |
| 01-question | Ti Margo de dos, au milieu du but ; trois gros ballons arrivent : A jaune, du côté gauche ; B orange, du côté droit ; C bleu, tout droit sur lui. Compte à rebours de 10 s. | Question ! Trois ballons arrivent ! Je plonge à droite. Quel ballon est-ce que j'attrape ? Tends ta main droite, comme moi ! Puis choisis. A : le ballon jaune. B : le ballon orange. C : le ballon bleu. |
| 01b-reponse | Ti Margo tend la main droite, plonge et attrape le ballon orange ; B s'éclaire ; les deux autres rebondissent sur les poteaux. | Réponse B ! Ma main droite est de ce côté. Je plonge… et j'attrape le ballon orange ! Le jaune arrive à gauche. Et le bleu arrive tout droit. Ouf, ils tapent les poteaux ! |
| 02-fin | Une balle en mousse roule vers un enfant vu de dos. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Un grand te lance une balle, et tu l'attrapes avec ta main droite, puis avec ta main gauche. À bientôt ! |

---

## 41 — « Le chemin en flèches » (`gs_espace_fleches`)

### Paysage — « Le robot du roboticien »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand entrepôt, un sol à cases vu d'en haut ; un petit robot rond et souriant ; Théo, roboticien, une tablette à la main. Ti Margo arrive. Ceinture jaune. | Salut ! Je suis avec Théo. Théo fabrique des robots. Ce petit robot va chercher les colis. Il ne comprend pas les mots : il comprend seulement les flèches ! Aujourd'hui, on lui montre le chemin. |
| 01-une | Le sol à cases vu d'en haut ; une flèche vers la droite s'allume, le robot avance d'une case ; une flèche vers le haut, le robot monte d'une case. | Une flèche, c'est une case. Flèche vers la droite : le robot avance d'une case vers la droite. Flèche vers le haut : le robot avance d'une case vers le haut. |
| 02-suite | Trois flèches en rang : droite, droite, haut ; chacune s'allume quand le robot fait son pas ; il arrive sur un colis vert. | Et avec trois flèches ? Je les suis une par une. Vers la droite. Encore vers la droite. Et vers le haut. Le robot a trouvé le colis ! |
| 03-question | Le robot en bas à gauche. Quatre flèches : droite, droite, haut, haut. Trois colis : le rouge à l'arrivée, le jaune une case plus tôt (sous le rouge), le bleu tout en haut au-dessus du départ. Choix en dessins : A le jaune ; B le rouge ; C le bleu. | Question ! Voici les flèches : vers la droite, vers la droite, vers le haut, vers le haut. Quel colis le robot va-t-il trouver à la fin ? Suis les flèches avec ton doigt ! Puis choisis. A : le colis jaune. B : le colis rouge. C : le colis bleu. |
| 03b-reponse | Chaque flèche s'allume, le robot avance d'une case ; il passe sur la case du colis jaune et s'arrête sur le rouge ; B s'éclaire. | Réponse B ! Vers la droite. Encore vers la droite. Vers le haut. Encore vers le haut. Le robot trouve le colis rouge ! Le jaune, il passe devant, mais il reste une flèche. Et pour le bleu, il ne fallait pas aller vers la droite. |
| 04-question | Le robot au milieu, en bas, sa pile est rouge ; la prise est une case plus haut et deux cases vers la gauche. Choix en dessins, trois rangées de grosses flèches : A vertes, haut, gauche ; B orange, haut, droite, droite ; C violettes, haut, gauche, gauche. | Question ! Le robot n'a plus de pile. Il doit aller jusqu'à la prise. Quelles flèches faut-il lui donner ? Essaie chaque chemin avec ton doigt ! Puis choisis. A : les flèches vertes. B : les flèches orange. C : les flèches violettes. |
| 04b-reponse | Le robot suit les violettes : haut, gauche, gauche ; il se branche, ses yeux brillent ; C s'éclaire ; puis en transparence, les deux autres chemins. | Réponse C ! Vers le haut. Vers la gauche. Encore vers la gauche. Et hop, le robot est branché ! Avec les vertes, il manque une flèche : le robot s'arrête trop tôt. Et avec les orange, il part du mauvais côté. |
| 05-appris | Trois dessins sans texte : une flèche et une case ; un doigt qui suit ; le robot sur sa prise. Ti Margo pouce levé. | Ce que tu as appris ! Une flèche, c'est une case. Je suis les flèches une par une, dans l'ordre, et j'arrive au bon endroit ! |
| 06-fin | Des carreaux par terre, une flèche en papier. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Tu es le robot ! Un grand te montre avec son bras de quel côté avancer, un pas à la fois. À bientôt ! |

### Short — « La petite tortue va à la mer »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plage au petit matin ; une bébé tortue sort du sable et secoue ses nageoires. Ti Margo, à plat ventre, chuchote. | Salut ! Chut… Une petite tortue vient de sortir de son œuf, dans le sable. Elle veut aller à la mer. On l'aide ? |
| 01-question | La plage vue d'en haut, des cases tracées dans le sable, la mer en bas ; la tortue en haut, au-dessus de l'algue. Trois flèches : droite, bas, bas. Au bord de l'eau, de gauche à droite : un coquillage rose, une algue verte, un rocher gris. Choix en dessins : A le rocher ; B l'algue ; C le coquillage. Compte à rebours de 10 s. | Question ! Voici le chemin : vers la droite, vers le bas, vers le bas. La tortue arrive à côté de quoi ? Suis les flèches avec ton doigt ! Puis choisis. A : le rocher. B : l'algue. C : le coquillage. |
| 01b-reponse | Chaque flèche s'allume, la tortue avance d'une case ; elle arrive au rocher ; A s'éclaire ; une vague l'emporte, elle nage. | Réponse A ! Vers la droite. Vers le bas. Encore vers le bas. Elle arrive au rocher ! L'algue, c'est si j'oublie la première flèche. Et le coquillage, c'est si je pars vers la gauche. Plouf ! Bon voyage, petite tortue ! |
| 02-fin | Des coussins posés par terre comme des cases. Ti Margo fait au revoir. | C'est fini. On éteint l'écran, et on joue… Pose des coussins par terre, et va de coussin en coussin, comme la tortue. À bientôt ! |
