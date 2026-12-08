import { CUSTOM_JEWELLERY_CONTENT } from '../../data/siteContent';
import {
  ArrowRightIcon,
  CraftToolsIcon,
  DesignScreenIcon,
  DiamondOutlineIcon,
  LightbulbIcon,
} from '../Icons';
import { MagneticLink } from '../MagneticButton';

function renderStepIcon(id: string) {
  switch (id) {
    case 'idea':
      return <LightbulbIcon size={22} />;
    case 'design':
      return <DesignScreenIcon size={22} />;
    default:
      return <CraftToolsIcon size={22} />;
  }
}

export function CustomJewellerySection() {
  return (
    <section
      className="custom-banner-section custom-banner-static"
      aria-labelledby="custom-jewellery-heading"
    >
      <div className="container">
        <div className="custom-banner-header">
          <span className="custom-top-icon" aria-hidden="true">
            <DiamondOutlineIcon size={34} />
          </span>

          <h2 id="custom-jewellery-heading" className="custom-heading">
            {CUSTOM_JEWELLERY_CONTENT.heading}
          </h2>

          <div className="custom-byline-row">
            <span className="custom-byline-line" aria-hidden="true" />
            <p className="custom-byline-text">{CUSTOM_JEWELLERY_CONTENT.byline}</p>
            <span className="custom-byline-line" aria-hidden="true" />
          </div>

          <div className="custom-pillars">
            {CUSTOM_JEWELLERY_CONTENT.pillars.map((pillar, idx) => (
              <span key={pillar} style={{ display: 'inline-flex', alignItems: 'center', gap: '18px' }}>
                {idx > 0 && <span aria-hidden="true">&bull;</span>}
                <span>{pillar}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="custom-stage">
          <div className="custom-steps-list">
            {CUSTOM_JEWELLERY_CONTENT.steps.map((step) => (
              <div key={step.id} className="custom-step-row custom-step-static">
                <div className="custom-step-diamond" aria-hidden="true">
                  {renderStepIcon(step.id)}
                </div>
                <p className="custom-step-label">
                  {step.line1}
                  <br />
                  {step.line2}
                </p>
              </div>
            ))}
          </div>

          <div className="custom-pedestal-wrap custom-pedestal-static">
            <img
              src={CUSTOM_JEWELLERY_CONTENT.image}
              srcSet="/assets/home/custom-jewellery-pedestal-768w.webp 768w, /assets/home/custom-jewellery-pedestal.webp 917w"
              sizes="(max-width: 960px) 100vw, 660px"
              alt={CUSTOM_JEWELLERY_CONTENT.imageAlt}
              className="custom-pedestal-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="custom-cta-wrap">
          <MagneticLink to={CUSTOM_JEWELLERY_CONTENT.ctaTo} className="btn-pill-outline">
            <span>{CUSTOM_JEWELLERY_CONTENT.ctaLabel}</span>
            <ArrowRightIcon size={18} />
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}
