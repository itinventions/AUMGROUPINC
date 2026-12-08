import { RevealOnScroll } from '../RevealOnScroll';

export function CertificationStrip() {
  return (
    <section className="certifications-section" aria-label="Gemological Certifications">
      <div className="container">
        <RevealOnScroll>
          <div className="certifications-row">
            <img
              src="/assets/brand/cert-gia.webp"
              alt="GIA — Gemological Institute of America"
              className="cert-logo cert-logo-1"
              loading="lazy"
              decoding="async"
            />
            <span className="cert-divider" aria-hidden="true" />
            <img
              src="/assets/brand/cert-igi.webp"
              alt="IGI — International Gemological Institute"
              className="cert-logo cert-logo-2"
              loading="lazy"
              decoding="async"
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
