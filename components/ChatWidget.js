'use client';

import { useState, useEffect, useRef } from 'react';
import Logo from '@/components/Logo';

// ─────────────────────────────────────────────────────────────────
// INTENT RESPONSES
// ─────────────────────────────────────────────────────────────────
const RESPONSES = {
  greeting: () => `Hi there! Welcome to **Vaazhl Tech**.\n\nI'm here to help — ask me about our services, pricing, process, booking, or anything else. What can I help you with?`,
  bye: () => `Thanks for reaching out! If you have more questions, feel free to ask anytime.\n\n📧 **vaazhltechsolutions@gmail.com**\n📞 **+91 7904889787**\n\nHave a great day!`,
  about: () => `**Vaazhl Tech Solutions** was founded in 2022 with a simple mission — help businesses harness the power of technology.\n\nIn 3+ years we've delivered **25+ projects** for **20+ clients** across industries.\n\n**Our core values:**\n• Innovation First — future-proof solutions\n• Collaboration — every project is a true partnership\n• Quality — no compromise on code, performance, or UX\n\nWe offer 24/7 support and treat every client as a long-term partner.`,
  services: () => `We offer **4 core services:**\n\n**1. Web Development**\nModern, responsive web applications.\n\n**2. Mobile Apps**\nCross-platform iOS & Android solutions.\n\n**3. UI/UX Design**\nBeautiful, intuitive interfaces.\n\n**4. Tech Consulting**\nStrategic guidance to align tech with your business goals.\n\nAsk me about any specific service for more details!`,
  webdev: () => `**Web Development** is our flagship service. We build:\n\n• Responsive websites & web apps\n• E-commerce platforms\n• Custom dashboards & portals\n• API integrations & backend systems\n\nWe use **Next.js, React, Node.js** for fast, scalable, SEO-friendly solutions. Delivery: **2–8 weeks** depending on scope.\n\nReady to start? Book a **free 15-min consultation**!`,
  mobile: () => `**Mobile App Development** — cross-platform apps for iOS and Android.\n\n• Native-like performance\n• Push notifications, offline support\n• App Store & Play Store deployment\n\nTimeline: **4–10 weeks** depending on complexity. Let's discuss your idea!`,
  design: () => `**UI/UX Design** — interfaces that are beautiful and easy to use.\n\n• User research & wireframing\n• Interactive Figma prototypes\n• Brand-aligned visual design\n• Design systems & style guides\n\nGood design = better conversions and happier users.`,
  consulting: () => `**Tech Consulting** — we help you make the right technology decisions.\n\n• Tech stack selection\n• Architecture planning\n• Code audits & performance reviews\n• Digital transformation strategy\n\nWe've helped startups and businesses save time and money by choosing the right tech from day one.`,
  process: () => `**Our 4-step process:**\n\n**01 — Discovery & Planning**\nWe understand your vision, goals, and requirements. Detailed project roadmap.\n\n**02 — Design & Prototype**\nUI/UX designs and interactive prototypes aligned with your brand.\n\n**03 — Development & Build**\nAgile development with QA and performance optimization built in.\n\n**04 — Launch & Support**\nSeamless deployment, training, docs, and ongoing 24/7 support.`,
  pricing: () => `Pricing depends on scope, complexity, and timeline. We offer **custom quotes** for every project.\n\n**Typical starting ranges:**\n• Simple website: from ₹15,000\n• Web application: ₹40,000+\n• Mobile app: ₹60,000+\n• UI/UX design: ₹10,000+\n• Consulting: ₹2,000/hr\n\nBook a **free 15-min consultation** for an accurate estimate — no commitment needed.`,
  booking: () => `You can book a **free 15-minute consultation** directly on this page!\n\n👉 Click the **calendar icon** (bottom right) to pick a date and time.\n\nOr reach us directly:\n📧 **vaazhltechsolutions@gmail.com**\n📞 **+91 7904889787**\n🌐 calendly.com/vaazhltech/15min`,
  contact: () => `**Get in touch:**\n\n📧 Email: **vaazhltechsolutions@gmail.com**\n📞 Phone: **+91 7904889787**\n💬 WhatsApp: green button on the bottom right\n📍 Location: **India**\n⏱ Response time: **within 12 hours**\n\nOr use the **Contact form** on this page.`,
  testimonials: () => `**What our clients say:**\n\n⭐ **Vellingiri, Shree Delights** — Web Development\n"Exceptional web app that exceeded our expectations."\n\n⭐ **Dhanabal, FSM** — Mobile App\n"Transformed our customer engagement. Professional team."\n\n⭐ **Ashan, Pawport Transport** — UI/UX Design\n"Brought our vision to life. Delivers on time, every time."\n\n⭐ **Shanmuga Sundaram, Global Garments** — E-Commerce\n"Page load times decreased by 60%. Incredible!"\n\n**25+ projects · 100% client satisfaction**`,
  support: () => `**Yes, we provide 24/7 support!**\n\nAfter launch we offer:\n• Bug fixes and updates\n• Performance monitoring\n• Feature additions\n• Technical support via email, phone, or WhatsApp\n\nWe treat every client as a long-term partner — your success is our success.`,
  stats: () => `**Vaazhl Tech by the numbers:**\n\n📁 **25+ Projects** delivered\n👥 **20+ Happy Clients**\n📅 **3+ Years** of experience\n🕐 **24/7** Support & maintenance\n💯 **100%** Client satisfaction\n\nFounded in 2022, helping businesses across industries.`,
  technologies: () => `**Technologies we work with:**\n\n**Frontend:** React, Next.js, Tailwind CSS, TypeScript\n**Backend:** Node.js, Express, Python, REST APIs\n**Mobile:** React Native, Flutter\n**Database:** PostgreSQL, MongoDB, Firebase\n**Cloud:** AWS, Vercel, Netlify\n**Design:** Figma, Adobe XD\n\nWe choose the right stack for your project.`,
  ecommerce: () => `**E-Commerce Development** is one of our specialties!\n\n• Custom online stores\n• Shopify / WooCommerce solutions\n• Payment gateway integration (Razorpay, Stripe, PayPal)\n• Order management & inventory systems\n\nWe helped **Global Garments** cut page load time by **60%**. Want similar results?`,
  timeline: () => `**Typical project timelines:**\n\n• Simple website: **1–2 weeks**\n• Web application: **4–8 weeks**\n• Mobile app: **6–12 weeks**\n• UI/UX design: **1–3 weeks**\n• E-commerce store: **3–6 weeks**\n\nTimelines depend on scope and complexity. We can discuss yours in a free call!`,
  whatsapp: () => `You can reach us instantly on **WhatsApp**!\n\n👉 Click the **green WhatsApp button** on the bottom right of this page.\n\nOr message us directly: **+91 7904889787**`,
};

