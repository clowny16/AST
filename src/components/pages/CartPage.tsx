'use client';

import { Minus, Plus, X, ShoppingBag, Tag, Truck, Shield } from 'lucide-react';
import { useNavigationStore } from '@/stores/navigation';
import { useCartStore } from '@/stores/cart';
import { useState } from 'react';

export function CartPage() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
  const navigate = useNavigationStore((s) => s.navigate);
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = getTotal();
  const shipping = subtotal >= 250 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCoupon = () => {
    if (coupon.trim()) setCouponApplied(true);
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-4">
        <ShoppingBag className="w-16 h-16 text-[#c4c7c7] mb-6" />
        <h2 className="font-display text-2xl mb-3">YOUR CART IS EMPTY</h2>
        <p className="text-sm text-[#5e5e5d] mb-8">Looks like you haven&apos;t added anything yet.</p>
        <button onClick={() => navigate('shop')} className="bg-black text-white px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-16 max-w-[1440px] mx-auto py-8">
      <h1 className="font-display text-3xl mb-2">SHOPPING BAG</h1>
      <p className="text-sm text-[#5e5e5d] mb-8">{items.length} item{items.length !== 1 ? 's' : ''}</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.id + item.size} className="flex gap-4 pb-6 border-b border-[#c4c7c7]/30">
              <div className="w-24 h-32 bg-[#e9e8e7] flex-shrink-0 overflow-hidden relative">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                <div className="hidden w-full h-full product-img-placeholder items-center justify-center absolute inset-0">
                  <ShoppingBag className="w-8 h-8 text-[#858383]" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-sm font-medium mb-1">{item.title}</h3>
                    <p className="text-xs text-[#5e5e5d]">Size: {item.size}</p>
                  </div>
                  <button onClick={() => removeItem(item.id, item.size)} className="text-[#5e5e5d] hover:text-black"><X size={16} /></button>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-[#c4c7c7]">
                    <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} className="px-2 py-1 hover:bg-[#f5f3f3]"><Minus size={12} /></button>
                    <span className="px-3 text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="px-2 py-1 hover:bg-[#f5f3f3]"><Plus size={12} /></button>
                  </div>
                  <span className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}

          <button onClick={() => navigate('shop')} className="text-[11px] uppercase tracking-wider text-[#5e5e5d] hover:text-black underline">
            Continue Shopping
          </button>
        </div>

        {/* Order Summary */}
        <div className="bg-[#f5f3f3] p-6 h-fit lg:sticky lg:top-40">
          <h3 className="text-[11px] uppercase tracking-wider font-semibold mb-6">ORDER SUMMARY</h3>

          {/* Coupon */}
          <div className="flex gap-2 mb-6">
            <div className="relative flex-1">
              <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5e5e5d]" />
              <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="w-full pl-9 pr-3 py-2 text-sm border border-[#c4c7c7] outline-none bg-white" />
            </div>
            <button onClick={handleCoupon} className="px-4 py-2 text-[11px] uppercase tracking-wider border border-black hover:bg-black hover:text-white transition-all">
              Apply
            </button>
          </div>
          {couponApplied && <p className="text-xs text-brand-gold mb-4">Coupon &quot;{coupon}&quot; applied!</p>}

          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-[#5e5e5d]">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#5e5e5d]">Shipping</span>
              <span>{shipping === 0 ? <span className="text-brand-gold">FREE</span> : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="border-t border-[#c4c7c7] pt-3 flex justify-between font-semibold">
              <span>Estimated Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {subtotal < 250 && (
            <p className="text-xs text-[#5e5e5d] mb-4 text-center">Add ${(250 - subtotal).toFixed(2)} more for free shipping</p>
          )}

          <button onClick={() => navigate('checkout')} className="w-full py-4 bg-black text-white text-[11px] uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors mb-4">
            Proceed to Checkout
          </button>

          <div className="flex justify-center gap-4 text-[10px] text-[#5e5e5d]">
            <span className="flex items-center gap-1"><Truck size={12} /> Free Shipping</span>
            <span className="flex items-center gap-1"><Shield size={12} /> Secure Payment</span>
          </div>
        </div>
      </div>
    </div>
  );
}