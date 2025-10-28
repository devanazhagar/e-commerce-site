import React from 'react';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import { SplineProvider } from './components/SplineSceneManager';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import SplineChatbot from './components/SplineChatbot';

function App() {
  return (
    <SplineProvider>
      <CartProvider>
        <ProductProvider>
          <div className="min-h-screen bg-[#000814]">
          <Header />
          <Hero />
          <ProductGrid />
          <ProductDetail />
          <Cart />
          
          {/* Footer */}
          <footer className="relative mt-20 border-t border-[#00D4FF]/20 bg-black/30 backdrop-blur-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand */}
                <div className="col-span-1 md:col-span-2">
                  <h3 className="text-2xl font-bold text-white tracking-[0.2em] mb-4">
                    FUTUREMART
                  </h3>
                  <p className="text-gray-400 mb-4">
                    Your destination for cutting-edge technology and futuristic products. 
                    Experience the future of shopping today.
                  </p>
                  <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#00D4FF] hover:text-[#000814] transition-colors">
                      <span className="text-xl">𝕏</span>
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#00D4FF] hover:text-[#000814] transition-colors">
                      <span className="text-xl">IG</span>
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#00D4FF] hover:text-[#000814] transition-colors">
                      <span className="text-xl">FB</span>
                    </a>
                  </div>
                </div>
                
                {/* Quick Links */}
                <div>
                  <h4 className="text-white font-bold mb-4 tracking-wider">QUICK LINKS</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-[#00D4FF] transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-[#00D4FF] transition-colors">Products</a></li>
                    <li><a href="#" className="hover:text-[#00D4FF] transition-colors">Blog</a></li>
                    <li><a href="#" className="hover:text-[#00D4FF] transition-colors">Contact</a></li>
                  </ul>
                </div>
                
                {/* Support */}
                <div>
                  <h4 className="text-white font-bold mb-4 tracking-wider">SUPPORT</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-[#00D4FF] transition-colors">Help Center</a></li>
                    <li><a href="#" className="hover:text-[#00D4FF] transition-colors">Shipping Info</a></li>
                    <li><a href="#" className="hover:text-[#00D4FF] transition-colors">Returns</a></li>
                    <li><a href="#" className="hover:text-[#00D4FF] transition-colors">Warranty</a></li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-[#00D4FF]/20 text-center text-gray-500">
                <p>&copy; 2025 FutureMart. All rights reserved. Built with cutting-edge technology.</p>
              </div>
            </div>
          </footer>
        </div>
        </ProductProvider>
      </CartProvider>
      <SplineChatbot />
    </SplineProvider>
  );
}

export default App;

