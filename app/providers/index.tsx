"use client"

import type { ReactNode } from "react"
import { MotionConfig } from "framer-motion"
import { ThemeProvider } from "./theme"

/** Thème clair/sombre, et animations coupées si le visiteur a demandé moins de mouvement. */
export function Providers({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </ThemeProvider>
    )
}
