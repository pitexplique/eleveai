// lib/noel/calendrier.ts — LE CALENDRIER DE L'AVENT DE TI MARGO (27/11/2026).
//
// Frédéric, 27/11 : « Noël, c'est hyper important », « rajouter un onglet Noël ».
// Choix retenu : un défi par jour du 1er au 24 décembre, en trois niveaux
// (CP-CE2, CM-6e, collège-lycée), à faire seul ou à PROJETER (fond ardoise).
//
// ⛔ Une case ne s'ouvre qu'à SON jour (date de l'appareil du visiteur : Noël
//    tombe le même jour à Paris, à Montréal et à Saint-Denis).
// ⛔ Noël sous toutes les latitudes : neige, été austral, Hanoucca, Saint-Nicolas…
//    La Réunion ≈ 1 jour sur 24 (elle fait ~4 % du public).
// ⛔ QCM : la bonne réponse change de place (A, B ou C), jamais deux fois la même suite.
// ⛔ Division écrite « ÷ », jamais 15/3 hors des fractions.
// ⛔ Gratuit, rien à vendre ici : ça se projette en classe.
//
// ✅ 28/11 : les 24 jours sont écrits (72 défis). Frédéric les relit sur /noel?apercu=24.

export type Niveau = "ecole" | "cm" | "college";

export const NIVEAUX: { id: Niveau; label: string; classes: string }[] = [
  { id: "ecole", label: "Petits", classes: "CP – CE2" },
  { id: "cm", label: "Moyens", classes: "CM1 – 6e" },
  { id: "college", label: "Grands", classes: "5e – Tle" },
];

export type Question = {
  enonce: string;
  choix: [string, string, string];
  /** Index de la bonne réponse dans `choix` (0, 1 ou 2). */
  bonne: 0 | 1 | 2;
  solution: string;
};

export type Defi = {
  jour: number;
  /** Où l'on est ce jour-là. */
  lieu: string;
  emoji: string;
  /** Quelques lignes « Le savais-tu ? » pour un jour spécial (ex. le 20 décembre). */
  encart?: string;
  questions: Record<Niveau, Question>;
};

