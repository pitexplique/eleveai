# Ti Margo : fin du CM2, lot 7, l'algèbre (8 micros), paysage + short, 16/12/2026

Plan : `manim/REPRISE-ti-margo-cm2-fin.md` (lot 7, n° 58 à 65). Micros, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm2/microSkills.ts` :
`algebre_egalite`, `algebre_completer_egalite`, `algebre_nombre_inconnu`, `algebre_schema_barre`, `algebre_motif`, `algebre_motif_rang`,
`algebre_relation`, `algebre_defi`.
Périmètre et pièges : banque du coach `lib/tutor-v4/questionBank/cm2/maths/algebre.bank.ts` et ses gabarits (balance, égalité à trous avec un calcul de
chaque côté, opération contraire, « on appelle x le nombre caché », barres, motif qui grandit, étape éloignée, règle « × puis + », deux pesées).

Règles suivies (les mêmes qu'aux lots 1 à 6) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, et la question vient de son travail. Métiers aux noms COURANTS : postière,
  magasinier, réceptionniste, architecte, commerçante, restaurateur, monteuse de meubles, barman (4 femmes, 4 hommes). Grep du 16/12 sur les autres
  `manim/SCRIPTS-ti-margo-*.md` : 0 occurrence. Aucun lieu nommé dans les paysages.
- Shorts : sport (haltérophilie, BMX, parapente), nature (suricates, tatou géant, mille-pattes, guêpes, paresseux) ; grep : 0 occurrence chacun.
  Aucune touche réunionnaise dans ce lot.
- Le signe « = » veut dire « autant des deux côtés », jamais « voici le résultat ». La lettre x n'apparaît qu'au n° 60, présentée comme « le nombre que
  je ne connais pas encore » ; ailleurs, « ? ».
- Compte à rebours de 8 s, barre visible. 24 questions : 8 A, 8 B, 8 C ; dans un épisode, jamais deux fois la même lettre ; les choix chiffrés
  jamais rangés dans l'ordre ; chaque mauvais choix est une vraie erreur d'élève.
- Ceinture blanche. Chaque nombre dit est écrit à l'écran au moment où il est dit ; jamais le résultat avant la réponse.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons des lots passés : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; espaces des milliers INSÉCABLES dans les films (« 1 350 »).

État : « Go voix 58-65 » de Frédéric le 16/12/2026, sans retouche. Socle fait (voix, instants, séries) ; films à écrire.

Séries prévues : `margo-al-cm2` (shorts) et `margo-al-cm2-paysage`. YouTube : une paire par jour, du 04/02/2029 au 11/02/2029 (pré-réservé).
Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 58 à 65.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 58 | `algebre_egalite` | egalite | Les colis de la postière | L'haltérophilie | B, A · C | 04/02/2029 |
| 59 | `algebre_completer_egalite` | completer-egalite | Les rayons du magasinier | Les suricates | C, B · A | 05/02/2029 |
| 60 | `algebre_nombre_inconnu` | nombre-inconnu | Les valises du réceptionniste | Le BMX | A, C · B | 06/02/2029 |
| 61 | `algebre_schema_barre` | schema-barres | Les plans de l'architecte | Le tatou géant | B, A · C | 07/02/2029 |
| 62 | `algebre_motif` | motif | La vitrine de la commerçante | Le mille-pattes | C, A · B | 08/02/2029 |
| 63 | `algebre_motif_rang` | motif-loin | Les tables du restaurateur | Les guêpes | C, A · B | 09/02/2029 |
| 64 | `algebre_relation` | relation | Les meubles de la monteuse | Le parapente | A, C · B | 10/02/2029 |
| 65 | `algebre_defi` | algebre-defi | Les fruits du barman | Le paresseux | A, C · B | 11/02/2029 |

---

## 58 — `algebre_egalite` — « Comprendre une égalité »

### Paysage (≈ 1 min 30) — « Les colis de la postière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un bureau de poste ; Farida, gilet bleu et jaune, pose un colis sur une grande balance à deux plateaux. | Salut ! Farida est postière : elle pèse les colis, colle les timbres et trie le courrier. |
| 01-balance | Plateau gauche : « 12 kg » et « 8 kg » ; plateau droit : « 15 kg » et « 5 kg » ; « 20 kg » s'écrit de chaque côté ; la balance est à plat. | À gauche, un colis de douze kilos et un de huit. À droite, quinze et cinq. Vingt kilos de chaque côté : la balance est en équilibre. |
| 02-signe | « 12 + 8 = 15 + 5 » ; le signe « = » s'agrandit ; « autant des deux côtés ». | J'écris : douze plus huit égale quinze plus cinq. Le signe égal ne veut pas dire « voici le résultat ». Il veut dire : autant des deux côtés ! |
| 03-verifier | « 18 + 7 = 30 − 5 » ; sous chaque côté « 25 » ; « vraie ✔ ». | Dix-huit plus sept égale trente moins cinq : est-ce vrai ? Je calcule chaque côté. Vingt-cinq à gauche, vingt-cinq à droite : l'égalité est vraie ! |
| 04-question | « 9 feuilles de 4 timbres » ; « quelle égalité est vraie ? ». Choix A « 9 × 4 = 36 + 4 », B « 9 × 4 = 40 − 4 », C « 9 × 4 = 30 + 4 ». | Question ! Farida prend neuf feuilles de quatre timbres. Quelle égalité est vraie ? A : neuf fois quatre égale trente-six plus quatre. B : neuf fois quatre égale quarante moins quatre. C : neuf fois quatre égale trente plus quatre. Mets pause, et choisis ! |
| 04b-reponse | « 9 × 4 = 36 » ; « 40 − 4 = 36 » ; sous A : « 36 + 4 = 40 » ; sous C : « 30 + 4 = 34 » ; le choix B s'éclaire. | Réponse B ! Neuf fois quatre, trente-six. Quarante moins quatre, trente-six aussi ! A écrit le résultat, puis continue à compter : quarante. Et C ne fait que trente-quatre ! |
| 05-question | La balance cachée derrière un rideau : à gauche « 4,5 kg » et « 3,5 kg » ; à droite « 6,2 kg » et « 1,9 kg ». Choix A « Elle penche à droite », B « Elle est en équilibre », C « Elle penche à gauche ». | Question ! À gauche, quatre virgule cinq kilos et trois virgule cinq kilos. À droite, six virgule deux kilos et un virgule neuf kilo. Que fait la balance ? A : elle penche à droite. B : elle est en équilibre. C : elle penche à gauche. Mets pause, et choisis ! |
| 05b-reponse | « 4,5 + 3,5 = 8 » ; « 6,2 + 1,9 = 8,1 » ; le rideau s'ouvre, la balance penche à droite ; sous B : « 8,1, pas 8 » ; sous C : « le côté le plus léger » ; le choix A s'éclaire. | Réponse A ! À gauche, huit kilos. À droite, huit virgule un : c'est un tout petit peu plus lourd ! B oublie le dixième, et C choisit le côté le plus léger ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. = veut dire : autant des deux côtés » ; « 2. je calcule chaque côté » ; « 3. même nombre → égalité vraie ». | Le signe égal veut dire : autant des deux côtés. Pour vérifier une égalité, je calcule chaque côté. Si je trouve le même nombre, elle est vraie ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'haltérophilie »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une salle de sport ; Ti Margo, ceinture et bandeau, devant une barre ; à gauche, deux disques « 15 kg » et « 10 kg » ; à droite, rien. | Salut ! Sur ma barre, à gauche, il y a un disque de quinze kilos et un de dix. |
| 01-question | « à droite, quels disques ? ». Choix A « 20 + 10 », B « 15 + 5 », C « 20 + 5 ». | Question ! Que faut-il mettre à droite, pour que la barre soit équilibrée ? A : vingt plus dix. B : quinze plus cinq. C : vingt plus cinq. Mets pause, et choisis ! |
| 01b-reponse | « 15 + 10 = 20 + 5 » ; « 25 » de chaque côté ; Ti Margo soulève la barre bien droite ; sous A : « 30 » ; sous B : « 20 » ; le choix C s'éclaire. | Réponse C ! Quinze plus dix, vingt-cinq. Vingt plus cinq, vingt-cinq aussi ! A fait trente, trop lourd, et B fait vingt, trop léger. |
| 02-commentaire | À gauche « 20 kg » et « 15 kg » ; à droite « ? » et « ? ». | À toi : à gauche, vingt et quinze. Trouve deux autres disques pour la droite ! Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 59 — `algebre_completer_egalite` — « Compléter une égalité »

### Paysage (≈ 1 min 30) — « Les rayons du magasinier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un grand entrepôt ; Noé, gilet orange et casque, conduit un chariot élévateur entre de hautes étagères. | Salut ! Noé est magasinier : il décharge les camions, range les cartons et prépare les commandes. |
| 01-trou | Une étagère de « 70 places » ; « 45 cartons » rangés ; « 45 + ? = 70 ». | Son étagère a soixante-dix places. Quarante-cinq cartons sont déjà rangés. Quarante-cinq plus combien égale soixante-dix ? |
| 02-contraire | « 70 − 45 = 25 » ; puis « 45 + 25 = 70 ✔ ». | Je cherche ce qui manque, avec l'opération contraire : soixante-dix moins quarante-cinq, vingt-cinq. Je vérifie : quarante-cinq plus vingt-cinq, soixante-dix ! |
| 03-deux-cotes | Deux étagères : « 36 + 14 = 20 + ? » ; « 50 » sous la gauche ; « 50 = 20 + 30 ». | Maintenant, autant de cartons sur deux étagères : trente-six plus quatorze égale vingt plus combien ? Je calcule d'abord le côté complet : cinquante. Vingt plus trente, cinquante ! |
| 04-question | « 6 étagères pareilles, 84 cartons » ; « 6 × ? = 84 ». Choix A « 78 », B « 504 », C « 14 ». | Question ! Noé range quatre-vingt-quatre cartons sur six étagères, autant sur chacune. Six fois combien égale quatre-vingt-quatre ? A : soixante-dix-huit. B : cinq cent quatre. C : quatorze. Mets pause, et choisis ! |
| 04b-reponse | « 84 ÷ 6 = 14 » ; « 6 × 14 = 84 » ; sous A : « 84 − 6 » ; sous B : « 84 × 6 » ; le choix C s'éclaire. | Réponse C ! Le contraire de « fois six », c'est « divisé par six ». Quatre-vingt-quatre divisé par six, quatorze cartons ! A soustrait, et B multiplie ! |
| 05-question | Deux allées, autant de cartons : « 52 + 18 = 40 + ? ». Choix A « 70 », B « 30 », C « 110 ». | Question ! Autant de cartons dans deux allées : cinquante-deux plus dix-huit égale quarante plus combien ? A : soixante-dix. B : trente. C : cent dix. Mets pause, et choisis ! |
| 05b-reponse | « 52 + 18 = 70 » ; « 70 − 40 = 30 » ; « 52 + 18 = 40 + 30 » ; sous A : « le 40 oublié » ; sous C : « tout ajouté » ; le choix B s'éclaire. | Réponse B ! À gauche, soixante-dix. Soixante-dix moins quarante, trente ! A donne le total de gauche et oublie le quarante. Et C ajoute tous les nombres ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je calcule le côté complet » ; « 2. je cherche ce qui manque : l'opération contraire » ; « 3. je vérifie les deux côtés ». | Pour compléter une égalité, je calcule d'abord le côté complet. Puis je cherche ce qui manque, avec l'opération contraire. Et je vérifie : autant des deux côtés ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les suricates »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La savane ; deux terriers ; des suricates debout font le guet ; « autant dans les deux terriers ». | Salut ! Ces suricates ont deux terriers, avec autant de suricates dans chacun. |
| 01-question | Terrier de gauche « 17 grands, 8 petits » ; terrier de droite « 12 grands, ? petits » ; « 17 + 8 = 12 + ? ». Choix A « 13 », B « 37 », C « 25 ». | Question ! À gauche, dix-sept grands et huit petits. À droite, douze grands. Combien de petits à droite ? A : treize. B : trente-sept. C : vingt-cinq. Mets pause, et choisis ! |
| 01b-reponse | « 17 + 8 = 25 » ; « 25 − 12 = 13 » ; 13 petits sortent du terrier ; sous B : « tout ajouté » ; sous C : « le total de gauche » ; le choix A s'éclaire. | Réponse A ! À gauche, vingt-cinq suricates. Vingt-cinq moins douze, treize petits ! B ajoute tout, et C donne le total de gauche. |
| 02-commentaire | « 18 + 9 = 20 + ? ». | À toi : dix-huit plus neuf égale vingt plus combien ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 60 — `algebre_nombre_inconnu` — « Trouver un nombre inconnu »

### Paysage (≈ 1 min 30) — « Les valises du réceptionniste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le hall d'un hôtel ; Kenzo, veste rouge, derrière le comptoir, tend une clé ; des valises à côté. | Salut ! Kenzo est réceptionniste dans un hôtel : il accueille les clients, donne les clés et porte les valises. |
| 01-inconnu | Un chariot : 3 valises pareilles marquées « x », un sac « 6 kg » ; « 60 kg en tout » ; « 3 × x + 6 = 60 ». | Sur son chariot, trois valises pareilles et un sac de six kilos. Soixante kilos en tout ! Combien pèse une valise ? Je ne le sais pas encore : je l'appelle x. |
| 02-remonter | Le sac s'en va : « 60 − 6 = 54 » ; puis les 3 valises se séparent : « 54 ÷ 3 = 18 ». | Je remonte à l'envers. J'enlève le sac : soixante moins six, cinquante-quatre. C'est la masse des trois valises. Cinquante-quatre divisé par trois, dix-huit. |
| 03-verifier | « x = 18 » ; « 3 × 18 = 54 » ; « 54 + 6 = 60 ✔ ». | Je vérifie : trois fois dix-huit, cinquante-quatre. Plus six, soixante. C'est juste : x vaut dix-huit ! |
| 04-question | Le hall : « x clients », puis « 27 arrivent » ; « x + 27 = 63 ». Choix A « 36 », B « 90 », C « 44 ». | Question ! Il y a x clients dans l'hôtel. Vingt-sept personnes arrivent. Maintenant, il y en a soixante-trois. Combien vaut x ? A : trente-six. B : quatre-vingt-dix. C : quarante-quatre. Mets pause, et choisis ! |
| 04b-reponse | « 63 − 27 = 36 » ; « 36 + 27 = 63 » ; sous B : « 63 + 27 » ; sous C : « 7 − 3 au lieu de 13 − 7 » ; le choix A s'éclaire. | Réponse A ! Je fais le contraire : soixante-trois moins vingt-sept, trente-six clients ! B ajoute au lieu d'enlever. Et C calcule sept moins trois au lieu de treize moins sept ! |
| 05-question | 5 boîtes marquées « x » et « 4 savons » ; « 64 savons en tout ». Choix A « 55 », B « 60 », C « 12 ». | Question ! Kenzo range des petits savons : cinq boîtes pareilles, et quatre savons à part. Soixante-quatre savons en tout. Combien de savons dans une boîte ? A : cinquante-cinq. B : soixante. C : douze. Mets pause, et choisis ! |
| 05b-reponse | « 5 × x + 4 = 64 » ; « 64 − 4 = 60 » ; « 60 ÷ 5 = 12 » ; sous A : « 64 − 4 − 5 » ; sous B : « les cinq boîtes » ; le choix C s'éclaire. | Réponse C ! J'enlève les quatre savons : soixante. Soixante divisé par cinq, douze savons par boîte ! A enlève cinq au lieu de diviser, et B donne les cinq boîtes ensemble ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. x : le nombre que je cherche » ; « 2. je remonte à l'envers » ; « + ↔ − » et « × ↔ ÷ » ; « 3. je vérifie ». | Le nombre que je cherche, je peux l'appeler x. Pour le trouver, je remonte à l'envers : le contraire de plus, c'est moins ; le contraire de fois, c'est divisé par. Et je vérifie ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le BMX »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste de bosses ; Ti Margo, casque intégral, saute en BMX ; « 4 tours + 150 m = 1 350 m ». | Salut ! En BMX, je fais quatre tours de piste, et encore cent cinquante mètres. Mille trois cent cinquante mètres en tout ! |
| 01-question | « 4 × ? + 150 = 1 350 » ; « un tour : ? ». Choix A « 1 200 m », B « 300 m », C « 1 500 m ». | Question ! Combien mesure un tour ? A : mille deux cents mètres. B : trois cents mètres. C : mille cinq cents mètres. Mets pause, et choisis ! |
| 01b-reponse | « 1 350 − 150 = 1 200 » ; « 1 200 ÷ 4 = 300 » ; sous A : « les 4 tours » ; sous C : « 1 350 + 150 » ; le choix B s'éclaire. | Réponse B ! Mille trois cent cinquante moins cent cinquante, mille deux cents. Divisé par quatre, trois cents mètres ! A donne les quatre tours, et C ajoute au lieu d'enlever. |
| 02-commentaire | « 2 tours + 100 m = 900 m ; un tour ? ». | À toi : deux tours et cent mètres, neuf cents mètres en tout. Combien mesure un tour ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 61 — `algebre_schema_barre` — « Utiliser un schéma en barres »

### Paysage (≈ 1 min 30) — « Les plans de l'architecte »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un bureau clair ; Paula, crayon et règle, penchée sur un plan ; une petite maquette de maison. | Salut ! Paula est architecte : elle écoute les familles, dessine les plans des maisons et surveille les travaux. |
| 01-parties | Une barre « 110 m² » ; dessous, deux morceaux : « en bas : 64 m² » et « à l'étage : ? » ; « 110 − 64 = 46 ». | Une maison de cent dix mètres carrés : soixante-quatre en bas, le reste à l'étage. Je dessine une barre pour le tout, et deux morceaux. Cent dix moins soixante-quatre : quarante-six mètres carrés à l'étage. |
| 02-fois | La terrasse : 1 barre ; le jardin : 3 barres pareilles ; « 160 m² ensemble » ; « 4 parts égales ». | Le jardin est trois fois plus grand que la terrasse. Ensemble, cent soixante mètres carrés. Une barre pour la terrasse, trois barres pour le jardin : quatre parts égales ! |
| 03-calculer | « 160 ÷ 4 = 40 » ; « 3 × 40 = 120 » ; « 40 + 120 = 160 ✔ ». | Cent soixante divisé par quatre, quarante : c'est la terrasse. Trois fois quarante, cent vingt : c'est le jardin. Quarante plus cent vingt, cent soixante : c'est juste ! |
| 04-question | Une barre « 280 m² » : quatre morceaux pareils « ? » et un morceau « cantine : 60 m² ». Choix A « 70 m² », B « 55 m² », C « 220 m² ». | Question ! Paula dessine une école de deux cent quatre-vingts mètres carrés : quatre classes pareilles, et une cantine de soixante mètres carrés. Combien mesure une classe ? A : soixante-dix mètres carrés. B : cinquante-cinq mètres carrés. C : deux cent vingt mètres carrés. Mets pause, et choisis ! |
| 04b-reponse | « 280 − 60 = 220 » ; « 220 ÷ 4 = 55 » ; sous A : « la cantine oubliée » ; sous C : « les 4 classes » ; le choix B s'éclaire. | Réponse B ! J'enlève la cantine : deux cent vingt. Divisé par quatre, cinquante-cinq mètres carrés ! A oublie la cantine, et C donne les quatre classes ensemble ! |
| 05-question | Deux immeubles ; deux barres, la grande dépasse de « 10 m » ; « 90 m à eux deux ». Choix A « 40 m », B « 50 m », C « 45 m ». | Question ! Deux immeubles. Si j'ajoute leurs hauteurs, je trouve quatre-vingt-dix mètres. Le grand a dix mètres de plus que le petit. Combien mesure le petit ? A : quarante mètres. B : cinquante mètres. C : quarante-cinq mètres. Mets pause, et choisis ! |
| 05b-reponse | Le bout qui dépasse s'en va : « 90 − 10 = 80 » ; « 80 ÷ 2 = 40 » ; « 40 + 50 = 90 » ; sous B : « le grand » ; sous C : « 90 ÷ 2 » ; le choix A s'éclaire. | Réponse A ! J'enlève le bout qui dépasse : quatre-vingts. Deux barres pareilles : quarante mètres chacune. Le petit, quarante ; le grand, cinquante ! B donne le grand, et C coupe en deux sans regarder la différence ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; trois petits schémas : « un tout et ses morceaux », « 3 fois plus : 3 barres pareilles », « de plus : un bout qui dépasse ». | Un schéma en barres montre le problème. Un tout, et ses morceaux. Trois fois plus : trois barres pareilles. Dix de plus : un bout qui dépasse. Après, je vois quoi calculer ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le tatou géant »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une plaine d'herbes hautes ; un tatou géant à la carapace grise et son petit ; « 36 kg à eux deux ». | Salut ! Voici un tatou géant et son petit. Ensemble, ils pèsent trente-six kilos ! |
| 01-question | « la mère : 5 fois plus lourde » ; « le petit : ? ». Choix A « 7,2 kg », B « 30 kg », C « 6 kg ». | Question ! La mère pèse cinq fois plus que son petit. Combien pèse le petit ? A : sept virgule deux kilos. B : trente kilos. C : six kilos. Mets pause, et choisis ! |
| 01b-reponse | 1 barre pour le petit, 5 barres pour la mère : « 6 parts » ; « 36 ÷ 6 = 6 » ; sous A : « 36 ÷ 5 » ; sous B : « la mère » ; le choix C s'éclaire. | Réponse C ! Une part pour le petit, cinq pour la mère : six parts égales. Trente-six divisé par six, six kilos ! A oublie la part du petit, et B donne la mère. |
| 02-commentaire | « 42 kg ensemble, 5 fois plus lourde ; le petit ? ». | À toi : et s'ils pesaient quarante-deux kilos ensemble ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 62 — `algebre_motif` — « Reconnaître et poursuivre un motif évolutif »

### Paysage (≈ 1 min 30) — « La vitrine de la commerçante »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boutique de jouets ; Manon, sur un petit escabeau, empile des boîtes colorées dans la vitrine. | Salut ! Manon est commerçante : elle commande les jouets, décore sa vitrine et conseille ses clients. |
| 01-etapes | Des boîtes en forme de L : « étape 1 : 3 boîtes », « étape 2 : 5 boîtes », « étape 3 : 7 boîtes ». | Elle fait grandir un L avec des boîtes. Étape un : trois boîtes. Étape deux : cinq. Étape trois : sept. |
| 02-regle | À chaque étape, une boîte s'allume en haut et une au bout : « + 2 ». | Qu'est-ce qui change ? Une boîte de plus en haut, et une boîte de plus au bout. À chaque étape, j'ajoute deux boîtes. |
| 03-continuer | « étape 4 : 7 + 2 = 9 » ; « étape 5 : 9 + 2 = 11 » ; les deux L se dessinent. | Je continue. Étape quatre : sept plus deux, neuf boîtes. Étape cinq : neuf plus deux, onze boîtes ! |
| 04-question | Des étoiles en croix : « étape 1 : 5 », « étape 2 : 9 », « étape 3 : 13 », « étape 4 : ? ». Choix A « 26 », B « 14 », C « 17 ». | Question ! Manon colle des étoiles en croix. Étape un : cinq étoiles. Étape deux : neuf. Étape trois : treize. Combien à l'étape quatre ? A : vingt-six. B : quatorze. C : dix-sept. Mets pause, et choisis ! |
| 04b-reponse | Une étoile de plus à chaque bout : « + 4 » ; « 13 + 4 = 17 » ; sous A : « 13 × 2 » ; sous B : « 13 + 1 » ; le choix C s'éclaire. | Réponse C ! Une étoile de plus à chaque bout de la croix : quatre de plus. Treize plus quatre, dix-sept ! A double, et B n'ajoute qu'une seule étoile ! |
| 05-question | Un escalier de cubes : « étape 1 : 1 », « étape 2 : 3 », « étape 3 : 6 », « étape 4 : ? ». Choix A « 10 », B « 9 », C « 12 ». | Question ! Attention, plus difficile : un escalier de cubes. Étape un : un cube. Étape deux : trois. Étape trois : six. Combien à l'étape quatre ? A : dix. B : neuf. C : douze. Mets pause, et choisis ! |
| 05b-reponse | « + 2 », « + 3 », puis « + 4 » ; la nouvelle colonne de 4 cubes s'allume ; « 6 + 4 = 10 » ; sous B : « encore + 3 » ; sous C : « 6 × 2 » ; le choix A s'éclaire. | Réponse A ! J'ajoute deux, puis trois, puis quatre : chaque colonne a un cube de plus. Six plus quatre, dix cubes ! B ajoute encore trois, et C double ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je dessine les étapes » ; « 2. qu'est-ce qui s'ajoute ? » ; « 3. je continue avec la même règle ». | Pour continuer un motif, je regarde ce qui s'ajoute d'une étape à l'autre. Je trouve la règle, et je la vérifie sur toutes les étapes. Puis je continue ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le mille-pattes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un sol de forêt, des feuilles mortes ; un petit mille-pattes change de peau ; « à chaque mue, des anneaux en plus ». | Salut ! Quand un mille-pattes grandit, il change de peau : c'est une mue. Et il gagne des anneaux ! |
| 01-question | « mue 1 : 12 anneaux », « mue 2 : 17 », « mue 3 : 22 », « mue 5 : ? ». Choix A « 27 », B « 32 », C « 23 ». | Question ! Première mue : douze anneaux. Deuxième : dix-sept. Troisième : vingt-deux. Et à la cinquième mue ? A : vingt-sept. B : trente-deux. C : vingt-trois. Mets pause, et choisis ! |
| 01b-reponse | « + 5 » à chaque mue ; « mue 4 : 27 » ; « mue 5 : 32 » ; sous A : « la mue 4 » ; sous C : « 22 + 1 » ; le choix B s'éclaire. | Réponse B ! Cinq anneaux de plus à chaque mue. Quatrième : vingt-sept. Cinquième : trente-deux ! A s'arrête une mue trop tôt, et C n'ajoute qu'un anneau. |
| 02-commentaire | « mue 6 : ? ». | À toi : et à la sixième mue ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 63 — `algebre_motif_rang` — « Trouver le nombre d'éléments à une étape éloignée »

### Paysage (≈ 1 min 30) — « Les tables du restaurateur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une terrasse de restaurant ; Rémi, tablier noir, pousse deux tables l'une contre l'autre. | Salut ! Rémi est restaurateur : il choisit les menus, prépare la salle et accueille les clients. Ce soir, il reçoit un grand groupe ! |
| 01-etapes | Des tables collées en ligne, vues de dessus, avec les chaises : « 1 table : 4 places », « 2 tables : 6 places », « 3 tables : 8 places ». | Il colle des petites tables en ligne. Une table : quatre places. Deux tables : six places. Trois tables : huit places. |
| 02-regle | Les chaises du haut et du bas en bleu, « 2 par table » ; les deux chaises des bouts en orange, « 2 aux bouts » ; « 2 × 3 + 2 = 8 ». | Je regarde comment c'est fait : deux places par table, une en haut et une en bas. Et deux places aux bouts. Pour trois tables : deux fois trois, plus deux, huit ! |
| 03-loin | « 20 tables » ; « 2 × 20 + 2 = 42 » ; une très longue ligne de tables. | Et pour vingt tables ? Pas besoin de tout dessiner ! Deux fois vingt, quarante, plus deux : quarante-deux places ! |
| 04-question | « 10 tables en ligne : ? places ». Choix A « 20 », B « 40 », C « 22 ». | Question ! Rémi colle dix tables en ligne. Combien de places ? A : vingt. B : quarante. C : vingt-deux. Mets pause, et choisis ! |
| 04b-reponse | La ligne de 10 tables ; « 2 × 10 + 2 = 22 » ; sous A : « les bouts oubliés » ; sous B : « 10 × 4 : tables séparées » ; le choix C s'éclaire. | Réponse C ! Deux fois dix, vingt, plus les deux bouts : vingt-deux places ! A oublie les bouts. Et B compte quatre places par table, comme si elles étaient séparées ! |
| 05-question | « 30 clients, une seule ligne : ? tables ». Choix A « 14 », B « 28 », C « 15 ». | Question ! Trente clients veulent manger ensemble, sur une seule ligne, sans place vide. Combien de tables ? A : quatorze. B : vingt-huit. C : quinze. Mets pause, et choisis ! |
| 05b-reponse | « 30 − 2 = 28 » ; « 28 ÷ 2 = 14 » ; « 2 × 14 + 2 = 30 » ; sous B : « pas divisé par 2 » ; sous C : « 30 ÷ 2 » ; le choix A s'éclaire. | Réponse A ! Je remonte à l'envers. J'enlève les deux bouts : vingt-huit. Divisé par deux, quatorze tables ! B oublie de diviser, et C oublie les bouts ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. ce qui se répète : 2 par table » ; « 2. ce qui ne change pas : 2 aux bouts » ; « 20 tables : 2 × 20 + 2 = 42 ». | Pour une étape très loin, je cherche ce qui se répète, et ce qui ne change pas. Puis je calcule directement : deux fois vingt, plus deux, quarante-deux ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les guêpes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une branche ; des guêpes construisent une ligne d'alvéoles à six côtés ; « 1 alvéole : 6 murs », « 2 : 11 murs », « 3 : 16 murs ». | Salut ! Ces guêpes construisent des alvéoles collées en ligne. Une alvéole : six murs. Deux : onze. Trois : seize. |
| 01-question | « 20 alvéoles : ? murs ». Choix A « 100 », B « 101 », C « 25 ». | Question ! Combien de murs pour vingt alvéoles ? A : cent. B : cent un. C : vingt-cinq. Mets pause, et choisis ! |
| 01b-reponse | Le premier mur en orange, puis 5 murs par alvéole en bleu ; « 1 + 5 × 20 = 101 » ; sous A : « le premier mur oublié » ; sous C : « 5 + 20 » ; le choix B s'éclaire. | Réponse B ! Un premier mur, puis cinq murs par alvéole. Cinq fois vingt, cent, plus un : cent un murs ! A oublie le premier mur, et C ajoute cinq et vingt. |
| 02-commentaire | « 50 alvéoles : ? murs ». | À toi : et pour cinquante alvéoles ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 64 — `algebre_relation` — « Décrire une relation entre deux quantités »

### Paysage (≈ 1 min 30) — « Les meubles de la monteuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un salon, des cartons ouverts ; Salomé, pantalon à poches, visse une étagère avec sa visseuse. | Salut ! Salomé est monteuse de meubles : elle vient chez les gens, ouvre les cartons, et visse les armoires et les étagères. |
| 01-tableau | Un tableau : « meubles : 1, 2, 3 » ; « prix : 50 €, 80 €, 110 € ». | Voici ses prix. Un meuble : cinquante euros. Deux meubles : quatre-vingts euros. Trois meubles : cent dix euros. |
| 02-regle | Les flèches « + 30 € » ; puis « 50 = 30 + 20 » ; « prix = 30 × meubles + 20 ». | À chaque meuble de plus, trente euros de plus. Et les vingt euros qui restent ? C'est le déplacement, payé une seule fois. Le prix, c'est trente fois le nombre de meubles, plus vingt. |
| 03-utiliser | « 5 meubles : 30 × 5 + 20 = 170 € ». | Avec cette règle, je trouve tous les prix ! Cinq meubles : trente fois cinq, cent cinquante. Plus vingt : cent soixante-dix euros. |
| 04-question | Un tableau : « chaises : 1, 2, 6 » ; « vis : 4, 8, 24 ». Choix A « chaises × 4 », B « chaises + 3 », C « chaises + 6 ». | Question ! Une chaise : quatre vis. Deux chaises : huit vis. Six chaises : vingt-quatre vis. Comment trouver le nombre de vis ? A : chaises fois quatre. B : chaises plus trois. C : chaises plus six. Mets pause, et choisis ! |
| 04b-reponse | « 1 × 4 = 4 », « 2 × 4 = 8 », « 6 × 4 = 24 » cochés ; sous B : « juste pour 1 chaise » ; sous C : « juste pour 2 chaises » ; le choix A s'éclaire. | Réponse A ! Fois quatre marche partout : quatre, huit, vingt-quatre. B ne marche que pour une chaise, et C que pour deux. Une règle doit marcher à chaque fois ! |
| 05-question | « 30 € par meuble, 20 € de déplacement » ; « 8 meubles : ? ». Choix A « 400 € », B « 240 € », C « 260 € ». | Question ! Salomé prend trente euros par meuble, plus vingt euros de déplacement. Combien pour huit meubles ? A : quatre cents euros. B : deux cent quarante euros. C : deux cent soixante euros. Mets pause, et choisis ! |
| 05b-reponse | « 30 × 8 = 240 » ; « 240 + 20 = 260 » ; sous A : « 8 déplacements payés » ; sous B : « le déplacement oublié » ; le choix C s'éclaire. | Réponse C ! Trente fois huit, deux cent quarante, plus vingt : deux cent soixante euros ! A fait payer huit déplacements au lieu d'un seul, et B oublie le déplacement ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je cherche une règle entre les deux nombres » ; « 2. elle doit marcher partout » ; « prix = 30 × meubles + 20 ». | Quand deux nombres sont liés, je cherche la règle qui donne l'un à partir de l'autre. Je vérifie qu'elle marche à chaque fois. Puis je calcule tout ce que je veux ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le parapente »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un ciel bleu, des montagnes ; Ti Margo, casque et sellette, sous une voile orange ; « descendre : 10 m, 20 m, 30 m » ; « avancer : 80 m, 160 m, 240 m ». | Salut ! Avec mon parapente, quand je descends de dix mètres, j'avance de quatre-vingts mètres. Vingt mètres : cent soixante. Trente mètres : deux cent quarante ! |
| 01-question | « je descends de 150 m : j'avance de ? ». Choix A « 220 m », B « 1 200 m », C « 158 m ». | Question ! Je descends de cent cinquante mètres. De combien est-ce que j'avance ? A : deux cent vingt mètres. B : mille deux cents mètres. C : cent cinquante-huit mètres. Mets pause, et choisis ! |
| 01b-reponse | « × 8 » ; « 150 × 8 = 1 200 » ; sous A : « 150 + 70 » ; sous C : « 150 + 8 » ; le choix B s'éclaire. | Réponse B ! La règle, c'est fois huit. Cent cinquante fois huit, mille deux cents mètres ! A ajoute soixante-dix : ça ne marche que pour dix mètres. Et C ajoute huit au lieu de multiplier. |
| 02-commentaire | « j'avance de 800 m : je descends de ? ». | À toi : pour avancer de huit cents mètres, de combien est-ce que je descends ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 65 — `algebre_defi` — « Résoudre un défi d'algèbre »

### Paysage (≈ 1 min 30) — « Les fruits du barman »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un comptoir coloré ; Yacine, nœud papillon, presse des oranges et décore un verre de jus avec une paille. | Salut ! Yacine est barman : il presse les fruits, invente des jus et décore les verres. Aujourd'hui, sa balance lui pose une énigme ! |
| 01-pesees | Première pesée : 1 orange et 1 citron, « 300 g » ; deuxième pesée : 3 oranges et 1 citron, « 700 g ». | Une orange et un citron : trois cents grammes. Trois oranges et un citron : sept cents grammes. Combien pèse une orange ? Et le citron ? |
| 02-comparer | Les deux pesées l'une sous l'autre ; les fruits communs s'effacent ; restent 2 oranges ; « 700 − 300 = 400 ». | Je compare les deux pesées. Qu'est-ce qui a changé ? Deux oranges de plus ! Et la balance monte de quatre cents grammes. |
| 03-trouver | « 400 ÷ 2 = 200 g : l'orange » ; « 300 − 200 = 100 g : le citron » ; « 3 × 200 + 100 = 700 ✔ ». | Quatre cents divisé par deux : une orange pèse deux cents grammes. Trois cents moins deux cents : le citron, cent grammes. Je vérifie : trois fois deux cents, plus cent, sept cents ! |
| 04-question | Une balance à plat : à gauche 4 pommes et « 60 g » ; à droite 2 pommes et « 360 g ». Choix A « 150 g », B « 300 g », C « 210 g ». | Question ! La balance est en équilibre. À gauche, quatre pommes pareilles et soixante grammes. À droite, deux pommes et trois cent soixante grammes. Combien pèse une pomme ? A : cent cinquante grammes. B : trois cents grammes. C : deux cent dix grammes. Mets pause, et choisis ! |
| 04b-reponse | 2 pommes s'envolent de chaque côté ; « 2 pommes + 60 = 360 » ; « 360 − 60 = 300 » ; « 300 ÷ 2 = 150 » ; sous B : « deux pommes » ; sous C : « 60 ajouté au lieu d'être enlevé » ; le choix A s'éclaire. | Réponse A ! J'enlève deux pommes de chaque côté : la balance reste en équilibre ! Deux pommes et soixante, trois cent soixante. Donc deux pommes, trois cents, et une pomme, cent cinquante grammes ! B donne deux pommes, et C ajoute soixante au lieu de l'enlever ! |
| 05-question | Une caisse d'oranges « ? » ; « la moitié le matin » ; « 15 à midi » ; « il en reste 10 ». Choix A « 40 », B « 25 », C « 50 ». | Question ! Le matin, Yacine presse la moitié de ses oranges. À midi, il en presse encore quinze. Il en reste dix. Combien en avait-il au départ ? A : quarante. B : vingt-cinq. C : cinquante. Mets pause, et choisis ! |
| 05b-reponse | Le film à l'envers : « 10 + 15 = 25 » ; « 25 × 2 = 50 » ; sous A : « 15 × 2 + 10 » ; sous B : « la moitié seulement » ; le choix C s'éclaire. | Réponse C ! Je remonte à l'envers. Dix plus quinze, vingt-cinq : c'est la moitié. Donc le double au départ : cinquante oranges ! A double seulement les quinze, et B s'arrête à la moitié ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je compare : qu'est-ce qui change ? » ; « 2. j'enlève la même chose des deux côtés » ; « 3. je remonte à l'envers ». | Pour un défi, je compare : qu'est-ce qui change ? J'enlève la même chose des deux côtés de la balance. Ou bien je remonte à l'envers. Et à la fin, je vérifie ! |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le paresseux »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt ; un paresseux grimpe très lentement à un grand arbre ; Ti Margo, jumelles, le regarde d'en bas. | Salut ! Ce paresseux grimpe tout doucement dans son arbre. À quelle hauteur est-il ? C'est une énigme ! |
| 01-question | « hauteur × 2, puis + 5 = 41 ». Choix A « 23 m », B « 18 m », C « 36 m ». | Question ! Si je double sa hauteur, et que j'ajoute cinq, je trouve quarante et un. À quelle hauteur est-il ? A : vingt-trois mètres. B : dix-huit mètres. C : trente-six mètres. Mets pause, et choisis ! |
| 01b-reponse | « 41 − 5 = 36 » ; « 36 ÷ 2 = 18 » ; « 18 × 2 + 5 = 41 » ; sous A : « 5 ajouté » ; sous C : « pas divisé par 2 » ; le choix B s'éclaire. | Réponse B ! À l'envers : quarante et un moins cinq, trente-six. La moitié, dix-huit mètres ! A ajoute cinq au lieu de l'enlever, et C oublie de prendre la moitié. |
| 02-commentaire | « hauteur × 3, puis + 2 = 47 ». | À toi : je triple sa hauteur, j'ajoute deux, et je trouve quarante-sept. À quelle hauteur est-il ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
