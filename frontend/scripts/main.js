import { initTheme } from "./theme.js";
import { initNavigation } from "./navigation.js";
import { initSimulator } from "./simulator.js";
import { initMetricsCounters } from "./metrics.js";
import { initPricingAndFaq } from "./faq.js";
import { initWaitlistModal } from "./waitlist.js";

/**
 * Reveal sections smoothly as they enter the viewport.
 */
function initScrollReveal() {
  const revealNodes = document.querySelectorAll("[data-reveal]");
  if (!revealNodes.length) return;

  if (!("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealNodes.forEach((node) => {
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      node.classList.add("is-revealed");
    } else {
      observer.observe(node);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initSimulator();
  initMetricsCounters();
  initPricingAndFaq();
  initWaitlistModal();
  initScrollReveal();
});
