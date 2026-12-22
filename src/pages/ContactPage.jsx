import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ContactForm from '../components/ContactForm';
import { BRAND } from '../data/siteData';

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Us | Milan Pathak – Ahmedabad Digital Marketing & IT Agency"
        description="Contact Milan Pathak in Ahmedabad, Gujarat for Digital Marketing, Website Development, Mobile Apps, and Graphics Design. Call or WhatsApp +91 95101 57228."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact Us</span>
          <h1>Let&apos;s Build Something Remarkable</h1>
          <p>
            Get in touch with Milan Pathak for a free consultation, custom project quote, or
            technical support.
          </p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Direct Channels</span>
              <h2 className="section-title">Connect With Milan Pathak</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 26 }}>
                Whether you need SEO, a high-converting website, a mobile app, or a complete brand
                identity, we are ready to help.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
                <div className="card" style={{ padding: 22 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
                    <div className="icon-box" style={{ marginBottom: 0, width: 46, height: 46 }}>
                      <Phone size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        Phone &amp; WhatsApp
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '1.08rem' }}>{BRAND.phone}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <a
                      href={`tel:${BRAND.phoneRaw}`}
                      className="btn btn-dark"
                      style={{ padding: '9px 16px', fontSize: '0.86rem' }}
                    >
                      <Phone size={15} /> Click to Call
                    </a>
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                      style={{ padding: '9px 16px', fontSize: '0.86rem' }}
                    >
                      <MessageCircle size={15} /> Direct WhatsApp
                    </a>
                  </div>
                </div>

                <div className="card" style={{ padding: 22 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
                    <div className="icon-box" style={{ marginBottom: 0, width: 46, height: 46 }}>
                      <Mail size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        Email Address
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{BRAND.email}</div>
                    </div>
                  </div>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="btn btn-outline"
                    style={{ padding: '9px 16px', fontSize: '0.86rem' }}
                  >
                    <Mail size={15} /> Send Email
                  </a>
                </div>

                <div className="card" style={{ padding: 22 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div className="icon-box" style={{ marginBottom: 0, width: 46, height: 46 }}>
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        Office Location
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                        {BRAND.name} — {BRAND.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm title="Send Us a Message" />
          </div>
        </div>
      </section>

      {/* Google Maps Ahmedabad */}
      <section className="section-sm">
        <div className="container">
          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--grey-200)',
              boxShadow: 'var(--shadow-md)',
              height: 380
            }}
          >
            <iframe
              title="Milan Pathak - Ahmedabad, Gujarat, India"
              src="https://www.google.com/maps?q=Ahmedabad,+Gujarat,+India&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
