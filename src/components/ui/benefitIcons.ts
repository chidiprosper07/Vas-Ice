import {
  Award,
  Droplets,
  Gem,
  Heart,
  Leaf,
  ShieldCheck,
  Smile,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import type { Benefit } from '@/types'

export const benefitIcons: Record<Benefit['icon'], LucideIcon> = {
  shield: ShieldCheck,
  leaf: Leaf,
  gem: Gem,
  smile: Smile,
  heart: Heart,
  sparkles: Sparkles,
  droplet: Droplets,
  award: Award,
}
