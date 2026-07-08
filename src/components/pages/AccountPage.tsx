'use client';

import { useNavigationStore } from '@/stores/navigation';
import { Package, Heart, MapPin, Settings, LogOut } from 'lucide-react';

const orders = [
  { id: 'AEST-8K2M1X', date: 'Dec 15, 2024', total: '$345.00', status: 'Delivered' },
  { id: 'AEST-3N7P9Q', date: 'Nov 28, 2024', total: '$189.98', status: 'Shipped' },
  { id: 'AEST-5R4T2W', date: 'Oct 10, 2024', total: '$429.97', status: 'Delivered' },
];

export function AccountPage() {
  const navigate = useNavigationStore((s) => s.navigate);

  return (
    <div className="px-4 md:px-16 max-w-[1440px] mx-auto py-8">
      <h1 className="font-display text-3xl mb-2">MY ACCOUNT</h1>
      <p className="text-sm text-[#5e5e5d] mb-8">Welcome back to AESTHETE</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="space-y-1">
          {[
            { icon: <Package size={16} />, label: 'Order History', active: true },
            { icon: <Heart size={16} />, label: 'Wishlist', onClick: () => navigate('wishlist') },
            { icon: <MapPin size={16} />, label: 'Addresses' },
            { icon: <Settings size={16} />, label: 'Settings' },
            { icon: <LogOut size={16} />, label: 'Sign Out' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors text-left ${
                item.active ? 'bg-[#f5f3f3] text-black font-medium' : 'text-[#5e5e5d] hover:text-black hover:bg-[#f5f3f3]'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Profile */}
          <div className="mb-8">
            <h3 className="text-[11px] uppercase tracking-wider font-semibold mb-4 pb-2 border-b border-black">Profile Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#5e5e5d] block mb-1.5">Full Name</label>
                <input defaultValue="Jane Doe" className="w-full px-3 py-3 text-sm border border-[#c4c7c7] outline-none focus:border-black bg-white" />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#5e5e5d] block mb-1.5">Email</label>
                <input defaultValue="jane@example.com" className="w-full px-3 py-3 text-sm border border-[#c4c7c7] outline-none focus:border-black bg-white" />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#5e5e5d] block mb-1.5">Phone</label>
                <input defaultValue="+1 (555) 123-4567" className="w-full px-3 py-3 text-sm border border-[#c4c7c7] outline-none focus:border-black bg-white" />
              </div>
              <div className="flex items-end">
                <button className="px-6 py-3 bg-black text-white text-[11px] uppercase tracking-wider hover:bg-gray-800 transition-colors">Save Changes</button>
              </div>
            </div>
          </div>

          {/* Orders */}
          <div>
            <h3 className="text-[11px] uppercase tracking-wider font-semibold mb-4 pb-2 border-b border-black">Order History</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#c4c7c7] text-[11px] uppercase tracking-wider text-[#5e5e5d]">
                    <th className="text-left py-3 font-medium">Order</th>
                    <th className="text-left py-3 font-medium">Date</th>
                    <th className="text-left py-3 font-medium">Total</th>
                    <th className="text-left py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-[#c4c7c7]/30 hover:bg-[#f5f3f3]">
                      <td className="py-3 font-medium">{o.id}</td>
                      <td className="py-3 text-[#5e5e5d]">{o.date}</td>
                      <td className="py-3">{o.total}</td>
                      <td className="py-3">
                        <span className={`text-[10px] uppercase tracking-wider px-2 py-1 ${o.status === 'Delivered' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'}`}>
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}