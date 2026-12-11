/* Extra diagrams — Unit VII: Cultural, Social and Political Geography */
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


/* ---------- g7-t1 ---------- */
const realms = (() => {
  let s = tx(200, 20, 'Major cultural realms (schematic)', 'tt');
  s += rc(12, 30, 376, 212, 'f7', 14);
  const B = [[105, 44, 170, 'Western / European', '~Christian, Indo-European', 'f1 ln2'], [300, 44, 160, 'East Asian', '~Sinic: China, Japan, Korea', 'f3 ln2'],
    [140, 108, 170, 'Islamic', '~SW Asia and North Africa', 'f2 ln2'], [300, 108, 120, 'Indic', '~South Asia', 'f4 ln2'],
    [80, 174, 124, 'Latin American', '~Iberian + indigenous', 'f5 ln2'], [204, 174, 116, 'Sub-Saharan', '~African realm', 'f8 ln2'],
    [324, 174, 116, 'South-East Asian', '~mixed influences', 'f6 ln2']];
  B.forEach(b => s += bx(b[0] - b[2] / 2, b[1], b[2], 54, b[5], ['*' + b[3], b[4]]));
  s += tx(200, 262, 'Different authors draw slightly different realms', 'ts');
  return s;
})();

const hearths = (() => {
  let s = tx(200, 20, 'Culture hearths: where cultures began', 'tt');
  s += rc(12, 32, 250, 196, 'f6', 10) + rc(270, 32, 118, 196, 'f6', 10);
  s += tx(137, 50, 'Old World — river valleys', 'tb') + tx(329, 50, 'New World', 'tb');
  const O = [['Mesopotamia', 'Tigris–Euphrates'], ['Nile valley', 'Egypt'], ['Indus valley', 'Indus river system'], ['Huang He valley', 'North China']];
  O.forEach((o, i) => { const x = 22 + (i % 2) * 120, y = 62 + Math.floor(i / 2) * 78; s += bx(x, y, 110, 66, 'f7 ln2', ['*' + o[0], '~' + o[1]]); });
  s += bx(280, 62, 98, 66, 'f2 ln2', ['*Mesoamerica', '~Mexico, Central', '~America']) + bx(280, 140, 98, 66, 'f2 ln2', ['*Andes', '~South America']);
  s += pa('M137 232 L137 250', 'ln', 1) + tx(200, 266, 'Ideas then diffuse outward from each hearth', 'ts');
  return s;
})();

const accult = (() => {
  let s = '';
  s += tx(100, 22, 'Acculturation', 'tt') + tx(300, 22, 'Assimilation', 'tt');
  s += ci(75, 100, 50, 'f1 ln') + ci(130, 100, 50, 'f3 ln') + `<path d="M102.5 58 A50 50 0 0 1 102.5 142 A50 50 0 0 1 102.5 58 Z" class="f2"/>`;
  s += tx(58, 104, 'A', 'tb') + tx(148, 104, 'B', 'tb') + tx(102, 104, 'shared', 'ts');
  s += tx(100, 172, 'A adopts some traits of B', 'ts') + tx(100, 186, 'but keeps its own identity', 'ts');
  s += ci(300, 100, 58, 'f3 ln') + ci(300, 100, 18, 'f1 ln2') + tx(300, 104, 'A', 'tb') + tx(300, 140, 'B', 'tb');
  s += ln(226, 100, 278, 100, 'ln', 1);
  s += tx(300, 172, 'A is fully absorbed into B;', 'ts') + tx(300, 186, 'distinct identity disappears', 'ts');
  s += ln(200, 36, 200, 196, 'dash');
  s += bx(12, 204, 376, 40, 'f6 ln2', ['*Cultural ecology', '~study of how a culture uses and adapts to its environment']);
  return s;
})();

const tylor = (() => {
  let s = ci(200, 140, 58, 'F1') + tx(200, 130, 'Culture', 'tw') + tx(200, 146, '“complex', 'tw') + tx(200, 160, 'whole”', 'tw');
  const W = ['Knowledge', 'Belief', 'Art', 'Morals', 'Law', 'Custom', 'Habits acquired'];
  W.forEach((w, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / 7, x = 200 + 130 * Math.cos(a), y = 140 + 100 * Math.sin(a);
    s += ln((200 + 60 * Math.cos(a)).toFixed(0), (140 + 60 * Math.sin(a)).toFixed(0), (200 + 100 * Math.cos(a)).toFixed(0), (140 + 78 * Math.sin(a)).toFixed(0), 'ln2');
    s += bx(Math.round(x - 52), Math.round(y - 15), 104, 30, 'f3 ln2', ['*' + w]);
  });
  s += tx(200, 272, 'E.B. Tylor, Primitive Culture (1871): culture is learned', 'ts') + tx(200, 286, 'as a member of society, not inherited', 'ts');
  return s;
})();

/* ---------- g7-t2 ---------- */
const hairNose = (() => {
  let s = tx(200, 20, 'Older physical criteria: hair and nose', 'tt');
  const H = [['Leiotrichi', 'straight hair'], ['Cymotrichi', 'wavy hair'], ['Ulotrichi', 'woolly hair']];
  H.forEach((h, i) => {
    const x = 70 + i * 130;
    for (let k = -1; k <= 1; k++) {
      const X = x + k * 12;
      let d = `M${X} 40 `;
      if (i === 0) d += `L${X} 90`;
      if (i === 1) d += `Q${X + 8} 48 ${X} 56 Q${X - 8} 64 ${X} 72 Q${X + 8} 80 ${X} 90`;
      if (i === 2) d += 'q5 2 3 5 q-5 2 0 5 '.repeat(5);
      s += `<path d="${d}" class="ln"/>`;
    }
    s += tx(x, 110, h[0], 'tb') + tx(x, 124, h[1], 'ts');
  });
  s += ln(12, 140, 388, 140, 'ln2');
  const N = [['Leptorrhine', 'narrow nose', 8], ['Mesorrhine', 'medium nose', 14], ['Platyrrhine', 'broad nose', 22]];
  N.forEach((n, i) => {
    const x = 70 + i * 130;
    s += pa(`M${x} 160 L${x - n[2]} 210 Q${x} 220 ${x + n[2]} 210 Z`, 'f8 ln');
    s += tx(x, 236, n[0], 'tb') + tx(x, 250, n[1], 'ts');
  });
  s += tx(200, 272, 'Used in old racial schemes; today race is seen as weak', 'ts');
  return s;
})();

