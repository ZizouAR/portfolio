import { ClipboardList, Eye, LifeBuoy, MapPin, ShieldCheck, UserRound, type LucideIcon } from "lucide-react"
import Reveal from "../../components/reveal"
import SectionHeader, { Accent } from "../../components/section-header"
import { strengths, type StrengthIcon } from "../../data/profile"

const ICONS: Record<StrengthIcon, LucideIcon> = {
    single: UserRound,
    business: ClipboardList,
    quality: ShieldCheck,
    progress: Eye,
    local: MapPin,
    followup: LifeBuoy,
}

const Why = () => (
    <section id="pourquoi" className="relative px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <SectionHeader
                eyebrow="Pourquoi moi"
                title={
                    <>
                        Ce que vous gagnez à <Accent>travailler avec moi</Accent>
                    </>
                }
                description="La réactivité d’un indépendant, la rigueur d’un ingénieur, l’expérience d’un chef de projet."
            />

            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {strengths.map((strength, index) => {
                    const Icon = ICONS[strength.icon]
                    return (
                        <Reveal key={strength.title} index={index} className="flex gap-4">
                            <span className="h-fit rounded-xl border border-violet-500/20 bg-violet-500/10 p-2.5 text-violet-600 dark:text-violet-400">
                                <Icon className="h-5 w-5" aria-hidden />
                            </span>
                            <div className="space-y-2">
                                <h3 className="text-lg font-bold tracking-tight">{strength.title}</h3>
                                <p className="leading-relaxed text-zinc-500 dark:text-zinc-400">{strength.text}</p>
                            </div>
                        </Reveal>
                    )
                })}
            </div>
        </div>
    </section>
)

export default Why
