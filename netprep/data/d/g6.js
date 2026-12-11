/* Extra diagrams — Unit VI: Geography of Economic Activities and Regional Development */
window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.dmore = window.NETDATA.dmore || {};
(function () {
const T = (en, hi) => ({ en, hi });
const D = (te, th, h, inner, ce, ch) => ({ title: T(te, th), svg: `<svg class="dg" viewBox="0 0 400 ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`, caption: T(ce, ch) });
const tx = (x, y, s, c = 't', a = 'middle') => `<text x="${x}" y="${y}" class="${c}"${a ? ` text-anchor="${a}"` : ''}>${s}</text>`;
const rc = (x, y, w, h, c = 'f1 ln2', r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const ln = (x1, y1, x2, y2, c = 'ln', ar) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"${ar ? ' marker-end="url(#arr)"' : ''}/>`;
const pa = (d, c = 'ln', ar) => `<path d="${d}" class="${c}"${ar ? ' marker-end="url(#arr)"' : ''}/>`;
const ci = (cx, cy, r, c = 'f1 ln2') => `<circle cx="${cx}" cy="${cy}" r="${r}" class="${c}"/>`;
// box with centred lines; prefix '*' = bold, '~' = small, '!' = white
const bx = (x, y, w, h, c, lines) => {
  const L = lines.map(s => s[0] === '*' ? [s.slice(1), 'tb', 14] : s[0] === '~' ? [s.slice(1), 'ts', 12.5] : s[0] === '!' ? [s.slice(1), 'tw', 14] : [s, 't', 14]);
  const tot = L.reduce((a, l, i) => a + (i ? l[2] : 0), 0);
  let yy = y + h / 2 - tot / 2 + 4;
  return rc(x, y, w, h, c) + L.map((l, i) => { if (i) yy += l[2]; return tx(x + w / 2, yy.toFixed(1), l[0], l[1]); }).join('');
};
const fac = (x, y) => `<rect x="${x - 9}" y="${y - 8}" width="18" height="13" class="F4"/><rect x="${x + 2}" y="${y - 17}" width="4" height="9" class="F4"/>`;

/* ---------- g6-t1 ---------- */
const thunen = (() => {
  const cx = 110, cy = 140, R = [100, 84, 68, 52, 36, 20], C = ['f6', 'f8', 'f5', 'f3', 'f2', 'f4'];
  let s = '';
  R.forEach((r, i) => { const w = Math.round(r * 0.4); s += ci(cx, cy, r, C[i]) + `<rect x="${cx}" y="${cy - w}" width="${392 - cx}" height="${2 * w}" class="${C[i]}"/>`; });
  s += ln(cx, cy, 392, cy, 'cool') + ci(cx, cy, 6, 'F1 ln');
  s += ci(330, 228, 24, 'f2') + ci(330, 228, 13, 'f4') + ci(330, 228, 4, 'F1 ln');
  s += tx(110, 162, 'City', 'tb') + tx(300, 135, 'Navigable river (cheap transport)', 'ts');
  s += tx(296, 28, 'River stretches the rings', 'tt') + tx(296, 46, 'schematic, after von Thünen', 'ts');
  s += tx(330, 196, 'Small town: own mini-rings', 'ts');
  const leg = [['f4', '1 Market garden, dairy'], ['f2', '2 Forestry'], ['f3', '3 Crop alternation'], ['f5', '4 Convertible husbandry'], ['f8', '5 Three-field system'], ['f6', '6 Ranching']];
  leg.forEach((l, i) => { const x = 30 + (i % 2) * 190, y = 256 + Math.floor(i / 2) * 19; s += rc(x, y, 12, 12, l[0] + ' ln2', 2) + tx(x + 17, y + 10, l[1], 'ts', 'start'); });
  return s;
})();

const rentGraph = (() => {
  let s = ln(50, 230, 370, 230, 'ln', 1) + ln(50, 230, 50, 40, 'ln', 1);
  s += tx(56, 46, 'Rent (₹/ha)', 'ts', 'start') + tx(210, 268, 'Distance from market (km)', 'ts');
  [0, 2, 4, 6, 8, 10].forEach(d => { const x = 50 + d * 30; s += ln(x, 230, x, 235, 'ln2') + tx(x, 248, d, 'ts'); });
  [[0, 230], [25, 140], [50, 50]].forEach(([v, y]) => s += tx(44, y + 4, v, 'ts', 'end'));
  s += ln(50, 50, 350, 230, 'hot');
  s += ln(170, 122, 170, 230, 'dash') + ln(50, 122, 170, 122, 'dash') + ci(170, 122, 4, 'F4');
  s += tx(64, 182, 'At 4 km:', 'tb', 'start') + tx(64, 196, 'R = 50 − 20 = 30', 'ts', 'start');
  s += ci(350, 230, 4, 'F4') + tx(386, 124, 'Margin of cultivation', 'tb', 'end') + tx(386, 138, 'R = 0 at 10 km', 'ts', 'end');
  s += bx(196, 40, 190, 62, 'f3 ln2', ['*R = Y(p − c) − Y·f·d', '~Y = 10 t/ha, p − c = ₹5/t', '~f = ₹0.5 per t per km → R = 50 − 5d']);
  return s;
})();

const assume = (() => {
  let s = tx(200, 22, 'Der isolierte Staat (1826): assumptions', 'tt');
  const A = [['*One central city', '~the only market'], ['*Flat, uniform plain', '~same soil and climate'], ['*Horse-cart transport', '~cost ∝ distance'],
    ['*Isolated state', '~wilderness all around,', '~no outside trade'], ['*Profit-maximising', '~farmers'], ['*Result', '~rent falls with distance', '~→ concentric rings']];
  A.forEach((a, i) => { const x = 12 + (i % 3) * 128, y = 36 + Math.floor(i / 3) * 82; s += bx(x, y, 120, 72, i === 5 ? 'f2 ln2' : 'f1 ln2', a); });
  s += bx(12, 204, 376, 46, 'f4 ln2', ['*Real world breaks them', '~rivers, roads, several towns, varied soils → rings distort']);
  return s;
})();

/* ---------- g6-t2 ---------- */
const whit13 = (() => {
  let s = tx(200, 24, 'Whittlesey (1936): 13 agricultural regions', 'tt');
  const R = [['f8', 'Nomadic herding'], ['f8', 'Livestock ranching'], ['f3', 'Shifting cultivation'], ['f3', 'Rudimental sedentary tillage'],
    ['f3', 'Intensive subsistence, rice dominant'], ['f3', 'Intensive subsistence, without paddy'], ['f2', 'Commercial plantation'], ['f2', 'Mediterranean agriculture'],
    ['f2', 'Commercial grain farming'], ['f2', 'Commercial livestock and crop (mixed)'], ['f3', 'Subsistence crop and livestock farming'], ['f2', 'Commercial dairy farming'], ['f2', 'Specialised horticulture']];
  R.forEach((r, i) => { const y = 38 + i * 23; s += rc(12, y, 376, 20, r[0] + ' ln2', 4) + tx(30, y + 14, i + 1, 'tb') + tx(48, y + 14, r[1], 't', 'start'); });
  [['f8', 'Pastoral'], ['f3', 'Mainly subsistence'], ['f2', 'Mainly commercial']].forEach((l, i) => { const x = 30 + i * 120; s += rc(x, 349, 12, 12, l[0] + ' ln2', 2) + tx(x + 17, 359, l[1], 'ts', 'start'); });
  return s;
})();

const shifting = (() => {
  let s = '';
  const B = [[200, 40, 'jhum', 'North-East India'], [330, 82, 'ladang', 'Malaysia, Indonesia'], [330, 168, 'ray', 'Vietnam'], [292, 250, 'masole', 'Congo basin'],
    [108, 250, 'roca', 'Brazil'], [70, 168, 'conuco', 'Venezuela'], [70, 82, 'milpa', 'Mexico, C. America']];
  B.forEach(b => { s += ln(200, 150, b[0], b[1], 'ln2'); });
  s += ci(200, 150, 52, 'F2');
  s += tx(200, 140, 'Shifting', 'tw') + tx(200, 155, 'cultivation', 'tw') + tx(200, 170, 'slash and burn', 'tw');
  B.forEach(b => { s += bx(b[0] - 58, b[1] - 18, 116, 36, 'f3 ln2', ['*' + b[2], '~' + b[3]]); });
  s += tx(200, 288, 'Indian names (podu, bewar, kumari…): see Tribes topic', 'ts');
  return s;
})();

const intensity = (() => {
  let s = tx(200, 22, 'Intensity of land use (schematic)', 'tt');
  s += ln(14, 125, 384, 125, 'ln', 1);
  s += tx(14, 114, 'Extensive', 'tb', 'start') + tx(386, 114, 'Intensive', 'tb', 'end');
  const up = [[64, 'Nomadic', 'herding'], [184, 'Commercial', 'grain farming'], [304, 'Dairy', 'farming']];
  const dn = [[110, 'Livestock', 'ranching'], [222, 'Mixed', 'farming'], [334, 'Horticulture,', 'intensive rice']];
  up.forEach(u => { s += ln(u[0], 92, u[0], 125, 'ln2') + bx(u[0] - 50, 52, 100, 40, 'f3 ln2', ['*' + u[1], '~' + u[2]]); });
  dn.forEach(u => { s += ln(u[0], 125, u[0], 160, 'ln2') + bx(u[0] - 50, 160, 100, 40, 'f2 ln2', ['*' + u[1], '~' + u[2]]); });
  s += tx(110, 224, 'Large farms, low input per hectare', 'ts') + tx(300, 224, 'Small plots, much labour/capital', 'ts');
  return s;
})();

/* ---------- g6-t3 ---------- */
const matIndex = (() => {
  let s = bx(60, 8, 280, 44, 'f3 ln2', ['*MI = weight of localised materials', '~÷ weight of finished product']);
  const rows = [
    ['MI &gt; 1: gross (weight-losing) material', 'e.g. sugarcane, iron ore', 90, 'Locate near raw material'],
    ['MI &lt; 1: ubiquitous material added', 'e.g. drinks (water)', 310, 'Locate near market'],
    ['MI = 1: pure localised material', 'no weight lost', 200, 'Footloose: anywhere on route']];
  rows.forEach((r, i) => {
    const y = 62 + i * 84;
    s += tx(12, y + 14, r[0], 'tb', 'start') + tx(388, y + 14, r[1], 'ts', 'end');
    s += ln(72, y + 44, 328, y + 44, 'ln2') + rc(48, y + 33, 22, 22, 'f8 ln', 3) + ci(340, y + 44, 11, 'F1');
    if (i === 2) s += pa(`M90 ${y + 30} L310 ${y + 30}`, 'dash') + fac(140, y + 44) + fac(200, y + 44) + fac(260, y + 44);
    else s += fac(r[2], y + 44);
    s += tx(59, y + 70, 'Raw material', 'ts') + tx(340, y + 70, 'Market', 'ts') + tx(200, y + 70, r[3], i === 2 ? 'tb' : 'tb');
  });
  return s;
})();

const hoover = (() => {
  let s = tx(200, 20, 'Hoover: transport cost structure', 'tt');
  s += pa('M50 250 L50 210 Q160 120 360 90 L360 250 Z', 'f1') + `<rect x="50" y="210" width="310" height="40" class="f3"/>`;
  s += pa('M50 210 Q160 120 360 90', 'hot') + ln(50, 210, 360, 62, 'dash');
  s += ln(50, 250, 375, 250, 'ln', 1) + ln(50, 250, 50, 36, 'ln', 1);
  s += tx(56, 46, 'Cost per tonne', 'ts', 'start') + tx(210, 272, 'Distance from origin', 'ts');
  s += tx(205, 228, 'Terminal costs', 'tb') + tx(205, 242, 'fixed: loading, unloading, paperwork', 'ts');
  s += tx(250, 172, 'Line-haul costs', 'tb') + tx(250, 186, 'rise with distance but taper', 'ts');
  s += tx(356, 124, 'Total cost', 'ts', 'end') + tx(356, 56, 'if rates did not taper', 'ts', 'end');
  return s;
})();

const modes = (() => {
  let s = tx(200, 22, 'Road vs rail vs water (schematic)', 'tt');
  s += ln(50, 240, 375, 240, 'ln', 1) + ln(50, 240, 50, 36, 'ln', 1);
  s += tx(56, 46, 'Total cost', 'ts', 'start');
  s += ln(141, 174, 141, 240, 'dash') + ln(197, 159, 197, 240, 'dash');
  s += ln(50, 220, 330, 80, 'ln2') + ln(50, 200, 330, 122, 'ln2') + ln(50, 175, 330, 144, 'ln2');
  s += pa('M50 220 L141 174.5 L197 158.8 L330 144.2', 'hot');
  s += tx(336, 84, 'Road', 'tb', 'start') + tx(336, 125, 'Rail', 'tb', 'start') + tx(336, 148, 'Water', 'tb', 'start');
  s += tx(96, 256, 'Road cheapest', 'ts') + tx(169, 256, 'Rail', 'ts') + tx(264, 256, 'Water cheapest', 'ts');
  s += tx(200, 280, 'Red = cheapest mode at each distance', 'ts') + tx(200, 294, 'Break-of-bulk point (port): goods change mode → industry', 'ts');
  return s;
})();

const pred = (() => {
  let s = tx(200, 20, 'Pred (1967): behavioural matrix', 'tt');
  const x0 = 80, y0 = 36, cw = 56, chh = 42;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    const k = r + (4 - c); // 0 = best (top-right)
    s += `<rect x="${x0 + c * cw}" y="${y0 + r * chh}" width="${cw}" height="${chh}" class="${k < 2 ? 'f2' : k < 4 ? 'f1' : k < 6 ? 'f3' : 'f4'} ln2"/>`;
  }
  s += ln(x0, y0 + 5 * chh + 10, x0 + 5 * cw, y0 + 5 * chh + 10, 'ln', 1) + ln(x0 - 10, y0 + 5 * chh, x0 - 10, y0, 'ln', 1);
  s += tx(x0 + 2.5 * cw, y0 + 5 * chh + 28, 'Ability to use information', 'ts');
  s += tx(16, 130, 'Infor-', 'ts', 'start') + tx(16, 143, 'mation', 'ts', 'start') + tx(16, 156, 'held', 'ts', 'start');
  [[x0 + 4.5 * cw, y0 + 20], [x0 + 3.6 * cw, y0 + 32], [x0 + 2.4 * cw, y0 + 2.5 * chh], [x0 + 1.3 * cw, y0 + 3.4 * chh], [x0 + 0.5 * cw, y0 + 4.6 * chh], [x0 + 3.3 * cw, y0 + 1.6 * chh]].forEach(p => s += ci(p[0].toFixed(0), p[1].toFixed(0), 5, 'F1'));
  s += tx(x0 + 4.5 * cw, y0 + 36, 'optimiser', 'ts');
  s += bx(208, y0 - 4 + 5 * chh + 46, 180, 34, 'f2 ln2', ['~Top-right: well informed, able', '~→ near-optimal location']);
  s += bx(12, y0 - 4 + 5 * chh + 46, 180, 34, 'f4 ln2', ['~Bottom-left: poor choices;', '~some survive by luck']);
  return s;
})();

/* ---------- g6-t4 ---------- */
const perBou = (() => {
  let s = rc(12, 12, 376, 30, 'f6 ln2') + tx(46, 32, 'Aspect', 'tb') + tx(161, 32, 'Perroux (1955)', 'tb') + tx(314, 32, 'Boudeville (1966)', 'tb');
  const R = [['Term', 'Growth pole', '', 'Growth centre', ''], ['Space', 'Abstract economic', 'space', 'Geographical', '(regional) space'],
    ['Core', 'Propulsive industry', 'with strong linkages', 'Urban centre with', 'propulsive industries'], ['Effect', 'Growth spreads', 'between sectors', 'Centre drives its', 'hinterland'],
    ['Use', 'Economic theory', '', 'Regional planning', '(e.g. growth centres)']];
  R.forEach((r, i) => {
    const y = 46 + i * 48;
    s += rc(12, y, 70, 44, 'f6 ln2') + rc(86, y, 150, 44, 'f1 ln2') + rc(240, y, 148, 44, 'f2 ln2') + tx(47, y + 27, r[0], 'tb');
    const two = (x, a, b) => b ? tx(x, y + 19, a, 'ts') + tx(x, y + 33, b, 'ts') : tx(x, y + 27, a, 'tb');
    s += two(161, r[1], r[2]) + two(314, r[3], r[4]);
  });
  s += tx(200, 298, 'Boudeville took Perroux’s idea from economic to geographic space', 'ts');
  return s;
})();

const hirsch = (() => {
  let s = bx(12, 36, 120, 84, 'F4', ['!North', '!growing region']) + bx(268, 36, 120, 84, 'f6 ln2', ['*South', '~lagging region']);
  s += tx(200, 22, 'Hirschman (1958): unbalanced growth', 'tt');
  s += ln(134, 66, 264, 66, 'cool', 1) + tx(200, 58, 'Trickling-down', 'tb') + tx(200, 82, 'purchases, investment', 'ts');
  s += ln(266, 100, 136, 100, 'hot', 1) + tx(200, 116, 'Polarisation', 'tb') + tx(200, 130, 'skilled people, capital', 'ts');
  s += bx(12, 150, 182, 96, 'f4 ln2', ['*Myrdal (1957)', '~backwash &gt; spread', '~inequality keeps widening', '~→ state must intervene']);
  s += bx(206, 150, 182, 96, 'f2 ln2', ['*Hirschman (1958)', '~polarisation first, but', '~trickle-down wins in long run', '~invest in linked key sectors']);
  s += tx(200, 270, 'Myrdal: pessimistic · Hirschman: optimistic', 'ts');
  return s;
})();

const williamson = (() => {
  let s = tx(200, 20, 'Williamson (1965): inverted-U', 'tt');
  s += ln(50, 220, 375, 220, 'ln', 1) + ln(50, 220, 50, 36, 'ln', 1);
  s += tx(56, 46, 'Regional inequality', 'ts', 'start') + tx(210, 244, 'Level of national development', 'ts');
  s += pa('M60 205 C 140 205, 160 60, 210 60 S 300 205, 365 205', 'hot');
  s += ln(210, 60, 210, 220, 'dash') + tx(210, 52, 'peak', 'tb');
  s += tx(100, 92, 'Early stage:', 'tb') + tx(100, 106, 'core pulls ahead,', 'ts') + tx(100, 119, 'gap widens', 'ts');
  s += tx(320, 92, 'Mature stage:', 'tb') + tx(320, 106, 'growth spreads,', 'ts') + tx(320, 119, 'gap narrows', 'ts');
  return s;
})();

const friedRegions = (() => {
  let s = tx(200, 20, 'Friedmann (1966): types of regions', 'tt');
  s += rc(12, 30, 376, 222, 'dash', 14);
  s += `<ellipse cx="165" cy="140" rx="90" ry="75" class="f3 ln2"/>`;
  s += `<ellipse cx="312" cy="72" rx="66" ry="32" class="f6 ln2"/>`;
  s += `<ellipse cx="312" cy="206" rx="66" ry="36" class="f2 ln2"/>`;
  s += ci(150, 145, 34, 'F4') + tx(150, 142, 'Core', 'tw') + tx(150, 157, 'region', 'tw');
  s += tx(165, 90, 'Upward-transition', 'tb') + tx(165, 196, 'growing', 'ts');
  s += tx(312, 68, 'Downward-', 'tb') + tx(312, 82, 'transition', 'tb') + tx(312, 95, 'old, stagnating', 'ts');
  s += tx(312, 200, 'Resource frontier', 'tb') + tx(312, 214, 'new land, mines', 'ts');
  s += ln(184, 140, 222, 140, 'ln', 1) + pa('M184 160 Q 240 205 244 205', 'dash', 1);
  s += tx(200, 270, 'Periphery = all regions outside the core (schematic)', 'ts');
  return s;
})();

/* ---------- g6-t5 ---------- */
const pcNiti = (() => {
  let s = rc(12, 12, 376, 30, 'f6 ln2') + tx(161, 32, 'Planning Commission', 'tb') + tx(314, 32, 'NITI Aayog', 'tb');
  const R = [['Set up', '15 March 1950', '', '1 January 2015', ''], ['Chair', 'Prime Minister', '', 'Prime Minister', ''],
    ['Approach', 'Centralised,', 'top-down plans', 'Cooperative federalism,', 'bottom-up'], ['Funds', 'Allocated funds to', 'states and ministries', 'No power to', 'allocate funds'],
    ['Output', '12 Five Year Plans', '(1951–2017)', 'Policy think-tank,', 'strategy and vision']];
  R.forEach((r, i) => {
    const y = 46 + i * 46;
    s += rc(12, y, 70, 42, 'f6 ln2') + rc(86, y, 150, 42, 'f3 ln2') + rc(240, y, 148, 42, 'f2 ln2') + tx(47, y + 25, r[0], 'tb');
    const two = (x, a, b) => b ? tx(x, y + 18, a, 'ts') + tx(x, y + 32, b, 'ts') : tx(x, y + 25, a, 't');
    s += two(161, r[1], r[2]) + two(314, r[3], r[4]);
  });
  return s;
})();

const areaProg = (() => {
  let s = tx(105, 22, 'Problem region', 'tt') + tx(295, 22, 'Programme', 'tt');
  const R = [['Drought-prone areas', 'DPAP (1973)'], ['Canal irrigation commands', 'CADP (1974–75)'], ['Hot and cold deserts', 'DDP (1977–78)'],
    ['Hill areas', 'Hill Area Development'], ['Tribal areas', 'Tribal Sub-Plan (5th Plan)'], ['Most backward districts', 'Aspirational Districts (2018)']];
  R.forEach((r, i) => { const y = 34 + i * 42; s += bx(12, y, 170, 34, 'f3 ln2', ['*' + r[0]]) + ln(184, y + 17, 210, y + 17, 'ln', 1) + bx(214, y, 174, 34, 'f2 ln2', ['~' + r[1]]); });
  s += tx(200, 296, 'Area approach: a target region gets its own programme', 'ts');
  return s;
})();

const agroClim = (() => {
  let s = tx(200, 20, '15 agro-climatic regions (Planning Commission)', 'tt');
  const G = [['Himalaya', 'f1', ['1 Western Himalayan', '2 Eastern Himalayan']],
    ['Gangetic plains', 'f3', ['3 Lower Gangetic Plains', '4 Middle Gangetic Plains', '5 Upper Gangetic Plains', '6 Trans-Gangetic Plains']],
    ['Plateaus and hills', 'f8', ['7 Eastern Plateau and Hills', '8 Central Plateau and Hills', '9 Western Plateau and Hills', '10 Southern Plateau and Hills']],
    ['Coasts', 'f7', ['11 East Coast Plains and Hills', '12 West Coast Plains and Ghats']],
    ['Others', 'f2', ['13 Gujarat Plains and Hills', '14 Western Dry Region', '15 The Islands Region']]];
  let y = 32;
  G.forEach(g => {
    const h = g[2].length * 17 + 8;
    s += rc(12, y, 110, h, g[1] + ' ln2') + tx(67, y + h / 2 + 4, g[0], 'tb');
    g[2].forEach((it, k) => s += tx(134, y + 17 + k * 17, it, 't', 'start'));
    s += rc(126, y, 262, h, 'ln2');
    y += h + 5;
  });
  s += tx(200, y + 14, 'Basis for agro-climatic regional planning (late 1980s)', 'ts');
  return s;
})();

/* ---------- g6-t6 ---------- */
const ladder = (() => {
  let s = ln(20, 270, 20, 36, 'ln', 1) + tx(26, 30, 'skill, knowledge, income rise', 'ts', 'start');
  const R = [['Quinary', 'gold-collar', 'f3', 'Top decision-makers and', 'policy-makers, senior officials'], ['Quaternary', 'knowledge', 'f5', 'Research, information technology,', 'data, education, consultancy'],
    ['Tertiary', 'services', 'f1', 'Trade, transport, communication,', 'banking and other services'], ['Secondary', 'blue-collar', 'f6', 'Manufacturing, processing,', 'construction'],
    ['Primary', 'red-collar', 'f4', 'Taking from nature: farming,', 'fishing, forestry, mining, gathering']];
  R.forEach((r, i) => {
    const y = 40 + i * 48, x = 36 + (4 - i) * 6;
    s += bx(x, y, 108, 42, r[2] + ' ln', ['*' + r[0], '~' + r[1]]) + rc(x + 112, y, 388 - x - 112, 42, 'ln2');
    s += tx(x + 122, y + 18, r[3], 't', 'start') + tx(x + 122, y + 33, r[4], 'ts', 'start');
  });
  s += tx(200, 290, 'Development moves workers up: primary → secondary → tertiary', 'ts');
  return s;
})();

const ullman = (() => {
  let s = tx(200, 20, 'Ullman (1956): bases of spatial interaction', 'tt');
  const rows = [['1 Complementarity', 'A has a surplus, B has a', 'demand → flow A to B'], ['2 Intervening opportunity', 'a nearer source C replaces A', '→ flow B to C, not A'], ['3 Transferability', 'flow only if transport cost', 'and time are bearable']];
  rows.forEach((r, i) => {
    const y = 34 + i * 84;
    s += rc(12, y, 376, 76, i % 2 ? 'f6' : 'f1', 8) + tx(206, y + 22, r[0], 'tb', 'start') + tx(206, y + 42, r[1], 'ts', 'start') + tx(206, y + 56, r[2], 'ts', 'start');
    const cy = y + 40;
    if (i === 0) s += ci(40, cy, 16, 'F2') + tx(40, cy + 4, 'A', 'tw') + ci(170, cy, 16, 'F1') + tx(170, cy + 4, 'B', 'tw') + ln(58, cy, 150, cy, 'ln', 1) + tx(104, cy - 8, 'goods', 'ts');
    if (i === 1) s += ci(40, cy, 14, 'F1') + tx(40, cy + 4, 'B', 'tw') + ci(105, cy, 14, 'F2') + tx(105, cy + 4, 'C', 'tw') + ci(175, cy, 14, 'f2 ln') + tx(175, cy + 4, 'A', 'tb') + ln(87, cy, 57, cy, 'ln', 1) + pa(`M57 ${cy + 20} Q 110 ${cy + 36} 165 ${cy + 16}`, 'dash') + tx(110, cy + 30, '✕', 'tb');
    if (i === 2) s += ci(40, cy, 16, 'F2') + tx(40, cy + 4, 'A', 'tw') + ci(170, cy, 16, 'F1') + tx(170, cy + 4, 'B', 'tw') + ln(58, cy, 150, cy, 'hot', 1) + tx(104, cy - 8, 'cost, time', 'ts');
  });
  return s;
})();

const gravity = (() => {
  let s = tx(200, 20, 'Gravity model: I ∝ P₁ × P₂ ÷ d²', 'tt');
  const row = (y, d, x2, val) => ci(60, y, 14, 'F1') + tx(60, y + 4, '4', 'tw') + ci(x2, y, 20, 'F2') + tx(x2, y + 4, '9', 'tw') + ln(76, y, x2 - 22, y, 'ln2') + tx((60 + x2) / 2, y - 8, `d = ${d}`, 'ts') + tx(388, y + 4, val, 'tb', 'end');
  s += row(56, 2, 160, 'I = 36 ÷ 4 = 9') + row(106, 4, 240, 'I = 36 ÷ 16 = 2.25');
  s += tx(200, 142, 'Population in lakh (illustrative). Double the distance →', 'ts') + tx(200, 155, 'interaction falls to one-quarter.', 'ts');
  s += ln(12, 168, 388, 168, 'ln2');
  s += tx(200, 188, 'Detour index = actual route ÷ straight line × 100', 'tb');
  s += ci(50, 250, 7, 'F4') + ci(350, 250, 7, 'F4') + tx(50, 272, 'A', 'tb') + tx(350, 272, 'B', 'tb');
  s += ln(57, 250, 343, 250, 'dash') + tx(200, 264, 'straight line 10 km', 'ts');
  s += pa('M50 250 L110 205 L200 222 L280 202 L350 250', 'hot') + tx(200, 214, 'road 13 km', 'ts');
  s += tx(200, 292, 'DI = 13 ÷ 10 × 100 = 130 (lower = more direct)', 'ts');
  return s;
})();

const nets = (() => {
  let s = '';
  const P = c => [[c, 55], [c + 43, 86], [c + 26, 136], [c - 26, 136], [c - 43, 86]];
  const draw = (pts, E) => E.map(([a, b]) => ln(pts[a][0], pts[a][1], pts[b][0], pts[b][1], 'ln')).join('') + pts.map(p => ci(p[0], p[1], 5, 'F1')).join('');
  const c1 = 74, c2 = 200, c3 = 326;
  s += draw(P(c1), [[0, 1], [0, 4], [1, 2], [4, 3]]);
  s += draw(P(c2), [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [0, 3]]);
  const M = [[c3, 50], [c3 - 50, 140], [c3 + 50, 140], [c3, 100], [c3, 125]];
  s += draw(M, [[0, 1], [1, 2], [2, 0], [3, 0], [3, 1], [3, 2], [4, 1], [4, 2], [4, 3]]);
  const lab = [[c1, 'Tree (no circuit)', 'e = 4', '0.8', '0', '0.44'], [c2, 'Circuit network', 'e = 7', '1.4', '0.6', '0.78'], [c3, 'Maximal planar', 'e = 9', '1.8', '1', '1']];
  lab.forEach(l => {
    s += tx(l[0], 30, l[1], 'tb') + rc(l[0] - 58, 158, 116, 82, 'f6 ln2');
    s += tx(l[0], 176, 'v = 5, ' + l[2], 't') + tx(l[0], 194, 'β = ' + l[3], 'ts') + tx(l[0], 210, 'α = ' + l[4], 'ts') + tx(l[0], 226, 'γ = ' + l[5], 'ts');
  });
  s += tx(200, 260, 'β = e ÷ v · α = (e − v + 1) ÷ (2v − 5) · γ = e ÷ 3(v − 2)', 'ts');
  s += tx(200, 276, 'More links → higher indices → better connectivity', 'ts');
  return s;
})();

Object.assign(window.NETDATA.dmore, {
  'g6-t1': [
    D('Von Thünen modified: a navigable river and a second town', 'संशोधित वॉन थ्यूनेन: नौगम्य नदी और दूसरा नगर', 318, thunen,
      'A navigable river lowers transport cost, so each ring stretches as a band along the river; a smaller town grows its own mini-rings. Schematic.',
      'नौगम्य नदी परिवहन लागत घटाती है, इसलिए हर वलय नदी के साथ पट्टी के रूप में फैल जाता है; छोटा नगर अपने छोटे वलय बना लेता है। 1 = बाज़ार बागवानी व डेयरी, 2 = वानिकी, 3 = फसल-आवर्तन, 4 = परिवर्तनीय पशुपालन, 5 = त्रि-क्षेत्र प्रणाली, 6 = पशुचारण। योजनाबद्ध चित्र।'),
    D('Location rent: a worked example', 'अवस्थिति लगान: हल किया हुआ उदाहरण', 280, rentGraph,
      'With illustrative numbers, R = 50 − 5d: rent falls by ₹5 per km and becomes zero at 10 km — the margin of cultivation for this crop.',
      'उदाहरण के अंकों से R = 50 − 5d: हर किलोमीटर पर लगान ₹5 घटता है और 10 किमी पर शून्य हो जाता है — यही इस फसल की कृषि सीमा (margin of cultivation) है। Y = उपज, p = बाज़ार मूल्य, c = उत्पादन लागत, f = भाड़ा दर, d = दूरी।'),
    D('Assumptions of the Isolated State', 'पृथक राज्य की मान्यताएँ', 260, assume,
      'Von Thünen’s six simplifying assumptions produce perfect rings; real rivers, roads, towns and soils distort them.',
      'वॉन थ्यूनेन की मान्यताएँ: एक केंद्रीय नगर (एकमात्र बाज़ार), समतल समान मैदान, घोड़ागाड़ी परिवहन (लागत दूरी के अनुपात में), बाहरी व्यापार नहीं, लाभ अधिकतम करने वाले किसान — परिणाम: संकेंद्रित वलय। वास्तविक संसार में नदियाँ, सड़कें, कई नगर और भिन्न मिट्टियाँ वलयों को बिगाड़ देती हैं।')
  ],
  'g6-t2': [
    D('Whittlesey’s 13 agricultural regions', 'व्हिटलसी के 13 कृषि प्रदेश', 370, whit13,
      'The 13 types of Whittlesey (1936), coloured as pastoral, mainly subsistence and mainly commercial.',
      'व्हिटलसी (1936) के 13 कृषि प्रकार — भूरा = पशुचारी (चलवासी पशुचारण, पशुपालन फार्म), पीला = मुख्यतः जीवन-निर्वाह (स्थानांतरी कृषि, आदिम स्थायी कृषि, गहन निर्वाह — चावल प्रधान व बिना धान, निर्वाह फसल-पशुपालन), हरा = मुख्यतः व्यापारिक (बागानी, भूमध्यसागरीय, व्यापारिक अनाज, मिश्रित, डेयरी, विशिष्ट बागवानी)।'),
    D('Local names of shifting cultivation', 'स्थानांतरी कृषि के स्थानीय नाम', 295, shifting,
      'The same slash-and-burn system has different names in different regions of the world.',
      'काटो-और-जलाओ (स्थानांतरी) कृषि के विश्व में स्थानीय नाम: झूम (पूर्वोत्तर भारत), मिल्पा (मेक्सिको, मध्य अमेरिका), लदांग (मलेशिया, इंडोनेशिया), रोका (ब्राज़ील), कोनुको (वेनेज़ुएला), मासोले (कांगो बेसिन), रे (वियतनाम)।'),
    D('Intensity of land use across farming types', 'कृषि प्रकारों में भूमि उपयोग की गहनता', 236, intensity,
      'Schematic spectrum: herding and ranching use land extensively; dairying, horticulture and wet rice use it most intensively.',
      'योजनाबद्ध क्रम: बाएँ विस्तृत (extensive) कृषि — बड़े फार्म, प्रति हेक्टेयर कम निवेश (चलवासी पशुचारण, पशुपालन, व्यापारिक अनाज); दाएँ गहन (intensive) कृषि — छोटे खेत, अधिक श्रम/पूँजी (डेयरी, बागवानी, गहन धान)। "गहनता" व्हिटलसी के पाँच मानदंडों में से एक है।')
  ],
  'g6-t3': [
    D('Weber’s material index: three cases', 'वेबर का पदार्थ सूचकांक: तीन स्थितियाँ', 316, matIndex,
      'Weight-losing materials pull the factory to the raw material; ubiquitous materials added in processing pull it to the market; pure materials leave it free along the route.',
      'MI = स्थानीयकृत कच्चे माल का भार ÷ तैयार उत्पाद का भार। MI > 1 (भार-ह्रासी/सकल पदार्थ, जैसे गन्ना) → कारखाना कच्चे माल के पास; MI < 1 (सर्वसुलभ पदार्थ जैसे पानी जुड़ता है) → बाज़ार के पास; MI = 1 (शुद्ध पदार्थ) → मार्ग पर कहीं भी।'),
    D('Hoover: terminal and line-haul costs', 'हूवर: टर्मिनल और लाइन-हॉल लागत', 280, hoover,
      'Total transport cost = fixed terminal cost + line-haul cost that rises with distance but at a falling rate (tapering).',
      'कुल परिवहन लागत = स्थिर टर्मिनल लागत (लादना, उतारना, कागज़ी काम — दूरी से स्वतंत्र) + लाइन-हॉल लागत (दूरी के साथ बढ़ती है पर घटती दर से — "टेपरिंग")। धराशायी रेखा दिखाती है कि टेपरिंग न हो तो लागत कितनी होती।'),
    D('Why modes compete: road, rail and water', 'परिवहन साधनों की प्रतिस्पर्धा: सड़क, रेल, जल', 300, modes,
      'Road has low terminal but high line-haul cost; water the reverse; so road wins short hauls, rail middle, water long hauls. Schematic.',
      'सड़क: टर्मिनल लागत कम, प्रति किमी लागत अधिक; जल: टर्मिनल लागत अधिक, प्रति किमी कम; रेल बीच में। इसलिए छोटी दूरी पर सड़क, मध्यम पर रेल और लंबी दूरी पर जल सस्ता (लाल रेखा)। बंदरगाह जैसे "ब्रेक-ऑफ-बल्क" बिंदु पर माल का साधन बदलता है — उद्योग के लिए आकर्षक स्थल। योजनाबद्ध।'),
    D('Pred’s behavioural matrix', 'प्रेड का व्यवहारवादी मैट्रिक्स', 330, pred,
      'Firms differ in information held and ability to use it; only those near the top-right corner choose near-optimal sites. Schematic.',
      'एलन प्रेड (1967): निर्णयकर्ताओं के पास सूचना की मात्रा (ऊर्ध्व अक्ष) और उसके उपयोग की क्षमता (क्षैतिज अक्ष) भिन्न होती है। ऊपर-दाएँ कोने वाले लगभग इष्टतम स्थान चुनते हैं; नीचे-बाएँ वाले खराब निर्णय लेते हैं और कुछ भाग्य से बचते हैं। योजनाबद्ध।')
  ],
  'g6-t4': [
    D('Perroux vs Boudeville', 'पेरू बनाम बूदविल', 306, perBou,
      'Perroux’s growth pole lived in abstract economic space; Boudeville placed it in geographic space as an urban growth centre.',
      'पेरू (1955) का विकास ध्रुव अमूर्त आर्थिक स्थान में था — प्रणोदक उद्योग और उसके संबंध; बूदविल (1966) ने इसे भौगोलिक (प्रादेशिक) स्थान में रखा — प्रणोदक उद्योगों वाला नगरीय विकास केंद्र जो अपने पृष्ठप्रदेश को आगे बढ़ाता है, इसलिए यह प्रादेशिक नियोजन में उपयोगी बना।'),
    D('Hirschman: trickling-down vs polarisation', 'हर्शमैन: रिसाव बनाम ध्रुवीकरण', 280, hirsch,
      'Hirschman’s two flows between a growing North and lagging South, contrasted with Myrdal’s view.',
      'हर्शमैन (1958): विकसित "उत्तर" से पिछड़े "दक्षिण" की ओर रिसाव प्रभाव (खरीद, निवेश) और उल्टी दिशा में ध्रुवीकरण प्रभाव (कुशल लोग, पूँजी)। मिर्डल: प्रतिक्षेप (backwash) > प्रसार, असमानता बढ़ती है, राज्य हस्तक्षेप ज़रूरी; हर्शमैन: अंततः रिसाव जीतता है — अधिक आशावादी।'),
    D('Williamson’s inverted-U of regional inequality', 'विलियमसन का उल्टा-U वक्र', 254, williamson,
      'Regional inequality first rises as the core pulls ahead, peaks, then falls as growth spreads (Williamson, 1965).',
      'विलियमसन (1965): विकास के प्रारंभ में क्रोड आगे निकलता है और प्रादेशिक असमानता बढ़ती है, फिर शिखर पर पहुँचकर परिपक्व अवस्था में विकास फैलने से असमानता घटती है — उल्टे U आकार का वक्र।'),
    D('Friedmann’s core and peripheral regions', 'फ्रीडमैन के क्रोड और परिधीय प्रदेश', 285, friedRegions,
      'Core, upward-transition, downward-transition and resource-frontier regions in one schematic country.',
      'फ्रीडमैन (1966) के प्रदेश: क्रोड प्रदेश (महानगर), ऊर्ध्वगामी संक्रमण प्रदेश (क्रोड के पास, बढ़ता हुआ), अधोगामी संक्रमण प्रदेश (पुराना, ठहरा हुआ), संसाधन सीमांत (नई भूमि, खनन)। क्रोड के बाहर सब परिधि है। योजनाबद्ध।')
  ],
  'g6-t5': [
    D('Planning Commission vs NITI Aayog', 'योजना आयोग बनाम नीति आयोग', 280, pcNiti,
      'Both chaired by the Prime Minister, but NITI Aayog is a think-tank of cooperative federalism without fund-allocation power.',
      'योजना आयोग (15 मार्च 1950) केंद्रीकृत, ऊपर से नीचे योजना बनाता था, धन आवंटित करता था और 12 पंचवर्षीय योजनाएँ बनाईं। नीति आयोग (1 जनवरी 2015) सहकारी संघवाद पर आधारित नीति थिंक-टैंक है, धन आवंटन का अधिकार नहीं। दोनों के अध्यक्ष प्रधानमंत्री।'),
    D('Area development programmes: region → programme', 'क्षेत्र विकास कार्यक्रम: प्रदेश → कार्यक्रम', 304, areaProg,
      'Each problem region got its own target programme.',
      'हर समस्या-प्रदेश के लिए अलग कार्यक्रम: सूखा-प्रवण → DPAP (1973); नहर कमान क्षेत्र → कमान क्षेत्र विकास (1974–75); मरुस्थल → मरुस्थल विकास कार्यक्रम (1977–78); पर्वतीय क्षेत्र → पर्वतीय क्षेत्र विकास; जनजातीय क्षेत्र → जनजातीय उप-योजना (5वीं योजना); सबसे पिछड़े ज़िले → आकांक्षी ज़िला कार्यक्रम (2018)।'),
    D('The 15 agro-climatic regions', '15 कृषि-जलवायु प्रदेश', 380, agroClim,
      'The Planning Commission’s 15 agro-climatic regions, grouped by relief.',
      'योजना आयोग के 15 कृषि-जलवायु प्रदेश (1980 के दशक के अंत में): हिमालय (पश्चिमी, पूर्वी), गंगा मैदान (निम्न, मध्य, ऊपरी, पार-गंगा), पठार व पहाड़ियाँ (पूर्वी, मध्य, पश्चिमी, दक्षिणी), तट (पूर्वी तटीय मैदान, पश्चिमी तटीय मैदान व घाट), अन्य (गुजरात मैदान, पश्चिमी शुष्क प्रदेश, द्वीप समूह)।')
  ],
  'g6-t6': [
    D('Ladder of economic sectors', 'आर्थिक क्षेत्रकों की सीढ़ी', 300, ladder,
      'Primary to quinary: each step needs more skill and knowledge.',
      'प्राथमिक (प्रकृति से लेना — "लाल कॉलर"), द्वितीयक (विनिर्माण, निर्माण — "नीला कॉलर"), तृतीयक (सेवाएँ: व्यापार, परिवहन, संचार, बैंकिंग), चतुर्थक (ज्ञान: शोध, IT, शिक्षा, परामर्श), पंचम (शीर्ष निर्णयकर्ता — "स्वर्ण कॉलर")। विकास के साथ श्रमिक ऊपर की ओर खिसकते हैं।'),
    D('Ullman’s three bases of interaction', 'उलमैन के अंतःक्रिया के तीन आधार', 290, ullman,
      'Complementarity, intervening opportunity and transferability decide whether goods flow between places.',
      'उलमैन (1956): पूरकता — A में अधिशेष, B में माँग; मध्यवर्ती अवसर — पास का स्रोत C, A की जगह ले लेता है; स्थानांतरणीयता — प्रवाह तभी होगा जब परिवहन लागत और समय सहनीय हों।'),
    D('Gravity model and detour index', 'गुरुत्व मॉडल और चक्कर सूचकांक', 300, gravity,
      'Doubling distance cuts interaction to a quarter; the detour index compares the real route with the straight line. Illustrative numbers.',
      'गुरुत्व मॉडल: अंतःक्रिया ∝ P₁ × P₂ ÷ d² — दूरी दोगुनी होने पर अंतःक्रिया एक-चौथाई रह जाती है (अंक उदाहरण मात्र)। चक्कर सूचकांक = वास्तविक मार्ग ÷ सीधी दूरी × 100; 13 ÷ 10 × 100 = 130; कम मान = अधिक सीधा मार्ग।'),
    D('Same five nodes, three networks', 'वही पाँच बिंदु, तीन जाल', 284, nets,
      'Adding links to five vertices raises beta, alpha and gamma; a maximal planar network has alpha = gamma = 1.',
      'पाँच शीर्षों (v = 5) पर कड़ियाँ बढ़ाने से बीटा, अल्फा और गामा सूचकांक बढ़ते हैं। वृक्ष जाल में परिपथ नहीं (α = 0); अधिकतम समतलीय जाल में α = γ = 1। β = e ÷ v, α = (e − v + 1) ÷ (2v − 5), γ = e ÷ 3(v − 2)।')
  ]
});
})();
