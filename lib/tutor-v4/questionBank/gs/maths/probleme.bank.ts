// lib/tutor-v4/questionBank/gs/maths/probleme.bank.ts
//
// ⭐ 15/12/2026 — Grande section, notion « Ajouter et enlever » (`probleme`).
// Frédéric : « lance tout le coach de GS ». Plan : manim/PLAN-grande-section.md
// (§1, §3 E, §4). Règles communes : en tête de quantite.bank.ts.
//
// PÉRIMÈTRE BO (n° 41 du 31/10/2024, « Utiliser les nombres pour résoudre des
// problèmes », colonne « à partir de 5 ans ») :
//   — des problèmes en UNE SEULE ÉTAPE : réunion, ajout, retrait, manque, écart
//     (« de plus », « de moins ») ;
//   — on les RACONTE et on les DESSINE : la boîte qui se ferme (on ne voit plus
//     les objets, il faut garder le nombre dans sa tête), les oiseaux qui
//     s'envolent ;
//   — ⛔ aucun signe + ni = (CP) ; ⛔ jamais 0 comme réponse ;
//   — l'enfant résout en SURCOMPTANT (« 5, et encore un, ça fait 6… ») ou en
//     décomptant ; la correction dit ce geste, jamais un calcul écrit ;
//   — à ★3, la phrase DISCORDANTE : « de plus » alors qu'il faut retirer.
// ⭐ Étoiles = âges du BO (recalées le 16/12, Frédéric : « recale 3 puis 6
// puis 10 ») : ★1 « avant 4 ans », jusqu'à TROIS (parfois quatre), tout est
// dessiné ; ★2 « à partir de 4 ans », jusqu'à SIX, une partie seulement est
// dessinée (la boîte fermée) ; ★3 « à partir de 5 ans », jusqu'à DIX (parfois
// onze ou douze), la boîte fermée, l'énoncé discordant. Le BO : deux, puis
// trois, avant quatre. Un retrait à ★1 : 3 moins 1, 3 moins 2, jamais 3 moins 3.
// ⭐ Contextes variés : la ferme, la mare, la cuisine du pâtissier, la fête,
// le parc ; ⛔ pas d'animal de La Réunion.

import type { AnimalId } from "@/lib/canvas/animaux/dessins";
import type { GsChose, GsObjetId } from "@/lib/canvas/gs-problemes-types";
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import {
  auxNombres,
  COULEURS,
  couleursDifferentes,
  de,
  deuxPrenoms,
  des,
  entre,
  etEncoreUn,
  feminin,
  maj,
  melange,
  nom,
  PRENOMS,
  scene,
  tas,
  troisEtoiles,
  un,
  unDeMoins,
  unParmi,
  type Niveau,
  type Q,
} from "./outils-problemes";

// ─── Les bornes des étoiles ───────────────────────────────────────────────────

/** ★1 : jusqu'à trois, parfois quatre. */
const haut1 = () => (Math.random() < 0.8 ? 3 : 4);
/** ★3 : jusqu'à dix, parfois onze ou douze. */
const haut3 = () => (Math.random() < 0.8 ? 10 : 12);

// ─── Les mots ─────────────────────────────────────────────────────────────────

/** « une poule » si k vaut 1, sinon « 3 poules ». */
const combien = (k: number, c: GsChose) => (k === 1 ? un(c) : `${k} ${des(c)}`);
/** Le verbe accordé : « part » / « partent ». */
const accord = (k: number, sing: string, plur: string) => (k === 1 ? sing : plur);
/** « une » ou « un », pour « en met encore une ». */
const unUne = (c: GsChose) => (feminin(c) ? "une" : "un");

// ─── Les animaux, et deux lieux pour chacun ───────────────────────────────────

