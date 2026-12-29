const OFFSETS = {
  default: {
    desktop: 110,
    mobile: 16,
  },
};

const prefersReducedMotion = () =>
  typeof window < "u" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let animationFrameId = null;

const isMobile = () =>
  typeof window < "u" && window.matchMedia("(max-width: 767px)").matches;

const easeOutCubic = (e) => 1 - Math.pow(1 - e, 3);

function animateScrollTo(e) {
  animationFrameId != null &&
    (cancelAnimationFrame(animationFrameId), (animationFrameId = null));
  const t = window.scrollY;
  const n = e - t;
  if (Math.abs(n) < 1) return;
  if (prefersReducedMotion()) {
    window.scrollTo(0, e);
    return;
  }
  const r = isMobile() ? 450 : 700;
  let l = null;
  const i = (o) => {
    l == null && (l = o);
    const a = Math.min((o - l) / r, 1);
    const s = t + n * easeOutCubic(a);
    window.scrollTo(0, s);
    a < 1
      ? (animationFrameId = requestAnimationFrame(i))
      : (window.scrollTo(0, e), (animationFrameId = null));
  };
  animationFrameId = requestAnimationFrame(i);
}

export function scrollToSection(e) {
  const t = document.getElementById(e);
  if (!t) return;
  const n = OFFSETS[e] || OFFSETS.default;
  const r = isMobile() ? n.mobile : n.desktop;
  const l = t.getBoundingClientRect().top + window.scrollY - r;
  animateScrollTo(l);
  t.hasAttribute("tabindex") || t.setAttribute("tabindex", "-1");
  t.focus({
    preventScroll: true,
  });
}

export function scrollToTop() {
  animateScrollTo(0);
}
