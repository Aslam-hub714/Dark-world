import React from 'react';
import { Truck, RotateCcw, ShieldCheck, Headphones } from 'lucide-react';

export const TrustBadges: React.FC = () => {
  const badges = [
    {
      id: 'trust-shipping',
      icon: Truck,
      title: 'FREE SHIPPING',
      desc: 'On orders over $99',
    },
    {
      id: 'trust-returns',
      icon: RotateCcw,
      title: 'EASY RETURNS',
      desc: '30 days return policy',
    },
    {
      id: 'trust-authentic',
      icon: ShieldCheck,
      title: 'AUTHENTIC PRODUCTS',
      desc: '100% genuine & original',
    },
    {
      id: 'trust-support',
      icon: Headphones,
      title: 'CUSTOMER SUPPORT',
      desc: '24/7 support available',
    },
  ];

  return (
    <section id="trust-badges-row" className="w-full bg-white py-6 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {badges.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.id}
                id={b.id}
                className="flex items-center gap-3.5 p-4 rounded-lg bg-white hover:bg-[#F8F9FA] transition-colors border border-gray-100/80 hover:border-gray-200"
              >
                <div className="flex-shrink-0 p-2.5 rounded-md bg-gray-50 text-[#111111] group-hover:text-[#E53935] group-hover:bg-red-50 transition-colors">
                  <Icon className="w-5 h-5 stroke-[1.75]" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                    {b.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-medium">
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
