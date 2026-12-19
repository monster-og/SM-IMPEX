import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { MANPOWER_CATEGORIES } from '../data/siteConfig';
import { useAppStore } from '../store/appStore';

export default function EnquiryForm({ defaultCategory = '', compact = false }) {
  const { submitEnquiry } = useAppStore();
  const [form, setForm] = useState({
    companyName: '',
    contactPerson: '',
    phone: '',
    email: '',
    category: defaultCategory || '',
    workerCount: '',
    location: '',
    timeline: '',
    message: '',
    consentGiven: false,
    website: '', // honeypot spam check
  });
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.companyName.trim()) next.companyName = 'Please enter your company or organisation name.';
    if (!form.contactPerson.trim()) next.contactPerson = 'Please enter a contact person name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please provide a valid phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.category) next.category = 'Please select a manpower category.';
    if (!form.location.trim()) next.location = 'Please specify the work location.';
    if (!form.consentGiven) {
      next.consentGiven = 'Please confirm consent so we can process your enquiry.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.website) return; // Silently block honeypot spam submissions

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const record = submitEnquiry(form);
    setSubmittedRef(record.id);
    setForm({
      companyName: '',
      contactPerson: '',
      phone: '',
      email: '',
      category: '',
      workerCount: '',
      location: '',
      timeline: '',
      message: '',
      consentGiven: false,
      website: '',
    });
    setErrors({});
  };

  return (
    <div className="form-card">
      {!compact && (
        <div className="mb-4">
          <h3 style={{ fontSize: '1.35rem', marginBottom: '6px' }}>
            Share Your Manpower Requirement
          </h3>
          <p className="text-sm text-muted">
            Provide brief project details and our coordination team will follow up.
          </p>
        </div>
      )}

      {submittedRef && (
        <div className="alert alert-success" role="status">
          <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Enquiry received successfully.</strong>
            <div>
              Reference ID: <code>{submittedRef}</code>. Your enquiry has been recorded locally
              in the Admin Dashboard for review. (Connect a backend mailer for live email alerts.)
            </div>
          </div>
        </div>
      )}

      {Object.keys(errors).length > 0 && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>Please review the highlighted fields below before submitting.</div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot anti-spam field */}
        <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
          <label htmlFor="enq-website">Website</label>
          <input
            id="enq-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={handleChange}
          />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="companyName">
              Company / Organisation <span className="req">*</span>
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              className={`form-control${errors.companyName ? ' error' : ''}`}
              placeholder="e.g., ABC Infrastructure Ltd."
              value={form.companyName}
              onChange={handleChange}
              maxLength={120}
            />
            {errors.companyName && <span className="field-error">{errors.companyName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contactPerson">
              Contact Person <span className="req">*</span>
            </label>
            <input
              id="contactPerson"
              name="contactPerson"
              type="text"
              className={`form-control${errors.contactPerson ? ' error' : ''}`}
              placeholder="Full name"
              value={form.contactPerson}
              onChange={handleChange}
              maxLength={100}
            />
            {errors.contactPerson && <span className="field-error">{errors.contactPerson}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="enq-phone">
              Phone Number <span className="req">*</span>
            </label>
            <input
              id="enq-phone"
              name="phone"
              type="tel"
              className={`form-control${errors.phone ? ' error' : ''}`}
              placeholder="+91 XXXXX XXXXX"
              value={form.phone}
              onChange={handleChange}
              maxLength={24}
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="enq-email">
              Business Email <span className="opt">(optional)</span>
            </label>
            <input
              id="enq-email"
              name="email"
              type="email"
              className={`form-control${errors.email ? ' error' : ''}`}
              placeholder="name@company.com"
              value={form.email}
              onChange={handleChange}
              maxLength={120}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="category">
              Manpower Category <span className="req">*</span>
            </label>
            <select
              id="category"
              name="category"
              className={`form-control${errors.category ? ' error' : ''}`}
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select category...</option>
              {MANPOWER_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <span className="field-error">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="workerCount">
              Approx. Number of Workers <span className="opt">(optional)</span>
            </label>
            <input
              id="workerCount"
              name="workerCount"
              type="text"
              className="form-control"
              placeholder="e.g., 10, 25, or TBD"
              value={form.workerCount}
              onChange={handleChange}
              maxLength={40}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="enq-location">
              Work Location <span className="req">*</span>
            </label>
            <input
              id="enq-location"
              name="location"
              type="text"
              className={`form-control${errors.location ? ' error' : ''}`}
              placeholder="City / Site area"
              value={form.location}
              onChange={handleChange}
              maxLength={100}
            />
            {errors.location && <span className="field-error">{errors.location}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="timeline">
              Target Timeline <span className="opt">(optional)</span>
            </label>
            <select
              id="timeline"
              name="timeline"
              className="form-control"
              value={form.timeline}
              onChange={handleChange}
            >
              <option value="">Select timeline...</option>
              <option value="Immediate / Within 7 days">Immediate / Within 7 days</option>
              <option value="Within 2–4 weeks">Within 2–4 weeks</option>
              <option value="1–3 months">1–3 months</option>
              <option value="Planning / Exploratory">Planning / Exploratory</option>
            </select>
          </div>

          <div className="form-group full">
            <label className="form-label" htmlFor="enq-message">
              Requirement Details <span className="opt">(optional)</span>
            </label>
            <textarea
              id="enq-message"
              name="message"
              className="form-control"
              placeholder="Share role details, shifts, contract duration, or specific eligibility expectations..."
              value={form.message}
              onChange={handleChange}
              maxLength={1500}
            />
          </div>

          <div className="form-group full">
            <label className="checkbox-row">
              <input
                type="checkbox"
                name="consentGiven"
                checked={form.consentGiven}
                onChange={handleChange}
              />
              <span>
                I consent to SM IMPEX collecting these contact and requirement details solely to
                respond to this business enquiry, in accordance with the{' '}
                <Link to="/privacy">Privacy Policy</Link>.
              </span>
            </label>
            {errors.consentGiven && <span className="field-error">{errors.consentGiven}</span>}
          </div>
        </div>

        <div className="mt-4">
          <button type="submit" className="btn btn-primary btn-lg">
            <Send size={17} aria-hidden="true" />
            <span>Submit Manpower Enquiry</span>
          </button>
        </div>
      </form>
    </div>
  );
}
