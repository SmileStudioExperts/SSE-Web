import type { RefObject } from 'react'
import { STATS } from './data'
import { AnimatedNumber } from './AnimatedNumber'

interface StatsBarProps {
  barRef: RefObject<HTMLDivElement | null>
  active: boolean
}

export const StatsBar = ({ barRef, active }: StatsBarProps) => (
  <div ref={barRef} className="relative z-20 w-full bg-gold">
    <div className="w-full px-6 py-2 md:py-3 grid grid-cols-3 items-center divide-x-0 md:divide-x-0">
      {STATS.map((s) => (
        <div key={s.label} className="flex flex-col items-center justify-center gap-0.5 py-2">
          <span className="display-name text-green-dark font-black text-lg sm:text-2xl md:text-4xl tabular-nums leading-none">
            {s.prefix}
            <AnimatedNumber target={s.value} active={active} />
            {s.suffix}
          </span>
          <span className="font-semibold text-white text-xs lg:text-lg tracking-[0.15em] uppercase text-center">{s.label}</span>
        </div>
      ))}
    </div>
  </div>
)
