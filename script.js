// Replace with your real WhatsApp number, country code first, no spaces or +.
const WA_NUMBER = "234XXXXXXXXXX";

const $ = (id) => document.getElementById(id);

function waLink(message) {
  return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
}

// Header links that open WhatsApp.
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

// Offer cards: tap or press Enter to expand on touch screens and keyboards.
document.querySelectorAll(".dcard").forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    card.classList.toggle("is-open");
  });
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.classList.toggle("is-open");
    }
  });
});

// Hero video: try to play with sound. Browsers only allow that after the visitor
// interacts with the page, so if it's blocked, start muted and offer a sound button.
const video = $("hero-video");
const soundBtn = $("sound-btn");

function setSoundLabel(on) {
  soundBtn.textContent = on ? "Sound on" : "Sound off";
  soundBtn.setAttribute("aria-pressed", String(on));
}

if (video && soundBtn) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.removeAttribute("autoplay");
    video.muted = true;
    setSoundLabel(false);
  } else {
    video.muted = false;
    const tryPlay = video.play();
    const unlockEvents = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"];

    if (tryPlay && tryPlay.then) {
      tryPlay.then(() => setSoundLabel(true)).catch(() => {
        // Sound is blocked until the visitor interacts with the page.
        video.muted = true;
        video.play().catch(() => {});
        setSoundLabel(false);

        const unlock = () => {
          video.muted = false;
          video.play().catch(() => {});
          setSoundLabel(true);
          unlockEvents.forEach((ev) => window.removeEventListener(ev, unlock, true));
        };
        unlockEvents.forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));
      });
    }
    setSoundLabel(!video.muted);
  }

  soundBtn.addEventListener("click", () => {
    video.muted = !video.muted;
    video.play().catch(() => {});
    setSoundLabel(!video.muted);
  });
}
