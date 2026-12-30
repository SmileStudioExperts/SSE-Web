import { useScrollReveal } from '../../../hooks/useScrollReveal'
import { TESTIMONIALS } from './data'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCarousel } from '../../../hooks/useCarousel'
import { SectionHeader } from '../../../components/SectionHeader/SectionHeader'
import { TestimonialSlider } from './TestimonialSlider'

const INTERVAL = 6000

const navButtonClass = 'hidden md:flex absolute items-center justify-center cursor-pointer z-30 text-green bg-white border border-green/35 rounded-full shadow-card-sm'

const Testimonials = () => {
  const ref = useScrollReveal({ stagger: 0.1 })
  const total = TESTIMONIALS.length
  const { current, goTo, next, prev, onTouchStart, onTouchEnd, onMouseEnter, onMouseLeave } = useCarousel(total, { autoplay: INTERVAL, pauseOnHover: true })

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="testimonios" className="bg-white relative overflow-hidden pt-10 pb-20 max-w-full mx-auto scroll-mt-24">
      <div className="absolute bottom-0 left-0 right-0 h-22.5 pointer-events-none z-1 gradient-fade-top" />

      <div className="max-w-6xl mx-auto relative z-2">
        <SectionHeader
          className="py-10 relative z-2"
          badge="Testimonios"
          title={
            <>
              <span className="text-gold">Resultados</span> Reales
            </>
          }
          description="Más allá del resultado, cada paciente vive un proceso que transforma su forma de sonreír."
          descriptionTone="solid"
          descriptionClassName="max-w-130"
        />

        <div className="mx-4 md:mx-14 lg:mx-10 xl:mx-0 relative z-2">
          <button
            onClick={prev}
            aria-label="Anterior"
            className={`${navButtonClass} top-1/2 -left-11 w-8 h-8 -translate-y-1/2`}
          >
            <ChevronLeft />
          </button>

          <button
            onClick={next}
            aria-label="Siguiente"
            className={`${navButtonClass} top-1/2 -right-11 w-8 h-8 -translate-y-1/2`}
          >
            <ChevronRight />
          </button>

          <TestimonialSlider current={current} total={total} goTo={goTo} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} />
        </div>
      </div>
    </section>
  )
}

export default Testimonials
