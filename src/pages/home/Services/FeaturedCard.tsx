import type { RefObject } from 'react'
import { Link } from 'react-router-dom'

interface FeaturedCardProps {
  title: string
  description: string
  icon?: string
  cardRef?: RefObject<HTMLAnchorElement | null>
  href: string
}

export const FeaturedCard = ({ title, description, icon, cardRef, href }: FeaturedCardProps) => (
  <Link
    to={href}
    ref={cardRef}
    aria-label={`Ver servicio: ${title}`}
    data-gsap="fade-up"
    className="card-lift service-card-clickable block relative rounded-2xl border border-gold/40 bg-gold w-full p-4 sm:p-6 lg:p-[75px_26px_28px] min-h-0 lg:min-h-105"
  >
      {icon && (
        <>
          <div
            className="icon-pulse-green hidden lg:flex absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-32 h-32 rounded-full bg-green/20 border-2 border-green/50 items-center justify-center"
          >
            <img src={icon} alt="" className="w-20 h-20 object-contain" />
          </div>
          <div className="lg:hidden flex justify-center mb-3">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-green/20 border-2 border-green/50 flex items-center justify-center">
              <img src={icon} alt="" className="w-10 h-10 object-contain" />
            </div>
          </div>
        </>
      )}
      <h3 className="display-name text-lg sm:text-xl tracking-[0.02em] text-green mb-1.5 text-center">{title}</h3>
      <p className="text-lg lg:text-xl leading-[1.3] text-green text-center">{description}</p>
  </Link>
)
