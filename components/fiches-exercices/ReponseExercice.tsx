"use client";

// ─── La réponse de l'élève, à droite de l'exercice ─────────────────────────────
// Un prof (29/10/2026) : l'élève écrit sa réponse et la VALIDE sans voir la
// correction. ⛔ SANS IA (Frédéric : « je veux pas passer par l'IA ») : la
// réponse attendue est écrite dans la fiche (`reponses`) et comparée ici, dans
// le navigateur, en calculant — voir lib/fiches-exercices/verifier-saisie.ts.
// Aucun appel réseau, aucun coût. « Voir la correction » reste dessous, pour après.
//
// Le clavier maths (Frédéric : « un moyen de rentrer exponentielles etc. ») :
// voir lib/fiches-exercices/saisie-maths.ts. Il écrit dans le dernier champ
// touché ; l'aperçu sous chaque champ montre la saisie écrite comme au tableau.

import { useMemo, useRef, useState } from "react";
import katex from "katex";
import { CheckCircle2, CircleAlert, Keyboard, XCircle } from "lucide-react";
import { saisieEnLatex, touchesPourClasse, type ToucheMaths } from "@/lib/fiches-exercices/saisie-maths";
import { saisieJuste, selonLaClasse, type ReponseAttendue } from "@/lib/fiches-exercices/verifier-saisie";
import TexteMath from "@/components/fiches/TexteMath";

/* ⭐ 05/12/2026 — UN QCM SE TOUCHE, IL NE SE TAPE PLUS. Environ 400 réponses
   de fiches sont une lettre (« B »), que l'élève devait écrire dans une case.
   Les choix sont lus dans l'énoncé, sur la ligne de la question (« a) … :
   A) un terme B) la somme C) la différence », ou « A ou B ? »). Si on n'en
   trouve pas au moins deux, la case à écrire reste. */
type ChoixQcm = { lettre: string; texte: string };

function choixDuQcm(r: ReponseAttendue, enonce: string | undefined): ChoixQcm[] | null {
  const formes = Array.isArray(r.attendu) ? r.attendu : [r.attendu];
  if (!enonce || !formes.length || !formes.every((f) => /^[A-D]$/.test(f.trim()))) return null;
  const lignes = enonce.split("\n");
  const zone = r.question
    ? (() => {
        // De la ligne de la question jusqu'à la question suivante.
        const debut = lignes.findIndex((l) => l.trimStart().startsWith(r.question!));
        if (debut < 0) return "";
        const suite = lignes.slice(debut + 1);
        const fin = suite.findIndex((l) => /^\s*[a-z]\)\s/.test(l));
        return [lignes[debut], ...(fin < 0 ? suite : suite.slice(0, fin))].join("\n");
      })()
    : enonce;
  if (!zone) return null;
  const marques = [...zone.matchAll(/(^|[\s(])([A-D])\)\s*/g)];
  let choix: ChoixQcm[] = marques.map((m, i) => {
    const debut = (m.index ?? 0) + m[0].length;
    const fin = i + 1 < marques.length ? marques[i + 1].index ?? zone.length : zone.length;
    const texte = zone.slice(debut, fin).split("\n")[0].trim().replace(/[;,.]$/, "").trim();
    return { lettre: m[2], texte };
  });
  if (choix.length < 2) {
    // « Quelle opération est bien posée ? A ou B ? » : des lettres seules.
    const seules = [...new Set([...zone.matchAll(/(?<![\p{L}\d])([A-D])(?![\p{L}\d)])/gu)].map((m) => m[1]))].sort();
    choix = seules.map((lettre) => ({ lettre, texte: "" }));
  }
  const lettres = choix.map((c) => c.lettre);
  const sansDoublon = new Set(lettres).size === lettres.length;
  const contientLaBonne = formes.every((f) => lettres.includes(f.trim()));
  return choix.length >= 2 && sansDoublon && contientLaBonne ? choix : null;
}

