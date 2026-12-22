# Ti Margo : les 22 dernières vidéos hors CM1 et GS (11 micros), voix, 22/12/2026

Demande de Frédéric (22/12, par le chef d'orchestre) : lancer les voix des 22 dernières vidéos de PS à 6e, hors CM1 et GS.
⏳ **À VALIDER par Frédéric** (le script se valide à deux). ⛔ Aucun JSON, aucun WAV, aucun film avant son « go ».

| Classe | Micro | Ce qu'on fait | Pourquoi elle manquait |
|---|---|---|---|
| MS | `ms_quantite_compter`, `ms_comparer_autant`, `ms_motif_continuer`, `ms_espace_position` | 4 PAYSAGES (les shorts existent) | les 4 paysages pilotes du 16/12 ne suivent plus la règle du 19/12 (« on reste toujours avec Ti Margo », un métier par paysage) : refaits ici, autres lieux |
| CE1 | `ce1_tri_critere`, `ce1_tri_ensembles` | paysage + short | micros « hors France » (Suisse, Belgique, Sénégal, Côte d'Ivoire), masquées dans le coach France |
| CM2 | `angle_mesurer`, `calcul_fois_05_025`, `calcul_fois_11_25`, `prix_revient_vente_benefice`, `interet_simple`, `facture_tva` | paysage + short | hors France (Belgique, Sénégal, Côte d'Ivoire) |
| 6e | `decimal_diviser_par_decimal` | paysage + short | hors France (le BO s'arrête au diviseur entier) |

## À trancher (le choix le plus simple est déjà pris)
1. **La monnaie** (CM2, calculs commerciaux) : tout en euros. La banque du coach tire aussi le franc CFA ; on peut passer un short en F CFA si Frédéric le veut.
2. **La TVA** : 20 % partout (France). Belgique 21 %, Sénégal 18 % : le film dit seulement « ici, vingt pour cent ».
3. **Fin de la maternelle** : « C'est fini. À bientôt ! » (règle du 21/12), sans jeu ni « on éteint l'écran ».
4. **Les 4 paysages MS** : nouveaux lieux et nouveaux objets (les pilotes du 16/12 ne sont pas repris), un métier cité une fois par film,
   Ti Margo fait tout lui-même. Les anciennes voix pilotes (`margo-ms-{compter,autant,continuer,position}-paysage.json`) seront remplacées au go.
5. **La Réunion** : aucun film (0 sur 22 ; règle des 4 %).

## Règles suivies
- Ti Margo raconte (« je ») ; un personnage de métier par paysage (7 femmes, 6 hommes), métiers aux noms courants, absents des autres voix de la même classe (grep du 22/12) ;
  shorts : sport (skate, trail, foot, basket, relais) et nature (animaux de la ferme). Animaux : aquarium, ferme.
- **MS** (modèle : `SCRIPTS-ti-margo-ms-lot5.md`) : une idée, un vrai lieu en plein écran, grands dessins, rien à lire, trois dessins au choix (gauche, milieu, droite),
  question puis **12 s de silence**, jamais « faux », nombres jusqu'à six dits « et encore un, ça fait… », chaque nombre dit se voit (objets, doigts). Ceinture blanche sans légende.
- **CE1, CM2** (modèles : `SCRIPTS-ti-margo-ce1-solides-donnees-algo.md`, `SCRIPTS-ti-margo-cm2-durees-algo.md`) : compte à rebours de 8 s, barre visible ;
  ceinture blanche ; « Ce que tu as appris » ; fin « Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! » ; « réponds en commentaire » dans les shorts.
- **6e** (modèle : `manim/voix/6e-fraction-quotient*.json`) : nombres en chiffres dans la voix, deux questions-pauses, piège, défi corrigé ; ceinture verte (paysage), blanche (short).
- **Bonnes réponses** (CE1, CM2, 6e) : 27 questions, 9 A, 9 B, 9 C ; jamais deux fois la même lettre dans un paysage ; choix chiffrés jamais rangés dans l'ordre ;
  chaque mauvais choix est une vraie erreur d'élève. Aucun « sept » devant « B : » ou « C : ».
- Chaque nombre dit est écrit à l'écran au moment où il est dit ; le résultat n'apparaît jamais avant la réponse.

| Classe | Micro | Paysage (métier) | Short | Réponses (paysage Q1, Q2 · short) |
|---|---|---|---|---|
| MS | `ms_quantite_compter` | Les citrouilles de la maraîchère | *(existe : Les chaussures de l'entrée)* | à gauche, la main de quatre doigts |
| MS | `ms_comparer_autant` | Les casques du moniteur de vélo | *(existe : Les parapluies)* | à droite, le panier jaune |
| MS | `ms_motif_continuer` | Les chocolats du chocolatier | *(existe : Les lampions de la fête)* | au milieu, le chocolat blanc |
| MS | `ms_espace_position` | La photo de la classe (la photographe) | *(existe : Le doudou sur le canapé)* | à gauche, la première étoile |
| CE1 | `ce1_tri_critere` | Les bassins de la soigneuse de l'aquarium | Les animaux de la ferme | B, C · A |
| CE1 | `ce1_tri_ensembles` | Les gâteaux de la pâtissière | Le sac de sport | A, B · C |
| CM2 | `angle_mesurer` | Les coupes du menuisier | La rampe de skate | C, A · B |
| CM2 | `calcul_fois_05_025` | Les jus du marchand de jus de fruits | Les gourdes du trail | B, A · C |
| CM2 | `calcul_fois_11_25` | Les roses de la fleuriste | Le tournoi de foot | A, C · B |
| CM2 | `prix_revient_vente_benefice` | Les vélos du réparateur | Le stand de crêpes du club | C, B · A |
| CM2 | `interet_simple` | Les économies de la conseillère de banque | La cagnotte du club de foot | A, B · C |
| CM2 | `facture_tva` | La facture de la plombière | Le maillot du club | B, C · A |
| 6e | `decimal_diviser_par_decimal` | Les pâtons du boulanger | Le relais | C, A · B |

Séries et dossiers : au branchement, par le chef (propositions : MS dans `margo-ms-paysage` ; CE1 `margo-tri-ce1[-paysage]` ; CM2 `margo-cc-cm2[-paysage]`, n° 119-124 à la suite du lot 12 ;
6e `6e-decimal-diviser-decimal[-short]`).

---

# MOYENNE SECTION (4 ans) : 4 paysages

> ⏸ **22/12, chef d'orchestre : EN ATTENTE.** Les pilotes MS 01-04 (`manim/sorties/margo-ms/01..04`, avec Ti Margo) sont relus par Frédéric en aperçu ; s'il les garde, on les branche et ces 4 voix ne servent pas. CE1, CM2 et 6e passent d'abord.

## MS-1 — `ms_quantite_compter` — « Les citrouilles de la maraîchère »

**Idée unique** : je touche chaque objet une seule fois et je le range ; le dernier nombre dit, c'est combien il y en a.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Un champ en automne. Anna, chapeau de paille, à côté d'une brouette vide. Six grosses citrouilles orange dans l'herbe, en vrac. Ti Margo arrive en bottes. | Coucou ! Je suis avec Anna. Anna est maraîchère : elle fait pousser des légumes. Aujourd'hui, on ramasse les citrouilles ! |
| 01-compter | Ti Margo touche une citrouille, la pose dans la brouette ; à chaque citrouille, un doigt de plus se lève sur la grande main au-dessus de la brouette (une main entière, puis un doigt de l'autre). | Combien de citrouilles ? Je touche une citrouille, et je la mets dans la brouette. Une citrouille. Et encore une, ça fait deux. Et encore une, ça fait trois. Et encore une, ça fait quatre. Et encore une, ça fait cinq. Et encore une, ça fait six. |
| 02-dernier | L'herbe est vide. Les six citrouilles brillent ensemble dans la brouette, trois et trois. | Il n'en reste plus dans l'herbe. J'ai dit six : il y a six citrouilles dans la brouette ! |
| 03-question | Sur une table de marché, quatre gros choux verts en vrac. Dessous, trois grandes mains : à gauche quatre doigts levés, au milieu cinq, à droite trois. Silence de 12 s, Ti Margo la main à l'oreille. | À toi ! Voici les choux d'Anna. Combien de choux ? Compte-les avec ton doigt. Puis montre la bonne main. |
| 03b-reponse | Ti Margo touche chaque chou et le range dans un cageot ; un doigt se lève à chaque fois. La main de gauche s'éclaire (halo doré). | On compte ensemble. Je touche, et je range. Un chou. Et encore un, ça fait deux. Et encore un, ça fait trois. Et encore un, ça fait quatre. Quatre choux : c'est la main de gauche ! Le dernier nombre que je dis, c'est combien il y en a. |
| 04-fin | Ti Margo et Anna font au revoir, l'écran s'assombrit doucement. | C'est fini. À bientôt ! |

- **Bonne réponse** : la main de gauche (quatre). Cinq : un chou compté deux fois ; trois : un chou oublié.
- **Il manque** : la citrouille, le chou, la brouette (à voir dans les dessins de la GS et du CE1), Anna.

## MS-2 — `ms_comparer_autant` — « Les casques du moniteur de vélo »

**Idée unique** : un casque pour chaque vélo ; s'il n'en manque pas et qu'il n'en reste pas, il y en a autant. Aucun nombre n'est dit.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Une petite piste de vélo dans un parc. Trois petits vélos garés : rouge, vert, jaune. Tom, sifflet au cou. Ti Margo arrive avec un panier de casques. | Coucou ! Je suis avec Tom. Tom apprend aux enfants à faire du vélo. Avant de rouler, il faut un casque pour chaque vélo ! |
| 01-un-pour-un | Ti Margo pose un casque sur la selle de chaque vélo, sans se presser ; le vélo et son casque s'éclairent ensemble. | Un casque pour ce vélo. Un casque pour ce vélo. Et un casque pour ce vélo. |
| 02-autant | Ti Margo montre le panier vide. Les trois paires brillent. | Regarde : il ne manque pas de casque, et il n'en reste pas. Il y a autant de casques que de vélos ! |
| 03-question | D'autres vélos garés : bleu, rose, orange, violet. Dessous, trois paniers : à gauche le rouge (trois casques), au milieu le bleu (cinq), à droite le jaune (quatre). Silence de 12 s. | Oh ! D'autres vélos arrivent. À toi ! Dans quel panier est-ce qu'il y a juste un casque pour chaque vélo ? Montre-le avec ton doigt. |
| 03b-reponse | Les casques du panier jaune vont un par un sur les selles : tout est pris, le panier est vide. Puis, au panier rouge, un vélo reste sans casque ; au panier bleu, un casque reste. | On regarde ensemble. C'est le panier jaune ! Un casque pour chaque vélo, et il n'en reste pas : il y en a autant. Avec le panier rouge, il manque un casque. Avec le panier bleu, il en reste un. |
| 04-fin | Ti Margo, casque sur la tête, fait au revoir ; l'écran s'assombrit. | C'est fini. À bientôt ! |

- **Bonne réponse** : le panier jaune, à droite. Le bleu est le leurre « plus, c'est mieux ».
- **Il manque** : le petit vélo (une fonction, sept couleurs), le casque, le panier, Tom.

## MS-3 — `ms_motif_continuer` — « Les chocolats du chocolatier »

**Idée unique** : pour continuer, je dis tout haut et j'entends ce qui revient.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | Une boutique, une vitrine de chocolats. Léon, toque et tablier marron, tend à Ti Margo une longue boîte dorée, vide. | Coucou ! Je suis avec Léon. Léon est chocolatier : il fabrique des chocolats. Il me laisse remplir une boîte ! |
| 01-regle | Dans la boîte : blanc, noir, blanc, noir, blanc, noir (gros chocolats ronds, le noir bien marron foncé). Chaque chocolat grossit un peu quand il est dit. | Je dis tout haut. Blanc, noir. Blanc, noir. Blanc, noir. C'est toujours pareil : un blanc, un noir. |
| 02-continuer | Ti Margo pose un chocolat blanc, puis un noir. | Alors, je continue. Après le noir, je mets un blanc. Et après le blanc, je mets un noir. |
| 03-question | Une autre boîte : noir, noir, blanc, noir, noir, blanc, noir, noir, puis une place vide qui brille. Dessous, trois chocolats : à gauche un noir, au milieu un blanc, à droite un rose. Silence de 12 s. | À toi ! Voici une autre boîte. Dis avec moi. Noir, noir, blanc. Noir, noir, blanc. Noir, noir… Quel chocolat vient après ? Montre-le avec ton doigt. |
| 03b-reponse | Le chocolat blanc glisse dans la place vide. Les trois groupes s'éclairent l'un après l'autre. Léon ferme la boîte avec un ruban. | On écoute ensemble. Noir, noir, blanc. Noir, noir, blanc. Noir, noir, blanc. C'est le chocolat blanc ! Je dis tout haut, et j'entends ce qui revient. |
| 04-fin | Ti Margo tient la boîte avec son ruban, fait au revoir ; l'écran s'assombrit. | C'est fini. À bientôt ! |

- **Bonne réponse** : le chocolat blanc, au milieu. Le noir : l'enfant qui continue « noir, noir, noir ». Le rose n'est pas dans le motif.
- **Il manque** : la boîte longue à cases, le chocolat rond (trois couleurs), la vitrine, Léon.

## MS-4 — `ms_espace_position` — « La photo de la classe »

**Idée unique** : « entre », c'est avec un voisin de chaque côté.

| Clé | Ce qu'on voit, ce que fait Ti Margo | Voix |
|---|---|---|
| 00-accroche | La cour de l'école. Un long banc. Maëlle, appareil photo sur un trépied. Sur le banc, un enfant au bonnet rouge, une place vide, un enfant au bonnet bleu (enfants sans nom, vus de face). Ti Margo arrive. | Coucou ! Aujourd'hui, c'est la photo de la classe, avec Maëlle. Maëlle est photographe. Où est-ce que je m'assois ? |
| 01-entre | Ti Margo s'assoit à la place vide. | Ici, il y a le bonnet rouge. Là, il y a le bonnet bleu. Je m'assois entre les deux. |
| 02-milieu | Le bonnet rouge s'éclaire, puis le bleu, puis Ti Margo, qui tend un bras vers chaque voisin. Flash de l'appareil. | D'un côté, le bonnet rouge. De l'autre côté, le bonnet bleu. Je suis entre les deux. Je suis au milieu ! Clic, la photo ! |
| 03-question | Un autre banc, de gauche à droite : bonnet vert, place vide (étoile), bonnet jaune, place vide (étoile), bonnet violet, place vide (étoile). Les trois étoiles brillent doucement. Silence de 12 s. | À toi ! Voici l'autre banc. Je veux m'asseoir entre le bonnet vert et le bonnet jaune. Quelle place ? Montre-la avec ton doigt. |
| 03b-reponse | Ti Margo s'assoit à l'étoile de gauche. Le bonnet vert s'éclaire, puis le jaune, puis Ti Margo. Flash. | On regarde ensemble. C'est ici, à gauche ! D'un côté, le bonnet vert. De l'autre côté, le bonnet jaune. Je suis entre les deux. Clic ! |
| 04-fin | Toute la classe fait au revoir sur la photo ; l'écran s'assombrit. | C'est fini. À bientôt ! |

- **Bonne réponse** : l'étoile de gauche. Celle du milieu est entre le jaune et le violet (un bon voisin sur deux) ; celle de droite est au bout, sans voisin d'un côté.
- **Il manque** : le banc, l'enfant assis au bonnet (cinq couleurs), l'appareil sur trépied, Maëlle.

---

# CE1 : trier et classer

## CE1-1 — `ce1_tri_critere` — « Trier selon un critère, trouver l'intrus »

### Paysage (≈ 1 min 40) — « Les bassins de la soigneuse de l'aquarium »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand aquarium bleu. Inès, combinaison et seau, devant deux bassins : un rouge, un bleu. | Salut ! Inès est soigneuse à l'aquarium. Elle range ses animaux dans deux bassins. Pour trier, elle pose toujours la même question ! |
| 01-critere | « Il a des pattes ? » ; « oui → bassin rouge » ; « non → bassin bleu ». | Sa question : il a des pattes ? Si c'est oui, bassin rouge. Si c'est non, bassin bleu. |
| 02-trier | Six animaux : crabe, poisson-clown, crevette, sardine, homard, requin. Le crabe va au rouge, le poisson-clown au bleu, puis les autres. | Le crabe : oui, il a des pattes. Bassin rouge ! Le poisson-clown : non. Bassin bleu ! Et ainsi de suite : le crabe, la crevette et le homard d'un côté, les poissons de l'autre. |
| 03-intrus | « l'intrus : il ne répond pas comme les autres ». | Un intrus, c'est celui qui ne répond pas comme les autres à la question. Je pose la question à chacun, un par un. |
| 04-question | Le bassin bleu : un requin, une crevette, une sardine, une raie. Choix A « le requin », B « la crevette », C « la raie ». | Question ! Dans le bassin bleu, aucun animal ne doit avoir de pattes. Qui est l'intrus ? A : le requin. B : la crevette. C : la raie. Mets pause, et choisis ! |
| 04b-reponse | Les pattes de la crevette s'éclairent ; elle saute dans le bassin rouge ; le choix B s'éclaire. | Réponse B ! La crevette a des pattes : elle va dans le bassin rouge. Le requin et la raie sont des poissons, sans pattes : ils restent dans le bleu. |
| 05-question | Deux groupes. Vert : tortue, crabe, homard. Jaune : méduse, poisson, pieuvre. Choix A « Il vit dans l'eau ? », B « Il est rouge ? », C « Il a une carapace ? ». | Question ! Inès a fait deux groupes. Groupe vert : la tortue, le crabe, le homard. Groupe jaune : la méduse, le poisson, la pieuvre. Quelle question a-t-elle posée ? A : il vit dans l'eau ? B : il est rouge ? C : il a une carapace ? Mets pause, et choisis ! |
| 05b-reponse | Les trois carapaces s'éclairent ; sous A : « tous vivent dans l'eau » ; sous B : la tortue verte clignote ; le choix C s'éclaire. | Réponse C ! La tortue, le crabe et le homard ont une carapace. La méduse, le poisson et la pieuvre, non. Tous vivent dans l'eau : A ne sépare rien. Et la tortue n'est pas rouge ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « Trier : une question, oui ou non » ; « L'intrus répond autrement ». | Pour trier, je pose la même question à chacun : oui ou non. Et l'intrus, c'est celui qui ne répond pas comme les autres ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 40 s) — « Les animaux de la ferme »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pré ; Ti Margo en bottes devant la barrière ; une vache, un cochon, une chèvre, une poule. | Salut ! Je visite la ferme. Quatre animaux m'attendent dans le pré. Mais l'un d'eux est un intrus ! |
| 01-question | Choix A « la poule », B « la vache », C « le cochon » ; la chèvre reste dans le pré. | Question ! Regarde leurs pattes. Qui est l'intrus ? A : la poule. B : la vache. C : le cochon. Mets pause, et choisis ! |
| 01b-reponse | « 4 pattes » sous la vache, le cochon, la chèvre ; « 2 pattes » sous la poule ; le choix A s'éclaire. | Réponse A ! La vache, le cochon et la chèvre ont quatre pattes. La poule n'en a que deux : c'est l'intrus ! |
| 02-commentaire | Un chat, un chien, un poisson, un lapin ; « Qui est l'intrus ? ». | À toi : le chat, le chien, le poisson, le lapin. Qui est l'intrus, et pourquoi ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## CE1-2 — `ce1_tri_ensembles` — « Lire et compléter deux ensembles »

### Paysage (≈ 1 min 45) — « Les gâteaux de la pâtissière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pâtisserie ; Chloé, toque blanche, devant une grande vitrine où sont dessinés deux ronds qui se croisent. | Salut ! Chloé est pâtissière. Dans sa vitrine, elle range ses petits gâteaux dans deux grands ronds. |
| 01-deux-ronds | Rond marron : « au chocolat » ; rond rouge : « avec une fraise » ; la partie commune clignote. | Dans le rond marron, les gâteaux au chocolat. Dans le rond rouge, les gâteaux avec une fraise. Les deux ronds se croisent. |
| 02-milieu | Un gâteau au chocolat avec une fraise glisse dans la partie commune ; « au milieu : les deux à la fois ». | Et ce gâteau au chocolat, avec une fraise ? Il va dans les deux ronds à la fois : au milieu, là où ils se croisent ! |
| 03-dehors | Un gâteau à la vanille, sans fraise, reste hors des ronds ; « dehors : ni l'un ni l'autre ». | Et ce gâteau à la vanille, sans fraise ? Ni chocolat, ni fraise : il reste dehors. |
| 04-question | Un gâteau au chocolat, sans fraise. Choix A « dans le rond marron seulement », B « au milieu », C « dehors ». | Question ! Où Chloé range-t-elle ce gâteau au chocolat, sans fraise ? A : dans le rond marron seulement. B : au milieu. C : dehors. Mets pause, et choisis ! |
| 04b-reponse | Le gâteau glisse dans le rond marron, hors du milieu ; le choix A s'éclaire. | Réponse A ! Il est au chocolat : il va dans le rond marron. Mais il n'a pas de fraise : il ne va pas dans le rond rouge, donc pas au milieu ! |
| 05-question | La vitrine pleine : 3 gâteaux dans le rond marron seul, 2 au milieu, 4 dans le rond rouge seul, 1 dehors. Choix A « 5 », B « 2 », C « 6 ». | Question ! Combien de gâteaux sont à la fois au chocolat et avec une fraise ? A : cinq. B : deux. C : six. Mets pause, et choisis ! |
| 05b-reponse | Le milieu s'éclaire : « 2 » ; sous A : « tout le rond marron : 3 + 2 » ; sous C : « tout le rond rouge : 4 + 2 » ; le choix B s'éclaire. | Réponse B ! À la fois dans les deux ronds, c'est au milieu : deux gâteaux. A compte tout le rond marron, et C tout le rond rouge ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « Chaque rond : sa question » ; « Au milieu : oui aux deux » ; « Dehors : non aux deux ». | Chaque rond a sa question. Au milieu, c'est oui aux deux. Dehors, c'est non aux deux ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 40 s) — « Le sac de sport »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le vestiaire ; Ti Margo vide son sac ; par terre, deux cerceaux qui se croisent : l'un « rouge », l'autre « rond ». | Salut ! Je range mon sac de sport dans deux cerceaux. Dans l'un, les objets rouges. Dans l'autre, les objets ronds. |
| 01-question | Un ballon rouge. Choix A « avec les rouges seulement », B « dehors », C « au milieu ». | Question ! Où va mon ballon rouge ? A : avec les rouges seulement. B : dehors. C : au milieu. Mets pause, et choisis ! |
| 01b-reponse | Le ballon roule au milieu ; « rouge ✓ rond ✓ » ; le choix C s'éclaire. | Réponse C ! Il est rouge, et il est rond : il va dans les deux cerceaux à la fois, au milieu ! |
| 02-commentaire | Un maillot vert ; « Où va-t-il ? ». | À toi : et mon maillot vert, où va-t-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

# CM2

## CM2-1 — `angle_mesurer` — « Mesurer un angle avec un rapporteur »

### Paysage (≈ 1 min 50) — « Les coupes du menuisier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier, un établi, des planches ; Mathis, crayon sur l'oreille, un rapporteur à la main ; un cadre en bois aux coins coupés en biais. | Salut ! Mathis est menuisier. Pour assembler un cadre, il coupe ses planches en biais. Il doit mesurer ses angles au degré près ! |
| 01-rapporteur | Le rapporteur en grand ; « unité : le degré (°) » ; deux rangées de graduations « 0 → 180 » dans un sens, « 180 → 0 » dans l'autre. | Son outil : le rapporteur. Il mesure les angles en degrés. Il a deux rangées de nombres, de zéro à cent quatre-vingts : une dans chaque sens. |
| 02-gestes | « 1. le centre sur le sommet » ; « 2. le 0 sur un côté » ; « 3. je lis sur l'autre côté » ; le rapporteur se pose à chaque geste. | Trois gestes. Un : le centre du rapporteur sur le sommet de l'angle. Deux : le zéro sur un côté. Trois : je lis sur l'autre côté. |
| 03-rangee | Un angle aigu ; l'autre côté passe par 45 et 135 ; la rangée qui part du 0 posé s'éclaire : « 45° » ; « aigu : moins de 90° ». | Attention : je lis sur la rangée qui part du zéro que j'ai posé. Ici, elle donne quarante-cinq degrés. L'autre rangée dit cent trente-cinq, mais l'angle est aigu, plus petit qu'un angle droit : c'est bien quarante-cinq ! |
| 04-question | Un angle obtus ; le 0 sur un côté ; l'autre côté passe par 60 et 120. Choix A « 60° », B « 180° », C « 120° ». | Question ! Le zéro est posé sur un côté. L'autre côté passe par soixante et cent vingt. L'angle est plus ouvert qu'un angle droit. Combien mesure-t-il ? A : soixante degrés. B : cent quatre-vingts degrés. C : cent vingt degrés. Mets pause, et choisis ! |
| 04b-reponse | « obtus : plus de 90° » ; la bonne rangée s'éclaire : « 120° » ; sous A : « mauvaise rangée » ; sous B : « le bout du rapporteur » ; le choix C s'éclaire. | Réponse C ! L'angle est obtus, plus grand que quatre-vingt-dix degrés : il mesure cent vingt degrés. A lit la mauvaise rangée, et B lit le bout du rapporteur ! |
| 05-question | Le rapporteur mal posé : un côté passe par 20, l'autre par 70. Choix A « 50° », B « 90° », C « 70° ». | Question ! Mathis a mal posé son rapporteur : un côté passe par vingt, et l'autre par soixante-dix. Combien mesure l'angle ? A : cinquante degrés. B : quatre-vingt-dix degrés. C : soixante-dix degrés. Mets pause, et choisis ! |
| 05b-reponse | « 70 − 20 = 50 » ; « 50° » ; sous C : « le côté ne part pas de 0 » ; sous B : « 70 + 20 » ; le choix A s'éclaire. | Réponse A ! De vingt à soixante-dix, il y a cinquante degrés. C oublie que le côté ne part pas de zéro, et B ajoute au lieu d'enlever. Le plus simple : poser le zéro sur un côté ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « centre sur le sommet » ; « 0 sur un côté » ; « je lis sur l'autre côté, dans la rangée de ce 0 » ; « aigu : moins de 90° ; obtus : plus de 90° ». | Centre sur le sommet, zéro sur un côté, je lis sur l'autre côté, dans la rangée qui part de ce zéro. Et je vérifie : aigu, moins de quatre-vingt-dix degrés ; obtus, plus ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La rampe de skate »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un skatepark ; Ti Margo, casque et skate ; un rapporteur géant posé contre une rampe. | Salut ! Avant de m'élancer, je mesure la pente de la rampe de skate avec mon rapporteur géant ! |
| 01-question | Le centre au pied de la rampe, le 0 sur le sol ; la rampe passe par 30 et 150. Choix A « 150° », B « 30° », C « 60° ». | Question ! Le zéro est posé sur le sol. La rampe passe par trente et cent cinquante. Combien mesure l'angle ? A : cent cinquante degrés. B : trente degrés. C : soixante degrés. Mets pause, et choisis ! |
| 01b-reponse | « aigu » ; la rangée du 0 s'éclaire : « 30° » ; le choix B s'éclaire ; Ti Margo s'élance. | Réponse B ! L'angle est aigu : trente degrés. Cent cinquante, c'est l'autre rangée. C'est parti ! |
| 02-commentaire | Une autre rampe ; « passe par 45 et 135 » ; « angle aigu » ; « ? ». | À toi : une autre rampe passe par quarante-cinq et cent trente-cinq, et l'angle est aigu. Combien mesure-t-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## CM2-2 — `calcul_fois_05_025` — « Multiplier ou diviser par 0,5 et 0,25 »

### Paysage (≈ 1 min 50) — « Les jus du marchand de jus de fruits »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un stand de marché ; Bilal presse des oranges ; des bouteilles « 0,5 L » et des petites bouteilles « 0,25 L ». | Salut ! Bilal fait des jus de fruits. Il remplit des bouteilles de zéro virgule cinq litre, et de petites bouteilles de zéro virgule vingt-cinq litre. |
| 01-fois05 | « × 0,5 = la moitié » ; quatorze bouteilles ; « 14 × 0,5 = 7 L ». | Multiplier par zéro virgule cinq, c'est prendre la moitié. Quatorze bouteilles de zéro virgule cinq litre : la moitié de quatorze, sept litres de jus. |
| 02-fois025 | « × 0,25 = le quart = la moitié de la moitié » ; « 20 × 0,25 » ; « 20 → 10 → 5 L ». | Multiplier par zéro virgule vingt-cinq, c'est prendre le quart : la moitié de la moitié. Vingt petites bouteilles : la moitié, dix ; encore la moitié, cinq litres. |
| 03-diviser | « 1 L = 2 × 0,5 L » ; « ÷ 0,5 = × 2 » ; « 3 ÷ 0,5 = 6 bouteilles » ; « ÷ 0,25 = × 4 ». | Et diviser ? Dans un litre, il y a deux demi-litres. Diviser par zéro virgule cinq, c'est multiplier par deux : trois litres remplissent six bouteilles. Et diviser par zéro virgule vingt-cinq, c'est multiplier par quatre. |
| 04-question | « 4 L de jus de mangue » ; « petites bouteilles de 0,25 L ». Choix A « 1 », B « 16 », C « 8 ». | Question ! Bilal a quatre litres de jus de mangue. Combien de petites bouteilles de zéro virgule vingt-cinq litre peut-il remplir ? A : une. B : seize. C : huit. Mets pause, et choisis ! |
| 04b-reponse | « ÷ 0,25 = × 4 » ; « 4 × 4 = 16 » ; sous A : « le quart » ; sous C : « ÷ 0,5 » ; le choix B s'éclaire. | Réponse B ! Diviser par zéro virgule vingt-cinq, c'est multiplier par quatre : quatre fois quatre, seize bouteilles. A prend le quart au lieu de diviser, et C divise par zéro virgule cinq ! |
| 05-question | « 18 bouteilles de 0,5 L vendues ». Choix A « 9 L », B « 36 L », C « 18,5 L ». | Question ! Il a vendu dix-huit bouteilles de zéro virgule cinq litre. Combien de litres de jus en tout ? A : neuf litres. B : trente-six litres. C : dix-huit virgule cinq litres. Mets pause, et choisis ! |
| 05b-reponse | « × 0,5 = la moitié » ; « 18 → 9 L » ; sous B : « le double » ; sous C : « virgule collée » ; le choix A s'éclaire. | Réponse A ! Fois zéro virgule cinq, c'est la moitié : la moitié de dix-huit, neuf litres. B double au lieu de prendre la moitié, et C colle la virgule ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « × 0,5 → la moitié » ; « × 0,25 → le quart » ; « ÷ 0,5 → × 2 » ; « ÷ 0,25 → × 4 ». | Fois zéro virgule cinq, la moitié ; fois zéro virgule vingt-cinq, le quart. Divisé par zéro virgule cinq, fois deux ; divisé par zéro virgule vingt-cinq, fois quatre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les gourdes du trail »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sentier de montagne ; Ti Margo, dossard, devant un bidon « 3 L » et des gourdes « 0,5 L ». | Salut ! Avant le trail, je remplis mes gourdes de zéro virgule cinq litre avec trois litres d'eau ! |
| 01-question | Choix A « 3,5 », B « 1,5 », C « 6 ». | Question ! Combien de gourdes puis-je remplir ? A : trois virgule cinq. B : un virgule cinq. C : six. Mets pause, et choisis ! |
| 01b-reponse | « 1 L = 2 gourdes » ; « 3 ÷ 0,5 = 3 × 2 = 6 » ; le choix C s'éclaire ; six gourdes alignées. | Réponse C ! Dans un litre, deux gourdes : diviser par zéro virgule cinq, c'est multiplier par deux. Six gourdes ! B prend la moitié au lieu de diviser. |
| 02-commentaire | « 12 coureurs × 0,25 L » ; « ? L ». | À toi : douze coureurs boivent chacun zéro virgule vingt-cinq litre au ravitaillement. Combien de litres en tout ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## CM2-3 — `calcul_fois_11_25` — « Multiplier par 11 ou 25, diviser par 25 »

### Paysage (≈ 1 min 55) — « Les roses de la fleuriste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boutique de fleurs ; Nina compose un grand bouquet de roses ; « 25 roses ». | Salut ! Nina est fleuriste. Ses grands bouquets ont toujours vingt-cinq roses. Et elle calcule tout de tête ! |
| 01-fois25 | « 4 × 25 = 100 » ; « × 25 = × 100, puis ÷ 4 » ; « 12 × 100 = 1 200 » ; « 1 200 ÷ 4 = 300 ». | Le truc : quatre fois vingt-cinq, cent. Alors, multiplier par vingt-cinq, c'est multiplier par cent, puis diviser par quatre. Douze bouquets : douze fois cent, mille deux cents ; divisé par quatre, trois cents roses. |
| 02-diviser25 | « ÷ 25 = ÷ 100, puis × 4 » ; « 500 ÷ 100 = 5 » ; « 5 × 4 = 20 ». | Pour diviser par vingt-cinq, c'est l'inverse : je divise par cent, puis je multiplie par quatre. Cinq cents roses : cinq, fois quatre, vingt bouquets. |
| 03-fois11 | « × 11 = × 10, plus le nombre » ; « 34 × 10 = 340 » ; « 340 + 34 = 374 ». | Et ses vases vont par onze. Multiplier par onze, c'est multiplier par dix, puis ajouter le nombre. Trente-quatre fois onze : trois cent quarante, plus trente-quatre, trois cent soixante-quatorze. |
| 04-question | « 16 bouquets de 25 roses ». Choix A « 400 », B « 1 600 », C « 410 ». | Question ! Pour un mariage, Nina prépare seize bouquets de vingt-cinq roses. Combien de roses en tout ? A : quatre cents. B : mille six cents. C : quatre cent dix. Mets pause, et choisis ! |
| 04b-reponse | « 16 × 100 = 1 600 » ; « 1 600 ÷ 4 = 400 » ; sous B : « ÷ 4 oublié » ; le choix A s'éclaire. | Réponse A ! Seize fois cent, mille six cents ; divisé par quatre, quatre cents roses. B oublie de diviser par quatre, et C se perd en coupant le calcul ! |
| 05-question | « 11 cartons de 45 roses ». Choix A « 4 545 », B « 450 », C « 495 ». | Question ! Pour la fête des mères, elle commande onze cartons de quarante-cinq roses. Combien de roses ? A : quatre mille cinq cent quarante-cinq. B : quatre cent cinquante. C : quatre cent quatre-vingt-quinze. Mets pause, et choisis ! |
| 05b-reponse | « 45 × 10 = 450 » ; « 450 + 45 = 495 » ; sous B : « + 45 oublié » ; sous A : « 45 recopié deux fois » ; le choix C s'éclaire. | Réponse C ! Quarante-cinq fois dix, quatre cent cinquante ; plus quarante-cinq, quatre cent quatre-vingt-quinze. B oublie d'ajouter le nombre, et A recopie quarante-cinq deux fois ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « × 25 → × 100, puis ÷ 4 » ; « ÷ 25 → ÷ 100, puis × 4 » ; « × 11 → × 10, plus le nombre ». | Fois vingt-cinq : fois cent, puis divisé par quatre. Divisé par vingt-cinq : divisé par cent, puis fois quatre. Et fois onze : fois dix, plus le nombre ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tournoi de foot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand terrain ; des équipes en maillots de couleurs ; Ti Margo en crampons ; « 14 équipes » ; « 11 joueurs par équipe ». | Salut ! Au grand tournoi de foot, il y a quatorze équipes de onze joueurs ! |
| 01-question | Choix A « 140 », B « 154 », C « 25 ». | Question ! Combien de joueurs en tout ? A : cent quarante. B : cent cinquante-quatre. C : vingt-cinq. Mets pause, et choisis ! |
| 01b-reponse | « 14 × 10 = 140 » ; « 140 + 14 = 154 » ; le choix B s'éclaire. | Réponse B ! Quatorze fois dix, cent quarante ; plus quatorze, cent cinquante-quatre joueurs. A oublie d'ajouter quatorze, et C additionne ! |
| 02-commentaire | « 300 supporters » ; « cars de 25 places » ; « ? cars ». | À toi : trois cents supporters montent dans des cars de vingt-cinq places. Combien de cars ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## CM2-4 — `prix_revient_vente_benefice` — « Prix d'achat, de revient, de vente ; bénéfice et perte »

### Paysage (≈ 1 min 55) — « Les vélos du réparateur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de vélos ; Sofiane, mains pleines de graisse, remet à neuf un vieux vélo. | Salut ! Sofiane répare des vélos. Il achète de vieux vélos, les remet à neuf, puis les revend. Gagne-t-il de l'argent ? |
| 01-revient | « prix d'achat : 80 € » ; « frais (pneus, peinture) : 25 € » ; « prix de revient = 80 + 25 = 105 € ». | Ce vélo, il l'a acheté quatre-vingts euros : c'est le prix d'achat. Il ajoute des pneus et de la peinture : vingt-cinq euros de frais. Le prix de revient, c'est le prix d'achat plus les frais : cent cinq euros. |
| 02-benefice | « prix de vente : 140 € » ; « bénéfice = 140 − 105 = 35 € ». | Il le revend cent quarante euros : c'est le prix de vente. Il gagne cent quarante moins cent cinq : trente-cinq euros de bénéfice. |
| 03-perte | « vente : 95 € » ; « 95 € < 105 € » ; « perte = 105 − 95 = 10 € ». | Mais s'il l'avait vendu quatre-vingt-quinze euros, moins cher que ce qu'il lui a coûté, il aurait perdu dix euros : c'est une perte. |
| 04-question | Un vélo rouge : « achat : 60 € » ; « frais : 30 € » ; « vente : 120 € ». Choix A « 60 € », B « 90 € », C « 30 € ». | Question ! Un vélo rouge : acheté soixante euros, trente euros de frais, revendu cent vingt euros. Quel est le bénéfice ? A : soixante euros. B : quatre-vingt-dix euros. C : trente euros. Mets pause, et choisis ! |
| 04b-reponse | « revient = 60 + 30 = 90 € » ; « bénéfice = 120 − 90 = 30 € » ; sous A : « frais oubliés » ; sous B : « c'est le prix de revient » ; le choix C s'éclaire. | Réponse C ! D'abord le prix de revient : soixante plus trente, quatre-vingt-dix euros. Puis cent vingt moins quatre-vingt-dix : trente euros de bénéfice. A oublie les frais, et B donne le prix de revient ! |
| 05-question | Un vélo bleu : « revient : 75 € » ; « vente : 60 € ». Choix A « bénéfice de 15 € », B « perte de 15 € », C « bénéfice de 135 € ». | Question ! Un vélo bleu lui a coûté soixante-quinze euros en tout. Personne n'en veut : il le vend soixante euros. Que se passe-t-il ? A : un bénéfice de quinze euros. B : une perte de quinze euros. C : un bénéfice de cent trente-cinq euros. Mets pause, et choisis ! |
| 05b-reponse | « 60 € < 75 € → perte » ; « 75 − 60 = 15 € » ; sous C : « 75 + 60 » ; le choix B s'éclaire. | Réponse B ! Il vend moins cher que le prix de revient : c'est une perte, de soixante-quinze moins soixante, quinze euros. C additionne les deux prix ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « revient = achat + frais » ; « bénéfice = vente − revient » ; « vente plus petite que revient → perte ». | Le prix de revient, c'est l'achat plus les frais. Le bénéfice, c'est la vente moins le prix de revient. Et si je vends moins cher, c'est une perte ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le stand de crêpes du club »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tournoi de basket ; Ti Margo au stand de crêpes du club ; « ingrédients : 40 € » ; « serviettes : 10 € ». | Salut ! Au tournoi de basket, je tiens le stand de crêpes du club. Ingrédients : quarante euros. Serviettes : dix euros. |
| 01-question | « ventes : 85 € ». Choix A « 35 € », B « 135 € », C « 45 € ». | Question ! J'ai vendu pour quatre-vingt-cinq euros de crêpes. Quel est le bénéfice ? A : trente-cinq euros. B : cent trente-cinq euros. C : quarante-cinq euros. Mets pause, et choisis ! |
| 01b-reponse | « revient = 40 + 10 = 50 € » ; « 85 − 50 = 35 € » ; le choix A s'éclaire. | Réponse A ! Prix de revient : quarante plus dix, cinquante euros. Quatre-vingt-cinq moins cinquante : trente-cinq euros pour le club. C oublie les serviettes ! |
| 02-commentaire | « ventes : 45 € » ; « bénéfice ou perte ? ». | À toi : si j'avais vendu pour quarante-cinq euros seulement, bénéfice ou perte ? De combien ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## CM2-5 — `interet_simple` — « Intérêt, capital, taux et durée d'un placement »

### Paysage (≈ 1 min 55) — « Les économies de la conseillère de banque »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une agence de banque claire ; Léna, à son bureau, devant une grande tirelire dessinée sur un écran. | Salut ! Léna est conseillère dans une banque. Elle aide les gens à placer leurs économies, pour qu'elles rapportent de l'argent. |
| 01-mots | « capital : la somme placée » ; « taux : 3 % par an » ; « intérêt : ce que ça rapporte » ; « durée : le temps du placement ». | Quatre mots. Le capital, c'est la somme placée. Le taux, trois pour cent par an, dit combien elle rapporte. L'intérêt, c'est ce qu'elle rapporte. Et la durée, c'est le temps du placement. |
| 02-un-an | « capital : 2 000 € » ; « 3 % : 3 € pour 100 € » ; « 2 000 × 3 ÷ 100 = 60 € ». | Une cliente place deux mille euros à trois pour cent. Trois pour cent, c'est trois euros pour cent euros. Deux mille fois trois, divisé par cent : soixante euros d'intérêt en un an. |
| 03-annees | « 3 ans : 60 × 3 = 180 € » ; « 2 000 + 180 = 2 180 € ». | Au bout de trois ans, l'intérêt fait trois fois soixante : cent quatre-vingts euros. Elle aura alors deux mille cent quatre-vingts euros. |
| 04-question | « capital : 500 € » ; « taux : 4 % » ; « 1 an ». Choix A « 20 € », B « 504 € », C « 200 € ». | Question ! Un client place cinq cents euros à quatre pour cent par an. Quel est l'intérêt en un an ? A : vingt euros. B : cinq cent quatre euros. C : deux cents euros. Mets pause, et choisis ! |
| 04b-reponse | « 500 × 4 ÷ 100 = 20 € » ; sous B : « 500 + 4 » ; sous C : « ÷ 10 au lieu de ÷ 100 » ; le choix A s'éclaire. | Réponse A ! Cinq cents fois quatre, divisé par cent : vingt euros. B ajoute le taux au capital, et C divise par dix au lieu de cent ! |
| 05-question | « capital : 1 000 € » ; « taux : 2 % » ; « 5 ans ». Choix A « 20 € », B « 100 € », C « 4 € ». | Question ! Un autre client place mille euros à deux pour cent, pendant cinq ans. Quel intérêt en tout ? A : vingt euros. B : cent euros. C : quatre euros. Mets pause, et choisis ! |
| 05b-reponse | « 1 000 × 2 ÷ 100 = 20 € par an » ; « 20 × 5 = 100 € » ; sous A : « 1 an seulement » ; sous C : « 20 ÷ 5 » ; le choix B s'éclaire. | Réponse B ! Vingt euros par an, pendant cinq ans : cent euros. A ne compte qu'une année, et C divise par cinq au lieu de multiplier ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « intérêt d'un an = capital × taux ÷ 100 » ; « sur plusieurs années : × le nombre d'années ». | L'intérêt d'un an, c'est le capital fois le taux, divisé par cent. Sur plusieurs années, je le multiplie par le nombre d'années ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 40 s) — « La cagnotte du club de foot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le vestiaire du club ; Ti Margo devant un filet de ballons ; « capital : 800 € » ; « taux : 2 % par an ». | Salut ! Mon club de foot place huit cents euros à deux pour cent par an, pour acheter de nouveaux ballons ! |
| 01-question | Choix A « 1,6 € », B « 802 € », C « 16 € ». | Question ! Combien rapporte ce placement en un an ? A : un virgule six euro. B : huit cent deux euros. C : seize euros. Mets pause, et choisis ! |
| 01b-reponse | « 800 × 2 ÷ 100 = 16 € » ; le choix C s'éclaire ; un ballon tombe dans le filet. | Réponse C ! Huit cents fois deux, divisé par cent : seize euros. Un ballon de plus pour le club ! |
| 02-commentaire | « 3 ans » ; « ? € ». | À toi : et en trois ans, combien d'intérêt ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

## CM2-6 — `facture_tva` — « Lire et calculer une facture ; la TVA »

### Paysage (≈ 1 min 55) — « La facture de la plombière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de bain ; Sonia, caisse à outils, vient de changer un lavabo ; elle sort son carnet de factures. | Salut ! Sonia est plombière. Elle vient de réparer une salle de bain. Avant de partir, elle écrit la facture ! |
| 01-lignes | La facture : « 3 robinets × 40 € = 120 € » ; « 2 h de travail × 45 € = 90 € ». | Sur chaque ligne : la quantité fois le prix unitaire. Trois robinets à quarante euros : cent vingt euros. Deux heures de travail à quarante-cinq euros : quatre-vingt-dix euros. |
| 02-ht | « total HT = 120 + 90 = 210 € » ; « HT : hors taxes ». | J'additionne les lignes : deux cent dix euros. C'est le total hors taxes : H T. |
| 03-tva | « TVA : 20 % de 210 € = 42 € » ; « TTC = 210 + 42 = 252 € » ; « TTC : toutes taxes comprises ». | On ajoute une taxe : la T V A. Ici, vingt pour cent du hors taxes : quarante-deux euros. Le client paie le total toutes taxes comprises, T T C : deux cent cinquante-deux euros. |
| 04-question | Une autre facture : « 4 tuyaux × 15 € = ? ». Choix A « 415 € », B « 60 € », C « 19 € ». | Question ! Sur une autre facture, Sonia écrit : quatre tuyaux à quinze euros. Quel montant met-elle sur la ligne ? A : quatre cent quinze euros. B : soixante euros. C : dix-neuf euros. Mets pause, et choisis ! |
| 04b-reponse | « 4 × 15 = 60 € » ; sous C : « 4 + 15 » ; sous A : « 4 et 15 collés » ; le choix B s'éclaire. | Réponse B ! Quantité fois prix unitaire : quatre fois quinze, soixante euros. C additionne, et A colle les nombres ! |
| 05-question | « total HT : 300 € » ; « TVA : 20 % ». Choix A « 320 € », B « 60 € », C « 360 € ». | Question ! Une facture fait trois cents euros hors taxes, avec vingt pour cent de T V A. Combien le client paie-t-il T T C ? A : trois cent vingt euros. B : soixante euros. C : trois cent soixante euros. Mets pause, et choisis ! |
| 05b-reponse | « 20 % de 300 € = 60 € » ; « 300 + 60 = 360 € » ; sous B : « la TVA seule » ; sous A : « 20 € au lieu de 20 % » ; le choix C s'éclaire. | Réponse C ! Vingt pour cent de trois cents : soixante euros de T V A. Trois cents plus soixante : trois cent soixante euros. B donne la T V A seule, et A ajoute vingt euros au lieu de vingt pour cent ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « une ligne = quantité × prix unitaire » ; « TVA = un pourcentage du HT » ; « HT + TVA = TTC ». | Une ligne, c'est la quantité fois le prix unitaire. La T V A est un pourcentage du hors taxes. Et hors taxes plus T V A, c'est le T T C ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 40 s) — « Le maillot du club »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boutique de sport ; Ti Margo devant un maillot de basket ; l'étiquette : « 30 € HT » ; « TVA : 20 % ». | Salut ! Je veux le nouveau maillot de mon club de basket. L'étiquette dit : trente euros hors taxes, et vingt pour cent de T V A. |
| 01-question | Choix A « 36 € », B « 50 € », C « 6 € ». | Question ! Combien vais-je payer T T C ? A : trente-six euros. B : cinquante euros. C : six euros. Mets pause, et choisis ! |
| 01b-reponse | « 20 % de 30 € = 6 € » ; « 30 + 6 = 36 € » ; le choix A s'éclaire ; Ti Margo enfile le maillot. | Réponse A ! Vingt pour cent de trente : six euros de T V A. Trente plus six : trente-six euros. B ajoute vingt euros au lieu de vingt pour cent ! |
| 02-commentaire | « short : 15 € HT » ; « TVA : 20 % » ; « TTC ? ». | À toi : le short coûte quinze euros hors taxes, avec la même T V A. Combien T T C ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

# 6e

## 6e-1 — `decimal_diviser_par_decimal` — « Diviser par un nombre décimal »

### Paysage (≈ 2 min 20, ceinture verte) — « Les pâtons du boulanger »
| Clé | Image | Voix (chiffres comme dans les voix 6e) |
|---|---|---|
| 00-garde | Titre ; « 12,6 ÷ 0,3 = 126 ÷ 3 ». | Pour diviser par un nombre décimal, on rend le diviseur entier : on multiplie les deux nombres par 10 ou par 100. |
| 01-situation | Un fournil la nuit ; Samuel, tablier blanc, devant une grosse boule de pâte sur la balance : « 12,6 kg » ; un pâton : « 0,3 kg ». | Voici Samuel. Il est boulanger : il se lève à 4 heures pour faire le pain. Il a 12,6 kilos de pâte, et il fait des pâtons de 0,3 kilo. Combien de pâtons ? |
| 02-methode | « 12,6 ÷ 0,3 » ; « × 10 » sous les deux nombres ; « 126 ÷ 3 ». | Il faut calculer 12,6 divisé par 0,3. Diviser par 0,3, c'est difficile. Alors je multiplie les deux nombres par 10 : 12,6 devient 126, et 0,3 devient 3. |
| 03-meme | « 126 dixièmes de kilo ÷ 3 dixièmes de kilo » ; « le résultat ne change pas ». | Le résultat ne change pas : c'est comme compter en dixièmes de kilo. 126 dixièmes, partagés en paquets de 3 dixièmes. |
| 04-calcul | « 126 ÷ 3 = 42 » ; « vérification : 42 × 0,3 = 12,6 » ; 42 pâtons alignés. | 126 divisé par 3, 42. Samuel fait 42 pâtons. On vérifie : 42 fois 0,3, 12,6. C'est juste ! |
| 05-question | « 4,8 kg de pâte à brioche » ; « brioches de 0,6 kg ». Choix A « 0,8 », B « 80 », C « 8 ». | Question ! Samuel a 4,8 kilos de pâte à brioche. Il fait des brioches de 0,6 kilo. Combien de brioches ? A : 0,8. B : 80. C : 8. Mets pause, et choisis ! |
| 05b-reponse | « 4,8 ÷ 0,6 = 48 ÷ 6 = 8 » ; sous A : « 4,8 pas multiplié » ; sous B : « × 100 et × 10 » ; le choix C s'éclaire. | Réponse C. Je multiplie les deux par 10 : 48 divisé par 6, 8 brioches. A oublie de multiplier 4,8, et B ne multiplie pas les deux nombres par la même chose ! |
| 06-piege | « les DEUX nombres, par la même chose » ; « 0,05 → × 100 » ; « ÷ un nombre plus petit que 1 → résultat plus grand ». | Attention au piège ! On multiplie les deux nombres par la même chose. Quand le diviseur a deux chiffres après la virgule, comme 0,05, on multiplie par 100. Et diviser par un nombre plus petit que 1 donne un résultat plus grand ! |
| 07-question | « 1,5 kg de graines de sésame » ; « 0,05 kg par pain ». Choix A « 30 », B « 3 », C « 300 ». | Question ! Samuel a 1,5 kilo de graines de sésame. Chaque pain en reçoit 0,05 kilo. Combien de pains peut-il décorer ? A : 30. B : 3. C : 300. Mets pause, et choisis ! |
| 07b-reponse | « × 100 » ; « 1,5 ÷ 0,05 = 150 ÷ 5 = 30 » ; sous B et C : « pas la même chose » ; le choix A s'éclaire. | Réponse A. 0,05 a deux chiffres après la virgule : je multiplie les deux nombres par 100. 150 divisé par 5, 30 pains. B et C ne multiplient pas les deux nombres par la même chose ! |
| 08-defi | « 7,2 kg de pâte à cookies » ; « cookies de 0,12 kg » ; « ? ». | À toi de jouer ! Samuel a 7,2 kilos de pâte à cookies. Chaque cookie pèse 0,12 kilo. Combien de cookies peut-il faire ? Mets pause, et cherche ! |
| 08b-correction | « × 100 » ; « 720 ÷ 12 = 60 » ; « 60 × 0,12 = 7,2 ». | Correction. 0,12 a deux chiffres après la virgule : je multiplie les deux par 100. 720 divisé par 12, 60. Samuel fait 60 cookies. Et 60 fois 0,12, 7,2 : c'est juste. |
| 09-finale | « Ce que tu as appris », en haut, centré ; « × 10 ou × 100 les deux nombres » ; « le diviseur devient entier » ; « je vérifie avec une multiplication ». | Ce que tu as appris. Pour diviser par un décimal, je multiplie les deux nombres par 10 ou par 100 : le diviseur devient entier, et le résultat ne change pas. Puis je vérifie avec une multiplication. |
| 10-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le relais »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste d'athlétisme ; Ti Margo, témoin à la main ; « course : 2,4 km » ; « un relais : 0,4 km » ; « 2,4 ÷ 0,4 = 0,6 ? ». | À la course de relais, on court 2,4 kilomètres, par morceaux de 0,4 kilomètre. Je calcule : 2,4 divisé par 0,4, ça fait 0,6 coureur ! |
| 01-douter | « 0,6 coureur ?! » ; un morceau de 0,4 km, petit, sur la grande piste. | Hum… 0,6 coureur ? On ne coupe pas un coureur en morceaux ! Et un relais de 0,4 kilomètre, c'est bien plus petit que la course entière. |
| 02-question | Choix A « 0,6 », B « 6 », C « 0,06 ». | Question ! Combien faut-il de coureurs ? A : 0,6. B : 6. C : 0,06. Mets pause, et choisis ! |
| 02b-reponse | « × 10 » ; « 24 ÷ 4 = 6 » ; le choix B s'éclaire. | Réponse B ! Je multiplie les deux par 10 : 24 divisé par 4, 6 coureurs. Diviser par un nombre plus petit que 1, ça donne plus ! |
| 03-ouf | Six coureurs sur la piste ; « 6 × 0,4 = 2,4 km ». | 6 coureurs, et 6 fois 0,4, 2,4 kilomètres. Toute la course est couverte ! |
| 04-commentaire | Une piscine ; « 1,5 km » ; « longueurs de 0,05 km » ; « ? ». | À toi : un nageur fait 1,5 kilomètre en longueurs de 0,05 kilomètre. Combien de longueurs ? Réponds en commentaire ! |
| 05-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
