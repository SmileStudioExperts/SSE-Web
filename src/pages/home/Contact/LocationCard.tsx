import { MessageCircle } from 'lucide-react'
import type { Location } from './data'

const WhatsAppButton = ({ href, className }: { href: string; className: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className={`rounded-full btn-whatsapp text-sm font-semibold ${className}`}>
    <MessageCircle className="w-5 h-5 shrink-0" />
    <span>WhatsApp</span>
  </a>
)

const DetailRow = ({ label, value, valueClass = 'leading-tight' }: { label: string; value: string; valueClass?: string }) => (
  <div className="flex flex-col gap-0.5 py-1.5 border-t border-white/8">
    <span className="text-gold text-[11px] tracking-[0.18em] uppercase font-semibold">{label}</span>
    <span className={`text-white/75 text-base ${valueClass}`}>{value}</span>
  </div>
)

export const LocationCard = ({ loc }: { loc: Location }) => (
  <div>
    <div className="display-sm tracking-wider uppercase mb-2 px-1">
      <span className="text-gold">{loc.municipality}</span>
      <span className="text-white">, {loc.state}</span>
    </div>

    <div className="rounded-2xl overflow-hidden border border-white/15 hover:border-gold/40 transition-colors duration-300 bg-white/6">
      <div className="flex h-48 lg:h-56">
        <div className="hidden lg:flex w-1/3 flex-col justify-between p-4 gap-3 min-w-0 shrink-0">
          <div className="flex flex-col">
            <DetailRow label="WhatsApp" value={loc.whatsappDisplay} />
            <DetailRow label="Dirección" value={loc.address} valueClass="leading-snug" />
          </div>
          <WhatsAppButton href={loc.whatsapp} className="flex items-center justify-center gap-2 px-4 py-2.5 w-full" />
        </div>

        <div className="w-full lg:w-2/3 shrink-0 lg:border-l border-white/10 overflow-hidden">
          <iframe
            src={loc.embedUrl}
            width="100%"
            height="100%"
            className="block border-0 saturate-[.7] contrast-[1.05]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`${loc.municipality}, ${loc.state}`}
          />
        </div>
      </div>
    </div>

    <WhatsAppButton href={loc.whatsapp} className="lg:hidden flex items-center justify-center gap-2 mt-3 px-4 py-3 w-3/4 mx-auto" />
  </div>
)
