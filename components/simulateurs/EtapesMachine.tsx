// LA MARCHE À SUIVRE D'UNE MACHINE — 05/12 (tour du site par Fable).
// Les élèves de Frédéric ont suivi le cyclone (quatre étapes numérotées à côté
// de la carte) et se sont perdus dans les autres machines (une consigne, puis
// beaucoup de texte). Ce bandeau donne le même repère à toutes : quatre étapes,
// celle à faire est allumée, celles qui sont faites sont cochées.

export type EtapeMachine = { texte: string; faite: boolean };

export type CouleursEtapes = {
  fond: string;
  fondProfond: string;
  bord: string;
  accent: string;
  texte: string;
  sousTexte: string;
  ok: string;
};

export default function EtapesMachine({
  etapes,
  couleurs: c,
}: {
  etapes: EtapeMachine[];
  couleurs: CouleursEtapes;
}) {
  const active = etapes.findIndex((e) => !e.faite);
  return (
    <ol className="mb-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" aria-label="La marche à suivre">
      {etapes.map((e, i) => {
        const allumee = i === active;
        return (
          <li
            key={e.texte}
            className="flex items-center gap-2 rounded border px-3 py-2 text-[14px] font-bold leading-5"
            style={{
              borderColor: allumee ? c.accent : c.bord,
              backgroundColor: allumee ? `${c.accent}26` : c.fond,
              color: allumee ? c.texte : c.sousTexte,
            }}
          >
            <span
              className="flex h-7 w-7 flex-none items-center justify-center rounded-full font-mono text-[13px] font-black"
              style={
                e.faite
                  ? { backgroundColor: c.ok, color: c.fondProfond }
                  : allumee
                    ? { backgroundColor: c.accent, color: c.fondProfond }
                    : { border: `1px solid ${c.sousTexte}` }
              }
            >
              {e.faite ? "✓" : i + 1}
            </span>
            {e.texte}
          </li>
        );
      })}
    </ol>
  );
}
