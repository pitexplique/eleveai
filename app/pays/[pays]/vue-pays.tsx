// /pays/<pays> — le programme officiel d'un pays francophone, contenu par
// contenu, avec les compétences du coach qui le travaillent (matrice
// lib/programmes-pays). Version d'étude le 22/10/2026 ; INDEXÉE depuis le
// 25/10/2026 (6 pays, programmes officiels relevés, voir generateMetadata).
// Même habillage que la page du coach France (/coach-ia/maths) — Frédéric :
// « même css que coach France » : fond clair, une carte blanche par domaine,
// GO vert pour lancer la série.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Play } from "lucide-react";
import SelecteurPays from "@/components/SelecteurPays";
import { OFFRE_PAYS } from "@/lib/tarifs";
import RessourcesMicro from "@/components/pays/RessourcesMicro";
import { ficheExercicesHrefPourCoach } from "@/lib/fiches-exercices/registre";
import { ficheHrefPourCoach } from "@/lib/fiches/registre";
import { getMicroLabelMap, getNotionMicroMap, type Classe } from "@/lib/tutor-v4/catalog";
import { displayParamForClasse } from "@/lib/tutor-v4/displayMode";
import { CLASSES_PAYS, infoPays, programmesDuPays } from "@/lib/programmes-pays/pays";
import type { ContenuPays, Couverture, ProgrammePays, RenvoiMicro } from "@/lib/programmes-pays/types";

// ⭐ 25/10/2026 — Frédéric : « écris le sitemap de Google pour qu'il sache
// qu'on fait programme francophone, Maroc, etc. ». La page sort de l'étude :
// INDEXÉE, une adresse par classe du pays, au sitemap (app/sitemap.ts).
// 12/12/2026 : plus de « ?classe= » ; /pays/<pays>/<classe> (pages page.tsx et
// [classe]/page.tsx, qui redirigent les anciennes adresses en permanent).
/** L'adresse d'une classe du pays (12/12/2026, Frédéric : « les pays devraient
 *  avoir leur propre URL », Google signalait les adresses à « ?classe= »).
 *  La première classe est servie par /pays/<pays> : une seule adresse pour elle ;
 *  les autres par /pays/<pays>/<classe>. */
export function hrefClassePays(slug: string, cle: string): string {
  const premiere = programmesDuPays(slug as Parameters<typeof programmesDuPays>[0])[0];
  return premiere && premiere.cle === cle ? `/pays/${slug}` : `/pays/${slug}/${encodeURIComponent(cle)}`;
}

/** Une clé de classe connue du pays (prête ou encore grisée). */
export function classeConnue(slug: string, cle: string): boolean {
  const info = infoPays(slug);
  return !!info && CLASSES_PAYS[info.slug].some((g) => g.classes.some((c) => c.cle === cle));
}

export function metadataPays(pays: string, classe?: string): Metadata {
  const info = infoPays(pays);
  if (!info) return {};
  const programmes = programmesDuPays(info.slug);
  const p = programmes.find((x) => x.cle === classe) ?? (classe ? null : programmes[0]);
  const du = DU_PAYS[info.slug] ?? `de ${info.nom}`;
  const cle = p?.cle ?? classe ?? "";
  const lib = cle ? classeDansTitre(info.slug, cle) : "";
  const niveau = p ? `, ${p.niveau}` : lib ? `, ${lib}` : "";
  // 12/12/2026 : le titre dit d'abord ce que tapent les gens (« maths 6e
  // Sénégal », « maths 9H Suisse », « maths 2e Bac Maroc ») ; le niveau
  // officiel complet reste dans la description.
  return {
    title: `Maths ${lib} ${NOM_COURT[info.slug] ?? info.nom} : programme officiel, exercices corrigés et vidéos`,
    description: `Le programme officiel de mathématiques ${du}${niveau}, point par point, en français : pour chaque notion, une série d'exercices corrigés, une fiche de cours et des vidéos, vérifiées par un professeur. Gratuit.`,
    alternates: { canonical: p ? hrefClassePays(info.slug, p.cle) : `/pays/${info.slug}/${encodeURIComponent(classe ?? "")}` },
    // Une classe encore grisée (sans matrice) n'est pas indexée.
    robots: p ? { index: true, follow: true } : { index: false, follow: true },
  };
}

