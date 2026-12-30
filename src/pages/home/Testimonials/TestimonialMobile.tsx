import type { Testimonial } from './data'
import { Stars } from './Stars'

export const TestimonialMobile = ({ t }: { t: Testimonial }) => (
  <div className="flex md:hidden flex-col items-center gap-0 pt-8 pb-7 px-5">
    <div className="rounded-2xl overflow-hidden border border-white/20 shrink-0 mb-6 shadow-card glass-card w-40 h-50">
      {t.img && <img src={t.img} alt={t.subtitle} className="w-full h-full object-cover object-top block" />}
    </div>
    <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/50 m-0 mb-1 text-center">Tratamiento</p>
    {t.subtitle && <h3 className="text-3xl font-bold text-white m-0 leading-[1.1] text-center">{t.subtitle}</h3>}
    <Stars count={t.stars} className="justify-center" starClass="text-base" />
    <div className="w-full border border-white/20 glass-card-subtle p-[18px]">
      <p className="text-white font-bold leading-normal m-0 mb-2.5 text-[clamp(18px,5.5vw,22px)]">
        "{t.hook}"
      </p>
      <p className="text-white/80 leading-[1.7] m-0 mb-2.5 text-[clamp(13px,3.5vw,15px)]">
        {t.body}
      </p>
      <p className="text-gold font-medium m-0 text-[clamp(13px,3.5vw,15px)]">
        {t.closing}
      </p>
    </div>
  </div>
)
