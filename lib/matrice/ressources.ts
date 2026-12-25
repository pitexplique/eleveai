// lib/matrice/ressources.ts
//
// L'INVENTAIRE. C'est le cœur du produit, et le seul fichier du chantier
// qu'une machine ne peut pas écrire à la place d'un prof.
//
// ⚠️ LES STATUTS CI-DESSOUS SONT UNE PROPOSITION, PAS UNE VALIDATION.
// Ils ont été posés à partir des routes réellement présentes dans le dépôt et
// de ce qui a déjà tourné en classe. Frédéric doit les relire un par un :
// « validee » veut dire QU'IL l'a relue, « testee_eleves » qu'une classe l'a
// réellement utilisée. Tant qu'il ne l'a pas fait, une ressource ne devrait
// pas dépasser « a_verifier ».
//
// RÈGLE : seules `validee` et `testee_eleves` sortent du moteur. Une nouvelle
// ressource naît en `a_verifier` — donc invisible. C'est volontaire : on ne
// recommande jamais ce que personne n'a relu.
//
// ⭐ DEUX CHAMPS AJOUTÉS LE 07/08 : `type` et `resultat`.
//   — `type` dit CE QUE C'EST (un parcours, une fiche, une machine) ;
//   — `resultat` dit CE QUE ÇA REND (un score, une progression, un corrigé).
// Ils ne changent rien pour un élève : ils font exister le filtre du
// professeur, « les ressources que mes élèves peuvent vraiment faire, et dont
// je verrai quelque chose revenir ». Une ressource sans `resultat` n'est pas
// moins bonne — elle ne remonte simplement rien, et il faut le savoir avant de
// la donner à faire.

import { CAHIERS, GUIDES } from "./guides";
import type { ProfilId, RessourceEleveAI, StatutRessource } from "./types";

/** Le statut d'une ressource qu'on vient d'ajouter. Ne PAS le changer. */
export const STATUT_PAR_DEFAUT: StatutRessource = "a_verifier";

/** Les seuls statuts que le moteur accepte de recommander. */
export const STATUTS_PUBLIABLES: StatutRessource[] = ["validee", "testee_eleves"];

/**
 * ⭐ LES PORTES ÉCRITES — l'ordre des cartes quand la personne n'a RIEN dit.
 *
 * Le moteur classe au score, et c'est la bonne règle dès qu'une notion ou une
 * intention est exprimée : il répond alors à une demande. Mais sur le premier
 * écran, personne n'a rien demandé — le commentaire du moteur le dit déjà,
 * « on montre les portes de son niveau ». Or « les mieux classées » n'est pas
 * la même chose que « les bonnes » : le calcul rapide arrivait premier chez le
 * parent parce qu'il porte `testee_eleves` (+1), pas parce qu'un parent vient
 * chercher ça.
 *
 * Frédéric, 12/08 : « Espace parents en premier, coach en 2°, photographier
 * un cours en troisième ». Trois portes, dans cet ordre, et le score reprend
 * la main dès qu'on lui parle.
 *
 * ⚠️ Un id absent des candidats est simplement sauté (mauvais profil, statut
 * non publiable) : cette liste ne force jamais l'affichage d'une ressource
 * qui n'a pas passé les filtres.
 *
 * ⛔ N'écrire une liste ici que si l'ordre au score est FAUX pour ce profil.
 * Ailleurs, le score fait mieux que nous.
 *
 * ── ⭐ 22/08/2026 — CES LISTES NE REMPLISSENT PLUS L'ÉCRAN, ELLES L'OUVRENT ──
 * `NB_MAX` est passé de 3 à 6 (moteur.ts). Une liste de trois entrées ne dit
 * donc plus « voici les trois cartes » mais « voici les trois PREMIÈRES » : le
 * score reprend la main pour les places 4 à 6, sous le même seuil et la même
 * règle d'une seule ressource par famille.
 *
 * C'est le bon partage, et il n'y a rien à rallonger ici par symétrie : ce
 * qu'un prof sait mieux que le calcul, c'est PAR OÙ on commence — la quatrième
 * carte d'un écran, elle, est exactement ce que le score sait faire. Une liste
 * de six serait six lignes à tenir à jour pour reproduire ce qui se calcule.
 *
 * ── TROIS FORMES D'ENTRÉE ───────────────────────────────────────────────────
 *   « photo-cours »  un id précis ;
 *   « type:coach »   la mieux classée de ce TYPE — c'est ce qu'il faut pour
 *                    « le coach », parce qu'il y en a cinq et que celui qui
 *                    convient dépend de la matière cliquée. Un id figé aurait
 *                    donné le coach de maths à un élève venu pour l'espagnol ;
 *   « * »            la mieux classée qui reste, quelle qu'elle soit. C'est
 *                    le TROU laissé au score.
 *
 * Frédéric, 12/08, pour l'élève à partir de la 6ᵉ : « Coach en 1er, en 2de
 * position ce que tu veux en fonction de la classe, et en 3ᵉ photo du cours ».
 * La place du milieu reste donc au moteur : c'est là que la saison, le niveau
 * et les évaluations nationales font leur travail, et ils le font mieux
 * qu'une liste écrite en août.
 */
const PORTES_ELEVE_DES_LA_6E = ["type:coach", "*", "photo-cours"];

/**
 * ⭐ LA 6ᵉ PREND SA PROPRE LISTE (Frédéric, 23/08/2026) — « je veux fiches de
 * cours juste après parcours en 6ᵉ, pour maths et français ».
 *
 * C'est la seule classe qui sorte du rang commun, et pour une raison qui n'est
 * pas un goût : elle est la seule à avoir une collection de fiches COMPLÈTE
 * dans les deux matières — 17 en maths, 9 en français, écrites sur le BO. La
 * 5ᵉ et le CM2 en ont aussi, la Première en a une ; aucune des trois n'a la
 * paire. Le jour où la 5ᵉ l'aura, elle prendra la même liste, pas avant.
 * ✅ FAIT LE 26/08/2026 — la 5ᵉ a sa paire (20 maths, 14 français) et prend
 *    cette forme exacte : voir PORTES_5E. La 4ᵉ, elle, en prend une autre,
 *    parce que Frédéric a demandé un ordre différent — voir PORTES_4E.
 *
 * L'ORDRE, ET CE QU'IL DIT :
 *   1. le coach          — on explique quand ça coince ;
 *   2. le joker          — la saison (l'évaluation nationale, à la rentrée) ;
 *   3. les parcours      — on va voir où on en est ;
 *   4-5. les deux fiches — et on relit la notion, dans les deux matières ;
 *   6. photographier     — la décision du 12/08, qui garde sa place.
 *
 * ⚠️ SIX ENTRÉES POUR SIX PLACES (`NB_MAX`) : cette liste remplit l'écran, le
 * score n'a plus la main après elle. Conséquence à connaître — `coach-francais`
 * ne sort plus tout seul en 6ᵉ ; il sortait au score, il n'était écrit nulle
 * part, et « type:coach » ne rend que le mieux classé. Il revient au premier
 * clic sur « Français ».
 * ⚠️ Un id absent des candidats est sauté sans bruit : hors saison, le joker
 * prend simplement la ressource suivante au score.
 */
const PORTES_6E = [
  "type:coach",
  "*",
  "parcours",
  "fiches-maths-6e",
  "fiches-francais-6e",
  "photo-cours",
];

/**
 * ⭐ LE CYCLE 3 — CM1 et CM2 (Frédéric, 19/08/2026 : « remets coach maths,
 * coach français, dictée du jour », puis « oui » pour le CM1).
 *
 * Trois identifiants, aucun « * » : au primaire on ne laisse pas une case au
 * hasard du score. Et pas de `type:coach` non plus — à cet âge il n'y a que
 * deux coachs ouverts, maths et français, et ils doivent sortir TOUS LES DEUX.
 * Le joker n'en aurait donné qu'un.
 *
 * ⚠️ 22/08/2026 — CETTE PHRASE EST À MOITIÉ PÉRIMÉE, ET IL FAUT LE SAVOIR.
 * « Aucune case au hasard du score » était vrai tant que `NB_MAX` valait 3 :
 * trois portes écrites remplissaient l'écran, le calcul n'avait plus la main.
 * À six places, il reprend les trois dernières — au CM1 et au CM2 ce sont les
 * parcours, les cahiers et le dico, c'est-à-dire tout ce que ces classes ont
 * de publiable, et il n'y a donc pas de hasard à craindre : le score ne CHOISIT
 * plus, il finit la liste. Ce qui reste vrai, et qui est le vrai sujet de cette
 * note, c'est l'ORDRE DES TROIS PREMIÈRES.
 *
 * Pourquoi une liste écrite alors que la règle dit de laisser faire le score :
 * parce qu'au score la 3ᵉ carte est « Les parcours ». La dictée du jour a
 * exactement le même score (7, comme les deux coachs) et arrive après — c'est
 * l'ORDRE DU FICHIER qui la sortait, pas un jugement. Or c'est un rituel de
 * cinq minutes qu'un élève de cet âge fait seul, tous les jours : c'est la
 * bonne troisième porte du primaire.
 *
 * ⛔ Rien avant le CM1. Le CE2 et en dessous n'ont ni parcours ni dico ; leur
 * inventaire est si court que le score dit déjà la même chose qu'une liste, et
 * une liste de plus serait une chose de plus à tenir à jour pour rien.
 *
 * ⭐⭐ SAUF LE CP, DEPUIS LE 03/09/2026 — et c'est la règle ci-dessus qui a
 * changé, pas une exception qu'on lui arrache. Le CP a désormais quelque chose
 * que le score ne peut pas peser : les FICHES D'ÉCRITURE. Frédéric : « en
 * première position ». Un enfant de six ans ne vient pas chercher un coach, il
 * vient apprendre à tracer ses lettres — et c'est ce que le parent imprime.
 * Le score la mettrait après les coachs, parce qu'il compte des liens, pas ce
 * qu'on fait à cet âge-là. Voir `PORTES_CP` juste en dessous.
 */
const PORTES_ELEVE_CYCLE_3 = ["coach-maths", "coach-francais", "dictee-du-jour"];

/**
 * ⭐ LE CP : LA FEUILLE D'ABORD.
 *
 * ⚠️ DEUX JOKERS SUR TROIS : on n'écrit que la première place, celle qu'on sait
 * meilleure que le score. Le reste suit le calcul — figer les trois cartes d'une
 * classe dont l'inventaire grossit chaque semaine serait faux avant la fin du
 * mois.
 * ⚠️ Le CE1 garde le score pour l'instant : les fiches d'écriture le visent
 * aussi, mais un CE1 sait déjà tracer ses lettres — chez lui, l'entrainement
 * passe devant l'apprentissage du geste. À rouvrir quand les majuscules et les
 * mots fréquents existeront.
 */
const PORTES_CP = ["fiches-ecriture", "*", "*"];

/**
 * ⭐ L'ADULTE — LE RITUEL D'ABORD, LE COACH ENSUITE (21/08/2026).
 *
 * C'est l'ordre inverse de celui de l'élève, et c'est délibéré. Un élève vient
 * avec un devoir : le coach est sa porte. Un adulte revient tous les jours ou
 * ne revient pas — cinq minutes de calcul, cinq mots, cinq lignes de dictée.
 * Le rituel est ce qui le ramène ; le coach est ce qu'il ouvre une fois qu'il
 * est revenu.
 *
 * ⚠️ AUCUN « * », ET IL N'EN FAUT TOUJOURS PAS. Le joker sert à laisser une
 * case au score au MILIEU d'une liste ; ici il n'y a rien à intercaler, et
 * depuis le 22/08 le score prend de toute façon les places qui restent après la
 * dernière entrée écrite. L'espagnol du jour arrive donc par là.
 * ⛔ PAS DE `coach-francais` : le coach n'a PAS de classe adulte en français,
 * et `normalizeClasse` retomberait EN SILENCE sur la 6ᵉ (voir le piège n°1 de
 * coach.ts). Un adulte y trouverait le français d'un sixième sans qu'on le
 * prévienne. C'est le seul trou de l'étagère, et il est connu.
 *
 * ── ⭐ 22/08/2026 — LE CRPE PREND LA TROISIÈME PLACE ────────────────────────
 * Frédéric : « à élève classe adulte tu rajoutes CRPE en encart, choisis sa
 * position ».
 *
 * Les deux rituels gardent les places 1 et 2 : la décision du 21/08 ci-dessus
 * tient toujours, c'est le rituel qui ramène un adulte, et une offre payante en
 * premier écran dirait le contraire de tout le reste du site.
 *
 * La page CRPE n'a pas de seconde route — hors du lexique, une carte est sa
 * seule porte. S'ajoute qu'elle EXPIRE : les inscriptions se jouent avant le
 * 24 octobre (ex-3 octobre), alors qu'un coach est là toute l'année.
 *
 * ⛔ Ne pas la monter en première place « parce qu'elle rapporte ». Un adulte
 * qui arrive doit voir ce qui est gratuit avant ce qui est payant.
 * ⚠️ À REVOIR APRÈS LE CONCOURS : passé le printemps 2027, cette ligne s'efface
 * — sinon l'étagère de l'adulte gardera l'affiche d'une session terminée.
 *
 * ── ⭐ ET `coach-maths` REVIENT, LE MÊME JOUR ────────────────────────────────
 * Cette liste n'en comptait que trois, et la note disait pourquoi : à
 * `NB_MAX = 3`, ajouter le CRPE ne pouvait pas être autre chose que remplacer,
 * et c'est le coach qui avait cédé. Le plafond est passé à six dans l'heure
 * (Frédéric : « on passe de 3 à 4, 5 ou 6 »), donc l'arbitrage n'a plus lieu
 * d'être : le coach reprend sa place, en quatrième, derrière l'offre qui expire
 * et devant ce que le score ajoutera.
 * ⚠️ C'est SA classe adulte qu'il ouvre — « Calculs du quotidien », 24 micros
 * et 861 lignes — et non un repli silencieux sur la 6ᵉ. Voir sa fiche.
 * ⛔ TOUJOURS PAS DE `coach-francais` : le trou du français adulte est réel et
 * il n'a pas bougé (piège n°1 de coach.ts). Six places ne le comblent pas.
 */
const PORTES_ADULTE = ["calcul-rapide", "dictee-du-jour", "coach-maths"];

/**
 * ⭐ LE CM2 ET LA 5ᵉ PRENNENT LEUR LISTE (24/08/2026) — même raison que la 6ᵉ.
 *
 * Elles ont maintenant leurs fiches, et elles doivent les voir. Ce ne sont pas
 * des copies de PORTES_6E : chaque classe garde ce qui la caractérise.
 *
 * ⚠️ LE CM2 GARDE SES DEUX COACHS NOMMÉS, pas `type:coach`. C'est la décision du
 * 19/08, et elle tient : à cet âge il n'y a que deux coachs ouverts, maths et
 * français, et ils doivent sortir TOUS LES DEUX — le joker n'en donnerait qu'un.
 * La dictée du jour cède sa place aux fiches ; elle revient au score dès qu'on
 * clique « Français », et elle est dans les chips.
 *
 * ⚠️ LA 5ᵉ N'A QU'UNE CARTE DE FICHE, et c'est voulu : elle n'a pas une seule
 * fiche de français. Sa sixième place revient donc au score, pas à un doublon.
 * ⛔ Ne pas y écrire `fiches-maths-6e` pour « remplir » : le moteur le sert déjà
 * tout seul au rang 1 quand il reste de la place, et il l'annonce alors « au
 * niveau juste en dessous ». Écrit ici, il passerait DEVANT la fiche de 5ᵉ.
 */
const PORTES_CM2 = [
  "coach-maths",
  "coach-francais",
  "parcours",
  "fiches-maths-cm2",
  "fiches-francais-cm2",
  "dictee-du-jour",
];

