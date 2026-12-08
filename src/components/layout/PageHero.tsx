import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export interface Crumb {
  name: string
  path: string
}

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  description: string
  image: string
  imageAlt: string
  crumbs: Crumb[]
  actions?: ReactNode
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  crumbs,
  actions,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((crumb) => (
            <span key={crumb.path} style={{ display: 'inline-flex', gap: 8 }}>
              <ChevronRight size={14} className="breadcrumb__sep" aria-hidden="true" />
              <Link to={crumb.path}>{crumb.name}</Link>
            </span>
          ))}
        </nav>

        <div className="page-hero__inner">
          <div>
            <span className="eyebrow eyebrow--pill" style={{ marginTop: 18 }}>
              {eyebrow}
            </span>
            <h1 className="page-hero__title">{title}</h1>
            <p className="lead">{description}</p>
            {actions && <div className="hero__actions" style={{ marginTop: 24 }}>{actions}</div>}
          </div>
          <div className="page-hero__media">
            <img src={image} alt={imageAlt} width={560} height={420} />
          </div>
        </div>
      </div>
    </section>
  )
}
