// lib/tutor-v4/questionBank/stmg/maths/probabilites-conditionnelles.bank.ts
//
// Notions : proba_conditionnelle_tableau, proba_conditionnelle_distinguer,
//           proba_epreuves_independantes, proba_arbre, proba_arbre_calcul,
//           proba_independance                        (domaine STMGPR)
//
// ⚠️ CE DOMAINE COURT SUR LES DEUX ANNÉES, et la frontière est écrite dans le
// texte de première : « il s'agit, en classe de première, de transposer aux
// probabilités conditionnelles le travail sur les fréquences conditionnelles,
// en calculant la probabilité de B sachant A sous la forme Card(A∩B)/Card(A).
// La représentation à l'aide d'un arbre de probabilités et la formule des
// probabilités totales relèvent du programme de la classe terminale. »
//
// Les items de PREMIÈRE se calculent donc uniquement sur un TABLEAU CROISÉ
// d'effectifs. L'ARBRE PONDÉRÉ des probabilités conditionnelles n'apparaît qu'à
// partir de la notion proba_arbre, et les probabilités totales seulement dans
// proba_arbre_calcul. Seule exception en première : proba_epreuves_independantes,
// où l'arbre de deux épreuves répétées (mêmes probabilités à chaque niveau) est
// demandé par ses micros.
//
// ⭐ Les situations viennent du contrôle qualité et du diagnostic — celles que
// le BO nomme : « des situations issues de differents domaines (économique,
// industriel, médical…) sont proposées. Ce travail permet notamment de donner
// du sens au vocabulaire des tests diagnostiques : faux positifs, faux
// négatifs, spécificité et sensibilité d'un test. »
//
// Ces quatre mots sont dans le programme. Ils ont donc leur micro, et elle
// n'est pas décorative : un lot déclaré non conforme par le contrôle et un lot
// réellement non conforme ne sont pas la même chose, et c'est exactement la
// différence entre $P_A(B)$ et $P_B(A)$.

import type { CanvasFigure, TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { ent, gabaritVf, nbL, nbT, pile, r6, un, vf } from "../../seconde/maths/vf-dessin";

/* ─────────────────────────── outils ─────────────────────────── */

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function fr(n: number): string {
  const arrondi = Math.round(n * 100000) / 100000;
  return String(arrondi).replace(".", ",");
}

/** « = » si la valeur tombe juste à d décimales, « \approx » sinon : un arrondi n'est pas une égalité. */
function egal(x: number, d: number): string {
  return Math.abs(Math.round(x * 10 ** d) / 10 ** d - x) < 1e-12 ? "=" : "\\approx";
}

function makeChoices(correct: string, wrongs: readonly string[]): string[] {
  const distracteurs = Array.from(new Set(wrongs)).filter((w) => w !== correct);
  return shuffle([correct, ...distracteurs.slice(0, 3)]);
}

function exp(definition: string, methode: string, calcul: string, conclusion: string) {
  return (
    `Définition : ${definition}\n\n` +
    `Méthode : ${methode}\n\n` +
    `Calcul / Observation : ${calcul}\n\n` +
    `Conclusion : ${conclusion}`
  );
}

/* ─────────────────── contextes ─────────────────── */

type Contexte = {
  sujet: string;
  lignes: [string, string];
  colonnes: [string, string];
  individu: string;
  /**
   * Le genre de l'individu.
   *
   * ⚠️ Sans lui, `individu.slice(0, -1)` rendait bien le singulier, mais
   * l'article et le pronom restaient figés au masculin : « on choisit un
   * pièce », « le commande vient de », « sachant qu'il relève de ». Trois des
   * cinq contextes sont féminins — pièces, commandes — et la faute tombait
   * donc plus d'une fois sur deux.
   */
  genre: "m" | "f";
  /** Étiquettes courtes pour l'arbre. */
  courtL: [string, string];
  courtC: [string, string];
  /**
   * ⭐ 15/10/2026 — les mêmes catégories, dites en FRANÇAIS : un attribut qui
   * suit « est » ou « soit » (« fabriquée sur la chaîne 1 », « non conforme »).
   * Les étiquettes du tableau collées dans la phrase donnaient « relève de
   * « Bien bouchée » », « le courriel vient de Promo », « il est Non converti ».
   * Accordé au singulier de l'individu ; chaque « * » marque un mot qui prend
   * la marque du pluriel (voir `sg` et `pl`).
   */
  L: [string, string];
  C: [string, string];
};

/** Un attribut au singulier : on retire les marques d'accord. */
function sg(s: string): string {
  return s.replace(/\*/g, "");
}

/** Le même attribut au pluriel : chaque « * » devient « s », sauf après s ou x. */
function pl(s: string): string {
  return s.replace(/([^\s*]*)\*/g, (_m, mot: string) => (/[sx]$/.test(mot) ? mot : `${mot}s`));
}

/** « la pièce », « l'appel ». */
function lInd(ctx: Contexte): string {
  return `${leLa(ctx)}${singulier(ctx)}`;
}

/** « une pièce », « un appel ». */
function unInd(ctx: Contexte): string {
  return `${unUne(ctx)} ${singulier(ctx)}`;
}

/** « de pièces », « d'appels ». */
function deInd(ctx: Contexte): string {
  return /^[aeiouyéèêh]/i.test(ctx.individu) ? `d'${ctx.individu}` : `de ${ctx.individu}`;
}

/** Une étiquette de l'arbre dans une formule : sans `\text`, « Poids OK » perdait son espace. */
function tx(s: string): string {
  return `\\text{${s}}`;
}

/** « un » / « une » selon le contexte. */
function unUne(ctx: Contexte): string {
  return ctx.genre === "f" ? "une" : "un";
}

/** « le » / « la », élidé devant une voyelle. */
function leLa(ctx: Contexte): string {
  const s = singulier(ctx);
  if (/^[aeiouyéèêàâîôûh]/i.test(s)) return "l'";
  return ctx.genre === "f" ? "la " : "le ";
}

/** « il » / « elle ». */
function ilElle(ctx: Contexte): string {
  return ctx.genre === "f" ? "elle" : "il";
}

/** « s'il » / « si elle » — l'élision se fait ici, pas dans l'énoncé. */
function siIlElle(ctx: Contexte): string {
  return ctx.genre === "f" ? "si elle" : "s'il";
}

/** Le nom de l'individu au singulier. */
function singulier(ctx: Contexte): string {
  return ctx.individu.slice(0, -1);
}

/** « parmi ceux-là » / « parmi celles-là », selon le genre. */
function ceuxLa(ctx: Contexte): string {
  return ctx.genre === "f" ? "celles-là" : "ceux-là";
}

const CONTEXTES: readonly Contexte[] = [
  {
    sujet: "Production sur deux chaînes",
    lignes: ["Chaîne 1", "Chaîne 2"],
    colonnes: ["Conforme", "Non conforme"],
    individu: "pièces",
    genre: "f",
    courtL: ["C1", "C2"],
    courtC: ["Conf.", "Non conf."],
    L: ["fabriquée* sur la chaîne 1", "fabriquée* sur la chaîne 2"],
    C: ["conforme*", "non conforme*"],
  },
  {
    sujet: "Deux fournisseurs de matière première",
    lignes: ["Fournisseur A", "Fournisseur B"],
    colonnes: ["Lot accepté", "Lot refusé"],
    individu: "lots",
    genre: "m",
    courtL: ["A", "B"],
    courtC: ["Accepté", "Refusé"],
    L: ["livré* par le fournisseur A", "livré* par le fournisseur B"],
    C: ["accepté*", "refusé*"],
  },
  {
    sujet: "Transport frigorifique",
    lignes: ["Camion", "Bateau"],
    colonnes: ["Froid tenu", "Froid rompu"],
    individu: "conteneurs",
    genre: "m",
    courtL: ["Camion", "Bateau"],
    courtC: ["Froid OK", "Froid rompu"],
    L: ["transporté* par camion", "transporté* par bateau"],
    C: ["resté* au froid", "sorti* de la chaîne du froid"],
  },
  {
    sujet: "Deux ateliers de conditionnement",
    lignes: ["Atelier Nord", "Atelier Sud"],
    colonnes: ["Poids conforme", "Poids hors tolérance"],
    individu: "camemberts",
    genre: "m",
    courtL: ["Nord", "Sud"],
    courtC: ["Poids OK", "Hors tol."],
    L: ["emballé* à l'atelier Nord", "emballé* à l'atelier Sud"],
    C: ["au bon poids", "hors tolérance"],
  },
  {
    sujet: "Canaux de commande",
    lignes: ["Commande en ligne", "Commande en magasin"],
    colonnes: ["Livrée à l'heure", "Livrée en retard"],
    individu: "commandes",
    genre: "f",
    courtL: ["En ligne", "Magasin"],
    courtC: ["À l'heure", "En retard"],
    L: ["passée* en ligne", "passée* en magasin"],
    C: ["livrée* à l'heure", "livrée* en retard"],
  },
  // ⭐ 15/10/2026 — ROBUSTESSE. Cinq décors seulement : l'élève revoyait la
  // même phrase toutes les deux ou trois questions (2 à 20 squelettes par
  // micro). Tous les contextes ci-dessous suivent le MÊME moule que les cinq
  // premiers — une PROVENANCE en ligne et un ÉTAT en colonne, chacun dit par
  // un attribut `L` / `C` (« est fabriquée sur la chaîne 1 », « est conforme »)
  // — pour que chaque gabarit reste grammatical sans retouche.
  // Gestion, commerce, RH, transports, santé, sport, numérique. ⛔ La Réunion
  // reste autour de 4 % : deux décors sur quarante et un.
  { sujet: "Satisfaction dans deux magasins", lignes: ["Magasin de Lyon", "Magasin de Nantes"], colonnes: ["Satisfait", "Insatisfait"], individu: "clients", genre: "m", courtL: ["Lyon", "Nantes"], courtC: ["Satisfait", "Insatisfait"], L: ["interrogé* au magasin de Lyon", "interrogé* au magasin de Nantes"], C: ["satisfait*", "insatisfait*"] },
  { sujet: "Formation des salariés", lignes: ["Siège social", "Usine"], colonnes: ["Formé", "Non formé"], individu: "salariés", genre: "m", courtL: ["Siège", "Usine"], courtC: ["Formé", "Non formé"], L: ["employé* au siège social", "employé* à l'usine"], C: ["formé*", "non formé*"] },
  { sujet: "Service client par téléphone", lignes: ["Plateforme Nord", "Plateforme Sud"], colonnes: ["Résolu", "Non résolu"], individu: "appels", genre: "m", courtL: ["Pf Nord", "Pf Sud"], courtC: ["Résolu", "Non résolu"], L: ["traité* par la plateforme Nord", "traité* par la plateforme Sud"], C: ["résolu*", "non résolu*"] },
  { sujet: "Règlement des factures", lignes: ["Agence de Lille", "Agence de Toulouse"], colonnes: ["Payée à l'échéance", "Payée en retard"], individu: "factures", genre: "f", courtL: ["Lille", "Toulouse"], courtC: ["À l'échéance", "Retard"], L: ["émise* par l'agence de Lille", "émise* par l'agence de Toulouse"], C: ["payée* à l'échéance", "payée* en retard"] },
  { sujet: "Livraisons de deux transporteurs", lignes: ["Transporteur Rapido", "Transporteur Écofret"], colonnes: ["Intacte", "Endommagée"], individu: "livraisons", genre: "f", courtL: ["Rapido", "Écofret"], courtC: ["Intacte", "Abîmée"], L: ["assurée* par le transporteur Rapido", "assurée* par le transporteur Écofret"], C: ["intacte*", "endommagée*"] },
  { sujet: "Ponctualité du car jaune", lignes: ["Ligne Est", "Ligne Sud"], colonnes: ["À l'heure", "En retard"], individu: "trajets", genre: "m", courtL: ["Est", "Sud"], courtC: ["Ponctuel", "Retard"], L: ["effectué* sur la ligne Est", "effectué* sur la ligne Sud"], C: ["à l'heure", "en retard"] },
  { sujet: "Vols au départ de Lyon", lignes: ["Compagnie Azur", "Compagnie Horizon"], colonnes: ["Ponctuel", "Retardé"], individu: "vols", genre: "m", courtL: ["Azur", "Horizon"], courtC: ["Ponctuel", "Retardé"], L: ["assuré* par la compagnie Azur", "assuré* par la compagnie Horizon"], C: ["parti* à l'heure", "retardé*"] },
  { sujet: "Recrutement d'une entreprise", lignes: ["Site d'emploi", "Candidature spontanée"], colonnes: ["Retenue", "Non retenue"], individu: "candidatures", genre: "f", courtL: ["Site", "Spontanée"], courtC: ["Retenue", "Écartée"], L: ["reçue* par un site d'emploi", "envoyée* spontanément"], C: ["retenue*", "non retenue*"] },
  { sujet: "Visiteurs d'un site marchand", lignes: ["Réseaux sociaux", "Moteur de recherche"], colonnes: ["Acheteur", "Non acheteur"], individu: "visiteurs", genre: "m", courtL: ["Réseaux", "Recherche"], courtC: ["Acheteur", "Non acheteur"], L: ["arrivé* par les réseaux sociaux", "arrivé* par un moteur de recherche"], C: ["devenu* acheteur*", "reparti* sans acheter"] },
  { sujet: "Abonnements de deux salles de sport", lignes: ["Salle du centre-ville", "Salle de la zone commerciale"], colonnes: ["Fidèle", "Résilié"], individu: "abonnés", genre: "m", courtL: ["Centre", "Zone"], courtC: ["Fidèle", "Résilié"], L: ["inscrit* à la salle du centre-ville", "inscrit* à la salle de la zone commerciale"], C: ["resté* fidèle*", "parti*"] },
  { sujet: "Demandes de crédit", lignes: ["Banque en ligne", "Agence bancaire"], colonnes: ["Accordé", "Refusé"], individu: "dossiers", genre: "m", courtL: ["En ligne", "Agence"], courtC: ["Accordé", "Refusé"], L: ["déposé* à la banque en ligne", "déposé* en agence bancaire"], C: ["accepté*", "refusé*"] },
  { sujet: "Retours d'articles", lignes: ["Vente en ligne", "Vente en boutique"], colonnes: ["Gardé", "Retourné"], individu: "articles", genre: "m", courtL: ["Web", "Boutique"], courtC: ["Gardé", "Retourné"], L: ["vendu* en ligne", "vendu* en boutique"], C: ["gardé* par le client", "retourné*"] },
  { sujet: "Enquête auprès des touristes", lignes: ["France", "Étranger"], colonnes: ["Satisfait", "Déçu"], individu: "touristes", genre: "m", courtL: ["France", "Étranger"], courtC: ["Content", "Déçu"], L: ["venu* de France", "venu* de l'étranger"], C: ["satisfait*", "déçu*"] },
  { sujet: "Cagettes de letchis", lignes: ["Producteur de Saint-André", "Producteur de Sainte-Suzanne"], colonnes: ["Calibre extra", "Calibre standard"], individu: "cagettes", genre: "f", courtL: ["St-André", "Ste-Suzanne"], courtC: ["Extra", "Standard"], L: ["livrée* par le producteur de Saint-André", "livrée* par le producteur de Sainte-Suzanne"], C: ["de calibre extra", "de calibre standard"] },
  { sujet: "Embouteillage d'eau", lignes: ["Usine d'Auvergne", "Usine des Alpes"], colonnes: ["Bien bouchée", "Mal bouchée"], individu: "bouteilles", genre: "f", courtL: ["Auvergne", "Alpes"], courtC: ["Bouchée", "Fuite"], L: ["remplie* à l'usine d'Auvergne", "remplie* à l'usine des Alpes"], C: ["bien bouchée*", "mal bouchée*"] },
  { sujet: "Passages en caisse", lignes: ["Caisse rapide", "Caisse classique"], colonnes: ["Payé par carte", "Payé en espèces"], individu: "tickets", genre: "m", courtL: ["Rapide", "Classique"], courtC: ["Carte", "Espèces"], L: ["édité* en caisse rapide", "édité* en caisse classique"], C: ["payé* par carte", "payé* en espèces"] },
  { sujet: "Réservations d'un hôtel", lignes: ["Site de l'hôtel", "Agence de voyages"], colonnes: ["Honorée", "Annulée"], individu: "réservations", genre: "f", courtL: ["Site", "Agence"], courtC: ["Honorée", "Annulée"], L: ["faite* sur le site de l'hôtel", "faite* par une agence de voyages"], C: ["honorée*", "annulée*"] },
  { sujet: "Devenir des stagiaires", lignes: ["Filière commerce", "Filière gestion"], colonnes: ["Embauché", "Non embauché"], individu: "stagiaires", genre: "m", courtL: ["Commerce", "Gestion"], courtC: ["Embauché", "Non embauché"], L: ["issu* de la filière commerce", "issu* de la filière gestion"], C: ["embauché*", "non embauché*"] },
  { sujet: "Fiabilité de smartphones", lignes: ["Usine Alpha", "Usine Bêta"], colonnes: ["Sans panne", "En panne"], individu: "smartphones", genre: "m", courtL: ["Alpha", "Bêta"], courtC: ["Sans panne", "Panne"], L: ["fabriqué* à l'usine Alpha", "fabriqué* à l'usine Bêta"], C: ["sans panne", "en panne"] },
  { sujet: "Rendez-vous chez le médecin", lignes: ["Prise en ligne", "Prise par téléphone"], colonnes: ["Venu", "Absent"], individu: "patients", genre: "m", courtL: ["En ligne", "Téléphone"], courtC: ["Venu", "Absent"], L: ["inscrit* en ligne", "inscrit* par téléphone"], C: ["venu* au rendez-vous", "absent* au rendez-vous"] },
  { sujet: "Location de voitures", lignes: ["Agence de l'aéroport", "Agence du centre"], colonnes: ["Rendue à l'heure", "Rendue en retard"], individu: "voitures", genre: "f", courtL: ["Aéroport", "Centre"], courtC: ["À l'heure", "En retard"], L: ["louée* à l'agence de l'aéroport", "louée* à l'agence du centre"], C: ["rendue* à l'heure", "rendue* en retard"] },
  { sujet: "Deux fournisseurs de pneus", lignes: ["Fournisseur Atlas", "Fournisseur Boréal"], colonnes: ["Conforme", "Défectueux"], individu: "pneus", genre: "m", courtL: ["Atlas", "Boréal"], courtC: ["Conforme", "Défectueux"], L: ["livré* par le fournisseur Atlas", "livré* par le fournisseur Boréal"], C: ["conforme*", "défectueux"] },
  { sujet: "Livraison de plats cuisinés", lignes: ["Cuisine centrale", "Cuisine de quartier"], colonnes: ["Livré chaud", "Livré tiède"], individu: "plats", genre: "m", courtL: ["Centrale", "Quartier"], courtC: ["Chaud", "Tiède"], L: ["préparé* par la cuisine centrale", "préparé* par la cuisine de quartier"], C: ["livré* chaud*", "livré* tiède*"] },
  { sujet: "Licenciés d'un club omnisports", lignes: ["Section judo", "Section natation"], colonnes: ["Réinscrit", "Non réinscrit"], individu: "licenciés", genre: "m", courtL: ["Judo", "Natation"], courtC: ["Réinscrit", "Parti"], L: ["inscrit* en section judo", "inscrit* en section natation"], C: ["réinscrit* pour la saison suivante", "non réinscrit* pour la saison suivante"] },
  { sujet: "Ordinateurs reconditionnés", lignes: ["Atelier Est", "Atelier Ouest"], colonnes: ["Sans défaut", "Avec défaut"], individu: "ordinateurs", genre: "m", courtL: ["Est", "Ouest"], courtC: ["Sans défaut", "Défaut"], L: ["reconditionné* par l'atelier Est", "reconditionné* par l'atelier Ouest"], C: ["sans défaut", "défectueux"] },
  { sujet: "Campagnes de courriels", lignes: ["Campagne promo", "Lettre d'info"], colonnes: ["Ouvert", "Ignoré"], individu: "courriels", genre: "m", courtL: ["Promo", "Lettre"], courtC: ["Ouvert", "Ignoré"], L: ["envoyé* pour la campagne promo", "envoyé* avec la lettre d'info"], C: ["ouvert*", "ignoré*"] },
  { sujet: "Récolte de melons", lignes: ["Exploitation de Cavaillon", "Exploitation du Poitou"], colonnes: ["Premier choix", "Second choix"], individu: "melons", genre: "m", courtL: ["Cavaillon", "Poitou"], courtC: ["Premier", "Second"], L: ["récolté* à Cavaillon", "récolté* dans le Poitou"], C: ["classé* en premier choix", "classé* en second choix"] },
  { sujet: "Absences dans une entreprise", lignes: ["Équipe de jour", "Équipe de nuit"], colonnes: ["Jamais absent", "Absent"], individu: "employés", genre: "m", courtL: ["Jour", "Nuit"], courtC: ["Présent", "Absent"], L: ["affecté* à l'équipe de jour", "affecté* à l'équipe de nuit"], C: ["toujours présent*", "absent* au moins une fois"] },
  { sujet: "Billets de concert", lignes: ["Billetterie en ligne", "Guichet"], colonnes: ["Utilisé", "Non utilisé"], individu: "billets", genre: "m", courtL: ["En ligne", "Guichet"], courtC: ["Utilisé", "Inutilisé"], L: ["acheté* en ligne", "acheté* au guichet"], C: ["utilisé*", "non utilisé*"] },
  { sujet: "Contrôle de flacons", lignes: ["Laboratoire Alizé", "Laboratoire Corail"], colonnes: ["Dosage correct", "Dosage incorrect"], individu: "flacons", genre: "m", courtL: ["Alizé", "Corail"], courtC: ["Correct", "Incorrect"], L: ["contrôlé* par le laboratoire Alizé", "contrôlé* par le laboratoire Corail"], C: ["correctement dosé*", "mal dosé*"] },
  { sujet: "Réussite en BTS", lignes: ["Bac STMG", "Autre bac"], colonnes: ["Diplômé", "Non diplômé"], individu: "étudiants", genre: "m", courtL: ["STMG", "Autre"], courtC: ["Diplômé", "Non diplômé"], L: ["titulaire* d'un bac STMG", "titulaire* d'un autre bac"], C: ["diplômé*", "non diplômé*"] },
  { sujet: "Contrôle technique", lignes: ["Centre de Reims", "Centre d'Angers"], colonnes: ["Accepté", "Contre-visite"], individu: "véhicules", genre: "m", courtL: ["Reims", "Angers"], courtC: ["Accepté", "Contre-visite"], L: ["contrôlé* au centre de Reims", "contrôlé* au centre d'Angers"], C: ["accepté*", "envoyé* en contre-visite"] },
  { sujet: "Utilisateurs d'une application", lignes: ["Téléphone Android", "iPhone"], colonnes: ["Actif", "Inactif"], individu: "utilisateurs", genre: "m", courtL: ["Android", "iPhone"], courtC: ["Actif", "Inactif"], L: ["équipé* d'un téléphone Android", "équipé* d'un iPhone"], C: ["encore actif*", "inactif*"] },
  { sujet: "Prospection commerciale", lignes: ["Démarchage téléphonique", "Salon professionnel"], colonnes: ["Converti", "Non converti"], individu: "prospects", genre: "m", courtL: ["Téléphone", "Salon"], courtC: ["Converti", "Perdu"], L: ["contacté* par téléphone", "rencontré* sur un salon"], C: ["devenu* client*", "perdu*"] },
  { sujet: "Locations de vélos", lignes: ["Station de la plage", "Station de la gare"], colonnes: ["Rendu en bon état", "Rendu abîmé"], individu: "vélos", genre: "m", courtL: ["Plage", "Gare"], courtC: ["Bon état", "Abîmé"], L: ["loué* à la station de la plage", "loué* à la station de la gare"], C: ["rendu* en bon état", "rendu* abîmé*"] },
  { sujet: "Dossiers de sinistre", lignes: ["Déclaration en ligne", "Déclaration en agence"], colonnes: ["Remboursé", "Refusé"], individu: "sinistres", genre: "m", courtL: ["En ligne", "Agence"], courtC: ["Remboursé", "Refusé"], L: ["déclaré* en ligne", "déclaré* en agence"], C: ["remboursé*", "refusé*"] },
];

type Tableau = {
  ctx: Contexte;
  a: number;
  b: number;
  c: number;
  d: number;
  ligne1: number;
  ligne2: number;
  col1: number;
  col2: number;
  total: number;
};

/**
 * Un tableau où les deux caractères sont EXACTEMENT indépendants.
 *
 * ⚠️ Sans lui, la micro « ces évènements sont-ils indépendants ? » répondrait
 * « non » à presque tous les tirages : deux effectifs pris au hasard ne
 * vérifient jamais $P(A \cap B) = P(A)P(B)$. L'élève apprendrait le mot, pas
 * le test — exactement le défaut relevé sur la fonction inverse.
 *
 * Construction : on choisit le total, la marge de ligne et la marge de
 * colonne comme des fractions rondes du total ; la case $a$ vaut alors
 * $\frac{\text{ligne} \times \text{colonne}}{\text{total}}$.
 *
 * ⛔ Cette case n'est PAS toujours entière : 250 × 250 ÷ 1 000 = 62,5. Arrondie,
 * elle cassait l'indépendance que l'énoncé affirme. On retire donc le tirage.
 */
function tirerTableauIndependant(): Tableau {
  const ctx = pick(CONTEXTES);
  let total: number, ligne1: number, col1: number;
  do {
    total = pick([1000, 2000, 4000, 5000] as const);
    ligne1 = Math.round(total * pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8] as const));
    col1 = Math.round(total * pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8] as const));
  } while ((ligne1 * col1) % total !== 0);
  const a = (ligne1 * col1) / total;
  const b = ligne1 - a;
  const c = col1 - a;
  const d = total - a - b - c;
  return { ctx, a, b, c, d, ligne1, ligne2: c + d, col1, col2: b + d, total };
}

