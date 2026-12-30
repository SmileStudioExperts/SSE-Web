import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

interface ShimmerButtonProps {
  children: ReactNode
  onClick: () => void

  ariaLabel?: string
}

export const ShimmerButton = ({ children, onClick, ariaLabel }: ShimmerButtonProps) => (
  <button
    onClick={onClick}
    aria-label={ariaLabel}
    className="btn-shimmer group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-green text-white font-semibold tracking-wider overflow-hidden transition-all duration-300 cursor-pointer"
  >
    <span className="relative z-10">{children}</span>
    <span className="relative z-10 w-7 h-7 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
      <ArrowRight className="w-3 h-3" />
    </span>
    <span className="shimmer-inner absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full" />
  </button>
)
