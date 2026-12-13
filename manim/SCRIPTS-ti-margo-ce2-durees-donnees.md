# Ti Margo : fin du CE2, lot 4, durées et données (14 micros), paysage + short, 12/12/2026

Décision de Frédéric (12/12) : « lance les lots 3 à 6 du CE2 ». Lots 1 et 2 finis, lot 3 (fractions, calcul mental) en production.
Ce lot 4 couvre les 6 micros de la notion `duree` (`ce2_duree_lire_heure`, `ce2_duree_positionner_aiguilles`, `ce2_duree_convertir`,
`ce2_duree_calculer`, `ce2_duree_probleme`, `ce2_duree_defi`) et les 8 micros de la notion `donnees` (`ce2_donnees_lire_tableau`,
`ce2_donnees_double_entree`, `ce2_donnees_completer_tableau`, `ce2_donnees_lire_graphique`, `ce2_donnees_produire`,
`ce2_donnees_interpreter`, `ce2_donnees_probleme`, `ce2_donnees_defi`).
Modèle suivi : le lot 3 du CE2 (`SCRIPTS-ti-margo-ce2-fractions-calcul.md`) ; périmètre et pièges des banques du coach
(`lib/tutor-v4/questionBank/ce2/maths/duree.bank.ts`, `donnees.bank.ts`).

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL, et la question
  vient de son travail : chevrière, campaniste, confiseur, plaquiste, ramoneuse, luthier, champignonniste, fileuse, sabotier,
  héliciculteur, sellière, conserveuse, terrassier, ramendeuse. 8 femmes, 6 hommes.
  Aucun métier déjà pris dans un script Ti Margo : contrôlé le 12/12 par grep sur le TEXTE ENTIER des 17 `manim/SCRIPTS-ti-margo-*.md`
  (titres ET accroches ; leçon du lot 3), 0 occurrence pour chacun. Aucun lieu nommé.
  Les shorts partent du sport (arbitre, rugby, kayak, course d'orientation, judo, tirs au but, médailles, entraînement, volley) ou de la
  nature (cachalot, traces dans la neige, dauphins, coccinelles, nids de la falaise). Aucune touche réunionnaise (règle des ≈ 4 %).
- Périmètre du CE2 (BO n° 41 du 31/10/2024, repris du coach) : lire l'heure sur une horloge à aiguilles (minutes de 5 en 5, puis à la
  minute) ; placer les aiguilles ; 1 h = 60 min, 1 min = 60 s, la demi-heure, le quart d'heure ; une durée écoulée dans la journée, par
  étapes (jusqu'à l'heure ronde, puis la suite) ; problèmes à une ou deux étapes ; comparer des durées en les mettant en minutes.
  Données : lire un tableau, un tableau à double entrée (ligne ET colonne), compléter un tableau (total, case manquante), lire un
  diagramme en barres avec son échelle (un carreau vaut 1, 2 ou 10), produire un diagramme (titre, étiquettes, échelle), interpréter
  (le plus, le moins, l'écart, le total), résoudre un problème à partir d'un tableau ou d'un diagramme.
- À l'écran, les heures s'écrivent « 5 h 45 », les durées « 1 h 30 », « 45 min » ; les horloges sont GRANDES, les 12 chiffres et les
  60 petits traits bien visibles, petite aiguille courte et épaisse, grande aiguille longue et fine, de deux couleurs différentes.
  Les tableaux ont de grandes cases (chiffres 60-70 px en paysage), le doigt (une flèche orange) glisse le long de la ligne et de la
  colonne ; les diagrammes ont un quadrillage net, l'échelle écrite en grand (« 1 carreau = 10 escargots »).
- Les pièges suivent les indices du coach : la petite aiguille qui n'a pas ATTEINT le chiffre ; lire le chiffre au lieu de compter
  5 minutes par chiffre ; les aiguilles échangées ; oublier les petits traits ; 1 h comptée comme 100 minutes ; soustraire les heures
  comme des nombres (11 h 05 − 10 h 20 = 85) ; oublier une étape ; une ligne lâchée ou une colonne lâchée dans un tableau à double
  entrée ; le total oublié ; compter les carreaux sans l'échelle ; la barre voisine ; additionner au lieu de soustraire.
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 42 questions, 14 A, 14 B, 14 C ;
  dans un épisode (paysage et short), jamais deux fois la même lettre ; les choix chiffrés ne sont jamais rangés dans l'ordre ;
  jamais deux choix de même texte (vérifié par script et, pour les heures, à la main).
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit.
  Les signes « + », « − », « × », « = », « < », « > » à l'écran ; à la voix « plus », « moins », « fois », « égale ».
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons des lots 1-3 : le titre « Ce que tu as appris » ne mord pas sur l'ardoise ; le poing de Ti Margo ne touche pas le bord
  en fin de paysage ; le compteur reste visible ; les cartes de question coupées à la main, sans mot seul, « Mets pause, et choisis ! » entier.

État : écrit le 12/12/2026 ; VALIDÉ par Frédéric le 13/12 (« go »), avec 5 retouches (ép. 47 Q2, 48 Q2, 52 Q2 « midi », 53 Q1 choix B = 9, short 60 entraînement).

Séries prévues : `margo-dd-ce2` (shorts) et `margo-dd-ce2-paysage` (libres le 12/12 : 0 occurrence dans le manifeste, videos-r2 et `prototypes/ti-margo/films/`).
YouTube : une paire par jour, du 11/07/2028 au 24/07/2028 (à réserver dans `dates-youtube-reservees.md` ; la dernière plage réservée finit au 10/07/2028).
Dossiers R2 prévus : `ce2/maths/ti-margo/<num>-ce2-<ep>/`, numéros 47 à 60 à la suite du lot 3 (noms libres le 12/12).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 47 | `ce2_duree_lire_heure` | lire-heure | Les traites de la chevrière | Le coup de sifflet | B, C · A | 11/07/2028 |
| 48 | `ce2_duree_positionner_aiguilles` | placer-aiguilles | L'horloge du campaniste | Le match de rugby | C, A · B | 12/07/2028 |
| 49 | `ce2_duree_convertir` | heures-minutes | Les nougats du confiseur | Le grand plongeon | A, B · C | 13/07/2028 |
| 50 | `ce2_duree_calculer` | duree-ecoulee | Le chantier de la plaquiste | La sortie en kayak | C, B · A | 14/07/2028 |
| 51 | `ce2_duree_probleme` | duree-probleme | La tournée de la ramoneuse | La course d'orientation | B, A · C | 15/07/2028 |
| 52 | `ce2_duree_defi` | duree-defi | Le vernis du luthier | Les combats de judo | A, C · B | 16/07/2028 |
| 53 | `ce2_donnees_lire_tableau` | lire-tableau | Les champignons de la champignonniste | Les traces dans la neige | C, A · B | 17/07/2028 |
| 54 | `ce2_donnees_double_entree` | double-entree | Les pelotes de la fileuse | Les médailles du club | B, C · A | 18/07/2028 |
| 55 | `ce2_donnees_completer_tableau` | completer-tableau | Les sabots du sabotier | Les tirs au but | A, C · B | 19/07/2028 |
| 56 | `ce2_donnees_lire_graphique` | lire-diagramme | Les escargots de l'héliciculteur | Les dauphins du large | B, A · C | 20/07/2028 |
| 57 | `ce2_donnees_produire` | produire-diagramme | Les selles de la sellière | Les coccinelles des feuilles | C, B · A | 21/07/2028 |
| 58 | `ce2_donnees_interpreter` | interpreter | Les bocaux de la conserveuse | Les nids de la falaise | A, B · C | 22/07/2028 |
| 59 | `ce2_donnees_probleme` | donnees-probleme | Les camions du terrassier | Les kilomètres de la semaine | B, C · A | 23/07/2028 |
| 60 | `ce2_donnees_defi` | donnees-defi | Les filets de la ramendeuse | Le tournoi de volley | C, A · B | 24/07/2028 |

---

## 47 — `ce2_duree_lire_heure` — « Lire l'heure sur une horloge à aiguilles »

### Paysage (≈ 1 min 30) — « Les traites de la chevrière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une chèvrerie claire, paille au sol ; Maëlle, bottes et tablier, porte un seau en inox ; des chèvres passent la tête ; au mur, une grande horloge à aiguilles. | Salut ! Maëlle est chevrière : elle élève des chèvres et les trait deux fois par jour, toujours à la même heure. Elle regarde souvent son horloge. |
| 01-aiguilles | L'horloge en grand : la petite aiguille (bleue, courte) s'éclaire : « petite aiguille : les heures » ; puis la grande (orange, longue) : « grande aiguille : les minutes ». | Sur l'horloge, il y a deux aiguilles. La petite aiguille montre les heures. La grande aiguille montre les minutes. |
| 02-minutes | La grande aiguille tourne et s'arrête : sur le 3, « 15 min » ; sur le 6, « 30 min » ; sur le 9, « 45 min » ; à côté, « 1 chiffre = 5 min ». | Pour la grande aiguille, chaque chiffre vaut cinq minutes. Sur le trois, quinze minutes. Sur le six, trente. Sur le neuf, quarante-cinq. |
| 03-heures | Petite aiguille entre le 7 et le 8, grande sur le 4 ; une flèche : « dernier chiffre dépassé : 7 » ; « 4 × 5 = 20 » ; « 7 h 20 ». | Pour la petite aiguille, on lit le dernier chiffre qu'elle a dépassé : sept. La grande est sur le quatre : quatre fois cinq, vingt. Il est sept heures vingt. |
| 04-question | L'horloge de la chèvrerie : petite aiguille juste avant le 6, grande sur le 9. Choix A « 6 h 45 », B « 5 h 45 », C « 9 h 30 ». | Question ! Maëlle va commencer la traite. Quelle heure est-il ? A : six heures quarante-cinq. B : cinq heures quarante-cinq. C : neuf heures trente. Mets pause, et choisis ! |
| 04b-reponse | La petite aiguille s'éclaire : « pas encore le 6 : 5 h » ; la grande : « 9 × 5 = 45 » ; « 5 h 45 » ; « 6 h 45 » barré d'un trait ; le choix B s'éclaire. | Réponse B ! La petite aiguille n'a pas encore atteint le six : il est cinq heures passées. La grande est sur le neuf : quarante-cinq minutes. Cinq heures quarante-cinq. Et neuf heures trente, c'est en échangeant les aiguilles ! |
| 05-question | Fin de la traite : petite aiguille un peu après le 8, grande aiguille 2 petits traits après le 4 ; les petits traits entre 4 et 5 agrandis. Choix A « 8 h 20 », B « 8 h 06 », C « 8 h 22 ». | Question ! La traite est finie. Maëlle note l'heure. Quelle heure est-il ? A : huit heures vingt. B : huit heures six. C : huit heures vingt-deux. Mets pause, et choisis ! |
| 05b-reponse | La grande aiguille : « sur le 4 : 20 min » puis 2 petits traits qui s'allument : « 21 », « 22 » ; « 8 h 22 » ; sous B : « 8 h 06 : 4 lu comme 4 min, pas 20 » ; le choix C s'éclaire. | Réponse C ! Sur le quatre, vingt minutes. Puis on compte les petits traits : vingt et un, vingt-deux. Huit heures vingt-deux. Huit heures vingt oublie les petits traits ! Et huit heures six, c'est prendre le quatre pour quatre minutes, au lieu de vingt ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « petite aiguille : les heures » ; « grande aiguille : les minutes » ; « 1 chiffre = 5 min » ; « 5 h 45 ». | La petite aiguille montre les heures : le dernier chiffre dépassé. La grande montre les minutes : cinq minutes par chiffre, puis les petits traits. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le coup de sifflet »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le bord d'un terrain de foot ; Ti Margo, maillot noir d'arbitre, sifflet au cou ; au-dessus des tribunes, une grande horloge à aiguilles. | Salut ! Aujourd'hui, je suis l'arbitre du match. Je dois siffler le début à l'heure pile. |
| 01-question | L'horloge : petite aiguille au milieu entre le 3 et le 4, grande sur le 6. Choix A « 3 h 30 », B « 6 h 15 », C « 4 h 30 ». | Question ! Je regarde l'horloge du stade. Quelle heure est-il ? A : trois heures trente. B : six heures quinze. C : quatre heures trente. Mets pause, et choisis ! |
| 01b-reponse | « pas encore le 4 : 3 h » ; « 6 × 5 = 30 » ; « 3 h 30 » ; le choix A s'éclaire ; Ti Margo siffle. | Réponse A ! La petite aiguille n'a pas atteint le quatre : trois heures. La grande est sur le six : trente minutes. Trois heures trente : je siffle ! |
| 02-commentaire | Une horloge : grande aiguille sur le 11, petite aiguille entre le 9 et le 10, tout près du 10 ; « ? ». | À toi : la grande aiguille est sur le onze, la petite presque sur le dix. Quelle heure est-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 48 — `ce2_duree_positionner_aiguilles` — « Placer les aiguilles pour une heure donnée »

### Paysage (≈ 1 min 30) — « L'horloge du campaniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | En haut d'un vieux clocher de village, poutres et cloche ; Bastien, salopette et casquette, une clé à la main, devant le grand cadran de l'horloge. | Salut ! Bastien est campaniste : il répare les cloches et les grandes horloges des clochers. Aujourd'hui, il remet les aiguilles à l'heure. |
| 01-grande | Un cadran vide ; « 4 h 25 » ; la grande aiguille se place d'abord : « 25 min = 5 × 5 » ; elle s'arrête sur le 5. | Pour afficher quatre heures vingt-cinq, on place d'abord la grande aiguille. Vingt-cinq minutes, c'est cinq fois cinq : la grande aiguille va sur le cinq. |
| 02-petite | La petite aiguille se place un peu après le 4, pas sur le 5 ; « un peu après le 4 ». | Puis la petite aiguille : il est quatre heures passées. Elle va un peu après le quatre, pas encore sur le cinq. |
| 03-avance | Trois petits cadrans : « 4 h » petite sur le 4 ; « 4 h 30 » petite au milieu entre 4 et 5 ; « 4 h 45 » petite presque sur le 5. | La petite aiguille avance avec les minutes. À quatre heures, elle est sur le quatre. À quatre heures trente, au milieu. À quatre heures quarante-cinq, presque sur le cinq. |
| 04-question | « 2 h 40 ». Trois cadrans : A grande sur le 4, petite après le 2 ; B grande sur le 2, petite sur le 8 ; C grande sur le 8, petite entre le 2 et le 3, plus près du 3. | Question ! Bastien doit afficher deux heures quarante. Quelle horloge est juste ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | Sur la C : « 8 × 5 = 40 » ; « plus près du 3 » ; sur la A : « 4 : 20 min » ; sur la B : « aiguilles échangées » ; le choix C s'éclaire. | Réponse C ! Quarante minutes, c'est huit fois cinq : la grande va sur le huit. Et la petite est entre le deux et le trois, déjà près du trois. Sur la A, la grande sur le quatre, c'est vingt minutes ! |
| 05-question | « 9 h 15 » ; un cadran avec seulement la petite aiguille, un peu après le 9. Choix A « sur le 3 », B « sur le 9 », C « sur le 5 ». | Question ! Pour neuf heures quinze, où Bastien met-il la grande aiguille ? A : sur le trois. B : sur le neuf. C : sur le cinq. Mets pause, et choisis ! |
| 05b-reponse | La grande aiguille va sur le 3 : « 3 × 5 = 15 » ; « 9 » : « c'est la petite aiguille » ; « sur le 5 : 25 min » ; le choix A s'éclaire. | Réponse A ! Quinze minutes, c'est trois fois cinq : la grande aiguille va sur le trois. Le neuf, c'est pour la petite aiguille. Et sur le cinq, ce serait vingt-cinq minutes ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « d'abord la grande : les minutes ÷ 5 » ; « puis la petite : après l'heure » ; « 2 h 40 ». | On place d'abord la grande aiguille : cinq minutes par chiffre. Puis la petite, un peu après l'heure : elle avance avec les minutes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le match de rugby »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un club de rugby, poteaux en H ; Ti Margo, maillot rayé, devant une horloge à aiguilles du club ; « 6 h ». | Salut ! Mon match de rugby commence à six heures pile. Je règle l'horloge du club. |
| 01-question | Un cadran avec la petite aiguille sur le 6, la grande à placer. Choix A « sur le 6 », B « sur le 12 », C « sur le 1 ». | Question ! À six heures pile, où va la grande aiguille ? A : sur le six. B : sur le douze. C : sur le un. Mets pause, et choisis ! |
| 01b-reponse | La grande aiguille monte sur le 12 : « pile : 0 min » ; le choix B s'éclaire. | Réponse B ! À l'heure pile, zéro minute : la grande aiguille est tout en haut, sur le douze. La petite est sur le six. |
| 02-commentaire | « 10 h 30 » ; un cadran vide ; « ? ». | À toi : pour dix heures trente, où vont les deux aiguilles ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 49 — `ce2_duree_convertir` — « Heures, minutes et secondes »

### Paysage (≈ 1 min 30) — « Les nougats du confiseur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de confiserie ; Hugo, veste blanche et toque, tourne une pâte blanche dans un grand chaudron de cuivre ; des plaques de nougat refroidissent. | Salut ! Hugo est confiseur : il fabrique des bonbons et du nougat. Pour le nougat, il surveille le temps de près. |
| 01-heure | Une horloge : la grande aiguille fait un tour complet ; « 1 h = 60 min ». | Quand la grande aiguille fait un tour complet, il passe une heure. Une heure, c'est soixante minutes. |
| 02-minute | Un chronomètre de cuisine : la trotteuse fait un tour ; « 1 min = 60 s ». Puis « une demi-heure = 30 min » ; « un quart d'heure = 15 min ». | Et une minute, c'est soixante secondes. Une demi-heure, c'est trente minutes. Un quart d'heure, quinze minutes. |
| 03-calcul | Au mot : « 2 h = 60 + 60 = 120 min » ; puis « 1 h 15 = 60 + 15 = 75 min ». | Deux heures, c'est soixante plus soixante : cent vingt minutes. Une heure quinze, c'est soixante plus quinze : soixante-quinze minutes. |
| 04-question | Le chaudron sur le feu ; une étiquette « cuisson : 1 h 30 ». Choix A « 90 min », B « 130 min », C « 31 min ». | Question ! Le nougat cuit une heure trente. Combien de minutes ? A : quatre-vingt-dix minutes. B : cent trente minutes. C : trente et une minutes. Mets pause, et choisis ! |
| 04b-reponse | « 1 h 30 = 60 + 30 = 90 min » ; « 130 » barré d'un trait : « 1 h n'est pas 100 min » ; le choix A s'éclaire. | Réponse A ! Une heure, soixante minutes, plus trente : quatre-vingt-dix minutes. Cent trente, c'est comme si une heure faisait cent minutes : non, elle en fait soixante ! |
| 05-question | Les plaques de nougat sur la table ; une étiquette « repos : 2 h 20 ». Choix A « 80 min », B « 140 min », C « 120 min ». | Question ! Le nougat repose deux heures vingt. Combien de minutes ? A : quatre-vingts minutes. B : cent quarante minutes. C : cent vingt minutes. Mets pause, et choisis ! |
| 05b-reponse | « 2 h = 120 min » ; « 120 + 20 = 140 min » ; sous 120 : « les 20 min oubliées » ; le choix B s'éclaire. | Réponse B ! Deux heures, cent vingt minutes. Plus vingt : cent quarante minutes. Cent vingt oublie les vingt minutes, et quatre-vingts oublie une heure ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1 h = 60 min » ; « 1 min = 60 s » ; « 1 h 30 = 90 min ». | Une heure, c'est soixante minutes. Une minute, soixante secondes. Pour mettre en minutes, on compte soixante par heure, puis on ajoute les minutes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le grand plongeon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La haute mer ; Ti Margo, gilet de sauvetage, sur un petit bateau ; un cachalot souffle puis plonge, la queue hors de l'eau. | Salut ! Je suis en mer avec des scientifiques. Ce cachalot vient de plonger tout au fond. |
| 01-question | Le cachalot dans l'eau profonde ; « plongée : 1 h 15 ». Choix A « 115 min », B « 16 min », C « 75 min ». | Question ! Il reste sous l'eau une heure quinze. Combien de minutes ? A : cent quinze minutes. B : seize minutes. C : soixante-quinze minutes. Mets pause, et choisis ! |
| 01b-reponse | « 1 h 15 = 60 + 15 = 75 min » ; le cachalot remonte et souffle ; le choix C s'éclaire. | Réponse C ! Soixante minutes plus quinze : soixante-quinze minutes. Puis il remonte respirer ! |
| 02-commentaire | Une chouette endormie sur une branche ; « 3 h » ; « ? min ». | À toi : une chouette dort trois heures sans bouger. Combien de minutes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 50 — `ce2_duree_calculer` — « Mesurer une durée écoulée »

### Paysage (≈ 1 min 30) — « Le chantier de la plaquiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une maison en travaux ; Inès, casque et genouillères, visse une grande plaque blanche sur une ossature en métal ; une visseuse à la main. | Salut ! Inès est plaquiste : elle monte les cloisons des maisons avec de grandes plaques de plâtre. Elle note combien de temps dure chaque mur. |
| 01-droite | Une droite du temps ; « début : 8 h 15 », « fin : 11 h ». | Elle commence un mur à huit heures quinze et le finit à onze heures. Combien de temps a-t-elle travaillé ? |
| 02-bonds | Un bond orange de 8 h 15 à 9 h : « 45 min » ; puis un bond de 9 h à 11 h : « 2 h » ; « 2 h + 45 min = 2 h 45 ». | On avance par bonds. De huit heures quinze à neuf heures : quarante-cinq minutes. De neuf heures à onze heures : deux heures. En tout : deux heures quarante-cinq. |
| 03-piege | « 11 − 8 = 3 » barré d'un trait : « les minutes oubliées ». | Attention : onze moins huit, trois, ce n'est pas juste. On oublie les quinze minutes du début ! |
| 04-question | Une deuxième cloison ; « début : 13 h 40 », « fin : 15 h 10 » sur la droite du temps. Choix A « 2 h 30 », B « 1 h 10 », C « 1 h 30 ». | Question ! Inès pose une cloison de treize heures quarante à quinze heures dix. Combien de temps ? A : deux heures trente. B : une heure dix. C : une heure trente. Mets pause, et choisis ! |
| 04b-reponse | Bond de 13 h 40 à 14 h : « 20 min » ; bond de 14 h à 15 h 10 : « 1 h 10 » ; « 20 min + 1 h 10 = 1 h 30 » ; le choix C s'éclaire. | Réponse C ! De treize heures quarante à quatorze heures : vingt minutes. De quatorze heures à quinze heures dix : une heure dix. En tout : une heure trente. Une heure dix oublie le premier bond ! |
| 05-question | Le matin suivant : « début : 8 h 25 », « durée : 50 min » ; l'heure de fin « ? ». Choix A « 9 h 25 », B « 9 h 15 », C « 8 h 75 ». | Question ! Inès commence à huit heures vingt-cinq et travaille cinquante minutes. À quelle heure finit-elle ? A : neuf heures vingt-cinq. B : neuf heures quinze. C : huit heures soixante-quinze. Mets pause, et choisis ! |
| 05b-reponse | Bond de 8 h 25 à 9 h : « 35 min » ; il reste « 50 − 35 = 15 » ; bond jusqu'à « 9 h 15 » ; « 8 h 75 » barré : « 60 min = 1 h » ; le choix B s'éclaire. | Réponse B ! Jusqu'à neuf heures, trente-cinq minutes. Il en reste quinze : neuf heures quinze. Huit heures soixante-quinze n'existe pas : après cinquante-neuf minutes, on passe à l'heure suivante ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « on avance par bonds » ; « d'abord jusqu'à l'heure ronde » ; « puis la suite ». | Pour trouver une durée, on avance par bonds : d'abord jusqu'à l'heure ronde, puis la suite. Et on ajoute les bonds. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La sortie en kayak »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rivière calme ; Ti Margo, gilet et pagaie, dans un kayak orange ; « départ : 10 h 20 ». | Salut ! Je pars en kayak sur la rivière à dix heures vingt. |
| 01-question | L'arrivée au ponton : « arrivée : 11 h 05 » ; une droite du temps. Choix A « 45 min », B « 85 min », C « 1 h 15 ». | Question ! J'arrive à onze heures cinq. Combien de temps ai-je pagayé ? A : quarante-cinq minutes. B : quatre-vingt-cinq minutes. C : une heure quinze. Mets pause, et choisis ! |
| 01b-reponse | Bond de 10 h 20 à 11 h : « 40 min » ; bond de 11 h à 11 h 05 : « 5 min » ; « 40 + 5 = 45 min » ; le choix A s'éclaire. | Réponse A ! Jusqu'à onze heures : quarante minutes. Puis cinq minutes. Quarante plus cinq : quarante-cinq minutes ! |
| 02-commentaire | Une piscine ; « 17 h 30 → 18 h 15 » ; « ? ». | À toi : mon entraînement de natation va de dix-sept heures trente à dix-huit heures quinze. Combien de temps ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 51 — `ce2_duree_probleme` — « Un problème de durée à une ou deux étapes »

### Paysage (≈ 1 min 30) — « La tournée de la ramoneuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un toit de tuiles, une cheminée ; Zoé, combinaison noire et casque, pousse un hérisson à ramoner dans le conduit ; de la suie sur ses joues. | Salut ! Zoé est ramoneuse : elle nettoie les cheminées, avec son hérisson à ramoner. Elle prépare sa journée. |
| 01-etapes | « 2 cheminées » ; « 40 min chacune » ; une première étape s'écrit : « 40 + 40 = 80 min ». | Ce matin, elle ramone deux cheminées. Chacune prend quarante minutes. Première étape : quarante plus quarante, quatre-vingts minutes. |
| 02-convertir | « 80 min = 60 + 20 = 1 h 20 ». | Quatre-vingts minutes, c'est soixante plus vingt : une heure vingt. |
| 03-fin | « début : 9 h » ; bond « + 1 h 20 » ; « fin : 10 h 20 ». | Deuxième étape : elle commence à neuf heures. Plus une heure vingt : elle finit à dix heures vingt. |
| 04-question | Une droite du temps : « départ : 8 h 30 », « route : 25 min », « ramonage : 1 h ». Choix A « 8 h 55 », B « 9 h 55 », C « 9 h 30 ». | Question ! Zoé part à huit heures trente. Elle roule vingt-cinq minutes, puis ramone pendant une heure. À quelle heure a-t-elle fini ? A : huit heures cinquante-cinq. B : neuf heures cinquante-cinq. C : neuf heures trente. Mets pause, et choisis ! |
| 04b-reponse | Bond « 8 h 30 + 25 min = 8 h 55 » ; bond « 8 h 55 + 1 h = 9 h 55 » ; sous A : « le ramonage oublié » ; sous C : « la route oubliée » ; le choix B s'éclaire. | Réponse B ! Huit heures trente plus vingt-cinq minutes : huit heures cinquante-cinq. Plus une heure : neuf heures cinquante-cinq. Huit heures cinquante-cinq oublie le ramonage, et neuf heures trente oublie la route ! |
| 05-question | Trois cheminées dessinées ; « 30 min chacune » ; une tasse : « pause : 15 min ». Choix A « 1 h 45 », B « 45 min », C « 2 h 15 ». | Question ! L'après-midi, elle ramone trois cheminées de trente minutes, et fait une pause de quinze minutes. Combien de temps en tout ? A : une heure quarante-cinq. B : quarante-cinq minutes. C : deux heures quinze. Mets pause, et choisis ! |
| 05b-reponse | « 3 × 30 = 90 min » ; « 90 + 15 = 105 min » ; « 105 min = 60 + 45 = 1 h 45 » ; le choix A s'éclaire. | Réponse A ! Trois fois trente, quatre-vingt-dix minutes. Plus quinze : cent cinq minutes. Soixante plus quarante-cinq : une heure quarante-cinq. Quarante-cinq minutes, c'est une seule cheminée et la pause ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je lis toutes les étapes » ; « je calcule étape par étape » ; « 80 min = 1 h 20 ». | On lit toutes les étapes, on les calcule l'une après l'autre, et on n'en oublie aucune. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La course d'orientation »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt ; Ti Margo, boussole et carte à la main, une balise orange et blanche ; « départ : 14 h 10 ». | Salut ! Je fais une course d'orientation dans la forêt. Je pars à quatorze heures dix. |
| 01-question | « 1re balise : 20 min » ; « puis l'arrivée : 35 min ». Choix A « 14 h 65 », B « 14 h 45 », C « 15 h 05 ». | Question ! Je mets vingt minutes jusqu'à la première balise, puis trente-cinq minutes jusqu'à l'arrivée. À quelle heure j'arrive ? A : quatorze heures soixante-cinq. B : quatorze heures quarante-cinq. C : quinze heures cinq. Mets pause, et choisis ! |
| 01b-reponse | « 14 h 10 + 20 min = 14 h 30 » ; « 14 h 30 + 35 min = 15 h 05 » ; le choix C s'éclaire. | Réponse C ! Quatorze heures dix plus vingt minutes : quatorze heures trente. Plus trente-cinq minutes : quinze heures cinq. Quatorze heures soixante-cinq, ça n'existe pas ! |
| 02-commentaire | Un court de tennis ; « 16 h 45 » ; « 1 h 30 » ; « ? ». | À toi : un match de tennis commence à seize heures quarante-cinq et dure une heure trente. À quelle heure finit-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 52 — `ce2_duree_defi` — « Défi des durées »

### Paysage (≈ 1 min 30) — « Le vernis du luthier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de bois clair ; Antoine, tablier de cuir, passe un pinceau de vernis sur une guitare ; des violons pendent au mur. | Salut ! Antoine est luthier : il fabrique des guitares et des violons à la main. Chaque étape a sa durée. |
| 01-minutes | « 1 h 10 » et « 75 min » côte à côte ; « 1 h 10 = 60 + 10 = 70 min ». | Pour comparer des durées, on les met toutes en minutes. Une heure dix, c'est soixante plus dix : soixante-dix minutes. |
| 02-comparer | « 70 min < 75 min ». | Soixante-dix minutes, c'est moins que soixante-quinze minutes. |
| 03-defi | « Défi ! » ; « je relis la question » ; « tout en minutes ». | Pour un défi, on relit bien la question, et on met tout dans la même unité. |
| 04-question | Trois étiquettes sur l'établi : A « ponçage : 1 h 20 », B « collage : 65 min », C « cordes : 1 h 15 ». | Question ! Quel travail dure le plus longtemps ? A : le ponçage, une heure vingt. B : le collage, soixante-cinq minutes. C : les cordes, une heure quinze. Mets pause, et choisis ! |
| 04b-reponse | Au mot : « 1 h 20 = 80 min » ; « 65 min » ; « 1 h 15 = 75 min » ; « 80 > 75 > 65 » ; le choix A s'éclaire. | Réponse A ! Une heure vingt, quatre-vingts minutes. Une heure quinze, soixante-quinze minutes. Et soixante-cinq minutes, c'est le plus court, même si soixante-cinq paraît un grand nombre ! |
| 05-question | La guitare ; « 4 couches de vernis » ; « 45 min chacune » ; « début : 9 h ». Choix A « 12 h 45 », B « 11 h 15 », C « 12 h ». | Question ! Antoine passe quatre couches de vernis, l'une après l'autre. Chacune sèche quarante-cinq minutes. Il commence à neuf heures. Quand la dernière est-elle sèche ? A : douze heures quarante-cinq. B : onze heures quinze. C : douze heures. Mets pause, et choisis ! |
| 05b-reponse | « 4 × 45 = 180 min » ; « 180 min = 3 h » ; « 9 h + 3 h = 12 h : midi » ; sous B : « 3 couches » ; le choix C s'éclaire. | Réponse C ! Quatre fois quarante-cinq, cent quatre-vingts minutes : trois heures. Neuf heures plus trois heures : midi, douze heures. Onze heures quinze, c'est trois couches seulement ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « pour comparer : tout en minutes » ; « 1 h 20 = 80 min » ; « je relis la question ». | Pour comparer des durées, on les met toutes en minutes. Et dans un défi, on relit la question jusqu'au bout. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les combats de judo »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tatami ; Ti Margo en kimono blanc, ceinture jaune ; un chronomètre géant. | Salut ! C'est mon tournoi de judo. J'ai trois combats aujourd'hui. |
| 01-question | « 3 combats de 4 min » ; « 2 pauses de 3 min ». Choix A « 14 min », B « 18 min », C « 7 min ». | Question ! Trois combats de quatre minutes, et deux pauses de trois minutes entre eux. Combien de temps en tout ? A : quatorze minutes. B : dix-huit minutes. C : sept minutes. Mets pause, et choisis ! |
| 01b-reponse | « 3 × 4 = 12 » ; « 2 × 3 = 6 » ; « 12 + 6 = 18 min » ; le choix B s'éclaire. | Réponse B ! Trois fois quatre, douze minutes de combat. Deux fois trois, six minutes de pause. Douze plus six : dix-huit minutes ! |
| 02-commentaire | Une piste ; « 1 tour = 2 min » ; « 1 h » ; « ? tours ». | À toi : je fais un tour de piste en deux minutes. Combien de tours en une heure ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 53 — `ce2_donnees_lire_tableau` — « Lire un tableau »

### Paysage (≈ 1 min 30) — « Les champignons de la champignonniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cave fraîche aux murs de pierre ; Clara, lampe frontale et bottes, cueille des champignons blancs dans de longs bacs ; des cagettes empilées. | Salut ! Clara est champignonniste : elle fait pousser des champignons dans une cave. Chaque jour, elle note sa cueillette dans un tableau. |
| 01-tableau | Un grand tableau, titre « Ma cueillette (en kilos) » ; colonne « jour » : lundi, mardi, mercredi, jeudi ; colonne « kilos » : 12, 9, 15, 11. | Voici son tableau. Le titre dit ce qu'il compte : les kilos de champignons. Une colonne pour les jours, une colonne pour les kilos. |
| 02-doigt | Une flèche orange se pose sur « mardi » et glisse sur la même ligne jusqu'à « 9 ». | Pour lire, je pose le doigt sur le jour, et je glisse sur la même ligne : mardi, neuf kilos. |
| 03-plus | La ligne « mercredi » s'éclaire : « 15 : le plus grand nombre ». | Le plus grand nombre, c'est quinze : mercredi, c'est le jour où elle a le plus cueilli. |
| 04-question | Le tableau ; la ligne « jeudi » a un point d'interrogation à côté. Choix A « 15 », B « 9 », C « 11 ». | Question ! Combien de kilos Clara a-t-elle cueillis jeudi ? A : quinze. B : neuf. C : onze. Mets pause, et choisis ! |
| 04b-reponse | La flèche glisse sur la ligne « jeudi » jusqu'à « 11 » ; sur « 15 » : « la ligne de mercredi » ; sur « 9 » : « la ligne de mardi » ; le choix C s'éclaire. | Réponse C ! Le doigt sur jeudi, je glisse sur la ligne : onze kilos. Quinze, c'est la ligne d'au-dessus, mercredi. Et neuf, c'est mardi : le doigt a glissé sur la mauvaise ligne ! |
| 05-question | Le tableau ; « le moins ? ». Choix A « mardi », B « mercredi », C « lundi ». | Question ! Quel jour Clara a-t-elle cueilli le moins de champignons ? A : mardi. B : mercredi. C : lundi. Mets pause, et choisis ! |
| 05b-reponse | Les kilos s'éclairent l'un après l'autre : « 12, 9, 15, 11 » ; « 9 : le plus petit » ; la ligne « mardi » s'éclaire ; le choix A s'éclaire. | Réponse A ! Douze, neuf, quinze, onze : le plus petit, c'est neuf, sur la ligne de mardi. Mercredi, c'est le plus grand ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je lis le titre » ; « le doigt sur la ligne » ; « je glisse jusqu'à la case ». | Je lis d'abord le titre. Puis je pose le doigt sur la ligne, et je glisse jusqu'à la bonne case. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les traces dans la neige »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt enneigée ; Ti Margo, bonnet et raquettes, un carnet à la main ; des traces de pattes dans la neige. | Salut ! Je compte les traces d'animaux dans la neige, et je les note dans un tableau. |
| 01-question | Le tableau : renard 3, lièvre 7, chevreuil 5, chaque animal dessiné à côté. Choix A « 3 », B « 7 », C « 5 ». | Question ! Combien de traces de lièvre ai-je comptées ? A : trois. B : sept. C : cinq. Mets pause, et choisis ! |
| 01b-reponse | La flèche glisse sur la ligne « lièvre » jusqu'à « 7 » ; le choix B s'éclaire. | Réponse B ! Le doigt sur le lièvre, je glisse sur la ligne : sept traces ! |
| 02-commentaire | Le même tableau ; « le moins ? ». | À toi : quel animal a laissé le moins de traces ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 54 — `ce2_donnees_double_entree` — « Lire un tableau à double entrée »

### Paysage (≈ 1 min 30) — « Les pelotes de la fileuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier chaud ; Léonie, tablier et foulard, file de la laine à son rouet ; des pelotes blanches, grises et brunes dans des paniers. | Salut ! Léonie est fileuse : avec son rouet, elle transforme la laine des moutons en fil. Elle compte ses pelotes dans un tableau. |
| 01-deux | Un tableau : à gauche les couleurs « blanche, grise, brune » ; en haut les jours « lundi, mardi, mercredi » ; blanche 4, 7, 5 ; grise 3, 6, 8 ; brune 9, 2, 5. | Ce tableau a deux entrées : les couleurs sur le côté, les jours en haut. |
| 02-croiser | Une flèche orange glisse le long de la ligne « grise », une flèche bleue descend la colonne « mardi » ; elles se croisent sur « 6 ». | Pour les pelotes grises de mardi, un doigt suit la ligne grise, l'autre descend la colonne mardi. Ils se croisent sur la case : six pelotes. |
| 03-tenir | « ligne ET colonne » ; « je ne lâche aucun doigt ». | On tient la ligne ET la colonne jusqu'au bout. On ne lâche aucun doigt ! |
| 04-question | Le tableau ; « brune, mardi ? ». Choix A « 6 », B « 2 », C « 9 ». | Question ! Combien de pelotes brunes Léonie a-t-elle filées mardi ? A : six. B : deux. C : neuf. Mets pause, et choisis ! |
| 04b-reponse | Les deux flèches : ligne « brune », colonne « mardi », croisement « 2 » ; sur « 6 » : « ligne lâchée » ; sur « 9 » : « colonne lâchée » ; le choix B s'éclaire. | Réponse B ! Ligne brune, colonne mardi : deux pelotes. Six, c'est la ligne grise : la ligne a été lâchée. Neuf, c'est lundi : la colonne a été lâchée ! |
| 05-question | Le tableau ; « 8 pelotes grises : quel jour ? ». Choix A « lundi », B « mardi », C « mercredi ». | Question ! Quel jour Léonie a-t-elle filé huit pelotes grises ? A : lundi. B : mardi. C : mercredi. Mets pause, et choisis ! |
| 05b-reponse | La flèche suit la ligne « grise » : « 3, 6, 8 » ; sur « 8 », elle remonte la colonne jusqu'à « mercredi » ; le choix C s'éclaire. | Réponse C ! Je suis la ligne grise : trois, six, huit. Puis je remonte la colonne du huit : mercredi ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « un doigt sur la ligne » ; « un doigt sur la colonne » ; « la case où ils se croisent ». | Dans un tableau à double entrée, un doigt suit la ligne, l'autre la colonne. La réponse est dans la case où ils se croisent. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les médailles du club »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase ; Ti Margo, survêtement du club, devant un tableau de médailles ; trois médailles qui brillent (or, argent, bronze). | Salut ! Voici les médailles de mon club de natation, dans un tableau. |
| 01-question | Le tableau : lignes « filles, garçons » ; colonnes « or, argent, bronze » ; filles 3, 5, 2 ; garçons 4, 1, 6. Choix A « 1 », B « 5 », C « 4 ». | Question ! Combien de médailles d'argent pour les garçons ? A : une. B : cinq. C : quatre. Mets pause, et choisis ! |
| 01b-reponse | Ligne « garçons », colonne « argent » : croisement « 1 » ; le choix A s'éclaire. | Réponse A ! Ligne des garçons, colonne argent : une médaille. Cinq, c'est l'argent des filles ! |
| 02-commentaire | Le même tableau ; « filles, bronze ? ». | À toi : combien de médailles de bronze pour les filles ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 55 — `ce2_donnees_completer_tableau` — « Compléter un tableau »

### Paysage (≈ 1 min 30) — « Les sabots du sabotier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier plein de copeaux ; Mathis, tablier de toile, creuse un sabot de bois avec une grande gouge ; des paires de sabots sur une étagère. | Salut ! Mathis est sabotier : il taille des sabots dans des morceaux de bois. Son tableau des paires a une case vide. |
| 01-total | Un tableau : « lundi 6 », « mardi ? », « mercredi 8 », « total 21 ». La case « total » s'éclaire : « tout ensemble ». | La ligne total, c'est toutes les paires ensemble. Ici, vingt et une paires sur les trois jours. |
| 02-manque | Une addition à trou s'écrit : « 6 + ? + 8 = 21 » ; « 6 + 8 = 14 ». | Lundi plus mardi plus mercredi, ça fait vingt et un. On connaît six et huit : six plus huit, quatorze. |
| 03-soustraire | « 21 − 14 = ? ». | La case vide, c'est le total moins ce qu'on connaît : vingt et un moins quatorze. |
| 04-question | Le tableau avec la case « mardi » vide et clignotante. Choix A « 7 », B « 35 », C « 14 ». | Question ! Combien de paires Mathis a-t-il taillées mardi ? A : sept. B : trente-cinq. C : quatorze. Mets pause, et choisis ! |
| 04b-reponse | « 21 − 14 = 7 » ; le 7 entre dans la case ; vérification « 6 + 7 + 8 = 21 » ; le choix A s'éclaire. | Réponse A ! Vingt et un moins quatorze, sept. Je vérifie : six plus sept plus huit, vingt et un. Trente-cinq, c'est tout additionner, le total aussi ! |
| 05-question | Un autre tableau : « rouges 9 », « bleus 6 », « verts 7 », « total ? ». Choix A « 16 », B « 15 », C « 22 ». | Question ! Il peint ses sabots : neuf rouges, six bleus, sept verts. Combien en tout ? A : seize. B : quinze. C : vingt-deux. Mets pause, et choisis ! |
| 05b-reponse | Au mot : « 9 + 6 = 15 » ; « 15 + 7 = 22 » ; 22 entre dans la case total ; sous 15 : « les verts oubliés » ; le choix C s'éclaire. | Réponse C ! Neuf plus six, quinze. Plus sept, vingt-deux. Quinze oublie les verts : le total réunit toute la colonne ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « total = tout additionner » ; « case vide = total − ce qu'on connaît » ; « je vérifie ». | Le total, c'est tout additionner. Une case vide, c'est le total moins ce qu'on connaît. Et je vérifie en additionnant. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les tirs au but »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un but de foot, un ballon ; Ti Margo, gants de gardien ; un tableau « buts marqués » : Léo 3, Sam ?, Nina 4, total 12. | Salut ! On s'entraîne aux tirs au but. J'ai noté les buts, mais une case est vide. |
| 01-question | Le tableau, la case de Sam clignote. Choix A « 19 », B « 5 », C « 7 ». | Question ! Combien de buts Sam a-t-il marqués ? A : dix-neuf. B : cinq. C : sept. Mets pause, et choisis ! |
| 01b-reponse | « 3 + 4 = 7 » ; « 12 − 7 = 5 » ; le 5 entre dans la case ; le choix B s'éclaire. | Réponse B ! Léo et Nina : trois plus quatre, sept. Douze moins sept : cinq buts pour Sam ! |
| 02-commentaire | Le tableau rempli ; « Nina + 2 » ; « total ? ». | À toi : si Nina avait marqué deux buts de plus, quel serait le total ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 56 — `ce2_donnees_lire_graphique` — « Lire un diagramme en barres »

### Paysage (≈ 1 min 30) — « Les escargots de l'héliciculteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un parc herbeux sous des filets verts ; Paul, bottes et casquette, ramasse des escargots dans un seau ; des planches de bois posées sur l'herbe. | Salut ! Paul est héliciculteur : il élève des escargots. Il dessine un diagramme de ses ramassages. |
| 01-diagramme | Un diagramme en barres sur quadrillage : lundi, mardi, mercredi, jeudi ; titre « escargots ramassés » ; barres de 3, 5, 2 et 4 carreaux. | Voici son diagramme. Une barre par jour. Plus la barre est haute, plus il a ramassé d'escargots. |
| 02-echelle | L'échelle s'écrit en grand : « 1 carreau = 10 escargots » ; les carreaux de la barre de mardi se comptent : 10, 20, 30, 40, 50. | Attention à l'échelle : un carreau vaut dix escargots. La barre de mardi a cinq carreaux : dix, vingt, trente, quarante, cinquante. |
| 03-lire | « mardi : 5 carreaux » ; « 5 × 10 = 50 ». | Cinq carreaux de dix : cinquante escargots mardi. |
| 04-question | La barre de jeudi s'éclaire, « ? ». Choix A « 4 », B « 40 », C « 20 ». | Question ! Combien d'escargots Paul a-t-il ramassés jeudi ? A : quatre. B : quarante. C : vingt. Mets pause, et choisis ! |
| 04b-reponse | Les carreaux de jeudi se comptent : « 10, 20, 30, 40 » ; « 4 carreaux, mais 1 carreau = 10 » ; sur 20 : « la barre d'à côté » ; le choix B s'éclaire. | Réponse B ! Quatre carreaux de dix : quarante escargots. Quatre, ce sont les carreaux sans l'échelle. Et vingt, c'est la barre d'à côté, mercredi ! |
| 05-question | Les barres de mardi et de mercredi côte à côte ; « combien de plus ? ». Choix A « 30 », B « 70 », C « 3 ». | Question ! Combien d'escargots de plus mardi que mercredi ? A : trente. B : soixante-dix. C : trois. Mets pause, et choisis ! |
| 05b-reponse | « 50 − 20 = 30 » ; 3 carreaux d'écart surlignés : « 3 × 10 = 30 » ; sous 70 : « 50 + 20 » ; le choix A s'éclaire. | Réponse A ! Cinquante moins vingt, trente. Trois carreaux d'écart, et chaque carreau vaut dix. Soixante-dix, c'est une addition : on demandait combien de plus ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je lis le titre et l'échelle » ; « je compte les carreaux » ; « 1 carreau = 10 ». | Je lis le titre et l'échelle. Je compte les carreaux de la barre, et je les multiplie par ce que vaut un carreau. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les dauphins du large »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La mer, des dauphins qui sautent ; Ti Margo, jumelles autour du cou, sur un voilier ; un diagramme « dauphins vus » : lundi, mardi, mercredi ; « 1 carreau = 2 dauphins ». | Salut ! Je compte les dauphins que je vois au large. Voici mon diagramme : un carreau vaut deux dauphins. |
| 01-question | La barre de mercredi : 3 carreaux. Choix A « 3 », B « 8 », C « 6 ». | Question ! Combien de dauphins ai-je vus mercredi ? A : trois. B : huit. C : six. Mets pause, et choisis ! |
| 01b-reponse | Les carreaux se comptent : « 2, 4, 6 » ; « 3 × 2 = 6 » ; le choix C s'éclaire. | Réponse C ! Trois carreaux de deux : deux, quatre, six dauphins. Trois, c'est oublier l'échelle ! |
| 02-commentaire | Le diagramme entier ; « le plus ? ». | À toi : quel jour ai-je vu le plus de dauphins ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 57 — `ce2_donnees_produire` — « Produire un tableau ou un diagramme en barres »

### Paysage (≈ 1 min 30) — « Les selles de la sellière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier qui sent le cuir ; Lou, tablier épais, coud une selle de cheval avec une alêne ; des selles sur des chevalets. | Salut ! Lou est sellière : elle coud à la main les selles des chevaux. Elle veut faire un diagramme des selles qu'elle a finies. |
| 01-tableau | Un tableau : « janvier 4 », « février 6 », « mars 3 ». À côté, un quadrillage vide. | D'abord, son tableau : quatre selles en janvier, six en février, trois en mars. |
| 02-axes | Deux axes se tracent ; sous l'axe du bas : « janvier, février, mars » ; à gauche : « 0, 1, 2, 3… » ; l'échelle : « 1 carreau = 1 selle ». | On trace deux axes. En bas, le nom des mois. Sur le côté, les nombres. Ici, un carreau vaut une selle. |
| 03-barre | La barre de janvier monte jusqu'à 4 ; un titre s'écrit en haut : « Mes selles finies ». | La barre de janvier monte jusqu'à quatre. Et on n'oublie pas le titre : il dit ce que l'on compte. |
| 04-question | Un nouveau quadrillage ; « 1 carreau = 2 selles » ; « février : 6 ». Choix A « 6 carreaux », B « 2 carreaux », C « 3 carreaux ». | Question ! Lou change d'échelle : un carreau vaut deux selles. Combien de carreaux pour la barre de février ? A : six carreaux. B : deux carreaux. C : trois carreaux. Mets pause, et choisis ! |
| 04b-reponse | La barre monte : « 2, 4, 6 » ; « 6 ÷ 2 = 3 carreaux » ; sous 6 : « l'échelle oubliée » ; le choix C s'éclaire. | Réponse C ! Deux, quatre, six : trois carreaux de deux selles. Six carreaux, c'est oublier que chaque carreau vaut deux ! |
| 05-question | Un diagramme avec trois barres, sans titre ni nom sous les barres. Choix A « la couleur », B « le nom des mois », C « une barre de plus ». | Question ! Ce diagramme n'a rien sous ses barres. Que faut-il ajouter pour le lire ? A : la couleur. B : le nom des mois. C : une barre de plus. Mets pause, et choisis ! |
| 05b-reponse | Les mois s'écrivent sous les barres : « janvier, février, mars » ; puis le titre ; le choix B s'éclaire. | Réponse B ! Sans étiquette, on ne sait pas de quoi parle chaque barre. Avec le nom des mois, et le titre, on peut lire le diagramme. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « un titre » ; « des étiquettes sous les barres » ; « une échelle : 1 carreau = ? ». | Un bon diagramme a un titre, une étiquette sous chaque barre, et une échelle qui dit ce que vaut un carreau. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les coccinelles des feuilles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jardin ; Ti Margo, loupe à la main, compte des coccinelles sur de grandes feuilles ; un quadrillage ; « 1 carreau = 2 coccinelles ». | Salut ! J'ai compté huit coccinelles. Je dessine leur barre : un carreau vaut deux coccinelles. |
| 01-question | La barre vide ; « 8 coccinelles ». Choix A « 4 », B « 10 », C « 8 ». | Question ! Combien de carreaux pour ma barre ? A : quatre. B : dix. C : huit. Mets pause, et choisis ! |
| 01b-reponse | La barre monte : « 2, 4, 6, 8 » ; « 4 carreaux » ; le choix A s'éclaire. | Réponse A ! Deux, quatre, six, huit : quatre carreaux de deux coccinelles ! |
| 02-commentaire | « 12 coccinelles » ; « ? carreaux ». | À toi : et pour douze coccinelles, combien de carreaux ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 58 — `ce2_donnees_interpreter` — « Interpréter des données »

### Paysage (≈ 1 min 30) — « Les bocaux de la conserveuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cuisine d'atelier ; Nadia, charlotte et tablier, remplit des bocaux de fruits ; un grand stérilisateur fume. | Salut ! Nadia est conserveuse : elle met les fruits en bocaux pour les garder tout l'hiver. Son diagramme raconte sa semaine. |
| 01-diagramme | Un diagramme : abricots 12, pêches 8, prunes 15, cerises 5 ; « 1 carreau = 1 bocal » ; chaque barre surmontée de son fruit. | Voici ses bocaux de la semaine. Une barre par fruit, et un carreau vaut un bocal. |
| 02-plus | La barre des prunes s'éclaire : « la plus haute : 15 ». | La barre la plus haute, ce sont les prunes : quinze bocaux. C'est le fruit qu'elle a le plus mis en bocaux. |
| 03-ecart | Les barres des abricots et des pêches côte à côte : « 12 − 8 = 4 ». | Pour savoir combien de plus, on compare deux barres : c'est une soustraction. Douze moins huit : quatre bocaux d'abricots de plus. |
| 04-question | Le diagramme entier ; « en tout ? ». Choix A « 40 », B « 15 », C « 35 ». | Question ! Combien de bocaux Nadia a-t-elle remplis en tout ? A : quarante. B : quinze. C : trente-cinq. Mets pause, et choisis ! |
| 04b-reponse | Au mot : « 12 + 8 = 20 » ; « 20 + 15 = 35 » ; « 35 + 5 = 40 » ; sous 35 : « les cerises oubliées » ; le choix A s'éclaire. | Réponse A ! Douze plus huit, vingt. Plus quinze, trente-cinq. Plus cinq, quarante. Trente-cinq oublie les cerises, et quinze, c'est seulement la plus haute barre ! |
| 05-question | Les barres des prunes et des pêches ; « combien de plus ? ». Choix A « 23 », B « 7 », C « 15 ». | Question ! Combien de bocaux de prunes de plus que de pêches ? A : vingt-trois. B : sept. C : quinze. Mets pause, et choisis ! |
| 05b-reponse | « 15 − 8 = 7 » ; l'écart de 7 carreaux surligné ; sous 23 : « 15 + 8 » ; le choix B s'éclaire. | Réponse B ! Quinze moins huit : sept bocaux de plus. Vingt-trois, c'est quinze plus huit : on a additionné au lieu de comparer ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « le plus : la plus haute barre » ; « combien de plus : une soustraction » ; « en tout : une addition ». | La plus haute barre, c'est le plus. Combien de plus, c'est une soustraction. En tout, c'est une addition de toutes les barres. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les nids de la falaise »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une falaise au-dessus de la mer, des oiseaux qui volent ; Ti Margo, jumelles ; un diagramme : mouettes 9, goélands 6, cormorans 3. | Salut ! Je compte les nids sur la falaise. Voici mon diagramme : mouettes, goélands, cormorans. |
| 01-question | Les barres des mouettes et des cormorans. Choix A « 12 », B « 3 », C « 6 ». | Question ! Combien de nids de mouettes de plus que de cormorans ? A : douze. B : trois. C : six. Mets pause, et choisis ! |
| 01b-reponse | « 9 − 3 = 6 » ; l'écart surligné ; le choix C s'éclaire. | Réponse C ! Neuf moins trois : six nids de plus. Douze, c'est une addition ! |
| 02-commentaire | Le diagramme entier ; « en tout ? ». | À toi : combien de nids en tout sur la falaise ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 59 — `ce2_donnees_probleme` — « Un problème à partir d'un tableau »

### Paysage (≈ 1 min 30) — « Les camions du terrassier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chantier de terre ; Yanis, casque et gilet orange, creuse avec une pelle à côté d'une petite pelleteuse ; des camions bennes chargés de terre. | Salut ! Yanis est terrassier : il creuse et déplace la terre avant de construire. Il note dans un tableau les camions de terre qui partent. |
| 01-tableau | Un tableau : « lundi 8 », « mardi 6 », « mercredi 10 » camions ; « 1 camion = 5 tonnes ». | Lundi, huit camions. Mardi, six. Mercredi, dix. Et chaque camion emporte cinq tonnes de terre. |
| 02-utile | « Je cherche les nombres utiles » ; « Lundi : combien de tonnes ? » ; « 8 » et « 5 » s'éclairent. | Pour un problème, je cherche d'abord les nombres utiles. Combien de tonnes lundi ? Il me faut huit et cinq. |
| 03-operation | « 8 camions × 5 tonnes = 40 tonnes ». | Huit camions de cinq tonnes : huit fois cinq, quarante tonnes. |
| 04-question | Le tableau ; « en tout ? ». Choix A « 10 », B « 24 », C « 4 ». | Question ! Combien de camions sont partis en tout sur les trois jours ? A : dix. B : vingt-quatre. C : quatre. Mets pause, et choisis ! |
| 04b-reponse | « 8 + 6 = 14 » ; « 14 + 10 = 24 » ; sous 10 : « un seul jour » ; le choix B s'éclaire. | Réponse B ! Huit plus six, quatorze. Plus dix, vingt-quatre camions. Dix, c'est seulement mercredi, et quatre, c'est une soustraction ! |
| 05-question | La ligne « mardi » s'éclaire ; « 1 camion = 5 tonnes ». Choix A « 11 », B « 50 », C « 30 ». | Question ! Combien de tonnes de terre sont parties mardi ? A : onze. B : cinquante. C : trente. Mets pause, et choisis ! |
| 05b-reponse | « 6 × 5 = 30 tonnes » ; sous 11 : « 6 + 5 » ; sous 50 : « la ligne de mercredi » ; le choix C s'éclaire. | Réponse C ! Six camions de cinq tonnes : six fois cinq, trente tonnes. Onze, c'est six plus cinq. Et cinquante, c'est mercredi : dix fois cinq ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je cherche les nombres utiles » ; « je choisis l'opération » ; « 6 × 5 = 30 ». | Je lis la question, je cherche les nombres utiles dans le tableau, puis je choisis la bonne opération. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les kilomètres de la semaine »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chemin de campagne ; Ti Margo, baskets et dossard, court ; un tableau « mes courses » : lundi 3 km, mercredi 5 km, samedi 8 km. | Salut ! Je m'entraîne pour un cross. Voici mes kilomètres de la semaine. |
| 01-question | Le tableau ; « en tout ? ». Choix A « 16 », B « 8 », C « 13 ». | Question ! Combien de kilomètres ai-je courus en tout ? A : seize. B : huit. C : treize. Mets pause, et choisis ! |
| 01b-reponse | « 3 + 5 = 8 » ; « 8 + 8 = 16 » ; le choix A s'éclaire. | Réponse A ! Trois plus cinq, huit. Plus huit, seize kilomètres ! |
| 02-commentaire | Le tableau ; « samedi − lundi ? ». | À toi : combien de kilomètres de plus le samedi que le lundi ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 60 — `ce2_donnees_defi` — « Défi avec des données »

### Paysage (≈ 1 min 30) — « Les filets de la ramendeuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un quai de pêche, des filets bleus étalés ; Jade, ciré jaune, répare un trou du filet avec une grande aiguille de bois. | Salut ! Jade est ramendeuse : elle répare à la main les filets des pêcheurs. Elle note les trous réparés le matin et l'après-midi. |
| 01-tableau | Un tableau à double entrée : lignes « matin », « après-midi » ; colonnes « lundi, mardi, mercredi » ; matin 7, 5, 9 ; après-midi 4, 8, 3. | Voici son tableau : le matin et l'après-midi sur le côté, les jours en haut. |
| 02-jour | La colonne « lundi » s'éclaire : « 7 + 4 = 11 ». | Pour une journée entière, j'additionne le matin et l'après-midi. Lundi : sept plus quatre, onze trous. |
| 03-defi | « Défi ! » ; « la plus grande case n'est pas forcément le plus grand jour ». | Attention : la plus grande case ne dit pas toujours le jour où elle a le plus travaillé. Il faut additionner ! |
| 04-question | Le tableau ; « le plus de trous en une journée ? ». Choix A « lundi », B « mercredi », C « mardi ». | Question ! Quel jour Jade a-t-elle réparé le plus de trous ? A : lundi. B : mercredi. C : mardi. Mets pause, et choisis ! |
| 04b-reponse | Sous chaque colonne : « 11 », « 5 + 8 = 13 », « 9 + 3 = 12 » ; « 13 » s'éclaire ; sur le 9 : « la plus grande case, mais 12 » ; le choix C s'éclaire. | Réponse C ! Lundi, onze. Mardi, cinq plus huit, treize. Mercredi, neuf plus trois, douze. Mardi gagne ! Mercredi a la plus grande case, neuf, mais pas le plus grand total ! |
| 05-question | La ligne « matin » et la ligne « après-midi » ; « combien de plus le matin ? ». Choix A « 6 », B « 36 », C « 21 ». | Question ! Sur les trois jours, combien de trous de plus le matin que l'après-midi ? A : six. B : trente-six. C : vingt et un. Mets pause, et choisis ! |
| 05b-reponse | « 7 + 5 + 9 = 21 » ; « 4 + 8 + 3 = 15 » ; « 21 − 15 = 6 » ; sous 21 : « le matin seul » ; le choix A s'éclaire. | Réponse A ! Le matin : sept plus cinq plus neuf, vingt et un. L'après-midi : quatre plus huit plus trois, quinze. Vingt et un moins quinze : six. Vingt et un, c'est le matin seul ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je relis la question » ; « j'additionne ce qui va ensemble » ; « je compare les totaux ». | Dans un défi, je relis la question. J'additionne ce qui va ensemble, puis je compare les totaux. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tournoi de volley »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de volley, un filet ; Ti Margo, genouillères, ballon à la main ; un tableau « entraînement » : « 1er match : 25 et 18 » ; « 2e match : 20 et 25 ». | Salut ! À l'entraînement de volley, mon équipe a joué deux petits matchs de deux sets d'entraînement. Voici nos points. |
| 01-question | Le tableau ; « le plus de points ? ». Choix A « le 1er », B « le 2e », C « pareil ». | Question ! Quel match nous a rapporté le plus de points ? A : le premier. B : le deuxième. C : pareil. Mets pause, et choisis ! |
| 01b-reponse | « 25 + 18 = 43 » ; « 20 + 25 = 45 » ; « 45 > 43 » ; le choix B s'éclaire. | Réponse B ! Premier match : vingt-cinq plus dix-huit, quarante-trois. Deuxième : vingt plus vingt-cinq, quarante-cinq. Le deuxième gagne ! |
| 02-commentaire | Le tableau ; « en tout ? ». | À toi : combien de points avons-nous marqués en tout ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
