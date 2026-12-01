// « Une notion par jour avec Ti Margo » — le prototype du 28/11/2026.
//
// Idée reprise de Yangcong (Chine) et i-Scream (Corée) : chaque jour, UNE seule
// micro-compétence, en trois pas courts : 1) la vidéo paysage (apprendre),
// 2) le coach (s'entraîner), 3) le short de la même micro (le défi, qui finit
// par une question). Voir docs/adapter-modeles-chine-coree.md.
//
// Rien de neuf à produire : tout vient du registre R2 (`videos-r2.json`), dont
// chaque ligne connaît déjà l'adresse du coach de sa micro. Une micro entre dans
// la liste du jour seulement si elle a sa paysage ET son short.
//
// ⛔ Côté SERVEUR seulement (le registre pèse ~160 Ko) : la page n'envoie au
// navigateur que la liste de la classe demandée.
import { toutesLesVideos, urlR2, type VideoR2 } from "@/lib/videos/r2";
import { aujourdhuiALaReunion, dateDeLaCle, indexDuJour, type ClasseDuJour } from "./notion-du-jour-regle";

// La règle du jour (classes, date, rotation) vit dans un petit module sans
// registre, partagé avec le navigateur : lib/notion-du-jour-regle.ts.
export {
  CLASSES_DU_JOUR,
  estClasseDuJour,
  classeDuJourDepuis,
  libelleClasseDuJour,
  type ClasseDuJour,
} from "./notion-du-jour-regle";

export type NotionDuJour = {
  microId: string;
  /** « L'horloge avance : quelle heure est-il vraiment ? » */
  accroche: string;
  /** « Défi sur l'heure », ou vide si le titre n'en dit rien. */
  theme: string;
  paysage: string;
  short: string;
  vignette: string | null;
  coach: string;
  /** Un dessin animé (Ti Margo, Idriss) plutôt qu'une vidéo Manim. */
  dessinAnime: boolean;
};

