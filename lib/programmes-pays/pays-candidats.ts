// lib/programmes-pays/pays-candidats.ts — LA MATRICE DES PAYS (25/12/2026).
//
// Frédéric : « un listing de tous les pays qui enseignent en français, et voir si on peut
// faire une matrice pays avant de passer de 8 à 40 pays ». Un pays par ligne : où les maths
// s'enseignent en français, de quelle famille est le programme, et si c'est vérifié.
// Elle sert à choisir l'ORDRE des matrices à écrire (lib/programmes-pays/<pays>-*.ts) et les
// pays où ne pas aller. ⚠️ Données seules : rien n'est branché au site, PAYS (pays.ts) ne
// change pas.
//
// ⛔ `verifie: true` = la langue des maths a été lue dans une source citée (`source`), le
// 25/12/2026. `false` = dit de mémoire : à vérifier sur un texte officiel AVANT d'écrire la
// matrice (leçon de l'Algérie, 27/10 : maths en arabe à l'école).
// ⛔⛔ 25/12/2026, Frédéric : « les sources doivent être gouvernementales ». Une matrice ne s'écrit
// que sur un texte du ministère de l'Éducation du pays (ou de son journal officiel) : son adresse va
// dans `sourceOfficielle`. Presse, sites de cours, articles de recherche : bons pour s'orienter, pas
// pour écrire. Les `source` ci-dessous (vérification de la langue, 25/12) ne sont PAS toutes
// gouvernementales : elles ne suffisent pas pour une matrice.
// ⛔ Une ligne ne dit rien du programme lui-même : il reste à trouver (colonne `programme`).

export type GroupePays =
  /** Suit le programme français : le coach France suffit, aucune matrice. */
  | "programme-francais"
  /** Matrice écrite et en ligne sur /pays. */
  | "en-ligne"
  /** Matrice écrite, retirée du site (24/10/2026). */
  | "retire"
  /** Maths en français sur toute la scolarité ou presque : une matrice complète. */
  | "a-ecrire"
  /** Maths en français sur une partie de la scolarité ou des écoles : matrice partielle. */
  | "partiel"
  /** Langue des maths à l'école incertaine ou en train de changer : ne rien écrire avant vérification. */
  | "incertain"
  /** Les maths s'enseignent dans une autre langue : pas de matrice. */
  | "ecarte";

export type FamilleProgramme =
  | "france"
  /** Collège issu de l'harmonisation des programmes de mathématiques (HPM, Abidjan 1983-1992,
   *  18 à 20 pays d'Afrique et de l'océan Indien), révisé ensuite par chaque pays. Le lycée n'en
   *  relève pas toujours. Modèles déjà écrits : Côte d'Ivoire, Sénégal. */
  | "afrique-hpm"
  /** Héritage belge (RD Congo, Burundi) : modèle le plus proche = Belgique, à confirmer. */
  | "heritage-belge"
  | "maghreb"
  | "canada"
  | "propre";

export type PaysCandidat = {
  /** Rang proposé pour écrire la matrice (1 = le premier) ; seulement pour les pays éligibles sans matrice. */
  ordre?: number;
  slug: string;
  nom: string;
  groupe: GroupePays;
  famille: FamilleProgramme;
  /** Où les maths s'enseignent en français, en une phrase. */
  mathsEnFrancais: string;
  /** Code ISO de la monnaie (pour les énoncés : « monnaie par pays dans les générateurs », approuvé le 05/11). */
  monnaie: string;
  verifie: boolean;
  /** D'où vient la vérification de la langue (pas forcément gouvernementale). */
  source?: string;
  /** Adresse du programme officiel sur un site du gouvernement du pays : obligatoire avant d'écrire la matrice. */
  sourceOfficielle?: string;
  note?: string;
};

