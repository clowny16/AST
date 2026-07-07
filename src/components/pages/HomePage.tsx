'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
import { useCartStore } from '@/stores/cart';
import { useWishlistStore } from '@/stores/wishlist';
import { ProductCard, type ProductData } from '@/components/shared/ProductCard';
import { StarRating } from '@/components/shared/StarRating';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';

const HERO_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIwM6NbEgsybFN1iU_rxazrs4cKOKTA2Sduah0vQkiliGnrLqJj06OE1SoLx2g_tACpiVsyEanWBftPm_KVfZE6k5-YvB26MDT5geBy1qc4V9DW-MOFNhhKExcE3vthJkkfa5yMz4uf5Z-oHZBG_QEPyHLg2-zEpxY_cKTXv9v1egxRx4RGUMc0P4Ao6Kbm2YZF2Ln1Obqke4zCfXWFT1lwFzg4_MEsG-Pwli3aje8aH54FQMzKBDVzw';
const WOMEN_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuK0uE59rOKnqv9UOlKpGkcT_9rsu_gyWiF6yDYpcflf23mJ5rKaZ6iJKbLyzMoEOrASK9OWkKiwwECv9dCjlkwxHCPBg8KE0QegAZIKunIdHfubaSFXlwWRRuYc4y9BSKSPM01ZM39HDx3j263YVzpeOvXij2uVjBI5YZnG14SzbrDVE4BgUV2xM1wd4c0AMuqE6LmORNEvZMv5xQYbnqo83wVcze1LfTm06VQRJAdbJhNtmSFJZYEg';
const MEN_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNZGGHlj0rHhRtCDP0lV7yBhoIvPavLQ1qfnMEh3wWJwcn1-WezC1ZIK1Cs-C5Pg0MQjoGHrVhPKDPGKqDq7t4PDNASrrpmtEBGz6-dDuh1YI_uciVaObps7bBCFg48vjoxsp6JbkHprK04Pa48c6OQ9QoZkEYSvrYOYr7la8t9hYT5v9FiwxmyGlbtnZ7DUBaWLXBxAiyt6AshBMTyWRhFs_GLCt_Eu74k6byFLqYLoEwSc4RcL7EOQ';
const NEWARR_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBq9mohLPz5UeE7Bp7FhSxM5JwoWP9iSrltVt4E8j1_VUSwuGsMYU454IumwM0ddfEMJ5npBJEt-RfN8FiwylhCW_-4nmJ1yK9dLmTPHkZKcn3TLc2H83YRcoMo_S3vViLVdtGOZJrRoiGjKdZpTQeOgW-FZwy6IfFYXaoMA7BigbcRwDqX53IaSoBGoAqHqMi85VuXYKtJT0IVRFR5mX7uy9vOqjuddnFeVfeWQUfx0y2L136-FXhRYA';
const WINTER_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJVhoKO_jqqCwU6nlVd8psKeougLrQNiwHHFgMrWSUWyYw821GCNaxHeT0QqWEHPaWNKm1qvr9niWAH6UrhL7vzNUk8CfPJIfFv3UBEcUd9gDmw9kBbGX7BkZbwecv7u15ClFQ7jmlW0U8hN8_3Pk44VnVoVsJBLokQJ80sduqEUFbi_SFSnjQff-BTIPqD__e583WWDhx65oC9E3-NqTbeTMCpRxH0xZSQD9BIIbf6ubqzU4030ACAg';