/**
 * ⭐ 26/08/2026 — LA 5ᵉ PREND ENFIN LA LISTE DE LA 6ᵉ, COMME PROMIS.
 * La note de PORTES_6E disait, le 23/08 : « Le jour où la 5ᵉ [aura la paire
 * de collections], elle prendra la même liste, pas avant. » Ce jour est venu —
 * 20 fiches de maths et 14 de français. On applique la promesse, à la lettre :
 * même forme, même ordre, avec ses deux identifiants à elle.
 */
const PORTES_5E = [
  "type:coach",
  "*",
  "parcours",
  "fiches-maths-5e",
  "fiches-francais-5e",
  "photo-cours",
];

/**
 * ⭐ 26/08/2026 — LA 4ᵉ SORT DU RANG COMMUN, ET L'ORDRE EST CELUI DE FRÉDÉRIC.
 * « quand je tape élève 4e français les fiches de cours et exercices corrigés
 * n'apparaissent pas dans les cards, mets-la après coach et parcours ».
 *
 * D'où COACH · PARCOURS · FICHE, et pas la forme de la 6ᵉ : celle-ci glisse un
 * joker en 2ᵉ place (la saison), ce qui repousse la fiche au rang 4. La demande
 * dit rang 3, on écrit rang 3.
 *
 * ⛔ CE QUE CETTE LISTE NE FAIT PAS, ET IL FAUT LE SAVOIR AVANT DE LA LIRE.
 * Elle ne s'applique QUE quand l'élève n'a encore rien dit. `moteur.ts` :
 *     const portes = repliSurLeNiveau ? PORTES_ECRITES[profil.id] : undefined;
 * et `repliSurLeNiveau` exige notion, intention ET matière muettes. CLIQUER
 * « Français » EST UNE DEMANDE : à partir de là, l'ordre des six cartes est
 * celui du SCORE, et aucune ligne écrite ici ne le change. (Règle posée le
 * 22/08 lors de l'épisode IA — voir le long commentaire de moteur.ts au-dessus
 * de cette ligne.) ⚠️ NE PAS ESPÉRER RÉGLER UN ORDRE « APRÈS CLIC MATIÈRE » EN
 * ÉCRIVANT ICI : ce qui rend une fiche visible sur un clic de matière, c'est sa
 * DÉCLARATION dans RESSOURCES, pas sa présence dans une porte.
 *
 * ⛔ TROIS JETONS `type:`, ET SURTOUT PAS TROIS IDENTIFIANTS. Écrire
 * `["type:coach", "parcours", "fiches-maths-4e", "fiches-francais-4e"]` a été
 * essayé et MESURÉ le 26/08 : les deux défauts sont réels.
 *
 *   1. `parcours` EST UN IDENTIFIANT DE MATHS (`matiere: "maths"`, ligne ~535),
 *      pas un mot générique. Frédéric, le 26/08 : « il y a des parcours en
 *      maths et en français », puis « les parcours sont basés sur les coachs ».
 *      Un id figé ne sert donc qu'UNE matière ; `type:parcours` rend celui de
 *      la matière lue.
 *      ✅ VÉRIFIÉ MATIÈRE PAR MATIÈRE, LES CINQ DU PÉRIMÈTRE ONT LA PAIRE :
 *          maths     coach-maths     · parcours          · /parcours
 *          français  coach-francais  · parcours-francais · /parcours-francais
 *          anglais   coach-anglais   · parcours-anglais  · /parcours-english-maths
 *          espagnol  coach-espagnol  · parcours-espagnol · /parcours-espagnol
 *          IA        coach-ia        · parcours-ia       · /parcours-ia
 *      Les dix pages répondent en 200. `type:coach` et `type:parcours` ne
 *      tombent donc jamais à vide sur une de ces cinq matières.
 *      ⛔ L'ÉCONOMIE EST HORS PÉRIMÈTRE, ET CE N'EST PAS UN OUBLI. Frédéric,
 *      26/08 : « pour le moment je n'ai pas intégré économie, on s'occupe maths
 *      français anglais espagnol et IA ». État mesuré le jour même, pour le
 *      jour où elle entrera : /coach-ia/economie répond 200 mais aucune
 *      ressource `coach-economie` n'est déclarée ici, et /parcours-economie
 *      n'existe pas (404). Il y a donc DEUX gestes à faire, pas un.
 *      ⭐ 10/09/2026 — LE PREMIER GESTE EST FAIT, LE SECOND NON. `coach-economie`
 *      est déclaré plus bas (Frédéric : « rajoute la chips economie avant ia ») ;
 *      /parcours-economie répond toujours 404. ⛔ CONSÉQUENCE À CONNAÎTRE ICI :
 *      `type:parcours` retombe donc sur le parcours d'une AUTRE matière pour un
 *      4ᵉ venu pour l'économie — la liste ci-dessous ne vaut toujours pas pour
 *      elle, et l'économie n'a que deux tiers de porte tant que ce parcours
 *      n'existe pas.
 *
 *   2. LE FILTRE PAR MATIÈRE N'EST PAS SYMÉTRIQUE. Une demande de FRANÇAIS
 *      écarte bien les ressources de maths ; une demande de MATHS n'écarte pas
 *      celles de français (visible aussi sur `coach-francais`, qui sort au
 *      rang 2 d'un 5ᵉ venu pour les maths). Avec deux ids de fiche écrits, un
 *      4ᵉ venu pour les maths recevait `fiches-maths-4e` au rang 3 PUIS
 *      `fiches-francais-4e` au rang 4 — deux cartes de fiches, dont une hors
 *      sujet. `type:fiche` n'en rend qu'UNE, la mieux classée, et la mieux
 *      classée est celle de la matière lue.
 *
 * ⚠️ TROIS ENTRÉES, PAS SIX. Les places 4 à 6 restent au score, selon la règle
 * posée en tête de ce fichier : ce qu'un prof sait mieux que le calcul, c'est
 * par où on COMMENCE. On n'écrit pas la fin d'un écran par symétrie.
 */
const PORTES_4E = ["type:coach", "type:parcours", "type:fiche"];

/**
 * ⭐⭐ LES PORTES D'UNE MATIÈRE CLIQUÉE (15/09/2026) — Frédéric, pour l'élève
 * de 1re qui clique « Maths » : « en premier coach, deuxième fiche cours,
 * troisième fiche exercices, prendre photo ».
 *
 * ⚠️ C'EST UNE TABLE À PART, ET ELLE NE CONTREDIT PAS LA RÈGLE DU 16/08.
 * `PORTES_ECRITES` ne vaut que quand personne n'a rien dit — cliquer une
 * matière EST une demande, et le score reprenait la main. Mesuré ce jour sur
 * « élève 1re + Maths » : coach, évaluation annuelle, photo, mes résultats,
 * calcul rapide, DICTÉE — les deux fiches de la classe absentes, parce que le
 * calcul rapide et la dictée portent `testee_eleves` (+1) et que le filtre de
 * matière ne retient pas le français (voir la note de PORTES_4E). Le score
 * n'était pas faux au sens du calcul ; il était faux pour un lycéen qui vient
 * de dire « maths ». C'est exactement le cas où une liste se justifie.
 *
 * Elle s'applique quand la matière est cliquée SEULE — ni notion, ni intention
 * lue. Dès qu'un mot de plus est dit (« les fractions », « m'entraîner »), le
 * score répond, comme avant. Même forme que PORTES_ECRITES : des identifiants
 * ou des jetons `type:` / `*`, pris dans les candidats déjà filtrés par la
 * matière — un id qui n'y est pas est sauté sans bruit.
 *
 * ⚠️ QUATRE ENTRÉES, PAS SIX : les places 5 et 6 restent au score (l'évaluation
 * annuelle, les résultats). On n'écrit que ce qu'on sait meilleur que le calcul.
 * ⛔ N'écrire une ligne ici que si l'ordre au score est FAUX pour ce profil et
 * cette matière — la règle du fichier, appliquée une matière à la fois.
 */
export const PORTES_PAR_MATIERE: Partial<Record<ProfilId, Partial<Record<string, string[]>>>> = {
  premiere: {
    maths: ["coach-maths", "fiches-maths-premiere", "fiches-exercices-maths-premiere", "photo-cours"],
  },
};

export const PORTES_ECRITES: Partial<Record<ProfilId, string[]>> = {
  adulte: PORTES_ADULTE,
  /**
   * ⭐ LES FICHES ENTRENT CHEZ LE PARENT ET CHEZ L'ENSEIGNANT (23/08/2026) —
   * « ainsi que pour parents et profs en 6ᵉ ».
   *
   * ⚠️ CES DEUX LISTES SONT INDEXÉES PAR RÔLE, PAS PAR CLASSE : elles servent
   * le parent d'un CP comme celui d'un 6ᵉ. Ce n'est pas un problème, et c'est
   * même le mécanisme qui rend la demande réalisable en une ligne : les deux
   * fiches ne sont candidates que si la CLASSE DITE est « 6e » (leurs `niveaux`
   * ne contiennent que « 6e » et « adulte »), donc chez le parent d'un CP les
   * deux entrées sont sautées sans bruit et le score reprend la place.
   * Autrement dit : « en 6ᵉ » n'est pas écrit ici, il est écrit dans la
   * ressource — et c'est le bon endroit, puisque c'est elle qui est de 6ᵉ.
   *
   * ⚠️ `parcours` N'A PAS « parent » DANS SES NIVEAUX, et il sort quand même :
   * c'est la seconde porte qui le fait entrer, celle de la classe dite. Un
   * parent qui a cliqué « 6ᵉ » reçoit donc bien les parcours PUIS les deux
   * fiches, dans l'ordre demandé ; celui qui a cliqué « CP » n'a ni l'un ni
   * l'autre, et le score reprend les trois places. Le même mécanisme sert deux
   * fois, et c'est pour ça que ces listes tiennent en six lignes.
   */
  parent: [
    "espace-parents",
    "coach-maths",
    "parcours",
    // ⭐ `type:fiche` ET NON DEUX IDENTIFIANTS DE 6ᵉ (24/08/2026). Ces listes
    // sont indexées par RÔLE : elles servent le parent d'un CM2 comme celui
    // d'une 6ᵉ. Nommer `fiches-maths-6e` marchait tant que la 6ᵉ était seule à
    // en avoir ; depuis que le CM2 et la 5ᵉ ont les leurs, un identifiant figé
    // servirait la fiche de 6ᵉ au parent d'un CM2 — ou pire, la ferait passer
    // DEVANT la bonne chez le parent d'un 5ᵉ, qui l'attrape au rang 1.
    // Le joker prend la mieux classée, et la mieux classée est celle de la
    // classe dite : rang 0 vaut 6 points, rang 1 n'en vaut que 3.
    // ⚠️ Deux jetons, deux cartes — `premier()` ne rend jamais deux fois le
    // même identifiant. Chez un CM2 ce sont les maths et le français.
    // ⚠️ EN 5ᵉ, LE SECOND JETON ATTRAPE « LE DICO » — mesuré, pas supposé. Il
    // est de `type: "fiche"` lui aussi, et comme la 5ᵉ n'a pas de fiche de
    // français, c'est lui le suivant au score. On l'accepte : le dico des mots
    // de consigne est une bonne carte pour un 5ᵉ, et il ne promet rien qu'il ne
    // tienne. Ce serait un défaut s'il PRENAIT la place d'une fiche de cours ;
    // il prend celle qui reste.
    "type:fiche",
    "type:fiche",
    "photo-cours",
  ],
  /**
   * ⭐ L'ENSEIGNANT AVAIT ZÉRO LISTE ÉCRITE, ET C'ÉTAIT JUSTE JUSQU'ICI.
   *
   * La règle du fichier dit de ne rien écrire tant que l'ordre au score est bon
   * — et il l'était : à la rentrée, un professeur de 6ᵉ recevait les deux
   * évaluations nationales, leur sommaire, les deux coachs et les parcours.
   * Rien à redire. Ce que le score ne pouvait pas deviner, c'est que les fiches
   * viennent d'être écrites et qu'un enseignant les veut sous la main — c'est
   * exactement le cas où une liste se justifie.
   *
   * ⚠️ TROIS JOKERS SUR SIX : les places 1, 2 et 6 restent au calcul. C'est
   * volontaire — la rentrée, le brevet, les conseils de classe ne tombent pas
   * aux mêmes dates, et une liste figée d'enseignant serait fausse dix mois sur
   * douze. On n'écrit que le milieu, celui qu'on sait meilleur que le score.
   */
  prof: ["*", "*", "parcours", "type:fiche", "type:fiche", "*"],
  cp: PORTES_CP,
  cm1: PORTES_ELEVE_CYCLE_3,
  cm2: PORTES_CM2,
  "6e": PORTES_6E,
  "5e": PORTES_5E,
  "4e": PORTES_4E,
  "3e": PORTES_ELEVE_DES_LA_6E,
  seconde: PORTES_ELEVE_DES_LA_6E,
  premiere: PORTES_ELEVE_DES_LA_6E,
  terminale: PORTES_ELEVE_DES_LA_6E,
};

