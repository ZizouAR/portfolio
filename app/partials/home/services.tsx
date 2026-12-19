import { Bot, Globe, LayoutDashboard, Server, Smartphone, Wrench, type LucideIcon } from "lucide-react"
import Reveal from "../../components/reveal"
import SectionHeader from "../../components/section-header"
import { services, type Service, type ServiceIcon } from "../../data/profile"

const ICONS: Record<ServiceIcon, LucideIcon> = {
    web: Globe,
    mobile: Smartphone,
    business: LayoutDashboard,
    ai: Bot,
    rescue: Wrench,
    hosting: Server,
}

const ServiceCard = ({ service }: { service: Service }) => {
    const Icon = ICONS[service.icon]
    return (
        <article className="group relative h-full overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/[0.02] p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-foreground/20 hover:bg-foreground/[0.05]">
            <div
                className={`mb-6 inline-flex rounded-2xl bg-gradient-to-br ${service.gradient} p-3.5 text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
            >
                <Icon className="h-7 w-7" aria-hidden />
            </div>

            <h3 className="mb-3 text-2xl font-bold tracking-tight">{service.title}</h3>
            <p className="mb-6 leading-relaxed text-zinc-500 dark:text-zinc-400">{service.description}</p>

            <ul className="flex flex-wrap gap-2" aria-label="Exemples">
                {service.examples.map((example) => (
                    <li
                        key={example}
                        className="rounded-full border border-foreground/5 bg-foreground/5 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors group-hover:border-foreground/10 dark:text-zinc-400"
                    >
                        {example}
                    </li>
                ))}
            </ul>

            <div
                className={`pointer-events-none absolute -bottom-32 -right-32 h-64 w-64 ${service.glow} opacity-0 blur-[100px] transition-opacity duration-700 group-hover:opacity-100`}
                aria-hidden
            />
        </article>
    )
}

const Services = () => (
    <section id="services" className="relative overflow-hidden px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <SectionHeader
                eyebrow="Services"
                title="Ce que je réalise pour vous"
                description="Du site vitrine au logiciel métier complet, je prends en charge votre projet de bout en bout, ou seulement la partie qui vous manque."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service, index) => (
                    <Reveal key={service.title} index={index} className="h-full">
                        <ServiceCard service={service} />
                    </Reveal>
                ))}
            </div>
        </div>

        <div className="pointer-events-none absolute left-0 top-1/3 -z-10 h-96 w-96 rounded-full bg-violet-500/5 blur-[120px]" aria-hidden />
        <div className="pointer-events-none absolute bottom-1/3 right-0 -z-10 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]" aria-hidden />
    </section>
)

export default Services
