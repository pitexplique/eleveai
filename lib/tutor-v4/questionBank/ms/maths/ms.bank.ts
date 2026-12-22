// lib/tutor-v4/questionBank/ms/maths/ms.bank.ts
//
// ⭐ 16/12/2026 — MOYENNE SECTION (4 ans). BO, colonne « à partir de 4 ans » :
// les quantités jusqu'à SIX, le rang jusqu'au sixième, avancer ou reculer d'une
// ou deux cases ; formes : triangle, carré, disque ; puzzles de cinq pièces au
// plus ; la balance pour deux objets. ⛔ Ni zéro, ni signe, ni calcul écrit.
// ⭐ Trois choix. ★1 et ★2 : « combien ? » avec des cartes à points ; ★3 : la
// rangée des chiffres de 1 à 6. Outils : questionBank/maternelle/outils.ts.

import { COULEURS_JOURS, JOURS } from "@/lib/canvas/gs-reperes";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/ms/microSkills";
import { animauxCanvas } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";
import type { CanvasFigure, TutorBankItemV4 } from "@/lib/tutor-v4/types";
import {
  auxDessins, auxNombres, BESOINS, carte, cartes, contenants, COULEURS, couleursDifferentes, de, des, deuxDes, EN_LETTRES, enCartes, entre, fabrique,
  feminin, GOURMANDISES, gs, JOUETS, maj, melange, moment, nom, PRENOMS, reduire, scene, tas, un, unParmi, val, type Niveau, type Q, type QuestionMoment,
} from "../../maternelle/outils";

import { contenanceComparer, couleurReconnaitre, couleurTrier, solidePareil, solideRoule } from "../../maternelle/couleurs-contenances-solides";

const f = fabrique("ms", microSkills);

/** ★1 → étoile 1 de GS ; ★2 et ★3 → étoile 2 (jusqu'à six). */
const deGs = (micro: string, niv: Niveau, ok?: (q: Q) => boolean) => gs(`${micro}_${niv === 1 ? 1 : 2}`, ok);
/** « Combien ? » : des cartes à points, puis (★3) les chiffres. */
const combien = (niv: Niveau, q: Q) => (niv === 3 ? q : enCartes(q, 3, niv === 1 ? 4 : 6));
/** Une question de nombre de GS, six au plus. */
const nombre = (micro: string) => (niv: Niveau) => combien(niv, deGs(micro, niv, (q) => val(q) <= 6));
const image = (micro: string) => (niv: Niveau) => reduire(deGs(micro, niv), 3);
const borne = (niv: Niveau) => (niv === 1 ? entre(2, 3) : niv === 2 ? entre(3, 5) : entre(4, 6));
const points = (n: number) => `${n} point${n > 1 ? "s" : ""}`;

// ─── Les quantités ────────────────────────────────────────────────────────────

function voir(niv: Niveau): Q {
  if (niv === 3) {
    const n = entre(4, 6);
    const premier = unParmi([Math.floor(n / 2), n - 2]);
    return auxNombres(
      "Regarde les deux dés. Combien de points en tout ?", n,
      `Un dé montre ${premier}, l'autre montre ${n - premier}. ${premier}, et encore ${n - premier}, ça fait ${n}.`,
      deuxDes(premier, n - premier),
    );
  }
  const n = niv === 1 ? entre(1, 4) : entre(3, 6);
  const { choix, bonne } = cartes(n, 3, niv === 1 ? 4 : 6);
  return auxDessins(
    `Regarde bien, sans compter un par un. Où y a-t-il ${EN_LETTRES[n]} point${n > 1 ? "s" : ""} ?`, bonne, choix,
    `${maj(bonne)} montre ${points(n)}, comme sur un dé.`,
  );
}

function donner(niv: Niveau): Q {
  const c = unParmi(GOURMANDISES);
  const n = borne(niv);
  const { choix, bonne } = contenants(c, n, 3, 6);
  const g = feminin(c) ? "une" : "un";
  return auxDessins(
    `${unParmi(PRENOMS)} veut ${EN_LETTRES[n]} ${des(c)}, pas ${g} de plus, pas ${g} de moins. Touche ce qu'il faut.`, bonne, choix,
    `On compte les ${des(c)} : dans ${bonne}, il y en a ${n}. C'est juste ce qu'il faut.`,
  );
}

