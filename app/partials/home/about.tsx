import { ArrowUpRight, Briefcase } from "lucide-react"
import CompanyLogo from "../../components/company-logo"
import Reveal from "../../components/reveal"
import { Accent } from "../../components/section-header"
import { experiences, profile, skills, type Experience } from "../../data/profile"

const ExperienceRow = ({ experience }: { experience: Experience }) => (
    <li className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:gap-6">
        <div className="flex h-9 w-40 shrink-0 items-center">
            {experience.logo !== undefined ? (
                <CompanyLogo logo={experience.logo} name={experience.company} className="h-7 max-w-full object-contain object-left" />
            ) : (
                <span className="inline-flex items-center gap-2 font-bold tracking-tight">
                    <span className="rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 p-1.5 text-white">
                        <Briefcase className="h-4 w-4" aria-hidden />
                    </span>
                    {experience.company}
                </span>
            )}
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-sm text-zinc-500">
                {experience.logo !== undefined && <span className="font-semibold text-foreground">{experience.company} · </span>}
                {experience.context}
                {experience.current === true && (
                    <span className="ml-2 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        En cours
                    </span>
                )}
            </p>
            <ul className="space-y-1">
                {experience.roles.map((role) => (
                    <li key={role.title + role.period} className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className="font-medium">{role.title}</span>
                        <span className="font-mono text-xs text-zinc-500">{role.period}</span>
                    </li>
                ))}
            </ul>
        </div>
    </li>
)

const About = () => (
    <section id="a-propos" className="relative px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <Reveal className="space-y-6">
                <span className="inline-block rounded-full border border-zinc-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:border-zinc-800">
                    À propos
                </span>
                <h2 className="text-4xl font-bold tracking-tighter md:text-5xl">
                    Un ingénieur, <Accent>pas une agence</Accent>
                </h2>
                <div className="space-y-4 text-lg leading-relaxed text-zinc-500 dark:text-zinc-400">
                    <p>
                        Je m’appelle <span className="font-medium text-foreground">{profile.firstName} {profile.lastName}</span>,
                        ingénieur logiciel diplômé du CESI (Bac +5). Depuis 2019, j’ai conçu et livré des applications web et
                        mobiles pour un intégrateur IT, une startup e-commerce et une société d’ingénierie logicielle :
                        d’abord comme développeur, puis comme chef de projet à la tête d’une équipe.
                    </p>
                    <p>
                        Aujourd’hui indépendant, je mets cette double expérience au service de vos projets : comprendre votre
                        besoin comme un chef de projet, le réaliser avec la rigueur d’un ingénieur.
                    </p>
                </div>
                <ul className="flex flex-wrap gap-2 pt-2" aria-label="Technologies">
                    {skills.map((skill) => (
                        <li
                            key={skill}
                            className="rounded-full border border-foreground/10 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400"
                        >
                            {skill}
                        </li>
                    ))}
                </ul>
                <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-violet-600 transition-colors hover:text-violet-500 dark:text-violet-400"
                >
                    Voir mon profil LinkedIn
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
            </Reveal>

            <Reveal index={1}>
                <div className="rounded-3xl border border-foreground/10 bg-foreground/[0.02] px-7 py-3 backdrop-blur-sm">
                    <h3 className="pb-1 pt-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">Parcours</h3>
                    <ol className="divide-y divide-foreground/5">
                        {experiences.map((experience) => (
                            <ExperienceRow key={experience.company} experience={experience} />
                        ))}
                    </ol>
                </div>
            </Reveal>
        </div>
    </section>
)

export default About
