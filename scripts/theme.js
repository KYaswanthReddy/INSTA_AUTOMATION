const STORAGE_KEY = "insta-automation-theme";

/**
 * Apply the selected color theme to the document root and update toggle UI.
 * @param {"dark" | "light"} theme
 */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const iconEl = document.querySelector("[data-theme-icon]");
  if (iconEl) {
    iconEl.textContent = theme === "dark" ? "\u2600" : "\u263E";
  }

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "dark" ? "#07090f" : "#f8fafc");
  }
}

/**
 * Initialize dark/light theme persistence and button toggle handler.
 */
export function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const initialTheme = saved === "light" || saved === "dark" ? saved : "dark";
  applyTheme(initialTheme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
  });
}
