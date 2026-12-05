"use client";

// « Le sapin à décorer » — le deuxième simulateur de Noël (Frédéric, 01/12/2026 :
// « le sapin à décorer, bonne idée »), sur le modèle du traîneau du Père Noël :
// le dessin à gauche, les questions à droite.
// L'élève choisit une couleur dans la palette et CLIQUE les places du sapin,
// rangées triangulaires (1, 2, 3… places). Il pose l'étoile, la guirlande, puis
// « Allumer » : les boules brillent l'une après l'autre et les questions arrivent,
// construites à partir de SES boules.
//
// Quatre niveaux :
//   CP-CE2 : compter par couleur, le total, les places vides (QCM) ;
//   CM     : 1 + 2 + 3 + … (nombres triangulaires), multiplier, le prix des boules ;
//   6e-5e  : fraction et pourcentage d'une couleur, symétrie axiale du sapin ;
//   4e-3e  : probabilité de tirer une couleur, proportions, n(n+1)/2.

import Link from "next/link";
import { useEffect, useState } from "react";

type Niveau = "cp" | "cm" | "6e" | "4e";

const NIVEAUX: { id: Niveau; label: string; maths: string }[] = [
  { id: "cp", label: "CP-CE2", maths: "Compter les boules" },
  { id: "cm", label: "CM1-CM2", maths: "1 + 2 + 3 … et les prix" },
  { id: "6e", label: "6e-5e", maths: "Fractions et symétrie" },
  { id: "4e", label: "4e-3e", maths: "Probabilités et n(n+1)/2" },
];

// 05/12 — le pont vers le coach suit l'onglet choisi : une notion précise par
// niveau (identifiants vérifiés dans lib/matrice/notions.generated.ts).
const COACH_NIVEAU: Record<Niveau, string> = {
  cp: "classe=ce1&matiere=maths&notion=nombre_entier",
  cm: "classe=cm1&matiere=maths&notion=calcul",
  "6e": "classe=6e&matiere=maths&notion=fraction_nombre",
  "4e": "classe=4e&matiere=maths&notion=proba_experience",
};

type CouleurId = "rouge" | "or" | "bleu" | "argent";
const PALETTE: { id: CouleurId; hex: string; singulier: string; pluriel: string; prix: number }[] = [
  { id: "rouge", hex: "#e0453a", singulier: "rouge", pluriel: "rouges", prix: 2 },
  { id: "or", hex: "#f5c84b", singulier: "dorée", pluriel: "dorées", prix: 1.5 },
  { id: "bleu", hex: "#5bb6ff", singulier: "bleue", pluriel: "bleues", prix: 1 },
  { id: "argent", hex: "#dfe6f2", singulier: "argentée", pluriel: "argentées", prix: 0.5 },
];
const COUL = Object.fromEntries(PALETTE.map((c) => [c.id, c])) as Record<CouleurId, (typeof PALETTE)[number]>;

const COULEURS = { fond: "#0b1530", carte: "#121f42", bord: "#243660", or: "#f5c84b", texte: "#eef2fb", sous: "#a8b6d6", ok: "#45d18a", rate: "#ff9d6b" };

// ── Le dessin ──────────────────────────────────────────────────────────────
const CX = 260;
const Y0 = 125; // la première rangée
const Y_BAS = 405; // la dernière rangée
const R_BOULE = 19;
const ETAGES = [
  { sommet: 70, base: 212, demi: 118 },
  { sommet: 132, base: 330, demi: 175 },
  { sommet: 200, base: 445, demi: 240 },
];
const arr = (v: number) => Math.round(v * 100) / 100;

type Place = { cle: string; r: number; j: number; x: number; y: number };
function placesDu(n: number): Place[] {
  const pasY = (Y_BAS - Y0) / (n - 1);
  const dx = Math.min(80, pasY * 1.03);
  const out: Place[] = [];
  for (let r = 0; r < n; r++)
    for (let j = 0; j <= r; j++) out.push({ cle: `${r}-${j}`, r, j, x: arr(CX + (j - r / 2) * dx), y: arr(Y0 + r * pasY) });
  return out;
}
const demiLargeur = (y: number) =>
  Math.max(0, ...ETAGES.filter((e) => y >= e.sommet && y <= e.base).map((e) => ((y - e.sommet) / (e.base - e.sommet)) * e.demi));

