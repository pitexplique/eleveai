"use client";

// « Le mélange des couleurs et des pensées » — le disque de Newton de l'île (Frédéric,
// 02/12/2026 : « À La Réunion, ce qu'on aime bien, c'est le mélange des couleurs et le
// mélange des pensées. Ça crée la lumière blanche. »), sur le modèle des simulateurs
// de fêtes (sapin, kolam, maloya) : le dessin à gauche, les questions à droite.
//
// L'élève AGIT sur le dessin (règle « simulateurs toujours interactifs ») :
//   • il choisit une couleur (chacune porte une fête de l'île) et colorie les parts ;
//   • il fait tourner le disque : il ne devient blanc que si les six couleurs sont
//     là, à égalité ; une couleur qui manque ou qui écrase les autres empêche le blanc ;
//   • en option, il déplace trois lumières rouge, verte et bleue et voit le blanc
//     apparaître là où elles se croisent.
//
// Quatre niveaux :
//   CP-CE2 : compter les parts et les couleurs (QCM) ;
//   CM     : fractions du disque ;
//   6e-5e  : angles et 360° ;
//   4e-3e  : proportions et pourcentages.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Niveau = "cp" | "cm" | "6e" | "4e";
type Mode = "disque" | "lumieres";

const NIVEAUX: { id: Niveau; label: string; maths: string }[] = [
  { id: "cp", label: "CP-CE2", maths: "Compter" },
  { id: "cm", label: "CM1-CM2", maths: "Fractions" },
  { id: "6e", label: "6e-5e", maths: "Angles et 360°" },
  { id: "4e", label: "4e-3e", maths: "Pourcentages" },
];

// 05/12 — le pont vers le coach suit l'onglet choisi : une notion précise par
// niveau (identifiants vérifiés dans lib/matrice/notions.generated.ts).
const COACH_NIVEAU: Record<Niveau, string> = {
  cp: "classe=ce1&matiere=maths&notion=nombre_entier",
  cm: "classe=cm1&matiere=maths&notion=fraction",
  "6e": "classe=6e&matiere=maths&notion=angle_mesure",
  "4e": "classe=4e&matiere=maths&notion=prop_pourcentages",
};

// Frédéric, 02/12 : « À La Réunion, ce qu'on aime bien, c'est le mélange des couleurs et le mélange des
// pensées. Ça crée la lumière blanche. » Le message reste IMPLICITE : il passe par l'expérience
// (chaque couleur compte, aucune ne domine), jamais par un discours. Ici, on est à La Réunion.
const PHRASE = "À La Réunion, toutes les couleurs se mélangent : ensemble, elles font la lumière blanche.";

/** Les six couleurs du cercle des lumières : chacune a son opposée (i + 3). */
const TEINTES: { nom: string; parts: string; dessin: string; lumiere: [number, number, number]; fete: string; emoji: string }[] = [
  { nom: "rouge", parts: "rouges", dessin: "#ff3b3b", lumiere: [255, 0, 0], fete: "Nouvel An chinois", emoji: "🏮" },
  { nom: "jaune", parts: "jaunes", dessin: "#ffd93b", lumiere: [255, 255, 0], fete: "Dipavali", emoji: "🪔" },
  { nom: "vert", parts: "vertes", dessin: "#3bd46a", lumiere: [0, 255, 0], fete: "Noël", emoji: "🎄" },
  { nom: "turquoise", parts: "turquoise", dessin: "#2fd6d6", lumiere: [0, 255, 255], fete: "Aïd el-Fitr", emoji: "🌙" },
  { nom: "bleu", parts: "bleues", dessin: "#4b74ff", lumiere: [0, 0, 255], fete: "Nouvel An", emoji: "🎆" },
  { nom: "rose", parts: "roses", dessin: "#ff4fd8", lumiere: [255, 0, 255], fete: "Fèt Kaf", emoji: "🥁" },
];

const CHOIX_PARTS = [6, 12, 18]; // des multiples de 6 : chaque couleur peut avoir autant de parts
const CX = 260;
const CY = 215;
const R = 172;
const DUREE_MS = 4800; // montée, plein régime, descente
const VMAX = 1500; // degrés par seconde au plus vite

type Question = {
  texte: string;
  indice: string;
  explication: string;
} & ({ type: "qcm"; choix: string[]; bonne: string } | { type: "pave"; reponse: number; unite: string; tolerance?: number });

const fr = (n: number) => n.toLocaleString("fr-FR");
function melange<T>(t: T[]): T[] {
  const a = [...t];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));
