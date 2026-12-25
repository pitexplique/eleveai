// app/sitemap.ts

import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/data/blogPosts";
import { CLASSES_VIDEO, videosDeLaGalerie } from "@/lib/videos/galerie";
import { NIVEAUX, motsDeLaClasse } from "@/lib/dico";
import { cgvEnVigueur } from "@/lib/legal/editeur";
import { UNE_COURANTE } from "@/lib/accueil/une";
import { PDF_DISPONIBLES } from "@/lib/fiches/pdf-disponibles";
import { FICHES_REGISTRE } from "@/lib/fiches/registre";
import { FICHES_EXERCICES_REGISTRE } from "@/lib/fiches-exercices/registre";
import CARTES_MENTALES from "@/lib/videos/bilans-notions.json";
import { PAYS, programmesDuPays } from "@/lib/programmes-pays/pays";
import { listerProblemes } from "@/lib/problemes/registre";
import { CLASSES_DU_JOUR } from "@/lib/notion-du-jour-regle";
import {
  FAMILLES as FAMILLES_ECRITURE,
  FICHES as FICHES_ECRITURE,
} from "@/lib/fiches-ecriture/registre";
import {
  PROGRAMME_CLASSES,
  listerNiveauxHorsClasse,
  listerNotionsAvecPage,
} from "@/lib/programme";

// ⚠️ AVEC LE www : `eleveai.fr` répond 308 vers `www.eleveai.fr`. Sans lui,
// les 270 lignes de ce fichier désignaient des adresses qui redirigent.
const BASE_URL = "https://www.eleveai.fr";

const u = (path: string) => `${BASE_URL}${path}`;

// 15-16/07 : l'accueil devient « Le Journal d'EleveAI » (manchette eleveai.fr,
// carrousel piloté par la régie, catalogue Supabase, abonnement) — et les
// défis du jour passent à la semaine « Les baleines sont là ! ».
// 18/07 : la Une respire (pastilles « aujourd'hui », fil recentré, agenda) et
// la famille des MACHINES « dans ta main » est au complet : cyclone, usine à
// sucre, fromagerie — chacune avec ses défis intégrés.
// Le Journal change TOUS LES JOURS (nouvelle Une, défi, dictée, article « un peu
// de maths »). On ne fige donc plus la home à une date : elle prend la date de
// (re)génération du sitemap — c'est-à-dire du dernier déploiement — pour porter
// honnêtement le signal « quotidien » vers Google, au lieu d'un lastmod périmé.
const LASTMOD_HOME    = new Date();
const LASTMOD_JOURNAL = new Date("2026-07-23");
const LASTMOD_MACHINES = new Date("2026-07-18");
const LASTMOD_EXPLORER = new Date("2026-07-02");
const LASTMOD_CORE    = new Date("2026-06-25");
// 22/12/2026 : le coach a beaucoup changé depuis juin (planches Ti Margo, vrai/faux CP → 4e,
// maternelle PS-MS-GS) et ses lignes disaient encore « 25 juin » → une date à lui.
const LASTMOD_COACH   = new Date("2026-12-22");
const LASTMOD_CAHIERS = new Date("2026-06-29");
// 15/12 : le hub /cahier-vacances présente les cahiers PDF (Noël, CP → 3e) en cartes illustrées.
const LASTMOD_CAHIERS_PDF = new Date("2026-12-17");
const LASTMOD_974     = new Date("2026-07-02");
const LASTMOD_JEUX    = new Date("2026-07-05");
const LASTMOD_FICHES  = new Date("2026-07-11");
// 12/07 : les 16 fiches IA refaites « en blocs » (fiche + flashcards + composeur)
const LASTMOD_FICHES_IA = new Date("2026-07-12");
// Le français entre dans les fiches de cours (première fiche : la grammaire du CM2).
const LASTMOD_FICHES_FR = new Date("2026-08-25");
// 23/08 : les fiches deviennent de vrais PDF, fabriques par Chrome depuis la page.
const LASTMOD_FICHES_PDF = new Date("2026-08-23");
// 26/08 : les sommaires PAR CLASSE ouvrent (/fiches-cours/maths/4e...). Ils
// n'existaient pas : seuls les deux sommaires de matiere et les fiches elles-
// memes etaient indexables. C'est le palier qui manquait entre « Maths » et
// « Le theoreme de Thales », et c'est exactement ce qu'on tape (« maths 4e
// cours et exercices corriges »).
const LASTMOD_FICHES_CLASSE = new Date("2026-08-26");
// 25/07 : lancement des kits de survie lycée (Première spé maths en premier)
const LASTMOD_KIT = new Date("2026-07-28");
const LASTMOD_AUDIENCES = new Date("2026-07-05");
/* Les pages reprises le 21/08 : tarifs refaits (trois portes, offre famille,
   balisage FAQ) et la connexion sortie du `noindex`. Une date propre plutôt
   qu'un décalage de `LASTMOD_CORE`, qui aurait annoncé à tort une modification
   sur la quarantaine de pages qui la partagent. */
const LASTMOD_SEO_AOUT = new Date("2026-08-21");
/* ⭐ LA GRILLE TARIFAIRE A CHANGÉ LE 22/08 — et un `lastmod` qui ne bouge pas
   après un vrai changement de contenu est précisément ce qui retarde le
   recrawl. Google et Bing s'en servent pour décider s'ils reviennent : laisser
   /tarifs au 21/08 revenait à leur dire « rien de neuf » le lendemain du jour
   où tous les prix du site ont changé.
   ⚠️ UNE DATE À PART, et pas un décalage de `LASTMOD_SEO_AOUT` : celui-ci
   couvre aussi des pages que la grille n'a pas touchées, et les faire bouger
   toutes annoncerait des modifications qui n'ont pas eu lieu. La règle de ce
   fichier depuis juin : une date par vague de modifications réelle.
   ⛔ CETTE DATE SE MET À JOUR AVEC LA GRILLE, JAMAIS SEULE. Si `lib/tarifs.ts`
   bouge et pas elle, les huit pages ci-dessous mentent aux moteurs pendant des
   semaines — c'est exactement ce qui était arrivé à la SERP en juin, qui a
   annoncé « 4,90 €/mois » longtemps après la page. */
const LASTMOD_TARIFS = new Date("2026-08-22");
/* ⭐ LA FORMATION CRPE RELANCÉE (semaine du 15/10/2026) : séance 1 déplacée au
   24/10, deux tests en ligne (maths le 15, orthographe le 16), pubs Instagram.
   Les trois pages étaient restées à `LASTMOD_SEO_AOUT` — « rien de neuf depuis
   août » au moment précis où elles changeaient. Une date par vague réelle. */
const LASTMOD_LEGAL   = new Date("2026-02-18");

// Les classes du site vivent dans `/programme/<classe>` (plus bas) : c'est là
// que chaque niveau a du TEXTE à lire. Les six listes de niveaux qui servaient
// à fabriquer les adresses à « ? » du coach sont parties avec elles — le
// pourquoi est écrit juste après la liste des routes.

type RouteConfig = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  lastMod?: Date;
};

