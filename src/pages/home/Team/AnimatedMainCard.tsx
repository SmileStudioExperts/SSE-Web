import { TEAM, banner1, banner2, profesional1 } from './data'
import { useInView } from './hooks'

const MainPhrase = () => (
  <p className="text-gold/90 text-right mb-2 font-bold leading-tight display-lg">
    "Si sonries,
    <br />
    <span className="text-white">el mundo</span>
    <br /> es mejor"
  </p>
)

const MainIdentity = ({ specialty, name }: { specialty: string; name: string }) => (
  <>
    <span className="block text-gold text-base tracking-[0.25em] uppercase font-semibold mb-1">{specialty}</span>
    <h3 className="text-white text-2xl font-bold leading-tight text-right">{name}</h3>
  </>
)

const TallBanner = () => (
  <div className="row-span-2 overflow-hidden">
    <img src={banner2} alt="" className="w-full h-full object-cover opacity-60 object-[80%_center]" />
  </div>
)

export const AnimatedMainCard = () => {
  const { ref, inView } = useInView(0.05)
  const mainDoctor = TEAM[0]

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`hidden md:block relative mb-10 lg:mt-10 overflow-visible ${inView ? 'team-slide-from-left' : 'team-hidden'}`}
      style={{ animationDelay: '0s' }}
    >
      <div className="relative rounded-2xl border border-white/25 overflow-hidden min-h-[clamp(350px,65vw,700px)]">
        {}
        <div className="hidden md:grid lg:hidden absolute inset-0 grid-cols-2 grid-rows-2">
          <TallBanner />
          <div className="relative border-l-2 border-l-green overflow-hidden">
            <div className="absolute top-6 right-6 flex flex-col items-end z-10 max-w-70">
              {mainDoctor.phrase && <MainPhrase />}
              <MainIdentity specialty={mainDoctor.specialty} name={mainDoctor.name} />
            </div>
          </div>
          <div className="relative border border-white/25 rounded-br-2xl border-l-2 border-l-green overflow-hidden">
            <img src={banner1} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60 object-[center_60%]" />
          </div>
        </div>

        {}
        <div className="hidden lg:grid absolute inset-0 grid-cols-2 grid-rows-2">
          <TallBanner />
          <div className="overflow-hidden border-l-2 border-l-green">
            <img src={banner1} alt="" className="w-full h-full object-cover opacity-60 object-[center_30%]" />
          </div>
          <div className="relative border border-white/25 rounded-br-2xl border-l-2 border-l-green">
            <div className="absolute top-8 right-8 bottom-10 flex flex-col items-end justify-between gap-8 max-w-80">
              <div>{mainDoctor.phrase && <MainPhrase />}</div>
              <div>
                <MainIdentity specialty={mainDoctor.specialty} name={mainDoctor.name} />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:hidden absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none z-20 w-4/5 sm:w-2/3 h-full">
          <img src={profesional1} alt="Dr. principal" className="w-full h-full object-contain object-bottom drop-shadow-2xl" />
        </div>
      </div>

      <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none z-20 h-[clamp(700px,90vw,1200px)]">
        <img src={profesional1} alt="Dr. principal" className="h-full w-auto object-contain object-bottom drop-shadow-2xl" />
      </div>
    </div>
  )
}
