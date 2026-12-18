import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from './context/CartContext';

export default function Checkout() {
  const { items, subtotal, discountedTotal, savings, removeItem, clearCart } = useCart();
  const [address, setAddress] = useState({
    fullName: '',
    street: '',
    city: '',
    country: 'Nigeria',
    postal: '',
  });
  const [paid, setPaid] = useState(false);

  const handleFictitiousPayment = (e) => {
    e.preventDefault();
    if (!items.length) return alert('Your bag is empty.');
    if (!address.fullName || !address.street || !address.city) {
      return alert('Please complete your delivery address.');
    }
    setPaid(true);
  };

  if (paid) {
    return (
      <motion.section
        className="shop-container"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}
      >
        <div className="panel">
          <div className="hero-eyebrow">✦ Fictitious Payment Complete</div>
          <h1 className="serif" style={{ fontSize: '2.8rem', marginBottom: 12 }}>
            Order Confirmed
          </h1>
          <p style={{ opacity: 0.78, marginBottom: 16 }}>
            Thank you, <strong>{address.fullName}</strong>. Your spatial object is scheduled for delivery to{' '}
            {address.street}, {address.city}, {address.country}.
          </p>
          <p style={{ fontWeight: 700, marginBottom: 24 }}>
            Final Charged Amount (70% off): ${discountedTotal.toFixed(2)}
          </p>
          <button
            className="btn-pill"
            onClick={() => {
              clearCart();
              setPaid(false);
            }}
          >
            Return to Collection
          </button>
        </div>
      </motion.section>
    );
  }

  return (
    <section className="checkout-grid">
      <form className="panel" onSubmit={handleFictitiousPayment}>
        <h2 className="serif" style={{ fontSize: '2rem', marginBottom: 18 }}>
          Delivery & Fictitious Payment
        </h2>

        <div className="field">
          <label>Full Name</label>
          <input
            required
            placeholder="Ada Lovelace"
            value={address.fullName}
            onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Street Address</label>
          <input
            required
            placeholder="14 Spatial Studio Rd"
            value={address.street}
            onChange={(e) => setAddress({ ...address, street: e.target.value })}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="field">
            <label>City</label>
            <input
              required
              placeholder="Lagos"
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Postal Code</label>
            <input
              placeholder="100001"
              value={address.postal}
              onChange={(e) => setAddress({ ...address, postal: e.target.value })}
            />
          </div>
        </div>
        <div className="field">
          <label>Country</label>
          <input
            value={address.country}
            onChange={(e) => setAddress({ ...address, country: e.target.value })}
          />
        </div>

        <div
          style={{
            margin: '16px 0', padding: 14, borderRadius: 14,
            background: 'rgba(142,197,255,0.25)', border: '1px solid #8EC5FF',
            fontSize: 13,
          }}
        >
          ✦ Fictitious Payment Gateway · Card ending 2026 (No real charge)
        </div>

        <button className="btn-pill" style={{ width: '100%', justifyContent: 'center' }} type="submit">
          Pay ${discountedTotal.toFixed(2)} (70% Discounted)
        </button>
      </form>

      <div className="panel">
        <h2 className="serif" style={{ fontSize: '2rem', marginBottom: 18 }}>
          Order Summary
        </h2>

        {items.length === 0 ? (
          <p style={{ opacity: 0.7 }}>No items in cart yet.</p>
        ) : (
          items.map((item) => (
            <div
              key={item.key}
              style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '12px 0', borderBottom: '1px solid rgba(59,36,27,0.1)',
              }}
            >
              <div>
                <strong>{item.name}</strong>
                <div style={{ fontSize: 12, opacity: 0.7 }}>{item.size} × {item.qty}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div>${(item.price * item.qty).toFixed(2)}</div>
                <button
                  onClick={() => removeItem(item.key)}
                  style={{ background: 'none', fontSize: 11, color: '#8b3a2b' }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}

        <div style={{ marginTop: 18 }}>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row" style={{ color: '#1d5fa8' }}>
            <span>70% Spatial Discount</span>
            <span>-${savings.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping Address</span>
            <span>{address.city ? `${address.city}, ${address.country}` : 'Pending'}</span>
          </div>
          <div className="summary-row total-row">
            <span>Total Due</span>
            <span>${discountedTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}