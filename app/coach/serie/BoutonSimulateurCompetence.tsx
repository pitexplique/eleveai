"use client";

// ⭐ 08/12/2026 — Frédéric : « branche-le sur le coach ». Le simulateur d'une
// notion (ex. « Le programme pas à pas » pour Algorithmique et Python, Tle spé)
// s'ouvre depuis le coach, à côté du bouton Vidéo. La liste vient de
// `lib/simulateurs.ts` (champ `coach`) : aucune table, rien à brancher en base.
// Il s'ouvre dans un nouvel onglet : l'élève garde sa question.

import { Gamepad2 } from "lucide-react";
import { MACHINES } from "@/lib/simulateurs";

export default function BoutonSimulateurCompetence({
  classe,
  notionId,
}: {
  classe: string;
  notionId?: string | null;
}) {
  if (!notionId) return null;
  const machine = MACHINES.find((m) =>
    m.coach?.some((c) => c.classe === classe && c.notionId === notionId)
  );
  if (!machine) return null;

  return (
    <a
      href={machine.href}
      target="_blank"
      rel="noopener"
      title={machine.nom}
      aria-label={`Ouvrir le simulateur : ${machine.nom}`}
      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-4 text-sm font-black text-white shadow-sm hover:bg-emerald-500"
    >
      <Gamepad2 aria-hidden="true" size={18} strokeWidth={2.5} />
      Simulateur
    </a>
  );
}
