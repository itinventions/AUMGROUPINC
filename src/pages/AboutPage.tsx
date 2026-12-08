import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { CertificationStrip } from '../components/home/CertificationStrip';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { BRAND_INTRO_CONTENT } from '../data/siteContent';

const CRAFTSMANSHIP_CHAPTERS = [
  {
    num: '01',
    title: 'Initial Inspiration',
    caption: 'Architectural proportion and timeless silhouettes inspired by heritage forms.',
    image: '/assets/home/cat-diamond.webp',
  },
  {
    num: '02',
    title: 'Design Sketches',
    caption: 'Translating personal vision into balanced hand-drawn and structural layouts.',
    image: '/assets/home/custom-jewellery-pedestal.webp',
  },
  {
    num: '03',
    title: 'Gemstone Selection',
    caption: 'Evaluating brilliance, symmetry, and rich natural colour across stones.',
    image: '/assets/home/cat-gems.webp',
  },
  {
    num: '04',
    title: 'Stone Setting',
    caption: 'Careful prong alignment engineered to cradle light from every facet.',
    image: '/assets/home/collage-top-craft.webp',
  },
  {
    num: '05',
    title: 'Metal Finishing',
    caption: 'Mirror-polished gold and fine silver sculpted for enduring comfort.',
    image: '/assets/about/about-heritage.webp',
  },
  {
    num: '06',
    title: 'Final Presentation',
    caption: 'Presented in signature luxury packaging ready for life’s milestones.',
    image: '/assets/home/precision-emerald-set.webp',
  },
];

const MATERIALS_SHOWCASE = [
  {
    id: 'diamonds',
    name: 'Diamonds',
    tone: 'Natural & Lab-Grown Brilliance',
    description:
      'Selected for crisp optical symmetry and facet fire across classic solitaires, eternity bands, and tennis silhouettes.',
    image: '/assets/home/cat-diamond.webp',
  },
  {
    id: 'gold',
    name: 'Gold',
    tone: 'Warm Sculptural Heritage',
    description:
      'Richly finished yellow and white gold crafted with balanced proportions for daily poise and milestone heirlooms.',
    image: '/assets/home/cat-gold.webp',
  },
  {
    id: 'silver',
    name: 'Silver',
    tone: 'Luminous Contemporary Form',
    description:
      'Fine sterling silver polished to a cool mirror sheen for fluid drop earrings, bracelets, and minimalist bands.',
    image: '/assets/home/cat-silver.webp',
  },
  {
    id: 'gemstones',
    name: 'Gemstones',
    tone: 'Verdant Emeralds & Royal Sapphires',
    description:
      'Deep emerald-cut greens and vivid pear-cut blues framed in luminous diamond halos.',
    image: '/assets/home/cat-gems.webp',
  },
];

