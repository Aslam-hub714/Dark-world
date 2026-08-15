import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size?: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onQuickView,
}) => {
  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[2] || product.sizes[0]);
  const [showSizePicker, setShowSizePicker] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-[#F8F9FA] rounded-xl border border-transparent hover:border-gray-200 transition-all duration-300 hover:shadow-md overflow-hidden text-left"
    >
      {/* Top Bar: Tag and Wishlist button */}
      <div className="relative p-3 sm:p-4 flex items-center justify-between z-10">
        {/* Status Tag */}
        <div>
          {product.tag ? (
            <span
              className={`inline-block text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-white px-2 py-0.5 rounded-xs ${
                product.tag === 'NEW'
                  ? 'bg-[#E53935]'
                  : product.tag === 'SALE'
                  ? 'bg-[#E53935]'
                  : 'bg-[#111111]'
              }`}
            >
              {product.tag}
            </span>
          ) : (
            <span className="w-2 h-4 block" />
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          id={`wishlist-toggle-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="p-1.5 rounded-full bg-white/80 hover:bg-white text-gray-400 hover:text-[#E53935] transition-colors shadow-2xs cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#E53935] text-[#E53935]' : 'text-gray-400'
            }`}
          />
        </button>
      </div>

      {/* Image Container with Quick Actions */}
      <div
        onClick={() => onQuickView(product)}
        className="relative h-44 sm:h-52 px-4 flex items-center justify-center cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain filter drop-shadow-md group-hover:scale-108 group-hover:-rotate-2 transition-transform duration-300"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Quick View Hover Pill */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="bg-white/95 text-[#111111] text-[11px] font-bold py-1 px-3 rounded-full shadow-sm flex items-center gap-1.5 pointer-events-auto transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5 text-[#E53935]" /> Quick View
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-3 sm:p-4 pt-1 flex flex-col flex-1 justify-between bg-white/70 backdrop-blur-xs rounded-b-xl">
        
        {/* Title */}
        <div>
          <h4
            onClick={() => onQuickView(product)}
            className="text-xs sm:text-sm font-bold text-[#111111] hover:text-[#E53935] transition-colors line-clamp-1 cursor-pointer"
            title={product.name}
          >
            {product.name}
          </h4>

          {/* Pricing Row */}
          <div className="mt-1 flex items-baseline gap-2">
            <span className={`text-xs sm:text-sm font-extrabold ${product.originalPrice ? 'text-[#E53935]' : 'text-[#111111]'}`}>
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-gray-400 line-through font-medium">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Bottom Row: Ratings & Add to Cart Button */}
        <div className="mt-3 pt-2 border-t border-gray-100/80 flex items-center justify-between">
          
          {/* Star Ratings */}
          <div className="flex items-center gap-1">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="text-[10px] text-gray-400 font-medium ml-0.5">
              ({product.reviewsCount})
            </span>
          </div>

          {/* Cart Icon Action */}
          <div className="relative">
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={handleAdd}
              aria-label={`Add ${product.name} to cart`}
              className={`p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                addedAnimation
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white border-red-200 text-[#E53935] hover:bg-[#E53935] hover:border-[#E53935] hover:text-white shadow-2xs'
              }`}
            >
              {addedAnimation ? (
                <Check className="w-4 h-4" />
              ) : (
                <ShoppingBag className="w-4 h-4" />
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
