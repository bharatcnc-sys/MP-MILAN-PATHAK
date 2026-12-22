import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function CtaBanner({
  title = 'Ready to Grow Your Brand Digitally?',
  subtitle = 'Partner with Milan Pathak for strategic Digital Marketing, Creative Graphics Design, and Smart IT Solutions tailored to your business.'
}) {
  return (
    <section className="section-sm">
      <div className="container">
        <div className="cta-banner">
          <div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/contact" className="btn btn-primary">
              Get Free Consultation <ArrowRight size={17} />
            </Link>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-white"
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
