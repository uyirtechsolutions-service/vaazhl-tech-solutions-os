'use client';

import { useEffect, useRef, useState } from 'react';

export default function CountUp({ value, duration = 2000, delay = 0, start = false }) {
  const [display, setDisplay] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const animationFrameRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (hasAnimated) return;

    const runAnimation = () => {
      if (hasAnimated) return;
      setHasAnimated(true);

      const match = value.match(/^(\d+)(.*)$/);
      if (!match) {
        setDisplay(value);
        return;
      }

      const target = parseInt(match[1], 10);
      const suffix = match[2];
      let startTime = null;

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(eased * target) + suffix);

        if (progress < 1) {
          animationFrameRef.current = requestAnimationFrame(step);
        }
      };

      animationFrameRef.current = requestAnimationFrame(step);
    };

    if (start) {
      if (delay > 0) {
        timeoutRef.current = setTimeout(runAnimation, delay);
      } else {
        runAnimation();
      }
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (delay > 0) {
              timeoutRef.current = setTimeout(runAnimation, delay);
            } else {
              runAnimation();
            }
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration, delay, start, hasAnimated]);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return <span ref={ref}>{display}</span>;
}