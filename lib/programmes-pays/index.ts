// Tous les programmes de pays déjà mis en correspondance (voir ./types.ts).
import { BENIN_3E, BENIN_4E, BENIN_5E, BENIN_6E } from "./benin-college";
import { CAMEROUN_3E, CAMEROUN_4E, CAMEROUN_5E, CAMEROUN_6E } from "./cameroun-college";
import { DJIBOUTI_6E, DJIBOUTI_7E, DJIBOUTI_8E, DJIBOUTI_9E } from "./djibouti-college";
import { RD_CONGO_7E, RD_CONGO_8E } from "./rd-congo-college";
import { BELGIQUE_P1, BELGIQUE_P2, BELGIQUE_P3, BELGIQUE_P4, BELGIQUE_P5, BELGIQUE_P6 } from "./belgique-primaire";
import { BELGIQUE_S6 } from "./belgique-humanites";
import { BELGIQUE_S1, BELGIQUE_S2, BELGIQUE_S3 } from "./belgique-secondaire";
import { COTE_DIVOIRE_3E, COTE_DIVOIRE_4E, COTE_DIVOIRE_5E, COTE_DIVOIRE_6E } from "./cote-divoire-college";
import { COTE_DIVOIRE_GS, COTE_DIVOIRE_MS, COTE_DIVOIRE_PS } from "./cote-divoire-prescolaire";
import { COTE_DIVOIRE_1RE, COTE_DIVOIRE_2NDE, COTE_DIVOIRE_TLE } from "./cote-divoire-lycee";
import {
  COTE_DIVOIRE_CE1,
  COTE_DIVOIRE_CE2,
  COTE_DIVOIRE_CM1,
  COTE_DIVOIRE_CM2,
  COTE_DIVOIRE_CP1,
  COTE_DIVOIRE_CP2,
} from "./cote-divoire-primaire";
import { ETATS_UNIS_GRADE_8 } from "./etats-unis-grade-8";
import { ETATS_UNIS_GRADE_K } from "./etats-unis-grade-k";
import { MAROC_3AC } from "./maroc-3ac";
import { MAROC_1AC, MAROC_2AC } from "./maroc-college";
import { MAROC_1BAC, MAROC_2BAC, MAROC_TC } from "./maroc-lycee";
import { MAROC_PRESCOLAIRE_1, MAROC_PRESCOLAIRE_2 } from "./maroc-prescolaire";
import { ONTARIO_9E_MTH1W } from "./ontario-9e-mth1w";
import { QUEBEC_MATERNELLE } from "./quebec-prescolaire";
import {
  QUEBEC_1E_ANNEE,
  QUEBEC_2E_ANNEE,
  QUEBEC_3E_ANNEE,
  QUEBEC_4E_ANNEE,
  QUEBEC_5E_ANNEE,
  QUEBEC_6E_ANNEE,
} from "./quebec-primaire";
import { QUEBEC_SEC_1, QUEBEC_SEC_2, QUEBEC_SEC_3, QUEBEC_SEC_4, QUEBEC_SEC_5 } from "./quebec-secondaire";
import {
  SENEGAL_CE1,
  SENEGAL_CE2,
  SENEGAL_CI,
  SENEGAL_CM1,
  SENEGAL_CM2,
  SENEGAL_CP,
} from "./senegal-elementaire";
import { SENEGAL_GS, SENEGAL_MS, SENEGAL_PS } from "./senegal-prescolaire";
import { SENEGAL_3E, SENEGAL_4E, SENEGAL_5E, SENEGAL_6E } from "./senegal-moyen";
import { SENEGAL_1RE, SENEGAL_2NDE, SENEGAL_TLE } from "./senegal-secondaire";
import { SUISSE_1_2H, SUISSE_3_4H } from "./suisse-romande-cycle1";
import { SUISSE_5_6H, SUISSE_7_8H } from "./suisse-romande-cycle2";
import { SUISSE_10H, SUISSE_11H, SUISSE_9H } from "./suisse-romande-cycle3";
import { SUISSE_GYMNASE } from "./suisse-romande-gymnase";
import type { ProgrammePays } from "./types";

