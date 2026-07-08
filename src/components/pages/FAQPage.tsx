'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import { useNavigationStore } from '@/stores/navigation';

const faqData: Record<string, { q: string; a: string }[]> = {
  'Orders': [
    { q: 'How do I place an order?', a: 'Browse our collection, select your items, choose your size, and add to cart. Proceed to checkout where you can enter your shipping and payment details to complete your purchase.' },
    { q: 'Can I modify or cancel my order?', a: 'Orders can be modified or cancelled within 1 hour of placement. Please contact our support team immediately at hello@aesthete.com if you need to make changes.' },
    { q: 'How do I track my order?', a: 'Once your order ships, you will receive a confirmation email with a tracking number. You can use this number to track your package on the carrier\'s website.' },
    { q: 'Do you offer gift wrapping?', a: 'Yes! We offer complimentary gift wrapping on all orders. Simply select the gift wrap option during checkout.' },
  ],
  'Shipping': [
    { q: 'What are the shipping options?', a: 'Standard shipping (5-7 business days) is free on orders over $250. Express shipping (2-3 business days) is available for a flat rate of $15.' },
    { q: 'Do you ship internationally?', a: 'Yes, we ship to over 30 countries. International shipping typically takes 7-14 business days. Rates are calculated at checkout.' },
    { q: 'How long does processing take?', a: 'Orders are processed within 1-2 business days. You will receive a shipping confirmation email once your order has been dispatched.' },
  ],
  'Returns': [
    { q: 'What is your return policy?', a: 'We offer 30-day complimentary returns for all unworn items with original tags attached. Items must be in their original condition.' },
    { q: 'How do I initiate a return?', a: 'Contact our support team with your order number. We will provide a prepaid return label and instructions for sending your items back.' },
    { q: 'When will I receive my refund?', a: 'Refunds are processed within 5-7 business days after we receive and inspect your returned items. The refund will be applied to your original payment method.' },
  ],
  'Payments': [
    { q: 'What payment methods do you accept?', a: 'We accept Visa, Mastercard, American Express, PayPal, and Apple Pay. All transactions are secured with SSL encryption.' },
    { q: 'Is my payment information secure?', a: 'Absolutely. We use industry-standard SSL encryption and never store your full credit card details on our servers.' },
    { q: 'Do you offer installment payments?', a: 'Currently, we do not offer installment payments. We accept full payment at the time of purchase.' },
  ],
};

export function FAQPage() {
  const navigate = useNavigationStore((s) => s.navigate);
  const [search, setSearch] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);

  const filteredFaq: Record<string, { q: string; a: string }[]> = {};
  Object.entries(faqData).forEach(([category, items]) => {
    const filtered = search
      ? items.filter((item) => item.q.toLowerCase().includes(search.toLowerCase()) || item.a.toLowerCase().includes(search.toLowerCase()))
      : items;
    if (filtered.length > 0) filteredFaq[category] = filtered;
  });

  return (
    <div>
      <section className="relative h-48 md:h-64 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/site/heading-about.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <RevealOnScroll><h1 className="relative z-10 font-display text-4xl md:text-5xl text-white">FAQ</h1></RevealOnScroll>
      </section>

      <div className="px-4 md:px-16 max-w-3xl mx-auto py-16">
        {/* Search */}
        <RevealOnScroll>
          <div className="relative mb-12">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5e5e5d]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search frequently asked questions..."
              className="w-full pl-10 pr-4 py-4 text-sm border border-[#c4c7c7] outline-none focus:border-black transition-colors bg-white"
            />
          </div>
        </RevealOnScroll>

        {/* FAQ Sections */}
        {Object.entries(filteredFaq).map(([category, items]) => (
          <RevealOnScroll key={category}>
            <div className="mb-8">
              <h3 className="text-[11px] uppercase tracking-wider font-semibold mb-4 pb-2 border-b border-black">{category}</h3>
              <Accordion type="multiple" value={openItems} onValueChange={setOpenItems}>
                {items.map((item, i) => (
                  <AccordionItem key={i} value={`${category}-${i}`}>
                    <AccordionTrigger className="text-sm text-left hover:no-underline">{item.q}</AccordionTrigger>
                    <AccordionContent className="text-sm text-[#5e5e5d] leading-relaxed">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </RevealOnScroll>
        ))}

        {Object.keys(filteredFaq).length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#5e5e5d]">No matching questions found.</p>
          </div>
        )}

        {/* CTA */}
        <RevealOnScroll>
          <div className="mt-12 pt-8 border-t border-[#c4c7c7] text-center">
            <p className="text-sm text-[#5e5e5d] mb-4">Still have questions?</p>
            <button onClick={() => navigate('contact')} className="bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">
              Contact Support
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}