// ─────────────────────────────────────────────────────────────────
// KEYWORD → INTENT MAP
// ─────────────────────────────────────────────────────────────────
const KEYWORD_MAP = {
  hi: 'greeting', hello: 'greeting', hey: 'greeting', howdy: 'greeting',
  greetings: 'greeting', sup: 'greeting', morning: 'greeting',
  evening: 'greeting', afternoon: 'greeting',

  bye: 'bye', goodbye: 'bye', thanks: 'bye', thank: 'bye', cheers: 'bye',
  cya: 'bye', later: 'bye',

  about: 'about', company: 'about', vaazhl: 'about', founded: 'about',
  history: 'about', story: 'about', team: 'about', mission: 'about',
  vision: 'about', who: 'about', since: 'about', background: 'about',

  service: 'services', services: 'services', offer: 'services',
  offers: 'services', provide: 'services', provides: 'services',
  capabilities: 'services', capability: 'services', solutions: 'services',
  solution: 'services', specialize: 'services', specialization: 'services',
  had: 'services', have: 'services', build: 'services', builds: 'services',
  make: 'services', makes: 'services', create: 'services', creates: 'services',
  develop: 'services', develops: 'services',

  web: 'webdev', website: 'webdev', websites: 'webdev',
  webapp: 'webdev', frontend: 'webdev', backend: 'webdev',
  fullstack: 'webdev', nextjs: 'webdev', react: 'webdev',
  nodejs: 'webdev', node: 'webdev', html: 'webdev', css: 'webdev',
  javascript: 'webdev', typescript: 'webdev', portal: 'webdev',
  dashboard: 'webdev', landing: 'webdev',

  mobile: 'mobile', app: 'mobile', apps: 'mobile', android: 'mobile',
  ios: 'mobile', flutter: 'mobile', native: 'mobile',
  application: 'mobile', applications: 'mobile', smartphone: 'mobile',

  design: 'design', designer: 'design', ui: 'design', ux: 'design',
  figma: 'design', prototype: 'design', wireframe: 'design',
  branding: 'design', logo: 'design', visual: 'design',
  interface: 'design', interfaces: 'design', graphic: 'design',

  consult: 'consulting', consulting: 'consulting', consultant: 'consulting',
  strategy: 'consulting', advice: 'consulting', guidance: 'consulting',
  roadmap: 'consulting', audit: 'consulting', plan: 'consulting',
  planning: 'consulting', architecture: 'consulting',

  process: 'process', workflow: 'process', steps: 'process', step: 'process',
  approach: 'process', methodology: 'process', work: 'process',
  works: 'process', working: 'process', method: 'process',

  timeline: 'timeline', duration: 'timeline', long: 'timeline',
  fast: 'timeline', quick: 'timeline', delivery: 'timeline',
  deadline: 'timeline', week: 'timeline', weeks: 'timeline',
  month: 'timeline', months: 'timeline',

  price: 'pricing', pricing: 'pricing', cost: 'pricing', costs: 'pricing',
  budget: 'pricing', rate: 'pricing', rates: 'pricing', charge: 'pricing',
  fee: 'pricing', fees: 'pricing', quote: 'pricing', estimate: 'pricing',
  money: 'pricing', expensive: 'pricing', cheap: 'pricing',
  affordable: 'pricing', rupees: 'pricing', pay: 'pricing',
  payment: 'pricing', much: 'pricing',

  book: 'booking', booking: 'booking', schedule: 'booking',
  appointment: 'booking', meeting: 'booking', calendly: 'booking',
  calendar: 'booking', slot: 'booking', slots: 'booking',
  call: 'booking', consultation: 'booking',

  contact: 'contact', reach: 'contact', email: 'contact',
  phone: 'contact', number: 'contact', address: 'contact',
  location: 'contact', office: 'contact', india: 'contact',
  mail: 'contact', respond: 'contact', reply: 'contact',

  whatsapp: 'whatsapp', wa: 'whatsapp',

  testimonial: 'testimonials', testimonials: 'testimonials',
  review: 'testimonials', reviews: 'testimonials', client: 'testimonials',
  clients: 'testimonials', customer: 'testimonials', customers: 'testimonials',
  feedback: 'testimonials', portfolio: 'testimonials', project: 'testimonials',
  projects: 'testimonials', proof: 'testimonials', results: 'testimonials',

  support: 'support', maintain: 'support', maintenance: 'support',
  bug: 'support', bugs: 'support', fix: 'support', fixes: 'support',
  update: 'support', updates: 'support', help: 'support',
  issue: 'support', issues: 'support', launch: 'support',

  stats: 'stats', numbers: 'stats', achievement: 'stats',
  milestone: 'stats', experience: 'stats', year: 'stats', years: 'stats',
  expertise: 'stats',

  tech: 'technologies', stack: 'technologies', language: 'technologies',
  languages: 'technologies', framework: 'technologies',
  frameworks: 'technologies', tool: 'technologies', tools: 'technologies',
  technology: 'technologies', technologies: 'technologies',

  ecommerce: 'ecommerce', shop: 'ecommerce', store: 'ecommerce',
  shopify: 'ecommerce', woocommerce: 'ecommerce', sell: 'ecommerce',
  selling: 'ecommerce', cart: 'ecommerce', checkout: 'ecommerce',
  product: 'ecommerce', products: 'ecommerce', inventory: 'ecommerce',
  marketplace: 'ecommerce',
};

