// Ce que chaque message de Stripe change dans la table `abonnements` (05/11/2026).
// ⭐ L'accès n'est ouvert QUE par ces messages signés, jamais par la page de retour.
import type Stripe from "stripe";
import { adminSupabase } from "@/lib/server/abonnement";
import { finAnneeScolaire } from "@/lib/tarifs";
import { stripe } from "./serveur";

const idDe = (x: string | { id: string } | null | undefined) => (typeof x === "string" ? x : x?.id ?? null);
const isoDepuis = (secondes: number | null | undefined) =>
  secondes ? new Date(secondes * 1000).toISOString() : null;

async function ecrire(clientId: string, champs: Record<string, unknown>) {
  const { error } = await adminSupabase()
    .from("abonnements")
    .update({ ...champs, updated_at: new Date().toISOString() })
    .eq("stripe_customer_id", clientId);
  // Une erreur fait répondre 500 : Stripe renverra le message.
  if (error) throw new Error(`abonnements : ${error.message}`);
}

/** L'état vient toujours de Stripe relu à l'instant : l'ordre des messages n'importe plus. */
async function synchroniser(abonnementId: string) {
  const a = await stripe().subscriptions.retrieve(abonnementId);
  const clientId = idDe(a.customer);
  if (!clientId) return;
  // ⭐ 05/12/2026 : deux lignes possibles (l'abonnement, les enfants en plus).
  // L'abonnement est la ligne la plus chère à l'unité ; toutes ont le même rythme.
  const item = [...a.items.data].sort((x, y) => (y.price?.unit_amount ?? 0) - (x.price?.unit_amount ?? 0))[0];
  const finPeriode = item?.current_period_end ?? null;
  const vivant = ["active", "trialing", "past_due"].includes(a.status);
  // 19/11/2026 : l'année est un abonnement annuel (suivi_yearly), plus un paiement unique.
  const annuel = item?.price?.recurring?.interval === "year";
  // ⭐ Fin d'abonnement : l'accès s'arrête, le compte redevient gratuit ; rien n'est effacé.
  const champs = {
    stripe_subscription_id: a.id,
    formule: annuel ? "annee" : "mensuel",
    tarif: item?.price?.lookup_key ?? null,
    statut: a.status,
    fin_programmee: a.cancel_at_period_end,
    acces_jusquau: vivant
      ? isoDepuis(finPeriode)
      : a.status === "canceled"
        ? isoDepuis(a.ended_at ?? a.canceled_at)
        : new Date().toISOString(),
  };
  // ⭐ 05/12/2026 — GRILLE DU 27/11 : l'offre et le nombre d'enfants payés, lus
  // dans les métadonnées posées par le paiement (app/api/abonnement/checkout).
  const offre = a.metadata?.offre === "eleve" || a.metadata?.offre === "famille" ? a.metadata.offre : null;
  const enfants = Math.floor(Number(a.metadata?.enfants));
  if (!offre || !Number.isFinite(enfants) || enfants < 1 || enfants > 20) {
    await ecrire(clientId, champs);
    return;
  }
  try {
    await ecrire(clientId, { ...champs, offre, enfants });
  } catch (err) {
    // ⚠️ Colonnes `offre` / `enfants` pas encore créées (supabase/paiement-familles-27-11.sql) :
    // l'accès s'ouvre quand même, sans elles. Toute autre erreur remonte.
    if (!/offre|enfants/.test(String((err as Error)?.message))) throw err;
    console.error("abonnements : colonnes de la grille absentes, écrit sans elles.");
    await ecrire(clientId, champs);
  }
}

/**
 * ⭐ IDEMPOTENCE (19/11/2026) : un événement n'est traité qu'une fois
 * (supabase/stripe_evenements.sql). Avant que la table existe, on traite quand
 * même : relire l'abonnement chez Stripe rend le traitement sans danger à refaire.
 */
export async function traiterEvenementUneFois(e: Stripe.Event): Promise<"traite" | "deja_vu"> {
  const admin = adminSupabase();
  const { error } = await admin.from("stripe_evenements").insert({ id: e.id, type: e.type });
  if (error?.code === "23505") return "deja_vu"; // clé déjà présente
  const noteFaite = !error;
  try {
    await traiterEvenement(e);
  } catch (err) {
    // Échec : on retire la note, Stripe renverra l'événement.
    if (noteFaite) await admin.from("stripe_evenements").delete().eq("id", e.id);
    throw err;
  }
  return "traite";
}

export async function traiterEvenement(e: Stripe.Event) {
  switch (e.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const s = e.data.object;
      if (s.metadata?.type !== "abonnement" || s.payment_status === "unpaid") return;
      const clientId = idDe(s.customer);
      if (!clientId) return;
      if (s.mode === "subscription") {
        const a = idDe(s.subscription);
        if (a) await synchroniser(a);
      } else {
        await ecrire(clientId, {
          formule: "annee",
          statut: "actif",
          fin_programmee: true,
          acces_jusquau: finAnneeScolaire(new Date(e.created * 1000)).toISOString(),
        });
      }
      return;
    }
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      await synchroniser(e.data.object.id);
      return;
    case "invoice.paid":
    case "invoice.payment_failed": {
      // Carte refusée → past_due ; paiement repris → active. L'état vient de Stripe.
      const f = e.data.object;
      const sousId = idDe(
        (f as unknown as { parent?: { subscription_details?: { subscription?: string | { id: string } } } }).parent
          ?.subscription_details?.subscription ?? (f as unknown as { subscription?: string | { id: string } }).subscription,
      );
      if (sousId) await synchroniser(sousId);
      return;
    }
    case "charge.refunded": {
      // Remboursement complet (les 14 jours des CGV) : l'accès s'arrête, et le
      // prélèvement mensuel aussi. Un don n'a pas de client : rien à faire.
      const c = e.data.object;
      const clientId = idDe(c.customer);
      if (!clientId || !c.refunded) return;
      const { data } = await adminSupabase()
        .from("abonnements")
        .select("stripe_subscription_id, formule")
        .eq("stripe_customer_id", clientId)
        .maybeSingle();
      if (!data) return;
      if (data.formule === "mensuel" && data.stripe_subscription_id) {
        await stripe().subscriptions.cancel(data.stripe_subscription_id).catch(() => null);
      }
      await ecrire(clientId, { statut: "rembourse", fin_programmee: false, acces_jusquau: new Date().toISOString() });
      return;
    }
  }
}
