import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLenis } from '../../hooks/useLenis'
import { useScrollTo } from '../../hooks/useScrollTo'
import { SEO } from '../../lib/SEO/SEO'
import { SERVICES } from '../../data/services'
import PageHeader from './PageHeader'
import ServiceSection from './ServiceSection'
import CtaSection from './CtaSection'
import Footer from '../../layout/Footer/Footer'

const ServicesPage = () => {
  useLenis()
  const { hash } = useLocation()
  const scrollTo = useScrollTo()

  useEffect(() => {
    if (!hash) return

    const timeout = setTimeout(() => scrollTo(hash), 300)
    return () => clearTimeout(timeout)
  }, [hash, scrollTo])

  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Servicios | Smile Studio Experts - Dentista en Chimalhuacán y Polanco"
        description="Descubre nuestros servicios dentales: blanqueamiento, ortodoncia, diseño de sonrisa, prótesis y limpieza dental. Clínica dental en Chimalhuacán y Polanco, CDMX."
        canonical="https://smilestudioexperts.com/servicios"
      />
      <PageHeader />
      <main>
        {SERVICES.map((s, i) => (
          <ServiceSection key={s.id} service={s} index={i} />
        ))}
      </main>
      <CtaSection />
      <Footer />
    </div>
  )
}

export default ServicesPage
