// Correcteurs des gabarits de maths du CP (11/12/2026) : seuls les vrai ou faux
// courts sur le dessin en ont (scripts/verifier-correcteurs-maths-cp.ts).
// Même contrat que la 6e : lib/tutor-v4/questionBank/6e/maths/correcteurs/types.ts.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { CORRECTEURS as nombresEntiers } from "./nombres-entiers";
import { CORRECTEURS as calculMental } from "./calcul-mental";
import { CORRECTEURS as additionSoustraction } from "./addition-soustraction";
import { CORRECTEURS as probleme } from "./probleme";
import { CORRECTEURS as monnaie } from "./monnaie";
import { CORRECTEURS as duree } from "./duree";
import { CORRECTEURS as masse } from "./masse";
import { CORRECTEURS as longueur } from "./longueur";
import { CORRECTEURS as reperage } from "./reperage";
import { CORRECTEURS as figuresSolides } from "./figures-solides";
import { CORRECTEURS as donnees } from "./donnees";
import { CORRECTEURS as algorithmique } from "./algorithmique";
import { CORRECTEURS as suiteNombre } from "./suite-nombre";

export const CORRECTEURS_CP: CorrecteursMaths = {
  ...nombresEntiers,
  ...calculMental,
  ...additionSoustraction,
  ...probleme,
  ...monnaie,
  ...duree,
  ...masse,
  ...longueur,
  ...reperage,
  ...figuresSolides,
  ...donnees,
  ...algorithmique,
  ...suiteNombre,
};
