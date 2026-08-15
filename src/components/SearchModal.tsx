import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight, Star, ShoppingBag, Flame } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data/mockData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onAddToCart,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const trendingQueries = ['Jordan 1', 'Yeezy 350', 'New Balance 9060', 'Dunk Low', 'Running', 'Sale'];

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const query = searchTerm.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query)
    );
  }, [searchTerm]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-fadeIn"
      />

      {/* Search Modal Box */}
      <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200 text-left border border-gray-100">
        
        {/* Input Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by shoe name, brand (Nike, Jordan...), or style..."
            className="flex-1 text-sm sm:text-base font-semibold text-[#111111] placeholder-gray-400 focus:outline-hidden"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-xs text-gray-400 hover:text-black font-semibold cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded-full text-gray-400 hover:text-black hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Trending Suggestions */}
        <div className="px-5 py-3 bg-[#F8F9FA] border-b border-gray-100 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1 flex-shrink-0">
            <Flame className="w-3.5 h-3.5 text-[#E53935]" /> Trending:
          </span>
          {trendingQueries.map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="px-2.5 py-1 bg-white hover:bg-black hover:text-white text-xs font-semibold text-gray-700 rounded-full border border-gray-200 transition-colors flex-shrink-0 cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-4 sm:p-5 space-y-3">
          {searchTerm.trim() === '' ? (
            <div className="py-8 text-center text-gray-400 space-y-2">
              <Search className="w-8 h-8 mx-auto stroke-1 text-gray-300" />
              <p className="text-xs font-semibold">Type a sneaker name or brand above to start discovering</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-8 text-center text-gray-400 space-y-2">
              <p className="text-sm font-bold text-gray-600">No sneakers found for "{searchTerm}"</p>
              <p className="text-xs text-gray-400">Try searching for "Jordan", "Nike", "Yeezy", or "Running"</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                Found {filteredProducts.length} Results
              </div>
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F8F9FA] border border-transparent hover:border-gray-200 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-14 h-14 bg-[#F8F9FA] rounded-lg p-1 flex items-center justify-center flex-shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain filter drop-shadow-2xs group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#E53935]">
                        {product.brand} • {product.category}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-[#111111] truncate group-hover:text-[#E53935] transition-colors">
                        {product.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-black text-[#111111]">${product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                          <span className="text-[11px] text-gray-400 line-through">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                          <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" /> {product.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product);
                    }}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-[#E53935] text-gray-700 hover:text-white transition-colors cursor-pointer flex-shrink-0"
                    title="Add to cart"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
