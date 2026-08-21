'use client';

import { useState, useEffect } from 'react';

const WHATSAPP_NUMBER = '917904889787';
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Vaazhl Tech! I found your website and I'd like to discuss a project."
);

export default function WhatsAppWidget() {
  const [showWidget, setShowWidget] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowWidget(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`whatsapp-widget${showWidget ? ' visible' : ''}`}>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-button"
        aria-label="Chat on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>
    </div>
  );
}
