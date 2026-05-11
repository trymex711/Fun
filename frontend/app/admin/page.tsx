'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { LayoutDashboard, ShoppingBag, Users, Settings, Plus } from 'lucide-react';

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({ totalOrders: 0, totalRevenue: 0, totalUsers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/products'),
      api.get('/orders'),
    ]).then(([prodRes, orderRes]) => {
      setProducts(prodRes.data);
      const orders = orderRes.data;
      setStats({
        totalOrders: orders.length,
        totalRevenue: orders.reduce((acc: number, curr: any) => acc + Number(curr.totalAmount), 0),
        totalUsers: 0,
      });
    }).catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-12 text-center">Loading admin dashboard...</div>;

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-6 hidden lg:block">
        <nav className="space-y-2">
          <button className="w-full text-left px-3 py-2 bg-indigo-50 text-indigo-600 rounded-md font-medium flex items-center space-x-2">
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard</span>
          </button>
          <button className="w-full text-left px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-md font-medium flex items-center space-x-2">
            <ShoppingBag className="h-4 w-4" />
            <span>Products</span>
          </button>
          <button className="w-full text-left px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-md font-medium flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Users</span>
          </button>
          <button className="w-full text-left px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-md font-medium flex items-center space-x-2">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-2xl font-bold mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <p className="text-sm text-gray-500 font-medium mb-1">Total Revenue</p>
            <p className="text-3xl font-bold">${stats.totalRevenue.toFixed(2)}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <p className="text-sm text-gray-500 font-medium mb-1">Total Orders</p>
            <p className="text-3xl font-bold">{stats.totalOrders}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <p className="text-sm text-gray-500 font-medium mb-1">Total Products</p>
            <p className="text-3xl font-bold">{products.length}</p>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="font-bold text-lg">Product Management</h2>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 flex items-center space-x-2 text-sm">
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase font-bold">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Stock</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((product: any) => (
                <tr key={product.id}>
                  <td className="px-6 py-4 font-medium">{product.name}</td>
                  <td className="px-6 py-4 text-sm">{product.category?.name || 'N/A'}</td>
                  <td className="px-6 py-4 text-sm">${Number(product.price).toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm">{product.stock}</td>
                  <td className="px-6 py-4 text-sm">
                    <button className="text-indigo-600 hover:underline mr-4">Edit</button>
                    <button className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <div className="p-12 text-center text-gray-500">No products available.</div>
          )}
        </div>
      </main>
    </div>
  );
}
