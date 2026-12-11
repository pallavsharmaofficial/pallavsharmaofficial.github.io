window.NETDATA = window.NETDATA || { units: [], questions: [] };

/* ===== Unit IX : Geographical Techniques ===== */
window.NETDATA.units.push({
  id: 'g9',
  paper: 2,
  code: 'Unit IX',
  title: { en: `Geographical Techniques`, hi: `भौगोलिक तकनीकें` },
  tier: 1,
  weight: { en: `~8–12 questions`, hi: `~8–12 प्रश्न` },
  hours: 9,
  overview: {
    en: `The tool-kit of the geographer: maps and scales, map projections, cartographic methods, remote sensing, GIS, GNSS, morphometric analysis, statistics and research methods. NTA asks short factual and numerical questions (RF conversion, NDVI, bifurcation ratio, nearest neighbour index), property–projection matches, EMR band ranges, Indian satellite missions and statistics formulae. Concepts are fixed and scoring — learn the numbers.`,
    hi: `भूगोलवेत्ता का औज़ार-बक्सा: मानचित्र और मापनी, मानचित्र प्रक्षेप, मानचित्रण विधियाँ, सुदूर संवेदन, GIS, GNSS, आकारमितीय विश्लेषण, सांख्यिकी और शोध विधियाँ। NTA छोटे तथ्यात्मक और संख्यात्मक प्रश्न पूछता है (प्रदर्शक भिन्न रूपांतरण, NDVI, द्विशाखन अनुपात, निकटतम पड़ोसी सूचकांक), गुण–प्रक्षेप मिलान, विद्युत-चुंबकीय विकिरण (EMR) पट्टियों के परास, भारतीय उपग्रह मिशन और सांख्यिकीय सूत्र। संकल्पनाएँ स्थिर और अंक देने वाली हैं — संख्याएँ याद करें।`
  },
  sources: [
    'R.L. Singh & Rana P.B. Singh — Elements of Practical Geography',
    'Gopal Singh — Map Work and Practical Geography',
    'T.M. Lillesand, R.W. Kiefer & J. Chipman — Remote Sensing and Image Interpretation',
    'J.R. Jensen — Remote Sensing of the Environment',
    'Peter A. Burrough & R.A. McDonnell — Principles of Geographical Information Systems',
    'Mahmood Aslam — Statistical Methods in Geographical Studies',
    'NCERT Class XI & XII — Practical Work in Geography (Parts I & II)'
  ],
  topics: [
  /* ---------- t1 ---------- */
  {
    id: 'g9-t1',
    title: { en: `Maps, Scales and Topographical Sheets`, hi: `मानचित्र, मापनी एवं स्थलाकृतिक पत्रक` },
    concept: {
      en: `<p>A <b>map</b> is a selective, symbolised and generalised representation of the earth (or part of it) on a flat surface, drawn to a <b>scale</b>.</p>
<p><b>Methods of showing scale</b></p>
<ul>
<li><b>Statement / verbal scale</b> — "1 cm represents 5 km".</li>
<li><b>Representative Fraction (RF)</b> — ratio with no units, e.g. 1:50,000 (1 unit on map = 50,000 same units on ground). Universal, so it works in any unit system.</li>
<li><b>Graphical / linear (bar) scale</b> — remains correct even when the map is enlarged or reduced (photocopied).</li>
</ul>
<p><b>Useful conversions</b>: 1 mile = 63,360 inches, so "1 inch to 1 mile" = 1:63,360. "1 cm to 1 km" = 1:1,00,000 (1 km = 1,00,000 cm).</p>
<p><b>Large vs small scale</b>: a <b>large-scale</b> map (e.g. 1:5,000 cadastral, 1:25,000) shows a small area in great detail; a <b>small-scale</b> map (1:1,000,000 wall map, atlas) shows a large area with little detail. Larger denominator = smaller scale.</p>
<p><b>Types by scale</b>: cadastral (property boundaries, largest scale) → topographical → wall maps → atlas maps (smallest).</p>
<p><b>Survey of India (SOI) topographical sheets</b> (old India and Adjoining Countries series): a <b>4° × 4°</b> sheet is at 1:1,000,000; divided into 16 sheets of <b>1° × 1°</b> at <b>1:250,000</b>; each 1° sheet into 16 sheets of <b>15′ × 15′</b> at <b>1:50,000</b>; a 15′ sheet into 4 sheets of <b>7′30″ × 7′30″</b> at 1:25,000. Example numbering: 63 (4°), 63K (1°), 63K/12 (15′).</p>
<p><b>Conventional colours</b> on toposheets: <b>brown</b> — contours; <b>blue</b> — water bodies; <b>green</b> — forests/vegetation; <b>yellow</b> — cultivated land.</p>
<p><b>Relief representation</b>: contours (lines joining equal height), hachures, hill shading, layer tinting, spot heights, bench marks, triangulation points. Closely spaced contours = steep slope; widely spaced = gentle slope; V-shaped contours pointing upslope = valley, pointing downslope = spur.</p>`,
      hi: `<p><b>मानचित्र</b> पृथ्वी (या उसके भाग) का समतल सतह पर एक <b>मापनी</b> के अनुसार बनाया गया चयनित, प्रतीकात्मक और सामान्यीकृत निरूपण है।</p>
<p><b>मापनी दर्शाने की विधियाँ</b></p>
<ul>
<li><b>कथनात्मक / शाब्दिक मापनी (Statement Scale)</b> — "1 सेमी = 5 किमी"।</li>
<li><b>प्रदर्शक भिन्न (Representative Fraction, RF)</b> — बिना इकाई का अनुपात, जैसे 1:50,000 (मानचित्र पर 1 इकाई = भूमि पर उसी की 50,000 इकाई)। यह सार्वभौमिक है, किसी भी इकाई प्रणाली में काम करता है।</li>
<li><b>आलेखी / रैखिक (दंड) मापनी (Graphical Scale)</b> — मानचित्र बड़ा या छोटा (फ़ोटोकॉपी) करने पर भी सही रहती है।</li>
</ul>
<p><b>उपयोगी रूपांतरण</b>: 1 मील = 63,360 इंच, अतः "1 इंच = 1 मील" = 1:63,360। "1 सेमी = 1 किमी" = 1:1,00,000 (1 किमी = 1,00,000 सेमी)।</p>
<p><b>बड़ी बनाम छोटी मापनी</b>: <b>बड़ी मापनी</b> का मानचित्र (जैसे 1:5,000 भू-कर/कैडस्ट्रल, 1:25,000) छोटे क्षेत्र को अधिक विस्तार से दिखाता है; <b>छोटी मापनी</b> का मानचित्र (1:1,000,000 दीवार मानचित्र, एटलस) बड़े क्षेत्र को कम विस्तार से दिखाता है। हर (Denominator) जितना बड़ा = मापनी उतनी छोटी।</p>
<p><b>मापनी के अनुसार प्रकार</b>: भू-कर (संपत्ति सीमाएँ, सबसे बड़ी मापनी) → स्थलाकृतिक → दीवार मानचित्र → एटलस मानचित्र (सबसे छोटी)।</p>
<p><b>भारतीय सर्वेक्षण विभाग (SOI) के स्थलाकृतिक पत्रक</b> (पुरानी भारत एवं निकटवर्ती देश श्रृंखला): <b>4° × 4°</b> पत्रक 1:1,000,000 पर; इसके 16 भाग <b>1° × 1°</b> के, <b>1:250,000</b> पर; प्रत्येक 1° पत्रक के 16 भाग <b>15′ × 15′</b> के, <b>1:50,000</b> पर; 15′ पत्रक के 4 भाग <b>7′30″ × 7′30″</b> के, 1:25,000 पर। उदाहरण क्रमांकन: 63 (4°), 63K (1°), 63K/12 (15′)।</p>
<p><b>स्थलाकृतिक पत्रकों पर परंपरागत रंग</b>: <b>भूरा</b> — समोच्च रेखाएँ; <b>नीला</b> — जल निकाय; <b>हरा</b> — वन/वनस्पति; <b>पीला</b> — कृषि भूमि।</p>
<p><b>उच्चावच निरूपण</b>: समोच्च रेखाएँ (समान ऊँचाई के बिंदुओं को मिलाने वाली रेखाएँ), हैश्यूर, पर्वतीय छायाकरण, स्तर-रंजन, स्थानिक ऊँचाई, तल चिह्न (Bench Mark), त्रिकोणमितीय स्टेशन। पास-पास समोच्च = तीव्र ढाल; दूर-दूर = मंद ढाल; ऊपर की ओर इशारा करती V-आकृति = घाटी, नीचे की ओर = स्कंध (Spur)।</p>`
    },
    keyPoints: [
      { en: `Three ways of showing scale: statement, RF, graphical. Graphical scale survives enlargement/reduction.`, hi: `मापनी दर्शाने के तीन तरीके: कथनात्मक, प्रदर्शक भिन्न, आलेखी। आलेखी मापनी बड़ा/छोटा करने पर भी सही रहती है।` },
      { en: `RF has no units; 1 inch to 1 mile = 1:63,360; 1 cm to 1 km = 1:100,000.`, hi: `प्रदर्शक भिन्न में इकाई नहीं होती; 1 इंच = 1 मील = 1:63,360; 1 सेमी = 1 किमी = 1:100,000।` },
      { en: `Large scale = small area, more detail (cadastral); small scale = large area, less detail (atlas).`, hi: `बड़ी मापनी = छोटा क्षेत्र, अधिक विस्तार (भू-कर); छोटी मापनी = बड़ा क्षेत्र, कम विस्तार (एटलस)।` },
      { en: `SOI: 4°×4° = 1:1M; 1°×1° = 1:250,000; 15′×15′ = 1:50,000; 7′30″ = 1:25,000.`, hi: `SOI: 4°×4° = 1:1M; 1°×1° = 1:250,000; 15′×15′ = 1:50,000; 7′30″ = 1:25,000।` },
      { en: `A 1° sheet has 16 sheets of 15′; a 4° sheet has 16 sheets of 1°.`, hi: `1° पत्रक में 15′ के 16 पत्रक; 4° पत्रक में 1° के 16 पत्रक।` },
      { en: `Contours are brown, water blue, forest green, cultivated land yellow on toposheets.`, hi: `स्थलाकृतिक पत्रकों पर समोच्च भूरे, जल नीला, वन हरा, कृषि भूमि पीली।` },
      { en: `Close contours = steep slope; V pointing upslope = valley; V pointing downslope = spur.`, hi: `पास-पास समोच्च = तीव्र ढाल; ऊपर की ओर V = घाटी; नीचे की ओर V = स्कंध।` }
    ],
    example: {
      en: `Convert "1 cm represents 2.5 km" to RF: 2.5 km = 2,50,000 cm, so RF = 1:250,000 — exactly the scale of an SOI 1° × 1° sheet.`,
      hi: `"1 सेमी = 2.5 किमी" को प्रदर्शक भिन्न में बदलें: 2.5 किमी = 2,50,000 सेमी, अतः RF = 1:250,000 — यही SOI के 1° × 1° पत्रक की मापनी है।`
    },
    table: {
      title: 'SOI topographical sheet series (India & Adjoining Countries)',
      head: ['Extent', 'Scale', 'Example number', 'Sub-division'],
      rows: [
        ['4° × 4°', '1:1,000,000', '63', '16 sheets of 1°'],
        ['1° × 1°', '1:250,000', '63K', '16 sheets of 15′'],
        ['15′ × 15′', '1:50,000', '63K/12', '4 sheets of 7′30″'],
        ['7′30″ × 7′30″', '1:25,000', '63K/12/NE', '—']
      ]
    },
    trick: {
      en: `"Big number, Small scale" — the bigger the denominator, the smaller the scale. Toposheet chain "4-1-15-7.5" with scales "1M, 2.5 lakh, 50k, 25k". Colours: "Brown Mountains, Blue Rivers, Green Forests, Yellow Fields".`,
      hi: `"बड़ी संख्या, छोटी मापनी" — हर जितना बड़ा, मापनी उतनी छोटी। पत्रक श्रृंखला "4-1-15-7.5" और मापनियाँ "10 लाख, 2.5 लाख, 50 हज़ार, 25 हज़ार"। रंग: "भूरे पहाड़, नीली नदियाँ, हरे वन, पीले खेत"।`
    },
    mindmap: { label: 'Maps & Scales', children: [
      { label: 'Scale types', children: [ { label: 'Statement' }, { label: 'RF — no units' }, { label: 'Graphical' } ] },
      { label: 'Map types', children: [ { label: 'Cadastral — largest' }, { label: 'Topographical' }, { label: 'Atlas — smallest' } ] },
      { label: 'SOI sheets', children: [ { label: '1° = 1:250k' }, { label: '15′ = 1:50k' } ] },
      { label: 'Relief', children: [ { label: 'Contours' }, { label: 'Hachures, shading' } ] }
    ] },
    asked: {
      en: `Numerical RF conversion, "which scale is largest", toposheet extent–scale match, contour pattern interpretation, and colour conventions.`,
      hi: `प्रदर्शक भिन्न का संख्यात्मक रूपांतरण, "कौन-सी मापनी सबसे बड़ी है", पत्रक विस्तार–मापनी मिलान, समोच्च प्रतिरूप की व्याख्या, और रंग परंपराएँ।`
    },
    answer: {
      en: `<p><b>Intro:</b> Define map and scale; scale is the soul of a map.</p>
<p><b>1. Methods of showing scale:</b> statement, RF, graphical — with merits and demerits.</p>
<p><b>2. Conversion:</b> worked examples (statement → RF, RF → statement in metric and English systems).</p>
<p><b>3. Classification of maps by scale and purpose:</b> cadastral, topographical, wall, atlas; physical vs cultural/thematic.</p>
<p><b>4. Topographical sheets of India:</b> numbering system, scales, conventional signs and colours.</p>
<p><b>Diagram:</b> draw a plain linear scale (e.g. RF 1:50,000 showing km) and the 4° → 1° → 15′ sheet index grid.</p>
<p><b>Conclusion:</b> Correct scale choice decides how much detail and accuracy a map can carry.</p>`,
      hi: `<p><b>भूमिका:</b> मानचित्र और मापनी की परिभाषा; मापनी मानचित्र की आत्मा है।</p>
<p><b>1. मापनी दर्शाने की विधियाँ:</b> कथनात्मक, प्रदर्शक भिन्न, आलेखी — गुण-दोष सहित।</p>
<p><b>2. रूपांतरण:</b> हल किए गए उदाहरण (कथन → RF, RF → कथन, मीट्रिक और अंग्रेज़ी दोनों प्रणालियों में)।</p>
<p><b>3. मापनी और उद्देश्य के अनुसार मानचित्रों का वर्गीकरण:</b> भू-कर, स्थलाकृतिक, दीवार, एटलस; भौतिक बनाम सांस्कृतिक/विषयगत।</p>
<p><b>4. भारत के स्थलाकृतिक पत्रक:</b> क्रमांकन प्रणाली, मापनियाँ, रूढ़ चिह्न और रंग।</p>
<p><b>चित्र:</b> एक सरल रैखिक मापनी (जैसे RF 1:50,000, किमी में) और 4° → 1° → 15′ पत्रक सूचक जाली बनाएँ।</p>
<p><b>निष्कर्ष:</b> सही मापनी का चुनाव तय करता है कि मानचित्र कितना विस्तार और शुद्धता दिखा सकता है।</p>`
    }
  },
  /* ---------- t2 ---------- */
  {
    id: 'g9-t2',
    title: { en: `Map Projections`, hi: `मानचित्र प्रक्षेप` },
    concept: {
      en: `<p>A <b>map projection</b> is a systematic method of transferring the graticule (parallels and meridians) of the spherical earth onto a flat surface. No projection can keep all properties (area, shape, direction, distance) correct at once.</p>
<p><b>Classification</b></p>
<ul>
<li><b>By developable surface</b>: <b>cylindrical</b> (cylinder touching the equator), <b>conical</b> (cone touching a standard parallel — best for mid-latitudes), <b>zenithal / azimuthal</b> (plane touching a point — best for polar areas).</li>
<li><b>By light source (perspective zenithal)</b>: <b>gnomonic</b> (light at the centre of the globe), <b>stereographic</b> (light at the opposite end/antipode), <b>orthographic</b> (light at infinity — parallel rays).</li>
<li><b>By property</b>: <b>equal-area / homolographic</b> (area correct), <b>orthomorphic / conformal</b> (shape correct over small areas; meridians and parallels cross at right angles and scale is equal in all directions at a point), <b>azimuthal</b> (true directions from the centre), <b>equidistant</b> (true distance along certain lines).</li>
</ul>
<p><b>Important projections</b></p>
<ul>
<li><b>Mercator</b> — cylindrical, <b>conformal</b>; <b>rhumb lines (loxodromes)</b> of constant compass bearing are straight lines → ideal for <b>navigation</b>. Scale increases rapidly towards the poles; poles cannot be shown; Greenland looks as big as South America.</li>
<li><b>Gnomonic</b> — all <b>great circles</b> appear as straight lines → used for planning shortest air and sea routes.</li>
<li><b>Cylindrical equal-area (Lambert)</b> — area correct, shape badly distorted at high latitudes; suits tropical areas.</li>
<li><b>Gall's (stereographic cylindrical)</b> — a compromise cylindrical projection with standard parallels at 45° N and S; used for world maps.</li>
<li><b>Simple conical with one standard parallel</b> — for narrow mid-latitude belts (e.g. Canadian Pacific railway type east–west strips).</li>
<li><b>Bonne's</b> — modified conical, <b>equal-area</b>; parallels are concentric circles truly spaced; central meridian straight, others curved; used for mid-latitude continents like Europe and Asia.</li>
<li><b>Polyconic</b> — each parallel is a standard parallel; traditionally used by the Survey of India for topographical sheets.</li>
<li><b>Sinusoidal (Sanson–Flamsteed)</b> — equal-area; parallels straight and equally spaced, meridians are sine curves; best for areas along the equator, e.g. <b>Africa, South America</b>.</li>
<li><b>Mollweide (homolographic)</b> — equal-area, elliptical; central meridian half the length of the equator; meridians are ellipses; used for <b>world distribution maps</b>.</li>
<li><b>Interrupted (Goode's homolosine)</b> — combines sinusoidal (low latitudes) and Mollweide (high latitudes), interrupted over oceans to reduce shape distortion of continents.</li>
<li><b>UTM</b> — Universal Transverse Mercator: 60 zones, each 6° of longitude wide.</li>
</ul>`,
      hi: `<p><b>मानचित्र प्रक्षेप</b> गोलाकार पृथ्वी की जाली (अक्षांश और देशांतर रेखाएँ) को समतल सतह पर उतारने की एक क्रमबद्ध विधि है। कोई भी प्रक्षेप सभी गुण (क्षेत्रफल, आकृति, दिशा, दूरी) एक साथ सही नहीं रख सकता।</p>
<p><b>वर्गीकरण</b></p>
<ul>
<li><b>विकसनीय सतह के आधार पर</b>: <b>बेलनाकार (Cylindrical)</b> (बेलन भूमध्य रेखा को स्पर्श करता है), <b>शंक्वाकार (Conical)</b> (शंकु एक मानक अक्षांश को स्पर्श करता है — मध्य अक्षांशों के लिए श्रेष्ठ), <b>खमध्य / दिगंशीय (Zenithal/Azimuthal)</b> (समतल एक बिंदु को स्पर्श करता है — ध्रुवीय क्षेत्रों के लिए श्रेष्ठ)।</li>
<li><b>प्रकाश स्रोत के आधार पर (संदर्श खमध्य)</b>: <b>नोमोनिक (Gnomonic)</b> (प्रकाश ग्लोब के केंद्र में), <b>त्रिविम (Stereographic)</b> (प्रकाश विपरीत छोर/प्रतिध्रुव पर), <b>लंबकोणीय (Orthographic)</b> (प्रकाश अनंत पर — समांतर किरणें)।</li>
<li><b>गुण के आधार पर</b>: <b>समक्षेत्र (Equal-area/Homolographic)</b> (क्षेत्रफल सही), <b>शुद्ध आकृतिक (Orthomorphic/Conformal)</b> (छोटे क्षेत्रों में आकृति सही; अक्षांश-देशांतर समकोण पर काटते हैं और एक बिंदु पर सभी दिशाओं में मापनी समान), <b>दिगंशीय (Azimuthal)</b> (केंद्र से सही दिशाएँ), <b>समदूरस्थ (Equidistant)</b> (कुछ रेखाओं के साथ सही दूरी)।</li>
</ul>
<p><b>महत्वपूर्ण प्रक्षेप</b></p>
<ul>
<li><b>मर्केटर</b> — बेलनाकार, <b>शुद्ध आकृतिक</b>; स्थिर दिक्सूचक दिशा वाली <b>रंब रेखाएँ (Loxodromes)</b> सीधी रेखाएँ बनती हैं → <b>नौवहन</b> के लिए आदर्श। ध्रुवों की ओर मापनी तेज़ी से बढ़ती है; ध्रुव नहीं दिखाए जा सकते; ग्रीनलैंड दक्षिण अमेरिका जितना बड़ा दिखता है।</li>
<li><b>नोमोनिक</b> — सभी <b>बृहत् वृत्त (Great Circles)</b> सीधी रेखाएँ दिखते हैं → सबसे छोटे वायु और समुद्री मार्गों की योजना में उपयोग।</li>
<li><b>बेलनाकार समक्षेत्र (लैम्बर्ट)</b> — क्षेत्रफल सही, उच्च अक्षांशों पर आकृति बहुत विकृत; उष्णकटिबंधीय क्षेत्रों के लिए उपयुक्त।</li>
<li><b>गॉल (त्रिविम बेलनाकार)</b> — समझौता बेलनाकार प्रक्षेप, मानक अक्षांश 45° उ. और द.; विश्व मानचित्रों में उपयोग।</li>
<li><b>एक मानक अक्षांश वाला साधारण शंक्वाकार</b> — मध्य अक्षांशों की संकरी पट्टियों के लिए (जैसे पूर्व–पश्चिम फैली रेल पट्टी)।</li>
<li><b>बोन (Bonne)</b> — संशोधित शंक्वाकार, <b>समक्षेत्र</b>; अक्षांश सही दूरी पर संकेंद्रित वृत्त; केंद्रीय देशांतर सीधी, बाकी वक्र; यूरोप और एशिया जैसे मध्य-अक्षांशीय महाद्वीपों के लिए।</li>
<li><b>बहुशंकुक (Polyconic)</b> — हर अक्षांश मानक अक्षांश है; भारतीय सर्वेक्षण विभाग ने परंपरागत रूप से स्थलाकृतिक पत्रकों के लिए इसका उपयोग किया।</li>
<li><b>ज्यावक्रीय (Sinusoidal / सैन्सन–फ़्लैमस्टीड)</b> — समक्षेत्र; अक्षांश सीधी और समान दूरी पर, देशांतर ज्या-वक्र; भूमध्य रेखा के साथ फैले क्षेत्रों जैसे <b>अफ्रीका, दक्षिण अमेरिका</b> के लिए श्रेष्ठ।</li>
<li><b>मॉलवीड (Mollweide)</b> — समक्षेत्र, दीर्घवृत्ताकार; केंद्रीय देशांतर भूमध्य रेखा की आधी लंबाई; देशांतर दीर्घवृत्त; <b>विश्व वितरण मानचित्रों</b> के लिए।</li>
<li><b>खंडित (गूड का होमोलोसाइन)</b> — निम्न अक्षांशों में ज्यावक्रीय और उच्च अक्षांशों में मॉलवीड को जोड़ता है, महासागरों पर खंडित, ताकि महाद्वीपों की आकृति कम विकृत हो।</li>
<li><b>UTM</b> — यूनिवर्सल ट्रांसवर्स मर्केटर: 60 क्षेत्र (Zones), प्रत्येक 6° देशांतर चौड़ा।</li>
</ul>`
    },
    keyPoints: [
      { en: `Conical — mid-latitudes; cylindrical — tropics/world; zenithal — polar areas.`, hi: `शंक्वाकार — मध्य अक्षांश; बेलनाकार — उष्णकटिबंध/विश्व; खमध्य — ध्रुवीय क्षेत्र।` },
      { en: `Gnomonic (light at centre) — great circles straight; Stereographic (light at antipode); Orthographic (light at infinity).`, hi: `नोमोनिक (केंद्र में प्रकाश) — बृहत् वृत्त सीधे; त्रिविम (प्रतिध्रुव पर प्रकाश); लंबकोणीय (अनंत पर प्रकाश)।` },
      { en: `Mercator — conformal; rhumb lines straight; navigation; area exaggerated towards poles.`, hi: `मर्केटर — शुद्ध आकृतिक; रंब रेखाएँ सीधी; नौवहन; ध्रुवों की ओर क्षेत्रफल बढ़ा-चढ़ा।` },
      { en: `Equal-area projections: Mollweide, Sinusoidal, Bonne, Lambert cylindrical equal-area, Goode's homolosine.`, hi: `समक्षेत्र प्रक्षेप: मॉलवीड, ज्यावक्रीय, बोन, लैम्बर्ट बेलनाकार समक्षेत्र, गूड होमोलोसाइन।` },
      { en: `Sinusoidal — Africa, South America; Bonne — Europe, Asia; Mollweide — world distributions.`, hi: `ज्यावक्रीय — अफ्रीका, दक्षिण अमेरिका; बोन — यूरोप, एशिया; मॉलवीड — विश्व वितरण।` },
      { en: `Gall's projection — stereographic cylindrical, standard parallels 45° N/S.`, hi: `गॉल प्रक्षेप — त्रिविम बेलनाकार, मानक अक्षांश 45° उ./द.।` },
      { en: `UTM — 60 zones of 6° longitude each.`, hi: `UTM — 6° देशांतर के 60 क्षेत्र।` }
    ],
    example: {
      en: `A ship sailing from Mumbai to Aden can follow a constant compass bearing drawn as a straight line on a Mercator chart. An airline planning the shortest Delhi–New York path draws a straight line on a gnomonic chart (great circle) and then transfers it to a Mercator chart, where it appears curved.`,
      hi: `मुंबई से अदन जाने वाला जहाज़ मर्केटर चार्ट पर सीधी रेखा के रूप में खींची गई स्थिर दिक्सूचक दिशा का अनुसरण कर सकता है। दिल्ली–न्यूयॉर्क का सबसे छोटा मार्ग योजना बनाने वाली एयरलाइन नोमोनिक चार्ट पर सीधी रेखा (बृहत् वृत्त) खींचती है और फिर उसे मर्केटर चार्ट पर उतारती है, जहाँ वह वक्र दिखती है।`
    },
    table: {
      title: 'Projection — property — best use',
      head: ['Projection', 'Type', 'Property', 'Best for'],
      rows: [
        ['Mercator', 'Cylindrical', 'Conformal; rhumb lines straight', 'Navigation charts'],
        ['Gall', 'Cylindrical (stereographic)', 'Compromise', 'World maps'],
        ['Cyl. equal-area (Lambert)', 'Cylindrical', 'Equal-area', 'Tropical lands'],
        ['Simple conic (1 std parallel)', 'Conical', 'Correct along std parallel', 'Narrow mid-latitude E–W belts'],
        ['Bonne', 'Modified conical', 'Equal-area', 'Europe, Asia (mid-latitudes)'],
        ['Polyconic', 'Conical', 'Each parallel standard', 'Topo sheets (SOI, traditionally)'],
        ['Sinusoidal', 'Conventional', 'Equal-area', 'Africa, South America'],
        ['Mollweide', 'Conventional (elliptical)', 'Equal-area', 'World distributions'],
        ['Gnomonic', 'Zenithal (light at centre)', 'Great circles straight', 'Shortest routes'],
        ['Polar zenithal equidistant', 'Zenithal', 'True distance from pole', 'Polar areas']
      ]
    },
    trick: {
      en: `"Mercator = Mariner". "Gnomonic = Great circle". "Sinusoidal = South America & Sahara (Africa)". "Mollweide = My whole World". Light sources: "G-S-O = Centre, Opposite, Outer space".`,
      hi: `"मर्केटर = मल्लाह (नाविक)"। "नोमोनिक = बृहत् वृत्त (Great circle)"। "ज्यावक्रीय = दक्षिण अमेरिका और सहारा (अफ्रीका)"। "मॉलवीड = मेरा पूरा विश्व"। प्रकाश स्रोत: "G-S-O = केंद्र, विपरीत छोर, अनंत आकाश"।`
    },
    mindmap: { label: 'Projections', children: [
      { label: 'Surface', children: [ { label: 'Cylindrical — Mercator, Gall' }, { label: 'Conical — Bonne, Polyconic' }, { label: 'Zenithal — Gnomonic' } ] },
      { label: 'Property', children: [ { label: 'Equal-area — Mollweide, Sinusoidal' }, { label: 'Conformal — Mercator' }, { label: 'Azimuthal' } ] },
      { label: 'Light source', children: [ { label: 'Gnomonic — centre' }, { label: 'Stereographic — antipode' }, { label: 'Orthographic — infinity' } ] }
    ] },
    asked: {
      en: `Match projection–property or projection–use (very common), Mercator characteristics (A–R), "which is NOT an equal-area projection", light-source classification.`,
      hi: `प्रक्षेप–गुण या प्रक्षेप–उपयोग मिलान (बहुत सामान्य), मर्केटर की विशेषताएँ (अभिकथन–कारण), "कौन-सा समक्षेत्र प्रक्षेप नहीं है", प्रकाश-स्रोत वर्गीकरण।`
    },
    answer: {
      en: `<p><b>Intro:</b> Define map projection and the impossibility of a perfect projection.</p>
<p><b>1. Classification:</b> by developable surface, light source, property, position of tangent (normal, transverse, oblique).</p>
<p><b>2. Important projections:</b> construction idea, properties, limitations and uses of Mercator, conical, Bonne, sinusoidal, Mollweide, gnomonic.</p>
<p><b>3. Choice of projection:</b> depends on location (latitude), shape/extent of area, and purpose (navigation, distribution, area comparison).</p>
<p><b>Diagram:</b> three developable surfaces touching a globe; sketch graticule of Mercator and sinusoidal.</p>
<p><b>Conclusion:</b> Selecting a projection is a trade-off; GIS today allows quick re-projection (e.g. UTM).</p>`,
      hi: `<p><b>भूमिका:</b> मानचित्र प्रक्षेप की परिभाषा और पूर्ण प्रक्षेप की असंभवता।</p>
<p><b>1. वर्गीकरण:</b> विकसनीय सतह, प्रकाश स्रोत, गुण, स्पर्श स्थिति (सामान्य, अनुप्रस्थ, तिर्यक) के आधार पर।</p>
<p><b>2. महत्वपूर्ण प्रक्षेप:</b> मर्केटर, शंक्वाकार, बोन, ज्यावक्रीय, मॉलवीड, नोमोनिक — रचना का विचार, गुण, सीमाएँ और उपयोग।</p>
<p><b>3. प्रक्षेप का चुनाव:</b> स्थिति (अक्षांश), क्षेत्र की आकृति/विस्तार और उद्देश्य (नौवहन, वितरण, क्षेत्रफल तुलना) पर निर्भर।</p>
<p><b>चित्र:</b> ग्लोब को स्पर्श करती तीन विकसनीय सतहें; मर्केटर और ज्यावक्रीय की जाली का रेखाचित्र।</p>
<p><b>निष्कर्ष:</b> प्रक्षेप का चुनाव एक समझौता है; आज GIS से तुरंत पुनः-प्रक्षेपण (जैसे UTM) संभव है।</p>`
    }
  },
  /* ---------- t3 ---------- */
  {
    id: 'g9-t3',
    title: { en: `Cartographic Representation: Dot, Choropleth, Isopleth, Flow and Diagrams`, hi: `मानचित्रीय निरूपण: बिंदु, वर्णमात्री, सममान रेखा, प्रवाह एवं आरेख` },
    concept: {
      en: `<p>Thematic maps show the distribution of one theme. Choice of method depends on whether data are <b>qualitative</b> or <b>quantitative</b>, <b>discrete</b> or <b>continuous</b>, <b>absolute</b> or <b>relative</b>.</p>
<ul>
<li><b>Dot method</b> — each dot = fixed value (e.g. 1 dot = 5,000 persons); shows <b>absolute</b> distribution and clustering of discrete data (population, livestock, crop area). Needs choice of dot value and dot size.</li>
<li><b>Choropleth</b> — areas (administrative units) shaded according to <b>ratios/densities/percentages</b> (population density, literacy rate). Darker shade = higher value. Weakness: assumes uniform value inside each unit and shows abrupt change at boundaries.</li>
<li><b>Isopleth</b> — lines joining places of equal value; for <b>continuous</b> phenomena (temperature, rainfall, pressure, relief). Values between points are interpolated.</li>
<li><b>Chorochromatic</b> — different colours for qualitative categories (soil types, land use, vegetation types). <b>Choroschematic</b> — symbols/letters for qualitative distribution.</li>
<li><b>Flow map</b> — lines/bands whose <b>width is proportional to volume</b> of movement (traffic, migration, trade).</li>
<li><b>Proportional symbols</b> — bars (length ∝ value), circles (radius ∝ <b>square root</b> of value), spheres/cubes (radius/side ∝ <b>cube root</b> of value).</li>
<li><b>Pie diagram</b> — angle of a sector = (component ÷ total) × 360°.</li>
</ul>
<p><b>Isolines to remember</b>: isotherm — temperature; isobar — pressure; isohyet — rainfall; isohaline — salinity; isobath — sea depth; contour — height; isoneph — cloudiness; isohel — sunshine; isobront — thunderstorm (same time); isochrone — equal travel time; isotim — equal transport cost from one source; isodapane — equal total transport cost (Weber).</p>
<p><b>Climatic diagrams</b>: <b>climograph</b> (Griffith Taylor — wet-bulb temperature vs relative humidity), <b>hythergraph</b> (temperature vs rainfall), <b>ergograph</b> (climate + crop calendar), <b>wind rose</b> (direction and frequency of winds), <b>ombrothermic</b> diagram.</p>`,
      hi: `<p>विषयगत मानचित्र एक विषय का वितरण दिखाते हैं। विधि का चुनाव इस पर निर्भर है कि आँकड़े <b>गुणात्मक</b> हैं या <b>मात्रात्मक</b>, <b>विविक्त (Discrete)</b> हैं या <b>सतत (Continuous)</b>, <b>निरपेक्ष</b> हैं या <b>सापेक्ष</b>।</p>
<ul>
<li><b>बिंदु विधि (Dot Method)</b> — प्रत्येक बिंदु = निश्चित मान (जैसे 1 बिंदु = 5,000 व्यक्ति); विविक्त आँकड़ों का <b>निरपेक्ष</b> वितरण और संकेंद्रण दिखाती है (जनसंख्या, पशुधन, फ़सल क्षेत्र)। बिंदु मान और आकार का चुनाव आवश्यक।</li>
<li><b>वर्णमात्री (Choropleth)</b> — क्षेत्रों (प्रशासनिक इकाइयों) को <b>अनुपात/घनत्व/प्रतिशत</b> के अनुसार छायांकित किया जाता है (जनसंख्या घनत्व, साक्षरता दर)। गहरी छाया = अधिक मान। कमी: प्रत्येक इकाई के भीतर समान मान मान लेता है और सीमाओं पर अचानक परिवर्तन दिखाता है।</li>
<li><b>सममान रेखा (Isopleth)</b> — समान मान वाले स्थानों को मिलाने वाली रेखाएँ; <b>सतत</b> घटनाओं के लिए (तापमान, वर्षा, दाब, उच्चावच)। बिंदुओं के बीच के मान अंतर्वेशित (Interpolate) किए जाते हैं।</li>
<li><b>वर्णारेखी (Chorochromatic)</b> — गुणात्मक श्रेणियों के लिए अलग रंग (मृदा प्रकार, भूमि उपयोग, वनस्पति प्रकार)। <b>चिह्नारेखी (Choroschematic)</b> — गुणात्मक वितरण के लिए प्रतीक/अक्षर।</li>
<li><b>प्रवाह मानचित्र (Flow Map)</b> — रेखाएँ/पट्टियाँ जिनकी <b>चौड़ाई गति की मात्रा के समानुपाती</b> होती है (यातायात, प्रवास, व्यापार)।</li>
<li><b>आनुपातिक प्रतीक</b> — दंड (लंबाई ∝ मान), वृत्त (त्रिज्या ∝ मान का <b>वर्गमूल</b>), गोले/घन (त्रिज्या/भुजा ∝ मान का <b>घनमूल</b>)।</li>
<li><b>वृत्त आरेख (Pie Diagram)</b> — खंड का कोण = (घटक ÷ कुल) × 360°।</li>
</ul>
<p><b>याद रखने योग्य सममान रेखाएँ</b>: समताप रेखा (Isotherm) — तापमान; समदाब (Isobar) — दाब; समवर्षा (Isohyet) — वर्षा; समलवण (Isohaline) — लवणता; समगहराई (Isobath) — समुद्री गहराई; समोच्च (Contour) — ऊँचाई; समबादल (Isoneph) — मेघाच्छादन; समधूप (Isohel) — धूप; Isobront — गरज-तूफ़ान (एक ही समय); समकाल रेखा (Isochrone) — समान यात्रा समय; Isotim — एक स्रोत से समान परिवहन लागत; समलागत रेखा (Isodapane) — समान कुल परिवहन लागत (वेबर)।</p>
<p><b>जलवायु आरेख</b>: <b>क्लाइमोग्राफ़</b> (ग्रिफ़िथ टेलर — आर्द्र बल्ब तापमान बनाम सापेक्ष आर्द्रता), <b>हीदरग्राफ़ (Hythergraph)</b> (तापमान बनाम वर्षा), <b>अर्गोग्राफ़ (Ergograph)</b> (जलवायु + फ़सल कैलेंडर), <b>पवन आरेख (Wind Rose)</b> (पवनों की दिशा और आवृत्ति), <b>ओम्ब्रोथर्मिक</b> आरेख।</p>`
    },
    keyPoints: [
      { en: `Dot = absolute, discrete distribution; Choropleth = ratios per areal unit; Isopleth = continuous data.`, hi: `बिंदु = निरपेक्ष, विविक्त वितरण; वर्णमात्री = प्रति क्षेत्रीय इकाई अनुपात; सममान रेखा = सतत आँकड़े।` },
      { en: `Chorochromatic = colours for qualitative classes (land use, soils).`, hi: `वर्णारेखी = गुणात्मक वर्गों के लिए रंग (भूमि उपयोग, मृदा)।` },
      { en: `Flow map — band width proportional to volume.`, hi: `प्रवाह मानचित्र — पट्टी की चौड़ाई मात्रा के समानुपाती।` },
      { en: `Circle radius ∝ √value; sphere radius ∝ ∛value.`, hi: `वृत्त की त्रिज्या ∝ √मान; गोले की त्रिज्या ∝ ∛मान।` },
      { en: `Pie sector angle = (value/total) × 360°.`, hi: `वृत्त खंड कोण = (मान/कुल) × 360°।` },
      { en: `Isohyet = rainfall; isohaline = salinity; isobath = depth; isoneph = cloud; isohel = sunshine.`, hi: `समवर्षा = वर्षा; समलवण = लवणता; समगहराई = गहराई; Isoneph = मेघ; Isohel = धूप।` },
      { en: `Isotim and isodapane are Weber's transport-cost lines; isochrone = equal time.`, hi: `Isotim और Isodapane वेबर की परिवहन-लागत रेखाएँ हैं; Isochrone = समान समय।` },
      { en: `Climograph — Griffith Taylor (wet-bulb temperature vs relative humidity).`, hi: `क्लाइमोग्राफ़ — ग्रिफ़िथ टेलर (आर्द्र बल्ब तापमान बनाम सापेक्ष आर्द्रता)।` }
    ],
    example: {
      en: `Census 2011 data: population density of Indian states → choropleth; number of persons in districts → dot map; annual rainfall from IMD stations → isohyets; inter-state migration → flow map.`,
      hi: `जनगणना 2011 के आँकड़े: भारतीय राज्यों का जनसंख्या घनत्व → वर्णमात्री; ज़िलों में व्यक्तियों की संख्या → बिंदु मानचित्र; IMD स्टेशनों की वार्षिक वर्षा → समवर्षा रेखाएँ; अंतर-राज्यीय प्रवास → प्रवाह मानचित्र।`
    },
    table: {
      title: 'Which method for which data?',
      head: ['Method', 'Data type', 'Example'],
      rows: [
        ['Dot', 'Absolute, discrete', 'Population number, cattle'],
        ['Choropleth', 'Relative (ratio/density) per areal unit', 'Density, literacy %'],
        ['Isopleth', 'Continuous', 'Temperature, rainfall, relief'],
        ['Chorochromatic', 'Qualitative (colour)', 'Soil types, land use'],
        ['Choroschematic', 'Qualitative (symbols)', 'Crops by letters/symbols'],
        ['Flow', 'Movement volume', 'Traffic, migration, trade'],
        ['Proportional circles', 'Absolute values at points', 'City populations']
      ]
    },
    trick: {
      en: `"Dots Count, Chloro-Compares, Iso-Joins": dots count heads, choropleth compares ratios, isopleth joins equal values. "Isohyet — Hyetos = rain" (Greek); "Haline — salt"; "Bath — deep".`,
      hi: `"बिंदु गिनें, वर्णमात्री तुलना करे, सममान जोड़े": बिंदु संख्या गिनते हैं, वर्णमात्री अनुपातों की तुलना करता है, सममान रेखा समान मानों को जोड़ती है। "Hyet = वर्षा", "Haline = नमक", "Bath = गहरा"।`
    },
    mindmap: { label: 'Thematic mapping', children: [
      { label: 'Quantitative', children: [ { label: 'Dot — absolute' }, { label: 'Choropleth — ratio' }, { label: 'Isopleth — continuous' }, { label: 'Flow — movement' } ] },
      { label: 'Qualitative', children: [ { label: 'Chorochromatic' }, { label: 'Choroschematic' } ] },
      { label: 'Diagrams', children: [ { label: 'Pie, bars' }, { label: 'Climograph — Taylor' }, { label: 'Wind rose' } ] }
    ] },
    asked: {
      en: `Match isoline–element, match method–data type, "most suitable method to show population density", pie angle calculation, proportional circle (square root) logic.`,
      hi: `सममान रेखा–तत्व मिलान, विधि–आँकड़ा प्रकार मिलान, "जनसंख्या घनत्व दिखाने की सबसे उपयुक्त विधि", वृत्त आरेख कोण गणना, आनुपातिक वृत्त (वर्गमूल) तर्क।`
    },
    answer: {
      en: `<p><b>Intro:</b> Thematic cartography converts statistical data into visual spatial patterns.</p>
<p><b>1. Classification of data:</b> qualitative/quantitative; discrete/continuous; absolute/relative.</p>
<p><b>2. Quantitative methods:</b> dot, choropleth, isopleth, proportional symbols, flow — principle, construction steps, merits and limitations.</p>
<p><b>3. Qualitative methods:</b> chorochromatic, choroschematic.</p>
<p><b>4. Diagrams:</b> bar, pie, climograph, hythergraph, wind rose.</p>
<p><b>Diagram:</b> a small choropleth (five classes) and an isopleth sketch with interpolation.</p>
<p><b>Conclusion:</b> The method must match the data; GIS has automated class intervals (equal interval, quantile, natural breaks).</p>`,
      hi: `<p><b>भूमिका:</b> विषयगत मानचित्रकला सांख्यिकीय आँकड़ों को दृश्य स्थानिक प्रतिरूपों में बदलती है।</p>
<p><b>1. आँकड़ों का वर्गीकरण:</b> गुणात्मक/मात्रात्मक; विविक्त/सतत; निरपेक्ष/सापेक्ष।</p>
<p><b>2. मात्रात्मक विधियाँ:</b> बिंदु, वर्णमात्री, सममान रेखा, आनुपातिक प्रतीक, प्रवाह — सिद्धांत, रचना के चरण, गुण और सीमाएँ।</p>
<p><b>3. गुणात्मक विधियाँ:</b> वर्णारेखी, चिह्नारेखी।</p>
<p><b>4. आरेख:</b> दंड, वृत्त, क्लाइमोग्राफ़, हीदरग्राफ़, पवन आरेख।</p>
<p><b>चित्र:</b> एक छोटा वर्णमात्री (पाँच वर्ग) और अंतर्वेशन सहित सममान रेखा रेखाचित्र।</p>
<p><b>निष्कर्ष:</b> विधि आँकड़ों के अनुरूप होनी चाहिए; GIS ने वर्ग अंतराल (समान अंतराल, चतुर्थक, प्राकृतिक विराम) को स्वचालित कर दिया है।</p>`
    }
  },
  /* ---------- t4 ---------- */
  {
    id: 'g9-t4',
    title: { en: `Remote Sensing: EMR, Resolutions, Sensors, Indian Satellites and NDVI`, hi: `सुदूर संवेदन: विद्युत-चुंबकीय विकिरण, विभेदन, संवेदक, भारतीय उपग्रह एवं NDVI` },
    concept: {
      en: `<p><b>Remote sensing</b> = collecting information about objects without physical contact, by recording <b>electromagnetic radiation (EMR)</b> reflected or emitted from them. Stages: energy source → atmosphere → interaction with target → sensor → transmission → processing → interpretation → application.</p>
<p><b>EMR spectrum (approx.)</b>: ultraviolet &lt; 0.4 µm; <b>visible 0.4–0.7 µm</b> (blue 0.4–0.5, green 0.5–0.6, red 0.6–0.7); <b>near infrared (NIR) 0.7–1.3 µm</b>; short-wave IR 1.3–3 µm; <b>thermal IR</b> roughly 3–14 µm (main atmospheric window 8–14 µm); <b>microwave</b> 1 mm–1 m.</p>
<p><b>Atmospheric scattering</b>: <b>Rayleigh</b> (particles much smaller than wavelength; affects short wavelengths → blue sky), <b>Mie</b> (particles about equal to wavelength — dust, smoke), <b>non-selective</b> (large droplets; all wavelengths equally → white clouds).</p>
<p><b>Passive vs active</b>: passive sensors record natural (sun) energy — cameras, multispectral scanners; <b>active</b> sensors send their own energy — <b>RADAR / SAR</b> (microwave, works through clouds and at night), <b>LiDAR</b> (laser).</p>
<p><b>Four resolutions</b>: <b>spatial</b> (smallest ground area — pixel size), <b>spectral</b> (number and width of bands), <b>radiometric</b> (sensitivity — bits; 8-bit = 256 grey levels), <b>temporal</b> (revisit time).</p>
<p><b>Orbits</b>: <b>geostationary</b> (~36,000 km, over equator, period = 24 h; weather/communication — INSAT); <b>sun-synchronous polar</b> (~600–900 km; crosses the equator at the same local time; earth resources — IRS, Landsat).</p>
<p><b>Spectral signatures</b>: healthy vegetation absorbs red and blue (chlorophyll) and reflects strongly in <b>NIR</b> (leaf internal structure); water absorbs NIR (appears dark); dry soil reflectance rises steadily with wavelength. In a <b>standard False Colour Composite (FCC)</b>, NIR is shown in red, red in green, and green in blue — so <b>vegetation appears red</b>.</p>
<p><b>NDVI</b> = (NIR − Red) ÷ (NIR + Red); range <b>−1 to +1</b>. Dense healthy vegetation: high positive (around 0.6–0.9); bare soil: near 0; water, snow, clouds: negative or near zero.</p>
<p><b>Elements of image interpretation</b>: tone/colour, texture, pattern, shape, size, shadow, site and association.</p>
<p><b>Indian programme</b>: Aryabhata (1975, first Indian satellite); Bhaskara-I (1979, experimental earth observation); <b>IRS-1A (1988)</b> — first operational Indian remote sensing satellite; <b>Resourcesat</b> (LISS-III, LISS-IV, AWiFS — agriculture, resources); <b>Cartosat</b> series (high-resolution panchromatic, stereo — cartography); <b>Oceansat</b> (ocean colour, scatterometer); <b>RISAT</b> (radar imaging — all-weather); <b>INSAT / Kalpana-1</b> (meteorology). NRSC, Hyderabad, receives and distributes data; IIRS, Dehradun, trains. Landsat-1 (1972, USA) was the first civilian earth-resources satellite.</p>`,
      hi: `<p><b>सुदूर संवेदन</b> = वस्तुओं से भौतिक संपर्क के बिना, उनसे परावर्तित या उत्सर्जित <b>विद्युत-चुंबकीय विकिरण (EMR)</b> को रिकॉर्ड करके सूचना एकत्र करना। चरण: ऊर्जा स्रोत → वायुमंडल → लक्ष्य से अंतःक्रिया → संवेदक (Sensor) → प्रेषण → प्रसंस्करण → व्याख्या → उपयोग।</p>
<p><b>EMR स्पेक्ट्रम (लगभग)</b>: पराबैंगनी &lt; 0.4 µm; <b>दृश्य 0.4–0.7 µm</b> (नीला 0.4–0.5, हरा 0.5–0.6, लाल 0.6–0.7); <b>निकट अवरक्त (NIR) 0.7–1.3 µm</b>; लघु-तरंग अवरक्त 1.3–3 µm; <b>तापीय अवरक्त</b> लगभग 3–14 µm (मुख्य वायुमंडलीय खिड़की 8–14 µm); <b>सूक्ष्म तरंग (Microwave)</b> 1 मिमी–1 मी।</p>
<p><b>वायुमंडलीय प्रकीर्णन</b>: <b>रैले (Rayleigh)</b> (तरंगदैर्ध्य से बहुत छोटे कण; छोटी तरंगों को प्रभावित → नीला आकाश), <b>मी (Mie)</b> (तरंगदैर्ध्य के लगभग बराबर कण — धूल, धुआँ), <b>अचयनात्मक (Non-selective)</b> (बड़ी बूँदें; सभी तरंगें बराबर → सफ़ेद बादल)।</p>
<p><b>निष्क्रिय बनाम सक्रिय</b>: निष्क्रिय (Passive) संवेदक प्राकृतिक (सूर्य) ऊर्जा रिकॉर्ड करते हैं — कैमरे, बहु-स्पेक्ट्रमी स्कैनर; <b>सक्रिय (Active)</b> संवेदक अपनी ऊर्जा भेजते हैं — <b>RADAR / SAR</b> (सूक्ष्म तरंग, बादलों के आर-पार और रात में भी कार्य), <b>LiDAR</b> (लेज़र)।</p>
<p><b>चार विभेदन (Resolutions)</b>: <b>स्थानिक</b> (सबसे छोटा भू-क्षेत्र — पिक्सेल आकार), <b>स्पेक्ट्रमी</b> (पट्टियों की संख्या और चौड़ाई), <b>विकिरणमितीय (Radiometric)</b> (संवेदनशीलता — बिट; 8-बिट = 256 धूसर स्तर), <b>कालिक (Temporal)</b> (पुनः भ्रमण समय)।</p>
<p><b>कक्षाएँ</b>: <b>भूस्थिर (Geostationary)</b> (~36,000 किमी, भूमध्य रेखा के ऊपर, आवर्तकाल = 24 घंटे; मौसम/संचार — INSAT); <b>सूर्य-तुल्यकालिक ध्रुवीय (Sun-synchronous)</b> (~600–900 किमी; भूमध्य रेखा को एक ही स्थानीय समय पर पार करता है; भू-संसाधन — IRS, लैंडसैट)।</p>
<p><b>स्पेक्ट्रमी चिह्न (Spectral Signature)</b>: स्वस्थ वनस्पति लाल और नीला अवशोषित करती है (पर्णहरित) और <b>NIR</b> में तीव्र परावर्तन करती है (पत्ती की आंतरिक संरचना); जल NIR अवशोषित करता है (गहरा दिखता है); शुष्क मिट्टी का परावर्तन तरंगदैर्ध्य के साथ बढ़ता है। <b>मानक छद्म रंगीन संयोजन (Standard FCC)</b> में NIR लाल में, लाल हरे में, और हरा नीले में दिखाया जाता है — इसलिए <b>वनस्पति लाल दिखती है</b>।</p>
<p><b>NDVI</b> = (NIR − लाल) ÷ (NIR + लाल); परास <b>−1 से +1</b>। घनी स्वस्थ वनस्पति: अधिक धनात्मक (लगभग 0.6–0.9); नंगी मिट्टी: लगभग 0; जल, हिम, बादल: ऋणात्मक या लगभग शून्य।</p>
<p><b>प्रतिबिंब व्याख्या के तत्व</b>: आभा/रंग, गठन (Texture), प्रतिरूप, आकृति, आकार, छाया, स्थल और साहचर्य।</p>
<p><b>भारतीय कार्यक्रम</b>: आर्यभट (1975, पहला भारतीय उपग्रह); भास्कर-I (1979, प्रायोगिक भू-प्रेक्षण); <b>IRS-1A (1988)</b> — पहला प्रचालनात्मक भारतीय सुदूर संवेदन उपग्रह; <b>रिसोर्ससैट</b> (LISS-III, LISS-IV, AWiFS — कृषि, संसाधन); <b>कार्टोसैट</b> श्रृंखला (उच्च विभेदन पैनक्रोमैटिक, त्रिविम — मानचित्रण); <b>ओशनसैट</b> (समुद्री रंग, स्कैटरोमीटर); <b>RISAT</b> (रडार प्रतिबिंबन — हर मौसम में); <b>INSAT / कल्पना-1</b> (मौसम विज्ञान)। NRSC, हैदराबाद आँकड़े प्राप्त और वितरित करता है; IIRS, देहरादून प्रशिक्षण देता है। लैंडसैट-1 (1972, अमेरिका) पहला नागरिक भू-संसाधन उपग्रह था।</p>`
    },
    keyPoints: [
      { en: `Visible 0.4–0.7 µm; NIR 0.7–1.3 µm; thermal window 8–14 µm; microwave 1 mm–1 m.`, hi: `दृश्य 0.4–0.7 µm; NIR 0.7–1.3 µm; तापीय खिड़की 8–14 µm; सूक्ष्म तरंग 1 मिमी–1 मी।` },
      { en: `Four resolutions: spatial, spectral, radiometric, temporal. 8-bit = 256 levels.`, hi: `चार विभेदन: स्थानिक, स्पेक्ट्रमी, विकिरणमितीय, कालिक। 8-बिट = 256 स्तर।` },
      { en: `RADAR/SAR and LiDAR are active; microwave penetrates clouds.`, hi: `RADAR/SAR और LiDAR सक्रिय हैं; सूक्ष्म तरंग बादलों को भेदती है।` },
      { en: `Rayleigh scattering → blue sky; non-selective → white clouds.`, hi: `रैले प्रकीर्णन → नीला आकाश; अचयनात्मक → सफ़ेद बादल।` },
      { en: `Healthy vegetation: high NIR reflectance; appears red in standard FCC.`, hi: `स्वस्थ वनस्पति: NIR में उच्च परावर्तन; मानक FCC में लाल दिखती है।` },
      { en: `NDVI = (NIR − Red)/(NIR + Red), range −1 to +1; water negative.`, hi: `NDVI = (NIR − लाल)/(NIR + लाल), परास −1 से +1; जल ऋणात्मक।` },
      { en: `Geostationary ~36,000 km (INSAT); sun-synchronous ~600–900 km (IRS, Landsat).`, hi: `भूस्थिर ~36,000 किमी (INSAT); सूर्य-तुल्यकालिक ~600–900 किमी (IRS, लैंडसैट)।` },
      { en: `IRS-1A (1988) first operational Indian RS satellite; Cartosat — mapping; RISAT — radar; Oceansat — ocean.`, hi: `IRS-1A (1988) पहला प्रचालनात्मक भारतीय सुदूर संवेदन उपग्रह; कार्टोसैट — मानचित्रण; RISAT — रडार; ओशनसैट — महासागर।` }
    ],
    example: {
      en: `If a pixel has NIR reflectance 0.50 and red reflectance 0.10, NDVI = (0.50 − 0.10)/(0.50 + 0.10) = 0.40/0.60 ≈ 0.67 — healthy vegetation, e.g. a Punjab wheat field in February.`,
      hi: `यदि किसी पिक्सेल का NIR परावर्तन 0.50 और लाल परावर्तन 0.10 है, तो NDVI = (0.50 − 0.10)/(0.50 + 0.10) = 0.40/0.60 ≈ 0.67 — स्वस्थ वनस्पति, जैसे फ़रवरी में पंजाब का गेहूँ का खेत।`
    },
    table: {
      title: 'Indian earth observation satellites',
      head: ['Satellite / series', 'Main purpose'],
      rows: [
        ['Aryabhata (1975)', 'First Indian satellite (scientific)'],
        ['Bhaskara-I (1979)', 'Experimental earth observation'],
        ['IRS-1A (1988)', 'First operational remote sensing satellite'],
        ['Resourcesat (LISS-III, LISS-IV, AWiFS)', 'Agriculture, natural resources'],
        ['Cartosat', 'High-resolution mapping, stereo, DEM'],
        ['Oceansat', 'Ocean colour, winds (scatterometer)'],
        ['RISAT', 'Radar (SAR) all-weather imaging'],
        ['INSAT / Kalpana-1', 'Meteorology (geostationary)']
      ]
    },
    trick: {
      en: `VIBGYOR is 0.4–0.7: "Four to Seven is what we see". FCC rule "NIR goes Red, so trees look Red". Resolutions = "SSRT — Size, Spectrum, Radiometry, Time".`,
      hi: `इंद्रधनुष 0.4–0.7: "चार से सात — जो हम देखें"। FCC नियम "NIR लाल बने, इसलिए पेड़ लाल दिखें"। विभेदन = "SSRT — आकार, स्पेक्ट्रम, विकिरणमिति, समय"।`
    },
    mindmap: { label: 'Remote Sensing', children: [
      { label: 'EMR', children: [ { label: 'Visible 0.4–0.7' }, { label: 'NIR 0.7–1.3' }, { label: 'Thermal 8–14' }, { label: 'Microwave' } ] },
      { label: 'Resolutions', children: [ { label: 'Spatial' }, { label: 'Spectral' }, { label: 'Radiometric' }, { label: 'Temporal' } ] },
      { label: 'Sensors', children: [ { label: 'Passive — optical' }, { label: 'Active — RADAR, LiDAR' } ] },
      { label: 'India', children: [ { label: 'IRS-1A 1988' }, { label: 'Cartosat, RISAT' } ] },
      { label: 'Indices', children: [ { label: 'NDVI −1 to +1' } ] }
    ] },
    asked: {
      en: `Match band–wavelength, match satellite–purpose, NDVI calculation/range, types of resolution, active vs passive (A–R), FCC colour of vegetation, orbit heights.`,
      hi: `पट्टी–तरंगदैर्ध्य मिलान, उपग्रह–उद्देश्य मिलान, NDVI गणना/परास, विभेदन के प्रकार, सक्रिय बनाम निष्क्रिय (अभिकथन–कारण), FCC में वनस्पति का रंग, कक्षा ऊँचाइयाँ।`
    },
    answer: {
      en: `<p><b>Intro:</b> Define remote sensing; it gives synoptic, repetitive and multispectral coverage.</p>
<p><b>1. Principles:</b> EMR spectrum, atmospheric windows, scattering, spectral signatures (draw curves for vegetation, soil, water).</p>
<p><b>2. Platforms, sensors and resolutions:</b> orbits; passive/active; four resolutions.</p>
<p><b>3. Image interpretation and processing:</b> visual elements; digital — FCC, classification, NDVI.</p>
<p><b>4. Indian remote sensing programme:</b> IRS series, Cartosat, Resourcesat, RISAT, NRSC.</p>
<p><b>5. Applications:</b> crop estimation, drought, flood mapping, forest cover, urban sprawl.</p>
<p><b>Diagram:</b> spectral reflectance curves; flow diagram of the remote sensing process.</p>
<p><b>Conclusion:</b> Remote sensing with GIS is now the backbone of resource management and disaster response in India.</p>`,
      hi: `<p><b>भूमिका:</b> सुदूर संवेदन की परिभाषा; यह संक्षिप्त-विहंगम (Synoptic), आवर्ती और बहु-स्पेक्ट्रमी आवरण देता है।</p>
<p><b>1. सिद्धांत:</b> EMR स्पेक्ट्रम, वायुमंडलीय खिड़कियाँ, प्रकीर्णन, स्पेक्ट्रमी चिह्न (वनस्पति, मिट्टी, जल के वक्र बनाएँ)।</p>
<p><b>2. प्लेटफ़ॉर्म, संवेदक और विभेदन:</b> कक्षाएँ; निष्क्रिय/सक्रिय; चार विभेदन।</p>
<p><b>3. प्रतिबिंब व्याख्या और प्रसंस्करण:</b> दृश्य तत्व; अंकीय — FCC, वर्गीकरण, NDVI।</p>
<p><b>4. भारतीय सुदूर संवेदन कार्यक्रम:</b> IRS श्रृंखला, कार्टोसैट, रिसोर्ससैट, RISAT, NRSC।</p>
<p><b>5. उपयोग:</b> फ़सल अनुमान, सूखा, बाढ़ मानचित्रण, वन आवरण, नगरीय फैलाव।</p>
<p><b>चित्र:</b> स्पेक्ट्रमी परावर्तन वक्र; सुदूर संवेदन प्रक्रिया का प्रवाह-चित्र।</p>
<p><b>निष्कर्ष:</b> GIS के साथ सुदूर संवेदन आज भारत में संसाधन प्रबंधन और आपदा प्रतिक्रिया की रीढ़ है।</p>`
    }
  },
  /* ---------- t5 ---------- */
  {
    id: 'g9-t5',
    title: { en: `GIS and GNSS (GPS, NavIC)`, hi: `भौगोलिक सूचना तंत्र (GIS) एवं GNSS (GPS, NavIC)` },
    concept: {
      en: `<p><b>GIS (Geographic Information System)</b> — a computer-based system to capture, store, manipulate, analyse and display <b>spatially referenced data</b>. Components: <b>hardware, software, data, people, methods</b>. The first GIS was the <b>Canada Geographic Information System</b> (1960s), developed by <b>Roger Tomlinson</b> — "father of GIS". Ian McHarg's <i>Design with Nature</i> (1969) popularised the map-overlay idea.</p>
<p><b>Data models</b></p>
<ul>
<li><b>Vector</b> — points, lines, polygons with exact coordinates; stores <b>topology</b> (connectivity, adjacency, containment); good for boundaries, roads, networks; compact, precise; complex overlay.</li>
<li><b>Raster</b> — grid of cells (pixels), each with one value; cell size = resolution; good for continuous data (elevation, satellite images); simple overlay; large file size; "blocky" boundaries.</li>
</ul>
<p>Spatial data (where) + <b>attribute data</b> (what — stored in attribute tables). Common formats: shapefile (vector), GeoTIFF (raster).</p>
<p><b>Key operations</b>: <b>georeferencing</b> (assigning real coordinates to a scanned map/image); digitisation; <b>buffer</b> (zone at a fixed distance around a feature — e.g. 500 m around a river); <b>overlay</b> (union, intersect, identity — combining layers, e.g. site suitability); <b>network analysis</b> (shortest route); <b>interpolation</b> (IDW, kriging, spline — estimating values at unsampled points); query.</p>
<p><b>Terrain models</b>: <b>DEM</b> (Digital Elevation Model — raster grid of heights; SRTM, CartoDEM from Cartosat-1); <b>TIN</b> (Triangulated Irregular Network — vector model of non-overlapping triangles, usually Delaunay triangulation; denser triangles where terrain is complex). Derivatives: slope, aspect, hillshade, watershed, viewshed.</p>
<p><b>Tobler's First Law of Geography</b> (1970): "Everything is related to everything else, but near things are more related than distant things" — the basis of interpolation and spatial autocorrelation.</p>
<p><b>GNSS</b> (Global Navigation Satellite Systems): <b>GPS</b> (USA, NAVSTAR; at least 24 satellites in 6 orbital planes at ~20,200 km), <b>GLONASS</b> (Russia), <b>Galileo</b> (European Union), <b>BeiDou</b> (China). Regional: <b>NavIC / IRNSS</b> (India — 7 satellites: 3 geostationary + 4 geosynchronous inclined; covers India and about 1,500 km around it), QZSS (Japan). Positioning by <b>trilateration</b>; at least <b>4 satellites</b> needed for a 3-D fix (latitude, longitude, height + receiver clock error). <b>DGPS</b> uses a fixed base station to correct errors. <b>GAGAN</b> — India's satellite-based augmentation system (ISRO + Airports Authority of India) for aviation.</p>`,
      hi: `<p><b>GIS (भौगोलिक सूचना तंत्र)</b> — <b>स्थानिक संदर्भ वाले आँकड़ों</b> को एकत्र, संग्रहित, परिवर्तित, विश्लेषित और प्रदर्शित करने का कंप्यूटर-आधारित तंत्र। घटक: <b>हार्डवेयर, सॉफ़्टवेयर, आँकड़े, लोग, विधियाँ</b>। पहला GIS <b>कनाडा ज्योग्राफ़िक इन्फ़ॉर्मेशन सिस्टम</b> (1960 का दशक) था, जिसे <b>रॉजर टॉमलिन्सन</b> ने विकसित किया — "GIS के जनक"। इयान मैकहार्ग की <i>डिज़ाइन विद नेचर</i> (1969) ने मानचित्र-अध्यारोपण (Overlay) के विचार को लोकप्रिय बनाया।</p>
<p><b>आँकड़ा मॉडल</b></p>
<ul>
<li><b>सदिश (Vector)</b> — सटीक निर्देशांकों वाले बिंदु, रेखाएँ, बहुभुज; <b>सांस्थितिकी (Topology)</b> संग्रहित करता है (संयोजकता, निकटता, अंतर्विष्टता); सीमाओं, सड़कों, जालों के लिए अच्छा; संक्षिप्त, सटीक; अध्यारोपण जटिल।</li>
<li><b>रैस्टर (Raster)</b> — कोशिकाओं (पिक्सेल) की जाली, प्रत्येक में एक मान; कोशिका आकार = विभेदन; सतत आँकड़ों (ऊँचाई, उपग्रह प्रतिबिंब) के लिए अच्छा; अध्यारोपण सरल; फ़ाइल बड़ी; सीमाएँ "खंडित/सीढ़ीदार"।</li>
</ul>
<p>स्थानिक आँकड़े (कहाँ) + <b>गुण/विशेषता आँकड़े (Attribute Data)</b> (क्या — विशेषता तालिकाओं में)। सामान्य प्रारूप: शेपफ़ाइल (सदिश), GeoTIFF (रैस्टर)।</p>
<p><b>मुख्य संक्रियाएँ</b>: <b>भू-संदर्भन (Georeferencing)</b> (स्कैन किए मानचित्र/प्रतिबिंब को वास्तविक निर्देशांक देना); अंकीकरण (Digitisation); <b>बफ़र</b> (किसी लक्षण के चारों ओर निश्चित दूरी का क्षेत्र — जैसे नदी के चारों ओर 500 मी); <b>अध्यारोपण (Overlay)</b> (संघ, प्रतिच्छेद, पहचान — परतों को जोड़ना, जैसे स्थल उपयुक्तता); <b>जाल विश्लेषण</b> (सबसे छोटा मार्ग); <b>अंतर्वेशन (Interpolation)</b> (IDW, क्रिगिंग, स्प्लाइन — बिना नमूने वाले बिंदुओं के मान का अनुमान); प्रश्न (Query)।</p>
<p><b>भू-भाग मॉडल</b>: <b>DEM</b> (अंकीय उन्नयन मॉडल — ऊँचाइयों की रैस्टर जाली; SRTM, कार्टोसैट-1 से CartoDEM); <b>TIN</b> (त्रिभुजाकार अनियमित जाल — न एक-दूसरे पर चढ़ने वाले त्रिभुजों का सदिश मॉडल, प्रायः डेलॉने त्रिभुजन; जटिल भू-भाग में घने त्रिभुज)। व्युत्पन्न: ढाल, ढाल-दिशा (Aspect), पर्वत-छाया, जलसंभर, दृश्य-क्षेत्र (Viewshed)।</p>
<p><b>टॉबलर का भूगोल का प्रथम नियम</b> (1970): "हर वस्तु हर दूसरी वस्तु से संबंधित है, पर निकट की वस्तुएँ दूर की वस्तुओं से अधिक संबंधित होती हैं" — अंतर्वेशन और स्थानिक स्वसहसंबंध का आधार।</p>
<p><b>GNSS</b> (वैश्विक नौवहन उपग्रह प्रणालियाँ): <b>GPS</b> (अमेरिका, NAVSTAR; 6 कक्षीय तलों में कम से कम 24 उपग्रह, ~20,200 किमी पर), <b>GLONASS</b> (रूस), <b>गैलीलियो</b> (यूरोपीय संघ), <b>बेईदोउ</b> (चीन)। क्षेत्रीय: <b>NavIC / IRNSS</b> (भारत — 7 उपग्रह: 3 भूस्थिर + 4 भू-तुल्यकालिक झुकी कक्षा में; भारत और उसके चारों ओर लगभग 1,500 किमी क्षेत्र), QZSS (जापान)। स्थिति निर्धारण <b>त्रिपार्श्वीकरण (Trilateration)</b> से; 3-D स्थिति (अक्षांश, देशांतर, ऊँचाई + ग्राही घड़ी त्रुटि) के लिए कम से कम <b>4 उपग्रह</b> आवश्यक। <b>DGPS</b> त्रुटि सुधार के लिए स्थिर आधार स्टेशन का उपयोग करता है। <b>GAGAN</b> — विमानन के लिए भारत की उपग्रह-आधारित संवर्धन प्रणाली (ISRO + भारतीय विमानपत्तन प्राधिकरण)।</p>`
    },
    keyPoints: [
      { en: `GIS components: hardware, software, data, people, methods. Father of GIS — Roger Tomlinson (CGIS, Canada).`, hi: `GIS घटक: हार्डवेयर, सॉफ़्टवेयर, आँकड़े, लोग, विधियाँ। GIS के जनक — रॉजर टॉमलिन्सन (CGIS, कनाडा)।` },
      { en: `Vector = points/lines/polygons, topology, precise; Raster = cells, continuous data, simple overlay.`, hi: `सदिश = बिंदु/रेखा/बहुभुज, सांस्थितिकी, सटीक; रैस्टर = कोशिकाएँ, सतत आँकड़े, सरल अध्यारोपण।` },
      { en: `Buffer = zone at fixed distance; overlay = combining layers; georeferencing = assigning real coordinates.`, hi: `बफ़र = निश्चित दूरी का क्षेत्र; अध्यारोपण = परतों को जोड़ना; भू-संदर्भन = वास्तविक निर्देशांक देना।` },
      { en: `DEM = raster heights; TIN = triangles (Delaunay), vector.`, hi: `DEM = रैस्टर ऊँचाइयाँ; TIN = त्रिभुज (डेलॉने), सदिश।` },
      { en: `Tobler's First Law (1970): near things are more related than distant things.`, hi: `टॉबलर का प्रथम नियम (1970): निकट की वस्तुएँ दूर की वस्तुओं से अधिक संबंधित।` },
      { en: `GPS (USA) ~24 satellites, 6 planes, ~20,200 km; minimum 4 satellites for 3-D fix.`, hi: `GPS (अमेरिका) ~24 उपग्रह, 6 तल, ~20,200 किमी; 3-D स्थिति के लिए न्यूनतम 4 उपग्रह।` },
      { en: `GLONASS — Russia; Galileo — EU; BeiDou — China; NavIC — India (7 satellites).`, hi: `GLONASS — रूस; गैलीलियो — यूरोपीय संघ; बेईदोउ — चीन; NavIC — भारत (7 उपग्रह)।` },
      { en: `GAGAN — India's SBAS by ISRO and AAI.`, hi: `GAGAN — ISRO और AAI की भारत की SBAS प्रणाली।` }
    ],
    example: {
      en: `Selecting a site for a new solid-waste plant near Lucknow: buffer 1 km away from rivers and settlements, overlay land-use (wasteland), slope (< 5°) and soil layers, and intersect them — the remaining polygons are suitable sites.`,
      hi: `लखनऊ के पास नए ठोस-अपशिष्ट संयंत्र का स्थल चुनना: नदियों और बस्तियों से 1 किमी का बफ़र बनाएँ, भूमि-उपयोग (बंजर भूमि), ढाल (< 5°) और मृदा परतों का अध्यारोपण करें और प्रतिच्छेद लें — बचे हुए बहुभुज उपयुक्त स्थल हैं।`
    },
    table: {
      title: 'Raster vs Vector',
      head: ['Feature', 'Raster', 'Vector'],
      rows: [
        ['Basic unit', 'Cell / pixel', 'Point, line, polygon'],
        ['Best for', 'Continuous data (elevation, images)', 'Discrete features (roads, boundaries)'],
        ['Topology', 'Not explicit', 'Stored'],
        ['Overlay', 'Simple, fast', 'Complex'],
        ['Data volume', 'Large', 'Compact'],
        ['Output look', 'Blocky at coarse resolution', 'Precise, map-like'],
        ['Terrain model', 'DEM', 'TIN']
      ]
    },
    trick: {
      en: `"Raster = Rice field grid, Vector = Village roads". GNSS owners: "Good Girls Go Barefoot" — GPS (USA), GLONASS (Russia), Galileo (EU), BeiDou (China) — and India's NavIC = 7 ("NavIC has 7, like 7 days of a week").`,
      hi: `"रैस्टर = धान के खेतों की जाली, सदिश = गाँव की सड़कें"। GNSS स्वामी: GPS (अमेरिका), GLONASS (रूस), गैलीलियो (यूरोपीय संघ), बेईदोउ (चीन) — और भारत का NavIC = 7 ("सप्ताह के 7 दिन जैसे NavIC के 7 उपग्रह")।`
    },
    mindmap: { label: 'GIS & GNSS', children: [
      { label: 'GIS models', children: [ { label: 'Raster — cells' }, { label: 'Vector — topology' } ] },
      { label: 'Operations', children: [ { label: 'Buffer' }, { label: 'Overlay' }, { label: 'Interpolation' }, { label: 'Network' } ] },
      { label: 'Terrain', children: [ { label: 'DEM' }, { label: 'TIN' } ] },
      { label: 'GNSS', children: [ { label: 'GPS — USA' }, { label: 'GLONASS — Russia' }, { label: 'NavIC — India' } ] }
    ] },
    asked: {
      en: `Raster vs vector statements (NOT-type), match GNSS–country, buffer/overlay definitions, TIN, Tobler's law, minimum number of satellites, NavIC facts.`,
      hi: `रैस्टर बनाम सदिश कथन (NOT-प्रकार), GNSS–देश मिलान, बफ़र/अध्यारोपण परिभाषाएँ, TIN, टॉबलर का नियम, न्यूनतम उपग्रह संख्या, NavIC तथ्य।`
    },
    answer: {
      en: `<p><b>Intro:</b> Define GIS and GNSS; together with remote sensing they form "geospatial technology".</p>
<p><b>1. Components and history of GIS:</b> five components; CGIS, Tomlinson, McHarg.</p>
<p><b>2. Data models:</b> raster vs vector (table); attribute data; topology.</p>
<p><b>3. Analysis functions:</b> buffer, overlay, network, interpolation, DEM/TIN derivatives.</p>
<p><b>4. GNSS:</b> principle (trilateration), global systems, NavIC, DGPS, GAGAN.</p>
<p><b>5. Applications in India:</b> Bhuvan geoportal, watershed planning, urban master plans, disaster management.</p>
<p><b>Diagram:</b> raster grid and vector layer of the same area; buffer around a river; GNSS trilateration sketch.</p>
<p><b>Conclusion:</b> GIS–GNSS integration supports evidence-based planning and real-time decision-making.</p>`,
      hi: `<p><b>भूमिका:</b> GIS और GNSS की परिभाषा; सुदूर संवेदन के साथ ये "भू-स्थानिक प्रौद्योगिकी" बनाते हैं।</p>
<p><b>1. GIS के घटक और इतिहास:</b> पाँच घटक; CGIS, टॉमलिन्सन, मैकहार्ग।</p>
<p><b>2. आँकड़ा मॉडल:</b> रैस्टर बनाम सदिश (तालिका); विशेषता आँकड़े; सांस्थितिकी।</p>
<p><b>3. विश्लेषण कार्य:</b> बफ़र, अध्यारोपण, जाल, अंतर्वेशन, DEM/TIN व्युत्पन्न।</p>
<p><b>4. GNSS:</b> सिद्धांत (त्रिपार्श्वीकरण), वैश्विक प्रणालियाँ, NavIC, DGPS, GAGAN।</p>
<p><b>5. भारत में उपयोग:</b> भुवन भू-पोर्टल, जलसंभर नियोजन, नगरीय महायोजनाएँ, आपदा प्रबंधन।</p>
<p><b>चित्र:</b> एक ही क्षेत्र की रैस्टर जाली और सदिश परत; नदी के चारों ओर बफ़र; GNSS त्रिपार्श्वीकरण रेखाचित्र।</p>
<p><b>निष्कर्ष:</b> GIS–GNSS एकीकरण साक्ष्य-आधारित नियोजन और वास्तविक-समय निर्णय में सहायक है।</p>`
    }
  },
  /* ---------- t6 ---------- */
  {
    id: 'g9-t6',
    title: { en: `Morphometric Analysis of Drainage Basins`, hi: `अपवाह बेसिन का आकारमितीय विश्लेषण` },
    concept: {
      en: `<p><b>Morphometry</b> is the quantitative measurement of the shape and dimensions of landforms, especially drainage basins. Pioneers: <b>R.E. Horton</b> (1945) and <b>A.N. Strahler</b> (1950s); also Schumm, Miller.</p>
<p><b>Stream ordering (Strahler method)</b>: fingertip streams with no tributaries = <b>1st order</b>; two 1st-order streams join → 2nd order; two 2nd-order join → 3rd order. When a lower-order stream joins a higher-order one, the order <b>does not increase</b>. (Shreve's <b>magnitude</b> method instead adds the values: 1 + 1 = 2, 2 + 1 = 3.)</p>
<p><b>Linear aspects</b></p>
<ul>
<li><b>Horton's law of stream numbers</b>: number of streams of each order decreases in an inverse geometric series with increasing order.</li>
<li><b>Horton's law of stream lengths</b>: mean stream length increases in a direct geometric series with order.</li>
<li><b>Bifurcation ratio (Rb)</b> = Nu ÷ Nu+1 (number of streams of one order ÷ number of the next higher order). Normally <b>3 to 5</b> in basins where geology does not dominate; <b>higher values</b> show strong structural control (elongated basins).</li>
</ul>
<p><b>Areal aspects</b></p>
<ul>
<li><b>Drainage density (Dd)</b> = total stream length ÷ basin area (km/km²). <b>High</b> on impermeable rocks, weak soft rocks, sparse vegetation, high rainfall intensity, steep relief (e.g. badlands); <b>low</b> on permeable rocks (sandstone, limestone), dense vegetation.</li>
<li><b>Stream frequency (Fs)</b> = total number of streams ÷ basin area.</li>
<li><b>Form factor (Horton)</b> = A ÷ L²; <b>Elongation ratio (Schumm)</b>; <b>Circularity ratio (Miller)</b> = basin area ÷ area of circle with the same perimeter (1 = perfect circle). Circular basins give quick, high flood peaks; elongated basins give flatter peaks.</li>
</ul>
<p><b>Relief aspects</b></p>
<ul>
<li><b>Relative relief</b> = highest − lowest point in a unit area; <b>relief ratio (Schumm)</b> = basin relief ÷ basin length; <b>ruggedness number</b> = relief × drainage density.</li>
<li><b>Hypsometric curve (Strahler)</b> — plots relative height (h/H) against relative area (a/A). The <b>hypsometric integral (HI)</b>: <b>&gt; 0.6 youthful</b> (inequilibrium) stage, <b>0.35–0.6 mature</b> (equilibrium), <b>&lt; 0.35 old</b> (monadnock) stage.</li>
<li>Other curves: altimetric frequency curve, clinographic curve (slope vs height), average slope (Wentworth's method).</li>
</ul>`,
      hi: `<p><b>आकारमिति (Morphometry)</b> भू-आकृतियों, विशेषकर अपवाह बेसिनों के आकार और आयामों का मात्रात्मक मापन है। अग्रणी: <b>आर.ई. हॉर्टन</b> (1945) और <b>ए.एन. स्ट्राहलर</b> (1950 का दशक); साथ ही शुम, मिलर।</p>
<p><b>सरिता क्रम निर्धारण (स्ट्राहलर विधि)</b>: बिना सहायक वाली अंगुली-सिरा धाराएँ = <b>प्रथम क्रम</b>; दो प्रथम क्रम मिलें → द्वितीय क्रम; दो द्वितीय क्रम मिलें → तृतीय क्रम। जब निम्न क्रम की धारा उच्च क्रम की धारा से मिलती है, तो क्रम <b>नहीं बढ़ता</b>। (श्रीव की <b>परिमाण (Magnitude)</b> विधि में मान जोड़े जाते हैं: 1 + 1 = 2, 2 + 1 = 3।)</p>
<p><b>रैखिक पक्ष</b></p>
<ul>
<li><b>हॉर्टन का सरिता संख्या नियम</b>: क्रम बढ़ने के साथ प्रत्येक क्रम की धाराओं की संख्या व्युत्क्रम ज्यामितीय श्रेणी में घटती है।</li>
<li><b>हॉर्टन का सरिता लंबाई नियम</b>: क्रम के साथ औसत धारा लंबाई प्रत्यक्ष ज्यामितीय श्रेणी में बढ़ती है।</li>
<li><b>द्विशाखन अनुपात (Bifurcation Ratio, Rb)</b> = Nu ÷ Nu+1 (एक क्रम की धाराओं की संख्या ÷ अगले उच्च क्रम की संख्या)। जहाँ भूविज्ञान हावी नहीं, वहाँ सामान्यतः <b>3 से 5</b>; <b>अधिक मान</b> तीव्र संरचनात्मक नियंत्रण (लंबे बेसिन) दिखाते हैं।</li>
</ul>
<p><b>क्षेत्रीय पक्ष</b></p>
<ul>
<li><b>अपवाह घनत्व (Drainage Density, Dd)</b> = कुल धारा लंबाई ÷ बेसिन क्षेत्रफल (किमी/किमी²)। अपारगम्य चट्टानों, कोमल कमज़ोर चट्टानों, विरल वनस्पति, तीव्र वर्षा, तीव्र उच्चावच (जैसे उत्खात भूमि/Badlands) पर <b>अधिक</b>; पारगम्य चट्टानों (बलुआ पत्थर, चूना पत्थर), घनी वनस्पति पर <b>कम</b>।</li>
<li><b>सरिता आवृत्ति (Fs)</b> = धाराओं की कुल संख्या ÷ बेसिन क्षेत्रफल।</li>
<li><b>आकृति गुणांक (हॉर्टन)</b> = A ÷ L²; <b>दीर्घीकरण अनुपात (शुम)</b>; <b>वृत्ताकारता अनुपात (मिलर)</b> = बेसिन क्षेत्रफल ÷ समान परिधि वाले वृत्त का क्षेत्रफल (1 = पूर्ण वृत्त)। वृत्ताकार बेसिन तीव्र, ऊँचे बाढ़-शिखर देते हैं; लंबे बेसिन चपटे शिखर।</li>
</ul>
<p><b>उच्चावच पक्ष</b></p>
<ul>
<li><b>सापेक्ष उच्चावच</b> = इकाई क्षेत्र में उच्चतम − निम्नतम बिंदु; <b>उच्चावच अनुपात (शुम)</b> = बेसिन उच्चावच ÷ बेसिन लंबाई; <b>ऊबड़-खाबड़ता संख्या (Ruggedness Number)</b> = उच्चावच × अपवाह घनत्व।</li>
<li><b>उच्चतादर्शी वक्र (Hypsometric Curve, स्ट्राहलर)</b> — सापेक्ष ऊँचाई (h/H) को सापेक्ष क्षेत्रफल (a/A) के विरुद्ध आलेखित करता है। <b>उच्चतादर्शी समाकल (HI)</b>: <b>&gt; 0.6 युवा</b> (असंतुलन) अवस्था, <b>0.35–0.6 प्रौढ़</b> (संतुलन), <b>&lt; 0.35 जीर्ण</b> (मोनाडनॉक) अवस्था।</li>
<li>अन्य वक्र: तुंगतामितीय आवृत्ति वक्र, प्रवणतामितीय (Clinographic) वक्र (ढाल बनाम ऊँचाई), औसत ढाल (वेंटवर्थ विधि)।</li>
</ul>`
    },
    keyPoints: [
      { en: `Strahler ordering: order increases only when two streams of the same order meet.`, hi: `स्ट्राहलर क्रम: क्रम तभी बढ़ता है जब समान क्रम की दो धाराएँ मिलें।` },
      { en: `Horton (1945): law of stream numbers (inverse geometric) and law of stream lengths (direct geometric).`, hi: `हॉर्टन (1945): सरिता संख्या नियम (व्युत्क्रम ज्यामितीय) और सरिता लंबाई नियम (प्रत्यक्ष ज्यामितीय)।` },
      { en: `Rb = Nu/Nu+1; normal 3–5; high Rb = strong structural control.`, hi: `Rb = Nu/Nu+1; सामान्य 3–5; उच्च Rb = तीव्र संरचनात्मक नियंत्रण।` },
      { en: `Drainage density = ΣL/A; high on impermeable rocks and sparse vegetation.`, hi: `अपवाह घनत्व = ΣL/A; अपारगम्य चट्टानों और विरल वनस्पति पर अधिक।` },
      { en: `Circularity ratio (Miller) — 1 for a perfect circle; elongation ratio — Schumm; form factor — Horton.`, hi: `वृत्ताकारता अनुपात (मिलर) — पूर्ण वृत्त के लिए 1; दीर्घीकरण अनुपात — शुम; आकृति गुणांक — हॉर्टन।` },
      { en: `Hypsometric integral: >0.6 youth, 0.35–0.6 mature, <0.35 old (monadnock).`, hi: `उच्चतादर्शी समाकल: >0.6 युवा, 0.35–0.6 प्रौढ़, <0.35 जीर्ण (मोनाडनॉक)।` },
      { en: `Shreve's magnitude adds all first-order links upstream.`, hi: `श्रीव का परिमाण ऊपर की सभी प्रथम-क्रम कड़ियों को जोड़ता है।` }
    ],
    example: {
      en: `A basin has 40 first-order, 10 second-order, 2 third-order and 1 fourth-order streams. Rb(1/2) = 40/10 = 4; Rb(2/3) = 10/2 = 5; Rb(3/4) = 2/1 = 2; mean Rb ≈ 3.67 — a normal basin. The basin's highest order is 4.`,
      hi: `किसी बेसिन में 40 प्रथम क्रम, 10 द्वितीय क्रम, 2 तृतीय क्रम और 1 चतुर्थ क्रम की धाराएँ हैं। Rb(1/2) = 40/10 = 4; Rb(2/3) = 10/2 = 5; Rb(3/4) = 2/1 = 2; औसत Rb ≈ 3.67 — सामान्य बेसिन। बेसिन का उच्चतम क्रम 4 है।`
    },
    table: {
      title: 'Morphometric parameters',
      head: ['Parameter', 'Formula', 'Given by', 'Meaning'],
      rows: [
        ['Stream order', 'Hierarchy', 'Strahler (modified Horton)', 'Basin size/hierarchy'],
        ['Bifurcation ratio', 'Nu / Nu+1', 'Horton', '3–5 normal; high = structural control'],
        ['Drainage density', 'ΣL / A', 'Horton', 'Texture, permeability'],
        ['Stream frequency', 'ΣN / A', 'Horton', 'Number of streams per unit area'],
        ['Form factor', 'A / L²', 'Horton', 'Basin shape'],
        ['Elongation ratio', 'Diameter of equal-area circle / basin length', 'Schumm', 'Basin shape'],
        ['Circularity ratio', 'A / area of circle with same perimeter', 'Miller', '1 = circular'],
        ['Hypsometric integral', 'Area under h/H vs a/A curve', 'Strahler', 'Stage of erosion']
      ]
    },
    trick: {
      en: `"Horton gave Laws, Strahler gave Order". Hypsometric "0.6 – 0.35 → Young – Mature – Old": "Six-tenths is Sixteen (young), below one-third is grandpa".`,
      hi: `"हॉर्टन ने नियम दिए, स्ट्राहलर ने क्रम"। उच्चतादर्शी "0.6 – 0.35 → युवा – प्रौढ़ – जीर्ण": "0.6 से ऊपर सोलह साल (युवा), एक-तिहाई से नीचे दादाजी"।`
    },
    mindmap: { label: 'Morphometry', children: [
      { label: 'Linear', children: [ { label: 'Strahler order' }, { label: 'Horton laws' }, { label: 'Rb 3–5' } ] },
      { label: 'Areal', children: [ { label: 'Drainage density' }, { label: 'Stream frequency' }, { label: 'Shape ratios' } ] },
      { label: 'Relief', children: [ { label: 'Relative relief' }, { label: 'Hypsometric integral' } ] }
    ] },
    asked: {
      en: `Calculate Rb or order from a sketch, A–R on drainage density and rock permeability, match parameter–author, hypsometric integral stages.`,
      hi: `रेखाचित्र से Rb या क्रम की गणना, अपवाह घनत्व और चट्टान पारगम्यता पर अभिकथन–कारण, प्राचल–लेखक मिलान, उच्चतादर्शी समाकल की अवस्थाएँ।`
    },
    answer: {
      en: `<p><b>Intro:</b> Define morphometry; the drainage basin is the basic unit of fluvial geomorphology and watershed planning.</p>
<p><b>1. Linear aspects:</b> stream ordering (Strahler, Shreve), Horton's laws, bifurcation ratio.</p>
<p><b>2. Areal aspects:</b> drainage density, stream frequency, shape indices.</p>
<p><b>3. Relief aspects:</b> relative relief, relief ratio, hypsometric analysis, slope analysis.</p>
<p><b>4. Data and tools:</b> toposheets, DEM (SRTM/CartoDEM), GIS-based extraction.</p>
<p><b>5. Applications:</b> flood potential, soil erosion priority, watershed management.</p>
<p><b>Diagram:</b> a stream network with Strahler orders marked; hypsometric curves for three stages.</p>
<p><b>Conclusion:</b> Morphometry turns maps into measurable indicators for planning.</p>`,
      hi: `<p><b>भूमिका:</b> आकारमिति की परिभाषा; अपवाह बेसिन नदीय भू-आकृति विज्ञान और जलसंभर नियोजन की मूल इकाई है।</p>
<p><b>1. रैखिक पक्ष:</b> सरिता क्रम (स्ट्राहलर, श्रीव), हॉर्टन के नियम, द्विशाखन अनुपात।</p>
<p><b>2. क्षेत्रीय पक्ष:</b> अपवाह घनत्व, सरिता आवृत्ति, आकृति सूचकांक।</p>
<p><b>3. उच्चावच पक्ष:</b> सापेक्ष उच्चावच, उच्चावच अनुपात, उच्चतादर्शी विश्लेषण, ढाल विश्लेषण।</p>
<p><b>4. आँकड़े और उपकरण:</b> स्थलाकृतिक पत्रक, DEM (SRTM/CartoDEM), GIS-आधारित निष्कर्षण।</p>
<p><b>5. उपयोग:</b> बाढ़ संभावना, मृदा अपरदन प्राथमिकता, जलसंभर प्रबंधन।</p>
<p><b>चित्र:</b> स्ट्राहलर क्रम अंकित धारा जाल; तीन अवस्थाओं के उच्चतादर्शी वक्र।</p>
<p><b>निष्कर्ष:</b> आकारमिति मानचित्रों को नियोजन हेतु मापनीय संकेतकों में बदल देती है।</p>`
    }
  },
  /* ---------- t7 ---------- */
  {
    id: 'g9-t7',
    title: { en: `Descriptive Statistics: Central Tendency, Dispersion, Inequality and Location Quotient`, hi: `वर्णनात्मक सांख्यिकी: केंद्रीय प्रवृत्ति, अपकिरण, असमानता एवं अवस्थिति लब्धि` },
    concept: {
      en: `<p><b>Measures of central tendency</b></p>
<ul>
<li><b>Arithmetic mean</b> = Σx ÷ n; affected by extreme values.</li>
<li><b>Median</b> — middle value of ordered data; not affected by extremes; best for skewed data and open-ended classes (e.g. income).</li>
<li><b>Mode</b> — most frequent value; the only average for qualitative (nominal) data.</li>
<li>Empirical relation (Karl Pearson, moderately skewed data): <b>Mode = 3 Median − 2 Mean</b>.</li>
<li>Symmetrical (normal) distribution: mean = median = mode. Positive skew: mean &gt; median &gt; mode. Negative skew: mean &lt; median &lt; mode.</li>
</ul>
<p><b>Measures of dispersion</b></p>
<ul>
<li>Range; quartile deviation = (Q3 − Q1) ÷ 2; mean deviation.</li>
<li><b>Standard deviation (σ)</b> = √[Σ(x − x̄)² ÷ n]; <b>variance</b> = σ².</li>
<li><b>Coefficient of variation (CV)</b> = (σ ÷ mean) × 100 — a <b>relative</b> measure (no units) used to compare variability of series with different means/units. <b>Lower CV = more consistent</b>, e.g. rainfall variability is higher in Rajasthan than in Kerala.</li>
</ul>
<p><b>Normal curve</b>: bell-shaped, symmetrical; mean ± 1σ covers about <b>68.27%</b>, ± 2σ about <b>95.45%</b>, ± 3σ about <b>99.73%</b> of values. <b>Kurtosis</b>: leptokurtic (peaked), mesokurtic (normal), platykurtic (flat).</p>
<p><b>Inequality / concentration</b>: <b>Lorenz curve</b> (cumulative % of population vs cumulative % of income/land; the further from the 45° line of equality, the greater the inequality); <b>Gini coefficient</b> = area between the curve and equality line ÷ total area under the equality line; 0 = perfect equality, 1 = perfect inequality.</p>
<p><b>Location quotient (LQ)</b> = (e<sub>i</sub>/e) ÷ (E<sub>i</sub>/E) — share of an activity in a region compared with its share in the nation. <b>LQ &gt; 1</b> = regional specialisation (activity more concentrated than the national average); LQ = 1 equal; LQ &lt; 1 under-represented.</p>`,
      hi: `<p><b>केंद्रीय प्रवृत्ति के माप</b></p>
<ul>
<li><b>समांतर माध्य (Mean)</b> = Σx ÷ n; चरम मानों से प्रभावित।</li>
<li><b>माध्यिका (Median)</b> — क्रमबद्ध आँकड़ों का मध्य मान; चरम मानों से अप्रभावित; विषम आँकड़ों और खुले सिरे वाले वर्गों (जैसे आय) के लिए श्रेष्ठ।</li>
<li><b>बहुलक (Mode)</b> — सबसे अधिक बार आने वाला मान; गुणात्मक (नामिक) आँकड़ों के लिए एकमात्र औसत।</li>
<li>आनुभविक संबंध (कार्ल पियर्सन, मध्यम विषम आँकड़े): <b>बहुलक = 3 माध्यिका − 2 माध्य</b>।</li>
<li>सममित (सामान्य) वितरण: माध्य = माध्यिका = बहुलक। धनात्मक विषमता: माध्य &gt; माध्यिका &gt; बहुलक। ऋणात्मक विषमता: माध्य &lt; माध्यिका &lt; बहुलक।</li>
</ul>
<p><b>अपकिरण (Dispersion) के माप</b></p>
<ul>
<li>परास; चतुर्थक विचलन = (Q3 − Q1) ÷ 2; माध्य विचलन।</li>
<li><b>मानक विचलन (σ)</b> = √[Σ(x − x̄)² ÷ n]; <b>प्रसरण (Variance)</b> = σ²।</li>
<li><b>विचरण गुणांक (Coefficient of Variation, CV)</b> = (σ ÷ माध्य) × 100 — एक <b>सापेक्ष</b> माप (इकाई रहित), भिन्न माध्यों/इकाइयों वाली श्रेणियों की परिवर्तनशीलता की तुलना के लिए। <b>कम CV = अधिक स्थिरता</b>, जैसे राजस्थान में वर्षा की परिवर्तनशीलता केरल से अधिक है।</li>
</ul>
<p><b>सामान्य वक्र</b>: घंटी के आकार का, सममित; माध्य ± 1σ में लगभग <b>68.27%</b>, ± 2σ में लगभग <b>95.45%</b>, ± 3σ में लगभग <b>99.73%</b> मान। <b>ककुदता (Kurtosis)</b>: तुंगककुदी/लेप्टोकर्टिक (नुकीला), मध्यककुदी/मेसोकर्टिक (सामान्य), चपटा/प्लैटीकर्टिक।</p>
<p><b>असमानता / संकेंद्रण</b>: <b>लॉरेंज़ वक्र</b> (जनसंख्या का संचयी % बनाम आय/भूमि का संचयी %; 45° समानता रेखा से जितना दूर, असमानता उतनी अधिक); <b>गिनी गुणांक</b> = वक्र और समानता रेखा के बीच का क्षेत्र ÷ समानता रेखा के नीचे का कुल क्षेत्र; 0 = पूर्ण समानता, 1 = पूर्ण असमानता।</p>
<p><b>अवस्थिति लब्धि (Location Quotient, LQ)</b> = (e<sub>i</sub>/e) ÷ (E<sub>i</sub>/E) — किसी प्रदेश में एक क्रिया का हिस्सा, राष्ट्र में उसके हिस्से की तुलना में। <b>LQ &gt; 1</b> = प्रादेशिक विशेषीकरण (राष्ट्रीय औसत से अधिक संकेंद्रण); LQ = 1 बराबर; LQ &lt; 1 कम प्रतिनिधित्व।</p>`
    },
    keyPoints: [
      { en: `Mean is affected by extreme values; median is best for skewed/open-ended data; mode for nominal data.`, hi: `माध्य चरम मानों से प्रभावित; माध्यिका विषम/खुले सिरे वाले आँकड़ों के लिए श्रेष्ठ; बहुलक नामिक आँकड़ों के लिए।` },
      { en: `Mode = 3 Median − 2 Mean (Karl Pearson's empirical relation).`, hi: `बहुलक = 3 माध्यिका − 2 माध्य (कार्ल पियर्सन का आनुभविक संबंध)।` },
      { en: `Positive skew: mean > median > mode.`, hi: `धनात्मक विषमता: माध्य > माध्यिका > बहुलक।` },
      { en: `CV = σ/mean × 100; lower CV = more consistent.`, hi: `CV = σ/माध्य × 100; कम CV = अधिक स्थिर।` },
      { en: `Normal curve: ±1σ ≈ 68.27%, ±2σ ≈ 95.45%, ±3σ ≈ 99.73%.`, hi: `सामान्य वक्र: ±1σ ≈ 68.27%, ±2σ ≈ 95.45%, ±3σ ≈ 99.73%।` },
      { en: `Gini coefficient: 0 = perfect equality, 1 = perfect inequality; from the Lorenz curve.`, hi: `गिनी गुणांक: 0 = पूर्ण समानता, 1 = पूर्ण असमानता; लॉरेंज़ वक्र से।` },
      { en: `LQ > 1 means regional specialisation.`, hi: `LQ > 1 का अर्थ प्रादेशिक विशेषीकरण।` }
    ],
    example: {
      en: `Station A: mean rainfall 2000 mm, σ = 200 mm → CV = 10%. Station B: mean 500 mm, σ = 150 mm → CV = 30%. Though B's σ is smaller, its rainfall is three times more variable — typical of dry areas like western Rajasthan.`,
      hi: `स्टेशन A: औसत वर्षा 2000 मिमी, σ = 200 मिमी → CV = 10%। स्टेशन B: औसत 500 मिमी, σ = 150 मिमी → CV = 30%। यद्यपि B का σ छोटा है, उसकी वर्षा तीन गुना अधिक परिवर्तनशील है — पश्चिमी राजस्थान जैसे शुष्क क्षेत्रों की विशेषता।`
    },
    table: {
      title: 'Choosing a statistic',
      head: ['Need', 'Use', 'Why'],
      rows: [
        ['Average of income (skewed)', 'Median', 'Not pulled by extremes'],
        ['Most common crop / soil type', 'Mode', 'Works for nominal data'],
        ['Compare rainfall variability of two stations', 'Coefficient of variation', 'Relative, unit-free'],
        ['Inequality of landholding', 'Lorenz curve, Gini', 'Concentration measure'],
        ['Regional specialisation of an industry', 'Location quotient', 'Compares with national share']
      ]
    },
    trick: {
      en: `"3-2 rule": Mode = 3 Median − 2 Mean. Normal curve "68-95-99.7". "CV — Compare Variability". "LQ above 1 = Local Queen (specialised)".`,
      hi: `"3-2 नियम": बहुलक = 3 माध्यिका − 2 माध्य। सामान्य वक्र "68-95-99.7"। "CV — परिवर्तनशीलता की तुलना"। "LQ 1 से ऊपर = स्थानीय रानी (विशेषीकृत)"।`
    },
    mindmap: { label: 'Descriptive stats', children: [
      { label: 'Central tendency', children: [ { label: 'Mean' }, { label: 'Median — skewed' }, { label: 'Mode — nominal' } ] },
      { label: 'Dispersion', children: [ { label: 'SD, variance' }, { label: 'CV — relative' } ] },
      { label: 'Shape', children: [ { label: 'Skewness' }, { label: 'Kurtosis' }, { label: 'Normal 68-95-99.7' } ] },
      { label: 'Spatial', children: [ { label: 'Lorenz, Gini' }, { label: 'Location quotient' } ] }
    ] },
    asked: {
      en: `Numerical (find mode from mean and median, compute CV or LQ), "most appropriate average for…", skewness order of mean/median/mode, normal-curve percentages, Gini range.`,
      hi: `संख्यात्मक (माध्य और माध्यिका से बहुलक, CV या LQ की गणना), "…के लिए सबसे उपयुक्त औसत", माध्य/माध्यिका/बहुलक का विषमता क्रम, सामान्य वक्र प्रतिशत, गिनी परास।`
    },
    answer: {
      en: `<p><b>Intro:</b> Statistics summarise geographical data so that patterns can be compared across places and times.</p>
<p><b>1. Central tendency:</b> mean, median, mode — formulas, merits, demerits, geographical examples.</p>
<p><b>2. Dispersion:</b> range, QD, MD, SD, CV — worked example on rainfall variability.</p>
<p><b>3. Shape of distribution:</b> skewness, kurtosis, normal curve.</p>
<p><b>4. Spatial concentration:</b> Lorenz curve, Gini, location quotient.</p>
<p><b>Diagram:</b> normal and skewed curves showing positions of mean, median, mode; a Lorenz curve.</p>
<p><b>Conclusion:</b> Choosing the right measure prevents misleading conclusions in regional analysis.</p>`,
      hi: `<p><b>भूमिका:</b> सांख्यिकी भौगोलिक आँकड़ों का सारांश देती है ताकि स्थानों और समय के बीच प्रतिरूपों की तुलना हो सके।</p>
<p><b>1. केंद्रीय प्रवृत्ति:</b> माध्य, माध्यिका, बहुलक — सूत्र, गुण, दोष, भौगोलिक उदाहरण।</p>
<p><b>2. अपकिरण:</b> परास, चतुर्थक विचलन, माध्य विचलन, मानक विचलन, CV — वर्षा परिवर्तनशीलता पर हल किया उदाहरण।</p>
<p><b>3. वितरण की आकृति:</b> विषमता, ककुदता, सामान्य वक्र।</p>
<p><b>4. स्थानिक संकेंद्रण:</b> लॉरेंज़ वक्र, गिनी, अवस्थिति लब्धि।</p>
<p><b>चित्र:</b> सामान्य और विषम वक्र जिनमें माध्य, माध्यिका, बहुलक की स्थिति दिखे; एक लॉरेंज़ वक्र।</p>
<p><b>निष्कर्ष:</b> सही माप का चुनाव प्रादेशिक विश्लेषण में भ्रामक निष्कर्षों से बचाता है।</p>`
    }
  },
  /* ---------- t8 ---------- */
  {
    id: 'g9-t8',
    title: { en: `Correlation, Regression, Tests and Spatial Statistics (Nearest Neighbour)`, hi: `सहसंबंध, प्रतीपगमन, परीक्षण एवं स्थानिक सांख्यिकी (निकटतम पड़ोसी)` },
    concept: {
      en: `<p><b>Correlation</b> measures the degree and direction of association between two variables.</p>
<ul>
<li><b>Karl Pearson's product-moment coefficient (r)</b> = covariance(x, y) ÷ (σx · σy). Range <b>−1 to +1</b>: +1 perfect positive, −1 perfect negative, 0 no linear relation. Needs interval/ratio data.</li>
<li><b>Spearman's rank correlation</b>: ρ = 1 − [6Σd² ÷ n(n² − 1)], where d = difference in ranks. Used for ranked (ordinal) data.</li>
<li><b>Coefficient of determination</b> = r² — proportion of variation in Y explained by X (r = 0.8 → 64% explained).</li>
<li>Correlation does not prove causation.</li>
</ul>
<p><b>Regression</b> predicts one variable from another: <b>Y = a + bX</b>, where a = intercept, b = <b>regression coefficient</b> (slope: change in Y per unit change in X). Two regression lines (Y on X, X on Y) intersect at the point of means (x̄, ȳ); r² = b<sub>yx</sub> × b<sub>xy</sub>. If r = ±1 the two lines coincide; if r = 0 they are perpendicular. <b>Residuals</b> (observed − predicted) mapped spatially show areas performing above/below expectation.</p>
<p><b>Tests of significance</b>: <b>null hypothesis (H₀)</b> = no difference/relation. <b>t-test</b> — compares means, especially small samples (n &lt; 30); <b>chi-square (χ²)</b> — compares observed and expected frequencies (categorical data); <b>F-test / ANOVA</b> — compares variances / several means. Significance level commonly 0.05 (5%).</p>
<p><b>Nearest Neighbour Analysis</b> (Clark & Evans, 1954; used for settlements by geographers): <b>Rn = 2 d̄ √(n ÷ A)</b>, where d̄ = mean observed nearest-neighbour distance, n = number of points, A = area.</p>
<ul>
<li><b>Rn = 0</b> → perfectly <b>clustered</b> (all points at one place)</li>
<li><b>Rn = 1.0</b> → <b>random</b></li>
<li><b>Rn = 2.15</b> → perfectly <b>uniform / regular</b> (hexagonal/triangular lattice)</li>
</ul>
<p>Other spatial measures: <b>mean centre</b> (average x, y), standard distance, spatial autocorrelation (Moran's I), quadrat analysis, gravity model, rank-size rule.</p>`,
      hi: `<p><b>सहसंबंध (Correlation)</b> दो चरों के बीच संबंध की मात्रा और दिशा मापता है।</p>
<ul>
<li><b>कार्ल पियर्सन का गुणन-आघूर्ण गुणांक (r)</b> = सहप्रसरण(x, y) ÷ (σx · σy)। परास <b>−1 से +1</b>: +1 पूर्ण धनात्मक, −1 पूर्ण ऋणात्मक, 0 कोई रैखिक संबंध नहीं। अंतराल/अनुपात आँकड़े आवश्यक।</li>
<li><b>स्पीयरमैन का कोटि सहसंबंध</b>: ρ = 1 − [6Σd² ÷ n(n² − 1)], जहाँ d = कोटियों का अंतर। कोटिबद्ध (क्रमसूचक) आँकड़ों के लिए।</li>
<li><b>निर्धारण गुणांक (Coefficient of Determination)</b> = r² — Y की परिवर्तनशीलता का वह भाग जो X से समझाया जाता है (r = 0.8 → 64% समझाया)।</li>
<li>सहसंबंध कारण-कार्य संबंध सिद्ध नहीं करता।</li>
</ul>
<p><b>प्रतीपगमन (Regression)</b> एक चर से दूसरे का पूर्वानुमान करता है: <b>Y = a + bX</b>, जहाँ a = अंतःखंड, b = <b>प्रतीपगमन गुणांक</b> (ढाल: X में एक इकाई परिवर्तन पर Y में परिवर्तन)। दो प्रतीपगमन रेखाएँ (Y पर X, X पर Y) माध्यों के बिंदु (x̄, ȳ) पर काटती हैं; r² = b<sub>yx</sub> × b<sub>xy</sub>। r = ±1 होने पर दोनों रेखाएँ संपाती; r = 0 होने पर लंबवत। <b>अवशिष्ट (Residuals)</b> (प्रेक्षित − अनुमानित) का स्थानिक मानचित्र अपेक्षा से ऊपर/नीचे प्रदर्शन वाले क्षेत्र दिखाता है।</p>
<p><b>सार्थकता परीक्षण</b>: <b>शून्य परिकल्पना (H₀)</b> = कोई अंतर/संबंध नहीं। <b>t-परीक्षण</b> — माध्यों की तुलना, विशेषकर छोटे प्रतिदर्श (n &lt; 30); <b>काई-वर्ग (χ²)</b> — प्रेक्षित और अपेक्षित आवृत्तियों की तुलना (श्रेणीगत आँकड़े); <b>F-परीक्षण / ANOVA</b> — प्रसरणों / अनेक माध्यों की तुलना। सार्थकता स्तर प्रायः 0.05 (5%)।</p>
<p><b>निकटतम पड़ोसी विश्लेषण (Nearest Neighbour Analysis)</b> (क्लार्क और इवांस, 1954; भूगोलवेत्ताओं ने बस्तियों पर लागू किया): <b>Rn = 2 d̄ √(n ÷ A)</b>, जहाँ d̄ = प्रेक्षित निकटतम-पड़ोसी दूरी का माध्य, n = बिंदुओं की संख्या, A = क्षेत्रफल।</p>
<ul>
<li><b>Rn = 0</b> → पूर्णतः <b>गुच्छित</b> (सभी बिंदु एक स्थान पर)</li>
<li><b>Rn = 1.0</b> → <b>यादृच्छिक (Random)</b></li>
<li><b>Rn = 2.15</b> → पूर्णतः <b>समान / नियमित</b> (षट्कोणीय/त्रिभुजीय जाली)</li>
</ul>
<p>अन्य स्थानिक माप: <b>माध्य केंद्र</b> (औसत x, y), मानक दूरी, स्थानिक स्वसहसंबंध (मोरान का I), क्वाड्रैट विश्लेषण, गुरुत्व मॉडल, कोटि-आकार नियम।</p>`
    },
    keyPoints: [
      { en: `Pearson's r ranges from −1 to +1; needs interval/ratio data.`, hi: `पियर्सन का r −1 से +1 तक; अंतराल/अनुपात आँकड़े आवश्यक।` },
      { en: `Spearman's ρ = 1 − 6Σd²/n(n²−1) — for ranked data.`, hi: `स्पीयरमैन ρ = 1 − 6Σd²/n(n²−1) — कोटिबद्ध आँकड़ों के लिए।` },
      { en: `r² = coefficient of determination (explained variation).`, hi: `r² = निर्धारण गुणांक (समझाई गई परिवर्तनशीलता)।` },
      { en: `Regression Y = a + bX; b = regression coefficient (slope); lines meet at the means.`, hi: `प्रतीपगमन Y = a + bX; b = प्रतीपगमन गुणांक (ढाल); रेखाएँ माध्यों पर मिलती हैं।` },
      { en: `Chi-square — observed vs expected frequencies; t-test — means of small samples.`, hi: `काई-वर्ग — प्रेक्षित बनाम अपेक्षित आवृत्तियाँ; t-परीक्षण — छोटे प्रतिदर्शों के माध्य।` },
      { en: `Nearest neighbour Rn = 2d̄√(n/A): 0 clustered, 1 random, 2.15 uniform.`, hi: `निकटतम पड़ोसी Rn = 2d̄√(n/A): 0 गुच्छित, 1 यादृच्छिक, 2.15 समान।` },
      { en: `Correlation is not causation.`, hi: `सहसंबंध कारण-कार्य नहीं है।` }
    ],
    example: {
      en: `In a district, 25 villages lie in 100 km² and the mean nearest-neighbour distance is 1.6 km. Rn = 2 × 1.6 × √(25/100) = 3.2 × 0.5 = 1.6 — tending towards a uniform (regular) pattern, as often seen on flat alluvial plains.`,
      hi: `किसी ज़िले में 100 किमी² में 25 गाँव हैं और औसत निकटतम-पड़ोसी दूरी 1.6 किमी है। Rn = 2 × 1.6 × √(25/100) = 3.2 × 0.5 = 1.6 — समान (नियमित) प्रतिरूप की ओर, जैसा प्रायः समतल जलोढ़ मैदानों में दिखता है।`
    },
    table: {
      title: 'Nearest neighbour index values',
      head: ['Rn value', 'Pattern', 'Typical example'],
      rows: [
        ['0', 'Perfectly clustered', 'Villages around a single water source (desert)'],
        ['≈ 1.0', 'Random', 'No dominant controlling factor'],
        ['2.15', 'Perfectly uniform (regular)', 'Even spacing on a uniform plain']
      ]
    },
    trick: {
      en: `NNI "0-1-2.15 = Crowd, Chance, Chessboard". Spearman "1 − 6Σd²" — "six d-squares". "r squared = Really explained".`,
      hi: `NNI "0-1-2.15 = भीड़, संयोग, शतरंज-पट"। स्पीयरमैन "1 − 6Σd²" — "छह d-वर्ग"। "r² = वास्तव में समझाया गया भाग"।`
    },
    mindmap: { label: 'Inferential & spatial', children: [
      { label: 'Correlation', children: [ { label: 'Pearson r' }, { label: 'Spearman ρ' }, { label: 'r² explained' } ] },
      { label: 'Regression', children: [ { label: 'Y = a + bX' }, { label: 'Residuals' } ] },
      { label: 'Tests', children: [ { label: 't-test' }, { label: 'Chi-square' } ] },
      { label: 'Spatial', children: [ { label: 'NNI 0-1-2.15' }, { label: 'Mean centre' } ] }
    ] },
    asked: {
      en: `NNI values and formula (very common), Spearman formula, range of r, meaning of r², which test for which data, regression coefficient interpretation.`,
      hi: `NNI मान और सूत्र (बहुत सामान्य), स्पीयरमैन सूत्र, r का परास, r² का अर्थ, किस आँकड़े के लिए कौन-सा परीक्षण, प्रतीपगमन गुणांक की व्याख्या।`
    },
    answer: {
      en: `<p><b>Intro:</b> Geographers test relationships between variables and patterns in space using inferential and spatial statistics.</p>
<p><b>1. Correlation:</b> Pearson and Spearman — formulas, assumptions, worked example (rainfall vs crop yield).</p>
<p><b>2. Regression:</b> simple linear regression, coefficient, residual mapping.</p>
<p><b>3. Significance tests:</b> H₀, t-test, chi-square, significance levels.</p>
<p><b>4. Point pattern analysis:</b> nearest neighbour index — formula, interpretation, settlement example, limitations (boundary effect).</p>
<p><b>Diagram:</b> scatter diagrams for positive, negative and zero correlation; three point patterns.</p>
<p><b>Conclusion:</b> These tools move geography from description to explanation and prediction.</p>`,
      hi: `<p><b>भूमिका:</b> भूगोलवेत्ता अनुमानात्मक और स्थानिक सांख्यिकी से चरों के संबंधों और स्थान में प्रतिरूपों का परीक्षण करते हैं।</p>
<p><b>1. सहसंबंध:</b> पियर्सन और स्पीयरमैन — सूत्र, मान्यताएँ, हल किया उदाहरण (वर्षा बनाम फ़सल उपज)।</p>
<p><b>2. प्रतीपगमन:</b> सरल रैखिक प्रतीपगमन, गुणांक, अवशिष्ट मानचित्रण।</p>
<p><b>3. सार्थकता परीक्षण:</b> H₀, t-परीक्षण, काई-वर्ग, सार्थकता स्तर।</p>
<p><b>4. बिंदु प्रतिरूप विश्लेषण:</b> निकटतम पड़ोसी सूचकांक — सूत्र, व्याख्या, बस्ती उदाहरण, सीमाएँ (सीमा प्रभाव)।</p>
<p><b>चित्र:</b> धनात्मक, ऋणात्मक और शून्य सहसंबंध के प्रकीर्ण आरेख; तीन बिंदु प्रतिरूप।</p>
<p><b>निष्कर्ष:</b> ये उपकरण भूगोल को वर्णन से व्याख्या और पूर्वानुमान की ओर ले जाते हैं।</p>`
    }
  },
  /* ---------- t9 ---------- */
  {
    id: 'g9-t9',
    title: { en: `Research Methodology and Sampling in Geography`, hi: `भूगोल में शोध प्रविधि एवं प्रतिचयन` },
    concept: {
      en: `<p><b>Steps of research</b>: identify the problem → review literature → set objectives and <b>hypotheses</b> → research design → data collection → processing and analysis → interpretation/testing → report writing.</p>
<p><b>Approaches</b>: <b>inductive</b> (from observations to generalisation — Humboldt, field-based) vs <b>deductive</b> (from theory/hypothesis to testing — quantitative school).</p>
<p><b>Data</b></p>
<ul>
<li><b>Primary</b> — collected first-hand: field observation, measurement, <b>questionnaire</b> (filled by the respondent), <b>schedule</b> (filled by the enumerator/researcher while asking), interview, focus group, GPS survey.</li>
<li><b>Secondary</b> — already published: Census of India, NSSO/NSO reports, IMD records, district gazetteers, toposheets, satellite archives.</li>
<li>A <b>pilot survey</b> tests the questionnaire before the main survey.</li>
</ul>
<p><b>Levels of measurement</b> (S.S. Stevens): <b>nominal</b> (names/categories — soil types), <b>ordinal</b> (ranks — city rank), <b>interval</b> (equal intervals, no true zero — °C temperature), <b>ratio</b> (true zero — rainfall, population).</p>
<p><b>Sampling</b> — studying a part to know the whole.</p>
<ul>
<li><b>Probability (random) sampling</b>: <b>simple random</b> (every unit equal chance — lottery, random numbers), <b>systematic</b> (every k-th unit), <b>stratified</b> (divide population into homogeneous strata, then sample each — e.g. by caste or farm size), <b>cluster</b> (randomly select whole groups — villages), <b>multistage</b> (state → district → block → village).</li>
<li><b>Non-probability sampling</b>: <b>purposive/judgement</b>, <b>quota</b>, <b>convenience</b>, <b>snowball</b> (respondents refer others — useful for hidden populations like migrants).</li>
<li><b>Spatial sampling</b>: <b>point</b>, <b>line (transect)</b> and <b>area (quadrat)</b> sampling, each random, systematic or stratified (e.g. point sampling on a land-use map).</li>
</ul>
<p><b>Hypothesis testing errors</b>: <b>Type I error</b> = rejecting a true null hypothesis; <b>Type II error</b> = accepting (failing to reject) a false null hypothesis. Larger samples reduce sampling error.</p>`,
      hi: `<p><b>शोध के चरण</b>: समस्या की पहचान → साहित्य समीक्षा → उद्देश्य और <b>परिकल्पनाएँ</b> → शोध प्रारूप → आँकड़ा संग्रह → प्रसंस्करण और विश्लेषण → व्याख्या/परीक्षण → प्रतिवेदन लेखन।</p>
<p><b>उपागम</b>: <b>आगमनात्मक (Inductive)</b> (प्रेक्षणों से सामान्यीकरण — हम्बोल्ट, क्षेत्र-आधारित) बनाम <b>निगमनात्मक (Deductive)</b> (सिद्धांत/परिकल्पना से परीक्षण — मात्रात्मक संप्रदाय)।</p>
<p><b>आँकड़े</b></p>
<ul>
<li><b>प्राथमिक</b> — स्वयं एकत्रित: क्षेत्र प्रेक्षण, मापन, <b>प्रश्नावली (Questionnaire)</b> (उत्तरदाता स्वयं भरता है), <b>अनुसूची (Schedule)</b> (प्रगणक/शोधकर्ता पूछते हुए भरता है), साक्षात्कार, फ़ोकस समूह, GPS सर्वेक्षण।</li>
<li><b>द्वितीयक</b> — पहले से प्रकाशित: भारत की जनगणना, NSSO/NSO प्रतिवेदन, IMD अभिलेख, ज़िला गज़ेटियर, स्थलाकृतिक पत्रक, उपग्रह संग्रह।</li>
<li><b>प्रायोगिक/पायलट सर्वेक्षण</b> मुख्य सर्वेक्षण से पहले प्रश्नावली की जाँच करता है।</li>
</ul>
<p><b>मापन के स्तर</b> (एस.एस. स्टीवेन्स): <b>नामिक (Nominal)</b> (नाम/श्रेणियाँ — मृदा प्रकार), <b>क्रमसूचक (Ordinal)</b> (कोटि — नगर कोटि), <b>अंतराल (Interval)</b> (समान अंतराल, वास्तविक शून्य नहीं — °C तापमान), <b>अनुपात (Ratio)</b> (वास्तविक शून्य — वर्षा, जनसंख्या)।</p>
<p><b>प्रतिचयन (Sampling)</b> — पूरे को जानने के लिए एक भाग का अध्ययन।</p>
<ul>
<li><b>संभाव्यता (यादृच्छिक) प्रतिचयन</b>: <b>सरल यादृच्छिक</b> (हर इकाई का समान अवसर — लॉटरी, यादृच्छिक संख्याएँ), <b>क्रमबद्ध (Systematic)</b> (हर k-वीं इकाई), <b>स्तरीकृत (Stratified)</b> (जनसंख्या को समरूप स्तरों में बाँटकर प्रत्येक से प्रतिदर्श — जैसे जाति या जोत आकार), <b>गुच्छ (Cluster)</b> (पूरे समूहों का यादृच्छिक चयन — गाँव), <b>बहुचरणीय (Multistage)</b> (राज्य → ज़िला → प्रखंड → गाँव)।</li>
<li><b>असंभाव्यता प्रतिचयन</b>: <b>उद्देश्यपूर्ण/विवेकाधीन (Purposive)</b>, <b>कोटा</b>, <b>सुविधाजनक (Convenience)</b>, <b>स्नोबॉल</b> (उत्तरदाता दूसरों का नाम बताते हैं — प्रवासियों जैसी छिपी जनसंख्या के लिए उपयोगी)।</li>
<li><b>स्थानिक प्रतिचयन</b>: <b>बिंदु</b>, <b>रेखा (अनुप्रस्थ/Transect)</b> और <b>क्षेत्र (क्वाड्रैट)</b> प्रतिचयन, प्रत्येक यादृच्छिक, क्रमबद्ध या स्तरीकृत (जैसे भूमि-उपयोग मानचित्र पर बिंदु प्रतिचयन)।</li>
</ul>
<p><b>परिकल्पना परीक्षण की त्रुटियाँ</b>: <b>प्रकार I त्रुटि</b> = सही शून्य परिकल्पना को अस्वीकार करना; <b>प्रकार II त्रुटि</b> = गलत शून्य परिकल्पना को स्वीकार करना (अस्वीकार न करना)। बड़े प्रतिदर्श प्रतिचयन त्रुटि घटाते हैं।</p>`
    },
    keyPoints: [
      { en: `Questionnaire — filled by respondent; schedule — filled by enumerator.`, hi: `प्रश्नावली — उत्तरदाता भरता है; अनुसूची — प्रगणक भरता है।` },
      { en: `Census, NSSO, IMD data are secondary sources for a researcher.`, hi: `जनगणना, NSSO, IMD आँकड़े शोधकर्ता के लिए द्वितीयक स्रोत हैं।` },
      { en: `Levels of measurement: nominal, ordinal, interval (°C, no true zero), ratio (true zero).`, hi: `मापन स्तर: नामिक, क्रमसूचक, अंतराल (°C, वास्तविक शून्य नहीं), अनुपात (वास्तविक शून्य)।` },
      { en: `Stratified sampling divides the population into homogeneous strata first.`, hi: `स्तरीकृत प्रतिचयन पहले जनसंख्या को समरूप स्तरों में बाँटता है।` },
      { en: `Snowball, quota, purposive, convenience = non-probability sampling.`, hi: `स्नोबॉल, कोटा, उद्देश्यपूर्ण, सुविधाजनक = असंभाव्यता प्रतिचयन।` },
      { en: `Spatial sampling: point, line (transect), area (quadrat).`, hi: `स्थानिक प्रतिचयन: बिंदु, रेखा (अनुप्रस्थ), क्षेत्र (क्वाड्रैट)।` },
      { en: `Type I = rejecting a true H₀; Type II = accepting a false H₀.`, hi: `प्रकार I = सही H₀ को अस्वीकार करना; प्रकार II = गलत H₀ को स्वीकार करना।` }
    ],
    example: {
      en: `To study farmers' adaptation to drought in Bundelkhand: multistage sampling (district → block → village), then stratified random sampling of households by landholding size (marginal, small, medium, large), with a pilot-tested schedule.`,
      hi: `बुंदेलखंड में सूखे के प्रति किसानों के अनुकूलन के अध्ययन हेतु: बहुचरणीय प्रतिचयन (ज़िला → प्रखंड → गाँव), फिर जोत आकार (सीमांत, लघु, मध्यम, बड़ा) के अनुसार परिवारों का स्तरीकृत यादृच्छिक प्रतिचयन, पायलट-परीक्षित अनुसूची के साथ।`
    },
    table: {
      title: 'Sampling methods',
      head: ['Method', 'Type', 'How', 'Use'],
      rows: [
        ['Simple random', 'Probability', 'Lottery / random numbers', 'Homogeneous population'],
        ['Systematic', 'Probability', 'Every k-th unit', 'Lists, grids'],
        ['Stratified', 'Probability', 'Strata first, then random', 'Heterogeneous population'],
        ['Cluster', 'Probability', 'Whole groups selected', 'Scattered population'],
        ['Multistage', 'Probability', 'Successive levels', 'Large surveys (NSSO)'],
        ['Purposive', 'Non-probability', 'Researcher judgement', 'Case studies'],
        ['Quota', 'Non-probability', 'Fixed numbers per category', 'Market surveys'],
        ['Snowball', 'Non-probability', 'Referral chain', 'Hidden groups (migrants)']
      ]
    },
    trick: {
      en: `Levels "NOIR" (French for black) = Nominal, Ordinal, Interval, Ratio. "Questionnaire = Q for Quiet (self-filled); Schedule = S for Spoken (enumerator asks)". Type I = "false alarm", Type II = "missed alarm".`,
      hi: `स्तर "NOIR" = नामिक, क्रमसूचक, अंतराल, अनुपात। "प्रश्नावली = स्वयं भरें; अनुसूची = पूछकर भरें"। प्रकार I = "झूठा अलार्म", प्रकार II = "छूटा अलार्म"।`
    },
    mindmap: { label: 'Research methods', children: [
      { label: 'Process', children: [ { label: 'Problem → hypothesis' }, { label: 'Data → analysis → report' } ] },
      { label: 'Data', children: [ { label: 'Primary — schedule' }, { label: 'Secondary — Census' } ] },
      { label: 'Sampling', children: [ { label: 'Probability' }, { label: 'Non-probability' }, { label: 'Spatial — point/line/area' } ] },
      { label: 'Errors', children: [ { label: 'Type I' }, { label: 'Type II' } ] }
    ] },
    asked: {
      en: `Identify sampling type from a description, questionnaire vs schedule, levels of measurement, Type I/II errors, primary vs secondary sources. Overlaps with Paper 1 research aptitude.`,
      hi: `विवरण से प्रतिचयन प्रकार पहचानना, प्रश्नावली बनाम अनुसूची, मापन स्तर, प्रकार I/II त्रुटियाँ, प्राथमिक बनाम द्वितीयक स्रोत। यह प्रश्नपत्र 1 के शोध अभिक्षमता भाग से भी जुड़ा है।`
    },
    answer: {
      en: `<p><b>Intro:</b> Research is a systematic search for new knowledge; in geography it links field, data and theory.</p>
<p><b>1. Research process:</b> steps from problem to report; types (pure/applied, qualitative/quantitative).</p>
<p><b>2. Hypothesis:</b> null and alternative; characteristics of a good hypothesis; errors.</p>
<p><b>3. Data collection:</b> primary tools (questionnaire, schedule, interview, observation) and secondary sources.</p>
<p><b>4. Sampling:</b> probability, non-probability and spatial methods with geographical examples.</p>
<p><b>5. Analysis and presentation:</b> statistical tests, maps, GIS, report structure.</p>
<p><b>Diagram:</b> flow chart of the research process; sketch of point, line and area sampling on a map.</p>
<p><b>Conclusion:</b> Sound methodology makes geographical findings reliable and policy-relevant.</p>`,
      hi: `<p><b>भूमिका:</b> शोध नए ज्ञान की क्रमबद्ध खोज है; भूगोल में यह क्षेत्र, आँकड़ों और सिद्धांत को जोड़ता है।</p>
<p><b>1. शोध प्रक्रिया:</b> समस्या से प्रतिवेदन तक के चरण; प्रकार (शुद्ध/अनुप्रयुक्त, गुणात्मक/मात्रात्मक)।</p>
<p><b>2. परिकल्पना:</b> शून्य और वैकल्पिक; अच्छी परिकल्पना की विशेषताएँ; त्रुटियाँ।</p>
<p><b>3. आँकड़ा संग्रह:</b> प्राथमिक उपकरण (प्रश्नावली, अनुसूची, साक्षात्कार, प्रेक्षण) और द्वितीयक स्रोत।</p>
<p><b>4. प्रतिचयन:</b> भौगोलिक उदाहरणों सहित संभाव्यता, असंभाव्यता और स्थानिक विधियाँ।</p>
<p><b>5. विश्लेषण और प्रस्तुतीकरण:</b> सांख्यिकीय परीक्षण, मानचित्र, GIS, प्रतिवेदन संरचना।</p>
<p><b>चित्र:</b> शोध प्रक्रिया का प्रवाह-चित्र; मानचित्र पर बिंदु, रेखा और क्षेत्र प्रतिचयन का रेखाचित्र।</p>
<p><b>निष्कर्ष:</b> ठोस प्रविधि भौगोलिक निष्कर्षों को विश्वसनीय और नीति-उपयोगी बनाती है।</p>`
    }
  }
  ],
  descriptive: [
    {
      q: { en: `What is a map projection? Classify map projections and discuss the properties and uses of Mercator's projection.`, hi: `मानचित्र प्रक्षेप क्या है? मानचित्र प्रक्षेपों का वर्गीकरण कीजिए और मर्केटर प्रक्षेप के गुणों एवं उपयोगों की विवेचना कीजिए।` },
      outline: {
        en: `<ul><li>Definition; need; no perfect projection.</li><li>Classification: developable surface, light source, property, tangent position.</li><li>Mercator: cylindrical conformal; construction idea; rhumb lines straight; scale exaggeration with latitude (sec φ); poles not shown.</li><li>Uses: navigation, ocean currents, wind maps; limitations for area comparison.</li><li>Diagram: Mercator graticule; comparison with gnomonic for routes.</li><li>Conclusion: purpose decides projection.</li></ul>`,
        hi: `<ul><li>परिभाषा; आवश्यकता; कोई पूर्ण प्रक्षेप नहीं।</li><li>वर्गीकरण: विकसनीय सतह, प्रकाश स्रोत, गुण, स्पर्श स्थिति।</li><li>मर्केटर: बेलनाकार शुद्ध आकृतिक; रचना का विचार; रंब रेखाएँ सीधी; अक्षांश के साथ मापनी वृद्धि (sec φ); ध्रुव नहीं दिखते।</li><li>उपयोग: नौवहन, महासागरीय धाराएँ, पवन मानचित्र; क्षेत्रफल तुलना में सीमाएँ।</li><li>चित्र: मर्केटर जाली; मार्गों हेतु नोमोनिक से तुलना।</li><li>निष्कर्ष: उद्देश्य प्रक्षेप तय करता है।</li></ul>`
      }
    },
    {
      q: { en: `Explain the principles of remote sensing and discuss its applications in resource management with reference to Indian satellites.`, hi: `सुदूर संवेदन के सिद्धांतों को समझाइए तथा भारतीय उपग्रहों के संदर्भ में संसाधन प्रबंधन में इसके उपयोगों की विवेचना कीजिए।` },
      outline: {
        en: `<ul><li>Definition; process stages.</li><li>EMR spectrum, atmospheric windows, scattering, spectral signatures.</li><li>Platforms, orbits, sensors (passive/active), four resolutions.</li><li>Indian programme: IRS-1A, Resourcesat, Cartosat, Oceansat, RISAT; NRSC.</li><li>Applications: crop acreage and yield, drought (NDVI), floods (SAR), forests, urban sprawl, groundwater prospects.</li><li>Diagram: spectral reflectance curves.</li><li>Conclusion: integration with GIS.</li></ul>`,
        hi: `<ul><li>परिभाषा; प्रक्रिया के चरण।</li><li>EMR स्पेक्ट्रम, वायुमंडलीय खिड़कियाँ, प्रकीर्णन, स्पेक्ट्रमी चिह्न।</li><li>प्लेटफ़ॉर्म, कक्षाएँ, संवेदक (निष्क्रिय/सक्रिय), चार विभेदन।</li><li>भारतीय कार्यक्रम: IRS-1A, रिसोर्ससैट, कार्टोसैट, ओशनसैट, RISAT; NRSC।</li><li>उपयोग: फ़सल क्षेत्र और उपज, सूखा (NDVI), बाढ़ (SAR), वन, नगरीय फैलाव, भूजल संभावना।</li><li>चित्र: स्पेक्ट्रमी परावर्तन वक्र।</li><li>निष्कर्ष: GIS के साथ एकीकरण।</li></ul>`
      }
    },
    {
      q: { en: `Distinguish between raster and vector data models in GIS. Explain buffer and overlay analysis with suitable examples.`, hi: `GIS में रैस्टर और सदिश आँकड़ा मॉडलों में अंतर स्पष्ट कीजिए। उपयुक्त उदाहरणों सहित बफ़र और अध्यारोपण विश्लेषण समझाइए।` },
      outline: {
        en: `<ul><li>GIS definition and components.</li><li>Raster vs vector table (unit, topology, storage, overlay, uses).</li><li>Buffer: point, line, polygon buffers; example — river protection zone.</li><li>Overlay: union, intersect, identity; site suitability example.</li><li>DEM vs TIN briefly.</li><li>Diagrams: raster grid vs vector layer; buffer sketch; overlay of layers.</li><li>Conclusion: choice of model depends on data and purpose.</li></ul>`,
        hi: `<ul><li>GIS परिभाषा और घटक।</li><li>रैस्टर बनाम सदिश तालिका (इकाई, सांस्थितिकी, संग्रहण, अध्यारोपण, उपयोग)।</li><li>बफ़र: बिंदु, रेखा, बहुभुज बफ़र; उदाहरण — नदी संरक्षण क्षेत्र।</li><li>अध्यारोपण: संघ, प्रतिच्छेद, पहचान; स्थल उपयुक्तता उदाहरण।</li><li>DEM बनाम TIN संक्षेप में।</li><li>चित्र: रैस्टर जाली बनाम सदिश परत; बफ़र रेखाचित्र; परतों का अध्यारोपण।</li><li>निष्कर्ष: मॉडल का चुनाव आँकड़े और उद्देश्य पर निर्भर।</li></ul>`
      }
    },
    {
      q: { en: `Discuss the methods of morphometric analysis of a drainage basin and their significance in watershed management.`, hi: `अपवाह बेसिन के आकारमितीय विश्लेषण की विधियों और जलसंभर प्रबंधन में उनके महत्व की विवेचना कीजिए।` },
      outline: {
        en: `<ul><li>Morphometry definition; Horton and Strahler.</li><li>Linear: stream order, Horton's laws, bifurcation ratio.</li><li>Areal: drainage density, stream frequency, form factor, elongation and circularity ratios.</li><li>Relief: relative relief, relief ratio, hypsometric integral.</li><li>Significance: flood peaks, erosion priority, check-dam siting.</li><li>Diagram: ordered stream network; hypsometric curves.</li><li>Conclusion.</li></ul>`,
        hi: `<ul><li>आकारमिति परिभाषा; हॉर्टन और स्ट्राहलर।</li><li>रैखिक: सरिता क्रम, हॉर्टन के नियम, द्विशाखन अनुपात।</li><li>क्षेत्रीय: अपवाह घनत्व, सरिता आवृत्ति, आकृति गुणांक, दीर्घीकरण और वृत्ताकारता अनुपात।</li><li>उच्चावच: सापेक्ष उच्चावच, उच्चावच अनुपात, उच्चतादर्शी समाकल।</li><li>महत्व: बाढ़ शिखर, अपरदन प्राथमिकता, चेक-डैम स्थल चयन।</li><li>चित्र: क्रमांकित धारा जाल; उच्चतादर्शी वक्र।</li><li>निष्कर्ष।</li></ul>`
      }
    },
    {
      q: { en: `Explain the use of correlation and nearest neighbour analysis in geographical studies with examples.`, hi: `उदाहरणों सहित भौगोलिक अध्ययनों में सहसंबंध और निकटतम पड़ोसी विश्लेषण के उपयोग को समझाइए।` },
      outline: {
        en: `<ul><li>Need for quantitative techniques.</li><li>Pearson's r and Spearman's ρ — formulas, ranges, worked example; r².</li><li>Nearest neighbour index — formula, 0/1/2.15 interpretation, settlement example.</li><li>Limitations: causation, boundary effect, scale.</li><li>Diagrams: scatter plots; clustered/random/uniform patterns.</li><li>Conclusion.</li></ul>`,
        hi: `<ul><li>मात्रात्मक तकनीकों की आवश्यकता।</li><li>पियर्सन r और स्पीयरमैन ρ — सूत्र, परास, हल किया उदाहरण; r²।</li><li>निकटतम पड़ोसी सूचकांक — सूत्र, 0/1/2.15 की व्याख्या, बस्ती उदाहरण।</li><li>सीमाएँ: कारण-कार्य, सीमा प्रभाव, मापनी।</li><li>चित्र: प्रकीर्ण आरेख; गुच्छित/यादृच्छिक/समान प्रतिरूप।</li><li>निष्कर्ष।</li></ul>`
      }
    }
  ]
});

