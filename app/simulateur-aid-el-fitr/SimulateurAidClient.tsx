"use client";

// « Le plateau du partage » — le simulateur de l'Aïd el-Fitr (Frédéric, 01/12/2026 :
// « fais aussi la page Aïd el-Fitr, questions à droite et simulateur à gauche !
// prends exemple sur le simulateur du Père Noël », « les élèves adorent »).
// L'élève POSE lui-même les gâteaux sur le plateau (clic sur une place), puis
// clique « Partager » : les gâteaux partent un à un dans les boîtes des familles,
// ceux qui restent brillent sur le plateau.
//
// Quatre niveaux, quatre maths :
//   CP-CE2 : compter, partager, ce qui reste (QCM seulement) ;
//   CM     : la division avec reste, n = f × q + r, puis × 25 g de semoule ;
//   6e-5e  : fraction du plateau, 1/f, pourcentage (20 places → 5 % la place) ;
//   4e-3e  : proportionnalité (recette), pourcentage qui reste, le mois de la lune.
// ⛔ Laïcité : la fête de PARTAGE (gâteaux, visites, la lune du calendrier), jamais de rite.
// ⚠️ Les familles et les nombres sont inventés. Dessins calmes : nuit, croissant, lanternes.

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Niveau = "cp" | "cm" | "6e" | "4e";

const NIVEAUX: { id: Niveau; label: string; maths: string }[] = [
  { id: "cp", label: "CP-CE2", maths: "Compter et partager" },
  { id: "cm", label: "CM1-CM2", maths: "La division avec reste" },
  { id: "6e", label: "6e-5e", maths: "Fractions et pourcentages" },
  { id: "4e", label: "4e-3e", maths: "Proportionnalité" },
];

// 05/12 — le pont vers le coach suit l'onglet choisi : une notion précise par
// niveau (identifiants vérifiés dans lib/matrice/notions.generated.ts).
const COACH_NIVEAU: Record<Niveau, string> = {
  cp: "classe=ce1&matiere=maths&notion=division_partage",
  cm: "classe=cm1&matiere=maths&notion=division",
  "6e": "classe=6e&matiere=maths&notion=fraction_nombre",
  "4e": "classe=4e&matiere=maths&notion=prop_proportionnalite",
};

const FAMILLES = ["Mamie", "les voisins", "les cousins", "Tatie", "les amis"];

const COLS = 5;
const LIGNES = 4;
const PLACES = COLS * LIGNES; // 20 places : une place = 5 % du plateau
const CX = 260;
const CY = 158;

type Question = {
  texte: string;
  indice: string;
  explication: string;
} & (
  | { type: "qcm"; choix: string[]; bonne: string }
  | { type: "pave"; reponse: number; unite: string; tolerance?: number }
);

// ── Petits outils ───────────────────────────────────────────────────────────
const fr = (n: number) => n.toLocaleString("fr-FR");
const hasard = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
function melange<T>(t: T[]): T[] {
  const a = [...t];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));
