import { create } from 'zustand';

export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'account'
  | 'wishlist'
  | 'search'
  | 'about'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'terms'
  | 'shipping'
  | 'returns'
  | 'payment'
  | 'not-found';

interface NavigationState {
  currentPage: PageRoute;
  pageParams: Record<string, string>;
  searchQuery: string;
  navigate: (page: PageRoute, params?: Record<string, string>) => void;
  setSearchQuery: (query: string) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

export const useNavigationStore = create<NavigationState>()((set) => ({
  currentPage: 'home',
  pageParams: {},
  searchQuery: '',
  navigate: (page, params = {}) => {
    set({ currentPage: page, pageParams: params });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  setSearchQuery: (query) => set({ searchQuery: query }),
  isMobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  isSearchOpen: false,
  setSearchOpen: (open) => set({ isSearchOpen: open }),
}));