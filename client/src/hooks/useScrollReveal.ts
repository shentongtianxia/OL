import { useEffect, useRef } from "react";

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // For very tall elements, auto-reduce threshold to ensure visibility triggers
    // If element height > 2x viewport, use a minimal threshold
    const viewportHeight = window.innerHeight;
    const elHeight = el.scrollHeight || el.offsetHeight;
    const effectiveThreshold = elHeight > viewportHeight * 1.5
      ? Math.min(0.01, threshold)
      : threshold;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
        }
      },
      { threshold: effectiveThreshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

export function useScrollRevealAll(selector = ".scroll-reveal", threshold = 0.12) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    const viewportHeight = window.innerHeight;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: Math.min(threshold, 0.05), rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector, threshold]);
}
