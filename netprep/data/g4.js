window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'g4',
  paper: 2,
  code: 'Unit IV',
  title: { en: 'Geography of Environment', hi: 'पर्यावरण भूगोल' },
  tier: 3,
  weight: { en: '~8–10 questions (fact-heavy, quick marks)', hi: '~8–10 प्रश्न (तथ्य आधारित, जल्दी मिलने वाले अंक)' },
  hours: 4,
  overview: {
    en: 'This unit studies how living things and their surroundings work as one system (ecosystem), how energy and nutrients move, how biodiversity is spread and protected, and how humans create hazards, pollution and laws to manage them. NTA mostly asks direct facts: who coined a term, year and place of a convention, which bacterium does what, and match-the-list on conventions and Indian Acts.',
    hi: 'यह इकाई बताती है कि जीव और उनका परिवेश मिलकर एक तंत्र (पारितंत्र) की तरह कैसे काम करते हैं, ऊर्जा और पोषक तत्व कैसे चलते हैं, जैव विविधता कहाँ है और कैसे बचाई जाती है, तथा मनुष्य किस प्रकार आपदा, प्रदूषण और उन्हें नियंत्रित करने वाले कानून बनाता है। NTA अधिकतर सीधे तथ्य पूछता है: शब्द किसने दिया, सम्मेलन का वर्ष और स्थान, कौन-सा जीवाणु क्या करता है, तथा सम्मेलनों और भारतीय अधिनियमों पर सुमेलन (match) प्रश्न।'
  },
  sources: [
    'Savindra Singh — Environmental Geography',
    'Eugene P. Odum — Fundamentals of Ecology',
    'Erach Bharucha — Textbook of Environmental Studies (UGC)',
    'NCERT XII Biology — Ecosystem; Biodiversity and Conservation',
    'NCERT XI India: Physical Environment — Natural Hazards and Disasters'
  ],
  topics: []
});

