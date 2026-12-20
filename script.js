<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>Extended Stay Apartment Enugu</title>
  <meta name="description" content="Fully furnished apartments for extended stays on Old Airport Road, Enugu.">
  <link rel="icon" href="media/white-logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>

<header class="hdr">
  <div class="hdr-in">
    <a class="hdr-logo" href="#top" aria-label="Extended Stay Apartment Enugu home">
      <img src="media/white-logo.png" alt="Extended Stay Apartment Enugu" class="hdr-logo-img">
    </a>

    <nav class="hdr-nav" aria-label="Main">
      <a href="#top">Home</a>
      <a href="#stays">Our Apartments</a>
      <a href="#tour-2">Gallery</a>
      <a href="about.html">About Us</a>
      <a href="#" data-wa="Hello, I'd like to enquire about a stay at Extended Stay Apartment Enugu.">Contact</a>
      <a class="hdr-cta" href="#" data-wa="Hello, I'd like to book a stay at Extended Stay Apartment Enugu.">BOOK YOUR STAY</a>
    </nav>

    <div class="hdr-right">
      <button class="snd" id="sound-btn" type="button" aria-pressed="false" aria-label="Turn video sound on">
        <svg class="i-on" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>
        <svg class="i-off" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>
      </button>

      <details class="hdr-menu">
        <summary>Menu</summary>
        <div class="hdr-drop">
          <a href="#top">Home</a>
          <a href="#stays">Our Apartments</a>
          <a href="#tour-2">Gallery</a>
          <a href="about.html">About Us</a>
          <a href="#" data-wa="Hello, I'd like to enquire about a stay at Extended Stay Apartment Enugu.">Contact</a>
          <a href="#" data-wa="Hello, I'd like to book a stay at Extended Stay Apartment Enugu.">BOOK YOUR STAY</a>
        </div>
      </details>
    </div>
  </div>
</header>