const INTENT_PRIORITY = [
  'greeting', 'bye', 'ecommerce', 'mobile', 'webdev', 'design',
  'consulting', 'whatsapp', 'booking', 'contact', 'pricing', 'timeline',
  'process', 'support', 'testimonials', 'technologies', 'stats',
  'services', 'about',
];

const FALLBACK = `I didn't quite catch that. Here are things I can help with:\n\n• **Services** — web, mobile, design, consulting\n• **Pricing** — cost estimates\n• **Process** — how we work\n• **Booking** — free consultation\n• **Contact** — email, phone, WhatsApp\n• **Reviews** — client testimonials\n\nJust type your question!`;

function getBotResponse(input) {
  const words = input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const votes = {};
  for (const word of words) {
    const intent = KEYWORD_MAP[word];
    if (intent) votes[intent] = (votes[intent] || 0) + 1;
  }

  if (Object.keys(votes).length === 0) return FALLBACK;

  const sorted = INTENT_PRIORITY.filter((i) => votes[i]);
  if (sorted.length === 0) {
    const best = Object.entries(votes).sort((a, b) => b[1] - a[1])[0][0];
    return RESPONSES[best] ? RESPONSES[best]() : FALLBACK;
  }

  const maxVotes = Math.max(...sorted.map((i) => votes[i]));
  const top = sorted.filter((i) => votes[i] === maxVotes)[0] || sorted[0];
  return RESPONSES[top] ? RESPONSES[top]() : FALLBACK;
}

