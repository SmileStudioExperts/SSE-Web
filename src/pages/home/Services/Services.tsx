import { useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useScrollReveal } from '../../../hooks/useScrollReveal'
import tooth from '../../../assets/tooth.webp'
import MobileCarousel, { LEFT, FEATURED, RIGHT } from './MobileCarousel'
import { ServiceCard } from './ServiceCard'
import { FeaturedCard } from './FeaturedCard'
import { ShimmerButton } from '../../../components/Button/ShimmerButton'
import { SectionHeader } from '../../../components/SectionHeader/SectionHeader'

const Services = () => {
  const ref = useScrollReveal({ stagger: 0.08 })
  const cardRef = useRef<HTMLAnchorElement>(null)
  const toothRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const updateToothPosition = () => {
      if (!cardRef.current || !toothRef.current || !ref.current) return
      const cardRect = cardRef.current.getBoundingClientRect()
      const sectionRect = ref.current.getBoundingClientRect()
      const centerX = cardRect.left - sectionRect.left + cardRect.width / 2
      const bottom = cardRect.bottom - sectionRect.top
      toothRef.current.style.left = `${centerX}px`
      toothRef.current.style.top = `${bottom - 110}px`
      toothRef.current.style.transform = 'translateX(-50%)'
    }
    updateToothPosition()
    window.addEventListener('resize', updateToothPosition)
    window.addEventListener('scroll', updateToothPosition)
    return () => {
      window.removeEventListener('resize', updateToothPosition)
      window.removeEventListener('scroll', updateToothPosition)
    }
  }, [ref])

  return (
    <section ref={ref} id="servicios" className="bg-white py-10 md:py-16 lg:py-24 relative overflow-x-hidden scroll-mt-24">
      <div ref={toothRef} className="tooth-float hidden lg:block pointer-events-none z-20 absolute w-[300px] h-[300px] top-0 left-0">
        <img src={tooth} alt="Diente" className="object-contain drop-shadow-2xl w-full h-full" />
      </div>

      <div className="absolute inset-0 opacity-[0.04] pointer-events-none ambient-blobs z-1" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 relative z-2">
        <SectionHeader
          className="mb-12 md:mb-10"
          badge="Lo que ofrecemos"
          title={
            <>
              Nuestros <span className="text-gold">Servicios</span>
            </>
          }
          description="Cada sonrisa es única, por eso ofrecemos tratamientos personalizados que combinan estética y funcionalidad para lograr resultados naturales que se adapten a ti."
          descriptionClassName="max-w-4xl"
          titleClass="text-[clamp(2.5rem,5vw,5rem)]"
        />

        <MobileCarousel />

        <div className="hidden lg:grid items-start mt-22 grid-cols-[1fr_360px_1fr] gap-x-7 gap-y-0 overflow-visible">
          <div className="flex flex-col gap-10 items-stretch overflow-visible">
            {LEFT.map((s) => (
              <ServiceCard key={s.title} {...s} variant="left" gsap="fade-right" />
            ))}
          </div>
          <div className="flex flex-col items-center overflow-visible">
            <FeaturedCard {...FEATURED} cardRef={cardRef} />
            <div className="h-60" />
            <p className="text-green/70 tracking-[0.25em] uppercase whitespace-nowrap">resultados naturales que se adaptan a ti</p>
          </div>
          <div className="flex flex-col gap-10 items-stretch overflow-visible">
            {RIGHT.map((s) => (
              <ServiceCard key={s.title} {...s} variant="right" gsap="fade-left" />
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-10 md:mt-10">
          <ShimmerButton onClick={() => navigate('/servicios')}>Ver todos los servicios</ShimmerButton>
        </div>
      </div>
    </section>
  )
}

export default Services
