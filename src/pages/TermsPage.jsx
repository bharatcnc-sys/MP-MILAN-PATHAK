import SeoHead from '../components/SeoHead';
import { BRAND } from '../data/siteData';

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | Milan Pathak"
        description="Terms & Conditions for Milan Pathak – Digital Marketing, Graphics Design & IT Solutions."
      />
      <section className="page-hero">
        <div className="container">
          <h1>Terms &amp; Conditions</h1>
          <p>Effective Date: January 1, 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <h2 style={{ marginBottom: 12 }}>1. Scope of Services</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
            All Digital Marketing, Graphics Design, and IT Development services provided by{' '}
            {BRAND.name} are governed by mutually agreed project proposals, timelines, and
            deliverables.
          </p>
          <h2 style={{ marginBottom: 12 }}>2. Intellectual Property</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
            Upon full payment of agreed project fees, final approved deliverables are transferred
            to the client as specified in the project agreement.
          </p>
          <h2 style={{ marginBottom: 12 }}>3. Website Content &amp; Usage</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
            The {BRAND.name} logo, brand assets, and website materials may not be reproduced or
            redistributed without prior written permission.
          </p>
          <h2 style={{ marginBottom: 12 }}>4. Contact</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Questions regarding these terms may be directed to {BRAND.email} ({BRAND.location}).
          </p>
        </div>
      </section>
    </>
  );
}
