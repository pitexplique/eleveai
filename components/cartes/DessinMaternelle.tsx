"use client";
// ─── Les dessins d'une carte mentale de maternelle (17/12/2026) ───────────────
// Une bulle porte une ou plusieurs rangées de dessins, qui prennent TOUTE la
// place (Frédéric : « ce sont des enfants de 3 à 6 ans », grands dessins). Un
// dessin vient du coach (@/lib/canvas) ou est composé ici (`libre`) avec les
// mêmes animaux et objets. Contenu : lib/cartes/maternelle/.
import { CanvasRenderer } from "@/lib/canvas";
import { dessinObjet } from "@/lib/canvas/GsSceneCanvas";
import { dessinAnimal, FICHES, type AnimalId } from "@/lib/canvas/animaux";
import type { Dessin, Libre } from "@/lib/cartes/maternelle/outils";

function DessinLibre({ f }: { f: Libre }) {
  return (
    <svg viewBox={`0 0 ${f.l} ${f.h}`} aria-hidden="true">
      {f.items.map((i, k) => {
        if ("svg" in i) return <g key={k} dangerouslySetInnerHTML={{ __html: i.svg }} />;
        const transform = `translate(${i.x - i.t / 2} ${i.y - i.t / 2}) scale(${i.t / 60})`;
        return i.d in FICHES ? (
          <g key={k} transform={transform} opacity={i.o ?? 1} dangerouslySetInnerHTML={{ __html: dessinAnimal(i.d as AnimalId, i.c ? { couleur: i.c } : {}) }} />
        ) : (
          <g key={k} transform={transform} opacity={i.o ?? 1}>
            {dessinObjet(i.d as Exclude<typeof i.d, AnimalId>, i.c)}
          </g>
        );
      })}
    </svg>
  );
}

export default function DessinMaternelle({ rangs }: { rangs: Dessin[][] }) {
  return (
    // `!` : les dessins du coach portent une largeur maximale en style ; ici ils remplissent leur case.
    <div className="flex min-h-0 flex-1 flex-col gap-1 [&_svg]:block [&_svg]:overflow-visible [&_svg]:!h-full [&_svg]:!w-full [&_svg]:!max-w-none">
      {rangs.map((r, i) => (
        <div key={i} className="flex min-h-0 flex-[1_1_0] gap-2">
          {r.map((f, k) => (
            <div key={k} className="min-h-0 min-w-0 flex-[1_1_0] [&>div]:h-full [&>div]:w-full [&>div]:!max-w-none [&>div]:border-0 [&>div]:p-0 [&>div]:shadow-none">
              {f.kind === "libre" ? <DessinLibre f={f as Libre} /> : <CanvasRenderer figure={f as Exclude<Dessin, Libre>} />}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