function associer(niv: Niveau): Q {
  if (niv < 3) return deGs("gs_quantite_associer", niv);
  const n = entre(1, 6);
  return auxNombres("Compte les points de la carte. Quel nombre va avec ?", n, `Il y a ${points(n)} sur la carte : c'est le nombre ${n}.`, carte(n, unParmi(COULEURS).hex));
}

function chiffres(niv: Niveau): Q {
  if (niv < 3) return deGs("gs_quantite_chiffres", niv);
  const n = entre(1, 6);
  const { choix, bonne } = cartes(n, 3, 6);
  return auxDessins(
    "Regarde ce nombre. Touche la carte qui a juste autant de points.", bonne, choix,
    `C'est le nombre ${n}. ${maj(bonne)} a ${points(n)}.`,
    { kind: "gs_file", style: "bande", cases: [{ nombre: n }], description: "un nombre écrit" },
  );
}

function plusMoins(niv: Niveau): Q {
  if (niv < 3) return deGs("gs_quantite_plus_moins", niv);
  // Les gros sont les moins nombreux : la taille ne compte pas.
  const gros = unParmi(["vache", "cochon", "mouton"] as const);
  const petits = unParmi(["fourmi", "coccinelle", "abeille", "souris"] as const);
  const peu = entre(1, 3);
  const beaucoup = entre(Math.max(4, 2 * peu), 6);
  const troupe = (a: typeof gros | typeof petits, n: number, taille: number) =>
    animauxCanvas({ groupes: [{ animal: a, nombre: n }], disposition: "vrac", colonnes: 3, taille, description: `des ${des(a)}` });
  const bonne = `les ${des(petits)}`;
  return auxDessins(
    "Attention aux gros animaux ! Où y en a-t-il le plus ?", bonne,
    { [`les ${des(gros)}`]: troupe(gros, peu, 56), [bonne]: troupe(petits, beaucoup, 26) },
    `Les ${des(gros)} prennent beaucoup de place, mais il y a plus ${de(des(petits))}. La taille ne compte pas.`,
  );
}

function autant(niv: Niveau): Q {
  const b = unParmi(BESOINS);
  const n = borne(niv);
  const { choix, bonne } = contenants(b.o, n, 3, 6);
  return auxDessins(
    `Chaque ${nom(b.p)} veut ${un(b.o)}. Il ne doit rien manquer, et rien ne doit rester. Touche ce qu'il faut.`, bonne, choix,
    `On donne ${un(b.o)} à chaque ${nom(b.p)}. Avec ${bonne}, tout le monde est servi et il ne reste rien : ${n} ${des(b.p)}, ${n} ${des(b.o)}.`,
    scene([tas(b.p, n, { colonnes: 6 })], { taille: Math.min(90, Math.round(250 / n)), description: `des ${des(b.p)}` }),
  );
}

const comparer = (niv: Niveau) => (niv === 3 ? gs("gs_quantite_ranger_2") : deGs("gs_quantite_comparer", niv));

// ─── Le rang ──────────────────────────────────────────────────────────────────

function avancer(niv: Niveau): Q {
  const d = niv === 1 ? 1 : entre(1, 2);
  const recule = niv === 3 && Math.random() < 0.5;
  const depart = recule ? entre(d + 1, 6) : entre(1, 6 - d);
  const fin = recule ? depart - d : depart + d;
  return auxNombres(
    `Le pion ${recule ? "recule" : "avance"} ${d === 1 ? "d'une case" : "de deux cases"}. Sur quel nombre arrive-t-il ?`, fin,
    `Le pion est sur ${depart}. ${d === 1 ? "Une case" : "Deux cases"} ${recule ? "en arrière" : "plus loin"}, c'est ${fin}. On ne compte pas la case où il est déjà.`,
    { kind: "gs_file", style: "piste", cases: [1, 2, 3, 4, 5, 6].map((k) => ({ nombre: k })), pion: depart - 1, description: "une piste de six cases et un pion" },
  );
}

