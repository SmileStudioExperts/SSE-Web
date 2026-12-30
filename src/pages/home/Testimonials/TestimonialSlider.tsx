import consultorio from '../../../assets/testimonials/consultorio.webp'
import { TESTIMONIALS } from './data'
import { CarouselDots } from '../../../components/Carousel/Carousel'
import { TestimonialDesktop } from './TestimonialDesktop'
import { TestimonialMobile } from './TestimonialMobile'

interface TestimonialSliderProps {
  current: number
  total: number
  goTo: (n: number) => void
  onTouchStart: (e: React.TouchEvent) => void
  onTouchEnd: (e: React.TouchEvent) => void
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}

export const TestimonialSlider = ({ current, total, goTo, onTouchStart, onTouchEnd, onMouseEnter, onMouseLeave }: TestimonialSliderProps) => (
  <div className="bg-green overflow-hidden">
    <div className="relative overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <img src={consultorio} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-green opacity-60" />

      <div
        className="relative flex transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ width: `${total * 100}%`, transform: `translateX(-${(current * 100) / total}%)` }}
      >
        {TESTIMONIALS.map((t, i) => (
          <div key={i} className="relative shrink-0" style={{ width: `${100 / total}%` }}>
            <TestimonialDesktop t={t} />
            <TestimonialMobile t={t} />
          </div>
        ))}
      </div>

      <div className="relative flex justify-center items-center py-4 pb-5 z-10">
        <CarouselDots total={total} current={current} onGoTo={goTo} label="testimonio" />
      </div>
    </div>
  </div>
)
