/* ==========================================================================
   KESAR KREATION THREADS — Main Initialization
   ========================================================================== */

// Product data imported from data file
import { PRODUCTS as products } from './data/products.js';
import { submitOrderRequest } from './api/client.js';

/* ==========================================================================
   STATE & CONFIG
   ========================================================================== */

const state = {
  isMobileMenuOpen: false,
  isFormSubmitting: false,
  formStatus: null, // null | 'success' | 'error'
  formErrorMessage: ''
};

/* ==========================================================================
   DOM ELEMENT REFERENCES
   ========================================================================== */

const elements = {
  mobileMenuBtn: document.querySelector('.mobile-menu-btn'),
  mobileMenu: document.querySelector('.mobile-menu'),
  navLinks: document.querySelectorAll('.nav-link, .mobile-nav-link'),
  productsGrid: document.getElementById('products-grid'),
  designCheckboxes: document.getElementById('design-checkboxes'),
  quoteForm: document.getElementById('quote-form'),
  formSuccess: document.getElementById('form-success'),
  formError: document.getElementById('form-error'),
  submitBtn: document.querySelector('.btn-submit'),
  heroPanels: document.querySelectorAll('.hero-panel')
};

/* ==========================================================================
   UTILITY FUNCTIONS
   ========================================================================== */

function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(null, args), delay);
  };
}

