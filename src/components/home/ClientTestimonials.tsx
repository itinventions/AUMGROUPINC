import React, { useEffect, useState } from 'react';
import { TESTIMONIALS_CONTENT } from '../../data/siteContent';
import { ArrowLeftIcon, ArrowRightIcon, MapPinIcon, QuoteIcon, StarIcon } from '../Icons';
import { RevealOnScroll } from '../RevealOnScroll';

export function ClientTestimonials() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const items = TESTIMONIALS_CONTENT.items;

  const goPrev = () => setActiveSlide((prev) => (prev - 1 + items.length) % items.length);
  const goNext = () => setActiveSlide((prev) => (prev + 1) % items.length);

  // Automatic gentle rotation respecting reduced-motion
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % items.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [items.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 40) goPrev();
    if (diff < -40) goNext();
    setTouchStartX(null);
  };

  return (
    <section className="testimonials-section" aria-labelledby="testimonials-heading">
      <div className="container">
        <RevealOnScroll>
          <div className="testimonials-header">
            <div className="testimonials-eyebrow-row">
              <span className="testimonials-eyebrow-line" aria-hidden="true" />
              <span className="testimonials-eyebrow">{TESTIMONIALS_CONTENT.eyebrow}</span>
              <span className="testimonials-eyebrow-line" aria-hidden="true" />
            </div>

            <h2 id="testimonials-heading" className="testimonials-heading">
              <span className="line-mask">
                <span className="line-mask-inner line-delay-1">
                  {TESTIMONIALS_CONTENT.headingPrefix}{' '}
                  <em>{TESTIMONIALS_CONTENT.headingHighlight}</em>{' '}
                  {TESTIMONIALS_CONTENT.headingSuffix}
                </span>
              </span>
            </h2>

            <div className="testimonials-pillars">
              {TESTIMONIALS_CONTENT.pillars.map((pillar, idx) => (
                <span key={pillar} style={{ display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
                  {idx > 0 && <span aria-hidden="true">&bull;</span>}
                  <span>{pillar}</span>
                </span>
              ))}
            </div>
          </div>

          <div
            className="testimonials-grid"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {items.map((item, idx) => (
              <article
                key={item.id}
                className={`testimonial-card ${idx === activeSlide ? 'is-active-slide' : ''}`}
              >
                <div>
                  <div className="testimonial-quote-mark" aria-hidden="true">
                    <QuoteIcon size={24} />
                  </div>
                  <p className="testimonial-quote-text">{item.quote}</p>
                </div>

                <div>
                  <div className="testimonial-stars" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <StarIcon key={star} />
                    ))}
                  </div>

                  <div className="testimonial-footer">
                    <div className="testimonial-avatar" aria-hidden="true">
                      {item.initial}
                    </div>
                    <div className="testimonial-author-meta">
                      <p className="testimonial-author-name">{item.name}</p>
                      <p className="testimonial-author-loc">
                        <MapPinIcon />
                        <span>{item.location}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Carousel Controls with Progress & Pause/Play */}
          <div className="testimonial-carousel-controls" aria-label="Testimonial carousel navigation">
            <button
              type="button"
              className="carousel-arrow-btn"
              aria-label="Previous client review"
              onClick={goPrev}
            >
              <ArrowLeftIcon size={18} />
            </button>

            <div className="carousel-dots">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`carousel-dot ${idx === activeSlide ? 'is-active' : ''}`}
                  aria-label={`View review ${idx + 1} of ${items.length}`}
                  aria-current={idx === activeSlide ? 'true' : 'false'}
                  onClick={() => setActiveSlide(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="carousel-arrow-btn"
              aria-label="Next client review"
              onClick={goNext}
            >
              <ArrowRightIcon size={18} />
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
