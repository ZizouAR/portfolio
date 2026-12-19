import type { IconType } from "react-icons"
import {
    SiDocker,
    SiExpo,
    SiNextdotjs,
    SiNodedotjs,
    SiPostgresql,
    SiReact,
    SiTailwindcss,
    SiTypescript,
} from "react-icons/si"

/*
 * Tout le contenu du site vit ici : les sections ne font que l'afficher.
 * Le site s'adresse à des clients : on parle de leurs
 * besoins et de ce qu'ils obtiennent, on vouvoie.
 */

export const profile = {
    firstName: "Zineddine",
    lastName: "Ait Rabah",
    role: "Ingénieur logiciel indépendant",
    city: "Alger",
    location: "Alger, Algérie",
    email: "zineddinedj.aitrabah@gmail.com",
    linkedin: "https://www.linkedin.com/in/zineddine-ait-rabah-9a3108172/",
    github: "https://github.com/ZizouAR",
    responseTime: "24 h",
    /** Adresse du site en ligne : balises pour Google, sitemap, robots.txt. */
    siteUrl: "https://zineddine-aitrabah.com",
} as const

export const QUOTE_ANCHOR = "#devis"

/** Champ invisible du formulaire de devis : un visiteur le laisse vide, un robot le remplit. */
export const QUOTE_HONEYPOT = "website"

export interface PageSection {
    /** L'`id` de la section dans la page. */
    id: string
    /** Son titre court, celui du fil d'Ariane. */
    label: string
}

/** Les sections de la page, dans l'ordre de `app/page.tsx` : le fil d'Ariane de l'en-tête et le pied de page. */
export const sections: ReadonlyArray<PageSection> = [
    { id: "top", label: "Accueil" },
    { id: "references", label: "Références" },
    { id: "pour-qui", label: "Pour qui" },
    { id: "services", label: "Services" },
    { id: "pourquoi", label: "Pourquoi moi" },
    { id: "methode", label: "Méthode" },
    { id: "realisations", label: "Réalisations" },
    { id: "a-propos", label: "À propos" },
    { id: "faq", label: "FAQ" },
    { id: "devis", label: "Devis" },
]

/** Arguments affichés sous les boutons de l'accueil. */
export const reassurances = [
    `Réponse sous ${profile.responseTime}`,
    "Devis gratuit et sans engagement",
    "Partout en Algérie",
] as const

export const stats = [
    { value: "5+", label: "ans d’expérience" },
    { value: "≈ 10", label: "projets pilotés" },
    { value: "Bac +5", label: "ingénieur diplômé du CESI" },
] as const

/* ------------------------------------------------------------------ */
/* Icônes flottantes de l'accueil                                      */
/* ------------------------------------------------------------------ */

export interface FloatingTech {
    name: string
    icon: IconType
    /** Couleur de marque ; `currentColor` suit le thème (logos noirs). */
    color: string
    /** Classes de position Tailwind, écrites en entier pour être détectées. Masquées sur mobile, où elles chevauchent le texte. */
    position: string
    delay: number
}

export const floatingTechs: ReadonlyArray<FloatingTech> = [
    { name: "React", icon: SiReact, color: "#61DAFB", position: "hidden md:block md:top-[18%] md:left-[8%]", delay: 0 },
    { name: "Next.js", icon: SiNextdotjs, color: "currentColor", position: "hidden md:block md:top-[20%] md:right-[9%]", delay: 0.2 },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6", position: "hidden md:block md:top-[38%] md:left-[4%]", delay: 0.4 },
    { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E", position: "hidden md:block md:top-[38%] md:right-[5%]", delay: 0.6 },
    { name: "Expo", icon: SiExpo, color: "currentColor", position: "hidden md:block md:top-[60%] md:left-[6%]", delay: 0.8 },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", position: "hidden md:block md:top-[60%] md:right-[6%]", delay: 1 },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", position: "hidden md:block md:top-[80%] md:left-[11%]", delay: 1.2 },
    { name: "Docker", icon: SiDocker, color: "#2496ED", position: "hidden md:block md:top-[80%] md:right-[11%]", delay: 1.4 },
]

/* ------------------------------------------------------------------ */
/* Pour qui                                                            */
/* ------------------------------------------------------------------ */

export type AudienceIcon = "startup" | "business" | "agency"

