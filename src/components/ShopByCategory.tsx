import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

interface ShopByCategoryProps {
  onSelectCategory: (categoryName: string) => void;
  selectedCategory?: string | null;
}

export const ShopByCategory: React.FC<ShopByCategoryProps> = ({
  onSelectCategory,
  selectedCategory,
}) => {
  return (
    <section id="shop-by-category-section" className="w-full py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-gray-100">
          <div>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-[#111111]">
              SHOP BY CATEGORY
            </h2>
          </div>
          <button
            id="view-all-categories-btn"
            onClick={() => onSelectCategory('All')}
            className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-700 hover:text-[#E53935] transition-colors cursor-pointer"
          >
            <span>VIEW ALL</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <div
                key={cat.id}
                id={`category-card-${cat.slug}`}
                onClick={() => onSelectCategory(cat.name)}
                className={`group relative flex flex-col justify-between p-4 rounded-xl bg-[#F8F9FA] hover:bg-[#f0f2f5] border transition-all duration-300 cursor-pointer overflow-hidden text-left ${
                  isSelected
                    ? 'border-[#E53935] ring-2 ring-[#E53935]/20 shadow-md'
                    : 'border-transparent hover:border-gray-200 hover:shadow-sm'
                }`}
              >
                {/* Category Text */}
                <div className="z-10">
                  <h3 className="text-sm font-extrabold text-[#111111] group-hover:text-[#E53935] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500 group-hover:text-black mt-0.5 transition-colors">
                    <span>Shop Now</span>
                    <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
                  </p>
                </div>

                {/* Sneaker Image Container */}
                <div className="mt-6 sm:mt-8 h-24 sm:h-28 flex items-center justify-center relative">
                  <img
                    src={cat.image}
                    alt={`${cat.name} sneaker`}
                    className="max-h-full max-w-full object-contain filter drop-shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
