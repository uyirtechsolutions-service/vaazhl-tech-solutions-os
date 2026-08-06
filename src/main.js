import './style.css';
import emailjs from '@emailjs/browser';

/* ============================================================
   VAAZHL TECH — Single-Page Scroll App
   - Smooth anchor scroll with header offset
   - Scroll-reveal animations on view
   - Active section navbar highlighting
   - Mobile menu drawer
   - EmailJS contact form submission
   ============================================================ */

// ─────────────────────────────────────────────────────────────
// EmailJS Configuration
// ─────────────────────────────────────────────────────────────
// Environment variables are loaded from .env file
// See EMAILJS_SETUP.md for detailed instructions
//
// Email Flow:
// - Client submits form → Vaazhl Tech receives notification email
// - Client also receives auto-reply confirmation email
// ─────────────────────────────────────────────────────────────
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_AUTOREPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
const COMPANY_EMAIL = import.meta.env.VITE_COMPANY_EMAIL || 'vaazhltechsolutions@gmail.com';

// Initialize EmailJS
if (EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init(EMAILJS_PUBLIC_KEY);
} else {
  console.warn('EmailJS: Please configure your credentials in the .env file');
}


// ─────────────────────────────────────────────────────────────
// DOM Ready
// ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Navbar Scroll & Shadow Effect ─────────────────────
  const navbar = document.getElementById('mainNavbar');
  if (navbar) {
    const checkNavbar = () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', checkNavbar, { passive: true });
    checkNavbar();
  }

  // ── 2. Scroll Reveal Intersection Observer ───────────────
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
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
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  // ── 3. Active Section Highlighting in Navbar ──────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (sections.length > 0 && navLinks.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const href = link.getAttribute('href');
              if (href === `#${id}`) {
                link.classList.add('active');
              } else {
                link.classList.remove('active');
              }
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '-60px 0px -40% 0px',
      }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // ── 4. Smooth Anchor Scrolling ───────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = navbar ? navbar.offsetHeight : 60;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  // ── 5. Mobile Drawer ──────────────────────────────────────
  const mobileBtn   = document.getElementById('mobileMenuBtn');
  const closeBtn    = document.getElementById('closeDrawerBtn');
  const drawer      = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function openDrawer() {
    drawer?.classList.add('open');
    mobileBtn?.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    drawer?.classList.remove('open');
    mobileBtn?.setAttribute('aria-expanded', 'false');
  }

  mobileBtn?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  drawer?.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
  mobileLinks.forEach((link) => link.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) closeDrawer();
  });

  // ── 6. Testimonial Slider ─────────────────────────────────
  const slider = document.querySelector('.testi-slider');
  if (slider) {
    const track = slider.querySelector('.testi-slider-track');
    const cards = slider.querySelectorAll('.testi-card');
    const dotsContainer = slider.querySelector('.testi-slider-dots');
    
    let currentIndex = 0;
    let cardsPerView = 1;
    const totalCards = cards.length;

    function getCardsPerView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }

    function getMaxIndex() {
      return Math.max(0, totalCards - cardsPerView);
    }

    function createDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      const maxIndex = getMaxIndex();
      for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('button');
        dot.className = 'testi-slider-dot' + (i === currentIndex ? ' active' : '');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }

    function updateDots() {
      if (!dotsContainer) return;
      const dots = dotsContainer.querySelectorAll('.testi-slider-dot');
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    }

    function goToSlide(index) {
      const maxIndex = getMaxIndex();
      currentIndex = Math.max(0, Math.min(index, maxIndex));
      
      const card = cards[0];
      if (!card) return;
      const cardWidth = card.offsetWidth;
      const gap = 20;
      const offset = currentIndex * (cardWidth + gap);
      
      track.style.transform = `translateX(-${offset}px)`;
      updateDots();
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    function handleSwipe() {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;
      
      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    }

    // Auto-play
    let autoPlayInterval;
    const AUTO_PLAY_DELAY = 2000; // 2 seconds

    function startAutoPlay() {
      stopAutoPlay();
      autoPlayInterval = setInterval(() => {
        const maxIndex = getMaxIndex();
        if (currentIndex >= maxIndex) {
          goToSlide(0);
        } else {
          nextSlide();
        }
      }, AUTO_PLAY_DELAY);
    }

    function stopAutoPlay() {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
      }
    }

    // Pause on hover
    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);

    // Pause on focus (accessibility)
    slider.addEventListener('focusin', stopAutoPlay);
    slider.addEventListener('focusout', startAutoPlay);

    // Initialize
    cardsPerView = getCardsPerView();
    createDots();
    goToSlide(0);
    startAutoPlay();

    // Update on resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        cardsPerView = getCardsPerView();
        createDots();
        goToSlide(Math.min(currentIndex, getMaxIndex()));
      }, 250);
    });
  }

  // ── 7. Contact Form — EmailJS ─────────────────────────────
  const form      = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const statusDiv = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name        = document.getElementById('clientName')?.value.trim();
      const phone       = document.getElementById('clientPhone')?.value.trim();
      const email       = document.getElementById('clientEmail')?.value.trim();
      const requirement = document.getElementById('clientRequirement')?.value.trim();

      if (!name || !phone || !email || !requirement) {
        showStatus('Please fill in all fields.', 'error');
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showStatus('Please enter a valid email address.', 'error');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      // Check if EmailJS is configured
      if (!EMAILJS_PUBLIC_KEY || EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        showStatus('⚠️ Email service not configured. Please email us directly at ' + COMPANY_EMAIL, 'error');
        return;
      }

      try {
        // Step 1: Send notification email to Vaazhl Tech
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          client_name: name,
          client_phone: phone,
          client_email: email,
          client_requirement: requirement,
          to_email: COMPANY_EMAIL,
        });

        // Step 2: Send auto-reply confirmation to client
        // Only sends if autoreply template is configured
        if (EMAILJS_AUTOREPLY_TEMPLATE_ID && EMAILJS_AUTOREPLY_TEMPLATE_ID !== 'YOUR_AUTOREPLY_TEMPLATE_ID') {
          await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, {
            client_name: name,
            client_email: email,
            client_phone: phone,
            client_requirement: requirement,
            to_email: email,
          }).catch((err) => {
            console.warn('Auto-reply email failed to send:', err);
            // Don't fail the whole process if auto-reply fails
          });
        }

        showStatus('✅ Message sent successfully! We\'ll get back to you within 12 hours. A confirmation email has been sent to your inbox.', 'success');
        form.reset();

      } catch (error) {
        console.error('EmailJS error:', error);
        showStatus('Something went wrong. Please email us directly at ' + COMPANY_EMAIL, 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    });
  }

  function showStatus(message, type) {
    if (!statusDiv) return;
    statusDiv.textContent = message;
    statusDiv.className = 'form-status ' + type;
    setTimeout(() => { statusDiv.className = 'form-status'; }, 6000);
  }

});