function etoile(cx: number, cy: number, R: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? R : r;
    pts.push(`${arr(cx + rr * Math.sin(a))},${arr(cy - rr * Math.cos(a))}`);
  }
  return pts.join(" ");
}

// ── Les questions ──────────────────────────────────────────────────────────
type Question = {
  texte: string;
  indice: string;
  explication: string;
} & ({ type: "qcm"; choix: string[]; bonne: string } | { type: "pave"; reponse: number; unite: string; tolerance?: number });

const fr = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
const euros = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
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
    if (bonne + e >= 0) s.add(bonne + e);
  }
  return melange([...s]).map(fr);
}
function choixFraction(n: number, d: number, places: number): { choix: string[]; bonne: string } {
  const bonne = fraction(n, d);
  const pieges = [fraction(d - n, d), `${d}/${n}`, fraction(n, places), `1/${n}`, `${n}/${d + 1}`];
  const autres = [...new Set(pieges)].filter((c) => c !== bonne).slice(0, 2);
  return { choix: melange([bonne, ...autres]), bonne };
}

function fabriquerQuestions(niveau: Niveau, n: number, boules: Record<string, CouleurId>): Question[] {
  const P = (n * (n + 1)) / 2;
  const liste = placesDu(n).map((p) => boules[p.cle]).filter(Boolean) as CouleurId[];
  const T = liste.length;
  const nb = (c: CouleurId) => liste.filter((v) => v === c).length;
  const tri = [...PALETTE].filter((c) => nb(c.id) > 0).sort((a, b) => nb(b.id) - nb(a.id));
  const X = tri[0];
  const Y = tri[1] ?? tri[0];
  const cX = nb(X.id);
  const cY = nb(Y.id);

  if (niveau === "cp") {
    return [
      {
        type: "qcm",
        texte: `Combien de boules ${X.pluriel} sur ton sapin ?`,
        choix: choixAutour(cX, [-2, -1, 1, 2]),
        bonne: fr(cX),
        indice: `Pose ton doigt sur chaque boule ${X.singulier} et compte.`,
        explication: `Il y a ${cX} boule${cX > 1 ? "s" : ""} ${cX > 1 ? X.pluriel : X.singulier}.`,
      },
      {
        type: "qcm",
        texte: "Combien de boules en tout ?",
        choix: choixAutour(T, [-2, -1, 1, 2]),
        bonne: fr(T),
        indice: "Compte toutes les boules, rangée par rangée, de haut en bas.",
        explication: tri.length > 1 ? `${tri.map((c) => nb(c.id)).join(" + ")} = ${T} boules.` : `${T} boules.`,
      },
      {
        type: "qcm",
        texte: "Combien de places sont encore vides ?",
        choix: choixAutour(P - T, [-2, -1, 1, 2]),
        bonne: fr(P - T),
        indice: "Compte les ronds en pointillés.",
        explication: `${P} places, ${T} boules : ${P} − ${T} = ${P - T}.`,
      },
    ];
  }

  if (niveau === "cm") {
    const termes = PALETTE.filter((c) => nb(c.id) > 0);
    const cout = termes.reduce((s, c) => s + nb(c.id) * c.prix, 0);
    return [
      {
        type: "pave",
        texte: `Ton sapin a ${n} rangées : 1 place, puis 2, puis 3… Combien de places en tout ?`,
        reponse: P,
        unite: "places",
        indice: `Ajoute : ${Array.from({ length: n }, (_, i) => i + 1).join(" + ")}.`,
        explication: `${Array.from({ length: n }, (_, i) => i + 1).join(" + ")} = ${P}.`,
      },
      {
        type: "pave",
        texte: "Tu décores 4 sapins exactement comme le tien. Combien de boules en tout ?",
        reponse: 4 * T,
        unite: "boules",
        indice: `${T} boules par sapin, 4 sapins : multiplie.`,
        explication: `4 × ${T} = ${4 * T}.`,
      },
      {
        type: "pave",
        texte: "Avec les prix de la palette, combien coûtent toutes tes boules ?",
        reponse: cout,
        unite: "€",
        indice: `Pour chaque couleur : nombre de boules × prix. Par exemple ${nb(termes[0].id)} × ${euros(termes[0].prix)} €.`,
        explication: `${termes.map((c) => `${nb(c.id)} × ${euros(c.prix)}`).join(" + ")} = ${euros(cout)} €.`,
      },
    ];
  }

  if (niveau === "6e") {
    const f = choixFraction(cX, T, P);
    const pY = (cY * 100) / T;
    const ecarts = placesDu(n).filter((p) => p.j < p.r / 2 && boules[p.cle] !== boules[`${p.r}-${p.r - p.j}`]).length;
    return [
      {
        type: "qcm",
        texte: `Les boules ${X.pluriel} : quelle fraction de toutes tes boules ?`,
        choix: f.choix,
        bonne: f.bonne,
        indice: `${cX} boule${cX > 1 ? "s" : ""} ${cX > 1 ? X.pluriel : X.singulier} sur ${T} boules, puis simplifie si tu peux.`,
        explication: f.bonne === `${cX}/${T}` ? `${cX}/${T} ne se simplifie pas.` : `${cX}/${T} = ${f.bonne}.`,
      },
      {
        type: "pave",
        texte: `Les boules ${Y.pluriel} : quel pourcentage de toutes tes boules ? (arrondi à l'unité)`,
        reponse: Math.round(pY),
        unite: "%",
        tolerance: 0.5,
        indice: `${cY} ÷ ${T} × 100.`,
        explication: `${cY} ÷ ${T} × 100 ≈ ${fr(Math.round(pY * 10) / 10)} %, soit environ ${Math.round(pY)} %.`,
      },
      {
        type: "qcm",
        texte: "Ton sapin est-il symétrique par rapport à son axe (la ligne verticale en pointillés) ?",
        choix: ["Oui", "Non"],
        bonne: ecarts === 0 ? "Oui" : "Non",
        indice: "Plie le sapin le long de l'axe : chaque place tombe-t-elle sur une place de la même couleur (ou vide sur vide) ?",
        explication:
          ecarts === 0
            ? "Chaque boule a sa jumelle de la même couleur de l'autre côté de l'axe."
            : `${ecarts} paire${ecarts > 1 ? "s" : ""} de places ne se correspond${ecarts > 1 ? "ent" : ""} pas. Clique « Rendre symétrique » pour voir.`,
      },
    ];
  }

  // 4e-3e
  const f = choixFraction(cX, T, P);
  const k = melange([5, 10, 20])[0];
  return [
    {
      type: "qcm",
      texte: `On décroche une boule au hasard. Quelle est la probabilité qu'elle soit ${X.singulier} ?`,
      choix: f.choix,
      bonne: f.bonne,
      indice: `Cas favorables : les boules ${X.pluriel}. Cas possibles : toutes les boules.`,
      explication: `${cX} cas favorables sur ${T} cas possibles : ${cX}/${T}${f.bonne !== `${cX}/${T}` ? ` = ${f.bonne}` : ""}.`,
    },
    {
      type: "pave",
      texte: `Le sapin géant de la place a ${k * T} boules, dans les mêmes proportions que le tien. Combien sont ${Y.pluriel} ?`,
      reponse: k * cY,
      unite: "boules",
      indice: `${k * T} boules, c'est combien de fois tes ${T} boules ?`,
      explication: `${k * T} ÷ ${T} = ${k} fois plus ; ${k} × ${cY} = ${k * cY}.`,
    },
    {
      type: "pave",
      texte: "Un sapin a 20 rangées : 1 place, puis 2, puis 3… jusqu'à 20. Combien de places en tout ?",
      reponse: 210,
      unite: "places",
      indice: "1 + 2 + … + n = n(n+1)/2.",
      explication: "20 × 21 ÷ 2 = 210.",
    },
    {
      type: "pave",
      texte: "Un autre sapin a 55 places en tout. Combien a-t-il de rangées ?",
      reponse: 10,
      unite: "rangées",
      indice: "Cherche n tel que n(n+1)/2 = 55, c'est-à-dire n(n+1) = 110.",
      explication: "10 × 11 = 110 et 110 ÷ 2 = 55 : 10 rangées.",
    },
  ];
}

