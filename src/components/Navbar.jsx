import { Link, useLocation } from 'react-router';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { items, setIsOpen } = useCart();
  const location = useLocation();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <div className="announcement">
         70% Spatial Launch Discount Applied Automatically at Checkout 
      </div>
      <motion.nav
        className="navbar"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/" className="brand">aether & clay</Link>
        <div className="nav-links">
          <Link style={{ opacity: location.pathname === '/shop' ? 1 : 0.65 }} to="/shop">Shop All</Link>
          <Link style={{ opacity: location.pathname === '/checkout' ? 1 : 0.65 }} to="/checkout">Checkout</Link>
        </div>
        <button className="cart-btn" onClick={() => setIsOpen(true)}>
          Bag <span className="cart-badge">{count}</span>
        </button>
      </motion.nav>
    </>
  );
}