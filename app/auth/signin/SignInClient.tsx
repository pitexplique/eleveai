// app/auth/signin/SignInClient.tsx (monté par page.tsx, serveur, qui lui passe la preuve en chiffres)
"use client";

import ClavierCode, { PointsCode } from "./ClavierCode";
import { FormEvent, Suspense, useEffect, useMemo, useState, type ReactNode } from "react";
import ColonneDroite from "./ColonneDroite";
import ChoixProfil, { TitreEtape, type ChoixInscription } from "./ChoixProfil";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { marquerBienvenue } from "@/components/BienvenueEleve";
import { Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useEleve } from "@/context/EleveContext";
import { PAYS_OPTIONS } from "@/lib/pays-inscription";

const RESEND_COOLDOWN_SECONDS = 30;
const INDEPENDENT_ETABLISSEMENT_CODE = "INDEPENDANT";
const ADMIN_EMAIL = "eleveai974@gmail.com";

// « aed » (16/12/2026) : assistant d'éducation. Il suit des classes comme un
// prof (Mes classes, tableau de bord prof) ; même validation qu'un prof.
// Les AESH s'y reconnaissent aussi (17/12/2026) : libellé « AED/AESH », la valeur
// enregistrée reste « aed ».
type UserEmailType = "prof" | "aed" | "eleve" | "parent" | "perso" | "admin";

// ⭐ 04/12/2026 — Frédéric : AUCUN message sur l'adresse e-mail du prof à la
// connexion (ni « académique », ni « personnelle »). Une adresse
// personnelle passe, en silence, par la validation du compte prof.

const PROFILE_OPTIONS: { value: Exclude<UserEmailType, "admin">; label: string }[] = [
  { value: "prof", label: "Professeur" },
  { value: "aed", label: "AED/AESH" },
  { value: "parent", label: "Parent" },
  { value: "eleve", label: "Élève" },
  { value: "perso", label: "Adulte / personnel" },
];

// 🌍 PAYS (04/12/2026) — Frédéric : « sur la page inscription, quand les
// personnes tapent prof, élève ou parent, il faut rajouter un champ pays :
// France, Maroc, etc. » → users_email.pays (supabase/users_email_pays.sql).

// Classes proposées à l'inscription d'un élève indépendant (users_email.classe).
// Mêmes valeurs que la whitelist SQL users_email_classe.sql et que les niveaux
// gérés par le coach / l'accueil adaptatif.
const CLASSE_OPTIONS: { value: string; label: string }[] = [
  { value: "cp", label: "CP" },
  { value: "ce1", label: "CE1" },
  { value: "ce2", label: "CE2" },
  { value: "cm1", label: "CM1" },
  { value: "cm2", label: "CM2" },
  { value: "6e", label: "6e" },
  { value: "5e", label: "5e" },
  { value: "4e", label: "4e" },
  { value: "3e", label: "3e" },
  { value: "seconde", label: "Seconde" },
  { value: "premiere-spe", label: "Première spé" },
  { value: "terminale-spe", label: "Terminale spé" },
];

type UserEmailProfile = {
  id: string;
  auth_user_id: string;
  email: string;
  nom: string | null;
  type_utilisateur: string | null;
  classe: string | null;
};

type PendingAuth = {
  authUserId: string;
  email: string;
  accessToken: string;
};

