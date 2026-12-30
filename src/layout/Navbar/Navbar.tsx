import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import logoNegro from '../../assets/brand/logo_negro.svg'
import logoBlanco from '../../assets/brand/logo_blanco.svg'
import { useNavigateToSection } from '../../hooks/useScrollTo'
import { prefersReducedMotion } from '../../lib/motion'
import { DesktopNav } from './DesktopNav'
import { MenuToggle, MobileMenu } from './MobileNav'

const Navbar = ({ darkHero = true }: { darkHero?: boolean }) => {
  const innerRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [openState, setOpenState] = useState({ path: '', val: false })
  const navigateToSection = useNavigateToSection()
  const location = useLocation()

  const open = openState.path === location.pathname ? openState.val : false
  const setOpen = (val: boolean) => setOpenState({ path: location.pathname, val })

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    setOpen(false)
    navigateToSection(sectionId)
  }

  useEffect(() => {
    if (prefersReducedMotion()) return

    gsap.killTweensOf(innerRef.current)
    gsap.fromTo(innerRef.current, { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.3, ease: 'power2.out' })
  }, [location.pathname])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const barColor = scrolled ? 'bg-black' : darkHero ? 'bg-white' : 'bg-green'
  const linkClass = scrolled ? 'text-black/90 hover:text-green-mid' : darkHero ? 'text-white/90 hover:text-white' : 'text-green/90 hover:text-green'
  const btnClass = scrolled ? 'bg-green text-white hover:bg-green-mid' : darkHero ? 'bg-gold text-black hover:bg-gold-light' : 'bg-green text-white hover:bg-green-mid'

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className={'absolute inset-0 transition-all duration-500 ' + (scrolled ? 'bg-white/95 backdrop-blur-md border-b border-border' : 'bg-transparent')} aria-hidden="true" />

      <div ref={innerRef} className={'relative transition-all duration-500 ' + (scrolled ? 'py-3' : 'py-5')}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center gap-6">
          <a href="/" className="flex items-center shrink-0">
            <img
              src={scrolled ? logoNegro : darkHero ? logoBlanco : logoNegro}
              alt="Smile Studio Experts"
              className="h-16 md:h-16 w-auto object-contain transition-all duration-500"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </a>

          <DesktopNav linkClass={linkClass} btnClass={btnClass} onNavClick={handleNavClick} />

          <MenuToggle open={open} barColor={barColor} onToggle={() => setOpen(!open)} />
        </div>

        <MobileMenu open={open} onNavClick={handleNavClick} />
      </div>
    </header>
  )
}

export default Navbar
