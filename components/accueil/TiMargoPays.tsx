// « TI MARGO DANS TON PAYS » sur l'accueil (25/12/2026). Frédéric : « j'aimerais faire
// paraître sur la page d'accueil que Ti Margo s'est adapté à plusieurs pays ».
// Un drapeau par pays, vers sa page /pays/<pays> ; la France en tête, vers les classes
// de l'accueil. Le nombre de classes est compté dans lib/programmes-pays (un pays ou
// une classe ajoutés entrent seuls ici).
// ⛔ On dit ce qui est vrai : les MÊMES dessins animés et exercices, rangés selon le
// programme officiel de chaque pays (matrices de correspondance). Pas de « contenu
// fait pour le pays » : les énoncés ne sont pas réécrits (monnaie, villes).
// Page serveur, sans état.

import Link from "next/link";
import CarteMondePays from "@/components/accueil/CarteMondePays";
import VoyageTiMargo from "@/components/accueil/VoyageTiMargo";
import { PAYS, programmesDuPays } from "@/lib/programmes-pays/pays";

const NOM: Record<string, string> = {
  suisse: "Suisse romande",
  belgique: "Belgique",
  quebec: "Québec",
  maroc: "Maroc",
  senegal: "Sénégal",
  "cote-divoire": "Côte d'Ivoire",
  benin: "Bénin",
  cameroun: "Cameroun",
  "rd-congo": "RD Congo",
  djibouti: "Djibouti",
};

const CARTE =
  "flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-teal-400";

function Drapeau({ slug }: { slug: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/drapeaux/${slug}.svg`}
      alt=""
      width={44}
      height={33}
      loading="lazy"
      className="h-[33px] w-11 shrink-0 rounded-md object-cover ring-1 ring-black/10"
    />
  );
}

export default function TiMargoPays({ className = "" }: { className?: string }) {
  const pays = PAYS.map((p) => ({ slug: p.slug, nom: NOM[p.slug] ?? p.nom, classes: programmesDuPays(p.slug).length })).filter(
    (p) => p.classes > 0,
  );

  return (
    <div className={`rounded-3xl bg-gradient-to-br from-sky-50 via-emerald-50 to-amber-50 p-5 ring-1 ring-sky-200 sm:p-8 ${className}`}>
      <div className="text-center">
        <div className="mx-auto max-w-3xl">
          {/* 25/12, Frédéric : « il faudrait une phrase choc », « Ti Margo s'adapte à chaque pays ». */}
          <h2 className="text-2xl font-black leading-tight text-teal-800 sm:text-4xl">
            Ti Margo s&apos;adapte à <span className="whitespace-nowrap text-orange-600">chaque pays.</span>
          </h2>
          <p className="mt-2 text-lg font-black leading-snug text-slate-800 sm:text-xl">
            Les maths n&apos;ont pas de frontières. Ton programme, si.
          </p>
          <p className="mt-1 text-sm font-bold text-slate-600 sm:text-base">
            {pays.length + 3} pays aujourd&apos;hui : {pays.length + 1} programmes officiels, plus Monaco et Andorre qui suivent
            celui de la France. Les mêmes dessins animés et les mêmes exercices, rangés selon le programme de chacun.
          </p>
        </div>
      </div>

      {/* 25/12 : « une animation qui montre que Ti Margo voyage dans tous les pays, avec des
          connexions entre tous les pays ». Le Ti Margo fixe du titre est parti : il voyage. */}
      <VoyageTiMargo className="mx-auto mt-5 max-w-4xl" />
      {/* 25/12 : « une carte du monde aussi, avec des points rouges sur des pays ». */}
      <CarteMondePays className="mx-auto mt-6 max-w-4xl" />

      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <li>
          <Link prefetch={false} href="#classes" className={CARTE}>
            <Drapeau slug="france" />
            <span className="min-w-0">
              <span className="block font-black leading-tight text-slate-900">France</span>
              <span className="block text-xs font-bold text-slate-500">PS → Terminale</span>
            </span>
          </Link>
        </li>
        {pays.map((p) => (
          <li key={p.slug}>
            <Link prefetch={false} href={`/pays/${p.slug}`} className={CARTE}>
              <Drapeau slug={p.slug} />
              <span className="min-w-0">
                <span className="block font-black leading-tight text-slate-900">{p.nom}</span>
                <span className="block text-xs font-bold text-slate-500">{p.classes} classes</span>
              </span>
            </Link>
          </li>
        ))}
        <li>
          <Link
            prefetch={false}
            href="/pays"
            className="flex h-full items-center justify-center rounded-2xl bg-teal-700 p-3 text-center font-black text-white shadow-sm transition hover:bg-teal-800"
          >
            Tous les pays →
          </Link>
        </li>
      </ul>
    </div>
  );
}
