window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.extra = window.NETDATA.extra || {};
window.NETDATA.qlevel = window.NETDATA.qlevel || {};

Object.assign(window.NETDATA.extra, {
  'g3-t1': {
    level: 1,
    minutes: 25,
    before: { en: 'Recall plate tectonics in outline: plates move apart at ridges and one plate sinks under another at trenches.', hi: 'प्लेट विवर्तनिकी (Plate Tectonics) की मोटी बात याद कर लें: कटकों पर प्लेटें अलग होती हैं और खाइयों पर एक प्लेट दूसरी के नीचे धँसती है।' },
    goals: [
      { en: 'Draw and label the ocean-floor profile from coast to deep sea in the correct order.', hi: 'तट से गहरे समुद्र तक महासागरीय तल की परिच्छेदिका (profile) सही क्रम में बनाकर नामांकित कर सकेंगे।' },
      { en: 'Give the depth and slope range of shelf, slope and abyssal plain.', hi: 'महाद्वीपीय मग्नतट, ढाल और वितलीय मैदान की गहराई और ढाल बता सकेंगे।' },
      { en: 'Explain trenches and ridges through plate tectonics, with examples from each ocean.', hi: 'प्लेट विवर्तनिकी से खाइयों और कटकों को समझा सकेंगे और हर महासागर से उदाहरण दे सकेंगे।' },
      { en: 'Tell a seamount from a guyot and know where the deepest point lies.', hi: 'समुद्री पर्वत (seamount) और गायट (guyot) में अंतर तथा सबसे गहरे बिंदु की स्थिति बता सकेंगे।' }
    ],
    steps: [
      { title: { en: 'Imagine the sea drained away', hi: 'मान लीजिए समुद्र का पानी हटा दिया जाए' },
        body: { en: '<p>Suppose we could pull out all the water of the Atlantic like water from a bathtub. Would we see a smooth bowl? No. We would see <b>plains, mountain chains, isolated volcanoes and deep gorges</b> — a landscape as varied as the land. Echo-sounding (and later sonar) showed this in the twentieth century. The ocean floor is simply the part of the Earth’s crust that happens to lie under water. So the same forces that build land relief — plate movement, volcanism, sedimentation — also build ocean relief. Keep this one idea in mind and every feature in this lesson will make sense.</p>',
                hi: '<p>मान लीजिए हम अटलांटिक का सारा पानी बाथटब की तरह निकाल दें। क्या हमें एक चिकना कटोरा दिखेगा? नहीं। हमें <b>मैदान, पर्वत-श्रेणियाँ, अकेले ज्वालामुखी और गहरी खाइयाँ</b> दिखेंगी — बिल्कुल स्थल जैसी विविधता। बीसवीं सदी में प्रतिध्वनि-मापन (echo-sounding) और बाद में सोनार (sonar) से यह पता चला। महासागरीय तल पृथ्वी की पर्पटी का ही वह भाग है जो पानी के नीचे है। इसलिए जो बल स्थल पर उच्चावच बनाते हैं — प्लेट गति, ज्वालामुखीयता, अवसादन — वही समुद्र के नीचे भी काम करते हैं। यह एक बात याद रखें, तो इस पाठ की हर आकृति समझ में आ जाएगी।</p>' } },
      { title: { en: 'The continental margin: shelf, slope, rise', hi: 'महाद्वीपीय सीमांत: मग्नतट, ढाल, उत्थान' },
        body: { en: '<p>Walk from the beach into the sea (Diagram 1). First comes the <b>continental shelf</b> — really the drowned edge of the continent. Its gradient is about 1° or less and it ends at the <b>shelf break</b>, around 100–200 m deep. Its width varies hugely: very wide off Siberia, almost absent off Chile. Then the floor tilts more sharply: the <b>continental slope</b> (about 2°–5°) drops to roughly 3000 m and is cut by submarine canyons. At its foot, sediment sliding down piles up as a gentle apron — the <b>continental rise</b>. Shelf + slope + rise together are called the continental margin; beyond it the true ocean basin begins.</p>',
                hi: '<p>समुद्र तट से पानी में चलना शुरू करें (आरेख 1)। पहले आता है <b>महाद्वीपीय मग्नतट (Continental shelf)</b> — असल में महाद्वीप का डूबा हुआ किनारा। इसकी ढाल लगभग 1° या उससे कम है और यह लगभग 100–200 मीटर गहराई पर <b>मग्नतट भंग (shelf break)</b> पर समाप्त होता है। इसकी चौड़ाई बहुत बदलती है: साइबेरिया के पास बहुत चौड़ा, चिली के पास लगभग नहीं। फिर तल तेज़ी से झुकता है: <b>महाद्वीपीय ढाल (Continental slope)</b> (लगभग 2°–5°) करीब 3000 मीटर तक जाता है और इसमें पनडुब्बी कैनियन (submarine canyons) कटे होते हैं। इसके तल पर नीचे खिसकी तलछट एक कोमल ढलान बनाती है — <b>महाद्वीपीय उत्थान (Continental rise)</b>। ये तीनों मिलकर महाद्वीपीय सीमांत कहलाते हैं; इसके आगे असली महासागरीय बेसिन शुरू होता है।</p>' } },
      { title: { en: 'The deep basin: abyssal plains', hi: 'गहरा बेसिन: वितलीय मैदान' },
        body: { en: '<p>Beyond the rise lie the <b>abyssal (deep-sea) plains</b>, at about 3000–6000 m. Why are they so flat — the flattest surfaces on Earth? Because for millions of years fine clay, volcanic dust and the shells of tiny organisms have settled like snow, filling every hollow of the rough volcanic crust beneath. Think of fresh snow burying a rocky field: the rocks vanish and a smooth sheet remains. Here and there volcanic peaks rise from these plains. A peak that does not reach the surface is a <b>seamount</b>; one whose top was cut flat by waves when it stood at sea level and which later sank is a <b>guyot</b> (Diagram 2).</p>',
                hi: '<p>उत्थान के आगे लगभग 3000–6000 मीटर गहराई पर <b>वितलीय (गहरे समुद्री) मैदान (Abyssal plains)</b> हैं। ये पृथ्वी की सबसे समतल सतहें क्यों हैं? क्योंकि लाखों वर्षों से महीन मिट्टी, ज्वालामुखी धूल और सूक्ष्म जीवों के कवच बर्फ़ की तरह बैठते रहे और नीचे की ऊबड़-खाबड़ ज्वालामुखी पर्पटी के हर गड्ढे को भर दिया। जैसे ताज़ा बर्फ़ पथरीले खेत को ढक दे — पत्थर छिप जाते हैं, चिकनी चादर बचती है। इन मैदानों से कहीं-कहीं ज्वालामुखी शिखर उठते हैं। जो शिखर सतह तक नहीं पहुँचता वह <b>समुद्री पर्वत (seamount)</b> है; जिसका शीर्ष समुद्र तल पर रहते समय लहरों ने समतल कर दिया और बाद में वह डूब गया, वह <b>गायट (guyot)</b> है (आरेख 2)।</p>' } },
      { title: { en: 'Ridges: where the floor is born', hi: 'कटक: जहाँ तल जन्म लेता है' },
        body: { en: '<p>Running through the middle of the oceans is the <b>mid-ocean ridge</b>, the longest mountain system on Earth. Along its crest is a <b>rift valley</b> where two plates move apart and magma rises to make new crust — this is sea-floor spreading. So the youngest ocean floor is at the ridge and it gets older towards the continents. The <b>Mid-Atlantic Ridge</b> runs north–south down the whole Atlantic; <b>Iceland</b> is a piece of it standing above the sea. In the Arabian Sea we have the <b>Carlsberg Ridge</b>. When you draw a ridge in an answer, always show the central rift — examiners look for it.</p>',
                hi: '<p>महासागरों के बीच से <b>मध्य-महासागरीय कटक (Mid-ocean ridge)</b> गुज़रता है, जो पृथ्वी का सबसे लंबा पर्वत-तंत्र है। इसके शिखर पर एक <b>भ्रंश घाटी (rift valley)</b> होती है जहाँ दो प्लेटें अलग होती हैं और मैग्मा ऊपर आकर नई पर्पटी बनाता है — यही सागर-नितल प्रसरण (sea-floor spreading) है। इसलिए सबसे नया तल कटक पर है और महाद्वीपों की ओर पुराना होता जाता है। <b>मध्य-अटलांटिक कटक</b> पूरे अटलांटिक में उत्तर से दक्षिण चलता है; <b>आइसलैंड</b> इसका समुद्र से ऊपर उठा भाग है। अरब सागर में <b>कार्ल्सबर्ग कटक</b> है। उत्तर में कटक बनाते समय बीच की भ्रंश घाटी अवश्य दिखाएँ — परीक्षक इसे देखते हैं।</p>' } },
      { title: { en: 'Trenches: where the floor dies', hi: 'खाइयाँ: जहाँ तल नष्ट होता है' },
        body: { en: '<p>If new floor is made at ridges, old floor must be destroyed somewhere. That happens at <b>trenches</b> — long, narrow, very deep troughs where an oceanic plate bends down and sinks (subducts) under another plate. That is why trenches lie at the edges of oceans, not the middle, and why they come with earthquakes and a curved line of volcanic islands (island arc) beside them. Most trenches ring the Pacific. The deepest point of all is the <b>Challenger Deep in the Mariana Trench</b> (about 11 km). Learn the "deepest of each ocean" set: Atlantic — <b>Puerto Rico Trench</b>; Indian — <b>Java (Sunda) Trench</b>.</p>',
                hi: '<p>यदि कटक पर नया तल बनता है तो पुराना तल कहीं नष्ट भी होना चाहिए। यह <b>खाइयों (Trenches)</b> पर होता है — लंबे, सँकरे, बहुत गहरे गर्त जहाँ एक महासागरीय प्लेट मुड़कर दूसरी प्लेट के नीचे धँसती है (subduction)। इसीलिए खाइयाँ महासागर के बीच नहीं, किनारों पर होती हैं, और इनके साथ भूकंप तथा ज्वालामुखी द्वीपों की चापाकार पंक्ति (द्वीप चाप, island arc) मिलती है। अधिकांश खाइयाँ प्रशांत महासागर को घेरे हैं। सबसे गहरा बिंदु <b>मेरियाना खाई का चैलेंजर गर्त</b> (लगभग 11 किमी) है। "हर महासागर का सबसे गहरा" याद रखें: अटलांटिक — <b>प्यूर्टो रिको खाई</b>; हिंद — <b>जावा (सुंडा) खाई</b>।</p>' } },
      { title: { en: 'Why it matters for India', hi: 'भारत के लिए इसका महत्व' },
        body: { en: '<p>This is not just a list of shapes. The shelf is the most useful part of the ocean for people: shallow water lets sunlight reach the bottom, so plankton and fish are plentiful; rivers dump sediment there, so oil, gas and placer minerals collect. India’s <b>Bombay High</b> oilfield lies on the western continental shelf. The wide shelf off the west coast also supports major fisheries. The legal limits of a country’s sea (topic 6, UNCLOS) are partly defined by the continental shelf. So when a question asks "why is the shelf important", answer: <b>fisheries, minerals and oil, legal sea rights</b>.</p>',
                hi: '<p>यह केवल आकृतियों की सूची नहीं है। मनुष्य के लिए मग्नतट समुद्र का सबसे उपयोगी भाग है: उथले पानी में सूर्य का प्रकाश तल तक पहुँचता है, इसलिए प्लवक (plankton) और मछलियाँ बहुत होती हैं; नदियाँ यहीं तलछट डालती हैं, इसलिए तेल, गैस और प्लेसर खनिज जमा होते हैं। भारत का <b>बॉम्बे हाई</b> तेल क्षेत्र पश्चिमी महाद्वीपीय मग्नतट पर है। पश्चिमी तट का चौड़ा मग्नतट बड़े मत्स्य क्षेत्र को भी सहारा देता है। किसी देश की समुद्री कानूनी सीमाएँ (विषय 6, UNCLOS) भी आंशिक रूप से मग्नतट से तय होती हैं। तो "मग्नतट क्यों महत्वपूर्ण है" पूछे जाने पर लिखें: <b>मत्स्य, खनिज व तेल, समुद्री कानूनी अधिकार</b>।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Fix the order with the line <b>"Shelf Slips, Rises, then Abyss"</b>: shelf → slope → rise → abyssal plain, with ridges in the middle of the basin and trenches at its edges. Numbers to carry: shelf gradient ≤1°, shelf break ~100–200 m, slope 2°–5°, abyssal plain 3000–6000 m, Challenger Deep ~11 km. Pairs to carry: seamount = pointed peak below sea; guyot = flat-topped; Iceland = Mid-Atlantic Ridge; Carlsberg Ridge = Arabian Sea. In a long answer, draw Diagram 1 across half a page and label every part — it alone earns a big share of the marks.</p>',
                hi: '<p>क्रम याद रखने के लिए: <b>मग्नतट → ढाल → उत्थान → वितलीय मैदान</b>, बेसिन के बीच में कटक और किनारों पर खाइयाँ। संख्याएँ: मग्नतट ढाल ≤1°, मग्नतट भंग ~100–200 मीटर, ढाल 2°–5°, वितलीय मैदान 3000–6000 मीटर, चैलेंजर गर्त ~11 किमी। जोड़े: समुद्री पर्वत = समुद्र के नीचे नुकीला शिखर; गायट = समतल शीर्ष; आइसलैंड = मध्य-अटलांटिक कटक; कार्ल्सबर्ग कटक = अरब सागर। लंबे उत्तर में आरेख 1 को आधे पृष्ठ में बनाकर हर भाग नामांकित करें — इससे ही अंकों का बड़ा भाग मिल जाता है।</p>' } }
    ],
    diagrams: [
      { title: { en: 'Profile of the ocean floor', hi: 'महासागरीय तल की परिच्छेदिका' },
        svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<polygon class="f7" points="32,62 392,62 392,92 384,72 376,58 368,72 350,232 338,232 322,184 296,180 266,122 259,110 254,121 249,121 244,110 237,122 207,180 152,182 122,154 92,72"/>
<path class="f8" d="M8 262 L8 54 L32 54 L32 62 L92 72 L122 154 L152 182 L207 180 L237 122 L244 110 L249 121 L254 121 L259 110 L266 122 L296 180 L322 184 L338 232 L350 232 L368 72 L376 58 L384 72 L392 92 L392 262 Z"/>
<path class="ln" d="M8 54 L32 54 L32 62 L92 72 L122 154 L152 182 L207 180 L237 122 L244 110 L249 121 L254 121 L259 110 L266 122 L296 180 L322 184 L338 232 L350 232 L368 72 L376 58 L384 72 L392 92"/>
<line class="cool" x1="32" y1="62" x2="392" y2="62"/>
<text class="ts" x="160" y="57">Sea level</text>
<text class="tb" x="10" y="46">Continent</text>
<line class="ln2" x1="62" y1="70" x2="62" y2="90"/><text class="ts" x="14" y="100">Continental</text><text class="ts" x="14" y="111">shelf</text>
<circle class="F4" cx="92" cy="72" r="3"/><text class="ts" x="98" y="80">Shelf break</text><text class="ts" x="98" y="90">~100–200 m</text>
<text class="ts" x="122" y="118">Continental</text><text class="ts" x="122" y="129">slope 2°–5°</text>
<line class="ln2" x1="138" y1="172" x2="110" y2="224"/><text class="ts" x="60" y="236">Continental rise</text>
<text class="ts" x="150" y="198">Abyssal plain</text>
<text class="ts" x="150" y="210">3000–6000 m</text>
<text class="tb" x="251" y="92" text-anchor="middle">Mid-ocean ridge</text>
<line class="ln2" x1="251" y1="128" x2="251" y2="146"/><text class="ts" x="251" y="157" text-anchor="middle">Rift valley</text>
<line class="ln2" x1="344" y1="236" x2="344" y2="244"/><text class="ts" x="344" y="256" text-anchor="middle">Trench (~11 km max)</text>
<text class="ts" x="390" y="46" text-anchor="end">Island arc</text>
<text class="ts" x="300" y="212">Abyssal plain</text>
</svg>`,
        caption: { en: 'Coast to deep sea: shelf (≤1°) ends at the shelf break; the steeper slope and the sediment apron of the rise lead to the flat abyssal plain. The ridge (with central rift) rises in mid-basin; the trench and island arc mark a subduction zone at the edge. Vertical scale greatly exaggerated.', hi: 'तट से गहरे समुद्र तक: Continental shelf = महाद्वीपीय मग्नतट (≤1°), Shelf break = मग्नतट भंग; Continental slope = महाद्वीपीय ढाल; Continental rise = महाद्वीपीय उत्थान (तलछट का ढेर); Abyssal plain = वितलीय मैदान; Mid-ocean ridge = मध्य-महासागरीय कटक, Rift valley = भ्रंश घाटी; Trench = खाई; Island arc = द्वीप चाप। ऊर्ध्वाधर पैमाना बहुत बढ़ाकर दिखाया गया है।' } },
      { title: { en: 'Volcanic island, seamount, guyot and trench', hi: 'ज्वालामुखी द्वीप, समुद्री पर्वत, गायट और खाई' },
        svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="8" y="50" width="384" height="150"/>
<polygon class="f8" points="8,200 18,200 52,36 66,36 100,200 120,200 158,92 196,200 212,200 244,104 276,104 306,200 320,200 344,240 358,240 380,150 392,150 392,242 8,242"/>
<path class="ln" d="M8 200 L18 200 L52 36 L66 36 L100 200 L120 200 L158 92 L196 200 L212 200 L244 104 L276 104 L306 200 L320 200 L344 240 L358 240 L380 150 L392 150"/>
<line class="cool" x1="8" y1="50" x2="392" y2="50"/>
<text class="ts" x="300" y="44">Sea level</text>
<text class="ts" x="59" y="26" text-anchor="middle">Volcanic island</text>
<text class="ts" x="158" y="70" text-anchor="middle">Seamount</text>
<text class="ts" x="158" y="82" text-anchor="middle">(peak below sea)</text>
<text class="ts" x="260" y="84" text-anchor="middle">Guyot</text>
<text class="ts" x="260" y="96" text-anchor="middle">wave-cut flat top</text>
<text class="ts" x="330" y="190">Trench</text>
<text class="ts" x="200" y="222" text-anchor="middle">Abyssal floor</text>
</svg>`,
        caption: { en: 'A guyot was once an island or near-surface peak whose top was planed by waves; as the old ocean crust cooled and sank, it ended up deep below sea level. A seamount keeps its pointed top. Trenches lie where crust is subducted.', hi: 'Volcanic island = ज्वालामुखी द्वीप; Seamount = समुद्री पर्वत (नुकीला शिखर, सतह से नीचे); Guyot = गायट — पहले सतह के पास था, लहरों ने शीर्ष समतल किया (wave-cut flat top), फिर पुरानी पर्पटी के ठंडी होकर धँसने से गहराई में चला गया (sank); Trench = खाई; Abyssal floor = वितलीय तल।' } }
    ],
    mistakes: [
      { en: 'Thinking the deepest parts are in mid-ocean. Mid-ocean has ridges (shallower); the deepest trenches are at ocean margins near subduction zones.', hi: 'यह मानना कि सबसे गहरे भाग महासागर के बीच में हैं। बीच में कटक (कम गहरे) हैं; सबसे गहरी खाइयाँ किनारों पर क्षेपण (subduction) क्षेत्रों में हैं।' },
      { en: 'Swapping slope and rise: the slope is the steep part; the rise is the gentle sediment apron at its foot.', hi: 'ढाल और उत्थान को उलटना: ढाल (slope) खड़ा भाग है; उत्थान (rise) उसके तल पर तलछट का कोमल ढलान है।' },
      { en: 'Calling every seamount a guyot. Only a flat-topped one is a guyot.', hi: 'हर समुद्री पर्वत को गायट कहना। केवल समतल शीर्ष वाला ही गायट है।' }
    ],
    check: [
      { q: { en: 'Put in order from the coast: rise, shelf, abyssal plain, slope.', hi: 'तट से क्रम में रखें: उत्थान, मग्नतट, वितलीय मैदान, ढाल।' }, a: { en: 'Shelf → slope → rise → abyssal plain.', hi: 'मग्नतट → ढाल → उत्थान → वितलीय मैदान।' } },
      { q: { en: 'Deepest trench of the Atlantic and of the Indian Ocean?', hi: 'अटलांटिक और हिंद महासागर की सबसे गहरी खाई?' }, a: { en: 'Puerto Rico Trench; Java (Sunda) Trench.', hi: 'प्यूर्टो रिको खाई; जावा (सुंडा) खाई।' } },
      { q: { en: 'Why are abyssal plains so flat?', hi: 'वितलीय मैदान इतने समतल क्यों हैं?' }, a: { en: 'Fine sediment has settled for millions of years and buried the rough crust beneath.', hi: 'लाखों वर्षों से महीन तलछट जमकर नीचे की ऊबड़-खाबड़ पर्पटी को ढक चुकी है।' } },
      { q: { en: 'Which ridge lies in the Arabian Sea?', hi: 'अरब सागर में कौन-सा कटक है?' }, a: { en: 'Carlsberg Ridge.', hi: 'कार्ल्सबर्ग कटक।' } }
    ]
  },

  'g3-t2': {
    level: 1,
    minutes: 30,
    before: { en: 'Recall that water heats and cools slowly, and that evaporation leaves salt behind while rain adds fresh water.', hi: 'याद करें कि पानी धीरे गर्म और ठंडा होता है, और वाष्पीकरण नमक छोड़ देता है जबकि वर्षा मीठा पानी जोड़ती है।' },
    goals: [
      { en: 'Draw the temperature–depth curve and name the three layers, including the thermocline.', hi: 'तापमान–गहराई वक्र बनाकर ताप-प्रवणता (thermocline) सहित तीन परतों के नाम बता सकेंगे।' },
      { en: 'Explain why salinity peaks in the subtropics and not at the equator.', hi: 'समझा सकेंगे कि लवणता भूमध्य रेखा पर नहीं, उपोष्ण कटिबंध में अधिकतम क्यों होती है।' },
      { en: 'List the factors that raise or lower salinity and apply them to Indian seas.', hi: 'लवणता बढ़ाने-घटाने वाले कारक गिनाकर भारतीय समुद्रों पर लागू कर सकेंगे।' },
      { en: 'Link temperature and salinity to water density.', hi: 'तापमान और लवणता को पानी के घनत्व से जोड़ सकेंगे।' }
    ],
    steps: [
      { title: { en: 'Two dials of every sea', hi: 'हर समुद्र के दो डायल' },
        body: { en: '<p>Every sample of sea water can be described by two numbers — its <b>temperature</b> and its <b>salinity</b>. Together they decide its <b>density</b>, and density decides whether the water floats at the top or sinks to the bottom. So these two dials control layering of the ocean, deep currents (topic 3), fish distribution and even climate. In this lesson we read each dial in two directions: how it changes with <b>latitude</b> (across the surface) and how it changes with <b>depth</b> (downwards).</p>',
                hi: '<p>समुद्र के पानी के हर नमूने को दो संख्याओं से बताया जा सकता है — उसका <b>तापमान</b> और उसकी <b>लवणता (salinity)</b>। दोनों मिलकर उसका <b>घनत्व</b> तय करते हैं, और घनत्व तय करता है कि पानी ऊपर तैरेगा या नीचे डूबेगा। इसलिए ये दो डायल महासागर की परतों, गहरी धाराओं (विषय 3), मछलियों के वितरण और जलवायु तक को नियंत्रित करते हैं। इस पाठ में हम हर डायल को दो दिशाओं में पढ़ेंगे: <b>अक्षांश</b> के साथ (सतह पर) और <b>गहराई</b> के साथ (नीचे की ओर) बदलाव।</p>' } },
      { title: { en: 'Temperature across the surface', hi: 'सतह पर तापमान' },
        body: { en: '<p>Surface temperature falls from the equator towards the poles, because the Sun’s rays are more slanting at high latitudes. But the warmest belt is slightly <b>north of the equator</b>, since the Northern Hemisphere has more land, which heats up and warms the nearby sea. Enclosed tropical seas such as the <b>Red Sea and Persian Gulf</b> get very warm. Currents bend the pattern: warm currents push isotherms poleward, cold currents pull them equatorward. Offshore winds cause <b>upwelling</b> of cold water, so west coasts in the tropics are cooler. The annual range at sea is small compared with land.</p>',
                hi: '<p>सतह का तापमान भूमध्य रेखा से ध्रुवों की ओर घटता है, क्योंकि ऊँचे अक्षांशों पर सूर्य की किरणें अधिक तिरछी पड़ती हैं। पर सबसे गर्म पट्टी भूमध्य रेखा से थोड़ा <b>उत्तर</b> में है, क्योंकि उत्तरी गोलार्ध में स्थल अधिक है जो गर्म होकर पास के समुद्र को गर्म करता है। <b>लाल सागर और फ़ारस की खाड़ी</b> जैसे घिरे उष्ण समुद्र बहुत गर्म हो जाते हैं। धाराएँ यह प्रतिरूप मोड़ती हैं: गर्म धाराएँ समताप रेखाओं को ध्रुव की ओर, ठंडी धाराएँ भूमध्य रेखा की ओर खींचती हैं। अपतट पवनें ठंडे पानी का <b>उत्प्रवाह (upwelling)</b> कराती हैं, इसलिए उष्ण कटिबंध के पश्चिमी तट ठंडे रहते हैं। समुद्र पर वार्षिक तापांतर स्थल की तुलना में कम होता है।</p>' } },
      { title: { en: 'Temperature with depth: the thermocline', hi: 'गहराई के साथ तापमान: ताप-प्रवणता' },
        body: { en: '<p>Now go down (Diagram 1). In low latitudes there are three layers. On top is a <b>warm mixed layer</b>, stirred by waves and wind so its temperature is nearly uniform (NCERT generalises it to about 500 m). Below it, temperature falls very fast with depth — this zone is the <b>thermocline</b>. Below the thermocline lies a huge, dark, <b>cold deep layer</b> near 0–4°C all the way to the floor. Most of the ocean’s volume is this cold water. In polar seas the surface is already cold, so the curve is almost vertical — there is <b>no clear thermocline</b>. A thermocline acts like a lid, stopping mixing between top and bottom.</p>',
                hi: '<p>अब नीचे चलें (आरेख 1)। निम्न अक्षांशों में तीन परतें होती हैं। सबसे ऊपर <b>गर्म मिश्रित परत (mixed layer)</b>, जिसे लहरें और पवन हिलाती रहती हैं इसलिए तापमान लगभग एक-सा रहता है (NCERT इसे लगभग 500 मीटर बताता है)। इसके नीचे गहराई के साथ तापमान बहुत तेज़ी से गिरता है — यही <b>ताप-प्रवणता (thermocline)</b> है। उसके नीचे विशाल, अँधेरी, <b>ठंडी गहरी परत</b> है जिसका तापमान तल तक लगभग 0–4°C रहता है। महासागर का अधिकांश आयतन यही ठंडा पानी है। ध्रुवीय समुद्रों में सतह पहले से ठंडी है, इसलिए वक्र लगभग खड़ा रहता है — <b>स्पष्ट ताप-प्रवणता नहीं</b> होती। ताप-प्रवणता ढक्कन की तरह ऊपर-नीचे के मिश्रण को रोकती है।</p>' } },
      { title: { en: 'What salinity means', hi: 'लवणता का अर्थ' },
        body: { en: '<p><b>Salinity</b> is the total weight of dissolved salts in 1000 g of sea water, written in parts per thousand (‰). The world average is about <b>35‰</b> — 35 g of salt in a kilogram of water. About 77.7% of the salt is sodium chloride. A surprising fact found by Dittmar is that the <b>proportions</b> of the different salts are nearly the same everywhere; only the total amount changes. Lines joining places of equal salinity are <b>isohalines</b>, and a layer where salinity changes sharply with depth is a <b>halocline</b>. Now, what changes the total? Only adding or removing fresh water.</p>',
                hi: '<p><b>लवणता</b> 1000 ग्राम समुद्री जल में घुले लवणों का कुल भार है, जिसे प्रति हज़ार भाग (‰) में लिखते हैं। विश्व औसत लगभग <b>35‰</b> है — एक किलो पानी में 35 ग्राम नमक। इसमें लगभग 77.7% सोडियम क्लोराइड है। डिटमार (Dittmar) ने पाया कि विभिन्न लवणों का <b>अनुपात</b> हर जगह लगभग एक-सा रहता है; केवल कुल मात्रा बदलती है। समान लवणता वाले स्थानों को मिलाने वाली रेखाएँ <b>समलवण रेखाएँ (isohalines)</b> हैं, और जिस परत में गहराई के साथ लवणता तेज़ी से बदले वह <b>लवण-प्रवणता (halocline)</b> है। कुल मात्रा क्या बदलता है? केवल मीठा पानी जुड़ना या निकलना।</p>' } },
      { title: { en: 'Salinity across latitudes', hi: 'अक्षांशों के साथ लवणता' },
        body: { en: '<p>Think of the sea as a pot of salty water. <b>Evaporation</b> and <b>freezing</b> take out fresh water and leave salt — salinity rises. <b>Rain, river inflow and melting ice</b> add fresh water — salinity falls. Now look at Diagram 2. At the equator it is hot, but it also rains almost daily, so salinity dips a little. In the <b>subtropics (about 20°–30°)</b> the sky is clear, air is dry and sinking, winds are steady — evaporation is high and rain is low, so salinity is highest. Towards the poles evaporation is weak and melting ice adds fresh water, so salinity falls. The curve has two humps with a dip in the middle.</p>',
                hi: '<p>समुद्र को खारे पानी का बर्तन समझिए। <b>वाष्पीकरण</b> और <b>जमना</b> मीठा पानी निकालकर नमक छोड़ देते हैं — लवणता बढ़ती है। <b>वर्षा, नदियों का पानी और पिघलती बर्फ़</b> मीठा पानी जोड़ते हैं — लवणता घटती है। अब आरेख 2 देखें। भूमध्य रेखा पर गर्मी है पर लगभग रोज़ वर्षा भी होती है, इसलिए लवणता थोड़ी घटती है। <b>उपोष्ण कटिबंध (लगभग 20°–30°)</b> में आकाश साफ़, हवा शुष्क और नीचे उतरती हुई, पवनें स्थिर — वाष्पीकरण अधिक और वर्षा कम, इसलिए लवणता सबसे अधिक। ध्रुवों की ओर वाष्पीकरण कमज़ोर है और पिघली बर्फ़ मीठा पानी जोड़ती है, इसलिए लवणता घटती है। वक्र में दो कूबड़ और बीच में गड्ढा होता है।</p>' } },
      { title: { en: 'Enclosed seas and Indian examples', hi: 'घिरे समुद्र और भारतीय उदाहरण' },
        body: { en: '<p>Enclosed seas exaggerate the rule because their water mixes little with the open ocean. The <b>Red Sea</b> (~41‰ in the north) lies in a hot desert with almost no rivers; the <b>Baltic Sea</b> is cold, receives many rivers and has very low salinity. Inland lakes go far beyond the ocean: <b>Lake Van (Turkey) 330‰, Dead Sea 238‰, Great Salt Lake 220‰</b> (NCERT figures). Closer home, the <b>Bay of Bengal is less saline than the Arabian Sea</b>, because the Ganga–Brahmaputra and other big rivers pour fresh water into the Bay and it receives heavy monsoon rain, while the Arabian Sea sits next to dry lands with higher evaporation.</p>',
                hi: '<p>घिरे समुद्रों में यह नियम और बढ़ जाता है क्योंकि उनका पानी खुले महासागर से कम मिलता है। <b>लाल सागर</b> (उत्तर में ~41‰) गर्म मरुस्थल में है और इसमें लगभग कोई नदी नहीं गिरती; <b>बाल्टिक सागर</b> ठंडा है, कई नदियाँ गिरती हैं, इसलिए लवणता बहुत कम है। स्थलीय झीलें महासागर से बहुत आगे हैं: <b>वान झील (तुर्की) 330‰, मृत सागर 238‰, ग्रेट साल्ट लेक 220‰</b> (NCERT आँकड़े)। भारत में, <b>बंगाल की खाड़ी अरब सागर से कम लवणीय</b> है, क्योंकि गंगा–ब्रह्मपुत्र और अन्य बड़ी नदियाँ खाड़ी में मीठा पानी डालती हैं और भारी मानसूनी वर्षा होती है, जबकि अरब सागर शुष्क भूमि के पास है जहाँ वाष्पीकरण अधिक है।</p>' } },
      { title: { en: 'Link to density — and the exam summary', hi: 'घनत्व से संबंध — और परीक्षा सारांश' },
        body: { en: '<p><b>Cold + salty = dense.</b> Dense water sinks, and this sinking in polar seas starts the slow deep ocean circulation called <b>thermohaline circulation</b> ("thermo" = heat, "haline" = salt). That is the bridge to the next lesson. For the exam: average 35‰; maximum in subtropics; thermocline = rapid fall of temperature with depth; no clear thermocline in polar seas; Van > Dead Sea > Great Salt Lake; Bay of Bengal less saline than Arabian Sea; NaCl ≈ 77.7%. In a long answer draw both diagrams and explain each factor with an example.</p>',
                hi: '<p><b>ठंडा + खारा = भारी (घना)।</b> घना पानी डूबता है, और ध्रुवीय समुद्रों में यह डूबना धीमे गहरे महासागरीय परिसंचरण की शुरुआत करता है जिसे <b>तापलवणीय परिसंचरण (thermohaline circulation)</b> कहते हैं ("थर्मो" = ताप, "हैलाइन" = लवण)। यही अगले पाठ का पुल है। परीक्षा के लिए: औसत 35‰; अधिकतम उपोष्ण कटिबंध में; ताप-प्रवणता = गहराई के साथ तापमान का तेज़ गिरना; ध्रुवीय समुद्रों में स्पष्ट ताप-प्रवणता नहीं; वान > मृत सागर > ग्रेट साल्ट लेक; बंगाल की खाड़ी अरब सागर से कम लवणीय; NaCl ≈ 77.7%। लंबे उत्तर में दोनों आरेख बनाएँ और हर कारक उदाहरण सहित समझाएँ।</p>' } }
    ],
    diagrams: [
      { title: { en: 'Temperature–depth curve', hi: 'तापमान–गहराई वक्र' },
        svg: `<svg class="dg" viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
<rect class="f3" x="60" y="40" width="310" height="26"/>
<rect class="f4" x="60" y="66" width="310" height="40"/>
<rect class="f1" x="60" y="106" width="310" height="134"/>
<line class="ln" x1="60" y1="40" x2="370" y2="40"/><line class="ln" x1="60" y1="40" x2="60" y2="240"/>
<text class="ts" x="60" y="32" text-anchor="middle">0</text><text class="ts" x="163" y="32" text-anchor="middle">10</text><text class="ts" x="267" y="32" text-anchor="middle">20</text><text class="ts" x="370" y="32" text-anchor="middle">30</text>
<text class="tb" x="215" y="16" text-anchor="middle">Temperature (°C)</text>
<text class="ts" x="54" y="44" text-anchor="end">0</text><text class="ts" x="54" y="110" text-anchor="end">1000</text><text class="ts" x="54" y="176" text-anchor="end">2000</text><text class="ts" x="54" y="242" text-anchor="end">3000</text>
<text class="tb" x="8" y="262">Depth (m) ↓</text>
<path class="hot" d="M318 40 L313 66 C300 80 160 96 124 106 C104 114 96 140 92 240"/>
<path class="cool" d="M78 40 L82 60 L82 240"/>
<text class="ts" x="326" y="57">Mixed layer</text>
<text class="tb" x="250" y="90">Thermocline</text>
<text class="ts" x="250" y="101">rapid fall with depth</text>
<text class="ts" x="180" y="170">Cold deep layer (0–4°C)</text>
<text class="ts" x="100" y="210">Low latitude</text>
<text class="ts" x="100" y="222">High latitude: no thermocline</text>
<line class="hot" x1="90" y1="206" x2="98" y2="206"/><line class="cool" x1="90" y1="218" x2="98" y2="218"/>
</svg>`,
        caption: { en: 'Low-latitude ocean (red curve): warm mixed layer, then the thermocline where temperature drops quickly, then the cold deep layer. Polar water (blue) is cold from top to bottom, so it has no clear thermocline. Depths are schematic.', hi: 'लाल वक्र = निम्न अक्षांश: Mixed layer = गर्म मिश्रित परत, Thermocline = ताप-प्रवणता (तापमान तेज़ी से गिरता है), Cold deep layer = ठंडी गहरी परत (0–4°C)। नीला वक्र = उच्च अक्षांश: ऊपर से नीचे तक ठंडा, इसलिए स्पष्ट ताप-प्रवणता नहीं। गहराइयाँ योजनात्मक हैं।' } },
      { title: { en: 'Surface salinity by latitude', hi: 'अक्षांश के अनुसार सतही लवणता' },
        svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="50" y1="210" x2="380" y2="210"/><line class="ln" x1="50" y1="40" x2="50" y2="210"/>
<text class="ts" x="44" y="64" text-anchor="end">36</text><text class="ts" x="44" y="124" text-anchor="end">35</text><text class="ts" x="44" y="184" text-anchor="end">34</text>
<line class="dash" x1="50" y1="120" x2="380" y2="120"/>
<text class="tb" x="8" y="28">Salinity (‰)</text>
<text class="ts" x="60" y="224" text-anchor="middle">60°N</text><text class="ts" x="113" y="224" text-anchor="middle">30°N</text><text class="ts" x="160" y="224" text-anchor="middle">20°N</text><text class="ts" x="215" y="224" text-anchor="middle">0°</text><text class="ts" x="270" y="224" text-anchor="middle">20°S</text><text class="ts" x="317" y="224" text-anchor="middle">30°S</text><text class="ts" x="370" y="224" text-anchor="middle">60°S</text>
<text class="tb" x="215" y="244" text-anchor="middle">Latitude</text>
<path class="hot" d="M60 190 C90 150 110 64 135 62 C165 60 185 104 215 106 C245 104 265 60 295 62 C320 64 340 150 370 190"/>
<text class="ts" x="135" y="54" text-anchor="middle">Maximum: subtropics</text>
<text class="ts" x="295" y="54" text-anchor="middle">Maximum: subtropics</text>
<text class="ts" x="215" y="140" text-anchor="middle">Dip at equator</text>
<text class="ts" x="215" y="152" text-anchor="middle">(heavy daily rain)</text>
<text class="ts" x="250" y="190">Low towards poles: melt,</text><text class="ts" x="250" y="201">weak evaporation</text>
<text class="ts" x="232" y="116">35‰ average</text>
</svg>`,
        caption: { en: 'Two subtropical maxima (high evaporation, little rain, clear skies) with a slight dip at the equator (rain) and a fall towards the poles (melting ice, weak evaporation). Values schematic around the 35‰ mean.', hi: 'Maximum: subtropics = उपोष्ण कटिबंध में अधिकतम (अधिक वाष्पीकरण, कम वर्षा); Dip at equator = भूमध्य रेखा पर हल्की कमी (रोज़ की भारी वर्षा); Low = ध्रुवों की ओर कम (बर्फ़ पिघलना, कमज़ोर वाष्पीकरण)। 35‰ औसत रेखा के आसपास योजनात्मक मान।' } }
    ],
    mistakes: [
      { en: 'Saying salinity is highest at the equator. It is highest in the subtropics; the equator has heavy rain.', hi: 'यह कहना कि लवणता भूमध्य रेखा पर सबसे अधिक है। यह उपोष्ण कटिबंध में अधिकतम है; भूमध्य रेखा पर भारी वर्षा होती है।' },
      { en: 'Confusing thermocline (temperature) with halocline (salinity).', hi: 'ताप-प्रवणता (thermocline — तापमान) और लवण-प्रवणता (halocline — लवणता) में भ्रम।' },
      { en: 'Thinking the Dead Sea is the saltiest water body; by NCERT figures Lake Van is higher.', hi: 'मृत सागर को सबसे खारा मानना; NCERT आँकड़ों में वान झील अधिक है।' }
    ],
    check: [
      { q: { en: 'What is the thermocline?', hi: 'ताप-प्रवणता (thermocline) क्या है?' }, a: { en: 'The layer in which temperature falls rapidly with depth, below the mixed layer.', hi: 'मिश्रित परत के नीचे वह परत जिसमें गहराई के साथ तापमान तेज़ी से गिरता है।' } },
      { q: { en: 'Two factors that increase salinity?', hi: 'लवणता बढ़ाने वाले दो कारक?' }, a: { en: 'High evaporation and formation of sea ice.', hi: 'अधिक वाष्पीकरण और समुद्री बर्फ़ का बनना।' } },
      { q: { en: 'Why is the Bay of Bengal less saline than the Arabian Sea?', hi: 'बंगाल की खाड़ी अरब सागर से कम लवणीय क्यों है?' }, a: { en: 'Large river inflow and heavy rain add fresh water to the Bay.', hi: 'बड़ी नदियों का पानी और भारी वर्षा खाड़ी में मीठा पानी जोड़ते हैं।' } },
      { q: { en: 'Which water is densest: warm-fresh, warm-salty or cold-salty?', hi: 'कौन-सा पानी सबसे घना है: गर्म-मीठा, गर्म-खारा या ठंडा-खारा?' }, a: { en: 'Cold-salty.', hi: 'ठंडा-खारा।' } }
    ]
  },

  'g3-t3': {
    level: 2,
    minutes: 35,
    before: { en: 'Recall the planetary wind belts (trade winds, westerlies) and the Coriolis force: deflection to the right in the Northern Hemisphere, to the left in the Southern.', hi: 'ग्रहीय पवन पेटियाँ (व्यापारिक पवनें, पछुआ पवनें) और कोरिओलिस बल याद करें: उत्तरी गोलार्ध में दाईं ओर, दक्षिणी में बाईं ओर विक्षेपण।' },
    goals: [
      { en: 'Explain the causes of surface and deep currents.', hi: 'सतही और गहरी धाराओं के कारण समझा सकेंगे।' },
      { en: 'Draw an idealised ocean basin with both gyres and name the warm and cold currents.', hi: 'दोनों गायर (gyres) सहित एक आदर्श महासागरीय बेसिन बनाकर गर्म और ठंडी धाराओं के नाम लिख सकेंगे।' },
      { en: 'Explain why west coasts have cold currents, upwelling and coastal deserts.', hi: 'समझा सकेंगे कि पश्चिमी तटों पर ठंडी धाराएँ, उत्प्रवाह और तटीय मरुस्थल क्यों होते हैं।' },
      { en: 'Relate currents to climate, fishing grounds and the Indian monsoon.', hi: 'धाराओं को जलवायु, मत्स्य क्षेत्रों और भारतीय मानसून से जोड़ सकेंगे।' }
    ],
    steps: [
      { title: { en: 'Rivers inside the sea', hi: 'समुद्र के अंदर नदियाँ' },
        body: { en: '<p>Why is the port of Murmansk in the Arctic open in winter, while ports much further south in Canada freeze? Why do some of the driest deserts on Earth sit right next to the sea? The answer to both is <b>ocean currents</b> — large, steady flows of water moving in a definite direction, like rivers inside the ocean. A current that comes from the equator is <b>warm</b> compared with the water around it; one from the poles is <b>cold</b>. Warm or cold is always relative to the surrounding sea, not an absolute temperature.</p>',
                hi: '<p>आर्कटिक में स्थित मरमंस्क बंदरगाह जाड़े में खुला क्यों रहता है, जबकि कनाडा के बहुत दक्षिण के बंदरगाह जम जाते हैं? पृथ्वी के कुछ सबसे शुष्क मरुस्थल ठीक समुद्र के पास क्यों हैं? दोनों का उत्तर है <b>महासागरीय धाराएँ</b> — निश्चित दिशा में बहने वाला बड़ा, स्थिर जल-प्रवाह, जैसे समुद्र के भीतर नदियाँ। भूमध्य रेखा से आने वाली धारा आसपास के पानी से <b>गर्म</b> होती है; ध्रुवों से आने वाली <b>ठंडी</b>। गर्म या ठंडा हमेशा आसपास के समुद्र की तुलना में है, कोई निश्चित तापमान नहीं।</p>' } },
      { title: { en: 'What drives them', hi: 'इन्हें कौन चलाता है' },
        body: { en: '<p>Blow across a cup of tea and the surface moves — that is the main engine of surface currents: the <b>planetary winds</b>. The trade winds push water westward near the equator; the westerlies push it eastward in middle latitudes. The <b>Coriolis force</b> deflects moving water to the right in the Northern Hemisphere and to the left in the Southern; Ekman showed that the net wind-driven transport is about 90° to the wind. Continents block the flow and turn it. Deep currents have a different engine: <b>density</b>. Cold, salty water near the poles sinks and creeps along the floor — the thermohaline circulation.</p>',
                hi: '<p>चाय के कप पर फूँक मारें तो सतह हिलती है — यही सतही धाराओं का मुख्य इंजन है: <b>ग्रहीय पवनें</b>। व्यापारिक पवनें भूमध्य रेखा के पास पानी को पश्चिम की ओर धकेलती हैं; पछुआ पवनें मध्य अक्षांशों में पूर्व की ओर। <b>कोरिओलिस बल</b> बहते पानी को उत्तरी गोलार्ध में दाईं ओर और दक्षिणी में बाईं ओर मोड़ता है; एकमैन (Ekman) ने दिखाया कि पवन से होने वाला शुद्ध जल-परिवहन पवन से लगभग 90° पर होता है। महाद्वीप प्रवाह को रोककर मोड़ देते हैं। गहरी धाराओं का इंजन अलग है: <b>घनत्व</b>। ध्रुवों के पास ठंडा, खारा पानी डूबकर तल पर धीरे-धीरे बहता है — यही तापलवणीय परिसंचरण है।</p>' } },
      { title: { en: 'The gyre: one loop explains most of the map', hi: 'गायर: एक चक्र से अधिकांश नक्शा समझ में आता है' },
        body: { en: '<p>Look at Diagram 1. In the North Atlantic, trade winds drive the <b>North Equatorial Current</b> westward. It hits the Americas and turns north as the warm <b>Gulf Stream</b>. The westerlies carry it east across the ocean as the <b>North Atlantic Drift</b>. Near Europe and Africa it turns south as the cold <b>Canary Current</b> and rejoins the equatorial flow. That closed loop is a <b>gyre</b> — <b>clockwise in the NH, anticlockwise in the SH</b>. The South Atlantic mirrors it: South Equatorial → warm Brazil → West Wind Drift → cold Benguela. Learn one basin and you can rebuild the Pacific too: Kuroshio (warm) in place of the Gulf Stream, California (cold) in place of the Canary.</p>',
                hi: '<p>आरेख 1 देखें। उत्तरी अटलांटिक में व्यापारिक पवनें <b>उत्तरी विषुवतीय धारा</b> को पश्चिम की ओर चलाती हैं। यह अमेरिका से टकराकर उत्तर की ओर गर्म <b>गल्फ स्ट्रीम</b> बन जाती है। पछुआ पवनें इसे महासागर के पार पूर्व की ओर <b>उत्तरी अटलांटिक प्रवाह (Drift)</b> के रूप में ले जाती हैं। यूरोप-अफ्रीका के पास यह दक्षिण मुड़कर ठंडी <b>कनारी धारा</b> बनती है और फिर विषुवतीय प्रवाह से मिल जाती है। यह बंद चक्र <b>गायर (gyre)</b> है — <b>उत्तरी गोलार्ध में दक्षिणावर्त (clockwise), दक्षिणी में वामावर्त</b>। दक्षिण अटलांटिक इसका दर्पण है: दक्षिण विषुवतीय → गर्म ब्राज़ील → पश्चिमी पवन प्रवाह → ठंडी बेंगुएला। एक बेसिन सीख लें तो प्रशांत भी बना सकते हैं: गल्फ स्ट्रीम की जगह क्यूरोशियो (गर्म), कनारी की जगह कैलिफ़ोर्निया (ठंडी)।</p>' } },
      { title: { en: 'East coast warm, west coast cold — and upwelling', hi: 'पूर्वी तट गर्म, पश्चिमी तट ठंडा — और उत्प्रवाह' },
        body: { en: '<p>The gyre gives a simple rule for low and middle latitudes: <b>warm currents flow along the east coasts</b> of continents (Gulf Stream, Brazil, Kuroshio, East Australian, Agulhas), and <b>cold currents along the west coasts</b> (Canary, Benguela, California, Peru, West Australian). On west coasts something extra happens (Diagram 2): offshore winds and the Coriolis effect push surface water away from the coast, and cold, nutrient-rich water <b>wells up</b> from below. The air above this cold water is cooled from beneath, becomes stable and does not rise to form rain. Result: fog but almost no rain — the <b>Atacama</b> beside the Peru current, the <b>Namib</b> beside the Benguela.</p>',
                hi: '<p>गायर निम्न और मध्य अक्षांशों के लिए सरल नियम देता है: <b>गर्म धाराएँ महाद्वीपों के पूर्वी तटों</b> पर (गल्फ स्ट्रीम, ब्राज़ील, क्यूरोशियो, पूर्वी ऑस्ट्रेलियाई, अगुलहास), और <b>ठंडी धाराएँ पश्चिमी तटों</b> पर (कनारी, बेंगुएला, कैलिफ़ोर्निया, पेरू, पश्चिमी ऑस्ट्रेलियाई) बहती हैं। पश्चिमी तटों पर एक और बात होती है (आरेख 2): अपतट पवनें और कोरिओलिस प्रभाव सतही पानी को तट से दूर धकेलते हैं, और नीचे से ठंडा, पोषक-समृद्ध पानी <b>ऊपर आता है (उत्प्रवाह, upwelling)</b>। इस ठंडे पानी के ऊपर की हवा नीचे से ठंडी होकर स्थिर हो जाती है और वर्षा के लिए नहीं उठती। परिणाम: कोहरा पर लगभग वर्षा नहीं — पेरू धारा के पास <b>अटाकामा</b>, बेंगुएला के पास <b>नामीब</b>।</p>' } },
      { title: { en: 'Currents and human life', hi: 'धाराएँ और मानव जीवन' },
        body: { en: '<p>Currents touch daily life in three ways. <b>Climate:</b> the North Atlantic Drift keeps the coast of Norway ice-free and western Europe mild for its latitude. <b>Fishing:</b> where warm and cold currents meet, plankton multiply and fish gather — the <b>Grand Banks</b> off Newfoundland (Gulf Stream meets Labrador) and the waters off Japan (Kuroshio meets Oyashio). Upwelling zones such as the Peru coast are also very rich. <b>Navigation and fog:</b> the meeting of warm and cold water creates thick fog. In the Peru region, when the cold upwelling weakens and warm water spreads east, it is the <b>El Niño</b> event, which also affects the Indian monsoon.</p>',
                hi: '<p>धाराएँ तीन तरह से जीवन को छूती हैं। <b>जलवायु:</b> उत्तरी अटलांटिक प्रवाह नॉर्वे के तट को बर्फ़-मुक्त और पश्चिमी यूरोप को अपने अक्षांश के हिसाब से सौम्य रखता है। <b>मत्स्यन:</b> जहाँ गर्म और ठंडी धाराएँ मिलती हैं वहाँ प्लवक बढ़ते हैं और मछलियाँ इकट्ठी होती हैं — न्यूफ़ाउंडलैंड के पास <b>ग्रैंड बैंक्स</b> (गल्फ स्ट्रीम और लैब्राडोर का मिलन) और जापान के पास (क्यूरोशियो और ओयाशियो)। पेरू तट जैसे उत्प्रवाह क्षेत्र भी बहुत समृद्ध हैं। <b>नौवहन और कोहरा:</b> गर्म-ठंडे पानी के मिलन से घना कोहरा बनता है। पेरू क्षेत्र में जब ठंडा उत्प्रवाह कमज़ोर पड़ता है और गर्म पानी पूर्व की ओर फैलता है, तो वह <b>एल नीनो</b> है, जो भारतीय मानसून को भी प्रभावित करता है।</p>' } },
      { title: { en: 'The odd one: the North Indian Ocean', hi: 'अलग स्वभाव: उत्तरी हिंद महासागर' },
        body: { en: '<p>The North Indian Ocean breaks the gyre rule because it is closed by Asia to the north and is ruled by the <b>monsoon</b>, whose winds reverse with the seasons. So its currents also <b>reverse direction</b>: in summer the south-west monsoon drives an eastward flow (the South-West Monsoon Current), and in winter the north-east monsoon drives a westward flow (the North-East Monsoon Current). In the south, the Indian Ocean behaves normally: an anticlockwise gyre with the warm <b>Agulhas</b> and <b>Mozambique</b> currents along Africa and the cold <b>West Australian Current</b> along Australia. Exam questions love this "seasonal reversal" fact.</p>',
                hi: '<p>उत्तरी हिंद महासागर गायर के नियम को तोड़ता है क्योंकि उत्तर में एशिया इसे बंद करता है और इस पर <b>मानसून</b> का राज है, जिसकी पवनें ऋतु के साथ उलट जाती हैं। इसलिए इसकी धाराएँ भी <b>दिशा उलटती हैं</b>: गर्मी में दक्षिण-पश्चिम मानसून पूर्व की ओर प्रवाह (दक्षिण-पश्चिम मानसून धारा) चलाता है, और जाड़े में उत्तर-पूर्व मानसून पश्चिम की ओर प्रवाह (उत्तर-पूर्व मानसून धारा)। दक्षिण में हिंद महासागर सामान्य है: वामावर्त गायर, अफ्रीका के साथ गर्म <b>अगुलहास</b> और <b>मोज़ाम्बिक</b> धाराएँ, ऑस्ट्रेलिया के साथ ठंडी <b>पश्चिमी ऑस्ट्रेलियाई धारा</b>। परीक्षा में यह "ऋतुवार उलटाव" बहुत पूछा जाता है।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Three rules rebuild almost every question: <b>(1)</b> gyres clockwise in NH, anticlockwise in SH; <b>(2)</b> warm on east coasts, cold on west coasts in low–middle latitudes; <b>(3)</b> North Indian Ocean currents reverse with the monsoon. Cold list: Canary, Benguela, Labrador, Falkland, California, Peru (Humboldt), Oyashio, West Australian. Warm list: Gulf Stream, North Atlantic Drift, Brazil, Kuroshio, East Australian, Agulhas, Mozambique, Alaska. For match-the-list questions, first place the current in its ocean, then on the east or west side — the temperature follows.</p>',
                hi: '<p>तीन नियमों से लगभग हर प्रश्न हल हो जाता है: <b>(1)</b> गायर उत्तरी गोलार्ध में दक्षिणावर्त, दक्षिणी में वामावर्त; <b>(2)</b> निम्न–मध्य अक्षांशों में पूर्वी तटों पर गर्म, पश्चिमी तटों पर ठंडी धाराएँ; <b>(3)</b> उत्तरी हिंद महासागर की धाराएँ मानसून के साथ उलटती हैं। ठंडी सूची: कनारी, बेंगुएला, लैब्राडोर, फ़ॉकलैंड, कैलिफ़ोर्निया, पेरू (हम्बोल्ट), ओयाशियो, पश्चिमी ऑस्ट्रेलियाई। गर्म सूची: गल्फ स्ट्रीम, उत्तरी अटलांटिक प्रवाह, ब्राज़ील, क्यूरोशियो, पूर्वी ऑस्ट्रेलियाई, अगुलहास, मोज़ाम्बिक, अलास्का। सुमेलन प्रश्नों में पहले धारा को उसके महासागर में रखें, फिर पूर्वी या पश्चिमी किनारे पर — तापमान अपने आप पता चल जाएगा।</p>' } }
    ],
    diagrams: [
      { title: { en: 'Idealised Atlantic: the two gyres', hi: 'आदर्श अटलांटिक: दो गायर' },
        svg: `<svg class="dg" viewBox="0 0 400 330" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="60" y="10" width="280" height="310"/>
<rect class="f8" x="8" y="10" width="52" height="310"/><rect class="f8" x="340" y="10" width="52" height="310"/>
<text class="ts" x="34" y="168" text-anchor="middle">Americas</text>
<text class="ts" x="366" y="96" text-anchor="middle">Europe</text><text class="ts" x="366" y="230" text-anchor="middle">Africa</text>
<line class="dash" x1="60" y1="165" x2="340" y2="165"/><text class="ts" x="66" y="161">Equator</text>
<path class="hot" d="M318 128 L96 128" marker-end="url(#arr)"/><text class="ts" x="150" y="122">N. Equatorial (warm)</text>
<path class="hot" d="M82 120 C70 100 72 70 92 52" marker-end="url(#arr)"/><text class="ts" x="88" y="86">Gulf Stream</text>
<path class="hot" d="M104 44 L304 44" marker-end="url(#arr)"/><text class="ts" x="150" y="38">North Atlantic Drift</text>
<path class="cool" d="M322 54 C334 78 334 100 322 120" marker-end="url(#arr)"/><text class="ts" x="270" y="88">Canary</text>
<path class="cool" d="M66 16 L80 40" marker-end="url(#arr)"/><text class="ts" x="84" y="24">Labrador</text>
<text class="tb" x="200" y="88" text-anchor="middle">clockwise</text>
<path class="hot" d="M96 150 L300 150" marker-end="url(#arr)"/><text class="ts" x="150" y="146">Eq. Counter Current</text>
<path class="hot" d="M318 184 L96 184" marker-end="url(#arr)"/><text class="ts" x="150" y="198">S. Equatorial (warm)</text>
<path class="hot" d="M82 196 C70 220 72 250 92 272" marker-end="url(#arr)"/><text class="ts" x="90" y="236">Brazil</text>
<path class="cool" d="M104 286 L304 286" marker-end="url(#arr)"/><text class="ts" x="150" y="302">West Wind Drift (cold)</text>
<path class="cool" d="M324 274 C336 250 336 222 324 198" marker-end="url(#arr)"/><text class="ts" x="262" y="240">Benguela</text>
<text class="tb" x="200" y="244" text-anchor="middle">anticlockwise</text>
</svg>`,
        caption: { en: 'Red = warm, blue = cold. NH gyre: N. Equatorial → Gulf Stream → North Atlantic Drift → Canary (clockwise). SH gyre: S. Equatorial → Brazil → West Wind Drift → Benguela (anticlockwise). Warm currents run along east coasts of continents (west side of the ocean); cold ones along west coasts.', hi: 'लाल = गर्म, नीली = ठंडी धारा। उत्तरी गायर: उत्तरी विषुवतीय → गल्फ स्ट्रीम → उत्तरी अटलांटिक प्रवाह → कनारी (दक्षिणावर्त)। दक्षिणी गायर: दक्षिण विषुवतीय → ब्राज़ील → पश्चिमी पवन प्रवाह → बेंगुएला (वामावर्त)। Labrador = लैब्राडोर (ठंडी), Eq. Counter Current = विषुवतीय प्रतिधारा। गर्म धाराएँ महाद्वीपों के पूर्वी तट पर, ठंडी पश्चिमी तट पर।' } },
      { title: { en: 'Upwelling on a west coast', hi: 'पश्चिमी तट पर उत्प्रवाह' },
        svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<polygon class="f7" points="8,80 300,80 300,92 96,236 8,236"/>
<polygon class="f3" points="300,70 392,62 392,240 96,240 300,92"/>
<path class="ln" d="M300 70 L392 62 M300 70 L300 92 L96 238"/>
<line class="cool" x1="8" y1="80" x2="300" y2="80"/>
<path class="ln" d="M370 40 L220 40" marker-end="url(#arr)"/><text class="ts" x="230" y="32">Offshore wind</text>
<path class="hot" d="M280 98 L120 98" marker-end="url(#arr)"/><text class="ts" x="120" y="114">Warm surface water</text><text class="ts" x="120" y="125">pushed away</text>
<path class="cool" d="M60 220 C140 210 210 170 262 104" marker-end="url(#arr)"/>
<text class="ts" x="20" y="166">Cold, nutrient-rich</text><text class="ts" x="20" y="177">water wells up</text>
<text class="tb" x="346" y="100" text-anchor="middle">Coastal</text><text class="tb" x="346" y="114" text-anchor="middle">desert</text>
<text class="ts" x="346" y="130" text-anchor="middle">Atacama, Namib</text>
<text class="ts" x="16" y="70">Fog; rich fishery (Peru)</text>
</svg>`,
        caption: { en: 'Winds blowing away from the coast drag warm surface water offshore; cold deep water rises to replace it. The cold sea chills the air above, making it stable: fog but little rain, hence coastal deserts; the nutrients feed huge fisheries.', hi: 'Offshore wind = तट से समुद्र की ओर बहती पवन; Warm surface water pushed away = गर्म सतही पानी दूर धकेला जाता है; Cold, nutrient-rich water wells up = ठंडा, पोषक-समृद्ध पानी ऊपर आता है (उत्प्रवाह); Coastal desert = तटीय मरुस्थल (अटाकामा, नामीब); Fog; rich fishery = कोहरा और समृद्ध मत्स्य क्षेत्र।' } }
    ],
    mistakes: [
      { en: 'Saying gyres are clockwise everywhere. They are clockwise only in the NH; anticlockwise in the SH.', hi: 'यह कहना कि गायर हर जगह दक्षिणावर्त हैं। केवल उत्तरी गोलार्ध में दक्षिणावर्त; दक्षिणी में वामावर्त।' },
      { en: 'Confusing "east coast of a continent" with "east side of an ocean". The Gulf Stream is on the west side of the Atlantic but the east coast of North America.', hi: '"महाद्वीप का पूर्वी तट" और "महासागर का पूर्वी भाग" में भ्रम। गल्फ स्ट्रीम अटलांटिक के पश्चिमी भाग में है पर उत्तरी अमेरिका के पूर्वी तट पर।' },
      { en: 'Listing the Alaska or Agulhas current as cold — both are warm.', hi: 'अलास्का या अगुलहास धारा को ठंडी बताना — दोनों गर्म हैं।' }
    ],
    check: [
      { q: { en: 'Which two currents meet at the Grand Banks?', hi: 'ग्रैंड बैंक्स पर कौन-सी दो धाराएँ मिलती हैं?' }, a: { en: 'Warm Gulf Stream and cold Labrador Current.', hi: 'गर्म गल्फ स्ट्रीम और ठंडी लैब्राडोर धारा।' } },
      { q: { en: 'Name the cold current next to the Namib Desert.', hi: 'नामीब मरुस्थल के पास कौन-सी ठंडी धारा है?' }, a: { en: 'Benguela Current.', hi: 'बेंगुएला धारा।' } },
      { q: { en: 'What drives deep ocean currents?', hi: 'गहरी महासागरीय धाराओं को क्या चलाता है?' }, a: { en: 'Density differences caused by temperature and salinity (thermohaline circulation).', hi: 'तापमान और लवणता से उत्पन्न घनत्व अंतर (तापलवणीय परिसंचरण)।' } },
      { q: { en: 'Why do North Indian Ocean currents reverse?', hi: 'उत्तरी हिंद महासागर की धाराएँ क्यों उलटती हैं?' }, a: { en: 'Because the monsoon winds reverse between summer and winter.', hi: 'क्योंकि गर्मी और जाड़े में मानसूनी पवनें उलट जाती हैं।' } }
    ]
  },

  'g3-t4': {
    level: 2,
    minutes: 30,
    before: { en: 'Recall the phases of the Moon (new, first quarter, full, last quarter) and that gravity weakens quickly with distance.', hi: 'चंद्रमा की कलाएँ (अमावस्या, प्रथम चतुर्थांश, पूर्णिमा, अंतिम चतुर्थांश) याद करें, और यह कि दूरी के साथ गुरुत्व तेज़ी से घटता है।' },
    goals: [
      { en: 'Explain why there are two high tides a day and why tides come about 50 minutes later each day.', hi: 'समझा सकेंगे कि दिन में दो ज्वार क्यों आते हैं और हर दिन लगभग 50 मिनट देर से क्यों।' },
      { en: 'Draw Sun–Moon–Earth positions for spring and neap tides.', hi: 'वृहत् और लघु ज्वार के लिए सूर्य–चंद्रमा–पृथ्वी की स्थितियाँ बना सकेंगे।' },
      { en: 'Arrange the theories of tides in chronological order.', hi: 'ज्वार के सिद्धांतों को कालक्रम में रख सकेंगे।' },
      { en: 'Describe the parts of a wave and how a tsunami differs from a wind wave.', hi: 'लहर के भाग और सुनामी व पवन-लहर का अंतर बता सकेंगे।' }
    ],
    steps: [
      { title: { en: 'The breathing sea', hi: 'साँस लेता समुद्र' },
        body: { en: '<p>Stand on the Mumbai seafront in the morning and the water reaches the wall; come back six hours later and wet sand stretches far out. Twice a day the sea rises and falls as if breathing. This regular rise and fall of sea level is the <b>tide</b>. It is caused mainly by the <b>gravitational pull of the Moon and the Sun</b>, together with the centrifugal effect of the Earth–Moon system. Waves, by contrast, are made by wind and come every few seconds. Keep the two apart: tides are astronomical and slow; wind waves are atmospheric and quick.</p>',
                hi: '<p>सुबह मुंबई के समुद्र तट पर खड़े हों तो पानी दीवार तक आता है; छह घंटे बाद लौटें तो दूर तक गीली रेत दिखती है। दिन में दो बार समुद्र मानो साँस लेते हुए चढ़ता-उतरता है। समुद्र तल का यह नियमित चढ़ना-उतरना <b>ज्वार-भाटा (tide)</b> है। इसका मुख्य कारण <b>चंद्रमा और सूर्य का गुरुत्वाकर्षण</b> और पृथ्वी–चंद्रमा तंत्र का अपकेंद्री प्रभाव है। इसके विपरीत लहरें पवन से बनती हैं और हर कुछ सेकंड में आती हैं। दोनों को अलग रखें: ज्वार खगोलीय और धीमा है; पवन-लहरें वायुमंडलीय और तेज़।</p>' } },
      { title: { en: 'Two bulges, two high tides', hi: 'दो उभार, दो ज्वार' },
        body: { en: '<p>The Moon pulls the ocean on the near side of the Earth a little more than it pulls the Earth’s centre, so water piles up facing the Moon. On the far side, the Earth’s centre is pulled more than the far water, and the centrifugal effect wins — so a second bulge forms <b>opposite</b> the Moon. The Earth rotates under these two bulges, so a place passes through <b>two high tides and two low tides</b>. Because the Moon also moves along its orbit, the Earth needs about <b>24 h 50 min</b> to face it again. So high tides come about <b>12 h 25 min</b> apart and about <b>50 minutes later</b> each day.</p>',
                hi: '<p>चंद्रमा पृथ्वी के पास वाले भाग के समुद्र को पृथ्वी के केंद्र से थोड़ा अधिक खींचता है, इसलिए चंद्रमा की ओर पानी इकट्ठा हो जाता है। दूर वाले भाग में पृथ्वी का केंद्र उस पानी से अधिक खिंचता है और अपकेंद्री प्रभाव जीत जाता है — इसलिए चंद्रमा के <b>ठीक विपरीत</b> दूसरा उभार बनता है। पृथ्वी इन दो उभारों के नीचे घूमती है, इसलिए हर स्थान पर <b>दो ज्वार और दो भाटे</b> आते हैं। चंद्रमा भी अपनी कक्षा में आगे बढ़ता है, इसलिए पृथ्वी को फिर उसके सामने आने में लगभग <b>24 घंटे 50 मिनट</b> लगते हैं। इसलिए दो ज्वारों के बीच लगभग <b>12 घंटे 25 मिनट</b> होते हैं और ज्वार हर दिन लगभग <b>50 मिनट देर</b> से आता है।</p>' } },
      { title: { en: 'Why the Moon beats the Sun', hi: 'चंद्रमा सूर्य से आगे क्यों' },
        body: { en: '<p>The Sun is enormously more massive, so why is the Moon the main tide-maker? Because tide-producing force depends not on the pull itself but on the <b>difference</b> in pull across the Earth, and that difference falls with the <b>cube of distance</b>. The Moon is very close, so its tidal force is a little more than <b>twice</b> the Sun’s. A related point: when the Moon is nearest the Earth (<b>perigee</b>) tides are higher than when it is farthest (<b>apogee</b>). Teachers often say: "mass matters, but distance matters more".</p>',
                hi: '<p>सूर्य का द्रव्यमान बहुत अधिक है, फिर चंद्रमा मुख्य ज्वार-निर्माता क्यों? क्योंकि ज्वार-उत्पादक बल खिंचाव पर नहीं, बल्कि पृथ्वी के आर-पार खिंचाव के <b>अंतर</b> पर निर्भर है, और यह अंतर <b>दूरी के घन</b> के साथ घटता है। चंद्रमा बहुत पास है, इसलिए उसका ज्वारीय बल सूर्य से थोड़ा अधिक, लगभग <b>दोगुना</b> है। एक और बात: जब चंद्रमा पृथ्वी के सबसे पास (<b>उपभू, perigee</b>) होता है तो ज्वार सबसे दूर (<b>अपभू, apogee</b>) की तुलना में ऊँचे होते हैं। शिक्षक कहते हैं: "द्रव्यमान मायने रखता है, पर दूरी उससे भी अधिक"।</p>' } },
      { title: { en: 'Spring and neap tides', hi: 'वृहत् और लघु ज्वार' },
        body: { en: '<p>Look at Diagram 1. At <b>new moon and full moon</b> the Sun, Moon and Earth lie in one line (<b>syzygy</b>). The solar and lunar bulges add up: highest high tides and lowest low tides — maximum range. These are <b>spring tides</b> (nothing to do with the season; think of water "springing" up). About seven days later, at the <b>first and last quarter</b>, the Sun and Moon are at right angles (<b>quadrature</b>). The Sun’s pull partly cancels the Moon’s: high tides are lower and low tides higher — minimum range. These are <b>neap tides</b>. So in a month there are two springs and two neaps.</p>',
                hi: '<p>आरेख 1 देखें। <b>अमावस्या और पूर्णिमा</b> को सूर्य, चंद्रमा और पृथ्वी एक रेखा में होते हैं (<b>युति-वियुति, syzygy</b>)। सौर और चंद्र उभार जुड़ जाते हैं: सबसे ऊँचे ज्वार और सबसे नीचे भाटे — अधिकतम ज्वारीय परास। ये <b>वृहत् ज्वार (spring tides)</b> हैं (वसंत ऋतु से कोई संबंध नहीं)। लगभग सात दिन बाद, <b>प्रथम और अंतिम चतुर्थांश</b> पर, सूर्य और चंद्रमा समकोण पर होते हैं (<b>समकोणिक स्थिति, quadrature</b>)। सूर्य का खिंचाव चंद्रमा के खिंचाव को कुछ कम कर देता है: ज्वार नीचे और भाटे ऊँचे — न्यूनतम परास। ये <b>लघु ज्वार (neap tides)</b> हैं। इस प्रकार एक महीने में दो वृहत् और दो लघु ज्वार होते हैं।</p>' } },
      { title: { en: 'Theories and tidal range', hi: 'सिद्धांत और ज्वारीय परास' },
        body: { en: '<p>Scientists explained tides step by step. <b>Newton (1687)</b> gave the equilibrium theory — an ocean covering the whole Earth forming two bulges. <b>Laplace (1775)</b> added the dynamic theory — real oceans respond to the force with their own motion. <b>Whewell (1833)</b> proposed the progressive wave theory — tides travel as waves. <b>Harris</b>, in the early twentieth century, gave the stationary wave theory — water in each basin swings like water in a tub around nodal points. Real tidal range depends on coast shape: funnel-shaped bays amplify it. The <b>Bay of Fundy</b> (Canada) has the world’s highest range; in India the <b>Gulf of Khambhat</b> has the highest, useful for tidal power studies.</p>',
                hi: '<p>वैज्ञानिकों ने ज्वार को क्रमशः समझाया। <b>न्यूटन (1687)</b> ने संतुलन सिद्धांत दिया — पूरी पृथ्वी को ढके महासागर में दो उभार। <b>लाप्लास (1775)</b> ने गतिक सिद्धांत जोड़ा — वास्तविक महासागर बल पर अपनी गति से प्रतिक्रिया करते हैं। <b>ह्वेवेल (1833)</b> ने प्रगामी तरंग सिद्धांत दिया — ज्वार तरंगों की तरह आगे बढ़ते हैं। बीसवीं सदी के आरंभ में <b>हैरिस</b> ने स्थिर तरंग सिद्धांत दिया — हर बेसिन का पानी टब के पानी की तरह नोडल बिंदुओं के चारों ओर झूलता है। वास्तविक परास तट के आकार पर निर्भर है: कीप जैसी खाड़ियाँ इसे बढ़ाती हैं। <b>फंडी की खाड़ी</b> (कनाडा) में विश्व का सबसे ऊँचा परास है; भारत में <b>खंभात की खाड़ी</b> में सबसे अधिक, जो ज्वारीय ऊर्जा अध्ययन के लिए उपयोगी है।</p>' } },
      { title: { en: 'Waves: energy moves, water stays', hi: 'लहरें: ऊर्जा चलती है, पानी वहीं रहता है' },
        body: { en: '<p>Drop a cork in a pond: as ripples pass, it bobs up, forward, down and back, but it does not travel with the ripples. In a wave, <b>energy moves forward while water particles move in circles</b> (Diagram 2). The circles shrink with depth and die out at the <b>wave base</b>, about half a wavelength down. Learn the parts: <b>crest</b>, <b>trough</b>, <b>wave height</b> (crest to trough) and <b>wavelength</b> (crest to crest). Wave height depends on <b>wind speed, wind duration and fetch</b> (open distance over which wind blows). Near the shore the bottom drags the wave, it steepens and breaks as surf.</p>',
                hi: '<p>तालाब में कॉर्क डालें: लहरें गुज़रते समय वह ऊपर, आगे, नीचे और पीछे हिलता है, पर लहरों के साथ आगे नहीं जाता। लहर में <b>ऊर्जा आगे बढ़ती है जबकि जल-कण वृत्तों में घूमते हैं</b> (आरेख 2)। ये वृत्त गहराई के साथ छोटे होते जाते हैं और लगभग आधी तरंगदैर्ध्य की गहराई पर <b>तरंग आधार (wave base)</b> पर समाप्त हो जाते हैं। भाग याद करें: <b>शिखर (crest)</b>, <b>गर्त (trough)</b>, <b>लहर की ऊँचाई</b> (शिखर से गर्त) और <b>तरंगदैर्ध्य</b> (शिखर से शिखर)। लहर की ऊँचाई <b>पवन की गति, अवधि और फ़ेच (fetch)</b> (खुली दूरी जिस पर पवन बहती है) पर निर्भर है। तट के पास तल लहर को रोकता है, वह खड़ी होकर टूटती है।</p>' } },
      { title: { en: 'Tsunami and the exam summary', hi: 'सुनामी और परीक्षा सारांश' },
        body: { en: '<p>A <b>tsunami</b> is not a tide and not a wind wave. It is set off by a sudden shift of the sea floor — an undersea earthquake, landslide or volcanic eruption. In the open sea it has a very <b>long wavelength</b>, travels very <b>fast</b>, and is so <b>low</b> that ships may not notice it; near the coast it slows, piles up and becomes very high and destructive, as on <b>26 December 2004</b> along the Indian Ocean. Summary: spring = syzygy (new/full moon); neap = quadrature (quarters); high-tide interval ≈ 12 h 25 min; Newton → Laplace → Whewell → Harris; Fundy and Khambhat for range.</p>',
                hi: '<p><b>सुनामी</b> न ज्वार है, न पवन-लहर। यह समुद्र तल के अचानक खिसकने से बनती है — समुद्र के नीचे भूकंप, भूस्खलन या ज्वालामुखी विस्फोट। खुले समुद्र में इसकी <b>तरंगदैर्ध्य बहुत लंबी</b>, गति बहुत <b>तेज़</b> और ऊँचाई इतनी <b>कम</b> होती है कि जहाज़ों को पता भी न चले; तट के पास यह धीमी होकर ऊँची उठती है और विनाशकारी बनती है, जैसे <b>26 दिसंबर 2004</b> को हिंद महासागर में। सारांश: वृहत् ज्वार = एक रेखा (अमावस्या/पूर्णिमा); लघु ज्वार = समकोण (चतुर्थांश); ज्वार अंतराल ≈ 12 घंटे 25 मिनट; न्यूटन → लाप्लास → ह्वेवेल → हैरिस; परास के लिए फंडी और खंभात।</p>' } }
    ],
    diagrams: [
      { title: { en: 'Spring and neap tides', hi: 'वृहत् और लघु ज्वार' },
        svg: `<svg class="dg" viewBox="0 0 400 310" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="10" y="20">Spring tide: new &amp; full moon</text>
<circle class="F3" cx="42" cy="78" r="26"/><text class="ts" x="42" y="120" text-anchor="middle">Sun</text>
<line class="dash" x1="68" y1="78" x2="330" y2="78"/>
<ellipse class="f7" cx="230" cy="78" rx="38" ry="20"/><circle class="f2" cx="230" cy="78" r="13"/><circle class="ln" cx="230" cy="78" r="13"/>
<text class="ts" x="230" y="112" text-anchor="middle">Earth + tidal bulges</text>
<circle class="f6" cx="160" cy="78" r="8"/><circle class="ln" cx="160" cy="78" r="8"/><text class="ts" x="160" y="62" text-anchor="middle">New moon</text>
<circle class="f6" cx="316" cy="78" r="8"/><circle class="ln" cx="316" cy="78" r="8"/><text class="ts" x="316" y="62" text-anchor="middle">Full moon</text>
<text class="ts" x="10" y="140">All three in a line (syzygy): maximum range</text>
<line class="ln2" x1="8" y1="152" x2="392" y2="152"/>
<text class="tb" x="10" y="172">Neap tide: first &amp; last quarter</text>
<circle class="F3" cx="42" cy="232" r="26"/><text class="ts" x="42" y="274" text-anchor="middle">Sun</text>
<line class="dash" x1="68" y1="232" x2="210" y2="232"/>
<ellipse class="f6" cx="230" cy="232" rx="28" ry="15"/>
<ellipse class="f7" cx="230" cy="232" rx="18" ry="36"/><circle class="f2" cx="230" cy="232" r="13"/><circle class="ln" cx="230" cy="232" r="13"/>
<circle class="f6" cx="230" cy="186" r="8"/><circle class="ln" cx="230" cy="186" r="8"/><text class="ts" x="244" y="190">First quarter</text>
<circle class="f6" cx="230" cy="286" r="8"/><circle class="ln" cx="230" cy="286" r="8"/><text class="ts" x="244" y="290">Last quarter</text>
<text class="ts" x="276" y="228">Sun and Moon at 90°</text><text class="ts" x="276" y="240">(quadrature):</text><text class="ts" x="276" y="252">minimum range</text>
</svg>`,
        caption: { en: 'Top: at new and full moon the lunar and solar bulges add (spring tide). Bottom: at the quarters the Moon’s bulge (blue) and the weaker Sun’s bulge (grey) are at right angles and partly cancel (neap tide). Not to scale.', hi: 'ऊपर: अमावस्या (New moon) और पूर्णिमा (Full moon) पर चंद्र और सौर उभार जुड़ते हैं — वृहत् ज्वार (Spring tide), अधिकतम परास। नीचे: प्रथम व अंतिम चतुर्थांश (First/Last quarter) पर चंद्र उभार (नीला) और कमज़ोर सौर उभार (धूसर) समकोण पर होकर एक-दूसरे को कम करते हैं — लघु ज्वार (Neap tide)। पैमाना नहीं।' } },
      { title: { en: 'Anatomy of a wave', hi: 'लहर की संरचना' },
        svg: `<svg class="dg" viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
<polygon class="f7" points="20,80.0 28,71.3 36,63.5 44,57.3 52,53.4 60,52.0 68,53.4 76,57.3 84,63.5 92,71.3 100,80.0 108,88.7 116,96.5 124,102.7 132,106.6 140,108.0 148,106.6 156,102.7 164,96.5 172,88.7 180,80.0 188,71.3 196,63.5 204,57.3 212,53.4 220,52.0 228,53.4 236,57.3 244,63.5 252,71.3 260,80.0 268,88.7 276,96.5 284,102.7 292,106.6 300,108.0 308,106.6 316,102.7 324,96.5 332,88.7 340,80.0 348,71.3 356,63.5 364,57.3 372,53.4 380,52.0 380,200 20,200"/>
<polyline class="ln" points="20,80.0 28,71.3 36,63.5 44,57.3 52,53.4 60,52.0 68,53.4 76,57.3 84,63.5 92,71.3 100,80.0 108,88.7 116,96.5 124,102.7 132,106.6 140,108.0 148,106.6 156,102.7 164,96.5 172,88.7 180,80.0 188,71.3 196,63.5 204,57.3 212,53.4 220,52.0 228,53.4 236,57.3 244,63.5 252,71.3 260,80.0 268,88.7 276,96.5 284,102.7 292,106.6 300,108.0 308,106.6 316,102.7 324,96.5 332,88.7 340,80.0 348,71.3 356,63.5 364,57.3 372,53.4 380,52.0"/>
<line class="dash" x1="20" y1="80" x2="380" y2="80"/>
<text class="ts" x="24" y="96">Still water level</text>
<path class="ln2" d="M60 30 L220 30" marker-end="url(#arr)" marker-start="url(#arrs)"/><text class="ts" x="140" y="24" text-anchor="middle">Wavelength</text>
<text class="ts" x="60" y="44" text-anchor="middle">Crest</text><text class="ts" x="220" y="44" text-anchor="middle">Crest</text>
<text class="ts" x="140" y="122" text-anchor="middle">Trough</text>
<line class="dash" x1="220" y1="52" x2="320" y2="52"/>
<path class="ln2" d="M318 54 L318 106" marker-end="url(#arr)" marker-start="url(#arrs)"/><text class="ts" x="326" y="124">Wave</text><text class="ts" x="326" y="136">height</text>
<circle class="ln2" cx="220" cy="100" r="16"/><circle class="ln2" cx="220" cy="130" r="9"/><circle class="ln2" cx="220" cy="150" r="4"/>
<line class="hot" x1="20" y1="162" x2="380" y2="162"/>
<text class="ts" x="24" y="178">Wave base ≈ half wavelength:</text><text class="ts" x="24" y="190">no motion below</text>
<text class="ts" x="236" y="132">Orbits shrink</text><text class="ts" x="236" y="144">with depth</text>
</svg>`,
        caption: { en: 'Crest and trough, wavelength (crest to crest) and wave height (crest to trough). Water particles move in circular orbits that shrink with depth and fade out at the wave base, about half a wavelength below still water level.', hi: 'Crest = शिखर, Trough = गर्त, Wavelength = तरंगदैर्ध्य (शिखर से शिखर), Wave height = लहर की ऊँचाई (शिखर से गर्त), Still water level = शांत जल तल। जल-कण वृत्ताकार कक्षाओं में घूमते हैं जो गहराई के साथ छोटी होती हैं (Orbits shrink with depth) और लगभग आधी तरंगदैर्ध्य पर तरंग आधार (Wave base) पर समाप्त हो जाती हैं।' } }
    ],
    mistakes: [
      { en: 'Thinking neap tides are higher than normal. Neap tides have the smallest range — lower high tides.', hi: 'लघु ज्वार को सामान्य से ऊँचा मानना। लघु ज्वार का परास सबसे कम होता है — ज्वार नीचे रहते हैं।' },
      { en: 'Linking spring tides to the spring season. They occur twice every month, at new and full moon.', hi: 'वृहत् ज्वार (spring tide) को वसंत ऋतु से जोड़ना। ये हर महीने दो बार, अमावस्या और पूर्णिमा को आते हैं।' },
      { en: 'Saying a tsunami is very high in the open sea. It is low there and grows only near the coast.', hi: 'यह कहना कि सुनामी खुले समुद्र में बहुत ऊँची होती है। वहाँ यह नीची होती है, केवल तट के पास ऊँची होती है।' }
    ],
    check: [
      { q: { en: 'Sun–Moon position during spring tide?', hi: 'वृहत् ज्वार में सूर्य–चंद्रमा की स्थिति?' }, a: { en: 'In a straight line with the Earth (syzygy), at new and full moon.', hi: 'पृथ्वी के साथ एक सीधी रेखा में (syzygy), अमावस्या और पूर्णिमा को।' } },
      { q: { en: 'Interval between two successive high tides?', hi: 'दो क्रमिक ज्वारों के बीच अंतराल?' }, a: { en: 'About 12 hours 25 minutes.', hi: 'लगभग 12 घंटे 25 मिनट।' } },
      { q: { en: 'Arrange: Whewell, Newton, Harris, Laplace.', hi: 'क्रम में रखें: ह्वेवेल, न्यूटन, हैरिस, लाप्लास।' }, a: { en: 'Newton → Laplace → Whewell → Harris.', hi: 'न्यूटन → लाप्लास → ह्वेवेल → हैरिस।' } },
      { q: { en: 'Three factors deciding wave height?', hi: 'लहर की ऊँचाई तय करने वाले तीन कारक?' }, a: { en: 'Wind speed, duration of wind, and fetch.', hi: 'पवन की गति, पवन की अवधि और फ़ेच।' } }
    ]
  },

  'g3-t5': {
    level: 2,
    minutes: 30,
    before: { en: 'Recall the conditions of the ocean: temperature falls with depth and sunlight reaches only the top few tens of metres; also recall what a volcanic island is.', hi: 'याद करें कि गहराई के साथ तापमान घटता है और सूर्य का प्रकाश केवल ऊपर के कुछ दसियों मीटर तक पहुँचता है; ज्वालामुखी द्वीप क्या है, यह भी याद करें।' },
    goals: [
      { en: 'State the conditions needed for coral growth and explain their distribution.', hi: 'प्रवाल वृद्धि की आवश्यक दशाएँ बताकर उनके वितरण को समझा सकेंगे।' },
      { en: 'Distinguish fringing reef, barrier reef and atoll with diagrams and examples.', hi: 'तटीय प्रवाल भित्ति, अवरोधक भित्ति और एटॉल में आरेख व उदाहरण सहित अंतर कर सकेंगे।' },
      { en: 'Explain Darwin’s subsidence theory step by step and compare it with Murray and Daly.', hi: 'डार्विन के अवतलन सिद्धांत को क्रमशः समझाकर मरे और डेली से तुलना कर सकेंगे।' },
      { en: 'Quote the evidence that supports Darwin.', hi: 'डार्विन के समर्थन में प्रमाण बता सकेंगे।' }
    ],
    steps: [
      { title: { en: 'An animal that builds islands', hi: 'द्वीप बनाने वाला जीव' },
        body: { en: '<p>Lakshadweep’s islands were not pushed up by volcanoes or built by rivers — they were built by tiny animals. <b>Corals</b> are small marine animals called <b>polyps</b> that live in colonies and make skeletons of calcium carbonate. When they die, new polyps grow on the old skeletons, and over thousands of years a reef of limestone forms. Inside the polyps live microscopic algae, <b>zooxanthellae</b>, which make food by photosynthesis and give the coral its colour. This partnership is the key to everything else: because the algae need light, corals can live only in <b>shallow, clear, sunlit water</b>.</p>',
                hi: '<p>लक्षद्वीप के द्वीपों को न ज्वालामुखियों ने उठाया, न नदियों ने बनाया — इन्हें छोटे-छोटे जीवों ने बनाया। <b>प्रवाल (corals)</b> छोटे समुद्री जीव हैं जिन्हें <b>पॉलिप (polyps)</b> कहते हैं; ये बस्तियों में रहते हैं और कैल्सियम कार्बोनेट का कंकाल बनाते हैं। मरने पर पुराने कंकालों पर नए पॉलिप उगते हैं, और हज़ारों वर्षों में चूना-पत्थर की भित्ति (reef) बन जाती है। पॉलिप के भीतर सूक्ष्म शैवाल <b>ज़ूज़ैन्थेली (zooxanthellae)</b> रहते हैं जो प्रकाश-संश्लेषण से भोजन बनाते हैं और प्रवाल को रंग देते हैं। यही साझेदारी सबकी कुंजी है: शैवाल को प्रकाश चाहिए, इसलिए प्रवाल केवल <b>उथले, स्वच्छ, धूप वाले पानी</b> में रह सकते हैं।</p>' } },
      { title: { en: 'Conditions and where reefs are found', hi: 'दशाएँ और भित्तियों का वितरण' },
        body: { en: '<p>Corals need: <b>warm water</b> (not below about 20°C), <b>shallow depth</b> (mostly within about 50–60 m, for light), <b>clear, sediment-free water</b> (mud blocks light and clogs polyps), <b>normal sea salinity</b>, and moving water that brings food and oxygen. Apply these and the map explains itself. Reefs lie mostly between about 30°N and 30°S. They are rare on the <b>west coasts</b> of continents, where cold currents and upwelling chill the water. They are absent off the mouths of big muddy rivers such as the Ganga. In India, reefs occur in the Gulf of Mannar, Gulf of Kachchh, Andaman–Nicobar and Lakshadweep.</p>',
                hi: '<p>प्रवालों को चाहिए: <b>गर्म पानी</b> (लगभग 20°C से कम नहीं), <b>कम गहराई</b> (प्रकाश के लिए अधिकतर लगभग 50–60 मीटर तक), <b>स्वच्छ, तलछट-रहित पानी</b> (कीचड़ प्रकाश रोकता है और पॉलिप को ढक देता है), <b>सामान्य समुद्री लवणता</b>, और बहता पानी जो भोजन व ऑक्सीजन लाए। इन्हें लागू करें तो नक्शा अपने आप समझ आता है। भित्तियाँ अधिकतर लगभग 30°उ और 30°द के बीच हैं। महाद्वीपों के <b>पश्चिमी तटों</b> पर ये कम हैं, जहाँ ठंडी धाराएँ और उत्प्रवाह पानी को ठंडा करते हैं। गंगा जैसी बड़ी गादयुक्त नदियों के मुहानों पर ये नहीं मिलतीं। भारत में मन्नार की खाड़ी, कच्छ की खाड़ी, अंडमान–निकोबार और लक्षद्वीप में भित्तियाँ हैं।</p>' } },
      { title: { en: 'Three kinds of reef', hi: 'भित्ति के तीन प्रकार' },
        body: { en: '<p>Look at Diagram 1 (seen from above). A <b>fringing reef</b> is attached to the shore or lies very close to it, with a narrow shallow lagoon or none at all — Gulf of Mannar, Andaman islands. A <b>barrier reef</b> runs parallel to the coast but is separated from it by a <b>wide, deep lagoon</b> — the <b>Great Barrier Reef</b> off Queensland, Australia, the largest, over 2000 km long. An <b>atoll</b> is a ring or horseshoe of reef enclosing a lagoon with <b>no central island</b> — Lakshadweep, Maldives, Funafuti. Notice the pattern: the island gets smaller and the lagoon wider as we go from fringing to atoll. Darwin noticed exactly this.</p>',
                hi: '<p>आरेख 1 देखें (ऊपर से दृश्य)। <b>तटीय प्रवाल भित्ति (fringing reef)</b> तट से जुड़ी या बहुत पास होती है, जिसमें सँकरा उथला लैगून होता है या बिल्कुल नहीं — मन्नार की खाड़ी, अंडमान द्वीप। <b>अवरोधक भित्ति (barrier reef)</b> तट के समानांतर चलती है पर उससे <b>चौड़े, गहरे लैगून</b> से अलग होती है — ऑस्ट्रेलिया के क्वींसलैंड के पास <b>ग्रेट बैरियर रीफ</b>, सबसे बड़ी, 2000 किमी से अधिक लंबी। <b>एटॉल (atoll)</b> भित्ति का वलय या घोड़े की नाल जैसा घेरा है जो लैगून को घेरता है पर <b>बीच में कोई द्वीप नहीं</b> — लक्षद्वीप, मालदीव, फ़ुनाफ़ुटी। प्रतिरूप देखें: तटीय से एटॉल की ओर द्वीप छोटा और लैगून चौड़ा होता जाता है। डार्विन ने ठीक यही देखा था।</p>' } },
      { title: { en: 'Darwin’s subsidence theory', hi: 'डार्विन का अवतलन सिद्धांत' },
        body: { en: '<p><b>Charles Darwin (1842)</b>, after the voyage of the Beagle, asked: how can reefs hundreds of metres thick exist if corals live only in the top 50–60 m? His answer (Diagram 2): <b>Stage 1</b> — a fringing reef grows around a volcanic island. <b>Stage 2</b> — the island slowly <b>subsides</b>; the corals keep growing <b>upward</b> to stay in sunlit water, while the shoreline retreats inward, so a lagoon opens between reef and island: a <b>barrier reef</b>. <b>Stage 3</b> — the island sinks completely below sea level; the reef ring remains around the lagoon: an <b>atoll</b>. One process, slow sinking plus upward growth, explains all three types and the great thickness of reefs.</p>',
                hi: '<p>बीगल यात्रा के बाद <b>चार्ल्स डार्विन (1842)</b> ने पूछा: यदि प्रवाल केवल ऊपर के 50–60 मीटर में जीते हैं, तो सैकड़ों मीटर मोटी भित्तियाँ कैसे बनीं? उनका उत्तर (आरेख 2): <b>चरण 1</b> — ज्वालामुखी द्वीप के चारों ओर तटीय भित्ति बनती है। <b>चरण 2</b> — द्वीप धीरे-धीरे <b>धँसता (subside)</b> है; प्रवाल धूप वाले पानी में बने रहने के लिए <b>ऊपर की ओर</b> बढ़ते रहते हैं, जबकि तटरेखा भीतर खिसकती है, इसलिए भित्ति और द्वीप के बीच लैगून खुल जाता है: <b>अवरोधक भित्ति</b>। <b>चरण 3</b> — द्वीप पूरी तरह समुद्र के नीचे डूब जाता है; लैगून के चारों ओर भित्ति का वलय बचता है: <b>एटॉल</b>। एक ही प्रक्रिया — धीमा धँसाव और ऊपर की ओर वृद्धि — तीनों प्रकार और भित्तियों की भारी मोटाई समझा देती है।</p>' } },
      { title: { en: 'Rival ideas: Murray and Daly', hi: 'प्रतिद्वंद्वी विचार: मरे और डेली' },
        body: { en: '<p><b>John Murray (c. 1880)</b>, of the Challenger expedition, gave the <b>stand-still (antecedent platform)</b> theory: no subsidence is needed; corals grow on submarine platforms that were already near the surface, and grow outward, while the inner part dissolves to form the lagoon. <b>R.A. Daly (1910/1915)</b> gave the <b>glacial control</b> theory: in the Ice Age sea level fell and cold water killed corals; waves planed islands flat; when ice melted, sea level rose and corals grew upward on these platforms. So Darwin uses a sinking island, Murray a stable platform, and Daly a rising sea. Order: <b>Darwin → Murray → Daly</b>.</p>',
                hi: '<p>चैलेंजर अभियान के <b>जॉन मरे (लगभग 1880)</b> ने <b>स्थिर स्थल (पूर्ववर्ती चबूतरा, antecedent platform)</b> सिद्धांत दिया: धँसाव आवश्यक नहीं; प्रवाल समुद्र के नीचे पहले से सतह के पास स्थित चबूतरों पर उगते हैं और बाहर की ओर बढ़ते हैं, जबकि भीतरी भाग घुलकर लैगून बनाता है। <b>आर.ए. डेली (1910/1915)</b> ने <b>हिमानी नियंत्रण (glacial control)</b> सिद्धांत दिया: हिमयुग में समुद्र तल गिरा और ठंडे पानी ने प्रवाल मार दिए; लहरों ने द्वीपों को समतल कर दिया; बर्फ़ पिघलने पर समुद्र तल उठा और प्रवाल इन चबूतरों पर ऊपर बढ़े। तो डार्विन — धँसता द्वीप, मरे — स्थिर चबूतरा, डेली — उठता समुद्र। क्रम: <b>डार्विन → मरे → डेली</b>।</p>' } },
      { title: { en: 'Who was right? The evidence', hi: 'कौन सही था? प्रमाण' },
        body: { en: '<p>W.M. Davis defended Darwin in <b>"The Coral Reef Problem" (1928)</b>, using the shape of coastlines inside barrier reefs (drowned valleys show that the land sank). The decisive test came from drilling. At <b>Enewetak atoll (1952)</b>, boreholes went through well over a kilometre of shallow-water reef limestone before reaching <b>volcanic rock</b> beneath. Shallow-water corals at great depth can only mean the base sank while corals grew upward — exactly Darwin’s idea. Today the subsidence theory is the accepted core explanation, with Daly’s sea-level changes seen as an extra factor that shaped the surface details of reefs.</p>',
                hi: '<p>डब्ल्यू.एम. डेविस ने <b>"द कोरल रीफ़ प्रॉब्लम" (1928)</b> में डार्विन का समर्थन किया — अवरोधक भित्तियों के भीतर की तटरेखाओं के आकार से (डूबी घाटियाँ बताती हैं कि भूमि धँसी)। निर्णायक परीक्षा खुदाई से हुई। <b>एनिवेटोक एटॉल (1952)</b> पर बोरहोल एक किलोमीटर से भी अधिक उथले पानी वाले भित्ति चूना-पत्थर से गुज़रकर नीचे <b>ज्वालामुखी चट्टान</b> तक पहुँचे। बड़ी गहराई पर उथले पानी के प्रवाल का अर्थ केवल यही है कि आधार धँसा और प्रवाल ऊपर बढ़ते रहे — ठीक डार्विन का विचार। आज अवतलन सिद्धांत मूल व्याख्या के रूप में स्वीकृत है, और डेली के समुद्र-तल परिवर्तन को भित्तियों के ऊपरी स्वरूप को आकार देने वाला अतिरिक्त कारक माना जाता है।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Match-list core: <b>Darwin — subsidence; Murray — stand-still/antecedent platform; Daly — glacial control; Davis — supported Darwin (1928)</b>. Evidence: Enewetak drilling (1952). Types: fringing (Gulf of Mannar), barrier (Great Barrier Reef), atoll (Lakshadweep, Maldives). Conditions: warm (≥ about 20°C), shallow, clear, saline, sediment-free. In an MSc answer on "theories of coral reef origin", draw the three-stage Darwin diagram, then one paragraph each for Murray and Daly with a critical comment, and end with the drilling evidence. Also mention threats today: <b>coral bleaching</b> when warm water makes corals expel their algae.</p>',
                hi: '<p>सुमेलन का मूल: <b>डार्विन — अवतलन; मरे — स्थिर/पूर्ववर्ती चबूतरा; डेली — हिमानी नियंत्रण; डेविस — डार्विन का समर्थन (1928)</b>। प्रमाण: एनिवेटोक खुदाई (1952)। प्रकार: तटीय (मन्नार की खाड़ी), अवरोधक (ग्रेट बैरियर रीफ), एटॉल (लक्षद्वीप, मालदीव)। दशाएँ: गर्म (लगभग 20°C या अधिक), उथला, स्वच्छ, लवणीय, तलछट-रहित। MSc उत्तर "प्रवाल भित्ति उत्पत्ति के सिद्धांत" में डार्विन का तीन-चरण आरेख बनाएँ, फिर मरे और डेली पर एक-एक अनुच्छेद आलोचना सहित, और अंत में खुदाई का प्रमाण। आज के खतरे भी लिखें: <b>प्रवाल विरंजन (coral bleaching)</b> — गर्म पानी में प्रवाल अपने शैवाल बाहर निकाल देते हैं।</p>' } }
    ],
    diagrams: [
      { title: { en: 'Fringing reef, barrier reef and atoll (plan view)', hi: 'तटीय भित्ति, अवरोधक भित्ति और एटॉल (ऊपरी दृश्य)' },
        svg: `<svg class="dg" viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="8" y="20" width="384" height="150" rx="8"/>
<circle class="F4" cx="70" cy="95" r="42"/><circle class="f2" cx="70" cy="95" r="34"/><circle class="ln" cx="70" cy="95" r="34"/>
<circle class="F4" cx="200" cy="95" r="52"/><circle class="f1" cx="200" cy="95" r="44"/><circle class="f2" cx="200" cy="95" r="22"/><circle class="ln" cx="200" cy="95" r="22"/>
<circle class="F4" cx="330" cy="95" r="50"/><circle class="f1" cx="330" cy="95" r="42"/>
<text class="ts" x="70" y="99" text-anchor="middle">Island</text>
<text class="ts" x="200" y="99" text-anchor="middle">Island</text>
<text class="ts" x="200" y="66" text-anchor="middle">Lagoon</text>
<text class="ts" x="330" y="99" text-anchor="middle">Lagoon</text>
<text class="ts" x="330" y="111" text-anchor="middle">(no island)</text>
<text class="tb" x="70" y="190" text-anchor="middle">Fringing reef</text><text class="ts" x="70" y="204" text-anchor="middle">attached to shore</text><text class="ts" x="70" y="217" text-anchor="middle">Gulf of Mannar</text>
<text class="tb" x="200" y="190" text-anchor="middle">Barrier reef</text><text class="ts" x="200" y="204" text-anchor="middle">wide, deep lagoon</text><text class="ts" x="200" y="217" text-anchor="middle">Great Barrier Reef</text>
<text class="tb" x="330" y="190" text-anchor="middle">Atoll</text><text class="ts" x="330" y="204" text-anchor="middle">ring of reef</text><text class="ts" x="330" y="217" text-anchor="middle">Lakshadweep, Maldives</text>
<text class="ts" x="16" y="34">Red ring = living reef</text>
</svg>`,
        caption: { en: 'Seen from above: the reef (red ring) touches the island in a fringing reef, stands off it across a wide lagoon in a barrier reef, and encloses only a lagoon in an atoll.', hi: 'ऊपर से दृश्य: लाल वलय = जीवित भित्ति। Fringing reef = तटीय भित्ति (द्वीप से सटी); Barrier reef = अवरोधक भित्ति (चौड़े गहरे लैगून से अलग); Atoll = एटॉल (केवल लैगून को घेरती, बीच में द्वीप नहीं)। Island = द्वीप, Lagoon = लैगून।' } },
      { title: { en: 'Darwin’s subsidence sequence (cross-sections)', hi: 'डार्विन का अवतलन क्रम (अनुप्रस्थ काट)' },
        svg: `<svg class="dg" viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="100" y="50" width="200" height="82"/>
<polygon class="f8" points="110,130 190,20 210,20 290,130"/><path class="ln" d="M110 130 L190 20 L210 20 L290 130"/>
<polygon class="F4" points="150,46 168,46 154,70 136,70"/><polygon class="F4" points="250,46 232,46 246,70 264,70"/>
<line class="cool" x1="100" y1="50" x2="300" y2="50"/>
<text class="tb" x="8" y="40">1. Fringing reef</text><text class="ts" x="8" y="54">around a volcanic</text><text class="ts" x="8" y="66">island</text>
<rect class="f7" x="100" y="185" width="200" height="82"/>
<polygon class="f8" points="123,267 190,173 210,173 277,267"/><path class="ln" d="M123 267 L190 173 L210 173 L277 267"/>
<polygon class="F4" points="140,181 157,181 150,232 126,232"/><polygon class="F4" points="260,181 243,181 250,232 274,232"/>
<line class="cool" x1="100" y1="185" x2="300" y2="185"/>
<text class="tb" x="8" y="175">2. Barrier reef</text><text class="ts" x="8" y="189">island sinks,</text><text class="ts" x="8" y="201">reef grows up</text>
<rect class="f7" x="100" y="320" width="200" height="85"/>
<polygon class="f8" points="146,405 190,345 210,345 254,405"/><path class="ln" d="M146 405 L190 345 L210 345 L254 405"/>
<polygon class="F4" points="138,316 160,316 158,380 128,380"/><polygon class="F4" points="262,316 240,316 242,380 272,380"/>
<line class="cool" x1="100" y1="320" x2="300" y2="320"/>
<text class="tb" x="8" y="310">3. Atoll</text><text class="ts" x="8" y="324">island fully</text><text class="ts" x="8" y="336">submerged</text>
<text class="ts" x="200" y="336" text-anchor="middle">Lagoon</text>
<path class="ln" d="M318 70 L318 360" marker-end="url(#arr)"/><text class="ts" x="324" y="230">Island</text><text class="ts" x="324" y="242">subsides</text>
<path class="hot" d="M384 360 L384 70" marker-end="url(#arr)"/><text class="ts" x="340" y="120">Reef</text><text class="ts" x="340" y="132">grows</text><text class="ts" x="340" y="144">upward</text>
<text class="ts" x="306" y="54">Sea level</text>
</svg>`,
        caption: { en: 'As the volcanic island slowly sinks, the reef (red) keeps building upward to stay in sunlit water: fringing reef → barrier reef with a lagoon → atoll once the island has disappeared. This explains reef limestone far below the depth where corals can live.', hi: 'ज्वालामुखी द्वीप धीरे-धीरे धँसता है (Island subsides) और भित्ति (लाल) धूप वाले पानी में रहने के लिए ऊपर बढ़ती रहती है (Reef grows upward): तटीय भित्ति → लैगून सहित अवरोधक भित्ति → द्वीप डूबने पर एटॉल। इससे प्रवालों की जीवन-गहराई से बहुत नीचे भित्ति चूना-पत्थर की उपस्थिति समझ आती है। Sea level = समुद्र तल।' } }
    ],
    mistakes: [
      { en: 'Swapping Murray and Daly: Murray = stand-still/antecedent platform; Daly = glacial control (sea-level change).', hi: 'मरे और डेली को उलटना: मरे = स्थिर/पूर्ववर्ती चबूतरा; डेली = हिमानी नियंत्रण (समुद्र-तल परिवर्तन)।' },
      { en: 'Thinking an atoll has an island in the middle. It encloses only a lagoon (small sandy islets may sit on the reef ring itself).', hi: 'यह मानना कि एटॉल के बीच में द्वीप होता है। यह केवल लैगून घेरता है (छोटे रेतीले द्वीप भित्ति-वलय पर ही हो सकते हैं)।' },
      { en: 'Placing reefs at river mouths or on cold west coasts — sediment and cold water prevent growth.', hi: 'नदी मुहानों या ठंडे पश्चिमी तटों पर भित्तियाँ मानना — तलछट और ठंडा पानी वृद्धि रोकते हैं।' }
    ],
    check: [
      { q: { en: 'Why do corals need shallow water?', hi: 'प्रवालों को उथला पानी क्यों चाहिए?' }, a: { en: 'Their symbiotic algae (zooxanthellae) need sunlight for photosynthesis.', hi: 'उनके सहजीवी शैवाल (zooxanthellae) को प्रकाश-संश्लेषण के लिए सूर्य का प्रकाश चाहिए।' } },
      { q: { en: 'What evidence from Enewetak supported Darwin?', hi: 'एनिवेटोक से डार्विन के समर्थन में क्या प्रमाण मिला?' }, a: { en: 'Drilling found very thick reef limestone resting on volcanic rock.', hi: 'खुदाई में ज्वालामुखी चट्टान पर टिका बहुत मोटा भित्ति चूना-पत्थर मिला।' } },
      { q: { en: 'Who proposed glacial control theory?', hi: 'हिमानी नियंत्रण सिद्धांत किसने दिया?' }, a: { en: 'R.A. Daly.', hi: 'आर.ए. डेली।' } },
      { q: { en: 'Example of an atoll group in India?', hi: 'भारत में एटॉल समूह का उदाहरण?' }, a: { en: 'Lakshadweep.', hi: 'लक्षद्वीप।' } }
    ]
  },

  'g3-t6': {
    level: 3,
    minutes: 35,
    before: { en: 'Revise the ocean-floor profile (topic 1) — deposits and legal zones both follow the shelf, slope and deep floor.', hi: 'महासागरीय तल की परिच्छेदिका (विषय 1) दोहराएँ — निक्षेप और कानूनी क्षेत्र दोनों मग्नतट, ढाल और गहरे तल के अनुसार चलते हैं।' },
    goals: [
      { en: 'Classify marine deposits into terrigenous and pelagic, and place each on the ocean-floor profile.', hi: 'समुद्री निक्षेपों को स्थलजात और वेलापवर्ती में वर्गीकृत कर हर एक को तल-परिच्छेदिका पर रख सकेंगे।' },
      { en: 'Explain the carbonate compensation depth (CCD) and why red clay covers the deepest floor.', hi: 'कार्बोनेट क्षतिपूर्ति गहराई (CCD) और सबसे गहरे तल पर लाल मृत्तिका होने का कारण समझा सकेंगे।' },
      { en: 'Draw the UNCLOS maritime zones with their limits and rights.', hi: 'UNCLOS के समुद्री क्षेत्रों को उनकी सीमाओं और अधिकारों सहित बना सकेंगे।' },
      { en: 'Describe India’s ocean resources and its deep-sea mining position.', hi: 'भारत के महासागरीय संसाधन और गहरे समुद्र खनन में उसकी स्थिति बता सकेंगे।' }
    ],
    steps: [
      { title: { en: 'The ocean floor as a dustbin with a history', hi: 'इतिहास वाला कूड़ादान: महासागरीय तल' },
        body: { en: '<p>Everything that falls into the sea — sand from rivers, dust from deserts, ash from volcanoes, shells of dead plankton, even tiny particles from space — finally settles on the floor. These layers are <b>marine deposits</b>. The classic classification was made by <b>Murray and Renard (1891)</b> from samples collected during the <b>Challenger expedition (1872–76)</b>, the first great scientific voyage round the world’s oceans. The basic split is simple: <b>terrigenous</b> deposits come from land and stay near it; <b>pelagic</b> deposits form in the open deep ocean, far from land. Distance from land and depth decide which one you find.</p>',
                hi: '<p>समुद्र में जो कुछ गिरता है — नदियों की रेत, मरुस्थलों की धूल, ज्वालामुखी राख, मरे प्लवकों के कवच, यहाँ तक कि अंतरिक्ष के सूक्ष्म कण — अंत में तल पर जम जाता है। ये परतें <b>समुद्री निक्षेप (marine deposits)</b> हैं। इनका प्रसिद्ध वर्गीकरण <b>मरे और रेनार्ड (1891)</b> ने <b>चैलेंजर अभियान (1872–76)</b> के नमूनों से किया, जो विश्व महासागरों की पहली बड़ी वैज्ञानिक यात्रा थी। मूल विभाजन सरल है: <b>स्थलजात (terrigenous)</b> निक्षेप स्थल से आते हैं और उसके पास रहते हैं; <b>वेलापवर्ती (pelagic)</b> निक्षेप खुले गहरे महासागर में, स्थल से दूर बनते हैं। स्थल से दूरी और गहराई तय करती है कि कहाँ कौन-सा मिलेगा।</p>' } },
      { title: { en: 'Near land: terrigenous deposits', hi: 'स्थल के पास: स्थलजात निक्षेप' },
        body: { en: '<p>Rivers, waves and glaciers bring rock fragments to the sea. The coarse ones — <b>gravel and sand</b> — drop first, on the shelf near the shore; finer <b>muds</b> travel further onto the outer shelf and slope (Diagram 2). Murray named muds by colour: <b>blue mud</b> (the most widespread, with iron sulphide and organic matter), <b>red mud</b> (iron oxides, e.g. off Brazil), and <b>green mud</b> (with the mineral glauconite). Around volcanic islands, <b>volcanic deposits</b> of ash and pumice are found. The rule a teacher repeats: grain size decreases with distance from the coast, because the water loses energy as it moves away.</p>',
                hi: '<p>नदियाँ, लहरें और हिमनद चट्टानों के टुकड़े समुद्र तक लाते हैं। मोटे कण — <b>बजरी और रेत</b> — पहले, तट के पास मग्नतट पर गिरते हैं; महीन <b>पंक (muds)</b> आगे बाहरी मग्नतट और ढाल तक जाते हैं (आरेख 2)। मरे ने पंक को रंग से नाम दिया: <b>नीला पंक</b> (सबसे विस्तृत, आयरन सल्फ़ाइड और जैविक पदार्थ सहित), <b>लाल पंक</b> (आयरन ऑक्साइड, जैसे ब्राज़ील के पास), और <b>हरा पंक</b> (ग्लॉकोनाइट खनिज सहित)। ज्वालामुखी द्वीपों के चारों ओर राख और झाँवा के <b>ज्वालामुखी निक्षेप</b> मिलते हैं। शिक्षक का नियम: तट से दूरी के साथ कणों का आकार घटता है, क्योंकि दूर जाते-जाते पानी की ऊर्जा घटती है।</p>' } },
      { title: { en: 'Far from land: oozes and red clay', hi: 'स्थल से दूर: ऊज़ और लाल मृत्तिका' },
        body: { en: '<p>In the deep ocean, the main supply is the rain of tiny skeletons from plankton. A deposit with at least about 30% such remains is an <b>ooze</b>. <b>Calcareous oozes</b> are made of calcium carbonate shells: <b>Globigerina ooze</b> is the most widespread ooze (especially in the Atlantic); pteropod ooze is limited and shallower. <b>Siliceous oozes</b> are made of silica: <b>diatom ooze</b> in cold high latitudes (a belt around Antarctica and in the North Pacific) and <b>radiolarian ooze</b> in deep tropical waters. Where almost nothing else arrives, extremely slow-settling dust forms <b>red clay</b> — the most extensive deep-sea deposit, covering the deepest floors, especially in the Pacific.</p>',
                hi: '<p>गहरे महासागर में मुख्य आपूर्ति प्लवकों के सूक्ष्म कंकालों की "वर्षा" है। जिस निक्षेप में ऐसे अवशेष कम से कम लगभग 30% हों, वह <b>ऊज़ (ooze)</b> है। <b>चूनेदार (calcareous) ऊज़</b> कैल्सियम कार्बोनेट कवचों से बनती है: <b>ग्लोबिजेराइना ऊज़</b> सबसे विस्तृत ऊज़ है (विशेषकर अटलांटिक में); टेरोपोड ऊज़ सीमित और कम गहराई पर। <b>सिलिकामय (siliceous) ऊज़</b> सिलिका से बनती है: <b>डायटम ऊज़</b> ठंडे उच्च अक्षांशों में (अंटार्कटिका के चारों ओर पट्टी और उत्तरी प्रशांत) और <b>रेडियोलेरियन ऊज़</b> गहरे उष्ण जल में। जहाँ लगभग कुछ और नहीं पहुँचता, वहाँ बहुत धीरे बैठने वाली धूल <b>लाल मृत्तिका (red clay)</b> बनाती है — सबसे विस्तृत गहन-सागरीय निक्षेप, जो सबसे गहरे तल को ढकती है, विशेषकर प्रशांत में।</p>' } },
      { title: { en: 'The CCD: why depth sorts the deposits', hi: 'CCD: गहराई निक्षेपों को कैसे छाँटती है' },
        body: { en: '<p>Why is there no Globigerina ooze on the deepest floor, although the shells fall everywhere? Deep water is cold and under high pressure, and it holds more dissolved CO₂, so it is corrosive to calcium carbonate. Below a level called the <b>carbonate compensation depth (CCD)</b> — roughly 4000–5000 m — carbonate shells dissolve as fast as they arrive. So calcareous oozes cover ridges and shallower plains <b>above the CCD</b>, while below it only <b>siliceous oozes and red clay</b> remain (Diagram 2). Think of sugar dropped into a deep glass of cold water: by the time it reaches the bottom it has gone. This one idea answers many assertion–reason questions.</p>',
                hi: '<p>कवच हर जगह गिरते हैं, फिर सबसे गहरे तल पर ग्लोबिजेराइना ऊज़ क्यों नहीं? गहरा पानी ठंडा और उच्च दाब में है, इसमें घुली CO₂ अधिक है, इसलिए यह कैल्सियम कार्बोनेट को घोल देता है। एक स्तर के नीचे जिसे <b>कार्बोनेट क्षतिपूर्ति गहराई (CCD)</b> कहते हैं — लगभग 4000–5000 मीटर — कार्बोनेट कवच उतनी ही तेज़ी से घुलते हैं जितनी तेज़ी से पहुँचते हैं। इसलिए चूनेदार ऊज़ <b>CCD के ऊपर</b> कटकों और कम गहरे मैदानों पर मिलती है, जबकि इसके नीचे केवल <b>सिलिकामय ऊज़ और लाल मृत्तिका</b> बचती हैं (आरेख 2)। गहरे ठंडे गिलास में डाली चीनी की तरह सोचें: तल तक पहुँचते-पहुँचते घुल जाती है। यह एक विचार कई कथन–कारण प्रश्नों का उत्तर है।</p>' } },
      { title: { en: 'Ocean resources', hi: 'महासागरीय संसाधन' },
        body: { en: '<p>Resources follow the same profile. The <b>shelf</b> gives most of the world’s fish, plus oil and gas (Bombay High) and placer minerals in beach and shelf sands (Kerala’s monazite and ilmenite sands). The <b>deep floor</b> holds <b>polymetallic (manganese) nodules</b> — potato-sized lumps rich in manganese, nickel, copper and cobalt, often found with red clay. Ridges have hydrothermal sulphide deposits. The water itself gives salt, and moving water gives tidal and wave energy. India was recognised as the first <b>Pioneer Investor (1987)</b> and holds a nodule exploration area in the <b>Central Indian Ocean Basin</b>.</p>',
                hi: '<p>संसाधन भी इसी परिच्छेदिका के अनुसार हैं। <b>मग्नतट</b> से विश्व की अधिकांश मछली, तेल-गैस (बॉम्बे हाई) और तट व मग्नतट की रेत में प्लेसर खनिज (केरल की मोनाज़ाइट और इल्मेनाइट रेत) मिलते हैं। <b>गहरे तल</b> पर <b>बहुधात्विक (मैंगनीज़) पिंड (nodules)</b> हैं — आलू के आकार के टुकड़े जिनमें मैंगनीज़, निकल, ताँबा और कोबाल्ट होते हैं, अक्सर लाल मृत्तिका के साथ। कटकों पर तापजलीय सल्फ़ाइड निक्षेप हैं। पानी से नमक और बहते पानी से ज्वारीय व तरंग ऊर्जा मिलती है। भारत को पहला <b>अग्रणी निवेशक (Pioneer Investor, 1987)</b> माना गया और <b>मध्य हिंद महासागर बेसिन</b> में उसके पास पिंड अन्वेषण क्षेत्र है।</p>' } },
      { title: { en: 'Who owns the sea? UNCLOS', hi: 'समुद्र किसका? UNCLOS' },
        body: { en: '<p>The <b>UN Convention on the Law of the Sea (UNCLOS)</b> was signed in <b>1982 at Montego Bay</b> (Jamaica), came into force in <b>1994</b>, and India ratified it in 1995. All distances are measured from the <b>baseline</b> (roughly the low-water line). Look at Diagram 1: <b>territorial sea</b> up to 12 nautical miles — full sovereignty, though foreign ships have innocent passage; <b>contiguous zone</b> up to 24 nm — control for customs, immigration, sanitation and fiscal laws; <b>EEZ</b> up to 200 nm — sovereign rights over fish, oil and minerals; <b>continental shelf</b> — the seabed can be claimed up to 350 nm where the natural shelf extends. Beyond lie the high seas and the seabed "Area", the common heritage of mankind, managed by the <b>ISA (Kingston)</b>.</p>',
                hi: '<p><b>समुद्री कानून पर संयुक्त राष्ट्र अभिसमय (UNCLOS)</b> पर <b>1982 में मोंटेगो बे</b> (जमैका) में हस्ताक्षर हुए, यह <b>1994</b> में लागू हुआ और भारत ने 1995 में इसका अनुसमर्थन किया। सारी दूरियाँ <b>आधार रेखा (baseline)</b> (लगभग निम्न-जल रेखा) से मापी जाती हैं। आरेख 1 देखें: <b>प्रादेशिक समुद्र</b> 12 समुद्री मील तक — पूर्ण संप्रभुता, पर विदेशी जहाज़ों को निर्दोष मार्ग का अधिकार; <b>संलग्न क्षेत्र</b> 24 समुद्री मील तक — सीमा शुल्क, आप्रवास, स्वच्छता और राजकोषीय कानूनों का नियंत्रण; <b>अनन्य आर्थिक क्षेत्र (EEZ)</b> 200 समुद्री मील तक — मछली, तेल और खनिजों पर संप्रभु अधिकार; <b>महाद्वीपीय मग्नतट</b> — जहाँ प्राकृतिक मग्नतट फैला हो, समुद्र तल पर 350 समुद्री मील तक दावा। इसके आगे खुला समुद्र और समुद्र तल "क्षेत्र" (Area) है — मानवता की साझी विरासत, जिसका प्रबंधन <b>ISA (किंग्स्टन)</b> करता है।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Pairs: <b>Globigerina — most widespread ooze; red clay — most extensive deep-sea deposit; diatom — cold high latitudes; radiolarian — deep tropics</b>. CCD ≈ 4000–5000 m: calcareous above, siliceous and red clay below. Manganese nodules lie with red clay. UNCLOS: 1982 Montego Bay, in force 1994; <b>12 – 24 – 200 – 350</b> nm; ISA at Kingston, the tribunal (ITLOS) at Hamburg; India first Pioneer Investor (1987). In a long answer, draw both diagrams; for deposits, organise by "source" (land, organic, inorganic deep, cosmic) and by "location" (shelf, slope, deep floor).</p>',
                hi: '<p>जोड़े: <b>ग्लोबिजेराइना — सबसे विस्तृत ऊज़; लाल मृत्तिका — सबसे विस्तृत गहन-सागरीय निक्षेप; डायटम — ठंडे उच्च अक्षांश; रेडियोलेरियन — गहरे उष्ण क्षेत्र</b>। CCD ≈ 4000–5000 मीटर: ऊपर चूनेदार, नीचे सिलिकामय और लाल मृत्तिका। मैंगनीज़ पिंड लाल मृत्तिका के साथ। UNCLOS: 1982 मोंटेगो बे, 1994 में लागू; <b>12 – 24 – 200 – 350</b> समुद्री मील; ISA किंग्स्टन में, अधिकरण (ITLOS) हैम्बर्ग में; भारत पहला अग्रणी निवेशक (1987)। लंबे उत्तर में दोनों आरेख बनाएँ; निक्षेपों को "स्रोत" (स्थल, जैविक, अजैविक गहन, अंतरिक्षीय) और "स्थान" (मग्नतट, ढाल, गहरा तल) के अनुसार व्यवस्थित करें।</p>' } }
    ],
    diagrams: [
      { title: { en: 'UNCLOS maritime zones', hi: 'UNCLOS समुद्री क्षेत्र' },
        svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<polygon class="f7" points="40,96 392,96 392,214 304,214 254,134 40,124"/>
<polygon class="f8" points="8,84 40,84 40,124 254,134 304,214 392,214 392,262 8,262"/>
<path class="ln" d="M8 84 L40 84 L40 124 L254 134 L304 214 L392 214"/>
<line class="cool" x1="40" y1="96" x2="392" y2="96"/>
<line class="dash" x1="40" y1="12" x2="40" y2="124"/><line class="dash" x1="72" y1="34" x2="72" y2="126"/><line class="dash" x1="104" y1="50" x2="104" y2="127"/><line class="dash" x1="254" y1="66" x2="254" y2="134"/>
<path class="ln2" d="M40 22 L72 22" marker-end="url(#arr)"/><text class="ts" x="78" y="26">12 nm Territorial sea: sovereignty</text>
<path class="ln2" d="M40 40 L104 40" marker-end="url(#arr)"/><text class="ts" x="110" y="44">24 nm Contiguous zone: customs</text>
<path class="ln2" d="M40 58 L254 58" marker-end="url(#arr)"/><text class="ts" x="260" y="56">200 nm EEZ:</text><text class="ts" x="260" y="68">resource rights</text>
<text class="tb" x="330" y="120" text-anchor="middle">High seas</text>
<path class="ln2" d="M40 236 L340 236" marker-end="url(#arr)"/><text class="ts" x="50" y="252">Continental shelf claim: up to 350 nm (seabed)</text>
<text class="ts" x="44" y="118">Baseline</text>
<text class="tb" x="10" y="112">Land</text>
<text class="ts" x="150" y="150">Continental shelf</text>
<text class="ts" x="330" y="230" text-anchor="middle">The Area (ISA)</text>
</svg>`,
        caption: { en: 'All limits are measured from the baseline: territorial sea 12 nm (sovereignty), contiguous zone 24 nm (customs, immigration, sanitation), EEZ 200 nm (rights over resources), continental-shelf seabed up to 350 nm where the margin extends. Beyond: high seas and the international seabed Area under the ISA. Not to scale.', hi: 'सभी सीमाएँ आधार रेखा (Baseline) से: Territorial sea = प्रादेशिक समुद्र 12 समुद्री मील (संप्रभुता); Contiguous zone = संलग्न क्षेत्र 24 समुद्री मील (सीमा शुल्क, आप्रवास); EEZ = अनन्य आर्थिक क्षेत्र 200 समुद्री मील (संसाधन अधिकार); Continental shelf claim = मग्नतट तल पर 350 समुद्री मील तक दावा। आगे High seas = खुला समुद्र, The Area = अंतरराष्ट्रीय समुद्र तल (ISA के अधीन)। पैमाना नहीं।' } },
      { title: { en: 'Where deposits lie: the CCD', hi: 'निक्षेप कहाँ: CCD' },
        svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<polygon class="f7" points="8,40 392,40 392,222 280,200 220,118 160,200 110,170 70,70 8,62"/>
<polygon class="f8" points="8,62 70,70 110,170 160,200 220,118 280,200 392,222 392,262 8,262"/>
<path class="ln" d="M8 62 L70 70 L110 170 L160 200 L220 118 L280 200 L392 222"/>
<path class="F3" d="M185 166 L220 118 L255 166 L250 172 L220 130 L190 172 Z"/>
<line class="cool" x1="8" y1="40" x2="392" y2="40"/>
<line class="hot" x1="8" y1="166" x2="392" y2="166"/>
<text class="ts" x="282" y="160">CCD (~4000–5000 m)</text>
<text class="ts" x="12" y="110">Terrigenous:</text><text class="ts" x="12" y="122">sand, mud</text>
<text class="ts" x="220" y="70" text-anchor="middle">Calcareous ooze</text><text class="ts" x="220" y="82" text-anchor="middle">(Globigerina) above CCD</text>
<line class="ln2" x1="220" y1="86" x2="220" y2="124"/>
<text class="ts" x="300" y="240">Red clay, siliceous</text><text class="ts" x="300" y="252">ooze below CCD</text>
<text class="ts" x="20" y="200">Shells dissolve</text><text class="ts" x="20" y="212">below the CCD</text>
<text class="ts" x="300" y="56">Sea level</text>
</svg>`,
        caption: { en: 'Coarse land-derived sediment stays on the shelf and slope. On the ridge and other floors above the CCD, calcareous Globigerina ooze collects (yellow). Below the CCD carbonate shells dissolve, leaving siliceous oozes and red clay on the deepest floors.', hi: 'Terrigenous = स्थलजात निक्षेप (बजरी, रेत, पंक) मग्नतट व ढाल पर। CCD (कार्बोनेट क्षतिपूर्ति गहराई) से ऊपर कटक आदि पर चूनेदार ग्लोबिजेराइना ऊज़ (पीला)। CCD के नीचे कार्बोनेट कवच घुल जाते हैं (Shells dissolve), सबसे गहरे तल पर सिलिकामय ऊज़ और लाल मृत्तिका (Red clay) बचती हैं।' } }
    ],
    mistakes: [
      { en: 'Calling Globigerina ooze the most extensive deep-sea deposit. It is the most widespread ooze; red clay is the most extensive deep-sea deposit.', hi: 'ग्लोबिजेराइना ऊज़ को सबसे विस्तृत गहन-सागरीय निक्षेप कहना। यह सबसे विस्तृत ऊज़ है; सबसे विस्तृत गहन-सागरीय निक्षेप लाल मृत्तिका है।' },
      { en: 'Swapping diatom and radiolarian zones: diatom = cold high latitudes; radiolarian = deep tropical waters.', hi: 'डायटम और रेडियोलेरियन क्षेत्र उलटना: डायटम = ठंडे उच्च अक्षांश; रेडियोलेरियन = गहरे उष्ण जल।' },
      { en: 'Measuring the contiguous zone 24 nm from the edge of the territorial sea. It is 24 nm from the baseline.', hi: 'संलग्न क्षेत्र को प्रादेशिक समुद्र की सीमा से 24 समुद्री मील मानना। यह आधार रेखा से 24 समुद्री मील है।' }
    ],
    check: [
      { q: { en: 'What happens to calcareous shells below the CCD?', hi: 'CCD के नीचे चूनेदार कवचों का क्या होता है?' }, a: { en: 'They dissolve, so calcareous oozes are absent.', hi: 'वे घुल जाते हैं, इसलिए चूनेदार ऊज़ नहीं मिलती।' } },
      { q: { en: 'With which deposit are manganese nodules mainly found?', hi: 'मैंगनीज़ पिंड मुख्यतः किस निक्षेप के साथ मिलते हैं?' }, a: { en: 'Red clay of the deep ocean floor.', hi: 'गहरे महासागरीय तल की लाल मृत्तिका।' } },
      { q: { en: 'UNCLOS limits for territorial sea, contiguous zone and EEZ?', hi: 'प्रादेशिक समुद्र, संलग्न क्षेत्र और EEZ की UNCLOS सीमाएँ?' }, a: { en: '12, 24 and 200 nautical miles from the baseline.', hi: 'आधार रेखा से 12, 24 और 200 समुद्री मील।' } },
      { q: { en: 'Where is the International Seabed Authority?', hi: 'अंतरराष्ट्रीय समुद्र तल प्राधिकरण कहाँ है?' }, a: { en: 'Kingston, Jamaica.', hi: 'किंग्स्टन, जमैका।' } }
    ]
  }
});

Object.assign(window.NETDATA.qlevel, {
  'g3-q1': 1, 'g3-q2': 2, 'g3-q3': 2, 'g3-q4': 1, 'g3-q5': 1, 'g3-q6': 3, 'g3-q7': 3, 'g3-q8': 2, 'g3-q9': 1,
  'g3-q10': 3, 'g3-q11': 2, 'g3-q12': 3, 'g3-q13': 2, 'g3-q14': 1, 'g3-q15': 1, 'g3-q16': 3, 'g3-q17': 3,
  'g3-q18': 2, 'g3-q19': 1, 'g3-q20': 3, 'g3-q21': 3, 'g3-q22': 2, 'g3-q23': 3, 'g3-q24': 1, 'g3-q25': 3
});
