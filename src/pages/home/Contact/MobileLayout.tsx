import { LOCATIONS } from './data'
import { useCarousel } from '../../../hooks/useCarousel'
import { CarouselNav, CarouselDots } from '../../../components/Carousel/Carousel'
import { SocialColumn } from './SocialColumn'
import { LocationCard } from './LocationCard'

export const MobileLayout = () => {
  const total = LOCATIONS.length
  const { current, goTo, next, prev, onTouchStart, onTouchEnd } = useCarousel(total)

  return (
    <div className="lg:hidden flex flex-col gap-10">
      <SocialColumn />

      <div>
        <div className="overflow-hidden">
          <div className="flex transition-transform duration-300 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            {LOCATIONS.map((loc) => (
              <div key={loc.municipality} className="min-w-full">
                <LocationCard loc={loc} />
              </div>
            ))}
          </div>
        </div>

        <CarouselNav onPrev={prev} onNext={next} total={total} current={current} label="sucursal" size="sm" className="mt-4">
          <CarouselDots total={total} current={current} onGoTo={goTo} label="sucursal" />
        </CarouselNav>
      </div>
    </div>
  )
}
