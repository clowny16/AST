'use client';

import { useState } from 'react';
import { useNavigationStore } from '@/stores/navigation';
import { useCartStore } from '@/stores/cart';
import { CheckCircle, ShoppingBag } from 'lucide-react';

export function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore();
  const navigate = useNavigationStore((s) => s.navigate);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', state: '', zip: '', country: 'US', card: '', expiry: '', cvv: '', shippingMethod: 'standard' });

  const subtotal = getTotal();
  const shipping = form.shippingMethod === 'express' ? 15 : (subtotal >= 250 ? 0 : 0);
  const total = subtotal + shipping;

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
        <CheckCircle className="w-20 h-20 text-brand-gold mb-6" />
        <h2 className="font-display text-3xl mb-3">ORDER PLACED</h2>
        <p className="text-sm text-[#5e5e5d] mb-2 max-w-md">Thank you for your order! You will receive a confirmation email shortly with your order details and tracking information.</p>
        <p className="text-xs text-[#5e5e5d] mb-8">Order #AEST-{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
        <button onClick={() => navigate('home')} className="bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">
          Continue Shopping
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-4">
        <ShoppingBag className="w-16 h-16 text-[#c4c7c7] mb-6" />
        <h2 className="font-display text-2xl mb-3">YOUR CART IS EMPTY</h2>
        <button onClick={() => navigate('shop')} className="mt-4 bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em]">
          Shop Now
        </button>
      </div>
    );
  }

  const inputClass = 'w-full px-3 py-3 text-sm border border-[#c4c7c7] outline-none focus:border-black transition-colors bg-white';
  const labelClass = 'text-[11px] uppercase tracking-wider text-[#5e5e5d] block mb-1.5';

  return (
    <div className="px-4 md:px-16 max-w-[1440px] mx-auto py-8">
      <h1 className="font-display text-3xl mb-8">CHECKOUT</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
          <div className="lg:col-span-2 space-y-10">
            {/* Shipping Info */}
            <div>
              <h3 className="text-[11px] uppercase tracking-wider font-semibold mb-4 pb-2 border-b border-black">Shipping Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div><label className={labelClass}>Full Name</label><input required value={form.name} onChange={(e) => update('name', e.target.value)} className={inputClass} /></div>
                <div><label className={labelClass}>Email</label><input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className={inputClass} /></div>
                <div className="md:col-span-2"><label className={labelClass}>Address</label><input required value={form.address} onChange={(e) => update('address', e.target.value)} className={inputClass} /></div>
                <div><label className={labelClass}>City</label><input required value={form.city} onChange={(e) => update('city', e.target.value)} className={inputClass} /></div>
                <div><label className={labelClass}>State</label><input value={form.state} onChange={(e) => update('state', e.target.value)} className={inputClass} /></div>
                <div><label className={labelClass}>ZIP Code</label><input required value={form.zip} onChange={(e) => update('zip', e.target.value)} className={inputClass} /></div>
                <div><label className={labelClass}>Country</label>
                  <select value={form.country} onChange={(e) => update('country', e.target.value)} className={inputClass}>
                    <option value="US">United States</option><option value="UK">United Kingdom</option><option value="CA">Canada</option><option value="AU">Australia</option><option value="DE">Germany</option><option value="FR">France</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div>
              <h3 className="text-[11px] uppercase tracking-wider font-semibold mb-4 pb-2 border-b border-black">Shipping Method</h3>
              <div className="space-y-3 mt-4">
                {[
                  { value: 'standard', label: 'Standard Shipping', desc: '5-7 business days', price: subtotal >= 250 ? 'FREE' : '$0.00' },
                  { value: 'express', label: 'Express Shipping', desc: '2-3 business days', price: '$15.00' },
                ].map((m) => (
                  <label key={m.value} className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${form.shippingMethod === m.value ? 'border-black bg-[#f5f3f3]' : 'border-[#c4c7c7]'}`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" value={m.value} checked={form.shippingMethod === m.value} onChange={(e) => update('shippingMethod', e.target.value)} className="accent-black" />
                      <div>
                        <p className="text-sm font-medium">{m.label}</p>
                        <p className="text-xs text-[#5e5e5d]">{m.desc}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">{m.price}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment */}
            <div>
              <h3 className="text-[11px] uppercase tracking-wider font-semibold mb-4 pb-2 border-b border-black">Payment Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="md:col-span-3"><label className={labelClass}>Card Number</label><input placeholder="1234 5678 9012 3456" value={form.card} onChange={(e) => update('card', e.target.value)} className={inputClass} /></div>
                <div><label className={labelClass}>Expiry</label><input placeholder="MM/YY" value={form.expiry} onChange={(e) => update('expiry', e.target.value)} className={inputClass} /></div>
                <div><label className={labelClass}>CVV</label><input placeholder="123" value={form.cvv} onChange={(e) => update('cvv', e.target.value)} className={inputClass} /></div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-[#f5f3f3] p-6 h-fit lg:sticky lg:top-40">
            <h3 className="text-[11px] uppercase tracking-wider font-semibold mb-4">YOUR ORDER</h3>
            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto custom-scrollbar">
              {items.map((item) => (
                <div key={item.id + item.size} className="flex justify-between text-sm">
                  <span className="text-[#5e5e5d] truncate mr-2">{item.title} ({item.size}) x{item.quantity}</span>
                  <span className="whitespace-nowrap">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 pt-4 border-t border-[#c4c7c7]">
              <div className="flex justify-between text-sm"><span className="text-[#5e5e5d]">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-[#5e5e5d]">Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between font-semibold text-lg pt-2 border-t border-[#c4c7c7]"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
            <button type="submit" className="w-full py-4 bg-black text-white text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors mt-6">
              Place Order
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}