import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Code2,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import './HeroSection.css';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    themeClass: 'hero-theme-teal',
    eyebrow: 'WELCOME TO INFOSOFT TECHNOLOGIES',
    titleStart: 'Turning Ideas Into ',
    titleHighlight: 'Powerful',
    titleEnd: ' Digital Solutions.',
    highlightColor: '#E7B64A',
    accentDot: '#E98C75',
    subtitle:
      'We design, develop, and deliver innovative software solutions that help businesses work smarter, grow faster, and stay ahead in a digital world.',
    codeComment: '// infisoft.architecture',
    codeBody: { web: "'responsive'", mobile: "'android'", erp: "'scalable'" },
    suiteBadge: 'INFISOFT CLOUD SUITE',
    cardLeftLabel: 'Workflow Module',
    cardLeftTitle: 'Billing & CRM',
    cardRightLabel: 'Platform Ready',
    cardRightTitle: 'Web + Mobile',
    cardFooterLeft: 'Tailored Business Systems',
    cardFooterRight: 'Practical UI',
    mobileHeader: 'Android Suite',
    mobileTitle: 'School & Retail App',
    mobileRow1: ['Attendance', 'Sync'],
    mobileRow2: ['POS Invoice', 'Live'],
    geoBadge: 'Full-Stack Delivery',
    primaryGradient: 'linear-gradient(180deg, #75BDB5 0%, #176B68 100%)',
    secondaryGradient: 'linear-gradient(180deg, #E7B64A 0%, #E98C75 100%)',
    mobileGradient: 'linear-gradient(135deg, #176B68, #75BDB5)',
  },
  {
    id: 'slide-2',
    themeClass: 'hero-theme-navy',
    eyebrow: 'WEB DESIGN & ANDROID APPS',
    titleStart: 'Crafted Interfaces That ',
    titleHighlight: 'Elevate',
    titleEnd: ' Your Brand Online.',
    highlightColor: '#75BDB5',
    accentDot: '#E7B64A',
    subtitle:
      'From responsive corporate websites and e-commerce portals to custom Android business apps, we build fast digital products your customers love to use.',
    codeComment: '// web.and.mobile',
    codeBody: { ui: "'mobile-first'", cms: "'custom'", store: "'e-commerce'" },
    suiteBadge: 'WEB & MOBILE STUDIO',
    cardLeftLabel: 'Web Presence',
    cardLeftTitle: 'CMS & Portals',
    cardRightLabel: 'Engagement',
    cardRightTitle: 'Android Native',
    cardFooterLeft: 'Responsive Across Devices',
    cardFooterRight: 'SEO Ready',
    mobileHeader: 'Customer App',
    mobileTitle: 'Store & Portal Sync',
    mobileRow1: ['Catalog', 'Fast'],
    mobileRow2: ['Orders', 'Active'],
    geoBadge: 'Responsive UX Design',
    primaryGradient: 'linear-gradient(180deg, #75BDB5 0%, #172C35 100%)',
    secondaryGradient: 'linear-gradient(180deg, #E98C75 0%, #E7B64A 100%)',
    mobileGradient: 'linear-gradient(135deg, #172C35, #75BDB5)',
  },
  {
    id: 'slide-3',
    themeClass: 'hero-theme-coral',
    eyebrow: 'BILLING, MLM & SCHOOL ERP',
    titleStart: 'Automate Daily Work With ',
    titleHighlight: 'Smart',
    titleEnd: ' Business Software.',
    highlightColor: '#E7B64A',
    accentDot: '#75BDB5',
    subtitle:
      'Streamline retail billing, medical stores, spas, automotive centres, educational institutes, and direct-selling workflows with reliable custom software.',
    codeComment: '// business.automation',
    codeBody: { billing: "'pos-ready'", school: "'campus-erp'", mlm: "'commissions'" },
    suiteBadge: 'OPERATIONS & ERP',
    cardLeftLabel: 'Industry Suites',
    cardLeftTitle: 'Retail & Medical',
    cardRightLabel: 'Education & MLM',
    cardRightTitle: 'Member Portals',
    cardFooterLeft: 'Built Around Your Rules',
    cardFooterRight: 'Accurate Reports',
    mobileHeader: 'Operations Hub',
    mobileTitle: 'Billing & School ERP',
    mobileRow1: ['GST Bill', 'Print'],
    mobileRow2: ['Students', 'Portal'],
    geoBadge: 'Process Automation',
    primaryGradient: 'linear-gradient(180deg, #E98C75 0%, #863C31 100%)',
    secondaryGradient: 'linear-gradient(180deg, #E7B64A 0%, #176B68 100%)',
    mobileGradient: 'linear-gradient(135deg, #863C31, #E98C75)',
  },
  {
    id: 'slide-4',
    themeClass: 'hero-theme-ochre',
    eyebrow: 'TELECOM, CRM & SUPPORT',
    titleStart: 'Connected Systems Backed By ',
    titleHighlight: 'Dependable',
    titleEnd: ' Support.',
    highlightColor: '#75BDB5',
    accentDot: '#E7B64A',
    subtitle:
      'Empower your team with IVRS solutions, call centre workflows, call billing, and responsive ongoing assistance from our Pune and Mumbai offices.',
    codeComment: '// telecom.and.support',
    codeBody: { ivrs: "'automated'", crm: "'connected'", support: "'ongoing'" },
    suiteBadge: 'TELECOM & CRM CORE',
    cardLeftLabel: 'Communication',
    cardLeftTitle: 'IVRS & Call Billing',
    cardRightLabel: 'Regional Teams',
    cardRightTitle: 'Pune & Mumbai',
    cardFooterLeft: 'Smooth Post-Launch Care',
    cardFooterRight: 'Reliable SLA',
    mobileHeader: 'Telecom Desk',
    mobileTitle: 'Call & CRM Connect',
    mobileRow1: ['IVRS Flow', 'Routed'],
    mobileRow2: ['CRM Lead', 'Tracked'],
    geoBadge: 'Dedicated Assistance',
    primaryGradient: 'linear-gradient(180deg, #E7B64A 0%, #176B68 100%)',
    secondaryGradient: 'linear-gradient(180deg, #75BDB5 0%, #E98C75 100%)',
    mobileGradient: 'linear-gradient(135deg, #176B68, #E7B64A)',
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [touchStartY, setTouchStartY] = useState(null);

  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || isPaused) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      setParallax({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTouchStart = (e) => {
    setTouchStartY(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartY === null) return;
    const diff = touchStartY - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
    setTouchStartY(null);
  };

  return (
    <section
      id="home"
      className="hero-section"
      aria-roledescription="carousel"
      aria-label="Infisoft Technologies featured solutions slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Cross-fading Colored Coastal Backgrounds */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`hero-bg-layer ${slide.themeClass}`}
          style={{ opacity: idx === activeIndex ? 1 : 0 }}
          aria-hidden="true"
        />
      ))}

      <div className="hero-glow-coral" aria-hidden="true" />
      <div className="hero-glow-seafoam" aria-hidden="true" />
      <div className="hero-deco-ring ring-1" aria-hidden="true" />
      <div className="hero-deco-ring ring-2" aria-hidden="true" />

      {/* Desktop Vertical Slide Rail */}
      <div className="hero-vertical-rail" aria-label="Slide selector">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            className={`hero-rail-pill ${idx === activeIndex ? 'active' : ''}`}
            style={{
              backgroundColor:
                idx === activeIndex
                  ? slide.highlightColor
                  : 'rgba(255, 255, 255, 0.3)',
            }}
            aria-label={`Show slide ${idx + 1}: ${slide.eyebrow}`}
            aria-current={idx === activeIndex ? 'true' : undefined}
            onClick={() => setActiveIndex(idx)}
          />
        ))}
      </div>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div
          key={activeSlide.id}
          className="row align-items-center g-4 g-lg-5"
        >
          {/* Left Content Column (Animated Upward Slide-In) */}
          <div className="col-lg-6">
            <div className="hero-eyebrow hero-slide-up-1">
              <span
                className="hero-eyebrow-dot"
                style={{ backgroundColor: activeSlide.accentDot }}
              />
              <span>{activeSlide.eyebrow}</span>
            </div>

            <h1 className="hero-title hero-slide-up-2">
              {activeSlide.titleStart}
              <span
                className="hero-highlight"
                style={{ color: activeSlide.highlightColor }}
              >
                {activeSlide.titleHighlight}
              </span>
              {activeSlide.titleEnd}
            </h1>

            <p className="hero-subtitle hero-slide-up-3">
              {activeSlide.subtitle}
            </p>

            <div className="d-flex flex-wrap gap-3 hero-slide-up-4">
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

            {/* Interactive Upward Slide Controls */}
            <div className="hero-slider-controls hero-slide-up-4">
              <div className="d-flex align-items-center gap-2">
                <button
                  type="button"
                  className="hero-arrow-btn"
                  onClick={goPrev}
                  aria-label="Previous slide"
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  type="button"
                  className="hero-arrow-btn"
                  onClick={goNext}
                  aria-label="Next slide upward"
                >
                  <ArrowDown size={16} />
                </button>
              </div>

              <div className="hero-slide-dots" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Slide ${idx + 1}`}
                    className={`hero-slide-dot-btn ${
                      idx === activeIndex ? 'active' : ''
                    }`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    {idx === activeIndex && !isPaused && (
                      <span
                        key={`${activeSlide.id}-progress`}
                        className="hero-slide-dot-fill"
                        style={{ backgroundColor: activeSlide.highlightColor }}
                      />
                    )}
                    {idx === activeIndex && isPaused && (
                      <span
                        className="hero-slide-dot-fill"
                        style={{
                          backgroundColor: activeSlide.highlightColor,
                          animation: 'none',
                        }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <span className="hero-slide-counter">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>

            <div className="hero-trust-strip hero-slide-up-4">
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

          {/* Right Interactive Technology Visual (Animated Upward Entrance) */}
          <div className="col-lg-6 hero-visual-slide-up">
            <div
              className="hero-visual-stage"
              style={{
                transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
                transition: 'transform 0.18s ease-out',
              }}
            >
              <div className="hero-arch-backdrop" aria-hidden="true" />

              {/* Floating Code Snippet Card */}
              <div
                className="hero-code-card"
                style={{
                  transform: `translate3d(${-parallax.x * 0.6}px, ${parallax.y * 0.6}px, 0)`,
                }}
                aria-hidden="true"
              >
                <div style={{ color: '#75BDB5' }}>{activeSlide.codeComment}</div>
                <div>
                  <span style={{ color: '#E7B64A' }}>const</span> solution ={' '}
                  <span style={{ color: '#E98C75' }}>build</span>(&#123;
                </div>
                {Object.entries(activeSlide.codeBody).map(([k, v]) => (
                  <div className="ps-3" key={k}>
                    {k}: {v},
                  </div>
                ))}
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
                    {activeSlide.suiteBadge}
                  </span>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <div
                      className="p-2 rounded-3"
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(23,44,53,0.06)',
                      }}
                    >
                      <div className="small text-muted" style={{ fontSize: '0.72rem' }}>
                        {activeSlide.cardLeftLabel}
                      </div>
                      <div
                        className="fw-bold"
                        style={{ color: '#176B68', fontSize: '0.92rem' }}
                      >
                        {activeSlide.cardLeftTitle}
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div
                      className="p-2 rounded-3"
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(23,44,53,0.06)',
                      }}
                    >
                      <div className="small text-muted" style={{ fontSize: '0.72rem' }}>
                        {activeSlide.cardRightLabel}
                      </div>
                      <div
                        className="fw-bold"
                        style={{ color: '#172C35', fontSize: '0.92rem' }}
                      >
                        {activeSlide.cardRightTitle}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hero-chart-bars mb-3" aria-hidden="true">
                  <div
                    className="hero-chart-bar"
                    style={{ height: '42%', background: activeSlide.primaryGradient }}
                  />
                  <div
                    className="hero-chart-bar"
                    style={{ height: '65%', background: activeSlide.primaryGradient }}
                  />
                  <div
                    className="hero-chart-bar"
                    style={{ height: '55%', background: activeSlide.secondaryGradient }}
                  />
                  <div
                    className="hero-chart-bar"
                    style={{ height: '78%', background: activeSlide.primaryGradient }}
                  />
                  <div
                    className="hero-chart-bar"
                    style={{ height: '68%', background: activeSlide.primaryGradient }}
                  />
                  <div
                    className="hero-chart-bar"
                    style={{ height: '92%', background: activeSlide.secondaryGradient }}
                  />
                  <div
                    className="hero-chart-bar"
                    style={{ height: '84%', background: activeSlide.primaryGradient }}
                  />
                </div>

                <div className="d-flex align-items-center justify-content-between pt-2 border-top">
                  <span className="small fw-semibold" style={{ color: '#4B616A' }}>
                    {activeSlide.cardFooterLeft}
                  </span>
                  <span
                    className="d-inline-flex align-items-center gap-1 small fw-bold"
                    style={{ color: '#176B68' }}
                  >
                    <Sparkles size={14} color="#E98C75" />{' '}
                    {activeSlide.cardFooterRight}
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
                  style={{ background: activeSlide.mobileGradient }}
                >
                  <div style={{ fontSize: '0.62rem', opacity: 0.9 }}>
                    {activeSlide.mobileHeader}
                  </div>
                  <div className="fw-bold" style={{ fontSize: '0.82rem' }}>
                    {activeSlide.mobileTitle}
                  </div>
                </div>
                <div className="d-flex flex-column gap-2">
                  <div
                    className="p-2 rounded-2 d-flex align-items-center justify-content-between"
                    style={{ background: '#FAF7F0', fontSize: '0.68rem' }}
                  >
                    <span className="fw-semibold">{activeSlide.mobileRow1[0]}</span>
                    <span
                      className="rounded-pill px-2 py-0"
                      style={{
                        background: 'rgba(231, 182, 74, 0.25)',
                        fontSize: '0.62rem',
                      }}
                    >
                      {activeSlide.mobileRow1[1]}
                    </span>
                  </div>
                  <div
                    className="p-2 rounded-2 d-flex align-items-center justify-content-between"
                    style={{ background: '#FAF7F0', fontSize: '0.68rem' }}
                  >
                    <span className="fw-semibold">{activeSlide.mobileRow2[0]}</span>
                    <span
                      className="rounded-pill px-2 py-0"
                      style={{
                        background: 'rgba(233, 140, 117, 0.25)',
                        fontSize: '0.62rem',
                      }}
                    >
                      {activeSlide.mobileRow2[1]}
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
                <span>{activeSlide.geoBadge}</span>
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
