import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { SERVICES_DATA } from '../data/servicesData';
import IconMapper from '../components/IconMapper';
import ProcessSection from '../components/ProcessSection';
import CtaSection from '../components/CtaSection';

export default function ServicesPage() {
  const location = useLocation();

  useDocumentMeta(
    'Services | Infisoft Technologies - Web, Mobile, Custom Software & Automation',
    'Explore Infisoft Technologies services: Website Design & Development, Mobile Apps, Custom Software, MLM Software, Billing & POS, School Management, E-commerce, and Telecom Solutions.'
  );

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    }
  }, [location.hash]);

  return (
    <>
      <section className="inner-page-hero">
        <div className="container">
          <span className="section-eyebrow">WHAT WE DO</span>
          <h1 className="mb-3">Complete Technology Solutions Under One Roof.</h1>
          <p
            className="mb-0"
            style={{ color: 'rgba(250, 247, 240, 0.88)', maxWidth: '640px' }}
          >
            From building your digital presence to automating business
            operations, we provide technology solutions designed around your
            goals.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row g-4">
            {SERVICES_DATA.map((service) => (
              <div className="col-lg-6" key={service.id} id={service.id}>
                <article className="bg-white rounded-4 overflow-hidden border h-100 shadow-sm d-flex flex-column">
                  <div
                    className="position-relative overflow-hidden"
                    style={{ aspectRatio: '16 / 8' }}
                  >
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="w-100 h-100 object-fit-cover"
                    />
                    <span className="service-number-pill">
                      SERVICE {service.number} · {service.badge}
                    </span>
                  </div>

                  <div className="p-4 p-md-5 d-flex flex-column flex-grow-1">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className={`service-icon-box ${service.accent}`}>
                        <IconMapper name={service.icon} size={23} />
                      </div>
                      <h2 className="h4 fw-bold mb-0">{service.title}</h2>
                    </div>

                    <p className="text-muted mb-4">{service.shortDesc}</p>

                    <h3
                      className="small fw-bold text-uppercase mb-3"
                      style={{
                        color: 'var(--color-primary)',
                        letterSpacing: '0.08em',
                      }}
                    >
                      Services Include
                    </h3>
                    <div className="row g-2 mb-4">
                      {service.items.map((item) => (
                        <div className="col-sm-6" key={item}>
                          <div className="d-flex align-items-start gap-2 small fw-medium">
                            <CheckCircle2
                              size={16}
                              className="flex-shrink-0 mt-1"
                              style={{ color: 'var(--color-primary)' }}
                            />
                            <span>{item}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto">
                      <Link to="/contact" className="btn-ivory-outline btn-sm">
                        Request Consultation
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <CtaSection />
    </>
  );
}
