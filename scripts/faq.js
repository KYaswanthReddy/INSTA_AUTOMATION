/**
 * Initialize monthly/annual pricing toggle and accessible FAQ accordion.
 */
export function initPricingAndFaq() {
  const billingBtns = document.querySelectorAll(".billing-btn");
  const priceValues = document.querySelectorAll("[data-price-monthly]");

  billingBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-billing") || "monthly";
      billingBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      priceValues.forEach((el) => {
        const monthly = el.getAttribute("data-price-monthly");
        const annual = el.getAttribute("data-price-annual");
        const chosen = mode === "annual" ? annual : monthly;
        el.textContent = `$${chosen}`;
      });
    });
  });

  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      faqTriggers.forEach((other) => {
        if (other === trigger) return;
        other.setAttribute("aria-expanded", "false");
        if (other.nextElementSibling) {
          other.nextElementSibling.hidden = true;
        }
      });

      const panel = trigger.nextElementSibling;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });
}
