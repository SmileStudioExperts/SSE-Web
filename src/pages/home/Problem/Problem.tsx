import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { useScrollTo } from '../../../hooks/useScrollTo'
import { Modal } from '../../../components/Modal/Modal'
import { ProblemContent } from './ProblemContent'
import { prefersReducedMotion } from '../../../lib/motion'

const DISMISSED_KEY = 'problem_dismissed'

const Problem = () => {
  const scrollTo = useScrollTo()
  const overlayRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const questionRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const arrowRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(() => sessionStorage.getItem(DISMISSED_KEY) !== 'true')

  useEffect(() => {
    if (!visible) return

    if (prefersReducedMotion()) {
      gsap.set([overlayRef.current, cardRef.current, questionRef.current, bodyRef.current, arrowRef.current], { opacity: 1, y: 0, scale: 1 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' })
      gsap.fromTo(cardRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.75, delay: 0.2, ease: 'power3.out' })

      gsap
        .timeline({ delay: 0.55 })
        .fromTo(questionRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })
        .fromTo(bodyRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .fromTo(arrowRef.current, { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.2')
    })

    return () => ctx.revert()
  }, [visible])

  const finish = () => {
    sessionStorage.setItem(DISMISSED_KEY, 'true')
    setVisible(false)
    scrollTo('#inicio', { duration: 1.8 })
  }

  const handleDismiss = () => {
    if (prefersReducedMotion()) {
      finish()
      return
    }

    gsap.to(cardRef.current, {
      y: 30,
      opacity: 0,
      scale: 0.97,
      duration: 0.35,
      ease: 'power2.in'
    })
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.5,
      delay: 0.15,
      ease: 'power2.in',
      onComplete: finish
    })
  }

  return (
    <Modal open={visible} onClose={handleDismiss} overlayRef={overlayRef} cardRef={cardRef} labelledBy="problem-title">
      <ProblemContent questionRef={questionRef} bodyRef={bodyRef} arrowRef={arrowRef} onDismiss={handleDismiss} />
    </Modal>
  )
}

export default Problem
