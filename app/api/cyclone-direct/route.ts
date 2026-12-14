// GET /api/cyclone-direct
//
// Les cyclones EN COURS dans le sud-ouest de l'océan Indien, pour le
// simulateur « Dans l'œil du cyclone » (13/12/2026, Bertrand : « il faut qu'il
// aille chercher en temps réel sa position… et laisser sa trace en rouge »).
//
// Source : GDACS (ONU / Commission européenne), qui republie les bulletins du
// CMRS de La Réunion (Météo-France). GDACS n'envoie pas d'en-tête CORS : on
// lit côté serveur, mis en cache 30 min (les bulletins tombent toutes les 6 h).
// ⚠️ Pédagogique : le simulateur rappelle toujours de suivre Météo-France.
import { NextResponse } from "next/server";

// Lue à la demande (jamais au build : GDACS peut mettre > 60 s, build Vercel en erreur le 14/12), cache 30 min.
export const dynamic = "force-dynamic";
const CACHE_S = 1800;

const LISTE = "https://www.gdacs.org/gdacsapi/api/events/geteventlist/EVENTS4APP?eventlist=TC";

type Point = { lon: number; lat: number; date: string };
type Feature = {
  geometry: { type: string; coordinates: unknown };
  properties: Record<string, unknown> & {
    eventtype?: string;
    eventname?: string;
    Class?: string;
    polygonlabel?: string;
    iscurrent?: string;
    datemodified?: string;
    url?: { geometry?: string };
  };
};

// Bassin sud-ouest de l'océan Indien (celui du CMRS de La Réunion).
const dansLeBassin = (lon: number, lat: number) => lat < 0 && lon > 25 && lon < 95;

function centre(poly: number[][]) {
  let lon = 0, lat = 0;
  for (const [x, y] of poly) { lon += x; lat += y; }
  return { lon: lon / poly.length, lat: lat / poly.length };
}

async function lireJson(url: string) {
  const r = await fetch(url, { next: { revalidate: CACHE_S }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`GDACS ${r.status}`);
  return r.json();
}

export async function GET() {
  try {
    const liste = await lireJson(LISTE);
    const tcs = ((liste.features ?? []) as Feature[]).filter((f) => {
      const p = f.properties;
      const c = f.geometry?.coordinates as number[] | undefined;
      return p.eventtype === "TC" && p.iscurrent === "true" && Array.isArray(c) && dansLeBassin(c[0], c[1]);
    });

    const cyclones = [];
    for (const f of tcs) {
      const url = f.properties.url?.geometry;
      if (!url || !url.startsWith("https://www.gdacs.org/")) continue;
      const geo = await lireJson(url);
      const feats = (geo.features ?? []) as Feature[];
      const pos = feats.find((g) => g.properties.Class === "Point_Centroid")?.geometry.coordinates as number[] | undefined;
      // Les points de la route, dans l'ordre (Point_Polygon_Point_0, _1, …).
      const pts: Point[] = feats
        .filter((g) => String(g.properties.Class ?? "").startsWith("Point_Polygon_Point_") && g.geometry.type === "Polygon")
        .sort((a, b) => +String(a.properties.Class).split("_").pop()! - +String(b.properties.Class).split("_").pop()!)
        .map((g) => ({ ...centre((g.geometry.coordinates as number[][][])[0]), date: String(g.properties.polygonlabel ?? "").replace(/[^0-9/: A-Z]/g, "").slice(0, 20) }));
      if (!pos || pts.length === 0) continue;
      // La position actuelle coupe la route : avant = la trace, après = la prévision.
      let i = 0, best = Infinity;
      pts.forEach((p, k) => {
        const d = Math.hypot(p.lon - pos[0], p.lat - pos[1]);
        if (d < best) { best = d; i = k; }
      });
      // Nettoyé : le nom et les dates repartent dans du HTML côté client.
      const nom = String(f.properties.eventname ?? "").replace(/-\d+$/, "").replace(/[^A-Za-zÀ-ÿ0-9 '-]/g, "").slice(0, 20);
      cyclones.push({
        nom,
        position: { lon: pos[0], lat: pos[1], date: pts[i].date },
        trace: pts.slice(0, i + 1),
        prevision: pts.slice(i),
        maj: String(f.properties.datemodified ?? ""),
      });
    }
    return NextResponse.json({ ok: true, source: "GDACS — bulletins du CMRS de La Réunion (Météo-France)", cyclones });
  } catch {
    return NextResponse.json({ ok: false, cyclones: [] }, { status: 200 });
  }
}
