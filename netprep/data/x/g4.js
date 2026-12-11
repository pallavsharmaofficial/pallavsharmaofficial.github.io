window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.extra = window.NETDATA.extra || {};
window.NETDATA.qlevel = window.NETDATA.qlevel || {};

Object.assign(window.NETDATA.extra, {
  'g4-t1': {
    level: 1,
    minutes: 30,
    before: { en: 'Recall photosynthesis in one line: green plants use sunlight to turn CO₂ and water into food (sugar) and oxygen.', hi: 'प्रकाश-संश्लेषण एक पंक्ति में याद करें: हरे पौधे सूर्य के प्रकाश से CO₂ और पानी को भोजन (शर्करा) और ऑक्सीजन में बदलते हैं।' },
    goals: [
      { en: 'Define an ecosystem and name its biotic and abiotic parts.', hi: 'पारितंत्र की परिभाषा देकर उसके जैविक और अजैविक घटक बता सकेंगे।' },
      { en: 'Explain one-way energy flow, the 10 per cent law and draw a pyramid of energy.', hi: 'एकदिशीय ऊर्जा प्रवाह, 10 प्रतिशत नियम समझाकर ऊर्जा पिरामिड बना सकेंगे।' },
      { en: 'Say which pyramids can be inverted and why.', hi: 'बता सकेंगे कि कौन-से पिरामिड उल्टे हो सकते हैं और क्यों।' },
      { en: 'Describe ecological succession from pioneer to climax with a diagram.', hi: 'अग्रणी से चरम तक पारिस्थितिक अनुक्रमण को आरेख सहित समझा सकेंगे।' }
    ],
    steps: [
      { title: { en: 'A pond as a working machine', hi: 'एक मशीन की तरह तालाब' },
        body: { en: '<p>Think of a village pond. Algae and water plants catch sunlight; small insects and fish eat them; herons eat the fish; when anything dies, bacteria and fungi break it down and release nutrients back into the water and mud. Sunlight, water, mud, dissolved oxygen and temperature support all this. When living things and their non-living surroundings work together as one unit like this, we call it an <b>ecosystem</b>. The word was coined by <b>A.G. Tansley (1935)</b>; the older word <b>ecology</b> was given by <b>Ernst Haeckel (1866)</b>. An ecosystem can be as small as a pond or as large as a forest or ocean.</p>',
                hi: '<p>गाँव के तालाब के बारे में सोचिए। शैवाल और जलीय पौधे धूप पकड़ते हैं; छोटे कीट और मछलियाँ उन्हें खाते हैं; बगुले मछलियाँ खाते हैं; कुछ भी मरता है तो जीवाणु और कवक उसे तोड़कर पोषक तत्व वापस पानी और कीचड़ में छोड़ देते हैं। धूप, पानी, कीचड़, घुली ऑक्सीजन और तापमान इस सबको सहारा देते हैं। जब जीव और उनका निर्जीव परिवेश इस तरह एक इकाई के रूप में काम करते हैं, तो उसे <b>पारितंत्र (ecosystem)</b> कहते हैं। यह शब्द <b>ए.जी. टेन्सले (1935)</b> ने दिया; पुराना शब्द <b>पारिस्थितिकी (ecology)</b> <b>अर्न्स्ट हेकल (1866)</b> ने दिया। पारितंत्र तालाब जितना छोटा या वन व महासागर जितना बड़ा हो सकता है।</p>' } },
      { title: { en: 'Who does what: the parts', hi: 'कौन क्या करता है: घटक' },
        body: { en: '<p>Every ecosystem has <b>abiotic</b> parts (sunlight, temperature, water, soil, air, nutrients) and <b>biotic</b> parts. The biotic parts have three jobs. <b>Producers</b> (green plants, algae) make food from sunlight — they are the only door through which energy enters. <b>Consumers</b> eat: herbivores are primary consumers, carnivores that eat them are secondary consumers, and so on. <b>Decomposers</b> (bacteria, fungi) feed on dead matter and return nutrients to the soil and water. Each feeding step is a <b>trophic level</b>. A single line of who-eats-whom is a <b>food chain</b>; many interlinked chains form a <b>food web</b>, which makes the system more stable.</p>',
                hi: '<p>हर पारितंत्र में <b>अजैविक</b> घटक (धूप, तापमान, पानी, मिट्टी, वायु, पोषक तत्व) और <b>जैविक</b> घटक होते हैं। जैविक घटकों के तीन काम हैं। <b>उत्पादक</b> (हरे पौधे, शैवाल) धूप से भोजन बनाते हैं — ऊर्जा के प्रवेश का एकमात्र द्वार यही हैं। <b>उपभोक्ता</b> खाते हैं: शाकाहारी प्राथमिक उपभोक्ता, उन्हें खाने वाले मांसाहारी द्वितीयक उपभोक्ता, इसी तरह आगे। <b>अपघटक</b> (जीवाणु, कवक) मृत पदार्थ पर पलते हैं और पोषक तत्व मिट्टी व पानी में लौटाते हैं। भोजन का हर चरण एक <b>पोषण स्तर (trophic level)</b> है। कौन-किसे-खाता-है की एक पंक्ति <b>खाद्य श्रृंखला</b> है; कई जुड़ी श्रृंखलाएँ <b>खाद्य जाल</b> बनाती हैं, जो तंत्र को अधिक स्थिर बनाता है।</p>' } },
      { title: { en: 'Energy flows one way; nutrients go round', hi: 'ऊर्जा एक दिशा में, पोषक तत्व चक्र में' },
        body: { en: '<p>Look at Diagram 3. Energy enters as sunlight, is fixed by producers, and passes up the chain. At every step most of it is used for living — breathing, moving, keeping warm — and escapes as <b>heat</b>. Heat cannot be caught again by plants, so energy cannot go back down the chain: <b>energy flow is unidirectional</b>. Nutrients such as carbon and nitrogen behave differently: decomposers release them, plants take them up again, so <b>nutrients cycle</b>. Productivity is measured too: <b>Gross Primary Productivity (GPP)</b> is all the food plants make; <b>Net Primary Productivity (NPP) = GPP − respiration</b>, the part left for consumers. Per unit area, rainforests, estuaries and coral reefs have very high productivity; the open ocean is low.</p>',
                hi: '<p>आरेख 3 देखें। ऊर्जा धूप के रूप में आती है, उत्पादक उसे बाँधते हैं, और वह श्रृंखला में ऊपर जाती है। हर चरण पर इसका अधिकांश भाग जीने में — साँस, चलना, गर्म रहना — खर्च होकर <b>ऊष्मा</b> के रूप में निकल जाता है। पौधे ऊष्मा को फिर नहीं पकड़ सकते, इसलिए ऊर्जा श्रृंखला में नीचे नहीं लौटती: <b>ऊर्जा प्रवाह एकदिशीय है</b>। कार्बन और नाइट्रोजन जैसे पोषक तत्व अलग व्यवहार करते हैं: अपघटक उन्हें छोड़ते हैं, पौधे फिर लेते हैं, इसलिए <b>पोषक तत्व चक्रीय</b> हैं। उत्पादकता भी मापी जाती है: <b>सकल प्राथमिक उत्पादकता (GPP)</b> = पौधों द्वारा बनाया सारा भोजन; <b>शुद्ध प्राथमिक उत्पादकता (NPP) = GPP − श्वसन</b>, जो उपभोक्ताओं के लिए बचता है। प्रति इकाई क्षेत्र वर्षावन, ज्वारनदमुख और प्रवाल भित्तियाँ बहुत उत्पादक हैं; खुला महासागर कम।</p>' } },
      { title: { en: 'The 10 per cent law and the pyramids', hi: '10 प्रतिशत नियम और पिरामिड' },
        body: { en: '<p><b>R.L. Lindeman (1942)</b>, studying a lake, showed that only about <b>10 per cent</b> of the energy at one trophic level reaches the next. If grass fixes 10,000 units, deer get about 1,000, a tiger about 100 (Diagram 1). That is why food chains are short (usually 4–5 links) and why top carnivores are few. Drawn as stacked bars, this gives an <b>ecological pyramid</b>. The <b>pyramid of energy is always upright</b>, because energy is lost at every step. But the <b>pyramid of numbers</b> can be inverted (one tree, thousands of insects), and the <b>pyramid of biomass</b> is inverted in the sea, because tiny phytoplankton have small standing biomass at any moment though they multiply very fast.</p>',
                hi: '<p>एक झील का अध्ययन करते हुए <b>आर.एल. लिंडमैन (1942)</b> ने दिखाया कि एक पोषण स्तर की केवल लगभग <b>10 प्रतिशत</b> ऊर्जा अगले स्तर तक पहुँचती है। यदि घास 10,000 इकाई बाँधे, तो हिरण को लगभग 1,000, बाघ को लगभग 100 मिलेगी (आरेख 1)। इसीलिए खाद्य श्रृंखलाएँ छोटी (प्रायः 4–5 कड़ियाँ) होती हैं और शीर्ष मांसाहारी कम होते हैं। इसे सीढ़ीनुमा पट्टियों में बनाने पर <b>पारिस्थितिक पिरामिड</b> बनता है। <b>ऊर्जा का पिरामिड सदा सीधा</b> रहता है, क्योंकि हर चरण पर ऊर्जा घटती है। पर <b>संख्या का पिरामिड</b> उल्टा हो सकता है (एक पेड़, हज़ारों कीट), और समुद्र में <b>जैवभार का पिरामिड</b> उल्टा होता है, क्योंकि सूक्ष्म पादप-प्लवकों का किसी क्षण का जैवभार कम होता है, यद्यपि वे बहुत तेज़ी से बढ़ते हैं।</p>' } },
      { title: { en: 'Ecological succession', hi: 'पारिस्थितिक अनुक्रमण' },
        body: { en: '<p>Leave a bare rock or a new volcanic island alone for centuries and watch (Diagram 2). First come <b>pioneer species</b> — lichens that can grip bare rock and slowly break it, making a thin film of soil. Mosses follow, then herbs and grasses, then shrubs, and finally trees. Each community changes the place — more soil, more moisture, more shade — and makes it suitable for the next one, which then replaces it. This orderly change is <b>ecological succession</b>; each stage is a <b>sere (seral stage)</b>, and the final stable community in balance with the climate is the <b>climax</b>. Succession on bare rock is a <b>lithosere</b> (a kind of xerosere); in a pond it is a <b>hydrosere</b>.</p>',
                hi: '<p>किसी नंगी चट्टान या नए ज्वालामुखी द्वीप को सदियों तक छोड़ दें और देखें (आरेख 2)। पहले <b>अग्रणी प्रजातियाँ (pioneer species)</b> आती हैं — लाइकेन जो नंगी चट्टान को पकड़कर उसे धीरे-धीरे तोड़ते हैं और मिट्टी की पतली परत बनाते हैं। फिर मॉस, फिर शाक और घास, फिर झाड़ियाँ, और अंत में वृक्ष। हर समुदाय स्थान को बदलता है — अधिक मिट्टी, अधिक नमी, अधिक छाया — और उसे अगले समुदाय के योग्य बनाता है, जो फिर उसकी जगह ले लेता है। यह क्रमबद्ध परिवर्तन <b>पारिस्थितिक अनुक्रमण (succession)</b> है; हर चरण एक <b>क्रमक (sere)</b> है, और जलवायु से संतुलित अंतिम स्थिर समुदाय <b>चरम (climax)</b> है। नंगी चट्टान पर अनुक्रमण <b>शैलक्रमक (lithosere)</b> (शुष्कक्रमक का एक प्रकार) है; तालाब में <b>जलक्रमक (hydrosere)</b>।</p>' } },
      { title: { en: 'Edges and connections', hi: 'किनारे और संबंध' },
        body: { en: '<p>Where two ecosystems meet — forest and grassland, land and sea at a mangrove — there is a transition zone called an <b>ecotone</b>. It often has more species than either side, because species of both communities mix there: this is the <b>edge effect</b>. The Sundarbans mangroves are a classic Indian ecotone. Connect this lesson with others: energy flow links to climate (sunlight), nutrient cycling leads to the next topic (biogeochemical cycles), and the climax idea (Clements’ monoclimax) links to biomes in topic 3. When humans cut a forest, succession starts again from a lower stage — called <b>secondary succession</b>, which is faster because soil already exists.</p>',
                hi: '<p>जहाँ दो पारितंत्र मिलते हैं — वन और घासभूमि, या मैंग्रोव में स्थल और समुद्र — वहाँ एक संक्रमण क्षेत्र होता है जिसे <b>पारिस्थितिक संक्रमण क्षेत्र (ecotone)</b> कहते हैं। इसमें प्रायः दोनों ओर से अधिक प्रजातियाँ होती हैं, क्योंकि दोनों समुदायों की प्रजातियाँ यहाँ मिलती हैं: यह <b>कोर प्रभाव (edge effect)</b> है। सुंदरबन के मैंग्रोव भारत का प्रसिद्ध इकोटोन हैं। इस पाठ को दूसरों से जोड़ें: ऊर्जा प्रवाह जलवायु (धूप) से जुड़ता है, पोषक चक्र अगले विषय (जैव-भू-रासायनिक चक्र) की ओर ले जाता है, और चरम का विचार (क्लीमेंट्स का एकल चरम, monoclimax) विषय 3 के बायोम से जुड़ता है। जब मनुष्य वन काटता है तो अनुक्रमण निचले चरण से फिर शुरू होता है — इसे <b>द्वितीयक अनुक्रमण</b> कहते हैं, जो तेज़ होता है क्योंकि मिट्टी पहले से है।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Names: <b>Tansley 1935 — ecosystem; Haeckel 1866 — ecology; Lindeman 1942 — 10 per cent law; Clements — monoclimax</b>. Rules: energy one-way, nutrients cyclic; energy pyramid never inverted; biomass pyramid inverted in the ocean; numbers pyramid inverted in a tree ecosystem; NPP = GPP − respiration. Succession: pioneer (lichens) → seral stages → climax. In a long answer on "energy flow in an ecosystem", draw the energy pyramid with heat-loss arrows, give the 10% example with numbers, and explain why food chains are short.</p>',
                hi: '<p>नाम: <b>टेन्सले 1935 — पारितंत्र; हेकल 1866 — पारिस्थितिकी; लिंडमैन 1942 — 10 प्रतिशत नियम; क्लीमेंट्स — एकल चरम</b>। नियम: ऊर्जा एकदिशीय, पोषक चक्रीय; ऊर्जा पिरामिड कभी उल्टा नहीं; समुद्र में जैवभार पिरामिड उल्टा; पेड़ वाले पारितंत्र में संख्या पिरामिड उल्टा; NPP = GPP − श्वसन। अनुक्रमण: अग्रणी (लाइकेन) → क्रमक चरण → चरम। "पारितंत्र में ऊर्जा प्रवाह" पर लंबे उत्तर में ऊष्मा-हानि तीरों सहित ऊर्जा पिरामिड बनाएँ, संख्याओं के साथ 10% उदाहरण दें, और समझाएँ कि खाद्य श्रृंखलाएँ छोटी क्यों होती हैं।</p>' } }
    ],
    diagrams: [
      { title: { en: 'Pyramid of energy (10 per cent law)', hi: 'ऊर्जा का पिरामिड (10 प्रतिशत नियम)' },
        svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<polygon class="f2 ln" points="40,220 300,220 270,170 70,170"/>
<polygon class="f3 ln" points="70,170 270,170 240,120 100,120"/>
<polygon class="f4 ln" points="100,120 240,120 210,70 130,70"/>
<polygon class="f5 ln" points="130,70 210,70 185,28 155,28"/>
<text class="tb" x="170" y="192" text-anchor="middle">Producers (grass)</text><text class="ts" x="170" y="206" text-anchor="middle">10,000 units</text>
<text class="tb" x="170" y="142" text-anchor="middle">Herbivores (deer)</text><text class="ts" x="170" y="156" text-anchor="middle">1,000</text>
<text class="tb" x="170" y="92" text-anchor="middle">Carnivores</text><text class="ts" x="170" y="106" text-anchor="middle">100</text>
<text class="ts" x="170" y="54" text-anchor="middle">Top: 10</text>
<path class="hot" d="M282 195 L330 195" marker-end="url(#arr)"/><path class="hot" d="M252 145 L330 145" marker-end="url(#arr)"/><path class="hot" d="M222 95 L330 95" marker-end="url(#arr)"/>
<text class="ts" x="336" y="128">~90% lost</text><text class="ts" x="336" y="140">as heat at</text><text class="ts" x="336" y="152">each step</text>
<path class="F3" d="M20 232 L20 236 L380 236 L380 232 Z"/>
<text class="ts" x="200" y="248" text-anchor="middle">Sunlight fixed by plants enters at the base</text>
</svg>`,
        caption: { en: 'Only about one-tenth of the energy at a level passes to the next (Lindeman). Most is lost as heat in respiration, so the energy pyramid is always upright and chains are short. Numbers are illustrative.', hi: 'हर स्तर की केवल लगभग दसवाँ भाग ऊर्जा अगले स्तर तक जाती है (लिंडमैन)। अधिकांश श्वसन में ऊष्मा बनकर निकल जाती है (~90% lost as heat), इसलिए ऊर्जा पिरामिड सदा सीधा रहता है और श्रृंखलाएँ छोटी होती हैं। Producers = उत्पादक, Herbivores = शाकाहारी, Carnivores = मांसाहारी। संख्याएँ उदाहरण हैं।' } },
      { title: { en: 'Ecological succession on bare rock (lithosere)', hi: 'नंगी चट्टान पर पारिस्थितिक अनुक्रमण (शैलक्रमक)' },
        svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<rect class="f6 ln" x="10" y="170" width="58" height="22"/>
<rect class="f3 ln" x="72" y="155" width="58" height="37"/>
<rect class="f3 ln" x="134" y="140" width="58" height="52"/>
<rect class="f2 ln" x="196" y="120" width="58" height="72"/>
<rect class="f2 ln" x="258" y="95" width="58" height="97"/>
<rect class="F2" x="320" y="62" width="70" height="130"/>
<text class="ts" x="39" y="162" text-anchor="middle">Bare rock</text>
<text class="ts" x="101" y="147" text-anchor="middle">Lichens</text>
<text class="ts" x="163" y="132" text-anchor="middle">Mosses</text>
<text class="ts" x="225" y="104" text-anchor="middle">Herbs,</text><text class="ts" x="225" y="114" text-anchor="middle">grasses</text>
<text class="ts" x="287" y="88" text-anchor="middle">Shrubs</text>
<text class="tw" x="355" y="120" text-anchor="middle">Climax</text><text class="tw" x="355" y="136" text-anchor="middle">forest</text>
<text class="ts" x="101" y="208" text-anchor="middle">Pioneer</text>
<path class="ln2" d="M134 204 L316 204"/><text class="ts" x="225" y="218" text-anchor="middle">Seral stages (seres)</text>
<text class="ts" x="355" y="208" text-anchor="middle">in balance</text><text class="ts" x="355" y="219" text-anchor="middle">with climate</text>
<path class="ln" d="M14 236 L380 236" marker-end="url(#arr)"/><text class="ts" x="14" y="230">Time → soil depth, moisture, shade and species increase</text>
<text class="tb" x="10" y="30">Each stage prepares the site</text><text class="tb" x="10" y="46">for the next and is replaced</text>
</svg>`,
        caption: { en: 'Primary succession on bare rock: lichens (pioneers) start soil formation; mosses, herbs, shrubs follow as seral stages; the climax forest is the stable final community. In water the same idea is called a hydrosere.', hi: 'नंगी चट्टान पर प्राथमिक अनुक्रमण: Bare rock = नंगी चट्टान; Lichens = लाइकेन (अग्रणी, Pioneer) मिट्टी बनाना शुरू करते हैं; Mosses = मॉस, Herbs = शाक, Shrubs = झाड़ियाँ — क्रमक चरण (Seral stages); Climax forest = चरम वन, स्थिर अंतिम समुदाय। पानी में यही क्रम जलक्रमक (hydrosere) कहलाता है।' } },
      { title: { en: 'Energy flows, nutrients cycle', hi: 'ऊर्जा बहती है, पोषक तत्व चक्र में घूमते हैं' },
        svg: `<svg class="dg" viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
<circle class="F3" cx="34" cy="60" r="22"/><text class="ts" x="34" y="98" text-anchor="middle">Sun</text>
<rect class="f2 ln" x="80" y="44" width="80" height="32" rx="6"/><text class="tb" x="120" y="64" text-anchor="middle">Producers</text>
<rect class="f3 ln" x="190" y="44" width="80" height="32" rx="6"/><text class="tb" x="230" y="64" text-anchor="middle">Herbivores</text>
<rect class="f4 ln" x="300" y="44" width="86" height="32" rx="6"/><text class="tb" x="343" y="64" text-anchor="middle">Carnivores</text>
<path class="hot" d="M58 60 L78 60" marker-end="url(#arr)"/><path class="hot" d="M162 60 L188 60" marker-end="url(#arr)"/><path class="hot" d="M272 60 L298 60" marker-end="url(#arr)"/>
<path class="hot" d="M120 42 L120 20" marker-end="url(#arr)"/><path class="hot" d="M230 42 L230 20" marker-end="url(#arr)"/><path class="hot" d="M343 42 L343 20" marker-end="url(#arr)"/>
<text class="ts" x="180" y="16" text-anchor="middle">Heat lost</text>
<rect class="f8 ln" x="150" y="160" width="110" height="32" rx="6"/><text class="tb" x="205" y="180" text-anchor="middle">Decomposers</text>
<path class="ln2" d="M343 78 L300 158" marker-end="url(#arr)"/><path class="ln2" d="M230 78 L222 156" marker-end="url(#arr)"/><path class="ln2" d="M120 78 L170 156" marker-end="url(#arr)"/>
<text class="ts" x="290" y="120">Dead matter</text>
<path class="cool" d="M150 180 C70 180 60 120 98 80" marker-end="url(#arr)"/>
<text class="ts" x="12" y="190">Nutrients back</text><text class="ts" x="12" y="202">to soil (cycle)</text>
<text class="ts" x="200" y="216" text-anchor="middle">Red = one-way energy; blue = recycled nutrients</text>
</svg>`,
        caption: { en: 'Energy (red) enters from the Sun, moves up the chain and leaves as heat at every level — it never returns. Nutrients (blue) are released by decomposers and taken up again by producers — they cycle.', hi: 'ऊर्जा (लाल) सूर्य से आती है, श्रृंखला में ऊपर जाती है और हर स्तर पर ऊष्मा बनकर निकलती है (Heat lost) — कभी नहीं लौटती। पोषक तत्व (नीले) अपघटक (Decomposers) मृत पदार्थ (Dead matter) से मुक्त करते हैं और उत्पादक फिर ग्रहण करते हैं — ये चक्र में घूमते हैं।' } }
    ],
    mistakes: [
      { en: 'Saying the pyramid of biomass is always upright. It is inverted in aquatic (ocean) ecosystems; only the energy pyramid is always upright.', hi: 'यह कहना कि जैवभार पिरामिड सदा सीधा है। जलीय (समुद्री) पारितंत्र में यह उल्टा होता है; केवल ऊर्जा पिरामिड सदा सीधा है।' },
      { en: 'Mixing up Tansley (ecosystem, 1935) and Haeckel (ecology, 1866).', hi: 'टेन्सले (पारितंत्र, 1935) और हेकल (पारिस्थितिकी, 1866) में भ्रम।' },
      { en: 'Thinking energy is recycled by decomposers. Decomposers recycle nutrients; energy is lost as heat.', hi: 'यह मानना कि अपघटक ऊर्जा का पुनर्चक्रण करते हैं। अपघटक पोषक तत्वों का पुनर्चक्रण करते हैं; ऊर्जा ऊष्मा बनकर निकल जाती है।' }
    ],
    check: [
      { q: { en: 'Who gave the 10 per cent law?', hi: '10 प्रतिशत नियम किसने दिया?' }, a: { en: 'R.L. Lindeman (1942).', hi: 'आर.एल. लिंडमैन (1942)।' } },
      { q: { en: 'What is NPP?', hi: 'NPP क्या है?' }, a: { en: 'Gross primary productivity minus the plants’ own respiration.', hi: 'सकल प्राथमिक उत्पादकता में से पौधों का अपना श्वसन घटाने पर बची मात्रा।' } },
      { q: { en: 'What are the pioneer species on bare rock?', hi: 'नंगी चट्टान पर अग्रणी प्रजातियाँ कौन-सी हैं?' }, a: { en: 'Lichens.', hi: 'लाइकेन।' } },
      { q: { en: 'What is the edge effect?', hi: 'कोर प्रभाव (edge effect) क्या है?' }, a: { en: 'Greater species richness in an ecotone where two communities meet.', hi: 'जहाँ दो समुदाय मिलते हैं उस इकोटोन में प्रजातियों की अधिक संख्या।' } }
    ]
  },

  'g4-t2': {
    level: 2,
    minutes: 30,
    before: { en: 'Revise lesson 1: energy flows one way but nutrients cycle. Also recall that air is mostly nitrogen.', hi: 'पाठ 1 दोहराएँ: ऊर्जा एक दिशा में बहती है पर पोषक तत्व चक्र में घूमते हैं। यह भी याद करें कि वायु में अधिकतर नाइट्रोजन है।' },
    goals: [
      { en: 'Distinguish gaseous and sedimentary cycles with examples.', hi: 'गैसीय और अवसादी चक्रों में उदाहरण सहित अंतर कर सकेंगे।' },
      { en: 'Draw the nitrogen cycle and name the microbe at each step.', hi: 'नाइट्रोजन चक्र बनाकर हर चरण का सूक्ष्मजीव बता सकेंगे।' },
      { en: 'Draw the carbon cycle and show how humans disturb it.', hi: 'कार्बन चक्र बनाकर दिखा सकेंगे कि मनुष्य उसे कैसे बिगाड़ता है।' },
      { en: 'Explain eutrophication as a broken phosphorus/nitrogen cycle.', hi: 'सुपोषण (eutrophication) को बिगड़े फ़ॉस्फ़ोरस/नाइट्रोजन चक्र के रूप में समझा सकेंगे।' }
    ],
    steps: [
      { title: { en: 'The same atoms, again and again', hi: 'वही परमाणु, बार-बार' },
        body: { en: '<p>The carbon in your body may once have been in a dinosaur, in a forest tree or in the air over the ocean. Earth receives energy from the Sun, but almost no new matter from space — so the same atoms must be used again and again. They move from the non-living world (air, water, rocks) into living things and back again. Because these loops pass through life (<b>bio</b>), rocks (<b>geo</b>) and chemical changes (<b>chemical</b>), they are called <b>biogeochemical cycles</b>. Each cycle has a large slow <b>reservoir pool</b> and a smaller fast <b>exchange pool</b>.</p>',
                hi: '<p>आपके शरीर का कार्बन कभी किसी डायनासोर में, किसी वन वृक्ष में या महासागर के ऊपर की हवा में रहा होगा। पृथ्वी को सूर्य से ऊर्जा मिलती है, पर अंतरिक्ष से लगभग कोई नया पदार्थ नहीं — इसलिए वही परमाणु बार-बार उपयोग होते हैं। वे निर्जीव संसार (वायु, जल, चट्टान) से जीवों में जाते हैं और फिर लौटते हैं। ये चक्र जीवन (<b>जैव</b>), चट्टानों (<b>भू</b>) और रासायनिक परिवर्तनों (<b>रासायनिक</b>) से गुज़रते हैं, इसलिए इन्हें <b>जैव-भू-रासायनिक चक्र (biogeochemical cycles)</b> कहते हैं। हर चक्र में एक बड़ा धीमा <b>भंडार कोष (reservoir pool)</b> और एक छोटा तेज़ <b>विनिमय कोष (exchange pool)</b> होता है।</p>' } },
      { title: { en: 'Gaseous and sedimentary cycles', hi: 'गैसीय और अवसादी चक्र' },
        body: { en: '<p>Ask one question: where is the main store? If it is the <b>atmosphere or ocean</b>, the cycle is <b>gaseous</b> — carbon, nitrogen, oxygen. These cycles are fast and global; a CO₂ molecule released in Delhi can be taken up by a tree in Brazil. If the main store is <b>rocks and soil</b>, the cycle is <b>sedimentary</b> — phosphorus and sulphur. These are slow and local, because rocks must weather to release the element. <b>Phosphorus has no gaseous phase</b> at all — a favourite exam point. Sulphur is mainly sedimentary but has a gaseous part (SO₂, H₂S from volcanoes and burning coal).</p>',
                hi: '<p>एक प्रश्न पूछें: मुख्य भंडार कहाँ है? यदि <b>वायुमंडल या महासागर</b> में, तो चक्र <b>गैसीय</b> है — कार्बन, नाइट्रोजन, ऑक्सीजन। ये चक्र तेज़ और वैश्विक हैं; दिल्ली में निकला CO₂ अणु ब्राज़ील का पेड़ ग्रहण कर सकता है। यदि मुख्य भंडार <b>चट्टानें और मिट्टी</b> हैं, तो चक्र <b>अवसादी</b> है — फ़ॉस्फ़ोरस और गंधक। ये धीमे और स्थानीय हैं, क्योंकि तत्व मुक्त होने के लिए चट्टानों का अपक्षय होना ज़रूरी है। <b>फ़ॉस्फ़ोरस की कोई गैसीय अवस्था नहीं</b> — परीक्षा का प्रिय बिंदु। गंधक मुख्यतः अवसादी है पर इसका गैसीय भाग भी है (ज्वालामुखी और कोयला जलाने से SO₂, H₂S)।</p>' } },
      { title: { en: 'Nitrogen: plenty, but locked', hi: 'नाइट्रोजन: भरपूर, पर बंद' },
        body: { en: '<p>Air is about <b>78% nitrogen</b>, yet plants starve for it — like a man dying of thirst on a ship in the sea. Plants cannot use N₂ gas because its two atoms are held by a very strong triple bond. Only some microbes, lightning and fertiliser factories can break it. Follow Diagram 1. <b>(1) Fixation:</b> N₂ → ammonia. <b>Rhizobium</b> lives in root nodules of legumes (pulses) — symbiotic; <b>Azotobacter</b> is free-living and aerobic; <b>Clostridium</b> free-living and anaerobic; blue-green algae such as Anabaena and Nostoc fix nitrogen in rice fields. That is why farmers grow pulses in rotation — they enrich the soil.</p>',
                hi: '<p>वायु में लगभग <b>78% नाइट्रोजन</b> है, फिर भी पौधे इसके लिए तरसते हैं — जैसे समुद्र में जहाज़ पर प्यास से मरता आदमी। पौधे N₂ गैस का उपयोग नहीं कर सकते क्योंकि इसके दो परमाणु बहुत मज़बूत त्रिबंध से जुड़े हैं। केवल कुछ सूक्ष्मजीव, बिजली (तड़ित) और उर्वरक कारखाने इसे तोड़ सकते हैं। आरेख 1 देखें। <b>(1) स्थिरीकरण (Fixation):</b> N₂ → अमोनिया। <b>राइज़ोबियम</b> दलहनी पौधों की जड़-ग्रंथियों में रहता है — सहजीवी; <b>एज़ोटोबैक्टर</b> स्वतंत्र और वायवीय; <b>क्लॉस्ट्रिडियम</b> स्वतंत्र और अवायवीय; नील-हरित शैवाल जैसे एनाबीना और नॉस्टॉक धान के खेतों में नाइट्रोजन स्थिर करते हैं। इसीलिए किसान फ़सल-चक्र में दालें उगाते हैं — वे मिट्टी को उपजाऊ बनाती हैं।</p>' } },
      { title: { en: 'Nitrogen: the rest of the loop', hi: 'नाइट्रोजन: चक्र का शेष भाग' },
        body: { en: '<p><b>(2) Nitrification:</b> soil bacteria turn ammonia into nitrite (<b>Nitrosomonas</b>) and nitrite into nitrate (<b>Nitrobacter</b>) — remember "S before B", "-ite before -ate". <b>(3) Assimilation:</b> plants absorb nitrate and build proteins; animals get nitrogen by eating plants. <b>(4) Ammonification:</b> when plants and animals die or excrete, decomposers turn organic nitrogen back into ammonia. <b>(5) Denitrification:</b> in waterlogged, oxygen-poor soil, <b>Pseudomonas</b> turns nitrate back into N₂ gas, which returns to the air and closes the loop. So the cycle is: air → fixation → nitrification → plants → animals → decay → ammonia, with denitrification sending some back to air.</p>',
                hi: '<p><b>(2) नाइट्रीकरण (Nitrification):</b> मिट्टी के जीवाणु अमोनिया को नाइट्राइट में (<b>नाइट्रोसोमोनास</b>) और नाइट्राइट को नाइट्रेट में (<b>नाइट्रोबैक्टर</b>) बदलते हैं — याद रखें "S पहले, B बाद में", "-इट पहले, -एट बाद में"। <b>(3) स्वांगीकरण (Assimilation):</b> पौधे नाइट्रेट सोखकर प्रोटीन बनाते हैं; जंतु पौधे खाकर नाइट्रोजन पाते हैं। <b>(4) अमोनीकरण (Ammonification):</b> पौधे-जंतु मरते या उत्सर्जन करते हैं तो अपघटक कार्बनिक नाइट्रोजन को फिर अमोनिया में बदलते हैं। <b>(5) विनाइट्रीकरण (Denitrification):</b> जलभराव वाली, ऑक्सीजन-रहित मिट्टी में <b>स्यूडोमोनास</b> नाइट्रेट को फिर N₂ गैस में बदलता है, जो वायु में लौटकर चक्र पूरा करती है।</p>' } },
      { title: { en: 'The carbon cycle', hi: 'कार्बन चक्र' },
        body: { en: '<p>Look at Diagram 2. Plants take CO₂ from the air by <b>photosynthesis</b> and build sugar; animals eat plants. <b>Respiration</b> by all living things and <b>decomposition</b> of dead matter return CO₂ to the air. The <b>ocean</b> dissolves CO₂ and also releases it — it is the largest active store, and marine organisms lock carbon in shells that become <b>limestone</b>. Some dead matter buried long ago became <b>fossil fuels</b> — coal, oil, gas — a store that would normally stay locked for millions of years. Volcanoes add a little CO₂. Humans upset the balance by <b>burning fossil fuels</b> and <b>cutting forests</b>, adding CO₂ faster than plants and oceans can absorb — the root of global warming (topic 5).</p>',
                hi: '<p>आरेख 2 देखें। पौधे <b>प्रकाश-संश्लेषण</b> से वायु से CO₂ लेकर शर्करा बनाते हैं; जंतु पौधे खाते हैं। सभी जीवों का <b>श्वसन</b> और मृत पदार्थ का <b>अपघटन</b> CO₂ को वायु में लौटाते हैं। <b>महासागर</b> CO₂ घोलता भी है और छोड़ता भी — यह सबसे बड़ा सक्रिय भंडार है, और समुद्री जीव कार्बन को कवचों में बाँधते हैं जो <b>चूना-पत्थर</b> बनते हैं। बहुत पहले दबा कुछ मृत पदार्थ <b>जीवाश्म ईंधन</b> — कोयला, तेल, गैस — बन गया, जो सामान्यतः लाखों वर्षों तक बंद रहता। ज्वालामुखी थोड़ी CO₂ जोड़ते हैं। मनुष्य <b>जीवाश्म ईंधन जलाकर</b> और <b>वन काटकर</b> संतुलन बिगाड़ता है, CO₂ को पौधों और महासागरों की सोखने की क्षमता से तेज़ जोड़ता है — यही वैश्विक तापन की जड़ है (विषय 5)।</p>' } },
      { title: { en: 'Phosphorus and eutrophication', hi: 'फ़ॉस्फ़ोरस और सुपोषण' },
        body: { en: '<p>Phosphorus is released only by the <b>weathering of rocks</b>; plants take phosphate from soil, animals from plants, and decomposers return it. Much of it washes into the sea and settles in sediments, returning to land only when sea floor is uplifted — that is why phosphorus is often the limiting nutrient. Now see what happens when we overload a lake with nitrogen and phosphorus from fertilisers, detergents and sewage: algae grow explosively (<b>algal bloom</b>), cover the surface, then die; bacteria decomposing them use up the dissolved oxygen; fish suffocate. This is <b>eutrophication</b> — nutrient cycles pushed out of balance. Indian examples include many urban lakes, such as those around Bengaluru.</p>',
                hi: '<p>फ़ॉस्फ़ोरस केवल <b>चट्टानों के अपक्षय</b> से मुक्त होता है; पौधे मिट्टी से फ़ॉस्फ़ेट लेते हैं, जंतु पौधों से, और अपघटक उसे लौटाते हैं। इसका बड़ा भाग बहकर समुद्र में जाकर अवसादों में बैठ जाता है और केवल समुद्र तल के उत्थान पर ही स्थल पर लौटता है — इसीलिए फ़ॉस्फ़ोरस प्रायः सीमाकारी पोषक होता है। अब देखिए जब हम उर्वरकों, डिटर्जेंट और सीवेज से किसी झील में नाइट्रोजन और फ़ॉस्फ़ोरस भर देते हैं: शैवाल विस्फोटक रूप से बढ़ते हैं (<b>शैवाल प्रस्फुटन, algal bloom</b>), सतह ढक लेते हैं, फिर मरते हैं; उन्हें अपघटित करने वाले जीवाणु घुली ऑक्सीजन खत्म कर देते हैं; मछलियाँ दम घुटने से मरती हैं। यही <b>सुपोषण (eutrophication)</b> है — पोषक चक्र का असंतुलन। भारत में कई शहरी झीलें, जैसे बेंगलुरु के आसपास की, इसके उदाहरण हैं।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Gaseous: <b>C, N, O</b>; sedimentary: <b>P, S</b>; phosphorus has <b>no gaseous phase</b>. Microbe match: <b>Rhizobium — symbiotic fixation (legumes); Azotobacter — free-living aerobic; Clostridium — free-living anaerobic; Nitrosomonas — ammonia → nitrite; Nitrobacter — nitrite → nitrate; Pseudomonas — denitrification</b>. N₂ ≈ 78% of air. Excess N and P → eutrophication → algal bloom → low oxygen. In a long answer, draw the nitrogen cycle as a labelled circle with the microbe written on each arrow, then add one paragraph on human interference (fertilisers, fossil fuels, deforestation).</p>',
                hi: '<p>गैसीय: <b>C, N, O</b>; अवसादी: <b>P, S</b>; फ़ॉस्फ़ोरस की <b>कोई गैसीय अवस्था नहीं</b>। सूक्ष्मजीव सुमेलन: <b>राइज़ोबियम — सहजीवी स्थिरीकरण (दलहन); एज़ोटोबैक्टर — स्वतंत्र वायवीय; क्लॉस्ट्रिडियम — स्वतंत्र अवायवीय; नाइट्रोसोमोनास — अमोनिया → नाइट्राइट; नाइट्रोबैक्टर — नाइट्राइट → नाइट्रेट; स्यूडोमोनास — विनाइट्रीकरण</b>। N₂ ≈ वायु का 78%। अधिक N और P → सुपोषण → शैवाल प्रस्फुटन → कम ऑक्सीजन। लंबे उत्तर में नाइट्रोजन चक्र को नामांकित वृत्त के रूप में बनाएँ, हर तीर पर सूक्ष्मजीव लिखें, फिर मानव हस्तक्षेप (उर्वरक, जीवाश्म ईंधन, वनोन्मूलन) पर एक अनुच्छेद जोड़ें।</p>' } }
    ],
    diagrams: [
      { title: { en: 'The nitrogen cycle', hi: 'नाइट्रोजन चक्र' },
        svg: `<svg class="dg" viewBox="0 0 400 350" xmlns="http://www.w3.org/2000/svg">
<rect class="f1 ln" x="120" y="12" width="160" height="34" rx="8"/><text class="tb" x="200" y="34" text-anchor="middle">N₂ in air (~78%)</text>
<rect class="f2 ln" x="282" y="126" width="110" height="34" rx="8"/><text class="tb" x="337" y="141" text-anchor="middle">Plants → animals</text><text class="ts" x="337" y="154" text-anchor="middle">(proteins)</text>
<rect class="f8 ln" x="8" y="230" width="104" height="34" rx="8"/><text class="tb" x="60" y="251" text-anchor="middle">Ammonia NH₄⁺</text>
<rect class="f3 ln" x="148" y="300" width="104" height="34" rx="8"/><text class="tb" x="200" y="321" text-anchor="middle">Nitrite NO₂⁻</text>
<rect class="f4 ln" x="288" y="230" width="104" height="34" rx="8"/><text class="tb" x="340" y="251" text-anchor="middle">Nitrate NO₃⁻</text>
<path class="ln" d="M130 46 C80 90 60 160 60 226" marker-end="url(#arr)"/>
<text class="tb" x="112" y="76">1 Fixation</text><text class="ts" x="112" y="90">Rhizobium (legumes),</text><text class="ts" x="112" y="102">Azotobacter, Clostridium,</text><text class="ts" x="112" y="114">blue-green algae, lightning</text>
<path class="ln" d="M80 266 L150 306" marker-end="url(#arr)"/><text class="ts" x="30" y="296">2 Nitrosomonas</text>
<path class="ln" d="M252 306 L318 266" marker-end="url(#arr)"/><text class="ts" x="270" y="300">Nitrobacter</text>
<path class="ln" d="M340 228 L340 162" marker-end="url(#arr)"/><text class="ts" x="334" y="200" text-anchor="end">3 Assimilation</text>
<path class="ln" d="M282 150 C200 160 130 190 92 228" marker-end="url(#arr)"/><text class="tb" x="150" y="226">4 Ammonification</text><text class="ts" x="150" y="240">decomposers act on</text><text class="ts" x="150" y="252">dead matter, wastes</text>
<path class="cool" d="M376 228 C392 150 360 60 282 32" marker-end="url(#arr)"/><text class="tb" x="252" y="100">5 Denitrification</text><text class="ts" x="252" y="114">Pseudomonas</text>
</svg>`,
        caption: { en: '1 Fixation turns N₂ into ammonia; 2 nitrification turns ammonia into nitrite (Nitrosomonas) and nitrate (Nitrobacter); 3 plants assimilate nitrate; 4 decomposers return dead organic nitrogen as ammonia; 5 Pseudomonas returns nitrate to the air as N₂.', hi: '1 स्थिरीकरण (Fixation): N₂ → अमोनिया (राइज़ोबियम, एज़ोटोबैक्टर, क्लॉस्ट्रिडियम, नील-हरित शैवाल, तड़ित); 2 नाइट्रीकरण: अमोनिया → नाइट्राइट (नाइट्रोसोमोनास) → नाइट्रेट (नाइट्रोबैक्टर); 3 स्वांगीकरण (Assimilation): पौधे नाइट्रेट लेते हैं; 4 अमोनीकरण (Ammonification): अपघटक मृत पदार्थ से अमोनिया लौटाते हैं; 5 विनाइट्रीकरण (Denitrification): स्यूडोमोनास नाइट्रेट को N₂ बनाकर वायु में लौटाता है।' } },
      { title: { en: 'The carbon cycle', hi: 'कार्बन चक्र' },
        svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<rect class="f1 ln" x="110" y="12" width="180" height="34" rx="8"/><text class="tb" x="200" y="34" text-anchor="middle">CO₂ in atmosphere</text>
<rect class="f2 ln" x="8" y="120" width="90" height="34" rx="8"/><text class="tb" x="53" y="141" text-anchor="middle">Plants</text>
<rect class="f3 ln" x="140" y="120" width="90" height="34" rx="8"/><text class="tb" x="185" y="141" text-anchor="middle">Animals</text>
<rect class="f7 ln" x="292" y="120" width="100" height="34" rx="8"/><text class="tb" x="342" y="141" text-anchor="middle">Ocean</text>
<rect class="f8 ln" x="8" y="236" width="150" height="34" rx="8"/><text class="tb" x="83" y="257" text-anchor="middle">Fossil fuels</text>
<rect class="f6 ln" x="240" y="236" width="152" height="34" rx="8"/><text class="tb" x="316" y="257" text-anchor="middle">Limestone, sediments</text>
<path class="ln" d="M120 40 L60 116" marker-end="url(#arr)"/><text class="ts" x="100" y="84">Photosynthesis</text>
<path class="ln" d="M100 137 L136 137" marker-end="url(#arr)"/><text class="ts" x="102" y="128">eaten</text>
<path class="hot" d="M185 116 L185 50" marker-end="url(#arr)"/><text class="ts" x="190" y="90">Respiration,</text><text class="ts" x="190" y="102">decay</text>
<path class="ln" d="M282 40 L330 116" marker-end="url(#arr)"/><path class="ln" d="M345 116 L297 46" marker-end="url(#arr)"/><text class="ts" x="320" y="70">Exchange</text>
<path class="ln2" d="M53 156 L70 232" marker-end="url(#arr)"/><text class="ts" x="76" y="196">Burial over</text><text class="ts" x="76" y="208">millions of yrs</text>
<path class="hot" d="M150 234 C240 210 255 120 240 50" marker-end="url(#arr)"/><text class="tb" x="250" y="196">Burning</text><text class="ts" x="250" y="210">(human)</text>
<path class="ln2" d="M342 156 L330 232" marker-end="url(#arr)"/><text class="ts" x="346" y="200">Shells</text>
</svg>`,
        caption: { en: 'Photosynthesis removes CO₂; respiration and decay return it; the ocean exchanges CO₂ with the air and stores carbon in shells and limestone. Fossil fuels are a long-term store; burning them (red) and deforestation add CO₂ faster than it can be absorbed.', hi: 'प्रकाश-संश्लेषण (Photosynthesis) CO₂ हटाता है; श्वसन और अपघटन (Respiration, decay) उसे लौटाते हैं; महासागर (Ocean) वायु से CO₂ का विनिमय (Exchange) करता है और कार्बन को कवचों व चूना-पत्थर (Limestone) में रखता है। जीवाश्म ईंधन (Fossil fuels) दीर्घकालिक भंडार हैं; उन्हें जलाना (Burning, लाल) और वन काटना CO₂ को सोखने की गति से तेज़ जोड़ते हैं।' } }
    ],
    mistakes: [
      { en: 'Swapping Nitrosomonas and Nitrobacter: Nitrosomonas makes nitrite, Nitrobacter makes nitrate.', hi: 'नाइट्रोसोमोनास और नाइट्रोबैक्टर को उलटना: नाइट्रोसोमोनास नाइट्राइट बनाता है, नाइट्रोबैक्टर नाइट्रेट।' },
      { en: 'Calling Rhizobium free-living. It is symbiotic in legume root nodules; Azotobacter and Clostridium are free-living.', hi: 'राइज़ोबियम को स्वतंत्र कहना। यह दलहनी जड़-ग्रंथियों में सहजीवी है; एज़ोटोबैक्टर और क्लॉस्ट्रिडियम स्वतंत्र हैं।' },
      { en: 'Putting phosphorus among gaseous cycles. It has no gaseous phase.', hi: 'फ़ॉस्फ़ोरस को गैसीय चक्रों में रखना। इसकी कोई गैसीय अवस्था नहीं।' }
    ],
    check: [
      { q: { en: 'Which bacterium carries out denitrification?', hi: 'विनाइट्रीकरण कौन-सा जीवाणु करता है?' }, a: { en: 'Pseudomonas.', hi: 'स्यूडोमोनास।' } },
      { q: { en: 'Why do farmers grow pulses in rotation?', hi: 'किसान फ़सल-चक्र में दालें क्यों उगाते हैं?' }, a: { en: 'Rhizobium in their root nodules fixes atmospheric nitrogen and enriches the soil.', hi: 'उनकी जड़-ग्रंथियों का राइज़ोबियम वायुमंडलीय नाइट्रोजन स्थिर कर मिट्टी को उपजाऊ बनाता है।' } },
      { q: { en: 'Name two sedimentary cycles.', hi: 'दो अवसादी चक्रों के नाम बताइए।' }, a: { en: 'Phosphorus and sulphur.', hi: 'फ़ॉस्फ़ोरस और गंधक।' } },
      { q: { en: 'Why does eutrophication kill fish?', hi: 'सुपोषण से मछलियाँ क्यों मरती हैं?' }, a: { en: 'Decomposition of dead algae uses up dissolved oxygen.', hi: 'मृत शैवाल के अपघटन में घुली ऑक्सीजन खत्म हो जाती है।' } }
    ]
  },

  'g4-t3': {
    level: 2,
    minutes: 35,
    before: { en: 'Recall the world climate belts (equatorial, tropical wet-dry, desert, temperate, cold) — biomes follow them closely.', hi: 'विश्व की जलवायु पेटियाँ (विषुवतीय, उष्ण आर्द्र-शुष्क, मरुस्थल, शीतोष्ण, शीत) याद करें — बायोम इन्हीं के साथ चलते हैं।' },
    goals: [
      { en: 'Explain how temperature and rainfall decide the major biomes, with a biome chart.', hi: 'बायोम चार्ट के साथ समझा सकेंगे कि तापमान और वर्षा मुख्य बायोम कैसे तय करते हैं।' },
      { en: 'Define biodiversity at three levels and alpha, beta, gamma diversity.', hi: 'जैव विविधता के तीन स्तर और अल्फ़ा, बीटा, गामा विविधता परिभाषित कर सकेंगे।' },
      { en: 'State the hotspot criteria and name India’s four hotspots.', hi: 'हॉटस्पॉट के मानदंड बताकर भारत के चार हॉटस्पॉट के नाम दे सकेंगे।' },
      { en: 'Distinguish in-situ and ex-situ conservation and draw biosphere reserve zones.', hi: 'स्व-स्थाने और पर-स्थाने संरक्षण में अंतर कर जीवमंडल आरक्षित क्षेत्र के क्षेत्र बना सकेंगे।' }
    ],
    steps: [
      { title: { en: 'Why a train journey changes the scenery', hi: 'रेल यात्रा में दृश्य क्यों बदलते हैं' },
        body: { en: '<p>Travel by train from Kerala to Rajasthan and to the Himalaya: dense evergreen forest gives way to dry deciduous trees, then to thorny scrub and sand, and in the mountains to pine and then grassy alpine meadows. Each of these is a natural community shaped by climate. On a world scale such a very large region with similar climate, vegetation and animal life is a <b>biome</b>. Biomes are decided mainly by two numbers — <b>temperature</b> (how much energy) and <b>precipitation</b> (how much water). Soil and fire matter too, but climate sets the frame.</p>',
                hi: '<p>केरल से राजस्थान और हिमालय तक रेल से यात्रा करें: घने सदाबहार वन शुष्क पर्णपाती वृक्षों में बदलते हैं, फिर कँटीली झाड़ियों और रेत में, और पहाड़ों पर चीड़ और फिर घास वाले अल्पाइन चरागाहों में। हर एक जलवायु से बना प्राकृतिक समुदाय है। विश्व स्तर पर समान जलवायु, वनस्पति और जीव-जंतुओं वाला ऐसा बहुत बड़ा क्षेत्र <b>बायोम (biome)</b> कहलाता है। बायोम मुख्यतः दो संख्याओं से तय होते हैं — <b>तापमान</b> (कितनी ऊर्जा) और <b>वर्षण</b> (कितना पानी)। मिट्टी और आग भी मायने रखते हैं, पर ढाँचा जलवायु बनाती है।</p>' } },
      { title: { en: 'Reading the biome chart', hi: 'बायोम चार्ट पढ़ना' },
        body: { en: '<p>Look at Diagram 1: temperature runs left to right, rainfall bottom to top. <b>Hot and wet</b> → tropical rainforest, with the highest species richness on land (Amazon, Congo, Western Ghats evergreen belts). <b>Hot with a long dry season</b> → savanna, grass with scattered trees. <b>Hot and dry</b> → hot desert. <b>Mild and moist</b> → temperate deciduous forest. <b>Mild and semi-dry</b> → temperate grassland, with regional names: <b>Prairies</b> (North America), <b>Steppes</b> (Eurasia), <b>Pampas</b> (Argentina), <b>Veld</b> (South Africa), <b>Downs</b> (Australia). <b>Cold with moderate moisture</b> → taiga, the boreal coniferous forest and the <b>largest forest biome by area</b>. <b>Very cold and dry</b> → tundra.</p>',
                hi: '<p>आरेख 1 देखें: तापमान बाएँ से दाएँ, वर्षा नीचे से ऊपर। <b>गर्म और आर्द्र</b> → उष्ण कटिबंधीय वर्षावन, स्थल पर प्रजातियों की सर्वाधिक संख्या (अमेज़न, कांगो, पश्चिमी घाट के सदाबहार भाग)। <b>गर्म, लंबी शुष्क ऋतु सहित</b> → सवाना, बिखरे पेड़ों वाली घास। <b>गर्म और शुष्क</b> → उष्ण मरुस्थल। <b>सौम्य और नम</b> → शीतोष्ण पर्णपाती वन। <b>सौम्य और अर्ध-शुष्क</b> → शीतोष्ण घासभूमि, क्षेत्रीय नामों सहित: <b>प्रेयरी</b> (उत्तरी अमेरिका), <b>स्टेपी</b> (यूरेशिया), <b>पम्पास</b> (अर्जेंटीना), <b>वेल्ड</b> (दक्षिण अफ्रीका), <b>डाउन्स</b> (ऑस्ट्रेलिया)। <b>ठंडा, मध्यम नमी</b> → टैगा, उत्तरी शंकुधारी वन, <b>क्षेत्रफल में सबसे बड़ा वन बायोम</b>। <b>बहुत ठंडा और शुष्क</b> → टुंड्रा।</p>' } },
      { title: { en: 'What biodiversity means', hi: 'जैव विविधता का अर्थ' },
        body: { en: '<p><b>Biodiversity</b> is the variety of life, counted at three levels. <b>Genetic diversity</b> — variation within one species (India’s many rice varieties). <b>Species diversity</b> — the number and evenness of species in an area. <b>Ecosystem diversity</b> — the variety of habitats (forests, wetlands, deserts, reefs). The term was coined by <b>Walter G. Rosen (1985)</b> and popularised by <b>E.O. Wilson</b>. <b>R.H. Whittaker</b> gave three spatial measures: <b>alpha</b> diversity within one habitat, <b>beta</b> diversity as the change in species between habitats, and <b>gamma</b> diversity for a whole region. India, with about 2.4% of the world’s land, is one of the <b>17 megadiverse countries</b>.</p>',
                hi: '<p><b>जैव विविधता</b> जीवन की विविधता है, जिसे तीन स्तरों पर गिना जाता है। <b>आनुवंशिक विविधता</b> — एक प्रजाति के भीतर भिन्नता (भारत की धान की अनेक किस्में)। <b>प्रजाति विविधता</b> — किसी क्षेत्र में प्रजातियों की संख्या और समानता। <b>पारितंत्र विविधता</b> — आवासों की विविधता (वन, आर्द्रभूमि, मरुस्थल, भित्तियाँ)। यह शब्द <b>वाल्टर जी. रोज़ेन (1985)</b> ने दिया और <b>ई.ओ. विल्सन</b> ने लोकप्रिय बनाया। <b>आर.एच. व्हिटेकर</b> ने तीन स्थानिक माप दिए: एक आवास के भीतर <b>अल्फ़ा</b>, आवासों के बीच प्रजातियों का परिवर्तन <b>बीटा</b>, और पूरे क्षेत्र की <b>गामा</b> विविधता। विश्व के लगभग 2.4% स्थल वाला भारत <b>17 अति-विविध (megadiverse) देशों</b> में से एक है।</p>' } },
      { title: { en: 'Hotspots: rich and in danger', hi: 'हॉटस्पॉट: समृद्ध और संकट में' },
        body: { en: '<p>Money for conservation is limited, so where should it go first? <b>Norman Myers (1988)</b> answered: to places that are both very rich in unique species and badly threatened — <b>biodiversity hotspots</b>. Conservation International’s two criteria (Diagram 2) must both be met: at least <b>1,500 endemic vascular plant species</b> (found nowhere else) and at least <b>70% of the original habitat lost</b>. There are <b>36</b> hotspots in the world. India shares <b>four</b>: the <b>Himalaya</b>, <b>Indo-Burma</b> (north-east), <b>Western Ghats and Sri Lanka</b>, and <b>Sundaland</b> (through the Nicobar Islands). Note the trap: richness alone is not enough — the threat condition is essential.</p>',
                hi: '<p>संरक्षण के लिए धन सीमित है, तो पहले कहाँ लगाएँ? <b>नॉर्मन मायर्स (1988)</b> ने उत्तर दिया: उन स्थानों पर जो अनोखी प्रजातियों में बहुत समृद्ध भी हैं और गंभीर संकट में भी — <b>जैव विविधता हॉटस्पॉट</b>। कंज़र्वेशन इंटरनेशनल के दोनों मानदंड (आरेख 2) पूरे होने चाहिए: कम से कम <b>1,500 स्थानिक (endemic) संवहनी पादप प्रजातियाँ</b> (जो और कहीं न मिलें) और मूल आवास का कम से कम <b>70% नष्ट</b>। विश्व में <b>36</b> हॉटस्पॉट हैं। भारत में <b>चार</b>: <b>हिमालय</b>, <b>इंडो-बर्मा</b> (उत्तर-पूर्व), <b>पश्चिमी घाट और श्रीलंका</b>, और <b>सुंडालैंड</b> (निकोबार द्वीपों से)। जाल पर ध्यान दें: केवल समृद्धि पर्याप्त नहीं — संकट की शर्त आवश्यक है।</p>' } },
      { title: { en: 'Saving species: in-situ and ex-situ', hi: 'प्रजातियों का बचाव: स्व-स्थाने और पर-स्थाने' },
        body: { en: '<p>We can protect a species <b>in its natural home</b> — <b>in-situ</b> conservation: national parks, wildlife sanctuaries, biosphere reserves, sacred groves. Or <b>outside</b> its home — <b>ex-situ</b>: zoos, botanical gardens, seed banks, gene banks, captive breeding. In-situ saves the whole ecosystem and is preferred; ex-situ is a back-up for species on the edge. UNESCO’s <b>Man and Biosphere (MAB)</b> programme began in <b>1971</b>. A biosphere reserve has three zones (Diagram 3): an untouched <b>core</b>, a <b>buffer</b> for research and limited use, and a <b>transition</b> zone where people live and use resources sustainably. <b>Nilgiri (1986)</b> was India’s first biosphere reserve.</p>',
                hi: '<p>हम किसी प्रजाति को <b>उसके प्राकृतिक घर में</b> बचा सकते हैं — <b>स्व-स्थाने (in-situ)</b> संरक्षण: राष्ट्रीय उद्यान, वन्यजीव अभयारण्य, जीवमंडल आरक्षित क्षेत्र, पवित्र उपवन। या घर से <b>बाहर</b> — <b>पर-स्थाने (ex-situ)</b>: चिड़ियाघर, वनस्पति उद्यान, बीज बैंक, जीन बैंक, बंदी प्रजनन। स्व-स्थाने पूरे पारितंत्र को बचाता है और बेहतर है; पर-स्थाने संकटग्रस्त प्रजातियों का सहारा है। यूनेस्को का <b>मानव और जीवमंडल (MAB)</b> कार्यक्रम <b>1971</b> में शुरू हुआ। जीवमंडल आरक्षित क्षेत्र में तीन क्षेत्र होते हैं (आरेख 3): अछूता <b>केंद्रीय (core)</b>, शोध और सीमित उपयोग के लिए <b>मध्यवर्ती (buffer)</b>, और <b>संक्रमण (transition)</b> क्षेत्र जहाँ लोग रहते और संसाधनों का संधारणीय उपयोग करते हैं। <b>नीलगिरि (1986)</b> भारत का पहला जीवमंडल आरक्षित क्षेत्र था।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Names: <b>Rosen 1985 — biodiversity; Myers 1988 — hotspots; Whittaker — alpha, beta, gamma</b>. Numbers: <b>36 hotspots; India 4; 1,500 endemic plants + 70% habitat lost</b>. Grasslands: Prairies–N. America, Steppes–Eurasia, Pampas–Argentina, Veld–South Africa, Downs–Australia. Taiga = largest forest biome; rainforest = most species on land. Zoos, seed banks = ex-situ; national parks, biosphere reserves = in-situ. For a long answer on "hotspots of India", draw the criteria diagram, then write a short paragraph on each of the four with typical endemic species and threats.</p>',
                hi: '<p>नाम: <b>रोज़ेन 1985 — जैव विविधता; मायर्स 1988 — हॉटस्पॉट; व्हिटेकर — अल्फ़ा, बीटा, गामा</b>। संख्याएँ: <b>36 हॉटस्पॉट; भारत में 4; 1,500 स्थानिक पादप + 70% आवास नष्ट</b>। घासभूमियाँ: प्रेयरी–उत्तरी अमेरिका, स्टेपी–यूरेशिया, पम्पास–अर्जेंटीना, वेल्ड–दक्षिण अफ्रीका, डाउन्स–ऑस्ट्रेलिया। टैगा = सबसे बड़ा वन बायोम; वर्षावन = स्थल पर सर्वाधिक प्रजातियाँ। चिड़ियाघर, बीज बैंक = पर-स्थाने; राष्ट्रीय उद्यान, जीवमंडल आरक्षित क्षेत्र = स्व-स्थाने। "भारत के हॉटस्पॉट" पर लंबे उत्तर में मानदंड आरेख बनाएँ, फिर चारों पर स्थानिक प्रजातियों और खतरों सहित छोटा अनुच्छेद लिखें।</p>' } }
    ],
    diagrams: [
      { title: { en: 'Biomes by temperature and rainfall', hi: 'तापमान और वर्षा के अनुसार बायोम' },
        svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="50" y1="262" x2="388" y2="262" marker-end="url(#arr)"/><line class="ln" x1="50" y1="262" x2="50" y2="18" marker-end="url(#arr)"/>
<text class="tb" x="220" y="282" text-anchor="middle">Mean annual temperature: cold → hot</text>
<text class="tb" x="8" y="14">Rainfall ↑</text>
<rect class="f6 ln" x="58" y="222" width="70" height="34" rx="8"/><text class="t" x="93" y="243" text-anchor="middle">Tundra</text>
<rect class="f2 ln" x="66" y="150" width="88" height="62" rx="8"/><text class="tb" x="110" y="178" text-anchor="middle">Taiga</text><text class="ts" x="110" y="192" text-anchor="middle">(boreal conifer)</text>
<rect class="f3 ln" x="160" y="208" width="96" height="48" rx="8"/><text class="t" x="208" y="228" text-anchor="middle">Temperate</text><text class="t" x="208" y="243" text-anchor="middle">grassland</text>
<rect class="f2 ln" x="166" y="122" width="96" height="74" rx="8"/><text class="t" x="214" y="152" text-anchor="middle">Temperate</text><text class="t" x="214" y="167" text-anchor="middle">deciduous</text><text class="t" x="214" y="182" text-anchor="middle">forest</text>
<rect class="f4 ln" x="280" y="216" width="100" height="40" rx="8"/><text class="t" x="330" y="241" text-anchor="middle">Hot desert</text>
<rect class="f3 ln" x="280" y="150" width="100" height="58" rx="8"/><text class="t" x="330" y="183" text-anchor="middle">Savanna</text>
<rect class="F2" x="276" y="28" width="108" height="112" rx="8"/><text class="tw" x="330" y="78" text-anchor="middle">Tropical</text><text class="tw" x="330" y="96" text-anchor="middle">rainforest</text>
</svg>`,
        caption: { en: 'A simplified Whittaker-type chart: biomes move from tundra (cold, dry) to tropical rainforest (hot, wet). Temperate grasslands and hot deserts occupy the drier end of their temperature belts. Boundaries are schematic.', hi: 'व्हिटेकर-प्रकार का सरल चार्ट: Tundra = टुंड्रा (ठंडा, शुष्क) से Tropical rainforest = उष्ण वर्षावन (गर्म, आर्द्र) तक। Taiga = टैगा (उत्तरी शंकुधारी वन), Temperate grassland = शीतोष्ण घासभूमि, Temperate deciduous forest = शीतोष्ण पर्णपाती वन, Savanna = सवाना, Hot desert = उष्ण मरुस्थल। सीमाएँ योजनात्मक हैं।' } },
      { title: { en: 'Biodiversity hotspot: criteria and India', hi: 'जैव विविधता हॉटस्पॉट: मानदंड और भारत' },
        svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<rect class="f2 ln" x="12" y="14" width="168" height="54" rx="8"/><text class="tb" x="96" y="36" text-anchor="middle">≥ 1,500 endemic</text><text class="tb" x="96" y="52" text-anchor="middle">vascular plants</text>
<rect class="f4 ln" x="220" y="14" width="168" height="54" rx="8"/><text class="tb" x="304" y="36" text-anchor="middle">≥ 70% original</text><text class="tb" x="304" y="52" text-anchor="middle">habitat lost</text>
<text class="tt" x="200" y="46" text-anchor="middle">+</text>
<path class="ln" d="M96 70 L180 104" marker-end="url(#arr)"/><path class="ln" d="M304 70 L220 104" marker-end="url(#arr)"/>
<rect class="F1" x="110" y="106" width="180" height="48" rx="10"/><text class="tw" x="200" y="126" text-anchor="middle">HOTSPOT</text><text class="tw" x="200" y="144" text-anchor="middle">Myers 1988 · 36 in world</text>
<path class="ln" d="M200 156 L200 180"/><path class="ln2" d="M52 180 L348 180"/>
<path class="ln" d="M52 180 L52 194" marker-end="url(#arr)"/><path class="ln" d="M150 180 L150 194" marker-end="url(#arr)"/><path class="ln" d="M250 180 L250 194" marker-end="url(#arr)"/><path class="ln" d="M348 180 L348 194" marker-end="url(#arr)"/>
<rect class="f3 ln" x="10" y="198" width="86" height="46" rx="6"/><text class="t" x="53" y="225" text-anchor="middle">Himalaya</text>
<rect class="f3 ln" x="104" y="198" width="92" height="46" rx="6"/><text class="t" x="150" y="218" text-anchor="middle">Indo-Burma</text><text class="ts" x="150" y="233" text-anchor="middle">(North-East)</text>
<rect class="f3 ln" x="204" y="198" width="92" height="46" rx="6"/><text class="t" x="250" y="218" text-anchor="middle">Western Ghats</text><text class="ts" x="250" y="233" text-anchor="middle">&amp; Sri Lanka</text>
<rect class="f3 ln" x="304" y="198" width="88" height="46" rx="6"/><text class="t" x="348" y="218" text-anchor="middle">Sundaland</text><text class="ts" x="348" y="233" text-anchor="middle">(Nicobar Is.)</text>
<text class="ts" x="200" y="262" text-anchor="middle">India’s four hotspots (fully or partly)</text>
</svg>`,
        caption: { en: 'Both conditions must be met — high endemism and severe habitat loss. India shares four of the 36 global hotspots.', hi: 'दोनों शर्तें पूरी होनी चाहिए — ≥1,500 स्थानिक संवहनी पादप (endemic vascular plants) और ≥70% मूल आवास नष्ट (habitat lost)। भारत में विश्व के 36 में से चार हॉटस्पॉट: हिमालय, इंडो-बर्मा (उत्तर-पूर्व), पश्चिमी घाट और श्रीलंका, सुंडालैंड (निकोबार द्वीप)।' } },
      { title: { en: 'Zones of a biosphere reserve', hi: 'जीवमंडल आरक्षित क्षेत्र के क्षेत्र' },
        svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<ellipse class="f3 ln" cx="130" cy="120" rx="118" ry="100"/>
<ellipse class="f2 ln" cx="130" cy="120" rx="78" ry="66"/>
<ellipse class="F2" cx="130" cy="120" rx="38" ry="32"/>
<text class="tw" x="130" y="124" text-anchor="middle">Core</text>
<text class="t" x="130" y="76" text-anchor="middle">Buffer</text>
<text class="t" x="130" y="40" text-anchor="middle">Transition</text>
<line class="ln2" x1="160" y1="120" x2="262" y2="70"/><line class="ln2" x1="200" y1="130" x2="262" y2="130"/><line class="ln2" x1="236" y1="170" x2="262" y2="190"/>
<text class="tb" x="266" y="66">Core: strictly</text><text class="ts" x="266" y="80">protected, no human use</text>
<text class="tb" x="266" y="126">Buffer: research,</text><text class="ts" x="266" y="140">education, limited use</text>
<text class="tb" x="266" y="186">Transition: villages,</text><text class="ts" x="266" y="200">sustainable use</text>
</svg>`,
        caption: { en: 'UNESCO MAB model: an inner core left undisturbed, a buffer for research and controlled activity, and an outer transition zone where local people live and use resources sustainably.', hi: 'यूनेस्को MAB मॉडल: Core = केंद्रीय क्षेत्र (पूर्ण संरक्षित, कोई मानव उपयोग नहीं); Buffer = मध्यवर्ती क्षेत्र (शोध, शिक्षा, सीमित उपयोग); Transition = संक्रमण क्षेत्र (गाँव, संधारणीय उपयोग)।' } }
    ],
    mistakes: [
      { en: 'Thinking high species richness alone makes a hotspot. The 70% habitat-loss condition is also required.', hi: 'यह मानना कि केवल अधिक प्रजातियाँ हॉटस्पॉट बनाती हैं। 70% आवास-हानि की शर्त भी आवश्यक है।' },
      { en: 'Mixing grassland names: Pampas is Argentina, Veld is South Africa, Downs is Australia.', hi: 'घासभूमि के नामों में भ्रम: पम्पास अर्जेंटीना, वेल्ड दक्षिण अफ्रीका, डाउन्स ऑस्ट्रेलिया।' },
      { en: 'Calling a biosphere reserve ex-situ. It is in-situ; seed banks and zoos are ex-situ.', hi: 'जीवमंडल आरक्षित क्षेत्र को पर-स्थाने कहना। यह स्व-स्थाने है; बीज बैंक और चिड़ियाघर पर-स्थाने हैं।' }
    ],
    check: [
      { q: { en: 'Which biome is the largest forest biome by area?', hi: 'क्षेत्रफल में सबसे बड़ा वन बायोम कौन-सा है?' }, a: { en: 'Taiga (boreal coniferous forest).', hi: 'टैगा (उत्तरी शंकुधारी वन)।' } },
      { q: { en: 'What is beta diversity?', hi: 'बीटा विविधता क्या है?' }, a: { en: 'The change in species composition between habitats.', hi: 'आवासों के बीच प्रजाति संरचना में परिवर्तन।' } },
      { q: { en: 'Name India’s four hotspots.', hi: 'भारत के चार हॉटस्पॉट बताइए।' }, a: { en: 'Himalaya, Indo-Burma, Western Ghats & Sri Lanka, Sundaland.', hi: 'हिमालय, इंडो-बर्मा, पश्चिमी घाट और श्रीलंका, सुंडालैंड।' } },
      { q: { en: 'Which zone of a biosphere reserve allows human settlements?', hi: 'जीवमंडल आरक्षित क्षेत्र के किस क्षेत्र में मानव बस्तियाँ होती हैं?' }, a: { en: 'The transition zone.', hi: 'संक्रमण क्षेत्र।' } }
    ]
  },

  'g4-t4': {
    level: 2,
    minutes: 30,
    before: { en: 'Recall the causes of earthquakes, cyclones and floods from earlier units; here the focus is on people and management.', hi: 'पिछली इकाइयों से भूकंप, चक्रवात और बाढ़ के कारण याद करें; यहाँ ध्यान लोगों और प्रबंधन पर है।' },
    goals: [
      { en: 'Distinguish hazard, vulnerability, risk and disaster.', hi: 'संकट, सुभेद्यता, जोखिम और आपदा में अंतर कर सकेंगे।' },
      { en: 'Draw and explain the disaster management cycle.', hi: 'आपदा प्रबंधन चक्र बनाकर समझा सकेंगे।' },
      { en: 'Arrange the global frameworks in order and describe India’s institutions.', hi: 'वैश्विक ढाँचों को क्रम में रखकर भारत की संस्थाओं का वर्णन कर सकेंगे।' },
      { en: 'Classify hazards and give Indian examples.', hi: 'संकटों का वर्गीकरण कर भारतीय उदाहरण दे सकेंगे।' }
    ],
    steps: [
      { title: { en: 'Same storm, different stories', hi: 'वही तूफ़ान, अलग कहानियाँ' },
        body: { en: '<p>A strong cyclone over an empty sea harms no one. The same cyclone hitting a crowded coast of mud houses with no warning can kill thousands; hitting a coast with shelters, early warning and practised evacuation, it may kill very few. Odisha learned this: after the 1999 super cyclone, its preparedness grew so much that later severe cyclones caused far fewer deaths. So a disaster is not just nature — it depends on people. A <b>hazard</b> is a possible threat; a <b>disaster</b> happens when a hazard strikes people and causes losses that the community <b>cannot cope with on its own</b>.</p>',
                hi: '<p>खाली समुद्र पर तेज़ चक्रवात किसी को नुकसान नहीं पहुँचाता। वही चक्रवात बिना चेतावनी के कच्चे घरों वाले भीड़-भरे तट पर हज़ारों जानें ले सकता है; आश्रय-स्थलों, पूर्व चेतावनी और अभ्यास किए गए निकासी वाले तट पर बहुत कम। ओडिशा ने यही सीखा: 1999 के महाचक्रवात के बाद उसकी तैयारी इतनी बढ़ी कि बाद के प्रचंड चक्रवातों में बहुत कम मौतें हुईं। अतः आपदा केवल प्रकृति नहीं — यह लोगों पर निर्भर है। <b>संकट (hazard)</b> एक संभावित ख़तरा है; <b>आपदा (disaster)</b> तब होती है जब संकट लोगों पर पड़े और ऐसी हानि करे जिसे समुदाय <b>अपने बल पर न सँभाल सके</b>।</p>' } },
      { title: { en: 'Risk = Hazard × Vulnerability', hi: 'जोखिम = संकट × सुभेद्यता' },
        body: { en: '<p>Look at Diagram 2. <b>Vulnerability</b> is how easily people and property can be harmed — weak houses, poverty, illiteracy, living on floodplains, no warning system. <b>Risk</b> arises only where a hazard and vulnerable people overlap: <b>Risk = Hazard × Vulnerability</b>. If either is zero, risk is zero. <b>Capacity</b> — resources, skills, organisation — reduces risk. This formula is the heart of modern disaster thinking: we cannot stop an earthquake, but we can reduce vulnerability with earthquake-resistant buildings, land-use zoning and training. That shift — from relief after the event to <b>risk reduction</b> before it — is what the global frameworks are about.</p>',
                hi: '<p>आरेख 2 देखें। <b>सुभेद्यता (vulnerability)</b> यह है कि लोग और संपत्ति कितनी आसानी से हानि उठा सकते हैं — कमज़ोर घर, ग़रीबी, निरक्षरता, बाढ़ के मैदान पर बसावट, चेतावनी तंत्र का अभाव। <b>जोखिम (risk)</b> केवल वहीं होता है जहाँ संकट और सुभेद्य लोग मिलते हैं: <b>जोखिम = संकट × सुभेद्यता</b>। यदि कोई भी शून्य हो तो जोखिम शून्य। <b>क्षमता (capacity)</b> — संसाधन, कौशल, संगठन — जोखिम घटाती है। यह सूत्र आधुनिक आपदा-चिंतन का केंद्र है: हम भूकंप रोक नहीं सकते, पर भूकंपरोधी भवनों, भूमि-उपयोग क्षेत्रीकरण और प्रशिक्षण से सुभेद्यता घटा सकते हैं। घटना के बाद राहत से हटकर घटना से पहले <b>जोखिम न्यूनीकरण</b> की ओर बदलाव ही वैश्विक ढाँचों का विषय है।</p>' } },
      { title: { en: 'Kinds of hazards', hi: 'संकटों के प्रकार' },
        body: { en: '<p>Hazards are grouped by origin. <b>Natural:</b> geophysical (earthquake, volcano, tsunami, landslide), hydro-meteorological (cyclone, flood, drought, cloudburst, heat wave, cold wave), biological (epidemics, locust attacks). <b>Human-made:</b> industrial accidents, nuclear leaks, fires, wars, and many hazards made worse by human action (floods from deforestation and blocked drainage). Cyclones have regional names: <b>hurricanes</b> in the Atlantic, <b>typhoons</b> in the north-west Pacific, and the old Australian name <b>willy-willy</b>. India is exposed to almost all of them: a large part of its land is earthquake-prone and its long coastlines face cyclones.</p>',
                hi: '<p>संकटों को उत्पत्ति के अनुसार बाँटा जाता है। <b>प्राकृतिक:</b> भूभौतिक (भूकंप, ज्वालामुखी, सुनामी, भूस्खलन), जल-मौसमी (चक्रवात, बाढ़, सूखा, बादल फटना, लू, शीत लहर), जैविक (महामारी, टिड्डी आक्रमण)। <b>मानवजनित:</b> औद्योगिक दुर्घटनाएँ, परमाणु रिसाव, आग, युद्ध, और अनेक संकट जो मानव क्रियाओं से बढ़ते हैं (वनोन्मूलन और जल-निकासी अवरोध से बाढ़)। चक्रवातों के क्षेत्रीय नाम: अटलांटिक में <b>हरिकेन</b>, उत्तर-पश्चिम प्रशांत में <b>टाइफ़ून</b>, और ऑस्ट्रेलिया का पुराना नाम <b>विली-विली</b>। भारत लगभग सभी के प्रति संवेदनशील है: लंबे तट चक्रवातों का सामना करते हैं और बड़ा भूभाग भूकंप-प्रवण है।</p>' } },
      { title: { en: 'The disaster management cycle', hi: 'आपदा प्रबंधन चक्र' },
        body: { en: '<p>Follow Diagram 1 clockwise. <b>Mitigation</b> — long-term steps to reduce the impact: building codes, embankments, mangrove belts, land-use planning. <b>Preparedness</b> — getting ready: warning systems, evacuation plans, mock drills, stockpiles. Then the disaster strikes. <b>Response</b> — immediate action: search and rescue, first aid, food, water, shelter. <b>Recovery</b> — rehabilitation and reconstruction, ideally "building back better", which leads straight back into mitigation. The first two are <b>pre-disaster</b>, the last two <b>post-disaster</b>. Order to memorise: <b>mitigation → preparedness → response → recovery</b>.</p>',
                hi: '<p>आरेख 1 को घड़ी की दिशा में पढ़ें। <b>शमन (Mitigation)</b> — प्रभाव घटाने के दीर्घकालिक उपाय: भवन संहिता, तटबंध, मैंग्रोव पट्टियाँ, भूमि-उपयोग नियोजन। <b>तैयारी (Preparedness)</b> — तैयार रहना: चेतावनी तंत्र, निकासी योजना, मॉक ड्रिल, भंडार। फिर आपदा आती है। <b>अनुक्रिया (Response)</b> — तात्कालिक कार्य: खोज और बचाव, प्राथमिक चिकित्सा, भोजन, पानी, आश्रय। <b>पुनर्प्राप्ति (Recovery)</b> — पुनर्वास और पुनर्निर्माण, आदर्शतः "पहले से बेहतर बनाना", जो सीधे फिर शमन में ले जाता है। पहले दो <b>आपदा-पूर्व</b>, अंतिम दो <b>आपदा-पश्चात</b>। याद करने का क्रम: <b>शमन → तैयारी → अनुक्रिया → पुनर्प्राप्ति</b>।</p>' } },
      { title: { en: 'Global frameworks and India’s system', hi: 'वैश्विक ढाँचे और भारत की व्यवस्था' },
        body: { en: '<p>The world moved in steps: the UN declared the 1990s the <b>International Decade for Natural Disaster Reduction</b>; the <b>Yokohama Strategy (1994)</b>; the <b>Hyogo Framework for Action (2005–2015)</b>; and now the <b>Sendai Framework (2015–2030)</b>. India passed the <b>Disaster Management Act, 2005</b>, creating a three-tier system: <b>NDMA</b> chaired by the <b>Prime Minister</b>, <b>SDMA</b> chaired by the Chief Minister, and <b>DDMA</b> headed by the District Collector, with the <b>NDRF</b> as a specialised response force. India’s seismic map has <b>zones II to V</b>; <b>zone V</b>, the highest risk, includes the north-east, parts of the Himalaya, the Rann of Kachchh and the Andaman & Nicobar Islands.</p>',
                hi: '<p>विश्व ने क्रमशः कदम उठाए: संयुक्त राष्ट्र ने 1990 के दशक को <b>अंतरराष्ट्रीय प्राकृतिक आपदा न्यूनीकरण दशक</b> घोषित किया; <b>योकोहामा रणनीति (1994)</b>; <b>ह्योगो कार्य-ढाँचा (2005–2015)</b>; और अब <b>सेंडाई ढाँचा (2015–2030)</b>। भारत ने <b>आपदा प्रबंधन अधिनियम, 2005</b> पारित किया, जिससे त्रि-स्तरीय व्यवस्था बनी: <b>प्रधानमंत्री</b> की अध्यक्षता में <b>NDMA</b>, मुख्यमंत्री की अध्यक्षता में <b>SDMA</b>, और ज़िला कलेक्टर के नेतृत्व में <b>DDMA</b>, साथ में विशेष अनुक्रिया बल <b>NDRF</b>। भारत के भूकंपीय मानचित्र में <b>क्षेत्र II से V</b> हैं; सर्वाधिक जोखिम वाले <b>क्षेत्र V</b> में उत्तर-पूर्व, हिमालय के भाग, कच्छ का रण और अंडमान-निकोबार द्वीप शामिल हैं।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Chronology: <b>IDNDR (1990s) → Yokohama 1994 → Hyogo 2005–15 → Sendai 2015–30</b>. India: <b>DM Act 2005; NDMA — PM; SDMA — CM; DDMA — Collector; NDRF</b>. Formula: <b>Risk = Hazard × Vulnerability</b>, reduced by capacity. Cycle: mitigation → preparedness → response → recovery. Key Indian events: <b>Bhopal 1984 (methyl isocyanate)</b>, Odisha super cyclone 1999, Bhuj earthquake 2001, Indian Ocean tsunami 26 December 2004, Kedarnath floods 2013. In a long answer, draw the cycle, then give one Indian case study and show what was done at each phase.</p>',
                hi: '<p>कालक्रम: <b>IDNDR (1990 का दशक) → योकोहामा 1994 → ह्योगो 2005–15 → सेंडाई 2015–30</b>। भारत: <b>आपदा प्रबंधन अधिनियम 2005; NDMA — प्रधानमंत्री; SDMA — मुख्यमंत्री; DDMA — कलेक्टर; NDRF</b>। सूत्र: <b>जोखिम = संकट × सुभेद्यता</b>, क्षमता से घटता है। चक्र: शमन → तैयारी → अनुक्रिया → पुनर्प्राप्ति। प्रमुख भारतीय घटनाएँ: <b>भोपाल 1984 (मिथाइल आइसोसाइनेट)</b>, ओडिशा महाचक्रवात 1999, भुज भूकंप 2001, हिंद महासागर सुनामी 26 दिसंबर 2004, केदारनाथ बाढ़ 2013। लंबे उत्तर में चक्र बनाएँ, फिर एक भारतीय केस स्टडी देकर दिखाएँ कि हर चरण में क्या किया गया।</p>' } }
    ],
    diagrams: [
      { title: { en: 'Disaster management cycle', hi: 'आपदा प्रबंधन चक्र' },
        svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<circle class="dash" cx="200" cy="150" r="96"/>
<rect class="f2 ln" x="140" y="34" width="120" height="36" rx="8"/><text class="tb" x="200" y="57" text-anchor="middle">Mitigation</text>
<rect class="f1 ln" x="262" y="132" width="128" height="36" rx="8"/><text class="tb" x="326" y="155" text-anchor="middle">Preparedness</text>
<rect class="f4 ln" x="140" y="230" width="120" height="36" rx="8"/><text class="tb" x="200" y="253" text-anchor="middle">Response</text>
<rect class="f3 ln" x="10" y="132" width="128" height="36" rx="8"/><text class="tb" x="74" y="155" text-anchor="middle">Recovery</text>
<path class="ln" d="M262 62 C296 80 314 104 320 128" marker-end="url(#arr)"/>
<path class="ln" d="M320 172 C312 200 290 226 262 240" marker-end="url(#arr)"/>
<path class="ln" d="M138 240 C108 226 88 200 80 172" marker-end="url(#arr)"/>
<path class="ln" d="M80 128 C86 104 104 80 138 62" marker-end="url(#arr)"/>
<polygon class="F4" points="300,206 308,218 322,214 314,226 324,236 310,236 306,250 300,238 288,244 294,230 282,222 296,220"/>
<text class="tb" x="330" y="262">DISASTER</text>
<text class="ts" x="200" y="140" text-anchor="middle">Pre-disaster: mitigation,</text><text class="ts" x="200" y="152" text-anchor="middle">preparedness</text>
<text class="ts" x="200" y="172" text-anchor="middle">Post-disaster: response,</text><text class="ts" x="200" y="184" text-anchor="middle">recovery</text>
<text class="ts" x="200" y="20" text-anchor="middle">building codes, embankments, zoning</text>
<text class="ts" x="200" y="284" text-anchor="middle">rescue, relief, first aid</text>
</svg>`,
        caption: { en: 'Mitigation and preparedness come before the event; response and recovery after it. Recovery that "builds back better" feeds into new mitigation, closing the cycle.', hi: 'Mitigation = शमन (भवन संहिता, तटबंध, क्षेत्रीकरण) और Preparedness = तैयारी घटना से पहले; Response = अनुक्रिया (बचाव, राहत, प्राथमिक चिकित्सा) और Recovery = पुनर्प्राप्ति (पुनर्वास, पुनर्निर्माण) बाद में। "पहले से बेहतर" पुनर्निर्माण नए शमन में बदलकर चक्र पूरा करता है।' } },
      { title: { en: 'Risk where hazard meets vulnerability', hi: 'जहाँ संकट और सुभेद्यता मिलते हैं, वहाँ जोखिम' },
        svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<circle class="f4" cx="150" cy="110" r="86"/><circle class="f1" cx="250" cy="110" r="86"/>
<path class="F4" d="M200 40 A86 86 0 0 1 200 180 A86 86 0 0 1 200 40 Z"/>
<circle class="ln" cx="150" cy="110" r="86"/><circle class="ln" cx="250" cy="110" r="86"/>
<text class="tb" x="104" y="96" text-anchor="middle">HAZARD</text><text class="ts" x="104" y="112" text-anchor="middle">earthquake,</text><text class="ts" x="104" y="124" text-anchor="middle">cyclone, flood</text>
<text class="tb" x="290" y="96" text-anchor="middle">VULNERABILITY</text><text class="ts" x="290" y="112" text-anchor="middle">weak houses,</text><text class="ts" x="290" y="124" text-anchor="middle">poverty,</text><text class="ts" x="290" y="136" text-anchor="middle">no warning</text>
<text class="tw" x="200" y="106" text-anchor="middle">RISK</text>
<text class="tb" x="200" y="220" text-anchor="middle">Risk = Hazard × Vulnerability</text>
<text class="ts" x="200" y="238" text-anchor="middle">Capacity (warning, shelters, training) reduces risk</text>
</svg>`,
        caption: { en: 'Disaster risk exists only where a hazard overlaps with exposed, vulnerable people. Reducing vulnerability or raising capacity lowers risk even when the hazard cannot be stopped.', hi: 'आपदा जोखिम (RISK) केवल वहाँ है जहाँ संकट (HAZARD — भूकंप, चक्रवात, बाढ़) और सुभेद्यता (VULNERABILITY — कमज़ोर घर, ग़रीबी, चेतावनी का अभाव) मिलते हैं। संकट रोका न जा सके तब भी सुभेद्यता घटाकर या क्षमता (Capacity) बढ़ाकर जोखिम कम होता है।' } }
    ],
    mistakes: [
      { en: 'Using hazard and disaster as the same word. A hazard is a potential threat; a disaster is the actual damaging event beyond local coping capacity.', hi: 'संकट और आपदा को एक मानना। संकट संभावित ख़तरा है; आपदा वास्तविक हानिकारक घटना है जो स्थानीय क्षमता से बाहर हो।' },
      { en: 'Saying NDMA is headed by the Home Minister. It is chaired by the Prime Minister.', hi: 'यह कहना कि NDMA के अध्यक्ष गृह मंत्री हैं। इसके अध्यक्ष प्रधानमंत्री हैं।' },
      { en: 'Placing Hyogo after Sendai. Hyogo (2005–2015) came first; Sendai (2015–2030) replaced it.', hi: 'ह्योगो को सेंडाई के बाद रखना। ह्योगो (2005–2015) पहले था; सेंडाई (2015–2030) ने उसकी जगह ली।' }
    ],
    check: [
      { q: { en: 'Write the risk formula.', hi: 'जोखिम का सूत्र लिखिए।' }, a: { en: 'Risk = Hazard × Vulnerability (reduced by capacity).', hi: 'जोखिम = संकट × सुभेद्यता (क्षमता से घटता है)।' } },
      { q: { en: 'Which phase includes mock drills and early warning?', hi: 'मॉक ड्रिल और पूर्व चेतावनी किस चरण में आते हैं?' }, a: { en: 'Preparedness.', hi: 'तैयारी (Preparedness)।' } },
      { q: { en: 'Period of the Sendai Framework?', hi: 'सेंडाई ढाँचे की अवधि?' }, a: { en: '2015–2030.', hi: '2015–2030।' } },
      { q: { en: 'Which gas leaked at Bhopal in 1984?', hi: '1984 में भोपाल में कौन-सी गैस रिसी?' }, a: { en: 'Methyl isocyanate (MIC).', hi: 'मिथाइल आइसोसाइनेट (MIC)।' } }
    ]
  },

  'g4-t5': {
    level: 1,
    minutes: 30,
    before: { en: 'Recall the layers of the atmosphere (troposphere below, stratosphere above) and that sunlight is short-wave while the Earth gives off long-wave (heat) radiation.', hi: 'वायुमंडल की परतें (नीचे क्षोभमंडल, ऊपर समतापमंडल) याद करें, और यह कि सूर्य का प्रकाश लघु तरंग है जबकि पृथ्वी दीर्घ तरंग (ऊष्मा) विकिरण छोड़ती है।' },
    goals: [
      { en: 'Distinguish primary and secondary pollutants and the two kinds of smog.', hi: 'प्राथमिक और द्वितीयक प्रदूषकों तथा दो प्रकार के धूम-कोहरे में अंतर कर सकेंगे।' },
      { en: 'Explain acid rain, BOD and eutrophication, and match pollutants with diseases.', hi: 'अम्ल वर्षा, BOD और सुपोषण समझाकर प्रदूषकों का रोगों से मिलान कर सकेंगे।' },
      { en: 'Draw and explain the greenhouse effect.', hi: 'हरितगृह प्रभाव बनाकर समझा सकेंगे।' },
      { en: 'Explain ozone depletion by CFCs and why "good" and "bad" ozone differ.', hi: 'CFC से ओज़ोन क्षय और "अच्छी" व "बुरी" ओज़ोन का अंतर समझा सकेंगे।' }
    ],
    steps: [
      { title: { en: 'What makes something a pollutant', hi: 'कोई चीज़ प्रदूषक कब बनती है' },
        body: { en: '<p>Nature cleans itself: rivers dilute waste, bacteria break down dung, rain washes dust from the air. <b>Pollution</b> begins when we add harmful substances or energy (noise, heat) <b>faster than nature can clean them</b>. Pollutants are of two kinds. <b>Primary pollutants</b> come straight out of a source — sulphur dioxide from a coal plant, carbon monoxide and nitrogen oxides from a car, particulates from a chimney. <b>Secondary pollutants</b> are formed in the air when primary ones react — ground-level ozone, PAN, sulphuric acid. This distinction is asked again and again, especially about ozone.</p>',
                hi: '<p>प्रकृति स्वयं को साफ़ करती है: नदियाँ कचरे को तनु करती हैं, जीवाणु गोबर को तोड़ते हैं, वर्षा हवा की धूल धो देती है। <b>प्रदूषण</b> तब शुरू होता है जब हम हानिकारक पदार्थ या ऊर्जा (शोर, ऊष्मा) <b>प्रकृति की सफ़ाई की गति से तेज़</b> जोड़ते हैं। प्रदूषक दो प्रकार के हैं। <b>प्राथमिक प्रदूषक</b> सीधे स्रोत से निकलते हैं — कोयला संयंत्र से सल्फ़र डाइऑक्साइड, कार से कार्बन मोनोऑक्साइड और नाइट्रोजन ऑक्साइड, चिमनी से कणिकीय पदार्थ। <b>द्वितीयक प्रदूषक</b> हवा में प्राथमिक प्रदूषकों की अभिक्रिया से बनते हैं — भू-स्तरीय ओज़ोन, PAN, सल्फ़्यूरिक अम्ल। यह अंतर बार-बार पूछा जाता है, विशेषकर ओज़ोन के बारे में।</p>' } },
      { title: { en: 'Smog and acid rain', hi: 'धूम-कोहरा और अम्ल वर्षा' },
        body: { en: '<p><b>Classical (London) smog</b> = smoke + fog + SO₂, in cold, damp weather; the London smog of 1952 killed thousands. <b>Photochemical (Los Angeles) smog</b> = NOx + hydrocarbons + strong sunlight → ozone and PAN, a brown haze of warm, sunny cities. Now look at Diagram 2. SO₂ and NOx from power plants, industries and vehicles rise, dissolve in cloud water and form <b>sulphuric and nitric acids</b>. Rain with <b>pH below 5.6</b> is called <b>acid rain</b> (normal rain is slightly acidic, about 5.6, because of CO₂). It acidifies lakes, kills fish, damages forests and eats marble — the concern over the <b>Taj Mahal</b> and the nearby Mathura refinery is a classic Indian example.</p>',
                hi: '<p><b>क्लासिकी (लंदन) धूम-कोहरा</b> = धुआँ + कोहरा + SO₂, ठंडे नम मौसम में; 1952 के लंदन धूम-कोहरे ने हज़ारों जानें लीं। <b>प्रकाश-रासायनिक (लॉस एंजिलिस) धूम-कोहरा</b> = NOx + हाइड्रोकार्बन + तेज़ धूप → ओज़ोन और PAN, गर्म धूप वाले शहरों की भूरी धुंध। अब आरेख 2 देखें। बिजलीघरों, उद्योगों और वाहनों से निकली SO₂ और NOx ऊपर उठकर बादलों के पानी में घुलती हैं और <b>सल्फ़्यूरिक व नाइट्रिक अम्ल</b> बनाती हैं। <b>pH 5.6 से कम</b> वाली वर्षा <b>अम्ल वर्षा</b> है (सामान्य वर्षा CO₂ के कारण हल्की अम्लीय, लगभग 5.6 होती है)। यह झीलों को अम्लीय बनाती, मछलियाँ मारती, वनों को हानि पहुँचाती और संगमरमर को गलाती है — <b>ताजमहल</b> और पास की मथुरा रिफ़ाइनरी की चिंता प्रसिद्ध भारतीय उदाहरण है।</p>' } },
      { title: { en: 'Water pollution and diseases', hi: 'जल प्रदूषण और रोग' },
        body: { en: '<p>The simplest test of organic pollution is <b>BOD (biological oxygen demand)</b> — the oxygen that microbes need to break down the organic matter in water. Sewage-rich water has <b>high BOD</b>: microbes use up the oxygen and fish die. So <b>high BOD = more polluted</b>. Fertiliser run-off adds nitrogen and phosphorus and causes <b>eutrophication</b> (topic 2). Some pollutants have famous diseases named after them: <b>Minamata disease — mercury</b> (Minamata Bay, Japan, through fish); <b>Itai-itai — cadmium</b> (Japan); <b>blue baby syndrome — nitrate</b> in drinking water; <b>fluorosis — fluoride</b> (parts of Rajasthan and other states); <b>arsenic poisoning</b> from groundwater in West Bengal and Bangladesh. Noise is measured in <b>decibels (dB)</b>.</p>',
                hi: '<p>जैविक प्रदूषण की सबसे सरल जाँच <b>BOD (जैव ऑक्सीजन माँग)</b> है — पानी के जैविक पदार्थ को तोड़ने के लिए सूक्ष्मजीवों को चाहिए ऑक्सीजन। सीवेज-युक्त पानी की <b>BOD अधिक</b> होती है: सूक्ष्मजीव ऑक्सीजन खत्म कर देते हैं और मछलियाँ मरती हैं। अतः <b>अधिक BOD = अधिक प्रदूषित</b>। उर्वरकों का बहाव नाइट्रोजन और फ़ॉस्फ़ोरस जोड़कर <b>सुपोषण</b> करता है (विषय 2)। कुछ प्रदूषकों से प्रसिद्ध रोग जुड़े हैं: <b>मिनामाटा रोग — पारा</b> (मिनामाटा खाड़ी, जापान, मछली के माध्यम से); <b>इटाई-इटाई — कैडमियम</b> (जापान); <b>ब्लू बेबी सिंड्रोम — पेयजल में नाइट्रेट</b>; <b>फ़्लोरोसिस — फ़्लोराइड</b> (राजस्थान आदि के भाग); पश्चिम बंगाल और बांग्लादेश के भूजल से <b>आर्सेनिक विषाक्तता</b>। शोर <b>डेसिबल (dB)</b> में मापा जाता है।</p>' } },
      { title: { en: 'The greenhouse effect', hi: 'हरितगृह प्रभाव' },
        body: { en: '<p>Sit in a car parked in the sun with windows shut: it gets hotter inside than outside, because sunlight comes in through the glass but heat cannot easily get out. The atmosphere does something similar (Diagram 1). Sunlight arrives as <b>short-wave radiation</b> and passes through the air to warm the ground. The warm ground gives off <b>long-wave (infrared) radiation</b>. <b>Greenhouse gases</b> — water vapour, CO₂, methane, nitrous oxide, CFCs — absorb much of this and radiate part of it back down. Without this natural effect Earth would be frozen. The problem is the <b>enhanced</b> greenhouse effect: extra gases from fossil fuels, deforestation, paddy fields and cattle are trapping more heat, causing <b>global warming</b>.</p>',
                hi: '<p>धूप में खड़ी बंद खिड़कियों वाली कार में बैठें: भीतर बाहर से अधिक गर्म हो जाता है, क्योंकि धूप काँच से अंदर आती है पर ऊष्मा आसानी से बाहर नहीं निकल पाती। वायुमंडल भी ऐसा ही करता है (आरेख 1)। सूर्य का प्रकाश <b>लघु तरंग विकिरण</b> के रूप में आकर हवा से गुज़रता है और धरातल को गर्म करता है। गर्म धरातल <b>दीर्घ तरंग (अवरक्त) विकिरण</b> छोड़ता है। <b>हरितगृह गैसें</b> — जलवाष्प, CO₂, मीथेन, नाइट्रस ऑक्साइड, CFC — इसका बड़ा भाग सोखकर कुछ नीचे लौटा देती हैं। इस प्राकृतिक प्रभाव के बिना पृथ्वी जम जाती। समस्या <b>संवर्धित</b> हरितगृह प्रभाव है: जीवाश्म ईंधन, वनोन्मूलन, धान के खेतों और मवेशियों से अतिरिक्त गैसें अधिक ऊष्मा रोक रही हैं, जिससे <b>वैश्विक तापन</b> हो रहा है।</p>' } },
      { title: { en: 'Good ozone, bad ozone', hi: 'अच्छी ओज़ोन, बुरी ओज़ोन' },
        body: { en: '<p>Ozone (O₃) is "good up high, bad nearby". In the <b>stratosphere</b> the ozone layer absorbs harmful ultraviolet (UV-B) rays that cause skin cancer, cataracts and crop damage — it is protective. At <b>ground level</b>, ozone is a secondary pollutant formed from NOx and hydrocarbons in sunlight; it harms lungs and crops. Ozone thickness is measured in <b>Dobson Units (DU)</b>. Look at Diagram 3. <b>CFCs</b> (from old refrigerators, aerosols), halons and carbon tetrachloride drift up to the stratosphere, where UV breaks them and frees <b>chlorine</b>. One chlorine atom attacks ozone, is set free again, and repeats the attack many thousands of times. The <b>ozone hole</b> over Antarctica, reported in 1985, appears each southern spring.</p>',
                hi: '<p>ओज़ोन (O₃) "ऊपर अच्छी, पास में बुरी" है। <b>समतापमंडल</b> में ओज़ोन परत हानिकारक पराबैंगनी (UV-B) किरणों को सोखती है जो त्वचा कैंसर, मोतियाबिंद और फ़सल हानि करती हैं — यह रक्षक है। <b>भू-स्तर</b> पर ओज़ोन धूप में NOx और हाइड्रोकार्बन से बना द्वितीयक प्रदूषक है; यह फेफड़ों और फ़सलों को हानि पहुँचाती है। ओज़ोन की मोटाई <b>डॉबसन इकाई (DU)</b> में मापी जाती है। आरेख 3 देखें। <b>CFC</b> (पुराने रेफ़्रिजरेटर, एरोसोल), हैलोन और कार्बन टेट्राक्लोराइड ऊपर समतापमंडल तक जाते हैं, जहाँ UV उन्हें तोड़कर <b>क्लोरीन</b> मुक्त करती है। एक क्लोरीन परमाणु ओज़ोन पर हमला करता है, फिर मुक्त होकर हज़ारों बार हमला दोहराता है। 1985 में बताया गया अंटार्कटिका का <b>ओज़ोन छिद्र</b> हर दक्षिणी वसंत में दिखता है।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Pairs: <b>Minamata — mercury; Itai-itai — cadmium; blue baby — nitrate; fluorosis — fluoride</b>. Acid rain: <b>pH &lt; 5.6, SO₂ + NOx</b>. High BOD = high pollution. Ground-level ozone = <b>secondary</b> pollutant; stratospheric ozone = protective; unit = <b>Dobson Unit</b>. Ozone-depleting substances: <b>CFCs, halons, carbon tetrachloride</b>. London smog = SO₂ + smoke + fog (cold); Los Angeles smog = photochemical (sunny). In a long answer on global warming, draw the greenhouse diagram, list the gases with their sources, give impacts (sea-level rise, glacier retreat, monsoon change) and end with the conventions (topic 6).</p>',
                hi: '<p>जोड़े: <b>मिनामाटा — पारा; इटाई-इटाई — कैडमियम; ब्लू बेबी — नाइट्रेट; फ़्लोरोसिस — फ़्लोराइड</b>। अम्ल वर्षा: <b>pH &lt; 5.6, SO₂ + NOx</b>। अधिक BOD = अधिक प्रदूषण। भू-स्तरीय ओज़ोन = <b>द्वितीयक</b> प्रदूषक; समतापमंडलीय ओज़ोन = रक्षक; इकाई = <b>डॉबसन इकाई</b>। ओज़ोन-क्षयकारी पदार्थ: <b>CFC, हैलोन, कार्बन टेट्राक्लोराइड</b>। लंदन धूम-कोहरा = SO₂ + धुआँ + कोहरा (ठंडा); लॉस एंजिलिस = प्रकाश-रासायनिक (धूप)। वैश्विक तापन पर लंबे उत्तर में हरितगृह आरेख बनाएँ, गैसें स्रोतों सहित लिखें, प्रभाव दें (समुद्र-तल वृद्धि, हिमनद पीछे हटना, मानसून परिवर्तन) और अंत में अभिसमय (विषय 6) लिखें।</p>' } }
    ],
    diagrams: [
      { title: { en: 'The greenhouse effect', hi: 'हरितगृह प्रभाव' },
        svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<circle class="F3" cx="40" cy="36" r="24"/><text class="ts" x="40" y="74" text-anchor="middle">Sun</text>
<rect class="f1" x="8" y="96" width="384" height="56"/>
<text class="tb" x="232" y="116" text-anchor="middle">Greenhouse gases</text><text class="ts" x="232" y="130" text-anchor="middle">CO₂, CH₄, N₂O, CFCs, water vapour</text>
<rect class="f8" x="8" y="222" width="384" height="40"/><text class="tb" x="200" y="248" text-anchor="middle">Earth’s surface warms</text>
<path class="ln" d="M60 58 L120 218" marker-end="url(#arr)"/><text class="ts" x="16" y="182">Short-wave</text><text class="ts" x="16" y="194">sunlight passes</text><text class="ts" x="16" y="206">through</text>
<path class="ln2" d="M90 140 L130 70" marker-end="url(#arr)"/><text class="ts" x="96" y="66">Some reflected</text>
<path class="hot" d="M230 218 L250 160" marker-end="url(#arr)"/>
<path class="hot" d="M300 218 L340 70" marker-end="url(#arr)"/><text class="ts" x="346" y="66" text-anchor="end">Some escapes</text>
<path class="hot" d="M262 150 L290 214" marker-end="url(#arr)"/>
<text class="ts" x="146" y="176">Long-wave heat</text><text class="ts" x="146" y="188">from surface</text>
<text class="ts" x="300" y="176">Absorbed and</text><text class="ts" x="300" y="188">re-radiated down</text>
</svg>`,
        caption: { en: 'Incoming short-wave sunlight passes through the atmosphere and heats the surface. The surface emits long-wave (infrared) heat; greenhouse gases absorb much of it and send part back down, keeping the lower atmosphere warm. More gases = more heat trapped.', hi: 'आने वाला लघु तरंग सूर्य प्रकाश (Short-wave sunlight) वायुमंडल से गुज़रकर धरातल गर्म करता है; कुछ परावर्तित (Some reflected)। धरातल दीर्घ तरंग ऊष्मा (Long-wave heat) छोड़ता है; हरितगृह गैसें (Greenhouse gases) इसका बड़ा भाग सोखकर कुछ नीचे लौटाती हैं (re-radiated down); कुछ अंतरिक्ष में निकल जाती है (Some escapes)। अधिक गैसें = अधिक ऊष्मा बंद।' } },
      { title: { en: 'How acid rain forms', hi: 'अम्ल वर्षा कैसे बनती है' },
        svg: `<svg class="dg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
<rect class="f6 ln" x="20" y="170" width="50" height="50"/><rect class="f6 ln" x="34" y="120" width="12" height="50"/><text class="ts" x="45" y="236" text-anchor="middle">Power plant,</text><text class="ts" x="45" y="248" text-anchor="middle">industry</text>
<rect class="f6 ln" x="96" y="200" width="40" height="18" rx="4"/><circle class="ln" cx="106" cy="220" r="5"/><circle class="ln" cx="126" cy="220" r="5"/><text class="ts" x="116" y="240" text-anchor="middle">Vehicles</text>
<path class="ln2" d="M40 116 C50 90 80 76 120 70" marker-end="url(#arr)"/><path class="ln2" d="M116 198 C120 150 130 110 140 84" marker-end="url(#arr)"/>
<text class="tb" x="60" y="104">SO₂, NOx</text>
<ellipse class="f6 ln" cx="210" cy="60" rx="80" ry="30"/>
<text class="tb" x="210" y="56" text-anchor="middle">+ water vapour →</text><text class="tb" x="210" y="72" text-anchor="middle">H₂SO₄, HNO₃</text>
<line class="cool" x1="190" y1="96" x2="182" y2="130"/><line class="cool" x1="214" y1="96" x2="206" y2="130"/><line class="cool" x1="238" y1="96" x2="230" y2="130"/><line class="cool" x1="262" y1="96" x2="254" y2="130"/>
<text class="tb" x="300" y="116">Acid rain</text><text class="ts" x="300" y="130">pH below 5.6</text>
<path class="f7" d="M170 220 Q220 200 270 220 Z"/><text class="ts" x="220" y="236" text-anchor="middle">Lakes: fish die</text>
<polygon class="f2 ln" points="300,220 314,180 328,220"/><polygon class="f2 ln" points="330,220 344,186 358,220"/><text class="ts" x="330" y="236" text-anchor="middle">Forests, soil</text>
<text class="ts" x="330" y="250" text-anchor="middle">Marble (Taj Mahal)</text>
</svg>`,
        caption: { en: 'SO₂ and NOx from power plants, industries and vehicles combine with water in clouds to form sulphuric and nitric acids. Rain with pH below 5.6 damages lakes, forests, soils and marble monuments.', hi: 'बिजलीघर, उद्योग (Power plant, industry) और वाहनों (Vehicles) से निकली SO₂ और NOx बादलों के जलवाष्प से मिलकर सल्फ़्यूरिक (H₂SO₄) और नाइट्रिक (HNO₃) अम्ल बनाती हैं। pH 5.6 से कम की अम्ल वर्षा (Acid rain) झीलों, वनों, मिट्टी और संगमरमर स्मारकों को हानि पहुँचाती है।' } },
      { title: { en: 'How CFCs destroy ozone', hi: 'CFC ओज़ोन को कैसे नष्ट करते हैं' },
        svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<rect class="f5" x="8" y="8" width="384" height="190" rx="8"/><text class="ts" x="16" y="24">Stratosphere (ozone layer)</text>
<rect class="f2" x="8" y="206" width="384" height="36" rx="6"/><text class="ts" x="16" y="228">Ground: CFCs released from fridges, ACs, aerosols</text>
<path class="ln" d="M60 206 L60 150" marker-end="url(#arr)"/>
<rect class="f6 ln" x="16" y="106" width="96" height="40" rx="6"/><text class="tb" x="64" y="124" text-anchor="middle">CFC + UV</text><text class="ts" x="64" y="138" text-anchor="middle">releases Cl</text>
<path class="ln" d="M114 126 L150 126" marker-end="url(#arr)"/>
<circle class="F4" cx="172" cy="126" r="20"/><text class="tw" x="172" y="131" text-anchor="middle">Cl</text>
<path class="hot" d="M190 112 C220 60 280 50 300 70" marker-end="url(#arr)"/>
<text class="tb" x="250" y="44" text-anchor="middle">Cl + O₃ → ClO + O₂</text>
<path class="cool" d="M300 150 C280 190 220 180 192 142" marker-end="url(#arr)"/>
<text class="tb" x="270" y="190" text-anchor="middle">ClO + O → Cl + O₂</text>
<rect class="f4 ln" x="290" y="76" width="96" height="68" rx="8"/><text class="tb" x="338" y="102" text-anchor="middle">Ozone</text><text class="tb" x="338" y="118" text-anchor="middle">destroyed</text><text class="ts" x="338" y="134" text-anchor="middle">Cl is freed again</text>
<text class="ts" x="116" y="170" text-anchor="middle">repeats</text><text class="ts" x="116" y="182" text-anchor="middle">thousands of times</text>
</svg>`,
        caption: { en: 'UV light breaks CFC molecules in the stratosphere, releasing chlorine. Chlorine turns ozone into oxygen and is itself set free again, so a single atom can destroy many thousands of ozone molecules — a catalytic chain.', hi: 'समतापमंडल (Stratosphere) में UV प्रकाश CFC अणुओं को तोड़कर क्लोरीन (Cl) मुक्त करता है। Cl + O₃ → ClO + O₂ और ClO + O → Cl + O₂: क्लोरीन ओज़ोन को ऑक्सीजन में बदलकर फिर मुक्त हो जाता है, इसलिए एक परमाणु हज़ारों ओज़ोन अणु नष्ट कर सकता है — उत्प्रेरक श्रृंखला।' } }
    ],
    mistakes: [
      { en: 'Calling ground-level ozone a primary pollutant. It is secondary — formed in the air, not emitted from exhausts.', hi: 'भू-स्तरीय ओज़ोन को प्राथमिक प्रदूषक कहना। यह द्वितीयक है — हवा में बनती है, निकास से सीधे नहीं निकलती।' },
      { en: 'Thinking low BOD means polluted water. High BOD means more organic pollution.', hi: 'कम BOD को प्रदूषित पानी मानना। अधिक BOD = अधिक जैविक प्रदूषण।' },
      { en: 'Confusing global warming with ozone depletion. They are different problems (though CFCs play a part in both).', hi: 'वैश्विक तापन और ओज़ोन क्षय को एक मानना। ये अलग समस्याएँ हैं (यद्यपि CFC दोनों में भूमिका निभाते हैं)।' }
    ],
    check: [
      { q: { en: 'Which disease is caused by cadmium?', hi: 'कैडमियम से कौन-सा रोग होता है?' }, a: { en: 'Itai-itai.', hi: 'इटाई-इटाई।' } },
      { q: { en: 'Below what pH is rain called acid rain?', hi: 'किस pH से कम वर्षा को अम्ल वर्षा कहते हैं?' }, a: { en: '5.6.', hi: '5.6।' } },
      { q: { en: 'In which unit is ozone thickness measured?', hi: 'ओज़ोन की मोटाई किस इकाई में मापी जाती है?' }, a: { en: 'Dobson Unit (DU).', hi: 'डॉबसन इकाई (DU)।' } },
      { q: { en: 'What kind of radiation do greenhouse gases trap?', hi: 'हरितगृह गैसें किस विकिरण को रोकती हैं?' }, a: { en: 'Long-wave (infrared) radiation from the Earth’s surface.', hi: 'पृथ्वी के धरातल से निकला दीर्घ तरंग (अवरक्त) विकिरण।' } }
    ]
  },

  'g4-t6': {
    level: 2,
    minutes: 30,
    before: { en: 'Know the difference between a convention (a framework agreement) and a protocol (detailed, often binding rules made under a convention).', hi: 'अभिसमय (ढाँचा समझौता) और प्रोटोकॉल (अभिसमय के अंतर्गत विस्तृत, प्रायः बाध्यकारी नियम) का अंतर जानें।' },
    goals: [
      { en: 'Arrange the major environmental agreements in chronological order.', hi: 'प्रमुख पर्यावरण समझौतों को कालक्रम में रख सकेंगे।' },
      { en: 'Match each convention with its subject and place.', hi: 'हर अभिसमय का विषय और स्थान से मिलान कर सकेंगे।' },
      { en: 'Link parent conventions with their protocols (family tree).', hi: 'मूल अभिसमयों को उनके प्रोटोकॉल से जोड़ सकेंगे (वंश-वृक्ष)।' },
      { en: 'Compare the Kyoto Protocol and the Paris Agreement.', hi: 'क्योटो प्रोटोकॉल और पेरिस समझौते की तुलना कर सकेंगे।' }
    ],
    steps: [
      { title: { en: 'Why countries must agree', hi: 'देशों को सहमत क्यों होना पड़ता है' },
        body: { en: '<p>Smoke from one country’s chimneys does not stop at the border; CFCs released in one city thin the ozone layer over Antarctica; migratory birds cross dozens of countries. Environmental problems are <b>transboundary</b>, so no single country can solve them. Countries therefore sign <b>conventions</b> — broad framework agreements that set goals — and then <b>protocols</b> under them that set detailed, often binding rules. The yearly meeting of the parties to a convention is the <b>COP (Conference of the Parties)</b>. The trick to this topic is to learn agreements in <b>families</b> and on a <b>timeline</b>, not as a loose list.</p>',
                hi: '<p>एक देश की चिमनियों का धुआँ सीमा पर नहीं रुकता; एक शहर में छोड़े गए CFC अंटार्कटिका के ऊपर ओज़ोन परत पतली करते हैं; प्रवासी पक्षी दर्जनों देश पार करते हैं। पर्यावरणीय समस्याएँ <b>सीमापार (transboundary)</b> हैं, इसलिए कोई अकेला देश उन्हें हल नहीं कर सकता। इसलिए देश <b>अभिसमयों (conventions)</b> पर हस्ताक्षर करते हैं — लक्ष्य तय करने वाले व्यापक ढाँचा समझौते — और फिर उनके अंतर्गत <b>प्रोटोकॉल</b>, जो विस्तृत, प्रायः बाध्यकारी नियम तय करते हैं। किसी अभिसमय के पक्षकारों की वार्षिक बैठक <b>COP (पक्षकारों का सम्मेलन)</b> है। इस विषय की कुंजी है समझौतों को <b>परिवारों</b> में और <b>समय-रेखा</b> पर सीखना, बिखरी सूची की तरह नहीं।</p>' } },
      { title: { en: 'The early agreements (1971–1989)', hi: 'आरंभिक समझौते (1971–1989)' },
        body: { en: '<p>Follow Diagram 1 from the top. <b>Ramsar Convention, 1971</b> (Ramsar, Iran) — wetlands of international importance; World Wetlands Day is 2 February. <b>Stockholm Conference, 1972</b> — the UN Conference on the Human Environment; it created <b>UNEP</b> (headquarters Nairobi) and gave us <b>World Environment Day, 5 June</b>. <b>CITES, 1973</b> (Washington) — trade in endangered species. <b>Bonn Convention (CMS), 1979</b> — migratory species. <b>Vienna Convention, 1985</b>, and its <b>Montreal Protocol, 1987</b> — phase-out of ozone-depleting substances. <b>Brundtland Report, 1987</b> — "Our Common Future", defining sustainable development. <b>Basel Convention, 1989</b> — movement of hazardous wastes across borders.</p>',
                hi: '<p>आरेख 1 को ऊपर से पढ़ें। <b>रामसर अभिसमय, 1971</b> (रामसर, ईरान) — अंतरराष्ट्रीय महत्व की आर्द्रभूमियाँ; विश्व आर्द्रभूमि दिवस 2 फ़रवरी। <b>स्टॉकहोम सम्मेलन, 1972</b> — मानव पर्यावरण पर संयुक्त राष्ट्र सम्मेलन; इसने <b>UNEP</b> (मुख्यालय नैरोबी) बनाया और <b>विश्व पर्यावरण दिवस, 5 जून</b> दिया। <b>CITES, 1973</b> (वॉशिंगटन) — संकटग्रस्त प्रजातियों का व्यापार। <b>बॉन अभिसमय (CMS), 1979</b> — प्रवासी प्रजातियाँ। <b>वियना अभिसमय, 1985</b>, और उसका <b>मॉन्ट्रियल प्रोटोकॉल, 1987</b> — ओज़ोन-क्षयकारी पदार्थों का चरणबद्ध उन्मूलन। <b>ब्रंटलैंड रिपोर्ट, 1987</b> — "हमारा साझा भविष्य", संधारणीय विकास की परिभाषा। <b>बेसल अभिसमय, 1989</b> — सीमाओं के पार ख़तरनाक कचरे की आवाजाही।</p>' } },
      { title: { en: 'Rio 1992: the big bang of environmental law', hi: 'रियो 1992: पर्यावरण कानून का महाविस्फोट' },
        body: { en: '<p>The <b>UN Conference on Environment and Development (UNCED)</b>, the <b>Earth Summit</b> at Rio de Janeiro in 1992, produced five outcomes — learn them as a hand of five fingers: <b>Agenda 21</b> (action plan for the 21st century), the <b>Rio Declaration</b>, the <b>Forest Principles</b>, and two conventions opened for signature — the <b>UN Framework Convention on Climate Change (UNFCCC)</b> and the <b>Convention on Biological Diversity (CBD)</b>. The Convention to Combat Desertification (UNCCD) followed in 1994. Exam trap: the Kyoto Protocol and the Montreal Protocol were <b>not</b> Rio outcomes.</p>',
                hi: '<p>1992 में रियो डी जनेरियो में <b>पर्यावरण और विकास पर संयुक्त राष्ट्र सम्मेलन (UNCED)</b>, यानी <b>पृथ्वी सम्मेलन</b>, के पाँच परिणाम थे — इन्हें हाथ की पाँच उँगलियों की तरह याद करें: <b>एजेंडा 21</b> (21वीं सदी की कार्य-योजना), <b>रियो घोषणा</b>, <b>वन सिद्धांत</b>, और हस्ताक्षर के लिए खोले गए दो अभिसमय — <b>जलवायु परिवर्तन पर संयुक्त राष्ट्र ढाँचा अभिसमय (UNFCCC)</b> और <b>जैव विविधता अभिसमय (CBD)</b>। मरुस्थलीकरण रोकने का अभिसमय (UNCCD) 1994 में आया। परीक्षा जाल: क्योटो प्रोटोकॉल और मॉन्ट्रियल प्रोटोकॉल रियो के परिणाम <b>नहीं</b> थे।</p>' } },
      { title: { en: 'Families: parents and children', hi: 'परिवार: माता-पिता और संतानें' },
        body: { en: '<p>Diagram 2 shows three families. <b>Ozone family:</b> Vienna Convention (1985) → Montreal Protocol (1987) → <b>Kigali Amendment (2016)</b>, which brought HFCs (ozone-safe but powerful greenhouse gases) under control. <b>Climate family:</b> UNFCCC (1992) → <b>Kyoto Protocol (1997)</b> → <b>Paris Agreement (2015, COP-21)</b>. <b>Biodiversity family:</b> CBD (1992) → <b>Cartagena Protocol (2000)</b> on biosafety (living modified organisms) → <b>Nagoya Protocol (2010)</b> on access and benefit-sharing of genetic resources. If you remember the parent, you can always place the child correctly in a match-the-list question.</p>',
                hi: '<p>आरेख 2 तीन परिवार दिखाता है। <b>ओज़ोन परिवार:</b> वियना अभिसमय (1985) → मॉन्ट्रियल प्रोटोकॉल (1987) → <b>किगाली संशोधन (2016)</b>, जिसने HFC (ओज़ोन के लिए सुरक्षित पर शक्तिशाली हरितगृह गैसें) को नियंत्रण में लाया। <b>जलवायु परिवार:</b> UNFCCC (1992) → <b>क्योटो प्रोटोकॉल (1997)</b> → <b>पेरिस समझौता (2015, COP-21)</b>। <b>जैव विविधता परिवार:</b> CBD (1992) → <b>कार्टाजेना प्रोटोकॉल (2000)</b> जैव सुरक्षा (जीवित संशोधित जीव) पर → <b>नागोया प्रोटोकॉल (2010)</b> आनुवंशिक संसाधनों तक पहुँच और लाभ-साझेदारी पर। माता-पिता याद हों तो सुमेलन प्रश्न में संतान को हमेशा सही जगह रख सकते हैं।</p>' } },
      { title: { en: 'Kyoto versus Paris', hi: 'क्योटो बनाम पेरिस' },
        body: { en: '<p>The <b>Kyoto Protocol (1997, in force 2005)</b> was top-down: it set <b>binding emission cuts only for developed (Annex I) countries</b>, following the principle of "common but differentiated responsibilities". Developing countries such as India and China had no binding targets. It offered market tools: the <b>Clean Development Mechanism (CDM)</b>, Joint Implementation and Emissions Trading. The <b>Paris Agreement (2015)</b> is bottom-up: <b>every country</b> sets its own targets, called <b>Nationally Determined Contributions (NDCs)</b>, and reports progress. Its goal is to keep warming <b>well below 2°C</b> above pre-industrial levels and to pursue <b>1.5°C</b>. Later, at Rio+20 (2012), the process began that gave the <b>SDGs (17 goals, 169 targets)</b> in 2015, replacing the 8 MDGs.</p>',
                hi: '<p><b>क्योटो प्रोटोकॉल (1997, 2005 में लागू)</b> ऊपर से नीचे था: इसने "साझी किंतु विभेदित ज़िम्मेदारियों" के सिद्धांत पर <b>केवल विकसित (Annex I) देशों के लिए बाध्यकारी उत्सर्जन कटौती</b> तय की। भारत और चीन जैसे विकासशील देशों पर बाध्यकारी लक्ष्य नहीं थे। इसमें बाज़ार उपकरण थे: <b>स्वच्छ विकास तंत्र (CDM)</b>, संयुक्त कार्यान्वयन और उत्सर्जन व्यापार। <b>पेरिस समझौता (2015)</b> नीचे से ऊपर है: <b>हर देश</b> अपने लक्ष्य स्वयं तय करता है, जिन्हें <b>राष्ट्रीय स्तर पर निर्धारित योगदान (NDCs)</b> कहते हैं, और प्रगति बताता है। इसका लक्ष्य तापन को पूर्व-औद्योगिक स्तर से <b>2°C से काफ़ी नीचे</b> रखना और <b>1.5°C</b> का प्रयास है। रियो+20 (2012) से वह प्रक्रिया शुरू हुई जिससे 2015 में <b>SDG (17 लक्ष्य, 169 उप-लक्ष्य)</b> बने, जिन्होंने 8 MDG की जगह ली।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Chronology line: <b>Ramsar 1971 → Stockholm 1972 → CITES 1973 → Vienna 1985 → Montreal 1987 → Basel 1989 → Rio 1992 → Kyoto 1997 → Paris 2015 → Kigali 2016</b>. Subjects: Ramsar — wetlands; CITES — wildlife trade; Basel — hazardous waste; Montreal — ozone; Kigali — HFCs; Cartagena — biosafety; Nagoya — benefit-sharing. Stockholm → UNEP (Nairobi) and 5 June. Kyoto = binding only on developed countries; Paris = NDCs for all, well below 2°C, aim 1.5°C. In a long answer, draw the timeline and the family tree, then evaluate: which agreements worked (Montreal is often called the most successful) and why.</p>',
                hi: '<p>कालक्रम रेखा: <b>रामसर 1971 → स्टॉकहोम 1972 → CITES 1973 → वियना 1985 → मॉन्ट्रियल 1987 → बेसल 1989 → रियो 1992 → क्योटो 1997 → पेरिस 2015 → किगाली 2016</b>। विषय: रामसर — आर्द्रभूमि; CITES — वन्यजीव व्यापार; बेसल — ख़तरनाक कचरा; मॉन्ट्रियल — ओज़ोन; किगाली — HFC; कार्टाजेना — जैव सुरक्षा; नागोया — लाभ-साझेदारी। स्टॉकहोम → UNEP (नैरोबी) और 5 जून। क्योटो = केवल विकसित देशों पर बाध्यकारी; पेरिस = सबके लिए NDC, 2°C से काफ़ी नीचे, लक्ष्य 1.5°C। लंबे उत्तर में समय-रेखा और वंश-वृक्ष बनाएँ, फिर मूल्यांकन करें: कौन-से समझौते सफल रहे (मॉन्ट्रियल को प्रायः सबसे सफल कहा जाता है) और क्यों।</p>' } }
    ],
    diagrams: [
      { title: { en: 'Timeline of major environmental agreements', hi: 'प्रमुख पर्यावरण समझौतों की समय-रेखा' },
        svg: `<svg class="dg" viewBox="0 0 400 430" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="80" y1="16" x2="80" y2="418"/>
<g><circle class="F1" cx="80" cy="24" r="5"/><text class="tb" x="68" y="28" text-anchor="end">1971</text><text class="t" x="94" y="28">Ramsar — wetlands</text></g>
<g><circle class="F1" cx="80" cy="54" r="5"/><text class="tb" x="68" y="58" text-anchor="end">1972</text><text class="t" x="94" y="58">Stockholm — UNEP, 5 June</text></g>
<g><circle class="F1" cx="80" cy="84" r="5"/><text class="tb" x="68" y="88" text-anchor="end">1973</text><text class="t" x="94" y="88">CITES — wildlife trade</text></g>
<g><circle class="F1" cx="80" cy="114" r="5"/><text class="tb" x="68" y="118" text-anchor="end">1979</text><text class="t" x="94" y="118">Bonn (CMS) — migratory species</text></g>
<g><circle class="F1" cx="80" cy="144" r="5"/><text class="tb" x="68" y="148" text-anchor="end">1985</text><text class="t" x="94" y="148">Vienna Convention — ozone</text></g>
<g><circle class="F1" cx="80" cy="174" r="5"/><text class="tb" x="68" y="178" text-anchor="end">1987</text><text class="t" x="94" y="178">Montreal Protocol; Brundtland</text></g>
<g><circle class="F1" cx="80" cy="204" r="5"/><text class="tb" x="68" y="208" text-anchor="end">1989</text><text class="t" x="94" y="208">Basel — hazardous waste</text></g>
<g><circle class="F4" cx="80" cy="234" r="6"/><text class="tb" x="68" y="238" text-anchor="end">1992</text><text class="tb" x="94" y="238">Rio Earth Summit: UNFCCC, CBD</text></g>
<g><circle class="F1" cx="80" cy="264" r="5"/><text class="tb" x="68" y="268" text-anchor="end">1997</text><text class="t" x="94" y="268">Kyoto Protocol (in force 2005)</text></g>
<g><circle class="F1" cx="80" cy="294" r="5"/><text class="tb" x="68" y="298" text-anchor="end">2000</text><text class="t" x="94" y="298">Cartagena — biosafety</text></g>
<g><circle class="F1" cx="80" cy="324" r="5"/><text class="tb" x="68" y="328" text-anchor="end">2010</text><text class="t" x="94" y="328">Nagoya — benefit-sharing</text></g>
<g><circle class="F4" cx="80" cy="354" r="6"/><text class="tb" x="68" y="358" text-anchor="end">2015</text><text class="tb" x="94" y="358">Paris Agreement; SDGs</text></g>
<g><circle class="F1" cx="80" cy="384" r="5"/><text class="tb" x="68" y="388" text-anchor="end">2016</text><text class="t" x="94" y="388">Kigali Amendment — HFCs</text></g>
<text class="ts" x="94" y="412">Ozone, climate and biodiversity lines all run through Rio</text>
</svg>`,
        caption: { en: 'Read from top to bottom for chronology questions. Rio 1992 and Paris 2015 are the two big milestones.', hi: 'कालक्रम प्रश्नों के लिए ऊपर से नीचे पढ़ें। रामसर (आर्द्रभूमि), स्टॉकहोम (UNEP, 5 जून), CITES (वन्यजीव व्यापार), बॉन (प्रवासी प्रजातियाँ), वियना (ओज़ोन), मॉन्ट्रियल, बेसल (ख़तरनाक कचरा), रियो (UNFCCC, CBD), क्योटो, कार्टाजेना (जैव सुरक्षा), नागोया (लाभ-साझेदारी), पेरिस और SDG, किगाली (HFC)। रियो 1992 और पेरिस 2015 दो बड़े पड़ाव हैं।' } },
      { title: { en: 'Family tree: conventions and their protocols', hi: 'वंश-वृक्ष: अभिसमय और उनके प्रोटोकॉल' },
        svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="68" y="20" text-anchor="middle">Ozone</text><text class="tb" x="200" y="20" text-anchor="middle">Climate</text><text class="tb" x="332" y="20" text-anchor="middle">Biodiversity</text>
<rect class="f5 ln" x="12" y="32" width="112" height="44" rx="8"/><text class="t" x="68" y="52" text-anchor="middle">Vienna</text><text class="ts" x="68" y="66" text-anchor="middle">Convention 1985</text>
<rect class="f5 ln" x="144" y="32" width="112" height="44" rx="8"/><text class="t" x="200" y="52" text-anchor="middle">UNFCCC</text><text class="ts" x="200" y="66" text-anchor="middle">1992 (Rio)</text>
<rect class="f5 ln" x="276" y="32" width="112" height="44" rx="8"/><text class="t" x="332" y="52" text-anchor="middle">CBD</text><text class="ts" x="332" y="66" text-anchor="middle">1992 (Rio)</text>
<path class="ln" d="M68 78 L68 106" marker-end="url(#arr)"/><path class="ln" d="M200 78 L200 106" marker-end="url(#arr)"/><path class="ln" d="M332 78 L332 106" marker-end="url(#arr)"/>
<rect class="f1 ln" x="12" y="110" width="112" height="44" rx="8"/><text class="t" x="68" y="130" text-anchor="middle">Montreal</text><text class="ts" x="68" y="144" text-anchor="middle">Protocol 1987</text>
<rect class="f1 ln" x="144" y="110" width="112" height="44" rx="8"/><text class="t" x="200" y="130" text-anchor="middle">Kyoto</text><text class="ts" x="200" y="144" text-anchor="middle">Protocol 1997</text>
<rect class="f1 ln" x="276" y="110" width="112" height="44" rx="8"/><text class="t" x="332" y="130" text-anchor="middle">Cartagena</text><text class="ts" x="332" y="144" text-anchor="middle">2000 · biosafety</text>
<path class="ln" d="M68 156 L68 184" marker-end="url(#arr)"/><path class="ln" d="M200 156 L200 184" marker-end="url(#arr)"/><path class="ln" d="M332 156 L332 184" marker-end="url(#arr)"/>
<rect class="f2 ln" x="12" y="188" width="112" height="44" rx="8"/><text class="t" x="68" y="208" text-anchor="middle">Kigali</text><text class="ts" x="68" y="222" text-anchor="middle">2016 · HFCs</text>
<rect class="f2 ln" x="144" y="188" width="112" height="44" rx="8"/><text class="t" x="200" y="208" text-anchor="middle">Paris</text><text class="ts" x="200" y="222" text-anchor="middle">2015 · COP-21</text>
<rect class="f2 ln" x="276" y="188" width="112" height="44" rx="8"/><text class="t" x="332" y="208" text-anchor="middle">Nagoya</text><text class="ts" x="332" y="222" text-anchor="middle">2010 · ABS</text>
<text class="ts" x="200" y="256" text-anchor="middle">Top row = parent convention; below = later instruments</text>
</svg>`,
        caption: { en: 'Each later instrument works under a parent convention: Montreal and its Kigali Amendment under Vienna; Kyoto and Paris under the UNFCCC; Cartagena and Nagoya under the CBD. ABS = access and benefit-sharing.', hi: 'हर बाद वाला उपकरण किसी मूल अभिसमय के अंतर्गत है: ओज़ोन (Ozone) — वियना → मॉन्ट्रियल → किगाली (HFC); जलवायु (Climate) — UNFCCC → क्योटो → पेरिस; जैव विविधता (Biodiversity) — CBD → कार्टाजेना (जैव सुरक्षा) → नागोया (ABS = पहुँच और लाभ-साझेदारी)।' } }
    ],
    mistakes: [
      { en: 'Listing the Kyoto Protocol as a Rio 1992 outcome. Rio gave UNFCCC; Kyoto came in 1997 under it.', hi: 'क्योटो प्रोटोकॉल को रियो 1992 का परिणाम बताना। रियो से UNFCCC आया; क्योटो 1997 में उसके अंतर्गत आया।' },
      { en: 'Saying Kyoto bound India and China. It bound only developed (Annex I) countries.', hi: 'यह कहना कि क्योटो भारत और चीन पर बाध्यकारी था। यह केवल विकसित (Annex I) देशों पर बाध्यकारी था।' },
      { en: 'Linking Kigali with ozone-depleting CFCs. Kigali targets HFCs, which do not deplete ozone but warm the climate.', hi: 'किगाली को ओज़ोन-क्षयकारी CFC से जोड़ना। किगाली HFC को लक्ष्य करता है, जो ओज़ोन क्षय नहीं करते पर जलवायु को गर्म करते हैं।' }
    ],
    check: [
      { q: { en: 'Which conference created UNEP?', hi: 'किस सम्मेलन से UNEP बना?' }, a: { en: 'Stockholm, 1972.', hi: 'स्टॉकहोम, 1972।' } },
      { q: { en: 'Subject of the Basel Convention?', hi: 'बेसल अभिसमय का विषय?' }, a: { en: 'Transboundary movement of hazardous wastes.', hi: 'ख़तरनाक कचरे की सीमापार आवाजाही।' } },
      { q: { en: 'Under which convention is the Nagoya Protocol?', hi: 'नागोया प्रोटोकॉल किस अभिसमय के अंतर्गत है?' }, a: { en: 'Convention on Biological Diversity (CBD).', hi: 'जैव विविधता अभिसमय (CBD)।' } },
      { q: { en: 'What are NDCs?', hi: 'NDC क्या हैं?' }, a: { en: 'Nationally Determined Contributions — each country’s own climate targets under Paris.', hi: 'राष्ट्रीय स्तर पर निर्धारित योगदान — पेरिस के अंतर्गत हर देश के अपने जलवायु लक्ष्य।' } }
    ]
  },

  'g4-t7': {
    level: 3,
    minutes: 35,
    before: { en: 'Revise the conventions (topic 6) and the Bhopal disaster (topic 4) — India’s laws were often a response to them.', hi: 'अभिसमय (विषय 6) और भोपाल आपदा (विषय 4) दोहराएँ — भारत के कानून प्रायः इन्हीं की प्रतिक्रिया में बने।' },
    goals: [
      { en: 'Arrange India’s main environmental Acts in chronological order with their purpose.', hi: 'भारत के मुख्य पर्यावरण अधिनियमों को उद्देश्य सहित कालक्रम में रख सकेंगे।' },
      { en: 'Explain the constitutional provisions and the role of people’s movements.', hi: 'संवैधानिक प्रावधान और जन-आंदोलनों की भूमिका समझा सकेंगे।' },
      { en: 'Describe the EIA process step by step with a flow chart.', hi: 'प्रवाह चार्ट के साथ EIA प्रक्रिया क्रमशः बता सकेंगे।' },
      { en: 'Define sustainable development and explain its three pillars.', hi: 'संधारणीय विकास की परिभाषा देकर उसके तीन स्तंभ समझा सकेंगे।' }
    ],
    steps: [
      { title: { en: 'From a tragedy to an umbrella law', hi: 'त्रासदी से छत्र कानून तक' },
        body: { en: '<p>India’s environmental law grew in waves, each answering a problem. After the Stockholm Conference (1972), India passed the <b>Wildlife (Protection) Act, 1972</b>, then the <b>Water Act, 1974</b>, which set up pollution control boards, the <b>Forest (Conservation) Act, 1980</b>, and the <b>Air Act, 1981</b>. Then came the Bhopal gas tragedy of December 1984. It showed that scattered laws could not handle a disaster of that kind, so Parliament passed the <b>Environment (Protection) Act, 1986</b> — an <b>umbrella Act</b> giving the Centre wide powers to set standards, regulate industries and issue notifications (the EIA notifications are made under it). Later came the <b>Biological Diversity Act, 2002</b> and the <b>National Green Tribunal Act, 2010</b>.</p>',
                hi: '<p>भारत का पर्यावरण कानून लहरों में बढ़ा, हर लहर किसी समस्या का उत्तर थी। स्टॉकहोम सम्मेलन (1972) के बाद भारत ने <b>वन्यजीव (संरक्षण) अधिनियम, 1972</b> पारित किया, फिर <b>जल अधिनियम, 1974</b> जिसने प्रदूषण नियंत्रण बोर्ड बनाए, <b>वन (संरक्षण) अधिनियम, 1980</b>, और <b>वायु अधिनियम, 1981</b>। फिर दिसंबर 1984 में भोपाल गैस त्रासदी हुई। इसने दिखाया कि बिखरे कानून ऐसी आपदा नहीं सँभाल सकते, इसलिए संसद ने <b>पर्यावरण (संरक्षण) अधिनियम, 1986</b> पारित किया — एक <b>छत्र (umbrella) अधिनियम</b> जो केंद्र को मानक तय करने, उद्योगों को नियंत्रित करने और अधिसूचनाएँ जारी करने की व्यापक शक्ति देता है (EIA अधिसूचनाएँ इसी के अंतर्गत हैं)। बाद में <b>जैव विविधता अधिनियम, 2002</b> और <b>राष्ट्रीय हरित अधिकरण अधिनियम, 2010</b> आए।</p>' } },
      { title: { en: 'The Constitution and the courts', hi: 'संविधान और न्यायालय' },
        body: { en: '<p>The original Constitution of 1950 said little about the environment. The <b>42nd Amendment (1976)</b> added two articles: <b>Article 48A</b> — a Directive Principle that the State shall protect and improve the environment and safeguard forests and wildlife; and <b>Article 51A(g)</b> — a Fundamental Duty of every citizen to protect the natural environment, including forests, lakes, rivers and wildlife. Courts later read the right to a clean environment into the right to life (Article 21). The <b>National Green Tribunal (2010)</b> is a specialised court for environmental cases, giving faster decisions. So protection rests on three legs: law, Constitution and courts.</p>',
                hi: '<p>1950 के मूल संविधान में पर्यावरण पर बहुत कम था। <b>42वें संशोधन (1976)</b> ने दो अनुच्छेद जोड़े: <b>अनुच्छेद 48A</b> — नीति-निदेशक तत्व कि राज्य पर्यावरण की रक्षा व सुधार करेगा और वनों व वन्यजीवों को सुरक्षित रखेगा; और <b>अनुच्छेद 51A(g)</b> — हर नागरिक का मौलिक कर्तव्य कि वह वन, झील, नदी और वन्यजीव सहित प्राकृतिक पर्यावरण की रक्षा करे। बाद में न्यायालयों ने स्वच्छ पर्यावरण के अधिकार को जीवन के अधिकार (अनुच्छेद 21) का भाग माना। <b>राष्ट्रीय हरित अधिकरण (2010)</b> पर्यावरणीय मामलों का विशेष न्यायालय है, जो तेज़ निर्णय देता है। अतः संरक्षण तीन पायों पर टिका है: कानून, संविधान और न्यायालय।</p>' } },
      { title: { en: 'People’s movements and programmes', hi: 'जन-आंदोलन और कार्यक्रम' },
        body: { en: '<p>Laws were pushed forward by ordinary people. The <b>Chipko movement</b> began in <b>1973 in Chamoli</b> (now Uttarakhand), when villagers, many of them women such as Gaura Devi, hugged trees to stop felling; Chandi Prasad Bhatt and Sunderlal Bahuguna were its leaders. Its southern echo was <b>Appiko</b> (1983, Karnataka). The <b>Silent Valley</b> campaign in Kerala saved a rainforest from a dam, and the <b>Narmada Bachao Andolan</b> (Medha Patkar) raised questions of displacement by big dams. Government programmes include <b>Project Tiger (1973)</b>, <b>Project Elephant (1992)</b>, and the <b>National Action Plan on Climate Change (2008)</b> with <b>8 national missions</b>, such as the National Solar Mission.</p>',
                hi: '<p>कानूनों को आम लोगों ने आगे बढ़ाया। <b>चिपको आंदोलन</b> <b>1973 में चमोली</b> (अब उत्तराखंड) में शुरू हुआ, जब ग्रामीणों ने, जिनमें गौरा देवी जैसी अनेक महिलाएँ थीं, कटाई रोकने के लिए पेड़ों से चिपककर उन्हें बचाया; चंडी प्रसाद भट्ट और सुंदरलाल बहुगुणा इसके नेता थे। इसकी दक्षिणी गूँज <b>अप्पिको</b> (1983, कर्नाटक) थी। केरल के <b>साइलेंट वैली</b> अभियान ने एक वर्षावन को बाँध से बचाया, और <b>नर्मदा बचाओ आंदोलन</b> (मेधा पाटकर) ने बड़े बाँधों से विस्थापन के प्रश्न उठाए। सरकारी कार्यक्रमों में <b>प्रोजेक्ट टाइगर (1973)</b>, <b>प्रोजेक्ट एलीफ़ेंट (1992)</b>, और <b>जलवायु परिवर्तन पर राष्ट्रीय कार्य योजना (2008)</b> जिसके <b>8 राष्ट्रीय मिशन</b> हैं, जैसे राष्ट्रीय सौर मिशन।</p>' } },
      { title: { en: 'EIA: look before you leap', hi: 'EIA: कूदने से पहले देखो' },
        body: { en: '<p>Before a dam, mine, highway or factory is approved, we should ask: what will it do to air, water, forests, wildlife and people? An <b>Environmental Impact Assessment (EIA)</b> answers this before the decision is taken. India’s first EIA notification under the EPA came in <b>1994</b> and was revised in <b>2006</b>; under it, <b>Category A</b> projects are cleared by the Centre and <b>Category B</b> by a State-level authority. Follow Diagram 1: <b>screening</b> (does the project need EIA?) → <b>scoping</b> (which impacts to study) → baseline data and impact prediction → mitigation plan → <b>public hearing</b> → final EIA report → appraisal and <b>decision</b> → <b>monitoring</b> during construction and operation. Screening is the first step; monitoring the last.</p>',
                hi: '<p>किसी बाँध, खदान, राजमार्ग या कारखाने को स्वीकृति देने से पहले पूछना चाहिए: इसका वायु, जल, वन, वन्यजीव और लोगों पर क्या प्रभाव होगा? <b>पर्यावरण प्रभाव आकलन (EIA)</b> निर्णय से पहले इसका उत्तर देता है। EPA के अंतर्गत भारत की पहली EIA अधिसूचना <b>1994</b> में आई और <b>2006</b> में संशोधित हुई; इसके अंतर्गत <b>श्रेणी A</b> परियोजनाओं को केंद्र और <b>श्रेणी B</b> को राज्य-स्तरीय प्राधिकरण स्वीकृति देता है। आरेख 1 देखें: <b>स्क्रीनिंग</b> (क्या परियोजना को EIA चाहिए?) → <b>स्कोपिंग</b> (किन प्रभावों का अध्ययन) → आधार आँकड़े और प्रभाव पूर्वानुमान → शमन योजना → <b>जन सुनवाई</b> → अंतिम EIA रिपोर्ट → मूल्यांकन और <b>निर्णय</b> → निर्माण व संचालन के दौरान <b>निगरानी</b>। स्क्रीनिंग पहला चरण है; निगरानी अंतिम।</p>' } },
      { title: { en: 'Sustainable development', hi: 'संधारणीय विकास' },
        body: { en: '<p>The <b>Brundtland Report (1987), "Our Common Future"</b>, gave the most quoted definition: sustainable development is "development that meets the needs of the present without compromising the ability of future generations to meet their own needs". Think of a family that lives on the interest of its savings, not the principal: it can go on forever. Look at Diagram 2: development is sustainable only where three pillars overlap — <b>environment</b> (protect natural capital), <b>society</b> (equity, health, education) and <b>economy</b> (jobs, income). Environment + society alone is "bearable", environment + economy "viable", society + economy "equitable"; only all three together are <b>sustainable</b>. The SDGs (17 goals) are today’s working plan of this idea.</p>',
                hi: '<p><b>ब्रंटलैंड रिपोर्ट (1987), "हमारा साझा भविष्य"</b>, ने सबसे अधिक उद्धृत परिभाषा दी: संधारणीय विकास "वह विकास है जो भविष्य की पीढ़ियों की अपनी आवश्यकताएँ पूरी करने की क्षमता से समझौता किए बिना वर्तमान की आवश्यकताएँ पूरी करे"। उस परिवार की तरह सोचें जो अपनी बचत के मूलधन पर नहीं, ब्याज पर जीता है: वह सदा चल सकता है। आरेख 2 देखें: विकास तभी संधारणीय है जब तीन स्तंभ मिलें — <b>पर्यावरण</b> (प्राकृतिक पूँजी की रक्षा), <b>समाज</b> (समता, स्वास्थ्य, शिक्षा) और <b>अर्थव्यवस्था</b> (रोज़गार, आय)। केवल पर्यावरण + समाज "सहनीय (bearable)", पर्यावरण + अर्थव्यवस्था "व्यवहार्य (viable)", समाज + अर्थव्यवस्था "न्यायसंगत (equitable)"; तीनों मिलकर ही <b>संधारणीय</b>। SDG (17 लक्ष्य) आज इस विचार की कार्य-योजना हैं।</p>' } },
      { title: { en: 'Remember this in the exam', hi: 'परीक्षा के लिए याद रखें' },
        body: { en: '<p>Order of Acts: <b>Wildlife 1972 → Water 1974 → Forest 1980 → Air 1981 → EPA 1986 → Biodiversity 2002 → NGT 2010</b> (Diagram 3). EPA 1986 = umbrella Act after Bhopal. <b>42nd Amendment 1976: Articles 48A and 51A(g)</b>. Chipko 1973 Chamoli; Appiko 1983 Karnataka. EIA notification <b>1994, revised 2006</b>; screening first, monitoring last; public hearing is the people’s stage. NAPCC 2008, 8 missions. Brundtland 1987 defined sustainable development. In a long answer on EIA, draw the flow chart, then critically discuss weaknesses — poor baseline data, consultants paid by the project proponent, weak public hearings and weak monitoring.</p>',
                hi: '<p>अधिनियमों का क्रम: <b>वन्यजीव 1972 → जल 1974 → वन 1980 → वायु 1981 → EPA 1986 → जैव विविधता 2002 → NGT 2010</b> (आरेख 3)। EPA 1986 = भोपाल के बाद छत्र अधिनियम। <b>42वाँ संशोधन 1976: अनुच्छेद 48A और 51A(g)</b>। चिपको 1973 चमोली; अप्पिको 1983 कर्नाटक। EIA अधिसूचना <b>1994, संशोधित 2006</b>; स्क्रीनिंग पहला, निगरानी अंतिम; जन सुनवाई जनता का चरण है। NAPCC 2008, 8 मिशन। ब्रंटलैंड 1987 ने संधारणीय विकास परिभाषित किया। EIA पर लंबे उत्तर में प्रवाह चार्ट बनाएँ, फिर कमज़ोरियों की आलोचनात्मक चर्चा करें — कमज़ोर आधार आँकड़े, परियोजना प्रस्तावक द्वारा भुगतान पाने वाले सलाहकार, कमज़ोर जन सुनवाई और कमज़ोर निगरानी।</p>' } }
    ],
    diagrams: [
      { title: { en: 'EIA process (flow chart)', hi: 'EIA प्रक्रिया (प्रवाह चार्ट)' },
        svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<rect class="f1 ln" x="20" y="16" width="160" height="40" rx="8"/><text class="tb" x="100" y="34" text-anchor="middle">1 Screening</text><text class="ts" x="100" y="48" text-anchor="middle">is EIA needed?</text>
<rect class="f1 ln" x="20" y="84" width="160" height="40" rx="8"/><text class="tb" x="100" y="102" text-anchor="middle">2 Scoping</text><text class="ts" x="100" y="116" text-anchor="middle">which impacts to study</text>
<rect class="f3 ln" x="20" y="152" width="160" height="40" rx="8"/><text class="tb" x="100" y="170" text-anchor="middle">3 Baseline data,</text><text class="ts" x="100" y="184" text-anchor="middle">impact prediction</text>
<rect class="f3 ln" x="20" y="220" width="160" height="40" rx="8"/><text class="tb" x="100" y="238" text-anchor="middle">4 Mitigation plan</text><text class="ts" x="100" y="252" text-anchor="middle">(management plan)</text>
<rect class="f2 ln" x="220" y="220" width="160" height="40" rx="8"/><text class="tb" x="300" y="238" text-anchor="middle">5 Public hearing</text><text class="ts" x="300" y="252" text-anchor="middle">people’s views</text>
<rect class="f2 ln" x="220" y="152" width="160" height="40" rx="8"/><text class="tb" x="300" y="176" text-anchor="middle">6 Final EIA report</text>
<rect class="f4 ln" x="220" y="84" width="160" height="40" rx="8"/><text class="tb" x="300" y="102" text-anchor="middle">7 Appraisal and</text><text class="ts" x="300" y="116" text-anchor="middle">decision (clearance)</text>
<rect class="f5 ln" x="220" y="16" width="160" height="40" rx="8"/><text class="tb" x="300" y="34" text-anchor="middle">8 Monitoring</text><text class="ts" x="300" y="48" text-anchor="middle">during construction</text>
<path class="ln" d="M100 58 L100 82" marker-end="url(#arr)"/><path class="ln" d="M100 126 L100 150" marker-end="url(#arr)"/><path class="ln" d="M100 194 L100 218" marker-end="url(#arr)"/>
<path class="ln" d="M182 240 L218 240" marker-end="url(#arr)"/>
<path class="ln" d="M300 218 L300 194" marker-end="url(#arr)"/><path class="ln" d="M300 150 L300 126" marker-end="url(#arr)"/><path class="ln" d="M300 82 L300 58" marker-end="url(#arr)"/>
<text class="ts" x="200" y="284" text-anchor="middle">EIA Notification 1994, revised 2006 (under EPA 1986)</text>
</svg>`,
        caption: { en: 'Read down the left column and up the right: screening → scoping → baseline and prediction → mitigation plan → public hearing → final report → appraisal and decision → monitoring.', hi: 'बाएँ स्तंभ में नीचे और दाएँ में ऊपर पढ़ें: Screening = स्क्रीनिंग → Scoping = स्कोपिंग → Baseline data = आधार आँकड़े व प्रभाव पूर्वानुमान → Mitigation plan = शमन योजना → Public hearing = जन सुनवाई → Final EIA report = अंतिम रिपोर्ट → Appraisal and decision = मूल्यांकन व निर्णय → Monitoring = निगरानी।' } },
      { title: { en: 'Three pillars of sustainable development', hi: 'संधारणीय विकास के तीन स्तंभ' },
        svg: `<svg class="dg" viewBox="0 0 400 290" xmlns="http://www.w3.org/2000/svg">
<circle class="f2" cx="200" cy="100" r="78"/><circle class="f1" cx="150" cy="186" r="78"/><circle class="f3" cx="250" cy="186" r="78"/>
<circle class="ln" cx="200" cy="100" r="78"/><circle class="ln" cx="150" cy="186" r="78"/><circle class="ln" cx="250" cy="186" r="78"/>
<text class="tb" x="200" y="62" text-anchor="middle">Environment</text>
<text class="tb" x="110" y="222" text-anchor="middle">Society</text>
<text class="tb" x="290" y="222" text-anchor="middle">Economy</text>
<text class="ts" x="148" y="132" text-anchor="middle">Bearable</text>
<text class="ts" x="252" y="132" text-anchor="middle">Viable</text>
<text class="ts" x="200" y="232" text-anchor="middle">Equitable</text>
<text class="tb" x="200" y="160" text-anchor="middle">Sustainable</text>
<text class="ts" x="200" y="284" text-anchor="middle">Brundtland (1987): needs of present without harming future</text>
</svg>`,
        caption: { en: 'Development is sustainable only where environmental, social and economic goals all overlap. Two pillars alone give a bearable, viable or equitable outcome, but not a sustainable one.', hi: 'विकास तभी संधारणीय (Sustainable) है जब पर्यावरण (Environment), समाज (Society) और अर्थव्यवस्था (Economy) तीनों मिलें। केवल दो से सहनीय (Bearable — पर्यावरण+समाज), व्यवहार्य (Viable — पर्यावरण+अर्थव्यवस्था) या न्यायसंगत (Equitable — समाज+अर्थव्यवस्था) परिणाम मिलता है, संधारणीय नहीं।' } },
      { title: { en: 'Timeline of India’s environmental Acts', hi: 'भारत के पर्यावरण अधिनियमों की समय-रेखा' },
        svg: `<svg class="dg" viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="16" y1="110" x2="388" y2="110"/>
<circle class="F2" cx="30" cy="110" r="6"/><text class="tb" x="30" y="94" text-anchor="middle">1972</text><text class="ts" x="30" y="132" text-anchor="middle">Wildlife</text>
<circle class="F1" cx="82" cy="110" r="6"/><text class="tb" x="82" y="80" text-anchor="middle">1974</text><text class="ts" x="82" y="146" text-anchor="middle">Water</text>
<circle class="F2" cx="134" cy="110" r="6"/><text class="tb" x="134" y="94" text-anchor="middle">1980</text><text class="ts" x="134" y="132" text-anchor="middle">Forest</text>
<circle class="F1" cx="186" cy="110" r="6"/><text class="tb" x="186" y="80" text-anchor="middle">1981</text><text class="ts" x="186" y="146" text-anchor="middle">Air</text>
<circle class="F4" cx="248" cy="110" r="8"/><text class="tb" x="248" y="94" text-anchor="middle">1986</text><text class="tb" x="248" y="132" text-anchor="middle">EPA</text><text class="ts" x="248" y="146" text-anchor="middle">umbrella Act</text>
<circle class="F2" cx="310" cy="110" r="6"/><text class="tb" x="310" y="80" text-anchor="middle">2002</text><text class="ts" x="310" y="160" text-anchor="middle">Biodiversity</text>
<circle class="F3" cx="366" cy="110" r="6"/><text class="tb" x="366" y="94" text-anchor="middle">2010</text><text class="ts" x="366" y="132" text-anchor="middle">NGT</text>
<text class="ts" x="248" y="40" text-anchor="middle">Bhopal gas tragedy, Dec 1984</text>
<path class="hot" d="M248 46 L248 70" marker-end="url(#arr)"/>
<text class="ts" x="16" y="196">Also: 42nd Amendment 1976 — Art. 48A, 51A(g)</text>
</svg>`,
        caption: { en: 'Order of the main Acts. The Environment (Protection) Act 1986 followed the Bhopal tragedy and serves as the umbrella law.', hi: 'मुख्य अधिनियमों का क्रम: वन्यजीव (Wildlife) 1972, जल (Water) 1974, वन (Forest) 1980, वायु (Air) 1981, पर्यावरण संरक्षण (EPA) 1986 — भोपाल त्रासदी के बाद छत्र कानून, जैव विविधता (Biodiversity) 2002, राष्ट्रीय हरित अधिकरण (NGT) 2010। साथ में 42वाँ संशोधन 1976 — अनुच्छेद 48A, 51A(g)।' } }
    ],
    mistakes: [
      { en: 'Placing the Air Act before the Water Act. Water came first (1974), Air later (1981).', hi: 'वायु अधिनियम को जल अधिनियम से पहले रखना। जल पहले (1974), वायु बाद में (1981)।' },
      { en: 'Thinking public hearing is the first EIA step. Screening is first; public hearing comes after the draft report.', hi: 'जन सुनवाई को EIA का पहला चरण मानना। स्क्रीनिंग पहला है; जन सुनवाई प्रारूप रिपोर्ट के बाद आती है।' },
      { en: 'Attributing Articles 48A/51A(g) to the original Constitution. They were added by the 42nd Amendment (1976).', hi: 'अनुच्छेद 48A/51A(g) को मूल संविधान का भाग मानना। ये 42वें संशोधन (1976) से जुड़े।' }
    ],
    check: [
      { q: { en: 'Why is EPA 1986 called an umbrella Act?', hi: 'EPA 1986 को छत्र अधिनियम क्यों कहते हैं?' }, a: { en: 'It gives the Centre broad powers covering all aspects of environment and links the separate laws.', hi: 'यह केंद्र को पर्यावरण के सभी पहलुओं पर व्यापक शक्ति देता है और अलग-अलग कानूनों को जोड़ता है।' } },
      { q: { en: 'Where and when did Chipko begin?', hi: 'चिपको कहाँ और कब शुरू हुआ?' }, a: { en: 'Chamoli (Uttarakhand), 1973.', hi: 'चमोली (उत्तराखंड), 1973।' } },
      { q: { en: 'First and last steps of EIA?', hi: 'EIA का पहला और अंतिम चरण?' }, a: { en: 'Screening first; monitoring last.', hi: 'पहला स्क्रीनिंग; अंतिम निगरानी।' } },
      { q: { en: 'Title of the Brundtland Report?', hi: 'ब्रंटलैंड रिपोर्ट का शीर्षक?' }, a: { en: '"Our Common Future" (1987).', hi: '"हमारा साझा भविष्य" (Our Common Future, 1987)।' } }
    ]
  }
});

Object.assign(window.NETDATA.qlevel, {
  'g4-q1': 1, 'g4-q2': 1, 'g4-q3': 2, 'g4-q4': 3, 'g4-q5': 1, 'g4-q6': 2, 'g4-q7': 2, 'g4-q8': 3, 'g4-q9': 1,
  'g4-q10': 3, 'g4-q11': 1, 'g4-q12': 2, 'g4-q13': 3, 'g4-q14': 3, 'g4-q15': 1, 'g4-q16': 3, 'g4-q17': 2,
  'g4-q18': 3, 'g4-q19': 3, 'g4-q20': 1, 'g4-q21': 2, 'g4-q22': 1
});