type SceneAnimale = { a: AnimalId; ici: string; la: string };
const SCENES: readonly SceneAnimale[] = [
  { a: "poule", ici: "dans la cour", la: "dans le poulailler" },
  { a: "canard", ici: "sur la mare", la: "dans l'herbe" },
  { a: "mouton", ici: "dans la prairie", la: "dans la bergerie" },
  { a: "lapin", ici: "dans le pré", la: "dans le clapier" },
  { a: "oiseau", ici: "sur le fil", la: "dans l'arbre" },
  { a: "papillon", ici: "sur les fleurs", la: "sur la haie" },
  { a: "vache", ici: "dans le pré", la: "dans l'étable" },
  { a: "poisson", ici: "dans le bassin", la: "sous le pont" },
  { a: "grenouille", ici: "au bord de la mare", la: "dans l'eau" },
  { a: "coccinelle", ici: "sur la feuille", la: "sur la fleur" },
  { a: "cochon", ici: "dans la boue", la: "dans la porcherie" },
  { a: "chien", ici: "au parc", la: "dans le jardin" },
  { a: "escargot", ici: "sur la salade", la: "sous la pierre" },
];
const VOLANTS = new Set<AnimalId>(["canard", "oiseau", "papillon", "coccinelle"]);

/** Ceux qui partent : « s'envolent », « s'en vont » (poissons), « partent ». */
function partent(a: AnimalId, k: number): string {
  if (VOLANTS.has(a)) return accord(k, "s'envole", "s'envolent");
  if (a === "poisson" || a === "escargot") return accord(k, "s'en va", "s'en vont");
  return accord(k, "part", "partent");
}

// ─── Les objets qu'on range dans une boîte ────────────────────────────────────

/** `ensuite` : le sujet de la phrase suivante (« il », « elle », ou le prénom). */
type Rangeur = { qui: string; ensuite: string; c: GsObjetId };
/** Qui range quoi : des métiers, ou un enfant et ses jouets. */
function unRangeur(): Rangeur {
  const metiers: Rangeur[] = [
    { qui: "Le pâtissier", ensuite: "il", c: "gateau" },
    { qui: "La fermière", ensuite: "elle", c: "oeuf" },
    { qui: "Le boulanger", ensuite: "il", c: "biscuit" },
    { qui: "La marchande", ensuite: "elle", c: "bonbon" },
  ];
  if (Math.random() < 0.4) return unParmi(metiers);
  const p = unParmi(PRENOMS);
  return { qui: p, ensuite: p, c: unParmi<GsObjetId>(["bille", "cube", "jeton", "bonbon"]) };
}

// ─── 1. Combien en tout ? (la réunion) ────────────────────────────────────────

