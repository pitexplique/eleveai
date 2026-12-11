// Correcteurs des gabarits de maths de 3e (05/11/2026) : même contrat que la 6e
// (voir lib/tutor-v4/questionBank/6e/maths/correcteurs/types.ts). Seuls les
// gabarits ajoutés depuis ont un correcteur : le vérificateur se lance donc en
// 3e sur des micros ou des notions nommées, pas sur toute la classe.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { CORRECTEURS as volumesPyramideCone } from "./volumes-pyramide-cone";
import { CORRECTEURS as airesSolides } from "./aires-solides";
import { CORRECTEURS as anglesCercle } from "./angles-cercle";
import { CORRECTEURS as relationsMetriques } from "./relations-metriques";
import { CORRECTEURS as equationsCarre } from "./equations-carre";
import { CORRECTEURS as litteralDemontrer } from "./litteral-demontrer";
import { CORRECTEURS as affineTracer } from "./affine-tracer";
import { CORRECTEURS as statClasses } from "./stat-classes";
// ⭐ 11/12/2026 — vrai/faux sur le dessin : un fichier par banque.
import { CORRECTEURS as vf_fonctions } from "./fonctions";
import { CORRECTEURS as vf_affine } from "./affine";
import { CORRECTEURS as vf_statistiques } from "./statistiques";
import { CORRECTEURS as vf_thales } from "./thales";
import { CORRECTEURS as vf_trigonometrie } from "./trigonometrie";
import { CORRECTEURS as vf_pythagore } from "./pythagore";
import { CORRECTEURS as vf_triangles } from "./triangles";
import { CORRECTEURS as vf_transformations } from "./transformations";
import { CORRECTEURS as vf_probabilites } from "./probabilites";
import { CORRECTEURS as vf_proportionnalite } from "./proportionnalite";
import { CORRECTEURS as vf_perimetres } from "./perimetres";
import { CORRECTEURS as vf_aires } from "./aires";
import { CORRECTEURS as vf_geometrieEspace } from "./geometrie-espace";
import { CORRECTEURS as vf_sectionsSolides } from "./sections-solides";
import { CORRECTEURS as vf_volumes } from "./volumes";
import { CORRECTEURS as vf_arithmetique } from "./arithmetique";
import { CORRECTEURS as vf_puissances } from "./puissances";
import { CORRECTEURS as vf_racineCarree } from "./racine-carree";
import { CORRECTEURS as vf_nombresRationnels } from "./nombres-rationnels";
import { CORRECTEURS as vf_calculLitteral } from "./calcul-litteral";
import { CORRECTEURS as vf_equations } from "./equations";
import { CORRECTEURS as vf_algorithmique } from "./algorithmique";

export const CORRECTEURS_3E: CorrecteursMaths = {
  ...volumesPyramideCone,
  ...airesSolides,
  ...anglesCercle,
  ...relationsMetriques,
  ...equationsCarre,
  ...litteralDemontrer,
  ...affineTracer,
  ...statClasses,
  ...vf_fonctions,
  ...vf_affine,
  ...vf_statistiques,
  ...vf_thales,
  ...vf_trigonometrie,
  ...vf_pythagore,
  ...vf_triangles,
  ...vf_transformations,
  ...vf_probabilites,
  ...vf_proportionnalite,
  ...vf_perimetres,
  ...vf_aires,
  ...vf_geometrieEspace,
  ...vf_sectionsSolides,
  ...vf_volumes,
  ...vf_arithmetique,
  ...vf_puissances,
  ...vf_racineCarree,
  ...vf_nombresRationnels,
  ...vf_calculLitteral,
  ...vf_equations,
  ...vf_algorithmique,
};
