import React from 'react';
import { X, Check, Award, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

export default function ProductDetails({ product, isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="details-modal-backdrop" onClick={onClose}>
      <div className="details-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h3>Product Specifications</h3>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <h2 className="product-title-lux">{product.name}</h2>
          <div className="lux-badge">NIKE LIMITED COLLECTION</div>

          <p className="product-long-desc">{product.description}</p>

          <div className="spec-section">
            <h4>Highlights</h4>
            <ul className="spec-list">
              <li><Check size={16} className="gold-text" /> Handcrafted from selected premium fibers.</li>
              <li><Check size={16} className="gold-text" /> Breathable feel & dynamic drape structure.</li>
              <li><Check size={16} className="gold-text" /> Double-stitched seams for extra durability.</li>
            </ul>
          </div>

          <div className="spec-section">
            <h4>Materials & Care</h4>
            <div className="materials-box">
              <p><strong>Composition:</strong> 85% Cashmere / Premium Satin, 15% Organic Mulberry Silk.</p>
              <p><strong>Care Instructions:</strong> Dry clean only. Iron on low heat. Store in dust bag.</p>
            </div>
          </div>

          {/* Premium Value Props */}
          <div className="premium-props-grid">
            <div className="prop-card">
              <Award size={20} className="gold-text" />
              <h5>Certified Authentic</h5>
              <p>100% genuine luxury couture collection.</p>
            </div>
            <div className="prop-card">
              <ShieldCheck size={20} className="gold-text" />
              <h5>Secure Logistics</h5>
              <p>Insured courier service with digital tracking.</p>
            </div>
            <div className="prop-card">
              <RefreshCw size={20} className="gold-text" />
              <h5>Easy Returns</h5>
              <p>Complimentary returns within 30 days of delivery.</p>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
}
