// LA FAMILLE DES « MACHINES DANS TA MAIN » — les simulateurs interactifs de
// l'île + les animations « un peu de maths ». Source UNIQUE, partagée par la
// page hub /simulateurs et l'accueil (réclame de la plus récente + avant-goût).
//
// Règle produit (24/07) : chaque machine est une PORTE — elle fait comprendre,
// puis renvoie au coach pour s'entraîner (le pont vit dans DefisSimulateur).
// Voir la mémoire « coach-destination-journal-porte ».

export type Machine = {
  href: string;
  emoji: string;
  nom: string;
  /** Ce qu'on comprend en la réglant. */
  notion: string;
  /** Le verbe pour agir (le bouton de la machine). */
  cta: string;
  /** L'illustration dessinée (webp photo-BD pour l'île, svg pour les maths). */
  image: string;
  /** « reel » = en vrai à La Réunion · « maths » = un peu de maths. */
  groupe: "reel" | "maths";
  /** Date de parution (ISO) — pour trier « la plus récente ». */
  date: string;
  /** 05/12 — la rubrique du hub : « nature » (la nature et les métiers),
   *  « fetes » (les fêtes), « maths » (un peu de maths). */
  rubrique: Rubrique;
  /** 05/12 — pour qui : la pastille de la carte et le filtre du hub. */
  niveaux: Niveau[];
  /** 05/12 — « Le préféré des élèves » (le cyclone, dit par Frédéric). */
  prefere?: boolean;
  /** 08/12 — les notions du coach où un bouton « Simulateur » s'affiche, à côté
   *  du bouton Vidéo (clé = classe + notionId du coach). */
  coach?: { classe: string; notionId: string }[];
};

export type Rubrique = "nature" | "fetes" | "maths";
export type Niveau = "ecole" | "college" | "lycee";

export const NOM_NIVEAU: Record<Niveau, string> = {
  ecole: "École",
  college: "Collège",
  lycee: "Lycée",
};