// ─────────────────────────────────────────────────────────────────
// MARKDOWN-LITE RENDERER
// ─────────────────────────────────────────────────────────────────
function renderMessage(text) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/\*\*(.*?)\*\*/g);
    const rendered = parts.map((p, j) =>
      j % 2 === 1 ? <strong key={j}>{p}</strong> : p
    );
    return <span key={i} className="chat-line">{rendered}</span>;
  });
}

const SUGGESTIONS = [
  'What services do you offer?',
  'How much does it cost?',
  'Book a consultation',
  'How do you work?',
  'Contact details',
];

// ─────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: `Hi! I'm **Vaazhl**, your virtual assistant.\n\nAsk me anything about our services, pricing, process, or how to get in touch. How can I help you today?`,
      time: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showWidget, setShowWidget] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [unread, setUnread] = useState(0);
  const [mounted, setMounted] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Render timestamps only on the client to avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const t = setTimeout(() => setShowWidget(true), 2000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (showWidget && !open) {
      const t1 = setTimeout(() => setShowTooltip(true), 3500);
      const t2 = setTimeout(() => setShowTooltip(false), 9000);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [showWidget, open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setShowTooltip(false);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [open]);

  const sendMessage = (text) => {
    const userText = (text || input).trim();
    if (!userText) return;
    setInput('');
    setMessages((prev) => [...prev, { from: 'user', text: userText, time: new Date() }]);
    setTyping(true);
    setTimeout(() => {
      const botText = getBotResponse(userText);
      setMessages((prev) => [...prev, { from: 'bot', text: botText, time: new Date() }]);
      setTyping(false);
      if (!open) setUnread((u) => u + 1);
    }, 600 + Math.random() * 500);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const fmt = (d) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <>
      {/* Floating button */}
      <div className={`chat-widget${showWidget ? ' visible' : ''}`}>
        {showTooltip && !open && (
          <div className="chat-tooltip">
            <span>Ask me anything!</span>
            <button
              className="chat-tooltip-close"
              onClick={() => setShowTooltip(false)}
              aria-label="Close"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        )}
        <button
          className="chat-fab"
          aria-label="Open chat"
          onClick={() => setOpen((v) => !v)}
        >
          {open
            ? <i className="fa-solid fa-xmark"></i>
            : <i className="fa-solid fa-comment-dots"></i>
          }
          {!open && unread > 0 && <span className="chat-unread">{unread}</span>}
        </button>
      </div>

      {/* Chat panel */}
      <div
        className={`chat-panel${open ? ' open' : ''}`}
        role="dialog"
        aria-label="Chat with Vaazhl Tech"
      >
        {/* Header */}
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">
              <Logo size={20} aria-hidden="true" />
            </div>
            <div>
              <strong>Vaazhl Tech</strong>
              <span className="chat-online">
                <i className="fa-solid fa-circle"></i> Online
              </span>
            </div>
          </div>
          <button
            className="chat-header-close"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-bubble-wrap ${msg.from}`}>
              {msg.from === 'bot' && (
                <div className="chat-bot-icon">
                  <i className="fa-solid fa-robot"></i>
                </div>
              )}
              <div className="chat-bubble">
                <div className="chat-bubble-text">{renderMessage(msg.text)}</div>
                {mounted && <span className="chat-time">{fmt(msg.time)}</span>}
              </div>
            </div>
          ))}
          {typing && (
            <div className="chat-bubble-wrap bot">
              <div className="chat-bot-icon">
                <i className="fa-solid fa-robot"></i>
              </div>
              <div className="chat-bubble">
                <div className="chat-typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        <div className="chat-suggestions">
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              className="chat-suggestion"
              onClick={() => sendMessage(s)}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="chat-input-row">
          <input
            ref={inputRef}
            className="chat-input"
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            aria-label="Chat input"
          />
          <button
            className="chat-send"
            onClick={() => sendMessage()}
            disabled={!input.trim()}
            aria-label="Send message"
          >
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </>
  );
}
