import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  sub?: ReactNode
  center?: boolean
  withRule?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center = false,
  withRule = false,
}: SectionHeadingProps) {
  return (
    <div className={`section-head${center ? ' section-head--center' : ''}`}>
      {eyebrow && (
        <span className={`eyebrow${withRule ? ' eyebrow--rule' : ''}`}>{eyebrow}</span>
      )}
      <h2>{title}</h2>
      {sub && <p className="section-head__sub">{sub}</p>}
    </div>
  )
}
