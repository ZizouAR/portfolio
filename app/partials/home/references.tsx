import CompanyLogo from "../../components/company-logo"
import Reveal from "../../components/reveal"
import SectionHeader, { Accent } from "../../components/section-header"
import { references } from "../../data/profile"

const References = () => (
    <section id="references" className="relative px-6 py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
            <SectionHeader
                eyebrow="Références"
                title={
                    <>
                        Ils m’ont fait <Accent>confiance</Accent>
                    </>
                }
            />

            <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {references.map((reference, index) => (
                    <li key={reference.company}>
                        <Reveal index={index} className="h-full">
                            <a
                                href={reference.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`${reference.company} — voir le site`}
                                className="flex h-full flex-col items-center justify-between gap-3 rounded-2xl border border-foreground/10 bg-foreground/[0.02] px-4 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/30 hover:bg-foreground/[0.04]"
                            >
                                <span className="flex h-16 w-full items-center justify-center">
                                    <CompanyLogo
                                        logo={reference.logo}
                                        name={reference.company}
                                        className={`${reference.logoClass} max-w-full object-contain`}
                                    />
                                </span>
                                <span className="text-center text-xs text-zinc-500">{reference.activity}</span>
                            </a>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </div>
    </section>
)

export default References
