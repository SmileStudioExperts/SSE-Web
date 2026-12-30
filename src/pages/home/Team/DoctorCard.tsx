import type { TeamMember } from './data'
import { useInView } from './hooks'
import { DescriptionToggle } from './DescriptionToggle'

export const DoctorCard = ({ member }: { member: TeamMember }) => (
  <div className="relative rounded-2xl border border-white/20 overflow-hidden flex flex-col">
    <div className="relative shrink-0 overflow-hidden" style={{ height: 'clamp(280px, 75vw, 360px)' }}>
      <div className="absolute inset-0 team-card-bg" />
      <div className="absolute inset-0 team-dot-pattern" />
      <div className="absolute bottom-0 left-0 right-0 z-10 team-divider-line" />
      <img src={member.img} alt={member.name} className="absolute inset-0 w-full h-full object-cover object-top" />
    </div>
    <div className="px-3 py-2">
      <span className="block text-gold uppercase font-semibold mb-1 tracking-widest text-[clamp(10px,2.5vw,14px)]">
        {member.specialty}
      </span>
      <h3 className="text-white font-bold leading-tight text-[clamp(14px,3.5vw,20px)]">
        {member.name}
      </h3>
    </div>
    {member.description && <DescriptionToggle text={member.description} />}
  </div>
)

interface AnimatedDoctorCardProps {
  member: TeamMember
  delay: string

  isOpen?: boolean
  onToggle?: () => void
}

export const AnimatedDoctorCard = ({ member, delay, isOpen, onToggle }: AnimatedDoctorCardProps) => {
  const { ref, inView } = useInView(0.05)

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`doctor-card-sm relative rounded-2xl border border-white/20 overflow-hidden flex flex-col ${inView ? 'team-slide-from-left' : 'team-hidden'}`}
      style={{ minHeight: 'clamp(110px, 30vw, 320px)', animationDelay: delay }}
    >
      <div className="relative flex-1 overflow-hidden team-card-bg">
        <div className="absolute inset-0 team-dot-pattern" />
        <div className="absolute bottom-0 left-0 right-0 team-divider-line" />
        <img src={member.img} alt={member.name} className="relative w-full h-full object-cover object-top" />
      </div>

      <div className="px-3 py-2 sm:px-4 sm:pt-3 sm:pb-2">
        <span className="block text-gold uppercase font-semibold mb-1 tracking-widest text-[clamp(10px,2.2vw,14px)]">
          {member.specialty}
        </span>
        <h3 className="text-white font-bold leading-tight text-[clamp(14px,3vw,20px)]">
          {member.name}
        </h3>
      </div>

      {member.description && (
        <DescriptionToggle text={member.description} className="px-3 pb-3 sm:px-4 sm:pb-4 mt-2" textClass="text-[clamp(15px,1.8vw,18px)]" open={isOpen} onToggle={onToggle} />
      )}
    </div>
  )
}