/** Un tableau d'effectifs dont le total est rond : les probabilités tombent juste. */
function tirerTableau(): Tableau {
  const ctx = pick(CONTEXTES);
  const a = randomInt(10, 45) * 10;
  const b = randomInt(2, 12) * 10;
  const c = randomInt(8, 40) * 10;
  const d = randomInt(2, 14) * 10;
  return {
    ctx,
    a,
    b,
    c,
    d,
    ligne1: a + b,
    ligne2: c + d,
    col1: a + c,
    col2: b + d,
    total: a + b + c + d,
  };
}

function canvasTableau(t: Tableau, masquer?: "a" | "b" | "c" | "d"): CanvasFigure {
  const v = (cle: "a" | "b" | "c" | "d", valeur: number) => (masquer === cle ? "?" : String(valeur));
  return {
    kind: "tableau_donnees",
    title: `${t.ctx.sujet} — ${t.total} ${t.ctx.individu}`,
    headers: [t.ctx.sujet, t.ctx.colonnes[0], t.ctx.colonnes[1], "Total"],
    rows: [
      { label: t.ctx.lignes[0], values: [v("a", t.a), v("b", t.b), String(t.ligne1)] },
      { label: t.ctx.lignes[1], values: [v("c", t.c), v("d", t.d), String(t.ligne2)] },
      { label: "Total", values: [String(t.col1), String(t.col2), String(t.total)] },
    ],
  };
}

/** Un arbre pondéré à deux niveaux, avec branches éventuellement masquées. */
function canvasArbre(
  ctx: Contexte,
  p1: number,
  pC1: number,
  pC2: number,
  titre: string,
  masquer?: "p1" | "pC1" | "pC2"
): CanvasFigure {
  const val = (cle: "p1" | "pC1" | "pC2", v: number) => (masquer === cle ? "?" : fr(v));
  return {
    kind: "arbre_proba",
    titre,
    racineEnfants: [
      {
        label: ctx.courtL[0],
        proba: val("p1", p1),
        enfants: [
          { label: ctx.courtC[0], proba: val("pC1", pC1) },
          { label: ctx.courtC[1], proba: fr(Math.round((1 - pC1) * 10000) / 10000) },
        ],
      },
      {
        label: ctx.courtL[1],
        proba: fr(Math.round((1 - p1) * 10000) / 10000),
        enfants: [
          { label: ctx.courtC[0], proba: val("pC2", pC2) },
          { label: ctx.courtC[1], proba: fr(Math.round((1 - pC2) * 10000) / 10000) },
        ],
      },
    ],
  };
}

/** Probabilités « rondes » : les produits restent lisibles. */
const PROBAS = [0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9] as const;

/** Trois façons de dire « au hasard » : la phrase d'ouverture ne se fige plus. */
function auHasard(): string {
  return pick(["On choisit au hasard", "On tire au sort", "On prend au hasard"] as const);
}

/* ───────── tirages dans un stock (avec / sans remise) ───────── */

type Urne = {
  /** « Une caisse », « Un lot »… */
  contenant: string;
  /** Pluriel, jamais mis au singulier (« colis », « vis » restent possibles). */
  objets: string;
  /** Verbe au pluriel : « dont 8 comportent une erreur ». */
  dont: string;
  /** Étiquette courte de l'issue cherchée, et de son contraire (arbre). */
  oui: string;
  non: string;
  /**
   * L'issue cherchée dite en français, avec son article : « une facture
   * comportant une erreur ». Sans elle, l'énoncé disait « la probabilité
   * d'obtenir « Incomplet » » (15/10/2026).
   */
  un: string;
};

/** « sont abîmés » → « soient abîmés » : le verbe de `dont` au subjonctif. */
function dontSubj(u: Urne): string {
  return u.dont.replace(/^sont /, "soient ").replace(/^ne sont /, "ne soient ");
}

const URNES: readonly Urne[] = [
  { contenant: "Une caisse", objets: "factures", dont: "comportent une erreur", oui: "Erreur", non: "Correcte", un: "une facture comportant une erreur" },
  { contenant: "Un lot", objets: "pièces", dont: "sont non conformes", oui: "Non conforme", non: "Conforme", un: "une pièce non conforme" },
  { contenant: "Une boîte", objets: "billets de tombola", dont: "sont gagnants", oui: "Gagnant", non: "Perdant", un: "un billet gagnant" },
  { contenant: "Un carton", objets: "ampoules", dont: "sont défectueuses", oui: "Défectueuse", non: "Bonne", un: "une ampoule défectueuse" },
  { contenant: "Un classeur", objets: "dossiers clients", dont: "sont incomplets", oui: "Incomplet", non: "Complet", un: "un dossier incomplet" },
  { contenant: "Une palette", objets: "colis", dont: "sont abîmés", oui: "Abîmé", non: "Intact", un: "un colis abîmé" },
  { contenant: "Un panier", objets: "letchis", dont: "sont abîmés", oui: "Abîmé", non: "Sain", un: "un letchi abîmé" },
  { contenant: "Une cagette", objets: "pêches", dont: "sont trop mûres", oui: "Trop mûre", non: "Bonne", un: "une pêche trop mûre" },
  { contenant: "Un sac", objets: "billes", dont: "sont rouges", oui: "Rouge", non: "Autre", un: "une bille rouge" },
  { contenant: "Un lot", objets: "clés USB", dont: "sont défectueuses", oui: "Défectueuse", non: "Bonne", un: "une clé USB défectueuse" },
  { contenant: "Un stock", objets: "smartphones", dont: "sont en panne", oui: "Panne", non: "OK", un: "un smartphone en panne" },
  { contenant: "Un bac", objets: "bouteilles", dont: "sont mal bouchées", oui: "Fuite", non: "Bouchée", un: "une bouteille mal bouchée" },
  { contenant: "Une pile", objets: "chèques", dont: "ne sont pas signés", oui: "Non signé", non: "Signé", un: "un chèque non signé" },
  { contenant: "Un fichier", objets: "clients", dont: "sont en retard de paiement", oui: "Retard", non: "À jour", un: "un client en retard de paiement" },
  { contenant: "Une liste", objets: "salariés", dont: "sont en télétravail", oui: "Télétravail", non: "Sur site", un: "un salarié en télétravail" },
  { contenant: "Un registre", objets: "adhérents", dont: "sont bénévoles", oui: "Bénévole", non: "Non bénévole", un: "un adhérent bénévole" },
  { contenant: "Un paquet", objets: "tickets à gratter", dont: "sont gagnants", oui: "Gagnant", non: "Perdant", un: "un ticket gagnant" },
  { contenant: "Un carton", objets: "gobelets", dont: "sont fendus", oui: "Fendu", non: "Intact", un: "un gobelet fendu" },
  { contenant: "Un stock", objets: "tee-shirts", dont: "sont mal imprimés", oui: "Raté", non: "Réussi", un: "un tee-shirt mal imprimé" },
  { contenant: "Une caisse", objets: "melons", dont: "sont trop mûrs", oui: "Trop mûr", non: "Bon", un: "un melon trop mûr" },
  { contenant: "Une urne", objets: "jetons", dont: "sont bleus", oui: "Bleu", non: "Autre", un: "un jeton bleu" },
  { contenant: "Un lot", objets: "vis", dont: "sont tordues", oui: "Tordue", non: "Droite", un: "une vis tordue" },
  { contenant: "Un paquet", objets: "enveloppes", dont: "sont mal affranchies", oui: "Mal affr.", non: "Bien affr.", un: "une enveloppe mal affranchie" },
  { contenant: "Un sachet", objets: "bonbons", dont: "sont à la menthe", oui: "Menthe", non: "Autre", un: "un bonbon à la menthe" },
  { contenant: "Un carton", objets: "œufs", dont: "sont fêlés", oui: "Fêlé", non: "Intact", un: "un œuf fêlé" },
  { contenant: "Une boîte", objets: "stylos", dont: "n'écrivent plus", oui: "Vide", non: "Écrit", un: "un stylo qui n'écrit plus" },
  { contenant: "Un lot", objets: "pneus", dont: "sont défectueux", oui: "Défectueux", non: "Conforme", un: "un pneu défectueux" },
  { contenant: "Une corbeille", objets: "bulletins de vote", dont: "sont nuls", oui: "Nul", non: "Valable", un: "un bulletin nul" },
];

/** Un pseudo-contexte pour dessiner l'arbre d'un tirage (mêmes étiquettes aux deux niveaux). */
function ctxUrne(u: Urne): Contexte {
  return {
    sujet: u.objets,
    lignes: [u.oui, u.non],
    colonnes: [u.oui, u.non],
    individu: u.objets,
    genre: "m",
    courtL: [u.oui, u.non],
    courtC: [u.oui, u.non],
    L: [u.oui, u.non],
    C: [u.oui, u.non],
  };
}

/* ───────── épreuves identiques et indépendantes ───────── */

type Repetition = {
  /** L'expérience, « {n} » étant remplacé par le nombre d'épreuves. */
  intro: string;
  /** « À chaque appel », « Pour chaque client »… */
  chaque: string;
  /** L'issue suivie, et son contraire (étiquettes de l'arbre). */
  evt: string;
  non: string;
};

const REPETITIONS: readonly Repetition[] = [
  { intro: "Un téléconseiller passe {n} appels", chaque: "À chaque appel", evt: "vente conclue", non: "pas de vente" },
  { intro: "Une enseigne interroge {n} clients choisis au hasard", chaque: "Pour chaque client", evt: "carte de fidélité", non: "pas de carte" },
  { intro: "Un livreur effectue {n} livraisons", chaque: "À chaque livraison", evt: "client absent", non: "client présent" },
  { intro: "Une boutique accueille {n} visiteurs", chaque: "Pour chaque visiteur", evt: "achat", non: "pas d'achat" },
  { intro: "Un site envoie {n} courriels publicitaires", chaque: "Pour chaque courriel", evt: "courriel ouvert", non: "non ouvert" },
  { intro: "Un bus de ville effectue {n} trajets", chaque: "À chaque trajet", evt: "retard", non: "à l'heure" },
  { intro: "Une machine fabrique {n} pièces", chaque: "Pour chaque pièce", evt: "défaut", non: "sans défaut" },
  { intro: "Une boutique en ligne reçoit {n} commandes", chaque: "Pour chaque commande", evt: "paiement refusé", non: "paiement accepté" },
  { intro: "Une joueuse de basket tente {n} lancers francs", chaque: "À chaque lancer", evt: "panier", non: "raté" },
  { intro: "Un footballeur tire {n} penaltys", chaque: "À chaque tir", evt: "but", non: "raté" },
  { intro: "Une banque étudie {n} demandes de crédit", chaque: "Pour chaque demande", evt: "crédit accordé", non: "refusé" },
  { intro: "Un hôtel enregistre {n} réservations", chaque: "Pour chaque réservation", evt: "annulation", non: "maintenue" },
  { intro: "Une compagnie aérienne programme {n} vols", chaque: "Pour chaque vol", evt: "vol retardé", non: "à l'heure" },
  { intro: "Un agent immobilier organise {n} visites", chaque: "À chaque visite", evt: "offre d'achat", non: "pas d'offre" },
  { intro: "Une commerciale démarche {n} entreprises", chaque: "Pour chaque entreprise", evt: "contrat signé", non: "pas de contrat" },
  { intro: "Un joueur achète {n} tickets à gratter", chaque: "Pour chaque ticket", evt: "ticket gagnant", non: "perdant" },
  { intro: "Une imprimante tire {n} affiches", chaque: "Pour chaque affiche", evt: "affiche ratée", non: "réussie" },
  { intro: "Une recruteuse reçoit {n} candidats en entretien", chaque: "Pour chaque candidat", evt: "embauche", non: "pas d'embauche" },
  { intro: "Un randonneur passe {n} jours à Cilaos", chaque: "Chaque jour", evt: "pluie", non: "pas de pluie" },
  { intro: "Une caissière encaisse {n} paiements", chaque: "Pour chaque paiement", evt: "sans contact", non: "autre moyen" },
  { intro: "Un standard reçoit {n} appels", chaque: "Pour chaque appel", evt: "réclamation", non: "autre demande" },
  { intro: "Une messagerie reçoit {n} courriels", chaque: "Pour chaque courriel", evt: "spam", non: "courriel normal" },
  { intro: "Un chauffeur de VTC effectue {n} courses", chaque: "À chaque course", evt: "pourboire", non: "pas de pourboire" },
  { intro: "Un loueur prête {n} vélos", chaque: "Pour chaque vélo", evt: "rendu en retard", non: "rendu à l'heure" },
  { intro: "À la kermesse, Noé joue {n} fois à la pêche aux canards", chaque: "À chaque partie", evt: "canard gagnant", non: "perdant" },
  { intro: "Une joueuse lance {n} fléchettes", chaque: "À chaque lancer", evt: "dans la cible", non: "hors cible" },
  { intro: "Un assureur traite {n} dossiers", chaque: "Pour chaque dossier", evt: "fraude", non: "dossier honnête" },
  { intro: "Une serveuse sert {n} tables", chaque: "À chaque table", evt: "dessert commandé", non: "pas de dessert" },
  { intro: "Un médecin reçoit {n} patients", chaque: "Pour chaque patient", evt: "arrêt de travail", non: "pas d'arrêt" },
  { intro: "Une plateforme publie {n} annonces", chaque: "Pour chaque annonce", evt: "annonce signalée", non: "non signalée" },
];

function introRep(r: Repetition, n: number): string {
  return r.intro.replace("{n}", `$${n}$`);
}

function ctxRep(r: Repetition): Contexte {
  const L: [string, string] = [r.evt, r.non];
  return { sujet: r.evt, lignes: L, colonnes: L, individu: "épreuves", genre: "f", courtL: L, courtC: L, L, C: L };
}

/* ───────── deux évènements qu'on ADMET indépendants ───────── */

type PaireIndep = { intro: string; A: string; B: string };

const PAIRES_INDEP: readonly PaireIndep[] = [
  { intro: "Une entreprise possède deux machines qui fonctionnent séparément", A: "la machine 1 tombe en panne dans le mois", B: "la machine 2 tombe en panne dans le mois" },
  { intro: "Une agence de voyages étudie un aller-retour en avion", A: "le vol aller est retardé", B: "le vol retour est retardé" },
  { intro: "Un commercial démarche deux entreprises sans lien entre elles", A: "la première signe un contrat", B: "la seconde signe un contrat" },
  { intro: "Un magasin travaille avec deux fournisseurs", A: "le fournisseur A livre en retard", B: "le fournisseur B livre en retard" },
  { intro: "Un entrepôt est équipé de deux alarmes indépendantes", A: "l'alarme 1 se déclenche en cas d'intrusion", B: "l'alarme 2 se déclenche en cas d'intrusion" },
  { intro: "À la kermesse du lycée, Inès joue à deux stands", A: "elle gagne au chamboule-tout", B: "elle gagne à la pêche aux canards" },
  { intro: "Une basketteuse tire deux lancers francs", A: "elle réussit le premier", B: "elle réussit le second" },
  { intro: "Un joueur achète un ticket à gratter le lundi et un autre le vendredi", A: "le ticket du lundi est gagnant", B: "le ticket du vendredi est gagnant" },
  { intro: "Un site marchand utilise un serveur principal et un serveur de secours", A: "le serveur principal tombe en panne", B: "le serveur de secours tombe en panne" },
  { intro: "Une pièce passe successivement par deux postes de travail", A: "elle a un défaut de peinture", B: "elle a un défaut de soudure" },
  { intro: "Un automobiliste traverse deux carrefours éloignés", A: "le premier feu est vert", B: "le second feu est vert" },
  { intro: "Une banque accorde un prêt à deux clients sans lien entre eux", A: "le premier client rembourse en retard", B: "le second client rembourse en retard" },
  { intro: "Un randonneur prévoit de monter au Piton des Neiges", A: "il fait beau samedi à Cilaos", B: "le car de Cilaos part à l'heure samedi" },
  { intro: "Un hôtel reçoit une réservation par son site et une par une agence", A: "la réservation du site est annulée", B: "la réservation de l'agence est annulée" },
  { intro: "Un livreur assure deux tournées, le lundi et le mardi", A: "la tournée du lundi finit en retard", B: "la tournée du mardi finit en retard" },
  { intro: "Une imprimerie utilise deux imprimantes indépendantes", A: "l'imprimante 1 tombe en panne", B: "l'imprimante 2 tombe en panne" },
  { intro: "Une équipe de football joue un match", A: "elle gagne le match", B: "le tirage au sort du coup d'envoi lui est favorable" },
  { intro: "Une enseigne choisit au hasard un client dans chacun de ses deux magasins", A: "le client du premier magasin a la carte de fidélité", B: "le client du second magasin a la carte de fidélité" },
  { intro: "Un recruteur reçoit deux candidates qui ne se connaissent pas", A: "Léa est embauchée", B: "Maëlle est embauchée" },
  { intro: "Un hôpital dispose de deux groupes électrogènes qui fonctionnent séparément", A: "le groupe 1 démarre du premier coup", B: "le groupe 2 démarre du premier coup" },
  { intro: "Une entreprise envoie deux colis par deux transporteurs différents", A: "le premier colis arrive en retard", B: "le second colis arrive en retard" },
  { intro: "Un étudiant passe deux entretiens dans deux entreprises différentes", A: "le premier entretien est réussi", B: "le second entretien est réussi" },
  { intro: "Un festival organise deux concerts en plein air, à un mois d'écart", A: "le premier concert affiche complet", B: "le second concert affiche complet" },
  { intro: "Un caissier encaisse deux clients qui ne se connaissent pas", A: "le premier paie sans contact", B: "le second paie sans contact" },
  { intro: "Une association lance deux tombolas, en juin et en décembre", A: "Tom gagne à celle de juin", B: "Tom gagne à celle de décembre" },
];

/* ───────── tests et contrôles : faux positifs, faux négatifs ───────── */

type TestDiag = {
  sujet: string;
  objets: string;
  /** Lignes du tableau : état réel. */
  mal: string;
  bien: string;
  /** Colonnes : décision du test. */
  sig: string;
  nonSig: string;
  /** Phrases au pluriel pour les questions. */
  fp: string;
  fn: string;
  vp: string;
  signales: string;
  /** « quel pourcentage … ? » : la fin de la question sur la part réellement en défaut. */
  pct: string;
};