export interface Audience {
    icon: AudienceIcon
    who: string
    pain: string
    promise: string
}

export const audiences: ReadonlyArray<Audience> = [
    {
        icon: "startup",
        who: "Startups & porteurs de projet",
        pain: "Vous avez une idée, il vous faut un produit.",
        promise:
            "Je transforme votre idée en une première version fonctionnelle, livrée vite et pensée pour grandir : de quoi convaincre vos premiers clients et vos partenaires.",
    },
    {
        icon: "business",
        who: "PME & entreprises",
        pain: "Vos équipes perdent du temps sur des fichiers Excel et des outils inadaptés.",
        promise:
            "Je développe le logiciel qui colle à vos processus : gestion, suivi d’activité, tableaux de bord, application mobile pour vos équipes sur le terrain.",
    },
    {
        icon: "agency",
        who: "Agences & ESN",
        pain: "Un pic de charge, une compétence qui manque à l’équipe.",
        promise:
            "Je renforce vos équipes sur vos projets clients, en React, Next.js, React Native et Node.js, avec l’autonomie d’un ancien chef de projet.",
    },
]

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type ServiceIcon = "web" | "mobile" | "business" | "ai" | "rescue" | "hosting"

export interface Service {
    icon: ServiceIcon
    title: string
    description: string
    examples: ReadonlyArray<string>
    /** Classes complètes : Tailwind ne génère pas de classe construite dynamiquement. */
    gradient: string
    glow: string
}

export const services: ReadonlyArray<Service> = [
    {
        icon: "web",
        title: "Sites & applications web",
        description:
            "Plateformes, espaces clients, e-commerce, back-offices : rapides, sécurisés et bien référencés sur Google.",
        examples: ["Plateforme SaaS", "Espace client", "E-commerce"],
        gradient: "from-blue-500 to-cyan-500",
        glow: "bg-blue-500/20",
    },
    {
        icon: "mobile",
        title: "Applications mobiles",
        description:
            "Une application iOS et Android à partir d’une seule base de code : vous touchez tous vos utilisateurs, pour le prix d’un seul développement.",
        examples: ["App client", "App terrain", "Réservation & messagerie"],
        gradient: "from-emerald-500 to-teal-500",
        glow: "bg-emerald-500/20",
    },
    {
        icon: "business",
        title: "Logiciels métier & ERP",
        description:
            "Des outils taillés pour votre activité : gestion commerciale, stocks, facturation, suivi des équipes, tableaux de bord.",
        examples: ["Force de vente", "Gestion de stocks", "Tableaux de bord"],
        gradient: "from-indigo-500 to-blue-600",
        glow: "bg-indigo-500/20",
    },
    {
        icon: "ai",
        title: "Intelligence artificielle",
        description:
            "Un assistant qui répond à partir de vos documents, des tâches répétitives automatisées : l’IA là où elle vous fait vraiment gagner du temps.",
        examples: ["Assistant sur vos documents", "Automatisation", "Analyse de textes"],
        gradient: "from-violet-500 to-purple-600",
        glow: "bg-violet-500/20",
    },
    {
        icon: "rescue",
        title: "Reprise & modernisation",
        description:
            "Une application lente, instable ou laissée en plan par son prestataire ? Je la reprends, la stabilise et la fais évoluer.",
        examples: ["Audit du code", "Corrections", "Nouvelles fonctionnalités"],
        gradient: "from-rose-500 to-pink-600",
        glow: "bg-rose-500/20",
    },
    {
        icon: "hosting",
        title: "Mise en ligne & maintenance",
        description:
            "Hébergement, déploiement automatisé, mises à jour et suivi : votre application reste en ligne, à jour et sécurisée.",
        examples: ["Hébergement", "Mises à jour", "Maintenance évolutive"],
        gradient: "from-amber-500 to-orange-500",
        glow: "bg-amber-500/20",
    },
]

/* ------------------------------------------------------------------ */
/* Pourquoi travailler avec moi                                        */
/* ------------------------------------------------------------------ */

export type StrengthIcon = "single" | "business" | "quality" | "progress" | "local" | "followup"

export interface Strength {
    icon: StrengthIcon
    title: string
    text: string
}

