'use client';

import { useCartStore } from '@/store/useCartStore';
import { ShoppingCart } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 flex flex-col h-full">
      <div className="aspect-square bg-gray-100 rounded-md mb-4 flex items-center justify-center text-gray-400">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} className="object-cover w-full h-full rounded-md" />
        ) : (
          <span>No Image</span>
        )}
      </div>
      <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
      <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>
      <div className="flex items-center justify-between mt-auto">
        <span className="text-xl font-bold">${Number(product.price).toFixed(2)}</span>
        <button
          onClick={() => addItem({ ...product, quantity: 1, price: Number(product.price) })}
          disabled={product.stock <= 0}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:bg-gray-400 flex items-center space-x-2 transition-colors"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
        </button>
      </div>
    </div>
  );
}
