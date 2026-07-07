'use client';

import { useNavigationStore, type PageRoute } from '@/stores/navigation';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { HomePage } from '@/components/pages/HomePage';
import { ShopPage } from '@/components/pages/ShopPage';
import { ProductDetailPage } from '@/components/pages/ProductDetailPage';
import { CartPage } from '@/components/pages/CartPage';
import { CheckoutPage } from '@/components/pages/CheckoutPage';
import { AccountPage } from '@/components/pages/AccountPage';
import { WishlistPage } from '@/components/pages/WishlistPage';
import { SearchPage } from '@/components/pages/SearchPage';
import { AboutPage } from '@/components/pages/AboutPage';
import { ContactPage } from '@/components/pages/ContactPage';
import { FAQPage } from '@/components/pages/FAQPage';
import { PolicyPage } from '@/components/pages/PolicyPage';
import { NotFoundPage } from '@/components/pages/NotFoundPage';

function PageRouter() {
  const currentPage = useNavigationStore((s) => s.currentPage);
  const pageParams = useNavigationStore((s) => s.pageParams);

  switch (currentPage) {
    case 'home':
      return <HomePage />;
    case 'shop':
      return <ShopPage />;
    case 'product':
      return <ProductDetailPage />;
    case 'cart':
      return <CartPage />;
    case 'checkout':
      return <CheckoutPage />;
    case 'account':
      return <AccountPage />;
    case 'wishlist':
      return <WishlistPage />;
    case 'search':
      return <SearchPage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'faq':
      return <FAQPage />;
    case 'privacy':
      return <PolicyPage policyType="privacy" />;
    case 'terms':
      return <PolicyPage policyType="terms" />;
    case 'shipping':
      return <PolicyPage policyType="shipping" />;
    case 'returns':
      return <PolicyPage policyType="returns" />;
    case 'payment':
      return <PolicyPage policyType="payment" />;
    case 'not-found':
      return <NotFoundPage />;
    default:
      return <HomePage />;
  }
}

export default function AppPage() {
  return (
    <div className="min-h-screen flex flex-col font-body">
      <AnnouncementBar />
      <Header />
      <SearchOverlay />
      <main className="flex-1 pt-24">
        <PageRouter />
      </main>
      <Footer />
    </div>
  );
}