<main>
  <section class="hero" id="top">
    <video class="hero-video" id="hero-video" autoplay loop playsinline preload="auto">
      <source src="media/header-video.mp4" type="video/mp4">
    </video>
    <div class="hero-shade" aria-hidden="true"></div>

    <div class="hero-content">
      <p class="eyebrow">PLOT 3 VICTORY ESTATE, OLD AIRPORT ROAD, ENUGU</p>
      <h1>A stay you can picture.</h1>
      <p class="lead">Fully furnished apartments for extended stays in Enugu.<br>Settle in for weeks or months, with the space, comfort and everyday conveniences that make it feel like home.</p>

      <form class="bar" id="hero-form" aria-label="Check availability">
        <div class="field">
          <label for="hero-in">Check-in</label>
          <input type="date" id="hero-in" required>
        </div>
        <div class="field">
          <label for="hero-out">Check-out</label>
          <input type="date" id="hero-out" required>
        </div>
        <div class="field">
          <label for="hero-guests">Guests</label>
          <select id="hero-guests">
            <option>1</option><option selected>2</option><option>3</option><option>4</option><option>5</option><option>6</option>
          </select>
        </div>
        <div class="field">
          <label for="hero-unit">Apartment</label>
          <select id="hero-unit">
            <option value="any">Any apartment</option>
            <option value="1">One bedroom</option>
            <option value="2">Two bedroom</option>
          </select>
        </div>
        <p class="err" id="err" role="alert"></p>
        <button class="btn" type="submit">Check availability</button>
      </form>
    </div>
  </section>

  <section class="offer" id="stays">
    <div class="offer-in">
      <header class="offer-head">
        <p class="eyebrow">Flexible stays. Better value.</p>
        <h2>Stay your way. Save more as you stay longer.</h2>
        <p>Choose a stay that works for your schedule. Whether you're visiting for a night, spending a week in Enugu or settling in for a month, enjoy the comfort of a fully furnished apartment.</p>
      </header>

      <div class="stage">
        <article class="dcard">
          <div class="dcard-media">
            <img class="dcard-img" src="media/interior-1.webp" alt="Furnished nightly stay apartment" loading="lazy">
            <span class="tag">Flexible</span>
          </div>
          <div class="dcard-info">
            <div class="dcard-title-row">
              <h3>Nightly stay</h3>
              <span class="pill-out">Per night</span>
            </div>
            <p class="dcard-sub">Perfect for short visits, quick business trips and overnight stays.</p>
            <div class="dcard-foot">
              <span class="price">₦[Rate]</span>
              <a class="book" href="#" data-wa="Hello, I'd like to enquire about a nightly stay at Extended Stay Apartment Enugu.">Enquire now <span class="book-arrow"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></span></a>
            </div>
          </div>
        </article>

        <article class="dcard">
          <div class="dcard-media">
            <img class="dcard-img" src="media/interior-2.jpg" alt="Furnished weekly stay apartment" loading="lazy">
            <span class="tag">Settle in</span>
          </div>
          <div class="dcard-info">
            <div class="dcard-title-row">
              <h3>Weekly stay</h3>
              <span class="pill-out">Per week</span>
            </div>
            <p class="dcard-sub">More room to settle in, without the rush.</p>
            <div class="dcard-foot">
              <span class="price">₦[Rate]</span>
              <a class="book" href="#" data-wa="Hello, I'd like to enquire about a weekly stay at Extended Stay Apartment Enugu.">Enquire now <span class="book-arrow"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></span></a>
            </div>
          </div>
        </article>

        <article class="dcard">
          <div class="dcard-media">
            <img class="dcard-img" src="media/interior-3.jpg" alt="Furnished monthly stay apartment" loading="lazy">
            <span class="tag gold">Best value</span>
          </div>
          <div class="dcard-info">
            <div class="dcard-title-row">
              <h3>Monthly stay</h3>
              <span class="pill-out">Per month</span>
            </div>
            <p class="dcard-sub">Settle in and enjoy better value the longer you stay.</p>
            <div class="dcard-foot">
              <span class="price">₦[Rate]</span>
              <a class="book" href="#" data-wa="Hello, I'd like to enquire about a monthly stay at Extended Stay Apartment Enugu.">Enquire now <span class="book-arrow"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></span></a>
            </div>
          </div>
        </article>
      </div>

      <div class="pair" id="pair">
        <div class="savings">
          <p class="eyebrow">Your monthly savings</p>
          <p class="save-big">Save ₦[Amount] <span>per night</span></p>
          <p class="savings-note">Compared with the nightly rate.</p>
        </div>
        <div class="help">
          <h3>Not sure which stay is right for you?</h3>
          <p>Our team is happy to help you find an accommodation option that suits your plans and length of stay.</p>
          <a class="btn gold" href="#" data-wa="Hello, I'm not sure which stay is right for me. Can your team help?">Talk to our team</a>
        </div>
      </div>
    </div>
  </section>

  <section class="bk" id="book-search" aria-labelledby="bk-title">
    <div class="bk-wrap">
      <div class="bk-media">
        <img class="bk-img" src="media/interior-1.webp" alt="" width="1024" height="683" loading="lazy" decoding="async">
        <div class="bk-shade" aria-hidden="true"></div>
        <div class="bk-copy">
          <h2 id="bk-title">Find Your Home Away From Home</h2>
          <p>Discover comfortable, fully furnished apartments for your short and extended stays in Enugu.</p>
          <a class="bk-cta" href="#stays">Explore Apartments</a>
        </div>
      </div>

      <form class="bk-panel" id="bk-form" aria-label="Check availability">
        <div class="bk-field">
          <label for="bk-guests">Guests</label>
          <select id="bk-guests">
            <option>1</option><option selected>2</option><option>3</option><option>4</option><option>5</option><option>6</option>
          </select>
        </div>
        <div class="bk-field">
          <label for="bk-unit">Apartment</label>
          <select id="bk-unit">
            <option value="any">Any apartment</option>
            <option value="1">One bedroom</option>
            <option value="2">Two bedroom</option>
          </select>
        </div>
        <button class="btn" type="submit">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          Check Availability
        </button>
        <p class="bk-err" id="bk-err" role="alert"></p>
      </form>
    </div>
  </section>

  <section class="stage2" id="tour-2" aria-labelledby="tour2-title">
    <div class="stage2-bg" aria-hidden="true">
      <img src="media/sitting-room.jpg" class="is-active" alt="">
      <img src="media/bedroom.jpg" alt="">
      <img src="media/kitchen.jpg" alt="">
      <img src="media/bathroom.jpg" alt="">
    </div>
    <div class="stage2-shade" aria-hidden="true"></div>

    <div class="stage2-in">
      <div class="stage2-main">
        <p class="eyebrow">Take a tour</p>
        <div class="stage2-copy">
          <div class="is-active">
            <h2 id="tour2-title">Sitting room</h2>
            <p>A comfortable, well-lit space to relax after a long day out or a day of work.</p>
          </div>
          <div>
            <h2>Bedroom</h2>
            <p>A quiet bedroom made for good sleep, whether you are staying for a night or a month.</p>
          </div>
          <div>
            <h2>Kitchen</h2>
            <p>A kitchen with everything you need to make your own meals and settle in like a local.</p>
          </div>
          <div>
            <h2>Bathroom</h2>
            <p>A clean, private bathroom that makes every day start on the right foot.</p>
          </div>
        </div>
        <a class="stage2-cta" href="#" data-wa="Hello, I'd like to book a viewing at Extended Stay Apartment Enugu.">Book a viewing</a>
      </div>

      <div class="stage2-rail">
        <button class="tour-btn" id="s2-prev" type="button" aria-label="Previous room">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
        </button>
        <div class="stage2-cards" id="s2-cards" role="tablist" aria-label="Choose a room">
          <button class="s2-card is-active" type="button" role="tab" aria-selected="true" data-index="0">
            <img src="media/sitting-room.jpg" alt="">
            <span class="s2-shade" aria-hidden="true"></span>
            <span class="s2-meta"><span class="s2-label">01 · Relax</span><strong>Sitting room</strong></span>
          </button>
          <button class="s2-card" type="button" role="tab" aria-selected="false" data-index="1">
            <img src="media/bedroom.jpg" alt="">
            <span class="s2-shade" aria-hidden="true"></span>
            <span class="s2-meta"><span class="s2-label">02 · Rest</span><strong>Bedroom</strong></span>
          </button>
          <button class="s2-card" type="button" role="tab" aria-selected="false" data-index="2">
            <img src="media/kitchen.jpg" alt="">
            <span class="s2-shade" aria-hidden="true"></span>
            <span class="s2-meta"><span class="s2-label">03 · Cook</span><strong>Kitchen</strong></span>
          </button>
          <button class="s2-card" type="button" role="tab" aria-selected="false" data-index="3">
            <img src="media/bathroom.jpg" alt="">
            <span class="s2-shade" aria-hidden="true"></span>
            <span class="s2-meta"><span class="s2-label">04 · Freshen</span><strong>Bathroom</strong></span>
          </button>
        </div>
        <button class="tour-btn" id="s2-next" type="button" aria-label="Next room">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
        </button>
      </div>

      <div class="stage2-count" aria-live="polite">
        <span id="s2-count">01</span><span class="line" aria-hidden="true"></span><span>04</span>
      </div>
    </div>
  </section>
  <section class="trust" aria-labelledby="trust-title">
    <div class="trust-in">
      <header class="trust-head">
        <p class="eyebrow">The details that matter</p>
        <h2 id="trust-title">A comfortable stay starts with the right essentials.</h2>
      </header>
      <ul class="trust-list">
        <li class="trust-item">
          <span class="trust-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg></span>
          <div><h3>Reliable Power</h3><p>Power backup available.</p></div>
        </li>
        <li class="trust-item">
          <span class="trust-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3z"/><path d="m9 12 2 2 4-4"/></svg></span>
          <div><h3>24/7 Security</h3><p>Security throughout your stay.</p></div>
        </li>
        <li class="trust-item">
          <span class="trust-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0"/><path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/></svg></span>
          <div><h3>Fast Wi-Fi</h3><p>Stay connected wherever you are.</p></div>
        </li>
        <li class="trust-item">
          <span class="trust-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 6.5 6.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11"/><path d="M3 11h18v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><circle cx="7.5" cy="13.5" r=".6"/><circle cx="16.5" cy="13.5" r=".6"/></svg></span>
          <div><h3>Guest Parking</h3><p>Convenient parking for guests.</p></div>
        </li>
        <li class="trust-item">
          <span class="trust-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span>
          <div><h3>Prime Location</h3><p><a href="https://www.google.com/maps/search/?api=1&amp;query=Plot+3+Victory+Estate+Old+Airport+Road+Enugu+State+Nigeria" target="_blank" rel="noopener">Plot 3 Victory Estate, Old Airport Road, Enugu.</a></p></div>
        </li>
      </ul>
    </div>
  </section>

  <section class="reviews" id="reviews" aria-labelledby="reviews-title">
    <div class="reviews-in">
      <header class="reviews-head">
        <div>
          <p class="eyebrow">Experiences that matter</p>
          <h2 id="reviews-title">Don't Just Take Our Word for It.</h2>
        </div>
        <p class="reviews-lead">The best way to understand a stay is through the experiences of those who have been here. Discover what our guests have to say about their time at Extended Stay Apartment Enugu.</p>
      </header>

      <div class="reviews-track" id="reviews-track" tabindex="0" aria-label="Guest reviews. Use the arrow keys or buttons to browse."></div>

      <div class="reviews-ctrl">
        <button class="tour-btn" id="rev-prev" type="button" aria-label="Previous review">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
        </button>
        <span class="reviews-count" id="rev-count" aria-live="polite">01 / 03</span>
        <button class="tour-btn" id="rev-next" type="button" aria-label="Next review">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
        </button>
      </div>
    </div>
  </section>

  <section class="cta" id="book" aria-labelledby="cta-title">
    <div class="cta-bg" aria-hidden="true">
      <img src="media/sitting-room.jpg" alt="" loading="lazy">
    </div>
    <div class="cta-shade" aria-hidden="true"></div>
    <div class="cta-in">
      <p class="eyebrow">Your stay in Enugu</p>
      <h2 id="cta-title">A Stay You Can Picture. <span class="cta-gold">A Place You'll Love Coming Back To.</span></h2>
      <p class="cta-lead">Looking for a comfortable, fully furnished apartment in Enugu? Let's help you find the right space for your stay.</p>
      <a class="cta-btn" href="#" data-wa="Hello, I'd like to enquire about a stay at Extended Stay Apartment Enugu.">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20.5 4.4 16A8.5 8.5 0 1 1 8 19.6z"/><path d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.4c.1.3 0 .5-.2.7l-.4.5c.5 1 1.3 1.8 2.3 2.3l.5-.4c.2-.2.4-.2.7-.1l1.4.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.9-.5.3-1.2.5-2.1.3-1.5-.4-3-1.4-4.2-2.7-1.1-1.2-2.1-2.8-2.3-4.1-.1-.6.1-1 .5-1.5z"/></svg>
        <span>ENQUIRE ON WHATSAPP</span>
      </a>
      <p class="cta-line">Let's make your stay in Enugu worthwhile.</p>
    </div>
  </section>
