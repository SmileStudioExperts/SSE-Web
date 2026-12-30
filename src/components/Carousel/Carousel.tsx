import { ChevronLeft, ChevronRight } from 'lucide-react'

type Theme = 'light' | 'dark'

const buttonTheme: Record<Theme, string> = {
  light: 'border-white/20 text-white hover:bg-white/10',
  dark: 'border-green/20 text-green hover:bg-green/5'
}

const sizeClass = {
  sm: 'w-9 h-9',
  md: 'w-10 h-10 sm:w-12 sm:h-12'
}

interface NavProps {
  onPrev: () => void
  onNext: () => void
  total: number
  current: number

  label?: string
  theme?: Theme
  size?: keyof typeof sizeClass
  className?: string

  children?: React.ReactNode
}

export const CarouselNav = ({ onPrev, onNext, total, current, label = 'elemento', theme = 'light', size = 'md', className = '', children }: NavProps) => (
  <div className={`flex items-center justify-between ${className}`}>
    <button onClick={onPrev} aria-label="Anterior" className={`${sizeClass[size]} rounded-full border ${buttonTheme[theme]} flex items-center justify-center transition-colors`}>
      <ChevronLeft />
    </button>
    {children ?? (
      <span className={`text-sm font-medium ${theme === 'light' ? 'text-white/45' : 'text-green/45'}`} aria-live="polite">
        {current + 1} / {total}
        <span className="sr-only"> {label}</span>
      </span>
    )}
    <button onClick={onNext} aria-label="Siguiente" className={`${sizeClass[size]} rounded-full border ${buttonTheme[theme]} flex items-center justify-center transition-colors`}>
      <ChevronRight />
    </button>
  </div>
)

interface DotsProps {
  total: number
  current: number
  onGoTo: (n: number) => void

  label?: string
  theme?: Theme
  className?: string
}

const dotTheme: Record<Theme, { active: string; idle: string }> = {
  light: { active: 'bg-gold', idle: 'bg-white/20' },
  dark: { active: 'bg-green', idle: 'bg-green/20' }
}

export const CarouselDots = ({ total, current, onGoTo, label = 'elemento', theme = 'light', className = '' }: DotsProps) => (
  <div className={`flex justify-center gap-1.5 ${className}`}>
    {Array.from({ length: total }).map((_, i) => (
      <button
        key={i}
        onClick={() => onGoTo(i)}
        aria-label={`Ir a ${label} ${i + 1}`}
        aria-current={i === current}
        className={`w-2 h-2 rounded-full transition-colors duration-200 cursor-pointer ${i === current ? dotTheme[theme].active : dotTheme[theme].idle}`}
      />
    ))}
  </div>
)
