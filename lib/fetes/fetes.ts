// lib/fetes/fetes.ts — « LES FÊTES DE L'ÎLE AVEC TI MARGO » (28/11/2026).
//
// Frédéric, 28/11 : « Ti Margo fête TOUTES les fêtes de l'île » — Noël, le
// 20 décembre, le Nouvel An chinois, l'Aïd, Dipavali…
// ⛔ LAÏCITÉ INCLUSIVE : on montre la fête CULTURELLE et festive (musique, repas,
//    lumières, cadeaux, défilés) et on en tire des défis de maths. JAMAIS de rite,
//    de prière ni de texte religieux.
// ⛔ Même gabarit pour toutes : 3 défis, chacun en 3 niveaux (Petits CP-CE2,
//    Moyens CM1-6e, Grands 5e-Tle), QCM à 3 choix, bonne réponse à des places
//    variées, division écrite « ÷ ».
// ⛔ Gratuit, rien à vendre : ça se projette en classe.
//
// 👉 AJOUTER UNE FÊTE : une entrée dans FETES. Sans défis (`defis: []`), la page
//    s'affiche quand même, avec « défis en préparation ». Noël vit dans le
//    calendrier de l'Avent (/noel) : ici, il ne fait que renvoyer. Fèt Kaf a sa page (01/12).

import type { Question, Niveau } from "@/lib/noel/calendrier";

export type { Question, Niveau };

export type DefiFete = {
  titre: string;
  emoji: string;
  questions: Record<Niveau, Question>;
};

export type Fete = {
  slug: string;
  nom: string;
  emoji: string;
  /** Date de la prochaine édition (AAAA-MM-JJ). */
  date: string;
  /** La date en clair, avec ses incertitudes (« vers le… »). */
  dateTexte: string;
  /** Deux ou trois phrases culturelles, jamais religieuses. */
  intro: string;
  /** Couleurs du bandeau de la page (dégradé Tailwind). */
  degrade: string;
  /** Une page à part existe déjà (Noël, 20 décembre) : on y renvoie. */
  lien?: string;
  /** Un simulateur de la fête (l'élève agit sur le dessin), montré en tête de page. */
  simulateur?: { href: string; nom: string; texte: string };
  defis: DefiFete[];
};

