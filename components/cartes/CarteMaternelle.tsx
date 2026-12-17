// ─── La carte mentale DESSINÉE d'une notion de maternelle, A4 (17/12/2026) ────
// Frédéric : « crée une session carte mentale dessinée pour PS, MS et GS ».
// L'enfant ne lit pas : quatre bulles au plus par page, un grand dessin dans
// chacune, et une phrase très courte que l'adulte lit à voix haute. Au dos,
// l'enfant dessine à son tour ; le bandeau EleveAI parle au parent.
// `aDessiner` (?version=a-completer) : les mêmes bulles, vides, pour dessiner.
import { Fragment } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import BoutonImprimer from "@/components/BoutonImprimer";
import DessinMaternelle from "@/components/cartes/DessinMaternelle";
import type { BulleMaternelle } from "@/lib/cartes/maternelle/outils";

const FEUILLE =
  "flex flex-col bg-white aspect-[210/297] min-w-[210mm] p-[4.76%] print:min-w-0 shadow-md ring-1 ring-slate-200 print:aspect-auto print:h-[276mm] print:p-[0.5mm] print:shadow-none print:ring-0 break-inside-avoid";
const SUIVANTE = "mt-8 print:mt-0 print:break-before-page";
// Une couleur par bulle, douce : l'enfant montre « la bulle verte ».
const TEINTES = [
  { bord: "border-amber-400", fond: "bg-amber-50", numero: "bg-amber-400 text-amber-950" },
  { bord: "border-sky-400", fond: "bg-sky-50", numero: "bg-sky-500 text-white" },
  { bord: "border-emerald-400", fond: "bg-emerald-50", numero: "bg-emerald-500 text-white" },
  { bord: "border-rose-400", fond: "bg-rose-50", numero: "bg-rose-400 text-white" },
];

type Props = { cle: string; notion: string; classe: string; bulles: BulleMaternelle[]; aDessiner: boolean };

// Des dessins tout en longueur (files, bandes, colliers) : les bulles prennent
// toute la largeur de la page, trois au plus par page.
const EN_LONGUEUR = new Set(["gs/rang", "gs/motifs", "ms/rang", "ms/motifs", "ps/motifs"]);

