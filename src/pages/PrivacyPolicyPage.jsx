import SeoHead from '../components/SeoHead';
import { BRAND } from '../data/siteData';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Milan Pathak"
        description="Privacy Policy for Milan Pathak – Digital Marketing, Graphics Design & IT Solutions."
      />
      <section className="page-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Effective Date: January 1, 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <h2 style={{ marginBottom: 12 }}>1. Information We Collect</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
            When you submit a consultation request or contact form on {BRAND.name}, we collect
            your name, email address, phone number, company name, and project details solely to
            respond to your inquiry and deliver requested services.
          </p>
          <h2 style={{ marginBottom: 12 }}>2. How We Use Information</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
            Your information is used to communicate regarding project proposals, technical
            support, and service updates. We do not sell, rent, or trade your personal data to
            third parties.
          </p>
          <h2 style={{ marginBottom: 12 }}>3. Analytics &amp; Security</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
            We follow industry-standard SSL encryption and data protection practices. Aggregated
            website analytics may be used to improve site performance and user experience.
          </p>
          <h2 style={{ marginBottom: 12 }}>4. Contact Us</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            For any privacy-related questions, please contact {BRAND.name} at {BRAND.email} or{' '}
            {BRAND.phone}.
          </p>
        </div>
      </section>
    </>
  );
}
