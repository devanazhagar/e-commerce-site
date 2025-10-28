import React from 'react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  const total = getCartTotal();
  const tax = total * 0.1;
  const shipping = total > 0 ? (total > 1000 ? 0 : 50) : 0;
  const grandTotal = total + tax + shipping;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fadeIn"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[#000814] shadow-2xl z-50 flex flex-col animate-slideInRight border-l-2 border-[#00D4FF]/30">
        {/* Header */}
        <div className="p-6 border-b border-[#00D4FF]/30 backdrop-blur-lg bg-white/5">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold text-white flex items-center space-x-2 tracking-wider">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span>YOUR CART</span>
            </h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full hover:bg-[#00D4FF] hover:text-[#000814] transition-all duration-300 text-white hover:rotate-90 transform"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-gray-400 mt-2">{cartItems.length} items</p>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="w-32 h-32 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-wider">YOUR CART IS EMPTY</h3>
              <p className="text-gray-400 text-center">Add some futuristic tech to get started!</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-4 px-6 py-3 bg-white hover:bg-[#00D4FF] text-[#000814] rounded-full font-bold hover:shadow-lg hover:shadow-[#00D4FF]/50 transition-all duration-300 transform hover:scale-105 tracking-wider"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white/5 backdrop-blur-md rounded-2xl p-4 border-2 border-[#00D4FF]/20 hover:border-[#00D4FF]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#00D4FF]/30"
              >
                <div className="flex space-x-4">
                  {/* Image */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-gradient-to-br from-[#000814] to-[#001a33] flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-bold text-lg truncate group-hover:text-[#00D4FF] transition-colors tracking-wide">
                      {item.name}
                    </h4>
                    <p className="text-gray-400 text-sm mt-1">${item.price.toLocaleString()} each</p>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-lg hover:bg-white/20 transition-all text-white"
                        >
                          -
                        </button>
                        <span className="text-white font-bold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-lg hover:bg-white/20 transition-all text-white"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-400 hover:text-red-300 transition-colors p-2"
                        title="Remove item"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* Subtotal */}
                    <div className="mt-2 text-right">
                      <span className="text-[#00D4FF] font-bold text-lg">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary and Checkout */}
        {cartItems.length > 0 && (
          <div className="border-t-2 border-[#00D4FF]/30 bg-white/5 backdrop-blur-lg p-6 space-y-4">
            {/* Price Breakdown */}
            <div className="space-y-2 text-gray-400">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold">${total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%):</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="font-semibold">
                  {shipping === 0 ? (
                    <span className="text-green-400">FREE</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              {total < 1000 && total > 0 && (
                <p className="text-xs text-yellow-400">💡 Add ${(1000 - total).toFixed(2)} more for free shipping!</p>
              )}
            </div>

            {/* Total */}
            <div className="pt-4 border-t border-[#00D4FF]/30">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-white tracking-wider">TOTAL:</span>
                <span className="text-3xl font-bold text-[#00D4FF]">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button className="w-full py-4 bg-white hover:bg-[#00D4FF] text-[#000814] rounded-2xl font-bold text-lg shadow-lg hover:shadow-[#00D4FF]/50 transition-all duration-300 transform hover:scale-105 tracking-wider">
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;

