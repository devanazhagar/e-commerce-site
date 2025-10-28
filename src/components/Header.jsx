import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';

const Header = () => {
  const { getCartCount, setIsCartOpen } = useCart();
  const { searchQuery, setSearchQuery } = useProducts();
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-50 bg-[#000814]/95 backdrop-blur-lg shadow-2xl border-b border-[#00D4FF]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer group">
            <h1 className="text-2xl font-bold text-white tracking-[0.2em] group-hover:text-[#00D4FF] transition-all duration-300">
              FUTUREMART
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className={`relative transition-all duration-300 ${isSearchFocused ? 'scale-105' : ''}`}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Search products..."
                className="w-full px-6 py-3 pl-12 bg-white/5 backdrop-blur-md border-2 border-[#00D4FF]/20 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-[#00D4FF] focus:ring-2 focus:ring-[#00D4FF]/30 transition-all duration-300"
              />
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative group bg-white hover:bg-[#00D4FF] px-6 py-3 rounded-full font-bold text-[#000814] shadow-lg hover:shadow-[0_0_30px_rgba(0,212,255,0.6)] transition-all duration-300 transform hover:scale-110"
          >
            <div className="flex items-center space-x-2">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="hidden sm:inline tracking-wider">CART</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#00D4FF] text-[#000814] text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg shadow-[#00D4FF]/50">
                  {cartCount}
                </span>
              )}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

