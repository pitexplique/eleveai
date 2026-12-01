// Correcteurs des gabarits des 8 micros pauvres (01/12/2026). Ils relisent le TEXTE servi :
// la fonction écrite, les valeurs données, le programme Python (exécuté par un petit
// interpréteur), puis refont le calcul. Aucune valeur du gabarit n'est reprise.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { compiler, deriveeNum, lireFonction, nue, proche, seulChoix, val } from "../../../lycee-correcteurs-commun";

type Q = TutorGeneratedQuestionV4;
const NB = ["aucune solution", "exactement une solution", "exactement deux solutions", "exactement trois solutions"];
const segments = (t: string) => t.split("$").filter((_, i) => i % 2 === 1);
const ent = (s: string) => Number(s);
const num = (s: string) => Number(String(s).replace(/\$/g, "").replace(/\s/g, "").replace(",", "."));
function lu(t: string, re: RegExp): RegExpMatchArray {
  const m = t.match(re);
  if (!m) throw new Error(`illisible (${re.source.slice(0, 40)}) : ${t.slice(0, 120)}`);
  return m;
}
const nombreDeSolutions = (q: Q, n: number) => seulChoix(q, (c) => c === NB[n]);
const court = (q: Q, v: number, tol = 1e-9) => (proche(num(q.expected[0]), v, tol) ? [] : [`attendu ${q.expected[0]}, recalculé ${v}`]);

/** Une racine par dichotomie sur [-10 ; 10] (fonction croissante supposée, vérifiée). */
function racine(f: (x: number) => number) {
  let lo = -10, hi = 10;
  if (!(f(lo) < 0 && f(hi) > 0)) throw new Error("pas de changement de signe sur [-10 ; 10]");
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (f(m) < 0) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}
/** Nombre de solutions de f(x) = 0 sur [a ; b], par changements de signe sur une grille fine. */
function compteRacines(f: (x: number) => number, a: number, b: number, pas = 1e-3) {
  let n = 0;
  let prec = f(a);
  for (let x = a + pas; x <= b; x += pas) {
    const v = f(x);
    if (v === 0 || prec * v < 0) n++;
    prec = v;
  }
  return n;
}
/** Un intervalle écrit ]a ; b[, [a ; +∞[… devient un test d'appartenance. */
function intervalle(c: string): (x: number) => boolean {
  const s = c.replace(/\$/g, "").trim();
  const m = lu(s, /^([\[\]])\s*(.+?)\s*\\,;\s*(.+?)\s*([\[\]])$/);
  const borne = (b: string) => (b === "-\\infty" ? -Infinity : b === "+\\infty" ? Infinity : val(b));
  const [g, d] = [borne(m[2]), borne(m[3])];
  const gFerme = m[1] === "[", dFerme = m[4] === "]";
  return (x) => (gFerme ? x >= g : x > g) && (dFerme ? x <= d : x < d);
}
const memeEnsemble = (c: string, vrai: (x: number) => boolean, tests: number[]) => {
  const dans = intervalle(c);
  return tests.every((x) => dans(x) === vrai(x));
};

/* ───── un interpréteur des petits programmes Python des énoncés ───── */

