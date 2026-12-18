import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from './services/products';
import { useCart } from './context/CartContext';

export default function Home() {
  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });
  const { addItem } = useCart();

  const featured = products.slice(0, 4);

  return (
    <main className="home-editorial">
      {/* 1. EDITORIAL COLLAGE HERO — Restored exact look */}
      <section className="editorial-hero">
        <motion.div
          className="hero-photo-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            className="bg-hero-img"
            src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1400&q=80"
            alt="Ceramic clay pots"
            style={{ opacity: 0.85 }}
          />
          <div className="hero-overlay">
                   <div className="hero-top-bar" style={{ color: '#F2E8DA' }}>
          <Link to="/shop" style={{ color: '#F2E8DA', textDecoration: 'none' }}>
            Collection
          </Link>
          <Link to="/shop" style={{ color: '#F2E8DA', fontWeight: 700, letterSpacing: '0.2em', textDecoration: 'none' }}>
            AETHER & CLAY
          </Link>
          <div style={{ display: 'flex', gap: 14 }}>
            <Link to="/shop" style={{ color: '#F2E8DA', textDecoration: 'none' }}>
              Wishlist
            </Link>
            <Link to="/checkout" style={{ color: '#F2E8DA', textDecoration: 'none' }}>
              Checkout
            </Link>
          </div>
        </div>

            <div className="hero-center-copy" style={{ textAlign: 'center', margin: 'auto' }}>
              <h1 style={{ color: '#F2E8DA', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 500 }}>
                PRODUCTS FOR THE SOUL
              </h1>
              <p style={{ color: '#F2E8DA', fontSize: 16 }}>
                Breathing new life into clay, scent & modern skin ritual
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
                <Link
                  to="/shop"
                  style={{
                    padding: '13px 32px',
                    borderRadius: 999,
                    border: '1px solid rgba(242,232,218,0.85)',
                    background: 'rgba(59,36,27,0.28)',
                    backdropFilter: 'blur(8px)',
                    color: '#F2E8DA',
                    fontSize: 14,
                  }}
                >
                  Shop now
                </Link>
              </div>
            </div>

            <div />
          </div>
        </motion.div>

        {/* Right collage column — About Us + palette */}
        <div className="hero-side-col">
          <div className="about-mini-card">
            <img
              src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=80"
              alt="Clay bowls"
            />
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.6 }}>
                About Us
              </div>
              <h3>Fired in Small Batches</h3>
              <p>
                Aether & Clay pairs mineral pigments with cold-pressed botanicals. Designed
                in Portland, tested for calm, sensitive skin.
              </p>
              <Link to="/shop" style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Shop Now →
              </Link>
            </div>
          </div>

          <div
  style={{
    background: '#3B241B',
    color: '#F2E8DA',
    borderRadius: 28,
    padding: 18,
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 14,
    alignItems: 'center',
  }}
>
  <img
    src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80"
    alt="Featured Serum"
    style={{
      width: '100%',
      height: 160,
      objectFit: 'cover',
      borderRadius: 18,
    }}
  />
  <div>
    <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8EC5FF', marginBottom: 6 }}>
      Featured Object
    </div>
    <h3 className="serif" style={{ fontSize: 24, marginBottom: 6 }}>
      The Barrier Serum
    </h3>
    <p style={{ fontSize: 12, opacity: 0.82, marginBottom: 12 }}>
      Ceramide & oat spatial drops. Small-batch studio skincare.
    </p>
    <Link to="/product/barrier-01" className="btn-small" style={{ background: '#8EC5FF', color: '#3B241B' }}>
      View Product →
    </Link>
  </div>
</div>
        </div>
      </section>

      {/* 2. FAVORITES PRODUCT ROW */}
      <section>
        <div className="fav-header">
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.65 }}>
              Favorites
            </div>
            <h2>Customer Ritual Staples</h2>
          </div>
          <Link to="/shop" className="btn-small">See All →</Link>
        </div>

        <div className="fav-grid">
          {featured.map((product, idx) => (
            <motion.article
              key={product.id}
              className="card-product"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
            >
              <Link to={`/product/${product.id}`} className="product-art" style={{ padding: 0, overflow: 'hidden' }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Link>
              <div>
                <h3 className="serif" style={{ fontSize: 22 }}>{product.name}</h3>
                <p style={{ fontSize: 12, opacity: 0.7 }}>{product.subtitle}</p>
              </div>
              <div className="price-row">
                <strong>${product.price}</strong>
                <button className="btn-small" onClick={() => addItem(product, product.sizes[0])}>
                  + Bag
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 3. THREE VERTICAL CATEGORY TILES (FIXED CANDLES IMAGE) */}
      <section className="category-tiles">
        <Link to="/shop" className="category-tile">
          <img
            src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80"
            alt="Vases and Scent"
          />
          <div className="category-tile-content">
            <h3>VASES</h3>
            <span>Cold-air perfumes & sculptural vessels →</span>
          </div>
        </Link>

        <Link to="/shop" className="category-tile">
          <img
            src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80"
            alt="Candles"
          />
          <div className="category-tile-content">
            <h3>CANDLES</h3>
            <span>Slow-burn ceramic studio candles →</span>
          </div>
        </Link>

        <Link to="/shop" className="category-tile">
          <img
            src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80"
            alt="Ceramics and Clay"
          />
          <div className="category-tile-content">
            <h3>CERAMICS</h3>
            <span>Raw ochre masks & hand-thrown bowls →</span>
          </div>
        </Link>
      </section>

      {/* 4. SPLIT STORY + FAQ SECTION */}
      <section className="story-faq-split">
        <div>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.65 }}>
            Our Process
          </div>
          <h2 className="serif" style={{ fontSize: '2.3rem', margin: '8px 0 14px' }}>
            Mineral Craft Meets Spatial Light
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.7, opacity: 0.8, marginBottom: 18 }}>
            Each object in the Aether & Clay collection is formulated around raw clay,
            cold-pressed seed oils, and breathable packaging. Guests can browse freely,
            build a bag, enter a delivery address, and test our fictitious checkout with
            an automatic 70% discount.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <img
              src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
              alt="Serum bottle"
              style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 16 }}
            />
            <img
              src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80"
              alt="Clay pot"
              style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 16 }}
            />
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.65 }}>
              FAQ & Journal
            </div>
            <Link to="/shop" className="btn-small" style={{ padding: '6px 12px' }}>
              All articles →
            </Link>
          </div>
          <h2 className="serif" style={{ fontSize: '2.3rem', margin: '8px 0 10px' }}>
            Common Questions
          </h2>
          <div className="faq-list">
            <details className="faq-item" open>
              <summary>How does the 70% discount work? <span>+</span></summary>
              <p>Every bag automatically recalculates at checkout so you pay 30% of the subtotal.</p>
            </details>
            <details className="faq-item">
              <summary>Is payment real? <span>+</span></summary>
              <p>No — this project uses a fictitious payment confirmation screen with shipping address capture.</p>
            </details>
            <details className="faq-item">
              <summary>How fast is delivery? <span>+</span></summary>
              <p>Spatial orders are packed in 24 hours with carbon-neutral studio shipping.</p>
            </details>
            <details className="faq-item">
              <summary>Can I remove items from my bag? <span>+</span></summary>
              <p>Yes, open the Bag drawer or Checkout summary to remove any item before paying.</p>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}