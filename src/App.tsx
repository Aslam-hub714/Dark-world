import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBadges } from './components/TrustBadges';
import { ShopByCategory } from './components/ShopByCategory';
import { FeaturedSneakers } from './components/FeaturedSneakers';
import { DualPromoBanners } from './components/DualPromoBanners';
import { TopBrandsSection } from './components/TopBrandsSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { AuthModal } from './components/AuthModal';
import { Toast, ToastMessage } from './components/Toast';
import { ProductCard } from './components/ProductCard';
import { PRODUCTS } from './data/mockData';
import { Product, CartItem } from './types';
import { Filter, X, Sparkles, ArrowRight } from 'lucide-react';

export default function App() {
  // State management
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  // Initial wishlist has 2 items to match the mockup badge count (2)
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-1', 'prod-5']);
  
  // Navigation & Filtering
  const [activeNav, setActiveNav] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedGender, setSelectedGender] = useState<string | null>(null);
  const [onlySale, setOnlySale] = useState<boolean>(false);
  const [onlyNew, setOnlyNew] = useState<boolean>(false);

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Show toast helper
  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const handleAddToCart = (product: Product, size?: number) => {
    const chosenSize = size || product.sizes[2] || product.sizes[0];
    const chosenColor = product.colors[0];

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === chosenSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [
        ...prev,
        {
          product,
          selectedSize: chosenSize,
          selectedColor: chosenColor,
          quantity: 1,
        },
      ];
    });

    addToast({
      type: 'cart',
      title: 'Added to Cart',
      subtitle: `${product.name} (US ${chosenSize})`,
      image: product.image,
    });
  };

  const handleUpdateCartQuantity = (productId: string, size: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId, size);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string, size: number) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === size))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    const isSaved = wishlistIds.includes(product.id);
    if (isSaved) {
      setWishlistIds((prev) => prev.filter((id) => id !== product.id));
      addToast({
        type: 'wishlist',
        title: 'Removed from Wishlist',
        subtitle: product.name,
      });
    } else {
      setWishlistIds((prev) => [...prev, product.id]);
      addToast({
        type: 'wishlist',
        title: 'Saved to Wishlist',
        subtitle: product.name,
        image: product.image,
      });
    }
  };

  // Computed lists
  const wishlistProducts = useMemo(() => {
    return PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  }, [wishlistIds]);

  const featuredProducts = useMemo(() => {
    // Return the exact 6 featured sneakers
    return PRODUCTS.slice(0, 6);
  }, []);

  const hasActiveFilters = Boolean(
    selectedCategory || selectedBrand || selectedGender || onlySale || onlyNew
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedCategory && selectedCategory !== 'All') {
        if (selectedCategory === 'New Arrivals') {
          if (p.tag !== 'NEW' && !p.isTrending) return false;
        } else if (p.category !== selectedCategory) {
          return false;
        }
      }
      if (selectedBrand && p.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
        return false;
      }
      if (selectedGender && p.gender !== selectedGender && p.gender !== 'Unisex') {
        return false;
      }
      if (onlySale && !p.originalPrice && p.tag !== 'SALE') {
        return false;
      }
      if (onlyNew && p.tag !== 'NEW') {
        return false;
      }
      return true;
    });
  }, [selectedCategory, selectedBrand, selectedGender, onlySale, onlyNew]);

  // Navigation handlers
  const handleSelectNav = (navId: string) => {
    setActiveNav(navId);
    if (navId === 'home') {
      setSelectedCategory(null);
      setSelectedBrand(null);
      setSelectedGender(null);
      setOnlySale(false);
      setOnlyNew(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (navId === 'men') {
      setSelectedGender('Men');
      setSelectedCategory(null);
      setSelectedBrand(null);
      setOnlySale(false);
      setOnlyNew(false);
      scrollToProducts();
    } else if (navId === 'women') {
      setSelectedGender('Women');
      setSelectedCategory(null);
      setSelectedBrand(null);
      setOnlySale(false);
      setOnlyNew(false);
      scrollToProducts();
    } else if (navId === 'kids') {
      setSelectedGender('Kids');
      setSelectedCategory(null);
      setSelectedBrand(null);
      setOnlySale(false);
      setOnlyNew(false);
      scrollToProducts();
    } else if (navId === 'new-arrivals') {
      setOnlyNew(true);
      setSelectedCategory(null);
      setSelectedBrand(null);
      setSelectedGender(null);
      setOnlySale(false);
      scrollToProducts();
    } else if (navId === 'brands') {
      const brandsElem = document.getElementById('top-brands-section');
      brandsElem?.scrollIntoView({ behavior: 'smooth' });
    } else if (navId === 'sale') {
      setOnlySale(true);
      setSelectedCategory(null);
      setSelectedBrand(null);
      setSelectedGender(null);
      setOnlyNew(false);
      scrollToProducts();
    } else if (navId === 'blog') {
      addToast({
        type: 'info',
        title: 'KICKZ Magazine & Sneaker Blog',
        subtitle: 'Latest editorial articles and drop schedules loaded.',
      });
    }
  };

  const scrollToProducts = () => {
    setTimeout(() => {
      const elem = document.getElementById('featured-sneakers-section');
      elem?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleClearFilters = () => {
    setSelectedCategory(null);
    setSelectedBrand(null);
    setSelectedGender(null);
    setOnlySale(false);
    setOnlyNew(false);
    setActiveNav('home');
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col selection:bg-[#E53935] selection:text-white">
      
      {/* 1. Header with Announcement, Navigation, and Badges */}
      <Header
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <main className="flex-1 w-full">
        {/* 2. Hero Section with floating Air Jordan 1 and 30% Off badge */}
        <Hero
          onShopNow={scrollToProducts}
          onExplore={() => {
            handleSelectNav('new-arrivals');
          }}
        />

        {/* 3. Trust Badges Row (4 cards) */}
        <TrustBadges />

        {/* 4. Shop By Category (6 cards) */}
        <ShopByCategory
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            if (cat === 'All') {
              handleClearFilters();
            } else {
              setSelectedCategory(cat);
              scrollToProducts();
            }
          }}
        />

        {/* Active Filter Bar (if user filtered by category, brand, or tab) */}
        {hasActiveFilters && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mb-4 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-red-50/70 border border-red-200/80 rounded-xl text-xs">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#E53935]" />
                <span className="font-bold text-[#111111]">Active Filters:</span>
                {selectedCategory && (
                  <span className="bg-white px-2 py-0.5 rounded-sm border border-red-200 font-bold text-[#E53935]">
                    Category: {selectedCategory}
                  </span>
                )}
                {selectedBrand && (
                  <span className="bg-white px-2 py-0.5 rounded-sm border border-red-200 font-bold text-[#E53935]">
                    Brand: {selectedBrand}
                  </span>
                )}
                {selectedGender && (
                  <span className="bg-white px-2 py-0.5 rounded-sm border border-red-200 font-bold text-[#E53935]">
                    {selectedGender}
                  </span>
                )}
                {onlySale && (
                  <span className="bg-[#E53935] text-white px-2 py-0.5 rounded-sm font-bold">
                    Sale Only
                  </span>
                )}
                {onlyNew && (
                  <span className="bg-[#E53935] text-white px-2 py-0.5 rounded-sm font-bold">
                    New Arrivals Only
                  </span>
                )}
              </div>

              <button
                onClick={handleClearFilters}
                className="flex items-center gap-1 font-bold text-[#E53935] hover:underline cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Clear All Filters
              </button>
            </div>
          </div>
        )}

        {/* 5. Featured Sneakers Section (6 product cards) */}
        {hasActiveFilters ? (
          <section id="featured-sneakers-section" className="w-full py-12 md:py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8 pb-3 border-b border-gray-100">
                <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-[#111111]">
                  FILTERED RESULTS ({filteredProducts.length})
                </h2>
                <button
                  onClick={handleClearFilters}
                  className="text-xs font-bold text-[#E53935] hover:underline cursor-pointer"
                >
                  View All Featured
                </button>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-16 text-center text-gray-400 space-y-3 bg-[#F8F9FA] rounded-2xl border border-gray-200">
                  <p className="text-base font-bold text-gray-700">No sneakers match the selected filters.</p>
                  <button
                    onClick={handleClearFilters}
                    className="px-5 py-2 bg-[#E53935] text-white text-xs font-bold uppercase rounded-md cursor-pointer"
                  >
                    RESET FILTERS
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onQuickView={(p) => setQuickViewProduct(p)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        ) : (
          <FeaturedSneakers
            products={featuredProducts}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onQuickView={(p) => setQuickViewProduct(p)}
            onViewAll={() => handleSelectNav('new-arrivals')}
          />
        )}

        {/* 6. Dual Promo Banners (Dark 20% Off Sale & Light New Drops) */}
        <DualPromoBanners
          onShopSale={() => handleSelectNav('sale')}
          onExploreNew={() => handleSelectNav('new-arrivals')}
        />

        {/* 7. Top Brands Row (8 brand logos) */}
        <TopBrandsSection
          selectedBrand={selectedBrand}
          onSelectBrand={(brand) => {
            setSelectedBrand(brand || null);
            if (brand) scrollToProducts();
          }}
        />

        {/* 8. Newsletter Subscribe Banner */}
        <Newsletter />
      </main>

      {/* 9. 4-Column Footer with Contact & Payment Badges */}
      <Footer onNavClick={handleSelectNav} />

      {/* Slide-over Drawers & Interactive Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onQuickView={(p) => setQuickViewProduct(p)}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => setQuickViewProduct(p)}
        onAddToCart={handleAddToCart}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      {/* Floating Action Notifications */}
      <Toast toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
