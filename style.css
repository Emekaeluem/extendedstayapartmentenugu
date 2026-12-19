:root {
  --green: #023226;
  --green-2: #0c4a3a;
  --gold: #AC8D56;
  --white: #FFFFFF;
  --ink: #15241F;
  --line: #DCE1DC;
  --display: 'Outfit', system-ui, sans-serif;
  --body: 'Manrope', system-ui, sans-serif;
  --pad: clamp(16px, 4vw, 40px);
  color-scheme: light;
}

* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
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
h1 {
  font-family: var(--display);
  font-weight: 600;
  line-height: 1.05;
  text-wrap: balance;
  margin: 0;
}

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
  gap: 24px;
  min-height: 80px;
  padding: 10px var(--pad);
}
.hdr-logo { display: flex; align-items: center; flex: none; }
.hdr-logo-img { height: 56px; width: auto; }
.hdr-nav { display: flex; align-items: center; gap: clamp(16px, 2.4vw, 28px); flex-wrap: wrap; justify-content: flex-end; }
.hdr-nav a {
  color: rgba(255, 255, 255, .88);
  text-decoration: none;
  font-size: 15px;
  white-space: nowrap;
}
.hdr-nav a:hover { color: var(--gold); }
.hdr-cta {
  background: var(--gold);
  color: var(--green) !important;
  font-weight: 600;
  padding: 12px 18px;
  border-radius: 10px;
}
.hdr-cta:hover { background: #b8995f; }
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
.lead {
  font-size: clamp(16px, 2vw, 19px);
  color: rgba(255, 255, 255, .88);
  max-width: 620px;
}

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
.field label { font-size: 13px; font-weight: 600; color: #55645E; }
.field input,
.field select {
  width: 100%;
  min-height: 48px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #F5F3EE;
  color: var(--ink);
  font: 500 16px var(--body); /* 16px stops iOS zooming on focus */
  -webkit-appearance: none;
  appearance: none;
}
.field input:focus,
.field select:focus { outline: 2px solid var(--gold); outline-offset: 1px; }
.bar .btn { min-height: 50px; width: 100%; }
.err {
  grid-column: 1 / -1;
  color: #8a1f1f;
  font-size: 14px;
  display: none;
}
.err.show { display: block; }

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

/* Mobile menu */
@media (max-width: 860px) {
  .hdr-in { min-height: 72px; }
  .hdr-logo-img { height: 46px; }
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
  .bar { grid-template-columns: 1fr 1fr; }
  .bar .btn { grid-column: 1 / -1; }
}

/* Phones */
@media (max-width: 520px) {
  .hdr-logo-img { height: 40px; }
  .hero-content { padding-top: 120px; }
  .bar { grid-template-columns: 1fr; gap: 10px; }
  .field label { font-size: 14px; }
}

/* Short landscape screens */
@media (max-height: 520px) and (orientation: landscape) {
  .hero { min-height: 100dvh; }
  .hero-content { padding-top: 96px; padding-bottom: 20px; }
  .hero h1 { font-size: clamp(30px, 6vw, 48px); }
  .lead { font-size: 15px; }
  .bar { margin-top: 16px; }
}

/* Sound toggle */
.sound-btn {
  position: absolute;
  right: var(--pad);
  top: calc(env(safe-area-inset-top) + 104px);
  z-index: 2;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, .6);
  background: rgba(2, 50, 38, .55);
  color: var(--white);
  font: 600 14px var(--body);
  cursor: pointer;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.sound-btn:hover { border-color: var(--gold); color: var(--gold); }
.sound-btn[aria-pressed="true"] { background: var(--gold); border-color: var(--gold); color: var(--green); }

/* Offer section */
.offer {
  background: var(--white);
  color: var(--ink);
  padding: clamp(64px, 9vw, 112px) 0;
}
.offer-in { max-width: 1160px; margin: 0 auto; padding: 0 var(--pad); }
.offer .eyebrow { font-size: 13px; letter-spacing: .14em; text-transform: uppercase; color: #8C7444; font-weight: 600; }
.offer-head { max-width: 680px; display: grid; gap: 14px; margin-bottom: clamp(36px, 5vw, 56px); }
.offer h2 { font: 600 clamp(30px, 4.5vw, 48px)/1.08 var(--display); text-wrap: balance; color: var(--green); margin: 0; }
.offer-head p:last-child { color: #55645E; font-size: 17px; }

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  align-items: stretch;
}
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
}
.card.best { border: 2px solid var(--gold); box-shadow: 0 22px 44px rgba(2, 50, 38, .14); }
.card-img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: #E4E9E5;
}
.badge {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 1;
  background: var(--gold);
  color: var(--green);
  font: 600 12px var(--body);
  letter-spacing: .08em;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;
}
.card-body { display: flex; flex-direction: column; gap: 12px; padding: 26px; flex: 1; }
.card-num { font: 600 13px var(--display); color: #8C7444; letter-spacing: .1em; }
.card h3 { font: 600 26px/1.1 var(--display); color: var(--green); margin: 0; }
.price { font: 600 32px/1.1 var(--display); color: var(--green); margin: 4px 0 0; }
.price span { font: 500 14px var(--body); color: #55645E; }
.card-text { color: #55645E; font-size: 15px; }
.perks { list-style: none; padding: 0; margin: 4px 0 8px; display: grid; gap: 10px; }
.perks li { position: relative; padding-left: 20px; font-size: 15px; }
.perks li::before { content: ""; position: absolute; left: 0; top: 9px; width: 8px; height: 8px; background: var(--gold); }
.card-btn { margin-top: auto; width: 100%; }
.btn.gold { background: var(--gold); color: var(--green); }
.btn.gold:hover { background: #b8995f; }

.savings {
  margin-top: clamp(40px, 6vw, 64px);
  background: var(--green);
  color: var(--white);
  border-radius: 18px;
  padding: clamp(28px, 4vw, 44px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}
.savings .eyebrow { color: var(--gold); }
.save-big { font: 600 clamp(30px, 4vw, 44px)/1.1 var(--display); margin: 8px 0; }
.save-big span { font: 500 16px var(--body); color: rgba(255, 255, 255, .78); }
.savings-note { color: rgba(255, 255, 255, .78); font-size: 15px; }

.help {
  margin-top: 24px;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: clamp(24px, 3vw, 36px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}
.help h3 { font: 600 22px/1.2 var(--display); color: var(--green); margin: 0 0 6px; }
.help p { color: #55645E; font-size: 15px; max-width: 560px; }

@media (max-width: 560px) {
  .sound-btn { top: calc(env(safe-area-inset-top) + 92px); min-height: 40px; font-size: 13px; }
  .card-body { padding: 22px; }
  .savings, .help { flex-direction: column; align-items: stretch; }
  .savings .btn, .help .btn { width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
