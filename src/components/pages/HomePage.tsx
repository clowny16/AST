'use client';

import { useState, useEffect, useCallback } from 'react';
import { ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
import { useCartStore } from '@/stores/cart';
import { useWishlistStore } from '@/stores/wishlist';
import { ProductCard, type ProductData } from '@/components/shared/ProductCard';
import { StarRating } from '@/components/shared/StarRating';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';

// --- All site images (local) ---
const HERO_SLIDES = [
  {
    img: '/images/site/hero-1.png',
    label: 'Established 2024',
    title: <>THE ART OF <br /><span className="italic">ESSENTIALS</span></>,
    desc: 'A curated collection of timeless silhouettes crafted for the modern wardrobe, where form meets function in every stitch.',
    cta: 'Shop Now',
    ctaLink: { page: 'shop' as const },
    cta2: 'Explore Collection',
    cta2Link: { page: 'shop' as const, params: { filter: 'new' } },
  },
  {
    img: '/images/site/hero-2.png',
    label: 'New Season',
    title: <>TIMELESS <br /><span className="italic">ELEGANCE</span></>,
    desc: 'Discover pieces designed to transcend trends — crafted from the finest materials for a wardrobe that endures.',
    cta: 'Shop Women',
    ctaLink: { page: 'shop' as const, params: { category: 'Womens' } },
    cta2: 'Shop Men',
    cta2Link: { page: 'shop' as const, params: { category: 'Mens' } },
  },
  {
    img: '/images/site/hero-3.png',
    label: 'The Capsule Edit',
    title: <>REFINED <br /><span className="italic">SIMPLICITY</span></>,
    desc: 'Less is more. Build your perfect capsule with essentials that speak through quality, not volume.',
    cta: 'View All',
    ctaLink: { page: 'shop' as const },
    cta2: 'Our Story',
    cta2Link: { page: 'about' as const },
  },
];

const WOMEN_IMG = '/images/site/collection-women.png';
const MEN_IMG = '/images/site/collection-men.png';
const NEWARR_IMG = '/images/site/collection-new.png';
const WINTER_IMG = '/images/site/winter-banner.png';

const INSTA_IMGS = [
  '/images/site/insta-1.png',
  '/images/site/insta-2.png',
  '/images/site/insta-3.png',
  '/images/site/insta-4.png',
  '/images/site/insta-5.png',
];

const testimonials = [
  { name: 'ELIZABETH WARD', text: 'The quality of the cashmere is unlike anything I\'ve owned. It truly feels like an investment piece that will last for decades.', rating: 5 },
  { name: 'MARCUS REED', text: 'Impeccable tailoring. The silk trousers drape perfectly and the attention to detail in the stitching is just incredible.', rating: 5 },
  { name: 'SOPHIA CHEN', text: 'Fast shipping to London and beautiful eco-friendly packaging. AESTHETE is now my go-to for minimalist luxury.', rating: 5 },
];

export function HomePage() {
  const navigate = useNavigationStore((s) => s.navigate);
  const [featured, setFeatured] = useState<ProductData[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideAnimating, setSlideAnimating] = useState(false);

  const goToSlide = useCallback((index: number) => {
    if (slideAnimating || index === currentSlide) return;
    setSlideAnimating(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setSlideAnimating(false);
    }, 300);
  }, [currentSlide, slideAnimating]);

  useEffect(() => {
    fetch('/api/products?featured=true&limit=4')
      .then((r) => r.json())
      .then((d) => setFeatured(d.products || []))
      .catch(() => {});
  }, []);

  // Auto-advance hero slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.includes('@')) {
      fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: newsletterEmail }) });
      setSubscribed(true);
    }
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div>
      {/* Hero Slider */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        {/* Slides */}
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 z-0 transition-opacity duration-700 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.img} alt="Hero" className="w-full h-full object-cover scale-105" />
            <div className="absolute inset-0 bg-black/5" />
          </div>
        ))}

        {/* Content with animation */}
        <div className="relative z-10 px-4 md:px-16 max-w-[1440px] mx-auto w-full" key={currentSlide}>
          <div className="max-w-2xl">
            <RevealOnScroll>
              <p className="text-[11px] uppercase tracking-[0.3em] text-black mb-4 animate-in fade-in slide-in-from-left-4 duration-500">{slide.label}</p>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <h2 className="font-display text-4xl md:text-[64px] leading-[1.1] tracking-tight text-black mb-4 animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
                {slide.title}
              </h2>
            </RevealOnScroll>
            <RevealOnScroll delay={200}>
              <p className="text-base md:text-lg text-[#5e5e5d] mb-8 max-w-lg leading-relaxed animate-in fade-in slide-in-from-left-4 duration-700 delay-200">
                {slide.desc}
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={300}>
              <div className="flex flex-col sm:flex-row gap-3 animate-in fade-in slide-in-from-left-4 duration-700 delay-300">
                <button onClick={() => navigate(slide.ctaLink.page, slide.ctaLink.params)} className="bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 active:scale-[0.98] transition-all">
                  {slide.cta}
                </button>
                <button onClick={() => navigate(slide.cta2Link.page, slide.cta2Link.params)} className="border border-black text-black px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-black hover:text-white active:scale-[0.98] transition-all">
                  {slide.cta2}
                </button>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Slider Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
          <button onClick={() => goToSlide((currentSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)} className="w-10 h-10 border border-white/50 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-90 backdrop-blur-sm">
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`h-1 rounded-full transition-all duration-500 ${i === currentSlide ? 'w-8 bg-black' : 'w-4 bg-black/30 hover:bg-black/50'}`}
              />
            ))}
          </div>
          <button onClick={() => goToSlide((currentSlide + 1) % HERO_SLIDES.length)} className="w-10 h-10 border border-white/50 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-90 backdrop-blur-sm">
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* Collections */}
      <section className="py-24 md:py-[120px] px-4 md:px-16 max-w-[1440px] mx-auto">
        <RevealOnScroll>
          <div className="flex justify-between items-end mb-8">
            <h3 className="font-display text-2xl md:text-3xl">THE COLLECTIONS</h3>
            <button onClick={() => navigate('shop')} className="text-[11px] uppercase tracking-[0.15em] border-b border-black pb-0.5 hover:opacity-70">
              View All
            </button>
          </div>
        </RevealOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[400px] md:h-[600px]">
          {[
            { img: WOMEN_IMG, title: 'Women', params: { category: 'Womens' }, span: 'md:col-span-1' },
            { img: MEN_IMG, title: 'Men', params: { category: 'Mens' }, span: 'md:col-span-1' },
            { img: NEWARR_IMG, title: 'New Arrivals', desc: 'Discover the latest additions to our permanent collection.', params: { filter: 'new' }, span: 'md:col-span-2', large: true },
          ].map((col, i) => (
            <RevealOnScroll key={col.title} delay={i * 100}>
              <div className={`group relative overflow-hidden zoom-container h-[300px] md:h-full ${col.span}`}>
                <img src={col.img} alt={col.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex flex-col justify-end p-6">
                  <h4 className={`text-white font-display mb-2 ${col.large ? 'text-2xl md:text-3xl' : 'text-xl'}`}>{col.title}</h4>
                  {col.desc && <p className="text-white/80 text-sm mb-3 max-w-xs">{col.desc}</p>}
                  <span className="text-white text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Shop Category
                  </span>
                </div>
                <button onClick={() => navigate('shop', col.params)} className="absolute inset-0" />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-24 md:py-[120px]">
        <div className="px-4 md:px-16 max-w-[1440px] mx-auto">
          <RevealOnScroll>
            <div className="text-center mb-12">
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-2">Discover</p>
              <h3 className="font-display text-3xl md:text-4xl">CURATED FOR YOU</h3>
            </div>
          </RevealOnScroll>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featured.map((p, i) => (
              <RevealOnScroll key={p.id} delay={i * 80}>
                <ProductCard product={p} />
              </RevealOnScroll>
            ))}
            {featured.length === 0 && (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-[#e9e8e7] aspect-[3/4] rounded-sm" />
                  <div className="mt-2 h-4 bg-[#e9e8e7] rounded w-3/4" />
                  <div className="mt-1 h-3 bg-[#e9e8e7] rounded w-1/2" />
                </div>
              ))
            )}
          </div>
          <RevealOnScroll>
            <div className="text-center mt-12">
              <button onClick={() => navigate('shop')} className="border border-black text-black px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-black hover:text-white active:scale-[0.98] transition-all">
                View All Products
              </button>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 md:py-[120px] border-y border-[#c4c7c7]/30">
        <div className="px-4 md:px-16 max-w-[1440px] mx-auto">
          <RevealOnScroll>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: '💎', title: 'Premium Quality', desc: 'Finest fabrics sourced from heritage mills globally.' },
                { icon: '🚚', title: 'Fast Shipping', desc: 'Global express delivery on all luxury orders.' },
                { icon: '↩️', title: 'Easy Returns', desc: '30-day complimentary returns for our members.' },
                { icon: '🌿', title: 'Sustainable Materials', desc: 'A commitment to ethical production and slow fashion.' },
              ].map((item, i) => (
                <RevealOnScroll key={item.title} delay={i * 80}>
                  <div className="text-center p-4 hover:-translate-y-1 transition-transform duration-300">
                    <div className="text-3xl mb-4">{item.icon}</div>
                    <h6 className="text-[11px] uppercase tracking-[0.15em] font-semibold mb-2">{item.title}</h6>
                    <p className="text-sm text-[#5e5e5d]">{item.desc}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Winter Banner */}
      <section className="relative h-[400px] md:h-[716px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={WINTER_IMG} alt="Winter Collection" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="relative z-10 px-4 md:px-16 max-w-[1440px] mx-auto w-full text-white">
          <RevealOnScroll>
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.3em] mb-4">THE WINTER CAPSULE</p>
              <h2 className="font-display text-3xl md:text-[64px] leading-[1.1] mb-6 italic">ELEGANCE IN THE COLD</h2>
              <button
                onClick={() => navigate('shop', { category: 'Womens' })}
                className="bg-white text-black px-12 py-5 text-[11px] uppercase tracking-widest hover:bg-brand-gold hover:text-white active:scale-[0.98] transition-all"
              >
                Shop the Edit
              </button>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-[120px] px-4 md:px-16 max-w-[1440px] mx-auto">
        <RevealOnScroll>
          <h3 className="font-display text-2xl md:text-3xl text-center mb-16 italic">VOICES OF AESTHETE</h3>
        </RevealOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={t.name} delay={i * 100}>
              <div className="p-6 md:p-8 bg-white border border-[#c4c7c7]/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="mb-4"><StarRating rating={t.rating} size="md" /></div>
                <p className="text-base text-[#5e5e5d] italic mb-6 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-black">{t.name}</p>
                  <p className="text-[10px] text-[#5e5e5d]">Verified Customer</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Instagram */}
      <section className="pb-16 md:pb-[120px]">
        <RevealOnScroll>
          <div className="px-4 md:px-16 max-w-[1440px] mx-auto mb-6">
            <h3 className="text-[11px] uppercase tracking-[0.2em]">SHOP THE LOOK @AESTHETE</h3>
          </div>
        </RevealOnScroll>
        <div className="grid grid-cols-2 md:grid-cols-5">
          {INSTA_IMGS.map((img, i) => (
            <RevealOnScroll key={i} delay={i * 80}>
              <div className="aspect-square relative group overflow-hidden">
                <img src={img} alt="Instagram" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <ShoppingBag className="text-white text-3xl" />
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 md:py-[120px] bg-[#f5f3f3]">
        <div className="px-4 md:px-16 max-w-2xl mx-auto text-center">
          <RevealOnScroll>
            <h3 className="font-display text-2xl md:text-3xl mb-4">JOIN THE AESTHETE CIRCLE</h3>
            <p className="text-base text-[#5e5e5d] mb-8">Receive exclusive access to new arrivals, private sales, and editorial lookbooks.</p>
            {subscribed ? (
              <p className="text-brand-gold text-sm uppercase tracking-wider animate-in fade-in zoom-in-50">Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row border-b-2 border-black">
                <input
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="YOUR EMAIL ADDRESS"
                  type="email"
                  required
                  className="flex-grow bg-transparent border-none focus:ring-0 py-4 text-[11px] uppercase tracking-wider placeholder:text-[#c7c6c5] outline-none"
                />
                <button type="submit" className="py-4 px-8 text-[11px] uppercase tracking-[0.15em] text-black hover:text-brand-gold transition-colors">
                  Subscribe
                </button>
              </form>
            )}
            <p className="text-[10px] text-[#5e5e5d] mt-4">By subscribing, you agree to our Privacy Policy and Terms of Service.</p>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}