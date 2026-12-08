import type { Benefit } from '@/types'

/**
 * Product benefits. Keep claims aligned with verified business information —
 * health statements here are intentionally general.
 */
export const benefits: Benefit[] = [
  {
    id: 'probiotic',
    title: 'Probiotic Goodness',
    text: 'Cultured yoghurt made to support gut health with every sip.',
    icon: 'shield',
  },
  {
    id: 'natural',
    title: 'Quality Ingredients',
    text: 'Pure and wholesome, made without unnecessary additives.',
    icon: 'leaf',
  },
  {
    id: 'quality',
    title: 'Premium Quality',
    text: 'Made to the highest standards from production to packaging.',
    icon: 'gem',
  },
  {
    id: 'taste',
    title: 'Delicious Taste',
    text: 'Creamy, smooth and refreshingly satisfying flavours.',
    icon: 'smile',
  },
]

export const values: Benefit[] = [
  {
    id: 'probiotic',
    title: 'Probiotic Goodness',
    text: 'Live cultures for a yoghurt that works as good as it tastes.',
    icon: 'shield',
  },
  {
    id: 'ingredients',
    title: 'Quality Ingredients',
    text: "Selected ingredients you can recognise and feel good about.",
    icon: 'leaf',
  },
  {
    id: 'freshness',
    title: 'Product Freshness',
    text: 'Produced and sealed to reach you fresh, every single time.',
    icon: 'droplet',
  },
  {
    id: 'taste',
    title: 'Great Taste',
    text: 'A creamy texture and clean finish that keeps you coming back.',
    icon: 'heart',
  },
]
