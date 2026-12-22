import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Lightbulb, HeartHandshake, Cpu, Award, TrendingUp } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import CtaBanner from '../components/CtaBanner';
import logoImg from '../assets/logo.png';
import { BRAND, WORK_PROCESS } from '../data/siteData';

const ABOUT_PILLARS = [
  {
    icon: Lightbulb,
    title: 'Creative Thinking',
    description: 'Original brand storytelling and visual concepts that distinguish your business.'
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Approach',
    description: 'Every strategy and interface is designed around your customers’ real needs.'
  },
  {
    icon: Cpu,
    title: 'Innovative Solutions',
    description: 'Modern web frameworks, automation, and AI-ready digital marketing workflows.'
  },
  {
    icon: Award,
    title: 'Quality & Professionalism',
    description: 'High standards in design craft, clean code, security, and reliable delivery.'
  },
  {
    icon: TrendingUp,
    title: 'Business Growth Strategy',
    description: 'Actionable digital roadmaps focused on leads, conversions, and long-term ROI.'
  }
];

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | Milan Pathak – Creativity Meets Technology"
        description="Learn about Milan Pathak in Ahmedabad, Gujarat. Dedicated to helping businesses build a powerful digital presence through graphic design, digital marketing, and IT solutions."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Milan Pathak</span>
          <h1>CREATIVITY MEETS TECHNOLOGY.</h1>
          <p>{BRAND.tagline}</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-showcase">
            <div className="about-logo-frame">
              <img src={logoImg} alt="Milan Pathak Brand Logo" />
              <div style={{ fontWeight: 700, color: 'var(--black)' }}>{BRAND.message}</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {BRAND.location}
              </div>
            </div>
          </div>

          <div>
            <span className="eyebrow">Our Mission &amp; Vision</span>
            <h2 className="section-title">Empowering Brands for the Digital Era</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 18, fontSize: '1.03rem' }}>
              Milan Pathak is dedicated to helping businesses build a powerful digital presence
              through creative graphic design, strategic digital marketing, and innovative IT
              solutions.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24, fontSize: '1.03rem' }}>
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
                'Ahmedabad & Global Reach'
              ].map((item) => (
                <div key={item} className="checklist-item">
                  <CheckCircle2 size={18} color="#E30613" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link to="/contact" className="btn btn-primary">
              Work With Us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Core Values</span>
            <h2 className="section-title">What Defines Our Work</h2>
          </div>

          <div className="grid-3">
            {ABOUT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="card">
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.14rem', marginBottom: 8 }}>{pillar.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    {pillar.description}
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
            <span className="eyebrow">How We Work</span>
            <h2 className="section-title">Our 4-Step Execution Framework</h2>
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

      <CtaBanner />
    </>
  );
}
