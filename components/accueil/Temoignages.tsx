import Link from "next/link";
import { TEMOIGNAGES } from "@/lib/temoignages";

/** « Ils en parlent » : les vrais mots des élèves et de leurs familles (03/12/2026). */
export default function Temoignages() {
  if (TEMOIGNAGES.length === 0) return null;
  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="text-center text-3xl font-black sm:text-4xl">Ils en parlent</h2>
      <div className={`mt-6 grid gap-5 ${TEMOIGNAGES.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {TEMOIGNAGES.map((t) => (
          <figure
            key={t.date + t.qui}
            className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5 shadow-sm sm:p-6"
          >
            <blockquote className="text-lg leading-relaxed text-slate-800 sm:text-xl">
              <span aria-hidden className="mr-1 text-3xl font-black leading-none text-amber-400">“</span>
              {t.texte}
              <span aria-hidden className="ml-1 text-3xl font-black leading-none text-amber-400">”</span>
            </blockquote>
            <figcaption className="mt-3 text-sm text-slate-600">
              <span className="font-bold text-slate-800">{t.qui}</span>
              {t.source ? <span> · {t.source}</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-5 text-center">
        <Link
          href="/votre-avis"
          className="inline-block rounded-full bg-white px-5 py-2 font-bold text-teal-700 ring-2 ring-teal-200 hover:bg-teal-50"
        >
          ⭐ Toi aussi, donne ton avis
        </Link>
      </p>
    </div>
  );
}