function reunion(niv: Niveau): Q {
  if (niv === 1 || (niv === 2 && Math.random() < 0.5)) {
    const s = unParmi(SCENES);
    const total = niv === 1 ? entre(2, haut1()) : entre(4, 6);
    const a = entre(1, total - 1);
    const b = total - a;
    return auxNombres(
      unParmi([
        `Il y a des ${des(s.a)} ${s.ici} et d'autres ${s.la}. Combien ${de(des(s.a))} en tout ?`,
        `Regarde les ${des(s.a)} ${s.ici} et ${s.la}. Combien y a-t-il ${de(des(s.a))} en tout ?`,
      ]),
      total,
      `On compte d'abord les ${des(s.a)} ${s.ici} : ${a}. Puis on continue avec ceux d'à côté, sans recommencer : ${etEncoreUn(a, b)} En tout, ${total} ${des(s.a)}.`.replace("ceux d'à côté", feminin(s.a) ? "celles d'à côté" : "ceux d'à côté"),
      scene([tas(s.a, a, { nom: s.ici }), tas(s.a, b, { nom: s.la })], { taille: 38, description: `des ${des(s.a)} à deux endroits` }),
    );
  }
  const c = unParmi<GsObjetId>(["cube", "bille", "jeton"]);
  const couleurs = couleursDifferentes(3);
  const adj = (k: number) => (feminin(c) ? couleurs[k].fp : couleurs[k].mp);
  /** « 1 jaune », « 3 jaunes ». */
  const adjN = (n: number, k: number) => (n === 1 ? (feminin(c) ? couleurs[k].f : couleurs[k].m) : adj(k));
  if (niv === 2) {
    const total = entre(4, 6);
    const a = entre(1, total - 2);
    const b = entre(1, total - a - 1);
    const d = total - a - b;
    return auxNombres(
      `Dans la boîte, il y a des ${des(c)} ${adj(0)}, des ${des(c)} ${adj(1)} et des ${des(c)} ${adj(2)}. Combien ${de(des(c))} en tout ?`,
      total,
      `On compte toutes les couleurs, sans en oublier : ${a} ${adjN(a, 0)}, puis on continue avec les ${adj(1)} et les ${adj(2)}. ${etEncoreUn(a, b + d)} En tout, ${total} ${des(c)}.`,
      scene(
        [{ contenant: "boite", colonnes: 5, tas: [{ chose: c, nombre: a, couleur: couleurs[0].hex }, { chose: c, nombre: b, couleur: couleurs[1].hex }, { chose: c, nombre: d, couleur: couleurs[2].hex }] }],
        { taille: 38, description: `des ${des(c)} de trois couleurs dans une boîte` },
      ),
    );
  }
  // ★3 : une partie dans la boîte FERMÉE (dite, pas vue), deux autres dessinées.
  const total = entre(7, haut3());
  const cache = entre(3, 5);
  const a = entre(1, total - cache - 1);
  const b = total - cache - a;
  return auxNombres(
    `Dans la boîte fermée, il y a ${cache} ${des(c)}. À côté, il y a des ${des(c)} ${adj(0)} et des ${des(c)} ${adj(1)}. Combien ${de(des(c))} en tout ?`,
    total,
    `On ne voit pas dans la boîte, mais on sait qu'il y en a ${cache} : on garde ${cache} dans sa tête. Puis on continue avec ${feminin(c) ? "celles" : "ceux"} qu'on voit : ${etEncoreUn(cache, a + b)} En tout, ${total} ${des(c)}.`,
    scene(
      [
        { contenant: "boite_fermee", tas: [{ chose: c, nombre: cache }] },
        tas(c, a, { couleur: couleurs[0].hex, colonnes: 3 }),
        tas(c, b, { couleur: couleurs[1].hex, colonnes: 3 }),
      ],
      { taille: 38, description: `une boîte fermée et des ${des(c)} à côté` },
    ),
  );
}

// ─── 2. On en rajoute (l'ajout, la boîte qui se ferme) ────────────────────────

function ajout(niv: Niveau): Q {
  if (niv === 1) {
    const s = unParmi(SCENES);
    const total = entre(2, haut1());
    const b = entre(1, Math.min(2, total - 1));
    const a = total - b;
    return auxNombres(
      `${maj(combien(a, s.a))} ${accord(a, "est", "sont")} ${s.ici}. ${maj(combien(b, s.a))} ${accord(b, "arrive", "arrivent")}. Combien y a-t-il ${de(des(s.a))} ${s.ici} maintenant ?`,
      total,
      `Il y en avait ${a}. On continue avec ${b === 1 ? (feminin(s.a) ? "celle" : "celui") : feminin(s.a) ? "celles" : "ceux"} qui ${accord(b, "arrive", "arrivent")} : ${etEncoreUn(a, b)} Maintenant, il y a ${total} ${des(s.a)}.`,
      scene([tas(s.a, a, { nom: s.ici, colonnes: 3 }), tas(s.a, b, { mouvement: "arrive", colonnes: 3 })], { taille: 40, description: `des ${des(s.a)}, et d'autres qui arrivent` }),
    );
  }
  const r = unRangeur();
  const total = niv === 2 ? entre(4, 6) : entre(7, haut3());
  const b = niv === 2 ? entre(1, 2) : entre(2, 4);
  const a = total - b;
  return auxNombres(
    `${r.qui} met ${a} ${des(r.c)} dans la boîte, et la ferme. Puis ${r.ensuite} en met encore ${b === 1 ? unUne(r.c) : b}. Combien y a-t-il ${de(des(r.c))} dans la boîte maintenant ?`,
    total,
    `On ne voit plus dans la boîte, mais on sait qu'il y en a ${a} : on garde ${a} dans sa tête, et on continue : ${etEncoreUn(a, b)} Dans la boîte, il y a maintenant ${total} ${des(r.c)}.`,
    scene(
      [{ contenant: "boite_fermee", tas: [{ chose: r.c, nombre: a }] }, tas(r.c, b, { mouvement: "arrive", colonnes: niv === 2 ? 2 : 3, vrac: niv === 3 })],
      { taille: 40, description: `une boîte fermée, et des ${des(r.c)} qu'on y met` },
    ),
  );
}

