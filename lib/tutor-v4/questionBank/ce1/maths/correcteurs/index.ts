// Correcteurs des gabarits de maths de CE1 (05/11/2026) : même contrat que la 6e
// (voir lib/tutor-v4/questionBank/6e/maths/correcteurs/types.ts). Seuls les gabarits
// ajoutés depuis ont un correcteur : le vérificateur se lance donc en CE1 sur des
// micros nommées, pas sur toute la classe.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { CORRECTEURS as trierClasser } from "./trier-classer";
import { CORRECTEURS as nombresEntiers } from "./nombres-entiers";
import { CORRECTEURS as algorithmique } from "./algorithmique";
import { CORRECTEURS as reperage } from "./reperage";
import { CORRECTEURS as solides } from "./solides";
import { CORRECTEURS as droitesSegments } from "./droites-segments";
import { CORRECTEURS as figuresPlanes } from "./figures-planes";
import { CORRECTEURS as donnees } from "./donnees";
import { CORRECTEURS as fraction } from "./fraction";
import { CORRECTEURS as longueur } from "./longueur";
import { CORRECTEURS as masse } from "./masse";
import { CORRECTEURS as duree } from "./duree";
import { CORRECTEURS as monnaie } from "./monnaie";
import { CORRECTEURS as probleme } from "./probleme";
import { CORRECTEURS as suiteNombre } from "./suite-nombre";
import { CORRECTEURS as divisionPartage } from "./division-partage";
import { CORRECTEURS as multiplication } from "./multiplication";
import { CORRECTEURS as calculMental } from "./calcul-mental";
import { CORRECTEURS as additionSoustraction } from "./addition-soustraction";

export const CORRECTEURS_CE1: CorrecteursMaths = {
  ...trierClasser,
  ...nombresEntiers,
  ...algorithmique,
  ...reperage,
  ...solides,
  ...droitesSegments,
  ...figuresPlanes,
  ...donnees,
  ...fraction,
  ...longueur,
  ...masse,
  ...duree,
  ...monnaie,
  ...probleme,
  ...suiteNombre,
  ...divisionPartage,
  ...multiplication,
  ...calculMental,
  ...additionSoustraction,
};
