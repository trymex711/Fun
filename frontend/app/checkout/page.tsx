'use client';

import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/useCartStore';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const orderRes = await api.post('/orders', {
        items: items.map(item => ({ productId: item.id, quantity: item.quantity })),
      });
      const orderId = orderRes.data.id;

      const paymentRes = await api.post(`/payments/create/${orderId}`);

      clearCart();
      if (paymentRes.data.paymentUrl) {
        window.location.href = paymentRes.data.paymentUrl;
      } else {
        router.push(`/profile/orders/${orderId}`);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  if (items.length === 0) {
    router.push('/products');
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <form onSubmit={handleCheckout} className="bg-white p-8 rounded-xl border shadow-sm">
        <h2 className="text-xl font-semibold mb-6">Payment Method</h2>
        <div className="p-4 border-2 border-indigo-600 rounded-lg bg-indigo-50 flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="h-4 w-4 rounded-full bg-indigo-600 ring-4 ring-indigo-100" />
            <span className="font-medium">Cryptocurrency (BTC, ETH, LTC, USDT)</span>
          </div>
          <img src="https://nowpayments.io/images/logo.svg" alt="NOWPayments" className="h-6" />
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex justify-between text-lg">
            <span>Amount to Pay</span>
            <span className="font-bold font-mono text-2xl">${total().toFixed(2)}</span>
          </div>
          <p className="text-sm text-gray-500 italic">
            * You will be redirected to our secure payment gateway to complete the transaction.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-md mb-6 border border-red-100">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-indigo-700 disabled:bg-gray-400 transition-colors flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <span>Pay Now</span>
          )}
        </button>
      </form>
    </div>
  );
}
