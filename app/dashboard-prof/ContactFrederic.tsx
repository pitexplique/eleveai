// ✉️ « ÉCRIVEZ-MOI » (04/12/2026) — Frédéric : « dans le dashboard prof,
// j'aimerais mettre ma photo ou Ti Margo et mon adresse e-mail, qu'on puisse me
// contacter pour des conseils, suggestions ». Même duo que l'en-tête du site.

import Image from "next/image";

const EMAIL = "frederic.lacoste@ac-reunion.fr";
const SUJET = encodeURIComponent("Pour Ti Margo – un mot d'un collègue");

export default function ContactFrederic() {
  return (
    <div className="flex flex-col gap-4 rounded-[2rem] bg-white p-5 text-slate-950 shadow-xl ring-1 ring-amber-200 sm:flex-row sm:items-center">
      <div className="flex shrink-0 items-center gap-1">
        <Image
          src="/images/avatar-frederic-visage.webp"
          alt="Frédéric Lacoste"
          width={240}
          height={240}
          sizes="64px"
          className="h-16 w-16 rounded-full object-cover ring-4 ring-amber-100"
        />
        <span aria-hidden="true" className="text-xl font-black text-slate-400">+</span>
        <Image src="/cahier-vacances/ti-margo.png" alt="Ti Margo" width={1122} height={1402} sizes="56px" className="h-16 w-auto" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-lg font-black">Un conseil, une idée, une question ? Écrivez à Ti Margo !</p>
        <p className="mt-1 text-sm font-semibold text-slate-600">
          Ti Margo transmet tout à Frédéric Lacoste, prof de maths au collège et lycée à La Réunion et créateur
          d&apos;EleveAI. Chaque suggestion de collègue améliore le site.
        </p>
      </div>
      <div className="shrink-0 text-center">
        <a
          href={`mailto:${EMAIL}?subject=${SUJET}`}
          className="block rounded-2xl bg-amber-500 px-5 py-3 text-sm font-black text-white shadow hover:bg-amber-400"
        >
          ✉️ Écrire à Ti Margo
        </a>
        <p className="mt-1 select-all text-xs font-bold text-slate-500">{EMAIL}</p>
      </div>
    </div>
  );
}
