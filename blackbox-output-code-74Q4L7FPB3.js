// frontend/store/cartStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => set((state) => {
        const existing = state.items.find(item => item._id === product._id);
        const newItems = existing
          ? state.items.map(item => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item)
          : [...state.items, { ...product, quantity: 1 }];
        return { items: newItems };
      }),
      // Calculate total dynamically
      get total() {
        return get().items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      }
    }),
    { name: 'cart-storage' }
  )
);