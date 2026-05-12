import { useState, useEffect, useRef } from 'react';
import { products, type Product } from '../data/products';
import './Shop.css';

type Category = 'All' | 'Exterior' | 'Interior' | 'Lighting' | 'Performance';
const CATEGORIES: Category[] = ['All', 'Exterior', 'Interior', 'Lighting', 'Performance'];

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="stars" aria-label={`${rating} stars`}>
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="product-card">
      <div className="product-coming-soon-overlay">
        <span className="product-coming-soon-label">Coming Soon</span>
      </div>
      <div className="product-img" style={{ background: product.gradient }}>
        {product.badge && (
          <span className={`product-badge badge-${product.badge.toLowerCase()}`}>
            {product.badge}
          </span>
        )}
        <div className="product-img-inner">
          <div className="product-icon-placeholder">
            <span>{product.name.charAt(0)}</span>
          </div>
        </div>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>

        <div className="product-meta">
          <StarRating rating={product.rating} />
          <span className="product-reviews">({product.reviews})</span>
        </div>

        <div className="product-price-row">
          <span className="product-price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="product-original">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>

        <button className="btn-view" aria-label={`View details for ${product.name}`} disabled>
          View Details
        </button>
      </div>
    </div>
  );
}

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.08 }
    );

    const cards = gridRef.current?.querySelectorAll('.product-card');
    cards?.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [activeCategory]);

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <main className="shop-page">
      {/* ── Shop Hero ── */}
      <section className="shop-hero">
        <div className="shop-hero-bg" />
        <div className="container shop-hero-content">
          <p className="section-label animate-1">KYROD Accessories</p>
          <h1 className="section-title animate-2">Upgrade Your Ride</h1>
          <p className="shop-hero-sub animate-3">
            Hand-picked parts and accessories for every make and model — interior, exterior, lighting, and performance.
          </p>
        </div>
      </section>

      {/* ── Filter Bar ── */}
      <div className="filter-bar">
        <div className="container filter-inner">
          <span className="filter-label">Filter:</span>
          <div className="filter-tabs" role="tablist">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="filter-count">{filtered.length} items</span>
        </div>
      </div>

      {/* ── Product Grid ── */}
      <section className="shop-grid-section">
        <div className="container">
          <div className="product-grid" ref={gridRef} key={activeCategory}>
            {filtered.map((product, i) => (
              <div
                key={product.id}
                className="product-card-wrap fade-card"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="no-results">
              <p>No products in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Shop CTA ── */}
      <section className="shop-bottom-cta">
        <div className="container shop-cta-inner">
          <div>
            <h2>Need professional installation?</h2>
            <p>We install everything we sell. Book a service appointment today.</p>
          </div>
          <a href="/contact" className="btn btn-primary">Book Installation</a>
        </div>
      </section>
    </main>
  );
}
