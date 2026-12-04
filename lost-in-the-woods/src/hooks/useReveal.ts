import { useEffect } from "react";

// Fades key blocks up into place as they scroll into view.
// Content is only hidden once this runs, so the page still works without JavaScript.
const SELECTORS = [
  ".section-head",
  ".story-image",
  ".story-copy",
  ".feature",
  ".character",
  ".features-video",
  ".world-content",
  ".world-map",
  ".gallery-item",
  ".contact-inner",
];

export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS.join(",")));
    elements.forEach((el) => {
      el.classList.add("reveal");
      const siblings = Array.from(el.parentElement?.children ?? []).filter((c) => c.matches(SELECTORS.join(",")));
      el.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(el), 6) * 0.09}s`);
    });
    document.documentElement.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