// ─── 3. Il en part (le retrait) ───────────────────────────────────────────────

function retrait(niv: Niveau): Q {
  if (niv === 1) {
    const s = unParmi(SCENES);
    const total = entre(2, haut1());
    const k = entre(1, total - 1);
    const reste = total - k;
    return auxNombres(
      `${maj(combien(total, s.a))} ${accord(total, "est", "sont")} ${s.ici}. ${maj(combien(k, s.a))} ${partent(s.a, k)}. Combien en reste-t-il ${s.ici} ?`,
      reste,
      `Il y en avait ${total}. ${maj(combien(k, s.a))} ${partent(s.a, k)} : on recule. ${unDeMoins(total, k)} Il en reste ${reste}.`,
      scene([tas(s.a, reste, { colonnes: 3 }), tas(s.a, k, { mouvement: "part", colonnes: 2 })], { taille: 40, description: `des ${des(s.a)}, et d'autres qui s'en vont` }),
    );
  }
  if (niv === 2) {
    const total = entre(4, 6);
    const k = entre(1, Math.min(3, total - 1));
    const reste = total - k;
    if (Math.random() < 0.5) {
      const s = unParmi(SCENES);
      return auxNombres(
        `Regarde les ${des(s.a)} ${s.ici}. ${maj(combien(k, s.a))} ${partent(s.a, k)}. Combien en reste-t-il ?`,
        reste,
        `On compte les ${des(s.a)} : il y en a ${total}. ${maj(combien(k, s.a))} ${partent(s.a, k)} : on recule. ${unDeMoins(total, k)} Il en reste ${reste}.`,
        scene([tas(s.a, total, { colonnes: 5 })], { taille: 40, description: `des ${des(s.a)} ${s.ici}` }),
      );
    }
    const c = unParmi<GsObjetId>(["gateau", "fraise", "biscuit", "pomme"]);
    const [p] = deuxPrenoms();
    return auxNombres(
      `Voici des ${des(c)} sur l'assiette. ${p} en mange ${k === 1 ? unUne(c) : k}. Combien en reste-t-il sur l'assiette ?`,
      reste,
      `On compte les ${des(c)} : il y en a ${total}. ${p} en mange ${k === 1 ? unUne(c) : k} : on recule. ${unDeMoins(total, k)} Il en reste ${reste}.`,
      scene([tas(c, total, { contenant: "assiette", colonnes: total > 6 ? 4 : 3 })], { taille: 38, description: `des ${des(c)} sur une assiette` }),
    );
  }
  // ★3 : la boîte FERMÉE ; on en sort quelques-uns, dessinés dehors.
  const r = unRangeur();
  const total = entre(7, haut3());
  const k = entre(2, 4);
  const reste = total - k;
  return auxNombres(
    `Dans la boîte fermée, il y a ${total} ${des(r.c)}. ${r.qui} en sort ${k}. Combien ${de(des(r.c))} reste-t-il dans la boîte ?`,
    reste,
    `On ne voit pas dans la boîte : on garde ${total} dans sa tête. On en sort ${k} : on recule. ${unDeMoins(total, k)} Dans la boîte, il en reste ${reste}.`,
    scene([{ contenant: "boite_fermee", tas: [{ chose: r.c, nombre: total }] }, tas(r.c, k, { mouvement: "part", colonnes: 3 })], {
      taille: 40,
      description: `une boîte fermée, et des ${des(r.c)} qu'on en sort`,
    }),
  );
}

