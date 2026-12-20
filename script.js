:root {
  --green: #023226;
  --green-2: #0c4a3a;
  --gold: #AC8D56;
  --gold-soft: #E2CBA0;
  --white: #FFFFFF;
  --ink: #15241F;
  --muted: #55645E;
  --line: #DCE1DC;
  --display: 'Outfit', system-ui, sans-serif;
  --body: 'Manrope', system-ui, sans-serif;
  --pad: clamp(16px, 4vw, 40px);
  color-scheme: light;
}

* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { overflow-x: clip; }
section, footer { overflow-x: clip; }
body {
  margin: 0;
  background: var(--green);
  color: var(--white);
  font-family: var(--body);
  font-size: 16px;
  line-height: 1.6;
  min-height: 100vh;
  min-height: 100dvh;
}
img { display: block; max-width: 100%; height: auto; }
a { color: inherit; }
:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
p { margin: 0; }
h1, h2, h3 { font-family: var(--display); font-weight: 600; line-height: 1.1; text-wrap: balance; margin: 0; }

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
  padding: 0 24px;
  border: 0;
  border-radius: 10px;
  background: var(--green);
  color: var(--white);
  font: 600 15px var(--body);
  cursor: pointer;
  text-decoration: none;
  transition: background .2s ease;
}
.btn:hover { background: var(--green-2); }
.btn.gold { background: var(--gold); color: var(--green); }
.btn.gold:hover { background: #b8995f; }

/* Header */
.hdr {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--green);
  border-bottom: 1px solid rgba(172, 141, 86, .45);
  padding-top: env(safe-area-inset-top);
}
.hdr-in {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  min-height: 80px;
  padding: 10px var(--pad);
}
.hdr-logo { display: flex; align-items: center; flex: none; }
.hdr-logo-img { height: 56px; width: auto; }
.hdr-nav { display: flex; align-items: center; gap: clamp(16px, 2.4vw, 28px); flex-wrap: wrap; justify-content: flex-end; }
.hdr-nav a { color: rgba(255, 255, 255, .88); text-decoration: none; font-size: 15px; white-space: nowrap; }
.hdr-nav a:hover { color: var(--gold); }
.hdr-cta {
  background: var(--gold);
  color: var(--green) !important;
  font-weight: 600;
  padding: 12px 18px;
  border-radius: 10px;
}
.hdr-cta:hover { background: #b8995f; }
.hdr-right { display: flex; align-items: center; gap: 12px; flex: none; }

.snd {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, .5);
  background: transparent;
  color: var(--white);
  display: grid;
  place-items: center;
  cursor: pointer;
  padding: 0;
}
.snd:hover { border-color: var(--gold); color: var(--gold); }
.snd[aria-pressed="true"] { background: var(--gold); border-color: var(--gold); color: var(--green); }
.snd .i-off { display: none; }
.snd[aria-pressed="false"] .i-on { display: none; }
.snd[aria-pressed="false"] .i-off { display: block; }

.hdr-menu { display: none; }
.hdr-drop { display: none; }

/* Hero */
.hero {
  position: relative;
  min-height: min(92vh, 860px);
  min-height: min(92dvh, 860px);
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  isolation: isolate;
  background: var(--green);
}
.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}
.hero-shade {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(2, 50, 38, .30) 0%, rgba(2, 50, 38, .75) 70%, rgba(2, 50, 38, .92) 100%);
}
.hero-content {
  width: 100%;
  max-width: 1160px;
  margin: 0 auto;
  padding: 140px var(--pad) clamp(32px, 6vw, 64px);
}
.eyebrow {
  font-size: clamp(11px, 1.6vw, 13px);
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
  line-height: 1.5;
}
.hero h1 {
  font-size: clamp(38px, 8.5vw, 84px);
  margin: 14px 0 18px;
  letter-spacing: -.01em;
  max-width: 14ch;
}
.lead { font-size: clamp(16px, 2vw, 19px); color: rgba(255, 255, 255, .88); max-width: 620px; }

