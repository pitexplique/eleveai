// ⭐ 11/12/2026 — correcteurs des vrai ou faux sur le dessin, symétrie CM2 : ceux
// des gabarits 6e repris (ils relisent le quadrillage, l'axe et les sommets).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import { CORRECTEURS as C6E } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/symetrie";
import { VF_SYMETRIE_CM2 } from "../vf-symetrie";

export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(VF_SYMETRIE_CM2.map(([id6e, id]) => [id, C6E[id6e]]));