/** Le nom du pays dans les titres, tel qu'on le cherche (12/12/2026). */
export const NOM_COURT: Record<string, string> = {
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

/** « au Sénégal », « en Suisse romande » : le h1 dit le pays (12/12/2026). */
export const EN_PAYS: Record<string, string> = {
  suisse: "en Suisse romande",
  belgique: "en Belgique",
  quebec: "au Québec",
  maroc: "au Maroc",
  senegal: "au Sénégal",
  "cote-divoire": "en Côte d'Ivoire",
  benin: "au Bénin",
  cameroun: "au Cameroun",
  "rd-congo": "en RD Congo",
  djibouti: "à Djibouti",
};

/** La classe dans le titre, avec les mots du pays (12/12/2026) : « 9H »,
 *  « 1re secondaire », « Secondaire 4 », « 1AC », « 2e Bac », « Tle S2 »,
 *  « CP1 ». */
export function classeDansTitre(slug: string, cle: string): string {
  const n = Number(cle.match(/\d+/)?.[0] ?? 0);
  const ordinal = `${n}${n === 1 ? "re" : "e"}`;
  if (slug === "belgique" && /^[ps]\d$/.test(cle)) return `${ordinal} ${cle[0] === "p" ? "primaire" : "secondaire"}`;
  if (slug === "quebec") return cle.startsWith("sec-") ? `Secondaire ${n}` : `${ordinal} année du primaire`;
  if (slug === "maroc" && cle === "tc") return "Tronc commun";
  if (slug === "senegal") {
    const p = programmesDuPays(slug).find((x) => x.cle === cle);
    if (p) return p.niveau;
  }
  return CLASSES_PAYS[slug as keyof typeof CLASSES_PAYS]?.flatMap((g) => g.classes).find((c) => c.cle === cle)?.court ?? cle;
}

const LIBELLE_CLASSE: Record<string, string> = {
  "6e": "6e", "5e": "5e", "4e": "4e", "3e": "3e",
  seconde: "2de", premiere: "1re", "premiere-spe": "1re spé", "terminale-spe": "Tle spé", stmg: "Tle STMG",
};

/** « Programme du … » : l'article de chaque pays. */
const DU_PAYS: Record<string, string> = {
  maroc: "du Maroc",
  quebec: "du Québec",
  senegal: "du Sénégal",
  belgique: "de la Fédération Wallonie-Bruxelles",
  suisse: "de Suisse romande",
  "cote-divoire": "de Côte d'Ivoire",
  benin: "du Bénin",
  cameroun: "du Cameroun",
  "rd-congo": "de la RD Congo",
  djibouti: "de Djibouti",
};

const BADGE: Record<Couverture, { texte: string; cls: string }> = {
  complete: { texte: "Couvert", cls: "border-green-300 bg-green-50 text-green-800" },
  partielle: { texte: "En partie", cls: "border-orange-300 bg-orange-50 text-orange-700" },
  absente: { texte: "Bientôt", cls: "border-slate-300 bg-slate-50 text-slate-600" },
  "hors-coach": { texte: "Travail de classe", cls: "border-sky-200 bg-sky-50 text-sky-700" },
};

function lienMicro(
  r: RenvoiMicro,
): { href: string; label: string; notion: string; ficheHref: string | null; exercicesHref: string | null } | null {
  const classe = r.classe as Classe;
  const notion = Object.entries(getNotionMicroMap(classe, "maths", { tout: true })).find(([, ms]) => ms.includes(r.micro))?.[0];
  if (!notion) return null;
  return {
    href: `/coach/serie?classe=${classe}&matiere=maths&notion=${notion}&microId=${r.micro}&${displayParamForClasse(classe)}`,
    label: getMicroLabelMap(classe)[r.micro] ?? r.micro,
    notion,
    ficheHref: ficheHrefPourCoach("maths", classe, notion) ?? null,
    exercicesHref: ficheExercicesHrefPourCoach("maths", classe, notion) ?? null,
  };
}

function couverture(p: ProgrammePays): number {
  const travaillables = p.contenus.filter((c) => c.couverture !== "hors-coach");
  const points = travaillables.reduce(
    (s, c) => s + (c.couverture === "complete" ? 1 : c.couverture === "partielle" ? 0.5 : 0),
    0,
  );
  return Math.round((100 * points) / travaillables.length);
}

function Contenu({ c }: { c: ContenuPays }) {
  const badge = BADGE[c.couverture];
  return (
    <article>
      <h3 className="flex flex-wrap items-baseline gap-2 text-base font-bold text-slate-800">
        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-bold text-slate-600">{c.code}</span>
        <span className="min-w-0 flex-1">{c.texte}</span>
        <span className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-semibold ${badge.cls}`}>
          {badge.texte}
        </span>
      </h3>
      {c.micros.length > 0 ? (
        <ul className="mt-2 space-y-1.5 pl-1">
          {c.micros.map((r) => {
            const lien = lienMicro(r);
            if (!lien) return null;
            return (
              <li key={`${r.classe}-${r.micro}`} className="flex flex-wrap items-center gap-1">
                <Link
                  prefetch={false}
                  href={lien.href}
                  className="group flex min-w-0 flex-1 items-center gap-2 rounded-xl px-2 py-1.5 text-sm text-slate-700 transition hover:bg-slate-50"
                >
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-600 px-2.5 py-1 text-xs font-black tracking-wide text-white shadow-sm transition group-hover:bg-green-700">
                    GO
                    <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                  </span>
                  <span className="shrink-0 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs font-bold text-slate-500">
                    {LIBELLE_CLASSE[r.classe] ?? r.classe}
                  </span>
                  <span>{lien.label}</span>
                </Link>
                <RessourcesMicro
                  classe={r.classe}
                  notion={lien.notion}
                  micro={r.micro}
                  ficheHref={lien.ficheHref}
                  exercicesHref={lien.exercicesHref}
                />
              </li>
            );
          })}
        </ul>
      ) : null}
    </article>
  );
}

export function VuePays({ pays, classe }: { pays: string; classe?: string }) {
  const info = infoPays(pays);
  if (!info) notFound();
  const programmes = programmesDuPays(info.slug);
  // La classe demandée, sinon la première qui a sa matrice.
  const p = programmes.find((x) => x.cle === classe) ?? (classe ? null : programmes[0]);
  const groupes = CLASSES_PAYS[info.slug];
  const classeCourante = classe ?? p?.cle;
  const courtCourant = groupes.flatMap((g) => g.classes).find((c) => c.cle === classeCourante)?.court;
  const domaines = p ? [...new Set(p.contenus.map((c) => c.domaine))] : [];

  return (
    <main className="min-h-screen bg-[#f5f8ef] text-slate-800">
      <div className="flex min-h-screen">
        {/* LA COLONNE DES CLASSES DU PAYS, comme celle du coach France —
            Frédéric : « tu cliques sur France tu as les classes et les
            notions, tu cliques sur Ontario c'est la même chose ». Une classe
            dont la matrice n'est pas encore faite reste grisée. */}
        <aside className="hidden w-28 shrink-0 border-r border-slate-200 bg-white md:flex md:flex-col md:items-center md:gap-2 md:py-4">
          {groupes.map((g) => (
            <div key={g.titre} className="flex shrink-0 flex-col items-center gap-1.5">
              <span className="text-[10px] font-black uppercase tracking-wide text-slate-400">{g.titre}</span>
              {g.classes.map((c) => {
                const prete = programmes.some((x) => x.cle === c.cle);
                const active = c.cle === classeCourante;
                const forme = "flex h-12 min-w-12 shrink-0 items-center justify-center rounded-full border px-2 text-center text-sm font-bold leading-tight transition";
                return prete ? (
                  <Link
                    key={c.cle}
                    prefetch={false}
                    href={hrefClassePays(info.slug, c.cle)}
                    className={`${forme} ${active ? "border-sky-500 bg-sky-500 text-white" : "border-slate-200 bg-white text-orange-500 hover:bg-orange-50"}`}
                  >
                    {c.court}
                  </Link>
                ) : (
                  <Link
                    key={c.cle}
                    prefetch={false}
                    href={hrefClassePays(info.slug, c.cle)}
                    title="Bientôt"
                    className={`${forme} ${active ? "border-slate-400 bg-slate-400 text-white" : "border-slate-100 bg-slate-50 text-slate-300 hover:bg-slate-100"}`}
                  >
                    {c.court}
                  </Link>
                );
              })}
            </div>
          ))}
        </aside>

        <section className="w-full px-4 py-5 sm:px-6 lg:px-8">
          <header className="mb-6 border-b border-slate-200 pb-5">
            <h1 className="mt-1 text-4xl font-bold tracking-tight text-orange-500 sm:text-5xl">
              Maths {p?.niveau ?? courtCourant ?? ""} {EN_PAYS[info.slug] ?? ""}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
              Programme {DU_PAYS[info.slug] ?? `de ${info.nom}`} : séries
              d&apos;exercices avec correction et score&nbsp;!
            </p>
            {/* ⭐ 02/11/2026 : l'offre en FCFA (familles, visio, écoles) vit sur
                /offre/<pays> — Sénégal et Côte d'Ivoire seulement. */}
            {OFFRE_PAYS[info.slug] && (
              <Link prefetch={false} href={`/offre/${info.slug}`} className="mt-2 inline-block text-sm font-bold text-sky-700 underline">
                Le suivi famille et l&apos;offre aux écoles {DU_PAYS[info.slug] ?? `de ${info.nom}`} →
              </Link>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <SelecteurPays paysActuel={info.slug} />
              {p ? (
                <>
                  <span className="rounded-full border border-orange-300 bg-white px-4 py-2 text-sm font-semibold text-orange-600">
                    {p.contenus.length} contenus
                  </span>
                  <span className="rounded-full border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-700">
                    Couvert à {couverture(p)} %
                  </span>
                  <a
                    href={p.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Programme officiel{p.codeCours ? ` ${p.codeCours}` : ""}
                  </a>
                </>
              ) : null}
              <span className="rounded-full border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800">
                Version d&apos;étude
              </span>
            </div>
            {/* Sur téléphone la colonne est cachée, comme dans le coach : les
                classes passent en pastilles sous le titre. */}
            <div className="mt-4 flex flex-wrap gap-1.5 md:hidden">
              {groupes.flatMap((g) => g.classes).map((c) => (
                <Link
                  key={c.cle}
                  prefetch={false}
                  href={hrefClassePays(info.slug, c.cle)}
                  className={`rounded-full border px-3 py-1 text-sm font-bold ${
                    c.cle === classeCourante
                      ? "border-sky-500 bg-sky-500 text-white"
                      : programmes.some((x) => x.cle === c.cle)
                      ? "border-slate-200 bg-white text-orange-500"
                      : "border-slate-100 bg-slate-50 text-slate-300"
                  }`}
                >
                  {c.court}
                </Link>
              ))}
            </div>
          </header>

          {p ? (
            <div className="gap-6 lg:columns-2">
              {domaines.map((d) => {
                const contenus = p.contenus.filter((c) => c.domaine === d);
                return (
                  <section key={d} className="mb-8 break-inside-avoid rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h2 className="text-xl font-bold text-teal-700">{d}</h2>
                      <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">{contenus.length}</span>
                    </div>
                    <div className="space-y-5">
                      {contenus.map((c) => (
                        <Contenu key={c.code} c={c} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-6 text-slate-600 shadow-sm ring-1 ring-slate-200">
              Le programme de cette classe est en préparation. Les classes déjà prêtes sont en orange dans la colonne.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
