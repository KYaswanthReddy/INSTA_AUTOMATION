/**
 * Initialize sticky header scroll effects and responsive mobile navigation drawer.
 */
export function initNavigation() {
  const header = document.getElementById("site-header");
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  if (!menuBtn || !drawer) return;

  const setDrawerOpen = (isOpen) => {
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    drawer.hidden = !isOpen;
  };

  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    setDrawerOpen(!expanded);
  });

  drawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setDrawerOpen(false);
    }
  });
}
