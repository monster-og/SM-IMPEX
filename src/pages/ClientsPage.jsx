import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Info, ShieldCheck } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { ASSOCIATED_ORGANISATIONS } from '../data/siteConfig';

export default function ClientsPage() {
  return (
    <>
      <PageBanner
        breadcrumb="Associated Organisations"
        title="Clients & Associated Organisations"
        subtitle="A transparent overview of organisations referenced in connection with SM IMPEX, subject to relationship verification and branding permissions."
      />

      <section className="section">
        <div className="container">
          <div className="notice-box amber mb-4">
            <Info size={20} />
            <div>
              <strong>Important Verification Notice:</strong> The organisations listed below
              (Adani, Writer, RailTel, Paymatrix, CMS, and BBG) were supplied in the project brief
              as linked/associated organisations. Their exact relationship status (e.g., direct
              client, subcontractor work, partner, or past project) and permission to display
              official logos have <strong>not yet been independently verified</strong>. Only
              neutral text labels are displayed until approved by SM IMPEX.
            </div>
          </div>

          <div className="grid-3 mt-4">
            {ASSOCIATED_ORGANISATIONS.map((org) => (
              <div className="org-card-lg" key={org.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                  <div className="icon-box" style={{ marginBottom: 0 }}>
                    <Building2 size={22} aria-hidden="true" />
                  </div>
                  <span className={`badge ${org.verified ? 'badge-success' : 'badge-warning'}`}>
                    {org.verified ? 'Verified' : 'Pending Verification'}
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '4px' }}>{org.name}</h3>
                  <p className="text-sm" style={{ fontWeight: 600, color: 'var(--navy-700)' }}>
                    {org.relationshipLabel}
                  </p>
                  <p className="text-sm text-muted mt-1">{org.statusNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="split-grid">
            <div>
              <span className="eyebrow">Work With Us</span>
              <h2 className="section-title">Interested in Exploring a Staffing Requirement?</h2>
              <p className="section-subtitle">
                Whether your organisation needs contract staffing, construction site manpower, or
                coordination support for an upcoming project, share your requirements with us for a
                clear, no-obligation discussion.
              </p>
              <div className="mt-4">
                <Link to="/contact#enquiry" className="btn btn-primary btn-lg">
                  <span>Request Manpower</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="card">
              <div className="icon-box">
                <ShieldCheck size={24} aria-hidden="true" />
              </div>
              <h3>Brand Usage & Accuracy Standard</h3>
              <p>
                SM IMPEX commits to publishing official client logos, project case studies, and
                relationship labels such as “Client”, “Partner”, or “Past Project” strictly after
                obtaining written confirmation and accurate scope approval from the respective
                parties.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
