'use client';

import { useEffect, useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, User } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
import { useCartStore } from '@/stores/cart';
import { useWishlistStore } from '@/stores/wishlist';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';

const navLinks = [
  { label: 'Shop', page: 'shop' as const },
  { label: 'New Arrivals', page: 'shop' as const, params: { filter: 'new' } },
  { label: 'About', page: 'about' as const },
  { label: 'Contact', page: 'contact' as const },
];

const ANNOUNCEMENT_HEIGHT = 32;

export function Header() {
  const { currentPage, navigate, setMobileMenuOpen, setSearchOpen } = useNavigationStore();
  const cartCount = useCartStore((s) => s.getItemCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const [scrolled, setScrolled] = useState(false);
  const [headerTop, setHeaderTop] = useState(ANNOUNCEMENT_HEIGHT);

  // Hydration guard: defer badge rendering until client mounts
  // eslint-disable-next-line react-hooks/set-state-in-effect
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          setScrolled(y > 50);
          setHeaderTop(y > ANNOUNCEMENT_HEIGHT ? 0 : ANNOUNCEMENT_HEIGHT - y);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-[#c4c7c7]/30 ${
        scrolled ? 'py-2 shadow-sm' : 'py-3 md:py-4'
      }`}
      style={{ top: headerTop }}
    >
      <div className="flex justify-between items-center px-4 md:px-16 max-w-[1440px] mx-auto">
        {/* Left Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => navigate(link.page, link.params)}
              className={`text-[11px] uppercase tracking-[0.15em] transition-colors pb-0.5 ${
                currentPage === link.page ? 'text-black border-b border-black' : 'text-[#5e5e5d] hover:text-black'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Center Logo */}
        <button
          onClick={() => navigate('home')}
          className="absolute left-1/2 -translate-x-1/2"
        >
          <h1 className="font-display text-xl md:text-2xl tracking-tighter text-black">AESTHETE</h1>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          <button onClick={() => setSearchOpen(true)} className="hover:opacity-70 transition-opacity">
            <Search size={20} />
          </button>
          <button
            onClick={() => navigate('wishlist')}
            className="hover:opacity-70 transition-opacity hidden md:block relative"
          >
            <Heart size={20} />
            {mounted && wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-gold text-[8px] text-white rounded-full w-3.5 h-3.5 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>
          <button onClick={() => navigate('account')} className="hover:opacity-70 transition-opacity hidden md:block" aria-label="My Account">
            <User size={20} />
          </button>
          <button onClick={() => navigate('cart')} className="hover:opacity-70 transition-opacity relative">
            <ShoppingBag size={20} />
            {mounted && cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-gold text-[8px] text-white rounded-full w-3.5 h-3.5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu */}
          <Sheet onOpenChange={(open) => setMobileMenuOpen(open)}>
            <SheetTrigger asChild>
              <button className="md:hidden"><Menu size={22} /></button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex flex-col h-full">
                <div className="p-6 border-b border-[#c4c7c7]">
                  <h2 className="font-display text-2xl text-black">AESTHETE</h2>
                </div>
                <nav className="flex-1 p-6 space-y-4">
                  {[
                    { label: 'Home', page: 'home' as const },
                    { label: 'Shop All', page: 'shop' as const },
                    { label: 'New Arrivals', page: 'shop' as const, params: { filter: 'new' } },
                    { label: 'Womens', page: 'shop' as const, params: { category: 'Womens' } },
                    { label: 'Mens', page: 'shop' as const, params: { category: 'Mens' } },
                    { label: 'Kids', page: 'shop' as const, params: { category: 'Kids' } },
                    { label: 'Wishlist', page: 'wishlist' as const },
                    { label: 'My Account', page: 'account' as const },
                    { label: 'About', page: 'about' as const },
                    { label: 'Contact', page: 'contact' as const },
                    { label: 'FAQ', page: 'faq' as const },
                  ].map((link) => (
                    <button
                      key={link.label}
                      onClick={() => { navigate(link.page, link.params); setMobileMenuOpen(false); }}
                      className="block text-sm uppercase tracking-[0.15em] text-[#5e5e5d] hover:text-black transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}