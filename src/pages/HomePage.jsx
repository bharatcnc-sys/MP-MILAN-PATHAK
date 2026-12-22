import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Code2,
  Palette,
  ShieldCheck,
  Sparkles,
  Target,
  Cpu,
  Layers,
  Award,
  MessageSquareQuote,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  MessageCircle
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PortfolioGrid from '../components/PortfolioGrid';
import ContactForm from '../components/ContactForm';
import CtaBanner from '../components/CtaBanner';
import logoImg from '../assets/logo.png';
import {
  BRAND,
  MAJOR_CATEGORIES,
  WHY_CHOOSE_US,
  WORK_PROCESS,
  PORTFOLIO_ITEMS,
  FAQS
} from '../data/siteData';

const CATEGORY_ICONS = {
  'digital-marketing': TrendingUp,
  'it-solutions': Code2,
  'graphics-design': Palette
};

const FLOATING_HIGHLIGHTS = [
  {
    icon: TrendingUp,
    title: 'Performance Marketing',
    desc: 'ROI-driven SEO, Google Ads & Social Media growth.'
  },
  {
    icon: Code2,
    title: 'Smart IT & Web Apps',
    desc: 'React, WordPress, E-Commerce & Mobile Apps.'
  },
  {
    icon: Palette,
    title: 'Creative Brand Design',
    desc: 'Logos, Packaging, Brochures & Social Creatives.'
  },
  {
    icon: ShieldCheck,
    title: 'Reliable IT Support',
    desc: 'Cloud hosting, SSL security & ongoing maintenance.'
  }
];

