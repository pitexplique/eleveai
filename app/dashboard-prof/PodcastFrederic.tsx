"use client";

// 🔊 LE MOT DE FRÉDÉRIC (04/12/2026) — « il manque un podcast : s'il appuie sur
// un fichier son, il écoute ce que j'ai à dire », « à côté de Bonjour Frédéric,
// une icône son ». Un clic ouvre le lecteur ; ⛔ la lecture ne démarre JAMAIS
// seule (règle du site : le prof appuie lui-même sur lecture).
// Le fichier : public/audio/prof/message-frederic.mp3. Tant qu'il manque,
// l'icône reste cachée.

import { useEffect, useState } from "react";
import { Volume2, X } from "lucide-react";

const FICHIER = "/audio/prof/message-frederic.mp3";

export default function PodcastFrederic() {
  const [existe, setExiste] = useState(false);
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => {
    fetch(FICHIER, { method: "HEAD" })
      .then((r) => setExiste(r.ok))
      .catch(() => setExiste(false));
  }, []);

  if (!existe) return null;

  return (
    <span className="inline-flex items-center gap-2 align-middle">
      <button
        type="button"
        onClick={() => setOuvert(!ouvert)}
        title="Écouter le mot de Frédéric"
        aria-label="Écouter le mot de Frédéric"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-700 ring-2 ring-amber-200 transition hover:bg-amber-200 md:h-14 md:w-14"
      >
        {ouvert ? <X className="h-5 w-5 md:h-7 md:w-7" /> : <Volume2 className="h-5 w-5 md:h-7 md:w-7" />}
      </button>
      {ouvert && (
        <audio controls preload="none" src={FICHIER} className="h-10 w-64 max-w-[60vw]">
          Votre navigateur ne lit pas l&apos;audio.
        </audio>
      )}
    </span>
  );
}
