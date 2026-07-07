'use client';

import { useNavigationStore } from '@/stores/navigation';

const shopLinks = [
  { label: 'Shop All', page: 'shop' as const },
  { label: 'New Arrivals', page: 'shop' as const, params: { filter: 'new' } },
  { label: 'Women', page: 'shop' as const, params: { category: 'Womens' } },
  { label: 'Men', page: 'shop' as const, params: { category: 'Mens' } },
  { label: 'Kids', page: 'shop' as const, params: { category: 'Kids' } },
  { label: 'Size Guide', page: 'faq' as const },
];

const helpLinks = [
  { label: 'Shipping & Returns', page: 'shipping' as const },
  { label: 'Contact Us', page: 'contact' as const },
  { label: 'FAQ', page: 'faq' as const },
  { label: 'Our Story', page: 'about' as const },
  { label: 'Privacy Policy', page: 'privacy' as const },
  { label: 'Terms & Conditions', page: 'terms' as const },
];

export function Footer() {
  const navigate = useNavigationStore((s) => s.navigate);

  return (
    <footer className="bg-white border-t border-[#c4c7c7] w-full mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-16 py-16 max-w-[1440px] mx-auto">
        {/* Brand */}
        <div className="space-y-4">
          <button onClick={() => navigate('home')}>
            <h2 className="font-display text-2xl text-black">AESTHETE</h2>
          </button>
          <p className="text-sm text-[#5e5e5d] max-w-xs leading-relaxed">
            Curating the essentials for a life of purpose and refined taste. Crafted in limited quantities.
          </p>
        </div>

        {/* Shop Links */}
        <div className="space-y-4">
          <h6 className="text-[11px] uppercase tracking-[0.15em] font-semibold text-black">Shop</h6>
          <ul className="space-y-2">
            {shopLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => navigate(link.page, link.params)}
                  className="text-sm text-[#5e5e5d] hover:text-black hover:translate-x-1 transition-all inline-block"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Help Links */}
        <div className="space-y-4">
          <h6 className="text-[11px] uppercase tracking-[0.15em] font-semibold text-black">Help</h6>
          <ul className="space-y-2">
            {helpLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => navigate(link.page)}
                  className="text-sm text-[#5e5e5d] hover:text-black hover:translate-x-1 transition-all inline-block"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Social & Copyright */}
        <div className="space-y-4">
          <h6 className="text-[11px] uppercase tracking-[0.15em] font-semibold text-black">Follow Us</h6>
          <div className="flex gap-4">
            {['Instagram', 'Pinterest', 'LinkedIn'].map((s) => (
              <button key={s} className="text-sm text-[#5e5e5d] hover:text-brand-gold transition-colors">
                {s}
              </button>
            ))}
          </div>
          <div className="pt-6">
            <p className="text-[10px] text-[#5e5e5d] tracking-widest uppercase">
              Visa &nbsp; Mastercard &nbsp; Amex &nbsp; PayPal
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-[#c4c7c7]/50 py-4 text-center">
        <p className="text-[10px] text-[#5e5e5d] tracking-widest uppercase">
          &copy; 2024 AESTHETE. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}