import type { Testimonial } from './data'
import { Stars } from './Stars'

export const TestimonialDesktop = ({ t }: { t: Testimonial }) => (
  <div className="hidden md:flex items-center min-h-[540px] py-10 px-9">
    <div
      className="shrink-0 overflow-hidden border border-white/20 shadow-card-lg glass-card w-[clamp(200px,35%,360px)] h-[clamp(260px,45vw,480px)]"
    >
      {t.img && <img src={t.img} alt={t.subtitle} className="w-full h-full object-cover object-top block" />}
    </div>

    <div className="flex-1 min-w-0 pl-[clamp(20px,4vw,48px)] pr-2">
      <p className="text-[13px] font-semibold tracking-[0.2em] uppercase text-white/50 m-0 mb-1.5">Tratamiento</p>
      <h3 className="text-white font-bold m-0 leading-[1.1] tracking-[-0.01em] whitespace-nowrap overflow-hidden text-ellipsis text-[clamp(24px,4vw,40px)]">
        {t.subtitle}
      </h3>
      <Stars count={t.stars} />
      <div className="rounded-2xl border border-white/20 glass-card-subtle p-[clamp(14px,2vw,24px)_clamp(16px,2.5vw,28px)]">
        <p className="text-white font-bold leading-normal m-0 mb-3 text-[clamp(16px,2vw,22px)]">
          "{t.hook}"
        </p>
        <p className="text-white/80 leading-[1.7] m-0 mb-3 text-[clamp(17px,1.5vw,19px)]">
          {t.body}
        </p>
        <p className="text-gold font-medium m-0 text-[clamp(17px,1.5vw,19px)]">
          {t.closing}
        </p>
      </div>
    </div>
  </div>
)
