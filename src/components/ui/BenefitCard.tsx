import { benefitIcons } from './benefitIcons'
import type { Benefit } from '@/types'

interface BenefitCardProps {
  benefit: Benefit
}

export function BenefitCard({ benefit }: BenefitCardProps) {
  const Icon = benefitIcons[benefit.icon]

  return (
    <article className="benefit">
      <span className="benefit__icon" aria-hidden="true">
        <Icon size={26} />
      </span>
      <h3 className="benefit__title">{benefit.title}</h3>
      <p className="benefit__text">{benefit.text}</p>
    </article>
  )
}
