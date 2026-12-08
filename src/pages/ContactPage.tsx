import React, { useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { BRAND_INFO } from '../data/siteContent';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; mailtoHref?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setFeedback(null);

    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) {
      setError('Please enter your name, a valid email address, and your message.');
      return;
    }

    setSubmitting(true);
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, subject, message }),
        });
        if (!res.ok) throw new Error('Request failed');
        setFeedback({
          text: 'Your message has been sent to AUM GROUP INC. Our concierge team will respond shortly.',
        });
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
        return;
      }

      const mailtoHref = `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
        subject.trim() || `Website Enquiry from ${name.trim()}`,
      )}&body=${encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim() || 'Not provided'}\n\nMessage:\n${message.trim()}`,
      )}`;

      setFeedback({
        text: 'Your message has been validated. Because no backend mail server is connected in this frontend environment, please send it directly via your email client below or connect VITE_CONTACT_ENDPOINT.',
        mailtoHref,
      });
    } catch {
      setError('Automatic delivery failed. Please write directly to info@aumgroupinc.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact Us | AUM GROUP INC."
        description="Get in touch with AUM GROUP INC. in Mumbai, India for fine jewellery enquiries, private viewings, and bespoke commissions."
        canonicalPath="/contact"
      />

      <section className="page-hero-band">
        <div className="container">
          <p className="page-eyebrow">
            <span className="page-eyebrow-line" aria-hidden="true" />
            <span>CONCIERGE &amp; STUDIO</span>
            <span className="page-eyebrow-line" aria-hidden="true" />
          </p>
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">
            Connect with our Mumbai team for collection enquiries, custom designs, and private
            appointments.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="bag-layout">
            <form className="luxury-form-card" onSubmit={handleSubmit} noValidate>
              <h2 style={{ fontSize: 'var(--fs-secondary)', fontWeight: 400, marginBottom: '22px' }}>
                Send an Enquiry
              </h2>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="contact-phone" className="form-label">Phone Number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-label">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    className="form-control"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Collection enquiry / Private viewing"
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">Message *</label>
                <textarea
                  id="contact-message"
                  className="form-control"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How may we assist you?"
                />
              </div>

              {error && <p className="form-error" style={{ marginBottom: '14px' }}>{error}</p>}

              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Preparing Message...' : 'Send Message'}
              </button>

              {feedback && (
                <div className="form-notice-box" role="status">
                  <p>{feedback.text}</p>
                  {feedback.mailtoHref && (
                    <a
                      href={feedback.mailtoHref}
                      className="btn-navy-gold"
                      style={{ marginTop: '14px' }}
                    >
                      Open Email to {BRAND_INFO.email}
                    </a>
                  )}
                </div>
              )}
            </form>

            <aside className="summary-box">
              <h2 style={{ fontSize: '26px', fontWeight: 400, marginBottom: '18px' }}>
                Get in Touch
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <p className="pdp-label" style={{ marginBottom: '4px' }}>Telephone</p>
                  <a href={BRAND_INFO.phoneHref} className="text-link-underline">
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>

                <div>
                  <p className="pdp-label" style={{ marginBottom: '4px' }}>Email</p>
                  <a href={BRAND_INFO.emailHref} className="text-link-underline">
                    {BRAND_INFO.email}
                  </a>
                </div>

                <div>
                  <p className="pdp-label" style={{ marginBottom: '4px' }}>Location</p>
                  <p>{BRAND_INFO.location}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