export const PAYS_CANDIDATS: PaysCandidat[] = [
  // ── A. Programme français : aucune matrice ──────────────────────────────────────────────
  { slug: "france", nom: "France (métropole et DROM)", groupe: "programme-francais", famille: "france", mathsEnFrancais: "Toute la scolarité.", monnaie: "EUR", verifie: true },
  { slug: "polynesie-francaise", nom: "Polynésie française", groupe: "programme-francais", famille: "france", mathsEnFrancais: "Toute la scolarité, programmes français adaptés.", monnaie: "XPF", verifie: false },
  { slug: "nouvelle-caledonie", nom: "Nouvelle-Calédonie", groupe: "programme-francais", famille: "france", mathsEnFrancais: "Toute la scolarité, programmes français adaptés.", monnaie: "XPF", verifie: false },
  { slug: "wallis-et-futuna", nom: "Wallis-et-Futuna", groupe: "programme-francais", famille: "france", mathsEnFrancais: "Toute la scolarité.", monnaie: "XPF", verifie: false },
  { slug: "saint-pierre-et-miquelon", nom: "Saint-Pierre-et-Miquelon", groupe: "programme-francais", famille: "france", mathsEnFrancais: "Toute la scolarité.", monnaie: "EUR", verifie: false },
  { slug: "monaco", nom: "Monaco", groupe: "programme-francais", famille: "france", mathsEnFrancais: "Toute la scolarité, programmes français.", monnaie: "EUR", verifie: false },
  { slug: "andorre", nom: "Andorre (filière française)", groupe: "programme-francais", famille: "france", mathsEnFrancais: "Une des trois filières du pays.", monnaie: "EUR", verifie: false, note: "Drapeau déjà dans public/drapeaux (plan des 8 pays, 03/11)." },
  { slug: "lycees-francais-etranger", nom: "Lycées français de l'étranger (AEFE, Mission laïque)", groupe: "programme-francais", famille: "france", mathsEnFrancais: "Programme français, dans de très nombreux pays.", monnaie: "EUR", verifie: false, note: "Un réseau, pas un pays." },

  // ── B. Déjà écrits ──────────────────────────────────────────────────────────────────────
  { slug: "suisse", nom: "Suisse romande", groupe: "en-ligne", famille: "propre", mathsEnFrancais: "Toute la scolarité (plan d'études romand).", monnaie: "CHF", verifie: true },
  { slug: "belgique", nom: "Belgique (Fédération Wallonie-Bruxelles)", groupe: "en-ligne", famille: "propre", mathsEnFrancais: "Toute la scolarité.", monnaie: "EUR", verifie: true },
  { slug: "quebec", nom: "Québec", groupe: "en-ligne", famille: "canada", mathsEnFrancais: "Toute la scolarité (PFEQ).", monnaie: "CAD", verifie: true },
  { slug: "maroc", nom: "Maroc", groupe: "en-ligne", famille: "maghreb", mathsEnFrancais: "Collège et lycée ; primaire en arabe.", monnaie: "MAD", verifie: false },
  { slug: "senegal", nom: "Sénégal", groupe: "en-ligne", famille: "afrique-hpm", mathsEnFrancais: "Toute la scolarité.", monnaie: "XOF", verifie: true },
  { slug: "cote-divoire", nom: "Côte d'Ivoire", groupe: "en-ligne", famille: "afrique-hpm", mathsEnFrancais: "Toute la scolarité.", monnaie: "XOF", verifie: true },
  { slug: "ontario", nom: "Ontario (écoles de langue française)", groupe: "retire", famille: "canada", mathsEnFrancais: "Écoles de langue française.", monnaie: "CAD", verifie: true, note: "9e année écrite ; retiré le 24/10." },

  // ── C. À écrire : maths en français sur toute la scolarité ou presque ───────────────────
  { ordre: 1, slug: "benin", nom: "Bénin", groupe: "en-ligne", famille: "afrique-hpm", mathsEnFrancais: "Toute la scolarité : guides officiels du collège rédigés en français.", monnaie: "XOF", verifie: true, source: "https://fr.scribd.com/document/894722139/Guide-6eMaths-vf-sept21-gsmaths", note: "Pays d'essai (25/12/2026) : collège 6e-3e écrit dans benin-college.ts, PAS en ligne. Texte = guides du programme d'études du ministère (MESTFP/INIFRCF, versions relues 2020), mais lus sur des copies d'enseignants : aucune adresse gouvernementale trouvée (enseignementsecondaire.gouv.bj ne les publie pas), donc `sourceOfficielle` reste vide et la règle du 25/12 n'est pas remplie. Couverture 89 / 91 / 82 / 72 %. 69 lignes : 13 reprises de la Côte d'Ivoire telles quelles, 42 retouchées, 14 écrites de zéro." },
  { ordre: 2, slug: "togo", nom: "Togo", groupe: "a-ecrire", famille: "afrique-hpm", mathsEnFrancais: "Toute la scolarité.", monnaie: "XOF", verifie: false, note: "25/12/2026 : PAS de matrice. Aucun programme de maths du collège lisible sur un site du gouvernement (education.gouv.tg, ecole.gouv.tg : sujets du BEPC seulement ; nusrope.education.gouv.tg : modules de formation et ressources de lycée ; jo.gouv.tg : rien). À reprendre si le ministère publie le programme." },
  { ordre: 6, slug: "guinee", nom: "Guinée", groupe: "a-ecrire", famille: "afrique-hpm", mathsEnFrancais: "Toute la scolarité.", monnaie: "GNF", verifie: false, note: "Programmes de collège HPM de juin 1992 cités par un document guinéen. 25/12/2026 : PAS de matrice, aucun programme de maths sur mepua.gov.gn ni gouvernement.gov.gn (seulement des copies d'enseignants) ; le ProDEG 2020-2030 annonce de nouveaux programmes." },
  { ordre: 3, slug: "cameroun", nom: "Cameroun (sous-système francophone)", groupe: "en-ligne", famille: "afrique-hpm", mathsEnFrancais: "Toute la scolarité du sous-système francophone.", monnaie: "XAF", verifie: true, source: "https://www.minesec.gov.cm/web/index.php/fr/systeme-educatif/progammes-officiels", sourceOfficielle: "https://www.minesec.gov.cm/web/index.php/fr/systeme-educatif/progammes-officiels", note: "Matrice du collège écrite le 25/12/2026 (cameroun-college.ts), hors de PAYS. Programmes d'études de mathématiques du MINESEC, août 2014 (6e-5e : https://files.minesec.gov.cm/2b/PROGRAMME_MATH_6ème_5ème.pdf) et décembre 2014 (4e-3e : https://files.minesec.gov.cm/2s/Mathématiques_4ème_et_3ème.pdf), lus en entier. Couverture 6e 94 %, 5e 87 %, 4e 88 %, 3e 85 %. 65 lignes : 17 reprises de la Côte d'Ivoire telles quelles, 35 retouchées, 13 de zéro." },
  { ordre: 4, slug: "gabon", nom: "Gabon", groupe: "a-ecrire", famille: "afrique-hpm", mathsEnFrancais: "Toute la scolarité.", monnaie: "XAF", verifie: false, note: "25/12/2026 : PAS de matrice. Aucun programme de maths du collège trouvé sur un site du gouvernement (education-nationale.gouv.ga ne répondait pas ; rien dans ses pages indexées ni au journal-officiel.ga). Les programmes sont prescrits par l'Institut pédagogique national (IPN), non publiés en ligne." },
  { ordre: 5, slug: "congo", nom: "Congo", groupe: "a-ecrire", famille: "afrique-hpm", mathsEnFrancais: "Toute la scolarité.", monnaie: "XAF", verifie: false, note: "25/12/2026 : PAS de matrice. Piste à reprendre : la page Téléchargements du ministère (enseignement-general.gouv.cg/index.php/telechargements) annonce « Mathématiques (Collège 6 et 5) » et des programmes éducatifs de l'INRAP, mais le nom du site ne se résout plus." },
  { ordre: 9, slug: "centrafrique", nom: "Centrafrique", groupe: "a-ecrire", famille: "afrique-hpm", mathsEnFrancais: "Toute la scolarité.", monnaie: "XAF", verifie: false, note: "25/12/2026 : recherche rapide, aucun programme de maths sur un site du gouvernement. Pas de matrice." },
  { ordre: 10, slug: "tchad", nom: "Tchad", groupe: "a-ecrire", famille: "afrique-hpm", mathsEnFrancais: "Écoles francophones ; il existe aussi un enseignement en arabe.", monnaie: "XAF", verifie: false, note: "25/12/2026 : pas de matrice. Les programmes réactualisés de l'enseignement moyen (Centre national des curricula, 2008) sont cités par le ministère mais trouvés seulement sur tchadeducation.com, qui n'est pas un site du gouvernement." },
  { ordre: 7, slug: "rd-congo", nom: "RD Congo", groupe: "en-ligne", famille: "heritage-belge", mathsEnFrancais: "Français après les premières années du primaire (langues nationales au début).", monnaie: "CDF", verifie: true, source: "https://edu-nc.gouv.cd/programmes-nationaux", sourceOfficielle: "https://edu-nc.gouv.cd/programmes-nationaux", note: "Le plus grand pays francophone. Matrice écrite le 25/12/2026 (rd-congo-college.ts), hors de PAYS : 7e et 8e années de l'éducation de base (12-14 ans), programmes éducatifs DIPROMAD 2018 et 2019 (PE7-MATH.pdf, PE8-MATH), lus sur le site du ministère. Couverture 7e 85 %, 8e 90 %. 40 lignes : 1 reprise de la Côte d'Ivoire telle quelle, 28 retouchées, 11 de zéro. Le même site publie les programmes de maths des 4 années d'humanités scientifiques (lycée) : à écrire ensuite." },
  { ordre: 8, slug: "burundi", nom: "Burundi", groupe: "a-ecrire", famille: "heritage-belge", mathsEnFrancais: "Maths en français dès la 4e année ; kirundi avant.", monnaie: "BIF", verifie: true, source: "https://axl.cefan.ulaval.ca/afrique/burundi-decret-100-078-2019.htm", note: "Décret n° 100/078 du 22 mai 2019, article 3. 25/12/2026 : pas de matrice ; le curriculum de mathématiques de l'école fondamentale, cycle 4 (7e-9e, ministère, 2014) est cité par la recherche mais introuvable sur un site du gouvernement." },
  { ordre: 13, slug: "madagascar", nom: "Madagascar", groupe: "a-ecrire", famille: "afrique-hpm", mathsEnFrancais: "Maths en français à partir de la 3e année du primaire ; malgache avant.", monnaie: "MGA", verifie: true, source: "https://irem.univ-grenoble-alpes.fr/medias/fichier/115x4_1641389733942-pdf", note: "Réforme annoncée pour 2026-2027 (22/10) : attendre sa publication." },
  { ordre: 11, slug: "djibouti", nom: "Djibouti", groupe: "en-ligne", famille: "propre", mathsEnFrancais: "Toute la scolarité : curriculum rédigé en français.", monnaie: "DJF", verifie: true, source: "https://cripen.dj/index.php/curricula-de-base/", sourceOfficielle: "https://cripen.dj/wp-content/uploads/2025/05/Curricula-maths-Fondamental.pdf", note: "Matrice écrite le 25/12/2026 (djibouti-college.ts), hors de PAYS : 6e à 9e année. Curriculum de mathématiques 1re-9e année, MENFOP / CRIPEN (établissement public du ministère ; domaine cripen.dj, pas gouv.dj). Programme détaillé pour la 6e année seulement ; 7e-9e écrites sur le tableau de progression (titres de notions) : couverture 100 / 92 / 100 / 100 %, à lire avec prudence. 47 lignes : 4 reprises de la Côte d'Ivoire telles quelles, 27 retouchées, 16 de zéro. Très proche des programmes français." },
  { ordre: 12, slug: "comores", nom: "Comores", groupe: "a-ecrire", famille: "propre", mathsEnFrancais: "Toute la scolarité.", monnaie: "KMF", verifie: false },

  // ── D. Partiel ──────────────────────────────────────────────────────────────────────────
  { ordre: 14, slug: "tunisie", nom: "Tunisie", groupe: "partiel", famille: "maghreb", mathsEnFrancais: "Lycée seulement, jusqu'au baccalauréat ; en arabe à l'école de base (9 ans).", monnaie: "TND", verifie: true, source: "https://businessnews.com.tn/2026/04/07/les-langues-ou-un-talon-dachille-de-notre-systeme-educatif/1395447/", note: "Articles de presse et de recherche, pas de texte officiel lu." },
  { ordre: 16, slug: "liban", nom: "Liban", groupe: "partiel", famille: "propre", mathsEnFrancais: "Maths et sciences en français OU en anglais, selon l'école.", monnaie: "LBP", verifie: true, source: "https://www.oise.utoronto.ca/escape-projects/international-curriculum-comparison/lebanon", note: "Part des écoles en français non trouvée." },
  { ordre: 15, slug: "luxembourg", nom: "Luxembourg", groupe: "partiel", famille: "propre", mathsEnFrancais: "Secondaire : maths en français ; fondamental surtout en allemand (alphabétisation en français au choix dès 2026-2027).", monnaie: "EUR", verifie: true, source: "https://eurydice.eacea.ec.europa.eu/fr/eurypedia/luxembourg/enseignement-et-apprentissage-dans-lenseignement-secondaire", note: "Drapeau déjà dans public/drapeaux." },
  { ordre: 17, slug: "nouveau-brunswick", nom: "Nouveau-Brunswick (secteur francophone)", groupe: "partiel", famille: "canada", mathsEnFrancais: "Écoles du secteur francophone.", monnaie: "CAD", verifie: false },
  { ordre: 18, slug: "ouest-canadien", nom: "Manitoba et Ouest canadien", groupe: "partiel", famille: "canada", mathsEnFrancais: "Écoles francophones et immersion.", monnaie: "CAD", verifie: false },
  { ordre: 19, slug: "vanuatu", nom: "Vanuatu (filière francophone)", groupe: "partiel", famille: "propre", mathsEnFrancais: "Filière francophone ; petit effectif.", monnaie: "VUV", verifie: false },

  // ── E. Incertain : ne rien écrire avant vérification ────────────────────────────────────
  { slug: "mali", nom: "Mali", groupe: "incertain", famille: "afrique-hpm", mathsEnFrancais: "Français devenu « langue de travail » (Constitution de 2023) ; langue de l'école primaire non confirmée.", monnaie: "XOF", verifie: false, note: "A quitté l'OIF le 18/03/2025." },
  { slug: "burkina-faso", nom: "Burkina Faso", groupe: "incertain", famille: "afrique-hpm", mathsEnFrancais: "Français « langue de travail » depuis 2023 ; primaire annoncé bilingue (langues nationales) pour 2026-2027.", monnaie: "XOF", verifie: false, source: "https://fr.allafrica.com/stories/202602040282.html", note: "A quitté l'OIF le 17/03/2025." },
  { slug: "niger", nom: "Niger", groupe: "incertain", famille: "afrique-hpm", mathsEnFrancais: "Haoussa langue nationale, français « langue de travail » (mars 2025) ; langue de l'école non confirmée.", monnaie: "XOF", verifie: false, note: "A quitté l'OIF le 17/03/2025." },
  { slug: "haiti", nom: "Haïti", groupe: "incertain", famille: "propre", mathsEnFrancais: "Créole et français ; le cadre curriculaire récent pousse le créole au fondamental.", monnaie: "HTG", verifie: false },
  { slug: "mauritanie", nom: "Mauritanie", groupe: "incertain", famille: "maghreb", mathsEnFrancais: "Loi de 2022 : arabe langue d'enseignement pour tous, français langue de communication ; le français pour des matières scientifiques après le primaire reste une perspective.", monnaie: "MRU", verifie: true, source: "https://www.axl.cefan.ulaval.ca/afrique/mauritanie-loi-2022-023-educ.htm", note: "Loi n° 2022-023 du 17 août 2022 ; application progressive." },

  // ── F. Écartés ──────────────────────────────────────────────────────────────────────────
  { slug: "algerie", nom: "Algérie", groupe: "ecarte", famille: "maghreb", mathsEnFrancais: "Aucune à l'école : maths en arabe, français à l'université.", monnaie: "DZD", verifie: false, note: "Décidé le 27/10 : « on stop alors »." },
  { slug: "rwanda", nom: "Rwanda", groupe: "ecarte", famille: "propre", mathsEnFrancais: "Aucune : enseignement en anglais.", monnaie: "RWF", verifie: false },
  { slug: "seychelles", nom: "Seychelles", groupe: "ecarte", famille: "propre", mathsEnFrancais: "Aucune : enseignement en anglais.", monnaie: "SCR", verifie: false },
  { slug: "maurice", nom: "Maurice", groupe: "ecarte", famille: "propre", mathsEnFrancais: "Aucune : examens en anglais.", monnaie: "MUR", verifie: false },
  { slug: "guinee-equatoriale", nom: "Guinée équatoriale", groupe: "ecarte", famille: "propre", mathsEnFrancais: "Aucune : enseignement en espagnol.", monnaie: "XAF", verifie: false },
];