/** Jamais de ponctuation double seule en début de ligne. */
const insecable = (t: string) => t.replace(/ ([:;!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

/** 5 → 3 + 2, 6 → 3 + 3, 7 → 4 + 3 : quatre bulles au plus par page. */
function enFaces<T>(liste: T[], max: number): T[][] {
  const nb = Math.ceil(liste.length / max);
  const faces: T[][] = [];
  for (let f = 0, i = 0; f < nb; f++) {
    const t = Math.ceil((liste.length - i) / (nb - f));
    faces.push(liste.slice(i, i + t));
    i += t;
  }
  return faces;
}

function Bulle({ b, numero, large, aDessiner }: { b: BulleMaternelle; numero: number; large: boolean; aDessiner: boolean }) {
  const t = TEINTES[(numero - 1) % TEINTES.length];
  return (
    <section data-bulle className={`relative flex min-h-0 min-w-0 flex-[1_1_0] flex-col rounded-3xl border-[4px] ${t.bord} bg-white px-3 pb-2 pt-2`}>
      <p className="flex items-center gap-2 text-[13px] font-bold leading-tight text-slate-600">
        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[13px] font-black ${t.numero} [print-color-adjust:exact]`}>{numero}</span>
        {b.titre}
      </p>
      <div className={`mt-1 flex min-h-0 flex-1 ${large ? "px-2" : ""}`}>{aDessiner ? null : <DessinMaternelle rangs={b.rangs} />}</div>
      {aDessiner ? null : (
        <p className={`mt-1.5 flex min-h-[2.9em] items-center justify-center rounded-2xl ${t.fond} px-2 py-1 text-center text-balance text-[16px] font-bold leading-snug text-slate-900 [print-color-adjust:exact]`}>{insecable(b.phrase)}</p>
      )}
    </section>
  );
}

function Centre({ notion }: { notion: string }) {
  return (
    <div className="relative z-10 mx-auto -my-1 flex min-h-[17mm] w-[52%] shrink-0 items-center justify-center rounded-[50%] border-[4px] border-teal-600 bg-teal-50 px-5 py-2 text-center text-balance text-[21px] font-black leading-tight text-teal-900 [print-color-adjust:exact]">
      {notion}
    </div>
  );
}

function Face({ notion, bulles, debut, aDessiner, enLongueur }: { notion: string; bulles: BulleMaternelle[]; debut: number; aDessiner: boolean; enLongueur: boolean }) {
  // Deux bulles : l'une au-dessus de l'autre, en pleine largeur ; sinon deux en haut.
  const haut = enLongueur || bulles.length === 2 ? 1 : 2;
  // En longueur, une bulle à deux rangées de dessins prend plus de hauteur que ses voisines.
  const rangee = (liste: BulleMaternelle[], d: number) => (
    <div className="relative z-10 flex min-h-0 gap-3" style={{ flex: `${enLongueur && liste[0].rangs.length > 1 ? 1.5 : 1} 1 0` }}>
      {liste.map((b, i) => (
        <Bulle key={i} b={b} numero={d + i + 1} large={liste.length === 1} aDessiner={aDessiner} />
      ))}
    </div>
  );
  return (
    <div data-carte className="relative flex min-h-0 flex-1 flex-col gap-3">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {(enLongueur || bulles.length === 2 ? [[50, 20], [50, 80]] : bulles.length === 3 ? [[25, 25], [75, 25], [50, 80]] : [[25, 25], [75, 25], [25, 75], [75, 75]]).map(([x, y], i) => (
          <line key={i} x1={50} y1={50} x2={x} y2={y} stroke="#0d9488" strokeWidth={4} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {rangee(bulles.slice(0, haut), debut)}
      <Centre notion={notion} />
      {enLongueur ? bulles.slice(1).map((b, i) => <Fragment key={i}>{rangee([b], debut + 1 + i)}</Fragment>) : rangee(bulles.slice(haut), debut + haut)}
    </div>
  );
}

function PubParent({ cle }: { cle: string }) {
  const [classe, notion] = cle.split("/");
  const lien = `https://eleveai.fr/coach/serie?classe=${classe}&matiere=maths&notion=${notion}`;
  return (
    <aside data-pub className="mt-4 flex shrink-0 items-center gap-3 rounded-2xl border-2 border-teal-600 bg-teal-50 px-3 py-2 [print-color-adjust:exact]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/cahier-vacances/ti-margo.png" alt="" className="h-[22mm] w-auto shrink-0" />
      <div className="min-w-0 flex-1 text-[14px] leading-snug text-teal-950">
        <p className="text-[17px] font-black leading-tight">On joue avec Ti Margo ?</p>
        <p className="mt-0.5">Le Coach pose la question à voix haute, votre enfant touche un dessin. Cinq minutes, à côté de vous.</p>
        <p className="mt-1 inline-block rounded-lg bg-teal-600 px-2 py-0.5 text-[15px] font-black text-white [print-color-adjust:exact]">eleveai.fr/maternelle</p>
      </div>
      <a href={lien} className="flex shrink-0 flex-col items-center" aria-label="Ouvrir cette notion dans le Coach">
        <QRCodeSVG value={lien} size={72} level="M" marginSize={0} className="h-[20mm] w-[20mm] bg-white" />
        <span className="mt-0.5 text-[10px] font-bold text-teal-800">Cette notion</span>
      </a>
    </aside>
  );
}

export default function CarteMaternelle({ cle, notion, classe, bulles, aDessiner }: Props) {
  const faces = enFaces(bulles, EN_LONGUEUR.has(cle) ? 3 : 4);
  const onglet = (actif: boolean) => `rounded-xl px-3 py-1.5 font-bold ${actif ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-800 hover:bg-slate-200"}`;
  return (
    <div className="bg-slate-100 print:bg-white">
      <main data-bilan className="mx-auto max-w-4xl overflow-x-auto px-4 py-6 text-slate-900 print:max-w-none print:overflow-visible print:px-0 print:py-0">
        <style>{`@media print { @page { size: A4; margin: 10mm; } body:has([data-bilan]) header.sticky, body:has([data-bilan]) > footer, body:has([data-bilan]) > * > footer { display: none !important; } }`}</style>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link href="/cartes-mentales" className="text-sm font-bold text-teal-700 hover:underline">
            ← Toutes les cartes mentales
          </Link>
          <BoutonImprimer />
        </div>
        <div className="mb-5 rounded-2xl bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm ring-1 ring-slate-200 print:hidden">
          <p>
            <strong className="text-slate-900">{notion}</strong>, maths {classe}. Montrez un dessin, lisez la phrase, et laissez votre enfant raconter ce qu&apos;il voit.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/cartes-mentales/maths/${cle}`} className={onglet(!aDessiner)} aria-current={!aDessiner ? "page" : undefined}>
              Carte en dessins
            </Link>
            <Link href={`/cartes-mentales/maths/${cle}?version=a-completer`} className={onglet(aDessiner)} aria-current={aDessiner ? "page" : undefined} rel="nofollow">
              Carte vide, à dessiner
            </Link>
          </div>
        </div>

        {faces.map((f, k) => (
          <section key={k} className={`${FEUILLE} ${k > 0 ? SUIVANTE : ""}`} data-face>
            <p className="mb-2 flex items-baseline justify-between text-xs font-bold text-slate-500">
              <span>EleveAI · Carte mentale · Maths {classe}</span>
              {aDessiner ? <span className="text-sm">Prénom : <span className="inline-block w-40 border-b border-slate-400" /></span> : <span>{`Page ${k + 1} sur ${faces.length}`}</span>}
            </p>
            <Face notion={notion} bulles={f} debut={faces.slice(0, k).reduce((s, x) => s + x.length, 0)} aDessiner={aDessiner} enLongueur={EN_LONGUEUR.has(cle)} />
          </section>
        ))}

        <section className={`${FEUILLE} ${SUIVANTE}`} data-face>
          <h2 className="text-center text-xl font-black text-teal-900">À toi de dessiner !</h2>
          <p className="mt-1 text-center text-[15px] text-slate-700">« {notion} » : dessine ce que tu as aimé, puis raconte ton dessin.</p>
          <div className="mt-3 min-h-0 flex-1 rounded-3xl border-[4px] border-dashed border-teal-400" />
          <PubParent cle={cle} />
        </section>
      </main>
    </div>
  );
}
