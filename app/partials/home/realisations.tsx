import { Globe, LayoutDashboard, Smartphone, type LucideIcon } from "lucide-react"
import Reveal from "../../components/reveal"
import SectionHeader from "../../components/section-header"
import { caseStudies, type CaseStudy, type CaseStudyIcon } from "../../data/profile"

const ICONS: Record<CaseStudyIcon, LucideIcon> = {
    web: Globe,
    mobile: Smartphone,
    business: LayoutDashboard,
}

const CaseStudyCard = ({ study }: { study: CaseStudy }) => {
    const Icon = ICONS[study.icon]
    return (
        <article className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/[0.02] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:bg-foreground/[0.04]">
            <header className="flex items-start justify-between gap-4">
                <div className="rounded-2xl border border-foreground/5 bg-background p-3.5 shadow-sm transition-transform group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden />
                </div>
                <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-indigo-600 dark:text-indigo-400">
                    {study.sector}
                </span>
            </header>

            <h3 className="text-2xl font-bold tracking-tight">{study.title}</h3>

            <dl className="space-y-4 text-[15px] leading-relaxed">
                <div>
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">Le besoin</dt>
                    <dd className="text-zinc-600 dark:text-zinc-300">{study.need}</dd>
                </div>
                <div>
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">La solution</dt>
                    <dd className="text-zinc-600 dark:text-zinc-300">{study.solution}</dd>
                </div>
            </dl>

            <footer className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-foreground/5 pt-5">
                <ul className="flex flex-wrap gap-2">
                    {study.tech.map((t) => (
                        <li
                            key={t}
                            className="rounded-full border border-foreground/5 bg-foreground/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500"
                        >
                            {t}
                        </li>
                    ))}
                </ul>
                <span className="font-mono text-xs text-zinc-500">{study.context}</span>
            </footer>
        </article>
    )
}

const Realisations = () => (
    <section id="realisations" className="relative overflow-hidden px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <SectionHeader
                eyebrow="Réalisations"
                title="Des projets concrets, des secteurs variés"
                description="Logiciels métier, applications mobiles, plateformes web : quelques projets que j’ai menés, du besoin à la solution livrée."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {caseStudies.map((study, index) => (
                    <Reveal key={study.title} index={index} className="h-full">
                        <CaseStudyCard study={study} />
                    </Reveal>
                ))}
            </div>
        </div>

        <div
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/5 blur-[120px]"
            aria-hidden
        />
    </section>
)

export default Realisations
