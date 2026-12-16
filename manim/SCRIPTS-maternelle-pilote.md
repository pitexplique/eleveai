# Ti Margo : MATERNELLE, les 8 films pilotes (4 de MS, 4 de PS), 16/12/2026

✅ MS : « Go pour les voix » de Frédéric le 16/12/2026. Les 4 voix sont enregistrées (Julie, **débit −18**, plus lent que les films GS à −6).
JSON `manim/voix/margo-ms-{compter,autant,continuer,position}-paysage.json`, série `margo-ms-paysage`, instants des mots dans `margo-ms-paysage-cues.js`.
⚠️ `scripts/ti-margo-cues.py` a −6 écrit en dur : le relancer tel quel sur cette série décalerait les mots. Il faut −18.
🎨 **Dessins communs de la maternelle** : `prototypes/ti-margo/films/margo-dessins-maternelle.js` (suffixe `MA` : cadre sans rien à lire, main à l'oreille,
fin qui s'assombrit, Engel posé sur l'ardoise `engelMA`, panier et carton en deux morceaux, doudous assis, mains aux doigts écartés, jouets, manteaux).
Une session par classe (Frédéric, 16/12) : MS = films `margo-ms-paysage-*` ; PS = films `margo-ps-paysage-{voir,donner,plus,position}`, dans leur propre session.

Plan suivi : `manim/PLAN-petite-moyenne-section.md` (§1 bornes du BO, §2 écrans, §3 gestes, §9 films). La MS d'abord.

## Les règles de ces films

- **Un film par micro, en paysage seulement**, sans short. PS : 60 à 75 s. MS : environ 90 s à 1 min 40, mesuré sur les voix.
  Le plan (§9) demande 60 à 90 s en PS et 90 s à 2 min en MS.
- **Une seule idée par film**, un seul décor, peu d'objets, des plans longs et calmes. Pas de musique forte, pas de bruit soudain.
- **Rien à lire** : ni titre, ni lettre A, B, C, ni chiffre. L'enfant montre avec son doigt. La ceinture blanche est une couleur, sans légende.
- **Une question, puis un vrai silence de 10 s.** Rien ne bouge, aucun chiffre ne défile : Ti Margo attend, la main à l'oreille.
  Deux dessins au choix en PS, trois en MS. La voix nomme la bonne réponse par sa couleur ou sa place, et un halo doré la montre.
- **Jamais « faux »**, ni croix, ni rouge d'erreur : « On regarde ensemble. »
- **Nombres** : « une pomme, et encore une pomme, ça fait deux pommes ». Jamais d'étiquette 1, 2, 3 sur les objets.
  PS : on ne dit que « un » et « deux » dans ce pilote (le BO veut 2 très sûr avant 3). MS : jusqu'à six. Ni zéro, ni signe + ou =.
- **Engel est neutre** : aucun accord au masculin ni au féminin.
- **La fin** : « C'est fini. On éteint l'écran, et on joue », un jeu avec un adulte, « À bientôt ! ». L'écran s'assombrit doucement.
  Le film ne s'enchaîne jamais avec un autre.
- ⚠️ **À décider par Frédéric** : cette fin remplace « Entraîne-toi sur eleveai.fr, ou sur YouTube ». À 3 ou 4 ans, inviter l'enfant
  à aller sur YouTube contredit « cinq minutes ensemble, puis on éteint ».

| N° | Micro | Film | Situation | Réponse | Durée estimée |
|---|---|---|---|---|---|
| MS-01 | `ms_quantite_compter` | Les canards du bain | ranger les jouets du bain | à droite, la main de cinq doigts | ≈ 1 min 40 |
| MS-02 | `ms_comparer_autant` | Le goûter des doudous | jouer à la dînette | au milieu, le plateau bleu | ≈ 1 min 35 |
| MS-03 | `ms_motif_continuer` | Le collier d'Engel | préparer un cadeau | à gauche, la perle jaune | ≈ 1 min 40 |
| MS-04 | `ms_espace_position` | Le manteau jaune | arriver à l'école | à droite, le dernier crochet | ≈ 1 min 30 |
| PS-01 | `ps_quantite_voir` | Les bottes de pluie | sortir sous la pluie | à droite, la feuille aux deux escargots | ≈ 1 min 00 |
| PS-02 | `ps_quantite_donner` | La compote de Papi | cuisiner en famille | à gauche, le bol bleu | ≈ 1 min 05 |
| PS-03 | `ps_comparer_plus_moins` | Les feuilles du parc | ramasser au parc | à droite, la couverture rouge | ≈ 1 min 15 |
| PS-04 | `ps_espace_position` | Engel et le carton | jouer dans le salon | à gauche, Engel dans le panier | ≈ 1 min 05 |

