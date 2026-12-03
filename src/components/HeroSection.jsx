import React, { useEffect, useState } from 'react';
import { ArrowRight, Code2, Layers, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import './HeroSection.css';

export default function HeroSection() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      setParallax({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-glow-coral" aria-hidden="true" />
      <div className="hero-glow-seafoam" aria-hidden="true" />
      <div className="hero-deco-ring ring-1" aria-hidden="true" />
      <div className="hero-deco-ring ring-2" aria-hidden="true" />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row align-items-center g-5">
          {/* Left Content Column */}
          <div className="col-lg-6" data-aos="fade-up">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              <span>WELCOME TO INFOSOFT TECHNOLOGIES</span>
            </div>

            <h1 className="hero-title">
              Turning Ideas Into{' '}
              <span className="hero-highlight">Powerful</span> Digital Solutions.
            </h1>

            <p className="hero-subtitle">
              We design, develop, and deliver innovative software solutions that
              help businesses work smarter, grow faster, and stay ahead in a
              digital world.
            </p>

            <div className="d-flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-mustard"
                onClick={() => scrollTo('services')}
              >
                Explore Our Services
                <ArrowRight size={18} />
              </button>
              <button
                type="button"
                className="hero-btn-secondary"
                onClick={() => scrollTo('contact')}
              >
                Let&apos;s Discuss Your Project
              </button>
            </div>

            <div className="hero-trust-strip">
              <div className="hero-trust-chip">
                <Code2 size={16} color="#E7B64A" />
                <span>Custom Web &amp; Software</span>
              </div>
              <div className="hero-trust-chip">
                <Smartphone size={16} color="#75BDB5" />
                <span>Android &amp; Business Apps</span>
              </div>
              <div className="hero-trust-chip">
                <ShieldCheck size={16} color="#E98C75" />
                <span>Pune &amp; Mumbai Presence</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Technology Visual */}
          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="120">
            <div
              className="hero-visual-stage"
              style={{
                transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
                transition: 'transform 0.18s ease-out',
              }}
            >
              {/* Pondicherry Coastal Arch Backdrop */}
              <div className="hero-arch-backdrop" aria-hidden="true" />

              {/* Floating Code Snippet Card */}
              <div
                className="hero-code-card"
                style={{
                  transform: `translate3d(${-parallax.x * 0.6}px, ${-parallax.y * 0.6}px, 0)`,
                }}
                aria-hidden="true"
              >
                <div style={{ color: '#75BDB5' }}>// infisoft.architecture</div>
                <div>
                  <span style={{ color: '#E7B64A' }}>const</span> solution ={' '}
                  <span style={{ color: '#E98C75' }}>build</span>(&#123;
                </div>
                <div className="ps-3">web: &apos;responsive&apos;,</div>
                <div className="ps-3">mobile: &apos;android&apos;,</div>
                <div className="ps-3">erp: &apos;scalable&apos;</div>
                <div>&#125;);</div>
              </div>

              {/* Website Dashboard Mockup Card */}
              <div className="hero-dashboard-card">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="hero-window-dots">
                    <span style={{ background: '#E98C75' }} />
                    <span style={{ background: '#E7B64A' }} />
                    <span style={{ background: '#75BDB5' }} />
                  </div>
                  <span
                    className="badge rounded-pill"
                    style={{
                      background: 'rgba(23, 107, 104, 0.12)',
                      color: '#176B68',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                    }}
                  >
                    INFISOFT CLOUD SUITE
                  </span>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <div
                      className="p-2 rounded-3"
                      style={{ background: '#FFFFFF', border: '1px solid rgba(23,44,53,0.06)' }}
                    >
                      <div className="small text-muted" style={{ fontSize: '0.72rem' }}>
                        Workflow Module
                      </div>
                      <div className="fw-bold" style={{ color: '#176B68', fontSize: '0.92rem' }}>
                        Billing &amp; CRM
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div
                      className="p-2 rounded-3"
                      style={{ background: '#FFFFFF', border: '1px solid rgba(23,44,53,0.06)' }}
                    >
                      <div className="small text-muted" style={{ fontSize: '0.72rem' }}>
                        Platform Ready
                      </div>
                      <div className="fw-bold" style={{ color: '#172C35', fontSize: '0.92rem' }}>
                        Web + Mobile
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hero-chart-bars mb-3" aria-hidden="true">
                  <div className="hero-chart-bar" style={{ height: '42%' }} />
                  <div className="hero-chart-bar" style={{ height: '65%' }} />
                  <div className="hero-chart-bar accent" style={{ height: '55%' }} />
                  <div className="hero-chart-bar" style={{ height: '78%' }} />
                  <div className="hero-chart-bar" style={{ height: '68%' }} />
                  <div className="hero-chart-bar accent" style={{ height: '92%' }} />
                  <div className="hero-chart-bar" style={{ height: '84%' }} />
                </div>

                <div className="d-flex align-items-center justify-content-between pt-2 border-top">
                  <span className="small fw-semibold" style={{ color: '#4B616A' }}>
                    Tailored Business Systems
                  </span>
                  <span
                    className="d-inline-flex align-items-center gap-1 small fw-bold"
                    style={{ color: '#176B68' }}
                  >
                    <Sparkles size={14} color="#E98C75" /> Practical UI
                  </span>
                </div>
              </div>

              {/* Mobile Application Mockup */}
              <div
                className="hero-mobile-card"
                style={{
                  transform: `translate3d(${parallax.x * 0.7}px, ${parallax.y * 0.7}px, 0)`,
                }}
                aria-hidden="true"
              >
                <div
                  className="rounded-3 p-2 mb-2 text-white"
                  style={{
                    background: 'linear-gradient(135deg, #176B68, #75BDB5)',
                  }}
                >
                  <div style={{ fontSize: '0.62rem', opacity: 0.9 }}>Android Suite</div>
                  <div className="fw-bold" style={{ fontSize: '0.82rem' }}>
                    School &amp; Retail App
                  </div>
                </div>
                <div className="d-flex flex-column gap-2">
                  <div
                    className="p-2 rounded-2 d-flex align-items-center justify-content-between"
                    style={{ background: '#FAF7F0', fontSize: '0.68rem' }}
                  >
                    <span className="fw-semibold">Attendance</span>
                    <span
                      className="rounded-pill px-2 py-0"
                      style={{ background: 'rgba(231, 182, 74, 0.25)', fontSize: '0.62rem' }}
                    >
                      Sync
                    </span>
                  </div>
                  <div
                    className="p-2 rounded-2 d-flex align-items-center justify-content-between"
                    style={{ background: '#FAF7F0', fontSize: '0.68rem' }}
                  >
                    <span className="fw-semibold">POS Invoice</span>
                    <span
                      className="rounded-pill px-2 py-0"
                      style={{ background: 'rgba(233, 140, 117, 0.25)', fontSize: '0.62rem' }}
                    >
                      Live
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Geometric Coastal Pill */}
              <div className="hero-geo-badge d-none d-sm-inline-flex" aria-hidden="true">
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: '28px',
                    height: '28px',
                    background: 'rgba(23, 107, 104, 0.12)',
                    color: '#176B68',
                  }}
                >
                  <Layers size={15} />
                </span>
                <span>Full-Stack Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coastal Wave Divider */}
      <div className="hero-coastal-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path
            fill="#FAF7F0"
            d="M0,48 C240,86 480,10 720,44 C960,78 1200,20 1440,52 L1440,80 L0,80 Z"
          />
        </svg>
      </div>
    </section>
  );
}
