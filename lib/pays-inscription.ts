// 🌍 Les pays proposés à l'inscription (users_email.pays) — 04/12/2026.
// Lus par la page d'inscription et le tableau de bord prof (où on peut le changer).
// Mêmes valeurs que supabase/users_email_pays.sql.

export const PAYS_OPTIONS: { value: string; label: string }[] = [
  { value: "france", label: "France (métropole)" },
  { value: "reunion", label: "La Réunion" },
  { value: "dom-tom", label: "Autre DOM-TOM" },
  { value: "maroc", label: "Maroc" },
  { value: "algerie", label: "Algérie" },
  { value: "tunisie", label: "Tunisie" },
  { value: "senegal", label: "Sénégal" },
  { value: "cote-divoire", label: "Côte d'Ivoire" },
  { value: "cameroun", label: "Cameroun" },
  { value: "madagascar", label: "Madagascar" },
  { value: "maurice", label: "Maurice" },
  { value: "belgique", label: "Belgique" },
  { value: "suisse", label: "Suisse" },
  { value: "luxembourg", label: "Luxembourg" },
  { value: "canada", label: "Canada / Québec" },
  { value: "autre", label: "Autre pays" },
];

export const PAYS_VALEURS = new Set(PAYS_OPTIONS.map((p) => p.value));

export const libellePays = (v: string | null | undefined) =>
  PAYS_OPTIONS.find((p) => p.value === v)?.label ?? "France (métropole)";
