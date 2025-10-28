import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { selectedProduct, setSelectedProduct } = useProducts();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [showAddedNotification, setShowAddedNotification] = useState(false);

  if (!selectedProduct) return null;

  const handleClose = () => {
    setSelectedProduct(null);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity);
    setShowAddedNotification(true);
    setTimeout(() => {
      setShowAddedNotification(false);
      handleClose();
    }, 1500);
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= selectedProduct.stock) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
      onClick={handleClose}
    >
      <div
        className="relative max-w-5xl w-full bg-[#000814] rounded-3xl shadow-2xl overflow-hidden border-2 border-[#00D4FF]/30 animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all duration-300 text-white hover:rotate-90 transform"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#000814] to-[#001a33] shadow-2xl">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              {selectedProduct.badge && (
                <div className="absolute top-4 left-4 px-4 py-2 bg-[#00D4FF] text-[#000814] rounded-full text-sm font-bold shadow-lg shadow-[#00D4FF]/50">
                  {selectedProduct.badge}
                </div>
              )}
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-3">
              {selectedProduct.features.map((feature, index) => (
                <div
                  key={index}
                  className="p-3 bg-white/5 backdrop-blur-md rounded-xl border border-[#00D4FF]/20 text-center"
                >
                  <p className="text-sm text-[#00D4FF] font-bold tracking-wide">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col space-y-6">
            {/* Title and Rating */}
            <div>
              <h2 className="text-4xl font-bold text-white mb-2 uppercase tracking-wider">{selectedProduct.name}</h2>
              <div className="flex items-center space-x-3">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(selectedProduct.rating) ? 'text-yellow-400' : 'text-gray-600'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-lg text-gray-400">{selectedProduct.rating} / 5.0</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-300 leading-relaxed">{selectedProduct.description}</p>

            {/* Price */}
            <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-[#00D4FF]/20">
              <div className="flex items-baseline space-x-2">
                <span className="text-5xl font-bold text-[#00D4FF]">
                  ${selectedProduct.price.toLocaleString()}
                </span>
              </div>
              <p className="text-gray-400 mt-2">
                {selectedProduct.stock > 10 ? (
                  <span className="text-green-400">✓ In Stock ({selectedProduct.stock} available)</span>
                ) : (
                  <span className="text-yellow-400">⚠ Only {selectedProduct.stock} left!</span>
                )}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-400 tracking-wider">QUANTITY</label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-white font-bold text-xl"
                >
                  -
                </button>
                <span className="text-3xl font-bold text-white w-16 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= selectedProduct.stock}
                  className="w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-white font-bold text-xl"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={showAddedNotification}
              className="w-full py-4 bg-white hover:bg-[#00D4FF] text-[#000814] rounded-2xl font-bold text-lg shadow-lg hover:shadow-[#00D4FF]/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed tracking-wider"
            >
              {showAddedNotification ? (
                <span className="flex items-center justify-center space-x-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ADDED TO CART!</span>
                </span>
              ) : (
                `ADD ${quantity} TO CART - $${(selectedProduct.price * quantity).toLocaleString()}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