const taylorZones = (() => {
  let s = tx(200, 20, 'Griffith Taylor: zones and strata (1937)', 'tt');
  const C = ['f6', 'f8', 'f3', 'f2', 'F1'];
  [110, 88, 66, 44, 22].forEach((r, i) => s += ci(160, 140, r, C[i] + ' ln2'));
  s += tx(160, 144, 'cradle', 'tw');
  s += tx(160, 46, 'oldest wave', 'ts') + tx(160, 70, 'older', 'ts') + tx(160, 92, 'newer', 'ts');
  [0, 1, 2].forEach(k => s += ln(160 + 24 + k * 30, 140 - 6, 160 + 52 + k * 30, 140 - 6, 'ln', 1));
  s += bx(282, 48, 106, 56, 'F1', ['!Centre:', '!newest, most', '!advanced group']);
  s += bx(282, 176, 106, 56, 'f6 ln2', ['*Margins:', '~earliest groups', '~pushed outward']);
  s += tx(200, 270, 'Waves spread out from Central Asia (schematic)', 'ts');
  return s;
})();

const raceEth = (() => {
  let s = rc(12, 12, 376, 30, 'f6 ln2') + tx(161, 32, 'Race (older idea)', 'tb') + tx(314, 32, 'Ethnicity', 'tb');
  const R = [['Basis', 'Inherited physical traits', '', 'Shared culture and identity', ''], ['Markers', 'Skin, hair, head and', 'nose shape, stature', 'Language, religion,', 'ancestry, homeland'],
    ['Nature', 'Biological (now seen', 'as weak, social)', 'Cultural, self-chosen', 'and learned'], ['Example', 'Caucasoid, Mongoloid,', 'Negroid', 'Bengali, Naga, Tamil,', 'Kurd, Basque']];
  R.forEach((r, i) => {
    const y = 46 + i * 48;
    s += rc(12, y, 70, 44, 'f6 ln2') + rc(86, y, 150, 44, 'f4 ln2') + rc(240, y, 148, 44, 'f2 ln2') + tx(47, y + 26, r[0], 'tb');
    const two = (x, a, b) => b ? tx(x, y + 19, a, 'ts') + tx(x, y + 33, b, 'ts') : tx(x, y + 26, a, 'ts');
    s += two(161, r[1], r[2]) + two(314, r[3], r[4]);
  });
  s += tx(200, 254, 'Genetic variation within groups exceeds that between them', 'ts');
  return s;
})();

const risleyGuha = (() => {
  let s = tx(105, 22, 'H.H. Risley — 7 types', 'tb') + tx(298, 22, 'B.S. Guha — 6 elements', 'tb');
  ['Turko-Iranian', 'Indo-Aryan', 'Scytho-Dravidian', 'Aryo-Dravidian', 'Mongolo-Dravidian', 'Mongoloid', 'Dravidian'].forEach((t, i) => s += bx(20, 32 + i * 32, 170, 28, 'f3 ln2', [t]));
  ['Negrito', 'Proto-Australoid', 'Mongoloid', 'Mediterranean', 'Western Brachycephals', 'Nordic'].forEach((t, i) => s += bx(210, 32 + i * 32, 176, 28, 'f1 ln2', [(i + 1) + ' ' + t]));
  s += tx(298, 238, 'based on 1931 Census', 'ts') + tx(298, 252, 'numbered in order of arrival', 'ts');
  s += tx(200, 276, 'Risley: mixed “type” names · Guha: racial elements', 'ts');
  return s;
})();

/* ---------- g7-t3 ---------- */
const langTree = (() => {
  let s = bx(130, 8, 140, 30, 'F1', ['!Languages of India']);
  const F = [[54, 'Indo-|European', '~78%', 'f1', ['*Indo-Aryan', 'Hindi', 'Bengali', 'Marathi', 'Gujarati', 'Punjabi, Odia']],
    [148, 'Dravidian', '~19.6%', 'f2', ['Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Gondi', 'Kurukh']],
    [242, 'Austro-|Asiatic', '~1.1%', 'f3', ['*Munda', 'Santhali', 'Mundari, Ho', '*Mon-Khmer', 'Khasi']],
    [336, 'Tibeto-|Burman', '~1%', 'f5', ['Bodo', 'Manipuri', '(Meitei)', 'Naga', 'Mizo']]];
  F.forEach(f => {
    s += pa(`M200 38 L200 50 L${f[0]} 50 L${f[0]} 62`, 'ln2');
    s += bx(f[0] - 45, 62, 90, 54, f[3] + ' ln', [...f[1].split('|').map(x => '*' + x), f[2]]);
    s += ln(f[0], 116, f[0], 124, 'ln2') + rc(f[0] - 45, 124, 90, 120, f[3] + ' ln2');
    f[4].forEach((l, k) => s += tx(f[0], 142 + k * 19, l[0] === '*' ? l.slice(1) : l, l[0] === '*' ? 'tb' : 't'));
  });
  s += tx(200, 262, 'Share of speakers, Census 2011 · Tibeto-Burman is', 'ts') + tx(200, 276, 'part of the Sino-Tibetan family', 'ts');
  return s;
})();

const relDiff = (() => {
  let s = tx(200, 20, 'Hearths and spread of universalising religions', 'tt');
  const rows = [['Christianity', 'Palestine', 'f1', ['Europe', 'Americas', 'Africa, Oceania']], ['Islam', 'Mecca, Medina', 'f2', ['North Africa', 'Central and S. Asia', 'SE Asia (Indonesia)']],
    ['Buddhism', 'Gangetic plain', 'f3', ['Sri Lanka, SE Asia', 'Tibet', 'China, Korea, Japan']]];
  rows.forEach((r, i) => {
    const y = 36 + i * 76;
    s += bx(12, y + 12, 104, 46, r[2].toUpperCase().replace('F', 'F') + '', ['!' + r[0], '!' + r[1]]);
    r[3].forEach((d, k) => { const yy = y + k * 23 + 2; s += pa(`M118 ${y + 35} C 150 ${y + 35}, 150 ${yy + 10}, 182 ${yy + 10}`, 'ln', 1) + rc(186, yy, 200, 20, r[2] + ' ln2', 4) + tx(286, yy + 14, d, 'ts'); });
  });
  s += tx(200, 272, 'Simplified paths. Ethnic religions (Hinduism, Judaism,', 'ts') + tx(200, 286, 'Shinto) spread little beyond their hearths.', 'ts');
  return s;
})();

