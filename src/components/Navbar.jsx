import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  Code2,
  Palette,
  ArrowRight
} from 'lucide-react';
import logoImg from '../assets/logo.png';
import { BRAND } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isServiceActive =
    pathname === '/digital-marketing' ||
    pathname === '/it-solutions' ||
    pathname === '/graphics-design';

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <a href={`tel:${BRAND.phoneRaw}`} className="topbar-item">
              <Phone size={14} color="#E30613" />
              <span>{BRAND.phone}</span>
            </a>
            <a href={`mailto:${BRAND.email}`} className="topbar-item">
              <Mail size={14} color="#E30613" />
              <span>{BRAND.email}</span>
            </a>
            <span className="topbar-item">
              <MapPin size={14} color="#E30613" />
              <span>{BRAND.location}</span>
            </span>
          </div>
          <div className="topbar-right">
            <span className="topbar-badge">
              <span className="topbar-dot" />
              {BRAND.tagline}
            </span>
          </div>
        </div>
      </div>

      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand-logo" aria-label="Milan Pathak Home">
            <img src={logoImg} alt="Milan Pathak Logo" />
            <div className="brand-text-group">
              <span className="brand-name">MILAN PATHAK</span>
              <span className="brand-tagline">Digital • Design • IT</span>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Main Navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              About Us
            </NavLink>

            <div className="nav-dropdown">
              <button
                type="button"
                className={`nav-link ${isServiceActive ? 'active' : ''}`}
                style={{ background: isServiceActive ? 'var(--red-soft)' : 'transparent', border: 'none', cursor: 'pointer' }}
              >
                Services <ChevronDown size={15} />
              </button>
              <div className="nav-dropdown-menu">
                <Link to="/digital-marketing" className="dropdown-item">
                  <TrendingUp size={17} color="#E30613" />
                  <span>Digital Marketing</span>
                </Link>
                <Link to="/it-solutions" className="dropdown-item">
                  <Code2 size={17} color="#E30613" />
                  <span>IT Solutions &amp; Dev</span>
                </Link>
                <Link to="/graphics-design" className="dropdown-item">
                  <Palette size={17} color="#E30613" />
                  <span>Graphics Design</span>
                </Link>
              </div>
            </div>

            <NavLink to="/portfolio" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Portfolio
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Contact
            </NavLink>
          </nav>

          <div className="nav-actions">
            <Link to="/contact" className="btn btn-primary">
              Get Free Consultation <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <NavLink to="/" end className="mobile-nav-link">
          Home
        </NavLink>
        <NavLink to="/about" className="mobile-nav-link">
          About Us
        </NavLink>
        <NavLink to="/digital-marketing" className="mobile-nav-link">
          Digital Marketing Services
        </NavLink>
        <NavLink to="/it-solutions" className="mobile-nav-link">
          IT Solutions &amp; Development
        </NavLink>
        <NavLink to="/graphics-design" className="mobile-nav-link">
          Graphics Design Services
        </NavLink>
        <NavLink to="/portfolio" className="mobile-nav-link">
          Portfolio
        </NavLink>
        <NavLink to="/contact" className="mobile-nav-link">
          Contact Us
        </NavLink>
        <Link to="/contact" className="btn btn-primary" style={{ marginTop: 14 }}>
          Get Free Consultation <ArrowRight size={16} />
        </Link>
      </div>
    </>
  );
}