function fraction(n: number, d: number) {
  const g = pgcd(n, d) || 1;
  return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`;
}
/** Trois choix distincts autour de la bonne réponse (jamais négatifs). */
function choixAutour(bonne: number, ecarts: number[]): string[] {
  const s = new Set<number>([bonne]);
  for (const e of melange(ecarts)) {
    if (s.size >= 3) break;
    if (bonne + e >= 0) s.add(bonne + e);
  }
  return melange([...s]).map(fr);
}
/** Trois choix texte distincts (le premier est la bonne réponse). */
function troisChoix(bonne: string, autres: string[]): string[] {
  const s = new Set<string>([bonne]);
  for (const a of autres) {
    if (s.size >= 3) break;
    s.add(a);
  }
  return melange([...s]);
}

const placeXY = (i: number): [number, number] => {
  const c = i % COLS;
  const l = Math.floor(i / COLS);
  return [CX + (c - (COLS - 1) / 2) * 40, CY + (l - (LIGNES - 1) / 2) * 42];
};

function fabriquerQuestions(niveau: Niveau, n: number, f: number): Question[] {
  const q = Math.floor(n / f);
  const r = n % f;
  if (niveau === "cp") {
    return [
      {
        type: "qcm",
        texte: "Combien de gâteaux as-tu posés sur le plateau ?",
        choix: choixAutour(n, [-2, -1, 1, 2]),
        bonne: fr(n),
        indice: "Compte les gâteaux un par un, rangée par rangée.",
        explication: `Il y a ${n} gâteaux sur le plateau.`,
      },
      {
        type: "qcm",
        texte: `On partage entre ${f} boîtes, autant dans chaque. Combien de gâteaux dans une boîte ?`,
        choix: choixAutour(q, [-1, 1, 2]),
        bonne: fr(q),
        indice: "Regarde le partage, puis compte les gâteaux d'une seule boîte.",
        explication: `${f} boîtes de ${q} gâteaux : ${Array(f).fill(q).join(" + ")} = ${q * f}.`,
      },
      {
        type: "qcm",
        texte: "Combien de gâteaux restent sur le plateau ?",
        choix: choixAutour(r, [1, 2, 3]),
        bonne: fr(r),
        indice: "Compte les gâteaux qui brillent encore sur le plateau.",
        explication: r === 0 ? "Il n'en reste aucun : le partage tombe juste !" : `${n} − ${q * f} = ${r}. Il en reste ${r}.`,
      },
    ];
  }
  if (niveau === "cm") {
    const manque = r === 0 ? 0 : f - r;
    return [
      {
        type: "pave",
        texte: `${n} gâteaux pour ${f} boîtes, autant dans chaque. Combien de gâteaux par boîte ?`,
        reponse: q,
        unite: "gâteaux",
        indice: `Cherche le plus grand nombre q tel que ${f} × q ne dépasse pas ${n}.`,
        explication: `${f} × ${q} = ${q * f} ≤ ${n}, et ${f} × ${q + 1} = ${(q + 1) * f} > ${n}. Donc ${q} par boîte.`,
      },
      {
        type: "pave",
        texte: "Combien de gâteaux restent sur le plateau ?",
        reponse: r,
        unite: "gâteaux",
        indice: `Enlève les gâteaux partagés : ${n} − ${f} × ${q}.`,
        explication: `${n} = ${f} × ${q} + ${r}. Le reste est ${r} (toujours plus petit que ${f}).`,
      },
      {
        type: "pave",
        texte: "Combien de gâteaux faudrait-il ajouter pour que le partage tombe juste ?",
        reponse: manque,
        unite: "gâteaux",
        indice: r === 0 ? "Regarde : en reste-t-il sur le plateau ?" : `Il en reste ${r} ; il faut aller jusqu'à ${f} pour un gâteau de plus par boîte.`,
        explication: r === 0 ? "Aucun : le partage tombe déjà juste." : `${f} − ${r} = ${manque}. Avec ${n + manque} gâteaux, chaque boîte en aurait ${q + 1}.`,
      },
    ];
  }
  if (niveau === "6e") {
    const bonne = fraction(n, PLACES);
    return [
      {
        type: "qcm",
        texte: `Le plateau a ${PLACES} places. Quelle fraction du plateau est remplie ?`,
        choix: troisChoix(bonne, [fraction(PLACES - n, PLACES), `${PLACES}/${n}`, `1/${n}`].filter((c) => c !== bonne)),
        bonne,
        indice: `Gâteaux posés sur nombre de places : ${n}/${PLACES}, puis simplifie si tu peux.`,
        explication: bonne === `${n}/${PLACES}` ? `${n}/${PLACES} ne se simplifie pas.` : `${n}/${PLACES} = ${bonne} (on divise en haut et en bas par ${pgcd(n, PLACES)}).`,
      },
      {
        type: "qcm",
        texte: "Quelle fraction des gâteaux partagés reçoit chaque boîte ?",
        choix: troisChoix(`1/${f}`, [`1/${f + 1}`, `${f}/${q * f}`, `1/${f - 1}`].filter((c) => c !== `1/${f}` && c !== "1/1")),
        bonne: `1/${f}`,
        indice: `${q * f} gâteaux partagés en ${f} parts égales.`,
        explication: `${q} gâteaux sur ${q * f} : ${q}/${q * f} = 1/${f}.`,
      },
      {
        type: "pave",
        texte: "Quel pourcentage du plateau est rempli ?",
        reponse: (n * 100) / PLACES,
        unite: "%",
        indice: `${PLACES} places = 100 %, donc une place = 100 ÷ ${PLACES} = 5 %.`,
        explication: `${n} × 5 % = ${(n * 100) / PLACES} %.`,
      },
    ];
  }
  // 4e-3e
  const semoule = (250 * n) / 20;
  const pourcent = (r * 100) / n;
  return [
    {
      type: "pave",
      texte: `La recette : 250 g de semoule pour 20 gâteaux. Combien de grammes pour tes ${n} gâteaux ?`,
      reponse: semoule,
      unite: "g",
      indice: "Calcule d'abord pour 1 gâteau : 250 ÷ 20.",
      explication: `250 ÷ 20 = 12,5 g par gâteau ; 12,5 × ${n} = ${fr(semoule)} g.`,
    },
    {
      type: "pave",
      texte: `Après le partage, il reste ${r} gâteau${r > 1 ? "x" : ""} sur ${n}. Quel pourcentage reste-t-il ? (arrondi à l'unité)`,
      reponse: Math.round(pourcent),
      unite: "%",
      tolerance: 0.5,
      indice: `Pourcentage = ${r} ÷ ${n} × 100.`,
      explication: `${r} ÷ ${n} × 100 ≈ ${fr(Math.round(pourcent * 10) / 10)} %, soit environ ${Math.round(pourcent)} %.`,
    },
    {
      type: "qcm",
      texte: "Un mois de la lune dure environ 29,5 jours. Douze mois de la lune font environ…",
      choix: melange(["354 jours", "365 jours", "295 jours"]),
      bonne: "354 jours",
      indice: "Calcule 12 × 29,5.",
      explication: "12 × 29,5 = 354 jours, 11 de moins que notre année : l'Aïd arrive environ 11 jours plus tôt chaque année.",
    },
  ];
}

