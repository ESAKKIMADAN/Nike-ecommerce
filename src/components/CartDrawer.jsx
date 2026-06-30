import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, CheckCircle } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) {
  if (!isOpen) return null;

  const [checkoutStep, setCheckoutStep] = useState('cart'); // cart, checkout, success

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    setCheckoutStep('checkout');
    setTimeout(() => {
      setCheckoutStep('success');
      onClearCart();
    }, 2000);
  };

  return (
    <div className="cart-drawer-backdrop" onClick={onClose}>
      <div className="cart-drawer-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer-header">
          <div className="header-title-area">
            <ShoppingBag size={20} className="gold-text" />
            <h3>Your Nike Bag ({cartItems.length})</h3>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {checkoutStep === 'cart' && (
          <>
            {/* Cart Body */}
            <div className="cart-body">
              {cartItems.length === 0 ? (
                <div className="empty-cart-container">
                  <ShoppingBag size={64} className="empty-cart-icon" />
                  <p>Your shopping bag is empty.</p>
                  <button className="start-shopping-btn" onClick={onClose}>
                    Explore Collection
                  </button>
                </div>
              ) : (
                <div className="cart-items-list">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="cart-item-card">
                      <div className="item-media-container">
                        {/* Since it might be a video URL or image, we show a sleek style block */}
                        {item.videoUrl ? (
                          <video src={item.videoUrl} muted className="item-thumbnail-video" />
                        ) : (
                          <div className="item-thumbnail-placeholder" />
                        )}
                      </div>
                      <div className="item-details">
                        <div className="item-name-row">
                          <h4>{item.name}</h4>
                          <button
                            className="remove-item-btn"
                            onClick={() => onRemoveItem(idx)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="item-options">
                          <span>Size: {item.selectedSize}</span>
                          <span className="color-indicator-row">
                            Color:{" "}
                            <span
                              className="color-dot"
                              style={{ backgroundColor: item.selectedColor.value }}
                            />
                            {item.selectedColor.name}
                          </span>
                        </div>
                        <div className="price-qty-row">
                          <span className="item-price">${item.price}</span>
                          <div className="quantity-controller">
                            <button
                              onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                              className="qty-btn"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="qty-value">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                              className="qty-btn"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Summary & Checkout Button */}
            {cartItems.length > 0 && (
              <div className="cart-footer">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Complimentary" : `$${shipping}`}</span>
                </div>
                <div className="divider" />
                <div className="summary-row total-row">
                  <span>Total Due</span>
                  <span className="gold-text">${total}</span>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>
                  Proceed to Secure Checkout
                </button>
              </div>
            )}
          </>
        )}

        {checkoutStep === 'checkout' && (
          <div className="checkout-loading-screen">
            <div className="spinner" />
            <h3>Securing Your Order...</h3>
            <p>Authorizing premium checkout details.</p>
          </div>
        )}

        {checkoutStep === 'success' && (
          <div className="checkout-success-screen">
            <CheckCircle size={64} className="success-icon" />
            <h2>Order Placed Successfully!</h2>
            <p>Your fashion couture collection has been reserved. A confirmation email and tracking number are on their way.</p>
            <button
              className="continue-btn"
              onClick={() => {
                setCheckoutStep('cart');
                onClose();
              }}
            >
              Continue Scrolling
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
