"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import QuoteButton from "../../components/quote-button"
import { floatingTechs, profile, reassurances, stats, type FloatingTech } from "../../data/profile"

const FloatingIcon = ({ tech, index }: { tech: FloatingTech; index: number }) => {
    const Icon = tech.icon
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: tech.delay, type: "spring", stiffness: 200 }}
            className={`absolute ${tech.position}`}
            aria-hidden
        >
            <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, 4, -4, 0] }}
                transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.25 }}
                className="group relative"
            >
                <div
                    className="h-14 w-14 rounded-2xl border border-foreground/10 bg-background/80 p-3.5 shadow-lg backdrop-blur-sm transition-colors duration-300 hover:border-foreground/30"
                    style={{ color: tech.color }}
                >
                    <Icon className="h-full w-full" />
                </div>
                <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-2 py-1 text-xs font-medium text-background opacity-0 transition-opacity group-hover:opacity-100">
                    {tech.name}
                </span>
            </motion.div>
        </motion.div>
    )
}

const Hero = () => (
    <section id="top" className="relative flex min-h-screen flex-col items-center justify-center px-6 pb-20 pt-28 text-center">
        {floatingTechs.map((tech, index) => (
            <FloatingIcon key={tech.name} tech={tech} index={index} />
        ))}

        <div className="relative z-10 max-w-5xl space-y-7">
            <div className="animate-fade-up opacity-0 [animation-delay:100ms]">
                <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-zinc-200 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 md:text-xs md:tracking-widest dark:border-zinc-800">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    Disponible pour de nouveaux projets
                </span>
            </div>

            <h1 className="animate-fade-up text-balance text-4xl font-bold leading-[1.1] tracking-tight opacity-0 [animation-delay:250ms] sm:text-5xl md:text-7xl">
                Votre application web ou mobile,{" "}
                <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    de l’idée à la mise en ligne.
                </span>
            </h1>

            <p className="mx-auto max-w-2xl animate-fade-up text-pretty text-lg leading-relaxed text-zinc-500 opacity-0 [animation-delay:400ms] md:text-xl dark:text-zinc-400">
                Je suis <span className="font-medium text-foreground">{profile.firstName} {profile.lastName}</span>,{" "}
                {profile.role.toLowerCase()} à {profile.city}. Je conçois, développe et mets en ligne des logiciels sur
                mesure pour les startups, les PME et les agences : un seul interlocuteur, du cahier des charges à la
                maintenance.
            </p>

            <div className="flex animate-fade-up flex-col justify-center gap-4 pt-2 opacity-0 [animation-delay:550ms] sm:flex-row">
                <QuoteButton label="Demander un devis gratuit" />
                <a
                    href="#realisations"
                    className="rounded-full border border-zinc-200 px-8 py-3.5 font-semibold transition-all hover:scale-105 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
                >
                    Voir mes réalisations
                </a>
            </div>

            <ul className="flex animate-fade-up flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-zinc-500 opacity-0 [animation-delay:650ms] dark:text-zinc-400">
                {reassurances.map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                        <Check className="h-4 w-4 text-emerald-500" aria-hidden />
                        {item}
                    </li>
                ))}
            </ul>

            <dl className="mx-auto grid max-w-xl animate-fade-up grid-cols-3 gap-4 pt-6 opacity-0 [animation-delay:800ms]">
                {stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
                        <dt className="text-xs leading-snug text-zinc-500 md:text-sm dark:text-zinc-400">{stat.label}</dt>
                        <dd className="text-2xl font-bold tracking-tight md:text-3xl">{stat.value}</dd>
                    </div>
                ))}
            </dl>
        </div>

        <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden>
            <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-violet-500/5 blur-[120px]" />
        </div>
    </section>
)

export default Hero
