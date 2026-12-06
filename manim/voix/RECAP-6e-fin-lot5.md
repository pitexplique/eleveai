# 6e fin — LOT 5 : algèbre (4) + algorithmique (6) — voix à valider (BROUILLON)

> **06/12 : EN FABRICATION.** Frédéric (relayé par le chef) : « ON continue terminale et la série du CP à la 6e ». WAV Julie −6 faits (20 dossiers, 14/7). Dates 19/04 → 28/04/2028 RÉSERVÉES.
> **Choix de la mère sur les points ouverts (Frédéric peut revenir dessus) :**
> 1. « Scratch » dit UNE fois, dans `algo_sequence` (04-programme : « le lutin de Scratch »), comme la banque du coach ; partout ailleurs « le lutin ».
> 2. Nord / est / sud / ouest GARDÉS (comme la banque du coach).
> 3. L'ascenseur GARDÉ pour `algo_lire_programme` (contexte de vie).
> 4. Triangle NON ajouté : `algo_figure` reste au carré et au rectangle (90°).
> 5. Longueur GARDÉE : la qualité avant la durée.

Écrites le 05/12/2026. Ni WAV ni rendu avant le « go » de Frédéric. Modèle : lot 4 (mêmes clés, même fin, mêmes « Mets pause ») ; paysage ET short en dessin animé Ti Margo. Calées sur `algebre.bank.ts` (pré-algébrique, SANS lettre : schéma en barres, on retire l'écart puis on partage ; prix inconnus par comparaison de deux achats ; motif évolutif type maisons en allumettes 6 puis 5 de plus ; défis = parts double/triple et remonter un motif) et `algorithmique.bank.ts` (lutin, drapeau vert, avancer de / tourner de 90° = vers la droite / répéter N fois ; directions nord-est-sud-ouest ; carré = répéter 4 fois avancer, tourner de 90°). Bonnes réponses : 10 A, 10 B, 10 C, jamais deux fois la même lettre de suite sur les 30 (ordre Q1, Q2, short) ; paysages {"B":7,"A":7,"C":6}, shorts {"C":4,"B":3,"A":3}. Shorts : ceinture blanche, Ti Margo. Paysages : ceinture verte, bleue pour les deux défis. Métiers : 5 filles (Romy, Salomé, Capucine, Apolline, Héloïse), 5 garçons (Marius, Timothée, Bilal, Basile, Elias), 9 métiers manuels sur 10 (apicultrice, primeur, serveuse, chocolatier, magasinier, pépiniériste, technicien d'ascenseurs, peintre en marquage au sol, opérateur de découpe laser ; seul « pilote de ligne » ne l'est pas) ; prénoms et métiers absents des voix 6e existantes. Réunion : aucune mention. Division dite « divisé par », écrite « ÷ » à l'écran ; « degrés » écrits « ° ». Le mot « Scratch » n'est jamais dit (on dit « le lutin », « le drapeau vert », comme la banque). Chaque nombre dit est écrit à l'écran. Dates proposées : 19/04 → 28/04 (une paire par jour, paysage avant short, à la suite du CE1 lot 6 09/04 → 18/04/2028).

| # | Vidéo | Micro | Métier | Ceinture | Q1 | Q2 | Short | Date |
|---|---|---|---|---|---|---|---|---|
| AL1 | 6e-algebre-barres | `algebre_barres` | Romy, apicultrice | verte | B | A | C « Le miel des deux ruches » | 19/04 |
| AL2 | 6e-algebre-inconnues | `algebre_inconnues` | Marius, primeur | verte | A | C | B « Un ticket, deux prix ? » | 20/04 |
| AL3 | 6e-algebre-motif | `algebre_motif` | Salomé, serveuse dans un restaurant | verte | C | B | A « Les maisons en allumettes » | 21/04 |
| AL4 | 6e-algebre-defi | `algebre_defi` | Timothée, chocolatier | bleue | B | A | C « Le double des chocolats » | 22/04 |
| AG1 | 6e-algo-sequence | `algo_sequence` | Capucine, pilote de ligne | verte | B | C | A « Chaussettes ou chaussures ? » | 23/04 |
| AG2 | 6e-algo-deplacement | `algo_deplacement` | Bilal, magasinier | verte | C | A | B « Tourner, ce n'est pas avancer » | 24/04 |
| AG3 | 6e-algo-repetition | `algo_repetition` | Apolline, pépiniériste | verte | A | B | C « Le robot qui plante » | 25/04 |
| AG4 | 6e-algo-lire | `algo_lire_programme` | Basile, technicien de maintenance d'ascenseurs | verte | B | C | A « L'ascenseur fou » | 26/04 |
| AG5 | 6e-algo-figure | `algo_figure` | Héloïse, peintre en marquage au sol | verte | C | A | B « Le carré qui ne ferme pas » | 27/04 |
| AG6 | 6e-algo-defi | `algo_defi` | Elias, opérateur sur machine de découpe laser | bleue | A | B | C « La boucle oubliée » | 28/04 |

## 6e-algebre-barres (`algebre_barres`) — Romy, apicultrice · ceinture verte · Q1 B, Q2 A · short C
- **00-garde** : Résoudre un problème avec un schéma en barres. On dessine avant de calculer.
- **01-situation** : Voici Romy. Elle est apicultrice : elle élève des abeilles et récolte leur miel. Cette année, ses deux ruches ont donné 48 kilos de miel en tout. La grande ruche a donné 12 kilos de plus que la petite.
- **02-dessiner** : On dessine une barre pour la petite ruche. Pour la grande : la même barre, plus un morceau de 12. Une accolade réunit les deux : 48 kilos en tout.
- **03-retirer** : On retire le morceau de 12 : 48 moins 12, 36. Il reste deux barres égales.
- **04-partager** : 36 divisé par 2, 18. La petite ruche a donné 18 kilos, la grande 18 plus 12, 30 kilos. On vérifie : 18 plus 30, 48.
- **05-question** : Question ! Le schéma montre 3 barres égales. Elles font 27 en tout. Combien vaut une barre ? A : 24. B : 9. C : 81. Mets pause, et choisis !
- **05b-reponse** : Réponse B. 3 barres égales font 27 : 27 divisé par 3, 9. Une barre vaut 9.
- **06-piege** : Attention au piège ! On ne partage pas 48 en deux tout de suite : 24 et 24, les deux ruches auraient autant. D'abord on retire l'écart de 12, ensuite on partage.
- **07-question** : Question ! Deux nombres ont pour somme 20. Le grand dépasse le petit de 4. Que fait-on en premier ? A : on retire 4 : 20 moins 4, 16. B : on partage 20 en deux : 10. C : on ajoute 4 : 20 plus 4, 24. Mets pause, et choisis !
- **07b-reponse** : Réponse A. On retire d'abord l'écart : il reste 16, deux barres égales de 8. Le petit vaut 8, le grand 12.
- **08-defi** : À toi de jouer ! Romy remplit deux pots. Le grand pot contient le double du petit. Ensemble, ils contiennent 900 grammes de miel. Combien de grammes dans le petit pot ? Mets pause, et cherche !
- **08b-correction** : Correction. Le petit pot fait 1 barre, le grand en fait 2 : 3 barres en tout. 900 divisé par 3, 300 grammes dans le petit pot, et 600 grammes dans le grand.
- **09-finale** : Ce que tu as appris. On dessine une barre par nombre inconnu. On retire ce qui dépasse, puis on partage en barres égales. Et on vérifie avec le total.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algebre-barres-short — « Le miel des deux ruches »
- **00-accroche** : Mes deux ruches ont donné 48 kilos de miel. La grande a donné 12 kilos de plus. Facile : 48 divisé par 2, 24 kilos chacune !
- **01-verifier** : Hum… 24 et 24, c'est pareil. Mais la grande devait en avoir 12 de plus !
- **02-question** : Question ! Pour trouver la petite ruche, que fait-on d'abord ? A : on partage 48 en deux. B : on ajoute 12 à 48. C : on retire 12 de 48. Mets pause, et choisis !
- **02b-reponse** : Réponse C ! 48 moins 12, 36. Puis 36 divisé par 2, 18 kilos pour la petite ruche.
- **03-ouf** : 18 kilos pour la petite, 30 kilos pour la grande. 18 plus 30, 48 : c'est juste !
- **04-commentaire** : À toi : deux nombres ont pour somme 30. Le grand dépasse le petit de 6. Quel est le petit ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## 6e-algebre-inconnues (`algebre_inconnues`) — Marius, primeur · ceinture verte · Q1 A, Q2 C · short B
- **00-garde** : Trouver des prix inconnus. On retire ce qu'on connaît, on compare deux achats.
- **01-situation** : Voici Marius. Il est primeur : il vend des fruits et des légumes au marché. Le vent a fait tomber les étiquettes de prix ! Il les retrouve avec ses tickets de caisse.
- **02-retirer** : Ticket 1 : 1 ananas et 2 melons, 10 euros. Marius sait qu'un ananas coûte 4 euros. Il le retire : 10 moins 4, 6 euros pour les 2 melons.
- **03-partager** : 2 melons pour 6 euros : 6 divisé par 2, 3 euros. Un melon coûte 3 euros.
- **04-comparer** : Ticket 2 : 2 mangues et 1 citron, 8 euros. Ticket 3 : 2 mangues et 4 citrons, 14 euros. Les 2 mangues sont sur les deux tickets. Ce qui change : 3 citrons de plus, et 6 euros de plus. 6 divisé par 3, 2 euros le citron.
- **05-question** : Question ! Un ananas coûte 4 euros. 1 ananas et 3 melons coûtent 13 euros. Combien coûtent les 3 melons ? A : 9 euros. B : 17 euros. C : 3 euros. Mets pause, et choisis !
- **05b-reponse** : Réponse A. On retire l'ananas : 13 moins 4, 9 euros pour les 3 melons. Un seul melon coûte 3 euros.
- **06-piege** : Attention au piège ! Un seul ticket, 1 ananas et 1 melon pour 7 euros, ne suffit pas : 4 et 3, ou 5 et 2, ça marche aussi. Pour deux prix inconnus, il faut une deuxième information.
- **07-question** : Question ! Ticket 1 : 3 kiwis et 1 pomme, 5 euros. Ticket 2 : 3 kiwis et 3 pommes, 9 euros. Combien coûte une pomme ? A : 4 euros. B : 3 euros. C : 2 euros. Mets pause, et choisis !
- **07b-reponse** : Réponse C. Les 3 kiwis sont sur les deux tickets. Ce qui change : 2 pommes de plus, et 4 euros de plus. 4 divisé par 2, 2 euros la pomme.
- **08-defi** : À toi de jouer ! Ticket A : 2 avocats et 1 ananas, 8 euros. Ticket B : 2 avocats et 3 ananas, 16 euros. Combien coûte un ananas ? Et un avocat ? Mets pause, et cherche !
- **08b-correction** : Correction. 2 ananas de plus, 8 euros de plus : 8 divisé par 2, 4 euros l'ananas. Ticket A : 8 moins 4, 4 euros pour 2 avocats, donc 2 euros l'avocat.
- **09-finale** : Ce que tu as appris. On retire du total ce qu'on connaît déjà. Quand deux achats ont une partie commune, on regarde seulement ce qui change.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algebre-inconnues-short — « Un ticket, deux prix ? »
- **00-accroche** : Un ananas et un melon coûtent 7 euros ensemble. Je devine : l'ananas coûte 5 euros, le melon 2 euros !
- **01-douter** : Hum… 4 et 3, ça fait aussi 7. Et 6 et 1 aussi !
- **02-question** : Question ! 1 ananas et 1 melon coûtent 7 euros. Avec ce seul ticket, peut-on trouver chaque prix ? A : oui : 5 euros et 2 euros. B : non, il faut une autre information. C : oui : 7 divisé par 2. Mets pause, et choisis !
- **02b-reponse** : Réponse B ! Plusieurs prix marchent. Il faut une deuxième information, par exemple le prix de l'ananas.
- **03-ouf** : Je lis l'étiquette : l'ananas coûte 4 euros. Alors le melon : 7 moins 4, 3 euros !
- **04-commentaire** : À toi : 2 citrons et 1 mangue coûtent 7 euros. La mangue coûte 3 euros. Combien coûte un citron ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## 6e-algebre-motif (`algebre_motif`) — Salomé, serveuse dans un restaurant · ceinture verte · Q1 C, Q2 B · short A
- **00-garde** : Un motif qui grandit. On repère ce qui s'ajoute à chaque étape.
- **01-situation** : Voici Salomé. Elle est serveuse dans un restaurant. Pour un repas de groupe, elle met des tables carrées bout à bout. Autour d'une seule table : 4 chaises.
- **02-etapes** : Étape 1 : 1 table, 4 chaises. Étape 2 : 2 tables, 6 chaises. Étape 3 : 3 tables, 8 chaises.
- **03-regularite** : À chaque table ajoutée : 2 chaises de plus, une de chaque côté. C'est la régularité du motif : plus 2 à chaque étape.
- **04-tableau** : Salomé fait un tableau. 1 table : 4 chaises. 2 tables : 6. 3 tables : 8. 4 tables : 10. 5 tables : 12.
- **05-question** : Question ! Un motif commence par 3, 7, 11… De combien augmente-t-il à chaque étape ? A : de 3. B : de 7. C : de 4. Mets pause, et choisis !
- **05b-reponse** : Réponse C. 7 moins 3, 4. 11 moins 7, 4. On ajoute 4 à chaque étape.
- **06-piege** : Attention au piège ! 2 tables, 6 chaises. Pour 4 tables, ce n'est pas le double, 12 chaises ! Les chaises des deux bouts ne se doublent pas. On compte : 6, 8, puis 10 chaises.
- **07-question** : Question ! Étape 1 : 5. On ajoute 3 à chaque étape. Combien vaut l'étape 4 ? A : 17. B : 14. C : 12. Mets pause, et choisis !
- **07b-reponse** : Réponse B. 5, puis 8, puis 11, puis 14. De l'étape 1 à l'étape 4, on ajoute 3 trois fois.
- **08-defi** : À toi de jouer ! Salomé met 10 tables bout à bout. Combien de chaises faut-il ? Mets pause, et cherche !
- **08b-correction** : Correction. 4 chaises pour la première table, puis 2 de plus pour chacune des 9 autres. 4 plus 9 fois 2, 4 plus 18, 22 chaises.
- **09-finale** : Ce que tu as appris. Dans un motif qui grandit, on cherche ce qui s'ajoute à chaque étape, et on fait un tableau. On ne double pas sans réfléchir.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algebre-motif-short — « Les maisons en allumettes »
- **00-accroche** : Je construis des maisons en allumettes ! 1 maison : 6 allumettes. 2 maisons collées : 11 allumettes.
- **01-compter** : La nouvelle maison partage un mur avec sa voisine. Elle ajoute 5 allumettes, pas 6.
- **02-question** : Question ! 1 maison : 6 allumettes, puis 5 de plus par maison. Combien pour 3 maisons ? A : 16 allumettes. B : 18 allumettes. C : 15 allumettes. Mets pause, et choisis !
- **02b-reponse** : Réponse A ! 6, puis 11, puis 16 allumettes.
- **03-ouf** : Ma rangée de 3 maisons tient debout… avec 16 allumettes pile !
- **04-commentaire** : À toi : combien d'allumettes pour 4 maisons ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## 6e-algebre-defi (`algebre_defi`) — Timothée, chocolatier · ceinture bleue · Q1 B, Q2 A · short C
- **00-garde** : Défis : partager en parts, et remonter un motif. On dessine d'abord.
- **01-situation** : Voici Timothée. Il est chocolatier : il fabrique des chocolats et les range dans des boîtes. Aujourd'hui, il répartit 60 chocolats dans 3 boîtes.
- **02-parts** : La boîte 2 a le double de la boîte 1. La boîte 3, le triple de la boîte 1. On dessine : boîte 1, 1 part. Boîte 2, 2 parts. Boîte 3, 3 parts. En tout : 6 parts égales.
- **03-calcul** : 60 divisé par 6, 10. Une part vaut 10 chocolats. Boîte 1 : 10. Boîte 2 : 20. Boîte 3 : 30. On vérifie : 10 plus 20 plus 30, 60.
- **04-remonter** : Pour sa vitrine, il empile des étages : 4 chocolats à l'étape 1, puis 3 de plus à chaque étape. Quelle étape en demande 13 ? On remonte : 4, 7, 10, 13. C'est l'étape 4.
- **05-question** : Question ! Deux boîtes contiennent 40 chocolats. La seconde a le triple de la première. En combien de parts égales coupe-t-on 40 ? A : en 3 parts. B : en 4 parts. C : en 2 parts. Mets pause, et choisis !
- **05b-reponse** : Réponse B. 1 part pour la première, 3 pour la seconde : 4 parts. 40 divisé par 4, 10 chocolats dans la première.
- **06-piege** : Attention au piège ! Le triple, ce n'est pas 3 parts en tout. La première boîte compte aussi : 1 part plus 3 parts, 4 parts.
- **07-question** : Question ! Un motif : 5 à l'étape 1, puis 4 de plus à chaque étape. Quelle étape vaut 17 ? A : l'étape 4. B : l'étape 3. C : l'étape 5. Mets pause, et choisis !
- **07b-reponse** : Réponse A. 5, 9, 13, 17 : on a compté 4 étapes.
- **08-defi** : À toi de jouer ! Timothée range 90 chocolats dans 3 boîtes. La boîte 2 a le double de la boîte 1. La boîte 3 a 30 chocolats de plus que la boîte 1. Combien dans chaque boîte ? Mets pause, et cherche !
- **08b-correction** : Correction. On retire les 30 en plus : 90 moins 30, 60. Il reste 4 parts égales : 1, plus 2, plus 1. 60 divisé par 4, 15. Boîte 1 : 15. Boîte 2 : 30. Boîte 3 : 45. Et 15 plus 30 plus 45, 90.
- **09-finale** : Ce que tu as appris. Le double, c'est 2 parts, le triple, 3 parts, sans oublier la part de départ. Pour remonter un motif, on avance étape par étape jusqu'au nombre cherché.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algebre-defi-short — « Le double des chocolats »
- **00-accroche** : J'ai 60 chocolats pour deux boîtes. La grande a le double de la petite. Facile : 60 divisé par 2, 30 chocolats dans la petite !
- **01-douter** : Hum… 30 dans la petite, et le double, 60, dans la grande. Ça fait 90 ! J'en ai seulement 60.
- **02-question** : Question ! La grande boîte a le double de la petite. En combien de parts égales partage-t-on 60 ? A : en 2 parts. B : en 4 parts. C : en 3 parts. Mets pause, et choisis !
- **02b-reponse** : Réponse C ! 1 part pour la petite, 2 pour la grande : 3 parts. 60 divisé par 3, 20 chocolats dans la petite.
- **03-ouf** : 20 dans la petite, 40 dans la grande. 20 plus 40, 60 : les boîtes sont pleines !
- **04-commentaire** : À toi : 80 chocolats, et la grande boîte a le triple de la petite. Combien dans la petite ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## 6e-algo-sequence (`algo_sequence`) — Capucine, pilote de ligne · ceinture verte · Q1 B, Q2 C · short A
- **00-garde** : Une suite d'instructions. On les exécute une par une, dans l'ordre.
- **01-situation** : Voici Capucine. Elle est pilote de ligne : elle conduit des avions. Avant chaque vol, elle suit une liste d'instructions, de haut en bas, sans en sauter.
- **02-liste** : Instruction 1 : fermer les portes. Instruction 2 : démarrer les moteurs. Instruction 3 : rouler jusqu'à la piste. Instruction 4 : décoller.
- **03-ordre** : L'ordre compte ! Décoller avant de démarrer les moteurs : impossible. Un programme, c'est pareil : l'ordinateur fait les instructions une par une, dans l'ordre.
- **04-programme** : Sur l'écran, le lutin a son programme. Quand on clique sur le drapeau vert : avancer de 10 pas, dire Bonjour, avancer de 20 pas. 3 instructions, dans cet ordre.
- **05-question** : Question ! Instruction 1 : avancer. Instruction 2 : tourner. Instruction 3 : dire Bonjour. Quelle est la deuxième instruction ? A : avancer. B : tourner. C : dire Bonjour. Mets pause, et choisis !
- **05b-reponse** : Réponse B. On lit dans l'ordre, de haut en bas : la deuxième instruction, c'est tourner.
- **06-piege** : Attention au piège ! On ne lit pas les instructions dans n'importe quel ordre. Les mêmes instructions dans un autre ordre donnent un autre résultat.
- **07-question** : Question ! Drapeau vert : avancer de 10 pas, dire Bonjour, avancer de 20 pas. Que fait le lutin juste après avoir dit Bonjour ? A : il avance de 10 pas. B : il s'arrête. C : il avance de 20 pas. Mets pause, et choisis !
- **07b-reponse** : Réponse C. Après dire Bonjour vient l'instruction suivante : avancer de 20 pas.
- **08-defi** : À toi de jouer ! Le programme du lutin : avancer de 10 pas, avancer de 30 pas, dire Fini, avancer de 5 pas. Combien d'instructions, sans compter le drapeau ? Et de combien de pas avance-t-il en tout ? Mets pause, et cherche !
- **08b-correction** : Correction. 4 instructions. Il avance de 10 plus 30 plus 5, 45 pas. Dire Fini ne le fait pas avancer.
- **09-finale** : Ce que tu as appris. Un programme est une suite d'instructions. On les exécute une par une, de haut en bas. L'ordre est important.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algo-sequence-short — « Chaussettes ou chaussures ? »
- **00-accroche** : Je me prépare pour le match ! Mon programme : mettre les chaussures, puis mettre les chaussettes.
- **01-rater** : Aïe… les chaussettes ne passent pas par-dessus les chaussures !
- **02-question** : Question ! Quel ordre est le bon ? A : chaussettes, puis chaussures. B : chaussures, puis chaussettes. C : l'ordre ne compte pas. Mets pause, et choisis !
- **02b-reponse** : Réponse A ! Dans un programme, l'ordre des instructions compte.
- **03-ouf** : Chaussettes, puis chaussures… En route pour le match !
- **04-commentaire** : À toi : avancer de 10 pas, puis avancer de 15 pas. De combien de pas le lutin avance-t-il en tout ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## 6e-algo-deplacement (`algo_deplacement`) — Bilal, magasinier · ceinture verte · Q1 C, Q2 A · short B
- **00-garde** : Programmer un déplacement. Avancer, tourner à droite, tourner à gauche.
- **01-situation** : Voici Bilal. Il est magasinier dans un grand entrepôt. Un petit robot transporte les colis sur un sol quadrillé. Bilal lui écrit son trajet.
- **02-avancer** : Avancer de 3 cases : le robot va tout droit, dans la direction où il regarde. Il ne change pas de direction.
- **03-tourner** : Tourner à droite de 90 degrés : le robot pivote sur place, d'un quart de tour. Il reste sur sa case. S'il regardait vers le nord, il regarde maintenant vers l'est.
- **04-trajet** : Le trajet du colis : avancer de 3 cases, tourner à droite de 90 degrés, avancer de 2 cases. Le colis arrive à l'étagère !
- **05-question** : Question ! Le robot regarde vers le nord. Il tourne à droite de 90 degrés. Vers où regarde-t-il ? A : vers le sud. B : vers l'ouest. C : vers l'est. Mets pause, et choisis !
- **05b-reponse** : Réponse C. Un quart de tour à droite : du nord, on passe à l'est.
- **06-piege** : Attention au piège ! Tourner de 90 degrés ne fait pas avancer de 90 cases. Tourner change seulement la direction : le robot reste sur sa case.
- **07-question** : Question ! Le robot avance de 3 cases, puis de 4 cases, tout droit. De combien de cases a-t-il avancé ? A : 7 cases. B : 12 cases. C : 1 case. Mets pause, et choisis !
- **07b-reponse** : Réponse A. Dans la même direction, on ajoute : 3 plus 4, 7 cases.
- **08-defi** : À toi de jouer ! Le robot regarde vers le nord. Bilal lui donne : tourner à droite de 90 degrés, tourner à droite de 90 degrés, avancer de 5 cases. Vers où va-t-il ? Mets pause, et cherche !
- **08b-correction** : Correction. Un quart de tour à droite : l'est. Un deuxième : le sud. Il avance de 5 cases vers le sud. Deux quarts de tour, c'est un demi-tour.
- **09-finale** : Ce que tu as appris. Avancer fait bouger tout droit. Tourner fait pivoter sur place, sans avancer. Un quart de tour à droite : du nord vers l'est.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algo-deplacement-short — « Tourner, ce n'est pas avancer »
- **00-accroche** : Mon robot regarde vers le nord. Je lui dis : tourner à droite de 90 degrés. Il va avancer de 90 cases !
- **01-attendre** : Hum… il a pivoté, mais il n'a pas bougé de sa case.
- **02-question** : Question ! Que fait : tourner à droite de 90 degrés ? A : il avance de 90 cases. B : il pivote d'un quart de tour, sur place. C : il recule d'une case. Mets pause, et choisis !
- **02b-reponse** : Réponse B ! Tourner change la direction. Pour bouger, il faut avancer.
- **03-ouf** : Je lui ajoute : avancer de 2 cases. Et zou, le colis part vers l'est !
- **04-commentaire** : À toi : le robot regarde vers l'est et fait un demi-tour. Vers où regarde-t-il ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## 6e-algo-repetition (`algo_repetition`) — Apolline, pépiniériste · ceinture verte · Q1 A, Q2 B · short C
- **00-garde** : La boucle répéter. Faire plusieurs fois les mêmes instructions.
- **01-situation** : Voici Apolline. Elle est pépiniériste : elle fait pousser de jeunes arbres. Son robot planteur sème des graines en ligne.
- **02-long** : Sans boucle, il faudrait écrire : planter une graine, avancer de 20 centimètres, planter une graine, avancer de 20 centimètres… 6 fois de suite. C'est long !
- **03-boucle** : Avec une boucle : répéter 6 fois : planter une graine, puis avancer de 20 centimètres. Tout ce qui est dans la boucle est fait 6 fois.
- **04-compter** : Résultat : 6 graines plantées. Et le robot a avancé de 6 fois 20, 120 centimètres.
- **05-question** : Question ! Répéter 4 fois : avancer de 10 pas. De combien de pas le lutin avance-t-il en tout ? A : 40 pas. B : 14 pas. C : 10 pas. Mets pause, et choisis !
- **05b-reponse** : Réponse A. 4 fois 10, 40 pas.
- **06-piege** : Attention au piège ! Dans répéter 5 fois, le bloc avancer n'est pas fait une seule fois. Tout ce qui est dans la boucle est fait 5 fois.
- **07-question** : Question ! Répéter 3 fois : avancer de 5 pas, puis dire Hop. Combien de fois le lutin dit-il Hop ? A : 1 fois. B : 3 fois. C : 5 fois. Mets pause, et choisis !
- **07b-reponse** : Réponse B. Dire Hop est dans la boucle : il est fait 3 fois.
- **08-defi** : À toi de jouer ! Le robot d'Apolline fait : répéter 8 fois : planter une graine, avancer de 25 centimètres. Combien de graines plante-t-il ? De combien de centimètres avance-t-il ? Mets pause, et cherche !
- **08b-correction** : Correction. 8 graines. Et 8 fois 25, 200 centimètres, soit 2 mètres.
- **09-finale** : Ce que tu as appris. La boucle répéter fait plusieurs fois les mêmes instructions. Pour compter, on multiplie : le nombre de tours, fois ce qui se passe à chaque tour.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algo-repetition-short — « Le robot qui plante »
- **00-accroche** : Mon robot doit planter 5 graines. J'écris planter, avancer, planter, avancer… Pff, c'est long !
- **01-idee** : Et si on disait au robot de répéter ?
- **02-question** : Question ! Répéter 5 fois : planter une graine, avancer de 10 centimètres. Combien de graines ? A : 1 graine. B : 10 graines. C : 5 graines. Mets pause, et choisis !
- **02b-reponse** : Réponse C ! Tout ce qui est dans la boucle est fait 5 fois : 5 graines.
- **03-ouf** : Une seule boucle, et toute la rangée est plantée !
- **04-commentaire** : À toi : répéter 6 fois : avancer de 10 pas. De combien de pas le lutin avance-t-il ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## 6e-algo-lire (`algo_lire_programme`) — Basile, technicien de maintenance d'ascenseurs · ceinture verte · Q1 B, Q2 C · short A
- **00-garde** : Lire un programme et prévoir son résultat, avant de le lancer.
- **01-situation** : Voici Basile. Il est technicien : il répare et entretient des ascenseurs. Pour tester un ascenseur, il lui donne un programme. Mais avant de le lancer, il prévoit où la cabine va s'arrêter.
- **02-suivre** : La cabine part du rez-de-chaussée, l'étage 0. Monter de 4 étages : étage 4. Descendre de 1 étage : étage 3. Monter de 2 étages : étage 5.
- **03-tableau** : Basile note chaque étape dans un tableau : 0, 4, 3, 5. On suit le programme ligne par ligne, et on note où l'on est.
- **04-boucle** : Avec une boucle : répéter 3 fois : monter de 2 étages. On compte les tours : 2, 4, 6. La cabine arrive à l'étage 6.
- **05-question** : Question ! Départ : étage 0. Monter de 5 étages, puis descendre de 2 étages. À quel étage arrive la cabine ? A : à l'étage 7. B : à l'étage 3. C : à l'étage 5. Mets pause, et choisis !
- **05b-reponse** : Réponse B. 0 plus 5, 5. Puis 5 moins 2, 3.
- **06-piege** : Attention au piège ! On ne regarde pas seulement la dernière ligne. Le résultat dépend de toutes les lignes, dans l'ordre.
- **07-question** : Question ! Départ : étage 0. Répéter 2 fois : monter de 3 étages, descendre de 1 étage. À quel étage arrive la cabine ? A : à l'étage 2. B : à l'étage 6. C : à l'étage 4. Mets pause, et choisis !
- **07b-reponse** : Réponse C. Tour 1 : 3, puis 2. Tour 2 : 5, puis 4. La cabine arrive à l'étage 4.
- **08-defi** : À toi de jouer ! Départ : étage 2. Répéter 3 fois : monter de 4 étages, descendre de 2 étages. À quel étage arrive la cabine ? Mets pause, et cherche !
- **08b-correction** : Correction. À chaque tour : plus 4, moins 2, donc 2 étages de plus. 3 tours : 6 étages de plus. 2 plus 6, la cabine arrive à l'étage 8.
- **09-finale** : Ce que tu as appris. Pour prévoir le résultat d'un programme, on le suit ligne par ligne, dans l'ordre, et on note chaque étape. Dans une boucle, on compte bien chaque tour.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algo-lire-short — « L'ascenseur fou »
- **00-accroche** : Je pars de l'étage 0. Le programme : monter de 3 étages, monter de 3 étages, descendre de 1 étage. Je lis la dernière ligne : je vais descendre !
- **01-douter** : Hum… mais avant, la cabine est montée deux fois !
- **02-question** : Question ! Départ : étage 0. Monter de 3, monter de 3, descendre de 1. Où s'arrête la cabine ? A : à l'étage 5. B : à l'étage 1. C : à l'étage 7. Mets pause, et choisis !
- **02b-reponse** : Réponse A ! 3, puis 6, puis 5. On suit toutes les lignes, dans l'ordre.
- **03-ouf** : Ding ! Étage 5. Exactement ce que j'avais prévu !
- **04-commentaire** : À toi : départ à l'étage 0. Répéter 4 fois : monter de 2 étages. À quel étage arrive la cabine ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## 6e-algo-figure (`algo_figure`) — Héloïse, peintre en marquage au sol · ceinture verte · Q1 C, Q2 A · short B
- **00-garde** : Tracer une figure avec un programme. Avancer, tourner, et répéter.
- **01-situation** : Voici Héloïse. Elle est peintre en marquage au sol : elle trace les lignes des terrains de sport. Sa machine à peinture suit un programme.
- **02-carre** : Pour un carré de 5 mètres : avancer de 5 mètres, tourner de 90 degrés, et cela 4 fois. Avec une boucle : répéter 4 fois : avancer de 5 mètres, tourner de 90 degrés.
- **03-pourquoi** : Pourquoi 4 fois ? Un carré a 4 côtés égaux. Pourquoi 90 degrés ? Pour faire un angle droit à chaque coin.
- **04-rectangle** : Pour un rectangle de 8 mètres sur 3 mètres, les côtés ne sont pas tous égaux. Répéter 2 fois : avancer de 8 mètres, tourner de 90 degrés, avancer de 3 mètres, tourner de 90 degrés.
- **05-question** : Question ! Répéter 4 fois : avancer de 50 pas, tourner de 90 degrés. Quelle figure est tracée ? A : un triangle. B : un losange sans angle droit. C : un carré. Mets pause, et choisis !
- **05b-reponse** : Réponse C. 4 côtés de 50 pas, et un angle droit à chaque coin : c'est un carré.
- **06-piege** : Attention au piège ! Répéter seulement 3 fois : avancer, tourner de 90 degrés. Il manque un côté : la figure n'est pas fermée. Pour un carré, il faut 4 tours.
- **07-question** : Question ! Héloïse veut un carré de 4 mètres de côté. Quel programme choisit-elle ? A : répéter 4 fois : avancer de 4 mètres, tourner de 90 degrés. B : répéter 4 fois : avancer de 4 mètres, tourner de 60 degrés. C : répéter 3 fois : avancer de 4 mètres, tourner de 90 degrés. Mets pause, et choisis !
- **07b-reponse** : Réponse A. 4 côtés, et 90 degrés pour les angles droits.
- **08-defi** : À toi de jouer ! Répéter 4 fois : avancer de 9 mètres, tourner de 90 degrés. Quelle figure la machine trace-t-elle ? Et combien de mètres de ligne peint-elle ? Mets pause, et cherche !
- **08b-correction** : Correction. Un carré de 9 mètres de côté. La machine peint 4 fois 9, 36 mètres de ligne.
- **09-finale** : Ce que tu as appris. Pour un carré : répéter 4 fois : avancer, tourner de 90 degrés. Le nombre de tours, c'est le nombre de côtés. La longueur peinte, c'est le périmètre.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algo-figure-short — « Le carré qui ne ferme pas »
- **00-accroche** : Je trace un carré avec ma machine à peinture ! Répéter 4 fois : avancer de 3 mètres, tourner de 60 degrés.
- **01-rater** : Oh… mes lignes ne se referment pas. Ce n'est pas un carré !
- **02-question** : Question ! Pour les coins d'un carré, de combien faut-il tourner ? A : de 60 degrés. B : de 90 degrés. C : de 4 degrés. Mets pause, et choisis !
- **02b-reponse** : Réponse B ! Un carré a 4 angles droits : on tourne de 90 degrés à chaque coin.
- **03-ouf** : Avancer de 3 mètres, tourner de 90 degrés, 4 fois… Le carré est fermé !
- **04-commentaire** : À toi : répéter 4 fois : avancer de 3 mètres, tourner de 90 degrés. Combien de mètres de ligne sont peints ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## 6e-algo-defi (`algo_defi`) — Elias, opérateur sur machine de découpe laser · ceinture bleue · Q1 A, Q2 B · short C
- **00-garde** : Défis d'algorithmique : compter les tours, suivre les directions, prévoir la figure.
- **01-situation** : Voici Elias. Il travaille sur une machine de découpe laser : elle découpe des plaques de métal en suivant un programme. Avant de lancer, il vérifie tout.
- **02-compter** : Répéter 3 fois : avancer de 5 centimètres. Puis avancer de 4 centimètres. La boucle donne 3 fois 5, 15. Plus 4 : le laser avance de 19 centimètres.
- **03-direction** : Le laser regarde vers le nord. Il tourne deux fois à droite de 90 degrés : il regarde vers le sud. Deux quarts de tour, c'est un demi-tour.
- **04-figure** : Répéter 4 fois : avancer de 10 centimètres, tourner de 90 degrés : un carré de 10 centimètres de côté. Le laser découpe 4 fois 10, 40 centimètres.
- **05-question** : Question ! Répéter 2 fois : avancer de 6 centimètres. Puis avancer de 3 centimètres. De combien le laser avance-t-il en tout ? A : 15 centimètres. B : 9 centimètres. C : 18 centimètres. Mets pause, et choisis !
- **05b-reponse** : Réponse A. La boucle : 2 fois 6, 12. Puis 12 plus 3, 15 centimètres.
- **06-piege** : Attention au piège ! Ce qui est après la boucle n'est fait qu'une fois. On ne répète que ce qui est dedans.
- **07-question** : Question ! Le laser regarde vers l'est. Il tourne deux fois à droite de 90 degrés. Vers où regarde-t-il ? A : vers le nord. B : vers l'ouest. C : vers le sud. Mets pause, et choisis !
- **07b-reponse** : Réponse B. Un quart de tour : le sud. Un deuxième : l'ouest. C'est un demi-tour.
- **08-defi** : À toi de jouer ! Elias découpe 3 carrés. Pour chacun : répéter 4 fois : avancer de 10 centimètres, tourner de 90 degrés. Combien de fois le bloc avancer est-il exécuté en tout ? Et combien de centimètres le laser découpe-t-il ? Mets pause, et cherche !
- **08b-correction** : Correction. 4 fois par carré, et 3 carrés : 3 fois 4, 12 fois. Et 12 fois 10, 120 centimètres de découpe.
- **09-finale** : Ce que tu as appris. Dans une boucle, on multiplie le nombre de tours par ce qui se passe à chaque tour, puis on ajoute ce qui vient après. Deux quarts de tour à droite font un demi-tour.
- **10-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

### Short 6e-algo-defi-short — « La boucle oubliée »
- **00-accroche** : Mon programme : répéter 3 fois : avancer de 5 centimètres. Puis avancer de 4 centimètres. Je compte : 5 plus 4, 9 centimètres !
- **01-douter** : Hum… j'ai oublié quelque chose. Les 5 centimètres sont dans la boucle !
- **02-question** : Question ! Répéter 3 fois : avancer de 5 centimètres. Puis avancer de 4 centimètres. Combien en tout ? A : 9 centimètres. B : 27 centimètres. C : 19 centimètres. Mets pause, et choisis !
- **02b-reponse** : Réponse C ! 3 fois 5, 15. Puis 15 plus 4, 19 centimètres.
- **03-ouf** : Le laser découpe 19 centimètres pile. Rien de gâché !
- **04-commentaire** : À toi : répéter 4 fois : avancer de 3 centimètres. Puis avancer de 2 centimètres. De combien avance-t-on en tout ? Réponds en commentaire !
- **05-abonne** : Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !

## À trancher par Frédéric
1. **Le mot « Scratch »** : jamais dit (on dit « le lutin », « le drapeau vert »). La banque du coach, elle, écrit « le lutin de Scratch ». Le dire une fois dans `algo_sequence` ?
2. **Orientation** : `algo_deplacement` et `algo_defi` utilisent nord / est / sud / ouest (comme la banque : « Un robot regarde vers le nord. Il tourne à droite. »). Garder, ou seulement « droite / gauche » ?
3. **`algo_lire_programme`** : l'ascenseur (monter / descendre d'étages, avec une boucle) plutôt que le lutin, pour un contexte de vie ; le lutin revient dans les autres épisodes. D'accord ?
4. **`algo_figure`** : on s'arrête au carré et au rectangle (90°). Le triangle équilatéral (tourner de 120°, et pas de 60°) est laissé de côté, trop piégeux en vidéo de ceinture verte. L'ajouter au défi ?
5. **Longueur** : 6 paysages font 1 900 à 1 990 caractères (lot 4 : 1 490 à 1 890), soit environ 10 s de plus. À raccourcir ?
6. **Dates** : 19/04 → 28/04/2028 proposées, à la suite du CE1 lot 6 (09/04 → 18/04, lui aussi encore en attente). Notées « PROPOSÉ » dans `dates-youtube-reservees.md` ; manifeste non touché.
