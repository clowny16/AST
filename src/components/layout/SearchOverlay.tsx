'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, navigate } = useNavigationStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate('search', { q: query.trim() });
      setSearchOpen(false);
      setQuery('');
    }
  };

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-32">
      <div className="bg-white w-full max-w-2xl mx-4 p-8 rounded-sm shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#5e5e5d]">Search</h2>
          <button onClick={() => setSearchOpen(false)}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="flex border-b-2 border-black">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="flex-1 bg-transparent text-lg py-3 outline-none placeholder:text-[#c4c7c7]"
          />
          <button type="submit" className="px-4">
            <Search size={20} />
          </button>
        </form>
        <div className="mt-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#5e5e5d] mb-3">Popular Searches</p>
          <div className="flex flex-wrap gap-2">
            {['Hoodie', 'Dress', 'Jacket', 'Jeans', 'Cashmere'].map((term) => (
              <button
                key={term}
                onClick={() => { setQuery(term); navigate('search', { q: term }); setSearchOpen(false); }}
                className="px-3 py-1.5 text-xs border border-[#c4c7c7] hover:border-black hover:text-black text-[#5e5e5d] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}