import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ChevronDownIcon } from '../components/Icons';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <PageMeta
        title="Frequently Asked Questions | AUM GROUP INC."
        description="Answers to common questions about AUM GROUP INC. bespoke commissions, materials, certification, and consultations."
        canonicalPath="/faq"
      />

      <section className="page-hero-band">
        <div className="container">
          <h1 className="page-title">Frequently Asked Questions</h1>
          <p className="page-subtitle">
            Guidance on collections, custom commissions, and concierge services.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container prose-container">
          {FAQ_ITEMS.map((item, idx) => {
            const expanded = openIndex === idx;
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className="faq-question-btn"
                  aria-expanded={expanded}
                  onClick={() => setOpenIndex(expanded ? null : idx)}
                >
                  <span>{item.question}</span>
                  <ChevronDownIcon size={18} />
                </button>
                {expanded && <div className="faq-answer">{item.answer}</div>}
              </div>
            );
          })}

          <div style={{ marginTop: '36px' }}>
            <Link to="/contact" className="btn-primary">
              Contact Customer Care
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
