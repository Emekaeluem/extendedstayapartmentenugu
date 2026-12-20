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
if ($("hero-form")) $("hero-form").addEventListener("submit", (e) => {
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


// Contact Us page: validate the form, then hand the message to WhatsApp.
(function () {
  const form = document.getElementById("ct-form");
  if (!form) return;

  const status = document.getElementById("ct-form-status");
  const submit = document.getElementById("ct-submit");
  const fields = { name: "ct-name", email: "ct-email", phone: "ct-phone", subject: "ct-subject", message: "ct-message" };
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRe = /^[+\d\s()-]{7,20}$/;

  function setError(key, text) {
    const input = document.getElementById(fields[key]);
    document.getElementById("ct-err-" + key).textContent = text || "";
    if (text) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function readValues() {
    const v = {};
    Object.keys(fields).forEach((k) => { v[k] = document.getElementById(fields[k]).value.trim(); });
    return v;
  }

  function validate(v) {
    let firstBad = null;
    const check = (key, bad, text) => {
      setError(key, bad ? text : "");
      if (bad && !firstBad) firstBad = document.getElementById(fields[key]);
    };
    check("name", !v.name, "Please enter your name.");
    check("email", !v.email || !emailRe.test(v.email), !v.email ? "Please enter your email address." : "Enter a valid email address.");
    check("phone", !!v.phone && !phoneRe.test(v.phone), "Enter a valid phone number, or leave it blank.");
    check("subject", !v.subject, "Choose a subject.");
    check("message", !v.message || v.message.length < 10, !v.message ? "Please write your message." : "Please write a little more so we can help.");
    return firstBad;
  }

  // Clear a field's error as soon as the visitor edits it.
  form.addEventListener("input", (e) => {
    const key = Object.keys(fields).find((k) => fields[k] === e.target.id);
    if (key) setError(key, "");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "ct-status";
    status.textContent = "";

    const v = readValues();
    const firstBad = validate(v);
    if (firstBad) {
      status.className = "ct-status is-error";
      status.textContent = "Please fix the highlighted fields.";
      firstBad.focus();
      return;
    }

    const msg = [
      "Hello, I'd like to get in touch with Extended Stay Apartment Enugu.",
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      v.phone ? `Phone: ${v.phone}` : null,
      `Subject: ${v.subject}`,
      "",
      "Message:",
      v.message
    ].filter((line) => line !== null).join("\n");

    // Loading state while WhatsApp opens.
    submit.disabled = true;
    submit.textContent = "Opening WhatsApp…";
    window.open(waLink(msg), "_blank", "noopener");

    setTimeout(() => {
      submit.disabled = false;
      submit.textContent = "Send Message";
      form.reset();
      status.textContent = "Your message is ready in WhatsApp. Tap send there to reach our team. If WhatsApp didn't open, ";
      const link = document.createElement("a");
      link.href = waLink(msg);
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "open it here";
      status.appendChild(link);
      status.appendChild(document.createTextNode("."));
    }, 1200);
  });
})();