// ─── 4. Combien en manque-t-il ? ──────────────────────────────────────────────

type Besoin = { p: GsChose; o: GsChose };
const BESOINS: readonly Besoin[] = [
  { p: "lapin", o: "carotte" },
  { p: "chien", o: "os" },
  { p: "enfant", o: "velo" },
  { p: "enfant", o: "chapeau" },
  { p: "enfant", o: "ballon" },
  { p: "poupee", o: "gateau" },
  { p: "cochon", o: "pomme" },
  { p: "poupee", o: "fleur" },
];

function manque(niv: Niveau): Q {
  const b = unParmi(BESOINS);
  const n = niv === 1 ? entre(2, haut1()) : niv === 2 ? entre(4, 6) : entre(7, haut3());
  const m = n - entre(1, Math.min(niv === 1 ? 2 : niv === 2 ? 3 : 4, n - 1));
  const d = n - m;
  const chaque = `Chaque ${nom(b.p)} veut ${un(b.o)}.`;
  const explication = `On met ${un(b.o)} en face de chaque ${nom(b.p)}. Il y a ${combien(m, b.o)} pour ${n} ${des(b.p)} : ${combien(d, b.p)} ${accord(d, "n'a", "n'ont")} rien. Il manque ${combien(d, b.o)}.`;
  if (niv === 3) {
    return auxNombres(
      `Il y a ${n} ${des(b.p)}. ${chaque} Voici les ${des(b.o)}. Combien ${de(des(b.o))} manque-t-il ?`,
      d,
      `Il faut ${n} ${des(b.o)}, ${un(b.o)} pour chaque ${nom(b.p)}. On en a ${m} : on garde ${m} dans sa tête et on compte jusqu'à ${n}. ${etEncoreUn(m, d)} Il manque ${combien(d, b.o)}.`,
      scene([tas(b.o, m, { colonnes: 5, vrac: true })], { taille: 40, description: `des ${des(b.o)}` }),
    );
  }
  return auxNombres(
    `${chaque} Combien ${de(des(b.o))} manque-t-il ?`,
    d,
    explication,
    scene(
      [tas(b.p, n, { colonnes: niv === 1 ? n : 5 }), tas(b.o, m, { colonnes: niv === 1 ? n : 5, vrac: niv === 2 })],
      { taille: niv === 1 ? 42 : 36, empiler: true, description: `des ${des(b.p)} et des ${des(b.o)}` },
    ),
  );
}

// ─── 5. De plus, de moins (l'écart) ───────────────────────────────────────────

/** « que Lou », « qu'Adam ». */
const que = (p: string) => (/^[aeiouyàâéèêëîïôœh]/i.test(p) ? `qu'${p}` : `que ${p}`);

