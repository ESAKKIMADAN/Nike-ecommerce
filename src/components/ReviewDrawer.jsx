import React, { useState } from 'react';
import { X, Star, Upload, Video, Image as ImageIcon, Send, MessageSquare } from 'lucide-react';

export default function ReviewDrawer({ product, isOpen, onClose, onAddReview }) {
  if (!isOpen) return null;

  const [rating, setRating] = useState(5);
  const [commentText, setCommentText] = useState("");
  const [reviews, setReviews] = useState(product.comments || []);
  const [mediaType, setMediaType] = useState("none"); // none, image, video
  const [selectedMediaUrl, setSelectedMediaUrl] = useState("");
  const [activeMediaPreview, setActiveMediaPreview] = useState(null); // To view review image/video full screen

  const handleRatingSelect = (val) => {
    setRating(val);
  };

  const handleMediaUploadType = (type) => {
    setMediaType(type);
    if (type === 'image') {
      // Mock an Unsplash image
      setSelectedMediaUrl("https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600");
    } else if (type === 'video') {
      // Mock a mixkit video
      setSelectedMediaUrl("https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-posing-40184-large.mp4");
    } else {
      setSelectedMediaUrl("");
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newRev = {
      id: Date.now(),
      user: "You (Guest User)",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
      rating: rating,
      text: commentText,
      media: selectedMediaUrl ? [{ type: mediaType, url: selectedMediaUrl }] : [],
      date: "Just now"
    };

    const updated = [newRev, ...reviews];
    setReviews(updated);
    onAddReview(product.id, newRev);

    // Reset form
    setCommentText("");
    setRating(5);
    setMediaType("none");
    setSelectedMediaUrl("");
  };

  return (
    <div className="review-drawer-backdrop" onClick={onClose}>
      <div className="review-drawer-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer-header">
          <div className="header-title-area">
            <MessageSquare size={20} className="gold-text" />
            <h3>Reviews & Feedback ({reviews.length})</h3>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Product Brief */}
        <div className="drawer-product-summary">
          <div className="summary-info">
            <h4>{product.name}</h4>
            <div className="rating-info">
              <Star size={16} fill="currentColor" className="star-filled" />
              <span>{product.rating} / 5.0</span>
            </div>
          </div>
          <div className="summary-price">${product.price}</div>
        </div>

        {/* Scrollable Reviews List */}
        <div className="drawer-body">
          <div className="reviews-list">
            {reviews.length === 0 ? (
              <div className="no-reviews">No reviews yet. Be the first to share your thoughts!</div>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="review-card">
                  <div className="review-card-header">
                    <img src={rev.avatar} alt={rev.user} className="user-avatar" />
                    <div className="user-info-area">
                      <span className="user-name">{rev.user}</span>
                      <span className="review-date">{rev.date}</span>
                    </div>
                    <div className="review-stars">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          fill={i < rev.rating ? "currentColor" : "none"}
                          className={i < rev.rating ? "star-filled" : "star-empty"}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="review-text">{rev.text}</p>

                  {/* User Review Media (Pictures/Videos) */}
                  {rev.media && rev.media.length > 0 && (
                    <div className="review-media-grid">
                      {rev.media.map((med, idx) => (
                        <div
                          key={idx}
                          className="review-media-wrapper"
                          onClick={() => setActiveMediaPreview(med)}
                        >
                          {med.type === 'image' ? (
                            <img src={med.url} alt="Review attachment" className="review-img" />
                          ) : (
                            <div className="video-thumb-container">
                              <video src={med.url} muted className="review-video-thumb" />
                              <div className="play-icon-overlay">
                                <Video size={16} />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Add Review Form */}
          <form className="add-review-form" onSubmit={handleSubmitReview}>
            <h4>Share Your Styling Experience</h4>
            
            {/* Rating Selector */}
            <div className="rating-select-container">
              <span className="rating-label">Your Rating:</span>
              <div className="rating-stars-select">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => handleRatingSelect(val)}
                    className="rating-star-btn"
                  >
                    <Star
                      size={20}
                      fill={val <= rating ? "currentColor" : "none"}
                      className={val <= rating ? "star-filled" : "star-empty"}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Comment input */}
            <div className="comment-input-wrapper">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write your review here..."
                required
                rows={3}
                className="review-textarea"
              />
            </div>

            {/* File Attachment Simulation */}
            <div className="attachment-selector">
              <span className="attachment-label">Attach Style Proof:</span>
              <div className="attachment-buttons">
                <button
                  type="button"
                  onClick={() => handleMediaUploadType('image')}
                  className={`attach-btn ${mediaType === 'image' ? 'active' : ''}`}
                >
                  <ImageIcon size={16} />
                  <span>Add Photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleMediaUploadType('video')}
                  className={`attach-btn ${mediaType === 'video' ? 'active' : ''}`}
                >
                  <Video size={16} />
                  <span>Add Video Reel</span>
                </button>
                {mediaType !== 'none' && (
                  <button
                    type="button"
                    onClick={() => handleMediaUploadType('none')}
                    className="clear-attach-btn"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            {/* Mock Media Preview */}
            {mediaType !== 'none' && selectedMediaUrl && (
              <div className="selected-media-preview-container">
                {mediaType === 'image' ? (
                  <img src={selectedMediaUrl} alt="Attached Preview" className="attached-preview-img" />
                ) : (
                  <video src={selectedMediaUrl} muted controls className="attached-preview-video" />
                )}
                <span className="attached-label">Mock Attachment Loaded</span>
              </div>
            )}

            <button type="submit" className="submit-review-btn">
              <Send size={16} />
              <span>Submit Review</span>
            </button>
          </form>
        </div>
      </div>

      {/* Media Overlay Lightbox Modal */}
      {activeMediaPreview && (
        <div className="media-lightbox" onClick={() => setActiveMediaPreview(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setActiveMediaPreview(null)}>
              <X size={28} />
            </button>
            {activeMediaPreview.type === 'image' ? (
              <img src={activeMediaPreview.url} alt="Expanded Review" className="lightbox-img" />
            ) : (
              <video src={activeMediaPreview.url} controls autoPlay loop className="lightbox-video" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
