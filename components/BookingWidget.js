'use client';

import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import Logo from '@/components/Logo';

const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_AUTOREPLY_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID;
const COMPANY_EMAIL = process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'vaazhltechsolutions@gmail.com';
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || 'https://calendly.com/vaazhltech/15min';
const HAS_EMAILJS_CONFIG = Boolean(
  EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY' &&
  EMAILJS_SERVICE_ID && EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
  EMAILJS_TEMPLATE_ID && EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID'
);

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM', '06:00 PM',
];

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const BOOKED_SLOTS = {
  '2026-08-15': ['10:00 AM', '02:00 PM'],
  '2026-08-16': ['11:00 AM', '03:00 PM'],
  '2026-08-18': ['09:00 AM', '01:00 PM'],
  '2026-08-20': ['12:00 PM', '04:00 PM'],
};

const WHAT_TO_EXPECT = [
  { icon: 'fa-clock', text: '15-minute call' },
  { icon: 'fa-comments', text: 'Discuss your project' },
  { icon: 'fa-file-lines', text: 'Free proposal' },
  { icon: 'fa-indian-rupee-sign', text: 'No commitment' },
];

export default function BookingWidget({ bookingOpen, setBookingOpen }) {
  const [showWidget, setShowWidget] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [status, setStatus] = useState({ message: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowWidget(true), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (HAS_EMAILJS_CONFIG) {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    } else {
      console.warn('EmailJS: credentials are not configured for this deployment. Falling back to direct email/Calendly flow.');
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = bookingOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [bookingOpen]);

  const fmt = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  const isPast = (day) => {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day) < t;
  };

  const isFullyBooked = (day) => {
    const s = fmt(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
    return (BOOKED_SLOTS[s] || []).length >= 4;
  };

  const isSelected = (day) =>
    selectedDate === fmt(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));

  const selectDate = (day) => {
    setSelectedDate(fmt(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)));
    setSelectedTime(null);
  };

  const today = new Date();
  const canGoPrev =
    currentMonth.getFullYear() > today.getFullYear() ||
    (currentMonth.getFullYear() === today.getFullYear() && currentMonth.getMonth() > today.getMonth());

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const availableSlots = selectedDate
    ? TIME_SLOTS.filter((s) => !(BOOKED_SLOTS[selectedDate] || []).includes(s))
    : TIME_SLOTS;

  const handleChange = (e) => {
    const map = { bookingName: 'name', bookingEmail: 'email', bookingPhone: 'phone' };
    setFormData((p) => ({ ...p, [map[e.target.id] || e.target.id]: e.target.value }));
  };

  const showMsg = (message, type) => {
    setStatus({ message, type });
    setTimeout(() => setStatus({ message: '', type: '' }), 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone } = formData;
    if (!selectedDate || !selectedTime) return showMsg('Please pick a date and time.', 'error');
    if (!name || !email || !phone) return showMsg('Please fill in all fields.', 'error');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showMsg('Enter a valid email.', 'error');

    setIsSubmitting(true);
    if (!HAS_EMAILJS_CONFIG) {
      const fallbackSubject = encodeURIComponent('Consultation Booking Request');
      const fallbackBody = encodeURIComponent(
        `Hello Vaazhl Tech,\n\nI would like to book a consultation.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nPreferred date: ${selectedDate}\nPreferred time: ${selectedTime}\n\nPlease confirm availability.`
      );
      showMsg('Email service is not configured for this deployment. Please email us directly at ' + COMPANY_EMAIL, 'error');
      window.open(`mailto:${COMPANY_EMAIL}?subject=${fallbackSubject}&body=${fallbackBody}`, '_self');
      setIsSubmitting(false);
      return;
    }

    try {
      const formattedDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      });
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        client_name: name, client_phone: phone, client_email: email,
        client_requirement: `Consultation Booking\nDate: ${formattedDate}\nTime: ${selectedTime}`,
        to_email: COMPANY_EMAIL,
      });
      if (EMAILJS_AUTOREPLY_TEMPLATE_ID && EMAILJS_AUTOREPLY_TEMPLATE_ID !== 'YOUR_AUTOREPLY_TEMPLATE_ID') {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, {
          client_name: name, client_email: email, client_phone: phone,
          client_requirement: `Consultation Confirmation\nDate: ${formattedDate}\nTime: ${selectedTime}`,
          to_email: email,
        }).catch(() => {});
      }
      showMsg('Booking confirmed! Check your email.', 'success');
      setFormData({ name: '', email: '', phone: '' });
      setSelectedDate(null);
      setSelectedTime(null);
      setTimeout(() => setBookingOpen(false), 2200);
    } catch {
      showMsg('Something went wrong. Email us at ' + COMPANY_EMAIL, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* FAB */}
      <div className={`booking-widget${showWidget ? ' visible' : ''}`}>
        <button className="booking-widget-button" aria-label="Book a consultation" onClick={() => setBookingOpen(true)}>
          <i className="fa-solid fa-calendar-check"></i>
        </button>
      </div>

      {/* Modal */}
      {bookingOpen && (
        <div
          className="bk-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) setBookingOpen(false); }}
        >
          <div className="bk-modal">

            {/* ── LEFT PANEL ── */}
            <div className="bk-left">
              <div className="bk-left-logo">
                <Logo size={28} onDark aria-hidden="true" />
                <span>Vaazhl Tech</span>
              </div>

              <div className="bk-left-heading">
                <h2>Book a <em>Free</em> Consultation</h2>
                <p>15 minutes. No commitment. Just ideas.</p>
              </div>

              <ul className="bk-expect">
                {WHAT_TO_EXPECT.map((item, i) => (
                  <li key={i}>
                    <span className="bk-expect-icon"><i className={`fa-solid ${item.icon}`}></i></span>
                    {item.text}
                  </li>
                ))}
              </ul>

              <div className="bk-left-footer">
                <a href={`mailto:${COMPANY_EMAIL}`}>
                  <i className="fa-solid fa-envelope"></i> {COMPANY_EMAIL}
                </a>
                
              </div>
            </div>

            {/* ── CENTER: CALENDAR ── */}
            <div className="bk-center">
              <div className="bk-section-label">
                <i className="fa-solid fa-calendar-days"></i> Pick a Date
              </div>

              {/* Month nav */}
              <div className="bk-cal-nav">
                <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
                  disabled={!canGoPrev} className="bk-cal-arrow" aria-label="Prev month">
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                <span className="bk-cal-month">{MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}</span>
                <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
                  className="bk-cal-arrow" aria-label="Next month">
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>

              {/* Day labels */}
              <div className="bk-cal-grid">
                {DAYS.map((d, i) => (
                  <div key={i} className="bk-cal-label">{d}</div>
                ))}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`e${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const past = isPast(day);
                  const booked = isFullyBooked(day);
                  const sel = isSelected(day);
                  return (
                    <button
                      key={day}
                      className={`bk-day${past || booked ? ' disabled' : ''}${sel ? ' selected' : ''}`}
                      disabled={past || booked}
                      onClick={() => selectDate(day)}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Time slots */}
              <div className="bk-section-label" style={{ marginTop: '14px' }}>
                <i className="fa-solid fa-clock"></i>
                {selectedDate
                  ? ` Times for ${new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}`
                  : ' Select a date first'}
              </div>
              <div className={`bk-times${!selectedDate ? ' bk-times-empty' : ''}`}>
                {selectedDate
                  ? availableSlots.map((slot) => (
                    <button
                      key={slot}
                      className={`bk-time${selectedTime === slot ? ' selected' : ''}`}
                      onClick={() => setSelectedTime(slot)}
                    >
                      {slot}
                    </button>
                  ))
                  : <span className="bk-times-hint">Pick a date to see available times</span>
                }
              </div>
            </div>

            {/* ── RIGHT: FORM ── */}
            <div className="bk-right">
              <button className="bk-close" aria-label="Close" onClick={() => setBookingOpen(false)}>
                <i className="fa-solid fa-xmark"></i>
              </button>

              <div className="bk-section-label">
                <i className="fa-solid fa-user"></i> Your Details
              </div>

              {/* Summary chips */}
              <div className="bk-summary-chips">
                <div className={`bk-chip${selectedDate ? ' filled' : ''}`}>
                  <i className="fa-solid fa-calendar-day"></i>
                  <span>{selectedDate
                    ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
                    : 'No date'}</span>
                </div>
                <div className={`bk-chip${selectedTime ? ' filled' : ''}`}>
                  <i className="fa-solid fa-clock"></i>
                  <span>{selectedTime || 'No time'}</span>
                </div>
              </div>

              <form className="bk-form" onSubmit={handleSubmit} noValidate autoComplete="off">
                <div className="bk-field">
                  <label htmlFor="bookingName">
                    <i className="fa-solid fa-user"></i> Full Name
                  </label>
                  <input
                    id="bookingName" type="text" placeholder="John Doe"
                    value={formData.name} onChange={handleChange} required
                    autoComplete="off"
                  />
                </div>

                <div className="bk-field">
                  <label htmlFor="bookingEmail">
                    <i className="fa-solid fa-envelope"></i> Email
                  </label>
                  <input
                    id="bookingEmail" type="email" placeholder="you@example.com"
                    value={formData.email} onChange={handleChange} required
                    autoComplete="email"
                  />
                </div>

                <div className="bk-field">
                  <label htmlFor="bookingPhone">
                    <i className="fa-solid fa-phone"></i> Phone
                  </label>
                  <input
                    id="bookingPhone" type="tel" placeholder="+91 98765 43210"
                    value={formData.phone} onChange={handleChange} required
                    autoComplete="tel"
                  />
                </div>

                {status.message && (
                  <div className={`bk-status ${status.type}`}>
                    <i className={`fa-solid ${status.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}`}></i>
                    {status.message}
                  </div>
                )}

                <button
                  type="submit"
                  className="bk-submit"
                  disabled={isSubmitting || !selectedDate || !selectedTime}
                >
                  {isSubmitting
                    ? <><i className="fa-solid fa-spinner fa-spin"></i> Booking...</>
                    : <><i className="fa-solid fa-calendar-check"></i> Confirm Booking</>
                  }
                </button>

                {(!selectedDate || !selectedTime) && (
                  <p className="bk-hint">
                    <i className="fa-solid fa-arrow-left"></i> Select a date and time first
                  </p>
                )}
              </form>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
