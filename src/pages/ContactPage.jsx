import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Briefcase, Clock, Info, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import EnquiryForm from '../components/EnquiryForm';
import { SITE_CONFIG } from '../data/siteConfig';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const defaultCategory = searchParams.get('category') || '';
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill
  )}`;

  return (
    <>
      <PageBanner
        breadcrumb="Contact Us"
        title="Contact SM IMPEX"
        subtitle="Connect with our team for corporate manpower requirements, contract staffing enquiries, or general questions."
      />

      <section className="section" id="enquiry">
        <div className="container">
          <div className="notice-box amber mb-4">
            <Info size={19} />
            <div>
              <strong>Editable Placeholder Details:</strong> Phone number, WhatsApp number, email
              address, office address, and business hours shown below are placeholder values.
              Update them in <code>src/data/siteConfig.js</code> with SM IMPEX&apos;s official
              details prior to launch.
            </div>
          </div>

          <div className="enquiry-layout mt-4">
            <div>
              <span className="eyebrow">Direct Contact</span>
              <h2 className="section-title">Get in Touch</h2>
              <p className="section-subtitle">
                Corporate clients can submit the enquiry form or reach out directly via phone,
                email, or WhatsApp.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <MapPin size={19} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>Office Address</strong>
                    <span>{SITE_CONFIG.contact.address}</span>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <Phone size={19} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>Phone</strong>
                    <a href={SITE_CONFIG.contact.phoneHref}>{SITE_CONFIG.contact.phoneDisplay}</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <Mail size={19} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>Official Email</strong>
                    <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <Clock size={19} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>Office Hours</strong>
                    <span>{SITE_CONFIG.contact.hours}</span>
                  </div>
                </div>
              </div>

              <div className="card mt-4" style={{ background: 'var(--navy-50)', borderColor: 'var(--navy-100)' }}>
                <h3 style={{ fontSize: '1.08rem', marginBottom: '6px' }}>Quick WhatsApp Chat</h3>
                <p className="text-sm text-muted mb-3">
                  Prefer messaging? Open a direct WhatsApp chat using the official business number.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Open WhatsApp</span>
                </a>
              </div>

              <div className="card mt-3">
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Briefcase size={20} style={{ color: 'var(--accent-600)', flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <h3 style={{ fontSize: '1.02rem', marginBottom: '4px' }}>Looking for a Job?</h3>
                    <p className="text-sm text-muted mb-2">
                      Job seekers should apply directly through our Careers page to attach a resume
                      and select a specific role.
                    </p>
                    <Link to="/careers" className="text-link">
                      Go to Careers &amp; Application Form →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <EnquiryForm key={defaultCategory || 'default'} defaultCategory={defaultCategory} />
          </div>
        </div>
      </section>
    </>
  );
}
