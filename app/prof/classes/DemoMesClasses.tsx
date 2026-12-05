"use client";

// 🎬 « MES CLASSES » EN EXEMPLE (05/12/2026). Sans compte, le prof ne voyait
// que trois lignes de texte et deux boutons : jamais ce qu'il aura. Il voit
// maintenant une classe d'exemple (« CE2 B ») et la semaine de six élèves,
// telle que le bulletin de la classe la montre.
//
// ⛔ Aucun appel réseau, aucune écriture : tout vient de classeExemple.ts.
// ⛔ Les outils de la classe (en direct, bilan, bulletin, podium, cartes) sont
//    des étiquettes, pas des liens : ces pages demandent un compte.
// ⛔ Aucun prix : les classes offertes seulement (19/11/2026).

import Link from "next/link";
import { FREE_CLASSES_PER_TEACHER } from "@/lib/tarifs";
import { CLASSE_EXEMPLE, ELEVES_EXEMPLE, noteSur20 } from "./classeExemple";

const LIEN_INSCRIPTION = "/auth/signin?type=prof&inscription=1&next=/prof/classes";
const LIEN_CONNEXION = "/auth/signin?type=prof&next=/prof/classes";

const OUTILS = ["🟢 En direct", "📊 Bilan", "📝 Bulletin", "🏆 Podium", "🖨️ Cartes à imprimer"];

function couleurNote(justes: number, questions: number) {
  const r = questions ? justes / questions : 0;
  return r >= 0.8 ? "bg-emerald-100 text-emerald-900" : r >= 0.5 ? "bg-amber-100 text-amber-900" : "bg-red-100 text-red-900";
}

export default function DemoMesClasses() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:py-10">
      <div className="mx-auto max-w-4xl">
        {/* ── Le bandeau : c'est un exemple, et voici comment avoir ses classes ── */}
        <div className="rounded-3xl border-2 border-amber-300 bg-amber-50 p-4 shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-5">
          <p className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
            <span className="mr-2 inline-block rounded-full bg-amber-300 px-3 py-0.5 text-sm font-black uppercase tracking-wide text-amber-950">
              Exemple
            </span>
            Voici une classe de {CLASSE_EXEMPLE.nom.split(" ")[0]}, vue par son prof. Crée ton compte prof pour avoir les tiennes.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-0 sm:shrink-0 sm:flex-col sm:items-end sm:gap-y-1">
            <Link
              href={LIEN_INSCRIPTION}
              className="inline-flex rounded-full bg-violet-700 px-6 py-3 text-base font-black text-white shadow-lg transition hover:bg-violet-800"
            >
              Créer mon compte prof
            </Link>
            <Link href={LIEN_CONNEXION} className="text-sm font-semibold text-slate-600 underline underline-offset-2 hover:text-slate-900">
              J&apos;ai déjà un compte
            </Link>
          </div>
        </div>

        <h1 className="mt-6 text-3xl font-black text-slate-900">Mes classes</h1>
        <p className="mt-2 text-lg font-bold text-violet-800">Tes {FREE_CLASSES_PER_TEACHER} classes sont offertes.</p>
        {/* ⭐ 19/11/2026 — les trois étapes de la porte du tunnel prof, gardées. */}
        <ol className="mt-3 space-y-2 text-slate-700">
          <li><span className="font-black text-violet-700">1.</span> Tu crées ta classe : chaque élève reçoit un code et un mot de passe simple.</li>
          <li><span className="font-black text-violet-700">2.</span> En classe, tu projettes une vidéo ou un problème, puis chacun s&apos;entraîne à son niveau.</li>
          <li><span className="font-black text-violet-700">3.</span> Tu suis tout en direct, et le soir aussi : tu as leurs notes, à copier dans Pronote.</li>
        </ol>

        {/* ── La classe d'exemple, comme la carte d'une vraie classe ── */}
        <article className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <header className="p-4 sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-slate-900">{CLASSE_EXEMPLE.nom}</h2>
                <p className="text-sm text-slate-600">
                  {CLASSE_EXEMPLE.etablissement} · {CLASSE_EXEMPLE.nbEleves} élèves
                </p>
              </div>
              <p className="text-xs font-semibold text-slate-500">
                Code de la classe
                <span className="ml-2 inline-block rounded-lg bg-slate-900 px-3 py-1 align-middle font-mono text-lg font-black tracking-wider text-white">
                  {CLASSE_EXEMPLE.code}
                </span>
              </p>
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-600">Avec ton compte, pour chaque classe :</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {OUTILS.map((o) => (
                <li key={o} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-700">
                  {o}
                </li>
              ))}
            </ul>
          </header>

          <div className="border-t border-slate-200 p-4 sm:p-5">
            <h3 className="text-lg font-black text-slate-900">📝 La semaine de la classe</h3>
            <p className="mt-1 text-sm text-slate-600">
              Six élèves sur {CLASSE_EXEMPLE.nbEleves}. La note se calcule toujours pareil : bonnes réponses ÷ questions × 20.
            </p>
            <ul className="mt-3 space-y-2">
              {ELEVES_EXEMPLE.map((e) => {
                const note = noteSur20(e);
                return (
                  <li key={e.prenom} className="rounded-xl bg-slate-50 px-3 py-2.5 ring-1 ring-slate-100">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-black text-slate-900">{e.prenom}</span>
                      {note ? (
                        <span className={`shrink-0 rounded-lg px-2.5 py-1 text-sm font-black tabular-nums ${couleurNote(e.justes, e.questions)}`}>
                          {note}/20
                        </span>
                      ) : (
                        <span className="shrink-0 rounded-lg bg-slate-200 px-2.5 py-1 text-sm font-black text-slate-600">—</span>
                      )}
                    </div>
                    {note ? (
                      <p className="mt-1 text-sm text-slate-600">
                        {e.seances} séances sur {e.jours} jours · {e.justes} bonnes réponses sur {e.questions} questions
                        <span className="tabular-nums text-slate-500"> ({e.justes} ÷ {e.questions} × 20)</span>
                      </p>
                    ) : (
                      <p className="mt-1 text-sm text-slate-600">Pas de séance cette semaine.</p>
                    )}
                    {e.aRevoir && (
                      <p className="mt-0.5 text-sm">
                        <span className="font-black text-amber-700">À revoir :</span> {e.aRevoir}.
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 rounded-xl bg-violet-50 px-3 py-2.5 text-sm font-semibold text-violet-950 ring-1 ring-violet-100">
              💡 Tu vois d&apos;un coup d&apos;œil qui a travaillé, qui bloque, et sur quoi reprendre en classe.
            </p>
          </div>
        </article>

        {/* ── En bas : le même bouton, pas une autre offre ── */}
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link
            href={LIEN_INSCRIPTION}
            className="inline-flex rounded-full bg-violet-700 px-6 py-3 text-base font-black text-white shadow-lg transition hover:bg-violet-800"
          >
            Créer mon compte prof
          </Link>
          <Link href={LIEN_CONNEXION} className="text-sm font-semibold text-slate-600 underline underline-offset-2 hover:text-slate-900">
            J&apos;ai déjà un compte
          </Link>
        </div>
      </div>
    </main>
  );
}
