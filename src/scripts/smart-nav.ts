// Hide the floating nav while scrolling down, bring it back on any scroll up.
// The hidden look lives in SiteNav.astro (`data-hidden:` variant).
const NAV_SELECTOR = "[data-smart-nav]";
const HIDDEN_ATTR = "data-hidden";
const ALWAYS_VISIBLE_UNTIL = 80; // px from the top
const MIN_DELTA = 6; // ignore jitter smaller than this

const wrapper = document.querySelector<HTMLElement>(NAV_SELECTOR);
if (wrapper) {
  let lastY = window.scrollY;
  let ticking = false;

  const setHidden = (hidden: boolean) => {
    wrapper.toggleAttribute(HIDDEN_ATTR, hidden);
    // Offscreen links must not be reachable with Tab.
    wrapper.toggleAttribute("inert", hidden);
  };

  const update = () => {
    ticking = false;
    const y = window.scrollY;
    if (y <= ALWAYS_VISIBLE_UNTIL) {
      setHidden(false);
      lastY = y;
      return;
    }
    const delta = y - lastY;
    if (Math.abs(delta) < MIN_DELTA) return;
    // Never hide while the user is working inside the nav (keyboard focus, open menu).
    const busy = wrapper.contains(document.activeElement);
    setHidden(delta > 0 && !busy);
    lastY = y;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
}
