"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { QUOTE_ANCHOR } from "../data/profile"

const ThemeToggle = () => {
    const { resolvedTheme, setTheme } = useTheme()
    return (
        <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Changer de thème"
            className="cursor-pointer rounded-full border border-foreground/10 p-2.5 transition-all hover:scale-105 hover:bg-foreground/5 active:scale-95"
        >
            {/* Les deux icônes sont rendues : le CSS choisit, donc rien ne diffère entre serveur et client. */}
            <Sun className="hidden h-4 w-4 dark:block" aria-hidden />
            <Moon className="h-4 w-4 dark:hidden" aria-hidden />
        </button>
    )
}

/* En-tête fixe : logo et actions. La navigation entre sections est le fil d'Ariane vertical (breadcrumb.tsx). */
const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-foreground/5 bg-background/75 backdrop-blur-lg" : "border-b border-transparent"}`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
                <a href="#top" className="text-xl font-bold tracking-tighter">
                    Z<span className="text-violet-500">.</span>AR
                </a>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <a
                        href={QUOTE_ANCHOR}
                        className="rounded-full bg-gradient-to-r from-violet-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-500/25 transition-all hover:scale-105 hover:opacity-90 active:scale-95 sm:px-5"
                    >
                        <span className="sm:hidden">Devis</span>
                        <span className="hidden sm:inline">Demander un devis</span>
                    </a>
                </div>
            </div>
        </header>
    )
}

export default Navbar
