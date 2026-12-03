# Ti Margo : fin du CE1, lot 4, durées + ordinaux (13 micros), paysage + short, 03/12/2026

Suite de la fin du CE1 (`REPRISE-ti-margo-ce1-fin.md`). Le lot 4 couvre les 8 micros `ce1_duree_*` (notion `duree`)
et les 5 micros `ce1_ordinal_*` (notion `nombre_entier`). Aucune n'a de vidéo.
Modèles suivis : les lots 1 à 3 (`SCRIPTS-ti-margo-ce1-nombres.md`, `-fractions.md`, `-longueurs-masses.md`), validés ;
les indices et le périmètre du coach (`lib/tutor-v4/questionBank/ce1/maths/duree.bank.ts` et la partie ordinaux de `nombres-entiers.bank.ts`).

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL :
  horlogère, réparateur de vélos, fermière, coiffeur, mécanicienne, bûcheron, apicultrice, confiturière, laveur de vitres,
  palefrenière, berger, poissonnière, carreleur. 7 femmes, 6 hommes. Aucun métier déjà pris aux lots 1 à 3. Aucun lieu nommé.
  Aucune touche réunionnaise dans ce lot.
- Périmètre du CE1 (BO 2024, repris du coach) : l'heure se lit UNIQUEMENT en heures pile, demi-heures et quarts d'heure
  (jamais « 4 h 20 » : les minutes de 5 en 5, c'est le CE2). Unités : h et min ; 1 h = 60 min ; une demi-heure = 30 min ;
  un quart d'heure = 15 min. Durées dans la même journée. Matin / après-midi : « j'ajoute douze ».
- À l'écran, l'heure s'écrit « 3 h 30 », la durée « 30 min », « 1 h 15 min » ; la voix dit « trois heures trente », « trente minutes ».
  Les horloges n'affichent jamais l'heure en chiffres sous le cadran quand on demande de la lire.
- Les ordinaux s'écrivent « 1ᵉʳ », « 2ᵉ », « 21ᵉ » (e en exposant) ; la voix dit « premier », « deuxième », « vingt et unième ».
- Chaque question a un dessin calme et grand : l'horloge à aiguilles (petite aiguille courte et épaisse, grande aiguille longue et fine),
  la frise du temps, le calendrier, la file d'objets ou de personnes avec une flèche qui montre le sens.
- Les pièges suivent les indices du coach : la petite aiguille avance pendant l'heure (à 3 h 45, elle est PRESQUE sur le 4) ;
  1 h = 60 min, pas 100 (« 6 h 75 » n'existe pas) ; l'heure de la fin n'est pas la durée ; passer par l'heure pile ;
  le 5ᵉ a QUATRE personnes devant lui ; la place n'est pas le numéro ; la place dépend du bout d'où l'on compte.
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 39 questions, 13 A, 13 B, 13 C ;
  dans une paysage, jamais deux fois la même lettre ; les choix chiffrés ne sont jamais rangés dans l'ordre.
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.

⚠ `ce1_duree_calendrier` (07) : le coach note qu'au CE1, le calendrier relève de « Questionner le monde » ; la micro existe
et attend une vidéo, on la fait donc.

État : ✅ VALIDÉ par Frédéric (« go » du 03/12/2026). Socle : 26 JSON, 195 WAV, instants, séries `margo-do-ce1[-paysage]`, dessins `films/margo-dessins-ce1-temps.js`.

Séries prévues : `margo-do-ce1` (shorts) et `margo-do-ce1-paysage`. YouTube : une paire par jour, du 25/02/2028 au 08/03/2028
(réservé dans `dates-youtube-reservees.md` le 03/12, juste après le lot 3).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 01 | `ce1_duree_lire_heure_demi` | heure | Les horloges de l'horlogère | Le réveil du matin | B, C · A | 25/02/2028 |
| 02 | `ce1_duree_positionner_aiguilles` | aiguilles | La pendule du réparateur de vélos | L'horloge en carton | C, A · B | 26/02/2028 |
| 03 | `ce1_duree_matin_apres_midi` | matin-soir | Les vaches de la fermière | L'heure du goûter | A, B · C | 27/02/2028 |
| 04 | `ce1_duree_unites_h_min` | heures-minutes | Le salon du coiffeur | Les pâtes de papa | A, C · B | 28/02/2028 |
| 05 | `ce1_duree_calculer_simple` | duree-ecoulee | Le garage de la mécanicienne | La récréation | B, A · B | 29/02/2028 |
| 06 | `ce1_duree_ajouter` | ajouter-durees | La forêt du bûcheron | Le toboggan et la balançoire | B, A · C | 01/03/2028 |
| 07 | `ce1_duree_calendrier` | calendrier | Les ruches de l'apicultrice | Mon anniversaire | B, C · A | 02/03/2028 |
| 08 | `ce1_duree_defi` | duree-defi | Les confitures de la confiturière | Le car de la sortie | C, A · B | 03/03/2028 |
| 09 | `ce1_ordinal_jusqu_cent` | ordinaux | Les étages du laveur de vitres | Le cross de l'école | A, C · C | 04/03/2028 |
| 10 | `ce1_ordinal_utiliser` | rang | Les boxes de la palefrenière | Les livres de l'étagère | B, C · A | 05/03/2028 |
| 11 | `ce1_ordinal_rang_file` | file | Les moutons du berger | Le train numéroté | B, A · C | 06/03/2028 |
| 12 | `ce1_ordinal_rang_precedents` | devant | La file de la poissonnière | La queue du toboggan | C, A · B | 07/03/2028 |
| 13 | `ce1_ordinal_suite_symboles` | motif | Le carrelage du carreleur | Le collier de perles | A, C · B | 08/03/2028 |

---

# CE1 : les durées et les nombres ordinaux

## 01 — `ce1_duree_lire_heure_demi` — « Lire l'heure »

### Paysage (≈ 1 min 30) — « Les horloges de l'horlogère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite boutique, des pendules aux murs ; Aline, l'horlogère, une loupe sur l'œil, un petit tournevis ; une grande horloge ouverte sur l'établi. | Salut ! Je suis chez Aline, l'horlogère. Elle répare les horloges. Aujourd'hui, elle m'apprend à lire l'heure ! |
| 01-aiguilles | L'horloge en très grand ; la petite aiguille s'éclaire : « les heures » ; puis la grande : « les minutes ». | Une horloge a deux aiguilles. La petite aiguille montre les heures. La grande aiguille montre les minutes. |
| 02-pile | Grande aiguille sur le 12, petite sur le 3 ; « 3 h ». | Quand la grande aiguille est sur le douze, c'est l'heure pile. La petite est sur le trois : il est trois heures. |
| 03-demie-quart | La grande aiguille descend sur le 6, la petite glisse entre le 3 et le 4 : « 3 h 30 = 3 h et demie ». Puis la grande sur le 3 : « 3 h 15 = 3 h et quart ». | Grande aiguille sur le six : trois heures trente, c'est trois heures et demie. Grande aiguille sur le trois : trois heures quinze, c'est trois heures et quart. |
| 04-question | Une horloge : grande aiguille sur le 12, petite sur le 7. Choix A « 12 h », B « 7 h », C « 7 h 30 ». | Question ! Quelle heure indique l'horloge ? A : douze heures. B : sept heures. C : sept heures trente. Mets pause, et choisis ! |
| 04b-reponse | La grande aiguille s'éclaire sur le 12, puis la petite sur le 7 ; « 7 h ». | Réponse B ! La grande aiguille est sur le douze : c'est l'heure pile. La petite est sur le sept : sept heures. |
| 05-question | Une horloge : grande aiguille sur le 9, petite PRESQUE sur le 4. Choix A « 4 h 15 », B « 4 h 45 », C « 3 h 45 ». | Question ! La grande aiguille est sur le neuf. La petite est presque sur le quatre. Quelle heure est-il ? A : quatre heures quinze. B : quatre heures quarante-cinq. C : trois heures quarante-cinq. Mets pause, et choisis ! |
| 05b-reponse | La petite aiguille, juste avant le 4, s'éclaire ; « pas encore 4 h » ; « 3 h 45 ». | Réponse C ! Presque sur le quatre, ça veut dire : pas encore quatre heures. Il est trois heures quarante-cinq. |
| 06-appris | « Ce que tu as appris », en haut, centré ; une petite aiguille « heures », une grande « minutes » ; quatre petits cadrans : grande aiguille sur 12 « pile », sur 3 « 15 », sur 6 « 30 », sur 9 « 45 ». | La petite aiguille donne les heures, la grande les minutes. Grande aiguille sur le douze : l'heure pile. Sur le trois : quinze. Sur le six : trente. Sur le neuf : quarante-cinq. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le réveil du matin »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La chambre de Ti Margo ; il sort la tête de la couette ; le réveil sonne sur la table de nuit. | Salut ! Driiing ! Mon réveil sonne. Quelle heure est-il ? |
| 01-question | Le réveil en grand : grande aiguille sur le 6, petite entre le 7 et le 8. Choix A « 7 h 30 », B « 8 h 30 », C « 6 h ». | Question ! Quelle heure indique mon réveil ? A : sept heures trente. B : huit heures trente. C : six heures. Mets pause, et choisis ! |
| 01b-reponse | La grande aiguille s'éclaire sur le 6, la petite entre le 7 et le 8 ; « 7 h 30 ». | Réponse A ! La grande aiguille est sur le six : trente. La petite a passé le sept : sept heures trente. Vite, l'école ! |
| 02-commentaire | Une horloge : grande aiguille sur le 12, petite sur le 10 ; « ? ». | À toi : la grande aiguille est sur le douze, la petite sur le dix. Quelle heure est-il ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 02 — `ce1_duree_positionner_aiguilles` — « Placer les aiguilles »

### Paysage (≈ 1 min 30) — « La pendule du réparateur de vélos »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de vélos, des roues accrochées au mur ; Karim, le réparateur de vélos, une pompe à la main ; au mur, une pendule sans aiguilles. | Salut ! Karim répare des vélos. Sa pendule est réparée, mais il doit remettre les aiguilles à l'heure ! |
| 01-pile | La pendule vide ; « 9 h » ; la grande aiguille se pose sur le 12, puis la petite sur le 9. | Pour neuf heures, je mets d'abord la grande aiguille sur le douze. Puis la petite aiguille sur le neuf. |
| 02-demie | « 9 h 30 » ; la grande aiguille tourne jusqu'au 6 ; la petite avance doucement jusqu'au milieu, entre le 9 et le 10. | Pour neuf heures trente, la grande aiguille va sur le six. La petite avance aussi : elle est à mi-chemin, entre le neuf et le dix. |
| 03-quarts | « 9 h 15 » : la grande aiguille sur le 3 ; puis « 9 h 45 » : la grande aiguille sur le 9. | Pour neuf heures quinze, la grande aiguille est sur le trois. Pour neuf heures quarante-cinq, elle est sur le neuf. |
| 04-question | « 2 h » ; trois pendules : A grande aiguille sur le 6, petite après le 2 ; B grande aiguille sur le 2, petite sur le 12 ; C grande aiguille sur le 12, petite sur le 2. | Question ! Karim veut deux heures. Quelle pendule est bien réglée ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | La pendule C s'éclaire ; sur la B, les deux aiguilles clignotent. | Réponse C ! La grande aiguille sur le douze, la petite sur le deux. Sur la B, les aiguilles sont échangées ! |
| 05-question | « 7 h 30 » ; la grande aiguille déjà sur le 6 ; la petite manque. Choix A « entre le 7 et le 8 », B « sur le 7 », C « entre le 6 et le 7 ». | Question ! Pour sept heures trente, la grande aiguille est sur le six. Où va la petite ? A : entre le sept et le huit. B : sur le sept. C : entre le six et le sept. Mets pause, et choisis ! |
| 05b-reponse | La petite aiguille part du 7 et avance doucement vers le 8 ; elle s'arrête au milieu. | Réponse A ! Après sept heures, la petite aiguille avance vers le huit. À sept heures trente, elle est au milieu. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « d'abord la grande : 12, 3, 6 ou 9 » ; « puis la petite, qui avance vers l'heure suivante ». | Je place d'abord la grande aiguille : sur le douze, le trois, le six ou le neuf. Puis la petite, qui avance doucement vers l'heure suivante. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'horloge en carton »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La classe ; Ti Margo tient une horloge en carton avec deux aiguilles en papier ; au tableau : « 4 h 30 ». | Salut ! J'ai fabriqué une horloge en carton. La maîtresse dit : montre-moi quatre heures trente ! |
| 01-question | Trois horloges en carton : A grande aiguille sur le 12, petite sur le 4 ; B grande aiguille sur le 6, petite entre le 4 et le 5 ; C grande aiguille sur le 4, petite sur le 6. | Question ! Quelle horloge montre quatre heures trente ? A, B, ou C ? Mets pause, et choisis ! |
| 01b-reponse | L'horloge B s'éclaire ; « 4 h 30 ». | Réponse B ! La grande aiguille sur le six, et la petite entre le quatre et le cinq. La A montre quatre heures pile ! |
| 02-commentaire | « 11 h » ; une horloge sans aiguilles ; « ? ». | À toi : pour onze heures, où mets-tu la grande aiguille ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 03 — `ce1_duree_matin_apres_midi` — « Le matin et l'après-midi »

### Paysage (≈ 1 min 30) — « Les vaches de la fermière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une ferme, un pré, des vaches ; Nadia, la fermière, bottes et seau à lait ; une horloge au mur de l'étable. | Salut ! Nadia, la fermière, trait ses vaches deux fois par jour : le matin, et l'après-midi. |
| 01-matin | Le soleil se lève ; l'horloge : grande aiguille sur le 12, petite sur le 6 ; « 6 h » ; « le matin ». | Le matin, elle trait les vaches à six heures. |
| 02-apres-midi | Le soleil descend ; l'horloge montre encore les mêmes aiguilles ; « 6 h de l'après-midi » ; « 6 + 12 = 18 » ; « 18 h ». | L'après-midi, l'horloge montre encore six heures. Mais la petite aiguille a déjà fait un tour de douze heures : six plus douze, dix-huit. On dit dix-huit heures ! |
| 03-midi | Une frise de la journée : « le matin » jusqu'à « 12 h, midi » ; puis « l'après-midi » : « 13 h, 14 h, 15 h… ». | Le matin s'arrête à midi : douze heures. Après midi, on continue à compter : treize heures, quatorze heures, quinze heures… |
| 04-question | Nadia jette du grain aux poules ; « 15 h ». Choix A « 3 h de l'après-midi », B « 3 h du matin », C « 5 h de l'après-midi ». | Question ! Nadia nourrit les poules à quinze heures. C'est… A : trois heures de l'après-midi. B : trois heures du matin. C : cinq heures de l'après-midi. Mets pause, et choisis ! |
| 04b-reponse | « 3 + 12 = 15 » ; le choix A s'éclaire. | Réponse A ! Quinze, c'est après midi. Trois plus douze, quinze : trois heures de l'après-midi. |
| 05-question | Nadia ramasse les œufs, le soleil se lève. Trois étiquettes : A « 14 h », B « 8 h », C « 20 h ». | Question ! Nadia ramasse les œufs le matin. À quelle heure ? A : quatorze heures. B : huit heures. C : vingt heures. Mets pause, et choisis ! |
| 05b-reponse | « 8 h » s'éclaire, avant « 12 h » sur la frise ; « 14 h » et « 20 h » après. | Réponse B ! Huit, c'est avant douze : c'est le matin. Quatorze et vingt, c'est après midi. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « avant 12 h : le matin » ; « après 12 h : 13 h, 14 h… ». | Avant midi, c'est le matin. Après midi, on continue à compter : treize heures, quatorze heures… |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'heure du goûter »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cuisine ; l'horloge du four affiche « 16 h » ; une assiette de biscuits sur la table. | Salut ! L'horloge du four affiche seize heures. C'est l'heure du goûter ! |
| 01-question | « 16 h » en grand. Choix A « 4 h du matin », B « 6 h du soir », C « 4 h de l'après-midi ». | Question ! Seize heures, c'est… A : quatre heures du matin. B : six heures du soir. C : quatre heures de l'après-midi. Mets pause, et choisis ! |
| 01b-reponse | « 4 + 12 = 16 » ; le choix C s'éclaire. | Réponse C ! Quatre plus douze, seize. Seize heures, c'est quatre heures de l'après-midi. Miam, le goûter ! |
| 02-commentaire | Le cartable devant l'école ; « 9 h » ; « le matin ou l'après-midi ? ». | À toi : l'école commence à neuf heures. C'est le matin, ou l'après-midi ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 04 — `ce1_duree_unites_h_min` — « L'heure et la minute »

### Paysage (≈ 1 min 30) — « Le salon du coiffeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon de coiffure, un grand miroir, un fauteuil ; Sami, le coiffeur, ciseaux et peigne ; une horloge au mur. | Salut ! Sami, le coiffeur, coupe les cheveux. Pour savoir combien de temps ça dure, il compte en heures et en minutes. |
| 01-symboles | Deux étiquettes en grand : « heure : h » ; « minute : min ». | L'heure s'écrit avec la lettre h. La minute s'écrit m, i, n. |
| 02-soixante | La grande aiguille fait un tour complet, les petits traits du cadran s'éclairent un à un ; « 1 tour = 1 h » ; « 1 h = 60 min ». | Quand la grande aiguille fait un tour complet, il passe une heure. Une heure, c'est soixante minutes. |
| 03-piege | « 1 h = 100 min » barré d'une croix rouge ; « 1 h = 60 min » ; puis « une demi-heure = 30 min ». | Attention : pas cent minutes ! Le temps ne compte pas comme les centimètres. Une heure, c'est soixante minutes. Et une demi-heure, c'est trente minutes. |
| 04-question | Une dame dans le fauteuil ; l'horloge : la grande aiguille fait un demi-tour, du 12 au 6. Choix A « 30 min », B « 50 min », C « 30 h ». | Question ! Pendant la coupe, la grande aiguille fait un demi-tour, du douze au six. Combien de temps a duré la coupe ? A : trente minutes. B : cinquante minutes. C : trente heures. Mets pause, et choisis ! |
| 04b-reponse | Le demi-tour s'éclaire sur le cadran ; « une demi-heure = 30 min ». | Réponse A ! Un demi-tour, c'est une demi-heure : trente minutes. Cinquante, c'était le piège des cent minutes ! |
| 05-question | Un garçon au bac à shampoing ; « un quart d'heure ». Choix A « 25 min », B « 4 min », C « 15 min ». | Question ! Le shampoing dure un quart d'heure. Combien de minutes ? A : vingt-cinq minutes. B : quatre minutes. C : quinze minutes. Mets pause, et choisis ! |
| 05b-reponse | Le cadran partagé en quatre parts égales ; une part s'éclaire, du 12 au 3 ; « 15 + 15 + 15 + 15 = 60 » ; « un quart d'heure = 15 min ». | Réponse C ! Je partage l'heure en quatre : quinze, plus quinze, plus quinze, plus quinze, égale soixante. Un quart d'heure, c'est quinze minutes. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1 h = 60 min » ; « une demi-heure = 30 min » ; « un quart d'heure = 15 min ». | Une heure, c'est soixante minutes. Une demi-heure, trente minutes. Un quart d'heure, quinze minutes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les pâtes de papa »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cuisine ; Ti Margo et papa versent des pâtes dans une casserole ; sur le paquet : « cuisson : 10 ». | Salut ! Papa et moi, on fait cuire des pâtes. Sur le paquet, c'est écrit dix… Mais dix quoi ? |
| 01-question | La casserole fumante, le paquet en grand. Choix A « 10 h », B « 10 min », C « 10 cm ». | Question ! Les pâtes cuisent… A : dix heures. B : dix minutes. C : dix centimètres. Mets pause, et choisis ! |
| 01b-reponse | Le paquet complet : « cuisson : 10 min » ; le choix B s'éclaire. | Réponse B ! Dix heures, c'est beaucoup trop long : dix minutes. Et les centimètres, c'est pour les longueurs ! |
| 02-commentaire | « 1 h = ? min ». | À toi : combien de minutes dans une heure ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 05 — `ce1_duree_calculer_simple` — « Combien de temps ça a duré ? »

### Paysage (≈ 1 min 30) — « Le garage de la mécanicienne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un garage, une voiture levée sur le pont ; Sonia, la mécanicienne, combinaison bleue, une clé à la main ; une horloge au mur. | Salut ! Sonia, la mécanicienne, répare une voiture. Elle note l'heure du début et l'heure de la fin. |
| 01-debut-fin | Deux horloges côte à côte : « début : 14 h » ; « fin : 16 h ». | Elle commence à quatorze heures. Elle finit à seize heures. |
| 02-compter | Une frise : « 14 h », « 15 h », « 16 h » ; deux bonds : « 1 h », « 1 h » ; « 2 h ». | Pour trouver la durée, je compte du début à la fin. De quatorze à quinze heures, une heure. De quinze à seize heures, une heure. En tout : deux heures. |
| 03-minutes | Une frise : « 10 h » → « 10 h 15 » ; un petit bond « 15 min ». | Avec les minutes, c'est pareil : de dix heures à dix heures quinze, il passe quinze minutes. |
| 04-question | Sonia change un pneu : « début : 9 h », « fin : 9 h 30 ». Choix A « 1 h », B « 30 min », C « 9 h 30 ». | Question ! Sonia change un pneu de neuf heures à neuf heures trente. Combien de temps ? A : une heure. B : trente minutes. C : neuf heures trente. Mets pause, et choisis ! |
| 04b-reponse | La frise « 9 h » → « 9 h 30 », un bond « 30 min ». | Réponse B ! De neuf heures à neuf heures trente : trente minutes. Neuf heures trente, c'est l'heure de la fin, pas la durée ! |
| 05-question | Deux voitures : la rouge, de « 14 h 30 » à « 16 h » ; la bleue, de « 8 h » à « 9 h ». Choix A « la rouge », B « la bleue », C « pareil ». | Question ! La voiture rouge : de quatorze heures trente à seize heures. La voiture bleue : de huit heures à neuf heures. Quelle réparation a duré le plus longtemps ? A : la rouge. B : la bleue. C : pareil. Mets pause, et choisis ! |
| 05b-reponse | Frise rouge : « 14 h 30 » → « 15 h » : « 30 min », puis « 15 h » → « 16 h » : « 1 h » ; « 1 h 30 min » ; frise bleue : « 1 h » ; la rouge s'éclaire. | Réponse A ! La rouge : de quatorze heures trente à quinze heures, trente minutes ; puis une heure jusqu'à seize heures. Une heure trente minutes, c'est plus qu'une heure. |
| 06-appris | « Ce que tu as appris », en haut, centré ; une frise début → fin ; « je compte du début à la fin » ; « je passe par l'heure pile ». | Pour trouver une durée, je compte de l'heure du début à l'heure de la fin. Et je passe par l'heure pile. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La récréation »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La cour de l'école, la cloche ; l'horloge de l'école : « 10 h ». | Salut ! Ding ! La récréation commence à dix heures ! |
| 01-question | L'horloge de fin : « 10 h 15 ». Choix A « 1 h », B « 15 min », C « 10 min ». | Question ! Elle finit à dix heures quinze. Combien de temps dure-t-elle ? A : une heure. B : quinze minutes. C : dix minutes. Mets pause, et choisis ! |
| 01b-reponse | La frise « 10 h » → « 10 h 15 », un bond « 15 min ». | Réponse B ! De dix heures à dix heures quinze : quinze minutes. Un quart d'heure pour jouer ! |
| 02-commentaire | « 13 h 30 → 14 h » ; « ? ». | À toi : la sieste dure de treize heures trente à quatorze heures. Combien de minutes ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 06 — `ce1_duree_ajouter` — « Ajouter et enlever des durées »

### Paysage (≈ 1 min 30) — « La forêt du bûcheron »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt, des troncs empilés ; Bruno, le bûcheron, casque orange, chemise à carreaux, une scie ; une montre à son poignet. | Salut ! Bruno, le bûcheron, coupe du bois. Il veut savoir combien de temps il a travaillé. |
| 01-minutes | Bruno scie, « 30 min » ; puis il empile les bûches, « 15 min » ; « 30 min + 15 min = 45 min ». | Il scie pendant trente minutes. Puis il empile pendant quinze minutes. Trente plus quinze : quarante-cinq minutes. |
| 02-une-heure | « 30 min + 30 min = 60 min » ; « 60 min = 1 h ». | Trente minutes, plus trente minutes : soixante minutes. Et soixante minutes, c'est une heure ! |
| 03-heure-et-minutes | « 1 h + 15 min = 1 h 15 min ». | Une heure, puis encore quinze minutes : en tout, une heure quinze minutes. |
| 04-question | Bruno affûte sa scie, « un quart d'heure » ; puis il mange, « une demi-heure ». Choix A « 1 h », B « 45 min », C « 15 min ». | Question ! Bruno affûte sa scie un quart d'heure, puis il mange une demi-heure. Combien de minutes en tout ? A : une heure. B : quarante-cinq minutes. C : quinze minutes. Mets pause, et choisis ! |
| 04b-reponse | « un quart d'heure = 15 min » ; « une demi-heure = 30 min » ; « 15 min + 30 min = 45 min ». | Réponse B ! Un quart d'heure, quinze minutes. Une demi-heure, trente minutes. Quinze plus trente : quarante-cinq minutes. |
| 05-question | « travail : 1 h » ; « déjà fait : 45 min ». Choix A « 15 min », B « 1 h 45 min », C « 55 min ». | Question ! Bruno doit travailler une heure. Il a déjà travaillé quarante-cinq minutes. Combien lui reste-t-il ? A : quinze minutes. B : une heure quarante-cinq minutes. C : cinquante-cinq minutes. Mets pause, et choisis ! |
| 05b-reponse | « 1 h = 60 min » ; « 60 − 45 = 15 » ; « 15 min ». | Réponse A ! Une heure, c'est soixante minutes, pas cent. Soixante moins quarante-cinq : quinze minutes. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « j'écris tout en min » ; « 60 min = 1 h ». | J'écris les durées en minutes, puis je calcule. Et soixante minutes, ça fait une heure. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le toboggan et la balançoire »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc ; Ti Margo glisse sur le toboggan, « 30 min » ; puis il se balance, « 30 min ». | Salut ! Au parc, je joue trente minutes au toboggan, puis trente minutes à la balançoire. |
| 01-question | Le toboggan et la balançoire côte à côte. Choix A « 30 min », B « 2 h », C « 1 h ». | Question ! Combien de temps ai-je joué en tout ? A : trente minutes. B : deux heures. C : une heure. Mets pause, et choisis ! |
| 01b-reponse | « 30 min + 30 min = 60 min = 1 h » ; le choix C s'éclaire. | Réponse C ! Trente plus trente : soixante minutes. C'est une heure ! |
| 02-commentaire | « 15 min + 15 min = ? ». | À toi : quinze minutes, plus quinze minutes, ça fait combien ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 07 — `ce1_duree_calendrier` — « Le calendrier »

### Paysage (≈ 1 min 30) — « Les ruches de l'apicultrice »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un champ de fleurs, des ruches en bois ; Léna, l'apicultrice, combinaison blanche et voile ; un calendrier accroché à la cabane. | Salut ! Léna, l'apicultrice, s'occupe des abeilles. Sur son calendrier, elle note quand elle visite les ruches. |
| 01-semaine | Une semaine en sept cases qui s'éclairent une à une : « lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche » ; « 1 semaine = 7 jours ». | Une semaine, c'est sept jours : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche. |
| 02-mois | Une page du calendrier : « mai », la grille des jours ; « 31 jours ». | Un mois, c'est une page du calendrier. Le mois de mai a trente et un jours. |
| 03-annee | Douze pages en éventail, de « janvier » à « décembre » ; « 1 année = 12 mois ». | Une année, c'est douze mois, de janvier à décembre. |
| 04-question | La page de mai ; la case « mardi 9 » entourée. Choix A « mercredi 10 », B « mardi 16 », C « mardi 14 ». | Question ! Léna visite les ruches le mardi neuf mai. Elle revient une semaine plus tard. Quel jour ? A : mercredi dix. B : mardi seize. C : mardi quatorze. Mets pause, et choisis ! |
| 04b-reponse | Depuis le 9, sept cases s'éclairent une à une jusqu'au 16 ; « 9 + 7 = 16 » ; « mardi 16 ». | Réponse B ! Une semaine, c'est sept jours : neuf plus sept, seize. Et c'est encore un mardi ! |
| 05-question | « aujourd'hui : vendredi ». Choix A « samedi », B « lundi », C « dimanche ». | Question ! Aujourd'hui, c'est vendredi. Quel jour serons-nous après-demain ? A : samedi. B : lundi. C : dimanche. Mets pause, et choisis ! |
| 05b-reponse | « vendredi » → « samedi : demain » → « dimanche : après-demain ». | Réponse C ! Demain, c'est samedi. Après-demain, c'est dimanche. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1 semaine = 7 jours » ; « 1 année = 12 mois ». | Une semaine, c'est sept jours. Une année, c'est douze mois. Le calendrier m'aide à compter les jours. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Mon anniversaire »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo devant le calendrier de la semaine ; « mercredi » entouré ; un petit gâteau à bougie dessiné sur « samedi ». | Salut ! Aujourd'hui, c'est mercredi. Mon anniversaire, c'est samedi ! |
| 01-question | La semaine en grand. Choix A « 3 jours », B « 4 jours », C « 2 jours ». | Question ! Dans combien de jours est mon anniversaire ? A : trois jours. B : quatre jours. C : deux jours. Mets pause, et choisis ! |
| 01b-reponse | Les cases s'éclairent une à une : « jeudi 1 », « vendredi 2 », « samedi 3 ». | Réponse A ! Jeudi, un. Vendredi, deux. Samedi, trois. Encore trois dodos ! |
| 02-commentaire | Les douze mois en ronde, « décembre » éclairé ; « ? ». | À toi : quel mois vient juste après décembre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 08 — `ce1_duree_defi` — « Défi des durées »

### Paysage (≈ 1 min 30) — « Les confitures de la confiturière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de confitures, une grande bassine en cuivre, des pots vides en rangée ; Rose, la confiturière, tablier et grande cuillère en bois ; une horloge au mur. | Salut ! Rose, la confiturière, fait de la confiture de fraises. Elle surveille l'horloge : la cuisson doit être parfaite ! |
| 01-depart | L'horloge : « 10 h 30 » ; une étiquette : « cuisson : 45 min ». | Elle met les fraises à cuire à dix heures trente. La cuisson dure quarante-cinq minutes. |
| 02-heure-pile | Une frise : « 10 h 30 » → « 11 h » ; un bond « 30 min ». | Pour trouver l'heure de la fin, je vais d'abord jusqu'à l'heure pile : de dix heures trente à onze heures, trente minutes. |
| 03-reste | « 45 − 30 = 15 » ; la frise continue : « 11 h » → « 11 h 15 », un bond « 15 min ». | Il reste quarante-cinq moins trente : quinze minutes. Onze heures, plus quinze minutes : onze heures quinze ! |
| 04-question | Les pots remplis refroidissent ; « 11 h 15 » ; « 30 min ». Choix A « 11 h 30 », B « 12 h 15 », C « 11 h 45 ». | Question ! Les pots refroidissent pendant trente minutes, à partir de onze heures quinze. À quelle heure sont-ils froids ? A : onze heures trente. B : douze heures quinze. C : onze heures quarante-cinq. Mets pause, et choisis ! |
| 04b-reponse | « 11 h 15 + 30 min » ; « 15 + 30 = 45 » ; « 11 h 45 ». | Réponse C ! Quinze minutes, plus trente minutes : quarante-cinq. Onze heures quarante-cinq ! |
| 05-question | Rose charge les pots dans sa camionnette ; « 4 h de l'après-midi ». Choix A « 16 h », B « 14 h », C « 4 h ». | Question ! Rose livre les pots à quatre heures de l'après-midi. Comment l'écrit-on ? A : seize heures. B : quatorze heures. C : quatre heures. Mets pause, et choisis ! |
| 05b-reponse | « 4 + 12 = 16 » ; « 16 h ». | Réponse A ! L'après-midi, j'ajoute douze : quatre plus douze, seize. Seize heures ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; une frise ; « d'abord jusqu'à l'heure pile » ; « puis j'ajoute le reste ». | Pour trouver l'heure de la fin, je vais d'abord jusqu'à l'heure pile. Puis j'ajoute ce qui reste. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le car de la sortie »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le petit matin ; Ti Margo, sac à dos, devant un car ; l'horloge de la place : « 6 h 45 » ; « trajet : 30 min ». | Salut ! Le car de la sortie part à six heures quarante-cinq. Le trajet dure trente minutes. |
| 01-question | Le car sur la route. Choix A « 7 h 45 », B « 7 h 15 », C « 6 h 75 ». | Question ! À quelle heure arrive-t-on ? A : sept heures quarante-cinq. B : sept heures quinze. C : six heures soixante-quinze. Mets pause, et choisis ! |
| 01b-reponse | Une frise : « 6 h 45 » → « 7 h » : « 15 min » ; puis « 7 h » → « 7 h 15 » : « 15 min ». | Réponse B ! De six heures quarante-cinq à sept heures, quinze minutes. Il en reste quinze : sept heures quinze ! Six heures soixante-quinze, ça n'existe pas ! |
| 02-commentaire | « visite : 8 h 30 » ; « durée : 1 h » ; « fin ? ». | À toi : la visite commence à huit heures trente, et dure une heure. À quelle heure finit-elle ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 09 — `ce1_ordinal_jusqu_cent` — « Premier, deuxième, troisième… »

### Paysage (≈ 1 min 30) — « Les étages du laveur de vitres »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand immeuble ; Paul, le laveur de vitres, sur sa nacelle, raclette et seau ; les étages bien séparés. | Salut ! Paul, le laveur de vitres, nettoie les fenêtres d'un immeuble, étage par étage. |
| 01-premier | La nacelle au premier étage, qui s'éclaire : « 1ᵉʳ étage : premier ». | Il commence par le premier étage. |
| 02-ieme | La nacelle monte : « 2ᵉ : deuxième », « 3ᵉ : troisième », « 4ᵉ : quatrième » ; « deux → deuxième ». | Puis le deuxième, le troisième, le quatrième. Après premier, j'ajoute « ième » au nombre : deux, deuxième. |
| 03-grands | Un très haut immeuble ; « 21ᵉ : vingt et unième » ; puis « 100ᵉ : centième ». | Ça marche avec tous les nombres : vingt et un, vingt et unième. Cent, centième ! |
| 04-question | La nacelle au 4ᵉ étage ; une flèche vers le haut : « + 1 étage ». Choix A « 5ᵉ étage », B « 3ᵉ étage », C « 4ᵉ étage ». | Question ! Paul est au quatrième étage. Il monte d'un étage. Où est-il ? A : au cinquième étage. B : au troisième étage. C : au quatrième étage. Mets pause, et choisis ! |
| 04b-reponse | La nacelle monte au 5ᵉ, qui s'éclaire ; « 5ᵉ : cinquième ». | Réponse A ! Après le quatrième vient le cinquième. Il monte : cinquième étage ! |
| 05-question | Une fenêtre en grand, marquée « 12ᵉ ». Choix A « deuxième », B « vingt et unième », C « douzième ». | Question ! Comment se lit ce rang ? A : deuxième. B : vingt et unième. C : douzième. Mets pause, et choisis ! |
| 05b-reponse | « 12 : douze → 12ᵉ : douzième » ; à côté : « 2ᵉ », « 21ᵉ ». | Réponse C ! Douze, douzième. Le deuxième s'écrit deux, et le vingt et unième, vingt et un. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1ᵉʳ, 2ᵉ, 3ᵉ… » ; « nombre + ième ». | Un rang dit une place : premier, deuxième, troisième… Après premier, j'ajoute « ième » au nombre. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le cross de l'école »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le cross de l'école, une ligne d'arrivée ; une fille franchit la ligne en tête ; Ti Margo, avec son dossard, arrive juste derrière elle. | Salut ! C'est le cross de l'école. J'arrive juste après la première ! |
| 01-question | L'arrivée en grand. Choix A « premier », B « troisième », C « deuxième ». | Question ! Quelle est ma place ? A : premier. B : troisième. C : deuxième. Mets pause, et choisis ! |
| 01b-reponse | Un petit podium : « 1ʳᵉ » pour la fille, « 2ᵉ » pour Ti Margo. | Réponse C ! Juste après la première, c'est la deuxième place. Je suis deuxième ! |
| 02-commentaire | Un dossard « 30ᵉ » ; « ? ». | À toi : comment se lit ce rang ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 10 — `ce1_ordinal_utiliser` — « Trouver une place »

### Paysage (≈ 1 min 30) — « Les boxes de la palefrenière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une écurie, six boxes côte à côte, une tête de cheval à chaque porte (de gauche à droite : brun, noir, blanc, gris, roux, beige) ; Mila, la palefrenière, bottes, fourche, seau d'avoine ; la porte de l'écurie à gauche. | Salut ! Mila, la palefrenière, s'occupe des chevaux. Ils sont rangés dans des boxes, les uns à côté des autres. |
| 01-depart | Une flèche part de la porte, à gauche : « départ ». | Pour dire une place, je choisis d'abord d'où je compte. Ici, je compte depuis la porte. |
| 02-compter | Les boxes s'éclairent un à un depuis la porte : « 1ᵉʳ », « 2ᵉ », « 3ᵉ » ; le cheval blanc s'éclaire. | Premier, deuxième, troisième : le cheval blanc est dans le troisième box. |
| 03-autre-bout | Une flèche part de l'autre bout, à droite : « 1ᵉʳ », « 2ᵉ », « 3ᵉ », « 4ᵉ » ; le cheval blanc s'éclaire encore. | Mais depuis l'autre bout : premier, deuxième, troisième, quatrième. Le même cheval est le quatrième ! La place dépend d'où je pars. |
| 04-question | Les six boxes, la flèche depuis la porte. Choix A « le noir », B « le roux », C « le gris ». | Question ! Depuis la porte, quel cheval est dans le cinquième box ? A : le noir. B : le roux. C : le gris. Mets pause, et choisis ! |
| 04b-reponse | Depuis la porte, les boxes s'éclairent un à un : « 1ᵉʳ » … « 5ᵉ » ; le cheval roux s'éclaire. | Réponse B ! Depuis la porte : premier, deuxième, troisième, quatrième, cinquième. C'est le roux ! |
| 05-question | « 6 boxes » ; le dernier box, au fond, entouré. Choix A « premier », B « septième », C « sixième ». | Question ! Il y a six boxes. Depuis la porte, le dernier box est le… A : premier. B : septième. C : sixième. Mets pause, et choisis ! |
| 05b-reponse | Les boxes s'éclairent un à un jusqu'au dernier : « 6ᵉ ». | Réponse C ! Il y a six boxes : le dernier est le sixième. |
| 06-appris | « Ce que tu as appris », en haut, centré ; une flèche « départ » ; « 1ᵉʳ, 2ᵉ, 3ᵉ… ». | Pour trouver une place, je choisis d'où je pars. Puis je compte : premier, deuxième, troisième… |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les livres de l'étagère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo devant une étagère : six livres debout, de gauche à droite : jaune, bleu, rouge, vert, orange, violet. | Salut ! Maman me dit : apporte-moi le troisième livre, en partant de la gauche. |
| 01-question | L'étagère en grand, une flèche « gauche ». Choix A « le rouge », B « le vert », C « le bleu ». | Question ! Quel livre dois-je prendre ? A : le rouge. B : le vert. C : le bleu. Mets pause, et choisis ! |
| 01b-reponse | Depuis la gauche, les livres s'éclairent : « 1ᵉʳ », « 2ᵉ », « 3ᵉ » ; le rouge sort de l'étagère. | Réponse A ! Depuis la gauche : premier, deuxième, troisième. C'est le rouge ! |
| 02-commentaire | L'étagère, une flèche « droite » ; « 3ᵉ ? ». | À toi : et depuis la droite, quel est le troisième livre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 11 — `ce1_ordinal_rang_file` — « La place dans une file »

### Paysage (≈ 1 min 30) — « Les moutons du berger »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une colline verte, une barrière ouverte ; Elias, le berger, bâton et chapeau ; ses moutons passent en file vers l'enclos. | Salut ! Elias, le berger, fait rentrer ses moutons dans l'enclos. Ils passent la barrière l'un après l'autre. |
| 01-premier | Une flèche montre le sens de la file, vers la barrière ; le mouton tout devant s'éclaire : « 1ᵉʳ ». | Dans une file, le premier, c'est celui qui est devant : il passe la barrière en premier. |
| 02-place-numero | Six moutons portent un numéro sur une clochette : « 7, 3, 9, 5, 1, 4 » ; le deuxième mouton s'éclaire : « 2ᵉ », son numéro « 3 ». | Ses moutons portent un numéro. Attention : le deuxième mouton porte le numéro trois. La place, ce n'est pas le numéro ! |
| 03-dernier | Le mouton du bout de la file s'éclaire : « dernier = 6ᵉ ». | Et le dernier ? Il y a six moutons : le dernier est le sixième. |
| 04-question | Une nouvelle file de cinq moutons, numéros « 8, 4, 6, 2, 9 » ; la flèche vers la barrière. Choix A « 3 », B « 6 », C « 4 ». | Question ! Quel numéro porte le troisième mouton ? A : trois. B : six. C : quatre. Mets pause, et choisis ! |
| 04b-reponse | Depuis la barrière : « 1ᵉʳ », « 2ᵉ », « 3ᵉ » ; le troisième mouton s'éclaire, numéro « 6 ». | Réponse B ! Premier, deuxième, troisième : il porte le numéro six. Trois, c'est sa place, pas son numéro. |
| 05-question | Une file de cinq moutons blancs, un mouton noir au milieu (le 4ᵉ depuis la barrière). Choix A « 4ᵉ », B « 2ᵉ », C « 5ᵉ ». | Question ! Quelle est la place du mouton noir dans la file ? A : quatrième. B : deuxième. C : cinquième. Mets pause, et choisis ! |
| 05b-reponse | Depuis la barrière : « 1ᵉʳ », « 2ᵉ », « 3ᵉ », « 4ᵉ » ; le mouton noir s'éclaire. | Réponse A ! Je compte depuis le premier, celui qui est devant la barrière : premier, deuxième, troisième, quatrième. |
| 06-appris | « Ce que tu as appris », en haut, centré ; une file et sa flèche ; « le 1ᵉʳ est devant » ; « la place n'est pas le numéro ». | Dans une file, le premier est devant : je compte depuis lui. Et la place, ce n'est pas le numéro ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le train numéroté »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo et son petit train en bois : la locomotive devant, puis quatre wagons numérotés « 5, 7, 8, 2 ». | Salut ! Mon train a des wagons numérotés : cinq, sept, huit, deux. |
| 01-question | Le train en grand, la locomotive à gauche. Choix A « 2 », B « 5 », C « 7 ». | Question ! Quel numéro porte le deuxième wagon ? A : deux. B : cinq. C : sept. Mets pause, et choisis ! |
| 01b-reponse | Depuis la locomotive : « 1ᵉʳ » sur le 5, « 2ᵉ » sur le 7, qui s'éclaire. | Réponse C ! Depuis la locomotive : le premier porte le cinq, le deuxième porte le sept. Le numéro deux, c'est le dernier wagon ! |
| 02-commentaire | Le train ; « 3ᵉ wagon ? ». | À toi : quel numéro porte le troisième wagon ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 12 — `ce1_ordinal_rang_precedents` — « Combien devant moi ? »

### Paysage (≈ 1 min 30) — « La file de la poissonnière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un étal de poissons sur la glace ; Lucie, la poissonnière, bottes blanches et tablier ; des clients font la queue, Ti Margo parmi eux. | Salut ! Je fais la queue chez Lucie, la poissonnière. Elle sert les clients chacun leur tour. |
| 01-rang | La file vue de côté, l'étal à gauche : Ti Margo est le cinquième ; « 5ᵉ ». | Je suis le cinquième de la file. |
| 02-devant | Les personnes devant lui s'éclairent une à une : « 1, 2, 3, 4 » ; « 5 − 1 = 4 ». | Combien de personnes devant moi ? Pas cinq ! Je ne me compte pas : un, deux, trois, quatre. Cinq moins un, quatre. |
| 03-a-l-envers | Une autre file : trois personnes devant une dame ; « 3 + 1 = 4 » ; « 4ᵉ ». | Et à l'envers : s'il y a trois personnes devant toi, tu es le quatrième. Trois plus un, quatre ! |
| 04-question | Tom dans la file ; « Tom : 8ᵉ ». Choix A « 8 », B « 9 », C « 7 ». | Question ! Tom est le huitième de la file. Combien de personnes devant lui ? A : huit. B : neuf. C : sept. Mets pause, et choisis ! |
| 04b-reponse | Les personnes devant Tom s'éclairent ; « 8 − 1 = 7 ». | Réponse C ! Tom ne se compte pas : huit moins un, sept personnes. |
| 05-question | Jade dans la file, six personnes devant elle ; « 6 devant ». Choix A « 7ᵉ », B « 5ᵉ », C « 6ᵉ ». | Question ! Six personnes sont devant Jade. Quelle est sa place ? A : septième. B : cinquième. C : sixième. Mets pause, et choisis ! |
| 05b-reponse | « 6 + 1 = 7 » ; Jade s'éclaire : « 7ᵉ ». | Réponse A ! Six devant, plus Jade elle-même : six plus un, sept. Elle est septième ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 5ᵉ → 4 devant » ; « je ne me compte pas ». | Si je suis le cinquième, il y a quatre personnes devant moi : je ne me compte pas. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La queue du toboggan »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le parc ; des enfants en file au pied de l'échelle du toboggan ; Ti Margo est le sixième ; « 6ᵉ ». | Salut ! Au toboggan, je suis le sixième de la file. |
| 01-question | La file en grand. Choix A « 7 », B « 5 », C « 6 ». | Question ! Combien d'enfants vont glisser avant moi ? A : sept. B : cinq. C : six. Mets pause, et choisis ! |
| 01b-reponse | Les enfants devant lui s'éclairent un à un ; « 6 − 1 = 5 ». | Réponse B ! Je ne me compte pas : six moins un, cinq enfants avant moi. |
| 02-commentaire | « 10ᵉ » ; « combien devant ? ». | À toi : si tu es le dixième, combien d'enfants sont devant toi ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 13 — `ce1_ordinal_suite_symboles` — « Le motif qui se répète »

### Paysage (≈ 1 min 30) — « Le carrelage du carreleur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de bains en travaux ; Nathan, le carreleur, genouillères et truelle ; il pose une frise de carreaux bleus et blancs le long du mur. | Salut ! Nathan, le carreleur, pose une frise de carreaux : bleu, blanc, bleu, blanc… |
| 01-motif | La frise ; les deux premiers carreaux, bleu et blanc, sont entourés : « le motif » ; puis le motif se répète. | Le motif, c'est le petit bout qui se répète : bleu, blanc. Il a deux carreaux. |
| 02-rangs | Les carreaux numérotés : « 1, 3, 5, 7 » sous les bleus ; « 2, 4, 6, 8 » sous les blancs. | Je numérote les carreaux. Un, trois, cinq, sept : bleus. Deux, quatre, six, huit : blancs. |
| 03-dixieme | La frise s'allonge : « 9 » bleu, « 10 » blanc ; « 10ᵉ : blanc ». | Le dixième carreau ? Neuf, bleu. Dix, blanc. Le dixième est blanc ! |
| 04-question | La frise bleu, blanc ; « 12ᵉ ? ». Choix A « blanc », B « bleu », C « jaune ». | Question ! Quel est le douzième carreau ? A : blanc. B : bleu. C : jaune. Mets pause, et choisis ! |
| 04b-reponse | Les blancs s'éclairent : « 2, 4, 6, 8, 10, 12 » ; le 12ᵉ est blanc. | Réponse A ! Deux, quatre, six, huit, dix, douze : ce sont les blancs. Le douzième est blanc. |
| 05-question | Une nouvelle frise : rouge, vert, jaune, rouge, vert, jaune ; « 7ᵉ ? ». Choix A « vert », B « jaune », C « rouge ». | Question ! Nouvelle frise : rouge, vert, jaune, rouge, vert, jaune… Quel est le septième carreau ? A : vert. B : jaune. C : rouge. Mets pause, et choisis ! |
| 05b-reponse | Les carreaux numérotés de 1 à 7 ; le motif de trois entouré deux fois ; le « 7 » tombe sur un rouge. | Réponse C ! Le motif a trois carreaux. Après six carreaux, il recommence : le septième est rouge, comme le premier. |
| 06-appris | « Ce que tu as appris », en haut, centré ; une frise, le motif entouré ; « je trouve le motif » ; « je compte jusqu'au rang ». | Je trouve le motif qui se répète. Puis je compte les carreaux, jusqu'au rang demandé. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le collier de perles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo enfile des perles sur un fil : rose, violette, rose, violette… | Salut ! Je fais un collier : une perle rose, une perle violette, et je recommence. |
| 01-question | Le collier en grand ; « 15ᵉ ? ». Choix A « violette », B « rose », C « blanche ». | Question ! Quelle est la quinzième perle ? A : violette. B : rose. C : blanche. Mets pause, et choisis ! |
| 01b-reponse | Les perles roses s'éclairent, numérotées : « 1, 3, 5, 7, 9, 11, 13, 15 ». | Réponse B ! Les perles roses sont aux rangs un, trois, cinq, sept, neuf, onze, treize, quinze. La quinzième est rose ! |
| 02-commentaire | « A, B, A, B… » ; « 20ᵉ ? ». | À toi : dans la suite A, B, A, B… quelle est la vingtième lettre ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
