"use client";

// 🌍 Le pays du prof, sous « Bonjour … » (04/12/2026). France par défaut, et le
// prof peut le changer ici (Frédéric : « mais ils peuvent le changer »).

import { useEffect, useState } from "react";
import { PAYS_OPTIONS } from "@/lib/pays-inscription";

export default function PaysProf({ token }: { token: string }) {
  const [pays, setPays] = useState<string | null>(null);
  const [etat, setEtat] = useState<"" | "ok" | "erreur">("");

  useEffect(() => {
    fetch("/api/prof/pays", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => setPays(d?.ok ? d.pays : null))
      .catch(() => setPays(null));
  }, [token]);

  if (!pays) return null;

  const changer = async (v: string) => {
    const avant = pays;
    setPays(v);
    setEtat("");
    try {
      const r = await fetch("/api/prof/pays", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ pays: v }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d?.ok) throw new Error();
      setEtat("ok");
      setTimeout(() => setEtat(""), 2000);
    } catch {
      setPays(avant);
      setEtat("erreur");
    }
  };

  return (
    <label className="mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-600">
      🌍 Pays :
      <select
        value={pays}
        onChange={(e) => changer(e.target.value)}
        className="rounded-xl border border-slate-300 bg-white px-2 py-1 font-black text-slate-900"
      >
        {PAYS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {etat === "ok" && <span className="text-emerald-700">✅ Enregistré</span>}
      {etat === "erreur" && <span className="text-red-700">Pas enregistré, réessaie plus tard.</span>}
    </label>
  );
}