const rang = (niv: Niveau) => (niv === 3 ? gs("gs_rang_sens_2") : deGs("gs_rang_compter", niv));

// ─── Les problèmes ────────────────────────────────────────────────────────────

const pbTout = (niv: Niveau) => combien(niv, niv === 3 ? gs("gs_pb_ajout_2") : deGs("gs_pb_reunion", niv));

function cacher(niv: Niveau): Q {
  const c = unParmi(JOUETS);
  const total = niv === 1 ? entre(2, 3) : entre(4, 6);
  const caches = entre(1, Math.min(3, total - 1));
  const vus = total - caches;
  const p = unParmi(PRENOMS);
  const fem = feminin(c);
  return combien(niv, auxNombres(
    `${p} a ${EN_LETTRES[total]} ${des(c)} en tout. ${p} en cache dans la boîte, et les autres restent dehors. Combien sont ${fem ? "cachées" : "cachés"} ?`,
    caches,
    `Dehors, on en voit ${vus}. ${vus}, et encore ${caches}, ça fait ${total} : il y en a ${caches} dans la boîte.`,
    scene([{ contenant: "boite_fermee", tas: [{ chose: c, nombre: caches }] }, tas(c, vus, { colonnes: 3 })], { taille: 40, description: `une boîte fermée et des ${des(c)}` }),
  ));
}

// ─── Les formes ───────────────────────────────────────────────────────────────

const sansRectangle = (q: Q) => !/rectangle/.test(`${q.text} ${q.explanation}`);
const classer = (niv: Niveau) =>
  niv === 1
    ? gs("gs_forme_trier_1", sansRectangle)
    : combien(2, gs(niv === 2 ? "gs_forme_classer_1" : "gs_forme_classer_2", (q) => !/rectangle/.test(q.text) && val(q) <= 6));
/** Le carrelage, puis les triangles à tourner, puis les briques. */
const poser = (niv: Niveau) => gs("gs_forme_assembler_2", (q) => `${q.explanation}`.includes(`d'un ${["carré", "triangle", "rectangle"][niv - 1]}`));
const pieces = (q: Q) => (q.canvas as { elements: unknown[] }).elements.length;
/** Le puzzle de trois, quatre, puis cinq pièces. */
const assembler = (niv: Niveau) => gs("gs_forme_assembler_1", (q) => (niv === 1 ? pieces(q) <= 3 : pieces(q) === niv + 2));

// ─── Les grandeurs ────────────────────────────────────────────────────────────

function groupes(niv: Niveau): Q {
  const cs = couleursDifferentes(3);
  const longueurs = [entre(2, 3), 6, entre(10, 11)];
  const ordre = melange([0, 1, 2]);
  const k = [2, 0, 1][niv - 1];
  const ruban = (i: number) => `le ruban ${cs[i].m}`;
  const choix: Record<string, CanvasFigure> = {};
  cs.forEach((c, i) => (choix[ruban(i)] = { kind: "gs_grandeurs", objet: "ruban", pastille: { couleur: c.hex }, description: ruban(i) }));
  const bonne = ruban(ordre.indexOf(k));
  return auxDessins(
    `Il y a un ruban court, un ruban moyen et un ruban long. Touche le ruban ${["court", "moyen : ni le plus court, ni le plus long", "long"][k]}.`, bonne, choix,
    `Les rubans partent du même trait. ${maj(bonne)} ${["s'arrête le premier : c'est le court", "est entre les deux autres : c'est le moyen", "va le plus loin : c'est le long"][k]}.`,
    { kind: "gs_grandeurs", objet: "ruban", panneaux: [{ bandes: ordre.map((l, i) => ({ couleur: cs[i].hex, longueur: longueurs[l] })) }], description: "trois rubans" },
  );
}

// ─── L'espace et le temps ─────────────────────────────────────────────────────

