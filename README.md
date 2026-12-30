# SSE-Web — Smile Studio Experts

Landing page corporativa para **Smile Studio Experts**, clínica dental con sedes en **Chimalhuacán** y **Polanco** (CDMX). El sitio está diseñado para atraer nuevos pacientes, comunicar los servicios de la clínica y facilitar el contacto directo, combinando un diseño visual atractivo con un rendimiento óptimo y las mejores prácticas de SEO.

**Sitio en producción:** [smilestudioexperts.com](https://smilestudioexperts.com)

---

## Stack tecnológico

| Capa          | Tecnología                                                                 |
| ------------- | -------------------------------------------------------------------------- |
| Framework     | [React 19](https://react.dev) + [TypeScript 6](https://www.typescriptlang.org) |
| Build tool    | [Vite 8](https://vitejs.dev)                                              |
| Estilos       | [Tailwind CSS v4](https://tailwindcss.com) vía `@tailwindcss/vite`         |
| Routing       | [React Router v7](https://reactrouter.com) (SPA con `/` y `/servicios`)    |
| Animaciones   | [GSAP 3](https://gsap.com) + ScrollTrigger                                |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering)                               |
| Iconos        | [lucide-react](https://lucide.dev) + SVGs inline                           |
| SEO           | Meta tags, Open Graph, Twitter Card, JSON-LD (structured data)            |
| Analytics     | [Vercel Analytics](https://vercel.com/analytics)                           |
| Despliegue    | [Vercel](https://vercel.com) (build automático en cada push a `main`)      |
| Compilador    | React Compiler via Babel plugin (`babel-plugin-react-compiler`)            |

## Funcionalidades

- **Landing page completa** con secciones: Hero, Servicios, Promociones, Equipo, Testimonios, Contacto y Footer.
- **Página de servicios** (`/servicios`) con detalle de cada tratamiento dental, cargada bajo demanda (`React.lazy`).
- **Animaciones avanzadas** con GSAP y ScrollTrigger: revelación al hacer scroll mediante atributos `data-gsap` en los componentes.
- **Smooth scroll** global integrado con Lenis para una experiencia de navegación fluida.
- **Contacto sin formulario**: redes sociales, fichas de sede con Google Maps embebido y botones directos a WhatsApp.
- **SEO integral**: meta tags descriptivos, Open Graph para compartir en redes, Twitter Card, y datos estructurados JSON-LD para motores de búsqueda.
- **Accesibilidad**: enlaces reales en las cards de servicios, modal con `role="dialog"`, trampa de foco y cierre con `Escape`, y soporte completo de `prefers-reduced-motion`.
- **Responsive design** con Tailwind CSS v4, adaptado a móviles, tablets y escritorio.
- **Rendimiento optimizado**: build con Vite, type-check con TypeScript, React Compiler, code splitting por ruta y animaciones pausadas fuera de pantalla.

## Requisitos

- Node.js ≥ 18
- [Bun](https://bun.sh) (recomendado) o npm

## Instalación

```bash
bun install
```

## Desarrollo

```bash
bun dev
```

Servidor local en `http://localhost:5173`.

## Build

```bash
bun run build
```

Genera la carpeta `dist/` con los archivos optimizados para producción. Incluye type-check automático (`tsc -b`).

## Lint

```bash
bun run lint
```

ESLint con flat config (ignora `dist/`).

## Preview

```bash
bun run preview
```

Sirve localmente el build de producción desde `dist/`.

## Estructura del proyecto

```
src/
├── app/
│   ├── App.tsx               Rutas, layout global y scroll-to-top
│   └── main.tsx              Punto de entrada (imports de CSS)
├── layout/
│   ├── Navbar/               Barra de navegación responsive
│   └── Footer/               Pie de página con datos de contacto y redes
├── pages/
│   ├── home/                 Secciones de la landing
│   │   ├── Hero/             Sección principal con CTA y barra de stats
│   │   ├── Problem/          Modal de bienvenida que aborda el dolor del paciente
│   │   ├── Services/         Grid de servicios dentales + carrusel móvil
│   │   ├── Promotions/       Marquee, contador y ofertas activas
│   │   ├── Team/             Presentación del equipo profesional
│   │   ├── Testimonials/     Testimonios reales de pacientes
│   │   └── Contact/          Redes, sedes con Google Maps y WhatsApp
│   └── servicios/
│       ├── ServicesPage.tsx  Página detallada de servicios
│       ├── PageHeader/       Cabecera con anclas a cada tratamiento
│       ├── ServiceSection/   Bloque de detalle por servicio
│       ├── ServiceVisual/    Carrusel de imágenes del tratamiento
│       ├── HighlightItem/    Punto destacado con check
│       └── CtaSection/       CTA final de la página
├── components/               Piezas reutilizables (solo esto vive aquí)
│   ├── Carousel/             Flechas y dots compartidos por los carruseles
│   ├── Button/               ShimmerButton
│   ├── SectionHeader/        Cabecera estándar de sección
│   └── Modal/                Diálogo accesible (foco, Escape)
├── data/                     Datos compartidos entre secciones
│   ├── services.ts           Catálogo de servicios (home + /servicios)
│   └── contact.ts            Email, teléfono y URLs sociales (UI + JSON-LD)
├── hooks/
│   ├── useLenis.ts           Smooth scroll, desactivado con reduced-motion
│   ├── useScrollReveal.ts    Revelación al scroll con ScrollTrigger
│   ├── useCarousel.ts        Estado + swipe + autoplay de los carruseles
│   ├── useScrollTo.ts        Scroll programático unificado (Lenis o nativo)
│   └── useOnScreen.ts        Visibilidad con IntersectionObserver
├── lib/
│   ├── motion.ts             Detección de prefers-reduced-motion
│   └── SEO/                  Componente Helmet + esquemas JSON-LD
├── styles/
│   ├── animations.css        Keyframes y clases de animación
│   └── utilities.css         Sombras, cards, modales, fondos
├── assets/                   Imágenes (webp) y logos SVG
├── types/                    Tipado global de Lenis
└── index.css                 Import de Tailwind, tokens `@theme` y estilos base
```

## Arquitectura y convenciones

- **`components/` solo contiene piezas reutilizables.** Las secciones viven en `pages/home/` y `pages/servicios/`; la barra de navegación y el pie, compartidos entre rutas, en `layout/`.
- **Un componente por archivo.** Los archivos se dividen cuando superan ~120 líneas.
- **Datos**: los compartidos por varias secciones van en `src/data/`; los específicos de una sección, junto a ella. Siempre en `.ts` puro, sin JSX.
- **CSS por capas**: `components.css` va en `@layer components`, por lo que las utilidades de Tailwind pueden sobrescribirlo. `styles/utilities.css` va sin capa a propósito (ayuda de nivel de componente) y por eso gana sobre las utilidades en la misma propiedad.
- **Tokens**: colores y fuentes se declaran en el bloque `@theme` de `src/index.css`, incluidas las variantes `--color-*-rgb` usadas en `rgba()`.
- **Sin comentarios en el código** (`//`, `/* */` ni JSDoc). Las explicaciones van en este README o en la descripción del PR.
- **Idioma**: español en la UI, los textos y los mensajes de commit.
- **Animaciones GSAP** siempre dentro de `gsap.context()` y con `ctx.revert()` en la limpieza.
- **El Navbar anima su `<div>` interno, nunca el `<header>`**: animar el `<header>` rompe el render de `backdrop-filter` en iOS Safari.

## Despliegue

El despliegue es automático en **Vercel** al hacer push a la rama `main`. El archivo `vercel.json` incluye rewrites para manejar el routing SPA correctamente y headers de seguridad (`nosniff`, `X-Frame-Options`, HSTS, `Referrer-Policy`).

## Licencia

Privado — Smile Studio Experts.
