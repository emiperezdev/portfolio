// Class names are coupled to the `.js .reveal` rules in src/index.css.
// `reveal`: the element itself fades up. `stagger`: its direct children rise one after another (see --i).
const REVEAL_SELECTOR = ".reveal, .stagger";
const VISIBLE_CLASS = "in";

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add(VISIBLE_CLASS);
      observer.unobserve(entry.target);
    }
  },
  { rootMargin: "0px 0px -60px 0px" },
);

document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => observer.observe(el));
