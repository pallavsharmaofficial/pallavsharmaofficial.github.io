window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'g5',
  paper: 2,
  code: 'Unit V',
  title: { en: 'Population and Settlement Geography', hi: 'जनसंख्या एवं अधिवास भूगोल' },
  tier: 2,
  weight: { en: '~8–10 questions (model–author–year heavy)', hi: '~8–10 प्रश्न (मॉडल–लेखक–वर्ष पर अधिक)' },
  hours: 5,
  overview: {
    en: 'This unit covers how many people live where and why (distribution, density, growth), population theories (Malthus, demographic transition, optimum population), migration models, population composition and Census of India facts, and then settlements — rural settlement types and patterns, urbanisation, central place theory, rank-size rule, primate city and urban structure models. NTA loves match-the-list on model–author–year, assertion–reason on DTM and Christaller, and Census 2011 figures.',
    hi: 'यह इकाई बताती है कि कितने लोग कहाँ और क्यों रहते हैं (वितरण, घनत्व, वृद्धि), जनसंख्या सिद्धांत (माल्थस, जनांकिकीय संक्रमण, अनुकूलतम जनसंख्या), प्रवास मॉडल, जनसंख्या संघटन और भारत की जनगणना के तथ्य, और फिर अधिवास — ग्रामीण अधिवासों के प्रकार और प्रतिरूप, नगरीकरण, केंद्रीय स्थान सिद्धांत, कोटि-आकार नियम, प्रमुख नगर (primate city) और नगरीय संरचना मॉडल। NTA मॉडल–लेखक–वर्ष पर सुमेलन, DTM और क्रिस्टालर पर अभिकथन–कारण, तथा जनगणना 2011 के आँकड़े खूब पूछता है।'
  },
  sources: [
    'R.C. Chandna — Geography of Population: Concepts, Determinants and Patterns',
    'John I. Clarke — Population Geography',
    'R.B. Mandal — Introduction to Rural Settlements',
    'Harold Carter — The Study of Urban Geography',
    'NCERT XII — Fundamentals of Human Geography; India: People and Economy',
    'Census of India 2011 — Provisional Population Totals / Primary Census Abstract'
  ],
  topics: []
});

