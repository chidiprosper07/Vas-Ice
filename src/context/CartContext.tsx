import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'
import { toast } from 'sonner'
import { products } from '@/data/products'
import type { CartItem, Product } from '@/types'

const STORAGE_KEY = 'vas-cart-v1'

type PersistedItem = { id: string; quantity: number }

type CartAction =
  | { type: 'add'; product: Product; quantity: number }
  | { type: 'increment'; id: string }
  | { type: 'decrement'; id: string }
  | { type: 'remove'; id: string }
  | { type: 'clear' }
  | { type: 'hydrate'; items: CartItem[] }

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'hydrate':
      return action.items
    case 'add': {
      const existing = state.find((item) => item.product.id === action.product.id)
      if (existing) {
        return state.map((item) =>
          item.product.id === action.product.id
            ? { ...item, quantity: item.quantity + action.quantity }
            : item,
        )
      }
      return [...state, { product: action.product, quantity: action.quantity }]
    }
    case 'increment':
      return state.map((item) =>
        item.product.id === action.id ? { ...item, quantity: item.quantity + 1 } : item,
      )
    case 'decrement':
      return state
        .map((item) =>
          item.product.id === action.id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0)
    case 'remove':
      return state.filter((item) => item.product.id !== action.id)
    case 'clear':
      return []
    default:
      return state
  }
}

/** Reads the persisted cart from localStorage (client only). */
function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as PersistedItem[]
    if (!Array.isArray(parsed)) return []
    return parsed
      .map((entry) => {
        const product = products.find((item) => item.id === entry.id)
        if (!product || typeof entry.quantity !== 'number' || entry.quantity < 1) return null
        return { product, quantity: Math.min(Math.floor(entry.quantity), 99) }
      })
      .filter((item): item is CartItem => item !== null)
  } catch {
    return []
  }
}

export interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (product: Product, quantity?: number) => void
  increment: (id: string) => void
  decrement: (id: string) => void
  removeItem: (id: string) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  // Starts empty for a stable server render and hydrates from storage on mount.
  const [items, dispatch] = useReducer(cartReducer, [])
  const [ready, setReady] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    dispatch({ type: 'hydrate', items: readStoredCart() })
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    const persisted: PersistedItem[] = items.map((item) => ({
      id: item.product.id,
      quantity: item.quantity,
    }))
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted))
    } catch {
      /* storage unavailable — cart simply won't persist */
    }
  }, [items, ready])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const addItem = useCallback((product: Product, quantity = 1) => {
    dispatch({ type: 'add', product, quantity })
    toast.success(`${product.name} added to cart`, { duration: 2200 })
  }, [])

  const increment = useCallback((id: string) => dispatch({ type: 'increment', id }), [])
  const decrement = useCallback((id: string) => dispatch({ type: 'decrement', id }), [])
  const removeItem = useCallback((id: string) => dispatch({ type: 'remove', id }), [])
  const clearCart = useCallback(() => dispatch({ type: 'clear' }), [])

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  )
  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.product.price * item.quantity, 0),
    [items],
  )

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      isOpen,
      openCart,
      closeCart,
      addItem,
      increment,
      decrement,
      removeItem,
      clearCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      isOpen,
      openCart,
      closeCart,
      addItem,
      increment,
      decrement,
      removeItem,
      clearCart,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
