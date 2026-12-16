// Le bulletin de la classe et le compte rendu d'un élève partagent les mêmes
// appréciations : celles que le prof (ou l'AED) a modifiées restent dans CE
// navigateur (localStorage), par classe et par élève.

export const PERIODES = [
  { id: "30j", label: "30 derniers jours" },
  { id: "trim", label: "Trimestre (90 jours)" },
  { id: "debut", label: "Depuis le début" },
];

export const virgule = (n: number) => n.toString().replace(".", ",");

// Une appréciation tient sur une ligne : un retour à la ligne décalerait le collage.
export const uneLigne = (t: string) => t.replace(/\s+/g, " ").trim();

const cleStockage = (code: string) => `eleveai_bulletin_appreciations_${code}`;
export function lireGardees(code: string): Record<string, string> {
  try {
    const v = JSON.parse(localStorage.getItem(cleStockage(code)) ?? "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}
export function garder(code: string, gardees: Record<string, string>) {
  try {
    localStorage.setItem(cleStockage(code), JSON.stringify(gardees));
  } catch {
    /* stockage plein ou interdit : la page marche quand même */
  }
}

/** Le texte modifié est gardé, sauf s'il redevient le texte proposé. */
export function garderAppreciation(code: string, eleve: string, texte: string, propose: string | undefined) {
  const gardees = lireGardees(code);
  if (texte === propose) delete gardees[eleve];
  else gardees[eleve] = texte;
  garder(code, gardees);
}

export async function copier(texte: string) {
  try {
    await navigator.clipboard.writeText(texte);
    return true;
  } catch {
    return false;
  }
}
