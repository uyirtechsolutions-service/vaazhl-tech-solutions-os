'use client';

import { useEffect, useRef } from 'react';

const services = [
  {
    icon: 'fa-laptop-code',
    tint: 'tint-blue',
    title: 'Web Development',
    desc: 'Modern, responsive web applications built with cutting-edge frameworks.',
  },
  {
    icon: 'fa-mobile-screen-button',
    tint: 'tint-yellow',
    title: 'Mobile Apps',
    desc: 'Cross-platform mobile solutions for iOS and Android that users love.',
  },
  {
    icon: 'fa-palette',
    tint: 'tint-coral',
    title: 'UI/UX Design',
    desc: 'Beautiful, intuitive interfaces designed to convert and delight.',
  },
  {
    icon: 'fa-chart-line',
    tint: 'tint-purple',
    title: 'Tech Consulting',
    desc: 'Strategic technology guidance to align tech with your business goals.',
  },
];

export default function Services() {
  const servicesRef = useRef(null);

  useEffect(() => {
    const revealElements = servicesRef.current?.querySelectorAll('.reveal');
    if (revealElements && revealElements.length > 0 && 'IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -40px 0px',
        }
      );
      revealElements.forEach((el) => revealObserver.observe(el));
      return () => revealObserver.disconnect();
    } else if (revealElements) {
      revealElements.forEach((el) => el.classList.add('visible'));
    }
  }, []);

  return (
    <section id="services" className="services-section" ref={servicesRef}>
      <div className="wrap">
        <div className="section-head reveal">
          <div className="plus-grid" aria-hidden="true">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i}>+</span>
            ))}
          </div>
          <span className="eyebrow">Services</span>
          <h2>We Offer Best Services</h2>
        </div>

        <div className="services-grid reveal">
          {services.map((service, index) => (
            <div className={`svc-card${index === 0 ? ' active' : ''}`} key={index}>
              <div className={`svc-icon-wrap ${service.tint}`}>
                <i className={`fa-solid ${service.icon}`}></i>
              </div>
              <h3 className="svc-title">{service.title}</h3>
              <p className="svc-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
