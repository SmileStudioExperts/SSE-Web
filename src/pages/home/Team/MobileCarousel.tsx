import { TEAM } from './data'
import { useCarousel } from '../../../hooks/useCarousel'
import { CarouselNav, CarouselDots } from '../../../components/Carousel/Carousel'
import { DoctorCard } from './DoctorCard'

export const MobileCarousel = ({ inView }: { inView: boolean }) => {
  const total = TEAM.length
  const { current, goTo, next, prev, onTouchStart, onTouchEnd } = useCarousel(total)

  return (
    <div className={`sm:hidden ${inView ? 'team-slide-from-left' : 'team-hidden'}`} style={{ animationDelay: '0.1s' }}>
      <div className="overflow-hidden">
        <div className="flex transition-transform duration-300 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {TEAM.map((member) => (
            <div key={member.id} className="min-w-full">
              <DoctorCard member={member} />
            </div>
          ))}
        </div>
      </div>

      <CarouselDots total={total} current={current} onGoTo={goTo} label="doctor" className="mt-4" />

      <CarouselNav onPrev={prev} onNext={next} total={total} current={current} label="doctor" className="mt-4" />
    </div>
  )
}
