import { LINKS } from './data'

interface DesktopNavProps {
  linkClass: string
  btnClass: string
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => void
}

export const DesktopNav = ({ linkClass, btnClass, onNavClick }: DesktopNavProps) => (
  <>
    <nav className="hidden md:flex items-center gap-7 ml-auto">
      {LINKS.map((l) => (
        <a key={l.href} href={`#${l.href}`} onClick={(e) => onNavClick(e, l.href)} className={`text-lg font-medium transition-colors duration-200 relative group ${linkClass}`}>
          {l.label}
          <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gold rounded-full transition-all duration-300 group-hover:w-full" />
        </a>
      ))}
    </nav>

    <a
      href="#contacto"
      onClick={(e) => onNavClick(e, 'contacto')}
      className={'hidden md:inline-flex ml-4 px-5 py-2.5 rounded-full text-sm font-semibold tracking-widest uppercase transition-colors duration-300 ' + btnClass}
    >
      Agendar cita
    </a>
  </>
)
