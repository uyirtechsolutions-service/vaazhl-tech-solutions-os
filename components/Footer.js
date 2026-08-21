'use client';

export default function Footer() {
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

  const companyLinks = [
    { href: '#about', label: 'About' },
    { href: '#process', label: 'Process' },
    { href: '#testimonials', label: 'Testimonials' },
  ];

  const contactLinks = [
    { href: 'mailto:vaazhltechsolutions@gmail.com', label: 'Email Us', external: true },
    { href: 'tel:+917904889787', label: '+91 7904889787', external: true },
    { href: '#contact', label: 'Contact Form' },
  ];

  const moreLinks = [
    { href: '#services', label: 'Services' },
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
  ];

  return (
    <footer className="footer-bar">
      <div className="wrap">
        <div className="footer-top">
          {/* Brand */}
          <div>
            <div className="footer-logo">Vaazhl<span>.</span></div>
            <p className="footer-tag">
              Build your project in minutes, get full control for much longer.
            </p>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h5>Company</h5>
            {companyLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={(e) => handleAnchorClick(e, link.href)}>
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h5>Contact</h5>
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={link.external ? undefined : (e) => handleAnchorClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* More */}
          <div className="footer-col">
            <h5>More</h5>
            {moreLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={(e) => handleAnchorClick(e, link.href)}>
                {link.label}
              </a>
            ))}
          </div>

          {/* Socials + CTA */}
          <div>
            <div className="footer-socials">
              <span aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></span>
              <span aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></span>
              <span aria-label="Instagram"><i className="fa-brands fa-instagram"></i></span>
            </div>
            <p className="footer-app-label">Discover our work</p>
            <div className="footer-app-btns">
              <a href="#contact" className="app-btn" onClick={(e) => handleAnchorClick(e, '#contact')}>
                <i className="fa-solid fa-calendar-check"></i>
                <span>
                  <small>Book a free</small>
                  <strong>Consultation</strong>
                </span>
              </a>
              <a
                href="https://wa.me/917904889787"
                target="_blank"
                rel="noopener noreferrer"
                className="app-btn"
              >
                <i className="fa-brands fa-whatsapp"></i>
                <span>
                  <small>Chat on</small>
                  <strong>WhatsApp</strong>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Vaazhl Tech Solutions. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