const relBars = (() => {
  let s = tx(200, 20, 'Religions of India, Census 2011 (%)', 'tt');
  const R = [['Hindus', 79.8], ['Muslims', 14.2], ['Christians', 2.3], ['Sikhs', 1.7], ['Buddhists', 0.7], ['Jains', 0.4]];
  R.forEach((r, i) => {
    const y = 36 + i * 32, w = Math.max(2, r[1] * 3.4);
    s += tx(84, y + 17, r[0], 't', 'end') + rc(92, y + 4, w.toFixed(1), 18, i === 0 ? 'F3' : i === 1 ? 'F2' : 'F1', 3) + tx((92 + w + 6).toFixed(1), y + 17, r[1], 'tb', 'start');
  });
  s += ln(92, 36, 92, 230, 'ln2');
  s += tx(200, 250, 'Others and not stated make up the small remainder', 'ts');
  return s;
})();

const relStates = (() => {
  let s = tx(200, 20, 'Where minorities are concentrated (2011)', 'tt');
  const C = [['Christian-majority', 'Nagaland, Mizoram,', 'Meghalaya', 'f1'], ['Sikh-majority', 'Punjab', '', 'f3'],
    ['Highest Muslim share', 'Lakshadweep (UT);', 'J&amp;K among former states', 'f2'], ['Most Buddhists and Jains', '(by number)', 'Maharashtra', 'f5']];
  C.forEach((c, i) => { const x = 12 + (i % 2) * 190, y = 34 + Math.floor(i / 2) * 92; s += bx(x, y, 186, 84, c[3] + ' ln', ['*' + c[0], c[1], ...(c[2] ? [c[2]] : [])]); });
  s += bx(12, 222, 376, 36, 'f6 ln2', ['~Hindus 79.8% · Muslims 14.2% · Christians 2.3%']);
  return s;
})();

/* ---------- g7-t4 ---------- */
const shiftIndia = (() => {
  let s = tx(200, 20, 'Shifting cultivation: names in India', 'tt');
  const R = [['Jhum', 'North-East'], ['Podu', 'Andhra Pradesh, Odisha'], ['Bewar / Dahiya', 'Madhya Pradesh'], ['Kumari', 'Western Ghats'], ['Kuruwa', 'Jharkhand'], ['Khil', 'Himalayan belt'], ['Valre / Waltre', 'south-east Rajasthan']];
  R.forEach((r, i) => { const y = 34 + i * 31; s += rc(12, y, 130, 26, 'F2', 5) + tx(77, y + 17, r[0], 'tw') + ln(144, y + 13, 172, y + 13, 'ln', 1) + rc(176, y, 212, 26, 'f3 ln2', 5) + tx(282, y + 17, r[1], 't'); });
  s += tx(200, 268, 'Same slash-and-burn method, different local names', 'ts');
  return s;
})();

const stFacts = (() => {
  let s = tx(200, 20, 'Scheduled Tribes: key numbers (Census 2011)', 'tt');
  const C = [['10.4 crore', 'ST population', 'F2'], ['8.6%', 'of India', 'F2'], ['75', 'PVTGs', 'F1'],
    ['Madhya Pradesh', 'largest ST number', 'f3'], ['Mizoram (~94%)', 'highest share (state)', 'f3'], ['Lakshadweep', 'highest share (UT)', 'f3'],
    ['Bhil', 'largest tribe', 'f5'], ['Gond', 'second largest', 'f5']];
  C.forEach((c, i) => {
    const big = i < 3, x = 12 + (i % 3) * 127, y = 32 + Math.floor(i / 3) * 62;
    s += bx(x, y, 122, 56, c[2] + (big ? '' : ' ln2'), [(big ? '!' : '*') + c[0], (big ? '!' : '~') + c[1]]);
  });
  s += bx(266, 156, 122, 56, 'f4 ln2', ['*No notified STs', '~see list below']);
  s += tx(200, 236, 'No STs notified: Punjab, Haryana, Delhi,', 'ts') + tx(200, 250, 'Chandigarh, Puducherry', 'ts');
  return s;
})();

const islands = (() => {
  let s = tx(200, 20, 'Island tribes', 'tt');
  s += rc(12, 30, 376, 230, 'f7', 10);
  s += pa('M70 50 q14 20 6 50 q-6 30 4 50 q-12 6 -18 -20 q-6 -40 8 -80 Z', 'f2 ln') + pa('M74 168 q10 8 4 20 q-10 4 -12 -8 Z', 'f2 ln');
  s += pa('M80 212 q8 4 4 12 q-8 2 -8 -6 Z', 'f2 ln') + pa('M84 232 q10 6 6 18 q-10 2 -10 -10 Z', 'f2 ln');
  s += bx(130, 46, 250, 112, 'f1 ln', ['*Andaman Islands — Negrito', 'Great Andamanese', 'Onge', 'Jarawa', 'Sentinelese']);
  s += bx(130, 176, 250, 70, 'f3 ln', ['*Nicobar Islands — Mongoloid', 'Nicobarese', 'Shompen']);
  s += ln(100, 100, 128, 100, 'ln2') + ln(96, 230, 128, 214, 'ln2');
  s += tx(200, 276, 'Islands drawn schematically, not to scale', 'ts');
  return s;
})();

const hillTribes = (() => {
  let s = tx(105, 22, 'Himalaya and North-East', 'tb') + tx(298, 22, 'South India', 'tb');
  const N = [['Gaddi', 'Himachal Pradesh'], ['Bhotia', 'Uttarakhand'], ['Tharu', 'Terai (Uttarakhand–UP)'], ['Lepcha, Bhutia', 'Sikkim'], ['Apatani', 'Arunachal Pradesh'], ['Khasi, Garo', 'Meghalaya (matrilineal)']];
  const S = [['Toda', 'Nilgiris, buffalo herders'], ['Kota, Kurumba, Irula', 'Nilgiri hills'], ['Chenchu', 'Nallamala hills'], ['Kadar', 'Anaimalai, Kerala']];
  N.forEach((n, i) => s += bx(12, 32 + i * 38, 186, 34, 'f1 ln2', ['*' + n[0], '~' + n[1]]));
  S.forEach((n, i) => s += bx(204, 32 + i * 38, 184, 34, 'f2 ln2', ['*' + n[0], '~' + n[1]]));
  s += bx(204, 32 + 4 * 38, 184, 72, 'f3 ln2', ['*Central belt (largest)', '~Gond, Bhil, Santhal,', '~Munda, Oraon, Ho, Baiga']);
  s += tx(200, 268, 'Tribe ↔ region matching for quick revision', 'ts');
  return s;
})();

