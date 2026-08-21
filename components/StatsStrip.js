'use client';

import { useEffect, useRef } from 'react';
import CountUp from '@/components/CountUp';

const stats = [
  { num: '25+', label: 'Projects' },
  { num: '20+', label: 'Happy Clients' },
  { num: '3+', label: 'Years' },
  { num: '24/7', label: 'Support' },
  { num: '100%', label: 'Satisfaction' },
];

export default function StatsStrip() {
  const stripRef = useRef(null);

  useEffect(() => {
    const revealElements = stripRef.current?.querySelectorAll('.reveal');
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
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );
      revealElements.forEach((el) => revealObserver.observe(el));
      return () => revealObserver.disconnect();
    } else if (revealElements) {
      revealElements.forEach((el) => el.classList.add('visible'));
    }
  }, []);

  return (
    <div className="stats-strip" ref={stripRef}>
      <div className="wrap">
        <div className="stats-strip-inner reveal">
          {stats.map((stat, index) => (
            <div className="stat-item" key={index}>
              <div className="stat-num">
                <CountUp value={stat.num} delay={index * 150} />
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
