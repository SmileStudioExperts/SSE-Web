import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { prefersReducedMotion } from '../lib/motion'

interface ScrollOptions {
  offset?: number
  duration?: number
}

export function useScrollTo() {
  return useCallback((target: string | number, options: ScrollOptions = {}) => {
    const { offset = 0, duration = 1.2 } = options
    const reduced = prefersReducedMotion()
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth'
    const lenis = window.__lenis

    if (lenis && !reduced) {
      lenis.scrollTo(target, { offset, duration })
      return
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior })
      return
    }

    document.querySelector(target)?.scrollIntoView({ behavior })
  }, [])
}

export function useNavigateToSection() {
  const navigate = useNavigate()
  const scrollTo = useScrollTo()

  return useCallback(
    (sectionId: string) => {
      const hash = `#${sectionId}`
      if (window.location.pathname === '/') {
        scrollTo(hash)
        return
      }
      navigate('/')

      window.setTimeout(() => scrollTo(hash), 400)
    },
    [navigate, scrollTo]
  )
}
