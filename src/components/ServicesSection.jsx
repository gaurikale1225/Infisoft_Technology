import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import IconMapper from './IconMapper';
import './ServicesSection.css';

export default function ServicesSection({ showViewAll = true }) {
  return (
    <section id="services" className="section-padding bg-coastal-soft">
      <div className="container">
        <div className="row align-items-end mb-5 g-3">
          <div className="col-lg-8" data-aos="fade-up">
            <span className="section-eyebrow">WHAT WE DO</span>
            <h2 className="section-heading">
              Complete Technology Solutions{' '}
              <span className="teal-accent">Under One Roof.</span>
            </h2>
            <p className="section-lead mb-0">
              From building your digital presence to automating business
              operations, we provide technology solutions designed around your
              goals.
            </p>
          </div>
          {showViewAll && (
            <div className="col-lg-4 text-lg-end" data-aos="fade-up" data-aos-delay="80">
              <Link to="/services" className="btn-teal">
                View All Services
                <ArrowRight size={17} />
              </Link>
            </div>
          )}
        </div>

        <div className="row g-4">
          {SERVICES_DATA.map((service, index) => (
            <div
              className="col-md-6 col-xl-3"
              key={service.id}
              id={service.id}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 80}
            >
              <article className={`service-card accent-${service.accent}`}>
                <div className="service-card-top">
                  <div className={`service-icon-box ${service.accent}`}>
                    <IconMapper name={service.icon} size={24} />
                  </div>
                  <span className="service-number-badge">
                    SERVICE {service.number}
                  </span>
                </div>

                <h3 className="h5 fw-bold mb-2">{service.title}</h3>
                <p className="small text-muted mb-0">{service.shortDesc}</p>

                <ul className="service-sub-list">
                  {service.items.map((item) => (
                    <li key={item}>
                      <span className="service-sub-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-card-footer d-flex align-items-center justify-content-between">
                  <span
                    className="small fw-medium"
                    style={{ color: 'var(--color-muted)' }}
                  >
                    {service.badge}
                  </span>
                  <Link
                    to={`/services#${service.id}`}
                    className="service-explore-link"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    Details <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>

        {showViewAll && (
          <div className="text-center mt-5" data-aos="fade-up">
            <Link to="/services" className="btn-ivory-outline">
              Explore Detailed Service Breakdown
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
