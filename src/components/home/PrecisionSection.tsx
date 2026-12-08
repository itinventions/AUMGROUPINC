import { PRECISION_CONTENT } from '../../data/siteContent';
import { ArrowRightIcon } from '../Icons';
import { MagneticLink } from '../MagneticButton';
import { RevealOnScroll } from '../RevealOnScroll';

export function PrecisionSection() {
  return (
    <section className="precision-section" aria-labelledby="precision-heading">
      <div className="precision-text-col">
        <RevealOnScroll className="precision-content">
          <div className="precision-gold-rule" aria-hidden="true" />
          <h2 id="precision-heading" className="precision-heading">
            <span className="line-mask">
              <span className="line-mask-inner line-delay-1">
                {PRECISION_CONTENT.headingLine1}
              </span>
            </span>
            <span className="line-mask">
              <span className="line-mask-inner line-delay-2">
                {PRECISION_CONTENT.headingLine2}
              </span>
            </span>
          </h2>
          <p className="precision-copy precision-stagger-copy">
            {PRECISION_CONTENT.description}
          </p>
          <div className="precision-stagger-cta">
            <MagneticLink to={PRECISION_CONTENT.ctaTo} className="btn-navy-gold">
              <span>{PRECISION_CONTENT.ctaLabel}</span>
              <ArrowRightIcon size={16} />
            </MagneticLink>
          </div>
        </RevealOnScroll>
      </div>

      <div className="precision-media-col">
        <img
          src={PRECISION_CONTENT.image}
          srcSet="/assets/home/precision-emerald-set.webp 768w"
          sizes="(max-width: 960px) 100vw, 50vw"
          alt={PRECISION_CONTENT.imageAlt}
          className="precision-image precision-image-static"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
