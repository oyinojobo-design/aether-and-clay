import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, subtotal, discountedTotal } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
          <motion.aside
            className="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 240 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <h2 className="serif" style={{ fontSize: 28 }}>Your Bag</h2>
              <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', fontSize: 18 }}>
                ✕
              </button>
            </div>

            {items.length === 0 ? (
              <p style={{ opacity: 0.65 }}>Your bag is currently empty.</p>
            ) : (
              <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
                {items.map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex', justifyContent: 'space-between',
                      padding: '14px 0', borderBottom: '1px solid rgba(59,36,27,0.12)',
                    }}
                  >
                    <div>
                      <strong>{item.name}</strong>
                      <div style={{ fontSize: 12, opacity: 0.7 }}>{item.size} · Qty {item.qty}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div>${(item.price * item.qty).toFixed(2)}</div>
                      <button
                        onClick={() => removeItem(item.key)}
                        style={{ background: 'none', color: '#8b3a2b', fontSize: 12, marginTop: 4 }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(59,36,27,0.2)' }}>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row" style={{ color: '#3B241B', fontWeight: 600 }}>
                <span>70% Discounted Total</span>
                <span>${discountedTotal.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                onClick={() => setIsOpen(false)}
                className="btn-pill"
                style={{ width: '100%', justifyContent: 'center', marginTop: 14 }}
              >
                Proceed to Checkout →
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}