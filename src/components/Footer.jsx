import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { BRAND } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="footer-logo-wrap" aria-label="Milan Pathak">
              <img src={logoImg} alt="Milan Pathak Logo" />
            </Link>
            <p style={{ fontSize: '0.92rem', marginBottom: 14, color: '#d1d5db' }}>
              <strong>{BRAND.message}</strong>
            </p>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>
              Helping businesses in Ahmedabad and worldwide build a powerful digital presence
              through creative graphics design, strategic digital marketing, and smart IT
              solutions.
            </p>
            <div className="social-row">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Facebook"
              >
                <Facebook size={17} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="YouTube"
              >
                <Youtube size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Milan Pathak</Link>
              </li>
              <li>
                <Link to="/portfolio">Our Portfolio</Link>
              </li>
              <li>
                <Link to="/contact">Get Free Consultation</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Our Services</h4>
            <ul className="footer-links">
              <li>
                <Link to="/digital-marketing">Digital Marketing Services</Link>
              </li>
              <li>
                <Link to="/it-solutions">IT Solutions &amp; Development</Link>
              </li>
              <li>
                <Link to="/graphics-design">Graphics Design Services</Link>
              </li>
              <li>
                <Link to="/digital-marketing">SEO &amp; Google Ads</Link>
              </li>
              <li>
                <Link to="/it-solutions">E-Commerce &amp; Mobile Apps</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact Information</h4>
            <ul className="footer-links">
              <li>
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                >
                  <Phone size={16} color="#E30613" />
                  <span>{BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                >
                  <Mail size={16} color="#E30613" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <MapPin size={16} color="#E30613" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>{BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{BRAND.copyright}</p>
          <div className="footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
