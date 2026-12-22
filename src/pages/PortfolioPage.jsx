import { useState } from 'react';
import SeoHead from '../components/SeoHead';
import PortfolioGrid from '../components/PortfolioGrid';
import CtaBanner from '../components/CtaBanner';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/siteData';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Portfolio | Milan Pathak – Web, Branding, E-Commerce & Digital Marketing"
        description="Explore sample portfolio projects by Milan Pathak across Website Design, Graphic Design, Branding, Social Media Marketing, Digital Advertising, and E-Commerce."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Our Work</span>
          <h1>Portfolio &amp; Creative Showcase</h1>
          <p>
            Sample project placeholders across web development, branding, graphic design,
            e-commerce, and digital marketing.
          </p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Portfolio Categories">
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <PortfolioGrid items={filteredItems} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
