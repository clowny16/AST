'use client';

import { useState, useEffect } from 'react';
import { SlidersHorizontal, ChevronDown, X, Search } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
import { ProductCard, type ProductData } from '@/components/shared/ProductCard';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';

const categories = ['All', 'Womens', 'Mens', 'Kids'];
const sortOptions = [
  { label: 'Newest', value: 'createdAt' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Name: A-Z', value: 'name' },
];

const PER_PAGE = 12;

export function ShopPage() {
  const { pageParams } = useNavigationStore();
  const [products, setProducts] = useState<ProductData[]>([]);
  const [total, setTotal] = useState(0);
  const [category, setCategory] = useState(pageParams?.category || 'All');
  const [sort, setSort] = useState('createdAt');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchLocal, setSearchLocal] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const handleCategoryChange = (cat: string) => { setCategory(cat); setPage(1); };
  const handleSortChange = (s: string) => { setSort(s); setPage(1); };

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (pageParams?.filter === 'new') params.set('new', 'true');
    params.set('sort', sort);
    params.set('limit', String(PER_PAGE));
    params.set('offset', String((page - 1) * PER_PAGE));
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (searchLocal) params.set('search', searchLocal);

    fetch('/api/products?' + params)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setProducts(data.products || []);
          setTotal(data.total || 0);
        }
      })
      .catch(() => { if (!cancelled) setProducts([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [category, sort, page, minPrice, maxPrice, searchLocal, pageParams]);

  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-48 md:h-64 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/site/heading-shop.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <RevealOnScroll>
          <div className="relative z-10 text-center text-white">
            <h1 className="font-display text-3xl md:text-5xl">SHOP ALL</h1>
            <p className="text-sm text-white/80 mt-2">{total} Products</p>
          </div>
        </RevealOnScroll>
      </section>

      <div className="px-4 md:px-16 max-w-[1440px] mx-auto py-8 md:py-12">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.1em] whitespace-nowrap transition-all ${
                  category === cat ? 'bg-black text-white' : 'border border-[#c4c7c7] text-[#5e5e5d] hover:border-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden md:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5e5e5d]" />
              <input
                value={searchLocal}
                onChange={(e) => setSearchLocal(e.target.value)}
                placeholder="Search..."
                className="pl-8 pr-3 py-2 text-sm border border-[#c4c7c7] outline-none focus:border-black w-48 transition-colors"
              />
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => handleSortChange(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 text-[11px] uppercase tracking-wider border border-[#c4c7c7] outline-none focus:border-black cursor-pointer bg-white"
              >
                {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[#5e5e5d]" />
            </div>

            {/* Filter Toggle (mobile) */}
            <button onClick={() => setShowFilters(!showFilters)} className="md:hidden flex items-center gap-1 px-3 py-2 border border-[#c4c7c7] text-[11px] uppercase">
              <SlidersHorizontal size={14} /> Filters
            </button>
          </div>
        </div>

        {/* Filters */}
        {(showFilters) && (
          <div className="flex flex-wrap gap-4 mb-8 p-4 bg-[#f5f3f3]">
            <div className="flex items-center gap-2">
              <label className="text-[11px] uppercase tracking-wider text-[#5e5e5d]">Price:</label>
              <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min" className="w-20 px-2 py-1 text-sm border border-[#c4c7c7] outline-none bg-white" />
              <span className="text-[#5e5e5d]">-</span>
              <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max" className="w-20 px-2 py-1 text-sm border border-[#c4c7c7] outline-none bg-white" />
            </div>
            {(minPrice || maxPrice) && (
              <button onClick={() => { setMinPrice(''); setMaxPrice(''); }} className="text-[10px] text-red-500 flex items-center gap-1"><X size={10} /> Clear</button>
            )}
          </div>
        )}

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-[#e9e8e7] aspect-[3/4]" />
                <div className="mt-2 h-4 bg-[#e9e8e7] rounded w-3/4" />
                <div className="mt-1 h-3 bg-[#e9e8e7] rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg text-[#5e5e5d] mb-4">No products found</p>
            <button onClick={() => { setCategory('All'); setSearchLocal(''); setMinPrice(''); setMaxPrice(''); }} className="text-[11px] uppercase tracking-wider underline hover:text-brand-gold">
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="px-4 py-2 text-sm border border-[#c4c7c7] disabled:opacity-40 hover:border-black transition-colors">
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-10 h-10 text-sm ${p === page ? 'bg-black text-white' : 'border border-[#c4c7c7] hover:border-black'} transition-colors`}
                  >
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="px-4 py-2 text-sm border border-[#c4c7c7] disabled:opacity-40 hover:border-black transition-colors">
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}