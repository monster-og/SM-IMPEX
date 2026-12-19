import React from 'react';
import PageBanner from '../components/PageBanner';
import { SITE_CONFIG } from '../data/siteConfig';

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        breadcrumb="Privacy Policy"
        title="Privacy Policy & Disclaimer"
        subtitle="How SM IMPEX collects, protects, and handles recruitment applications and business enquiry data."
      />

      <section className="section">
        <div className="container">
          <div className="prose">
            <p className="text-sm text-muted">
              Template policy draft — review and finalise with SM IMPEX&apos;s designated privacy
              contact and legal advisor before production launch.
            </p>

            <h2>1. Information We Collect</h2>
            <p>
              We collect only the information reasonably necessary to respond to corporate manpower
              enquiries and process job applications:
            </p>
            <ul>
              <li>
                <strong>Job Applications:</strong> Candidate name, phone number, email (optional),
                location, role applied for, experience summary, and uploaded resume file (PDF, DOC,
                or DOCX).
              </li>
              <li>
                <strong>Corporate Enquiries:</strong> Company name, contact person, phone number,
                business email (optional), manpower category, approximate worker count, work
                location, timeline, and project message.
              </li>
            </ul>

            <h2>2. Purpose of Collection</h2>
            <p>Submitted information is used solely for:</p>
            <ul>
              <li>Reviewing candidate eligibility and coordinating job applications.</li>
              <li>Responding to corporate manpower supply and contract staffing enquiries.</li>
              <li>Maintaining internal administrative records related to active vacancies and leads.</li>
            </ul>

            <h2>3. Resume &amp; Data Security</h2>
            <p>
              In a production deployment, all form submissions and resume uploads must be
              transmitted over HTTPS, validated for allowed file types and size limits, stored in
              access-controlled storage, and restricted strictly to authorised SM IMPEX personnel.
            </p>
            <p>
              <em>Demo Build Note:</em> In this front-end React build, submitted applications,
              enquiries, and vacancy edits are stored locally in your browser&apos;s{' '}
              <code>localStorage</code> so you can test the public and admin workflows without a
              backend server.
            </p>

            <h2>4. Data Retention &amp; Deletion Requests</h2>
            <p>
              Candidate profiles and business enquiries should be retained only for as long as
              needed for recruitment, active engagement, or applicable legal compliance. Individuals
              may request access, correction, or deletion of their personal data by contacting{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.privacyEmail}`}
                style={{ color: 'var(--navy-800)', fontWeight: 600, textDecoration: 'underline' }}
              >
                {SITE_CONFIG.contact.privacyEmail}
              </a>
              .
            </p>

            <h2>5. Cookies &amp; Analytics</h2>
            <p>
              This website does not load third-party tracking or advertising cookies by default.
              If analytics or Google Search Console tools are connected in the future, appropriate
              notice and consent mechanisms should be configured beforehand.
            </p>

            <h2 id="terms" style={{ scrollMarginTop: '96px' }}>6. Disclaimer &amp; Representations</h2>
            <ul>
              <li>
                Listing of any vacancy or acceptance of a job application does not constitute an
                employment contract, placement fee request, or guarantee of selection.
              </li>
              <li>
                Associated organisation names shown during pre-launch review remain pending
                independent verification of relationship labels and logo usage permissions.
              </li>
              <li>
                Licences, certifications, project counts, and workforce figures are published only
                once officially verified and approved by SM IMPEX.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
