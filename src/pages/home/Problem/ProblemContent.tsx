import type { RefObject } from 'react'
import { X } from 'lucide-react'
import problem from '../../../assets/problem.webp'
import { AmbientEffects } from './ambient'

interface ProblemContentProps {
  questionRef: RefObject<HTMLHeadingElement | null>
  bodyRef: RefObject<HTMLDivElement | null>
  arrowRef: RefObject<HTMLDivElement | null>
  onDismiss: () => void
}

export const ProblemContent = ({ questionRef, bodyRef, arrowRef, onDismiss }: ProblemContentProps) => (
  <>
    <AmbientEffects />

    <button
      onClick={onDismiss}
      className="absolute top-5 right-5 z-20 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white/50 hover:text-white hover:border-white/50 hover:bg-white/10 transition-all duration-200"
      aria-label="Cerrar"
    >
      <X className="w-4 h-4" />
    </button>

    <div className="relative z-10 flex flex-col md:flex-row items-stretch gap-0">
      <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left px-10 py-14 sm:px-14 sm:py-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 mb-8">
          <span className="text-gold font-semibold tracking-[0.2em] uppercase text-[clamp(0.7rem,1.2vw,0.85rem)]">
            Smile Studio Experts
          </span>
        </div>

        <h2 ref={questionRef} id="problem-title" className="display-md font-semibold text-white mb-8 text-[clamp(1.6rem,3.5vw,3.8rem)]" style={{ opacity: 0 }}>
          <span className="block">¿Hace cuánto no visitas</span>
          <span className="text-gold block">al dentista?</span>
        </h2>

        <div ref={bodyRef} style={{ opacity: 0 }} className="mb-12">
          <p className="text-white/70 leading-relaxed md:leading-loose text-[clamp(1rem,1.8vw,1.3rem)]">
            El miedo y las malas experiencias hacen que muchas personas lo eviten por mucho tiempo.
            <br />
            <span className="block mt-3 uppercase font-semibold text-white/90">Pero eso no tiene por qué seguir así.</span>
          </p>
        </div>

        <div ref={arrowRef} style={{ opacity: 0 }} className="w-full flex justify-center md:justify-start">
          <button
            onClick={onDismiss}
            className="inline-flex items-center justify-center rounded-full bg-gold text-black font-semibold tracking-wide hover:bg-gold-light transition-colors duration-300 text-[clamp(0.95rem,1.8vw,1.15rem)] px-10 py-4 leading-none whitespace-nowrap"
          >
            ¡Hay una solución!
          </button>
        </div>
      </div>

      <div className="hidden md:block shrink-0 w-[42%] relative overflow-hidden rounded-r-3xl">
        <img src={problem} alt="Consulta dental" className="absolute inset-0 w-full h-full object-cover object-[30%_center]" />
      </div>
    </div>
  </>
)
