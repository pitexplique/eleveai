// MOYENNE SECTION (maternelle), maths. 16/12/2026, Frédéric : « lance la classe
// Ms et PS dans le coach ». Référence : BO n° 41 du 31/10/2024, colonne
// « À partir de 4 ans ». Plan : manim/PLAN-petite-moyenne-section.md.
// Pas de clavier : l'enfant touche un dessin ou un nombre de 1 à 6.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { applyMathsKeyboardFree } from "../../mathsKeyboardFreeTransform";
import { msBank } from "./ms.bank";

export const mathsMsQuestionBank: TutorBankItemV4[] = applyMathsKeyboardFree(msBank);
