/**
 * ==========================================================================
 * Coffee Roastery Brand — Production Frontend Logic & Interactive Engine
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------------------------------
     1. Sticky Navigation & Scroll Effects
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  /* --------------------------------------------------------------------------
     2. Mobile Menu Toggle & Overlay
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const overlay = document.getElementById('mobile-menu-overlay');
  const navItems = navLinks.querySelectorAll('.nav-item');

  function toggleMobileMenu(open) {
    const isOpen = open !== undefined ? open : !navLinks.classList.contains('mobile-open');
    if (isOpen) {
      navLinks.classList.add('mobile-open');
      overlay.style.opacity = '1';
      overlay.style.pointerEvents = 'auto';
      document.body.style.overflow = 'hidden';
    } else {
      navLinks.classList.remove('mobile-open');
      overlay.style.opacity = '0';
      overlay.style.pointerEvents = 'none';
      document.body.style.overflow = '';
    }
  }

  if (mobileToggle && navLinks && overlay) {
    mobileToggle.addEventListener('click', () => toggleMobileMenu());
    overlay.addEventListener('click', () => toggleMobileMenu(false));

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        if (navLinks.classList.contains('mobile-open')) {
          toggleMobileMenu(false);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Scroll Reveal Animations (IntersectionObserver)
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade');
  const revealOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('visible'));
  }

  /* --------------------------------------------------------------------------
     4. Collections Filter Engine
     -------------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const collectionCards = document.querySelectorAll('.collection-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      collectionCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     5. Interactive Flavor Finder Widget
     -------------------------------------------------------------------------- */
  const btnFindRoast = document.getElementById('btn-find-roast');
  const finderBrew = document.getElementById('finder-brew');
  const finderFlavor = document.getElementById('finder-flavor');
  const resultBox = document.getElementById('finder-result-box');
  const resultTitle = document.getElementById('result-title');
  const resultDesc = document.getElementById('result-desc');

  const recommendationMap = {
    chocolate: {
      title: 'Espresso Collection',
      desc: 'Rich, velvety extraction with dark cacao, brown sugar, and toasted pecan notes.'
    },
    fruity: {
      title: 'Single Origin Micro-Lots',
      desc: 'Vibrant, crystalline acidity highlighting blood orange, wild berry, and jasmine nectar.'
    },
    sweet: {
      title: 'Signature Blends',
      desc: 'Harmonious multi-origin balance with smooth milk chocolate, roasted almond, and caramel.'
    },
    bold: {
      title: 'Seasonal Harvest Roast',
      desc: 'Bold, rare experimental fermentations with spiced rum, ripe fig, and dark cherry complexity.'
    }
  };

  if (btnFindRoast && finderFlavor && resultBox) {
    btnFindRoast.addEventListener('click', () => {
      const flavorVal = finderFlavor.value;
      const brewVal = finderBrew.value;
      const match = recommendationMap[flavorVal] || recommendationMap['chocolate'];

      // Add slight delay animation
      btnFindRoast.innerText = 'Profiling Match...';
      btnFindRoast.disabled = true;

      setTimeout(() => {
        resultTitle.innerText = match.title;
        let brewNote = '';
        if (brewVal === 'espresso') brewNote = ' Calibrated perfectly for high-pressure espresso extraction.';
        if (brewVal === 'pourover') brewNote = ' Optimized for delicate pour-over and Chemex clarity.';
        if (brewVal === 'coldbrew') brewNote = ' Ideal for rich, low-acidity 16-hour cold steeping.';
        if (brewVal === 'frenchpress') brewNote = ' Engineered for full-bodied immersion brewing.';

        resultDesc.innerText = match.desc + brewNote;
        resultBox.style.display = 'flex';
        btnFindRoast.innerText = 'Match My Roast';
        btnFindRoast.disabled = false;
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 400);
    });
  }

  /* --------------------------------------------------------------------------
     6. Subscription Billing Toggle (Monthly vs Annual)
     -------------------------------------------------------------------------- */
  const pricingToggle = document.getElementById('pricing-toggle-checkbox');
  const labelMonthly = document.getElementById('billing-monthly');
  const labelAnnual = document.getElementById('billing-annual');
  const priceAmounts = document.querySelectorAll('.plan-price .amount');

  if (pricingToggle) {
    pricingToggle.addEventListener('change', () => {
      const isAnnual = pricingToggle.checked;
      if (isAnnual) {
        labelAnnual.classList.add('active');
        labelMonthly.classList.remove('active');
        priceAmounts.forEach(el => {
          el.innerText = el.getAttribute('data-annual');
        });
      } else {
        labelMonthly.classList.add('active');
        labelAnnual.classList.remove('active');
        priceAmounts.forEach(el => {
          el.innerText = el.getAttribute('data-monthly');
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     7. FAQ Accordion Engine
     -------------------------------------------------------------------------- */
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const parentItem = question.parentElement;
      const answer = parentItem.querySelector('.faq-answer');
      const isExpanded = question.getAttribute('aria-expanded') === 'true';

      // Close all other FAQ items for a clean single-open accordion feel
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== parentItem) {
          item.classList.remove('active');
          item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          item.querySelector('.faq-answer').style.maxHeight = null;
        }
      });

      if (isExpanded) {
        parentItem.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        parentItem.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Ensure first FAQ is properly sized on initial load
  const activeFaq = document.querySelector('.faq-item.active .faq-answer');
  if (activeFaq) {
    activeFaq.style.maxHeight = activeFaq.scrollHeight + 'px';
  }

  /* --------------------------------------------------------------------------
     8. Interactive Roast Guide Modal
     -------------------------------------------------------------------------- */
  const openGuideBtn = document.getElementById('open-roast-guide');
  const closeGuideBtn = document.getElementById('close-guide-modal');
  const guideBackdrop = document.getElementById('guide-modal-backdrop');

  function toggleGuideModal(show) {
    if (show) {
      guideBackdrop.classList.add('show');
      document.body.style.overflow = 'hidden';
    } else {
      guideBackdrop.classList.remove('show');
      document.body.style.overflow = '';
    }
  }

  if (openGuideBtn && closeGuideBtn && guideBackdrop) {
    openGuideBtn.addEventListener('click', () => toggleGuideModal(true));
    closeGuideBtn.addEventListener('click', () => toggleGuideModal(false));

    guideBackdrop.addEventListener('click', (e) => {
      if (e.target === guideBackdrop) {
        toggleGuideModal(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && guideBackdrop.classList.contains('show')) {
        toggleGuideModal(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     9. Shopping Bag / Toast Drawer System
     -------------------------------------------------------------------------- */
  const cartToast = document.getElementById('cart-toast');
  const toastTitle = document.getElementById('toast-title');
  const toastMessage = document.getElementById('toast-message');
  const closeToast = document.getElementById('close-toast');
  let toastTimer = null;

  function showToast(title, message) {
    if (!cartToast) return;
    toastTitle.innerText = title;
    toastMessage.innerText = message;
    cartToast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      cartToast.classList.remove('show');
    }, 4500);
  }

  if (closeToast) {
    closeToast.addEventListener('click', () => {
      cartToast.classList.remove('show');
      if (toastTimer) clearTimeout(toastTimer);
    });
  }

  // Bind Add to Bag buttons
  const addButtons = document.querySelectorAll('.btn-add');
  addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const item = e.target.getAttribute('data-item') || 'Selected Roast';
      showToast('Added to Bag', `${item} has been added to your selection.`);
    });
  });

  // Bind Subscribe buttons
  const subscribeButtons = document.querySelectorAll('.btn-subscribe');
  subscribeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const plan = e.target.getAttribute('data-plan') || 'Subscription Plan';
      showToast('Subscription Selected', `You have selected the ${plan}. Proceeding to configuration...`);
    });
  });

  /* --------------------------------------------------------------------------
     10. Contact Form Validation & Feedback
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');

      // Reset feedback
      formFeedback.className = 'form-feedback';
      formFeedback.innerText = '';

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      // Basic email regex check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameVal || !emailVal || !messageVal) {
        formFeedback.classList.add('error');
        formFeedback.innerText = 'Please complete all required fields.';
        return;
      }

      if (!emailRegex.test(emailVal)) {
        formFeedback.classList.add('error');
        formFeedback.innerText = 'Please enter a valid email address.';
        emailInput.focus();
        return;
      }

      // Simulate successful sending
      const submitBtn = contactForm.querySelector('.btn-submit');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Transmitting...</span>';
      submitBtn.disabled = true;

      setTimeout(() => {
        formFeedback.classList.add('success');
        formFeedback.innerText = 'Thank you for contacting Coffee Roastery Brand. Our concierge team will reply within 4 hours.';
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 1000);
    });
  }

  /* --------------------------------------------------------------------------
     11. Automatic Copyright Year
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.innerText = new Date().getFullYear();
  }
});
