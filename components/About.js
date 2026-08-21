'use client';

import { useEffect, useRef } from 'react';

const features = [
  {
    icon: 'fa-lightbulb',
    title: 'Innovation First',
    desc: 'Fresh ideas for future-ready solutions.',
  },
  {
    icon: 'fa-medal',
    title: 'Quality Driven',
    desc: 'High-quality, scalable, and secure delivery.',
  },
  {
    icon: 'fa-bullseye',
    title: 'Client Success',
    desc: 'Your goals guide every measurable outcome.',
  },
  {
    icon: 'fa-shield-halved',
    title: 'Reliable Partner',
    desc: 'Trusted partnerships built for lasting results.',
  },
];

function AboutCollage() {
  return (
    <div className="about-collage">
      <div className="about-collage-blob" aria-hidden="true"></div>

      {/* About us image without container */}
      <img
        src="/videos/aboutus-img.png"
        alt="Vaazhl Tech Team"
        className="about-collage-img"
      />

      <div className="about-dots about-dots-top" aria-hidden="true"></div>
      <div className="about-dots about-dots-bottom" aria-hidden="true"></div>
      <div className="about-plane" aria-hidden="true"><i className="fa-solid fa-paper-plane"></i></div>

      <div className="about-badge about-badge-1 reveal">
        <span className="about-badge-icon"><i className="fa-solid fa-users"></i></span>
        <span className="about-badge-text">Expert Team</span>
      </div>
      <div className="about-badge about-badge-2 reveal">
        <span className="about-badge-icon"><i className="fa-solid fa-code"></i></span>
        <span className="about-badge-text">Clean Code</span>
      </div>
      <div className="about-badge about-badge-3 reveal">
        <span className="about-badge-icon"><i className="fa-solid fa-chart-line"></i></span>
        <span className="about-badge-text">Results Driven</span>
      </div>
      <div className="about-badge about-badge-4 reveal">
        <span className="about-badge-icon"><i className="fa-solid fa-shield-halved"></i></span>
        <span className="about-badge-text">Trusted by<br />Businesses</span>
      </div>

      <div className="about-growth" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
        <i className="fa-solid fa-arrow-trend-up"></i>
      </div>
    </div>
  );
}

export default function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const revealElements = aboutRef.current?.querySelectorAll('.reveal');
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
    <section id="about" className="about-section" ref={aboutRef}>
      <div className="wrap">
        <div className="about-new-grid">
          {/* Left — copy */}
          <div className="about-new-copy reveal">
            <span className="eyebrow">About Us</span>
            <h2 className="about-new-headline">
              Building Solutions.
              <br />
              Empowering <em>Growth.</em>
            </h2>
            <p className="about-new-intro">
              At Vaazhl Tech, we turn ideas into powerful digital experiences.
              With a passion for innovation and a commitment to excellence, we
              help businesses thrive in the digital world.
            </p>

            <div className="about-new-features">
              {features.map((feature, index) => (
                <div className="about-new-feature" key={index}>
                  <div className="about-new-feature-icon">
                    <i className={`fa-solid ${feature.icon}`}></i>
                  </div>
                  <div className="about-new-feature-copy">
                    <div className="about-new-feature-title">{feature.title}</div>
                    <p className="about-new-feature-desc">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-new-quote reveal reveal-delay-2">
              <span className="about-quote-glow" aria-hidden="true"></span>
              <div className="about-quote-mark" aria-hidden="true">
                <i className="fa-solid fa-quote-left"></i>
              </div>
              <div className="about-quote-content">
                <span className="about-quote-label">Our Promise</span>
                <blockquote>
                  We don&apos;t just build applications, we build <em>partnerships.</em>
                </blockquote>
                <p className="about-quote-support">Built on trust, clarity, and shared growth.</p>
              </div>
            </div>
          </div>

          {/* Right — illustration collage */}
          <div className="about-new-visual reveal">
            <AboutCollage />
          </div>
        </div>
      </div>
    </section>
  );
}