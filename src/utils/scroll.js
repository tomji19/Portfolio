// Leaves room for the floating header
const OFFSET = { desktop: 110, mobile: 60 };

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let animationFrameId = null;

const isMobile = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 767px)").matches;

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

  if (prefersReducedMotion()) {
    window.scrollTo(0, targetY);
    return;
  }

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

  const offset = isMobile() ? OFFSET.mobile : OFFSET.desktop;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;

  animateScrollTo(top);

  // Move keyboard focus with the page
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

export function scrollToTop() {
  animateScrollTo(0);
}
