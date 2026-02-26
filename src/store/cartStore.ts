import { create } from 'zustand';
import type { CartItem, MenuItem } from '../types';

interface CartState {
  items: CartItem[];
  addToCart: (product: MenuItem) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  
  addToCart: (product) => {
    set((state) => {
      const existingItem = state.items.find((item) => item.id === product.id);
      
      if (existingItem) {
        // If item exists, just increment quantity
        return {
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      
      // If new item, add to cart with quantity 1
      return {
        items: [
          ...state.items,
          { ...product, cartId: `${product.id}-${Date.now()}`, quantity: 1 },
        ],
      };
    });
  },

  removeFromCart: (cartId) => {
    set((state) => ({
      items: state.items.filter((item) => item.cartId !== cartId),
    }));
  },

  updateQuantity: (cartId, quantity) => {
    set((state) => ({
      items: state.items.map((item) => {
        if (item.cartId === cartId) {
          return { ...item, quantity: Math.max(0, quantity) };
        }
        return item;
      }).filter((item) => item.quantity > 0), // Remove if quantity reaches 0
    }));
  },

  clearCart: () => set({ items: [] }),

  getTotalPrice: () => {
    return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
  },
}));