export const strengths: ReadonlyArray<Strength> = [
    {
        icon: "single",
        title: "Un seul interlocuteur",
        text: "Pas d’intermédiaire : la personne qui vous écoute est celle qui conçoit, développe et met en ligne votre projet.",
    },
    {
        icon: "business",
        title: "Votre métier avant le code",
        text: "Ancien chef de projet, je commence par comprendre vos processus et vos utilisateurs, puis je vous propose la solution la plus simple qui fonctionne.",
    },
    {
        icon: "quality",
        title: "Un logiciel qui dure",
        text: "Technologies modernes et éprouvées, architecture propre, sécurité pensée dès le départ : votre application pourra évoluer sans tout réécrire.",
    },
    {
        icon: "progress",
        title: "Vous suivez l’avancement",
        text: "Livraisons par étapes et démonstrations régulières : vous testez au fil de l’eau et ajustez avant qu’il ne soit trop tard.",
    },
    {
        icon: "local",
        title: "Proche de vous",
        text: "Basé à Alger, je me déplace pour les réunions qui comptent et je travaille avec des clients partout en Algérie.",
    },
    {
        icon: "followup",
        title: "Présent après la livraison",
        text: "Corrections, évolutions, nouvelles fonctionnalités : je reste à vos côtés une fois l’application en ligne.",
    },
]

/* ------------------------------------------------------------------ */
/* Méthode                                                             */
/* ------------------------------------------------------------------ */

export interface Step {
    title: string
    text: string
}

export const steps: ReadonlyArray<Step> = [
    {
        title: "Vous décrivez votre besoin",
        text: `Par le formulaire de devis ou par email. Je vous réponds sous ${profile.responseTime} pour en discuter.`,
    },
    {
        title: "Cadrage & devis",
        text: "Je reformule votre besoin, vous propose une solution et vous envoie un devis détaillé avec un planning. Gratuit et sans engagement.",
    },
    {
        title: "Développement par étapes",
        text: "Je développe par lots et vous montre régulièrement l’avancement. Vous testez, on ajuste ensemble.",
    },
    {
        title: "Mise en ligne & suivi",
        text: "Je déploie votre application, vous accompagne dans sa prise en main et en assure la maintenance si vous le souhaitez.",
    },
]

/* ------------------------------------------------------------------ */
/* Réalisations                                                        */
/* ------------------------------------------------------------------ */

export interface ProjectImage {
    /** Fichier dans public/realisations/ : capture d'écran ou illustration, format 16:10 (ex. 1200 × 750). */
    src: string
    /** Ce que montre l'image, pour les lecteurs d'écran et Google. */
    alt: string
}

export interface CaseStudy {
    title: string
    sector: string
    /** Le descriptif, en deux temps : le besoin du client, puis ce qui a été livré. */
    need: string
    solution: string
    tech: ReadonlyArray<string>
    /** Où et quand : ces projets ont été menés en entreprise, on le dit. */
    context: string
    /** Obligatoire : chaque réalisation a son image. */
    image: ProjectImage
    /** Le projet en ligne (site, fiche App Store / Play Store…), s'il est public. */
    url?: string
}

