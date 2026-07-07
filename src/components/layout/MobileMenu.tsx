'use client';

import { User, Heart, ShoppingBag, X, Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { useNavigationStore, type PageRoute } from '@/stores/navigation';

const menuItems: { label: string; page: PageRoute }[] = [
  { label: 'Shop', page: 'shop' },
  { label: 'New Arrivals', page: 'shop' },
  { label: 'Collections', page: 'shop' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
  { label: 'FAQ', page: 'faq' },
];

const accountItems: { label: string; page: PageRoute; icon: React.ReactNode }[] = [
  { label: 'My Account', page: 'account', icon: <User className="size-4" /> },
  { label: 'Wishlist', page: 'wishlist', icon: <Heart className="size-4" /> },
  { label: 'Cart', page: 'cart', icon: <ShoppingBag className="size-4" /> },
];

export default function MobileMenu() {
  const { isMobileMenuOpen, setMobileMenuOpen, navigate } = useNavigationStore();

  return (
    <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <SheetContent side="left" className="w-full sm:max-w-sm p-0">
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="font-display text-xl tracking-[0.1em]">
            AESTHETE
          </SheetTitle>
        </SheetHeader>

        <nav className="flex-1 overflow-y-auto">
          <div className="px-6 py-6 space-y-0.5">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  navigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left py-3 text-sm tracking-[0.08em] uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-border/50"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="px-6 py-4 border-t">
            <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3">
              Account
            </p>
            {accountItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  navigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}