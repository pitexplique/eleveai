import type { Metadata } from "next";
import CompteRenduClient from "./CompteRenduClient";

export const metadata: Metadata = {
  title: "Compte rendu par élève",
  robots: { index: false, follow: false },
};

export default function CompteRenduPage() {
  return <CompteRenduClient />;
}
