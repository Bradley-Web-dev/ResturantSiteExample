/* =========================================================
   YOUR RESTAURANT BUSINESS — SCRIPT
   Sections:
   1. Mobile Navigation
   2. Smooth Scrolling / Active Link
   3. Menu Category Filtering
   4. Gallery Lightbox
   5. Reservation Form Validation
   6. Scroll Reveal Animations
   7. Footer Year
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------
     1. MOBILE NAVIGATION
     ------------------------------------------------------- */
  var hamburger = document.getElementById('hamburger');
  var mainNav = document.getElementById('main-nav');

  function closeMobileNav() {
    mainNav.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
  }

  function openMobileNav() {
    mainNav.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close menu');
  }

  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = mainNav.classList.contains('is-open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close menu whenever a nav link is clicked
    mainNav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
        closeMobileNav();
        hamburger.focus();
      }
    });
  }

  /* -------------------------------------------------------
     2. SMOOTH SCROLLING
     (CSS handles the actual smooth scroll via `scroll-behavior`;
     this just ensures in-page anchors work consistently and
     accounts for the sticky header height.)
     ------------------------------------------------------- */
  var header = document.getElementById('site-header');

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId.length < 2) return;
      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var headerHeight = header ? header.getBoundingClientRect().height : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight + 1;

      window.scrollTo({
        top: top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  });

  /* -------------------------------------------------------
     3. MENU CATEGORY FILTERING
     ------------------------------------------------------- */
  var menuTabs = document.querySelectorAll('.menu-tab');
  var menuPanels = document.querySelectorAll('.menu-panel');

  menuTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var category = tab.getAttribute('data-category');

      menuTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      menuPanels.forEach(function (panel) {
        var match = panel.getAttribute('data-panel') === category;
        panel.classList.toggle('is-active', match);
        if (match) {
          panel.hidden = false;
        } else {
          panel.hidden = true;
        }
      });
    });
  });

  /* -------------------------------------------------------
     4. GALLERY LIGHTBOX
     ------------------------------------------------------- */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCounter = document.getElementById('lightbox-counter');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');

  var currentIndex = 0;
  var lastFocusedElement = null;

  function showImage(index) {
    if (index < 0) index = galleryItems.length - 1;
    if (index >= galleryItems.length) index = 0;
    currentIndex = index;

    var img = galleryItems[currentIndex].querySelector('img');
    lightboxImg.src = img.src.replace(/w=\d+/, 'w=1600');
    lightboxImg.alt = img.alt;
    lightboxCounter.textContent = (currentIndex + 1) + ' / ' + galleryItems.length;
  }

  function openLightbox(index) {
    lastFocusedElement = document.activeElement;
    showImage(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener('click', function () {
      openLightbox(index);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', function () { showImage(currentIndex - 1); });
  if (lightboxNext) lightboxNext.addEventListener('click', function () { showImage(currentIndex + 1); });

  // Click outside the figure closes the lightbox
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Keyboard support: Escape, Left/Right arrows, focus trap (Tab)
  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      showImage(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      showImage(currentIndex + 1);
    } else if (e.key === 'Tab') {
      var focusable = [lightboxPrev, lightboxNext, lightboxClose];
      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* -------------------------------------------------------
     5. RESERVATION FORM VALIDATION
     ------------------------------------------------------- */
  var form = document.getElementById('reservation-form');
  var successMessage = document.getElementById('form-success');

  function setFieldError(fieldId, errorId, message) {
    var field = document.getElementById(fieldId);
    var errorEl = document.getElementById(errorId);
    var wrapper = field.closest('.form-field');

    if (message) {
      wrapper.classList.add('has-error');
      errorEl.textContent = message;
      field.setAttribute('aria-invalid', 'true');
    } else {
      wrapper.classList.remove('has-error');
      errorEl.textContent = '';
      field.removeAttribute('aria-invalid');
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    var digits = value.replace(/\D/g, '');
    return digits.length >= 7;
  }

  function isFutureOrTodayDate(value) {
    if (!value) return false;
    var selected = new Date(value + 'T00:00:00');
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    return selected >= today;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('res-name').value.trim();
      var email = document.getElementById('res-email').value.trim();
      var phone = document.getElementById('res-phone').value.trim();
      var guests = document.getElementById('res-guests').value;
      var date = document.getElementById('res-date').value;
      var time = document.getElementById('res-time').value;

      var isValid = true;

      if (name.length < 2) {
        setFieldError('res-name', 'err-name', 'Please enter your full name.');
        isValid = false;
      } else {
        setFieldError('res-name', 'err-name', '');
      }

      if (!isValidEmail(email)) {
        setFieldError('res-email', 'err-email', 'Please enter a valid email address.');
        isValid = false;
      } else {
        setFieldError('res-email', 'err-email', '');
      }

      if (!isValidPhone(phone)) {
        setFieldError('res-phone', 'err-phone', 'Please enter a valid phone number.');
        isValid = false;
      } else {
        setFieldError('res-phone', 'err-phone', '');
      }

      if (!guests) {
        setFieldError('res-guests', 'err-guests', 'Please select the number of guests.');
        isValid = false;
      } else {
        setFieldError('res-guests', 'err-guests', '');
      }

      if (!isFutureOrTodayDate(date)) {
        setFieldError('res-date', 'err-date', 'Please choose today or a future date.');
        isValid = false;
      } else {
        setFieldError('res-date', 'err-date', '');
      }

      if (!time) {
        setFieldError('res-time', 'err-time', 'Please choose a time.');
        isValid = false;
      } else {
        setFieldError('res-time', 'err-time', '');
      }

      if (!isValid) {
        successMessage.hidden = true;
        var firstError = form.querySelector('.has-error input, .has-error select');
        if (firstError) firstError.focus();
        return;
      }

      // Simulated success — this is a static demo site, nothing is submitted.
      successMessage.hidden = false;
      form.reset();
      successMessage.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });
  }

  /* -------------------------------------------------------
     6. SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* -------------------------------------------------------
     7. FOOTER YEAR
     ------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
