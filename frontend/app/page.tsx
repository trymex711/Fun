import Link from 'next/link';
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-white border-b py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
            Secure Ecommerce with <span className="text-indigo-600">Crypto Payments</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            A modern storefront for digital and physical products. Pay with BTC, ETH, LTC, and more. Instant delivery and Telegram notifications.
          </p>
          <Link
            href="/products"
            className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition-colors inline-flex items-center space-x-2"
          >
            <span>Browse Shop</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto py-20 px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col items-center text-center">
          <div className="bg-indigo-100 p-4 rounded-full mb-6">
            <Zap className="h-8 w-8 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold mb-3">Instant Delivery</h3>
          <p className="text-gray-600">Digital products are delivered immediately after blockchain confirmation via email and Telegram.</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="bg-indigo-100 p-4 rounded-full mb-6">
            <ShieldCheck className="h-8 w-8 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold mb-3">Secure Payments</h3>
          <p className="text-gray-600">Non-custodial payment processing powered by leading crypto providers ensures your funds are safe.</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="bg-indigo-100 p-4 rounded-full mb-6">
            <Globe className="h-8 w-8 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold mb-3">Global Access</h3>
          <p className="text-gray-600">Shop from anywhere in the world without traditional banking restrictions.</p>
        </div>
      </section>
    </div>
  );
}