MS : voix mesurée. PS : estimation à 2,2 mots par seconde, sans doute un peu courte. On ajoute 10 s de silence après la question
et 2 s de calme après chaque autre scène.

---

# MOYENNE SECTION (4 ans)

## MS-01 — « Les canards du bain » (`ms_quantite_compter`)

**Idée unique** : je touche chaque objet une seule fois et je le range ; le dernier nombre dit, c'est combien il y en a.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Une salle de bain claire. La baignoire est vide, six canards jaunes sont au fond, en vrac, des gros et des petits. Ti Margo, une serviette sur l'épaule, arrive avec un panier. | Coucou ! Le bain est fini, l'eau est partie. Mais il reste mes canards dans la baignoire ! |
| 01-compter | Ti Margo touche un canard, puis le pose dans le panier. À chaque canard, un doigt de plus se lève sur le dessin de main, au-dessus du panier : une main entière, puis un doigt de l'autre main. | Combien de canards ? Je touche un canard, et je le range dans mon panier. Un canard. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Et encore un, ça fait six. |
| 02-dernier | La baignoire est vide. Les six canards brillent ensemble dans le panier, rangés par trois et trois. | Tous les canards sont rangés. J'ai dit six : il y a six canards dans mon panier. |
| 03-question | Sur le tapis de bain, cinq petits bateaux posés en rond. Dessous, trois mains : à gauche quatre doigts levés, au milieu trois, à droite cinq. Silence de 10 s. | À toi ! Voici mes bateaux. Compte-les avec ton doigt. Puis montre la main qui lève autant de doigts. |
| 03b-reponse | Ti Margo touche chaque bateau et le range dans le panier ; un doigt se lève à chaque fois. La main de droite s'éclaire. | On compte ensemble. Un bateau. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Et encore un, ça fait cinq. Cinq bateaux, cinq doigts : c'est toute la main ! |
| 04-jeu | Une boîte et des jouets. Ti Margo fait au revoir, l'écran s'assombrit. | C'est fini. On éteint l'écran, et on joue. Avec un grand, range cinq jouets dans une boîte, un par un. À bientôt ! |

- **Question** : combien de bateaux ? **Bonne réponse** : cinq, la main de droite. Quatre : un bateau oublié.
- **Jeu sans écran** : cinq jouets en rond par terre. L'enfant en touche un, le met dans la boîte, et l'adulte dit avec lui « et encore un, ça fait… ».
  À la fin : « Alors, combien de jouets dans la boîte ? » Essayer ensuite avec quatre, puis six. ⚠️ Le jeu se fait au sec, pas dans le bain.
