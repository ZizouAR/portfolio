import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Reveal from "../../components/reveal"
import SectionHeader, { Accent } from "../../components/section-header"
import { caseStudies, type CaseStudy } from "../../data/profile"

const CaseStudyCard = ({ study }: { study: CaseStudy }) => (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/[0.02] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:bg-foreground/[0.04]">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-foreground/10">
            <Image
                src={study.image.src}
                alt={study.image.alt}
                fill
                sizes="(min-width: 1024px) 368px, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-indigo-600 shadow-sm backdrop-blur dark:text-indigo-400">
                {study.sector}
            </span>
        </div>

        <div className="flex flex-1 flex-col gap-5 p-7">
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

            <footer className="mt-auto space-y-4 border-t border-foreground/5 pt-5">
                {study.tech.length > 0 ? (
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                        {study.tech.map((t) => (
                            <li
                                key={t}
                                className="rounded-full border border-foreground/5 bg-foreground/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500"
                            >
                                {t}
                            </li>
                        ))}
                    </ul>
                ) : null}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-zinc-500">{study.context}</span>
                    {study.url !== undefined ? (
                        <a
                            href={study.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 underline-offset-4 hover:underline dark:text-violet-400"
                        >
                            Voir le projet
                            <ArrowUpRight className="h-4 w-4" aria-hidden />
                            <span className="sr-only"> {study.title} (nouvel onglet)</span>
                        </a>
                    ) : null}
                </div>
            </footer>
        </div>
    </article>
)

const Realisations = () => (
    <section id="realisations" className="relative overflow-hidden px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <SectionHeader
                eyebrow="Réalisations"
                title={
                    <>
                        Des projets concrets, <Accent>des secteurs variés</Accent>
                    </>
                }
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