const MOMENTS: readonly QuestionMoment[] = [
  { texte: "Il fait nuit, la lune est dans le ciel. Que fait-on ?", bonne: "nuit", pieges: ["recreation", "repas"], dire: "La nuit, on dort." },
  { texte: "C'est midi, on a faim. Que fait-on ?", bonne: "repas", pieges: ["nuit", "recreation", "dents"], dire: "À midi, on mange le repas." },
  { texte: "C'est le matin, dans la cour de l'école. Que fait-on ?", bonne: "recreation", pieges: ["nuit", "dents", "repas"], dire: "Dans la cour de l'école, on joue : c'est la récréation." },
  { texte: "C'est le soir. Le repas est fini, on va bientôt au lit. Que fait-on avant ?", bonne: "dents", pieges: ["recreation", "repas"], dire: "Le soir, après le repas, on se brosse les dents. Puis on va au lit." },
  { texte: "On va passer à table, et on a les mains sales. Que fait-on d'abord ?", bonne: "mains", pieges: ["nuit", "dents", "recreation"], dire: "Avant de manger, on se lave les mains." },
  { texte: "L'après-midi, la maîtresse ouvre la porte de la cour. Que fait-on ?", bonne: "recreation", pieges: ["nuit", "dents", "repas"], dire: "L'après-midi aussi, on joue à la récréation." },
];
const moments = (niv: Niveau) => moment(unParmi(niv === 1 ? MOMENTS.slice(0, 3) : niv === 2 ? MOMENTS.slice(0, 5) : MOMENTS.slice(2)), 3);

/** Les wagons du train : chaque jour garde sa couleur, pour qui ne lit pas. */
function jours(niv: Niveau): Q {
  const q = gs("gs_temps_jours_1", (x) => (niv === 1 ? /Demain/.test(x.text) : niv === 2 ? /Hier/.test(x.text) : true));
  const choixDessins: Record<string, CanvasFigure> = {};
  for (const j of q.choices ?? []) {
    const couleur = COULEURS_JOURS[(JOURS as readonly string[]).indexOf(j)];
    choixDessins[j] = { kind: "gs_formes", disposition: "rangee", case: 84, elements: [{ forme: "carre", couleur }], description: `le wagon de ${j}` };
  }
  return { ...q, choixDessins };
}

function saisons(niv: Niveau): Q {
  if (niv < 3) return gs("gs_temps_mois_1", (q) => !!q.choixDessins);
  const ete = Math.random() < 0.5;
  const froid = "le bonnet et l'écharpe";
  const chaud = "le short et la casquette";
  return auxDessins(
    "Regarde le paysage. Comment s'habille-t-on pour sortir ?", ete ? chaud : froid,
    { [froid]: { kind: "gs_temps", variante: "habits", tenue: "froid" }, [chaud]: { kind: "gs_temps", variante: "habits", tenue: "chaud" } },
    ete ? "C'est l'été, il fait chaud : on met un short et une casquette." : "C'est l'hiver, il fait froid : on met un bonnet et une écharpe.",
    { kind: "gs_temps", variante: "saison", saison: ete ? "ete" : "hiver", description: "un paysage" },
  );
}

