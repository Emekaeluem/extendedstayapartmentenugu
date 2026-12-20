// Replace with your real WhatsApp number, country code first, no spaces or +.
const WA_NUMBER = "234XXXXXXXXXX";

const $ = (id) => document.getElementById(id);

function waLink(message) {
  return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
}

// Links that open WhatsApp.
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa);
  a.target = "_blank";
  a.rel = "noopener";
});

// Close the mobile menu after a choice.
document.querySelectorAll(".hdr-drop a").forEach((a) => {
  a.addEventListener("click", () => {
    const menu = document.querySelector(".hdr-menu");
    if (menu) menu.removeAttribute("open");
  });
});

// Search bar: check the dates, then open WhatsApp with the details.
$("hero-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const err = $("err");
  err.classList.remove("show");
  err.textContent = "";

  const inDate = $("hero-in").value;
  const outDate = $("hero-out").value;

  if (!inDate || !outDate) {
    err.textContent = "Choose your check-in and check-out dates.";
    err.classList.add("show");
    return;
  }
  if (outDate <= inDate) {
    err.textContent = "Check-out must be after check-in.";
    err.classList.add("show");
    return;
  }

  const units = { any: "Any apartment", "1": "One bedroom", "2": "Two bedroom" };
  const msg = [
    "Hello, I'd like to check availability at Extended Stay Apartment Enugu.",
    `Check-in: ${inDate}`,
    `Check-out: ${outDate}`,
    `Guests: ${$("hero-guests").value}`,
    `Apartment: ${units[$("hero-unit").value]}`
  ].join("\n");

  window.open(waLink(msg), "_blank", "noopener");
});

// Hero video with sound.
// Browsers only allow sound after the visitor taps, clicks or presses a key
// on the page. Scrolling does not count. So we try sound straight away, and if
// it is blocked, start muted and turn the sound on at the visitor's first tap.
const video = $("hero-video");
const soundBtn = $("sound-btn");

function setSound(on) {
  soundBtn.setAttribute("aria-pressed", String(on));
  soundBtn.setAttribute("aria-label", on ? "Turn video sound off" : "Turn video sound on");
}

const unlockEvents = ["pointerdown", "keydown", "touchend"];

function unlockOnFirstTap(e) {
  if (e.target.closest && e.target.closest("#sound-btn")) return;
  video.muted = false;
  video.play().then(() => {
    setSound(true);
    unlockEvents.forEach((ev) => window.removeEventListener(ev, unlockOnFirstTap, true));
  }).catch(() => {
    video.muted = true;
  });
}

if (video && soundBtn) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.removeAttribute("autoplay");
    video.muted = true;
    setSound(false);
  } else {
    video.muted = false;
    video.play().then(() => {
      setSound(true);
    }).catch(() => {
      video.muted = true;
      video.play().catch(() => {});
      setSound(false);
      unlockEvents.forEach((ev) => window.addEventListener(ev, unlockOnFirstTap, true));
    });
  }

  soundBtn.addEventListener("click", () => {
    // The visitor is choosing now, so stop the first-tap unlock from interfering.
    unlockEvents.forEach((ev) => window.removeEventListener(ev, unlockOnFirstTap, true));
    video.muted = !video.muted;
    video.play().catch(() => {});
    setSound(!video.muted);
  });
}

// New booking section (third homepage section).
// Uses its own IDs (bk-*) and reuses the WhatsApp settings from script.js
// (WA_NUMBER and waLink). It does not touch the hero form.
(function () {
  const form = document.getElementById("bk-form");
  if (!form) return;

  const inEl = document.getElementById("bk-in");
  const outEl = document.getElementById("bk-out");
  const guestsEl = document.getElementById("bk-guests");
  const unitEl = document.getElementById("bk-unit");
  const err = document.getElementById("bk-err");

  // Local date as YYYY-MM-DD, so the date inputs are not limited by UTC.
  function todayISO() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function addDays(iso, days) {
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d + days);
    const pad = (n) => String(n).padStart(2, "0");
    return dt.getFullYear() + "-" + pad(dt.getMonth() + 1) + "-" + pad(dt.getDate());
  }

  const today = todayISO();
  inEl.min = today;
  outEl.min = addDays(today, 1);

  // Keep check-out after check-in as the visitor picks dates.
  inEl.addEventListener("change", () => {
    if (!inEl.value) return;
    const minOut = addDays(inEl.value, 1);
    outEl.min = minOut;
    if (outEl.value && outEl.value < minOut) outEl.value = "";
  });

  function showError(text) {
    err.textContent = text;
    err.classList.add("show");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    err.classList.remove("show");
    err.textContent = "";

    const inDate = inEl.value;
    const outDate = outEl.value;

    if (!inDate || !outDate) {
      showError("Choose your check-in and check-out dates.");
      return;
    }
    if (inDate < today) {
      showError("Check-in cannot be in the past.");
      return;
    }
    if (outDate <= inDate) {
      showError("Check-out must be after check-in.");
      return;
    }

    // Same message structure as the hero booking bar.
    const units = { any: "Any apartment", "1": "One bedroom", "2": "Two bedroom" };
    const msg = [
      "Hello, I'd like to check availability at Extended Stay Apartment Enugu.",
      `Check-in: ${inDate}`,
      `Check-out: ${outDate}`,
      `Guests: ${guestsEl.value}`,
      `Apartment: ${units[unitEl.value]}`
    ].join("\n");

    window.open(waLink(msg), "_blank", "noopener");
  });
})();
