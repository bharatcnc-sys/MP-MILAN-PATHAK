import { Link } from 'react-router-dom';
import {
  Globe,
  ShoppingCart,
  Smartphone,
  Layout,
  Cloud,
  Database,
  ShieldCheck,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import CtaBanner from '../components/CtaBanner';
import { IT_SOLUTIONS_SERVICES } from '../data/siteData';

const ICONS = [Globe, ShoppingCart, Smartphone, Layout, Cloud, Database, ShieldCheck];

export default function ItSolutionsPage() {
  return (
    <>
      <SeoHead
        title="IT Solutions & Website Development Ahmedabad | React, E-Commerce & Mobile Apps – Milan Pathak"
        description="Smart IT Solutions in Ahmedabad: Website Development, E-Commerce (Shopify, WooCommerce, Magento), Mobile App Development (Android, iOS, Flutter, React Native), Cloud, ERP/CRM & Cybersecurity."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">IT Solutions &amp; Development</span>
          <h1>Smart Engineering for Scalable Businesses</h1>
          <p>
            From high-speed React websites and e-commerce stores to mobile apps, cloud DevOps,
            ERP/CRM integrations, and cybersecurity.
          </p>
          <div style={{ marginTop: 26 }}>
            <Link to="/contact" className="btn btn-primary">
              Discuss Your IT Project <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Technology Stack</span>
            <h2 className="section-title">End-to-End IT &amp; Software Services</h2>
            <p className="section-subtitle">
              Reliable, secure, and future-ready technology solutions engineered for performance.
            </p>
          </div>

          <div className="grid-2">
            {IT_SOLUTIONS_SERVICES.map((service, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div key={service.title} className="card">
                  <div className="icon-box">
                    <Icon size={25} />
                  </div>
                  <h3 style={{ fontSize: '1.28rem', marginBottom: 10 }}>{service.title}</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: 18, fontSize: '0.94rem' }}>
                    {service.description}
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '10px 14px'
                    }}
                  >
                    {service.items.map((item) => (
                      <div
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: '0.88rem',
                          fontWeight: 600
                        }}
                      >
                        <CheckCircle2 size={15} color="#E30613" style={{ flexShrink: 0 }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need a Custom Website, App, or Cloud Solution?"
        subtitle="Get a technical roadmap and transparent project estimate from Milan Pathak."
      />
    </>
  );
}