/** « Accroche — Thème — épisode 5 · Maths CP » → accroche et thème. */
function decouperTitre(titre: string): { accroche: string; theme: string } {
  const morceaux = titre
    .split(/\s+—\s+/)
    .map((m) => m.trim())
    .filter((m) => m && !/^épisode\s/i.test(m) && !/·\s*Maths/i.test(m) && !/#Shorts/i.test(m));
  const accroche = (morceaux[0] ?? titre).replace(/\s*·\s*Maths.*$/i, "").trim();
  // « les stats ! » → espace insécable avant ! ? ; : (règle du site, 29/11).
  const fine = (t: string) => t.replace(/ ([!?;:])/g, " $1");
  return { accroche: fine(accroche), theme: fine(morceaux[1] ?? "") };
}

/**
 * Le chapitre que le prof traite en classe : pendant ces dates, la notion du jour
 * de la classe ne tourne QUE sur ces notions du coach, dans l'ordre, la première
 * le jour `du`. Hors de ces dates, la rotation normale reprend.
 * 29/11/2026, Frédéric : « pour mes 4e je vais commencer par probabilités demain,
 * on pourrait en tenir compte ». Fin supposée : le vendredi avant les vacances.
 */
const CHAPITRES_EN_CLASSE: { classe: ClasseDuJour; notions: string[]; du: string; au: string }[] = [
  { classe: "4e", notions: ["proba_experience", "proba_frequence"], du: "2026-11-30", au: "2026-12-18" },
];

/** Le chapitre en classe à cette date, s'il y en a un. */
function chapitreEnClasse(classe: ClasseDuJour, jour: Date) {
  const j = new Date(jour.getFullYear(), jour.getMonth(), jour.getDate()).getTime();
  return CHAPITRES_EN_CLASSE.find((c) => {
    const du = dateDeLaCle(c.du);
    const au = dateDeLaCle(c.au);
    return c.classe === classe && du && au && j >= du.getTime() && j <= au.getTime();
  });
}

/**
 * Les micros de la classe, dans l'ordre des séries (chemin du fichier).
 * Pendant un chapitre en classe, seulement ses micros, tournées pour que la 1re
 * tombe le jour `du` (la page et son navigateur gardent la même règle du jour).
 */
export function notionsDeLaClasse(classe: ClasseDuJour, jour: Date = aujourdhuiALaReunion()): NotionDuJour[] {
  const toutes = toutesLesNotionsDeLaClasse(classe);
  const ch = chapitreEnClasse(classe, jour);
  if (!ch) return dessinsAnimesDAbord(classe, toutes);
  const du = dateDeLaCle(ch.du)!;
  const siennes = toutes.filter((n) => ch.notions.some((no) => n.coach.includes(`notion=${no}&`) || n.coach.endsWith(`notion=${no}`)));
  if (!siennes.length) return toutes;
  const k = indexDuJour(du, siennes.length);
  const tournee = new Array<NotionDuJour>(siennes.length);
  siennes.forEach((n, i) => (tournee[(k + i) % siennes.length] = n));
  return tournee;
}

/**
 * Du CP à la 6e, la notion du jour est un DESSIN ANIMÉ dès que la classe en a
 * assez. 29/11/2026, Frédéric : « pour le primaire ce serait bien d'avoir un
 * dessin animé en paysage, car ça le sera du CP jusqu'en 6e ». La liste s'allonge
 * seule à chaque dessin animé branché ; sous le seuil, toutes les vidéos restent.
 */
const CLASSES_DESSIN_ANIME: readonly ClasseDuJour[] = ["cp", "ce1", "ce2", "cm1", "cm2", "6e"];
// 4 : les suites CM1 et CM2 en dessin animé font 4 micros chacune (« on branchera quand suites CM1 et CM2 seront finies », 29/11).
const SEUIL_DESSINS_ANIMES = 4;

function dessinsAnimesDAbord(classe: ClasseDuJour, toutes: NotionDuJour[]): NotionDuJour[] {
  if (!CLASSES_DESSIN_ANIME.includes(classe)) return toutes;
  const dessins = toutes.filter((n) => n.dessinAnime);
  return dessins.length >= SEUIL_DESSINS_ANIMES ? dessins : toutes;
}

function toutesLesNotionsDeLaClasse(classe: ClasseDuJour): NotionDuJour[] {
  const parMicro = new Map<string, { paysage?: VideoR2; short?: VideoR2 }>();
  for (const v of toutesLesVideos()) {
    if (!v.coach) continue;
    const q = new URLSearchParams(v.coach.split("?")[1] ?? "");
    const micro = q.get("microId");
    if (q.get("classe") !== classe || !micro) continue;
    const p = parMicro.get(micro) ?? {};
    // Une micro peut avoir deux paysages ou deux shorts : on garde le premier
    // dans l'ordre des fichiers, pour que la page soit stable d'un jour à l'autre.
    const cle = v.short ? "short" : "paysage";
    if (!p[cle] || v.fichier < p[cle]!.fichier) p[cle] = v;
    parMicro.set(micro, p);
  }
  const liste: (NotionDuJour & { tri: string })[] = [];
  for (const [microId, { paysage, short }] of parMicro) {
    if (!paysage || !short || !paysage.coach) continue;
    const { accroche, theme } = decouperTitre(paysage.titre);
    liste.push({
      microId,
      accroche,
      theme,
      paysage: paysage.id,
      short: short.id,
      vignette: paysage.vignette ? urlR2(paysage.vignette) : paysage.poster ? urlR2(paysage.poster) : null,
      // Le coach en mode simple, comme partout pour les élèves.
      coach: paysage.coach.includes("display=") ? paysage.coach : `${paysage.coach}&display=simple`,
      // Les dessins animés (Ti Margo, Idriss) sont rendus en « …-paysage.mp4 » ;
      // les vidéos Manim, sans ce suffixe.
      dessinAnime: /-paysage\.mp4$/.test(paysage.fichier),
      tri: paysage.fichier,
    });
  }
  return liste.sort((a, b) => a.tri.localeCompare(b.tri)).map(({ tri: _tri, ...n }) => n);
}

/** La notion du jour de la classe pour la date donnée (même règle que la page). */
export function notionDuJour(classe: ClasseDuJour, jour: Date, decalage = 0): NotionDuJour | null {
  const liste = notionsDeLaClasse(classe, jour);
  const i = indexDuJour(jour, liste.length, decalage);
  return i < 0 ? null : liste[i];
}