function python(t: string): number[] {
  const code = lu(t, /```python\n([\s\S]*?)\n```/)[1].split("\n").filter((l) => l.trim() && !/^import /.test(l.trim()));
  const env: Record<string, number> = {};
  const sortie: number[] = [];
  const expr = (e: string) => {
    const noms = Object.keys(env);
    // eslint-disable-next-line no-new-func
    return Number(new Function(...noms, `return (${e.replace(/\band\b/g, "&&").replace(/\bor\b/g, "||")});`)(...noms.map((k) => env[k])));
  };
  const indent = (l: string) => l.length - l.trimStart().length;
  function bloc(debut: number, fin: number) {
    let i = debut;
    while (i < fin) {
      const l = code[i].trim();
      const niv = indent(code[i]);
      let j = i + 1;
      while (j < fin && indent(code[j]) > niv) j++;
      let m: RegExpMatchArray | null;
      if ((m = l.match(/^while (.+):$/))) {
        let garde = 0;
        while (expr(m[1])) {
          bloc(i + 1, j);
          if (++garde > 100000) throw new Error("boucle infinie");
        }
      } else if ((m = l.match(/^for (\w+) in range\((.+)\):$/))) {
        const args = m[2].split(",").map((x) => expr(x));
        const [a, b] = args.length === 1 ? [0, args[0]] : [args[0], args[1]];
        for (let k = a; k < b; k++) {
          env[m[1]] = k;
          bloc(i + 1, j);
        }
      } else if ((m = l.match(/^print\((.+)\)$/))) {
        sortie.push(expr(m[1]));
      } else if ((m = l.match(/^(\w+) = (.+)$/))) {
        env[m[1]] = expr(m[2]);
      } else throw new Error(`ligne Python non prise en charge : ${l}`);
      i = j;
    }
  }
  bloc(0, code.length);
  return sortie;
}
const affiche = (q: Q) => {
  const s = python(q.text);
  if (s.length !== 1) throw new Error(`${s.length} affichage(s)`);
  return court(q, s[0], 1e-9);
};
/** La valeur d'une proposition « 0,25 », « $\dfrac{1}{6}$ ». */
const valeurChoix = (c: string) => (/\\dfrac|\\frac/.test(c) ? val(c.replace(/\$/g, "")) : num(c));

/* ───── limites : on évalue l'expression de plus en plus près du point ───── */

function limite(q: Q): string[] {
  const seg = segments(q.text).find((s) => s.includes("\\lim"))!;
  const m = lu(seg, /\\lim\\limits_\{x \\to (.+?)\} (.+)$/);
  const e = compiler(m[2].replace(/\\left\[/g, "(").replace(/\\right\]/g, ")"));
  const f = (x: number) => e({ x });
  const [x1, x2] = m[1] === "+\\infty" ? [1e5, 1e10] : [1e-5, 1e-10];
  const [v1, v2] = [f(x1), f(x2)];
  const infini = Math.abs(v2 - v1) > 1;
  return seulChoix(q, (c) => {
    const s = c.replace(/\$/g, "").trim();
    if (s === "+\\infty") return infini && v2 > v1;
    if (s === "-\\infty") return infini && v2 < v1;
    return !infini && proche(val(s), v2, 1e-4);
  });
}

/* ───── minimum de f sur ]0 ; +∞[ ───── */

function minimum(t: string) {
  const { f } = lireFonction(t);
  let best = Infinity, xb = 0;
  for (let x = 0.01; x <= 60; x += 0.001) {
    const v = f(x);
    if (v < best) { best = v; xb = x; }
  }
  return { x: xb, v: best };
}

