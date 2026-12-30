import { SERVICES } from '../../../data/services'
import tooth from '../../../assets/tooth.webp'
import { ServiceCard } from './ServiceCard'
import { FeaturedCard } from './FeaturedCard'
import { useCarousel } from '../../../hooks/useCarousel'
import { CarouselNav, CarouselDots } from '../../../components/Carousel/Carousel'

const toCardData = (s: (typeof SERVICES)[number]) => ({
  title: s.title,
  description: s.summary,
  icon: s.icon,
  href: s.href
})

const LEFT = SERVICES.slice(0, 2).map(toCardData)
const FEATURED = {
  title: SERVICES[2].title,
  description: SERVICES[2].summary,
  icon: SERVICES[2].icon,
  href: SERVICES[2].href
}
const RIGHT = SERVICES.slice(3).map(toCardData)

const ALL_MOBILE = [{ ...FEATURED, isFeatured: true as const }, ...LEFT.map((s) => ({ ...s, isFeatured: false as const })), ...RIGHT.map((s) => ({ ...s, isFeatured: false as const }))]

export { LEFT, FEATURED, RIGHT }

const MobileCarousel = () => {
  const total = ALL_MOBILE.length
  const { current, goTo, next, prev, onTouchStart, onTouchEnd } = useCarousel(total)

  return (
    <div className="lg:hidden">
      <div className="flex justify-center mb-6">
        <img src={tooth} alt="Diente" className="w-24 h-24 sm:w-40 sm:h-40 object-contain drop-shadow-2xl" />
      </div>

      <div className="overflow-hidden">
        <div className="flex transition-transform duration-300 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {ALL_MOBILE.map((s, i) => (
            <div key={i} className="min-w-full px-4">
              {s.isFeatured ? (
                <FeaturedCard title={s.title} description={s.description} icon={s.icon} href={s.href} />
              ) : (
                <ServiceCard title={s.title} description={s.description} icon={s.icon} href={s.href} />
              )}
            </div>
          ))}
        </div>
      </div>

      <CarouselNav onPrev={prev} onNext={next} total={total} current={current} label="servicio" theme="dark" className="px-4 mt-4" />

      <CarouselDots total={total} current={current} onGoTo={goTo} label="servicio" theme="dark" className="mt-5" />
    </div>
  )
}

export default MobileCarousel
