// Original editorial SVG illustrations and detailed world map for Thursday 26 November 2026.

export function getLeadSvg(key) {
  if (key === 'macys') {
    return `<svg viewBox="0 0 320 96" width="100%" height="96" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="96" fill="#23374d"/>
      <!-- Diagonal rain & wind streaks -->
      <g stroke="#7fa6c7" stroke-width="1.4" opacity="0.55">
        <line x1="20" y1="6" x2="6" y2="34"/><line x1="56" y1="8" x2="42" y2="36"/>
        <line x1="94" y1="4" x2="80" y2="32"/><line x1="244" y1="8" x2="230" y2="36"/>
        <line x1="286" y1="6" x2="272" y2="34"/><line x1="312" y1="12" x2="298" y2="40"/>
      </g>
      <!-- Manhattan skyline silhouette -->
      <rect x="0" y="64" width="320" height="32" fill="#14202e"/>
      <rect x="18" y="48" width="26" height="48" fill="#182738"/>
      <rect x="52" y="38" width="20" height="58" fill="#1a2c40"/>
      <rect x="242" y="34" width="24" height="62" fill="#182738"/>
      <rect x="272" y="46" width="30" height="50" fill="#1a2c40"/>
      <!-- Lit skyscraper windows -->
      <g fill="#f2c45a" opacity="0.8">
        <rect x="24" y="54" width="4" height="4"/><rect x="33" y="54" width="4" height="4"/>
        <rect x="24" y="64" width="4" height="4"/><rect x="248" y="44" width="4" height="4"/>
        <rect x="256" y="54" width="4" height="4"/><rect x="280" y="56" width="4" height="4"/>
      </g>
      <!-- Tilted red/cream parade balloon battered by wind -->
      <g transform="rotate(-14 156 38)">
        <ellipse cx="156" cy="36" rx="44" ry="22" fill="#d94532" stroke="#f6f2e8" stroke-width="2"/>
        <ellipse cx="144" cy="30" rx="14" ry="7" fill="#f6f2e8" opacity="0.35"/>
        <circle cx="138" cy="34" r="3" fill="#14202e"/><circle cx="166" cy="34" r="3" fill="#14202e"/>
      </g>
      <line x1="138" y1="56" x2="128" y2="86" stroke="#d5dde6" stroke-width="1.3"/>
      <line x1="172" y1="54" x2="184" y2="86" stroke="#d5dde6" stroke-width="1.3"/>
      <!-- 100th badge + banner -->
      <rect x="10" y="10" width="44" height="18" rx="2" fill="#d99b26"/>
      <text x="32" y="22" text-anchor="middle" fill="#14202e" font-family="Segoe UI,sans-serif" font-size="9.5" font-weight="900">100TH</text>
      <rect x="192" y="70" width="120" height="18" rx="2" fill="#b33228"/>
      <text x="252" y="82" text-anchor="middle" fill="#ffffff" font-family="Segoe UI,sans-serif" font-size="8.2" font-weight="800">MOVED TO SAT 28 NOV</text>
    </svg>`;
  }

  if (key === 'eusummit') {
    return `<svg viewBox="0 0 320 96" width="100%" height="96" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="96" fill="#1b4372"/>
      <!-- Ring of 12 EU gold stars -->
      <g fill="#f3c442">
        <circle cx="160" cy="14" r="3.2"/><circle cx="182" cy="20" r="3.2"/>
        <circle cx="198" cy="36" r="3.2"/><circle cx="204" cy="56" r="3.2"/>
        <circle cx="198" cy="76" r="3.2"/><circle cx="182" cy="88" r="2.8"/>
        <circle cx="138" cy="20" r="3.2"/><circle cx="122" cy="36" r="3.2"/>
        <circle cx="116" cy="56" r="3.2"/><circle cx="122" cy="76" r="3.2"/>
        <circle cx="138" cy="88" r="2.8"/>
      </g>
      <!-- Summit table -->
      <ellipse cx="160" cy="54" rx="48" ry="20" fill="#e8d8b7" stroke="#f3c442" stroke-width="2"/>
      <text x="160" y="51" text-anchor="middle" fill="#1b4372" font-family="Segoe UI,sans-serif" font-size="11" font-weight="900">EU 27</text>
      <text x="160" y="63" text-anchor="middle" fill="#54442a" font-family="Segoe UI,sans-serif" font-size="7.5" font-weight="800">2028–34 BUDGET</text>
      <!-- Ukraine accent ribbon -->
      <rect x="228" y="30" width="76" height="16" fill="#0057b7"/>
      <rect x="228" y="46" width="76" height="16" fill="#ffd700"/>
      <text x="266" y="41" text-anchor="middle" fill="#ffffff" font-family="Segoe UI,sans-serif" font-size="7.5" font-weight="800">UKRAINE</text>
      <text x="266" y="57" text-anchor="middle" fill="#14202e" font-family="Segoe UI,sans-serif" font-size="7.5" font-weight="800">2027 AID</text>
    </svg>`;
  }

  return `<svg viewBox="0 0 320 96" width="100%" height="96" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="96" fill="#152636"/>
    <!-- Central bank columns left -->
    <polygon points="18,32 108,32 63,12" fill="#d9d2c3"/>
    <rect x="26" y="32" width="11" height="44" fill="#c7bfb0"/>
    <rect x="48" y="32" width="11" height="44" fill="#c7bfb0"/>
    <rect x="70" y="32" width="11" height="44" fill="#c7bfb0"/>
    <rect x="92" y="32" width="11" height="44" fill="#c7bfb0"/>
    <rect x="16" y="76" width="94" height="8" fill="#a89f8f"/>
    <text x="63" y="29" text-anchor="middle" fill="#152636" font-family="Segoe UI,sans-serif" font-size="9" font-weight="900">BOK</text>
    <!-- Rate hike stepped bars & arrow -->
    <rect x="136" y="62" width="26" height="22" fill="#3a688c"/>
    <rect x="168" y="50" width="26" height="34" fill="#3a688c"/>
    <rect x="200" y="34" width="28" height="50" fill="#259c6b"/>
    <path d="M138 56 L176 44 L214 22" fill="none" stroke="#f3c442" stroke-width="3.2"/>
    <polygon points="214,22 204,23 211,31" fill="#f3c442"/>
    <!-- Big rate callout -->
    <rect x="236" y="16" width="74" height="64" rx="3" fill="#0d1822" stroke="#259c6b" stroke-width="1.5"/>
    <text x="273" y="33" text-anchor="middle" fill="#8bb5d4" font-family="Segoe UI,sans-serif" font-size="7.5" font-weight="700">BASE RATE</text>
    <text x="273" y="54" text-anchor="middle" fill="#5ce08d" font-family="Consolas,monospace" font-size="18" font-weight="900">3.25%</text>
    <text x="273" y="70" text-anchor="middle" fill="#f3c442" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800">+25 BPS HIKE</text>
  </svg>`;
}

