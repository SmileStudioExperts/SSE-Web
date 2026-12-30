interface StarsProps {
  count: number
  className?: string
  starClass?: string
}

export const Stars = ({ count, className = '', starClass = 'text-lg' }: StarsProps) => (
  <div className={`flex gap-1 my-2.5 mb-4.5 ${className}`}>
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className={`text-gold ${starClass}`}>
        ★
      </span>
    ))}
  </div>
)
