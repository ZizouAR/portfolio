import { Plus } from "lucide-react"
import Reveal from "../../components/reveal"
import SectionHeader from "../../components/section-header"
import { faq } from "../../data/profile"

const Faq = () => (
    <section id="faq" className="relative px-6 py-24">
        <div className="mx-auto flex max-w-3xl flex-col gap-12">
            <SectionHeader eyebrow="FAQ" title="Vos questions" description="Les réponses aux questions qu’on me pose le plus souvent." />

            <Reveal className="divide-y divide-foreground/10 rounded-3xl border border-foreground/10 bg-foreground/[0.02] px-6 backdrop-blur-sm md:px-8">
                {faq.map((item) => (
                    <details key={item.question} className="group py-5">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                            {item.question}
                            <Plus
                                className="h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-300 group-open:rotate-45"
                                aria-hidden
                            />
                        </summary>
                        <p className="mt-3 leading-relaxed text-zinc-500 dark:text-zinc-400">{item.answer}</p>
                    </details>
                ))}
            </Reveal>
        </div>
    </section>
)

export default Faq
