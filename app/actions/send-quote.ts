"use server"

import { budgets, profile, projectTypes, QUOTE_HONEYPOT, timelines } from "../data/profile"

/*
 * Envoi de la demande de devis par Resend (https://resend.com).
 * Variables d'environnement (voir .env.example) :
 * - RESEND_API_KEY   obligatoire
 * - QUOTE_TO_EMAIL   où arrivent les demandes (par défaut l'email du profil)
 * - QUOTE_FROM_EMAIL l'expéditeur, sur un domaine vérifié chez Resend
 *                    (par défaut l'adresse de test de Resend, qui n'écrit qu'au titulaire du compte)
 */

export type QuoteResult = { status: "idle" } | { status: "sent" } | { status: "error"; message: string }

const DEFAULT_FROM = "Site <onboarding@resend.dev>"
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const SEND_FAILED = `L’envoi n’a pas abouti. Réessayez dans un instant, ou écrivez-moi directement à ${profile.email}.`

/** Une ligne : sans retour à la ligne, espaces resserrés, longueur bornée. */
const line = (value: FormDataEntryValue | null, max: number): string =>
    (typeof value === "string" ? value : "").replace(/\s+/g, " ").trim().slice(0, max)

const text = (value: FormDataEntryValue | null, max: number): string =>
    (typeof value === "string" ? value : "").trim().slice(0, max)

const oneOf = (value: string, options: ReadonlyArray<string>): boolean => options.includes(value)

export async function sendQuote(_previous: QuoteResult, formData: FormData): Promise<QuoteResult> {
    if (line(formData.get(QUOTE_HONEYPOT), 200) !== "") {
        return { status: "sent" }
    }

    const request = {
        name: line(formData.get("name"), 100),
        company: line(formData.get("company"), 100),
        email: line(formData.get("email"), 200),
        phone: line(formData.get("phone"), 30),
        projectType: line(formData.get("projectType"), 100),
        budget: line(formData.get("budget"), 100),
        timeline: line(formData.get("timeline"), 100),
        description: text(formData.get("description"), 5000),
    }

    if (
        request.name === "" ||
        !EMAIL_PATTERN.test(request.email) ||
        request.description === "" ||
        !oneOf(request.projectType, projectTypes) ||
        !oneOf(request.budget, budgets) ||
        !oneOf(request.timeline, timelines)
    ) {
        return { status: "error", message: "Certains champs sont manquants ou invalides : vérifiez le formulaire." }
    }

    const apiKey = process.env.RESEND_API_KEY
    if (apiKey === undefined || apiKey === "") {
        console.error("[devis] RESEND_API_KEY manquante : la demande n’a pas été envoyée.")
        return { status: "error", message: SEND_FAILED }
    }

    const who = request.company !== "" ? request.company : request.name
    const body = [
        `Nom : ${request.name}`,
        `Entreprise : ${request.company !== "" ? request.company : "—"}`,
        `Email : ${request.email}`,
        `Téléphone : ${request.phone !== "" ? request.phone : "—"}`,
        `Type de projet : ${request.projectType}`,
        `Budget : ${request.budget}`,
        `Délai : ${request.timeline}`,
        "",
        "Description du projet :",
        request.description,
        "",
        "—",
        "Envoyé depuis le formulaire de devis du site. Répondez à cet email pour écrire au client.",
    ].join("\n")

    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                from: process.env.QUOTE_FROM_EMAIL || DEFAULT_FROM,
                to: [process.env.QUOTE_TO_EMAIL || profile.email],
                reply_to: request.email,
                subject: `Demande de devis — ${request.projectType} (${who})`,
                text: body,
            }),
            signal: AbortSignal.timeout(10_000),
        })

        if (!response.ok) {
            console.error(`[devis] Resend a refusé l’envoi (${response.status}) :`, await response.text())
            return { status: "error", message: SEND_FAILED }
        }
    } catch (error) {
        console.error("[devis] Resend injoignable :", error)
        return { status: "error", message: SEND_FAILED }
    }

    return { status: "sent" }
}
