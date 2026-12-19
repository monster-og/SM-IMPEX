import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import Icon from '../components/Icon';
import { SERVICES } from '../data/siteConfig';

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        breadcrumb="Our Services"
        title="Manpower & Staffing Services"
        subtitle="Structured workforce supply, contract staffing, construction support, and coordination services scoped to your confirmed project needs."
      />

      {/* Intro visual split */}
      <section className="section section-sm">
        <div className="container">
          <div className="split-grid">
            <div>
              <span className="eyebrow">Scope Overview</span>
              <h2 className="section-title">Practical Solutions for Project & Corporate Teams</h2>
              <p className="section-subtitle">
                Every organisation manages workforce needs differently. We scope each requirement
                around verified job categories, location, shift timing, and expected contract
                duration before coordinating candidates.
              </p>
              <div className="notice-box mt-4">
                <Info size={18} />
                <span>
                  Service descriptions represent proposed website scope and should be confirmed by
                  SM IMPEX prior to final publication.
                </span>
              </div>
            </div>
            <div>
              <img
                src="/images/services-industrial.jpg"
                alt="Industrial technicians reviewing technical plans on a tablet"
                className="split-image"
                style={{ aspectRatio: '16 / 10' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="section section-surface">
        <div className="container">
          <div className="grid-2">
            {SERVICES.map((service) => (
              <article
                className="card service-card"
                id={service.id}
                key={service.id}
                style={{ scrollMarginTop: '96px' }}
              >
                <div className="icon-box">
                  <Icon name={service.icon} size={24} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.fullDescription}</p>
                <ul className="check-list">
                  {service.highlights.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="card-footer">
                  <Link
                    to={`/contact?category=${encodeURIComponent(service.category)}#enquiry`}
                    className="btn btn-navy btn-sm"
                  >
                    <span>Enquire for {service.title}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Engagement Models</span>
            <h2 className="section-title">Flexible Workforce Structures</h2>
          </div>

          <div className="grid-3">
            <div className="card">
              <span className="badge badge-navy mb-2">Model 01</span>
              <h3>Project-Based Deployment</h3>
              <p>
                Aligned around defined construction, civil, MEP, or infrastructure project phases
                and shifting site timelines.
              </p>
            </div>
            <div className="card">
              <span className="badge badge-amber mb-2">Model 02</span>
              <h3>Contract Staffing</h3>
              <p>
                Term-based staffing support for ongoing operational needs, peak periods, or
                departmental backfills.
              </p>
            </div>
            <div className="card">
              <span className="badge badge-navy mb-2">Model 03</span>
              <h3>Recruitment Coordination</h3>
              <p>
                Candidate sourcing, structured application collection, and interview coordination
                for direct employer evaluation.
              </p>
            </div>
          </div>

          <div className="mt-6" style={{ textAlign: 'center' }}>
            <Link to="/contact#enquiry" className="btn btn-primary btn-lg">
              <span>Share Your Requirement</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
