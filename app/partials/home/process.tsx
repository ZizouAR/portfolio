import QuoteButton from "../../components/quote-button"
import Reveal from "../../components/reveal"
import SectionHeader from "../../components/section-header"
import { profile, steps } from "../../data/profile"

const Process = () => (
    <section id="methode" className="relative px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <SectionHeader
                eyebrow="Méthode"
                title="Comment se déroule un projet"
                description="Une démarche simple et transparente : vous savez toujours où en est votre projet, et ce qu’il vous coûte."
            />

            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => (
                    <li key={step.title}>
                        <Reveal index={index} className="relative h-full rounded-3xl border border-foreground/10 bg-foreground/[0.02] p-7">
                            <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600 text-lg font-bold text-white shadow-md shadow-violet-500/25">
                                {index + 1}
                            </span>
                            <h3 className="mb-2 text-lg font-bold tracking-tight">{step.title}</h3>
                            <p className="leading-relaxed text-zinc-500 dark:text-zinc-400">{step.text}</p>
                        </Reveal>
                    </li>
                ))}
            </ol>

            <Reveal className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-purple-500/5 to-transparent p-8 text-center md:p-12">
                <h3 className="text-2xl font-bold tracking-tight md:text-4xl">Un projet en tête ?</h3>
                <p className="mx-auto mt-3 max-w-xl text-zinc-500 md:text-lg dark:text-zinc-400">
                    Décrivez votre besoin en quelques lignes : je vous réponds sous {profile.responseTime} avec une première
                    analyse.
                </p>
                <QuoteButton label="Demander un devis gratuit" className="mt-8" />
            </Reveal>
        </div>
    </section>
)

export default Process