const INSTA_IMGS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuACvb5ZgsRqoi77pTJ8rVObrUHE-1UyR_IJoZb5za1pvetYVz7Kk1EHepqd9Wh5RAkRd189Rq7IOqHHeQo9jogAJGIqVPVn99ilqfRb_c2GMFR3XgFnBGY69dLIC5pMV5U2ErqaVaf9Ooec-oZf_2h72FPe41rTmpw0nCWr6z5CaYuG90UldDavJB8M48vMafPabUrWOzAEczlRDqc_keV_UYa6vYhB57xdzggiXQhOxLIYLgVEQuMlKw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAIxOTFUEHJa1HHjzLGuFGrngzLGadnSwP4KmH31yaIu_Gct_f3iAZyxudoDQpaBthtNhxHJJb-x0Mtv7f0su9h1mErT89BY2L_LJldOdIVWltp-o-BG3BUpj-N5dDOlptqlviuBQ9yhtKNnW3RYaAycxy2kDt3q3_aeWXbpmW3EPYa_QuaDRKxsUHjLiHxtrBVReKxXhAz47ByHKz1f_Vz_9We8zSTtf-i6Xiv2zetKUZJfqAVdKCgOw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC-1fgjpFmrMPu-WKOwVFjl9GCQTCuXYl5Ocq9oPoi-eaOxt-xXCfiw_pxnHg93W_IIz1geqoBdaSaD5kE9nmgR-dLe6TUSKwChEhDM8v0dJUIrmRA4KP_E5dnaxsoLHGGH8tqChoT9lbKCAuDyW90jL7Y42kqB8T1BevNgP-NsieXKic1J3hnePNr7xCbjx6SRPzdNUdsI2-p8nbRaOzh-oksbRDYxU7mcrHRXXaYCwc3w_XTml4LJuQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCMV6yAO8bPtDunyS1Bylv1KOPuX8T3aCP6h9hNtntNwhuauFcO6Pd1nvN7kgqA0iLbOpzYPtGf6lHjOr0zejS1Qh5eczD4ifIrPEuzoVlb9_zwM-wdejBcrxETiVTStf8rzYM4OBcKGPgsbk-2kRsDAIQY2LcOl08yvtNdbFaiOPD6I85vyLd_axtaodHw3dZnIYEfLVaICbnA-dy2DiXhHxP3SU9oPelj0hm2Q-FFUoc8Kbv0cWDtig',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBpnFGAwckLzBO9vLGYJbKbeB2OA7AIeBQXv6NnotlcoaBtsd3sw_t4ACgvEjxvwVkvtriZyzbyhmY7S-eg5vCRiW_pMRY5gzKo1XLeykxQNVYNhpnQR0yBl1BMOsz-b6tP6Ie1eJIn1gRM3CoqW9HfOfYpxvZfvJ-np9mGD3bNxA4XChhXF1nDHQOpzuEWfoCqYB7GcrxR4Alyax9KI6dOFuo299Wwbzxx3Z9xbUDK8Ph9E4M_j7Wx3Q',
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

  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={HERO_IMG} alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/5" />
        </div>
        <div className="relative z-10 px-4 md:px-16 max-w-[1440px] mx-auto w-full">
          <div className="max-w-2xl">
            <RevealOnScroll>
              <p className="text-[11px] uppercase tracking-[0.3em] text-black mb-4">Established 2024</p>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <h2 className="font-display text-4xl md:text-[64px] leading-[1.1] tracking-tight text-black mb-4">
                THE ART OF <br /><span className="italic">ESSENTIALS</span>
              </h2>
            </RevealOnScroll>
            <RevealOnScroll delay={200}>
              <p className="text-base md:text-lg text-[#5e5e5d] mb-8 max-w-lg leading-relaxed">
                A curated collection of timeless silhouettes crafted for the modern wardrobe, where form meets function in every stitch.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={300}>
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={() => navigate('shop')} className="bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-all">
                  Shop Now
                </button>
                <button onClick={() => navigate('shop', { filter: 'new' })} className="border border-black text-black px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all">
                  Explore Collection
                </button>
              </div>
            </RevealOnScroll>
          </div>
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
            {featured.map((p) => (
              <RevealOnScroll key={p.id}>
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
              <button onClick={() => navigate('shop')} className="border border-black text-black px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all">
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
              ].map((item) => (
                <div key={item.title} className="text-center p-4">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h6 className="text-[11px] uppercase tracking-[0.15em] font-semibold mb-2">{item.title}</h6>
                  <p className="text-sm text-[#5e5e5d]">{item.desc}</p>
                </div>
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
                className="bg-white text-black px-12 py-5 text-[11px] uppercase tracking-widest hover:bg-brand-gold hover:text-white transition-all"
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
              <div className="p-6 md:p-8 bg-white border border-[#c4c7c7]/30 hover:shadow-lg transition-shadow h-full">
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
              <p className="text-brand-gold text-sm uppercase tracking-wider">Thank you for subscribing!</p>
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