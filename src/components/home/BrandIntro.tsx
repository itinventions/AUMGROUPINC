import { BRAND_INTRO_CONTENT } from '../../data/siteContent';
import { RevealOnScroll } from '../RevealOnScroll';

export function BrandIntro() {
  return (
    <section
      id="brand-intro"
      className="brand-intro-section"
      aria-label="Brand Heritage Statement"
    >
      <div className="container">
        <RevealOnScroll className="brand-intro-inner">
          <p className="brand-intro-quote">
            <span className="line-mask">
              <span className="line-mask-inner line-delay-1">
                {BRAND_INTRO_CONTENT.statementLine1}
              </span>
            </span>
            <span className="line-mask">
              <span className="line-mask-inner line-delay-2">
                {BRAND_INTRO_CONTENT.statementLine2}
              </span>
            </span>
          </p>
          <span className="brand-intro-hairline" aria-hidden="true" />
          <p className="brand-intro-sub">{BRAND_INTRO_CONTENT.substatement}</p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
