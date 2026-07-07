'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, Heart, ShoppingBag, Minus, Plus, Truck, RotateCcw, Shield, Package } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
import { useCartStore } from '@/stores/cart';
import { useWishlistStore } from '@/stores/wishlist';
import { ProductCard, type ProductData } from '@/components/shared/ProductCard';
import { StarRating } from '@/components/shared/StarRating';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';

const reviews = [
  { name: 'Sarah M.', rating: 5, date: '2 weeks ago', text: 'Absolutely love this piece. The quality exceeded my expectations. Will definitely be ordering more.' },
  { name: 'James K.', rating: 4, date: '1 month ago', text: 'Great fit and material. Shipping was fast. Only minor issue was the color was slightly different than shown.' },
  { name: 'Emily R.', rating: 5, date: '3 weeks ago', text: 'Perfect for everyday wear. The fabric feels premium and the stitching is impeccable.' },
];

export function ProductDetailPage() {
  const { pageParams, navigate } = useNavigationStore();
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, hasItem } = useWishlistStore();
  const [product, setProduct] = useState<ProductData | null>(null);
  const [related, setRelated] = useState<ProductData[]>([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);
  const productId = pageParams?.id || '';

  const isWished = product ? hasItem(product.id) : false;

  useEffect(() => {
    if (!productId) return;
    fetch('/api/products/' + productId)
      .then((r) => r.json())
      .then((d) => {
        setProduct(d.product);
        setRelated(d.related || []);
        if (d.product?.sizes) {
          const first = d.product.sizes.split('-')[0];
          setSelectedSize(first);
        }
      })
      .catch(() => {});
  }, [productId]);

  if (!product) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="animate-pulse text-[#5e5e5d]">Loading...</div>
      </div>
    );
  }

  const sizes = product.sizes.includes('Y')
    ? ['2Y', '4Y', '6Y', '8Y', '10Y']
    : product.sizes.includes('-')
      ? product.sizes.split('-').flatMap((_, i, arr) => {
          if (i === 0) return [arr[0]];
          const prev = arr[i - 1];
          const curr = arr[i];
          const nums: string[] = [];
          let start = parseInt(prev);
          const end = parseInt(curr);
          for (let s = start; s <= end; s++) nums.push(String(s));
          return nums;
        })
      : [product.sizes];

  const handleAddToCart = () => {
    if (!selectedSize) return;
    for (let i = 0; i < quantity; i++) {
      addItem({ id: product.id, title: product.title, price: product.price, image: product.image, size: selectedSize });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="px-4 md:px-16 max-w-[1440px] mx-auto py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#5e5e5d] mb-8">
        <button onClick={() => navigate('home')} className="hover:text-black transition-colors">Home</button>
        <span>/</span>
        <button onClick={() => navigate('shop')} className="hover:text-black transition-colors">Shop</button>
        <span>/</span>
        <span className="text-black">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        {/* Image */}
        <RevealOnScroll>
          <div className="relative bg-[#e9e8e7] overflow-hidden">
            {!imgError ? (
              <img src={product.image} alt={product.title} className="w-full aspect-[3/4] object-cover" onError={() => setImgError(true)} />
            ) : null}
            {imgError && (
              <div className="w-full aspect-[3/4] product-img-placeholder flex items-center justify-center">
                <ShoppingBag className="w-16 h-16 text-[#858383]" />
              </div>
            )}
            {product.isNew && <span className="absolute top-4 left-4 bg-black text-white text-[10px] uppercase tracking-wider px-3 py-1">New</span>}
          </div>
        </RevealOnScroll>

        {/* Info */}
        <RevealOnScroll delay={100}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] uppercase tracking-wider text-brand-gold">{product.category}</span>
              {product.isBestSeller && <span className="text-[10px] uppercase tracking-wider text-brand-gold">• Best Seller</span>}
            </div>
            <h1 className="font-display text-2xl md:text-3xl mb-3">{product.title}</h1>
            <div className="mb-4"><StarRating rating={product.rating} count={product.reviewCount} size="md" /></div>
            <p className="text-2xl font-semibold mb-6">${product.price.toFixed(2)}</p>
            <p className="text-sm text-[#5e5e5d] leading-relaxed mb-8">{product.description}</p>

            {/* Size Selector */}
            <div className="mb-6">
              <h4 className="text-[11px] uppercase tracking-wider font-semibold mb-3">Size: {selectedSize}</h4>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[48px] px-3 py-2 text-sm border transition-all ${
                      selectedSize === s ? 'border-black bg-black text-white' : 'border-[#c4c7c7] hover:border-black'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h4 className="text-[11px] uppercase tracking-wider font-semibold mb-3">Quantity</h4>
              <div className="flex items-center border border-[#c4c7c7] w-fit">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-[#f5f3f3]"><Minus size={16} /></button>
                <span className="px-4 py-2 text-sm min-w-[48px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-[#f5f3f3]"><Plus size={16} /></button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 bg-black text-white text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors"
              >
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <button
                onClick={() => { if (product) toggleItem(product.id); }}
                className="w-full py-4 border border-black text-black text-[11px] uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <Heart size={16} className={isWished ? 'fill-red-500 text-red-500' : ''} />
                {isWished ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-[#c4c7c7]/30">
              {[
                { icon: <Truck size={18} />, label: 'Free Shipping', sub: 'Over $250' },
                { icon: <RotateCcw size={18} />, label: 'Easy Returns', sub: '30 days' },
                { icon: <Shield size={18} />, label: 'Secure Payment', sub: 'SSL encrypted' },
                { icon: <Package size={18} />, label: 'Quality Guarantee', sub: 'Premium fabrics' },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-3 p-3">
                  <div className="text-[#5e5e5d]">{b.icon}</div>
                  <div>
                    <p className="text-xs font-medium">{b.label}</p>
                    <p className="text-[10px] text-[#5e5e5d]">{b.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="description">
          <TabsList className="w-full justify-start border-b border-[#c4c7c7] bg-transparent h-auto p-0">
            {['Description', 'Specifications', 'Reviews', 'Shipping'].map((tab) => (
              <TabsTrigger key={tab} value={tab.toLowerCase()} className="px-6 py-3 text-[11px] uppercase tracking-wider data-[state=active]:border-b-2 data-[state=active]:border-black data-[state=active]:shadow-none rounded-none bg-transparent text-[#5e5e5d] data-[state=active]:text-black">
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="description" className="pt-8 max-w-3xl">
            <p className="text-sm text-[#5e5e5d] leading-relaxed">{product.description}</p>
            <p className="text-sm text-[#5e5e5d] leading-relaxed mt-4">
              Crafted with meticulous attention to detail, this piece embodies the AESTHETE philosophy of timeless design meets modern functionality. Each garment is produced in limited quantities using premium materials sourced from heritage mills around the world.
            </p>
          </TabsContent>

          <TabsContent value="specifications" className="pt-8 max-w-2xl">
            <div className="space-y-4">
              {[
                { label: 'Material', value: 'Premium Cotton / Silk Blend' },
                { label: 'Care', value: 'Machine wash cold, hang dry' },
                { label: 'Origin', value: 'Made in Portugal' },
                { label: 'Fit', value: 'True to size' },
                { label: 'Category', value: product.category },
                { label: 'Available Sizes', value: product.sizes },
              ].map((spec) => (
                <div key={spec.label} className="flex justify-between py-2 border-b border-[#c4c7c7]/30">
                  <span className="text-[11px] uppercase tracking-wider text-[#5e5e5d]">{spec.label}</span>
                  <span className="text-sm">{spec.value}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="pt-8">
            <div className="max-w-3xl space-y-6">
              {reviews.map((r) => (
                <div key={r.name} className="border-b border-[#c4c7c7]/30 pb-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <StarRating rating={r.rating} size="md" />
                      <span className="text-sm font-medium">{r.name}</span>
                    </div>
                    <span className="text-xs text-[#5e5e5d]">{r.date}</span>
                  </div>
                  <p className="text-sm text-[#5e5e5d]">{r.text}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="shipping" className="pt-8 max-w-3xl">
            <Accordion type="single" collapsible>
              {[
                { q: 'What are the shipping options?', a: 'Standard shipping (5-7 business days) is free on orders over $250. Express shipping (2-3 business days) is available for $15.' },
                { q: 'Do you ship internationally?', a: 'Yes, we ship to over 30 countries worldwide. International shipping typically takes 7-14 business days.' },
                { q: 'What is your return policy?', a: 'We offer 30-day complimentary returns for all unworn items with tags attached. Items must be in original condition.' },
              ].map((item, i) => (
                <AccordionItem key={i} value={`s${i}`}>
                  <AccordionTrigger className="text-sm text-left">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-sm text-[#5e5e5d]">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 pt-16 border-t border-[#c4c7c7]/30">
          <RevealOnScroll>
            <h3 className="font-display text-2xl mb-8">YOU MAY ALSO LIKE</h3>
          </RevealOnScroll>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}