/* ---------- g7-t5 ---------- */
const organic = (() => {
  let s = tx(200, 20, 'Ratzel: the state as an organism (1897)', 'tt');
  s += `<ellipse cx="170" cy="140" rx="130" ry="96" class="f2 ln"/>` + `<ellipse cx="170" cy="140" rx="118" ry="84" class="dash"/>`;
  s += ci(160, 135, 30, 'F4') + tx(160, 132, 'Core /', 'tw') + tx(160, 146, 'capital', 'tw');
  s += tx(240, 120, 'Territory', 'tb') + tx(240, 134, '= body', 'ts');
  s += tx(170, 210, 'Frontier = peripheral organ', 'ts');
  [[300, 140, 352, 140], [270, 70, 316, 46], [270, 210, 316, 234]].forEach(a => s += ln(...a, 'ln', 1));
  s += ci(370, 140, 14, 'f3 ln') + tx(370, 168, 'small unit', 'ts') + tx(370, 181, 'absorbed', 'ts');
  s += tx(340, 40, 'grows outward', 'ts');
  s += tx(200, 262, 'Lebensraum: a growing state “needs” living space', 'ts');
  return s;
})();

const dictum = (() => {
  let s = tx(200, 20, 'Mackinder’s dictum (1919)', 'tt');
  const B = [['East Europe', 'f4'], ['Heartland', 'f3'], ['World-Island', 'f2'], ['World', 'f1']];
  B.forEach((b, i) => { const y = 34 + i * 52; s += bx(110, y, 180, 36, b[1] + ' ln', ['*' + b[0]]); if (i < 3) s += ln(200, y + 36, 200, y + 50, 'ln', 1) + tx(212, y + 47, i === 0 ? 'rules → commands' : 'rules → commands', 'ts', 'start'); });
  s += tx(200, 254, 'World-Island = Europe + Asia + Africa', 'ts');
  return s;
})();

const forces = (() => {
  let s = tx(200, 20, 'Hartshorne (1950): forces within a state', 'tt');
  s += ci(200, 135, 56, 'f2 ln') + tx(200, 132, 'State', 'tb') + tx(200, 146, 'raison d’être', 'ts');
  [[200, 72, 200, 76], [200, 198, 200, 194], [134, 135, 140, 135], [266, 135, 260, 135]].forEach(([x1, y1, x2, y2]) => {});
  s += ln(164, 82, 154, 100, 'cool', 1) + ln(164, 182, 154, 168, 'cool', 1);
  s += ln(246, 104, 264, 84, 'hot', 1) + ln(246, 166, 264, 186, 'hot', 1);
  s += bx(12, 36, 150, 70, 'f1 ln2', ['*Centripetal (unify)', '~national idea,', '~shared history, symbols']);
  s += bx(12, 160, 150, 64, 'f1 ln2', ['*Centripetal', '~transport links,', '~common institutions']);
  s += bx(266, 36, 122, 70, 'f4 ln2', ['*Centrifugal', '*(divide)', '~ethnic, religious', '~differences']);
  s += bx(266, 170, 122, 70, 'f4 ln2', ['*Centrifugal', '~regionalism,', '~separatism,', '~physical barriers']);
  s += tx(200, 262, 'Blue = pull together · red = pull apart', 'ts');
  return s;
})();

const jones = (() => {
  let s = tx(200, 20, 'Stephen Jones (1954): unified field theory', 'tt');
  const B = ['Political idea', 'Decision', 'Movement', 'Field', 'Political area'];
  B.forEach((b, i) => { const x = 12 + i * 77; s += bx(x, 60, 64, 50, i === 4 ? 'F2' : 'f3 ln', [(i === 4 ? '!' : '*') + (b === 'Political idea' ? 'Idea' : b === 'Political area' ? 'Political' : b), ...(b === 'Political area' ? ['!area'] : [])]); if (i < 4) s += ln(x + 64, 85, x + 75, 85, 'ln', 1); });
  s += tx(46, 130, 'e.g. idea of', 'ts') + tx(46, 143, 'a homeland', 'ts');
  s += tx(354, 130, 'e.g. a state', 'ts') + tx(354, 143, 'or region', 'ts');
  s += tx(200, 172, 'Chain linking an idea to a territory', 'tb');
  s += tx(200, 190, 'Each step creates the conditions for the next;', 'ts') + tx(200, 204, 'the chain can run both ways (feedback).', 'ts');
  return s;
})();

/* ---------- g7-t6 ---------- */
const morph = (() => {
  let s = tx(200, 20, 'Morphological (physical) boundary types', 'tt');
  // physiographic
  s += rc(12, 34, 120, 150, 'f6', 8) + pa('M20 150 L45 80 L60 110 L78 60 L96 105 L110 85 L124 150 Z', 'f8 ln') + pa('M78 60 L78 150', 'hot');
  s += tx(72, 170, 'mountain crest', 'ts');
  s += rc(140, 34, 120, 150, 'f6', 8) + pa('M150 34 Q 180 80 195 110 T 250 184', 'hot');
  s += tx(176, 62, 'A', 'tb') + tx(228, 110, 'B', 'tb');
  s += pa('M148 140 L252 140', 'dash');
  s += rc(268, 34, 120, 150, 'f6', 8) + pa('M268 100 L310 96 L320 130 L350 126 L360 150 L388 146', 'hot');
  s += tx(296, 70, 'Lang. A', 'tb') + tx(350, 176, 'Lang. B', 'tb') + tx(328, 60, '', 'ts');
  s += tx(72, 204, 'Physiographic', 'tb') + tx(72, 218, 'Pyrenees; Rio Grande', 'ts');
  s += tx(200, 204, 'Geometric', 'tb') + tx(200, 218, '49th parallel; Sahara', 'ts');
  s += tx(328, 204, 'Anthropogeographic', 'tb') + tx(328, 218, 'ethnic, language, religion', 'ts');
  s += tx(200, 244, 'Middle panel: river (red) and a straight line (dashed)', 'ts');
  return s;
})();