export const PROGRAMMES_PAYS: ProgrammePays[] = [
  ONTARIO_9E_MTH1W,
  QUEBEC_SEC_1,
  QUEBEC_SEC_2,
  QUEBEC_SEC_3,
  QUEBEC_SEC_4,
  QUEBEC_SEC_5,
  // Le primaire après le secondaire : /pays/quebec sans classe ouvre toujours Sec 1.
  QUEBEC_1E_ANNEE,
  QUEBEC_2E_ANNEE,
  QUEBEC_3E_ANNEE,
  QUEBEC_4E_ANNEE,
  QUEBEC_5E_ANNEE,
  QUEBEC_6E_ANNEE,
  // Préscolaire (22/12/2026) : relié à la maternelle du coach (PS, MS, GS).
  QUEBEC_MATERNELLE,
  MAROC_1AC,
  MAROC_2AC,
  MAROC_3AC,
  MAROC_TC,
  MAROC_1BAC,
  MAROC_2BAC,
  // Préscolaire après : /pays/maroc sans classe ouvre toujours la 1AC.
  MAROC_PRESCOLAIRE_1,
  MAROC_PRESCOLAIRE_2,
  ETATS_UNIS_GRADE_8,
  // Le grade 8 d'abord : /pays/etats-unis sans classe l'ouvre toujours.
  ETATS_UNIS_GRADE_K,
  // Suisse romande (PER) : le cycle 3 d'abord, /pays/suisse sans classe ouvre 9H.
  SUISSE_9H,
  SUISSE_10H,
  SUISSE_11H,
  SUISSE_1_2H,
  SUISSE_3_4H,
  SUISSE_5_6H,
  SUISSE_7_8H,
  SUISSE_GYMNASE,
  // Belgique (FWB) : le secondaire d'abord, /pays/belgique sans classe ouvre S1.
  BELGIQUE_S1,
  BELGIQUE_S2,
  BELGIQUE_S3,
  BELGIQUE_S6,
  BELGIQUE_P1,
  BELGIQUE_P2,
  BELGIQUE_P3,
  BELGIQUE_P4,
  BELGIQUE_P5,
  BELGIQUE_P6,
  SENEGAL_6E,
  SENEGAL_5E,
  SENEGAL_4E,
  SENEGAL_3E,
  SENEGAL_2NDE,
  SENEGAL_1RE,
  SENEGAL_TLE,
  // Le primaire après : /pays/senegal sans classe ouvre la 6e.
  SENEGAL_CI,
  SENEGAL_CP,
  SENEGAL_CE1,
  SENEGAL_CE2,
  SENEGAL_CM1,
  SENEGAL_CM2,
  SENEGAL_PS,
  SENEGAL_MS,
  SENEGAL_GS,
  COTE_DIVOIRE_6E,
  COTE_DIVOIRE_5E,
  COTE_DIVOIRE_4E,
  COTE_DIVOIRE_3E,
  COTE_DIVOIRE_2NDE,
  COTE_DIVOIRE_1RE,
  COTE_DIVOIRE_TLE,
  // Le primaire après : /pays/cote-divoire sans classe ouvre la 6e.
  COTE_DIVOIRE_CP1,
  COTE_DIVOIRE_CP2,
  COTE_DIVOIRE_CE1,
  COTE_DIVOIRE_CE2,
  COTE_DIVOIRE_CM1,
  COTE_DIVOIRE_CM2,
  COTE_DIVOIRE_PS,
  COTE_DIVOIRE_MS,
  COTE_DIVOIRE_GS,
  // Bénin (25/12/2026) : pays d'essai du passage de 8 à 40 pays. Collège seul ; PAS dans
  // PAYS (pays.ts) : ni sélecteur, ni page /pays, ni sitemap tant que Frédéric ne l'a pas décidé.
  BENIN_6E,
  BENIN_5E,
  BENIN_4E,
  BENIN_3E,
  // Cameroun, sous-système francophone (25/12/2026) : collège seul, programmes du MINESEC.
  // PAS dans PAYS (pays.ts) : ni sélecteur, ni page /pays, ni sitemap tant que Frédéric ne l'a pas décidé.
  CAMEROUN_6E,
  CAMEROUN_5E,
  CAMEROUN_4E,
  CAMEROUN_3E,
  // RD Congo (25/12/2026) : 7e et 8e années de l'éducation de base, programmes du ministère (DIPROMAD).
  // PAS dans PAYS (pays.ts) : ni sélecteur, ni page /pays, ni sitemap tant que Frédéric ne l'a pas décidé.
  RD_CONGO_7E,
  RD_CONGO_8E,
  // Djibouti (25/12/2026) : enseignement moyen, 6e à 9e année, curriculum du MENFOP / CRIPEN.
  // PAS dans PAYS (pays.ts) : ni sélecteur, ni page /pays, ni sitemap tant que Frédéric ne l'a pas décidé.
  DJIBOUTI_6E,
  DJIBOUTI_7E,
  DJIBOUTI_8E,
  DJIBOUTI_9E,
];

export type { ProgrammePays, ContenuPays, Couverture, RenvoiMicro } from "./types";
