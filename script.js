/* ===================================================
   CODEVA — Landing Page JavaScript
   Vanilla JS · No Frameworks
   =================================================== */

(function () {
  'use strict';

  // ──── DOM References ────
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.navbar__link');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const scrollProgress = document.getElementById('scrollProgress');

  // ──── Hamburger Menu Toggle ────
  function toggleMenu() {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');

    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  navToggle.addEventListener('click', toggleMenu);

  // Close menu when a nav link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      toggleMenu();
      navToggle.focus();
    }
  });

  // Close menu when clicking outside
  document.addEventListener('click', function (e) {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      toggleMenu();
    }
  });

  // ──── Navbar Scroll Effect + Scroll Progress Bar ────
  var scrollThreshold = 60;
  var ticking = false;

  function updateOnScroll() {
    // Navbar background
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }

    // Scroll progress bar
    if (scrollProgress) {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = progress + '%';
    }

    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  });

  // Run once on load in case page is already scrolled
  updateOnScroll();

  // ──── Scroll Reveal (IntersectionObserver) ────
  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: just show everything
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ──── Contact Form Validation ────
  function validateField(input, errorEl, message) {
    var value = input.value.trim();
    var valid = true;

    if (!value) {
      valid = false;
      errorEl.textContent = message;
      input.classList.add('invalid');
    } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      valid = false;
      errorEl.textContent = 'Please enter a valid email address.';
      input.classList.add('invalid');
    } else {
      errorEl.textContent = '';
      input.classList.remove('invalid');
    }

    return valid;
  }

  // Clear error on input
  function attachLiveValidation(input, errorEl) {
    input.addEventListener('input', function () {
      if (input.classList.contains('invalid')) {
        if (input.value.trim()) {
          errorEl.textContent = '';
          input.classList.remove('invalid');
        }
      }
    });
  }

  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var messageInput = document.getElementById('message');
  var nameError = document.getElementById('nameError');
  var emailError = document.getElementById('emailError');
  var messageError = document.getElementById('messageError');

  attachLiveValidation(nameInput, nameError);
  attachLiveValidation(emailInput, emailError);
  attachLiveValidation(messageInput, messageError);

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var isNameValid = validateField(nameInput, nameError, 'Please enter your name.');
    var isEmailValid = validateField(emailInput, emailError, 'Please enter your email.');
    var isMessageValid = validateField(messageInput, messageError, 'Please enter a message.');

    if (isNameValid && isEmailValid && isMessageValid) {
      // Simulate successful submission
      contactForm.reset();
      formSuccess.classList.add('show');

      // Hide success message after 5 seconds
      setTimeout(function () {
        formSuccess.classList.remove('show');
      }, 5000);
    } else {
      // Focus the first invalid field
      var firstInvalid = contactForm.querySelector('.invalid');
      if (firstInvalid) {
        firstInvalid.focus();
      }
    }
  });
})();