export const caseStudies: ReadonlyArray<CaseStudy> = [
    {
        title: "Gestion de force de vente",
        sector: "Télécoms",
        need: "Un fournisseur de téléphonie voulait piloter ses commerciaux, son catalogue et ses stocks dans un seul outil.",
        solution:
            "Une plateforme web (catalogue, stocks, comptabilité) et une application mobile pour les délégués sur le terrain.",
        tech: ["Laravel", "React Native", "Expo"],
        context: "Chez NetBeOpen · 2020",
        image: {
            src: "/realisations/force-de-vente.svg",
            alt: "Illustration : tableau de bord des ventes et application mobile des délégués commerciaux",
        },
    },
    {
        title: "Réseau social de voyage",
        sector: "Tourisme",
        need: "Une agence de voyages voulait offrir à ses voyageurs une application pour réserver, partager et échanger.",
        solution:
            "Une application iOS et Android avec réservation, stories et messagerie instantanée, pilotée depuis un back-office.",
        tech: ["React Native", "Firebase"],
        context: "Chez TalabaStore · 2020",
        image: {
            src: "/realisations/reseau-social-voyage.svg",
            alt: "Illustration : application mobile de voyage avec stories, publications et messagerie",
        },
    },
    {
        title: "ERP de livraison",
        sector: "Logistique",
        need: "Une entreprise de livraison avait besoin de faire évoluer son ERP web au rythme de son activité.",
        solution: "De nouvelles fonctionnalités et la maintenance de l’ERP, sans interrompre l’activité en production.",
        tech: [],
        context: "Chez TalabaStore · 2022",
        image: {
            src: "/realisations/erp-livraison.svg",
            alt: "Illustration : carte des tournées de livraison et suivi de l’état des colis",
        },
    },
    {
        title: "Logiciel de cabinet d’avocats",
        sector: "Juridique",
        need: "Un cabinet d’avocats voulait suivre ses dossiers et produire ses documents plus vite.",
        solution: "Un logiciel de suivi des affaires qui génère automatiquement les documents juridiques.",
        tech: ["Laravel"],
        context: "Chez NetBeOpen · 2019",
        image: {
            src: "/realisations/cabinet-avocats.svg",
            alt: "Illustration : liste des dossiers du cabinet et document juridique généré automatiquement",
        },
    },
    {
        title: "Enchères en ligne",
        sector: "E-commerce",
        need: "Un projet de vente aux enchères sur internet, à concevoir de zéro.",
        solution: "Une application web d’enchères en ligne, développée de bout en bout.",
        tech: [],
        context: "Chez TalabaStore · 2022",
        image: {
            src: "/realisations/encheres-en-ligne.svg",
            alt: "Illustration : catalogue de lots aux enchères avec offres et compte à rebours",
        },
    },
    {
        title: "Veille stratégique automatisée",
        sector: "Veille",
        need: "Surveiller son marché sans y passer des heures chaque semaine.",
        solution: "Un outil qui collecte automatiquement les informations utiles sur le web (web scraping).",
        tech: ["Laravel"],
        context: "Chez NetBeOpen · 2019",
        image: {
            src: "/realisations/veille-strategique.svg",
            alt: "Illustration : fil d’articles collectés, courbe de tendance et alerte de veille",
        },
    },
]

/* ------------------------------------------------------------------ */
/* Parcours et références                                              */
/* ------------------------------------------------------------------ */

export interface CompanyLogo {
    /** Version pour le thème clair. */
    light: string
    /** Version pour le thème sombre. */
    dark: string
    width: number
    height: number
}

/** Chaque logo une seule fois : le parcours et les références s'en servent. */
const LOGOS = {
    gouvernai: { light: "/logos/gouvernai.svg", dark: "/logos/gouvernai-white.svg", width: 375, height: 188 },
    whitebay: { light: "/logos/whitebay.webp", dark: "/logos/whitebay-white.webp", width: 252, height: 58 },
    talabastore: { light: "/logos/talabastore.webp", dark: "/logos/talabastore-white.webp", width: 380, height: 73 },
    netbeopen: { light: "/logos/netbeopen.svg", dark: "/logos/netbeopen-white.svg", width: 265, height: 60 },
} as const satisfies Record<string, CompanyLogo>

export interface Role {
    title: string
    period: string
}

export interface Experience {
    company: string
    context: string
    url?: string
    logo?: CompanyLogo
    current?: boolean
    roles: ReadonlyArray<Role>
}

export const experiences: ReadonlyArray<Experience> = [
    {
        company: "Indépendant",
        context: "Auto-entrepreneur · Alger",
        current: true,
        roles: [{ title: "Ingénieur logiciel", period: "depuis 11/2025" }],
    },
    {
        company: "White Bay Limited",
        context: "Ingénierie logicielle · Alger",
        url: "https://whitebay.limited",
        logo: LOGOS.whitebay,
        roles: [{ title: "Développeur frontend", period: "11/2023 – 11/2025" }],
    },
    {
        company: "TalabaStore",
        context: "Startup e-commerce · Alger",
        url: "https://talabastore.dz",
        logo: LOGOS.talabastore,
        roles: [
            { title: "Chef de projet / Ingénieur full-stack", period: "08/2022 – 10/2023" },
            { title: "Développeur full-stack", period: "12/2021 – 08/2022" },
            { title: "Stage – Développeur web & mobile", period: "10/2020 – 02/2021" },
        ],
    },
    {
        company: "NetBeOpen",
        context: "Intégrateur IT & cybersécurité · Alger",
        url: "https://netbeopen.dz",
        logo: LOGOS.netbeopen,
        roles: [
            { title: "Développeur mobile (consultant)", period: "07/2020 – 08/2020" },
            { title: "Stage – Développeur web & mobile", period: "01/2020 – 04/2020" },
            { title: "Développeur web – stage puis freelance", period: "04/2019 – 08/2019" },
        ],
    },
]

