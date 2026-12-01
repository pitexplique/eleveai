# Ti Margo : calcul du CP, 20 micros (paysage + short), 28/11/2026

Notions `addition_soustraction` (9 micros) et `calcul_mental` (11 micros) du CP : aucune vidéo jusqu'ici.
Même procédure que les problèmes CP (`manim/SCRIPTS-ti-margo-problemes.md`, validés le 28/11) :
- C'est Ti Margo qui raconte (« je »). Contextes de vie variés, aucun lieu nommé, La Réunion une seule fois (les letchis, CP 18 short).
- Objets calmes, GRANDS, lisibles ; un dessin à chaque question (barres de dix et cubes dès qu'on dépasse 20).
- Compte à rebours de 8 s, barre visible. Bonnes réponses tirées au hasard : 60 questions, 20 A, 20 B, 20 C ;
  dans une paysage, jamais deux fois la même lettre de suite.
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran. Signes « + », « − », « = » ;
  la multiplication s'écrit « 3 fois 2 », jamais « × ». Nombres ≤ 100. Pas de retenue dans les additions posées.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Les situations suivent le coach (`lib/tutor-v4/questionBank/cp/maths/addition-soustraction.bank.ts`, `calcul-mental.bank.ts`) :
  le piège du « = » lu comme « ça donne », 5 + … = 8 → 13, 37 + 10 → 38, partir du grand nombre.

État : ✅ validé par Frédéric le 28/11 (« OK, lance »). Production lancée.

Séries : `margo-cal-cp` (shorts) et `margo-cal-cp-paysage` (paysages). Sorties : `manim/sorties/margo-cal/<num>-cp-<ep>/`.

| N° | Micro | Épisode | Paysage | Short | Bonnes réponses (paysage Q1, Q2 · short) |
|---|---|---|---|---|---|
| 01 | `cp_add_sens` | add-sens | Les pommes du verger | Les ballons de la fête | B, C · B |
| 02 | `cp_sous_sens` | sous-sens | Les bougies du gâteau | Les fleurs du vase | A, C · A |
| 03 | `cp_signe_egal` | signe-egal | La balance des cubes | Les noix de l'écureuil | C, A · C |
| 04 | `cp_add_calculer` | add-calculer | Les coquillages du seau | La tour de cubes | B, C · A |
| 05 | `cp_sous_calculer` | sous-calculer | Les sauts de la grenouille | Les carottes du lapin | B, A · C |
| 06 | `cp_add_sous_ligne` | egalite-trou | La boîte de petits gâteaux | Les pattes de la coccinelle | C, A · A |
| 07 | `cp_add_pose` | add-pose | Les perles du collier | Les pages du livre | B, C · B |
| 08 | `cp_mult_sens` | mult-sens | Les roues des vélos | Les tours de cubes | C, B · C |
| 09 | `cp_add_sous_defi` | add-sous-defi | Les défis de la ferme | Le manège | A, C · A |
| 10 | `cp_calcul_tables_addition` | tables | Les dominos | Les deux dés | B, C · A |
| 11 | `cp_calcul_complements_10` | complements-10 | Les quilles du bowling | La jardinière | A, C · C |
| 12 | `cp_calcul_doubles` | doubles | Les ailes du papillon | Les billes dans mes mains | A, B · C |
| 13 | `cp_calcul_moitie` | moitie | Les autocollants partagés | Les ballons des jumeaux | A, B · B |
| 14 | `cp_calcul_plus_moins_1_2_10` | plus-moins | Le pion du jeu | Les marches du phare | B, A · A |
| 15 | `cp_calcul_dizaines_entieres` | dizaines | Les sachets de graines | Les enfants du spectacle | B, A · B |
| 16 | `cp_calcul_complement_dizaine` | complement-dizaine | Les pots de confiture | Les étoiles du jeu | C, A · C |
| 17 | `cp_calcul_ajouter_9` | ajouter-9 | Les marrons de l'automne | Les sauts à la corde | C, A · A |
| 18 | `cp_calcul_ajouter_deux_nombres` | deux-nombres | Les moutons des deux prés | Les paniers de letchis | A, B · B |
| 19 | `cp_calcul_soustraire_dizaine` | soustraire-dizaine | Les paquets de crayons | Les packs de bouteilles | C, B · B |
| 20 | `cp_calcul_defi` | calcul-defi | Les stands de la kermesse | Le défi éclair | B, C · B |

---

# Addition et soustraction

## CP 01 — `cp_add_sens` — « Ajouter, c'est réunir »

### Paysage — « Les pommes du verger »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un verger, des pommiers. Ti Margo tient un panier : 4 pommes. Une amie lui en tend 3. « 4 » puis « 3 ». | Salut ! Je cueille des pommes. Dans mon panier, quatre pommes. Mon amie m'en donne trois. Combien de pommes dans mon panier ? |
| 01-reunir | Les 3 pommes rejoignent les 4 dans le panier. | J'ajoute. Ajouter, c'est réunir. Les trois pommes rejoignent les quatre. |
| 02-signe | « 4 + 3 » s'écrit en grand, le « + » grossit. | Je l'écris avec le signe plus. Quatre plus trois. |
| 03-calcul | On compte les pommes de 1 à 7 ; « 4 + 3 = 7 ». | Je compte tout : sept. Quatre plus trois égale sept. Sept pommes ! |
| 04-question | Une mare : 5 canards nagent, 2 autres arrivent en volant. Choix A 3, B 7, C 5. | Question ! Cinq canards nagent. Deux canards arrivent. Combien de canards en tout ? A : trois. B : sept. C : cinq. Mets pause, et choisis ! |
| 04b-reponse | Les 2 canards se posent près des 5 ; « 5 + 2 = 7 ». | Réponse B ! Les deux canards rejoignent les cinq. Cinq plus deux, sept canards. |
| 05-question | Un bocal : 2 billes rouges ; 6 billes bleues tombent dedans. Choix A 6 − 2, B 2 + 2, C 2 + 6. | Question ! Dans un bocal, deux billes rouges. J'ajoute six billes bleues. Quel calcul pour toutes les billes ? A : six moins deux. B : deux plus deux. C : deux plus six. Mets pause, et choisis ! |
| 05b-reponse | « 2 + 6 = 8 », puis à côté « 6 + 2 = 8 ». | Réponse C ! J'ajoute, alors j'écris plus. Deux plus six, huit billes. Et six plus deux, c'est huit aussi ! |
| 06-appris | « Ce que tu as appris » ; « 1. ajouter, c'est réunir » ; « 2. j'écris + » ; « 3. 2 + 6 = 6 + 2 ». | Ajouter, c'est réunir. J'écris le signe plus. Dans une addition, l'ordre ne change rien. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les ballons de la fête »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une fête, des guirlandes. Ti Margo tient 3 ballons ; un ami arrive avec 5 ballons. « 3 » puis « 5 ». | Salut ! Pour la fête, j'ai trois ballons. Mon ami m'en apporte cinq. |
| 01-question | Les deux grappes de ballons côte à côte. Choix A 2, B 8, C 5. | Question ! Combien de ballons en tout ? A : deux. B : huit. C : cinq. Mets pause, et choisis ! |
| 01b-reponse | Les ballons se réunissent dans la main de Ti Margo ; « 3 + 5 = 8 ». | Réponse B ! J'ajoute : je réunis les ballons. Trois plus cinq, huit ballons ! |
| 02-commentaire | Une feuille : 4 escargots, 4 autres arrivent. « ? ». | À toi : quatre escargots sur une feuille. Quatre autres arrivent. Combien d'escargots en tout ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 02 — `cp_sous_sens` — « Soustraire, c'est retirer »

### Paysage — « Les bougies du gâteau »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gâteau d'anniversaire : 8 bougies allumées. Ti Margo souffle : 3 flammes s'éteignent. « 8 » puis « 3 ». | Salut ! Sur le gâteau, huit bougies. Je souffle très fort : trois s'éteignent. Combien de bougies brillent encore ? |
| 01-retirer | Les 3 bougies éteintes quittent le gâteau. | J'enlève. Soustraire, c'est retirer. Je retire les trois bougies éteintes. |
| 02-signe | « 8 − 3 » s'écrit en grand, le « − » grossit. | Je l'écris avec le signe moins. Huit moins trois. |
| 03-calcul | On compte les bougies allumées de 1 à 5 ; « 8 − 3 = 5 ». | Je compte celles qui restent : cinq. Huit moins trois égale cinq. |
| 04-question | Un arbre : 9 oiseaux ; 4 s'envolent. Choix A 5, B 13, C 4. | Question ! Neuf oiseaux sur un arbre. Quatre s'envolent. Combien d'oiseaux restent sur l'arbre ? A : cinq. B : treize. C : quatre. Mets pause, et choisis ! |
| 04b-reponse | Les 5 oiseaux restants s'éclairent ; « 9 − 4 = 5 ». | Réponse A ! Les oiseaux s'en vont, alors j'enlève. Neuf moins quatre, cinq oiseaux. |
| 05-question | 7 crayons sur la table ; Ti Margo en tend 2 au voisin. Choix A 2 − 7, B 7 + 2, C 7 − 2. | Question ! J'ai sept crayons. J'en prête deux à mon voisin. Combien m'en reste-t-il ? Quel calcul ? A : deux moins sept. B : sept plus deux. C : sept moins deux. Mets pause, et choisis ! |
| 05b-reponse | « 7 − 2 = 5 » ; « 2 − 7 » barré. | Réponse C ! Je pars de sept, et j'en retire deux. Sept moins deux, cinq crayons. Dans une soustraction, l'ordre compte ! |
| 06-appris | « Ce que tu as appris » ; « 1. soustraire, c'est retirer » ; « 2. j'écris − » ; « 3. je pars du nombre du début ». | Soustraire, c'est retirer. J'écris le signe moins. Je pars du nombre du début. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les fleurs du vase »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un vase : 6 fleurs ; 2 fleurs fanées penchent. Ti Margo les retire. « 6 » puis « 2 ». | Salut ! Dans mon vase, six fleurs. Deux fleurs fanent : je les retire. |
| 01-question | Le vase et les 2 fleurs posées à côté. Choix A 4, B 8, C 2. | Question ! Combien de fleurs restent dans le vase ? A : quatre. B : huit. C : deux. Mets pause, et choisis ! |
| 01b-reponse | Les 4 fleurs du vase se redressent ; « 6 − 2 = 4 ». | Réponse A ! Je retire, alors c'est moins. Six moins deux, quatre fleurs ! |
| 02-commentaire | 10 bulles de savon ; 3 éclatent. « ? ». | À toi : dix bulles de savon. Trois éclatent. Combien de bulles restent ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 03 — `cp_signe_egal` — « Le signe = : pareil des deux côtés »

### Paysage — « La balance des cubes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une balance à deux plateaux. À gauche 3 cubes rouges et 2 cubes bleus, à droite 5 cubes jaunes. Elle est bien droite. | Salut ! Voici ma balance. À gauche, trois cubes et deux cubes. À droite, cinq cubes. La balance est bien droite ! |
| 01-pareil | « 3 + 2 » sous le plateau gauche, « 5 » sous le droit, un grand « = » au milieu. | Les deux côtés sont pareils. Alors j'écris le signe égal. Trois plus deux égale cinq. |
| 02-autre-sens | Les plateaux échangent leur place : « 5 = 3 + 2 ». | Le signe égal veut dire : pareil des deux côtés. Je peux aussi écrire : cinq égale trois plus deux. |
| 03-piege | À gauche 4 + 1 cubes, à droite 6 : la balance penche ; « 4 + 1 = 6 » barré en rouge. | Quatre plus un égale six ? La balance penche ! C'est faux. Quatre plus un, ça fait cinq. |
| 04-question | Trois petites balances, chacune avec ses cubes : A « 6 + 1 = 8 », B « 2 + 2 = 5 », C « 3 + 4 = 7 ». | Question ! Quelle égalité est juste ? A : six plus un égale huit. B : deux plus deux égale cinq. C : trois plus quatre égale sept. Mets pause, et choisis ! |
| 04b-reponse | La balance C reste droite, les deux autres penchent. | Réponse C ! Trois plus quatre, sept. Des deux côtés, sept cubes. La balance est droite. |
| 05-question | À gauche 8 cubes, à droite un plateau vide : « 8 = ? ». Choix A 5 + 3, B 8 + 1, C 4 + 3. | Question ! Huit égale quoi ? A : cinq plus trois. B : huit plus un. C : quatre plus trois. Mets pause, et choisis ! |
| 05b-reponse | 5 + 3 cubes se posent à droite, la balance se redresse ; « 8 = 5 + 3 ». | Réponse A ! Cinq plus trois, huit. Huit égale huit : c'est pareil des deux côtés ! |
| 06-appris | « Ce que tu as appris » ; la balance droite ; « 3 + 2 = 5 » et « 5 = 3 + 2 ». | Le signe égal veut dire : pareil des deux côtés. Je vérifie que les deux côtés font le même nombre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les noix de l'écureuil »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un écureuil et Ti Margo près d'une balance. À gauche 2 noix et 2 noix ; à droite, plateau vide. « 2 + 2 = ? ». | Salut ! Sur ma balance, deux noix et deux noix à gauche. Combien de noix à droite pour qu'elle reste droite ? |
| 01-question | Choix A 2, B 6, C 4 (des noix dessinées sous chaque lettre). | Question ! A : deux. B : six. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | 4 noix se posent à droite, la balance se redresse ; « 2 + 2 = 4 ». | Réponse C ! Deux plus deux, quatre. Deux plus deux égale quatre : la balance est droite ! |
| 02-commentaire | « 1 + 5 = 6 » et une balance. « ? ». | À toi : un plus cinq égale six. C'est juste, ou c'est faux ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 04 — `cp_add_calculer` — « Calculer une addition »

### Paysage — « Les coquillages du seau »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plage, des vagues douces. Ti Margo et son seau : 6 coquillages ; il en trouve 3 dans le sable. « 6 » puis « 3 ». | Salut ! Je ramasse des coquillages. Dans mon seau, six. J'en trouve encore trois. Combien en ai-je ? |
| 01-grand | « 6 » en grand dans une bulle au-dessus de Ti Margo ; les 3 coquillages dans le sable. | Pour calculer six plus trois, je garde le grand nombre dans ma tête : six. |
| 02-avance | Chaque coquillage saute dans le seau avec « 7 », « 8 », « 9 ». | Puis j'avance de trois : sept, huit, neuf. |
| 03-resultat | « 6 + 3 = 9 ». | Six plus trois égale neuf. Neuf coquillages ! |
| 04-question | Un chat : 2 pelotes de laine ; on lui en donne 7. Choix A 5, B 9, C 8. | Question ! Un chat a deux pelotes de laine. On lui en donne sept. Combien de pelotes ? A : cinq. B : neuf. C : huit. Mets pause, et choisis ! |
| 04b-reponse | « 7 » dans la bulle ; les 2 pelotes avec « 8 », « 9 » ; « 2 + 7 = 9 ». | Réponse B ! Je pars du grand nombre, sept. J'avance de deux : huit, neuf. Neuf pelotes ! |
| 05-question | Un parking : 5 voitures rouges, 4 voitures bleues. Choix A 8, B 1, C 9. | Question ! Cinq voitures rouges et quatre voitures bleues. Combien de voitures ? A : huit. B : un. C : neuf. Mets pause, et choisis ! |
| 05b-reponse | « 5 » dans la bulle ; les voitures bleues avec « 6 », « 7 », « 8 », « 9 » ; « 5 + 4 = 9 ». | Réponse C ! Je pars de cinq. J'avance de quatre : six, sept, huit, neuf. Neuf voitures ! |
| 06-appris | « Ce que tu as appris » ; « 1. je pars du grand nombre » ; « 2. j'avance un par un » ; « 3. je dis le dernier nombre ». | Je pars du grand nombre. J'avance du petit nombre, un par un. Je dis le dernier nombre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La tour de cubes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une tour de 8 cubes ; Ti Margo tient 2 cubes au-dessus. « 8 » puis « 2 ». | Salut ! Ma tour a huit cubes. J'en pose encore deux dessus. |
| 01-question | Choix A 10, B 9, C 6. | Question ! Combien de cubes dans ma tour ? A : dix. B : neuf. C : six. Mets pause, et choisis ! |
| 01b-reponse | Les 2 cubes se posent avec « 9 », « 10 » ; « 8 + 2 = 10 ». | Réponse A ! Je pars de huit, j'avance de deux : neuf, dix. Dix cubes ! |
| 02-commentaire | « 3 + 6 = ? » avec 3 cubes et 6 cubes. | À toi : trois plus six. Pars du grand nombre ! Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 05 — `cp_sous_calculer` — « Calculer une soustraction »

### Paysage — « Les sauts de la grenouille »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une mare, des nénuphars numérotés de 0 à 10. Une grenouille sur le 9. Ti Margo sur la berge. « 9 » puis « 3 ». | Salut ! Ma grenouille est sur le nénuphar neuf. Elle recule de trois. Où arrive-t-elle ? |
| 01-recule | « 9 − 3 » ; une flèche vers la gauche. | Pour enlever, je recule. Neuf moins trois. |
| 02-sauts | Trois sauts : « 8 », « 7 », « 6 ». | Un saut, huit. Deux sauts, sept. Trois sauts, six. |
| 03-calcul | « 9 − 3 = 6 ». | Neuf moins trois égale six. Je recule, et je compte bien mes sauts ! |
| 04-question | Un pommier : 10 pommes ; 2 tombent dans l'herbe. Choix A 12, B 8, C 9. | Question ! Dix pommes sur l'arbre. Deux tombent. Combien de pommes restent ? A : douze. B : huit. C : neuf. Mets pause, et choisis ! |
| 04b-reponse | Deux sauts sur les nénuphars : « 9 », « 8 » ; « 10 − 2 = 8 ». | Réponse B ! Je pars de dix et je recule de deux : neuf, huit. Huit pommes ! |
| 05-question | 9 chaises en rang ; 7 enfants s'assoient. Choix A 2, B 16, C 7. | Question ! Neuf chaises. Sept enfants s'assoient. Combien de chaises restent vides ? A : deux. B : seize. C : sept. Mets pause, et choisis ! |
| 05b-reponse | La grenouille part du 7 et avance : « 8 », « 9 » ; « 9 − 7 = 2 » ; les 2 chaises vides brillent. | Réponse A ! Neuf moins sept. Je pars de sept et j'avance : huit, neuf. Deux sauts, deux chaises vides ! |
| 06-appris | « Ce que tu as appris » ; « 1. pour soustraire, je recule » ; « 2. nombres proches : j'avance du petit au grand ». | Pour soustraire, je recule. Quand les nombres sont proches, j'avance du petit au grand. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les carottes du lapin »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un lapin devant 7 carottes ; il en croque 3. « 7 » puis « 3 ». | Salut ! Mon lapin a sept carottes. Il en croque trois. |
| 01-question | Choix A 10, B 3, C 4. | Question ! Combien de carottes restent ? A : dix. B : trois. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | Trois sauts en arrière : « 6 », « 5 », « 4 » ; « 7 − 3 = 4 ». | Réponse C ! Je recule de trois : six, cinq, quatre. Quatre carottes ! |
| 02-commentaire | « 8 − 2 = ? » avec 8 carottes. | À toi : huit moins deux. Recule de deux ! Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 06 — `cp_add_sous_ligne` — « L'égalité à trou »

### Paysage — « La boîte de petits gâteaux »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cuisine. Une boîte à 10 cases (2 rangées de 5) : 6 petits gâteaux dedans. Ti Margo en tablier. « 10 » puis « 6 ». | Salut ! Ma boîte a dix places. J'y ai déjà mis six petits gâteaux. Combien dois-je en ajouter pour la remplir ? |
| 01-trou | « 6 + … = 10 », le trou est une case vide qui clignote doucement. | Je l'écris : six plus quoi égale dix. Il y a un trou : c'est ce que je cherche. |
| 02-piege | « 16 » s'écrit puis se barre en rouge. | Attention ! Je n'ajoute pas six et dix. Seize, c'est faux. |
| 03-calcul | On compte les places vides : 1 à 4 ; le trou devient « 4 » : « 6 + 4 = 10 ». | Je compte les places vides : quatre. Six plus quatre égale dix. |
| 04-question | Ti Margo, une poche fermée et 3 billes dans la main ; « … + 3 = 8 ». Choix A 11, B 3, C 5. | Question ! J'ai des billes dans ma poche, et trois dans ma main. En tout, huit. Combien dans ma poche ? A : onze. B : trois. C : cinq. Mets pause, et choisis ! |
| 04b-reponse | La poche s'ouvre : 5 billes ; « 5 + 3 = 8 ». | Réponse C ! Cinq plus trois égale huit. Cinq billes dans ma poche ! |
| 05-question | 9 ballons ; le vent en emporte, il en reste 7 ; « 9 − … = 7 ». Choix A 2, B 16, C 7. | Question ! Neuf ballons. Le vent en emporte. Il en reste sept. Combien le vent en a-t-il emporté ? A : deux. B : seize. C : sept. Mets pause, et choisis ! |
| 05b-reponse | Les 2 ballons au loin s'éclairent ; « 9 − 2 = 7 ». | Réponse A ! Neuf moins deux égale sept. Le vent a emporté deux ballons. |
| 06-appris | « Ce que tu as appris » ; « 6 + … = 10 » ; « 1. je cherche le nombre qui manque » ; « 2. je vérifie ». | Dans une égalité à trou, je cherche le nombre qui manque. Je n'ajoute pas tout ce que je vois. Je vérifie : les deux côtés sont pareils. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les pattes de la coccinelle »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo dessine une grande coccinelle : 4 pattes sont tracées. « 6 pattes » écrit à côté ; « 4 + … = 6 ». | Salut ! Une coccinelle a six pattes. J'en ai dessiné quatre. |
| 01-question | Choix A 2, B 10, C 4. | Question ! Combien de pattes manquent ? A : deux. B : dix. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | Les 2 pattes se tracent ; « 4 + 2 = 6 ». | Réponse A ! Quatre plus deux égale six. Il manque deux pattes ! |
| 02-commentaire | « 3 + … = 10 » et 3 points rouges. | À toi : trois plus quoi égale dix ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 07 — `cp_add_pose` — « Poser une addition »

### Paysage — « Les perles du collier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table, des perles. 23 perles bleues (2 colliers de 10 et 3 perles), une amie apporte 15 perles jaunes (1 collier de 10 et 5). « 23 » puis « 15 ». | Salut ! Pour mon collier, j'ai vingt-trois perles bleues. Mon amie m'apporte quinze perles jaunes. Combien de perles en tout ? |
| 01-poser | Un tableau à deux colonnes « d » et « u » : 23 au-dessus, 15 dessous, le « + » à gauche, un trait. | Je pose l'addition. Les unités sous les unités. Les dizaines sous les dizaines. |
| 02-unites | La colonne « u » s'éclaire : « 3 + 5 = 8 », le 8 s'écrit sous le trait. | Je commence par les unités, à droite. Trois plus cinq, huit. |
| 03-dizaines | La colonne « d » s'éclaire : « 2 + 1 = 3 » ; résultat « 38 ». | Puis les dizaines. Deux plus un, trois. Vingt-trois plus quinze égale trente-huit. |
| 04-question | 42 (4 barres de dix, 2 cubes) et 6 cubes. Trois façons de poser : A le 6 sous le 4, B le 6 sous le 2, C le 6 à côté du 4. | Question ! Je pose quarante-deux plus six. Où va le six ? A : sous le quatre. B : sous le deux. C : à côté du quatre. Mets pause, et choisis ! |
| 04b-reponse | La pose B s'éclaire ; « 42 + 6 = 48 ». | Réponse B ! Six, ce sont des unités. Il va sous le deux. Quarante-deux plus six, quarante-huit. |
| 05-question | Un pré : 31 moutons et 24 chèvres, montrés en barres de dix et cubes ; l'addition posée 31 + 24. Choix A 54, B 45, C 55. | Question ! Dans le pré, trente et un moutons et vingt-quatre chèvres. Combien d'animaux ? A : cinquante-quatre. B : quarante-cinq. C : cinquante-cinq. Mets pause, et choisis ! |
| 05b-reponse | Unités « 1 + 4 = 5 », dizaines « 3 + 2 = 5 » ; « 55 ». | Réponse C ! Les unités : un plus quatre, cinq. Les dizaines : trois plus deux, cinq. Cinquante-cinq animaux ! |
| 06-appris | « Ce que tu as appris » ; l'addition posée 23 + 15 = 38 ; « unités sous unités » ; « je commence à droite ». | Je pose : les unités sous les unités, les dizaines sous les dizaines. Je commence par les unités, à droite. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les pages du livre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo lit au lit. « Hier : 12 pages », « Aujourd'hui : 16 pages » ; l'addition posée 12 + 16. | Salut ! Hier, j'ai lu douze pages. Aujourd'hui, seize pages. Je pose l'addition ! |
| 01-question | Choix A 24, B 28, C 18. | Question ! Combien de pages en tout ? A : vingt-quatre. B : vingt-huit. C : dix-huit. Mets pause, et choisis ! |
| 01b-reponse | Unités « 2 + 6 = 8 », dizaines « 1 + 1 = 2 » ; « 28 ». | Réponse B ! Les unités : deux plus six, huit. Les dizaines : un plus un, deux. Vingt-huit pages ! |
| 02-commentaire | « 20 + 45 » posé, résultat « ? ». | À toi : pose vingt plus quarante-cinq. Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 08 — `cp_mult_sens` — « Des groupes pareils : fois »

### Paysage — « Les roues des vélos »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Trois vélos garés en rang ; Ti Margo arrive avec son casque. « 3 vélos ». | Salut ! Trois vélos sont garés. Chaque vélo a deux roues. Combien de roues en tout ? |
| 01-groupes | Les roues s'entourent deux par deux : trois groupes de 2. | Je vois trois groupes pareils. Deux roues, deux roues, deux roues. |
| 02-addition | « 2 + 2 + 2 = 6 ». | Je peux ajouter : deux plus deux plus deux, six. |
| 03-fois | « 3 fois 2 = 6 », le mot « fois » grossit. | C'est trois fois deux. Trois fois deux, six roues. Fois veut dire : des groupes pareils. |
| 04-question | Quatre vases, 3 fleurs dans chaque vase. Choix A 4 + 3, B 3 + 3 + 3, C 3 + 3 + 3 + 3. | Question ! Quatre vases, avec trois fleurs dans chaque vase. Quelle écriture ? A : quatre plus trois. B : trois plus trois plus trois. C : trois plus trois plus trois plus trois. Mets pause, et choisis ! |
| 04b-reponse | Les 4 vases s'entourent ; « 4 fois 3 = 12 ». | Réponse C ! Quatre vases, alors quatre fois trois. Trois plus trois plus trois plus trois, douze fleurs. |
| 05-question | Deux mains ouvertes, 5 doigts chacune. Choix A 2 + 5, B 2 fois 5, C 5 fois 5. | Question ! Deux mains, cinq doigts sur chaque main. Quel calcul ? A : deux plus cinq. B : deux fois cinq. C : cinq fois cinq. Mets pause, et choisis ! |
| 05b-reponse | « 2 fois 5 = 5 + 5 = 10 ». | Réponse B ! Deux groupes de cinq doigts. Deux fois cinq, c'est cinq plus cinq, dix doigts ! |
| 06-appris | « Ce que tu as appris » ; les 3 vélos ; « 3 fois 2 = 2 + 2 + 2 ». | Quand les groupes sont pareils, je dis fois. Trois fois deux, c'est deux plus deux plus deux. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les tours de cubes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Trois tours de 4 cubes, une rouge, une verte, une bleue. « 3 tours de 4 ». | Salut ! Je construis trois tours. Chaque tour a quatre cubes. |
| 01-question | Choix A 7, B 3, C 12. | Question ! Combien de cubes en tout ? A : sept. B : trois. C : douze. Mets pause, et choisis ! |
| 01b-reponse | « 3 fois 4 = 4 + 4 + 4 = 12 ». | Réponse C ! Trois fois quatre, c'est quatre plus quatre plus quatre. Douze cubes ! |
| 02-commentaire | Deux tables, 4 chaises autour de chacune. « ? ». | À toi : deux tables, quatre chaises à chaque table. Combien de chaises ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 09 — `cp_add_sous_defi` — « Défis plus et moins »

### Paysage — « Les défis de la ferme »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une ferme au soleil. Ti Margo avec un drapeau « Défis ». | Salut ! C'est le jour des défis à la ferme. Des plus et des moins. Prêt ? |
| 01-defi | 10 poussins dans la cour ; 4 rentrent dormir. « 10 − 4 = 6 ». | Premier défi ! Dix poussins jouent. Quatre vont dormir. J'enlève : dix moins quatre, six poussins. |
| 02-verifier | Les 4 poussins ressortent : « 6 + 4 = 10 » sous « 10 − 4 = 6 ». | Je vérifie avec un plus. Six plus quatre, dix. Le moins et le plus vont ensemble ! |
| 03-astuce | Une flèche qui monte « + », une flèche qui descend « − ». | Avant de calculer, je me demande : ça augmente, ou ça diminue ? |
| 04-question | L'étable : 7 vaches ; 3 rentrent du pré ; puis 2 sortent. Choix A 8, B 12, C 2. | Question ! Dans l'étable, sept vaches. Trois vaches rentrent du pré. Puis deux sortent. Combien de vaches dans l'étable ? A : huit. B : douze. C : deux. Mets pause, et choisis ! |
| 04b-reponse | « 7 + 3 = 10 » puis « 10 − 2 = 8 ». | Réponse A ! Sept plus trois, dix. Dix moins deux, huit vaches. |
| 05-question | 12 œufs bruns et 5 œufs blancs dans un panier ; « 12 + 5 = 17 » ; « 17 − 5 = ? ». Choix A 22, B 5, C 12. | Question ! Douze plus cinq égale dix-sept. Alors, dix-sept moins cinq, combien ? A : vingt-deux. B : cinq. C : douze. Mets pause, et choisis ! |
| 05b-reponse | Les 5 œufs blancs sortent du panier ; « 17 − 5 = 12 ». | Réponse C ! J'enlève les cinq que j'avais ajoutés. Je retrouve douze. Pas besoin de recalculer ! |
| 06-appris | « Ce que tu as appris » ; « 1. ça augmente ou ça diminue ? » ; « 2. le moins défait le plus » ; « 3. je vérifie ». | Je me demande : ça augmente, ou ça diminue ? Le moins défait le plus. Je vérifie mon calcul. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le manège »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un manège de chevaux de bois : 6 enfants ; 2 descendent, 5 montent. « 6 », « − 2 », « + 5 ». | Salut ! Sur le manège, six enfants. Deux descendent. Cinq montent. |
| 01-question | Choix A 9, B 13, C 4. | Question ! Combien d'enfants sur le manège ? A : neuf. B : treize. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | « 6 − 2 = 4 » puis « 4 + 5 = 9 ». | Réponse A ! Six moins deux, quatre. Quatre plus cinq, neuf enfants ! |
| 02-commentaire | « 20 + 3 = 23 » ; « 23 − 3 = ? ». | À toi : vingt plus trois égale vingt-trois. Combien font vingt-trois moins trois ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

# Calcul mental

## CP 10 — `cp_calcul_tables_addition` — « Les tables d'addition, dans les deux sens »

### Paysage — « Les dominos »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une table de jeu, des dominos. Un grand domino : 3 points et 5 points. | Salut ! Je joue aux dominos. Sur celui-ci, trois points d'un côté, cinq points de l'autre. Combien de points ? |
| 01-calcul | « 3 + 5 = 8 ». | Trois plus cinq, huit. Ça, je le sais par cœur ! |
| 02-tourner | Le domino tourne : 5 et 3 ; « 5 + 3 = 8 ». | Je tourne le domino. Cinq plus trois, huit aussi. C'est le même domino ! |
| 03-retour | La main de Ti Margo cache les 3 points : « 8 − 3 = 5 ». | Dans l'autre sens : huit, je cache les trois points. Il en reste cinq. Huit moins trois, cinq. |
| 04-question | Un domino 4 et 2. Choix A 8, B 6, C 2. | Question ! Un domino : quatre points et deux points. Combien en tout ? A : huit. B : six. C : deux. Mets pause, et choisis ! |
| 04b-reponse | « 4 + 2 = 6 » et « 2 + 4 = 6 ». | Réponse B ! Quatre plus deux, six. Et deux plus quatre, six aussi ! |
| 05-question | Un domino de 7 points ; une main cache un côté, on voit 4 points. Choix A 11, B 4, C 3. | Question ! Ce domino a sept points. Je cache un côté : je vois quatre points. Combien sous ma main ? A : onze. B : quatre. C : trois. Mets pause, et choisis ! |
| 05b-reponse | La main se lève : 3 points ; « 4 + 3 = 7 », « 7 − 4 = 3 ». | Réponse C ! Quatre plus trois, sept. Alors sept moins quatre, trois points. |
| 06-appris | « Ce que tu as appris » ; « 3 + 5 = 5 + 3 = 8 » ; « 8 − 3 = 5 ». | Je connais mes tables par cœur. Trois plus cinq, c'est cinq plus trois. Et huit moins trois, c'est cinq. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les deux dés »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un plateau de jeu ; Ti Margo lance deux gros dés : 6 et 3. | Salut ! Je lance deux dés : six et trois. |
| 01-question | Choix A 9, B 3, C 8. | Question ! De combien de cases j'avance ? A : neuf. B : trois. C : huit. Mets pause, et choisis ! |
| 01b-reponse | « 6 + 3 = 9 » et « 3 + 6 = 9 » ; le pion avance. | Réponse A ! Six plus trois, neuf. Et trois plus six, neuf aussi ! |
| 02-commentaire | Deux dés : 5 et 2. « ? ». | À toi : un dé montre cinq, l'autre deux. Combien en tout ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 11 — `cp_calcul_complements_10` — « Les amis de dix »

### Paysage — « Les quilles du bowling »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste de bowling : 10 quilles. La boule de Ti Margo en fait tomber 7. « 10 » puis « 7 ». | Salut ! Au bowling, il y a dix quilles. Ma boule en fait tomber sept. Combien restent debout ? |
| 01-calcul | 7 quilles couchées, 3 debout ; « 7 + 3 = 10 ». | Sept quilles tombées, trois debout. Sept plus trois, dix. Ce sont des amis de dix. |
| 02-liste | La liste en grand : « 1 + 9 », « 2 + 8 », « 3 + 7 », « 4 + 6 », « 5 + 5 ». | Les amis de dix : un et neuf, deux et huit, trois et sept, quatre et six, cinq et cinq. |
| 03-mains | Deux mains de Ti Margo : 4 doigts baissés, 6 levés ; « 4 + 6 = 10 ». | Avec mes dix doigts, je les retrouve vite. Quatre doigts baissés, six levés. |
| 04-question | Une trousse à 10 places : 8 feutres. Choix A 2, B 18, C 8. | Question ! Ma trousse a dix places. Il y a déjà huit feutres. Combien de places vides ? A : deux. B : dix-huit. C : huit. Mets pause, et choisis ! |
| 04b-reponse | Les 2 places vides s'éclairent ; « 8 + 2 = 10 ». | Réponse A ! Huit et deux sont des amis de dix. Deux places vides. |
| 05-question | Une main levée (5 doigts) ; « 5 + … = 10 ». Choix A 10, B 15, C 5. | Question ! J'ai cinq doigts levés. Combien encore pour en avoir dix ? A : dix. B : quinze. C : cinq. Mets pause, et choisis ! |
| 05b-reponse | La deuxième main se lève ; « 5 + 5 = 10 ». | Réponse C ! Cinq et cinq, dix. Mes deux mains ! |
| 06-appris | « Ce que tu as appris » ; la liste des amis de dix. | Les amis de dix vont par deux : un et neuf, deux et huit, trois et sept, quatre et six, cinq et cinq. Je les sais par cœur. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La jardinière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une jardinière à 10 trous ; 4 fleurs plantées. Ti Margo et son arrosoir. « 10 » puis « 4 ». | Salut ! Ma jardinière a dix trous. J'ai planté quatre fleurs. |
| 01-question | Choix A 14, B 4, C 6. | Question ! Combien de fleurs encore pour la remplir ? A : quatorze. B : quatre. C : six. Mets pause, et choisis ! |
| 01b-reponse | 6 fleurs poussent dans les trous ; « 4 + 6 = 10 ». | Réponse C ! Quatre et six sont des amis de dix. Six fleurs à planter ! |
| 02-commentaire | « 3 + … = 10 ». | À toi : trois plus combien égale dix ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 12 — `cp_calcul_doubles` — « Les doubles »

### Paysage — « Les ailes du papillon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand papillon posé sur une fleur : 4 points sur une aile, 4 sur l'autre. | Salut ! Regarde ce papillon : quatre points sur une aile. Et autant sur l'autre aile. Combien de points ? |
| 01-double | « 4 + 4 = 8 » ; « double de 4 ». | Quatre plus quatre, c'est le double de quatre. Huit points. |
| 02-liste | Sur les doigts : « 1 + 1 = 2 », « 2 + 2 = 4 », « 3 + 3 = 6 », « 4 + 4 = 8 », « 5 + 5 = 10 ». | Les doubles : un et un, deux. Deux et deux, quatre. Trois et trois, six. Quatre et quatre, huit. Cinq et cinq, dix. |
| 03-dizaines | 2 barres de dix et 2 barres de dix : « 20 + 20 = 40 ». | Et les dizaines ! Deux barres de dix, et encore deux barres de dix : quarante. Le double de vingt, quarante. |
| 04-question | Un domino double six. Choix A 12, B 6, C 11. | Question ! Un domino double six. Combien de points ? A : douze. B : six. C : onze. Mets pause, et choisis ! |
| 04b-reponse | « 6 + 6 = 12 ». | Réponse A ! Six plus six, douze. Le double de six, douze. |
| 05-question | 3 barres de dix, puis 3 autres. « double de 30 ? ». Choix A 32, B 60, C 30. | Question ! Le double de trente ? A : trente-deux. B : soixante. C : trente. Mets pause, et choisis ! |
| 05b-reponse | Les 6 barres se rangent ; « 30 + 30 = 60 ». | Réponse B ! Trois dizaines et trois dizaines, six dizaines. Le double de trente, soixante. |
| 06-appris | « Ce que tu as appris » ; « double de 4 = 8 » ; « double de 20 = 40 ». | Le double, c'est le même nombre deux fois. Le double de quatre, huit. Le double de vingt, quarante. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les billes dans mes mains »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo, deux mains ouvertes : 7 billes dans chaque main. « 7 » et « 7 ». | Salut ! Dans chaque main, sept billes. C'est le double de sept ! |
| 01-question | Choix A 7, B 15, C 14. | Question ! Combien de billes en tout ? A : sept. B : quinze. C : quatorze. Mets pause, et choisis ! |
| 01b-reponse | « 7 + 7 = 14 ». | Réponse C ! Sept plus sept, quatorze. Le double de sept, quatorze ! |
| 02-commentaire | 5 barres de dix et 5 barres de dix ; « double de 50 ? ». | À toi : quel est le double de cinquante ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 13 — `cp_calcul_moitie` — « La moitié »

### Paysage — « Les autocollants partagés »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une chambre. Ti Margo et son amie, 10 autocollants étoiles sur la table. « 10 ». | Salut ! J'ai dix autocollants. Je les partage avec mon amie : pareil pour chacun. Combien chacun ? |
| 01-partage | Les autocollants vont un à un, de chaque côté. | Un pour moi, un pour toi. Un pour moi, un pour toi. |
| 02-moitie | Deux tas de 5 ; « moitié de 10 = 5 ». | Chacun en a cinq. La moitié de dix, c'est cinq. |
| 03-double | « 5 + 5 = 10 ». | Je vérifie avec les doubles. Cinq plus cinq, dix. |
| 04-question | 8 poissons rouges, deux bocaux vides. Choix A 4, B 6, C 8. | Question ! Huit poissons, dans deux bocaux, pareil dans chaque bocal. Combien de poissons dans chaque bocal ? A : quatre. B : six. C : huit. Mets pause, et choisis ! |
| 04b-reponse | 4 poissons dans chaque bocal ; « 4 + 4 = 8 ». | Réponse A ! Quatre plus quatre, huit. La moitié de huit, quatre. |
| 05-question | 4 barres de dix ; « moitié de 40 ? ». Choix A 42, B 20, C 10. | Question ! La moitié de quarante ? A : quarante-deux. B : vingt. C : dix. Mets pause, et choisis ! |
| 05b-reponse | Les barres se séparent 2 et 2 ; « 20 + 20 = 40 ». | Réponse B ! Quatre dizaines : deux pour chacun. Vingt plus vingt, quarante. La moitié de quarante, vingt. |
| 06-appris | « Ce que tu as appris » ; « 1. deux parts pareilles » ; « 2. je cherche le double ». | La moitié, c'est partager en deux parts pareilles. Je cherche le double qui donne le nombre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les ballons des jumeaux »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Deux jumeaux, 12 ballons attachés ensemble. « 12 ». | Salut ! Les jumeaux ont douze ballons. Chacun en veut autant. |
| 01-question | Choix A 10, B 6, C 24. | Question ! Combien de ballons pour chacun ? A : dix. B : six. C : vingt-quatre. Mets pause, et choisis ! |
| 01b-reponse | 6 ballons dans chaque main ; « 6 + 6 = 12 ». | Réponse B ! Six plus six, douze. La moitié de douze, six ! |
| 02-commentaire | 2 barres de dix ; « moitié de 20 ? ». | À toi : quelle est la moitié de vingt ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 14 — `cp_calcul_plus_moins_1_2_10` — « Plus 1, plus 2, plus 10 »

### Paysage — « Le pion du jeu »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand plateau de jeu, des cases numérotées ; le pion de Ti Margo sur « 24 ». | Salut ! Mon pion est sur la case vingt-quatre. J'avance d'une case, de deux, ou de dix ! |
| 01-plus1 | Le pion fait un pas : « 24 + 1 = 25 ». | Plus un : je dis le nombre suivant. Vingt-quatre plus un, vingt-cinq. |
| 02-plus2 | Deux pas : « 25 », « 26 » ; « 24 + 2 = 26 ». | Plus deux : deux nombres après. Vingt-cinq, vingt-six. |
| 03-plus10 | 2 barres de dix et 4 cubes ; une barre arrive : « 24 + 10 = 34 » ; le 2 devient 3. | Plus dix : j'ajoute une dizaine. Le chiffre des dizaines change. Vingt-quatre plus dix, trente-quatre. |
| 04-question | 3 barres et 7 cubes, une barre qui arrive. Choix A 38, B 47, C 27. | Question ! Trente-sept plus dix ? A : trente-huit. B : quarante-sept. C : vingt-sept. Mets pause, et choisis ! |
| 04b-reponse | 4 barres et 7 cubes ; « 37 + 10 = 47 » ; « 38 » barré. | Réponse B ! J'ajoute une dizaine : quatre dizaines et sept unités. Quarante-sept ! Pas trente-huit. |
| 05-question | Le pion sur « 50 », recule de deux. Choix A 48, B 40, C 52. | Question ! Je recule de deux. Cinquante moins deux ? A : quarante-huit. B : quarante. C : cinquante-deux. Mets pause, et choisis ! |
| 05b-reponse | Le pion recule : « 49 », « 48 » ; « 50 − 2 = 48 ». | Réponse A ! Je recule : quarante-neuf, quarante-huit. |
| 06-appris | « Ce que tu as appris » ; « + 1, + 2 : j'avance » ; « + 10, − 10 : les dizaines changent ». | Plus un, plus deux : j'avance sur la file des nombres. Plus dix, moins dix : le chiffre des dizaines change. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les marches du phare »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un phare rayé ; Ti Margo dans l'escalier, « 63 » sur la marche. | Salut ! J'ai monté soixante-trois marches du phare. Encore dix ! |
| 01-question | Choix A 73, B 64, C 53. | Question ! J'en suis à combien ? A : soixante-treize. B : soixante-quatre. C : cinquante-trois. Mets pause, et choisis ! |
| 01b-reponse | « 63 + 10 = 73 » ; le 6 devient 7. | Réponse A ! Plus dix, une dizaine de plus. Soixante-treize marches ! |
| 02-commentaire | « 85 − 10 = ? ». | À toi : quatre-vingt-cinq moins dix ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 15 — `cp_calcul_dizaines_entieres` — « Ajouter ou retirer des dizaines »

### Paysage — « Les sachets de graines »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un potager. Ti Margo : 3 sachets de dix graines et 2 graines ; on lui offre 2 sachets. « 32 » puis « 20 ». | Salut ! Je vais semer. J'ai trente-deux graines. On m'offre vingt graines, en deux sachets de dix. Combien de graines ? |
| 01-dizaines | « 32 = 3 sachets et 2 graines » ; les 2 sachets arrivent. | Trente-deux, c'est trois sachets de dix et deux graines. J'ajoute deux sachets. |
| 02-calcul | 5 sachets et 2 graines ; « 32 + 20 = 52 ». | Trois sachets plus deux sachets, cinq sachets. Et les deux graines. Trente-deux plus vingt, cinquante-deux. |
| 03-retirer | 3 sachets s'en vont : « 52 − 30 = 22 ». | Pour retirer trente, j'enlève trois sachets. Cinquante-deux moins trente, vingt-deux. |
| 04-question | 4 sachets et 5 graines, 3 sachets qui arrivent. Choix A 48, B 75, C 65. | Question ! Quarante-cinq plus trente ? A : quarante-huit. B : soixante-quinze. C : soixante-cinq. Mets pause, et choisis ! |
| 04b-reponse | 7 sachets et 5 graines ; « 45 + 30 = 75 ». | Réponse B ! Quatre dizaines plus trois dizaines, sept dizaines. Soixante-quinze ! |
| 05-question | 9 sachets ; 5 s'en vont. Choix A 40, B 30, C 85. | Question ! Quatre-vingt-dix moins cinquante ? A : quarante. B : trente. C : quatre-vingt-cinq. Mets pause, et choisis ! |
| 05b-reponse | 4 sachets restent ; « 90 − 50 = 40 ». | Réponse A ! Neuf dizaines moins cinq dizaines, quatre dizaines. Quarante ! |
| 06-appris | « Ce que tu as appris » ; « 32 + 20 = 52 » ; « les unités ne bougent pas ». | J'ajoute ou je retire des dizaines : seul le chiffre des dizaines change. Les unités ne bougent pas. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les enfants du spectacle »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de spectacle, des rangées de 10 sièges : 2 rangées pleines et 6 enfants ; 4 rangées d'enfants arrivent. « 26 » puis « 40 ». | Salut ! Au spectacle, vingt-six enfants sont assis. Quarante arrivent. |
| 01-question | Choix A 30, B 66, C 60. | Question ! Combien d'enfants en tout ? A : trente. B : soixante-six. C : soixante. Mets pause, et choisis ! |
| 01b-reponse | 6 rangées pleines et 6 enfants ; « 26 + 40 = 66 ». | Réponse B ! Deux dizaines plus quatre dizaines, six dizaines. Et six unités. Soixante-six ! |
| 02-commentaire | « 78 − 20 = ? ». | À toi : soixante-dix-huit moins vingt ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 16 — `cp_calcul_complement_dizaine` — « Jusqu'à la dizaine du dessus »

### Paysage — « Les pots de confiture »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une étagère, des rangées de dix pots de confiture : 3 rangées pleines, une rangée de 7. « 37 » puis « 40 ». | Salut ! Sur mon étagère, des rangées de dix pots. J'ai trente-sept pots de confiture. Combien en faut-il pour arriver à quarante ? |
| 01-regard | La dernière rangée s'éclaire : 7 pots, 3 places vides. | Je regarde la dernière rangée : sept pots. Il manque des pots pour la remplir. |
| 02-ami | « 7 + 3 = 10 ». | Sept et trois sont des amis de dix. Il manque trois pots. |
| 03-calcul | Les 3 pots se posent ; « 37 + 3 = 40 ». | Trente-sept plus trois, quarante. Trois pots à ajouter ! |
| 04-question | Cadres de dix : 2 pleins et un de 4 ; « 24 + … = 30 ». Choix A 4, B 16, C 6. | Question ! Vingt-quatre plus combien égale trente ? A : quatre. B : seize. C : six. Mets pause, et choisis ! |
| 04b-reponse | Le cadre se remplit de 6 jetons ; « 24 + 6 = 30 ». | Réponse C ! Quatre et six, amis de dix. Vingt-quatre plus six, trente. |
| 05-question | Un livre, « page 58 », et « 60 » au bout. Choix A 2, B 8, C 12. | Question ! J'ai lu cinquante-huit pages. Combien encore pour arriver à soixante ? A : deux. B : huit. C : douze. Mets pause, et choisis ! |
| 05b-reponse | « 58 + 2 = 60 ». | Réponse A ! Huit et deux, amis de dix. Cinquante-huit plus deux, soixante. |
| 06-appris | « Ce que tu as appris » ; « 37 + 3 = 40 » ; « je cherche l'ami de dix des unités ». | Pour aller à la dizaine du dessus, je regarde les unités. Je cherche leur ami de dix. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les étoiles du jeu »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tableau d'étoiles en rangées de dix : 4 rangées et 6 étoiles. « 46 » puis « 50 ». | Salut ! J'ai gagné quarante-six étoiles. Je veux en avoir cinquante ! |
| 01-question | Choix A 6, B 96, C 4. | Question ! Combien d'étoiles encore ? A : six. B : quatre-vingt-seize. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | 4 étoiles remplissent la rangée ; « 46 + 4 = 50 ». | Réponse C ! Six et quatre, amis de dix. Quarante-six plus quatre, cinquante ! |
| 02-commentaire | « 61 + … = 70 ». | À toi : soixante et un plus combien égale soixante-dix ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 17 — `cp_calcul_ajouter_9` — « Ajouter 9 »

### Paysage — « Les marrons de l'automne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sous-bois d'automne, des feuilles rousses. Ti Margo et son panier : 15 marrons ; il en trouve 9. « 15 » puis « 9 ». | Salut ! J'ai ramassé quinze marrons. J'en trouve encore neuf. Combien de marrons ? |
| 01-astuce | « + 9 = + 10 − 1 ». | Ajouter neuf, c'est long à compter. Mon astuce : j'ajoute dix, puis je retire un. |
| 02-plus10 | 1 barre de dix et 5 marrons, une barre arrive : « 15 + 10 = 25 ». | Quinze plus dix, vingt-cinq. |
| 03-moins1 | Un marron roule hors du panier : « 25 − 1 = 24 » ; « 15 + 9 = 24 ». | Puis je retire un : vingt-quatre. Quinze plus neuf, vingt-quatre marrons. |
| 04-question | « 32 + 9 ? » avec barres et cubes. Choix A 42, B 31, C 41. | Question ! Trente-deux plus neuf ? A : quarante-deux. B : trente et un. C : quarante et un. Mets pause, et choisis ! |
| 04b-reponse | « 32 + 10 = 42 », « 42 − 1 = 41 ». | Réponse C ! Trente-deux plus dix, quarante-deux. Moins un, quarante et un. |
| 05-question | « 26 + 9 » ; Choix A 26 + 10, B 26 − 9, C 26 + 1. | Question ! Pour faire vingt-six plus neuf, je fais d'abord… A : vingt-six plus dix. B : vingt-six moins neuf. C : vingt-six plus un. Mets pause, et choisis ! |
| 05b-reponse | « 26 + 10 = 36 », « 36 − 1 = 35 ». | Réponse A ! Vingt-six plus dix, trente-six. Puis moins un : trente-cinq. |
| 06-appris | « Ce que tu as appris » ; « + 9 = + 10 − 1 ». | Pour ajouter neuf, j'ajoute dix, puis je retire un. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les sauts à la corde »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cour, Ti Margo saute à la corde ; un compteur « 44 », puis « + 9 ». | Salut ! J'ai fait quarante-quatre sauts à la corde. Puis encore neuf ! |
| 01-question | Choix A 53, B 54, C 45. | Question ! Combien de sauts en tout ? A : cinquante-trois. B : cinquante-quatre. C : quarante-cinq. Mets pause, et choisis ! |
| 01b-reponse | « 44 + 10 = 54 », « 54 − 1 = 53 ». | Réponse A ! Quarante-quatre plus dix, cinquante-quatre. Moins un, cinquante-trois ! |
| 02-commentaire | « 17 + 9 = ? ». | À toi : dix-sept plus neuf ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 18 — `cp_calcul_ajouter_deux_nombres` — « Ajouter deux nombres »

### Paysage — « Les moutons des deux prés »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Deux prés séparés par une barrière. Ti Margo sur la barrière. « 43 » dans le premier pré, « 25 » dans le second (moutons en troupeaux de dix). | Salut ! Dans le premier pré, quarante-trois moutons. Dans le second, vingt-cinq. Combien de moutons en tout ? |
| 01-separer | Barres de dix : 4 et 2 ; « 40 + 20 = 60 ». | Je sépare les dizaines et les unités. Les dizaines d'abord : quarante plus vingt, soixante. |
| 02-unites | Cubes : 3 et 5 ; « 3 + 5 = 8 ». | Puis les unités : trois plus cinq, huit. |
| 03-reunir | « 60 + 8 = 68 ». | Je réunis : soixante plus huit, soixante-huit moutons. |
| 04-question | Un tas de feuilles rouges (32) et jaunes (46), en barres et cubes. Choix A 78, B 98, C 68. | Question ! Trente-deux feuilles rouges et quarante-six feuilles jaunes. Combien de feuilles ? A : soixante-dix-huit. B : quatre-vingt-dix-huit. C : soixante-huit. Mets pause, et choisis ! |
| 04b-reponse | « 30 + 40 = 70 », « 2 + 6 = 8 », « 70 + 8 = 78 ». | Réponse A ! Trente plus quarante, soixante-dix. Deux plus six, huit. Soixante-dix-huit feuilles ! |
| 05-question | Un album : 51 timbres ; on en donne 17. Choix A 58, B 68, C 67. | Question ! J'ai cinquante et un timbres. On m'en donne dix-sept. Combien de timbres ? A : cinquante-huit. B : soixante-huit. C : soixante-sept. Mets pause, et choisis ! |
| 05b-reponse | « 50 + 10 = 60 », « 1 + 7 = 8 », « 60 + 8 = 68 ». | Réponse B ! Cinquante plus dix, soixante. Un plus sept, huit. Soixante-huit timbres ! |
| 06-appris | « Ce que tu as appris » ; « dizaines avec dizaines » ; « unités avec unités » ; « je réunis ». | Pour ajouter deux nombres : les dizaines ensemble, les unités ensemble. Puis je réunis. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les paniers de letchis »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Deux paniers de letchis rouges : « 24 » et « 35 » (grappes de dix). | Salut ! Un panier de vingt-quatre letchis. Un autre de trente-cinq. |
| 01-question | Choix A 50, B 59, C 49. | Question ! Combien de letchis en tout ? A : cinquante. B : cinquante-neuf. C : quarante-neuf. Mets pause, et choisis ! |
| 01b-reponse | « 20 + 30 = 50 », « 4 + 5 = 9 », « 59 ». | Réponse B ! Vingt plus trente, cinquante. Quatre plus cinq, neuf. Cinquante-neuf letchis ! |
| 02-commentaire | « 42 + 36 = ? ». | À toi : quarante-deux plus trente-six ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 19 — `cp_calcul_soustraire_dizaine` — « Retirer un petit nombre à une dizaine »

### Paysage — « Les paquets de crayons »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une classe vide. Ti Margo : 3 paquets fermés de 10 crayons. « 30 » puis « 4 ». | Salut ! J'ai trois paquets de dix crayons : trente crayons. J'en prête quatre. Combien m'en reste-t-il ? |
| 01-ouvrir | Un paquet s'ouvre : 10 crayons ; 4 sortent. | J'ouvre un paquet. Dix crayons. J'en retire quatre. |
| 02-ami | « 10 − 4 = 6 ». | Dix moins quatre, six. Quatre et six, amis de dix ! |
| 03-calcul | 2 paquets et 6 crayons ; « 30 − 4 = 26 ». | Il me reste deux paquets et six crayons. Trente moins quatre, vingt-six. |
| 04-question | 5 boîtes de 10 biscuits ; Ti Margo en mange 3. Choix A 53, B 20, C 47. | Question ! Cinquante biscuits, en boîtes de dix. J'en mange trois. Combien en reste-t-il ? A : cinquante-trois. B : vingt. C : quarante-sept. Mets pause, et choisis ! |
| 04b-reponse | Une boîte s'ouvre : « 10 − 3 = 7 » ; 4 boîtes et 7 ; « 50 − 3 = 47 ». | Réponse C ! J'ouvre une boîte : dix moins trois, sept. Quatre boîtes et sept. Quarante-sept ! |
| 05-question | 7 barres de dix ; « 70 − 8 ? ». Choix A 68, B 62, C 72. | Question ! Soixante-dix moins huit ? A : soixante-huit. B : soixante-deux. C : soixante-douze. Mets pause, et choisis ! |
| 05b-reponse | Une barre se casse : « 10 − 8 = 2 » ; 6 barres et 2 ; « 70 − 8 = 62 ». | Réponse B ! Dix moins huit, deux. Six dizaines et deux. Soixante-deux ! |
| 06-appris | « Ce que tu as appris » ; « 30 − 4 = 26 » ; « j'ouvre un paquet de dix ». | Pour retirer un petit nombre à une dizaine, j'ouvre un paquet de dix. J'utilise les amis de dix. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les packs de bouteilles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Deux packs de 10 bouteilles d'eau, après un match de foot ; 5 bouteilles bues. « 20 » puis « 5 ». | Salut ! Deux packs de dix bouteilles : vingt bouteilles. L'équipe en boit cinq. |
| 01-question | Choix A 25, B 15, C 5. | Question ! Combien de bouteilles restent ? A : vingt-cinq. B : quinze. C : cinq. Mets pause, et choisis ! |
| 01b-reponse | Un pack s'ouvre : « 10 − 5 = 5 » ; 1 pack et 5 ; « 20 − 5 = 15 ». | Réponse B ! Dix moins cinq, cinq. Un pack et cinq bouteilles. Quinze ! |
| 02-commentaire | « 40 − 1 = ? ». | À toi : quarante moins un ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CP 20 — `cp_calcul_defi` — « Défis de calcul mental »

### Paysage — « Les stands de la kermesse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une kermesse, des fanions ; quatre stands. Ti Margo avec un ticket « Défis ». | Salut ! À la kermesse, des stands de calcul. Je calcule dans ma tête, sans compter sur mes doigts ! |
| 01-stand1 | Stand des doubles : 8 canards et 8 canards ; « 8 + 8 = 16 ». | Premier stand ! Huit plus huit. Le double de huit : seize. |
| 02-stand2 | Stand des dizaines : 3 barres et 6 cubes, une barre arrive ; « 36 + 10 = 46 ». | Deuxième stand ! Trente-six plus dix. Une dizaine de plus : quarante-six. |
| 03-astuce | Trois pancartes : « double », « ami de dix », « dizaine ». | Avant de calculer, je cherche mon astuce : un double, un ami de dix, ou une dizaine. |
| 04-question | Stand des anneaux : 7 anneaux sur le piquet, 10 marqué en haut. Choix A 17, B 3, C 4. | Question ! Sept anneaux sur le piquet. Combien encore pour en avoir dix ? A : dix-sept. B : trois. C : quatre. Mets pause, et choisis ! |
| 04b-reponse | 3 anneaux tombent sur le piquet ; « 7 + 3 = 10 ». | Réponse B ! Sept et trois, amis de dix. Trois anneaux ! |
| 05-question | Stand de la pêche : 16 canards à partager dans deux bassins. Choix A 32, B 6, C 8. | Question ! Dernier stand : seize canards, dans deux bassins pareils. Combien dans chaque bassin ? A : trente-deux. B : six. C : huit. Mets pause, et choisis ! |
| 05b-reponse | 8 canards dans chaque bassin ; « 8 + 8 = 16 ». | Réponse C ! Huit plus huit, seize. La moitié de seize, huit. |
| 06-appris | « Ce que tu as appris » ; les trois pancartes. | En calcul mental, je cherche mon astuce : les doubles, les amis de dix, les dizaines. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Le défi éclair »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chronomètre ; 19 perles sur un fil (1 barre de dix et 9), 9 perles qui arrivent. « 19 + 9 ». | Salut ! Défi éclair ! J'ai dix-neuf perles. J'en ajoute neuf. Avec mon astuce, ça va vite ! |
| 01-question | Choix A 29, B 28, C 18. | Question ! Combien de perles ? A : vingt-neuf. B : vingt-huit. C : dix-huit. Mets pause, et choisis ! |
| 01b-reponse | « 19 + 10 = 29 », « 29 − 1 = 28 ». | Réponse B ! Dix-neuf plus dix, vingt-neuf. Moins un, vingt-huit ! |
| 02-commentaire | 4 barres et 4 barres ; « double de 40 ? ». | À toi : quel est le double de quarante ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
