import Link from 'next/link';
import { ShoppingCart, User, Store } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Store className="h-6 w-6 text-indigo-600" />
            <span className="font-bold text-xl">CryptoStore</span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/products" className="text-gray-700 hover:text-indigo-600">Products</Link>
            <Link href="/cart" className="relative p-2">
              <ShoppingCart className="h-6 w-6 text-gray-700" />
            </Link>
            <Link href="/profile" className="p-2">
              <User className="h-6 w-6 text-gray-700" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
