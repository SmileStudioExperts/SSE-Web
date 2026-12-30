import { useState } from 'react'
import { TEAM } from './data'
import { AnimatedDoctorCard } from './DoctorCard'

export const DesktopDoctorGrid = () => {
  const [openId, setOpenId] = useState<number | null>(null)

  const handleToggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="hidden md:grid md:grid-cols-3 gap-4">
      {TEAM.slice(1).map((m, i) => (
        <AnimatedDoctorCard key={m.id} member={m} delay={`${i * 0.08}s`} isOpen={openId === m.id} onToggle={() => handleToggle(m.id)} />
      ))}
    </div>
  )
}
