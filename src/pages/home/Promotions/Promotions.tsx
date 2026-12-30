import { useScrollReveal } from '../../../hooks/useScrollReveal'
import { useScrollTo } from '../../../hooks/useScrollTo'
import { PROMOS } from './data'
import { Marquee, CountdownTimer, PromoCard } from './components'
import { ShimmerButton } from '../../../components/Button/ShimmerButton'
import { SectionHeader } from '../../../components/SectionHeader/SectionHeader'

const Promotions = () => {
  const ref = useScrollReveal({ stagger: 0.08 })
  const scrollTo = useScrollTo()

  return (
    <section ref={ref} id="promociones" className="bg-white py-10 md:py-10 lg:py-12 relative overflow-x-hidden scroll-mt-24">
      <Marquee />

      <div className="absolute inset-0 opacity-[0.04] pointer-events-none ambient-blobs z-1" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 relative z-2 mt-10 md:mt-14">
        <SectionHeader
          className="mb-12 md:mb-10"
          badge="Ofertas especiales"
          title={
            <>
              Nuestras <span className="text-gold">Promociones</span>
            </>
          }
          description="Aprovecha nuestras ofertas por tiempo limitado y da el primer paso hacia la sonrisa que siempre quisiste."
          descriptionClassName="max-w-5xl"
          titleClass="text-[clamp(2.5rem,5vw,5rem)]"
        />

        <CountdownTimer />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PROMOS.map((promo) => (
            <PromoCard key={promo.title} {...promo} />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <ShimmerButton onClick={() => scrollTo('#contacto')}>Agendar mi cita</ShimmerButton>
        </div>
      </div>
    </section>
  )
}

export default Promotions
