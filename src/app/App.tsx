import { Routes, Route, Outlet, useLocation } from 'react-router-dom'
import { lazy, Suspense, useLayoutEffect } from 'react'
import { useLenis } from '../hooks/useLenis'
import { SEO, StructuredData } from '../lib/SEO/SEO'
import Navbar from '../layout/Navbar/Navbar'
import Problem from '../pages/home/Problem/Problem'
import Hero from '../pages/home/Hero/Hero'
import Services from '../pages/home/Services/Services'
import Team from '../pages/home/Team/Team'
import Testimonials from '../pages/home/Testimonials/Testimonials'
import Contact from '../pages/home/Contact/Contact'
import Footer from '../layout/Footer/Footer'
import Promotions from '../pages/home/Promotions/Promotions'

const ServicesPage = lazy(() => import('../pages/servicios/ServicesPage'))

const ScrollToTop = () => {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (!hash) {
      const lenis = window.__lenis
      if (lenis) {
        lenis.stop()
        lenis.scrollTo(0, { immediate: true })
        lenis.start()
      }
      window.scrollTo(0, 0)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }
  }, [pathname, hash])

  return null
}

const Layout = () => (
  <>
    <ScrollToTop />
    <StructuredData />
    <Navbar />
    <Outlet />
  </>
)

const Home = () => {
  useLenis()
  return (
    <>
      <SEO
        title="Smile Studio Experts"
        description="Clínica dental especializada en estética y salud bucal. Blanqueamiento, ortodoncia, diseño de sonrisa, prótesis y limpieza dental en Chimalhuacán y Polanco. Agenda tu cita hoy."
        canonical="https://smilestudioexperts.com/"
      />
      <main>
        <Problem />
        <Hero />
        <Services />
        <Promotions />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route
        path="/servicios"
        element={
          <Suspense fallback={null}>
            <ServicesPage />
          </Suspense>
        }
      />
    </Route>
  </Routes>
)

export default App
