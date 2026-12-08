import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'outline' | 'light' | 'ghost' | 'green'
type Size = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  block?: boolean
  /** Internal route navigation. */
  to?: string
  /** External link (opens in a new tab). */
  href?: string
  children: ReactNode
}

const STYLE_KEYS = new Set(['variant', 'size', 'block', 'className', 'children', 'to', 'href'])

function buildClass({ variant = 'primary', size = 'md', block, className }: ButtonProps) {
  return [
    'btn',
    variant === 'primary' ? 'btn--primary' : `btn--${variant}`,
    size !== 'md' ? `btn--${size}` : '',
    block ? 'btn--block' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')
}

function nativeProps(props: ButtonProps) {
  const out: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(props)) {
    if (!STYLE_KEYS.has(key)) out[key] = value
  }
  return out
}

export function Button(props: ButtonProps) {
  const { children, to, href, type = 'button' } = props
  const className = buildClass(props)

  if (to) {
    return (
      <Link className={className} to={to}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  return (
    <button
      className={className}
      {...(nativeProps(props) as ButtonHTMLAttributes<HTMLButtonElement>)}
      type={type}
    >
      {children}
    </button>
  )
}
