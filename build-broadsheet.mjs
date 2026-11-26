// Builds broadsheet.html (1024x1024) for Thursday 26 November 2026 — Round 2 Rank 1-10 polish.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BRIEFS,
  LEAD_STORIES,
  REGIONS,
  SECONDARY_STORIES,
  TIMELINE,
} from './stories.mjs';
import { getLeadSvg, getMiniSvg, getWorldMapSvg } from './illustrations.mjs';

const here = fileURLToPath(new URL('.', import.meta.url));
const regionColorMap = Object.fromEntries(REGIONS.map((r) => [r.id, r.color]));
const totalStories = LEAD_STORIES.length + SECONDARY_STORIES.length + BRIEFS.length;

function badgeClass(b) {
  if (b === 'OFFICIAL') return 'b-off';
  if (b === 'CONFIRMED') return 'b-con';
  if (b === 'ONGOING') return 'b-ong';
  if (b === 'CLAIM') return 'b-clm';
  return 'b-rep';
}

const regionSegs = REGIONS.map(
  (r) => `<div class="reg-seg" style="flex:${r.count};background:${r.color}">${r.label} ${r.count}</div>`,
).join('');

const leadsHtml = LEAD_STORIES.map(
  (s) => `<article class="lead-card">
    <div class="lead-art">
      ${getLeadSvg(s.svgKey)}
      <span class="pin-lg" style="background:${regionColorMap[s.region]}">${s.num}</span>
    </div>
    <div class="lead-body-wrap">
      <div class="meta-row">
        <span class="place" style="color:${regionColorMap[s.region]}">${s.place}</span>
        <span class="ep ${badgeClass(s.badge)}">${s.badge}</span>
      </div>
      <h2 class="lead-hl">${s.headline}</h2>
      <p class="lead-p">${s.body}</p>
      <div class="src-line">Source: ${s.source}</div>
    </div>
  </article>`,
).join('');

const secHtml = SECONDARY_STORIES.map(
  (s) => `<article class="sec-card">
    <div class="sec-art">
      ${getMiniSvg(s.svgKey)}
      <span class="pin-sm" style="background:${regionColorMap[s.region]}">${s.num}</span>
    </div>
    <div class="sec-body-wrap">
      <div class="meta-row">
        <span class="place-sm" style="color:${regionColorMap[s.region]}">${s.place}</span>
        <span class="ep-sm ${badgeClass(s.badge)}">${s.badge}</span>
      </div>
      <h3 class="sec-hl">${s.headline}</h3>
      <p class="sec-p">${s.body}</p>
      <div class="src-sm">${s.source}</div>
    </div>
  </article>`,
).join('');

const timelineHtml = TIMELINE.map(
  (t) => `<div class="tl-item"><strong>${t.utc} UTC</strong> ${t.text}</div>`,
).join('');

const half = Math.ceil(BRIEFS.length / 2);
const colA = BRIEFS.slice(0, half);
const colB = BRIEFS.slice(half);

