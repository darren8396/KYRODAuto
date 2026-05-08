import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCar, FaPaintBrush, FaTools, FaMagic, FaCogs, FaStar,
} from 'react-icons/fa';
import { services } from '../data/services';
import './Home.css';

const iconMap: Record<string, React.ReactElement> = {
  FaCar: <FaCar />,
  FaPaintBrush: <FaPaintBrush />,
  FaTools: <FaTools />,
  FaMagic: <FaMagic />,
  FaCogs: <FaCogs />,
  FaStar: <FaStar />,
};

const stats = [
  { value: '500+', label: 'Cars Serviced' },
  { value: '10+',  label: 'Years Experience' },
  { value: '6',    label: 'Specialties' },
  { value: '5★',   label: 'Avg. Rating' },
];

export default function Home() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const cards = cardsRef.current?.querySelectorAll('.fade-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="home">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />

        <div className="container hero-content">
          <p className="hero-eyebrow animate-1">Jamaica's Premier Auto Body & Accessories</p>
          <h1 className="hero-heading animate-2">
            <span className="heading-kyrod">KYROD</span>
            <br />
            <span className="heading-auto">AUTO</span>
          </h1>
          <p className="hero-sub animate-3">
            From precision body repair to custom wraps and accessories — we transform every vehicle into a statement.
          </p>
          <div className="hero-ctas animate-4">
            <Link to="/services" className="btn btn-primary">
              Explore Services
            </Link>
            <Link to="/shop" className="btn btn-outline">
              Shop Accessories →
            </Link>
          </div>
        </div>

        <div className="hero-scroll-hint animate-5">
          <span>scroll</span>
          <div className="scroll-line" />
        </div>

        <div className="hero-diagonal" />
      </section>

      {/* ── Stats Strip ── */}
      <section className="stats-strip">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div className="stat-item" key={s.label}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Services Teaser ── */}
      <section className="services-teaser">
        <div className="container">
          <div className="section-intro">
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Built for Every Build</h2>
            <p className="section-desc">
              Professional craftsmanship across the full spectrum of auto body and customization services.
            </p>
          </div>

          <div className="teaser-grid" ref={cardsRef}>
            {services.slice(0, 3).map((svc, i) => (
              <div
                className="teaser-card fade-card"
                key={svc.id}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="card-icon">{iconMap[svc.icon]}</div>
                <h3>{svc.title}</h3>
                <p>{svc.description}</p>
              </div>
            ))}
          </div>

          <div className="teaser-cta">
            <Link to="/services" className="btn btn-outline">
              View All 6 Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Shop Banner ── */}
      <section className="shop-banner">
        <div className="shop-banner-bg" />
        <div className="container shop-banner-content">
          <div>
            <p className="section-label">KYROD Accessories</p>
            <h2 className="section-title">Upgrade Your Ride</h2>
            <p className="shop-banner-desc">
              Hand-picked accessories for every make and model. Exterior, interior, lighting, and performance.
            </p>
          </div>
          <Link to="/shop" className="btn btn-gold">
            Browse the Shop →
          </Link>
        </div>
      </section>

      {/* ── CTA Band ── */}
      <section className="cta-band">
        <div className="container cta-band-inner">
          <h2>Ready to transform your ride?</h2>
          <p>Book a consultation — no obligation, just expertise.</p>
          <Link to="/contact" className="btn btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
