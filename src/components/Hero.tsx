import React from 'react';
import { ArrowRight, Sparkles, Flame } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow, onExplore }) => {
  return (
    <section
      id="hero-section"
      className="relative w-full bg-[#111111] text-white overflow-hidden py-12 md:py-20 lg:py-24 border-b border-neutral-800"
    >
      {/* Subtle Background Radial Glows */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#E53935]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-neutral-800/40 rounded-full blur-3xl pointer-events-none" />
      
      {/* Decorative Grid Lines / Streetwear vibe */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E53935]/15 border border-[#E53935]/30">
              <span className="w-2 h-2 rounded-full bg-[#E53935] animate-ping" />
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E53935]">
                NEW ARRIVALS
              </span>
            </div>

            {/* Massive Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white">
              WELCOME TO <br />
              <span className="text-[#E53935]">DEMO WEBSITE</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-lg font-medium leading-relaxed">
              Discover the latest sneakers from top brands. <br className="hidden sm:inline" />
              Premium comfort. Iconic style.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              {/* Primary CTA */}
              <button
                id="hero-shop-now-btn"
                onClick={onShopNow}
                className="group inline-flex items-center gap-3 px-8 py-3.5 bg-[#E53935] hover:bg-[#c62828] text-white font-bold text-xs uppercase tracking-wider rounded-md transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-[#E53935]/25 cursor-pointer"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Secondary CTA */}
              <button
                id="hero-explore-collection-btn"
                onClick={onExplore}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-transparent hover:bg-white hover:text-[#111111] text-white font-bold text-xs uppercase tracking-wider rounded-md border border-neutral-600 hover:border-white transition-all duration-200 cursor-pointer"
              >
                EXPLORE COLLECTION
              </button>
            </div>

            {/* Micro Highlights */}
            <div className="pt-4 flex items-center gap-6 text-xs text-gray-400 font-medium">
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#E53935]" /> Hot Releases
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" /> Verified Authentic
              </span>
            </div>
          </div>

          {/* Right Column: Dynamic Floating Sneaker & Promo Badge */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[320px] sm:min-h-[420px]">
            
            {/* Circular Discount Promo Badge (Far Right / Top) */}
            <div
              id="hero-promo-badge"
              className="absolute top-2 right-2 sm:right-6 z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#181818]/90 border border-neutral-700/80 shadow-2xl backdrop-blur-md flex flex-col items-center justify-center text-center p-2 transform hover:scale-105 transition-transform"
            >
              <div className="absolute inset-1 rounded-full border border-dashed border-[#E53935]/40" />
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider -mb-1">
                UP TO
              </span>
              <span className="text-2xl sm:text-3xl font-black text-[#E53935] leading-none tracking-tight">
                30%
              </span>
              <span className="text-[11px] font-black text-white uppercase tracking-widest mt-0.5">
                OFF
              </span>
            </div>

            {/* Back glow shadow for shoe */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-radial from-[#E53935]/20 to-transparent blur-2xl" />

            {/* Hero Angled Floating High-Top Sneaker */}
            <div className="relative z-10 w-full flex items-center justify-center">
              <div className="relative animate-float-hero transition-transform duration-500 hover:scale-105">
                <img
                  src="https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=900&q=90"
                  alt="Air Jordan 1 High Red/Black/White"
                  className="w-[340px] sm:w-[460px] lg:w-[500px] h-auto object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.8)] filter contrast-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Realistic Floor Shadow */}
                <div className="w-[85%] h-6 bg-black/60 mx-auto rounded-[100%] blur-md mt-2 opacity-80" />
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