const TESTS: readonly TestDiag[] = [
  { sujet: "Contrôle automatique des lots", objets: "lots", mal: "Réellement défectueux", bien: "Réellement sain", sig: "Signalé", nonSig: "Non signalé", fp: "signalés alors qu'ils sont sains", fn: "non signalés alors qu'ils sont défectueux", vp: "défectueux et bien signalés", signales: "signalés", pct: "est réellement défectueux" },
  { sujet: "Filtre anti-spam", objets: "courriels", mal: "Vrai spam", bien: "Courriel normal", sig: "Classé spam", nonSig: "Boîte de réception", fp: "classés en spam alors qu'ils sont normaux", fn: "laissés en boîte de réception alors que ce sont des spams", vp: "spams bien classés en spam", signales: "classés en spam", pct: "est vraiment du spam" },
  { sujet: "Détection de fraude bancaire", objets: "paiements", mal: "Frauduleux", bien: "Honnête", sig: "Bloqué", nonSig: "Accepté", fp: "bloqués alors qu'ils sont honnêtes", fn: "acceptés alors qu'ils sont frauduleux", vp: "frauduleux et bien bloqués", signales: "bloqués", pct: "est réellement frauduleux" },
  { sujet: "Détecteur de faux billets", objets: "billets", mal: "Faux billet", bien: "Vrai billet", sig: "Refusé", nonSig: "Accepté", fp: "refusés alors qu'ils sont vrais", fn: "acceptés alors qu'ils sont faux", vp: "faux et bien refusés", signales: "refusés", pct: "est réellement faux" },
  { sujet: "Contrôle antidopage", objets: "sportifs", mal: "Dopé", bien: "Non dopé", sig: "Test positif", nonSig: "Test négatif", fp: "testés positifs alors qu'ils ne sont pas dopés", fn: "testés négatifs alors qu'ils sont dopés", vp: "dopés et testés positifs", signales: "testés positifs", pct: "est réellement dopé" },
  { sujet: "Scanner à bagages", objets: "bagages", mal: "Objet interdit", bien: "Sans objet interdit", sig: "Fouillé", nonSig: "Non fouillé", fp: "fouillés alors qu'ils ne contiennent rien d'interdit", fn: "non fouillés alors qu'ils contiennent un objet interdit", vp: "contenant un objet interdit et bien fouillés", signales: "fouillés", pct: "contient réellement un objet interdit" },
  { sujet: "Logiciel de vérification des factures", objets: "factures", mal: "Erronée", bien: "Correcte", sig: "Alerte", nonSig: "Pas d'alerte", fp: "signalées par une alerte alors qu'elles sont correctes", fn: "passées sans alerte alors qu'elles sont erronées", vp: "erronées et bien signalées", signales: "signalées par une alerte", pct: "est réellement erroné" },
  { sujet: "Contrôle des déclarations de sinistre", objets: "dossiers", mal: "Frauduleux", bien: "Honnête", sig: "Suspect", nonSig: "Non suspect", fp: "jugés suspects alors qu'ils sont honnêtes", fn: "jugés non suspects alors qu'ils sont frauduleux", vp: "frauduleux et bien jugés suspects", signales: "jugés suspects", pct: "est réellement frauduleux" },
  { sujet: "Balance de contrôle des colis", objets: "colis", mal: "Poids faux", bien: "Poids juste", sig: "Rejeté", nonSig: "Validé", fp: "rejetés alors que leur poids est juste", fn: "validés alors que leur poids est faux", vp: "au poids faux et bien rejetés", signales: "rejetés", pct: "a réellement un poids faux" },
  { sujet: "Portique antivol d'un magasin", objets: "passages", mal: "Article non payé", bien: "Rien à signaler", sig: "Alarme", nonSig: "Pas d'alarme", fp: "suivis d'une alarme alors que tout est payé", fn: "passés sans alarme alors qu'un article n'est pas payé", vp: "suivis d'une alarme à juste titre", signales: "suivis d'une alarme", pct: "cache réellement un article non payé" },
  { sujet: "Test de dépistage", objets: "personnes", mal: "Malade", bien: "Non malade", sig: "Test positif", nonSig: "Test négatif", fp: "testées positives alors qu'elles ne sont pas malades", fn: "testées négatives alors qu'elles sont malades", vp: "malades et testées positives", signales: "testées positives", pct: "est réellement malade" },
  { sujet: "Contrôle de bouteilles par caméra", objets: "bouteilles", mal: "Mal remplie", bien: "Bien remplie", sig: "Éjectée", nonSig: "Gardée", fp: "éjectées alors qu'elles sont bien remplies", fn: "gardées alors qu'elles sont mal remplies", vp: "mal remplies et bien éjectées", signales: "éjectées", pct: "est réellement mal rempli" },
  { sujet: "Contrôle des billets dans le train", objets: "voyageurs", mal: "Sans titre valable", bien: "En règle", sig: "Verbalisé", nonSig: "Non verbalisé", fp: "verbalisés alors qu'ils sont en règle", fn: "non verbalisés alors qu'ils sont sans titre valable", vp: "sans titre et bien verbalisés", signales: "verbalisés", pct: "voyage réellement sans titre valable" },
  { sujet: "Détecteur de pannes de smartphones", objets: "smartphones", mal: "En panne", bien: "En état", sig: "Renvoyé à l'atelier", nonSig: "Vendu", fp: "renvoyés à l'atelier alors qu'ils marchent", fn: "vendus alors qu'ils sont en panne", vp: "en panne et bien renvoyés", signales: "renvoyés à l'atelier", pct: "est réellement en panne" },
];

// =====================================================================
// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN (comme du CP à la 4e).
// Frédéric : « trop de phrases ; il manque des questions courtes, style vrai
// ou faux, avec dessin » ; « il y a des élèves faibles » ; « adapte le même
// système de la terminale jusqu'au CP ». La phrase, courte, se vérifie en
// LISANT l'arbre pondéré (ou le tableau d'effectifs) : P_A(B) n'est pas
// P(A ∩ B), une branche qui manque, un chemin, les probabilités totales,
// l'indépendance. Aides : ../../seconde/maths/vf-dessin.ts ; correcteur :
// correcteurs/vf-probabilites-conditionnelles.ts.
// =====================================================================
const gabVfArbre = gabaritVf("stmg", "proba_arbre");
const gabVfChemin = gabaritVf("stmg", "proba_arbre_calcul");
const gabVfIndep = gabaritVf("stmg", "proba_independance");
const gabVfCondTab = gabaritVf("stmg", "proba_conditionnelle_tableau");
const gabVfEpreuves = gabaritVf("stmg", "proba_epreuves_independantes");
/** Le trait des contraires sur l'arbre (texte) : A̅ ; dans les phrases : $\bar{A}$. */
const BARRE_VF = "̄";
const barL = (x: string) => `\\bar{${x}}`;
const dixiemeVf = () => ent(1, 9) / 10;
/** Les six probabilités d'un arbre à deux niveaux : [P(X), P(X̄), P_X(Y), P_X(Ȳ), P_X̄(Y), P_X̄(Ȳ)]. */
function sixVf(pX: number, pYX: number, pYnX: number): number[] {
  return [pX, 1 - pX, pYX, 1 - pYX, pYnX, 1 - pYnX].map(r6);
}
/** L'arbre dessiné ; `cache` = l'indice (0 à 5) de la branche remplacée par « ? ». */
function arbreVf(p: number[], X = "A", Y = "B", cache = -1): CanvasFigure {
  const w = (k: number) => (k === cache ? "?" : nbT(p[k]));
  const fils = (k: number) => [
    { label: Y, proba: w(k) },
    { label: Y + BARRE_VF, proba: w(k + 1) },
  ];
  return {
    kind: "arbre_proba",
    titre: "Arbre pondéré",
    racineEnfants: [
      { label: X, proba: w(0), enfants: fils(2) },
      { label: X + BARRE_VF, proba: w(1), enfants: fils(4) },
    ],
  } as CanvasFigure;
}
/** ★1 : ce que porte une branche du second niveau. Pièges : P(X ∩ Y), P(Y), P_Y(X). */
function genVfArbreNotation() {
  const p = sixVf(dixiemeVf(), dixiemeVf(), dixiemeVf());
  const X = pile() ? "A" : barL("A");
  const Y = pile() ? "B" : barL("B");
  const juste = `P_{${X}}(${Y})`;
  const vrai = pile();
  const n = vrai ? juste : un([`P(${X} \\cap ${Y})`, `P(${Y})`, `P_{${Y}}(${X})`]);
  return vf(
    `Vrai ou faux : la branche de $${X}$ vers $${Y}$ porte $${n}$.`,
    vrai,
    `Une branche du second niveau porte une probabilité conditionnelle : celle de $${Y}$ sachant $${X}$, notée $${juste}$.`,
    arbreVf(p),
  );
}
/** ★1 : la branche « ? » = 1 − sa sœur. Pièges : la sœur elle-même, ±0,1. */
function genVfArbreCompleter() {
  const p = sixVf(dixiemeVf(), dixiemeVf(), dixiemeVf());
  const k = ent(0, 5);
  const soeur = k % 2 ? k - 1 : k + 1;
  const juste = p[k];
  const faux = [p[soeur], r6(juste + 0.1), r6(juste - 0.1)].filter((x) => x !== juste && x > 0 && x < 1);
  const vrai = pile() || !faux.length;
  const v = vrai ? juste : un(faux);
  return vf(
    `Vrai ou faux : la branche « ? » porte $${nbL(v)}$.`,
    vrai,
    `Les branches issues d'un même nœud ont pour somme $1$ : $1 - ${nbL(p[soeur])} = ${nbL(juste)}$.`,
    arbreVf(p, "A", "B", k),
  );
}
/** ★1 : l'arbre est-il bien pondéré (chaque nœud : somme 1) ? */
function genVfArbrePondere() {
  const p = sixVf(dixiemeVf(), dixiemeVf(), dixiemeVf());
  const vrai = pile();
  if (!vrai) {
    const k = ent(0, 5);
    p[k] = r6(p[k] + (p[k] >= 0.9 ? -0.1 : p[k] <= 0.1 ? 0.1 : un([0.1, -0.1])));
  }
  return vf(
    `Vrai ou faux : les probabilités de cet arbre sont cohérentes.`,
    vrai,
    vrai ? `Sur chaque nœud, les branches font $1$ en tout : l'arbre est bien pondéré.` : `Sur un des nœuds, les deux branches ne font pas $1$ en tout.`,
    arbreVf(p),
  );
}
/** ★1 : la probabilité d'un chemin = produit des branches. Pièges : la somme, la branche seule. */
function genVfChemin() {
  const p = sixVf(dixiemeVf(), dixiemeVf(), dixiemeVf());
  const i = ent(0, 1), j = ent(0, 1);
  const X = i ? barL("A") : "A", Y = j ? barL("B") : "B";
  const a = p[i], b = p[2 + 2 * i + j];
  const juste = r6(a * b);
  const faux = [r6(a + b), b, a].filter((x) => x !== juste && x < 1);
  const vrai = pile() || !faux.length;
  const v = vrai ? juste : un(faux);
  return vf(`Vrai ou faux : $P(${X} \\cap ${Y}) = ${nbL(v)}$.`, vrai, `On multiplie les branches du chemin : $${nbL(a)} \\times ${nbL(b)} = ${nbL(juste)}$.`, arbreVf(p));
}
/** ★2 : probabilités totales. Pièges : additionner les branches seules, un seul chemin. */
function genVfTotales(contraire: boolean) {
  return () => {
    const p = sixVf(dixiemeVf(), dixiemeVf(), dixiemeVf());
    const j = contraire ? 1 : 0;
    const Y = contraire ? barL("B") : "B";
    const c1 = r6(p[0] * p[2 + j]), c2 = r6(p[1] * p[4 + j]);
    const juste = r6(c1 + c2);
    const faux = [r6(p[2 + j] + p[4 + j]), c1, c2].filter((x) => x !== juste && x > 0 && x < 1);
    const vrai = pile() || !faux.length;
    const v = vrai ? juste : un(faux);
    return vf(
      `Vrai ou faux : $P(${Y}) = ${nbL(v)}$.`,
      vrai,
      `Deux chemins mènent à $${Y}$ : $${nbL(p[0])} \\times ${nbL(p[2 + j])} + ${nbL(p[1])} \\times ${nbL(p[4 + j])} = ${nbL(juste)}$.`,
      arbreVf(p),
    );
  };
}
/** ★2 : indépendance lue sur l'arbre : P_A(B) = P_Ā(B) ? */
function genVfIndepArbre() {
  const pYX = dixiemeVf();
  const vrai = pile();
  let pYnX = vrai ? pYX : dixiemeVf();
  while (!vrai && pYnX === pYX) pYnX = dixiemeVf();
  const p = sixVf(dixiemeVf(), pYX, pYnX);
  return vf(
    `Vrai ou faux : sur cet arbre, $A$ et $B$ sont indépendants.`,
    vrai,
    `$P_{A}(B) = ${nbL(pYX)}$ et $P_{\\bar{A}}(B) = ${nbL(pYnX)}$ : ${vrai ? "égales, donc savoir $A$ ne change rien à $B$" : "différentes, donc savoir $A$ change la probabilité de $B$"}.`,
    arbreVf(p),
  );
}
/** Le tableau d'effectifs A / Ā × B / B̄, avec ses totaux. */
function tableauVfP(a: number, b: number, c: number, d: number): CanvasFigure {
  return {
    kind: "tableau_donnees",
    title: "Effectifs",
    headers: ["", "B", "B" + BARRE_VF, "Total"],
    rows: [
      { label: "A", values: [a, b, a + b].map(String) },
      { label: "A" + BARRE_VF, values: [c, d, c + d].map(String) },
      { label: "Total", values: [a + c, b + d, a + b + c + d].map(String) },
    ],
  } as CanvasFigure;
}
/** ★2 : indépendance lue sur le tableau (proportions de B égales dans A et dans Ā). */
function genVfIndepTableau() {
  const r1 = 10 * ent(2, 6), r2 = 10 * ent(2, 6), qq = ent(2, 8) / 10;
  let a = r6(r1 * qq), b = r1 - a;
  const c = r6(r2 * qq), d = r2 - c;
  const vrai = pile();
  if (!vrai) {
    const e = b > 5 ? 5 : -5;
    a += e;
    b -= e;
  }
  return vf(
    `Vrai ou faux : $A$ et $B$ sont indépendants.`,
    vrai,
    `$P_{A}(B) = \\dfrac{${a}}{${a + b}}$ et $P_{\\bar{A}}(B) = \\dfrac{${c}}{${c + d}}$ : ${vrai ? "égales, $A$ et $B$ sont indépendants" : "différentes, $A$ et $B$ ne sont pas indépendants"}.`,
    tableauVfP(a, b, c, d),
  );
}
const net2Vf = (x: number) => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9 && x > 0 && x < 1;
/** ★2 : P_A(B) sur le tableau = case ÷ total de la ligne A. Pièges : P_B(A), P(A ∩ B). */
function genVfCondTableau() {
  for (;;) {
    const [a, b, c, d] = [0, 0, 0, 0].map(() => 5 * ent(1, 12));
    const juste = a / (a + b);
    const faux = [a / (a + c), a / (a + b + c + d)].filter((x) => net2Vf(x) && Math.abs(x - juste) > 1e-9);
    if (!net2Vf(juste) || !faux.length) continue;
    const vrai = pile();
    const v = vrai ? juste : un(faux);
    return vf(`Vrai ou faux : $P_{A}(B) = ${nbL(v)}$.`, vrai, `Parmi les $${a + b}$ de $A$, $${a}$ sont dans $B$ : $P_{A}(B) = \\dfrac{${a}}{${a + b}} = ${nbL(juste)}$.`, tableauVfP(a, b, c, d));
  }
}
/** ★1 : P(A ∩ B) sur le tableau = case ÷ effectif total. Piège : ÷ total de la ligne. */
function genVfInterTableau() {
  for (;;) {
    const [a, b, c, d] = [0, 0, 0, 0].map(() => 5 * ent(1, 12));
    const g = a + b + c + d;
    const juste = a / g;
    const faux = [a / (a + b), a / (a + c)].filter((x) => net2Vf(x) && Math.abs(x - juste) > 1e-9);
    if (!net2Vf(juste) || !faux.length) continue;
    const vrai = pile();
    const v = vrai ? juste : un(faux);
    return vf(`Vrai ou faux : $P(A \\cap B) = ${nbL(v)}$.`, vrai, `$${a}$ individus sont à la fois dans $A$ et dans $B$, sur $${g}$ : $\\dfrac{${a}}{${g}} = ${nbL(juste)}$.`, tableauVfP(a, b, c, d));
  }
}
/** ★1 : deux épreuves identiques indépendantes, une issue = produit. Pièges : la somme, une seule branche. */
function genVfEpreuvesIssue() {
  const s = dixiemeVf();
  const p = sixVf(s, s, s);
  const i = ent(0, 1), j = ent(0, 1);
  const a = p[i], b = p[2 + 2 * i + j];
  const juste = r6(a * b);
  const faux = [r6(a + b), a, b].filter((x) => x !== juste && x < 1);
  const vrai = pile() || !faux.length;
  const v = vrai ? juste : un(faux);
  const issue = `${i ? barL("S") : "S"}${j ? barL("S") : "S"}`;
  return vf(`Vrai ou faux : l'issue $${issue}$ a pour probabilité $${nbL(v)}$.`, vrai, `On multiplie le long du chemin : $${nbL(a)} \\times ${nbL(b)} = ${nbL(juste)}$.`, arbreVf(p, "S", "S"));
}
/** ★2 : exactement un succès sur deux épreuves = 2p(1 − p). Piège : un seul des deux chemins. */
function genVfEpreuvesUn() {
  const s = dixiemeVf();
  const p = sixVf(s, s, s);
  const juste = r6(2 * s * (1 - s));
  const faux = [r6(s * (1 - s)), r6(s * s), r6((1 - s) * (1 - s))].filter((x) => x !== juste);
  const vrai = pile() || !faux.length;
  const v = vrai ? juste : un(faux);
  return vf(
    `Vrai ou faux : obtenir exactement un $S$ a pour probabilité $${nbL(v)}$.`,
    vrai,
    `Deux chemins : $S\\bar{S}$ et $\\bar{S}S$, chacun $${nbL(s)} \\times ${nbL(r6(1 - s))} = ${nbL(r6(s * (1 - s)))}$ ; en tout $${nbL(juste)}$.`,
    arbreVf(p, "S", "S"),
  );
}

