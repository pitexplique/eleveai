// Correcteurs des gabarits de maths de CE2 (11/12/2026) : même contrat que la 6e
// (lib/tutor-v4/questionBank/6e/maths/correcteurs/types.ts). Pour l'instant, les
// vrai ou faux sur le dessin (dossier ../vrai-faux) ; vérifiés sur 500 tirages.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { CORRECTEURS as nombresEntiers } from "./nombres-entiers";
import { CORRECTEURS as calcul } from "./calcul";
import { CORRECTEURS as grandeurs } from "./grandeurs";
import { CORRECTEURS as espaceDonnees } from "./espace-donnees";

export const CORRECTEURS_CE2: CorrecteursMaths = {
  ...nombresEntiers,
  ...calcul,
  ...grandeurs,
  ...espaceDonnees,
};
