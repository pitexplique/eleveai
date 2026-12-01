// Le compte rendu hebdomadaire envoyé au parent (06/11/2026). Fonction pure : elle
// compose le courriel à partir des rapports, sans base ni envoi, donc elle se teste.
// ⛔ Aucune offre ni prix dedans : ce courriel rend compte, il ne vend pas.
import type { CompteSemaine, RapportEnfant } from "./types";
import { MENTION_TVA, OFFRE, montant } from "@/lib/tarifs";

const SITE = "https://www.eleveai.fr";

function echap(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? "s" : ""}`;

function resumeSemaine(s: CompteSemaine): string {
  const morceaux = [pluriel(s.jours, "jour"), pluriel(s.seances, "séance"), pluriel(s.questions, "question")];
  if (s.minutes) morceaux.push(pluriel(s.minutes, "minute"));
  const reussite = s.questions ? `, ${Math.round((s.justes / s.questions) * 100)} % de réponses justes` : "";
  return `${morceaux.join(", ")}${reussite}`;
}

function comparaison(r: RapportEnfant): string {
  const ecart = r.semaine.questions - r.semainePrecedente.questions;
  if (!r.semainePrecedente.questions || ecart === 0) return "";
  return ecart > 0
    ? `C'est ${pluriel(ecart, "question")} de plus que la semaine d'avant.`
    : `C'est ${pluriel(-ecart, "question")} de moins que la semaine d'avant.`;
}

const justes = (n: number) => (n > 1 ? "justes" : "juste");

/**
 * ☀️ LA NOTION DU JOUR DANS LE BILAN (29/11/2026, point 3 de Frédéric).
 * ⛔ Le carnet de la notion du jour vit dans le navigateur de l'enfant : le
 * serveur ne sait PAS s'il l'a faite. On n'écrit donc aucun chiffre, seulement
 * la notion qui l'attend (demain, pour sa classe) et le lien.
 */
export type NotionPourParent = {
  /** « Demain » (le dimanche) ou « Aujourd'hui » (filets du lundi et du mardi). */
  quand: string;
  accroche: string;
  /** « /notion-du-jour?classe=6e » */
  href: string;
};

function notionHtml(n: NotionPourParent | null | undefined): string {
  if (!n) return "";
  return `<p style="background:#fffbeb;border-radius:10px;padding:10px 12px;margin:12px 0">☀️ <strong>Une notion par jour, en 10 minutes avec Ti Margo.</strong> ${echap(n.quand)} : « ${echap(n.accroche)} ». <a href="${echap(SITE + n.href)}" style="color:#0369a1;font-weight:700">La notion du jour</a></p>`;
}

function notionTexte(n: NotionPourParent | null | undefined): string {
  return n ? `Une notion par jour, en 10 minutes avec Ti Margo. ${n.quand} : « ${n.accroche} ». ${SITE}${n.href}` : "";
}

function blocHtml(r: RapportEnfant, notion?: NotionPourParent | null): string {
  const titre = `${echap(r.prenom)}${r.classe ? `, ${echap(r.classe)}` : ""}`;
  const actif = r.semaine.seances > 0;
  return `<h2 style="font-size:20px;margin:24px 0 8px">${titre}</h2>
${r.alertes.map((a) => `<p style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;margin:8px 0;font-weight:700;color:#78350f">${echap(a)}</p>`).join("\n")}
<p style="margin:8px 0">${actif ? `<strong>Cette semaine :</strong> ${echap(resumeSemaine(r.semaine))}. ${echap(comparaison(r))}` : `<strong>Cette semaine :</strong> aucune séance au coach, en étant connecté.`}</p>
${r.aRevoir.length ? `<p style="margin:16px 0 4px;font-weight:700">À revoir</p>
<ul style="margin:0;padding-left:20px">${r.aRevoir
    .map(
      (m) =>
        `<li style="margin:4px 0">${echap(m.libelle)} (${m.justes} ${justes(m.justes)} sur ${m.reponses})${m.href ? ` : <a href="${echap(SITE + m.href)}" style="color:#0369a1">le retravailler</a>` : ""}</li>`,
    )
    .join("")}</ul>` : ""}
${r.acquises.length ? `<p style="margin:16px 0 4px;font-weight:700">Acquis récemment${r.nbAcquises > r.acquises.length ? ` (${r.nbAcquises} points en tout)` : ""}</p>
<ul style="margin:0;padding-left:20px">${r.acquises.map((m) => `<li style="margin:4px 0">${echap(m.libelle)}</li>`).join("")}</ul>` : ""}
${notionHtml(notion)}`;
}

function blocTexte(r: RapportEnfant, notion?: NotionPourParent | null): string {
  const lignes = [`${r.prenom}${r.classe ? `, ${r.classe}` : ""}`, ...r.alertes];
  lignes.push(
    r.semaine.seances
      ? `Cette semaine : ${resumeSemaine(r.semaine)}. ${comparaison(r)}`.trim()
      : "Cette semaine : aucune séance au coach, en étant connecté.",
  );
  if (r.aRevoir.length) {
    lignes.push("À revoir :");
    for (const m of r.aRevoir) {
      lignes.push(`- ${m.libelle} (${m.justes} ${justes(m.justes)} sur ${m.reponses})${m.href ? ` : ${SITE}${m.href}` : ""}`);
    }
  }
  if (r.acquises.length) {
    lignes.push("Acquis récemment :");
    for (const m of r.acquises) lignes.push(`- ${m.libelle}`);
  }
  const n = notionTexte(notion);
  if (n) lignes.push(n);
  return lignes.join("\n");
}

export function composerCompteRendu(
  rapports: RapportEnfant[],
  lienArret: string,
  /** Dans l'ordre des rapports ; null quand la classe de l'enfant est inconnue. */
  notions: (NotionPourParent | null)[] = [],
) {
  const [premier] = rapports;
  const sujet =
    rapports.length === 1
      ? premier.semaine.seances
        ? `La semaine de ${premier.prenom} : ${pluriel(premier.semaine.jours, "jour")} de travail`
        : `La semaine de ${premier.prenom} : pas de travail au coach`
      : `La semaine de ${rapports.map((r) => r.prenom).join(", ").replace(/, ([^,]*)$/, " et $1")}`;

  const html = `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:560px;margin:0 auto;color:#0f172a;line-height:1.6;font-size:15px">
