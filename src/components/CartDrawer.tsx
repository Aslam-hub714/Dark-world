import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, size: number, quantity: number) => void;
  onRemoveItem: (productId: string, size: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 99;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingCost = isFreeShipping ? 0 : 9.99;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const total = subtotal + (items.length > 0 ? shippingCost : 0);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      setTimeout(() => {
        onClearCart();
        setCheckoutComplete(false);
        onClose();
      }, 2500);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between text-left animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#E53935]" />
              <h3 className="text-base font-extrabold uppercase tracking-tight text-[#111111]">
                YOUR CART ({items.reduce((sum, item) => sum + item.quantity, 0)})
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close cart"
              className="p-1 rounded-full text-gray-400 hover:text-black hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-[#F8F9FA] px-4 sm:px-6 py-3 border-b border-gray-100">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-700 mb-1.5">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#E53935]" />
                {isFreeShipping ? (
                  <span className="text-emerald-600 font-bold">You qualify for FREE Shipping! 🎉</span>
                ) : (
                  <span>
                    Add <strong className="text-[#E53935]">${(freeShippingThreshold - subtotal).toFixed(2)}</strong> more for FREE shipping
                  </span>
                )}
              </span>
              <span className="text-[11px] text-gray-500 font-bold">{Math.round(progressToFreeShipping)}%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E53935] transition-all duration-300 rounded-full"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {checkoutComplete ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 animate-fadeIn">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black text-[#111111] uppercase tracking-tight">
                  ORDER CONFIRMED!
                </h4>
                <p className="text-xs text-gray-500 max-w-xs">
                  Thank you for your order. We're getting your kicks boxed up and ready for express delivery.
                </p>
              </div>
            ) : items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 text-gray-400">
                <ShoppingBag className="w-12 h-12 text-gray-300 stroke-1" />
                <p className="text-sm font-bold text-gray-600">Your cart is currently empty</p>
                <p className="text-xs text-gray-400 max-w-xs">
                  Looks like you haven't stepped up your shoe collection yet. Explore our featured kicks!
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 px-5 py-2 bg-[#111111] text-white text-xs font-bold uppercase tracking-wider rounded-md hover:bg-[#E53935] transition-colors cursor-pointer"
                >
                  START SHOPPING
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}`}
                  className="flex gap-4 p-3 bg-[#F8F9FA] rounded-xl border border-gray-100 relative group"
                >
                  {/* Shoe Thumbnail */}
                  <div className="w-20 h-20 bg-white rounded-lg p-1.5 flex items-center justify-center border border-gray-100 flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="max-h-full max-w-full object-contain filter drop-shadow-xs"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-bold text-[#111111] truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                          aria-label="Remove item"
                          className="text-gray-400 hover:text-[#E53935] transition-colors p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-gray-500 font-semibold mt-0.5">
                        Size: <span className="text-[#111111] font-bold">US {item.selectedSize}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-black text-[#111111]">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>

                      {/* Quantity Controls */}
                      <div className="flex items-center border border-gray-200 rounded-md bg-white">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.selectedSize, item.quantity - 1)
                          }
                          className="p-1 hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-[#111111]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.selectedSize, item.quantity + 1)
                          }
                          className="p-1 hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {items.length > 0 && !checkoutComplete && (
            <div className="p-4 sm:p-6 border-t border-gray-100 bg-[#F8F9FA] space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#111111]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Shipping</span>
                  <span className="font-bold text-[#111111]">
                    {isFreeShipping ? <span className="text-emerald-600">FREE</span> : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black text-[#111111] pt-2 border-t border-gray-200">
                  <span>TOTAL</span>
                  <span className="text-[#E53935]">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                id="cart-checkout-btn"
                disabled={isCheckingOut}
                onClick={handleCheckout}
                className="w-full py-3.5 bg-[#E53935] hover:bg-[#c62828] text-white text-xs font-black uppercase tracking-wider rounded-md flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-75"
              >
                {isCheckingOut ? (
                  <span>PROCESSING ORDER...</span>
                ) : (
                  <>
                    <span>CHECKOUT NOW (${total.toFixed(2)})</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-gray-400 font-medium">
                🔒 256-Bit SSL Encrypted & Guaranteed Authentic
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
