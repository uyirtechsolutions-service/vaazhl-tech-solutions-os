'use client';

import { useState, useEffect } from 'react';
import Logo from '@/components/Logo';

export default function Navbar({ onGetStarted }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section tracking — reliable getBoundingClientRect approach
  useEffect(() => {
    const sectionIds = ['home', 'services', 'about', 'process', 'testimonials', 'contact'];

    const updateActive = () => {
      const navbar = document.getElementById('mainNavbar');
      const offset = (navbar?.offsetHeight || 60) + 24;
      const scrollY = window.scrollY;

      const positions = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const top = el.getBoundingClientRect().top + scrollY - offset;
          return { id, top };
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      let current = positions[0]?.id || 'home';
      for (const { id, top } of positions) {
        if (scrollY >= top) current = id;
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    const t = setTimeout(updateActive, 200);
    return () => {
      window.removeEventListener('scroll', updateActive);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    const targetEl = document.querySelector(href);
    if (targetEl) {
      const navbar = document.getElementById('mainNavbar');
      const headerOffset = navbar ? navbar.offsetHeight : 60;
      const offsetPosition =
        targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setDrawerOpen(false);
  };

  const navItems = [
    { href: '#services', label: 'Services' },
    { href: '#about', label: 'About' },
    { href: '#process', label: 'Process' },
    { href: '#testimonials', label: 'Testimonials' },
  ];

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="mainNavbar">
        <div className="navbar-inner">
          <a href="#home" className="logo-mark" onClick={(e) => handleAnchorClick(e, '#home')}>
            <Logo className="logo-svg" aria-hidden="true" />
            <span className="logo-text">
              <span className="logo-text-main">Vaazhl</span>
              <span className="logo-text-sub">Tech</span>
            </span>
          </a>

          <div className="nav-links">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.href.slice(1) ? 'active' : ''}
                onClick={(e) => handleAnchorClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <a
              href="#contact"
              className="nav-login"
              onClick={(e) => handleAnchorClick(e, '#contact')}
            >
              Reach Us
            </a>
            <button
              className="btn-signup"
              onClick={() => { setDrawerOpen(false); onGetStarted?.(); }}
            >
              Get Started
            </button>
            <button
              className="hamburger"
              id="mobileMenuBtn"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <i className={`fa-solid ${drawerOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`mobile-overlay${drawerOpen ? ' open' : ''}`}
        id="mobileDrawer"
        onClick={(e) => { if (e.target === e.currentTarget) setDrawerOpen(false); }}
      >
        <div className="mobile-drawer">
          <div className="mobile-drawer-header">
            <span className="mobile-drawer-title">Navigation</span>
            <button id="closeDrawerBtn" aria-label="Close menu" onClick={() => setDrawerOpen(false)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`mobile-nav-link${activeSection === item.href.slice(1) ? ' active' : ''}`}
              onClick={(e) => handleAnchorClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className={`mobile-nav-link${activeSection === 'contact' ? ' active' : ''}`}
            onClick={(e) => handleAnchorClick(e, '#contact')}
          >
            Reach Us
          </a>
          <div className="mobile-drawer-actions">
            <button
              className="btn btn-yellow full-width-btn"
              onClick={() => { setDrawerOpen(false); onGetStarted?.(); }}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