const PAS_MS = 230;

export default function SimulateurSapinClient() {
  const [niveau, setNiveau] = useState<Niveau>("cp");
  const [rangees, setRangees] = useState(5);
  const [pinceau, setPinceau] = useState<CouleurId | "gomme">("rouge");
  const [boules, setBoules] = useState<Record<string, CouleurId>>({});
  const [etoileOn, setEtoileOn] = useState(false);
  const [guirlande, setGuirlande] = useState(false);
  const [etat, setEtat] = useState<"pret" | "joue" | "fini">("pret");
  const [allumees, setAllumees] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [reponses, setReponses] = useState<Record<number, { val: string; etat: "ok" | "rate" | null }>>({});
  const [message, setMessage] = useState<string | null>(null);

  const [modeClasse, setModeClasse] = useState(false);
  useEffect(() => {
    try { setModeClasse(localStorage.getItem("eleveai-mode-classe") === "1"); } catch {}
  }, []);
  const basculerModeClasse = () =>
    setModeClasse((v) => {
      try { localStorage.setItem("eleveai-mode-classe", v ? "0" : "1"); } catch {}
      return !v;
    });

  const places = placesDu(rangees);
  const P = (rangees * (rangees + 1)) / 2;
  const posees = places.filter((p) => boules[p.cle]);
  const T = posees.length;
  const ordre = new Map(posees.map((p, i) => [p.cle, i]));

  const reprendre = () => {
    if (etat === "fini") {
      setEtat("pret");
      setQuestions([]);
      setReponses({});
    }
    setAllumees(0);
    setMessage(null);
  };

  const poser = (cle: string) => {
    if (etat === "joue") return;
    setBoules((b) => {
      const nb = { ...b };
      if (pinceau === "gomme" || nb[cle] === pinceau) delete nb[cle];
      else nb[cle] = pinceau;
      return nb;
    });
    reprendre();
  };

  const auHasard = () => {
    if (etat === "joue") return;
    const nb: Record<string, CouleurId> = {};
    const couleurs = melange(PALETTE.map((c) => c.id)).slice(0, 3);
    for (const p of placesDu(rangees)) if (Math.random() < 0.75) nb[p.cle] = couleurs[Math.floor(Math.random() * couleurs.length)];
    setBoules(nb);
    reprendre();
  };

  const rendreSymetrique = () => {
    if (etat === "joue") return;
    setBoules((b) => {
      const nb = { ...b };
      for (const p of placesDu(rangees)) {
        if (p.j >= p.r / 2) continue;
        const miroir = `${p.r}-${p.r - p.j}`;
        if (nb[p.cle]) nb[miroir] = nb[p.cle];
        else delete nb[miroir];
      }
      return nb;
    });
    reprendre();
  };

  const effacer = () => {
    if (etat === "joue") return;
    setBoules({});
    setEtoileOn(false);
    setGuirlande(false);
    reprendre();
  };

  const changerRangees = (n: number) => {
    if (etat === "joue") return;
    setRangees(n);
    reprendre();
  };

  const changerNiveau = (nv: Niveau) => {
    setNiveau(nv);
    setReponses({});
    if (etat === "fini") setQuestions(fabriquerQuestions(nv, rangees, boules));
  };

  const allumer = () => {
    if (T < 3) {
      setMessage("Pose au moins 3 boules avant d'allumer.");
      return;
    }
    setMessage(null);
    setQuestions(fabriquerQuestions(niveau, rangees, boules));
    setReponses({});
    setEtat("joue");
  };

  // ── Les boules s'allument l'une après l'autre ─────────────────────────────
  useEffect(() => {
    if (etat !== "joue") return;
    let k = 0;
    setAllumees(0);
    const id = window.setInterval(() => {
      k += 1;
      setAllumees(k);
      if (k >= T) {
        window.clearInterval(id);
        setEtat("fini");
      }
    }, PAS_MS);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etat]);

  const verifier = (i: number, val: string) => {
    const q = questions[i];
    let ok: boolean;
    if (q.type === "qcm") ok = val === q.bonne;
    else {
      const x = parseFloat(val.replace(/\s| |€|%/g, "").replace(",", "."));
      ok = Number.isFinite(x) && Math.abs(x - q.reponse) <= (q.tolerance ?? 0.01);
    }
    setReponses((r) => ({ ...r, [i]: { val, etat: ok ? "ok" : "rate" } }));
  };

  const t = modeClasse ? "text-lg" : "text-[15px]";
  const lumiere = etat === "fini" || etat === "joue";

  // La guirlande : une courbe qui pend entre deux rangées, avec ses petites lampes.
  const guirlandes = Array.from({ length: rangees - 1 }, (_, r) => {
    const ym = arr((places.find((p) => p.r === r)!.y + places.find((p) => p.r === r + 1)!.y) / 2);
    const h = demiLargeur(ym) * 0.86;
    const [x0, y0, x1, y1, x2, y2] = [arr(CX - h), arr(ym - 8), CX, arr(ym + 22), arr(CX + h), arr(ym - 8)];
    const lampes = [0.15, 0.32, 0.5, 0.68, 0.85].map((u) => ({
      x: arr((1 - u) ** 2 * x0 + 2 * u * (1 - u) * x1 + u ** 2 * x2),
      y: arr((1 - u) ** 2 * y0 + 2 * u * (1 - u) * y1 + u ** 2 * y2),
    }));
    return { d: `M${x0} ${y0} Q${x1} ${y1} ${x2} ${y2}`, lampes };
  });

  return (
    <div className="min-h-screen text-[#eef2fb]" style={{ background: COULEURS.fond }}>
      <style>{`
        @keyframes sp-pop { from { transform: scale(.4); opacity: 0; } to { transform: none; opacity: 1; } }
        .sp-pop { animation: sp-pop .3s ease-out both; transform-box: fill-box; transform-origin: center; }
        @keyframes sp-brille { 0%,100% { opacity: .55; } 50% { opacity: .15; } }
        .sp-brille { animation: sp-brille 1.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .sp-pop, .sp-brille { animation: none; } }
      `}</style>

      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b px-4 pb-2.5 pt-3.5 sm:px-5" style={{ borderColor: COULEURS.bord }}>
        <h1 className="m-0 text-[17px] font-extrabold uppercase tracking-[0.2em]">
          Le sapin <span style={{ color: COULEURS.or }}>à décorer</span>
        </h1>
        <span className="font-serif text-sm italic" style={{ color: COULEURS.sous }}>
          Pose les boules, allume le sapin, et calcule — le simulateur d&apos;eleveai.fr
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
        {/* ── Le sapin (à gauche) ── */}
        <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: COULEURS.bord, background: "#08102a" }}>
          <p className={`mx-auto mt-2 w-fit rounded-full border px-3 py-1 text-center ${modeClasse ? "text-lg" : "text-[13px]"}`} style={{ borderColor: "rgba(245,200,75,.35)", background: "rgba(8,16,42,.9)" }}>
            {etat === "joue"
              ? `✨ ${allumees} boule${allumees > 1 ? "s" : ""} allumée${allumees > 1 ? "s" : ""} sur ${T}…`
              : etat === "fini"
                ? "⭐ Ton sapin brille ! Change une boule ou rallume."
                : "👆 Choisis une couleur, puis clique les places du sapin"}
          </p>
          <svg viewBox="0 0 520 500" style={{ maxHeight: "74vh" }} className="mx-auto block w-full select-none" role="group" aria-label="Le sapin à décorer">
            {/* La nuit et la neige */}
            <g fill="#fff">
              {[[40, 40, 1.4], [120, 90, 1], [470, 60, 1.6], [430, 150, 1], [70, 230, 1.2], [490, 260, 1.1], [30, 360, 1], [500, 400, 1.3], [200, 30, 1], [340, 24, 1.2]].map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} r={r} opacity={0.7} />
              ))}
            </g>
            <ellipse cx={CX} cy={482} rx={250} ry={22} fill="#dfe6f2" opacity="0.18" />
            {/* Le tronc et les trois étages */}
            <rect x={CX - 24} y={438} width={48} height={40} rx={4} fill="#6b3f1f" />
            {ETAGES.slice().reverse().map((e, i) => (
              <polygon key={i} points={`${CX},${e.sommet} ${CX - e.demi},${e.base} ${CX + e.demi},${e.base}`} fill={["#145c3b", "#18704a", "#1d8556"][i]} stroke="#0d3d27" strokeWidth="2" strokeLinejoin="round" />
            ))}
            {/* L'axe de symétrie (6e-5e) */}
            {niveau === "6e" && <line x1={CX} y1={30} x2={CX} y2={478} stroke={COULEURS.or} strokeWidth="2" strokeDasharray="6 6" opacity="0.7" />}
            {/* Le nombre de places de chaque rangée */}
            {Array.from({ length: rangees }, (_, r) => {
              const y = places.find((p) => p.r === r)!.y;
              return (
                <g key={r}>
                  <circle cx={24} cy={y} r={14} fill={COULEURS.carte} stroke={COULEURS.or} strokeOpacity="0.5" />
                  <text x={24} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={COULEURS.or}>{r + 1}</text>
                </g>
              );
            })}
            <text x={8} y={100} fontSize="13" fill={COULEURS.sous}>places</text>
            {/* La guirlande */}
            {guirlande &&
              guirlandes.map((g, i) => (
                <g key={i}>
                  <path d={g.d} fill="none" stroke={COULEURS.or} strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" />
                  {g.lampes.map((l, k) => (
                    <circle key={k} cx={l.x} cy={l.y} r={3.5} fill={lumiere ? PALETTE[(i + k) % 4].hex : "#e9d7a0"} className={etat === "fini" ? "sp-brille" : undefined} style={etat === "fini" ? { animationDelay: `${((i + k) % 4) * 0.4}s` } : undefined} />
                  ))}
                </g>
              ))}
            {/* Les places et les boules */}
            {places.map((p) => {
              const c = boules[p.cle];
              const idx = ordre.get(p.cle) ?? -1;
              const brille = c && (etat === "fini" || (etat === "joue" && idx < allumees));
              return (
                <g
                  key={`${rangees}-${p.cle}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={!!c}
                  aria-label={`Rangée ${p.r + 1}, place ${p.j + 1}${c ? `, boule ${COUL[c].singulier}` : ", vide"}`}
                  onClick={() => poser(p.cle)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      poser(p.cle);
                    }
                  }}
                  className={etat === "joue" ? "" : "cursor-pointer"}
                >
                  {brille && <circle cx={p.x} cy={p.y} r={31} fill={COUL[c].hex} opacity="0.4" className={etat === "fini" ? "sp-brille" : undefined} style={etat === "fini" ? { animationDelay: `${(idx % 5) * 0.3}s` } : undefined} />}
                  {c ? (
                    <g className="sp-pop" key={c}>
                      <line x1={p.x} y1={p.y - R_BOULE - 6} x2={p.x} y2={p.y - R_BOULE} stroke="#d9c27a" strokeWidth="2" />
                      <circle cx={p.x} cy={p.y} r={R_BOULE} fill={COUL[c].hex} stroke={brille ? "#fff" : "rgba(0,0,0,.35)"} strokeWidth={brille ? 2 : 1.5} />
                      <circle cx={arr(p.x - 6)} cy={arr(p.y - 6)} r={5} fill="#fff" opacity={brille ? 0.85 : 0.45} />
                    </g>
                  ) : (
                    <circle cx={p.x} cy={p.y} r={R_BOULE} fill="rgba(8,16,42,.35)" stroke={COULEURS.or} strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="3 3" />
                  )}
                </g>
              );
            })}
            {/* L'étoile : on clique pour la poser */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={etoileOn}
              aria-label={etoileOn ? "Retirer l'étoile" : "Poser l'étoile"}
              onClick={() => etat !== "joue" && setEtoileOn((v) => !v)}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && etat !== "joue") {
                  e.preventDefault();
                  setEtoileOn((v) => !v);
                }
              }}
              className="cursor-pointer"
            >
              {etoileOn && lumiere && <circle cx={CX} cy={56} r={42} fill={COULEURS.or} opacity="0.3" className={etat === "fini" ? "sp-brille" : undefined} />}
              <polygon
                points={etoile(CX, 56, 30, 13)}
                fill={etoileOn ? COULEURS.or : "rgba(245,200,75,.08)"}
                stroke={COULEURS.or}
                strokeWidth="2"
                strokeDasharray={etoileOn ? undefined : "4 4"}
                strokeLinejoin="round"
              />
            </g>
          </svg>
          <p className="px-3 pb-2 text-center text-xs" style={{ color: COULEURS.sous }}>
            Reclique une boule pour l&apos;enlever · clique l&apos;étoile en haut pour la poser
          </p>
        </div>

        {/* ── Le pupitre (à droite) ── */}
        <aside className={`flex flex-col gap-3 ${t}`}>
          <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
            <p className="font-bold">
              🎄 Ton sapin : {T} boule{T > 1 ? "s" : ""} sur {P} places
              <span className="block text-sm font-normal" style={{ color: COULEURS.sous }}>
                {PALETTE.filter((c) => posees.some((p) => boules[p.cle] === c.id))
                  .map((c) => `${posees.filter((p) => boules[p.cle] === c.id).length} ${c.singulier}${posees.filter((p) => boules[p.cle] === c.id).length > 1 ? "s" : ""}`)
                  .join(" · ") || "Aucune boule pour l'instant."}
              </span>
            </p>

            <p className="mt-3 text-sm font-bold" style={{ color: COULEURS.sous }}>Ta couleur</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {PALETTE.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setPinceau(c.id)}
                  aria-pressed={pinceau === c.id}
                  className="flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-sm font-bold"
                  style={{ borderColor: pinceau === c.id ? COULEURS.or : COULEURS.bord, background: pinceau === c.id ? "rgba(245,200,75,.12)" : COULEURS.fond }}
                >
                  <span className="h-4 w-4 flex-none rounded-full" style={{ background: c.hex }} />
                  {c.singulier}
                  {niveau === "cm" && <span className="font-normal" style={{ color: COULEURS.sous }}>{euros(c.prix)} €</span>}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPinceau("gomme")}
                aria-pressed={pinceau === "gomme"}
                className="rounded-xl border px-2.5 py-1.5 text-sm font-bold"
                style={{ borderColor: pinceau === "gomme" ? COULEURS.or : COULEURS.bord, background: pinceau === "gomme" ? "rgba(245,200,75,.12)" : COULEURS.fond }}
              >
                🧽 gomme
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-bold" style={{ color: COULEURS.sous }}>Rangées :</span>
              {[4, 5, 6].map((n) => (
                <button
                  key={n}
                  type="button"
                  disabled={etat === "joue"}
                  onClick={() => changerRangees(n)}
                  aria-pressed={rangees === n}
                  className="rounded-full border px-3 py-1 font-bold disabled:opacity-40"
                  style={rangees === n ? { background: COULEURS.or, borderColor: COULEURS.or, color: COULEURS.fond } : { borderColor: COULEURS.bord }}
                >
                  {n}
                </button>
              ))}
              <button type="button" disabled={etat === "joue"} onClick={() => setEtoileOn((v) => !v)} aria-pressed={etoileOn} className="rounded-full border px-3 py-1 font-bold disabled:opacity-40" style={{ borderColor: etoileOn ? COULEURS.or : COULEURS.bord }}>
                ⭐ Étoile
              </button>
              <button type="button" disabled={etat === "joue"} onClick={() => setGuirlande((v) => !v)} aria-pressed={guirlande} className="rounded-full border px-3 py-1 font-bold disabled:opacity-40" style={{ borderColor: guirlande ? COULEURS.or : COULEURS.bord }}>
                〰️ Guirlande
              </button>
            </div>

            {etat === "fini" && <p className="mt-2 text-sm" style={{ color: COULEURS.ok }}>🦎 Ti Margo applaudit : « Le plus beau sapin du quartier ! »</p>}
            {message && <p className="mt-2 text-sm" style={{ color: COULEURS.rate }}>{message}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={etat === "joue"}
                onClick={allumer}
                className="rounded-xl px-4 py-2 font-black transition disabled:opacity-40"
                style={{ background: COULEURS.or, color: COULEURS.fond }}
              >
                ✨ {etat === "fini" ? "Rallumer" : "Allumer"}
              </button>
              <button type="button" disabled={etat === "joue"} onClick={auHasard} className="rounded-xl border px-4 py-2 font-bold disabled:opacity-40" style={{ borderColor: COULEURS.bord }}>
                🎲 Au hasard
              </button>
              {niveau === "6e" && (
                <button type="button" disabled={etat === "joue"} onClick={rendreSymetrique} className="rounded-xl border px-4 py-2 font-bold disabled:opacity-40" style={{ borderColor: COULEURS.or, color: COULEURS.or }}>
                  🪞 Rendre symétrique
                </button>
              )}
              <button type="button" disabled={etat === "joue"} onClick={effacer} className="rounded-xl border px-4 py-2 font-bold disabled:opacity-40" style={{ borderColor: COULEURS.bord }}>
                ↺ Effacer
              </button>
            </div>
          </div>

          {questions.length > 0 && etat === "fini" ? (
            <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
              <p className="font-bold" style={{ color: COULEURS.or }}>🎄 À toi de calculer</p>
              <p className="text-sm" style={{ color: COULEURS.sous }}>Les questions parlent de TON sapin.</p>
              <ol className="mt-3 space-y-4">
                {questions.map((q, i) => {
                  const r = reponses[i];
                  return (
                    <li key={`${niveau}-${i}-${q.texte}`}>
                      <p className="font-semibold">{i + 1}. {q.texte}</p>
                      {q.type === "qcm" ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {q.choix.map((c) => {
                            const choisi = r?.val === c;
                            return (
                              <button
                                key={c}
                                type="button"
                                onClick={() => verifier(i, c)}
                                className="rounded-xl border px-3.5 py-2 font-bold transition"
                                style={{
                                  borderColor: choisi ? (r?.etat === "ok" ? COULEURS.ok : COULEURS.rate) : COULEURS.bord,
                                  background: choisi ? (r?.etat === "ok" ? "rgba(69,209,138,.15)" : "rgba(255,157,107,.12)") : COULEURS.fond,
                                }}
                              >
                                {c}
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
                            className="w-32 rounded-lg border px-3 py-2 text-[#eef2fb]"
                            style={{ borderColor: COULEURS.bord, background: COULEURS.fond }}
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
              ✨ Les questions arrivent ici dès que ton sapin est allumé.
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <Link href="/noel" className="rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
              🎄 Le calendrier de l&apos;Avent →
            </Link>
            <Link href="/simulateur-pere-noel" className="rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
              🛷 Le traîneau →
            </Link>
            {/* 05/12 : le retour vers les autres machines et le pont vers le coach (marqué pour les statistiques). */}
            <Link href="/simulateurs" className="rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
              🎛️ Les autres machines →
            </Link>
            <Link href={`/coach/serie?${COACH_NIVEAU[niveau]}&display=simple&from=simulateur`} className="rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
              🧮 M&apos;entraîner avec le Coach →
            </Link>
          </div>
        </aside>
      </main>

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t px-5 py-2.5 text-[11.5px]" style={{ borderColor: COULEURS.bord, color: COULEURS.sous }}>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 flex-none rounded-full" style={{ background: COULEURS.or }} />
          Les prix des boules sont inventés pour le jeu. 1, 3, 6, 10, 15… : on les appelle les nombres triangulaires.
        </span>
        <span className="ml-auto font-mono">
          Un jeu du <b style={{ color: COULEURS.or }}>Journal d&apos;EleveAI</b> 🦎
        </span>
      </footer>
    </div>
  );
}
