import type { ReactNode } from 'react'

interface SectionHeaderProps {
  badge: ReactNode

  title: ReactNode

  description?: ReactNode

  tone?: 'light' | 'dark'

  descriptionTone?: 'muted' | 'solid'

  className?: string

  descriptionClassName?: string

  titleClass?: string
}

export const SectionHeader = ({ badge, title, description, tone = 'light', descriptionTone = 'muted', className = '', descriptionClassName = '', titleClass }: SectionHeaderProps) => (
  <div className={`text-center ${className}`}>
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 mb-6">
      <span data-gsap="fade-up" className="text-gold font-semibold tracking-[0.2em] uppercase">
        {badge}
      </span>
    </div>

    <h2 data-gsap="fade-up" className={`display-title ${tone === 'dark' ? 'text-white' : 'text-green'} ${titleClass ?? ''}`}>
      {title}
    </h2>

    {description && (
      <p data-gsap="fade-up" className={`mt-4 leading-[1.7] mx-auto ${tone === 'dark' ? 'text-white/60' : descriptionTone === 'solid' ? 'text-green' : 'text-green/60'} ${descriptionClassName}`}>
        {description}
      </p>
    )}
  </div>
)
