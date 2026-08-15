import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, ShieldCheck, Truck, RotateCcw, Check } from 'lucide-react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[2] || product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-fadeIn"
      />

      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200 text-left border border-gray-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-black transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Image showcase with badge */}
          <div className="relative bg-[#F8F9FA] p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-100 min-h-[300px] md:min-h-[400px]">
            {product.tag && (
              <span
                className={`absolute top-4 left-4 text-[10px] font-black uppercase tracking-wider text-white px-2.5 py-1 rounded-sm shadow-xs ${
                  product.tag === 'NEW'
                    ? 'bg-[#E53935]'
                    : product.tag === 'SALE'
                    ? 'bg-[#E53935]'
                    : 'bg-[#111111]'
                }`}
              >
                {product.tag}
              </span>
            )}

            <img
              src={product.image}
              alt={product.name}
              className="max-h-64 sm:max-h-72 w-auto object-contain filter drop-shadow-xl transform -rotate-6 hover:scale-105 hover:rotate-0 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />

            <div className="mt-4 flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold text-gray-400">SKU: {product.sku}</span>
            </div>
          </div>

          {/* Right Column: Details & Options */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-[#E53935]">
                  {product.brand} • {product.category}
                </span>
                
                {/* Rating */}
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-[#111111]">{product.rating}</span>
                  <span className="text-[11px] text-gray-400">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#111111] leading-tight">
                {product.name}
              </h2>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-black text-[#111111]">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-400 line-through font-semibold">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="text-xs font-bold text-[#E53935] bg-red-50 px-2 py-0.5 rounded-sm">
                    SAVE ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed pt-1">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                  SELECT SIZE (US MEN): <span className="text-[#E53935]">{selectedSize}</span>
                </label>
                <span className="text-[11px] font-semibold text-gray-400 hover:text-black underline cursor-pointer">
                  Size Guide
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 text-xs font-bold rounded-md border transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#111111] text-white border-[#111111] shadow-xs'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions: Add to Cart & Wishlist */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <button
                  id="modal-add-to-cart-btn"
                  onClick={handleAdd}
                  className={`flex-1 py-3.5 px-4 rounded-md text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#E53935] hover:bg-[#c62828] text-white'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>ADDED TO CART!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>ADD TO CART • ${product.price.toFixed(2)}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => onToggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`p-3.5 rounded-md border transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'bg-red-50 border-red-200 text-[#E53935]'
                      : 'bg-white border-gray-200 text-gray-600 hover:text-[#E53935]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#E53935]' : ''}`} />
                </button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-2 pt-2 text-[10px] text-gray-500 font-medium border-t border-gray-100">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E53935]" /> 100% Authentic
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#E53935]" /> Fast Delivery
                </span>
                <span className="flex items-center gap-1">
                  <RotateCcw className="w-3.5 h-3.5 text-[#E53935]" /> 30-Day Returns
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
