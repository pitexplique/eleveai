"use client";

// La vidéothèque entière est dans le suivi famille (décision du 02/11/2026).
// ⛔ Seule la GALERIE se ferme : la page de chaque vidéo reste ouverte, car le
// coach, les fiches et les QR y pointent, en classe. Tant que la vente n'est pas
// ouverte, rien ne change pour personne.
// ⭐ 22/12/2026, Frédéric : « les vidéos seront réservées aux abonnés au bout de 10 clics,
// donc on peut les indexer sur Google ». La galerie ne se ferme donc plus d'emblée : un
// visiteur sans abonnement y ouvre VIDEOS_LIBRES vidéos différentes (comptées sur son
// appareil), puis vient le panneau d'abonnement. Le premier rendu montre TOUJOURS la
// galerie : c'est ce que Google lit.
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

/** Le nombre de vidéos qu'un visiteur sans abonnement ouvre depuis la galerie. */
export const VIDEOS_LIBRES = 10;
const CLE = "eleveai-videos-ouvertes";

function lireOuvertes(): string[] {
  try {
    const l = JSON.parse(window.localStorage.getItem(CLE) ?? "[]");
    return Array.isArray(l) ? l.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export default function GardeVideotheque({
  fermee,
  nbVideos,
  children,
}: {
  fermee: boolean;
  nbVideos: number;
  children: ReactNode;
}) {
  // null : on ne sait pas encore (la galerie reste affichée). true : abonné.
  const [abonne, setAbonne] = useState<boolean | null>(fermee ? null : true);
  const [ouvertes, setOuvertes] = useState<string[]>([]);

  useEffect(() => {
    if (!fermee) return;
    setOuvertes(lireOuvertes());
    (async () => {
      const { data } = await createClient().auth.getSession();
      if (!data.session) return setAbonne(false);
      const r = await fetch("/api/abonnement/statut", {
        headers: { Authorization: `Bearer ${data.session.access_token}` },
      });
      const j = await r.json();
      setAbonne(Boolean(j.acces));
    })().catch(() => setAbonne(false));
  }, [fermee]);

  // Un clic sur une vidéo de la galerie : on note son id (une vidéo revue ne compte pas deux fois).
  const compter = (e: MouseEvent<HTMLDivElement>) => {
    if (!fermee || abonne) return;
    const lien = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="/video/"]');
    const id = lien?.getAttribute("href")?.split("/")[2];
    if (!id) return;
    const liste = lireOuvertes();
    if (liste.includes(id)) return;
    liste.push(id);
    try {
      window.localStorage.setItem(CLE, JSON.stringify(liste));
    } catch {
      /* stockage refusé : on ne bloque pas la vidéo */
    }
    setOuvertes(liste);
  };

  const restantes = VIDEOS_LIBRES - ouvertes.length;
  if (fermee && abonne === false && restantes <= 0) {
    return (
      <section className="mt-6 rounded-3xl bg-white p-8 text-center ring-1 ring-slate-200">
        <h2 className="text-2xl font-black text-slate-900">Toute la vidéothèque : {nbVideos} vidéos</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          Tu as ouvert tes {VIDEOS_LIBRES} vidéos libres. Parcourir toutes les vidéos par classe fait partie du suivi
          famille. La vidéo de chaque micro-compétence reste ouverte à tous dans le coach.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/abonnement" className="rounded-full bg-sky-700 px-6 py-3 font-black text-white hover:bg-sky-800">Voir le suivi famille</Link>
          <Link href="/coach-ia/maths" className="rounded-full px-6 py-3 font-black text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50">Aller au coach</Link>
        </div>
      </section>
    );
  }
  return (
    <div onClickCapture={compter}>
      {fermee && abonne === false ? (
        <p className="mt-3 text-sm font-bold text-slate-600">
          {restantes > 1 ? `Encore ${restantes} vidéos libres` : "Encore 1 vidéo libre"}, puis{" "}
          <Link href="/abonnement" className="text-sky-700 underline underline-offset-2">le suivi famille</Link>.
        </p>
      ) : null}
      {children}
    </div>
  );
}
