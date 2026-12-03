import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CAPABILITY_PILLARS } from '../data/processAndIndustries';
import 'swiper/css';
import 'swiper/css/pagination';
import './CapabilitiesSection.css';

export default function CapabilitiesSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section id="capabilities" className="section-padding capabilities-section">
      <div className="container">
        <div className="row align-items-end mb-5 g-4">
          <div className="col-lg-8" data-aos="fade-up">
            <span className="section-eyebrow">CORE CAPABILITIES</span>
            <h2 className="section-heading">
              Building Digital Experiences{' '}
              <span style={{ color: 'var(--color-accent)' }}>That Matter.</span>
            </h2>
            <p className="mb-0" style={{ color: 'rgba(250, 247, 240, 0.85)', maxWidth: '640px' }}>
              Instead of vanity metrics, we focus on dependable engineering
              pillars—combining web platforms, Android apps, business billing
              suites, and telecom automation built around your workflows.
            </p>
          </div>
          <div className="col-lg-4 d-flex justify-content-lg-end gap-2" data-aos="fade-up">
            <button
              ref={prevRef}
              type="button"
              className="capabilities-nav-btn"
              aria-label="Previous capability slide"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              ref={nextRef}
              type="button"
              className="capabilities-nav-btn"
              aria-label="Next capability slide"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <Swiper
            className="capabilities-swiper pb-5"
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={22}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: true }}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
          >
            {CAPABILITY_PILLARS.map((pillar) => (
              <SwiperSlide key={pillar.code} className="h-auto">
                <div className="capability-slide-card">
                  <span className={`capability-code-tag ${pillar.accent}`}>
                    {pillar.code}
                  </span>
                  <h3 className="h5 fw-bold mb-2">{pillar.title}</h3>
                  <p className="small text-muted mb-3">{pillar.description}</p>
                  <div className="capability-pill-list">
                    {pillar.tags.map((tag) => (
                      <span className="capability-pill" key={tag}>
                        <CheckCircle2
                          size={13}
                          className="me-1"
                          style={{ color: 'var(--color-primary)' }}
                        />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