function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn.apply(null, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/* ==========================================================================
   PRODUCT RENDERING
   ========================================================================== */

function renderProducts() {
  if (!elements.productsGrid) return;

  elements.productsGrid.innerHTML = products.map((product, index) => `
    <article class="product-detail-card reveal" style="animation-delay: ${index * 100}ms">
      <div class="product-image-wrapper">
        <img
          src="${product.image}"
          alt="${product.name} - ${product.category}"
          loading="lazy"
          width="500"
          height="500"
        >
        <span class="product-design-number">Design ${String(index + 1).padStart(2, '0')}</span>
      </div>
      <div class="product-specs">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="spec-list">
          <div class="spec-item">
            <span class="spec-label">Colorway</span>
            <span class="spec-value">${product.colorway}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Fabric</span>
            <span class="spec-value">${product.fabric}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Craft</span>
            <span class="spec-value">${product.craft.join(', ')}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Sizes &amp; Prices</span>
            <span class="spec-value">${product.sizes.map(s => `${s.label} (${s.cm}) — £${s.price}`).join(' | ')}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">MOQ</span>
            <span class="spec-value">${product.moq}</span>
          </div>
        </div>
      </div>
    </article>
  `).join('');

  // Trigger reveal animations for newly added products
  observeRevealElements(elements.productsGrid.querySelectorAll('.product-detail-card'));
}

function renderDesignCheckboxes() {
  if (!elements.designCheckboxes) return;

  elements.designCheckboxes.innerHTML = products.map((product, index) => `
    <label class="design-checkbox-label">
      <input
        type="checkbox"
        name="designs"
        value="${product.id}"
        id="design-${product.id}"
      >
      <span>Design ${String(index + 1).padStart(2, '0')} — ${product.name}</span>
    </label>
  `).join('');
}

/* ==========================================================================
   MOBILE MENU
   ========================================================================== */

function toggleMobileMenu() {
  state.isMobileMenuOpen = !state.isMobileMenuOpen;
  elements.mobileMenuBtn.setAttribute('aria-expanded', state.isMobileMenuOpen);
  elements.mobileMenu.hidden = !state.isMobileMenuOpen;
  document.body.style.overflow = state.isMobileMenuOpen ? 'hidden' : '';
}

function closeMobileMenu() {
  if (state.isMobileMenuOpen) {
    state.isMobileMenuOpen = false;
    elements.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    elements.mobileMenu.hidden = true;
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   SMOOTH SCROLL NAVIGATION
   ========================================================================== */

function handleNavClick(e) {
  const href = e.currentTarget.getAttribute('href');
  if (!href || !href.startsWith('#')) return;

  e.preventDefault();
  const targetId = href.slice(1);
  const target = document.getElementById(targetId);

  if (target) {
    const headerHeight = document.querySelector('.site-header').offsetHeight;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });

    closeMobileMenu();

    // Update URL without scrolling
    history.pushState(null, '', href);

    // Focus target for accessibility
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
}

/* ==========================================================================
   SCROLL REVEAL (Intersection Observer)
   ========================================================================== */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

function observeRevealElements(elementsToObserve) {
  elementsToObserve.forEach(el => revealObserver.observe(el));
}

function initRevealObserver() {
  const revealElements = document.querySelectorAll('.reveal');
  observeRevealElements(revealElements);
}

/* ==========================================================================
   FORM HANDLING
   ========================================================================== */

function collectFormData() {
  const formData = new FormData(elements.quoteForm);

  const data = {
    companyName: formData.get('boutiqueName')?.trim(),
    contactName: formData.get('buyerName')?.trim(),
    email: formData.get('buyerEmail')?.trim(),
    phone: '', // Not in current form
    storeType: 'boutique', // Default
    country: 'UK', // Default
    annualVolume: formData.get('quantity') || '10',
    designs: formData.getAll('designs'),
    message: formData.get('customisation')?.trim()
  };

  return data;
}

function validateFormData(data) {
  const errors = [];

  if (!data.companyName) errors.push('Boutique/Company name is required');
  if (!data.contactName) errors.push('Your name is required');
  if (!data.email) errors.push('Email is required');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('Valid email is required');
  if (data.designs.length === 0) errors.push('Please select at least one design');

  return errors;
}

async function handleFormSubmit(e) {
  e.preventDefault();

  if (state.isFormSubmitting) return;

  const formData = collectFormData();
  const errors = validateFormData(formData);

  if (errors.length > 0) {
    state.formStatus = 'error';
    state.formErrorMessage = errors.join('. ');
    renderFormStatus();
    return;
  }

  state.isFormSubmitting = true;
  state.formStatus = null;
  renderFormStatus();

  try {
    // Transform form data to API format
    const apiData = {
      buyerName: formData.contactName,
      buyerEmail: formData.email,
      notes: `Company: ${formData.companyName}\nStore Type: ${formData.storeType}\nCountry: ${formData.country}\nAnnual Volume: ${formData.annualVolume}\nDesigns: ${formData.designs.join(', ')}\nQuantity per Design: ${elements.quoteForm.querySelector('#quantity')?.value || '10'}\nTimeline: ${elements.quoteForm.querySelector('#timeline')?.value || 'Not specified'}\nCustomisation: ${formData.message}`,
      items: formData.designs.map(designId => ({
        productId: designId,
        quantity: parseInt(elements.quoteForm.querySelector('#quantity')?.value) || 10
      }))
    };

    const response = await submitOrderRequest(apiData);
    console.log('Form submitted successfully:', response);
    state.formStatus = 'success';
    elements.quoteForm.reset();
  } catch (error) {
    console.error('Form submission error:', error);
    state.formStatus = 'error';
    state.formErrorMessage = error.message || 'Something went wrong. Please email us directly at wholesale@kesarkreationthreads.com';
  } finally {
    state.isFormSubmitting = false;
    renderFormStatus();
  }
}

function renderFormStatus() {
  const submitBtn = elements.submitBtn;

  if (state.isFormSubmitting) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Submitting…';
    elements.formSuccess.hidden = true;
    elements.formError.hidden = true;
    elements.quoteForm.hidden = false;
    return;
  }

  submitBtn.disabled = false;
  submitBtn.innerHTML = 'Submit Enquiry';

  if (state.formStatus === 'success') {
    elements.quoteForm.hidden = true;
    elements.formError.hidden = true;
    elements.formSuccess.hidden = false;
  } else if (state.formStatus === 'error') {
    elements.quoteForm.hidden = true;
    elements.formSuccess.hidden = true;
    elements.formError.hidden = false;
    elements.formError.querySelector('p').textContent = state.formErrorMessage;
  } else {
    elements.quoteForm.hidden = false;
    elements.formSuccess.hidden = true;
    elements.formError.hidden = true;
  }
}

/* ==========================================================================
   HEADER SCROLL EFFECT
   ========================================================================== */

const handleHeaderScroll = throttle(() => {
  const header = document.querySelector('.site-header');
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, 100);

/* ==========================================================================
   PARALLAX HERO (Subtle)
   ========================================================================== */

const handleParallax = throttle(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const scrollY = window.scrollY;
  const heroHeight = hero.offsetHeight;

  if (scrollY < heroHeight) {
    const progress = scrollY / heroHeight;
    hero.style.transform = `translateY(${progress * 30}px)`;
  }
}, 16);

/* ==========================================================================
   EVENT LISTENERS
   ========================================================================== */

function bindEvents() {
  // Mobile menu toggle
  elements.mobileMenuBtn?.addEventListener('click', toggleMobileMenu);

  // Close mobile menu on nav link click
  elements.navLinks.forEach(link => {
    link.addEventListener('click', handleNavClick);
  });

  // Close mobile menu on overlay click
  elements.mobileMenu?.addEventListener('click', (e) => {
    if (e.target === elements.mobileMenu) closeMobileMenu();
  });

  // Close mobile menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  // Form submission
  elements.quoteForm?.addEventListener('submit', handleFormSubmit);

  // Scroll events
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  window.addEventListener('scroll', handleParallax, { passive: true });

  // Resize handler for responsive adjustments
  window.addEventListener('resize', debounce(() => {
    closeMobileMenu();
  }, 250));
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

function init() {
  // Render dynamic content
  renderProducts();
  renderDesignCheckboxes();

  // Initialize observers
  initRevealObserver();

  // Bind events
  bindEvents();

  // Initial scroll state
  handleHeaderScroll();

  // Mark page as loaded for any CSS transitions
  document.body.classList.add('loaded');

  console.log('Kesar Kreation Threads — Initialized');
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* ==========================================================================
   EXPORTS (for testing if needed)
   ========================================================================== */

export {
  renderProducts,
  renderDesignCheckboxes,
  toggleMobileMenu,
  closeMobileMenu,
  handleFormSubmit,
  state
};