/* Search bar */
.bar {
  margin-top: clamp(24px, 4vw, 40px);
  background: var(--white);
  color: var(--ink);
  border-radius: 16px;
  padding: clamp(14px, 2vw, 18px);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr)) auto;
  gap: 12px;
  align-items: end;
  box-shadow: 0 18px 40px rgba(2, 50, 38, .25);
}
.field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.field label { font-size: 13px; font-weight: 600; color: var(--muted); }
.field input,
.field select {
  width: 100%;
  min-height: 48px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #F5F3EE;
  color: var(--ink);
  font: 500 16px var(--body);
  -webkit-appearance: none;
  appearance: none;
}
.field input:focus,
.field select:focus { outline: 2px solid var(--gold); outline-offset: 1px; }
.bar .btn { min-height: 50px; width: 100%; }
.err { grid-column: 1 / -1; color: #8a1f1f; font-size: 14px; display: none; }
.err.show { display: block; }

/* Offer section */
.offer {
  background: #FFFFFF;
  color: var(--ink);
  padding: clamp(72px, 10vw, 128px) 0;
}
.offer-in { max-width: 1200px; margin: 0 auto; padding: 0 var(--pad); }
.offer .eyebrow { color: #8C7444; font-size: 14px; }
.offer-head { max-width: 820px; display: grid; gap: 16px; margin-bottom: clamp(44px, 6vw, 68px); }
.offer h2 { font: 600 clamp(40px, 6.4vw, 76px)/1.02 var(--display); letter-spacing: -.02em; color: var(--green); }
.offer-head p:last-child { color: var(--muted); font-size: 18px; max-width: 640px; }

/* Offer cards: white card, photo on top, details and action below */
.stage {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}
.dcard {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 12px;
  background: #FFFFFF;
  border: 1px solid #E7E4DD;
  border-radius: 26px;
  box-shadow: 0 22px 44px -26px rgba(2, 50, 38, .35);
}
.dcard-media {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 18px;
  overflow: hidden;
  background: var(--green-2);
}
.dcard-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.tag {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  background: var(--green);
  color: var(--white);
  font: 600 12px/1 var(--body);
  letter-spacing: .06em;
  text-transform: uppercase;
  padding: 8px 12px;
  border-radius: 999px;
}
.tag.gold { background: var(--gold); color: var(--green); }
.dcard-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 8px 8px;
}
.dcard-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.dcard h3 {
  font: 600 26px/1.15 var(--display);
  color: var(--ink);
  letter-spacing: -.01em;
}
.pill-out {
  flex: none;
  border: 1px solid #D5D9D6;
  border-radius: 999px;
  padding: 6px 14px;
  font: 500 13px/1.2 var(--body);
  color: var(--ink);
  white-space: nowrap;
}
.dcard-sub { font: 400 15px/1.5 var(--body); color: #7C8782; }
.dcard-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
}
.price {
  background: #EFEEEA;
  color: var(--ink);
  border-radius: 999px;
  padding: 12px 22px;
  font: 600 16px/1 var(--body);
  white-space: nowrap;
}
.book {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 7px 7px 7px 22px;
  border-radius: 999px;
  background: var(--green);
  color: var(--white);
  font: 600 15px/1 var(--body);
  text-decoration: none;
  white-space: nowrap;
  transition: background .2s ease;
}
.book:hover { background: var(--green-2); }
.book-arrow {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--white);
  color: var(--green);
  display: grid;
  place-items: center;
}

