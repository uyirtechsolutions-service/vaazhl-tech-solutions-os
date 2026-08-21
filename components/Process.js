'use client';

import { useEffect, useRef } from 'react';

const steps = [
  {
    icon: 'fa-magnifying-glass',
    illustration: 'discovery',
    title: 'Discovery & Planning',
    desc: 'We start by understanding your vision, goals, and requirements. We create a detailed project roadmap.',
  },
  {
    icon: 'fa-pen-to-square',
    illustration: 'design',
    title: 'Design & Prototype',
    desc: 'Our designers craft intuitive UI/UX designs and interactive prototypes that match your brand perfectly.',
  },
  {
    icon: 'fa-code',
    illustration: 'development',
    title: 'Development & Build',
    desc: 'We build scalable, secure, and high-performance solutions using cutting-edge technology.',
  },
  {
    icon: 'fa-rocket',
    illustration: 'launch',
    title: 'Launch & Support',
    desc: 'We deploy your product and offer ongoing support to ensure long-term success.',
  },
];

function StepIllustration({ type }) {
  if (type === 'discovery') {
    return (
      <svg viewBox="0 0 180 130" role="img" aria-label="Planning checklist and target">
        <rect x="38" y="17" width="82" height="101" rx="8" fill="#fff" stroke="#d8e5d1" strokeWidth="4" />
        <rect x="62" y="10" width="34" height="15" rx="5" fill="#72c934" />
        <circle cx="58" cy="47" r="9" fill="#a8e875" /><path d="m53 47 4 4 8-9" stroke="#4da91c" strokeWidth="3" fill="none" />
        <circle cx="58" cy="72" r="9" fill="#a8e875" /><path d="m53 72 4 4 8-9" stroke="#4da91c" strokeWidth="3" fill="none" />
        <circle cx="58" cy="97" r="9" fill="#a8e875" /><path d="m53 97 4 4 8-9" stroke="#4da91c" strokeWidth="3" fill="none" />
        <path d="M78 47h27M78 72h27M78 97h27" stroke="#d8e5d1" strokeWidth="5" strokeLinecap="round" />
        <circle cx="126" cy="84" r="31" fill="#effbdc" stroke="#9bdc61" strokeWidth="5" />
        <circle cx="126" cy="84" r="19" fill="none" stroke="#72c934" strokeWidth="6" />
        <path d="m140 98 21 19" stroke="#72c934" strokeWidth="7" strokeLinecap="round" />
        <path d="m150 80 22-20" stroke="#72c934" strokeWidth="7" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'design') {
    return (
      <svg viewBox="0 0 180 130" role="img" aria-label="Design board and prototype">
        <rect x="23" y="20" width="134" height="91" rx="8" fill="#fff" stroke="#cfe1c5" strokeWidth="4" />
        <path d="M23 36h134" stroke="#72c934" strokeWidth="15" />
        <circle cx="34" cy="28" r="3" fill="#fff" /><circle cx="45" cy="28" r="3" fill="#fff" /><circle cx="56" cy="28" r="3" fill="#fff" />
        <rect x="39" y="51" width="37" height="25" rx="4" fill="#e8f8d9" /><path d="m44 69 10-10 8 7 7-9 4 12" fill="#83d448" />
        <rect x="87" y="52" width="50" height="7" rx="3" fill="#d8e5d1" /><rect x="87" y="67" width="37" height="7" rx="3" fill="#d8e5d1" />
        <rect x="39" y="87" width="88" height="7" rx="3" fill="#d8e5d1" />
        <path d="m137 93 17-17 9 9-17 17-12 3z" fill="#72c934" /><path d="m151 79 9 9" stroke="#fff" strokeWidth="3" />
      </svg>
    );
  }

  if (type === 'development') {
    return (
      <svg viewBox="0 0 180 130" role="img" aria-label="Code editor and settings">
        <rect x="19" y="20" width="137" height="92" rx="9" fill="#20232b" />
        <circle cx="32" cy="32" r="4" fill="#ff6872" /><circle cx="45" cy="32" r="4" fill="#ffce55" /><circle cx="58" cy="32" r="4" fill="#72c934" />
        <path d="M37 54h46M37 67h31M37 80h53M37 93h37" stroke="#b9ff66" strokeWidth="5" strokeLinecap="round" />
        <path d="m106 63-12 12 12 12M122 63l12 12-12 12M117 59l-7 32" stroke="#e7f7d6" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="140" cy="99" r="23" fill="#e7f7d6" stroke="#fff" strokeWidth="5" />
        <path d="m140 88 4 7 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z" fill="#6bc42e" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 130" role="img" aria-label="Rocket launch and analytics">
      <path d="M22 108c18-18 35-15 49 0M70 108c15-20 35-15 48 0M118 108c12-16 28-14 40 0" stroke="#c9ecad" strokeWidth="12" strokeLinecap="round" />
      <path d="M76 88c-11-21-5-51 28-71 20 28 13 57-8 71z" fill="#fff" stroke="#72c934" strokeWidth="4" />
      <circle cx="97" cy="42" r="10" fill="#20232b" stroke="#72c934" strokeWidth="4" />
      <path d="m78 76-17 17 22-5M106 74l18 15-21-3" fill="#b9ff66" stroke="#72c934" strokeWidth="4" strokeLinejoin="round" />
      <path d="M86 88c-1 9 2 15 8 20 7-5 10-11 9-20" fill="#72c934" />
      <rect x="134" y="59" width="34" height="37" rx="5" fill="#fff" stroke="#d8e5d1" strokeWidth="3" />
      <path d="M141 87v-9M150 87V70M159 87v-15" stroke="#72c934" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function Process() {
  const processRef = useRef(null);

  useEffect(() => {
    const revealElements = processRef.current?.querySelectorAll('.reveal');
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
    <section id="process" className="process-section" ref={processRef}>
      <div className="process-dots process-dots-right" aria-hidden="true" />
      <div className="process-flight" aria-hidden="true">
        <svg viewBox="0 0 190 110" focusable="false">
          <path d="M8 92c35 8 50-18 71-34 20-15 35 6 45-13 8-14 18-25 47-33" />
        </svg>
        <i className="fa-solid fa-paper-plane" />
      </div>
      <div className="wrap">
        <div className="process-heading reveal">
            <span className="eyebrow">Easy and Fast</span>
            <h2>Build Your Project<br />In 4 <span>Easy Steps</span></h2>
            <p>Our streamlined process ensures your project is delivered<br className="process-heading-break" /> on time, on budget, and beyond expectations.</p>
        </div>

        <div className="process-cards reveal">
          {steps.map((step, index) => (
            <article className="process-card" key={step.title}>
              <div className="process-icon"><i className={`fa-solid ${step.icon}`}></i></div>
              <span className="process-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <div className="process-card-rule" />
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
