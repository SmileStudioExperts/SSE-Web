import { useScrollReveal } from '../../../hooks/useScrollReveal'
import { AmbientCanvas } from './ambient'
import { SocialColumn } from './SocialColumn'
import { LocationCard } from './LocationCard'
import { MobileLayout } from './MobileLayout'
import { LOCATIONS } from './data'
import { SectionHeader } from '../../../components/SectionHeader/SectionHeader'

const Contact = () => {
  const ref = useScrollReveal({ stagger: 0.1 })

  return (
    <section ref={ref} id="contacto" className="py-24 md:py-32 bg-green scroll-mt-24 isolate relative overflow-hidden">
      <AmbientCanvas containerRef={ref} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeader
          tone="dark"
          className="mb-14"
          badge="Contáctanos"
          title={
            <>
              Agenda tu cita <span className="text-gold">hoy</span>
            </>
          }
        />

        <MobileLayout />

        <div className="hidden lg:grid lg:grid-cols-2 gap-0 items-start relative">
          <div data-gsap="fade-up" className="pr-10">
            <SocialColumn />
          </div>
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-px pointer-events-none" />
          <div data-gsap="fade-up" className="flex flex-col gap-6 pl-10">
            {LOCATIONS.map((loc) => (
              <LocationCard key={loc.municipality} loc={loc} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
