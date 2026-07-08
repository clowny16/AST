'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    setSent(true);
  };

  const inputClass = 'w-full px-3 py-3 text-sm border border-[#c4c7c7] outline-none focus:border-black transition-colors bg-white';
  const labelClass = 'text-[11px] uppercase tracking-wider text-[#5e5e5d] block mb-1.5';

  return (
    <div>
      <section className="relative h-48 md:h-64 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/site/heading-contact.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <RevealOnScroll>
          <h1 className="relative z-10 font-display text-4xl md:text-5xl text-white">CONTACT US</h1>
        </RevealOnScroll>
      </section>

      <div className="px-4 md:px-16 max-w-[1440px] mx-auto py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <RevealOnScroll>
            {sent ? (
              <div className="text-center py-16">
                <Send className="w-12 h-12 text-brand-gold mx-auto mb-4" />
                <h3 className="font-display text-2xl mb-2">MESSAGE SENT</h3>
                <p className="text-sm text-[#5e5e5d]">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="text-[11px] uppercase tracking-wider font-semibold mb-6 pb-2 border-b border-black">Send Us a Message</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div><label className={labelClass}>Name *</label><input required value={form.name} onChange={(e) => update('name', e.target.value)} className={inputClass} /></div>
                  <div><label className={labelClass}>Email *</label><input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className={inputClass} /></div>
                  <div className="md:col-span-2"><label className={labelClass}>Subject</label><input value={form.subject} onChange={(e) => update('subject', e.target.value)} className={inputClass} /></div>
                  <div className="md:col-span-2"><label className={labelClass}>Message *</label><textarea required rows={5} value={form.message} onChange={(e) => update('message', e.target.value)} className={inputClass + ' resize-none'} /></div>
                  <div className="md:col-span-2">
                    <button type="submit" className="bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            )}
          </RevealOnScroll>

          {/* Contact Info */}
          <RevealOnScroll delay={100}>
            <div className="space-y-8">
              {[
                { icon: <Mail size={20} />, title: 'Email', detail: 'hello@aesthete.com' },
                { icon: <Phone size={20} />, title: 'Phone', detail: '+1 (555) 987-6543' },
                { icon: <MapPin size={20} />, title: 'Address', detail: '123 Fashion Avenue, New York, NY 10001' },
                { icon: <Clock size={20} />, title: 'Business Hours', detail: 'Mon-Fri: 9AM-6PM EST\nSat: 10AM-4PM EST' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-12 h-12 bg-[#f5f3f3] flex items-center justify-center text-[#5e5e5d] flex-shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-[#5e5e5d] whitespace-pre-line">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-[#c4c7c7]/30">
              <h4 className="text-[11px] uppercase tracking-wider font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {['Instagram', 'Pinterest', 'LinkedIn', 'Twitter'].map((s) => (
                  <button key={s} className="px-4 py-2 border border-[#c4c7c7] text-[11px] uppercase tracking-wider hover:border-black hover:text-black text-[#5e5e5d] transition-colors">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  );
}