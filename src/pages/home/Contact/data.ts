import { CONTACT, SOCIAL_URLS } from '../../../data/contact'

export interface Location {
  municipality: string
  state: string
  address: string
  whatsapp: string
  whatsappDisplay: string
  embedUrl: string
}

export const LOCATIONS: Location[] = [
  {
    municipality: 'Chimalhuacan',
    state: 'EDOMEX',
    address: 'C. 16 de Septiembre, Chimalhuacán, Estado de México',
    whatsapp: SOCIAL_URLS.whatsapp,
    whatsappDisplay: CONTACT.phoneDisplay,
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.885824363715!2d-98.98411995776843!3d19.402947118852673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1e33713944d9f%3A0x3252260afa632afc!2sSmile%20Studio%20Experts!5e0!3m2!1ses-419!2smx!4v1777084851360!5m2!1ses-419!2smx'
  },
  {
    municipality: 'Polanco',
    state: 'CDMX',
    address: 'Av. Homero 1425, Polanco II Secc, Miguel Hidalgo, CDMX',
    whatsapp: SOCIAL_URLS.whatsapp,
    whatsappDisplay: CONTACT.phoneDisplay,
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.445248369947!2d-99.2041844!3d19.4363609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d203f2b6a2ddf1%3A0x8968f1746245a39a!2sSmile%20Studio%20Experts%20(Polanco)!5e0!3m2!1ses-419!2smx!4v1783576250138!5m2!1ses-419!2smx'
  }
]

export type SocialKey = 'facebook' | 'instagram' | 'tiktok'

export interface SocialLink {
  key: SocialKey
  label: string
  href: string
  color: string
  gradient?: string
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    key: 'facebook',
    label: 'Facebook',
    href: SOCIAL_URLS.facebook,
    color: '#1877F2'
  },
  {
    key: 'instagram',
    label: 'Instagram',
    href: SOCIAL_URLS.instagram,
    color: '#E1306C',
    gradient:
      'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)'
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    href: SOCIAL_URLS.tiktok,
    color: '#010101'
  }
]
