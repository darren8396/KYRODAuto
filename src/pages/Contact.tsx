import { useState, useEffect, type FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import './Contact.css';

const SERVICE_OPTIONS = [
  'Auto Body Repair',
  'Paint & Refinishing',
  'Dent Removal / PDR',
  'Custom Wraps & Graphics',
  'Accessories Installation',
  'Detailing',
  'Other / Not Sure',
];

type ModalState = null | 'success' | 'error';

const EMPTY_FORM = { name: '', email: '', phone: '', service: '', message: '' };

type FieldErrors = Partial<Record<'name' | 'email' | 'message', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: typeof EMPTY_FORM): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.message.trim()) {
    errors.message = 'Please tell us how we can help.';
  } else if (form.message.trim().length < 10) {
    errors.message = 'Please add a little more detail (at least 10 characters).';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modal, setModal] = useState<ModalState>(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase.from('contact_submissions').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      service: form.service || null,
      message: form.message.trim(),
    });
    setIsSubmitting(false);
    setModal(error ? 'error' : 'success');
  };

  const closeModal = (reset: boolean) => {
    setModal(null);
    if (reset) {
      setForm(EMPTY_FORM);
      setErrors({});
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear a field's error as soon as the user edits it.
    setErrors((prev) => {
      if (!(name in prev)) return prev;
      const next = { ...prev };
      delete next[name as keyof FieldErrors];
      return next;
    });
  };

  return (
    <main className="contact-page">
      {/* ── Modal ── */}
      {modal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-box">
            {modal === 'success' ? (
              <>
                <div className="modal-icon modal-icon--success">✓</div>
                <h3 className="modal-title">Message Sent!</h3>
                <p className="modal-body">Thanks for reaching out. We'll get back to you within one business day.</p>
                <button className="btn btn-primary modal-btn" onClick={() => closeModal(true)}>
                  Done
                </button>
              </>
            ) : (
              <>
                <div className="modal-icon modal-icon--error">✕</div>
                <h3 className="modal-title">Something Went Wrong</h3>
                <p className="modal-body">We couldn't send your message. Please try again or call us directly at <a href="tel:+18769833640">(876) 983-3640</a>.</p>
                <button className="btn btn-primary modal-btn" onClick={() => closeModal(false)}>
                  Try Again
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── Page Hero ── */}
      <section className="page-hero">
        <div className="container">
          <p className="section-label animate-1">Get In Touch</p>
          <h1 className="section-title animate-2">Contact Us</h1>
          <p className="contact-hero-sub animate-3">
            Questions, quotes, or just want to talk cars — we're here for it.
          </p>
        </div>
      </section>

      {/* ── Contact Body ── */}
      <section className="contact-section">
        <div className="container contact-layout">

          {/* Left: Form */}
          <div className="contact-form-wrap">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <h2 className="form-heading">Send a Message</h2>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p className="field-error" id="name-error">{errors.name}</p>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(876) 983-3640"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p className="field-error" id="email-error">{errors.email}</p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="service">Service of Interest</label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                >
                  <option value="">— Select a service —</option>
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your vehicle and what you need..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p className="field-error" id="message-error">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary form-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Right: Info Panel */}
          <aside className="contact-info">
            <div className="info-card">
              <h3>Visit Us</h3>
              <div className="info-map-placeholder">
                <div className="map-pin">📍</div>
                <span>Eltham Park, St. Catherine, Jamaica</span>
              </div>
            </div>

            <div className="info-card">
              <h3>Contact Details</h3>
              <ul className="info-list">
                <li>
                  <span className="info-label">Phone</span>
                  <a href="tel:+18769833640">(876) 983-3640</a>
                </li>
                <li>
                  <span className="info-label">Email</span>
                  <a href="mailto:info@kyrodzauto.com">info@kyrodzauto.com</a>
                </li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Business Hours</h3>
              <ul className="hours-list">
                <li><span>Mon – Fri</span><span>8:00 AM – 6:00 PM</span></li>
                <li><span>Saturday</span><span>9:00 AM – 4:00 PM</span></li>
                <li className="closed"><span>Sunday</span><span>Closed</span></li>
              </ul>
            </div>

            <div className="info-card info-card--accent">
              <h3>Free Estimates</h3>
              <p>Walk-ins welcome for estimates. No appointment needed Mon–Fri before 5pm.</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
