// lib/videos/galerie.ts — ce que montre la vidéothèque, écrit UNE fois (22/12/2026).
// Lu par /video (la galerie), /video/classe/<classe> (une page par classe, pour Google)
// et app/sitemap.ts : les trois doivent montrer les mêmes vidéos.
// ⛔ Côté SERVEUR seulement (la table des vidéos pèse lourd).
import { toutesLesVideos, urlR2, type VideoR2 } from "./r2";

/** Dossier de manim/sorties → libellé court (pastille) et nom complet (titre de page). */
export const CLASSES_VIDEO: { dossier: string; court: string; long: string }[] = [
  { dossier: "ps", court: "PS", long: "petite section" },
  { dossier: "ms", court: "MS", long: "moyenne section" },
  { dossier: "gs", court: "GS", long: "grande section" },
  { dossier: "cp", court: "CP", long: "CP" },
  { dossier: "ce1", court: "CE1", long: "CE1" },
  { dossier: "ce2", court: "CE2", long: "CE2" },
  { dossier: "cm1", court: "CM1", long: "CM1" },
  { dossier: "cm2", court: "CM2", long: "CM2" },
  { dossier: "6e", court: "6e", long: "6e" },
  { dossier: "5e", court: "5e", long: "5e" },
  { dossier: "4e", court: "4e", long: "4e" },
  { dossier: "3e", court: "3e", long: "3e" },
  { dossier: "seconde", court: "2de", long: "seconde" },
  { dossier: "premiere", court: "1re spé", long: "première spécialité maths" },
  { dossier: "premiere-commun", court: "1re commun", long: "première (tronc commun)" },
  { dossier: "stmg", court: "STMG", long: "STMG (première et terminale)" },
  { dossier: "terminale", court: "Tle", long: "terminale spécialité maths" },
];

/** « #Shorts » est un mot-clé pour YouTube : il n'a rien à faire à l'écran du site. */
export const titrePropre = (titre: string) => titre.replace(/\s*#Shorts\s*$/i, "");

// Les dessins animés Ti Margo se rangent par numéro d'ÉPISODE (dossier « ti-margo/12-ps-ajout »),
// pas par ordre alphabétique de l'id : en PS, l'épisode 12 (« ajout ») sortait avant
// l'épisode 1 (« voir »). Les autres vidéos gardent l'ordre des ids.
export function cleDeTri(id: string, fichier: string) {
  const episode = fichier.match(/\/ti-margo\/(\d+)-/)?.[1];
  return episode ? `margo-${episode.padStart(3, "0")}-${id}` : id;
}

/** Les vidéos de la galerie.
 *  ⛔ 03/11/2026 — Frédéric : le coach est en français, les vidéos d'écriture en anglais
 *  (dossiers gb/, « english cursive… », « Writing cursive… ») passaient EN PREMIER au CP.
 *  Elles restent sur R2, elles sortent de la liste, comme les essais numérotés. */
export function videosDeLaGalerie(): VideoR2[] {
  return toutesLesVideos().filter(
    (v) => !/\/(gb|en)\//.test(v.fichier) && !/^(english|writing)\b/i.test(v.titre) && !/^\d-(premier|exemple|essai|version)/.test(v.id),
  );
}

export type VideoCarte = { id: string; titre: string; short: boolean; vignette: string | null };

/** Les vidéos d'une classe, paysages d'abord, épisodes dans l'ordre. */
export function videosDeLaClasse(dossier: string): VideoCarte[] {
  return videosDeLaGalerie()
    .filter((v) => v.fichier.split("/")[0] === dossier)
    .map((v) => ({ v, tri: cleDeTri(v.id, v.fichier) }))
    .sort((a, b) => Number(a.v.short) - Number(b.v.short) || a.tri.localeCompare(b.tri, "fr"))
    .map(({ v }) => ({ id: v.id, titre: titrePropre(v.titre), short: v.short, vignette: v.vignette ? urlR2(v.vignette) : null }));
}
