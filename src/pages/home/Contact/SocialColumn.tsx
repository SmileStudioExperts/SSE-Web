import { ExternalLink } from 'lucide-react'
import { CONTACT } from '../../../data/contact'
import { SOCIAL_LINKS, type SocialKey } from './data'
import { FacebookIcon, InstagramIcon, TikTokIcon } from './socialIcons'

const SOCIAL_ICONS = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon
} satisfies Record<SocialKey, (props: { className?: string }) => React.JSX.Element>

export const SocialColumn = () => (
  <div className="flex flex-col gap-4">
    <p className="font-display text-gold tracking-[0.22em] uppercase mb-2">redes sociales</p>
    {SOCIAL_LINKS.map((social) => {
      const Icon = SOCIAL_ICONS[social.key]
      return (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 px-5 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 hover:border-white/25 hover:scale-[1.02]"
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0 transition-transform duration-300 group-hover:scale-110"
            style={{ background: social.gradient ?? social.color }}
          >
            <Icon className="w-7 h-7" />
          </div>
          <span className="text-white font-semibold text-lg tracking-wide">{social.label}</span>
          <ExternalLink className="ml-auto text-white/30 group-hover:text-white/70 group-hover:translate-x-1 transition-all duration-300 w-4 h-4" />
        </a>
      )
    })}

    <div className="mt-2 flex flex-col gap-0">
      {[
        { label: 'Email', value: CONTACT.email },
        { label: 'Horario', value: CONTACT.horario }
      ].map((item, i) => (
        <div key={item.label} className={`flex gap-10 items-center py-3 border-b border-white/8 ${i === 0 ? 'border-t border-white/8' : ''}`}>
          <span className="text-gold tracking-[0.18em] uppercase font-semibold w-16 shrink-0">{item.label}</span>
          <span className="text-white text-xl">{item.value}</span>
        </div>
      ))}
    </div>
  </div>
)
