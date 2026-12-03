import React from 'react';
import { MapPin, Monitor, Smartphone, Database, Workflow } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left Creative Technology Illustration */}
          <div className="col-lg-5" data-aos="fade-right">
            <div className="about-visual-card">
              <div className="about-arch-shape" aria-hidden="true" />

              {/* Custom Coastal Software Studio SVG Illustration */}
              <svg
                viewBox="0 0 420 340"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-100 mb-3"
                role="img"
                aria-label="Illustration of Infisoft Technologies software engineering, web platforms, and mobile application development"
              >
                {/* Pondicherry Inspired Architectural Arch */}
                <path
                  d="M60 300V130C60 69.2487 109.249 20 170 20H250C310.751 20 360 69.2487 360 130V300H60Z"
                  fill="#FAF7F0"
                  stroke="#75BDB5"
                  strokeWidth="2"
                />
                <circle cx="322" cy="74" r="24" fill="#E7B64A" fillOpacity="0.35" />
                <circle cx="98" cy="240" r="32" fill="#E98C75" fillOpacity="0.22" />

                {/* Desktop Screen Mockup */}
                <rect
                  x="92"
                  y="78"
                  width="236"
                  height="156"
                  rx="14"
                  fill="#FFFFFF"
                  stroke="#172C35"
                  strokeWidth="2.5"
                />
                <rect x="92" y="78" width="236" height="28" rx="14" fill="#176B68" />
                <circle cx="110" cy="92" r="4" fill="#E98C75" />
                <circle cx="124" cy="92" r="4" fill="#E7B64A" />
                <circle cx="138" cy="92" r="4" fill="#75BDB5" />

                {/* Dashboard Cards Inside Screen */}
                <rect x="108" y="120" width="94" height="50" rx="8" fill="#E7F3F2" />
                <rect x="118" y="132" width="44" height="7" rx="3.5" fill="#176B68" />
                <rect x="118" y="146" width="68" height="12" rx="4" fill="#75BDB5" />

                <rect x="214" y="120" width="98" height="96" rx="8" fill="#FAF7F0" />
                <rect x="226" y="136" width="14" height="62" rx="4" fill="#75BDB5" />
                <rect x="248" y="152" width="14" height="46" rx="4" fill="#176B68" />
                <rect x="270" y="128" width="14" height="70" rx="4" fill="#E7B64A" />
                <rect x="292" y="144" width="14" height="54" rx="4" fill="#E98C75" />

                <rect x="108" y="182" width="94" height="34" rx="8" fill="#FDF3DF" />
                <rect x="120" y="195" width="62" height="8" rx="4" fill="#E7B64A" />

                {/* Floating Mobile Frame */}
                <rect
                  x="278"
                  y="168"
                  width="82"
                  height="136"
                  rx="14"
                  fill="#FFFFFF"
                  stroke="#172C35"
                  strokeWidth="2.5"
                />
                <rect x="290" y="184" width="58" height="34" rx="7" fill="#176B68" />
                <rect x="290" y="228" width="58" height="12" rx="4" fill="#E98C75" fillOpacity="0.45" />
                <rect x="290" y="248" width="44" height="10" rx="4" fill="#75BDB5" fillOpacity="0.55" />
                <rect x="290" y="268" width="58" height="20" rx="6" fill="#E7B64A" />

                {/* Coastal Wave Base */}
                <path
                  d="M40 302C105 282 175 318 245 298C300 282 342 292 380 302"
                  stroke="#176B68"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>

              <div className="d-flex flex-wrap gap-2 justify-content-center">
                <span className="about-location-pill">
                  <MapPin size={15} color="#176B68" />
                  Pune HQ
                </span>
                <span className="about-location-pill">
                  <MapPin size={15} color="#E98C75" />
                  Mumbai Office
                </span>
              </div>

              <div className="row g-2 mt-3">
                <div className="col-6">
                  <div className="p-2.5 rounded-3 bg-white border d-flex align-items-center gap-2 p-2">
                    <Monitor size={18} color="#176B68" />
                    <span className="small fw-semibold">Web &amp; Portals</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2.5 rounded-3 bg-white border d-flex align-items-center gap-2 p-2">
                    <Smartphone size={18} color="#E98C75" />
                    <span className="small fw-semibold">Android Apps</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2.5 rounded-3 bg-white border d-flex align-items-center gap-2 p-2">
                    <Database size={18} color="#176B68" />
                    <span className="small fw-semibold">Business ERP</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2.5 rounded-3 bg-white border d-flex align-items-center gap-2 p-2">
                    <Workflow size={18} color="#B8861A" />
                    <span className="small fw-semibold">Automation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right About Content Column */}
          <div className="col-lg-7" data-aos="fade-left">
            <span className="section-eyebrow">ABOUT INFISOFT</span>
            <h2 className="section-heading">
              Technology That Moves Your{' '}
              <span className="teal-accent">Business Forward.</span>
            </h2>

            <p className="text-body-secondary mb-3" style={{ fontSize: '1.03rem' }}>
              Infisoft Technologies is a software development and IT solutions
              company headquartered in Pune, India. We focus on developing
              practical, innovative, and customized technology solutions that
              help businesses simplify operations, improve productivity, and
              strengthen their digital presence.
            </p>
            <p className="text-body-secondary mb-3">
              From website development and mobile applications to business
              management software and enterprise solutions, we work to turn
              business requirements into reliable digital experiences.
            </p>
            <p className="fw-semibold mb-4" style={{ color: 'var(--color-primary)' }}>
              Our approach combines technology, creativity, and a clear
              understanding of business needs.
            </p>

            {/* Three Information Cards */}
            <div className="row g-3">
              {COMPANY_INFO.aboutPillars.map((pillar, idx) => (
                <div
                  className="col-md-4"
                  key={pillar.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 90}
                >
                  <div className="about-pillar-card">
                    <div className={`about-pillar-icon ${pillar.accent}`}>
                      <i className={`bi ${pillar.icon}`} aria-hidden="true" />
                    </div>
                    <h3 className="h6 fw-bold mb-2">{pillar.title}</h3>
                    <p className="small text-muted mb-0">{pillar.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
