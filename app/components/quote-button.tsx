import { ArrowRight } from "lucide-react"
import { QUOTE_ANCHOR } from "../data/profile"

interface QuoteButtonProps {
    label?: string
    className?: string
}

/** L'appel à l'action principal du site : mène au formulaire de devis. */
const QuoteButton = ({ label = "Demander un devis", className = "" }: QuoteButtonProps) => (
    <a
        href={QUOTE_ANCHOR}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:scale-105 hover:opacity-90 ${className}`}
    >
        {label}
        <ArrowRight className="h-4 w-4" aria-hidden />
    </a>
)

export default QuoteButton
