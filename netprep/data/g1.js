window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'g1',
  paper: 2,
  code: 'Unit I',
  title: { en: 'Geomorphology', hi: 'भू-आकृति विज्ञान' },
  tier: 1,
  weight: { en: '~8–10 questions', hi: '~8–10 प्रश्न' },
  hours: 7,
  overview: {
    en: 'Geomorphology is the study of landforms — how the Earth’s surface is built up by internal (endogenetic) forces and worn down by external (exogenetic) agents. NTA loves this unit: expect direct questions on theories and their authors (Wegener, Hess, Airy, Pratt, Davis, Penck, King), match-the-list on landforms and agents, assertion–reason on plate tectonics and isostasy, and sequence questions on Earth’s layers and discontinuities.',
    hi: 'भू-आकृति विज्ञान (Geomorphology) स्थलरूपों का अध्ययन है — पृथ्वी की सतह आंतरिक (अंतर्जात / Endogenetic) बलों से कैसे बनती है और बाहरी (बहिर्जात / Exogenetic) कारकों से कैसे घिसती है। NTA इस इकाई से बहुत प्रश्न पूछता है: सिद्धांत और उनके प्रतिपादक (वेगनर, हेस, एयरी, प्रैट, डेविस, पेंक, किंग), स्थलरूप व कारकों का सुमेलन, प्लेट विवर्तनिकी व समस्थिति पर अभिकथन–कारण, तथा पृथ्वी की परतों व असंबद्धताओं के क्रम पर प्रश्न।'
  },
  sources: [
    'Savindra Singh — Geomorphology (Prayag Pustak Bhawan)',
    'A.N. Strahler & A.H. Strahler — Modern Physical Geography',
    'NCERT Class XI — Fundamentals of Physical Geography',
    'R.J. Chorley, S.A. Schumm & D.E. Sugden — Geomorphology',
    'A.L. Bloom — Geomorphology: A Systematic Analysis of Late Cenozoic Landforms',
    'D.S. Lal — Physical Geography'
  ],
  topics: [
    {
      id: 'g1-t1',
      title: { en: 'Continental Drift, Sea-floor Spreading & Plate Tectonics', hi: 'महाद्वीपीय विस्थापन, सागर-नितल प्रसरण एवं प्लेट विवर्तनिकी' },
      concept: {
        en: '<p><b>Continental Drift (Alfred Wegener, 1912; book 1915):</b> all continents were once joined in one super-continent <b>Pangaea</b>, surrounded by one ocean <b>Panthalassa</b>. Pangaea split into <b>Laurasia</b> (north) and <b>Gondwanaland</b> (south), separated by the <b>Tethys Sea</b>. Wegener said the forces were the <b>pole-fleeing force</b> (Polflucht) and the <b>tidal force</b> — these were far too weak, so the theory was rejected at first.</p><p><b>Evidence for drift:</b> jigsaw fit of South America and Africa; same rocks and ancient fossils on both sides of the Atlantic (<i>Glossopteris</i> plant, <i>Mesosaurus</i> reptile); tillite (glacial deposits) in India, Africa, Australia, South America; placer gold of Ghana linked to Brazil.</p><p><b>Convection current theory (Arthur Holmes, 1928–29):</b> heat from radioactive decay makes the mantle churn in convection cells — this gave a possible driving force.</p><p><b>Sea-floor spreading (Harry Hess, 1960–62):</b> new oceanic crust forms at mid-ocean ridges and moves away on both sides; old crust sinks at trenches. Proofs: rocks are youngest at the ridge and older away from it; <b>palaeomagnetic stripes</b> are mirror images on both sides (Vine & Matthews, 1963); ocean floor is nowhere older than about 200 million years.</p><p><b>Plate Tectonics (late 1960s — McKenzie, Parker, Morgan, Le Pichon):</b> the lithosphere is broken into rigid plates that move over the soft <b>asthenosphere</b>. Seven major plates: Pacific, North American, South American, Eurasian, African, Indo-Australian, Antarctic.</p><ul><li><b>Divergent (constructive):</b> plates move apart — Mid-Atlantic Ridge, East African Rift.</li><li><b>Convergent (destructive):</b> plates collide — ocean–ocean (Mariana Trench, island arcs of Japan), ocean–continent (Andes), continent–continent (Himalaya).</li><li><b>Transform (conservative):</b> plates slide past — San Andreas Fault (USA). Concept of transform faults: J. Tuzo Wilson (1965).</li></ul>',
        hi: '<p><b>महाद्वीपीय विस्थापन (Continental Drift) — अल्फ्रेड वेगनर, 1912; पुस्तक 1915:</b> सभी महाद्वीप पहले एक महा-महाद्वीप <b>पैंजिया (Pangaea)</b> के रूप में जुड़े थे, जिसके चारों ओर एक महासागर <b>पैंथालासा (Panthalassa)</b> था। पैंजिया टूटकर उत्तर में <b>लॉरेशिया</b> और दक्षिण में <b>गोंडवानालैंड</b> बना, जिनके बीच <b>टेथिस सागर</b> था। वेगनर ने विस्थापन के बल <b>ध्रुव-पलायन बल (Polflucht)</b> और <b>ज्वारीय बल</b> बताए — ये बहुत कमज़ोर थे, इसलिए सिद्धांत पहले अस्वीकार हुआ।</p><p><b>प्रमाण:</b> दक्षिण अमेरिका और अफ्रीका की तटरेखा का "जिग-सॉ" मिलान; अटलांटिक के दोनों ओर एक जैसी चट्टानें व जीवाश्म (<i>ग्लोसोप्टेरिस</i> पौधा, <i>मेसोसॉरस</i> सरीसृप); भारत, अफ्रीका, ऑस्ट्रेलिया, दक्षिण अमेरिका में टिलाइट (हिमनदीय निक्षेप); घाना का प्लेसर सोना ब्राज़ील से जुड़ा।</p><p><b>संवहन धारा सिद्धांत (आर्थर होम्स, 1928–29):</b> रेडियोधर्मी क्षय की ऊष्मा से मैंटल में संवहन धाराएँ चलती हैं — इससे गति का संभावित बल मिला।</p><p><b>सागर-नितल प्रसरण (Sea-floor Spreading) — हैरी हेस, 1960–62:</b> मध्य-महासागरीय कटक पर नई महासागरीय पर्पटी बनती है और दोनों ओर खिसकती है; पुरानी पर्पटी खाइयों में धँस जाती है। प्रमाण: कटक के पास चट्टानें सबसे नई, दूर जाने पर पुरानी; दोनों ओर <b>पुराचुंबकीय पट्टियाँ</b> दर्पण-प्रतिबिंब जैसी (वाइन व मैथ्यूज़, 1963); समुद्री तल कहीं भी लगभग 20 करोड़ वर्ष से पुराना नहीं।</p><p><b>प्लेट विवर्तनिकी (Plate Tectonics) — 1960 के दशक का अंत (मैकेंज़ी, पार्कर, मॉर्गन, ले पिचोन):</b> स्थलमंडल कठोर प्लेटों में बँटा है जो नरम <b>दुर्बलतामंडल (Asthenosphere)</b> पर खिसकती हैं। सात बड़ी प्लेटें: प्रशांत, उत्तर अमेरिकी, दक्षिण अमेरिकी, यूरेशियाई, अफ्रीकी, इंडो-ऑस्ट्रेलियाई, अंटार्कटिक।</p><ul><li><b>अपसारी (रचनात्मक) सीमा:</b> प्लेटें दूर जाती हैं — मध्य-अटलांटिक कटक, पूर्वी अफ्रीकी भ्रंश घाटी।</li><li><b>अभिसारी (विनाशी) सीमा:</b> प्लेटें टकराती हैं — महासागर–महासागर (मारियाना खाई, जापान के द्वीप-चाप), महासागर–महाद्वीप (एंडीज़), महाद्वीप–महाद्वीप (हिमालय)।</li><li><b>रूपांतर (संरक्षी) सीमा:</b> प्लेटें एक-दूसरे के बगल से सरकती हैं — सैन एंड्रियास भ्रंश (अमेरिका)। रूपांतर भ्रंश की अवधारणा: जे. टूज़ो विल्सन (1965)।</li></ul>'
      },
      keyPoints: [
        { en: 'Wegener presented drift in 1912; book “The Origin of Continents and Oceans” in 1915.', hi: 'वेगनर ने 1912 में विस्थापन प्रस्तुत किया; पुस्तक "महाद्वीपों एवं महासागरों की उत्पत्ति" 1915 में।' },
        { en: 'Pangaea → Laurasia (N) + Gondwanaland (S), separated by Tethys Sea.', hi: 'पैंजिया → लॉरेशिया (उत्तर) + गोंडवानालैंड (दक्षिण), बीच में टेथिस सागर।' },
        { en: 'Wegener’s forces: pole-fleeing force and tidal force (inadequate).', hi: 'वेगनर के बल: ध्रुव-पलायन बल व ज्वारीय बल (अपर्याप्त)।' },
        { en: 'Holmes (1928–29): mantle convection currents as driving force.', hi: 'होम्स (1928–29): मैंटल की संवहन धाराएँ गति का बल।' },
        { en: 'Hess: sea-floor spreading; Vine & Matthews: magnetic stripes confirm it.', hi: 'हेस: सागर-नितल प्रसरण; वाइन व मैथ्यूज़: चुंबकीय पट्टियों से पुष्टि।' },
        { en: 'Oceanic crust is young (≤ ~200 million years); continental rocks can be ~4 billion years old.', hi: 'महासागरीय पर्पटी नई है (≤ ~20 करोड़ वर्ष); महाद्वीपीय चट्टानें ~400 करोड़ वर्ष तक पुरानी।' },
        { en: 'Divergent = constructive; convergent = destructive; transform = conservative.', hi: 'अपसारी = रचनात्मक; अभिसारी = विनाशी; रूपांतर = संरक्षी।' },
        { en: 'Subduction zone dipping under a trench = Wadati–Benioff zone (deep-focus earthquakes).', hi: 'खाई के नीचे झुका क्षेपण क्षेत्र = वाडाती–बेनिऑफ़ ज़ोन (गहरे केंद्र वाले भूकंप)।' },
        { en: 'Hot spots (Hawaii, Réunion) are fixed plumes; Réunion plume is linked to the Deccan Traps.', hi: 'तप्त स्थल (हवाई, रियूनियन) स्थिर मैंटल प्लूम हैं; दक्कन ट्रैप रियूनियन प्लूम से जुड़ा।' }
      ],
      example: {
        en: 'The Indian plate broke from Gondwanaland, moved north across the Tethys and collided with the Eurasian plate. The Tethys sediments were squeezed up to form the Himalaya — which is still rising, so the Himalaya region has frequent earthquakes.',
        hi: 'भारतीय प्लेट गोंडवानालैंड से अलग होकर टेथिस को पार करते हुए उत्तर की ओर चली और यूरेशियाई प्लेट से टकराई। टेथिस के अवसाद दबकर ऊपर उठे और हिमालय बना — जो आज भी ऊँचा हो रहा है, इसीलिए हिमालय क्षेत्र में भूकंप बार-बार आते हैं।'
      },
      table: {
        title: 'Plate boundaries at a glance',
        head: ['Boundary', 'Movement', 'Landforms', 'Example'],
        rows: [
          ['Divergent (constructive)', 'Apart', 'Mid-ocean ridge, rift valley', 'Mid-Atlantic Ridge, East African Rift'],
          ['Convergent O–O', 'Towards', 'Trench + island arc', 'Mariana Trench, Japan'],
          ['Convergent O–C', 'Towards', 'Trench + fold mountains + volcanoes', 'Andes, Peru–Chile Trench'],
          ['Convergent C–C', 'Towards', 'High fold mountains, no volcanoes', 'Himalaya, Alps'],
          ['Transform (conservative)', 'Side by side', 'Transform fault', 'San Andreas Fault']
        ]
      },
      trick: {
        en: 'Timeline story “W-H-H-V”: Wegener walked (1912) → Holmes heated the pot (1928) → Hess spread the floor (1960) → Vine read the magnetic barcode (1963). Boundary words: “Divergent = Delivers new crust, Convergent = Consumes crust, Transform = just Traffic passing.”',
        hi: 'क्रम-कहानी "W-H-H-V": वेगनर चले (1912) → होम्स ने बर्तन गरम किया (1928) → हेस ने फ़र्श फैलाया (1960) → वाइन ने चुंबकीय बारकोड पढ़ा (1963)। सीमाएँ: "अपसारी = नई पर्पटी देती है, अभिसारी = पर्पटी खाती है, रूपांतर = बस बगल से गुज़रता ट्रैफ़िक।"'
      },
      mindmap: {
        label: 'Mobile Earth',
        children: [
          { label: 'Continental Drift', children: [ { label: 'Wegener 1912' }, { label: 'Pangaea, Tethys' }, { label: 'Fossils, tillite, fit' } ] },
          { label: 'Sea-floor Spreading', children: [ { label: 'Hess 1960–62' }, { label: 'Magnetic stripes' }, { label: 'Young ocean crust' } ] },
          { label: 'Plate Tectonics', children: [ { label: 'Divergent' }, { label: 'Convergent' }, { label: 'Transform' } ] },
          { label: 'Driving force', children: [ { label: 'Holmes convection' }, { label: 'Slab pull / ridge push' } ] }
        ]
      },
      asked: {
        en: 'Direct author–theory questions (Wegener/Hess/Holmes), match plate boundary with example, assertion–reason on sea-floor spreading evidence, chronology of theories, and “which is NOT evidence of continental drift”.',
        hi: 'सिद्धांत–प्रतिपादक पर सीधे प्रश्न (वेगनर/हेस/होम्स), प्लेट सीमा और उदाहरण का सुमेलन, सागर-नितल प्रसरण के प्रमाण पर अभिकथन–कारण, सिद्धांतों का कालक्रम, तथा "कौन-सा महाद्वीपीय विस्थापन का प्रमाण नहीं है"।'
      },
      answer: {
        en: '<p><b>Q: Explain plate tectonics and discuss its role in explaining mountain building and earthquakes.</b></p><p><b>Intro:</b> One line — plate tectonics is the unifying theory that the lithosphere is divided into rigid moving plates; it grew out of Wegener’s drift and Hess’s sea-floor spreading.</p><p><b>1. Background:</b> drift (Wegener 1912), convection (Holmes), sea-floor spreading (Hess), palaeomagnetism (Vine & Matthews).</p><p><b>2. Plates and their motion:</b> lithosphere vs asthenosphere; 7 major plates; driving forces — mantle convection, ridge push, slab pull.</p><p><b>3. Types of boundaries:</b> divergent, convergent (3 sub-types), transform — with landforms and examples.</p><p><b>4. Explaining landforms and hazards:</b> fold mountains (Himalaya), island arcs, trenches, Ring of Fire volcanoes and earthquakes, rift valleys.</p><p><b>5. Indian case:</b> northward drift of the Indian plate, Himalaya formation, seismic zones of India.</p><p><b>Diagram:</b> cross-section showing ridge, spreading, subduction under a trench and a continent; world map of plates.</p><p><b>Conclusion:</b> plate tectonics explains the global distribution of mountains, volcanoes and earthquakes in one framework, though the exact driving mechanism is still debated.</p>',
        hi: '<p><b>प्रश्न: प्लेट विवर्तनिकी को समझाइए तथा पर्वत-निर्माण और भूकंपों की व्याख्या में इसकी भूमिका बताइए।</b></p><p><b>भूमिका:</b> एक पंक्ति — प्लेट विवर्तनिकी एकीकृत सिद्धांत है कि स्थलमंडल कठोर गतिशील प्लेटों में बँटा है; यह वेगनर के विस्थापन और हेस के सागर-नितल प्रसरण से विकसित हुआ।</p><p><b>1. पृष्ठभूमि:</b> विस्थापन (वेगनर 1912), संवहन (होम्स), सागर-नितल प्रसरण (हेस), पुराचुंबकत्व (वाइन व मैथ्यूज़)।</p><p><b>2. प्लेटें और उनकी गति:</b> स्थलमंडल बनाम दुर्बलतामंडल; 7 बड़ी प्लेटें; प्रेरक बल — मैंटल संवहन, कटक धक्का (ridge push), स्लैब खिंचाव (slab pull)।</p><p><b>3. सीमाओं के प्रकार:</b> अपसारी, अभिसारी (3 उप-प्रकार), रूपांतर — स्थलरूप व उदाहरण सहित।</p><p><b>4. स्थलरूपों व आपदाओं की व्याख्या:</b> वलित पर्वत (हिमालय), द्वीप-चाप, खाइयाँ, प्रशांत अग्नि-वलय के ज्वालामुखी व भूकंप, भ्रंश घाटियाँ।</p><p><b>5. भारतीय उदाहरण:</b> भारतीय प्लेट का उत्तर की ओर खिसकना, हिमालय का निर्माण, भारत के भूकंपीय क्षेत्र।</p><p><b>चित्र:</b> कटक, प्रसरण, खाई के नीचे क्षेपण और महाद्वीप दिखाता अनुप्रस्थ काट; प्लेटों का विश्व मानचित्र।</p><p><b>निष्कर्ष:</b> प्लेट विवर्तनिकी पर्वतों, ज्वालामुखियों और भूकंपों के वैश्विक वितरण को एक ढाँचे में समझाती है, यद्यपि प्रेरक बल पर अभी भी बहस है।</p>'
      }
    },
    {
      id: 'g1-t2',
      title: { en: 'Isostasy — Airy, Pratt, Heiskanen', hi: 'समस्थिति (Isostasy) — एयरी, प्रैट, हेस्कानेन' },
      concept: {
        en: '<p><b>Isostasy</b> means “equal standing” — the crust floats on the denser mantle in balance, like ice or wood floating on water. High mountains must be balanced by something below. The word was coined by <b>C.E. Dutton (1889)</b>.</p><p><b>How it started:</b> During the Great Trigonometrical Survey of India (George Everest), the plumb-bob near the Himalaya was pulled towards the mountains <i>less</i> than expected. This meant the Himalaya’s extra mass was “compensated” below. Both <b>Pratt</b> and <b>Airy</b> explained this in <b>1855</b>.</p><ul><li><b>Airy (uniform density, varying thickness):</b> all crustal blocks have the <b>same density</b>; higher blocks sink deeper — “<b>mountains have roots</b>”. Like wooden blocks of different lengths floating in water — the taller block also goes deeper.</li><li><b>Pratt (varying density, uniform depth):</b> the base of all blocks lies at the same <b>level of compensation</b>; mountains are high because they are made of <b>lighter (less dense)</b> rock, oceans are low because their rock is denser. Like bars of different metals of equal weight standing in mercury — the lightest stands tallest.</li><li><b>Heiskanen:</b> combined both — density varies laterally <i>and</i> mountains also have roots. Others who worked on it: Hayford & Bowie, Joly, Holmes.</li></ul><p><b>Isostatic adjustment:</b> when ice sheets melt, land rises slowly (<b>glacio-isostatic rebound</b>) — e.g. Scandinavia and Hudson Bay are still rising after the last Ice Age.</p>',
        hi: '<p><b>समस्थिति (Isostasy)</b> का अर्थ है "समान स्थिति" — पर्पटी अधिक घने मैंटल पर संतुलन में तैरती है, जैसे बर्फ़ या लकड़ी पानी पर। ऊँचे पर्वतों का संतुलन नीचे किसी चीज़ से होना चाहिए। यह शब्द <b>सी.ई. डटन (1889)</b> ने दिया।</p><p><b>शुरुआत कैसे हुई:</b> भारत के महान त्रिकोणमितीय सर्वेक्षण (जॉर्ज एवरेस्ट) के दौरान हिमालय के पास साहुल (plumb-bob) अपेक्षा से <i>कम</i> हिमालय की ओर खिंचा। अर्थात हिमालय का अतिरिक्त भार नीचे "क्षतिपूरित" है। <b>प्रैट</b> और <b>एयरी</b> दोनों ने <b>1855</b> में इसकी व्याख्या दी।</p><ul><li><b>एयरी (समान घनत्व, भिन्न मोटाई):</b> सभी खंडों का <b>घनत्व समान</b>; ऊँचा खंड अधिक गहराई तक धँसा — "<b>पर्वतों की जड़ें होती हैं</b>"। जैसे पानी में अलग-अलग लंबाई के लकड़ी के गुटके — लंबा गुटका ऊपर भी अधिक, नीचे भी अधिक।</li><li><b>प्रैट (भिन्न घनत्व, समान गहराई):</b> सभी खंडों का आधार एक ही <b>क्षतिपूर्ति तल (Level of Compensation)</b> पर; पर्वत ऊँचे हैं क्योंकि वे <b>हल्की (कम घनी)</b> चट्टानों के हैं, महासागर नीचे हैं क्योंकि उनकी चट्टान घनी है। जैसे पारे में खड़ी समान भार की अलग-अलग धातुओं की छड़ें — सबसे हल्की सबसे ऊँची।</li><li><b>हेस्कानेन (Heiskanen):</b> दोनों का मेल — घनत्व पार्श्व में भी बदलता है <i>और</i> पर्वतों की जड़ें भी हैं। अन्य विद्वान: हेफ़र्ड व बोवी, जोली, होम्स।</li></ul><p><b>समस्थैतिक समायोजन:</b> हिमचादर पिघलने पर भूमि धीरे-धीरे ऊपर उठती है (<b>हिमनद-समस्थैतिक उत्थान</b>) — जैसे स्कैंडिनेविया और हडसन खाड़ी हिमयुग के बाद आज भी उठ रहे हैं।</p>'
      },
      keyPoints: [
        { en: 'Term “isostasy” coined by Dutton (1889).', hi: '"समस्थिति" शब्द डटन (1889) ने दिया।' },
        { en: 'Problem noticed in Himalayan plumb-line survey; Airy and Pratt both explained it in 1855.', hi: 'समस्या हिमालय के साहुल सर्वेक्षण में दिखी; एयरी व प्रैट दोनों ने 1855 में व्याख्या दी।' },
        { en: 'Airy: same density, different thickness → mountains have deep roots.', hi: 'एयरी: समान घनत्व, भिन्न मोटाई → पर्वतों की गहरी जड़ें।' },
        { en: 'Pratt: different density, same depth of compensation → higher = lighter.', hi: 'प्रैट: भिन्न घनत्व, समान क्षतिपूर्ति तल → ऊँचा = हल्का।' },
        { en: 'Heiskanen combined Airy and Pratt.', hi: 'हेस्कानेन ने एयरी और प्रैट को मिलाया।' },
        { en: 'Seismic studies show thick crustal roots under mountains — support for Airy.', hi: 'भूकंपीय अध्ययन पर्वतों के नीचे मोटी जड़ें दिखाते हैं — एयरी का समर्थन।' },
        { en: 'Post-glacial rebound (Scandinavia, Hudson Bay) is a living example of isostatic adjustment.', hi: 'हिमोत्तर उत्थान (स्कैंडिनेविया, हडसन खाड़ी) समस्थैतिक समायोजन का जीवित उदाहरण।' }
      ],
      example: {
        en: 'When the thick Pleistocene ice sheet over Scandinavia melted, the load was removed and the land began to rise; the Gulf of Bothnia coast is still rising today. The reverse: building a big dam reservoir adds load and can trigger small earthquakes (reservoir-induced seismicity, e.g. Koyna, Maharashtra, 1967).',
        hi: 'जब स्कैंडिनेविया पर प्लीस्टोसीन की मोटी हिमचादर पिघली, भार हटा और भूमि ऊपर उठने लगी; बोथनिया की खाड़ी का तट आज भी उठ रहा है। उल्टा उदाहरण: बड़े बाँध का जलाशय भार बढ़ाता है और छोटे भूकंप ला सकता है (जलाशय-प्रेरित भूकंपीयता, जैसे कोयना, महाराष्ट्र, 1967)।'
      },
      table: {
        title: 'Airy vs Pratt',
        head: ['', 'Airy', 'Pratt'],
        rows: [
          ['Year', '1855', '1855'],
          ['Density of blocks', 'Uniform', 'Varies (mountains lighter)'],
          ['Thickness / depth', 'Varies — roots under mountains', 'Same depth (level of compensation)'],
          ['Analogy', 'Wooden blocks of different length in water', 'Bars of different metals in mercury'],
          ['Key phrase', '“Mountains have roots”', '“Uniform depth, varying density”']
        ]
      },
      trick: {
        en: '“Airy has Hairy roots” — Airy = roots (same density). “Pratt = Plate of different metals” — Pratt = different density, same depth. Heiskanen = “Hybrid” (both).',
        hi: '"एयरी की जड़ें" — एयरी = जड़ें (समान घनत्व)। "प्रैट = प्लेट में अलग-अलग धातुएँ" — प्रैट = भिन्न घनत्व, समान गहराई। हेस्कानेन = "हाइब्रिड" (दोनों का मेल)।'
      },
      mindmap: {
        label: 'Isostasy',
        children: [
          { label: 'Airy 1855', children: [ { label: 'Same density' }, { label: 'Roots' } ] },
          { label: 'Pratt 1855', children: [ { label: 'Varying density' }, { label: 'Level of compensation' } ] },
          { label: 'Heiskanen', children: [ { label: 'Both combined' } ] },
          { label: 'Adjustment', children: [ { label: 'Glacial rebound' }, { label: 'Reservoir load' } ] }
        ]
      },
      asked: {
        en: 'Match scholar with concept (Airy–roots, Pratt–level of compensation, Dutton–term), assertion–reason on why mountains have roots, and “which statement about Pratt is NOT correct”.',
        hi: 'विद्वान–अवधारणा का सुमेलन (एयरी–जड़ें, प्रैट–क्षतिपूर्ति तल, डटन–शब्द), पर्वतों की जड़ों पर अभिकथन–कारण, और "प्रैट के बारे में कौन-सा कथन सही नहीं है"।'
      },
      answer: {
        en: '<p><b>Q: What is isostasy? Compare the views of Airy and Pratt.</b></p><p><b>Intro:</b> define isostasy as the state of gravitational balance between crust and mantle (Dutton, 1889).</p><p><b>1. Origin of the concept:</b> Himalayan plumb-line deflection anomaly in the Survey of India.</p><p><b>2. Airy’s view:</b> uniform density, roots of mountains, anti-roots under oceans; analogy and diagram.</p><p><b>3. Pratt’s view:</b> varying density, level of compensation; analogy and diagram.</p><p><b>4. Later views:</b> Heiskanen, Hayford & Bowie, Joly, Holmes; modern seismic evidence.</p><p><b>5. Evidence and significance:</b> glacio-isostatic rebound, sediment loading in deltas, link with plate tectonics.</p><p><b>Diagram:</b> two side-by-side sketches — Airy (blocks of equal density, different depth) and Pratt (blocks of different density, flat base). Add a comparison table.</p><p><b>Conclusion:</b> perfect isostasy is rare; the crust is always adjusting, and modern data show a mix of both models.</p>',
        hi: '<p><b>प्रश्न: समस्थिति क्या है? एयरी और प्रैट के विचारों की तुलना कीजिए।</b></p><p><b>भूमिका:</b> समस्थिति को पर्पटी और मैंटल के बीच गुरुत्वीय संतुलन की अवस्था के रूप में परिभाषित करें (डटन, 1889)।</p><p><b>1. अवधारणा की उत्पत्ति:</b> भारतीय सर्वेक्षण में हिमालय के पास साहुल-विचलन की विसंगति।</p><p><b>2. एयरी का मत:</b> समान घनत्व, पर्वतों की जड़ें, महासागरों के नीचे प्रति-जड़ें; उपमा व चित्र।</p><p><b>3. प्रैट का मत:</b> भिन्न घनत्व, क्षतिपूर्ति तल; उपमा व चित्र।</p><p><b>4. बाद के मत:</b> हेस्कानेन, हेफ़र्ड व बोवी, जोली, होम्स; आधुनिक भूकंपीय प्रमाण।</p><p><b>5. प्रमाण व महत्व:</b> हिमनद-समस्थैतिक उत्थान, डेल्टा में अवसाद-भार, प्लेट विवर्तनिकी से संबंध।</p><p><b>चित्र:</b> साथ-साथ दो रेखाचित्र — एयरी (समान घनत्व, भिन्न गहराई) और प्रैट (भिन्न घनत्व, समतल आधार)। तुलना-सारणी जोड़ें।</p><p><b>निष्कर्ष:</b> पूर्ण समस्थिति दुर्लभ है; पर्पटी सदा समायोजित होती रहती है, और आधुनिक आँकड़े दोनों मॉडलों का मिश्रण दिखाते हैं।</p>'
      }
    },
    {
      id: 'g1-t3',
      title: { en: 'Earth’s Interior & Seismic Discontinuities', hi: 'पृथ्वी की आंतरिक संरचना एवं भूकंपीय असंबद्धताएँ' },
      concept: {
        en: '<p>We cannot dig deep, so we “X-ray” the Earth with <b>earthquake (seismic) waves</b>. Their speed changes when they enter a layer of different density, and they bend or stop — this tells us the layers.</p><ul><li><b>P-waves (primary):</b> fastest, travel through solid, liquid and gas (push–pull / longitudinal).</li><li><b>S-waves (secondary):</b> slower, travel only through solids (side-to-side / transverse). They do not pass through the outer core → <b>outer core is liquid</b>.</li><li><b>L-waves (surface):</b> slowest, most destructive, travel along the surface.</li></ul><p><b>Shadow zone:</b> between about 105° and 145° from the epicentre no direct P or S waves are recorded; beyond 105° S-waves are not recorded at all.</p><p><b>Layers and discontinuities (from top):</b></p><ul><li><b>Crust:</b> ~5 km thick under oceans, ~30–35 km under continents, up to ~70 km under big mountains. Upper crust granitic (<b>Sial</b>), lower crust basaltic (<b>Sima</b>) — separated by <b>Conrad discontinuity</b>.</li><li><b>Mohorovičić (Moho) discontinuity (1909):</b> crust–mantle boundary.</li><li><b>Mantle:</b> up to ~2900 km. Upper part has the soft <b>asthenosphere</b> (low-velocity zone, ~100–400 km), source of magma. Upper and lower mantle separated by a transition zone (Indian books: <b>Repetti discontinuity</b>, ~700 km).</li><li><b>Gutenberg discontinuity (~2900 km, 1914):</b> mantle–core boundary.</li><li><b>Outer core:</b> liquid, iron–nickel (<b>Nife</b>) — movement here creates Earth’s magnetic field.</li><li><b>Lehmann discontinuity (~5150 km, 1936, Inge Lehmann):</b> outer–inner core boundary.</li><li><b>Inner core:</b> solid (due to huge pressure), up to the centre at ~6371 km.</li></ul><p>Sial–Sima–Nife names were given by <b>Eduard Suess</b>. Lithosphere = crust + uppermost rigid mantle (~100 km).</p>',
        hi: '<p>हम गहरी खुदाई नहीं कर सकते, इसलिए <b>भूकंपीय तरंगों</b> से पृथ्वी का "एक्स-रे" करते हैं। अलग घनत्व वाली परत में जाते ही इनकी गति बदलती है, ये मुड़ती या रुक जाती हैं — इससे परतों का पता चलता है।</p><ul><li><b>P-तरंगें (प्राथमिक):</b> सबसे तेज़, ठोस, द्रव और गैस तीनों में चलती हैं (धक्का–खिंचाव / अनुदैर्ध्य)।</li><li><b>S-तरंगें (द्वितीयक):</b> धीमी, केवल ठोस में चलती हैं (अनुप्रस्थ)। ये बाह्य क्रोड से नहीं गुज़रतीं → <b>बाह्य क्रोड द्रव है</b>।</li><li><b>L-तरंगें (धरातलीय):</b> सबसे धीमी, सबसे विनाशकारी, सतह के साथ चलती हैं।</li></ul><p><b>छाया क्षेत्र (Shadow Zone):</b> अधिकेंद्र से लगभग 105° से 145° के बीच कोई सीधी P या S तरंग दर्ज नहीं होती; 105° के बाद S-तरंगें बिल्कुल दर्ज नहीं होतीं।</p><p><b>परतें और असंबद्धताएँ (ऊपर से):</b></p><ul><li><b>पर्पटी (Crust):</b> महासागरों के नीचे ~5 किमी, महाद्वीपों के नीचे ~30–35 किमी, बड़े पर्वतों के नीचे ~70 किमी तक। ऊपरी पर्पटी ग्रेनाइटी (<b>सियाल</b>), निचली बेसाल्टी (<b>सीमा</b>) — बीच में <b>कोनराड असंबद्धता</b>।</li><li><b>मोहोरोविचिक (मोहो) असंबद्धता (1909):</b> पर्पटी–मैंटल सीमा।</li><li><b>मैंटल:</b> ~2900 किमी तक। ऊपरी भाग में नरम <b>दुर्बलतामंडल</b> (निम्न-वेग क्षेत्र, ~100–400 किमी), मैग्मा का स्रोत। ऊपरी व निचले मैंटल के बीच संक्रमण क्षेत्र (भारतीय पुस्तकों में <b>रेपेटी असंबद्धता</b>, ~700 किमी)।</li><li><b>गुटेनबर्ग असंबद्धता (~2900 किमी, 1914):</b> मैंटल–क्रोड सीमा।</li><li><b>बाह्य क्रोड:</b> द्रव, लोहा–निकल (<b>निफ़े</b>) — यहाँ की गति से पृथ्वी का चुंबकीय क्षेत्र बनता है।</li><li><b>लेहमन असंबद्धता (~5150 किमी, 1936, इंगे लेहमन):</b> बाह्य–आंतरिक क्रोड सीमा।</li><li><b>आंतरिक क्रोड:</b> ठोस (अत्यधिक दबाव के कारण), केंद्र ~6371 किमी तक।</li></ul><p>सियाल–सीमा–निफ़े नाम <b>एडुअर्ड स्वेस</b> ने दिए। स्थलमंडल = पर्पटी + सबसे ऊपरी कठोर मैंटल (~100 किमी)।</p>'
      },
      keyPoints: [
        { en: 'Order of discontinuities downwards: Conrad → Moho → Repetti → Gutenberg → Lehmann.', hi: 'असंबद्धताओं का क्रम (नीचे की ओर): कोनराड → मोहो → रेपेटी → गुटेनबर्ग → लेहमन।' },
        { en: 'Moho (1909) = crust/mantle; Gutenberg (~2900 km) = mantle/core; Lehmann (~5150 km) = outer/inner core.', hi: 'मोहो (1909) = पर्पटी/मैंटल; गुटेनबर्ग (~2900 किमी) = मैंटल/क्रोड; लेहमन (~5150 किमी) = बाह्य/आंतरिक क्रोड।' },
        { en: 'S-waves cannot pass through liquid → outer core is liquid.', hi: 'S-तरंगें द्रव से नहीं गुज़रतीं → बाह्य क्रोड द्रव है।' },
        { en: 'Asthenosphere = low-velocity, partly molten zone in upper mantle; plates glide on it.', hi: 'दुर्बलतामंडल = ऊपरी मैंटल का निम्न-वेग, आंशिक पिघला क्षेत्र; प्लेटें इस पर सरकती हैं।' },
        { en: 'Sial (Si+Al), Sima (Si+Mg), Nife (Ni+Fe) — Suess.', hi: 'सियाल (Si+Al), सीमा (Si+Mg), निफ़े (Ni+Fe) — स्वेस।' },
        { en: 'Shadow zone ~105°–145°; Earth’s mean radius ~6371 km.', hi: 'छाया क्षेत्र ~105°–145°; पृथ्वी की औसत त्रिज्या ~6371 किमी।' },
        { en: 'Density and temperature both increase with depth; inner core is solid due to pressure.', hi: 'गहराई के साथ घनत्व और तापमान दोनों बढ़ते हैं; दबाव के कारण आंतरिक क्रोड ठोस है।' }
      ],
      example: {
        en: 'Indirect sources: seismic waves, meteorites (iron meteorites suggest an iron core), gravity anomalies, magnetic field, volcanic eruptions. Direct sources are limited: the deepest drill hole (Kola Superdeep Borehole, Russia) reached only ~12 km.',
        hi: 'अप्रत्यक्ष स्रोत: भूकंपीय तरंगें, उल्कापिंड (लौह उल्कापिंड लौह क्रोड का संकेत देते हैं), गुरुत्व विसंगतियाँ, चुंबकीय क्षेत्र, ज्वालामुखी उद्गार। प्रत्यक्ष स्रोत सीमित: सबसे गहरा बोरहोल (कोला सुपरडीप, रूस) केवल ~12 किमी तक पहुँचा।'
      },
      table: {
        title: 'Discontinuities',
        head: ['Discontinuity', 'Separates', 'Approx. depth'],
        rows: [
          ['Conrad', 'Upper crust (Sial) / lower crust (Sima)', 'Within continental crust'],
          ['Mohorovičić (1909)', 'Crust / mantle', '~5 km (ocean) to ~35 km (continent)'],
          ['Repetti', 'Upper / lower mantle', '~700 km'],
          ['Gutenberg (1914)', 'Mantle / outer core', '~2900 km'],
          ['Lehmann (1936)', 'Outer core / inner core', '~5150 km']
        ]
      },
      trick: {
        en: '“Cute Monkeys Run, Getting Lemons” = Conrad, Moho, Repetti, Gutenberg, Lehmann (top to bottom). Depth trick for Moho–Gutenberg–Lehmann: “35 – 2900 – 5150”. S-waves are “Solid-only” waves.',
        hi: '"Cute Monkeys Run, Getting Lemons" = कोनराड, मोहो, रेपेटी, गुटेनबर्ग, लेहमन (ऊपर से नीचे)। गहराई: "35 – 2900 – 5150"। S-तरंग = "Solid-only" (केवल ठोस) तरंग।'
      },
      mindmap: {
        label: 'Earth’s Interior',
        children: [
          { label: 'Crust', children: [ { label: 'Sial / Sima' }, { label: 'Conrad' } ] },
          { label: 'Mantle', children: [ { label: 'Moho on top' }, { label: 'Asthenosphere' }, { label: 'Repetti' } ] },
          { label: 'Core', children: [ { label: 'Gutenberg on top' }, { label: 'Outer liquid' }, { label: 'Lehmann' }, { label: 'Inner solid' } ] },
          { label: 'Seismic waves', children: [ { label: 'P all media' }, { label: 'S solids only' }, { label: 'Shadow 105°–145°' } ] }
        ]
      },
      asked: {
        en: 'Arrange discontinuities by depth; match discontinuity with the layers it separates; assertion–reason on S-wave shadow and liquid outer core; Sial/Sima/Nife composition.',
        hi: 'असंबद्धताओं को गहराई के क्रम में लगाना; असंबद्धता व उसके द्वारा अलग परतों का सुमेलन; S-तरंग छाया व द्रव बाह्य क्रोड पर अभिकथन–कारण; सियाल/सीमा/निफ़े का संघटन।'
      },
      answer: {
        en: '<p><b>Q: Describe the interior structure of the Earth on the basis of seismic evidence.</b></p><p><b>Intro:</b> direct observation is impossible beyond a few km; seismology is our main tool.</p><p><b>1. Sources of information:</b> direct (mines, drilling, volcanic material) and indirect (seismic waves, meteorites, gravity, magnetism).</p><p><b>2. Seismic waves and their behaviour:</b> P, S, L waves; reflection, refraction; shadow zone.</p><p><b>3. Layers:</b> crust (Sial, Sima), mantle (lithosphere, asthenosphere, lower mantle), core (outer liquid, inner solid) — with thickness and composition.</p><p><b>4. Discontinuities:</b> Conrad, Moho, Repetti, Gutenberg, Lehmann with depths.</p><p><b>5. Physical conditions:</b> increase of temperature, pressure and density with depth; origin of geomagnetism.</p><p><b>Diagram:</b> concentric section of the Earth with layers and depths, plus a sketch of P/S wave paths and the shadow zone.</p><p><b>Conclusion:</b> the layered Earth explains plate movement, volcanism and the magnetic field.</p>',
        hi: '<p><b>प्रश्न: भूकंपीय प्रमाणों के आधार पर पृथ्वी की आंतरिक संरचना का वर्णन कीजिए।</b></p><p><b>भूमिका:</b> कुछ किमी से नीचे प्रत्यक्ष अवलोकन असंभव है; भूकंप विज्ञान मुख्य साधन है।</p><p><b>1. सूचना के स्रोत:</b> प्रत्यक्ष (खदानें, वेधन, ज्वालामुखी पदार्थ) और अप्रत्यक्ष (भूकंपीय तरंगें, उल्कापिंड, गुरुत्व, चुंबकत्व)।</p><p><b>2. भूकंपीय तरंगें व उनका व्यवहार:</b> P, S, L तरंगें; परावर्तन, अपवर्तन; छाया क्षेत्र।</p><p><b>3. परतें:</b> पर्पटी (सियाल, सीमा), मैंटल (स्थलमंडल, दुर्बलतामंडल, निचला मैंटल), क्रोड (बाह्य द्रव, आंतरिक ठोस) — मोटाई व संघटन सहित।</p><p><b>4. असंबद्धताएँ:</b> कोनराड, मोहो, रेपेटी, गुटेनबर्ग, लेहमन — गहराई सहित।</p><p><b>5. भौतिक दशाएँ:</b> गहराई के साथ ताप, दाब व घनत्व में वृद्धि; भू-चुंबकत्व की उत्पत्ति।</p><p><b>चित्र:</b> परतों व गहराइयों सहित पृथ्वी का संकेंद्री काट, और P/S तरंग पथ व छाया क्षेत्र का रेखाचित्र।</p><p><b>निष्कर्ष:</b> परतदार पृथ्वी प्लेट गति, ज्वालामुखी और चुंबकीय क्षेत्र की व्याख्या करती है।</p>'
      }
    },
    {
      id: 'g1-t4',
      title: { en: 'Endogenetic Forces: Folding, Faulting, Mountain Building, Earthquakes & Volcanoes', hi: 'अंतर्जात बल: वलन, भ्रंशन, पर्वत-निर्माण, भूकंप एवं ज्वालामुखी' },
      concept: {
        en: '<p><b>Endogenetic forces</b> come from inside the Earth. Slow ones = <b>diastrophism</b>: <b>epeirogenic</b> (continent-building — slow vertical uplift/subsidence of large areas) and <b>orogenic</b> (mountain-building — horizontal compression or tension). Sudden ones = earthquakes and volcanoes.</p><p><b>Folding</b> (compression): <b>anticline</b> (up-fold), <b>syncline</b> (down-fold); types — symmetrical, asymmetrical, overturned, recumbent, isoclinal; a recumbent fold broken and pushed far forward is a <b>nappe</b>.</p><p><b>Faulting</b> (rocks break and move): normal fault (tension), reverse/thrust fault (compression), strike-slip fault (sideways). Block raised between two faults = <b>horst</b> (block mountain — Vosges, Black Forest); block dropped = <b>graben/rift valley</b> (Rhine valley, Narmada & Tapi valleys, East African Rift).</p><p><b>Theories of mountain building:</b> Kober’s <b>geosynclinal theory</b> (orogen squeezed between two rigid forelands called kratogens; median mass between ranges), Jeffreys’ <b>thermal contraction</b>, Daly’s <b>sliding</b> theory, Joly’s <b>radioactivity</b> (thermal cycles) theory, Holmes’ <b>convection current</b> theory, and finally <b>plate tectonics</b> (accepted today).</p><p><b>Ages of fold mountains (old → young):</b> Precambrian (Aravalli) → Caledonian (Scottish highlands, Scandinavian mountains) → Hercynian/Variscan (Urals, Appalachians in part) → Alpine/Tertiary (Himalaya, Alps, Andes, Rockies).</p><p><b>Earthquakes:</b> sudden release of energy along faults. <b>Focus/hypocentre</b> = point of origin inside the Earth; <b>epicentre</b> = point on the surface directly above. Magnitude — <b>Richter scale</b> (C.F. Richter, 1935), logarithmic: +1 = 10× wave amplitude (~32× energy). Intensity (damage) — <b>Modified Mercalli</b> scale (I–XII). About 2/3 of earthquakes occur in the <b>Circum-Pacific belt</b>, next is the Mid-Continental (Alpine–Himalayan) belt.</p><p><b>Volcanoes:</b> magma reaching the surface. Types by shape — <b>shield</b> (gentle, basaltic, Mauna Loa), <b>composite/strato</b> (layers of lava + ash, Fuji, Vesuvius), <b>cinder cone</b>, <b>caldera</b> (collapsed crater, Krakatoa). Eruption styles (quiet → violent): Hawaiian → Strombolian → Vulcanian → Pelean (nuée ardente) → Plinian. <b>Fissure eruptions</b> make lava plateaus (Deccan Traps, Columbia Plateau). Intrusive forms: <b>batholith</b> (largest, dome-shaped), <b>laccolith</b> (mushroom/dome), <b>lopolith</b> (saucer), <b>phacolith</b> (lens in fold crests/troughs), <b>sill</b> (horizontal sheet), <b>dyke</b> (vertical wall).</p>',
        hi: '<p><b>अंतर्जात बल (Endogenetic forces)</b> पृथ्वी के भीतर से आते हैं। धीमे बल = <b>पटल-विरूपण (Diastrophism)</b>: <b>महाद्वीप-निर्माणकारी (Epeirogenic)</b> — बड़े क्षेत्रों का धीमा ऊर्ध्वाधर उत्थान/अवतलन, और <b>पर्वत-निर्माणकारी (Orogenic)</b> — क्षैतिज संपीडन या तनाव। आकस्मिक बल = भूकंप और ज्वालामुखी।</p><p><b>वलन (Folding)</b> (संपीडन से): <b>अपनति (Anticline)</b> — ऊपर उठा मोड़, <b>अभिनति (Syncline)</b> — नीचे धँसा मोड़; प्रकार — सममित, असममित, उलटा (overturned), परिवलित (recumbent), समनत (isoclinal); टूटकर दूर तक धकेला गया परिवलित वलन = <b>ग्रीवाखंड (Nappe)</b>।</p><p><b>भ्रंशन (Faulting)</b> (चट्टानें टूटकर खिसकती हैं): सामान्य भ्रंश (तनाव), उत्क्रम/क्षेप भ्रंश (संपीडन), नतिलंब-सर्पी (strike-slip) भ्रंश (बगल में)। दो भ्रंशों के बीच ऊपर उठा खंड = <b>होर्स्ट</b> (ब्लॉक पर्वत — वॉस्जेस, ब्लैक फ़ॉरेस्ट); नीचे धँसा खंड = <b>ग्राबेन/भ्रंश घाटी</b> (राइन घाटी, नर्मदा व तापी घाटियाँ, पूर्वी अफ्रीकी भ्रंश घाटी)।</p><p><b>पर्वत-निर्माण के सिद्धांत:</b> कोबर का <b>भू-अभिनति सिद्धांत</b> (दो कठोर अग्रभूमियों — क्रेटोजन — के बीच दबकर ओरोजन बनता है; श्रेणियों के बीच मध्य-पिंड), जेफ़्रीज़ का <b>तापीय संकुचन</b>, डेली का <b>सर्पण (sliding)</b>, जोली का <b>रेडियोधर्मिता</b> (तापीय चक्र) सिद्धांत, होम्स का <b>संवहन धारा</b> सिद्धांत, और अंततः <b>प्लेट विवर्तनिकी</b> (आज मान्य)।</p><p><b>वलित पर्वतों की आयु (पुराने → नए):</b> प्री-कैम्ब्रियन (अरावली) → कैलेडोनियन (स्कॉटलैंड, स्कैंडिनेविया के पर्वत) → हर्सीनियन/वैरिस्कन (यूराल, आंशिक रूप से अप्लेशियन) → अल्पाइन/तृतीयक (हिमालय, आल्प्स, एंडीज़, रॉकीज़)।</p><p><b>भूकंप:</b> भ्रंशों के साथ ऊर्जा का अचानक मुक्त होना। <b>उद्गम केंद्र (Focus/Hypocentre)</b> = पृथ्वी के अंदर उत्पत्ति बिंदु; <b>अधिकेंद्र (Epicentre)</b> = उसके ठीक ऊपर सतह का बिंदु। परिमाण — <b>रिक्टर स्केल</b> (सी.एफ़. रिक्टर, 1935), लघुगणकीय: +1 = 10 गुना तरंग आयाम (~32 गुना ऊर्जा)। तीव्रता (क्षति) — <b>संशोधित मरकेली</b> स्केल (I–XII)। लगभग 2/3 भूकंप <b>परि-प्रशांत पेटी</b> में, दूसरे स्थान पर मध्य-महाद्वीपीय (आल्प्स–हिमालय) पेटी।</p><p><b>ज्वालामुखी:</b> मैग्मा का सतह पर पहुँचना। आकार के अनुसार — <b>शील्ड</b> (कम ढाल, बेसाल्टी, मौना लोआ), <b>मिश्रित/स्तरित (Composite)</b> (लावा + राख की परतें, फ़ूजी, विसुवियस), <b>सिंडर शंकु</b>, <b>काल्डेरा</b> (धँसा हुआ क्रेटर, क्राकाटोआ)। उद्गार शैली (शांत → प्रचंड): हवाईयन → स्ट्रॉम्बोलियन → वल्कैनियन → पीलियन (न्यूए आर्डेंट) → प्लिनियन। <b>दरारी उद्गार (Fissure eruption)</b> से लावा पठार बनते हैं (दक्कन ट्रैप, कोलंबिया पठार)। अंतर्वेधी रूप: <b>बैथोलिथ</b> (सबसे बड़ा, गुंबदाकार), <b>लैकोलिथ</b> (छत्रक/गुंबद), <b>लोपोलिथ</b> (तश्तरी), <b>फैकोलिथ</b> (वलनों के शीर्ष/गर्त में लेंस), <b>सिल</b> (क्षैतिज परत), <b>डाइक</b> (ऊर्ध्वाधर दीवार)।</p>'
      },
      keyPoints: [
        { en: 'Epeirogenic = vertical, continent-building; orogenic = horizontal, mountain-building.', hi: 'महाद्वीप-निर्माणकारी = ऊर्ध्वाधर; पर्वत-निर्माणकारी = क्षैतिज।' },
        { en: 'Horst = raised block (block mountain); graben = sunken block (rift valley).', hi: 'होर्स्ट = उठा खंड (ब्लॉक पर्वत); ग्राबेन = धँसा खंड (भ्रंश घाटी)।' },
        { en: 'Kober: geosyncline (orogen) between kratogens (rigid forelands).', hi: 'कोबर: क्रेटोजन (कठोर अग्रभूमि) के बीच भू-अभिनति (ओरोजन)।' },
        { en: 'Orogeny order: Caledonian → Hercynian → Alpine; Aravalli is older (Precambrian).', hi: 'पर्वत-निर्माण क्रम: कैलेडोनियन → हर्सीनियन → अल्पाइन; अरावली इनसे पुरानी (प्री-कैम्ब्रियन)।' },
        { en: 'Richter (1935) measures magnitude; Mercalli measures intensity.', hi: 'रिक्टर (1935) परिमाण मापता है; मरकेली तीव्रता मापता है।' },
        { en: 'Circum-Pacific “Ring of Fire” has ~2/3 of world’s earthquakes and most active volcanoes.', hi: 'परि-प्रशांत "अग्नि-वलय" में विश्व के ~2/3 भूकंप व अधिकांश सक्रिय ज्वालामुखी।' },
        { en: 'Stromboli = “Lighthouse of the Mediterranean”; Barren Island (Andaman) = India’s only active volcano.', hi: 'स्ट्रॉम्बोली = "भूमध्य सागर का प्रकाश-स्तंभ"; बैरन द्वीप (अंडमान) = भारत का एकमात्र सक्रिय ज्वालामुखी।' },
        { en: 'Sill = horizontal intrusion; dyke = vertical; laccolith = dome; lopolith = saucer.', hi: 'सिल = क्षैतिज अंतर्वेधन; डाइक = ऊर्ध्वाधर; लैकोलिथ = गुंबद; लोपोलिथ = तश्तरी।' }
      ],
      example: {
        en: 'The Narmada and Tapi flow west through rift valleys (grabens), which is why they form estuaries, not deltas. The Satpura is often described as a block mountain (horst) between them. The 2001 Bhuj earthquake (Gujarat) and the 2015 Gorkha earthquake (Nepal) show intraplate and plate-boundary seismicity respectively.',
        hi: 'नर्मदा और तापी भ्रंश घाटियों (ग्राबेन) में पश्चिम की ओर बहती हैं, इसलिए ये डेल्टा नहीं, ज्वारनदमुख (estuary) बनाती हैं। इनके बीच सतपुड़ा को प्रायः ब्लॉक पर्वत (होर्स्ट) कहा जाता है। 2001 भुज भूकंप (गुजरात) अंतःप्लेट और 2015 गोरखा भूकंप (नेपाल) प्लेट-सीमा भूकंपीयता के उदाहरण हैं।'
      },
      table: {
        title: 'Volcano types by shape',
        head: ['Type', 'Lava / material', 'Slope', 'Example'],
        rows: [
          ['Shield', 'Fluid basaltic lava', 'Very gentle, broad', 'Mauna Loa (Hawaii)'],
          ['Composite (strato)', 'Alternate lava + ash', 'Steep, conical', 'Fuji, Vesuvius'],
          ['Cinder cone', 'Ash, cinders', 'Steep, small', 'Parícutin (Mexico)'],
          ['Caldera', 'Collapse after explosive eruption', 'Big depression', 'Krakatoa'],
          ['Fissure / flood basalt', 'Very fluid basalt from cracks', 'Flat plateau', 'Deccan Traps']
        ]
      },
      trick: {
        en: 'Intrusions: “SILL lies like a SLEEPING person (horizontal), DYKE stands like a guard (vertical), LACcolith = LAkhs of mushrooms (dome), LOPolith = LOw plate (saucer).” Orogeny order: “Cats Have Antlers?” — Caledonian, Hercynian, Alpine.',
        hi: 'अंतर्वेधन: "सिल सोया हुआ (क्षैतिज), डाइक खड़ा पहरेदार (ऊर्ध्वाधर), लैकोलिथ = छतरीदार कुकुरमुत्ता (गुंबद), लोपोलिथ = नीची थाली (तश्तरी)।" पर्वत-क्रम: "C-H-A — चाय (CHAi)" = कैलेडोनियन, हर्सीनियन, अल्पाइन।'
      },
      mindmap: {
        label: 'Endogenetic Forces',
        children: [
          { label: 'Diastrophism', children: [ { label: 'Epeirogenic' }, { label: 'Orogenic' }, { label: 'Folds / Faults' } ] },
          { label: 'Mountain theories', children: [ { label: 'Kober geosyncline' }, { label: 'Jeffreys contraction' }, { label: 'Holmes convection' }, { label: 'Plate tectonics' } ] },
          { label: 'Earthquakes', children: [ { label: 'Focus / Epicentre' }, { label: 'Richter / Mercalli' }, { label: 'Pacific belt' } ] },
          { label: 'Volcanoes', children: [ { label: 'Shield / Composite' }, { label: 'Intrusions' }, { label: 'Ring of Fire' } ] }
        ]
      },
      asked: {
        en: 'Match intrusive forms with shapes, match theory with author (Kober, Jeffreys, Daly, Joly), chronology of orogenies, assertion–reason on Richter scale logarithm, and NOT-type on volcano examples.',
        hi: 'अंतर्वेधी रूप व आकार का सुमेलन, सिद्धांत–प्रतिपादक (कोबर, जेफ़्रीज़, डेली, जोली), पर्वत-निर्माण का कालक्रम, रिक्टर स्केल के लघुगणक पर अभिकथन–कारण, ज्वालामुखी उदाहरणों पर "सही नहीं" प्रकार।'
      },
      answer: {
        en: '<p><b>Q: Critically examine Kober’s geosynclinal theory of mountain building.</b> (Same frame works for any mountain-building theory.)</p><p><b>Intro:</b> mountains are built by endogenetic forces; several theories tried to explain them before plate tectonics.</p><p><b>1. Basic premise:</b> geosyncline = long, shallow, subsiding sea; sediments accumulate; rigid forelands = kratogens.</p><p><b>2. Stages:</b> lithogenesis (sedimentation), orogenesis (compression by moving forelands, folding into two marginal ranges — Randketten), gliptogenesis (uplift and erosion).</p><p><b>3. Explanation of features:</b> median mass (Zwischengebirge) e.g. Tibet between Himalaya and Kunlun, Hungarian plain between Carpathians and Dinaric Alps.</p><p><b>4. Criticism:</b> force for moving kratogens not explained; cannot explain all ranges’ shapes; better explained by plate tectonics.</p><p><b>5. Comparison:</b> brief note on Jeffreys, Daly, Holmes and plate tectonics.</p><p><b>Diagram:</b> sketch of geosyncline between two kratogens → two marginal ranges with median mass.</p><p><b>Conclusion:</b> Kober’s ideas of geosyncline and forelands are absorbed into plate tectonics, which now gives the force (plate convergence).</p>',
        hi: '<p><b>प्रश्न: कोबर के पर्वत-निर्माण के भू-अभिनति सिद्धांत की आलोचनात्मक समीक्षा कीजिए।</b> (यही ढाँचा किसी भी पर्वत-निर्माण सिद्धांत पर लागू।)</p><p><b>भूमिका:</b> पर्वत अंतर्जात बलों से बनते हैं; प्लेट विवर्तनिकी से पहले कई सिद्धांतों ने इन्हें समझाने का प्रयास किया।</p><p><b>1. मूल आधार:</b> भू-अभिनति = लंबा, उथला, धँसता सागर; अवसाद जमा होते हैं; कठोर अग्रभूमि = क्रेटोजन।</p><p><b>2. अवस्थाएँ:</b> शैल-निर्माण (अवसादन), पर्वत-निर्माण (अग्रभूमियों के खिसकने से संपीडन, दो सीमांत श्रेणियों — रैंडकेटेन — में वलन), उत्थान व अपरदन।</p><p><b>3. स्थलरूपों की व्याख्या:</b> मध्य-पिंड (Zwischengebirge) — जैसे हिमालय और कुनलुन के बीच तिब्बत, कार्पेथियन व दिनारिक आल्प्स के बीच हंगरी का मैदान।</p><p><b>4. आलोचना:</b> क्रेटोजन को खिसकाने वाला बल स्पष्ट नहीं; सभी श्रेणियों के आकार की व्याख्या नहीं; प्लेट विवर्तनिकी बेहतर व्याख्या देती है।</p><p><b>5. तुलना:</b> जेफ़्रीज़, डेली, होम्स और प्लेट विवर्तनिकी पर संक्षिप्त टिप्पणी।</p><p><b>चित्र:</b> दो क्रेटोजन के बीच भू-अभिनति → मध्य-पिंड सहित दो सीमांत श्रेणियाँ।</p><p><b>निष्कर्ष:</b> कोबर की भू-अभिनति व अग्रभूमि की धारणाएँ प्लेट विवर्तनिकी में समाहित हो गईं, जो अब बल (प्लेट अभिसरण) भी देती है।</p>'
      }
    },
    {
      id: 'g1-t5',
      title: { en: 'Cycle of Erosion — Davis, Penck, King, Hack', hi: 'अपरदन चक्र — डेविस, पेंक, किंग, हैक' },
      concept: {
        en: '<p><b>W.M. Davis — Geographical Cycle (1899):</b> “Landscape is a function of <b>structure, process and stage</b>.” A land mass is uplifted quickly, then stands still while rivers wear it down through stages of <b>youth</b> (V-shaped valleys, waterfalls, rapids), <b>maturity</b> (maximum relief, meanders, flood plains begin) and <b>old age</b> (broad flat valleys, ox-bow lakes). The end-product is an almost flat <b>peneplain</b> with a few resistant residual hills called <b>monadnocks</b>. Slopes become gentler with time — <b>slope decline</b>. If the land is uplifted again before the cycle ends, the cycle restarts — <b>rejuvenation</b> (signs: knickpoints, incised meanders, river terraces, paired terraces). Davis also gave an arid cycle and was best suited to humid temperate lands.</p><p><b>Walther Penck — Morphological Analysis (1924, published after his death):</b> uplift and erosion happen <b>at the same time</b>, so landforms depend on the <b>ratio of rate of uplift to rate of erosion</b>. Phases: <b>Aufsteigende Entwicklung</b> (waxing — uplift faster than erosion, convex slopes), <b>Gleichförmige Entwicklung</b> (uniform — both equal, straight slopes), <b>Absteigende Entwicklung</b> (waning — erosion faster, concave slopes). Starts with a <b>Primärrumpf</b> (primary surface) and ends in an <b>Endrumpf</b>. Slopes evolve by <b>slope replacement</b>. He explained <b>Piedmonttreppen</b> (piedmont benchlands — step-like surfaces).</p><p><b>L.C. King — Pediplanation (1948, 1953):</b> for semi-arid and savanna lands. Slopes retreat <b>parallel</b> to themselves (<b>parallel retreat</b> / scarp retreat), leaving a gently sloping rock surface called a <b>pediment</b> at the foot. Many pediments join into a <b>pediplain</b>, with isolated steep hills called <b>inselbergs</b> (bornhardts). His standard hillslope: crest (waxing), scarp (free face), debris slope, pediment (waning).</p><p><b>J.T. Hack — Dynamic Equilibrium (1960):</b> landscapes adjust to rock resistance and process; once in balance they keep their form while being lowered. <b>Time-independent</b> — no stages, no end-product. Built on G.K. Gilbert’s earlier ideas.</p>',
        hi: '<p><b>डब्ल्यू.एम. डेविस — भौगोलिक चक्र (1899):</b> "स्थलरूप <b>संरचना, प्रक्रम और अवस्था</b> का फलन है।" भूखंड का तेज़ी से उत्थान होता है, फिर वह स्थिर रहता है और नदियाँ उसे <b>युवावस्था</b> (V-आकार घाटियाँ, जलप्रपात, क्षिप्रिकाएँ), <b>प्रौढ़ावस्था</b> (अधिकतम उच्चावच, विसर्प, बाढ़ मैदान की शुरुआत) और <b>वृद्धावस्था</b> (चौड़ी समतल घाटियाँ, गोखुर झीलें) से गुज़ारते हुए घिसती हैं। अंतिम रूप लगभग समतल <b>समप्राय मैदान (Peneplain)</b> होता है, जिस पर कुछ कठोर अवशिष्ट पहाड़ियाँ — <b>मोनाडनॉक</b> — रह जाती हैं। समय के साथ ढाल धीमे होते जाते हैं — <b>ढाल-ह्रास (Slope decline)</b>। चक्र पूरा होने से पहले पुनः उत्थान हो तो चक्र नए सिरे से शुरू — <b>पुनर्युवन (Rejuvenation)</b> (संकेत: निक-पॉइंट, कटे-धँसे विसर्प, नदी वेदिकाएँ, युग्मित वेदिकाएँ)। डेविस ने शुष्क चक्र भी दिया; उनका मॉडल आर्द्र शीतोष्ण क्षेत्रों पर सबसे उपयुक्त है।</p><p><b>वाल्थर पेंक — आकारिकीय विश्लेषण (1924, मृत्यु के बाद प्रकाशित):</b> उत्थान और अपरदन <b>साथ-साथ</b> होते हैं, इसलिए स्थलरूप <b>उत्थान की दर और अपरदन की दर के अनुपात</b> पर निर्भर हैं। चरण: <b>औफ़स्टाइगेंडे एंटविकलुंग</b> (वर्धमान — उत्थान तेज़, उत्तल ढाल), <b>ग्लाइशफ़ॉर्मिगे एंटविकलुंग</b> (समान — दोनों बराबर, सीधे ढाल), <b>आबस्टाइगेंडे एंटविकलुंग</b> (क्षीयमान — अपरदन तेज़, अवतल ढाल)। शुरुआत <b>प्राइमारम्फ़ (Primärrumpf)</b> से, अंत <b>एंडरम्फ़ (Endrumpf)</b> में। ढाल <b>ढाल-प्रतिस्थापन (Slope replacement)</b> से विकसित होते हैं। उन्होंने <b>पीडमॉन्टट्रेपेन</b> (गिरिपद सोपान — सीढ़ीनुमा सतहें) की व्याख्या की।</p><p><b>एल.सी. किंग — पेडीप्लेनेशन (1948, 1953):</b> अर्ध-शुष्क व सवाना क्षेत्रों के लिए। ढाल अपने समानांतर पीछे हटते हैं (<b>समानांतर निवर्तन / Parallel retreat</b>), तल पर हल्के ढाल वाली शैल-सतह <b>पेडीमेंट</b> छोड़ते हुए। अनेक पेडीमेंट मिलकर <b>पेडीप्लेन</b> बनाते हैं, जिस पर अलग-थलग खड़ी पहाड़ियाँ — <b>इंसेलबर्ग</b> (बोर्नहार्ट) — रहती हैं। उनका मानक ढाल: शिखर (वर्धमान), कगार (मुक्त फलक), मलबा ढाल, पेडीमेंट (क्षीयमान)।</p><p><b>जे.टी. हैक — गतिक संतुलन (1960):</b> स्थलरूप चट्टान-प्रतिरोध और प्रक्रम के अनुसार समायोजित होते हैं; संतुलन में आने पर नीचे घिसते हुए भी अपना रूप बनाए रखते हैं। <b>समय-निरपेक्ष</b> — न अवस्थाएँ, न अंतिम रूप। जी.के. गिल्बर्ट के पूर्व विचारों पर आधारित।</p>'
      },
      keyPoints: [
        { en: 'Davis (1899): structure–process–stage; youth, maturity, old age; peneplain + monadnocks.', hi: 'डेविस (1899): संरचना–प्रक्रम–अवस्था; युवा, प्रौढ़, वृद्ध; समप्राय मैदान + मोनाडनॉक।' },
        { en: 'Davis: rapid uplift then still-stand; slope decline.', hi: 'डेविस: तीव्र उत्थान फिर स्थिरता; ढाल-ह्रास।' },
        { en: 'Penck (1924): uplift and erosion simultaneous; waxing–uniform–waning; slope replacement; Endrumpf.', hi: 'पेंक (1924): उत्थान व अपरदन साथ-साथ; वर्धमान–समान–क्षीयमान; ढाल-प्रतिस्थापन; एंडरम्फ़।' },
        { en: 'Penck: waxing = convex slope, uniform = straight, waning = concave.', hi: 'पेंक: वर्धमान = उत्तल ढाल, समान = सीधा, क्षीयमान = अवतल।' },
        { en: 'King: parallel retreat, pediment → pediplain, inselbergs; semi-arid lands.', hi: 'किंग: समानांतर निवर्तन, पेडीमेंट → पेडीप्लेन, इंसेलबर्ग; अर्ध-शुष्क क्षेत्र।' },
        { en: 'Hack (1960): dynamic equilibrium, time-independent; rooted in G.K. Gilbert.', hi: 'हैक (1960): गतिक संतुलन, समय-निरपेक्ष; गिल्बर्ट पर आधारित।' },
        { en: 'Rejuvenation evidence: knickpoints, incised meanders, river terraces.', hi: 'पुनर्युवन के प्रमाण: निक-पॉइंट, कटे-धँसे विसर्प, नदी वेदिकाएँ।' },
        { en: 'Karst cycle — Cvijić; marine cycle — Johnson; arid cycle — Davis.', hi: 'कार्स्ट चक्र — स्वीजिक; सागरीय चक्र — जॉनसन; शुष्क चक्र — डेविस।' }
      ],
      example: {
        en: 'The Chota Nagpur plateau and parts of the Peninsular plateau show erosion surfaces (old peneplains) at different heights, a sign of repeated uplift and rejuvenation. Waterfalls like Hundru (Subarnarekha) mark knickpoints. Rajasthan and Karnataka show inselbergs rising above pediplains.',
        hi: 'छोटा नागपुर पठार और प्रायद्वीपीय पठार के भाग अलग-अलग ऊँचाई पर अपरदन सतहें (पुराने समप्राय मैदान) दिखाते हैं — बार-बार उत्थान और पुनर्युवन का संकेत। हुंडरू (स्वर्णरेखा) जैसे जलप्रपात निक-पॉइंट दर्शाते हैं। राजस्थान और कर्नाटक में पेडीप्लेन से उठे इंसेलबर्ग दिखते हैं।'
      },
      table: {
        title: 'Davis vs Penck vs King vs Hack',
        head: ['', 'Davis', 'Penck', 'King', 'Hack'],
        rows: [
          ['Year', '1899', '1924', '1948 / 1953', '1960'],
          ['Uplift', 'Rapid, then still-stand', 'Simultaneous with erosion', 'Episodic', 'Continuous balance'],
          ['Slope evolution', 'Slope decline', 'Slope replacement', 'Parallel retreat', 'Form maintained'],
          ['End-product', 'Peneplain + monadnocks', 'Endrumpf', 'Pediplain + inselbergs', 'None (no stages)'],
          ['Climate fit', 'Humid temperate', 'General', 'Semi-arid / savanna', 'Humid temperate (Appalachians)'],
          ['Key words', 'Structure, process, stage', 'Waxing, uniform, waning', 'Pediment', 'Dynamic equilibrium, time-independent']
        ]
      },
      trick: {
        en: '“Davis DECLINES, Penck REPLACES, King RETREATS (parallel), Hack HOLDS steady.” Davis triad = “Some People Sleep” (Structure, Process, Stage). Penck’s phases are like a moon: WAXING → full (uniform) → WANING.',
        hi: '"डेविस घटाते (decline), पेंक बदलते (replace), किंग पीछे हटते (parallel retreat), हैक थामे रखते (equilibrium)।" डेविस त्रयी = "संप्रअ" (संरचना, प्रक्रम, अवस्था)। पेंक के चरण चंद्रमा जैसे: बढ़ता (वर्धमान) → पूर्ण (समान) → घटता (क्षीयमान)।'
      },
      mindmap: {
        label: 'Cycle of Erosion',
        children: [
          { label: 'Davis 1899', children: [ { label: 'Youth–Maturity–Old' }, { label: 'Peneplain' }, { label: 'Slope decline' } ] },
          { label: 'Penck 1924', children: [ { label: 'Uplift = erosion together' }, { label: 'Waxing / Waning' }, { label: 'Slope replacement' } ] },
          { label: 'King 1948–53', children: [ { label: 'Parallel retreat' }, { label: 'Pediplain' }, { label: 'Inselbergs' } ] },
          { label: 'Hack 1960', children: [ { label: 'Dynamic equilibrium' }, { label: 'Time-independent' } ] }
        ]
      },
      asked: {
        en: 'Very high-yield. Match scholar–concept (Davis–peneplain, Penck–Endrumpf, King–pediplain, Hack–dynamic equilibrium), chronology of models, assertion–reason on Penck’s simultaneous uplift, and NOT-type on Davis’s assumptions.',
        hi: 'अत्यंत महत्वपूर्ण। विद्वान–अवधारणा सुमेलन (डेविस–समप्राय मैदान, पेंक–एंडरम्फ़, किंग–पेडीप्लेन, हैक–गतिक संतुलन), मॉडलों का कालक्रम, पेंक के साथ-साथ उत्थान पर अभिकथन–कारण, और डेविस की मान्यताओं पर "सही नहीं" प्रकार।'
      },
      answer: {
        en: '<p><b>Q: Compare the models of landscape evolution of Davis and Penck.</b></p><p><b>Intro:</b> both tried to explain how landscapes change over time; Davis gave a time-dependent cyclic model, Penck a model based on rates of uplift and erosion.</p><p><b>1. Davis’s Geographical Cycle:</b> assumptions (rapid uplift, still-stand, humid climate), trio of structure–process–stage, three stages with landforms, peneplain and monadnocks, interruptions (rejuvenation, climatic accidents).</p><p><b>2. Penck’s Morphological System:</b> simultaneous uplift and erosion, three developmental phases, slope forms (convex, straight, concave), Primärrumpf, Endrumpf, Piedmonttreppen.</p><p><b>3. Point-by-point comparison:</b> nature of uplift, role of time, slope evolution, end-product, method (deductive vs analytical).</p><p><b>4. Criticism:</b> Davis — unrealistic still-stand, ignores climate variety; Penck — difficult German terms, mistranslated, data from limited areas.</p><p><b>5. Later models:</b> King’s pediplanation and Hack’s dynamic equilibrium.</p><p><b>Diagram:</b> Davis’s curve of relief vs time (youth–maturity–old age) and Penck’s three slope forms; comparison table.</p><p><b>Conclusion:</b> Davis gave geomorphology its first complete model; Penck introduced process–rate thinking that led to modern quantitative geomorphology.</p>',
        hi: '<p><b>प्रश्न: डेविस और पेंक के स्थलरूप विकास मॉडलों की तुलना कीजिए।</b></p><p><b>भूमिका:</b> दोनों ने समझाया कि स्थलरूप समय के साथ कैसे बदलते हैं; डेविस ने समय-आधारित चक्रीय मॉडल दिया, पेंक ने उत्थान व अपरदन की दरों पर आधारित मॉडल।</p><p><b>1. डेविस का भौगोलिक चक्र:</b> मान्यताएँ (तीव्र उत्थान, स्थिरता, आर्द्र जलवायु), संरचना–प्रक्रम–अवस्था, तीन अवस्थाएँ व उनके स्थलरूप, समप्राय मैदान व मोनाडनॉक, व्यवधान (पुनर्युवन, जलवायु दुर्घटनाएँ)।</p><p><b>2. पेंक का आकारिकीय तंत्र:</b> साथ-साथ उत्थान व अपरदन, तीन विकास-चरण, ढाल रूप (उत्तल, सीधा, अवतल), प्राइमारम्फ़, एंडरम्फ़, पीडमॉन्टट्रेपेन।</p><p><b>3. बिंदुवार तुलना:</b> उत्थान की प्रकृति, समय की भूमिका, ढाल विकास, अंतिम रूप, पद्धति (निगमनात्मक बनाम विश्लेषणात्मक)।</p><p><b>4. आलोचना:</b> डेविस — अवास्तविक स्थिरता, जलवायु विविधता की उपेक्षा; पेंक — कठिन जर्मन शब्दावली, गलत अनुवाद, सीमित क्षेत्रों के आँकड़े।</p><p><b>5. बाद के मॉडल:</b> किंग का पेडीप्लेनेशन और हैक का गतिक संतुलन।</p><p><b>चित्र:</b> डेविस का उच्चावच–समय वक्र (युवा–प्रौढ़–वृद्ध) और पेंक के तीन ढाल रूप; तुलना-सारणी।</p><p><b>निष्कर्ष:</b> डेविस ने भू-आकृति विज्ञान को पहला पूर्ण मॉडल दिया; पेंक ने प्रक्रम–दर की सोच दी जिससे आधुनिक मात्रात्मक भू-आकृति विज्ञान विकसित हुआ।</p>'
      }
    },
    {
      id: 'g1-t6',
      title: { en: 'Weathering, Mass Wasting, Slope Development & Applied Geomorphology', hi: 'अपक्षय, बृहत् संचलन, ढाल विकास एवं अनुप्रयुक्त भू-आकृति विज्ञान' },
      concept: {
        en: '<p><b>Weathering</b> = breaking or decaying of rocks <b>in place</b> (no transport). Erosion = removal and transport.</p><ul><li><b>Physical (mechanical):</b> exfoliation/onion-peeling (day–night temperature change, deserts), frost wedging/frost action (water freezes in cracks and expands ~9%), granular disintegration, salt crystallisation, unloading/pressure release (sheeting).</li><li><b>Chemical:</b> solution, <b>carbonation</b> (CO₂ + water attacks limestone — main karst process), <b>oxidation</b> (rusting, red colour of laterite), <b>hydration</b> (minerals absorb water and swell), <b>hydrolysis</b> (feldspar → clay). Fastest in hot, humid climates.</li><li><b>Biological:</b> roots, burrowing animals, lichens, humans.</li></ul><p>Climate decides the type: hot–wet = chemical dominant; cold or dry = physical dominant (L.C. Peltier’s weathering regions). Deep chemical weathering in the tropics gives <b>laterite</b> and <b>bauxite</b>.</p><p><b>Mass wasting (mass movement)</b> = downslope movement of debris under <b>gravity</b>, without a carrying medium. From slow to fast: <b>soil creep</b> (slowest; tilted poles and fences), <b>solifluction</b> (saturated soil flowing over frozen ground in periglacial areas), earth flow, <b>mudflow</b>, <b>slump</b> (rotational slide on curved surface), <b>landslide/rock slide</b>, <b>rockfall</b> (fastest, free fall). Debris avalanche is very fast.</p><p><b>Slope development:</b> a hillslope usually has four units (Alan Wood, 1942): <b>waxing slope</b> (convex top), <b>free face</b> (steep rock cliff), <b>constant/debris slope</b>, <b>waning slope</b> (concave base). Davis → slope decline; Penck → slope replacement; King → parallel retreat (see cycle of erosion).</p><p><b>Applied geomorphology</b> = using landform knowledge to solve human problems: landslide hazard zonation, flood-plain mapping and zoning, site selection for dams, roads, bridges and cities (urban geomorphology), coastal management, soil erosion control (watershed management), mineral and groundwater exploration, and environmental impact assessment. Tools: remote sensing, GIS, DEMs, morphometric analysis.</p>',
        hi: '<p><b>अपक्षय (Weathering)</b> = चट्टानों का <b>अपने ही स्थान पर</b> टूटना या सड़ना (परिवहन नहीं)। अपरदन (Erosion) = हटाना व परिवहन।</p><ul><li><b>भौतिक (यांत्रिक):</b> अपशल्कन/प्याज़-छिलका (दिन–रात तापांतर, मरुस्थल), तुषार-क्रिया (दरारों में पानी जमकर ~9% फैलता है), कणिकामय विघटन, लवण क्रिस्टलन, भार-मुक्ति (परतदार पृथक्करण)।</li><li><b>रासायनिक:</b> विलयन, <b>कार्बोनेशन</b> (CO₂ + जल चूना पत्थर को घोलता है — कार्स्ट का मुख्य प्रक्रम), <b>ऑक्सीकरण</b> (जंग, लैटेराइट का लाल रंग), <b>जलयोजन (Hydration)</b> (खनिज जल सोखकर फूलते हैं), <b>जल-अपघटन (Hydrolysis)</b> (फ़ेल्डस्पार → मृत्तिका)। गर्म-आर्द्र जलवायु में सबसे तेज़।</li><li><b>जैविक:</b> जड़ें, बिल बनाने वाले जीव, लाइकेन, मनुष्य।</li></ul><p>प्रकार जलवायु तय करती है: गर्म–नम = रासायनिक प्रधान; ठंडा या शुष्क = भौतिक प्रधान (एल.सी. पेल्टियर के अपक्षय प्रदेश)। उष्णकटिबंध में गहरे रासायनिक अपक्षय से <b>लैटेराइट</b> और <b>बॉक्साइट</b> बनते हैं।</p><p><b>बृहत् संचलन (Mass wasting)</b> = <b>गुरुत्व</b> के कारण मलबे का ढाल के नीचे खिसकना, बिना किसी वाहक माध्यम के। धीमे से तेज़: <b>मृदा सर्पण (Soil creep)</b> (सबसे धीमा; झुके खंभे व बाड़), <b>मृदा प्रवाह (Solifluction)</b> (परिहिमनद क्षेत्रों में जमी भूमि पर संतृप्त मिट्टी का बहना), भू-प्रवाह, <b>पंक प्रवाह (Mudflow)</b>, <b>अवसर्पण (Slump)</b> (वक्र सतह पर घूर्णी खिसकाव), <b>भूस्खलन/शैल-सर्पण</b>, <b>शैल-पतन (Rockfall)</b> (सबसे तेज़, मुक्त पतन)। मलबा-हिमस्खलन बहुत तेज़।</p><p><b>ढाल विकास:</b> एक पहाड़ी ढाल में प्रायः चार इकाइयाँ (एलन वुड, 1942): <b>वर्धमान ढाल</b> (उत्तल शीर्ष), <b>मुक्त फलक</b> (खड़ी चट्टानी भित्ति), <b>स्थिर/मलबा ढाल</b>, <b>क्षीयमान ढाल</b> (अवतल तल)। डेविस → ढाल-ह्रास; पेंक → ढाल-प्रतिस्थापन; किंग → समानांतर निवर्तन।</p><p><b>अनुप्रयुक्त भू-आकृति विज्ञान (Applied Geomorphology)</b> = मानव समस्याओं के समाधान में स्थलरूप ज्ञान का उपयोग: भूस्खलन संकट मंडलन, बाढ़ मैदान मानचित्रण व क्षेत्रीकरण, बाँध, सड़क, पुल व नगरों के लिए स्थल चयन (नगरीय भू-आकृति विज्ञान), तटीय प्रबंधन, मृदा अपरदन नियंत्रण (जलविभाजक प्रबंधन), खनिज व भूजल अन्वेषण, पर्यावरणीय प्रभाव आकलन। साधन: सुदूर संवेदन, GIS, DEM, आकारमितीय विश्लेषण।</p>'
      },
      keyPoints: [
        { en: 'Weathering is in situ; erosion involves transport.', hi: 'अपक्षय स्वस्थाने होता है; अपरदन में परिवहन होता है।' },
        { en: 'Exfoliation — hot deserts (temperature range); frost wedging — cold climates.', hi: 'अपशल्कन — गर्म मरुस्थल (तापांतर); तुषार-क्रिया — ठंडी जलवायु।' },
        { en: 'Carbonation dissolves limestone; hydrolysis turns feldspar into clay; oxidation gives red colour.', hi: 'कार्बोनेशन चूना पत्थर घोलता है; जल-अपघटन फ़ेल्डस्पार को मृत्तिका बनाता है; ऑक्सीकरण से लाल रंग।' },
        { en: 'Soil creep is the slowest mass movement; rockfall is the fastest.', hi: 'मृदा सर्पण सबसे धीमा बृहत् संचलन; शैल-पतन सबसे तेज़।' },
        { en: 'Solifluction = periglacial flow over permafrost.', hi: 'मृदा प्रवाह (Solifluction) = स्थायी तुषार भूमि पर परिहिमनद प्रवाह।' },
        { en: 'Slump = rotational slip along a curved (concave) surface.', hi: 'अवसर्पण (Slump) = वक्र (अवतल) सतह पर घूर्णी खिसकाव।' },
        { en: 'Wood’s four slope elements: waxing, free face, constant (debris), waning.', hi: 'वुड के चार ढाल तत्व: वर्धमान, मुक्त फलक, स्थिर (मलबा), क्षीयमान।' },
        { en: 'Applied geomorphology: hazard zonation, site selection, flood and coastal management.', hi: 'अनुप्रयुक्त भू-आकृति विज्ञान: संकट मंडलन, स्थल चयन, बाढ़ व तटीय प्रबंधन।' }
      ],
      example: {
        en: 'Landslides in the Western Ghats and Himalaya during the monsoon (e.g. Malin, Maharashtra 2014; Wayanad, Kerala 2024) show how saturation, steep slope and road-cutting combine. Joshimath (Uttarakhand) land subsidence is a classic applied-geomorphology case where town growth ignored old landslide debris.',
        hi: 'मानसून में पश्चिमी घाट व हिमालय के भूस्खलन (जैसे माळीण, महाराष्ट्र 2014; वायनाड, केरल 2024) दिखाते हैं कि संतृप्ति, खड़ा ढाल और सड़क-कटान मिलकर कैसे आपदा बनाते हैं। जोशीमठ (उत्तराखंड) का भू-धँसाव अनुप्रयुक्त भू-आकृति विज्ञान का उदाहरण है जहाँ नगर-विस्तार में पुराने भूस्खलन मलबे की उपेक्षा हुई।'
      },
      table: {
        title: 'Mass movements (slow → fast)',
        head: ['Type', 'Speed', 'Key feature'],
        rows: [
          ['Soil creep', 'Very slow (mm–cm/yr)', 'Tilted poles, curved tree trunks'],
          ['Solifluction', 'Slow', 'Over permafrost, periglacial'],
          ['Earth flow / Mudflow', 'Moderate to fast', 'Water-saturated debris'],
          ['Slump', 'Fast', 'Rotational, backward-tilted blocks'],
          ['Landslide / Rock slide', 'Fast', 'Along a plane'],
          ['Rockfall', 'Fastest', 'Free fall from cliffs']
        ]
      },
      trick: {
        en: 'Chemical weathering “SCOHH”: Solution, Carbonation, Oxidation, Hydration, Hydrolysis. Remember: “Hydra-TION adds water (swells), Hydro-LYSIS splits (lysis = break).” Mass movement speed: “Creep crawls, Rock falls.”',
        hi: 'रासायनिक अपक्षय "SCOHH": विलयन, कार्बोनेशन, ऑक्सीकरण, जलयोजन, जल-अपघटन। याद रखें: "जलयोजन = पानी जुड़ना (फूलना), जल-अपघटन = पानी से टूटना।" गति: "सर्पण रेंगता है, शैल गिरता है।"'
      },
      mindmap: {
        label: 'Weathering & Slopes',
        children: [
          { label: 'Weathering', children: [ { label: 'Physical' }, { label: 'Chemical' }, { label: 'Biological' } ] },
          { label: 'Mass wasting', children: [ { label: 'Creep (slow)' }, { label: 'Slump / Slide' }, { label: 'Rockfall (fast)' } ] },
          { label: 'Slopes', children: [ { label: 'Wood’s 4 units' }, { label: 'Decline / Replace / Retreat' } ] },
          { label: 'Applied', children: [ { label: 'Hazard zonation' }, { label: 'Site selection' }, { label: 'RS & GIS' } ] }
        ]
      },
      asked: {
        en: 'Match weathering process with result, arrange mass movements by speed, statement questions on solifluction/creep, and match slope theorist with slope evolution model.',
        hi: 'अपक्षय प्रक्रम व परिणाम का सुमेलन, बृहत् संचलनों को गति के क्रम में लगाना, मृदा प्रवाह/सर्पण पर कथन-प्रश्न, और ढाल सिद्धांतकार व ढाल-विकास मॉडल का सुमेलन।'
      },
      answer: {
        en: '<p><b>Q: Discuss the types of weathering and their relationship with climate.</b></p><p><b>Intro:</b> define weathering; difference from erosion; it prepares material for all landforms and soils.</p><p><b>1. Physical weathering:</b> processes with examples (exfoliation, frost action, salt, unloading).</p><p><b>2. Chemical weathering:</b> solution, carbonation, oxidation, hydration, hydrolysis — with minerals affected.</p><p><b>3. Biological weathering:</b> plants, animals, humans.</p><p><b>4. Climate control:</b> Peltier’s diagram — temperature and rainfall decide intensity; tropical deep weathering (laterite), desert physical weathering, periglacial frost action.</p><p><b>5. Significance:</b> soil formation, ore enrichment (bauxite), mass wasting, landform development.</p><p><b>Diagram:</b> Peltier-type graph of weathering regions (temperature on one axis, rainfall on the other) or Strakhov’s weathering profile from pole to equator.</p><p><b>Conclusion:</b> weathering is the first step of denudation, and its type and depth mirror the climate.</p>',
        hi: '<p><b>प्रश्न: अपक्षय के प्रकारों तथा जलवायु से उनके संबंध की विवेचना कीजिए।</b></p><p><b>भूमिका:</b> अपक्षय की परिभाषा; अपरदन से अंतर; यह सभी स्थलरूपों व मिट्टियों के लिए पदार्थ तैयार करता है।</p><p><b>1. भौतिक अपक्षय:</b> प्रक्रम व उदाहरण (अपशल्कन, तुषार-क्रिया, लवण, भार-मुक्ति)।</p><p><b>2. रासायनिक अपक्षय:</b> विलयन, कार्बोनेशन, ऑक्सीकरण, जलयोजन, जल-अपघटन — प्रभावित खनिजों सहित।</p><p><b>3. जैविक अपक्षय:</b> पौधे, जीव, मनुष्य।</p><p><b>4. जलवायु नियंत्रण:</b> पेल्टियर का आरेख — ताप व वर्षा तीव्रता तय करते हैं; उष्णकटिबंधीय गहरा अपक्षय (लैटेराइट), मरुस्थलीय भौतिक अपक्षय, परिहिमनद तुषार-क्रिया।</p><p><b>5. महत्व:</b> मृदा निर्माण, अयस्क संवर्धन (बॉक्साइट), बृहत् संचलन, स्थलरूप विकास।</p><p><b>चित्र:</b> पेल्टियर-प्रकार का अपक्षय प्रदेश आरेख (एक अक्ष पर ताप, दूसरे पर वर्षा) या ध्रुव से विषुवत तक स्त्राखोव की अपक्षय परिच्छेदिका।</p><p><b>निष्कर्ष:</b> अपक्षय अनाच्छादन का पहला चरण है और इसका प्रकार व गहराई जलवायु का दर्पण है।</p>'
      }
    },
    {
      id: 'g1-t7',
      title: { en: 'Fluvial and Karst Landforms', hi: 'नदीय (जलोढ़) एवं कार्स्ट स्थलरूप' },
      concept: {
        en: '<p><b>Running water</b> is the most important agent of erosion on Earth.</p><p><b>Erosional landforms (upper course):</b> V-shaped valley, <b>gorge</b> (deep, narrow, steep sides) and <b>canyon</b> (very deep, step-like sides, dry areas — Grand Canyon of Colorado), <b>waterfalls</b> and rapids, <b>potholes</b> (circular holes drilled by swirling pebbles) and <b>plunge pools</b>, interlocking spurs, river terraces.</p><p><b>Middle and lower course (depositional):</b> <b>alluvial fans</b> at the foot of mountains (bhabar zone), <b>meanders</b>, <b>ox-bow lakes</b> (cut-off meanders), <b>flood plains</b>, <b>natural levees</b>, braided channels, <b>deltas</b>. Delta types: <b>arcuate/fan</b> (Nile, Ganga), <b>bird’s-foot</b> (Mississippi), <b>cuspate</b> (Tiber), <b>estuarine</b> (where the sea erodes — Narmada, Tapi make estuaries).</p><p><b>Drainage patterns:</b> dendritic (tree-like, uniform rock), trellis (folded rocks — Appalachians, Singhbhum), rectangular (jointed rocks), radial (from a dome — Amarkantak, Sri Lanka), centripetal (into a basin — Loktak/Manipur, Kathmandu valley), annular (around eroded dome), parallel.</p><p><b>Special drainage:</b> <b>antecedent</b> — river older than the mountain, keeps cutting while it rises (Indus, Sutlej, Brahmaputra cut gorges through the Himalaya); <b>superimposed</b> — river pattern developed on a cover rock and later let down onto different structure below (Subarnarekha, Chambal in parts). <b>River capture/piracy:</b> a more active river steals another’s headwaters.</p><p><b>Stream ordering:</b> R.E. Horton (1945) laws of stream numbers and lengths; A.N. Strahler (1952) — first-order streams have no tributaries; two first-order streams join to make a second order, and so on.</p><p><b>Karst landforms</b> (named after the Karst region of Slovenia–Croatia; studied by <b>Jovan Cvijić</b>) form on limestone/dolomite by <b>solution (carbonation)</b>. Surface: <b>lapies/karren</b> (grooved surface), <b>swallow holes</b>, <b>sinkholes/dolines</b>, <b>uvala</b> (several dolines merged), <b>polje</b> (largest closed depression with flat floor), blind valleys. Underground: <b>caves</b>, <b>stalactites</b> (hang from the ceiling), <b>stalagmites</b> (rise from the floor), <b>pillars/columns</b> when they meet.</p>',
        hi: '<p><b>प्रवाहित जल</b> पृथ्वी पर अपरदन का सबसे महत्वपूर्ण कारक है।</p><p><b>अपरदनात्मक स्थलरूप (ऊपरी मार्ग):</b> V-आकार घाटी, <b>गॉर्ज/महाखड्ड</b> (गहरी, संकरी, खड़े किनारे) और <b>कैनियन</b> (बहुत गहरी, सीढ़ीनुमा किनारे, शुष्क क्षेत्र — कोलोराडो का ग्रैंड कैनियन), <b>जलप्रपात</b> व क्षिप्रिकाएँ, <b>जलगर्तिका (Pothole)</b> (घूमते कंकड़ों से बने गोल गड्ढे) व <b>अवनमन कुंड (Plunge pool)</b>, अंतर्ग्रथित पर्वत-स्कंध, नदी वेदिकाएँ।</p><p><b>मध्य व निचला मार्ग (निक्षेपणात्मक):</b> पर्वतपदीय <b>जलोढ़ पंख (Alluvial fan)</b> (भाबर क्षेत्र), <b>विसर्प (Meander)</b>, <b>गोखुर झील</b> (कटे विसर्प), <b>बाढ़ मैदान</b>, <b>प्राकृतिक तटबंध (Levee)</b>, गुंफित (braided) धाराएँ, <b>डेल्टा</b>। डेल्टा प्रकार: <b>चापाकार/पंखाकार</b> (नील, गंगा), <b>पंजाकार (Bird’s-foot)</b> (मिसिसिपी), <b>दंताकार (Cuspate)</b> (टाइबर), <b>ज्वारनदमुख (Estuarine)</b> (जहाँ समुद्र अपरदन करता है — नर्मदा, तापी)।</p><p><b>अपवाह प्रतिरूप:</b> द्रुमाकृतिक (वृक्ष जैसा, समान चट्टान), जालीनुमा/ट्रेलिस (वलित चट्टानें — अप्लेशियन, सिंहभूम), आयताकार (संधियुक्त चट्टानें), अरीय (गुंबद से — अमरकंटक, श्रीलंका), अभिकेंद्री (बेसिन में — लोकटक/मणिपुर, काठमांडू घाटी), वलयाकार (अपरदित गुंबद के चारों ओर), समानांतर।</p><p><b>विशेष अपवाह:</b> <b>पूर्ववर्ती (Antecedent)</b> — नदी पर्वत से पुरानी, पर्वत उठता रहा और नदी काटती रही (सिंधु, सतलुज, ब्रह्मपुत्र हिमालय में गॉर्ज बनाती हैं); <b>अध्यारोपित (Superimposed)</b> — नदी ऊपरी आवरण चट्टान पर विकसित हुई और बाद में नीचे की भिन्न संरचना पर उतर आई (स्वर्णरेखा, चंबल के भाग)। <b>नदी अपहरण (River capture):</b> अधिक सक्रिय नदी दूसरी नदी के ऊपरी भाग को छीन लेती है।</p><p><b>सरिता क्रम:</b> आर.ई. हॉर्टन (1945) — सरिता संख्या व लंबाई के नियम; ए.एन. स्ट्रेलर (1952) — प्रथम क्रम की सरिता की कोई सहायक नहीं; दो प्रथम क्रम मिलकर द्वितीय क्रम, इत्यादि।</p><p><b>कार्स्ट स्थलरूप</b> (स्लोवेनिया–क्रोएशिया के कार्स्ट क्षेत्र के नाम पर; अध्ययन — <b>योवान स्वीजिक / Cvijić</b>) चूना पत्थर/डोलोमाइट पर <b>विलयन (कार्बोनेशन)</b> से बनते हैं। सतही: <b>लैपीज़/कैरेन</b> (खाँचेदार सतह), <b>घोल रंध्र (Swallow hole)</b>, <b>विलय रंध्र/डोलाइन (Sinkhole)</b>, <b>युवाला (Uvala)</b> (कई डोलाइन मिलकर), <b>पोल्जे (Polje)</b> (समतल तल वाला सबसे बड़ा बंद गर्त), अंधी घाटियाँ। भूमिगत: <b>कंदराएँ</b>, <b>स्टैलेक्टाइट / आश्चुताश्म</b> (छत से लटकते), <b>स्टैलेग्माइट / निलंबिताश्म</b> (फ़र्श से उठते), दोनों मिलें तो <b>स्तंभ</b>।</p>'
      },
      keyPoints: [
        { en: 'Gorge = narrow, steep; canyon = very deep with step-like sides (arid areas).', hi: 'गॉर्ज = संकरा, खड़ा; कैनियन = बहुत गहरा, सीढ़ीनुमा किनारे (शुष्क क्षेत्र)।' },
        { en: 'Ox-bow lake forms when a meander neck is cut off.', hi: 'विसर्प की गर्दन कटने से गोखुर झील बनती है।' },
        { en: 'Mississippi = bird’s-foot delta; Nile, Ganga = arcuate; Tiber = cuspate.', hi: 'मिसिसिपी = पंजाकार डेल्टा; नील, गंगा = चापाकार; टाइबर = दंताकार।' },
        { en: 'Antecedent rivers: Indus, Sutlej, Brahmaputra (older than Himalaya).', hi: 'पूर्ववर्ती नदियाँ: सिंधु, सतलुज, ब्रह्मपुत्र (हिमालय से पुरानी)।' },
        { en: 'Radial drainage: Amarkantak; centripetal: Loktak lake (Manipur); trellis: folded rocks.', hi: 'अरीय अपवाह: अमरकंटक; अभिकेंद्री: लोकटक झील (मणिपुर); जालीनुमा: वलित चट्टानें।' },
        { en: 'Stream ordering: Horton (1945), Strahler (1952).', hi: 'सरिता क्रम: हॉर्टन (1945), स्ट्रेलर (1952)।' },
        { en: 'Karst size order: doline < uvala < polje.', hi: 'कार्स्ट आकार क्रम: डोलाइन < युवाला < पोल्जे।' },
        { en: 'Stalactite hangs from the ceiling; stalagmite grows from the ground.', hi: 'स्टैलेक्टाइट छत से लटकता; स्टैलेग्माइट फ़र्श से उठता।' }
      ],
      example: {
        en: 'India: Dhuandhar falls (Narmada, Bhedaghat) in a marble gorge; meanders and ox-bow lakes of the Ganga plain (locally “chaurs/tal”); Sundarbans delta of Ganga–Brahmaputra. Karst: Borra caves (Andhra Pradesh), Kotumsar cave (Chhattisgarh), Mawsmai cave (Meghalaya), Guptadham (Bihar).',
        hi: 'भारत: नर्मदा का धुआँधार प्रपात (भेड़ाघाट) संगमरमर गॉर्ज में; गंगा मैदान के विसर्प व गोखुर झीलें (स्थानीय "चौर/ताल"); गंगा–ब्रह्मपुत्र का सुंदरबन डेल्टा। कार्स्ट: बोरा गुफाएँ (आंध्र प्रदेश), कोटमसर गुफा (छत्तीसगढ़), मावस्माई गुफा (मेघालय), गुप्तधाम (बिहार)।'
      },
      table: {
        title: 'Drainage patterns',
        head: ['Pattern', 'Controlled by', 'Example'],
        rows: [
          ['Dendritic', 'Uniform rock', 'Ganga plain tributaries'],
          ['Trellis', 'Alternating hard–soft folded rocks', 'Appalachians, Singhbhum'],
          ['Rectangular', 'Joints / faults at right angles', 'Vindhyan areas'],
          ['Radial', 'Central dome / volcano', 'Amarkantak, Sri Lanka'],
          ['Centripetal', 'Central basin', 'Loktak (Manipur), Kathmandu valley'],
          ['Annular', 'Eroded dome with ring-like rock bands', 'Black Hills (USA)']
        ]
      },
      trick: {
        en: '“stalaCtite = Ceiling, stalaGmite = Ground.” Karst ladder “Do-U-Pole”: Doline → Uvala → Polje (small to big). Antecedent = “Ancestor river” — it was there before the mountain.',
        hi: '"स्टैलेक्-C-टाइट = Ceiling (छत), स्टैले-G-माइट = Ground (फ़र्श)।" कार्स्ट सीढ़ी "डो-यू-पोल": डोलाइन → युवाला → पोल्जे (छोटा से बड़ा)। पूर्ववर्ती = "पूर्वज नदी" — पर्वत से पहले मौजूद।'
      },
      mindmap: {
        label: 'Rivers & Karst',
        children: [
          { label: 'Erosional', children: [ { label: 'Gorge / Canyon' }, { label: 'Waterfall, pothole' } ] },
          { label: 'Depositional', children: [ { label: 'Meander, ox-bow' }, { label: 'Levee, flood plain' }, { label: 'Delta types' } ] },
          { label: 'Drainage', children: [ { label: 'Patterns' }, { label: 'Antecedent / Superimposed' }, { label: 'Stream order' } ] },
          { label: 'Karst', children: [ { label: 'Doline–Uvala–Polje' }, { label: 'Stalactite / Stalagmite' } ] }
        ]
      },
      asked: {
        en: 'Match drainage pattern with example, match delta type with river, size sequence of karst depressions, antecedent drainage examples, and Horton/Strahler stream-order facts.',
        hi: 'अपवाह प्रतिरूप व उदाहरण का सुमेलन, डेल्टा प्रकार व नदी का सुमेलन, कार्स्ट गर्तों का आकार-क्रम, पूर्ववर्ती अपवाह के उदाहरण, और हॉर्टन/स्ट्रेलर सरिता-क्रम तथ्य।'
      },
      answer: {
        en: '<p><b>Q: Describe the erosional and depositional landforms produced by rivers.</b></p><p><b>Intro:</b> running water is the most widespread agent; work = erosion, transport, deposition, depending on velocity and load.</p><p><b>1. Processes:</b> hydraulic action, abrasion (corrasion), attrition, solution; transport by traction, saltation, suspension, solution.</p><p><b>2. Erosional landforms (youth):</b> V-valley, gorge, canyon, waterfall, pothole, interlocking spurs.</p><p><b>3. Mid-course landforms (maturity):</b> meanders, river cliffs and slip-off slopes, flood plain beginnings.</p><p><b>4. Depositional landforms (old age):</b> alluvial fan, flood plain, levees, ox-bow lakes, braided channels, deltas (types with examples).</p><p><b>5. Indian examples:</b> Himalayan gorges, Narmada falls, Ganga plain meanders, Sundarbans.</p><p><b>Diagram:</b> long profile of a river (upper, middle, lower course) with landforms; sketches of meander/ox-bow formation and delta types.</p><p><b>Conclusion:</b> river landforms change systematically downstream with gradient and load, and support most of the world’s farming and settlement.</p>',
        hi: '<p><b>प्रश्न: नदियों द्वारा निर्मित अपरदनात्मक एवं निक्षेपणात्मक स्थलरूपों का वर्णन कीजिए।</b></p><p><b>भूमिका:</b> प्रवाहित जल सबसे व्यापक कारक है; कार्य = अपरदन, परिवहन, निक्षेपण — वेग व भार पर निर्भर।</p><p><b>1. प्रक्रम:</b> जलगति क्रिया, अपघर्षण, सन्निघर्षण, विलयन; परिवहन — कर्षण, उत्परिवर्तन (saltation), निलंबन, विलयन।</p><p><b>2. अपरदनात्मक स्थलरूप (युवा):</b> V-घाटी, गॉर्ज, कैनियन, जलप्रपात, जलगर्तिका, अंतर्ग्रथित स्कंध।</p><p><b>3. मध्य मार्ग (प्रौढ़):</b> विसर्प, नदी भृगु व सर्पी ढाल, बाढ़ मैदान की शुरुआत।</p><p><b>4. निक्षेपणात्मक स्थलरूप (वृद्ध):</b> जलोढ़ पंख, बाढ़ मैदान, तटबंध, गोखुर झील, गुंफित धाराएँ, डेल्टा (प्रकार व उदाहरण)।</p><p><b>5. भारतीय उदाहरण:</b> हिमालयी गॉर्ज, नर्मदा प्रपात, गंगा मैदान के विसर्प, सुंदरबन।</p><p><b>चित्र:</b> नदी की अनुदैर्ध्य परिच्छेदिका (ऊपरी, मध्य, निचला मार्ग) स्थलरूपों सहित; विसर्प/गोखुर झील बनने और डेल्टा प्रकारों के रेखाचित्र।</p><p><b>निष्कर्ष:</b> नदी स्थलरूप ढाल व भार के साथ अनुप्रवाह में क्रमबद्ध बदलते हैं और विश्व की अधिकांश कृषि व बस्तियों को आधार देते हैं।</p>'
      }
    },
    {
      id: 'g1-t8',
      title: { en: 'Glacial, Aeolian and Coastal Landforms', hi: 'हिमनदीय, पवन-निर्मित (वातोढ़) एवं तटीय स्थलरूप' },
      concept: {
        en: '<p><b>Glacial landforms</b> (moving ice):</p><ul><li><b>Erosional:</b> <b>cirque</b> (armchair-shaped hollow at valley head; lake inside = <b>tarn</b>), <b>arête</b> (knife-edge ridge between two cirques), <b>horn</b> (pyramid peak where 3+ cirques meet — Matterhorn), <b>U-shaped valley</b>, <b>hanging valley</b> (tributary valley left high, with waterfall), <b>roche moutonnée</b> (gentle smooth side facing the ice flow, rough plucked side downstream), <b>crag and tail</b>, <b>fjords</b> (drowned U-valleys — Norway).</li><li><b>Depositional:</b> <b>moraines</b> (lateral, medial, terminal, ground) of unsorted <b>till</b>; <b>drumlins</b> (egg/spoon-shaped till hills, “basket of eggs” topography, blunt end faces the ice); <b>eskers</b> (long winding ridges of sand and gravel left by streams under the ice); <b>kames</b>; <b>outwash plain</b> (sorted gravel in front of glacier); <b>kettle holes</b>.</li></ul><p><b>Aeolian (wind) landforms</b> — mainly in deserts:</p><ul><li><b>Erosional:</b> deflation hollows (wind blows away loose sand; oases may form), <b>mushroom rocks</b> (pedestal rocks — sand-blasting is strongest near the ground), <b>yardangs</b> (ridges parallel to wind in soft rock), <b>zeugens</b> (tabular ridges where hard rock lies over soft rock), <b>inselbergs</b>, ventifacts.</li><li><b>Depositional:</b> <b>barchans</b> (crescent dunes, horns point <b>downwind</b>), <b>seif / longitudinal dunes</b> (long, parallel to wind), transverse dunes (at right angles to wind), parabolic dunes (horns point upwind, held by vegetation), star dunes, <b>loess</b> (fine wind-blown silt — largest deposits in North China).</li></ul><p><b>Coastal landforms</b> (waves, tides, currents):</p><ul><li><b>Erosional:</b> <b>cliffs</b>, wave-cut platform, sea caves → <b>arches</b> → <b>stacks</b> → stumps, blowholes.</li><li><b>Depositional:</b> beaches, <b>spits</b> (one end attached to land), <b>bars</b> (across a bay), <b>tombolo</b> (bar joining an island to the mainland), <b>lagoons</b> (water enclosed behind a bar — Chilika, Pulicat, Vembanad).</li><li><b>Coast types:</b> emergent coasts (land rose / sea fell — flat, with bars and lagoons, e.g. Indian east coast) and submergent coasts (land sank / sea rose — rias, fjords, estuaries, e.g. Konkan). D.W. Johnson classified shorelines (1919) and gave the marine cycle.</li></ul>',
        hi: '<p><b>हिमनदीय स्थलरूप</b> (गतिशील बर्फ़):</p><ul><li><b>अपरदनात्मक:</b> <b>सर्क (Cirque)</b> (घाटी के शीर्ष पर आरामकुर्सी जैसा गर्त; भीतर झील = <b>टार्न</b>), <b>अरेत (Arête)</b> (दो सर्कों के बीच छुरी-धार कटक), <b>हॉर्न/गिरिशृंग</b> (3 या अधिक सर्क मिलें वहाँ पिरामिड शिखर — मैटरहॉर्न), <b>U-आकार घाटी</b>, <b>लटकती घाटी (Hanging valley)</b> (सहायक घाटी ऊँचाई पर छूट जाती है, जलप्रपात सहित), <b>रॉश मुटोने (Roche moutonnée)</b> (हिम-प्रवाह की ओर चिकना हल्का ढाल, अनुप्रवाह की ओर खुरदरा उखड़ा ढाल), <b>क्रैग एवं टेल</b>, <b>फ़्योर्ड</b> (डूबी U-घाटियाँ — नॉर्वे)।</li><li><b>निक्षेपणात्मक:</b> अछँटे <b>टिल</b> से बने <b>हिमोढ़ (Moraines)</b> (पार्श्व, मध्य, अंतस्थ, तलीय); <b>ड्रमलिन</b> (अंडे/चम्मच आकार की टिल पहाड़ियाँ, "अंडों की टोकरी" स्थलाकृति, कुंद सिरा हिम की ओर); <b>एस्कर</b> (बर्फ़ के नीचे बहती धाराओं से छूटी लंबी टेढ़ी-मेढ़ी बालू-बजरी कटकें); <b>केम</b>; <b>हिमानी धौत मैदान (Outwash plain)</b> (हिमनद के आगे छँटी बजरी); <b>केतली छिद्र (Kettle holes)</b>।</li></ul><p><b>पवन-निर्मित स्थलरूप</b> — मुख्यतः मरुस्थलों में:</p><ul><li><b>अपरदनात्मक:</b> अपवाहन गर्त (पवन ढीली बालू उड़ा ले जाती है; मरूद्यान बन सकते हैं), <b>छत्रक शिला (Mushroom rock)</b> (भूमि के पास बालू-घर्षण सबसे तीव्र), <b>यारडांग</b> (कोमल चट्टान में पवन के समानांतर कटकें), <b>ज़्यूगेन</b> (कोमल चट्टान पर कठोर परत वाली मेज़नुमा कटकें), <b>इंसेलबर्ग</b>, वेंटिफ़ैक्ट।</li><li><b>निक्षेपणात्मक:</b> <b>बरखान</b> (अर्धचंद्राकार टिब्बे, सींग <b>पवन की दिशा में</b>), <b>सीफ़ / अनुदैर्ध्य टिब्बे</b> (लंबे, पवन के समानांतर), अनुप्रस्थ टिब्बे (पवन के लंबवत), परवलयिक टिब्बे (सींग पवन के विपरीत, वनस्पति से बँधे), तारा टिब्बे, <b>लोएस</b> (पवन-वाहित महीन गाद — सबसे बड़े निक्षेप उत्तरी चीन में)।</li></ul><p><b>तटीय स्थलरूप</b> (लहरें, ज्वार, धाराएँ):</p><ul><li><b>अपरदनात्मक:</b> <b>समुद्री भृगु (Cliff)</b>, तरंग-घर्षित मंच, समुद्री गुफाएँ → <b>मेहराब (Arch)</b> → <b>स्टैक</b> → ठूँठ (stump), वात-छिद्र (blowhole)।</li><li><b>निक्षेपणात्मक:</b> पुलिन (beach), <b>स्पिट</b> (एक सिरा भूमि से जुड़ा), <b>रोधिका (Bar)</b> (खाड़ी के आर-पार), <b>टोम्बोलो</b> (द्वीप को मुख्यभूमि से जोड़ने वाली रोधिका), <b>लैगून/अनूप</b> (रोधिका के पीछे घिरा जल — चिल्का, पुलिकट, वेम्बनाड)।</li><li><b>तट प्रकार:</b> निर्गत तट (भूमि उठी / समुद्र घटा — समतल, रोधिकाएँ व लैगून, जैसे भारत का पूर्वी तट) और निमग्न तट (भूमि धँसी / समुद्र बढ़ा — रिया, फ़्योर्ड, ज्वारनदमुख, जैसे कोंकण)। डी.डब्ल्यू. जॉनसन ने तटरेखाओं का वर्गीकरण (1919) व सागरीय चक्र दिया।</li></ul>'
      },
      keyPoints: [
        { en: 'Horn forms where three or more cirques meet; arête between two cirques.', hi: 'तीन या अधिक सर्क मिलने पर हॉर्न; दो सर्कों के बीच अरेत।' },
        { en: 'Esker = stream-laid sorted ridge; drumlin = till hill; moraine = unsorted till.', hi: 'एस्कर = धारा-निक्षेपित छँटी कटक; ड्रमलिन = टिल पहाड़ी; हिमोढ़ = अछँटा टिल।' },
        { en: 'Roche moutonnée: smooth side upstream (stoss), rough side downstream (lee).', hi: 'रॉश मुटोने: चिकना पक्ष प्रतिप्रवाह (स्टॉस), खुरदरा अनुप्रवाह (ली)।' },
        { en: 'Barchan horns point downwind; parabolic dune horns point upwind.', hi: 'बरखान के सींग पवन की दिशा में; परवलयिक टिब्बे के सींग पवन के विपरीत।' },
        { en: 'Seif dunes are parallel to wind; transverse dunes are perpendicular.', hi: 'सीफ़ टिब्बे पवन के समानांतर; अनुप्रस्थ टिब्बे लंबवत।' },
        { en: 'Loess — North China (Huang He basin) has the thickest deposits.', hi: 'लोएस — उत्तरी चीन (ह्वांग हो बेसिन) में सबसे मोटे निक्षेप।' },
        { en: 'Sea erosion sequence: cave → arch → stack → stump.', hi: 'समुद्री अपरदन क्रम: गुफा → मेहराब → स्टैक → ठूँठ।' },
        { en: 'Tombolo joins an island to land; Chilika is a lagoon behind a bar.', hi: 'टोम्बोलो द्वीप को भूमि से जोड़ता है; चिल्का रोधिका के पीछे लैगून है।' }
      ],
      example: {
        en: 'Glacial: Gangotri glacier (U-valley, moraines), Kashmir valley with glacial lakes. Aeolian: barchans and seif dunes of the Thar (Jaisalmer), mushroom rocks in Rajasthan. Coastal: Chilika lake (Odisha) behind a spit/bar; Rameswaram–Dhanushkodi sand features; cliffs and stacks of the Konkan coast.',
        hi: 'हिमनदीय: गंगोत्री हिमनद (U-घाटी, हिमोढ़), कश्मीर घाटी की हिमनदीय झीलें। पवन-निर्मित: थार (जैसलमेर) के बरखान व सीफ़ टिब्बे, राजस्थान में छत्रक शिलाएँ। तटीय: ओडिशा की चिल्का झील स्पिट/रोधिका के पीछे; रामेश्वरम–धनुषकोडी की बालू आकृतियाँ; कोंकण तट के भृगु व स्टैक।'
      },
      table: {
        title: 'Landforms by agent',
        head: ['Agent', 'Erosional', 'Depositional'],
        rows: [
          ['Glacier', 'Cirque, arête, horn, U-valley, hanging valley, roche moutonnée', 'Moraine, drumlin, esker, kame, outwash plain'],
          ['Wind', 'Deflation hollow, mushroom rock, yardang, zeugen', 'Barchan, seif, transverse dune, loess'],
          ['Sea waves', 'Cliff, wave-cut platform, cave, arch, stack', 'Beach, spit, bar, tombolo, lagoon'],
          ['Groundwater', 'Lapies, sinkhole, uvala, polje, cave', 'Stalactite, stalagmite, pillar'],
          ['River', 'Gorge, canyon, waterfall, pothole', 'Alluvial fan, levee, flood plain, delta']
        ]
      },
      trick: {
        en: '“Esker = Escaped stream” (sorted, from meltwater streams). “Drumlin = Drum-shaped egg of till.” Barchan: “Bar-CHAN runs WITH the wind — horns go downwind.” Sea sequence “CASS”: Cave, Arch, Stack, Stump.',
        hi: '"एस्कर = भागी हुई धारा" (पिघले जल की धारा, छँटा पदार्थ)। "ड्रमलिन = ढोल जैसा टिल का अंडा।" बरखान: "हवा के साथ दौड़ता — सींग पवन की दिशा में।" समुद्री क्रम "CASS": गुफा, मेहराब, स्टैक, ठूँठ।'
      },
      mindmap: {
        label: 'Ice, Wind & Sea',
        children: [
          { label: 'Glacial', children: [ { label: 'Cirque–Arête–Horn' }, { label: 'Moraine, Drumlin, Esker' } ] },
          { label: 'Aeolian', children: [ { label: 'Mushroom, Yardang, Zeugen' }, { label: 'Barchan, Seif, Loess' } ] },
          { label: 'Coastal', children: [ { label: 'Cliff–Arch–Stack' }, { label: 'Spit, Bar, Tombolo, Lagoon' }, { label: 'Emergent / Submergent' } ] }
        ]
      },
      asked: {
        en: 'Match landform with agent (very common), distinguish esker/drumlin/kame, barchan horn direction, sequence of sea-erosion features, and “which is NOT a depositional landform of glaciers”.',
        hi: 'स्थलरूप व कारक का सुमेलन (बहुत सामान्य), एस्कर/ड्रमलिन/केम में अंतर, बरखान के सींगों की दिशा, समुद्री अपरदन आकृतियों का क्रम, और "कौन-सा हिमनद का निक्षेपणात्मक स्थलरूप नहीं है"।'
      },
      answer: {
        en: '<p><b>Q: Describe the landforms produced by glaciers (or wind / sea waves).</b></p><p><b>Intro:</b> define the agent, where it works (mountain glaciers and ice sheets), and its processes (plucking, abrasion; deposition when ice melts).</p><p><b>1. Glacial processes:</b> plucking/quarrying, abrasion, freeze–thaw; transport of debris.</p><p><b>2. Erosional landforms:</b> cirque, tarn, arête, horn, U-valley, hanging valley, roche moutonnée, crag and tail, fjord.</p><p><b>3. Depositional landforms:</b> moraines (types), drumlins, eskers, kames, outwash plain, kettle holes.</p><p><b>4. Regional examples:</b> Alps, Norway, Canada; in India — Himalayan glaciers (Gangotri, Siachen) and Kashmir.</p><p><b>5. Significance:</b> lakes, fertile outwash soils, hydro-power at hanging valleys, tourism, glacial hazards (GLOFs).</p><p><b>Diagram:</b> labelled block diagram of a glaciated valley (cirque, arête, horn, U-valley, hanging valley, moraines); separate sketch of a drumlin field and esker.</p><p><b>Conclusion:</b> glacial landforms record past climates and are now changing fast due to glacier retreat.</p>',
        hi: '<p><b>प्रश्न: हिमनदों (या पवन / समुद्री लहरों) द्वारा निर्मित स्थलरूपों का वर्णन कीजिए।</b></p><p><b>भूमिका:</b> कारक की परिभाषा, कार्य-क्षेत्र (पर्वतीय हिमनद व हिमचादरें), और प्रक्रम (उत्पाटन, अपघर्षण; बर्फ़ पिघलने पर निक्षेपण)।</p><p><b>1. हिमनदीय प्रक्रम:</b> उत्पाटन (plucking), अपघर्षण, हिमीकरण–द्रवण; मलबे का परिवहन।</p><p><b>2. अपरदनात्मक स्थलरूप:</b> सर्क, टार्न, अरेत, हॉर्न, U-घाटी, लटकती घाटी, रॉश मुटोने, क्रैग एवं टेल, फ़्योर्ड।</p><p><b>3. निक्षेपणात्मक स्थलरूप:</b> हिमोढ़ (प्रकार), ड्रमलिन, एस्कर, केम, धौत मैदान, केतली छिद्र।</p><p><b>4. क्षेत्रीय उदाहरण:</b> आल्प्स, नॉर्वे, कनाडा; भारत में हिमालयी हिमनद (गंगोत्री, सियाचिन) व कश्मीर।</p><p><b>5. महत्व:</b> झीलें, उपजाऊ धौत मिट्टी, लटकती घाटियों पर जलविद्युत, पर्यटन, हिमनदीय आपदाएँ (GLOF)।</p><p><b>चित्र:</b> हिमनदित घाटी का नामांकित ब्लॉक आरेख (सर्क, अरेत, हॉर्न, U-घाटी, लटकती घाटी, हिमोढ़); ड्रमलिन क्षेत्र व एस्कर का अलग रेखाचित्र।</p><p><b>निष्कर्ष:</b> हिमनदीय स्थलरूप पुरानी जलवायु के साक्षी हैं और हिमनदों के पीछे हटने से अब तेज़ी से बदल रहे हैं।</p>'
      }
    }
  ],
  descriptive: [
    {
      q: { en: 'Critically evaluate Wegener’s theory of continental drift. How did plate tectonics overcome its weaknesses?', hi: 'वेगनर के महाद्वीपीय विस्थापन सिद्धांत का आलोचनात्मक मूल्यांकन कीजिए। प्लेट विवर्तनिकी ने इसकी कमियों को कैसे दूर किया?' },
      outline: {
        en: '<ul><li>Intro: Wegener (1912, 1915); problem of similar fossils/rocks across oceans and past climates.</li><li>Postulates: Pangaea, Panthalassa, Laurasia–Gondwana, Tethys; direction of drift (westward and equatorward).</li><li>Evidence: jigsaw fit, Glossopteris & Mesosaurus, tillite, placer gold, palaeoclimate.</li><li>Criticism: inadequate forces (pole-fleeing, tidal), sial ploughing through sima impossible, why drift only after Mesozoic.</li><li>How later theories solved it: Holmes’ convection, Hess’s sea-floor spreading, palaeomagnetism, plate tectonics with lithosphere over asthenosphere.</li><li>Diagram: Pangaea map and present continents; sea-floor spreading sketch.</li><li>Conclusion: Wegener was right about movement, wrong about mechanism.</li></ul>',
        hi: '<ul><li>भूमिका: वेगनर (1912, 1915); महासागरों के पार समान जीवाश्म/चट्टानें व पुरा-जलवायु की समस्या।</li><li>मान्यताएँ: पैंजिया, पैंथालासा, लॉरेशिया–गोंडवाना, टेथिस; विस्थापन की दिशा (पश्चिम व विषुवत की ओर)।</li><li>प्रमाण: जिग-सॉ मिलान, ग्लोसोप्टेरिस व मेसोसॉरस, टिलाइट, प्लेसर सोना, पुरा-जलवायु।</li><li>आलोचना: अपर्याप्त बल (ध्रुव-पलायन, ज्वारीय), सियाल का सीमा को चीरना असंभव, केवल मेसोज़ोइक के बाद ही विस्थापन क्यों।</li><li>बाद के सिद्धांतों का समाधान: होम्स का संवहन, हेस का सागर-नितल प्रसरण, पुराचुंबकत्व, दुर्बलतामंडल पर स्थलमंडल वाली प्लेट विवर्तनिकी।</li><li>चित्र: पैंजिया मानचित्र व वर्तमान महाद्वीप; सागर-नितल प्रसरण रेखाचित्र।</li><li>निष्कर्ष: गति के बारे में वेगनर सही थे, क्रियाविधि के बारे में गलत।</li></ul>'
      }
    },
    {
      q: { en: 'Discuss the concept of isostasy with reference to the views of Airy, Pratt and Heiskanen.', hi: 'एयरी, प्रैट और हेस्कानेन के विचारों के संदर्भ में समस्थिति की संकल्पना की विवेचना कीजिए।' },
      outline: {
        en: '<ul><li>Intro: meaning, Dutton (1889), Himalayan plumb-line anomaly.</li><li>Airy: uniform density, roots; wooden block analogy; diagram.</li><li>Pratt: varying density, level of compensation; metal bars in mercury analogy; diagram.</li><li>Heiskanen: combined model; Hayford & Bowie; Joly.</li><li>Evidence: seismic crustal roots, post-glacial rebound (Scandinavia), delta subsidence.</li><li>Comparison table Airy vs Pratt.</li><li>Conclusion: isostasy is a tendency, not a perfect state; links with plate tectonics.</li></ul>',
        hi: '<ul><li>भूमिका: अर्थ, डटन (1889), हिमालयी साहुल विसंगति।</li><li>एयरी: समान घनत्व, जड़ें; लकड़ी के गुटकों की उपमा; चित्र।</li><li>प्रैट: भिन्न घनत्व, क्षतिपूर्ति तल; पारे में धातु छड़ों की उपमा; चित्र।</li><li>हेस्कानेन: संयुक्त मॉडल; हेफ़र्ड व बोवी; जोली।</li><li>प्रमाण: भूकंपीय पर्पटी-जड़ें, हिमोत्तर उत्थान (स्कैंडिनेविया), डेल्टा अवतलन।</li><li>एयरी बनाम प्रैट तुलना-सारणी।</li><li>निष्कर्ष: समस्थिति एक प्रवृत्ति है, पूर्ण अवस्था नहीं; प्लेट विवर्तनिकी से संबंध।</li></ul>'
      }
    },
    {
      q: { en: 'Compare the cycle of erosion concepts of Davis, Penck and King.', hi: 'डेविस, पेंक और किंग की अपरदन चक्र संकल्पनाओं की तुलना कीजिए।' },
      outline: {
        en: '<ul><li>Intro: need for models of landscape evolution.</li><li>Davis (1899): structure–process–stage, stages, peneplain, slope decline, rejuvenation.</li><li>Penck (1924): simultaneous uplift/erosion, waxing–uniform–waning, slope replacement, Endrumpf, Piedmonttreppen.</li><li>King (1948/1953): parallel retreat, pediment, pediplain, inselbergs, semi-arid lands.</li><li>Comparison table (uplift, time, slopes, end-product, climate).</li><li>Hack’s dynamic equilibrium as a modern alternative.</li><li>Diagrams: three slope evolution sketches (decline, replacement, parallel retreat).</li><li>Conclusion: each model fits certain climates/tectonic settings; modern geomorphology is process-based.</li></ul>',
        hi: '<ul><li>भूमिका: स्थलरूप विकास मॉडलों की आवश्यकता।</li><li>डेविस (1899): संरचना–प्रक्रम–अवस्था, अवस्थाएँ, समप्राय मैदान, ढाल-ह्रास, पुनर्युवन।</li><li>पेंक (1924): साथ-साथ उत्थान/अपरदन, वर्धमान–समान–क्षीयमान, ढाल-प्रतिस्थापन, एंडरम्फ़, पीडमॉन्टट्रेपेन।</li><li>किंग (1948/1953): समानांतर निवर्तन, पेडीमेंट, पेडीप्लेन, इंसेलबर्ग, अर्ध-शुष्क क्षेत्र।</li><li>तुलना-सारणी (उत्थान, समय, ढाल, अंतिम रूप, जलवायु)।</li><li>आधुनिक विकल्प के रूप में हैक का गतिक संतुलन।</li><li>चित्र: तीन ढाल विकास रेखाचित्र (ह्रास, प्रतिस्थापन, समानांतर निवर्तन)।</li><li>निष्कर्ष: प्रत्येक मॉडल कुछ जलवायु/विवर्तनिक दशाओं पर लागू; आधुनिक भू-आकृति विज्ञान प्रक्रम-आधारित है।</li></ul>'
      }
    },
    {
      q: { en: 'What is karst topography? Describe the surface and underground landforms of karst regions.', hi: 'कार्स्ट स्थलाकृति क्या है? कार्स्ट प्रदेशों के सतही एवं भूमिगत स्थलरूपों का वर्णन कीजिए।' },
      outline: {
        en: '<ul><li>Intro: name from Karst (Slovenia–Croatia); Cvijić; work of groundwater by solution.</li><li>Conditions: soluble limestone/dolomite, joints, rainfall, deep water table, vegetation (CO₂).</li><li>Process: carbonation (CaCO₃ + H₂O + CO₂ → soluble calcium bicarbonate).</li><li>Surface landforms: lapies, swallow holes, dolines, uvalas, poljes, blind valleys, natural bridges.</li><li>Underground: caves, stalactites, stalagmites, pillars; karst cycle (Cvijić).</li><li>Examples: Yugoslav karst, Kentucky (Mammoth Cave), Guilin (China tower karst); India — Borra, Kotumsar, Meghalaya caves.</li><li>Diagram: block diagram of karst surface and cave section.</li><li>Conclusion: water scarcity at surface, groundwater pollution risk, tourism value.</li></ul>',
        hi: '<ul><li>भूमिका: नाम कार्स्ट (स्लोवेनिया–क्रोएशिया) से; स्वीजिक; विलयन द्वारा भूमिगत जल का कार्य।</li><li>दशाएँ: घुलनशील चूना पत्थर/डोलोमाइट, संधियाँ, वर्षा, गहरा जल-स्तर, वनस्पति (CO₂)।</li><li>प्रक्रम: कार्बोनेशन (CaCO₃ + H₂O + CO₂ → घुलनशील कैल्शियम बाइकार्बोनेट)।</li><li>सतही स्थलरूप: लैपीज़, घोल रंध्र, डोलाइन, युवाला, पोल्जे, अंधी घाटियाँ, प्राकृतिक पुल।</li><li>भूमिगत: कंदराएँ, स्टैलेक्टाइट, स्टैलेग्माइट, स्तंभ; कार्स्ट चक्र (स्वीजिक)।</li><li>उदाहरण: यूगोस्लाव कार्स्ट, केंटकी (मैमथ गुफा), गुइलिन (चीन, मीनार कार्स्ट); भारत — बोरा, कोटमसर, मेघालय की गुफाएँ।</li><li>चित्र: कार्स्ट सतह व गुफा काट का ब्लॉक आरेख।</li><li>निष्कर्ष: सतह पर जल-अभाव, भूजल प्रदूषण का खतरा, पर्यटन महत्व।</li></ul>'
      }
    },
    {
      q: { en: 'Explain the scope and applications of applied geomorphology with special reference to India.', hi: 'भारत के विशेष संदर्भ में अनुप्रयुक्त भू-आकृति विज्ञान के क्षेत्र एवं अनुप्रयोगों की व्याख्या कीजिए।' },
      outline: {
        en: '<ul><li>Intro: definition — application of geomorphic knowledge to resource use, hazards and planning.</li><li>Hazard management: landslide hazard zonation (Himalaya, Western Ghats), flood-plain zoning (Ganga, Brahmaputra, Kosi), coastal erosion and cyclones.</li><li>Engineering and urban geomorphology: dam, tunnel, road and bridge siting; urban expansion on slopes (Joshimath, Shimla).</li><li>Resource geomorphology: groundwater (alluvial aquifers, palaeochannels), placer minerals, soil conservation, watershed management.</li><li>Methods: field survey, morphometry, remote sensing, GIS, DEMs.</li><li>Diagram/map: landslide hazard zonation map or flood-zone map sketch.</li><li>Conclusion: geomorphology is essential for sustainable development and disaster risk reduction.</li></ul>',
        hi: '<ul><li>भूमिका: परिभाषा — संसाधन उपयोग, आपदाओं और नियोजन में भू-आकृतिक ज्ञान का अनुप्रयोग।</li><li>आपदा प्रबंधन: भूस्खलन संकट मंडलन (हिमालय, पश्चिमी घाट), बाढ़ मैदान क्षेत्रीकरण (गंगा, ब्रह्मपुत्र, कोसी), तटीय अपरदन व चक्रवात।</li><li>अभियांत्रिकी व नगरीय भू-आकृति विज्ञान: बाँध, सुरंग, सड़क व पुल का स्थल चयन; ढालों पर नगर विस्तार (जोशीमठ, शिमला)।</li><li>संसाधन भू-आकृति विज्ञान: भूजल (जलोढ़ जलभृत, पुरा-वाहिकाएँ), प्लेसर खनिज, मृदा संरक्षण, जलविभाजक प्रबंधन।</li><li>विधियाँ: क्षेत्र सर्वेक्षण, आकारमिति, सुदूर संवेदन, GIS, DEM।</li><li>चित्र/मानचित्र: भूस्खलन संकट मंडलन या बाढ़-क्षेत्र मानचित्र का रेखाचित्र।</li><li>निष्कर्ष: सतत विकास व आपदा जोखिम न्यूनीकरण के लिए भू-आकृति विज्ञान आवश्यक है।</li></ul>'
      }
    }
  ]
});