export const DEFIS: Defi[] = [
  {
    jour: 1,
    lieu: "Le calendrier de l'Avent",
    emoji: "🗓️",
    questions: {
      ecole: {
        enonce: "Le calendrier a 24 cases. Tu ouvres la première aujourd'hui. Combien de cases restent fermées ?",
        choix: ["24", "23", "25"],
        bonne: 1,
        solution: "24 − 1 = 23. Il reste 23 cases à ouvrir, une par jour.",
      },
      cm: {
        enonce: "Léo ouvre une case par jour, du 1er au 24 décembre. Chaque case cache 3 chocolats. Combien de chocolats en tout ?",
        choix: ["72", "27", "48"],
        bonne: 0,
        solution: "24 cases × 3 chocolats = 72 chocolats.",
      },
      college: {
        enonce: "Les cases sont numérotées de 1 à 24. Quelle est la somme de tous les numéros ?",
        choix: ["276", "288", "300"],
        bonne: 2,
        solution: "On range par paires : 1 + 24 = 25, 2 + 23 = 25… Il y a 12 paires : 12 × 25 = 300.",
      },
    },
  },
  {
    jour: 2,
    lieu: "Sous la neige, au Québec",
    emoji: "❄️",
    questions: {
      ecole: {
        enonce: "À Montréal, il neige. Lina fait 3 bonshommes de neige. Chacun a 2 boutons. Combien de boutons ?",
        choix: ["5", "6", "9"],
        bonne: 1,
        solution: "2 + 2 + 2 = 6. Il faut 6 boutons.",
      },
      cm: {
        enonce: "Il y avait 15 cm de neige. Il tombe 4 cm de neige par heure, pendant 6 heures. Quelle hauteur de neige à la fin ?",
        choix: ["25 cm", "24 cm", "39 cm"],
        bonne: 2,
        solution: "4 × 6 = 24 cm de neige en plus. 15 + 24 = 39 cm.",
      },
      college: {
        enonce: "À Québec, il fait −12 °C à 7 h et −3 °C à 15 h. De combien de degrés la température a-t-elle monté ?",
        choix: ["9 °C", "15 °C", "−15 °C"],
        bonne: 0,
        solution: "−3 − (−12) = −3 + 12 = 9. La température a monté de 9 °C.",
      },
    },
  },
  {
    jour: 3,
    lieu: "Noël en été, en Australie",
    emoji: "🏖️",
    questions: {
      ecole: {
        enonce: "À Sydney, Noël est en été. Sur la plage, il y a 12 serviettes. 4 enfants partent avec la leur. Combien de serviettes restent ?",
        choix: ["8", "16", "7"],
        bonne: 0,
        solution: "12 − 4 = 8. Il reste 8 serviettes.",
      },
      cm: {
        enonce: "Le barbecue de Noël commence à 11 h 45. Il dure 2 h 30. À quelle heure finit-il ?",
        choix: ["13 h 15", "14 h 15", "14 h 45"],
        bonne: 1,
        solution: "11 h 45 + 2 h = 13 h 45. Puis 13 h 45 + 30 min = 14 h 15.",
      },
      college: {
        enonce: "À Sydney, il fait 31 °C. Aux États-Unis, on compte en degrés Fahrenheit : F = 1,8 × C + 32. Combien de °F ?",
        choix: ["55,8 °F", "63 °F", "87,8 °F"],
        bonne: 2,
        solution: "1,8 × 31 = 55,8. Puis 55,8 + 32 = 87,8 °F.",
      },
    },
  },
  {
    jour: 4,
    lieu: "Les bougies de Hanoucca",
    emoji: "🕎",
    questions: {
      ecole: {
        enonce: "Pour Hanoucca, on allume 1 bougie le 1er soir, 2 bougies le 2e soir, 3 le 3e soir… Combien de bougies le 5e soir ?",
        choix: ["4", "6", "5"],
        bonne: 2,
        solution: "Une bougie de plus chaque soir : 1, 2, 3, 4, 5. Le 5e soir, 5 bougies.",
      },
      cm: {
        enonce: "Hanoucca dure 8 soirs : 1 bougie le 1er soir, 2 le 2e soir… 8 le 8e soir. Combien de bougies en tout ?",
        choix: ["36", "32", "64"],
        bonne: 0,
        solution: "1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = 36. Astuce : 1 + 8 = 9, 2 + 7 = 9… 4 paires de 9 = 36.",
      },
      college: {
        enonce: "Chaque soir, on allume aussi une bougie qui sert à allumer les autres : 2 bougies le 1er soir, 3 le 2e soir… 9 le 8e soir. Combien de bougies en tout ?",
        choix: ["36", "44", "45"],
        bonne: 1,
        solution: "2 + 3 + … + 9 = (1 + 2 + … + 8) + 8 = 36 + 8 = 44 bougies.",
      },
    },
  },
  {
    jour: 5,
    lieu: "Le marché de Noël de Strasbourg",
    emoji: "🎪",
    questions: {
      ecole: {
        enonce: "Au marché de Noël, un petit gâteau coûte 2 €. Tom en achète 4. Combien paie-t-il ?",
        choix: ["8 €", "6 €", "10 €"],
        bonne: 0,
        solution: "2 + 2 + 2 + 2 = 8. Tom paie 8 €.",
      },
      cm: {
        enonce: "Un sachet de 250 g de petits gâteaux coûte 6 €. Combien coûte 1 kg de ces gâteaux ?",
        choix: ["12 €", "18 €", "24 €"],
        bonne: 2,
        solution: "1 kg = 1 000 g = 4 sachets de 250 g. 4 × 6 € = 24 €.",
      },
      college: {
        enonce: "Un chocolat chaud coûtait 3,50 €. Son prix augmente de 20 %. Quel est le nouveau prix ?",
        choix: ["3,70 €", "4,20 €", "4,00 €"],
        bonne: 1,
        solution: "20 % de 3,50 € = 0,20 × 3,50 = 0,70 €. 3,50 + 0,70 = 4,20 €. (Ou 3,50 × 1,2 = 4,20.)",
      },
    },
  },
  {
    jour: 6,
    lieu: "La Saint-Nicolas, en Belgique",
    emoji: "🎁",
    questions: {
      ecole: {
        enonce: "Saint Nicolas apporte 15 clémentines. On les partage entre 3 enfants. Combien chacun en reçoit-il ?",
        choix: ["12", "18", "5"],
        bonne: 2,
        solution: "15 ÷ 3 = 5, car 5 + 5 + 5 = 15. Chacun reçoit 5 clémentines.",
      },
      cm: {
        enonce: "Saint Nicolas a 60 pains d'épices. Il en donne les trois quarts aux enfants de l'école. Combien en donne-t-il ?",
        choix: ["15", "45", "20"],
        bonne: 1,
        solution: "Un quart de 60 : 60 ÷ 4 = 15. Trois quarts : 3 × 15 = 45 pains d'épices.",
      },
      college: {
        enonce: "Dans le sac : 8 clémentines, 5 pains d'épices et 7 chocolats. On tire un objet au hasard. Quelle est la probabilité d'avoir un chocolat ?",
        choix: ["7/20", "7/13", "1/3"],
        bonne: 0,
        solution: "Il y a 8 + 5 + 7 = 20 objets, dont 7 chocolats. Probabilité : 7/20.",
      },
    },
  },
  {
    jour: 7,
    lieu: "Les letchis de La Réunion",
    emoji: "🌴",
    questions: {
      ecole: {
        enonce: "À La Réunion, Noël est en été : c'est la saison des letchis ! Mamie a 10 letchis. Elle en mange 3. Combien en reste-t-il ?",
        choix: ["13", "6", "7"],
        bonne: 2,
        solution: "10 − 3 = 7. Il reste 7 letchis.",
      },
      cm: {
        enonce: "Au marché, un kilo de letchis coûte 4,50 €. Combien coûtent 3 kilos ?",
        choix: ["12,50 €", "7,50 €", "13,50 €"],
        bonne: 2,
        solution: "3 × 4 € = 12 € et 3 × 0,50 € = 1,50 €. 12 + 1,50 = 13,50 €.",
      },
      college: {
        enonce: "Une grappe compte 24 letchis. Un tiers sont trop mûrs. Puis on donne un quart des autres aux voisins. Combien en reste-t-il pour la famille ?",
        choix: ["10", "12", "14"],
        bonne: 1,
        solution: "Trop mûrs : 24 ÷ 3 = 8, il en reste 16. Pour les voisins : 16 ÷ 4 = 4. Il reste 16 − 4 = 12 letchis.",
      },
    },
  },
  {
    jour: 8,
    lieu: "Les illuminations de Tokyo",
    emoji: "✨",
    questions: {
      ecole: {
        enonce: "À Tokyo, une rue a 4 arbres lumineux. Chaque arbre a 5 guirlandes. Combien de guirlandes ?",
        choix: ["9", "20", "15"],
        bonne: 1,
        solution: "5 + 5 + 5 + 5 = 20. Il y a 20 guirlandes.",
      },
      cm: {
        enonce: "Une allée lumineuse compte 1 200 ampoules. Un quart des ampoules sont bleues. Combien d'ampoules bleues ?",
        choix: ["300", "400", "120"],
        bonne: 0,
        solution: "Un quart, c'est partager en 4 : 1 200 ÷ 4 = 300 ampoules bleues.",
      },
      college: {
        enonce: "Une guirlande a 400 ampoules de 0,5 W chacune. Elle brille 6 heures par soir. Quelle énergie consomme-t-elle chaque soir ?",
        choix: ["240 Wh", "1 200 Wh", "2 400 Wh"],
        bonne: 1,
        solution: "Puissance : 400 × 0,5 = 200 W. Énergie : 200 W × 6 h = 1 200 Wh, soit 1,2 kWh.",
      },
    },
  },
  {
    jour: 9,
    lieu: "Kwanzaa, aux États-Unis",
    emoji: "🌽",
    questions: {
      ecole: {
        enonce: "Pour Kwanzaa, on allume 7 bougies : 3 rouges, 3 vertes et 1 noire. Combien de bougies ne sont pas noires ?",
        choix: ["6", "4", "3"],
        bonne: 0,
        solution: "3 + 3 = 6, ou 7 − 1 = 6. Il y a 6 bougies qui ne sont pas noires.",
      },
      cm: {
        enonce: "Kwanzaa dure 7 jours, du 26 décembre au 1er janvier. Chaque soir, la famille sert un repas à 9 personnes. Combien de repas en tout ?",
        choix: ["63", "56", "16"],
        bonne: 0,
        solution: "7 × 9 = 63 repas.",
      },
      college: {
        enonce: "Cinq bougies coûtent 2 €, 3 €, 3 €, 4 € et 8 €. Quelle est la médiane de ces prix ?",
        choix: ["4 €", "2 €", "3 €"],
        bonne: 2,
        solution: "Les prix sont rangés dans l'ordre. La valeur du milieu (la 3e sur 5) est 3 €. (La moyenne, elle, vaut 20 ÷ 5 = 4 €.)",
      },
    },
  },
  {
    jour: 10,
    lieu: "Les 13 lutins d'Islande",
    emoji: "🏔️",
    questions: {
      ecole: {
        enonce: "En Islande, 13 lutins passent avant Noël, un par nuit. 3 lutins sont déjà passés. Combien doivent encore venir ?",
        choix: ["16", "11", "10"],
        bonne: 2,
        solution: "13 − 3 = 10. Encore 10 lutins à attendre.",
      },
      cm: {
        enonce: "Le 1er lutin arrive le 12 décembre. Ensuite, un nouveau lutin arrive chaque nuit. Quel jour arrive le 13e lutin ?",
        choix: ["25 décembre", "24 décembre", "23 décembre"],
        bonne: 1,
        solution: "Du 1er au 13e lutin, il y a 12 nuits de plus : 12 + 12 = 24. Le 13e arrive le 24 décembre.",
      },
      college: {
        enonce: "Le 1er lutin laisse 1 cadeau, le 2e en laisse 3, le 3e en laisse 5… toujours 2 de plus. Combien en laisse le 13e lutin ?",
        choix: ["26", "25", "27"],
        bonne: 1,
        solution: "C'est une suite qui augmente de 2 : 1 + 12 × 2 = 25 cadeaux pour le 13e lutin.",
      },
    },
  },
  {
    jour: 11,
    lieu: "Le sapin de la Forêt-Noire",
    emoji: "🌲",
    questions: {
      ecole: {
        enonce: "Sur le sapin, il y a 6 boules bleues et 7 boules dorées. Combien de boules en tout ?",
        choix: ["13", "12", "1"],
        bonne: 0,
        solution: "6 + 7 = 13. Astuce : 6 + 6 = 12, et encore 1 : 13 boules.",
      },
      cm: {
        enonce: "Lucas achète un sapin à 35 €, un pied à 12 € et des boules à 18 €. Il paie avec un billet de 100 €. Combien lui rend-on ?",
        choix: ["35 €", "45 €", "65 €"],
        bonne: 0,
        solution: "Il dépense 35 + 12 + 18 = 65 €. On lui rend 100 − 65 = 35 €.",
      },
      college: {
        enonce: "L'ombre d'un sapin mesure 3 m. Au même moment, un bâton de 1 m a une ombre de 1,5 m. Quelle est la hauteur du sapin ?",
        choix: ["4,5 m", "2 m", "1,5 m"],
        bonne: 1,
        solution: "L'ombre est 1,5 fois plus longue que l'objet. Hauteur du sapin : 3 ÷ 1,5 = 2 m.",
      },
    },
  },
  {
    jour: 12,
    lieu: "Noël à la plage, au Brésil",
    emoji: "☀️",
    questions: {
      ecole: {
        enonce: "À Rio, Noël est en été. Il y a 9 parasols sur la plage. On en ferme 4. Combien restent ouverts ?",
        choix: ["13", "4", "5"],
        bonne: 2,
        solution: "9 − 4 = 5. Il reste 5 parasols ouverts.",
      },
      cm: {
        enonce: "Un jus de mangue coûte 2,40 €. Combien coûtent 5 jus de mangue ?",
        choix: ["10,40 €", "12 €", "7,40 €"],
        bonne: 1,
        solution: "5 × 2 € = 10 € et 5 × 0,40 € = 2 €. 10 + 2 = 12 €.",
      },
      college: {
        enonce: "Sur la plage, 3 glaces et 2 jus coûtent 13 €. Une glace coûte 3 €. Combien coûte un jus ?",
        choix: ["4 €", "3,50 €", "2 €"],
        bonne: 2,
        solution: "Les glaces : 3 × 3 = 9 €. Les 2 jus : 13 − 9 = 4 €. Un jus : 4 ÷ 2 = 2 €.",
      },
    },
  },
  {
    jour: 13,
    lieu: "La Sainte-Lucie, en Suède",
    emoji: "🕯️",
    questions: {
      ecole: {
        enonce: "En Suède, c'est la Sainte-Lucie. Une fille porte une couronne de 7 bougies. 2 bougies s'éteignent. Combien brillent encore ?",
        choix: ["9", "6", "5"],
        bonne: 2,
        solution: "7 − 2 = 5. Il reste 5 bougies allumées.",
      },
      cm: {
        enonce: "Le cortège de la Sainte-Lucie compte 48 enfants, en rangs de 6. Combien y a-t-il de rangs ?",
        choix: ["8", "6", "42"],
        bonne: 0,
        solution: "48 ÷ 6 = 8, car 6 × 8 = 48. Il y a 8 rangs.",
      },
      college: {
        enonce: "À Stockholm, le 13 décembre, le soleil se lève à 8 h 40 et se couche à 14 h 50. Combien de temps dure le jour ?",
        choix: ["6 h 50", "5 h 10", "6 h 10"],
        bonne: 2,
        solution: "De 8 h 40 à 14 h 40 : 6 h. Puis de 14 h 40 à 14 h 50 : 10 min. Le jour dure 6 h 10 : c'est très court !",
      },
    },
  },
  {
    jour: 14,
    lieu: "La bûche de Noël",
    emoji: "🍰",
    questions: {
      ecole: {
        enonce: "La bûche est coupée en 8 parts. La famille mange 5 parts. Combien de parts restent ?",
        choix: ["3", "13", "4"],
        bonne: 0,
        solution: "8 − 5 = 3. Il reste 3 parts de bûche.",
      },
      cm: {
        enonce: "On partage une bûche de 36 cm en 6 parts égales. Quelle est la longueur d'une part ?",
        choix: ["30 cm", "6 cm", "42 cm"],
        bonne: 1,
        solution: "36 ÷ 6 = 6, car 6 × 6 = 36. Chaque part mesure 6 cm.",
      },
      college: {
        enonce: "Marie mange un quart de la bûche, Hugo en mange un tiers. Quelle fraction de la bûche reste-t-il ?",
        choix: ["2/7", "5/12", "7/12"],
        bonne: 1,
        solution: "1/4 + 1/3 = 3/12 + 4/12 = 7/12 de la bûche mangés. Il reste 12/12 − 7/12 = 5/12.",
      },
    },
  },
  {
    jour: 15,
    lieu: "Les cartes de vœux",
    emoji: "💌",
    questions: {
      ecole: {
        enonce: "Zoé écrit 3 cartes de vœux chaque jour, pendant 4 jours. Combien de cartes écrit-elle ?",
        choix: ["7", "15", "12"],
        bonne: 2,
        solution: "3 + 3 + 3 + 3 = 12. Zoé écrit 12 cartes.",
      },
      cm: {
        enonce: "Un timbre coûte 1,39 €. Combien coûtent 10 timbres ?",
        choix: ["13,90 €", "139 €", "11,39 €"],
        bonne: 0,
        solution: "Fois 10 : chaque chiffre prend une valeur 10 fois plus grande. 1,39 × 10 = 13,9, soit 13,90 €.",
      },
      college: {
        enonce: "On envoie 20 cartes : 15 en France et 5 au Canada. On prend une carte au hasard. Quelle est la probabilité qu'elle parte au Canada ?",
        choix: ["1/4", "1/3", "1/5"],
        bonne: 0,
        solution: "5 cartes sur 20 : 5/20 = 1/4. (1/3, ce serait comparer 5 à 15, pas à 20.)",
      },
    },
  },
  {
    jour: 16,
    lieu: "Les Posadas du Mexique",
    emoji: "🪅",
    questions: {
      ecole: {
        enonce: "Au Mexique, on casse une piñata. 10 bonbons tombent. 5 enfants se les partagent. Combien chacun ?",
        choix: ["5", "2", "15"],
        bonne: 1,
        solution: "10 ÷ 5 = 2, car 2 + 2 + 2 + 2 + 2 = 10. Chacun a 2 bonbons.",
      },
      cm: {
        enonce: "Les Posadas durent 9 soirs, du 16 au 24 décembre. Chaque soir, la famille prépare 25 tamales. Combien de tamales en tout ?",
        choix: ["200", "250", "225"],
        bonne: 2,
        solution: "9 × 25 = 225. Astuce : 10 × 25 = 250, moins 25 : 225 tamales.",
      },
      college: {
        enonce: "Le 1er soir, la piñata contient 30 bonbons. Chaque soir, on en met 4 de plus que la veille. Combien en contient-elle le 9e soir ?",
        choix: ["36", "66", "62"],
        bonne: 2,
        solution: "Du 1er au 9e soir, on ajoute 4 bonbons 8 fois : 30 + 8 × 4 = 62 bonbons.",
      },
    },
  },
  {
    jour: 17,
    lieu: "Le traîneau de Laponie",
    emoji: "🦌",
    questions: {
      ecole: {
        enonce: "En Laponie, un traîneau est tiré par 2 rennes. Combien de rennes pour 4 traîneaux ?",
        choix: ["8", "6", "10"],
        bonne: 0,
        solution: "2 + 2 + 2 + 2 = 8. Il faut 8 rennes.",
      },
      cm: {
        enonce: "Un traîneau parcourt 12 km en 1 heure. Quelle distance parcourt-il en 3 h 30 ?",
        choix: ["36 km", "48 km", "42 km"],
        bonne: 2,
        solution: "En 3 h : 3 × 12 = 36 km. En 30 min (une demi-heure) : 6 km. 36 + 6 = 42 km.",
      },
      college: {
        enonce: "Un traîneau roule à 18 km/h. Combien de temps lui faut-il pour parcourir 27 km ?",
        choix: ["1 h 50", "1 h 05", "1 h 30"],
        bonne: 2,
        solution: "Durée = distance ÷ vitesse = 27 ÷ 18 = 1,5 h. Et 0,5 h = 30 min : 1 h 30.",
      },
    },
  },
  {
    jour: 18,
    lieu: "Le dernier jour d'école",
    emoji: "🎒",
    questions: {
      ecole: {
        enonce: "C'est le dernier jour d'école ! La classe a 24 élèves. 13 sont des filles. Combien de garçons ?",
        choix: ["37", "12", "11"],
        bonne: 2,
        solution: "24 − 13 = 11. Il y a 11 garçons.",
      },
      cm: {
        enonce: "Les vacances commencent le samedi 19 décembre. La rentrée est le lundi 4 janvier. Combien de jours de vacances, sans compter le jour de la rentrée ?",
        choix: ["15", "14", "16"],
        bonne: 2,
        solution: "Du 19 au 31 décembre : 13 jours. Du 1er au 3 janvier : 3 jours. 13 + 3 = 16 jours.",
      },
      college: {
        enonce: "Léa a 12 de moyenne avec 3 notes. Elle obtient une 4e note : 16. Quelle est sa nouvelle moyenne ?",
        choix: ["13", "14", "12,5"],
        bonne: 0,
        solution: "Total des 3 notes : 3 × 12 = 36. Avec la 4e : 36 + 16 = 52. Moyenne : 52 ÷ 4 = 13.",
      },
    },
  },
  {
    jour: 19,
    lieu: "En avion vers Montréal",
    emoji: "✈️",
    questions: {
      ecole: {
        enonce: "L'avion décolle à 10 h. Le vol dure 8 heures. À quelle heure atterrit-il, à la montre de Paris ?",
        choix: ["17 h", "18 h", "19 h"],
        bonne: 1,
        solution: "10 + 8 = 18. L'avion atterrit à 18 h, heure de Paris.",
      },
      cm: {
        enonce: "Une valise pèse 18,5 kg. La limite est de 23 kg. Combien de kilos peut-on encore ajouter ?",
        choix: ["5,5 kg", "4,5 kg", "5 kg"],
        bonne: 1,
        solution: "23 − 18,5 = 4,5. On peut ajouter 4,5 kg.",
      },
      college: {
        enonce: "Quand il est 16 h à Paris, il est 10 h à Montréal. L'avion part de Paris à 13 h et vole 8 h. Quelle heure est-il à Montréal à l'arrivée ?",
        choix: ["21 h", "13 h", "15 h"],
        bonne: 2,
        solution: "Arrivée à 13 + 8 = 21 h, heure de Paris. Montréal a 6 h de moins : 21 − 6 = 15 h.",
      },
    },
  },
  {
    jour: 20,
    lieu: "Fèt Kaf : la fête de la liberté, à La Réunion",
    emoji: "🥁",
    encart:
      "Le 20 décembre 1848, la fin de l'esclavage a été proclamée à La Réunion : plus de 60 000 personnes sont devenues libres. Chaque année, ce jour est férié sur l'île. On fête la liberté avec le maloya, des kabars (des fêtes en musique) et des repas partagés.",
    questions: {
      ecole: {
        enonce: "Pour fêter la liberté, un groupe de maloya joue avec 3 tambours et 4 kayambs. Combien d'instruments en tout ?",
        choix: ["12", "7", "6"],
        bonne: 1,
        solution: "3 + 4 = 7. Le groupe joue avec 7 instruments.",
      },
      cm: {
        enonce: "La liberté a été proclamée à La Réunion le 20 décembre 1848. Combien d'années se sont écoulées jusqu'au 20 décembre 2026 ?",
        choix: ["168", "188", "178"],
        bonne: 2,
        solution: "2026 − 1848 = 178. Astuce : de 1848 à 1900, 52 ans ; de 1900 à 2026, 126 ans ; 52 + 126 = 178 ans.",
      },
      college: {
        enonce: "Pour le kabar, une famille prépare un grand cari à partager. La recette pour 8 personnes demande 1,2 kg de poulet. Combien en faut-il pour 30 personnes ?",
        choix: ["3,6 kg", "4,5 kg", "2,4 kg"],
        bonne: 1,
        solution: "Pour une personne : 1,2 ÷ 8 = 0,15 kg. Pour 30 personnes : 0,15 × 30 = 4,5 kg de poulet.",
      },
    },
  },
  {
    jour: 21,
    lieu: "Le solstice : hiver au nord, été au sud",
    emoji: "🌍",
    questions: {
      ecole: {
        enonce: "Aujourd'hui, c'est l'hiver en France et l'été en Australie. Il fait 5 °C à Paris et 25 °C à Sydney. Combien de degrés d'écart ?",
        choix: ["20", "30", "15"],
        bonne: 0,
        solution: "De 5 à 25, on ajoute 20. Il y a 20 degrés d'écart.",
      },
      cm: {
        enonce: "Le 21 décembre, à Paris, le soleil se lève à 8 h 42 et se couche à 16 h 56. Combien de temps dure le jour ?",
        choix: ["7 h 14", "8 h 14", "8 h 54"],
        bonne: 1,
        solution: "De 8 h 42 à 16 h 42 : 8 h. Puis de 16 h 42 à 16 h 56 : 14 min. Le jour dure 8 h 14, le plus court de l'année.",
      },
      college: {
        enonce: "La Terre fait un tour complet sur elle-même (360°) en 24 heures. De combien de degrés tourne-t-elle en 1 heure ?",
        choix: ["15°", "24°", "36°"],
        bonne: 0,
        solution: "360 ÷ 24 = 15. Elle tourne de 15° par heure : c'est pourquoi les fuseaux horaires sont larges d'environ 15°.",
      },
    },
  },
  {
    jour: 22,
    lieu: "Le budget des cadeaux",
    emoji: "🛍️",
    questions: {
      ecole: {
        enonce: "Inès a 10 €. Elle achète un livre à 7 €. Combien d'argent lui reste-t-il ?",
        choix: ["17 €", "3 €", "4 €"],
        bonne: 1,
        solution: "10 − 7 = 3. Il lui reste 3 €.",
      },
      cm: {
        enonce: "Un jeu coûte 40 €. Il est en promotion : 25 % de moins. Quel est son nouveau prix ?",
        choix: ["15 €", "30 €", "35 €"],
        bonne: 1,
        solution: "25 %, c'est un quart : 40 ÷ 4 = 10 € de réduction. 40 − 10 = 30 €.",
      },
      college: {
        enonce: "Trois cadeaux coûtent 84 € en tout. Le 2e coûte le double du 1er. Le 3e coûte 12 € de plus que le 1er. Quel est le prix du 1er ?",
        choix: ["21 €", "18 €", "24 €"],
        bonne: 1,
        solution: "On appelle x le prix du 1er : x + 2x + (x + 12) = 84, donc 4x = 72 et x = 18 €. Vérification : 18 + 36 + 30 = 84.",
      },
    },
  },
  {
    jour: 23,
    lieu: "Les biscuits de Noël",
    emoji: "🍪",
    questions: {
      ecole: {
        enonce: "Pour une fournée de biscuits, il faut 2 œufs. Combien d'œufs pour 3 fournées ?",
        choix: ["5", "8", "6"],
        bonne: 2,
        solution: "2 + 2 + 2 = 6. Il faut 6 œufs.",
      },
      cm: {
        enonce: "Une recette pour 4 personnes demande 300 g de farine. Combien de farine faut-il pour 6 personnes ?",
        choix: ["500 g", "600 g", "450 g"],
        bonne: 2,
        solution: "Pour 2 personnes : 300 ÷ 2 = 150 g. Pour 6 personnes : 300 + 150 = 450 g.",
      },
      college: {
        enonce: "Pour 6 sablés, il faut 150 g de beurre. Un paquet de beurre fait 250 g. Combien de sablés peut-on faire au maximum avec un paquet ?",
        choix: ["12", "9", "10"],
        bonne: 2,
        solution: "Un sablé : 150 ÷ 6 = 25 g de beurre. Avec 250 g : 250 ÷ 25 = 10 sablés.",
      },
    },
  },
  {
    jour: 24,
    lieu: "Le réveillon",
    emoji: "🎅",
    questions: {
      ecole: {
        enonce: "C'est le réveillon ! Chaque invité a 1 assiette et 1 verre. Il y a 6 invités. Combien d'objets sur la table ?",
        choix: ["7", "12", "10"],
        bonne: 1,
        solution: "6 assiettes + 6 verres = 12 objets.",
      },
      cm: {
        enonce: "Le Père Noël a 6 heures pour visiter 900 maisons de la ville. Combien de maisons doit-il visiter par heure ?",
        choix: ["1 500", "150", "15"],
        bonne: 1,
        solution: "900 ÷ 6 = 150, car 6 × 150 = 900. Il visite 150 maisons par heure.",
      },
      college: {
        enonce: "Il y a environ 2 milliards d'enfants sur Terre. Pour tous les visiter en 24 heures, combien d'enfants par seconde le Père Noël doit-il voir ?",
        choix: ["environ 23 000", "environ 2 300", "environ 230 000"],
        bonne: 0,
        solution: "24 h = 24 × 3 600 = 86 400 s. 2 000 000 000 ÷ 86 400 ≈ 23 000 enfants par seconde. Joyeux Noël !",
      },
    },
  },
];

export const DEFI_PAR_JOUR = new Map(DEFIS.map((d) => [d.jour, d]));

/** Le calendrier vit en décembre 2026 ; il reste visible jusqu'au 6 janvier 2027. */
export const ANNEE = 2026;

/**
 * Le dernier jour ouvert à la date donnée (0 avant le 1er décembre, 24 après le 24).
 * La date est celle de l'appareil : chacun ouvre sa case à son propre minuit.
 */
export function dernierJourOuvert(maintenant: Date): number {
  const a = maintenant.getFullYear();
  const m = maintenant.getMonth(); // 11 = décembre
  if (a < ANNEE || (a === ANNEE && m < 11)) return 0;
  if (a === ANNEE && m === 11) return Math.min(maintenant.getDate(), 24);
  return 24;
}

/** Le bandeau de l'accueil s'affiche jusqu'au 6 janvier 2027 inclus. */
export function noelEnCours(maintenant: Date): boolean {
  return maintenant < new Date(ANNEE + 1, 0, 7);
}
