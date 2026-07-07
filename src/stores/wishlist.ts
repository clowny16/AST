import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ProductData {
  id: string;
  title: string;
  description: string;
  price: number;
  sizes: string;
  category: string;
  rating: number;
  reviewCount: number;
  image: string;
  isFeatured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
}

interface WishlistState {
  items: string[];
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  toggleItem: (id: string) => void;
  hasItem: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (id) => set({ items: [...get().items, id] }),
      removeItem: (id) => set({ items: get().items.filter((i) => i !== id) }),
      toggleItem: (id) => {
        if (get().items.includes(id)) {
          get().removeItem(id);
        } else {
          get().addItem(id);
        }
      },
      hasItem: (id) => get().items.includes(id),
    }),
    { name: 'aesthete-wishlist' }
  )
);