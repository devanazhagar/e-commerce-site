import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { setSelectedProduct } = useProducts();
  const [isHovered, setIsHovered] = useState(false);
  const [showAddedNotification, setShowAddedNotification] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setShowAddedNotification(true);
    setTimeout(() => setShowAddedNotification(false), 2000);
  };

  const handleCardClick = () => {
    setSelectedProduct(product);
  };

  return (
    <div
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Card Container with 3D effect */}
      <div
        className={`relative bg-[#000814]/80 backdrop-blur-xl rounded-2xl overflow-hidden border-2 border-[#00D4FF]/20 shadow-xl transition-all duration-500 transform ${
          isHovered ? 'scale-105 rotate-1 shadow-2xl shadow-[#00D4FF]/50 border-[#00D4FF]/50' : ''
        }`}
      >
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#00D4FF] text-[#000814] rounded-full text-xs font-bold shadow-lg shadow-[#00D4FF]/50">
            {product.badge}
          </div>
        )}

        {/* Image Container */}
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#000814] to-[#001a33]">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-700 ${
              isHovered ? 'scale-110 rotate-2' : 'scale-100'
            }`}
          />
          
          {/* Overlay on hover */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-[#000814] via-transparent to-transparent transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex flex-wrap gap-2">
                {product.features.slice(0, 2).map((feature, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-[#00D4FF]/90 backdrop-blur-sm rounded-full text-xs text-[#000814] font-semibold"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          {/* Title and Rating */}
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-[#00D4FF] transition-colors duration-300 uppercase tracking-wider">
              {product.name}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-600'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-400">{product.rating}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-400 line-clamp-2">
            {product.description}
          </p>

          {/* Price and Action */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-2xl font-bold text-[#00D4FF]">
                ${product.price.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">
                {product.stock} in stock
              </p>
            </div>

            <button
              onClick={handleAddToCart}
              className="relative px-4 py-2 bg-white hover:bg-[#00D4FF] text-[#000814] rounded-full font-bold shadow-lg hover:shadow-[0_0_20px_rgba(0,212,255,0.6)] transition-all duration-300 transform hover:scale-110 tracking-wider text-sm"
            >
              ADD
            </button>
          </div>
        </div>

        {/* Added to Cart Notification */}
        {showAddedNotification && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm rounded-2xl z-20 animate-fadeIn">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4 rounded-full shadow-2xl">
              <p className="text-white font-bold flex items-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Added to Cart!</span>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Glow effect */}
      <div
        className={`absolute -inset-1 bg-[#00D4FF] rounded-2xl opacity-0 blur-xl transition-opacity duration-500 -z-10 ${
          isHovered ? 'opacity-30' : ''
        }`}
      />
    </div>
  );
};

export default ProductCard;