function Apercu({ saisie }: { saisie: string }) {
  const html = useMemo(() => {
    // 24/11/2026 — un nombre ou des mots tapés tels quels (« 3608 », « mille »)
    // se répétaient à l'identique sous la case : l'aperçu ne sert qu'aux
    // écritures mathématiques (fraction, puissance, ×, ÷, π…).
    // Aussi une liste séparée par des points-virgules (« 121 ; 0,36 ; 1,44 »).
    if (/^[\p{L}\d\s.,;'’-]*$/u.test(saisie)) return null;
    const ligne = saisieEnLatex(saisie)[0];
    if (!ligne) return null;
    try {
      return katex.renderToString(ligne, { throwOnError: true });
    } catch {
      return null;
    }
  }, [saisie]);
  if (!html) return null;
  return <div className="overflow-x-auto px-1 text-sm text-slate-700" dangerouslySetInnerHTML={{ __html: html }} />;
}

export const EVENEMENT_REPONSE_EXERCICE = "eleveai:reponse-exercice";

export default function ReponseExercice({
  reponses,
  idBase,
  clavierMaths,
  classe,
  enonce,
}: {
  /** L'énoncé de l'exercice : on y lit les choix d'un QCM. */
  enonce?: string;
  reponses: ReponseAttendue[];
  /** Unique sur la page, pour les `id` des champs. */
  idBase: string;
  clavierMaths: boolean;
  /** La classe de la fiche : le clavier n'offre que les touches de son niveau. */
  classe: string;
}) {
  const [saisies, setSaisies] = useState<string[]>(() => reponses.map(() => ""));
  const qcm = useMemo(() => reponses.map((r) => choixDuQcm(r, enonce)), [reponses, enonce]);
  // Le clavier ne sert à rien quand tout l'exercice se répond en touchant.
  const toutQcm = qcm.every(Boolean);
  const [clavier, setClavier] = useState(clavierMaths);
  const [verdicts, setVerdicts] = useState<boolean[] | null>(null);
  const champs = useRef<(HTMLInputElement | null)[]>([]);
  const actif = useRef(0);

  function changer(k: number, valeur: string) {
    setSaisies((s) => s.map((x, j) => (j === k ? valeur : x)));
    setVerdicts(null);
  }

  function appuyer(t: ToucheMaths) {
    const k = actif.current;
    const el = champs.current[k];
    const texte = saisies[k];
    const debut = el?.selectionStart ?? texte.length;
    const fin = el?.selectionEnd ?? texte.length;
    changer(k, texte.slice(0, debut) + t.inserer + texte.slice(fin));
    const pos = debut + (t.curseur ?? t.inserer.length);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(pos, pos);
    });
  }

  function valider() {
    const v = reponses.map((r, k) => saisieJuste(saisies[k], selonLaClasse(r, classe)));
    setVerdicts(v);
    // ⭐ 24/11/2026 : la fiche compte les réponses pour « Enregistrer ma
    // séance » (EnregistrerSeanceExercices). Un exercice = une question,
    // juste si toutes ses cases le sont.
    try {
      window.dispatchEvent(
        new CustomEvent(EVENEMENT_REPONSE_EXERCICE, { detail: { id: idBase, juste: v.every(Boolean) } })
      );
    } catch {
      /* navigateur sans CustomEvent : la fiche ne compte pas, rien d'autre ne casse. */
    }
  }

  const rempli = saisies.some((s) => s.trim());
  const nbJustes = verdicts?.filter(Boolean).length ?? 0;
  const tout = verdicts !== null && nbJustes === reponses.length;

  return (
    <div className="screen-only flex min-w-0 flex-col gap-2 self-start rounded-2xl border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="whitespace-nowrap text-sm font-black text-slate-700">Ma réponse</p>
        {clavierMaths && !toutQcm ? (
          <button
            type="button"
            onClick={() => setClavier((v) => !v)}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-0.5 text-xs font-bold text-slate-500 hover:bg-slate-200"
            aria-pressed={clavier}
          >
            <Keyboard className="h-3.5 w-3.5" />
            {clavier ? "Masquer le clavier" : "Clavier maths"}
          </button>
        ) : null}
      </div>

      {reponses.map((r, k) => {
        const v = verdicts?.[k];
        const choix = qcm[k];
        if (choix) {
          return (
            <div key={k} className="min-w-0">
              <div className="flex items-start gap-2">
                {r.question ? (
                  <span className="min-w-7 shrink-0 pt-1.5 text-sm font-black text-slate-600">{r.question}</span>
                ) : null}
                <div
                  role="radiogroup"
                  aria-label={r.question ? `Réponse ${r.question}` : "Ma réponse"}
                  className="flex min-w-0 flex-1 flex-wrap gap-1.5"
                >
                  {choix.map((c) => {
                    const choisi = saisies[k] === c.lettre;
                    return (
                      <button
                        key={c.lettre}
                        type="button"
                        role="radio"
                        aria-checked={choisi}
                        onClick={() => changer(k, c.lettre)}
                        className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl border-2 px-2.5 py-1 text-left text-sm font-bold transition active:scale-95 ${
                          choisi
                            ? v === true
                              ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                              : v === false
                                ? "border-rose-400 bg-rose-50 text-rose-900"
                                : "border-sky-500 bg-sky-50 text-sky-900"
                            : "border-slate-200 bg-white text-slate-700 hover:border-sky-300"
                        }`}
                      >
                        <span className="font-black">{c.lettre}</span>
                        {c.texte && c.texte.length <= 40 ? (
                          <span className="font-semibold">
                            <TexteMath>{c.texte}</TexteMath>
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                {v === true ? <CheckCircle2 className="mt-1.5 h-5 w-5 shrink-0 text-emerald-500" aria-label="juste" /> : null}
                {v === false ? <XCircle className="mt-1.5 h-5 w-5 shrink-0 text-rose-500" aria-label="pas encore" /> : null}
              </div>
            </div>
          );
        }
        return (
          <div key={k} className="min-w-0">
            <div className="flex items-center gap-2">
              {r.question ? (
                <label htmlFor={`${idBase}-${k}`} className="min-w-7 shrink-0 text-sm font-black text-slate-600">
                  {r.question}
                </label>
              ) : null}
              <input
                id={`${idBase}-${k}`}
                ref={(el) => {
                  champs.current[k] = el;
                }}
                value={saisies[k]}
                onFocus={() => (actif.current = k)}
                onChange={(e) => changer(k, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") valider();
                }}
                maxLength={200}
                autoComplete="off"
                aria-label={r.question ? `Réponse ${r.question}` : "Ma réponse"}
                className={`min-w-0 flex-1 rounded-xl border bg-white px-3 py-1.5 font-mono text-sm text-slate-900 outline-none focus:ring-2 focus:ring-sky-100 ${
                  v === true ? "border-emerald-400" : v === false ? "border-rose-400" : "border-slate-300 focus:border-sky-400"
                }`}
              />
              {v === true ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" aria-label="juste" /> : null}
              {v === false ? <XCircle className="h-5 w-5 shrink-0 text-rose-500" aria-label="pas encore" /> : null}
            </div>
            {clavierMaths && saisies[k].trim() ? (
              <div className={r.question ? "pl-9" : ""}>
                <Apercu saisie={saisies[k]} />
              </div>
            ) : null}
          </div>
        );
      })}

      {clavier && !toutQcm ? (
        <div className="grid grid-cols-6 gap-1" role="group" aria-label="Clavier maths">
          {touchesPourClasse(classe).map((t) => (
            <button
              key={t.label}
              type="button"
              title={t.titre}
              aria-label={t.titre}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => appuyer(t)}
              className="rounded-lg border border-slate-200 bg-white py-1.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-sky-300 hover:bg-sky-50 active:scale-95"
            >
              {t.label}
            </button>
          ))}
        </div>
      ) : null}

      <button
        type="button"
        onClick={valider}
        disabled={!rempli}
        className="inline-flex items-center justify-center gap-2 self-end rounded-full bg-sky-500 px-4 py-2 text-sm font-black text-white shadow-md shadow-sky-500/30 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CheckCircle2 className="h-4 w-4" />
        Valider
      </button>

      {verdicts ? (
        <p
          role="status"
          className={`flex items-center gap-1.5 rounded-xl border p-2.5 text-sm font-bold ${
            tout
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-amber-200 bg-amber-50 text-amber-900"
          }`}
        >
          {tout ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <CircleAlert className="h-4 w-4 shrink-0" />}
          {tout
            ? "Bravo, c'est juste !"
            : reponses.length > 1
              ? `${nbJustes} sur ${reponses.length} : relis le rappel de cours et retente.`
              : "Pas encore : relis le rappel de cours et retente."}
        </p>
      ) : null}
    </div>
  );
}