(function () {
  var T = window.NETDATA.units.find(function (u) { return u.id === 'g5'; }).topics;

  T.push({
    id: 'g5-t1',
    title: { en: 'Population Distribution, Density, Growth & Census 2011', hi: 'जनसंख्या वितरण, घनत्व, वृद्धि एवं जनगणना 2011' },
    concept: {
      en: '<p><b>Distribution</b> = where people live; <b>density</b> = how crowded. People crowd in river plains, coasts and mild climates; deserts, high mountains, polar lands and dense forests are thinly peopled.</p><p><b>Types of density:</b><br>• <b>Arithmetic density</b> = total population ÷ total area.<br>• <b>Physiological density</b> = total population ÷ arable (cultivable) land — shows pressure on farmland.<br>• <b>Agricultural density</b> = agricultural population ÷ arable land.</p><p><b>Growth:</b> natural growth = births − deaths; actual growth = births − deaths + in-migration − out-migration. Doubling time ≈ 70 ÷ growth rate (%).</p><p><b>India’s growth phases:</b> 1901–1921 stagnant; <b>1921</b> = “year of the great divide” (after it population never fell); 1921–1951 steady growth; 1951–1981 rapid growth (“population explosion”); 1981–2011 high but slowing growth.</p><p><b>Census of India 2011 (key figures):</b> population about 121 crore; decadal growth <b>17.7%</b> (2001–11); density <b>382</b> persons/km²; sex ratio <b>943</b> females per 1,000 males; literacy <b>74.04%</b> (provisional figure, most quoted); urban share 31.16%. Most populous state Uttar Pradesh, least Sikkim. Highest density (state) Bihar, lowest Arunachal Pradesh. Highest sex ratio Kerala (1084), lowest Haryana (879). Highest literacy Kerala, lowest Bihar. Nagaland showed negative growth in 2001–11. Most urbanised state Goa, least Himachal Pradesh.</p>',
      hi: '<p><b>वितरण</b> = लोग कहाँ रहते हैं; <b>घनत्व</b> = कितनी भीड़ है। लोग नदी मैदानों, तटों और मृदु जलवायु में अधिक बसते हैं; मरुस्थल, ऊँचे पर्वत, ध्रुवीय भूमि और घने वन विरल बसे हैं।</p><p><b>घनत्व के प्रकार:</b><br>• <b>गणितीय घनत्व (Arithmetic density)</b> = कुल जनसंख्या ÷ कुल क्षेत्रफल।<br>• <b>कायिक घनत्व (Physiological density)</b> = कुल जनसंख्या ÷ कृषि योग्य भूमि — कृषि भूमि पर दबाव दिखाता है।<br>• <b>कृषि घनत्व (Agricultural density)</b> = कृषि जनसंख्या ÷ कृषि योग्य भूमि।</p><p><b>वृद्धि:</b> प्राकृतिक वृद्धि = जन्म − मृत्यु; वास्तविक वृद्धि = जन्म − मृत्यु + आप्रवास − उत्प्रवास। दोगुना होने का समय ≈ 70 ÷ वृद्धि दर (%)।</p><p><b>भारत की वृद्धि के चरण:</b> 1901–1921 स्थिर; <b>1921</b> = "महान विभाजक वर्ष" (इसके बाद जनसंख्या कभी नहीं घटी); 1921–1951 सतत वृद्धि; 1951–1981 तीव्र वृद्धि ("जनसंख्या विस्फोट"); 1981–2011 ऊँची पर घटती वृद्धि।</p><p><b>भारत की जनगणना 2011 (मुख्य आँकड़े):</b> जनसंख्या लगभग 121 करोड़; दशकीय वृद्धि <b>17.7%</b> (2001–11); घनत्व <b>382</b> व्यक्ति/वर्ग किमी; लिंगानुपात <b>943</b> महिलाएँ प्रति 1,000 पुरुष; साक्षरता <b>74.04%</b> (अनंतिम आँकड़ा, सबसे अधिक उद्धृत); नगरीय हिस्सा 31.16%। सबसे अधिक जनसंख्या उत्तर प्रदेश, सबसे कम सिक्किम। सर्वाधिक घनत्व (राज्य) बिहार, न्यूनतम अरुणाचल प्रदेश। सर्वाधिक लिंगानुपात केरल (1084), न्यूनतम हरियाणा (879)। सर्वाधिक साक्षरता केरल, न्यूनतम बिहार। 2001–11 में नागालैंड में ऋणात्मक वृद्धि हुई। सबसे अधिक नगरीकृत राज्य गोवा, सबसे कम हिमाचल प्रदेश।</p>'
    },
    keyPoints: [
      { en: 'Physiological density = population ÷ arable land (better measure of pressure than arithmetic density).', hi: 'कायिक घनत्व = जनसंख्या ÷ कृषि योग्य भूमि (गणितीय घनत्व से दबाव का बेहतर माप)।' },
      { en: '1921 = year of the great divide in India’s demographic history.', hi: '1921 = भारत के जनांकिकीय इतिहास का महान विभाजक वर्ष।' },
      { en: 'Census 2011: sex ratio 943, density 382, decadal growth 17.7%, literacy 74.04%.', hi: 'जनगणना 2011: लिंगानुपात 943, घनत्व 382, दशकीय वृद्धि 17.7%, साक्षरता 74.04%।' },
      { en: 'Kerala: highest sex ratio (1084) and literacy; Haryana: lowest sex ratio (879).', hi: 'केरल: सर्वाधिक लिंगानुपात (1084) और साक्षरता; हरियाणा: न्यूनतम लिंगानुपात (879)।' },
      { en: 'Bihar: highest density among states; Arunachal Pradesh: lowest.', hi: 'बिहार: राज्यों में सर्वाधिक घनत्व; अरुणाचल प्रदेश: न्यूनतम।' },
      { en: 'Nagaland: negative decadal growth in 2001–2011.', hi: 'नागालैंड: 2001–2011 में ऋणात्मक दशकीय वृद्धि।' },
      { en: 'Goa most urbanised state; Himachal Pradesh least urbanised (2011).', hi: 'गोवा सबसे अधिक नगरीकृत राज्य; हिमाचल प्रदेश सबसे कम नगरीकृत (2011)।' },
      { en: 'Doubling time ≈ 70 ÷ annual growth rate (%) — “rule of 70”.', hi: 'दोगुना होने का समय ≈ 70 ÷ वार्षिक वृद्धि दर (%) — "70 का नियम"।' }
    ],
    example: {
      en: 'Egypt has a modest arithmetic density but a very high physiological density, because almost everyone lives on the narrow cultivable strip of the Nile valley and delta.',
      hi: 'मिस्र का गणितीय घनत्व सामान्य है पर कायिक घनत्व बहुत अधिक है, क्योंकि लगभग सभी लोग नील घाटी और डेल्टा की संकरी कृषि योग्य पट्टी पर रहते हैं।'
    },
    table: {
      title: 'Census of India 2011 — safe figures',
      head: ['Indicator', 'India', 'Highest (state)', 'Lowest (state)'],
      rows: [
        ['Sex ratio (F per 1000 M)', '943', 'Kerala 1084', 'Haryana 879'],
        ['Density (per km²)', '382', 'Bihar', 'Arunachal Pradesh'],
        ['Literacy', '74.04% (provisional)', 'Kerala', 'Bihar'],
        ['Decadal growth 2001–11', '17.7%', '—', 'Nagaland (negative)'],
        ['Urban population', '31.16%', 'Goa', 'Himachal Pradesh'],
        ['Population size', '~121 crore', 'Uttar Pradesh', 'Sikkim']
      ]
    },
    trick: {
      en: 'Census 2011 in one breath: “9-4-3 Sex, 3-8-2 Density, 17.7 Growth, 74 Literacy” — say “943 ladies at 382 density grew 17.7 and read 74”.',
      hi: 'जनगणना 2011 एक साँस में: "943 महिलाएँ, 382 का घनत्व, 17.7 की वृद्धि, 74 की पढ़ाई"।'
    },
    mindmap: {
      label: 'Distribution & Density',
      children: [
        { label: 'Density types', children: [ { label: 'Arithmetic' }, { label: 'Physiological' }, { label: 'Agricultural' } ] },
        { label: 'India growth', children: [ { label: '1921 Great Divide' }, { label: '1951–81 explosion' } ] },
        { label: 'Census 2011', children: [ { label: 'SR 943, Density 382' }, { label: 'Growth 17.7%, Literacy 74.04%' } ] }
      ]
    },
    asked: {
      en: 'Direct Census 2011 figures, “which state has the highest/lowest…”, definition of physiological density, and the significance of 1921.',
      hi: 'जनगणना 2011 के सीधे आँकड़े, "किस राज्य में सर्वाधिक/न्यूनतम…", कायिक घनत्व की परिभाषा, और 1921 का महत्व।'
    },
    answer: {
      en: '<p><b>Intro:</b> Population distribution is uneven; define distribution and density.</p><p><b>1. Measures of density:</b> arithmetic, physiological, agricultural (with formulae).</p><p><b>2. Factors:</b> physical (relief, climate, water, soil), economic (agriculture, industry, mining), social-cultural and political (policy, history).</p><p><b>3. World pattern:</b> dense — East Asia, South Asia, Europe, NE USA; sparse — deserts, poles, Amazon; draw a world dot/density map.</p><p><b>4. India:</b> growth phases since 1901, Census 2011 density pattern; choropleth map of state densities.</p><p><b>Conclusion:</b> Uneven distribution needs regionally balanced development.</p>',
      hi: '<p><b>भूमिका:</b> जनसंख्या वितरण असमान है; वितरण और घनत्व की परिभाषा।</p><p><b>1. घनत्व के माप:</b> गणितीय, कायिक, कृषि (सूत्रों सहित)।</p><p><b>2. कारक:</b> भौतिक (उच्चावच, जलवायु, जल, मिट्टी), आर्थिक (कृषि, उद्योग, खनन), सामाजिक-सांस्कृतिक और राजनीतिक (नीति, इतिहास)।</p><p><b>3. विश्व प्रतिरूप:</b> सघन — पूर्वी एशिया, दक्षिण एशिया, यूरोप, उत्तर-पूर्वी अमेरिका; विरल — मरुस्थल, ध्रुव, अमेज़न; विश्व का बिंदु/घनत्व मानचित्र बनाएँ।</p><p><b>4. भारत:</b> 1901 से वृद्धि के चरण, जनगणना 2011 घनत्व प्रतिरूप; राज्यों के घनत्व का वर्णमात्री (choropleth) मानचित्र।</p><p><b>निष्कर्ष:</b> असमान वितरण के लिए प्रादेशिक रूप से संतुलित विकास आवश्यक है।</p>'
    }
  });

  T.push({
    id: 'g5-t2',
    title: { en: 'Population Theories: Malthus, Optimum Population & Demographic Transition', hi: 'जनसंख्या सिद्धांत: माल्थस, अनुकूलतम जनसंख्या एवं जनांकिकीय संक्रमण' },
    concept: {
      en: '<p><b>Malthus (1798), “An Essay on the Principle of Population”:</b> population grows in <b>geometric</b> progression (1, 2, 4, 8…) while food grows in <b>arithmetic</b> progression (1, 2, 3, 4…). So population will outrun food. Two checks: <b>positive checks</b> (famine, disease, war — raise deaths) and <b>preventive checks</b> (moral restraint, late marriage — lower births). Criticism: ignored technology (Green Revolution), birth control and trade. Followers who accepted birth control are called <b>Neo-Malthusians</b>.</p><p><b>Optimum population theory</b> (Edwin Cannan, also Carr-Saunders): for a given level of resources and technology, the optimum population is the one that gives the <b>maximum per capita income</b>. Below it = under-population; above it = over-population. The optimum is not fixed — it shifts when technology changes.</p><p><b>Demographic Transition Model (DTM):</b> first outlined by <b>Warren Thompson (1929)</b> and developed by <b>Frank Notestein (1945)</b>; C.P. Blacker (1947) gave five stages. It links birth and death rates with economic development:</p><ul><li><b>Stage 1 – High stationary:</b> high birth + high death rate, low growth.</li><li><b>Stage 2 – Early expanding:</b> death rate falls fast, birth rate stays high → population explosion.</li><li><b>Stage 3 – Late expanding:</b> birth rate starts falling; growth slows (India today).</li><li><b>Stage 4 – Low stationary:</b> low birth + low death rate.</li><li><b>Stage 5 – Declining:</b> birth rate below death rate (e.g., Japan, parts of Europe).</li></ul><p>Criticism: based on European experience; ignores migration; timing differs in developing countries.</p>',
      hi: '<p><b>माल्थस (1798), "An Essay on the Principle of Population":</b> जनसंख्या <b>ज्यामितीय</b> क्रम (1, 2, 4, 8…) में बढ़ती है जबकि भोजन <b>अंकगणितीय</b> क्रम (1, 2, 3, 4…) में। इसलिए जनसंख्या भोजन से आगे निकल जाएगी। दो नियंत्रण: <b>सकारात्मक नियंत्रण (Positive checks)</b> (अकाल, रोग, युद्ध — मृत्यु बढ़ाते हैं) और <b>निवारक नियंत्रण (Preventive checks)</b> (नैतिक संयम, देर से विवाह — जन्म घटाते हैं)। आलोचना: प्रौद्योगिकी (हरित क्रांति), जन्म नियंत्रण और व्यापार की उपेक्षा। जन्म नियंत्रण को स्वीकारने वाले अनुयायी <b>नव-माल्थसवादी</b> कहलाते हैं।</p><p><b>अनुकूलतम जनसंख्या सिद्धांत (Optimum population)</b> (एडविन कैनन, कार-सॉन्डर्स भी): दिए गए संसाधन और प्रौद्योगिकी स्तर पर अनुकूलतम जनसंख्या वह है जो <b>अधिकतम प्रति व्यक्ति आय</b> दे। उससे कम = अल्प-जनसंख्या; अधिक = अति-जनसंख्या। अनुकूलतम स्थिर नहीं है — प्रौद्योगिकी बदलने पर बदल जाता है।</p><p><b>जनांकिकीय संक्रमण मॉडल (DTM):</b> पहले <b>वॉरेन थॉम्पसन (1929)</b> ने रूपरेखा दी और <b>फ्रैंक नोटेस्टीन (1945)</b> ने विकसित किया; सी.पी. ब्लैकर (1947) ने पाँच अवस्थाएँ दीं। यह जन्म और मृत्यु दर को आर्थिक विकास से जोड़ता है:</p><ul><li><b>अवस्था 1 – उच्च स्थिर:</b> उच्च जन्म + उच्च मृत्यु दर, कम वृद्धि।</li><li><b>अवस्था 2 – प्रारंभिक विस्तार:</b> मृत्यु दर तेज़ी से घटती है, जन्म दर ऊँची रहती है → जनसंख्या विस्फोट।</li><li><b>अवस्था 3 – उत्तर विस्तार:</b> जन्म दर घटने लगती है; वृद्धि धीमी (आज का भारत)।</li><li><b>अवस्था 4 – निम्न स्थिर:</b> निम्न जन्म + निम्न मृत्यु दर।</li><li><b>अवस्था 5 – ह्रासमान:</b> जन्म दर मृत्यु दर से कम (जैसे जापान, यूरोप के भाग)।</li></ul><p>आलोचना: यूरोपीय अनुभव पर आधारित; प्रवास की उपेक्षा; विकासशील देशों में समय भिन्न।</p>'
    },
    keyPoints: [
      { en: 'Malthus, 1798: population geometric, food arithmetic.', hi: 'माल्थस, 1798: जनसंख्या ज्यामितीय, भोजन अंकगणितीय।' },
      { en: 'Positive checks raise death rate; preventive checks lower birth rate.', hi: 'सकारात्मक नियंत्रण मृत्यु दर बढ़ाते हैं; निवारक नियंत्रण जन्म दर घटाते हैं।' },
      { en: 'Optimum population = population giving maximum per capita income (Edwin Cannan).', hi: 'अनुकूलतम जनसंख्या = अधिकतम प्रति व्यक्ति आय देने वाली जनसंख्या (एडविन कैनन)।' },
      { en: 'DTM: Warren Thompson (1929), Frank Notestein (1945).', hi: 'DTM: वॉरेन थॉम्पसन (1929), फ्रैंक नोटेस्टीन (1945)।' },
      { en: 'Population explosion happens in Stage 2 (death rate falls, birth rate high).', hi: 'जनसंख्या विस्फोट अवस्था 2 में होता है (मृत्यु दर घटती, जन्म दर ऊँची)।' },
      { en: 'India is in Stage 3 (late expanding).', hi: 'भारत अवस्था 3 (उत्तर विस्तार) में है।' },
      { en: 'Stage 1 and Stage 4 both have low growth, but for opposite reasons.', hi: 'अवस्था 1 और 4 दोनों में वृद्धि कम है, पर विपरीत कारणों से।' }
    ],
    example: {
      en: 'India after 1951: better medicine and DDT cut the death rate sharply while the birth rate stayed high — a classic Stage 2 jump. Since the 1980s the birth rate is falling (Stage 3); Kerala and Tamil Nadu have reached below-replacement fertility.',
      hi: '1951 के बाद भारत: बेहतर चिकित्सा और DDT से मृत्यु दर तेज़ी से घटी जबकि जन्म दर ऊँची रही — अवस्था 2 की विशिष्ट उछाल। 1980 के दशक से जन्म दर घट रही है (अवस्था 3); केरल और तमिलनाडु प्रतिस्थापन से कम प्रजनन दर तक पहुँच चुके हैं।'
    },
    table: {
      title: 'Demographic Transition Model — stages',
      head: ['Stage', 'Birth rate', 'Death rate', 'Growth', 'Example'],
      rows: [
        ['1 High stationary', 'High', 'High', 'Low, fluctuating', 'Pre-industrial societies'],
        ['2 Early expanding', 'High', 'Falling fast', 'Very high', 'Many African countries'],
        ['3 Late expanding', 'Falling', 'Low', 'Slowing', 'India'],
        ['4 Low stationary', 'Low', 'Low', 'Very low', 'USA, France'],
        ['5 Declining', 'Very low', 'Low / rising', 'Negative', 'Japan, Italy']
      ]
    },
    trick: {
      en: 'Malthus = “G for Grow (population, Geometric), A for Agri (food, Arithmetic)”. DTM chant: “High-Early-Late-Low-Decline” — HELLD (like “held”).',
      hi: 'माल्थस = "G = Grow (जनसंख्या, Geometric), A = Agri (भोजन, Arithmetic)"। DTM मंत्र: "High-Early-Late-Low-Decline" — HELLD ("held" जैसा)।'
    },
    mindmap: {
      label: 'Population theories',
      children: [
        { label: 'Malthus 1798', children: [ { label: 'GP vs AP' }, { label: 'Positive & preventive checks' } ] },
        { label: 'Optimum', children: [ { label: 'Cannan' }, { label: 'Max per capita income' } ] },
        { label: 'DTM', children: [ { label: 'Thompson 1929, Notestein 1945' }, { label: '5 stages — India in 3' } ] }
      ]
    },
    asked: {
      en: 'Assertion–reason on Stage 2, match stage with features, “which is a positive check”, author–year of DTM and Malthus.',
      hi: 'अवस्था 2 पर अभिकथन–कारण, अवस्था का विशेषताओं से सुमेलन, "कौन-सा सकारात्मक नियंत्रण है", DTM और माल्थस के लेखक–वर्ष।'
    },
    answer: {
      en: '<p><b>Intro:</b> DTM explains how a society moves from high to low birth and death rates as it develops.</p><p><b>1. Origin:</b> Thompson 1929, Notestein 1945, Blacker’s five stages.</p><p><b>2. Stages:</b> describe each with birth rate, death rate, growth and examples; <b>draw the classic DTM graph</b> (birth and death rate curves, total population line).</p><p><b>3. Application to India:</b> 1921 onwards; India in Stage 3; regional differences (Kerala vs Bihar).</p><p><b>4. Criticism:</b> Eurocentric, ignores migration, cultural factors, no fixed time-frame.</p><p><b>Conclusion:</b> Despite limits, DTM is a useful descriptive model for population planning.</p>',
      hi: '<p><b>भूमिका:</b> DTM बताता है कि विकास के साथ समाज ऊँची से नीची जन्म और मृत्यु दर की ओर कैसे बढ़ता है।</p><p><b>1. उत्पत्ति:</b> थॉम्पसन 1929, नोटेस्टीन 1945, ब्लैकर की पाँच अवस्थाएँ।</p><p><b>2. अवस्थाएँ:</b> प्रत्येक का जन्म दर, मृत्यु दर, वृद्धि और उदाहरण सहित वर्णन; <b>DTM का क्लासिक ग्राफ़ बनाएँ</b> (जन्म और मृत्यु दर वक्र, कुल जनसंख्या रेखा)।</p><p><b>3. भारत पर अनुप्रयोग:</b> 1921 से आगे; भारत अवस्था 3 में; प्रादेशिक अंतर (केरल बनाम बिहार)।</p><p><b>4. आलोचना:</b> यूरोप-केंद्रित, प्रवास की उपेक्षा, सांस्कृतिक कारक, निश्चित समय-सीमा नहीं।</p><p><b>निष्कर्ष:</b> सीमाओं के बावजूद DTM जनसंख्या नियोजन के लिए उपयोगी वर्णनात्मक मॉडल है।</p>'
    }
  });

  T.push({
    id: 'g5-t3',
    title: { en: 'Migration: Types and Theories', hi: 'प्रवास: प्रकार एवं सिद्धांत' },
    concept: {
      en: '<p><b>Migration</b> = change of usual place of residence. Types: internal / international; rural→urban, rural→rural, urban→urban, urban→rural; permanent / seasonal; voluntary / forced. In India, <b>rural-to-rural</b> migration is the largest stream, and <b>marriage</b> is the most common reason for female migration (Census).</p><p><b>Ravenstein’s Laws of Migration (1885, 1889)</b> — based on British census data:</p><ul><li>Most migrants move short distances.</li><li>Migration happens <b>step by step</b> (step migration).</li><li>Long-distance migrants usually go to big commercial/industrial centres.</li><li>Each migration stream produces a <b>counter-stream</b>.</li><li>Town people migrate less than rural people.</li><li>Females migrate more than males over short distances.</li><li>The economic motive is the main cause.</li></ul><p><b>E.S. Lee (1966), “A Theory of Migration”:</b> four sets of factors — factors at <b>origin</b>, factors at <b>destination</b>, <b>intervening obstacles</b>, and <b>personal factors</b>. This is the basis of the <b>push–pull</b> idea.</p><p><b>S.A. Stouffer (1940):</b> intervening opportunities — the number of migrants to a place depends on opportunities there and inversely on opportunities in between.</p><p><b>Wilbur Zelinsky (1971), “Hypothesis of the Mobility Transition”:</b> mobility changes in phases parallel to the demographic transition (five phases, from pre-modern traditional society to super-advanced society).</p><p><b>Gravity model:</b> interaction ∝ (P₁ × P₂) ÷ distance — linked with G.K. Zipf (P₁P₂/D hypothesis). <b>Todaro (1969):</b> rural migrants move on <i>expected</i> urban income, not actual income.</p>',
      hi: '<p><b>प्रवास</b> = सामान्य निवास स्थान का बदलना। प्रकार: आंतरिक / अंतरराष्ट्रीय; ग्रामीण→नगरीय, ग्रामीण→ग्रामीण, नगरीय→नगरीय, नगरीय→ग्रामीण; स्थायी / मौसमी; स्वैच्छिक / बलात्। भारत में <b>ग्रामीण से ग्रामीण</b> प्रवास सबसे बड़ी धारा है, और महिलाओं के प्रवास का सबसे सामान्य कारण <b>विवाह</b> है (जनगणना)।</p><p><b>रेवेन्स्टीन के प्रवास नियम (1885, 1889)</b> — ब्रिटिश जनगणना आँकड़ों पर आधारित:</p><ul><li>अधिकांश प्रवासी कम दूरी तय करते हैं।</li><li>प्रवास <b>चरणबद्ध</b> होता है (step migration)।</li><li>लंबी दूरी के प्रवासी प्रायः बड़े वाणिज्यिक/औद्योगिक केंद्रों को जाते हैं।</li><li>प्रत्येक प्रवास धारा एक <b>प्रति-धारा</b> उत्पन्न करती है।</li><li>नगरवासी ग्रामीणों से कम प्रवास करते हैं।</li><li>कम दूरी पर महिलाएँ पुरुषों से अधिक प्रवास करती हैं।</li><li>आर्थिक उद्देश्य मुख्य कारण है।</li></ul><p><b>ई.एस. ली (1966), "A Theory of Migration":</b> चार प्रकार के कारक — <b>उद्गम</b> के कारक, <b>गंतव्य</b> के कारक, <b>मध्यवर्ती बाधाएँ</b>, और <b>व्यक्तिगत कारक</b>। यही <b>प्रतिकर्ष–अपकर्ष (push–pull)</b> विचार का आधार है।</p><p><b>एस.ए. स्टॉफ़र (1940):</b> मध्यवर्ती अवसर — किसी स्थान पर प्रवासियों की संख्या वहाँ के अवसरों पर निर्भर करती है और बीच के अवसरों के व्युत्क्रमानुपाती होती है।</p><p><b>विल्बर ज़ेलिंस्की (1971), "Hypothesis of the Mobility Transition":</b> गतिशीलता जनांकिकीय संक्रमण के समानांतर चरणों में बदलती है (पाँच चरण, पूर्व-आधुनिक पारंपरिक समाज से अति-उन्नत समाज तक)।</p><p><b>गुरुत्व मॉडल:</b> अन्योन्यक्रिया ∝ (P₁ × P₂) ÷ दूरी — जी.के. ज़िफ़ (P₁P₂/D परिकल्पना) से जुड़ा। <b>टोडारो (1969):</b> ग्रामीण प्रवासी वास्तविक नहीं, <i>अपेक्षित</i> नगरीय आय के आधार पर जाते हैं।</p>'
    },
    keyPoints: [
      { en: 'Ravenstein: Laws of Migration, 1885 and 1889.', hi: 'रेवेन्स्टीन: प्रवास के नियम, 1885 और 1889।' },
      { en: 'Lee (1966): origin, destination, intervening obstacles, personal factors.', hi: 'ली (1966): उद्गम, गंतव्य, मध्यवर्ती बाधाएँ, व्यक्तिगत कारक।' },
      { en: 'Zelinsky (1971): mobility transition hypothesis.', hi: 'ज़ेलिंस्की (1971): गतिशीलता संक्रमण परिकल्पना।' },
      { en: 'Stouffer (1940): intervening opportunities.', hi: 'स्टॉफ़र (1940): मध्यवर्ती अवसर।' },
      { en: 'Every stream has a counter-stream; most migrants move short distances (Ravenstein).', hi: 'हर धारा की एक प्रति-धारा होती है; अधिकांश प्रवासी कम दूरी तय करते हैं (रेवेन्स्टीन)।' },
      { en: 'India: rural→rural is the largest stream; marriage is the top reason for female migration.', hi: 'भारत: ग्रामीण→ग्रामीण सबसे बड़ी धारा; महिला प्रवास का शीर्ष कारण विवाह।' },
      { en: 'Todaro (1969): migration responds to expected, not actual, urban income.', hi: 'टोडारो (1969): प्रवास वास्तविक नहीं, अपेक्षित नगरीय आय पर निर्भर।' }
    ],
    example: {
      en: 'Workers from Bihar and eastern Uttar Pradesh move to Punjab for the harvest season, and many later move on to Delhi or Mumbai — seasonal migration plus step migration, explained by Lee’s push (low wages, small farms) and pull (jobs, higher wages).',
      hi: 'बिहार और पूर्वी उत्तर प्रदेश के श्रमिक कटाई के मौसम में पंजाब जाते हैं, और कई बाद में दिल्ली या मुंबई जाते हैं — मौसमी और चरणबद्ध प्रवास, जिसे ली के प्रतिकर्ष (कम मज़दूरी, छोटे खेत) और अपकर्ष (रोज़गार, ऊँची मज़दूरी) से समझा जाता है।'
    },
    table: {
      title: 'Migration models — author & year',
      head: ['Model / idea', 'Author', 'Year'],
      rows: [
        ['Laws of Migration', 'E.G. Ravenstein', '1885, 1889'],
        ['Intervening opportunities', 'S.A. Stouffer', '1940'],
        ['P₁P₂/D hypothesis (gravity)', 'G.K. Zipf', '1946'],
        ['A Theory of Migration (push–pull)', 'E.S. Lee', '1966'],
        ['Rural–urban migration (expected income)', 'M.P. Todaro', '1969'],
        ['Mobility transition', 'W. Zelinsky', '1971']
      ]
    },
    trick: {
      en: 'Chronology “R-S-L-Z”: “Ravi Saw Lee’s Zebra” — Ravenstein (1885) → Stouffer (1940) → Lee (1966) → Zelinsky (1971). Lee’s 4 factors = “ODIP”: Origin, Destination, Intervening obstacles, Personal.',
      hi: 'कालक्रम "R-S-L-Z": "Ravi Saw Lee’s Zebra" — रेवेन्स्टीन (1885) → स्टॉफ़र (1940) → ली (1966) → ज़ेलिंस्की (1971)। ली के 4 कारक = "ODIP": Origin, Destination, Intervening obstacles, Personal।'
    },
    mindmap: {
      label: 'Migration',
      children: [
        { label: 'Types', children: [ { label: 'Internal / international' }, { label: 'R→R largest in India' } ] },
        { label: 'Theories', children: [ { label: 'Ravenstein 1885' }, { label: 'Lee 1966 push–pull' }, { label: 'Zelinsky 1971' } ] },
        { label: 'Others', children: [ { label: 'Stouffer 1940' }, { label: 'Todaro 1969' } ] }
      ]
    },
    asked: {
      en: 'Which is NOT one of Ravenstein’s laws, chronology of migration theories, match theorist–concept, and Lee’s four factors.',
      hi: 'रेवेन्स्टीन का कौन-सा नियम नहीं है, प्रवास सिद्धांतों का कालक्रम, सिद्धांतकार–संकल्पना सुमेलन, और ली के चार कारक।'
    },
    answer: {
      en: '<p><b>Intro:</b> Define migration and its role as the third component of population change.</p><p><b>1. Types:</b> by distance, direction, duration, cause.</p><p><b>2. Theories:</b> Ravenstein’s laws; Lee’s model (draw origin–destination diagram with + and − signs and intervening obstacles); Zelinsky’s mobility transition; Stouffer; Todaro.</p><p><b>3. Causes and consequences:</b> demographic, economic, social, environmental.</p><p><b>4. Indian case:</b> rural–urban streams, inter-state flows to Maharashtra, Delhi, Gujarat; Gulf migration from Kerala.</p><p><b>Conclusion:</b> Migration redistributes people and opportunity; policy should make it safe and productive.</p>',
      hi: '<p><b>भूमिका:</b> प्रवास की परिभाषा और जनसंख्या परिवर्तन के तीसरे घटक के रूप में इसकी भूमिका।</p><p><b>1. प्रकार:</b> दूरी, दिशा, अवधि, कारण के आधार पर।</p><p><b>2. सिद्धांत:</b> रेवेन्स्टीन के नियम; ली का मॉडल (+ और − चिह्नों तथा मध्यवर्ती बाधाओं सहित उद्गम–गंतव्य आरेख बनाएँ); ज़ेलिंस्की का गतिशीलता संक्रमण; स्टॉफ़र; टोडारो।</p><p><b>3. कारण और परिणाम:</b> जनांकिकीय, आर्थिक, सामाजिक, पर्यावरणीय।</p><p><b>4. भारतीय उदाहरण:</b> ग्रामीण–नगरीय धाराएँ, महाराष्ट्र, दिल्ली, गुजरात की ओर अंतर्राज्यीय प्रवाह; केरल से खाड़ी प्रवास।</p><p><b>निष्कर्ष:</b> प्रवास लोगों और अवसरों का पुनर्वितरण करता है; नीति इसे सुरक्षित और उत्पादक बनाए।</p>'
    }
  });

  T.push({
    id: 'g5-t4',
    title: { en: 'Population Composition', hi: 'जनसंख्या संघटन' },
    concept: {
      en: '<p><b>Composition</b> = the make-up of a population by age, sex, literacy, occupation, residence (rural/urban), religion, language, etc.</p><p><b>Age–sex pyramid:</b> males on the left, females on the right, age groups stacked from young (bottom) to old (top).<br>• <b>Expansive (broad base, triangular)</b> — high birth rate, young population (e.g., Nigeria, many developing countries).<br>• <b>Constrictive (narrow base)</b> — falling birth rate, ageing population (e.g., Japan).<br>• <b>Stationary (bell-shaped)</b> — birth and death rates both low and balanced.</p><p><b>Dependency ratio</b> = (population aged 0–14 + 65 and above) ÷ population aged 15–64 × 100. A falling dependency ratio with a large working-age group gives a <b>demographic dividend</b> (India now).</p><p><b>Sex ratio:</b> in India = number of <b>females per 1,000 males</b>; internationally often males per 100 females. India 2011: 943. <b>Child sex ratio</b> (0–6 years) is lower than the overall ratio, showing son preference.</p><p><b>Literacy (Census):</b> a person aged <b>7 years and above</b> who can read and write with understanding in any language.</p><p><b>Workers (Census):</b> main workers (worked 6 months or more in the year) and marginal workers (less than 6 months).</p><p><b>Median age</b> divides the population into two equal halves; a rising median age = ageing.</p>',
      hi: '<p><b>संघटन</b> = आयु, लिंग, साक्षरता, व्यवसाय, निवास (ग्रामीण/नगरीय), धर्म, भाषा आदि के आधार पर जनसंख्या की बनावट।</p><p><b>आयु–लिंग पिरामिड:</b> बाईं ओर पुरुष, दाईं ओर महिलाएँ, आयु वर्ग नीचे (युवा) से ऊपर (वृद्ध)।<br>• <b>विस्तारशील (चौड़ा आधार, त्रिभुजाकार)</b> — उच्च जन्म दर, युवा जनसंख्या (जैसे नाइजीरिया, कई विकासशील देश)।<br>• <b>संकुचनशील (संकरा आधार)</b> — घटती जन्म दर, वृद्ध होती जनसंख्या (जैसे जापान)।<br>• <b>स्थिर (घंटी के आकार का)</b> — जन्म और मृत्यु दर दोनों कम और संतुलित।</p><p><b>निर्भरता अनुपात</b> = (0–14 वर्ष + 65 वर्ष और अधिक की जनसंख्या) ÷ 15–64 वर्ष की जनसंख्या × 100। बड़े कार्यशील आयु वर्ग के साथ घटता निर्भरता अनुपात <b>जनांकिकीय लाभांश (Demographic dividend)</b> देता है (वर्तमान भारत)।</p><p><b>लिंगानुपात:</b> भारत में = <b>प्रति 1,000 पुरुषों पर महिलाओं की संख्या</b>; अंतरराष्ट्रीय स्तर पर प्रायः प्रति 100 महिलाओं पर पुरुष। भारत 2011: 943। <b>शिशु लिंगानुपात</b> (0–6 वर्ष) कुल अनुपात से कम है, जो पुत्र-वरीयता दिखाता है।</p><p><b>साक्षरता (जनगणना):</b> <b>7 वर्ष और अधिक</b> आयु का व्यक्ति जो किसी भी भाषा को समझ के साथ पढ़-लिख सके।</p><p><b>कामगार (जनगणना):</b> मुख्य कामगार (वर्ष में 6 माह या अधिक कार्य) और सीमांत कामगार (6 माह से कम)।</p><p><b>माध्यिका आयु</b> जनसंख्या को दो बराबर भागों में बाँटती है; बढ़ती माध्यिका आयु = वृद्ध होती जनसंख्या।</p>'
    },
    keyPoints: [
      { en: 'Expansive pyramid = broad base = high birth rate (developing countries).', hi: 'विस्तारशील पिरामिड = चौड़ा आधार = उच्च जन्म दर (विकासशील देश)।' },
      { en: 'Constrictive pyramid = narrow base = ageing (Japan).', hi: 'संकुचनशील पिरामिड = संकरा आधार = वृद्ध होती जनसंख्या (जापान)।' },
      { en: 'Dependency ratio = (0–14 + 65+) ÷ (15–64) × 100.', hi: 'निर्भरता अनुपात = (0–14 + 65+) ÷ (15–64) × 100।' },
      { en: 'India measures sex ratio as females per 1,000 males.', hi: 'भारत लिंगानुपात को प्रति 1,000 पुरुषों पर महिलाओं के रूप में मापता है।' },
      { en: 'Census literacy is counted for age 7 and above.', hi: 'जनगणना में साक्षरता 7 वर्ष और अधिक आयु के लिए गिनी जाती है।' },
      { en: 'Main worker = worked ≥ 6 months; marginal worker = < 6 months.', hi: 'मुख्य कामगार = ≥ 6 माह कार्य; सीमांत कामगार = < 6 माह।' },
      { en: 'Demographic dividend = economic gain from a large working-age share.', hi: 'जनांकिकीय लाभांश = बड़े कार्यशील आयु हिस्से से आर्थिक लाभ।' }
    ],
    example: {
      en: 'India’s pyramid has a broad but slowly narrowing base and a bulging middle — a large young working-age population, which is why economists speak of India’s demographic dividend.',
      hi: 'भारत के पिरामिड का आधार चौड़ा पर धीरे-धीरे संकरा होता हुआ और मध्य भाग फूला हुआ है — बड़ी युवा कार्यशील जनसंख्या, इसीलिए अर्थशास्त्री भारत के जनांकिकीय लाभांश की बात करते हैं।'
    },
    table: {
      title: 'Age–sex pyramid shapes',
      head: ['Shape', 'Birth rate', 'Meaning', 'Example'],
      rows: [
        ['Expansive (triangle)', 'High', 'Young, fast-growing', 'Nigeria, Afghanistan'],
        ['Stationary (bell)', 'Low, steady', 'Stable population', 'USA (roughly)'],
        ['Constrictive (narrow base)', 'Very low', 'Ageing, may decline', 'Japan, Italy']
      ]
    },
    trick: {
      en: 'Pyramid base = birth rate. “Fat foot, fast growth; thin foot, old folk.”',
      hi: 'पिरामिड का आधार = जन्म दर। "मोटा पैर — तेज़ वृद्धि; पतला पैर — बूढ़े लोग।"'
    },
    mindmap: {
      label: 'Composition',
      children: [
        { label: 'Age–sex pyramid', children: [ { label: 'Expansive' }, { label: 'Stationary' }, { label: 'Constrictive' } ] },
        { label: 'Ratios', children: [ { label: 'Sex ratio — F/1000 M' }, { label: 'Dependency ratio' } ] },
        { label: 'Census terms', children: [ { label: 'Literacy 7+' }, { label: 'Main vs marginal worker' } ] }
      ]
    },
    asked: {
      en: 'Formula of dependency ratio, pyramid shape vs country type, Census definitions of literate and main worker.',
      hi: 'निर्भरता अनुपात का सूत्र, पिरामिड आकार बनाम देश का प्रकार, साक्षर और मुख्य कामगार की जनगणना परिभाषाएँ।'
    },
    answer: {
      en: '<p><b>Intro:</b> Composition reflects a population’s past and shapes its future.</p><p><b>1. Age composition:</b> three types of pyramids (draw all three), dependency ratio, ageing.</p><p><b>2. Sex composition:</b> causes of low sex ratio in India — son preference, female infanticide, maternal mortality, male-selective migration; state pattern map.</p><p><b>3. Literacy and education:</b> regional and gender gaps.</p><p><b>4. Occupational and rural–urban composition.</b></p><p><b>5. Demographic dividend:</b> opportunities and challenges for India.</p><p><b>Conclusion:</b> Investment in health, education and women’s status turns composition into an asset.</p>',
      hi: '<p><b>भूमिका:</b> संघटन जनसंख्या के अतीत को दर्शाता है और उसके भविष्य को आकार देता है।</p><p><b>1. आयु संघटन:</b> तीन प्रकार के पिरामिड (तीनों बनाएँ), निर्भरता अनुपात, वृद्धावस्था।</p><p><b>2. लिंग संघटन:</b> भारत में कम लिंगानुपात के कारण — पुत्र-वरीयता, कन्या भ्रूण/शिशु हत्या, मातृ मृत्यु, पुरुष-प्रधान प्रवास; राज्यवार मानचित्र।</p><p><b>3. साक्षरता और शिक्षा:</b> प्रादेशिक और लैंगिक अंतर।</p><p><b>4. व्यावसायिक और ग्रामीण–नगरीय संघटन।</b></p><p><b>5. जनांकिकीय लाभांश:</b> भारत के लिए अवसर और चुनौतियाँ।</p><p><b>निष्कर्ष:</b> स्वास्थ्य, शिक्षा और महिलाओं की स्थिति में निवेश संघटन को संपदा में बदलता है।</p>'
    }
  });

  T.push({
    id: 'g5-t5',
    title: { en: 'Rural Settlements: Types and Patterns', hi: 'ग्रामीण अधिवास: प्रकार एवं प्रतिरूप' },
    concept: {
      en: '<p>A <b>rural settlement</b> is mainly engaged in primary activities like farming. Its <b>site</b> depends on water supply (wet-point sites), defence (hilltops, islands), flood-free dry land (dry-point sites), building material and fertile soil.</p><p><b>Types (by form/spacing — NCERT classification for India):</b></p><ul><li><b>Clustered / compact / nucleated:</b> houses built close together, fields around. Found in fertile alluvial plains (Ganga plain), north-eastern states; also in dry Rajasthan (to share scarce water) and in Bundelkhand (for defence).</li><li><b>Semi-clustered / fragmented:</b> a cluster breaks up because of social segregation or limited space.</li><li><b>Hamleted:</b> village split into several physically separate units (hamlets) with one common name; local names <b>panna, para, palli, nagla, dhani</b>. Found in the middle and lower Ganga plain, Chhattisgarh and lower Himalayan valleys.</li><li><b>Dispersed / isolated:</b> single houses or tiny groups spread over the area — in hilly tracts, forests, tribal areas of central India, Meghalaya, Uttarakhand, Himachal Pradesh and Kerala.</li></ul><p><b>Patterns (by shape):</b> linear (along a road, river, canal or coast), rectangular (plains with crossing lanes), circular (around a tank or lake), star-like (roads radiating from a centre), T-shaped (at a road tri-junction), double village (on two sides of a river or bridge), cross-shaped (at a crossroads).</p>',
      hi: '<p><b>ग्रामीण अधिवास</b> मुख्यतः कृषि जैसी प्राथमिक गतिविधियों से जुड़ा होता है। इसका <b>स्थल (Site)</b> जल आपूर्ति (आर्द्र-बिंदु स्थल), सुरक्षा (पहाड़ी शिखर, द्वीप), बाढ़-मुक्त सूखी भूमि (शुष्क-बिंदु स्थल), निर्माण सामग्री और उपजाऊ मिट्टी पर निर्भर करता है।</p><p><b>प्रकार (आकार/दूरी के आधार पर — भारत के लिए NCERT वर्गीकरण):</b></p><ul><li><b>गुच्छित / संहत / केंद्रित:</b> घर पास-पास, चारों ओर खेत। उपजाऊ जलोढ़ मैदान (गंगा मैदान), पूर्वोत्तर राज्य; शुष्क राजस्थान में भी (दुर्लभ जल बाँटने हेतु) और बुंदेलखंड में (सुरक्षा हेतु)।</li><li><b>अर्ध-गुच्छित / विखंडित:</b> सामाजिक पृथक्करण या स्थान की कमी से गुच्छ टूट जाता है।</li><li><b>पल्ली (Hamleted):</b> गाँव कई भौतिक रूप से अलग इकाइयों (पल्लियों) में बँटा, पर नाम एक; स्थानीय नाम <b>पान्ना, पाड़ा, पल्ली, नगला, ढाणी</b>। मध्य और निचला गंगा मैदान, छत्तीसगढ़ और निचली हिमालयी घाटियों में।</li><li><b>परिक्षिप्त / एकाकी (Dispersed):</b> अकेले घर या छोटे समूह पूरे क्षेत्र में फैले — पहाड़ी भाग, वन, मध्य भारत के जनजातीय क्षेत्र, मेघालय, उत्तराखंड, हिमाचल प्रदेश और केरल में।</li></ul><p><b>प्रतिरूप (आकृति के आधार पर):</b> रैखिक (सड़क, नदी, नहर या तट के किनारे), आयताकार (मैदान में कटती गलियाँ), वृत्ताकार (तालाब या झील के चारों ओर), तारा-आकार (केंद्र से निकलती सड़कें), T-आकार (सड़क के तिराहे पर), दोहरा गाँव (नदी या पुल के दोनों ओर), क्रॉस-आकार (चौराहे पर)।</p>'
    },
    keyPoints: [
      { en: 'Clustered settlements dominate fertile plains (Ganga plain).', hi: 'गुच्छित अधिवास उपजाऊ मैदानों (गंगा मैदान) में प्रधान हैं।' },
      { en: 'Rajasthan villages are compact because of water scarcity; Bundelkhand’s for defence.', hi: 'राजस्थान के गाँव जल की कमी से संहत हैं; बुंदेलखंड के सुरक्षा हेतु।' },
      { en: 'Hamlet local names: panna, para, palli, nagla, dhani.', hi: 'पल्ली के स्थानीय नाम: पान्ना, पाड़ा, पल्ली, नगला, ढाणी।' },
      { en: 'Dispersed settlements: hills, forests, tribal central India, Meghalaya, Kerala.', hi: 'परिक्षिप्त अधिवास: पहाड़, वन, मध्य भारत का जनजातीय क्षेत्र, मेघालय, केरल।' },
      { en: 'Linear pattern: along roads, rivers, canals, coasts or levees.', hi: 'रैखिक प्रतिरूप: सड़क, नदी, नहर, तट या प्राकृतिक तटबंध के किनारे।' },
      { en: 'Circular pattern: around a tank/lake; star-like: where roads converge.', hi: 'वृत्ताकार प्रतिरूप: तालाब/झील के चारों ओर; तारा-आकार: जहाँ सड़कें मिलती हैं।' },
      { en: 'Wet-point site = near water; dry-point site = on raised flood-free land.', hi: 'आर्द्र-बिंदु स्थल = जल के निकट; शुष्क-बिंदु स्थल = ऊँची बाढ़-मुक्त भूमि पर।' }
    ],
    example: {
      en: 'In Kerala, houses stand alone in their coconut gardens along roads — a dispersed-cum-linear look, so it is hard to see where one village ends and the next begins.',
      hi: 'केरल में घर सड़कों के किनारे अपने नारियल बागानों में अकेले खड़े हैं — परिक्षिप्त-सह-रैखिक रूप, इसलिए यह देखना कठिन है कि एक गाँव कहाँ खत्म होता है और दूसरा कहाँ शुरू।'
    },
    table: {
      title: 'Rural settlement types in India (NCERT)',
      head: ['Type', 'Main reason', 'Typical areas'],
      rows: [
        ['Clustered', 'Fertile land, water sharing, defence', 'Ganga plain, Rajasthan, Bundelkhand, NE'],
        ['Semi-clustered', 'Social segregation', 'Gujarat plains, parts of Rajasthan'],
        ['Hamleted', 'Socio-ethnic factors', 'Middle & lower Ganga plain, Chhattisgarh, lower Himalaya'],
        ['Dispersed', 'Rugged terrain, scattered land', 'Hills, forests, Meghalaya, Uttarakhand, Kerala']
      ]
    },
    trick: {
      en: 'Hamlet names “Pan-Para-Palli-Nagla-Dhani” — sing it like a train: “Pa-Pa-Pa-Na-Dha”. Rajasthan = “Water makes them huddle”.',
      hi: 'पल्ली नाम "पान्ना-पाड़ा-पल्ली-नगला-ढाणी" — रेल की तरह गाएँ: "पा-पा-प-न-ढा"। राजस्थान = "पानी उन्हें पास लाता है"।'
    },
    mindmap: {
      label: 'Rural settlements',
      children: [
        { label: 'Types', children: [ { label: 'Clustered' }, { label: 'Semi-clustered' }, { label: 'Hamleted' }, { label: 'Dispersed' } ] },
        { label: 'Patterns', children: [ { label: 'Linear, rectangular' }, { label: 'Circular, star, T-shaped' } ] },
        { label: 'Site factors', children: [ { label: 'Water, defence' }, { label: 'Dry point, soil' } ] }
      ]
    },
    asked: {
      en: 'Match pattern with situation (linear–road, circular–tank), region with settlement type, and statements on why Rajasthan has compact villages.',
      hi: 'प्रतिरूप का स्थिति से सुमेलन (रैखिक–सड़क, वृत्ताकार–तालाब), प्रदेश का अधिवास प्रकार से, और राजस्थान में संहत गाँव क्यों — इस पर कथन।'
    },
    answer: {
      en: '<p><b>Intro:</b> Define rural settlement; factors of site and situation.</p><p><b>1. Factors:</b> physical (relief, water, soil), cultural-ethnic (caste, community), security, historical.</p><p><b>2. Types:</b> clustered, semi-clustered, hamleted, dispersed — with Indian regions; draw sketches of each.</p><p><b>3. Patterns:</b> linear, rectangular, circular, star-like, T-shaped, double — small sketches.</p><p><b>4. Problems:</b> water, sanitation, housing, connectivity; schemes like PMGSY, PMAY-G.</p><p><b>Conclusion:</b> Settlement form reflects the harmony between people and environment.</p>',
      hi: '<p><b>भूमिका:</b> ग्रामीण अधिवास की परिभाषा; स्थल और स्थिति के कारक।</p><p><b>1. कारक:</b> भौतिक (उच्चावच, जल, मिट्टी), सांस्कृतिक-जातीय (जाति, समुदाय), सुरक्षा, ऐतिहासिक।</p><p><b>2. प्रकार:</b> गुच्छित, अर्ध-गुच्छित, पल्ली, परिक्षिप्त — भारतीय प्रदेशों सहित; प्रत्येक का रेखाचित्र बनाएँ।</p><p><b>3. प्रतिरूप:</b> रैखिक, आयताकार, वृत्ताकार, तारा-आकार, T-आकार, दोहरा — छोटे रेखाचित्र।</p><p><b>4. समस्याएँ:</b> जल, स्वच्छता, आवास, संपर्क; PMGSY, PMAY-G जैसी योजनाएँ।</p><p><b>निष्कर्ष:</b> अधिवास का रूप मानव और पर्यावरण के सामंजस्य को दर्शाता है।</p>'
    }
  });

  T.push({
    id: 'g5-t6',
    title: { en: 'Urbanisation, Urban Structure Models & Urban Fringe', hi: 'नगरीकरण, नगरीय संरचना मॉडल एवं नगरीय उपांत' },
    concept: {
      en: '<p><b>Urbanisation</b> = rise in the share of people living in towns and cities. <b>Ray Northam’s curve (1975)</b> is S-shaped with three stages: <b>initial</b> (slow, below ~25%), <b>acceleration</b> (fast), <b>terminal</b> (levels off above ~70%). <b>Counter-urbanisation</b> (term by Brian Berry, 1976) = people moving from big cities to smaller towns and rural areas.</p><p><b>Census of India urban definition:</b> (a) <b>statutory towns</b> — places with a municipality, corporation, cantonment board or notified town area; (b) <b>census towns</b> — population at least <b>5,000</b>, at least <b>75% of male main workers</b> in non-agricultural work, and density at least <b>400 persons/km²</b>. Class I city = 1 lakh+.</p><p><b>Urban structure models (Chicago School of urban ecology):</b></p><ul><li><b>Concentric zone model — E.W. Burgess (1925)</b>, Chicago: five rings — (1) CBD, (2) zone in transition, (3) zone of working men’s homes, (4) zone of better residences, (5) commuter zone. Process: invasion and succession.</li><li><b>Sector model — Homer Hoyt (1939)</b>: land uses grow in wedges/sectors along transport routes; high-rent housing extends outward along the best corridors.</li><li><b>Multiple nuclei model — C.D. Harris & E.L. Ullman (1945)</b>: a city grows around several separate centres (CBD, industrial districts, suburban business centres), not one core.</li><li>Others: Mann (1965, British city), McGee (1967, South-East Asian city), Griffin & Ford (1980, Latin American city).</li></ul><p><b>Rural–urban fringe:</b> the transition zone around a city where urban and rural land uses mix (G.S. Wehrwein, 1942; R.J. Pryor, 1968). <b>Conurbation</b> — Patrick Geddes (1915); <b>Megalopolis</b> — Jean Gottmann (1961), the Boston–Washington belt of NE USA.</p><p><b>India’s urban missions:</b> JNNURM (2005); <b>Smart Cities Mission</b>, AMRUT and PMAY-Urban (all launched in <b>2015</b>); Smart Cities Mission selected <b>100 cities</b>.</p>',
      hi: '<p><b>नगरीकरण</b> = कस्बों और नगरों में रहने वाले लोगों के हिस्से में वृद्धि। <b>रे नॉर्थम का वक्र (1975)</b> S-आकार का है जिसकी तीन अवस्थाएँ हैं: <b>प्रारंभिक</b> (धीमी, ~25% से कम), <b>त्वरण</b> (तेज़), <b>अंतिम</b> (~70% से ऊपर स्थिर)। <b>प्रति-नगरीकरण (Counter-urbanisation)</b> (शब्द ब्रायन बेरी, 1976) = लोगों का बड़े नगरों से छोटे कस्बों और ग्रामीण क्षेत्रों की ओर जाना।</p><p><b>भारत की जनगणना की नगरीय परिभाषा:</b> (क) <b>सांविधिक नगर</b> — नगरपालिका, निगम, छावनी बोर्ड या अधिसूचित नगर क्षेत्र वाले स्थान; (ख) <b>जनगणना नगर</b> — जनसंख्या कम से कम <b>5,000</b>, कम से कम <b>75% पुरुष मुख्य कामगार</b> गैर-कृषि कार्य में, और घनत्व कम से कम <b>400 व्यक्ति/वर्ग किमी</b>। प्रथम श्रेणी नगर = 1 लाख+।</p><p><b>नगरीय संरचना मॉडल (शिकागो नगरीय पारिस्थितिकी संप्रदाय):</b></p><ul><li><b>संकेंद्रीय वलय मॉडल — ई.डब्ल्यू. बर्गेस (1925)</b>, शिकागो: पाँच वलय — (1) CBD (केंद्रीय व्यापारिक क्षेत्र), (2) संक्रमण क्षेत्र, (3) श्रमिकों के आवास का क्षेत्र, (4) बेहतर आवास क्षेत्र, (5) यात्री (commuter) क्षेत्र। प्रक्रिया: आक्रमण और अनुक्रमण।</li><li><b>खंड (Sector) मॉडल — होमर हॉयट (1939)</b>: भूमि उपयोग परिवहन मार्गों के साथ फानों/खंडों में बढ़ते हैं; उच्च-किराया आवास सबसे अच्छे गलियारों के साथ बाहर फैलता है।</li><li><b>बहु-नाभिक मॉडल — सी.डी. हैरिस और ई.एल. उलमैन (1945)</b>: नगर एक नहीं, कई अलग केंद्रों (CBD, औद्योगिक क्षेत्र, उपनगरीय व्यापार केंद्र) के चारों ओर बढ़ता है।</li><li>अन्य: मान (1965, ब्रिटिश नगर), मैकगी (1967, दक्षिण-पूर्व एशियाई नगर), ग्रिफ़िन और फ़ोर्ड (1980, लैटिन अमेरिकी नगर)।</li></ul><p><b>ग्रामीण–नगरीय उपांत (Rural–urban fringe):</b> नगर के चारों ओर संक्रमण क्षेत्र जहाँ नगरीय और ग्रामीण भूमि उपयोग मिश्रित होते हैं (जी.एस. वेहरवाइन, 1942; आर.जे. प्रायर, 1968)। <b>सन्नगर (Conurbation)</b> — पैट्रिक गेडिस (1915); <b>महानगरीय प्रदेश (Megalopolis)</b> — जीन गॉटमैन (1961), उत्तर-पूर्वी अमेरिका की बोस्टन–वॉशिंगटन पट्टी।</p><p><b>भारत के नगरीय मिशन:</b> JNNURM (2005); <b>स्मार्ट सिटी मिशन</b>, AMRUT और PMAY-शहरी (सभी <b>2015</b> में शुरू); स्मार्ट सिटी मिशन में <b>100 नगर</b> चुने गए।</p>'
    },
    keyPoints: [
      { en: 'Burgess concentric zone model: 1925, Chicago, 5 zones.', hi: 'बर्गेस संकेंद्रीय वलय मॉडल: 1925, शिकागो, 5 क्षेत्र।' },
      { en: 'Hoyt sector model: 1939, based on rent and transport routes.', hi: 'हॉयट खंड मॉडल: 1939, किराया और परिवहन मार्गों पर आधारित।' },
      { en: 'Harris & Ullman multiple nuclei model: 1945.', hi: 'हैरिस और उलमैन बहु-नाभिक मॉडल: 1945।' },
      { en: 'Census town: ≥5,000 people, ≥75% male main workers non-farm, density ≥400/km².', hi: 'जनगणना नगर: ≥5,000 लोग, ≥75% पुरुष मुख्य कामगार गैर-कृषि, घनत्व ≥400/वर्ग किमी।' },
      { en: 'Northam’s urbanisation curve: initial → acceleration → terminal (S-shaped).', hi: 'नॉर्थम का नगरीकरण वक्र: प्रारंभिक → त्वरण → अंतिम (S-आकार)।' },
      { en: 'Megalopolis — Jean Gottmann (1961); Conurbation — Patrick Geddes (1915).', hi: 'मेगालोपोलिस — जीन गॉटमैन (1961); सन्नगर — पैट्रिक गेडिस (1915)।' },
      { en: 'Smart Cities Mission: launched 2015, 100 cities.', hi: 'स्मार्ट सिटी मिशन: 2015 में शुरू, 100 नगर।' },
      { en: 'India’s urban population (2011): 31.16%.', hi: 'भारत की नगरीय जनसंख्या (2011): 31.16%।' }
    ],
    example: {
      en: 'Mumbai fits the multiple nuclei idea: besides the old Fort/Nariman Point CBD, new centres like Bandra–Kurla Complex and Navi Mumbai have grown. Delhi’s edges such as Gurugram and Noida show a fast-changing rural–urban fringe.',
      hi: 'मुंबई बहु-नाभिक विचार पर फ़िट बैठता है: पुराने फ़ोर्ट/नरीमन पॉइंट CBD के अलावा बांद्रा–कुर्ला कॉम्प्लेक्स और नवी मुंबई जैसे नए केंद्र विकसित हुए हैं। दिल्ली के किनारे जैसे गुरुग्राम और नोएडा तेज़ी से बदलता ग्रामीण–नगरीय उपांत दिखाते हैं।'
    },
    table: {
      title: 'Urban models — author, year, key idea',
      head: ['Model', 'Author', 'Year', 'Key idea'],
      rows: [
        ['Concentric zone', 'E.W. Burgess', '1925', '5 rings around CBD; invasion–succession'],
        ['Sector', 'Homer Hoyt', '1939', 'Wedges along transport; rent'],
        ['Multiple nuclei', 'Harris & Ullman', '1945', 'Several separate nuclei'],
        ['British city', 'P. Mann', '1965', 'Burgess + Hoyt, wind direction'],
        ['SE Asian city', 'T.G. McGee', '1967', 'Port zone, squatter areas'],
        ['Latin American city', 'Griffin & Ford', '1980', 'CBD + elite spine'],
        ['Urbanisation curve', 'R.M. Northam', '1975', 'S-curve, 3 stages']
      ]
    },
    trick: {
      en: '“Burgess Hoyt Harris” = 25, 39, 45 — “Rings, then Slices, then Many Hearts.” Like a cake: first rings, then slices, then many cherries on top.',
      hi: '"बर्गेस हॉयट हैरिस" = 25, 39, 45 — "पहले वलय, फिर टुकड़े, फिर कई दिल।" केक की तरह: पहले छल्ले, फिर स्लाइस, फिर ऊपर कई चेरी।'
    },
    mindmap: {
      label: 'Urban geography',
      children: [
        { label: 'Urbanisation', children: [ { label: 'Northam S-curve' }, { label: 'Census town criteria' } ] },
        { label: 'Models', children: [ { label: 'Burgess 1925 — rings' }, { label: 'Hoyt 1939 — sectors' }, { label: 'Harris–Ullman 1945 — nuclei' } ] },
        { label: 'Fringe & beyond', children: [ { label: 'Rural–urban fringe' }, { label: 'Megalopolis — Gottmann' } ] }
      ]
    },
    asked: {
      en: 'Model–author–year match (very common), chronology of urban models, census town criteria, order of Burgess’ zones from the centre.',
      hi: 'मॉडल–लेखक–वर्ष सुमेलन (बहुत सामान्य), नगरीय मॉडलों का कालक्रम, जनगणना नगर के मानदंड, केंद्र से बर्गेस के क्षेत्रों का क्रम।'
    },
    answer: {
      en: '<p><b>Intro:</b> Cities have a recognisable internal arrangement of land uses; classical models try to explain it.</p><p><b>1. Burgess (1925):</b> assumptions, five zones, invasion–succession; diagram.</p><p><b>2. Hoyt (1939):</b> sectors along transport, rent; diagram.</p><p><b>3. Harris–Ullman (1945):</b> reasons for multiple nuclei (specialised facilities, agglomeration, repulsion of incompatible uses, rent); diagram.</p><p><b>4. Comparison and criticism:</b> based on American cities; ignore culture, planning, Third World cities (McGee).</p><p><b>5. Application to an Indian city</b> (e.g., Delhi, Kolkata).</p><p><b>Conclusion:</b> Real cities combine elements of all three models.</p>',
      hi: '<p><b>भूमिका:</b> नगरों में भूमि उपयोगों की एक पहचानी जा सकने वाली आंतरिक व्यवस्था होती है; शास्त्रीय मॉडल इसे समझाते हैं।</p><p><b>1. बर्गेस (1925):</b> मान्यताएँ, पाँच क्षेत्र, आक्रमण–अनुक्रमण; आरेख।</p><p><b>2. हॉयट (1939):</b> परिवहन के साथ खंड, किराया; आरेख।</p><p><b>3. हैरिस–उलमैन (1945):</b> बहु-नाभिक के कारण (विशिष्ट सुविधाएँ, संकेंद्रण, असंगत उपयोगों का प्रतिकर्षण, किराया); आरेख।</p><p><b>4. तुलना और आलोचना:</b> अमेरिकी नगरों पर आधारित; संस्कृति, नियोजन, तृतीय विश्व के नगरों (मैकगी) की उपेक्षा।</p><p><b>5. किसी भारतीय नगर पर अनुप्रयोग</b> (जैसे दिल्ली, कोलकाता)।</p><p><b>निष्कर्ष:</b> वास्तविक नगर तीनों मॉडलों के तत्वों का मिश्रण हैं।</p>'
    }
  });

  T.push({
    id: 'g5-t7',
    title: { en: 'Central Place Theory, Rank-Size Rule & Primate City', hi: 'केंद्रीय स्थान सिद्धांत, कोटि-आकार नियम एवं प्रमुख नगर' },
    concept: {
      en: '<p><b>Central Place Theory — Walter Christaller (1933)</b>, based on southern Germany. A <b>central place</b> is a settlement that supplies goods and services to the area around it (its complementary region).</p><ul><li><b>Threshold</b> = minimum population/demand needed for a good or service to survive.</li><li><b>Range</b> = maximum distance people will travel to buy it.</li><li>Assumptions: an <b>isotropic</b> (uniform) flat plain, evenly spread population and purchasing power, transport equally easy in all directions, people buy from the nearest centre.</li><li>Market areas become <b>hexagons</b> — circles would leave gaps or overlap; hexagons fill space fully.</li><li><b>K = 3 — marketing principle</b> (each higher centre serves its own area plus 1/3 of six neighbours = 3 units).</li><li><b>K = 4 — traffic / transport principle</b> (most centres lie on straight routes between bigger centres).</li><li><b>K = 7 — administrative principle</b> (each lower centre falls wholly inside one higher centre’s area; no sharing).</li></ul><p><b>August Lösch (1940, English 1954)</b> modified it: allowed variable K values, overlaid many hexagon nets and rotated them to get <b>city-rich and city-poor sectors</b>; based on profit maximisation.</p><p><b>Rank-Size Rule — G.K. Zipf (1949):</b> P<sub>r</sub> = P<sub>1</sub> ÷ r — the city of rank r has 1/r of the largest city’s population (2nd city = half, 3rd = one-third…). On log–log graph it forms a straight line. (Felix Auerbach had noticed this regularity in 1913.)</p><p><b>Primate City — Mark Jefferson (1939), “The Law of the Primate City”:</b> a country’s leading city is disproportionately larger (often more than twice the second city) and dominates its economy, politics and culture — e.g., Bangkok, Lima, Paris, London.</p>',
      hi: '<p><b>केंद्रीय स्थान सिद्धांत — वॉल्टर क्रिस्टालर (1933)</b>, दक्षिणी जर्मनी पर आधारित। <b>केंद्रीय स्थान</b> वह बस्ती है जो अपने आसपास के क्षेत्र (पूरक प्रदेश) को वस्तुएँ और सेवाएँ देती है।</p><ul><li><b>देहली/सीमा (Threshold)</b> = किसी वस्तु या सेवा के टिकने के लिए आवश्यक न्यूनतम जनसंख्या/माँग।</li><li><b>परास (Range)</b> = वह अधिकतम दूरी जो लोग उसे खरीदने के लिए तय करेंगे।</li><li>मान्यताएँ: <b>समदैशिक (Isotropic)</b> (एकसमान) समतल मैदान, समान रूप से फैली जनसंख्या और क्रय शक्ति, सभी दिशाओं में समान परिवहन, लोग निकटतम केंद्र से खरीदते हैं।</li><li>बाज़ार क्षेत्र <b>षट्भुज</b> बन जाते हैं — वृत्त या तो खाली जगह छोड़ते या एक-दूसरे पर चढ़ते; षट्भुज जगह पूरी भर देते हैं।</li><li><b>K = 3 — बाज़ार (विपणन) सिद्धांत</b> (प्रत्येक उच्च केंद्र अपना क्षेत्र और छह पड़ोसियों का 1/3 भाग सेवित करता है = 3 इकाई)।</li><li><b>K = 4 — यातायात / परिवहन सिद्धांत</b> (अधिकांश केंद्र बड़े केंद्रों के बीच सीधे मार्गों पर स्थित)।</li><li><b>K = 7 — प्रशासनिक सिद्धांत</b> (प्रत्येक निचला केंद्र पूरी तरह एक ही उच्च केंद्र के क्षेत्र में; कोई साझेदारी नहीं)।</li></ul><p><b>ऑगस्ट लॉश (1940, अंग्रेज़ी 1954)</b> ने संशोधन किया: परिवर्ती K मान, कई षट्भुज जालों को एक-दूसरे पर रखकर घुमाया, जिससे <b>नगर-समृद्ध और नगर-विरल खंड</b> बने; लाभ अधिकतमीकरण पर आधारित।</p><p><b>कोटि-आकार नियम — जी.के. ज़िफ़ (1949):</b> P<sub>r</sub> = P<sub>1</sub> ÷ r — r कोटि के नगर की जनसंख्या सबसे बड़े नगर की 1/r होती है (दूसरा नगर = आधा, तीसरा = एक-तिहाई…)। लघुगणकीय (log–log) ग्राफ़ पर यह सीधी रेखा बनाता है। (फ़ेलिक्स ऑरबाख ने 1913 में यह नियमितता देखी थी।)</p><p><b>प्रमुख नगर (Primate City) — मार्क जेफ़रसन (1939), "The Law of the Primate City":</b> देश का अग्रणी नगर असमान रूप से बड़ा (प्रायः दूसरे नगर से दोगुने से अधिक) होता है और अर्थव्यवस्था, राजनीति व संस्कृति पर हावी रहता है — जैसे बैंकॉक, लीमा, पेरिस, लंदन।</p>'
    },
    keyPoints: [
      { en: 'Christaller, 1933, “Central Places in Southern Germany”.', hi: 'क्रिस्टालर, 1933, "दक्षिणी जर्मनी में केंद्रीय स्थान"।' },
      { en: 'K=3 marketing, K=4 transport/traffic, K=7 administrative.', hi: 'K=3 बाज़ार, K=4 परिवहन/यातायात, K=7 प्रशासनिक।' },
      { en: 'Threshold = minimum demand; Range = maximum distance travelled.', hi: 'देहली = न्यूनतम माँग; परास = तय की गई अधिकतम दूरी।' },
      { en: 'Hexagonal market areas avoid gaps and overlaps.', hi: 'षट्भुजाकार बाज़ार क्षेत्र रिक्त स्थान और अतिव्याप्ति से बचाते हैं।' },
      { en: 'Lösch: variable K, city-rich and city-poor sectors.', hi: 'लॉश: परिवर्ती K, नगर-समृद्ध और नगर-विरल खंड।' },
      { en: 'Rank-size rule: Pr = P1/r — Zipf, 1949.', hi: 'कोटि-आकार नियम: Pr = P1/r — ज़िफ़, 1949।' },
      { en: 'Law of the Primate City: Mark Jefferson, 1939.', hi: 'प्रमुख नगर का नियम: मार्क जेफ़रसन, 1939।' }
    ],
    example: {
      en: 'Rank-size check: if the largest city has 20 million people, the 4th city should have about 5 million (20 ÷ 4). Bangkok is many times larger than Thailand’s second city — a textbook primate city — while India’s city system is closer to rank-size.',
      hi: 'कोटि-आकार जाँच: यदि सबसे बड़े नगर में 2 करोड़ लोग हैं, तो चौथे नगर में लगभग 50 लाख होने चाहिए (2 करोड़ ÷ 4)। बैंकॉक थाईलैंड के दूसरे नगर से कई गुना बड़ा है — प्रमुख नगर का पाठ्यपुस्तक उदाहरण — जबकि भारत का नगर तंत्र कोटि-आकार के अधिक निकट है।'
    },
    table: {
      title: 'Christaller’s three principles',
      head: ['K value', 'Principle', 'How lower centres sit', 'Best for'],
      rows: [
        ['K = 3', 'Marketing', 'At corners of higher hexagon, shared by 3', 'Shortest trips for shoppers'],
        ['K = 4', 'Traffic / transport', 'At mid-points of hexagon sides, on routes', 'Efficient road network'],
        ['K = 7', 'Administrative', 'Fully inside one higher area', 'Clear political control']
      ]
    },
    trick: {
      en: '“3-4-7 = Market, Move, Manage” (Marketing, Movement/transport, Management/administration). Zipf: “Second is half, third is a third.” Jefferson’s primate = “King-size city”.',
      hi: '"3-4-7 = बाज़ार, बढ़ना (परिवहन), बंदोबस्त (प्रशासन)"। ज़िफ़: "दूसरा आधा, तीसरा तिहाई।" जेफ़रसन का प्रमुख नगर = "राजा आकार का नगर"।'
    },
    mindmap: {
      label: 'Settlement systems',
      children: [
        { label: 'Christaller 1933', children: [ { label: 'Threshold & range' }, { label: 'Hexagons' }, { label: 'K = 3, 4, 7' } ] },
        { label: 'Lösch 1940', children: [ { label: 'Variable K' }, { label: 'City-rich sectors' } ] },
        { label: 'City size', children: [ { label: 'Rank-size — Zipf 1949' }, { label: 'Primate — Jefferson 1939' } ] }
      ]
    },
    asked: {
      en: 'Match K value–principle (almost every year in some form), assertion–reason on hexagons, numerical on rank-size, and author of primate city law.',
      hi: 'K मान–सिद्धांत सुमेलन (किसी न किसी रूप में लगभग हर बार), षट्भुज पर अभिकथन–कारण, कोटि-आकार पर संख्यात्मक प्रश्न, और प्रमुख नगर नियम के लेखक।'
    },
    answer: {
      en: '<p><b>Intro:</b> Christaller (1933) explained the number, size and spacing of settlements as service centres.</p><p><b>1. Concepts:</b> central place, centrality, threshold, range, complementary region.</p><p><b>2. Assumptions</b> (isotropic plain etc.).</p><p><b>3. Hexagonal market areas and hierarchy:</b> K=3, 4, 7 with diagrams of each.</p><p><b>4. Lösch’s modification</b> and later tests (e.g., studies in India by geographers on market centres).</p><p><b>5. Criticism:</b> unrealistic assumptions, static, ignores industry; but useful for planning growth centres and service location.</p><p><b>Conclusion:</b> Still a foundation of settlement geography and regional planning.</p>',
      hi: '<p><b>भूमिका:</b> क्रिस्टालर (1933) ने बस्तियों की संख्या, आकार और दूरी को सेवा केंद्रों के रूप में समझाया।</p><p><b>1. संकल्पनाएँ:</b> केंद्रीय स्थान, केंद्रीयता, देहली, परास, पूरक प्रदेश।</p><p><b>2. मान्यताएँ</b> (समदैशिक मैदान आदि)।</p><p><b>3. षट्भुजाकार बाज़ार क्षेत्र और पदानुक्रम:</b> K=3, 4, 7 प्रत्येक के आरेख सहित।</p><p><b>4. लॉश का संशोधन</b> और बाद के परीक्षण (जैसे भारत में बाज़ार केंद्रों पर भूगोलवेत्ताओं के अध्ययन)।</p><p><b>5. आलोचना:</b> अवास्तविक मान्यताएँ, स्थिर, उद्योग की उपेक्षा; पर विकास केंद्रों और सेवा अवस्थिति के नियोजन में उपयोगी।</p><p><b>निष्कर्ष:</b> आज भी अधिवास भूगोल और प्रादेशिक नियोजन की नींव।</p>'
    }
  });

  var U = window.NETDATA.units.find(function (u) { return u.id === 'g5'; });
  U.descriptive = [
    {
      q: { en: 'Critically examine the Demographic Transition Theory and its relevance to India.', hi: 'जनांकिकीय संक्रमण सिद्धांत का आलोचनात्मक परीक्षण कीजिए तथा भारत के लिए इसकी प्रासंगिकता बताइए।' },
      outline: {
        en: '<ul><li>Origin: Thompson 1929, Notestein 1945.</li><li>Five stages with DTM graph.</li><li>India: Stage 1 till 1921, Stage 2 1921–1981, Stage 3 since; state differences (Kerala, Tamil Nadu vs Bihar, UP).</li><li>Criticism: Eurocentric, ignores migration and culture, no time-frame.</li><li>Conclusion: India likely to reach Stage 4 in coming decades; plan for ageing and dividend.</li></ul>',
        hi: '<ul><li>उत्पत्ति: थॉम्पसन 1929, नोटेस्टीन 1945।</li><li>DTM ग्राफ़ सहित पाँच अवस्थाएँ।</li><li>भारत: 1921 तक अवस्था 1, 1921–1981 अवस्था 2, उसके बाद अवस्था 3; राज्यों में अंतर (केरल, तमिलनाडु बनाम बिहार, उ.प्र.)।</li><li>आलोचना: यूरोप-केंद्रित, प्रवास और संस्कृति की उपेक्षा, कोई समय-सीमा नहीं।</li><li>निष्कर्ष: भारत आने वाले दशकों में अवस्था 4 तक पहुँच सकता है; वृद्धावस्था और लाभांश हेतु नियोजन।</li></ul>'
      }
    },
    {
      q: { en: 'Discuss the major theories of migration with special reference to Ravenstein and Lee.', hi: 'रेवेन्स्टीन और ली के विशेष संदर्भ में प्रवास के प्रमुख सिद्धांतों की चर्चा कीजिए।' },
      outline: {
        en: '<ul><li>Define migration; types.</li><li>Ravenstein’s laws (1885, 1889) — list and evaluate.</li><li>Lee (1966) — origin, destination, intervening obstacles, personal factors; diagram.</li><li>Zelinsky’s mobility transition, Stouffer, Todaro.</li><li>Indian examples; conclusion on relevance today.</li></ul>',
        hi: '<ul><li>प्रवास की परिभाषा; प्रकार।</li><li>रेवेन्स्टीन के नियम (1885, 1889) — सूची और मूल्यांकन।</li><li>ली (1966) — उद्गम, गंतव्य, मध्यवर्ती बाधाएँ, व्यक्तिगत कारक; आरेख।</li><li>ज़ेलिंस्की का गतिशीलता संक्रमण, स्टॉफ़र, टोडारो।</li><li>भारतीय उदाहरण; आज की प्रासंगिकता पर निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'Explain Christaller’s Central Place Theory. How did Lösch modify it?', hi: 'क्रिस्टालर के केंद्रीय स्थान सिद्धांत की व्याख्या कीजिए। लॉश ने इसमें क्या संशोधन किया?' },
      outline: {
        en: '<ul><li>Christaller 1933; concepts of threshold and range.</li><li>Assumptions; hexagonal market areas.</li><li>K=3, K=4, K=7 principles with diagrams.</li><li>Lösch 1940: variable K, profit maximisation, city-rich and city-poor sectors.</li><li>Criticism and planning relevance.</li></ul>',
        hi: '<ul><li>क्रिस्टालर 1933; देहली और परास की संकल्पना।</li><li>मान्यताएँ; षट्भुजाकार बाज़ार क्षेत्र।</li><li>आरेखों सहित K=3, K=4, K=7 सिद्धांत।</li><li>लॉश 1940: परिवर्ती K, लाभ अधिकतमीकरण, नगर-समृद्ध और नगर-विरल खंड।</li><li>आलोचना और नियोजन में प्रासंगिकता।</li></ul>'
      }
    },
    {
      q: { en: 'Compare the concentric zone, sector and multiple nuclei models of urban structure.', hi: 'नगरीय संरचना के संकेंद्रीय वलय, खंड और बहु-नाभिक मॉडलों की तुलना कीजिए।' },
      outline: {
        en: '<ul><li>Intro: Chicago School of urban ecology.</li><li>Burgess 1925 — five zones, diagram.</li><li>Hoyt 1939 — sectors, diagram.</li><li>Harris & Ullman 1945 — multiple nuclei, diagram.</li><li>Comparison table: basis, shape, process, limitations.</li><li>Applicability to Indian cities; conclusion.</li></ul>',
        hi: '<ul><li>भूमिका: नगरीय पारिस्थितिकी का शिकागो संप्रदाय।</li><li>बर्गेस 1925 — पाँच क्षेत्र, आरेख।</li><li>हॉयट 1939 — खंड, आरेख।</li><li>हैरिस और उलमैन 1945 — बहु-नाभिक, आरेख।</li><li>तुलना तालिका: आधार, आकार, प्रक्रिया, सीमाएँ।</li><li>भारतीय नगरों पर लागू होना; निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'Classify rural settlements of India and explain the factors responsible for their types and patterns.', hi: 'भारत के ग्रामीण अधिवासों का वर्गीकरण कीजिए तथा उनके प्रकारों और प्रतिरूपों के लिए उत्तरदायी कारकों की व्याख्या कीजिए।' },
      outline: {
        en: '<ul><li>Define rural settlement; site and situation.</li><li>Types: clustered, semi-clustered, hamleted, dispersed — with regions and sketches.</li><li>Patterns: linear, rectangular, circular, star, T-shaped, double.</li><li>Factors: physical, socio-cultural, security, historical.</li><li>Map of India showing settlement types; conclusion.</li></ul>',
        hi: '<ul><li>ग्रामीण अधिवास की परिभाषा; स्थल और स्थिति।</li><li>प्रकार: गुच्छित, अर्ध-गुच्छित, पल्ली, परिक्षिप्त — प्रदेशों और रेखाचित्रों सहित।</li><li>प्रतिरूप: रैखिक, आयताकार, वृत्ताकार, तारा, T-आकार, दोहरा।</li><li>कारक: भौतिक, सामाजिक-सांस्कृतिक, सुरक्षा, ऐतिहासिक।</li><li>अधिवास प्रकार दर्शाता भारत का मानचित्र; निष्कर्ष।</li></ul>'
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
    id: 'g5-q1', unit: 'g5', topic: 'g5-t1', kind: 'pyq',
    q: { en: 'According to Census of India 2011, the sex ratio of India (females per 1,000 males) is:', hi: 'भारत की जनगणना 2011 के अनुसार भारत का लिंगानुपात (प्रति 1,000 पुरुषों पर महिलाएँ) है:' },
    options: [ '933', '927', '943', '950' ],
    answer: 2,
    explain: { en: 'Census 2011 (final) sex ratio = 943. 933 was the figure of Census 2001 and 927 of Census 1991 — they are traps for students who remember an older census. 950 is not any recent census value.', hi: 'जनगणना 2011 (अंतिम) लिंगानुपात = 943। 933 जनगणना 2001 का और 927 जनगणना 1991 का आँकड़ा था — पुरानी जनगणना याद रखने वालों के लिए जाल। 950 किसी हालिया जनगणना का मान नहीं है।' }
  });

  Q.push({
    id: 'g5-q2', unit: 'g5', topic: 'g5-t1', kind: 'practice',
    q: { en: 'Physiological density of population is the ratio of:', hi: 'जनसंख्या का कायिक घनत्व किसका अनुपात है?' },
    options: [ { en: 'Total population to arable (cultivable) land', hi: 'कुल जनसंख्या और कृषि योग्य भूमि' }, { en: 'Total population to total area', hi: 'कुल जनसंख्या और कुल क्षेत्रफल' }, { en: 'Agricultural population to total area', hi: 'कृषि जनसंख्या और कुल क्षेत्रफल' }, { en: 'Urban population to built-up area', hi: 'नगरीय जनसंख्या और निर्मित क्षेत्र' } ],
    answer: 0,
    explain: { en: 'Physiological density = total population ÷ arable land; it shows pressure on land that can grow food. Total population ÷ total area is arithmetic density. Agricultural density uses agricultural population ÷ arable land (not total area). The last option is not a standard density measure.', hi: 'कायिक घनत्व = कुल जनसंख्या ÷ कृषि योग्य भूमि; यह भोजन उगाने योग्य भूमि पर दबाव दिखाता है। कुल जनसंख्या ÷ कुल क्षेत्रफल गणितीय घनत्व है। कृषि घनत्व में कृषि जनसंख्या ÷ कृषि योग्य भूमि (कुल क्षेत्रफल नहीं) लेते हैं। अंतिम विकल्प मानक घनत्व माप नहीं है।' }
  });

  Q.push({
    id: 'g5-q3', unit: 'g5', topic: 'g5-t1', kind: 'pyq',
    q: { en: 'In the demographic history of India, the year 1921 is known as the:', hi: 'भारत के जनांकिकीय इतिहास में वर्ष 1921 किस नाम से जाना जाता है?' },
    options: [ { en: 'Year of population explosion', hi: 'जनसंख्या विस्फोट का वर्ष' }, { en: 'Year of the first synchronous census', hi: 'प्रथम समकालिक जनगणना का वर्ष' }, { en: 'Year of the highest growth rate', hi: 'सर्वाधिक वृद्धि दर का वर्ष' }, { en: 'Year of the great divide', hi: 'महान विभाजक वर्ष' } ],
    answer: 3,
    explain: { en: '1911–21 was the only decade with negative growth (epidemics like influenza); after 1921 India’s population never declined, so 1921 is the “year of the great divide”. Population explosion refers to 1951–81, the first synchronous census was 1881, and the highest growth rate came in 1961–71.', hi: '1911–21 ऋणात्मक वृद्धि वाला एकमात्र दशक था (इन्फ्लुएंज़ा जैसी महामारियाँ); 1921 के बाद भारत की जनसंख्या कभी नहीं घटी, इसलिए 1921 "महान विभाजक वर्ष" है। जनसंख्या विस्फोट 1951–81 को कहते हैं, प्रथम समकालिक जनगणना 1881 में हुई, और सर्वाधिक वृद्धि दर 1961–71 में रही।' }
  });

  Q.push({
    id: 'g5-q4', unit: 'g5', topic: 'g5-t1', kind: 'pyq',
    q: { en: 'Which one of the following statements about Census of India 2011 is NOT correct?', hi: 'भारत की जनगणना 2011 के संबंध में निम्नलिखित में से कौन-सा कथन सही नहीं है?' },
    options: [ { en: 'Kerala has the highest sex ratio among states.', hi: 'राज्यों में केरल का लिंगानुपात सर्वाधिक है।' }, { en: 'Sikkim is the most populous state.', hi: 'सिक्किम सबसे अधिक जनसंख्या वाला राज्य है।' }, { en: 'Bihar has the highest population density among states.', hi: 'राज्यों में बिहार का जनसंख्या घनत्व सर्वाधिक है।' }, { en: 'Haryana has the lowest sex ratio among states.', hi: 'राज्यों में हरियाणा का लिंगानुपात न्यूनतम है।' } ],
    answer: 1,
    explain: { en: 'Sikkim is the LEAST populous state; Uttar Pradesh is the most populous. The other three are correct: Kerala 1084 (highest sex ratio), Bihar 1106 per km² (highest density among states), Haryana 879 (lowest sex ratio).', hi: 'सिक्किम सबसे कम जनसंख्या वाला राज्य है; सबसे अधिक उत्तर प्रदेश है। बाकी तीनों सही हैं: केरल 1084 (सर्वाधिक लिंगानुपात), बिहार 1106 प्रति वर्ग किमी (राज्यों में सर्वाधिक घनत्व), हरियाणा 879 (न्यूनतम लिंगानुपात)।' }
  });

  Q.push({
    id: 'g5-q5', unit: 'g5', topic: 'g5-t2', kind: 'pyq',
    q: { en: 'T.R. Malthus published “An Essay on the Principle of Population” in:', hi: 'टी.आर. माल्थस ने "An Essay on the Principle of Population" कब प्रकाशित किया?' },
    options: [ '1776', '1798', '1859', '1826' ],
    answer: 1,
    explain: { en: 'Malthus’ essay appeared in 1798. 1776 is Adam Smith’s Wealth of Nations, 1859 is Darwin’s Origin of Species, and 1826 is Von Thünen’s Isolated State — all famous years used as distractors.', hi: 'माल्थस का निबंध 1798 में प्रकाशित हुआ। 1776 एडम स्मिथ की Wealth of Nations, 1859 डार्विन की Origin of Species, और 1826 वॉन थ्यूनेन की Isolated State का वर्ष है — सभी प्रसिद्ध वर्ष जो भ्रमित करने हेतु रखे गए हैं।' }
  });

  Q.push({
    id: 'g5-q6', unit: 'g5', topic: 'g5-t2', kind: 'pyq',
    q: { en: 'Assertion (A): Population grows very rapidly in the second stage of the demographic transition.<br>Reason (R): In this stage the death rate declines sharply while the birth rate remains high.', hi: 'अभिकथन (A): जनांकिकीय संक्रमण की दूसरी अवस्था में जनसंख्या बहुत तेज़ी से बढ़ती है।<br>कारण (R): इस अवस्था में मृत्यु दर तेज़ी से घटती है जबकि जन्म दर ऊँची बनी रहती है।' },
    options: AR,
    answer: 0,
    explain: { en: 'Both are true and R explains A: growth = birth rate − death rate, so when deaths fall (medicine, food, hygiene) but births stay high, the gap — and growth — becomes very large. That is the population explosion of Stage 2.', hi: 'दोनों सही हैं और R, A की व्याख्या करता है: वृद्धि = जन्म दर − मृत्यु दर, इसलिए जब मृत्यु घटती है (दवा, भोजन, स्वच्छता) पर जन्म ऊँचा रहता है, तो अंतर — और वृद्धि — बहुत बड़ी हो जाती है। यही अवस्था 2 का जनसंख्या विस्फोट है।' }
  });

  Q.push({
    id: 'g5-q7', unit: 'g5', topic: 'g5-t2', kind: 'pyq',
    q: { en: 'Match List-I (Stage of demographic transition) with List-II (Feature):<br>List-I: A. Stage I  B. Stage II  C. Stage IV  D. Stage V<br>List-II: i. Low birth rate, low death rate  ii. Birth rate below death rate  iii. High birth rate, high death rate  iv. High birth rate, rapidly falling death rate', hi: 'सूची-I (जनांकिकीय संक्रमण की अवस्था) को सूची-II (विशेषता) से सुमेलित कीजिए:<br>सूची-I: A. अवस्था I  B. अवस्था II  C. अवस्था IV  D. अवस्था V<br>सूची-II: i. निम्न जन्म दर, निम्न मृत्यु दर  ii. जन्म दर मृत्यु दर से कम  iii. उच्च जन्म दर, उच्च मृत्यु दर  iv. उच्च जन्म दर, तेज़ी से घटती मृत्यु दर' },
    options: [ 'A-iii, B-i, C-iv, D-ii', 'A-iv, B-iii, C-i, D-ii', 'A-iii, B-iv, C-ii, D-i', 'A-iii, B-iv, C-i, D-ii' ],
    answer: 3,
    explain: { en: 'Stage I high stationary (iii), Stage II early expanding — death rate falls, birth rate high (iv), Stage IV low stationary (i), Stage V declining — births below deaths (ii). Option 3 swaps Stages IV and V; options 1 and 2 misplace Stage II.', hi: 'अवस्था I उच्च स्थिर (iii), अवस्था II प्रारंभिक विस्तार — मृत्यु दर घटती, जन्म दर ऊँची (iv), अवस्था IV निम्न स्थिर (i), अवस्था V ह्रासमान — जन्म मृत्यु से कम (ii)। विकल्प 3 में अवस्था IV और V उलटी हैं; विकल्प 1 और 2 में अवस्था II गलत है।' }
  });

  Q.push({
    id: 'g5-q8', unit: 'g5', topic: 'g5-t2', kind: 'practice',
    q: { en: 'Which of the following is a “positive check” in Malthus’ theory?', hi: 'माल्थस के सिद्धांत में निम्नलिखित में से कौन-सा "सकारात्मक नियंत्रण" है?' },
    options: [ { en: 'Late marriage', hi: 'देर से विवाह' }, { en: 'Moral restraint', hi: 'नैतिक संयम' }, { en: 'Famine', hi: 'अकाल' }, { en: 'Celibacy', hi: 'ब्रह्मचर्य' } ],
    answer: 2,
    explain: { en: 'Positive checks raise the death rate — famine, disease, war. Late marriage, moral restraint and celibacy reduce births, so they are preventive checks. “Positive” here does not mean “good”; it means nature actively cuts population.', hi: 'सकारात्मक नियंत्रण मृत्यु दर बढ़ाते हैं — अकाल, रोग, युद्ध। देर से विवाह, नैतिक संयम और ब्रह्मचर्य जन्म घटाते हैं, इसलिए वे निवारक नियंत्रण हैं। यहाँ "सकारात्मक" का अर्थ "अच्छा" नहीं; इसका अर्थ है प्रकृति सक्रिय रूप से जनसंख्या घटाती है।' }
  });

  Q.push({
    id: 'g5-q9', unit: 'g5', topic: 'g5-t3', kind: 'pyq',
    q: { en: 'Which one of the following is NOT one of Ravenstein’s laws of migration?', hi: 'निम्नलिखित में से कौन-सा रेवेन्स्टीन के प्रवास नियमों में से नहीं है?' },
    options: [ { en: 'The majority of migrants move only a short distance.', hi: 'अधिकांश प्रवासी केवल कम दूरी तय करते हैं।' }, { en: 'Each main current of migration produces a compensating counter-current.', hi: 'प्रवास की प्रत्येक मुख्य धारा एक प्रतिपूरक प्रति-धारा उत्पन्न करती है।' }, { en: 'Females are more migratory than males over short distances.', hi: 'कम दूरी पर महिलाएँ पुरुषों से अधिक प्रवासी होती हैं।' }, { en: 'Natives of towns are more migratory than those of rural areas.', hi: 'नगरों के मूल निवासी ग्रामीण क्षेत्रों के लोगों से अधिक प्रवासी होते हैं।' } ],
    answer: 3,
    explain: { en: 'Ravenstein said the opposite: town natives are LESS migratory than people of rural areas. Short-distance moves, counter-currents and female dominance in short-distance migration are all genuine Ravenstein laws.', hi: 'रेवेन्स्टीन ने इसका उलटा कहा: नगरों के मूल निवासी ग्रामीण लोगों से कम प्रवासी होते हैं। कम दूरी का प्रवास, प्रति-धारा और कम दूरी के प्रवास में महिलाओं की प्रधानता — सभी वास्तविक रेवेन्स्टीन नियम हैं।' }
  });

  Q.push({
    id: 'g5-q10', unit: 'g5', topic: 'g5-t3', kind: 'pyq',
    q: { en: 'Arrange the following migration theories in chronological order:<br>a. Lee’s theory of migration<br>b. Zelinsky’s mobility transition<br>c. Ravenstein’s laws of migration<br>d. Stouffer’s intervening opportunities', hi: 'निम्नलिखित प्रवास सिद्धांतों को कालक्रम में व्यवस्थित कीजिए:<br>a. ली का प्रवास सिद्धांत<br>b. ज़ेलिंस्की का गतिशीलता संक्रमण<br>c. रेवेन्स्टीन के प्रवास नियम<br>d. स्टॉफ़र के मध्यवर्ती अवसर' },
    options: [ 'c, d, a, b', 'c, a, d, b', 'd, c, a, b', 'c, d, b, a' ],
    answer: 0,
    explain: { en: 'Ravenstein 1885/1889 (c) → Stouffer 1940 (d) → Lee 1966 (a) → Zelinsky 1971 (b). Trick: “Ravi Saw Lee’s Zebra”. Option 4 puts Zelinsky before Lee — wrong by five years.', hi: 'रेवेन्स्टीन 1885/1889 (c) → स्टॉफ़र 1940 (d) → ली 1966 (a) → ज़ेलिंस्की 1971 (b)। ट्रिक: "Ravi Saw Lee’s Zebra"। विकल्प 4 ज़ेलिंस्की को ली से पहले रखता है — पाँच वर्ष से गलत।' }
  });

  Q.push({
    id: 'g5-q11', unit: 'g5', topic: 'g5-t3', kind: 'pyq',
    q: { en: 'Match List-I (Thinker) with List-II (Concept):<br>List-I: A. E.S. Lee  B. W. Zelinsky  C. S.A. Stouffer  D. M.P. Todaro<br>List-II: i. Intervening opportunities  ii. Mobility transition  iii. Expected urban income  iv. Intervening obstacles', hi: 'सूची-I (विचारक) को सूची-II (संकल्पना) से सुमेलित कीजिए:<br>सूची-I: A. ई.एस. ली  B. डब्ल्यू. ज़ेलिंस्की  C. एस.ए. स्टॉफ़र  D. एम.पी. टोडारो<br>सूची-II: i. मध्यवर्ती अवसर  ii. गतिशीलता संक्रमण  iii. अपेक्षित नगरीय आय  iv. मध्यवर्ती बाधाएँ' },
    options: [ 'A-i, B-ii, C-iv, D-iii', 'A-iv, B-ii, C-i, D-iii', 'A-iv, B-iii, C-i, D-ii', 'A-ii, B-iv, C-i, D-iii' ],
    answer: 1,
    explain: { en: 'Lee talked of intervening OBSTACLES (iv); Stouffer of intervening OPPORTUNITIES (i) — the classic confusion. Zelinsky = mobility transition (ii); Todaro = expected urban income (iii). Option 1 swaps Lee and Stouffer.', hi: 'ली ने मध्यवर्ती बाधाओं (iv) की बात की; स्टॉफ़र ने मध्यवर्ती अवसरों (i) की — यह क्लासिक भ्रम है। ज़ेलिंस्की = गतिशीलता संक्रमण (ii); टोडारो = अपेक्षित नगरीय आय (iii)। विकल्प 1 में ली और स्टॉफ़र उलटे हैं।' }
  });

  Q.push({
    id: 'g5-q12', unit: 'g5', topic: 'g5-t4', kind: 'practice',
    q: { en: 'The dependency ratio is calculated as:', hi: 'निर्भरता अनुपात की गणना कैसे की जाती है?' },
    options: [ { en: '(Population 15–64) ÷ (Population 0–14 + 65+) × 100', hi: '(15–64 की जनसंख्या) ÷ (0–14 + 65+ की जनसंख्या) × 100' }, { en: '(Population 0–14) ÷ total population × 100', hi: '(0–14 की जनसंख्या) ÷ कुल जनसंख्या × 100' }, { en: '(Population 0–14 + 65+) ÷ (Population 15–64) × 100', hi: '(0–14 + 65+ की जनसंख्या) ÷ (15–64 की जनसंख्या) × 100' }, { en: '(Population 65+) ÷ (Population 0–14) × 100', hi: '(65+ की जनसंख्या) ÷ (0–14 की जनसंख्या) × 100' } ],
    answer: 2,
    explain: { en: 'Dependents (children 0–14 and elderly 65+) are divided by the working-age group (15–64). Option 1 is the formula turned upside down; option 2 is only the share of children; option 4 is the ageing index.', hi: 'आश्रितों (0–14 के बच्चे और 65+ के वृद्ध) को कार्यशील आयु वर्ग (15–64) से भाग देते हैं। विकल्प 1 उल्टा सूत्र है; विकल्प 2 केवल बच्चों का हिस्सा है; विकल्प 4 वृद्धता सूचकांक (ageing index) है।' }
  });

  Q.push({
    id: 'g5-q13', unit: 'g5', topic: 'g5-t4', kind: 'pyq',
    q: { en: 'An age–sex pyramid with a broad base and a narrow top indicates:', hi: 'चौड़े आधार और संकरे शीर्ष वाला आयु–लिंग पिरामिड क्या दर्शाता है?' },
    options: [ { en: 'High birth rate and a young population', hi: 'उच्च जन्म दर और युवा जनसंख्या' }, { en: 'Low birth rate and an ageing population', hi: 'निम्न जन्म दर और वृद्ध होती जनसंख्या' }, { en: 'Stable population with equal birth and death rates at low level', hi: 'निम्न स्तर पर समान जन्म और मृत्यु दर वाली स्थिर जनसंख्या' }, { en: 'Large in-migration of working-age males', hi: 'कार्यशील आयु के पुरुषों का बड़ा आप्रवास' } ],
    answer: 0,
    explain: { en: 'A broad base means many babies (high birth rate), and a narrow top means few old people (high death rate, short life) — an expansive pyramid of developing countries. Ageing gives a narrow base (constrictive); stable gives a bell shape; male in-migration bulges only the middle on the male side.', hi: 'चौड़ा आधार = बहुत बच्चे (उच्च जन्म दर), संकरा शीर्ष = कम वृद्ध (उच्च मृत्यु दर, कम आयु) — विकासशील देशों का विस्तारशील पिरामिड। वृद्धावस्था में आधार संकरा (संकुचनशील); स्थिर में घंटी आकार; पुरुष आप्रवास में केवल पुरुष पक्ष का मध्य भाग फूलता है।' }
  });

  Q.push({
    id: 'g5-q14', unit: 'g5', topic: 'g5-t4', kind: 'practice',
    q: { en: 'Assertion (A): In the Census of India, the literacy rate is calculated for the population aged 7 years and above.<br>Reason (R): Children below 7 years are treated as literate if they are attending school.', hi: 'अभिकथन (A): भारत की जनगणना में साक्षरता दर 7 वर्ष और अधिक आयु की जनसंख्या के लिए निकाली जाती है।<br>कारण (R): 7 वर्ष से कम आयु के बच्चे यदि विद्यालय जाते हैं तो साक्षर माने जाते हैं।' },
    options: AR,
    answer: 2,
    explain: { en: 'A is true. R is false: all children aged 0–6 are treated as illiterate (left out of the base) even if they go to school, because reading-writing with understanding is assumed only from age 7. So option 3.', hi: 'A सही है। R गलत है: 0–6 आयु के सभी बच्चे निरक्षर माने जाते हैं (आधार से बाहर), भले ही वे विद्यालय जाते हों, क्योंकि समझ के साथ पढ़ना-लिखना 7 वर्ष से माना जाता है। अतः विकल्प 3।' }
  });

  Q.push({
    id: 'g5-q15', unit: 'g5', topic: 'g5-t5', kind: 'pyq',
    q: { en: 'Compact (clustered) rural settlements in the dry parts of Rajasthan are mainly due to:', hi: 'राजस्थान के शुष्क भागों में संहत (गुच्छित) ग्रामीण अधिवास मुख्यतः किस कारण हैं?' },
    options: [ { en: 'Fertile alluvial soils', hi: 'उपजाऊ जलोढ़ मिट्टी' }, { en: 'Scarcity of water', hi: 'जल की कमी' }, { en: 'Rugged hilly terrain', hi: 'ऊबड़-खाबड़ पहाड़ी भूभाग' }, { en: 'Dense forest cover', hi: 'घना वन आवरण' } ],
    answer: 1,
    explain: { en: 'People live close together around the few available water sources (wells, tanks), making compact villages. Fertile alluvium explains clustering in the Ganga plain, not Rajasthan. Rugged terrain and forests lead to dispersed settlements, the opposite type.', hi: 'लोग कुछ उपलब्ध जल स्रोतों (कुएँ, तालाब) के चारों ओर पास-पास रहते हैं, जिससे संहत गाँव बनते हैं। उपजाऊ जलोढ़ गंगा मैदान के गुच्छन को समझाता है, राजस्थान को नहीं। ऊबड़-खाबड़ भूभाग और वन परिक्षिप्त अधिवास बनाते हैं, जो विपरीत प्रकार है।' }
  });

  Q.push({
    id: 'g5-q16', unit: 'g5', topic: 'g5-t5', kind: 'pyq',
    q: { en: 'Match List-I (Settlement pattern) with List-II (Typical situation):<br>List-I: A. Linear  B. Circular  C. Star-like  D. T-shaped<br>List-II: i. Around a tank or lake  ii. Along a road, river or canal  iii. At a tri-junction of roads  iv. Where several roads converge', hi: 'सूची-I (अधिवास प्रतिरूप) को सूची-II (विशिष्ट स्थिति) से सुमेलित कीजिए:<br>सूची-I: A. रैखिक  B. वृत्ताकार  C. तारा-आकार  D. T-आकार<br>सूची-II: i. तालाब या झील के चारों ओर  ii. सड़क, नदी या नहर के किनारे  iii. सड़कों के तिराहे पर  iv. जहाँ कई सड़कें मिलती हैं' },
    options: [ 'A-ii, B-iv, C-i, D-iii', 'A-i, B-ii, C-iv, D-iii', 'A-ii, B-i, C-iv, D-iii', 'A-ii, B-i, C-iii, D-iv' ],
    answer: 2,
    explain: { en: 'The shape of the village copies what it grows around: line along a road/river (linear), ring around a tank (circular), rays where many roads meet (star), and a “T” at a three-way junction. Option 4 swaps star and T-shaped; option 1 swaps circular and star.', hi: 'गाँव का आकार उसी की नकल करता है जिसके चारों ओर वह बढ़ता है: सड़क/नदी के साथ रेखा (रैखिक), तालाब के चारों ओर छल्ला (वृत्ताकार), कई सड़कों के मिलने पर किरणें (तारा), और तिराहे पर "T"। विकल्प 4 में तारा और T-आकार उलटे हैं; विकल्प 1 में वृत्ताकार और तारा उलटे हैं।' }
  });

  Q.push({
    id: 'g5-q17', unit: 'g5', topic: 'g5-t6', kind: 'pyq',
    q: { en: 'Match List-I (Concept/model) with List-II (Proponent):<br>List-I: A. Concentric zone model  B. Sector model  C. Multiple nuclei model  D. Megalopolis<br>List-II: i. Homer Hoyt  ii. Jean Gottmann  iii. E.W. Burgess  iv. Harris and Ullman', hi: 'सूची-I (संकल्पना/मॉडल) को सूची-II (प्रतिपादक) से सुमेलित कीजिए:<br>सूची-I: A. संकेंद्रीय वलय मॉडल  B. खंड मॉडल  C. बहु-नाभिक मॉडल  D. मेगालोपोलिस<br>सूची-II: i. होमर हॉयट  ii. जीन गॉटमैन  iii. ई.डब्ल्यू. बर्गेस  iv. हैरिस और उलमैन' },
    options: [ 'A-iii, B-iv, C-i, D-ii', 'A-i, B-iii, C-iv, D-ii', 'A-iii, B-i, C-ii, D-iv', 'A-iii, B-i, C-iv, D-ii' ],
    answer: 3,
    explain: { en: 'Burgess (1925) = concentric zones; Hoyt (1939) = sectors; Harris & Ullman (1945) = multiple nuclei; Gottmann (1961) = megalopolis (Boston–Washington). Option 1 swaps Hoyt and Harris–Ullman; option 2 swaps Burgess and Hoyt.', hi: 'बर्गेस (1925) = संकेंद्रीय वलय; हॉयट (1939) = खंड; हैरिस और उलमैन (1945) = बहु-नाभिक; गॉटमैन (1961) = मेगालोपोलिस (बोस्टन–वॉशिंगटन)। विकल्प 1 में हॉयट और हैरिस–उलमैन उलटे हैं; विकल्प 2 में बर्गेस और हॉयट उलटे हैं।' }
  });

  Q.push({
    id: 'g5-q18', unit: 'g5', topic: 'g5-t6', kind: 'pyq',
    q: { en: 'Arrange the following models of urban structure in chronological order:<br>a. Multiple nuclei model<br>b. Concentric zone model<br>c. Model of the British city (Mann)<br>d. Sector model', hi: 'नगरीय संरचना के निम्नलिखित मॉडलों को कालक्रम में व्यवस्थित कीजिए:<br>a. बहु-नाभिक मॉडल<br>b. संकेंद्रीय वलय मॉडल<br>c. ब्रिटिश नगर का मॉडल (मान)<br>d. खंड मॉडल' },
    options: [ 'b, a, d, c', 'b, d, a, c', 'd, b, a, c', 'b, d, c, a' ],
    answer: 1,
    explain: { en: 'Burgess 1925 (b) → Hoyt 1939 (d) → Harris–Ullman 1945 (a) → Mann 1965 (c). Remember “Rings, Slices, Many hearts”, then the British blend of Burgess and Hoyt. Option 1 puts multiple nuclei before sector — wrong.', hi: 'बर्गेस 1925 (b) → हॉयट 1939 (d) → हैरिस–उलमैन 1945 (a) → मान 1965 (c)। याद रखें "वलय, टुकड़े, कई दिल", फिर बर्गेस और हॉयट का ब्रिटिश मिश्रण। विकल्प 1 बहु-नाभिक को खंड से पहले रखता है — गलत।' }
  });

  Q.push({
    id: 'g5-q19', unit: 'g5', topic: 'g5-t6', kind: 'practice',
    q: { en: 'Which one of the following is NOT a criterion for a “census town” in India?', hi: 'निम्नलिखित में से कौन-सा भारत में "जनगणना नगर" का मानदंड नहीं है?' },
    options: [ { en: 'Minimum population of 5,000', hi: 'न्यूनतम जनसंख्या 5,000' }, { en: 'At least 75% of male main workers in non-agricultural pursuits', hi: 'कम से कम 75% पुरुष मुख्य कामगार गैर-कृषि कार्यों में' }, { en: 'Density of at least 400 persons per km²', hi: 'कम से कम 400 व्यक्ति प्रति वर्ग किमी घनत्व' }, { en: 'Presence of a municipality or municipal corporation', hi: 'नगरपालिका या नगर निगम का होना' } ],
    answer: 3,
    explain: { en: 'Having a municipality, corporation, cantonment board or notified area makes a place a STATUTORY town, not a census town. Census towns have no such body but meet all three demographic tests: 5,000 people, 75% male main workers non-farm, and density 400/km².', hi: 'नगरपालिका, निगम, छावनी बोर्ड या अधिसूचित क्षेत्र होने से कोई स्थान सांविधिक नगर बनता है, जनगणना नगर नहीं। जनगणना नगरों में ऐसा निकाय नहीं होता पर वे तीनों जनांकिकीय शर्तें पूरी करते हैं: 5,000 लोग, 75% पुरुष मुख्य कामगार गैर-कृषि, और 400/वर्ग किमी घनत्व।' }
  });

  Q.push({
    id: 'g5-q20', unit: 'g5', topic: 'g5-t7', kind: 'pyq',
    q: { en: 'Match List-I with List-II:<br>List-I: A. K = 3  B. K = 4  C. K = 7  D. August Lösch<br>List-II: i. Administrative principle  ii. Transport (traffic) principle  iii. Marketing principle  iv. Variable K values and city-rich sectors', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I: A. K = 3  B. K = 4  C. K = 7  D. ऑगस्ट लॉश<br>सूची-II: i. प्रशासनिक सिद्धांत  ii. परिवहन (यातायात) सिद्धांत  iii. बाज़ार सिद्धांत  iv. परिवर्ती K मान और नगर-समृद्ध खंड' },
    options: [ 'A-iii, B-i, C-ii, D-iv', 'A-ii, B-iii, C-i, D-iv', 'A-iii, B-ii, C-i, D-iv', 'A-i, B-ii, C-iii, D-iv' ],
    answer: 2,
    explain: { en: '“3-4-7 = Market, Move, Manage”: K=3 marketing, K=4 transport, K=7 administrative. Lösch let K vary and found city-rich and city-poor sectors. Option 1 swaps K=4 and K=7; option 4 reverses the order completely.', hi: '"3-4-7 = बाज़ार, बढ़ना (परिवहन), बंदोबस्त (प्रशासन)": K=3 बाज़ार, K=4 परिवहन, K=7 प्रशासनिक। लॉश ने K को परिवर्ती माना और नगर-समृद्ध व नगर-विरल खंड पाए। विकल्प 1 में K=4 और K=7 उलटे हैं; विकल्प 4 क्रम को पूरा उलट देता है।' }
  });

  Q.push({
    id: 'g5-q21', unit: 'g5', topic: 'g5-t7', kind: 'pyq',
    q: { en: 'Assertion (A): In Christaller’s central place theory, market areas take a hexagonal shape.<br>Reason (R): Hexagons cover a uniform plain completely without gaps or overlaps, while staying closest to a circle.', hi: 'अभिकथन (A): क्रिस्टालर के केंद्रीय स्थान सिद्धांत में बाज़ार क्षेत्र षट्भुजाकार होते हैं।<br>कारण (R): षट्भुज एकसमान मैदान को बिना रिक्त स्थान या अतिव्याप्ति के पूरी तरह ढक लेते हैं, और वृत्त के सबसे निकट रहते हैं।' },
    options: AR,
    answer: 0,
    explain: { en: 'Both true, and R is the exact reason. Ideal market areas would be circles (equal distance in all directions), but circles leave unserved gaps or overlap. Hexagons are the shape nearest to a circle that still tiles the plain perfectly.', hi: 'दोनों सही, और R ही सटीक कारण है। आदर्श बाज़ार क्षेत्र वृत्त होते (सभी दिशाओं में समान दूरी), पर वृत्त बिना सेवा वाले रिक्त स्थान छोड़ते या एक-दूसरे पर चढ़ते हैं। षट्भुज वृत्त के सबसे निकट का आकार है जो मैदान को पूरी तरह भर देता है।' }
  });

  Q.push({
    id: 'g5-q22', unit: 'g5', topic: 'g5-t7', kind: 'practice',
    q: { en: 'If the largest city of a region has a population of 12 lakh, what should be the population of the 4th-ranked city according to the rank-size rule?', hi: 'यदि किसी प्रदेश के सबसे बड़े नगर की जनसंख्या 12 लाख है, तो कोटि-आकार नियम के अनुसार चौथी कोटि के नगर की जनसंख्या कितनी होनी चाहिए?' },
    options: [ { en: '4 lakh', hi: '4 लाख' }, { en: '3 lakh', hi: '3 लाख' }, { en: '6 lakh', hi: '6 लाख' }, { en: '2.4 lakh', hi: '2.4 लाख' } ],
    answer: 1,
    explain: { en: 'Zipf’s rule: Pr = P1 ÷ r = 12 ÷ 4 = 3 lakh. 4 lakh would be the 3rd city (12 ÷ 3), 6 lakh the 2nd city (12 ÷ 2), and 2.4 lakh the 5th city (12 ÷ 5).', hi: 'ज़िफ़ का नियम: Pr = P1 ÷ r = 12 ÷ 4 = 3 लाख। 4 लाख तीसरा नगर होता (12 ÷ 3), 6 लाख दूसरा (12 ÷ 2), और 2.4 लाख पाँचवाँ (12 ÷ 5)।' }
  });
})();