export const msBank: TutorBankItemV4[] = [
  ...f("ms_quantite_voir", "Regarde bien : tu le reconnais d'un coup d'œil.", voir),
  ...f("ms_quantite_compter", "Touche chaque animal une seule fois.", nombre("gs_quantite_denombrer")),
  ...f("ms_quantite_sans_oublier", "Pars d'un bord et avance doucement.", nombre("gs_quantite_enumerer")),
  ...f("ms_quantite_donner", "Compte dans chaque dessin.", donner),
  ...f("ms_quantite_doigts", "Une main pleine, c'est cinq.", nombre("gs_quantite_doigts")),
  ...f("ms_quantite_associer", "Compte, puis cherche le nombre.", associer),
  ...f("ms_quantite_chiffres", "Écoute bien le nombre.", chiffres),
  ...f("ms_comparer_plus_moins", "Ne compte pas : regarde !", plusMoins),
  ...f("ms_comparer_autant", "Un pour chacun : il ne doit rien rester.", autant),
  ...f("ms_comparer_compter", "Compte chaque groupe.", comparer),
  ...f("ms_comparer_meme", "Petits ou gros, ça ne change rien : compte !", image("gs_quantite_meme_nombre")),
  ...f("ms_comptine_apres", "Récite avec tes doigts.", nombre("gs_comptine_apres")),
  ...f("ms_quantite_un_de_plus", "Un de plus : le nombre juste après.", nombre("gs_quantite_un_de_plus")),
  ...f("ms_compo_composer", "Compte les premiers, puis continue.", nombre("gs_compo_composer")),
  ...f("ms_compo_decomposer", "Compte ceux que tu vois, puis continue.", nombre("gs_compo_decomposer")),
  ...f("ms_rang_premier_dernier", "Regarde où est la porte.", image("gs_rang_premier_dernier")),
  ...f("ms_rang_compter", "Pars de la porte et compte.", rang),
  ...f("ms_rang_bande", "Lis la bande depuis le début.", image("gs_rang_bande")),
  ...f("ms_rang_avancer", "Saute d'une case à la fois.", avancer),
  ...f("ms_pb_tout", "Compte les premiers, puis continue.", pbTout),
  ...f("ms_pb_retrait", "Compte ceux qui restent.", nombre("gs_pb_retrait")),
  ...f("ms_pb_chapeau", "Pars de ceux que tu vois.", cacher),
  ...f("ms_pb_groupement", "Compte dans chaque groupe, sans en oublier.", nombre("gs_pb_groupement")),
  ...f("ms_pb_partage", "Un pour toi, un pour moi…", nombre("gs_pb_partage")),
  ...f("ms_forme_pareille", "Tourne la forme dans ta tête.", (niv) => deGs("gs_forme_pareille", niv, sansRectangle)),
  ...f("ms_forme_classer", "Regarde les côtés, pas la couleur.", classer),
  ...f("ms_forme_poser", "Regarde bien la forme du trou.", poser),
  ...f("ms_forme_assembler", "Regarde bien la forme du trou.", assembler),
  // 22/12/2026 : compléments demandés par les programmes des pays.
  ...f("ms_couleur_reconnaitre", "Dis la couleur de chaque dessin.", couleurReconnaitre(3)),
  ...f("ms_couleur_trier", "Regarde la couleur, pas l'objet.", couleurTrier(3)),
  ...f("ms_solide_roule", "Ce qui est rond roule.", solideRoule),
  ...f("ms_solide_pareil", "Rond, ou avec des faces plates ?", solidePareil),
  ...f("ms_contenance_comparer", "Regarde jusqu'où ça monte.", contenanceComparer),
  ...f("ms_longueur_comparer", "Regarde où chacun s'arrête.", image("gs_longueur_comparer")),
  ...f("ms_longueur_groupes", "Regarde où chaque ruban s'arrête.", groupes),
  ...f("ms_longueur_ranger", "Chaque marche est un peu plus longue.", (niv) => gs(`gs_longueur_ranger_${niv}`)),
  ...f("ms_masse_balance", "Le plus lourd descend.", image("gs_masse_balance")),
  ...f("ms_motif_continuer", "Dis les couleurs à voix haute.", image("gs_motif_continuer")),
  ...f("ms_motif_intrus", "Dis les couleurs à voix haute.", image("gs_motif_intrus")),
  ...f("ms_motif_cache", "Dis les couleurs à voix haute.", image("gs_motif_cache")),
  ...f("ms_motif_sonore", "Fais les gestes en même temps.", image("gs_motif_sonore")),
  ...f("ms_espace_position", "Regarde bien la place de chacun.", (niv) => gs(`gs_espace_position_${niv}`)),
  ...f("ms_temps_moments", "Pense à ta journée.", moments),
  ...f("ms_temps_ordre", "Raconte l'histoire dans ta tête.", (niv) => gs(`gs_temps_ordre_${niv}`)),
  ...f("ms_temps_jours", "Suis les wagons du train.", jours),
  ...f("ms_temps_saisons", "Fait-il chaud ou froid ?", saisons),
];
