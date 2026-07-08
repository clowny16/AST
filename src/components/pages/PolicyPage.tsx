'use client';

import { RevealOnScroll } from '@/components/shared/RevealOnScroll';

const policies: Record<string, { title: string; sections: { heading: string; content: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { heading: 'Introduction', content: 'At AESTHETE, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.' },
      { heading: 'Information We Collect', content: 'We collect personal information that you voluntarily provide when registering, placing an order, subscribing to our newsletter, or contacting us. This includes your name, email address, phone number, shipping/billing address, and payment information.' },
      { heading: 'How We Use Your Information', content: 'We use your information to process orders, provide customer support, send order updates, personalize your shopping experience, and send marketing communications (with your consent). We never sell your personal information to third parties.' },
      { heading: 'Cookies', content: 'We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and understand shopping preferences. You can manage cookie preferences through your browser settings.' },
      { heading: 'Data Security', content: 'We implement industry-standard security measures including SSL encryption, secure payment processing, and regular security audits to protect your personal information.' },
      { heading: 'Your Rights', content: 'You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time by clicking the unsubscribe link in our emails.' },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      { heading: 'Introduction', content: 'These Terms & Conditions govern your use of the AESTHETE website and your purchase of products. By accessing our website and placing orders, you agree to these terms.' },
      { heading: 'Orders', content: 'All orders are subject to availability. We reserve the right to refuse or cancel any order for any reason, including pricing errors, inventory issues, or suspected fraud.' },
      { heading: 'Pricing', content: 'All prices are displayed in USD and are subject to change without notice. Prices do not include applicable taxes and shipping charges, which are calculated at checkout.' },
      { heading: 'Intellectual Property', content: 'All content on this website, including text, graphics, logos, and images, is the property of AESTHETE and is protected by intellectual property laws. You may not reproduce or distribute any content without our written permission.' },
      { heading: 'Limitation of Liability', content: 'AESTHETE shall not be liable for any indirect, incidental, or consequential damages arising from your use of our website or products. Our total liability shall not exceed the purchase price of the product in question.' },
      { heading: 'Governing Law', content: 'These terms are governed by the laws of the State of New York. Any disputes shall be resolved in the courts of New York County.' },
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    sections: [
      { heading: 'Shipping Locations', content: 'We currently ship to over 30 countries worldwide. For a complete list of shipping destinations, please refer to the shipping calculator at checkout.' },
      { heading: 'Processing Time', content: 'Orders are processed within 1-2 business days. During peak seasons (holidays, sale events), processing may take up to 3 business days.' },
      { heading: 'Shipping Methods', content: 'Standard Shipping: 5-7 business days (Free on orders over $250). Express Shipping: 2-3 business days ($15 flat rate). International Shipping: 7-14 business days (rates calculated at checkout).' },
      { heading: 'Tracking Information', content: 'Once your order ships, you will receive a confirmation email with a tracking number. You can track your package on the carrier\'s website.' },
      { heading: 'Shipping Delays', content: 'We are not responsible for delays caused by customs, weather, or carrier issues. International orders may be subject to customs duties and import taxes, which are the responsibility of the recipient.' },
    ],
  },
  returns: {
    title: 'Return & Refund Policy',
    sections: [
      { heading: 'Return Eligibility', content: 'Items may be returned within 30 days of delivery. Items must be unworn, unwashed, and in their original condition with all tags attached. Sale items are eligible for exchange or store credit only.' },
      { heading: 'Non-Returnable Items', content: 'The following items cannot be returned: intimates, swimwear, personalized items, and items marked as final sale.' },
      { heading: 'Return Process', content: 'To initiate a return, contact our support team at hello@aesthete.com with your order number. We will provide a prepaid return label within 24 hours.' },
      { heading: 'Refund Timeline', content: 'Refunds are processed within 5-7 business days after we receive and inspect your return. The refund will be credited to your original payment method.' },
      { heading: 'Exchanges', content: 'To exchange an item, please place a new order for the desired item and return the original item using our standard return process. We do not offer direct exchanges.' },
    ],
  },
  payment: {
    title: 'Payment Methods',
    sections: [
      { heading: 'Accepted Payment Methods', content: 'We accept Visa, Mastercard, American Express, PayPal, Apple Pay, and Google Pay. All payments are processed securely through our encrypted payment gateway.' },
      { heading: 'Payment Security', content: 'All transactions are protected by industry-standard SSL encryption. We never store your full credit card number on our servers. Your payment information is tokenized and processed by our PCI-compliant payment provider.' },
      { heading: 'Currency', content: 'All prices on our website are displayed in US Dollars (USD). For international orders, your bank may charge a foreign transaction fee, which is beyond our control.' },
      { heading: 'Billing', content: 'Your credit card will be charged at the time your order is placed. If an item is out of stock, we will notify you and issue a full refund.' },
      { heading: 'Gift Cards', content: 'Gift cards are available in denominations of $50, $100, $250, and $500. Gift cards never expire and can be used on any product on our website.' },
    ],
  },
};

export function PolicyPage({ policyType }: { policyType: string }) {
  const policy = policies[policyType];
  if (!policy) return null;

  return (
    <div>
      <section className="relative h-48 md:h-64 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/site/heading-about.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <h1 className="relative z-10 font-display text-3xl md:text-5xl text-white">{policy.title}</h1>
      </section>

      <div className="px-4 md:px-16 max-w-3xl mx-auto py-16">
        <p className="text-xs text-[#5e5e5d] mb-8">Last updated: December 2024</p>
        <div className="space-y-8">
          {policy.sections.map((section, i) => (
            <RevealOnScroll key={i}>
              <div>
                <h2 className="text-lg font-medium mb-3">{section.heading}</h2>
                <p className="text-sm text-[#5e5e5d] leading-relaxed">{section.content}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}