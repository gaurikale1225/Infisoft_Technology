import React from 'react';
import { WHY_CHOOSE_ITEMS } from '../data/processAndIndustries';
import IconMapper from './IconMapper';
import './WhyChooseSection.css';

export default function WhyChooseSection() {
  return (
    <section id="why-infisoft" className="section-padding">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }} data-aos="fade-up">
          <span className="section-eyebrow">WHY INFOSOFT</span>
          <h2 className="section-heading">
            Your Technology Partner for{' '}
            <span className="teal-accent">What&apos;s Next.</span>
          </h2>
          <p className="section-lead mx-auto mb-0">
            Every engagement starts with clarity—aligning software usability,
            maintainability, and real business workflows.
          </p>
        </div>

        <div className="row g-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <div
              className="col-md-6 col-lg-4"
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 85}
            >
              <div className="why-card">
                <div className={`why-icon-pill ${item.accent}`}>
                  <IconMapper name={item.icon} size={23} />
                </div>
                <h3 className="h5 fw-bold mb-2">{item.title}</h3>
                <p className="text-muted mb-0">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