export const FETES: Fete[] = [
  {
    slug: "noel",
    nom: "Noël",
    emoji: "🎄",
    date: "2026-12-25",
    dateTexte: "Le calendrier de l'Avent, du 1er au 24 décembre",
    intro: "Un défi par jour, sous la neige ou au soleil : Noël fait le tour du monde.",
    degrade: "from-[#0b1630] to-[#173469]",
    lien: "/noel",
    defis: [],
  },
  {
    slug: "fet-kaf",
    nom: "Fèt Kaf, le 20 décembre",
    emoji: "🥁",
    date: "2026-12-20",
    dateTexte: "Le dimanche 20 décembre 2026, jour férié à La Réunion",
    intro:
      "Le 20 décembre 1848, la fin de l'esclavage a été proclamée à La Réunion. Chaque année, l'île fête la liberté : du maloya, des kabars (des fêtes en musique) et des repas partagés. Le défi du jour 20 du calendrier de l'Avent en parle aussi.",
    degrade: "from-[#3b1d0f] to-[#7c3a12]",
    simulateur: {
      href: "/simulateur-fet-kaf",
      nom: "Le rythme du maloya",
      texte: "Pose les coups du roulèr et du kayamb sur 12 temps, joue ton maloya, et calcule.",
    },
    // 01/12, Frédéric : « il y a /fetes/nouvel-an-chinois mais pas Fèt Kaf » → sa page à elle
    // (avant, elle renvoyait seulement à /noel).
    defis: [
      {
        titre: "Le maloya",
        emoji: "🥁",
        questions: {
          ecole: {
            enonce: "Au kabar, 6 musiciens jouent du maloya. 3 autres arrivent avec leurs kayambs. Combien de musiciens jouent maintenant ?",
            choix: ["3", "10", "9"],
            bonne: 2,
            solution: "6 + 3 = 9. Maintenant, 9 musiciens jouent.",
          },
          cm: {
            enonce: "Un morceau de maloya dure 4 min 30 s. Le groupe en joue 6 à la suite. Combien de temps joue-t-il ?",
            choix: ["27 min", "24 min 30 s", "25 min"],
            bonne: 0,
            solution: "6 × 4 min = 24 min et 6 × 30 s = 180 s = 3 min. En tout : 24 + 3 = 27 min.",
          },
          college: {
            enonce: "Le kayamb est un cadre rectangulaire de 40 cm sur 25 cm. Quelle est son aire en dm² ?",
            choix: ["10 dm²", "100 dm²", "1 000 dm²"],
            bonne: 0,
            solution: "40 cm = 4 dm et 25 cm = 2,5 dm. Aire : 4 × 2,5 = 10 dm² (c'est aussi 40 × 25 = 1 000 cm²).",
          },
        },
      },
      {
        titre: "Le repas partagé",
        emoji: "🍛",
        questions: {
          ecole: {
            enonce: "Pour le repas, on prépare 3 marmites de cari. Chaque marmite sert 5 personnes. Combien de personnes peuvent manger ?",
            choix: ["8", "15", "35"],
            bonne: 1,
            solution: "5 + 5 + 5 = 15 (ou 3 × 5 = 15). 15 personnes peuvent manger.",
          },
          cm: {
            enonce: "Pour le kabar, on a 150 samoussas. On les range sur des plateaux de 12. Combien de plateaux faut-il pour tous les ranger ?",
            choix: ["12", "15", "13"],
            bonne: 2,
            solution: "150 ÷ 12 = 12, il reste 6. Les 6 derniers samoussas ont besoin d'un plateau de plus : 12 + 1 = 13 plateaux.",
          },
          college: {
            enonce: "En cuisant, le riz pèse environ 2,5 fois plus lourd. Pour obtenir 5 kg de riz cuit, combien de riz cru faut-il ?",
            choix: ["12,5 kg", "2,5 kg", "2 kg"],
            bonne: 2,
            solution: "Riz cru × 2,5 = 5 kg, donc riz cru = 5 ÷ 2,5 = 2 kg.",
          },
        },
      },
      {
        titre: "Le 20 décembre",
        emoji: "📅",
        questions: {
          ecole: {
            enonce: "La fête a lieu le 20 décembre. Aujourd'hui, nous sommes le 15 décembre. Dans combien de jours est la fête ?",
            choix: ["5", "35", "4"],
            bonne: 0,
            solution: "De 15 à 20, on avance de 5. La fête est dans 5 jours.",
          },
          cm: {
            enonce: "En 1848, environ 62 000 personnes sont devenues libres à La Réunion. Comment s'écrit ce nombre en lettres ?",
            choix: ["six mille deux cents", "soixante-deux mille", "six cent vingt mille"],
            bonne: 1,
            solution: "62 000 = 62 milliers : soixante-deux mille.",
          },
          college: {
            enonce: "Le 20 décembre 2026 est un dimanche. Quel jour de la semaine sera le 20 décembre 2027 ?",
            choix: ["dimanche", "lundi", "mardi"],
            bonne: 1,
            solution: "2027 n'est pas bissextile : 365 jours = 52 semaines et 1 jour (52 × 7 = 364). On avance d'un jour : lundi.",
          },
        },
      },
    ],
  },
  {
    slug: "nouvel-an-chinois",
    nom: "Le Nouvel An chinois",
    emoji: "🏮",
    date: "2027-02-06",
    dateTexte: "Le samedi 6 février 2027 : l'année de la Chèvre",
    intro:
      "Le 6 février 2027, on entre dans l'année de la Chèvre. À Saint-Denis comme dans le monde entier, on fête le Nouvel An chinois avec la danse du lion, des pétards, des lanternes, et des enveloppes rouges offertes aux enfants.",
    degrade: "from-[#5b0f14] to-[#a1121c]",
    simulateur: {
      href: "/simulateur-nouvel-an-chinois",
      nom: "La roue des 12 animaux",
      texte: "Clique un animal : la lanterne fait défiler les années depuis la Chèvre, et tu calcules.",
    },
    defis: [
      {
        titre: "Les 12 animaux",
        emoji: "🐐",
        questions: {
          ecole: {
            enonce: "Le calendrier chinois a 12 animaux. Léa en a déjà colorié 5. Combien lui en reste-t-il à colorier ?",
            choix: ["7", "17", "6"],
            bonne: 0,
            solution: "12 − 5 = 7. Il reste 7 animaux à colorier.",
          },
          cm: {
            enonce: "Chaque animal revient tous les 12 ans. 2027 est l'année de la Chèvre. Quelle sera la prochaine année de la Chèvre ?",
            choix: ["2037", "2039", "2049"],
            bonne: 1,
            solution: "2027 + 12 = 2039. La Chèvre revient en 2039.",
          },
          college: {
            enonce: "2027 est l'année de la Chèvre, et le cycle dure 12 ans. Laquelle de ces années était aussi une année de la Chèvre ?",
            choix: ["2005", "2003", "2010"],
            bonne: 1,
            solution: "2027 − 2003 = 24 = 2 × 12 : c'est un multiple de 12, donc 2003 était une année de la Chèvre. (2027 − 2005 = 22 et 2027 − 2010 = 17 ne sont pas des multiples de 12.)",
          },
        },
      },
      {
        titre: "Les enveloppes rouges",
        emoji: "🧧",
        questions: {
          ecole: {
            enonce: "Mamie a 10 enveloppes rouges. Elle en donne une à chacun de ses 6 petits-enfants. Combien lui en reste-t-il ?",
            choix: ["16", "4", "5"],
            bonne: 1,
            solution: "10 − 6 = 4. Il lui reste 4 enveloppes.",
          },
          cm: {
            enonce: "Le chiffre 8 porte bonheur ! On met 8 € dans chaque enveloppe rouge, et on prépare 7 enveloppes. Combien d'euros en tout ?",
            choix: ["56 €", "54 €", "15 €"],
            bonne: 0,
            solution: "7 × 8 = 56. Il faut 56 €.",
          },
          college: {
            enonce: "On partage 88 € dans des enveloppes : une enveloppe de 22 € pour l'aîné, et 3 enveloppes identiques pour les petits. Combien dans chaque petite enveloppe ?",
            choix: ["29,33 €", "18 €", "22 €"],
            bonne: 2,
            solution: "Il reste 88 − 22 = 66 € pour les petits. 66 ÷ 3 = 22 € chacun : toutes les enveloppes sont pareilles !",
          },
        },
      },
      {
        titre: "La danse du lion et les lanternes",
        emoji: "🦁",
        questions: {
          ecole: {
            enonce: "Pour la danse du lion, il faut 2 danseurs : un à la tête, un à la queue. Il y a 4 lions. Combien de danseurs ?",
            choix: ["6", "8", "4"],
            bonne: 1,
            solution: "2 + 2 + 2 + 2 = 8. Il faut 8 danseurs.",
          },
          cm: {
            enonce: "La danse du lion commence à 10 h 45 et dure 1 h 25. À quelle heure finit-elle ?",
            choix: ["11 h 10", "12 h 20", "12 h 10"],
            bonne: 2,
            solution: "10 h 45 + 1 h = 11 h 45. Puis 11 h 45 + 25 min = 12 h 10.",
          },
          college: {
            enonce: "On accroche une lanterne tous les 1,5 m le long d'une rue de 30 m, avec une lanterne à chaque bout. Combien de lanternes faut-il ?",
            choix: ["20", "21", "19"],
            bonne: 1,
            solution: "30 ÷ 1,5 = 20 intervalles. Avec une lanterne à chaque bout, il y a une lanterne de plus que d'intervalles : 21 lanternes.",
          },
        },
      },
    ],
  },
  {
    slug: "aid-el-fitr",
    nom: "L'Aïd el-Fitr",
    emoji: "🌙",
    date: "2027-03-09",
    dateTexte: "Vers le mardi 9 mars 2027 (la date exacte dépend de la lune)",
    intro:
      "L'Aïd el-Fitr marque la fin du mois de ramadan. À La Réunion comme ailleurs, c'est une fête de partage : on rend visite à la famille, on partage des gâteaux, et les enfants reçoivent des cadeaux.",
    degrade: "from-[#06373a] to-[#0f766e]",
    simulateur: {
      href: "/simulateur-aid-el-fitr",
      nom: "Le plateau du partage",
      texte: "Pose les gâteaux sur le plateau, partage-les entre les familles, et calcule.",
    },
    // 01/12, Frédéric : « fais aussi la page Aïd el-Fitr ». Le partage, les visites, la lune :
    // jamais de rite ni de prière.
    defis: [
      {
        titre: "Les gâteaux du partage",
        emoji: "🍪",
        questions: {
          ecole: {
            enonce: "Pour l'Aïd, Yasmine prépare des gâteaux. Elle met 4 gâteaux dans chaque boîte et remplit 5 boîtes. Combien de gâteaux en tout ?",
            choix: ["9", "20", "45"],
            bonne: 1,
            solution: "4 + 4 + 4 + 4 + 4 = 20 (ou 5 × 4 = 20). Yasmine a préparé 20 gâteaux.",
          },
          cm: {
            enonce: "Une recette demande 250 g de semoule pour 20 gâteaux. Combien de semoule faut-il pour 60 gâteaux ?",
            choix: ["750 g", "500 g", "1 kg"],
            bonne: 0,
            solution: "60 gâteaux, c'est 3 fois 20 gâteaux. Il faut 3 × 250 = 750 g de semoule.",
          },
          college: {
            enonce: "Une famille prépare 84 gâteaux et en offre les 3/7 aux voisins. Combien de gâteaux offre-t-elle ?",
            choix: ["36", "21", "28"],
            bonne: 0,
            solution: "Un septième de 84 : 84 ÷ 7 = 12. Trois septièmes : 3 × 12 = 36 gâteaux.",
          },
        },
      },
      {
        titre: "Les visites en famille",
        emoji: "🚗",
        questions: {
          ecole: {
            enonce: "Le jour de l'Aïd, Ilyès rend visite à 3 cousins le matin et à 4 cousins l'après-midi. Combien de cousins voit-il ?",
            choix: ["7", "1", "12"],
            bonne: 0,
            solution: "3 + 4 = 7. Ilyès voit 7 cousins dans la journée.",
          },
          cm: {
            enonce: "La famille part à 9 h 45 et roule 1 h 20 pour aller chez les grands-parents. À quelle heure arrive-t-elle ?",
            choix: ["10 h 65", "11 h 05", "10 h 05"],
            bonne: 1,
            solution: "9 h 45 + 1 h = 10 h 45, puis + 20 min = 11 h 05 (10 h 65 n'existe pas : 60 min font 1 h).",
          },
          college: {
            enonce: "Pour aller chez les grands-parents, la famille roule 54 km en 45 min. Quelle est sa vitesse moyenne ?",
            choix: ["54 km/h", "81 km/h", "72 km/h"],
            bonne: 2,
            solution: "45 min = 0,75 h. Vitesse : 54 ÷ 0,75 = 72 km/h (ou : 54 km en 3 quarts d'heure, 18 km par quart d'heure, 4 × 18 = 72 km en une heure).",
          },
        },
      },
      {
        titre: "Le calendrier de la lune",
        emoji: "🌙",
        questions: {
          ecole: {
            enonce: "Il y a 7 jours dans une semaine. L'Aïd est dans 2 semaines. Dans combien de jours est la fête ?",
            choix: ["9", "27", "14"],
            bonne: 2,
            solution: "7 + 7 = 14. La fête est dans 14 jours.",
          },
          cm: {
            enonce: "Un mois de la lune dure environ 29 jours et demi. Combien de jours font environ 2 mois de la lune ?",
            choix: ["58", "61", "59"],
            bonne: 2,
            solution: "29 + 29 = 58, et une demi-journée + une demi-journée = 1 jour. 58 + 1 = 59 jours.",
          },
          college: {
            enonce: "Une année de la lune compte environ 354 jours, contre 365 pour notre calendrier : l'Aïd arrive donc environ 11 jours plus tôt chaque année. En 2027, il tombe vers le 9 mars. Vers quelle date tombera-t-il en 2028 ?",
            choix: ["vers le 20 mars", "vers le 27 février", "vers le 9 mars"],
            bonne: 1,
            solution: "365 − 354 = 11 jours plus tôt. Le 9 mars moins 9 jours donne le 29 février (2028 est bissextile), moins encore 2 jours : vers le 27 février.",
          },
        },
      },
    ],
  },
  {
    slug: "dipavali",
    nom: "Dipavali, la fête des lumières",
    emoji: "🪔",
    // Date vérifiée le 01/12/2026 : Diwali 2027 tombe le vendredi 29 octobre (Drik Panchang,
    // publicholidays.in) ; le grand défilé de Saint-André se tient un jour proche.
    date: "2027-10-29",
    dateTexte: "Vers le vendredi 29 octobre 2027, avec le défilé de Saint-André",
    intro:
      "Dipavali, la fête des lumières, est célébrée par la communauté tamoule de La Réunion, notamment à Saint-André : un grand défilé, des petites lampes, et des kolams, ces dessins de poudre colorée tracés devant les maisons à partir d'une grille de points.",
    degrade: "from-[#4a1d05] to-[#b45309]",
    simulateur: {
      href: "/simulateur-dipavali",
      nom: "Les kolams de Dipavali",
      texte: "Trace ton kolam symétrique sur la grille de points, pose tes lampes, allume, et calcule.",
    },
    // ⛔ Laïcité : lumières, kolams, défilé, douceurs — jamais de rite ni de divinité.
    defis: [
      {
        titre: "Les petites lampes",
        emoji: "🪔",
        questions: {
          ecole: {
            enonce: "Devant la maison, on pose 4 rangées de 5 petites lampes. Combien de lampes en tout ?",
            choix: ["9", "20", "15"],
            bonne: 1,
            solution: "5 + 5 + 5 + 5 = 20 (ou 4 × 5 = 20). Il y a 20 lampes.",
          },
          cm: {
            enonce: "Une petite lampe brûle toute la soirée avec 15 mL d'huile. Combien d'huile faut-il pour 12 lampes ?",
            choix: ["180 mL", "27 mL", "150 mL"],
            bonne: 0,
            solution: "12 × 15 = 120 + 60 = 180. Il faut 180 mL d'huile.",
          },
          college: {
            enonce: "Une lampe à huile consomme 5 mL d'huile par heure. Une famille allume 24 lampes pendant 4 heures. Combien d'huile faut-il, en litres ?",
            choix: ["4,8 L", "0,48 L", "48 L"],
            bonne: 1,
            solution: "5 × 24 = 120 mL par heure ; 120 × 4 = 480 mL. Et 480 mL = 0,48 L.",
          },
        },
      },
      {
        titre: "Le kolam",
        emoji: "🌸",
        questions: {
          ecole: {
            enonce: "Un kolam se trace à partir d'une grille de 3 rangées de 3 points. Combien de points faut-il poser ?",
            choix: ["6", "12", "9"],
            bonne: 2,
            solution: "3 + 3 + 3 = 9 (ou 3 × 3 = 9). Il faut 9 points.",
          },
          cm: {
            enonce: "Un kolam carré mesure 1,20 m de côté. On fait tout le tour avec un trait de poudre blanche. Quelle est la longueur du trait ?",
            choix: ["2,40 m", "4,80 m", "1,44 m"],
            bonne: 1,
            solution: "Un carré a 4 côtés égaux : 4 × 1,20 m = 4,80 m.",
          },
          college: {
            enonce: "Un kolam carré de 80 cm de côté est agrandi avec un coefficient 1,5. Quelle est l'aire du nouveau kolam ?",
            choix: ["1,44 m²", "0,96 m²", "0,64 m²"],
            bonne: 0,
            solution: "Le côté devient 80 × 1,5 = 120 cm = 1,2 m. Aire : 1,2 × 1,2 = 1,44 m². (Vérification : 0,64 m² × 1,5² = 0,64 × 2,25 = 1,44 m².)",
          },
        },
      },
      {
        titre: "Le défilé de Saint-André",
        emoji: "🎉",
        questions: {
          ecole: {
            enonce: "Au défilé, 8 chars décorés passent. 5 sont déjà passés. Combien de chars reste-t-il à voir ?",
            choix: ["3", "13", "4"],
            bonne: 0,
            solution: "8 − 5 = 3. Il reste 3 chars à voir.",
          },
          cm: {
            enonce: "Le défilé part à 16 h 45 et dure 2 h 30. À quelle heure se termine-t-il ?",
            choix: ["19 h 25", "18 h 15", "19 h 15"],
            bonne: 2,
            solution: "16 h 45 + 2 h = 18 h 45 ; 18 h 45 + 30 min = 19 h 15.",
          },
          college: {
            enonce: "Le défilé parcourt 2,4 km en 1 h 30 min. Quelle est sa vitesse moyenne ?",
            choix: ["3,6 km/h", "1,6 km/h", "2,4 km/h"],
            bonne: 1,
            solution: "1 h 30 min = 1,5 h. Vitesse = distance ÷ temps = 2,4 ÷ 1,5 = 1,6 km/h.",
          },
        },
      },
    ],
  },
];

export const FETE_PAR_SLUG = new Map(FETES.map((f) => [f.slug, f]));

/** Les fêtes dans l'ordre du calendrier, à partir d'aujourd'hui (les passées à la fin). */
export function fetesDansLOrdre(maintenant: Date): Fete[] {
  const auj = maintenant.toISOString().slice(0, 10);
  const a = FETES.filter((f) => f.date >= auj).sort((x, y) => x.date.localeCompare(y.date));
  const b = FETES.filter((f) => f.date < auj).sort((x, y) => x.date.localeCompare(y.date));
  return [...a, ...b];
}
