import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartStore, Product, CartItem, ProductVariant } from '@/lib/types'
import { CART_STORAGE_KEY } from '@/lib/constants'

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,

      addItem: (product: Product, quantity = 1, variant?: ProductVariant) => {
        set((state) => {
          const existingItem = state.items.find(item => 
            item.product.id === product.id && 
            item.selectedVariant?.id === variant?.id
          )

          let newItems: CartItem[]
          
          if (existingItem) {
            newItems = state.items.map(item =>
              item.product.id === product.id && item.selectedVariant?.id === variant?.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          } else {
            const newItem: CartItem = {
              id: `${product.id}-${variant?.id || 'default'}`,
              product,
              quantity,
              selectedVariant: variant,
            }
            newItems = [...state.items, newItem]
          }

          const total = newItems.reduce((sum, item) => {
            const price = item.product.price + (item.selectedVariant?.priceModifier || 0)
            return sum + (price * item.quantity)
          }, 0)

          const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)

          return { items: newItems, total, itemCount }
        })
      },

      removeItem: (productId: string) => {
        set((state) => {
          const newItems = state.items.filter(item => item.id !== productId)
          const total = newItems.reduce((sum, item) => {
            const price = item.product.price + (item.selectedVariant?.priceModifier || 0)
            return sum + (price * item.quantity)
          }, 0)
          const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)
          
          return { items: newItems, total, itemCount }
        })
      },

      updateQuantity: (productId: string, quantity: number) => {
        set((state) => {
          if (quantity <= 0) {
            return get().removeItem(productId) as any
          }

          const newItems = state.items.map(item =>
            item.id === productId ? { ...item, quantity } : item
          )

          const total = newItems.reduce((sum, item) => {
            const price = item.product.price + (item.selectedVariant?.priceModifier || 0)
            return sum + (price * item.quantity)
          }, 0)

          const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)

          return { items: newItems, total, itemCount }
        })
      },

      clearCart: () => set({ items: [], total: 0, itemCount: 0 }),

      getItemQuantity: (productId: string) => {
        const item = get().items.find(item => item.product.id === productId)
        return item ? item.quantity : 0
      },
    }),
    {
      name: CART_STORAGE_KEY,
      partialize: (state) => ({ items: state.items, total: state.total, itemCount: state.itemCount }),
    }
  )
)