// Étoiles fixes (graine) : même ciel au serveur et au client.
const ETOILES = (() => {
  let g = 11;
  const r = () => ((g = (g * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: 55 }, () => ({ x: r() * 520, y: r() * 150, t: 0.4 + r() * 1.2, o: 0.3 + r() * 0.6 }));
})();

const COULEURS = { fond: "#06272a", carte: "#0b3a3d", bord: "#1d5a5c", or: "#f5c84b", texte: "#eef7f5", sous: "#a9cfca", ok: "#45d18a", rate: "#ff9d6b" };

/** Un gâteau : rond aux amandes ou en croissant (corne de gazelle). */
function Gateau({ x, y, forme, echelle = 1, brille = false }: { x: number; y: number; forme: number; echelle?: number; brille?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${echelle})`}>
      {brille && <circle r="17" fill={COULEURS.or} opacity="0.28" />}
      {forme === 0 ? (
        <>
          <circle r="12" fill="#e2a95a" stroke="#9c6a2c" strokeWidth="1.2" />
          <circle r="8" fill="#eebf78" />
          <circle cx="-3" cy="-2" r="1.6" fill="#fff6e0" />
          <circle cx="3" cy="1" r="1.6" fill="#fff6e0" />
          <circle cx="0" cy="4" r="1.6" fill="#fff6e0" />
        </>
      ) : (
        <>
          <path d="M-13 5 Q0 -16 13 5 Q0 -5 -13 5Z" fill="#f2d7a0" stroke="#b5894a" strokeWidth="1.2" />
          <circle cx="-4" cy="-3" r="1.2" fill="#fff" />
          <circle cx="3" cy="-4" r="1.2" fill="#fff" />
        </>
      )}
    </g>
  );
}

export default function SimulateurAidClient() {
  const [niveau, setNiveau] = useState<Niveau>("cp");
  const [poses, setPoses] = useState<boolean[]>(() => Array(PLACES).fill(false));
  const [nbFamilles, setNbFamilles] = useState(3);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [reponses, setReponses] = useState<Record<number, { val: string; etat: "ok" | "rate" | null }>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [etat, setEtat] = useState<"pret" | "partage" | "fini">("pret");
  const [p, setP] = useState(0);

  // Le nombre de familles est tiré au client (pas au serveur) : pas d'écart d'hydratation.
  useEffect(() => setNbFamilles(hasard(2, 3)), []);

  // MODE CLASSE (vidéoprojecteur) : même réglage que le cyclone et le traîneau.
  const [modeClasse, setModeClasse] = useState(false);
  useEffect(() => {
    try { setModeClasse(localStorage.getItem("eleveai-mode-classe") === "1"); } catch {}
  }, []);
  const basculerModeClasse = () =>
    setModeClasse((v) => {
      try { localStorage.setItem("eleveai-mode-classe", v ? "0" : "1"); } catch {}
      return !v;
    });

  const n = poses.filter(Boolean).length;
  const f = nbFamilles;
  const q = Math.floor(n / f);
  const r = n % f;
  const placesPosees = useMemo(() => poses.map((v, i) => (v ? i : -1)).filter((i) => i >= 0), [poses]);
  const aPartager = etat === "pret" ? 0 : q * f;

  const nouveauTour = (nv: Niveau = niveau) => {
    setNiveau(nv);
    setPoses(Array(PLACES).fill(false));
    setNbFamilles(nv === "cp" ? hasard(2, 3) : hasard(2, 5));
    setQuestions([]);
    setReponses({});
    setMessage(null);
    setEtat("pret");
    setP(0);
  };

  const basculer = (i: number) => {
    if (etat !== "pret") return;
    setPoses((t) => t.map((v, j) => (j === i ? !v : v)));
    setMessage(null);
  };

  const auHasard = () => {
    if (etat !== "pret") return;
    const k = hasard(Math.max(f + 1, 7), PLACES);
    const choisies = new Set(melange(Array.from({ length: PLACES }, (_, i) => i)).slice(0, k));
    setPoses(Array.from({ length: PLACES }, (_, i) => choisies.has(i)));
    setMessage(null);
  };

  const partager = () => {
    if (n < f) {
      setMessage(`Pose au moins ${f} gâteaux : un pour chaque boîte.`);
      return;
    }
    setQuestions(fabriquerQuestions(niveau, n, f));
    setReponses({});
    setP(0);
    setEtat("partage");
  };

  // ── Le partage : les gâteaux partent un à un dans les boîtes ─────────────
  useEffect(() => {
    if (etat !== "partage") return;
    let raf = 0;
    const duree = Math.min(9000, 700 + q * f * 380);
    const debut = performance.now();
    const pas = (now: number) => {
      const t = Math.min(1, (now - debut) / duree);
      setP(t);
      if (t < 1) raf = requestAnimationFrame(pas);
      else setEtat("fini");
    };
    raf = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(raf);
  }, [etat, q, f]);

  const verifier = (i: number, val: string) => {
    const qu = questions[i];
    let ok: boolean;
    if (qu.type === "qcm") ok = val === qu.bonne;
    else {
      const x = parseFloat(val.replace(/\s| /g, "").replace(",", "."));
      ok = Number.isFinite(x) && Math.abs(x - qu.reponse) <= (qu.tolerance ?? 0.01);
    }
    setReponses((rr) => ({ ...rr, [i]: { val, etat: ok ? "ok" : "rate" } }));
  };

  // Les boîtes, en bas du dessin.
  const largeurBoite = Math.min(92, (500 - (f - 1) * 8) / f);
  const boiteX = (b: number) => CX - (f * largeurBoite + (f - 1) * 8) / 2 + b * (largeurBoite + 8);
  const BOITE_Y = 318;
  const parLigne = Math.max(1, Math.floor((largeurBoite - 8) / 16));
  const cibleDansBoite = (b: number, k: number): [number, number] => [
    boiteX(b) + 12 + (k % parLigne) * 16,
    BOITE_Y + 34 + Math.floor(k / parLigne) * 17,
  ];
  const posGateau = (rang: number, place: number): { x: number; y: number; dansBoite: boolean } => {
    const [x0, y0] = placeXY(place);
    if (rang >= aPartager) return { x: x0, y: y0, dansBoite: false };
    const pasRang = 0.9 / Math.max(1, aPartager);
    const t = Math.max(0, Math.min(1, (p - rang * pasRang) / 0.12));
    const [x1, y1] = cibleDansBoite(rang % f, Math.floor(rang / f));
    const e = t * t * (3 - 2 * t);
    return { x: x0 + (x1 - x0) * e, y: y0 + (y1 - y0) * e - Math.sin(Math.PI * e) * 40, dansBoite: t >= 1 };
  };
  const dansChaqueBoite = etat === "pret" ? 0 : Math.min(q, Math.floor(Math.min(1, p / 0.9 + 0.001) * q));

  const t = modeClasse ? "text-lg" : "text-[15px]";

  return (
    <div className="min-h-screen text-[#eef7f5]" style={{ background: COULEURS.fond }}>
      <style>{`
        @keyframes aid-scintille { 0%,100% { opacity: var(--o); } 50% { opacity: .15; } }
        .aid-etoile { animation: aid-scintille 4s ease-in-out infinite; }
        @keyframes aid-balance { 0%,100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
        .aid-lanterne { animation: aid-balance 5s ease-in-out infinite; transform-box: fill-box; transform-origin: top center; }
        @keyframes aid-pop { from { transform: scale(.5); opacity: 0; } to { transform: none; opacity: 1; } }
        .aid-pop { animation: aid-pop .3s ease-out both; transform-box: fill-box; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) { .aid-etoile, .aid-lanterne, .aid-pop { animation: none; } }
      `}</style>

      {/* Manchette */}
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b px-4 pb-2.5 pt-3.5 sm:px-5" style={{ borderColor: COULEURS.bord }}>
        <h1 className="m-0 text-[17px] font-extrabold uppercase tracking-[0.2em]">
          Le plateau du <span style={{ color: COULEURS.or }}>partage</span>
        </h1>
        <span className="font-serif text-sm italic" style={{ color: COULEURS.sous }}>
          Pose les gâteaux de l&apos;Aïd, puis partage-les — le simulateur d&apos;eleveai.fr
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

      {/* Le niveau */}
      <nav aria-label="Choisis ton niveau" className="flex flex-wrap gap-2 px-4 pt-3 sm:px-5">
        {NIVEAUX.map((nv) => (
          <button
            key={nv.id}
            type="button"
            onClick={() => nouveauTour(nv.id)}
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
        <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: COULEURS.bord, background: "#05201f" }}>
          <p className={`mx-auto mt-2 w-fit rounded-full border px-3 py-1 text-center ${modeClasse ? "text-lg" : "text-[13px]"}`} style={{ borderColor: "rgba(245,200,75,.35)", background: "rgba(5,32,31,.9)" }}>
            {etat === "pret"
              ? n < f
                ? `👆 Clique sur le plateau pour poser des gâteaux (${n} / ${PLACES})`
                : `✅ ${n} gâteaux posés : partage-les entre les ${f} boîtes !`
              : etat === "partage"
                ? "🤲 Les gâteaux partent dans les boîtes…"
                : "⭐ Partage terminé !"}
          </p>
          <svg viewBox="0 0 520 410" style={{ maxHeight: "72vh" }} className="mx-auto block w-full select-none" role="group" aria-label="Le plateau de gâteaux et les boîtes des familles">
            {ETOILES.map((e, i) => (
              <circle key={i} className="aid-etoile" cx={e.x} cy={e.y} r={e.t} fill="#fff" style={{ ["--o" as string]: e.o, opacity: e.o, animationDelay: `${(i % 9) * 0.45}s` }} />
            ))}
            {/* Le croissant de lune : il annonce la fête */}
            <g transform="translate(468 42)">
              <circle r="20" fill="#fbe7a1" />
              <circle cx="9" cy="-6" r="18" fill="#05201f" />
            </g>
            {/* Deux lanternes */}
            {[44, 104].map((x, i) => (
              <g key={x} className="aid-lanterne" style={{ animationDelay: `${i * 1.3}s` }}>
                <line x1={x} y1="0" x2={x} y2={18 + i * 10} stroke="#c9a860" strokeWidth="1.2" />
                <path d={`M${x - 9} ${22 + i * 10} L${x + 9} ${22 + i * 10} L${x + 7} ${46 + i * 10} L${x - 7} ${46 + i * 10}Z`} fill="#f5c84b" opacity="0.9" stroke="#8a6a24" strokeWidth="1" />
                <path d={`M${x - 6} ${18 + i * 10} L${x + 6} ${18 + i * 10} L${x + 9} ${22 + i * 10} L${x - 9} ${22 + i * 10}Z`} fill="#8a6a24" />
                <circle cx={x} cy={34 + i * 10} r="4" fill="#fff6d0" opacity="0.9" />
              </g>
            ))}

            {/* Le plateau */}
            <ellipse cx={CX} cy={CY + 6} rx="132" ry="120" fill="#7a4a1c" opacity="0.55" />
            <circle cx={CX} cy={CY} r="128" fill="#c98a3c" stroke="#8a5a22" strokeWidth="3" />
            <circle cx={CX} cy={CY} r="116" fill="none" stroke="#e8b766" strokeWidth="1.5" strokeDasharray="2 5" />

            {/* Les places : un clic pose ou retire un gâteau */}
            {Array.from({ length: PLACES }, (_, i) => {
              const [x, y] = placeXY(i);
              const libre = !poses[i];
              return (
                <g
                  key={i}
                  role="button"
                  tabIndex={etat === "pret" ? 0 : -1}
                  aria-label={libre ? `Poser un gâteau, place ${i + 1}` : `Retirer le gâteau, place ${i + 1}`}
                  onClick={() => basculer(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      basculer(i);
                    }
                  }}
                  className={etat === "pret" ? "cursor-pointer outline-none" : ""}
                >
                  <circle cx={x} cy={y} r="17" fill={libre ? "#b47a32" : "#a86f2c"} stroke="#e8b766" strokeOpacity={libre ? 0.5 : 0} strokeDasharray="3 3" />
                </g>
              );
            })}

            {/* Les boîtes des familles */}
            {Array.from({ length: f }, (_, b) => (
              <g key={b}>
                <rect x={boiteX(b)} y={BOITE_Y} width={largeurBoite} height="80" rx="8" fill="#0f4a4c" stroke={COULEURS.or} strokeOpacity="0.6" />
                <text x={boiteX(b) + largeurBoite / 2} y={BOITE_Y + 17} textAnchor="middle" fontSize="15" fontWeight="800" fill={COULEURS.or}>
                  {FAMILLES[b]}
                </text>
                {etat !== "pret" && (
                  <text x={boiteX(b) + largeurBoite - 8} y={BOITE_Y + 74} textAnchor="end" fontSize="14" fontWeight="700" fill={COULEURS.sous}>
                    {dansChaqueBoite}
                  </text>
                )}
              </g>
            ))}

            {/* Les gâteaux (au-dessus de tout, pour le vol vers les boîtes) */}
            {placesPosees.map((place, rang) => {
              const { x, y, dansBoite } = posGateau(rang, place);
              const reste = etat === "fini" && rang >= aPartager;
              return (
                <g key={place} className="aid-pop" style={{ pointerEvents: "none" }}>
                  <Gateau x={x} y={y} forme={(place + Math.floor(place / COLS)) % 2} echelle={dansBoite ? 0.6 : 1} brille={reste} />
                </g>
              );
            })}
          </svg>
          <p className="px-3 pb-2 text-center text-xs" style={{ color: COULEURS.sous }}>
            Pour l&apos;Aïd el-Fitr, on prépare des gâteaux et on les partage avec la famille et les voisins.
          </p>
        </div>

        {/* ── Le pupitre (à droite) ── */}
        <aside className={`flex flex-col gap-3 ${t}`}>
          <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
            <p className="font-bold">
              🍪 Sur le plateau : <span style={{ color: COULEURS.or }}>{etat === "fini" ? r : n}</span> gâteau{(etat === "fini" ? r : n) > 1 ? "x" : ""}
              <span className="block text-sm font-normal" style={{ color: COULEURS.sous }}>
                {f} boîtes à remplir : {FAMILLES.slice(0, f).join(", ")}.
                {niveau === "6e" && " Le plateau a 20 places."}
              </span>
            </p>
            {etat === "fini" && (
              <p className="mt-2 text-sm" style={{ color: COULEURS.ok }}>
                🦎 Ti Margo : « {q} gâteau{q > 1 ? "x" : ""} par boîte{r > 0 ? `, et ${r} pour goûter !` : ", le partage tombe juste !"} »
              </p>
            )}
            {message && <p className="mt-2 text-sm" style={{ color: COULEURS.rate }}>{message}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={etat !== "pret"}
                onClick={partager}
                className="rounded-xl px-4 py-2 font-black transition disabled:opacity-40"
                style={{ background: COULEURS.or, color: COULEURS.fond }}
              >
                🤲 Partager
              </button>
              {etat === "pret" && (
                <button type="button" onClick={auHasard} className="rounded-xl border px-4 py-2 font-bold" style={{ borderColor: COULEURS.bord }}>
                  🎲 Au hasard
                </button>
              )}
              <button type="button" onClick={() => nouveauTour()} className="rounded-xl border px-4 py-2 font-bold" style={{ borderColor: COULEURS.bord }}>
                ↺ Nouveau plateau
              </button>
            </div>
          </div>

          {/* Les questions */}
          {questions.length > 0 ? (
            <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
              <p className="font-bold" style={{ color: COULEURS.or }}>🌙 À toi de calculer</p>
              <p className="text-sm" style={{ color: COULEURS.sous }}>Le partage sur le plateau t&apos;aide à vérifier.</p>
              <ol className="mt-3 space-y-4">
                {questions.map((qu, i) => {
                  const rep = reponses[i];
                  return (
                    <li key={i}>
                      <p className="font-semibold">{i + 1}. {qu.texte}</p>
                      {qu.type === "qcm" ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {qu.choix.map((c) => {
                            const choisi = rep?.val === c;
                            return (
                              <button
                                key={c}
                                type="button"
                                onClick={() => verifier(i, c)}
                                className="rounded-xl border px-3.5 py-2 font-bold transition"
                                style={{
                                  borderColor: choisi ? (rep?.etat === "ok" ? COULEURS.ok : COULEURS.rate) : COULEURS.bord,
                                  background: choisi ? (rep?.etat === "ok" ? "rgba(69,209,138,.15)" : "rgba(255,157,107,.12)") : COULEURS.fond,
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
                            className="w-32 rounded-lg border px-3 py-2 text-[#eef7f5]"
                            style={{ borderColor: COULEURS.bord, background: COULEURS.fond }}
                          />
                          <span style={{ color: COULEURS.sous }}>{qu.unite}</span>
                          <button type="submit" className="rounded-xl px-3.5 py-2 font-black" style={{ background: COULEURS.or, color: COULEURS.fond }}>
                            Vérifier
                          </button>
                        </form>
                      )}
                      {rep?.etat === "ok" && <p className="mt-1.5 text-sm" style={{ color: COULEURS.ok }}>✅ Bravo ! {qu.explication}</p>}
                      {rep?.etat === "rate" && <p className="mt-1.5 text-sm" style={{ color: COULEURS.rate }}>Pas encore. Indice : {qu.indice}</p>}
                    </li>
                  );
                })}
              </ol>
            </div>
          ) : (
            <div className="rounded-2xl border p-4 text-sm" style={{ borderColor: COULEURS.bord, background: COULEURS.carte, color: COULEURS.sous }}>
              🌙 Les questions arrivent ici dès que tu partages les gâteaux.
            </div>
          )}

          <Link href="/fetes/aid-el-fitr" className="self-start rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
            🌙 Les défis de l&apos;Aïd el-Fitr →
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

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t px-5 py-2.5 text-[11.5px]" style={{ borderColor: COULEURS.bord, color: COULEURS.sous }}>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 flex-none rounded-full" style={{ background: COULEURS.or }} />
          L&apos;Aïd el-Fitr marque la fin du mois de ramadan : une fête de partage. Les familles du jeu sont inventées.
        </span>
        <span className="ml-auto font-mono">
          Un jeu du <b style={{ color: COULEURS.or }}>Journal d&apos;EleveAI</b> 🦎
        </span>
      </footer>
    </div>
  );
}
