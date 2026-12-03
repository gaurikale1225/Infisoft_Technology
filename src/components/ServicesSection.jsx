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
        <div className="row align-items-end mb-4 g-3">
          <div className="col-lg-8" data-aos="fade-up">
            <span className="section-eyebrow">WHAT WE DO</span>
            <h2 className="section-heading mb-1">
              Complete Technology Solutions{' '}
              <span className="teal-accent">Under One Roof.</span>
            </h2>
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
              className="col-sm-6 col-lg-3"
              key={service.id}
              id={service.id}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 75}
            >
              <article className="service-card">
                <div className="service-thumb-wrap">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="service-thumb-img"
                  />
                  <div className="service-thumb-overlay" aria-hidden="true" />
                  <span className="service-number-pill">
                    {service.number} · {service.badge}
                  </span>
                  <div className={`service-floating-icon ${service.accent}`}>
                    <IconMapper name={service.icon} size={20} />
                  </div>
                </div>

                <div className="service-card-body">
                  <h3 className="h6 fw-bold mb-2">{service.title}</h3>
                  <p className="service-summary-text">{service.conciseSummary}</p>

                  <div className="service-card-footer d-flex align-items-center justify-content-between">
                    <Link
                      to={`/services#${service.id}`}
                      className="service-explore-link"
                      aria-label={`Explore ${service.title}`}
                    >
                      Explore Service <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        {showViewAll && (
          <div className="text-center mt-5" data-aos="fade-up">
            <Link to="/services" className="btn-ivory-outline">
              View All Services
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