const fraction = (n: number, d: number) => {
  const g = pgcd(n, d) || 1;
  return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`;
};
function choixAutour(bonne: number, ecarts: number[]): string[] {
  const s = new Set<number>([bonne]);
  for (const e of melange(ecarts)) {
    if (s.size >= 3) break;
    if (bonne + e >= 1) s.add(bonne + e);
  }
  return melange([...s]).map(fr);
}
function choixFraction(bonne: string, candidats: string[]): string[] {
  // Que des fractions entre 0 et 1 (exclus 0), simplifiées, différentes de la bonne.
  const valeur = (f: string) => f.split("/").map(Number).reduce((x, y) => x / y);
  const autres = [...new Set(candidats)].filter((c) => c !== bonne && valeur(c) > 0 && valeur(c) <= 1);
  return melange([bonne, ...melange(autres).slice(0, 2)]);
}
/** Un point du cercle : 0° en haut, sens des aiguilles d'une montre (arrondi pour l'hydratation). */
const pt = (deg: number, r: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [Math.round((CX + r * Math.sin(a)) * 100) / 100, Math.round((CY - r * Math.cos(a)) * 100) / 100];
};
function part(i: number, n: number): string {
  const [x0, y0] = pt((i * 360) / n, R);
  const [x1, y1] = pt(((i + 1) * 360) / n, R);
  return `M${CX} ${CY} L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} Z`;
}

/** Ce que voit l'œil quand le disque tourne : le blanc n'apparaît que si CHAQUE couleur a
 *  sa place, à égalité (Frédéric, 02/12 : « la lumière blanche est faite de toutes les
 *  couleurs » ; une couleur qui manque ou qui écrase les autres empêche le blanc).
 *  blancheur = la plus petite part ÷ la plus grande, sur les six couleurs. */
function melangeVu(parts: (number | null)[]) {
  const c = TEINTES.map(() => 0);
  parts.forEach((p) => p !== null && c[p]++);
  const total = c.reduce((a, b) => a + b, 0);
  if (total === 0) return { rgb: "rgb(40,40,40)", blancheur: 0, manque: null as number | null, domine: null as number | null };
  const mx = Math.max(...c);
  const mn = Math.min(...c);
  const blancheur = Math.round((mn / mx) * 100);
  // La teinte vue : la moyenne des peintures, d'autant plus blanche que l'équilibre est bon.
  const moy = [0, 1, 2].map((k) => c.reduce((s, n, i) => s + n * parseInt(TEINTES[i].dessin.slice(1 + 2 * k, 3 + 2 * k), 16), 0) / total);
  const b = blancheur / 100;
  const vu = moy.map((v) => Math.round(v + (255 - v) * b));
  const manque = c.findIndex((n) => n === 0);
  const domine = c.findIndex((n) => n === mx);
  return { rgb: `rgb(${vu.join(",")})`, blancheur, manque: manque >= 0 ? manque : null, domine: blancheur < 100 ? domine : null };
}

function compter(parts: (number | null)[]) {
  const c = TEINTES.map(() => 0);
  parts.forEach((p) => p !== null && c[p]++);
  // Les deux couleurs les plus présentes (à égalité, la première de l'arc-en-ciel).
  const ordre = c.map((v, i) => [v, i] as const).filter(([v]) => v > 0).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  return { c, ordre: ordre.map(([, i]) => i), nbCouleurs: ordre.length };
}

function fabriquerQuestions(niveau: Niveau, parts: (number | null)[]): Question[] {
  const N = parts.length;
  const { c, ordre, nbCouleurs } = compter(parts);
  const a = ordre[0];
  const b = ordre[1];
  const ka = c[a];
  const kb = c[b];
  const A = TEINTES[a];
  const B = TEINTES[b];
  if (niveau === "cp") {
    return [
      {
        type: "qcm",
        texte: "Combien de parts a ton disque ?",
        choix: choixAutour(N, [-2, -1, 1, 2]),
        bonne: fr(N),
        indice: "Compte les parts une par une en tournant autour du disque.",
        explication: `Ton disque a ${N} parts.`,
      },
      {
        type: "qcm",
        texte: `Combien de parts ${A.parts} ?`,
        choix: choixAutour(ka, [-2, -1, 1, 2]),
        bonne: fr(ka),
        indice: `Pose ton doigt sur chaque part ${A.nom} et compte.`,
        explication: `Il y a ${ka} parts ${A.parts}.`,
      },
      {
        type: "qcm",
        texte: "Combien de couleurs différentes as-tu utilisées ?",
        choix: choixAutour(nbCouleurs, [-2, -1, 1, 2]),
        bonne: fr(nbCouleurs),
        indice: "Regarde les couleurs, et compte chaque couleur une seule fois.",
        explication: `Tu as utilisé ${nbCouleurs} couleurs.`,
      },
    ];
  }
  if (niveau === "cm") {
    const fa = fraction(ka, N);
    const fab = fraction(ka + kb, N);
    const fnon = fraction(N - ka, N);
    return [
      {
        type: "qcm",
        texte: `Quelle fraction du disque est coloriée en ${A.nom} ?`,
        choix: choixFraction(fa, [fraction(N - ka, N), fraction(ka + 1, N), fraction(ka - 1, N), fraction(1, N), fraction(ka, 2 * N)]),
        bonne: fa,
        indice: `${ka} parts ${A.parts} sur ${N} parts en tout, puis simplifie si tu peux.`,
        explication: fa === `${ka}/${N}` ? `${ka} parts sur ${N} : ${fa}.` : `${ka}/${N} = ${fa}.`,
      },
      {
        type: "qcm",
        texte: `Quelle fraction du disque n'est PAS coloriée en ${A.nom} ?`,
        choix: choixFraction(fnon, [fa, fraction(N - ka + 1, N), fraction(N - ka - 1, N), fraction(1, N), fraction(N - ka, 2 * N)]),
        bonne: fnon,
        indice: `Le disque entier, c'est ${N}/${N}. Enlève les ${ka} parts ${A.parts}.`,
        explication: `${N} − ${ka} = ${N - ka} parts sur ${N}${fnon === `${N - ka}/${N}` ? "" : ` : ${N - ka}/${N} = ${fnon}`}.`,
      },
      {
        type: "qcm",
        texte: `Quelle fraction du disque est coloriée en ${A.nom} OU en ${B.nom} ?`,
        choix: choixFraction(fab, [fraction(N - ka - kb, N), fraction(ka + kb, 2 * N), fraction(ka + kb + 1, N), fraction(ka + kb - 1, N), fraction(ka, N)]),
        bonne: fab,
        indice: `Ajoute les parts ${A.parts} et les parts ${B.parts}, sur ${N}.`,
        explication: `${ka} + ${kb} = ${ka + kb} parts sur ${N}${fab === `${ka + kb}/${N}` ? "" : ` : ${ka + kb}/${N} = ${fab}`}.`,
      },
    ];
  }
  if (niveau === "6e") {
    const angle = 360 / N;
    return [
      {
        type: "pave",
        texte: "Le tour complet du disque fait 360°. Quel est l'angle d'une seule part ?",
        reponse: angle,
        unite: "°",
        indice: `Partage 360° en ${N} parts égales.`,
        explication: `360 ÷ ${N} = ${fr(angle)}°.`,
      },
      {
        type: "pave",
        texte: `Quel angle font toutes les parts ${A.parts} ensemble ?`,
        reponse: ka * angle,
        unite: "°",
        indice: `${ka} parts de ${fr(angle)}° chacune.`,
        explication: `${ka} × ${fr(angle)} = ${fr(ka * angle)}°.`,
      },
      {
        type: "pave",
        texte: `Combien de degrés reste-t-il pour toutes les parts qui ne sont pas en ${A.nom} ?`,
        reponse: 360 - ka * angle,
        unite: "°",
        indice: `Le tour fait 360°, les parts ${A.parts} en prennent ${fr(ka * angle)}.`,
        explication: `360 − ${fr(ka * angle)} = ${fr(360 - ka * angle)}°.`,
      },
    ];
  }
  // 4e-3e
  const p = (ka * 100) / N;
  return [
    {
      type: "pave",
      texte: `Quel pourcentage du disque est colorié en ${A.nom} ? (arrondi à l'unité)`,
      reponse: Math.round(p * 10) / 10,
      unite: "%",
      tolerance: 0.5,
      indice: `${ka} ÷ ${N} × 100.`,
      explication: `${ka} ÷ ${N} × 100 ≈ ${fr(Math.round(p * 10) / 10)} %.`,
    },
    {
      type: "pave",
      texte: `Le disque géant de la classe a 36 parts, dans les mêmes proportions que le tien. Combien de parts ${A.parts} ?`,
      reponse: (ka * 36) / N,
      unite: "parts",
      indice: `36 parts, c'est ${36 / N} fois plus que ${N} : multiplie aussi les parts ${A.parts}.`,
      explication: `36 ÷ ${N} = ${36 / N} ; ${ka} × ${36 / N} = ${(ka * 36) / N} parts.`,
    },
    {
      type: "pave",
      texte: "Pour une lumière bien blanche, les 6 couleurs ont toutes la même proportion. Quel pourcentage pour chacune ? (arrondi au dixième)",
      reponse: 16.7,
      unite: "%",
      tolerance: 0.06,
      indice: "100 % partagés en 6.",
      explication: "100 ÷ 6 ≈ 16,7 % pour chaque couleur.",
    },
  ];
}

