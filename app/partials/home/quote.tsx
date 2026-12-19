"use client"

import { CircleCheck, ChevronDown, Github, Linkedin, LoaderCircle, Mail, MapPin, Send } from "lucide-react"
import { startTransition, useActionState, useState, type ChangeEvent, type FormEvent } from "react"
import { sendQuote, type QuoteResult } from "../../actions/send-quote"
import Reveal from "../../components/reveal"
import SectionHeader, { Accent } from "../../components/section-header"
import { afterQuote, budgets, profile, projectTypes, QUOTE_HONEYPOT, timelines } from "../../data/profile"

interface QuoteRequest {
    name: string
    company: string
    email: string
    phone: string
    projectType: string
    budget: string
    timeline: string
    description: string
}

const EMPTY_REQUEST: QuoteRequest = {
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    timeline: "",
    description: "",
}

const IDLE: QuoteResult = { status: "idle" }

/** Solution de secours si l'envoi échoue : la demande s'ouvre, déjà rédigée, dans la messagerie du visiteur. */
const toMailto = (to: string, r: QuoteRequest): string => {
    const subject = `Demande de devis — ${r.projectType}${r.company !== "" ? ` (${r.company})` : ""}`
    const body = [
        `Nom : ${r.name}`,
        `Entreprise : ${r.company !== "" ? r.company : "—"}`,
        `Email : ${r.email}`,
        `Téléphone : ${r.phone !== "" ? r.phone : "—"}`,
        `Type de projet : ${r.projectType}`,
        `Budget : ${r.budget}`,
        `Délai : ${r.timeline}`,
        "",
        "Description du projet :",
        r.description,
    ].join("\n")
    return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const FIELD_CLASS =
    "w-full rounded-2xl border border-foreground/10 bg-foreground/[0.03] px-4 py-3.5 outline-none transition-all duration-300 placeholder:text-zinc-400 focus:border-violet-500/50 focus:bg-foreground/[0.05]"

const LABEL_CLASS = "text-sm font-medium text-zinc-600 dark:text-zinc-400"

interface SelectFieldProps {
    id: keyof QuoteRequest
    label: string
    value: string
    options: ReadonlyArray<string>
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void
}

const SelectField = ({ id, label, value, options, onChange }: SelectFieldProps) => (
    <div className="space-y-2">
        <label htmlFor={id} className={LABEL_CLASS}>
            {label}
        </label>
        <div className="relative">
            <select
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                required
                className={`${FIELD_CLASS} cursor-pointer appearance-none pr-11 ${value === "" ? "text-zinc-400" : ""}`}
            >
                <option value="" disabled>
                    Choisir…
                </option>
                {options.map((option) => (
                    <option key={option} value={option} className="text-foreground">
                        {option}
                    </option>
                ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden />
        </div>
    </div>
)

const QuoteForm = () => {
    const [request, setRequest] = useState<QuoteRequest>(EMPTY_REQUEST)
    /** L'email de la dernière demande envoyée : tant qu'il est là, on affiche la confirmation. */
    const [sentTo, setSentTo] = useState<string | null>(null)

    const [result, submit, pending] = useActionState(async (previous: QuoteResult, formData: FormData) => {
        const next = await sendQuote(previous, formData)
        if (next.status === "sent") {
            setSentTo(String(formData.get("email") ?? ""))
            setRequest(EMPTY_REQUEST)
        }
        return next
    }, IDLE)

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setRequest((prev) => ({ ...prev, [name]: value }))
    }

    /* Envoi à la main plutôt que par `action` : React viderait le formulaire, même en cas d'erreur. */
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        startTransition(() => submit(formData))
    }

    if (sentTo !== null) {
        return (
            <div
                role="status"
                className="flex flex-col items-center gap-5 rounded-3xl border border-emerald-500/20 bg-emerald-500/[0.04] p-8 text-center backdrop-blur-sm md:p-12"
            >
                <CircleCheck className="h-12 w-12 text-emerald-500" aria-hidden />
                <div className="space-y-2">
                    <h3 className="text-2xl font-bold tracking-tight">Demande envoyée, merci !</h3>
                    <p className="leading-relaxed text-zinc-500 dark:text-zinc-400">
                        Je l’ai bien reçue et vous réponds sous {profile.responseTime}
                        {sentTo !== "" ? (
                            <>
                                {" "}
                                à <span className="font-medium text-foreground">{sentTo}</span>
                            </>
                        ) : null}
                        .
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setSentTo(null)}
                    className="cursor-pointer text-sm font-medium text-violet-600 underline-offset-4 hover:underline dark:text-violet-400"
                >
                    Envoyer une autre demande
                </button>
            </div>
        )
    }

    return (
        <form
            onSubmit={handleSubmit}
            aria-busy={pending}
            className="space-y-5 rounded-3xl border border-foreground/10 bg-foreground/[0.02] p-6 backdrop-blur-sm md:p-8"
        >
            {/* Piège à robots : hors de l'écran, ignoré par les lecteurs d'écran et la navigation au clavier. */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
                <label htmlFor={QUOTE_HONEYPOT}>Ne pas remplir</label>
                <input id={QUOTE_HONEYPOT} name={QUOTE_HONEYPOT} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                    <label htmlFor="name" className={LABEL_CLASS}>
                        Nom complet
                    </label>
                    <input id="name" name="name" autoComplete="name" value={request.name} onChange={handleChange} required placeholder="Karim Benali" className={FIELD_CLASS} />
                </div>
                <div className="space-y-2">
                    <label htmlFor="company" className={LABEL_CLASS}>
                        Entreprise <span className="text-zinc-400">(facultatif)</span>
                    </label>
                    <input id="company" name="company" autoComplete="organization" value={request.company} onChange={handleChange} placeholder="Votre société" className={FIELD_CLASS} />
                </div>
                <div className="space-y-2">
                    <label htmlFor="email" className={LABEL_CLASS}>
                        Email
                    </label>
                    <input id="email" name="email" type="email" autoComplete="email" value={request.email} onChange={handleChange} required placeholder="vous@entreprise.dz" className={FIELD_CLASS} />
                </div>
                <div className="space-y-2">
                    <label htmlFor="phone" className={LABEL_CLASS}>
                        Téléphone <span className="text-zinc-400">(facultatif)</span>
                    </label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" value={request.phone} onChange={handleChange} placeholder="05 XX XX XX XX" className={FIELD_CLASS} />
                </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
                <SelectField id="projectType" label="Type de projet" value={request.projectType} options={projectTypes} onChange={handleChange} />
                <SelectField id="budget" label="Budget estimé" value={request.budget} options={budgets} onChange={handleChange} />
                <SelectField id="timeline" label="Délai souhaité" value={request.timeline} options={timelines} onChange={handleChange} />
            </div>

            <div className="space-y-2">
                <label htmlFor="description" className={LABEL_CLASS}>
                    Votre projet
                </label>
                <textarea
                    id="description"
                    name="description"
                    value={request.description}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Ce que vous voulez réaliser, pour qui, et ce qui existe déjà…"
                    className={`${FIELD_CLASS} resize-none`}
                />
            </div>

            {result.status === "error" && !pending ? (
                <div role="alert" className="space-y-1.5 rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] px-4 py-3.5 text-sm">
                    <p className="text-rose-600 dark:text-rose-400">{result.message}</p>
                    <a
                        href={toMailto(profile.email, request)}
                        className="inline-block font-medium text-foreground underline underline-offset-4"
                    >
                        Ouvrir la demande dans ma messagerie
                    </a>
                </div>
            ) : null}

            <button
                type="submit"
                disabled={pending}
                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 py-4 font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:scale-[1.01] hover:opacity-90 active:scale-[0.99] disabled:cursor-wait disabled:opacity-70 disabled:hover:scale-100"
            >
                {pending ? (
                    <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden />
                ) : (
                    <Send className="h-5 w-5" aria-hidden />
                )}
                {pending ? "Envoi en cours…" : "Envoyer ma demande de devis"}
            </button>

            <p className="text-center text-xs text-zinc-500">Gratuit et sans engagement.</p>
        </form>
    )
}

const DIRECT_CONTACTS = [
    { label: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, external: true },
    { label: "GitHub", href: profile.github, icon: Github, external: true },
] as const

const Quote = () => (
    <section id="devis" className="relative overflow-hidden px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <SectionHeader
                eyebrow="Devis gratuit"
                title={
                    <>
                        Parlons de <Accent>votre projet</Accent>
                    </>
                }
                description={`Quelques informations suffisent pour démarrer. Je vous réponds sous ${profile.responseTime}.`}
            />

            <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
                <Reveal>
                    <QuoteForm />
                </Reveal>

                <Reveal index={1} className="space-y-6">
                    <div className="rounded-3xl border border-foreground/10 bg-foreground/[0.02] p-7 backdrop-blur-sm">
                        <h3 className="mb-5 text-lg font-bold tracking-tight">Et ensuite ?</h3>
                        <ol className="space-y-4">
                            {afterQuote.map((line, index) => (
                                <li key={line} className="flex gap-3">
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-sm font-bold text-violet-600 dark:text-violet-400">
                                        {index + 1}
                                    </span>
                                    <span className="leading-relaxed text-zinc-500 dark:text-zinc-400">{line}</span>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div className="rounded-3xl border border-foreground/10 bg-foreground/[0.02] p-7 backdrop-blur-sm">
                        <h3 className="mb-4 text-lg font-bold tracking-tight">Me contacter directement</h3>
                        <ul className="space-y-3">
                            {DIRECT_CONTACTS.map(({ label, href, icon: Icon, external }) => (
                                <li key={href}>
                                    <a
                                        href={href}
                                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        className="flex items-center gap-3 break-all text-zinc-600 transition-colors hover:text-foreground dark:text-zinc-400"
                                    >
                                        <Icon className="h-4 w-4 shrink-0" aria-hidden />
                                        {label}
                                    </a>
                                </li>
                            ))}
                            <li className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                                <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                                Basé à {profile.city} · partout en Algérie
                            </li>
                        </ul>
                    </div>
                </Reveal>
            </div>
        </div>

        <div className="pointer-events-none absolute left-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-violet-500/5 blur-[120px]" aria-hidden />
        <div className="pointer-events-none absolute bottom-1/4 right-0 -z-10 h-96 w-96 rounded-full bg-purple-500/5 blur-[120px]" aria-hidden />
    </section>
)

export default Quote