export const probabilitesConditionnellesBank: TutorBankItemV4[] = [
  gabVfArbre("stmg_probaT_interpreter_tpl_vf_notation", "probaT_arbre_interpreter", 1, "Une branche du second niveau porte une probabilité « sachant » : P_A(B).", genVfArbreNotation),
  gabVfArbre("stmg_probaT_completer_tpl_vf_manque", "probaT_arbre_completer", 1, "Les branches issues d'un même nœud font 1 en tout.", genVfArbreCompleter),
  gabVfArbre("stmg_probaT_ponderer_tpl_vf_coherent", "probaT_arbre_ponderer", 1, "Vérifie chaque nœud : ses branches doivent faire 1 en tout.", genVfArbrePondere),
  gabVfChemin("stmg_probaT_chemin_tpl_vf_produit", "probaT_chemin", 1, "La probabilité d'un chemin : on MULTIPLIE les branches.", genVfChemin),
  gabVfChemin("stmg_probaT_totales_tpl_vf_totales", "probaT_probabilites_totales", 2, "Additionne les chemins qui mènent à l'événement.", genVfTotales(false)),
  gabVfChemin("stmg_probaT_somme_tpl_vf_contraire", "probaT_somme_chemins", 2, "Repère tous les chemins qui finissent par B barre et additionne-les.", genVfTotales(true)),
  gabVfIndep("stmg_probaT_indep_def_tpl_vf_arbre", "probaT_indep_definition", 2, "Indépendants : la probabilité de B est la même sachant A ou sachant A barre.", genVfIndepArbre),
  gabVfIndep("stmg_probaT_indep_justifier_tpl_vf_tableau", "probaT_indep_justifier", 2, "Compare la proportion de B dans la ligne A et dans la ligne A barre.", genVfIndepTableau),
  gabVfCondTab("stmg_probaC_calculer_tpl_vf_sachant", "probaC_calculer_tableau", 2, "P_A(B) : la case A et B divisée par le total de la ligne A.", genVfCondTableau),
  gabVfCondTab("stmg_probaC_notation_tpl_vf_inter", "probaC_notation", 1, "P(A ∩ B) : la case A et B divisée par l'effectif total.", genVfInterTableau),
  gabVfEpreuves("stmg_probaI_produit_tpl_vf_issue", "probaI_produit", 1, "Épreuves indépendantes : on multiplie le long du chemin.", genVfEpreuvesIssue),
  gabVfEpreuves("stmg_probaI_bernoulli_tpl_vf_un", "probaI_bernoulli_repetition", 2, "Exactement un succès : deux chemins, on les additionne.", genVfEpreuvesUn),
  /* ═══════════════════ probaC_reconnaitre ═══════════════════ */

  {
    kind: "template",
    id: "stmg_probaC_reconnaitre_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_tableau",
    microId: "probaC_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    hint: "Les mots « parmi », « sachant que », « sur les … » annoncent une probabilité conditionnelle.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const t = tirerTableau();
      const conditionnelle = Math.random() < 0.5;
      const phrase = conditionnelle
        ? `On choisit ${unInd(t.ctx)} PARMI ${t.ctx.genre === "f" ? "celles" : "ceux"} qui sont ${pl(t.ctx.L[0])}, et l'on regarde ${siIlElle(t.ctx)} est ${sg(t.ctx.C[1])}`
        : `On choisit ${unInd(t.ctx)} au hasard dans l'ensemble, et l'on regarde ${siIlElle(t.ctx)} est à la fois ${sg(t.ctx.L[0])} et ${sg(t.ctx.C[1])}`;
      return {
        text: `Dans la situation suivante, de quelle probabilité s'agit-il ?\n\n${phrase}.`,
        format: "qcm",
        choices: shuffle([
          "d'une probabilité conditionnelle",
          "d'une probabilité d'intersection",
          "d'une probabilité d'union",
          "d'une probabilité contraire",
        ]),
        expected: [conditionnelle ? "d'une probabilité conditionnelle" : "d'une probabilité d'intersection"],
        comparator: "mcq_exact",
        canvas: canvasTableau(t),
        explanation: exp(
          "Une probabilité conditionnelle restreint l'univers à une sous-population ; une probabilité d'intersection porte sur l'ensemble et demande les deux caractères à la fois.",
          "On cherche si l'énoncé RÉDUIT la population de départ — « parmi », « sachant que » — ou s'il tire dans tout l'ensemble.",
          conditionnelle
            ? `Ici on tire parmi les $${t.ligne1}$ ${t.ctx.individu} ${pl(t.ctx.L[0])} : l'univers est réduit, c'est une conditionnelle.`
            : `Ici on tire parmi les $${t.total}$ ${t.ctx.individu} : l'univers est complet, on demande une intersection.`,
          `Il s'agit ${conditionnelle ? "d'une probabilité conditionnelle" : "d'une probabilité d'intersection"}.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "stmg_probaC_reconnaitre_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_tableau",
    microId: "probaC_reconnaitre",
    difficulty: 3,
    theme: "neutral",
    hint: "Cherche celle qui restreint la population AVANT de compter : « parmi », « sachant que ».",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      // ANGLE 2 — TRIER quatre phrases, au lieu de classer la seule proposée.
      // Le premier item pose une phrase et demande son type ; celui-ci en aligne
      // quatre dont une seule restreint la population. Reconnaître une
      // conditionnelle isolée est plus facile que la repérer au milieu d'autres,
      // et c'est pourtant l'exercice réel devant un énoncé de bac.
      const t = tirerTableau();
      const c = t.ctx;
      const bonne =
        `Parmi les ${c.individu} ${pl(c.L[0])}, quelle est la part ${deInd(c)} ${pl(c.C[1])} ?`;
      const et = `Quelle est la probabilité qu'${ilElle(c)} soit ${sg(c.L[0])} ET ${sg(c.C[1])} ?`;
      return {
        text:
          `On choisit ${unInd(c)} au hasard. ` +
          `Une seule de ces quatre questions porte sur une probabilité CONDITIONNELLE. Laquelle ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          et,
          `Quelle est la probabilité qu'${ilElle(c)} soit ${sg(c.C[1])} ?`,
          `Quelle est la probabilité qu'${ilElle(c)} soit ${sg(c.L[0])} OU ${sg(c.C[1])} ?`,
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasTableau(t),
        explanation: exp(
          "Une probabilité conditionnelle se calcule dans une SOUS-POPULATION : le mot « parmi » — ou « sachant que » — annonce que l'on ne compte plus sur l'ensemble.",
          "On cherche dans chaque phrase ce qui sert de population de référence. Si elle est restreinte avant le comptage, la probabilité est conditionnelle ; sinon elle porte sur le total.",
          `« Parmi les ${c.individu} ${pl(c.L[0])} » restreint à $${t.ligne1}$ ${c.individu} : ` +
            `la probabilité vaut $\\dfrac{${t.b}}{${t.ligne1}} \\approx ${fr(Math.round((t.b / t.ligne1) * 100) / 100)}$. ` +
            `Les trois autres se calculent sur les $${t.total}$ ${c.individu} : intersection $\\dfrac{${t.b}}{${t.total}}$, ` +
            `événement seul $\\dfrac{${t.col2}}{${t.total}}$, union $\\dfrac{${t.ligne1 + t.col2 - t.b}}{${t.total}}$.`,
          `Seule la question qui commence par « parmi » est conditionnelle.`
        ),
        choiceDiagnostics: [
          {
            choice: et,
            cause: "le ET croise deux caractères, mais il compte toujours sur l'ensemble : c'est une intersection, pas une conditionnelle",
          },
        ],
      };
    },
  },

  /* ═══════════════════ probaC_notation ═══════════════════ */

  {
    kind: "template",
    id: "stmg_probaC_notation_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_tableau",
    microId: "probaC_notation",
    difficulty: 2,
    theme: "neutral",
    hint: "Dans $P_A(B)$, la lettre en INDICE est la condition — celle qui suit « sachant ».",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const t = tirerTableau();
      const sens = pick(["LC", "CL"] as const);
      const enonce =
        sens === "LC"
          ? `la probabilité qu'${unInd(t.ctx)} soit ${sg(t.ctx.C[1])}, sachant qu'${ilElle(t.ctx)} est ${sg(t.ctx.L[0])}`
          : `la probabilité qu'${unInd(t.ctx)} soit ${sg(t.ctx.L[0])}, sachant qu'${ilElle(t.ctx)} est ${sg(t.ctx.C[1])}`;
      return {
        text:
          `On note $A$ l'évènement « ${lInd(t.ctx)} est ${sg(t.ctx.L[0])} » ` +
          `et $B$ l'évènement « ${lInd(t.ctx)} est ${sg(t.ctx.C[1])} ». ` +
          `Comment note-t-on ${enonce} ?`,
        format: "qcm",
        choices: makeChoices(sens === "LC" ? "$P_A(B)$" : "$P_B(A)$", [
          sens === "LC" ? "$P_B(A)$" : "$P_A(B)$",
          "$P(A \\cap B)$",
          "$P(A) \\times P(B)$",
          "$P(A \\cup B)$",
          "$P(A) + P(B)$",
        ]),
        expected: [sens === "LC" ? "$P_A(B)$" : "$P_B(A)$"],
        comparator: "mcq_exact",
        canvas: canvasTableau(t),
        explanation: exp(
          "La notation $P_A(B)$ se lit « probabilité de $B$ sachant $A$ » : la lettre en INDICE est la condition, celle qui restreint l'univers.",
          "On repère ce qui suit « sachant que » : cela va en indice. Ce qui est cherché reste entre parenthèses.",
          sens === "LC"
            ? `La condition est « ${ilElle(t.ctx)} est ${sg(t.ctx.L[0])} », c'est-à-dire $A$ : la notation est $P_A(B)$.`
            : `La condition est « ${ilElle(t.ctx)} est ${sg(t.ctx.C[1])} », c'est-à-dire $B$ : la notation est $P_B(A)$.`,
          `La bonne notation est ${sens === "LC" ? "$P_A(B)$" : "$P_B(A)$"}.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — TRADUIRE la notation en français, au lieu de la produire. Le
    // premier item part de la phrase et demande l'écriture ; celui-ci part de
    // l'écriture et demande la phrase. Un élève qui coche $P_A(B)$ sans savoir
    // le relire perdra le fil dès qu'un énoncé lui donnera la notation toute
    // faite — ce que fait tout sujet de bac.
    kind: "template",
    id: "stmg_probaC_notation_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_tableau",
    microId: "probaC_notation",
    difficulty: 2,
    theme: "neutral",
    hint: "L'indice est la population dans laquelle on se place ; ce qui est entre parenthèses est ce qu'on y cherche.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const t = tirerTableau();
      const c = t.ctx;
      const sens = pick(["AB", "BA"] as const);
      const evtA = `${lInd(c)} est ${sg(c.L[0])}`;
      const evtB = `${lInd(c)} est ${sg(c.C[1])}`;
      const notation = sens === "AB" ? "$P_A(B)$" : "$P_B(A)$";
      // « celles » ou « ceux » : la phrase ne répète pas le nom.
      const choisi = `${unInd(c)} choisi${c.genre === "f" ? "e" : ""} parmi ${c.genre === "f" ? "celles" : "ceux"}`;
      const vA = `la probabilité d'être ${sg(c.C[1])}, pour ${choisi} ${pl(c.L[0])}`;
      const vB = `la probabilité d'être ${sg(c.L[0])}, pour ${choisi} ${pl(c.C[1])}`;
      const bonne = sens === "AB" ? vA : vB;
      const inverse = sens === "AB" ? vB : vA;
      const et = `la probabilité qu'${unInd(c)} soit ${sg(c.L[0])} ET ${sg(c.C[1])}`;
      return {
        text:
          `On note $A$ l'évènement « ${evtA} » et $B$ l'évènement « ${evtB} ». ` +
          `Que signifie ${notation} ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          inverse,
          et,
          `la probabilité qu'${unInd(c)} soit ${sg(c.L[0])} OU ${sg(c.C[1])}`,
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasTableau(t),
        explanation: exp(
          "Dans l'écriture $P_X(Y)$, la lettre en INDICE désigne la condition — la population dans laquelle on se place — et celle entre parenthèses l'évènement dont on cherche la probabilité.",
          "On lit l'indice en premier : « parmi les $X$ », puis la parenthèse : « quelle part sont des $Y$ ». Inverser les deux change complètement le nombre.",
          `${notation} se calcule ici $\\dfrac{${t.b}}{${sens === "AB" ? t.ligne1 : t.col2}} \\approx ` +
            `${fr(Math.round((t.b / (sens === "AB" ? t.ligne1 : t.col2)) * 100) / 100)}$, ` +
            `alors que l'écriture inverse donnerait $\\dfrac{${t.b}}{${sens === "AB" ? t.col2 : t.ligne1}} \\approx ` +
            `${fr(Math.round((t.b / (sens === "AB" ? t.col2 : t.ligne1)) * 100) / 100)}$ : même numérateur, deux nombres différents.`,
          `${notation} se lit : ${bonne}.`
        ),
        choiceDiagnostics: [
          { choice: inverse, cause: "a échangé la condition et l'évènement cherché : l'indice est la CONDITION" },
          {
            choice: et,
            cause: `l'intersection se note $P(A \\cap B)$ et se divise par l'effectif TOTAL, soit $${t.total}$`,
          },
        ],
      };
    },
  },

  /* ═══════════════ probaC_calculer_tableau ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaC_calculer_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_tableau",
    microId: "probaC_calculer_tableau",
    difficulty: 3,
    theme: "neutral",
    hint: "$P_A(B) = \\dfrac{\\text{Card}(A \\cap B)}{\\text{Card}(A)}$ : le dénominateur est l'effectif de la CONDITION.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const t = tirerTableau();
      const sens = pick(["ligne", "colonne"] as const);
      const i = pick([0, 1] as const);
      const j = pick([0, 1] as const);
      const num = i === 0 ? (j === 0 ? t.a : t.b) : j === 0 ? t.c : t.d;
      const den = sens === "ligne" ? (i === 0 ? t.ligne1 : t.ligne2) : j === 0 ? t.col1 : t.col2;
      const condition = sens === "ligne" ? t.ctx.lignes[i] : t.ctx.colonnes[j];
      const condAttr = sg(sens === "ligne" ? t.ctx.L[i] : t.ctx.C[j]);
      const cibleAttr = sg(sens === "ligne" ? t.ctx.C[j] : t.ctx.L[i]);
      const p = num / den;
      return {
        text:
          `On choisit ${unInd(t.ctx)} au hasard. ` +
          `Sachant qu'${ilElle(t.ctx)} est ${condAttr}, quelle est la probabilité qu'${ilElle(t.ctx)} soit ${cibleAttr} ? ` +
          `(arrondi au centième)`,
        format: "short",
        expected: [fr(Math.round(p * 100) / 100)],
        comparator: "number_equal",
        canvas: canvasTableau(t),
        explanation: exp(
          "En situation d'équiprobabilité, $P_A(B) = \\dfrac{\\text{Card}(A \\cap B)}{\\text{Card}(A)}$ : on se restreint à la sous-population $A$.",
          "Le dénominateur est l'effectif de la CONDITION, pas l'effectif total. Le numérateur est la case qui croise les deux caractères.",
          `Condition « ${condition} » : $${den}$ ${t.ctx.individu}. Case croisée : $${num}$. ` +
            `Donc $\\dfrac{${num}}{${den}} \\approx ${fr(Math.round(p * 100) / 100)}$.`,
          `La probabilité vaut environ $${fr(Math.round(p * 100) / 100)}$.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — le DÉNOMINATEUR, et lui seul. Le premier item fait mener le
    // calcul complet ; celui-ci s'arrête sur le nombre qui décide de tout. Le
    // numérateur est toujours la case croisée et ne pose jamais problème : ce
    // qui se rate, c'est le choix entre l'effectif de la condition et
    // l'effectif total. Un nombre à saisir, pas de propositions où piocher.
    kind: "template",
    id: "stmg_probaC_calculer_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_tableau",
    microId: "probaC_calculer_tableau",
    difficulty: 2,
    theme: "neutral",
    hint: "$P_A(B) = \\dfrac{\\text{Card}(A \\cap B)}{\\text{Card}(A)}$ : au dénominateur, l'effectif de la CONDITION.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const t = tirerTableau();
      const c = t.ctx;
      const parLigne = Math.random() < 0.5;
      const i = pick([0, 1] as const);
      const condition = parLigne ? c.lignes[i] : c.colonnes[i];
      const condAttr = sg(parLigne ? c.L[i] : c.C[i]);
      const denominateur = parLigne ? (i === 0 ? t.ligne1 : t.ligne2) : i === 0 ? t.col1 : t.col2;
      return {
        text:
          `On choisit ${unInd(c)} au hasard, et l'on veut la probabilité d'un évènement ` +
          `SACHANT qu'${ilElle(c)} est ${condAttr}. ` +
          `Quel effectif faut-il mettre au DÉNOMINATEUR ?`,
        format: "short",
        expected: [String(denominateur)],
        comparator: "number_equal",
        canvas: canvasTableau(t),
        explanation: exp(
          "Conditionner, c'est changer d'univers : on ne travaille plus sur l'ensemble de l'étude, mais sur la seule sous-population donnée par la condition. C'est elle qui passe au dénominateur.",
          "On repère ce qui suit « sachant que », on lit son effectif marginal dans le tableau, et on l'écrit au dénominateur — le numérateur viendra ensuite de la case croisée.",
          `La condition « ${condition} » rassemble $${denominateur}$ ${c.individu}, et non les $${t.total}$ de l'étude. ` +
            `Toutes les probabilités conditionnelles sachant « ${condition} » auront donc $${denominateur}$ au dénominateur — ` +
            `et leur somme vaudra $1$, puisqu'elles se partagent cette même population.`,
          `Le dénominateur est $${denominateur}$.`
        ),
      };
    },
  },

  /* ═══════════════════ probaC_distinguer ═══════════════════ */

  {
    kind: "template",
    id: "stmg_probaC_distinguer_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_distinguer",
    microId: "probaC_distinguer",
    difficulty: 3,
    theme: "neutral",
    hint: "Les trois nombres ont le même numérateur, mais trois dénominateurs différents.",
    tags: ["stmg", "maths", "probabilites", "canvas", "piege", "template"],
    generate: () => {
      // ⚠️ LES TROIS QUOTIENTS DOIVENT DIFFÉRER À L'ARRONDI (18/08/2026).
      // Ils partagent le même numérateur, et sur environ 2 % des tirages deux
      // d'entre eux tombaient sur le même centième : le doublon disparaissait
      // au tri et l'élève ne voyait plus que trois propositions. C'est tout
      // l'intérêt de l'item qui s'effondrait — les trois nombres à ne pas
      // confondre n'étaient plus que deux. Signalé par `verifier-generateurs`.
      let t = tirerTableau();
      for (let essai = 0; essai < 60; essai++) {
        const arrondis = [t.a / t.total, t.a / t.ligne1, t.a / t.col1].map(
          (x) => Math.round(x * 100) / 100
        );
        if (new Set(arrondis).size === 3) break;
        t = tirerTableau();
      }
      const quoi = pick(["inter", "PA_B", "PB_A"] as const);
      const inter = t.a / t.total;
      const pAB = t.a / t.ligne1;
      const pBA = t.a / t.col1;
      const valeur = quoi === "inter" ? inter : quoi === "PA_B" ? pAB : pBA;
      const question =
        quoi === "inter"
          ? `$P(A \\cap B)$`
          : quoi === "PA_B"
            ? `$P_A(B)$`
            : `$P_B(A)$`;
      return {
        text:
          `On choisit ${unInd(t.ctx)} au hasard. On note $A$ : « ${ilElle(t.ctx)} est ${sg(t.ctx.L[0])} » et ` +
          `$B$ : « ${ilElle(t.ctx)} est ${sg(t.ctx.C[0])} ». ` +
          `Que vaut ${question} ? (arrondi au centième)`,
        format: "qcm",
        // Les trois probabilités partagent le même numérateur et peuvent
        // coïncider une fois arrondies au centième : on fournit assez de
        // candidats pour qu'il reste toujours quatre lignes distinctes.
        choices: makeChoices(`$${fr(Math.round(valeur * 100) / 100)}$`, [
          `$${fr(Math.round(inter * 100) / 100)}$`,
          `$${fr(Math.round(pAB * 100) / 100)}$`,
          `$${fr(Math.round(pBA * 100) / 100)}$`,
          `$${fr(Math.round((t.ligne1 / t.total) * 100) / 100)}$`,
          `$${fr(Math.round((t.col1 / t.total) * 100) / 100)}$`,
          `$${fr(Math.round((t.b / t.ligne1) * 100) / 100)}$`,
          `$${fr(Math.round((t.c / t.col1) * 100) / 100)}$`,
          `$${fr(Math.round((t.ligne2 / t.total) * 100) / 100)}$`,
          `$${fr(Math.round((t.col2 / t.total) * 100) / 100)}$`,
        ]),
        expected: [`$${fr(Math.round(valeur * 100) / 100)}$`],
        comparator: "mcq_exact",
        canvas: canvasTableau(t),
        explanation: exp(
          "Trois probabilités partagent le même numérateur et diffèrent par leur dénominateur : $P(A \\cap B) = \\dfrac{\\text{Card}(A\\cap B)}{\\text{Card}(\\Omega)}$, $P_A(B) = \\dfrac{\\text{Card}(A\\cap B)}{\\text{Card}(A)}$, $P_B(A) = \\dfrac{\\text{Card}(A\\cap B)}{\\text{Card}(B)}$.",
          "On identifie d'abord ce qui sert de population de référence, donc de dénominateur.",
          `Numérateur commun : $${t.a}$. Dénominateurs : $${t.total}$ pour l'intersection, ` +
            `$${t.ligne1}$ pour $P_A(B)$, $${t.col1}$ pour $P_B(A)$. ` +
            `D'où $P(A \\cap B) \\approx ${fr(Math.round(inter * 100) / 100)}$, ` +
            `$P_A(B) \\approx ${fr(Math.round(pAB * 100) / 100)}$, $P_B(A) \\approx ${fr(Math.round(pBA * 100) / 100)}$.`,
          `${question} vaut environ $${fr(Math.round(valeur * 100) / 100)}$.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — l'ÉVÈNEMENT CONTRAIRE, dans la condition. Le premier item
    // oppose trois quotients de même numérateur ; celui-ci garde la condition
    // et retourne l'évènement. C'est la confusion jumelle, et la plus utile à
    // lever : $P_A(\bar B)$ se déduit de $P_A(B)$ par $1 - $, mais
    // $P_{\bar A}(B)$ ne s'en déduit PAS — même si les deux écritures se
    // ressemblent à s'y méprendre.
    kind: "template",
    id: "stmg_probaC_distinguer_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_distinguer",
    microId: "probaC_distinguer",
    difficulty: 3,
    theme: "neutral",
    hint: "Dans une même population de référence, les deux issues se partagent le total : leurs probabilités font $1$.",
    tags: ["stmg", "maths", "probabilites", "canvas", "piege", "template", "short"],
    generate: () => {
      // ⛔ Un quotient en 0,xx5 (350 ÷ 400 = 0,875) s'arrondit à 0,88 et son
      // complément à 0,13 : la somme fait 1,01 et « retirer à 1 », la méthode
      // enseignée, ne donnerait pas la réponse attendue. On retire le tirage.
      let t = tirerTableau();
      while ((t.a * 1000) % t.ligne1 === 0 && (t.a * 1000) / t.ligne1 % 10 === 5) t = tirerTableau();
      const c = t.ctx;
      // Sur la ligne 1 : P_A(B) = a/ligne1 et P_A(non B) = b/ligne1.
      const pAB = t.a / t.ligne1;
      const pAnonB = t.b / t.ligne1;
      return {
        text:
          `On note $A$ : « ${lInd(c)} est ${sg(c.L[0])} » et ` +
          `$B$ : « ${ilElle(c)} est ${sg(c.C[0])} ». ` +
          `On a calculé $P_A(B) \\approx ${fr(Math.round(pAB * 100) / 100)}$. ` +
          `Que vaut $P_A(\\overline{B})$ ? (arrondi au centième)`,
        format: "short",
        expected: [fr(Math.round(pAnonB * 100) / 100)],
        comparator: "number_equal",
        canvas: canvasTableau(t),
        explanation: exp(
          "À condition fixée, les deux issues d'un caractère se partagent toute la population de référence : $P_A(B) + P_A(\\overline{B}) = 1$. La condition, elle, ne bouge pas.",
          "On retire à $1$ la probabilité connue — ou l'on relit directement le tableau, en gardant le même dénominateur.",
          `Sur la ligne « ${c.lignes[0]} » : $P_A(B) = \\dfrac{${t.a}}{${t.ligne1}}$ et ` +
            `$P_A(\\overline{B}) = \\dfrac{${t.b}}{${t.ligne1}} \\approx ${fr(Math.round(pAnonB * 100) / 100)}$ — même dénominateur, et la somme fait bien $1$. ` +
            `⚠️ Ne pas confondre avec $P_{\\overline{A}}(B) = \\dfrac{${t.c}}{${t.ligne2}} \\approx ${fr(Math.round((t.c / t.ligne2) * 100) / 100)}$, ` +
            `qui change de POPULATION et ne se déduit d'aucune soustraction.`,
          `$P_A(\\overline{B}) \\approx ${fr(Math.round(pAnonB * 100) / 100)}$.`
        ),
      };
    },
  },

  /* ═══════════════ probaC_interpreter_phrase ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaC_interpreter_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_distinguer",
    microId: "probaC_interpreter_phrase",
    difficulty: 3,
    theme: "neutral",
    hint: "La phrase doit dire DANS QUELLE population on se place.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      // Rare : plusieurs leurres tombent sur le même pourcentage → on retire un tableau.
      for (let essai = 0; ; essai++) {
      const t = tirerTableau();
      const p = t.b / t.ligne1;
      // 15/10 : était une question ouverte « Traduis ce résultat par une
      // phrase », corrigée au mot-clé (« parmi » suffisait). Frédéric : jamais
      // de question ouverte vague → QCM : la bonne phrase contre la condition
      // inversée, l'intersection et la probabilité simple.
      const pct = (x: number) => fr(Math.round(x * 1000) / 10);
      const bonne = `Parmi les ${t.ctx.individu} ${pl(t.ctx.L[0])}, environ ${pct(p)} % sont ${pl(t.ctx.C[1])}.`;
      const vus = new Set([pct(p)]);
      const leurres = [
        [t.b / t.col2, `Parmi les ${t.ctx.individu} ${pl(t.ctx.C[1])}, environ ${pct(t.b / t.col2)} % sont ${pl(t.ctx.L[0])}.`],
        [t.b / t.total, `Environ ${pct(t.b / t.total)} % des ${t.ctx.individu} sont à la fois ${pl(t.ctx.L[0])} et ${pl(t.ctx.C[1])}.`],
        [t.col2 / t.total, `Environ ${pct(t.col2 / t.total)} % des ${t.ctx.individu} sont ${pl(t.ctx.C[1])}.`],
        [1 - p, `Parmi les ${t.ctx.individu} ${pl(t.ctx.L[0])}, environ ${pct(1 - p)} % sont ${pl(t.ctx.C[1])}.`],
        [t.ligne1 / t.total, `Environ ${pct(t.ligne1 / t.total)} % des ${t.ctx.individu} sont ${pl(t.ctx.L[0])}.`],
        [t.d / t.ligne2, `Parmi les ${t.ctx.individu} ${pl(t.ctx.L[1])}, environ ${pct(t.d / t.ligne2)} % sont ${pl(t.ctx.C[1])}.`],
        [t.b / t.ligne2, `Parmi les ${t.ctx.individu} ${pl(t.ctx.L[1])}, environ ${pct(t.b / t.ligne2)} % sont ${pl(t.ctx.C[1])}.`],
      ]
        .filter(([v]) => !vus.has(pct(v as number)) && (vus.add(pct(v as number)), true))
        .map(([, s]) => s as string);
      if (leurres.length < 3 && essai < 50) continue;
      return {
        text:
          `On note $A$ : « ${lInd(t.ctx)} est ${sg(t.ctx.L[0])} » et ` +
          // ⚠️ « il » était figé ici : trois des cinq contextes sont féminins
          // (« pièces », « commandes ») et rendaient « il est Non conforme ».
          // Le reste du fichier passe par `ilElle`, cette ligne l'avait oublié.
          `$B$ : « ${ilElle(t.ctx)} est ${sg(t.ctx.C[1])} ». On a calculé $P_A(B) \\approx ${fr(Math.round(p * 100) / 100)}$. ` +
          `Quelle phrase traduit ce résultat dans le contexte ?`,
        format: "qcm",
        choices: makeChoices(bonne, leurres),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasTableau(t),
        explanation: exp(
          "Interpréter une probabilité conditionnelle, c'est nommer la population de référence dans la phrase.",
          "On commence par « parmi les … » ou « sachant que … » : sans cela, la phrase décrirait une autre probabilité.",
          `$P_A(B) = \\dfrac{${t.b}}{${t.ligne1}} \\approx ${fr(Math.round(p * 100) / 100)}$ : ` +
            `le dénominateur est l'effectif de « ${t.ctx.lignes[0]} », c'est donc la population de référence.`,
          `Par exemple : « Parmi les ${t.ctx.individu} ${pl(t.ctx.L[0])}, environ ${fr(Math.round(p * 1000) / 10)} % sont ${pl(t.ctx.C[1])}. »`
        ),
      };
      }
    },
  },

  {
    // ANGLE 2 — TRIER les phrases, quand le premier item fait RÉDIGER. La
    // question ouverte est jugée par mots-clés : elle récompense l'élève qui
    // écrit, et ne dit rien à celui qui reste devant sa feuille. Ici les quatre
    // formulations sont posées, et une seule nomme la bonne population.
    //
    // Les deux se complètent, comme pour les données croisées : produire d'un
    // côté, reconnaître de l'autre.
    kind: "template",
    id: "stmg_probaC_interpreter_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_distinguer",
    microId: "probaC_interpreter_phrase",
    difficulty: 3,
    theme: "neutral",
    hint: "Calcule d'abord le quotient, puis lis chaque phrase en cherchant SUR QUI porte le pourcentage.",
    tags: ["stmg", "maths", "probabilites", "canvas", "piege", "template"],
    generate: () => {
      // Les trois pourcentages en jeu doivent différer à l'arrondi : sinon deux
      // phrases deviennent vraies en même temps.
      let t = tirerTableau();
      for (let essai = 0; essai < 60; essai++) {
        const p = [t.b / t.ligne1, t.b / t.col2, t.col2 / t.total].map(
          (x) => Math.round(x * 1000) / 10
        );
        if (new Set(p).size === 3) break;
        t = tirerTableau();
      }
      const c = t.ctx;
      const pct = (x: number) => fr(Math.round(x * 1000) / 10);
      const pLigne = pct(t.b / t.ligne1);
      const pColonne = pct(t.b / t.col2);
      const pMarginale = pct(t.col2 / t.total);
      const bonne =
        `Parmi les ${c.individu} ${pl(c.L[0])}, environ $${pLigne}\\,\\%$ sont ${pl(c.C[1])}.`;
      const inversee =
        `Parmi les ${c.individu} ${pl(c.C[1])}, environ $${pLigne}\\,\\%$ sont ${pl(c.L[0])}.`;
      const mauvaisNombre =
        `Parmi les ${c.individu} ${pl(c.L[0])}, environ $${pColonne}\\,\\%$ sont ${pl(c.C[1])}.`;
      const marginale = `Environ $${pLigne}\\,\\%$ de tous les ${c.individu} sont ${pl(c.C[1])}.`;
      return {
        text:
          `On a calculé $P_A(B) \\approx ${fr(Math.round((t.b / t.ligne1) * 100) / 100)}$, avec ` +
          `$A$ : « ${lInd(c)} est ${sg(c.L[0])} » et ` +
          `$B$ : « ${ilElle(c)} est ${sg(c.C[1])} ». ` +
          `Laquelle de ces quatre phrases traduit EXACTEMENT ce résultat ?`,
        format: "qcm",
        choices: makeChoices(bonne, [inversee, mauvaisNombre, marginale]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasTableau(t),
        explanation: exp(
          "Traduire $P_A(B)$, c'est nommer la population de référence : celle de l'indice. La phrase doit commencer par « parmi les $A$ », et le pourcentage porte sur eux seuls.",
          "On calcule le quotient, puis on lit chaque phrase en cherchant qui suit « parmi » : c'est le dénominateur annoncé.",
          `$P_A(B) = \\dfrac{${t.b}}{${t.ligne1}} \\approx ${pLigne}\\,\\%$. ` +
            `En inversant la référence : $\\dfrac{${t.b}}{${t.col2}} \\approx ${pColonne}\\,\\%$. ` +
            `Et sur l'ensemble de l'étude : $\\dfrac{${t.col2}}{${t.total}} \\approx ${pMarginale}\\,\\%$. ` +
            `Trois nombres, trois phrases — une seule correspond à $P_A(B)$.`,
          `Seule la première formulation dit vrai.`
        ),
        choiceDiagnostics: [
          { choice: inversee, cause: `a gardé le bon nombre mais échangé les populations : cette phrase-là annoncerait $${pColonne}\\,\\%$` },
          { choice: mauvaisNombre, cause: "a divisé par l'effectif de la colonne au lieu de celui de la ligne" },
          { choice: marginale, cause: "a transformé une probabilité conditionnelle en probabilité sur l'ensemble" },
        ],
      };
    },
  },

  /* ═══════════════ probaC_test_diagnostique ═══════════════ */

  {
    kind: "fixed",
    id: "stmg_probaC_test_fix_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_distinguer",
    microId: "probaC_test_diagnostique",
    difficulty: 3,
    theme: "neutral",
    hint: "« Le test détecte les lots défectueux » et « les lots détectés sont défectueux » ne se lisent pas dans le même sens.",
    tags: ["stmg", "maths", "probabilites", "qualite", "piege", "fixed"],
    text:
      "Sur une chaîne de conditionnement, $2\\,\\%$ des lots sont réellement défectueux. " +
      "Un contrôle automatique détecte $90\\,\\%$ des lots défectueux, mais signale aussi à tort $5\\,\\%$ des lots sains. " +
      "Sur $10\\,000$ lots : $180$ défectueux sont détectés, $20$ défectueux passent au travers, " +
      "$490$ lots sains sont signalés à tort et $9\\,310$ lots sains passent. " +
      "Parmi les lots SIGNALÉS par le contrôle, quelle est la proportion de lots réellement défectueux ?",
    format: "qcm",
    choices: [
      "environ $27\\,\\%$",
      "$90\\,\\%$, puisque le contrôle détecte 90 % des défectueux",
      "environ $2\\,\\%$",
      "environ $95\\,\\%$",
    ],
    expected: ["environ $27\\,\\%$"],
    comparator: "mcq_exact",
    canvas: {
      kind: "tableau_donnees",
      title: "Contrôle automatique sur 10 000 lots",
      headers: ["", "Signalé par le contrôle", "Non signalé", "Total"],
      rows: [
        { label: "Réellement défectueux", values: ["180", "20", "200"] },
        { label: "Réellement sain", values: ["490", "9 310", "9 800"] },
        { label: "Total", values: ["670", "9 330", "10 000"] },
      ],
    } satisfies CanvasFigure,
    explanation: exp(
      "Le vocabulaire des tests distingue la SENSIBILITÉ — la probabilité d'être signalé sachant qu'on est défectueux — de la valeur prédictive — la probabilité d'être défectueux sachant qu'on est signalé. Ce sont $P_D(S)$ et $P_S(D)$, et elles n'ont aucune raison d'être égales.",
      "On se place dans la population des lots SIGNALÉS, et l'on regarde quelle part est réellement défectueuse.",
      "Lots signalés : $180 + 490 = 670$. Parmi eux, $180$ sont réellement défectueux : " +
        "$\\dfrac{180}{670} \\approx 0{,}269$, soit environ $27\\,\\%$. " +
        "Les $90\\,\\%$ de l'énoncé sont $P_D(S)$ : c'est l'autre sens.",
      "Moins d'un lot signalé sur trois est réellement défectueux — parce que les lots sains sont bien plus nombreux, leurs 5 % de fausses alertes pèsent lourd."
    ),
    choiceDiagnostics: [
      {
        choice: "$90\\,\\%$, puisque le contrôle détecte 90 % des défectueux",
        cause: "a confondu P_D(S) et P_S(D) : c'est exactement le piège des faux positifs",
        prereqMicroId: "probaC_distinguer",
      },
      {
        choice: "environ $2\\,\\%$",
        cause: "a donné la proportion de défectueux dans l'ENSEMBLE, pas parmi les signalés",
      },
    ],
  },

  {
    kind: "template",
    id: "stmg_probaC_test_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_conditionnelle_distinguer",
    microId: "probaC_test_diagnostique",
    difficulty: 3,
    theme: "neutral",
    hint: "Un « faux positif » est signalé alors qu'il est sain ; un « faux négatif » passe alors qu'il est défectueux.",
    tags: ["stmg", "maths", "probabilites", "qualite", "canvas", "template", "short"],
    generate: () => {
      const total = pick([2000, 4000, 5000, 10000] as const);
      const tauxDefaut = pick([1, 2, 4, 5] as const);
      const defectueux = (total * tauxDefaut) / 100;
      const sains = total - defectueux;
      const sensibilite = pick([80, 90, 95] as const);
      const fausseAlerte = pick([2, 4, 5, 10] as const);
      // ⚠️ On ARRONDIT puis on déduit le reste par soustraction : un calcul
      // direct donnerait des effectifs décimaux (1 980 × 4 % = 79,2 lots), et
      // un tableau de contrôle qualité à 79,2 lots n'a aucun sens.
      const vraiPositif = Math.round((defectueux * sensibilite) / 100);
      const fauxNegatif = defectueux - vraiPositif;
      const fauxPositif = Math.round((sains * fausseAlerte) / 100);
      const vraiNegatif = sains - fauxPositif;
      // ⭐ 15/10/2026 — quatorze dispositifs de contrôle (anti-spam, fraude
      // bancaire, faux billets, antidopage…) et cinq questions : la micro
      // ne servait que trois phrases, toutes sur des « lots ».
      const T = pick(TESTS);
      const quoi = pick(["fauxPositif", "fauxNegatif", "signales", "vraiPositif", "partSignales"] as const);
      const signalesTot = vraiPositif + fauxPositif;
      const part = Math.round((vraiPositif / signalesTot) * 100);
      const valeur =
        quoi === "fauxPositif" ? fauxPositif
        : quoi === "fauxNegatif" ? fauxNegatif
        : quoi === "vraiPositif" ? vraiPositif
        : quoi === "signales" ? signalesTot
        : part;
      const question =
        quoi === "fauxPositif"
          ? `Combien de ${T.objets} sont des FAUX POSITIFS, c'est-à-dire ${T.fp} ?`
          : quoi === "fauxNegatif"
            ? `Combien de ${T.objets} sont des FAUX NÉGATIFS, c'est-à-dire ${T.fn} ?`
            : quoi === "vraiPositif"
              ? `Combien de ${T.objets} sont des VRAIS POSITIFS, c'est-à-dire ${T.vp} ?`
              : quoi === "signales"
                ? `Combien de ${T.objets} sont ${T.signales} au total ?`
                : `PARMI les ${T.objets} ${T.signales}, quel pourcentage ${T.pct} ? (arrondi à l'unité, en %)`;
      const ouverture = pick([
        `${T.sujet} : le tableau croise l'état réel et la décision, sur $${total}$ ${T.objets}.`,
        `${T.sujet} : le tableau donne les résultats obtenus sur $${total}$ ${T.objets}.`,
      ]);
      return {
        text: `${ouverture} ${question}`,
        format: "short",
        expected: [String(valeur)],
        comparator: "number_equal",
        canvas: {
          kind: "tableau_donnees",
          title: `${T.sujet} — ${total} ${T.objets}`,
          headers: ["", T.sig, T.nonSig, "Total"],
          rows: [
            { label: T.mal, values: [String(vraiPositif), String(fauxNegatif), String(defectueux)] },
            { label: T.bien, values: [String(fauxPositif), String(vraiNegatif), String(sains)] },
            { label: "Total", values: [String(signalesTot), String(fauxNegatif + vraiNegatif), String(total)] },
          ],
        } satisfies CanvasFigure,
        explanation: exp(
          "Un FAUX POSITIF est signalé à tort ; un FAUX NÉGATIF passe le contrôle alors qu'il aurait dû être signalé. Ces deux erreurs n'ont ni le même effectif ni les mêmes conséquences.",
          quoi === "partSignales"
            ? "On se place DANS la colonne des signalés : c'est la population de référence, donc le dénominateur."
            : "On lit la case correspondante dans le tableau croisé « état réel » × « décision du test ».",
          quoi === "fauxPositif"
            ? `Ligne « ${T.bien} », colonne « ${T.sig} » : $${fauxPositif}$.`
            : quoi === "fauxNegatif"
              ? `Ligne « ${T.mal} », colonne « ${T.nonSig} » : $${fauxNegatif}$.`
              : quoi === "vraiPositif"
                ? `Ligne « ${T.mal} », colonne « ${T.sig} » : $${vraiPositif}$.`
                : quoi === "signales"
                  ? `Colonne « ${T.sig} » : $${vraiPositif} + ${fauxPositif} = ${signalesTot}$.`
                  : `$\\dfrac{${vraiPositif}}{${signalesTot}} \\approx ${fr(Math.round((vraiPositif / signalesTot) * 1000) / 1000)}$, soit environ $${part}\\,\\%$. ` +
                    `⚠️ Ce n'est pas la sensibilité du test ($${sensibilite}\\,\\%$), qui se lit dans l'autre sens : parmi les « ${T.mal} ».`,
          quoi === "partSignales" ? `Environ $${part}\\,\\%$.` : `La réponse est $${valeur}$ ${T.objets}.`
        ),
      };
    },
  },

  /* ═══════════ probaI_arbre_deux_epreuves ═══════════ */

  {
    kind: "template",
    id: "stmg_probaI_arbre_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_epreuves_independantes",
    microId: "probaI_arbre_deux_epreuves",
    difficulty: 2,
    theme: "neutral",
    hint: "Quand les deux épreuves sont indépendantes, les probabilités du second niveau sont les MÊMES sur les deux branches.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      // ⭐ 15/10/2026 — tirages AVEC remise dans 28 stocks différents, ou
      // épreuves répétées (appels, livraisons, penaltys…) : deux habillages.
      const p = pick(PROBAS);
      let ctx: Contexte;
      let situation: string;
      if (Math.random() < 0.5) {
        const u = pick(URNES);
        ctx = ctxUrne(u);
        situation =
          `${u.contenant} contient des ${u.objets}. On en prélève DEUX au hasard, AVEC remise ; ` +
          `à chaque prélèvement, la probabilité d'obtenir ${u.un} vaut $${fr(p)}$.`;
      } else {
        const r = pick(REPETITIONS);
        ctx = ctxRep(r);
        situation =
          `${introRep(r, 2)}. Les résultats sont indépendants d'une fois à l'autre. ${r.chaque}, la probabilité de l'issue « ${r.evt} » vaut $${fr(p)}$.`;
      }
      return {
        text: `${situation} Que peut-on dire de l'arbre représentant cette expérience ?`,
        format: "qcm",
        choices: shuffle([
          "les probabilités du second niveau sont identiques sur les deux branches",
          "les probabilités du second niveau changent selon la première branche",
          "l'arbre n'a qu'un seul niveau",
          "on ne peut pas représenter cette expérience par un arbre",
        ]),
        expected: ["les probabilités du second niveau sont identiques sur les deux branches"],
        comparator: "mcq_exact",
        canvas: canvasArbre(ctx, p, p, p, `Deux épreuves indépendantes (p = ${fr(p)})`),
        explanation: exp(
          "Deux épreuves sont indépendantes lorsque le résultat de la première ne modifie pas les probabilités de la seconde.",
          "Sur l'arbre, cela se voit immédiatement : les branches du second niveau portent les mêmes nombres, quelle que soit la branche empruntée au premier.",
          `Le résultat de la première épreuve ne change rien à la seconde : la branche « ${ctx.courtC[0]} » porte $${fr(p)}$ sur les deux parties du second niveau.`,
          "Les probabilités du second niveau sont identiques sur les deux branches."
        ),
      };
    },
  },

  {
    // ANGLE 2 — le cas SANS remise. Le premier item décrit l'arbre d'un tirage
    // avec remise, où les deux niveaux portent les mêmes nombres ; celui-ci
    // retire la remise et demande ce que ça change. C'est la seule différence
    // qui fasse basculer d'une répétition d'épreuves indépendantes à un arbre
    // pondéré par des conditionnelles — et elle tient à trois mots de l'énoncé.
    kind: "template",
    id: "stmg_probaI_arbre_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_epreuves_independantes",
    microId: "probaI_arbre_deux_epreuves",
    difficulty: 3,
    theme: "neutral",
    hint: "Sans remise, le stock a changé quand on prélève le second : il compte un article de moins, et peut-être un défaut de moins.",
    tags: ["stmg", "maths", "probabilites", "piege", "template"],
    generate: () => {
      const u = pick(URNES);
      const total = pick([50, 80, 100, 200] as const);
      const defauts = pick([5, 8, 10, 20] as const);
      const bonne =
        "les probabilités du second niveau changent selon la première branche : ce sont des conditionnelles";
      return {
        text:
          `${u.contenant} contient $${total}$ ${u.objets}, dont $${defauts}$ ${u.dont}. ` +
          // ⛔ Pas de « l'un après l'autre » : les objets sont souvent féminins.
          `On en prélève deux successivement, SANS remise. Que peut-on dire de l'arbre représentant cette expérience ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          "les probabilités du second niveau sont les mêmes sur les deux branches",
          "l'arbre n'a qu'un seul niveau, puisqu'on ne remet rien",
          "les probabilités du second niveau sont toutes égales à celles du premier",
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        explanation: exp(
          "Sans remise, le premier prélèvement modifie le stock : la composition du second tirage dépend de ce qu'on a obtenu au premier. Les probabilités du second niveau sont donc CONDITIONNELLES à la branche empruntée.",
          "On compte ce qui reste après chaque premier tirage, branche par branche.",
          `Si l'on a d'abord tiré ${u.un}, il en reste $${defauts - 1}$ de cette sorte sur $${total - 1}$ : ` +
            `$\\dfrac{${defauts - 1}}{${total - 1}} \\approx ${fr(Math.round(((defauts - 1) / (total - 1)) * 1000) / 1000)}$. ` +
            `Sinon, il en reste $${defauts}$ sur $${total - 1}$ : ` +
            `$\\dfrac{${defauts}}{${total - 1}} \\approx ${fr(Math.round((defauts / (total - 1)) * 1000) / 1000)}$. ` +
            `Deux nombres différents — avec remise, les deux auraient valu $\\dfrac{${defauts}}{${total}}$.`,
          `Sans remise, le second niveau porte des probabilités conditionnelles, différentes d'une branche à l'autre.`
        ),
        choiceDiagnostics: [
          {
            choice: "les probabilités du second niveau sont les mêmes sur les deux branches",
            cause: "c'est le cas AVEC remise : sans remise, le stock a changé entre les deux prélèvements",
          },
        ],
      };
    },
  },

  /* ═══════════════════ probaI_produit ═══════════════════ */

  {
    kind: "template",
    id: "stmg_probaI_produit_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_epreuves_independantes",
    microId: "probaI_produit",
    difficulty: 2,
    theme: "neutral",
    hint: "La probabilité d'un chemin est le PRODUIT des probabilités rencontrées le long du chemin.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const r = pick(REPETITIONS);
      const ctx = ctxRep(r);
      const p = pick(PROBAS);
      const q = Math.round((1 - p) * 100) / 100;
      const cible = pick(["deux", "aucun"] as const);
      const valeur = cible === "deux" ? p * p : q * q;
      return {
        text:
          `${introRep(r, 2)}. Les résultats sont indépendants d'une fois à l'autre. ${r.chaque}, la probabilité de l'issue « ${r.evt} » vaut $${fr(p)}$. ` +
          `Quelle est la probabilité que l'issue « ${r.evt} » ${cible === "deux" ? "se produise les DEUX fois" : "ne se produise AUCUNE des deux fois"} ?`,
        format: "short",
        expected: [fr(Math.round(valeur * 10000) / 10000)],
        comparator: "number_equal",
        canvas: canvasArbre(ctx, p, p, p, `Deux épreuves indépendantes (p = ${fr(p)})`),
        explanation: exp(
          "Pour une expérience à deux épreuves indépendantes, la probabilité d'un chemin est le produit des probabilités portées par ses branches.",
          "On suit le chemin correspondant à l'évènement et l'on multiplie.",
          cible === "deux"
            ? `Chemin « ${r.evt} » puis « ${r.evt} » : $${fr(p)} \\times ${fr(p)} = ${fr(Math.round(valeur * 10000) / 10000)}$.`
            : `« Aucune fois », c'est « ${r.non} » deux fois, de probabilité $1 - ${fr(p)} = ${fr(q)}$ à chaque épreuve : $${fr(q)} \\times ${fr(q)} = ${fr(Math.round(valeur * 10000) / 10000)}$.`,
          `La probabilité vaut $${fr(Math.round(valeur * 10000) / 10000)}$.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — EXACTEMENT UN, donc DEUX chemins. Le premier item demande « les
    // deux » ou « aucun » : un seul chemin, un seul produit. Ici il faut voir
    // que l'évènement se réalise de deux façons — le défaut au premier tirage,
    // ou au second — et additionner. C'est le passage du produit à la somme de
    // produits, celui qui prépare la loi binomiale.
    kind: "template",
    id: "stmg_probaI_produit_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_epreuves_independantes",
    microId: "probaI_produit",
    difficulty: 3,
    theme: "neutral",
    hint: "Deux chemins mènent à « exactement un » : oui-puis-non, et non-puis-oui. On les additionne.",
    tags: ["stmg", "maths", "probabilites", "template", "short"],
    generate: () => {
      // Tirages avec remise OU épreuves répétées : deux habillages, 58 décors.
      const p = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5] as const);
      const valeur = 2 * p * (1 - p);
      let oui: string;
      let non: string;
      let situation: string;
      let question: string;
      if (Math.random() < 0.5) {
        const u = pick(URNES);
        oui = u.oui;
        non = u.non;
        situation =
          `${u.contenant} contient des ${u.objets}. On en prélève deux au hasard, AVEC remise ; ` +
          `à chaque prélèvement, la probabilité d'obtenir ${u.un} vaut $${fr(p)}$.`;
        question = `Quelle est la probabilité d'obtenir ${u.un} EXACTEMENT une fois sur les deux ?`;
      } else {
        const r = pick(REPETITIONS);
        oui = r.evt;
        non = r.non;
        situation = `${introRep(r, 2)}. Les résultats sont indépendants d'une fois à l'autre. ${r.chaque}, la probabilité de l'issue « ${oui} » vaut $${fr(p)}$.`;
        question = `Quelle est la probabilité que l'issue « ${oui} » se produise EXACTEMENT une fois sur les deux ?`;
      }
      const un = Math.round(p * (1 - p) * 10000) / 10000;
      return {
        text: `${situation} ${question} (arrondi au millième)`,
        format: "short",
        expected: [fr(Math.round(valeur * 1000) / 1000)],
        comparator: "number_equal",
        explanation: exp(
          "Un évènement qui se réalise de plusieurs façons correspond à plusieurs chemins de l'arbre. On multiplie le long d'un chemin, et l'on additionne les chemins.",
          "On énumère les chemins qui conviennent, on calcule chacun, puis on fait la somme.",
          `Chemin 1 — « ${oui} » puis « ${non} » : $${fr(p)} \\times ${fr(Math.round((1 - p) * 100) / 100)} = ${fr(un)}$. ` +
            `Chemin 2 — « ${non} » puis « ${oui} » : le même produit, dans l'autre ordre. ` +
            `Total : $2 \\times ${fr(un)} = ${fr(Math.round(valeur * 1000) / 1000)}$. ` +
            `Vérification : $${fr(Math.round(p * p * 1000) / 1000)}$ (les deux) $+ ${fr(Math.round(valeur * 1000) / 1000)}$ (exactement un) ` +
            `$+ ${fr(Math.round((1 - p) * (1 - p) * 1000) / 1000)}$ (aucun) $= 1$.`,
          `La probabilité vaut environ $${fr(Math.round(valeur * 1000) / 1000)}$.`
        ),
      };
    },
  },

  /* ═══════════ probaI_bernoulli_repetition ═══════════ */

  {
    kind: "template",
    id: "stmg_probaI_bernoulli_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_epreuves_independantes",
    microId: "probaI_bernoulli_repetition",
    difficulty: 3,
    theme: "neutral",
    hint: "« Au moins un » se calcule par l'évènement contraire : « aucun ».",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const r = pick(REPETITIONS);
      const ctx = ctxRep(r);
      const p = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5] as const);
      const n = randomInt(2, 4);
      const aucun = Math.pow(1 - p, n);
      const auMoinsUn = 1 - aucun;
      const question = pick([
        `Quelle est la probabilité que l'issue « ${r.evt} » se produise AU MOINS une fois ?`,
        `Quelle est la probabilité que l'issue « ${r.evt} » se produise au moins une fois sur les $${n}$ ?`,
      ]);
      return {
        text:
          `${introRep(r, n)}. Les résultats sont indépendants d'une fois à l'autre. ${r.chaque}, la probabilité de l'issue « ${r.evt} » vaut $${fr(p)}$. ` +
          `${question} (arrondi au millième)`,
        format: "short",
        expected: [fr(Math.round(auMoinsUn * 1000) / 1000)],
        comparator: "number_equal",
        // ⛔ L'arbre ne dessine que deux niveaux : au-delà, le titre le dit.
        canvas: canvasArbre(
          ctx,
          p,
          p,
          p,
          n === 2
            ? `Répétition de 2 épreuves identiques et indépendantes (p = ${fr(p)})`
            : `Les 2 premières épreuves sur ${n} : l'arbre continue de la même façon (p = ${fr(p)})`
        ),
        explanation: exp(
          "La répétition de $n$ épreuves identiques et indépendantes se représente par un arbre où chaque niveau porte les mêmes probabilités. L'évènement « au moins un » est le contraire de « aucun ».",
          "On calcule d'abord la probabilité qu'aucun ne convienne — un seul chemin —, puis on prend le complément à $1$.",
          `Aucun : $(1 - ${fr(p)})^{${n}} ${egal(aucun, 4)} ${fr(Math.round(aucun * 10000) / 10000)}$. ` +
            `Au moins un : $1 - ${fr(Math.round(aucun * 10000) / 10000)} \\approx ${fr(Math.round(auMoinsUn * 1000) / 1000)}$.`,
          `La probabilité vaut environ $${fr(Math.round(auMoinsUn * 1000) / 1000)}$.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — POURQUOI on passe par le contraire. Le premier item fait
    // calculer « au moins un » ; celui-ci demande la raison du détour. Un élève
    // peut appliquer $1 - (1-p)^n$ des années durant sans savoir qu'il évite
    // ainsi d'additionner $n$ cas — et il retombera dans le piège dès que
    // l'énoncé dira « au moins deux ».
    kind: "template",
    id: "stmg_probaI_bernoulli_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_epreuves_independantes",
    microId: "probaI_bernoulli_repetition",
    difficulty: 2,
    theme: "neutral",
    hint: "Compte le nombre de cas favorables à « au moins un » : il y en a beaucoup. Et son contraire ?",
    tags: ["stmg", "maths", "probabilites", "template"],
    generate: () => {
      const r = pick(REPETITIONS);
      // ⛔ n ≤ 4 : c'est la borne écrite dans la micro.
      const n = pick([3, 4] as const);
      const p = pick([0.1, 0.2, 0.25, 0.3] as const);
      const bonne =
        `parce que le contraire de « au moins un » est « AUCUN », un seul cas — au lieu des $${n}$ cas à additionner`;
      return {
        text:
          `${introRep(r, n)}, les résultats étant indépendants d'une fois à l'autre ; la probabilité de l'issue « ${r.evt} » vaut $${fr(p)}$ à chaque fois. ` +
          `Pour calculer la probabilité que cette issue se produise AU MOINS UNE FOIS, on écrit $1 - (1 - ${fr(p)})^{${n}}$. Pourquoi ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          "parce que « au moins un » signifie « exactement un »",
          `parce que $(1 - ${fr(p)})^{${n}}$ est la probabilité d'en obtenir au moins un`,
          "parce qu'une probabilité ne peut pas se calculer directement quand les épreuves se répètent",
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        explanation: exp(
          "Passer par l'évènement contraire, c'est remplacer une somme de nombreux cas par une seule soustraction : $P(\\text{au moins un}) = 1 - P(\\text{aucun})$.",
          "On identifie le contraire de l'évènement cherché, on calcule sa probabilité — souvent d'un seul produit — puis on la retire à $1$.",
          `« Au moins un » couvre $${n}$ situations : exactement un, exactement deux, … jusqu'à $${n}$. ` +
            `Son contraire n'en couvre qu'une : AUCUN, dont la probabilité est le produit ` +
            `$(1 - ${fr(p)})^{${n}} ${egal(Math.pow(1 - p, n), 4)} ${fr(Math.round(Math.pow(1 - p, n) * 10000) / 10000)}$. ` +
            `D'où $1 - ${fr(Math.round(Math.pow(1 - p, n) * 10000) / 10000)} ${egal(Math.pow(1 - p, n), 4)} ${fr(Math.round((1 - Math.pow(1 - p, n)) * 10000) / 10000)}$.`,
          `On passe par le contraire parce qu'« aucun » est un cas unique, alors qu'« au moins un » en rassemble $${n}$.`
        ),
        choiceDiagnostics: [
          {
            choice: "parce que « au moins un » signifie « exactement un »",
            cause: "« au moins un » inclut deux, trois… : c'est justement pour cela qu'on ne l'additionne pas cas par cas",
          },
          {
            choice: `parce que $(1 - ${fr(p)})^{${n}}$ est la probabilité d'en obtenir au moins un`,
            cause: "ce produit est la probabilité de n'en obtenir AUCUN — c'est le contraire, d'où le $1 -$ devant",
          },
        ],
      };
    },
  },

  /* ═══════════ probaI_avec_sans_remise ═══════════ */

  {
    kind: "template",
    id: "stmg_probaI_remise_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_epreuves_independantes",
    microId: "probaI_avec_sans_remise",
    difficulty: 3,
    theme: "neutral",
    hint: "Sans remise, le stock diminue : la seconde probabilité n'est plus la même.",
    tags: ["stmg", "maths", "probabilites", "canvas", "piege", "template"],
    generate: () => {
      const u = pick(URNES);
      const ctx = ctxUrne(u);
      const avecRemise = Math.random() < 0.5;
      const total = pick([20, 25, 40, 50] as const);
      const defauts = pick([4, 5, 8, 10] as const);
      const p = defauts / total;
      const mode = avecRemise
        ? pick(["AVEC remise", "en remettant le premier tirage avant le second"] as const)
        : pick(["SANS remise", "successivement, sans remise entre les deux prélèvements"] as const);
      return {
        text:
          `${u.contenant} contient $${total}$ ${u.objets}, dont $${defauts}$ ${u.dont}. ` +
          `On en prélève deux au hasard, ${mode}. ` +
          `Les deux prélèvements sont-ils indépendants ?`,
        format: "qcm",
        choices: shuffle([
          "oui : la composition du stock est inchangée au second tirage",
          "non : le premier prélèvement modifie la composition du stock",
          "oui, toujours, quel que soit le mode de prélèvement",
          "non, jamais : deux tirages ne sont jamais indépendants",
        ]),
        expected: [
          avecRemise
            ? "oui : la composition du stock est inchangée au second tirage"
            : "non : le premier prélèvement modifie la composition du stock",
        ],
        comparator: "mcq_exact",
        canvas: canvasArbre(
          ctx,
          p,
          avecRemise ? p : Math.round(((defauts - 1) / (total - 1)) * 10000) / 10000,
          avecRemise ? p : Math.round((defauts / (total - 1)) * 10000) / 10000,
          avecRemise ? "Avec remise : mêmes probabilités au 2ᵉ niveau" : "Sans remise : les probabilités changent"
        ),
        explanation: exp(
          "Deux tirages sont indépendants si le premier ne modifie pas les probabilités du second. Le tirage AVEC remise garantit cette indépendance ; le tirage SANS remise la détruit.",
          "On regarde le second niveau de l'arbre : si les nombres diffèrent d'une branche à l'autre, il y a dépendance.",
          avecRemise
            ? `Avec remise, on retrouve $${total}$ ${u.objets}, dont $${defauts}$ ${u.dont} : la probabilité reste $\\dfrac{${defauts}}{${total}} = ${fr(p)}$ partout.`
            : `Sans remise, si l'on a d'abord tiré ${u.un}, il en reste $${defauts - 1}$ de cette sorte sur $${total - 1}$, soit environ $${fr(Math.round(((defauts - 1) / (total - 1)) * 10000) / 10000)}$ — au lieu de $\\dfrac{${defauts}}{${total - 1}} \\approx ${fr(Math.round((defauts / (total - 1)) * 10000) / 10000)}$ dans le cas contraire.`,
          avecRemise ? "Les prélèvements sont indépendants." : "Les prélèvements ne sont pas indépendants."
        ),
      };
    },
  },

  {
    // ANGLE 2 — CHIFFRER l'écart, au lieu de le nommer. Le premier item
    // demande si les deux prélèvements sont indépendants ; celui-ci fait
    // calculer les deux probabilités, avec et sans remise, sur le même stock.
    // Tant que la différence reste une phrase, elle s'oublie ; posée en
    // nombres, elle se voit.
    kind: "template",
    id: "stmg_probaI_remise_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_epreuves_independantes",
    microId: "probaI_avec_sans_remise",
    difficulty: 3,
    theme: "neutral",
    hint: "Sans remise, le second tirage se fait dans un stock qui a perdu un article — et un défaut.",
    tags: ["stmg", "maths", "probabilites", "template", "short"],
    generate: () => {
      const u = pick(URNES);
      const total = pick([20, 25, 40, 50] as const);
      const defauts = pick([4, 5, 8, 10] as const);
      const sansRemise = (defauts / total) * ((defauts - 1) / (total - 1));
      const avecRemise = (defauts / total) * (defauts / total);
      return {
        text:
          `${u.contenant} contient $${total}$ ${u.objets}, dont $${defauts}$ ${u.dont}. ` +
          `On en prélève deux au hasard, ${pick(["SANS remise", "successivement, sans remise entre les deux prélèvements"] as const)}. ` +
          `Quelle est la probabilité que les DEUX ${dontSubj(u)} ? (arrondi au millième)`,
        format: "short",
        expected: [fr(Math.round(sansRemise * 1000) / 1000)],
        comparator: "number_equal",
        explanation: exp(
          "Sans remise, le second tirage ne se fait plus dans le même stock : sa probabilité est conditionnelle au résultat du premier. On multiplie le long du chemin, avec la probabilité mise à jour.",
          "On écrit la probabilité du premier tirage, puis celle du second SACHANT que le premier était un défaut — un défaut de moins, un article de moins.",
          `$\\dfrac{${defauts}}{${total}} \\times \\dfrac{${defauts - 1}}{${total - 1}} = ` +
            `${fr(Math.round(sansRemise * 10000) / 10000)}$, soit environ $${fr(Math.round(sansRemise * 1000) / 1000)}$. ` +
            `Avec remise, on aurait trouvé $\\left(\\dfrac{${defauts}}{${total}}\\right)^2 \\approx ${fr(Math.round(avecRemise * 1000) / 1000)}$ : ` +
            `un peu plus, car le stock n'aurait pas perdu son défaut.`,
          `La probabilité vaut environ $${fr(Math.round(sansRemise * 1000) / 1000)}$.`
        ),
      };
    },
  },

  /* ═══════════════ probaT_arbre_construire ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaT_construire_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre",
    microId: "probaT_arbre_construire",
    difficulty: 2,
    theme: "neutral",
    hint: "Le premier niveau porte l'évènement CONDITIONNANT, le second ce qui en dépend.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      return {
        text:
          `${ctx.genre === "f" ? "Une" : "Un"} ${singulier(ctx)} est ${sg(ctx.L[0])} avec la probabilité $${fr(p1)}$ ; sinon, ${ilElle(ctx)} est ${sg(ctx.L[1])}. ` +
          `Que représentent les probabilités portées par le SECOND niveau de l'arbre ?`,
        format: "qcm",
        choices: shuffle([
          "des probabilités conditionnelles, sachant la branche du premier niveau",
          "des probabilités d'intersection",
          "les probabilités de chaque chemin complet",
          "les fréquences marginales des deux caractères",
        ]),
        expected: ["des probabilités conditionnelles, sachant la branche du premier niveau"],
        comparator: "mcq_exact",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "Dans un arbre pondéré, une branche du second niveau porte la probabilité CONDITIONNELLE de l'évènement d'arrivée, sachant qu'on a emprunté la branche précédente.",
          "On lit le chemin depuis la racine : chaque nouvelle branche est conditionnée par tout ce qui précède.",
          `La branche menant à « ${ctx.courtC[0]} » depuis « ${ctx.courtL[0]} » porte $${fr(pC1)}$ : ` +
            `c'est $P_{${tx(ctx.courtL[0])}}(${tx(ctx.courtC[0])})$, et non une probabilité d'intersection.`,
          "Le second niveau porte des probabilités conditionnelles."
        ),
        choiceDiagnostics: [
          {
            choice: "les probabilités de chaque chemin complet",
            cause: "la probabilité d'un chemin s'obtient en MULTIPLIANT les branches : elle n'est écrite nulle part sur l'arbre",
          },
        ],
      };
    },
  },

  {
    // ANGLE 2 — le PREMIER niveau. Le premier item interroge le second, celui
    // qui porte les conditionnelles ; il reste à savoir ce que porte le
    // premier. Les deux ne se répondent pas de la même façon, et l'élève qui
    // croit l'arbre entièrement conditionnel divise là où il ne faut pas.
    kind: "template",
    id: "stmg_probaT_construire_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre",
    microId: "probaT_arbre_construire",
    difficulty: 2,
    theme: "neutral",
    hint: "Au premier niveau, rien n'est encore connu : aucune condition ne s'applique.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      const bonne = `des probabilités SIMPLES : celles des deux provenances possibles`;
      // Le contexte est NOMMÉ dans l'énoncé : sans lui, la micro ne servait
      // qu'une seule phrase (15/10/2026).
      const ouverture = pick([
        `Une étude porte sur des ${ctx.individu} : au premier niveau, « ${ctx.courtL[0]} » ou « ${ctx.courtL[1]} » ; au second, « ${ctx.courtC[0]} » ou « ${ctx.courtC[1]} ».`,
        `Cet arbre décrit des ${ctx.individu}, selon qu'${ilElle(ctx)}s sont ${pl(ctx.L[0])} ou ${pl(ctx.L[1])}.`,
      ]);
      return {
        text: `${ouverture} Que représentent les probabilités portées par le PREMIER niveau de cet arbre ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          "des probabilités conditionnelles, comme au second niveau",
          "des probabilités d'intersection",
          "les probabilités que l'on cherche à calculer au bout des chemins",
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "Les branches issues de la RACINE portent des probabilités simples : à ce stade, on ne sait encore rien. Ce sont les branches du second niveau qui sont conditionnelles, puisqu'elles supposent connue la provenance.",
          "On regarde d'où part la branche : de la racine, la probabilité est simple ; d'un nœud déjà atteint, elle est conditionnelle à ce nœud.",
          `$P(${tx(ctx.courtL[0])}) = ${fr(p1)}$ : c'est une probabilité simple, et $${fr(p1)} + ${fr(Math.round((1 - p1) * 10000) / 10000)} = 1$. ` +
            `En revanche $P_{${tx(ctx.courtL[0])}}(${tx(ctx.courtC[0])}) = ${fr(pC1)}$ suppose déjà la provenance connue. ` +
            `Le produit des deux, $${fr(p1)} \\times ${fr(pC1)} = ${fr(Math.round(p1 * pC1 * 10000) / 10000)}$, donne l'intersection — au BOUT du chemin, pas sur une branche.`,
          `Le premier niveau porte des probabilités simples ; seul le second est conditionnel.`
        ),
        choiceDiagnostics: [
          {
            choice: "des probabilités conditionnelles, comme au second niveau",
            cause: "à la racine, aucune information n'est encore acquise : il n'y a rien à conditionner",
          },
          {
            choice: "des probabilités d'intersection",
            cause: "une intersection se lit au BOUT d'un chemin, comme produit des branches — jamais sur une branche seule",
          },
        ],
      };
    },
  },

  /* ═══════════════ probaT_arbre_ponderer ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaT_ponderer_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre",
    microId: "probaT_arbre_ponderer",
    difficulty: 2,
    theme: "neutral",
    hint: "Les branches issues d'un même nœud ont une somme égale à $1$.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      return {
        text: `Sur cet arbre, quelle probabilité doit porter la branche menant à « ${ctx.courtL[1]} » depuis la racine ?`,
        format: "short",
        expected: [fr(Math.round((1 - p1) * 10000) / 10000)],
        comparator: "number_equal",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "Les branches issues d'un même nœud décrivent tous les cas possibles : la somme de leurs probabilités vaut $1$.",
          "On retire à $1$ la probabilité de l'autre branche partant du même nœud.",
          `$1 - ${fr(p1)} = ${fr(Math.round((1 - p1) * 10000) / 10000)}$.`,
          `La branche porte $${fr(Math.round((1 - p1) * 10000) / 10000)}$.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — pondérer DEPUIS L'ÉNONCÉ, pas depuis l'arbre. Le premier item
    // complète une branche par la règle « la somme vaut 1 » ; ici le nombre est
    // dans la phrase, et tout est de savoir où il va. « Parmi celles de la
    // chaîne 1, 3 % sont non conformes » se pose SUR une branche du second
    // niveau — pas au bout du chemin, où l'élève le multiplie par erreur.
    kind: "template",
    id: "stmg_probaT_ponderer_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre",
    microId: "probaT_arbre_ponderer",
    difficulty: 3,
    theme: "neutral",
    hint: "Une phrase qui commence par « parmi » donne une CONDITIONNELLE : elle se pose telle quelle sur une branche du second niveau.",
    tags: ["stmg", "maths", "probabilites", "canvas", "piege", "template", "short"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      // ⚠️ La branche cherchée ne doit pas porter le même nombre que celle du
      // premier niveau : sinon l'élève peut recopier au hasard l'un des deux et
      // tomber juste sans avoir choisi.
      let pC1 = pick(PROBAS);
      for (let essai = 0; essai < 20 && pC1 === p1; essai++) pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      return {
        text:
          `Une étude indique : une proportion $${fr(Math.round(p1 * 100) / 100)}$ des ${ctx.individu} ` +
          `sont ${pl(ctx.L[0])}, et PARMI ${ceuxLa(ctx)}, une proportion $${fr(pC1)}$ ` +
          `sont ${pl(ctx.C[0])}. ` +
          `Quelle probabilité doit porter la branche marquée « ? » ?`,
        format: "short",
        expected: [fr(pC1)],
        comparator: "number_equal",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre à pondérer — ${ctx.sujet}`, "pC1"),
        explanation: exp(
          "Une branche du second niveau porte une probabilité CONDITIONNELLE : celle de l'évènement sachant la branche déjà empruntée. Une phrase en « parmi » donne exactement cela, et se recopie telle quelle.",
          "On repère ce qui suit « parmi » — c'est le nœud de départ — puis on pose le nombre annoncé sur la branche qui en sort vers l'évènement cité. Sans multiplier.",
          `La branche cherchée est $P_{${tx(ctx.courtL[0])}}(${tx(ctx.courtC[0])}) = ${fr(pC1)}$, recopiée depuis l'énoncé. ` +
            `⚠️ Le produit $${fr(Math.round(p1 * 100) / 100)} \\times ${fr(pC1)} = ${fr(Math.round(p1 * pC1 * 10000) / 10000)}$ ` +
            `est autre chose : c'est $P(${tx(ctx.courtL[0])} \\cap ${tx(ctx.courtC[0])})$, la valeur du CHEMIN entier, qui se lit au bout.`,
          `La branche porte $${fr(pC1)}$.`
        ),
      };
    },
  },

  /* ═══════════════ probaT_arbre_completer ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaT_completer_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre",
    microId: "probaT_arbre_completer",
    difficulty: 2,
    theme: "neutral",
    hint: "Une branche effacée se retrouve grâce à la somme égale à $1$ à chaque nœud.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      const cle = pick(["p1", "pC1", "pC2"] as const);
      const valeur = cle === "p1" ? p1 : cle === "pC1" ? pC1 : pC2;
      const noeud = cle === "p1" ? "la racine" : cle === "pC1" ? `« ${ctx.courtL[0]} »` : `« ${ctx.courtL[1]} »`;
      return {
        text:
          `${pick([`Arbre « ${ctx.sujet} »`, `Étude sur des ${ctx.individu}`] as const)} : une probabilité a été effacée ` +
          `sur une branche issue de ${noeud} (marquée « ? »). Quelle est sa valeur ?`,
        format: "short",
        expected: [fr(valeur)],
        comparator: "number_equal",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre à compléter — ${ctx.sujet}`, cle),
        explanation: exp(
          "À chaque nœud d'un arbre pondéré, les branches issues de ce nœud forment une partition : la somme de leurs probabilités vaut $1$.",
          "On repère le nœud d'où part la branche manquante, puis on retire à $1$ la somme des autres branches issues de ce même nœud.",
          `La branche manquante part de ${noeud}. L'autre branche issue du même nœud porte ` +
            `$${fr(Math.round((1 - valeur) * 10000) / 10000)}$, donc la manquante vaut $1 - ${fr(Math.round((1 - valeur) * 10000) / 10000)} = ${fr(valeur)}$.`,
          `La probabilité manquante vaut $${fr(valeur)}$.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — CONTRÔLER un arbre, au lieu de le compléter. Le premier item
    // remplit un trou ; celui-ci met sous les yeux un arbre dont un nœud est
    // impossible — ses deux branches font plus de 1 — et fait corriger.
    // Vérifier qu'un arbre tient debout est le premier geste devant un arbre
    // qu'on n'a pas construit soi-même.
    kind: "template",
    id: "stmg_probaT_completer_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre",
    microId: "probaT_arbre_completer",
    difficulty: 2,
    theme: "neutral",
    hint: "À chaque nœud, les branches qui en sortent décrivent tous les cas possibles : leur somme vaut exactement $1$.",
    tags: ["stmg", "maths", "probabilites", "canvas", "piege", "template", "short"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      // La seconde branche du nœud « courtL[0] » est FAUSSE : elle porte une
      // valeur qui ne complète pas pC1 à 1. L'arbre est donc dessiné à la main
      // ici, `canvasArbre` calculant toujours le complément correct.
      // ⚠️ La valeur fausse doit dépasser le complément SANS atteindre $1$ :
      // à $1$ pile, la branche ne serait plus une étourderie mais une
      // certitude, et le nœud resterait défendable. On choisit donc l'écart
      // d'abord, et l'on n'accepte que les $p_{C1}$ qui le supportent.
      const ecart = pick([0.1, 0.15, 0.2, 0.25] as const);
      let base = pC1;
      for (let essai = 0; essai < 40 && base <= ecart; essai++) base = pick(PROBAS);
      const fausse = Math.round((1 - base + ecart) * 100) / 100;
      const complement = Math.round((1 - base) * 10000) / 10000;
      return {
        text:
          `Sur cet arbre, les deux branches issues de « ${ctx.courtL[0]} » portent $${fr(base)}$ et $${fr(fausse)}$. ` +
          `C'est impossible. Quelle valeur la seconde devrait-elle porter ?`,
        format: "short",
        expected: [fr(complement)],
        comparator: "number_equal",
        canvas: {
          kind: "arbre_proba",
          titre: `Arbre à vérifier — ${ctx.sujet}`,
          racineEnfants: [
            {
              label: ctx.courtL[0],
              proba: fr(p1),
              enfants: [
                { label: ctx.courtC[0], proba: fr(base) },
                { label: ctx.courtC[1], proba: fr(fausse) },
              ],
            },
            {
              label: ctx.courtL[1],
              proba: fr(Math.round((1 - p1) * 10000) / 10000),
              enfants: [
                { label: ctx.courtC[0], proba: fr(pC2) },
                { label: ctx.courtC[1], proba: fr(Math.round((1 - pC2) * 10000) / 10000) },
              ],
            },
          ],
        } satisfies CanvasFigure,
        explanation: exp(
          "Les branches issues d'un même nœud forment une partition : elles couvrent tous les cas, sans se recouvrir. La somme de leurs probabilités vaut donc exactement $1$ — jamais plus, jamais moins.",
          "On additionne les branches de chaque nœud pour contrôler l'arbre, puis on corrige celle qui déséquilibre la somme.",
          `$${fr(base)} + ${fr(fausse)} = ${fr(Math.round((base + fausse) * 100) / 100)}$, ` +
            `soit $${fr(Math.round((pC1 + fausse - 1) * 100) / 100)}$ de trop. ` +
            `La seconde branche doit valoir $1 - ${fr(base)} = ${fr(complement)}$. ` +
            `Le nœud « ${ctx.courtL[1]} », lui, est correct : $${fr(pC2)} + ${fr(Math.round((1 - pC2) * 10000) / 10000)} = 1$.`,
          `La branche devrait porter $${fr(complement)}$.`
        ),
      };
    },
  },

  /* ═══════════════ probaT_arbre_interpreter ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaT_interpreter_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre",
    microId: "probaT_arbre_interpreter",
    difficulty: 3,
    theme: "neutral",
    hint: "Une branche du second niveau se lit « sachant qu'on a pris la branche précédente ».",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      const branche = pick([0, 1] as const);
      const valeur = branche === 0 ? pC1 : pC2;
      const Lb = tx(ctx.courtL[branche]);
      const C0 = tx(ctx.courtC[0]);
      const bonne = `$P_{${Lb}}(${C0}) = ${fr(valeur)}$`;
      const inter = `$P(${Lb} \\cap ${C0}) = ${fr(valeur)}$`;
      return {
        text:
          `Sur l'arbre, la branche menant à « ${ctx.courtC[0]} » depuis « ${ctx.courtL[branche]} » porte $${fr(valeur)}$. ` +
          `Que traduit ce nombre ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          inter,
          `$P(${C0}) = ${fr(valeur)}$`,
          `$P_{${C0}}(${Lb}) = ${fr(valeur)}$`,
          `$P(${Lb}) = ${fr(valeur)}$`,
          `$P(${Lb} \\cup ${C0}) = ${fr(valeur)}$`,
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "Une pondération du second niveau est une probabilité conditionnelle : celle de l'évènement d'arrivée, sachant l'évènement du nœud d'où part la branche.",
          "On lit le nœud de départ — c'est la condition — puis le nœud d'arrivée.",
          `La branche part de « ${ctx.courtL[branche]} » et arrive à « ${ctx.courtC[0]} », donc elle porte $P_{${Lb}}(${C0})$. ` +
            `La probabilité d'intersection, elle, vaudrait $${fr(branche === 0 ? p1 : 1 - p1)} \\times ${fr(valeur)}$.`,
          `Ce nombre traduit ${bonne}.`
        ),
        choiceDiagnostics: [
          {
            choice: inter,
            cause: "a lu la branche comme une intersection : celle-ci demande de MULTIPLIER par la branche précédente",
          },
        ],
      };
    },
  },

  {
    // ANGLE 2 — OÙ se place un nombre, plutôt que ce qu'il veut dire. Le
    // premier item lit une branche et la traduit ; celui-ci part de la phrase
    // et cherche sa place sur l'arbre. C'est le geste de construction, et il se
    // rate toujours au même endroit : une conditionnelle posée au bout du
    // chemin, là où seul un produit a le droit de figurer.
    kind: "template",
    id: "stmg_probaT_interpreter_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre",
    microId: "probaT_arbre_interpreter",
    difficulty: 3,
    theme: "neutral",
    hint: "« Parmi les … » désigne un nœud de départ : le nombre se pose sur une branche qui en SORT.",
    tags: ["stmg", "maths", "probabilites", "canvas", "piege", "template"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      const bonne = `sur la branche du SECOND niveau qui va de « ${ctx.courtL[0]} » vers « ${ctx.courtC[1]} »`;
      return {
        text:
          `L'énoncé dit : « parmi les ${ctx.individu} ${pl(ctx.L[0])}, une proportion ` +
          `$${fr(Math.round((1 - pC1) * 100) / 100)}$ sont ${pl(ctx.C[1])} ». ` +
          `Où ce nombre se place-t-il sur l'arbre ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          `sur la branche du PREMIER niveau menant à « ${ctx.courtL[0]} »`,
          `au bout du chemin « ${ctx.courtL[0]} » → « ${ctx.courtC[1]} », comme résultat`,
          `sur la branche du second niveau qui part de « ${ctx.courtL[1]} »`,
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "Une phrase en « parmi les $X$ » annonce une probabilité conditionnelle sachant $X$. Elle se place sur une branche ISSUE du nœud $X$, au second niveau.",
          "On identifie le nœud de départ dans le mot qui suit « parmi », puis la branche qui en sort vers l'évènement cité.",
          `Le nombre est $P_{${tx(ctx.courtL[0])}}(${tx(ctx.courtC[1])})$ : il part du nœud « ${ctx.courtL[0]} » et va vers « ${ctx.courtC[1]} ». ` +
            `Au bout de ce chemin figure autre chose : le produit ` +
            `$${fr(p1)} \\times ${fr(Math.round((1 - pC1) * 100) / 100)} = ${fr(Math.round(p1 * (1 - pC1) * 10000) / 10000)}$, ` +
            `qui est la probabilité d'intersection.`,
          `Le nombre se pose sur une branche du second niveau, issue de « ${ctx.courtL[0]} ».`
        ),
        choiceDiagnostics: [
          {
            choice: `au bout du chemin « ${ctx.courtL[0]} » → « ${ctx.courtC[1]} », comme résultat`,
            cause: "au bout d'un chemin figure le PRODUIT des branches, c'est-à-dire une intersection — pas la conditionnelle elle-même",
          },
          {
            choice: `sur la branche du PREMIER niveau menant à « ${ctx.courtL[0]} »`,
            cause: "cette branche-là porte la probabilité de la provenance, sans condition",
          },
        ],
      };
    },
  },

  /* ═══════════════════ probaT_chemin ═══════════════════ */

  {
    kind: "template",
    id: "stmg_probaT_chemin_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre_calcul",
    microId: "probaT_chemin",
    difficulty: 2,
    theme: "neutral",
    hint: "On multiplie les probabilités rencontrées le long du chemin.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      const branche = pick([0, 1] as const);
      const pBranche = branche === 0 ? p1 : 1 - p1;
      const pSuite = branche === 0 ? pC1 : pC2;
      const valeur = pBranche * pSuite;
      return {
        text:
          `D'après l'arbre, quelle est la probabilité qu'${unInd(ctx)} soit ${sg(ctx.L[branche])} ` +
          `ET ${sg(ctx.C[0])} ? (arrondi au millième)`,
        format: "short",
        expected: [fr(Math.round(valeur * 1000) / 1000)],
        comparator: "number_equal",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "La probabilité d'un chemin est le produit des probabilités portées par ses branches : c'est la traduction de $P(A \\cap B) = P(A) \\times P_A(B)$.",
          "On suit le chemin depuis la racine et l'on multiplie les nombres rencontrés.",
          `$${fr(pBranche)} \\times ${fr(pSuite)} = ${fr(Math.round(valeur * 10000) / 10000)}$.`,
          `La probabilité vaut environ $${fr(Math.round(valeur * 1000) / 1000)}$.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — REMONTER le chemin. Le premier item multiplie les deux branches
    // pour obtenir l'intersection ; celui-ci donne l'intersection et une des
    // branches, et fait retrouver l'autre. C'est une division, et c'est la
    // formule $P(A \cap B) = P(A) \times P_A(B)$ lue de droite à gauche —
    // celle dont on se sert quand un énoncé donne le résultat final.
    kind: "template",
    id: "stmg_probaT_chemin_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre_calcul",
    microId: "probaT_chemin",
    difficulty: 3,
    theme: "neutral",
    hint: "Le bout du chemin est le PRODUIT des deux branches : pour retrouver l'une, on divise par l'autre.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      const chemin = Math.round(p1 * pC1 * 10000) / 10000;
      return {
        text:
          `Sur cet arbre, la branche menant à « ${ctx.courtL[0]} » porte $${fr(p1)}$, et le chemin ` +
          `« ${ctx.courtL[0]} » → « ${ctx.courtC[0]} » aboutit à $${fr(chemin)}$. ` +
          `Quelle probabilité porte la seconde branche de ce chemin ? (arrondi au centième)`,
        format: "short",
        expected: [fr(Math.round(pC1 * 100) / 100)],
        comparator: "number_equal",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`, "pC1"),
        explanation: exp(
          "La probabilité au bout d'un chemin est le produit des branches parcourues : $P(A \\cap B) = P(A) \\times P_A(B)$. Cette égalité se lit dans les deux sens.",
          "On divise la valeur du chemin par la branche connue : la branche cherchée en est le quotient.",
          `$${fr(p1)} \\times \\text{?} = ${fr(chemin)}$, donc $\\text{?} = \\dfrac{${fr(chemin)}}{${fr(p1)}} = ${fr(Math.round(pC1 * 100) / 100)}$. ` +
            `C'est la conditionnelle $P_{${tx(ctx.courtL[0])}}(${tx(ctx.courtC[0])})$ — et non $${fr(chemin)}$, qui vaut l'intersection.`,
          `La seconde branche porte $${fr(Math.round(pC1 * 100) / 100)}$.`
        ),
      };
    },
  },

  /* ═══════════════ probaT_somme_chemins ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaT_somme_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre_calcul",
    microId: "probaT_somme_chemins",
    difficulty: 3,
    theme: "neutral",
    hint: "Plusieurs chemins mènent au même résultat : on les additionne.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      const chemin1 = p1 * pC1;
      const chemin2 = (1 - p1) * pC2;
      const total = chemin1 + chemin2;
      return {
        text:
          `D'après l'arbre, quelle est la probabilité qu'${unInd(ctx)} soit ${sg(ctx.C[0])}, ` +
          `quelle que soit sa provenance ? (arrondi au millième)`,
        format: "short",
        expected: [fr(Math.round(total * 1000) / 1000)],
        comparator: "number_equal",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "Un évènement peut être atteint par plusieurs chemins : sa probabilité est la SOMME des probabilités de ces chemins.",
          "On repère tous les chemins qui aboutissent à l'évènement, on calcule chacun par produit, puis on additionne.",
          `Chemin par « ${ctx.courtL[0]} » : $${fr(p1)} \\times ${fr(pC1)} = ${fr(Math.round(chemin1 * 10000) / 10000)}$. ` +
            `Chemin par « ${ctx.courtL[1]} » : $${fr(Math.round((1 - p1) * 10000) / 10000)} \\times ${fr(pC2)} = ${fr(Math.round(chemin2 * 10000) / 10000)}$. ` +
            `Somme : $${fr(Math.round(total * 10000) / 10000)}$.`,
          `La probabilité vaut environ $${fr(Math.round(total * 1000) / 1000)}$.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — le CONTRAIRE, et la vérification qui va avec. Le premier item
    // additionne les deux chemins menant à « conforme » ; celui-ci demande la
    // probabilité contraire, qu'on peut obtenir de DEUX façons — en additionnant
    // les deux autres chemins, ou en retirant à 1. Les deux doivent donner le
    // même nombre, et c'est ce contrôle-là qui rattrape un chemin oublié.
    kind: "template",
    id: "stmg_probaT_somme_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre_calcul",
    microId: "probaT_somme_chemins",
    difficulty: 3,
    theme: "neutral",
    hint: "Deux routes : additionner les deux chemins qui y mènent, ou retirer à $1$ la probabilité contraire.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      const cheminA = p1 * (1 - pC1);
      const cheminB = (1 - p1) * (1 - pC2);
      const total = cheminA + cheminB;
      const conforme = p1 * pC1 + (1 - p1) * pC2;
      return {
        text:
          `D'après l'arbre, quelle est la probabilité qu'${unInd(ctx)} soit ` +
          `${sg(ctx.C[1])}, quelle que soit sa provenance ? (arrondi au millième)`,
        format: "short",
        expected: [fr(Math.round(total * 1000) / 1000)],
        comparator: "number_equal",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "Un évènement qui peut survenir par plusieurs provenances se lit sur TOUS les chemins qui y mènent : on multiplie le long de chaque chemin, puis on additionne les chemins.",
          "On repère les chemins dont l'extrémité porte l'évènement cherché, on calcule chacun, et l'on fait la somme. Puis on vérifie par le contraire.",
          `Chemin « ${ctx.courtL[0]} » : $${fr(p1)} \\times ${fr(Math.round((1 - pC1) * 10000) / 10000)} = ${fr(Math.round(cheminA * 10000) / 10000)}$. ` +
            `Chemin « ${ctx.courtL[1]} » : $${fr(Math.round((1 - p1) * 10000) / 10000)} \\times ${fr(Math.round((1 - pC2) * 10000) / 10000)} = ${fr(Math.round(cheminB * 10000) / 10000)}$. ` +
            `Somme : $${fr(Math.round(total * 1000) / 1000)}$. ` +
            `Contrôle par le contraire : la probabilité d'être ${sg(ctx.C[0])} vaut $${fr(Math.round(conforme * 1000) / 1000)}$, ` +
            `et $1 - ${fr(Math.round(conforme * 1000) / 1000)}$ redonne bien le même nombre.`,
          `La probabilité vaut environ $${fr(Math.round(total * 1000) / 1000)}$.`
        ),
      };
    },
  },

  /* ═══════════ probaT_probabilites_totales ═══════════ */

  {
    kind: "template",
    id: "stmg_probaT_totales_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre_calcul",
    microId: "probaT_probabilites_totales",
    difficulty: 3,
    theme: "neutral",
    hint: "Les deux provenances forment une PARTITION : tout individu passe par l'une ou l'autre, jamais les deux.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      const pC2 = pick(PROBAS);
      const L0 = tx(ctx.courtL[0]);
      const L1 = tx(ctx.courtL[1]);
      const C0 = tx(ctx.courtC[0]);
      const bonne = `$P(${L0}) \\times P_{${L0}}(${C0}) + P(${L1}) \\times P_{${L1}}(${C0})$`;
      const sommeCond = `$P_{${L0}}(${C0}) + P_{${L1}}(${C0})$`;
      return {
        text: `Quelle formule donne $P(${C0})$ à partir de cet arbre ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          sommeCond,
          `$P(${L0}) \\times P_{${L0}}(${C0})$`,
          `$P(${L0}) + P(${L1})$`,
          `$P_{${L0}}(${C0}) \\times P_{${L1}}(${C0})$`,
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "La formule des probabilités totales : lorsque les évènements du premier niveau forment une partition de l'univers, la probabilité d'un évènement est la somme, sur chaque branche, du produit « probabilité de la branche × probabilité conditionnelle ».",
          "On additionne les chemins, ce qui revient exactement à la formule — l'arbre correctement construit EST la démonstration.",
          `Numériquement : $${fr(p1)} \\times ${fr(pC1)} + ${fr(Math.round((1 - p1) * 10000) / 10000)} \\times ${fr(pC2)} = ` +
            `${fr(Math.round((p1 * pC1 + (1 - p1) * pC2) * 10000) / 10000)}$.`,
          `La bonne formule est ${bonne}.`
        ),
        choiceDiagnostics: [
          {
            choice: sommeCond,
            cause: "a additionné les probabilités conditionnelles sans les pondérer par la probabilité de chaque branche",
          },
        ],
      };
    },
  },

  {
    // ANGLE 2 — l'erreur d'APPLICATION. Le premier item fait reconnaître la
    // bonne formule ; celui-ci montre la formule bien connue et mal appliquée :
    // un chemin multiplié, l'autre recopié tel quel. Choisir la bonne écriture
    // dans une liste et l'écrire soi-même sans en perdre un morceau sont deux
    // choses différentes.
    kind: "template",
    id: "stmg_probaT_totales_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre_calcul",
    microId: "probaT_probabilites_totales",
    difficulty: 3,
    theme: "neutral",
    hint: "Chaque chemin est un PRODUIT de deux branches. Compte les multiplications : il en faut autant que de chemins.",
    tags: ["stmg", "maths", "probabilites", "canvas", "piege", "template"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pC1 = pick(PROBAS);
      // ⚠️ Deux conditionnelles DIFFÉRENTES : sinon le distracteur « additionner
      // les deux conditionnelles, $0,75$ et $0,75$ » se lit comme une plaisanterie,
      // et le nombre cité dans la bonne réponse ne désigne plus une seule branche.
      let pC2 = pick(PROBAS);
      for (let essai = 0; essai < 20 && pC2 === pC1; essai++) pC2 = pick(PROBAS);
      const p2 = Math.round((1 - p1) * 10000) / 10000;
      const juste = Math.round((p1 * pC1 + p2 * pC2) * 10000) / 10000;
      const faux = Math.round((p1 + p2 * pC2) * 10000) / 10000;
      const bonne = `il a oublié de multiplier le premier chemin par sa branche, $${fr(pC1)}$`;
      return {
        text:
          // L'étiquette reste HORS des dollars : « $P(Poids OK)$ » passait en
          // italique mathématique, espace comprise.
          `Pour calculer la probabilité qu'${unInd(ctx)} soit ${sg(ctx.C[0])}, un élève écrit : ` +
          `« $${fr(p1)} + ${fr(p2)} \\times ${fr(pC2)} = ${fr(faux)}$ ». Où est l'erreur ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          "il fallait multiplier les deux chemins l'un par l'autre, au lieu de les additionner",
          `il fallait additionner les deux conditionnelles, $${fr(pC1)}$ et $${fr(pC2)}$`,
          "il n'y a pas d'erreur : le calcul est correct",
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasArbre(ctx, p1, pC1, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "La formule des probabilités totales additionne des CHEMINS, et chaque chemin est le produit de ses deux branches : $P(B) = P(A) \\times P_A(B) + P(\\overline{A}) \\times P_{\\overline{A}}(B)$.",
          "On compte les multiplications : il en faut une par chemin. Un terme qui n'en porte aucune est un chemin resté à moitié parcouru.",
          `Le second terme est juste : $${fr(p2)} \\times ${fr(pC2)}$. Le premier, non : $${fr(p1)}$ seul est la probabilité de la PROVENANCE, ` +
            `pas celle du chemin. Il fallait écrire $${fr(p1)} \\times ${fr(pC1)}$. ` +
            `Résultat correct : $${fr(Math.round(p1 * pC1 * 10000) / 10000)} + ${fr(Math.round(p2 * pC2 * 10000) / 10000)} = ${fr(juste)}$, ` +
            `et non $${fr(faux)}$.`,
          `L'erreur est un chemin laissé sans sa branche conditionnelle : $P(${tx(ctx.courtC[0])}) = ${fr(juste)}$.`
        ),
        choiceDiagnostics: [
          {
            choice: "il n'y a pas d'erreur : le calcul est correct",
            cause: `le second terme est bien un produit, le premier ne l'est pas — d'où un écart de ${fr(Math.round((faux - juste) * 10000) / 10000)}`,
          },
          {
            choice: `il fallait additionner les deux conditionnelles, $${fr(pC1)}$ et $${fr(pC2)}$`,
            cause: "additionner deux conditionnelles n'a pas de sens : elles portent sur des populations différentes",
          },
        ],
      };
    },
  },

  /* ═══════════ probaT_arbre_vers_tableau ═══════════ */

  {
    kind: "template",
    id: "stmg_probaT_vers_tableau_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre_calcul",
    microId: "probaT_arbre_vers_tableau",
    difficulty: 3,
    theme: "neutral",
    hint: "Chaque case du tableau correspond à un chemin de l'arbre : l'effectif s'obtient en multipliant.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const t = tirerTableau();
      const p1 = t.ligne1 / t.total;
      const pC1 = t.a / t.ligne1;
      const pC2 = t.c / t.ligne2;
      return {
        text:
          `Cet arbre a été construit à partir d'une étude sur $${t.total}$ ${t.ctx.individu}. ` +
          `Combien ${deInd(t.ctx)} sont à la fois ${pl(t.ctx.L[0])} et ${pl(t.ctx.C[0])} ?`,
        format: "short",
        expected: [String(t.a)],
        comparator: "number_equal",
        canvas: canvasArbre(
          t.ctx,
          Math.round(p1 * 10000) / 10000,
          Math.round(pC1 * 10000) / 10000,
          Math.round(pC2 * 10000) / 10000,
          `Arbre issu d'une étude sur ${t.total} ${t.ctx.individu}`
        ),
        explanation: exp(
          "Un arbre pondéré et un tableau croisé décrivent la même situation : chaque chemin de l'arbre correspond à une case du tableau.",
          "On calcule la probabilité du chemin, puis on la multiplie par l'effectif total pour retrouver la case.",
          `$P = ${fr(Math.round(p1 * 10000) / 10000)} \\times ${fr(Math.round(pC1 * 10000) / 10000)} \\approx ${fr(Math.round(p1 * pC1 * 10000) / 10000)}$, ` +
            `donc l'effectif vaut environ $${fr(Math.round(p1 * pC1 * 10000) / 10000)} \\times ${t.total} = ${t.a}$.`,
          `$${t.a}$ ${t.ctx.individu} sont à la fois ${pl(t.ctx.L[0])} et ${pl(t.ctx.C[0])}.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — le pont dans l'AUTRE SENS. Le premier item part de l'arbre et
    // retrouve les effectifs ; celui-ci part du tableau et demande ce que porte
    // la branche. Les deux représentations disent la même chose, mais passer de
    // l'une à l'autre suppose de savoir quel dénominateur va où — et c'est
    // exactement ce qu'un sujet de bac demande en première question.
    kind: "template",
    id: "stmg_probaT_vers_tableau_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_arbre_calcul",
    microId: "probaT_arbre_vers_tableau",
    difficulty: 3,
    theme: "neutral",
    hint: "Une branche du second niveau se lit DANS sa ligne : le dénominateur est l'effectif de la provenance, pas le total.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template", "short"],
    generate: () => {
      const t = tirerTableau();
      const c = t.ctx;
      const valeur = t.a / t.ligne1;
      return {
        text:
          `Ce tableau porte sur $${t.total}$ ${c.individu}. On veut en construire l'arbre pondéré, ` +
          `avec la provenance au premier niveau. ` +
          `Quelle probabilité doit porter la branche allant de « ${c.lignes[0]} » vers « ${c.colonnes[0]} » ? ` +
          `(arrondi au centième)`,
        format: "short",
        expected: [fr(Math.round(valeur * 100) / 100)],
        comparator: "number_equal",
        canvas: canvasTableau(t),
        explanation: exp(
          "Dans un arbre, une branche du second niveau porte une probabilité CONDITIONNELLE : elle se calcule dans la sous-population de son nœud de départ, pas sur l'ensemble.",
          "On lit la case croisée pour le numérateur, et l'effectif marginal de la LIGNE de départ pour le dénominateur.",
          `$P_{${tx(c.lignes[0])}}(${tx(c.colonnes[0])}) = \\dfrac{${t.a}}{${t.ligne1}} \\approx ${fr(Math.round(valeur * 100) / 100)}$. ` +
            `⚠️ Diviser par le total donnerait $\\dfrac{${t.a}}{${t.total}} \\approx ${fr(Math.round((t.a / t.total) * 100) / 100)}$ : ` +
            `c'est l'intersection, celle qu'on lit AU BOUT du chemin. ` +
            `La branche du premier niveau, elle, porte $\\dfrac{${t.ligne1}}{${t.total}} \\approx ${fr(Math.round((t.ligne1 / t.total) * 100) / 100)}$.`,
          `La branche porte environ $${fr(Math.round(valeur * 100) / 100)}$.`
        ),
      };
    },
  },

  /* ═══════════════ probaT_indep_definition ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaT_indep_def_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_independance",
    microId: "probaT_indep_definition",
    difficulty: 2,
    theme: "neutral",
    hint: "Indépendance : savoir que $A$ est réalisé ne change RIEN à la probabilité de $B$.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      const pCommune = pick(PROBAS);
      const independants = Math.random() < 0.5;
      const pC2 = independants ? pCommune : pick(PROBAS.filter((v) => v !== pCommune));
      return {
        text:
          `On choisit ${unInd(ctx)} au hasard. D'après cet arbre, les évènements « ${ilElle(ctx)} est ${sg(ctx.L[0])} » ` +
          `et « ${ilElle(ctx)} est ${sg(ctx.C[0])} » sont-ils indépendants ?`,
        format: "qcm",
        choices: shuffle(["oui", "non", "on ne peut pas conclure avec cet arbre"]),
        expected: [independants ? "oui" : "non"],
        comparator: "mcq_exact",
        canvas: canvasArbre(ctx, p1, pCommune, pC2, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "Deux évènements $A$ et $B$ de probabilités non nulles sont indépendants lorsque $P_A(B) = P(B)$ : savoir que $A$ est réalisé ne modifie pas la probabilité de $B$.",
          "Sur un arbre, cela se voit directement : les branches du second niveau menant au même évènement portent la MÊME probabilité.",
          independants
            ? `Les deux branches menant à « ${ctx.courtC[0]} » portent toutes deux $${fr(pCommune)}$ : la provenance ne change rien.`
            : `Les branches menant à « ${ctx.courtC[0]} » portent $${fr(pCommune)}$ et $${fr(pC2)}$ : la provenance change la probabilité.`,
          `Les évènements ${independants ? "sont" : "ne sont pas"} indépendants.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — l'indépendance DITE AVEC DES CONDITIONNELLES. Le premier item
    // s'appuie sur $P(A \cap B) = P(A) \times P(B)$ ; celui-ci sur l'autre
    // visage de la même propriété, $P_A(B) = P(B)$ — le plus parlant : savoir
    // que $A$ est réalisé n'apprend rien sur $B$. C'est cette écriture-là qu'on
    // utilise devant un arbre, où les conditionnelles sont déjà écrites.
    kind: "template",
    id: "stmg_probaT_indep_def_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_independance",
    microId: "probaT_indep_definition",
    difficulty: 3,
    theme: "neutral",
    hint: "Indépendants veut dire : la condition ne change rien à la probabilité.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const t = tirerTableauIndependant();
      const c = t.ctx;
      const bonne = "$P_A(B) = P(B)$ : savoir que $A$ est réalisé ne change rien à la probabilité de $B$";
      return {
        text:
          `${pick(["Étude", "Enquête", "Bilan"] as const)} « ${c.sujet} » : on note $A$ l'évènement « ${lInd(c)} est ${sg(c.L[0])} » ` +
          `et $B$ l'évènement « ${ilElle(c)} est ${sg(c.C[0])} ». Ces deux évènements sont indépendants. ` +
          `Que peut-on dire de la probabilité conditionnelle $P_A(B)$ ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          "$P_A(B) = P(A)$",
          "$P_A(B) = 0$ : les deux évènements ne peuvent pas se produire ensemble",
          "$P_A(B) = P(A) \\times P(B)$",
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasTableau(t),
        explanation: exp(
          "Deux évènements sont indépendants quand la réalisation de l'un n'apporte aucune information sur l'autre. Cela s'écrit $P_A(B) = P(B)$, ou de façon équivalente $P(A \\cap B) = P(A) \\times P(B)$.",
          "On calcule la probabilité conditionnelle, puis la probabilité simple : si les deux coïncident, la condition n'a rien changé.",
          `Sur ce tableau : $P_A(B) = \\dfrac{${t.a}}{${t.ligne1}} = ${fr(Math.round((t.a / t.ligne1) * 1000) / 1000)}$ et ` +
            `$P(B) = \\dfrac{${t.col1}}{${t.total}} = ${fr(Math.round((t.col1 / t.total) * 1000) / 1000)}$ : les deux sont égales. ` +
            `⛔ Indépendant n'est pas incompatible : ici $P(A \\cap B) = ${fr(t.a / t.total)}$, qui n'est pas nul.`,
          `Si $A$ et $B$ sont indépendants, alors $P_A(B) = P(B)$.`
        ),
        choiceDiagnostics: [
          {
            choice: "$P_A(B) = 0$ : les deux évènements ne peuvent pas se produire ensemble",
            cause: "c'est la définition d'évènements INCOMPATIBLES — deux notions différentes, souvent confondues",
          },
          {
            choice: "$P_A(B) = P(A) \\times P(B)$",
            cause: "c'est $P(A \\cap B)$ qui vaut ce produit, pas la probabilité conditionnelle",
          },
        ],
      };
    },
  },

  /* ═══════════════ probaT_indep_produit ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaT_indep_produit_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_independance",
    microId: "probaT_indep_produit",
    difficulty: 2,
    theme: "neutral",
    hint: "Pour deux évènements indépendants, $P(A \\cap B) = P(A) \\times P(B)$.",
    tags: ["stmg", "maths", "probabilites", "template", "short"],
    generate: () => {
      // ⭐ 15/10/2026 — une SITUATION par tirage (25 paires d'évènements) et
      // trois façons de poser la question : la micro n'avait que deux phrases.
      const s = pick(PAIRES_INDEP);
      const pA = pick(PROBAS);
      const pB = pick(PROBAS);
      const inter = Math.round(pA * pB * 10000) / 10000;
      const question = pick([
        "Que vaut $P(A \\cap B)$ ?",
        "Quelle est la probabilité que $A$ et $B$ se réalisent TOUS LES DEUX ?",
        `Quelle est la probabilité d'avoir à la fois « ${s.A} » et « ${s.B} » ?`,
      ]);
      return {
        text:
          `${s.intro}. On note $A$ : « ${s.A} » et $B$ : « ${s.B} », et l'on admet que $A$ et $B$ sont INDÉPENDANTS. ` +
          `On sait que $P(A) = ${fr(pA)}$ et $P(B) = ${fr(pB)}$. ${question}`,
        format: "short",
        expected: [fr(inter)],
        comparator: "number_equal",
        explanation: exp(
          "Deux évènements sont indépendants si et seulement si $P(A \\cap B) = P(A) \\times P(B)$.",
          "« Les deux à la fois », c'est l'intersection $A \\cap B$. On multiplie les deux probabilités — cette formule n'est valable QUE dans le cas indépendant.",
          `$P(A \\cap B) = P(A) \\times P(B) = ${fr(pA)} \\times ${fr(pB)} = ${fr(inter)}$.`,
          `La probabilité d'avoir à la fois « ${s.A} » et « ${s.B} » vaut $${fr(inter)}$.`
        ),
      };
    },
  },

  {
    // ANGLE 2 — l'indépendance SUPPOSÉE, qui sert à calculer. Le premier item
    // vérifie une égalité ; celui-ci s'appuie dessus pour retrouver une donnée
    // manquante. C'est l'usage réel de l'hypothèse d'indépendance : elle ne se
    // teste pas toujours, elle se pose — et elle donne alors un nombre.
    kind: "template",
    id: "stmg_probaT_indep_produit_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_independance",
    microId: "probaT_indep_produit",
    difficulty: 3,
    theme: "neutral",
    hint: "Si $A$ et $B$ sont indépendants, $P(A \\cap B) = P(A) \\times P(B)$ : une division suffit à retrouver la manquante.",
    tags: ["stmg", "maths", "probabilites", "template", "short"],
    generate: () => {
      // On part de la réponse pour que le quotient tombe juste au centième.
      const pA = pick([0.2, 0.25, 0.4, 0.5, 0.8] as const);
      const pB = pick([0.1, 0.2, 0.25, 0.3, 0.5, 0.6] as const);
      const inter = Math.round(pA * pB * 10000) / 10000;
      const s = pick(PAIRES_INDEP);
      const question = pick([
        "Que vaut $P(B)$ ?",
        `Quelle est la probabilité de l'évènement $B$, « ${s.B} » ?`,
        "Retrouve la probabilité de l'évènement $B$.",
      ]);
      return {
        text:
          `${s.intro}. On note $A$ : « ${s.A} » et $B$ : « ${s.B} » ; ces deux évènements sont INDÉPENDANTS. ` +
          `On sait que $P(A) = ${fr(pA)}$ et que la probabilité d'avoir les deux à la fois vaut $${fr(inter)}$. ${question}`,
        format: "short",
        expected: [fr(pB)],
        comparator: "number_equal",
        explanation: exp(
          "Quand deux évènements sont indépendants, la probabilité de leur intersection est le produit de leurs probabilités : $P(A \\cap B) = P(A) \\times P(B)$. Cette égalité permet de retrouver l'une des trois quantités à partir des deux autres.",
          "On isole la probabilité cherchée en divisant l'intersection par la probabilité connue.",
          `$P(B) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{${fr(inter)}}{${fr(pA)}} = ${fr(pB)}$. ` +
            `Vérification : $${fr(pA)} \\times ${fr(pB)} = ${fr(inter)}$. ` +
            `⚠️ Sans l'hypothèse d'indépendance, ce calcul serait faux : $\\dfrac{P(A \\cap B)}{P(A)}$ donnerait $P_A(B)$, ` +
            `qui ne vaut $P(B)$ que dans ce cas précis.`,
          `$P(B) = ${fr(pB)}$.`
        ),
      };
    },
  },

  /* ═══════════════ probaT_indep_justifier ═══════════════ */

  {
    kind: "template",
    id: "stmg_probaT_indep_justifier_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_independance",
    microId: "probaT_indep_justifier",
    difficulty: 3,
    theme: "neutral",
    hint: "On compare $P(A \\cap B)$ au produit $P(A) \\times P(B)$ : l'égalité tranche.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      // Un tirage sur deux est EXACTEMENT indépendant : sinon la réponse serait
      // toujours « non » et l'élève cocherait sans calculer.
      const tirer = () => (Math.random() < 0.5 ? tirerTableauIndependant() : tirerTableau());
      // ⛔ Deux valeurs différentes peuvent s'afficher identiques au millième, et
      // le corrigé écrirait « les deux valeurs diffèrent » sous deux mêmes nombres.
      const illisible = (x: Tableau) =>
        x.a * x.total !== x.ligne1 * x.col1 &&
        Math.round((x.a / x.total) * 1000) === Math.round(((x.ligne1 * x.col1) / (x.total * x.total)) * 1000);
      let t = tirer();
      while (illisible(t)) t = tirer();
      const pA = t.ligne1 / t.total;
      const pB = t.col1 / t.total;
      const pInter = t.a / t.total;
      const produit = pA * pB;
      const independants = Math.abs(pInter - produit) < 1e-9;
      return {
        text:
          `On choisit ${unInd(t.ctx)} au hasard. On note $A$ : « ${ilElle(t.ctx)} est ${sg(t.ctx.L[0])} » et ` +
          `$B$ : « ${ilElle(t.ctx)} est ${sg(t.ctx.C[0])} ». ` +
          `Ces deux évènements sont-ils indépendants ?`,
        format: "qcm",
        choices: shuffle(["oui", "non", "on ne peut pas conclure avec ce tableau"]),
        expected: [independants ? "oui" : "non"],
        comparator: "mcq_exact",
        canvas: canvasTableau(t),
        explanation: exp(
          "Justifier l'indépendance demande un CALCUL : on compare $P(A \\cap B)$ et $P(A) \\times P(B)$. L'égalité signifie l'indépendance, la différence la dépendance.",
          "On calcule les trois probabilités à partir du tableau, puis on compare.",
          `$P(A) = \\dfrac{${t.ligne1}}{${t.total}} ${egal(pA, 3)} ${fr(Math.round(pA * 1000) / 1000)}$ ; ` +
            `$P(B) = \\dfrac{${t.col1}}{${t.total}} ${egal(pB, 3)} ${fr(Math.round(pB * 1000) / 1000)}$ ; ` +
            `$P(A) \\times P(B) ${egal(produit, 3)} ${fr(Math.round(produit * 1000) / 1000)}$. ` +
            `Or $P(A \\cap B) = \\dfrac{${t.a}}{${t.total}} ${egal(pInter, 3)} ${fr(Math.round(pInter * 1000) / 1000)}$.`,
          independants
            ? "Les deux valeurs coïncident : les évènements sont indépendants."
            : "Les deux valeurs diffèrent : les évènements ne sont pas indépendants."
        ),
      };
    },
  },

  {
    // ANGLE 2 — CONCLURE, en gestion. Le premier item justifie l'indépendance
    // par le calcul ; celui-ci part de deux taux égaux lus sur un arbre et
    // demande ce qu'on en tire. C'est la seule question qui intéresse
    // l'entreprise : si le taux de rebut est le même partout, changer de chaîne
    // ne sert à rien — et c'est exactement ce que dit l'indépendance.
    kind: "template",
    id: "stmg_probaT_indep_justifier_tpl_2",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_independance",
    microId: "probaT_indep_justifier",
    difficulty: 3,
    theme: "neutral",
    hint: "Deux branches conditionnelles égales : la provenance n'apprend rien sur le résultat.",
    tags: ["stmg", "maths", "probabilites", "canvas", "template"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const p1 = pick(PROBAS);
      // MÊME taux sur les deux provenances : c'est l'indépendance, vue sur l'arbre.
      const taux = pick([0.05, 0.1, 0.15, 0.2, 0.25] as const);
      const pC = Math.round((1 - taux) * 100) / 100;
      const bonne =
        `être ${sg(ctx.C[1])} est INDÉPENDANT de la provenance : connaître la provenance n'apprend rien`;
      const incompatibles = `être ${sg(ctx.C[1])} et être ${sg(ctx.L[0])} sont incompatibles`;
      return {
        text:
          `Sur cet arbre, la branche menant à « ${ctx.courtC[1]} » porte $${fr(taux)}$ ` +
          `depuis « ${ctx.courtL[0]} » COMME depuis « ${ctx.courtL[1]} ». Qu'en conclure ?`,
        format: "qcm",
        choices: makeChoices(bonne, [
          `les deux provenances fournissent le même NOMBRE ${deInd(ctx)}`,
          incompatibles,
          "on ne peut rien conclure sans connaître l'effectif total",
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        canvas: canvasArbre(ctx, p1, pC, pC, `Arbre pondéré — ${ctx.sujet}`),
        explanation: exp(
          "Quand les deux branches conditionnelles menant à un même évènement portent la MÊME probabilité, la condition n'a aucun effet : $P_A(B) = P_{\\overline{A}}(B) = P(B)$. C'est la définition de l'indépendance.",
          "On compare les deux branches du second niveau qui mènent au même évènement. Égales, la provenance n'apporte aucune information.",
          `Les deux valent $${fr(taux)}$. La probabilité totale vaut alors ` +
            `$${fr(p1)} \\times ${fr(taux)} + ${fr(Math.round((1 - p1) * 10000) / 10000)} \\times ${fr(taux)} = ${fr(taux)}$ : ` +
            `on retombe sur le même nombre, quelle que soit la répartition entre les deux provenances. ` +
            `Concrètement : changer de « ${ctx.courtL[0]} » pour « ${ctx.courtL[1]} » ne ferait rien gagner.`,
          `Être ${sg(ctx.C[1])} est indépendant de la provenance.`
        ),
        choiceDiagnostics: [
          {
            choice: `les deux provenances fournissent le même NOMBRE ${deInd(ctx)}`,
            cause: `c'est une autre question : ici $P(${tx(ctx.courtL[0])}) = ${fr(p1)}$, les deux provenances n'ont pas le même poids`,
          },
          {
            choice: incompatibles,
            cause: "incompatibles voudrait dire qu'ils ne se produisent jamais ensemble — ici ils se produisent ensemble, et souvent",
          },
        ],
      };
    },
  },

  /* ═══════════════ probaT_indep_incompatible ═══════════════ */

  {
    kind: "fixed",
    id: "stmg_probaT_indep_incompatible_fix_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_independance",
    microId: "probaT_indep_incompatible",
    difficulty: 3,
    theme: "neutral",
    hint: "Si deux évènements ne peuvent pas se produire ensemble, savoir que l'un s'est produit apprend beaucoup sur l'autre.",
    tags: ["stmg", "maths", "probabilites", "piege", "fixed"],
    text:
      "Deux évènements $A$ et $B$ de probabilités non nulles sont INCOMPATIBLES : ils ne peuvent pas se réaliser en même temps. " +
      "Sont-ils indépendants ?",
    format: "qcm",
    choices: [
      "non : incompatibles, ils ne peuvent jamais être indépendants",
      "oui : incompatible et indépendant, c'est la même chose",
      "oui, à condition que $P(A) = P(B)$",
      "on ne peut pas conclure sans connaître les probabilités",
    ],
    expected: ["non : incompatibles, ils ne peuvent jamais être indépendants"],
    comparator: "mcq_exact",
    explanation: exp(
      "Incompatibles signifie $A \\cap B = \\varnothing$, donc $P(A \\cap B) = 0$. Indépendants signifie $P(A \\cap B) = P(A) \\times P(B)$.",
      "On confronte les deux définitions : si les deux probabilités sont non nulles, leur produit ne peut pas valoir $0$.",
      "$P(A) \\times P(B) > 0$ alors que $P(A \\cap B) = 0$ : l'égalité est impossible. " +
        "Autrement dit, savoir que $A$ s'est produit rend $B$ IMPOSSIBLE — c'est le contraire de « ça ne change rien ».",
      "Deux évènements incompatibles de probabilités non nulles ne sont jamais indépendants. Ce sont deux notions opposées, pas synonymes."
    ),
    choiceDiagnostics: [
      {
        choice: "oui : incompatible et indépendant, c'est la même chose",
        cause: "a confondu deux notions contraires : l'incompatibilité est une dépendance maximale",
      },
    ],
  },

  {
    kind: "template",
    id: "stmg_probaT_indep_incompatible_tpl_1",
    niveau: "stmg",
    matiere: "maths",
    notionId: "proba_independance",
    microId: "probaT_indep_incompatible",
    difficulty: 3,
    theme: "neutral",
    hint: "Deux évènements contraires sont incompatibles : ils ne peuvent pas être indépendants.",
    tags: ["stmg", "maths", "probabilites", "piege", "template"],
    generate: () => {
      const ctx = pick(CONTEXTES);
      const cas = pick(["contraires", "independants", "ni"] as const);
      // ⚠️ Les probabilités sont TIRÉES et figurent dans l'énoncé. Sans elles,
      // la micro ne produisait que cinq questions réellement distinctes : trois
      // situations et rien d'autre, l'habillage faisant illusion.
      const pA = pick(PROBAS);
      const pB = pick(PROBAS);
      const phrase =
        cas === "contraires"
          ? `$A$ : « ${lInd(ctx)} est ${sg(ctx.C[0])} », de probabilité $${fr(pA)}$, ` +
            `et $B$ : « ${ilElle(ctx)} est ${sg(ctx.C[1])} », de probabilité $${fr(Math.round((1 - pA) * 10000) / 10000)}$`
          : cas === "independants"
            ? `$A$ : « ${ctx.genre === "f" ? "la première" : "le premier"} ${singulier(ctx)} tiré${ctx.genre === "f" ? "e" : ""} AVEC REMISE est ${sg(ctx.C[1])} », de probabilité $${fr(pA)}$, ` +
              `et $B$ : « ${ctx.genre === "f" ? "la seconde" : "le second"} l'est aussi », de même probabilité $${fr(pA)}$`
            : `$A$ : « ${lInd(ctx)} est ${sg(ctx.L[0])} », de probabilité $${fr(pA)}$, ` +
              `et $B$ : « ${ilElle(ctx)} est ${sg(ctx.C[1])} », de probabilité $${fr(pB)}$`;
      const bonne =
        cas === "contraires"
          ? "incompatibles, donc dépendants"
          : cas === "independants"
            ? "indépendants"
            : "ni incompatibles ni nécessairement indépendants";
      return {
        text: `On considère ${phrase}. Que peut-on dire de ces deux évènements ?`,
        format: "qcm",
        choices: shuffle([
          "incompatibles, donc dépendants",
          "indépendants",
          "ni incompatibles ni nécessairement indépendants",
          "incompatibles ET indépendants",
        ]),
        expected: [bonne],
        comparator: "mcq_exact",
        explanation: exp(
          "Incompatibles : ils ne peuvent pas se produire ensemble ($P(A \\cap B) = 0$). Indépendants : la réalisation de l'un ne change pas la probabilité de l'autre. Ces deux propriétés s'excluent quand les probabilités sont non nulles.",
          "On se demande d'abord si les deux évènements peuvent coexister, puis si l'un renseigne sur l'autre.",
          cas === "contraires"
            ? `${ctx.genre === "f" ? "Une même" : "Un même"} ${singulier(ctx)} ne peut pas être à la fois ${sg(ctx.C[0])} et ${sg(ctx.C[1])} : ils sont incompatibles, donc dépendants.`
            : cas === "independants"
              ? "Les deux tirages se font AVEC REMISE : le premier ne modifie pas le stock, donc les évènements sont indépendants."
              : `${ctx.genre === "f" ? "Une" : "Un"} ${singulier(ctx)} peut très bien être ${sg(ctx.L[0])} ET ${sg(ctx.C[1])} : ils ne sont pas incompatibles. Rien ne garantit non plus l'indépendance : il faudrait la vérifier par un calcul.`,
          `Ces évènements sont ${bonne}.`
        ),
        choiceDiagnostics: [
          {
            choice: "incompatibles ET indépendants",
            cause: "deux évènements de probabilités non nulles ne peuvent pas être les deux à la fois",
          },
        ],
      };
    },
  },
];
