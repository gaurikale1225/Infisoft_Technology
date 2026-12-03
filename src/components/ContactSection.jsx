import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SERVICES_DATA } from '../data/servicesData';
import './ContactSection.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  service: '',
  company: '',
  details: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = values.mobile.replace(/[\s\-()+]/g, '');
  if (!/^\d{10,15}$/.test(digits)) {
    errors.mobile = 'Please enter a valid 10 to 15 digit mobile number.';
  }
  if (!values.service) {
    errors.service = 'Please select the service you require.';
  }
  if (!values.details.trim() || values.details.trim().length < 10) {
    errors.details = 'Please describe your project requirements (at least 10 characters).';
  }
  return errors;
}

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeOfficeId, setActiveOfficeId] = useState('pune');

  const activeOffice =
    COMPANY_INFO.offices.find((o) => o.id === activeOfficeId) ||
    COMPANY_INFO.offices[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${formData.service || 'Software Solution'} - ${formData.fullName}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.fullName}\nEmail: ${formData.email}\nMobile: ${formData.mobile}\nCompany: ${
        formData.company || 'N/A'
      }\nService Required: ${formData.service}\n\nProject Details:\n${formData.details}`
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before submitting.',
      });
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

    // Never simulate a fake success message without an actual backend delivery.
    if (!endpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'Direct form submission requires a configured backend/email service (VITE_CONTACT_ENDPOINT). Your inquiry details passed validation—please send directly via email or WhatsApp below.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus({
        type: 'success',
        message:
          'Thank you! Your project inquiry has been delivered to our team. We will get back to you shortly.',
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not deliver your inquiry right now due to a network or server error. Please email sales@infisoft.co.in or message us on WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding contact-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-7" data-aos="fade-up">
            <span className="section-eyebrow">CONTACT US</span>
            <h2 className="section-heading">
              Let&apos;s Talk About{' '}
              <span className="teal-accent">Your Project.</span>
            </h2>
            <p className="section-lead mb-0">
              Tell us what you are planning. Our team would be happy to
              understand your requirements and discuss a suitable technology
              solution.
            </p>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Left Contact Information & Office Maps */}
          <div className="col-lg-5 d-flex flex-column gap-4" data-aos="fade-right">
            <div className="contact-info-card">
              <div className="d-flex align-items-start gap-3 mb-4">
                <div className="contact-icon-wrap">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="small text-muted fw-semibold">Email Us</div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="fw-bold fs-6 text-decoration-none"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3 mb-4">
                <div className="contact-icon-wrap">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="small text-muted fw-semibold">
                    Official Phone Numbers
                  </div>
                  <div className="d-flex flex-column gap-1 mt-1">
                    {COMPANY_INFO.phones.map((phone) => (
                      <a
                        key={phone.display}
                        href={phone.href}
                        className="fw-semibold text-decoration-none"
                        style={{ color: 'var(--color-dark)' }}
                      >
                        {phone.display}{' '}
                        <span className="small text-muted fw-normal">
                          ({phone.label})
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-3 pt-3 border-top">
                {COMPANY_INFO.offices.map((office) => (
                  <div key={office.id} className="d-flex align-items-start gap-3">
                    <div className="contact-icon-wrap">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="fw-bold small">{office.city}</div>
                      <p className="small text-muted mb-0">{office.address}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Google Maps for Verified Pune & Mumbai Offices */}
            <div className="contact-info-card flex-grow-1 d-flex flex-column">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <span className="fw-bold small">Office Locations Map</span>
                <div className="d-flex gap-2">
                  {COMPANY_INFO.offices.map((office) => (
                    <button
                      key={office.id}
                      type="button"
                      className={`office-tab-btn ${
                        activeOfficeId === office.id ? 'active' : ''
                      }`}
                      onClick={() => setActiveOfficeId(office.id)}
                    >
                      {office.id === 'pune' ? 'Pune' : 'Mumbai'}
                    </button>
                  ))}
                </div>
              </div>

              <iframe
                title={`Map of Infisoft Technologies ${activeOffice.city}`}
                src={activeOffice.mapEmbedUrl}
                className="office-map-frame flex-grow-1"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div className="mt-3 d-flex justify-content-between align-items-center">
                <span className="small text-muted">{activeOffice.shortLocation}</span>
                <a
                  href={activeOffice.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="small fw-semibold d-inline-flex align-items-center gap-1"
                  style={{ color: 'var(--color-primary)' }}
                >
                  Open in Google Maps <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="col-lg-7" data-aos="fade-left">
            <div className="contact-form-card h-100">
              <h3 className="h4 fw-bold mb-1">Send a Project Inquiry</h3>
              <p className="small text-muted mb-4">
                Fields marked with * are required.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="fullName" className="form-label fw-semibold small">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      className={`form-control contact-input ${
                        errors.fullName ? 'is-invalid' : ''
                      }`}
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                    {errors.fullName && (
                      <div className="invalid-feedback">{errors.fullName}</div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label fw-semibold small">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`form-control contact-input ${
                        errors.email ? 'is-invalid' : ''
                      }`}
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="mobile" className="form-label fw-semibold small">
                      Mobile Number *
                    </label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      className={`form-control contact-input ${
                        errors.mobile ? 'is-invalid' : ''
                      }`}
                      placeholder="+91 98XXXXXXXX"
                      value={formData.mobile}
                      onChange={handleChange}
                      required
                    />
                    {errors.mobile && (
                      <div className="invalid-feedback">{errors.mobile}</div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="service" className="form-label fw-semibold small">
                      Service Required *
                    </label>
                    <select
                      id="service"
                      name="service"
                      className={`form-select contact-input ${
                        errors.service ? 'is-invalid' : ''
                      }`}
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service...</option>
                      {SERVICES_DATA.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Other Custom Solution">
                        Other Custom Solution
                      </option>
                    </select>
                    {errors.service && (
                      <div className="invalid-feedback">{errors.service}</div>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="company" className="form-label fw-semibold small">
                      Company Name (Optional)
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      className="form-control contact-input"
                      placeholder="Your organization or business name"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="details" className="form-label fw-semibold small">
                      Project Details *
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={5}
                      className={`form-control contact-input ${
                        errors.details ? 'is-invalid' : ''
                      }`}
                      placeholder="Share your goals, key features, or software workflow requirements..."
                      value={formData.details}
                      onChange={handleChange}
                      required
                    />
                    {errors.details && (
                      <div className="invalid-feedback">{errors.details}</div>
                    )}
                  </div>

                  {status.type === 'success' && (
                    <div className="col-12">
                      <div className="alert alert-success d-flex align-items-start gap-2 mb-0 rounded-3">
                        <CheckCircle2 size={20} className="flex-shrink-0 mt-1" />
                        <span>{status.message}</span>
                      </div>
                    </div>
                  )}

                  {status.type === 'error' && (
                    <div className="col-12">
                      <div className="alert alert-danger d-flex align-items-start gap-2 mb-0 rounded-3">
                        <AlertCircle size={20} className="flex-shrink-0 mt-1" />
                        <span>{status.message}</span>
                      </div>
                    </div>
                  )}

                  {status.type === 'unconfigured' && (
                    <div className="col-12">
                      <div className="alert alert-warning mb-0 rounded-3">
                        <div className="d-flex align-items-start gap-2 mb-2">
                          <AlertCircle size={20} className="flex-shrink-0 mt-1" />
                          <span className="small">{status.message}</span>
                        </div>
                        <div className="d-flex flex-wrap gap-2 ps-4">
                          <a href={buildMailtoHref()} className="btn btn-sm btn-teal">
                            Send via Email App
                          </a>
                          <a
                            href={COMPANY_INFO.whatsapp.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-ivory-outline"
                          >
                            Chat on WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="col-12 pt-2">
                    <button
                      type="submit"
                      className="btn-teal w-100 justify-content-center"
                      disabled={isSubmitting}
                    >
                      <Send size={17} />
                      {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
