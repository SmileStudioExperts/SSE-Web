import { Check } from 'lucide-react'

interface HighlightItemProps {
  label: string
  detail: string

  isGreen: boolean
}

export const HighlightItem = ({ label, detail, isGreen }: HighlightItemProps) => (
  <div data-gsap="fade-up" className="flex items-start gap-4">
    <div className={`mt-1 shrink-0 w-7 h-7 rounded-full flex items-center justify-center border ${isGreen ? 'bg-gold/20 border-gold/50' : 'bg-gold/15 border-gold/40'}`}>
      <Check className={isGreen ? 'text-green' : 'text-gold'} size={16} strokeWidth={3} />
    </div>
    <div>
      <p className={`font-semibold mb-0.5 ${isGreen ? 'text-white' : 'text-green'}`}>{label}</p>
      <p className={` leading-[1.6] ${isGreen ? 'text-white/50' : 'text-green/55'}`}>{detail}</p>
    </div>
  </div>
)
