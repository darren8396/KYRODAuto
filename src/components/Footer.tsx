import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="logo-kyrod">KYROD</span>
            <span className="logo-auto">AUTO</span>
          </Link>
          <p className="footer-tagline">Where Precision Meets Passion.</p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="TikTok">TK</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigate</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>Auto Body Repair</li>
            <li>Paint & Refinishing</li>
            <li>Dent Removal / PDR</li>
            <li>Custom Wraps</li>
            <li>Accessories Install</li>
            <li>Detailing</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Hours</h4>
          <ul>
            <li>Mon – Fri: 8am – 6pm</li>
            <li>Saturday: 9am – 4pm</li>
            <li>Sunday: Closed</li>
          </ul>
          <h4 style={{ marginTop: '1.5rem' }}>Contact</h4>
          <ul>
            <li>📍 Eltham Park, St. Catherine, Jamaica</li>
            <li>📞 (876) 983-3640</li>
            <li>✉ info@kyrodzauto.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span>© {year} KYROD Auto. All rights reserved.</span>
          <span>Crafted with precision.</span>
        </div>
      </div>
    </footer>
  );
}
