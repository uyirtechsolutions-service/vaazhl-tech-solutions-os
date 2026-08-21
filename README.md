# Vaazhl Tech Solutions — Official Site

The official website for Vaazhl Tech Solutions, built with **Next.js 14** (App Router), **React 18**, and **EmailJS** for contact form handling.

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

Then fill in your EmailJS credentials in `.env.local` (see `EMAILJS_SETUP.md` for detailed instructions).

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
├── app/
│   ├── layout.js          # Root layout with fonts & metadata
│   ├── page.js            # Main page (assembles all sections)
│   └── globals.css        # Global styles & design system
├── components/
│   ├── Navbar.js          # Sticky navbar with mobile drawer
│   ├── Hero.js            # Hero section with animated code particles
│   ├── Testimonials.js    # Testimonial slider with auto-play
│   ├── About.js           # About section with story & values
│   ├── Contact.js         # Contact form with EmailJS integration
│   └── Footer.js          # Footer with links & contact info
├── public/                # Static assets (favicon, images)
└── .env.example           # Environment variable template
```

## 🧩 Features

- **Single-page scroll** layout with smooth anchor navigation
- **Responsive design** — mobile-first with desktop enhancements
- **Scroll-reveal animations** using IntersectionObserver
- **Testimonial slider** with auto-play, swipe support, and dot navigation
- **Mobile drawer** navigation with keyboard (Escape) support
- **EmailJS contact form** with validation and auto-reply
- **Next.js App Router** with static generation
- **next/font** for optimized font loading (Space Grotesk & Inter)

## 🔧 Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS notification template ID |
| `NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID` | EmailJS auto-reply template ID |
| `NEXT_PUBLIC_COMPANY_EMAIL` | Company email to receive inquiries |

## 📄 License

© 2025 Vaazhl Tech Solutions. All rights reserved.