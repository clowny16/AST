'use client';

import { useState } from 'react';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
import { useCartStore } from '@/stores/cart';
import { useWishlistStore } from '@/stores/wishlist';
import { StarRating } from './StarRating';
import { Badge } from '@/components/ui/badge';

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

export function ProductCard({ product }: { product: ProductData }) {
  const navigate = useNavigationStore((s) => s.navigate);
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, hasItem } = useWishlistStore();
  const isWished = hasItem(product.id);
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);
  const firstSize = product.sizes.split('-')[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({ id: product.id, title: product.title, price: product.price, image: product.image, size: firstSize });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleItem(product.id);
  };

  return (
    <div
      className="group cursor-pointer"
      onClick={() => navigate('product', { id: product.id })}
    >
      <div className="relative overflow-hidden mb-2 bg-[#e9e8e7]">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.title}
            className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : null}
        {imgError && (
          <div className="w-full aspect-[3/4] product-img-placeholder flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-[#858383]" />
          </div>
        )}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isNew && <Badge className="bg-black text-white text-[10px] uppercase tracking-wider">New</Badge>}
          {product.isBestSeller && <Badge className="bg-brand-gold text-white text-[10px] uppercase tracking-wider">Best Seller</Badge>}
        </div>
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all shadow-sm hover:scale-110 active:scale-95"
        >
          <Heart size={18} className={`transition-colors ${isWished ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
        </button>
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-white/90 backdrop-blur-md">
          <button
            onClick={handleQuickAdd}
            disabled={added}
            className={`w-full py-3 font-medium text-[10px] uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 ${
              added
                ? 'bg-brand-gold text-white'
                : 'bg-black text-white hover:bg-gray-800 active:scale-[0.97]'
            }`}
          >
            {added ? (
              <>
                <Check size={14} className="animate-in fade-in zoom-in-50" />
                <span className="animate-in fade-in slide-in-from-bottom-1">Added!</span>
              </>
            ) : (
              'Quick Add'
            )}
          </button>
        </div>
      </div>
      <div className="flex justify-between items-start pt-1">
        <div className="flex-1 min-w-0 mr-3">
          <h3 className="text-sm font-normal text-foreground mb-1 truncate">{product.title}</h3>
          <StarRating rating={product.rating} count={product.reviewCount} size="sm" />
        </div>
        <span className="text-sm font-semibold text-foreground whitespace-nowrap">${product.price.toFixed(2)}</span>
      </div>
    </div>
  );
}