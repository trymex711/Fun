'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Package, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function ProfilePage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders')
      .then(res => setOrders(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PAID':
      case 'DELIVERED':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'PENDING':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'CANCELLED':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Package className="h-5 w-5 text-blue-500" />;
    }
  };

  if (loading) return <div className="p-12 text-center">Loading profile...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg border shadow-sm">
            <div className="h-20 w-20 bg-indigo-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold text-indigo-600">U</span>
            </div>
            <div className="text-center">
              <h2 className="font-bold">User Name</h2>
              <p className="text-sm text-gray-500">user@example.com</p>
            </div>
            <hr className="my-6" />
            <nav className="space-y-2">
              <button className="w-full text-left px-3 py-2 bg-indigo-50 text-indigo-600 rounded-md font-medium">Orders</button>
              <button className="w-full text-left px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-md font-medium">Settings</button>
              <button className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-md font-medium">Logout</button>
            </nav>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xl font-bold mb-6">Order History</h2>
          <div className="space-y-4">
            {orders.map((order: any) => (
              <div key={order.id} className="bg-white p-6 rounded-lg border shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Order ID</p>
                    <p className="font-mono text-sm">{order.id}</p>
                  </div>
                  <div className="flex items-center space-x-2 bg-gray-50 px-3 py-1 rounded-full border">
                    {getStatusIcon(order.status)}
                    <span className="text-sm font-medium">{order.status}</span>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Total Amount</p>
                    <p className="text-xl font-bold">${Number(order.totalAmount).toFixed(2)}</p>
                  </div>
                  <p className="text-sm text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
            {orders.length === 0 && (
              <div className="text-center py-12 bg-white border rounded-lg text-gray-500">
                You haven't placed any orders yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
