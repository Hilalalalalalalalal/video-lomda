// A4 gold collage: "To Angie with Love from Rachel's family"
const fs = require('fs'); const path = require('path');
const ROOT = __dirname;
const html = `<!doctype html>
<html lang="en" dir="ltr"><head><meta charset="utf-8"><title>To Angie with Love</title>
<style>
@font-face{font-family:'Heebo';font-weight:300;src:url('fonts/Heebo-Light.ttf') format('truetype');}
@font-face{font-family:'Great Vibes';font-weight:400;src:url('fonts/GreatVibes.ttf') format('truetype');}
:root{--night:#120d08;--panel:#140f09;--gold:#c9a15c;--gold-l:#f0dba4;
 --foil:linear-gradient(135deg,#7d5f2a 0%,#e9cf8c 22%,#b8903f 45%,#f7e7b8 62%,#a07a35 82%,#6f5322 100%);
 --foil-text:linear-gradient(170deg,#fff3cf 0%,#e8c97f 38%,#c49a4a 62%,#f3dc9d 100%)}
*{box-sizing:border-box;margin:0;padding:0}
@page{size:210mm 297mm;margin:0}
html,body{width:210mm;height:297mm;background:var(--night)}
body{font-family:'Heebo',sans-serif;font-weight:300;color:var(--gold-l);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;width:210mm;height:297mm;overflow:hidden;isolation:isolate;padding:14mm 13mm 12mm;display:flex;flex-direction:column;
 background:radial-gradient(ellipse 60% 18% at 50% 0%,rgba(240,205,130,.16),transparent 72%),radial-gradient(ellipse 55% 12% at 50% 100%,rgba(240,205,130,.10),transparent 72%),var(--night)}
.page::before,.page::after{content:"";position:absolute;pointer-events:none;z-index:5}
.page::before{inset:4.2mm;border:.7mm solid transparent;border-image:var(--foil) 1}
.page::after{inset:6.6mm;border:.25mm solid rgba(201,161,92,.5)}
.stars{position:absolute;inset:0;z-index:-1;opacity:.5;background-image:
 radial-gradient(1.4px 1.4px at 9% 5%,#f1dfb9,transparent),radial-gradient(1px 1px at 24% 9%,#f1dfb9,transparent),radial-gradient(1.4px 1.4px at 86% 6%,#f1dfb9,transparent),
 radial-gradient(1px 1px at 74% 11%,#f1dfb9,transparent),radial-gradient(1px 1px at 5% 52%,#f1dfb9,transparent),radial-gradient(1.4px 1.4px at 95% 60%,#f1dfb9,transparent),
 radial-gradient(1px 1px at 12% 92%,#f1dfb9,transparent),radial-gradient(1px 1px at 88% 94%,#f1dfb9,transparent)}
.orn{display:flex;align-items:center;justify-content:center;gap:4mm;color:var(--gold)}
.orn i{display:block;height:.25mm;width:30mm;background:linear-gradient(90deg,transparent,var(--gold))}
.orn i:last-child{background:linear-gradient(270deg,transparent,var(--gold))}
.orn b{font-weight:300;font-size:4mm;line-height:1}
header{text-align:center;flex:none;padding:3mm 0 5mm}
h1{font-family:'Great Vibes',cursive;font-weight:400;font-size:27mm;line-height:1.05;margin-top:1mm;
 background:var(--foil-text);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 4mm rgba(201,161,92,.3))}
.love{font-size:6.2mm;letter-spacing:.55em;text-transform:uppercase;margin-top:-1mm;padding-left:.55em;
 background:var(--foil-text);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.grid{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr;gap:4.5mm}
.ph{background:var(--foil);padding:.9mm;box-shadow:0 3mm 8mm -3mm rgba(0,0,0,.85),0 0 6mm rgba(201,161,92,.12);min-height:0;display:flex}
.ph .in{flex:1;min-width:0;min-height:0;background:var(--panel);padding:2mm;display:flex}
.ph img{flex:1;min-width:0;min-height:0;width:100%;height:100%;object-fit:cover;display:block}
.p96{grid-column:1;grid-row:1 / 3}
.couch{grid-column:2;grid-row:1}.couch img{aspect-ratio:16/9;height:auto;flex:none}
.kiss{grid-column:2;grid-row:2}
.p96 img{object-position:50% 20%}.kiss img{object-position:40% 40%}
footer{flex:none;text-align:center;padding-top:5mm}
footer .from{font-family:'Great Vibes',cursive;font-size:11mm;line-height:1.1;
 background:var(--foil-text);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-top:2.5mm}
</style></head><body>
<div class="page"><div class="stars"></div>
<header>
  <div class="orn"><i></i><b>✦</b><i></i></div>
  <h1>To Angie</h1>
  <div class="love">with Love</div>
</header>
<main class="grid">
  <figure class="ph p96"><div class="in"><img src="angie/birthday96.jpg" alt=""></div></figure>
  <figure class="ph couch"><div class="in"><img src="angie/couch.jpg" alt=""></div></figure>
  <figure class="ph kiss"><div class="in"><img src="angie/kiss.jpg" alt=""></div></figure>
</main>
<footer>
  <div class="orn"><i></i><b>✦</b><i></i></div>
  <div class="from">from Rachel's family</div>
</footer>
</div></body></html>`;
fs.writeFileSync(path.join(ROOT, 'angie-A4.html'), html);
(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const url = 'file://' + path.join(ROOT, 'angie-A4.html');
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 300 / 96 });
  await p.goto(url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const m = await p.evaluate(() => { const g = e => e.getBoundingClientRect(); const q = s => document.querySelector(s);
    return { page: g(q('.page')).height, grid: [g(q('.grid')).top, g(q('.grid')).bottom], footer: g(q('footer')).top,
      sc: document.documentElement.scrollHeight, kiss: [g(q('.kiss')).width, g(q('.kiss')).height], c: [g(q('.couch')).width, g(q('.couch')).height] }; });
  console.log(JSON.stringify(m));
  await p.screenshot({ path: path.join(ROOT, 'angie-A4.png'), clip: { x: 0, y: 0, width: 794, height: 1123 } });
  await p.pdf({ path: path.join(ROOT, 'angie-A4.pdf'), width: '210mm', height: '297mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await b.close();
})();