function renderBriefs(list) {
  return list
    .map(
      (b) => `<div class="brief-item">
        <span class="b-dot" style="background:${regionColorMap[b.region]}">${b.num}</span>
        <span class="b-txt"><strong>${b.city}</strong> — ${b.text}</span>
      </div>`,
    )
    .join('');
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #f5f1e8;
    color: #151e28;
    font-family: "Segoe UI", Arial, sans-serif;
  }
  .sheet {
    width: 1024px;
    height: 1024px;
    padding: 0 12px 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .top-strip {
    margin: 0 -12px;
    background: #141f2c;
    color: #f5f1e8;
    padding: 4px 14px;
    display: flex;
    justify-content: space-between;
    font-size: 9.2px;
    font-weight: 800;
    letter-spacing: 0.08em;
  }
  .masthead {
    text-align: center;
    padding: 4px 0 3px;
    border-bottom: 2px solid #141f2c;
  }
  .masthead h1 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 47px;
    line-height: 1.0;
    font-weight: 900;
    letter-spacing: -0.01em;
    color: #141f2c;
  }
  .masthead h1 span { color: #b33228; }
  .subdeck {
    font-family: Georgia, serif;
    font-style: italic;
    font-size: 11.8px;
    color: #364452;
    margin-top: 2px;
  }
  .reg-bar {
    display: flex;
    gap: 2px;
    margin-top: 4px;
  }
  .reg-seg {
    color: #ffffff;
    font-size: 7.5px;
    font-weight: 800;
    text-align: center;
    padding: 2.5px 4px;
    min-width: 52px;
    white-space: nowrap;
    overflow: hidden;
  }
  .lead-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 6px;
  }
  .lead-card {
    background: #fffdf8;
    border: 1px solid #cfc5b4;
    display: flex;
    flex-direction: column;
  }
  .lead-art {
    position: relative;
    height: 98px;
    overflow: hidden;
    border-bottom: 1px solid #cfc5b4;
  }
  .pin-lg {
    position: absolute;
    left: 6px;
    bottom: 5px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    color: #fff;
    font-size: 10.5px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1.5px solid #fff;
  }
  .lead-body-wrap { padding: 6px 8px 6px; }
  .meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 4px;
  }
  .place { font-size: 8px; font-weight: 800; letter-spacing: 0.04em; }
  .ep, .ep-sm {
    font-size: 7px;
    font-weight: 800;
    padding: 1px 4px;
    border-radius: 2px;
    letter-spacing: 0.04em;
    color: #fff;
  }
  .ep-sm { font-size: 6.4px; padding: 0.5px 3.5px; }
  .b-off { background: #1f4e78; }
  .b-con { background: #1f6b49; }
  .b-rep { background: #5a466e; }
  .b-ong { background: #b37a1c; }
  .b-clm { background: #b33228; }
  .lead-hl {
    font-family: Georgia, serif;
    font-size: 15.6px;
    line-height: 1.12;
    font-weight: 800;
    color: #111b24;
    margin-top: 3px;
  }
  .lead-p {
    font-size: 9.3px;
    line-height: 1.28;
    color: #2c3844;
    margin-top: 4px;
  }
  .src-line {
    margin-top: 4px;
    font-size: 7.8px;
    font-weight: 700;
    color: #62707d;
  }
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 7px;
    margin-top: 6px;
  }
  .sec-card {
    background: #fffdf8;
    border: 1px solid #d4cbb9;
    display: flex;
    flex-direction: column;
  }
  .sec-art {
    position: relative;
    height: 60px;
    overflow: hidden;
    border-bottom: 1px solid #d4cbb9;
  }
  .pin-sm {
    position: absolute;
    left: 4px;
    bottom: 4px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    color: #fff;
    font-size: 8.5px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #fff;
  }
  .sec-body-wrap { padding: 4px 6px 5px; }
  .place-sm { font-size: 6.8px; font-weight: 800; letter-spacing: 0.03em; white-space: nowrap; overflow: hidden; }
  .sec-hl {
    font-family: Georgia, serif;
    font-size: 11px;
    line-height: 1.13;
    font-weight: 800;
    color: #111b24;
    margin-top: 2px;
  }
  .sec-p {
    font-size: 8px;
    line-height: 1.22;
    color: #323f4c;
    margin-top: 2px;
  }
  .src-sm {
    margin-top: 3px;
    font-size: 7px;
    font-weight: 700;
    color: #697785;
  }
  .tl-strip {
    background: #172738;
    color: #f5f1e8;
    padding: 5px 10px;
    margin-top: 6px;
    display: grid;
    grid-template-columns: 82px repeat(3, 1fr);
    gap: 3px 10px;
    align-items: center;
  }
  .tl-title {
    grid-row: span 2;
    font-size: 8.2px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #f3c442;
    line-height: 1.2;
    border-right: 1px solid #354d66;
    padding-right: 6px;
  }
  .tl-item { font-size: 7.9px; color: #dde7f0; white-space: nowrap; overflow: hidden; }
  .tl-item strong { color: #79c4eb; font-family: Consolas, monospace; margin-right: 3px; }
  .bottom-grid {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 10px;
    margin-top: 6px;
    align-items: start;
  }
  .sec-hdr {
    font-size: 8.5px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #141f2c;
    border-bottom: 1.5px solid #141f2c;
    padding-bottom: 2px;
    margin-bottom: 4px;
    display: flex;
    justify-content: space-between;
  }
  .sec-hdr span { color: #5b6978; font-weight: 600; letter-spacing: 0; }
  .briefs-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.5px 10px;
  }
  .brief-item {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    font-size: 7.95px;
    line-height: 1.23;
  }
  .b-dot {
    flex: 0 0 15px;
    height: 14px;
    border-radius: 50%;
    color: #fff;
    font-size: 7.2px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: 0.5px;
  }
  .b-txt { color: #1f2b36; }
  .b-txt strong { color: #111b24; }
  .date-audit {
    margin-top: 6px;
    border: 1.4px solid #b33228;
    background: #fcf4f2;
    padding: 5px 8px;
  }
  .da-hdr {
    font-size: 8.2px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #a3251b;
    margin-bottom: 2px;
  }
  .da-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1px 16px;
    font-size: 7.6px;
    color: #362424;
    line-height: 1.28;
  }
  .footer-bar {
    margin-top: 4px;
    border-top: 1px solid #c9bfab;
    padding-top: 3px;
    display: flex;
    justify-content: space-between;
    font-size: 7px;
    color: #556270;
  }
</style>
</head>
<body>
  <div class="sheet">
    <div class="top-strip">
      <span>THE WORLD IN ONE DAY</span>
      <span>${totalStories} VERIFIED STORIES · 9 REGIONS · 16 FIELDS · EVERY STORY FROM THURSDAY 26 NOVEMBER 2026</span>
    </div>

    <header class="masthead">
      <h1>Thursday <span>26 November 2026</span></h1>
      <div class="subdeck">A nor’easter delays Macy’s 100th parade, EU leaders clash on €45B Ukraine aid, and Bank of Korea hikes to 3.25%</div>
    </header>

    <div class="reg-bar">${regionSegs}</div>

    <section class="lead-grid">${leadsHtml}</section>

    <section class="sec-grid">${secHtml}</section>

    <section class="tl-strip">
      <div class="tl-title">THE DAY<br/>IN UTC</div>
      ${timelineHtml}
    </section>

    <section class="bottom-grid">
      <div>
        <div class="sec-hdr">WHERE IT HAPPENED <span>pins = stories 1–13</span></div>
        ${getWorldMapSvg([...LEAD_STORIES, ...SECONDARY_STORIES], regionColorMap)}
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:6px;">
          <div style="background:#fffdf8;border:1px solid #cfc5b4;padding:4px 6px;text-align:center;">
            <div style="font-family:Georgia,serif;font-size:15px;font-weight:900;color:#b33228;line-height:1;">100th</div>
            <div style="font-size:7px;color:#4a5866;margin-top:2px;line-height:1.15;">Macy’s first weather delay</div>
          </div>
          <div style="background:#fffdf8;border:1px solid #cfc5b4;padding:4px 6px;text-align:center;">
            <div style="font-family:Georgia,serif;font-size:15px;font-weight:900;color:#1b6c75;line-height:1;">3.25%</div>
            <div style="font-size:7px;color:#4a5866;margin-top:2px;line-height:1.15;">Bank of Korea 2-yr high</div>
          </div>
          <div style="background:#fffdf8;border:1px solid #cfc5b4;padding:4px 6px;text-align:center;">
            <div style="font-family:Georgia,serif;font-size:15px;font-weight:900;color:#1f4e78;line-height:1;">€45B</div>
            <div style="font-size:7px;color:#4a5866;margin-top:2px;line-height:1.15;">EU loan debate for Kyiv</div>
          </div>
        </div>
        <div style="margin-top:5px;font-size:7.2px;color:#4b5966;line-height:1.3;">
          <strong>Key regions:</strong> Americas (7) · Europe (8) · Middle East (6) · Asia (9) · Africa (3) · Oceania (1) · Global (2)
        </div>
      </div>

      <div>
        <div class="sec-hdr">ALSO ON THURSDAY 26 NOVEMBER <span>stories 14–${totalStories}</span></div>
        <div class="briefs-grid">
          <div>${renderBriefs(colA)}</div>
          <div>${renderBriefs(colB)}</div>
        </div>
      </div>
    </section>

    <section class="date-audit">
      <div class="da-hdr">DATE CHECK — LEFT OUT (NOT THURSDAY 26 NOVEMBER)</div>
      <div class="da-cols">
        <div>✗ US Section 301 tariffs on 14 economies — announced 25 Nov</div>
        <div>✗ Cairo ring road fuel tanker fire (31 dead) — 25 Nov</div>
        <div>✗ Pakistan’s first astronaut docks at Tiangong — 25 Nov</div>
        <div>✗ UK Ofgem +26% energy cap &amp; Bangladesh +36% wage — 25 Nov</div>
        <div>✗ Huawei 10/12 US conviction &amp; Riyadh tower strike — 24 Nov</div>
        <div>✗ Nvidia Jensen Huang surge (23 Nov) &amp; COP31 end (22 Nov)</div>
      </div>
    </section>

    <footer class="footer-bar">
      <span>CONFIRMED = 2+ outlets · OFFICIAL = government/institution · REPORTED = named outlet · CLAIM = one side’s account · ONGOING = today · All scenes &amp; map are original SVG drawings</span>
      <span>Sources: AP, Reuters, Guardian, EU Council, BOK, NATO, FIDE, PIB, ASTMH · 26 Nov 2026</span>
    </footer>
  </div>
</body>
</html>`;

writeFileSync(join(here, 'broadsheet.html'), html, 'utf8');
console.log(`Built Round 2 broadsheet.html (${html.length} bytes, ${totalStories} stories)`);
