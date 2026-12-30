import { LINKS } from './data'

interface SharedProps {
  open: boolean
  barColor: string
  onToggle: () => void
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => void
}

export const MenuToggle = ({ open, barColor, onToggle }: Omit<SharedProps, 'onNavClick'>) => (
  <button
    type="button"
    className="md:hidden ml-auto flex flex-col justify-center items-center gap-1.5 w-11 h-11 rounded-md"
    onClick={onToggle}
    aria-label={open ? 'Cerrar menu' : 'Abrir menu'}
    aria-expanded={open}
  >
    <span className={barColor + ' block w-6 h-0.5 rounded transition-all duration-300' + (open ? ' rotate-45 translate-y-2' : '')} />
    <span className={barColor + ' block w-6 h-0.5 rounded transition-all duration-300' + (open ? ' opacity-0 scale-x-0' : '')} />
    <span className={barColor + ' block w-6 h-0.5 rounded transition-all duration-300' + (open ? ' -rotate-45 -translate-y-2' : '')} />
  </button>
)

export const MobileMenu = ({ open, onNavClick }: Omit<SharedProps, 'barColor' | 'onToggle'>) => (
  <div className={'md:hidden overflow-hidden transition-all duration-500 bg-white ' + (open ? 'max-h-80 border-t border-border' : 'max-h-0')}>
    <nav className="flex flex-col px-6 py-3">
      {LINKS.map((l) => (
        <a key={l.href} href={`#${l.href}`} onClick={(e) => onNavClick(e, l.href)} className="py-3 border-b border-border last:border-0 text-black font-medium hover:text-green transition-colors">
          {l.label}
        </a>
      ))}
      <a href="#contacto" onClick={(e) => onNavClick(e, 'contacto')} className="mt-4 mb-2 text-center py-3 rounded-full bg-green text-white text-xs font-semibold tracking-widest uppercase">
        Agendar cita
      </a>
    </nav>
  </div>
)
