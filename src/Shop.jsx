import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { fetchProducts } from './services/products';
import { useCart } from './context/CartContext';

const CATEGORIES = ['All', 'Serums', 'Clay & Ceramics', 'Scent', 'Candles', 'Vases & Scent'];

export default function Shop() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });
  const { addItem } = useCart();
  const [activeCat, setActiveCat] = useState('All');

  if (isLoading) return <div className="shop-container">Loading spatial catalog…</div>;

  const filtered =
    activeCat === 'All'
      ? products
      : products.filter((p) => p.category === activeCat);

  return (
    <section className="shop-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.65 }}>
            Full Catalog · {filtered.length} Objects
          </div>
          <h1 className="section-title serif" style={{ marginBottom: 0 }}>
            The Spatial Collection
          </h1>
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              style={{
                padding: '8px 16px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 600,
                background: activeCat === cat ? '#3B241B' : 'rgba(255,255,255,0.55)',
                color: activeCat === cat ? '#F2E8DA' : '#3B241B',
                border: '1px solid rgba(59,36,27,0.18)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-products">
        {filtered.map((product, idx) => (
          <motion.article
            key={product.id}
            className="card-product"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(idx * 0.03, 0.4) }}
          >
            <Link to={`/product/${product.id}`} className="product-art" style={{ padding: 0, overflow: 'hidden' }}>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <span
                style={{
                  position: 'absolute', top: 14, left: 14,
                  background: 'rgba(242,232,218,0.92)', padding: '4px 10px',
                  borderRadius: 999, fontSize: 11, color: '#3B241B',
                }}
              >
                ★ {product.rating} · {product.category}
              </span>
            </Link>

            <div>
              <h3 className="serif" style={{ fontSize: 22 }}>{product.name}</h3>
              <p style={{ fontSize: 12, opacity: 0.7 }}>{product.subtitle}</p>
            </div>

            <div className="price-row">
              <strong>${product.price}</strong>
              <button className="btn-small" onClick={() => addItem(product, product.sizes[0])}>
                + Add to Bag
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}