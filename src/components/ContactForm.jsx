import { useState } from 'react';
import { Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteData';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: ''
};

const SERVICE_OPTIONS = [
  'Digital Marketing (SEO / PPC / Social Media)',
  'Website Design & Development',
  'E-Commerce Store Development',
  'Mobile App Development',
  'Graphics Design & Branding (Identity, Logo, Indoor & Outdoor)',
  'Cloud Solutions / ERP / CRM / IT Support',
  'Complete Digital Growth Package'
];

export default function ContactForm({ title = 'Request a Free Consultation' }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter your phone or WhatsApp number.';
    } else if (form.phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.service) next.service = 'Please select a service.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  const buildWhatsAppLink = () => {
    const text = `Hello Milan Pathak,%0AName: ${encodeURIComponent(form.name || '-')}%0ACompany: ${encodeURIComponent(form.company || '-')}%0APhone: ${encodeURIComponent(form.phone || '-')}%0AService: ${encodeURIComponent(form.service || '-')}%0AMessage: ${encodeURIComponent(form.message || '-')}`;
    return `https://wa.me/${BRAND.phoneRaw}?text=${text}`;
  };

  if (submitted) {
    return (
      <div className="form-card" style={{ textAlign: 'center', padding: '48px 32px' }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'rgba(34, 197, 94, 0.12)',
            color: '#16a34a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 18px'
          }}
        >
          <CheckCircle2 size={34} />
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: 10 }}>Thank You, {form.name}!</h3>
        <p style={{ color: 'var(--text-muted)', maxWidth: 460, margin: '0 auto 24px' }}>
          Your inquiry for <strong>{form.service}</strong> has been prepared. For an instant
          response, send it directly via WhatsApp or email us at {BRAND.email}.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <a href={buildWhatsAppLink()} target="_blank" rel="noreferrer" className="btn btn-primary">
            <MessageCircle size={18} /> Send via WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setForm(INITIAL_FORM);
              setSubmitted(false);
            }}
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <h3 style={{ fontSize: '1.45rem', marginBottom: 6 }}>{title}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: 24 }}>
        Tell us about your project and we will get back to you within 24 hours.
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            className="form-control"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            placeholder="you@company.com"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone / WhatsApp Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="form-control"
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="company">Company Name</label>
          <input
            id="company"
            name="company"
            type="text"
            className="form-control"
            placeholder="Your business or brand"
            value={form.company}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="service">Service Required *</label>
        <select
          id="service"
          name="service"
          className="form-control"
          value={form.service}
          onChange={handleChange}
        >
          <option value="">Select a service...</option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && <span className="form-error">{errors.service}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="message">Project Details / Message *</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="form-control"
          placeholder="Describe your goals, timeline, or requirements..."
          value={form.message}
          onChange={handleChange}
        />
        {errors.message && <span className="form-error">{errors.message}</span>}
      </div>

      <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
        Send Inquiry <Send size={17} />
      </button>
    </form>
  );
}
