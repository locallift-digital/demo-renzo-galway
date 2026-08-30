import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const config = JSON.parse(await fs.readFile(path.join(root, 'site.json'), 'utf8'));
const escapeHtml = (value = '') => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#039;');
const esc = (value) => escapeHtml(value);

const cards = config.offerings.map((item, index) => `
  <article class="card">
    <span class="card-num">0${index + 1}</span>
    <div><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></div>
  </article>`).join('');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="description" content="An independent website concept created for ${esc(config.name)}.">
  <title>${esc(config.name)} — Website Concept</title>
  <style>
    :root{color-scheme:light;--ink:${esc(config.theme.ink)};--paper:${esc(config.theme.paper)};--accent:${esc(config.theme.accent)};--soft:${esc(config.theme.soft)};--deep:${esc(config.theme.deep)}}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}a{color:inherit}
    .topbar{display:flex;align-items:center;justify-content:space-between;padding:1.15rem clamp(1.2rem,5vw,5rem);border-bottom:1px solid color-mix(in srgb,var(--ink) 14%,transparent)}
    .brand{display:flex;align-items:center;gap:.75rem;font-family:Georgia,serif;font-size:1.1rem;font-weight:700}.mark{width:2.25rem;height:2.25rem;display:grid;place-items:center;border-radius:50%;background:var(--deep);color:var(--paper);font-family:Georgia,serif}
    .pill{padding:.72rem 1rem;border:1px solid currentColor;border-radius:999px;text-decoration:none;font-size:.78rem;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.primary{background:var(--deep);color:var(--paper);border-color:var(--deep)}
    .hero{min-height:72vh;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);align-items:center;gap:clamp(2rem,5vw,6rem);padding:clamp(3rem,8vw,7rem) clamp(1.2rem,7vw,7rem);position:relative;overflow:hidden}
    .hero:before{content:"";position:absolute;width:32rem;height:32rem;right:-14rem;top:-12rem;border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);border-radius:50%}.eyebrow{display:flex;align-items:center;gap:.65rem;color:var(--accent);font-size:.74rem;font-weight:800;text-transform:uppercase;letter-spacing:.16em}.eyebrow:before{content:"";width:2.4rem;height:2px;background:currentColor}
    h1{margin:1.2rem 0 1rem;max-width:10ch;font-family:Georgia,"Times New Roman",serif;font-size:clamp(3.4rem,8vw,7.8rem);line-height:.87;letter-spacing:-.055em}.intro{max-width:39rem;margin:0;font-size:clamp(1.05rem,2vw,1.35rem);line-height:1.58;color:color-mix(in srgb,var(--ink) 78%,transparent)}.hero-actions{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:2rem}
    .visual{position:relative;aspect-ratio:4/5;max-height:620px;border-radius:min(18vw,12rem) min(18vw,12rem) 1.8rem 1.8rem;background:linear-gradient(150deg,var(--soft),color-mix(in srgb,var(--accent) 55%,var(--paper)));box-shadow:0 2rem 5rem color-mix(in srgb,var(--deep) 20%,transparent);display:grid;place-items:center;overflow:hidden}.visual:before,.visual:after{content:"";position:absolute;border-radius:50%;border:1px solid color-mix(in srgb,var(--paper) 56%,transparent)}.visual:before{width:72%;aspect-ratio:1}.visual:after{width:48%;aspect-ratio:1}
    .monogram{position:relative;z-index:1;color:var(--paper);font:700 clamp(4rem,10vw,9rem)/1 Georgia,serif;text-shadow:0 .5rem 2rem color-mix(in srgb,var(--deep) 35%,transparent)}.ribbon{position:absolute;left:1.2rem;right:1.2rem;bottom:1.2rem;padding:1rem 1.25rem;border-radius:1rem;background:color-mix(in srgb,var(--paper) 88%,transparent);backdrop-filter:blur(10px);font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.09em}
    .section{padding:clamp(4rem,8vw,7rem) clamp(1.2rem,7vw,7rem)}.dark{background:var(--deep);color:var(--paper)}.section-head{display:grid;grid-template-columns:.8fr 1.2fr;gap:2rem;align-items:end;margin-bottom:2.3rem}h2{margin:0;max-width:12ch;font:700 clamp(2.4rem,5vw,4.6rem)/.98 Georgia,serif;letter-spacing:-.04em}.section-copy{margin:0;max-width:44rem;font-size:1rem;line-height:1.7;color:color-mix(in srgb,currentColor 72%,transparent)}
    .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}.card{min-height:13rem;padding:1.4rem;border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:1.25rem;display:flex;flex-direction:column;justify-content:space-between;background:color-mix(in srgb,var(--paper) 4%,transparent)}.card-num{font:.8rem/1 ui-monospace,SFMono-Regular,Consolas,monospace;opacity:.55}.card h3{margin:2rem 0 .4rem;font:700 1.55rem/1.05 Georgia,serif}.card p{margin:0;line-height:1.55;opacity:.74}
    .visit{display:grid;grid-template-columns:1fr 1fr;gap:clamp(2rem,7vw,8rem);align-items:center}.location-card{padding:clamp(1.5rem,4vw,3rem);border-radius:1.5rem;background:var(--soft);min-height:17rem;display:flex;flex-direction:column;justify-content:space-between}.location-card small{text-transform:uppercase;letter-spacing:.14em;font-weight:800;color:var(--accent)}.address{max-width:18ch;font:700 clamp(1.8rem,4vw,3rem)/1.07 Georgia,serif}.note{margin-top:1.2rem;padding:1rem 1.1rem;border-left:3px solid var(--accent);background:color-mix(in srgb,var(--soft) 40%,transparent);font-size:.86rem;line-height:1.5}
    footer{padding:1.3rem clamp(1.2rem,7vw,7rem);display:flex;justify-content:space-between;gap:1rem;border-top:1px solid color-mix(in srgb,var(--ink) 14%,transparent);font-size:.76rem;color:color-mix(in srgb,var(--ink) 62%,transparent)}
    @media(max-width:780px){.topbar .pill{display:none}.hero{min-height:auto;grid-template-columns:1fr;padding-top:3.5rem}h1{font-size:clamp(3.6rem,17vw,6rem)}.visual{width:min(100%,32rem);justify-self:center}.section-head,.visit{grid-template-columns:1fr}.cards{grid-template-columns:1fr}.card{min-height:10rem}footer{flex-direction:column}}
    @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
  </style>
