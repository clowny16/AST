'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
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
    contentAlign: 'left' as const,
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
    contentAlign: 'left' as const,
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
    contentAlign: 'left' as const,
  },
  {
    img: '/images/site/hero-4.png',
    label: 'Summer 2025',
    title: <>MEDITERRANEAN <br /><span className="italic">DREAMS</span></>,
    desc: 'Sun-drenched linens and breezy silks inspired by coastal villas and endless summer afternoons.',
    cta: 'Shop the Edit',
    ctaLink: { page: 'shop' as const, params: { category: 'Womens' } },
    cta2: 'Discover More',
    cta2Link: { page: 'shop' as const },
    contentAlign: 'right' as const,
  },
];

const COLLECTIONS = [
  { img: '/images/site/collection-women.png', title: 'Women', desc: 'Effortless femininity', params: { category: 'Womens' } },
  { img: '/images/site/collection-men.png', title: 'Men', desc: 'Modern masculinity', params: { category: 'Mens' } },
  { img: '/images/site/collection-kids.png', title: 'Kids', desc: 'Mini essentials', params: { category: 'Kids' } },
  { img: '/images/site/collection-new.png', title: 'New Arrivals', desc: 'Discover the latest additions to our permanent collection.', params: { filter: 'new' }, large: true },
];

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

// Slide animation variants
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
};

// Content stagger children
const contentVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.12, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
  exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

export function HomePage() {
  const navigate = useNavigationStore((s) => s.navigate);
  const [featured, setFeatured] = useState<ProductData[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const SLIDE_DURATION = 6000;
  const PROGRESS_STEP = 50;

  const goToSlide = useCallback((index: number, dir?: number) => {
    if (index === currentSlide) return;
    setDirection(dir ?? (index > currentSlide ? 1 : -1));
    setCurrentSlide(index);
    setProgress(0);
  }, [currentSlide]);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgress(0);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgress(0);
  }, []);

  // Auto-advance with progress bar
  useEffect(() => {
    if (isPaused) return;
    progressRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goNext();
          return 0;
        }
        return prev + (PROGRESS_STEP / SLIDE_DURATION) * 100;
      });
    }, PROGRESS_STEP);
    return () => { if (progressRef.current) clearInterval(progressRef.current); };
  }, [isPaused, currentSlide, goNext]);

  useEffect(() => {
    fetch('/api/products?featured=true&limit=4')
      .then((r) => r.json())
      .then((d) => setFeatured(d.products || []))
      .catch(() => {});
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
      {/* Hero Slider - Full sliding animation */}
      <section
        className="relative h-screen w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <motion.img
                src={slide.img}
                alt="Hero"
                className="w-full h-full object-cover"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 4, ease: 'easeOut' }}
              />
              {/* Gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
            </div>

            {/* Content - moves WITH the slide */}
            <div className={`relative z-10 h-full flex items-center ${slide.contentAlign === 'right' ? 'justify-end' : 'justify-start'}`}>
              <div className={`px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto w-full ${slide.contentAlign === 'right' ? 'text-right' : 'text-left'}`}>
                <div className={slide.contentAlign === 'right' ? 'ml-auto max-w-2xl' : 'max-w-2xl'}>
                  <motion.p
                    custom={0}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="text-[11px] md:text-xs uppercase tracking-[0.3em] text-white/90 mb-4 font-medium"
                  >
                    {slide.label}
                  </motion.p>
                  <motion.h2
                    custom={1}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="font-display text-4xl md:text-[56px] lg:text-[72px] leading-[1.05] tracking-tight text-white mb-5"
                  >
                    {slide.title}
                  </motion.h2>
                  <motion.p
                    custom={2}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="text-sm md:text-base lg:text-lg text-white/80 mb-8 max-w-md leading-relaxed"
                  >
                    {slide.desc}
                  </motion.p>
                  <motion.div
                    custom={3}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className={`flex flex-col sm:flex-row gap-3 ${slide.contentAlign === 'right' ? 'sm:justify-end' : ''}`}
                  >
                    <button
                      onClick={() => navigate(slide.ctaLink.page, slide.ctaLink.params)}
                      className="bg-white text-black px-8 md:px-10 py-3.5 md:py-4 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-brand-gold hover:text-white active:scale-[0.98] transition-all duration-300"
                    >
                      {slide.cta}
                    </button>
                    <button
                      onClick={() => navigate(slide.cta2Link.page, slide.cta2Link.params)}
                      className="border border-white/60 text-white px-8 md:px-10 py-3.5 md:py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-black active:scale-[0.98] transition-all duration-300 backdrop-blur-sm"
                    >
                      {slide.cta2}
                    </button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Counter */}
        <div className="absolute top-1/2 right-6 md:right-16 lg:right-24 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-4">
          <span className="text-white/80 text-2xl font-display font-light">
            {String(currentSlide + 1).padStart(2, '0')}
          </span>
          <div className="w-px h-16 bg-white/20" />
          <span className="text-white/40 text-sm font-display">
            {String(HERO_SLIDES.length).padStart(2, '0')}
          </span>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-8 left-0 right-0 z-20 px-6 md:px-16 lg:px-24">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            {/* Progress Bar */}
            <div className="flex-1 mr-6 hidden sm:block">
              <div className="h-px bg-white/20 w-full">
                <motion.div
                  className="h-full bg-white"
                  initial={{ width: '0%' }}
                  animate={{ width: isPaused ? `${progress}%` : undefined }}
                  style={!isPaused ? { width: `${progress}%`, transition: `width ${PROGRESS_STEP}ms linear` } : undefined}
                />
              </div>
            </div>

            {/* Dots + Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={goPrev}
                className="w-10 h-10 border border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 active:scale-90 backdrop-blur-sm"
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="flex gap-2 items-center">
                {HERO_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToSlide(i)}
                    className={`rounded-full transition-all duration-500 ${
                      i === currentSlide
                        ? 'w-8 h-1.5 bg-white'
                        : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={goNext}
                className="w-10 h-10 border border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 active:scale-90 backdrop-blur-sm"
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-6 md:left-16 lg:left-24 z-20 hidden lg:flex flex-col items-center gap-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 border border-white/30 rounded-full flex items-start justify-center p-1.5"
          >
            <motion.div className="w-0.5 h-2 bg-white/70 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Collections */}
      <section className="py-24 md:py-[120px] px-4 md:px-16 max-w-[1440px] mx-auto">
        <RevealOnScroll>
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-2">Explore</p>
              <h3 className="font-display text-2xl md:text-3xl">THE COLLECTIONS</h3>
            </div>
            <button onClick={() => navigate('shop')} className="text-[11px] uppercase tracking-[0.15em] border-b border-black pb-0.5 hover:opacity-70 transition-opacity">
              View All
            </button>
          </div>
        </RevealOnScroll>
        <div className="grid grid-cols-2 gap-4 md:gap-5">
          {COLLECTIONS.map((col, i) => (
            <RevealOnScroll key={col.title} delay={i * 80}>
              <div className="group relative overflow-hidden aspect-[3/4] cursor-pointer">
                <img
                  src={col.img}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 lg:p-8">
                  <h4 className="text-white font-display text-lg md:text-2xl lg:text-3xl mb-1">{col.title}</h4>
                  {col.desc && <p className="text-white/70 text-xs md:text-sm">{col.desc}</p>}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-white text-black text-[10px] md:text-[11px] uppercase tracking-[0.2em] px-6 py-3 font-medium">
                    Shop Now
                  </span>
                </div>
                <button onClick={() => navigate('shop', col.params)} className="absolute inset-0" aria-label={`Shop ${col.title}`} />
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