export function getMiniSvg(key) {
  const scenes = {
    bangkok: `<rect width="190" height="60" fill="#e6d9c7"/>
      <rect y="44" width="190" height="16" fill="#4f545c"/>
      <rect x="24" y="26" width="34" height="18" fill="#c7bfb0" stroke="#3c424a" stroke-width="1.2"/>
      <rect x="66" y="22" width="38" height="22" fill="#b8b0a0" stroke="#3c424a" stroke-width="1.2"/>
      <path d="M74 22 Q88 2 104 14 Q118 0 132 24 Z" fill="#e05a2b"/>
      <path d="M80 14 Q102 -2 130 8 Q154 2 174 14" fill="none" stroke="#2f3238" stroke-width="8" opacity="0.72"/>`,
    nato: `<rect width="190" height="60" fill="#1d3c63"/>
      <circle cx="95" cy="30" r="20" fill="none" stroke="#ffffff" stroke-width="1.5"/>
      <polygon points="95,8 99,26 117,30 99,34 95,52 91,34 73,30 91,26" fill="#ffffff"/>
      <text x="32" y="34" text-anchor="middle" fill="#f3c442" font-family="Segoe UI,sans-serif" font-size="10" font-weight="900">US</text>
      <text x="158" y="34" text-anchor="middle" fill="#89c4f4" font-family="Segoe UI,sans-serif" font-size="10" font-weight="900">NATO</text>`,
    india: `<rect width="190" height="60" fill="#f4ebdc"/>
      <rect x="24" y="12" width="60" height="12" fill="#f08222"/>
      <rect x="24" y="24" width="60" height="12" fill="#ffffff"/>
      <rect x="24" y="36" width="60" height="12" fill="#1f8042"/>
      <circle cx="54" cy="30" r="4.5" fill="none" stroke="#1b3a82" stroke-width="1.2"/>
      <rect x="118" y="26" width="16" height="24" fill="#d9cbb3"/>
      <path d="M126 10 Q133 18 126 26 Q119 18 126 10 Z" fill="#f2a93b"/>
      <text x="160" y="34" text-anchor="middle" fill="#5c4632" font-family="Segoe UI,sans-serif" font-size="9.5" font-weight="900">26/11</text>`,
    chess: `<rect width="190" height="60" fill="#2c3e32"/>
      <g transform="translate(14,8)">
        <rect width="44" height="44" fill="#f0e4cd"/>
        <rect x="0" y="0" width="11" height="11" fill="#4f6b57"/><rect x="22" y="0" width="11" height="11" fill="#4f6b57"/>
        <rect x="11" y="11" width="11" height="11" fill="#4f6b57"/><rect x="33" y="11" width="11" height="11" fill="#4f6b57"/>
        <rect x="0" y="22" width="11" height="11" fill="#4f6b57"/><rect x="22" y="22" width="11" height="11" fill="#4f6b57"/>
        <rect x="11" y="33" width="11" height="11" fill="#4f6b57"/><rect x="33" y="33" width="11" height="11" fill="#4f6b57"/>
      </g>
      <rect x="70" y="12" width="106" height="36" rx="3" fill="#18241c" stroke="#85a68e" stroke-width="1"/>
      <text x="123" y="27" text-anchor="middle" fill="#f3c442" font-family="Segoe UI,sans-serif" font-size="9" font-weight="900">GAME 3 · GENEVA</text>
      <text x="123" y="41" text-anchor="middle" fill="#ffffff" font-family="Consolas,monospace" font-size="10.5" font-weight="800">1 – 1 TIED</text>`,
    virgin: `<rect width="190" height="60" fill="#dce7f0"/>
      <rect y="44" width="190" height="16" fill="#55606b"/>
      <path d="M26 32 L134 32 L152 24 L156 32 L144 38 L26 38 Z" fill="#ffffff" stroke="#b33228" stroke-width="1.5"/>
      <polygon points="134,32 148,14 156,14 148,32" fill="#b33228"/>
      <rect x="20" y="10" width="66" height="15" rx="2" fill="#b33228"/>
      <text x="53" y="20.5" text-anchor="middle" fill="#fff" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800">4 AIRPORTS</text>`,
    gaza: `<rect width="190" height="60" fill="#3b3634"/>
      <rect x="16" y="32" width="32" height="28" fill="#6e655f"/>
      <rect x="54" y="24" width="28" height="36" fill="#59524d"/>
      <rect x="126" y="28" width="40" height="32" fill="#6e655f"/>
      <path d="M90 60 L102 22 L114 60 Z" fill="#d96b38" opacity="0.85"/>
      <circle cx="102" cy="18" r="10" fill="#8f8680" opacity="0.65"/>`,
    riyadh: `<rect width="190" height="60" fill="#1b2a3d"/>
      <rect x="136" y="20" width="16" height="40" fill="#415870"/>
      <rect x="158" y="30" width="14" height="30" fill="#32465c"/>
      <line x1="16" y1="48" x2="96" y2="18" stroke="#ff7a45" stroke-width="2.5" stroke-dasharray="5,3"/>
      <line x1="142" y1="54" x2="96" y2="18" stroke="#5ce08d" stroke-width="2.5"/>
      <circle cx="96" cy="18" r="8" fill="#ffd43b" opacity="0.85"/>`,
    markets: `<rect width="190" height="60" fill="#172430"/>
      <polyline points="14,46 46,42 78,48 112,30 144,24 176,12" fill="none" stroke="#48d185" stroke-width="3.5"/>
      <polygon points="176,12 166,13 173,21" fill="#48d185"/>
      <text x="16" y="20" fill="#a8c2d8" font-family="Consolas,monospace" font-size="8.5" font-weight="700">NIKKEI +1.4%</text>
      <text x="16" y="32" fill="#5ce08d" font-family="Consolas,monospace" font-size="8.5" font-weight="700">HSI +1.6%</text>`,
    ebola: `<rect width="190" height="60" fill="#f0e6d8"/>
      <rect x="26" y="14" width="38" height="32" rx="3" fill="#ffffff" stroke="#b33228" stroke-width="2"/>
      <rect x="41" y="20" width="8" height="20" fill="#b33228"/>
      <rect x="35" y="26" width="20" height="8" fill="#b33228"/>
      <text x="128" y="29" text-anchor="middle" fill="#7d3448" font-family="Segoe UI,sans-serif" font-size="13" font-weight="900">12,000+</text>
      <text x="128" y="42" text-anchor="middle" fill="#4f545c" font-family="Segoe UI,sans-serif" font-size="8" font-weight="700">DRC CASES</text>`,
    brazil: `<rect width="190" height="60" fill="#e1efe6"/>
      <circle cx="52" cy="30" r="20" fill="#26734d"/>
      <text x="52" y="34" text-anchor="middle" fill="#ffffff" font-family="Segoe UI,sans-serif" font-size="11" font-weight="900">−68.6%</text>
      <text x="132" y="26" text-anchor="middle" fill="#184d33" font-family="Segoe UI,sans-serif" font-size="9.5" font-weight="900">WOLBACHIA</text>
      <text x="132" y="39" text-anchor="middle" fill="#3a5e4a" font-family="Segoe UI,sans-serif" font-size="8" font-weight="700">DENGUE TRIAL</text>`,
  };
  return `<svg viewBox="0 0 190 60" width="100%" height="60" xmlns="http://www.w3.org/2000/svg">${scenes[key] ?? ''}</svg>`;
}

