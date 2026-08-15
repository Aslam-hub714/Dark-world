import React, { useState } from 'react';
import { Send, CheckCircle2, Instagram, Facebook, Youtube } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section id="newsletter-section" className="w-full py-8 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl bg-[#111111] text-white p-6 sm:p-10 overflow-hidden shadow-xl border border-neutral-800">
          
          {/* Subtle Ambient Red Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#E53935]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left: Text */}
            <div className="lg:col-span-4 space-y-1 text-left">
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                STAY IN THE <span className="text-[#E53935]">LOOP</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 font-medium">
                Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
              </p>
            </div>

            {/* Center: Input Form */}
            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="flex items-center gap-2 p-3 bg-emerald-950/60 border border-emerald-500/30 rounded-lg text-emerald-400 text-xs font-bold animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>You're subscribed! Keep an eye on your inbox for VIP drops.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    id="newsletter-email-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 bg-[#222222] border border-neutral-700 text-white placeholder-gray-500 text-xs font-medium rounded-md focus:outline-hidden focus:border-[#E53935] transition-colors"
                  />
                  <button
                    type="submit"
                    id="newsletter-subscribe-btn"
                    className="px-6 py-3 bg-[#E53935] hover:bg-[#c62828] text-white text-xs font-black uppercase tracking-wider rounded-md transition-colors cursor-pointer shadow-md flex-shrink-0"
                  >
                    SUBSCRIBE
                  </button>
                </form>
              )}
            </div>

            {/* Right: Social Media Icons */}
            <div className="lg:col-span-3 flex items-center justify-start lg:justify-end gap-3 pt-2 lg:pt-0">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#222222] hover:bg-[#E53935] text-gray-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#222222] hover:bg-[#E53935] text-gray-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#tiktok"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-[#222222] hover:bg-[#E53935] text-gray-300 hover:text-white flex items-center justify-center transition-colors font-bold text-xs"
              >
                {/* TikTok icon */}
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-[#222222] hover:bg-[#E53935] text-gray-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
