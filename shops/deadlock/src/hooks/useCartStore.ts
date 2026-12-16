import { create } from "zustand";
import { addToCart, removeFromCart } from "../features/cart/cartState";
import { loadCart, saveCart } from "../storage/cartStorage";
import type { CartLine } from "../types";

type CartState = {
  lines: CartLine[];
  remove: (productId: number) => void;
  decrease: (productId: number) => void;
  clear: () => void;
  addAvailable: (productId: number, stock: number) => boolean;
};

export const useCartStore = create<CartState>()((set, get) => ({
  lines: loadCart(),
  remove: (productId) =>
    set((state) => ({ lines: removeFromCart(state.lines, productId) })),
  decrease: (productId) =>
    set((state) => ({ lines: state.lines.flatMap((line) =>
      line.productId !== productId ? [line] : line.quantity > 1 ? [{ ...line, quantity: line.quantity - 1 }] : [],
    ) })),
  clear: () => set({ lines: [] }),
  addAvailable: (productId, stock) => {
    const quantity = get().lines.find((line) => line.productId === productId)?.quantity ?? 0;
    if (quantity >= stock) return false;
    set((state) => ({ lines: addToCart(state.lines, productId) }));
    return true;
  },
}));

useCartStore.subscribe((state) => saveCart(state.lines));
