import React, { useState } from 'react';
import { BRAND_INFO } from '../data/siteContent';

interface FormErrors {
  customerName?: string;
  email?: string;
  phone?: string;
  jewelleryType?: string;
  preferredMaterial?: string;
  estimatedBudget?: string;
  designRequirements?: string;
}

export function CustomEnquiryForm() {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [jewelleryType, setJewelleryType] = useState('');
  const [preferredMaterial, setPreferredMaterial] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [designRequirements, setDesignRequirements] = useState('');
  const [referenceFileName, setReferenceFileName] = useState('');
  const [referencePreviewUrl, setReferencePreviewUrl] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{
    kind: 'submitted' | 'prototype' | 'error';
    text: string;
    mailtoHref?: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!customerName.trim()) next.customerName = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.trim().length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!jewelleryType) next.jewelleryType = 'Please select a jewellery type.';
    if (!preferredMaterial) next.preferredMaterial = 'Please select a preferred material.';
    if (!estimatedBudget) next.estimatedBudget = 'Please select an estimated budget range.';
    if (!designRequirements.trim() || designRequirements.trim().length < 10) {
      next.designRequirements = 'Please describe your design idea (at least 10 characters).';
    }
    return next;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setReferenceFileName('');
      setReferencePreviewUrl('');
      return;
    }
    setReferenceFileName(file.name);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setReferencePreviewUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setReferencePreviewUrl('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitMessage(null);

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    const endpoint = import.meta.env.VITE_CUSTOM_ENQUIRY_ENDPOINT as string | undefined;

    const payload = {
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      jewelleryType,
      preferredMaterial,
      estimatedBudget,
      designRequirements: designRequirements.trim(),
      referenceFileName: referenceFileName || 'None attached',
    };

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Enquiry endpoint returned a non-OK response.');
        }
        setSubmitMessage({
          kind: 'submitted',
          text: 'Your custom jewellery enquiry has been submitted to our Mumbai studio. Our design team will respond shortly.',
        });
        return;
      }

      // Honest frontend prototype handling when no live backend API is connected
      const subject = encodeURIComponent(`Custom Jewellery Enquiry — ${payload.jewelleryType} (${payload.customerName})`);
      const body = encodeURIComponent(
        `Name: ${payload.customerName}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nJewellery Type: ${payload.jewelleryType}\nPreferred Material: ${payload.preferredMaterial}\nEstimated Budget: ${payload.estimatedBudget}\nReference File: ${payload.referenceFileName}\n\nDesign Requirements:\n${payload.designRequirements}`,
      );
      const mailtoHref = `mailto:${BRAND_INFO.email}?subject=${subject}&body=${body}`;

      setSubmitMessage({
        kind: 'prototype',
        text: 'Your design brief has been validated and prepared. Because this frontend is not yet connected to a live submission server, your enquiry has not been transmitted automatically—please send it directly via email using the button below, or connect VITE_CUSTOM_ENQUIRY_ENDPOINT in production.',
        mailtoHref,
      });
    } catch {
      setSubmitMessage({
        kind: 'error',
        text: 'Unable to submit the enquiry automatically at this moment. Please contact info@aumgroupinc.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="luxury-form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid-2">
        <div className="form-field">
          <label htmlFor="custom-name" className="form-label">Customer Name *</label>
          <input
            id="custom-name"
            type="text"
            className="form-control"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            aria-invalid={Boolean(errors.customerName)}
            placeholder="Your full name"
          />
          {errors.customerName && <span className="form-error">{errors.customerName}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="custom-email" className="form-label">Email Address *</label>
          <input
            id="custom-email"
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            placeholder="name@example.com"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-field">
          <label htmlFor="custom-phone" className="form-label">Phone Number *</label>
          <input
            id="custom-phone"
            type="tel"
            className="form-control"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            placeholder="+91 98765 43210"
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="custom-type" className="form-label">Jewellery Type *</label>
          <select
            id="custom-type"
            className="form-control"
            value={jewelleryType}
            onChange={(e) => setJewelleryType(e.target.value)}
            aria-invalid={Boolean(errors.jewelleryType)}
          >
            <option value="">Select piece type</option>
            <option value="Ring">Ring / Solitaire</option>
            <option value="Earrings">Earrings / Studs</option>
            <option value="Necklace">Necklace / Pendant</option>
            <option value="Bracelet">Bracelet / Bangle</option>
            <option value="Bridal Suite">Bespoke Suite</option>
          </select>
          {errors.jewelleryType && <span className="form-error">{errors.jewelleryType}</span>}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-field">
          <label htmlFor="custom-material" className="form-label">Preferred Material *</label>
          <select
            id="custom-material"
            className="form-control"
            value={preferredMaterial}
            onChange={(e) => setPreferredMaterial(e.target.value)}
            aria-invalid={Boolean(errors.preferredMaterial)}
          >
            <option value="">Select metal &amp; stones</option>
            <option value="Natural Diamond & Gold">Natural Diamond &amp; Gold</option>
            <option value="Lab-Grown Diamond & Gold">Lab-Grown Diamond &amp; Gold</option>
            <option value="Gold & Gemstones">Gold &amp; Gemstones</option>
            <option value="Platinum & Diamond">Platinum &amp; Diamond</option>
            <option value="Fine Silver">Fine Sterling Silver</option>
          </select>
          {errors.preferredMaterial && <span className="form-error">{errors.preferredMaterial}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="custom-budget" className="form-label">Estimated Budget *</label>
          <select
            id="custom-budget"
            className="form-control"
            value={estimatedBudget}
            onChange={(e) => setEstimatedBudget(e.target.value)}
            aria-invalid={Boolean(errors.estimatedBudget)}
          >
            <option value="">Select approximate range</option>
            <option value="Under ₹1,00,000">Under ₹1,00,000</option>
            <option value="₹1,00,000 – ₹3,00,000">₹1,00,000 – ₹3,00,000</option>
            <option value="₹3,00,000 – ₹7,50,000">₹3,00,000 – ₹7,50,000</option>
            <option value="Above ₹7,50,000">Above ₹7,50,000</option>
            <option value="Discuss in Consultation">Discuss in Consultation</option>
          </select>
          {errors.estimatedBudget && <span className="form-error">{errors.estimatedBudget}</span>}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="custom-notes" className="form-label">Design Requirements *</label>
        <textarea
          id="custom-notes"
          className="form-control"
          value={designRequirements}
          onChange={(e) => setDesignRequirements(e.target.value)}
          aria-invalid={Boolean(errors.designRequirements)}
          placeholder="Share stone shape, carat preference, engraving notes, or occasion details..."
        />
        {errors.designRequirements && <span className="form-error">{errors.designRequirements}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="custom-reference" className="form-label">
          Reference Image or Sketch Upload (Optional)
        </label>
        <input
          id="custom-reference"
          type="file"
          accept="image/*,.pdf"
          className="form-control"
          onChange={handleFileChange}
        />
        {referenceFileName && (
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>
            Selected file: {referenceFileName}
          </p>
        )}
        {referencePreviewUrl && (
          <img
            src={referencePreviewUrl}
            alt="Uploaded jewellery reference preview"
            style={{ width: '120px', height: '120px', objectFit: 'cover', border: '1px solid var(--border-subtle)', marginTop: '6px' }}
          />
        )}
      </div>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Preparing Enquiry...' : 'Submit Custom Enquiry'}
      </button>

      {submitMessage && (
        <div className="form-notice-box" role="status" aria-live="polite">
          <p>{submitMessage.text}</p>
          {submitMessage.mailtoHref && (
            <a
              href={submitMessage.mailtoHref}
              className="btn-navy-gold"
              style={{ marginTop: '14px' }}
            >
              Send Brief to {BRAND_INFO.email}
            </a>
          )}
        </div>
      )}
    </form>
  );
}
