import React, { useState } from 'react';
import { X, MapPin, CreditCard, User, ShieldCheck, Check } from 'lucide-react';

export default function ProfileDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [address, setAddress] = useState({
    street: "123 Innovation Way, Suite 500",
    city: "Portland",
    state: "OR",
    zip: "97204"
  });

  const [bank, setBank] = useState({
    bankName: "Chase Platinum Premium",
    accountNumber: "•••• •••• 9014",
    status: "Connected"
  });

  return (
    <div className="profile-page-backdrop" onClick={onClose}>
      <div className="profile-page-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer-header">
          <div className="header-title-area">
            <User size={20} />
            <h3 style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>Nike Member Profile</h3>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Profile details */}
        <div className="drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Avatar Profile Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: '#f8f9fa', padding: '16px', borderRadius: '12px' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: '#000000',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: '700'
            }}>
              AM
            </div>
            <div>
              <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '700' }}>Alex Mercer</h4>
              <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#666666' }}>Nike Plus Member • Since 2026</p>
            </div>
          </div>

          {/* Shipping Address */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h4 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#888888', margin: 0 }}>Saved Shipping Address</h4>
            <div style={{ border: '1px solid #eef0f2', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <MapPin size={18} style={{ color: '#000000', marginTop: '2px' }} />
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '13px', fontWeight: '500' }}>{address.street}</p>
                <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#555' }}>{address.city}, {address.state} {address.zip}</p>
                <p style={{ margin: '4px 0 0 0', fontSize: '11px', color: '#888' }}>United States</p>
              </div>
            </div>
          </div>

          {/* Connected Bank Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h4 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#888888', margin: 0 }}>Connected Bank Account</h4>
            
            {/* Visual Bank Card */}
            <div style={{
              background: 'linear-gradient(135deg, #111111 0%, #333333 100%)',
              borderRadius: '16px',
              padding: '20px',
              color: '#ffffff',
              position: 'relative',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '140px'
            }}>
              {/* Card top row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8 }}>Nike Membership Wallet</span>
                <span style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.5px' }}>CHASE ↗</span>
              </div>

              {/* Card middle info */}
              <div>
                <p style={{ margin: 0, fontSize: '14px', letterSpacing: '2px', fontFamily: 'monospace' }}>{bank.accountNumber}</p>
              </div>

              {/* Card bottom info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '9px', textTransform: 'uppercase', opacity: 0.6 }}>Card Holder</p>
                  <p style={{ margin: '2px 0 0 0', fontSize: '12px', fontWeight: '500' }}>Alex Mercer</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.15)', padding: '4px 8px', borderRadius: '20px' }}>
                  <ShieldCheck size={12} style={{ color: '#30d158' }} />
                  <span style={{ fontSize: '10px', fontWeight: '600', color: '#ffffff' }}>{bank.status}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Secure details notification */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(48, 209, 88, 0.1)',
            border: '1px solid rgba(48, 209, 88, 0.2)',
            padding: '12px',
            borderRadius: '10px',
            marginTop: 'auto'
          }}>
            <ShieldCheck size={16} style={{ color: '#30d158', flexShrink: 0 }} />
            <p style={{ margin: 0, fontSize: '11px', color: '#1a7531', lineHeight: '1.4' }}>
              Your profile address and Chase Bank connection are encrypted and protected by Nike Security Systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
