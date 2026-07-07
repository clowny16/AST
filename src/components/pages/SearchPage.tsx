'use client';

import { useState, useEffect } from 'react';
import { useNavigationStore } from '@/stores/navigation';
import { ProductCard, type ProductData } from '@/components/shared/ProductCard';

export function SearchPage() {
  const { pageParams, navigate } = useNavigationStore();
  const [products, setProducts] = useState<ProductData[]>([]);
  const [total, setTotal] = useState(0);
  const [fetched, setFetched] = useState(false);
  const query = pageParams?.q || '';
  const shouldFetch = query.length > 0;

  useEffect(() => {
    if (!shouldFetch) return;
    let cancelled = false;
    fetch('/api/products?search=' + encodeURIComponent(query) + '&limit=50')
      .then((r) => r.json())
      .then((d) => { if (!cancelled) { setProducts(d.products || []); setTotal(d.total || 0); setFetched(true); } })
      .catch(() => { if (!cancelled) setFetched(true); });
    return () => { cancelled = true; };
  }, [query, shouldFetch]);

  const isLoading = !fetched && shouldFetch;

  return (
    <div className="px-4 md:px-16 max-w-[1440px] mx-auto py-8">
      <h1 className="font-display text-3xl mb-2">SEARCH RESULTS</h1>
      <p className="text-sm text-[#5e5e5d] mb-8">
        {total} result{total !== 1 ? 's' : ''} for &quot;{query}&quot;
      </p>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse"><div className="bg-[#e9e8e7] aspect-[3/4]" /><div className="mt-2 h-4 bg-[#e9e8e7] rounded w-3/4" /></div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg text-[#5e5e5d] mb-2">No results found for &quot;{query}&quot;</p>
          <p className="text-sm text-[#5e5e5d] mb-6">Try searching for something else or browse our categories.</p>
          <div className="flex justify-center gap-3">
            {['Womens', 'Mens', 'Kids'].map((cat) => (
              <button key={cat} onClick={() => navigate('shop', { category: cat })} className="px-6 py-3 border border-black text-[11px] uppercase tracking-wider hover:bg-black hover:text-white transition-all">
                {cat}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}