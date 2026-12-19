"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

/** Mot mis en valeur dans un titre, avec le dégradé du site. */
export const Accent = ({ children }: { children: ReactNode }) => (
    <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">{children}</span>
)

interface SectionHeaderProps {
    eyebrow: string
    title: ReactNode
    description?: ReactNode
}

const SectionHeader = ({ eyebrow, title, description }: SectionHeaderProps) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mx-auto max-w-2xl space-y-4 text-center"
    >
        <span className="inline-block rounded-full border border-zinc-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:border-zinc-800">
            {eyebrow}
        </span>
        <h2 className="text-balance text-4xl font-bold tracking-tighter md:text-6xl">{title}</h2>
        {description !== undefined && (
            <p className="text-pretty text-base leading-relaxed text-zinc-500 md:text-lg dark:text-zinc-400">{description}</p>
        )}
    </motion.div>
)

export default SectionHeader
