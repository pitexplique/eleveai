// /auth/signin — page SERVEUR (01/12/2026) : elle calcule la preuve en chiffres
// de l'accueil (vidéos, visiteurs, exercices : lus sur le disque, donc jamais
// dans le navigateur) et la passe au formulaire, qui reste dans SignInClient.tsx.
import { ApercuBilan, BandeChiffres } from "@/components/accueil/CompteurFamille";
import SignInClient from "./SignInClient";

export default function SignInPage() {
  return <SignInClient chiffres={<BandeChiffres demiPage />} apercuBilan={<ApercuBilan />} />;
}
