// Correcteurs des gabarits ajoutés depuis le 05/11/2026 (contrat : 6e/maths/correcteurs/types.ts).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";

import { CORRECTEURS as testsGrandsNombres } from "./tests-grands-nombres";
import { CORRECTEURS as suites } from "./suites";
import { CORRECTEURS as vraiFauxDessin } from "./vrai-faux-dessin";

export const CORRECTEURS_PREMIERE: CorrecteursMaths = {
  ...testsGrandsNombres,
  ...suites,
  ...vraiFauxDessin,
};
