import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandLogos } from './BrandLogos';

interface TopBrandsSectionProps {
  onSelectBrand: (brand: string) => void;
  selectedBrand?: string | null;
}

export const TopBrandsSection: React.FC<TopBrandsSectionProps> = ({
  onSelectBrand,
  selectedBrand,
}) => {
  return (
    <section id="top-brands-section" className="w-full py-10 md:py-14 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-100">
          <div>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-[#111111]">
              TOP BRANDS
            </h2>
          </div>
          <button
            id="view-all-brands-btn"
            onClick={() => onSelectBrand('')}
            className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-700 hover:text-[#E53935] transition-colors cursor-pointer"
          >
            <span>VIEW ALL BRANDS</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Brand Logos Row */}
        <div className="bg-[#F8F9FA] rounded-xl p-4 sm:p-6 border border-gray-100">
          <BrandLogos onSelectBrand={onSelectBrand} selectedBrand={selectedBrand} />
        </div>

      </div>
    </section>
  );
};
