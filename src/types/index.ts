export type CategoryId = 'fruity' | 'creamy' | 'premium'
export type CategoryFilter = 'all' | CategoryId

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'alphabetical'

export interface Product {
  id: string
  name: string
  shortDescription: string
  description: string
  price: number
  unit: string
  category: CategoryId
  badge?: string
  /** Higher value ranks earlier when sorting by popularity. */
  popularity: number
  image: string
  inStock: boolean
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CustomerDetails {
  fullName: string
  phone: string
  address: string
  notes?: string
}

export interface Testimonial {
  id: string
  name: string
  role?: string
  rating: number
  quote: string
  avatar?: string
  isPlaceholder: boolean
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  isPlaceholder: boolean
}

export interface CategoryMeta {
  id: CategoryFilter
  label: string
}

export interface Benefit {
  id: string
  title: string
  text: string
  icon: 'shield' | 'leaf' | 'gem' | 'smile' | 'heart' | 'sparkles' | 'droplet' | 'award'
}
