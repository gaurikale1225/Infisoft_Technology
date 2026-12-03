import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import 'swiper/css';
import 'swiper/css/pagination';
import './TestimonialsSection.css';

/**
 * Displays verified, publication-approved client testimonials.
 * Per project requirements, this section stays hidden until genuine
 * approved testimonials are added to COMPANY_INFO.approvedTestimonials.
 */
export default function TestimonialsSection() {
  const testimonials = COMPANY_INFO.approvedTestimonials;

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="section-padding testimonials-section">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '620px' }}>
          <span className="section-eyebrow">CLIENT VOICES</span>
          <h2 className="section-heading">What Our Clients Say.</h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: true }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={`${item.clientName}-${item.companyName}`}>
              <article className="testimonial-card">
                <Quote size={28} color="#E98C75" className="mb-3" />
                <p className="text-muted mb-4">&ldquo;{item.feedback}&rdquo;</p>
                <div className="d-flex align-items-center gap-3">
                  {item.avatar && (
                    <img
                      src={item.avatar}
                      alt={item.clientName}
                      loading="lazy"
                      width="48"
                      height="48"
                      className="rounded-circle object-fit-cover"
                    />
                  )}
                  <div>
                    <div className="fw-bold">{item.clientName}</div>
                    <div className="small text-muted">{item.companyName}</div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
