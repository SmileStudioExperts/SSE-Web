import { useEffect, useRef, useState } from 'react'
import team from '../../../assets/team/team.webp'
import { useScrollTo } from '../../../hooks/useScrollTo'
import { StatsBar } from './StatsBar'
import { useHeroAnimation } from './useHeroAnimation'

const Hero = () => {
  const scrollTo = useScrollTo()
  const sectionRef = useRef<HTMLElement>(null)
  const tagRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [statsActive, setStatsActive] = useState(false)

  useHeroAnimation({
    sectionRef,
    tagRef,
    titleRef,
    subRef,
    ctaRef,
    imgRef,
    barRef
  })

  useEffect(() => {
    if (!barRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStatsActive(true)
      },
      { threshold: 0.1 }
    )
    observer.observe(barRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="inicio" className="relative md:min-h-screen bg-green overflow-hidden flex flex-col scroll-mt-24">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img ref={imgRef} src={team} alt="Nuestro equipo" className="hidden md:block w-full h-full object-cover mt-[8%]" />
      </div>

      <div className="relative z-20 flex-none md:flex-1 flex flex-col items-center justify-start text-center px-6 md:px-10 pt-32 md:pt-32 lg:pt-44">
        <div ref={tagRef} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 mb-5 md:mb-6">
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">¿Quiénes somos?</span>
        </div>

        <h1
          ref={titleRef}
          className="display-title text-white mb-5 md:mb-6 text-[clamp(1.75rem,4.5vw,3.5rem)] leading-[1.05]"
        >
          Smile <span className="text-gold">Studio</span> Experts
        </h1>

        <p
          ref={subRef}
          className="text-white/90 md:max-w-xl mb-2 text-center text-[clamp(.9rem,1.3vw,1.35rem)] leading-[1.6]"
        >
          Somos un equipo enfocado en la estética y salud dental, creando sonrisas naturales y armónicas con tratamientos personalizados y el uso de tecnología y materiales de calidad para lograr
          resultados que se vean bien y duren en el tiempo.
        </p>

        <div ref={ctaRef} className="flex flex-wrap gap-4 justify-center mt-1 pb-10 md:pb-0">
          <button
            onClick={() => scrollTo('#contacto', { duration: 1.8 })}
            className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-gold text-black font-semibold tracking-wide hover:bg-gold-light transition-colors duration-300"
          >
            Agendar cita
          </button>
        </div>
      </div>

      <StatsBar barRef={barRef} active={statsActive} />
    </section>
  )
}

export default Hero
