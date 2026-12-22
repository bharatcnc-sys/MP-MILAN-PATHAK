import { Link } from 'react-router-dom';
import {
  Search,
  MousePointerClick,
  Share2,
  FileText,
  Mail,
  BarChart3,
  Star,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import CtaBanner from '../components/CtaBanner';
import { DIGITAL_MARKETING_SERVICES } from '../data/siteData';

const ICONS = [Search, MousePointerClick, Share2, FileText, Mail, BarChart3, Star];

export default function DigitalMarketingPage() {
  return (
    <>
      <SeoHead
        title="Digital Marketing Services Ahmedabad | SEO, Google Ads & Social Media – Milan Pathak"
        description="Full-service Digital Marketing Agency in Ahmedabad: SEO Services, Google Ads Management, Social Media Marketing, Content Marketing, Email Automation, CRO, and ORM."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Digital Marketing Services</span>
          <h1>Accelerate Traffic, Leads &amp; Revenue</h1>
          <p>
            Strategic SEO, high-ROI paid advertising, social media growth, and conversion
            optimization tailored for businesses in Ahmedabad and worldwide.
          </p>
          <div style={{ marginTop: 26 }}>
            <Link to="/contact" className="btn btn-primary">
              Request Marketing Audit <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">360° Growth Stack</span>
            <h2 className="section-title">Our Digital Marketing Capabilities</h2>
            <p className="section-subtitle">
              Every campaign is backed by keyword intelligence, transparent analytics, and
              continuous optimization.
            </p>
          </div>

          <div className="grid-2">
            {DIGITAL_MARKETING_SERVICES.map((service, idx) => {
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
        title="Want to Rank Higher on Google & Generate More Leads?"
        subtitle="Talk to Milan Pathak about a customized SEO, Google Ads, or Social Media Marketing plan."
      />
    </>
  );
}
