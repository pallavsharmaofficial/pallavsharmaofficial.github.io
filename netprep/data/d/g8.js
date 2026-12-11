/* Extra diagrams — Unit VIII: Geographic Thought */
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


const mind = (cx, cy, rx, ry, center, items, cc = 'F1', ic = 'f3 ln2', w = 120, h = 40) => {
  let s = '';
  items.forEach(it => s += ln(cx, cy, it[0], it[1], 'ln2'));
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="${cc}"/>`;
  center.forEach((c, i) => s += tx(cx, cy + 4 + (i - (center.length - 1) / 2) * 15, c, 'tw'));
  items.forEach(it => s += bx(it[0] - (it[4] || w) / 2, it[1] - h / 2, it[4] || w, h, it[3] || ic, it[2]));
  return s;
};

/* ---------- g8-t1 ---------- */
const dvipa = (() => {
  let s = '';
  const N = ['Jambu', 'Plaksha', 'Shalmali', 'Kusha', 'Krauncha', 'Shaka', 'Pushkara'];
  const C = ['f3', 'f2', 'f1', 'f5', 'f8', 'f4', 'f6'];
  for (let i = 6; i >= 0; i--) s += ci(130, 150, 22 + i * 16, C[i] + ' ln2');
  for (let i = 0; i < 7; i++) s += tx(130, i ? 150 - (22 + (i - 1) * 16 + 8) + 4 : 154, i + 1, 'tb');
  s += tx(130, 166, 'Meru', 'ts');
  N.forEach((n, i) => s += rc(262, 34 + i * 26, 14, 14, C[i] + ' ln2', 3) + tx(282, 46 + i * 26, `${i + 1} ${n}dvipa`, 't', 'start'));
  s += tx(330, 230, 'rings of land separated', 'ts') + tx(330, 243, 'by seven oceans', 'ts');
  s += tx(200, 296, 'Puranic world view: Jambudvipa (with Mount Meru) at centre', 'ts');
  return s;
})();

const aristotle = (() => {
  let s = tx(100, 20, 'Habitable zones', 'tb') + tx(300, 20, 'Proof: shadow in eclipse', 'tb');
  const cx = 100, cy = 130, r = 80;
  s += ci(cx, cy, r, 'f6 ln');
  const band = (y1, y2, c) => { const w1 = Math.sqrt(r * r - (y1 - cy) ** 2), w2 = Math.sqrt(r * r - (y2 - cy) ** 2); return pa(`M${(cx - w1).toFixed(1)} ${y1} L${(cx + w1).toFixed(1)} ${y1} A${r} ${r} 0 0 1 ${(cx + w2).toFixed(1)} ${y2} L${(cx - w2).toFixed(1)} ${y2} A${r} ${r} 0 0 1 ${(cx - w1).toFixed(1)} ${y1} Z`, c); };
  s += band(cy - 22, cy + 22, 'f4') + band(cy - 56, cy - 22, 'f2') + band(cy + 22, cy + 56, 'f2');
  s += ci(cx, cy, r, 'ln');
  s += tx(cx, cy + 4, 'Torrid', 'tb') + tx(cx, cy - 36, 'Temperate', 't') + tx(cx, cy + 44, 'Temperate', 't') + tx(cx, cy - 62, 'Frigid', 'ts') + tx(cx, cy + 70, 'Frigid', 'ts');
  s += tx(cx, 232, 'Only temperate zones', 'ts') + tx(cx, 245, 'thought habitable', 'ts');
  s += ln(196, 36, 196, 250, 'dash');
  s += ci(330, 120, 42, 'f3') + ci(250, 120, 55, 'f6 dash') + ci(330, 120, 42, 'ln');
  s += tx(342, 124, 'Moon', 'tb') + tx(240, 124, 'Earth’s', 'ts') + tx(240, 137, 'shadow', 'ts');
  s += tx(300, 196, 'Edge of the shadow on the Moon', 'ts') + tx(300, 209, 'is always curved →', 'ts') + tx(300, 222, 'the Earth is a sphere', 'tb');
  return s;
})();

const arabs = (() => {
  let s = tx(200, 20, 'Arab geographers (8th–14th c.)', 'tt');
  const A = [['Al-Masudi', '“Herodotus of the Arabs”'], ['Al-Biruni', 'Kitab-ul-Hind (on India)'], ['Al-Idrisi', 'map for Roger II of Sicily'],
    ['Ibn Battuta', 'Rihla; visited India'], ['Ibn Khaldun', 'Muqaddimah; environment']];
  A.forEach((a, i) => { const y = 32 + i * 40; s += rc(12, y, 120, 34, 'F2', 6) + tx(72, y + 22, a[0], 'tw') + rc(136, y, 252, 34, 'f2 ln2', 6) + tx(262, y + 22, a[1], 't'); });
  s += bx(12, 236, 376, 40, 'f3 ln2', ['*Role: preserved Greek knowledge', '~during Europe’s “Dark Ages” and added travel accounts']);
  return s;
})();

/* ---------- g8-t2 ---------- */
const kant = (() => {
  let s = bx(120, 12, 160, 40, 'F1', ['!Kant: kinds of science']);
  const B = [[72, 'Logical / systematic', 'by kind of thing', 'e.g. botany', 'f6'], [200, 'Chronological', 'things in time', 'History', 'f3'], [328, 'Chorological', 'things in space', 'Geography', 'f2']];
  B.forEach(b => { s += pa(`M200 52 L200 64 L${b[0]} 64 L${b[0]} 76`, 'ln2'); s += bx(b[0] - 60, 78, 120, 92, b[4] + ' ln', ['*' + b[1].split(' / ')[0], ...(b[1].includes(' / ') ? ['*' + b[1].split(' / ')[1]] : []), '~' + b[2], b[3]]); });
  s += tx(200, 196, 'History and geography together cover', 'ts') + tx(200, 210, 'the whole of perception: time + space', 'ts');
  s += tx(200, 234, 'Lectured on physical geography at Königsberg', 'ts');
  return s;
})();

const varenius = (() => {
  let s = bx(110, 10, 180, 44, 'F1', ['!Geographia Generalis', '!Varenius, 1650']);
  s += pa('M200 54 L200 66 L106 66 L106 78', 'ln2') + pa('M200 66 L294 66 L294 78', 'ln2');
  s += bx(12, 78, 188, 44, 'f2 ln', ['*General geography', '~laws for the whole earth']) + bx(206, 78, 182, 44, 'f3 ln', ['*Special geography', '~particular regions']);
  [['Absolute', 'the earth itself'], ['Relative', 'earth and the heavens'], ['Comparative', 'relative positions']].forEach((p, i) => s += bx(20, 132 + i * 38, 172, 32, 'f2 ln2', ['~' + p[0] + ': ' + p[1]]));
  [['Celestial', 'climate of the region'], ['Terrestrial', 'relief, waters, soils'], ['Human', 'people, trade, rule']].forEach((p, i) => s += bx(214, 132 + i * 38, 166, 32, 'f3 ln2', ['~' + p[0] + ': ' + p[1]]));
  s += tx(106, 262, '→ systematic geography', 'tb') + tx(297, 262, '→ regional geography', 'tb');
  s += tx(200, 284, 'Root of the systematic vs regional dualism', 'ts');
  return s;
})();

const ratzel = (() => {
  let s = mind(200, 140, 70, 34, ['Ratzel', '1844–1904'], [
    [80, 40, ['*Anthropogeographie', '~Vol. I 1882, Vol. II 1891'], 'f3 ln2', 140], [320, 40, ['*Politische Geographie', '~1897'], 'f3 ln2', 140],
    [70, 140, ['*Organic state', '~state = living organism'], 'f2 ln2', 128], [330, 140, ['*Lebensraum', '~living space (1901)'], 'f2 ln2', 120],
    [80, 240, ['*Darwin’s influence', '~struggle and growth'], 'f1 ln2', 140], [320, 240, ['*Student: Semple', '~→ determinism in USA'], 'f4 ln2', 140]], 'F4');
  s += tx(200, 290, '“Father of modern human geography”', 'ts');
  return s;
})();

const hettner = (() => {
  let s = tx(200, 20, 'Hettner: chorology (areal differentiation)', 'tt');
  const L = ['Relief', 'Climate', 'Vegetation', 'People'];
  const CA = ['f8', 'f1', 'f2', 'f3'], CB = ['f6', 'f4', 'f3', 'f5'];
  L.forEach((l, i) => {
    const y = 42 + i * 34;
    s += rc(30, y, 130, 28, CA[i] + ' ln2', 3) + rc(240, y, 130, 28, CB[i] + ' ln2', 3) + tx(200, y + 18, l, 'ts');
  });
  s += tx(95, 190, 'Region A', 'tb') + tx(305, 190, 'Region B', 'tb');
  s += pa('M95 42 L95 34 L305 34 L305 42', 'dash');
  s += tx(95, 206, 'a unique combination', 'ts') + tx(305, 206, 'a different combination', 'ts');
  s += bx(12, 220, 376, 52, 'f6 ln2', ['*Geography = chorological science of how places differ', '~Geographische Zeitschrift (1895) → Hartshorne (1939)']);
  return s;
})();

/* ---------- g8-t3 ---------- */
const vidal = (() => {
  let s = mind(200, 140, 74, 34, ['Vidal de la Blache', '1845–1918'], [
    [78, 40, ['*Genre de vie', '~way of life'], 'f2 ln2', 130], [322, 40, ['*Pays', '~small local regions'], 'f2 ln2', 130],
    [70, 140, ['*Milieu', '~surroundings'], 'f2 ln2', 112], [325, 140, ['*Annales de', '*Géographie (1891)'], 'f3 ln2', 130],
    [78, 240, ['*Tableau de la Géog.', '~de la France (1903)'], 'f3 ln2', 140], [322, 240, ['*Principes (1922)', '~ed. de Martonne'], 'f3 ln2', 130]], 'F2');
  s += tx(200, 290, 'Green = key ideas · yellow = works and journal', 'ts');
  return s;
})();

const febvre = (() => {
  let s = tx(200, 20, 'Possibilism (term by Lucien Febvre)', 'tt');
  s += bx(12, 100, 104, 60, 'f2 ln', ['*Nature', '~offers many', '~possibilities']);
  const P = ['Possibility 1', 'Possibility 2', 'Possibility 3', 'Possibility 4'];
  P.forEach((p, i) => { const y = 40 + i * 46; s += ln(118, 130, 164, y + 16, 'ln2', 1) + rc(168, y, 100, 32, i === 2 ? 'F2' : 'f6 ln2', 5) + tx(218, y + 20, p, i === 2 ? 'tw' : 'ts'); });
  s += bx(290, 100, 98, 60, 'f3 ln', ['*Man chooses', '~by culture,', '~history, technique']);
  s += ln(270, 130, 288, 130, 'ln', 1);
  s += tx(200, 242, '“There are no necessities, but everywhere possibilities;', 'ts') + tx(200, 256, 'and man, as master of the possibilities, is the judge', 'ts') + tx(200, 270, 'of their use.”', 'ts');
  return s;
})();

const frTree = (() => {
  let s = bx(130, 12, 140, 40, 'F2', ['!Vidal de la Blache', '!founder']);
  const C = [[56, 'Brunhes', 'La Géographie', 'Humaine (1910)'], [152, 'Demangeon', 'La Plaine Picarde', '(1905)'], [248, 'de Martonne', 'physical geog.,', 'aridity index'], [344, 'Max Sorre', 'human ecology', '']];
  C.forEach(c => { s += pa(`M200 52 L200 64 L${c[0]} 64 L${c[0]} 76`, 'ln2'); s += bx(c[0] - 47, 76, 94, 74, 'f2 ln', ['*' + c[1], '~' + c[2], ...(c[3] ? ['~' + c[3]] : [])]); });
  s += bx(12, 170, 180, 56, 'f3 ln2', ['*Lucien Febvre', '~historian; coined', '~“possibilism”']);
  s += bx(208, 170, 180, 56, 'f6 ln2', ['*Élisée Reclus', '~Nouvelle Géog. Universelle', '~(19 vols); anarchist']);
  s += tx(200, 248, 'Top row: Vidal’s followers · bottom: allied voices', 'ts');
  return s;
})();

/* ---------- g8-t4 ---------- */
const british = (() => {
  let s = tx(200, 20, 'The British school', 'tt');
  const B = [['Halford Mackinder', 'Oxford Reader 1887;', 'Pivot of History 1904', 'f1'], ['A.J. Herbertson', 'natural regions (1905),', 'climate + vegetation', 'f2'],
    ['H.J. Fleure', 'human regions', '(hunger, effort, etc.)', 'f3'], ['L. Dudley Stamp', 'Land Utilisation Survey', 'of Britain (1930s)', 'f5']];
  B.forEach((b, i) => { const x = 12 + (i % 2) * 192, y = 34 + Math.floor(i / 2) * 96; s += bx(x, y, 184, 86, b[3] + ' ln', ['*' + b[0], '~' + b[1], '~' + b[2]]); });
  s += tx(200, 246, 'Outlook: practical, regional, imperial', 'tb');
  return s;
})();

const american = (() => {
  let s = tx(200, 20, 'The American school: a timeline', 'tt');
  s += ln(30, 150, 380, 150, 'ln', 1);
  const E = [[60, '1899', 'Davis', 'cycle of erosion', 1], [114, '1911', 'Semple', 'Influences', 0], [168, '1915', 'Huntington', 'Civ. and Climate', 1],
    [222, '1923', 'Barrows', 'human ecology', 0], [276, '1925', 'Sauer', 'Morphology', 1], [330, '1939', 'Hartshorne', 'Nature of Geog.', 0]];
  E.forEach(e => {
    s += ci(e[0], 150, 5, 'F1');
    const up = e[4], y = up ? 44 : 172;
    s += ln(e[0], up ? 104 : 150, e[0], up ? 150 : 172, 'ln2') + bx(e[0] - 50, y, 100, 60, up ? 'f3 ln2' : 'f2 ln2', ['*' + e[1], e[2], '~' + e[3]]);
  });
  s += tx(200, 258, 'Determinism (Semple, Huntington) → landscape and', 'ts') + tx(200, 272, 'human ecology (Sauer, Barrows) → areal differentiation', 'ts');
  return s;
})();

const trilogy = (() => {
  let s = tx(200, 20, 'Davis: landscape = f(structure, process, stage)', 'tt');
  s += pa('M200 50 L320 220 L80 220 Z', 'f3 ln');
  s += ci(200, 50, 30, 'F4') + tx(200, 54, 'Structure', 'tw');
  s += ci(320, 220, 30, 'F1') + tx(320, 224, 'Process', 'tw');
  s += ci(80, 220, 30, 'F2') + tx(80, 224, 'Stage', 'tw');
  s += tx(200, 160, 'Landscape', 'tb') + tx(200, 174, '(the trio)', 'ts');
  s += tx(264, 90, 'rock type,', 'ts', 'start') + tx(264, 103, 'arrangement', 'ts', 'start');
  s += tx(354, 262, 'rivers, weathering', 'ts', 'end') + tx(46, 262, 'youth, maturity, old age', 'ts', 'start');
  return s;
})();

/* ---------- g8-t5 ---------- */
const stopGo = (() => {
  let s = tx(200, 20, 'Griffith Taylor: stop-and-go determinism', 'tt');
  s += rc(30, 40, 50, 130, 'f6 ln', 8) + ci(55, 68, 14, 'F4') + ci(55, 105, 14, 'F3') + ci(55, 142, 14, 'F2');
  s += tx(92, 72, 'stop', 'ts', 'start') + tx(92, 109, 'slow down', 'ts', 'start') + tx(92, 146, 'speed up', 'ts', 'start');
  s += pa('M170 210 L380 60', 'ln', 1) + pa('M150 210 L360 60', 'dash');
  s += tx(300, 160, 'Direction', 'tb') + tx(300, 174, 'set by nature', 'ts');
  s += bx(12, 200, 150, 50, 'f1 ln2', ['*Man = traffic', '*policeman']);
  s += tx(200, 272, 'Man controls the pace, not the direction', 'ts');
  return s;
})();

const probab = (() => {
  let s = tx(200, 20, 'Probabilism (O.H.K. Spate)', 'tt');
  s += bx(12, 40, 120, 60, 'f7 ln', ['*Wet, flat', '*delta', '~(example)']);
  s += ln(50, 238, 380, 238, 'ln', 1);
  const B = [['Rice farming', 170, 'F2'], ['Jute / fishing', 110, 'F2'], ['Wheat farming', 55, 'f2 ln2'], ['Ranching', 22, 'f6 ln2']];
  B.forEach((b, i) => { const x = 160 + i * 56; s += rc(x, 238 - b[1], 40, b[1], b[2], 3) + tx(x + 20, 252, b[0].split(' ')[0], 'ts'); });
  s += tx(160, 50, 'likelihood of each response', 'ts', 'start');
  s += tx(72, 150, 'Nature does not', 'ts') + tx(72, 163, 'decide; it makes', 'ts') + tx(72, 176, 'some responses', 'ts') + tx(72, 189, 'more probable', 'ts');
  s += tx(200, 276, 'Bar heights illustrative', 'ts');
  return s;
})();

const lineage = (() => {
  let s = tx(100, 22, 'Determinism', 'tt') + tx(300, 22, 'Possibilism', 'tt');
  const D1 = ['Hippocrates, Aristotle', 'Ibn Khaldun', 'Montesquieu', 'Ratzel', 'Semple, Huntington'];
  const P1 = ['Vidal de la Blache', 'Lucien Febvre (term)', 'Jean Brunhes', 'Isaiah Bowman', 'Carl Sauer (cultural)'];
  D1.forEach((d, i) => { const y = 34 + i * 44; s += bx(20, y, 160, 32, 'f4 ln2', [d]); if (i < 4) s += ln(100, y + 32, 100, y + 44, 'ln', 1); });
  P1.forEach((d, i) => { const y = 34 + i * 44; s += bx(220, y, 160, 32, 'f2 ln2', [d]); if (i < 4) s += ln(300, y + 32, 300, y + 44, 'ln', 1); });
  s += tx(100, 266, 'ancient → modern', 'ts') + tx(300, 266, 'France → USA', 'ts');
  return s;
})();

/* ---------- g8-t6 ---------- */
const openSys = (() => {
  let s = tx(200, 20, 'An open system', 'tt');
  s += rc(110, 40, 180, 140, 'dash', 14) + tx(200, 56, 'system boundary', 'ts');
  s += bx(130, 70, 60, 40, 'f1 ln', ['*Store']) + bx(210, 120, 60, 40, 'f1 ln', ['*Store']);
  s += ln(190, 96, 216, 118, 'ln', 1) + tx(228, 92, 'flow /', 'ts', 'start') + tx(228, 104, 'process', 'ts', 'start');
  s += bx(12, 80, 80, 54, 'f3 ln', ['*Inputs', '~energy, matter']) + ln(92, 104, 128, 92, 'ln', 1);
  s += bx(308, 110, 80, 54, 'f4 ln', ['*Outputs', '~energy, matter']) + ln(272, 140, 306, 138, 'ln', 1);
  s += pa('M348 166 Q 348 220 200 220 Q 52 220 52 136', 'hot', 1) + tx(200, 214, 'feedback', 'tb');
  s += bx(12, 236, 186, 44, 'f6 ln2', ['*Closed system', '~exchanges energy only']) + bx(206, 236, 182, 44, 'f2 ln2', ['*Negative feedback', '~keeps equilibrium']);
  s += tx(200, 298, 'Bertalanffy; Chorley &amp; Kennedy (1971)', 'ts');
  return s;
})();

const kuhn = (() => {
  let s = tx(200, 20, 'Kuhn (1962): how paradigms change', 'tt');
  const N = ['Normal science', 'Anomalies', 'Crisis', 'Revolution', 'New paradigm'];
  const cx = 200, cy = 150, R = 100;
  N.forEach((n, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / 5, b = a + 2 * Math.PI / 5;
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    const ax = cx + R * Math.cos(a + 0.4), ay = cy + R * Math.sin(a + 0.4), bx2 = cx + R * Math.cos(b - 0.4), by = cy + R * Math.sin(b - 0.4);
    s += pa(`M${ax.toFixed(1)} ${ay.toFixed(1)} A${R} ${R} 0 0 1 ${bx2.toFixed(1)} ${by.toFixed(1)}`, 'ln', 1);
    s += bx(Math.round(x - 50), Math.round(y - 16), 100, 32, i === 3 ? 'F4' : i === 4 || i === 0 ? 'f2 ln' : 'f3 ln', [(i === 3 ? '!' : '*') + n]);
  });
  s += tx(200, 146, 'e.g. regional', 'ts') + tx(200, 159, '→ quantitative', 'ts');
  s += tx(200, 272, 'T.S. Kuhn, The Structure of Scientific Revolutions', 'ts');
  return s;
})();

const qrCentres = (() => {
  let s = tx(200, 20, 'Centres of the quantitative revolution', 'tt');
  const C = [['Univ. of Washington', 'Seattle', 'William Garrison', 'f1'], ['Univ. of Iowa', 'USA', 'Schaefer, McCarty', 'f1'], ['Lund', 'Sweden', 'Hägerstrand', 'f2'], ['Cambridge', 'England', 'Chorley, Haggett', 'f3']];
  C.forEach((c, i) => { const x = 12 + (i % 2) * 192, y = 34 + Math.floor(i / 2) * 92; s += bx(x, y, 184, 82, c[3] + ' ln', ['*' + c[0], '~' + c[1], c[2]]); });
  s += tx(200, 240, 'Blue = USA · green = Sweden · yellow = Britain', 'ts');
  return s;
})();

const haggett = (() => {
  let s = tx(200, 20, 'Haggett (1965): elements of locational analysis', 'tt');
  const X = [44, 122, 200, 278, 356];
  const lab = ['Movements', 'Networks', 'Nodes', 'Hierarchies', 'Surfaces'];
  s += ln(24, 70, 64, 70, 'ln', 1) + ln(24, 86, 64, 86, 'ln', 1) + ln(24, 102, 64, 102, 'ln', 1);
  s += ln(102, 64, 142, 76, 'ln') + ln(142, 76, 132, 110, 'ln') + ln(102, 64, 112, 104, 'ln') + ln(112, 104, 132, 110, 'ln') + [[102, 64], [142, 76], [132, 110], [112, 104]].map(p => ci(p[0], p[1], 4, 'F1')).join('');
  s += ci(200, 86, 16, 'f4 ln') + ci(200, 86, 5, 'F4') + [0, 1, 2, 3, 4, 5].map(k => { const a = k * Math.PI / 3; return ln((200 + 17 * Math.cos(a)).toFixed(0), (86 + 17 * Math.sin(a)).toFixed(0), (200 + 28 * Math.cos(a)).toFixed(0), (86 + 28 * Math.sin(a)).toFixed(0), 'ln2'); }).join('');
  s += ci(278, 66, 7, 'F4') + ci(262, 92, 5, 'F3') + ci(294, 92, 5, 'F3') + [252, 264, 276, 288, 300].map(x => ci(x, 112, 3, 'F1')).join('');
  s += pa('M330 110 Q 345 60 356 64 Q 368 68 382 110', 'ln') + pa('M338 110 Q 350 80 356 82 Q 364 84 374 110', 'ln2');
  lab.forEach((l, i) => s += tx(X[i], 140, l, 'tb'));
  const d = [['flows of', 'people, goods'], ['routes that', 'channel flows'], ['junctions', 'and centres'], ['ranks of', 'centres'], ['land use', 'and density']];
  d.forEach((t, i) => s += tx(X[i], 156, t[0], 'ts') + tx(X[i], 169, t[1], 'ts'));
  s += pa('M30 190 L370 190', 'ln', 1) + tx(200, 206, 'read left to right as one spatial system', 'ts');
  return s;
})();

/* ---------- g8-t7 ---------- */
const posHum = (() => {
  let s = rc(12, 12, 376, 30, 'f6 ln2') + tx(161, 32, 'Positivist', 'tb') + tx(314, 32, 'Humanistic', 'tb');
  const R = [['Aim', 'General laws,', 'prediction', 'Understanding', 'meaning'], ['Person', 'Rational', '“economic man”', 'Thinking, feeling', 'human being'],
    ['Method', 'Measurement,', 'statistics, models', 'Interpretation,', 'experience, texts'], ['Space', 'Geometric space', '', 'Lived place', ''], ['Base', 'Comte, Schaefer', '', 'Phenomenology,', 'existentialism']];
  R.forEach((r, i) => {
    const y = 46 + i * 46;
    s += rc(12, y, 70, 42, 'f6 ln2') + rc(86, y, 150, 42, 'f1 ln2') + rc(240, y, 148, 42, 'f2 ln2') + tx(47, y + 25, r[0], 'tb');
    const two = (x, a, b) => b ? tx(x, y + 18, a, 'ts') + tx(x, y + 32, b, 'ts') : tx(x, y + 25, a, 't');
    s += two(161, r[1], r[2]) + two(314, r[3], r[4]);
  });
  return s;
})();

const spacePlace = (() => {
  let s = tx(200, 20, 'Tuan: space becomes place', 'tt');
  s += rc(12, 40, 130, 100, 'f6 ln', 8);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) s += ci(32 + i * 30, 62 + j * 30, 3, 'F1');
  s += tx(77, 158, 'Space', 'tb') + tx(77, 172, 'abstract, open', 'ts');
  s += ln(148, 90, 244, 90, 'ln', 1) + tx(196, 80, 'experience,', 'ts') + tx(196, 108, 'meaning, memory', 'ts');
  s += rc(250, 40, 138, 100, 'f3 ln', 8) + pa('M290 110 L290 80 L319 58 L348 80 L348 110 Z', 'f4 ln') + rc(312, 88, 14, 22, 'f8 ln2', 2);
  s += tx(319, 158, 'Place', 'tb') + tx(319, 172, 'space filled with meaning', 'ts');
  s += bx(12, 190, 186, 56, 'f2 ln2', ['*Topophilia (1974)', '~love of place']);
  s += bx(206, 190, 182, 56, 'f5 ln2', ['*Relph (1976)', '~insideness / outsideness;', '~placelessness']);
  return s;
})();

const satisf = (() => {
  let s = tx(100, 20, 'Optimiser', 'tt') + tx(300, 20, 'Satisficer', 'tt');
  const pts = [[30, 60], [70, 90], [120, 50], [160, 110], [50, 150], [100, 130], [150, 170], [80, 200], [140, 210]];
  pts.forEach((p, i) => s += ci(p[0], p[1], 6, i === 6 ? 'F2' : 'f6 ln'));
  s += tx(100, 236, 'Knows every option;', 'ts') + tx(100, 249, 'picks the best (green)', 'ts');
  s += ln(200, 36, 200, 262, 'dash');
  pts.forEach((p, i) => { const x = p[0] + 200; s += ci(x, p[1], 6, i < 4 ? (i === 3 ? 'F3' : 'f6 ln') : 'f6 ln2'); });
  s += pa('M222 40 L380 40 L380 125 L222 125 Z', 'dash');
  s += tx(226, 118, 'known options', 'ts', 'start');
  s += tx(300, 236, 'Limited information; stops at', 'ts') + tx(300, 249, 'first “good enough” (yellow)', 'ts');
  s += tx(200, 274, 'Herbert Simon: bounded rationality · Wolpert (1964)', 'ts');
  return s;
})();

const philos = (() => {
  let s = '';
  const B = [[90, 52, ['*Phenomenology', '~Husserl: lived experience']], [310, 52, ['*Existentialism', '~meaning made by people']],
    [90, 228, ['*Idealism', '~Guelke: rethink actors’ thoughts']], [310, 228, ['*Pragmatism', '~knowledge through action']]];
  B.forEach(b => s += ln(200, 140, b[0], b[1], 'ln2'));
  s += ci(200, 140, 56, 'F2') + tx(200, 136, 'Humanistic', 'tw') + tx(200, 152, 'geography', 'tw');
  B.forEach(b => s += bx(b[0] - 80, b[1] - 24, 160, 48, 'f2 ln2', b[2]));
  s += tx(200, 272, 'Tuan (1976) · Buttimer: lifeworld · Ley &amp; Samuels (1978)', 'ts');
  return s;
})();

/* ---------- g8-t8 ---------- */
const circuits = (() => {
  let s = tx(200, 20, 'Harvey: circuits of capital (simplified)', 'tt');
  s += bx(110, 36, 180, 56, 'F4', ['!Primary circuit', '!production of goods']);
  s += bx(12, 160, 170, 64, 'f3 ln', ['*Secondary circuit', '~built environment:', '~housing, roads, factories']);
  s += bx(218, 160, 170, 64, 'f1 ln', ['*Tertiary circuit', '~science, technology,', '~education, health']);
  s += ln(150, 94, 100, 156, 'ln', 1) + ln(250, 94, 300, 156, 'ln', 1);
  s += tx(200, 118, 'over-accumulation', 'tb') + tx(200, 132, '→ capital switches', 'ts');
  s += tx(200, 246, 'Finance and the state channel the switch; crises', 'ts') + tx(200, 260, 'reshape cities and regions (uneven development)', 'ts');
  return s;
})();

const modPost = (() => {
  let s = rc(12, 12, 376, 30, 'f6 ln2') + tx(161, 32, 'Modern / positivist', 'tb') + tx(314, 32, 'Postmodern', 'tb');
  const R = [['Theory', 'Grand theory', '(metanarrative)', 'Incredulity towards', 'metanarratives'], ['Truth', 'One objective', 'truth', 'Many truths,', 'many voices'],
    ['Focus', 'Order, general laws', '', 'Difference, “the other”,', 'local knowledge'], ['Thinkers', 'Comte; spatial', 'science', 'Lyotard, Derrida,', 'Foucault'], ['Geog.', 'Haggett, Bunge', '', 'Soja (1989), Dear,', 'Gregory (1994)']];
  R.forEach((r, i) => {
    const y = 46 + i * 46;
    s += rc(12, y, 70, 42, 'f6 ln2') + rc(86, y, 150, 42, 'f1 ln2') + rc(240, y, 148, 42, 'f5 ln2') + tx(47, y + 25, r[0], 'tb');
    const two = (x, a, b) => b ? tx(x, y + 18, a, 'ts') + tx(x, y + 32, b, 'ts') : tx(x, y + 25, a, 't');
    s += two(161, r[1], r[2]) + two(314, r[3], r[4]);
  });
  return s;
})();

const feminist = (() => {
  let s = tx(200, 20, 'Feminist geography: gendered space', 'tt');
  s += rc(12, 36, 182, 120, 'f1 ln', 8) + rc(206, 36, 182, 120, 'f4 ln', 8);
  s += tx(103, 58, 'Public sphere', 'tb') + tx(103, 76, 'paid work, city centre,', 'ts') + tx(103, 89, 'politics', 'ts') + tx(103, 112, 'long coded as', 'ts') + tx(103, 126, '“male” space', 'tb');
  s += tx(297, 58, 'Private sphere', 'tb') + tx(297, 76, 'home, care, unpaid work,', 'ts') + tx(297, 89, 'suburb', 'ts') + tx(297, 112, 'long coded as', 'ts') + tx(297, 126, '“female” space', 'tb');
  s += `<line x1="250" y1="170" x2="150" y2="170" class="hot" marker-end="url(#arr)"/><line x1="150" y1="170" x2="250" y2="170" class="hot" marker-end="url(#arr)"/>`;
  s += tx(200, 190, 'Feminists question this divide', 'ts');
  s += bx(12, 204, 376, 56, 'f6 ln2', ['*Themes: women’s work, mobility, safety, access', '~Monk &amp; Hanson (1982): “half of the human” was missing']);
  return s;
})();

const radical = (() => {
  let s = tx(200, 20, 'Why radical geography arose (late 1960s)', 'tt');
  const C = ['Poverty', 'Racism', 'Vietnam war', 'Urban crisis'];
  C.forEach((c, i) => { const x = 12 + i * 95; s += bx(x, 36, 88, 36, 'f4 ln2', ['*' + c]); s += ln(x + 44, 72, 200, 100, 'ln2'); });
  s += bx(90, 100, 220, 44, 'F4', ['!Spatial science ignored', '!the structures behind them']);
  s += ln(200, 144, 200, 162, 'ln', 1);
  s += bx(12, 164, 120, 66, 'f3 ln2', ['*Antipode', '~1969, Clark Univ.', '~Richard Peet']);
  s += bx(140, 164, 120, 66, 'f3 ln2', ['*Bunge', '~Detroit Geog.', '~Expedition']);
  s += bx(268, 164, 120, 66, 'f3 ln2', ['*Harvey', '~Social Justice and', '~the City (1973)']);
  s += tx(200, 254, 'Marxist tools: mode of production, class, capital', 'ts');
  return s;
})();

/* ---------- g8-t9 ---------- */
const indians = (() => {
  let s = tx(200, 20, 'Indian geographers: who did what', 'tt');
  const P = [['S.P. Chatterjee', 'National Atlas Org. (1956)', '→ NATMO, Kolkata'], ['R.L. Singh', 'BHU; India: A Regional', 'Geography (1971)'], ['Moonis Raza', 'CSRD, JNU;', 'regional development'],
    ['Mohammad Shafi', 'Aligarh; land use,', 'agricultural efficiency'], ['V.L.S. Prakasa Rao', 'regional planning,', 'planning regions'], ['O.H.K. Spate', 'India and Pakistan', '(1954) — not Indian']];
  P.forEach((p, i) => { const x = 12 + (i % 2) * 192, y = 32 + Math.floor(i / 2) * 76; s += bx(x, y, 184, 68, i === 5 ? 'f6 ln2' : 'f3 ln2', ['*' + p[0], '~' + p[1], '~' + p[2]]); });
  return s;
})();

const triang = (() => {
  let s = tx(200, 20, 'Principle of triangulation (GTS)', 'tt');
  const A = [60, 210], B = [190, 210], C = [140, 90], Dp = [280, 110], E = [330, 220];
  s += pa(`M${A} L${B} L${C} Z`, 'f2 ln') + pa(`M${C} L${B} L${Dp} Z`, 'f3 ln') + pa(`M${B} L${E} L${Dp} Z`, 'f1 ln');
  s += ln(60, 210, 190, 210, 'hot');
  [[A, 'A'], [B, 'B'], [C, 'C'], [Dp, 'D'], [E, 'E']].forEach(([p, l]) => s += ci(p[0], p[1], 4, 'F4') + tx(p[0], p[1] + (l === 'C' || l === 'D' ? -10 : 20), l, 'tb'));
  s += tx(125, 246, 'Baseline AB measured', 'ts') + tx(125, 258, 'on the ground', 'ts');
  s += tx(86, 196, 'α', 'tb') + tx(170, 196, 'β', 'tb');
  s += bx(12, 32, 120, 40, 'f6 ln2', ['~Measure angles α, β', '~→ compute AC, BC']);
  s += bx(268, 30, 120, 40, 'f6 ln2', ['~Each new side is the', '~base of the next']);
  s += tx(270, 254, 'Lambton (1802) → Everest', 'ts');
  return s;
})();

const works = (() => {
  let s = tx(200, 20, 'Landmarks of modern Indian geography', 'tt');
  s += ln(60, 36, 60, 246, 'ln');
  const L = [['1767', 'Survey of India set up'], ['1926', 'Indian Geographical Society, Madras'], ['1946', 'NGSI, Varanasi (BHU)'], ['1954', 'Spate: India and Pakistan'], ['1956', 'National Atlas Organisation'], ['1971', 'R.L. Singh: India: A Regional Geog.']];
  L.forEach((l, i) => { const y = 40 + i * 34; s += ci(60, y + 14, 5, 'F1') + tx(48, y + 18, l[0], 'tb', 'end') + rc(72, y, 316, 28, 'f3 ln2', 5) + tx(82, y + 18, l[1], 't', 'start'); });
  return s;
})();

Object.assign(window.NETDATA.dmore, {
  'g8-t1': [
    D('The Puranic world: seven dvipas', 'पौराणिक विश्व: सात द्वीप', 306, dvipa,
      'The Puranas picture the world as seven concentric continents separated by seven oceans, with Jambudvipa and Mount Meru at the centre.',
      'पुराणों में पृथ्वी सात संकेंद्रित द्वीपों (महाद्वीपों) के रूप में — जम्बू, प्लक्ष, शाल्मलि, कुश, क्रौंच, शाक, पुष्कर — जो सात समुद्रों से अलग हैं; केंद्र में जम्बूद्वीप और मेरु पर्वत।'),
    D('Aristotle: climatic zones and the spherical earth', 'अरस्तू: जलवायु कटिबंध और गोल पृथ्वी', 254, aristotle,
      'Aristotle thought only the temperate zones habitable, and proved the earth is a sphere from its curved shadow on the moon during a lunar eclipse.',
      'अरस्तू के अनुसार उष्ण (torrid) और शीत (frigid) कटिबंध निर्जन, केवल शीतोष्ण कटिबंध बसने योग्य। चंद्रग्रहण में चंद्रमा पर पृथ्वी की छाया सदा वक्र होती है — इससे सिद्ध कि पृथ्वी गोल है।'),
    D('Arab geographers and their contributions', 'अरब भूगोलवेत्ता और उनका योगदान', 286, arabs,
      'Five Arab scholars to match with their works.',
      'अल-मसूदी ("अरबों का हेरोडोटस"), अल-बिरूनी (किताब-उल-हिंद, भारत पर), अल-इदरीसी (सिसिली के राजा रोजर द्वितीय के लिए मानचित्र), इब्न बतूता (रिहला; भारत आया), इब्न खलदून (मुकद्दिमा; पर्यावरण मानव चरित्र को प्रभावित करता है)। इन्होंने यूरोप के "अंधकार युग" में यूनानी ज्ञान बचाया।')
  ],
  'g8-t2': [
    D('Kant’s classification of sciences', 'कांट का विज्ञानों का वर्गीकरण', 244, kant,
      'Systematic sciences classify things by kind; history studies them in time; geography studies them in space.',
      'कांट: तार्किक/क्रमबद्ध विज्ञान वस्तुओं को प्रकार के अनुसार वर्गीकृत करते हैं (वनस्पति विज्ञान, भूविज्ञान); इतिहास काल में (कालक्रमिक), भूगोल स्थान में (स्थानिक/कोरोलॉजिकल) अध्ययन करता है — दोनों मिलकर समग्र प्रत्यक्ष ज्ञान।'),
    D('Varenius: general and special geography', 'वेरेनियस: सामान्य और विशेष भूगोल', 294, varenius,
      'Varenius split geography into general (whole earth) and special (regions) — the root of systematic vs regional geography.',
      'वेरेनियस (Geographia Generalis, 1650): सामान्य भूगोल — पूरी पृथ्वी के नियम (निरपेक्ष, सापेक्ष, तुलनात्मक भाग); विशेष भूगोल — विशेष प्रदेशों का वर्णन (खगोलीय, स्थलीय, मानवीय गुण)। यहीं से क्रमबद्ध बनाम प्रादेशिक द्वैतवाद।'),
    D('Ratzel: a mind-chart', 'रैट्ज़ेल: मानस-चित्र', 300, ratzel,
      'Ratzel’s main works and ideas around one centre.',
      'रैट्ज़ेल (1844–1904): Anthropogeographie (1882, 1891), Politische Geographie (1897), राज्य का जैविक सिद्धांत, लेबेन्सराउम (1901), डार्विन का प्रभाव; शिष्या सेम्पल ने नियतिवाद अमेरिका पहुँचाया। "आधुनिक मानव भूगोल के जनक"।'),
    D('Hettner’s chorology', 'हेटनर का स्थानिक (कोरोलॉजिकल) दृष्टिकोण', 282, hettner,
      'Each region is a unique combination of interrelated features; geography studies how areas differ.',
      'हेटनर: प्रत्येक प्रदेश उच्चावच, जलवायु, वनस्पति और मानव-अर्थव्यवस्था का अनूठा संयोजन है; भूगोल क्षेत्रीय विभेदन (स्थानों का भिन्न होना) का अध्ययन है। उन्होंने Geographische Zeitschrift (1895) शुरू की; हार्टशॉर्न (1939) उनसे प्रभावित।')
  ],
  'g8-t3': [
    D('Vidal de la Blache: a mind-chart', 'विडाल डी ला ब्लाश: मानस-चित्र', 300, vidal,
      'Vidal’s key ideas (genre de vie, pays, milieu) and works.',
      'विडाल डी ला ब्लाश (1845–1918): मुख्य विचार — genre de vie (जीवन-पद्धति), pays (छोटे स्थानीय प्रदेश), milieu (परिवेश); कृतियाँ — Tableau de la Géographie de la France (1903), Principes de Géographie Humaine (1922, डी मार्टोन द्वारा संपादित); पत्रिका Annales de Géographie (1891)।'),
    D('Possibilism as a choice diagram', 'संभववाद: चयन का चित्र', 280, febvre,
      'Nature opens several possibilities; people choose one according to their culture, history and technique.',
      'प्रकृति अनेक संभावनाएँ देती है; मनुष्य अपनी संस्कृति, इतिहास और तकनीक के अनुसार उनमें से चुनता है। लुसियन फ़ेब्रे: "कहीं आवश्यकताएँ नहीं, हर जगह संभावनाएँ हैं; और मनुष्य, संभावनाओं का स्वामी, उनके उपयोग का निर्णायक है।"'),
    D('The French school family', 'फ्रांसीसी संप्रदाय का परिवार', 258, frTree,
      'Vidal’s followers and their landmark works, with Febvre and Reclus alongside.',
      'विडाल के अनुयायी: ब्रून्स (La Géographie Humaine, 1910), डिमांजियाँ (La Plaine Picarde, 1905), डी मार्टोन (भौतिक भूगोल, शुष्कता सूचकांक), मैक्स सोर (मानव पारिस्थितिकी)। साथ में: फ़ेब्रे (इतिहासकार, "संभववाद" शब्द) और रेक्लू (Nouvelle Géographie Universelle, 19 खंड; अराजकतावादी)।')
  ],
  'g8-t4': [
    D('The British school', 'ब्रिटिश संप्रदाय', 256, british,
      'Four British geographers and their main contributions.',
      'मैकिंडर (ऑक्सफ़ोर्ड में रीडर 1887; "Geographical Pivot of History" 1904), हर्बर्टसन (प्राकृतिक प्रदेश 1905 — जलवायु व वनस्पति), फ़्ल्यूर (मानव प्रदेश), डडली स्टैम्प (ब्रिटेन का भूमि उपयोग सर्वेक्षण, 1930 का दशक)।'),
    D('The American school: a timeline', 'अमेरिकी संप्रदाय: समयरेखा', 282, american,
      'From Davis’s cycle (1899) to Hartshorne’s Nature of Geography (1939).',
      'डेविस (1899, अपरदन चक्र), सेम्पल (1911, Influences of Geographic Environment), हंटिंगटन (1915, Civilization and Climate), बैरोज़ (1923, मानव पारिस्थितिकी), सॉयर (1925, Morphology of Landscape), हार्टशॉर्न (1939, The Nature of Geography)।'),
    D('Davis’s trio: structure, process, stage', 'डेविस की त्रयी: संरचना, प्रक्रम, अवस्था', 272, trilogy,
      'For Davis, every landscape is a function of structure, process and stage.',
      'डेविस के अनुसार भूदृश्य = संरचना (चट्टान का प्रकार व विन्यास), प्रक्रम (नदियाँ, अपक्षय आदि) और अवस्था (युवा, प्रौढ़, वृद्ध) का फलन।')
  ],
  'g8-t5': [
    D('Stop-and-go determinism as a traffic signal', 'रुको-और-जाओ नियतिवाद: ट्रैफ़िक संकेत', 282, stopGo,
      'Griffith Taylor: man, like a traffic policeman, can stop, slow or speed development but cannot change the direction set by nature.',
      'ग्रिफ़िथ टेलर: मनुष्य ट्रैफ़िक पुलिस की तरह विकास को रोक, धीमा या तेज़ कर सकता है, पर प्रकृति द्वारा तय दिशा नहीं बदल सकता (नव-नियतिवाद)।'),
    D('Probabilism', 'संभाव्यतावाद', 284, probab,
      'Spate: nature makes some responses more probable than others but decides nothing. Bars are illustrative.',
      'ओ.एच.के. स्पेट: प्रकृति निर्णय नहीं करती, पर कुछ मानवीय प्रतिक्रियाओं को अधिक संभावित बनाती है — जैसे गीले समतल डेल्टा में धान की खेती सबसे संभावित। स्तंभ उदाहरण मात्र।'),
    D('Two lineages: determinism and possibilism', 'दो परंपराएँ: नियतिवाद और संभववाद', 276, lineage,
      'Thinkers in each tradition from earliest to latest.',
      'नियतिवाद: हिप्पोक्रेटीज़, अरस्तू → इब्न खलदून → मॉन्टेस्क्यू → रैट्ज़ेल → सेम्पल, हंटिंगटन। संभववाद: विडाल → फ़ेब्रे (शब्द दिया) → ब्रून्स → बोमन → सॉयर (सांस्कृतिक अर्थ में)।')
  ],
  'g8-t6': [
    D('An open system with feedback', 'प्रतिपुष्टि सहित खुला तंत्र', 306, openSys,
      'Inputs enter, pass through stores and flows, and leave as outputs; feedback adjusts the system. A closed system exchanges energy only.',
      'खुला तंत्र: ऊर्जा व पदार्थ के निवेश (inputs) भंडारों और प्रवाहों से गुज़रकर निर्गत (outputs) बनते हैं; प्रतिपुष्टि (feedback) तंत्र को समायोजित करती है — ऋणात्मक प्रतिपुष्टि संतुलन बनाए रखती है। बंद तंत्र केवल ऊर्जा का विनिमय करता है। बर्टलैन्फ़ी; चोर्ली व केनेडी (1971)।'),
    D('Kuhn’s cycle of paradigm change', 'कुह्न का प्रतिमान परिवर्तन चक्र', 282, kuhn,
      'Normal science → anomalies → crisis → revolution → new paradigm → normal science again.',
      'टी.एस. कुह्न (1962): सामान्य विज्ञान → विसंगतियाँ → संकट → क्रांति → नया प्रतिमान → फिर सामान्य विज्ञान। भूगोल में उदाहरण: प्रादेशिक भूगोल से मात्रात्मक क्रांति।'),
    D('Centres of the quantitative revolution', 'मात्रात्मक क्रांति के केंद्र', 250, qrCentres,
      'Four universities and the people linked to them.',
      'वॉशिंगटन विश्वविद्यालय, सिएटल (विलियम गैरिसन); आयोवा (शेफ़र, मैकार्टी); लुंड, स्वीडन (हैगरस्ट्रैंड); कैम्ब्रिज, इंग्लैंड (चोर्ली, हैगेट)।'),
    D('Haggett’s elements of locational analysis', 'हैगेट के अवस्थितिक विश्लेषण के तत्व', 216, haggett,
      'Movements, networks, nodes, hierarchies and surfaces (Locational Analysis in Human Geography, 1965).',
      'हैगेट (1965): गतियाँ (लोगों/वस्तुओं के प्रवाह) → जाल (मार्ग) → नोड (संधि-स्थल, केंद्र) → पदानुक्रम (केंद्रों के स्तर) → सतहें (भूमि उपयोग, घनत्व)।')
  ],
  'g8-t7': [
    D('Positivist vs humanistic geography', 'प्रत्यक्षवादी बनाम मानववादी भूगोल', 280, posHum,
      'Laws and measurement versus meaning and experience.',
      'प्रत्यक्षवादी: सामान्य नियम व पूर्वानुमान, तर्कसंगत "आर्थिक मानव", मापन व सांख्यिकी, ज्यामितीय स्थान (कॉम्ट, शेफ़र)। मानववादी: अर्थ की समझ, सोचने-महसूस करने वाला मनुष्य, व्याख्या व अनुभव, जिया हुआ स्थान (घटनाक्रिया विज्ञान, अस्तित्ववाद)।'),
    D('Space becomes place', 'स्थान (space) से स्थल (place)', 256, spacePlace,
      'For Tuan, space turns into place when filled with experience and meaning; Relph adds insideness and placelessness.',
      'यी-फ़ू तुआन: अमूर्त स्थान (space) अनुभव, अर्थ और स्मृति से भरकर "स्थल" (place) बनता है; Topophilia (1974) = स्थान-प्रेम। एडवर्ड रेल्फ़ (1976): अंदरूनीपन/बाहरीपन और "स्थलहीनता" (placelessness)।'),
    D('Optimiser vs satisficer', 'अनुकूलक बनाम संतोषक', 284, satisf,
      'The economic man knows all options and picks the best; real people see only some options and accept the first good-enough one.',
      'आर्थिक मानव सभी विकल्प जानता है और सर्वश्रेष्ठ चुनता है; वास्तविक मनुष्य सीमित सूचना में कुछ ही विकल्प देखता है और पहला "पर्याप्त अच्छा" विकल्प चुन लेता है — हर्बर्ट साइमन का सीमित तर्कसंगतता (bounded rationality), वोल्पर्ट (1964)।'),
    D('Philosophies behind humanistic geography', 'मानववादी भूगोल के दर्शन', 282, philos,
      'Phenomenology, existentialism, idealism and pragmatism.',
      'मानववादी भूगोल के दार्शनिक आधार: घटनाक्रिया विज्ञान (हुसर्ल — जिया अनुभव), अस्तित्ववाद (अर्थ मनुष्य बनाता है), आदर्शवाद (गुएल्के — कर्ता के विचारों को फिर से सोचना), व्यवहारवाद/प्रैग्मैटिज़्म (क्रिया से ज्ञान)।')
  ],
  'g8-t8': [
    D('Harvey’s circuits of capital (simplified)', 'हार्वे के पूँजी परिपथ (सरलीकृत)', 270, circuits,
      'When the primary circuit over-accumulates, capital switches into the built environment and into science, technology and social spending.',
      'हार्वे: प्राथमिक परिपथ (वस्तुओं का उत्पादन) में अति-संचय होने पर पूँजी द्वितीयक परिपथ (निर्मित पर्यावरण — मकान, सड़कें, कारखाने) और तृतीयक परिपथ (विज्ञान-तकनीक, शिक्षा, स्वास्थ्य) में स्थानांतरित होती है; इससे शहर और प्रदेश असमान रूप से बदलते हैं।'),
    D('Modern vs postmodern thinking', 'आधुनिक बनाम उत्तर-आधुनिक चिंतन', 280, modPost,
      'Grand theory and one truth versus many voices, difference and local knowledge.',
      'आधुनिक/प्रत्यक्षवादी: महावृत्तांत (grand theory), एक वस्तुनिष्ठ सत्य, सामान्य नियम। उत्तर-आधुनिक: महावृत्तांतों के प्रति अविश्वास (ल्योतार), अनेक सत्य व आवाज़ें, भिन्नता, "अन्य", स्थानीय ज्ञान — देरिदा, फूको; भूगोल में सोजा (1989), डियर, ग्रेगरी (1994)।'),
    D('Feminist geography: public and private space', 'नारीवादी भूगोल: सार्वजनिक और निजी स्थान', 270, feminist,
      'Feminist geographers question the old split of “male” public space and “female” private space.',
      'पुराना विभाजन: सार्वजनिक क्षेत्र (वेतनयुक्त काम, नगर केंद्र, राजनीति) "पुरुष" का और निजी क्षेत्र (घर, देखभाल, अवैतनिक काम, उपनगर) "स्त्री" का माना गया। नारीवादी भूगोल इस पर प्रश्न उठाता है; विषय — स्त्रियों का काम, गतिशीलता, सुरक्षा, पहुँच।'),
    D('Why radical geography arose', 'आमूलवादी भूगोल क्यों उभरा', 264, radical,
      'Social crises of the late 1960s led to Antipode, the Detroit expedition and Harvey’s turn.',
      '1960 के दशक के अंत में गरीबी, नस्लवाद, वियतनाम युद्ध और नगरीय संकट; स्थानिक विज्ञान ने इनके पीछे की संरचनाओं को अनदेखा किया → Antipode (1969, क्लार्क विश्वविद्यालय, रिचर्ड पीट), बंज का डेट्रॉइट भौगोलिक अभियान, हार्वे की Social Justice and the City (1973)।')
  ],
  'g8-t9': [
    D('Indian geographers: who did what', 'भारतीय भूगोलवेत्ता: किसने क्या किया', 264, indians,
      'Six names to match with their institutions and fields.',
      'एस.पी. चटर्जी (राष्ट्रीय एटलस संगठन 1956 → NATMO), आर.एल. सिंह (BHU; India: A Regional Geography 1971), मूनिस रज़ा (CSRD, JNU; प्रादेशिक विकास), मोहम्मद शफ़ी (अलीगढ़; भूमि उपयोग, कृषि दक्षता), वी.एल.एस. प्रकाश राव (प्रादेशिक नियोजन), ओ.एच.के. स्पेट (India and Pakistan, 1954 — भारतीय नहीं)।'),
    D('How triangulation works', 'त्रिभुजन कैसे काम करता है', 270, triang,
      'A carefully measured baseline plus measured angles gives every other side; each new side becomes the base of the next triangle.',
      'ज़मीन पर सावधानी से नापी गई आधार रेखा AB और कोण α, β नापकर AC, BC की गणना होती है; हर नई भुजा अगले त्रिभुज का आधार बनती है। इसी से महान त्रिकोणमितीय सर्वेक्षण (लैम्बटन 1802, फिर एवरेस्ट) ने भारत को नापा।'),
    D('Landmarks of modern Indian geography', 'आधुनिक भारतीय भूगोल के पड़ाव', 252, works,
      'Survey, societies, atlas and classic books in time order.',
      'समय क्रम: 1767 भारतीय सर्वेक्षण; 1926 इंडियन ज्योग्राफ़िकल सोसाइटी (मद्रास); 1946 NGSI (वाराणसी); 1954 स्पेट की India and Pakistan; 1956 राष्ट्रीय एटलस संगठन; 1971 आर.एल. सिंह की India: A Regional Geography।')
  ]
});
})();
