// ⛔ 16/12/2026, Frédéric : « on oublie CRPE ». Le stage de janvier et les deux tests
// ne s'affichent plus : toute adresse /formation-crpe… renvoie à l'accueil.
// Débranché, pas supprimé. Pour rouvrir, les gestes vont ensemble :
// supprimer ce fichier ; CRPE_EN_PAUSE = false (components/accueil/BanniereCrpe.tsx) ;
// remettre le lien du pied de page (components/Footer.tsx), les lignes de
// app/sitemap.ts et la fiche « formation-crpe » de lib/matrice/ressources.ts.
import { redirect } from "next/navigation";

export default function FormationCrpeEnPause() {
  redirect("/accueil");
}