const EXPERTISE_PILLARS = [
  {
    icon: Target,
    title: 'Search & Paid Growth',
    desc: 'Technical SEO, Google Ads, Meta & LinkedIn campaigns engineered for qualified leads.'
  },
  {
    icon: Cpu,
    title: 'Full-Stack Engineering',
    desc: 'Modern React frontends, PHP/WordPress platforms, Shopify/WooCommerce & Flutter apps.'
  },
  {
    icon: Layers,
    title: 'Visual Brand Systems',
    desc: 'Distinctive logos, print collateral, packaging, and high-converting UI/UX design.'
  },
  {
    icon: Award,
    title: 'Enterprise Cloud & CRM',
    desc: 'AWS, Azure, Google Cloud, Salesforce, HubSpot, Zoho & cybersecurity protection.'
  }
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <SeoHead
        title="Milan Pathak | Digital Marketing, Graphics Design & IT Solutions in Ahmedabad"
        description="Milan Pathak – Creative Ideas. Digital Growth. Smart IT Solutions. Digital Marketing Agency, SEO, Website Development, Graphics Design, and IT Solutions in Ahmedabad, Gujarat."
      />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div>
            <div className="hero-pill">
              <span>●</span> {BRAND.location} • {BRAND.tagline}
            </div>
            <h1>
              WE TRANSFORM YOUR IDEAS INTO <span className="text-red">DIGITAL SUCCESS.</span>
            </h1>
            <p className="hero-sub">
              Empowering businesses with innovative digital marketing, creative design, and
              intelligent IT solutions.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Get Free Consultation <ArrowRight size={18} />
              </Link>
              <a href="#services" className="btn btn-outline-white">
                Explore Our Services
              </a>
            </div>
            <div className="hero-trust">
              <div className="hero-trust-item">
                <CheckCircle2 size={16} color="#E30613" />
                <span>Digital Marketing &amp; SEO</span>
              </div>
              <div className="hero-trust-item">
                <CheckCircle2 size={16} color="#E30613" />
                <span>Web, App &amp; E-Commerce Dev</span>
              </div>
              <div className="hero-trust-item">
                <CheckCircle2 size={16} color="#E30613" />
                <span>Branding &amp; Graphics Design</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-card">
            <div className="hero-visual-header">
              <div className="hero-logo-box">
                <img src={logoImg} alt="Milan Pathak Brand Logo" />
              </div>
              <span className="hero-status-pill">● Growth &amp; Tech Partner</span>
            </div>

            <div className="hero-metrics-grid">
              <div className="hero-metric">
                <div className="hero-metric-label">Core Focus</div>
                <div className="hero-metric-value">360° Digital</div>
              </div>
              <div className="hero-metric">
                <div className="hero-metric-label">Headquarters</div>
                <div className="hero-metric-value">Ahmedabad, IN</div>
              </div>
            </div>

            <div className="hero-pillar-list">
              <Link to="/digital-marketing" className="hero-pillar">
                <span>01. Digital Marketing &amp; SEO</span>
                <ArrowRight size={16} color="#E30613" />
              </Link>
              <Link to="/it-solutions" className="hero-pillar">
                <span>02. IT Solutions &amp; Web/App Dev</span>
                <ArrowRight size={16} color="#E30613" />
              </Link>
              <Link to="/graphics-design" className="hero-pillar">
                <span>03. Creative Graphics &amp; Branding</span>
                <ArrowRight size={16} color="#E30613" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING OVERLAP FEATURE CARDS */}
      <section className="floating-cards-wrap">
        <div className="container">
          <div className="floating-cards-grid">
            {FLOATING_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="floating-card">
                  <div className="floating-icon">
                    <Icon size={25} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT MILAN PATHAK */}
      <section className="section">
        <div className="container about-grid">
          <div className="about-showcase">
            <div className="about-logo-frame">
              <img src={logoImg} alt="Milan Pathak Official Logo" />
              <p style={{ fontWeight: 700, color: 'var(--black)', fontSize: '0.95rem' }}>
                {BRAND.message}
              </p>
            </div>
            <div className="about-badge-float">
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', opacity: 0.75 }}>
                Based in
              </div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>Ahmedabad, Gujarat</div>
            </div>
          </div>

          <div>
            <span className="eyebrow">
              <Sparkles size={14} /> About Milan Pathak
            </span>
            <h2 className="section-title">CREATIVITY MEETS TECHNOLOGY.</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
              Milan Pathak is dedicated to helping businesses build a powerful digital presence
              through creative graphic design, strategic digital marketing, and innovative IT
              solutions.
            </p>
            <p style={{ color: 'var(--text-muted)' }}>
              Our mission is to deliver high-quality digital experiences that help brands grow,
              connect with customers, and achieve measurable business success.
            </p>

            <div className="checklist">
              {[
                'Creative Thinking',
                'Customer-Focused Approach',
                'Innovative Solutions',
                'Quality & Professionalism',
                'Business Growth Strategy',
                'Long-Term Support'
              ].map((point) => (
                <div key={point} className="checklist-item">
                  <CheckCircle2 size={18} color="#E30613" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <Link to="/about" className="btn btn-dark">
              Learn More About Us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* THREE MAJOR SERVICE CATEGORIES */}
      <section id="services" className="section bg-dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Services</span>
            <h2 className="section-title">
              Comprehensive Digital, Creative &amp; <span className="text-red">IT Solutions</span>
            </h2>
            <p className="section-subtitle">
              Everything your business needs to establish authority, attract customers, and scale
              with modern technology.
            </p>
          </div>

          <div className="grid-3">
            {MAJOR_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <div key={cat.id} className="dark-card">
                  <div className="icon-box">
                    <Icon size={26} />
                  </div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: 10 }}>{cat.title}</h3>
                  <p style={{ color: '#b4bac6', fontSize: '0.94rem', marginBottom: 18 }}>
                    {cat.summary}
                  </p>
                  <div className="service-tags" style={{ marginBottom: 24 }}>
                    {cat.highlights.map((h) => (
                      <span key={h} className="service-tag">
                        {h}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={cat.path}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      color: '#ff4d58',
                      fontWeight: 700,
                      fontSize: '0.92rem'
                    }}
                  >
                    Explore {cat.title} <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR EXPERTISE */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Expertise</span>
            <h2 className="section-title">Built for Modern Businesses &amp; Global Standards</h2>
            <p className="section-subtitle">
              Combining strategic marketing intelligence, full-stack engineering, and memorable
              visual craft under one roof.
            </p>
          </div>

          <div className="grid-4">
            {EXPERTISE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card">
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Why Choose Us?</span>
            <h2 className="section-title">Why Businesses Partner With Milan Pathak</h2>
            <p className="section-subtitle">
              Transparent execution, modern technology, and a relentless focus on measurable ROI.
            </p>
          </div>

          <div className="grid-4">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div key={item.title} className="card">
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    color: 'var(--red)',
                    marginBottom: 10
                  }}
                >
                  0{idx + 1}
                </div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Featured Projects</span>
            <h2 className="section-title">Sample Portfolio Showcase</h2>
            <p className="section-subtitle">
              Explore sample project placeholders across web development, branding, e-commerce,
              graphics design, and digital marketing.
            </p>
          </div>

          <PortfolioGrid items={PORTFOLIO_ITEMS.slice(0, 3)} />

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/portfolio" className="btn btn-dark">
              View Full Portfolio <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* OUR WORK PROCESS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Work Process</span>
            <h2 className="section-title">A Proven 4-Step Path to Digital Growth</h2>
            <p className="section-subtitle">
              Structured collaboration from initial discovery to launch and long-term scaling.
            </p>
          </div>

          <div className="process-grid">
            {WORK_PROCESS.map((step) => (
              <div key={step.step} className="process-step">
                <div className="process-num">{step.step}</div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: 8 }}>{step.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS (Placeholder-safe per instructions) */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Client Testimonials</span>
            <h2 className="section-title">Trusted by Growing Businesses</h2>
            <p className="section-subtitle">
              Verified client reviews and success stories will be published here as projects go
              live.
            </p>
          </div>

          <div className="grid-3">
            {[
              'Digital Marketing & SEO Client Slot',
              'Website & E-Commerce Client Slot',
              'Branding & Graphics Design Client Slot'
            ].map((slot) => (
              <div key={slot} className="card">
                <MessageSquareQuote size={28} color="#E30613" style={{ marginBottom: 14 }} />
                <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', marginBottom: 18 }}>
                  &ldquo;Sample testimonial placeholder reserved for verified client feedback.
                  We never publish fabricated reviews or invented client names.&rdquo;
                </p>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{slot}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Verified Client Feedback Coming Soon
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section-title">Common Questions Answered</h2>
          </div>

          <div className="faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={19}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{faq.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT US SECTION */}
      <section className="section bg-light">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Contact Us</span>
              <h2 className="section-title">Let&apos;s Discuss Your Next Digital Project</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>
                Reach out for a free consultation on Digital Marketing, Website &amp; App
                Development, or Creative Graphics Design.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="card"
                  style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 16 }}
                >
                  <div className="icon-box" style={{ marginBottom: 0 }}>
                    <Phone size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Phone / WhatsApp
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{BRAND.phone}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="card"
                  style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 16 }}
                >
                  <div className="icon-box" style={{ marginBottom: 0 }}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email</div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{BRAND.email}</div>
                  </div>
                </a>

                <div
                  className="card"
                  style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 16 }}
                >
                  <div className="icon-box" style={{ marginBottom: 0 }}>
                    <MapPin size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location</div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{BRAND.location}</div>
                  </div>
                </div>
              </div>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark"
              >
                <MessageCircle size={18} /> Instant WhatsApp Consultation
              </a>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
