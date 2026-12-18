import { useState } from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { fetchProductById } from './services/products';
import { useCart } from './context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { data: product, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
  });
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const { addItem } = useCart();

  if (isLoading || !product) return <div className="shop-container">Loading object…</div>;

  const size = product.sizes[selectedSizeIdx];
  const livePrice = +(product.price * (size.multiplier || 1)).toFixed(2);

  return (
    <motion.section
      className="detail-layout"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <div className="thumb-col">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className={`thumb ${n === 0 ? 'active' : ''}`}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 14 }}
            />
          </div>
        ))}
      </div>

      <div className="detail-visual" style={{ overflow: 'hidden' }}>
        <motion.img
          src={product.image}
          alt={product.name}
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <div>
        <div style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.65, marginBottom: 12 }}>
          Shop / {product.category} / {product.name}
        </div>
        <span
          style={{
            display: 'inline-block', background: 'rgba(142,197,255,0.45)',
            padding: '5px 12px', borderRadius: 999, fontSize: 11, marginBottom: 12,
          }}
        >
          ● Back in stock
        </span>
        <h1 className="serif" style={{ fontSize: 'clamp(2.4rem, 4vw, 3.8rem)', marginBottom: 10 }}>
          {product.name}
        </h1>
        <div style={{ fontSize: 13, opacity: 0.75, marginBottom: 16 }}>
          ★★★★★ {product.rating} · {product.reviews} spatial reviews
        </div>
        <div style={{ fontSize: 28, fontWeight: 600, marginBottom: 6 }}>
          ${livePrice}
          <span style={{ fontSize: 13, fontWeight: 400, opacity: 0.7 }}> · {size.label}</span>
        </div>
        <p style={{ lineHeight: 1.7, opacity: 0.82, marginBottom: 14 }}>{product.description}</p>
        <p style={{ fontSize: 13, opacity: 0.7, marginBottom: 12 }}>{product.notes}</p>

        <div className="discount-callout">
          ✦ Checkout applies automatic 70% spatial launch discount
        </div>

        <div style={{ fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
          Size
        </div>
        <div className="size-pills">
          {product.sizes.map((s, i) => (
            <button
              key={s.label}
              className={`size-pill ${i === selectedSizeIdx ? 'active' : ''}`}
              onClick={() => setSelectedSizeIdx(i)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <button
          className="btn-pill"
          style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
          onClick={() => addItem(product, size)}
        >
          Add to Bag · ${livePrice}
        </button>

        <div style={{ marginTop: 18, fontSize: 12, opacity: 0.7 }}>
          Only {product.stockLeft} left · Free carbon-neutral shipping
        </div>
      </div>
    </motion.section>
  );
}