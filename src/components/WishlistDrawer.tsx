import React from 'react';
import { X, Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size?: number) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onQuickView,
}) => {
  if (!isOpen) return null;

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
              <Heart className="w-5 h-5 fill-[#E53935] text-[#E53935]" />
              <h3 className="text-base font-extrabold uppercase tracking-tight text-[#111111]">
                SAVED SNEAKERS ({wishlistProducts.length})
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close wishlist"
              className="p-1 rounded-full text-gray-400 hover:text-black hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 text-gray-400">
                <Heart className="w-12 h-12 text-gray-300 stroke-1" />
                <p className="text-sm font-bold text-gray-600">Your wishlist is empty</p>
                <p className="text-xs text-gray-400 max-w-xs">
                  Save your favorite grails and sneaker releases here to keep track of prices and drops.
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 px-5 py-2 bg-[#111111] text-white text-xs font-bold uppercase tracking-wider rounded-md hover:bg-[#E53935] transition-colors cursor-pointer"
                >
                  EXPLORE DROPS
                </button>
              </div>
            ) : (
              wishlistProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3 bg-[#F8F9FA] rounded-xl border border-gray-100 relative group"
                >
                  {/* Thumbnail */}
                  <div
                    onClick={() => {
                      onQuickView(product);
                      onClose();
                    }}
                    className="w-20 h-20 bg-white rounded-lg p-1.5 flex items-center justify-center border border-gray-100 flex-shrink-0 cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain filter drop-shadow-xs group-hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4
                          onClick={() => {
                            onQuickView(product);
                            onClose();
                          }}
                          className="text-xs font-bold text-[#111111] truncate hover:text-[#E53935] cursor-pointer"
                        >
                          {product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveFromWishlist(product)}
                          aria-label="Remove from wishlist"
                          className="text-gray-400 hover:text-[#E53935] transition-colors p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs font-black text-[#111111] mt-1">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => onAddToCart(product)}
                        className="w-full py-1.5 px-3 bg-[#111111] hover:bg-[#E53935] text-white text-[11px] font-bold uppercase tracking-wider rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>ADD TO CART</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlistProducts.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-gray-100 bg-[#F8F9FA]">
              <button
                onClick={() => {
                  wishlistProducts.forEach((p) => onAddToCart(p));
                  onClose();
                }}
                className="w-full py-3 bg-[#E53935] hover:bg-[#c62828] text-white text-xs font-black uppercase tracking-wider rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
              >
                <span>MOVE ALL TO CART</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
