import { Github, Linkedin, Mail } from "lucide-react"
import { profile, QUOTE_ANCHOR, sections } from "../data/profile"

/** Le pied de page renvoie aux sections, sans l'accueil ni le devis (lien juste à côté). */
const FOOTER_SECTIONS = sections.filter(({ id }) => id !== "top" && `#${id}` !== QUOTE_ANCHOR)

const SOCIALS = [
    { label: "GitHub", href: profile.github, icon: Github, external: true },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, external: true },
    { label: "Email", href: `mailto:${profile.email}`, icon: Mail, external: false },
] as const

const Footer = () => (
    <footer className="border-t border-foreground/5 px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row md:items-start">
            <div className="space-y-2 text-center md:text-left">
                <p className="font-bold tracking-tight">
                    {profile.firstName} {profile.lastName}
                </p>
                <p className="text-sm text-zinc-500">
                    {profile.role} · {profile.location}
                </p>
                <a href={QUOTE_ANCHOR} className="inline-block text-sm font-semibold text-violet-600 hover:text-violet-500 dark:text-violet-400">
                    Demander un devis →
                </a>
            </div>

            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-zinc-500">
                {FOOTER_SECTIONS.map(({ id, label }) => (
                    <li key={id}>
                        <a href={`#${id}`} className="transition-colors hover:text-foreground">
                            {label}
                        </a>
                    </li>
                ))}
            </ul>

            <div className="flex flex-col items-center gap-4 md:items-end">
                <ul className="flex gap-2">
                    {SOCIALS.map(({ label, href, icon: Icon, external }) => (
                        <li key={label}>
                            <a
                                href={href}
                                aria-label={label}
                                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                className="block rounded-full border border-foreground/10 p-2.5 text-zinc-500 transition-colors hover:bg-foreground/5 hover:text-foreground"
                            >
                                <Icon className="h-4 w-4" aria-hidden />
                            </a>
                        </li>
                    ))}
                </ul>
                <p className="text-xs text-zinc-500">
                    © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
                </p>
            </div>
        </div>
    </footer>
)

export default Footer
