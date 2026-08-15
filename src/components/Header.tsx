import React, { useState } from 'react';
import { Search, User, Heart, ShoppingBag, Menu, X, ArrowRight, ShieldCheck, Truck, RotateCcw, Star } from 'lucide-react';
import { Product } from '../types';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  activeNav: string;
  onSelectNav: (nav: string) => void;
  onOpenAuth?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  activeNav,
  onSelectNav,
  onOpenAuth
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { label: 'HOME', id: 'home' },
    { label: 'MEN', id: 'men' },
    { label: 'WOMEN', id: 'women' },
    { label: 'KIDS', id: 'kids' },
    { label: 'NEW ARRIVALS', id: 'new-arrivals' },
    { label: 'BRANDS', id: 'brands' },
    { label: 'SALE', id: 'sale' },
    { label: 'BLOG', id: 'blog' },
  ];

  const handleNavClick = (id: string) => {
    onSelectNav(id);
    setMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onOpenSearch();
    }
  };

  return (
    <header className="w-full bg-white sticky top-0 z-40 shadow-xs border-b border-gray-100">
      {/* Top Announcement Bar */}
      <div id="announcement-bar" className="w-full bg-[#111111] text-white text-xs font-medium py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] md:text-xs">
          <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity">
            <Truck className="w-3.5 h-3.5 text-[#E53935]" />
            <span>Free Shipping on Orders Over $99</span>
          </div>

          <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity">
            <RotateCcw className="w-3.5 h-3.5 text-[#E53935]" />
            <span>30-Day Easy Returns</span>
          </div>

          <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity">
            <div className="flex text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            </div>
            <span>4.8/5 (2K+ Reviews)</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNavClick('home')}
            id="brand-logo-btn"
            className="text-left group cursor-pointer focus:outline-hidden"
          >
            <div className="flex items-center tracking-tighter">
              <span className="font-extrabold text-2xl md:text-3xl text-[#111111] tracking-tight">KICK</span>
              <span className="font-extrabold text-2xl md:text-3xl text-[#E53935] tracking-tight">Z</span>
            </div>
            <p className="text-[8px] md:text-[9px] font-bold tracking-[0.2em] text-gray-500 uppercase -mt-1 group-hover:text-black transition-colors">
              STEP UP YOUR GAME
            </p>
          </button>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navLinks.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-[13px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                  isActive ? 'text-[#E53935]' : 'text-[#111111] hover:text-[#E53935]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#E53935] rounded-full animate-fadeIn" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search, Profile, Wishlist, Cart */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Quick Search Bar */}
          <div className="relative hidden md:block">
            <form onSubmit={handleSearchSubmit}>
              <div className="relative flex items-center">
                <input
                  type="text"
                  id="search-input-header"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onClick={onOpenSearch}
                  placeholder="Search sneakers..."
                  className="w-44 lg:w-56 pl-3.5 pr-8 py-1.5 bg-[#F8F9FA] hover:bg-gray-100 focus:bg-white text-xs text-[#111111] rounded-full border border-gray-200 focus:border-[#111111] focus:outline-hidden transition-all duration-200"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-2.5 text-gray-400 hover:text-black cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Mobile Search Button */}
          <button
            id="mobile-search-btn"
            onClick={onOpenSearch}
            aria-label="Search"
            className="md:hidden p-2 text-[#111111] hover:text-[#E53935] transition-colors rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* User Profile */}
          <button
            id="user-profile-btn"
            onClick={onOpenAuth}
            aria-label="User Account"
            className="p-2 text-[#111111] hover:text-[#E53935] transition-colors rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Wishlist Icon */}
          <button
            id="wishlist-btn"
            onClick={onOpenWishlist}
            aria-label="View Wishlist"
            className="relative p-2 text-[#111111] hover:text-[#E53935] transition-colors rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span
                id="wishlist-badge"
                className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-[#E53935] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs"
              >
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Icon */}
          <button
            id="cart-btn"
            onClick={onOpenCart}
            aria-label="View Shopping Cart"
            className="relative p-2 text-[#111111] hover:text-[#E53935] transition-colors rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span
              id="cart-badge"
              className={`absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs transition-transform ${
                cartCount > 0 ? 'bg-[#E53935] scale-100' : 'bg-gray-400 scale-90'
              }`}
            >
              {cartCount}
            </span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 text-[#111111] hover:text-[#E53935] transition-colors rounded-md cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu-panel" className="lg:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 mb-4">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3 py-2 text-xs font-bold rounded-md uppercase ${
                  activeNav === item.id
                    ? 'bg-[#E53935] text-white'
                    : 'bg-gray-50 text-[#111111] hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#E53935]" /> 100% Authentic
            </span>
            <button
              onClick={() => {
                onOpenAuth?.();
                setMobileMenuOpen(false);
              }}
              className="text-[#E53935] font-bold flex items-center gap-1 cursor-pointer"
            >
              Sign In <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
