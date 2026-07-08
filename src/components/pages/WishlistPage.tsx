'use client';

import { useState, useEffect } from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
import { useCartStore } from '@/stores/cart';
import { useWishlistStore } from '@/stores/wishlist';
import { StarRating } from '@/components/shared/StarRating';
import type { ProductData } from '@/components/shared/ProductCard';

export function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);
  const navigate = useNavigationStore((s) => s.navigate);
  const [products, setProducts] = useState<ProductData[]>([]);

  useEffect(() => {
    if (items.length === 0) return;
    let cancelled = false;
    Promise.all(items.map((id) => fetch('/api/products/' + id).then((r) => r.json()))).then((results) => {
      if (!cancelled) setProducts(results.map((r) => r.product).filter(Boolean));
    });
    return () => { cancelled = true; };
  }, [items]);

  const moveToCart = (p: ProductData) => {
    const firstSize = p.sizes.split('-')[0];
    addItem({ id: p.id, title: p.title, price: p.price, image: p.image, size: firstSize });
    removeItem(p.id);
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-4">
        <Heart className="w-16 h-16 text-[#c4c7c7] mb-6" />
        <h2 className="font-display text-2xl mb-3">YOUR WISHLIST IS EMPTY</h2>
        <p className="text-sm text-[#5e5e5d] mb-8">Save your favorite pieces for later.</p>
        <button onClick={() => navigate('shop')} className="bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-16 max-w-[1440px] mx-auto py-8">
      <h1 className="font-display text-3xl mb-2">WISHLIST</h1>
      <p className="text-sm text-[#5e5e5d] mb-8">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => {
          const firstSize = p.sizes.split('-')[0];
          return (
            <div key={p.id} className="flex gap-4 p-4 border border-[#c4c7c7]/30 hover:shadow-md transition-shadow">
              <div className="w-24 h-32 bg-[#e9e8e7] flex-shrink-0 overflow-hidden relative">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                <div className="hidden w-full h-full product-img-placeholder items-center justify-center absolute inset-0"><ShoppingBag className="w-8 h-8 text-[#858383]" /></div>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-medium mb-1">{p.title}</h3>
                  <StarRating rating={p.rating} count={p.reviewCount} size="sm" />
                  <p className="text-sm font-semibold mt-2">${p.price.toFixed(2)}</p>
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => moveToCart(p)} className="flex-1 py-2 bg-black text-white text-[10px] uppercase tracking-wider hover:bg-gray-800 transition-colors">Move to Cart</button>
                  <button onClick={() => removeItem(p.id)} className="p-2 border border-[#c4c7c7] hover:border-red-500 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}