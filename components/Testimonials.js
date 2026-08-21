'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

const testimonials = [
  {
    quote: 'Vaazhl Tech delivered an exceptional web application that exceeded our expectations. Their attention to detail and technical expertise is outstanding.',
    name: 'Vellingiri',
    company: 'Shree Delights',
    badge: 'Web Development',
    icon: 'fa-code',
  },
  {
    quote: 'The mobile app they built for us transformed our customer engagement. Professional team with excellent communication throughout the project.',
    name: 'Dhanabal',
    company: 'FSM',
    badge: 'Mobile App',
    icon: 'fa-mobile-screen-button',
  },
  {
    quote: 'Their UI/UX design work brought our vision to life. The team is responsive, creative, and delivers on time every single time.',
    name: 'Ashan',
    company: 'Pawport Transport',
    badge: 'UI/UX Design',
    icon: 'fa-palette',
  },
  {
    quote: 'Outstanding work on our e-commerce platform. The performance improvements were incredible — page load times decreased by 60%. Highly recommended!',
    name: 'Shanmuga Sundaram',
    company: 'Global Garments',
    badge: 'E-Commerce',
    icon: 'fa-cart-shopping',
  },
];

const AUTOPLAY_INTERVAL = 4500;

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState('next'); // 'next' | 'prev'
  const timerRef = useRef(null);

  const goTo = useCallback((index, dir = 'next') => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 420);
  }, [animating]);

  const next = useCallback(() => {
    goTo((current + 1) % testimonials.length, 'next');
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + testimonials.length) % testimonials.length, 'prev');
  }, [current, goTo]);

  // Autoplay
  useEffect(() => {
    timerRef.current = setInterval(next, AUTOPLAY_INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [next]);

  // Pause on hover
  const pauseAutoplay = () => clearInterval(timerRef.current);
  const resumeAutoplay = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, AUTOPLAY_INTERVAL);
  };

  // Reveal observer
  useEffect(() => {
    const revealEls = sectionRef.current?.querySelectorAll('.reveal');
    if (!revealEls?.length) return;
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const t = testimonials[current];
  const nextT = testimonials[(current + 1) % testimonials.length];

  return (
    <section id="testimonials" className="testi-section" ref={sectionRef}>
      <video
        className="testi-video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/videos/product-video.mp4" type="video/mp4" />
      </video>
      <div className="testi-video-overlay" aria-hidden="true" />
      <div className="wrap">
        <div className="testi-grid">
          {/* ── Left: header + dots ── */}
          <div className="testi-left reveal">
            <span className="eyebrow">Testimonials</span>
            <h2>What People Say About Us.</h2>
            <div className="testi-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testi-dot${i === current ? ' active' : ''}`}
                  onClick={() => goTo(i, i > current ? 'next' : 'prev')}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* ── Right: stacked cards + arrows ── */}
          <div
            className="testi-right reveal"
            onMouseEnter={pauseAutoplay}
            onMouseLeave={resumeAutoplay}
          >
            <div className="testi-stack">
              <div className={`testi-card ${animating ? `exit-${direction}` : 'enter'}`}>
                <p className="testi-text">&ldquo;{t.quote}&rdquo;</p>
                <div className="testi-author">
                  <strong>{t.name}</strong>
                  <span>{t.company}</span>
                </div>
                <div className="testi-badge">
                  <i className={`fa-solid ${t.icon}`}></i>
                  {t.badge}
                </div>
              </div>

              {/* Next card peeking behind */}
              <div className="testi-card-behind" aria-hidden="true">
                <strong>{nextT.name}</strong>
                <span>{nextT.company}</span>
              </div>
            </div>

            <div className="testi-arrows">
              <button className="testi-arrow" onClick={prev} aria-label="Previous testimonial">
                <i className="fa-solid fa-chevron-up"></i>
              </button>
              <button className="testi-arrow" onClick={next} aria-label="Next testimonial">
                <i className="fa-solid fa-chevron-down"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
