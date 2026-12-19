import Image from "next/image"
import type { CompanyLogo as Logo } from "../data/profile"

interface CompanyLogoProps {
    logo: Logo
    name: string
    /** Hauteur du logo (classe Tailwind) ; la largeur suit le ratio. */
    className?: string
}

/** Logo d'entreprise : version couleur en thème clair, version blanche en thème sombre. */
const CompanyLogo = ({ logo, name, className = "h-8" }: CompanyLogoProps) => (
    <>
        <Image
            src={logo.light}
            alt={name}
            width={logo.width}
            height={logo.height}
            unoptimized
            className={`${className} w-auto dark:hidden`}
        />
        <Image
            src={logo.dark}
            alt=""
            aria-hidden
            width={logo.width}
            height={logo.height}
            unoptimized
            className={`${className} hidden w-auto dark:block`}
        />
    </>
)

export default CompanyLogo
