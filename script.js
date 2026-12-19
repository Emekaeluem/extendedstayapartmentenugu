// Replace with your real WhatsApp number, country code first, no spaces or +.
const WA_NUMBER = "234XXXXXXXXXX";

const $ = (id) => document.getElementById(id);

// Hero bar: copy the search into the enquiry form and scroll to it.
$("hero-form").addEventListener("submit", (e) => {
  e.preventDefault();
  $("f-in").value = $("hero-in").value;
  $("f-out").value = $("hero-out").value;
  $("f-guests").value = $("hero-guests").value;
  $("f-unit").value = $("hero-unit").value;
  document.getElementById("enquire").scrollIntoView({ behavior: "smooth" });
  $("f-name").focus({ preventScroll: true });
});

// Enquiry form: check the fields, build the message, offer WhatsApp and copy.
$("enquiry-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const err = $("err");
  err.classList.remove("show");
  err.textContent = "";

  const name = $("f-name").value.trim();
  const phone = $("f-phone").value.trim();
  const inDate = $("f-in").value;
  const outDate = $("f-out").value;

  if (!name || !phone || !inDate || !outDate) {
    err.textContent = "Add your name, phone, check-in and check-out dates to send the enquiry.";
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
    "Enquiry: Extended Stay Apartment Enugu",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Check-in: ${inDate}`,
    `Check-out: ${outDate}`,
    `Guests: ${$("f-guests").value}`,
    `Apartment: ${units[$("f-unit").value]}`,
    `Note: ${$("f-msg").value.trim() || "None"}`
  ].join("\n");

  $("wa").href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  $("copy").dataset.text = msg;
  $("copy").textContent = "Copy enquiry";
  $("result").classList.add("show");

  // Clear the form once the enquiry is ready.
  e.target.querySelectorAll("input, textarea").forEach((f) => { f.value = ""; });
  $("f-guests").selectedIndex = 1;
  $("f-unit").selectedIndex = 0;
});

$("copy").addEventListener("click", async () => {
  const text = $("copy").dataset.text || "";
  try {
    await navigator.clipboard.writeText(text);
    $("copy").textContent = "Copied";
  } catch (_) {
    $("copy").textContent = "Copy not available here";
  }
});

// Respect reduced motion: keep the hero still.
const video = document.querySelector(".hero-video");
if (video && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.pause();
  video.removeAttribute("autoplay");
}
