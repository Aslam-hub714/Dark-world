import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

interface FooterProps {
  onNavClick: (category: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  return (
    <footer id="footer-main" className="w-full bg-[#111111] text-white pt-14 pb-8 border-t border-neutral-800 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-neutral-800">
          
          {/* Brand Info (Cols 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center tracking-tighter">
              <span className="font-black text-2xl md:text-3xl text-white tracking-tight">KICK</span>
              <span className="font-black text-2xl md:text-3xl text-[#E53935] tracking-tight">Z</span>
            </div>
            <p className="text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase -mt-2">
              STEP UP YOUR GAME
            </p>

            <p className="text-xs text-gray-400 font-medium max-w-sm leading-relaxed">
              Your ultimate destination for premium sneakers from top brands. Step up your style.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-[#222222] hover:bg-[#E53935] text-gray-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-[#222222] hover:bg-[#E53935] text-gray-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#twitter"
                aria-label="Twitter"
                className="w-8 h-8 rounded-full bg-[#222222] hover:bg-[#E53935] text-gray-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-[#222222] hover:bg-[#E53935] text-gray-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: SHOP (Cols 5-6) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              SHOP
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              {['Men', 'Women', 'Kids', 'New Arrivals', 'Sale'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavClick(item.toLowerCase().replace(/\s+/g, '-'))}
                    className="hover:text-[#E53935] transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: CUSTOMER SERVICE (Cols 7-8) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              CUSTOMER SERVICE
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              {['Contact Us', 'FAQs', 'Shipping Info', 'Returns & Refunds', 'Size Guide'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-[#E53935] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: COMPANY (Cols 9-10) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              COMPANY
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              {['About Us', 'Careers', 'Privacy Policy', 'Terms & Conditions', 'Blog'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-[#E53935] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: CONTACT US & PAYMENT (Cols 11-12) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-white">
                CONTACT US
              </h4>
              <ul className="space-y-2 text-xs text-gray-400 font-medium">
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#E53935] flex-shrink-0 mt-0.5" />
                  <span>123 Sneaker Street, New York, NY 10001</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#E53935] flex-shrink-0" />
                  <span>+1 (212) 555-0198</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#E53935] flex-shrink-0" />
                  <span className="truncate">support@kickz.com</span>
                </li>
              </ul>
            </div>

            {/* Payment Methods */}
            <div className="space-y-2 pt-1">
              <h5 className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                WE ACCEPT
              </h5>
              <div className="flex flex-wrap items-center gap-1.5">
                {/* Visa Badge */}
                <span className="px-2 py-0.5 bg-white text-blue-900 text-[10px] font-black italic rounded-xs">
                  VISA
                </span>
                {/* Mastercard Badge */}
                <span className="px-2 py-0.5 bg-neutral-800 text-white text-[10px] font-bold rounded-xs flex items-center gap-0.5">
                  <span className="w-2 h-2 rounded-full bg-red-600 inline-block -mr-1" />
                  <span className="w-2 h-2 rounded-full bg-amber-500 inline-block opacity-80" />
                </span>
                {/* Amex Badge */}
                <span className="px-2 py-0.5 bg-blue-600 text-white text-[10px] font-black rounded-xs">
                  AMEX
                </span>
                {/* PayPal Badge */}
                <span className="px-2 py-0.5 bg-neutral-800 text-blue-400 text-[10px] font-bold rounded-xs">
                  PayPal
                </span>
                {/* Apple Pay */}
                <span className="px-2 py-0.5 bg-white text-black text-[10px] font-bold rounded-xs">
                  Pay
                </span>
                {/* Google Pay */}
                <span className="px-2 py-0.5 bg-white text-gray-800 text-[10px] font-bold rounded-xs">
                  GPay
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="pt-6 text-center text-xs text-gray-500 font-medium">
          <p>© 2024 KICKZ. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};