<p style="margin:0">Bonjour,</p>
<p style="margin:8px 0">Voici le compte rendu de la semaine.</p>
${rapports.map((r, i) => blocHtml(r, notions[i])).join("\n")}
<p style="margin:24px 0"><a href="${SITE}/suivi" style="display:inline-block;background:#0369a1;color:#fff;text-decoration:none;font-weight:700;padding:10px 20px;border-radius:9999px">Voir tout le suivi</a></p>
<hr style="margin:24px 0;border:none;border-top:1px solid #e2e8f0"/>
<p style="font-size:12px;color:#64748b;line-height:1.5">Seul le travail fait en étant connecté apparaît ici. Vous recevez ce courriel car vous avez pris le suivi famille d'EleveAI. <a href="${echap(lienArret)}" style="color:#0369a1">Ne plus recevoir ce compte rendu</a></p>
</div>`;

  const texte = `Bonjour,

Voici le compte rendu de la semaine.

${rapports.map((r, i) => blocTexte(r, notions[i])).join("\n\n")}

Voir tout le suivi : ${SITE}/suivi

Seul le travail fait en étant connecté apparaît ici.
Ne plus recevoir ce compte rendu : ${lienArret}`;

  return { sujet, html, texte };
}

/**
 * ⭐ 19/11/2026 — « VOIR MON VRAI SUIVI » : le courriel que l'ÉLÈVE fait partir
 * vers son parent. Son bilan de la semaine, le code qui relie les deux comptes,
 * le lien d'abonnement. ⛔ Le prix est dit au PARENT, jamais à l'élève.
 */
export function composerDemandeDuSuivi(r: RapportEnfant, code: string, expire: Date) {
  const sujet = `${r.prenom} aimerait que vous voyiez son vrai suivi sur EleveAI`;
  const jusquau = expire.toLocaleDateString("fr-FR", { timeZone: "Indian/Reunion", day: "numeric", month: "long" });
  // ⭐ 22/11/2026 : le modèle du 22/11 (note modele-tarifaire-22-11) — au mois
  // seulement, l'année n'est pas validée ; le prix de lancement est retiré.
  // 27/11/2026 : Élève 4,95 € (1 enfant), Famille 7,95 € (jusqu'à 3 enfants).
  const prix = `${montant(OFFRE.eleve)} par mois pour un enfant, ou ${montant(OFFRE.famille)} par mois jusqu'à 3 enfants, sans engagement`;
  const html = `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:560px;margin:0 auto;color:#0f172a;line-height:1.6;font-size:15px">
<p style="margin:0">Bonjour,</p>
<p style="margin:8px 0">${echap(r.prenom)} travaille les maths sur EleveAI et vous envoie son bilan de la semaine.</p>
${blocHtml(r)}
<p style="margin:24px 0 8px">Les fiches de cours, les énigmes à projeter et les PDF restent libres. <strong>Le compte Famille</strong> vous montre tout son travail, depuis le premier jour, avec des conseils et un bilan chaque semaine par courriel : ${echap(prix)}.</p>
<ol style="margin:8px 0;padding-left:20px">
<li style="margin:4px 0"><a href="${SITE}/abonnement" style="color:#0369a1;font-weight:700">Prendre le suivi</a> avec votre propre adresse.</li>
<li style="margin:4px 0">Sur <a href="${SITE}/suivi" style="color:#0369a1">eleveai.fr/suivi</a>, entrez le code de ${echap(r.prenom)} : <strong style="font-size:18px;letter-spacing:2px">${echap(code)}</strong> (valable jusqu'au ${echap(jusquau)}).</li>
</ol>
<p style="font-size:12px;color:#64748b">${echap(MENTION_TVA)}.</p>
<hr style="margin:24px 0;border:none;border-top:1px solid #e2e8f0"/>
<p style="font-size:12px;color:#64748b;line-height:1.5">Vous recevez ce courriel parce que ${echap(r.prenom)} l'a demandé depuis son compte EleveAI. Votre adresse n'est pas enregistrée. Si vous ne connaissez pas cet élève, ignorez ce message.</p>
</div>`;
  const texte = `Bonjour,

${r.prenom} travaille les maths sur EleveAI et vous envoie son bilan de la semaine.

${blocTexte(r)}

Les fiches de cours, les énigmes à projeter et les PDF restent libres. Le compte Famille vous montre tout son travail, depuis le premier jour, avec des conseils et un bilan chaque semaine par courriel : ${prix}.

1. Prendre le suivi avec votre propre adresse : ${SITE}/abonnement
2. Sur ${SITE}/suivi, entrer le code de ${r.prenom} : ${code} (valable jusqu'au ${jusquau}).

${MENTION_TVA}.

Vous recevez ce courriel parce que ${r.prenom} l'a demandé depuis son compte EleveAI. Votre adresse n'est pas enregistrée.`;
  return { sujet, html, texte };
}
