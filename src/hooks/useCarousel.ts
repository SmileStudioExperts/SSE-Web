import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

const SWIPE_THRESHOLD = 40

interface Options {

  autoplay?: number

  pauseOnHover?: boolean
}

export function useCarousel(total: number, options: Options = {}) {
  const { autoplay, pauseOnHover = false } = options
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const startXRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const reduced = prefersReducedMotion()

  const goTo = useCallback(
    (n: number) => setCurrent(((n % total) + total) % total),
    [total]
  )

  const next = useCallback(
    () => setCurrent(c => ((c + 1) % total + total) % total),
    [total]
  )

  const prev = useCallback(
    () => setCurrent(c => ((c - 1) % total + total) % total),
    [total]
  )

  useEffect(() => {
    if (!autoplay || total < 2 || paused || reduced) return
    timerRef.current = setInterval(
      () => setCurrent(c => ((c + 1) % total + total) % total),
      autoplay
    )
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [autoplay, total, paused, reduced])

  const navigate = useCallback(
    (n: number) => {
      goTo(n)

      if (autoplay && !paused && !reduced) {
        if (timerRef.current) clearInterval(timerRef.current)
        timerRef.current = setInterval(
          () => setCurrent(c => ((c + 1) % total + total) % total),
          autoplay
        )
      }
    },
    [goTo, autoplay, paused, reduced, total]
  )

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX
  }, [])

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const diff = startXRef.current - e.changedTouches[0].clientX
      if (Math.abs(diff) > SWIPE_THRESHOLD) {
        if (diff > 0) next()
        else prev()
      }
    },
    [next, prev]
  )

  const mouseHandlers = pauseOnHover
    ? {
        onMouseEnter: () => setPaused(true),
        onMouseLeave: () => setPaused(false)
      }
    : {}

  return {
    current,
    goTo: navigate,
    next,
    prev,
    onTouchStart,
    onTouchEnd,
    ...mouseHandlers
  }
}
