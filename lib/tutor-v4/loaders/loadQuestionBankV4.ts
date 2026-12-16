import { mathsCpQuestionBank } from "@/lib/tutor-v4/questionBank/cp/maths";
import { mathsPsQuestionBank } from "@/lib/tutor-v4/questionBank/ps/maths";
import { mathsMsQuestionBank } from "@/lib/tutor-v4/questionBank/ms/maths";
import { mathsGsQuestionBank } from "@/lib/tutor-v4/questionBank/gs/maths";
import { mathsCe1QuestionBank } from "@/lib/tutor-v4/questionBank/ce1/maths";
import { mathsCe2QuestionBank } from "@/lib/tutor-v4/questionBank/ce2/maths";
import { mathsCm1QuestionBank } from "@/lib/tutor-v4/questionBank/cm1/maths";
import { mathsCm2QuestionBank } from "@/lib/tutor-v4/questionBank/cm2/maths";
import { maths6eQuestionBank } from "@/lib/tutor-v4/questionBank/6e/maths";
import { maths5eQuestionBank } from "@/lib/tutor-v4/questionBank/5e/maths";
import { maths4eQuestionBank } from "@/lib/tutor-v4/questionBank/4e/maths";
import { maths3eQuestionBank } from "@/lib/tutor-v4/questionBank/3e/maths";
import { mathsSecondeQuestionBank } from "@/lib/tutor-v4/questionBank/seconde/maths";
import { francaisSecondeQuestionBank } from "@/lib/tutor-v4/questionBank/seconde/francais";
import { mathsPremiereQuestionBank } from "@/lib/tutor-v4/questionBank/premiere/maths";
import { mathsStmgQuestionBank } from "@/lib/tutor-v4/questionBank/stmg/maths";
import { mathsPremiereSpeQuestionBank } from "@/lib/tutor-v4/questionBank/premiere-spe/maths";
import { mathsTerminaleSpeQuestionBank } from "@/lib/tutor-v4/questionBank/terminale-spe/maths";
import { mathsAdulteQuestionBank } from "@/lib/tutor-v4/questionBank/adulte/maths";
import { francaisCpQuestionBank } from "@/lib/tutor-v4/questionBank/cp/francais";
import { francaisCe1QuestionBank } from "@/lib/tutor-v4/questionBank/ce1/francais";
import { francaisCe2QuestionBank } from "@/lib/tutor-v4/questionBank/ce2/francais";
import { francaisCm1QuestionBank } from "@/lib/tutor-v4/questionBank/cm1/francais";
import { francaisCm2QuestionBank } from "@/lib/tutor-v4/questionBank/cm2/francais";
import { francais6eQuestionBank } from "@/lib/tutor-v4/questionBank/6e/francais";
import { francais5eQuestionBank } from "@/lib/tutor-v4/questionBank/5e/francais";
import { francais4eQuestionBank } from "@/lib/tutor-v4/questionBank/4e/francais";
import { francais3eQuestionBank } from "@/lib/tutor-v4/questionBank/3e/francais";
import { englishA1QuestionBank } from "@/lib/tutor-v4/questionBank/a1/english";
import { englishA2QuestionBank } from "@/lib/tutor-v4/questionBank/a2/english";
import { englishB1QuestionBank } from "@/lib/tutor-v4/questionBank/b1/english";
import { englishB2QuestionBank } from "@/lib/tutor-v4/questionBank/b2/english";
import { economieA1QuestionBank } from "@/lib/tutor-v4/questionBank/a1/economie";
import { economieA2QuestionBank } from "@/lib/tutor-v4/questionBank/a2/economie";
import { economieB1QuestionBank } from "@/lib/tutor-v4/questionBank/b1/economie";
import { economieB2QuestionBank } from "@/lib/tutor-v4/questionBank/b2/economie";
import { espagnolA1QuestionBank } from "@/lib/tutor-v4/questionBank/a1/espagnol";
import { espagnolA2QuestionBank } from "@/lib/tutor-v4/questionBank/a2/espagnol";
import { espagnolB1QuestionBank } from "@/lib/tutor-v4/questionBank/b1/espagnol";
import { espagnolB2QuestionBank } from "@/lib/tutor-v4/questionBank/b2/espagnol";
import { iaA1QuestionBank } from "@/lib/tutor-v4/questionBank/a1/ia";
import { iaA2QuestionBank } from "@/lib/tutor-v4/questionBank/a2/ia";
import { iaB1QuestionBank } from "@/lib/tutor-v4/questionBank/b1/ia";
import { iaB2QuestionBank } from "@/lib/tutor-v4/questionBank/b2/ia";
import { iaC1QuestionBank } from "@/lib/tutor-v4/questionBank/c1/ia";
import { iaPixCollegeQuestionBank } from "@/lib/tutor-v4/questionBank/pix-college/ia";
import { iaPixLyceeQuestionBank } from "@/lib/tutor-v4/questionBank/pix-lycee/ia";
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";