export default function SignInClient({
  chiffres,
  apercuBilan,
}: {
  chiffres: ReactNode;
  apercuBilan: ReactNode;
}) {
  const router = useRouter();
  // 24/11/2026 — l'onglet écrit aussi l'URL (?inscription=1 ou non) : sinon,
  // après un clic sur « Connexion », le bouton « Inscription » du bandeau
  // pointait vers l'URL déjà affichée et ne changeait plus rien.
  const choisirMode = (inscr: boolean) => {
    setModeInscription(inscr);
    try {
      const q = new URLSearchParams(window.location.search);
      if (inscr) q.set("inscription", "1");
      else q.delete("inscription");
      const s = q.toString();
      router.replace(`${window.location.pathname}${s ? `?${s}` : ""}`, { scroll: false });
    } catch {
      /* l'onglet a changé, l'URL suivra au prochain clic */
    }
  };
  const { login } = useEleve();
  const supabase = useMemo(() => createClient(), []);

  // ---------------------------
  // Email OTP
  // ---------------------------
  const [email, setEmail] = useState("");
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  // Contexte : l'utilisateur arrive depuis un cahier de vacances (?from=cahier)
  const [fromCahier, setFromCahier] = useState(false);
  // … ou depuis un kit de survie lycée (?from=kit)
  const [fromKit, setFromKit] = useState(false);

  /**
   * ⭐ OÙ L'ON REPART APRÈS S'ÊTRE CONNECTÉ (07/08).
   *
   * Avant : tout le monde atterrissait sur son tableau de bord. C'était le bon
   * réflexe du temps où l'accueil était un journal — il n'y avait rien à y
   * faire. Depuis que l'accueil DEMANDE ce qu'on cherche, l'y renvoyer est la
   * seule destination qui ne présume de rien : le tableau de bord répond à
   * « où j'en suis », pas à « qu'est-ce que je fais aujourd'hui ».
   *
   * ⚠️ SAUF si la personne s'est connectée POUR quelque chose de précis :
   * `?next=/coach-ia/maths` la ramène là où elle allait. On ne perd pas une
   * intention en route.
   * ⚠️ Et on n'accepte QUE des chemins internes (« / » suivi d'autre chose
   * qu'un second « / ») : un `?next=https://…` serait une redirection ouverte,
   * c'est-à-dire un hameçonnage offert avec notre nom de domaine dessus.
   */
  const [destination, setDestination] = useState<string | null>(null);
  /** Arrivé par le bouton « Inscription » du header : on le dit, c'est tout. */
  const [modeInscription, setModeInscription] = useState(false);

  // ---------------------------
  // Complément de profil (nouveaux comptes uniquement)
  // ---------------------------
  const [needsProfile, setNeedsProfile] = useState(false);

  // ⭐ CODE À 6 CHIFFRES (17/11, Frédéric : « comme La Banque Postale »).
  // Mot de passe Supabase de 6 chiffres, tapé sur un clavier mélangé.
  // Le code par mail reste la porte d'entrée : première fois, ancien compte
  // sans code, code oublié. Après le mail, on fait choisir le code.
  const [pin, setPin] = useState("");
  const [modePin, setModePin] = useState(false);
  const [choisirPin, setChoisirPin] = useState<null | {
    profile: UserEmailProfile;
    token: string | null;
  }>(null);
  const [forcerNouveauPin, setForcerNouveauPin] = useState(false);
  // Sans mail (17/11) : ancien compte sans code → « choisir » ; adresse
  // inconnue → « nouveau ». Dans les deux cas on fait retaper le code.
  const [etapePin, setEtapePin] = useState<null | "choisir" | "nouveau">(null);
  const [pinChoisi, setPinChoisi] = useState("");
  const [pendingAuth, setPendingAuth] = useState<PendingAuth | null>(null);
  const [nom, setNom] = useState("");
  // ⛔ 17/12/2026 — Frédéric : AUCUN profil choisi d'avance à l'inscription.
  // "" = pas encore choisi : le compte ne se crée pas tant que la personne n'a
  // pas cliqué. L'adresse (?mode=eleve, ?type=…) règle seulement le « tu ».
  const [typeUtilisateur, setTypeUtilisateur] = useState<UserEmailType | "">("");
  const [tonEleve, setTonEleve] = useState(false);
  // 17/12/2026 — LE PROFIL D'ABORD, PUIS L'E-MAIL (Frédéric). Le chef
  // d'établissement n'a pas de compte à lui : rien n'est enregistré, on
  // l'invite à écrire (avant, il devenait « Adulte / personnel » sans le dire).
  const [chef, setChef] = useState(false);
  const [profilManquant, setProfilManquant] = useState(false);
  // À l'étape profil, le choix déjà fait est rappelé ; « Changer » rouvre la liste.
  const [changerProfil, setChangerProfil] = useState(false);
  const [classe, setClasse] = useState("");
  const [pays, setPays] = useState("france"); // France par défaut (Frédéric, 04/12)
  const [accepteCgv, setAccepteCgv] = useState(false);
  const [accepteNewsletter, setAccepteNewsletter] = useState(false);
  // 25/11/2026 — UN SEUL REGISTRE PAR PARCOURS (parcours élève du 24/11 :
  // « vous » et « tu » mélangés sur le même écran). Un élève lit « tu »
  // partout ; un prof, un parent, un adulte lit « vous » partout. Avant
  // l'étape profil, le ton vient de l'adresse (?type=eleve, ?mode=eleve) ;
  // dès qu'un profil est choisi, c'est lui qui décide.
  const tu = chef ? false : typeUtilisateur ? typeUtilisateur === "eleve" : tonEleve;
  const choisi: ChoixInscription | null =
    chef ? "chef" : typeUtilisateur && typeUtilisateur !== "admin" ? typeUtilisateur : null;
  const choisirProfil = (c: ChoixInscription) => {
    setChef(c === "chef");
    setTypeUtilisateur(c === "chef" ? "" : c);
    setProfilManquant(false);
    setErrorMsg(null);
  };
  const T = (formeTu: string, formeVous: string) => (tu ? formeTu : formeVous);
  // Les messages du serveur (/api/code-6-chiffres) sont écrits au « vous » :
  // un élève les lit au « tu » (01/12/2026).
  const auTu = (m: string) =>
    tu ? m.replace(/Réessayez/g, "Réessaie").replace(/Essayez/g, "Essaie").replace(/Vérifiez/g, "Vérifie") : m;

  // ---------------------------
  // UI feedback
  // ---------------------------
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // ---------------------------
  // Cooldown anti-spam OTP
  // ---------------------------
  const [cooldown, setCooldown] = useState<number>(0);

  // ---------------------------
  // ✅ Connexion établissement (ajout)
  // ---------------------------
  const [codeEtablissement, setCodeEtablissement] = useState("");
  const [codeUtilisateur, setCodeUtilisateur] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loadingEtab, setLoadingEtab] = useState(false);
  const [feedbackEtab, setFeedbackEtab] = useState<string | null>(null);
  const [errorEtab, setErrorEtab] = useState<string | null>(null);

  const normalizeCode = (v: string) => v.trim().toUpperCase();

  // ✅ Pré-remplissage email depuis /auth/signup -> /auth/signin?email=...
  // (sans useSearchParams => build Vercel OK)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const e = params.get("email");
    if (e) setEmail(e);
    const t = params.get("type");
    // ⛔ 17/12/2026 : ?type= et ?mode= ne cochent plus rien, ils règlent le ton.
    if (t === "eleve") setTonEleve(true);
    // Les boutons « Se connecter » des pages élèves (tableau de bord élève,
    // espace parents, atelier vidéo) envoient ?mode=eleve : on parle au « tu ».
    if (!t && params.get("mode") === "eleve") setTonEleve(true);
    if (params.get("from") === "kit") {
      setFromKit(true);
      // Le kit de survie s'adresse aux lycéens : on leur dit « tu ».
      if (!t) setTonEleve(true);
    }
    if (params.get("from") === "cahier") {
      setFromCahier(true);
    }

    if (params.get("inscription") === "1") setModeInscription(true);

    // 27/10/2026 — LE QR DES CARTES ÉLÈVES (/prof/cartes) arrive ici avec
    // ?etab=LAC6A&code=6A07 : l'élève n'a plus que son mot de passe à taper.
    const etab = params.get("etab");
    const codeU = params.get("code");
    if (etab) setCodeEtablissement(normalizeCode(etab));
    if (codeU) setCodeUtilisateur(normalizeCode(codeU));
    // Le QR des cartes = une CONNEXION : le bloc établissement doit se voir.
    if (etab || codeU) setModeInscription(false);
    if (etab && codeU) {
      setTimeout(() => {
        document.getElementById("connexion-etablissement")?.scrollIntoView({ block: "center" });
        document.getElementById("mot-de-passe-etablissement")?.focus();
      }, 50);
    }

    // ⚠️ CHEMIN INTERNE UNIQUEMENT. « /quelque-chose », jamais « //autre.site »
    // ni « https://… » : accepter une URL absolue ici, c'est offrir une
    // redirection ouverte — un lien qui porte notre nom de domaine et qui
    // dépose la personne ailleurs, juste après qu'elle a tapé son code.
    const suite = params.get("next") ?? params.get("redirect");
    if (suite && suite.startsWith("/") && !suite.startsWith("//")) {
      setDestination(suite);
      // ⭐ 01/12/2026 — LA CLASSE DÉJÀ CONNUE. L'élève qui vient du coach
      // (/coach/serie?classe=6e…) n'a pas à la redire à l'étape profil : on la
      // pré-coche, il peut toujours en changer.
      try {
        const c = new URL(suite, window.location.origin).searchParams.get("classe");
        if (c && CLASSE_OPTIONS.some((o) => o.value === c)) setClasse(c);
      } catch {
        /* adresse illisible : rien à pré-cocher */
      }
    }
  }, []);

  // ✅ Décompte cooldown
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => {
      setCooldown((c) => (c <= 1 ? 0 : c - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const normalizeEmail = (v: string) => v.trim().toLowerCase();

  const getEmailUserCode = (profile: UserEmailProfile) =>
    `EMAIL-${profile.id}`;

  const routeEmailProfile = (profile: UserEmailProfile, token?: string | null, nouveauCompte = false) => {
    const type = profile.type_utilisateur ?? "perso";

    login({
      acces_id: profile.id,
      code_etablissement: INDEPENDENT_ETABLISSEMENT_CODE,
      code_eleve: getEmailUserCode(profile),
      nom: profile.nom ?? profile.email,
      type_utilisateur: type,
      classe: profile.classe ?? null,
      token: token ?? null,
    });

    // ⭐ ON REPART SUR L'ACCUEIL (07/08), plus sur le tableau de bord.
    // Le tableau de bord répond à « où j'en suis » ; l'accueil demande « que
    // veux-tu faire aujourd'hui ? ». La deuxième question est celle qu'on se
    // pose en se connectant. Le tableau de bord reste à un clic : « Mon
    // espace » dans le header, et le menu du compte.
    // ⛔ SAUF l'administration : ce compte n'existe QUE pour /dashboard, l'y
    // envoyer n'est pas une supposition sur ce qu'il veut faire.
    if (type === "admin") {
      router.push(destination ?? "/dashboard");
    } else {
      // ⛔ PLUS DE DÉTOUR PAR /passions (02/11/2026, Frédéric : « il doit
      // aller à l'accueil »). Les centres d'intérêt se choisissent depuis
      // l'accueil, quand l'élève le veut.
      // ⭐ 19/11/2026 — un PROF qui vient de créer son compte arrive sur
      // « Mes classes » : c'est ce qu'il est venu faire (tunnel du prof).
      if (!destination) marquerBienvenue(type);
      // ⭐ 04/12/2026 — un PROF déjà inscrit arrive sur SON espace
      // (/dashboard-prof : premiers pas, à surveiller, préparer ma séance).
      router.push(destination ?? (type === "prof" || type === "aed" ? (nouveauCompte ? "/prof/classes" : "/dashboard-prof") : "/accueil"));
    }
  };

  // Jeton de session signé pour /api/resultats et /api/dashboard.
  // En cas d'échec on connecte quand même (dégradé : l'enregistrement des
  // résultats demandera une reconnexion).
  const fetchEmailSessionToken = async (
    accessToken: string
  ): Promise<string | null> => {
    try {
      const tokenRes = await fetch("/api/email-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access_token: accessToken }),
      });
      const tokenData = await tokenRes.json().catch(() => ({}));
      if (tokenRes.ok && tokenData?.token) return tokenData.token as string;
    } catch {
      /* dégradé */
    }
    return null;
  };

  const resetEmailFlow = () => {
    setEmailSent(false);
    setSentEmail(null);
    setOtpCode("");
    setFeedback(null);
    setErrorMsg(null);
    setLoading(false);
    setCooldown(0);
    setNeedsProfile(false);
    setPendingAuth(null);
    setPin("");
    setModePin(false);
    setChoisirPin(null);
    setForcerNouveauPin(false);
    setEtapePin(null);
    setPinChoisi("");
  };

  // Après le code par mail : on entre si la personne a déjà son code à
  // 6 chiffres, sinon on le lui fait choisir (anciens comptes, nouveaux
  // comptes, code oublié).
  const finirConnexion = (
    profile: UserEmailProfile,
    token: string | null,
    aDejaUnCode: boolean
  ) => {
    if (aDejaUnCode && !forcerNouveauPin) {
      setFeedback("Connexion réussie. Redirection…");
      routeEmailProfile(profile, token);
      return;
    }
    setPin("");
    setChoisirPin({ profile, token });
    setFeedback(null);
  };

  const logSupabaseError = (label: string, err: any) => {
    console.error(label, {
      message: err?.message,
      details: err?.details,
      hint: err?.hint,
      code: err?.code,
    });
  };

  // ---------------------------
  // 1) Envoi du code OTP
  // ---------------------------
  const handleEmailSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    setFeedback(null);
    setErrorMsg(null);

    const emailToUse = normalizeEmail(email);
    if (!emailToUse) {
      setErrorMsg(T("Écris ton adresse email.", "Merci de renseigner votre email."));
      return;
    }

    // Si on est encore en cooldown, on ne renvoie pas
    if (cooldown > 0) {
      setErrorMsg(`Merci d’attendre ${cooldown}s avant de renvoyer un code.`);
      return;
    }

    setLoading(true);
    try {
      // Flux unifié : on crée l'utilisateur Auth si besoin. Le navigateur
      // n'apprend jamais si un compte existait déjà (pas d'oracle
      // d'énumération) ; l'éventuelle création du profil applicatif se fait
      // après validation du code, une fois la boîte mail prouvée.
      const { error } = await supabase.auth.signInWithOtp({
        email: emailToUse,
        options: { shouldCreateUser: true },
      });

      if (error) {
        logSupabaseError("signInWithOtp error:", error);
        setErrorMsg(
          process.env.NODE_ENV === "development"
            ? `Erreur Supabase: ${error.message}`
            : T("Impossible d'envoyer le code. Vérifie ton adresse email.", "Impossible d'envoyer le code. Vérifiez votre adresse email.")
        );
        return;
      }

      setEmailSent(true);
      setSentEmail(emailToUse);
      setFeedback(T("Un code vient d’être envoyé. Tape-le ci-dessous.", "Un code vient d’être envoyé. Entrez-le ci-dessous."));
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err: any) {
      console.error("Unexpected sign-in error:", err);
      setErrorMsg(err?.message || "Erreur inattendue. Merci de réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setFeedback(null);
    setErrorMsg(null);

    if (!sentEmail) {
      setErrorMsg("Email manquant. Merci de redemander un code.");
      resetEmailFlow();
      return;
    }

    if (cooldown > 0) {
      setErrorMsg(`Merci d’attendre ${cooldown}s avant de renvoyer un code.`);
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: sentEmail,
        options: { shouldCreateUser: true },
      });

      if (error) {
        logSupabaseError("resend OTP error:", error);
        setErrorMsg(
          process.env.NODE_ENV === "development"
            ? `Erreur Supabase: ${error.message}`
            : T("Impossible de renvoyer le code. Réessaie.", "Impossible de renvoyer le code. Réessayez.")
        );
        return;
      }

      setFeedback(T("Code renvoyé. Regarde ta boîte mail (et les spams).", "Code renvoyé. Vérifiez votre boîte mail (et le spam)."));
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err: any) {
      console.error("Unexpected resend error:", err);
      setErrorMsg(err?.message || T("Erreur inattendue. Réessaie.", "Erreur inattendue. Réessayez."));
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------
  // 2) Vérification du code OTP
  // ---------------------------
  const handleOtpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setErrorMsg(null);

    if (!emailSent || !sentEmail) {
      setErrorMsg(T("Demande d’abord un code.", "Envoyez d’abord un code à votre email."));
      return;
    }

    const token = otpCode.trim().replace(/\s/g, "");
    if (!/^[0-9]{6,8}$/.test(token)) {
      setErrorMsg("Le code doit contenir 6 à 8 chiffres.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: sentEmail,
        token,
        type: "email",
      });

      if (error || !data?.session) {
        logSupabaseError("verifyOtp error:", error);
        setErrorMsg(
          error?.message || T("Code faux ou trop vieux. Demande un nouveau code.", "Code invalide ou expiré. Demandez un nouveau code.")
        );
        return;
      }

      const authUser = data.session.user;
      const { data: profile, error: profileError } = await supabase
        .from("users_email")
        .select("id, auth_user_id, email, nom, type_utilisateur, classe")
        .eq("auth_user_id", authUser.id)
        .maybeSingle();

      if (profileError) {
        logSupabaseError("users_email lookup error:", profileError);
        setErrorMsg(T("Erreur de lecture du profil. Réessaie.", "Erreur de lecture du profil. Réessayez."));
        return;
      }

      // Nouvelle adresse : l'utilisateur vient de prouver qu'il possède cette
      // boîte mail. On collecte son profil avant de créer le compte
      // applicatif (étape « complète ton profil »).
      if (!profile) {
        const verifiedEmail = authUser.email ?? sentEmail;
        setPendingAuth({
          authUserId: authUser.id,
          email: verifiedEmail,
          accessToken: data.session.access_token,
        });
        if (verifiedEmail === ADMIN_EMAIL) setTypeUtilisateur("admin");
        setNeedsProfile(true);
        setFeedback(T("Dernière étape : complète ton profil.", "Dernière étape : complétez votre profil."));
        return;
      }

      const sessionToken = await fetchEmailSessionToken(
        data.session.access_token
      );

      finirConnexion(
        profile as UserEmailProfile,
        sessionToken,
        authUser.user_metadata?.code_6_chiffres === true
      );
    } catch (err: any) {
      console.error("Unexpected OTP verify error:", err);
      setErrorMsg(err?.message || T("Erreur inattendue. Réessaie.", "Erreur inattendue. Réessayez."));
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------
  // 2 bis) Connexion avec le code à 6 chiffres
  // ---------------------------
  // Une fois connecté (code bon) : profil, puis accueil.
  const apresConnexionPin = async (
    session: { access_token: string; user: { id: string; email?: string } },
    emailToUse: string
  ) => {
    const authUser = session.user;
    const { data: profile, error: profileError } = await supabase
      .from("users_email")
      .select("id, auth_user_id, email, nom, type_utilisateur, classe")
      .eq("auth_user_id", authUser.id)
      .maybeSingle();

    if (profileError) {
      logSupabaseError("users_email lookup error:", profileError);
      setErrorMsg(T("Erreur de lecture du profil. Réessaie.", "Erreur de lecture du profil. Réessayez."));
      return;
    }

    if (!profile) {
      const verifiedEmail = authUser.email ?? emailToUse;
      setPendingAuth({
        authUserId: authUser.id,
        email: verifiedEmail,
        accessToken: session.access_token,
      });
      if (verifiedEmail === ADMIN_EMAIL) setTypeUtilisateur("admin");
      setNeedsProfile(true);
      setFeedback(T("Dernière étape : complète ton profil.", "Dernière étape : complétez votre profil."));
      return;
    }

    const sessionToken = await fetchEmailSessionToken(session.access_token);
    setFeedback("Connexion réussie. Redirection…");
    routeEmailProfile(profile as UserEmailProfile, sessionToken);
  };

  const appelCode6 = async (
    emailToUse: string,
    code: string,
    confirmer: boolean
  ): Promise<{ ok?: boolean; etat?: string; error?: string }> => {
    const res = await fetch("/api/code-6-chiffres", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: emailToUse, code, confirmer }),
    });
    return res.json().catch(() => ({ ok: false }));
  };

  const handlePinLogin = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setErrorMsg(null);

    const emailToUse = normalizeEmail(email);
    if (!emailToUse) {
      setErrorMsg(T("Écris ton adresse email.", "Merci de renseigner votre email."));
      return;
    }
    if (!/^[0-9]{6}$/.test(pin)) {
      setErrorMsg("Le code a 6 chiffres.");
      return;
    }

    setLoading(true);
    try {
      // 2e passage : le code retapé doit être le même.
      if (etapePin) {
        if (pin !== pinChoisi) {
          setPin("");
          setErrorMsg(T("Les deux codes ne sont pas pareils. Retape-le.", "Les deux codes ne sont pas pareils. Retapez-le."));
          return;
        }
        const r = await appelCode6(emailToUse, pin, true);
        if (!r?.ok || r.etat !== "pret") {
          setPin("");
          setErrorMsg(r?.error ? auTu(r.error) : T("Erreur inattendue. Réessaie.", "Erreur inattendue. Réessayez."));
          return;
        }
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: emailToUse,
        password: pin,
      });

      if (!error && data?.session) {
        await apresConnexionPin(data.session, emailToUse);
        return;
      }

      // Trop de connexions depuis ce réseau (limite Supabase par IP) : on
      // le dit, au lieu de « code incorrect ».
      if (error?.status === 429) {
        setPin("");
        setErrorMsg(
          T("Trop de connexions depuis ce réseau (collège, wifi partagé). Réessaie dans quelques minutes.", "Trop de connexions depuis ce réseau (collège, wifi partagé). Réessayez dans quelques minutes.")
        );
        return;
      }

      if (etapePin) {
        logSupabaseError("signInWithPassword after set error:", error);
        setErrorMsg(T("Code enregistré, mais la connexion a échoué. Réessaie.", "Code enregistré, mais la connexion a échoué. Réessayez."));
        return;
      }

      // Le code ne va pas : mauvais code, ancien compte sans code, ou
      // adresse inconnue ? C'est le serveur qui le dit.
      const r = await appelCode6(emailToUse, pin, false);
      if (!r?.ok) {
        setPin("");
        setErrorMsg(r?.error ? auTu(r.error) : T("Erreur inattendue. Réessaie.", "Erreur inattendue. Réessayez."));
        return;
      }
      if (r.etat === "choisir" || r.etat === "nouveau") {
        setPinChoisi(pin);
        setPin("");
        setEtapePin(r.etat);
        return;
      }
      setPin("");
      setErrorMsg("Email ou code incorrect.");
    } catch (err: any) {
      console.error("Unexpected PIN sign-in error:", err);
      setErrorMsg(err?.message || T("Erreur inattendue. Réessaie.", "Erreur inattendue. Réessayez."));
    } finally {
      setLoading(false);
    }
  };

  // Choisir (ou changer) son code à 6 chiffres, juste après le code par mail.
  const handleChoisirPin = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setErrorMsg(null);
    if (!choisirPin) return;

    if (!/^[0-9]{6}$/.test(pin)) {
      setErrorMsg(T("Choisis 6 chiffres.", "Choisissez 6 chiffres."));
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: pin,
        data: { code_6_chiffres: true },
      });
      if (error) {
        logSupabaseError("updateUser password error:", error);
        setPin("");
        setErrorMsg(
          process.env.NODE_ENV === "development"
            ? `Erreur Supabase: ${error.message}`
            : T("Ce code n'a pas été accepté. Essaie 6 autres chiffres.", "Ce code n'a pas été accepté. Essayez 6 autres chiffres.")
        );
        return;
      }
      setFeedback("Code enregistré. Redirection…");
      routeEmailProfile(choisirPin.profile, choisirPin.token);
    } catch (err: any) {
      console.error("Unexpected set PIN error:", err);
      setErrorMsg(err?.message || T("Erreur inattendue. Réessaie.", "Erreur inattendue. Réessayez."));
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------
  // 3) Complément de profil (nouveaux comptes uniquement)
  // ---------------------------
  const handleProfileSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setErrorMsg(null);

    if (!pendingAuth) {
      setErrorMsg(T("Session expirée. Recommence la connexion.", "Session expirée. Recommencez la connexion."));
      resetEmailFlow();
      return;
    }

    const nomToUse = nom.trim();
    if (!nomToUse) {
      setErrorMsg(T("Écris ton prénom.", "Merci de renseigner votre nom."));
      return;
    }
    if (!typeUtilisateur) {
      setErrorMsg(
        T(
          "Choisis ton profil : élève, parent, professeur…",
          "Choisissez votre profil : professeur, AED/AESH, parent, élève ou adulte."
        )
      );
      return;
    }
    if (typeUtilisateur !== "perso" && !pays) {
      setErrorMsg(T("Choisis ton pays.", "Merci de choisir votre pays."));
      return;
    }
    if (typeUtilisateur === "eleve" && !classe) {
      setErrorMsg("Merci de choisir ta classe (pour te recommander les bons exercices).");
      return;
    }
    if (!accepteCgv) {
      setErrorMsg(T("Coche la case : un adulte doit être d’accord.", "Vous devez accepter les CGV pour créer votre compte."));
      return;
    }

    setLoading(true);
    try {
      // Canal d'acquisition : renseigné seulement s'il est connu (ne pas
      // écraser une éventuelle valeur existante par null).
      const payload: Record<string, unknown> = {
        auth_user_id: pendingAuth.authUserId,
        email: pendingAuth.email,
        nom: nomToUse,
        type_utilisateur: typeUtilisateur,
        accepte_cgv: accepteCgv,
        accepte_newsletter: accepteNewsletter,
        // Classe uniquement pour un profil élève : les autres profils n'en ont pas.
        classe: typeUtilisateur === "eleve" && classe ? classe : null,
      };
      if (pays) payload.pays = pays;
      if (fromCahier) payload.source = "cahier-vacances";
      if (fromKit) payload.source = "kit-survie";

      const ecrire = () =>
        supabase
          .from("users_email")
          .upsert(payload, { onConflict: "email" })
          .select("id, auth_user_id, email, nom, type_utilisateur, classe")
          .single();
      let { data: profile, error: upsertError } = await ecrire();
      // Colonne « pays » pas encore créée (supabase/users_email_pays.sql) :
      // l'inscription passe quand même, sans le pays.
      if (upsertError && "pays" in payload && /pays/i.test(upsertError.message ?? "")) {
        delete payload.pays;
        ({ data: profile, error: upsertError } = await ecrire());
      }

      if (upsertError || !profile) {
        logSupabaseError("users_email upsert error:", upsertError);
        setErrorMsg("Impossible de créer le profil. Merci de réessayer.");
        return;
      }

      // 👩‍🏫 Prof non académique : un e-mail à l'admin pour le valider
      // (jamais au prof). Le serveur décide ; un échec ne bloque rien.
      if (profile.type_utilisateur === "prof" || profile.type_utilisateur === "aed") {
        fetch("/api/prof-a-valider", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ access_token: pendingAuth.accessToken }),
          keepalive: true,
        }).catch(() => {});
      }

      const sessionToken = await fetchEmailSessionToken(pendingAuth.accessToken);

      setFeedback("Compte créé. Bienvenue sur EleveAI !");
      routeEmailProfile(profile as UserEmailProfile, sessionToken, true);
    } catch (err: any) {
      console.error("Unexpected profile submit error:", err);
      setErrorMsg(err?.message || T("Erreur inattendue. Réessaie.", "Erreur inattendue. Réessayez."));
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------
  // ✅ Connexion établissement (avec vérification Supabase)
  // ---------------------------
  const handleEtablissementSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedbackEtab(null);
    setErrorEtab(null);

    const ce = normalizeCode(codeEtablissement);
    const cu = normalizeCode(codeUtilisateur);
    const mdp = motDePasse.trim();

    if (!ce || !cu || !mdp) {
      setErrorEtab("Merci de taper le code classe, ton code et ton mot de passe.");
      return;
    }

    setLoadingEtab(true);
    try {
      // Vérification entièrement côté serveur (mot de passe jamais lu ni
      // comparé dans le navigateur) ; renvoie le jeton de session signé.
      const res = await fetch("/api/code-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          codeEtablissement: ce,
          codeUtilisateur: cu,
          motDePasse: mdp,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.ok || !data?.session) {
        setErrorEtab(
          data?.error ??
            "Codes faux ou compte inactif. Vérifie tes codes."
        );
        return;
      }

      const session = data.session;

      setFeedbackEtab("C’est bon ! Redirection…");

      login({
        acces_id: session.utilisateurCodeId,
        code_etablissement: session.code_etablissement,
        code_eleve: session.code_utilisateur,
        nom: session.nom,
        type_utilisateur: session.role,
        // La classe vient du serveur, jamais du code : « 6C19 » désigne un
        // élève, pas une 6e. Inconnue = null, et EleveProvider la relira.
        classe: session.classe ?? null,
        token: data.token ?? null,
      });

      // Même règle que la connexion par email : on revient sur l'accueil, sauf
      // si la personne s'était connectée POUR quelque chose de précis.
      // Le tableau de bord — élève, prof ou principal — reste à un clic depuis
      // « Mon espace » et le menu du compte.
      if (!destination) marquerBienvenue(session.role);
      router.push(destination ?? (session.role === "prof" ? "/dashboard-prof" : "/accueil"));
    } catch (err: any) {
      console.error("Unexpected etablissement login error:", err);
      setErrorEtab(err?.message || "Erreur inattendue. Réessaie.");
    } finally {
      setLoadingEtab(false);
    }
  };

  const premierEcranInscription =
    modeInscription && !modePin && !emailSent && !needsProfile && !choisirPin;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen flex-col md:flex-row">
        {/* COLONNE GAUCHE */}
        <div className="flex w-full justify-center px-4 pt-6 pb-6 md:w-1/2 md:px-8 lg:px-16 md:pt-8">
          <div className="w-full max-w-md flex flex-col">
            {/* LOGO */}
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white font-bold">
                EA
              </div>
              <div className="text-xl font-semibold tracking-tight text-slate-900">
                Eleve<span className="text-emerald-600">AI</span>
              </div>
            </div>

            {/* Le header a désormais DEUX boutons — « Connexion » et
                « Inscription » — qui mènent au même endroit, parce que le flux
                est le même : un email, un code. Mais quelqu'un qui a cliqué
                « Inscription » et qui lit « Connexion » en arrivant croit
                s'être trompé de porte. On lui renvoie son mot. */}
            {/* 24/11, Frédéric : « quand on s'inscrit, on ne voit […] que
                l'email. Les codes établissement que lors du mode connexion. »
                Deux onglets : Inscription (email seul) / Connexion (email +
                bloc établissement). */}
            <Suspense fallback={null}>
              <SuivreModeDansLUrl onChange={setModeInscription} />
            </Suspense>
            <div
              role="tablist"
              aria-label="Inscription ou connexion"
              className="mb-4 inline-flex self-start rounded-full bg-slate-100 p-1 text-sm font-semibold"
            >
              {([
                [true, "Inscription"],
                [false, "Connexion"],
              ] as const).map(([inscr, libelle]) => (
                <button
                  key={libelle}
                  type="button"
                  role="tab"
                  aria-selected={modeInscription === inscr}
                  onClick={() => choisirMode(inscr)}
                  className={
                    "rounded-full px-4 py-1.5 transition " +
                    (modeInscription === inscr
                      ? "bg-emerald-600 text-white shadow"
                      : "text-slate-600 hover:text-slate-900")
                  }
                >
                  {libelle}
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/80 border border-slate-200">
              {/* 🌺 Contexte cahier de vacances */}
              {fromCahier && (
                <div className="mb-5 rounded-xl border-2 border-teal-200 bg-teal-50 p-4">
                  <p className="text-sm font-bold text-slate-900">
                    🌺 Vous venez du cahier de vacances&nbsp;?
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Créez un compte <span className="font-semibold">gratuit</span>{" "}
                    pour suivre votre enfant et être prévenu·e des nouveautés
                    (nouveaux cahiers, coach, dictée du jour…).
                  </p>
                </div>
              )}

              {/* ✅ Flux unifié : inscription ET connexion par le même email */}
              {!modeInscription && (
                <div className="mb-5 rounded-xl border-2 border-emerald-200 bg-emerald-50 p-4">
                  <p className="text-sm font-bold text-slate-900">
                    Inscription et connexion, au même endroit 👇
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {T(
                      "Déjà un compte : ton email, puis ton code à 6 chiffres. Première fois : tu choisis ton code à 6 chiffres, sans attendre de mail.",
                      "Déjà un compte : votre email, puis votre code à 6 chiffres. Première fois : vous choisissez votre code à 6 chiffres, sans attendre de mail."
                    )}
                  </p>
                </div>
              )}

              <h1 id="connexion-existante" className="text-lg font-semibold text-slate-900">
                {modeInscription ? "Créer mon compte" : "Accéder à mon espace"}
              </h1>

              <p className="mt-1 text-sm text-slate-600">
                {modeInscription
                  ? T(
                      "Ton profil, ton email, puis ton code à 6 chiffres. Aucun mail à attendre.",
                      "Votre profil, votre email, puis votre code à 6 chiffres. Aucun mail à attendre."
                    )
                  : T("Ton email, puis ton code à 6 chiffres.", "Votre email, puis votre code à 6 chiffres.")}
              </p>

              {/* ÉTAPE 1 : LE PROFIL (inscription, premier écran) */}
              {premierEcranInscription && (
                <div className="mt-5">
                  <ChoixProfil choisi={choisi} tu={tu} manquant={profilManquant} onChoisir={choisirProfil} />
                </div>
              )}

              {/* CHEF D'ÉTABLISSEMENT : pas d'e-mail à taper, on écrit à Frédéric. */}
              {premierEcranInscription && chef && (
                <div className="mt-5 space-y-3">
                  <TitreEtape n={2}>Écrivez à Frédéric</TitreEtape>
                  <p className="text-sm text-slate-700">
                    Pour un établissement, pas de compte à créer ici : Frédéric vous répond et prépare l&apos;accès avec vous.
                  </p>
                  <Link
                    href="/contact"
                    className="block w-full rounded-lg bg-slate-800 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-slate-900"
                  >
                    Écrire à Frédéric
                  </Link>
                </div>
              )}

              {/* EMAIL */}
              {!needsProfile && !choisirPin && !(premierEcranInscription && chef) && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFeedback(null);
                  if (!normalizeEmail(email)) {
                    setErrorMsg(T("Écris ton adresse email.", "Merci de renseigner votre email."));
                    return;
                  }
                  setErrorMsg(null);
                  setPin("");
                  setModePin(true);
                }}
                className="mt-5 space-y-3"
              >
                {premierEcranInscription && (
                  <TitreEtape n={2}>{T("Ton email", "Votre email")}</TitreEtape>
                )}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-800">
                    Adresse email
                  </label>

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={T("ton.email@exemple.fr", "votre.email@exemple.fr")}
                    disabled={emailSent || loading || modePin}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring focus:ring-emerald-500/50 disabled:cursor-not-allowed disabled:bg-slate-100"
                  />
                </div>

                {/* 🌍 06/12, Frédéric : « le champ pays doit être visible à l'écran ! » →
                    dès le 1er écran de l'inscription (avant, seulement après le code).
                    Même état `pays` : il reste choisi à l'écran du profil. */}
                {modeInscription && !modePin && !emailSent && (
                  <div className="space-y-1.5">
                    <label htmlFor="inscription-pays-debut" className="text-sm font-medium text-slate-800">
                      {T("Ton pays", "Votre pays")}
                    </label>
                    <select
                      id="inscription-pays-debut"
                      value={pays}
                      onChange={(e) => setPays(e.target.value)}
                      disabled={loading}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring focus:ring-emerald-500/50 disabled:bg-slate-100"
                    >
                      {PAYS_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>
                )}

                {!modePin && !emailSent && (
                  <button
                    type="submit"
                    disabled={loading}
                    onClick={(e) => {
                      // Avant l'e-mail : le profil d'abord. Au clic (et non à
                      // l'envoi), sinon le navigateur réclame l'e-mail en premier.
                      if (!modeInscription || typeUtilisateur) return;
                      e.preventDefault();
                      setErrorMsg(null);
                      setProfilManquant(true);
                      const bloc = document.getElementById("choix-profil");
                      bloc?.scrollIntoView({ block: "center" });
                      bloc?.querySelector("button")?.focus({ preventScroll: true });
                    }}
                    className="w-full rounded-lg bg-emerald-600 text-white py-2.5 text-sm font-semibold hover:bg-emerald-500 transition disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Continuer
                  </button>
                )}

                {!modePin && errorMsg && (
                  <p className="text-sm font-semibold text-red-600">{errorMsg}</p>
                )}
                {!modePin && feedback && (
                  <p className="text-sm text-emerald-600">{feedback}</p>
                )}
              </form>
              )}

              {/* CODE À 6 CHIFFRES : connexion */}
              {modePin && !emailSent && !needsProfile && !choisirPin && (
                <form
                  onSubmit={handlePinLogin}
                  className="mt-4 space-y-3 rounded-lg bg-emerald-50 p-3 border border-emerald-200"
                >
                  <p className="text-sm font-semibold text-emerald-800 uppercase">
                    {etapePin === "nouveau"
                      ? T("Nouveau compte : retape ton code", "Nouveau compte : retapez votre code")
                      : etapePin === "choisir"
                        ? T("Confirme ton nouveau code", "Confirmez votre nouveau code")
                        : modeInscription
                          ? T("Choisis ton code (6 chiffres)", "Choisissez votre code (6 chiffres)")
                          : "Mon code (6 chiffres)"}
                  </p>
                  {/* ⭐ 01/12/2026 — À L'INSCRIPTION, ON NE DIT PLUS « SE CONNECTER ».
                      L'élève qui crée son compte choisit son code puis lisait
                      « Se connecter », et n'apprenait qu'après qu'il fallait le
                      retaper. Le chemin ne change pas (un compte qui existe déjà
                      avec ce code entre directement) : seuls les mots changent. */}
                  {modeInscription && !etapePin && (
                    <p className="text-[13px] font-semibold text-emerald-800">
                      {T(
                        "Invente 6 chiffres faciles à retenir. Tu les retaperas juste après pour vérifier.",
                        "Choisissez 6 chiffres faciles à retenir. Vous les retaperez juste après pour vérifier."
                      )}
                    </p>
                  )}
                  {etapePin === "nouveau" && (
                    <p className="text-[13px] text-emerald-700">
                      {T(
                        "Pas encore de compte pour cette adresse. Retape le code que tu viens de choisir : il servira à chaque connexion.",
                        "Pas encore de compte pour cette adresse. Retapez le code que vous venez de choisir : il servira à chaque connexion."
                      )}
                    </p>
                  )}
                  {etapePin === "choisir" && (
                    <p className="text-[13px] text-emerald-700">
                      {T(
                        "Ton compte n’a pas encore de code à 6 chiffres. Retape celui que tu viens de choisir : il servira à chaque connexion.",
                        "Votre compte n’a pas encore de code à 6 chiffres. Retapez celui que vous venez de choisir : il servira à chaque connexion."
                      )}
                    </p>
                  )}
                  <PointsCode n={pin.length} onEffacer={() => setPin("")} />
                  <ClavierCode
                    valeur={pin}
                    onChange={setPin}
                    longueurMax={6}
                    desactive={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || pin.length !== 6}
                    className="w-full rounded-lg bg-emerald-600 text-white py-2.5 text-sm font-semibold hover:bg-emerald-500 transition disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading
                      ? "Vérification..."
                      : etapePin === "nouveau"
                        ? "Créer mon compte"
                        : etapePin === "choisir"
                          ? "Enregistrer mon code"
                          : modeInscription
                            ? "Continuer"
                            : "Se connecter"}
                  </button>

                  {errorMsg && <p className="text-sm font-semibold text-red-600">{errorMsg}</p>}
                  {feedback && (
                    <p className="text-sm text-emerald-600">{feedback}</p>
                  )}

                  <details className="rounded-lg bg-white p-2 text-sm text-slate-700 border border-emerald-200">
                    <summary className="cursor-pointer text-center font-semibold text-emerald-700 underline">
                      Identifiant / code oublié
                    </summary>
                    <div className="mt-2 space-y-2">
                      <p>
                        <span className="font-semibold">Identifiant oublié :</span>{" "}
                        {T(
                          "c’est ton adresse email. Élève d’un établissement : demande tes codes à ton professeur.",
                          "c’est votre adresse email. Élève d’un établissement : demandez vos codes à votre professeur."
                        )}
                      </p>
                      <p>
                        <span className="font-semibold">Code oublié :</span>{" "}
                        {T("écris-nous depuis la page", "écrivez-nous depuis la page")}{" "}
                        <Link href="/contact" className="font-semibold underline">
                          Contact
                        </Link>
                        {T(
                          ", avec ton adresse email. On remet ton code à zéro, puis tu en choisis un nouveau.",
                          ", avec votre adresse email. On remet votre code à zéro, puis vous en choisissez un nouveau."
                        )}
                      </p>
                    </div>
                  </details>

                  <button
                    type="button"
                    onClick={resetEmailFlow}
                    disabled={loading}
                    className="w-full text-center text-sm text-slate-500 underline"
                  >
                    Changer d’email
                  </button>
                </form>
              )}

              {/* CODE À 6 CHIFFRES : le choisir (après le code par mail) */}
              {choisirPin && (
                <form
                  onSubmit={handleChoisirPin}
                  className="mt-4 space-y-3 rounded-lg bg-emerald-50 p-3 border border-emerald-200"
                >
                  <p className="text-sm font-semibold text-emerald-800 uppercase">
                    {T("Choisis ton code à 6 chiffres", "Choisissez votre code à 6 chiffres")}
                  </p>
                  <p className="text-[13px] text-emerald-700">
                    {T(
                      "La prochaine fois : ton email, puis ce code. Plus besoin d’attendre le mail.",
                      "La prochaine fois : votre email, puis ce code. Plus besoin d’attendre le mail."
                    )}
                  </p>
                  <PointsCode n={pin.length} onEffacer={() => setPin("")} />
                  <ClavierCode
                    valeur={pin}
                    onChange={setPin}
                    longueurMax={6}
                    desactive={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || pin.length !== 6}
                    className="w-full rounded-lg bg-emerald-600 text-white py-2.5 text-sm font-semibold hover:bg-emerald-500 transition disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Enregistrement..." : "Enregistrer mon code"}
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() =>
                      routeEmailProfile(choisirPin.profile, choisirPin.token)
                    }
                    className="w-full text-center text-sm text-slate-500 underline"
                  >
                    Plus tard
                  </button>
                  {errorMsg && <p className="text-sm font-semibold text-red-600">{errorMsg}</p>}
                  {feedback && (
                    <p className="text-sm text-emerald-600">{feedback}</p>
                  )}
                </form>
              )}

              {/* OTP */}
              {emailSent && !needsProfile && !choisirPin && (
                <form
                  onSubmit={handleOtpSubmit}
                  className="mt-4 space-y-3 rounded-lg bg-emerald-50 p-3 border border-emerald-200"
                >
                  <p className="text-sm font-semibold text-emerald-800 uppercase">
                    Entrer le code reçu par email
                  </p>

                  {sentEmail && (
                    <p className="text-[13px] text-emerald-700">
                      Code envoyé à{" "}
                      <span className="font-semibold">{sentEmail}</span>
                    </p>
                  )}

                  <input
                    type="text"
                    inputMode="numeric"
                    value={otpCode}
                    onChange={(e) =>
                      setOtpCode(e.target.value.replace(/[^\d]/g, ""))
                    }
                    placeholder="Code (6 à 8 chiffres)"
                    maxLength={8}
                    className="w-full rounded-lg border border-emerald-300 px-3 py-2 text-center text-xl font-semibold tracking-[0.4em] outline-none focus:border-emerald-500 focus:ring"
                  />

                  <ClavierCode
                    valeur={otpCode}
                    onChange={setOtpCode}
                    desactive={loading}
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-emerald-600 text-white py-2 text-sm font-semibold hover:bg-emerald-500 transition disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Vérification..." : "Valider le code"}
                  </button>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={loading || cooldown > 0}
                      className="w-1/2 rounded-lg border border-emerald-300 bg-white py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 transition disabled:opacity-60"
                    >
                      {cooldown > 0 ? `Renvoyer (${cooldown}s)` : "Renvoyer"}
                    </button>

                    <button
                      type="button"
                      onClick={resetEmailFlow}
                      disabled={loading}
                      className="w-1/2 rounded-lg border border-emerald-300 bg-white py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 transition disabled:opacity-60"
                    >
                      Changer d’email
                    </button>
                  </div>

                  {errorMsg && (
                    <p className="text-sm font-semibold text-red-600">{errorMsg}</p>
                  )}
                  {feedback && (
                    <p className="text-[13px] text-emerald-700">{feedback}</p>
                  )}
                </form>
              )}

              {/* COMPLÉMENT DE PROFIL (nouveaux comptes) */}
              {needsProfile && (
                <form
                  onSubmit={handleProfileSubmit}
                  className="mt-4 space-y-3 rounded-lg bg-emerald-50 p-3 border border-emerald-200"
                >
                  <p className="text-sm font-semibold text-emerald-800 uppercase">
                    {T("Bienvenue ! Complète ton profil", "Bienvenue ! Complétez votre profil")}
                  </p>
                  {pendingAuth?.email && (
                    <p className="text-[13px] text-emerald-700">
                      Compte créé pour{" "}
                      <span className="font-semibold">{pendingAuth.email}</span>
                    </p>
                  )}

                  <div className="space-y-1.5">
                    {/* 24/11/2026 : un élève donne son PRÉNOM — le site n'affiche
                        jamais le nom de famille d'un élève. */}
                    <label className="text-sm font-medium text-slate-800">
                      {tu ? "Ton prénom" : "Nom"}
                    </label>
                    <input
                      type="text"
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      placeholder={tu ? "Ton prénom (pas ton nom de famille)" : "Votre nom"}
                      disabled={loading}
                      className="w-full rounded-lg border border-emerald-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring disabled:bg-slate-100"
                    />
                  </div>

                  {/* 17/12/2026 : choisi au premier écran, le profil n'est pas
                      redemandé. La liste revient si rien n'est choisi (arrivée par
                      « Connexion ») ou avec « Changer ». */}
                  {pendingAuth?.email !== ADMIN_EMAIL && typeUtilisateur && !changerProfil && (
                    <p className="flex items-center justify-between gap-2 text-sm text-slate-800">
                      <span>
                        Je suis :{" "}
                        <span className="font-bold">
                          {PROFILE_OPTIONS.find((o) => o.value === typeUtilisateur)?.label}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setChangerProfil(true)}
                        disabled={loading}
                        className="rounded px-2 py-1 font-semibold text-emerald-800 underline"
                      >
                        Changer
                      </button>
                    </p>
                  )}
                  {pendingAuth?.email !== ADMIN_EMAIL && (!typeUtilisateur || changerProfil) && (
                    <div className="space-y-2">
                      <p id="je-suis" className="text-sm font-medium text-slate-800">
                        Je suis {!typeUtilisateur && <span className="text-slate-600">(à choisir)</span>}
                      </p>
                      <div role="group" aria-labelledby="je-suis" className="grid grid-cols-2 gap-2">
                        {PROFILE_OPTIONS.map((option) => {
                          const active = typeUtilisateur === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              aria-pressed={active}
                              onClick={() => {
                                choisirProfil(option.value);
                                setChangerProfil(false);
                                // Un message écrit au « tu » ne reste pas
                                // affiché sous un profil au « vous » (choisirProfil l'efface).
                              }}
                              disabled={loading}
                              className={`rounded-lg border px-3 py-2 text-left text-sm font-semibold transition [&:last-child:nth-child(odd)]:col-span-2 disabled:cursor-not-allowed disabled:opacity-60 ${
                                active
                                  ? "border-emerald-700 bg-emerald-700 text-white"
                                  : "border-emerald-200 bg-white/60 text-slate-700 hover:border-emerald-400"
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 🌍 Pays : prof, élève, parent (04/12/2026). */}
                  {pendingAuth?.email !== ADMIN_EMAIL && typeUtilisateur !== "perso" && (
                    <div className="space-y-1.5">
                      <label htmlFor="inscription-pays" className="text-sm font-medium text-slate-800">
                        {tu ? "Ton pays" : "Votre pays"}
                      </label>
                      <select
                        id="inscription-pays"
                        value={pays}
                        onChange={(e) => setPays(e.target.value)}
                        disabled={loading}
                        className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring disabled:bg-slate-100"
                      >
                        {PAYS_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Classe : demandée seulement aux élèves, pour que l'accueil
                      et le coach recommandent directement le bon niveau
                      (comme les comptes établissement). */}
                  {typeUtilisateur === "eleve" && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-800">
                        Ta classe
                      </label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {CLASSE_OPTIONS.map((option) => {
                          const active = classe === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => setClasse(option.value)}
                              disabled={loading}
                              className={`rounded-lg border px-2 py-1.5 text-center text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                                active
                                  ? "border-emerald-500 bg-white text-emerald-800"
                                  : "border-emerald-200 bg-white/60 text-slate-700 hover:border-emerald-400"
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-[13px] text-slate-500">
                        Pour te proposer directement les exercices de ton niveau.
                      </p>
                    </div>
                  )}

                  <label className="flex items-start gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={accepteCgv}
                      onChange={(e) => setAccepteCgv(e.target.checked)}
                      disabled={loading}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    {/* 25/11/2026 — UN ENFANT N'ACCEPTE PAS DES « CGV » (parcours
                        élève du 24/11). Avant 15 ans, l'accord d'un parent est
                        exigé pour créer un compte en ligne (RGPD art. 8, loi
                        Informatique et libertés art. 45) : la case reste donc
                        OBLIGATOIRE, mais dit ce qu'elle veut dire, en mots
                        d'enfant. Elle remplit la même colonne accepte_cgv. */}
                    {tu ? (
                      <span>
                        Un adulte (parent ou prof) est d&apos;accord pour que je
                        crée mon compte.{" "}
                        <Link href="/cgu" className="text-emerald-600 underline">
                          Les règles du site
                        </Link>
                      </span>
                    ) : (
                      <span>
                        J&apos;accepte les{" "}
                        <Link href="/cgu" className="text-emerald-600 underline">
                          conditions générales d&apos;utilisation
                        </Link>{" "}
                        d&apos;EleveAI.
                      </span>
                    )}
                  </label>

                  <label className="flex items-start gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={accepteNewsletter}
                      onChange={(e) => setAccepteNewsletter(e.target.checked)}
                      disabled={loading}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span>
                      {T(
                        "Je veux recevoir des emails sur les nouveautés.",
                        "J'accepte de recevoir des emails sur les nouveautés."
                      )}
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-emerald-600 text-white py-2 text-sm font-semibold hover:bg-emerald-500 transition disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Création..." : "Créer mon compte"}
                  </button>

                  {errorMsg && (
                    <p className="text-sm font-semibold text-red-600">{errorMsg}</p>
                  )}
                  {feedback && (
                    <p className="text-[13px] text-emerald-700">{feedback}</p>
                  )}
                </form>
              )}

              {/* ✅ CONNEXION ÉTABLISSEMENT (sous la partie email) — en mode
                  CONNEXION seulement ; à l'inscription, un simple renvoi.
                  ⛔ 25/11/2026 : AU PREMIER ÉCRAN SEULEMENT (la saisie de
                  l'email). Pendant le code et l'étape profil, il faisait croire
                  à un second formulaire à remplir (parcours élève du 24/11).
                  « Changer d'email » le fait revenir. Il s'adresse aux élèves :
                  toujours au « tu ». */}
              {modePin || emailSent || needsProfile || choisirPin ? null : modeInscription ? (
                /* ⭐ 01/12/2026, Frédéric : « la vision du code établissement est
                   obligatoire dans connexion, mais pour inscription à réfléchir ».
                   Tranché : pas le formulaire (un élève à codes ne S'INSCRIT pas,
                   il se connecte), mais un encart qu'on voit, au lieu d'une petite
                   ligne grise. Le risque évité : l'élève de la classe qui clique
                   « Inscription » et se crée un compte email en double. Le bouton
                   ouvre la Connexion, directement sur le code établissement. */
                <div className="mt-5 border-t border-slate-200 pt-4">
                  <div className="flex items-center gap-3 rounded-xl border-2 border-amber-300 bg-amber-50 p-3">
                    <span aria-hidden="true" className="text-3xl leading-none">🪪</span>
                    <div className="min-w-0">
                      <p className="text-sm font-black text-slate-900">
                        Ton prof t’a donné une carte avec des codes&nbsp;?
                      </p>
                      <p className="text-[13px] font-semibold text-slate-700">
                        Pas besoin de t’inscrire : tu as déjà un compte.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          choisirMode(false);
                          setTimeout(() => {
                            document.getElementById("connexion-etablissement")?.scrollIntoView({ block: "center" });
                            document.getElementById("code-etablissement")?.focus();
                          }, 50);
                        }}
                        className="mt-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800"
                      >
                        Me connecter avec mes codes
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
              <div id="connexion-etablissement" className="mt-5 border-t border-slate-200 pt-5">
                <h2 className="text-sm font-semibold text-slate-900">
                  {/* 06/12 : mêmes mots que la carte imprimée (Code classe, Mon code, Mot de passe). */}
                  J’ai la carte de mon prof
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Tape les 3 codes écrits sur ta carte.
                </p>

                <form onSubmit={handleEtablissementSubmit} className="mt-3 space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-800">
                      Code classe
                    </label>
                    <input
                      id="code-etablissement"
                      type="text"
                      value={codeEtablissement}
                      onChange={(e) => setCodeEtablissement(e.target.value)}
                      placeholder="Ex : CSJ6A"
                      disabled={loadingEtab}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring focus:ring-emerald-500/50 disabled:cursor-not-allowed disabled:bg-slate-100"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-800">
                      Mon code
                    </label>
                    <input
                      type="text"
                      value={codeUtilisateur}
                      onChange={(e) => setCodeUtilisateur(e.target.value)}
                      placeholder="Ex : 6A07"
                      disabled={loadingEtab}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring focus:ring-emerald-500/50 disabled:cursor-not-allowed disabled:bg-slate-100"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-800">
                      Mot de passe
                    </label>
                    <div className="relative">
                      <input
                        id="mot-de-passe-etablissement"
                        type={showPassword ? "text" : "password"}
                        value={motDePasse}
                        onChange={(e) => setMotDePasse(e.target.value.toUpperCase())}
                        placeholder="Ex: GRANDRAID"
                        disabled={loadingEtab}
                        autoCapitalize="characters"
                        autoCorrect="off"
                        autoComplete="off"
                        spellCheck={false}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 pr-10 text-sm uppercase outline-none focus:border-emerald-500 focus:ring focus:ring-emerald-500/50 disabled:cursor-not-allowed disabled:bg-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition"
                        tabIndex={-1}
                        aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loadingEtab}
                    className="w-full rounded-lg bg-slate-900 text-white py-2.5 text-sm font-semibold hover:bg-slate-800 transition disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loadingEtab ? "Vérification..." : "Se connecter (établissement)"}
                  </button>

                  {errorEtab && <p className="text-sm font-semibold text-red-600">{errorEtab}</p>}
                  {feedbackEtab && <p className="text-sm text-emerald-600">{feedbackEtab}</p>}
                </form>
              </div>
              )}

            </div>

            {/* BADGES */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
              <div className="inline-flex items-center gap-1.5">
                <span>🇫🇷</span>
                <span>Hébergé en France</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <span>🔒</span>
                <span>Données chiffrées</span>
              </div>
            </div>
          </div>
        </div>


        {/* ── COLONNE DROITE ────────────────────────────────────────────────
            Ce que le site apporte au profil choisi à gauche, puis la preuve.
            17/12/2026 : le choix du profil est passé dans le formulaire. */}
        <ColonneDroite
          inscription={modeInscription}
          choisi={choisi}
          tu={tu}
          chiffres={chiffres}
          apercuBilan={apercuBilan}
        />
      </div>
    </main>
  );
}

/**
 * Les boutons « Inscription » / « Connexion » du header changent l'URL SANS
 * recharger la page (?inscription=1 ou non) : on suit l'URL pour que l'onglet
 * suive. Le QR des cartes (?etab=…&code=…) est toujours une connexion.
 * Dans un <Suspense> : useSearchParams sans lui casse le build Vercel.
 */
function SuivreModeDansLUrl({ onChange }: { onChange: (v: boolean) => void }) {
  const params = useSearchParams();
  const inscription =
    params.get("inscription") === "1" && !params.get("etab") && !params.get("code");
  useEffect(() => {
    onChange(inscription);
  }, [inscription, onChange]);
  return null;
}
