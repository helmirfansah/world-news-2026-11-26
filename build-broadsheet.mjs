// Builds broadsheet.html (1024x1024) for Thursday 26 November 2026.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BRIEFS,
  KEY_NUMBERS,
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

const keyNumsHtml = KEY_NUMBERS.map(
  (k) => `<div class="kn-cell"><span class="kn-v">${k.num}</span><span class="kn-l">${k.label}</span></div>`,
).join('');

const timelineHtml = TIMELINE.map(
  (t) => `<div class="tl-row"><strong>${t.utc} UTC</strong> ${t.text}</div>`,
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
    font-size: 9px;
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
    font-size: 46px;
    line-height: 1.0;
    font-weight: 900;
    letter-spacing: -0.01em;
    color: #141f2c;
  }
  .masthead h1 span { color: #b33228; }
  .subdeck {
    font-family: Georgia, serif;
    font-style: italic;
    font-size: 11.5px;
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
    font-size: 7.8px;
    font-weight: 800;
    text-align: center;
    padding: 2.5px 2px;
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
    height: 96px;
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
    font-size: 15.5px;
    line-height: 1.12;
    font-weight: 800;
    color: #111b24;
    margin-top: 3px;
  }
  .lead-p {
    font-size: 9.2px;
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
    margin-top: 7px;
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
  .kn-band {
    background: #172738;
    color: #f5f1e8;
    padding: 6px 10px;
    margin-top: 7px;
    display: grid;
    grid-template-columns: 74px repeat(4, 1fr);
    gap: 10px;
    align-items: center;
  }
  .kn-tag {
    font-size: 8px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #f3c442;
    line-height: 1.2;
  }
  .kn-cell { display: flex; flex-direction: column; border-left: 1px solid #30475e; padding-left: 8px; }
  .kn-v { font-family: Georgia, serif; font-size: 16px; font-weight: 900; color: #ffffff; line-height: 1.05; }
  .kn-l { font-size: 7.6px; color: #c4d3e0; line-height: 1.18; margin-top: 1px; }
  .bottom-grid {
    display: grid;
    grid-template-columns: 306px 1fr;
    gap: 10px;
    margin-top: 7px;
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
  .tl-box {
    margin-top: 4px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
    font-size: 7.4px;
    color: #273440;
  }
  .tl-row strong { color: #b33228; font-family: Consolas, monospace; }
  .date-box {
    margin-top: 5px;
    border: 1.2px solid #b33228;
    background: #fcf4f2;
    padding: 4px 6px;
    font-size: 7.3px;
    line-height: 1.26;
    color: #2c2020;
  }
  .date-box strong { color: #a3251b; }
  .briefs-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3px 10px;
  }
  .brief-item {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    font-size: 8.05px;
    line-height: 1.24;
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
      <span>${totalStories} VERIFIED STORIES · 9 REGIONS · 16 FIELDS · THURSDAY 26 NOVEMBER 2026</span>
    </div>

    <header class="masthead">
      <h1>Thursday <span>26 November 2026</span></h1>
      <div class="subdeck">A nor’easter delays Macy’s 100th parade, EU leaders meet on budget &amp; Ukraine aid, and Bank of Korea hikes to 3.25%</div>
    </header>

    <div class="reg-bar">${regionSegs}</div>

    <section class="lead-grid">${leadsHtml}</section>

    <section class="sec-grid">${secHtml}</section>

    <section class="kn-band">
      <div class="kn-tag">BY THE<br/>NUMBERS</div>
      ${keyNumsHtml}
    </section>

    <section class="bottom-grid">
      <div>
        <div class="sec-hdr">WHERE IT HAPPENED <span>pins = stories 1–13</span></div>
        ${getWorldMapSvg([...LEAD_STORIES, ...SECONDARY_STORIES], regionColorMap)}
        <div class="tl-box">${timelineHtml}</div>
        <div class="date-box">
          <strong>DATE CHECK — LEFT OUT (NOT 26 NOV):</strong> Cairo tanker fire (25 Nov) · US 301 tariff plan (25 Nov) · Shenzhou-24 docking (25 Nov) · Bangladesh wage rise (25 Nov) · Huawei verdict (24 Nov) · Nvidia surge (23 Nov).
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

    <footer class="footer-bar">
      <span>CONFIRMED = 2+ outlets · OFFICIAL = government/institution · REPORTED = named outlet · ONGOING = unfolding today · All scenes &amp; map are original SVG drawings</span>
      <span>Sources: AP, Reuters, BBC, EU Council, Bank of Korea, NATO, FIDE, PIB, ASTMH · 26 Nov 2026</span>
    </footer>
  </div>
</body>
</html>`;

writeFileSync(join(here, 'broadsheet.html'), html, 'utf8');
console.log(`Built broadsheet.html (${html.length} bytes, ${totalStories} stories)`);
