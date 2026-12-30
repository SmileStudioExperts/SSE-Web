import { Helmet } from 'react-helmet-async'
import { SITE_URL, SCHEMAS } from './structuredData'

interface SEOProps {
  title?: string
  description?: string
  canonical?: string
  ogImage?: string
}

const defaultSEO = {
  title: 'Smile Studio Experts',
  description: 'Clínica dental especializada en estética y salud bucal. Blanqueamiento, ortodoncia, diseño de sonrisa, prótesis y limpieza dental en Chimalhuacán y Polanco. Agenda tu cita hoy.',
  canonical: SITE_URL,
  ogImage: `${SITE_URL}/og-image.png`
}

export const SEO = ({ title = defaultSEO.title, description = defaultSEO.description, canonical = defaultSEO.canonical, ogImage = defaultSEO.ogImage }: SEOProps) => (
  <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={ogImage} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={ogImage} />
  </Helmet>
)

export const StructuredData = () => (
  <>
    {SCHEMAS.map((schema) => (
      <script key={schema['@type']} type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    ))}
  </>
)
