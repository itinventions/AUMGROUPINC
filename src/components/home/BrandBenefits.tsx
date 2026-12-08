import { BRAND_BENEFITS } from '../../data/siteContent';
import { DiamondOutlineIcon, GiftBoxIcon, HeadsetIcon, ShieldCheckIcon } from '../Icons';
import { RevealOnScroll } from '../RevealOnScroll';

interface BrandBenefitsProps {
  ids?: string[];
}

function renderBenefitIcon(id: string) {
  switch (id) {
    case 'quality':
      return <DiamondOutlineIcon size={22} className="benefit-svg-draw" />;
    case 'trusted':
      return <ShieldCheckIcon size={22} className="benefit-svg-draw" />;
    case 'packaging':
      return <GiftBoxIcon size={22} className="benefit-svg-draw" />;
    default:
      return <HeadsetIcon size={22} className="benefit-svg-draw" />;
  }
}

export function BrandBenefits({ ids }: BrandBenefitsProps) {
  const items = ids ? BRAND_BENEFITS.filter((b) => ids.includes(b.id)) : BRAND_BENEFITS;
  const isTwo = items.length === 2;

  return (
    <section className="benefits-section" aria-label="Brand Commitments">
      <div className="container">
        <RevealOnScroll>
          <div className={`benefits-grid ${isTwo ? 'benefits-grid-two' : ''}`}>
            {items.map((benefit, idx) => (
              <div
                key={benefit.id}
                className="benefit-item"
                style={{ '--b-delay': `${idx * 100}ms` } as React.CSSProperties}
              >
                <div className="benefit-icon-badge" aria-hidden="true">
                  {renderBenefitIcon(benefit.id)}
                </div>
                <div className="benefit-text">
                  <h3 className="benefit-title">{benefit.title}</h3>
                  <span className="benefit-rule" aria-hidden="true" />
                  <p className="benefit-subtitle">{benefit.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
