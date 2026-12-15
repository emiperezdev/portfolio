// Draws the experience timeline as the page scrolls. Selectors/attributes are coupled to
// ExperienceSection.astro and the `[data-timeline-*]` rules in src/index.css.
const READING_LINE = 0.6; // fraction of the viewport height where the "line" is considered to be
const TRACK_INSET = 8; // px: the track starts/ends this far inside the list (matches `top-2`/`bottom-2`)

const root = document.querySelector<HTMLElement>("[data-timeline]");

if (root) {
  const items = [...root.querySelectorAll<HTMLElement>("[data-timeline-item]")];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let queued = false;

  const update = () => {
    queued = false;
    const trackHeight = root.offsetHeight - TRACK_INSET * 2;
    const reached = innerHeight * READING_LINE - root.getBoundingClientRect().top - TRACK_INSET;
    const fill = reduceMotion ? trackHeight : Math.min(Math.max(reached, 0), trackHeight);
    root.style.setProperty("--fill", `${fill}px`);

    // An entry lights up once the line passes its dot.
    for (const item of items) {
      const dotY = item.offsetTop + item.querySelector<HTMLElement>("[data-timeline-dot]")!.offsetTop - TRACK_INSET;
      item.toggleAttribute("data-active", reduceMotion || fill >= dotY);
    }
  };

  const schedule = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };

  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  update();
}
