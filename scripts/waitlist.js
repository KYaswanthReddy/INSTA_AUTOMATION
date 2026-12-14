/**
 * Display a temporary confirmation toast notification.
 * @param {string} message
 */
function showToast(message) {
  const toast = document.getElementById("app-toast");
  const textEl = document.getElementById("toast-message");
  if (!toast || !textEl) return;

  textEl.textContent = message;
  toast.classList.add("is-visible");

  window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3600);
}

/**
 * Initialize the early-access modal, validation, and form submission handler.
 */
export function initWaitlistModal() {
  const modal = document.getElementById("early-access-modal");
  const closeBtn = document.getElementById("modal-close");
  const form = document.getElementById("waitlist-form");
  const handleInput = document.getElementById("waitlist-handle");
  const emailInput = document.getElementById("waitlist-email");
  const planSelect = document.getElementById("waitlist-plan");
  const errorEl = document.getElementById("waitlist-error");

  if (!modal || !form || !handleInput || !emailInput || !planSelect || !errorEl) return;

  let lastTrigger = null;

  const openModal = (selectedPlan, triggerEl = null) => {
    lastTrigger = triggerEl;
    if (selectedPlan) {
      planSelect.value = selectedPlan;
    }
    errorEl.hidden = true;
    modal.setAttribute("aria-hidden", "false");
    handleInput.focus();
  };

  const closeModal = () => {
    modal.setAttribute("aria-hidden", "true");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  };

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.getAttribute("data-plan"), trigger);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
      closeModal();
    }
  });

  [handleInput, emailInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (!errorEl.hidden) {
        errorEl.hidden = true;
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const handle = handleInput.value.trim();
    const email = emailInput.value.trim();
    const plan = planSelect.value;

    if (!handle || handle.length < 2) {
      errorEl.textContent = "Please enter a valid Instagram handle (e.g. @yourbrand).";
      errorEl.hidden = false;
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = "Please enter a valid email address.";
      errorEl.hidden = false;
      return;
    }

    const normalizedHandle = handle.startsWith("@") ? handle : `@${handle}`;
    errorEl.hidden = true;
    form.reset();
    closeModal();
    showToast(`Invite queued for ${normalizedHandle} (${plan})!`);
  });
}
