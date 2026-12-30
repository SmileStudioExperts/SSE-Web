import { CONTACT } from '../../data/contact'

export const SITE_URL = 'https://smilestudioexperts.com'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: 'Smile Studio Experts',
  image: `${SITE_URL}/og-image.png`,
  url: SITE_URL,
  telephone: CONTACT.phoneE164,
  email: CONTACT.email,
  description:
    'Clínica dental especializada en estética y salud bucal. Blanqueamiento, ortodoncia, diseño de sonrisa, prótesis y limpieza dental.',
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'C. 16 de Septiembre',
      addressLocality: 'Chimalhuacán',
      addressRegion: 'Estado de México',
      addressCountry: 'MX'
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Homero 1425, Polanco II Secc',
      addressLocality: 'Ciudad de México',
      addressRegion: 'CDMX',
      addressCountry: 'MX'
    }
  ],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 19.4029471,
    longitude: -98.98412
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      opens: '07:00',
      closes: '19:00'
    }
  ],
  priceRange: '$$',
  areaServed: ['Chimalhuacán', 'Polanco', 'Ciudad de México', 'Estado de México'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios Dentales',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Blanqueamiento dental' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ortodoncia' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Diseño de sonrisa' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Prótesis dental' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Valoración y limpieza dental' } }
    ]
  },
  sameAs: [
    'https://www.facebook.com/share/17wxn6hzXU/?mibextid=wwXIfr',
    'https://www.instagram.com/smilestudioexperts',
    'https://www.tiktok.com/@jesusodontotrembo'
  ]
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Smile Studio Experts',
  url: SITE_URL,
  inLanguage: 'es',
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/?q={search_term_string}`,
    'query-input': 'required name=search_term_string'
  }
}

export const SCHEMAS = [localBusinessSchema, websiteSchema]
