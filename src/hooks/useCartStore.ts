import { create } from 'zustand'
import type { CartLine, Product } from '../types'
import { addToCart, decrementCartItem, removeFromCart, getCartItemCount, getCartTotal } from '../cart'
import { loadCart, saveCart } from '../storage/cartStorage'

interface CartState {
  lines: CartLine[]
  itemCount: number
}

interface CartActions {
  add: (productId: number) => void
  decrement: (productId: number) => void
  remove: (productId: number) => void
  clear: () => void
  getTotal: (products: Product[]) => number
}

export type CartStore = CartState & CartActions

export const useCartStore = create<CartStore>((set, get) => {
  const initialLines = loadCart()

  return {
    lines: initialLines,
    itemCount: getCartItemCount(initialLines),

    add: (productId: number) => {
      set((state) => {
        const newLines = addToCart(state.lines, productId)
        saveCart(newLines)
        return {
          lines: newLines,
          itemCount: getCartItemCount(newLines),
        }
      })
    },

    decrement: (productId: number) => {
      set((state) => {
        const newLines = decrementCartItem(state.lines, productId)
        saveCart(newLines)
        return {
          lines: newLines,
          itemCount: getCartItemCount(newLines),
        }
      })
    },

    remove: (productId: number) => {
      set((state) => {
        const newLines = removeFromCart(state.lines, productId)
        saveCart(newLines)
        return {
          lines: newLines,
          itemCount: getCartItemCount(newLines),
        }
      })
    },

    clear: () => {
      saveCart([])
      set({ lines: [], itemCount: 0 })
    },

    getTotal: (products: Product[]) => {
      return getCartTotal(get().lines, products)
    },
  }
})