const COULEURS = { fond: "#0b1430", carte: "#14214a", bord: "#2c3f7a", or: "#f5c84b", texte: "#f2f5ff", sous: "#b9c6ec", ok: "#45d18a", rate: "#ffb36b" };

/** Un exemple équilibré : l'arc-en-ciel (6 ou 12 parts), ou chaque couleur à côté de son opposée (8 parts). */
function exempleEquilibre(n: number): number[] {
  const ordre = n % 6 === 0 ? [0, 1, 2, 3, 4, 5] : [0, 3, 1, 4, 2, 5];
  return Array.from({ length: n }, (_, i) => ordre[i % 6]);
}

type Lampe = { x: number; y: number };
const LAMPES_DEPART: Lampe[] = [
  { x: 210, y: 175 },
  { x: 310, y: 175 },
  { x: 260, y: 262 },
];
const LUMIERES = [
  { nom: "rouge", fill: "#ff0000" },
  { nom: "verte", fill: "#00ff00" },
  { nom: "bleue", fill: "#0000ff" },
];

/** Une vidéo de la page (lue sur R2, préparée côté serveur par page.tsx). */
export type VideoPage = { id: string; titre: string; src: string; poster: string | null };

/** « Comment obtenir une lumière blanche ? » (6e, 02/12) : la paysage et le short, en pause tant qu'on n'appuie pas. */
function EnVideo({ paysage, short }: { paysage: VideoPage | null; short: VideoPage | null }) {
  if (!paysage && !short) return null;
  return (
    <section className="border-t px-4 py-5 sm:px-5" style={{ borderColor: COULEURS.bord }}>
      <h2 className="text-xl font-black sm:text-2xl" style={{ color: COULEURS.or }}>
        🎬 En vidéo : comment obtenir une lumière blanche ?
      </h2>
      <div className="mt-3 grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,1fr)_260px]">
        {paysage && (
          <figure className="overflow-hidden rounded-2xl border" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
            <video controls preload="none" playsInline poster={paysage.poster ?? undefined} className="aspect-video w-full bg-black" src={paysage.src} />
            <figcaption className="px-3 py-2 text-sm" style={{ color: COULEURS.sous }}>
              Avec Nadia et six enfants : l&apos;arc-en-ciel, le prisme, puis le disque qui tourne. 2 questions-pauses.
            </figcaption>
          </figure>
        )}
        {short && (
          <figure className="mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl border" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
            <video controls preload="none" playsInline poster={short.poster ?? undefined} className="aspect-[9/16] w-full bg-black" src={short.src} />
            <figcaption className="px-3 py-2 text-sm" style={{ color: COULEURS.sous }}>
              Le dessin animé de Ti Margo.
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}

export default function SimulateurLumiereBlancheClient({ videos }: { videos?: { paysage: VideoPage | null; short: VideoPage | null } }) {
  const [niveau, setNiveau] = useState<Niveau>("cp");
  const [mode, setMode] = useState<Mode>("disque");
  const [parts, setParts] = useState<(number | null)[]>(() => Array(6).fill(null));
  const [pinceau, setPinceau] = useState(0);
  const [fetes, setFetes] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [reponses, setReponses] = useState<Record<number, { val: string; etat: "ok" | "rate" | null }>>({});
  const [etat, setEtat] = useState<"pret" | "tourne" | "fini">("pret");
  const [angle, setAngle] = useState(0);
  const [vitesse, setVitesse] = useState(0); // 0 → 1
  const [message, setMessage] = useState<string | null>(null);
  const [lampes, setLampes] = useState<Lampe[]>(LAMPES_DEPART);
  const glisse = useRef<number | null>(null);
  const svgLampes = useRef<SVGSVGElement | null>(null);

  const [modeClasse, setModeClasse] = useState(false);
  useEffect(() => {
    try { setModeClasse(localStorage.getItem("eleveai-mode-classe") === "1"); } catch {}
  }, []);
  const basculerModeClasse = () =>
    setModeClasse((v) => {
      try { localStorage.setItem("eleveai-mode-classe", v ? "0" : "1"); } catch {}
      return !v;
    });

  const N = parts.length;
  const coloriees = parts.filter((p) => p !== null).length;
  const { c, nbCouleurs } = compter(parts);
  const mix = melangeVu(parts);

  const repartir = () => {
    if (etat === "fini") {
      setEtat("pret");
      setQuestions([]);
      setReponses({});
    }
    setMessage(null);
  };

  const colorier = (i: number) => {
    if (etat === "tourne") return;
    // 03/12, Frédéric : « à chaque fois quand je clique c'est le rouge ». Une part déjà peinte de la
    // couleur du pinceau passe à la couleur suivante (et le pinceau suit) : on change de couleur
    // sans même chercher la palette.
    const suivante = parts[i] === pinceau ? (pinceau + 1) % TEINTES.length : pinceau;
    if (suivante !== pinceau) setPinceau(suivante);
    setParts((t) => t.map((v, j) => (j === i ? suivante : v)));
    repartir();
  };

  const changerNombre = (n: number) => {
    if (etat === "tourne") return;
    setParts(Array(n).fill(null));
    setAngle(0);
    repartir();
  };

  const exemple = () => {
    if (etat === "tourne") return;
    setParts(exempleEquilibre(N));
    repartir();
  };

  const auHasard = () => {
    if (etat === "tourne") return;
    setParts(Array.from({ length: N }, () => Math.floor(Math.random() * TEINTES.length)));
    repartir();
  };

  const effacer = () => {
    if (etat === "tourne") return;
    setParts(Array(N).fill(null));
    setAngle(0);
    repartir();
  };

  const changerNiveau = (nv: Niveau) => {
    setNiveau(nv);
    setReponses({});
    if (etat === "fini") setQuestions(fabriquerQuestions(nv, parts));
  };

  const tourner = () => {
    if (coloriees < N) {
      setMessage(`Colorie toutes les parts d'abord : il en reste ${N - coloriees}.`);
      return;
    }
    if (nbCouleurs < 2) {
      setMessage("Mets au moins 2 couleurs différentes : c'est le mélange qui fait la lumière.");
      return;
    }
    setMessage(null);
    setQuestions(fabriquerQuestions(niveau, parts));
    setReponses({});
    setEtat("tourne");
  };

  // ── La toupie : la vitesse monte, tient, puis redescend ────────────────────
  useEffect(() => {
    if (etat !== "tourne") return;
    let id = 0;
    const t0 = performance.now();
    let avant = t0;
    const tiers = DUREE_MS / 3;
    const pas = (t: number) => {
      const e = t - t0;
      const dt = (t - avant) / 1000;
      avant = t;
      if (e >= DUREE_MS) {
        setVitesse(0);
        setEtat("fini");
        return;
      }
      const v = e < tiers ? e / tiers : e < 2 * tiers ? 1 : 1 - (e - 2 * tiers) / tiers;
      setVitesse(v);
      setAngle((a) => (a + v * VMAX * dt) % 360);
      id = requestAnimationFrame(pas);
    };
    id = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(id);
  }, [etat]);

  // ── Les trois lumières qu'on fait glisser ─────────────────────────────────
  const versSvg = (e: React.PointerEvent): Lampe | null => {
    const svg = svgLampes.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const p = svg.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    const q = p.matrixTransform(m.inverse());
    return { x: Math.max(40, Math.min(480, q.x)), y: Math.max(40, Math.min(390, q.y)) };
  };
  const bougerLampe = (i: number, dx: number, dy: number) =>
    setLampes((l) => l.map((p, j) => (j === i ? { x: Math.max(40, Math.min(480, p.x + dx)), y: Math.max(40, Math.min(390, p.y + dy)) } : p)));

  const verifier = (i: number, val: string) => {
    const q = questions[i];
    let ok: boolean;
    if (q.type === "qcm") ok = val === q.bonne;
    else {
      const x = parseFloat(val.replace(/\s| /g, "").replace(",", ".").replace("°", "").replace("%", ""));
      ok = Number.isFinite(x) && Math.abs(x - q.reponse) <= (q.tolerance ?? 0.01);
    }
    setReponses((r) => ({ ...r, [i]: { val, etat: ok ? "ok" : "rate" } }));
  };

  const t = modeClasse ? "text-lg" : "text-[15px]";
  const voile = Math.min(0.97, Math.pow(vitesse, 1.4)); // le mélange qu'on voit quand ça tourne vite

  const consigne =
    mode === "lumieres"
      ? "👆 Fais glisser les trois lumières l'une sur l'autre"
      : etat === "tourne"
        ? vitesse > 0.8
          ? "🌀 Regarde : les couleurs se mélangent…"
          : "🌀 Le disque tourne…"
        : etat === "fini"
          ? `⭐ Change une part en ${TEINTES[pinceau].nom}, ou refais tourner`
          : `👆 2. Clique une part : elle se peint en ${TEINTES[pinceau].nom} (reclique pour changer)`;

  return (
    <div className="min-h-screen" style={{ background: COULEURS.fond, color: COULEURS.texte }}>
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b px-4 pb-2.5 pt-3.5 sm:px-5" style={{ borderColor: COULEURS.bord }}>
        <h1 className="m-0 text-[17px] font-extrabold uppercase tracking-[0.2em]">
          Le mélange des <span style={{ color: COULEURS.or }}>couleurs</span> et des <span style={{ color: COULEURS.or }}>pensées</span>
        </h1>
        <span className="font-serif text-sm italic" style={{ color: COULEURS.sous }}>
          Colorie le disque, fais-le tourner — le simulateur d&apos;eleveai.fr
        </span>
        <button
          type="button"
          onClick={basculerModeClasse}
          aria-pressed={modeClasse}
          className="ml-auto rounded-sm border px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider transition"
          style={modeClasse ? { borderColor: COULEURS.or, background: COULEURS.or, color: COULEURS.fond } : { borderColor: "rgba(245,200,75,.4)", color: COULEURS.or }}
        >
          🖥️ MODE CLASSE {modeClasse ? "✓" : ""}
        </button>
      </header>

      <blockquote className={`mx-4 mt-3 rounded-2xl border px-4 py-2.5 sm:mx-5 ${modeClasse ? "text-lg" : "text-sm"}`} style={{ borderColor: "rgba(245,200,75,.35)", background: "rgba(245,200,75,.06)" }}>
        <span aria-hidden="true">🦎 </span>
        <b>{PHRASE}</b>
        <span className="ml-1" style={{ color: COULEURS.sous }}>Chaque fête de l&apos;île a sa couleur, et chaque couleur compte autant.</span>
      </blockquote>

      <nav aria-label="Choisis ton niveau" className="flex flex-wrap gap-2 px-4 pt-3 sm:px-5">
        {NIVEAUX.map((nv) => (
          <button
            key={nv.id}
            type="button"
            onClick={() => changerNiveau(nv.id)}
            aria-pressed={niveau === nv.id}
            className={`rounded-full border px-3.5 py-1.5 font-bold transition ${modeClasse ? "text-lg" : "text-sm"}`}
            style={niveau === nv.id ? { background: COULEURS.or, borderColor: COULEURS.or, color: COULEURS.fond } : { borderColor: COULEURS.bord, color: COULEURS.texte, background: COULEURS.carte }}
          >
            {nv.label}
            <span className="ml-1.5 hidden font-normal opacity-80 sm:inline">· {nv.maths}</span>
          </button>
        ))}
      </nav>

      <main className="grid grid-cols-1 gap-4 px-4 py-3 sm:px-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* ── Le dessin (à gauche) ── */}
        <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: COULEURS.bord, background: "#08102a" }}>
          <div className="flex flex-wrap items-center justify-center gap-2 px-3 pt-2.5">
            {(
              [
                ["disque", "🌀 Le disque de Newton"],
                ["lumieres", "🔦 Les trois lumières"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                aria-pressed={mode === id}
                className="rounded-full border px-3 py-1 text-[13px] font-bold transition"
                style={mode === id ? { background: COULEURS.or, borderColor: COULEURS.or, color: COULEURS.fond } : { borderColor: COULEURS.bord, color: COULEURS.texte }}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === "disque" ? (
            <>
              {/* 03/12, Frédéric : « je vois pas comment changer les couleurs » → la palette passe AU-DESSUS
                  du disque, en grand, avec les deux étapes écrites (1. la couleur, 2. la part). */}
              <div className="mx-3 mt-2 rounded-xl border px-2 py-2" style={{ borderColor: "rgba(245,200,75,.35)", background: "rgba(245,200,75,.05)" }}>
                <p className={`mb-1.5 text-center font-black ${modeClasse ? "text-lg" : "text-sm"}`} style={{ color: COULEURS.or }}>
                  🖌️ 1. Choisis ta couleur
                </p>
                <div role="radiogroup" aria-label="Choisis ta couleur" className="flex flex-wrap justify-center gap-1.5">
                  {TEINTES.map((te, i) => (
                    <button
                      key={te.nom}
                      type="button"
                      role="radio"
                      aria-checked={pinceau === i}
                      onClick={() => setPinceau(i)}
                      className={`flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 font-bold transition hover:bg-white/10 ${modeClasse ? "text-base" : "text-sm"}`}
                      style={pinceau === i ? { borderColor: te.dessin, background: "rgba(255,255,255,.14)", boxShadow: `0 0 0 2px ${te.dessin}` } : { borderColor: COULEURS.bord }}
                    >
                      <span className="inline-block h-6 w-6 rounded-full ring-2 ring-white/30" style={{ background: te.dessin }} />
                      {te.nom}
                      <span className="hidden font-normal opacity-80 sm:inline">{te.emoji} {te.fete}</span>
                      <span className="sm:hidden" aria-hidden="true">{te.emoji}</span>
                      {pinceau === i && <span aria-hidden="true">✓</span>}
                    </button>
                  ))}
                </div>
              </div>
              <p className={`mx-auto mt-2 w-fit rounded-full border px-3 py-1 text-center font-bold ${modeClasse ? "text-lg" : "text-sm"}`} style={{ borderColor: "rgba(245,200,75,.35)", background: "rgba(8,16,42,.9)" }}>
                {consigne}
              </p>
              <svg viewBox="0 0 520 430" style={{ maxHeight: "56vh" }} className="mx-auto block w-full select-none" role="group" aria-label={`Le disque de Newton, ${N} parts`}>
                <circle cx={CX} cy={CY} r={R + 16} fill="#101b3d" stroke={COULEURS.or} strokeOpacity="0.4" />
                <g transform={`rotate(${Math.round(angle * 100) / 100} ${CX} ${CY})`}>
                  {parts.map((p, i) => {
                    const [ex, ey] = pt(((i + 0.5) * 360) / N, R * 0.66);
                    const nom = p === null ? "pas encore coloriée" : TEINTES[p].nom;
                    return (
                      <g
                        key={i}
                        role="button"
                        tabIndex={0}
                        aria-label={`Part ${i + 1} sur ${N}, ${nom}`}
                        onClick={() => colorier(i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            colorier(i);
                          }
                        }}
                        className={`outline-none focus-visible:[&>path]:stroke-white focus-visible:[&>path]:[stroke-width:4] ${etat === "tourne" ? "" : "cursor-pointer"}`}
                      >
                        <path
                          d={part(i, N)}
                          fill={p === null ? "#1a2550" : TEINTES[p].dessin}
                          stroke={p === null ? "#5a6aa0" : "#0b1430"}
                          strokeWidth={p === null ? 1.5 : 2}
                          strokeDasharray={p === null ? "4 4" : undefined}
                        />
                        {fetes && p !== null && vitesse < 0.3 && (
                          <text x={ex} y={ey + 8} textAnchor="middle" fontSize={N > 12 ? 15 : N > 6 ? 20 : 26} transform={`rotate(${-Math.round(angle * 100) / 100} ${ex} ${ey})`} style={{ pointerEvents: "none" }}>
                            {TEINTES[p].emoji}
                          </text>
                        )}
                        {p === null && (
                          <text x={ex} y={ey + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#8896c8" style={{ pointerEvents: "none" }}>
                            {i + 1}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
                {/* Ce que voit l'œil quand le disque tourne vite : le mélange des lumières */}
                {voile > 0.01 && <circle cx={CX} cy={CY} r={R} fill={mix.rgb} opacity={voile} style={{ pointerEvents: "none" }} />}
                {voile > 0.5 && mix.blancheur >= 100 && (
                  <circle cx={CX} cy={CY} r={R + 14} fill="none" stroke="#ffffff" strokeOpacity={voile * 0.5} strokeWidth="10" style={{ pointerEvents: "none" }} />
                )}
                <circle cx={CX} cy={CY} r="10" fill={COULEURS.or} stroke="#0b1430" strokeWidth="3" style={{ pointerEvents: "none" }} />
              </svg>

              <div className="flex flex-wrap items-center justify-center gap-2 px-3 pb-3 text-xs" style={{ color: COULEURS.sous }}>
                <span>Parts :</span>
                {CHOIX_PARTS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={etat === "tourne"}
                    onClick={() => changerNombre(n)}
                    aria-pressed={N === n}
                    className="rounded-full border px-2.5 py-0.5 font-bold disabled:opacity-40"
                    style={N === n ? { background: COULEURS.or, borderColor: COULEURS.or, color: COULEURS.fond } : { borderColor: COULEURS.bord, color: COULEURS.texte }}
                  >
                    {n}
                  </button>
                ))}
                <button type="button" onClick={() => setFetes((f) => !f)} aria-pressed={fetes} className="ml-2 rounded-full border px-2.5 py-0.5 font-bold" style={{ borderColor: COULEURS.bord, color: COULEURS.texte }}>
                  {fetes ? "🎊 Fêtes affichées" : "🎊 Fêtes cachées"}
                </button>
              </div>
            </>
          ) : (
            <>
              <p className={`mx-auto mt-2 w-fit rounded-full border px-3 py-1 text-center ${modeClasse ? "text-lg" : "text-sm"}`} style={{ borderColor: "rgba(245,200,75,.35)", background: "rgba(8,16,42,.9)" }}>
                {consigne}
              </p>
              <svg
                ref={svgLampes}
                viewBox="0 0 520 430"
                style={{ maxHeight: "64vh", touchAction: "none" }}
                className="mx-auto block w-full select-none"
                role="group"
                aria-label="Trois lumières rouge, verte et bleue"
                onPointerMove={(e) => {
                  if (glisse.current === null) return;
                  const q = versSvg(e);
                  if (q) setLampes((l) => l.map((p, j) => (j === glisse.current ? q : p)));
                }}
                onPointerUp={() => (glisse.current = null)}
                onPointerCancel={() => (glisse.current = null)}
              >
                <rect x="0" y="0" width="520" height="430" fill="#000" />
                <g style={{ isolation: "isolate" }}>
                  {lampes.map((l, i) => (
                    <circle
                      key={i}
                      cx={l.x}
                      cy={l.y}
                      r="105"
                      fill={LUMIERES[i].fill}
                      role="button"
                      tabIndex={0}
                      aria-label={`Lumière ${LUMIERES[i].nom} : flèches du clavier pour la déplacer`}
                      className="outline-none focus-visible:stroke-white focus-visible:[stroke-width:4]"
                      style={{ mixBlendMode: "screen", cursor: "grab" }}
                      onPointerDown={(e) => {
                        glisse.current = i;
                        (e.currentTarget.ownerSVGElement as SVGSVGElement | null)?.setPointerCapture?.(e.pointerId);
                      }}
                      onKeyDown={(e) => {
                        const d = 12;
                        const m: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] };
                        if (m[e.key]) {
                          e.preventDefault();
                          bougerLampe(i, ...m[e.key]);
                        }
                      }}
                    />
                  ))}
                </g>
              </svg>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-3 pb-3 text-xs" style={{ color: COULEURS.sous }}>
                <span>rouge + vert = <b style={{ color: "#ffff00" }}>jaune</b></span>
                <span>vert + bleu = <b style={{ color: "#00ffff" }}>turquoise</b></span>
                <span>bleu + rouge = <b style={{ color: "#ff00ff" }}>rose</b></span>
                <span>les trois = <b style={{ color: "#ffffff" }}>blanc</b></span>
                <button type="button" onClick={() => setLampes(LAMPES_DEPART)} className="rounded-full border px-2.5 py-0.5 font-bold" style={{ borderColor: COULEURS.bord, color: COULEURS.texte }}>
                  ↺ Replacer
                </button>
              </div>
            </>
          )}
        </div>

        {/* ── Le pupitre (à droite) ── */}
        <aside className={`flex flex-col gap-3 ${t}`}>
          <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
            <p className="font-bold">
              🌈 Ton disque : {coloriees} parts coloriées sur {N} · {nbCouleurs} couleur{nbCouleurs > 1 ? "s" : ""}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
              {TEINTES.map((te, i) =>
                c[i] > 0 ? (
                  <span key={te.nom} className="flex items-center gap-1 rounded-full px-2 py-0.5" style={{ background: "rgba(255,255,255,.07)" }}>
                    <span className="inline-block h-3 w-3 rounded-full" style={{ background: te.dessin }} /> {c[i]} {c[i] > 1 ? te.parts : te.nom}
                  </span>
                ) : null,
              )}
            </div>
            {etat === "fini" && (
              <div className="mt-3 flex items-center gap-3">
                <span className="inline-block h-10 w-10 flex-none rounded-full ring-2 ring-white/30" style={{ background: mix.rgb }} aria-hidden="true" />
                <p className="text-sm">
                  Ton œil a vu une lumière blanche à <b style={{ color: COULEURS.or }}>{mix.blancheur} %</b>.
                  <span className="block" style={{ color: mix.blancheur >= 100 ? COULEURS.ok : COULEURS.sous }}>
                    {mix.blancheur >= 100
                      ? "🦎 Ti Margo : « Toutes les couleurs, chacune à sa place : la lumière blanche ! »"
                      : mix.manque !== null
                        ? `🦎 Ti Margo : « Il manque le ${TEINTES[mix.manque].nom} : sans lui, pas de lumière blanche. »`
                        : `🦎 Ti Margo : « Le ${TEINTES[mix.domine ?? 0].nom} prend plus de place que les autres : chaque couleur compte autant. »`}
                  </span>
                </p>
              </div>
            )}
            {message && <p className="mt-2 text-sm" style={{ color: COULEURS.rate }}>{message}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={etat === "tourne" || mode !== "disque"}
                onClick={tourner}
                className="rounded-xl px-4 py-2 font-black transition disabled:opacity-40"
                style={{ background: COULEURS.or, color: COULEURS.fond }}
              >
                🌀 {etat === "fini" ? "Refaire tourner" : "Faire tourner"}
              </button>
              <button type="button" disabled={etat === "tourne"} onClick={exemple} className="rounded-xl border px-4 py-2 font-bold disabled:opacity-40" style={{ borderColor: COULEURS.bord }}>
                🌈 Un disque équilibré
              </button>
              <button type="button" disabled={etat === "tourne"} onClick={auHasard} className="rounded-xl border px-4 py-2 font-bold disabled:opacity-40" style={{ borderColor: COULEURS.bord }}>
                🎲 Au hasard
              </button>
              <button type="button" disabled={etat === "tourne"} onClick={effacer} className="rounded-xl border px-4 py-2 font-bold disabled:opacity-40" style={{ borderColor: COULEURS.bord }}>
                ↺ Effacer
              </button>
            </div>
            {mode !== "disque" && (
              <p className="mt-2 text-xs" style={{ color: COULEURS.sous }}>
                Reviens au disque de Newton pour le faire tourner.
              </p>
            )}
          </div>

          {questions.length > 0 ? (
            <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
              <p className="font-bold" style={{ color: COULEURS.or }}>🌈 À toi de calculer</p>
              <p className="text-sm" style={{ color: COULEURS.sous }}>Les questions parlent de TON disque.</p>
              <ol className="mt-3 space-y-4">
                {questions.map((q, i) => {
                  const r = reponses[i];
                  return (
                    <li key={`${niveau}-${i}-${q.texte}`}>
                      <p className="font-semibold">{i + 1}. {q.texte}</p>
                      {q.type === "qcm" ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {q.choix.map((ch) => {
                            const choisi = r?.val === ch;
                            return (
                              <button
                                key={ch}
                                type="button"
                                onClick={() => verifier(i, ch)}
                                className="rounded-xl border px-3.5 py-2 font-bold transition"
                                style={{
                                  borderColor: choisi ? (r?.etat === "ok" ? COULEURS.ok : COULEURS.rate) : COULEURS.bord,
                                  background: choisi ? (r?.etat === "ok" ? "rgba(69,209,138,.15)" : "rgba(255,179,107,.12)") : COULEURS.fond,
                                }}
                              >
                                {ch}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <form
                          className="mt-2 flex flex-wrap items-center gap-2"
                          onSubmit={(e) => {
                            e.preventDefault();
                            const v = new FormData(e.currentTarget).get("rep");
                            verifier(i, String(v ?? ""));
                          }}
                        >
                          <input
                            name="rep"
                            inputMode="decimal"
                            autoComplete="off"
                            aria-label={`Réponse à la question ${i + 1}`}
                            placeholder="Ta réponse"
                            className="w-32 rounded-lg border px-3 py-2"
                            style={{ borderColor: COULEURS.bord, background: COULEURS.fond, color: COULEURS.texte }}
                          />
                          <span style={{ color: COULEURS.sous }}>{q.unite}</span>
                          <button type="submit" className="rounded-xl px-3.5 py-2 font-black" style={{ background: COULEURS.or, color: COULEURS.fond }}>
                            Vérifier
                          </button>
                        </form>
                      )}
                      {r?.etat === "ok" && <p className="mt-1.5 text-sm" style={{ color: COULEURS.ok }}>✅ Bravo ! {q.explication}</p>}
                      {r?.etat === "rate" && <p className="mt-1.5 text-sm" style={{ color: COULEURS.rate }}>Pas encore. Indice : {q.indice}</p>}
                    </li>
                  );
                })}
              </ol>
            </div>
          ) : (
            <div className="rounded-2xl border p-4 text-sm" style={{ borderColor: COULEURS.bord, background: COULEURS.carte, color: COULEURS.sous }}>
              🌈 Les questions arrivent ici dès que ton disque a tourné.
            </div>
          )}

          <Link href="/fetes" className="self-start rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
            🎉 Toutes les fêtes de l&apos;île →
          </Link>
          {/* 05/12 : le retour vers les autres machines et le pont vers le coach (marqué pour les statistiques). */}
          <Link href="/simulateurs" className="self-start rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
            🎛️ Les autres machines →
          </Link>
          <Link href={`/coach/serie?${COACH_NIVEAU[niveau]}&display=simple&from=simulateur`} className="self-start rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
            🧮 M&apos;entraîner avec le Coach →
          </Link>
        </aside>
      </main>

      {videos && <EnVideo paysage={videos.paysage} short={videos.short} />}

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t px-5 py-2.5 text-[11.5px]" style={{ borderColor: COULEURS.bord, color: COULEURS.sous }}>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 flex-none rounded-full" style={{ background: COULEURS.or }} />
          Isaac Newton a montré vers 1666 que la lumière blanche contient toutes les couleurs. Un vrai disque peint paraît plutôt gris clair : la peinture renvoie moins de lumière que les lampes.
        </span>
        <span className="ml-auto font-mono">
          Un jeu du <b style={{ color: COULEURS.or }}>Journal d&apos;EleveAI</b> 🦎
        </span>
      </footer>
    </div>
  );
}