export const CORRECTEURS: CorrecteursMaths = {
  /* tvi_unicite */
  tle_r_tvi_unicite_tpl_1: (q) => {
    const m = lu(q.text, /strictement (croissante|décroissante) sur \$\[(-?\d+)\\,;(-?\d+)\]\$, avec \$f\((-?\d+)\) = (-?\d+)\$ et \$f\((-?\d+)\) = (-?\d+)\$.*\$f\(x\) = (-?\d+)\$/);
    const [fa, fb, k] = [ent(m[5]), ent(m[7]), ent(m[8])];
    if ((m[1] === "croissante") !== fa < fb) return ["images incompatibles avec le sens de variation"];
    if (m[4] !== m[2] || m[6] !== m[3]) return ["les images ne sont pas celles des bornes"];
    return nombreDeSolutions(q, Math.min(fa, fb) <= k && k <= Math.max(fa, fb) ? 1 : 0);
  },
  tle_r_tvi_unicite_tpl_2: (q) => {
    const { f } = lireFonction(q.text);
    const k = ent(lu(q.text, /l'équation \$f\(x\) = (-?\d+)\$/)[1]);
    return nombreDeSolutions(q, compteRacines((x) => f(x) - k, -30, 30, 1e-2));
  },
  tle_r_tvi_unicite_tpl_3: (q) => {
    const m = lu(q.text, /\$\[(-?\d+)\\,;(-?\d+)\]\$, strictement (\S+) sur \$\[(-?\d+)\\,;(-?\d+)\]\$ et strictement (\S+) sur \$\[(-?\d+)\\,;(-?\d+)\]\$\. On a \$f\((-?\d+)\) = (-?\d+)\$, \$f\((-?\d+)\) = (-?\d+)\$ et \$f\((-?\d+)\) = (-?\d+)\$.*\$f\(x\) = (-?\d+)\$/);
    const [u, e, w, k] = [ent(m[10]), ent(m[12]), ent(m[14]), ent(m[15])];
    const sens = (s: string, d: number, a: number) => (s === "croissante" ? d < a : d > a);
    if (!sens(m[3], u, e) || !sens(m[6], e, w)) return ["images incompatibles avec les sens de variation"];
    const dans = (x: number, y: number) => Number(Math.min(x, y) <= k && k <= Math.max(x, y));
    return nombreDeSolutions(q, dans(u, e) + dans(e, w) - Number(k === e));
  },
  tle_r_tvi_unicite_tpl_4: (q) => {
    const { f } = lireFonction(q.text);
    const r = racine(f);
    return seulChoix(q, (c) => {
      const dans = intervalle(c);
      return dans(r);
    });
  },
  /* tvi_rediger */
  tle_r_tvi_rediger_tpl_1: (q) => {
    const cite = lu(q.text, /« (.*) Donc/)[1];
    const m = lu(cite, /\$f\((-?\d+)\) = (-?\d+)\$.*\$f\((-?\d+)\) = (-?\d+)\$/);
    const k = ent(lu(q.text, /Donc l'équation \$f\(x\) = (-?\d+)\$/)[1]);
    const [fa, fb] = [ent(m[2]), ent(m[4])];
    if (!(Math.min(fa, fb) < k && k < Math.max(fa, fb))) return ["la conclusion est fausse : k n'est pas entre les images"];
    const manque = [!/continue/.test(cite) && "la continuité", !/strictement/.test(cite) && "la stricte monotonie", !/compris entre/.test(cite) && "que $"].filter(Boolean) as string[];
    if (manque.length !== 1) return [`${manque.length} argument(s) manquant(s)`];
    return seulChoix(q, (c) => c.startsWith(manque[0]));
  },
  tle_r_tvi_rediger_tpl_2: (q) => {
    const { f } = lireFonction(q.text);
    const b = ent(lu(q.text, /Que vaut \$f\((-?\d+)\)\$/)[1]);
    return court(q, f(b));
  },
  tle_r_tvi_rediger_tpl_3: (q) => {
    const seg = segments(q.text).find((s) => / = 0$/.test(s))!;
    const e = compiler(seg.replace(/ = 0$/, ""));
    const r = racine((x) => e({ x }));
    return seulChoix(q, (c) => {
      const [g, , d] = c.replace(/\$/g, "").split(" < ");
      return val(g) < r && r < val(d);
    });
  },
  tle_r_tvi_rediger_tpl_4: (q) => {
    // Le premier « f(x) = » de l'énoncé est l'équation f(x) = 0 : on prend la définition.
    const def = segments(q.text).find((s) => /^f\(x\) = /.test(s) && s !== "f(x) = 0")!;
    const e = compiler(def.replace(/^f\(x\) = /, ""));
    const f = (x: number) => e({ x });
    const xs = [-3, -1.2, -0.4, 0, 0.5, 1.7, 3];
    return seulChoix(q, (c) => {
      const m = c.match(/^\$f'\(x\) = (.+?)(?: ([<>]) 0)?\$(?: pour tout réel \$x\$)?, donc \$f\$ est strictement (croissante|décroissante)$/);
      if (!m) return false;
      const d = compiler(m[1]);
      if (!xs.every((x) => proche(d({ x }), deriveeNum(f, x), 1e-4))) return false;
      if (!m[2]) return false; // le signe n'est pas justifié
      const signeOk = xs.every((x) => (m[2] === ">" ? d({ x }) > 0 : d({ x }) < 0));
      return signeOk && (m[2] === ">") === (m[3] === "croissante");
    });
  },
  /* ln_definition */
  tle_r_ln_definition_tpl_1: (q) => {
    const k = ent(lu(q.text, /\\mathrm\{e\}\^\{x\} = (\d+)\$/)[1]);
    return seulChoix(q, (c) => proche(Math.exp(val(nue(c))), k, 1e-9));
  },
  tle_r_ln_definition_tpl_2: (q) => court(q, val(segments(q.text)[0])),
  tle_r_ln_definition_tpl_3: (q) => {
    const arg = lu(q.text, /\\ln\((.+?)\)\$/)[1];
    const g = compiler(arg);
    const [g0, g1] = [g({ x: 0 }), g({ x: 1 })];
    const r = -g0 / (g1 - g0);
    const tests = [r - 50, r - 1, r - 0.5, r, r + 0.5, r + 1, r + 50, 0, -r];
    return seulChoix(q, (c) => memeEnsemble(c, (x) => g({ x }) > 0, tests));
  },
  tle_r_ln_definition_tpl_4: (q) => {
    const v = Math.log(val(lu(q.text, /\$\\ln\((.+)\)\$/)[1]));
    const juste = Math.abs(v) < 1e-12 ? "nul" : v < 0 ? "strictement négatif" : "strictement positif";
    return seulChoix(q, (c) => c === juste);
  },
  tle_r_ln_definition_tpl_5: (q) =>
    seulChoix(q, (c) => {
      const s = c.replace(/\$/g, "");
      const op = lu(s, / ([<>=]) /)[1];
      const [g, d] = s.split(` ${op} `).map((x) => val(x));
      return op === "<" ? g < d : op === ">" ? g > d : proche(g, d, 1e-12);
    }),
  /* ln_limite */
  tle_r_ln_limite_tpl_1: limite,
  tle_r_ln_limite_tpl_2: limite,
  tle_r_ln_limite_tpl_3: limite,
  tle_r_ln_limite_tpl_4: limite,
  /* ln_defi */
  tle_r_ln_defi_tpl_1: (q) => court(q, minimum(q.text).x, 2e-3),
  tle_r_ln_defi_tpl_2: (q) => {
    const { v } = minimum(q.text);
    return seulChoix(q, (c) => proche(val(nue(c)), v, 1e-4));
  },
  tle_r_ln_defi_tpl_3: (q) => {
    const m = lu(q.text, /\$\\ln\((.+?)\) = \\ln\((.+?)\)\$/);
    const [g, h] = [compiler(m[1]), compiler(m[2])];
    const d = (x: number) => g({ x }) - h({ x });
    const s = -d(0) / (d(1) - d(0));
    const valide = g({ x: s }) > 0 && h({ x: s }) > 0;
    return seulChoix(q, (c) => (c === "aucune solution" ? !valide : valide && proche(val(nue(c)), s, 1e-9)));
  },
  tle_r_ln_defi_tpl_4: (q) => {
    const m = lu(q.text, /\\ln\(x\) ([<>]) (-?\d+)\$/);
    const k = ent(m[2]);
    const vrai = (x: number) => x > 0 && (m[1] === "<" ? Math.log(x) < k : Math.log(x) > k);
    const E = Math.exp(k);
    // Pas de test en e^k pile : ln(e^3) vaut 3,0000000000000004 en flottant (aucune proposition n'est fermée).
    const tests = [-1, 1e-3, E / 2, E * 0.999, E * 1.001, E * 2, k, k + 0.5, 50, 1e4];
    return seulChoix(q, (c) => memeEnsemble(c, vrai, tests));
  },
  /* python_simulation_proba */
  tle_r_python_simulation_proba_tpl_1: (q) => {
    const m = lu(q.text, /if x ([<>]) ([\d.]+):\n\s+print\("(\S+)"\)/);
    const oui = lu(q.text, /affiche « (\S+) »/)[1];
    if (oui !== m[3]) return ["l'issue demandée n'est pas celle de la condition"];
    const p = m[1] === "<" ? Number(m[2]) : 1 - Number(m[2]);
    return seulChoix(q, (c) => proche(valeurChoix(c), p, 1e-9));
  },
  tle_r_python_simulation_proba_tpl_2: (q) => {
    const n = ent(lu(q.text, /randint\(1, (\d+)\)/)[1]);
    const cond = lu(q.text, /if (.+):/)[1].replace(/(?<![<>=!])==(?!=)/g, "===");
    // eslint-disable-next-line no-new-func
    const test = new Function("d", `return ${cond};`) as (d: number) => boolean;
    let nb = 0;
    for (let d = 1; d <= n; d++) nb += Number(test(d));
    return seulChoix(q, (c) => proche(valeurChoix(c), nb / n, 1e-9));
  },
  tle_r_python_simulation_proba_tpl_3: (q) => {
    const N = ent(lu(q.text, /range\((\d+)\)/)[1]);
    const p = Number(lu(q.text, /random\(\) < ([\d.]+)/)[1]);
    return court(q, N * p, 1e-9);
  },
  tle_r_python_simulation_proba_tpl_4: (q) => {
    const m = lu(q.text, /if a \+ b (==|>=) (\d+):/);
    const s = ent(m[2]);
    let nb = 0;
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) nb += Number(m[1] === "==" ? a + b === s : a + b >= s);
    return seulChoix(q, (c) => proche(valeurChoix(c), nb / 36, 1e-9));
  },
  /* python_defi : le programme est exécuté */
  tle_r_python_defi_tpl_1: affiche,
  tle_r_python_defi_tpl_2: affiche,
  tle_r_python_defi_tpl_3: affiche,
  tle_r_python_defi_tpl_4: affiche,
  /* equadiff_reconnaitre */
  tle_r_equadiff_reconnaitre_tpl_1: (q) => seulChoix(q, (c) => c.includes("y'")),
  tle_r_equadiff_reconnaitre_tpl_2: (q) => {
    const seg = segments(q.text).find((s) => s.includes("y'") && !s.includes("ay"))!;
    const [gS, dS] = seg.split(" = ");
    const g = compiler(gS.replace(/y'/g, "P").replace(/y/g, "R"));
    const g0 = g({ P: 0, R: 0 });
    const cP = g({ P: 1, R: 0 }) - g0, cR = g({ P: 0, R: 1 }) - g0;
    const a = -cR / cP, b = (val(dS) - g0) / cP;
    return seulChoix(q, (c) => {
      const m = c.match(/^\$a = (-?\d+)\$ et \$b = (-?\d+)\$$/);
      return !!m && proche(ent(m[1]), a, 1e-9) && proche(ent(m[2]), b, 1e-9);
    });
  },
  tle_r_equadiff_reconnaitre_tpl_3: (q) => {
    const a = ent(lu(q.text, /\$y' = (-?\d+)y\$/)[1]);
    return seulChoix(q, (c) => {
      const e = compiler(nue(c));
      const f = (x: number) => e({ x });
      return [-0.4, 0, 0.3, 0.7].every((x) => Math.abs(deriveeNum(f, x) - a * f(x)) < 1e-4 * (1 + Math.abs(a * f(x))));
    });
  },
  tle_r_equadiff_reconnaitre_tpl_4: (q) => {
    const g = compiler(lu(q.text, /\$y' = (.+?)\$/)[1]);
    return seulChoix(q, (c) => proche(g({ y: val(nue(c)) }), 0, 1e-9));
  },
};
