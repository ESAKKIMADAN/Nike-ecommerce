import React from 'react';
import { X, Bookmark, ShoppingBag, Trash2 } from 'lucide-react';

export default function SavedDrawer({ isOpen, onClose, products, onToggleSave, onAddToBag }) {
  if (!isOpen) return null;

  // Filter products that have been saved by the user
  const savedItems = products.filter(p => p.hasSaved);

  const handleMoveToBag = (product) => {
    // Add to cart bag
    onAddToBag({
      ...product,
      selectedSize: product.sizes[0],
      selectedColor: product.colors[0],
      quantity: 1
    });
    // Remove from saved list
    onToggleSave(product.id);
  };

  return (
    <div className="cart-drawer-backdrop" onClick={onClose}>
      <div className="cart-drawer-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer-header">
          <div className="header-title-area">
            <Bookmark size={20} />
            <h3 style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>Your Saved Items</h3>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="drawer-body">
          {savedItems.length === 0 ? (
            <div className="empty-cart-state" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '12px', padding: '24px', textAlign: 'center' }}>
              <Bookmark size={48} style={{ opacity: 0.3 }} />
              <h4 style={{ margin: 0, fontWeight: '700' }}>No Saved Items Yet</h4>
              <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Tap the bookmark icon on products to save them for later.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {savedItems.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: '12px', borderBottom: '1px solid #f1f3f5', paddingBottom: '16px' }}>
                  {/* Image */}
                  <img 
                    src={item.images[0]} 
                    alt={item.name} 
                    style={{ width: '70px', height: '90px', borderRadius: '8px', objectFit: 'cover', background: '#eee' }} 
                  />
                  
                  {/* Item Details */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>{item.name}</h4>
                      <p style={{ margin: '4px 0 0 0', fontSize: '13px', fontWeight: '600' }}>${item.price}</p>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                      <button 
                        onClick={() => handleMoveToBag(item)}
                        style={{
                          flex: 1,
                          background: '#000000',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '6px 10px',
                          fontSize: '11px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        <ShoppingBag size={12} />
                        <span>Move to Bag</span>
                      </button>

                      <button 
                        onClick={() => onToggleSave(item.id)}
                        style={{
                          background: 'none',
                          border: '1px solid #e9ecef',
                          borderRadius: '6px',
                          padding: '6px 10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          color: '#ff3b30'
                        }}
                        title="Remove from saved"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
