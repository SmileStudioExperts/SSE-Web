import { useEffect, useRef, type ReactNode, type RefObject } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])'

interface ModalProps {
  open: boolean
  onClose: () => void
  overlayRef: RefObject<HTMLDivElement | null>
  cardRef: RefObject<HTMLDivElement | null>
  labelledBy?: string
  children: ReactNode
}

export const Modal = ({
  open,
  onClose,
  overlayRef,
  cardRef,
  labelledBy,
  children
}: ModalProps) => {
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return

    const dialog = cardRef.current
    const previous = document.activeElement as HTMLElement | null
    const focusables = () =>
      Array.from(dialog?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])

    focusables()[0]?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab') return

      const items = focusables()
      if (!items.length) return

      const active = document.activeElement
      const inside = active instanceof Node && dialog?.contains(active)

      if (e.shiftKey && (!inside || active === items[0])) {
        e.preventDefault()
        items[items.length - 1].focus()
      } else if (!e.shiftKey && (!inside || active === items[items.length - 1])) {
        e.preventDefault()
        items[0].focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (previous && document.contains(previous)) previous.focus()
    }
  }, [open, cardRef])

  if (!open) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-100 flex items-center justify-center p-6 modal-overlay"
      style={{ opacity: 0 }}
    >
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className="relative z-10 overflow-hidden rounded-3xl modal-card w-[min(96vw,1000px)]"
        style={{ opacity: 0 }}
      >
        {children}
      </div>
    </div>
  )
}
