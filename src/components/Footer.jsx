import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO } from '../data/companyData';
import './Footer.css';

const QUICK_LINKS = [
  { label: 'Home', to: '/#home' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/#industries' },
  { label: 'Our Works', to: '/works' },
  { label: 'Contact', to: '/contact' },
];

const FOOTER_SERVICES = [
  { label: 'Website Development', to: '/services#service-01' },
  { label: 'Mobile App Development', to: '/services#service-02' },
  { label: 'Custom Software', to: '/services#service-03' },
  { label: 'MLM Software', to: '/services#service-04' },
  { label: 'Billing Software', to: '/services#service-05' },
  { label: 'School Applications', to: '/services#service-06' },
];

export default function Footer() {
  return (
    <footer className="infisoft-footer">
      <div className="container">
        <div className="row g-4">
          {/* Column 1 */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" aria-label="Infisoft Technologies Home">
              <BrandLogo light />
            </Link>
            <p
              className="mt-3 mb-3 small"
              style={{ color: 'rgba(250, 247, 240, 0.78)', maxWidth: '320px' }}
            >
              {COMPANY_INFO.tagline}
            </p>
            <div className="d-flex align-items-center gap-2">
              {COMPANY_INFO.verifiedChannels.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.href}
                  target={channel.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    channel.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="footer-channel-btn"
                  aria-label={channel.ariaLabel}
                  title={channel.name}
                >
                  <i className={`bi ${channel.icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="list-unstyled mb-0">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="col-lg-3 col-md-6">
            <h3 className="footer-heading">Our Services</h3>
            <ul className="list-unstyled mb-0">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="col-lg-3 col-md-6">
            <h3 className="footer-heading">Get in Touch</h3>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2 small">
              <li>
                <span className="d-block text-white-50">Email</span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="fw-semibold"
                  style={{ color: 'var(--color-secondary)' }}
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <span className="d-block text-white-50">Phone</span>
                <a href={COMPANY_INFO.phones[0].href} className="d-block text-white">
                  {COMPANY_INFO.phones[0].display}
                </a>
                <a href={COMPANY_INFO.phones[1].href} className="d-block text-white-50">
                  {COMPANY_INFO.phones[1].display}
                </a>
              </li>
              <li>
                <span className="d-block text-white-50">Location</span>
                <span>Pune, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2">
          <div>&copy; 2026 Infisoft Technologies. All Rights Reserved.</div>
          <div className="d-flex gap-3">
            <Link to="/privacy-policy" className="text-decoration-none text-white-50">
              Privacy Policy
            </Link>
            <Link to="/terms-of-use" className="text-decoration-none text-white-50">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
