import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SERVICES_DATA } from '../data/servicesData';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', hash: 'home', route: '/' },
  { label: 'About Us', hash: 'about', route: '/about' },
  { label: 'Services', hash: 'services', route: '/services', hasDropdown: true },
  { label: 'Industries', hash: 'industries', route: '/#industries' },
  { label: 'Our Works', hash: 'works', route: '/works' },
  { label: 'Contact', hash: 'contact', route: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.hash]);

  const scrollToSection = (sectionId) => {
    setMobileOpen(false);
    setDropdownOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`infisoft-navbar ${
          isTransparent ? 'navbar-transparent' : 'navbar-solid'
        }`}
      >
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <Link
              to="/"
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              aria-label="Infisoft Technologies Home"
            >
              <BrandLogo light={isTransparent} />
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="d-none d-lg-flex align-items-center"
              aria-label="Primary Navigation"
            >
              {NAV_ITEMS.map((item) =>
                item.hasDropdown ? (
                  <div
                    key={item.label}
                    className={`services-dropdown-wrap ${dropdownOpen ? 'is-open' : ''}`}
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      className="nav-link-custom d-inline-flex align-items-center gap-1"
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      onClick={() => scrollToSection('services')}
                    >
                      <span>{item.label}</span>
                      <ChevronDown size={15} />
                    </button>

                    <div className="services-dropdown-panel" role="menu">
                      <div className="d-flex align-items-center justify-content-between pb-2 mb-2 border-bottom">
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            color: 'var(--color-primary)',
                            textTransform: 'uppercase',
                          }}
                        >
                          Our 8 Core Solutions
                        </span>
                        <Link
                          to="/services"
                          className="small fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
                          style={{ color: 'var(--color-primary)' }}
                        >
                          View All <ArrowRight size={14} />
                        </Link>
                      </div>
                      <div className="row g-1">
                        {SERVICES_DATA.map((service) => (
                          <div className="col-6" key={service.id}>
                            <Link
                              to={`/services#${service.id}`}
                              className="dropdown-service-item text-decoration-none"
                              role="menuitem"
                            >
                              <span className="dropdown-service-num">
                                {service.number}
                              </span>
                              <div>
                                <div className="fw-semibold small lh-sm">
                                  {service.title}
                                </div>
                                <div
                                  className="text-muted"
                                  style={{ fontSize: '0.72rem' }}
                                >
                                  {service.badge}
                                </div>
                              </div>
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    className={`nav-link-custom ${
                      location.pathname === item.route && item.route !== '/'
                        ? 'active'
                        : ''
                    }`}
                    onClick={() => scrollToSection(item.hash)}
                  >
                    {item.label}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className={`ms-3 ${isTransparent ? 'btn-mustard' : 'btn-teal'}`}
                style={{ padding: '0.62rem 1.35rem', fontSize: '0.9rem' }}
              >
                Let&apos;s Talk
                <ArrowRight size={16} />
              </button>
            </nav>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="mobile-toggle-btn d-lg-none"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`mobile-nav-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <aside
        className={`mobile-nav-drawer ${mobileOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom">
          <BrandLogo light={false} />
          <button
            type="button"
            className="btn btn-sm rounded-circle p-2"
            style={{
              backgroundColor: 'rgba(23, 44, 53, 0.08)',
              color: 'var(--color-dark)',
            }}
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="d-flex flex-column">
          {NAV_ITEMS.map((item) =>
            item.hasDropdown ? (
              <div key={item.label}>
                <button
                  type="button"
                  className="mobile-nav-link"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 0.25s ease',
                    }}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="ps-2 py-2 d-flex flex-column gap-1">
                    {SERVICES_DATA.map((service) => (
                      <Link
                        key={service.id}
                        to={`/services#${service.id}`}
                        className="py-2 px-2 rounded small fw-medium text-decoration-none"
                        style={{ color: 'var(--color-muted)' }}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span
                          className="me-2 fw-bold"
                          style={{
                            color: 'var(--color-primary)',
                            fontFamily: 'var(--font-mono)',
                          }}
                        >
                          {service.number}
                        </span>
                        {service.title}
                      </Link>
                    ))}
                    <Link
                      to="/services"
                      className="py-2 px-2 small fw-bold text-decoration-none"
                      style={{ color: 'var(--color-primary)' }}
                      onClick={() => setMobileOpen(false)}
                    >
                      View All Services →
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <button
                key={item.label}
                type="button"
                className="mobile-nav-link"
                onClick={() => scrollToSection(item.hash)}
              >
                <span>{item.label}</span>
                <ArrowRight size={16} style={{ color: 'var(--color-primary)' }} />
              </button>
            )
          )}
        </div>

        <div className="mt-4 pt-2">
          <button
            type="button"
            className="btn-teal w-100"
            onClick={() => scrollToSection('contact')}
          >
            Let&apos;s Talk About Your Project
            <ArrowRight size={16} />
          </button>
        </div>
      </aside>
    </>
  );
}
