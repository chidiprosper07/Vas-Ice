import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'

interface BrandLogoProps {
  asLink?: boolean
}

export function BrandLogo({ asLink = true }: BrandLogoProps) {
  const content = (
    <>
      <span className="brand__mark" aria-hidden="true">
        Vas
      </span>
      <span className="brand__text">
        <span className="brand__name">{SITE.name}</span>
        <span className="brand__tag">{SITE.tagline}</span>
      </span>
    </>
  )

  if (!asLink) {
    return <span className="brand">{content}</span>
  }

  return (
    <Link className="brand" to="/" aria-label={`${SITE.name} home`}>
      {content}
    </Link>
  )
}
