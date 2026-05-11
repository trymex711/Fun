'use client';

import { useCartStore } from '@/store/useCartStore';
import { Trash2, Plus, Minus, CreditCard } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeItem, total } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-8">Add some products to get started.</p>
        <Link href="/products" className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700">
          Shop Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg border flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-400">
                  IMG
                </div>
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-gray-500 text-sm">${item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="flex items-center border rounded-md">
                  <button className="p-1 hover:bg-gray-50"><Minus className="h-4 w-4" /></button>
                  <span className="px-3 font-medium">{item.quantity}</span>
                  <button className="p-1 hover:bg-gray-50"><Plus className="h-4 w-4" /></button>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-600">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-lg border h-fit">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">${total().toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t pt-4">
              <span className="text-lg font-bold">Total</span>
              <span className="text-lg font-bold">${total().toFixed(2)}</span>
            </div>
          </div>
          <Link href="/checkout" className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 flex items-center justify-center space-x-2 font-bold transition-colors">
            <CreditCard className="h-5 w-5" />
            <span>Proceed to Checkout</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