/* ===== Unit IX questions ===== */
(function () {
  var AR = [
    { en: `Both A and R are true, and R is the correct explanation of A`, hi: `A और R दोनों सही हैं, और R, A की सही व्याख्या है` },
    { en: `Both A and R are true, but R is NOT the correct explanation of A`, hi: `A और R दोनों सही हैं, परंतु R, A की सही व्याख्या नहीं है` },
    { en: `A is true, but R is false`, hi: `A सही है, परंतु R गलत है` },
    { en: `A is false, but R is true`, hi: `A गलत है, परंतु R सही है` }
  ];
  window.NETDATA.questions.push(
  {
    id: 'g9-q1', unit: 'g9', topic: 'g9-t1', kind: 'practice',
    q: { en: `The statement scale "1 cm represents 2 km" expressed as a Representative Fraction is:`, hi: `कथनात्मक मापनी "1 सेमी = 2 किमी" को प्रदर्शक भिन्न में लिखने पर होगा:` },
    options: [ '1:20,000', '1:2,000', '1:200,000', '1:2,000,000' ],
    answer: 2,
    explain: { en: `1 km = 1,00,000 cm, so 2 km = 2,00,000 cm. RF = 1:200,000. 1:20,000 would be 1 cm = 200 m; 1:2,000,000 would be 1 cm = 20 km.`, hi: `1 किमी = 1,00,000 सेमी, अतः 2 किमी = 2,00,000 सेमी। RF = 1:200,000। 1:20,000 का अर्थ 1 सेमी = 200 मी होगा; 1:2,000,000 का अर्थ 1 सेमी = 20 किमी।` }
  },
  {
    id: 'g9-q2', unit: 'g9', topic: 'g9-t1', kind: 'pyq',
    q: { en: `Which one of the following is the LARGEST scale?`, hi: `निम्नलिखित में से सबसे बड़ी मापनी कौन-सी है?` },
    options: [ '1:1,000,000', '1:250,000', '1:50,000', '1:5,000' ],
    answer: 3,
    explain: { en: `The smaller the denominator, the larger the scale. 1:5,000 (cadastral-type) shows the smallest area in the greatest detail. 1:1,000,000 is the smallest scale here.`, hi: `हर जितना छोटा, मापनी उतनी बड़ी। 1:5,000 (भू-कर प्रकार) सबसे छोटे क्षेत्र को सबसे अधिक विस्तार से दिखाती है। यहाँ 1:1,000,000 सबसे छोटी मापनी है।` }
  },
  {
    id: 'g9-q3', unit: 'g9', topic: 'g9-t1', kind: 'pyq',
    q: { en: `Match List-I (Extent of SOI sheet) with List-II (Scale):<br>List-I: A. 4° × 4°  B. 1° × 1°  C. 15′ × 15′  D. 7′30″ × 7′30″<br>List-II: I. 1:25,000  II. 1:50,000  III. 1:250,000  IV. 1:1,000,000`, hi: `सूची-I (SOI पत्रक का विस्तार) को सूची-II (मापनी) से सुमेलित कीजिए:<br>सूची-I: A. 4° × 4°  B. 1° × 1°  C. 15′ × 15′  D. 7′30″ × 7′30″<br>सूची-II: I. 1:25,000  II. 1:50,000  III. 1:250,000  IV. 1:1,000,000` },
    options: [ 'A-IV, B-III, C-II, D-I', 'A-III, B-IV, C-II, D-I', 'A-IV, B-II, C-III, D-I', 'A-IV, B-III, C-I, D-II' ],
    answer: 0,
    explain: { en: `Bigger area → smaller scale: 4° = 1:1M, 1° = 1:250,000, 15′ = 1:50,000, 7′30″ = 1:25,000. Other options break this logical order.`, hi: `बड़ा क्षेत्र → छोटी मापनी: 4° = 1:1M, 1° = 1:250,000, 15′ = 1:50,000, 7′30″ = 1:25,000। अन्य विकल्प इस तार्किक क्रम को तोड़ते हैं।` }
  },
  {
    id: 'g9-q4', unit: 'g9', topic: 'g9-t2', kind: 'pyq',
    q: { en: `On which projection do rhumb lines (loxodromes) appear as straight lines?`, hi: `किस प्रक्षेप पर रंब रेखाएँ (Loxodromes) सीधी रेखाओं के रूप में दिखती हैं?` },
    options: [ { en: `Gnomonic`, hi: `नोमोनिक` }, { en: `Mercator`, hi: `मर्केटर` }, { en: `Bonne`, hi: `बोन` }, { en: `Mollweide`, hi: `मॉलवीड` } ],
    answer: 1,
    explain: { en: `Mercator is conformal, so lines of constant compass bearing are straight — ideal for navigation. On the gnomonic projection great circles (not rhumb lines) are straight. Bonne and Mollweide are equal-area projections.`, hi: `मर्केटर शुद्ध आकृतिक है, इसलिए स्थिर दिक्सूचक दिशा की रेखाएँ सीधी होती हैं — नौवहन के लिए आदर्श। नोमोनिक पर बृहत् वृत्त (रंब रेखाएँ नहीं) सीधे होते हैं। बोन और मॉलवीड समक्षेत्र प्रक्षेप हैं।` }
  },
  {
    id: 'g9-q5', unit: 'g9', topic: 'g9-t2', kind: 'pyq',
    q: { en: `Match List-I (Projection) with List-II (Most suitable use):<br>List-I: A. Mercator  B. Gnomonic  C. Sinusoidal  D. Mollweide<br>List-II: I. World distribution maps  II. Map of Africa  III. Shortest (great-circle) routes  IV. Navigation charts`, hi: `सूची-I (प्रक्षेप) को सूची-II (सबसे उपयुक्त उपयोग) से सुमेलित कीजिए:<br>सूची-I: A. मर्केटर  B. नोमोनिक  C. ज्यावक्रीय  D. मॉलवीड<br>सूची-II: I. विश्व वितरण मानचित्र  II. अफ्रीका का मानचित्र  III. सबसे छोटे (बृहत् वृत्त) मार्ग  IV. नौवहन चार्ट` },
    options: [ 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-I, D-II', 'A-IV, B-III, C-II, D-I', 'A-IV, B-II, C-III, D-I' ],
    answer: 2,
    explain: { en: `Mercator — navigation; Gnomonic — great circles straight, so shortest routes; Sinusoidal — equal-area and best along the equator (Africa, South America); Mollweide — equal-area world distribution maps. Option 1 swaps Mercator and Gnomonic — the classic confusion.`, hi: `मर्केटर — नौवहन; नोमोनिक — बृहत् वृत्त सीधे, अतः सबसे छोटे मार्ग; ज्यावक्रीय — समक्षेत्र, भूमध्य रेखा के साथ श्रेष्ठ (अफ्रीका, दक्षिण अमेरिका); मॉलवीड — समक्षेत्र विश्व वितरण मानचित्र। पहला विकल्प मर्केटर और नोमोनिक को उलटता है — सामान्य भ्रम।` }
  },
  {
    id: 'g9-q6', unit: 'g9', topic: 'g9-t2', kind: 'pyq',
    q: { en: `Which one of the following is NOT an equal-area projection?`, hi: `निम्नलिखित में से कौन-सा समक्षेत्र प्रक्षेप नहीं है?` },
    options: [ { en: `Mollweide`, hi: `मॉलवीड` }, { en: `Sinusoidal`, hi: `ज्यावक्रीय` }, { en: `Bonne`, hi: `बोन` }, { en: `Mercator`, hi: `मर्केटर` } ],
    answer: 3,
    explain: { en: `Mercator is conformal (shape-preserving), not equal-area — it hugely exaggerates high-latitude areas. Mollweide, Sinusoidal and Bonne all preserve area.`, hi: `मर्केटर शुद्ध आकृतिक (आकृति-संरक्षक) है, समक्षेत्र नहीं — यह उच्च अक्षांशों के क्षेत्रफल को बहुत बढ़ा देता है। मॉलवीड, ज्यावक्रीय और बोन तीनों क्षेत्रफल सुरक्षित रखते हैं।` }
  },
  {
    id: 'g9-q7', unit: 'g9', topic: 'g9-t2', kind: 'pyq',
    q: { en: `Assertion (A): Mercator's projection is widely used for navigation.<br>Reason (R): On Mercator's projection, a line of constant compass bearing appears as a straight line.`, hi: `अभिकथन (A): मर्केटर प्रक्षेप का नौवहन में व्यापक उपयोग होता है।<br>कारण (R): मर्केटर प्रक्षेप पर स्थिर दिक्सूचक दिशा वाली रेखा सीधी रेखा के रूप में दिखती है।` },
    options: AR,
    answer: 0,
    explain: { en: `Both true, and R is exactly why sailors use Mercator: a navigator draws a straight line, reads the bearing, and keeps the compass fixed on it.`, hi: `दोनों सही हैं, और R ही कारण है कि नाविक मर्केटर का उपयोग करते हैं: नाविक सीधी रेखा खींचता है, दिशा पढ़ता है और दिक्सूचक को उसी पर स्थिर रखता है।` }
  },
  {
    id: 'g9-q8', unit: 'g9', topic: 'g9-t2', kind: 'practice',
    q: { en: `In which zenithal projection is the source of light placed at the opposite end (antipode) of the point of tangency?`, hi: `किस खमध्य प्रक्षेप में प्रकाश स्रोत स्पर्श बिंदु के विपरीत छोर (प्रतिध्रुव) पर रखा जाता है?` },
    options: [ { en: `Gnomonic`, hi: `नोमोनिक` }, { en: `Stereographic`, hi: `त्रिविम (Stereographic)` }, { en: `Orthographic`, hi: `लंबकोणीय (Orthographic)` }, { en: `Equidistant`, hi: `समदूरस्थ` } ],
    answer: 1,
    explain: { en: `Stereographic — light at the antipode. Gnomonic — light at the centre of the globe. Orthographic — light at infinity (parallel rays). Equidistant is a non-perspective (mathematical) projection.`, hi: `त्रिविम — प्रकाश प्रतिध्रुव पर। नोमोनिक — प्रकाश ग्लोब के केंद्र में। लंबकोणीय — प्रकाश अनंत पर (समांतर किरणें)। समदूरस्थ अ-संदर्श (गणितीय) प्रक्षेप है।` }
  },
  {
    id: 'g9-q9', unit: 'g9', topic: 'g9-t3', kind: 'pyq',
    q: { en: `The most suitable method to show district-wise population density of a state is:`, hi: `किसी राज्य का ज़िलेवार जनसंख्या घनत्व दिखाने की सबसे उपयुक्त विधि है:` },
    options: [ { en: `Dot method`, hi: `बिंदु विधि` }, { en: `Choropleth method`, hi: `वर्णमात्री विधि` }, { en: `Isopleth method`, hi: `सममान रेखा विधि` }, { en: `Flow map`, hi: `प्रवाह मानचित्र` } ],
    answer: 1,
    explain: { en: `Density is a ratio for administrative units → choropleth. Dots show absolute numbers; isopleths suit continuous phenomena (rainfall, temperature); flow maps show movement.`, hi: `घनत्व प्रशासनिक इकाइयों का अनुपात है → वर्णमात्री। बिंदु निरपेक्ष संख्या दिखाते हैं; सममान रेखाएँ सतत घटनाओं (वर्षा, तापमान) के लिए हैं; प्रवाह मानचित्र गति दिखाते हैं।` }
  },
  {
    id: 'g9-q10', unit: 'g9', topic: 'g9-t3', kind: 'pyq',
    q: { en: `Match List-I (Isoline) with List-II (Element):<br>List-I: A. Isohyet  B. Isohaline  C. Isobath  D. Isoneph<br>List-II: I. Salinity  II. Rainfall  III. Cloudiness  IV. Depth of water`, hi: `सूची-I (सममान रेखा) को सूची-II (तत्व) से सुमेलित कीजिए:<br>सूची-I: A. Isohyet  B. Isohaline  C. Isobath  D. Isoneph<br>सूची-II: I. लवणता  II. वर्षा  III. मेघाच्छादन  IV. जल की गहराई` },
    options: [ 'A-I, B-II, C-IV, D-III', 'A-II, B-I, C-III, D-IV', 'A-IV, B-I, C-II, D-III', 'A-II, B-I, C-IV, D-III' ],
    answer: 3,
    explain: { en: `Isohyet — rainfall; isohaline — salinity; isobath — depth; isoneph — cloudiness. Option 1 swaps rainfall and salinity; option 2 swaps depth and cloud.`, hi: `Isohyet — वर्षा; Isohaline — लवणता; Isobath — गहराई; Isoneph — मेघाच्छादन। पहला विकल्प वर्षा और लवणता को उलटता है; दूसरा गहराई और बादल को।` }
  },
  {
    id: 'g9-q11', unit: 'g9', topic: 'g9-t3', kind: 'practice',
    q: { en: `In a village, wheat occupies 150 ha out of a total cropped area of 600 ha. In a pie diagram, the angle for wheat will be:`, hi: `एक गाँव में कुल 600 हेक्टेयर फ़सल क्षेत्र में से 150 हेक्टेयर पर गेहूँ है। वृत्त आरेख में गेहूँ का कोण होगा:` },
    options: [ '60°', '120°', '90°', '150°' ],
    answer: 2,
    explain: { en: `Angle = (150 ÷ 600) × 360° = 0.25 × 360° = 90°. 60° would be one-sixth, 120° one-third.`, hi: `कोण = (150 ÷ 600) × 360° = 0.25 × 360° = 90°। 60° छठा भाग और 120° एक-तिहाई होगा।` }
  },
  {
    id: 'g9-q12', unit: 'g9', topic: 'g9-t7', kind: 'practice',
    q: { en: `The rainfall series of station X has a coefficient of variation of 12% and that of station Y has 35%. This means:`, hi: `स्टेशन X की वर्षा श्रेणी का विचरण गुणांक 12% और स्टेशन Y का 35% है। इसका अर्थ है:` },
    options: [ { en: `Rainfall at X is more consistent (less variable) than at Y`, hi: `X की वर्षा Y की तुलना में अधिक स्थिर (कम परिवर्तनशील) है` }, { en: `Rainfall at X is always higher than at Y`, hi: `X की वर्षा हमेशा Y से अधिक है` }, { en: `Rainfall at Y is more reliable than at X`, hi: `Y की वर्षा X से अधिक विश्वसनीय है` }, { en: `Both stations have the same standard deviation`, hi: `दोनों स्टेशनों का मानक विचलन समान है` } ],
    answer: 0,
    explain: { en: `CV = σ/mean × 100 measures relative variability. Lower CV (X) = more consistent. CV says nothing about which station gets more rain, and different CVs do not tell us that the SDs are equal.`, hi: `CV = σ/माध्य × 100 सापेक्ष परिवर्तनशीलता मापता है। कम CV (X) = अधिक स्थिर। CV यह नहीं बताता कि किस स्टेशन पर अधिक वर्षा होती है, और भिन्न CV से समान मानक विचलन का निष्कर्ष नहीं निकलता।` }
  },
  {
    id: 'g9-q13', unit: 'g9', topic: 'g9-t8', kind: 'practice',
    q: { en: `If the correlation coefficient between rainfall and rice yield is r = 0.8, the coefficient of determination is:`, hi: `यदि वर्षा और चावल उपज के बीच सहसंबंध गुणांक r = 0.8 है, तो निर्धारण गुणांक है:` },
    options: [ '0.64', '0.80', '0.40', '0.89' ],
    answer: 0,
    explain: { en: `Coefficient of determination = r² = 0.8 × 0.8 = 0.64, i.e. 64% of variation in yield is explained by rainfall. 0.89 is √0.8 and 0.40 is r/2 — both wrong operations.`, hi: `निर्धारण गुणांक = r² = 0.8 × 0.8 = 0.64, अर्थात उपज की 64% परिवर्तनशीलता वर्षा से समझाई जाती है। 0.89, √0.8 है और 0.40, r/2 — दोनों गलत संक्रियाएँ।` }
  },
  {
    id: 'g9-q14', unit: 'g9', topic: 'g9-t4', kind: 'pyq',
    q: { en: `For a pixel, NIR reflectance = 0.6 and Red reflectance = 0.2. Its NDVI is:`, hi: `किसी पिक्सेल का NIR परावर्तन = 0.6 और लाल परावर्तन = 0.2 है। इसका NDVI है:` },
    options: [ '0.25', '0.50', '0.75', '2.00' ],
    answer: 1,
    explain: { en: `NDVI = (NIR − Red)/(NIR + Red) = (0.6 − 0.2)/(0.6 + 0.2) = 0.4/0.8 = 0.5. NDVI can never exceed +1, so 2.00 is impossible.`, hi: `NDVI = (NIR − लाल)/(NIR + लाल) = (0.6 − 0.2)/(0.6 + 0.2) = 0.4/0.8 = 0.5। NDVI कभी +1 से अधिक नहीं हो सकता, अतः 2.00 असंभव है।` }
  },
  {
    id: 'g9-q15', unit: 'g9', topic: 'g9-t4', kind: 'pyq',
    q: { en: `Match List-I (Indian satellite series) with List-II (Main purpose):<br>List-I: A. Cartosat  B. Oceansat  C. RISAT  D. INSAT<br>List-II: I. Meteorology and communication  II. Radar (all-weather) imaging  III. Ocean studies  IV. Cartography / high-resolution mapping`, hi: `सूची-I (भारतीय उपग्रह श्रृंखला) को सूची-II (मुख्य उद्देश्य) से सुमेलित कीजिए:<br>सूची-I: A. कार्टोसैट  B. ओशनसैट  C. RISAT  D. INSAT<br>सूची-II: I. मौसम विज्ञान और संचार  II. रडार (हर मौसम) प्रतिबिंबन  III. महासागर अध्ययन  IV. मानचित्रण / उच्च विभेदन मानचित्र` },
    options: [ 'A-IV, B-II, C-III, D-I', 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-II, D-I', 'A-IV, B-III, C-I, D-II' ],
    answer: 2,
    explain: { en: `The names tell you: Carto = cartography; Ocean = ocean; RISAT = Radar Imaging Satellite; INSAT = Indian National Satellite (geostationary — weather and communication).`, hi: `नाम ही बताते हैं: कार्टो = मानचित्रण; ओशन = महासागर; RISAT = रडार इमेजिंग सैटेलाइट; INSAT = इंडियन नेशनल सैटेलाइट (भूस्थिर — मौसम और संचार)।` }
  },
  {
    id: 'g9-q16', unit: 'g9', topic: 'g9-t4', kind: 'pyq',
    q: { en: `Assertion (A): Microwave remote sensing can acquire images through cloud cover.<br>Reason (R): RADAR is a passive remote sensing system.`, hi: `अभिकथन (A): सूक्ष्म तरंग सुदूर संवेदन मेघ आवरण के आर-पार प्रतिबिंब ले सकता है।<br>कारण (R): RADAR एक निष्क्रिय सुदूर संवेदन तंत्र है।` },
    options: AR,
    answer: 2,
    explain: { en: `A is true: long microwave wavelengths pass through clouds. R is false: RADAR sends its own microwave pulses and records the echo — it is ACTIVE, which also lets it work at night.`, hi: `A सही है: लंबी सूक्ष्म तरंगें बादलों को पार कर जाती हैं। R गलत है: RADAR अपनी सूक्ष्म तरंग स्पंदें भेजकर प्रतिध्वनि रिकॉर्ड करता है — यह सक्रिय है, इसलिए रात में भी कार्य करता है।` }
  },
  {
    id: 'g9-q17', unit: 'g9', topic: 'g9-t4', kind: 'practice',
    q: { en: `In a standard False Colour Composite (FCC), healthy vegetation appears:`, hi: `मानक छद्म रंगीन संयोजन (FCC) में स्वस्थ वनस्पति किस रंग में दिखती है?` },
    options: [ { en: `Blue`, hi: `नीली` }, { en: `Green`, hi: `हरी` }, { en: `Black`, hi: `काली` }, { en: `Red`, hi: `लाल` } ],
    answer: 3,
    explain: { en: `Standard FCC shows NIR in red. Healthy leaves reflect NIR strongly, so vegetation appears red. Clear water looks dark/black and urban areas bluish-grey.`, hi: `मानक FCC में NIR लाल रंग में दिखाया जाता है। स्वस्थ पत्तियाँ NIR का तीव्र परावर्तन करती हैं, इसलिए वनस्पति लाल दिखती है। स्वच्छ जल गहरा/काला और नगरीय क्षेत्र नीले-धूसर दिखते हैं।` }
  },
  {
    id: 'g9-q18', unit: 'g9', topic: 'g9-t4', kind: 'pyq',
    q: { en: `Arrange the following Indian satellites in the order of their launch (earliest first):<br>A. IRS-1A  B. Aryabhata  C. Cartosat-1  D. Bhaskara-I`, hi: `निम्नलिखित भारतीय उपग्रहों को प्रक्षेपण क्रम में व्यवस्थित कीजिए (सबसे पहले वाला पहले):<br>A. IRS-1A  B. आर्यभट  C. कार्टोसैट-1  D. भास्कर-I` },
    options: [ 'B, A, D, C', 'D, B, A, C', 'B, D, C, A', 'B, D, A, C' ],
    answer: 3,
    explain: { en: `Aryabhata (1975) → Bhaskara-I (1979) → IRS-1A (1988) → Cartosat-1 (2005). Cartosat belongs to the 2000s high-resolution era.`, hi: `आर्यभट (1975) → भास्कर-I (1979) → IRS-1A (1988) → कार्टोसैट-1 (2005)। कार्टोसैट 2000 के दशक के उच्च-विभेदन युग का है।` }
  },
  {
    id: 'g9-q19', unit: 'g9', topic: 'g9-t5', kind: 'pyq',
    q: { en: `Which one of the following statements about GIS data models is NOT correct?`, hi: `GIS आँकड़ा मॉडलों के बारे में निम्नलिखित में से कौन-सा कथन सही नहीं है?` },
    options: [ { en: `Raster files are generally more compact than vector files`, hi: `रैस्टर फ़ाइलें सामान्यतः सदिश फ़ाइलों से अधिक संक्षिप्त होती हैं` }, { en: `The vector model can store topology explicitly`, hi: `सदिश मॉडल सांस्थितिकी को स्पष्ट रूप से संग्रहित कर सकता है` }, { en: `The raster model is suitable for continuous data such as elevation`, hi: `रैस्टर मॉडल ऊँचाई जैसे सतत आँकड़ों के लिए उपयुक्त है` }, { en: `Overlay analysis is simpler in the raster model`, hi: `रैस्टर मॉडल में अध्यारोपण विश्लेषण सरल होता है` } ],
    answer: 0,
    explain: { en: `Raster files store a value for every cell, so they are usually LARGER, not more compact. The other three statements are standard features of the two models.`, hi: `रैस्टर फ़ाइलें हर कोशिका का मान संग्रहित करती हैं, इसलिए वे प्रायः बड़ी होती हैं, संक्षिप्त नहीं। बाकी तीन कथन दोनों मॉडलों की मानक विशेषताएँ हैं।` }
  },
  {
    id: 'g9-q20', unit: 'g9', topic: 'g9-t5', kind: 'pyq',
    q: { en: `Match List-I (Navigation system) with List-II (Country / Union):<br>List-I: A. GLONASS  B. Galileo  C. BeiDou  D. NavIC<br>List-II: I. India  II. China  III. European Union  IV. Russia`, hi: `सूची-I (नौवहन प्रणाली) को सूची-II (देश / संघ) से सुमेलित कीजिए:<br>सूची-I: A. GLONASS  B. गैलीलियो  C. बेईदोउ  D. NavIC<br>सूची-II: I. भारत  II. चीन  III. यूरोपीय संघ  IV. रूस` },
    options: [ 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-II, D-I', 'A-IV, B-II, C-III, D-I', 'A-II, B-III, C-IV, D-I' ],
    answer: 1,
    explain: { en: `GLONASS — Russia; Galileo — European Union; BeiDou — China; NavIC (IRNSS) — India. GPS (not in the list) is the USA's system.`, hi: `GLONASS — रूस; गैलीलियो — यूरोपीय संघ; बेईदोउ — चीन; NavIC (IRNSS) — भारत। GPS (सूची में नहीं) अमेरिका की प्रणाली है।` }
  },
  {
    id: 'g9-q21', unit: 'g9', topic: 'g9-t5', kind: 'practice',
    q: { en: `What is the minimum number of satellites a GPS receiver needs to compute a three-dimensional position (with clock correction)?`, hi: `त्रि-आयामी स्थिति (घड़ी सुधार सहित) निकालने के लिए GPS ग्राही को न्यूनतम कितने उपग्रह चाहिए?` },
    options: [ '2', '3', '4', '6' ],
    answer: 2,
    explain: { en: `Four unknowns — latitude, longitude, height and receiver clock error — need four satellite ranges. Three can give a 2-D fix only if height is assumed.`, hi: `चार अज्ञात — अक्षांश, देशांतर, ऊँचाई और ग्राही घड़ी त्रुटि — के लिए चार उपग्रह दूरियाँ चाहिए। तीन उपग्रह केवल ऊँचाई मान लेने पर 2-D स्थिति दे सकते हैं।` }
  },
  {
    id: 'g9-q22', unit: 'g9', topic: 'g9-t5', kind: 'practice',
    q: { en: `A TIN (Triangulated Irregular Network) is:`, hi: `TIN (त्रिभुजाकार अनियमित जाल) क्या है?` },
    options: [ { en: `A regular raster grid of elevation values`, hi: `ऊँचाई मानों की नियमित रैस्टर जाली` }, { en: `A set of contour lines digitised from a toposheet`, hi: `स्थलाकृतिक पत्रक से अंकीकृत समोच्च रेखाओं का समूह` }, { en: `A type of satellite sensor`, hi: `एक प्रकार का उपग्रह संवेदक` }, { en: `A vector surface model made of non-overlapping triangles joining sample points`, hi: `नमूना बिंदुओं को जोड़ने वाले, एक-दूसरे पर न चढ़ने वाले त्रिभुजों से बना सदिश सतह मॉडल` } ],
    answer: 3,
    explain: { en: `TIN is a vector terrain model built from irregularly spaced points joined into triangles (usually Delaunay). A regular grid of heights is a DEM (raster). Contours are lines, not triangles.`, hi: `TIN अनियमित दूरी वाले बिंदुओं को त्रिभुजों (प्रायः डेलॉने) में जोड़कर बना सदिश भू-भाग मॉडल है। ऊँचाइयों की नियमित जाली DEM (रैस्टर) है। समोच्च रेखाएँ होती हैं, त्रिभुज नहीं।` }
  },
  {
    id: 'g9-q23', unit: 'g9', topic: 'g9-t6', kind: 'practice',
    q: { en: `A basin has 32 first-order and 8 second-order streams. The bifurcation ratio between these orders is:`, hi: `किसी बेसिन में 32 प्रथम क्रम और 8 द्वितीय क्रम की धाराएँ हैं। इन क्रमों के बीच द्विशाखन अनुपात है:` },
    options: [ '4', '0.25', '24', '40' ],
    answer: 0,
    explain: { en: `Rb = Nu ÷ Nu+1 = 32 ÷ 8 = 4 (within the normal 3–5 range). 0.25 is the inverse; 24 and 40 are the difference and sum.`, hi: `Rb = Nu ÷ Nu+1 = 32 ÷ 8 = 4 (सामान्य 3–5 सीमा में)। 0.25 उलटा अनुपात है; 24 और 40 अंतर और योग हैं।` }
  },
  {
    id: 'g9-q24', unit: 'g9', topic: 'g9-t6', kind: 'pyq',
    q: { en: `Assertion (A): Drainage density is high in areas of impermeable rocks.<br>Reason (R): Impermeable rocks allow little infiltration, so more water flows as surface runoff and cuts more channels.`, hi: `अभिकथन (A): अपारगम्य चट्टानों वाले क्षेत्रों में अपवाह घनत्व अधिक होता है।<br>कारण (R): अपारगम्य चट्टानें कम अंतःस्यंदन होने देती हैं, अतः अधिक जल सतही अपवाह के रूप में बहता है और अधिक धाराएँ काटता है।` },
    options: AR,
    answer: 0,
    explain: { en: `Both true and causally linked: less infiltration → more runoff → more channels per km². Permeable sandstone or limestone areas show low drainage density.`, hi: `दोनों सही और कारण रूप से जुड़े हैं: कम अंतःस्यंदन → अधिक अपवाह → प्रति किमी² अधिक धाराएँ। पारगम्य बलुआ पत्थर या चूना पत्थर क्षेत्रों में अपवाह घनत्व कम होता है।` }
  },
  {
    id: 'g9-q25', unit: 'g9', topic: 'g9-t6', kind: 'pyq',
    q: { en: `According to Strahler's method, when a second-order stream joins a third-order stream, the order of the stream below the junction is:`, hi: `स्ट्राहलर विधि के अनुसार, जब द्वितीय क्रम की धारा तृतीय क्रम की धारा से मिलती है, तो संगम के नीचे धारा का क्रम होगा:` },
    options: [ '2', '3', '4', '5' ],
    answer: 1,
    explain: { en: `In Strahler ordering the order rises only when two streams of the SAME order meet. A 2nd joining a 3rd leaves it 3rd order. Adding them (5) is Shreve's magnitude idea, not Strahler's order.`, hi: `स्ट्राहलर क्रम में क्रम तभी बढ़ता है जब समान क्रम की दो धाराएँ मिलें। द्वितीय के तृतीय से मिलने पर क्रम तृतीय ही रहता है। जोड़ना (5) श्रीव के परिमाण का विचार है, स्ट्राहलर क्रम नहीं।` }
  },
  {
    id: 'g9-q26', unit: 'g9', topic: 'g9-t9', kind: 'pyq',
    q: { en: `Which one of the following is NOT a probability sampling method?`, hi: `निम्नलिखित में से कौन-सी संभाव्यता प्रतिचयन विधि नहीं है?` },
    options: [ { en: `Stratified random sampling`, hi: `स्तरीकृत यादृच्छिक प्रतिचयन` }, { en: `Systematic sampling`, hi: `क्रमबद्ध प्रतिचयन` }, { en: `Cluster sampling`, hi: `गुच्छ प्रतिचयन` }, { en: `Snowball sampling`, hi: `स्नोबॉल प्रतिचयन` } ],
    answer: 3,
    explain: { en: `Snowball sampling relies on referrals, so units do not have a known chance of selection — it is non-probability. Stratified, systematic and cluster sampling are probability methods.`, hi: `स्नोबॉल प्रतिचयन संदर्भों (एक-दूसरे के नाम बताने) पर आधारित है, इसलिए इकाइयों के चयन की ज्ञात संभावना नहीं होती — यह असंभाव्यता विधि है। स्तरीकृत, क्रमबद्ध और गुच्छ संभाव्यता विधियाँ हैं।` }
  },
  {
    id: 'g9-q27', unit: 'g9', topic: 'g9-t7', kind: 'pyq',
    q: { en: `In a moderately skewed distribution, the mean is 40 and the median is 38. The mode is approximately:`, hi: `एक मध्यम विषम वितरण में माध्य 40 और माध्यिका 38 है। बहुलक लगभग होगा:` },
    options: [ '42', '36', '34', '44' ],
    answer: 2,
    explain: { en: `Mode = 3 Median − 2 Mean = 3(38) − 2(40) = 114 − 80 = 34. Since mean > median > mode, the distribution is positively skewed.`, hi: `बहुलक = 3 माध्यिका − 2 माध्य = 3(38) − 2(40) = 114 − 80 = 34। क्योंकि माध्य > माध्यिका > बहुलक, वितरण धनात्मक विषम है।` }
  },
  {
    id: 'g9-q28', unit: 'g9', topic: 'g9-t4', kind: 'pyq',
    q: { en: `Arrange the following parts of the electromagnetic spectrum in increasing order of wavelength:<br>A. Thermal infrared  B. Visible  C. Microwave  D. Near infrared`, hi: `विद्युत-चुंबकीय स्पेक्ट्रम के निम्नलिखित भागों को तरंगदैर्ध्य के बढ़ते क्रम में व्यवस्थित कीजिए:<br>A. तापीय अवरक्त  B. दृश्य  C. सूक्ष्म तरंग  D. निकट अवरक्त` },
    options: [ 'B, A, D, C', 'B, D, A, C', 'D, B, A, C', 'B, D, C, A' ],
    answer: 1,
    explain: { en: `Visible (0.4–0.7 µm) → Near IR (0.7–1.3 µm) → Thermal IR (about 3–14 µm) → Microwave (1 mm–1 m).`, hi: `दृश्य (0.4–0.7 µm) → निकट अवरक्त (0.7–1.3 µm) → तापीय अवरक्त (लगभग 3–14 µm) → सूक्ष्म तरंग (1 मिमी–1 मी)।` }
  },
  {
    id: 'g9-q29', unit: 'g9', topic: 'g9-t9', kind: 'pyq',
    q: { en: `Arrange the following steps of research in the correct sequence:<br>A. Data collection  B. Formulation of hypothesis  C. Identification of the problem  D. Review of literature`, hi: `शोध के निम्नलिखित चरणों को सही क्रम में व्यवस्थित कीजिए:<br>A. आँकड़ा संग्रह  B. परिकल्पना निर्माण  C. समस्या की पहचान  D. साहित्य समीक्षा` },
    options: [ 'C, B, D, A', 'D, C, B, A', 'C, D, A, B', 'C, D, B, A' ],
    answer: 3,
    explain: { en: `First identify the problem, then review literature (to know what is already known), then formulate hypotheses, and only then collect data to test them.`, hi: `पहले समस्या पहचानें, फिर साहित्य समीक्षा (क्या पहले से ज्ञात है), फिर परिकल्पना बनाएँ, और तभी उन्हें परखने के लिए आँकड़े एकत्र करें।` }
  },
  {
    id: 'g9-q30', unit: 'g9', topic: 'g9-t8', kind: 'pyq',
    q: { en: `In nearest neighbour analysis, an Rn value of about 1.0 indicates a settlement pattern that is:`, hi: `निकटतम पड़ोसी विश्लेषण में लगभग 1.0 का Rn मान किस बस्ती प्रतिरूप को दर्शाता है?` },
    options: [ { en: `Perfectly clustered`, hi: `पूर्णतः गुच्छित` }, { en: `Perfectly uniform`, hi: `पूर्णतः समान` }, { en: `Random`, hi: `यादृच्छिक` }, { en: `Linear`, hi: `रैखिक` } ],
    answer: 2,
    explain: { en: `Rn = 0 → clustered; Rn ≈ 1 → random; Rn = 2.15 → perfectly uniform (regular). The index does not identify "linear" patterns.`, hi: `Rn = 0 → गुच्छित; Rn ≈ 1 → यादृच्छिक; Rn = 2.15 → पूर्णतः समान (नियमित)। यह सूचकांक "रैखिक" प्रतिरूप नहीं पहचानता।` }
  }
  );
})();
