# 6e fin — LOT 6 « les restes » : voix à valider (BROUILLON)

Écrites le 08/12/2026 au soir. ⛔ Ni WAV ni rendu avant le « go » de Frédéric. Paysage ET short en dessin animé Ti Margo (comme les lots 4 et 5).

## Le vrai reste de la 6e (vérifié à la main)
`scripts/inventaire-videos-cm-college.cjs 6e` annonce 23 paysages + 20 shorts, mais il ignore les `aussi.microId`. En les comptant, 16 de ces micros sont déjà couvertes (vidéos CE2 / CM1 / CM2 de longueurs, périmètres, aires, solides, et les paysages 6e aire / volume). **Le vrai reste : 7 paysages + 6 shorts (13 vidéos)** :

- `fraction_quotient` : paysage + short (rien n'existe) ;
- `entier_calcul_pose_defi` : paysage + short (rien n'existe) ;
- `aire_longueur_convertir` : short seul (la paysage « diagonale » existe) ;
- durées 6e : les voix du **lot 0, VALIDÉES le 17/11** (`RECAP-durees-cp-6e.md`), jamais tournées. `duree_calculer` n'est couverte que par la vidéo CM1 (même microId) : on fait la vidéo 6e. `duree_convertir` et `duree_defi` ont déjà leur short (« diagonale ») : paysage seule. Une seule paysage est NOUVELLE : `duree_convertir`.

Retouches sur les voix déjà validées du lot 0 (rien d'autre ne change) : ajout de la phrase de fin standard (`10-abonne` / `05-abonne`) ; dans le short `duree_calculer`, les réponses sont remises dans un autre ordre (la bonne passe de C à A) pour ne jamais avoir deux fois la même lettre de suite.

Bonnes réponses sur les 20 questions (ordre Q1, Q2, short, par date) : 7 A, 7 B, 6 C, jamais deux fois la même lettre de suite. Shorts : ceinture blanche, Ti Margo dit « je ». Paysages : ceinture verte, **bleue** pour les deux défis. Métiers (7 paysages) : 3 filles et 4 garçons, 6 métiers sur 7 manuels ou de terrain (charpentier, maçonne, pilote de rallye, boulangère, coach sportive, chauffeur de car, organisatrice de festival). La Réunion : une seule fois (le car jaune d'Ismaël, déjà validé). À l'écran : « ÷ » pour la division, la fraction écrite 7/4 ; la voix dit « 7 sur 4 ».

Dates YouTube RÉSERVÉES le 08/12 (`dates-youtube-reservees.md`), une paire par jour, la paysage avant le short : **16/05 → 23/05/2028** (le CE1 lot 7 a pris 29/04 → 15/05).

| # | Vidéo | Micro | Métier | Ceinture | Q1 | Q2 | Short | Date |
|---|---|---|---|---|---|---|---|---|
| R1 | 6e-fraction-quotient | `fraction_quotient` | Malik, charpentier | verte | C | A | B « Les pizzas du foot » | 16/05 |
| R2 | 6e-calcul-pose-defi | `entier_calcul_pose_defi` | Lison, maçonne | bleue | B | C | A « Les minibus du tournoi » | 17/05 |
| R3 | (short seul) | `aire_longueur_convertir` | — | — | — | — | C « La cabane minuscule » | 18/05 |
| D1 | 6e-duree-temps-calculer | `duree_calculer` | Enzo, pilote de rallye (validé) | verte | B | C | A « Rendez-vous à 17 h 80 » | 19/05 |
| D2 | 6e-duree-temps-convertir | `duree_convertir` | Maëlle, boulangère (NOUVELLE) | verte | B | A | (short existant) | 20/05 |
| D3 | 6e-duree-temps-decimale | `duree_decimale` | Léa, coach sportive (validé) | verte | C | B | C « 1,5 heure de console » | 21/05 |
| D4 | 6e-duree-temps-probleme | `duree_probleme` | Ismaël, chauffeur du car jaune (validé) | verte | A | B | A « Le car déjà parti » | 22/05 |
| D5 | 6e-duree-temps-defi | `duree_defi` | Océane, organisatrice de festival (validé) | bleue | B | A | (short existant) | 23/05 |

---

## R1 · 6e-fraction-quotient (`fraction_quotient`) — Malik, charpentier · ceinture verte · Q1 C, Q2 A · short B
- **00-garde** : Une fraction est un quotient. 7 sur 4, c'est 7 divisé par 4.
- **01-situation** : Voici Malik. Il est charpentier : il construit les charpentes en bois des toits. Il doit couper une poutre de 7 mètres en 4 morceaux égaux. Combien mesure chaque morceau ?
- **02-quotient** : Chaque morceau mesure 7 divisé par 4. Ce quotient s'écrit avec une fraction : 7 sur 4 mètres. En haut, 7 : ce qu'on partage. En bas, 4 : le nombre de morceaux.
- **03-valeur** : Malik pose la division : 7 divisé par 4, 1,75. Chaque morceau mesure 1,75 mètre. 7 sur 4 et 1,75, c'est le même nombre.
- **04-verifier** : On vérifie : 4 fois 7 sur 4, ça redonne 7. Les 4 morceaux bout à bout refont la poutre de 7 mètres. 7 sur 4, c'est le nombre qui, multiplié par 4, donne 7.
- **05-question** : Question ! Malik coupe une planche de 3 mètres en 5 morceaux égaux. Combien mesure chaque morceau ? A : 5 sur 3 de mètre. B : 3 sur 8 de mètre. C : 3 sur 5 de mètre. Mets pause, et choisis !
- **05b-reponse** : Réponse C. 3 divisé par 5 s'écrit 3 sur 5. On partage 3 mètres : 3 en haut. En 5 morceaux : 5 en bas. Et 3 divisé par 5, 0,6 mètre.
- **06-piege** : Attention au piège ! L'ordre compte : 3 divisé par 5, ce n'est pas 5 divisé par 3. Ce qu'on partage va toujours en haut. Et parfois la division ne s'arrête pas : 1 divisé par 3, 0,333… Alors on garde la fraction 1 sur 3 : c'est le nombre exact.
- **07-question** : Question ! Malik pose 6 lattes identiques bout à bout. Elles mesurent 5 mètres en tout. Combien mesure une latte ? A : 5 sur 6 de mètre. B : 6 sur 5 de mètre. C : 1 mètre. Mets pause, et choisis !
- **07b-reponse** : Réponse A. 6 fois une latte, 5 mètres : une latte mesure 5 divisé par 6, 5 sur 6 de mètre. Et 6 fois 5 sur 6, 5.
- **08-defi** : À toi de jouer ! Malik coupe un liteau de 9 mètres en 4 morceaux égaux. Écris la longueur d'un morceau avec une fraction, puis avec une virgule. Mets pause, et cherche !
- **08b-correction** : Correction. 9 divisé par 4 s'écrit 9 sur 4. On pose la division : 9 divisé par 4, 2,25. Chaque morceau mesure 9 sur 4 mètres, soit 2,25 mètres. Et 4 fois 2,25, 9 : c'est juste.
- **09-finale** : Ce que tu as appris. Une fraction est un quotient : 7 sur 4, c'est 7 divisé par 4. Ce qu'on partage va en haut. Et 4 fois 7 sur 4 redonne 7.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-fraction-quotient-short — « Les pizzas du foot »
- **00-accroche** : Après le match de foot, on partage 3 pizzas entre 4 copains. Je calcule : chacun aura 4 sur 3 de pizza !
- **01-douter** : Hum… 4 sur 3, c'est plus qu'une pizza entière. Avec 3 pizzas pour 4, personne n'a une pizza entière !
- **02-question** : Question ! Quelle part de pizza a chaque copain ? A : 4 sur 3 de pizza. B : 3 sur 4 de pizza. C : 3 sur 7 de pizza. Mets pause, et choisis !
- **02b-reponse** : Réponse B ! 3 pizzas divisées par 4 : 3 sur 4 de pizza chacun. Ce qu'on partage va en haut.
- **03-ouf** : 3 quarts de pizza chacun… et 4 fois 3 quarts, 3 pizzas. Il ne reste pas une miette !
- **04-commentaire** : À toi : on partage 5 litres de jus entre 8 joueurs. Quelle fraction de litre pour chacun ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## R2 · 6e-calcul-pose-defi (`entier_calcul_pose_defi`) — Lison, maçonne · ceinture bleue · Q1 B, Q2 C · short A
- **00-garde** : Défis de calcul posé. On lit le problème, on choisit l'opération, puis on pose.
- **01-situation** : Voici Lison. Elle est maçonne : elle monte des murs en parpaings. Pour un garage, il lui faut 1 250 parpaings. Une palette en contient 40. Combien de palettes faut-il commander ?
- **02-choisir** : Quelle opération ? On cherche combien de fois 40 dans 1 250 : c'est une division. Lison pose 1 250 divisé par 40.
- **03-reste** : Quotient : 31. Reste : 10. 31 palettes, ça fait 1 240 parpaings : il en manque 10 ! Il faut une palette de plus : 32 palettes.
- **04-deux-etapes** : Ensuite, le prix. Une palette coûte 85 euros, la livraison 60 euros. Première étape : 32 fois 85, 2 720 euros. Deuxième étape : plus 60, 2 780 euros.
- **05-question** : Question ! Lison a 845 euros pour acheter du ciment. Elle a déjà dépensé 378 euros. Combien lui reste-t-il ? A : 1 223 euros. B : 467 euros. C : 533 euros. Mets pause, et choisis !
- **05b-reponse** : Réponse B. « Combien reste-t-il ? » : c'est une soustraction. On pose 845 moins 378 : 467 euros.
- **06-piege** : Attention au piège ! Dans une division, le reste compte. 31 palettes ne suffisent pas : il manquerait 10 parpaings. Quand tout doit être livré, on prend une palette de plus.
- **07-question** : Question ! Pour un muret, Lison pose 18 rangées de 36 briques. Combien de briques en tout ? A : 54 briques. B : 548 briques. C : 648 briques. Mets pause, et choisis !
- **07b-reponse** : Réponse C. Des rangées identiques : c'est une multiplication. On pose 36 fois 18 : 648 briques.
- **08-defi** : À toi de jouer ! Lison achète 7 sacs de ciment à 12 euros et 3 seaux à 9 euros. Elle paie avec 150 euros. Combien lui rend-on ? Mets pause, et cherche !
- **08b-correction** : Correction. Les sacs : 7 fois 12, 84 euros. Les seaux : 3 fois 9, 27 euros. En tout : 84 plus 27, 111 euros. On lui rend 150 moins 111 : 39 euros.
- **09-finale** : Ce que tu as appris. La question choisit l'opération. Un total : une addition. Ce qui reste : une soustraction. Des paquets identiques : une multiplication. Un partage : une division, et on regarde le reste. On calcule étape par étape.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-calcul-pose-defi-short — « Les minibus du tournoi »
- **00-accroche** : Mon club de basket part au tournoi : 50 joueurs. Un minibus a 8 places. Je calcule : 50 divisé par 8, 6, reste 2. Je réserve 6 minibus !
- **01-rater** : Le jour du départ… 6 minibus, 48 places. 2 joueurs restent sur le trottoir !
- **02-question** : Question ! Combien de minibus fallait-il réserver ? A : 7 minibus. B : 6 minibus. C : 8 minibus. Mets pause, et choisis !
- **02b-reponse** : Réponse A ! 6 minibus emmènent 48 joueurs. Il en reste 2 : il faut un minibus de plus. 7 minibus.
- **03-ouf** : 7 minibus, et tout le monde est à bord. En route pour le tournoi !
- **04-commentaire** : À toi : 75 supporters partent en voiture, 4 places par voiture. Combien de voitures faut-il ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## R3 · Short 6e-aire-longueur-convertir-short (`aire_longueur_convertir`) — « La cabane minuscule » · ceinture blanche · C
(La paysage `6e-aire-longueur-convertir-diagonale` existe déjà.)
- **00-accroche** : Je construis une cabane dans un arbre ! Il me faut une planche de 2,5 mètres. Je convertis : 2,5 mètres, c'est 25 centimètres. Je scie !
- **01-rater** : Hum… ma planche est grande comme ma main. Ma cabane est minuscule !
- **02-question** : Question ! Combien de centimètres dans 2,5 mètres ? A : 25 centimètres. B : 2 500 centimètres. C : 250 centimètres. Mets pause, et choisis !
- **02b-reponse** : Réponse C ! 1 mètre, c'est 100 centimètres. 2,5 fois 100 : 250 centimètres.
- **03-ouf** : Une planche de 250 centimètres… Ma cabane est assez grande pour moi et mes copains !
- **04-commentaire** : À toi : une corde d'escalade mesure 3,2 mètres. Combien de centimètres ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## D1 · 6e-duree-temps-calculer (`duree_calculer`) — Enzo, pilote de rallye · ceinture verte · Q1 B, Q2 C · short A
Voix VALIDÉES le 17/11 (`RECAP-durees-cp-6e.md`), reprises telles quelles + **10-abonne**.
### Short « Rendez-vous à 17 h 80 » — seule retouche : l'ordre des réponses
- **02-question** : Question ! À quelle heure finit mon match ? A : 18 heures 20. B : 18 heures 30. C : 17 heures 20. Mets pause, et choisis !
- **02b-reponse** : Réponse A ! 17 heures, plus 1 heure 20 : 18 heures 20.
- (+ **05-abonne**)

## D2 · 6e-duree-temps-convertir (`duree_convertir`) — Maëlle, boulangère · ceinture verte · Q1 B, Q2 A · NOUVELLE (short « diagonale » existant)
- **00-garde** : Convertir des durées. 1 heure, c'est 60 minutes. 1 minute, 60 secondes. 1 jour, 24 heures.
- **01-situation** : Voici Maëlle. Elle est boulangère. Sa pâte à pain doit reposer 150 minutes. Pour régler sa minuterie, elle veut le dire en heures et en minutes.
- **02-unites** : Les durées ne comptent pas par 10. 1 heure, c'est 60 minutes. 1 minute, c'est 60 secondes. 1 jour, c'est 24 heures. Et 1 semaine, 7 jours.
- **03-vers-minutes** : Des heures vers les minutes : on multiplie par 60. Le levain pousse 3 heures 20 minutes. 3 fois 60, 180 minutes, plus 20 : 200 minutes.
- **04-vers-heures** : Des minutes vers les heures : on fait des paquets de 60. 150 minutes : 2 paquets de 60, 120 minutes. Il reste 30 minutes. 150 minutes, c'est 2 heures 30 minutes.
- **05-question** : Question ! Le four de Maëlle chauffe pendant 900 secondes. Combien de minutes ? A : 9 minutes. B : 15 minutes. C : 90 minutes. Mets pause, et choisis !
- **05b-reponse** : Réponse B. Des secondes vers les minutes : des paquets de 60. 900 divisé par 60, 15 minutes.
- **06-piege** : Attention au piège ! 150 minutes, ce n'est pas 1 heure 50. On ne compte pas par 100 : une heure, c'est 60 minutes. 150 minutes, c'est 2 heures 30.
- **07-question** : Question ! Le levain de Maëlle se garde 72 heures au frais. Combien de jours ? A : 3 jours. B : 7 jours. C : 2 jours. Mets pause, et choisis !
- **07b-reponse** : Réponse A. 1 jour, c'est 24 heures. 72 divisé par 24, 3 jours.
- **08-defi** : À toi de jouer ! La bûche de Noël reste 2 heures 45 au frais, puis Maëlle la décore pendant 35 minutes. Combien de minutes en tout ? Et en heures et minutes ? Mets pause, et cherche !
- **08b-correction** : Correction. 2 heures 45 : 2 fois 60, 120, plus 45, 165 minutes. Plus 35 : 200 minutes. 200 minutes : 3 paquets de 60, 180, il reste 20. 3 heures 20 minutes.
- **09-finale** : Ce que tu as appris. 1 heure, 60 minutes. 1 minute, 60 secondes. 1 jour, 24 heures. Vers une unité plus petite, on multiplie. Vers une plus grande, on fait des paquets. Jamais par 100.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## D3 · 6e-duree-temps-decimale (`duree_decimale`) — Léa, coach sportive · verte · Q1 C, Q2 B · short C « 1,5 heure de console »
Voix VALIDÉES le 17/11, reprises telles quelles + **10-abonne** / **05-abonne**.

## D4 · 6e-duree-temps-probleme (`duree_probleme`) — Ismaël, chauffeur du car jaune · verte · Q1 A, Q2 B · short A « Le car déjà parti »
Voix VALIDÉES le 17/11, reprises telles quelles + **10-abonne** / **05-abonne**.

## D5 · 6e-duree-temps-defi (`duree_defi`) — Océane, organisatrice de festival · bleue · Q1 B, Q2 A (short « diagonale » existant)
Voix VALIDÉES le 17/11, reprises telles quelles + **10-abonne**.

---
Phrase de fin, partout : « Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! »
