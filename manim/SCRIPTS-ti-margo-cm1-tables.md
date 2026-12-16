# Ti Margo : fin du CM1, lot 3, les tables de multiplication 1/2 (11 micros, n° 17 à 27), paysage + short, 16/12/2026

Plan : `manim/REPRISE-ti-margo-cm1-fin.md` (lot 3). Micros, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm1/microSkills.ts` : `table_2` à `table_10`,
`tables_melangees`, `tables_trous`. (`tables_defi` ouvre le lot 4.)
Périmètre, astuces et pièges : banque du coach `lib/tutor-v4/questionBank/cm1/maths/multiplication-table.bank.ts` (fonction `astuce` : × 2 le double,
× 3 le double plus une fois, × 4 le double du double, × 5 la moitié de × 10, × 6 = 5 fois + 1 fois, × 7 = 5 fois + 2 fois, × 8 trois doubles,
× 9 = 10 fois − 1 fois, × 10 des dizaines ; facteur manquant ; lien avec la division).

Règles suivies (les mêmes qu'aux lots 1 et 2) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, et la question vient de son travail. Métiers aux noms COURANTS :
  loueuse de skis, steward, laveuse de voitures, manucure, professeur de guitare, aide-soignant, réparateur de parapluies, repasseuse, secouriste,
  traiteur, projectionniste (6 femmes, 5 hommes). Grep du 16/12 sur tous les `manim/SCRIPTS-ti-margo-*.md` : aucun déjà pris comme métier. Écartés car
  déjà pris : pompière, livreuse, foraine, ambulancière, pharmacien, infirmier. Aucun lieu nommé.
- La table vient d'un vrai objet : 2 skis, 3 sièges, 4 roues, 5 ongles, 6 cordes, 7 jours, 8 baleines de parapluie, 9 chemises, 10 pansements.
- Shorts : sport (tandem, futsal, water-polo, baseball, plongeon, VTT) et nature (tricératops, dromadaires, flocons de neige, scorpions, écrevisses).
  Le baseball a déjà servi une fois au CE2, pour le losange du terrain. Aucune touche réunionnaise dans ce lot.
- Paysages 17 à 25 : compter de n en n, une astuce, puis Q1 « combien en tout ? » et Q2 à l'envers « combien de groupes ? ».
- Jamais « on ajoute un zéro » pour × 10 : les unités deviennent des dizaines.
- Compte à rebours de 8 s, barre visible. 33 questions : 11 A, 11 B, 11 C ; dans un épisode, A, B et C une fois chacune ; choix chiffrés jamais rangés.
  Chaque mauvais choix est produit par l'erreur que la voix explique (recalculé un par un, y compris par script : addition, double ou moitié oubliés,
  une fois de trop ou de moins, soustraction, « 70 − 9 » au lieu de « 70 − 7 »).
- Ceinture blanche. Chaque nombre dit est écrit à l'écran au moment où il est dit ; jamais le résultat avant la réponse.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons des lots passés : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; objets à compter bien séparés (les tasses collées du lot 1 !).

État : « Go voix CM1 17-27 » de Frédéric le 16/12/2026, sans retouche. Socle fait : JSON, WAV, instants des mots, séries, dessins communs `films/margo-dessins-cm1-tables.js`.

Séries prévues : `margo-ta-cm1` (shorts) et `margo-ta-cm1-paysage`. YouTube : une paire par jour, du 05/09/2028 au 15/09/2028 (pré-réservé).
Dossiers R2 : `cm1/maths/ti-margo/<num>-cm1-<ep>/`, numéros 17 à 27.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 17 | `table_2` | table-2 | Les skis de la loueuse | Les tandems | B, A · C | 05/09/2028 |
| 18 | `table_3` | table-3 | Les sièges du steward | Les tricératops | C, B · A | 06/09/2028 |
| 19 | `table_4` | table-4 | Les roues de la laveuse de voitures | Les dromadaires | A, C · B | 07/09/2028 |
| 20 | `table_5` | table-5 | Les ongles de la manucure | Les équipes de futsal | C, A · B | 08/09/2028 |
| 21 | `table_6` | table-6 | Les guitares du professeur | Les flocons de neige | B, C · A | 09/09/2028 |
| 22 | `table_7` | table-7 | Le calendrier de l'aide-soignant | Le water-polo | A, B · C | 10/09/2028 |
| 23 | `table_8` | table-8 | Les parapluies du réparateur | Les scorpions | B, C · A | 11/09/2028 |
| 24 | `table_9` | table-9 | Les chemises de la repasseuse | Les équipes de baseball | C, A · B | 12/09/2028 |
| 25 | `table_10` | table-10 | Les pansements de la secouriste | Les écrevisses | A, B · C | 13/09/2028 |
| 26 | `tables_melangees` | tables-melangees | Les plateaux du traiteur | Le concours de plongeon | B, A · C | 14/09/2028 |
| 27 | `tables_trous` | tables-trous | Les chaises de la projectionniste | Les tours de VTT | C, B · A | 15/09/2028 |

---

## 17 — `table_2` — « Connaître la table de 2 »

### Paysage (≈ 1 min 30) — « Les skis de la loueuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un magasin au pied des pistes ; Capucine, bonnet et tablier, règle une fixation ; au mur, des skis debout, deux par deux ; « 1 paire = 2 skis ». | Salut ! Capucine est loueuse de skis : elle règle les fixations, aiguise les bords, et prête les skis par paires. Une paire, c'est deux skis. |
| 01-double | 6 paires de skis debout ; « 6 × 2 = 2 × 6 » ; « 6 + 6 = 12 ». | Six clients arrivent : il faut six paires. Six fois deux, c'est le double de six. Six plus six : douze skis. |
| 02-pairs | Sous les 6 paires, au mot : « 2 », « 4 », « 6 », « 8 », « 10 », « 12 » ; puis « nombres pairs : 0, 2, 4, 6, 8 au bout ». | Je compte de deux en deux : deux, quatre, six, huit, dix, douze. Ce sont des nombres pairs : ils finissent toujours par zéro, deux, quatre, six ou huit. |
| 03-voisin | « 9 × 2 = ? » ; « 10 × 2 = 20 » ; une paire s'en va : « 20 − 2 = 18 ». | Neuf fois deux ? Je pars du double de dix, vingt, et j'enlève une paire : dix-huit. |
| 04-question | 8 clients en file devant le comptoir, sans skis ; « 1 paire chacun ». Choix A « 10 », B « 16 », C « 14 ». | Question ! Huit clients attendent, une paire chacun. Combien de skis faut-il ? A : dix. B : seize. C : quatorze. Mets pause, et choisis ! |
| 04b-reponse | « 8 × 2 = 8 + 8 = 16 » ; sous A : « 8 + 2 » ; sous C : « 7 × 2 » ; le choix B s'éclaire. | Réponse B ! Le double de huit : huit plus huit, seize skis. A ajoute deux au lieu de doubler. Et C oublie un client : sept fois deux, quatorze ! |
| 05-question | Le soir, 14 skis rentrés, en tas ; « 14 skis = ? paires ». Choix A « 7 », B « 28 », C « 12 ». | Question ! Le soir, quatorze skis sont rentrés. Combien de paires ? A : sept. B : vingt-huit. C : douze. Mets pause, et choisis ! |
| 05b-reponse | Les skis se rangent deux par deux ; « 7 × 2 = 14 » ; « la moitié de 14 = 7 » ; sous B : « le double de 14 » ; sous C : « 14 − 2 » ; le choix A s'éclaire. | Réponse A ! Sept fois deux, quatorze. Sept, c'est la moitié de quatorze. B prend le double au lieu de la moitié, et C enlève seulement deux skis ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. fois 2 : le double » ; « 2. le résultat est toujours pair » ; « 3. à l'envers : la moitié ». | Fois deux, c'est le double. Le résultat est toujours un nombre pair. Et dans l'autre sens, je prends la moitié. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les tandems »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une route au bord d'un champ ; Ti Margo, casque sur la tête, à l'arrière d'un vélo tandem ; « 1 tandem = 2 cyclistes ». | Salut ! Aujourd'hui, je roule en tandem : un seul vélo, mais deux cyclistes ! |
| 01-question | 9 tandems vides alignés au départ ; « 9 × 2 = ? ». Choix A « 11 », B « 20 », C « 18 ». | Question ! Neuf tandems prennent le départ, tous complets. Combien de cyclistes ? A : onze. B : vingt. C : dix-huit. Mets pause, et choisis ! |
| 01b-reponse | Les cyclistes montent deux par deux ; « 9 + 9 = 18 » ; sous A : « 9 + 2 » ; sous B : « 10 × 2 » ; le choix C s'éclaire. | Réponse C ! Le double de neuf : neuf plus neuf, dix-huit cyclistes. A ajoute deux au lieu de doubler, et B compte un tandem de trop ! |
| 02-commentaire | « 12 cyclistes : ? tandems ». | À toi : combien de tandems pour douze cyclistes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 18 — `table_3` — « Connaître la table de 3 »

### Paysage (≈ 1 min 30) — « Les sièges du steward »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | L'allée d'un avion ; Dylan, uniforme bleu et foulard, vérifie une ceinture ; à gauche de l'allée, des rangées de 3 sièges ; « 3 sièges ». | Salut ! Dylan est steward : dans l'avion, il accueille les passagers, vérifie les ceintures et sert les repas. De ce côté de l'allée, les sièges vont par trois. |
| 01-compter | 4 rangées de 3 sièges ; au mot : « 3 », « 6 », « 9 », « 12 » ; « 4 × 3 = 12 ». | Quatre rangées. Je compte de trois en trois : trois, six, neuf, douze. Quatre fois trois, douze sièges. |
| 02-astuce | « 7 × 3 = ? » ; « 2 × 7 = 14 » ; « 14 + 7 = 21 ». | Sept fois trois ? Fois trois, c'est le double, plus encore une fois. Le double de sept, quatorze. Plus sept, vingt et un. |
| 03-controle | « 21 → 2 + 1 = 3 » ; « 27 → 2 + 7 = 9 » ; « 3, 6 ou 9 : c'est bon ✔ ». | Pour vérifier, j'additionne les chiffres. Vingt et un : deux plus un, trois. Vingt-sept : deux plus sept, neuf. Dans la table de trois, je trouve toujours trois, six ou neuf ! |
| 04-question | 6 rangées de 3 sièges vides, ceintures posées, sans total ; « 6 × 3 = ? ». Choix A « 12 », B « 9 », C « 18 ». | Question ! Dylan vérifie six rangées de trois ceintures. Combien de ceintures ? A : douze. B : neuf. C : dix-huit. Mets pause, et choisis ! |
| 04b-reponse | « 2 × 6 = 12 » ; « 12 + 6 = 18 » ; sous A : « seulement le double » ; sous B : « 6 + 3 » ; le choix C s'éclaire. | Réponse C ! Le double de six, douze, plus six : dix-huit ceintures. A s'arrête au double. Et B additionne six et trois ! |
| 05-question | Un chariot avec 24 plateaux-repas ; « 3 par rangée » ; « ? × 3 = 24 ». Choix A « 21 », B « 8 », C « 9 ». | Question ! Dylan a vingt-quatre plateaux-repas, trois par rangée. Combien de rangées peut-il servir ? A : vingt et un. B : huit. C : neuf. Mets pause, et choisis ! |
| 05b-reponse | « 8 × 3 = 24 » ; 8 rangées s'allument ; sous A : « 24 − 3 » ; sous C : « 9 × 3 = 27 » ; le choix B s'éclaire. | Réponse B ! Huit fois trois, vingt-quatre : huit rangées. A enlève trois au lieu de chercher dans la table. Et neuf fois trois, c'est vingt-sept : il manquerait des plateaux ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. fois 3 : le double, plus encore une fois » ; « 2. je vérifie avec la somme des chiffres : 3, 6 ou 9 ». | Fois trois, c'est le double, plus encore une fois. Et pour vérifier, j'additionne les chiffres : je dois trouver trois, six ou neuf. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les tricératops »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plaine de fougères géantes ; Ti Margo, chapeau d'explorateur, devant un tricératops paisible ; « 3 cornes ». | Salut ! J'ai remonté le temps, jusqu'aux dinosaures ! Le tricératops a trois cornes sur la tête. |
| 01-question | 9 tricératops en troupeau, sans total ; « 9 × 3 = ? ». Choix A « 27 », B « 12 », C « 18 ». | Question ! Neuf tricératops, trois cornes chacun. Combien de cornes ? A : vingt-sept. B : douze. C : dix-huit. Mets pause, et choisis ! |
| 01b-reponse | « 2 × 9 = 18 » ; « 18 + 9 = 27 » ; sous B : « 9 + 3 » ; sous C : « seulement le double » ; le choix A s'éclaire. | Réponse A ! Le double de neuf, dix-huit, plus neuf : vingt-sept cornes. B additionne neuf et trois, et C s'arrête au double ! |
| 02-commentaire | « 15 cornes : ? tricératops ». | À toi : je compte quinze cornes derrière un rocher. Combien de tricératops ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 19 — `table_4` — « Connaître la table de 4 »

### Paysage (≈ 1 min 30) — « Les roues de la laveuse de voitures »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une station de lavage ; Morgane, bottes et combinaison bleue, éponge pleine de mousse, frotte la roue d'une voiture ; « 4 roues ». | Salut ! Morgane est laveuse de voitures : elle frotte, elle rince, elle fait briller. Le plus long, ce sont les roues : quatre par voiture. |
| 01-compter | 5 voitures ; au mot : « 4 », « 8 », « 12 », « 16 », « 20 » ; « 5 × 4 = 20 ». | Cinq voitures. Je compte de quatre en quatre : quatre, huit, douze, seize, vingt. Cinq fois quatre, vingt roues. |
| 02-double | « 7 × 4 = ? » ; « 7 → 14 → 28 », deux flèches « double ». | Sept fois quatre ? Fois quatre, c'est le double du double. Le double de sept, quatorze. Le double de quatorze, vingt-huit. |
| 03-voisin | « 9 × 4 = ? » ; « 10 × 4 = 40 » ; une voiture s'en va : « 40 − 4 = 36 ». | Et neuf fois quatre ? Dix voitures, quarante roues. J'enlève une voiture, donc quatre roues : trente-six. |
| 04-question | 6 voitures pleines de mousse, sans total ; « 6 × 4 = ? ». Choix A « 24 », B « 10 », C « 12 ». | Question ! Six voitures attendent. Combien de roues à frotter ? A : vingt-quatre. B : dix. C : douze. Mets pause, et choisis ! |
| 04b-reponse | « 6 → 12 → 24 » ; sous B : « 6 + 4 » ; sous C : « un seul double » ; le choix A s'éclaire. | Réponse A ! Le double de six, douze. Le double de douze, vingt-quatre roues. B additionne six et quatre, et C s'arrête au premier double ! |
| 05-question | Un compteur « 32 roues lavées » ; « ? × 4 = 32 ». Choix A « 16 », B « 28 », C « 8 ». | Question ! Ce soir, Morgane a lavé trente-deux roues. Combien de voitures ? A : seize. B : vingt-huit. C : huit. Mets pause, et choisis ! |
| 05b-reponse | « 32 → 16 → 8 », deux flèches « moitié » ; « 8 × 4 = 32 » ; sous A : « une seule moitié » ; sous B : « 32 − 4 » ; le choix C s'éclaire. | Réponse C ! À l'envers, je prends la moitié de la moitié : seize, puis huit. Huit fois quatre, trente-deux. A s'arrête à la première moitié, et B enlève seulement quatre roues ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. fois 4 : le double du double » ; « 2. à l'envers : la moitié de la moitié ». | Fois quatre, c'est le double du double. Et dans l'autre sens, je prends la moitié de la moitié. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les dromadaires »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Des dunes au soleil ; Ti Margo, foulard sur la tête, à côté d'un dromadaire à une bosse ; « 4 pattes ». | Salut ! Une caravane traverse le désert. Chaque dromadaire a une bosse, et quatre pattes. |
| 01-question | 9 dromadaires en file sur la dune, sans total ; « 9 × 4 = ? ». Choix A « 18 », B « 36 », C « 13 ». | Question ! Neuf dromadaires marchent en file. Combien de pattes ? A : dix-huit. B : trente-six. C : treize. Mets pause, et choisis ! |
| 01b-reponse | « 9 → 18 → 36 », deux flèches « double » ; sous A : « un seul double » ; sous C : « 9 + 4 » ; le choix B s'éclaire. | Réponse B ! Le double de neuf, dix-huit. Le double de dix-huit, trente-six pattes. A oublie le deuxième double, et C additionne neuf et quatre ! |
| 02-commentaire | « 28 pattes : ? dromadaires ». | À toi : combien de dromadaires pour vingt-huit pattes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 20 — `table_5` — « Connaître la table de 5 »

### Paysage (≈ 1 min 30) — « Les ongles de la manucure »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un petit salon clair ; Kenza, blouse rose, lime l'ongle d'un client ; des flacons de vernis de toutes les couleurs ; « 1 main = 5 ongles ». | Salut ! Kenza est manucure : elle lime, soigne et colore les ongles. Une main, cinq ongles. |
| 01-compter | 3 mains ; au mot : « 5 », « 10 », « 15 » ; « 3 × 5 = 15 ». | Trois mains : cinq, dix, quinze. Trois fois cinq, quinze ongles. |
| 02-moitie | « 8 × 5 = ? » ; « 8 × 10 = 80 » ; flèche « la moitié » ; « 40 ». | Huit fois cinq ? Cinq, c'est la moitié de dix. Huit fois dix, quatre-vingts. La moitié : quarante. |
| 03-fin | « 6 × 5 = 30 » ; « 7 × 5 = 35 » ; « 0 » et « 5 » du bout en couleur. | Regarde le dernier chiffre : six fois cinq, trente. Sept fois cinq, trente-cinq. Dans la table de cinq, ça finit toujours par zéro ou par cinq ! |
| 04-question | 9 mains aux ongles vernis, sans total ; « 9 × 5 = ? ». Choix A « 90 », B « 14 », C « 45 ». | Question ! Kenza a déjà verni neuf mains. Combien d'ongles ? A : quatre-vingt-dix. B : quatorze. C : quarante-cinq. Mets pause, et choisis ! |
| 04b-reponse | « 9 × 10 = 90 » ; « la moitié de 90 = 45 » ; sous A : « fois 10 » ; sous B : « 9 + 5 » ; le choix C s'éclaire. | Réponse C ! Neuf fois dix, quatre-vingt-dix. La moitié : quarante-cinq ongles. A oublie de prendre la moitié, et B additionne neuf et cinq ! |
| 05-question | 25 flacons de vernis sur une table, un meuble à tiroirs ; « 5 par tiroir » ; « ? × 5 = 25 ». Choix A « 5 », B « 20 », C « 6 ». | Question ! Kenza range vingt-cinq flacons, cinq par tiroir. Combien de tiroirs remplit-elle ? A : cinq. B : vingt. C : six. Mets pause, et choisis ! |
| 05b-reponse | « 5 × 5 = 25 » ; 5 tiroirs pleins ; sous B : « 25 − 5 » ; sous C : « 6 × 5 = 30 » ; le choix A s'éclaire. | Réponse A ! Cinq fois cinq, vingt-cinq : cinq tiroirs. B enlève cinq au lieu de chercher dans la table. Et six fois cinq, c'est trente : un tiroir de trop ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. fois 5 : la moitié de fois 10 » ; « 2. le résultat finit par 0 ou par 5 ». | Fois cinq, c'est la moitié de fois dix. Et le résultat finit toujours par zéro ou par cinq. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les équipes de futsal »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase, un petit terrain ; Ti Margo en maillot, ballon au pied ; « 1 équipe = 5 joueurs ». | Salut ! Je joue au futsal : c'est du foot en salle. Sur le terrain, une équipe a cinq joueurs. |
| 01-question | 8 maillots de couleurs différentes, un par équipe ; « 8 × 5 = ? ». Choix A « 13 », B « 40 », C « 35 ». | Question ! Huit équipes sont au tournoi, cinq joueurs dans chacune. Combien de joueurs ? A : treize. B : quarante. C : trente-cinq. Mets pause, et choisis ! |
| 01b-reponse | « 8 × 10 = 80 » ; « la moitié de 80 = 40 » ; sous A : « 8 + 5 » ; sous C : « 7 × 5 » ; le choix B s'éclaire. | Réponse B ! Huit fois dix, quatre-vingts. La moitié : quarante joueurs. A additionne huit et cinq, et C oublie une équipe ! |
| 02-commentaire | « 45 joueurs : ? équipes ». | À toi : quarante-cinq joueurs, combien d'équipes de cinq ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 21 — `table_6` — « Connaître la table de 6 »

### Paysage (≈ 1 min 30) — « Les guitares du professeur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de musique, des guitares accrochées au mur ; Mehdi, sur un tabouret, change une corde ; « 1 guitare = 6 cordes ». | Salut ! Mehdi est professeur de guitare : il apprend les notes à ses élèves, et il change les cordes usées. Une guitare, six cordes. |
| 01-compter | 3 guitares ; au mot : « 6 », « 12 », « 18 » ; « 3 × 6 = 18 ». | Trois guitares : six, douze, dix-huit. Trois fois six, dix-huit cordes. |
| 02-decouper | « 7 × 6 = 6 × 7 » ; « 5 × 7 = 35 » ; « 35 + 7 = 42 ». | Sept fois six ? C'est pareil que six fois sept. Six, c'est cinq plus un. Cinq fois sept, trente-cinq. Plus sept, quarante-deux. |
| 03-pairs | « 6 × 2 = 12 » ; « 6 × 4 = 24 » ; « 6 × 8 = 48 » ; le « 2 », le « 4 », le « 8 » du bout en couleur. | Un petit secret : six fois deux, douze. Six fois quatre, vingt-quatre. Six fois huit, quarante-huit. Avec deux, quatre ou huit, le résultat finit par le même chiffre ! |
| 04-question | 9 guitares sans cordes, sans total ; « 9 × 6 = ? ». Choix A « 45 », B « 54 », C « 15 ». | Question ! Mehdi change toutes les cordes de neuf guitares. Combien de cordes ? A : quarante-cinq. B : cinquante-quatre. C : quinze. Mets pause, et choisis ! |
| 04b-reponse | « 5 × 9 = 45 » ; « 45 + 9 = 54 » ; sous A : « seulement 5 fois 9 » ; sous C : « 9 + 6 » ; le choix B s'éclaire. | Réponse B ! Cinq fois neuf, quarante-cinq, plus neuf : cinquante-quatre cordes. A oublie d'ajouter le dernier neuf, et C additionne neuf et six ! |
| 05-question | Une boîte de 30 cordes neuves ; « 6 par guitare » ; « ? × 6 = 30 ». Choix A « 6 », B « 24 », C « 5 ». | Question ! Dans sa boîte, il reste trente cordes. Combien de guitares peut-il équiper ? A : six. B : vingt-quatre. C : cinq. Mets pause, et choisis ! |
| 05b-reponse | « 5 × 6 = 30 » ; 5 guitares équipées ; sous A : « 6 × 6 = 36 » ; sous B : « 30 − 6 » ; le choix C s'éclaire. | Réponse C ! Cinq fois six, trente : cinq guitares. Pour six guitares, il faudrait trente-six cordes. Et B enlève six au lieu de chercher dans la table ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. 6 fois : 5 fois, plus encore une fois » ; « 2. 7 × 6 = 6 × 7 = 42 ». | Six fois, c'est cinq fois, plus encore une fois. Et l'ordre ne change rien : sept fois six et six fois sept font quarante-deux. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les flocons de neige »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un jour d'hiver, la neige tombe ; Ti Margo, bonnet et écharpe, regarde un flocon à la loupe ; « 6 branches ». | Salut ! Il neige ! À la loupe, ce flocon est une étoile : il a six branches. |
| 01-question | 8 flocons sur la manche du manteau, sans total ; « 8 × 6 = ? ». Choix A « 48 », B « 14 », C « 40 ». | Question ! Huit flocons tombent sur ma manche, six branches chacun. Combien de branches ? A : quarante-huit. B : quatorze. C : quarante. Mets pause, et choisis ! |
| 01b-reponse | « 5 × 8 = 40 » ; « 40 + 8 = 48 » ; sous B : « 8 + 6 » ; sous C : « seulement 5 fois 8 » ; le choix A s'éclaire. | Réponse A ! Cinq fois huit, quarante, plus huit : quarante-huit branches. B additionne huit et six, et C oublie d'ajouter le dernier huit ! |
| 02-commentaire | « 6 flocons : ? branches ». | À toi : combien de branches pour six flocons ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 22 — `table_7` — « Connaître la table de 7 »

### Paysage (≈ 1 min 30) — « Le calendrier de l'aide-soignant »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une chambre d'hôpital claire ; Gaël, tunique blanche, aide une dame âgée à marcher ; au mur, un grand calendrier, 7 cases par ligne ; « 1 semaine = 7 jours ». | Salut ! Gaël est aide-soignant : à l'hôpital, il aide les malades à se laver, à manger et à marcher. Au mur, il y a un calendrier : une semaine, sept jours. |
| 01-compter | 3 lignes du calendrier ; au mot, au bout de chaque ligne : « 7 », « 14 », « 21 » ; « 3 × 7 = 21 ». | Chaque ligne compte sept jours. Sept, quatorze, vingt et un. Trois fois sept : trois semaines, vingt et un jours. |
| 02-decouper | 8 lignes du calendrier coupées en 5 colonnes et 2 colonnes ; « 8 × 5 = 40 » ; « 8 × 2 = 16 » ; « 40 + 16 = 56 ». | Huit semaines ? Je coupe le sept : cinq plus deux. Huit fois cinq, quarante. Huit fois deux, seize. Quarante plus seize, cinquante-six jours. |
| 03-carre | Un carré de 7 lignes et 7 colonnes ; « 35 + 14 = 49 » ; « 7 × 7 = 49 ». | Et sept fois sept ? Sept fois cinq, trente-cinq, plus sept fois deux, quatorze : quarante-neuf. Celui-là, apprends-le par cœur ! |
| 04-question | Un garçon avec une jambe dans le plâtre ; « 6 semaines = ? jours ». Choix A « 42 », B « 13 », C « 30 ». | Question ! Adam garde son plâtre six semaines. Combien de jours ? A : quarante-deux. B : treize. C : trente. Mets pause, et choisis ! |
| 04b-reponse | « 6 × 5 = 30 » ; « 6 × 2 = 12 » ; « 30 + 12 = 42 » ; sous B : « 6 + 7 » ; sous C : « seulement 6 × 5 » ; le choix A s'éclaire. | Réponse A ! Six fois cinq, trente, plus six fois deux, douze : quarante-deux jours. B additionne six et sept. Et C oublie les deux autres jours de chaque semaine ! |
| 05-question | Une dame sourit sur le pas de la porte, sa valise à la main ; « 63 jours = ? semaines ». Choix A « 56 », B « 9 », C « 10 ». | Question ! Madame Rose rentre chez elle après soixante-trois jours. Combien de semaines ? A : cinquante-six. B : neuf. C : dix. Mets pause, et choisis ! |
| 05b-reponse | « 9 × 7 = 63 » ; sous A : « 63 − 7 » ; sous C : « 10 × 7 = 70 » ; le choix B s'éclaire. | Réponse B ! Neuf fois sept, soixante-trois : neuf semaines. A enlève sept au lieu de chercher dans la table. Et dix fois sept, c'est soixante-dix : une semaine de trop ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. fois 7 : fois 5, plus fois 2 » ; « 2. par cœur : 7 × 7 = 49 ». | Fois sept, c'est fois cinq, plus fois deux. Et je sais par cœur : sept fois sept, quarante-neuf. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le water-polo »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piscine, deux buts flottants ; Ti Margo, bonnet à oreillettes, un ballon jaune à la main ; « 1 équipe = 7 joueurs ». | Salut ! Je joue au water-polo, une sorte de handball dans l'eau. Une équipe a sept joueurs dans le bassin. |
| 01-question | 8 bonnets de couleurs différentes, un par équipe ; « 8 × 7 = ? ». Choix A « 49 », B « 15 », C « 56 ». | Question ! Huit équipes, sept joueurs dans chacune. Combien de joueurs ? A : quarante-neuf. B : quinze. C : cinquante-six. Mets pause, et choisis ! |
| 01b-reponse | « 8 × 5 = 40 » ; « 8 × 2 = 16 » ; « 40 + 16 = 56 » ; sous A : « 7 × 7 » ; sous B : « 8 + 7 » ; le choix C s'éclaire. | Réponse C ! Huit fois cinq, quarante, plus huit fois deux, seize : cinquante-six joueurs. A oublie une équipe, et B additionne huit et sept ! |
| 02-commentaire | « 28 joueurs : ? équipes ». | À toi : vingt-huit joueurs, combien d'équipes de sept ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 23 — `table_8` — « Connaître la table de 8 »

### Paysage (≈ 1 min 30) — « Les parapluies du réparateur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite boutique ; Loïc, tablier et pince à la main, recoud un grand parapluie ouvert ; ses 8 tiges s'allument ; « 8 baleines ». | Salut ! Loïc est réparateur de parapluies : il redresse les tiges et recoud la toile. Ces tiges s'appellent des baleines. Ici, chaque parapluie en a huit. |
| 01-compter | 4 parapluies vus de dessus ; au mot : « 8 », « 16 », « 24 », « 32 » ; « 4 × 8 = 32 ». | Quatre parapluies : huit, seize, vingt-quatre, trente-deux. Quatre fois huit, trente-deux baleines. |
| 02-doubles | « 7 × 8 = ? » ; « 7 → 14 → 28 → 56 », trois flèches « double ». | Sept fois huit ? Fois huit, c'est trois doubles de suite. Le double de sept, quatorze. Puis vingt-huit. Puis cinquante-six. |
| 03-voisin | « 9 × 8 = ? » ; « 10 × 8 = 80 » ; un parapluie se ferme : « 80 − 8 = 72 ». | Neuf fois huit ? Je pars de dix fois huit, quatre-vingts, et j'enlève un parapluie, huit baleines : soixante-douze. |
| 04-question | 6 parapluies vus de dessus, sans total ; « 6 × 8 = ? ». Choix A « 24 », B « 48 », C « 14 ». | Question ! Loïc change toutes les baleines de six parapluies. Combien de baleines ? A : vingt-quatre. B : quarante-huit. C : quatorze. Mets pause, et choisis ! |
| 04b-reponse | « 6 → 12 → 24 → 48 » ; sous A : « il manque un double » ; sous C : « 6 + 8 » ; le choix B s'éclaire. | Réponse B ! Trois doubles : douze, vingt-quatre, quarante-huit baleines. A s'arrête au deuxième double, et C additionne six et huit ! |
| 05-question | Un paquet « 40 baleines neuves », vide ; « 8 par parapluie » ; « ? × 8 = 40 ». Choix A « 10 », B « 32 », C « 5 ». | Question ! Loïc a utilisé quarante baleines neuves, huit par parapluie. Combien de parapluies a-t-il réparés ? A : dix. B : trente-deux. C : cinq. Mets pause, et choisis ! |
| 05b-reponse | « 40 → 20 → 10 → 5 », trois flèches « moitié » ; « 5 × 8 = 40 » ; sous A : « il manque une moitié » ; sous B : « 40 − 8 » ; le choix C s'éclaire. | Réponse C ! À l'envers, trois moitiés : vingt, dix, cinq. Cinq fois huit, quarante. A s'arrête à la deuxième moitié, et B enlève huit au lieu de chercher dans la table ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. fois 8 : 3 doubles de suite » ; « 2. à l'envers : 3 moitiés de suite ». | Fois huit, c'est trois doubles de suite. Et dans l'autre sens, trois moitiés de suite. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les scorpions »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La nuit dans le désert, la lune ; Ti Margo, lampe à la main, observe de loin un scorpion sur une pierre ; ses pattes s'allument ; « 8 pattes ». | Salut ! La nuit, dans le désert, j'observe des scorpions, de loin ! Un scorpion a huit pattes, et deux pinces devant. |
| 01-question | 8 scorpions dessinés sur le carnet, sans total ; « 8 × 8 = ? ». Choix A « 64 », B « 16 », C « 32 ». | Question ! Huit scorpions, huit pattes chacun, sans compter les pinces. Combien de pattes ? A : soixante-quatre. B : seize. C : trente-deux. Mets pause, et choisis ! |
| 01b-reponse | « 8 → 16 → 32 → 64 », trois flèches « double » ; sous B : « 8 + 8 » ; sous C : « il manque un double » ; le choix A s'éclaire. | Réponse A ! Trois doubles : seize, trente-deux, soixante-quatre pattes. B additionne huit et huit, et C oublie le dernier double ! |
| 02-commentaire | « 3 scorpions : ? pattes ». | À toi : combien de pattes pour trois scorpions ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 24 — `table_9` — « Connaître la table de 9 »

### Paysage (≈ 1 min 30) — « Les chemises de la repasseuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un pressing, de la vapeur ; Assia, tablier blanc, fer à la main, repasse une chemise ; à côté, un portant à roulettes avec 9 chemises sur cintres ; « 9 chemises ». | Salut ! Assia est repasseuse dans un pressing : elle défroisse, elle plie, elle accroche. Sur chaque portant, neuf chemises. |
| 01-compter | 3 portants ; au mot : « 9 », « 18 », « 27 » ; « 3 × 9 = 27 ». | Trois portants : neuf, dix-huit, vingt-sept. Trois fois neuf, vingt-sept chemises. |
| 02-astuce | « 4 × 9 = ? » ; « 4 × 10 = 40 » ; 4 portants de 10 cintres, un cintre de chaque portant s'efface : « 40 − 4 = 36 ». | Quatre fois neuf ? Neuf, c'est dix moins un. Quatre fois dix, quarante. J'enlève un par portant, donc quatre : trente-six. |
| 03-controle | « 27 → 2 + 7 = 9 » ; « 36 → 3 + 6 = 9 » ; « de 1 × 9 à 10 × 9 : toujours 9 ✔ ». | Pour vérifier, j'additionne les chiffres. Vingt-sept : deux plus sept, neuf. Trente-six : trois plus six, neuf. D'une fois neuf à dix fois neuf, je trouve toujours neuf ! |
| 04-question | 7 portants garnis, sans total ; « 7 × 9 = ? ». Choix A « 70 », B « 61 », C « 63 ». | Question ! Assia remplit sept portants. Combien de chemises ? A : soixante-dix. B : soixante et un. C : soixante-trois. Mets pause, et choisis ! |
| 04b-reponse | « 7 × 10 = 70 » ; « 70 − 7 = 63 » ; « 6 + 3 = 9 ✔ » ; sous A : « rien d'enlevé » ; sous B : « 70 − 9 » ; le choix C s'éclaire. | Réponse C ! Sept fois dix, soixante-dix, moins sept : soixante-trois chemises. Six plus trois, neuf : c'est bon ! A oublie d'enlever un par portant. Et B enlève neuf au lieu de sept ! |
| 05-question | Une pile de 54 chemises repassées ; « 9 par portant » ; « ? × 9 = 54 ». Choix A « 6 », B « 45 », C « 7 ». | Question ! Il reste cinquante-quatre chemises à accrocher. Combien de portants va-t-elle remplir ? A : six. B : quarante-cinq. C : sept. Mets pause, et choisis ! |
| 05b-reponse | « 6 × 9 = 54 » ; sous B : « 54 − 9 » ; sous C : « 7 × 9 = 63 » ; le choix A s'éclaire. | Réponse A ! Six fois neuf, cinquante-quatre : six portants. B enlève neuf au lieu de chercher dans la table. Et sept fois neuf, c'est soixante-trois : un portant de trop ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. 7 × 9 = 7 × 10 − 7 » ; « 2. je vérifie : la somme des chiffres fait 9 ». | Sept fois neuf, c'est sept fois dix, moins sept. Et pour vérifier, j'additionne les chiffres du résultat : je dois trouver neuf. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les équipes de baseball »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain de baseball ; Ti Margo, casquette et gros gant de cuir, attrape une balle ; « 1 équipe = 9 joueurs ». | Salut ! Au baseball, quand mon équipe défend, nous sommes neuf joueurs sur le terrain. |
| 01-question | 8 casquettes de couleurs différentes, une par équipe ; « 8 × 9 = ? ». Choix A « 17 », B « 72 », C « 71 ». | Question ! Huit équipes sont au tournoi, neuf joueurs dans chacune. Combien de joueurs ? A : dix-sept. B : soixante-douze. C : soixante et onze. Mets pause, et choisis ! |
| 01b-reponse | « 8 × 10 = 80 » ; « 80 − 8 = 72 » ; sous A : « 8 + 9 » ; sous C : « 80 − 9 » ; le choix B s'éclaire. | Réponse B ! Huit fois dix, quatre-vingts, moins huit : soixante-douze joueurs. A additionne huit et neuf, et C enlève neuf au lieu de huit ! |
| 02-commentaire | « 5 équipes : ? joueurs ». | À toi : combien de joueurs dans cinq équipes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 25 — `table_10` — « Connaître la table de 10 »

### Paysage (≈ 1 min 30) — « Les pansements de la secouriste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le bord d'un terrain de sport, une tente blanche ; Ludivine, gilet orange, pose un pansement sur un genou ; près d'elle, des boîtes « 10 pansements ». | Salut ! Ludivine est secouriste : pendant les matchs et les concerts, elle soigne les petites blessures. Dans son sac, des boîtes de dix pansements. |
| 01-compter | 4 boîtes ; au mot : « 10 », « 20 », « 30 », « 40 » ; « 4 × 10 = 40 » ; « 4 dizaines ». | Quatre boîtes : dix, vingt, trente, quarante. Quatre fois dix, c'est quatre dizaines : quarante pansements. |
| 02-rang | Un tableau « dizaines », « unités » ; le « 7 » passe des unités aux dizaines, un « 0 » prend sa place ; « 7 × 10 = 70 ». | Sept fois dix ? Sept unités deviennent sept dizaines. Le sept passe au rang des dizaines, et le zéro garde la place des unités : soixante-dix. |
| 03-envers | « 60 pansements » ; « 6 dizaines » ; « 6 × 10 = 60 » : 6 boîtes. | Et dans l'autre sens ? Soixante, c'est six dizaines. Soixante pansements, c'est donc six boîtes. |
| 04-question | 9 boîtes de 10, sans total ; « 9 × 10 = ? ». Choix A « 90 », B « 19 », C « 80 ». | Question ! Pour un grand match, Ludivine prépare neuf boîtes. Combien de pansements ? A : quatre-vingt-dix. B : dix-neuf. C : quatre-vingts. Mets pause, et choisis ! |
| 04b-reponse | « 9 dizaines = 90 » ; sous B : « 9 + 10 » ; sous C : « 8 × 10 » ; le choix A s'éclaire. | Réponse A ! Neuf fois dix, neuf dizaines : quatre-vingt-dix pansements. B additionne neuf et dix, et C oublie une boîte ! |
| 05-question | Un tas de 80 bandes roulées, un carton vide ; « 10 par carton » ; « ? × 10 = 80 ». Choix A « 70 », B « 8 », C « 9 ». | Question ! Elle range quatre-vingts bandes, dix par carton. Combien de cartons remplit-elle ? A : soixante-dix. B : huit. C : neuf. Mets pause, et choisis ! |
| 05b-reponse | « 8 × 10 = 80 » ; « 80 = 8 dizaines » ; sous A : « 80 − 10 » ; sous C : « 9 × 10 = 90 » ; le choix B s'éclaire. | Réponse B ! Quatre-vingts, c'est huit dizaines : huit cartons. A enlève dix au lieu de compter les dizaines. Et neuf cartons, ce serait quatre-vingt-dix bandes ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. fois 10 : les unités deviennent des dizaines » ; « 2. 80 = 8 dizaines = 8 × 10 ». | Fois dix : les unités deviennent des dizaines. Et dans quatre-vingts, il y a huit dizaines : huit fois dix. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les écrevisses »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un ruisseau clair ; Ti Margo, bottes aux pieds, penché sur l'eau ; une écrevisse sort d'une pierre ; « 10 pattes ». | Salut ! Sous les pierres de ce ruisseau, il y a des écrevisses. Une écrevisse a dix pattes, en comptant ses deux grandes pinces. |
| 01-question | 6 écrevisses au fond de l'eau, sans total ; « 6 × 10 = ? ». Choix A « 50 », B « 16 », C « 60 ». | Question ! Six écrevisses, dix pattes chacune. Combien de pattes ? A : cinquante. B : seize. C : soixante. Mets pause, et choisis ! |
| 01b-reponse | « 6 dizaines = 60 » ; sous A : « 5 × 10 » ; sous B : « 6 + 10 » ; le choix C s'éclaire. | Réponse C ! Six fois dix, six dizaines : soixante pattes. A oublie une écrevisse, et B additionne six et dix ! |
| 02-commentaire | « 100 pattes : ? écrevisses ». | À toi : combien d'écrevisses pour cent pattes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 26 — `tables_melangees` — « Réviser les tables mélangées »

### Paysage (≈ 1 min 30) — « Les plateaux du traiteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grande cuisine ; Raphaël, toque et veste blanche, pose des tartelettes sur un plateau ; autour, des plateaux de toutes les tailles. | Salut ! Raphaël est traiteur : il cuisine pour les mariages et les fêtes. Ce soir, il prépare des plateaux de toutes les tailles. |
| 01-ordre | 3 plateaux de 8 tartelettes ; « 3 × 8 = 8 × 3 = 24 ». | Trois plateaux de huit tartelettes. Trois fois huit, c'est pareil que huit fois trois : vingt-quatre. Je choisis l'ordre que je connais le mieux ! |
| 02-astuce-4 | 4 plateaux de 7 feuilletés ; « 7 → 14 → 28 » ; « 4 × 7 = 28 ». | Quatre plateaux de sept feuilletés. Avec le quatre, je double deux fois : quatorze, vingt-huit. |
| 03-astuce-9 | 9 plateaux de 6 choux ; « 10 × 6 = 60 » ; « 60 − 6 = 54 ». | Neuf plateaux de six choux. Avec le neuf, je passe par dix : dix fois six, soixante, moins six, cinquante-quatre. |
| 04-question | 8 plateaux de 7 mini-quiches, sans total ; « 8 × 7 = ? ». Choix A « 54 », B « 56 », C « 48 ». | Question ! Huit plateaux de sept mini-quiches. Combien de mini-quiches ? A : cinquante-quatre. B : cinquante-six. C : quarante-huit. Mets pause, et choisis ! |
| 04b-reponse | « 8 × 5 = 40 » ; « 8 × 2 = 16 » ; « 40 + 16 = 56 » ; sous A : « 9 × 6 » ; sous C : « 8 × 6 » ; le choix B s'éclaire. | Réponse B ! Huit fois cinq, quarante, plus huit fois deux, seize : cinquante-six. A confond avec neuf fois six, et C avec huit fois six ! |
| 05-question | Un bon de commande « 36 verrines » ; trois dessins de plateaux vides. Choix A « 4 × 9 », B « 6 × 7 », C « 4 × 8 ». | Question ! Il faut exactement trente-six verrines. Quels plateaux choisir ? A : quatre plateaux de neuf. B : six plateaux de sept. C : quatre plateaux de huit. Mets pause, et choisis ! |
| 05b-reponse | « 4 × 9 = 36 » ; sous B : « 6 × 7 = 42 » ; sous C : « 4 × 8 = 32 » ; le choix A s'éclaire. | Réponse A ! Quatre fois neuf, trente-six. B confond avec six fois six : six fois sept, c'est quarante-deux. Et C s'arrête un cran trop tôt : quatre fois huit, trente-deux ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je choisis l'ordre le plus facile » ; « 2. × 4 : deux doubles » ; « 3. × 9 : dix fois, moins une fois ». | Je choisis l'ordre le plus facile. Puis je prends la bonne astuce : pour quatre, deux doubles. Pour neuf, dix fois, moins une fois. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le concours de plongeon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piscine avec un plongeoir ; Ti Margo, en maillot, bras levés, prêt à sauter ; un panneau « points = note × difficulté ». | Salut ! Je participe à un concours de plongeon. Mes points, c'est la note du jury, fois la difficulté du saut. |
| 01-question | Le panneau : « note : 8 », « difficulté : 4 », « 8 × 4 = ? ». Choix A « 28 », B « 12 », C « 32 ». | Question ! Le jury me donne huit, et la difficulté de mon saut est quatre. Combien de points ? A : vingt-huit. B : douze. C : trente-deux. Mets pause, et choisis ! |
| 01b-reponse | « 8 → 16 → 32 » ; sous A : « 7 × 4 » ; sous B : « 8 + 4 » ; le choix C s'éclaire. | Réponse C ! Fois quatre, deux doubles : seize, trente-deux points. A confond avec sept fois quatre. Et B additionne au lieu de multiplier ! |
| 02-commentaire | « note : 9 », « difficulté : 3 », « ? points ». | À toi : note neuf, difficulté trois. Combien de points ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 27 — `tables_trous` — « Retrouver un facteur manquant »

### Paysage (≈ 1 min 30) — « Les chaises de la projectionniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un soir d'été, un grand écran blanc dans un parc ; Anouk, casquette, règle son projecteur ; des chaises pliées en tas. | Salut ! Anouk est projectionniste : elle installe l'écran, règle l'image et le son. Ce soir, cinéma en plein air ! Il faut aussi ranger les chaises. |
| 01-trou | « 24 chaises » ; « ? × 6 = 24 » ; 4 rangées de 6 se forment, au mot : « 6 », « 12 », « 18 », « 24 » ; « 4 × 6 = 24 ». | Vingt-quatre chaises, par rangées de six. Combien de fois six font vingt-quatre ? Je récite : six, douze, dix-huit, vingt-quatre. Quatre fois : quatre rangées. |
| 02-division | « ? × 6 = 24 » ; flèche ; « 24 ÷ 6 = 4 ». | Chercher le nombre caché, c'est faire une division : vingt-quatre divisé par six, quatre. |
| 03-place | « 5 × ? = 35 » ; « ? × 5 = 35 » ; puis le « 7 » prend la place des deux « ? ». | Le nombre caché peut être devant, ou derrière. Cinq fois combien font trente-cinq ? Cinq fois sept. Et sept fois cinq, c'est pareil ! |
| 04-question | 56 chaises en tas ; « 8 par rangée » ; « ? × 8 = 56 ». Choix A « 48 », B « 6 », C « 7 ». | Question ! Maintenant, cinquante-six chaises, par rangées de huit. Combien de rangées ? A : quarante-huit. B : six. C : sept. Mets pause, et choisis ! |
| 04b-reponse | « 7 × 8 = 56 » ; « 56 ÷ 8 = 7 » ; sous A : « 56 − 8 » ; sous B : « 6 × 8 = 48 » ; le choix C s'éclaire. | Réponse C ! Sept fois huit, cinquante-six : sept rangées. A enlève huit au lieu de chercher dans la table. Et avec six rangées, on ne place que quarante-huit chaises ! |
| 05-question | 4 guirlandes lumineuses toutes pareilles, éteintes, dans un carton « 36 ampoules » ; « 4 × ? = 36 ». Choix A « 32 », B « 9 », C « 40 ». | Question ! Quatre guirlandes toutes pareilles portent trente-six ampoules en tout. Combien d'ampoules sur chacune ? A : trente-deux. B : neuf. C : quarante. Mets pause, et choisis ! |
| 05b-reponse | Les 4 guirlandes s'allument, 9 ampoules chacune ; « 4 × 9 = 36 » ; sous A : « 36 − 4 » ; sous C : « 36 + 4 » ; le choix B s'éclaire. | Réponse B ! Quatre fois neuf, trente-six : neuf ampoules sur chaque guirlande. A fait une soustraction, et C une addition. Mais quatre guirlandes pareilles, c'est une multiplication ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je récite la table jusqu'au résultat » ; « 2. ou je divise : 56 ÷ 8 = 7 » ; « 3. je vérifie : 7 × 8 = 56 ». | Pour trouver le nombre caché, je récite la table, ou je divise. Puis je vérifie : sept fois huit, cinquante-six. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les tours de VTT »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sentier en forêt ; Ti Margo en VTT, casque et boue sur les joues ; un panneau « 1 tour = 6 km ». | Salut ! Je fais une course de vélo tout-terrain dans la forêt. Un tour mesure six kilomètres. |
| 01-question | Une banderole « 42 km » ; « ? × 6 = 42 ». Choix A « 7 », B « 36 », C « 8 ». | Question ! La course fait quarante-deux kilomètres. Combien de tours ? A : sept. B : trente-six. C : huit. Mets pause, et choisis ! |
| 01b-reponse | « 7 × 6 = 42 » ; sous B : « 42 − 6 » ; sous C : « 8 × 6 = 48 » ; le choix A s'éclaire. | Réponse A ! Sept fois six, quarante-deux : sept tours. B enlève six au lieu de chercher dans la table. Et huit tours, ce serait quarante-huit kilomètres ! |
| 02-commentaire | « 1 tour = 9 km » ; « 45 km : ? tours ». | À toi : un tour de neuf kilomètres, une course de quarante-cinq. Combien de tours ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---
