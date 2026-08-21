/* ============================================================
   Vaazhl Tech — Main JS
   ============================================================ */

(function () {
  'use strict';

  /* ── DOM refs ──────────────────────────────────────────── */
  const navbar = document.getElementById('mainNavbar');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const mobileNavLinks = mobileOverlay ? mobileOverlay.querySelectorAll('.mobile-nav-link') : [];
  const desktopNavLinks = document.querySelectorAll('#desktopNav .nav-link');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const countUpEls = document.querySelectorAll('.count-up');
  const revealEls = document.querySelectorAll('.reveal:not(.visible)');

  let drawerOpen = false;
  let activeSection = 'home';

  /* ── Navbar scroll effect ──────────────────────────────── */
  function updateNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  /* ── Active section tracking ───────────────────────────── */
  function updateActiveSection() {
    const sectionIds = ['home', 'testimonials', 'about', 'process', 'contact'];
    const navHeight = navbar ? navbar.offsetHeight : 60;
    const offset = navHeight + 24;
    const scrollY = window.scrollY;

    const positions = sectionIds
      .map(function (id) {
        var el = document.getElementById(id);
        if (!el) return null;
        var top = el.getBoundingClientRect().top + scrollY - offset;
        return { id: id, top: top };
      })
      .filter(Boolean)
      .sort(function (a, b) { return a.top - b.top; });

    var current = positions[0] ? positions[0].id : 'home';
    positions.forEach(function (pos) {
      if (scrollY >= pos.top) current = pos.id;
    });

    if (current !== activeSection) {
      activeSection = current;
      updateNavActiveStates(current);
    }
  }

  function updateNavActiveStates(section) {
    // Desktop nav
    desktopNavLinks.forEach(function (link) {
      var nav = link.getAttribute('data-nav');
      if (nav === section) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Mobile nav
    mobileNavLinks.forEach(function (link) {
      var nav = link.getAttribute('data-nav');
      if (nav === section) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  /* ── Smooth scroll ─────────────────────────────────────── */
  function smoothScrollTo(hash) {
    var targetEl = document.querySelector(hash);
    if (!targetEl) return;
    var navHeight = navbar ? navbar.offsetHeight : 60;
    var elementPosition = targetEl.getBoundingClientRect().top;
    var offsetPosition = elementPosition + window.pageYOffset - navHeight;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }

  function handleAnchorClick(e) {
    var href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      smoothScrollTo(href);
      if (drawerOpen) closeDrawer();
    }
  }

  // Attach to all anchor links that point to hash
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', handleAnchorClick);
  });

  /* ── Mobile drawer ─────────────────────────────────────── */
  function openDrawer() {
    drawerOpen = true;
    if (burgerBtn) {
      burgerBtn.setAttribute('aria-expanded', 'true');
      burgerBtn.querySelector('i').className = 'fa-solid fa-xmark';
    }
    if (mobileOverlay) {
      mobileOverlay.removeAttribute('hidden');
      // Force reflow then add open class
      mobileOverlay.offsetHeight;
      mobileOverlay.classList.add('open');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawerOpen = false;
    if (burgerBtn) {
      burgerBtn.setAttribute('aria-expanded', 'false');
      burgerBtn.querySelector('i').className = 'fa-solid fa-bars';
    }
    if (mobileOverlay) {
      mobileOverlay.classList.remove('open');
      setTimeout(function () {
        mobileOverlay.setAttribute('hidden', '');
      }, 350);
    }
    document.body.style.overflow = '';
  }

  function toggleDrawer() {
    if (drawerOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  }

  if (burgerBtn) {
    burgerBtn.addEventListener('click', toggleDrawer);
  }

  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener('click', closeDrawer);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', function (e) {
      if (e.target === mobileOverlay) {
        closeDrawer();
      }
    });
  }

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawerOpen) {
      closeDrawer();
    }
  });

  // Close on resize > 768px
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768 && drawerOpen) {
      closeDrawer();
    }
  });

  /* ── Reveal on scroll ──────────────────────────────────── */
  function initRevealObserver() {
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ── Count-up animation ────────────────────────────────── */
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCountUp(el) {
    var target = parseFloat(el.getAttribute('data-target'));
    var suffix = el.getAttribute('data-suffix') || '';
    var decimals = parseInt(el.getAttribute('data-decimals'), 10) || 0;
    var duration = 2000;
    var startTime = null;

    if (isNaN(target)) return;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = easeOutCubic(progress);
      el.textContent = (eased * target).toFixed(decimals) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  function initCountUpObserver() {
    if (!countUpEls.length) return;

    if (!('IntersectionObserver' in window)) {
      countUpEls.forEach(function (el) { animateCountUp(el); });
      return;
    }

    var countUpObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCountUp(entry.target);
            countUpObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    countUpEls.forEach(function (el) { countUpObserver.observe(el); });
  }

  /* ── Testimonials slider ───────────────────────────────── */
  var testimonials = [
    {
      quote: 'Vaazhl Tech delivered an exceptional web application that exceeded our expectations. Their attention to detail and technical expertise is outstanding.',
      name: 'Vellingiri',
      company: 'Shree Delights',
      badge: 'Web Development',
      icon: 'fa-code',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    {
      quote: 'The mobile app they built for us transformed our customer engagement. Professional team with excellent communication throughout the project.',
      name: 'Dhanabal',
      company: 'FSM',
      badge: 'Mobile App',
      icon: 'fa-mobile-screen-button',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    {
      quote: 'Their UI/UX design work brought our vision to life. The team is responsive, creative, and delivers on time every single time.',
      name: 'Ashan',
      company: 'Pawport Transport',
      badge: 'UI/UX Design',
      icon: 'fa-palette',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    {
      quote: 'Outstanding work on our e-commerce platform. The performance improvements were incredible — page load times decreased by 60%. Highly recommended!',
      name: 'Shanmuga Sundaram',
      company: 'Global Garments',
      badge: 'E-Commerce',
      icon: 'fa-cart-shopping',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    }
  ];

  var currentTesti = 0;
  var animating = false;
  var autoplayTimer = null;
  var AUTOPLAY_INTERVAL = 4500;

  var testiText = document.getElementById('testiText');
  var testiName = document.getElementById('testiName');
  var testiCompany = document.getElementById('testiCompany');
  var testiBadge = document.getElementById('testiBadge');
  var testiAvatar = document.getElementById('testiAvatar');
  var testiSlideWrap = document.getElementById('testiSlideWrap');
  var testiDots = document.getElementById('testiDots');
  var testiMiniRow = document.getElementById('testiMiniRow');
  var testiPrev = document.getElementById('testiPrev');
  var testiNext = document.getElementById('testiNext');
  var testiSlider = document.getElementById('testiSlider');

  function renderTestimonial(index) {
    var t = testimonials[index];
    if (!t) return;

    if (testiText) testiText.textContent = '\u201C' + t.quote + '\u201D';
    if (testiName) testiName.textContent = t.name;
    if (testiCompany) testiCompany.textContent = t.company;
    if (testiBadge) testiBadge.innerHTML = '<i class="fa-solid ' + t.icon + '"></i> ' + t.badge;
    if (testiAvatar) {
      testiAvatar.src = t.avatar;
      testiAvatar.alt = t.name;
    }
  }

  function renderDots() {
    if (!testiDots) return;
    testiDots.innerHTML = '';
    testimonials.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.className = 'testi-dot' + (i === currentTesti ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      dot.addEventListener('click', function () {
        goTo(i, i > currentTesti ? 'next' : 'prev');
      });
      testiDots.appendChild(dot);
    });
  }

  function renderMiniCards() {
    if (!testiMiniRow) return;
    testiMiniRow.innerHTML = '';
    testimonials.forEach(function (item, i) {
      var card = document.createElement('button');
      card.className = 'testi-mini-card' + (i === currentTesti ? ' active' : '');
      card.innerHTML =
        '<div class="testi-mini-avatar">' +
          '<img src="' + item.avatar + '" alt="' + item.name + '" width="36" height="36" class="testi-mini-avatar-img" />' +
        '</div>' +
        '<div class="testi-mini-info">' +
          '<strong>' + item.name + '</strong>' +
          '<span>' + item.company + '</span>' +
        '</div>';
      card.addEventListener('click', function () {
        goTo(i, i > currentTesti ? 'next' : 'prev');
      });
      testiMiniRow.appendChild(card);
    });
  }

  function goTo(index, dir) {
    if (animating || index === currentTesti) return;
    animating = true;

    var direction = dir || 'next';

    if (testiSlideWrap) {
      testiSlideWrap.classList.add('exit-' + direction);
    }

    setTimeout(function () {
      currentTesti = index;
      renderTestimonial(currentTesti);
      renderDots();
      renderMiniCards();

      if (testiSlideWrap) {
        testiSlideWrap.classList.remove('exit-next', 'exit-prev');
        testiSlideWrap.classList.add('enter');
      }

      animating = false;
    }, 420);
  }

  function nextTesti() {
    goTo((currentTesti + 1) % testimonials.length, 'next');
  }

  function prevTesti() {
    goTo((currentTesti - 1 + testimonials.length) % testimonials.length, 'prev');
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextTesti, AUTOPLAY_INTERVAL);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function initTestimonials() {
    if (!testiSlider) return;
    renderTestimonial(0);
    renderDots();
    renderMiniCards();
    startAutoplay();

    if (testiPrev) testiPrev.addEventListener('click', prevTesti);
    if (testiNext) testiNext.addEventListener('click', nextTesti);

    if (testiSlider) {
      testiSlider.addEventListener('mouseenter', stopAutoplay);
      testiSlider.addEventListener('mouseleave', startAutoplay);
    }
  }

  /* ── Contact form ──────────────────────────────────────── */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var submitBtn = document.getElementById('submitBtn');
    var formStatus = document.getElementById('formStatus');

    function showStatus(message, type) {
      if (!formStatus) return;
      formStatus.style.display = 'flex';
      formStatus.className = 'form-status ' + type;
      formStatus.innerHTML =
        '<i class="fa-solid ' + (type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation') + '"></i>' +
        '<span>' + message + '</span>';
      setTimeout(function () {
        formStatus.style.display = 'none';
      }, 6000);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('clientName').value.trim();
      var phone = document.getElementById('clientPhone').value.trim();
      var email = document.getElementById('clientEmail').value.trim();
      var requirement = document.getElementById('clientRequirement').value.trim();

      if (!name || !phone || !email || !requirement) {
        showStatus('Please fill in all fields.', 'error');
        return;
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showStatus('Please enter a valid email address.', 'error');
        return;
      }

      // Simulate submission (EmailJS would go here in production)
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      }

      setTimeout(function () {
        showStatus("Message sent! We'll get back to you within 12 hours.", 'success');
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
        }
      }, 1500);
    });
  }

  /* ── Scroll event listeners ────────────────────────────── */
  window.addEventListener('scroll', function () {
    updateNavbarScroll();
    updateActiveSection();
  }, { passive: true });

  /* ── Init ──────────────────────────────────────────────── */
  function init() {
    updateNavbarScroll();
    updateActiveSection();
    initRevealObserver();
    initCountUpObserver();
    initTestimonials();
    initContactForm();
  }

  // Run after a short delay to let DOM settle
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();