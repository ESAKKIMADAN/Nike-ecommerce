import React, { useRef, useEffect, useState } from 'react';
import { Heart, MessageSquare, Bookmark, ShoppingBag, Eye, Star, ChevronLeft, ChevronRight, MoreHorizontal, ArrowLeft, Camera, Send } from 'lucide-react';

export default function ReelCard({
  product,
  isActive,
  onOpenReviews,
  onOpenDetails,
  onAddToBag,
  onToggleLike,
  onToggleSave
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [lastTap, setLastTap] = useState(0);

  // Define slides: images first, video at the end
  const slides = [
    ...(product.images || []).map((img) => ({ type: 'image', url: img })),
    { type: 'video', url: product.videoUrl }
  ];

  // Reset slide to 0 when card becomes inactive
  useEffect(() => {
    if (!isActive) {
      setCurrentSlide(0);
    }
  }, [isActive]);

  // Auto change slide every 5 seconds if not clicked
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isActive, currentSlide, slides.length]);

  // Video play/pause effect based on active state and active slide
  useEffect(() => {
    if (videoRef.current) {
      const isVideoActive = isActive && slides[currentSlide]?.type === 'video';
      if (isVideoActive) {
        videoRef.current.currentTime = 0;
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setIsPlaying(true))
            .catch((err) => {
              console.log("Autoplay interrupted:", err);
              setIsPlaying(false);
            });
        }
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, [isActive, currentSlide]);

  const handleTap = (e) => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;

    if (now - lastTap < DOUBLE_PRESS_DELAY) {
      // Double tap: Like action
      if (!product.hasLiked) {
        onToggleLike(product.id);
      }
      setShowHeartOverlay(true);
      setTimeout(() => setShowHeartOverlay(false), 800);
    } else {
      // Single tap: Slide navigation based on click coordinates
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const width = rect.width;

      if (x < width * 0.3) {
        // Tap left: Previous slide
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      } else {
        // Tap right: Next slide
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }
    }
    setLastTap(now);
  };

  const handleAddToBagClick = () => {
    onAddToBag({
      ...product,
      selectedSize,
      selectedColor,
      quantity: 1
    });
  };

  return (
    <div className="reel-card-container">
      {/* Tap navigation wrapper containing Slide Assets */}
      <div className="slide-content-wrapper" onClick={handleTap}>
        {slides[currentSlide]?.type === 'image' ? (
          <img
            src={slides[currentSlide].url}
            alt={`${product.name} - slide ${currentSlide}`}
            className="reel-image-slide"
          />
        ) : (
          <video
            ref={videoRef}
            src={slides[currentSlide].url}
            loop
            playsInline
            webkit-playsinline="true"
            muted={true}
            className="reel-video"
          />
        )}
      </div>



      {/* Slide Indicators (Instagram story style dots) */}
      {/* Double Tap Heart Overlay */}
      {showHeartOverlay && (
        <div className="double-tap-heart-overlay">
          <Heart fill="#ff304f" stroke="#ff304f" size={100} className="animate-heart" />
        </div>
      )}

      {/* Dark overlay gradients */}
      <div className="gradient-overlay-top" />
      <div className="gradient-overlay-bottom" />

      {/* Right Interaction pill sidebar matching UI example */}
      <div className="right-interaction-pill-sidebar">
        {/* Three dots (Details trigger) */}
        <button className="pill-sidebar-icon-btn" onClick={onOpenDetails}>
          <MoreHorizontal size={22} stroke="#ffffff" />
        </button>

        {/* Heart / Like button */}
        <div className="pill-sidebar-item">
          <button 
            className={`pill-sidebar-icon-btn ${product.hasLiked ? 'liked' : ''}`}
            onClick={() => onToggleLike(product.id)}
          >
            <Heart size={22} fill={product.hasLiked ? "#ff304f" : "none"} stroke={product.hasLiked ? "#ff304f" : "#ffffff"} />
          </button>
          <span className="pill-sidebar-count">{product.likes + (product.hasLiked ? 1 : 0)}</span>
        </div>

        {/* Message / Review button */}
        <div className="pill-sidebar-item" onClick={onOpenReviews}>
          <button className="pill-sidebar-icon-btn">
            <MessageSquare size={22} stroke="#ffffff" />
          </button>
          <span className="pill-sidebar-count">{product.comments.length}</span>
        </div>

        {/* Save / Bookmark icon */}
        <div className="pill-sidebar-item">
          <button 
            className={`pill-sidebar-icon-btn ${product.hasSaved ? 'saved' : ''}`}
            onClick={() => onToggleSave(product.id)}
          >
            <Bookmark size={22} fill={product.hasSaved ? "#ffffff" : "none"} stroke="#ffffff" />
          </button>
          <span className="pill-sidebar-count">Save</span>
        </div>
      </div>

      {/* Bottom Info Overlay */}
      <div className="bottom-info-overlay">
        {/* Product Rating badge */}
        <div className="brand-rating-row">
          <div className="rating-badge-mini" onClick={onOpenReviews}>
            <Star size={11} fill="currentColor" className="star-filled" />
            <span>{product.rating}</span>
          </div>
        </div>

        {/* Product Title */}
        <h2 className="product-title">{product.name}</h2>

        {/* Price and Short description */}
        <div className="price-desc-container">
          <span className="product-price">${product.price}</span>
          <p className="product-short-desc">{product.description}</p>
        </div>

        {/* Selectors & Buy Area */}
        <div className="buying-panel">
          {/* Sizing options */}
          <div className="buying-selectors">
            <div className="size-selector">
              <span className="selector-label">Size:</span>
              <div className="selector-options">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    className={`selector-btn ${selectedSize === sz ? 'active' : ''}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div className="color-selector">
              <span className="selector-label">Color:</span>
              <div className="selector-options">
                {product.colors.map((col) => (
                  <button
                    key={col.name}
                    className={`color-dot-btn ${selectedColor.name === col.name ? 'active' : ''}`}
                    onClick={() => setSelectedColor(col)}
                    style={{ backgroundColor: col.value }}
                    title={col.name}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Add to Bag Button */}
          <button className="add-to-bag-cta" onClick={handleAddToBagClick}>
            <ShoppingBag size={16} />
            <span>Add to Bag</span>
          </button>
        </div>

        {/* Timeline Slider Progress matching UI example */}
        <div className="timeline-progress-container">
          <div 
            className="timeline-progress-fill" 
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          />
        </div>

      </div>
    </div>
  );
}
