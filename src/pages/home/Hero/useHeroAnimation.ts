import { useEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../../../lib/motion'

interface HeroRefs {
  sectionRef: RefObject<HTMLElement | null>
  tagRef: RefObject<HTMLDivElement | null>
  titleRef: RefObject<HTMLHeadingElement | null>
  subRef: RefObject<HTMLParagraphElement | null>
  ctaRef: RefObject<HTMLDivElement | null>
  imgRef: RefObject<HTMLImageElement | null>
  barRef: RefObject<HTMLDivElement | null>
}

export function useHeroAnimation({
  sectionRef,
  tagRef,
  titleRef,
  subRef,
  ctaRef,
  imgRef,
  barRef
}: HeroRefs) {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, scale: 1.04 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 95%' }
        }
      )

      gsap
        .timeline({
          scrollTrigger: { trigger: sectionRef.current, start: 'top 95%' }
        })
        .fromTo(
          tagRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
        )
        .fromTo(
          titleRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          subRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.3'
        )

      gsap.fromTo(
        barRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: barRef.current, start: 'top 95%' }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [sectionRef, tagRef, titleRef, subRef, ctaRef, imgRef, barRef])
}
