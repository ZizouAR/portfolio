import { Building2, Rocket, Users, type LucideIcon } from "lucide-react"
import Reveal from "../../components/reveal"
import SectionHeader, { Accent } from "../../components/section-header"
import { audiences, type AudienceIcon } from "../../data/profile"

const ICONS: Record<AudienceIcon, LucideIcon> = {
    startup: Rocket,
    business: Building2,
    agency: Users,
}

const Audiences = () => (
    <section id="pour-qui" className="relative px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <SectionHeader
                eyebrow="Pour qui"
                title={
                    <>
                        Un partenaire technique <Accent>à votre mesure</Accent>
                    </>
                }
                description="Que vous lanciez un produit, que vous digitalisiez votre activité ou que vous cherchiez du renfort, je m’adapte à votre situation."
            />

            <div className="grid gap-6 md:grid-cols-3">
                {audiences.map((audience, index) => {
                    const Icon = ICONS[audience.icon]
                    return (
                        <Reveal key={audience.who} index={index} className="h-full">
                            <article className="flex h-full flex-col gap-5 rounded-3xl border border-foreground/10 bg-foreground/[0.02] p-8 backdrop-blur-sm transition-colors duration-300 hover:border-foreground/20 hover:bg-foreground/[0.04]">
                                <div className="flex items-center gap-3">
                                    <span className="rounded-xl bg-foreground p-2.5 text-background">
                                        <Icon className="h-5 w-5" aria-hidden />
                                    </span>
                                    <h3 className="text-lg font-bold tracking-tight">{audience.who}</h3>
                                </div>
                                <p className="text-xl font-semibold leading-snug tracking-tight">« {audience.pain} »</p>
                                <p className="leading-relaxed text-zinc-500 dark:text-zinc-400">{audience.promise}</p>
                            </article>
                        </Reveal>
                    )
                })}
            </div>
        </div>
    </section>
)

export default Audiences