(function () {
  var AR = [
    { en: 'Both (A) and (R) are true and (R) is the correct explanation of (A)', hi: '(A) और (R) दोनों सही हैं तथा (R), (A) की सही व्याख्या है' },
    { en: 'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)', hi: '(A) और (R) दोनों सही हैं, किंतु (R), (A) की सही व्याख्या नहीं है' },
    { en: '(A) is true but (R) is false', hi: '(A) सही है, किंतु (R) गलत है' },
    { en: '(A) is false but (R) is true', hi: '(A) गलत है, किंतु (R) सही है' }
  ];
  window.NETDATA.questions.push(
    {
      id: 'g1-q1', unit: 'g1', topic: 'g1-t1', kind: 'pyq',
      q: { en: 'Who propounded the hypothesis of sea-floor spreading?', hi: 'सागर-नितल प्रसरण (Sea-floor spreading) की परिकल्पना किसने प्रस्तुत की?' },
      options: [ { en: 'Alfred Wegener', hi: 'अल्फ्रेड वेगनर' }, { en: 'Harry Hess', hi: 'हैरी हेस' }, { en: 'Arthur Holmes', hi: 'आर्थर होम्स' }, { en: 'J. Tuzo Wilson', hi: 'जे. टूज़ो विल्सन' } ],
      answer: 1,
      explain: { en: 'Harry Hess (1960–62) said new oceanic crust forms at mid-ocean ridges and spreads outwards. Wegener gave continental drift (1912), Holmes gave convection currents (1928–29) and Wilson gave the idea of transform faults (1965).', hi: 'हैरी हेस (1960–62) ने कहा कि मध्य-महासागरीय कटक पर नई महासागरीय पर्पटी बनकर बाहर की ओर फैलती है। वेगनर ने महाद्वीपीय विस्थापन (1912), होम्स ने संवहन धाराएँ (1928–29) और विल्सन ने रूपांतर भ्रंश (1965) की अवधारणा दी।' }
    },
    {
      id: 'g1-q2', unit: 'g1', topic: 'g1-t1', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Concept) — A. Continental drift, B. Convection current theory, C. Sea-floor spreading, D. Transform faults<br>List-II (Scholar) — i. Arthur Holmes, ii. J. Tuzo Wilson, iii. Alfred Wegener, iv. Harry Hess', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (अवधारणा) — A. महाद्वीपीय विस्थापन, B. संवहन धारा सिद्धांत, C. सागर-नितल प्रसरण, D. रूपांतर भ्रंश<br>सूची-II (विद्वान) — i. आर्थर होम्स, ii. जे. टूज़ो विल्सन, iii. अल्फ्रेड वेगनर, iv. हैरी हेस' },
      options: [ 'A-i, B-iii, C-iv, D-ii', 'A-iii, B-iv, C-i, D-ii', 'A-iv, B-i, C-iii, D-ii', 'A-iii, B-i, C-iv, D-ii' ],
      answer: 3,
      explain: { en: 'Wegener = drift, Holmes = convection, Hess = sea-floor spreading, Wilson = transform faults. Option 2 swaps Holmes and Hess; options 1 and 3 wrongly give drift to Holmes or Hess.', hi: 'वेगनर = विस्थापन, होम्स = संवहन, हेस = सागर-नितल प्रसरण, विल्सन = रूपांतर भ्रंश। विकल्प 2 में होम्स और हेस उलटे हैं; विकल्प 1 और 3 विस्थापन को गलती से होम्स या हेस को देते हैं।' }
    },
    {
      id: 'g1-q3', unit: 'g1', topic: 'g1-t1', kind: 'pyq',
      q: { en: 'Assertion (A): Rocks of the ocean floor are youngest near the mid-ocean ridges.<br>Reason (R): Oceanic crust is denser than continental crust.', hi: 'अभिकथन (A): महासागरीय तल की चट्टानें मध्य-महासागरीय कटकों के पास सबसे नई हैं।<br>कारण (R): महासागरीय पर्पटी महाद्वीपीय पर्पटी से अधिक घनी है।' },
      options: AR,
      answer: 1,
      explain: { en: 'Both statements are true. But rocks are youngest at ridges because new crust is created there (sea-floor spreading), not because oceanic crust is dense. Density explains why oceanic crust sinks during subduction — a different fact. So R does not explain A.', hi: 'दोनों कथन सही हैं। पर कटक के पास चट्टानें इसलिए नई हैं क्योंकि वहाँ नई पर्पटी बनती है (सागर-नितल प्रसरण), घनत्व के कारण नहीं। घनत्व यह समझाता है कि क्षेपण में महासागरीय पर्पटी क्यों धँसती है — यह अलग बात है। अतः R, A की व्याख्या नहीं है।' }
    },
    {
      id: 'g1-q4', unit: 'g1', topic: 'g1-t1', kind: 'practice',
      q: { en: 'Arrange the following in chronological order of their development:<br>A. Sea-floor spreading<br>B. Continental drift theory<br>C. Convection current theory<br>D. Plate tectonics theory', hi: 'निम्नलिखित को उनके विकास के कालक्रम में व्यवस्थित कीजिए:<br>A. सागर-नितल प्रसरण<br>B. महाद्वीपीय विस्थापन सिद्धांत<br>C. संवहन धारा सिद्धांत<br>D. प्लेट विवर्तनिकी सिद्धांत' },
      options: [ 'B, A, C, D', 'C, B, A, D', 'B, C, A, D', 'A, B, C, D' ],
      answer: 2,
      explain: { en: 'Wegener’s drift (1912) → Holmes’ convection (1928–29) → Hess’s sea-floor spreading (1960–62) → plate tectonics (late 1960s). Other options put spreading before convection or start with the wrong theory.', hi: 'वेगनर का विस्थापन (1912) → होम्स का संवहन (1928–29) → हेस का सागर-नितल प्रसरण (1960–62) → प्लेट विवर्तनिकी (1960 के दशक का अंत)। अन्य विकल्प प्रसरण को संवहन से पहले रखते हैं या गलत सिद्धांत से शुरू करते हैं।' }
    },
    {
      id: 'g1-q5', unit: 'g1', topic: 'g1-t1', kind: 'pyq',
      q: { en: 'Which one of the following is NOT an evidence of continental drift?', hi: 'निम्नलिखित में से कौन-सा महाद्वीपीय विस्थापन का प्रमाण नहीं है?' },
      options: [ { en: 'High salinity of the Red Sea', hi: 'लाल सागर की उच्च लवणता' }, { en: 'Glossopteris fossils in India, Africa and Australia', hi: 'भारत, अफ्रीका व ऑस्ट्रेलिया में ग्लोसोप्टेरिस जीवाश्म' }, { en: 'Tillite deposits in the Gondwana continents', hi: 'गोंडवाना महाद्वीपों में टिलाइट निक्षेप' }, { en: 'Fit of the coastlines of South America and Africa', hi: 'दक्षिण अमेरिका व अफ्रीका की तटरेखाओं का मिलान' } ],
      answer: 0,
      explain: { en: 'Red Sea salinity is due to high evaporation and little river inflow — it has nothing to do with drift. Glossopteris fossils, tillite (ancient glacial deposits) and the jigsaw fit all show the southern continents were once joined.', hi: 'लाल सागर की लवणता अधिक वाष्पीकरण और कम नदी जल के कारण है — विस्थापन से इसका संबंध नहीं। ग्लोसोप्टेरिस जीवाश्म, टिलाइट (प्राचीन हिमनदीय निक्षेप) और जिग-सॉ मिलान — तीनों दिखाते हैं कि दक्षिणी महाद्वीप कभी जुड़े थे।' }
    },
    {
      id: 'g1-q6', unit: 'g1', topic: 'g1-t2', kind: 'pyq',
      q: { en: 'The view that crustal blocks have uniform density and that “mountains have roots” was given by:', hi: 'यह मत कि पर्पटी खंडों का घनत्व समान है और "पर्वतों की जड़ें होती हैं", किसने दिया?' },
      options: [ { en: 'J.H. Pratt', hi: 'जे.एच. प्रैट' }, { en: 'G.B. Airy', hi: 'जी.बी. एयरी' }, { en: 'W.A. Heiskanen', hi: 'डब्ल्यू.ए. हेस्कानेन' }, { en: 'C.E. Dutton', hi: 'सी.ई. डटन' } ],
      answer: 1,
      explain: { en: 'Airy: same density, different thickness — taller blocks sink deeper (roots). Pratt said the opposite (different density, same depth). Heiskanen combined both. Dutton only coined the term “isostasy” (1889).', hi: 'एयरी: समान घनत्व, भिन्न मोटाई — ऊँचे खंड अधिक गहराई तक धँसे (जड़ें)। प्रैट ने उलटा कहा (भिन्न घनत्व, समान गहराई)। हेस्कानेन ने दोनों को मिलाया। डटन ने केवल "समस्थिति" शब्द दिया (1889)।' }
    },
    {
      id: 'g1-q7', unit: 'g1', topic: 'g1-t2', kind: 'pyq',
      q: { en: 'Which one of the following statements about Pratt’s concept of isostasy is NOT correct?', hi: 'प्रैट की समस्थिति संकल्पना के बारे में निम्नलिखित में से कौन-सा कथन सही नहीं है?' },
      options: [ { en: 'There is a uniform level of compensation', hi: 'क्षतिपूर्ति तल एक समान है' }, { en: 'Higher landmasses are made of less dense material', hi: 'ऊँचे भूभाग कम घने पदार्थ के बने हैं' }, { en: 'Rocks under oceans are denser than those under mountains', hi: 'महासागरों के नीचे की चट्टानें पर्वतों के नीचे की चट्टानों से अधिक घनी हैं' }, { en: 'All crustal blocks have the same density but different thickness', hi: 'सभी पर्पटी खंडों का घनत्व समान है पर मोटाई भिन्न है' } ],
      answer: 3,
      explain: { en: '“Same density, different thickness” is Airy’s idea, not Pratt’s. Pratt kept the base of all blocks at one level of compensation and let density vary — so the first three statements are correct for Pratt.', hi: '"समान घनत्व, भिन्न मोटाई" एयरी का विचार है, प्रैट का नहीं। प्रैट ने सभी खंडों का आधार एक क्षतिपूर्ति तल पर रखा और घनत्व को बदलने दिया — इसलिए पहले तीन कथन प्रैट के लिए सही हैं।' }
    },
    {
      id: 'g1-q8', unit: 'g1', topic: 'g1-t2', kind: 'practice',
      q: { en: 'Assertion (A): The land surface of Scandinavia is slowly rising at present.<br>Reason (R): Scandinavia lies on a divergent plate boundary.', hi: 'अभिकथन (A): स्कैंडिनेविया की भूमि वर्तमान में धीरे-धीरे ऊपर उठ रही है।<br>कारण (R): स्कैंडिनेविया एक अपसारी प्लेट सीमा पर स्थित है।' },
      options: AR,
      answer: 2,
      explain: { en: 'A is true — Scandinavia is rising due to glacio-isostatic rebound after the Pleistocene ice sheet melted. R is false — Scandinavia lies well inside the Eurasian plate, not on a divergent boundary (the Mid-Atlantic Ridge is far west, at Iceland).', hi: 'A सही है — प्लीस्टोसीन हिमचादर पिघलने के बाद हिमनद-समस्थैतिक उत्थान से स्कैंडिनेविया उठ रहा है। R गलत है — स्कैंडिनेविया यूरेशियाई प्लेट के भीतर है, अपसारी सीमा पर नहीं (मध्य-अटलांटिक कटक दूर पश्चिम में आइसलैंड पर है)।' }
    },
    {
      id: 'g1-q9', unit: 'g1', topic: 'g1-t3', kind: 'pyq',
      q: { en: 'Arrange the following discontinuities from the surface towards the centre of the Earth:<br>A. Gutenberg<br>B. Conrad<br>C. Lehmann<br>D. Mohorovičić<br>E. Repetti', hi: 'निम्नलिखित असंबद्धताओं को पृथ्वी की सतह से केंद्र की ओर व्यवस्थित कीजिए:<br>A. गुटेनबर्ग<br>B. कोनराड<br>C. लेहमन<br>D. मोहोरोविचिक<br>E. रेपेटी' },
      options: [ 'B, D, E, A, C', 'D, B, A, E, C', 'B, D, A, E, C', 'D, B, E, C, A' ],
      answer: 0,
      explain: { en: 'Conrad (inside crust) → Moho (crust/mantle) → Repetti (upper/lower mantle) → Gutenberg (~2900 km, mantle/core) → Lehmann (~5150 km, outer/inner core). Trick: “Cute Monkeys Run, Getting Lemons”. The other options misplace Conrad/Moho or Repetti/Gutenberg.', hi: 'कोनराड (पर्पटी के भीतर) → मोहो (पर्पटी/मैंटल) → रेपेटी (ऊपरी/निचला मैंटल) → गुटेनबर्ग (~2900 किमी, मैंटल/क्रोड) → लेहमन (~5150 किमी, बाह्य/आंतरिक क्रोड)। ट्रिक: "Cute Monkeys Run, Getting Lemons"। अन्य विकल्प कोनराड/मोहो या रेपेटी/गुटेनबर्ग का स्थान गलत रखते हैं।' }
    },
    {
      id: 'g1-q10', unit: 'g1', topic: 'g1-t3', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Discontinuity) — A. Mohorovičić, B. Gutenberg, C. Lehmann, D. Conrad<br>List-II (Separates) — i. Outer core and inner core, ii. Crust and mantle, iii. Upper crust and lower crust, iv. Mantle and core', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (असंबद्धता) — A. मोहोरोविचिक, B. गुटेनबर्ग, C. लेहमन, D. कोनराड<br>सूची-II (अलग करती है) — i. बाह्य क्रोड व आंतरिक क्रोड, ii. पर्पटी व मैंटल, iii. ऊपरी व निचली पर्पटी, iv. मैंटल व क्रोड' },
      options: [ 'A-ii, B-i, C-iv, D-iii', 'A-iii, B-iv, C-i, D-ii', 'A-ii, B-iv, C-i, D-iii', 'A-iv, B-ii, C-iii, D-i' ],
      answer: 2,
      explain: { en: 'Moho = crust/mantle; Gutenberg = mantle/core; Lehmann = outer/inner core; Conrad = upper (Sial)/lower (Sima) crust. Option 1 swaps Gutenberg and Lehmann; option 2 swaps Moho and Conrad.', hi: 'मोहो = पर्पटी/मैंटल; गुटेनबर्ग = मैंटल/क्रोड; लेहमन = बाह्य/आंतरिक क्रोड; कोनराड = ऊपरी (सियाल)/निचली (सीमा) पर्पटी। विकल्प 1 में गुटेनबर्ग–लेहमन उलटे हैं; विकल्प 2 में मोहो–कोनराड।' }
    },
    {
      id: 'g1-q11', unit: 'g1', topic: 'g1-t3', kind: 'pyq',
      q: { en: 'Assertion (A): The outer core of the Earth is solid.<br>Reason (R): S-waves cannot pass through the outer core.', hi: 'अभिकथन (A): पृथ्वी का बाह्य क्रोड ठोस है।<br>कारण (R): S-तरंगें बाह्य क्रोड से नहीं गुज़र पातीं।' },
      options: AR,
      answer: 3,
      explain: { en: 'R is true: S-waves are not recorded beyond ~105° from the epicentre because they cannot travel through the outer core. Since S-waves cannot move through liquids, this proves the outer core is LIQUID — so A is false.', hi: 'R सही है: अधिकेंद्र से ~105° के बाद S-तरंगें दर्ज नहीं होतीं क्योंकि वे बाह्य क्रोड से नहीं गुज़रतीं। S-तरंगें द्रव में नहीं चलतीं, इसलिए यह सिद्ध करता है कि बाह्य क्रोड द्रव है — अतः A गलत है।' }
    },
    {
      id: 'g1-q12', unit: 'g1', topic: 'g1-t3', kind: 'practice',
      q: { en: 'The Lehmann discontinuity lies at a depth of approximately:', hi: 'लेहमन असंबद्धता लगभग कितनी गहराई पर स्थित है?' },
      options: [ { en: '5150 km', hi: '5150 किमी' }, { en: '35 km', hi: '35 किमी' }, { en: '700 km', hi: '700 किमी' }, { en: '2900 km', hi: '2900 किमी' } ],
      answer: 0,
      explain: { en: 'Lehmann (outer/inner core) is at ~5150 km. 35 km is the average Moho under continents, ~700 km is the Repetti (upper/lower mantle) and ~2900 km is the Gutenberg (mantle/core).', hi: 'लेहमन (बाह्य/आंतरिक क्रोड) ~5150 किमी पर है। 35 किमी महाद्वीपों के नीचे मोहो की औसत गहराई, ~700 किमी रेपेटी (ऊपरी/निचला मैंटल) और ~2900 किमी गुटेनबर्ग (मैंटल/क्रोड) है।' }
    },
    {
      id: 'g1-q13', unit: 'g1', topic: 'g1-t4', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Intrusive form) — A. Sill, B. Dyke, C. Laccolith, D. Lopolith<br>List-II (Shape) — i. Saucer-shaped, ii. Horizontal sheet parallel to bedding, iii. Vertical wall-like, iv. Dome-shaped with flat base', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (अंतर्वेधी रूप) — A. सिल, B. डाइक, C. लैकोलिथ, D. लोपोलिथ<br>सूची-II (आकार) — i. तश्तरीनुमा, ii. परतों के समानांतर क्षैतिज चादर, iii. ऊर्ध्वाधर दीवार जैसा, iv. समतल आधार वाला गुंबदाकार' },
      options: [ 'A-ii, B-iii, C-iv, D-i', 'A-iii, B-ii, C-iv, D-i', 'A-ii, B-iii, C-i, D-iv', 'A-iv, B-iii, C-ii, D-i' ],
      answer: 0,
      explain: { en: 'Sill lies flat (horizontal), dyke stands upright (vertical), laccolith is a dome (pushes overlying layers up), lopolith is a saucer (sags down). Option 2 swaps sill/dyke; option 3 swaps laccolith/lopolith.', hi: 'सिल क्षैतिज लेटा है, डाइक ऊर्ध्वाधर खड़ा है, लैकोलिथ गुंबद है (ऊपरी परतों को उठाता है), लोपोलिथ तश्तरी है (नीचे धँसा)। विकल्प 2 में सिल/डाइक उलटे; विकल्प 3 में लैकोलिथ/लोपोलिथ उलटे।' }
    },
    {
      id: 'g1-q14', unit: 'g1', topic: 'g1-t4', kind: 'pyq',
      q: { en: 'Arrange the following mountain systems from oldest to youngest:<br>A. Alpine (Himalaya)<br>B. Caledonian<br>C. Aravalli<br>D. Hercynian', hi: 'निम्नलिखित पर्वत तंत्रों को सबसे पुराने से सबसे नए के क्रम में व्यवस्थित कीजिए:<br>A. अल्पाइन (हिमालय)<br>B. कैलेडोनियन<br>C. अरावली<br>D. हर्सीनियन' },
      options: [ 'C, D, B, A', 'C, B, D, A', 'B, C, D, A', 'C, B, A, D' ],
      answer: 1,
      explain: { en: 'Aravalli is Precambrian (among the oldest fold mountains) → Caledonian (Palaeozoic, older) → Hercynian/Variscan (late Palaeozoic) → Alpine (Tertiary, youngest — Himalaya, Alps). Option 1 swaps Caledonian and Hercynian; option 3 puts Caledonian before Aravalli.', hi: 'अरावली प्री-कैम्ब्रियन (सबसे पुराने वलित पर्वतों में) → कैलेडोनियन (पुराजीवी, पहले) → हर्सीनियन/वैरिस्कन (पुराजीवी का अंत) → अल्पाइन (तृतीयक, सबसे नए — हिमालय, आल्प्स)। विकल्प 1 में कैलेडोनियन–हर्सीनियन उलटे; विकल्प 3 कैलेडोनियन को अरावली से पहले रखता है।' }
    },
    {
      id: 'g1-q15', unit: 'g1', topic: 'g1-t4', kind: 'practice',
      q: { en: 'Which one of the following is NOT a composite (strato) volcano?', hi: 'निम्नलिखित में से कौन-सा मिश्रित (स्तरित) ज्वालामुखी नहीं है?' },
      options: [ { en: 'Mauna Loa', hi: 'मौना लोआ' }, { en: 'Mount Fuji', hi: 'फ़ूजी पर्वत' }, { en: 'Vesuvius', hi: 'विसुवियस' }, { en: 'Mount St. Helens', hi: 'माउंट सेंट हेलेंस' } ],
      answer: 0,
      explain: { en: 'Mauna Loa (Hawaii) is a shield volcano — broad and gently sloping, built of fluid basaltic lava from a hot spot. Fuji, Vesuvius and St. Helens are steep cones of alternate lava and ash layers, i.e. composite volcanoes.', hi: 'मौना लोआ (हवाई) शील्ड ज्वालामुखी है — चौड़ा, हल्के ढाल वाला, तप्त स्थल के तरल बेसाल्टी लावा से बना। फ़ूजी, विसुवियस व सेंट हेलेंस लावा और राख की बारी-बारी परतों वाले खड़े शंकु हैं, अर्थात मिश्रित ज्वालामुखी।' }
    },
    {
      id: 'g1-q16', unit: 'g1', topic: 'g1-t4', kind: 'pyq',
      q: { en: 'The terms “Kratogen” and “Orogen” are associated with the mountain-building theory of:', hi: '"क्रेटोजन" और "ओरोजन" शब्द किसके पर्वत-निर्माण सिद्धांत से संबंधित हैं?' },
      options: [ { en: 'Harold Jeffreys', hi: 'हेरोल्ड जेफ़्रीज़' }, { en: 'R.A. Daly', hi: 'आर.ए. डेली' }, { en: 'John Joly', hi: 'जॉन जोली' }, { en: 'L. Kober', hi: 'एल. कोबर' } ],
      answer: 3,
      explain: { en: 'Kober’s geosynclinal theory: the geosyncline (orogen) is squeezed between two rigid forelands (kratogens). Jeffreys gave thermal contraction, Daly the sliding theory and Joly the radioactivity (thermal cycle) theory.', hi: 'कोबर का भू-अभिनति सिद्धांत: भू-अभिनति (ओरोजन) दो कठोर अग्रभूमियों (क्रेटोजन) के बीच दबती है। जेफ़्रीज़ ने तापीय संकुचन, डेली ने सर्पण और जोली ने रेडियोधर्मिता (तापीय चक्र) सिद्धांत दिया।' }
    },
    {
      id: 'g1-q17', unit: 'g1', topic: 'g1-t5', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Scholar) — A. W.M. Davis, B. W. Penck, C. L.C. King, D. J.T. Hack<br>List-II (Concept) — i. Dynamic equilibrium, ii. Pediplain, iii. Endrumpf, iv. Peneplain', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (विद्वान) — A. डब्ल्यू.एम. डेविस, B. डब्ल्यू. पेंक, C. एल.सी. किंग, D. जे.टी. हैक<br>सूची-II (अवधारणा) — i. गतिक संतुलन, ii. पेडीप्लेन, iii. एंडरम्फ़, iv. समप्राय मैदान' },
      options: [ 'A-iv, B-ii, C-iii, D-i', 'A-iv, B-iii, C-ii, D-i', 'A-iii, B-iv, C-i, D-ii', 'A-i, B-iii, C-ii, D-iv' ],
      answer: 1,
      explain: { en: 'Davis → peneplain; Penck → Endrumpf (end surface); King → pediplain; Hack → dynamic equilibrium. Option 1 swaps Penck and King; options 3 and 4 give Davis the wrong end-product.', hi: 'डेविस → समप्राय मैदान; पेंक → एंडरम्फ़ (अंतिम सतह); किंग → पेडीप्लेन; हैक → गतिक संतुलन। विकल्प 1 में पेंक–किंग उलटे; विकल्प 3 व 4 डेविस को गलत अंतिम रूप देते हैं।' }
    },
    {
      id: 'g1-q18', unit: 'g1', topic: 'g1-t5', kind: 'pyq',
      q: { en: 'Assertion (A): According to Penck, landforms depend on the ratio between the rate of uplift and the rate of erosion.<br>Reason (R): Penck assumed a rapid uplift followed by a long still-stand during which erosion took place.', hi: 'अभिकथन (A): पेंक के अनुसार स्थलरूप उत्थान की दर और अपरदन की दर के अनुपात पर निर्भर करते हैं।<br>कारण (R): पेंक ने तीव्र उत्थान और उसके बाद लंबी स्थिरता की कल्पना की, जिसमें अपरदन हुआ।' },
      options: AR,
      answer: 2,
      explain: { en: 'A correctly states Penck’s idea. R is false — “rapid uplift then still-stand” is Davis’s assumption. Penck said uplift and erosion happen at the same time, which is exactly why their ratio matters.', hi: 'A पेंक का विचार सही बताता है। R गलत है — "तीव्र उत्थान फिर स्थिरता" डेविस की मान्यता है। पेंक ने कहा कि उत्थान और अपरदन साथ-साथ होते हैं, इसीलिए उनका अनुपात महत्वपूर्ण है।' }
    },
    {
      id: 'g1-q19', unit: 'g1', topic: 'g1-t5', kind: 'practice',
      q: { en: 'Arrange the following models of landscape evolution in chronological order:<br>A. King’s pediplanation<br>B. Hack’s dynamic equilibrium<br>C. Davis’s geographical cycle<br>D. Penck’s morphological analysis', hi: 'स्थलरूप विकास के निम्नलिखित मॉडलों को कालक्रम में व्यवस्थित कीजिए:<br>A. किंग का पेडीप्लेनेशन<br>B. हैक का गतिक संतुलन<br>C. डेविस का भौगोलिक चक्र<br>D. पेंक का आकारिकीय विश्लेषण' },
      options: [ 'C, A, D, B', 'D, C, A, B', 'C, D, B, A', 'C, D, A, B' ],
      answer: 3,
      explain: { en: 'Davis (1899) → Penck (1924) → King (1948/1953) → Hack (1960). The other options either put King before Penck, Penck before Davis, or Hack before King.', hi: 'डेविस (1899) → पेंक (1924) → किंग (1948/1953) → हैक (1960)। अन्य विकल्प किंग को पेंक से पहले, पेंक को डेविस से पहले, या हैक को किंग से पहले रखते हैं।' }
    },
    {
      id: 'g1-q20', unit: 'g1', topic: 'g1-t5', kind: 'pyq',
      q: { en: 'Which one of the following is NOT an assumption of Davis’s geographical cycle?', hi: 'निम्नलिखित में से कौन-सा डेविस के भौगोलिक चक्र की मान्यता नहीं है?' },
      options: [ { en: 'Uplift is rapid and of short duration', hi: 'उत्थान तीव्र और अल्पकालिक होता है' }, { en: 'Erosion does not begin until uplift is complete', hi: 'उत्थान पूरा होने तक अपरदन शुरू नहीं होता' }, { en: 'Uplift and erosion go on simultaneously at varying rates', hi: 'उत्थान और अपरदन अलग-अलग दरों पर साथ-साथ चलते हैं' }, { en: 'Landscape is a function of structure, process and stage', hi: 'स्थलरूप संरचना, प्रक्रम और अवस्था का फलन है' } ],
      answer: 2,
      explain: { en: 'Simultaneous uplift and erosion is Penck’s view. Davis assumed rapid, short uplift, then a still-stand in which erosion works through stages, and his famous trio: structure, process, stage.', hi: 'साथ-साथ उत्थान और अपरदन पेंक का मत है। डेविस ने तीव्र, अल्पकालिक उत्थान, फिर स्थिरता जिसमें अपरदन अवस्थाओं से गुज़रता है, और प्रसिद्ध त्रयी — संरचना, प्रक्रम, अवस्था — मानी।' }
    },
    {
      id: 'g1-q21', unit: 'g1', topic: 'g1-t8', kind: 'practice',
      q: { en: 'A long, winding ridge of stratified sand and gravel deposited by meltwater streams flowing beneath a glacier is called:', hi: 'हिमनद के नीचे बहने वाली पिघले जल की धाराओं द्वारा जमा की गई स्तरित बालू व बजरी की लंबी, टेढ़ी-मेढ़ी कटक कहलाती है:' },
      options: [ { en: 'Drumlin', hi: 'ड्रमलिन' }, { en: 'Esker', hi: 'एस्कर' }, { en: 'Cirque', hi: 'सर्क' }, { en: 'Roche moutonnée', hi: 'रॉश मुटोने' } ],
      answer: 1,
      explain: { en: 'Esker = sorted, layered sand–gravel ridge from sub-glacial streams. A drumlin is an egg-shaped hill of unsorted till; a cirque and a roche moutonnée are erosional, not depositional, features.', hi: 'एस्कर = हिमनद के नीचे की धाराओं से बनी छँटी, परतदार बालू–बजरी कटक। ड्रमलिन अछँटे टिल की अंडाकार पहाड़ी है; सर्क और रॉश मुटोने अपरदनात्मक हैं, निक्षेपणात्मक नहीं।' }
    },
    {
      id: 'g1-q22', unit: 'g1', topic: 'g1-t6', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Weathering process) — A. Exfoliation, B. Carbonation, C. Hydrolysis, D. Frost wedging<br>List-II (Associated with) — i. Feldspar changing to clay, ii. Hot deserts with large daily temperature range, iii. Solution of limestone, iv. Cold climates with freeze–thaw', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (अपक्षय प्रक्रम) — A. अपशल्कन, B. कार्बोनेशन, C. जल-अपघटन, D. तुषार-क्रिया<br>सूची-II (संबंधित) — i. फ़ेल्डस्पार का मृत्तिका में बदलना, ii. अधिक दैनिक तापांतर वाले गर्म मरुस्थल, iii. चूना पत्थर का विलयन, iv. हिमीकरण–द्रवण वाली ठंडी जलवायु' },
      options: [ 'A-iii, B-ii, C-i, D-iv', 'A-ii, B-i, C-iii, D-iv', 'A-ii, B-iii, C-i, D-iv', 'A-iv, B-iii, C-i, D-ii' ],
      answer: 2,
      explain: { en: 'Exfoliation = onion-peeling in hot deserts; carbonation = CO₂-rich water dissolving limestone; hydrolysis = feldspar → clay; frost wedging = freeze–thaw in cold areas. Option 4 swaps the two physical processes; option 2 swaps the two chemical ones.', hi: 'अपशल्कन = गर्म मरुस्थलों में प्याज़-छिलका; कार्बोनेशन = CO₂-युक्त जल द्वारा चूना पत्थर घुलना; जल-अपघटन = फ़ेल्डस्पार → मृत्तिका; तुषार-क्रिया = ठंडे क्षेत्रों में हिमीकरण–द्रवण। विकल्प 4 दोनों भौतिक प्रक्रमों को, विकल्प 2 दोनों रासायनिक प्रक्रमों को उलट देता है।' }
    },
    {
      id: 'g1-q23', unit: 'g1', topic: 'g1-t7', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Drainage pattern) — A. Radial, B. Centripetal, C. Trellis, D. Dendritic<br>List-II (Example) — i. Loktak lake area (Manipur), ii. Amarkantak, iii. Folded Appalachians, iv. Uniform alluvium of the Ganga plain', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (अपवाह प्रतिरूप) — A. अरीय, B. अभिकेंद्री, C. जालीनुमा, D. द्रुमाकृतिक<br>सूची-II (उदाहरण) — i. लोकटक झील क्षेत्र (मणिपुर), ii. अमरकंटक, iii. वलित अप्लेशियन, iv. गंगा मैदान का समान जलोढ़' },
      options: [ 'A-i, B-ii, C-iii, D-iv', 'A-ii, B-i, C-iv, D-iii', 'A-iii, B-i, C-ii, D-iv', 'A-ii, B-i, C-iii, D-iv' ],
      answer: 3,
      explain: { en: 'Radial = rivers flow outward from a high centre (Amarkantak: Narmada, Son, Mahanadi tributaries); centripetal = rivers flow inward into a basin (Loktak); trellis = folded hard–soft rock (Appalachians); dendritic = uniform rock (Ganga plain). Option 1 swaps radial and centripetal — the commonest trap.', hi: 'अरीय = ऊँचे केंद्र से बाहर बहती नदियाँ (अमरकंटक: नर्मदा, सोन, महानदी की सहायक); अभिकेंद्री = बेसिन की ओर अंदर बहती नदियाँ (लोकटक); जालीनुमा = वलित कठोर–कोमल चट्टानें (अप्लेशियन); द्रुमाकृतिक = समान चट्टान (गंगा मैदान)। विकल्प 1 अरीय व अभिकेंद्री को उलटता है — सबसे आम जाल।' }
    },
    {
      id: 'g1-q24', unit: 'g1', topic: 'g1-t7', kind: 'practice',
      q: { en: 'The largest closed depression with a flat floor in karst topography is called:', hi: 'कार्स्ट स्थलाकृति में समतल तल वाला सबसे बड़ा बंद गर्त कहलाता है:' },
      options: [ { en: 'Polje', hi: 'पोल्जे' }, { en: 'Doline', hi: 'डोलाइन' }, { en: 'Uvala', hi: 'युवाला' }, { en: 'Swallow hole', hi: 'घोल रंध्र' } ],
      answer: 0,
      explain: { en: 'Size order: swallow hole/doline (small) < uvala (several dolines merged) < polje (largest, flat-floored). So polje is correct; the others are smaller karst depressions.', hi: 'आकार क्रम: घोल रंध्र/डोलाइन (छोटे) < युवाला (कई डोलाइन मिलकर) < पोल्जे (सबसे बड़ा, समतल तल)। अतः पोल्जे सही है; बाकी छोटे कार्स्ट गर्त हैं।' }
    },
    {
      id: 'g1-q25', unit: 'g1', topic: 'g1-t8', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Landform) — A. Barchan, B. Drumlin, C. Stack, D. Stalagmite<br>List-II (Agent) — i. Groundwater, ii. Wind, iii. Sea waves, iv. Glacier', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (स्थलरूप) — A. बरखान, B. ड्रमलिन, C. स्टैक, D. स्टैलेग्माइट<br>सूची-II (कारक) — i. भूमिगत जल, ii. पवन, iii. समुद्री लहरें, iv. हिमनद' },
      options: [ 'A-iv, B-ii, C-iii, D-i', 'A-ii, B-iv, C-iii, D-i', 'A-ii, B-iii, C-iv, D-i', 'A-i, B-iv, C-ii, D-iii' ],
      answer: 1,
      explain: { en: 'Barchan = crescent sand dune (wind); drumlin = till hill (glacier); stack = pillar of rock left by wave erosion (sea); stalagmite = calcite column rising from a cave floor (groundwater). Option 1 swaps wind and glacier; option 3 swaps glacier and sea.', hi: 'बरखान = अर्धचंद्राकार बालू टिब्बा (पवन); ड्रमलिन = टिल पहाड़ी (हिमनद); स्टैक = लहर अपरदन से बचा चट्टानी स्तंभ (समुद्र); स्टैलेग्माइट = गुफा के फ़र्श से उठता कैल्साइट स्तंभ (भूमिगत जल)। विकल्प 1 पवन–हिमनद उलटता है; विकल्प 3 हिमनद–समुद्र।' }
    }
  );
})();
