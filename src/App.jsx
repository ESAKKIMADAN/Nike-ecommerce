import React, { useState, useRef } from 'react';
import { mockProducts } from './data/mockProducts';
import ReelCard from './components/ReelCard';
import ReviewDrawer from './components/ReviewDrawer';
import CartDrawer from './components/CartDrawer';
import ProductDetails from './components/ProductDetails';
import ProfileDrawer from './components/ProfileDrawer';
import SavedDrawer from './components/SavedDrawer';
import { ShoppingBag, Sparkles, Search, Bookmark, X } from 'lucide-react';
import './App.css';

export default function App() {
  const [products, setProducts] = useState(mockProducts);
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Modal / Drawer states
  const [selectedReviewProduct, setSelectedReviewProduct] = useState(null);
  const [selectedDetailsProduct, setSelectedDetailsProduct] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);

  const containerRef = useRef(null);

  // Monitor scroll to determine active video card
  const handleScroll = () => {
    if (containerRef.current) {
      const container = containerRef.current;
      const index = Math.round(container.scrollTop / container.clientHeight);
      if (index !== activeIndex && index >= 0 && index < products.length) {
        setActiveIndex(index);
      }
    }
  };

  // Toast notifier
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 2500);
  };

  // Search Filter & Reset scroll to zero (Reload in Reel)
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    const filtered = mockProducts.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
    );

    setProducts(filtered);
    setActiveIndex(0);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  };

  const toggleSearch = () => {
    if (isSearchOpen) {
      // Reset search
      setSearchQuery("");
      setProducts(mockProducts);
      setActiveIndex(0);
      if (containerRef.current) {
        containerRef.current.scrollTop = 0;
      }
    }
    setIsSearchOpen(!isSearchOpen);
  };

  // Add Item to Cart
  const handleAddToBag = (itemWithSelections) => {
    const existingIndex = cartItems.findIndex(
      (c) =>
        c.id === itemWithSelections.id &&
        c.selectedSize === itemWithSelections.selectedSize &&
        c.selectedColor.name === itemWithSelections.selectedColor.name
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, itemWithSelections]);
    }

    showToast(`Added ${itemWithSelections.name} (${itemWithSelections.selectedSize}) to Nike Bag`);
  };

  const handleUpdateCartQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    const updated = [...cartItems];
    updated[index].quantity = newQty;
    setCartItems(updated);
  };

  const handleRemoveCartItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    showToast("Removed item from Bag");
  };

  // Add a review
  const handleAddReview = (productId, newReview) => {
    setProducts(
      products.map((p) => {
        if (p.id === productId) {
          return {
            ...p,
            comments: [newReview, ...p.comments]
          };
        }
        return p;
      })
    );
    showToast("Review submitted! Thank you.");
  };

  // Toggle Like
  const handleToggleLike = (productId) => {
    setProducts(
      products.map((p) => {
        if (p.id === productId) {
          const hasLiked = !p.hasLiked;
          return {
            ...p,
            hasLiked,
            likes: hasLiked ? p.likes + 1 : p.likes - 1
          };
        }
        return p;
      })
    );
  };

  // Toggle Save
  const handleToggleSave = (productId) => {
    setProducts(
      products.map((p) => {
        if (p.id === productId) {
          const hasSaved = !p.hasSaved;
          showToast(hasSaved ? "Saved to Lookbook" : "Removed from Lookbook");
          return {
            ...p,
            hasSaved
          };
        }
        return p;
      })
    );
  };

  // Clear Cart
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Total quantity in bag
  const totalBagItemsCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="app-luxury-wrapper">
      {/* Luxury Smartphone Container for Desktop */}
      <div className="smartphone-frame">
        {/* Top Premium Header */}
        <header className="app-header-luxury">
          {!isSearchOpen ? (
            <div className="header-logo-area" onClick={() => setIsProfileOpen(true)} style={{ cursor: 'pointer' }}>
              <svg viewBox="135.5 361.38 1000 356.39" fill="#ffffff" className="nike-header-logo" style={{ width: '42px', height: '15px' }}>
                <path d="M245.8075 717.62406c-29.79588-1.1837-54.1734-9.3368-73.23459-24.4796-3.63775-2.8928-12.30611-11.5663-15.21427-15.2245-7.72958-9.7193-12.98467-19.1785-16.48977-29.6734-10.7857-32.3061-5.23469-74.6989 15.87753-121.2243 18.0765-39.8316 45.96932-79.3366 94.63252-134.0508 7.16836-8.0511 28.51526-31.5969 28.65302-31.5969.051 0-1.11225 2.0153-2.57652 4.4694-12.65304 21.1938-23.47957 46.158-29.37751 67.7703-9.47448 34.6785-8.33163 64.4387 3.34693 87.5151 8.05611 15.898 21.86731 29.6684 37.3979 37.2806 27.18874 13.3214 66.9948 14.4235 115.60699 3.2245 3.34694-.7755 169.19363-44.801 368.55048-97.8366 199.35686-53.0408 362.49439-96.4029 362.51989-96.3672.056.046-463.16259 198.2599-703.62654 301.0914-38.08158 16.2806-48.26521 20.3928-66.16827 26.6785-45.76525 16.0714-86.76008 23.7398-119.89779 22.4235z"/>
              </svg>
            </div>
          ) : (
            <div className="header-search-bar-container">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                placeholder="Search collection..."
                className="luxury-search-input"
                autoFocus
              />
            </div>
          )}
          
          <div className="header-actions">
            <button className={`icon-btn-lux ${isSearchOpen ? 'active' : ''}`} onClick={toggleSearch} title="Search">
              {isSearchOpen ? <X size={16} /> : <Search size={16} />}
            </button>
            <button className="icon-btn-lux" onClick={() => setIsSavedOpen(true)} title="Saved Items" style={{ position: 'relative' }}>
              <Bookmark size={16} />
              {products.filter(p => p.hasSaved).length > 0 && (
                <span className="bag-count-indicator" style={{ background: '#000000', border: '1px solid #ffffff' }}>
                  {products.filter(p => p.hasSaved).length}
                </span>
              )}
            </button>
            <button className="icon-btn-lux bag-btn" onClick={() => setIsCartOpen(true)} title="Bag">
              <ShoppingBag size={16} />
              {totalBagItemsCount > 0 && (
                <span className="bag-count-indicator">{totalBagItemsCount}</span>
              )}
            </button>
          </div>
        </header>

        {/* Scrollable reels viewport */}
        <main
          ref={containerRef}
          className="reels-viewport-container"
          onScroll={handleScroll}
        >
          {products.length === 0 ? (
            <div className="no-search-results">
              <Search size={48} className="gold-text" />
              <h3>No matching apparel</h3>
              <p>Try searching for 'gown', 'trench', or 'streetwear'.</p>
              <button className="clear-search-btn" onClick={toggleSearch}>
                View All Items
              </button>
            </div>
          ) : (
            products.map((prod, index) => (
              <ReelCard
                key={prod.id}
                product={prod}
                isActive={index === activeIndex}
                onOpenReviews={() => setSelectedReviewProduct(prod)}
                onOpenDetails={() => setSelectedDetailsProduct(prod)}
                onAddToBag={handleAddToBag}
                onToggleLike={handleToggleLike}
                onToggleSave={handleToggleSave}
              />
            ))
          )}
        </main>

        {/* Global Floating Toast */}
        {toastMessage && (
          <div className="luxury-toast">
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Reviews Bottom Drawer */}
        {selectedReviewProduct && (
          <ReviewDrawer
            product={selectedReviewProduct}
            isOpen={!!selectedReviewProduct}
            onClose={() => setSelectedReviewProduct(null)}
            onAddReview={handleAddReview}
          />
        )}

        {/* Product Details Full Overlay */}
        {selectedDetailsProduct && (
          <ProductDetails
            product={selectedDetailsProduct}
            isOpen={!!selectedDetailsProduct}
            onClose={() => setSelectedDetailsProduct(null)}
          />
        )}

        {/* Shopping Bag Slider Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
        />

        {/* Profile Details Drawer */}
        <ProfileDrawer
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
        />

        {/* Saved Drawer */}
        <SavedDrawer
          isOpen={isSavedOpen}
          onClose={() => setIsSavedOpen(false)}
          products={products}
          onToggleSave={handleToggleSave}
          onAddToBag={handleAddToBag}
        />
      </div>
    </div>
  );
}
