import { Link } from 'react-router-dom'

type Variant = 'left' | 'right' | 'simple'

const shellClass = 'card-lift service-card-clickable block relative rounded-2xl border border-white/[0.07] bg-green'

const textTitle = 'display-name tracking-[0.02em] text-white'
const textBody = 'leading-[1.3] text-white'

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  href: string
  variant?: Variant
  gsap?: string
}

export const ServiceCard = ({ title, description, icon, href, variant = 'simple', gsap = 'fade-up' }: ServiceCardProps) => {
  const label = `Ver servicio: ${title}`

  if (variant === 'left' || variant === 'right') {
    const isLeft = variant === 'left'
    const pad = isLeft ? 'pl-16 xl:pl-20' : 'pr-16 xl:pr-20'
    const side = isLeft ? 'left-0' : 'right-0'
    return (
      <Link to={href} aria-label={label} data-gsap={gsap} className={`${shellClass} ${pad} p-[28px_26px] min-h-72 lg:min-h-72 h-full`}>
        <div className={`icon-pulse-gold absolute ${side} ${isLeft ? '-translate-x-1/2' : 'translate-x-1/2'} -translate-y-1/2 top-1/2 z-20 w-24 h-24 xl:w-32 xl:h-32 rounded-full bg-gold/25 border-2 border-gold/60 flex items-center justify-center`}>
          <img src={icon} alt="" className="w-14 h-14 xl:w-20 xl:h-20 object-contain" />
        </div>
        <h3 className={`${textTitle} text-xl mb-2`}>{title}</h3>
        <p className={`${textBody} text-lg lg:text-xl`}>{description}</p>
      </Link>
    )
  }

  return (
    <Link to={href} aria-label={label} data-gsap={gsap} className={`${shellClass} p-4 sm:p-6`}>
      <div className="flex justify-center mb-3">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gold/25 border-2 border-gold/60 flex items-center justify-center">
          <img src={icon} alt="" className="w-9 h-9 sm:w-10 sm:h-10 object-contain" />
        </div>
      </div>
      <h3 className={`${textTitle} text-lg sm:text-xl mb-1.5 text-center`}>{title}</h3>
      <p className={`${textBody} sm:text-lg text-center`}>{description}</p>
    </Link>
  )
}
