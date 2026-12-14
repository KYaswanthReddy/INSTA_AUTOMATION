const PRESET_TEMPLATES = {
  GUIDE: {
    comment: "Send me the GUIDE please!",
    dm: "Hey! Here is the free Instagram Growth Playbook link you asked for: insta-auto.app/guide",
  },
  TEMPLATE: {
    comment: "Can I get the TEMPLATE?",
    dm: "Just sent over our 30-day Reels Notion content calendar: insta-auto.app/template",
  },
  DISCOUNT: {
    comment: "Drop the DISCOUNT code!",
    dm: "Welcome! Use code CREATOR20 at checkout for 20% off your first 3 months.",
  },
};

/**
 * Append a simulated comment item safely to the preview feed.
 * @param {HTMLElement} container
 * @param {string} handle
 * @param {string} message
 */
function appendComment(container, handle, message) {
  const item = document.createElement("div");
  item.className = "comment-bubble";

  const author = document.createElement("strong");
  author.textContent = handle;

  const text = document.createElement("span");
  text.textContent = message;

  item.append(author, text);
  container.appendChild(item);
  container.scrollTop = container.scrollHeight;
}

/**
 * Render an execution log message in the simulator console.
 * @param {HTMLElement} logEl
 * @param {string[]} lines
 */
function setLog(logEl, lines) {
  logEl.textContent = "";
  lines.forEach((line) => {
    const row = document.createElement("span");
    row.textContent = line;
    logEl.appendChild(row);
  });
}

/**
 * Initialize the interactive Comment-to-DM workflow simulator.
 */
export function initSimulator() {
  const form = document.getElementById("simulator-form");
  const keywordInput = document.getElementById("sim-keyword");
  const dmInput = document.getElementById("sim-dm-text");
  const commentInput = document.getElementById("sim-comment-input");
  const commentsFeed = document.getElementById("sim-comments-feed");
  const dmMessages = document.getElementById("sim-dm-messages");
  const dmBadge = document.getElementById("sim-dm-badge");
  const logEl = document.getElementById("sim-log");
  const resetBtn = document.getElementById("sim-reset");
  const chips = document.querySelectorAll(".preset-chips .chip");

  if (!form || !keywordInput || !dmInput || !commentInput || !commentsFeed || !dmMessages || !dmBadge || !logEl) {
    return;
  }

  let runCount = 0;
  let dispatchTimerId = null;

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (dispatchTimerId) {
        window.clearTimeout(dispatchTimerId);
        dispatchTimerId = null;
      }
      runCount = 0;
      chips.forEach((btn, idx) => btn.classList.toggle("is-selected", idx === 0));
      keywordInput.value = "GUIDE";
      commentInput.value = PRESET_TEMPLATES.GUIDE.comment;
      dmInput.value = PRESET_TEMPLATES.GUIDE.dm;

      commentsFeed.textContent = "";
      appendComment(commentsFeed, "@maya.creates", 'Drop "GUIDE" below and I\'ll DM you the setup!');

      dmMessages.textContent = "";
      const placeholder = document.createElement("p");
      placeholder.className = "dm-placeholder";
      placeholder.textContent =
        "Submit a test comment containing the trigger keyword to preview the instant DM.";
      dmMessages.appendChild(placeholder);

      dmBadge.textContent = "Idle";
      dmBadge.classList.remove("is-sent");
      setLog(logEl, ['[ready] Listening for keyword "GUIDE" on Reel #104...']);
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-keyword") || "GUIDE";
      chips.forEach((btn) => btn.classList.remove("is-selected"));
      chip.classList.add("is-selected");

      keywordInput.value = key;
      const preset = PRESET_TEMPLATES[key];
      if (preset) {
        commentInput.value = preset.comment;
        dmInput.value = preset.dm;
      }
      setLog(logEl, [`[ready] Trigger updated to "${key}". Submit a comment to test.`]);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const keyword = keywordInput.value.trim();
    const comment = commentInput.value.trim();
    const dmBody = dmInput.value.trim();

    if (!keyword || !comment || !dmBody) {
      setLog(logEl, ["[warn] Fill in a trigger keyword, DM message, and test comment."]);
      return;
    }

    runCount += 1;
    appendComment(commentsFeed, `@follower_${runCount}`, comment);

    const matched = comment.toLowerCase().includes(keyword.toLowerCase());
    if (!matched) {
      dmBadge.textContent = "No Match";
      dmBadge.classList.remove("is-sent");
      setLog(logEl, [
        `[event] New comment from @follower_${runCount}`,
        `[skip] Keyword "${keyword}" not detected — no DM dispatched.`,
      ]);
      return;
    }

    dmBadge.textContent = "Dispatching...";
    dmBadge.classList.remove("is-sent");
    setLog(logEl, [
      `[match] Detected "${keyword}" in comment from @follower_${runCount}`,
      "[queue] Applying 450ms rate-limit pacing...",
    ]);

    if (dispatchTimerId) {
      window.clearTimeout(dispatchTimerId);
    }

    dispatchTimerId = window.setTimeout(() => {
      dispatchTimerId = null;
      dmMessages.textContent = "";
      const bubble = document.createElement("div");
      bubble.className = "dm-bubble";
      bubble.textContent = dmBody;
      dmMessages.appendChild(bubble);

      dmBadge.textContent = "Delivered";
      dmBadge.classList.add("is-sent");
      setLog(logEl, [
        `[match] Detected "${keyword}" in comment from @follower_${runCount}`,
        "[success] Automated DM delivered safely via Graph API.",
      ]);
    }, 450);
  });
}
