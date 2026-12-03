import React from 'react';
import { PROCESS_STEPS } from '../data/processAndIndustries';
import IconMapper from './IconMapper';
import './ProcessSection.css';

export default function ProcessSection() {
  return (
    <section id="process" className="section-padding">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '660px' }} data-aos="fade-up">
          <span className="section-eyebrow">OUR WORKING PROCESS</span>
          <h2 className="section-heading">
            From Your Idea to a{' '}
            <span className="teal-accent">Digital Solution.</span>
          </h2>
          <p className="section-lead mx-auto mb-0">
            A structured, transparent workflow from initial discovery through
            launch and ongoing support.
          </p>
        </div>

        <div className="process-timeline">
          <div className="process-connector-line d-none d-lg-block" aria-hidden="true" />
          <div className="row g-4">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                className="col-sm-6 col-lg-3"
                key={item.step}
                data-aos="fade-up"
                data-aos-delay={idx * 95}
              >
                <div className="process-step-card">
                  <div className="process-step-badge">
                    <IconMapper name={item.icon} size={24} />
                  </div>
                  <span className="process-step-num">STEP {item.step}</span>
                  <h3 className="h5 fw-bold mb-2">{item.title}</h3>
                  <p className="small text-muted mb-0">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