const indiaLines = (() => {
  let s = tx(200, 20, 'India’s boundary lines: a timeline', 'tt');
  s += ln(60, 36, 60, 250, 'ln');
  const L = [['1893', 'Durand Line', 'Afghanistan–British India', '(now Afghanistan–Pakistan)'], ['1914', 'McMahon Line', 'Simla Convention; India–Tibet', '(China) in the east'],
    ['1947', 'Radcliffe Line', 'India–Pakistan and', 'India–East Pakistan (Bangladesh)'], ['1972', 'Line of Control', 'India–Pakistan in J&amp;K,', 'Simla Agreement']];
  L.forEach((l, i) => { const y = 44 + i * 52; s += ci(60, y + 20, 6, 'F4') + tx(48, y + 24, l[0], 'tb', 'end') + rc(74, y, 314, 44, 'f3 ln2') + tx(84, y + 17, l[1], 'tb', 'start') + tx(84, y + 34, l[2] + ' ' + l[3], 'ts', 'start'); });
  return s;
})();

const shapes = (() => {
  let s = tx(200, 20, 'Shapes of states', 'tt');
  const P = [
    ['Compact', 'Poland', `<circle cx="0" cy="0" r="30" class="f2 ln"/>`],
    ['Elongated', 'Chile', `<rect x="-8" y="-44" width="16" height="88" rx="6" class="f2 ln"/>`],
    ['Fragmented', 'Indonesia', `<ellipse cx="-22" cy="-14" rx="14" ry="8" class="f2 ln"/><ellipse cx="8" cy="4" rx="18" ry="9" class="f2 ln"/><ellipse cx="26" cy="-22" rx="9" ry="6" class="f2 ln"/><ellipse cx="-12" cy="26" rx="11" ry="6" class="f2 ln"/>`],
    ['Perforated', 'South Africa', `<circle cx="0" cy="0" r="32" class="f2 ln"/><circle cx="6" cy="4" r="11" class="f4 ln"/>`],
    ['Prorupt', 'Thailand, Namibia', `<circle cx="-6" cy="-10" r="26" class="f2 ln"/><rect x="-10" y="10" width="12" height="36" class="f2"/><path d="M-10 12 L-10 46 L2 46 L2 13" class="ln"/>`]];
  P.forEach((p, i) => {
    const x = 12 + i * 76 + 36;
    s += `<g transform="translate(${x},90)">${p[2]}</g>`;
    s += tx(x, 158, p[0], 'tb') + tx(x, 174, p[1].split(', ')[0], 'ts') + (p[1].includes(', ') ? tx(x, 187, p[1].split(', ')[1], 'ts') : '');
  });
  s += bx(12, 200, 376, 50, 'f6 ln2', ['~Compact = easy to govern · Elongated = hard to link ends', '~Perforated = another state inside (Lesotho)', '~Prorupt = a long extension (corridor)']);
  return s;
})();

const corePeri = (() => {
  let s = tx(200, 20, 'Spatial structure of a nation-state', 'tt');
  s += pa('M30 60 Q 70 30 160 40 Q 280 30 360 70 Q 392 140 350 210 Q 260 260 150 240 Q 40 230 26 150 Z', 'f6 ln');
  s += `<ellipse cx="170" cy="130" rx="110" ry="70" class="f3 ln2"/>`;
  s += ci(150, 128, 38, 'f4 ln2') + ci(150, 128, 6, 'F4');
  s += tx(150, 118, 'Core area', 'tb') + tx(150, 148, 'capital', 'ts');
  s += tx(170, 182, 'Effective national', 'tb') + tx(170, 195, 'territory', 'tb');
  s += tx(330, 150, 'Empty /', 'tb') + tx(330, 164, 'thinly settled', 'ts');
  s += tx(200, 228, 'Border zone / frontier', 'ts');
  s += tx(200, 262, 'Development and power fall away from the core (schematic)', 'ts');
  return s;
})();

/* ---------- g7-t7 ---------- */
const malap = (() => {
  let s = tx(200, 20, 'Malapportionment: unequal constituencies', 'tt');
  s += rc(20, 40, 110, 110, 'f1 ln') + rc(160, 40, 220, 160, 'f4 ln');
  for (let i = 0; i < 5; i++) s += ci(42 + i * 16, 95, 5, 'F1');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) s += ci(196 + c * 36, 70 + r * 32, 5, 'F4');
  s += tx(75, 168, 'A: 5 lakh voters', 'tb') + tx(75, 184, '1 seat', 'ts');
  s += tx(270, 218, 'B: 20 lakh voters · 1 seat', 'tb');
  s += bx(20, 234, 360, 40, 'f3 ln2', ['*One vote in A weighs 4 times a vote in B', '~each dot = 1 lakh voters (illustrative)']);
  return s;
})();

const pqliHdi = (() => {
  let s = rc(12, 12, 376, 30, 'f6 ln2') + tx(161, 32, 'PQLI', 'tb') + tx(314, 32, 'HDI', 'tb');
  const R = [['By', 'Morris David Morris', '(1979)', 'UNDP, 1990', '(Mahbub ul Haq)'], ['Health', 'Infant mortality and', 'life expectancy at 1', 'Life expectancy', 'at birth'],
    ['Education', 'Basic literacy', '', 'Mean and expected', 'years of schooling'], ['Income', 'Not included', '', 'GNI per capita', '(PPP $)'], ['Scale', '0–100', '', '0–1; geometric mean', 'since 2010']];
  R.forEach((r, i) => {
    const y = 46 + i * 46;
    s += rc(12, y, 70, 42, 'f6 ln2') + rc(86, y, 150, 42, 'f5 ln2') + rc(240, y, 148, 42, 'f2 ln2') + tx(47, y + 25, r[0], 'tb');
    const two = (x, a, b) => b ? tx(x, y + 18, a, 'ts') + tx(x, y + 32, b, 'ts') : tx(x, y + 25, a, 't');
    s += two(161, r[1], r[2]) + two(314, r[3], r[4]);
  });
  return s;
})();

const delim = (() => {
  let s = tx(200, 20, 'Delimitation in India', 'tt');
  s += ln(30, 90, 370, 90, 'ln', 1);
  [[60, '1952'], [130, '1963'], [200, '1973'], [300, '2002']].forEach(([x, y]) => s += ci(x, 90, 8, 'F1') + tx(x, 76, y, 'tb'));
  s += tx(200, 116, 'Delimitation Commissions', 'ts');
  s += bx(12, 140, 182, 96, 'f3 ln2', ['*Seats per state', '~frozen on the 1971 Census', '~until the first census', '~after 2026 (84th Amdt., 2001)']);
  s += bx(206, 140, 182, 96, 'f2 ln2', ['*2002 Commission', '~redrew boundaries within', '~states on the 2001 Census', '~(seat totals unchanged)']);
  s += tx(200, 260, 'Goal: equal population per constituency', 'ts');
  return s;
})();

