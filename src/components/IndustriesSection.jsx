import React from 'react';
import { INDUSTRIES_DATA } from '../data/processAndIndustries';
import IconMapper from './IconMapper';
import './IndustriesSection.css';

export default function IndustriesSection() {
  return (
    <section id="industries" className="section-padding industries-section">
      <div className="container">
        <div className="row align-items-end mb-5 g-3">
          <div className="col-lg-8" data-aos="fade-up">
            <span className="section-eyebrow">INDUSTRIES WE SERVE</span>
            <h2 className="section-heading mb-0">
              Technology Solutions for{' '}
              <span className="teal-accent">Different Industries.</span>
            </h2>
          </div>
          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="80">
            <p className="text-muted mb-0">
              Tailored digital workflows adapted to the operational realities of
              each sector we serve.
            </p>
          </div>
        </div>

        <div className="industry-grid-row">
          {INDUSTRIES_DATA.map((industry, idx) => (
            <div
              className="industry-card"
              key={industry.name}
              data-aos="fade-up"
              data-aos-delay={idx * 65}
            >
              <div className={`industry-icon-circle ${industry.accent}`}>
                <IconMapper name={industry.icon} size={22} />
              </div>
              <h3 className="h6 fw-bold mb-0">{industry.name}</h3>
              <p className="small text-muted mb-0">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
