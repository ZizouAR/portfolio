"use client"

import { useEffect } from "react"

/*
 * Transition vers les ancres (#services, #devis…).
 *
 * Le `scroll-behavior: smooth` du navigateur traverse des milliers de pixels en
 * une fraction de seconde : la page défile à toute vitesse sous les yeux. Ici :
 * - une section proche (≤ 1,5 écran) : défilement qui accélère puis freine ;
 * - une section lointaine : la page s'efface en fondu, se place juste avant la
 *   cible, puis réapparaît en glissant doucement sur le dernier écran.
 * Le visiteur qui reprend la main (molette, doigt, clavier) arrête tout, et
 * celui qui a demandé moins de mouvement arrive directement.
 */

const LONG_JUMP_VIEWPORTS = 1.5
const GLIDE_VIEWPORTS = 0.75
const GLIDE_MS = 750
const FADE_OUT_MS = 160
const FADE_IN_MS = 320

/** Défilement direct : court pour une section voisine, plafonné au-delà. */
const durationFor = (distance: number): number => Math.min(900, Math.max(500, 500 + distance * 0.2))

/** Départ et arrivée en douceur. */
const easeInOutCubic = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

/** Arrivée en douceur, pour la glissade qui suit le fondu. */
const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3

const prefersReducedMotion = (): boolean => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Position d'arrivée : le haut de la cible, moins sa marge d'ancre (la barre de navigation fixe). */
const targetTop = (target: HTMLElement): number => {
    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0
    const maxTop = document.documentElement.scrollHeight - window.innerHeight
    return Math.min(maxTop, Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin))
}

const jumpTo = (top: number): void => window.scrollTo({ top, behavior: "instant" })

/** Donne le focus à la cible sans défiler, comme une ancre native (clavier, lecteurs d'écran). */
const focusTarget = (target: HTMLElement): void => {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1")
    target.focus({ preventScroll: true })
}

/** Ce qui s'efface pendant le saut : le contenu, pas la barre de navigation. */
const fadingElements = (): ReadonlyArray<HTMLElement> => Array.from(document.querySelectorAll<HTMLElement>("main, footer"))

const INTERRUPTIONS = ["wheel", "touchstart", "keydown"] as const

const SmoothAnchorScroll = () => {
    useEffect(() => {
        let frame = 0
        /** Numéro de la transition en cours : la suite d'une transition annulée s'arrête d'elle-même. */
        let run = 0
        let fades: ReadonlyArray<Animation> = []

        const cancel = () => {
            run += 1
            cancelAnimationFrame(frame)
            fades.forEach((animation) => animation.cancel())
            fades = []
            INTERRUPTIONS.forEach((type) => window.removeEventListener(type, cancel))
        }

        const fade = (from: number, to: number, duration: number): Promise<void> => {
            const previous = fades
            fades = fadingElements().map((element) =>
                element.animate([{ opacity: from }, { opacity: to }], { duration, easing: "ease-out", fill: "forwards" }),
            )
            previous.forEach((animation) => animation.cancel())
            return Promise.all(fades.map((animation) => animation.finished)).then(
                () => undefined,
                () => undefined, // annulée : rien à faire, `cancel` a déjà tout remis en place
            )
        }

        const glide = (current: number, target: HTMLElement, from: number, duration: number, easing: (t: number) => number) => {
            // Départ pris sur la première image : son horodatage peut précéder un `performance.now()`
            // pris avant, ce qui donnerait une progression négative et un recul au démarrage.
            let start: number | undefined
            const step = (now: number) => {
                if (current !== run) return
                start ??= now
                const progress = Math.min(1, (now - start) / duration)
                // La destination est relue à chaque image : la page peut bouger pendant le trajet.
                jumpTo(from + (targetTop(target) - from) * easing(progress))
                if (progress < 1) {
                    frame = requestAnimationFrame(step)
                    return
                }
                INTERRUPTIONS.forEach((type) => window.removeEventListener(type, cancel))
                focusTarget(target)
            }
            frame = requestAnimationFrame(step)
        }

        const transitionTo = async (target: HTMLElement) => {
            cancel()
            const current = run
            const from = window.scrollY
            const distance = targetTop(target) - from
            if (Math.abs(distance) < 1) return focusTarget(target)

            INTERRUPTIONS.forEach((type) => window.addEventListener(type, cancel, { passive: true }))

            if (Math.abs(distance) <= LONG_JUMP_VIEWPORTS * window.innerHeight) {
                return glide(current, target, from, durationFor(Math.abs(distance)), easeInOutCubic)
            }

            await fade(1, 0, FADE_OUT_MS)
            if (current !== run) return
            const approach = targetTop(target) - Math.sign(distance) * GLIDE_VIEWPORTS * window.innerHeight
            jumpTo(approach)
            void fade(0, 1, FADE_IN_MS).then(() => {
                if (current !== run) return
                fades.forEach((animation) => animation.cancel()) // retire le `fill` : l'opacité revient au CSS
                fades = []
            })
            glide(current, target, approach, GLIDE_MS, easeOutCubic)
        }

        const onClick = (event: MouseEvent) => {
            const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
            if (event.defaultPrevented || event.button !== 0 || modified) return
            if (!(event.target instanceof Element)) return

            const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]')
            const hash = link?.getAttribute("href") ?? ""
            const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
            if (target === null) return

            event.preventDefault()
            history.pushState(null, "", hash)

            if (prefersReducedMotion()) {
                cancel()
                jumpTo(targetTop(target))
                focusTarget(target)
                return
            }
            void transitionTo(target)
        }

        document.addEventListener("click", onClick)
        return () => {
            document.removeEventListener("click", onClick)
            cancel()
        }
    }, [])

    return null
}

export default SmoothAnchorScroll