const friends = (() => {
  let s = tx(200, 20, 'Friends-and-neighbours effect', 'tt');
  [[110, 'f6'], [80, 'f3'], [50, 'f4'], [22, 'F4']].forEach(([r, c]) => s += ci(160, 145, r, c + ' ln2'));
  s += tx(160, 149, 'home', 'tw');
  s += tx(160, 112, '60%', 'tb') + tx(160, 82, '45%', 'tb') + tx(160, 52, '35%', 'tb');
  s += bx(286, 60, 102, 66, 'f1 ln2', ['*Candidate’s', '*vote share', '~falls with distance']);
  s += bx(286, 150, 102, 66, 'f6 ln2', ['~V.O. Key (1949)', '~illustrative', '~percentages']);
  s += tx(200, 276, 'Local ties add votes near the candidate’s home area', 'ts');
  return s;
})();

Object.assign(window.NETDATA.dmore, {
  'g7-t1': [
    D('Cultural realms of the world (schematic)', 'विश्व के सांस्कृतिक परिमंडल (योजनाबद्ध)', 272, realms,
      'Seven commonly drawn cultural realms placed roughly as on a world map; authors differ on exact realms.',
      'सामान्यतः बताए जाने वाले सात सांस्कृतिक परिमंडल, विश्व मानचित्र जैसी अनुमानित स्थिति में: पश्चिमी/यूरोपीय, पूर्वी एशियाई (चीनी), इस्लामी (दक्षिण-पश्चिम एशिया व उत्तरी अफ्रीका), भारतीय (दक्षिण एशिया), लैटिन अमेरिकी, उप-सहारा अफ्रीकी, दक्षिण-पूर्व एशियाई। विद्वानों में थोड़ा मतभेद है।'),
    D('Culture hearths', 'संस्कृति के उद्गम स्थल (हर्थ)', 276, hearths,
      'Early culture hearths: four Old World river valleys and two New World centres.',
      'संस्कृति हर्थ वह स्थान है जहाँ कोई संस्कृति पहले विकसित हुई: पुरानी दुनिया की नदी घाटियाँ — मेसोपोटामिया (दजला–फरात), नील घाटी, सिंधु घाटी, ह्वांग हो घाटी; नई दुनिया — मेसोअमेरिका और एंडीज़। यहाँ से विचार बाहर विसरित हुए।'),
    D('Acculturation vs assimilation', 'संस्कृति-ग्रहण बनाम आत्मसात्करण', 254, accult,
      'Acculturation: a group adopts some traits but keeps its identity. Assimilation: it is completely absorbed.',
      'संस्कृति-ग्रहण (acculturation): समूह A दूसरी संस्कृति B के कुछ लक्षण अपनाता है पर अपनी पहचान बनाए रखता है (हरा = साझा भाग)। आत्मसात्करण (assimilation): A पूरी तरह B में विलीन हो जाता है। सांस्कृतिक पारिस्थितिकी = संस्कृति और पर्यावरण का संबंध।'),
    D('Tylor’s “complex whole” of culture', 'टायलर की संस्कृति: "जटिल समग्र"', 294, tylor,
      'The parts of culture named in Tylor’s 1871 definition — all learned as a member of society.',
      'ई.बी. टायलर (1871, Primitive Culture) की परिभाषा के घटक: ज्ञान, विश्वास, कला, नैतिकता, क़ानून, रीति-रिवाज और समाज के सदस्य के रूप में अर्जित आदतें — संस्कृति सीखी जाती है, जन्म से नहीं मिलती।')
  ],
  'g7-t2': [
    D('Hair form and nasal index', 'बालों का प्रकार और नासिका सूचकांक', 282, hairNose,
      'Older racial schemes classified hair as straight, wavy or woolly and noses as narrow, medium or broad.',
      'पुराने प्रजातीय वर्गीकरण के भौतिक आधार: बाल — लियोट्रिकी (सीधे), साइमोट्रिकी (लहरदार), यूलोट्रिकी (ऊनी/घुँघराले); नाक — लेप्टोराइन (पतली), मेसोराइन (मध्यम), प्लैटिराइन (चौड़ी)। आज प्रजाति को कमज़ोर, मुख्यतः सामाजिक श्रेणी माना जाता है।'),
    D('Griffith Taylor’s migration zones', 'ग्रिफ़िथ टेलर का प्रवास कटिबंध सिद्धांत', 280, taylorZones,
      'Waves spread from a Central Asian cradle; the earliest groups were pushed to the outer margins. Schematic.',
      'ग्रिफ़िथ टेलर (Environment, Race and Migration, 1937) — "कटिबंध और स्तर" सिद्धांत: प्रजातियाँ मध्य एशिया में विकसित होकर लहरों में बाहर फैलीं; सबसे पुराने समूह बाहरी किनारों पर धकेल दिए गए और नवीनतम समूह केंद्र के पास रहा। योजनाबद्ध।'),
    D('Race vs ethnicity', 'प्रजाति बनाम नृजातीयता', 264, raceEth,
      'Race was based on inherited physical traits; ethnicity is a cultural identity.',
      'प्रजाति: वंशागत शारीरिक लक्षणों (त्वचा, बाल, सिर, नाक, कद) पर आधारित पुराना जैविक विचार — अब कमज़ोर माना जाता है। नृजातीयता: साझा भाषा, धर्म, वंश और मातृभूमि पर आधारित सांस्कृतिक पहचान। समूहों के भीतर आनुवंशिक भिन्नता उनके बीच की भिन्नता से अधिक है।'),
    D('Risley’s seven types vs Guha’s six elements', 'रिज़ले के सात प्रकार बनाम गुहा के छह तत्व', 286, risleyGuha,
      'Two classic classifications of India’s population, side by side.',
      'भारत की जनसंख्या के दो प्रसिद्ध वर्गीकरण: एच.एच. रिज़ले — तुर्को-ईरानी, इंडो-आर्यन, सिथो-द्रविड़, आर्यो-द्रविड़, मंगोलो-द्रविड़, मंगोलॉयड, द्रविड़; बी.एस. गुहा (1931 जनगणना पर आधारित) — नीग्रिटो, प्रोटो-ऑस्ट्रेलॉयड, मंगोलॉयड, भूमध्यसागरीय, पश्चिमी ब्रैकीसेफल, नॉर्डिक (आगमन क्रम में)।')
  ],
  'g7-t3': [
    D('Language family tree of India', 'भारत का भाषा-परिवार वृक्ष', 286, langTree,
      'Four families with their main branches and example languages; shares from Census 2011.',
      'भारत के चार भाषा परिवार (जनगणना 2011 के अनुसार अंश): भारोपीय (मुख्यतः भारतीय-आर्य: हिंदी, बांग्ला, मराठी, गुजराती, पंजाबी, ओड़िया) ~78%; द्रविड़ (तमिल, तेलुगु, कन्नड़, मलयालम, गोंडी, कुड़ुख) ~19.6%; आस्ट्रो-एशियाई (मुंडा: संथाली, मुंडारी, हो; मोन-ख्मेर: खासी) ~1.1%; तिब्बती-बर्मी (बोडो, मणिपुरी, नागा, मिज़ो) ~1% — यह चीनी-तिब्बती परिवार का भाग है।'),
    D('Hearths and diffusion of universalising religions', 'सार्वभौमिक धर्मों के उद्गम और प्रसार', 294, relDiff,
      'Simplified spread paths of Christianity, Islam and Buddhism from their hearths.',
      'सरलीकृत प्रसार मार्ग: ईसाई धर्म — फ़िलिस्तीन से यूरोप, फिर अमेरिका, अफ्रीका, ओशिनिया; इस्लाम — मक्का-मदीना से उत्तरी अफ्रीका, मध्य व दक्षिण एशिया, दक्षिण-पूर्व एशिया (इंडोनेशिया); बौद्ध धर्म — गंगा मैदान से श्रीलंका व दक्षिण-पूर्व एशिया, तिब्बत, चीन-कोरिया-जापान। जातीय धर्म (हिंदू, यहूदी, शिंतो) कम फैले।'),
    D('Religious composition of India (2011)', 'भारत की धार्मिक संरचना (2011)', 260, relBars,
      'Census 2011 shares: Hindus 79.8%, Muslims 14.2%, Christians 2.3%, Sikhs 1.7%, Buddhists 0.7%, Jains 0.4%.',
      'जनगणना 2011: हिंदू 79.8%, मुस्लिम 14.2%, ईसाई 2.3%, सिख 1.7%, बौद्ध 0.7%, जैन 0.4%; शेष अन्य व अघोषित।'),
    D('Where religious minorities are concentrated', 'धार्मिक अल्पसंख्यकों का संकेंद्रण', 268, relStates,
      'Quick revision of the states that stand out for each religion (Census 2011).',
      'ईसाई-बहुल राज्य: नागालैंड, मिज़ोरम, मेघालय; सिख-बहुल: पंजाब; सर्वाधिक मुस्लिम अंश: लक्षद्वीप (केंद्रशासित), पूर्व राज्यों में जम्मू-कश्मीर; बौद्धों और जैनों की सर्वाधिक संख्या: महाराष्ट्र।')
  ],
  'g7-t4': [
    D('Shifting cultivation: Indian names', 'स्थानांतरी कृषि: भारतीय नाम', 278, shiftIndia,
      'Regional names for slash-and-burn farming in India.',
      'भारत में स्थानांतरी कृषि के क्षेत्रीय नाम: झूम (पूर्वोत्तर), पोडु (आंध्र प्रदेश, ओडिशा), बेवर/दहिया (मध्य प्रदेश), कुमारी (पश्चिमी घाट), कुरुवा (झारखंड), खिल (हिमालयी पट्टी), वालरे/वाल्टरे (दक्षिण-पूर्वी राजस्थान)।'),
    D('Scheduled Tribes at a glance', 'अनुसूचित जनजातियाँ: एक नज़र में', 260, stFacts,
      'Key Census 2011 numbers on Scheduled Tribes.',
      'जनगणना 2011: अनुसूचित जनजाति जनसंख्या लगभग 10.4 करोड़ (8.6%); 75 विशेष रूप से कमज़ोर जनजातीय समूह (PVTG); सर्वाधिक संख्या — मध्य प्रदेश; सर्वाधिक अंश — मिज़ोरम (~94%), केंद्रशासित में लक्षद्वीप; सबसे बड़ी जनजाति भील, फिर गोंड; पंजाब, हरियाणा, दिल्ली, चंडीगढ़, पुडुचेरी में कोई अधिसूचित ST नहीं।'),
    D('Tribes of the Andaman and Nicobar Islands', 'अंडमान और निकोबार की जनजातियाँ', 286, islands,
      'Negrito groups live in the Andamans; Mongoloid groups in the Nicobars. Islands not to scale.',
      'अंडमान द्वीप — नीग्रिटो समूह: ग्रेट अंडमानी, ओंगे, जारवा, सेंटिनली; निकोबार द्वीप — मंगोलॉयड समूह: निकोबारी, शोम्पेन। द्वीप पैमाने पर नहीं।'),
    D('Hill tribes: north and south', 'पर्वतीय जनजातियाँ: उत्तर और दक्षिण', 278, hillTribes,
      'Matching tribes to their hills and states for quick revision.',
      'हिमालय व पूर्वोत्तर: गद्दी (हिमाचल), भोटिया (उत्तराखंड), थारू (तराई), लेप्चा-भूटिया (सिक्किम), अपातानी (अरुणाचल), खासी-गारो (मेघालय, मातृवंशीय)। दक्षिण: टोडा (नीलगिरि, भैंसपालक), कोटा-कुरुम्बा-इरुला (नीलगिरि), चेंचू (नल्लामला), कादर (अनाईमलाई)। मध्य पट्टी सबसे बड़ी: गोंड, भील, संथाल, मुंडा, उराँव, हो, बैगा।')
  ],
  'g7-t5': [
    D('Ratzel’s organic theory of the state', 'रैट्ज़ेल का राज्य का जैविक सिद्धांत', 272, organic,
      'An analogy: the state as a living body with a core, territory and a frontier skin, growing by absorbing smaller units. Schematic.',
      'रैट्ज़ेल (Politische Geographie, 1897): राज्य एक जीव की तरह — क्रोड/राजधानी हृदय, क्षेत्र शरीर, सीमांत "परिधीय अंग" (त्वचा); वह छोटी इकाइयों को मिलाकर बढ़ता है और "लेबेन्सराउम" (रहने का स्थान) माँगता है। योजनाबद्ध उपमा।'),
    D('Mackinder’s dictum as a chain', 'मैकिंडर का सूत्र: एक श्रृंखला', 264, dictum,
      'Who rules East Europe commands the Heartland; who rules the Heartland commands the World-Island; who rules the World-Island commands the World.',
      'मैकिंडर (1919, Democratic Ideals and Reality): जो पूर्वी यूरोप पर शासन करता है वह हृदय-स्थल पर नियंत्रण करता है; जो हृदय-स्थल पर शासन करता है वह विश्व-द्वीप (यूरोप + एशिया + अफ्रीका) पर; और जो विश्व-द्वीप पर शासन करता है वह विश्व पर।'),
    D('Centripetal and centrifugal forces', 'अभिकेंद्री और अपकेंद्री बल', 272, forces,
      'Forces that hold a state together versus forces that pull it apart (Hartshorne, 1950).',
      'हार्टशॉर्न (1950): अभिकेंद्री बल (नीला) राज्य को जोड़ते हैं — राष्ट्रीय विचार/raison d’être, साझा इतिहास, परिवहन, संस्थाएँ; अपकेंद्री बल (लाल) तोड़ते हैं — नृजातीय-धार्मिक भिन्नता, क्षेत्रवाद, अलगाववाद, भौतिक अवरोध।'),
    D('Jones’s unified field theory', 'जोन्स का एकीकृत क्षेत्र सिद्धांत', 214, jones,
      'Idea → decision → movement → field → political area (Stephen Jones, 1954).',
      'स्टीफ़न जोन्स (1954): विचार → निर्णय → गतिविधि (movement) → क्षेत्र (field) → राजनीतिक क्षेत्र (political area)। हर चरण अगले की स्थिति बनाता है; यह श्रृंखला एक राजनीतिक विचार को भू-क्षेत्र से जोड़ती है।')
  ],
  'g7-t6': [
    D('Morphological types of boundaries', 'सीमाओं के आकारिकीय प्रकार', 254, morph,
      'Physiographic boundaries follow relief or rivers, geometric ones follow straight lines, anthropogeographic ones follow cultural divides.',
      'भौतिक (प्राकृतिक) सीमाएँ पर्वत शिखर या नदी का अनुसरण करती हैं (पिरेनीज़, रियो ग्रांडे); ज्यामितीय सीमाएँ सीधी रेखा/अक्षांश (49वाँ समानांतर, सहारा); मानव-भौगोलिक सीमाएँ भाषा, नृजाति या धर्म के विभाजन पर।'),
    D('India’s boundary lines: timeline', 'भारत की सीमा रेखाएँ: समयरेखा', 260, indiaLines,
      'Durand (1893), McMahon (1914), Radcliffe (1947) and the Line of Control (1972).',
      'डूरंड रेखा (1893, अफ़ग़ानिस्तान–ब्रिटिश भारत; अब अफ़ग़ानिस्तान–पाकिस्तान); मैकमोहन रेखा (1914, शिमला सम्मेलन; पूर्व में भारत–तिब्बत/चीन); रैडक्लिफ़ रेखा (1947, भारत–पाकिस्तान व पूर्वी पाकिस्तान); नियंत्रण रेखा (1972 शिमला समझौता, जम्मू-कश्मीर)।'),
    D('Shapes of states', 'राज्यों की आकृतियाँ', 260, shapes,
      'Compact, elongated, fragmented, perforated and prorupt states with common examples.',
      'संहत (Compact — पोलैंड), दीर्घाकार (Elongated — चिली), खंडित (Fragmented — इंडोनेशिया), छिद्रित (Perforated — दक्षिण अफ्रीका, जिसके भीतर लेसोथो है), प्रलंबित (Prorupt — थाईलैंड, नामीबिया)। आकृति शासन और संपर्क को प्रभावित करती है।'),
    D('Core and periphery within a nation-state', 'राष्ट्र-राज्य के भीतर क्रोड और परिधि', 272, corePeri,
      'Core area with the capital, effective national territory, thinly settled areas and the border zone. Schematic.',
      'राष्ट्र-राज्य की स्थानिक संरचना: राजधानी सहित क्रोड क्षेत्र, प्रभावी राष्ट्रीय क्षेत्र (आबाद, जुड़ा हुआ), विरल बसे/खाली क्षेत्र और सीमा क्षेत्र। क्रोड से दूर विकास और शक्ति घटती है। योजनाबद्ध।')
  ],
  'g7-t7': [
    D('Malapportionment', 'असमान प्रतिनिधित्व (मैलअपोर्शनमेंट)', 284, malap,
      'Two constituencies with very unequal populations each elect one member, so votes have unequal weight. Illustrative numbers.',
      'दो निर्वाचन क्षेत्र — A में 5 लाख और B में 20 लाख मतदाता — दोनों से एक-एक सीट; इसलिए A का एक मत B के मत से 4 गुना भारी। अंक उदाहरण मात्र।'),
    D('PQLI vs HDI', 'PQLI बनाम HDI', 280, pqliHdi,
      'PQLI has no income indicator; HDI adds income and uses a geometric mean since 2010.',
      'PQLI (मॉरिस डेविड मॉरिस, 1979): शिशु मृत्यु दर, एक वर्ष की आयु पर जीवन प्रत्याशा, मूल साक्षरता; आय शामिल नहीं; पैमाना 0–100। HDI (UNDP, 1990, महबूब उल हक़): जन्म पर जीवन प्रत्याशा, औसत व अपेक्षित स्कूली वर्ष, प्रति व्यक्ति GNI (PPP); 0–1; 2010 से ज्यामितीय माध्य।'),
    D('Delimitation in India', 'भारत में परिसीमन', 272, delim,
      'Four Delimitation Commissions; seats per state frozen on the 1971 Census until the first census after 2026.',
      'परिसीमन आयोग: 1952, 1963, 1973, 2002। राज्यवार लोकसभा सीटें 1971 की जनगणना पर स्थिर — 2026 के बाद की पहली जनगणना तक (84वाँ संशोधन, 2001)। 2002 के आयोग ने 2001 की जनगणना पर राज्यों के भीतर सीमाएँ फिर से खींचीं।'),
    D('Friends-and-neighbours effect', 'मित्र-और-पड़ोसी प्रभाव', 286, friends,
      'A candidate’s vote share is highest near home and falls with distance (V.O. Key, 1949). Percentages are illustrative.',
      'वी.ओ. की (1949): उम्मीदवार को अपने गृह क्षेत्र के पास अधिक मत मिलते हैं और दूरी के साथ उसका मत-अंश घटता है। प्रतिशत उदाहरण मात्र।')
  ]
});
})();
