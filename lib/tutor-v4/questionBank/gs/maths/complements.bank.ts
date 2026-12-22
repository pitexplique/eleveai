// lib/tutor-v4/questionBank/gs/maths/complements.bank.ts
//
// ⭐ 22/12/2026 — Grande section, les compléments demandés par les programmes
// préscolaires du Québec, du Maroc, du Sénégal et de la Côte d'Ivoire
// (lib/programmes-pays/*-prescolaire.ts). Frédéric a dit oui à chacun :
//   — couleurs (hors BO de maths) et plein/vide (hors BO) ;
//   — solides : au BO, en VRAIS OBJETS dessinés, jamais en perspective géométrique ;
//   — nombres de 11 à 20 : au-delà du BO (dix, « voire au-delà »), « pour aller plus loin ».
// Les questions sont écrites dans maternelle/couleurs-contenances-solides.ts.

import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { bande20, contenanceRanger, couleurClasser, jusquA20, solideEmpreinte, solideNommer } from "../../maternelle/couleurs-contenances-solides";
import { troisEtoiles } from "./outils-problemes";

export const complementsGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_quantite_jusqu_a_20", ["La boîte, c'est dix. Continue : onze, douze…", "N'oublie pas la boîte : dix, onze, douze…", "Pars de dix, et compte ce qui dépasse."], jusquA20),
  ...troisEtoiles("gs_rang_bande_20", ["Lis la bande depuis le début.", "Regarde le nombre juste avant la case vide.", "Après dix, les nombres commencent par un 1."], bande20),
  ...troisEtoiles("gs_couleur_classer", ["Dis la couleur de chaque boîte.", "Regarde la couleur, pas la forme.", "Deux choses à regarder : la forme ET la couleur."], couleurClasser),
  ...troisEtoiles("gs_solide_nommer", ["Une boule est toute ronde. Un cube a des faces carrées.", "Un cylindre roule couché, et tient debout.", "Regarde les faces : des carrés, ou des rectangles ?"], solideNommer),
  ...troisEtoiles("gs_solide_empreinte", ["Imagine le dessous de l'objet.", "Le dessous : un carré, ou un rectangle ?", "Cherche l'objet qui a une face de cette forme."], solideEmpreinte),
  ...troisEtoiles("gs_contenance_ranger", ["Regarde jusqu'où ça monte dans chaque verre.", "Suis les niveaux avec ton doigt : un escalier.", "Aussi haut, mais le verre est-il large ou étroit ?"], contenanceRanger),
];
