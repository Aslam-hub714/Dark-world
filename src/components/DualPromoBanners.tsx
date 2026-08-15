import React from 'react';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';

interface DualPromoBannersProps {
  onShopSale: () => void;
  onExploreNew: () => void;
}

export const DualPromoBanners: React.FC<DualPromoBannersProps> = ({
  onShopSale,
  onExploreNew,
}) => {
  return (
    <section id="dual-promo-banners-section" className="w-full py-6 md:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left Banner: Dark Theme - Sale */}
          <div
            id="banner-sale-dark"
            className="group relative rounded-2xl bg-[#111111] text-white p-6 sm:p-8 overflow-hidden flex flex-col justify-between min-h-[260px] sm:min-h-[290px] border border-neutral-800 shadow-sm"
          >
            {/* Background Glow */}
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-[#E53935]/20 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-3 max-w-[260px] sm:max-w-[300px]">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#E53935] bg-[#E53935]/15 px-2.5 py-1 rounded-sm border border-[#E53935]/30">
                LIMITED TIME OFFER
              </span>

              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                GET 20% OFF <br />
                <span className="text-gray-300 font-semibold text-lg sm:text-xl normal-case">
                  On Selected Items
                </span>
              </h3>

              <div className="pt-2">
                <button
                  id="banner-sale-cta"
                  onClick={onShopSale}
                  className="group/btn inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#111111] hover:bg-gray-100 text-xs font-black uppercase tracking-wider rounded-md transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer shadow-md"
                >
                  <span>SHOP THE SALE</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E53935] group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Sneaker Image */}
            <div className="absolute right-[-10px] sm:right-2 bottom-4 sm:bottom-6 w-44 sm:w-60 h-auto pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=85"
                alt="Sale Sneaker"
                className="w-full h-auto object-contain transform -rotate-12 group-hover:scale-105 group-hover:-rotate-8 transition-transform duration-300 drop-shadow-[0_15px_20px_rgba(0,0,0,0.7)]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Banner: Light Theme - Drops */}
          <div
            id="banner-drops-light"
            className="group relative rounded-2xl bg-[#F8F9FA] text-[#111111] p-6 sm:p-8 overflow-hidden flex flex-col justify-between min-h-[260px] sm:min-h-[290px] border border-gray-200/80 shadow-xs"
          >
            {/* Background Decor */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-3 max-w-[260px] sm:max-w-[300px]">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#E53935] bg-red-50 px-2.5 py-1 rounded-sm border border-red-200">
                EXCLUSIVE COLLECTION
              </span>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#111111] leading-none">
                  New Drops <br />
                  <span className="font-extrabold text-[#111111]">Every Week</span>
                </h3>
                <p className="text-xs text-gray-500 font-semibold mt-1">
                  Don't miss the heat!
                </p>
              </div>

              <div className="pt-2">
                <button
                  id="banner-drops-cta"
                  onClick={onExploreNew}
                  className="group/btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white hover:bg-neutral-800 text-xs font-black uppercase tracking-wider rounded-md transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer shadow-md"
                >
                  <span>EXPLORE NOW</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E53935] group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Sneaker Image */}
            <div className="absolute right-[-10px] sm:right-2 bottom-4 sm:bottom-6 w-48 sm:w-64 h-auto pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=85"
                alt="New Drops Sneaker"
                className="w-full h-auto object-contain transform rotate-6 group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300 drop-shadow-[0_12px_18px_rgba(0,0,0,0.15)]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