const ROUTES: RouteConfig[] = [
  // ── ACCUEIL ────────────────────────────────────────────────────────────────
  // ⚠️ `/accueil` ET NON `/` : la racine répond 308 vers /accueil. Déclarer `/`
  // revenait à donner aux moteurs une adresse de redirection en page la plus
  // prioritaire du site — et à contredire la canonique, qui dit /accueil.
  { path: "/accueil", priority: 1.0, changeFrequency: "daily", lastMod: LASTMOD_HOME },
  // ⭐ 16/11/2026 — Le Journal d'EleveAI : le bandeau de l'accueil qui y menait est
  // retiré (« ça les intéresse pas »), mais Frédéric : « garde-le dans le
  // sitemap ». Plus aucun lien interne n'y mène : le sitemap le garde trouvable.
  // lastMod = dernier article (lib/accueil/articles.ts, 14/11) : à suivre avec lui.
  { path: "/accueil-journal", priority: 0.6, changeFrequency: "weekly", lastMod: new Date("2026-11-14") },

  // ── EXPLORER (catalogue de toutes les actions) ─────────────────────────────
  { path: "/explorer",        priority: 0.9,  changeFrequency: "weekly", lastMod: LASTMOD_EXPLORER },

  // ── OUTILS ÉLÈVES ──────────────────────────────────────────────────────────
  { path: "/coach-brevet",    priority: 1.0,  changeFrequency: "daily",  lastMod: LASTMOD_COACH },
  { path: "/coach-bac-spe",   priority: 1.0,  changeFrequency: "daily",  lastMod: LASTMOD_COACH },
  { path: "/coach-ia/english-maths",  priority: 0.95, changeFrequency: "daily",  lastMod: LASTMOD_COACH },
  // 03/12/2026 : /coach/serie manquait alors que c'est la 2e page la plus vue
  // (canonique sur elle-même). /coach-ia/maths reste : 230 visiteurs/semaine.
  { path: "/coach/serie",       priority: 1.0,  changeFrequency: "daily",  lastMod: LASTMOD_COACH },
  { path: "/coach-ia/maths",    priority: 0.95, changeFrequency: "daily",  lastMod: LASTMOD_COACH },
  // 16/12/2026 : les trois portes du coach de maternelle (PS, MS, GS).
  { path: "/maternelle",        priority: 0.9,  changeFrequency: "weekly", lastMod: new Date("2026-12-16") },
  // 22/12/2026 : le plan du site pour les visiteurs (classes et notions), lié depuis le pied de page.
  { path: "/plan-du-site",      priority: 0.5,  changeFrequency: "weekly", lastMod: new Date("2026-12-22") },
  // 22/12/2026, Frédéric : « la vidéothèque visible dans Google » (la galerie était noindex).
  { path: "/video",             priority: 0.9,  changeFrequency: "weekly", lastMod: new Date("2026-12-22") },
  { path: "/coach-ia/francais", priority: 0.95, changeFrequency: "daily",  lastMod: LASTMOD_COACH },
  { path: "/coach-ia/ia",       priority: 0.95, changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  { path: "/coach-ia/espagnol", priority: 0.9,  changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  { path: "/coach-ia/economie", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CORE },
  { path: "/parcours-english-maths",  priority: 0.9,  changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  { path: "/parcours",          priority: 0.95, changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  { path: "/parcours-francais", priority: 0.9,  changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  { path: "/parcours-espagnol", priority: 0.9,  changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  { path: "/parcours-ia",       priority: 0.9,  changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  // 24/09/2026 — les automatismes (première partie du DNB), à part du coach.
  { path: "/automatismes-maths", priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_CORE },
  // Les six livrets PDF, une adresse par classe (titres validés le 24/09/2026).
  { path: "/defis-ti-margo",                   priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/defis-ti-margo/famille-coccinelle", priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/automatismes-maths/livret/cm1",      priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/automatismes-maths/livret/cm2",      priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/automatismes-maths/livret/6e",       priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/automatismes-maths/livret/5e",       priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/automatismes-maths/livret/4e",       priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/automatismes-maths/livret/3e",       priority: 0.85, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/automatismes-maths/livret/seconde",  priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/automatismes-maths/livret/premiere", priority: 0.85, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/automatismes-maths/livret/terminale-spe", priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/eval-pix-ia",       priority: 0.9,  changeFrequency: "weekly", lastMod: LASTMOD_CORE },
  // 10/10/2026 — l'atelier vidéo : l'élève écrit son script, s'enregistre, télécharge sa vidéo.
  { path: "/atelier-video",     priority: 0.85, changeFrequency: "monthly", lastMod: LASTMOD_CORE },

  // ── KITS DE SURVIE (lycée) ─────────────────────────────────────────────────
  { path: "/guide-de-survie",                priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/maths-premiere", priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/maths-seconde",  priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/maths-terminale", priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/maths-troisieme", priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/maths-quatrieme", priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/maths-cinquieme", priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/maths-sixieme",   priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/maths-cm2",       priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/maths-cm1",       priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/francais-cm1",    priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/francais-cm2",    priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/francais-6e",     priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/francais-5e",     priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/francais-4e",     priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/francais-3e",     priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/anglais-a1",      priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/anglais-a2",      priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/anglais-b1",      priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },
  { path: "/guide-de-survie/anglais-b2",      priority: 0.9, changeFrequency: "weekly", lastMod: LASTMOD_KIT },

  // ── FICHES DE COURS ────────────────────────────────────────────────────────
  { path: "/fiches-cours",      priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CORE },
  { path: "/fiches-cours/maths", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_FICHES },
  { path: "/fiches-cours/francais", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_FICHES_FR },
  // ⭐ LE HUB DES FICHES D'EXERCICES (15/09/2026), ouvert à la deuxième feuille.
  // Écrit à la main comme les quatre portes des fiches de cours : ce n'est pas
  // une entrée du registre. Les feuilles elles-mêmes se génèrent plus bas.
  { path: "/fiches-exercices", priority: 0.85, changeFrequency: "weekly", lastMod: new Date("2026-09-15") },

  // ── Les sommaires PAR CLASSE (26/08/2026) ──────────────────────────────────
  // ⛔ PAS DE 3ᵉ, ET PAS DE CLASSE SANS FICHE EN GÉNÉRAL. `SommaireClasse` rend
  // un 404 quand le registre ne connaît aucune fiche du niveau : une ligne
  // écrite ici pour une classe vide mettrait une 404 au sitemap. Une classe
  // s'ajoute le jour où sa première fiche entre au registre, pas avant.
  // ⚠️ EN IA LE SEGMENT N'EST PAS UNE CLASSE, C'EST UN DOMAINE Pix. Les 16
  // fiches d'IA ne se rangent par aucune annee (Frederic, 26/08 : « les fiches
  // existent en IA mais pas par classe, mais par niveau »). Meme palier
  // d'indexation, meme page — voir SommaireClasse.

  // ⭐ LA 5e OUVRE EN FRANÇAIS (24/08/2026). Elle est la seule classe déjà
  // passée au programme du 5 mars 2026 : ses trois fiches portent l'année
  // scolaire dans leur titre, parce que la requête tapée à la rentrée est
  // « français 5e 2026-2027 » et que les sites qui nous devancent l'écrivent.
  // ⭐ LA 4e (25/08/2026). Ses trois fiches étaient en ligne et routées depuis
  // plusieurs jours sans être déclarées ici : aucune n'était donc soumise à
  // l'indexation. Elles suivent la 5e, même programme du 5 mars 2026.
  /* ⭐ LES TREIZE AUTRES FICHES DE 4e (26/08/2026) : la classe couvre ses
     dix-neuf notions, seize fiches. Première classe de français complète du
     site — et la première à ficher la lecture, l'écriture, l'oral et la
     culture, qu'aucune classe n'avait jamais fichés. */
  // Fiches maths — refaites « en blocs » le 11/07, + les fiches 6e créées
  // le 12/07 (une par banque du coach) : fiche + flashcards + composeur.
  { path: "/fiches-cours/ia",   priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_FICHES_IA },
  { path: "/fiches-cours/ia/livre", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CORE },

  { path: "/dictee-du-jour",  priority: 0.95, changeFrequency: "daily",  lastMod: LASTMOD_HOME },
  // Les rituels de langue (25/07) — « 5 mots par jour » A1→B2, répétition espacée.
  { path: "/anglais-du-jour",  priority: 0.9,  changeFrequency: "daily",  lastMod: new Date("2026-07-25") },
  { path: "/espagnol-du-jour", priority: 0.9,  changeFrequency: "daily",  lastMod: new Date("2026-07-25") },
  // ⭐ LES TABLES DE MULTIPLICATION (07/10/2026) — page sans classe, six
  // feuilles, deux PDF (couleur, noir et blanc) qui entrent seuls par PDF_DISPONIBLES.
  { path: "/tables-de-multiplication", priority: 0.9, changeFrequency: "monthly", lastMod: new Date("2026-10-07") },
  { path: "/calcul-rapide",   priority: 0.95, changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  { path: "/english-maths",   priority: 0.9,  changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  // Semaine « Les baleines sont là ! » depuis le 16/07 (remplace le foot).
  { path: "/defis-du-jour",   priority: 0.9,  changeFrequency: "daily",  lastMod: LASTMOD_HOME },

  // ── ÉVALUATIONS NATIONALES COLLÈGE ─────────────────────────────────────────
  // ⚠️ AJOUTÉES LE 14/08, LIVRÉES DÉBUT AOÛT. Six pages en ligne depuis le 08,
  // dont aucune n'était déclarée : le hub et les quatre épreuves blanches se
  // sont retrouvés invisibles pendant toute la semaine où l'on mesurait
  // justement pourquoi les moteurs ne connaissent que cinq pages du site.
  // Priorité haute jusqu'à la rentrée — c'est en septembre qu'on les cherche.
  //
  // ⛔ /evaluation-nationale-college/ma-classe RESTE DEHORS : elle porte un
  // `noindex`. C'est la vue du professeur sur sa classe, pas une page publique.
  { path: "/evaluation-nationale-college",             priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-08-11") },
  { path: "/evaluation-nationale-college/6e-maths",    priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-08-11") },
  { path: "/evaluation-nationale-college/6e-francais", priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-08-08") },
  { path: "/evaluation-nationale-college/4e-maths",    priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-08-08") },
  { path: "/evaluation-nationale-college/4e-francais", priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-08-08") },
  // ── ÉVALUATIONS NATIONALES GRATUIT EN PDF IMPRIMABLE (21/08) ───────────────
  //
  // ⚠️ LA FORMULE EST DE FRÉDÉRIC, et elle ne peut pas vivre dans le XML :
  // un sitemap ne porte que des URL, jamais de titre ni de description. Elle
  // est donc portée par le <title> de chaque sujet — c'est lui que Google
  // affiche — et reprise en tête de section ici pour qu'on retrouve
  // l'intention en relisant le fichier.
  // ⭐ CE SONT DES PAGES À PART, ET C'EST TOUT L'INTÉRÊT. « évaluation nationale
  // 6e maths » cherche à comprendre ; « évaluation nationale 6e à imprimer »,
  // « sujet PDF », « annales » cherchent une feuille. Deux intentions, deux
  // pages — c'est exactement d'où vient le trafic des cahiers de vacances, dont
  // tout passe par « à imprimer » et « PDF gratuit ».
  // LES QUATRE Y SONT depuis le 21/08 — deux niveaux, deux matières, comme les
  // épreuves à l'écran juste au-dessus.
  { path: "/evaluation-nationale-college/6e-maths/a-imprimer",    priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-08-21") },
  { path: "/evaluation-nationale-college/6e-francais/a-imprimer", priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-08-21") },
  { path: "/evaluation-nationale-college/4e-maths/a-imprimer",    priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-08-21") },
  { path: "/evaluation-nationale-college/4e-francais/a-imprimer", priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-08-21") },

  // ── DICO (vocabulaire & gestes — prépa éval nationale) ─────────────────────
  { path: "/dico",            priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CORE },
  { path: "/dico/maths/6e",   priority: 0.8,  changeFrequency: "weekly", lastMod: LASTMOD_CORE },
  { path: "/dico/francais/6e",priority: 0.8,  changeFrequency: "weekly", lastMod: LASTMOD_CORE },

  // ── CAHIERS DE VACANCES (PDF imprimables) ──────────────────────────────────
  { path: "/cahier-vacances",             priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS_PDF },
  { path: "/cahier-vacances/vers-le-cp",  priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-le-ce1", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-le-ce2", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-le-cm1", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-le-cm2", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-la-6e",  priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-la-5e",  priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-la-4e",  priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-la-3e",  priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-la-2nde", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-la-premiere", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-la-terminale", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/vers-le-bac-plus-1", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },
  { path: "/cahier-vacances/aider-mon-enfant", priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_CAHIERS },

  /* ⛔ /concours-logo EST SUPPRIMÉE (29/08/2026) — décision de Frédéric : « il
     faut le supprimer, la page et toutes références ». La route, sa galerie,
     son API et son script SQL sont partis avec.
     ⚠️ LA DONNÉE, ELLE, RESTE : le bucket Storage `concours-logos` et la table
     `public.concours_logos` vivent sur Supabase et ne sont pas touchés par un
     commit. Ce sont des propositions envoyées par des élèves — les effacer est
     une décision à prendre dans la console Supabase, pas ici.
     ⚠️ Et retirer une adresse du sitemap ne la retire pas de Google, qui la
     connaît déjà : elle rendra un 404, ce qui est le bon signal pour une page
     réellement supprimée. (/espace-ecoles a d'abord suivi l'autre chemin — un
     `noindex`, la page laissée en ligne — puis a été supprimée le 31/08/2026 et
     redirigée : c'est ce chemin-là qui referme vraiment une adresse.) */
  { path: "/podcast-maths",   priority: 0.85, changeFrequency: "daily",  lastMod: LASTMOD_CORE },
  { path: "/concours-general",priority: 0.8,  changeFrequency: "weekly", lastMod: LASTMOD_CORE },
  { path: "/concours-avenir", priority: 0.9,  changeFrequency: "weekly", lastMod: LASTMOD_CORE },
  // /concours-ia, /le-bon-prompt et /grand-oral sont des REDIRECTIONS
  // (nettoyage SERP du 25/07) : un sitemap ne liste que de vraies pages.

  // ── LA COMMUNAUTÉ DU JOURNAL (courrier des lecteurs, honneurs, contributions)
  // Pages publiques mises en avant par la Une depuis la refonte journal.
  { path: "/votre-avis",      priority: 0.6,  changeFrequency: "weekly", lastMod: LASTMOD_JOURNAL },
  { path: "/remerciements",   priority: 0.6,  changeFrequency: "weekly", lastMod: LASTMOD_JOURNAL },
  { path: "/besoin-de-vous",  priority: 0.6,  changeFrequency: "weekly", lastMod: LASTMOD_JOURNAL },

  // ── MATHS RÉEL · 974 + LES MACHINES « DANS TA MAIN » ───────────────────────
  // HIÉRARCHIE (décision 24/07) : ces pages sont des PORTES D'ENTRÉE, pas la
  // destination. Le coach (0.95) entraîne, les parcours (0.95) testent — eux
  // restent au-dessus. Les simulateurs/histoires « un peu de maths » sont donc
  // volontairement à 0.8 : ils amènent le lecteur, qui doit ensuite aller au
  // coach. (Le cyclone remontera à la saison cyclonique — novembre.)
  // Le hub de TOUTES les machines (24/07) — la porte principale de la famille,
  // au-dessus des machines individuelles (0.8).
  { path: "/simulateurs",     priority: 0.85, changeFrequency: "weekly", lastMod: new Date("2026-07-24") },
  { path: "/maths-974",       priority: 0.8,  changeFrequency: "weekly", lastMod: LASTMOD_974 },
  // ⭐ LES FICHES D'ÉCRITURE (03/09/2026). Priorité haute : « fiche d'écriture
  // CP à imprimer » est une requête très cherchée, et cinq sites en vivent
  // déjà — la nôtre est la seule à porter la vidéo du geste à côté du PDF.
  // ⚠️ Les pages de lettres (/fiches-ecriture/lettres/a…) s'ajoutent plus bas,
  // depuis le registre : une entrée écrite en dur ici deviendrait fausse à la
  // vingt-sixième lettre.
  // ⛔ « /fiches-ecriture/lettres » ÉTAIT ÉCRIT EN DUR ICI, et la page famille
  // des chiffres a donc manqué au sitemap le jour où on l'a ouverte (06/09) —
  // alors que ses six fiches, elles, y étaient, via le registre. Le commentaire
  // juste au-dessus prévenait pourtant du piège pour les LETTRES ; on l'a évité
  // pour les feuilles et refait pour les familles, deux lignes plus bas.
  // ⚠️ Les index de famille se dérivent donc du registre, comme les feuilles.
  { path: "/fiches-ecriture", priority: 0.9,  changeFrequency: "weekly", lastMod: LASTMOD_974 },
  // ⭐ Le cahier A4 complet (03/11/2026) : couverture, 10 chiffres, 20 lettres,
  // diplômes ; fait pour un élève de 6e avec AESH qui apprend à écrire.
  { path: "/fiches-ecriture/mon-cahier", priority: 0.9, changeFrequency: "monthly", lastMod: new Date("2026-11-03") },
  // « Une notion par jour avec Ti Margo » (29/11/2026, Frédéric : « rajouter
  // notion du jour de la GS à la terminale dans le sitemap »). Une page par classe.
  { path: "/notion-du-jour", priority: 0.85, changeFrequency: "daily", lastMod: new Date("2026-11-29") },
  ...CLASSES_DU_JOUR.map((c) => ({
    path: `/notion-du-jour?classe=${c.id}`,
    priority: 0.75,
    changeFrequency: "daily" as const,
    lastMod: new Date("2026-11-29"),
  })),
  // Noël avec Ti Margo (27/11/2026) : calendrier de l'Avent des maths + traîneau du Père Noël.
  { path: "/noel", priority: 0.85, changeFrequency: "daily", lastMod: new Date("2026-11-28") },
  // 28/11 : « Ti Margo fête toutes les fêtes de l'île » (les squelettes sans défis n'y sont pas).
  { path: "/fetes", priority: 0.7, changeFrequency: "weekly", lastMod: new Date("2026-11-28") },
  { path: "/fetes/nouvel-an-chinois", priority: 0.7, changeFrequency: "weekly", lastMod: new Date("2026-11-28") },
  { path: "/fetes/fet-kaf", priority: 0.7, changeFrequency: "weekly", lastMod: new Date("2026-12-01") },
  { path: "/fetes/aid-el-fitr", priority: 0.7, changeFrequency: "weekly", lastMod: new Date("2026-12-01") },
  { path: "/simulateur-aid-el-fitr", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-12-01") },
  { path: "/simulateur-limites", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-12-08") },
  { path: "/simulateur-python", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-12-07") },
  { path: "/simulateur-integrale", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-12-05") },
  { path: "/simulateur-nouvel-an-chinois", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-12-01") },
  { path: "/simulateur-fet-kaf", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-12-01") },
  { path: "/fetes/dipavali", priority: 0.7, changeFrequency: "weekly", lastMod: new Date("2026-12-01") },
  { path: "/simulateur-dipavali", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-12-01") },
  // 02/12 : « le mélange des couleurs et le mélange des pensées. Ça crée la lumière blanche. »
  { path: "/simulateur-lumiere-blanche", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-12-02") },
  { path: "/simulateur-sapin", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-12-01") },
  { path: "/simulateur-pere-noel", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-11-28") },
  { path: "/simulateur-cyclone", priority: 0.8, changeFrequency: "weekly", lastMod: LASTMOD_MACHINES },
  { path: "/simulateur-sucre", priority: 0.8, changeFrequency: "weekly", lastMod: LASTMOD_MACHINES },
  { path: "/simulateur-fromage", priority: 0.8, changeFrequency: "weekly", lastMod: LASTMOD_MACHINES },
  // Le barrage de Takamaka (19/07) — l'eau de l'île fait la lumière.
  { path: "/simulateur-barrage", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-19") },
  // Le volcan (19/07) — la Fournaise qui fabrique l'île.
  { path: "/simulateur-volcan", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-19") },
  // Le lagon de l'Ermitage (20/07) — la muraille vivante qui fait la plage.
  { path: "/simulateur-lagon", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-20") },
  // La salle de sport dans ta main (24/07) — l'effort en watts → joules → kcal,
  // le rendement musculaire de 25 %, puis l'assiette qui répare le muscle.
  { path: "/simulateur-energie", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-24") },
  // L'hôtel dans ta main (05/08) — le métier d'hôtelier en pourcentages :
  // taux d'occupation, recette, RevPAR, point mort. Née à Terre-Sainte.
  { path: "/simulateur-hotel", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-08-05") },
  // La machine des epsilons (20/07) — le coefficient k, la suite géométrique :
  // « activer des epsilons peut engendrer des infinis ».
  { path: "/simulateur-epsilon", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-20") },
  // La courbe en cloche (21/07) — de la binomiale (les coefficients de Pascal)
  // à la loi normale : le théorème de De Moivre-Laplace dans un curseur.
  { path: "/loi-normale", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-21") },
  // L'exponentielle en miroir (22/07) — la montée (e^x) et la descente (courbe
  // de l'oubli d'Ebbinghaus) : deux courbes nées d'un dessin au stylo.
  { path: "/exponentielle", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-22") },
  // La loi de la performance (22/07) — le neurone du dessin de Mbappé : ADN →
  // variables x → coefficients → réseau → performance. « Faut-il améliorer ses
  // défauts ou ses qualités ? »
  { path: "/loi-performance", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-22") },
  // Le but qui sort de la moyenne (22/07) — la loi de Pareto : la queue lourde
  // où naissent les records, opposée à la cloche de la loi normale.
  { path: "/loi-pareto", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-22") },
  // La Diagonale des Fous (23/07) — l'équation différentielle du coureur : la
  // réserve se vide au carré de l'effort et avec la pente (méthode d'Euler).
  { path: "/diagonale-des-fous", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-23") },
  // L'aiguille de Kakeya (25/07) — Hong Wang, médaille Fields 2026 : le problème de
  // Kakeya (demi-tour économe, π/2 → π/4 → π/8 → 0) et son tableau décodé.
  { path: "/aiguille-de-kakeya", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-25") },
  // La vitrine ANGLAISE de l'aiguille (28/07) — même machine, texte anglais :
  // vise le trafic mondial « Kakeya needle », première d'une famille /en/simulators/*.
  { path: "/en/simulators/kakeya-needle", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-28") },
  // ⚠️ 14/08 — LA FAMILLE ANGLAISE ANNONCÉE CI-DESSUS N'AVAIT QUE SON PREMIER
  // MEMBRE DÉCLARÉ. Le hub /en/simulators et la deuxième machine existaient
  // depuis le 10/08 sans qu'aucun moteur en entende parler.
  { path: "/en/simulators", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-08-10") },
  { path: "/en/simulators/round-bubbles", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-08-10") },
  // Pourquoi les bulles sont rondes (10/08) — l'isopérimétrie : le moins de
  // peau possible autour du plus de volume. Avec sa fiche à imprimer.
  { path: "/pourquoi-les-bulles-sont-rondes", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-08-10") },
  { path: "/pourquoi-les-bulles-sont-rondes/fiche", priority: 0.75, changeFrequency: "weekly", lastMod: new Date("2026-08-10") },
  // Le corail du lagon (10/08) — la même idée prise par l'autre bout : la
  // surface maximale pour un volume donné, l'inverse de la bulle.
  { path: "/corail-du-lagon", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-08-10") },
  // La dimension du volcan (26/07) — box-counting sur le rempart de la
  // Fournaise : la rugosité en un nombre (d ≈ 1,25), l'idée de la médaille.
  { path: "/dimension-du-volcan", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-07-26") },
  { path: "/picto-maths",     priority: 0.8,  changeFrequency: "monthly", lastMod: LASTMOD_974 },
  { path: "/carte",           priority: 0.8,  changeFrequency: "monthly", lastMod: LASTMOD_974 },
  { path: "/cahier-vacances/maths", priority: 0.85, changeFrequency: "monthly", lastMod: LASTMOD_974 },

  // ── JEU « QUI SUIS-JE ? » (32 cartes à imprimer, toutes matières) ──────────
  // Le hub ; les paquets par classe sont générés automatiquement (voir
  // jeuxCartesRoutes) → chaque nouvelle classe apparaît toute seule ici.
  { path: "/qui-suis-je-a-imprimer",            priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_JEUX },

  // ── CARTES DÉFIS « Le corps & l’esprit » (révision + sport, à imprimer) ───
  { path: "/cahier-vacances-cartes",                   priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_JEUX },
  { path: "/cahier-vacances-cartes/vers-la-premiere",  priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_JEUX },
  { path: "/cahier-vacances-cartes/vers-la-6e",        priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_JEUX },
  { path: "/cahier-vacances-cartes/vers-le-cm2",       priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_JEUX },
  { path: "/cahier-vacances-cartes/vers-la-5e",        priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_JEUX },
  { path: "/cahier-vacances-cartes/vers-la-4e",        priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_JEUX },
  { path: "/cahier-vacances-cartes/vers-la-3e",        priority: 0.85, changeFrequency: "weekly", lastMod: LASTMOD_JEUX },

  // ── ESPACES / AUDIENCES ────────────────────────────────────────────────────
  // Pages d'audience = portes du header et de l'accueil (destinations principales).
  { path: "/parents",         priority: 0.9,  changeFrequency: "monthly", lastMod: LASTMOD_AUDIENCES },
  { path: "/espace-profs",     priority: 0.9,  changeFrequency: "monthly", lastMod: LASTMOD_TARIFS },
  // 17/11/2026 : le hub « En classe avec EleveAI » (séances vécues, 20 / 25 / 10).
  { path: "/seances",          priority: 0.85, changeFrequency: "monthly", lastMod: new Date("2026-11-17") },
  // 03/12/2026 : pages publiques qui n'étaient pas déclarées.
  { path: "/dictee",            priority: 0.7,  changeFrequency: "monthly", lastMod: new Date("2026-12-03") },
  { path: "/passions",          priority: 0.6,  changeFrequency: "monthly", lastMod: new Date("2026-12-03") },
  { path: "/iso-42001",         priority: 0.4,  changeFrequency: "yearly",  lastMod: new Date("2026-12-03") },
  // 19/11/2026, Frédéric : le hub des énigmes à projeter (« tu vas devoir
  // l'inscrire sur le sitemap »), au nom choisi le soir même : « enigmes-maths »
  // (était /problemes, puis /enigmes : redirigés). Ses notions : `enigmesRoutes`.
  { path: "/enigmes-maths",     priority: 0.8,  changeFrequency: "weekly",  lastMod: new Date("2026-11-19") },
  // ⚠️ Entrée au sitemap le 12/08 — ce qui a OBLIGÉ à retirer le `noindex` de
  // la page. Annoncer une adresse à Google et lui interdire de l'indexer dans
  // la même journée, c'est se signaler une erreur à soi-même dans la Search
  // Console. Elle était en noindex parce qu'elle est en essai ; elle est
  // maintenant assumée comme une porte, avec un titre qui se cherche.
  { path: "/photo-cours",      priority: 0.8,  changeFrequency: "monthly", lastMod: new Date("2026-08-12") },
  // 13/09/2026 : la feuille d'exercices de l'élève → les séries du coach. Sans
  // compte. Liée depuis le champ de recherche du coach et la colonne de
  // l'accueil : les trois gestes sont faits.
  { path: "/photo-exercice",   priority: 0.8,  changeFrequency: "monthly", lastMod: new Date("2026-09-13") },
  { path: "/francais-de-l-etranger", priority: 0.9, changeFrequency: "weekly", lastMod: new Date("2026-07-10") },

  // ── PROGRAMME PAR CLASSE (moteur SEO n°2 : les compétences des banques
  //    exposées en texte, façon pages « skills » d'IXL) ──────────────────────
  /* ⛔ CETTE LISTE NE S'ÉCRIT PLUS À LA MAIN (29/08/2026). Elle nommait douze
     classes quand `PROGRAMME_CLASSES` en compte quatorze : « premiere » (la 1re
     SANS spé maths) et « stmg » manquaient. Leurs pages répondaient, et leurs
     pages de NOTION étaient déclarées plus bas — 57 et 86 — mais la page de
     classe qui les chapeaute, non. On annonçait les enfants sans le parent.
     ⚠️ C'EST LA TROISIÈME FOIS : les évaluations nationales livrées le 08 et
     déclarées le 14, les quarante fiches routées sans être au sitemap avant le
     26. Chaque fois, une liste recopiée à la main à côté d'un registre qui
     savait déjà. Une classe entre maintenant au sitemap le jour où elle entre
     dans `PROGRAMME_CLASSES`, sans que personne ait à y penser. */
  ...PROGRAMME_CLASSES.map((c) => (
    { path: `/programme/${c.slug}`, priority: 0.9, changeFrequency: "monthly" as const, lastMod: new Date("2026-07-11") }
  )),
  // ⛔⛔ `/espace-ecoles` EST RETIRÉE DU SITEMAP LE 29/08/2026 — décision de
  // Frédéric : « je ne vends plus aux établissements, c'est du pénal ». Elle y
  // était en priorité 0,95, la plus haute du fichier après l'accueil : c'était
  // la page qu'on poussait le plus fort à indexer.
  // ✅ ET LA PAGE EST SUPPRIMÉE LE 31/08/2026, avec /offre-pilote et
  // /periode-essai — 301 vers /espace-profs (voir `next.config.ts`). Le motif
  // n'est pas commercial : « on n'a pas le droit de vendre à un établissement
  // en tant que contractuel en CDI ».
  // ⭐ CE QUE CES DEUX JOURS ONT MESURÉ, et c'est la note à garder : entre le
  // 29 et le 31, la page a continué de répondre en 200 avec son prix et ses
  // deux boutons commerciaux. Sortir une adresse d'ici ne ferme RIEN — le
  // sitemap ne fait que proposer un crawl. Une page se ferme par une
  // redirection, une 410 ou un `noindex`, jamais par une ligne en moins.
  { path: "/espace-eleves",   priority: 0.85, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/espace-parents",  priority: 0.8,  changeFrequency: "monthly", lastMod: LASTMOD_CORE },

  // ── AUTH (public) ──────────────────────────────────────────────────────────
  // ⚠️ 21/08 : c'est `/auth/signin` qui est déclarée, pas `/auth/signin-eleve`.
  // Cette dernière ne contient qu'un `redirect()` vers la première — le site
  // annonçait donc à Google une adresse qui n'affiche rien, et qui menait de
  // surcroît à une page alors en `noindex`. Une redirection ne se met pas au
  // sitemap : on y met sa destination.
  { path: "/auth/signin", priority: 0.8, changeFrequency: "monthly", lastMod: LASTMOD_SEO_AOUT },

  // ── INSTITUTIONNEL ─────────────────────────────────────────────────────────
  { path: "/pourquoi-eleveai",  priority: 0.75, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/qui-sommes-nous",   priority: 0.7,  changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  // 0,7 → 0,85 le 21/08 : la page est devenue une destination de l'en-tête et
  // porte désormais les trois offres. Elle n'est plus une annexe.
  // ⛔⛔ /tarifs SORT DU SITEMAP LE 09/09/2026, avec /pourquoi-nos-tarifs-sont-justes
  // et /faq/faq-tarifs. Les trois passent en `noindex` le même jour, leurs liens
  // de pied de page et d'en-tête sont coupés, et le JSON-LD du layout cesse de
  // déclarer les offres. ⚠️ Les quatre gestes vont ensemble : retirer cette
  // ligne seule n'aurait RIEN éteint.
  // ⭐ LES PAGES EXISTENT TOUJOURS et répondent en 200 — « débranche, ne
  // supprime pas ». C'est un choix : la réflexion en cours (un journal éducatif
  // vendu comme tel) peut les rallumer, et `PRIX_PUBLICS` dans lib/tarifs.ts est
  // l'unique interrupteur.
  // ⭐ 22/08 — LA FORMATION CRPE ENTRE AU SITEMAP, le statut URSSAF étant réglé.
  // `weekly` et non `monthly` : les inscriptions se jouent avant le 24 octobre et
  // le nombre de places bouge. Priorité 0,8, au niveau de /tarifs et non des
  // pages institutionnelles : c'est une offre datée, pas une page de présentation.
  // ⚠️ Elle vise une requête locale et étroite — « préparation CRPE Réunion »,
  // « maths CRPE Saint-Pierre ». Ne pas espérer du volume : ce qui compte est
  // qu'un candidat de l'île qui cherche exactement ça la trouve.
  // ✅ 02/11/2026 : /tarifs revient (offres de l'ouverture, fin décembre).
  { path: "/tarifs",            priority: 0.8,  changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  // ⛔ 16/12/2026 : « on oublie CRPE » → /formation-crpe et ses deux tests sortent du
  // sitemap (voir app/formation-crpe/layout.tsx).
  { path: "/contact",           priority: 0.65, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  // 20/07 : les pages de la PHILOSOPHIE qui manquaient au sitemap (audit
  // Frédéric « qu'il n'oublie pas notre philosophie ») — la charte d'usage de
  // l'IA (la confiance), les tarifs justes (gratuit pour l'élève, jamais la
  // famille), le pilote gratuit et la presse (l'institution).
  // ⛔ /partenaires EST SORTIE LE 31/08/2026, et ne revient pas : « Partenaires
  // & sponsors » appelait au mécénat, ce que le site ne fait plus depuis qu'il
  // ne vend plus aux établissements. Elle est supprimée et redirigée (301) vers
  // /contact — voir le bloc `redirects()` de `next.config.ts`, qui raconte
  // pourquoi la sortir d'ici n'aurait PAS suffi à la désindexer.
  // ⚠️ /entreprises reste : partenariat pédagogique gratuit, c'est d'elle que
  // viennent les simulateurs (l'hôtel, la fromagerie). Ce n'est pas la même page.
  { path: "/charte",            priority: 0.7,  changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  // ⛔ /pourquoi-nos-tarifs-sont-justes retirée le 09/09/2026 — voir /tarifs.
  // ⛔ /offre-pilote a quitté le sitemap ET le site le 31/08/2026 : « Collèges
  // et lycées », 0,50 €/élève/mois, plafond 2 000 €. Elle était encore ici en
  // priorité 0,7 deux jours après la décision de ne plus vendre aux
  // établissements — personne n'avait pensé à la chercher.
  { path: "/presse",            priority: 0.6,  changeFrequency: "monthly", lastMod: LASTMOD_TARIFS },
  { path: "/entreprises",       priority: 0.6,  changeFrequency: "monthly", lastMod: new Date("2026-07-22") },
  // 11/08 : les 50 places de la bêta 2026-2027. Priorité haute pour la rentrée,
  // puis elle retombera d'elle-même quand les places seront prises.
  { path: "/devenir-beta-testeur", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-08-11") },
  // 03/11 : les profs des 8 pays — la page des réseaux sociaux et des descriptions YouTube.
  { path: "/rejoindre-l-aventure", priority: 0.8, changeFrequency: "weekly", lastMod: new Date("2026-11-03") },

  // ── BLOG INDEX ─────────────────────────────────────────────────────────────
  { path: "/blog", priority: 0.8, changeFrequency: "weekly", lastMod: LASTMOD_CORE },

  // ── FAQ ────────────────────────────────────────────────────────────────────
  { path: "/faq",                   priority: 0.6,  changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/faq/faq-professeurs",   priority: 0.55, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/faq/faq-parents",       priority: 0.55, changeFrequency: "monthly", lastMod: LASTMOD_CORE },
  { path: "/faq/faq-administration",priority: 0.5,  changeFrequency: "monthly", lastMod: LASTMOD_TARIFS },
  // ⛔ /faq/faq-tarifs retirée le 09/09/2026 — voir /tarifs. ⚠️ Rangée sous
  // /faq, elle échappe à un `grep tarifs` fait sur les chemins : c'est la page
  // de prix qu'on oublie.

  // ── LÉGAL ──────────────────────────────────────────────────────────────────
  { path: "/mentions-legales",           priority: 0.3, changeFrequency: "yearly", lastMod: LASTMOD_LEGAL },
  { path: "/politique-confidentialite",  priority: 0.3, changeFrequency: "yearly", lastMod: LASTMOD_LEGAL },
  { path: "/cgu",                        priority: 0.3, changeFrequency: "yearly", lastMod: LASTMOD_LEGAL },
  /* Les CGV n'entrent au sitemap que le jour où elles engagent : tant que rien
     ne se vend, la page se déclare elle-même en `noindex` (voir app/cgv). */
  ...(cgvEnVigueur
    ? [{ path: "/cgv", priority: 0.3, changeFrequency: "yearly" as const, lastMod: LASTMOD_LEGAL }]
    : []),
];

// ⛔ LES 62 ADRESSES À « ? » SONT PARTIES (10/08/2026).
//
// On déclarait ici une ligne par classe et par niveau — `/coach-ia/maths?classe=cp`,
// `/parcours-ia?niveau=b1`, `/coach-ia/english-maths?niveau=a1&rubrique=sports`…
// Vue de Google, chacune était un DOUBLON de la page nue : le coach est rendu
// côté client, le paramètre ne change pas une ligne de ce que le robot lit, et
// la page elle-même déclare sa canonique sans paramètre (`/coach-ia/maths`).
// On envoyait donc 62 adresses en disant, dans le même souffle, qu'aucune ne
// compte. C'est exactement ce que la Search Console range en « URL envoyée non
// sélectionnée comme canonique » — du bruit qu'on avait écrit nous-mêmes.
//
// ⭐ CE QUI COUVRE VRAIMENT LE BESOIN : les pages `/programme/<classe>`, une par
// classe de la GS à la Terminale, avec les compétences EN TEXTE. Un moteur peut les
// lire ; elles renvoient au coach. Le travail par classe se fait là, pas ici.
//
// ⚠️ Les adresses continuent de MARCHER — un lien partagé, un favori, le
// bouton d'une carte : rien n'est cassé. On cesse seulement de les déclarer.
// Les 9 pages nues (`/coach-ia/maths`, `/parcours-ia`, …) restent dans ROUTES.

/* ─── ⭐ 26/08/2026 — LES FICHES SE GÉNÈRENT, ELLES NE S'ÉCRIVENT PLUS ────────
   Frédéric : « et ça se mettra à jour même si on crée de nouvelles fiches ? »
   Jusqu'ici : non. Les 145 adresses de fiches et les 12 sommaires de niveau
   étaient écrits ici À LA MAIN, une ligne chacun. Une fiche ajoutée au registre
   s'affichait partout sur le site — son sommaire de niveau, son sommaire de
   matière, le badge « Fiche » du coach — mais restait INVISIBLE POUR GOOGLE
   tant que personne ne venait ajouter sa ligne dans ce fichier.

   ✅ MESURÉ AVANT DE TOUCHER : les deux listes étaient à 145 contre 145, zéro
   écart dans les deux sens. Rien n'avait été oublié — c'était de la discipline,
   pas un mécanisme. On remplace la discipline par le mécanisme.

   Même patron que `jeuxCartesRoutes` juste en dessous, et même promesse : une
   ligne au registre, et la fiche est sur le site ET au sitemap.

   ⛔ CE QUI RESTE ÉCRIT À LA MAIN DANS ROUTES, ET DOIT Y RESTER : les quatre
   portes (/fiches-cours et les trois sommaires de matière) et /fiches-cours/ia/
   livre. Ce ne sont pas des entrées du registre — les générer d'ici les ferait
   disparaître le jour où une matière n'aurait plus de fiche.

   ⚠️ LES VIDÉOS SUIVENT. `VIDEOS_FICHES` est indexé par chemin, et ces routes
   passent par le même `.map()` que ROUTES : les 13 fiches de 6ᵉ qui portent une
   vidéo gardent leur balise vidéo. Vérifié, pas supposé. */
const LASTMOD_PAR_MATIERE: Record<string, Date> = {
  maths: LASTMOD_FICHES,
  francais: LASTMOD_FICHES_FR,
  ia: LASTMOD_FICHES_IA,
};

const clesFiches = Object.keys(FICHES_REGISTRE);

// Une entrée par fiche : /fiches-cours/<matiere>/<niveau>/<notion>
const fichesRoutes: RouteConfig[] = clesFiches.map((cle) => ({
  path: `/fiches-cours/${cle}`,
  priority: 0.85,
  changeFrequency: "weekly" as const,
  lastMod: LASTMOD_PAR_MATIERE[cle.split("/")[0]] ?? LASTMOD_FICHES,
}));

/* ⭐ LES FICHES D'EXERCICES (15/09/2026) — même mécanisme que les fiches de
   cours juste au-dessus : une ligne au registre, et la page est ici. La
   première est l'exponentielle de 1re spé, écrite pour un élève moyen qui
   veut « vidéo et exercices corrigés » plutôt que le cours entier.
   ⚠️ Son PDF n'a pas besoin d'une ligne : `build-fiches-pdf.ts` le range dans
   le même manifeste que les autres, `pdfRoutes` le déclare. */
const LASTMOD_FICHES_EXERCICES = new Date("2026-09-15");

const fichesExercicesRoutes: RouteConfig[] = Object.keys(FICHES_EXERCICES_REGISTRE).map(
  (cle) => ({
    path: `/fiches-exercices/${cle}`,
    priority: 0.85,
    changeFrequency: "weekly" as const,
    lastMod: LASTMOD_FICHES_EXERCICES,
  }),
);

/* Un sommaire par NIVEAU réellement peuplé — une classe en maths et en
   français, un domaine Pix en IA (voir SommaireClasse). Déduit des clés, donc
   il apparaît le jour où la première fiche du niveau entre au registre, et pas
   avant : `SommaireClasse` rend un 404 sur un niveau vide, et un 404 au
   sitemap est un défaut qu'on se refuse. C'est aussi pourquoi la 3ᵉ n'y est
   pas — elle est éteinte, elle n'a aucune fiche. */
const niveauxRoutes: RouteConfig[] = [
  ...new Set(clesFiches.map((cle) => cle.split("/").slice(0, 2).join("/"))),
].map((mn) => ({
  path: `/fiches-cours/${mn}`,
  priority: 0.85,
  changeFrequency: "weekly" as const,
  lastMod: LASTMOD_FICHES_CLASSE,
}));

/* ─── ⭐ 26/08/2026 — L'ÉTAGE DE LA NOTION, MÊME GÉNÉRATEUR QUE LES PAGES ────
   Frédéric : « il faut créer un moteur classe / matière / notion / libellé
   micro et coach ou parcours ou fiches de cours ». Le voici — et c'est LA MÊME
   fonction qui nourrit `generateStaticParams` de la route : une seule liste,
   deux sorties, jamais de décalage entre ce qui existe et ce qui est déclaré.

   ⛔ ET PAS UNE LIGNE POUR UNE NOTION QUI A SA FICHE. `listerNotionsAvecPage`
   les écarte : leur page de programme REDIRIGE vers la fiche, et déclarer une
   redirection au sitemap est exactement ce qu'on a retiré le 10/08. Les 608
   adresses restent toutes ACCESSIBLES — 481 servent leur page, 127 conduisent à
   leur fiche — mais on n'en déclare que celles qui ont un contenu propre.
   ✅ Le jour où une fiche est écrite, sa notion sort d'ici toute seule, et la
   fiche y est déjà. Rien à retirer à la main.

   ⚠️ CE N'EST PAS LE RETOUR DES ADRESSES À « ? ». Celles-là ne changeaient rien
   à ce que le robot lisait ; ces pages-ci portent chacune ses libellés de
   micro-compétences en texte rendu côté serveur, et leur propre canonique. */
const LASTMOD_NOTIONS = new Date("2026-08-26");

const notionsRoutes: RouteConfig[] = listerNotionsAvecPage().map((n) => ({
  path: `/programme/${n.classeSlug}/${n.matiere}/${n.notionSlug}`,
  priority: 0.7,
  changeFrequency: "monthly" as const,
  lastMod: LASTMOD_NOTIONS,
}));

/* ⭐ LES DIX NIVEAUX HORS CLASSE (29/08/2026) — anglais et espagnol A1→B2, IA
   collège et lycée. Frédéric : « on peut faire un moteur qui index les notions
   comme dans coach-maths », après avoir vu que /coach-ia/english-maths n'offre
   rien à indexer (144 caractères servis à un robot, tout le reste rendu côté
   client).

   ⛔ LE NIVEAU, PAS LA NOTION, et c'est la seule différence avec l'étage du
   dessus. En maths une notion porte dix à vingt micros ; en anglais « Digits »
   en porte trois. Soixante-dix pages de trois lignes seraient soixante-dix
   pages minces — la règle qui écarte déjà les notions sans micro, un cran plus
   haut. `anglais/a1` réunit 19 notions et 57 compétences, et c'est aussi ce
   qu'on tape.

   ⚠️ MÊME PRINCIPE QUE PARTOUT AILLEURS ICI : la liste vient de
   `listerNiveauxHorsClasse()`, la même fonction qui nourrit les
   `generateStaticParams` des trois routes. Un niveau ajouté à une banque entre
   au sitemap sans que personne y pense — et un niveau dont la banque serait
   vide n'y entre pas, la fonction ne rendant que les couples qui répondent. */
const niveauxHorsClasseRoutes: RouteConfig[] = listerNiveauxHorsClasse().map(
  ({ matiere, niveau }) => ({
    path: `/programme/${matiere}/${niveau}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
    lastMod: new Date("2026-08-29"),
  })
);

// Jeu « Qui suis-je ? » — un paquet par classe, généré depuis les classes qui ont
// du contenu (GS-CP → Terminale au fur et à mesure). Toute nouvelle classe s'ajoute
// ici automatiquement, sans toucher ce fichier.
const jeuxCartesRoutes: RouteConfig[] = NIVEAUX.filter(
  (n) => motsDeLaClasse(n.slug).length > 0
).map((n) => ({
  path: `/qui-suis-je-a-imprimer/${n.slug}`,
  priority: 0.85,
  changeFrequency: "weekly" as const,
  lastMod: LASTMOD_JEUX,
}));

// Fiches d'écriture — une page par lettre, générée depuis le registre.
// ⛔ NE JAMAIS LES ÉCRIRE EN DUR : il y en aura vingt-six, puis les majuscules,
// les chiffres, les nombres. Une liste recopiée à la main devient fausse à la
// première lettre ajoutée, et une entrée de sitemap qui pointe vers une page
// absente coûte plus cher qu'une page non déclarée.
const famillesEcritureRoutes: RouteConfig[] = FAMILLES_ECRITURE
  .filter((f) => f.ouverte)
  .map((f) => ({
    path: `/fiches-ecriture/${f.slug}`,
    priority: 0.85,
    changeFrequency: "weekly" as const,
    lastMod: LASTMOD_974,
  }));

const fichesEcritureRoutes: RouteConfig[] = FICHES_ECRITURE.map((f) => ({
  path: `/fiches-ecriture/${f.famille}/${f.slug}`,
  priority: 0.85,
  changeFrequency: "monthly" as const,
  lastMod: new Date("2026-09-03"),
}));

// Vidéos YouTube publiées (chaîne EleveAI), rattachées à la fiche de leur notion
// pour un sitemap vidéo Google (SEO). Miroir léger de notion_ressources : on
// ajoute une ligne par vidéo publiée (clé = chemin de la fiche).
//
// ⭐ `ajoutee` (20/09/2026) — LE JOUR OÙ LA VIDÉO EST ARRIVÉE SUR LA PAGE.
// Les fiches de maths partagent une seule date (`LASTMOD_FICHES`, juillet) : une
// fiche qui gagne sa vidéo en septembre restait donc annoncée comme inchangée
// depuis l'été, et Google n'avait aucune raison de repasser lire la balise
// vidéo. Quand `ajoutee` est plus récente que la date de la route, c'est elle
// que le sitemap publie (voir le `.map()` de `sitemap()`). ⚠️ Seulement pour la
// page qui a VRAIMENT changé : on ne rajeunit pas deux cents fiches pour onze.
type VideoSitemap = { id: string; title: string; description: string; ajoutee?: string };
const echapperXml = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const VIDEOS_FICHES: Record<string, VideoSitemap[]> = {
  // La machine du barrage porte ses DEUX vidéos : l'épisode « en vrai » et le
  // film d'animation du principe (20/07) — le schéma animé, sans son, à lire.
  // La salle de sport porte son Short (24/07) : l'effort et les protéines.
  "/simulateur-energie": [
    {
      id: "XdBT05f9_F0",
      title:
        "1 minute à fond = même pas un carré de chocolat ?! — l'effort et les protéines, La Réunion",
      description:
        "250 watts pendant une minute sur le rameur : 15 000 joules, soit 3,6 kcal — même pas un sixième de carré de chocolat. Le rendement musculaire de 25 % explique pourquoi le corps brûle 4 fois plus, et pourquoi tu as chaud. Puis la récup : les protéines de l'assiette.",
    },
  ],
  "/simulateur-barrage": [
    {
      id: "oyjfPzC4sKY",
      title: "Le barrage de Takamaka : l'eau qui allume l'île — EleveAI",
      description:
        "L'eau tombe de 500 m dans les gorges de Takamaka et éclaire 48 000 familles — puis ressort intacte vers la rivière. Les maths du barrage, en vrai, à La Réunion.",
    },
    {
      id: "yHCtKaj8TPw",
      title:
        "Film d'animation - Le barrage de Takamaka : l'eau tombe, l'île s'allume (schéma animé)",
      description:
        "Le principe du barrage animé étape par étape : la vanne, la conduite forcée, la turbine, le générateur, les lignes à haute tension — et le défi : 8 × 5 × 500 = 20 000 kW.",
    },
  ],
  "/fiches-cours/maths/6e/entier-calcul-pose": [
    {
      id: "Y3gFecuyBTQ",
      title: "Le calcul posé — Maths 6e — EleveAI",
      description:
        "Poser et calculer une addition, une soustraction, une multiplication et une division, pas à pas et sans calculatrice (6e).",
    },
  ],
  "/fiches-cours/maths/6e/entier-nombre": [
    {
      // 01/10/2026 : la version PARLÉE remplace la muette d'août (8DFgt3TCoH8).
      id: "Zx0Ow1AWVI4",
      title: "Comprendre les nombres entiers en 4 minutes — Maths 6e",
      description:
        "Dans 4 273, le 2 vaut 200 : c'est la place qui compte. Le tableau de numération, le zéro qui garde la place, comparer et encadrer les nombres entiers (6e).",
    },
  ],
  "/fiches-cours/maths/6e/decimal-nombre": [
    {
      // 01/10/2026 : la version PARLÉE remplace la muette de juillet (hiFUDrIMZrU).
      id: "hv_ZFkFVk00",
      title: "Tout comprendre sur les nombres décimaux — Maths 6e",
      description:
        "D'où viennent les nombres décimaux : on coupe l'unité en 10, puis encore en 10. Les rangs après la virgule, comparer, arrondir, encadrer et intercaler (6e).",
    },
  ],
  "/fiches-cours/maths/6e/decimal-calcul": [
    {
      // 04/10/2026 : la vidéo PARLÉE du calcul avec les décimaux.
      id: "QFQsyW-CXw8",
      title: "Calculer avec les nombres décimaux — Maths 6e",
      description:
        "Additionner et soustraire virgule sous virgule, multiplier en oubliant puis en remettant la virgule, multiplier par 0,1, partager un nombre décimal (6e).",
      ajoutee: "2026-10-04",
    },
  ],
  "/fiches-cours/maths/6e/demi-droite-graduee": [
    {
      // 05/10/2026 : la vidéo PARLÉE de la demi-droite graduée.
      id: "975J99l0A8w",
      title: "La demi-droite graduée : lire, placer, graduer — Maths 6e",
      description:
        "L'origine, le pas, lire une abscisse, placer un nombre décimal et une fraction sur une demi-droite graduée, graduer un segment (6e).",
      ajoutee: "2026-10-05",
    },
  ],
  "/fiches-cours/maths/4e/litteral-factorisation": [
    {
      // 12/10/2026 : factoriser, le chemin retour du développement (4e, identités en 3e).
      id: "x2n_wQ9d0AY",
      title: "Factoriser : le chemin retour du développement — Maths 4e et 3e",
      description:
        "Repérer un facteur commun, factoriser 6x + 15 et x² + 4x, vérifier en développant, puis les identités remarquables à l'envers en 3e (4e, 3e).",
      ajoutee: "2026-10-12",
    },
  ],
  "/fiches-exercices/maths/seconde/expressions-litterales-2de": [
    {
      // 12/10/2026 : isoler une lettre dans une formule (2de, 1re, STMG).
      id: "j-vrDltO9vA",
      title: "Une formule = 3 formules : isoler une lettre — Maths 2de, 1re, STMG",
      description:
        "d = v × t contient trois formules : isoler une lettre en défaisant les opérations des deux côtés, le piège v = d × t démasqué par les unités, isoler en deux étapes (seconde, 1re, STMG).",
      ajoutee: "2026-10-12",
    },
  ],
  "/fiches-exercices/maths/seconde/analyse-graphique-2de": [
    {
      // 12/10/2026 : la paysage de la notion « Analyse graphique » (une nuit au
      // Piton des Neiges). Pas de fiche de cours dédiée : elle va sur la feuille.
      id: "YpVjGHxNKZI",
      title: "Analyse graphique : image, antécédents, tableaux, inéquations — Maths seconde",
      description:
        "Lire une image et des antécédents, résoudre graphiquement T(t) = 0 et T(t) < 0, dresser le tableau de signes et le tableau de variations sur la courbe de la température d'une nuit au sommet du Piton des Neiges (seconde).",
      ajoutee: "2026-10-12",
    },
  ],
  "/fiches-exercices/maths/premiere-spe/analyse-graphique-1s": [
    {
      // 12/10/2026 : la paysage de seconde, servie en RÉVISION sur la feuille
      // de première spé (même notion, même lecture de courbe).
      id: "YpVjGHxNKZI",
      title: "Analyse graphique : image, antécédents, tableaux, inéquations — Maths seconde",
      description:
        "Lire une image et des antécédents, résoudre graphiquement une équation et une inéquation, dresser le tableau de signes et le tableau de variations sur une courbe : la révision de la lecture graphique avant la dérivation (première spé).",
      ajoutee: "2026-10-12",
    },
  ],
  "/fiches-exercices/maths/terminale-spe/continuite-tvi": [
    {
      // 11/10/2026 : la première paysage de terminale spé. Pas de fiche de cours
      // de terminale : la vidéo se rattache à la feuille d'exercices.
      id: "GWVlbZyiME4",
      title: "Le théorème des valeurs intermédiaires (TVI) — Maths terminale",
      description:
        "Continuité, théorème des valeurs intermédiaires, unicité par la stricte monotonie, encadrer la solution de x³ + x − 1 = 0 et rédiger comme au bac (terminale spé).",
      ajoutee: "2026-10-11",
    },
  ],
  "/fiches-cours/maths/3e/trigo-trigonometrie": [
    {
      // 11/10/2026 : la vidéo PARLÉE de la trigonométrie (3e), suite du cosinus de 4e.
      id: "H7Ow0W3NKCM",
      title: "Trigonométrie : sinus, cosinus, tangente — Maths 3e",
      description:
        "Opposé, adjacent, hypoténuse, les trois rapports CAH SOH TOA, choisir le bon selon les côtés en jeu, calculer une longueur et un angle, la hauteur d'un arbre avec la tangente (maths 3e).",
      ajoutee: "2026-10-11",
    },
  ],
  "/fiches-cours/maths/3e/pythagore-theoreme": [
    {
      // 13/10/2026 : en 3e comme en 4e (Frédéric, « idem »), l'épisode 1 porte la notion.
      id: "TBM5bum-xj4",
      title: "L'hypoténuse : le plus long côté, sans rien mesurer — Pythagore, épisode 1 · Maths 4e",
      description:
        "L'angle droit et son petit carré, l'hypoténuse en face de l'angle droit et toujours le plus long côté, la méthode du côté sans la lettre, le triangle tourné : la révision de Pythagore pour la 3e.",
      ajoutee: "2026-10-13",
    },
  ],
  "/fiches-exercices/maths/3e/pythagore-theoreme": [
    {
      id: "TBM5bum-xj4",
      title: "L'hypoténuse : le plus long côté, sans rien mesurer — Pythagore, épisode 1 · Maths 4e",
      description:
        "Repérer l'angle droit, trouver l'hypoténuse en face, même dans un triangle tourné : la vidéo de la feuille d'exercices de Pythagore (maths 3e).",
      ajoutee: "2026-10-13",
    },
  ],
  "/fiches-cours/maths/4e/pythagore-theoreme": [
    {
      // 12/10/2026 : Pythagore, épisode 1 (l'hypoténuse), 4e ; une paysage par micro.
      id: "TBM5bum-xj4",
      title: "L'hypoténuse : le plus long côté, sans rien mesurer — Pythagore, épisode 1 · Maths 4e",
      description:
        "L'angle droit et son petit carré, l'hypoténuse en face de l'angle droit et toujours le plus long côté, la méthode du côté sans la lettre, le triangle tourné, pas d'angle droit pas d'hypoténuse (maths 4e).",
      ajoutee: "2026-10-12",
    },
  ],
  "/fiches-exercices/maths/4e/pythagore-theoreme": [
    {
      id: "TBM5bum-xj4",
      title: "L'hypoténuse : le plus long côté, sans rien mesurer — Pythagore, épisode 1 · Maths 4e",
      description:
        "Repérer l'angle droit, trouver l'hypoténuse en face, même dans un triangle tourné : la vidéo de la feuille d'exercices de Pythagore (maths 4e).",
      ajoutee: "2026-10-12",
    },
  ],
  "/fiches-cours/maths/4e/trigo-cosinus": [
    {
      // 11/10/2026 : la vidéo PARLÉE du cosinus (4e).
      id: "MG0rSH1IZlM",
      title: "Le cosinus d'un angle aigu — Maths 4e",
      description:
        "Côté adjacent et hypoténuse, cos = adjacent ÷ hypoténuse, un cosinus toujours entre 0 et 1, calculer une longueur puis un angle avec la touche cos⁻¹ (maths 4e).",
      ajoutee: "2026-10-11",
    },
  ],
  "/fiches-cours/maths/5e/litteral-calcul": [
    {
      // 09/10/2026 : la vidéo PARLÉE du calcul littéral (5e, reprise en 4e).
      id: "c8ScGIErxJM",
      title: "Le calcul littéral — Maths 5e",
      description:
        "Une lettre, c'est un nombre : traduire une phrase, remplacer la lettre, réduire (3x + 2 ne fait pas 5x), tester une égalité, développer 3(x + 2) (5e).",
      ajoutee: "2026-10-09",
    },
  ],
  "/fiches-cours/maths/5e/volume-solide": [
    {
      // 13/10/2026 : « Les maths en vrai », l'eau à La Réunion (1 mm de pluie sur 1 m² = 1 L).
      id: "S3sz_p8PC3s",
      title: "Pourquoi la rivière est à sec à La Réunion ? Les maths de l'eau — 5e",
      description:
        "1 mm de pluie sur 1 m², c'est 1 litre : Saint-Benoît reçoit 5 fois plus de pluie que Saint-Pierre, 62 % de l'eau arrive au robinet, et un récupérateur d'eau de pluie en défi (maths 5e).",
      ajoutee: "2026-10-13",
    },
  ],
  "/fiches-cours/maths/5e/relatif-nombre": [
    {
      // 08/10/2026 : la première vidéo PARLÉE de 5e, les nombres relatifs.
      id: "rhmbSQdLjXw",
      title: "Les nombres relatifs — Maths 5e",
      description:
        "Lire un nombre relatif, le placer sur une droite graduée, comparer deux relatifs (le piège −7 et −4), l'opposé et la distance à zéro (5e).",
      ajoutee: "2026-10-08",
    },
  ],
  "/fiches-cours/maths/6e/fraction-calcul": [
    {
      // 05/10/2026 : la vidéo PARLÉE du calcul avec les fractions.
      id: "RYwm7UYg9zk",
      title: "Calculer avec les fractions — Maths 6e",
      description:
        "Prendre une fraction d'un nombre, additionner et soustraire des fractions, le piège 1/2 + 1/3, multiplier une fraction par un entier (6e).",
      ajoutee: "2026-10-05",
    },
  ],
  "/fiches-cours/maths/4e/prop-ratio": [
    {
      // 02/10/2026 : la première vidéo PARLÉE de 4e, née avec la fiche.
      id: "9hMxwfwLIGE",
      title: "Tout comprendre sur les ratios — Maths 4e",
      description:
        "Un ratio, c'est tant contre tant : simplifier comme une fraction, a/2 = b/3 et la valeur d'une part, le ratio à trois nombres, partager 84 € selon 1 : 2 : 4 (4e).",
      ajoutee: "2026-10-02",
    },
  ],
  "/fiches-cours/maths/4e/prop-pourcentages": [
    {
      // 03/10/2026 : la vidéo PARLÉE des pourcentages de 4e (calcul mental
      // « tout part de 10 % », coefficient, piège − 20 % / + 20 %).
      id: "4aBnDf5iXTA",
      title: "Tout comprendre sur les pourcentages — Maths 4e",
      description:
        "De tête, tout part de 10 % ; retrouver un pourcentage ; le coefficient multiplicateur ; le pourcentage d'évolution ; et pourquoi − 20 % puis + 20 % ne ramène pas au départ (4e).",
      ajoutee: "2026-10-03",
    },
  ],
  "/fiches-cours/maths/4e/prop-proportionnalite": [
    {
      // 04/10/2026 : la vidéo PARLÉE de la proportionnalité de 4e (le bowling
      // proportionnel contre le taxi, le graphique, le produit en croix, y = 7 × x).
      id: "ORVPvsNFTpY",
      title: "Tout comprendre sur la proportionnalité — Maths 4e",
      description:
        "Reconnaître la proportionnalité dans un tableau et sur un graphique, le coefficient, le passage à l'unité, le produit en croix et ses pièges, puis écrire la relation y = 7 × x (4e).",
      ajoutee: "2026-10-04",
    },
  ],
  "/fiches-cours/maths/6e/fraction-nombre": [
    {
      id: "KT6rurM3Q3E",
      title: "Les fractions — Maths 6e — EleveAI",
      description:
        "Lire, représenter, comparer une fraction et calculer la fraction d'une quantité : disque, barres et comparaison dessinés pas à pas (6e).",
    },
  ],
  "/fiches-cours/maths/6e/prop-proportionnalite": [
    {
      id: "a2zNZzxuo4M",
      title: "La proportionnalité — Maths 6e — EleveAI",
      description:
        "Reconnaître une situation proportionnelle, le coefficient et le passage par l'unité, avec le tableau de proportionnalité dessiné pas à pas (6e).",
    },
  ],
  "/fiches-cours/maths/6e/pourcentage-nombre": [
    {
      id: "pAPkXW4EDsU",
      title: "Les pourcentages — Maths 6e — EleveAI",
      description:
        "Comprendre un pourcentage comme une fraction sur 100, calculer le pourcentage d'une quantité et passer de fraction à décimal à pourcentage, montré pas à pas (6e).",
    },
  ],
  "/fiches-cours/maths/6e/entier-calcul-mental": [
    {
      id: "fi-Xs0v2FoY",
      title: "Le calcul mental — Maths 6e — EleveAI",
      description:
        "Calculer de tête sans calculatrice : passer par la dizaine, arrondir puis corriger, multiplier par 5, la table à l'envers — montré pas à pas sur la droite graduée (6e).",
    },
  ],
  "/fiches-cours/maths/6e/aire-longueur": [
    {
      id: "rRCG7MQtq3I",
      title: "Les longueurs — Maths 6e — EleveAI",
      description:
        "Mesurer avec une règle graduée, convertir avec le tableau des unités (km au mm) et comparer deux longueurs dans la même unité, pas à pas (6e).",
    },
    {
      // 18/10/2026 : Grand Raid, Diagonale des Fous — marches de 25 cm, 1000 m de montée.
      id: "OudqIW-RaaA",
      title: "Grand Raid, Diagonale des Fous : combien de marches pour monter 1000 m ? Convertir des longueurs — 6e",
      description:
        "Une marche fait 25 cm : combien de marches pour 1000 m de dénivelé positif ? Le piège 1000 ÷ 25 = 40, la même unité d'abord, 4 marches par mètre, le tableau de conversion et la vérification (maths 6e).",
      ajoutee: "2026-10-18",
    },
  ],
  "/fiches-cours/maths/6e/aire-perimetre": [
    {
      id: "1CYtvWeV3RM",
      title: "Les périmètres — Maths 6e — EleveAI",
      description:
        "Le périmètre = la longueur du tour : carré (4 × c), rectangle (2 × (L + l)) et figure quelconque, tracés et calculés pas à pas (6e).",
    },
  ],
  "/fiches-cours/maths/6e/aire-surface": [
    {
      id: "8ouss9DNzN0",
      title: "Les aires — Maths 6e — EleveAI",
      description:
        "L'aire = la surface : compter les carreaux, rectangle L × l, carré c × c et figure en L découpée, remplis carreau par carreau (6e).",
    },
  ],
  "/fiches-cours/maths/6e/volume-solide": [
    {
      id: "owc59Ln0k8s",
      title: "Les volumes — Maths 6e — EleveAI",
      description:
        "Le volume = la place dans l'espace : le cube unité (1 cm³), compter les cubes couche par couche et remplir une boîte (L × l × h), en vraies images 3D (6e).",
    },
  ],
  "/fiches-cours/maths/6e/angle-mesure": [
    {
      id: "46FnrLZLWZo",
      title: "Les angles — Maths 6e — EleveAI",
      description:
        "Un angle = un sommet et deux côtés : la famille aigu, droit, obtus, plat, et la mesure au rapporteur montrée pas à pas (6e).",
    },
  ],
  "/fiches-cours/maths/6e/triangle-figure": [
    {
      id: "MLrzaU8B0Og",
      title: "Les triangles — Maths 6e — EleveAI",
      description:
        "Nommer le triangle ABC, reconnaître sa nature (côtés et angles), la règle des 180° et l'inégalité triangulaire, dessinés pas à pas (6e).",
    },
  ],

  // ⭐ 20/09/2026 — LES LEÇONS DE SECONDE ET DE 1re SPÉ REJOIGNENT LEUR FICHE.
  // Elles étaient sur la chaîne depuis des jours et sur aucune page du site :
  // `notion_ressources` ne portait que les treize vidéos de 6e. Les quinze
  // lignes ajoutées en base le 20/09 ont ici leur miroir — même clé (le chemin
  // de la fiche), même ordre des parties que la route /api/notion-videos.
  // ⚠️ Une vidéo = UNE page au sitemap, celle de sa fiche de cours : treize
  // balises sur onze pages, pour quinze lignes en base. La feuille d'exercices de
  // la même notion l'affiche aussi, comme la fiche voisine (l'exponentielle
  // 3/3, les fractions en 4e) — mais la déclarer deux fois ferait choisir
  // Google à notre place.
  "/fiches-cours/maths/seconde/racine-carree-2de": [
    {
      id: "zl61iG90AGM",
      title: "La racine carrée — Maths seconde — EleveAI",
      description:
        "√9 + √16 = 7, et non 5 : la racine traverse les produits, elle butte sur les sommes. Carrés parfaits, racine d'un carré, simplifier en sortant le carré caché (seconde).",
      ajoutee: "2026-09-20",
    },
  ],
  // ⭐ 21/09/2026 : les leçons « pour faire le lien » du bloc Nombres et calculs.
  "/fiches-cours/maths/seconde/reels-intervalles": [
    {
      id: "Fmg5FNKY-Zs",
      title: "Valeur absolue et intervalles — Maths seconde — EleveAI",
      description:
        "|x + 5|, c'est la distance à 5 ou à −5 ? Les ensembles de nombres, les crochets qui disent « compris » ou « exclu », et la valeur absolue qui est une distance : tout se lit sur la droite graduée (seconde).",
      ajoutee: "2026-09-21",
    },
    {
      // 04/10/2026 : « Les bases » n'a pas de classe — « Symboles et notations »
      // se rattache ici, la fiche qui porte déjà ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ, ∈ et |x|.
      id: "8hfB2Qj3TP8",
      title: "Symboles et notations en maths : ∀, ∃, ∈, ⇒, Σ… les lire comme une phrase",
      description:
        "∀ n ∈ ℕ, Σ k = n(n+1)/2 : une phrase en français écrite en raccourci. Les ensembles de nombres, appartient et inclus dans, pour tout et il existe, implique et équivaut à (l'erreur de la réciproque), sigma et la valeur absolue — avec un récapitulatif à garder.",
      ajoutee: "2026-10-04",
    },
  ],
  "/fiches-cours/maths/seconde/developpement-factorisation-2de": [
    {
      id: "Luyg-h3m98o",
      title: "Développer et factoriser — Maths seconde — EleveAI",
      description:
        "5x² = 20x : si tu divises par x, tu perds une solution. Développer, factoriser, et pourquoi on factorise : pour résoudre une équation produit nul (seconde).",
      ajoutee: "2026-09-21",
    },
  ],
  "/fiches-cours/maths/seconde/expressions-litterales-2de": [
    {
      id: "XsfMrmyxuak",
      title: "Les expressions littérales — Maths seconde — EleveAI",
      description:
        "Ça marche pour 1, 2 et 3 : c'est prouvé ? Non. Traduire, réduire, remplacer un nombre négatif, retourner une formule, et la différence entre réfuter avec un exemple et prouver avec une lettre (seconde).",
      ajoutee: "2026-09-21",
    },
  ],
  "/fiches-cours/maths/seconde/equations-inequations-1er-degre": [
    {
      id: "O8xsaf2bwNc",
      title: "Équations et inéquations — Maths seconde — EleveAI",
      description:
        "−2x > 6 : x est-il plus grand que −3 ? Les mêmes gestes des deux côtés, sauf un : diviser par un nombre négatif retourne le sens de l'inégalité. Résoudre, écrire en intervalle, mettre en équation (seconde).",
      ajoutee: "2026-09-21",
    },
  ],
  "/fiches-cours/maths/seconde/arithmetique-entiers": [
    {
      id: "ZZiXPXBTXIQ",
      title: "Multiples, diviseurs, pair et impair — Maths seconde — EleveAI",
      description:
        "119 a l'air premier, et pourtant 119 = 7 × 17. Diviseurs, pair et impair, nombres premiers, décomposition, fractions irréductibles : tout se justifie par une égalité (seconde).",
      ajoutee: "2026-09-21",
    },
  ],
  "/fiches-cours/maths/seconde/repere-coordonnees": [
    {
      id: "ptquQWJrtuE",
      title: "Repère et coordonnées — Maths seconde — EleveAI",
      description:
        "Le milieu est une moyenne, la distance est Pythagore : lire et placer un point, et prouver un parallélogramme sans rien mesurer, dans un repère orthonormé (seconde).",
      ajoutee: "2026-09-20",
    },
  ],
  "/fiches-cours/maths/seconde/puissances-2de": [
    {
      id: "RpmhlenzRus",
      title: "Les puissances — Maths seconde — EleveAI",
      description:
        "Quatre règles et une seule condition, la même base : produit, quotient, parenthèse, exposant négatif, puis la notation scientifique et la question type du contrôle commun (seconde).",
      ajoutee: "2026-09-20",
    },
  ],
  "/fiches-cours/maths/seconde/identites-remarquables-2de": [
    {
      id: "VnpCwS8zDiw",
      title: "Les identités remarquables — Maths seconde — EleveAI",
      description:
        "(3 + 4)² vaut 49, et non 25 : ce qui manque, c'est le double produit. Carré d'une somme, carré d'une différence, différence de deux carrés, développer ou factoriser (seconde).",
      ajoutee: "2026-09-20",
    },
  ],
  "/fiches-cours/maths/seconde/fonctions-affines-2de": [
    {
      id: "CHS_8yj-VrA",
      title: "Pourquoi il fait 26° à Saint-Gilles et 11° au Maïdo — Les maths en vrai",
      description:
        "Quinze degrés d'écart sur une île de soixante kilomètres : −0,65 °C tous les 100 m, c'est une fonction affine, et elle se lit dans les deux sens — de l'altitude à la température, et retour.",
      ajoutee: "2026-09-20",
    },
  ],
  "/fiches-cours/maths/seconde/fonction-vocabulaire-2de": [
    {
      id: "y5Gp1bltuaw",
      title: "Les fonctions, ça sert à rien… sauf à prévoir",
      description:
        "À quoi servent les fonctions : dessiner, et surtout prévoir. Combien ? (l'exponentielle), quand ? (le logarithme), jusqu'où ? (la fonction inverse) — trois questions, trois courbes, aucun niveau requis.",
      ajoutee: "2026-09-20",
    },
  ],
  "/fiches-cours/maths/seconde/geometrie-problemes-plan": [
    {
      id: "vJXmDdHk6_A",
      title: "Comprendre toute la géométrie plane de seconde en 7 minutes",
      description:
        "Sinus, cosinus et tangente dans le triangle rectangle, la relation cos²x + sin²x = 1, le projeté orthogonal qui donne la distance à une droite ET la hauteur d'un triangle, et un maximum d'aire qui se lit sans calcul. Une pente de 12 % ne fait pas 12 degrés (seconde).",
      ajoutee: "2026-09-24",
    },
  ],
  "/fiches-cours/maths/seconde/fonctions-reference-2de": [
    {
      id: "1g53KZ3d_XM",
      title: "Les fonctions de référence — Maths seconde — EleveAI",
      description:
        "Cinq fonctions à connaître par cœur : le carré, l'inverse, la racine carrée, le cube et la valeur absolue. −1 n'a pas d'image par la racine carrée, et sur les négatifs élever au carré retourne l'ordre — −3 < −2, mais 9 > 4 (seconde).",
      ajoutee: "2026-09-23",
    },
  ],
  "/fiches-cours/maths/premiere-spe/second-degre": [
    {
      id: "OT7gGCthbAs",
      title:
        "Le second degré (1/2) : discriminant, équation et factorisation — Maths 1re spé",
      description:
        "Deux racines, une seule ou aucune : c'est le discriminant Δ qui décide. Résoudre une équation du second degré et factoriser le trinôme (1re spé, partie 1 sur 2).",
      ajoutee: "2026-09-20",
    },
    {
      id: "aIkUwVlopLE",
      title:
        "Le signe du trinôme (2/2) : tableau de signes et inéquations — Maths 1re spé",
      description:
        "Un trinôme est-il positif ou négatif ? Ça dépend d'où l'on est, et c'est encore Δ qui décide. Tableau de signes et inéquations du second degré (1re spé, partie 2 sur 2).",
      ajoutee: "2026-09-20",
    },
  ],
  "/fiches-cours/maths/premiere-spe/exponentielle": [
    {
      id: "imdxA7H3Ov8",
      title:
        "La fonction exponentielle (1/3) : définition, nombre e et règles de calcul — Maths 1re spé",
      description:
        "Une fonction égale à sa propre dérivée : plus elle est haute, plus elle monte vite. Définition, nombre e et règles de calcul (1re spé, partie 1 sur 3).",
      ajoutee: "2026-09-20",
    },
    {
      id: "9pKucQ-tYYw",
      title:
        "Résoudre avec l'exponentielle (2/3) : équations et inéquations — Maths 1re spé",
      description:
        "Résoudre une équation sans jamais calculer une seule exponentielle : équations et inéquations avec la fonction exponentielle (1re spé, partie 2 sur 3).",
      ajoutee: "2026-09-20",
    },
  ],
  // La troisième partie est l'ÉTUDE de fonction : elle a sa propre fiche.
  "/fiches-cours/maths/premiere-spe/exponentielle-etude": [
    {
      id: "uIsHrz51lEQ",
      title:
        "Dériver et étudier l'exponentielle (3/3) : dérivée, tableau de variations — Maths 1re spé",
      description:
        "Un cari sort du feu à Saint-Joseph : pourquoi ne descend-il jamais sous 25 °C ? Dériver une fonction avec exponentielle et dresser son tableau de variations (1re spé, partie 3 sur 3).",
      ajoutee: "2026-09-20",
    },
  ],
  "/fiches-cours/maths/premiere-spe/suites": [
    {
      id: "iP9bmXGlTJ0",
      title:
        "Les suites (1/2) : arithmétique, géométrique et terme général — Maths 1re spé",
      description:
        "Deux clubs ouvrent le même jour avec 250 membres : l'un gagne 30 membres par an, l'autre 12 % par an. Suite arithmétique ou géométrique, raison et terme général (1re spé, partie 1 sur 2).",
      ajoutee: "2026-09-20",
    },
  ],
  // La leçon « rouge et vert », publiée le 28/09/2026. D'abord déclarée sur la
  // feuille d'exercices faute de fiche de cours ; la fiche est née le même soir,
  // la vidéo la rejoint, comme pour les autres notions.
  "/fiches-cours/maths/premiere-spe/trigonometrie": [
    {
      id: "5E56e0CbyvQ",
      title:
        "Le cercle trigonométrique en 8 min : radian, cosinus, sinus, valeurs remarquables — Maths 1re spé",
      description:
        "Un cercle de rayon 1, un axe rouge pour le cosinus, un axe vert pour le sinus. Le radian mesure la longueur de l'arc, la droite s'enroule sur le cercle, les valeurs remarquables en une ligne, cos²x + sin²x = 1, cos(−x) = cos(x), et le signe du cosinus expliqué par le vent (1re spé).",
      ajoutee: "2026-09-28",
    },
  ],
  // « Les bases » n'a pas de classe : la leçon de fractions est rattachée à la
  // fiche de 5e (celle que la Une du 21/09 met en avant). La 4e l'affiche aussi
  // sur sa page, sans seconde déclaration ici — voir la note d'en-tête.
  "/fiches-cours/maths/5e/fraction-calcul": [
    {
      id: "mWK-Qm8bPKY",
      title: "Les fractions : la leçon complète pour ne plus se tromper",
      description:
        "1/2 + 1/3 ne fait pas 2/5. Ce qu'une fraction est vraiment, pourquoi le dénominateur n'est jamais zéro, simplifier, passer au décimal et au pourcentage, multiplier, additionner — jusqu'à la question du brevet.",
      ajoutee: "2026-09-20",
    },
  ],
  // ⭐ UN SHORT, ET POURTANT ICI (20/09/2026). « Sarah Knafo a-t-elle raison ? »
  // est la SEULE vidéo de sa fiche : sa page durable est la fiche, pas l'accueil,
  // qui ne le porte que la semaine où il fait la Une. `VIDEOS_UNE` l'écarte donc
  // de `/accueil` (voir `IDS_DES_FICHES`) — une vidéo = UNE page déclarée.
  "/fiches-cours/maths/seconde/information-chiffree-evolutions": [
    {
      id: "LaEHPPdKZHc",
      title: "Sarah Knafo a-t-elle raison ? Oui… et non : sa fiche de paie vérifiée",
      description:
        "Un salarié coûte 3 922 € et touche 2 079 € : 47 % du coût, et l'OCDE mesure 47,2 % — le chiffre est juste. Mais les mêmes euros font 89 % du net, la France est 3e sur 38 pays, et la part baisse depuis vingt ans (50,5 % en 2005). Un pourcentage ne dit rien sans son total : pour cent de quoi ?",
      ajoutee: "2026-09-20",
    },
  ],
  // ⭐ 07-08/10/2026 — TROIS LEÇONS « LES BASES », chacune sur UNE page, celle
  // qui l'affiche : la page des tables (lecteur en haut), et les fiches de cours
  // des notions où `notion_ressources` la porte (micro_id vide).
  "/tables-de-multiplication": [
    {
      id: "3ISJ48NHGd8",
      title: "Une multiplication, deux divisions : diviser avec ses tables de multiplication",
      description:
        "56 : 8 sans poser la division. 12 billes en 3 rangées de 4 : 3 × 4 = 12, donc 12 : 4 = 3 et 12 : 3 = 4. La famille de trois nombres, diviser en lisant le grand tableau, et deux pièges (4 : 12, 13 : 4).",
      ajoutee: "2026-10-07",
    },
  ],
  "/fiches-cours/maths/4e/nombre-premier": [
    {
      id: "0SMk_9elRFI",
      title: "Pourquoi 13 ne se range pas : les nombres premiers avec des billes",
      description:
        "12 billes se rangent en rectangles, 13 billes ne se rangent qu'en une seule rangée. Les diviseurs, la définition d'un nombre premier, 1 et 2, le crible d'Ératosthène jusqu'à 30, et le piège : impair ne veut pas dire premier.",
      ajoutee: "2026-10-07",
    },
  ],
  "/fiches-cours/maths/3e/entier-arithmetique": [
    {
      id: "EVkMNamCUAw",
      title: "Décomposer en facteurs premiers : les nombres premiers, briques de tous les nombres",
      description:
        "On casse 60 billes jusqu'aux nombres premiers : 60 = 2 × 2 × 3 × 5. L'arbre, un autre chemin et les mêmes briques, les divisions par 2, 3, 5, 7, les puissances, et le problème du fleuriste (60 roses, 84 tulipes, 12 bouquets).",
      ajoutee: "2026-10-08",
    },
  ],
};

// Une vidéo déjà déclarée sur sa fiche ne l'est pas une seconde fois à l'accueil.
const IDS_DES_FICHES = new Set(
  Object.values(VIDEOS_FICHES).flatMap((videos) => videos.map((v) => v.id)),
);

// ⭐ LA UNE DÉCLARE SES SHORTS (Frédéric, 20/09/2026 : « tu dois déclarer aussi à
// la Une »). La bande de l'accueil montre jusqu'à trois shorts par semaine ; ils
// n'étaient déclarés nulle part — `VIDEOS_FICHES` ne porte que des leçons.
// ⚠️ LUS DANS lib/accueil/une.ts, PAS RECOPIÉS ICI : la Une change chaque
// semaine, et une liste écrite à la main aurait une semaine de retard dès le
// second lundi. Le titre est celui du short, la description son accroche — la
// phrase que la page affiche vraiment. `/accueil` porte déjà `new Date()` comme
// date, il n'y a donc pas d'`ajoutee` à poser.
const VIDEOS_UNE: VideoSitemap[] = (UNE_COURANTE?.diapos ?? [])
  .filter((d) => !IDS_DES_FICHES.has(d.short.id))
  .map((d) => ({
    id: d.short.id,
    title: d.short.titre,
    description: d.accroche,
  }));

/* ─── ⭐ 25/10/2026 — LES PROGRAMMES FRANCOPHONES ──────────────────────────
   Frédéric : « écris le sitemap de Google pour qu'il sache qu'on fait
   programme francophone, Maroc, etc. ». Une adresse par pays proposé (Suisse
   romande, Belgique, Québec, Maroc, Sénégal, Côte d'Ivoire), puis une par
   classe qui a sa matrice (/pays/<pays>/<clé>, l'adresse canonique de la
   page ; plus de « ?classe= » depuis le 12/12/2026). Les classes grisées, sans matrice, n'y sont pas (noindex). La
   liste suit lib/programmes-pays : un pays ajouté entre seul au sitemap. */
// 08/12/2026 : les matrices reçoivent les vidéos du 22/11 au 08/12 (796 renvois) ;
// à avancer à chaque mise à jour des matrices, pour que Google repasse.
// 12/12/2026 : nouvelles adresses /pays/<pays>/<classe>.
// 25/12/2026 (Frédéric : « le sitemap doit prendre en compte ») : préscolaire de 4 pays relié le 22/12,
// et l'accueil annonce les pays (bloc « Ti Margo s'adapte à chaque pays », liens vers /pays/<pays>).
const LASTMOD_PAYS = new Date("2026-12-25");

/* ⭐ 27/10/2026 — Frédéric : « rajouter cartes-mentales maths dans sitemaps ».
   Le hub, puis une adresse par notion du coach (lib/videos/bilans-notions.json,
   la même source que le hub et les cartes : une notion ajoutée au coach entre
   seule au sitemap). */
const LASTMOD_CARTES = new Date("2026-10-27");
// 17/12/2026 : les cartes en dessins de maternelle.
const LASTMOD_CARTES_MATERNELLE = new Date("2026-12-17");
const cartesMentalesRoutes: RouteConfig[] = [
  { path: "/cartes-mentales", priority: 0.85, changeFrequency: "weekly" as const, lastMod: LASTMOD_CARTES },
  ...Object.keys(CARTES_MENTALES)
    .filter((cle) => !cle.startsWith("adulte/"))
    .map((cle) => ({
      path: `/cartes-mentales/maths/${cle}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
      lastMod: /^(ps|ms|gs)\//.test(cle) ? LASTMOD_CARTES_MATERNELLE : LASTMOD_CARTES,
    })),
];
// 12/12/2026 : /pays, la page de tous les pays (jusque-là une 404).
const paysRoutes: RouteConfig[] = [
  { path: "/pays", priority: 0.8, changeFrequency: "weekly" as const, lastMod: LASTMOD_PAYS },
  ...PAYS.flatMap((info) => [
  { path: `/pays/${info.slug}`, priority: 0.8, changeFrequency: "weekly" as const, lastMod: LASTMOD_PAYS },
  // 02/11/2026 : l'offre en FCFA (Sénégal, Côte d'Ivoire) — /offre/<pays>.
  ...(["senegal", "cote-divoire"].includes(info.slug)
    ? [{ path: `/offre/${info.slug}`, priority: 0.8, changeFrequency: "monthly" as const, lastMod: LASTMOD_PAYS }]
    : []),
  ...programmesDuPays(info.slug)
    .slice(1) // la première classe est déjà servie par /pays/<pays>
    .map((p) => ({
      path: `/pays/${info.slug}/${encodeURIComponent(p.cle)}`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
      lastMod: LASTMOD_PAYS,
    })),
]),
];

// ⭐ 19/11/2026 — LES ÉNIGMES À PROJETER, une page par notion faite. La liste
// se lit dans le registre (lib/problemes/registre.ts) : une notion ajoutée là
// entre ici toute seule. Adresse : /enigmes-maths/<classe>/<notion-avec-tirets>.
const enigmesRoutes: RouteConfig[] = listerProblemes().map((n) => ({
  path: `/enigmes-maths/${n.classe}/${n.notionId.replace(/_/g, "-")}`,
  priority: 0.7,
  changeFrequency: "monthly" as const,
  lastMod: new Date("2026-11-19"),
}));

// ⭐ 22/12/2026, Frédéric : « les vidéos seront réservées aux abonnés au bout de 10 clics,
// donc on peut les indexer sur Google ». Une ligne par vidéo de la galerie (mêmes
// exclusions que app/video/page.tsx : écriture en anglais, essais), sous son id du manifeste.
const videosRoutes: RouteConfig[] = videosDeLaGalerie()
  .filter((v) => v.vignette)
  .map((v) => ({
    path: `/video/${v.id}`,
    priority: v.short ? 0.4 : 0.6,
    changeFrequency: "monthly" as const,
    lastMod: new Date("2026-12-22"),
  }));

// 22/12/2026 : une page de vidéos par classe (/video/classe/ps … /video/classe/terminale).
const videosClassesRoutes: RouteConfig[] = CLASSES_VIDEO.map((c) => ({
  path: `/video/classe/${c.dossier}`,
  priority: 0.8,
  changeFrequency: "weekly" as const,
  lastMod: new Date("2026-12-22"),
}));

export default function sitemap(): MetadataRoute.Sitemap {
  // Routes statiques
  const staticRoutes = [
    ...ROUTES,
    ...paysRoutes,
    ...jeuxCartesRoutes,
    ...fichesRoutes,
    ...fichesExercicesRoutes,
    ...cartesMentalesRoutes,
    ...niveauxRoutes,
    ...notionsRoutes,
    ...niveauxHorsClasseRoutes,
    ...famillesEcritureRoutes,
    ...fichesEcritureRoutes,
    ...enigmesRoutes,
    ...videosClassesRoutes,
    ...videosRoutes,
  ].map((route) => {
    const videosFiche = VIDEOS_FICHES[route.path];
    const videos =
      route.path === "/accueil" && VIDEOS_UNE.length > 0
        ? [...(videosFiche ?? []), ...VIDEOS_UNE]
        : videosFiche;
    // La page est aussi récente que sa dernière vidéo — voir `ajoutee`.
    const dateRoute = route.lastMod ?? LASTMOD_CORE;
    const dateVideo = (videos ?? []).reduce<Date | null>((d, v) => {
      if (!v.ajoutee) return d;
      const a = new Date(v.ajoutee);
      return !d || a > d ? a : d;
    }, null);
    return {
      url: u(route.path),
      lastModified: dateVideo && dateVideo > dateRoute ? dateVideo : dateRoute,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(videos
        ? {
            // 13/12/2026 : Next n'échappe pas les textes des vidéos ; un « < »
            // (« −3 < −2 ») cassait tout le sitemap dans la Search Console.
            videos: videos.map((v) => ({
              title: echapperXml(v.title),
              thumbnail_loc: `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`,
              description: echapperXml(v.description),
              player_loc: `https://www.youtube.com/embed/${v.id}`,
            })),
          }
        : {}),
    };
  });

  // Articles de blog (générés dynamiquement depuis blogPosts.ts)
  const blogRoutes = getAllBlogPosts().map((post) => ({
    url: u(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // ⭐ LES PDF DES FICHES (23/08/2026) — et Google les indexe comme des
  // documents à part entière, pas comme une pièce jointe de la page.
  //
  // C'est la moitié de l'intérêt d'avoir fabriqué de vrais fichiers plutôt que
  // de laisser une boîte d'impression : chaque fiche gagne une SECONDE entrée
  // possible dans les résultats, et le nom du fichier est lui-même indexé —
  // « fractions-6e-cours-exercices-corriges.pdf ».
  //
  // ⚠️ LA LISTE SE GÉNÈRE, ELLE NE S'ÉCRIT PAS. `PDF_DISPONIBLES` est réécrit
  // par scripts/build-fiches-pdf.ts, qui relit public/fiches/. Un PDF fabriqué
  // entre donc au sitemap sans que personne ait à y penser — et un PDF supprimé
  // en sort, ce qui évite le précédent de /photo-cours (une adresse au sitemap
  // que le site demandait aux moteurs d'ignorer).
  // ⚠️ Priorité plus basse que la page : le PDF est une COMMODITÉ, la page est
  // la ressource. S'ils se concurrencent, c'est la page qu'on veut voir sortir.
  const pdfRoutes = [...PDF_DISPONIBLES].map((f) => ({
    url: u(`/fiches/${f}`),
    lastModified: LASTMOD_FICHES_PDF,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // ⭐ LES CAHIERS DE VACANCES PDF (15/12/2026) : on tape « cahier de vacances 5e PDF »,
  // et le nom du fichier est indexé. Mêmes fichiers que `PDFS` de app/cahier-vacances/page.tsx
  // (à tenir ensemble) ; corrigés plus bas : c'est le cahier qu'on veut voir sortir.
  const CAHIERS_PDF: [string, string | null][] = [
    ["noel-ulis/mon-cahier-de-noel.pdf", "noel-ulis/corrige-noel.pdf"],
    ["ps/mon-cahier-de-vacances-ps.pdf", "ps/corrige-ps.pdf"],
    ["ms/mon-cahier-de-vacances-ms.pdf", "ms/corrige-ms.pdf"],
    ["gs/mon-cahier-de-vacances-gs.pdf", "gs/corrige-gs.pdf"],
    ["cp/mon-cahier-de-vacances-cp.pdf", "cp/corrige-cp.pdf"],
    ["ce1/mon-cahier-de-vacances-ce1.pdf", "ce1/corrige-ce1.pdf"],
    ["ce2/mon-cahier-de-vacances-ce2.pdf", "ce2/corrige-ce2.pdf"],
    ["cm1/mon-cahier-de-vacances-cm1.pdf", "cm1/corrige-cm1.pdf"],
    ["cm2/mon-cahier-de-vacances-cm2.pdf", "cm2/corrige-cm2.pdf"],
    ["6e-maths/mon-cahier-de-vacances-6e.pdf", "6e-maths/corrige-6e.pdf"],
    ["5e/mon-cahier-de-vacances-5e.pdf", "5e/corrige-5e.pdf"],
    ["4e/mon-cahier-de-vacances-4e.pdf", "4e/corrige-4e.pdf"],
    ["3e/mon-cahier-de-vacances-3e.pdf", "3e/corrige-3e.pdf"],
    // 17/12 : « Maths et français », de la Petite section à la 3e.
    ...["ps", "ms", "gs", "cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e"].map((c): [string, string] => {
      const dossier = c === "6e" ? "6e-maths" : c;
      return [`${dossier}/mon-cahier-maths-francais-${c}.pdf`, `${dossier}/corrige-maths-francais-${c}.pdf`];
    }),
  ];
  const cahierPdfRoutes = CAHIERS_PDF.flatMap(([cahier, corrige]) => [
    { url: u(`/cahier-vacances/${cahier}`), lastModified: LASTMOD_CAHIERS_PDF, changeFrequency: "monthly" as const, priority: 0.7 },
    ...(corrige
      ? [{ url: u(`/cahier-vacances/${corrige}`), lastModified: LASTMOD_CAHIERS_PDF, changeFrequency: "monthly" as const, priority: 0.4 }]
      : []),
  ]);

  return [...staticRoutes, ...blogRoutes, ...pdfRoutes, ...cahierPdfRoutes];
}
