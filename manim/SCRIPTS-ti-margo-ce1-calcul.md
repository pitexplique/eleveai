# Ti Margo : calcul du CE1, 18 micros (paysage + short), 29/11/2026

Notions `addition_soustraction` (5 micros) et `calcul_mental` (13 micros) du CE1 : aucune vidéo jusqu'ici (inventaire du 29/11).
La multiplication CE1 (9 micros) viendra dans une 2e série.
Même procédure que le calcul CP (`manim/SCRIPTS-ti-margo-cp-calcul.md`, validé le 28/11) :
- C'est Ti Margo qui raconte (« je »). Un contexte différent par épisode, souvent un métier (bibliothécaire, fermière, boulangère, fleuriste,
  pâtissier, forestier, guide de musée, jardinier, soigneuse, chocolatier…). Aucun lieu nommé, aucun contexte réunionnais.
- Objets calmes, GRANDS, lisibles ; un dessin à chaque question (barres de dix, cubes, plaques de cent dès qu'on dépasse 20).
- Compte à rebours de 8 s, barre visible. Bonnes réponses tirées au hasard : 54 questions, 18 A, 18 B, 18 C ;
  dans une paysage, jamais deux fois la même lettre de suite ; choix jamais rangés dans l'ordre.
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran. Nombres < 1 000.
- CE1 : le signe « × » s'écrit à l'écran (il est au programme du CE1), la voix dit « fois ».
- Soustraction posée : on montre le « cassage » d'une dizaine avec le matériel (barres de dix et cubes).
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Les pièges suivent le coach (`lib/tutor-v4/questionBank/ce1/maths/addition-soustraction.bank.ts`, `calcul-mental.bank.ts`) :
  chiffres alignés à gauche (45 + 7 → 115), « 5 − 3 » au lieu de « 3 − 5 », + 9 = + 10 − 1 dans cet ordre, × 10 par la numération.

État : ⏳ soumis à Frédéric le 29/11, en attente de validation. Rien n'est enregistré ni rendu.

Séries : `margo-cal-ce1` (shorts) et `margo-cal-ce1-paysage` (paysages). Sorties : `manim/sorties/margo-cal-ce1/<num>-ce1-<ep>/`.

| N° | Micro | Épisode | Paysage | Short | Bonnes réponses (paysage Q1, Q2 · short) |
|---|---|---|---|---|---|
| 01 | `ce1_addition_posee` | add-posee | Les livres de la bibliothèque | Les œufs de la ferme | C, B · A |
| 02 | `ce1_soustraction_posee` | sous-posee | Les places du cinéma | Les perles du bracelet | B, C · C |
| 03 | `ce1_add_sous_complement` | terme-manquant | Le puzzle | Les croissants de la boulangère | C, A · B |
| 04 | `ce1_add_sous_estimer` | estimer | Les gobelets de la fête | Les glaces du marchand | A, C · B |
| 05 | `ce1_add_sous_defi` | add-sous-defi | Les passagers du bus | Les pommes de l'arbre | C, B · A |
| 06 | `ce1_calcul_tables_addition` | tables-add | Les cartes du jeu | Les paniers de basket | B, A · C |
| 07 | `ce1_calcul_tables_multiplication` | tables-mult | Les bouquets du fleuriste | Les pattes des chats | B, A · C |
| 08 | `ce1_calcul_faits_multiplicatifs` | faits-mult | Les sachets du pâtissier | Les arbres du forestier | B, C · A |
| 09 | `ce1_calcul_doubles_moities` | doubles-moities | Le miroir magique | Les chaussettes du tiroir | C, A · B |
| 10 | `ce1_calcul_complements_100` | complements | Les chaises du spectacle | La course de cent mètres | B, A · C |
| 11 | `ce1_calcul_dizaines_centaines` | dizaines-centaines | Les points du jeu | L'album d'images | B, A · A |
| 12 | `ce1_calcul_multiplier_10` | fois-10 | Les cartons de bouteilles | Les doigts du cours de danse | A, C · B |
| 13 | `ce1_calcul_ajouter_9_19_29_39` | ajouter-9 | Les visiteurs du musée | Les pages du livre | C, A · B |
| 14 | `ce1_calcul_soustraire_9` | soustraire-9 | Les salades du jardinier | Les poissons de l'aquarium | B, C · A |
| 15 | `ce1_calcul_soustraire_inferieur_9` | soustraire-petit | Les oranges du marchand | Les crêpes | A, C · B |
| 16 | `ce1_calcul_moitie_nombre_pair` | moitie-pair | Les fraises partagées | Les graines à planter | B, A · A |
| 17 | `ce1_calcul_distributivite` | decomposer | La tablette du chocolatier | Les équipes de foot | A, B · C |
| 18 | `ce1_calcul_defi` | calcul-defi | Le tir à l'arc | La chasse au trésor | B, C · C |

---

# Addition et soustraction

## CE1 01 — `ce1_addition_posee` — « Poser une addition »

### Paysage — « Les livres de la bibliothèque »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une bibliothèque, des étagères. Ti Margo aide Léa, la bibliothécaire : une pile « 47 » (lundi), une pile « 25 » (mardi). | Salut ! J'aide Léa, la bibliothécaire. Lundi, quarante-sept livres rendus. Mardi, vingt-cinq. Combien de livres en tout ? |
| 01-aligner | L'addition se pose dans un tableau « d / u » : 47 au-dessus de 25 ; les unités s'allument en colonne, puis les dizaines. | Je pose l'addition. Les unités sous les unités, les dizaines sous les dizaines. |
| 02-unites | « 7 + 5 = 12 » ; le « 2 » descend sous les unités, le « 1 » de retenue monte en orange sur les dizaines. | Je commence par les unités. Sept plus cinq, douze. J'écris deux, et je retiens une dizaine. |
| 03-dizaines | « 1 + 4 + 2 = 7 » ; le « 7 » s'écrit ; « 47 + 25 = 72 ». | Puis les dizaines : un plus quatre plus deux, sept. Quarante-sept plus vingt-cinq égale soixante-douze. Soixante-douze livres ! |
| 04-question | « 58 + 34 » posée sans le résultat. Choix A 82, B 812, C 92. | Question ! Cinquante-huit plus trente-quatre ? A : quatre-vingt-deux. B : huit cent douze. C : quatre-vingt-douze. Mets pause, et choisis ! |
| 04b-reponse | La pose se remplit : « 8 + 4 = 12 », retenue 1, « 1 + 5 + 3 = 9 » ; « 92 ». | Réponse C ! Huit plus quatre, douze : j'écris deux, je retiens un. Un plus cinq plus trois, neuf. Quatre-vingt-douze ! |
| 05-question | « 45 + 7 ». Une pose de travers (le 7 sous le 4) en gris. Choix A 115, B 52, C 412. | Question ! Quarante-cinq plus sept. Attention à bien poser ! A : cent quinze. B : cinquante-deux. C : quatre cent douze. Mets pause, et choisis ! |
| 05b-reponse | Le 7 glisse sous le 5 ; « 5 + 7 = 12 », retenue, « 4 + 1 = 5 » ; « 52 ». La pose de travers « = 115 » barrée en rouge. | Réponse B ! Le sept va sous le cinq, avec les unités. Cinq plus sept, douze : j'écris deux, je retiens un. Quatre plus un, cinq. Cinquante-deux ! Cent quinze, c'est le piège : le sept mal placé. |
| 06-appris | « Ce que tu as appris » ; « 1. unités sous unités » ; « 2. je commence par les unités » ; « 3. je n'oublie pas la retenue ». | Je pose les unités sous les unités. Je commence par les unités. Je n'oublie pas la retenue. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les œufs de la ferme »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une ferme, des poules. Ti Margo aide la fermière : un panier « 38 » (le matin), un panier « 24 » (le soir). | Salut ! J'aide la fermière. Ce matin, trente-huit œufs. Ce soir, vingt-quatre œufs. |
| 01-question | « 38 + 24 » posée. Choix A 62, B 512, C 52. | Question ! Combien d'œufs en tout ? A : soixante-deux. B : cinq cent douze. C : cinquante-deux. Mets pause, et choisis ! |
| 01b-reponse | « 8 + 4 = 12 », retenue 1, « 1 + 3 + 2 = 6 » ; « 62 ». | Réponse A ! Huit plus quatre, douze : j'écris deux, je retiens un. Un plus trois plus deux, six. Soixante-deux œufs ! |
| 02-commentaire | « 67 + 26 = ? ». | À toi : soixante-sept plus vingt-six ? Pose-la bien ! Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 02 — `ce1_soustraction_posee` — « Poser une soustraction »

### Paysage — « Les places du cinéma »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de cinéma, des rangées de fauteuils rouges : « 64 places » ; des enfants assis : « 37 ». | Salut ! Je suis au cinéma. La salle a soixante-quatre places. Trente-sept enfants sont déjà assis. Combien de places restent libres ? |
| 01-poser | « 64 − 37 » posée en « d / u » ; à côté, 64 en 6 barres de dix et 4 cubes. | Je pose la soustraction. Soixante-quatre en haut, trente-sept en dessous. Les unités sous les unités. |
| 02-casser | « 4 − 7 ? » en rouge ; une barre de dix se casse en 10 cubes : « 5 d » et « 14 u ». | Quatre moins sept ? Je ne peux pas ! Je casse une dizaine : elle devient dix unités. Il me reste cinq dizaines et quatorze unités. |
| 03-calcul | « 14 − 7 = 7 », « 5 − 3 = 2 » ; « 64 − 37 = 27 ». | Quatorze moins sept, sept. Cinq moins trois, deux. Soixante-quatre moins trente-sept égale vingt-sept. Vingt-sept places libres ! |
| 04-question | « 52 − 18 » posée, avec 5 barres et 2 cubes. Choix A 46, B 34, C 44. | Question ! Cinquante-deux moins dix-huit ? A : quarante-six. B : trente-quatre. C : quarante-quatre. Mets pause, et choisis ! |
| 04b-reponse | Une barre se casse ; « 12 − 8 = 4 », « 4 − 1 = 3 » ; « 34 ». | Réponse B ! Deux moins huit, je ne peux pas : je casse une dizaine. Douze moins huit, quatre. Quatre moins un, trois. Trente-quatre ! |
| 05-question | « 83 − 45 » posée. Choix A 42, B 48, C 38. | Question ! Quatre-vingt-trois moins quarante-cinq ? A : quarante-deux. B : quarante-huit. C : trente-huit. Mets pause, et choisis ! |
| 05b-reponse | Une barre se casse ; « 13 − 5 = 8 », « 7 − 4 = 3 » ; « 38 ». « 5 − 3 » barré en rouge. | Réponse C ! Trois moins cinq, je ne peux pas : je casse une dizaine. Treize moins cinq, huit. Sept moins quatre, trois. Trente-huit ! Quarante-deux, c'est le piège : faire cinq moins trois. Je pars toujours du chiffre du haut ! |
| 06-appris | « Ce que tu as appris » ; « 1. unités sous unités » ; « 2. trop petit en haut : je casse une dizaine » ; « 3. je pars du chiffre du haut ». | Je pose les unités sous les unités. Si le chiffre du haut est trop petit, je casse une dizaine. Je pars toujours du chiffre du haut. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les perles du bracelet »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boîte de perles « 70 » ; Ti Margo en enfile « 23 » sur un bracelet. | Salut ! Ma boîte a soixante-dix perles. J'en prends vingt-trois pour un bracelet. |
| 01-question | « 70 − 23 » posée, avec 7 barres de dix. Choix A 53, B 57, C 47. | Question ! Combien de perles restent dans la boîte ? A : cinquante-trois. B : cinquante-sept. C : quarante-sept. Mets pause, et choisis ! |
| 01b-reponse | Une barre se casse ; « 10 − 3 = 7 », « 6 − 2 = 4 » ; « 47 ». | Réponse C ! Zéro moins trois, je ne peux pas : je casse une dizaine. Dix moins trois, sept. Six moins deux, quatre. Quarante-sept perles ! |
| 02-commentaire | « 90 − 34 = ? ». | À toi : quatre-vingt-dix moins trente-quatre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 03 — `ce1_add_sous_complement` — « Trouver le nombre qui manque »

### Paysage — « Le puzzle »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo devant un grand puzzle : « 50 pièces » sur la boîte, « 35 » pièces posées. | Salut ! Mon puzzle a cinquante pièces. J'en ai déjà posé trente-cinq. Combien m'en reste-t-il à poser ? |
| 01-barre | Une barre : le tout « 50 » au-dessus ; une partie « 35 » en bleu, l'autre partie « ? » en orange. | Je dessine une barre. Le tout : cinquante. Une partie : trente-cinq. L'autre partie, je la cherche. |
| 02-avancer | Une droite : bond « 35 → 40 : 5 », puis bond « 40 → 50 : 10 ». | Trente-cinq plus combien égale cinquante ? J'avance : de trente-cinq à quarante, cinq. De quarante à cinquante, dix. |
| 03-resultat | « 5 + 10 = 15 » ; « 35 + 15 = 50 » ; puis « 50 − 35 = 15 ». | Cinq plus dix, quinze. Trente-cinq plus quinze égale cinquante. Il me reste quinze pièces ! Je peux aussi faire cinquante moins trente-cinq. |
| 04-question | « 42 + ? = 60 » avec la barre. Choix A 28, B 102, C 18. | Question ! Quarante-deux plus combien égale soixante ? A : vingt-huit. B : cent deux. C : dix-huit. Mets pause, et choisis ! |
| 04b-reponse | Bonds « 42 → 50 : 8 », « 50 → 60 : 10 » ; « 8 + 10 = 18 ». | Réponse C ! De quarante-deux à cinquante, huit. De cinquante à soixante, dix. Huit plus dix, dix-huit ! |
| 05-question | Un car scolaire : « 45 » enfants ; à l'arrêt, des enfants descendent ; il en reste « 30 ». « 45 − ? = 30 ». Choix A 15, B 75, C 25. | Question ! Un car part avec quarante-cinq enfants. À l'arrêt, des enfants descendent. Il en reste trente. Combien sont descendus ? A : quinze. B : soixante-quinze. C : vingt-cinq. Mets pause, et choisis ! |
| 05b-reponse | Bond « 30 → 45 : 15 » ; « 45 − 15 = 30 ». « 75 » barré en rouge. | Réponse A ! Quarante-cinq moins combien égale trente ? De trente à quarante-cinq, quinze. Quinze enfants sont descendus. Soixante-quinze, c'est le piège : ajouter au lieu de chercher ce qui manque. |
| 06-appris | « Ce que tu as appris » ; la barre « 50 = 35 + ? » ; « 1. le tout et les parties » ; « 2. j'avance jusqu'au tout » ; « 3. je vérifie : 35 + 15 = 50 ». | Je cherche ce qui manque entre la partie et le tout. J'avance jusqu'au tout, par bonds. Je vérifie avec une addition. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les croissants de la boulangère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boulangerie ; la boulangère et une plaque : « 40 » à faire, « 26 » déjà dorés. | Salut ! J'aide la boulangère. Elle doit faire quarante croissants. Elle en a déjà fait vingt-six. |
| 01-question | « 26 + ? = 40 » avec la barre. Choix A 66, B 14, C 24. | Question ! Combien doit-elle encore en faire ? A : soixante-six. B : quatorze. C : vingt-quatre. Mets pause, et choisis ! |
| 01b-reponse | Bonds « 26 → 30 : 4 », « 30 → 40 : 10 » ; « 4 + 10 = 14 ». | Réponse B ! De vingt-six à trente, quatre. De trente à quarante, dix. Quatre plus dix, quatorze croissants ! |
| 02-commentaire | « 63 + ? = 100 ». | À toi : soixante-trois plus combien égale cent ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 04 — `ce1_add_sous_estimer` — « Estimer un résultat »

### Paysage — « Les gobelets de la fête »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La fête de l'école ; deux piles de cartons : « 308 » gobelets roses, « 390 » gobelets bleus. « environ 500 ? » « environ 700 ? ». | Salut ! Pour la fête de l'école, on a trois cent huit gobelets roses et trois cent quatre-vingt-dix gobelets bleus. En a-t-on environ cinq cents, ou environ sept cents ? |
| 01-arrondir | Une droite graduée de 0 à 500 : 308 glisse près de « 300 », 390 près de « 400 » ; « 308 ≈ 300 », « 390 ≈ 400 ». | Je n'ai pas besoin du calcul exact. Je cherche un ordre de grandeur. Trois cent huit, c'est presque trois cents. Trois cent quatre-vingt-dix, c'est presque quatre cents. |
| 02-calcul | Trois plaques de cent + quatre plaques de cent ; « 300 + 400 = 700 ». | Trois cents plus quatre cents, sept cents. On a environ sept cents gobelets. |
| 03-verifier | « 308 + 390 = 698 », tout près de « 700 ». | Le calcul exact donne six cent quatre-vingt-dix-huit. C'est bien près de sept cents ! |
| 04-question | « 49 + 32 ≈ ? ». Choix A 80, B 100, C 50. | Question ! Quarante-neuf plus trente-deux, c'est environ… A : quatre-vingts. B : cent. C : cinquante. Mets pause, et choisis ! |
| 04b-reponse | « 49 ≈ 50 », « 32 ≈ 30 » ; « 50 + 30 = 80 ». | Réponse A ! Quarante-neuf, presque cinquante. Trente-deux, presque trente. Cinquante plus trente, quatre-vingts. |
| 05-question | Une ferme : « 298 » poules, « 101 » canards. Choix A 500, B 300, C 400. | Question ! Une ferme a deux cent quatre-vingt-dix-huit poules et cent un canards. Environ combien d'animaux ? A : cinq cents. B : trois cents. C : quatre cents. Mets pause, et choisis ! |
| 05b-reponse | « 298 ≈ 300 », « 101 ≈ 100 » ; « 300 + 100 = 400 ». | Réponse C ! Deux cent quatre-vingt-dix-huit, presque trois cents. Cent un, presque cent. Trois cents plus cent, quatre cents. |
| 06-appris | « Ce que tu as appris » ; « 1. un nombre rond tout proche » ; « 2. je calcule avec les nombres ronds » ; « 3. ça m'aide à vérifier ». | Je remplace chaque nombre par un nombre rond tout proche. Je calcule avec les nombres ronds. Ça m'aide à vérifier mon résultat. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les glaces du marchand »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un camion de glaces ; le marchand et Ti Margo. Deux ardoises : « samedi 198 », « dimanche 203 ». | Salut ! J'aide le marchand de glaces. Samedi, cent quatre-vingt-dix-huit glaces vendues. Dimanche, deux cent trois. |
| 01-question | « 198 + 203 ≈ ? ». Choix A 200, B 400, C 300. | Question ! Environ combien de glaces en tout ? A : deux cents. B : quatre cents. C : trois cents. Mets pause, et choisis ! |
| 01b-reponse | « 198 ≈ 200 », « 203 ≈ 200 » ; « 200 + 200 = 400 ». | Réponse B ! Cent quatre-vingt-dix-huit, presque deux cents. Deux cent trois, presque deux cents. Deux cents plus deux cents, environ quatre cents glaces ! |
| 02-commentaire | « 59 + 29 ≈ ? ». | À toi : cinquante-neuf plus vingt-neuf, c'est environ combien ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 05 — `ce1_add_sous_defi` — « Le défi : plusieurs étapes »

### Paysage — « Les passagers du bus »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un bus vu de côté, des passagers aux fenêtres : « 34 ». À l'arrêt : « 12 descendent », « 8 montent ». | Salut ! Je prends le bus. Il y a trente-quatre passagers. Au premier arrêt, douze descendent et huit montent. Combien de passagers maintenant ? |
| 01-etape1 | « Étape 1 » ; 12 passagers sortent ; « 34 − 12 = 22 ». | Étape un : douze descendent. Trente-quatre moins douze, vingt-deux. |
| 02-etape2 | « Étape 2 » ; 8 passagers montent ; « 22 + 8 = 30 ». | Étape deux : huit montent. Vingt-deux plus huit, trente. |
| 03-resultat | « 30 passagers » ; « 1 » puis « 2 » en pastilles. | Il y a trente passagers. Je fais une étape à la fois, dans l'ordre de l'histoire. |
| 04-question | Un jardin : « 50 » tulipes ; Ti Margo en cueille « 15 », puis en plante « 20 ». Choix A 85, B 45, C 55. | Question ! Dans mon jardin, cinquante tulipes. J'en cueille quinze, puis j'en plante vingt. Combien de tulipes ? A : quatre-vingt-cinq. B : quarante-cinq. C : cinquante-cinq. Mets pause, et choisis ! |
| 04b-reponse | « 50 − 15 = 35 », « 35 + 20 = 55 ». | Réponse C ! Cinquante moins quinze, trente-cinq. Trente-cinq plus vingt, cinquante-cinq tulipes ! |
| 05-question | Deux bocaux : Ana « 45 » billes ; Noé « 18 de moins ». « À eux deux ? ». Choix A 63, B 72, C 27. | Question ! Ana a quarante-cinq billes. Noé en a dix-huit de moins. Combien de billes ont-ils à eux deux ? A : soixante-trois. B : soixante-douze. C : vingt-sept. Mets pause, et choisis ! |
| 05b-reponse | « Noé : 45 − 18 = 27 » ; « 45 + 27 = 72 ». | Réponse B ! Noé : quarante-cinq moins dix-huit, vingt-sept. À eux deux : quarante-cinq plus vingt-sept, soixante-douze billes ! |
| 06-appris | « Ce que tu as appris » ; « 1. je lis toute l'histoire » ; « 2. une étape à la fois » ; « 3. ma réponse a-t-elle du sens ? ». | Je lis toute l'histoire. Je fais une étape à la fois. Je vérifie que ma réponse a du sens. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les pommes de l'arbre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pommier : « 40 » pommes. Le vent en fait tomber « 9 » ; Ti Margo en cueille « 11 ». | Salut ! Mon pommier a quarante pommes. Le vent en fait tomber neuf, et j'en cueille onze. |
| 01-question | « 40 − 9 − 11 ». Choix A 20, B 60, C 31. | Question ! Combien de pommes restent sur l'arbre ? A : vingt. B : soixante. C : trente et un. Mets pause, et choisis ! |
| 01b-reponse | « 40 − 9 = 31 », « 31 − 11 = 20 ». | Réponse A ! Quarante moins neuf, trente et un. Trente et un moins onze, vingt pommes ! |
| 02-commentaire | Un train : « 60 », « 20 descendent », « 15 montent », « ? ». | À toi : un train a soixante voyageurs. Vingt descendent, quinze montent. Combien de voyageurs ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

# Calcul mental

## CE1 06 — `ce1_calcul_tables_addition` — « Les tables d'addition dans les deux sens »

### Paysage — « Les cartes du jeu »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo joue aux cartes : une carte « 8 », une carte « 7 ». | Salut ! Je joue aux cartes. J'ai un huit et un sept. Combien de points ? |
| 01-dix | Un cadre de dix : 8 jetons, 2 jetons du 7 le complètent, 5 restent dehors ; « 8 + 2 = 10 », « 10 + 5 = 15 ». | Mon astuce : je fais dix. Huit plus deux, dix. Il reste cinq : dix plus cinq, quinze. |
| 02-deux-sens | « 8 + 7 = 15 », puis « 15 − 7 = 8 » et « 15 − 8 = 7 ». | Je connais huit plus sept, quinze. Alors je connais aussi : quinze moins sept, huit. Et quinze moins huit, sept. |
| 03-trou | « 8 + ? = 15 » → « 7 ». | Et huit plus combien égale quinze ? Sept ! Une table d'addition se lit dans les deux sens. |
| 04-question | Deux cartes « 9 » et « 6 ». Choix A 14, B 15, C 13. | Question ! Neuf plus six ? A : quatorze. B : quinze. C : treize. Mets pause, et choisis ! |
| 04b-reponse | Cadre de dix : « 9 + 1 = 10 », « 10 + 5 = 15 ». | Réponse B ! Neuf plus un, dix. Il reste cinq : dix plus cinq, quinze. |
| 05-question | « 16 − 9 = ? ». Choix A 7, B 25, C 6. | Question ! Seize moins neuf ? A : sept. B : vingt-cinq. C : six. Mets pause, et choisis ! |
| 05b-reponse | « 9 + 7 = 16 » ; donc « 16 − 9 = 7 ». | Réponse A ! Je pense à la table : neuf plus sept, seize. Alors seize moins neuf, sept. |
| 06-appris | « Ce que tu as appris » ; « 1. je passe par dix » ; « 2. 8 + 7 = 15 » ; « 3. 15 − 7 = 8 et 15 − 8 = 7 ». | Je passe par dix. Je connais mes tables d'addition. Et je les lis dans les deux sens. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les paniers de basket »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un panier de basket ; Ti Margo marque : tableau « 7 », puis « + 6 ». | Salut ! Au basket, j'ai marqué sept points, puis encore six. |
| 01-question | « 7 + 6 ». Choix A 12, B 14, C 13. | Question ! Combien de points ? A : douze. B : quatorze. C : treize. Mets pause, et choisis ! |
| 01b-reponse | Cadre de dix : « 7 + 3 = 10 », « 10 + 3 = 13 ». | Réponse C ! Sept plus trois, dix. Il reste trois : dix plus trois, treize points ! |
| 02-commentaire | « 8 + ? = 14 ». | À toi : huit plus combien égale quatorze ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 07 — `ce1_calcul_tables_multiplication` — « Les tables de multiplication »

### Paysage — « Les bouquets du fleuriste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boutique de fleurs ; le fleuriste noue des bouquets de « 5 » roses ; « 4 » bouquets sur le comptoir. | Salut ! J'aide le fleuriste. Il fait des bouquets de cinq roses. Il fait quatre bouquets. Combien de roses ? |
| 01-paquets | Les 4 bouquets s'allument un par un : « 5 », « 10 », « 15 », « 20 » ; « 4 × 5 ». | Quatre bouquets de cinq roses : c'est quatre fois cinq. Cinq, dix, quinze, vingt. |
| 02-table | « 4 × 5 = 20 » ; un bandeau « la table de 5 ». | Quatre fois cinq égale vingt. C'est la table de cinq. |
| 03-deux-sens | Les roses se rangent en 5 rangées de 4 : « 5 × 4 = 20 » ; puis « 20, c'est 4 fois 5 ». | Dans l'autre sens : cinq fois quatre, vingt aussi. Et dans vingt, combien de fois cinq ? Quatre fois. |
| 04-question | Six tricycles de 3 roues. Choix A 9, B 18, C 15. | Question ! Un tricycle a trois roues. Combien de roues pour six tricycles ? A : neuf. B : dix-huit. C : quinze. Mets pause, et choisis ! |
| 04b-reponse | Les tricycles s'allument : « 3, 6, 9, 12, 15, 18 » ; « 6 × 3 = 18 ». | Réponse B ! Six fois trois. Trois, six, neuf, douze, quinze, dix-huit. Dix-huit roues ! |
| 05-question | « 4 × ? = 28 ». Choix A 7, B 6, C 24. | Question ! Quatre fois combien égale vingt-huit ? A : sept. B : six. C : vingt-quatre. Mets pause, et choisis ! |
| 05b-reponse | La table de 4 défile : « 4, 8, 12, 16, 20, 24, 28 » ; « 4 × 7 = 28 ». | Réponse A ! La table de quatre : quatre, huit, douze, seize, vingt, vingt-quatre, vingt-huit. Sept fois. Quatre fois sept, vingt-huit ! |
| 06-appris | « Ce que tu as appris » ; « 1. 4 × 5 = 5 + 5 + 5 + 5 » ; « 2. je récite la table » ; « 3. 4 × 5 = 5 × 4 ». | Quatre fois cinq, c'est cinq plus cinq plus cinq plus cinq. Je récite mes tables. Et quatre fois cinq, c'est pareil que cinq fois quatre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les pattes des chats »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin : « 5 » chats assis en rang ; une patte s'allume : « 4 pattes ». | Salut ! Dans le jardin, cinq chats. Chaque chat a quatre pattes. |
| 01-question | « 5 × 4 ». Choix A 9, B 25, C 20. | Question ! Combien de pattes en tout ? A : neuf. B : vingt-cinq. C : vingt. Mets pause, et choisis ! |
| 01b-reponse | Les chats s'allument : « 4, 8, 12, 16, 20 » ; « 5 × 4 = 20 ». | Réponse C ! Cinq fois quatre : quatre, huit, douze, seize, vingt. Vingt pattes ! |
| 02-commentaire | « 3 × 10 = ? ». | À toi : trois fois dix ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 08 — `ce1_calcul_faits_multiplicatifs` — « Les faits à savoir par cœur »

### Paysage — « Les sachets du pâtissier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pâtisserie ; le pâtissier remplit des sachets de « 25 » biscuits ; « 4 » sachets. | Salut ! J'aide le pâtissier. Il range ses biscuits par sachets de vingt-cinq. Il a quatre sachets. Combien de biscuits ? |
| 01-compter25 | Les sachets s'allument : « 25 », « 50 », « 75 », « 100 ». | Je compte de vingt-cinq en vingt-cinq : vingt-cinq, cinquante, soixante-quinze, cent. Quatre sachets, cent biscuits ! |
| 02-doubles | Trois ardoises : « double de 25 = 50 », « double de 45 = 90 », « double de 300 = 600 ». | Je connais aussi des doubles par cœur. Le double de vingt-cinq, cinquante. Le double de quarante-cinq, quatre-vingt-dix. Le double de trois cents, six cents. |
| 03-moities | Deux ardoises : « moitié de 50 = 25 », « moitié de 600 = 300 ». | Et les moitiés : la moitié de cinquante, vingt-cinq. La moitié de six cents, trois cents. |
| 04-question | « double de 35 = ? » avec 3 barres et 5 cubes, deux fois. Choix A 60, B 70, C 37. | Question ! Le double de trente-cinq ? A : soixante. B : soixante-dix. C : trente-sept. Mets pause, et choisis ! |
| 04b-reponse | « double de 30 = 60 », « double de 5 = 10 » ; « 60 + 10 = 70 ». | Réponse B ! Le double de trente, soixante. Le double de cinq, dix. Soixante plus dix, soixante-dix ! |
| 05-question | « 3 » sachets de « 25 » biscuits. Choix A 50, B 28, C 75. | Question ! Trois sachets de vingt-cinq biscuits. Combien de biscuits ? A : cinquante. B : vingt-huit. C : soixante-quinze. Mets pause, et choisis ! |
| 05b-reponse | Les sachets s'allument : « 25, 50, 75 ». | Réponse C ! Vingt-cinq, cinquante, soixante-quinze. Soixante-quinze biscuits ! |
| 06-appris | « Ce que tu as appris » ; « 1. 25, 50, 75, 100 » ; « 2. double de 25 = 50 » ; « 3. double de 300 = 600 ». | Je compte de vingt-cinq en vingt-cinq. Je connais des doubles par cœur. Et les moitiés qui vont avec. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les arbres du forestier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chemin de forêt ; de chaque côté, une rangée d'arbres : « 200 » à gauche, « 200 » à droite. | Salut ! Le forestier a planté deux cents arbres de chaque côté du chemin. |
| 01-question | « double de 200 = ? » (2 plaques de cent, deux fois). Choix A 400, B 202, C 40. | Question ! Combien d'arbres en tout ? A : quatre cents. B : deux cent deux. C : quarante. Mets pause, et choisis ! |
| 01b-reponse | Les plaques se réunissent : « 200 + 200 = 400 ». | Réponse A ! Le double de deux cents. Deux centaines plus deux centaines, quatre centaines. Quatre cents arbres ! |
| 02-commentaire | « moitié de 80 = ? ». | À toi : la moitié de quatre-vingts ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 09 — `ce1_calcul_doubles_moities` — « Doubles et moitiés »

### Paysage — « Le miroir magique »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo devant un grand miroir ; « 7 » bonbons devant, « 7 » dans le reflet. | Salut ! Devant mon miroir, je pose sept bonbons. Dans le miroir, j'en vois sept aussi ! Combien en tout ? |
| 01-double | « 7 + 7 = 14 » ; « le double de 7 = 14 ». | Sept plus sept, quatorze. Le double de sept, c'est quatorze. |
| 02-moitie | Les 14 bonbons se partagent dans deux assiettes : « 7 » et « 7 ». | Je partage quatorze bonbons avec mon frère, en deux parts égales. Chacun en a sept. La moitié de quatorze, c'est sept. |
| 03-lien | Une flèche « double » de 7 vers 14, une flèche « moitié » de 14 vers 7. | Le double et la moitié vont ensemble. Le double de sept, quatorze. La moitié de quatorze, sept. |
| 04-question | « 12 » bonbons devant le miroir. Choix A 22, B 14, C 24. | Question ! Le double de douze ? A : vingt-deux. B : quatorze. C : vingt-quatre. Mets pause, et choisis ! |
| 04b-reponse | « 10 + 10 = 20 », « 2 + 2 = 4 » ; « 24 ». | Réponse C ! Douze plus douze. Dix plus dix, vingt. Deux plus deux, quatre. Vingt-quatre ! |
| 05-question | Deux amis, un tas de « 30 » cartes. Choix A 15, B 60, C 14. | Question ! Deux amis se partagent trente cartes, en deux parts égales. Combien de cartes chacun ? A : quinze. B : soixante. C : quatorze. Mets pause, et choisis ! |
| 05b-reponse | Deux tas de « 15 » ; « 15 + 15 = 30 ». | Réponse A ! La moitié de trente, quinze. Quinze plus quinze, trente : c'est juste ! |
| 06-appris | « Ce que tu as appris » ; « 1. le double : 7 + 7 = 14 » ; « 2. la moitié : 14 en deux parts égales » ; « 3. double et moitié vont ensemble ». | Le double, c'est un nombre plus lui-même. La moitié, c'est partager en deux parts égales. Le double et la moitié vont ensemble. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les chaussettes du tiroir »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tiroir ouvert : « 9 » paires de chaussettes rayées, bien rangées par deux. | Salut ! Dans mon tiroir, neuf paires de chaussettes. |
| 01-question | « 9 paires » ; une paire s'allume : « 2 ». Choix A 11, B 18, C 9. | Question ! Combien de chaussettes en tout ? A : onze. B : dix-huit. C : neuf. Mets pause, et choisis ! |
| 01b-reponse | « double de 9 = 18 ». | Réponse B ! Une paire, c'est deux chaussettes. Le double de neuf, dix-huit chaussettes ! |
| 02-commentaire | « moitié de 26 = ? ». | À toi : la moitié de vingt-six ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 10 — `ce1_calcul_complements_100` — « Compléter à la dizaine, à la centaine »

### Paysage — « Les chaises du spectacle »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de spectacle : rangées de chaises ; « il faut 100 chaises », « 64 » déjà installées. | Salut ! J'aide à préparer la salle de spectacle. Il faut cent chaises. Nous en avons déjà installé soixante-quatre. Combien en manque-t-il ? |
| 01-dizaine | Une droite : bond « 64 → 70 : 6 ». | D'abord, je vais à la dizaine : de soixante-quatre à soixante-dix, six. |
| 02-centaine | Bond « 70 → 100 : 30 ». | Puis à la centaine : de soixante-dix à cent, trente. |
| 03-total | « 6 + 30 = 36 » ; « 64 + 36 = 100 ». | Six plus trente, trente-six. Il manque trente-six chaises. Soixante-quatre plus trente-six égale cent ! |
| 04-question | « 47 → 50 : ? ». Choix A 7, B 3, C 13. | Question ! De quarante-sept à cinquante, il manque… A : sept. B : trois. C : treize. Mets pause, et choisis ! |
| 04b-reponse | « 7 + 3 = 10 » ; « 47 + 3 = 50 ». | Réponse B ! Sept plus trois, dix. Alors quarante-sept plus trois, cinquante. |
| 05-question | « 340 → 400 : ? » avec 3 plaques de cent et 4 barres de dix. Choix A 60, B 160, C 6. | Question ! De trois cent quarante à quatre cents, il manque… A : soixante. B : cent soixante. C : six. Mets pause, et choisis ! |
| 05b-reponse | 6 barres de dix rejoignent les 4 : une plaque de cent ; « 340 + 60 = 400 ». | Réponse A ! Quatre dizaines plus six dizaines, dix dizaines : une centaine. Trois cent quarante plus soixante, quatre cents. |
| 06-appris | « Ce que tu as appris » ; « 1. je vais à la dizaine » ; « 2. puis à la centaine » ; « 3. j'ajoute les bonds ». | Je vais d'abord à la dizaine. Puis à la centaine. J'ajoute les bonds. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La course de cent mètres »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste d'athlétisme ; Ti Margo court ; panneaux « 82 m » et « 100 m » (l'arrivée). | Salut ! Je cours le cent mètres. J'ai déjà couru quatre-vingt-deux mètres ! |
| 01-question | « 82 → 100 : ? ». Choix A 28, B 8, C 18. | Question ! Combien de mètres encore ? A : vingt-huit. B : huit. C : dix-huit. Mets pause, et choisis ! |
| 01b-reponse | Bonds « 82 → 90 : 8 », « 90 → 100 : 10 » ; « 8 + 10 = 18 ». | Réponse C ! De quatre-vingt-deux à quatre-vingt-dix, huit. De quatre-vingt-dix à cent, dix. Huit plus dix, dix-huit mètres ! |
| 02-commentaire | « 55 → 100 : ? ». | À toi : de cinquante-cinq à cent, il manque combien ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 11 — `ce1_calcul_dizaines_centaines` — « Ajouter des dizaines, des centaines »

### Paysage — « Les points du jeu »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un écran de jeu (Ti Margo saute sur des plateformes) ; compteur « 243 points » ; une étoile « + 30 ». | Salut ! Dans mon jeu, j'ai deux cent quarante-trois points. J'attrape une étoile : trente points de plus ! |
| 01-dizaines | 243 en matériel : 2 plaques, 4 barres, 3 cubes ; 3 barres arrivent ; le chiffre des dizaines s'allume : « 4 d + 3 d = 7 d ». | J'ajoute trente : trois dizaines. Seul le chiffre des dizaines change ! Quatre dizaines plus trois dizaines, sept dizaines. |
| 02-resultat | « 243 + 30 = 273 » ; le 2 et le 3 restent gris. | Deux cent quarante-trois plus trente, deux cent soixante-treize. Les centaines et les unités ne bougent pas. |
| 03-centaines | Un piège du jeu : « − 100 » ; une plaque s'en va ; « 273 − 100 = 173 ». | Oups, je perds cent points. Seul le chiffre des centaines change : deux cent soixante-treize moins cent, cent soixante-treize. |
| 04-question | « 528 + 200 » en matériel. Choix A 548, B 728, C 530. | Question ! Cinq cent vingt-huit plus deux cents ? A : cinq cent quarante-huit. B : sept cent vingt-huit. C : cinq cent trente. Mets pause, et choisis ! |
| 04b-reponse | 2 plaques arrivent ; « 5 c + 2 c = 7 c » ; « 728 ». | Réponse B ! J'ajoute deux centaines. Cinq centaines plus deux centaines, sept centaines. Sept cent vingt-huit ! |
| 05-question | « 670 − 40 ». Choix A 630, B 270, C 666. | Question ! Six cent soixante-dix moins quarante ? A : six cent trente. B : deux cent soixante-dix. C : six cent soixante-six. Mets pause, et choisis ! |
| 05b-reponse | 4 barres s'en vont ; « 7 d − 4 d = 3 d » ; « 630 ». | Réponse A ! Je retire quatre dizaines. Sept dizaines moins quatre dizaines, trois dizaines. Six cent trente ! |
| 06-appris | « Ce que tu as appris » ; « 1. + 30 : le chiffre des dizaines change » ; « 2. + 200 : le chiffre des centaines change » ; « 3. les autres chiffres ne bougent pas ». | Pour ajouter des dizaines, seul le chiffre des dizaines change. Pour des centaines, le chiffre des centaines. Les autres chiffres ne bougent pas. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « L'album d'images »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un album ouvert : « 312 images » ; un paquet cadeau : « + 100 ». | Salut ! Mon album a trois cent douze images. Pour mon anniversaire, on m'en offre cent ! |
| 01-question | « 312 + 100 ». Choix A 412, B 313, C 322. | Question ! Combien d'images ? A : quatre cent douze. B : trois cent treize. C : trois cent vingt-deux. Mets pause, et choisis ! |
| 01b-reponse | Une plaque arrive ; « 3 c + 1 c = 4 c » ; « 412 ». | Réponse A ! J'ajoute une centaine. Trois centaines plus une, quatre centaines. Quatre cent douze images ! |
| 02-commentaire | « 750 − 300 = ? ». | À toi : sept cent cinquante moins trois cents ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 12 — `ce1_calcul_multiplier_10` — « Multiplier par 10 »

### Paysage — « Les cartons de bouteilles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une épicerie ; Ti Margo empile des cartons de « 10 » bouteilles de jus ; « 6 » cartons. | Salut ! J'aide à l'épicerie. Chaque carton contient dix bouteilles. J'ai six cartons. Combien de bouteilles ? |
| 01-six-dizaines | Les 6 cartons deviennent 6 barres de dix : « 6 × 10 = 60 ». | Six fois dix : six paquets de dix. Six dizaines ! Soixante bouteilles. |
| 02-tableau | Un tableau « c / d / u » : « 23 » ; flèches : chaque chiffre monte d'une colonne. | Et vingt-trois fois dix ? Chaque unité devient une dizaine. Chaque dizaine devient une centaine. |
| 03-resultat | Le 2 passe aux centaines, le 3 aux dizaines, un 0 aux unités : « 23 × 10 = 230 ». | Deux dizaines deviennent deux centaines. Trois unités deviennent trois dizaines. Vingt-trois fois dix, deux cent trente. |
| 04-question | « 8 × 10 ». Choix A 80, B 800, C 18. | Question ! Huit fois dix ? A : quatre-vingts. B : huit cents. C : dix-huit. Mets pause, et choisis ! |
| 04b-reponse | 8 cubes deviennent 8 barres ; « 8 × 10 = 80 ». | Réponse A ! Huit unités deviennent huit dizaines. Huit fois dix, quatre-vingts ! |
| 05-question | « 45 × 10 » dans le tableau. Choix A 405, B 55, C 450. | Question ! Quarante-cinq fois dix ? A : quatre cent cinq. B : cinquante-cinq. C : quatre cent cinquante. Mets pause, et choisis ! |
| 05b-reponse | Le 4 monte aux centaines, le 5 aux dizaines ; « 45 × 10 = 450 ». | Réponse C ! Quatre dizaines deviennent quatre centaines. Cinq unités deviennent cinq dizaines. Quatre cent cinquante ! |
| 06-appris | « Ce que tu as appris » ; « 1. × 10 : chaque unité devient une dizaine » ; « 2. chaque dizaine devient une centaine » ; « 3. 23 × 10 = 230 ». | Fois dix : chaque unité devient une dizaine. Chaque dizaine devient une centaine. Vingt-trois fois dix, deux cent trente. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les doigts du cours de danse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un cours de danse : « 12 » enfants en ligne lèvent les mains ; une main s'allume : « 10 doigts ». | Salut ! Au cours de danse, nous sommes douze. Chacun lève ses dix doigts ! |
| 01-question | « 12 × 10 ». Choix A 22, B 120, C 102. | Question ! Combien de doigts ? A : vingt-deux. B : cent vingt. C : cent deux. Mets pause, et choisis ! |
| 01b-reponse | Tableau « c / d / u » : « 12 × 10 = 120 ». | Réponse B ! Douze fois dix. La dizaine devient une centaine, les deux unités deviennent deux dizaines. Cent vingt doigts ! |
| 02-commentaire | « 37 × 10 = ? ». | À toi : trente-sept fois dix ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 13 — `ce1_calcul_ajouter_9_19_29_39` — « Ajouter 9, 19 ou 29 »

### Paysage — « Les visiteurs du musée »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un musée (un squelette de dinosaure) ; la guide tient un compteur « 46 » ; un groupe de « 19 » visiteurs arrive. | Salut ! Au musée, la guide compte les visiteurs. Quarante-six ce matin. Puis un groupe de dix-neuf arrive. Combien de visiteurs ? |
| 01-astuce | « + 19 = + 20 − 1 ». | Ajouter dix-neuf, c'est presque ajouter vingt. Mon astuce : j'ajoute vingt, puis je retire un. |
| 02-calcul | Barres et cubes : 2 barres arrivent, « 46 + 20 = 66 » ; un cube s'en va, « 66 − 1 = 65 ». | Quarante-six plus vingt, soixante-six. Moins un, soixante-cinq. Soixante-cinq visiteurs ! |
| 03-autres | Deux ardoises : « + 9 = + 10 − 1 », « + 29 = + 30 − 1 ». | Même astuce pour neuf : plus dix, moins un. Et pour vingt-neuf : plus trente, moins un. |
| 04-question | « 53 + 29 ». Choix A 83, B 84, C 82. | Question ! Cinquante-trois plus vingt-neuf ? A : quatre-vingt-trois. B : quatre-vingt-quatre. C : quatre-vingt-deux. Mets pause, et choisis ! |
| 04b-reponse | « 53 + 30 = 83 », « 83 − 1 = 82 ». | Réponse C ! Cinquante-trois plus trente, quatre-vingt-trois. Puis moins un, quatre-vingt-deux. |
| 05-question | « 34 + 19 ». Choix A « + 20, puis − 1 », B « + 20, puis + 1 », C « + 10, puis − 9 ». | Question ! Pour trente-quatre plus dix-neuf, que fais-je ? A : plus vingt, puis moins un. B : plus vingt, puis plus un. C : plus dix, puis moins neuf. Mets pause, et choisis ! |
| 05b-reponse | « 34 + 20 = 54 », « 54 − 1 = 53 ». | Réponse A ! Trente-quatre plus vingt, cinquante-quatre. Moins un, cinquante-trois. |
| 06-appris | « Ce que tu as appris » ; « + 9 = + 10 − 1 » ; « + 19 = + 20 − 1 » ; « + 29 = + 30 − 1 ». | Pour ajouter neuf, dix-neuf ou vingt-neuf, j'ajoute le nombre rond. Puis je retire un. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les pages du livre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo lit sous une lampe ; marque-page « page 62 » ; « + 19 » ce soir. | Salut ! J'ai lu soixante-deux pages. Ce soir, j'en lis encore dix-neuf ! |
| 01-question | « 62 + 19 ». Choix A 82, B 81, C 83. | Question ! Combien de pages en tout ? A : quatre-vingt-deux. B : quatre-vingt-un. C : quatre-vingt-trois. Mets pause, et choisis ! |
| 01b-reponse | « 62 + 20 = 82 », « 82 − 1 = 81 ». | Réponse B ! Soixante-deux plus vingt, quatre-vingt-deux. Moins un, quatre-vingt-un pages ! |
| 02-commentaire | « 47 + 29 = ? ». | À toi : quarante-sept plus vingt-neuf ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 14 — `ce1_calcul_soustraire_9` — « Soustraire 9 »

### Paysage — « Les salades du jardinier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un potager ; le jardinier et « 43 » salades en rangées ; un lapin gourmand en grignote « 9 ». | Salut ! Le jardinier a planté quarante-trois salades. Un lapin gourmand en mange neuf ! Combien en reste-t-il ? |
| 01-astuce | « − 9 = − 10 + 1 ». | Retirer neuf, c'est presque retirer dix. Mon astuce : je retire dix, puis j'ajoute un. |
| 02-calcul | Barres et cubes : une barre s'en va, « 43 − 10 = 33 » ; un cube revient, « 33 + 1 = 34 ». | Quarante-trois moins dix, trente-trois. Plus un, trente-quatre. |
| 03-pourquoi | La barre de dix montre « 9 + 1 » : le cube « en trop » revient. « 43 − 9 = 34 ». | Pourquoi plus un ? J'ai retiré dix : un de trop. Alors je le rends ! Quarante-trois moins neuf, trente-quatre. |
| 04-question | « 61 − 9 ». Choix A 50, B 52, C 51. | Question ! Soixante et un moins neuf ? A : cinquante. B : cinquante-deux. C : cinquante et un. Mets pause, et choisis ! |
| 04b-reponse | « 61 − 10 = 51 », « 51 + 1 = 52 ». | Réponse B ! Soixante et un moins dix, cinquante et un. Plus un, cinquante-deux. |
| 05-question | « 85 − 9 ». Choix A « − 10, puis − 1 », B « + 10, puis − 1 », C « − 10, puis + 1 ». | Question ! Pour quatre-vingt-cinq moins neuf, que fais-je ? A : moins dix, puis moins un. B : plus dix, puis moins un. C : moins dix, puis plus un. Mets pause, et choisis ! |
| 05b-reponse | « 85 − 10 = 75 », « 75 + 1 = 76 ». | Réponse C ! Quatre-vingt-cinq moins dix, soixante-quinze. Plus un, soixante-seize. |
| 06-appris | « Ce que tu as appris » ; « − 9 = − 10 + 1 » ; « 1. je retire dix » ; « 2. je rends un ». | Pour retirer neuf, je retire dix. Puis je rends un. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les poissons de l'aquarium »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand aquarium : « 30 » poissons ; la soigneuse en déplace « 9 » dans un autre bassin. | Salut ! Dans l'aquarium, trente poissons. La soigneuse en met neuf dans un autre bassin. |
| 01-question | « 30 − 9 ». Choix A 21, B 19, C 20. | Question ! Combien de poissons restent ? A : vingt et un. B : dix-neuf. C : vingt. Mets pause, et choisis ! |
| 01b-reponse | « 30 − 10 = 20 », « 20 + 1 = 21 ». | Réponse A ! Trente moins dix, vingt. Plus un, vingt et un poissons ! |
| 02-commentaire | « 74 − 9 = ? ». | À toi : soixante-quatorze moins neuf ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 15 — `ce1_calcul_soustraire_inferieur_9` — « Soustraire un petit nombre : passer par la dizaine »

### Paysage — « Les oranges du marchand »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un étal de fruits ; le marchand et une caisse « 52 » oranges ; il en vend « 6 ». | Salut ! J'aide le marchand de fruits. Il a cinquante-deux oranges. Il en vend six. Combien en reste-t-il ? |
| 01-dizaine | Une droite : bond arrière « 52 → 50 : − 2 ». | Je descends d'abord à la dizaine. Cinquante-deux moins deux, cinquante. |
| 02-reste | « 6 = 2 + 4 » ; bond arrière « 50 → 46 : − 4 ». | J'ai retiré deux. Six, c'est deux plus quatre : il reste quatre à retirer. Cinquante moins quatre, quarante-six. |
| 03-resultat | « 52 − 6 = 46 » ; puis « 523 − 3 = 520 », « 520 − 4 = 516 ». | Cinquante-deux moins six égale quarante-six oranges ! Même chose avec un grand nombre : cinq cent vingt-trois moins sept. Je descends à cinq cent vingt, puis je retire quatre : cinq cent seize. |
| 04-question | « 34 − 7 ». Choix A 27, B 33, C 26. | Question ! Trente-quatre moins sept ? A : vingt-sept. B : trente-trois. C : vingt-six. Mets pause, et choisis ! |
| 04b-reponse | Bonds « 34 → 30 : − 4 », « 30 → 27 : − 3 ». | Réponse A ! Trente-quatre moins quatre, trente. Il reste trois à retirer : trente moins trois, vingt-sept. |
| 05-question | « 461 − 5 ». Choix A 455, B 464, C 456. | Question ! Quatre cent soixante et un moins cinq ? A : quatre cent cinquante-cinq. B : quatre cent soixante-quatre. C : quatre cent cinquante-six. Mets pause, et choisis ! |
| 05b-reponse | Bonds « 461 → 460 : − 1 », « 460 → 456 : − 4 ». | Réponse C ! Quatre cent soixante et un moins un, quatre cent soixante. Il reste quatre à retirer : quatre cent cinquante-six. |
| 06-appris | « Ce que tu as appris » ; « 1. je descends à la dizaine » ; « 2. je retire ce qui reste » ; « 3. 52 − 6 = 52 − 2 − 4 ». | Je descends d'abord à la dizaine. Puis je retire ce qui reste. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les crêpes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cuisine ; une pile de crêpes « 23 » ; la famille en mange « 5 ». | Salut ! J'ai fait vingt-trois crêpes. Ma famille en mange cinq ! |
| 01-question | « 23 − 5 ». Choix A 22, B 18, C 28. | Question ! Combien de crêpes restent ? A : vingt-deux. B : dix-huit. C : vingt-huit. Mets pause, et choisis ! |
| 01b-reponse | Bonds « 23 → 20 : − 3 », « 20 → 18 : − 2 ». | Réponse B ! Vingt-trois moins trois, vingt. Il reste deux à retirer : dix-huit crêpes ! |
| 02-commentaire | « 81 − 6 = ? ». | À toi : quatre-vingt-un moins six ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 16 — `ce1_calcul_moitie_nombre_pair` — « La moitié d'un nombre pair »

### Paysage — « Les fraises partagées »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un champ de fraises ; Ti Margo et sa cousine, un panier « 68 » fraises, deux bols vides. | Salut ! Avec ma cousine, nous avons cueilli soixante-huit fraises. Nous les partageons en deux parts égales. |
| 01-decomposer | 68 en 6 barres et 8 cubes ; « 68 = 60 + 8 ». | Soixante-huit, c'est soixante plus huit. Je coupe chaque morceau en deux. |
| 02-moities | 3 barres dans chaque bol, puis 4 cubes dans chaque bol ; « moitié de 60 = 30 », « moitié de 8 = 4 ». | La moitié de soixante, trente. La moitié de huit, quatre. |
| 03-resultat | « 30 + 4 = 34 » ; « moitié de 68 = 34 ». | Trente plus quatre, trente-quatre. Chacune a trente-quatre fraises ! |
| 04-question | « moitié de 46 ». Choix A 26, B 23, C 92. | Question ! La moitié de quarante-six ? A : vingt-six. B : vingt-trois. C : quatre-vingt-douze. Mets pause, et choisis ! |
| 04b-reponse | « moitié de 40 = 20 », « moitié de 6 = 3 » ; « 20 + 3 = 23 ». | Réponse B ! La moitié de quarante, vingt. La moitié de six, trois. Vingt plus trois, vingt-trois. |
| 05-question | « moitié de 480 », avec 4 plaques et 8 barres. Choix A 240, B 280, C 204. | Question ! La moitié de quatre cent quatre-vingts ? A : deux cent quarante. B : deux cent quatre-vingts. C : deux cent quatre. Mets pause, et choisis ! |
| 05b-reponse | « moitié de 400 = 200 », « moitié de 80 = 40 » ; « 240 ». | Réponse A ! La moitié de quatre cents, deux cents. La moitié de quatre-vingts, quarante. Deux cent quarante ! |
| 06-appris | « Ce que tu as appris » ; « 1. je coupe le nombre : 68 = 60 + 8 » ; « 2. la moitié de chaque morceau » ; « 3. j'ajoute : 30 + 4 = 34 ». | Je coupe le nombre en morceaux. Je prends la moitié de chaque morceau. Puis j'ajoute. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les graines à planter »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin d'école ; un sachet « 84 graines » ; Ti Margo et un ami, chacun son pot. | Salut ! Mon ami et moi, nous plantons quatre-vingt-quatre graines. Chacun la moitié ! |
| 01-question | « moitié de 84 ». Choix A 42, B 44, C 82. | Question ! Combien de graines chacun ? A : quarante-deux. B : quarante-quatre. C : quatre-vingt-deux. Mets pause, et choisis ! |
| 01b-reponse | « moitié de 80 = 40 », « moitié de 4 = 2 » ; « 42 ». | Réponse A ! La moitié de quatre-vingts, quarante. La moitié de quatre, deux. Quarante-deux graines ! |
| 02-commentaire | « moitié de 70 = ? ». | À toi : la moitié de soixante-dix ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 17 — `ce1_calcul_distributivite` — « Multiplier en coupant le nombre »

### Paysage — « La tablette du chocolatier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de chocolat ; le chocolatier démoule une tablette : « 4 » lignes de « 12 » carrés. | Salut ! J'aide le chocolatier. Sa tablette a quatre lignes de douze carrés. Combien de carrés ? |
| 01-couper | La tablette se coupe : un morceau de 10 colonnes, un de 2 colonnes ; « 12 = 10 + 2 ». | Douze, c'est dix plus deux. Je coupe la tablette : un morceau de dix colonnes, un morceau de deux colonnes. |
| 02-morceaux | « 4 × 10 = 40 » sur le grand morceau, « 4 × 2 = 8 » sur le petit. | Quatre fois dix, quarante. Quatre fois deux, huit. |
| 03-resultat | « 40 + 8 = 48 » ; « 4 × 12 = 48 ». | Quarante plus huit, quarante-huit. Quatre fois douze égale quarante-huit carrés ! |
| 04-question | « 3 × 14 » (3 lignes de 14 carrés). Choix A 42, B 12, C 34. | Question ! Trois fois quatorze ? A : quarante-deux. B : douze. C : trente-quatre. Mets pause, et choisis ! |
| 04b-reponse | Coupe « 14 = 10 + 4 » ; « 3 × 10 = 30 », « 3 × 4 = 12 » ; « 30 + 12 = 42 ». | Réponse A ! Trois fois dix, trente. Trois fois quatre, douze. Trente plus douze, quarante-deux ! |
| 05-question | « 5 × 15 ». Choix A « 5 × 10 + 5 », B « 5 × 10 + 5 × 5 », C « 15 + 5 ». | Question ! Pour calculer cinq fois quinze, je fais… A : cinq fois dix, plus cinq. B : cinq fois dix, plus cinq fois cinq. C : quinze plus cinq. Mets pause, et choisis ! |
| 05b-reponse | Coupe « 15 = 10 + 5 » ; « 5 × 10 = 50 », « 5 × 5 = 25 » ; « 50 + 25 = 75 ». | Réponse B ! Cinq fois dix, cinquante. Cinq fois cinq, vingt-cinq. Cinquante plus vingt-cinq, soixante-quinze ! |
| 06-appris | « Ce que tu as appris » ; « 1. je coupe : 12 = 10 + 2 » ; « 2. je multiplie chaque morceau » ; « 3. j'ajoute : 40 + 8 = 48 ». | Je coupe le grand nombre en dix plus un petit. Je multiplie chaque morceau. Puis j'ajoute. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « Les équipes de foot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de foot ; « 3 » équipes de « 11 » joueurs (trois couleurs de maillots) entrent en file. | Salut ! Au tournoi de foot, trois équipes de onze joueurs entrent sur le terrain ! |
| 01-question | « 3 × 11 ». Choix A 31, B 14, C 33. | Question ! Combien de joueurs ? A : trente et un. B : quatorze. C : trente-trois. Mets pause, et choisis ! |
| 01b-reponse | « 11 = 10 + 1 » ; « 3 × 10 = 30 », « 3 × 1 = 3 » ; « 33 ». | Réponse C ! Trois fois dix, trente. Trois fois un, trois. Trente plus trois, trente-trois joueurs ! |
| 02-commentaire | « 4 × 13 = ? ». | À toi : quatre fois treize ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## CE1 18 — `ce1_calcul_defi` — « Le défi du calcul mental »

### Paysage — « Le tir à l'arc »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pas de tir à l'arc ; une cible ; trois flèches : « 29 », « 40 », « double de 15 ». | Salut ! Au tir à l'arc, j'ai trois flèches. Je marque vingt-neuf, puis quarante, puis le double de quinze. Combien de points ? |
| 01-astuce1 | « 40 + 29 = 40 + 30 − 1 = 69 ». | Je commence par quarante plus vingt-neuf : plus trente, moins un. Soixante-neuf. |
| 02-astuce2 | « double de 15 = 30 ». | Le double de quinze, trente. |
| 03-resultat | « 69 + 30 = 99 » ; « 99 points ». | Soixante-neuf plus trente, quatre-vingt-dix-neuf. Quatre-vingt-dix-neuf points ! J'ai choisi une astuce à chaque étape. |
| 04-question | « 100 − 45 ». Choix A 65, B 55, C 145. | Question ! Cent moins quarante-cinq ? A : soixante-cinq. B : cinquante-cinq. C : cent quarante-cinq. Mets pause, et choisis ! |
| 04b-reponse | Bonds « 45 → 50 : 5 », « 50 → 100 : 50 » ; « 5 + 50 = 55 ». | Réponse B ! De quarante-cinq à cinquante, cinq. De cinquante à cent, cinquante. Cinq plus cinquante, cinquante-cinq. |
| 05-question | « 6 × 10 − 9 ». Choix A 52, B 49, C 51. | Question ! Six fois dix, moins neuf ? A : cinquante-deux. B : quarante-neuf. C : cinquante et un. Mets pause, et choisis ! |
| 05b-reponse | « 6 × 10 = 60 » ; « 60 − 10 = 50 », « 50 + 1 = 51 ». | Réponse C ! Six fois dix, soixante. Moins dix, cinquante. Plus un, cinquante et un. |
| 06-appris | « Ce que tu as appris » ; « 1. je lis tout le défi » ; « 2. une astuce à chaque étape » ; « 3. je vérifie ». | Je lis tout le défi. À chaque étape, je choisis mon astuce. Je vérifie mon résultat. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short — « La chasse au trésor »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une carte au trésor ; Ti Margo et un coffre : « double de 25 » pièces d'or ; puis « + 19 ». | Salut ! Chasse au trésor ! Dans mon coffre, le double de vingt-cinq pièces d'or. J'en trouve encore dix-neuf ! |
| 01-question | « double de 25 + 19 ». Choix A 70, B 44, C 69. | Question ! Combien de pièces d'or ? A : soixante-dix. B : quarante-quatre. C : soixante-neuf. Mets pause, et choisis ! |
| 01b-reponse | « double de 25 = 50 » ; « 50 + 20 = 70 », « 70 − 1 = 69 ». | Réponse C ! Le double de vingt-cinq, cinquante. Plus vingt, soixante-dix. Moins un, soixante-neuf pièces d'or ! |
| 02-commentaire | « double de 40 − 9 = ? ». | À toi : le double de quarante, moins neuf ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
