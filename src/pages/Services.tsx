import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCar, FaPaintBrush, FaTools, FaMagic, FaCogs, FaStar,
} from 'react-icons/fa';
import { services } from '../data/services';
import './Services.css';

const iconMap: Record<string, React.ReactElement> = {
  FaCar: <FaCar />,
  FaPaintBrush: <FaPaintBrush />,
  FaTools: <FaTools />,
  FaMagic: <FaMagic />,
  FaCogs: <FaCogs />,
  FaStar: <FaStar />,
};

export default function Services() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );

    const cards = gridRef.current?.querySelectorAll('.svc-card');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="services-page">
      {/* ── Page Hero ── */}
      <section className="page-hero">
        <div className="container">
          <p className="section-label animate-1">What We Offer</p>
          <h1 className="section-title animate-2">Our Services</h1>
          <p className="services-hero-sub animate-3">
            Precision craftsmanship, premium materials, and guaranteed results — across every service we offer.
          </p>
        </div>
      </section>

      {/* ── Service Cards Grid ── */}
      <section className="services-section">
        <div className="container">
          <div className="services-grid" ref={gridRef}>
            {services.map((svc, i) => (
              <div
                className="svc-card fade-card"
                key={svc.id}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="svc-card-inner">
                  <div className="svc-icon">{iconMap[svc.icon]}</div>
                  <div className="svc-num">0{svc.id}</div>
                  <h3>{svc.title}</h3>
                  <p className="svc-desc">{svc.description}</p>
                  <p className="svc-detail">{svc.detail}</p>
                  <div className="svc-divider" />
                  <Link to="/contact" className="svc-cta">
                    Request a Quote →
                  </Link>
                </div>
                <div className="svc-card-glow" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="services-bottom-cta">
        <div className="container">
          <h2>Not sure which service you need?</h2>
          <p>Our team will walk you through the best options for your vehicle and budget.</p>
          <Link to="/contact" className="btn btn-primary">Talk to an Expert</Link>
        </div>
      </section>
    </main>
  );
}
