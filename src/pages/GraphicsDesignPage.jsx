import { Link } from 'react-router-dom';
import {
  PenTool,
  CreditCard,
  BookOpen,
  FileImage,
  Share2,
  Instagram,
  Megaphone,
  Presentation,
  Package,
  Flag,
  Briefcase,
  ArrowRight,
  Award,
  CheckCircle2
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PortfolioGrid from '../components/PortfolioGrid';
import CtaBanner from '../components/CtaBanner';
import { BRANDING_SERVICE, GRAPHICS_DESIGN_SERVICES, PORTFOLIO_ITEMS } from '../data/siteData';

const ICONS = [
  PenTool,
  CreditCard,
  BookOpen,
  FileImage,
  Share2,
  Instagram,
  Megaphone,
  Presentation,
  Package,
  Flag,
  Briefcase
];

export default function GraphicsDesignPage() {
  const creativePortfolio = PORTFOLIO_ITEMS.filter(
    (item) => item.category === 'Graphic Design' || item.category === 'Branding'
  );

  return (
    <>
      <SeoHead
        title="Graphics Design Services Ahmedabad | Logo Design & Branding – Milan Pathak"
        description="Creative Graphic Designer in Ahmedabad: Logo Design & Branding, Business Cards, Brochures, Flyers, Social Media Creatives, Packaging, Banners & Marketing Collateral."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Creative Graphics Design</span>
          <h1>Visual Identities That Command Attention</h1>
          <p>
            Distinctive logos, print collateral, packaging, and digital creatives crafted to
            elevate your brand across every touchpoint.
          </p>
          <div style={{ marginTop: 26 }}>
            <Link to="/contact" className="btn btn-primary">
              Start a Design Project <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Design &amp; Branding Studio</span>
            <h2 className="section-title">Branding &amp; Creative Design Services</h2>
            <p className="section-subtitle">
              From comprehensive brand identity development and indoor/outdoor branding to
              high-impact print and social media visuals.
            </p>
          </div>

          <div
            className="card"
            style={{
              marginBottom: 32,
              borderLeft: '4px solid var(--red)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 24,
              alignItems: 'center'
            }}
          >
            <div>
              <div className="icon-box" style={{ marginBottom: 14 }}>
                <Award size={26} />
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: 8 }}>{BRANDING_SERVICE.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {BRANDING_SERVICE.description}
              </p>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: 14
              }}
            >
              {BRANDING_SERVICE.items.map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    background: 'var(--grey-light)',
                    padding: '13px 16px',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 600,
                    fontSize: '0.92rem'
                  }}
                >
                  <CheckCircle2 size={17} color="#E30613" style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {GRAPHICS_DESIGN_SERVICES.map((service, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div key={service.title} className="card">
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.14rem', marginBottom: 8 }}>{service.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Visual Gallery</span>
            <h2 className="section-title">Branding &amp; Graphic Design Showcase</h2>
            <p className="section-subtitle">
              Sample creative placeholders demonstrating our design direction and visual
              standards.
            </p>
          </div>

          <PortfolioGrid items={creativePortfolio} />
        </div>
      </section>

      <CtaBanner
        title="Ready to Elevate Your Brand Identity?"
        subtitle="Let Milan Pathak craft a cohesive visual identity, packaging suite, or social creative kit for your business."
      />
    </>
  );
}