- **Dessins à réutiliser** : `canardDS` (`margo-gs-deux.js`, à passer en jaune : seule la tête change de couleur aujourd'hui), `baignoire` (`bassin.js`),
  `mainsGS` et `mainToucheGS` (`margo-dessins-gs.js`), `panierLingeE` (`margo-dessins-ce1.js`).
- **Il manque** : le décor de salle de bain, une baignoire vue un peu de dessus (on doit voir les canards au fond), le petit bateau jouet.

## MS-02 — « Le goûter des doudous » (`ms_comparer_autant`)

**Idée unique** : un verre pour chaque assiette ; s'il n'en manque pas et qu'il n'en reste pas, il y en a autant.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Une chambre d'enfant, une nappe sur le tapis. Trois doudous assis : un ours, un lapin, un éléphant. Devant chacun, une petite assiette. Ti Margo arrive avec un plateau de trois verres. | Coucou ! C'est l'heure du goûter, et mes doudous ont soif. Chaque doudou a une assiette. Il faut un verre pour chaque assiette. |
| 01-un-pour-un | Ti Margo pose un verre à côté de chaque assiette, sans se presser. À chaque verre posé, l'assiette et son verre s'éclairent ensemble. | Un verre pour cette assiette. Un verre pour cette assiette. Et un verre pour cette assiette. |
| 02-autant | Le plateau est vide, Ti Margo le montre. Les trois paires brillent. | Regarde : il ne manque pas de verre, et il n'en reste pas. Il y a autant de verres que d'assiettes ! |
| 03-question | Les verres sont repartis. Un quatrième doudou, un chat gris (pas Engel), s'assoit avec son assiette. Dessous, trois plateaux : à gauche rouge (six verres), au milieu bleu (quatre), à droite jaune (trois). Silence de 10 s. | Oh ! Un autre doudou arrive, avec son assiette. J'enlève les verres, et on recommence. À toi ! Sur quel plateau y a-t-il juste un verre pour chaque assiette ? Montre-le avec ton doigt. |
| 03b-reponse | Les quatre verres du plateau bleu vont un par un à côté des quatre assiettes. Puis, au plateau rouge, deux verres restent ; au plateau jaune, une assiette attend. | On regarde ensemble. C'est le plateau bleu ! Un verre pour chaque assiette, et il n'en reste pas. Sur le plateau rouge, il y a trop de verres. Sur le plateau jaune, il n'y en a pas assez. |
| 04-jeu | Une vraie table, des verres. Ti Margo fait au revoir, l'écran s'assombrit. | C'est fini. On éteint l'écran, et on joue. Avec un grand, mets la table : un verre pour chaque personne. À bientôt ! |

- **Question** : quel plateau a juste assez de verres ? **Bonne réponse** : le plateau bleu, au milieu (quatre verres, quatre assiettes).
- **Jeu sans écran** : mettre la table avec des gobelets en plastique. L'adulte demande : « Est-ce qu'il en manque ? Est-ce qu'il en reste ? »
- **Aucun nombre n'est dit** : on donne un par un, c'est l'idée de la micro. L'adulte peut compter après.
- **Dessins à réutiliser** : `assietteAU` et `verreAU` (`margo-gs-paysage-autant.js`), `oursonE` (`cp-entier3-dessins.js`), `lapinCraie`,
  `elephantCraie` et `chatCraie` (`cp-masse.js`), `nappeE` (`margo-dessins-ce1.js`), une chambre (`chambreDo7E`, `margo-do-ce1-calendrier.js`).
- **Il manque** : les trois doudous assis dans le même style, les trois plateaux de couleur. La maquette `prototypes/maternelle/index.html` montre déjà la mise en page.

## MS-03 — « Le collier d'Engel » (`ms_motif_continuer`)

**Idée unique** : pour continuer, je dis les couleurs tout haut et j'entends ce qui revient.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Une table près d'une fenêtre, un fil tendu, un bol de grosses perles. Engel, le chat blanc, regarde, la queue qui bouge. | Coucou ! C'est la fête d'Engel. Je prépare un collier ! |
| 01-regle | Sur le fil, six grosses perles : bleue, jaune, bleue, jaune, bleue, jaune. Chaque perle grossit un peu quand sa couleur est dite. | Écoute, je dis les couleurs tout haut. Bleue, jaune. Bleue, jaune. Bleue, jaune. C'est toujours pareil : une bleue, une jaune. |
| 02-continuer | Ti Margo prend une perle bleue et l'enfile, puis une perle jaune. Le collier a huit perles. | Alors, je continue. Après la jaune, je mets une bleue. Et après la bleue, je mets une jaune. |
| 03-question | Un autre fil : bleue, jaune, jaune, bleue, jaune, jaune, bleue, jaune, puis une place vide qui brille. Dessous, trois perles : à gauche jaune, au milieu rouge, à droite bleue. Silence de 10 s. | À toi ! Voici un autre collier. Dis les couleurs avec moi. Bleue, jaune, jaune. Bleue, jaune, jaune. Bleue, jaune… Quelle perle vient après ? Montre-la avec ton doigt. |
| 03b-reponse | La perle jaune glisse dans la place vide. Les trois groupes s'éclairent l'un après l'autre. Puis Engel porte le collier et plisse les yeux de plaisir. | On écoute ensemble. Bleue, jaune, jaune. Bleue, jaune, jaune. Bleue, jaune, jaune. C'est la perle jaune ! Le collier est fini. Il est pour toi, Engel ! |
| 04-jeu | Un livre, une chaussure, un livre, une chaussure, en ligne par terre. Ti Margo et Engel font au revoir, l'écran s'assombrit. | C'est fini. On éteint l'écran, et on joue. Avec un grand, pose par terre un livre, une chaussure, un livre, une chaussure. Et après ? À bientôt ! |

- **Question** : quelle perle vient après ? **Bonne réponse** : la jaune, à gauche. La bleue, c'est l'enfant qui a gardé la règle du premier collier.
- **Jeu sans écran** : une file de livres et de chaussures dans le couloir, dite tout haut en marchant. ⚠️ Pas de petites perles ni de petits objets à cet âge.
- **Dessins à réutiliser** : `perleE` (`cp-entier3-dessins.js`) ou `perleDo13E` (`margo-do-ce1-motif.js`), `creerEngel` (`engel.js`), `mainToucheGS`.
- **Il manque** : Engel et Ti Margo ensemble dans la même scène (à essayer), le collier autour du cou d'Engel.

## MS-04 — « Le manteau jaune » (`ms_espace_position`)

**Idée unique** : « entre », c'est avec un voisin de chaque côté. Les autres mots de la micro (en haut, en bas, à gauche, à droite) restent pour le coach.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Le couloir de l'école, une rangée de crochets. Ti Margo entre avec un manteau jaune sur le bras. | Coucou ! J'arrive à l'école. Où est-ce que j'accroche mon manteau jaune ? |
| 01-entre | Trois crochets : un manteau rouge, un crochet vide, un manteau bleu. Ti Margo accroche le manteau jaune au crochet vide. | Ici, il y a un manteau rouge. Là, il y a un manteau bleu. J'accroche mon manteau jaune entre les deux. |
| 02-milieu | Le manteau rouge s'éclaire, puis le bleu, puis le jaune. Ti Margo tend un bras vers chaque voisin. | D'un côté, le rouge. De l'autre côté, le bleu. Mon manteau est entre le rouge et le bleu. Il est au milieu ! |
| 03-question | Un autre mur du couloir, six crochets : vide, manteau blanc, vide, manteau rouge, vide, manteau bleu. Les trois crochets vides brillent doucement. Ti Margo tient une écharpe violette. Silence de 10 s. | À toi ! Voici d'autres manteaux. Je veux mettre mon écharpe entre le manteau rouge et le manteau bleu. Quel crochet ? Montre-le avec ton doigt. |
| 03b-reponse | Ti Margo accroche l'écharpe au crochet vide de droite. Le manteau rouge s'éclaire, puis le bleu, puis l'écharpe. | On regarde ensemble. C'est ici ! D'un côté, le manteau rouge. De l'autre côté, le manteau bleu. Mon écharpe est entre les deux. |
| 04-jeu | Deux coussins et un doudou. Ti Margo fait au revoir, l'écran s'assombrit. | C'est fini. On éteint l'écran, et on joue. Avec un grand, mets ton doudou entre deux coussins. Puis assieds-toi entre deux personnes ! À bientôt ! |

- **Question** : quel crochet est entre le manteau rouge et le manteau bleu ? **Bonne réponse** : le crochet vide de droite.
  Le crochet vide du milieu est entre le blanc et le rouge ; celui de gauche est au bord, sans voisin d'un côté.
- **Jeu sans écran** : le doudou entre deux coussins, puis l'enfant entre deux personnes sur le canapé. L'adulte demande : « Qui est de ce côté ? Et de l'autre côté ? »
- **Dessins à réutiliser** : un fond de classe à adapter en couloir (`classeCoE`, `margo-ent-ce1-collection.js`), `mainToucheGS`.
- **Il manque** : la rangée de crochets, le manteau (une fonction, quatre couleurs), l'écharpe.

---

# PETITE SECTION (3 ans)

## PS-01 — « Les bottes de pluie » (`ps_quantite_voir`)

**Idée unique** : deux, c'est un et encore un, même si l'un est gros et l'autre petit.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | La porte de la maison ouverte sur le jardin, une pluie douce. Ti Margo prend ses bottes rouges. | Coucou ! Il pleut dehors. Je mets mes bottes ! |
| 01-bottes | Une botte arrive. Puis l'autre. Les deux brillent ensemble. | Une botte. Et encore une botte. Ça fait deux bottes ! |
| 02-flaques | Dans le jardin, une grande flaque et une petite. Ti Margo saute dans l'une, puis dans l'autre, tout doucement. | Une grande flaque. Et encore une petite flaque. Ça fait deux flaques ! |
| 03-question | Deux grandes feuilles vertes. À gauche, un seul gros escargot. À droite, un gros escargot et un petit. Silence de 10 s. | À toi ! Regarde les escargots sur les feuilles. Où y a-t-il deux escargots ? Montre avec ton doigt. |
| 03b-reponse | La feuille de droite s'éclaire. Le gros escargot brille, puis le petit, puis les deux. Puis la feuille de gauche, calmement. | On regarde ensemble. Ici, un escargot, et encore un escargot : ça fait deux escargots ! Et là, il y a un seul escargot. |
| 04-jeu | Une paire de chaussettes. Ti Margo fait au revoir, l'écran s'assombrit. | C'est fini. On éteint l'écran, et on joue. Avec un grand, cherche deux chaussettes. À bientôt ! |

- **Question** : où y a-t-il deux escargots ? **Bonne réponse** : la feuille de droite.
- **Jeu sans écran** : chercher deux chaussettes, puis deux cuillères, puis deux livres, un grand et un petit. L'adulte dit : « Une chaussette, et encore une chaussette, ça fait deux. »
- **Dessins à réutiliser** : `botteDE` (`margo-gs-paysage-deux.js`), `pluieE` et `escargotCraie` (`cp-entier.js`), `jardinGS` (`margo-dessins-gs.js`).
- **Il manque** : la flaque et son éclaboussure, la grande feuille où se posent les escargots, les bottes aux pieds de Ti Margo.

## PS-02 — « La compote de Papi » (`ps_quantite_donner`)

**Idée unique** : je donne deux, et je m'arrête.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Une cuisine claire. Papi, en tablier, devant une casserole vide. Sur la table, quatre grosses pommes. | Coucou ! Je fais une compote avec Papi. Il me demande deux pommes. |
| 01-donner | Ti Margo donne une pomme à Papi, puis une autre. Les deux pommes brillent dans les mains de Papi. Deux pommes restent sur la table. Ti Margo lève la main : stop. | Je donne une pomme. Et encore une pomme. Ça fait deux pommes. Stop ! C'est juste ce qu'il faut. |
| 02-question | La table, avec deux bols. À gauche, un bol bleu : deux poires. À droite, un bol rouge : trois poires. Papi tend les mains. Silence de 10 s. | À toi ! Maintenant, Papi veut deux poires. Quel bol lui donnes-tu ? Montre avec ton doigt. |
| 02b-reponse | Le bol bleu s'éclaire et va vers Papi. Les deux poires brillent l'une après l'autre. Dans le bol rouge, la poire en trop se soulève un peu. | On regarde ensemble. C'est le bol bleu ! Une poire, et encore une poire : ça fait deux poires. Dans le bol rouge, il y en a trop. |
| 03-merci | Papi et Ti Margo mélangent la compote, la casserole posée sur la table. | Merci ! dit Papi. La compote sera bonne ! |
| 04-jeu | Deux cuillères. Ti Margo fait au revoir, l'écran s'assombrit. | C'est fini. On éteint l'écran, et on joue. Donne deux cuillères à un grand. À bientôt ! |

- **Question** : quel bol donner pour deux poires ? **Bonne réponse** : le bol bleu, à gauche. Le bol rouge a trois poires, la voix dit seulement « trop ».
- **Jeu sans écran** : « Donne-moi deux cuillères. » Si l'enfant en donne une : « Une cuillère, et encore une, ça fait deux. » Puis l'enfant demande à son tour. Trois attendra que deux soit sûr.
- **Dessins à réutiliser** : `pommeE` (`cp-entier.js`), `personneGS` sans chignon pour Papi (`margo-dessins-gs.js`), `bolAU` (`margo-gs-autant.js`),
  `casseroleM` (`cm2-masse.js`), une cuisine (`cuisineDo3E`, `margo-do-ce1-matin-soir.js`).
- **Il manque** : la poire, Papi (cheveux blancs, lunettes, tablier).

## PS-03 — « Les feuilles du parc » (`ps_comparer_plus_moins`)

**Idée unique** : beaucoup, pas beaucoup ; on voit où il y en a plus, sans compter.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Un parc en automne, un grand arbre. Ti Margo et Engel ramassent des feuilles. | Coucou ! Je suis au parc avec Engel. On ramasse des feuilles ! |
| 01-beaucoup | Devant Ti Margo, un tas de huit feuilles. Devant Engel, deux feuilles. Les feuilles ont toutes la même taille. | Regarde mon tas : j'ai beaucoup de feuilles ! Et Engel ? Engel n'a pas beaucoup de feuilles. |
| 02-plus | Les deux tas côte à côte. Le grand tas s'éclaire. | Dans mon tas, il y a plus de feuilles. Je le vois tout de suite ! |
| 03-question | Deux couvertures sur l'herbe. À gauche, la bleue, avec deux pommes de pin. À droite, la rouge, avec six. Toutes de la même taille. Silence de 10 s. | À toi ! Voici des pommes de pin. Où y en a-t-il plus ? Sur la couverture bleue, ou sur la couverture rouge ? Montre avec ton doigt. |
| 03b-reponse | La couverture rouge s'éclaire, puis la bleue, calmement. | On regarde ensemble. Sur la couverture rouge, il y en a beaucoup. C'est là qu'il y en a plus ! Sur la bleue, il n'y en a pas beaucoup. |
| 04-jeu | Un grand tas et un petit tas de cubes. Ti Margo fait au revoir, l'écran s'assombrit. | C'est fini. On éteint l'écran, et on joue. Avec un grand, fais deux tas de cubes. Où y en a-t-il plus ? À bientôt ! |

- **Question** : où y a-t-il plus de pommes de pin ? **Bonne réponse** : la couverture rouge, à droite (six contre deux : le triple, donc bien au moins le double).
- **Aucun nombre n'est dit** : huit et six sont au-dessus de trois, mais l'enfant ne les compte pas, il compare d'un coup d'œil.
- **Jeu sans écran** : l'adulte fait un gros tas et un tout petit tas de gros cubes, l'enfant montre où il y en a plus. Puis l'enfant fait les tas.
- **Dessins à réutiliser** : `feuilleE` (`margo-cal-cp-paysage-deux-nombres.js`), `pommePinCo8E` (`margo-ent-ce1-comparer.js`), un parc (`parcDo6E`, `margo-do-ce1-ajouter-durees.js`), `creerEngel` (`engel.js`).
- **Il manque** : les deux couvertures, les couleurs d'automne de l'arbre.

## PS-04 — « Engel et le carton » (`ps_espace_position`)

**Idée unique** : dans, ou à côté. Les autres mots de la micro (devant, derrière, au-dessus, en dessous) viendront après, un par un.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Un salon, un grand carton ouvert sur le tapis. Engel regarde le carton. | Coucou ! Oh, un grand carton ! Engel adore les cartons. |
| 01-dans | Engel saute dans le carton. On voit sa tête et ses pattes qui dépassent. Ti Margo montre l'intérieur. | Hop ! Engel saute. Où est Engel ? Engel est dans le carton ! |
| 02-a-cote | Engel sort et s'assoit près du carton, sans le toucher. Ti Margo montre la place. | Hop ! Engel sort. Où est Engel ? Engel est à côté du carton ! |
| 03-question | Deux images. À gauche, Engel dans un panier à linge, la tête qui dépasse. À droite, Engel à côté du même panier. Silence de 10 s. | À toi ! Voici le panier du linge. Regarde les deux images. Montre l'image où Engel est dans le panier. |
| 03b-reponse | L'image de gauche s'éclaire, puis celle de droite, calmement. | On regarde ensemble. Ici, Engel est dans le panier. Coucou, Engel ! Et là, Engel est à côté du panier. |
| 04-jeu | Un doudou et une boîte. Ti Margo et Engel font au revoir, l'écran s'assombrit. | C'est fini. On éteint l'écran, et on joue. Avec un grand, mets ton doudou dans une boîte. Puis à côté de la boîte. À bientôt ! |

- **Question** : sur quelle image Engel est-il dans le panier ? (la voix évite « il ») **Bonne réponse** : l'image de gauche.
- **Jeu sans écran** : le doudou dans la boîte, puis à côté. Ensuite, l'adulte place le doudou et demande : « Où est ton doudou ? »
- **Dessins à réutiliser** : `creerEngel` avec son saut (`engel.js`), `panierLingeE` (`margo-dessins-ce1.js`), `cartonS` (`ce1-suite.js`), un salon (`salonFa4E`, `margo-fa-ce1-angle-droit.js`).
- **Il manque** : un carton et un panier en deux morceaux (le fond derrière Engel, le devant par-dessus), pour que l'on voie vraiment « dans ».

---

## Pour la suite, après son « go »

1. Ses corrections sur les voix, puis l'avis d'une maîtresse de PS ou de MS si c'est possible (plan, §13, décision 7).
2. Un fichier de dessins commun à la maternelle : crochets, manteau, carton et panier en deux morceaux, flaque, poire, bateau, doudous assis.
   Les dessins cités plus haut sont souvent écrits dans un film : les **copier** dans ce fichier, sans toucher aux films déjà faits.
3. Séries libres le 16/12 : `margo-ms-paysage` et `margo-ps-paysage`. Voix, puis films, puis rendu à leur tour dans la file : GS → CM2 passe d'abord.