export const MACHINES: Machine[] = [
  // ── En vrai, à La Réunion ──────────────────────────────────────────────────
  { href: "/simulateur-lumiere-blanche", emoji: "🌈", nom: "Le mélange des couleurs et des pensées", notion: "Colorie le disque de Newton aux couleurs des fêtes de l'île, chacune à égalité, et fais-le tourner : la lumière blanche est faite de toutes les couleurs. Compter, fractions du disque, angles et 360°, pourcentages.", cta: "Faire tourner le disque", image: "/images/lumiere-blanche.svg", groupe: "reel", date: "2026-12-02", rubrique: "fetes", niveaux: ["ecole", "college"] },
  { href: "/simulateur-sapin", emoji: "🎄", nom: "Le sapin à décorer (Noël)", notion: "Pose les boules sur les rangées du sapin et allume-le : compter les couleurs, 1 + 2 + 3 + …, prix, fractions, symétrie, probabilités, n(n+1)/2.", cta: "Décorer le sapin", image: "/images/sapin-a-decorer.svg", groupe: "reel", date: "2026-12-01", rubrique: "fetes", niveaux: ["ecole", "college"] },
  { href: "/simulateur-dipavali", emoji: "🪔", nom: "Les kolams de Dipavali", notion: "Trace un kolam symétrique et pose tes lampes : compter, multiplier, périmètre, fractions, aire, agrandissement.", cta: "Tracer ton kolam", image: "/images/kolam-dipavali.svg", groupe: "reel", date: "2026-12-01", rubrique: "fetes", niveaux: ["ecole", "college"] },
  { href: "/simulateur-fet-kaf", emoji: "🥁", nom: "Le rythme du maloya (Fèt Kaf)", notion: "Pose les coups du roulèr et du kayamb sur 12 temps : compter, multiplier, fractions, tempo et PPCM.", cta: "Jouer ton maloya", image: "/images/rythme-maloya.svg", groupe: "reel", date: "2026-12-01", rubrique: "fetes", niveaux: ["ecole", "college"] },
  { href: "/simulateur-nouvel-an-chinois", emoji: "🏮", nom: "La roue des 12 animaux (Nouvel An chinois)", notion: "Clique un animal, la lanterne fait défiler les années : compter, ajouter 12 ans, multiples de 12, reste de la division.", cta: "Faire tourner la roue", image: "/images/roue-12-animaux.svg", groupe: "reel", date: "2026-12-01", rubrique: "fetes", niveaux: ["ecole", "college"] },
  { href: "/simulateur-aid-el-fitr", emoji: "🌙", nom: "Le plateau du partage (Aïd el-Fitr)", notion: "Pose les gâteaux sur le plateau et partage-les : compter, division avec reste, fractions, pourcentages, proportionnalité.", cta: "Partager les gâteaux", image: "/images/plateau-partage.svg", groupe: "reel", date: "2026-12-01", rubrique: "fetes", niveaux: ["ecole", "college"] },
  { href: "/simulateur-pere-noel", emoji: "🛷", nom: "Le traîneau du Père Noël", notion: "Pose ses 5 arrêts autour de la Terre : additions, enfants × cadeaux, fuseaux horaires, vitesse = distance ÷ temps.", cta: "Lancer le traîneau", image: "/images/traineau-pere-noel.svg", groupe: "reel", date: "2026-11-27", rubrique: "fetes", niveaux: ["ecole", "college"] },
  { href: "/simulateur-cyclone", emoji: "🌀", nom: "Dans l'œil du cyclone", notion: "Trace sa route : temps = distance ÷ vitesse, et les alertes de l'île.", cta: "Lancer ton cyclone", image: "/images/cyclone-simulateur.webp", groupe: "reel", date: "2026-07-18", rubrique: "nature", niveaux: ["ecole", "college"], prefere: true },
  { href: "/simulateur-sucre", emoji: "🏭", nom: "L'usine à sucre", notion: "Du champ de canne au sucre et à la lumière : rendements et proportions.", cta: "Faire tourner l'usine", image: "/images/usine-sucre.webp", groupe: "reel", date: "2026-07-18", rubrique: "nature", niveaux: ["college"] },
  { href: "/simulateur-fromage", emoji: "🧀", nom: "La fromagerie", notion: "Du lait des Hauts au pot : proportions et transformations.", cta: "Remplir les pots", image: "/images/fromagerie.webp", groupe: "reel", date: "2026-07-18", rubrique: "nature", niveaux: ["college"] },
  { href: "/simulateur-barrage", emoji: "💧", nom: "Le barrage de Takamaka", notion: "L'eau tombe de 500 m, l'île s'allume : l'énergie m·g·h.", cta: "Ouvrir les vannes", image: "/images/barrage-takamaka.webp", groupe: "reel", date: "2026-07-19", rubrique: "nature", niveaux: ["college", "lycee"] },
  { href: "/simulateur-volcan", emoji: "🌋", nom: "Le volcan de la Fournaise", notion: "La Fournaise fabrique l'île : débit, volume, vitesse.", cta: "Régler la lave", image: "/images/volcan-piton-de-la-fournaise.webp", groupe: "reel", date: "2026-07-19", rubrique: "nature", niveaux: ["college"] },
  { href: "/simulateur-lagon", emoji: "🐠", nom: "Le lagon de l'Ermitage", notion: "La barrière casse 90 % de la houle : pourcentages et énergie.", cta: "Régler la houle", image: "/images/lagon.webp", groupe: "reel", date: "2026-07-20", rubrique: "nature", niveaux: ["college"] },
  { href: "/simulateur-energie", emoji: "💪", nom: "La centrale, c'est toi", notion: "Tes watts deviennent des joules, des kcal, des ampoules — puis l'assiette répare le muscle.", cta: "Régler ton effort", image: "/images/salle-energie.svg", groupe: "reel", date: "2026-07-24", rubrique: "nature", niveaux: ["college", "lycee"] },
  { href: "/simulateur-hotel", emoji: "🏨", nom: "L'hôtel Le Terre Sainte", notion: "La vraie grille d'un hôtel de Saint-Pierre : trois catégories, quatre saisons — le tableau à double entrée, la moyenne pondérée, le RevPAR et le point mort.", cta: "Remplir l'hôtel", image: "/images/hotel-terre-sainte.svg", groupe: "reel", date: "2026-08-05", rubrique: "nature", niveaux: ["college", "lycee"] },
  // ── Un peu de maths ─────────────────────────────────────────────────────────
  { href: "/simulateur-python", emoji: "🐍", nom: "Le programme pas à pas", notion: "Complète les pointillés d'un programme de seuil comme au bac, exécute-le ligne par ligne en prédisant chaque while, puis interprète : 7 dizaines de minutes, soit 70 minutes. Algorithmique et Python.", cta: "Lancer le programme", image: "/images/python-pas-a-pas.svg", groupe: "maths", date: "2026-12-07", rubrique: "maths", niveaux: ["lycee"], coach: [{ classe: "terminale-spe", notionId: "algorithmique_python" }] },
  { href: "/simulateur-limites", emoji: "🎂", nom: "La bande et le mur", notion: "Resserre la bande autour de 22 °C : le gâteau de Noémie y entre et n'en sort plus (limite finie, asymptote horizontale). Monte le plafond au-dessus de la cuve de Léa : près du mur, la courbe le dépasse toujours (limite infinie, asymptote verticale). Limites de fonctions.", cta: "Resserrer la bande", image: "/images/limites-bande-mur.svg", groupe: "maths", date: "2026-12-08", rubrique: "maths", niveaux: ["lycee"], coach: [{ classe: "terminale-spe", notionId: "limite_fonction" }] },
  { href: "/simulateur-integrale", emoji: "🚰", nom: "L'intégrale dans ta main", notion: "Déplace les bornes sur le graphique, affine les tranches, puis demande F(b) − F(a) : l'aire sous la courbe devient le volume d'eau d'une pompe. Primitives et intégrales.", cta: "Remplir le réservoir", image: "/images/integrale-reservoir.svg", groupe: "maths", date: "2026-12-05", rubrique: "maths", niveaux: ["lycee"] },
  { href: "/simulateur-epsilon", emoji: "⚡", nom: "La machine des epsilons", notion: "Un petit coefficient k, une suite géométrique : des epsilons engendrent des infinis.", cta: "Activer un epsilon", image: "/images/coeur-epsilon-infini.svg", groupe: "maths", date: "2026-07-20", rubrique: "maths", niveaux: ["college", "lycee"] },
  { href: "/loi-normale", emoji: "🔔", nom: "La courbe en cloche", notion: "La planche de Galton et la loi normale : le théorème de De Moivre-Laplace.", cta: "Régler la cloche", image: "/images/binomiale-vers-normale.svg", groupe: "maths", date: "2026-07-21", rubrique: "maths", niveaux: ["lycee"] },
  { href: "/exponentielle", emoji: "📈", nom: "L'exponentielle en miroir", notion: "eˣ qui monte, la courbe de l'oubli qui descend.", cta: "Faire grimper la courbe", image: "/images/exponentielle-miroir.svg", groupe: "maths", date: "2026-07-22", rubrique: "maths", niveaux: ["lycee"] },
  { href: "/loi-performance", emoji: "🧠", nom: "La loi de la performance", notion: "Le neurone du dessin : Σ aᵢxᵢ — améliorer ses défauts ou ses qualités ?", cta: "Régler tes coefficients", image: "/images/adn-reseau-coeur.svg", groupe: "maths", date: "2026-07-22", rubrique: "maths", niveaux: ["lycee"] },
  { href: "/loi-pareto", emoji: "⚽", nom: "Le but qui sort de la moyenne", notion: "La loi de Pareto : la queue lourde où naissent les records, face à la cloche.", cta: "Faire surgir les records", image: "/images/pareto-mbappe.svg", groupe: "maths", date: "2026-07-22", rubrique: "maths", niveaux: ["lycee"] },
  { href: "/diagonale-des-fous", emoji: "🏃", nom: "La Diagonale des Fous", notion: "L'équation différentielle du coureur : la réserve se vide au carré de l'effort (Euler).", cta: "Doser ta course", image: "/images/diagonale-des-fous.svg", groupe: "maths", date: "2026-07-23", rubrique: "maths", niveaux: ["lycee"] },
  { href: "/aiguille-de-kakeya", emoji: "🪡", nom: "L'aiguille de Kakeya", notion: "Hong Wang, médaille Fields 2026 : le demi-tour le plus économe — l'aire divisée par 2 à chaque ruse, vers 0.", cta: "Faire tourner l'aiguille", image: "/images/aiguille-de-kakeya.svg", groupe: "maths", date: "2026-07-25", rubrique: "maths", niveaux: ["lycee"] },
  { href: "/dimension-du-volcan", emoji: "📏", nom: "La dimension du volcan", notion: "Compte les carrés sur le rempart de la Fournaise : la rugosité est un nombre — la dimension fractale, d ≈ 1,25.", cta: "Mesurer le rempart", image: "/images/dimension-volcan.svg", groupe: "maths", date: "2026-07-26", rubrique: "maths", niveaux: ["lycee"] },
  { href: "/pourquoi-les-bulles-sont-rondes", emoji: "🫧", nom: "Pourquoi les bulles sont rondes", notion: "À ficelle égale, quelle forme enferme le plus ? Le cercle, toujours — la question d'enfance de Yilin Wang. Avec des défis du CP à la Terminale.", cta: "Souffler la bulle", image: "/images/bulles-rondes.svg", groupe: "maths", date: "2026-07-30", rubrique: "maths", niveaux: ["ecole", "college", "lycee"] },
];

/** Le compte, écrit une seule fois : les pages disent « les N machines ». */
export const NB_MACHINES = MACHINES.length;

/** Les machines, de la plus récente à la plus ancienne (réclame + avant-goût). */
export const MACHINES_RECENTES: Machine[] = [...MACHINES].sort((a, b) =>
  a.date < b.date ? 1 : a.date > b.date ? -1 : 0
);