</head>
<body>
  <header class="topbar"><div class="brand"><span class="mark">${esc(config.monogram.slice(0,1))}</span>${esc(config.name)}</div><a class="pill" href="#visit">Directions</a></header>
  <main>
    <section class="hero">
      <div><div class="eyebrow">${esc(config.label)}</div><h1>${esc(config.headline)}</h1><p class="intro">${esc(config.intro)}</p>
        <div class="hero-actions"><a class="pill primary" href="#menu">View menu</a><a class="pill" href="#contact">Contact details</a><a class="pill" href="#visit">Directions</a></div>
      </div>
      <div class="visual" role="img" aria-label="Decorative concept artwork for ${esc(config.name)}"><span class="monogram">${esc(config.monogram)}</span><div class="ribbon">Independent website concept · Mobile first</div></div>
    </section>
    <section class="section dark" id="menu"><div class="section-head"><h2>${esc(config.sectionHeadline)}</h2><p class="section-copy">${esc(config.sectionCopy)}</p></div><div class="cards">${cards}</div></section>
    <section class="section visit" id="visit"><div><div class="eyebrow">Visit</div><h2>Easy to find. Easy to remember.</h2><p class="section-copy" style="margin-top:1.4rem">${esc(config.visitCopy)}</p><div class="note">Concept preview only. This is not the official website of ${esc(config.name)} and cannot accept orders, payments, bookings, calls or messages.</div></div>
      <div class="location-card" id="contact"><small>Location</small><div class="address">${esc(config.address)}</div><span>Opening times and contact actions to be confirmed by the owner.</span></div>
    </section>
  </main>
  <footer><span>Independent concept prepared by LocalLift Digital</span><span>© 2026 · No real transactions enabled</span></footer>
</body>
</html>`;

await fs.rm(path.join(root, 'dist'), { recursive: true, force: true });
await fs.mkdir(path.join(root, 'dist'), { recursive: true });
await fs.writeFile(path.join(root, 'dist', 'index.html'), html, 'utf8');
await fs.writeFile(path.join(root, 'dist', '.nojekyll'), '', 'utf8');
console.log(`Built ${config.name} → dist/index.html`);
