import React, { useState } from 'react';
import {
  ArrowRight,
  Database,
  MapPin,
  Monitor,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import './AboutSection.css';

const CAPABILITY_CHIPS = [
  { label: 'Web & Portals', icon: Monitor, color: '#176B68' },
  { label: 'Android Apps', icon: Smartphone, color: '#E98C75' },
  { label: 'Business ERP', icon: Database, color: '#176B68' },
  { label: 'Automation', icon: Workflow, color: '#B8861A' },
];

export default function AboutSection() {
  const [activePillar, setActivePillar] = useState(0);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className="section-padding about-section">
      <div className="about-ambient-orb orb-left" aria-hidden="true" />
      <div className="about-ambient-orb orb-right" aria-hidden="true" />

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-center g-5">
          {/* Left Creative Image & Animated Coastal Frame */}
          <div className="col-lg-5" data-aos="fade-right">
            <div className="about-stage-wrapper">
              <div className="about-visual-card">
                <div className="about-arch-shape" aria-hidden="true" />
                <div className="about-orbit-ring" aria-hidden="true" />

                <div className="about-floating-badge">
                  <span className="about-pulse-dot" />
                  <span>Pune &amp; Mumbai Engineering Studio</span>
                </div>

                {/* Pondicherry-Arch Framed Optimized WebP Studio Image */}
                <div className="about-photo-frame mb-3">
                  <img
                    src="/images/about-studio.webp"
                    alt="Infisoft Technologies software engineers and designers collaborating on web dashboards and mobile app wireframes in a modern coastal-themed studio"
                    loading="lazy"
                    className="about-studio-img"
                  />
                  <div className="about-photo-gradient" aria-hidden="true" />
                  <div className="about-photo-caption-pill">
                    <span className="about-location-pill">
                      <MapPin size={14} color="#176B68" />
                      Pune HQ · Kothrud
                    </span>
                    <span className="about-location-pill">
                      <MapPin size={14} color="#E98C75" />
                      Mumbai · Andheri West
                    </span>
                  </div>
                </div>

                <div className="row g-2 position-relative" style={{ zIndex: 1 }}>
                  {CAPABILITY_CHIPS.map((chip) => {
                    const Icon = chip.icon;
                    return (
                      <div className="col-6" key={chip.label}>
                        <div className="about-cap-chip">
                          <Icon size={18} color={chip.color} />
                          <span className="small fw-semibold">{chip.label}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right About Content Column */}
          <div className="col-lg-7" data-aos="fade-left">
            <span className="section-eyebrow">ABOUT INFOSOFT</span>
            <h2 className="section-heading">
              Technology That Moves Your{' '}
              <span className="teal-accent">Business Forward.</span>
            </h2>

            <p className="text-body-secondary mb-3" style={{ fontSize: '1.04rem' }}>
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

            <div className="about-highlight-quote">
              Our approach combines technology, creativity, and a clear
              understanding of business needs.
            </div>

            {/* Interactive Three Information Cards */}
            <div className="row g-3 mb-4">
              {COMPANY_INFO.aboutPillars.map((pillar, idx) => (
                <div
                  className="col-md-4"
                  key={pillar.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 90}
                >
                  <div
                    className={`about-pillar-card accent-${pillar.accent} ${
                      activePillar === idx ? 'is-active' : ''
                    }`}
                    onMouseEnter={() => setActivePillar(idx)}
                    onClick={() => setActivePillar(idx)}
                  >
                    <div className="about-pillar-top">
                      <div className={`about-pillar-icon ${pillar.accent}`}>
                        <i className={`bi ${pillar.icon}`} aria-hidden="true" />
                      </div>
                      <span className="about-pillar-index">0{idx + 1}</span>
                    </div>
                    <h3 className="h6 fw-bold mb-2">{pillar.title}</h3>
                    <p className="small text-muted mb-0">{pillar.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-teal"
                onClick={() => scrollTo('services')}
              >
                Explore Our Solutions
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn-ivory-outline"
                onClick={() => scrollTo('contact')}
              >
                Speak With Our Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
