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
import { indexDuJour, type ClasseDuJour } from "./notion-du-jour-regle";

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

/** Les micros de la classe, dans l'ordre des séries (chemin du fichier). */
export function notionsDeLaClasse(classe: ClasseDuJour): NotionDuJour[] {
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
  const liste = notionsDeLaClasse(classe);
  const i = indexDuJour(jour, liste.length, decalage);
  return i < 0 ? null : liste[i];
}
