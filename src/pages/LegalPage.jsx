import React from 'react';
import { Link } from 'react-router-dom';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { COMPANY_INFO } from '../data/companyData';

export default function LegalPage({ type }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';

  useDocumentMeta(
    `${title} | Infisoft Technologies`,
    `${title} for Infisoft Technologies website and software inquiry services.`
  );

  return (
    <>
      <section className="inner-page-hero">
        <div className="container">
          <span className="section-eyebrow">LEGAL INFORMATION</span>
          <h1 className="mb-2">{title}</h1>
          <p className="mb-0" style={{ color: 'rgba(250, 247, 240, 0.85)' }}>
            Infisoft Technologies · Pune &amp; Mumbai, India
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="bg-white rounded-4 p-4 p-md-5 border shadow-sm">
            {isPrivacy ? (
              <>
                <h2 className="h4 fw-bold mb-3">Information We Collect</h2>
                <p className="text-muted">
                  When you submit a project inquiry or contact Infisoft
                  Technologies via email ({COMPANY_INFO.email}) or phone, we
                  collect the contact and project information you voluntarily
                  provide—such as your name, email address, phone number,
                  company name, and project details—solely to respond to your
                  request.
                </p>
                <h2 className="h4 fw-bold mt-4 mb-3">How We Use Information</h2>
                <p className="text-muted">
                  Your details are used strictly for project consultation,
                  preparing proposals, and communicating with you regarding our
                  software, web, and mobile development services. We do not sell
                  or rent your personal information to third parties.
                </p>
              </>
            ) : (
              <>
                <h2 className="h4 fw-bold mb-3">Website Usage</h2>
                <p className="text-muted">
                  This website provides information about the software
                  development, website design, mobile application, and business
                  automation services offered by Infisoft Technologies. All
                  project scopes, timelines, and deliverables are governed by
                  individual client service agreements.
                </p>
                <h2 className="h4 fw-bold mt-4 mb-3">Contact &amp; Inquiries</h2>
                <p className="text-muted">
                  For any questions regarding these terms or our services,
                  please reach us at{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {COMPANY_INFO.email}
                  </a>
                  .
                </p>
              </>
            )}

            <div className="mt-4 pt-3 border-top">
              <Link to="/" className="btn-ivory-outline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
