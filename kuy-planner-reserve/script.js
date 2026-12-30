/**
 * KUY PLANNER RESERVE
 * Ultra-Luxury Sacred & Bespoke Travel — Interaction Engine
 * Est. 2016 • Serving Worldwide
 */

// ============================================================================
// CONCIERGE CONFIGURATION
// ============================================================================
const CONCIERGE_CONFIG = {
  // Mas Ai Soedharmo's direct WhatsApp concierge line
  whatsappNumber: '6281320187578',
  defaultMessage: 'Halo KUY PLANNER RESERVE, saya tertarik mendiskusikan alokasi perjalanan privat 30 hari Ultra-Luxury Saudi Arabia.',
  pdfDossierPath: '/docs/kuy_planner_reserve_30_day_itinerary.pdf'
};

document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppCTAs();
  initScrollAnimations();
  initChapterTabs();
  initStickyHeader();
  initSmoothScroll();
});

/**
 * Configure all WhatsApp Concierge buttons dynamically
 */
function initWhatsAppCTAs() {
  const ctaButtons = document.querySelectorAll('[data-reserve-wa]');
  const waUrl = `https://wa.me/${CONCIERGE_CONFIG.whatsappNumber}?text=${encodeURIComponent(CONCIERGE_CONFIG.defaultMessage)}`;

  ctaButtons.forEach(btn => {
    btn.setAttribute('href', waUrl);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });
}

/**
 * Subtle IntersectionObserver for Quiet Luxury Editorial Fade-In
 */
function initScrollAnimations() {
  document.body.classList.add('js-animate');
  const elements = document.querySelectorAll('.reveal-on-scroll');
  
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.02,
    rootMargin: '100px 0px 50px 0px'
  });

  elements.forEach(el => observer.observe(el));

  // Fallback: Ensure all elements are visible after 2 seconds
  setTimeout(() => {
    elements.forEach(el => el.classList.add('is-visible'));
  }, 2000);
}

/**
 * Chapter Timeline Interactive Tabs
 */
function initChapterTabs() {
  const tabBtns = document.querySelectorAll('.chapter-tab-btn');
  const panels = document.querySelectorAll('.chapter-panel');

  if (!tabBtns.length || !panels.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetChapter = btn.getAttribute('data-target-chapter');

      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      panels.forEach(panel => {
        if (panel.id === targetChapter) {
          panel.classList.remove('hidden');
          // Trigger subtle re-animation
          panel.classList.remove('is-visible');
          void panel.offsetWidth;
          panel.classList.add('is-visible');
        } else {
          panel.classList.add('hidden');
        }
      });
    });
  });
}

/**
 * Sticky Header Subtle Shadow & Glass Effect on Scroll
 */
function initStickyHeader() {
  const header = document.getElementById('reserve-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('bg-[#0A1C14]/95', 'backdrop-blur-md', 'shadow-2xl');
      header.classList.remove('bg-[#0A1C14]/70');
    } else {
      header.classList.remove('bg-[#0A1C14]/95', 'backdrop-blur-md', 'shadow-2xl');
      header.classList.add('bg-[#0A1C14]/70');
    }
  }, { passive: true });
}

/**
 * Smooth in-page anchor scrolling
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}