(function () {
  var T = window.NETDATA.units.find(function (u) { return u.id === 'g4'; }).topics;

  T.push({
    id: 'g4-t1',
    title: { en: 'Ecosystem: Concept, Energy Flow & Succession', hi: 'पारितंत्र: संकल्पना, ऊर्जा प्रवाह एवं अनुक्रमण' },
    concept: {
      en: '<p>An <b>ecosystem</b> is a living community (plants, animals, microbes) plus its non-living surroundings (air, water, soil, sunlight), working together as one unit. The word was coined by <b>A.G. Tansley (1935)</b>. The word <b>ecology</b> was given by <b>Ernst Haeckel (1866)</b>.</p><p><b>Parts:</b> biotic (producers, consumers, decomposers) and abiotic (climate, soil, water, nutrients).</p><p><b>Energy flow</b> is one-way: Sun → producers → herbivores → carnivores; at each step most energy is lost as heat. <b>R.L. Lindeman (1942)</b> gave the trophic-dynamic idea and the <b>10 per cent law</b> (only about 10% energy passes to the next level). Nutrients, unlike energy, move in cycles.</p><p><b>Food chains:</b> grazing chain (starts with green plants) and detritus chain (starts with dead matter). Many chains linked = food web.</p><p><b>Ecological pyramids:</b> pyramid of <b>energy is always upright</b>; pyramid of biomass can be inverted (in the sea, phytoplankton biomass is small); pyramid of numbers can be inverted (one tree supports many insects).</p><p><b>Ecological succession:</b> gradual change of communities until a stable <b>climax</b> is reached. Hydrosere starts in water, xerosere in dry areas (lithosere on bare rock). First colonisers = pioneer species (e.g., lichens on rock). <b>Clements</b> gave the monoclimax idea.</p>',
      hi: '<p><b>पारितंत्र (Ecosystem)</b> जीवित समुदाय (पौधे, जंतु, सूक्ष्मजीव) और उसके निर्जीव परिवेश (वायु, जल, मिट्टी, सूर्य का प्रकाश) की एक साथ काम करने वाली इकाई है। यह शब्द <b>ए.जी. टान्सले (1935)</b> ने दिया। <b>पारिस्थितिकी (Ecology)</b> शब्द <b>अर्न्स्ट हेकेल (1866)</b> ने दिया।</p><p><b>घटक:</b> जैविक (उत्पादक, उपभोक्ता, अपघटक) और अजैविक (जलवायु, मिट्टी, जल, पोषक तत्व)।</p><p><b>ऊर्जा प्रवाह</b> एकदिशीय है: सूर्य → उत्पादक → शाकाहारी → मांसाहारी; हर स्तर पर अधिकांश ऊर्जा ऊष्मा बनकर नष्ट हो जाती है। <b>आर.एल. लिंडेमैन (1942)</b> ने पोषण-गतिक (trophic-dynamic) विचार और <b>10 प्रतिशत नियम</b> दिया (अगले स्तर तक लगभग 10% ऊर्जा ही पहुँचती है)। पोषक तत्व ऊर्जा के विपरीत चक्र में घूमते हैं।</p><p><b>खाद्य शृंखला:</b> चराई शृंखला (हरे पौधों से शुरू) और अपरद शृंखला (Detritus chain, मृत पदार्थ से शुरू)। कई शृंखलाएँ मिलकर खाद्य जाल बनाती हैं।</p><p><b>पारिस्थितिक पिरामिड:</b> <b>ऊर्जा का पिरामिड सदैव सीधा</b> होता है; जैवभार (biomass) का पिरामिड उल्टा हो सकता है (समुद्र में पादप-प्लवक का जैवभार कम); संख्या का पिरामिड उल्टा हो सकता है (एक पेड़ पर अनेक कीट)।</p><p><b>पारिस्थितिक अनुक्रमण (Succession):</b> समुदायों का धीरे-धीरे बदलना जब तक स्थिर <b>चरम (Climax)</b> अवस्था न आ जाए। जलक्रमक (Hydrosere) जल में, शुष्कक्रमक (Xerosere) शुष्क स्थान पर (नंगी चट्टान पर Lithosere)। पहले बसने वाले = अग्रणी जाति (जैसे चट्टान पर लाइकेन)। <b>क्लीमेंट्स</b> ने एकल-चरम (monoclimax) विचार दिया।</p>'
    },
    keyPoints: [
      { en: 'Ecosystem term: A.G. Tansley, 1935. Ecology term: Ernst Haeckel, 1866.', hi: 'पारितंत्र शब्द: ए.जी. टान्सले, 1935। पारिस्थितिकी शब्द: अर्न्स्ट हेकेल, 1866।' },
      { en: 'Energy flow is unidirectional; nutrient flow is cyclic.', hi: 'ऊर्जा प्रवाह एकदिशीय है; पोषक तत्वों का प्रवाह चक्रीय है।' },
      { en: '10 per cent law of energy transfer — R.L. Lindeman (1942).', hi: 'ऊर्जा स्थानांतरण का 10 प्रतिशत नियम — आर.एल. लिंडेमैन (1942)।' },
      { en: 'Pyramid of energy is never inverted.', hi: 'ऊर्जा का पिरामिड कभी उल्टा नहीं होता।' },
      { en: 'Pyramid of biomass is inverted in an ocean (aquatic) ecosystem.', hi: 'महासागरीय (जलीय) पारितंत्र में जैवभार का पिरामिड उल्टा होता है।' },
      { en: 'Ecotone = transition zone between two ecosystems; more species there = edge effect.', hi: 'इकोटोन = दो पारितंत्रों के बीच का संक्रमण क्षेत्र; वहाँ अधिक जातियाँ मिलना = कोर प्रभाव (Edge effect)।' },
      { en: 'Net Primary Productivity (NPP) = Gross Primary Productivity (GPP) − respiration.', hi: 'शुद्ध प्राथमिक उत्पादकता (NPP) = सकल प्राथमिक उत्पादकता (GPP) − श्वसन।' },
      { en: 'Per unit area, tropical rainforests, estuaries and coral reefs are most productive; open ocean is low.', hi: 'प्रति इकाई क्षेत्र में उष्णकटिबंधीय वर्षावन, ज्वारनदमुख और प्रवाल भित्तियाँ सबसे उत्पादक हैं; खुला महासागर कम उत्पादक है।' }
    ],
    example: {
      en: 'A pond: phytoplankton (producer) → zooplankton → small fish → big fish; bacteria and fungi in the mud are decomposers. When a pond slowly fills with silt and plants, it turns into marsh and then land forest — this is a hydrosere.',
      hi: 'एक तालाब: पादप-प्लवक (उत्पादक) → जंतु-प्लवक → छोटी मछली → बड़ी मछली; कीचड़ के जीवाणु और कवक अपघटक हैं। जब तालाब धीरे-धीरे गाद और पौधों से भरकर दलदल और फिर स्थलीय वन बन जाता है — यही जलक्रमक (Hydrosere) है।'
    },
    table: {
      title: 'Ecological pyramids — upright or inverted?',
      head: ['Pyramid', 'Grassland', 'Pond / Ocean', 'Tree / Parasite chain'],
      rows: [
        ['Numbers', 'Upright', 'Upright', 'Inverted'],
        ['Biomass', 'Upright', 'Inverted (ocean)', 'Upright (tree)'],
        ['Energy', 'Upright', 'Upright', 'Upright (always)']
      ]
    },
    trick: {
      en: '"Energy never stands on its head" — the energy pyramid is always upright. And "Ten-Tan-Lin": Tansley (term), Lindeman (Ten per cent).',
      hi: '"ऊर्जा कभी सिर के बल नहीं खड़ी होती" — ऊर्जा पिरामिड सदा सीधा। और "टेन-टान-लिन": टान्सले (शब्द), लिंडेमैन (टेन यानी 10 प्रतिशत)।'
    },
    mindmap: {
      label: 'Ecosystem',
      children: [
        { label: 'Components', children: [ { label: 'Biotic: producer, consumer, decomposer' }, { label: 'Abiotic: climate, soil, water' } ] },
        { label: 'Energy flow', children: [ { label: 'One-way' }, { label: '10% law — Lindeman' }, { label: 'Food chain & web' } ] },
        { label: 'Pyramids', children: [ { label: 'Energy: always upright' }, { label: 'Biomass: inverted in ocean' } ] },
        { label: 'Succession', children: [ { label: 'Hydrosere / Xerosere' }, { label: 'Pioneer → Climax' } ] }
      ]
    },
    asked: {
      en: 'Direct "who coined" questions (Tansley, Haeckel, Lindeman), "which pyramid is always upright", ecotone/edge effect definitions, and assertion–reason on why energy flow is one-way.',
      hi: 'सीधे "किसने दिया" प्रश्न (टान्सले, हेकेल, लिंडेमैन), "कौन-सा पिरामिड सदैव सीधा है", इकोटोन/कोर प्रभाव की परिभाषा, तथा ऊर्जा प्रवाह एकदिशीय क्यों है — इस पर अभिकथन–कारण।'
    },
    answer: {
      en: '<p><b>Intro:</b> Define ecosystem (Tansley 1935) as a functional unit of living and non-living parts.</p><p><b>1. Structure:</b> biotic and abiotic components; trophic levels.</p><p><b>2. Energy flow:</b> laws of thermodynamics, 10% law, food chains and food web; draw a single-channel energy flow diagram.</p><p><b>3. Ecological pyramids:</b> numbers, biomass, energy with upright/inverted cases (draw three pyramids).</p><p><b>4. Productivity:</b> GPP, NPP, most and least productive ecosystems.</p><p><b>5. Succession:</b> hydrosere/xerosere stages, climax; Indian example (e.g., silting of lakes).</p><p><b>Conclusion:</b> Understanding energy flow helps sustainable use — overharvesting top levels breaks the chain.</p>',
      hi: '<p><b>भूमिका:</b> पारितंत्र (टान्सले 1935) को जीवित और निर्जीव घटकों की कार्यात्मक इकाई के रूप में परिभाषित करें।</p><p><b>1. संरचना:</b> जैविक और अजैविक घटक; पोषण स्तर।</p><p><b>2. ऊर्जा प्रवाह:</b> ऊष्मागतिकी के नियम, 10% नियम, खाद्य शृंखला और खाद्य जाल; एकल-चैनल ऊर्जा प्रवाह आरेख बनाएँ।</p><p><b>3. पारिस्थितिक पिरामिड:</b> संख्या, जैवभार, ऊर्जा — सीधे/उल्टे उदाहरणों सहित (तीनों पिरामिड बनाएँ)।</p><p><b>4. उत्पादकता:</b> GPP, NPP, सबसे अधिक और सबसे कम उत्पादक पारितंत्र।</p><p><b>5. अनुक्रमण:</b> जलक्रमक/शुष्कक्रमक की अवस्थाएँ, चरम अवस्था; भारतीय उदाहरण (जैसे झीलों का गाद से भरना)।</p><p><b>निष्कर्ष:</b> ऊर्जा प्रवाह की समझ सतत उपयोग में मदद करती है — ऊपरी स्तरों का अति-दोहन शृंखला को तोड़ देता है।</p>'
    }
  });

  T.push({
    id: 'g4-t2',
    title: { en: 'Biogeochemical Cycles', hi: 'जैव-भू-रासायनिक चक्र' },
    concept: {
      en: '<p>Nutrients move from the environment into living things and back again. These loops are <b>biogeochemical cycles</b>.</p><ul><li><b>Gaseous cycles:</b> main store is the atmosphere/ocean — carbon, nitrogen, oxygen.</li><li><b>Sedimentary cycles:</b> main store is rocks/soil — phosphorus (has no gaseous phase), sulphur (mainly sedimentary, with a gaseous phase).</li></ul><p><b>Nitrogen cycle:</b> air is about 78% nitrogen but plants cannot use N₂ directly.<br>1. <b>Fixation</b> — N₂ → ammonia: <i>Rhizobium</i> (in root nodules of legumes, symbiotic), <i>Azotobacter</i> (free-living, aerobic), <i>Clostridium</i> (free-living, anaerobic), blue-green algae like <i>Anabaena</i>, <i>Nostoc</i>; also lightning and fertiliser factories.<br>2. <b>Nitrification</b> — ammonia → nitrite (<i>Nitrosomonas</i>) → nitrate (<i>Nitrobacter</i>).<br>3. <b>Assimilation</b> by plants. 4. <b>Ammonification</b> of dead matter by decomposers.<br>5. <b>Denitrification</b> — nitrate → N₂ back to air (<i>Pseudomonas</i>).</p><p><b>Carbon cycle:</b> photosynthesis takes CO₂ in; respiration, decay, burning and volcanoes put it back. Oceans are the largest active store; rocks (limestone) and fossil fuels hold carbon for a very long time.</p><p><b>Phosphorus cycle:</b> released by weathering of rocks; no atmospheric part; excess phosphate in water causes eutrophication.</p>',
      hi: '<p>पोषक तत्व पर्यावरण से जीवों में और फिर वापस पर्यावरण में जाते हैं। इन्हीं चक्रों को <b>जैव-भू-रासायनिक चक्र (Biogeochemical cycles)</b> कहते हैं।</p><ul><li><b>गैसीय चक्र:</b> मुख्य भंडार वायुमंडल/महासागर — कार्बन, नाइट्रोजन, ऑक्सीजन।</li><li><b>अवसादी चक्र:</b> मुख्य भंडार चट्टान/मिट्टी — फॉस्फोरस (कोई गैसीय अवस्था नहीं), सल्फर (मुख्यतः अवसादी, कुछ गैसीय अवस्था भी)।</li></ul><p><b>नाइट्रोजन चक्र:</b> वायु में लगभग 78% नाइट्रोजन है पर पौधे N₂ को सीधे नहीं ले सकते।<br>1. <b>स्थिरीकरण (Fixation)</b> — N₂ → अमोनिया: <i>राइज़ोबियम</i> (दलहनी पौधों की जड़ ग्रंथियों में, सहजीवी), <i>एज़ोटोबैक्टर</i> (स्वतंत्र, वायवीय), <i>क्लॉस्ट्रिडियम</i> (स्वतंत्र, अवायवीय), नील-हरित शैवाल जैसे <i>एनाबीना</i>, <i>नॉस्टॉक</i>; बिजली चमकना और उर्वरक कारखाने भी।<br>2. <b>नाइट्रीकरण (Nitrification)</b> — अमोनिया → नाइट्राइट (<i>नाइट्रोसोमोनास</i>) → नाइट्रेट (<i>नाइट्रोबैक्टर</i>)।<br>3. पौधों द्वारा <b>स्वांगीकरण</b>। 4. अपघटकों द्वारा मृत पदार्थ का <b>अमोनीकरण</b>।<br>5. <b>विनाइट्रीकरण (Denitrification)</b> — नाइट्रेट → N₂ वापस वायु में (<i>स्यूडोमोनास</i>)।</p><p><b>कार्बन चक्र:</b> प्रकाश-संश्लेषण CO₂ लेता है; श्वसन, सड़न, दहन और ज्वालामुखी उसे लौटाते हैं। महासागर सबसे बड़ा सक्रिय भंडार है; चट्टानें (चूना पत्थर) और जीवाश्म ईंधन कार्बन को बहुत लंबे समय तक रखते हैं।</p><p><b>फॉस्फोरस चक्र:</b> चट्टानों के अपक्षय से मुक्त होता है; वायुमंडलीय भाग नहीं; जल में अधिक फॉस्फेट से सुपोषण (Eutrophication) होता है।</p>'
    },
    keyPoints: [
      { en: 'Gaseous cycles: C, N, O. Sedimentary: P (no gaseous phase), S.', hi: 'गैसीय चक्र: C, N, O। अवसादी: P (गैसीय अवस्था नहीं), S।' },
      { en: 'Rhizobium = symbiotic N-fixer in legume root nodules.', hi: 'राइज़ोबियम = दलहनी जड़ ग्रंथियों में सहजीवी नाइट्रोजन स्थिरीकारक।' },
      { en: 'Azotobacter = free-living aerobic; Clostridium = free-living anaerobic N-fixer.', hi: 'एज़ोटोबैक्टर = स्वतंत्र वायवीय; क्लॉस्ट्रिडियम = स्वतंत्र अवायवीय नाइट्रोजन स्थिरीकारक।' },
      { en: 'Nitrosomonas: ammonia → nitrite; Nitrobacter: nitrite → nitrate.', hi: 'नाइट्रोसोमोनास: अमोनिया → नाइट्राइट; नाइट्रोबैक्टर: नाइट्राइट → नाइट्रेट।' },
      { en: 'Pseudomonas: denitrification (nitrate → N₂).', hi: 'स्यूडोमोनास: विनाइट्रीकरण (नाइट्रेट → N₂)।' },
      { en: 'Nitrogen ≈ 78% of the atmosphere by volume.', hi: 'वायुमंडल में आयतन के अनुसार नाइट्रोजन ≈ 78%।' },
      { en: 'Excess N and P in water bodies → eutrophication → algal bloom → low oxygen.', hi: 'जलाशयों में अधिक N और P → सुपोषण → शैवाल प्रस्फुटन (Algal bloom) → ऑक्सीजन की कमी।' }
    ],
    example: {
      en: 'Indian farmers grow pulses (gram, moong) in rotation with wheat or rice because Rhizobium in pulse roots adds nitrogen to the soil naturally.',
      hi: 'भारतीय किसान गेहूँ या धान के साथ फसल-चक्र में दालें (चना, मूँग) उगाते हैं क्योंकि दालों की जड़ों का राइज़ोबियम मिट्टी में प्राकृतिक रूप से नाइट्रोजन जोड़ता है।'
    },
    table: {
      title: 'Nitrogen cycle — step and microbe',
      head: ['Step', 'Change', 'Microbe'],
      rows: [
        ['Fixation (symbiotic)', 'N₂ → NH₃', 'Rhizobium'],
        ['Fixation (free-living)', 'N₂ → NH₃', 'Azotobacter (aerobic), Clostridium (anaerobic), Anabaena, Nostoc'],
        ['Nitrification step 1', 'NH₃/NH₄⁺ → NO₂⁻', 'Nitrosomonas'],
        ['Nitrification step 2', 'NO₂⁻ → NO₃⁻', 'Nitrobacter'],
        ['Denitrification', 'NO₃⁻ → N₂', 'Pseudomonas']
      ]
    },
    trick: {
      en: 'Say "Some Bacteria": NitroSomonas first (makes nitrite), then NitroBacter (makes nitrate). "Pseudo = fake friend: Pseudomonas sends nitrogen back to the air." "Rhizo = root": Rhizobium lives in roots.',
      hi: '"Some Bacteria" याद रखें: पहले NitroSomonas (नाइट्राइट बनाता है), फिर NitroBacter (नाइट्रेट बनाता है)। "स्यूडो = नकली दोस्त: स्यूडोमोनास नाइट्रोजन को वापस हवा में भेज देता है।" "राइज़ो = जड़": राइज़ोबियम जड़ों में रहता है।'
    },
    mindmap: {
      label: 'Biogeochemical cycles',
      children: [
        { label: 'Gaseous', children: [ { label: 'Carbon' }, { label: 'Nitrogen' }, { label: 'Oxygen' } ] },
        { label: 'Sedimentary', children: [ { label: 'Phosphorus — no air phase' }, { label: 'Sulphur' } ] },
        { label: 'N-cycle steps', children: [ { label: 'Fixation — Rhizobium' }, { label: 'Nitrification — Nitrosomonas, Nitrobacter' }, { label: 'Denitrification — Pseudomonas' } ] }
      ]
    },
    asked: {
      en: 'Match microbes with their role, "which cycle has no gaseous phase" (phosphorus), and statement-type questions on the carbon cycle and eutrophication.',
      hi: 'सूक्ष्मजीव और उनकी भूमिका का सुमेलन, "किस चक्र में गैसीय अवस्था नहीं होती" (फॉस्फोरस), और कार्बन चक्र व सुपोषण पर कथन-आधारित प्रश्न।'
    },
    answer: {
      en: '<p><b>Intro:</b> Define biogeochemical cycles and the difference between gaseous and sedimentary types.</p><p><b>1. Carbon cycle:</b> reservoirs, fluxes (photosynthesis, respiration, combustion), human interference and global warming.</p><p><b>2. Nitrogen cycle:</b> fixation, nitrification, assimilation, ammonification, denitrification with microbes; draw a labelled cycle diagram.</p><p><b>3. Phosphorus cycle:</b> rock weathering, no atmospheric phase, eutrophication.</p><p><b>4. Human impact:</b> fossil fuels, fertilisers, deforestation.</p><p><b>Conclusion:</b> Balanced cycles keep ecosystems stable; human overload breaks them (climate change, dead zones).</p>',
      hi: '<p><b>भूमिका:</b> जैव-भू-रासायनिक चक्र तथा गैसीय और अवसादी प्रकार का अंतर बताएँ।</p><p><b>1. कार्बन चक्र:</b> भंडार, प्रवाह (प्रकाश-संश्लेषण, श्वसन, दहन), मानवीय हस्तक्षेप और वैश्विक तापन।</p><p><b>2. नाइट्रोजन चक्र:</b> स्थिरीकरण, नाइट्रीकरण, स्वांगीकरण, अमोनीकरण, विनाइट्रीकरण — सूक्ष्मजीवों सहित; नामांकित चक्र आरेख बनाएँ।</p><p><b>3. फॉस्फोरस चक्र:</b> चट्टानों का अपक्षय, वायुमंडलीय अवस्था नहीं, सुपोषण।</p><p><b>4. मानवीय प्रभाव:</b> जीवाश्म ईंधन, उर्वरक, वनोन्मूलन।</p><p><b>निष्कर्ष:</b> संतुलित चक्र पारितंत्र को स्थिर रखते हैं; मानवीय अतिभार इन्हें तोड़ता है (जलवायु परिवर्तन, मृत क्षेत्र)।</p>'
    }
  });

  T.push({
    id: 'g4-t3',
    title: { en: 'Biomes, Biodiversity & Hotspots', hi: 'बायोम, जैव विविधता एवं हॉटस्पॉट' },
    concept: {
      en: '<p>A <b>biome</b> is a very large natural region with a similar climate, vegetation and animal life — e.g., tropical rainforest, savanna, hot desert, temperate grassland, taiga (boreal coniferous forest) and tundra. Climate (temperature + rainfall) mainly decides the biome.</p><p><b>Biodiversity</b> = variety of life at three levels: <b>genetic</b>, <b>species</b> and <b>ecosystem</b> diversity. The word was coined by <b>Walter G. Rosen (1985)</b> and made popular by <b>E.O. Wilson</b>. <b>R.H. Whittaker</b> gave alpha (within a habitat), beta (between habitats) and gamma (whole region) diversity.</p><p><b>Hotspots:</b> idea of <b>Norman Myers (1988)</b>. Conservation International criteria: at least <b>1,500 endemic vascular plant species</b> and at least <b>70% of original habitat lost</b>. There are <b>36</b> hotspots in the world; <b>India has 4</b> — Himalaya, Indo-Burma, Western Ghats & Sri Lanka, and Sundaland (Nicobar Islands).</p><p>India is one of the <b>17 megadiverse countries</b>; with about 2.4% of world land it has about 7–8% of recorded species.</p><p><b>Conservation:</b> <b>in-situ</b> (in the natural home — national parks, wildlife sanctuaries, biosphere reserves, sacred groves) and <b>ex-situ</b> (outside — zoos, botanical gardens, seed and gene banks). UNESCO’s Man and Biosphere (MAB) programme began in <b>1971</b>; a biosphere reserve has core, buffer and transition zones. Nilgiri (1986) was India’s first biosphere reserve.</p><p><b>IUCN Red List</b> threatened categories: Critically Endangered, Endangered, Vulnerable.</p>',
      hi: '<p><b>बायोम (Biome)</b> समान जलवायु, वनस्पति और जंतु-जीवन वाला एक बहुत बड़ा प्राकृतिक प्रदेश है — जैसे उष्णकटिबंधीय वर्षावन, सवाना, उष्ण मरुस्थल, शीतोष्ण घास का मैदान, टैगा (उत्तरी शंकुधारी वन) और टुंड्रा। बायोम मुख्यतः जलवायु (तापमान + वर्षा) से तय होता है।</p><p><b>जैव विविधता (Biodiversity)</b> = जीवन की विविधता तीन स्तरों पर: <b>आनुवंशिक</b>, <b>जातीय (species)</b> और <b>पारितंत्रीय</b>। यह शब्द <b>वॉल्टर जी. रोज़ेन (1985)</b> ने दिया और <b>ई.ओ. विल्सन</b> ने लोकप्रिय बनाया। <b>आर.एच. व्हिटेकर</b> ने अल्फा (एक आवास के भीतर), बीटा (आवासों के बीच) और गामा (पूरे प्रदेश की) विविधता दी।</p><p><b>हॉटस्पॉट:</b> विचार <b>नॉर्मन मायर्स (1988)</b> का। कंज़र्वेशन इंटरनेशनल के मानदंड: कम से कम <b>1,500 स्थानिक (endemic) संवहनी पौधों की जातियाँ</b> और मूल आवास का कम से कम <b>70% नष्ट</b>। विश्व में <b>36</b> हॉटस्पॉट हैं; <b>भारत में 4</b> — हिमालय, इंडो-बर्मा, पश्चिमी घाट व श्रीलंका, और सुंडालैंड (निकोबार द्वीप)।</p><p>भारत <b>17 महाविविधता (megadiverse) देशों</b> में से एक है; विश्व के लगभग 2.4% भू-भाग पर ज्ञात जातियों का लगभग 7–8% भारत में है।</p><p><b>संरक्षण:</b> <b>स्वस्थानिक (in-situ)</b> (प्राकृतिक घर में — राष्ट्रीय उद्यान, वन्यजीव अभयारण्य, जैवमंडल आरक्षित क्षेत्र, पवित्र उपवन) और <b>बाह्य-स्थानिक (ex-situ)</b> (बाहर — चिड़ियाघर, वनस्पति उद्यान, बीज व जीन बैंक)। यूनेस्को का मानव और जैवमंडल (MAB) कार्यक्रम <b>1971</b> में शुरू हुआ; जैवमंडल आरक्षित क्षेत्र में कोर, बफ़र और संक्रमण क्षेत्र होते हैं। नीलगिरि (1986) भारत का पहला जैवमंडल आरक्षित क्षेत्र था।</p><p><b>IUCN रेड लिस्ट</b> की संकटग्रस्त श्रेणियाँ: गंभीर रूप से संकटग्रस्त (CR), संकटग्रस्त (EN), सुभेद्य (VU)।</p>'
    },
    keyPoints: [
      { en: 'Biodiversity term: W.G. Rosen (1985); popularised by E.O. Wilson.', hi: 'जैव विविधता शब्द: डब्ल्यू.जी. रोज़ेन (1985); ई.ओ. विल्सन ने लोकप्रिय बनाया।' },
      { en: 'Hotspot concept: Norman Myers, 1988.', hi: 'हॉटस्पॉट संकल्पना: नॉर्मन मायर्स, 1988।' },
      { en: 'Hotspot criteria: ≥1,500 endemic vascular plants + ≥70% habitat lost.', hi: 'हॉटस्पॉट मानदंड: ≥1,500 स्थानिक संवहनी पौधे + ≥70% आवास नष्ट।' },
      { en: '36 global hotspots; India has 4 (Himalaya, Indo-Burma, Western Ghats–Sri Lanka, Sundaland).', hi: 'विश्व में 36 हॉटस्पॉट; भारत में 4 (हिमालय, इंडो-बर्मा, पश्चिमी घाट–श्रीलंका, सुंडालैंड)।' },
      { en: 'Alpha, beta, gamma diversity — R.H. Whittaker.', hi: 'अल्फा, बीटा, गामा विविधता — आर.एच. व्हिटेकर।' },
      { en: 'Temperate grasslands: Prairies (N. America), Steppes (Eurasia), Pampas (Argentina), Veld (South Africa), Downs (Australia).', hi: 'शीतोष्ण घास के मैदान: प्रेयरी (उत्तर अमेरिका), स्टेपी (यूरेशिया), पम्पास (अर्जेंटीना), वेल्ड (दक्षिण अफ्रीका), डाउन्स (ऑस्ट्रेलिया)।' },
      { en: 'Taiga = largest forest biome by area (boreal coniferous).', hi: 'टैगा = क्षेत्रफल में सबसे बड़ा वन बायोम (उत्तरी शंकुधारी)।' },
      { en: 'Tropical rainforests have the highest species richness on land.', hi: 'स्थल पर सबसे अधिक जाति-समृद्धि उष्णकटिबंधीय वर्षावनों में है।' }
    ],
    example: {
      en: 'The Western Ghats are rich in endemic amphibians and plants; Silent Valley (Kerala) was saved from a dam project after a public movement and is now a national park.',
      hi: 'पश्चिमी घाट स्थानिक उभयचरों और पौधों में समृद्ध हैं; साइलेंट वैली (केरल) को जन आंदोलन के बाद एक बाँध परियोजना से बचाया गया और अब यह राष्ट्रीय उद्यान है।'
    },
    table: {
      title: 'Major biomes at a glance',
      head: ['Biome', 'Climate', 'Typical vegetation'],
      rows: [
        ['Tropical rainforest', 'Hot, rain all year', 'Tall evergreen, layered canopy'],
        ['Savanna', 'Hot, wet + dry season', 'Grass with scattered trees'],
        ['Hot desert', 'Very dry', 'Xerophytes, cacti, thorny scrub'],
        ['Temperate grassland', 'Warm summer, cold winter, low rain', 'Short/tall grasses'],
        ['Taiga', 'Long cold winter', 'Conifers — pine, spruce, fir'],
        ['Tundra', 'Very cold, permafrost', 'Mosses, lichens, dwarf shrubs']
      ]
    },
    trick: {
      en: 'India’s 4 hotspots = "HIWS": Himalaya, Indo-Burma, Western Ghats, Sundaland. Hotspot numbers "15-70": 1,500 plants, 70% lost.',
      hi: 'भारत के 4 हॉटस्पॉट = "HIWS": हिमालय, इंडो-बर्मा, पश्चिमी घाट, सुंडालैंड। हॉटस्पॉट संख्याएँ "15-70": 1,500 पौधे, 70% नष्ट।'
    },
    mindmap: {
      label: 'Biodiversity',
      children: [
        { label: 'Levels', children: [ { label: 'Genetic' }, { label: 'Species' }, { label: 'Ecosystem' } ] },
        { label: 'Hotspots', children: [ { label: 'Myers 1988' }, { label: '36 world, 4 India' } ] },
        { label: 'Conservation', children: [ { label: 'In-situ: NP, sanctuary, BR' }, { label: 'Ex-situ: zoo, seed bank' } ] },
        { label: 'Biomes', children: [ { label: 'Rainforest → Tundra' } ] }
      ]
    },
    asked: {
      en: 'Which is NOT a hotspot in India, hotspot criteria, match grasslands with continents, in-situ vs ex-situ examples, IUCN categories.',
      hi: 'भारत में कौन-सा हॉटस्पॉट नहीं है, हॉटस्पॉट मानदंड, घास के मैदानों का महाद्वीपों से सुमेलन, स्वस्थानिक बनाम बाह्य-स्थानिक उदाहरण, IUCN श्रेणियाँ।'
    },
    answer: {
      en: '<p><b>Intro:</b> Define biodiversity and its three levels.</p><p><b>1. Distribution:</b> latitudinal gradient (more species towards the tropics), biomes; draw a world map of hotspots.</p><p><b>2. Hotspots:</b> Myers’ concept, criteria, India’s four hotspots with features.</p><p><b>3. Threats:</b> habitat loss, invasive species, overexploitation, pollution, climate change (HIPPO idea).</p><p><b>4. Conservation:</b> in-situ and ex-situ; Biological Diversity Act 2002; CBD 1992; biosphere reserve zonation diagram.</p><p><b>Conclusion:</b> Biodiversity is the base of food, medicine and ecological services; community participation is key.</p>',
      hi: '<p><b>भूमिका:</b> जैव विविधता और उसके तीन स्तरों की परिभाषा दें।</p><p><b>1. वितरण:</b> अक्षांशीय प्रवणता (उष्ण कटिबंध की ओर अधिक जातियाँ), बायोम; हॉटस्पॉट का विश्व मानचित्र बनाएँ।</p><p><b>2. हॉटस्पॉट:</b> मायर्स की संकल्पना, मानदंड, भारत के चार हॉटस्पॉट और उनकी विशेषताएँ।</p><p><b>3. खतरे:</b> आवास-विनाश, आक्रामक जातियाँ, अति-दोहन, प्रदूषण, जलवायु परिवर्तन (HIPPO विचार)।</p><p><b>4. संरक्षण:</b> स्वस्थानिक और बाह्य-स्थानिक; जैव विविधता अधिनियम 2002; CBD 1992; जैवमंडल आरक्षित क्षेत्र का क्षेत्रीकरण आरेख।</p><p><b>निष्कर्ष:</b> जैव विविधता भोजन, औषधि और पारिस्थितिक सेवाओं का आधार है; सामुदायिक भागीदारी अनिवार्य है।</p>'
    }
  });

  T.push({
    id: 'g4-t4',
    title: { en: 'Environmental Hazards & Disaster Management', hi: 'पर्यावरणीय संकट एवं आपदा प्रबंधन' },
    concept: {
      en: '<p>A <b>hazard</b> is a possible threat (e.g., an earthquake-prone area). A <b>disaster</b> happens when a hazard hits people and causes large loss that the community cannot handle alone. <b>Risk = Hazard × Vulnerability</b> (reduced by capacity).</p><p><b>Types:</b> natural — geophysical (earthquake, volcano, tsunami, landslide), hydro-meteorological (cyclone, flood, drought, cloudburst, heat wave), biological (epidemics, locusts); human-made — industrial accidents, nuclear leaks, wars.</p><p><b>Disaster management cycle:</b> mitigation → preparedness → response → recovery (rehabilitation and reconstruction), then back to mitigation.</p><p><b>Global frameworks:</b> International Decade for Natural Disaster Reduction (1990s), Yokohama Strategy (1994), Hyogo Framework (2005–2015), <b>Sendai Framework (2015–2030)</b>.</p><p><b>India:</b> Disaster Management Act <b>2005</b> → NDMA (chaired by the Prime Minister), SDMA (Chief Minister), DDMA (District Collector), NDRF (special response force). India has seismic zones II–V; zone V is the most dangerous (NE India, Kashmir, Himachal, Uttarakhand parts, Rann of Kachchh, Andaman & Nicobar).</p><p>Big Indian disasters to remember: Bhopal gas tragedy 1984 (methyl isocyanate), Odisha super cyclone 1999, Gujarat (Bhuj) earthquake 2001, Indian Ocean tsunami 26 December 2004, Kedarnath floods 2013.</p>',
      hi: '<p><b>संकट (Hazard)</b> एक संभावित खतरा है (जैसे भूकंप-संभावित क्षेत्र)। <b>आपदा (Disaster)</b> तब होती है जब संकट लोगों पर पड़ता है और इतनी बड़ी हानि करता है कि समुदाय अकेले न संभाल सके। <b>जोखिम = संकट × सुभेद्यता (Vulnerability)</b> (क्षमता से घटता है)।</p><p><b>प्रकार:</b> प्राकृतिक — भूभौतिकीय (भूकंप, ज्वालामुखी, सुनामी, भूस्खलन), जल-मौसमी (चक्रवात, बाढ़, सूखा, बादल फटना, लू), जैविक (महामारी, टिड्डी); मानवजनित — औद्योगिक दुर्घटना, परमाणु रिसाव, युद्ध।</p><p><b>आपदा प्रबंधन चक्र:</b> न्यूनीकरण (Mitigation) → तैयारी (Preparedness) → प्रतिक्रिया (Response) → पुनर्प्राप्ति (Recovery — पुनर्वास और पुनर्निर्माण), फिर वापस न्यूनीकरण।</p><p><b>वैश्विक ढाँचे:</b> अंतरराष्ट्रीय प्राकृतिक आपदा न्यूनीकरण दशक (1990 का दशक), योकोहामा रणनीति (1994), ह्योगो ढाँचा (2005–2015), <b>सेंदाई ढाँचा (2015–2030)</b>।</p><p><b>भारत:</b> आपदा प्रबंधन अधिनियम <b>2005</b> → NDMA (अध्यक्ष प्रधानमंत्री), SDMA (मुख्यमंत्री), DDMA (ज़िलाधिकारी), NDRF (विशेष प्रतिक्रिया बल)। भारत में भूकंपीय क्षेत्र II–V हैं; क्षेत्र V सबसे खतरनाक है (पूर्वोत्तर भारत, कश्मीर, हिमाचल, उत्तराखंड के भाग, कच्छ का रण, अंडमान-निकोबार)।</p><p>याद रखने योग्य बड़ी भारतीय आपदाएँ: भोपाल गैस त्रासदी 1984 (मिथाइल आइसोसाइनेट), ओडिशा महाचक्रवात 1999, गुजरात (भुज) भूकंप 2001, हिंद महासागर सुनामी 26 दिसंबर 2004, केदारनाथ बाढ़ 2013।</p>'
    },
    keyPoints: [
      { en: 'Risk = Hazard × Vulnerability.', hi: 'जोखिम = संकट × सुभेद्यता।' },
      { en: 'Disaster Management Act, 2005; NDMA is headed by the Prime Minister.', hi: 'आपदा प्रबंधन अधिनियम, 2005; NDMA के अध्यक्ष प्रधानमंत्री हैं।' },
      { en: 'Sendai Framework for Disaster Risk Reduction: 2015–2030 (replaced Hyogo 2005–2015).', hi: 'आपदा जोखिम न्यूनीकरण हेतु सेंदाई ढाँचा: 2015–2030 (ह्योगो 2005–2015 के स्थान पर)।' },
      { en: 'Bhopal gas tragedy (1984) — methyl isocyanate (MIC) leak.', hi: 'भोपाल गैस त्रासदी (1984) — मिथाइल आइसोसाइनेट (MIC) रिसाव।' },
      { en: 'India: seismic zones II to V; zone V = very high damage risk.', hi: 'भारत: भूकंपीय क्षेत्र II से V; क्षेत्र V = अति उच्च क्षति जोखिम।' },
      { en: 'Order of the cycle: mitigation → preparedness → response → recovery.', hi: 'चक्र का क्रम: न्यूनीकरण → तैयारी → प्रतिक्रिया → पुनर्प्राप्ति।' },
      { en: 'Tropical cyclones are called hurricanes (Atlantic), typhoons (NW Pacific), willy-willies (old name, Australia).', hi: 'उष्णकटिबंधीय चक्रवात को हरिकेन (अटलांटिक), टाइफ़ून (उत्तर-पश्चिम प्रशांत), विली-विली (पुराना नाम, ऑस्ट्रेलिया) कहते हैं।' }
    ],
    example: {
      en: 'Cyclone Phailin (2013) in Odisha: early warning and evacuation of lakhs of people kept deaths very low, compared with about 10,000 deaths in the 1999 super cyclone — a clear win of preparedness.',
      hi: 'ओडिशा में चक्रवात फैलिन (2013): पूर्व चेतावनी और लाखों लोगों की निकासी से मौतें बहुत कम हुईं, जबकि 1999 के महाचक्रवात में लगभग 10,000 मौतें हुई थीं — यह तैयारी की स्पष्ट जीत है।'
    },
    table: {
      title: 'Disaster risk reduction frameworks — chronology',
      head: ['Framework', 'Year / period'],
      rows: [
        ['International Decade for Natural Disaster Reduction', '1990–1999'],
        ['Yokohama Strategy', '1994'],
        ['Hyogo Framework for Action', '2005–2015'],
        ['Disaster Management Act (India)', '2005'],
        ['Sendai Framework', '2015–2030']
      ]
    },
    trick: {
      en: '"Mama Prepares Rice Regularly" = Mitigation, Preparedness, Response, Recovery. Frameworks in order "Y-H-S" like "You Have Sense": Yokohama → Hyogo → Sendai (all Japanese cities).',
      hi: '"Mama Prepares Rice Regularly" = न्यूनीकरण, तैयारी, प्रतिक्रिया, पुनर्प्राप्ति। ढाँचों का क्रम "Y-H-S" = "You Have Sense": योकोहामा → ह्योगो → सेंदाई (सभी जापानी शहर)।'
    },
    mindmap: {
      label: 'Hazards & Disasters',
      children: [
        { label: 'Types', children: [ { label: 'Geophysical' }, { label: 'Hydro-meteorological' }, { label: 'Human-made' } ] },
        { label: 'DM cycle', children: [ { label: 'Mitigation → Preparedness' }, { label: 'Response → Recovery' } ] },
        { label: 'Frameworks', children: [ { label: 'Hyogo 2005–15' }, { label: 'Sendai 2015–30' } ] },
        { label: 'India', children: [ { label: 'DM Act 2005, NDMA' }, { label: 'Seismic zones II–V' } ] }
      ]
    },
    asked: {
      en: 'Chronology of frameworks, NDMA chairperson, correct order of the disaster management cycle, match disasters with year/cause, and "hazard vs disaster" statements.',
      hi: 'ढाँचों का कालक्रम, NDMA के अध्यक्ष, आपदा प्रबंधन चक्र का सही क्रम, आपदाओं का वर्ष/कारण से सुमेलन, और "संकट बनाम आपदा" कथन।'
    },
    answer: {
      en: '<p><b>Intro:</b> Distinguish hazard, vulnerability, risk and disaster.</p><p><b>1. Classification:</b> natural vs human-made with examples.</p><p><b>2. India’s vulnerability profile:</b> earthquakes (zones), floods (Ganga–Brahmaputra), cyclones (east coast), droughts (Rajasthan, Deccan), landslides (Himalaya, Western Ghats); draw a multi-hazard map of India.</p><p><b>3. Disaster management cycle:</b> draw the cycle; explain each phase.</p><p><b>4. Institutional framework:</b> DM Act 2005, NDMA/SDMA/DDMA, NDRF; Sendai Framework targets.</p><p><b>5. Case study:</b> e.g., Phailin 2013 or Kedarnath 2013.</p><p><b>Conclusion:</b> Shift from relief-centred to risk-reduction approach; community-based disaster management.</p>',
      hi: '<p><b>भूमिका:</b> संकट, सुभेद्यता, जोखिम और आपदा में अंतर बताएँ।</p><p><b>1. वर्गीकरण:</b> प्राकृतिक बनाम मानवजनित, उदाहरण सहित।</p><p><b>2. भारत की सुभेद्यता:</b> भूकंप (क्षेत्र), बाढ़ (गंगा–ब्रह्मपुत्र), चक्रवात (पूर्वी तट), सूखा (राजस्थान, दक्कन), भूस्खलन (हिमालय, पश्चिमी घाट); भारत का बहु-संकट मानचित्र बनाएँ।</p><p><b>3. आपदा प्रबंधन चक्र:</b> चक्र बनाएँ; प्रत्येक चरण समझाएँ।</p><p><b>4. संस्थागत ढाँचा:</b> DM अधिनियम 2005, NDMA/SDMA/DDMA, NDRF; सेंदाई ढाँचे के लक्ष्य।</p><p><b>5. केस अध्ययन:</b> जैसे फैलिन 2013 या केदारनाथ 2013।</p><p><b>निष्कर्ष:</b> राहत-केंद्रित से जोखिम-न्यूनीकरण दृष्टिकोण की ओर बदलाव; समुदाय-आधारित आपदा प्रबंधन।</p>'
    }
  });

  T.push({
    id: 'g4-t5',
    title: { en: 'Pollution & Global Environmental Problems', hi: 'प्रदूषण एवं वैश्विक पर्यावरणीय समस्याएँ' },
    concept: {
      en: '<p><b>Pollution</b> is the addition of harmful substances or energy to air, water, soil or surroundings faster than nature can clean them.</p><p><b>Air:</b> primary pollutants come straight from sources (SO₂, CO, NOx, particulates); secondary pollutants form in the air (ground-level ozone, PAN, sulphuric acid). <b>Classical (London) smog</b> = smoke + fog + SO₂, cold and wet (London 1952). <b>Photochemical (Los Angeles) smog</b> = NOx + hydrocarbons + sunlight → ozone, PAN. <b>Acid rain</b>: rain with pH below 5.6, caused by SO₂ and NOx.</p><p><b>Water:</b> <b>BOD</b> (biological oxygen demand) — the higher the BOD, the more polluted the water. Eutrophication from fertiliser run-off. Diseases: <b>Minamata</b> (mercury, Japan), <b>Itai-itai</b> (cadmium, Japan), <b>blue baby syndrome</b> (nitrate), fluorosis (fluoride), arsenic poisoning (groundwater of West Bengal/Bangladesh).</p><p><b>Noise</b> is measured in decibels (dB).</p><p><b>Global problems:</b><br>• <b>Greenhouse effect & global warming</b> — CO₂, methane, nitrous oxide, CFCs, water vapour trap long-wave radiation.<br>• <b>Ozone depletion</b> — CFCs and halons release chlorine/bromine that destroy stratospheric ozone; ozone hole over Antarctica reported in 1985; ozone is measured in <b>Dobson Units</b>.<br>• Desertification, deforestation, loss of biodiversity.</p>',
      hi: '<p><b>प्रदूषण</b> वायु, जल, मिट्टी या परिवेश में हानिकारक पदार्थों या ऊर्जा का इतनी तेज़ी से मिलना है कि प्रकृति उन्हें साफ़ न कर सके।</p><p><b>वायु:</b> प्राथमिक प्रदूषक सीधे स्रोत से आते हैं (SO₂, CO, NOx, कणिकीय पदार्थ); द्वितीयक प्रदूषक वायु में बनते हैं (भू-स्तरीय ओज़ोन, PAN, सल्फ्यूरिक अम्ल)। <b>पारंपरिक (लंदन) धूम-कोहरा (Smog)</b> = धुआँ + कोहरा + SO₂, ठंडा और नम (लंदन 1952)। <b>प्रकाश-रासायनिक (लॉस एंजिल्स) धूम-कोहरा</b> = NOx + हाइड्रोकार्बन + धूप → ओज़ोन, PAN। <b>अम्ल वर्षा</b>: pH 5.6 से कम वाली वर्षा, SO₂ और NOx के कारण।</p><p><b>जल:</b> <b>BOD</b> (जैविक ऑक्सीजन माँग) — BOD जितना अधिक, जल उतना अधिक प्रदूषित। उर्वरक बहाव से सुपोषण। रोग: <b>मिनामाटा</b> (पारा, जापान), <b>इटाई-इटाई</b> (कैडमियम, जापान), <b>ब्लू बेबी सिंड्रोम</b> (नाइट्रेट), फ्लोरोसिस (फ्लोराइड), आर्सेनिक विषाक्तता (पश्चिम बंगाल/बांग्लादेश का भूजल)।</p><p><b>ध्वनि</b> डेसिबल (dB) में मापी जाती है।</p><p><b>वैश्विक समस्याएँ:</b><br>• <b>हरितगृह प्रभाव और वैश्विक तापन</b> — CO₂, मीथेन, नाइट्रस ऑक्साइड, CFC, जलवाष्प दीर्घ-तरंगी विकिरण को रोकते हैं।<br>• <b>ओज़ोन क्षरण</b> — CFC और हैलोन क्लोरीन/ब्रोमीन छोड़ते हैं जो समतापमंडलीय ओज़ोन नष्ट करते हैं; अंटार्कटिका के ऊपर ओज़ोन छिद्र 1985 में बताया गया; ओज़ोन <b>डॉबसन इकाई (Dobson Unit)</b> में मापी जाती है।<br>• मरुस्थलीकरण, वनोन्मूलन, जैव विविधता ह्रास।</p>'
    },
    keyPoints: [
      { en: 'Minamata disease = mercury; Itai-itai = cadmium.', hi: 'मिनामाटा रोग = पारा; इटाई-इटाई = कैडमियम।' },
      { en: 'Blue baby syndrome = excess nitrate in drinking water.', hi: 'ब्लू बेबी सिंड्रोम = पेयजल में अधिक नाइट्रेट।' },
      { en: 'Acid rain: pH < 5.6; caused by SO₂ and NOx.', hi: 'अम्ल वर्षा: pH < 5.6; SO₂ और NOx से।' },
      { en: 'High BOD = more organic pollution, less oxygen for fish.', hi: 'उच्च BOD = अधिक जैविक प्रदूषण, मछलियों के लिए कम ऑक्सीजन।' },
      { en: 'Ground-level ozone is a secondary pollutant; stratospheric ozone is protective.', hi: 'भू-स्तरीय ओज़ोन द्वितीयक प्रदूषक है; समतापमंडलीय ओज़ोन रक्षक है।' },
      { en: 'Ozone thickness unit: Dobson Unit (DU).', hi: 'ओज़ोन मोटाई की इकाई: डॉबसन इकाई (DU)।' },
      { en: 'Main ozone-depleting substances: CFCs, halons, carbon tetrachloride.', hi: 'मुख्य ओज़ोन-क्षयकारी पदार्थ: CFC, हैलोन, कार्बन टेट्राक्लोराइड।' }
    ],
    example: {
      en: 'Delhi’s winter smog is worsened by temperature inversion, vehicle emissions and stubble burning in Punjab–Haryana; the Taj Mahal’s marble is threatened by acid rain-type pollution (“marble cancer”) from nearby industries.',
      hi: 'दिल्ली का सर्दियों का धूम-कोहरा तापमान व्युत्क्रमण, वाहन उत्सर्जन और पंजाब–हरियाणा में पराली जलाने से बढ़ता है; ताजमहल का संगमरमर आसपास के उद्योगों के अम्लीय प्रदूषण ("मार्बल कैंसर") से खतरे में है।'
    },
    table: {
      title: 'Pollutant — disease / effect',
      head: ['Pollutant', 'Disease / effect', 'Known case'],
      rows: [
        ['Mercury', 'Minamata disease', 'Minamata Bay, Japan (1950s)'],
        ['Cadmium', 'Itai-itai (bone pain)', 'Japan'],
        ['Nitrate', 'Blue baby syndrome (methaemoglobinaemia)', 'Fertiliser-rich groundwater'],
        ['Fluoride', 'Fluorosis', 'Rajasthan, Andhra Pradesh'],
        ['Arsenic', 'Arsenicosis, skin lesions', 'West Bengal, Bangladesh'],
        ['SO₂ + NOx', 'Acid rain', 'Scandinavia, NE USA']
      ]
    },
    trick: {
      en: '"Mercury Minamata — M-M; Cadmium Itai — say it hurts (itai = ouch in Japanese)." "Nitrate turns baby blue."',
      hi: '"पारा मिनामाटा — M-M; कैडमियम इटाई — इटाई का जापानी में अर्थ है ‘दर्द’ (हड्डियों में दर्द)।" "नाइट्रेट बच्चे को नीला कर देता है।"'
    },
    mindmap: {
      label: 'Pollution',
      children: [
        { label: 'Air', children: [ { label: 'London vs photochemical smog' }, { label: 'Acid rain pH < 5.6' } ] },
        { label: 'Water', children: [ { label: 'BOD' }, { label: 'Minamata, Itai-itai' } ] },
        { label: 'Global', children: [ { label: 'Global warming — GHGs' }, { label: 'Ozone hole — CFCs, DU' } ] }
      ]
    },
    asked: {
      en: 'Match pollutant–disease, primary vs secondary pollutant, assertion–reason on BOD or smog, and unit of ozone measurement.',
      hi: 'प्रदूषक–रोग सुमेलन, प्राथमिक बनाम द्वितीयक प्रदूषक, BOD या धूम-कोहरे पर अभिकथन–कारण, और ओज़ोन मापन की इकाई।'
    },
    answer: {
      en: '<p><b>Intro:</b> Define pollution and pollutant (primary/secondary).</p><p><b>1. Air pollution:</b> sources, smog types, acid rain; Indian cities (AQI).</p><p><b>2. Water pollution:</b> BOD, eutrophication, heavy metals; Ganga as a case (Namami Gange).</p><p><b>3. Soil and noise pollution:</b> pesticides, solid waste, decibel levels.</p><p><b>4. Global issues:</b> greenhouse effect (draw energy-balance sketch), ozone depletion and the Montreal Protocol.</p><p><b>5. Control:</b> laws (Water Act 1974, Air Act 1981, EPA 1986), CPCB, technology, awareness.</p><p><b>Conclusion:</b> Prevention at source and “polluter pays” principle.</p>',
      hi: '<p><b>भूमिका:</b> प्रदूषण और प्रदूषक (प्राथमिक/द्वितीयक) की परिभाषा।</p><p><b>1. वायु प्रदूषण:</b> स्रोत, धूम-कोहरे के प्रकार, अम्ल वर्षा; भारतीय नगर (AQI)।</p><p><b>2. जल प्रदूषण:</b> BOD, सुपोषण, भारी धातुएँ; गंगा केस अध्ययन (नमामि गंगे)।</p><p><b>3. मृदा और ध्वनि प्रदूषण:</b> कीटनाशक, ठोस अपशिष्ट, डेसिबल स्तर।</p><p><b>4. वैश्विक मुद्दे:</b> हरितगृह प्रभाव (ऊर्जा-संतुलन चित्र बनाएँ), ओज़ोन क्षरण और मॉन्ट्रियल प्रोटोकॉल।</p><p><b>5. नियंत्रण:</b> कानून (जल अधिनियम 1974, वायु अधिनियम 1981, EPA 1986), CPCB, तकनीक, जागरूकता।</p><p><b>निष्कर्ष:</b> स्रोत पर रोकथाम और "प्रदूषक भुगतान करे" सिद्धांत।</p>'
    }
  });

  T.push({
    id: 'g4-t6',
    title: { en: 'International Environmental Conventions & Summits', hi: 'अंतरराष्ट्रीय पर्यावरण अभिसमय एवं शिखर सम्मेलन' },
    concept: {
      en: '<p>Countries sign <b>conventions</b> (framework agreements) and <b>protocols</b> (detailed, often binding rules under a convention).</p><ul><li><b>Ramsar Convention, 1971</b> (Ramsar, Iran) — wetlands of international importance; World Wetlands Day 2 February.</li><li><b>Stockholm Conference, 1972</b> — UN Conference on the Human Environment; 5 June = World Environment Day; <b>UNEP</b> created (HQ Nairobi).</li><li><b>CITES, 1973</b> (Washington) — trade in endangered species.</li><li><b>Bonn Convention (CMS), 1979</b> — migratory species.</li><li><b>Vienna Convention, 1985</b> → <b>Montreal Protocol, 1987</b> — phase-out of ozone-depleting substances; <b>Kigali Amendment, 2016</b> — HFCs.</li><li><b>Brundtland Report, 1987</b> “Our Common Future” — defined sustainable development.</li><li><b>Basel Convention, 1989</b> — movement of hazardous wastes.</li><li><b>Rio Earth Summit (UNCED), 1992</b> — Agenda 21, Rio Declaration, Forest Principles, and opened for signature <b>UNFCCC</b> and <b>CBD</b>. (UNCCD on desertification followed in 1994.)</li><li><b>Kyoto Protocol, 1997</b> (under UNFCCC) — binding emission cuts for developed (Annex I) countries; in force 2005; market tools: Clean Development Mechanism, Joint Implementation, Emissions Trading.</li><li><b>Cartagena Protocol (2000)</b> on biosafety (GMOs) and <b>Nagoya Protocol (2010)</b> on access and benefit-sharing — both under CBD.</li><li><b>Johannesburg 2002</b> (Rio+10, WSSD); <b>Rio+20, 2012</b> “The Future We Want” → started the SDG process.</li><li><b>Paris Agreement, 2015 (COP-21)</b> — keep warming well below 2°C and try for 1.5°C; countries set their own targets (<b>NDCs</b>); in force 2016.</li><li><b>SDGs (2015)</b> — 17 goals, 169 targets, Agenda 2030 (replaced the 8 MDGs of 2000).</li></ul>',
      hi: '<p>देश <b>अभिसमय (Convention)</b> (ढाँचागत समझौते) और <b>प्रोटोकॉल</b> (किसी अभिसमय के अंतर्गत विस्तृत, प्रायः बाध्यकारी नियम) पर हस्ताक्षर करते हैं।</p><ul><li><b>रामसर अभिसमय, 1971</b> (रामसर, ईरान) — अंतरराष्ट्रीय महत्व की आर्द्रभूमियाँ; विश्व आर्द्रभूमि दिवस 2 फरवरी।</li><li><b>स्टॉकहोम सम्मेलन, 1972</b> — मानव पर्यावरण पर संयुक्त राष्ट्र सम्मेलन; 5 जून = विश्व पर्यावरण दिवस; <b>UNEP</b> की स्थापना (मुख्यालय नैरोबी)।</li><li><b>CITES, 1973</b> (वॉशिंगटन) — संकटग्रस्त जातियों का व्यापार।</li><li><b>बॉन अभिसमय (CMS), 1979</b> — प्रवासी जातियाँ।</li><li><b>वियना अभिसमय, 1985</b> → <b>मॉन्ट्रियल प्रोटोकॉल, 1987</b> — ओज़ोन-क्षयकारी पदार्थों का चरणबद्ध उन्मूलन; <b>किगाली संशोधन, 2016</b> — HFC।</li><li><b>ब्रंटलैंड रिपोर्ट, 1987</b> "हमारा साझा भविष्य (Our Common Future)" — सतत विकास की परिभाषा।</li><li><b>बेसल अभिसमय, 1989</b> — खतरनाक अपशिष्टों का सीमापार परिवहन।</li><li><b>रियो पृथ्वी शिखर सम्मेलन (UNCED), 1992</b> — एजेंडा 21, रियो घोषणा, वन सिद्धांत, तथा <b>UNFCCC</b> और <b>CBD</b> हस्ताक्षर हेतु खुले। (मरुस्थलीकरण पर UNCCD 1994 में आया।)</li><li><b>क्योटो प्रोटोकॉल, 1997</b> (UNFCCC के अंतर्गत) — विकसित (Annex I) देशों के लिए बाध्यकारी उत्सर्जन कटौती; 2005 में लागू; बाज़ार उपकरण: स्वच्छ विकास तंत्र (CDM), संयुक्त कार्यान्वयन, उत्सर्जन व्यापार।</li><li><b>कार्टाजेना प्रोटोकॉल (2000)</b> जैव-सुरक्षा (GMO) पर और <b>नागोया प्रोटोकॉल (2010)</b> पहुँच एवं लाभ-साझेदारी पर — दोनों CBD के अंतर्गत।</li><li><b>जोहान्सबर्ग 2002</b> (रियो+10, WSSD); <b>रियो+20, 2012</b> "द फ्यूचर वी वॉन्ट" → SDG प्रक्रिया शुरू।</li><li><b>पेरिस समझौता, 2015 (COP-21)</b> — तापन को 2°C से काफ़ी नीचे रखना और 1.5°C का प्रयास; देश अपने लक्ष्य स्वयं तय करते हैं (<b>NDC</b>); 2016 में लागू।</li><li><b>SDG (2015)</b> — 17 लक्ष्य, 169 उप-लक्ष्य, एजेंडा 2030 (2000 के 8 MDG के स्थान पर)।</li></ul>'
    },
    keyPoints: [
      { en: 'Ramsar 1971 (Iran) — wetlands; oldest of the major modern environmental treaties.', hi: 'रामसर 1971 (ईरान) — आर्द्रभूमि; प्रमुख आधुनिक पर्यावरण संधियों में सबसे पुरानी।' },
      { en: 'Stockholm 1972 → UNEP (Nairobi) and World Environment Day (5 June).', hi: 'स्टॉकहोम 1972 → UNEP (नैरोबी) और विश्व पर्यावरण दिवस (5 जून)।' },
      { en: 'Montreal Protocol 1987 = ozone; Kigali Amendment 2016 = HFCs.', hi: 'मॉन्ट्रियल प्रोटोकॉल 1987 = ओज़ोन; किगाली संशोधन 2016 = HFC।' },
      { en: 'Rio 1992 gave UNFCCC, CBD, Agenda 21, Rio Declaration, Forest Principles.', hi: 'रियो 1992 से UNFCCC, CBD, एजेंडा 21, रियो घोषणा, वन सिद्धांत।' },
      { en: 'Kyoto Protocol 1997, in force 2005; CDM is its mechanism.', hi: 'क्योटो प्रोटोकॉल 1997, 2005 में लागू; CDM इसका तंत्र है।' },
      { en: 'Paris Agreement 2015 (COP-21): well below 2°C, aim 1.5°C, NDCs.', hi: 'पेरिस समझौता 2015 (COP-21): 2°C से काफ़ी नीचे, लक्ष्य 1.5°C, NDC।' },
      { en: 'Cartagena (biosafety) and Nagoya (benefit-sharing) are protocols of CBD.', hi: 'कार्टाजेना (जैव-सुरक्षा) और नागोया (लाभ-साझेदारी) CBD के प्रोटोकॉल हैं।' },
      { en: 'SDGs: 17 goals, 169 targets; MDGs: 8 goals.', hi: 'SDG: 17 लक्ष्य, 169 उप-लक्ष्य; MDG: 8 लक्ष्य।' }
    ],
    example: {
      en: 'Chilika Lake (Odisha) and Keoladeo (Rajasthan) were among India’s first Ramsar sites (1981). India announced at COP-26 (Glasgow, 2021) a net-zero target for 2070.',
      hi: 'चिल्का झील (ओडिशा) और केवलादेव (राजस्थान) भारत के पहले रामसर स्थलों (1981) में थे। भारत ने COP-26 (ग्लासगो, 2021) में 2070 तक नेट-ज़ीरो का लक्ष्य घोषित किया।'
    },
    table: {
      title: 'Convention — year — place — subject',
      head: ['Agreement', 'Year', 'Place', 'Subject'],
      rows: [
        ['Ramsar Convention', '1971', 'Ramsar, Iran', 'Wetlands'],
        ['UN Conf. on Human Environment', '1972', 'Stockholm', 'Environment; UNEP born'],
        ['CITES', '1973', 'Washington DC', 'Trade in endangered species'],
        ['CMS (Bonn)', '1979', 'Bonn', 'Migratory species'],
        ['Vienna Convention', '1985', 'Vienna', 'Ozone layer (framework)'],
        ['Montreal Protocol', '1987', 'Montreal', 'Ozone-depleting substances'],
        ['Basel Convention', '1989', 'Basel', 'Hazardous waste'],
        ['UNCED (Earth Summit)', '1992', 'Rio de Janeiro', 'UNFCCC, CBD, Agenda 21'],
        ['Kyoto Protocol', '1997', 'Kyoto', 'GHG emission cuts'],
        ['Cartagena Protocol', '2000', '(adopted at Montreal)', 'Biosafety / GMOs'],
        ['Nagoya Protocol', '2010', 'Nagoya', 'Access & benefit-sharing'],
        ['Paris Agreement', '2015', 'Paris (COP-21)', 'Climate — 1.5/2°C'],
        ['Kigali Amendment', '2016', 'Kigali', 'HFC phase-down']
      ]
    },
    trick: {
      en: 'Chronology chant: "Rams Stock Cites, Bonn Vienna Montreal, Basel Rio Kyoto, Paris" (1971, 72, 73, 79, 85, 87, 89, 92, 97, 2015). "Oz goes to Montreal" (ozone). "Bio goes to Cartagena and Nagoya" (CBD protocols).',
      hi: 'कालक्रम मंत्र: "Rams Stock Cites, Bonn Vienna Montreal, Basel Rio Kyoto, Paris" (1971, 72, 73, 79, 85, 87, 89, 92, 97, 2015)। "ओज़ोन मॉन्ट्रियल जाती है"। "बायो (जैव) कार्टाजेना और नागोया जाती है" (CBD के प्रोटोकॉल)।'
    },
    mindmap: {
      label: 'Conventions',
      children: [
        { label: 'Biodiversity', children: [ { label: 'Ramsar 1971' }, { label: 'CITES 1973, CMS 1979' }, { label: 'CBD 1992 → Cartagena, Nagoya' } ] },
        { label: 'Ozone', children: [ { label: 'Vienna 1985' }, { label: 'Montreal 1987 → Kigali 2016' } ] },
        { label: 'Climate', children: [ { label: 'UNFCCC 1992' }, { label: 'Kyoto 1997' }, { label: 'Paris 2015' } ] },
        { label: 'Summits', children: [ { label: 'Stockholm 1972' }, { label: 'Rio 1992, Rio+20 2012' } ] }
      ]
    },
    asked: {
      en: 'The single most asked area of this unit: chronology of conventions, match convention–subject/place, "which was NOT an outcome of Rio 1992", and Kyoto/Paris statement questions.',
      hi: 'इस इकाई का सबसे अधिक पूछा जाने वाला भाग: अभिसमयों का कालक्रम, अभिसमय–विषय/स्थान सुमेलन, "रियो 1992 का परिणाम कौन-सा नहीं था", और क्योटो/पेरिस पर कथन प्रश्न।'
    },
    answer: {
      en: '<p><b>Intro:</b> Environmental problems cross borders, so they need global cooperation.</p><p><b>1. Early phase:</b> Ramsar 1971, Stockholm 1972 (UNEP), CITES.</p><p><b>2. Ozone regime:</b> Vienna 1985, Montreal 1987 — the most successful treaty; Kigali 2016.</p><p><b>3. Rio and after:</b> UNCED 1992 outputs; CBD and its protocols.</p><p><b>4. Climate regime:</b> UNFCCC → Kyoto (top-down, binding for Annex I) → Paris (bottom-up NDCs); principle of common but differentiated responsibilities.</p><p><b>5. India’s role:</b> ISA (International Solar Alliance), NAPCC, net-zero 2070.</p><p>Use a timeline diagram.</p><p><b>Conclusion:</b> Success depends on finance, technology transfer and equity between North and South.</p>',
      hi: '<p><b>भूमिका:</b> पर्यावरणीय समस्याएँ सीमाओं को पार करती हैं, इसलिए वैश्विक सहयोग चाहिए।</p><p><b>1. प्रारंभिक चरण:</b> रामसर 1971, स्टॉकहोम 1972 (UNEP), CITES।</p><p><b>2. ओज़ोन व्यवस्था:</b> वियना 1985, मॉन्ट्रियल 1987 — सबसे सफल संधि; किगाली 2016।</p><p><b>3. रियो और उसके बाद:</b> UNCED 1992 के परिणाम; CBD और उसके प्रोटोकॉल।</p><p><b>4. जलवायु व्यवस्था:</b> UNFCCC → क्योटो (ऊपर से नीचे, Annex I हेतु बाध्यकारी) → पेरिस (नीचे से ऊपर NDC); साझा किंतु विभेदित उत्तरदायित्व का सिद्धांत।</p><p><b>5. भारत की भूमिका:</b> ISA (अंतरराष्ट्रीय सौर गठबंधन), NAPCC, नेट-ज़ीरो 2070।</p><p>समय-रेखा आरेख बनाएँ।</p><p><b>निष्कर्ष:</b> सफलता वित्त, प्रौद्योगिकी हस्तांतरण तथा उत्तर–दक्षिण के बीच समता पर निर्भर है।</p>'
    }
  });

  T.push({
    id: 'g4-t7',
    title: { en: 'Indian Environmental Policy, EIA & Sustainable Development', hi: 'भारतीय पर्यावरण नीति, EIA एवं सतत विकास' },
    concept: {
      en: '<p><b>Indian laws (in order):</b> Wildlife (Protection) Act <b>1972</b> → Water (Prevention and Control of Pollution) Act <b>1974</b> → Forest (Conservation) Act <b>1980</b> → Air (Prevention and Control of Pollution) Act <b>1981</b> → Environment (Protection) Act <b>1986</b> (an umbrella law passed after the Bhopal tragedy) → Biological Diversity Act <b>2002</b> → National Green Tribunal Act <b>2010</b>. The 42nd Amendment (1976) added Article 48A (state shall protect the environment) and Article 51A(g) (citizen’s duty).</p><p><b>Programmes:</b> Project Tiger 1973, Project Elephant 1992, National Action Plan on Climate Change (NAPCC) 2008 with 8 national missions (e.g., National Solar Mission).</p><p><b>People’s movements:</b> Chipko (1973, Chamoli, Uttarakhand — Chandi Prasad Bhatt, Sunderlal Bahuguna, Gaura Devi), Appiko (1983, Karnataka), Silent Valley (Kerala), Narmada Bachao Andolan (Medha Patkar).</p><p><b>EIA (Environmental Impact Assessment):</b> a study of the likely effects of a project before approval. In India, first EIA notification under EPA 1986 came in <b>1994</b>; revised in <b>2006</b> (Category A projects cleared by the Centre, Category B by State-level authority). Steps: <b>screening → scoping → baseline data → impact prediction → mitigation plan → public hearing → EIA report → decision → monitoring</b>.</p><p><b>Sustainable development:</b> Brundtland (1987): “development that meets the needs of the present without compromising the ability of future generations to meet their own needs.” Related ideas: carrying capacity, ecological footprint (Wackernagel & Rees), <b>Limits to Growth (1972, Club of Rome)</b>, <b>Silent Spring (1962, Rachel Carson)</b>, <b>Tragedy of the Commons (1968, Garrett Hardin)</b>.</p>',
      hi: '<p><b>भारतीय कानून (क्रम से):</b> वन्यजीव (संरक्षण) अधिनियम <b>1972</b> → जल (प्रदूषण निवारण और नियंत्रण) अधिनियम <b>1974</b> → वन (संरक्षण) अधिनियम <b>1980</b> → वायु (प्रदूषण निवारण और नियंत्रण) अधिनियम <b>1981</b> → पर्यावरण (संरक्षण) अधिनियम <b>1986</b> (भोपाल त्रासदी के बाद बना छत्र कानून) → जैव विविधता अधिनियम <b>2002</b> → राष्ट्रीय हरित अधिकरण (NGT) अधिनियम <b>2010</b>। 42वें संशोधन (1976) ने अनुच्छेद 48A (राज्य पर्यावरण की रक्षा करेगा) और अनुच्छेद 51A(g) (नागरिक का कर्तव्य) जोड़े।</p><p><b>कार्यक्रम:</b> प्रोजेक्ट टाइगर 1973, प्रोजेक्ट एलीफेंट 1992, जलवायु परिवर्तन पर राष्ट्रीय कार्य योजना (NAPCC) 2008 — 8 राष्ट्रीय मिशन (जैसे राष्ट्रीय सौर मिशन)।</p><p><b>जन आंदोलन:</b> चिपको (1973, चमोली, उत्तराखंड — चंडी प्रसाद भट्ट, सुंदरलाल बहुगुणा, गौरा देवी), अप्पिको (1983, कर्नाटक), साइलेंट वैली (केरल), नर्मदा बचाओ आंदोलन (मेधा पाटकर)।</p><p><b>EIA (पर्यावरणीय प्रभाव आकलन):</b> किसी परियोजना की स्वीकृति से पहले उसके संभावित प्रभावों का अध्ययन। भारत में EPA 1986 के अंतर्गत पहली EIA अधिसूचना <b>1994</b> में आई; <b>2006</b> में संशोधित (श्रेणी A परियोजनाएँ केंद्र द्वारा, श्रेणी B राज्य स्तरीय प्राधिकरण द्वारा)। चरण: <b>स्क्रीनिंग → स्कोपिंग → आधारभूत आँकड़े → प्रभाव पूर्वानुमान → न्यूनीकरण योजना → जन सुनवाई → EIA रिपोर्ट → निर्णय → निगरानी</b>।</p><p><b>सतत विकास (Sustainable development):</b> ब्रंटलैंड (1987): "ऐसा विकास जो भावी पीढ़ियों की अपनी आवश्यकताएँ पूरी करने की क्षमता से समझौता किए बिना वर्तमान की आवश्यकताएँ पूरी करे।" संबंधित विचार: वहन क्षमता, पारिस्थितिक पदचिह्न (वैकरनागेल और रीस), <b>लिमिट्स टू ग्रोथ (1972, क्लब ऑफ़ रोम)</b>, <b>साइलेंट स्प्रिंग (1962, रेचल कार्सन)</b>, <b>ट्रेजेडी ऑफ़ द कॉमन्स (1968, गैरेट हार्डिन)</b>।</p>'
    },
    keyPoints: [
      { en: 'Environment (Protection) Act 1986 = umbrella Act, passed after Bhopal (1984).', hi: 'पर्यावरण (संरक्षण) अधिनियम 1986 = छत्र अधिनियम, भोपाल (1984) के बाद।' },
      { en: 'Order of Acts: Wildlife 1972 → Water 1974 → Forest 1980 → Air 1981 → EPA 1986 → Biodiversity 2002 → NGT 2010.', hi: 'अधिनियमों का क्रम: वन्यजीव 1972 → जल 1974 → वन 1980 → वायु 1981 → EPA 1986 → जैव विविधता 2002 → NGT 2010।' },
      { en: 'EIA notification 1994, revised 2006; screening is the first step, monitoring the last.', hi: 'EIA अधिसूचना 1994, 2006 में संशोधित; स्क्रीनिंग पहला चरण, निगरानी अंतिम।' },
      { en: 'Article 48A and 51A(g) added by the 42nd Amendment, 1976.', hi: 'अनुच्छेद 48A और 51A(g) — 42वाँ संशोधन, 1976।' },
      { en: 'Chipko movement began in 1973 in Chamoli (Uttarakhand).', hi: 'चिपको आंदोलन 1973 में चमोली (उत्तराखंड) से शुरू हुआ।' },
      { en: 'NAPCC (2008) has 8 missions.', hi: 'NAPCC (2008) में 8 मिशन हैं।' },
      { en: 'Brundtland Report (1987) “Our Common Future” defined sustainable development.', hi: 'ब्रंटलैंड रिपोर्ट (1987) "Our Common Future" ने सतत विकास परिभाषित किया।' }
    ],
    example: {
      en: 'Before a big dam or highway is approved, an EIA report is made and a public hearing is held in the affected district, so villagers can raise objections — this is how people’s voice enters environmental decisions.',
      hi: 'किसी बड़े बाँध या राजमार्ग की स्वीकृति से पहले EIA रिपोर्ट बनती है और प्रभावित ज़िले में जन सुनवाई होती है, ताकि ग्रामीण आपत्ति उठा सकें — इसी तरह जनता की आवाज़ पर्यावरणीय निर्णयों में आती है।'
    },
    table: {
      title: 'Key environment books / ideas',
      head: ['Work / idea', 'Author', 'Year'],
      rows: [
        ['Silent Spring (pesticides, DDT)', 'Rachel Carson', '1962'],
        ['The Tragedy of the Commons', 'Garrett Hardin', '1968'],
        ['The Limits to Growth', 'Meadows et al. (Club of Rome)', '1972'],
        ['Our Common Future (Brundtland Report)', 'World Commission on Environment and Development', '1987'],
        ['Ecological footprint', 'Wackernagel & Rees', '1990s']
      ]
    },
    trick: {
      en: 'Acts in order — "Wild Water Flows And Erodes Big Ground": Wildlife 72, Water 74, Forest 80, Air 81, EPA 86, Biodiversity 2002, Green Tribunal 2010. EIA steps — "See Some Big Ideas, Make People Report Decisions Monthly".',
      hi: 'अधिनियम क्रम — "Wild Water Flows And Erodes Big Ground": वन्यजीव 72, जल 74, वन 80, वायु 81, EPA 86, जैव विविधता 2002, ग्रीन ट्रिब्यूनल 2010। EIA चरण — "See Some Big Ideas, Make People Report Decisions Monthly" (Screening, Scoping, Baseline, Impact, Mitigation, Public hearing, Report, Decision, Monitoring)।'
    },
    mindmap: {
      label: 'India & SD',
      children: [
        { label: 'Acts', children: [ { label: 'WPA 1972, Water 1974' }, { label: 'Air 1981, EPA 1986' }, { label: 'BDA 2002, NGT 2010' } ] },
        { label: 'EIA', children: [ { label: '1994 → 2006' }, { label: 'Screening → Monitoring' } ] },
        { label: 'Movements', children: [ { label: 'Chipko 1973' }, { label: 'Appiko, NBA' } ] },
        { label: 'SD', children: [ { label: 'Brundtland 1987' }, { label: 'Limits to Growth 1972' } ] }
      ]
    },
    asked: {
      en: 'Chronology of Indian Acts, correct sequence of EIA steps, match book–author, and the Brundtland definition.',
      hi: 'भारतीय अधिनियमों का कालक्रम, EIA चरणों का सही क्रम, पुस्तक–लेखक सुमेलन, और ब्रंटलैंड परिभाषा।'
    },
    answer: {
      en: '<p><b>Intro:</b> Define EIA as a tool to predict and reduce environmental damage of development.</p><p><b>1. Evolution:</b> NEPA (USA, 1969) as the world’s first EIA law; India 1994 and 2006 notifications.</p><p><b>2. Process:</b> flow chart from screening to monitoring (draw it).</p><p><b>3. Public participation:</b> public hearing, role of NGOs.</p><p><b>4. Weaknesses in India:</b> poor baseline data, consultant bias, weak monitoring, post-facto clearances.</p><p><b>5. Link with sustainable development:</b> Brundtland definition, three pillars (economy, society, environment).</p><p><b>Conclusion:</b> Strategic EIA and cumulative impact assessment are the way forward.</p>',
      hi: '<p><b>भूमिका:</b> EIA को विकास की पर्यावरणीय हानि का पूर्वानुमान लगाने और घटाने का उपकरण बताएँ।</p><p><b>1. विकास-क्रम:</b> NEPA (अमेरिका, 1969) विश्व का पहला EIA कानून; भारत की 1994 और 2006 अधिसूचनाएँ।</p><p><b>2. प्रक्रिया:</b> स्क्रीनिंग से निगरानी तक प्रवाह-चित्र (बनाएँ)।</p><p><b>3. जन भागीदारी:</b> जन सुनवाई, NGO की भूमिका।</p><p><b>4. भारत में कमियाँ:</b> कमज़ोर आधारभूत आँकड़े, सलाहकार पक्षपात, कमज़ोर निगरानी, कार्योत्तर (post-facto) स्वीकृतियाँ।</p><p><b>5. सतत विकास से संबंध:</b> ब्रंटलैंड परिभाषा, तीन स्तंभ (अर्थव्यवस्था, समाज, पर्यावरण)।</p><p><b>निष्कर्ष:</b> रणनीतिक EIA और संचयी प्रभाव आकलन ही आगे का मार्ग है।</p>'
    }
  });

  var U = window.NETDATA.units.find(function (u) { return u.id === 'g4'; });
  U.descriptive = [
    {
      q: { en: 'Explain the flow of energy in an ecosystem. Why is the pyramid of energy always upright?', hi: 'पारितंत्र में ऊर्जा प्रवाह की व्याख्या कीजिए। ऊर्जा का पिरामिड सदैव सीधा क्यों होता है?' },
      outline: {
        en: '<ul><li>Define ecosystem (Tansley 1935) and trophic levels.</li><li>Laws of thermodynamics; one-way flow; Lindeman’s 10% law.</li><li>Grazing and detritus food chains; food web.</li><li>Draw energy flow diagram and three pyramids.</li><li>Reason: energy is lost as heat at each level, so each higher level has less energy — it can never be larger than the level below.</li><li>Conclusion: limits the number of trophic levels to 4–5.</li></ul>',
        hi: '<ul><li>पारितंत्र (टान्सले 1935) और पोषण स्तरों की परिभाषा।</li><li>ऊष्मागतिकी के नियम; एकदिशीय प्रवाह; लिंडेमैन का 10% नियम।</li><li>चराई और अपरद खाद्य शृंखला; खाद्य जाल।</li><li>ऊर्जा प्रवाह आरेख और तीनों पिरामिड बनाएँ।</li><li>कारण: हर स्तर पर ऊर्जा ऊष्मा बनकर नष्ट होती है, इसलिए ऊपरी स्तर में कम ऊर्जा होती है — वह नीचे के स्तर से बड़ा नहीं हो सकता।</li><li>निष्कर्ष: इसी कारण पोषण स्तर 4–5 तक सीमित रहते हैं।</li></ul>'
      }
    },
    {
      q: { en: 'What are biodiversity hotspots? Discuss the hotspots of India and strategies for their conservation.', hi: 'जैव विविधता हॉटस्पॉट क्या हैं? भारत के हॉटस्पॉट और उनके संरक्षण की रणनीतियों की चर्चा कीजिए।' },
      outline: {
        en: '<ul><li>Myers 1988; criteria (1,500 endemic plants, 70% loss); 36 hotspots.</li><li>India’s four: Himalaya, Indo-Burma, Western Ghats–Sri Lanka, Sundaland — features and endemic species.</li><li>Map of India showing hotspots.</li><li>Threats: deforestation, mining, dams, invasive species, climate change.</li><li>Conservation: protected areas, biosphere reserves, sacred groves, Biological Diversity Act 2002, community reserves.</li><li>Conclusion: balance development with conservation.</li></ul>',
        hi: '<ul><li>मायर्स 1988; मानदंड (1,500 स्थानिक पौधे, 70% ह्रास); 36 हॉटस्पॉट।</li><li>भारत के चार: हिमालय, इंडो-बर्मा, पश्चिमी घाट–श्रीलंका, सुंडालैंड — विशेषताएँ और स्थानिक जातियाँ।</li><li>हॉटस्पॉट दर्शाता भारत का मानचित्र।</li><li>खतरे: वनोन्मूलन, खनन, बाँध, आक्रामक जातियाँ, जलवायु परिवर्तन।</li><li>संरक्षण: संरक्षित क्षेत्र, जैवमंडल आरक्षित क्षेत्र, पवित्र उपवन, जैव विविधता अधिनियम 2002, सामुदायिक आरक्षित क्षेत्र।</li><li>निष्कर्ष: विकास और संरक्षण में संतुलन।</li></ul>'
      }
    },
    {
      q: { en: 'Trace the evolution of international efforts to tackle climate change from Stockholm to Paris.', hi: 'स्टॉकहोम से पेरिस तक जलवायु परिवर्तन से निपटने के अंतरराष्ट्रीय प्रयासों के विकास का वर्णन कीजिए।' },
      outline: {
        en: '<ul><li>Stockholm 1972 and UNEP; IPCC 1988.</li><li>Rio 1992 — UNFCCC; principle of common but differentiated responsibilities.</li><li>Kyoto 1997 — Annex I binding targets, CDM; strengths and failures.</li><li>Copenhagen 2009 setback; Paris 2015 — NDCs, 1.5/2°C goals.</li><li>India’s position: equity, ISA, net-zero 2070.</li><li>Timeline diagram; conclusion on climate finance and justice.</li></ul>',
        hi: '<ul><li>स्टॉकहोम 1972 और UNEP; IPCC 1988।</li><li>रियो 1992 — UNFCCC; साझा किंतु विभेदित उत्तरदायित्व का सिद्धांत।</li><li>क्योटो 1997 — Annex I के बाध्यकारी लक्ष्य, CDM; सफलताएँ और विफलताएँ।</li><li>कोपेनहेगन 2009 का झटका; पेरिस 2015 — NDC, 1.5/2°C लक्ष्य।</li><li>भारत का पक्ष: समता, ISA, नेट-ज़ीरो 2070।</li><li>समय-रेखा आरेख; जलवायु वित्त और न्याय पर निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'Define disaster. Discuss the disaster management cycle with reference to India.', hi: 'आपदा को परिभाषित कीजिए। भारत के संदर्भ में आपदा प्रबंधन चक्र की चर्चा कीजिए।' },
      outline: {
        en: '<ul><li>Hazard vs disaster; risk = hazard × vulnerability.</li><li>India’s multi-hazard profile with map.</li><li>Cycle diagram: mitigation, preparedness, response, recovery — with Indian examples.</li><li>DM Act 2005, NDMA, NDRF, IMD warnings; Sendai Framework.</li><li>Case study: Odisha cyclones 1999 vs 2013.</li><li>Conclusion: community-based, risk-reduction approach.</li></ul>',
        hi: '<ul><li>संकट बनाम आपदा; जोखिम = संकट × सुभेद्यता।</li><li>मानचित्र सहित भारत का बहु-संकट परिदृश्य।</li><li>चक्र आरेख: न्यूनीकरण, तैयारी, प्रतिक्रिया, पुनर्प्राप्ति — भारतीय उदाहरणों सहित।</li><li>DM अधिनियम 2005, NDMA, NDRF, IMD चेतावनियाँ; सेंदाई ढाँचा।</li><li>केस अध्ययन: ओडिशा चक्रवात 1999 बनाम 2013।</li><li>निष्कर्ष: समुदाय-आधारित, जोखिम-न्यूनीकरण दृष्टिकोण।</li></ul>'
      }
    },
    {
      q: { en: 'What is Environmental Impact Assessment? Describe its process and evaluate its working in India.', hi: 'पर्यावरणीय प्रभाव आकलन क्या है? इसकी प्रक्रिया का वर्णन कीजिए और भारत में इसकी कार्यप्रणाली का मूल्यांकन कीजिए।' },
      outline: {
        en: '<ul><li>Definition and purpose; NEPA 1969 origin.</li><li>Indian EIA notifications 1994 and 2006; Category A and B.</li><li>Flow chart: screening → scoping → baseline → prediction → mitigation → public hearing → report → decision → monitoring.</li><li>Evaluation: strengths (public voice) and weaknesses (data quality, monitoring).</li><li>Link to sustainable development.</li><li>Conclusion: strategic and cumulative EIA.</li></ul>',
        hi: '<ul><li>परिभाषा और उद्देश्य; NEPA 1969 से उत्पत्ति।</li><li>भारतीय EIA अधिसूचनाएँ 1994 और 2006; श्रेणी A और B।</li><li>प्रवाह-चित्र: स्क्रीनिंग → स्कोपिंग → आधारभूत → पूर्वानुमान → न्यूनीकरण → जन सुनवाई → रिपोर्ट → निर्णय → निगरानी।</li><li>मूल्यांकन: शक्तियाँ (जनता की आवाज़) और कमियाँ (आँकड़ों की गुणवत्ता, निगरानी)।</li><li>सतत विकास से संबंध।</li><li>निष्कर्ष: रणनीतिक और संचयी EIA।</li></ul>'
      }
    }
  ];
})();

(function () {
  var AR = [
    { en: 'Both (A) and (R) are true and (R) is the correct explanation of (A)', hi: '(A) और (R) दोनों सही हैं और (R), (A) की सही व्याख्या है' },
    { en: 'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)', hi: '(A) और (R) दोनों सही हैं, किंतु (R), (A) की सही व्याख्या नहीं है' },
    { en: '(A) is true but (R) is false', hi: '(A) सही है, किंतु (R) गलत है' },
    { en: '(A) is false but (R) is true', hi: '(A) गलत है, किंतु (R) सही है' }
  ];
  var Q = window.NETDATA.questions;

  Q.push({
    id: 'g4-q1', unit: 'g4', topic: 'g4-t1', kind: 'pyq',
    q: { en: 'Who coined the term “ecosystem”?', hi: '"पारितंत्र (Ecosystem)" शब्द किसने दिया?' },
    options: [ { en: 'Ernst Haeckel', hi: 'अर्न्स्ट हेकेल' }, { en: 'A.G. Tansley', hi: 'ए.जी. टान्सले' }, { en: 'R.L. Lindeman', hi: 'आर.एल. लिंडेमैन' }, { en: 'E.P. Odum', hi: 'ई.पी. ओडम' } ],
    answer: 1,
    explain: { en: 'Tansley coined “ecosystem” in 1935. Haeckel gave the word “ecology” (1866), Lindeman gave the trophic-dynamic concept and 10% law (1942), and Odum wrote the famous textbook Fundamentals of Ecology — he did not coin the term.', hi: 'टान्सले ने 1935 में "पारितंत्र" शब्द दिया। हेकेल ने "पारिस्थितिकी" शब्द (1866) दिया, लिंडेमैन ने पोषण-गतिक संकल्पना और 10% नियम (1942) दिया, और ओडम ने प्रसिद्ध पुस्तक Fundamentals of Ecology लिखी — शब्द उन्होंने नहीं दिया।' }
  });

  Q.push({
    id: 'g4-q2', unit: 'g4', topic: 'g4-t1', kind: 'practice',
    q: { en: 'Which ecological pyramid is always upright?', hi: 'कौन-सा पारिस्थितिक पिरामिड सदैव सीधा होता है?' },
    options: [ { en: 'Pyramid of numbers', hi: 'संख्या का पिरामिड' }, { en: 'Pyramid of biomass', hi: 'जैवभार का पिरामिड' }, { en: 'Pyramid of energy', hi: 'ऊर्जा का पिरामिड' }, { en: 'All three are always upright', hi: 'तीनों सदैव सीधे होते हैं' } ],
    answer: 2,
    explain: { en: 'Energy is lost at every step, so a higher level can never have more energy than the one below — the energy pyramid is always upright. The numbers pyramid is inverted in a tree ecosystem (one tree, many insects) and the biomass pyramid is inverted in the ocean (small phytoplankton biomass). So “all three” is wrong.', hi: 'हर स्तर पर ऊर्जा नष्ट होती है, इसलिए ऊपरी स्तर में नीचे वाले से अधिक ऊर्जा नहीं हो सकती — ऊर्जा पिरामिड सदा सीधा है। संख्या पिरामिड वृक्ष पारितंत्र में उल्टा होता है (एक पेड़, अनेक कीट) और जैवभार पिरामिड समुद्र में उल्टा होता है (पादप-प्लवक का कम जैवभार)। इसलिए "तीनों" गलत है।' }
  });

  Q.push({
    id: 'g4-q3', unit: 'g4', topic: 'g4-t1', kind: 'pyq',
    q: { en: 'Assertion (A): The flow of energy in an ecosystem is unidirectional.<br>Reason (R): At each trophic level energy is lost as heat, and this heat cannot be used again by producers.', hi: 'अभिकथन (A): पारितंत्र में ऊर्जा का प्रवाह एकदिशीय होता है।<br>कारण (R): प्रत्येक पोषण स्तर पर ऊर्जा ऊष्मा के रूप में नष्ट होती है, और यह ऊष्मा उत्पादकों द्वारा पुनः उपयोग नहीं की जा सकती।' },
    options: AR,
    answer: 0,
    explain: { en: 'Both statements are true, and R is exactly why energy cannot cycle back: once it becomes heat it leaves the system, so fresh sunlight is always needed. Hence option 1. (Nutrients cycle, energy does not.)', hi: 'दोनों कथन सही हैं, और R ही कारण है कि ऊर्जा वापस नहीं घूम सकती: ऊष्मा बनते ही वह तंत्र से निकल जाती है, इसलिए हमेशा नई धूप चाहिए। अतः विकल्प 1। (पोषक तत्व चक्र में घूमते हैं, ऊर्जा नहीं।)' }
  });

  Q.push({
    id: 'g4-q4', unit: 'g4', topic: 'g4-t2', kind: 'pyq',
    q: { en: 'Match List-I (Micro-organism) with List-II (Role):<br>List-I: A. Rhizobium  B. Nitrosomonas  C. Nitrobacter  D. Pseudomonas<br>List-II: i. Nitrite to nitrate  ii. Denitrification  iii. Symbiotic nitrogen fixation  iv. Ammonia to nitrite', hi: 'सूची-I (सूक्ष्मजीव) को सूची-II (भूमिका) से सुमेलित कीजिए:<br>सूची-I: A. राइज़ोबियम  B. नाइट्रोसोमोनास  C. नाइट्रोबैक्टर  D. स्यूडोमोनास<br>सूची-II: i. नाइट्राइट से नाइट्रेट  ii. विनाइट्रीकरण  iii. सहजीवी नाइट्रोजन स्थिरीकरण  iv. अमोनिया से नाइट्राइट' },
    options: [ 'A-iii, B-i, C-iv, D-ii', 'A-ii, B-iv, C-i, D-iii', 'A-iii, B-ii, C-i, D-iv', 'A-iii, B-iv, C-i, D-ii' ],
    answer: 3,
    explain: { en: 'Rhizobium fixes nitrogen in legume root nodules (iii). Nitrosomonas turns ammonia into nitrite (iv), and then Nitrobacter turns nitrite into nitrate (i) — remember “Some Bacteria”: S first, B second. Pseudomonas returns nitrogen to the air (ii). Option 1 swaps B and C; options 2 and 3 misplace Rhizobium or Pseudomonas.', hi: 'राइज़ोबियम दलहनी जड़ ग्रंथियों में नाइट्रोजन स्थिर करता है (iii)। नाइट्रोसोमोनास अमोनिया को नाइट्राइट बनाता है (iv), फिर नाइट्रोबैक्टर नाइट्राइट को नाइट्रेट बनाता है (i) — "Some Bacteria" याद रखें: पहले S, फिर B। स्यूडोमोनास नाइट्रोजन को वापस हवा में भेजता है (ii)। विकल्प 1 में B और C उलटे हैं; विकल्प 2 और 3 में राइज़ोबियम या स्यूडोमोनास गलत जगह हैं।' }
  });

  Q.push({
    id: 'g4-q5', unit: 'g4', topic: 'g4-t2', kind: 'practice',
    q: { en: 'Which biogeochemical cycle has no significant gaseous (atmospheric) phase?', hi: 'किस जैव-भू-रासायनिक चक्र में कोई महत्वपूर्ण गैसीय (वायुमंडलीय) अवस्था नहीं होती?' },
    options: [ { en: 'Carbon cycle', hi: 'कार्बन चक्र' }, { en: 'Nitrogen cycle', hi: 'नाइट्रोजन चक्र' }, { en: 'Phosphorus cycle', hi: 'फॉस्फोरस चक्र' }, { en: 'Oxygen cycle', hi: 'ऑक्सीजन चक्र' } ],
    answer: 2,
    explain: { en: 'Phosphorus is stored in rocks and released by weathering — it is a typical sedimentary cycle with no real atmospheric part. Carbon (CO₂), nitrogen (N₂) and oxygen (O₂) all have large atmospheric stores, so they are gaseous cycles.', hi: 'फॉस्फोरस चट्टानों में संग्रहित होता है और अपक्षय से मुक्त होता है — यह विशिष्ट अवसादी चक्र है जिसका कोई वास्तविक वायुमंडलीय भाग नहीं। कार्बन (CO₂), नाइट्रोजन (N₂) और ऑक्सीजन (O₂) के बड़े वायुमंडलीय भंडार हैं, इसलिए वे गैसीय चक्र हैं।' }
  });

  Q.push({
    id: 'g4-q6', unit: 'g4', topic: 'g4-t3', kind: 'pyq',
    q: { en: 'Which one of the following is NOT a biodiversity hotspot found (fully or partly) in India?', hi: 'निम्नलिखित में से कौन-सा भारत में (पूर्णतः या आंशिक रूप से) पाया जाने वाला जैव विविधता हॉटस्पॉट नहीं है?' },
    options: [ { en: 'Himalaya', hi: 'हिमालय' }, { en: 'Indo-Burma', hi: 'इंडो-बर्मा' }, { en: 'Western Ghats and Sri Lanka', hi: 'पश्चिमी घाट और श्रीलंका' }, { en: 'Eastern Ghats', hi: 'पूर्वी घाट' } ],
    answer: 3,
    explain: { en: 'India’s four hotspots are Himalaya, Indo-Burma, Western Ghats & Sri Lanka, and Sundaland (Nicobar Islands) — trick “HIWS”. The Eastern Ghats are biologically rich but are not a recognised hotspot.', hi: 'भारत के चार हॉटस्पॉट हैं हिमालय, इंडो-बर्मा, पश्चिमी घाट व श्रीलंका, और सुंडालैंड (निकोबार द्वीप) — ट्रिक "HIWS"। पूर्वी घाट जैविक रूप से समृद्ध हैं पर मान्यता प्राप्त हॉटस्पॉट नहीं हैं।' }
  });

  Q.push({
    id: 'g4-q7', unit: 'g4', topic: 'g4-t3', kind: 'pyq',
    q: { en: 'To qualify as a biodiversity hotspot (Conservation International criteria), a region must have:', hi: 'जैव विविधता हॉटस्पॉट माने जाने के लिए (कंज़र्वेशन इंटरनेशनल मानदंड) किसी प्रदेश में होना चाहिए:' },
    options: [ { en: 'At least 1,000 endemic plant species and 50% habitat loss', hi: 'कम से कम 1,000 स्थानिक पौधों की जातियाँ और 50% आवास ह्रास' }, { en: 'At least 1,500 endemic vascular plant species and at least 70% habitat loss', hi: 'कम से कम 1,500 स्थानिक संवहनी पौधों की जातियाँ और कम से कम 70% आवास ह्रास' }, { en: 'At least 2,000 endemic animal species and 70% habitat loss', hi: 'कम से कम 2,000 स्थानिक जंतु जातियाँ और 70% आवास ह्रास' }, { en: 'At least 1,500 endemic vascular plant species and 30% habitat loss', hi: 'कम से कम 1,500 स्थानिक संवहनी पौधों की जातियाँ और 30% आवास ह्रास' } ],
    answer: 1,
    explain: { en: 'Remember “15-70”: 1,500 endemic vascular plants (rich and unique) and at least 70% of original habitat already lost (under threat). The criteria use plants, not animals, so option 3 is wrong; 1,000/50% and 30% are not the official numbers.', hi: '"15-70" याद रखें: 1,500 स्थानिक संवहनी पौधे (समृद्ध और अनूठा) और मूल आवास का कम से कम 70% नष्ट (खतरे में)। मानदंड पौधों पर आधारित है, जंतुओं पर नहीं, इसलिए विकल्प 3 गलत है; 1,000/50% और 30% आधिकारिक संख्याएँ नहीं हैं।' }
  });

  Q.push({
    id: 'g4-q8', unit: 'g4', topic: 'g4-t3', kind: 'pyq',
    q: { en: 'Match List-I (Temperate grassland) with List-II (Region):<br>List-I: A. Pampas  B. Veld  C. Steppe  D. Downs<br>List-II: i. Australia  ii. South Africa  iii. Argentina  iv. Eurasia', hi: 'सूची-I (शीतोष्ण घास का मैदान) को सूची-II (प्रदेश) से सुमेलित कीजिए:<br>सूची-I: A. पम्पास  B. वेल्ड  C. स्टेपी  D. डाउन्स<br>सूची-II: i. ऑस्ट्रेलिया  ii. दक्षिण अफ्रीका  iii. अर्जेंटीना  iv. यूरेशिया' },
    options: [ 'A-iii, B-ii, C-iv, D-i', 'A-ii, B-iii, C-iv, D-i', 'A-iii, B-ii, C-i, D-iv', 'A-iv, B-ii, C-iii, D-i' ],
    answer: 0,
    explain: { en: 'Pampas = Argentina, Veld = South Africa, Steppe = Eurasia (Ukraine to Mongolia), Downs = Australia. Option 2 swaps Pampas and Veld; option 3 swaps Steppe and Downs; option 4 puts Pampas in Eurasia.', hi: 'पम्पास = अर्जेंटीना, वेल्ड = दक्षिण अफ्रीका, स्टेपी = यूरेशिया (यूक्रेन से मंगोलिया), डाउन्स = ऑस्ट्रेलिया। विकल्प 2 में पम्पास और वेल्ड उलटे हैं; विकल्प 3 में स्टेपी और डाउन्स उलटे हैं; विकल्प 4 पम्पास को यूरेशिया में रखता है।' }
  });

  Q.push({
    id: 'g4-q9', unit: 'g4', topic: 'g4-t3', kind: 'practice',
    q: { en: 'Which of the following is an example of ex-situ conservation?', hi: 'निम्नलिखित में से कौन बाह्य-स्थानिक (ex-situ) संरक्षण का उदाहरण है?' },
    options: [ { en: 'National park', hi: 'राष्ट्रीय उद्यान' }, { en: 'Biosphere reserve', hi: 'जैवमंडल आरक्षित क्षेत्र' }, { en: 'Seed bank', hi: 'बीज बैंक' }, { en: 'Sacred grove', hi: 'पवित्र उपवन' } ],
    answer: 2,
    explain: { en: 'Ex-situ means “outside the natural home”: seed banks, gene banks, zoos and botanical gardens. National parks, biosphere reserves and sacred groves protect species in their own habitat, so they are in-situ.', hi: 'बाह्य-स्थानिक का अर्थ है "प्राकृतिक घर के बाहर": बीज बैंक, जीन बैंक, चिड़ियाघर और वनस्पति उद्यान। राष्ट्रीय उद्यान, जैवमंडल आरक्षित क्षेत्र और पवित्र उपवन जातियों को उनके अपने आवास में बचाते हैं, इसलिए वे स्वस्थानिक हैं।' }
  });

  Q.push({
    id: 'g4-q10', unit: 'g4', topic: 'g4-t4', kind: 'pyq',
    q: { en: 'Arrange the following disaster risk reduction initiatives in chronological order:<br>a. Hyogo Framework for Action<br>b. Sendai Framework<br>c. Yokohama Strategy<br>d. Start of the International Decade for Natural Disaster Reduction', hi: 'निम्नलिखित आपदा जोखिम न्यूनीकरण पहलों को कालक्रम में व्यवस्थित कीजिए:<br>a. ह्योगो कार्य ढाँचा<br>b. सेंदाई ढाँचा<br>c. योकोहामा रणनीति<br>d. अंतरराष्ट्रीय प्राकृतिक आपदा न्यूनीकरण दशक की शुरुआत' },
    options: [ 'c, d, a, b', 'd, c, a, b', 'd, a, c, b', 'c, a, d, b' ],
    answer: 1,
    explain: { en: 'The Decade began in 1990 (d), the Yokohama Strategy came in 1994 (c), Hyogo covered 2005–2015 (a), and Sendai covers 2015–2030 (b). So d, c, a, b. Trick: Decade first, then “Y-H-S” (Yokohama, Hyogo, Sendai).', hi: 'दशक 1990 में शुरू हुआ (d), योकोहामा रणनीति 1994 में आई (c), ह्योगो 2005–2015 (a), और सेंदाई 2015–2030 (b)। अतः d, c, a, b। ट्रिक: पहले दशक, फिर "Y-H-S" (योकोहामा, ह्योगो, सेंदाई)।' }
  });

  Q.push({
    id: 'g4-q11', unit: 'g4', topic: 'g4-t4', kind: 'practice',
    q: { en: 'Under the Disaster Management Act, 2005, the National Disaster Management Authority (NDMA) is chaired by the:', hi: 'आपदा प्रबंधन अधिनियम, 2005 के अंतर्गत राष्ट्रीय आपदा प्रबंधन प्राधिकरण (NDMA) की अध्यक्षता कौन करता है?' },
    options: [ { en: 'Union Home Minister', hi: 'केंद्रीय गृह मंत्री' }, { en: 'President of India', hi: 'भारत के राष्ट्रपति' }, { en: 'Cabinet Secretary', hi: 'कैबिनेट सचिव' }, { en: 'Prime Minister', hi: 'प्रधानमंत्री' } ],
    answer: 3,
    explain: { en: 'The Prime Minister is the ex-officio chairperson of NDMA; at state level the Chief Minister chairs the SDMA, and the District Collector heads the DDMA. The Home Ministry is the nodal ministry, but the Home Minister is not the chair. The Cabinet Secretary heads the National Crisis Management Committee, not NDMA.', hi: 'प्रधानमंत्री NDMA के पदेन अध्यक्ष हैं; राज्य स्तर पर मुख्यमंत्री SDMA और ज़िलाधिकारी DDMA के प्रमुख होते हैं। गृह मंत्रालय नोडल मंत्रालय है, पर गृह मंत्री अध्यक्ष नहीं हैं। कैबिनेट सचिव राष्ट्रीय संकट प्रबंधन समिति के प्रमुख हैं, NDMA के नहीं।' }
  });

  Q.push({
    id: 'g4-q12', unit: 'g4', topic: 'g4-t4', kind: 'pyq',
    q: { en: 'Which of the following pairs is NOT correctly matched?', hi: 'निम्नलिखित में से कौन-सा युग्म सही सुमेलित नहीं है?' },
    options: [ { en: 'Bhopal gas tragedy — Methyl isocyanate', hi: 'भोपाल गैस त्रासदी — मिथाइल आइसोसाइनेट' }, { en: 'Odisha super cyclone — 1999', hi: 'ओडिशा महाचक्रवात — 1999' }, { en: 'Bhuj (Gujarat) earthquake — 2011', hi: 'भुज (गुजरात) भूकंप — 2011' }, { en: 'Indian Ocean tsunami — 2004', hi: 'हिंद महासागर सुनामी — 2004' } ],
    answer: 2,
    explain: { en: 'The Bhuj earthquake struck on 26 January 2001, not 2011 — so this pair is wrong. Bhopal (1984) was a methyl isocyanate leak, the Odisha super cyclone was in October 1999, and the Indian Ocean tsunami was on 26 December 2004.', hi: 'भुज भूकंप 26 जनवरी 2001 को आया था, 2011 में नहीं — इसलिए यह युग्म गलत है। भोपाल (1984) मिथाइल आइसोसाइनेट रिसाव था, ओडिशा महाचक्रवात अक्टूबर 1999 में आया, और हिंद महासागर सुनामी 26 दिसंबर 2004 को आई।' }
  });

  Q.push({
    id: 'g4-q13', unit: 'g4', topic: 'g4-t5', kind: 'pyq',
    q: { en: 'Match List-I (Pollutant) with List-II (Disease):<br>List-I: A. Mercury  B. Cadmium  C. Nitrate  D. Fluoride<br>List-II: i. Blue baby syndrome  ii. Minamata disease  iii. Fluorosis  iv. Itai-itai', hi: 'सूची-I (प्रदूषक) को सूची-II (रोग) से सुमेलित कीजिए:<br>सूची-I: A. पारा  B. कैडमियम  C. नाइट्रेट  D. फ्लोराइड<br>सूची-II: i. ब्लू बेबी सिंड्रोम  ii. मिनामाटा रोग  iii. फ्लोरोसिस  iv. इटाई-इटाई' },
    options: [ 'A-iv, B-ii, C-i, D-iii', 'A-ii, B-iv, C-iii, D-i', 'A-ii, B-iv, C-i, D-iii', 'A-i, B-iv, C-ii, D-iii' ],
    answer: 2,
    explain: { en: 'Mercury → Minamata (M-M), Cadmium → Itai-itai (“ouch-ouch”, bone pain), Nitrate → blue baby syndrome, Fluoride → fluorosis. Option 1 swaps mercury and cadmium; option 2 swaps nitrate and fluoride; option 4 links mercury with blue baby — all wrong.', hi: 'पारा → मिनामाटा (M-M), कैडमियम → इटाई-इटाई ("दर्द-दर्द", हड्डियों का दर्द), नाइट्रेट → ब्लू बेबी सिंड्रोम, फ्लोराइड → फ्लोरोसिस। विकल्प 1 में पारा और कैडमियम उलटे हैं; विकल्प 2 में नाइट्रेट और फ्लोराइड उलटे हैं; विकल्प 4 पारे को ब्लू बेबी से जोड़ता है — सभी गलत।' }
  });

  Q.push({
    id: 'g4-q14', unit: 'g4', topic: 'g4-t5', kind: 'pyq',
    q: { en: 'Assertion (A): Ground-level (tropospheric) ozone is a secondary pollutant.<br>Reason (R): Ozone is emitted directly from vehicle exhaust pipes.', hi: 'अभिकथन (A): भू-स्तरीय (क्षोभमंडलीय) ओज़ोन एक द्वितीयक प्रदूषक है।<br>कारण (R): ओज़ोन सीधे वाहनों के धुआँ पाइप से उत्सर्जित होती है।' },
    options: AR,
    answer: 2,
    explain: { en: 'A is true: ground-level ozone forms in the air when NOx and hydrocarbons react in sunlight (photochemical smog) — that is what “secondary” means. R is false: vehicles emit NOx and hydrocarbons, not ozone itself. If ozone came straight from exhausts it would be a primary pollutant.', hi: 'A सही है: भू-स्तरीय ओज़ोन वायु में तब बनती है जब NOx और हाइड्रोकार्बन धूप में अभिक्रिया करते हैं (प्रकाश-रासायनिक धूम-कोहरा) — "द्वितीयक" का यही अर्थ है। R गलत है: वाहन NOx और हाइड्रोकार्बन छोड़ते हैं, स्वयं ओज़ोन नहीं। यदि ओज़ोन सीधे धुएँ से आती तो वह प्राथमिक प्रदूषक होती।' }
  });

  Q.push({
    id: 'g4-q15', unit: 'g4', topic: 'g4-t5', kind: 'practice',
    q: { en: 'The thickness of the ozone layer is measured in:', hi: 'ओज़ोन परत की मोटाई किस इकाई में मापी जाती है?' },
    options: [ { en: 'Decibel', hi: 'डेसिबल' }, { en: 'Dobson Unit', hi: 'डॉबसन इकाई' }, { en: 'Richter', hi: 'रिक्टर' }, { en: 'Hertz', hi: 'हर्ट्ज़' } ],
    answer: 1,
    explain: { en: 'Total column ozone is expressed in Dobson Units (DU). Decibel measures sound (noise pollution), Richter measures earthquake magnitude, and Hertz measures frequency.', hi: 'कुल स्तंभ ओज़ोन डॉबसन इकाई (DU) में व्यक्त की जाती है। डेसिबल ध्वनि (ध्वनि प्रदूषण) मापता है, रिक्टर भूकंप का परिमाण, और हर्ट्ज़ आवृत्ति।' }
  });

  Q.push({
    id: 'g4-q16', unit: 'g4', topic: 'g4-t6', kind: 'pyq',
    q: { en: 'Arrange the following in chronological order:<br>a. Kyoto Protocol<br>b. Ramsar Convention<br>c. Montreal Protocol<br>d. Stockholm Conference on the Human Environment', hi: 'निम्नलिखित को कालक्रम में व्यवस्थित कीजिए:<br>a. क्योटो प्रोटोकॉल<br>b. रामसर अभिसमय<br>c. मॉन्ट्रियल प्रोटोकॉल<br>d. मानव पर्यावरण पर स्टॉकहोम सम्मेलन' },
    options: [ 'd, b, c, a', 'b, d, a, c', 'd, c, b, a', 'b, d, c, a' ],
    answer: 3,
    explain: { en: 'Ramsar 1971 (b) → Stockholm 1972 (d) → Montreal 1987 (c) → Kyoto 1997 (a). Many students put Stockholm first, but Ramsar is one year older. Option 2 puts Kyoto before Montreal, which is wrong.', hi: 'रामसर 1971 (b) → स्टॉकहोम 1972 (d) → मॉन्ट्रियल 1987 (c) → क्योटो 1997 (a)। कई छात्र स्टॉकहोम को पहले रखते हैं, पर रामसर एक वर्ष पुराना है। विकल्प 2 क्योटो को मॉन्ट्रियल से पहले रखता है, जो गलत है।' }
  });

  Q.push({
    id: 'g4-q17', unit: 'g4', topic: 'g4-t6', kind: 'pyq',
    q: { en: 'Which one of the following was NOT an outcome of the Rio Earth Summit (1992)?', hi: 'निम्नलिखित में से कौन-सा रियो पृथ्वी शिखर सम्मेलन (1992) का परिणाम नहीं था?' },
    options: [ { en: 'Kyoto Protocol', hi: 'क्योटो प्रोटोकॉल' }, { en: 'Agenda 21', hi: 'एजेंडा 21' }, { en: 'Convention on Biological Diversity', hi: 'जैव विविधता अभिसमय (CBD)' }, { en: 'Forest Principles', hi: 'वन सिद्धांत' } ],
    answer: 0,
    explain: { en: 'Rio 1992 produced Agenda 21, the Rio Declaration, the Forest Principles, and opened UNFCCC and CBD for signature. The Kyoto Protocol came later, in 1997, as a protocol under UNFCCC.', hi: 'रियो 1992 से एजेंडा 21, रियो घोषणा, वन सिद्धांत निकले, तथा UNFCCC और CBD हस्ताक्षर हेतु खुले। क्योटो प्रोटोकॉल बाद में 1997 में UNFCCC के अंतर्गत आया।' }
  });

  Q.push({
    id: 'g4-q18', unit: 'g4', topic: 'g4-t6', kind: 'pyq',
    q: { en: 'Match List-I (Convention) with List-II (Subject):<br>List-I: A. Ramsar  B. CITES  C. Montreal Protocol  D. Basel<br>List-II: i. Hazardous waste  ii. Ozone-depleting substances  iii. Wetlands  iv. Trade in endangered species', hi: 'सूची-I (अभिसमय) को सूची-II (विषय) से सुमेलित कीजिए:<br>सूची-I: A. रामसर  B. CITES  C. मॉन्ट्रियल प्रोटोकॉल  D. बेसल<br>सूची-II: i. खतरनाक अपशिष्ट  ii. ओज़ोन-क्षयकारी पदार्थ  iii. आर्द्रभूमि  iv. संकटग्रस्त जातियों का व्यापार' },
    options: [ 'A-iii, B-ii, C-iv, D-i', 'A-iii, B-iv, C-ii, D-i', 'A-iv, B-iii, C-ii, D-i', 'A-iii, B-iv, C-i, D-ii' ],
    answer: 1,
    explain: { en: 'Ramsar = wetlands, CITES = trade in endangered species (the “T” in CITES is Trade), Montreal = ozone, Basel = hazardous waste. Option 1 gives CITES the ozone; option 3 swaps Ramsar and CITES; option 4 swaps Montreal and Basel.', hi: 'रामसर = आर्द्रभूमि, CITES = संकटग्रस्त जातियों का व्यापार (CITES में "T" = Trade), मॉन्ट्रियल = ओज़ोन, बेसल = खतरनाक अपशिष्ट। विकल्प 1 CITES को ओज़ोन देता है; विकल्प 3 में रामसर और CITES उलटे हैं; विकल्प 4 में मॉन्ट्रियल और बेसल उलटे हैं।' }
  });

  Q.push({
    id: 'g4-q19', unit: 'g4', topic: 'g4-t6', kind: 'pyq',
    q: { en: 'Assertion (A): The Kyoto Protocol imposed binding emission-reduction targets on all countries, including India and China.<br>Reason (R): The Kyoto Protocol was based on the principle of common but differentiated responsibilities.', hi: 'अभिकथन (A): क्योटो प्रोटोकॉल ने भारत और चीन सहित सभी देशों पर बाध्यकारी उत्सर्जन-कटौती लक्ष्य लगाए।<br>कारण (R): क्योटो प्रोटोकॉल साझा किंतु विभेदित उत्तरदायित्व के सिद्धांत पर आधारित था।' },
    options: AR,
    answer: 3,
    explain: { en: 'A is false: binding targets were only for developed (Annex I) countries; developing countries like India and China had no binding targets. R is true — exactly because of “common but differentiated responsibilities”, the rich countries that polluted first had to cut first.', hi: 'A गलत है: बाध्यकारी लक्ष्य केवल विकसित (Annex I) देशों के लिए थे; भारत और चीन जैसे विकासशील देशों पर कोई बाध्यकारी लक्ष्य नहीं था। R सही है — "साझा किंतु विभेदित उत्तरदायित्व" के कारण ही पहले प्रदूषण करने वाले धनी देशों को पहले कटौती करनी थी।' }
  });

  Q.push({
    id: 'g4-q20', unit: 'g4', topic: 'g4-t6', kind: 'practice',
    q: { en: 'The Paris Agreement (2015) aims to limit global temperature rise to:', hi: 'पेरिस समझौता (2015) वैश्विक तापमान वृद्धि को कितने तक सीमित करने का लक्ष्य रखता है?' },
    options: [ { en: 'Well below 2°C above pre-industrial levels, pursuing efforts to limit it to 1.5°C', hi: 'पूर्व-औद्योगिक स्तर से 2°C से काफ़ी नीचे, और 1.5°C तक सीमित करने का प्रयास' }, { en: 'Exactly 3°C above pre-industrial levels', hi: 'पूर्व-औद्योगिक स्तर से ठीक 3°C' }, { en: 'Below 1°C above 1990 levels', hi: '1990 के स्तर से 1°C से नीचे' }, { en: 'Below 2.5°C above 2015 levels', hi: '2015 के स्तर से 2.5°C से नीचे' } ],
    answer: 0,
    explain: { en: 'Article 2 of the Paris Agreement: “well below 2°C” above pre-industrial levels and “pursuing efforts” to limit warming to 1.5°C. The baseline is pre-industrial, not 1990 or 2015, and 3°C or 2.5°C are not targets.', hi: 'पेरिस समझौते का अनुच्छेद 2: पूर्व-औद्योगिक स्तर से "2°C से काफ़ी नीचे" और 1.5°C तक सीमित करने का "प्रयास"। आधार पूर्व-औद्योगिक है, 1990 या 2015 नहीं, और 3°C या 2.5°C लक्ष्य नहीं हैं।' }
  });

  Q.push({
    id: 'g4-q21', unit: 'g4', topic: 'g4-t7', kind: 'pyq',
    q: { en: 'Which of the following Indian Acts is NOT correctly matched with its year?', hi: 'निम्नलिखित में से कौन-सा भारतीय अधिनियम अपने वर्ष के साथ सही सुमेलित नहीं है?' },
    options: [ { en: 'Wildlife (Protection) Act — 1972', hi: 'वन्यजीव (संरक्षण) अधिनियम — 1972' }, { en: 'Environment (Protection) Act — 1980', hi: 'पर्यावरण (संरक्षण) अधिनियम — 1980' }, { en: 'Water (Prevention and Control of Pollution) Act — 1974', hi: 'जल (प्रदूषण निवारण और नियंत्रण) अधिनियम — 1974' }, { en: 'Air (Prevention and Control of Pollution) Act — 1981', hi: 'वायु (प्रदूषण निवारण और नियंत्रण) अधिनियम — 1981' } ],
    answer: 1,
    explain: { en: 'The Environment (Protection) Act was passed in 1986, after the Bhopal gas tragedy (1984). 1980 is the year of the Forest (Conservation) Act. The other three pairs are correct.', hi: 'पर्यावरण (संरक्षण) अधिनियम 1986 में भोपाल गैस त्रासदी (1984) के बाद पारित हुआ। 1980 वन (संरक्षण) अधिनियम का वर्ष है। बाकी तीनों युग्म सही हैं।' }
  });

  Q.push({
    id: 'g4-q22', unit: 'g4', topic: 'g4-t7', kind: 'practice',
    q: { en: 'The report that gave the most widely used definition of “sustainable development” is titled:', hi: '"सतत विकास" की सबसे अधिक प्रयुक्त परिभाषा देने वाली रिपोर्ट का शीर्षक क्या है?' },
    options: [ { en: 'Our Common Future', hi: 'Our Common Future (हमारा साझा भविष्य)' }, { en: 'The Limits to Growth', hi: 'The Limits to Growth (विकास की सीमाएँ)' }, { en: 'Silent Spring', hi: 'Silent Spring (मौन वसंत)' }, { en: 'The Future We Want', hi: 'The Future We Want (वह भविष्य जो हम चाहते हैं)' } ],
    answer: 0,
    explain: { en: 'The Brundtland Commission’s 1987 report “Our Common Future” defined sustainable development as meeting present needs without compromising future generations. Limits to Growth (1972) was a Club of Rome model on resource limits, Silent Spring (1962) by Rachel Carson was about pesticides, and The Future We Want was the Rio+20 (2012) outcome.', hi: 'ब्रंटलैंड आयोग की 1987 की रिपोर्ट "Our Common Future" ने सतत विकास को भावी पीढ़ियों से समझौता किए बिना वर्तमान आवश्यकताएँ पूरी करने के रूप में परिभाषित किया। Limits to Growth (1972) संसाधन सीमाओं पर क्लब ऑफ़ रोम का मॉडल था, Silent Spring (1962, रेचल कार्सन) कीटनाशकों पर था, और The Future We Want रियो+20 (2012) का परिणाम था।' }
  });
})();