export const RESSOURCES: RessourceEleveAI[] = [
  // ── Le coach ───────────────────────────────────────────────────────────
  {
    id: "coach-maths",
    titre: "Le coach maths",
    promesse: "Une question à la fois, corrigée, avec l'explication quand on se trompe.",
    url: "/coach-ia/maths",
    // ⭐ « prof » AJOUTE LE 08/08. Un enseignant ne voyait NI le coach NI les
    // parcours : les deux ressources qui gardent une trace du travail des
    // eleves etaient invisibles a celui qui les leur donne. C'est exactement
    // la demande « trouver une ressource utilisable par mes eleves, avec un
    // resultat a la cle » (point 12 de la refonte).
    // ⭐ « parent » AJOUTÉ LE 12/08. Il ne voyait PAS le coach — la ressource
    // la plus utilisée du site était invisible à l'adulte assis à côté de
    // l'enfant, exactement comme le professeur avant le 08/08. Un parent ne
    // vient pas s'entraîner pour lui : il vient voir ce que son enfant fait,
    // et refaire une question avec lui.
    // ⭐ « adulte » AJOUTÉ LE 21/08/2026, et il ne s'agit pas d'un repli sur la
    // 6ᵉ : le coach a sa PROPRE classe adulte, « Calculs du quotidien » —
    // 24 micros (budget, prix unitaire, comparer deux offres, remises, doses,
    // horaires, lire un tableau) et une banque de 861 lignes, écrites avant
    // que la matrice sache les proposer. Elles étaient atteignables seulement
    // en ouvrant le sélecteur du coach à la main.
    niveaux: ["cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "adulte", "prof", "parent"],
    matiere: "maths",
    notions: ["*"],
    // « preparer » aussi : un élève qui a un contrôle vendredi vient s'entraîner
    // au coach — c'est même la première chose à lui proposer.
    intentions: ["comprendre", "entrainer", "corriger", "preparer"],
    type: "coach",
    resultat: "progression",
    statut: "testee_eleves",
    testeeAvec: "Collège du Dimitile",
    accepteNotion: "maths",
  },
  {
    // ☀️ « UNE NOTION PAR JOUR AVEC TI MARGO » (29/11/2026, Frédéric :
    // « rajouter notion du jour du CP à la terminale […] dans ressources.ts »,
    // « pour que ça marche dans la barre de recherche »). Adaptée de Yangcong :
    // la vidéo, puis le coach de la micro, puis le short en défi. ~10 minutes.
    // `validee` : c'est lui qui la demande en ligne et dans la recherche.
    id: "notion-du-jour",
    titre: "La notion du jour avec Ti Margo",
    promesse: "Une notion par jour : une vidéo, quelques questions, un défi. Environ 10 minutes.",
    url: "/notion-du-jour",
    niveaux: ["cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "parent", "prof"],
    matiere: "maths",
    notions: ["*"],
    motsCles: ["notion du jour", "une notion par jour", "ti margo", "dessin animé", "10 minutes", "rituel"],
    intentions: ["rituel", "comprendre", "entrainer"],
    type: "rituel",
    statut: "validee",
  },
  {
    id: "coach-francais",
    titre: "Le coach français",
    promesse: "Repérer l'erreur d'abord, corriger ensuite.",
    url: "/coach-ia/francais",
    /* ✅ « seconde » ajoutée le 18/08/2026, une fois ses 96 seconds items
       écrits : `scripts/verifier-demarrage.ts seconde francais complete` rend
       96/96. Le matin, la même commande en donnait 90 qui levaient.
       ⛔ Elle s'arrête là : la 1re n'a pas de banque de français. */
    niveaux: ["cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde"],
    matiere: "francais",
    notions: ["conjugaison", "grammaire", "orthographe", "lecture", "vocabulaire"],
    intentions: ["comprendre", "entrainer", "corriger", "preparer"],
    type: "coach",
    resultat: "progression",
    statut: "testee_eleves",
    testeeAvec: "Collège du Dimitile",
    accepteNotion: "francais",
  },
  {
    id: "coach-anglais",
    titre: "Le coach anglais",
    promesse: "Du A1 au B2, chacun à son rythme.",
    // ⚠️ /coach-ia/english-maths, pas /coach/serie?matiere=anglais : sans classe,
    // le tutor retombe sur la 6e en maths (normalizeClasse a sa whitelist).
    // Le sommaire, lui, ouvre bien la bonne matière.
    url: "/coach-ia/english-maths",
    niveaux: ["6e", "5e", "4e", "3e", "seconde", "premiere", "terminale"],
    matiere: "anglais",
    notions: ["anglais"],
    intentions: ["comprendre", "entrainer"],
    type: "coach",
    resultat: "progression",
    statut: "validee",
  },
  {
    // Manquait à l'inventaire jusqu'au 06/08 : le bouton « Espagnol » n'ouvrait
    // que la dictée du jour, alors que le coach existe depuis des mois.
    id: "coach-espagnol",
    titre: "Le coach espagnol",
    promesse: "Du A1 au B2, chacun à son rythme.",
    url: "/coach-ia/espagnol",
    // ⭐ LA 6ᵉ EST DEDANS (tranché par Frédéric le 06/08). La LV2 commence
    // officiellement en 5ᵉ, et l'espagnol ne sortait donc pas pour un 6ᵉ — ce
    // qui était juste sur le papier et faux dans une salle : les classes
    // bilangues font de l'espagnol dès la 6ᵉ, et le coach est en A1→B2, pas en
    // niveaux de classe. On ne descend PAS plus bas : au primaire, la LV1 est
    // l'anglais et rien d'autre.
    niveaux: ["6e", "5e", "4e", "3e", "seconde", "premiere", "terminale"],
    matiere: "espagnol",
    notions: ["espagnol"],
    intentions: ["comprendre", "entrainer", "preparer"],
    type: "coach",
    resultat: "progression",
    statut: "validee",
  },
  {
    /**
     * ⭐ L'ÉCONOMIE ENTRE DANS L'INVENTAIRE LE 10/09/2026 (Frédéric : « rajoute
     * sur la page d'accueil la chips economie avant ia, brancher sur coach
     * economie »).
     *
     * Elle en était sortie deux fois, et il faut le savoir avant de relire
     * cette entrée :
     *   — 23/07/2026, le menu : « coach pas assez fourni » (voir le
     *     commentaire de NAV_ECONOMIE, components/Header.tsx) ;
     *   — 26/08/2026, la matrice : « pour le moment je n'ai pas intégré
     *     économie » (voir la note de PORTES_4E, plus haut dans ce fichier).
     * La note du 26/08 disait qu'il y aurait DEUX gestes à faire le jour venu :
     * déclarer le coach ici, et écrire /parcours-economie. Le premier est fait ;
     * ⛔ LE SECOND NON — la route répond toujours 404, et c'est pour ça qu'il
     * n'y a pas de ressource `parcours-economie` en dessous. Une matière à
     * moitié ouverte est une matière dont on cherchera l'autre moitié.
     *
     * ⚠️ CE QUI EXISTE VRAIMENT DERRIÈRE, MESURÉ LE 10/09 : sept thèmes
     * (entreprise, marché, travail, monnaie, budget, fiscalité, élections), UNE
     * micro-compétence chacun, ~20 énoncés par micro. C'est un coach de
     * VOCABULAIRE économique — d'où la promesse, qui ne promet que ça.
     *
     * ⭐ LE CM1 ET LE CM2 SONT DEDANS, ET C'EST UNE MESURE QUI LES A FAIT
     * ENTRER. Première rédaction : « pas de primaire », au motif qu'un CM1 ne
     * lit pas « valeur ajoutée ». Le contrôle a montré l'inverse — un CM2 qui
     * tape « la monnaie et les prix » recevait la notion d'économie (le lexique
     * la reconnaît) et AUCUNE ressource pour l'ouvrir : sa seule carte était
     * son tableau de bord. Une matière qu'on sait lire et qu'on ne peut pas
     * ouvrir est pire qu'une matière absente.
     * ⚠️ Le CP, le CE1 et le CE2 restent dehors, et ils ne perdent rien : leur
     * programme de MATHS contient « Monnaie », et la branche du programme passe
     * avant le lexique (voir la note de trous-de-la-matrice). Le CM1 et le CM2,
     * eux, n'ont plus de notion « monnaie » en maths — d'où le trou.
     * ⚠️ « prof » et « parent », comme partout ailleurs : sans ces deux mots,
     * un enseignant qui clique « Économie » n'obtient rien du tout.
     * ⏭️ « adulte » N'Y EST PAS, et c'est une décision à prendre, pas un oubli :
     * l'impôt, l'inflation et le budget sont exactement ce qu'un adulte vient
     * chercher. Son coach de maths a déjà une classe « Calculs du quotidien » ;
     * l'économie n'a pas encore de palier écrit pour lui.
     */
    id: "coach-economie",
    titre: "Le coach économie",
    promesse: "Les mots de l'économie, un par un : entreprise, marché, impôt, budget.",
    url: "/coach-ia/economie",
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "prof", "parent"],
    matiere: "economie",
    notions: ["economie"],
    intentions: ["comprendre", "entrainer", "decouvrir"],
    type: "coach",
    resultat: "progression",
    statut: "validee",
  },
  {
    id: "coach-ia",
    titre: "Le coach IA",
    promesse: "Comprendre ce qu'est vraiment une intelligence artificielle.",
    url: "/coach-ia/ia",
    // ⭐ DU CM1 À LA TERMINALE (16/08/2026). Frédéric : « la matière IA a
    // disparu » — écran de 5ᵉ à l'appui — puis, quand je proposais la 6ᵉ :
    // « le coach pour la matière IA n'est pas fait par classe mais par niveau ! »
    //
    // Ce n'était pas un masquage (MATIERES_MASQUEES est vide depuis le 07/08),
    // c'était ARITHMÉTIQUE : l'IA n'existait qu'à partir de la 4ᵉ, un 5ᵉ n'avait
    // donc aucune ressource d'IA, et la rangée des matières — qui se déduit des
    // ressources — n'avait rien à afficher. Le mécanisme a bien fonctionné ; ce
    // sont les niveaux déclarés ici qui étaient faux.
    //
    // 🔑 ET LA RAISON DE FOND EST CELLE DE FRÉDÉRIC : CE COACH N'EST PAS RANGÉ
    // PAR CLASSE. Sa banque est en A1 → C1 (questionBank/{a1,a2,b1,b2,c1}/ia)
    // et `IA_CLASSES` dans app/coach-ia/[matiere]/page.tsx ne contient pas une
    // seule classe. Écrire « à partir de la 4ᵉ » revenait donc à traduire en
    // classes une échelle qui n'en a pas — la même erreur que pour l'espagnol
    // et l'anglais, qui sont aussi en niveaux du cadre européen.
    //
    // ⚠️ LE CM1 N'EST PAS UN PLANCHER DE CONTENU, C'EST UN PLANCHER DE LECTURE.
    // Le A1 se lit (« Avec tes mots : qu'est-ce qu'une intelligence
    // artificielle ? »), mais il se lit seul, en QCM, sans image — au CP, au
    // CE1 et au CE2, on apprend encore à déchiffrer. Une ligne suffit le jour
    // où une banque d'IA leur sera écrite.
    // ⭐ « prof » ET « parent » AUSSI (16/08, Frédéric : « si un élève, prof ou
    // parent coche IA, tu affiches coach IA et parcours IA dans les encarts »).
    // C'est la même correction que pour le coach de maths le 08/08 puis le
    // 12/08 : sans ces deux mots, un enseignant qui clique « IA » n'obtient
    // rien du tout — la matière existe pour lui dans la rangée, et la réponse
    // en dessous est vide.
    niveaux: [
      "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale",
      "prof", "parent",
    ],
    matiere: "ia",
    notions: ["ia"],
    intentions: ["comprendre", "decouvrir"],
    type: "coach",
    resultat: "progression",
    statut: "validee",
  },
  {
    // ⭐ TROUVÉ PAR L'AUDIT DU 16/08/2026 (Frédéric : « et vérifier le fichier
    // ressources.ts »). La page est en production, elle a son titre, sa
    // description et ses trente jours — et elle n'était dans l'inventaire de
    // personne. Un 3ᵉ qui écrivait « je prépare le brevet » recevait
    // l'évaluation nationale et les cahiers de vacances : ce qu'on avait de
    // mieux, faute d'avoir déclaré ce qu'on avait de juste.
    // 🔑 C'est la cinquième fois : une ressource absente ne casse rien, ne lève
    // aucune erreur, ne fait tomber aucun garde-fou. Elle est simplement
    // invisible, et seule la LECTURE du dossier app/ la retrouve.
    // ⚠️ Pas de `resultat` : ni fetch ni localStorage dans CoachBrevetClient —
    // rien ne remonte, et le dire vaut mieux que de le supposer.
    id: "coach-brevet",
    titre: "Le coach Brevet",
    promesse: "Trente jours pour arriver au brevet de maths sans trou.",
    url: "/coach-brevet",
    niveaux: ["3e"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["preparer", "entrainer"],
    type: "coach",
    statut: "validee",
  },
  {
    // Le jumeau du précédent, en Terminale : même absence, même correction.
    id: "coach-bac-spe",
    titre: "Le coach Bac spé maths",
    promesse: "Vingt et un jours : calcul rapide, pièges classiques, sujets express.",
    url: "/coach-bac-spe",
    niveaux: ["terminale"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["preparer", "entrainer"],
    type: "coach",
    statut: "validee",
  },
  {
    id: "parcours",
    // 14/09/2026 : « Les parcours » devient « L'évaluation annuelle » (Frédéric :
    // « c'est une évaluation »). La promesse suit : « une série guidée qui monte
    // en difficulté » décrivait un entraînement, pas un bilan de l'année.
    titre: "L'évaluation annuelle",
    promesse: "Un bilan clair de ce qui est acquis et de ce qui reste à reprendre.",
    url: "/parcours",
    // « prof » aussi — voir la note sur le coach maths.
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "prof"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["tester", "entrainer", "preparer"],
    type: "parcours",
    resultat: "score",
    statut: "testee_eleves",
    testeeAvec: "Collège du Dimitile",
  },
  // Les parcours des AUTRES matières. Ils existaient tous en route, aucun
  // n'était dans l'inventaire : « Espagnol » n'ouvrait que la dictée du jour,
  // et le parcours restait invisible à qui ne connaissait pas son adresse.
  {
    id: "parcours-francais",
    titre: "L'évaluation annuelle de français",
    promesse: "Un bilan clair de ce qui est acquis et de ce qui reste à reprendre.",
    url: "/parcours-francais",
    // ⭐ « seconde » ajoutée le 18/08/2026, en même temps que le sélecteur de
    // classe de `/parcours-francais`. Les deux doivent bouger ensemble : ici
    // c'est l'AUDIENCE de l'encart, là-bas ce que l'élève peut cliquer.
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde"],
    matiere: "francais",
    notions: ["conjugaison", "grammaire", "orthographe", "lecture", "vocabulaire"],
    intentions: ["tester", "entrainer", "preparer"],
    type: "parcours",
    resultat: "score",
    statut: "validee",
  },
  {
    id: "parcours-anglais",
    titre: "L'évaluation annuelle d'anglais",
    promesse: "L'anglais et les maths dans la même série.",
    url: "/parcours-english-maths",
    niveaux: ["6e", "5e", "4e", "3e", "seconde", "premiere", "terminale"],
    matiere: "anglais",
    notions: ["anglais"],
    intentions: ["tester", "entrainer", "preparer"],
    type: "parcours",
    resultat: "score",
    statut: "validee",
  },
  {
    id: "parcours-espagnol",
    titre: "L'évaluation annuelle d'espagnol",
    promesse: "Un bilan clair de ce qui est acquis et de ce qui reste à reprendre.",
    url: "/parcours-espagnol",
    // 6ᵉ incluse, comme le coach : voir la note sur `coach-espagnol`.
    niveaux: ["6e", "5e", "4e", "3e", "seconde", "premiere", "terminale"],
    matiere: "espagnol",
    notions: ["espagnol"],
    intentions: ["tester", "entrainer", "preparer"],
    type: "parcours",
    resultat: "score",
    statut: "validee",
  },
  {
    id: "parcours-ia",
    titre: "L'évaluation annuelle d'IA",
    promesse: "Comprendre l'intelligence artificielle en la pratiquant.",
    url: "/parcours-ia",
    // Mêmes niveaux que le coach d'IA, et pour la même raison : la banque est
    // en A1 → C1, pas en classes. Les deux se suivent — une matière qui
    // s'ouvre avec un seul de ses deux outils est une matière à moitié
    // ouverte, et c'est l'autre moitié qu'on cherchera.
    niveaux: [
      "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale",
      "prof", "parent",
    ],
    matiere: "ia",
    notions: ["ia"],
    intentions: ["tester", "entrainer", "decouvrir", "comprendre"],
    type: "parcours",
    resultat: "score",
    statut: "validee",
  },
  {
    // ⚠️ `/espace-profs`, ET C'EST LA SEULE (08/08). Trois routes existaient en
    // parallèle — `/enseignants`, `/espace-profs`, `/profs` — sans aucune
    // redirection entre elles, et Google en affichait DEUX comme rubriques du
    // site sous le résultat de marque : deux emplacements sur cinq pour le même
    // public. Frédéric a tranché le nom qui survit ; les deux autres partent
    // en 301 (voir next.config.ts).
    id: "espace-enseignants",
    titre: "L'espace enseignant",
    promesse: "Le suivi élève par élève, et les ressources à donner.",
    url: "/espace-profs",
    niveaux: ["prof"],
    notions: ["*"],
    intentions: ["enseigner", "suivre", "comprendre"],
    type: "page",
    statut: "validee",
  },
  {
    // ⭐ AJOUTÉ LE 08/08 (Frédéric : « il faudra dans la matrice ressources
    // rajouter espace-profs et prompt pédagogique si on clique sur profs en
    // page d'accueil »). L'outil tournait depuis des mois sous le nom
    // `/optimiseur` — un mot que personne ne cherche — et n'était donc proposé
    // à aucun enseignant.
    // ⚠️ RÉSERVÉ AUX CONNECTÉS : la page affiche un mur si `!eleve`. On le
    // propose quand même, parce que la connexion est gratuite et que la
    // ressource est réelle — mais il faut le savoir avant de s'étonner.
    // ⏭️ Il sert AUSSI aux élèves ; l'ouvrir à leurs niveaux est une décision
    // à prendre, pas un oubli.
    id: "prompt-pedagogique",
    titre: "Écrire un prompt pédagogique",
    promesse: "Votre demande est notée sur 20, complétée, puis réécrite.",
    url: "/prompt-pedagogique",
    niveaux: ["prof"],
    notions: ["*"],
    intentions: ["enseigner"],
    type: "page",
    statut: "validee",
  },

  {
    // Manquait à l'inventaire (Frédéric, 06/08 : « si les élèves sont
    // connectés ils voient leurs notes »). Un élève qui demandait « où j'en
    // suis » ne trouvait rien, alors que la page existe et l'attend.
    // ⏳ À terme, l'enseignant y suivra les notes de coach et de parcours de
    // ses élèves, matière par matière — c'est le chantier du dashboard prof.
    id: "dashboard-eleve",
    titre: "Mes résultats",
    promesse: "Tes notes de coach et de parcours, matière par matière.",
    url: "/dashboard-eleve",
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale"],
    notions: ["*"],
    intentions: ["suivre"],
    type: "suivi",
    resultat: "progression",
    statut: "testee_eleves",
    testeeAvec: "Collège du Dimitile",
  },

  // ── Les rituels ────────────────────────────────────────────────────────
  {
    id: "calcul-rapide",
    titre: "Le calcul rapide",
    promesse: "Cinq minutes, chrono, et on recommence demain.",
    url: "/calcul-rapide",
    // ⭐ TOUTE LA SCOLARITÉ, du CP à la Terminale (chantier du 07/08).
    // Cette ligne doit correspondre EXACTEMENT aux niveaux servis par
    // `app/calcul-rapide/CalculRapideClient.tsx` — un niveau annoncé ici sans
    // banque derrière, c'est une impasse servie à un élève ; un niveau servi
    // par la page mais absent d'ici n'est jamais recommandé à personne (c'est
    // ce qui est arrivé à « Terminale spé », en ligne depuis toujours).
    //   ⭐ CP, CE1, CE2 ENTRENT — chacun a désormais ses deux semaines. Les
    //      énoncés y sont des signes plutôt que des phrases : au CP, on ne
    //      lit pas encore.
    //   ⭐ SECONDE et PREMIÈRE ENTRENT — c'était le trou le plus visible : la
    //      page sautait de la 3e à la Terminale alors que le coach couvre tout.
    //   ⭐ « parent » = le mode « Calculs du quotidien », écrit pour des
    //      adultes — souvent celui qui est assis à côté de l'enfant.
    //   ⭐ « adulte » ENTRE LE 21/08/2026, et c'est la même banque que
    //      « parent » — le mode « Calculs du quotidien » de
    //      CalculRapideClient.tsx. La ligne du dessus disait déjà « écrit pour
    //      des adultes » : il manquait simplement le profil pour le dire en
    //      face. On garde « parent » : le parent assis à côté de l'enfant y a
    //      toujours droit, et il n'arrive pas par la même porte.
    niveaux: [
      "cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e",
      "seconde", "premiere", "terminale", "adulte", "parent",
    ],
    matiere: "maths",
    notions: ["calcul"],
    motsCles: ["calcul rapide", "calcul mental", "chrono"],
    intentions: ["rituel", "entrainer"],
    type: "rituel",
    resultat: "score",
    statut: "testee_eleves",
    testeeAvec: "Collège du Dimitile",
  },
  {
    id: "dictee-du-jour",
    titre: "La dictée du jour",
    promesse: "Cinq mots dictés, chaque jour, avec la série qui monte.",
    url: "/dictee-du-jour",
    // ⭐ LE LYCÉE ENTRE (07/08, Frédéric : « tu as oublié français dans
    // matières ! »). Ce n'était pas un trou de contenu mais un OUBLI DE
    // DÉCLARATION — exactement le même que « Terminale spé » pour le calcul
    // rapide, et il coûtait beaucoup plus cher : le français DISPARAISSAIT
    // entièrement de la rangée des matières en Première et en Terminale.
    // (En Seconde il tenait encore, par le repli sur les ressources de 3ᵉ.)
    //
    // Vérifié avant d'ouvrir, pas supposé : `lib/dictee-du-jour/parNiveau.ts`
    // dérive ses niveaux du Dico et dit « CP → Terminale, SANS TROU » ;
    // `motsDeLaClasse` rend 30 mots en 2ⁿᵈᵉ, 30 en 1ʳᵉ, 60 en Terminale, et
    // `classeVersNiveau` traduit déjà seconde / premiere-spe / terminale-spe.
    //
    // ⭐ LES ADULTES ENTRENT (16/08, Frédéric : « ça peut être utile à la
    // maison et en classe »). Un parent qui cherche un rituel du soir et un
    // enseignant qui cherche cinq minutes de rentrée demandent la même chose
    // que l'élève — la dictée ne leur était simplement pas DÉCLARÉE, comme le
    // lycée avant le 07/08. Rien à coder derrière : la page ne demande aucun
    // compte, et le sélecteur « 🎓 Ta classe » couvre déjà CP → Terminale,
    // donc un adulte tombe sur le bon niveau quel que soit l'enfant ou la
    // classe dont il parle.
    // ⭐ « adulte » AJOUTÉ LE 21/08/2026, et pour une raison différente des
    // autres : la dictée n'a PAS de niveau adulte, elle n'en a pas besoin. Sa
    // source par défaut est le « mélange », qui ne demande aucune classe — un
    // adulte s'en sert tel quel, et c'est le rituel d'orthographe que
    // cherchent les candidats aux concours.
    niveaux: ["cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "adulte", "prof", "parent"],
    // ⭐ ELLE RESTE « FRANÇAIS », ET C'EST MESURÉ (16/08). Passée en
    // `transversal` pour être trouvable au-delà du français, elle a coûté plus
    // qu'elle ne rapportait : `transversal` est un JOKER, pas une compétence,
    // donc elle perdait le bonus du spécialiste sur son propre terrain et
    // sortait du top 3 sur « dictée » et « orthographe » (25/40 au lieu de
    // 40/40). En prime elle arrivait 1ʳᵉ sur les chips Anglais, Espagnol et IA,
    // devant les coachs de ces matières — et elle n'a pas un mot d'informatique.
    // La dictée n'est pas transversale : c'est une ressource DE FRANÇAIS qui
    // pioche son vocabulaire dans les autres matières. La déclaration doit dire
    // ça. L'élargissement passe par `notions` (ci-dessous), pas par la matière.
    matiere: "francais",
    // ⭐ TOUTES NOTIONS (16/08). C'était ICI le vrai verrou, pas la matière :
    // `moteur.ts:299` écarte toute ressource qui ne déclare pas la notion lue,
    // et la dictée n'en déclarait qu'une. « les fractions », « vocabulaire de
    // maths », « la Révolution » ne la trouvaient donc jamais — alors qu'elle
    // dicte précisément ces mots-là, via le Dico de la classe.
    // ⛔ NE PAS remplacer par une liste de notions : elle piocherait dans tout
    // le Dico (CP → Terminale, 9 matières), la liste serait fausse le jour où
    // le Dico s'enrichit. `"*"` dit la vérité — et le moteur la range comme il
    // faut : générique vaut +1, une notion nommée +5, donc la dictée reste
    // DERRIÈRE le coach sur « les fractions ». Elle devient trouvable, pas
    // envahissante.
    // ⛔ GARDER `orthographe` À CÔTÉ DU JOKER, et ce n'est pas une redondance.
    // Avec `["*"]` seul, mesuré : taper « dictée » ne la trouvait PLUS — elle
    // perdait le +5 de la notion nommée pour le +1 du générique et sortait du
    // top 3, cassant le cas principal pour élargir les cas rares. Les deux
    // ensemble donnent +5 quand on demande l'orthographe, +1 partout ailleurs.
    notions: ["orthographe", "*"],
    intentions: ["rituel", "entrainer"],
    type: "rituel",
    resultat: "score",
    statut: "testee_eleves",
    testeeAvec: "Collège du Dimitile",
  },
  {
    // ⭐ LE RITUEL LE PLUS PRÊT POUR UN ADULTE DU SITE (constaté le 21/08/2026).
    // Il ne se range pas par classe scolaire mais par CADRE EUROPÉEN — « du
    // niveau A1 au B2, choisis ton niveau ». Un adulte y entre donc sans avoir
    // à se déclarer en 4ᵉ : la page ne lui demande rien qu'il ne sache dire.
    id: "anglais-du-jour",
    titre: "L'anglais du jour",
    promesse: "Cinq mots par jour, entendus et écrits.",
    url: "/anglais-du-jour",
    // ⭐ IL DESCEND JUSQU'AU CP (07/08). Frédéric : « à chaque fois tu
    // m'enlèves les matières anglais et espagnol » — au CE2, la rangée ne
    // montrait que français et maths, et ce n'était pas un masquage mais un
    // trou d'inventaire. Deux raisons de le combler :
    //   — l'anglais est LV1 dès le CP au programme, ce n'est pas une avance ;
    //   — le répertoire commence au A1 (lib/repertoire/anglais.ts, banque
    //     englishA1QuestionBank), donc il y a vraiment du contenu derrière.
    //     Cinq mots par jour avec le son ne demandent aucun prérequis.
    // ⛔ L'ESPAGNOL NE DESCEND PAS, et ce n'est pas un oubli : Frédéric a
    // tranché le 06/08 qu'au primaire la LV1 est l'anglais et rien d'autre.
    // Une ligne suffira le jour où il en décidera autrement.
    niveaux: ["cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "adulte"],
    matiere: "anglais",
    notions: ["anglais"],
    intentions: ["rituel"],
    type: "rituel",
    resultat: "score",
    statut: "validee",
  },
  {
    id: "espagnol-du-jour",
    titre: "L'espagnol du jour",
    promesse: "Cinq mots par jour, entendus et écrits.",
    url: "/espagnol-du-jour",
    // 6ᵉ incluse, comme le coach : voir la note sur `coach-espagnol`.
    // Cinq mots par jour ne demandent aucun prérequis de programme.
    // ⭐ « adulte » AJOUTÉ LE 21/08/2026, même raison que l'anglais du jour :
    // le rituel se range par cadre européen, pas par classe. Et cette
    // phrase-là — « aucun prérequis de programme » — était déjà l'argument.
    niveaux: ["6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "adulte"],
    matiere: "espagnol",
    notions: ["espagnol"],
    intentions: ["rituel"],
    type: "rituel",
    resultat: "score",
    statut: "validee",
  },
  {
    id: "defis-du-jour",
    titre: "Les défis du jour",
    promesse: "Un défi, des points, et on voit qui suit.",
    url: "/defis-du-jour",
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e"],
    notions: ["*"],
    intentions: ["decouvrir", "rituel"],
    type: "defi",
    resultat: "score",
    statut: "validee",
  },

  // ── Préparer une échéance ──────────────────────────────────────────────
  {
    id: "eval-nat-6e-maths",
    titre: "Évaluation nationale 6e — maths",
    promesse: "Au rythme réel de l'épreuve : une minute par question.",
    url: "/evaluation-nationale-college/6e-maths",
    // ⛔ « cm2 » RETIRÉ le 19/08/2026 (Frédéric : « pour cm2 il n'y a pas
    // d'évaluations nationales »). L'épreuve se passe EN 6ᵉ ; la déclarer au CM2
    // la faisait entrer dans son inventaire, et le rendez-vous d'août la posait
    // alors en tête de son écran. Même retrait dans lib/matrice/saison.ts —
    // les deux allaient ensemble.
    niveaux: ["6e"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["preparer"],
    type: "evaluation",
    resultat: "score",
    statut: "validee",
  },
  {
    id: "eval-nat-6e-francais",
    titre: "Évaluation nationale 6e — français",
    promesse: "Au rythme réel de l'épreuve : une minute par question.",
    url: "/evaluation-nationale-college/6e-francais",
    // ⛔ « cm2 » retiré le 19/08/2026 — voir la note sur `eval-nat-6e-maths`.
    niveaux: ["6e"],
    matiere: "francais",
    notions: ["*"],
    intentions: ["preparer"],
    type: "evaluation",
    resultat: "score",
    statut: "validee",
  },
  {
    id: "eval-nat-4e-maths",
    titre: "Évaluation nationale 4e — maths",
    promesse: "Au rythme réel de l'épreuve : une minute par question.",
    url: "/evaluation-nationale-college/4e-maths",
    niveaux: ["4e"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["preparer"],
    type: "evaluation",
    resultat: "score",
    statut: "validee",
  },
  {
    id: "eval-nat-4e-francais",
    titre: "Évaluation nationale 4e — français",
    promesse: "Au rythme réel de l'épreuve : une minute par question.",
    url: "/evaluation-nationale-college/4e-francais",
    niveaux: ["4e"],
    matiere: "francais",
    notions: ["*"],
    intentions: ["preparer"],
    type: "evaluation",
    resultat: "score",
    statut: "validee",
  },

  {
    // ⭐ L'ÉVALUATION DE LA MATIÈRE IA (ajoutée le 16/08/2026 par l'audit).
    // La page tourne, le chef d'établissement l'avait déjà en action écrite
    // (actions.ts) — mais elle n'était dans l'inventaire de personne, donc
    // invisible à l'élève qui la passe et au professeur qui la donne.
    //
    // Frédéric, 16/08 : « tu peux aussi parcours qui est une évaluation ».
    // C'est exactement la troisième porte de l'IA : le coach explique, le
    // parcours entraîne et note, celle-ci rend un PROFIL DE COMPÉTENCES sur les
    // trois domaines du référentiel Pix (fondements, usages, enjeux).
    //
    // ⚠️ 4ᵉ ET AU-DESSUS, alors que le coach d'IA descend au CM1 : ici le
    // découpage EST scolaire — `EvalPixIaClient` ne connaît que deux modes,
    // « collège » et « lycée », et le référentiel Pix vise le cycle 4 puis le
    // lycée. Le niveau se choisit sur la page ; on ne le devine pas.
    id: "eval-pix-ia",
    titre: "Éval blanche Pix IA",
    promesse: "Les trois domaines du référentiel, et le profil de compétences à la fin.",
    url: "/eval-pix-ia",
    niveaux: ["4e", "3e", "seconde", "premiere", "terminale", "prof", "direction"],
    matiere: "ia",
    notions: ["ia"],
    motsCles: ["pix", "pix ia", "certification", "intelligence artificielle", "évaluation"],
    intentions: ["preparer", "tester"],
    type: "evaluation",
    resultat: "score",
    statut: "validee",
  },

  // ── Les guides de survie ───────────────────────────────────────────────
  // ⭐ LA LISTE N'EST PLUS ICI (07/08) : elle vit dans lib/matrice/guides.ts,
  // parce que le menu de l'élève connecté en a besoin lui aussi et qu'un même
  // catalogue écrit à deux endroits finit toujours par diverger. Ici on ne fait
  // que les habiller en ressources.
  ...GUIDES.map((g): RessourceEleveAI => ({
    id: `guide-${g.slug}`,
    titre: `Guide de survie — ${g.libelle}`,
    promesse: "Ce qu'il faut avoir en tête, ramassé sur une page à imprimer.",
    url: `/guide-de-survie/${g.slug}`,
    niveaux: [...g.niveaux],
    matiere: g.matiere,
    // ⭐ « guides » EN TÊTE (07/08). Taper « guide de survie » dans la barre
    // renvoyait l'évaluation nationale : aucun mot de la phrase n'était
    // reconnu, le moteur repliait sur le niveau, et le coup de pouce de saison
    // faisait le reste. On demandait un guide, on recevait une épreuve.
    notions:
      g.matiere === "francais"
        ? ["guides", "conjugaison", "grammaire", "orthographe", "*"]
        : g.matiere === "anglais"
          ? ["guides", "anglais"]
          : ["guides", "*"],
    intentions: ["preparer", "comprendre"],
    type: "guide",
    // Une page à imprimer ne remonte rien, et c'est très bien : elle sert au
    // moment où l'on n'a pas d'écran. Le champ le dit plutôt que de le taire.
    statut: "validee",
  })),

  // Les cahiers de vacances — le dossier app/cahier-vacances/ fait foi.
  //
  // ⭐ LE PRIMAIRE ENTRE (07/08, Frédéric : « on n'a pas branché le cahier de
  // vacances dans la matrice pour tous les niveaux »). Cinq cahiers existaient
  // en ligne — vers le CP, le CE1, le CE2, le CM1, le CM2 — et AUCUN n'était
  // dans l'inventaire. Un CP, un CE1, un CE2 n'avaient donc pas un seul cahier
  // à se voir proposer, alors que les cahiers font l'essentiel du trafic du
  // site. C'est le genre de trou qu'on ne voit pas : rien ne casse, la page
  // répond, elle n'est simplement jamais recommandée.
  //
  // ⚠️ Le titre dit d'où l'on vient, les niveaux disent à qui on parle :
  // « vers le CE1 » s'adresse à un enfant qui sort du CP, donc `["cp","ce1"]`.
  // Même convention que les cahiers du collège, déjà en place.
  // ⚠️ LA LISTE VIT DANS guides.ts, comme celle des guides de survie. Elle
  // sert à deux endroits — l'inventaire ci-dessous et la pastille « Cahiers »
  // de l'entrée — et deux copies d'un même catalogue finissent toujours par
  // diverger d'une ligne, celle qu'on vient d'ajouter d'un seul côté.
  ...CAHIERS.map((c): RessourceEleveAI => ({
    id: `cahier-${c.slug}`,
    titre: `Cahier de vacances — ${c.libelle}`,
    promesse: "À imprimer, avec les corrigés.",
    url: `/cahier-vacances/${c.slug}`,
    niveaux: [...c.niveaux],
    // Même correction que les guides : « cahier de vacances » tapé dans la
    // barre ne trouvait rien et repartait sur l'évaluation nationale.
    notions: ["cahiers", "*"],
    intentions: ["preparer", "entrainer"],
    type: "cahier",
    resultat: "corrige",
    statut: "validee",
  })),
  {
    // Le cahier de MATHS seul (app/cahier-vacances/maths), qui rejoue les
    // défis de Picto Maths sur le collège. ⚠️ Il ne couvre PAS les mêmes
    // niveaux que /picto-maths (CP→CM2) : sa page annonce CM2→3e.
    // `famille` les rend exclusifs : ce sont les mêmes vingt-cinq défis, et
    // les proposer tous les deux dans la même réponse serait proposer deux
    // fois la même chose sous deux noms.
    id: "cahier-maths",
    titre: "Cahier de vacances de maths",
    promesse: "Vingt-cinq défis « un dessin, une question », corrigés, à imprimer.",
    url: "/cahier-vacances/maths",
    // ⭐ « prof » AUSSI (Frédéric, 08/08) — même correction que pour
    // « Les maths en vrai ». C'est la version COLLÈGE des défis Picto, et
    // l'enseignant est son premier public : un dessin projeté, une question,
    // pas une ligne à lire. Il était le seul à ne pas la voir.
    niveaux: ["cm2", "6e", "5e", "4e", "3e", "prof"],
    matiere: "maths",
    // « picto » nommé ici aussi : un prof qui a vu les défis au primaire les
    // cherche sous ce nom-là, et tombait alors sur la version CP→CM2.
    notions: ["cahiers", "picto", "calcul", "geometrie", "grandeurs", "*"],
    intentions: ["preparer", "entrainer", "decouvrir", "enseigner"],
    type: "cahier",
    resultat: "corrige",
    famille: "picto",
    statut: "validee",
  },
  {
    id: "concours-avenir",
    titre: "Concours Avenir",
    promesse: "Dix épreuves blanches, sans jamais deux fois la même question.",
    url: "/concours-avenir",
    niveaux: ["terminale"],
    matiere: "maths",
    // ⭐ « concours » EXPLICITEMENT (07/08). Avec `["*"]` seul, elle sortait
    // comme n'importe quelle ressource générique de Terminale ; taper
    // « concours avenir » ne la faisait pas remonter d'un rang. Nommer la
    // notion lui donne les 5 points du moteur — elle passe alors devant le
    // coach, ce qui est exactement ce qu'on veut quand on l'a appelée par son
    // nom.
    notions: ["concours", "*"],
    intentions: ["preparer"],
    type: "evaluation",
    resultat: "score",
    statut: "validee",
  },
  {
    // ⭐ MANQUAIT À L'INVENTAIRE (ajoutée le 07/08). La page existe en
    // production depuis des mois — Frédéric : « tu as même concours général ! »
    // — et aucun élève ne pouvait la trouver depuis l'entrée.
    // ⚠️ C'est une préparation COLLÈGE, pas le concours général du lycée :
    // `app/concours-general/ConcoursGeneralClient.tsx` déclare
    // `niveaux = ["6e","5e","4e","3e"]`. Le nom prête à confusion, le dossier
    // fait foi.
    id: "concours-general",
    titre: "Concours général — collège",
    promesse: "Vingt défis pour chercher, visualiser et expliquer, comme aux olympiades.",
    url: "/concours-general",
    niveaux: ["6e", "5e", "4e", "3e"],
    matiere: "maths",
    notions: ["concours", "*"],
    // « decouvrir » aussi : on n'y va pas seulement pour préparer une échéance,
    // on y va parce que ce sont des maths qui ne ressemblent pas au cours.
    intentions: ["preparer", "decouvrir", "entrainer"],
    type: "defi",
    resultat: "score",
    statut: "validee",
  },

  // ── Comprendre une notion ──────────────────────────────────────────────
  //
  // ⏳ L'AUDIT DU 16/08/2026 A TROUVÉ TROIS NIVEAUX DE FICHES EN LIGNE ET NON
  // DÉCLARÉS — CM2, 5ᵉ, 4ᵉ — plus les fiches d'IA (`app/fiches-cours/ia`). Je
  // les avais ajoutées ; Frédéric les a retirées le jour même : « fiches de
  // cours pas complète, c'est un autre chantier auquel je réfléchis ».
  //
  // 🔑 Et c'est la bonne décision, pour la raison qui gouverne tout ce fichier :
  // une ressource déclarée est une ressource PROMISE. Une collection à moitié
  // écrite tient la promesse au hasard des notions — l'élève qui tombe sur le
  // trou n'en conclut pas que la fiche manque, il en conclut que le site ment.
  // ⛔ NE PAS LES REMETTRE avant que le chantier des fiches soit tranché.
  //
  // ── ⚠️ 24/08/2026 — LEUR PLACE SUR UN CLIC DE MATIÈRE NE SE JOUE PAS ICI ────
  // Ces entrées vivent tout en bas du fichier, dans la dernière section — et
  // l'ordre du fichier est ce qui départage deux ressources à score égal
  // (moteur.ts, le tri de `candidates`). Sur « 6ᵉ » + « Mathématiques », six
  // ressources étaient à 8 points pour trois places : la fiche sortait de
  // l'écran, non pas jugée moins utile, mais écrite plus tard que les autres.
  // ⛔ NE PAS « CORRIGER » EN LES REMONTANT AU-DESSUS DES GUIDES. Les sections
  // de ce fichier rangent les ressources par INTENTION (les échéances, les
  // guides, les rituels, comprendre une notion) — ce n'est pas un classement,
  // et le devenir ferait mentir les six titres de section. Le point qui les
  // fait passer devant le guide et le cahier est posé dans moteur.ts, § 3 bis,
  // avec sa mesure et sa raison.
  //
  // ── ⭐ 23/08/2026 — LA 6ᵉ EST TRANCHÉE, ET IL Y AVAIT UN 404 DESSOUS ────────
  // Frédéric : « dans ressources.ts il faut rajouter pour 6e fiche de cours
  // maths et français, elles sont produites ce matin, pour les élèves, profs et
  // parents et adulte ». Le chantier annoncé le 16/08 a abouti pour cette
  // classe : 17 fiches de maths et 9 de français, écrites sur le programme du
  // BO. Ce n'est plus « une collection à moitié écrite », c'est le niveau le
  // mieux couvert du site.
  //
  // ⚠️ ET EN LES DÉCLARANT, J'AI TROUVÉ PIRE QUE L'ABSENCE : LES TROIS ENTRÉES
  // QUI EXISTAIENT POINTAIENT TOUTES SUR UN 404. Il n'y a pas de page de
  // classe — `app/fiches-cours/maths/` ne contient que des dossiers de NOTION,
  // pas de segment dynamique. Vérifié une par une sur le serveur :
  //     /fiches-cours/maths/6e            → 404
  //     /fiches-cours/maths/3e            → 404
  //     /fiches-cours/maths/premiere-spe  → 404
  //     /fiches-cours/maths               → 200   ← le seul sommaire qui existe
  //     /fiches-cours/maths/6e/fractions… → 200   ← les fiches, elles, sont là
  // Le sommaire par matière liste TOUTES les classes et TOUTES les notions :
  // c'est lui, la porte. Une carte « Fiches de cours » menait donc à une page
  // d'erreur depuis le jour où elle a été écrite, pour la 6ᵉ, la 3ᵉ et la 1re.
  //
  // ── ⭐ 26/08/2026 — LA CONSIGNE DU 23/08 EST RENVERSÉE, PAR FRÉDÉRIC ────────
  // Elle disait : « ⛔ NE PAS CORRIGER EN RECRÉANT /fiches-cours/maths/6e — ce
  // serait une page de plus à tenir pour chaque classe et chaque matière ; le
  // sommaire fait déjà le travail. » Elle avait raison sur le coût et tort sur
  // le trajet. Frédéric, le 26/08 : « si l'élève clique 4e Maths il se retrouve
  // sur un hub qui propose maths français IA et doit aller chercher la fiche ».
  //
  // Ce que l'argument de 23/08 n'avait pas pesé : le sommaire de matière tient
  // maintenant 82 fiches de maths, du CM2 à la 1re. Envoyer un élève de 4ᵉ
  // dessus, ce n'est plus lui offrir une porte, c'est lui demander de trier
  // 82 cartes pour trouver ses 15. La carte promet « Maths 4e » et livre tout
  // le site : l'écart entre la promesse et la page EST le défaut.
  //
  // ✅ ET LE COÛT REDOUTÉ N'EXISTE PAS. Les 9 pages de classe ne tiennent
  // aucune liste : `components/fiches/SommaireClasse.tsx` relit
  // `FICHES_REGISTRE` et filtre sur la classe, exactement comme les deux
  // sommaires de matière. Une page de classe = 14 lignes de métadonnées SEO.
  // Le registre reste la source de vérité unique — une fiche ajoutée apparaît
  // dans les trois endroits toute seule.
  //
  // ⛔ CE QUI RESTE VRAI DE LA CONSIGNE DE 23/08 : pas de page pour une classe
  // sans fiche. `SommaireClasse` appelle `notFound()` si le registre est vide
  // pour ce niveau — le 404 dit « pas encore », une page vide dirait « on t'a
  // menti ». C'est pour ça que `/fiches-cours/maths/3e` reste un 404 : la 3ᵉ
  // est éteinte depuis le 21/08, et le rester est la bonne réponse.
  {
    // ⭐ 24/08/2026 — LE CM2 ET LA 5ᵉ ENTRENT À LEUR TOUR.
    // La règle du 16/08 n'a pas bougé — « une ressource déclarée est une
    // ressource promise », on n'annonce pas une collection à moitié écrite. Ce
    // qui a changé, c'est le stock : 28 fiches de maths et 8 de français au
    // CM2, 20 de maths en 5ᵉ, toutes avec leur PDF depuis le 23/08.
    // ⛔ PAS DE FRANÇAIS EN 5ᵉ : le dossier est vide, zéro fiche. La 5ᵉ n'a donc
    // qu'une carte, et c'est exactement ce que la règle demande.
    // ✅ CETTE DERNIÈRE LIGNE N'EST PLUS VRAIE (26/08/2026) : le français de 5ᵉ
    //    compte 14 fiches, celui de 4ᵉ en compte 16, et les deux sont déclarés
    //    depuis ce jour-là — voir `fiches-francais-4e` et sa note.
    // ⚠️ `niveaux` NE PORTE QUE LA CLASSE — jamais « prof » ni « parent ». Le
    // moteur essaie deux portes (le rôle, la classe dite) : « cm2 » suffit à
    // servir le parent et l'enseignant qui ont cliqué CM2, et à n'écarter
    // qu'eux quand ils ont cliqué autre chose. Voir la note de fiches-maths-6e.
    id: "fiches-maths-cm2",
    titre: "Maths CM2 — cours et exercices corrigés",
    promesse: "La notion en une page, un dessin par idée, un exemple par règle.",
    url: "/fiches-cours/maths/cm2",
    niveaux: ["cm2"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    id: "fiches-francais-cm2",
    titre: "Français CM2 — cours et exercices corrigés",
    promesse: "La règle en une page, avec la phrase dessinée.",
    url: "/fiches-cours/francais/cm2",
    niveaux: ["cm2"],
    matiere: "francais",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    // ⚠️ SEULE DE SON NIVEAU : la 5ᵉ n'a pas une fiche de français. Ne pas
    // ajouter `fiches-francais-5e` « pour la symétrie » — il n'y a rien
    // derrière, et une carte qui ouvre un sommaire sans sa classe est pire
    // qu'une carte absente.
    // ⛔ CETTE CONSIGNE EST CADUQUE (26/08/2026) — ses deux moitiés sont
    //    tombées. « Il n'y a rien derrière » : 14 fiches de français en 5ᵉ.
    //    « Un sommaire sans sa classe » : /fiches-cours/francais/5e existe.
    //    `fiches-francais-5e` est déclarée juste plus bas, et elle n'a rien
    //    d'une symétrie — elle remplaçait la fiche de 6ᵉ, que le moteur servait
    //    en repli à un élève de 5ᵉ. Voir sa note.
    id: "fiches-maths-5e",
    titre: "Maths 5e — cours et exercices corrigés",
    promesse: "La notion en une page, un dessin par idée, un exemple par règle.",
    url: "/fiches-cours/maths/5e",
    niveaux: ["5e"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    // ─── ⭐ 26/08/2026 — LA 4ᵉ REVIENT, TROIS SEMAINES APRÈS AVOIR ÉTÉ ÉTEINTE ─
    // Le 21/08, Frédéric : « on éteint toute la 4e et la 3e, on repart au
    // propre ». Cinq fiches de juin sont parties, leurs alias aussi, et
    // next.config.ts a redirigé leurs adresses. La 4ᵉ a été réécrite depuis, au
    // standard du 19/08 — une propriété illustrée par bloc, un dessin par idée.
    //
    // ✅ MESURÉ AVANT DE L'ÉCRIRE, parce que c'est ce que la règle du 16/08
    // exige (« une ressource déclarée est une ressource promise ») :
    //     15 notions au registre  ·  15 pages servies  ·  15 PDF dans public/
    // Aucun trou. Et les quatre dernières redirections d'extinction sont
    // tombées le 26/08 (pythagore, cosinus, statistiques, probabilités) : plus
    // une seule adresse de 4ᵉ ne renvoie ailleurs. Seule la 3ᵉ reste éteinte.
    //
    // ⚠️ ELLE N'AVAIT JAMAIS ÉTÉ REDÉCLARÉE. Les fiches sont revenues une par
    // une dans le dépôt, mais rien ne les annonçait dans la matrice : un élève
    // de 4ᵉ qui cliquait « Comprendre une notion » ne voyait aucune fiche, alors
    // que les quinze siennes existaient et avaient leur PDF. C'est ce silence-là
    // qu'on lève, et il ne demande aucune vérification de plus.
    id: "fiches-maths-4e",
    titre: "Maths 4e — cours et exercices corrigés",
    promesse: "La notion en une page, un dessin par idée, un exemple par règle.",
    url: "/fiches-cours/maths/4e",
    niveaux: ["4e"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    /* ─── ⭐ 26/08/2026 — LE FRANÇAIS DE 4ᵉ ET DE 5ᵉ ENTRE, ET C'EST FRÉDÉRIC ──
       Sa demande, le 26/08 : « quand je tape élève 4e français les fiches de
       cours et exercices corrigés n'apparaissent pas dans les cards, mets-la
       après coach et parcours ».

       La question laissée ouverte quelques heures plus tôt — déclarer une
       collection dont les PDF manquent — est donc tranchée dans le sens du
       COURS : ce qu'on promet, c'est la leçon, pas le fichier.
           français 4ᵉ  ·  16 fiches  ·   0 PDF
           français 5ᵉ  ·  14 fiches  ·   8 PDF sur 14
       ✅ ET LA PROMESSE TIENT QUAND MÊME, parce que le bouton de
       téléchargement ne s'affiche que pour les fiches présentes dans
       PDF_DISPONIBLES : une fiche sans PDF n'en promet pas un, elle n'en
       propose simplement pas. Les pages, elles, sont complètes — définition,
       propriétés dessinées, exemples corrigés, exercices.

       ⚠️ LA 5ᵉ N'EST PAS UN AJOUT « PAR SYMÉTRIE », ELLE RÉPARE PIRE QUE LE
       SILENCE DE LA 4ᵉ. Frédéric : « par contre si je mets 5e ça fonctionne ».
       Mesuré : ce qui sortait en 5ᵉ était `fiches-francais-6e`, la fiche de
       l'ANNÉE D'EN DESSOUS — le repli du moteur quand la classe n'a rien de
       déclaré. Un élève de 5ᵉ cliquait « Français », recevait une carte, et
       ouvrait le programme de 6ᵉ pendant que ses 14 fiches de 5ᵉ existaient.
       La 4ᵉ ne montrait rien ; la 5ᵉ montrait le mauvais niveau. Le second
       défaut est le plus coûteux : il ne se voit pas. */
    id: "fiches-francais-4e",
    titre: "Français 4e — cours et exercices corrigés",
    promesse: "La règle en une page, avec la phrase dessinée.",
    url: "/fiches-cours/francais/4e",
    niveaux: ["4e"],
    matiere: "francais",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    id: "fiches-francais-5e",
    titre: "Français 5e — cours et exercices corrigés",
    promesse: "La règle en une page, avec la phrase dessinée.",
    url: "/fiches-cours/francais/5e",
    niveaux: ["5e"],
    matiere: "francais",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    id: "fiches-maths-6e",
    // ⭐ « COURS ET EXERCICES CORRIGÉS », ET PAS « FICHE DE COURS » (23/08/2026).
    //
    // « Fiche de cours » est du vocabulaire de VENDEUR : c'est le nom qu'on
    // donne à la collection quand on la range dans son site. « Cours et
    // exercices corrigés » est le vocabulaire de l'ACHETEUR — c'est la requête
    // historique du soutien scolaire en français, et c'est ce qu'un parent tape.
    // Les deux ne se concurrencent pas : le surtitre de la carte affiche déjà
    // « FICHE » (le type, donc la collection), le titre porte la promesse.
    //
    // ✅ VÉRIFIÉ AVANT DE L'ÉCRIRE, parce qu'un titre qui promet des exercices
    // sans en avoir est exactement ce que ce fichier interdit : la page d'une
    // fiche de 6ᵉ contient bien un bloc « À toi de jouer / Exercice flash » et
    // une section « Exemples corrigés », en plus de la définition, des
    // propriétés et de la méthode. La promesse est tenue.
    //
    // ⚠️ ET CE N'EST PAS UN GESTE DE RÉFÉRENCEMENT — ce fichier n'est lu par
    // aucun robot. La matrice est rendue côté client sur /accueil : Google n'en
    // voit pas un mot. Le vrai levier SEO est dans les `<title>`, les H1 et les
    // noms de PDF de app/fiches-cours/**, qui disent encore « fiche de cours 6e ».
    // Ici on gagne seulement — et c'est déjà beaucoup — d'être compris par la
    // personne qui lit la carte.
    titre: "Maths 6e — cours et exercices corrigés",
    // ⭐ LA PROMESSE DIT LE DESSIN (23/08). « Expliquée court, avec un
    // exemple » décrivait les fiches d'avant. Celles-ci suivent le standard du
    // 19/08 — un visuel par bloc, et un exemple pris dans le monde de l'élève —
    // et c'est précisément ce qui les distingue d'un cours recopié.
    promesse: "La notion en une page, un dessin par idée, un exemple par règle.",
    url: "/fiches-cours/maths/6e",
    // ⭐ QUATRE PUBLICS, MAIS DEUX ENTRÉES SEULEMENT (Frédéric, 23/08 : « pour
    // les élèves, profs et parents et adulte », puis « ainsi que pour parents
    // et profs EN 6ᵉ »). Une fiche de cours n'est pas un exercice : elle se
    // lit, elle s'imprime, elle se donne. Le prof la projette, le parent la
    // relit avant d'aider, l'adulte y retrouve ce qu'il a oublié.
    //
    // ⛔ ET POURTANT NI « prof » NI « parent » N'EST ÉCRIT ICI — c'était le cas
    // pendant une heure, et c'était faux. Ces deux étiquettes-là désignent un
    // RÔLE, pas un niveau : elles font passer la ressource pour TOUS les
    // parents et TOUS les enseignants. Mesuré : un parent qui avait dit « CP »
    // et un professeur qui avait dit « Terminale » recevaient tous les deux
    // « Fiches de cours — maths 6e ». C'est exactement la faute que le reste du
    // fichier passe son temps à éviter — montrer le monde d'un sixième à
    // quelqu'un qui a dit autre chose.
    // ✅ Le mécanisme du 16/08 fait le travail tout seul : le moteur essaie
    // DEUX portes, le rôle et la CLASSE DITE (`rangClasse` dans moteur.ts).
    // « 6e » suffit donc à servir le parent et l'enseignant qui ont cliqué
    // « 6e », et à n'écarter qu'eux quand ils ont cliqué autre chose.
    // ⚠️ `adulte` reste, et ce n'est pas une exception : c'est une CLASSE
    // (voir types.ts), pas un rôle. La 6ᵉ est justement le niveau où un adulte
    // reprend pied, et c'est bien cette fiche-là qu'on lui propose.
    niveaux: ["6e", "adulte"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    // ⭐ LE FRANÇAIS DE LA 6ᵉ ENTRE (23/08/2026) — neuf fiches, écrites ce
    // matin sur le programme : les quatre de conjugaison, les quatre de
    // grammaire, la phrase complexe.
    // ⚠️ Le sommaire du français ne connaît que DEUX classes, le CM2 et la 6ᵉ.
    // C'est peu, et c'est honnête : on ne déclare que ce qui existe.
    id: "fiches-francais-6e",
    // Même arbitrage qu'en maths, juste au-dessus : le surtitre porte la
    // collection (« FICHE »), le titre porte ce que les gens cherchent.
    titre: "Français 6e — cours et exercices corrigés",
    // La grammaire se dessine — c'est le canvas de la phrase, celui qui met la
    // fonction en couleur et l'accord en arc. Le dire ici, c'est la seule
    // manière de ne pas passer pour un cours recopié de plus.
    promesse: "La règle en une page, avec la phrase dessinée.",
    url: "/fiches-cours/francais/6e",
    // ⚠️ Deux entrées, pas quatre — voir la note de `fiches-maths-6e` juste
    // au-dessus : « prof » et « parent » sont des rôles, et les écrire ici
    // servait la fiche de 6ᵉ au parent d'un CP.
    niveaux: ["6e", "adulte"],
    matiere: "francais",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    // ⭐ 24/08/2026 — LES SEIZE FICHES D'IA ENTRENT ENFIN.
    //
    // Elles avaient été retirées le 16/08 avec les collections incomplètes du
    // CM2, de la 5ᵉ et de la 4ᵉ (« fiches de cours pas complète, c'est un autre
    // chantier »). Elles n'avaient rien à y faire : ce sont les SEULES du site à
    // être complètes depuis le début — seize fiches sur les seize compétences du
    // référentiel Pix, en trois parties, et elles ont même leur livre en PDF et
    // en EPUB (/fiches-cours/ia/livre). Elles ont payé pour les autres.
    //
    // ✅ VÉRIFIÉ AVANT D'ÉCRIRE « EXERCICES CORRIGÉS » : lib/fiches-ia.ts porte
    // 49 champs `correction` dans ses blocs d'entraînement. La promesse tient,
    // comme pour les fiches de maths et de français.
    //
    // ⚠️ ET ICI « prof » ET « parent » SONT LÉGITIMES DANS `niveaux` — ce qui
    // contredit en apparence la règle posée ce matin. La distinction est nette,
    // et c'est elle qu'il faut retenir : une étiquette de RÔLE est fausse sur
    // une ressource attachée à UNE CLASSE (la fiche de 6ᵉ servie au parent d'un
    // CP), elle est juste sur une ressource qui n'en a pas. L'IA n'est pas
    // rangée par classe — sa banque est en A1→C1, comme l'anglais et l'espagnol
    // — donc un enseignant ou un parent y a droit quelle que soit l'année dont
    // il parle. C'est exactement la liste de `coach-ia`, recopiée sciemment.
    //
    // ⏳ PAS ENCORE DE PDF : le bouton de ces fiches-là appelle toujours
    // `window.print()` (FicheCoursIa.tsx, un autre composant). La carte ne
    // promet donc pas de fichier — elle promet un cours et des exercices
    // corrigés, ce qui est vrai à l'écran. À rebrancher quand le second
    // composant recevra le même traitement que le premier.
    id: "fiches-ia",
    titre: "L'IA — cours et exercices corrigés",
    promesse: "Seize fiches pour comprendre l'IA, de son fonctionnement à ses enjeux.",
    url: "/fiches-cours/ia",
    niveaux: [
      "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale",
      "prof", "parent",
    ],
    matiere: "ia",
    notions: ["ia"],
    motsCles: ["pix", "pix ia", "intelligence artificielle", "cours"],
    // ⚠️ « comprendre » SEUL, comme les autres fiches — et non « decouvrir » que
    // porte le coach d'IA. Une fiche se lit pour comprendre ; découvrir, c'est
    // le geste de la machine et de la chaîne, pas celui d'une feuille A4.
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    // ⛔ ÉTEINTE LE 23/08/2026 — ELLE PROMETTAIT UNE CLASSE QUI N'EXISTE PLUS.
    // Les cinq fiches de 3ᵉ ont été retirées le 21/08 (« on éteint toute la 4e
    // et la 3e, on repart au propre ») et next.config.js redirige leurs cinq
    // adresses vers le sommaire. Cette entrée-là, elle, est restée : un élève
    // de 3ᵉ qui cliquait « Comprendre une notion » recevait une carte
    // « Fiches de cours — maths 3e » qui ouvrait un 404. Ce n'est pas une
    // décision nouvelle, c'est celle du 21/08 qu'on finit d'appliquer.
    // ✅ À rallumer le jour où la 3ᵉ est réécrite — et depuis le 26/08/2026 en
    //    pointant sur /fiches-cours/maths/3e, PAS sur /fiches-cours/maths.
    //    (La consigne inverse écrite ici le 23/08 valait tant qu'aucune page de
    //    classe n'existait ; elles existent toutes maintenant. Celle de la 3ᵉ
    //    apparaîtra d'elle-même dès que le registre aura une fiche de 3ᵉ —
    //    `SommaireClasse` rend un 404 tant qu'il n'y en a aucune, ce qui est
    //    précisément ce qu'on veut lire aujourd'hui.)
    // {
    //   id: "fiches-maths-3e",
    //   titre: "Fiches de cours — maths 3e",
    //   promesse: "La notion expliquée court, avec un exemple.",
    //   url: "/fiches-cours/maths/3e",
    //   niveaux: ["3e"],
    //   matiere: "maths",
    //   notions: ["*"],
    //   intentions: ["comprendre"],
    //   type: "fiche",
    //   statut: "validee",
    // },
    //
    // ⏳ LA PREMIÈRE RESTE, MAIS SON URL EST RÉPARÉE — ET IL FAUT LA REGARDER.
    // Elle pointait elle aussi sur un 404. Le sommaire, lui, ne contient QU'UNE
    // fiche de Première spé (`derivation`) contre 84 de CM2 et 54 de 6ᵉ : un
    // lycéen y arrive et cherche la sienne au milieu de deux cents autres.
    // C'est exactement le cas que la note du 16/08 en tête de section décrit —
    // une collection à moitié écrite qui tient sa promesse au hasard. Je ne la
    // retire pas de moi-même, parce qu'une fiche existe vraiment et que c'est à
    // Frédéric de dire si elle suffit ; mais tant qu'il n'y en a qu'une, cette
    // carte est la plus fragile du fichier.
    //
    // ✅ 26/08/2026 — LA MOITIÉ « CHERCHER AU MILIEU DE DEUX CENTS » EST RÉGLÉE.
    // L'url pointe maintenant sur /fiches-cours/maths/premiere-spe, qui n'ouvre
    // que la Première. Le lycéen ne trie plus rien : il voit sa seule fiche, et
    // il la voit tout de suite. ⚠️ CE QUI RESTE ENTIER, C'EST L'AUTRE MOITIÉ —
    // une carte au pluriel (« Fiches de cours ») pour une collection de UNE. La
    // page le dit désormais au singulier et sans arrondir (« Une fiche pour
    // l'instant en 1re spé »), ce qui rend l'écart visible au lieu de le
    // masquer ; mais c'est toujours à Frédéric de trancher si une fiche suffit
    // à mériter une carte. Cette entrée reste la plus fragile du fichier.
    id: "fiches-maths-premiere",
    titre: "Fiches de cours — maths Première spé",
    promesse: "La notion expliquée court, avec un exemple.",
    url: "/fiches-cours/maths/premiere-spe",
    niveaux: ["premiere"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },
  {
    /**
     * ⭐ LA SECONDE COLLECTION (15/09/2026, Frédéric : « rajoute dans
     * ressources.ts »). Une feuille de VINGT exercices corrigés par notion, à
     * part du cours — née du test de sa fille sur la fiche de l'exponentielle :
     * « bien pour un prof, trop compliquée pour élèves moyens, ils préfèrent
     * vidéo et exercices corrigés ». Deux feuilles ce jour (exponentielle,
     * second degré), toutes deux en 1re spé — d'où le seul niveau « premiere ».
     *
     * ⚠️ `type: "entrainement"` et non `"fiche"` : ce n'est pas un cours à lire,
     * c'est une feuille à FAIRE, au brouillon, correction repliée. C'est aussi
     * ce qui la distingue de la carte du dessus quand un professeur filtre par
     * type. Et `resultat: "corrige"` — un corrigé étape par étape, mais rien ne
     * remonte : pas de compte, pas de score.
     *
     * ⚠️ L'URL EST LE HUB, pas une page de classe : /fiches-exercices ne liste
     * aujourd'hui que la 1re spé. Le jour où une deuxième classe aura ses
     * feuilles, il faudra une page /fiches-exercices/maths/<classe>, comme les
     * sommaires de classe des fiches de cours le 26/08 — et cette entrée devra
     * pointer dessus, sinon on referait le trajet « la carte promet la 1re et
     * livre tout le site ».
     * « prof » et « parent », comme partout : un enseignant qui cherche une
     * feuille d'exercices à donner doit la voir.
     */
    id: "fiches-exercices-maths-premiere",
    titre: "Maths Première spé — 20 exercices corrigés par notion",
    promesse:
      "Un rappel de cours, puis vingt exercices du geste seul au problème, corrigés étape par étape.",
    url: "/fiches-exercices",
    niveaux: ["premiere", "prof", "parent"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["entrainer", "corriger", "preparer"],
    type: "entrainement",
    resultat: "corrige",
    statut: "validee",
  },
  {
    /**
     * ⭐ LES TABLES DE MULTIPLICATION À IMPRIMER (07/10/2026). Une page SANS
     * classe — ses 6e révisent les tables sur les coachs CE1 à CM2 selon leur
     * niveau. Six feuilles, un seul PDF, en couleur ou en noir et blanc, et la
     * division par la table (« 12 = 3 × 4 donc 12 : 4 = 3 et 12 : 3 = 4 »).
     */
    id: "tables-de-multiplication",
    titre: "Les tables de multiplication de 1 à 10 à imprimer",
    promesse:
      "Les tables, le grand tableau, des tables à compléter et la division par les tables, avec le corrigé. Un seul PDF, couleur ou noir et blanc.",
    url: "/tables-de-multiplication",
    // ⭐ 07/10 — Frédéric : « quand je tape table de multiplication… pas la page
    // spéciale ». La recherche d'en-tête ne lit que les ressources à mots-clés.
    motsCles: ["table de multiplication", "tables de multiplication", "table", "multiplication", "imprimer", "pdf", "division", "diviser"],
    niveaux: ["ce1", "ce2", "cm1", "cm2", "6e", "5e", "prof", "parent"],
    matiere: "maths",
    notions: ["calcul"],
    intentions: ["comprendre", "entrainer", "preparer"],
    type: "fiche",
    resultat: "corrige",
    statut: "validee",
  },
  {
    /**
     * ⭐ TOUTES LES VIDÉOS (19/10/2026). Frédéric : « dans la barre de
     * recherche si je tape vidéo rien ne s'affiche, il doit aller sur le
     * répertoire vidéo ». La galerie /video (R2, façon Netflix) n'avait pas de
     * mots-clés, donc pas de place dans la recherche d'en-tête.
     * « vidéo pythagore » est traité à part dans suggestions.ts (→ /video?q=).
     * 24/12 (push n° 1 et n° 2) : les 20 premiers dessins animés Ti Margo de 6e
     * (« 16 micros », épisodes 01-11 : longueurs, entiers, périmètre, aire en carreaux),
     * paysage + short, remplacent au coach 6e les vidéos de CE2-CM2 sur ces micros.
     * 25/12 : épisodes 12-16 (aires : convertir, carré, décomposer ; volume ; cubes),
     * 10 dessins animés de plus au coach 6e ; CE1 masses : 5 paysages refaits en dessin animé.
     */
    id: "videos",
    titre: "Toutes les vidéos EleveAI",
    promesse: "Les leçons en vidéo et les shorts, rangés par classe, avec une recherche.",
    url: "/video",
    motsCles: ["video", "videos", "youtube", "regarder", "short", "shorts", "film", "lecon en video", "dessin anime", "dessins animes", "ti margo"],
    niveaux: ["cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "prof", "parent"],
    matiere: "transversal",
    notions: ["*"],
    intentions: ["comprendre"],
    type: "video",
    statut: "validee",
  },
  {
    /**
     * ⭐ LA MATERNELLE (19/12/2026). Frédéric : « mets en ligne le lot 1 PS »,
     * puis « mettre à jour ressources.ts avec les nouvelles vidéos ». Les dessins
     * animés Ti Margo de petite section (29 vidéos, épisodes 01-15) sont sur le
     * coach PS, que la page /maternelle ouvre ; la recherche ne connaissait pas
     * la maternelle. Pas de profil PS/MS/GS dans la matrice : ce sont les
     * parents et les profs qui cherchent.
     * 20/12 (mise en ligne n° 4) : + 6 vidéos PS (motifs, parcours, jour/nuit,
     * avant/après) et les 10 premières de MOYENNE section (chiffres, même
     * nombre, comptine, longueurs, retrait, formes, motif caché) au coach MS.
     * 21/12 (mise en ligne n° 6) : + 6 vidéos PS et 36 de moyenne section (compter,
     * composer, ranger, balance, petits problèmes, formes) aux coachs PS et MS.
     * 21/12 (mise en ligne n° 7) : + 10 vidéos MS (jours, premier et dernier, comparer,
     * décomposer, formes, motif) et 2 de grande section (réunion, groupement).
     * 21/12 (mise en ligne n° 9) : + 22 vidéos MS (donner, associer, partager, intrus,
     * moments, saisons), 14 de grande section (petits problèmes) et 1 PS (assembler).
     * 21/12 (GS lot 6, 32-41) : + 20 vidéos de grande section (les formes, les solides, la règle,
     * la position, gauche et droite, les flèches).
     * 22/12 : + 4 paysages pilotes de moyenne section (compter, autant, continuer
     * un motif, la position), gardés par Frédéric.
     * 22/12 (GS lots 7-8) : + 2 vidéos de grande section (comparer des longueurs).
     * 22/12 soir (GS lot 7, 48) : + 2 vidéos de grande section (d'abord, ensuite, enfin).
     * 23/12 (GS lots 7-8, 43, 44, 45, 53) : + 8 vidéos de grande section (ranger en escalier,
     * la bande témoin, la balance, continuer un collier).
     * 23/12 (push n° 2 : GS 46, 47, 49, 50 ; MS 42) : + 8 vidéos de grande section (du léger
     * au lourd, même masse, hier aujourd'hui demain, la date du jour) et 2 de moyenne section
     * (les couleurs).
     * 23/12 (push n° 3 : GS 51, 52, 54-58 ; MS 43-45 ; PS 28, 30) : + 14 vidéos de grande
     * section (les mois, la durée, le motif caché, l'intrus, le motif qui grandit, le motif
     * sonore, la même règle), 6 de moyenne section (trier par couleur, le même solide, ce qui
     * roule) et 4 de petite section (reconnaître une couleur, plein et vide).
     * 24/12 (push n° 1 : GS 59-65 ; MS 46 ; PS 29 ; short GS 58 refait) : + 14 vidéos de
     * grande section (inventer un motif, classer par couleur, nommer un solide, l'empreinte
     * d'un solide, ranger des contenances, jusqu'à 20, la bande de 20), 2 de moyenne section
     * (le plus rempli) et 2 de petite section (les mêmes couleurs ensemble).
     */
    id: "maternelle",
    titre: "La maternelle avec Ti Margo",
    promesse: "Petite, moyenne et grande section : des dessins animés et un coach qui parle, rien à lire.",
    url: "/maternelle",
    motsCles: ["maternelle", "petite section", "moyenne section", "grande section", "ps", "ms", "gs", "3 ans", "4 ans", "5 ans", "dessin anime", "ti margo"],
    niveaux: ["parent", "prof"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["comprendre", "entrainer"],
    type: "video",
    statut: "validee",
  },
  {
    id: "dico",
    titre: "Le dico des mots et des gestes",
    promesse: "Le mot de la consigne qu'on n'a pas compris.",
    url: "/dico",
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e"],
    notions: ["vocabulaire"],
    intentions: ["comprendre"],
    type: "fiche",
    statut: "validee",
  },

  // ── Découvrir ──────────────────────────────────────────────────────────
  {
    id: "picto-maths",
    titre: "Picto maths — 974",
    promesse: "Vingt-cinq défis en images, sans une ligne à lire.",
    url: "/picto-maths",
    niveaux: ["cp", "ce1", "ce2", "cm1", "cm2"],
    matiere: "maths",
    notions: ["picto", "calcul", "geometrie", "grandeurs"],
    intentions: ["decouvrir", "entrainer"],
    type: "defi",
    resultat: "corrige",
    // Les mêmes vingt-cinq défis que « Cahier de vacances de maths ».
    famille: "picto",
    statut: "testee_eleves",
    testeeAvec: "Collège du Dimitile",
  },
  {
    id: "maths-974",
    titre: "Les maths en vrai — 974",
    promesse: "Là où les maths sortent dehors, sur l'île.",
    url: "/maths-974",
    // ⭐ « prof » AUSSI (Frédéric, 06/08) : c'est la ressource qu'un enseignant
    // cherche pour accrocher une séance au réel. Elle n'était proposée qu'aux
    // élèves — le premier public à qui elle sert était le seul à ne pas la voir.
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "prof"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["decouvrir", "enseigner"],
    type: "video",
    statut: "validee",
  },
  {
    // Les vidéos par notion sont encore peu nombreuses : plutôt que d'en
    // inventorier trois et de faire croire à une bibliothèque, on renvoie à la
    // chaîne. Le jour où il y en aura assez, elles entreront une par une.
    id: "chaine-youtube",
    titre: "Les vidéos d'EleveAI",
    promesse: "Les maths de l'île en images, sur la chaîne.",
    url: "https://www.youtube.com/@eleveai974",
    externe: true,
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "prof", "parent"],
    matiere: "maths",
    notions: ["videos", "*"],
    intentions: ["decouvrir", "comprendre"],
    type: "video",
    statut: "validee",
  },
  {
    // ⭐⭐ LES FICHES D'ÉCRITURE (03/09/2026). Frédéric, après avoir vu les
    // vidéos de lettres : « il faut des fiches d'écriture ». Une vidéo montre
    // le geste, elle ne le fait pas faire — l'enfant apprend à écrire avec un
    // crayon dans la main.
    // ⚠️ CE N'EST PAS UNE « FICHE D'ACTIVITÉS » : celles-là sont un cours plus
    // des exercices (`/fiches-cours/...`). Ici c'est une feuille de réglure où
    // l'on repasse une lettre. Deux objets, deux entrées.
    // ⭐ NIVEAUX cp/ce1 ET PARENT : c'est le parent qui imprime, pas l'enfant.
    // Et « prof » parce qu'une classe entière se sert de la même feuille.
    id: "fiches-ecriture",
    titre: "Les fiches d'écriture",
    promesse: "La lettre à repasser, et la vidéo qui montre le geste.",
    url: "/fiches-ecriture",
    niveaux: ["cp", "ce1", "parent", "prof"],
    matiere: "francais",
    // ⛔ PAS DE JOKER « * » ICI, ET C'EST MESURÉ. Avec lui, taper « écriture »
    // en CP sortait la fiche en TROISIÈME position, derrière le coach de
    // français et la dictée : une ressource qui répond à tout répond moins fort
    // à la question précise. Sans lui, elle passe première — et c'est sa place
    // le jour où quelqu'un tape exactement son nom.
    // ⚠️ Elle reste proposée quand rien n'est tapé : c'est `PORTES_CP` qui l'y
    // met, pas le joker.
    notions: ["ecriture", "grapheme_phoneme", "copie"],
    // ⚠️ « entrainer », PAS « sentrainer » : le premier jet écrivait le second,
    // et l'accueil entier plantait — `LIBELLES[intention]` rendait `undefined`
    // dans `chips.ts`. ⛔ Et je ne l'ai pas vu parce que j'avais FILTRÉ la
    // sortie de `tsc` sur « fiches-ecriture » : le fichier fautif ne portait pas
    // ce nom. Un typecheck qu'on filtre ne vérifie plus rien.
    intentions: ["entrainer", "enseigner", "decouvrir"],
    type: "fiche",
    statut: "validee",
  },
  {
    id: "carte-974",
    titre: "La carte des maths de l'île",
    promesse: "Chaque endroit de l'île a son calcul.",
    url: "/carte",
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "prof"],
    matiere: "maths",
    notions: ["*"],
    intentions: ["decouvrir", "enseigner"],
    type: "defi",
    statut: "validee",
  },

  // ── Les machines ───────────────────────────────────────────────────────
  // Elles ne sortent QUE si on demande à découvrir, expérimenter ou
  // comprendre en profondeur. Depuis l'accueil-catalogue, elles ne servaient
  // presque jamais : ce n'était pas leur qualité qui manquait, c'était le
  // moment. Un prof qui prépare une séance en est le meilleur client.
  ...([
    ["lagon", "Le lagon de l'Ermitage", "Le lagon en chiffres, entre tes mains.", ["proportionnalite", "statistiques", "grandeurs"]],
    ["cyclone", "Le simulateur de cyclone", "Un cyclone, et ce qu'il faut savoir compter avant.", ["proportionnalite", "statistiques", "grandeurs"]],
    ["volcan", "La machine de la Fournaise", "Le volcan en chiffres, à faire varier soi-même.", ["proportionnalite", "grandeurs", "statistiques"]],
    ["barrage", "Le barrage", "L'eau qu'on retient, et ce qu'elle produit.", ["proportionnalite", "grandeurs", "fonctions"]],
    ["energie", "L'énergie de l'effort", "Ce que ton corps dépense, en vrai.", ["proportionnalite", "grandeurs", "fonctions"]],
    ["sucre", "Le sucre de la canne", "De la canne au sucre, en proportions.", ["proportionnalite", "grandeurs"]],
    ["fromage", "La fromagerie", "Du lait au fromage, tout est affaire de rapport.", ["proportionnalite", "grandeurs"]],
    // ⭐ L'HÔTEL MANQUAIT (15/08/2026). Né le 05/08 d'une rencontre à
    // Terre-Sainte, il avait sa page, son adresse courte /hotel et sa carte
    // dans /simulateurs — mais aucune entrée ici. « Dis-nous ce que tu
    // cherches » ne pouvait donc PAS le proposer, à personne, jamais.
    ["hotel", "L'hôtel Le Terre Sainte", "La vraie grille d'un hôtel de Saint-Pierre, saison par saison.", ["proportionnalite", "statistiques", "grandeurs"]],
    ["epsilon", "La machine des epsilons", "Des epsilons qui finissent par engendrer des infinis.", ["suites", "fonctions"]],
  ] as const).map(([slug, titre, promesse, notions]): RessourceEleveAI => ({
    id: `simulateur-${slug}`,
    titre,
    promesse,
    url: `/simulateur-${slug}`,
    niveaux: ["cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "prof"],
    matiere: "maths",
    notions: [...notions, "machines"],
    intentions: ["decouvrir", "comprendre", "enseigner"],
    type: "machine",
    // Elles ne s'invitent pas : il faut avoir demandé à découvrir, à
    // manipuler, ou nommé une machine. Sinon un lycéen qui vient de dire son
    // niveau ouvrait sur « la machine des epsilons ».
    surDemande: true,
    // Une seule machine par réponse : les huit sont interchangeables du point
    // de vue de qui cherche, et trois simulateurs d'affilée valent moins
    // qu'une machine + le réel + la chaîne.
    famille: "machines",
    statut: "validee",
  })),

  // ── Les machines DU CÔTÉ MATHS ─────────────────────────────────────────
  // Même famille que les précédentes — ce sont des machines à régler — mais
  // le sujet n'est plus l'île, c'est la notion elle-même. Elles vivaient au
  // catalogue /simulateurs sans exister ici : six machines écrites, en ligne,
  // indexées, et introuvables par la seule porte qui sait à qui les proposer.
  //
  // ⚠️ LES NIVEAUX SONT DANS LE TUPLE, contrairement aux machines du réel qui
  // les partagent. Une équation différentielle ne se propose pas à un CM2 ;
  // le lagon, si. C'est toute la différence entre les deux familles.
  ...([
    ["loi-normale", "La courbe en cloche", "La planche de Galton, et la cloche qui apparaît toute seule.", ["statistiques", "probabilites"], ["premiere", "terminale", "prof"]],
    ["exponentielle", "L'exponentielle en miroir", "Celle qui monte, et la courbe de l'oubli qui descend.", ["exponentielle", "fonctions", "suites"], ["premiere", "terminale", "prof"]],
    ["loi-pareto", "Le but qui sort de la moyenne", "Là où naissent les records, loin de la moyenne.", ["statistiques", "probabilites"], ["premiere", "terminale", "prof"]],
    ["diagonale-des-fous", "La Diagonale des Fous", "La réserve du coureur qui se vide, au carré de l'effort.", ["fonctions", "derivees"], ["terminale", "prof"]],
    ["aiguille-de-kakeya", "L'aiguille de Kakeya", "Le demi-tour le plus économe — médaille Fields 2026.", ["geometrie"], ["seconde", "premiere", "terminale", "prof"]],
    ["dimension-du-volcan", "La dimension du volcan", "La rugosité du rempart de la Fournaise, mesurée par un nombre.", ["geometrie", "grandeurs"], ["seconde", "premiere", "terminale", "prof"]],
  ] as const).map(([slug, titre, promesse, notions, niveaux]): RessourceEleveAI => ({
    id: slug,
    titre,
    promesse,
    url: `/${slug}`,
    niveaux: [...niveaux],
    matiere: "maths",
    notions: [...notions, "machines"],
    intentions: ["decouvrir", "comprendre", "enseigner"],
    type: "machine",
    surDemande: true,
    famille: "machines",
    statut: "validee",
  })),
  {
    id: "loi-performance",
    titre: "La loi de la performance",
    promesse: "Un neurone qui décide, expliqué du CP à la Terminale.",
    url: "/loi-performance",
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale"],
    matiere: "maths",
    notions: ["fonctions", "statistiques", "ia"],
    intentions: ["decouvrir", "comprendre"],
    type: "machine",
    statut: "validee",
  },
  {
    id: "bulles",
    titre: "Pourquoi les bulles sont rondes",
    promesse: "Une question d'enfant, une réponse de mathématicienne.",
    url: "/pourquoi-les-bulles-sont-rondes",
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale"],
    matiere: "maths",
    notions: ["geometrie", "grandeurs"],
    intentions: ["decouvrir"],
    type: "machine",
    statut: "validee",
  },
  {
    // La porte vers TOUTES les machines. Elle n'a pas de famille : elle sort
    // donc À CÔTÉ d'une machine, pas à sa place — on montre une machine, et
    // on dit où sont les autres.
    id: "toutes-les-machines",
    titre: "Toutes les machines",
    promesse: "Le lagon, le volcan, la canne, le barrage : à régler soi-même.",
    url: "/simulateurs",
    niveaux: ["cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "prof"],
    matiere: "maths",
    notions: ["machines", "*"],
    intentions: ["decouvrir", "comprendre", "enseigner"],
    type: "machine",
    surDemande: true,
    statut: "validee",
  },
  {
    id: "explorer",
    titre: "Explorer",
    promesse: "Tout ce qu'il y a à voir, quand on ne sait pas quoi chercher.",
    url: "/explorer",
    niveaux: ["cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "terminale"],
    notions: ["*"],
    intentions: ["decouvrir"],
    type: "page",
    statut: "validee",
  },

  // ── Les adultes ────────────────────────────────────────────────────────
  // ⛔ 16/12/2026, Frédéric : « on oublie CRPE ». La fiche « formation-crpe » est
  // retirée du moteur ; son texte est dans l'historique git (avant ce commit).
  {
    id: "espace-parents",
    titre: "L'espace parents",
    promesse: "Ce que fait votre enfant, et comment l'accompagner.",
    url: "/espace-parents",
    niveaux: ["parent"],
    notions: ["*"],
    intentions: ["suivre", "comprendre"],
    type: "page",
    statut: "validee",
  },
  {
    // ⭐ POUR LE PARENT (Frédéric, 12/08 : « essentielle pour aider son
    // enfant », puis « lorsque son fils prend mal son cours, ça peut vraiment
    // l'aider »). Il a le cahier sous les yeux le soir, il ne comprend pas
    // toujours la leçon, et il ne peut pas inventer des exercices dessus.
    //
    // ⚠️ LA PROMESSE NE DIT PAS QU'ON RÉPARE UN COURS MAL PRIS, et c'est
    // volontaire. Jeanne (SVT) et les élèves de Frédéric disent la même chose
    // le même jour : ils prennent mal le cours. Mais la machine lit ce qui est
    // écrit — elle ne devine pas la moitié qui manque. Tant qu'elle ne sait
    // pas SIGNALER les trous (chantier du 13/08), la carte promet ce qu'elle
    // tient : des exercices sur la page telle qu'elle est.
    //
    // ⚠️ `validee` et pas `testee_eleves` : le bandeau de la carte se décide
    // là-dessus et dirait « testée en classe » pour une fonction née ce
    // matin. Elle porte « vérifiée » — c'est vrai, et c'est tout ce qu'on peut
    // en dire. On changera le jour où une classe s'en sera servie.
    //
    // ⚠️ Sa place en TROISIÈME ne vient pas du score : elle est écrite dans
    // PORTES_PARENT plus bas. Sans ça, le calcul rapide la doublait (+1 pour
    // `testee_eleves`).
    //
    // ⭐ ET L'ÉLÈVE, DÈS LA 6ᵉ (Frédéric, 12/08, après Jeanne — prof de SVT —
    // et ses propres élèves : « ils prennent mal le cours et veulent réviser
    // avec une photo de leur page »). Pas avant : au primaire le cours tient
    // en quatre lignes au tableau, et ce qui sort d'ici est écrit pour un
    // adulte.
    //
    // ⛔ PAS pour le prof : chez lui la chip de la matrice suffit, et Frédéric
    // a explicitement écarté la carte le 12/08 (« on touche à rien, c'est dans
    // les chips »).
    id: "photo-cours",
    titre: "Photographier un cours",
    // ⛔ ELLE VOUVOYAIT, SEULE DE TOUTES LES PROMESSES (corrigé le 20/08/2026).
    // « Photographiez la page du cahier » sortait tel quel sur la carte d'un
    // élève de 3ᵉ, au milieu d'un écran qui le tutoie de bout en bout — la
    // seule phrase vouvoyée de la page. C'est exactement ce que la note de
    // `promesse` (types.ts) interdit : ce texte est lu par l'élève ET par le
    // parent, donc il ne choisit aucun camp. L'impersonnel les prend tous les
    // deux, et « ensemble » disparaît avec le vous : un élève de Terminale ne
    // photographie pas son cahier « ensemble ».
    promesse: "Une photo de la page du cahier, et elle devient des exercices à faire.",
    url: "/photo-cours",
    niveaux: ["6e", "5e", "4e", "3e", "seconde", "premiere", "terminale", "parent"],
    matiere: "transversal",
    notions: ["*"],
    intentions: ["comprendre", "entrainer", "preparer"],
    type: "machine",
    statut: "validee",
    icone: "camera",
  },
  {
    id: "cahier-aider",
    titre: "Aider mon enfant",
    promesse: "Des activités à faire ensemble, sans être prof.",
    url: "/cahier-vacances/aider-mon-enfant",
    niveaux: ["parent"],
    notions: ["*"],
    intentions: ["comprendre", "entrainer"],
    type: "cahier",
    resultat: "corrige",
    statut: "validee",
  },
  {
    id: "dashboard-prof",
    titre: "Le tableau de bord de la classe",
    promesse: "Qui a travaillé, sur quoi, et où ça coince.",
    url: "/dashboard-prof",
    niveaux: ["prof"],
    notions: ["*"],
    // « suivre » SEULEMENT (06/08). Avec « enseigner », il sortait en tête sur
    // « une activité pour ma classe » — un prof qui prépare sa séance ne
    // demande pas son tableau de bord. Il le demandera en disant « où en sont
    // mes élèves », et là il sera premier.
    // ⏳ Le chantier du dashboard prof est en cours ; il y suivra les notes de
    // coach et de parcours, matière par matière.
    intentions: ["suivre"],
    type: "suivi",
    resultat: "progression",
    statut: "testee_eleves",
    testeeAvec: "Collège du Dimitile",
  },
  {
    id: "programme-seo",
    titre: "Les programmes, classe par classe",
    promesse: "Ce qui est au programme, et ce qu'on a pour l'entraîner.",
    url: "/programme/6e",
    niveaux: ["prof", "parent"],
    notions: ["*"],
    intentions: ["enseigner", "comprendre"],
    type: "page",
    statut: "validee",
  },
  // ⛔⛔ RETIRÉS LE 29/08/2026 — « L'espace établissement » et « Le tableau de
  // bord de l'établissement » (Frédéric : « j'ai décidé de ne plus vendre aux
  // établissements, c'est du pénal »). Ce ne sont pas des pages cassées : elles
  // répondent toujours à `/espace-ecoles` et `/dashboard-principal`, et le
  // dashboard reste l'outil des établissements déjà là. Elles ne sont plus
  // PROPOSÉES par le moteur de l'accueil, c'est tout — on ne met pas en vitrine
  // une offre qu'on ne veut plus vendre.
  // ⚠️ Il reste donc DEUX ressources au profil `direction` : l'éval blanche Pix
  // IA et le hub des évaluations nationales. Aucune des deux n'est une vente, et
  // ce sont celles sur lesquelles un chef d'établissement est attendu — l'écran
  // n'est pas vide, il ne propose simplement plus de contrat.
  // ⚠️ L'ancienne note sur l'ORDRE (05/08 : l'espace devant le tableau de bord,
  // « savoir ce que c'est avant de suivre ») tombe avec ses deux entrées.
  {
    // Ce qui l'intéresse vraiment (Frédéric, 03/08) : il est jugé là-dessus.
    id: "eval-nationales-hub",
    titre: "Les évaluations nationales",
    promesse: "Ce sur quoi l'établissement est attendu, et de quoi s'y préparer.",
    url: "/evaluation-nationale-college",
    niveaux: ["direction", "prof", "parent"],
    notions: ["*"],
    intentions: ["preparer", "suivre", "enseigner", "comprendre"],
    type: "evaluation",
    resultat: "score",
    statut: "validee",
  },
];

/**
 * ⭐ LES PAGES DE FICHES, POUR LA BARRE DE RECHERCHE SEULE (30/09/2026).
 *
 * Frédéric : « fiches exercices / fiche exercice / exercice et fiches cours
 * maths / fiche cours maths » — la barre de l'en-tête ne les trouvait pas.
 *
 * ⛔ PAS DANS `RESSOURCES`, EXPRÈS. `RESSOURCES` nourrit les cartes de
 * l'accueil (moteur.ts) : y verser une ligne par classe changerait ce que
 * l'accueil propose, et c'est une autre décision. Cette liste-ci n'est lue
 * que par lib/matrice/suggestions.ts.
 *
 * ⚠️ Pas de chiffres dans les titres : ils bougent à chaque lot de feuilles.
 * ⚠️ `?classe=` ouvre le hub sur la bonne classe (FichesParClasse). Le
 * français n'a pas ce mécanisme : il pointe sur ses pages de classe.
 * La casse et les accents ne comptent pas : tout est normalisé à la recherche.
 */
export type PageRecherche = {
  id: string;
  titre: string;
  url: string;
  matiere: "maths" | "francais";
  /** Ce qui s'écrit à droite de la ligne : la classe, ou « Tous niveaux ». */
  niveau: string;
  motsCles: string[];
};

const MOTS_EXERCICES = ["fiches", "feuilles", "exercices", "corrigés", "maths", "mathématiques"];
const MOTS_COURS_MATHS = ["fiches", "cours", "leçons", "maths", "mathématiques"];
const MOTS_COURS_FRANCAIS = ["fiches", "cours", "leçons", "français"];

// La clé de classe (celle de l'URL), le libellé, et les mots de la classe.
const CLASSES_EXERCICES: [string, string, string[]][] = [
  ["6e", "6e", ["6e", "sixième"]],
  ["5e", "5e", ["5e", "cinquième"]],
  ["4e", "4e", ["4e", "quatrième"]],
  ["3e", "3e", ["3e", "troisième"]],
  ["seconde", "Seconde", ["seconde", "2de"]],
  ["premiere", "1re", ["première", "1re"]],
  ["premiere-spe", "1re spé", ["première", "1re", "spé", "spécialité"]],
  ["terminale-spe", "Tle spé", ["terminale", "spé", "spécialité"]],
];

// Les classes qui ont une page à elles gardent son URL ; les autres passent
// par `?classe=` sur le hub des maths.
const CLASSES_COURS_MATHS: [string, string, string[]][] = [
  ["/fiches-cours/maths/cm2", "CM2", ["cm2"]],
  ["/fiches-cours/maths/6e", "6e", ["6e", "sixième"]],
  ["/fiches-cours/maths/5e", "5e", ["5e", "cinquième"]],
  ["/fiches-cours/maths/4e", "4e", ["4e", "quatrième"]],
  ["/fiches-cours/maths?classe=3e", "3e", ["3e", "troisième"]],
  ["/fiches-cours/maths?classe=seconde", "Seconde", ["seconde", "2de"]],
  ["/fiches-cours/maths/premiere-spe", "1re spé", ["première", "1re", "spé", "spécialité"]],
];

const CLASSES_COURS_FRANCAIS: [string, string, string[]][] = [
  ["cp", "CP", ["cp"]],
  ["cm1", "CM1", ["cm1"]],
  ["cm2", "CM2", ["cm2"]],
  ["6e", "6e", ["6e", "sixième"]],
  ["5e", "5e", ["5e", "cinquième"]],
  ["4e", "4e", ["4e", "quatrième"]],
];

export const PAGES_RECHERCHE: PageRecherche[] = [
  {
    // ⚠️ À part du coach, et hors de RESSOURCES : la recherche seule y mène.
    // Le mot-clé est au PLURIEL : la comparaison se fait sur le début du mot,
    // donc « automatisme » le trouve aussi — l'inverse ne marcherait pas.
    id: "recherche-automatismes",
    titre: "Automatismes de maths corrigés",
    url: "/automatismes-maths",
    matiere: "maths",
    niveau: "CM1 → Tle",
    motsCles: ["automatismes", "maths", "mathématiques", "corrigés"],
  },
  {
    id: "recherche-fiches-exercices",
    titre: "Fiches d'exercices corrigés — maths",
    url: "/fiches-exercices",
    matiere: "maths",
    niveau: "Tous niveaux",
    motsCles: MOTS_EXERCICES,
  },
  ...CLASSES_EXERCICES.map(([cle, libelle, mots]): PageRecherche => ({
    id: `recherche-fiches-exercices-${cle}`,
    titre: `Fiches d'exercices corrigés — maths ${libelle}`,
    url: `/fiches-exercices?classe=${cle}`,
    matiere: "maths",
    niveau: libelle,
    motsCles: [...MOTS_EXERCICES, ...mots],
  })),
  {
    id: "recherche-fiches-cours-maths",
    titre: "Fiches de cours — maths",
    url: "/fiches-cours/maths",
    matiere: "maths",
    niveau: "Tous niveaux",
    motsCles: MOTS_COURS_MATHS,
  },
  ...CLASSES_COURS_MATHS.map(([url, libelle, mots]): PageRecherche => ({
    id: `recherche-fiches-cours-maths-${libelle}`,
    titre: `Fiches de cours — maths ${libelle}`,
    url,
    matiere: "maths",
    niveau: libelle,
    motsCles: [...MOTS_COURS_MATHS, ...mots],
  })),
  {
    id: "recherche-fiches-cours-francais",
    titre: "Fiches de cours — français",
    url: "/fiches-cours/francais",
    matiere: "francais",
    niveau: "Tous niveaux",
    motsCles: MOTS_COURS_FRANCAIS,
  },
  ...CLASSES_COURS_FRANCAIS.map(([cle, libelle, mots]): PageRecherche => ({
    id: `recherche-fiches-cours-francais-${cle}`,
    titre: `Fiches de cours — français ${libelle}`,
    url: `/fiches-cours/francais/${cle}`,
    matiere: "francais",
    niveau: libelle,
    motsCles: [...MOTS_COURS_FRANCAIS, ...mots],
  })),
];
