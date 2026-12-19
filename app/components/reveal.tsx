"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface RevealProps {
    children: ReactNode
    /** Rang dans une liste : décale l'apparition. */
    index?: number
    className?: string
}

/** Fait apparaître son contenu en fondu quand il entre à l'écran, une seule fois. */
const Reveal = ({ children, index = 0, className }: RevealProps) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        className={className}
    >
        {children}
    </motion.div>
)

export default Reveal
