import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import Icon from '../components/Icon';
import EnquiryForm from '../components/EnquiryForm';
import {
  ASSOCIATED_ORGANISATIONS,
  PILLARS,
  SERVICES,
  SITE_CONFIG,
  WHY_CHOOSE_US,
} from '../data/siteConfig';
import { useAppStore } from '../store/appStore';

export default function HomePage() {
  const { publishedJobs } = useAppStore();
  const latestJobs = publishedJobs.slice(0, 3);
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill
  )}`;

  return (
    <>
      {/* 1. Hero Section */}
      <section className="hero" aria-label="Introduction">
        <img
          src="/images/hero-workforce.jpg"
          alt="Construction engineers and workforce team coordinating on a commercial project site"
          className="hero-bg"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container">
          <div className="hero-content">
            <span className="hero-tag">Manpower Supply • Contract Staffing • Construction</span>
            <h1 className="hero-title">
              Building Workforce. <span className="accent">Supporting Growth.</span>
            </h1>
            <p className="hero-description">
              SM IMPEX connects corporate clients and construction businesses with structured
              manpower supply, contract-based staffing, and dependable workforce coordination —
              while giving job seekers a clear path to apply.
            </p>
            <div className="hero-actions">
              <a href="#business-enquiry" className="btn btn-primary btn-lg">
                <span>Request Manpower</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link to="/careers" className="btn btn-outline-light btn-lg">
                <Briefcase size={17} aria-hidden="true" />
                <span>Explore Jobs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Pillars Strip */}
      <section className="pillars-strip" aria-label="Key Focus Areas">
        <div className="container">
          <div className="pillars-grid">
            {PILLARS.map((pillar) => (
              <div className="pillar-item" key={pillar.title}>
                <div className="pillar-icon">
                  <Icon name={pillar.icon} size={20} />
                </div>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. About SM IMPEX Preview */}
      <section className="section">
        <div className="container">
          <div className="split-grid">
            <div className="split-media media-frame-accent">
              <img
                src="/images/about-team.jpg"
                alt="Site supervisor briefing skilled workforce members inside a modern commercial building"
                className="split-image"
                loading="lazy"
              />
            </div>

            <div>
              <span className="eyebrow">About SM IMPEX</span>
              <h2 className="section-title">
                Practical Staffing Built Around Clear Coordination
              </h2>
              <p className="section-subtitle">
                SM IMPEX supports companies, contractors, and infrastructure teams that need
                structured manpower supply and contract-based workforce coordination. We keep
                processes straightforward — aligning role definitions, communication channels,
                and onboarding timelines with your actual site requirements.
              </p>

              <ul className="check-list">
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Focused on corporate clients, construction teams, and job seekers</span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Clear intake for both bulk project staffing and individual applications</span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Transparent representation — only verified credentials published</span>
                </li>
              </ul>

              <div className="mt-4 flex-wrap-gap">
                <Link to="/about" className="btn btn-navy">
                  <span>More About Us</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/services" className="text-link">
                  <span>View service scope</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Services */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header">
              <span className="eyebrow">Our Services</span>
              <h2 className="section-title">Workforce & Staffing Capabilities</h2>
              <p className="section-subtitle">
                Core manpower supply, contract staffing, and project coordination services. Final
                service descriptions are tailored to confirmed operational scope.
              </p>
            </div>
            <Link to="/services" className="btn btn-outline">
              <span>All Services</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {SERVICES.map((service) => (
              <article className="card service-card" key={service.id}>
                <div className="icon-box">
                  <Icon name={service.icon} size={23} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.shortDescription}</p>
                <div className="card-footer">
                  <Link to={`/services#${service.id}`} className="text-link">
                    <span>Learn more</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="section section-navy">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Why Choose SM IMPEX</span>
            <h2 className="section-title">Dependable Processes, Honest Commitments</h2>
            <p className="section-subtitle">
              We focus on clear communication, organised deployment, and responsible handling of
              client and candidate information.
            </p>
          </div>

          <div className="grid-3">
            {WHY_CHOOSE_US.map((item) => (
              <div className="navy-card" key={item.title}>
                <div className="navy-card-icon">
                  <Icon name={item.icon} size={21} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Associated Organisations */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Associated Organisations</span>
            <h2 className="section-title">Organisations Referenced With SM IMPEX</h2>
            <p className="section-subtitle">
              The following names were provided as linked or associated organisations. Exact
              relationship labels and branding permissions are subject to confirmation before final
              publication.
            </p>
          </div>

          <div className="org-grid">
            {ASSOCIATED_ORGANISATIONS.map((org) => (
              <div className="org-tile" key={org.id}>
                <span className="org-name">{org.name}</span>
                <span className="org-label">{org.relationshipLabel}</span>
              </div>
            ))}
          </div>

          <div className="notice-box mt-4" style={{ maxWidth: '860px', marginInline: 'auto' }}>
            <Info size={18} />
            <div>
              <strong>Verification Note:</strong> Text-only wordmarks are displayed neutrally
              without claiming formal partnerships, contract awards, or logo permissions until
              independently verified by SM IMPEX.{' '}
              <Link to="/clients" style={{ color: 'var(--navy-900)', fontWeight: 600, textDecoration: 'underline' }}>
                View details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Latest Job Openings */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header">
              <span className="eyebrow">Careers & Vacancies</span>
              <h2 className="section-title">Latest Job Openings</h2>
              <p className="section-subtitle">
                Explore currently published roles and submit your application directly online.
                Vacancies shown below are editable sample listings managed from the Admin Portal.
              </p>
            </div>
            <Link to="/careers" className="btn btn-outline">
              <span>View All Jobs ({publishedJobs.length})</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {latestJobs.length === 0 ? (
            <div className="card empty-state">
              <Briefcase size={34} />
              <h3>No active vacancies published right now</h3>
              <p className="mt-1">
                You can still submit a general profile from our Careers page.
              </p>
              <Link to="/careers" className="btn btn-navy btn-sm mt-3">
                Submit General Application
              </Link>
            </div>
          ) : (
            <div className="grid-3">
              {latestJobs.map((job) => (
                <article className="job-card" key={job.id}>
                  <div className="job-card-top">
                    <span className="badge badge-navy">{job.category}</span>
                    <span className="badge badge-amber">{job.employmentType}</span>
                  </div>
                  <div>
                    <h3>{job.title}</h3>
                    <div className="job-meta">
                      <span className="job-meta-item">
                        <MapPin size={14} aria-hidden="true" />
                        <span>{job.location}</span>
                      </span>
                      <span className="job-meta-item">
                        <Clock size={14} aria-hidden="true" />
                        <span>{job.experience}</span>
                      </span>
                    </div>
                  </div>
                  <p className="job-summary">{job.summary}</p>
                  <div className="job-card-footer">
                    {job.isSample && (
                      <span className="badge badge-muted">Sample listing</span>
                    )}
                    <Link
                      to={`/careers?apply=${encodeURIComponent(job.id)}#application-form`}
                      className="btn btn-navy btn-sm"
                    >
                      <span>Apply Now</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. Business Enquiry Section */}
      <section className="section section-surface" id="business-enquiry">
        <div className="container">
          <div className="enquiry-layout">
            <div>
              <span className="eyebrow">Corporate Enquiries</span>
              <h2 className="section-title">Need Manpower or Contract Staffing?</h2>
              <p className="section-subtitle">
                Tell us your workforce category, location, and expected timeline. Our team will
                review your brief and connect with you using your preferred contact method.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <Phone size={19} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>Direct Phone</strong>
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
                    <MapPin size={19} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>Office Location</strong>
                    <span>{SITE_CONFIG.contact.address}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>
            </div>

            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