export interface Reference {
    company: string
    url: string
    logo: CompanyLogo
    /** Hauteur du logo (classes Tailwind) : plus grande pour un logo dont le nom n'occupe qu'une partie de la hauteur. */
    logoClass: string
    /** Ce que fait l'entreprise, en quelques mots. */
    activity: string
}

export const references: ReadonlyArray<Reference> = [
    {
        company: "Gouvern.AI",
        url: "https://www.gouvern.ai",
        logo: LOGOS.gouvernai,
        logoClass: "h-14 md:h-16",
        activity: "IA pour les collectivités · France",
    },
    {
        company: "White Bay Limited",
        url: "https://whitebay.limited",
        logo: LOGOS.whitebay,
        logoClass: "h-7 md:h-8",
        activity: "Ingénierie logicielle · Alger",
    },
    {
        company: "TalabaStore",
        url: "https://talabastore.dz",
        logo: LOGOS.talabastore,
        logoClass: "h-7 md:h-8",
        activity: "E-commerce · Alger",
    },
    {
        company: "NetBeOpen",
        url: "https://netbeopen.dz",
        logo: LOGOS.netbeopen,
        logoClass: "h-7 md:h-8",
        activity: "Intégrateur IT · Alger",
    },
]

export const skills = [
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "IA générative",
] as const

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export interface FaqItem {
    question: string
    answer: string
}

export const faq: ReadonlyArray<FaqItem> = [
    {
        question: "Combien coûte un projet ?",
        answer:
            "Chaque projet est différent : le prix dépend des fonctionnalités, des délais et de l’hébergement. Après un premier échange, je vous envoie un devis détaillé, gratuit et sans engagement.",
    },
    {
        question: "Combien de temps faut-il pour développer mon application ?",
        answer:
            "Une première version simple peut être prête en quelques semaines ; un logiciel métier complet demande plutôt quelques mois. Le planning est fixé dans le devis, avec des livraisons intermédiaires.",
    },
    {
        question: "Travaillez-vous sur place ou à distance ?",
        answer:
            "Basé à Alger, je travaille avec des clients partout en Algérie. Je me déplace pour les réunions importantes et je travaille à distance au quotidien.",
    },
    {
        question: "Pouvez-vous reprendre une application existante ?",
        answer:
            "Oui. J’analyse d’abord le code en place et vous dis franchement ce qui peut être conservé, puis je le stabilise et le fais évoluer.",
    },
    {
        question: "Que se passe-t-il après la mise en ligne ?",
        answer:
            "Je peux assurer la maintenance de votre application : corrections, mises à jour de sécurité et nouvelles fonctionnalités. On en fixe ensemble les modalités.",
    },
    {
        question: "Sous quel statut travaillez-vous ?",
        answer: "J’exerce sous le statut d’auto-entrepreneur : chaque prestation fait l’objet d’un devis et d’une facture en bonne et due forme.",
    },
]

/* ------------------------------------------------------------------ */
/* Formulaire de devis                                                 */
/* ------------------------------------------------------------------ */

export const projectTypes = [
    "Site ou application web",
    "Application mobile",
    "Logiciel métier / ERP",
    "Intelligence artificielle",
    "Reprise d’une application existante",
    "Renfort d’équipe (agence, ESN)",
    "Autre",
] as const

export const budgets = [
    "Moins de 300 000 DA",
    "300 000 à 1 000 000 DA",
    "1 à 3 millions DA",
    "Plus de 3 millions DA",
    "À définir ensemble",
] as const

export const timelines = ["Dès que possible", "Dans le mois", "D’ici 3 mois", "Pas encore défini"] as const

/** Ce qui suit l'envoi d'une demande, affiché à côté du formulaire. */
export const afterQuote = [
    `Je lis votre demande et vous réponds sous ${profile.responseTime}.`,
    "On échange pour préciser votre besoin, par téléphone ou en rendez-vous.",
    "Vous recevez un devis détaillé, gratuit et sans engagement.",
] as const
