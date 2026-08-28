const OFFSETS = {
  "contact-section": { desktop: 110, mobile: 24 },
  websites: { desktop: 120, mobile: 24 },
  "about-section": { desktop: 175, mobile: 24 },
  default: { desktop: 120, mobile: 24 },
};

let animationFrameId = null;

const isMobile = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

// Ease-out cubic: starts moving immediately, settles smoothly
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

function animateScrollTo(targetY) {
  if (animationFrameId != null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 1) return;

  const duration = isMobile() ? 450 : 700;
  let startTime = null;

  const step = (now) => {
    if (startTime == null) startTime = now;
    const progress = Math.min((now - startTime) / duration, 1);
    const y = startY + distance * easeOutCubic(progress);

    window.scrollTo(0, y);

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(step);
    } else {
      window.scrollTo(0, targetY);
      animationFrameId = null;
    }
  };

  animationFrameId = requestAnimationFrame(step);
}

export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;

  const offsets = OFFSETS[id] || OFFSETS.default;
  const offset = isMobile() ? offsets.mobile : offsets.desktop;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;

  animateScrollTo(top);
}

export function scrollToTop() {
  animateScrollTo(0);
}
