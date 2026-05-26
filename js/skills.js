/* ═══════════════════════════════════════
   skills.js — Animate skill progress bars
              when they scroll into view
   ═══════════════════════════════════════ */

const skillCards = document.querySelectorAll('.skill-card');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.skill-bar-fill');
        if (fill) {
          // Read target width from data-width attribute (e.g. data-width="88")
          const targetWidth = fill.getAttribute('data-width') || '75';
          fill.style.width = targetWidth + '%';
        }
        // Also trigger reveal animation
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

skillCards.forEach((card) => skillObserver.observe(card));