/* Savings and help: side by side on desktop */
.pair {
  margin-top: clamp(40px, 6vw, 64px);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.savings {
  background: var(--green);
  color: var(--white);
  border-radius: 28px;
  padding: clamp(28px, 4vw, 40px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
}
.savings .eyebrow { color: var(--gold-soft); }
.save-big { font: 600 clamp(34px, 5vw, 56px)/1.05 var(--display); margin: 6px 0 4px; }
.save-big span { font: 500 16px var(--body); color: rgba(255, 255, 255, .8); }
.savings-note { color: rgba(255, 255, 255, .8); font-size: 15px; }
.help {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 24px;
  padding: clamp(28px, 4vw, 40px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.help h3 { font: 600 24px/1.2 var(--display); color: var(--green); }
.help p { color: var(--muted); font-size: 15px; }
.help .btn { margin-top: 8px; }

.tour-btn {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1px solid rgba(172, 141, 86, .7);
  background: transparent;
  color: var(--white);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background .2s ease, color .2s ease, opacity .2s ease;
}
.tour-btn:hover:not(:disabled) { background: var(--gold); color: var(--green); }
.tour-btn:disabled { opacity: .3; cursor: default; }

/* Second room tour: full-bleed background that changes with the selected room */
.stage2 {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: min(100vh, 900px);
  min-height: min(100dvh, 900px);
  background: var(--green);
  color: var(--white);
  display: flex;
}
.stage2-bg { position: absolute; inset: 0; z-index: -3; }
.stage2-bg img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.05);
  transition: opacity .9s ease, transform 1.6s ease;
}
.stage2-bg img.is-active { opacity: 1; transform: scale(1); }
.stage2-shade {
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    linear-gradient(90deg, rgba(2, 50, 38, .72) 0%, rgba(2, 50, 38, .3) 40%, rgba(2, 50, 38, 0) 68%),
    linear-gradient(0deg, rgba(2, 50, 38, .8) 0%, rgba(2, 50, 38, 0) 40%);
}
.stage2-in {
  position: relative;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: clamp(110px, 13vw, 150px) var(--pad) clamp(28px, 4vw, 44px);
  display: flex;
  flex-direction: column;
  gap: clamp(28px, 4vw, 48px);
}
.stage2-main { display: grid; gap: 18px; align-content: center; flex: 1; max-width: 620px; }
.stage2-copy { display: grid; }
.stage2-copy > div {
  grid-area: 1 / 1;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity .6s ease, transform .6s ease;
  pointer-events: none;
}
.stage2-copy > div.is-active { opacity: 1; transform: none; pointer-events: auto; }
.stage2-copy h2 {
  font: 600 clamp(44px, 6.4vw, 88px)/.98 var(--display);
  letter-spacing: -.02em;
  color: var(--white);
  text-shadow: 0 2px 24px rgba(0, 0, 0, .35);
}
.stage2-copy p {
  margin-top: 18px;
  font-size: clamp(16px, 1.6vw, 19px);
  color: rgba(255, 255, 255, .95);
  max-width: 500px;
  text-shadow: 0 2px 16px rgba(0, 0, 0, .4);
}
.stage2-cta {
  width: fit-content;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 28px;
  border-radius: 12px;
  background: var(--gold);
  color: var(--green);
  font: 600 16px var(--body);
  text-decoration: none;
  transition: background .2s ease;
}
.stage2-cta:hover { background: #b8995f; }
.stage2-rail { display: flex; align-items: center; gap: 14px; }
.stage2-rail .tour-btn { flex: none; }
.stage2-cards {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 10px 4px;
}
.stage2-cards::-webkit-scrollbar { display: none; }
.s2-card {
  position: relative;
  isolation: isolate;
  flex: 0 0 clamp(200px, 22vw, 270px);
  height: clamp(250px, 38vh, 340px);
  border: 0;
  padding: 0;
  border-radius: 20px;
  overflow: hidden;
  background: var(--green-2);
  color: var(--white);
  text-align: left;
  cursor: pointer;
  opacity: .6;
  transform: scale(.96);
  transition: opacity .4s ease, transform .4s ease, box-shadow .4s ease;
  scroll-snap-align: start;
}
.s2-card:hover { opacity: .9; }
.s2-card.is-active { opacity: 1; transform: none; box-shadow: 0 0 0 2px var(--gold); }
.s2-card:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
.s2-card img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}
.s2-shade {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(2, 50, 38, 0) 55%, rgba(2, 50, 38, .75) 100%);
}
.s2-meta { position: absolute; left: 14px; right: 14px; bottom: 14px; display: grid; gap: 4px; }
.s2-label { font: 600 11px/1.2 var(--body); letter-spacing: .12em; text-transform: uppercase; color: var(--gold-soft); }
.s2-meta strong { font: 600 21px/1.15 var(--display); color: var(--white); }
.stage2-count {
  display: flex;
  align-items: center;
  gap: 12px;
  font: 500 14px var(--body);
  color: rgba(255, 255, 255, .85);
  letter-spacing: .06em;
}
.stage2-count #s2-count { color: var(--gold); }
.stage2-count .line { width: 64px; height: 1px; background: rgba(255, 255, 255, .45); }
@media (max-width: 860px) {
  .stage2 { min-height: 100dvh; }
  .stage2-in { padding-top: 100px; }
  .stage2-main { max-width: none; }
  .s2-card { flex-basis: 160px; height: 220px; }
}
@media (max-width: 560px) {
  .stage2-rail .tour-btn { width: 44px; height: 44px; }
  .stage2-copy h2 { font-size: clamp(42px, 12vw, 56px); }
  .stage2-copy p { font-size: 15px; }
  .s2-card { flex-basis: 150px; height: 210px; }
}

/* Trust strip: the essentials, in one row */
.trust { background: #F6F4EF; color: var(--ink); padding: clamp(56px, 7vw, 88px) 0; }
.trust-in { max-width: 1200px; margin: 0 auto; padding: 0 var(--pad); display: grid; gap: 36px; }
.trust-head { display: grid; gap: 10px; }
.trust .eyebrow { color: #8C7444; font-size: 13px; }
.trust-head h2 { font: 600 clamp(26px, 3vw, 38px)/1.15 var(--display); color: var(--green); max-width: 640px; }
.trust-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border-top: 1px solid #E3DED3;
  border-bottom: 1px solid #E3DED3;
}
.trust-item {
  display: grid;
  gap: 16px;
  align-content: start;
  padding: 28px 22px 30px;
}
.trust-item + .trust-item { border-left: 1px solid #E3DED3; }
.trust-item:first-child { padding-left: 0; }
.trust-item:last-child { padding-right: 0; }
.trust-icon {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--green);
  color: var(--gold);
  display: grid;
  place-items: center;
}
.trust-item h3 { font: 600 18px/1.25 var(--display); color: var(--ink); }
.trust-item p { margin-top: 6px; font-size: 15px; line-height: 1.5; color: #5E6B66; }
.trust-item p a { color: var(--green); text-decoration: underline; text-decoration-color: rgba(172, 141, 86, .6); text-underline-offset: 3px; }
.trust-item p a:hover { color: #8C7444; }
@media (max-width: 1040px) {
  .trust-list { grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 0; border-bottom: 0; gap: 0 0; }
  .trust-item { padding: 26px 24px; border-top: 1px solid #E3DED3; }
  .trust-item:nth-child(3n + 1) { padding-left: 0; border-left: 0; }
  .trust-item:nth-child(3n) { padding-right: 0; }
  .trust-item:nth-child(-n + 3) { border-top: 1px solid #E3DED3; }
  .trust-item + .trust-item { border-left: 1px solid #E3DED3; }
  .trust-item:nth-child(3n + 1) { border-left: 0; }
}
@media (max-width: 640px) {
  .trust-list { grid-template-columns: 1fr 1fr; }
  .trust-item { padding: 22px 16px; }
  .trust-item:nth-child(3n + 1) { padding-left: 16px; border-left: 1px solid #E3DED3; }
  .trust-item:nth-child(odd) { padding-left: 0; border-left: 0; }
  .trust-item:nth-child(even) { padding-right: 0; border-left: 1px solid #E3DED3; }
  .trust-item:nth-child(n + 4) { border-top: 1px solid #E3DED3; }
  .trust-item h3 { font-size: 16px; }
  .trust-item p { font-size: 14px; }
  .trust-icon { width: 46px; height: 46px; }
}

/* Guest reviews: carousel with clearly marked placeholders until real reviews are added */
.reviews { background: #FFFFFF; color: var(--ink); padding: clamp(80px, 10vw, 128px) 0; }
.reviews-in { max-width: 1200px; margin: 0 auto; padding: 0 var(--pad); display: grid; gap: clamp(40px, 5vw, 60px); }
.reviews-head {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: clamp(24px, 5vw, 80px);
  align-items: end;
}
.reviews .eyebrow { color: #8C7444; font-size: 13px; margin-bottom: 14px; }
.reviews-head h2 { font: 600 clamp(40px, 5.4vw, 72px)/1.02 var(--display); color: var(--green); letter-spacing: -.02em; }
.reviews-lead { color: var(--muted); font-size: 17px; line-height: 1.7; max-width: 480px; justify-self: end; }
.reviews-track {
  display: flex;
  gap: 24px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding: 8px 4px 20px;
  outline: none;
}
.reviews-track::-webkit-scrollbar { display: none; }
.reviews-track:focus-visible { box-shadow: 0 0 0 2px var(--gold); border-radius: 22px; }
.review-card {
  flex: 0 0 clamp(300px, 30vw, 380px);
  scroll-snap-align: start;
  background: #FFFFFF;
  border: 1px solid #ECE9E2;
  border-radius: 22px;
  box-shadow: 0 24px 48px -30px rgba(2, 50, 38, .3);
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.review-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.stars { color: var(--gold); font-size: 18px; letter-spacing: 4px; }
.stars.is-empty { color: #D8CBAE; }
.review-date { font-size: 13px; color: #8A938F; white-space: nowrap; }
.review-text { font: 400 17px/1.7 var(--body); color: var(--ink); flex: 1; }
.review-card.is-placeholder .review-text,
.review-card.is-placeholder .review-date,
.review-card.is-placeholder .role,
.review-card.is-placeholder strong { color: #8A938F; font-style: italic; }
.review-meta { display: flex; align-items: center; gap: 14px; padding-top: 20px; border-top: 1px solid #ECE9E2; }
.avatar {
  flex: none;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--green);
  color: var(--gold);
  display: grid;
  place-items: center;
  font: 600 17px var(--display);
}
.review-meta strong { display: block; font: 600 16px/1.3 var(--display); color: var(--green); }
.review-meta .role { display: block; font-size: 13px; color: #8A938F; }
.reviews-ctrl { display: flex; align-items: center; justify-content: flex-end; gap: 12px; }
.reviews-count { font: 500 15px var(--body); color: #8C7444; letter-spacing: .08em; margin: 0 8px; }
.reviews .tour-btn { border-color: rgba(2, 50, 38, .35); color: var(--green); }
.reviews .tour-btn:hover:not(:disabled) { background: var(--green); color: var(--white); border-color: var(--green); }

/* Final call to action: photo under a deep green overlay */
.cta { position: relative; isolation: isolate; overflow: hidden; background: var(--green); color: var(--white); min-height: min(100vh, 760px); min-height: min(100dvh, 760px); display: flex; align-items: center; padding: clamp(96px, 12vw, 160px) 0; }
.cta-bg { position: absolute; inset: 0; z-index: -3; }
.cta-bg img { width: 100%; height: 100%; object-fit: cover; }
.cta-shade { position: absolute; inset: 0; z-index: -2; background: linear-gradient(90deg, rgba(2, 50, 38, .95) 0%, rgba(2, 50, 38, .84) 48%, rgba(2, 50, 38, .58) 100%); }
.cta-in { position: relative; max-width: 1200px; width: 100%; margin: 0 auto; padding: 0 var(--pad); display: grid; gap: 22px; justify-items: start; }
.cta .eyebrow { color: var(--gold-soft); }
.cta h2 { font: 600 clamp(44px, 6.2vw, 90px)/1.02 var(--display); letter-spacing: -.02em; color: var(--white); max-width: 15ch; }
.cta-gold { color: var(--gold-soft); }
.cta-lead { font-size: clamp(16px, 1.6vw, 19px); color: rgba(255, 255, 255, .9); max-width: 520px; }
.cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 60px;
  padding: 0 34px;
  margin-top: 8px;
  border-radius: 12px;
  background: var(--gold);
  color: var(--green);
  font: 700 16px var(--body);
  letter-spacing: .06em;
  text-decoration: none;
  transition: transform .25s ease, box-shadow .25s ease, background .25s ease;
}
.cta-btn:hover { transform: translateY(-2px); background: #BE9E66; box-shadow: 0 18px 36px -14px rgba(172, 141, 86, .75); }
.cta-btn:focus-visible { outline: 2px solid var(--white); outline-offset: 4px; }
.cta-line { font: 500 17px var(--body); color: var(--gold-soft); font-style: italic; }

@media (max-width: 860px) {
  .reviews-head { grid-template-columns: 1fr; }
  .reviews-lead { justify-self: start; }
  .review-card { flex-basis: min(82vw, 360px); }
}
@media (max-width: 560px) {
  .reviews-in { padding: 0 16px; }
  .review-card { padding: 26px; }
  .review-text { font-size: 16px; }
  .cta { min-height: auto; }
  .cta-in { padding: 0 16px; }
  .cta-btn { width: 100%; justify-content: center; padding: 0 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .cta-btn:hover { transform: none; }
}

/* Footer */
.ftr { background: var(--green); border-top: 1px solid rgba(172, 141, 86, .35); padding: 40px var(--pad); }
.ftr-in { max-width: 1160px; margin: 0 auto; display: grid; gap: 14px; justify-items: start; }
.ftr-logo { height: 56px; width: auto; }
.ftr p { color: rgba(255, 255, 255, .8); font-size: 15px; }
.socials { display: flex; flex-wrap: wrap; gap: 8px 22px; }
.socials a { color: rgba(255, 255, 255, .85); font-size: 15px; text-decoration: none; }
.socials a:hover { color: var(--gold); }
.copy { font-size: 13px; color: rgba(255, 255, 255, .6); margin-top: 8px; }

/* Tablet */
@media (max-width: 1024px) {
  .hdr-nav a { font-size: 14px; }
  .hdr-cta { padding: 10px 14px; }
}

/* Mobile: menu button, swipeable cards */
/* Menu button replaces the full nav below 1040px */
@media (max-width: 1040px) {
  .hdr-nav { display: none; }
  .hdr-menu { display: block; position: relative; }
  .hdr-menu summary {
    list-style: none;
    cursor: pointer;
    color: var(--white);
    font-size: 15px;
    font-weight: 600;
    border: 1px solid rgba(255, 255, 255, .45);
    padding: 10px 18px;
    border-radius: 10px;
    min-height: 44px;
    display: flex;
    align-items: center;
  }
  .hdr-menu summary::-webkit-details-marker { display: none; }
  .hdr-menu[open] .hdr-drop {
    display: grid;
    gap: 4px;
    position: absolute;
    right: 0;
    top: calc(100% + 12px);
    width: min(280px, calc(100vw - 2 * var(--pad)));
    background: var(--green);
    padding: 12px;
    border: 1px solid rgba(172, 141, 86, .5);
    border-radius: 14px;
    box-shadow: 0 16px 40px rgba(0, 0, 0, .35);
  }
  .hdr-drop a {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 0 14px;
    border-radius: 10px;
    color: var(--white);
    text-decoration: none;
    font-size: 16px;
  }
  .hdr-drop a:hover { background: rgba(255, 255, 255, .06); }
  .hdr-drop a:last-child { background: var(--gold); color: var(--green); font-weight: 600; justify-content: center; }
}

/* Offer card footer wraps on tablets so price and button never overflow */
@media (max-width: 1040px) {
  .dcard-foot { flex-wrap: wrap; }
  .book { flex: 1 1 auto; justify-content: space-between; }
}

@media (max-width: 860px) {
  .hdr-in { min-height: 72px; }
  .hdr-logo-img { height: auto; width: 170px; }

  .bar { grid-template-columns: 1fr 1fr; }
  .bar .btn { grid-column: 1 / -1; }

  .stage {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    gap: 16px;
    margin: 0 calc(var(--pad) * -1);
    padding: 0 var(--pad) 8px;
  }
  .stage::-webkit-scrollbar { display: none; }
  .dcard { flex: 0 0 min(82vw, 340px); scroll-snap-align: center; }
  .pair { grid-template-columns: 1fr; }

}

@media (max-width: 560px) {
  .hdr-logo-img { height: auto; width: 140px; }
  .hdr-in { padding-left: 16px; padding-right: 16px; gap: 12px; }
  .hero { min-height: auto; align-items: flex-end; }
  .hero-content { padding: 104px 16px 28px; }
  .eyebrow { font-size: 11px; letter-spacing: .1em; color: var(--gold-soft); text-shadow: 0 1px 8px rgba(0, 0, 0, .45); }
  .hero h1 { font-size: clamp(36px, 11vw, 46px); margin: 10px 0 12px; }
  .lead { font-size: 15px; line-height: 1.5; }
  .lead br { display: none; }
  .bar {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-top: 20px;
    padding: 12px;
    border-radius: 14px;
  }
  .field { gap: 4px; }
  .field label { font-size: 12px; }
  .field input,
  .field select { min-height: 44px; padding: 8px 10px; font-size: 15px; }
  .bar .btn { min-height: 46px; font-size: 15px; }
  .offer { padding: 64px 0; }
  .offer-in { padding: 0 16px; }
  .offer-head { margin-bottom: 36px; }
  .offer-head p:last-child { font-size: 16px; }
  .dcard h3 { font-size: 22px; }
  .dcard-info { padding: 14px 6px 6px; }
  .price { padding: 11px 18px; font-size: 15px; }
  .book { padding: 6px 6px 6px 18px; font-size: 14px; }
  .book-arrow { width: 30px; height: 30px; }
  .savings, .help { padding: 26px 22px; }
  .socials { gap: 8px 18px; }
}

@media (max-height: 520px) and (orientation: landscape) {
  .hero { min-height: 100dvh; }
  .hero-content { padding-top: 96px; padding-bottom: 20px; }
  .hero h1 { font-size: clamp(30px, 6vw, 48px); }
  .lead { font-size: 15px; }
  .bar { margin-top: 16px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}

/* Very narrow phones: keep the header on one line */
@media (max-width: 380px) {
  .hdr-logo-img { width: 96px; }
  .hdr-in { gap: 8px; }
  .hdr-right { gap: 6px; }
  .hdr-menu summary { padding: 10px 12px; }
  .snd { width: 40px; height: 40px; }
}

/* Hero eyebrow stays readable over the video */
.hero .eyebrow { color: var(--gold-soft); text-shadow: 0 1px 12px rgba(0, 0, 0, .55); }

/* New booking section (third homepage section): photo with headline */
.bk {
  padding: clamp(56px, 8vw, 110px) var(--pad);
  background: #fff;
}
.bk-wrap {
  max-width: 1200px;
  margin: 0 auto;
}
.bk-media {
  position: relative;
  min-height: clamp(460px, 58vw, 600px);
  border-radius: 28px;
  overflow: hidden;
  isolation: isolate;
  background: var(--green);
  display: flex;
  align-items: flex-end;
}
.bk-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 60%;
  z-index: -2;
}
.bk-shade {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(2, 50, 38, 0.35) 0%, rgba(2, 50, 38, 0.78) 100%);
}
.bk-copy {
  padding: clamp(28px, 5vw, 64px);
  max-width: 760px;
  color: #fff;
}
.bk-copy h2 {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(36px, 5.2vw, 68px);
  line-height: 1.02;
  letter-spacing: -0.01em;
  margin: 0 0 16px;
}
.bk-copy p {
  font-size: clamp(16px, 1.5vw, 19px);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.92);
  max-width: 560px;
  margin: 0 0 28px;
}
.bk-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
  padding: 0 28px;
  border-radius: 999px;
  background: var(--gold);
  color: var(--green);
  font-weight: 600;
  font-size: 15px;
  text-decoration: none;
  transition: background 0.2s ease;
}
.bk-cta:hover { background: #b8995f; }

@media (max-width: 560px) {
  .bk { padding-top: 44px; }
  .bk-media { min-height: 520px; border-radius: 22px; }
  .bk-copy { padding: 28px 22px; }
  .bk-cta { width: 100%; }
}
@media (max-width: 380px) {
  .bk-copy h2 { font-size: 34px; }
}
@media (prefers-reduced-motion: reduce) {
  .bk-cta { transition: none; }
}


/* ============ Contact Us page ============ */
.contact-page { background: #fff; }
.ct-wrap { max-width: 1200px; margin: 0 auto; padding: 0 var(--pad); }
.ct-eyebrow {
  font-size: 13px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--gold); margin: 0 0 14px;
}
.ct-head { margin-bottom: clamp(32px, 4vw, 48px); max-width: 680px; }
.ct-head h2, .ct-form-intro h2, .ct-find-copy h2 {
  font-family: var(--display); font-weight: 600; color: var(--green);
  font-size: clamp(30px, 3.6vw, 46px); line-height: 1.1; margin: 0 0 14px;
}
.ct-head p { color: var(--muted); font-size: 17px; line-height: 1.6; margin: 0; }
.ct-head-center { margin-left: auto; margin-right: auto; text-align: center; }

/* 1. Hero */
.ct-hero { padding: clamp(12px, 2vw, 24px) var(--pad) 0; }
.ct-hero-media {
  position: relative; max-width: 1200px; margin: 0 auto;
  min-height: clamp(520px, 64vw, 640px); border-radius: 28px; overflow: hidden;
  isolation: isolate; background: var(--green); display: flex; align-items: flex-end;
}
.ct-hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 55%; z-index: -2; }
.ct-hero-shade {
  position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(180deg, rgba(2, 50, 38, 0.3) 0%, rgba(2, 50, 38, 0.82) 100%);
}
.ct-hero-copy { padding: clamp(28px, 5vw, 64px); max-width: 760px; color: #fff; }
.ct-crumbs { font-size: 14px; color: rgba(255, 255, 255, 0.85); margin-bottom: 22px; display: flex; gap: 8px; }
.ct-crumbs a { color: #fff; text-decoration: none; }
.ct-crumbs a:hover { color: var(--gold-soft); }
.ct-hero h1 {
  font-family: var(--display); font-weight: 600; font-size: clamp(36px, 5.2vw, 66px);
  line-height: 1.04; letter-spacing: -0.01em; margin: 0 0 18px;
}
.ct-hero-copy p { font-size: clamp(16px, 1.5vw, 19px); line-height: 1.6; color: rgba(255, 255, 255, 0.92); max-width: 600px; margin: 0 0 28px; }

.ct-btn {
  display: inline-flex; align-items: center; justify-content: center; min-height: 52px;
  padding: 0 28px; border-radius: 999px; background: var(--gold); color: var(--green);
  font-weight: 600; font-size: 15px; text-decoration: none; transition: background 0.2s ease;
}
.ct-btn:hover { background: #b8995f; }
.ct-btn-dark { background: var(--green); color: #fff; }
.ct-btn-dark:hover { background: var(--green-2); }
.ct-btn:focus-visible, .ct-card:focus-visible, .ct-social-tile:focus-visible, .ct-submit:focus-visible {
  outline: 2px solid var(--gold); outline-offset: 3px;
}

/* 2. Contact channels */
.ct-channels { padding: clamp(64px, 8vw, 110px) 0; }
.ct-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.ct-card {
  display: flex; flex-direction: column; gap: 12px; padding: 30px 28px; border-radius: 22px;
  background: #fff; border: 1px solid var(--line); color: var(--ink); text-decoration: none;
  box-shadow: 0 1px 2px rgba(2, 50, 38, 0.04); transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.ct-card:hover { transform: translateY(-3px); box-shadow: 0 18px 40px rgba(2, 50, 38, 0.1); border-color: var(--gold-soft); }
.ct-icon {
  width: 48px; height: 48px; border-radius: 14px; display: grid; place-items: center;
  background: #f3efe6; color: var(--green);
}
.ct-icon svg { width: 22px; height: 22px; }
.ct-card h3 { font-family: var(--display); font-weight: 600; font-size: 21px; color: var(--green); margin: 6px 0 0; }
.ct-card p { color: var(--muted); font-size: 15px; line-height: 1.6; margin: 0; flex: 1; }
.ct-card-link { font-size: 14px; font-weight: 600; color: var(--green); }
.ct-card:hover .ct-card-link { color: var(--gold); }

/* 3. Form */
.ct-form-sec { padding: clamp(64px, 8vw, 110px) 0; background: #f7f5ef; }
.ct-form-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
.ct-form-intro p:not(.ct-eyebrow) { color: var(--muted); font-size: 17px; line-height: 1.6; margin: 0 0 14px; }
.ct-note { font-size: 14px !important; color: var(--green) !important; background: #fff; border-left: 3px solid var(--gold); padding: 12px 16px; border-radius: 10px; }
.ct-form {
  background: #fff; border-radius: 24px; padding: clamp(24px, 3vw, 40px);
  border: 1px solid var(--line); box-shadow: 0 20px 50px rgba(2, 50, 38, 0.06);
  display: grid; gap: 18px;
}
.ct-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.ct-field { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.ct-field label { font-size: 14px; font-weight: 600; color: var(--green); }
.ct-req { color: #8a1f1f; }
.ct-opt { color: var(--muted); font-weight: 500; }
.ct-field input, .ct-field select, .ct-field textarea {
  width: 100%; min-height: 52px; padding: 12px 16px; border: 1px solid var(--line); border-radius: 12px;
  background: #fff; font: inherit; font-size: 16px; color: var(--ink);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.ct-field select {
  appearance: none; -webkit-appearance: none; padding-right: 40px;
  background-image: linear-gradient(45deg, transparent 50%, var(--green) 50%), linear-gradient(135deg, var(--green) 50%, transparent 50%);
  background-position: calc(100% - 20px) 50%, calc(100% - 14px) 50%; background-size: 6px 6px; background-repeat: no-repeat;
}
.ct-field textarea { resize: vertical; min-height: 140px; }
.ct-field input:focus, .ct-field select:focus, .ct-field textarea:focus {
  outline: none; border-color: var(--gold); box-shadow: 0 0 0 4px rgba(172, 141, 86, 0.18);
}
.ct-field [aria-invalid="true"] { border-color: #8a1f1f; }
.ct-error { margin: 0; font-size: 13px; color: #8a1f1f; min-height: 0; }
.ct-error:empty { display: none; }
.ct-submit {
  min-height: 56px; border: 0; border-radius: 14px; background: var(--green); color: #fff;
  font: inherit; font-weight: 600; font-size: 16px; cursor: pointer; transition: background 0.2s ease;
}
.ct-submit:hover:not(:disabled) { background: var(--green-2); }
.ct-submit:disabled { opacity: 0.7; cursor: progress; }
.ct-status { margin: 0; font-size: 15px; line-height: 1.5; color: var(--green); min-height: 0; }
.ct-status:empty { display: none; }
.ct-status.is-error { color: #8a1f1f; }
.ct-status a { color: var(--green); font-weight: 600; }

/* 4. Location */
.ct-find { padding: clamp(64px, 8vw, 110px) 0; }
.ct-find-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px, 6vw, 88px); align-items: center; }
.ct-find-copy p:not(.ct-eyebrow) { color: var(--muted); font-size: 17px; line-height: 1.6; margin: 0 0 18px; }
.ct-address { color: var(--ink) !important; font-weight: 500; }
.ct-find-media iframe { display: block; width: 100%; height: 100%; min-height: 380px; border: 0; border-radius: 24px; box-shadow: 0 20px 50px rgba(2, 50, 38, 0.12); }
.ct-find-media { min-height: 380px; }

/* 5. Social */
.ct-social { padding: clamp(64px, 8vw, 110px) 0; background: var(--green); color: #fff; }
.ct-social .ct-eyebrow { color: var(--gold-soft); }
.ct-social h2 { color: #fff; font-family: var(--display); font-weight: 600; font-size: clamp(30px, 3.6vw, 46px); margin: 0 0 14px; }
.ct-social .ct-head p { color: rgba(255, 255, 255, 0.85); }
.ct-social-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; max-width: 760px; margin: 0 auto; }
.ct-social-tile {
  display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 28px 16px;
  border-radius: 20px; border: 1px solid rgba(226, 203, 160, 0.35); color: #fff; text-decoration: none;
  transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
}
.ct-social-tile:hover { transform: translateY(-3px); background: rgba(255, 255, 255, 0.06); border-color: var(--gold-soft); }
.ct-social-tile svg { width: 30px; height: 30px; }
.ct-social-tile span { font-size: 15px; font-weight: 600; }

/* Responsive */
@media (max-width: 1040px) {
  .ct-cards { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 860px) {
  .ct-form-grid, .ct-find-grid { grid-template-columns: 1fr; }
  .ct-find-media { order: -1; }
  .ct-hero-media { min-height: 560px; }
}
@media (max-width: 560px) {
  .ct-hero { padding-top: 12px; }
  .ct-hero-media { min-height: 580px; border-radius: 22px; }
  .ct-hero-copy { padding: 26px 22px; }
  .ct-btn { width: 100%; }
  .ct-cards { grid-template-columns: 1fr; gap: 14px; }
  .ct-card { padding: 24px 22px; }
  .ct-row { grid-template-columns: 1fr; }
  .ct-form { padding: 22px 18px; border-radius: 20px; }
  .ct-social-row { grid-template-columns: 1fr; }
  .ct-social-tile { flex-direction: row; justify-content: flex-start; padding: 20px 22px; }
}
@media (prefers-reduced-motion: reduce) {
  .ct-card, .ct-social-tile, .ct-btn, .ct-submit { transition: none; }
  .ct-card:hover, .ct-social-tile:hover { transform: none; }
}
