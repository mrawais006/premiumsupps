// ========================================
// PREMIUM SUPPS — LANDING PAGE JS
// ========================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mainNav.classList.toggle('open');
  });

  // Close mobile menu when clicking a link
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      mainNav.classList.remove('open');
    });
  });

  // --- Variant Selection ---
  document.querySelectorAll('.product-card').forEach(card => {
    const variants = card.querySelectorAll('.variant-btn');
    variants.forEach(btn => {
      btn.addEventListener('click', () => {
        variants.forEach(v => v.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });

  // --- Quantity Controls ---
  document.querySelectorAll('.qty-control').forEach(control => {
    const input = control.querySelector('.qty-input');
    const decrease = control.querySelector('[data-action="decrease"]');
    const increase = control.querySelector('[data-action="increase"]');

    decrease.addEventListener('click', () => {
      const val = parseInt(input.value);
      if (val > 1) input.value = val - 1;
    });

    increase.addEventListener('click', () => {
      input.value = parseInt(input.value) + 1;
    });

    input.addEventListener('change', () => {
      if (parseInt(input.value) < 1 || isNaN(parseInt(input.value))) {
        input.value = 1;
      }
    });
  });

  // --- Add to Cart Animation ---
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const original = btn.textContent;
      btn.textContent = 'Added ✓';
      btn.style.background = '#2ecc71';
      btn.style.borderColor = '#2ecc71';

      // Update cart count
      const cartCount = document.querySelector('.cart-count');
      cartCount.textContent = parseInt(cartCount.textContent) + 1;

      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.style.borderColor = '';
      }, 1500);
    });
  });

  // --- Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll(
    '.usp-card, .product-card, .testimonial-card, .section-header, .newsletter-inner'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // --- Stagger reveal for grid items ---
  const staggerContainers = ['.usp-grid', '.product-grid', '.testimonials-grid'];
  staggerContainers.forEach(selector => {
    const container = document.querySelector(selector);
    if (!container) return;
    const children = container.children;
    Array.from(children).forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.1}s`;
    });
  });

  // --- Header shrink on scroll ---
  const header = document.querySelector('.site-header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 100) {
      header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
    } else {
      header.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
  }, { passive: true });
});
