import { useState } from 'react'
import { ChevronDown, Info as InfoIcon } from 'lucide-react'

interface DescriptionToggleProps {
  text: string

  className?: string

  textClass?: string

  open?: boolean

  onToggle?: () => void
}

export const DescriptionToggle = ({ text, className = 'px-3 py-2 sm:px-4 sm:pt-3 sm:pb-4', textClass, open: controlledOpen, onToggle }: DescriptionToggleProps) => {
  const [localOpen, setLocalOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)

  const controlled = onToggle !== undefined
  const open = controlled ? (controlledOpen ?? false) : localOpen

  const handleToggle = () => {
    if (!open) setHasOpened(true)
    if (controlled) onToggle()
    else setLocalOpen((v) => !v)
  }

  return (
    <div className={className}>
      <button
        onClick={handleToggle}
        className="toggle-btn w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border border-gold/30 bg-gold/8 text-gold cursor-pointer"
        aria-expanded={open}
      >
        <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
          <InfoIcon size={16} />
          {open ? 'Ocultar' : 'Conocer más'}
        </span>
        <ChevronDown size={16} className={open ? 'chevron-open' : hasOpened ? 'chevron-close' : ''} />
      </button>
      {hasOpened && (
        <div className={open ? 'desc-open' : 'desc-close'}>
          <p className={`mt-3 text-white/70 leading-relaxed ${textClass ?? 'text-[clamp(15px,2vw,18px)]'}`}>
            {text}
          </p>
        </div>
      )}
    </div>
  )
}
