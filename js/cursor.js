/* ═══════════════════════════════════════
   cursor.js — Custom animated cursor
   ═══════════════════════════════════════ */

const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

// Track mouse position
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth ring follow
function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = (ringX - 19) + 'px';
  cursorRing.style.top  = (ringY - 19) + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Expand cursor on interactive elements
const interactiveEls = document.querySelectorAll(
  'a, .btn, .skill-card, .info-card, .tool-pill, .trait-chip'
);

interactiveEls.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform     = 'translate(-50%, -50%) scale(2)';
    cursorRing.style.width     = '60px';
    cursorRing.style.height    = '60px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform     = 'translate(-50%, -50%) scale(1)';
    cursorRing.style.width     = '38px';
    cursorRing.style.height    = '38px';
  });
});