'use client';

import { Search } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';

export function NotFoundPage() {
  const navigate = useNavigationStore((s) => s.navigate);

  return (
    <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
      <RevealOnScroll>
        <h1 className="font-display text-6xl md:text-8xl text-[#e9e8e7] mb-4">404</h1>
        <h2 className="font-display text-2xl md:text-3xl mb-4">PAGE NOT FOUND</h2>
        <p className="text-sm text-[#5e5e5d] mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
      </RevealOnScroll>

      <RevealOnScroll delay={100}>
        <div className="relative mb-8 max-w-md w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5e5e5d]" />
          <input
            placeholder="Search for products..."
            className="w-full pl-10 pr-4 py-3 text-sm border border-[#c4c7c7] outline-none focus:border-black bg-white"
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.target as HTMLInputElement).value) { navigate('search', { q: (e.target as HTMLInputElement).value }); } }}
          />
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={200}>
        <p className="text-[11px] uppercase tracking-wider text-[#5e5e5d] mb-4">Popular Categories</p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {['Womens', 'Mens', 'Kids'].map((cat) => (
            <button key={cat} onClick={() => navigate('shop', { category: cat })} className="px-6 py-3 border border-[#c4c7c7] text-[11px] uppercase tracking-wider hover:border-black hover:text-black text-[#5e5e5d] transition-colors">
              {cat}
            </button>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={300}>
        <button onClick={() => navigate('home')} className="bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">
          Back to Home
        </button>
      </RevealOnScroll>
    </div>
  );
}