// Témoignages affichés sur l'accueil (bloc « Ils en parlent »).
//
// ⛔ RÈGLES (03/12/2026) :
//   - UNIQUEMENT des paroles VRAIES, rapportées par Frédéric. Jamais d'avis inventé.
//   - Les élèves sont mineurs : pas de nom de famille, pas d'école, pas de photo.
//     Le prénom est réduit à son initiale ; Frédéric décide s'il veut l'afficher en entier.
//   - Texte remis en bon français, sans changer le sens.
//
// Pour en ajouter un : une entrée de plus ici, les plus récents en premier.

export type Temoignage = {
  /** La phrase affichée, entre guillemets. */
  texte: string;
  /** Qui, sans donnée personnelle : initiale + classe. */
  qui: string;
  /** Qui l'a rapporté (facultatif). */
  source?: string;
  /** Date ISO du témoignage. */
  date: string;
};

export const TEMOIGNAGES: Temoignage[] = [
  {
    texte:
      "Ma petite sœur vient d'entrer au CP. Elle a regardé toutes les vidéos, elle a déjà fait ses premiers exercices et elle dit qu'elle adore. Chaque fois que je rentre à la maison, elle me demande mon téléphone pour jouer « au jeu ».",
    qui: "E., en CP",
    source: "raconté par son grand frère ou sa grande sœur, élève de Frédéric",
    date: "2026-12-03",
  },
];
