'use client';

import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import { useNavigationStore } from '@/stores/navigation';

const stats = [
  { number: '2024', label: 'Established' },
  { number: '50+', label: 'Products' },
  { number: '10K+', label: 'Customers' },
  { number: '30+', label: 'Countries' },
];

const team = [
  { name: 'Isabelle Laurent', role: 'Founder & Creative Director' },
  { name: 'Marcus Chen', role: 'Head of Design' },
  { name: 'Sophia Williams', role: 'Operations Director' },
];

export function AboutPage() {
  const navigate = useNavigationStore((s) => s.navigate);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-64 md:h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/site/heading-about.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <RevealOnScroll>
          <div className="relative z-10 text-center text-white">
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-3">Our Story</p>
            <h1 className="font-display text-4xl md:text-6xl">AESTHETE</h1>
          </div>
        </RevealOnScroll>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 px-4 md:px-16 max-w-3xl mx-auto">
        <RevealOnScroll>
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-4">The Beginning</p>
          <h2 className="font-display text-2xl md:text-3xl mb-6">CURATED FOR THE MODERN WARDROBE</h2>
          <div className="space-y-4 text-[#5e5e5d] leading-relaxed">
            <p>AESTHETE was born from a simple belief: that truly great clothing doesn&apos;t need to shout. Founded in 2024, we set out to create a collection of essentials that speak through quality, not volume.</p>
            <p>Our journey began in a small atelier in Lisbon, where our founder Isabelle Laurent spent years studying textile craftsmanship across Europe and Asia. She envisioned a brand that would bridge the gap between high fashion and everyday wear.</p>
            <p>Every piece in our collection is designed to be timeless — crafted from premium materials sourced from heritage mills, produced in limited quantities, and built to last. We believe in slow fashion, where each garment tells a story of intention and care.</p>
          </div>
        </RevealOnScroll>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-[#f5f3f3]">
        <div className="px-4 md:px-16 max-w-[1440px] mx-auto">
          <RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              <div>
                <h3 className="font-display text-2xl mb-4">Our Mission</h3>
                <p className="text-[#5e5e5d] leading-relaxed">To curate a collection of timeless essentials that empower individuals to express their personal style with confidence and authenticity.</p>
              </div>
              <div>
                <h3 className="font-display text-2xl mb-4">Our Vision</h3>
                <p className="text-[#5e5e5d] leading-relaxed">To redefine modern luxury as something accessible, sustainable, and deeply personal — where quality always comes before quantity.</p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 px-4 md:px-16">
        <RevealOnScroll>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-[1440px] mx-auto">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-4xl md:text-5xl text-black mb-2">{s.number}</p>
                <p className="text-[11px] uppercase tracking-wider text-[#5e5e5d]">{s.label}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-[#f5f3f3]">
        <div className="px-4 md:px-16 max-w-[1440px] mx-auto">
          <RevealOnScroll>
            <h3 className="font-display text-2xl text-center mb-12">MEET THE TEAM</h3>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {team.map((t, i) => (
              <RevealOnScroll key={t.name} delay={i * 100}>
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full bg-[#e9e8e7] mx-auto mb-4 flex items-center justify-center text-3xl font-display text-[#5e5e5d]">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <h4 className="text-sm font-medium">{t.name}</h4>
                  <p className="text-xs text-[#5e5e5d] mt-1">{t.role}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 text-center px-4">
        <RevealOnScroll>
          <h3 className="font-display text-2xl md:text-3xl mb-4">DISCOVER THE COLLECTION</h3>
          <p className="text-sm text-[#5e5e5d] mb-8">Explore our curated selection of timeless essentials.</p>
          <button onClick={() => navigate('shop')} className="bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">
            Shop Now
          </button>
        </RevealOnScroll>
      </section>
    </div>
  );
}