</main>

<footer class="ftr">
  <div class="ftr-in">
    <img src="media/white-logo.png" alt="Extended Stay Apartment Enugu" class="ftr-logo">
    <p>Plot 3 Victory Estate, Old Airport Road, Enugu State, Nigeria</p>
    <div class="socials">
      <a href="https://www.instagram.com/extendedstayapartmentenugu" target="_blank" rel="noopener">Instagram</a>
      <a href="https://www.tiktok.com/@extendedstayapartment" target="_blank" rel="noopener">TikTok</a>
      <a href="https://www.facebook.com/share/14mvbtELbFL/" target="_blank" rel="noopener">Facebook</a>
    </div>
    <p class="copy">© 2026 Extended Stay Apartment Enugu. All rights reserved.</p>
  </div>
</footer>

<script>
// Second room tour: clicking a card changes the background photo and the details.
(function () {
  var root = document.getElementById("tour-2");
  if (!root) return;
  var cards = Array.prototype.slice.call(root.querySelectorAll(".s2-card"));
  var bgs = Array.prototype.slice.call(root.querySelectorAll(".stage2-bg img"));
  var copies = Array.prototype.slice.call(root.querySelectorAll(".stage2-copy > div"));
  var rail = document.getElementById("s2-cards");
  var count = document.getElementById("s2-count");
  var prev = document.getElementById("s2-prev");
  var next = document.getElementById("s2-next");
  var n = cards.length;
  var current = 0;

  function show(i) {
    current = (i + n) % n;
    cards.forEach(function (c, k) {
      c.classList.toggle("is-active", k === current);
      c.setAttribute("aria-selected", k === current ? "true" : "false");
    });
    bgs.forEach(function (b, k) { b.classList.toggle("is-active", k === current); });
    copies.forEach(function (c, k) { c.classList.toggle("is-active", k === current); });
    count.textContent = String(current + 1).padStart(2, "0");
    var card = cards[current];
    rail.scrollTo({ left: card.offsetLeft - 4, behavior: "smooth" });
  }

  cards.forEach(function (c, k) { c.addEventListener("click", function () { show(k); }); });
  prev.addEventListener("click", function () { show(current - 1); });
  next.addEventListener("click", function () { show(current + 1); });
  root.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
  });
  show(0);
})();
</script>
<script>
// Guest reviews carousel.
// To add real reviews, put them in REVIEWS below: { name, date, rating, text }.
// Until then, clearly marked placeholder cards are shown so the layout stays complete.
(function () {
  var REVIEWS = [];
  var PLACEHOLDER_COUNT = 3;

  var track = document.getElementById("reviews-track");
  var prev = document.getElementById("rev-prev");
  var next = document.getElementById("rev-next");
  var count = document.getElementById("rev-count");
  if (!track || !prev || !next || !count) return;

  var isPlaceholder = REVIEWS.length === 0;
  var items = isPlaceholder ? Array.apply(null, Array(PLACEHOLDER_COUNT)).map(function () { return null; }) : REVIEWS;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  items.forEach(function (r) {
    var card = el("article", "review-card" + (isPlaceholder ? " is-placeholder" : ""));

    var top = el("div", "review-top");
    if (isPlaceholder) {
      top.appendChild(el("p", "stars is-empty", "☆☆☆☆☆"));
      top.appendChild(el("span", "review-date", "[Date of stay]"));
    } else {
      var rating = Math.max(1, Math.min(5, r.rating || 5));
      var stars = el("p", "stars", "★".repeat(rating) + "☆".repeat(5 - rating));
      stars.setAttribute("aria-label", rating + " out of 5 stars");
      top.appendChild(stars);
      top.appendChild(el("span", "review-date", r.date || ""));
    }

    var text = el("p", "review-text", isPlaceholder ? "[Guest review goes here. Replace with the guest's own words.]" : "\u201C" + r.text + "\u201D");

    var meta = el("div", "review-meta");
    var initial = isPlaceholder ? "" : (r.name || "G").charAt(0).toUpperCase();
    meta.appendChild(el("span", "avatar", initial));
    var who = el("div");
    who.appendChild(el("strong", "", isPlaceholder ? "[Guest name]" : r.name));
    who.appendChild(el("span", "role", isPlaceholder ? "[Guest location or stay type]" : (r.stay || "")));
    meta.appendChild(who);

    card.appendChild(top);
    card.appendChild(text);
    card.appendChild(meta);
    track.appendChild(card);
  });

  var total = items.length;
  function step() {
    var cards = track.children;
    if (cards.length < 2) return track.clientWidth;
    return cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
  }
  function update() {
    var i = Math.round(track.scrollLeft / step());
    i = Math.max(0, Math.min(i, total - 1));
    count.textContent = String(i + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
  next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
  track.addEventListener("scroll", update, { passive: true });
  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") track.scrollBy({ left: step(), behavior: "smooth" });
    if (e.key === "ArrowLeft") track.scrollBy({ left: -step(), behavior: "smooth" });
  });
  window.addEventListener("resize", update);
  update();
})();
</script>
<script src="script.js"></script>

</body>
</html>
