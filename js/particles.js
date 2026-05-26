/* ═══════════════════════════════════════
   particles.js — Floating background particles
   ✏️  Edit COLORS or INTERVAL to customize
   ═══════════════════════════════════════ */

const particleContainer = document.getElementById('particles');

const PARTICLE_COLORS = ['#f0a0cc', '#c084f5', '#d9b8ff', '#f7c5e0'];
const SPAWN_INTERVAL_MS = 600;   // how often a new particle appears
const PARTICLE_LIFETIME_MS = 22000;

function createParticle() {
  const p = document.createElement('div');
  p.className = 'particle';

  const size     = 4 + Math.random() * 12;
  const color    = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
  const duration = 7 + Math.random() * 10;
  const delay    = Math.random() * 4;

  p.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${Math.random() * 100}vw;
    bottom: -${size}px;
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
    background: radial-gradient(${color}, transparent);
    position: absolute;
    border-radius: 50%;
    animation-name: particleDrift;
    animation-timing-function: linear;
    animation-fill-mode: forwards;
    opacity: 0;
  `;

  particleContainer.appendChild(p);

  // Remove from DOM after lifetime
  setTimeout(() => p.remove(), PARTICLE_LIFETIME_MS);
}

// Add CSS keyframe once if not in stylesheet (in case it's called standalone)
const style = document.createElement('style');
style.textContent = `
  @keyframes particleDrift {
    0%   { opacity: 0; transform: translateY(0) scale(0); }
    10%  { opacity: 0.6; }
    90%  { opacity: 0.2; }
    100% { opacity: 0; transform: translateY(-120vh) scale(1.5); }
  }
`;
document.head.appendChild(style);

setInterval(createParticle, SPAWN_INTERVAL_MS);