function ecart(niv: Niveau): Q {
  const c = unParmi<GsObjetId>(["bille", "bonbon", "jeton", "biscuit", "cube"]);
  const [A, B] = deuxPrenoms();
  const coul = unParmi(COULEURS).hex;
  const lesC = (p: string) => `les ${des(c)} ${de(p)}`;
  if (niv === 1) {
    const na = entre(2, haut1());
    const d = entre(1, Math.min(2, na - 1));
    const nb = na - d;
    const rangs = melange([tas(c, na, { nom: A, colonnes: 6, couleur: coul }), tas(c, nb, { nom: B, colonnes: 6, couleur: coul })]);
    return auxNombres(
      `${A} a plus ${de(des(c))} ${que(B)}. Combien ${de(des(c))} de plus ?`,
      d,
      `On met ${un(c)} ${de(B)} en face de chaque ${nom(c)} ${de(A)}. ${maj(combien(d, c))} ${de(A)} ${accord(d, "reste", "restent")} ${d === 1 ? (feminin(c) ? "toute seule" : "tout seul") : feminin(c) ? "toutes seules" : "tout seuls"} : ${A} en a ${d} de plus ${que(B)}.`,
      scene(rangs, { taille: 40, empiler: true, description: `${lesC(A)} et ${de(B)}` }),
    );
  }
  if (niv === 2) {
    const d = entre(1, 2);
    const plus = Math.random() < 0.5;
    const nb = plus ? entre(2, 6 - d) : entre(d + 1, 6);
    const na = plus ? nb + d : nb - d;
    return auxNombres(
      `${A} a ${combien(d, c)} de ${plus ? "plus" : "moins"} ${que(B)}. Voici ${lesC(B)}. Combien ${de(des(c))} a ${A} ?`,
      na,
      plus
        ? `${B} a ${combien(nb, c)}. ${A} en a ${d} de plus : on continue à compter. ${etEncoreUn(nb, d)} ${A} a ${combien(na, c)}.`
        : `${B} a ${combien(nb, c)}. ${A} en a ${d} de moins : on recule. ${unDeMoins(nb, d)} ${A} a ${combien(na, c)}.`,
      scene([tas(c, nb, { nom: B, colonnes: 5, couleur: coul })], { taille: 40, description: lesC(B) }),
    );
  }
  // ★3 : la phrase DISCORDANTE. On dit « de plus » et il faut reculer, ou l'inverse.
  const d = entre(1, 4);
  const plus = Math.random() < 0.5;
  const na = plus ? entre(d + 1, 10) : entre(2, haut3() - d);
  const nb = plus ? na - d : na + d;
  return auxNombres(
    `${A} a ${combien(d, c)} de ${plus ? "plus" : "moins"} ${que(B)}. Voici ${lesC(A)}. Combien ${de(des(c))} a ${B} ?`,
    nb,
    plus
      ? `Attention : on dit « de plus », mais c'est ${A} qui en a plus. ${B} en a donc ${d} de moins : on recule. ${unDeMoins(na, d)} ${B} a ${combien(nb, c)}.`
      : `Attention : on dit « de moins », mais c'est ${A} qui en a moins. ${B} en a donc ${d} de plus : on continue à compter. ${etEncoreUn(na, d)} ${B} a ${combien(nb, c)}.`,
    scene([tas(c, na, { nom: A, colonnes: 5, couleur: coul })], { taille: 40, description: lesC(A) }),
  );
}

// ─── Les gabarits ─────────────────────────────────────────────────────────────

export const problemeGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_pb_reunion", ["Compte les premiers, puis continue avec les autres.", "Compte toutes les couleurs, sans en oublier.", "Garde dans ta tête ce qu'il y a dans la boîte, puis continue."], reunion),
  ...troisEtoiles("gs_pb_ajout", ["Compte ceux qui étaient là, puis continue avec ceux qui arrivent.", "Garde le nombre de la boîte dans ta tête, puis continue.", "Garde le nombre de la boîte dans ta tête, puis continue."], ajout),
  ...troisEtoiles("gs_pb_retrait", ["Compte seulement ceux qui restent.", "Combien y en avait-il ? Recule d'un à chaque départ.", "Garde le nombre de la boîte dans ta tête, puis recule."], retrait),
  ...troisEtoiles("gs_pb_manque", ["Un pour chacun : regarde qui n'a rien.", "Un pour chacun : compte ceux qui n'ont rien.", "Garde dans ta tête ce que tu as, et compte jusqu'au nombre qu'il faut."], manque),
  ...troisEtoiles("gs_pb_ecart", ["Mets-les en face : compte ce qui reste tout seul.", "« De plus » : on continue à compter. « De moins » : on recule.", "Écoute bien : qui en a le plus ?"], ecart),
];
