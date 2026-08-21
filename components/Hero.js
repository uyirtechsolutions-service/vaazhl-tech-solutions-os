'use client';

import { useEffect, useRef } from 'react';

export default function Hero({ onBookNow }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const revealElements = heroRef.current?.querySelectorAll('.reveal:not(.visible)');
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

  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    const targetEl = document.querySelector(href);
    if (targetEl) {
      const navbar = document.getElementById('mainNavbar');
      const headerOffset = navbar ? navbar.offsetHeight : 60;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div ref={heroRef}>
      <div className="hero-section wrap" id="home">
        <div className="hero-grid">
          {/* ── Left: copy ── */}
          <div className="hero-copy reveal visible">
            <span className="hero-eyebrow">Your Business with Our Code</span>
            <h1>
              Build Your{' '}
              <span className="swoosh-word">
                Vision
                <svg className="swoosh" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 10 C 60 3, 140 3, 196 9" />
                </svg>
              </span>{' '}
              with Vaazhl Tech
            </h1>
            <p className="hero-desc">
              We craft modern web applications, mobile solutions, and digital
              experiences that help businesses grow and innovate.
            </p>
            <div className="hero-btns">
              <button className="btn btn-yellow" onClick={onBookNow}>
                Start a Project
              </button>
              <button className="play-demo" onClick={(e) => handleAnchorClick(e, '#process')}>
                <span className="play-btn">
                  <i className="fa-solid fa-play"></i>
                </span>
                How We Work
              </button>
            </div>
            <div className="hero-rating">
              <span className="stars">
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                &nbsp;25+ Projects Delivered
              </span>
              <span>Trusted by businesses across industries</span>
            </div>
          </div>

          {/* ── Right: visual ── */}
          <div className="hero-visual reveal visible">
            <div className="hero-blob" aria-hidden="true" />
            <i className="fa-solid fa-paper-plane plane-deco p1" aria-hidden="true"></i>
            <i className="fa-solid fa-paper-plane plane-deco p2" aria-hidden="true"></i>

            <div className="hero-photo-main">
              <video
                className="hero-photo-img"
                src="/videos/home-video.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              />
              <div className="photo-glow" />
            </div>

            <div className="bubble b1">
              <i className="fa-solid fa-bolt"></i> Fast delivery.
            </div>
            <div className="bubble b2">
              <i className="fa-solid fa-rocket"></i> Innovation first.
            </div>
            <div className="bubble b3">
              <i className="fa-solid fa-headset"></i> Real support.
            </div>
            <div className="bubble b4">
              <i className="fa-solid fa-shield-halved"></i> Secure & scalable.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}