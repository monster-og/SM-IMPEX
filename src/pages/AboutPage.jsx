import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, Info, Target } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { CORE_VALUES, OPERATING_STEPS, SITE_CONFIG } from '../data/siteConfig';

export default function AboutPage() {
  return (
    <>
      <PageBanner
        breadcrumb="About Us"
        title="About SM IMPEX"
        subtitle="Supporting businesses with organised manpower supply, contract staffing, and clear workforce coordination."
      />

      {/* Company Profile */}
      <section className="section">
        <div className="container">
          <div className="split-grid">
            <div>
              <span className="eyebrow">Company Profile</span>
              <h2 className="section-title">Building Workforce. Supporting Growth.</h2>
              <p className="section-subtitle">
                SM IMPEX is focused on manpower supply, contract-based recruitment support, and
                construction workforce coordination. We work with the goal of making staffing
                enquiries, candidate applications, and site deployment coordination clear and
                dependable for everyone involved.
              </p>
              <p className="mt-3 text-muted" style={{ lineHeight: 1.7 }}>
                Rather than publishing unverified statistics or generic claims, our focus is on
                responsive communication, honest role expectations, and disciplined coordination
                with project teams and applicants.
              </p>
              <ul className="check-list">
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Serving corporate employers, contractors, and job seekers</span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Structured intake for site-based and contract manpower roles</span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Responsible handling of candidate profiles and enquiry records</span>
                </li>
              </ul>
            </div>

            <div className="split-media media-frame-accent">
              <img
                src="/images/about-team.jpg"
                alt="SM IMPEX team coordination at a construction worksite"
                className="split-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section-surface">
        <div className="container">
          <div className="grid-2">
            <div className="card" style={{ borderTop: '4px solid var(--navy-900)' }}>
              <div className="icon-box">
                <Target size={24} aria-hidden="true" />
              </div>
              <h3>Our Mission</h3>
              <p>
                To deliver practical manpower supply and contract staffing support through clear
                communication, structured screening, and dependable coordination that helps project
                teams stay focused on execution.
              </p>
            </div>
            <div className="card" style={{ borderTop: '4px solid var(--accent-500)' }}>
              <div className="icon-box">
                <Eye size={24} aria-hidden="true" />
              </div>
              <h3>Our Vision</h3>
              <p>
                To become a trusted workforce partner recognised for transparency, respectful
                engagement with both clients and candidates, and consistent service standards across
                every assignment we support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Approach */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Operating Approach</span>
            <h2 className="section-title">How We Coordinate Workforce Requirements</h2>
            <p className="section-subtitle">
              A straightforward four-step workflow designed to keep businesses and candidates aligned
              at every stage.
            </p>
          </div>

          <div className="grid-4">
            {OPERATING_STEPS.map((item) => (
              <div className="step-card" key={item.step}>
                <span className="step-number">Step {item.step}</span>
                <h3>{item.title}</h3>
                <p className="mt-2 text-sm text-muted" style={{ lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section section-navy">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Core Values</span>
            <h2 className="section-title">Principles That Guide Our Work</h2>
          </div>

          <div className="grid-4">
            {CORE_VALUES.map((val) => (
              <div className="navy-card" key={val.title}>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Background Note & CTA */}
      <section className="section section-sm">
        <div className="container">
          <div className="notice-box amber mb-4">
            <Info size={19} />
            <div>
              <strong>Verified Information Policy:</strong> Registered entity details, founding
              history, statutory licences, certifications, and project figures for{' '}
              {SITE_CONFIG.brandName} will be added strictly once officially verified and approved
              for publication.
            </div>
          </div>

          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ fontSize: '1.28rem' }}>Discuss a staffing requirement with us</h3>
              <p className="mt-1">
                Reach out with your manpower brief or browse current job openings.
              </p>
            </div>
            <div className="flex-wrap-gap">
              <Link to="/contact#enquiry" className="btn btn-primary">
                <span>Request Manpower</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/careers" className="btn btn-outline">
                Explore Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
