"use client"

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react"
import { sections } from "../data/profile"

/*
 * Fil d'Ariane vertical, sur le bord gauche : un trait fin, un point par section.
 * Le trait se remplit jusqu'à la section qu'on lit ; celles déjà lues restent
 * teintées, les suivantes en retrait.
 *
 * Les titres :
 * - écran large (≥ 1536 px) : affichés dans la marge, sans toucher le contenu,
 *   dès qu'on a quitté l'accueil (où ils croiseraient les icônes flottantes) ;
 * - sinon : au survol, ou en naviguant au clavier, sans boîte autour ;
 * - écran tactile : un premier toucher les affiche (la page s'estompe derrière,
 *   la marge étant trop étroite), le second y va.
 */

const FIRST_SECTION = sections[0]?.id ?? ""
const LAST_SECTION = sections[sections.length - 1]?.id ?? ""

/** Une section devient « en cours » quand son haut passe au-dessus de ce point de l'écran. */
const READING_LINE = 0.35

/** Sans survol possible et sans place pour les titres : le premier toucher les révèle. */
const TAP_TO_REVEAL = "(hover: none) and (max-width: 1535.98px)"

const subscribe = (onChange: () => void) => {
    window.addEventListener("scroll", onChange, { passive: true })
    window.addEventListener("resize", onChange)
    return () => {
        window.removeEventListener("scroll", onChange)
        window.removeEventListener("resize", onChange)
    }
}

const activeSectionId = (): string => {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    if (atBottom) return LAST_SECTION
    const line = window.innerHeight * READING_LINE
    return sections.reduce((active, { id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        return top !== undefined && top <= line ? id : active
    }, FIRST_SECTION)
}

type Position = "past" | "current" | "next"

const DOT: Record<Position, string> = {
    past: "h-1.5 w-1.5 bg-violet-500/60",
    current: "h-2.5 w-2.5 bg-violet-500 ring-4 ring-violet-500/15",
    next: "h-1.5 w-1.5 bg-zinc-300 dark:bg-zinc-600",
}

const LABEL: Record<Position, string> = {
    past: "text-zinc-500 dark:text-zinc-400",
    current: "font-semibold text-foreground",
    next: "text-zinc-400 dark:text-zinc-500",
}

/** Titres masqués au repos ; le survol, le clavier ou le toucher les révèlent. */
const LABEL_HIDDEN =
    "pointer-events-none -translate-x-1 opacity-0 group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100 group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:translate-x-0 group-has-[:focus-visible]:opacity-100 group-data-[open=true]:pointer-events-auto group-data-[open=true]:translate-x-0 group-data-[open=true]:opacity-100"

/** Sur écran large, hors de l'accueil, les titres restent affichés. */
const LABEL_PINNED = "2xl:pointer-events-auto 2xl:translate-x-0 2xl:opacity-100"

/** Halo de la couleur du fond : les titres restent lisibles par-dessus le contenu, sans boîte autour. */
const LABEL_HALO = "[text-shadow:0_0_4px_var(--color-background),0_0_10px_var(--color-background),0_0_18px_var(--color-background)]"

const Breadcrumb = () => {
    const activeId = useSyncExternalStore(subscribe, activeSectionId, () => FIRST_SECTION)
    const activeIndex = Math.max(0, sections.findIndex(({ id }) => id === activeId))
    const progress = sections.length > 1 ? activeIndex / (sections.length - 1) : 0
    const [open, setOpen] = useState(false)
    const navRef = useRef<HTMLElement>(null)

    // Panneau ouvert au toucher : il se referme au toucher ailleurs ou sur Échap.
    useEffect(() => {
        if (!open) return
        const closeOutside = (event: PointerEvent) => {
            if (!(event.target instanceof Node) || navRef.current?.contains(event.target) !== true) setOpen(false)
        }
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false)
        }
        document.addEventListener("pointerdown", closeOutside)
        document.addEventListener("keydown", closeOnEscape)
        return () => {
            document.removeEventListener("pointerdown", closeOutside)
            document.removeEventListener("keydown", closeOnEscape)
        }
    }, [open])

    const onLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
        if (!open && window.matchMedia(TAP_TO_REVEAL).matches) {
            event.preventDefault() // premier toucher : montrer les titres, ne pas encore partir
            setOpen(true)
            return
        }
        setOpen(false)
    }

    return (
        <>
            {/* Écran tactile, titres ouverts : la page s'estompe pour qu'ils ne se mêlent pas au texte. */}
            <div
                aria-hidden
                className={`fixed inset-0 z-30 bg-background/80 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
            />
            <nav
                ref={navRef}
                aria-label="Fil d’Ariane"
                data-open={open}
                className="group pointer-events-none fixed top-1/2 -left-1.5 z-40 -translate-y-1/2 p-1.5 xl:left-3 2xl:left-8"
            >
                <ol className="relative">
                    {/* Le trait, puis sa partie parcourue, du centre du premier point au centre du dernier. */}
                    <span aria-hidden className="absolute bottom-4 left-[11.5px] top-4 w-px bg-foreground/10 xl:left-[15.5px]" />
                    <span
                        aria-hidden
                        className="absolute left-[11.5px] top-4 w-px bg-gradient-to-b from-violet-500 to-purple-600 transition-[height] duration-700 ease-out motion-reduce:transition-none xl:left-[15.5px]"
                        style={{ height: `calc((100% - 2rem) * ${progress})` }}
                    />

                    {sections.map(({ id, label }, index) => {
                        const position: Position = index === activeIndex ? "current" : index < activeIndex ? "past" : "next"
                        return (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    onClick={onLinkClick}
                                    aria-current={position === "current" ? "location" : undefined}
                                    className="pointer-events-none flex items-center outline-none"
                                >
                                    <span className="pointer-events-auto relative flex h-8 w-6 shrink-0 items-center justify-center xl:w-8">
                                        <span className={`rounded-full transition-all duration-300 ${DOT[position]}`} />
                                    </span>
                                    <span
                                        className={`flex h-8 items-center whitespace-nowrap pl-1.5 pr-3 text-[13px] transition-all duration-300 hover:text-violet-600 dark:hover:text-violet-400 ${LABEL_HALO} ${LABEL[position]} ${LABEL_HIDDEN} ${activeIndex > 0 ? LABEL_PINNED : ""}`}
                                    >
                                        {label}
                                    </span>
                                </a>
                            </li>
                        )
                    })}
                </ol>
            </nav>
        </>
    )
}

export default Breadcrumb
