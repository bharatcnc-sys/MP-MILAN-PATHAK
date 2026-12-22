import { useState } from 'react';
import { Eye, X, Layers } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/siteData';

export default function PortfolioGrid({ items = PORTFOLIO_ITEMS }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="grid-3">
        {items.map((item) => (
          <article key={item.id} className="portfolio-card">
            <div className="portfolio-thumb" style={{ background: item.accent }}>
              <span className="portfolio-cat-badge">{item.category}</span>
              <div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    opacity: 0.8
                  }}
                >
                  Sample Project Placeholder
                </span>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: '1.15rem',
                    marginTop: 4
                  }}
                >
                  {item.title}
                </div>
              </div>
            </div>

            <div className="portfolio-body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="service-tags" style={{ marginBottom: 18 }}>
                {item.deliverables.map((d) => (
                  <span key={d} className="service-tag">
                    {d}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-outline"
                style={{ width: '100%', padding: '10px 16px' }}
                onClick={() => setSelected(item)}
              >
                <Eye size={16} /> View Project Details
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                background: selected.accent,
                color: '#fff',
                padding: '28px 28px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 16
              }}
            >
              <div>
                <span className="portfolio-cat-badge">{selected.category}</span>
                <h3 style={{ color: '#fff', fontSize: '1.4rem', marginTop: 12 }}>
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                style={{
                  background: 'rgba(255,255,255,0.16)',
                  border: 'none',
                  color: '#fff',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: 28 }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>{selected.description}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 10 }}>
                <Layers size={17} color="#E30613" />
                <span>Key Deliverables</span>
              </div>
              <div className="service-tags" style={{ marginBottom: 22 }}>
                {selected.deliverables.map((d) => (
                  <span key={d} className="service-tag">
                    {d}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Note: Sample portfolio placeholder. Actual client case studies and live project
                visuals can be added anytime.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