export async function loadQuestionBankV4(
  classe: string,
  matiere: string
): Promise<TutorBankItemV4[]> {

  if (classe === "ps" && matiere === "maths") {
    return mathsPsQuestionBank;
  }

  if (classe === "ms" && matiere === "maths") {
    return mathsMsQuestionBank;
  }

  if (classe === "gs" && matiere === "maths") {
    return mathsGsQuestionBank;
  }

  if (classe === "cp" && matiere === "maths") {
    return mathsCpQuestionBank;
  }

  if (classe === "ce1" && matiere === "maths") {
    return mathsCe1QuestionBank;
  }

  if (classe === "ce2" && matiere === "maths") {
    return mathsCe2QuestionBank;
  }

    if (classe === "cm1" && matiere === "maths") {
    return mathsCm1QuestionBank;
  }

  if (classe === "cm2" && matiere === "maths") {
    return mathsCm2QuestionBank;
  }

  if (classe === "6e" && matiere === "maths") {
    return maths6eQuestionBank;
  }

  if (classe === "5e" && matiere === "maths") {
    return maths5eQuestionBank;
  }

  if (classe === "4e" && matiere === "maths") {
    return maths4eQuestionBank;
  }

  if (classe === "3e" && matiere === "maths") {
    return maths3eQuestionBank;
  }

  if (classe === "seconde" && matiere === "maths") {
    return mathsSecondeQuestionBank;
  }

  if (classe === "seconde" && matiere === "francais") {
    return francaisSecondeQuestionBank;
  }

  if (classe === "premiere" && matiere === "maths") {
    return mathsPremiereQuestionBank;
  }

  if (classe === "premiere-spe" && matiere === "maths") {
    return mathsPremiereSpeQuestionBank;
  }

  if (classe === "stmg" && matiere === "maths") {
    return mathsStmgQuestionBank;
  }

  if (classe === "terminale-spe" && matiere === "maths") {
    return mathsTerminaleSpeQuestionBank;
  }

  if (classe === "adulte" && matiere === "maths") {
    return mathsAdulteQuestionBank;
  }

  if (classe === "cp"  && matiere === "francais") return francaisCpQuestionBank;
  if (classe === "ce1" && matiere === "francais") return francaisCe1QuestionBank;
  if (classe === "ce2" && matiere === "francais") return francaisCe2QuestionBank;
  if (classe === "cm1" && matiere === "francais") return francaisCm1QuestionBank;
  if (classe === "cm2" && matiere === "francais") return francaisCm2QuestionBank;
  if (classe === "6e" && matiere === "francais") return francais6eQuestionBank;
  if (classe === "5e" && matiere === "francais") return francais5eQuestionBank;
  if (classe === "4e" && matiere === "francais") return francais4eQuestionBank;
  if (classe === "3e" && matiere === "francais") return francais3eQuestionBank;

  if (classe === "a1" && matiere === "english-maths") return englishA1QuestionBank;
  if (classe === "a2" && matiere === "english-maths") return englishA2QuestionBank;
  if (classe === "b1" && matiere === "english-maths") return englishB1QuestionBank;
  if (classe === "b2" && matiere === "english-maths") return englishB2QuestionBank;

  if (classe === "a1" && matiere === "economie") return economieA1QuestionBank;
  if (classe === "a2" && matiere === "economie") return economieA2QuestionBank;
  if (classe === "b1" && matiere === "economie") return economieB1QuestionBank;
  if (classe === "b2" && matiere === "economie") return economieB2QuestionBank;

  if (classe === "a1" && matiere === "espagnol") return espagnolA1QuestionBank;
  if (classe === "a2" && matiere === "espagnol") return espagnolA2QuestionBank;
  if (classe === "b1" && matiere === "espagnol") return espagnolB1QuestionBank;
  if (classe === "b2" && matiere === "espagnol") return espagnolB2QuestionBank;

  if (classe === "a1" && matiere === "ia") return iaA1QuestionBank;
  if (classe === "a2" && matiere === "ia") return iaA2QuestionBank;
  if (classe === "b1" && matiere === "ia") return iaB1QuestionBank;
  if (classe === "b2" && matiere === "ia") return iaB2QuestionBank;
  if (classe === "c1" && matiere === "ia") return iaC1QuestionBank;

  if (classe === "pix-college" && matiere === "ia") return iaPixCollegeQuestionBank;
  if (classe === "pix-lycee" && matiere === "ia") return iaPixLyceeQuestionBank;

  throw new Error(`QuestionBank V4 introuvable pour ${classe}/${matiere}`);
}