/** Les pays d'un groupe, dans l'ordre du tableau. */
export function candidatsDuGroupe(groupe: GroupePays): PaysCandidat[] {
  return PAYS_CANDIDATS.filter((p) => p.groupe === groupe);
}

/* ── LA LISTE DES PAYS ÉLIGIBLES (25/12/2026, Frédéric : « construis la liste des pays éligibles ») ──
   Éligible = on peut y servir les maths en français : programme français, matrice déjà écrite, ou
   matrice à écrire (complète ou partielle). Les « incertain » attendent une vérification, les
   « ecarte » n'y entrent pas. */
const GROUPES_ELIGIBLES: GroupePays[] = ["programme-francais", "en-ligne", "retire", "a-ecrire", "partiel"];

/** Tous les pays éligibles, dans l'ordre du tableau. */
export const PAYS_ELIGIBLES: PaysCandidat[] = PAYS_CANDIDATS.filter((p) => GROUPES_ELIGIBLES.includes(p.groupe));

/** Les matrices qui restent à écrire, dans l'ordre proposé (`ordre`). */
export const MATRICES_A_ECRIRE: PaysCandidat[] = PAYS_CANDIDATS.filter((p) => p.ordre !== undefined).sort(
  (a, b) => (a.ordre ?? 0) - (b.ordre ?? 0),
);
