// « Une notion par jour » : LA RÈGLE DU JOUR, sans le registre R2 (29/11/2026).
//
// Ce petit module ne dépend de rien : le navigateur (page /notion-du-jour,
// tableau de bord de l'élève) et le serveur (route /api/notion-du-jour, bilan
// du dimanche des parents) calculent la notion du jour avec LA MÊME règle.
// La liste des notions, elle, reste côté serveur : lib/notion-du-jour.ts.

export const CLASSES_DU_JOUR = [
  { id: "cp", label: "CP" },
  { id: "ce1", label: "CE1" },
  { id: "ce2", label: "CE2" },
  { id: "cm1", label: "CM1" },
  { id: "cm2", label: "CM2" },
  { id: "6e", label: "6e" },
  { id: "5e", label: "5e" },
  { id: "4e", label: "4e" },
  { id: "3e", label: "3e" },
  // 28/11, Frédéric : « les classes doivent aller jusqu'à la terminale ».
  { id: "seconde", label: "2de" },
  { id: "premiere", label: "1re" },
  { id: "premiere-spe", label: "1re spé" },
  { id: "terminale-spe", label: "Tle spé" },
  { id: "stmg", label: "STMG" },
] as const;

export type ClasseDuJour = (typeof CLASSES_DU_JOUR)[number]["id"];

export const estClasseDuJour = (c: string | null | undefined): c is ClasseDuJour =>
  CLASSES_DU_JOUR.some((x) => x.id === c);

export const libelleClasseDuJour = (c: string | null | undefined) =>
  CLASSES_DU_JOUR.find((x) => x.id === c)?.label ?? null;

/** Le premier jour de la rotation : la rentrée 2026. La notion du jour avance
 *  d'une micro chaque jour, dans l'ordre des séries. */
export const DEPART = new Date(2026, 8, 1);

/** « 2026-11-29 », d'après la date LOCALE de l'objet Date. */
export const cleDuJour = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** « 2026-11-29 » → Date locale à minuit, ou null si la clé est mal formée. */
export function dateDeLaCle(cle: string | null | undefined): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cle ?? "");
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return cleDuJour(d) === cle ? d : null;
}

/** La place de la notion du jour dans la liste de la classe (`total` notions). */
export function indexDuJour(jour: Date, total: number, decalage = 0): number {
  if (total <= 0) return -1;
  const debut = new Date(jour.getFullYear(), jour.getMonth(), jour.getDate());
  const n = Math.round((debut.getTime() - DEPART.getTime()) / 86_400_000);
  return (((n + decalage) % total) + total) % total;
}

/** Les 7 jours de la semaine de `jour`, du lundi au dimanche. */
export function joursDeLaSemaine(jour: Date): Date[] {
  const lundi = new Date(jour.getFullYear(), jour.getMonth(), jour.getDate());
  lundi.setDate(lundi.getDate() - ((lundi.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, k) => {
    const d = new Date(lundi);
    d.setDate(lundi.getDate() + k);
    return d;
  });
}

/** La date du jour À LA RÉUNION (le serveur tourne en UTC), à minuit local. */
export function aujourdhuiALaReunion(maintenant = new Date()): Date {
  const cle = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Indian/Reunion",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(maintenant);
  return dateDeLaCle(cle) ?? new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate());
}

/**
 * La classe d'un compte (« 6e », « 6C », « CM1 », « 2nde », « 1re spé »,
 * « Tle STMG »…) → la classe de la notion du jour, ou null si on ne sait pas.
 * Jamais une classe inventée : dans le doute, l'élève choisit lui-même.
 */
export function classeDuJourDepuis(classe: string | null | undefined): ClasseDuJour | null {
  if (!classe) return null;
  if (estClasseDuJour(classe)) return classe;
  const v = String(classe)
    .trim()
    .toUpperCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[._°·\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!v) return null;
  if (/STMG/.test(v)) return "stmg";
  for (const n of ["CM2", "CM1", "CE2", "CE1", "CP"] as const) if (v.startsWith(n)) return n.toLowerCase() as ClasseDuJour;
  if (/^(2NDE|2DE|2E?ME? ?GT|SECONDE)/.test(v)) return "seconde";
  if (/^(1ERE|1RE|1E\b|PREMIERE)/.test(v)) return /SPE/.test(v) ? "premiere-spe" : "premiere";
  if (/^(TERM|TLE|TERMINALE|T\b)/.test(v)) return "terminale-spe";
  const mots: Record<string, ClasseDuJour> = { SIXIEME: "6e", CINQUIEME: "5e", QUATRIEME: "4e", TROISIEME: "3e" };
  for (const [mot, n] of Object.entries(mots)) if (v.startsWith(mot)) return n;
  const college = v.match(/^([3-6])/);
  if (college) return `${college[1]}e` as ClasseDuJour;
  return null;
}
