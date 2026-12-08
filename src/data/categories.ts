import type { CategoryFilter, CategoryMeta } from '@/types'

export const categoryFilters: CategoryMeta[] = [
  { id: 'all', label: 'All Products' },
  { id: 'fruity', label: 'Fruity' },
  { id: 'creamy', label: 'Creamy' },
  { id: 'premium', label: 'Premium' },
]

export interface CategorySection {
  id: Exclude<CategoryFilter, 'all'>
  title: string
  blurb: string
  cta: string
}

export const categorySections: CategorySection[] = [
  {
    id: 'fruity',
    title: 'Fruity Favourites',
    blurb: 'Bursting with real fruit goodness, blended into our creamy yoghurt base.',
    cta: 'View All Fruits',
  },
  {
    id: 'creamy',
    title: 'Creamy Classics',
    blurb: 'Smooth, rich and satisfying — the everyday classics done properly.',
    cta: 'View All Creamy',
  },
  {
    id: 'premium',
    title: 'Premium Picks',
    blurb: 'For those who want the best — thicker, richer and made to impress.',
    cta: 'View All Premium',
  },
]