export function AboutPage() {
  const [activeCraftIdx, setActiveCraftIdx] = useState(0);
  const [activeMaterialIdx, setActiveMaterialIdx] = useState(0);

  const activeCraft = CRAFTSMANSHIP_CHAPTERS[activeCraftIdx];
  const activeMaterial = MATERIALS_SHOWCASE[activeMaterialIdx];

  return (
    <>
      <PageMeta
        title="About Us | AUM GROUP INC."
        description="Discover AUM GROUP INC.'s legacy of timeless elegance, natural & lab-grown diamonds, gemstones, gold, silver, and bespoke craftsmanship."
        canonicalPath="/about"
      />

      {/* Cinematic Opening */}
      <section className="about-cinematic-hero">
        <img
          src="/assets/about/about-hero.webp"
          alt="AUM GROUP INC. fine diamond jewellery"
          className="about-hero-bg"
        />
        <div className="about-hero-scrim" aria-hidden="true" />
        <div className="container about-hero-content">
          <p className="page-eyebrow">
            <span className="page-eyebrow-line" aria-hidden="true" />
            <span>HERITAGE &amp; ATELIER</span>
            <span className="page-eyebrow-line" aria-hidden="true" />
          </p>
          <h1 className="page-title">Elegance Beyond Generations</h1>
          <p className="page-subtitle">Inspired by tradition. Designed for today.</p>
        </div>
      </section>

      {/* Chapter One — Crafted for Every Generation */}
      <section className="page-section">
        <div className="container">
          <RevealOnScroll>
            <div className="about-asymmetric-grid">
              <div className="about-asymmetric-copy">
                <span className="about-chapter-num">CHAPTER 01</span>
                <div className="precision-gold-rule" aria-hidden="true" />
                <h2 className="about-oversized-heading">Crafted for Every Generation</h2>
                <p className="precision-copy">
                  At AUM GROUP INC., every creation begins with disciplined proportion, ethical
                  sourcing across natural and lab-grown diamonds, vivid gemstones, gold, and silver,
                  and attentive hand-finishing.
                </p>
                <p className="precision-copy">
                  From milestone solitaires to custom heirloom commissions designed alongside our
                  clients in Mumbai, we balance classic poise with contemporary wearability.
                </p>
                <Link to="/collections" className="btn-primary">
                  Explore Collections
                </Link>
              </div>

              <div className="about-asymmetric-media">
                <img
                  src="/assets/about/about-atelier.webp"
                  alt="AUM GROUP INC. fine jewellery heritage showcase"
                  className="about-asymmetric-img"
                  loading="lazy"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Chapter Two — The Art of Craftsmanship (Illustrative Sequence) */}
      <section className="about-craft-band">
        <div className="container">
          <RevealOnScroll>
            <div className="about-craft-header">
              <span className="about-chapter-num" style={{ color: 'var(--gold-champagne)' }}>
                CHAPTER 02
              </span>
              <h2 className="about-craft-heading">The Art of Craftsmanship</h2>
            </div>

            <div className="about-craft-stage">
              <div className="about-craft-steps" role="tablist" aria-label="Craftsmanship stages">
                {CRAFTSMANSHIP_CHAPTERS.map((step, idx) => (
                  <button
                    key={step.num}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeCraftIdx}
                    className={`about-craft-step ${idx === activeCraftIdx ? 'is-active' : ''}`}
                    onClick={() => setActiveCraftIdx(idx)}
                  >
                    <span className="about-craft-num">{step.num}</span>
                    <span className="about-craft-title">{step.title}</span>
                  </button>
                ))}
              </div>

              <div className="about-craft-preview">
                <img
                  key={activeCraft.image}
                  src={activeCraft.image}
                  alt={activeCraft.title}
                  className="about-craft-img"
                />
                <p className="about-craft-caption">{activeCraft.caption}</p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Chapter Three — Materials of Distinction */}
      <section className="page-section">
        <div className="container">
          <RevealOnScroll>
            <div className="about-materials-header">
              <span className="about-chapter-num">CHAPTER 03</span>
              <h2 className="about-oversized-heading">Materials of Distinction</h2>
            </div>

            <div className="about-materials-split">
              <div className="about-materials-selector">
                {MATERIALS_SHOWCASE.map((mat, idx) => (
                  <button
                    key={mat.id}
                    type="button"
                    className={`about-material-btn ${idx === activeMaterialIdx ? 'is-active' : ''}`}
                    onClick={() => setActiveMaterialIdx(idx)}
                  >
                    <span className="about-material-name">{mat.name}</span>
                    <span className="about-material-tone">{mat.tone}</span>
                  </button>
                ))}
              </div>

              <div className="about-material-stage">
                <div className="about-material-frame">
                  <img
                    key={activeMaterial.image}
                    src={activeMaterial.image}
                    alt={activeMaterial.name}
                    className="about-material-img"
                  />
                </div>
                <p className="about-material-desc">{activeMaterial.description}</p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Artistic Brand Philosophy Statement */}
      <section className="brand-intro-section" aria-label="Brand Philosophy">
        <div className="container">
          <RevealOnScroll className="brand-intro-inner">
            <p className="brand-intro-quote">
              {BRAND_INTRO_CONTENT.statementLine1}
              <br />
              {BRAND_INTRO_CONTENT.statementLine2}
            </p>
            <span className="brand-intro-hairline" aria-hidden="true" />
            <p className="brand-intro-sub">{BRAND_INTRO_CONTENT.substatement}</p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Chapter Four — Bespoke Vision & Precision */}
      <section className="page-section-alt">
        <div className="container">
          <div className="about-split">
            <div>
              <img
                src="/assets/home/custom-jewellery-pedestal.webp"
                alt="Bespoke floral diamond studs beside their original jewellery sketch"
                className="about-img"
                style={{ backgroundColor: 'var(--navy-primary)', objectFit: 'contain' }}
                loading="lazy"
              />
            </div>

            <div>
              <span className="about-chapter-num">CHAPTER 04</span>
              <div className="precision-gold-rule" aria-hidden="true" />
              <h2 className="precision-heading" style={{ fontSize: 'var(--fs-secondary)' }}>
                Bespoke Vision &amp; Precision
              </h2>
              <p className="precision-copy">
                Our bespoke studio translates personal inspiration into architectural sketches,
                calibrated metal settings, and individually matched stones—allowing you to shape a
                one-of-a-kind piece from first idea to final polish.
              </p>
              <Link to="/custom-jewellery" className="btn-secondary-dark">
                Design Your Own Piece
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CertificationStrip />
    </>
  );
}