export function getWorldMapSvg(stories, regionColorMap) {
  const pins = stories
    .map((s) => {
      const [cx, cy] = s.mapPos;
      const col = regionColorMap[s.region] ?? '#1a222b';
      return `<g>
        <circle cx="${cx}" cy="${cy}" r="6.8" fill="${col}" stroke="#ffffff" stroke-width="1.2"/>
        <text x="${cx}" y="${cy + 2.6}" text-anchor="middle" fill="#ffffff" font-family="Segoe UI,sans-serif" font-size="7.4" font-weight="800">${s.num}</text>
      </g>`;
    })
    .join('');

  return `<svg viewBox="0 0 300 132" width="100%" height="132" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="132" fill="#e4edf2" rx="2"/>
    <line x1="0" y1="74" x2="300" y2="74" stroke="#c5d4de" stroke-width="0.7" stroke-dasharray="3,3"/>
    <!-- Detailed stylized world landmasses -->
    <path d="M16,22 L46,18 L72,22 L92,34 L88,48 L74,56 L66,68 L56,64 L48,54 L34,48 L22,38 Z" fill="#c9c0b0" stroke="#9b9282" stroke-width="0.7"/>
    <path d="M68,20 L84,12 L96,18 L86,28 Z" fill="#c9c0b0" stroke="#9b9282" stroke-width="0.6"/>
    <path d="M80,70 L102,72 L116,86 L108,112 L94,124 L86,104 L82,86 Z" fill="#c9c0b0" stroke="#9b9282" stroke-width="0.7"/>
    <path d="M134,20 L166,18 L178,28 L174,44 L156,48 L140,46 L132,34 Z" fill="#c9c0b0" stroke="#9b9282" stroke-width="0.7"/>
    <path d="M136,52 L168,52 L180,68 L174,98 L160,112 L150,92 L138,74 Z" fill="#c9c0b0" stroke="#9b9282" stroke-width="0.7"/>
    <path d="M174,24 L244,20 L268,36 L258,58 L236,68 L216,74 L196,62 L178,52 Z" fill="#c9c0b0" stroke="#9b9282" stroke-width="0.7"/>
    <path d="M226,76 L254,78 L258,86 L230,86 Z" fill="#c9c0b0" stroke="#9b9282" stroke-width="0.7"/>
    <path d="M238,94 L272,92 L278,112 L252,116 L240,106 Z" fill="#c9c0b0" stroke="#9b9282" stroke-width="0.7"/>
    ${pins}
  </svg>`;
}
