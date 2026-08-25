'use client';

import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_AUTOREPLY_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID;
const COMPANY_EMAIL = process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'vaazhltechsolutions@gmail.com';
const HAS_EMAILJS_CONFIG = Boolean(
  EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY' &&
  EMAILJS_SERVICE_ID && EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
  EMAILJS_TEMPLATE_ID && EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID'
);

export default function Contact() {
  const contactRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: '',
  });
  const [status, setStatus] = useState({ message: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (HAS_EMAILJS_CONFIG) {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    } else {
      console.warn('EmailJS: credentials are not configured for this deployment. Falling back to direct email flow.');
    }
  }, []);

  useEffect(() => {
    const revealElements = contactRef.current?.querySelectorAll('.reveal');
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

  const handleChange = (e) => {
    const { id, value } = e.target;
    const fieldMap = {
      clientName: 'name',
      clientPhone: 'phone',
      clientEmail: 'email',
      clientRequirement: 'requirement',
    };
    const field = fieldMap[id] || id;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const showStatus = (message, type) => {
    setStatus({ message, type });
    setTimeout(() => setStatus({ message: '', type: '' }), 6000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, phone, email, requirement } = formData;

    if (!name || !phone || !email || !requirement) {
      showStatus('Please fill in all fields.', 'error');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    setIsSubmitting(true);

    if (!HAS_EMAILJS_CONFIG) {
      const fallbackSubject = encodeURIComponent('Project Inquiry');
      const fallbackBody = encodeURIComponent(
        `Hello Vaazhl Tech,\n\nI would like to discuss a project.\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nProject requirement: ${requirement}\n\nPlease contact me with next steps.`
      );
      showStatus('Email service is not configured for this deployment. Please email us directly at ' + COMPANY_EMAIL, 'error');
      window.open(`mailto:${COMPANY_EMAIL}?subject=${fallbackSubject}&body=${fallbackBody}`, '_self');
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        client_name: name,
        client_phone: phone,
        client_email: email,
        client_requirement: requirement,
        to_email: COMPANY_EMAIL,
      });

      if (EMAILJS_AUTOREPLY_TEMPLATE_ID && EMAILJS_AUTOREPLY_TEMPLATE_ID !== 'YOUR_AUTOREPLY_TEMPLATE_ID') {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, {
          client_name: name,
          client_email: email,
          client_phone: phone,
          client_requirement: requirement,
          to_email: email,
        }).catch((err) => {
          console.warn('Auto-reply email failed to send:', err);
        });
      }

      showStatus('Message sent! We\'ll get back to you within 12 hours. A confirmation email has been sent to your inbox.', 'success');
      setFormData({ name: '', phone: '', email: '', requirement: '' });

    } catch (error) {
      console.error('EmailJS error:', error);
      showStatus('Something went wrong. Please email us directly at ' + COMPANY_EMAIL, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section" ref={contactRef}>
      <div className="wrap">
        <div className="subscribe-box reveal">
          {/* Decorative rings + send icon */}
          <div className="sub-rings r1" aria-hidden="true" />
          <div className="sub-rings r2" aria-hidden="true" />
          <div className="send-circle" aria-hidden="true">
            <i className="fa-solid fa-paper-plane"></i>
          </div>

          <div className="sub-inner">
            <span className="eyebrow">Reach Us</span>
            <h2>Let's Build Something Great</h2>
            <p>
              Have a project in mind? Fill out the form and we'll get back
              to you within 12 hours with a free consultation.
            </p>

            {/* Contact info chips */}
            {/* <div className="contact-chips">
              <a className="contact-chip" href="mailto:vaazhltechsolutions@gmail.com">
                <i className="fa-solid fa-envelope"></i>
                vaazhltechsolutions@gmail.com
              </a>
              <a className="contact-chip" href="tel:+917904889787">
                <i className="fa-solid fa-phone"></i>
                +91 7904889787
              </a>
              <span className="contact-chip">
                <i className="fa-solid fa-location-dot"></i>
                India
              </span>
              <span className="contact-chip">
                <i className="fa-solid fa-clock"></i>
                Response within 12 hours
              </span>
            </div> */}

            {/* Form */}
            <form className="booking-form" id="contactForm" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group-horizontal">
                  <label className="form-label-h" htmlFor="clientName">
                    <i className="fa-solid fa-user"></i> Full Name
                  </label>
                  <input
                    className="form-input-h"
                    type="text"
                    id="clientName"
                    placeholder="John Doe"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group-horizontal">
                  <label className="form-label-h" htmlFor="clientPhone">
                    <i className="fa-solid fa-phone"></i> Phone
                  </label>
                  <input
                    className="form-input-h"
                    type="tel"
                    id="clientPhone"
                    placeholder="+91 98765 43210"
                    required
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group-horizontal full-width">
                  <label className="form-label-h" htmlFor="clientEmail">
                    <i className="fa-solid fa-envelope"></i> Email Address
                  </label>
                  <input
                    className="form-input-h"
                    type="email"
                    id="clientEmail"
                    placeholder="your@email.com"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group-horizontal full-width">
                  <label className="form-label-h" htmlFor="clientRequirement">
                    <i className="fa-solid fa-file-lines"></i> Project Details
                  </label>
                  <textarea
                    className="form-textarea-h"
                    id="clientRequirement"
                    rows="4"
                    placeholder="Tell us about your project requirements..."
                    required
                    value={formData.requirement}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <button type="submit" className="form-submit-full" id="submitBtn" disabled={isSubmitting}>
                  {isSubmitting
                    ? <><i className="fa-solid fa-spinner fa-spin"></i> Sending...</>
                    : <><i className="fa-solid fa-paper-plane"></i> Send Message</>
                  }
                </button>
              </div>
              {status.message && (
                <div className={`form-status ${status.type}`} id="formStatus">
                  <i className={`fa-solid ${status.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}`}></i>
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
