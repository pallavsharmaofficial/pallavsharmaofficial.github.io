window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'g7',
  paper: 2,
  code: 'Unit VII',
  title: { en: 'Cultural, Social and Political Geography', hi: 'सांस्कृतिक, सामाजिक एवं राजनीतिक भूगोल' },
  tier: 3,
  weight: { en: '~8–10 questions (thinkers, theories, tribes)', hi: '~8–10 प्रश्न (विचारक, सिद्धांत, जनजातियाँ)' },
  hours: 4,
  overview: {
    en: 'Cultural geography studies how culture — religion, language, race, ethnicity, way of life — varies over space and how it spreads. Social geography adds tribes and social well-being. Political geography deals with states, boundaries, geopolitical theories (Ratzel, Mackinder, Spykman) and elections. NTA mostly asks thinker–theory–year matches, boundary types with examples, tribe–region matches and HDI facts.',
    hi: 'सांस्कृतिक भूगोल अध्ययन करता है कि संस्कृति — धर्म, भाषा, प्रजाति, नृजातीयता, जीवन-शैली — स्थान के साथ कैसे बदलती है और कैसे फैलती है। सामाजिक भूगोल में जनजातियाँ और सामाजिक कल्याण जुड़ते हैं। राजनीतिक भूगोल राज्य, सीमाएँ, भू-राजनीतिक सिद्धांत (रैट्ज़ेल, मैकिंडर, स्पाइकमैन) और चुनावों से संबंधित है। NTA अधिकतर विचारक–सिद्धांत–वर्ष सुमेलन, उदाहरण सहित सीमा प्रकार, जनजाति–प्रदेश सुमेलन और HDI तथ्य पूछता है।'
  },
  sources: [
    'R.D. Dikshit — Political Geography: The Spatiality of Power and Politics',
    'Majid Husain — Human Geography',
    'Terry G. Jordan-Bychkov & Mona Domosh — The Human Mosaic: A Cultural Approach to Human Geography',
    'H.J. de Blij & A.B. Murphy — Human Geography: Culture, Society and Space',
    'Norman J.G. Pounds — Political Geography',
    'NCERT XII — India: People and Economy; Fundamentals of Human Geography',
    'UNDP — Human Development Report (technical notes)'
  ],
  topics: []
});

(function () {
  var T = window.NETDATA.units.find(function (u) { return u.id === 'g7'; }).topics;

  T.push({
    id: 'g7-t1',
    title: { en: 'Concept of Culture, Cultural Realms & Diffusion', hi: 'संस्कृति की संकल्पना, सांस्कृतिक परिमंडल एवं विसरण' },
    concept: {
      en: '<p><b>Culture</b> is the learned way of life of a group — beliefs, language, religion, food, dress, tools, customs. <b>E.B. Tylor (1871, “Primitive Culture”)</b>: culture is “that complex whole which includes knowledge, belief, art, morals, law, custom and any other capabilities and habits acquired by man as a member of society.”</p><p><b>Cultural landscape:</b> <b>Carl O. Sauer (1925, “The Morphology of Landscape”)</b> — “culture is the agent, the natural area the medium, the cultural landscape the result.” He led the <b>Berkeley School</b> of cultural geography.</p><p><b>Culture hearth:</b> the place where a culture first develops — e.g., Mesopotamia, Nile valley, Indus valley, Huang He valley, Mesoamerica, Andes.</p><p><b>Cultural realm (culture region):</b> a large area with broadly similar culture — e.g., Western/European, Islamic (SW Asia–N. Africa), Indic (South Asia), East Asian (Sinic), South-East Asian, Sub-Saharan African, Latin American. Different authors draw slightly different realms.</p><p><b>Cultural diffusion</b> (Torsten Hägerstrand, 1953 — innovation diffusion as a spatial process):</p><ul><li><b>Relocation diffusion</b> — people carry the trait as they move (migrants carrying religion).</li><li><b>Expansion diffusion</b> — trait spreads while staying at the source: <b>contagious</b> (person to person, like a disease), <b>hierarchical</b> (from big cities/important people downward — fashion, mobile phones), <b>stimulus</b> (the idea spreads but is changed — e.g., vegetarian burgers in India).</li></ul><p>Other terms: acculturation (one culture adopting traits of another), assimilation (complete absorption), cultural ecology (culture–environment relationship).</p>',
      hi: '<p><b>संस्कृति</b> किसी समूह की सीखी हुई जीवन-शैली है — विश्वास, भाषा, धर्म, भोजन, वेशभूषा, औज़ार, रीति-रिवाज। <b>ई.बी. टायलर (1871, "Primitive Culture")</b>: संस्कृति "वह जटिल समग्रता है जिसमें ज्ञान, विश्वास, कला, नैतिकता, कानून, प्रथा और समाज के सदस्य के रूप में मनुष्य द्वारा अर्जित अन्य क्षमताएँ और आदतें शामिल हैं।"</p><p><b>सांस्कृतिक भूदृश्य:</b> <b>कार्ल ओ. सॉअर (1925, "The Morphology of Landscape")</b> — "संस्कृति कारक है, प्राकृतिक क्षेत्र माध्यम, सांस्कृतिक भूदृश्य परिणाम।" उन्होंने सांस्कृतिक भूगोल के <b>बर्कले संप्रदाय</b> का नेतृत्व किया।</p><p><b>संस्कृति का उद्गम स्थल (Culture hearth):</b> वह स्थान जहाँ कोई संस्कृति पहले विकसित हुई — जैसे मेसोपोटामिया, नील घाटी, सिंधु घाटी, ह्वांग-हो घाटी, मेसोअमेरिका, एंडीज़।</p><p><b>सांस्कृतिक परिमंडल (Cultural realm):</b> मोटे तौर पर समान संस्कृति वाला बड़ा क्षेत्र — जैसे पश्चिमी/यूरोपीय, इस्लामी (दक्षिण-पश्चिम एशिया–उत्तर अफ्रीका), भारतीय (दक्षिण एशिया), पूर्वी एशियाई (चीनी), दक्षिण-पूर्वी एशियाई, उप-सहारा अफ्रीकी, लैटिन अमेरिकी। अलग-अलग लेखक परिमंडल थोड़े भिन्न बनाते हैं।</p><p><b>सांस्कृतिक विसरण (Cultural diffusion)</b> (टॉर्स्टन हैगरस्ट्रैंड, 1953 — स्थानिक प्रक्रिया के रूप में नवाचार विसरण):</p><ul><li><b>पुनर्स्थापन विसरण (Relocation)</b> — लोग जाते समय गुण को साथ ले जाते हैं (प्रवासी अपना धर्म ले जाते हैं)।</li><li><b>विस्तार विसरण (Expansion)</b> — गुण स्रोत पर रहते हुए फैलता है: <b>संक्रामक (Contagious)</b> (व्यक्ति से व्यक्ति, रोग की तरह), <b>पदानुक्रमिक (Hierarchical)</b> (बड़े नगरों/महत्वपूर्ण लोगों से नीचे की ओर — फैशन, मोबाइल फ़ोन), <b>उद्दीपन (Stimulus)</b> (विचार फैलता है पर बदल जाता है — जैसे भारत में शाकाहारी बर्गर)।</li></ul><p>अन्य शब्द: परसंस्कृतिग्रहण (Acculturation, एक संस्कृति का दूसरी के गुण अपनाना), आत्मसात्करण (Assimilation, पूर्ण विलय), सांस्कृतिक पारिस्थितिकी (संस्कृति–पर्यावरण संबंध)।</p>'
    },
    keyPoints: [
      { en: 'Culture as “complex whole” — E.B. Tylor, 1871.', hi: 'संस्कृति "जटिल समग्रता" — ई.बी. टायलर, 1871।' },
      { en: 'Cultural landscape & Berkeley School — Carl Sauer, “The Morphology of Landscape” (1925).', hi: 'सांस्कृतिक भूदृश्य और बर्कले संप्रदाय — कार्ल सॉअर, "The Morphology of Landscape" (1925)।' },
      { en: 'Innovation diffusion as a spatial process — Hägerstrand, 1953.', hi: 'स्थानिक प्रक्रिया के रूप में नवाचार विसरण — हैगरस्ट्रैंड, 1953।' },
      { en: 'Relocation = people move with the trait; expansion = trait spreads, source keeps it.', hi: 'पुनर्स्थापन = लोग गुण के साथ जाते हैं; विस्तार = गुण फैलता है, स्रोत पर भी रहता है।' },
      { en: 'Hierarchical diffusion: big city → smaller towns; contagious: neighbour to neighbour.', hi: 'पदानुक्रमिक विसरण: बड़ा नगर → छोटे कस्बे; संक्रामक: पड़ोसी से पड़ोसी।' },
      { en: 'Stimulus diffusion: the idea spreads but the trait is modified.', hi: 'उद्दीपन विसरण: विचार फैलता है पर गुण बदल जाता है।' }
    ],
    example: {
      en: 'Buddhism spread from India to Sri Lanka, Tibet, China and Japan by monks and traders (relocation), while within those countries it spread from royal courts downwards (hierarchical). Smartphones reached Indian metros first, then district towns, then villages — hierarchical diffusion.',
      hi: 'बौद्ध धर्म भिक्षुओं और व्यापारियों द्वारा भारत से श्रीलंका, तिब्बत, चीन और जापान तक फैला (पुनर्स्थापन), जबकि उन देशों के भीतर राजदरबार से नीचे फैला (पदानुक्रमिक)। स्मार्टफ़ोन पहले भारतीय महानगरों, फिर ज़िला कस्बों, फिर गाँवों तक पहुँचे — पदानुक्रमिक विसरण।'
    },
    table: {
      title: 'Types of cultural diffusion',
      head: ['Type', 'How it spreads', 'Example'],
      rows: [
        ['Relocation', 'Carried by migrating people', 'Indian diaspora carrying festivals abroad'],
        ['Contagious (expansion)', 'Person to person, distance-based', 'Spread of a local dance or a disease'],
        ['Hierarchical (expansion)', 'Top-down via big centres', 'Fashion, mobile phones'],
        ['Stimulus (expansion)', 'Idea adopted with changes', 'Veg burgers, Indianised pizza']
      ]
    },
    trick: {
      en: '“Tylor Tells (definition), Sauer Sees (landscape), Hägerstrand Spreads (diffusion).” Diffusion: “Re-locate = Re-move with people.”',
      hi: '"टायलर बताते हैं (परिभाषा), सॉअर देखते हैं (भूदृश्य), हैगरस्ट्रैंड फैलाते हैं (विसरण)।" विसरण: "पुनर्स्थापन = लोगों के साथ स्थान बदलना।"'
    },
    mindmap: {
      label: 'Culture',
      children: [
        { label: 'Definition', children: [ { label: 'Tylor 1871 — complex whole' } ] },
        { label: 'Landscape', children: [ { label: 'Sauer 1925' }, { label: 'Berkeley School' } ] },
        { label: 'Diffusion', children: [ { label: 'Relocation' }, { label: 'Expansion: contagious, hierarchical, stimulus' } ] },
        { label: 'Realms & hearths', children: [ { label: 'Indic, Islamic, Sinic…' } ] }
      ]
    },
    asked: {
      en: 'Author of the classic definition of culture, Sauer and the cultural landscape, and identifying the type of diffusion from an example.',
      hi: 'संस्कृति की क्लासिक परिभाषा के लेखक, सॉअर और सांस्कृतिक भूदृश्य, तथा उदाहरण से विसरण का प्रकार पहचानना।'
    },
    answer: {
      en: '<p><b>Intro:</b> Define culture (Tylor) and cultural geography.</p><p><b>1. Components of culture:</b> material and non-material.</p><p><b>2. Cultural landscape:</b> Sauer’s idea with Indian examples (terraced fields, temple towns).</p><p><b>3. Culture hearths and realms:</b> world map of cultural realms.</p><p><b>4. Diffusion:</b> types with diagram (relocation vs expansion), Hägerstrand’s model, barriers to diffusion.</p><p><b>5. Globalisation and culture:</b> homogenisation vs local identity.</p><p><b>Conclusion:</b> Culture is dynamic; geography studies how it shapes and is shaped by place.</p>',
      hi: '<p><b>भूमिका:</b> संस्कृति (टायलर) और सांस्कृतिक भूगोल की परिभाषा।</p><p><b>1. संस्कृति के घटक:</b> भौतिक और अभौतिक।</p><p><b>2. सांस्कृतिक भूदृश्य:</b> सॉअर का विचार, भारतीय उदाहरणों सहित (सीढ़ीदार खेत, मंदिर नगर)।</p><p><b>3. उद्गम स्थल और परिमंडल:</b> सांस्कृतिक परिमंडलों का विश्व मानचित्र।</p><p><b>4. विसरण:</b> आरेख सहित प्रकार (पुनर्स्थापन बनाम विस्तार), हैगरस्ट्रैंड का मॉडल, विसरण की बाधाएँ।</p><p><b>5. वैश्वीकरण और संस्कृति:</b> समरूपीकरण बनाम स्थानीय पहचान।</p><p><b>निष्कर्ष:</b> संस्कृति गतिशील है; भूगोल अध्ययन करता है कि यह स्थान को कैसे आकार देती है और स्थान इसे कैसे।</p>'
    }
  });

  T.push({
    id: 'g7-t2',
    title: { en: 'Race and Ethnicity', hi: 'प्रजाति एवं नृजातीयता' },
    concept: {
      en: '<p><b>Race</b> (older biological idea): groups classified by inherited physical traits — skin colour, hair form, head shape, nose shape, stature. Classic three-fold division: <b>Caucasoid, Mongoloid, Negroid</b>. Today most scholars treat race as a weak, largely social category; genetic variation within groups is greater than between them.</p><p><b>Physical criteria used earlier:</b></p><ul><li><b>Cephalic index</b> = (head breadth ÷ head length) × 100: dolichocephalic (long-headed, below 75), mesocephalic (75–80), brachycephalic (broad-headed, above 80).</li><li><b>Nasal index</b>: leptorrhine (narrow nose), platyrrhine (broad nose).</li><li><b>Hair</b>: leiotrichi (straight), cymotrichi (wavy), ulotrichi (woolly).</li></ul><p><b>Griffith Taylor — Migration Zone theory</b> (“Environment, Race and Migration”, 1937): races evolved in Central Asia and spread outward in waves; the most primitive groups are pushed to the outer margins (zones and strata concept).</p><p><b>Racial elements of India:</b><br>• <b>B.S. Guha</b> (based on the 1931 Census) — six elements: (1) <b>Negrito</b>, (2) <b>Proto-Australoid</b>, (3) <b>Mongoloid</b>, (4) <b>Mediterranean</b>, (5) <b>Western Brachycephals</b> (Alpinoid, Dinaric, Armenoid), (6) <b>Nordic</b>.<br>• <b>H.H. Risley</b> — seven types: Turko-Iranian, Indo-Aryan, Scytho-Dravidian, Aryo-Dravidian, Mongolo-Dravidian, Mongoloid, Dravidian.</p><p><b>Ethnicity</b> = identity based on shared culture, language, religion, ancestry and homeland — a cultural, not biological, idea. Ethnic conflicts and ethnic regions are important in political geography.</p>',
      hi: '<p><b>प्रजाति (Race)</b> (पुराना जैविक विचार): वंशागत शारीरिक लक्षणों — त्वचा का रंग, बालों का प्रकार, सिर का आकार, नाक का आकार, कद — के आधार पर वर्गीकृत समूह। क्लासिक तीन भाग: <b>कॉकेशॉयड, मंगोलॉयड, नीग्रॉयड</b>। आज अधिकांश विद्वान प्रजाति को कमज़ोर, मुख्यतः सामाजिक श्रेणी मानते हैं; समूहों के भीतर आनुवंशिक भिन्नता उनके बीच की भिन्नता से अधिक है।</p><p><b>पहले प्रयुक्त शारीरिक मानदंड:</b></p><ul><li><b>कपाल सूचकांक (Cephalic index)</b> = (सिर की चौड़ाई ÷ सिर की लंबाई) × 100: दीर्घकपाली (Dolichocephalic, 75 से कम), मध्यकपाली (75–80), पृथुकपाली (Brachycephalic, 80 से अधिक)।</li><li><b>नासिका सूचकांक</b>: संकीर्ण नासिका (Leptorrhine), चौड़ी नासिका (Platyrrhine)।</li><li><b>बाल</b>: सीधे (Leiotrichi), लहरदार (Cymotrichi), ऊनी/घुँघराले (Ulotrichi)।</li></ul><p><b>ग्रिफ़िथ टेलर — प्रवास कटिबंध सिद्धांत (Migration Zone theory)</b> ("Environment, Race and Migration", 1937): प्रजातियाँ मध्य एशिया में विकसित हुईं और लहरों में बाहर फैलीं; सबसे आदिम समूह बाहरी किनारों पर धकेल दिए गए (कटिबंध और स्तर संकल्पना)।</p><p><b>भारत के प्रजातीय तत्व:</b><br>• <b>बी.एस. गुहा</b> (1931 की जनगणना पर आधारित) — छह तत्व: (1) <b>नीग्रिटो</b>, (2) <b>प्रोटो-ऑस्ट्रेलॉयड</b>, (3) <b>मंगोलॉयड</b>, (4) <b>भूमध्यसागरीय</b>, (5) <b>पश्चिमी पृथुकपाली</b> (अल्पाइनॉयड, डिनारिक, आर्मेनॉयड), (6) <b>नॉर्डिक</b>।<br>• <b>एच.एच. रिज़ले</b> — सात प्रकार: तुर्क-ईरानी, इंडो-आर्यन, सीथो-द्रविड़, आर्यो-द्रविड़, मंगोलो-द्रविड़, मंगोलॉयड, द्रविड़।</p><p><b>नृजातीयता (Ethnicity)</b> = साझा संस्कृति, भाषा, धर्म, वंश और मातृभूमि पर आधारित पहचान — सांस्कृतिक, जैविक नहीं। नृजातीय संघर्ष और नृजातीय प्रदेश राजनीतिक भूगोल में महत्वपूर्ण हैं।</p>'
    },
    keyPoints: [
      { en: 'Guha’s six racial elements: Negrito, Proto-Australoid, Mongoloid, Mediterranean, Western Brachycephals, Nordic.', hi: 'गुहा के छह प्रजातीय तत्व: नीग्रिटो, प्रोटो-ऑस्ट्रेलॉयड, मंगोलॉयड, भूमध्यसागरीय, पश्चिमी पृथुकपाली, नॉर्डिक।' },
      { en: 'Negritos are considered the oldest element in India (Andaman tribes like Onge, Jarawa).', hi: 'नीग्रिटो भारत का सबसे प्राचीन तत्व माने जाते हैं (अंडमान की ओंगे, जारवा जैसी जनजातियाँ)।' },
      { en: 'Proto-Australoids: many central Indian tribes (Munda, Santhal, Ho, Bhil).', hi: 'प्रोटो-ऑस्ट्रेलॉयड: मध्य भारत की अनेक जनजातियाँ (मुंडा, संथाल, हो, भील)।' },
      { en: 'Risley gave seven types including “Dravidian” and “Scytho-Dravidian”.', hi: 'रिज़ले ने "द्रविड़" और "सीथो-द्रविड़" सहित सात प्रकार दिए।' },
      { en: 'Cephalic index above 80 = brachycephalic (broad head).', hi: 'कपाल सूचकांक 80 से अधिक = पृथुकपाली (चौड़ा सिर)।' },
      { en: 'Migration zone theory — Griffith Taylor (1937).', hi: 'प्रवास कटिबंध सिद्धांत — ग्रिफ़िथ टेलर (1937)।' },
      { en: 'Ethnicity is cultural identity; race is (old) biological classification.', hi: 'नृजातीयता सांस्कृतिक पहचान है; प्रजाति (पुराना) जैविक वर्गीकरण।' }
    ],
    example: {
      en: 'The Onge and Jarawa of the Andaman Islands are classic examples of the Negrito element, while Mongoloid features are common among people of Ladakh, Sikkim and the North-East.',
      hi: 'अंडमान द्वीप के ओंगे और जारवा नीग्रिटो तत्व के क्लासिक उदाहरण हैं, जबकि लद्दाख, सिक्किम और पूर्वोत्तर के लोगों में मंगोलॉयड लक्षण सामान्य हैं।'
    },
    table: {
      title: 'B.S. Guha’s racial elements of India',
      head: ['Element', 'Typical areas / groups'],
      rows: [
        ['Negrito', 'Andaman Islands (Onge, Jarawa); traces in south Indian hills'],
        ['Proto-Australoid', 'Central and eastern tribal belt (Munda, Santhal, Ho, Bhil)'],
        ['Mongoloid', 'North-East, Himalaya, Ladakh, Sikkim'],
        ['Mediterranean', 'South India (Palaeo-Mediterranean), Indus–Ganga plains'],
        ['Western Brachycephals', 'Gujarat, Kodagu (Coorg), Parsis (Armenoid)'],
        ['Nordic', 'North-western India — Punjab, Rajasthan, Kashmir']
      ]
    },
    trick: {
      en: 'Guha’s 6 in order of arrival: “Never Put Many Mangoes With Nuts” — Negrito, Proto-Australoid, Mongoloid, Mediterranean, Western Brachycephals, Nordic. Note: “Dravidian” is Risley’s type, NOT Guha’s.',
      hi: 'गुहा के 6 आगमन क्रम में: "Never Put Many Mangoes With Nuts" — नीग्रिटो, प्रोटो-ऑस्ट्रेलॉयड, मंगोलॉयड, भूमध्यसागरीय, पश्चिमी पृथुकपाली, नॉर्डिक। ध्यान दें: "द्रविड़" रिज़ले का प्रकार है, गुहा का नहीं।'
    },
    mindmap: {
      label: 'Race & ethnicity',
      children: [
        { label: 'Criteria', children: [ { label: 'Cephalic index' }, { label: 'Nasal index, hair' } ] },
        { label: 'Theory', children: [ { label: 'Griffith Taylor — migration zones' } ] },
        { label: 'India', children: [ { label: 'Guha — 6 elements' }, { label: 'Risley — 7 types' } ] },
        { label: 'Ethnicity', children: [ { label: 'Cultural identity' } ] }
      ]
    },
    asked: {
      en: '“Which is NOT one of Guha’s elements”, match element–region, cephalic index ranges, and author of migration zone theory.',
      hi: '"कौन-सा गुहा का तत्व नहीं है", तत्व–प्रदेश सुमेलन, कपाल सूचकांक की सीमाएँ, और प्रवास कटिबंध सिद्धांत के लेखक।'
    },
    answer: {
      en: '<p><b>Intro:</b> India is a meeting ground of many racial streams.</p><p><b>1. Criteria of racial classification</b> and their limits.</p><p><b>2. Guha’s classification:</b> six elements with distribution; map of racial elements of India.</p><p><b>3. Risley’s classification</b> and criticism (based on caste and language mix-up).</p><p><b>4. Race vs ethnicity:</b> modern view; ethnic regions of India (NE, tribal belt).</p><p><b>Conclusion:</b> Mixing over millennia makes Indian population a composite; cultural identity matters more than biology.</p>',
      hi: '<p><b>भूमिका:</b> भारत अनेक प्रजातीय धाराओं का संगम स्थल है।</p><p><b>1. प्रजातीय वर्गीकरण के मानदंड</b> और उनकी सीमाएँ।</p><p><b>2. गुहा का वर्गीकरण:</b> वितरण सहित छह तत्व; भारत के प्रजातीय तत्वों का मानचित्र।</p><p><b>3. रिज़ले का वर्गीकरण</b> और आलोचना (जाति और भाषा का घालमेल)।</p><p><b>4. प्रजाति बनाम नृजातीयता:</b> आधुनिक दृष्टिकोण; भारत के नृजातीय प्रदेश (पूर्वोत्तर, जनजातीय पट्टी)।</p><p><b>निष्कर्ष:</b> सहस्राब्दियों के मिश्रण से भारतीय जनसंख्या मिश्रित है; जीव-विज्ञान से अधिक सांस्कृतिक पहचान महत्वपूर्ण है।</p>'
    }
  });

  T.push({
    id: 'g7-t3',
    title: { en: 'Distribution of Religions and Languages', hi: 'धर्मों एवं भाषाओं का वितरण' },
    concept: {
      en: '<p><b>Religions:</b></p><ul><li><b>Universalising</b> religions try to appeal to all people and actively spread: Christianity, Islam, Buddhism (also Sikhism is often placed here).</li><li><b>Ethnic</b> religions are tied to one group or place and spread little: Hinduism, Judaism, Shinto.</li><li>Largest by followers: Christianity, then Islam, then Hinduism.</li><li>Hearths: Christianity — Palestine (Jerusalem/Bethlehem); Islam — Mecca and Medina (Arabia); Buddhism — Gangetic plain (Bodh Gaya, Sarnath); Sikhism — Punjab.</li></ul><p><b>India — Census 2011 (religion share):</b> Hindus 79.8%, Muslims 14.2%, Christians 2.3%, Sikhs 1.7%, Buddhists 0.7%, Jains 0.4%. Christian-majority states: Nagaland, Mizoram, Meghalaya. Sikh-majority: Punjab. Largest number of Buddhists and Jains: Maharashtra. Highest Muslim share: Lakshadweep (UT); among the former states, Jammu & Kashmir.</p><p><b>Languages:</b> world’s largest family by speakers is <b>Indo-European</b>; next is <b>Sino-Tibetan</b>. Mandarin Chinese has the most native speakers.</p><p><b>India’s language families (Census 2011, share of speakers):</b> Indo-European (mainly Indo-Aryan) ~78%, Dravidian ~19.6%, Austro-Asiatic ~1.1%, Tibeto-Burman ~1%.</p><ul><li>Indo-Aryan: Hindi, Bengali, Marathi, Gujarati, Punjabi, Odia, Assamese, Kashmiri…</li><li>Dravidian: Tamil, Telugu, Kannada, Malayalam; also Gondi, Kurukh (Oraon) and Brahui (in Pakistan).</li><li>Austro-Asiatic (Austric): Munda group — Santhali, Mundari, Ho; Mon-Khmer — Khasi.</li><li>Tibeto-Burman: Bodo, Manipuri (Meitei), Naga and Mizo languages.</li></ul><p><b>Eighth Schedule:</b> 14 languages in 1950 → now <b>22</b>. Added: Sindhi (1967); Konkani, Manipuri, Nepali (1992); Bodo, Dogri, Maithili, Santhali (2003). Hindi is spoken by 43.63% (2011), Bengali is second.</p>',
      hi: '<p><b>धर्म:</b></p><ul><li><b>सार्वभौमिक (Universalising)</b> धर्म सभी लोगों को आकर्षित करने और सक्रिय रूप से फैलने का प्रयास करते हैं: ईसाई, इस्लाम, बौद्ध (सिख धर्म को भी प्रायः यहीं रखा जाता है)।</li><li><b>नृजातीय (Ethnic)</b> धर्म किसी एक समूह या स्थान से जुड़े होते हैं और कम फैलते हैं: हिंदू, यहूदी, शिंतो।</li><li>अनुयायियों के अनुसार सबसे बड़े: ईसाई, फिर इस्लाम, फिर हिंदू।</li><li>उद्गम स्थल: ईसाई — फ़िलिस्तीन (यरुशलम/बेथलेहम); इस्लाम — मक्का और मदीना (अरब); बौद्ध — गंगा मैदान (बोधगया, सारनाथ); सिख — पंजाब।</li></ul><p><b>भारत — जनगणना 2011 (धर्म हिस्सा):</b> हिंदू 79.8%, मुस्लिम 14.2%, ईसाई 2.3%, सिख 1.7%, बौद्ध 0.7%, जैन 0.4%। ईसाई-बहुल राज्य: नागालैंड, मिज़ोरम, मेघालय। सिख-बहुल: पंजाब। बौद्धों और जैनों की सबसे अधिक संख्या: महाराष्ट्र। सर्वाधिक मुस्लिम हिस्सा: लक्षद्वीप (केंद्रशासित); तत्कालीन राज्यों में जम्मू और कश्मीर।</p><p><b>भाषाएँ:</b> वक्ताओं के अनुसार विश्व का सबसे बड़ा परिवार <b>भारोपीय (Indo-European)</b> है; उसके बाद <b>चीनी-तिब्बती (Sino-Tibetan)</b>। मंदारिन चीनी के मूल वक्ता सबसे अधिक हैं।</p><p><b>भारत के भाषा परिवार (जनगणना 2011, वक्ताओं का हिस्सा):</b> भारोपीय (मुख्यतः भारतीय-आर्य) ~78%, द्रविड़ ~19.6%, आस्ट्रो-एशियाटिक ~1.1%, तिब्बती-बर्मी ~1%।</p><ul><li>भारतीय-आर्य: हिंदी, बांग्ला, मराठी, गुजराती, पंजाबी, ओड़िया, असमिया, कश्मीरी…</li><li>द्रविड़: तमिल, तेलुगु, कन्नड़, मलयालम; साथ ही गोंडी, कुड़ुख (उराँव) और ब्राहुई (पाकिस्तान में)।</li><li>आस्ट्रो-एशियाटिक (ऑस्ट्रिक): मुंडा समूह — संथाली, मुंडारी, हो; मोन-ख्मेर — खासी।</li><li>तिब्बती-बर्मी: बोडो, मणिपुरी (मैतेई), नागा और मिज़ो भाषाएँ।</li></ul><p><b>आठवीं अनुसूची:</b> 1950 में 14 भाषाएँ → अब <b>22</b>। जोड़ी गईं: सिंधी (1967); कोंकणी, मणिपुरी, नेपाली (1992); बोडो, डोगरी, मैथिली, संथाली (2003)। हिंदी 43.63% (2011) लोग बोलते हैं, बांग्ला दूसरे स्थान पर है।</p>'
    },
    keyPoints: [
      { en: 'Universalising: Christianity, Islam, Buddhism. Ethnic: Hinduism, Judaism, Shinto.', hi: 'सार्वभौमिक: ईसाई, इस्लाम, बौद्ध। नृजातीय: हिंदू, यहूदी, शिंतो।' },
      { en: 'Census 2011: Hindus 79.8%, Muslims 14.2%, Christians 2.3%, Sikhs 1.7%.', hi: 'जनगणना 2011: हिंदू 79.8%, मुस्लिम 14.2%, ईसाई 2.3%, सिख 1.7%।' },
      { en: 'Christian-majority states: Nagaland, Mizoram, Meghalaya.', hi: 'ईसाई-बहुल राज्य: नागालैंड, मिज़ोरम, मेघालय।' },
      { en: 'Santhali and Khasi are Austro-Asiatic; Bodo and Manipuri are Tibeto-Burman.', hi: 'संथाली और खासी आस्ट्रो-एशियाटिक हैं; बोडो और मणिपुरी तिब्बती-बर्मी हैं।' },
      { en: 'Gondi and Kurukh (Oraon) are Dravidian languages spoken in central India.', hi: 'गोंडी और कुड़ुख (उराँव) मध्य भारत में बोली जाने वाली द्रविड़ भाषाएँ हैं।' },
      { en: 'Eighth Schedule: 22 languages; last four added in 2003 (Bodo, Dogri, Maithili, Santhali).', hi: 'आठवीं अनुसूची: 22 भाषाएँ; अंतिम चार 2003 में जोड़ी गईं (बोडो, डोगरी, मैथिली, संथाली)।' },
      { en: 'Indo-European = largest language family in the world and in India.', hi: 'भारोपीय = विश्व और भारत दोनों में सबसे बड़ा भाषा परिवार।' }
    ],
    example: {
      en: 'Jharkhand shows India’s language mosaic: Hindi (Indo-Aryan), Santhali and Mundari (Austro-Asiatic) and Kurukh (Dravidian) are all spoken in one state.',
      hi: 'झारखंड भारत की भाषाई विविधता दिखाता है: एक ही राज्य में हिंदी (भारतीय-आर्य), संथाली और मुंडारी (आस्ट्रो-एशियाटिक) तथा कुड़ुख (द्रविड़) बोली जाती हैं।'
    },
    table: {
      title: 'Indian language families',
      head: ['Family', 'Share (2011)', 'Examples', 'Main region'],
      rows: [
        ['Indo-European (Indo-Aryan)', '~78%', 'Hindi, Bengali, Marathi, Gujarati', 'North, west, east India'],
        ['Dravidian', '~19.6%', 'Tamil, Telugu, Kannada, Malayalam, Gondi, Kurukh', 'South and central India'],
        ['Austro-Asiatic', '~1.1%', 'Santhali, Mundari, Ho, Khasi', 'Chota Nagpur, Meghalaya'],
        ['Tibeto-Burman', '~1%', 'Bodo, Manipuri, Naga, Mizo', 'Himalaya, North-East']
      ]
    },
    trick: {
      en: '“SKAM = Santhali, Khasi are Austro, Munda-ish.” “BM = Bodo, Manipuri → Burman.” Eighth Schedule additions: “1-3-4 → 67, 92, 2003” (one, then three, then four languages).',
      hi: '"संथाली-खासी = ऑस्ट्रिक"। "BM = बोडो, मणिपुरी → बर्मी"। आठवीं अनुसूची में जुड़ाव: "1-3-4 → 1967, 1992, 2003" (पहले एक, फिर तीन, फिर चार भाषाएँ)।'
    },
    mindmap: {
      label: 'Religion & language',
      children: [
        { label: 'Religion', children: [ { label: 'Universalising vs ethnic' }, { label: 'India 2011: 79.8 / 14.2 / 2.3' } ] },
        { label: 'Language families', children: [ { label: 'Indo-Aryan ~78%' }, { label: 'Dravidian ~19.6%' }, { label: 'Austric, Tibeto-Burman ~1% each' } ] },
        { label: 'Eighth Schedule', children: [ { label: '14 → 22' }, { label: '1967, 1992, 2003' } ] }
      ]
    },
    asked: {
      en: 'Match language with family, ethnic vs universalising religion, Census 2011 religious shares, and chronology of Eighth Schedule additions.',
      hi: 'भाषा का परिवार से सुमेलन, नृजातीय बनाम सार्वभौमिक धर्म, जनगणना 2011 के धार्मिक हिस्से, और आठवीं अनुसूची में जुड़ाव का कालक्रम।'
    },
    answer: {
      en: '<p><b>Intro:</b> Religion and language are the strongest markers of cultural identity.</p><p><b>1. World religions:</b> classification, hearths, diffusion routes; world map.</p><p><b>2. Religious composition of India:</b> Census 2011 data, regional concentrations; map.</p><p><b>3. Language families of India:</b> four families with regions; linguistic map; Eighth Schedule.</p><p><b>4. Linguistic states:</b> reorganisation of states (1956) on linguistic basis.</p><p><b>5. Issues:</b> endangered tribal languages, communalism vs pluralism.</p><p><b>Conclusion:</b> “Unity in diversity” — plurality as India’s strength.</p>',
      hi: '<p><b>भूमिका:</b> धर्म और भाषा सांस्कृतिक पहचान के सबसे प्रबल चिह्न हैं।</p><p><b>1. विश्व धर्म:</b> वर्गीकरण, उद्गम स्थल, विसरण मार्ग; विश्व मानचित्र।</p><p><b>2. भारत का धार्मिक संघटन:</b> जनगणना 2011 के आँकड़े, प्रादेशिक संकेंद्रण; मानचित्र।</p><p><b>3. भारत के भाषा परिवार:</b> प्रदेशों सहित चार परिवार; भाषाई मानचित्र; आठवीं अनुसूची।</p><p><b>4. भाषाई राज्य:</b> भाषाई आधार पर राज्यों का पुनर्गठन (1956)।</p><p><b>5. मुद्दे:</b> संकटग्रस्त जनजातीय भाषाएँ, सांप्रदायिकता बनाम बहुलवाद।</p><p><b>निष्कर्ष:</b> "विविधता में एकता" — बहुलता भारत की शक्ति।</p>'
    }
  });

  T.push({
    id: 'g7-t4',
    title: { en: 'Tribes of India and Their Regions', hi: 'भारत की जनजातियाँ एवं उनके प्रदेश' },
    concept: {
      en: '<p><b>Scheduled Tribes (Census 2011):</b> about <b>10.4 crore</b> people = <b>8.6%</b> of India’s population. Largest number: <b>Madhya Pradesh</b>. Highest share among states: <b>Mizoram</b> (~94%); among UTs, Lakshadweep. <b>No notified STs</b> in Punjab, Haryana, Delhi, Chandigarh and Puducherry. Largest tribe: <b>Bhil</b>, followed by Gond.</p><p><b>Constitution:</b> <b>Fifth Schedule</b> — Scheduled Areas in many states (e.g., Jharkhand, Odisha, MP, Chhattisgarh). <b>Sixth Schedule</b> — autonomous district councils in <b>Assam, Meghalaya, Tripura and Mizoram</b>. <b>75 PVTGs</b> (Particularly Vulnerable Tribal Groups).</p><p><b>Tribal regions:</b></p><ul><li><b>North and North-East:</b> Naga (Nagaland), Khasi and Garo (Meghalaya — <b>matrilineal</b>), Mizo, Bodo (Assam), Lepcha and Bhutia (Sikkim), Apatani (Arunachal), Tharu (Terai of Uttarakhand–UP), Gaddi (Himachal), Bhotia (Uttarakhand).</li><li><b>Central and eastern belt (largest):</b> Gond, Bhil (MP, Rajasthan, Gujarat, Maharashtra), Santhal (Jharkhand, WB, Odisha), Munda, Oraon, Ho (Jharkhand), Baiga (MP–Chhattisgarh), Korku, Kondh (Odisha).</li><li><b>Southern:</b> Toda (Nilgiri hills — buffalo herders, earlier polyandry), Kota, Kurumba, Irula (Nilgiris), Chenchu (Nallamala hills, AP–Telangana), Kadar (Anaimalai, Kerala).</li><li><b>Islands:</b> Andaman — Great Andamanese, Onge, Jarawa, Sentinelese (Negrito); Nicobar — Nicobarese, Shompen (Mongoloid).</li></ul><p><b>Shifting cultivation names in India:</b> jhum (North-East), podu (Andhra Pradesh–Odisha), bewar/dahiya (Madhya Pradesh), kumari (Western Ghats), kuruwa (Jharkhand), khil (Himalayan belt), valre/waltre (south-eastern Rajasthan).</p><p>Santhali uses the <b>Ol Chiki</b> script (Pandit Raghunath Murmu) and is in the Eighth Schedule (2003).</p>',
      hi: '<p><b>अनुसूचित जनजातियाँ (जनगणना 2011):</b> लगभग <b>10.4 करोड़</b> लोग = भारत की जनसंख्या का <b>8.6%</b>। सबसे अधिक संख्या: <b>मध्य प्रदेश</b>। राज्यों में सर्वाधिक हिस्सा: <b>मिज़ोरम</b> (~94%); केंद्रशासित प्रदेशों में लक्षद्वीप। पंजाब, हरियाणा, दिल्ली, चंडीगढ़ और पुडुचेरी में <b>कोई अधिसूचित अनुसूचित जनजाति नहीं</b>। सबसे बड़ी जनजाति: <b>भील</b>, उसके बाद गोंड।</p><p><b>संविधान:</b> <b>पाँचवीं अनुसूची</b> — कई राज्यों में अनुसूचित क्षेत्र (जैसे झारखंड, ओडिशा, म.प्र., छत्तीसगढ़)। <b>छठी अनुसूची</b> — <b>असम, मेघालय, त्रिपुरा और मिज़ोरम</b> में स्वायत्त ज़िला परिषदें। <b>75 PVTG</b> (विशेष रूप से कमज़ोर जनजातीय समूह)।</p><p><b>जनजातीय प्रदेश:</b></p><ul><li><b>उत्तर और पूर्वोत्तर:</b> नागा (नागालैंड), खासी और गारो (मेघालय — <b>मातृवंशीय</b>), मिज़ो, बोडो (असम), लेप्चा और भूटिया (सिक्किम), अपातानी (अरुणाचल), थारू (उत्तराखंड–उ.प्र. का तराई), गद्दी (हिमाचल), भोटिया (उत्तराखंड)।</li><li><b>मध्य और पूर्वी पट्टी (सबसे बड़ी):</b> गोंड, भील (म.प्र., राजस्थान, गुजरात, महाराष्ट्र), संथाल (झारखंड, प.बंगाल, ओडिशा), मुंडा, उराँव, हो (झारखंड), बैगा (म.प्र.–छत्तीसगढ़), कोरकू, कोंध (ओडिशा)।</li><li><b>दक्षिणी:</b> टोडा (नीलगिरि पहाड़ियाँ — भैंस पालक, पहले बहुपति प्रथा), कोटा, कुरुम्बा, इरुला (नीलगिरि), चेंचू (नल्लामला पहाड़ियाँ, आंध्र–तेलंगाना), कादर (अनामलाई, केरल)।</li><li><b>द्वीप:</b> अंडमान — ग्रेट अंडमानी, ओंगे, जारवा, सेंटिनली (नीग्रिटो); निकोबार — निकोबारी, शोम्पेन (मंगोलॉयड)।</li></ul><p><b>भारत में स्थानांतरी कृषि के नाम:</b> झूम (पूर्वोत्तर), पोडु (आंध्र प्रदेश–ओडिशा), बेवर/दहिया (मध्य प्रदेश), कुमारी (पश्चिमी घाट), कुरुवा (झारखंड), खिल (हिमालयी पट्टी), वालरे/वाल्टरे (दक्षिण-पूर्वी राजस्थान)।</p><p>संथाली <b>ओल चिकी</b> लिपि (पंडित रघुनाथ मुर्मू) का प्रयोग करती है और आठवीं अनुसूची में (2003) है।</p>'
    },
    keyPoints: [
      { en: 'STs = 8.6% of India’s population (2011).', hi: 'अनुसूचित जनजातियाँ = भारत की जनसंख्या का 8.6% (2011)।' },
      { en: 'Largest ST population: Madhya Pradesh; highest ST share among states: Mizoram.', hi: 'सबसे अधिक ST जनसंख्या: मध्य प्रदेश; राज्यों में सर्वाधिक ST हिस्सा: मिज़ोरम।' },
      { en: 'No STs: Punjab, Haryana, Delhi, Chandigarh, Puducherry.', hi: 'कोई ST नहीं: पंजाब, हरियाणा, दिल्ली, चंडीगढ़, पुडुचेरी।' },
      { en: 'Largest tribe: Bhil; second: Gond.', hi: 'सबसे बड़ी जनजाति: भील; दूसरी: गोंड।' },
      { en: 'Sixth Schedule: Assam, Meghalaya, Tripura, Mizoram.', hi: 'छठी अनुसूची: असम, मेघालय, त्रिपुरा, मिज़ोरम।' },
      { en: 'Khasi and Garo are matrilineal; Toda live in the Nilgiris.', hi: 'खासी और गारो मातृवंशीय हैं; टोडा नीलगिरि में रहते हैं।' },
      { en: 'Lepcha — Sikkim; Tharu — Terai; Chenchu — Nallamala hills; Gaddi — Himachal Pradesh.', hi: 'लेप्चा — सिक्किम; थारू — तराई; चेंचू — नल्लामला पहाड़ियाँ; गद्दी — हिमाचल प्रदेश।' },
      { en: '75 PVTGs in India.', hi: 'भारत में 75 PVTG।' }
    ],
    example: {
      en: 'The Gaddis of Himachal Pradesh practise transhumance — moving sheep and goats to high Dhauladhar pastures in summer and down to the valleys in winter.',
      hi: 'हिमाचल प्रदेश के गद्दी ऋतु-प्रवास (Transhumance) करते हैं — गर्मियों में भेड़-बकरियों को ऊँचे धौलाधार चरागाहों पर और सर्दियों में घाटियों में ले जाते हैं।'
    },
    table: {
      title: 'Tribe — region quick list',
      head: ['Tribe', 'Region / State', 'Noted for'],
      rows: [
        ['Bhil', 'MP, Rajasthan, Gujarat, Maharashtra', 'Largest tribe'],
        ['Gond', 'MP, Chhattisgarh, Maharashtra', 'Second largest; Gondi (Dravidian)'],
        ['Santhal', 'Jharkhand, West Bengal, Odisha', 'Santhali, Ol Chiki script'],
        ['Khasi, Garo', 'Meghalaya', 'Matrilineal'],
        ['Toda', 'Nilgiri hills (TN)', 'Buffalo herding'],
        ['Tharu', 'Terai (Uttarakhand, UP)', 'Terai farmers'],
        ['Lepcha', 'Sikkim', 'Original inhabitants of Sikkim'],
        ['Chenchu', 'Nallamala hills (AP, Telangana)', 'Food gatherers (PVTG)'],
        ['Jarawa, Onge', 'Andaman Islands', 'Negrito'],
        ['Shompen', 'Great Nicobar', 'Mongoloid (PVTG)']
      ]
    },
    trick: {
      en: '“Bhil Biggest, Gond Gold-medal second.” Sixth Schedule = “AMTM” — Assam, Meghalaya, Tripura, Mizoram (“A Meghalayan Tea Mug”). Toda → “Toda in the Ooty-da” (Nilgiris).',
      hi: '"भील सबसे बड़ी, गोंड दूसरी।" छठी अनुसूची = "AMTM" — असम, मेघालय, त्रिपुरा, मिज़ोरम। टोडा → "ऊटी (नीलगिरि) के टोडा"।'
    },
    mindmap: {
      label: 'Tribes of India',
      children: [
        { label: 'Numbers', children: [ { label: '8.6% (2011)' }, { label: 'Bhil largest' } ] },
        { label: 'Regions', children: [ { label: 'NE — Khasi, Garo, Naga' }, { label: 'Central — Gond, Santhal, Munda' }, { label: 'South — Toda, Chenchu' }, { label: 'Islands — Jarawa, Shompen' } ] },
        { label: 'Constitution', children: [ { label: '5th & 6th Schedules' }, { label: '75 PVTGs' } ] }
      ]
    },
    asked: {
      en: 'Match tribe–state (most common), largest tribe, states without STs, Sixth Schedule states, and “which pair is NOT correctly matched”.',
      hi: 'जनजाति–राज्य सुमेलन (सबसे सामान्य), सबसे बड़ी जनजाति, बिना ST वाले राज्य, छठी अनुसूची के राज्य, और "कौन-सा युग्म सही सुमेलित नहीं है"।'
    },
    answer: {
      en: '<p><b>Intro:</b> India has a very large and diverse tribal population; 8.6% of its people are STs (Census 2011).</p><p><b>1. Distribution:</b> tribal regions — NE, central-eastern belt, southern hills, islands; draw a map of tribal concentration.</p><p><b>2. Major tribes and economy:</b> food gathering, shifting cultivation, pastoralism, settled farming, wage labour — examples.</p><p><b>3. Constitutional safeguards:</b> Fifth and Sixth Schedules, PESA 1996, Forest Rights Act 2006, PVTGs.</p><p><b>4. Problems:</b> land alienation, displacement by dams/mines, health, education, identity.</p><p><b>Conclusion:</b> Development with dignity and respect for tribal culture.</p>',
      hi: '<p><b>भूमिका:</b> भारत की जनजातीय जनसंख्या बहुत बड़ी और विविध है; 8.6% लोग ST हैं (जनगणना 2011)।</p><p><b>1. वितरण:</b> जनजातीय प्रदेश — पूर्वोत्तर, मध्य-पूर्वी पट्टी, दक्षिणी पहाड़ियाँ, द्वीप; जनजातीय संकेंद्रण का मानचित्र बनाएँ।</p><p><b>2. प्रमुख जनजातियाँ और अर्थव्यवस्था:</b> खाद्य संग्रहण, स्थानांतरी कृषि, पशुचारण, स्थायी कृषि, मज़दूरी — उदाहरण।</p><p><b>3. संवैधानिक सुरक्षा:</b> पाँचवीं और छठी अनुसूची, PESA 1996, वन अधिकार अधिनियम 2006, PVTG।</p><p><b>4. समस्याएँ:</b> भूमि हस्तांतरण, बाँधों/खदानों से विस्थापन, स्वास्थ्य, शिक्षा, पहचान।</p><p><b>निष्कर्ष:</b> जनजातीय संस्कृति के सम्मान के साथ गरिमापूर्ण विकास।</p>'
    }
  });

  T.push({
    id: 'g7-t5',
    title: { en: 'Geopolitics: Ratzel, Mackinder, Spykman and Others', hi: 'भू-राजनीति: रैट्ज़ेल, मैकिंडर, स्पाइकमैन एवं अन्य' },
    concept: {
      en: '<p><b>Friedrich Ratzel</b> — “Politische Geographie” (<b>1897</b>): the <b>organic theory of the state</b> — a state behaves like a living organism that must grow; he gave “laws of the spatial growth of states” and the idea of <b>Lebensraum</b> (living space, essay 1901).</p><p><b>Rudolf Kjellén</b> (Swedish) coined the term <b>“geopolitics”</b> (1899). <b>Karl Haushofer</b> developed German <i>Geopolitik</i>, later misused by the Nazis.</p><p><b>A.T. Mahan (1890)</b> — “The Influence of Sea Power upon History”: <b>sea power</b> decides world dominance.</p><p><b>Halford Mackinder:</b><br>• <b>1904</b> — “The Geographical Pivot of History”: the <b>Pivot Area</b> (inner Eurasia, drained to the Arctic or inland seas) is safe from sea power; around it lie the <b>inner (marginal) crescent</b> and the <b>outer (insular) crescent</b>.<br>• <b>1919</b> — “Democratic Ideals and Reality”: renamed the pivot the <b>Heartland</b>, extended it to East Europe, and gave the dictum: <i>“Who rules East Europe commands the Heartland; who rules the Heartland commands the World-Island; who rules the World-Island commands the World.”</i><br>• <b>1943</b> — “The Round World and the Winning of the Peace”: added the <b>Midland Ocean</b> (North Atlantic) idea.</p><p><b>N.J. Spykman</b> — “America’s Strategy in World Politics” (1942) and “The Geography of the Peace” (1944): the <b>Rimland</b> (Mackinder’s inner crescent — Western Europe, Middle East, South and East Asia) is more important because it has most people and resources and can use both land and sea power: <i>“Who controls the Rimland rules Eurasia; who rules Eurasia controls the destinies of the world.”</i></p><p><b>A.P. de Seversky (1950)</b> — <b>air power</b>. <b>Saul B. Cohen (1963)</b> — geostrategic regions (trade-dependent maritime world, Eurasian continental world) and <b>shatterbelts</b>.</p><p><b>Forces within states:</b> <b>Richard Hartshorne (1950)</b> — <b>centripetal</b> (unifying: national idea, raison d’être) and <b>centrifugal</b> (dividing) forces. <b>Stephen Jones (1954)</b> — unified field theory: idea → decision → movement → field → political area.</p>',
      hi: '<p><b>फ्रेडरिक रैट्ज़ेल</b> — "Politische Geographie" (<b>1897</b>): <b>राज्य का जैविक (organic) सिद्धांत</b> — राज्य एक जीवित जीव की तरह व्यवहार करता है जिसे बढ़ना होता है; उन्होंने "राज्यों के स्थानिक विकास के नियम" और <b>लेबेन्सराउम (Lebensraum)</b> (जीवन-क्षेत्र, निबंध 1901) का विचार दिया।</p><p><b>रुडोल्फ़ केलेन</b> (स्वीडिश) ने <b>"भू-राजनीति (Geopolitics)"</b> शब्द (1899) दिया। <b>कार्ल हौसहोफ़र</b> ने जर्मन <i>Geopolitik</i> विकसित की, जिसका बाद में नाज़ियों ने दुरुपयोग किया।</p><p><b>ए.टी. महान (1890)</b> — "The Influence of Sea Power upon History": <b>समुद्री शक्ति</b> विश्व प्रभुत्व तय करती है।</p><p><b>हैलफ़र्ड मैकिंडर:</b><br>• <b>1904</b> — "The Geographical Pivot of History": <b>धुरी क्षेत्र (Pivot Area)</b> (भीतरी यूरेशिया, जिसका जल आर्कटिक या आंतरिक समुद्रों में जाता है) समुद्री शक्ति से सुरक्षित है; इसके चारों ओर <b>आंतरिक (सीमांत) अर्धचंद्र</b> और <b>बाह्य (द्वीपीय) अर्धचंद्र</b> हैं।<br>• <b>1919</b> — "Democratic Ideals and Reality": धुरी को <b>हृदय-स्थल (Heartland)</b> नाम दिया, उसे पूर्वी यूरोप तक बढ़ाया, और कथन दिया: <i>"जो पूर्वी यूरोप पर शासन करता है वह हृदय-स्थल पर अधिकार करता है; जो हृदय-स्थल पर शासन करता है वह विश्व-द्वीप पर अधिकार करता है; जो विश्व-द्वीप पर शासन करता है वह विश्व पर अधिकार करता है।"</i><br>• <b>1943</b> — "The Round World and the Winning of the Peace": <b>मिडलैंड महासागर</b> (उत्तरी अटलांटिक) का विचार जोड़ा।</p><p><b>एन.जे. स्पाइकमैन</b> — "America’s Strategy in World Politics" (1942) और "The Geography of the Peace" (1944): <b>रिमलैंड (Rimland)</b> (मैकिंडर का आंतरिक अर्धचंद्र — पश्चिमी यूरोप, मध्य-पूर्व, दक्षिण और पूर्वी एशिया) अधिक महत्वपूर्ण है क्योंकि यहाँ अधिकांश लोग और संसाधन हैं और यह स्थल व समुद्री दोनों शक्तियों का उपयोग कर सकता है: <i>"जो रिमलैंड पर नियंत्रण करता है वह यूरेशिया पर शासन करता है; जो यूरेशिया पर शासन करता है वह विश्व की नियति पर नियंत्रण करता है।"</i></p><p><b>ए.पी. डी सेवरस्की (1950)</b> — <b>वायु शक्ति</b>। <b>सॉल बी. कोहेन (1963)</b> — भू-रणनीतिक प्रदेश (व्यापार-निर्भर समुद्री विश्व, यूरेशियाई महाद्वीपीय विश्व) और <b>विखंडन पट्टियाँ (Shatterbelts)</b>।</p><p><b>राज्य के भीतर की शक्तियाँ:</b> <b>रिचर्ड हार्टशोर्न (1950)</b> — <b>अभिकेंद्री (Centripetal)</b> (जोड़ने वाली: राष्ट्रीय विचार, अस्तित्व का कारण) और <b>अपकेंद्री (Centrifugal)</b> (तोड़ने वाली) शक्तियाँ। <b>स्टीफ़न जोन्स (1954)</b> — एकीकृत क्षेत्र सिद्धांत: विचार → निर्णय → गति → क्षेत्र → राजनीतिक प्रदेश।</p>'
    },
    keyPoints: [
      { en: 'Ratzel 1897 — organic state theory; Lebensraum.', hi: 'रैट्ज़ेल 1897 — जैविक राज्य सिद्धांत; लेबेन्सराउम।' },
      { en: 'Term “geopolitics” — Rudolf Kjellén.', hi: '"भू-राजनीति" शब्द — रुडोल्फ़ केलेन।' },
      { en: 'Mahan 1890 — sea power.', hi: 'महान 1890 — समुद्री शक्ति।' },
      { en: 'Mackinder 1904 — Pivot Area; 1919 — Heartland & “Who rules East Europe…”; 1943 — Midland Ocean.', hi: 'मैकिंडर 1904 — धुरी क्षेत्र; 1919 — हृदय-स्थल और "जो पूर्वी यूरोप पर शासन…"; 1943 — मिडलैंड महासागर।' },
      { en: 'Spykman 1942/1944 — Rimland is the key to world power.', hi: 'स्पाइकमैन 1942/1944 — रिमलैंड विश्व शक्ति की कुंजी।' },
      { en: 'Seversky 1950 — air power; Cohen 1963 — shatterbelts.', hi: 'सेवरस्की 1950 — वायु शक्ति; कोहेन 1963 — विखंडन पट्टियाँ।' },
      { en: 'Hartshorne 1950 — centripetal & centrifugal forces.', hi: 'हार्टशोर्न 1950 — अभिकेंद्री और अपकेंद्री शक्तियाँ।' },
      { en: 'Spykman’s Rimland ≈ Mackinder’s inner (marginal) crescent.', hi: 'स्पाइकमैन का रिमलैंड ≈ मैकिंडर का आंतरिक (सीमांत) अर्धचंद्र।' }
    ],
    example: {
      en: 'The Cold War “containment” policy of the USA — alliances like NATO, CENTO and SEATO around the Soviet Union — is often read as Spykman’s Rimland idea in practice: hold the rim to contain the Heartland power.',
      hi: 'अमेरिका की शीत-युद्ध "नियंत्रण (Containment)" नीति — सोवियत संघ के चारों ओर NATO, CENTO और SEATO जैसे गठबंधन — को प्रायः स्पाइकमैन के रिमलैंड विचार का व्यवहार माना जाता है: हृदय-स्थल की शक्ति रोकने के लिए किनारे पर पकड़।'
    },
    table: {
      title: 'Geopolitical theories — chronology',
      head: ['Thinker', 'Year', 'Work / idea'],
      rows: [
        ['A.T. Mahan', '1890', 'Sea power'],
        ['F. Ratzel', '1897', 'Politische Geographie — organic state'],
        ['R. Kjellén', '1899', 'Coined “geopolitics”'],
        ['H. Mackinder', '1904', 'Pivot Area'],
        ['H. Mackinder', '1919', 'Heartland, World-Island dictum'],
        ['N.J. Spykman', '1942 / 1944', 'Rimland'],
        ['H. Mackinder', '1943', 'Midland Ocean'],
        ['R. Hartshorne', '1950', 'Centripetal–centrifugal forces'],
        ['A.P. de Seversky', '1950', 'Air power'],
        ['S. Jones', '1954', 'Unified field theory'],
        ['S.B. Cohen', '1963', 'Geostrategic regions, shatterbelts']
      ]
    },
    trick: {
      en: 'Sea → Land → Rim → Air: “Mahan Sailed, Mackinder Marched, Spykman Surrounded, Seversky Soared” (1890, 1904, 1942–44, 1950). Heartland years “04-19-43” = Pivot, Heartland, Midland.',
      hi: 'समुद्र → स्थल → किनारा → वायु: "महान ने जहाज़ चलाया, मैकिंडर ने कूच किया, स्पाइकमैन ने घेरा, सेवरस्की ने उड़ान भरी" (1890, 1904, 1942–44, 1950)। हृदय-स्थल के वर्ष "04-19-43" = धुरी, हृदय-स्थल, मिडलैंड।'
    },
    mindmap: {
      label: 'Geopolitics',
      children: [
        { label: 'German school', children: [ { label: 'Ratzel 1897 — organic state' }, { label: 'Kjellén — term' }, { label: 'Haushofer' } ] },
        { label: 'Power theories', children: [ { label: 'Mahan — sea 1890' }, { label: 'Mackinder — heartland 1904/1919' }, { label: 'Spykman — rimland 1944' }, { label: 'Seversky — air 1950' } ] },
        { label: 'State cohesion', children: [ { label: 'Hartshorne — centripetal/centrifugal' }, { label: 'Jones — unified field' } ] }
      ]
    },
    asked: {
      en: 'Who said “Who rules East Europe…”, chronology of sea–land–rim–air theories, match thinker–concept, and assertion–reason on Rimland vs Heartland.',
      hi: '"जो पूर्वी यूरोप पर शासन…" किसने कहा, समुद्र–स्थल–किनारा–वायु सिद्धांतों का कालक्रम, विचारक–संकल्पना सुमेलन, और रिमलैंड बनाम हृदय-स्थल पर अभिकथन–कारण।'
    },
    answer: {
      en: '<p><b>Intro:</b> Geopolitics studies how geography shapes power among states.</p><p><b>1. Mackinder 1904:</b> pivot area, crescents, reasons (railways, inaccessibility to sea power); draw world map with pivot and crescents.</p><p><b>2. Revisions 1919 and 1943:</b> Heartland, East Europe, World-Island dictum, Midland Ocean.</p><p><b>3. Spykman’s Rimland:</b> critique of Mackinder; map of Rimland.</p><p><b>4. Evaluation:</b> relevance to two World Wars and Cold War; limitations in the age of air power, missiles, cyber power.</p><p><b>5. Present relevance:</b> Central Asia, Belt and Road, Indo-Pacific.</p><p><b>Conclusion:</b> Geography still matters, though technology changes its meaning.</p>',
      hi: '<p><b>भूमिका:</b> भू-राजनीति अध्ययन करती है कि भूगोल राज्यों के बीच शक्ति को कैसे आकार देता है।</p><p><b>1. मैकिंडर 1904:</b> धुरी क्षेत्र, अर्धचंद्र, कारण (रेलमार्ग, समुद्री शक्ति की पहुँच से बाहर); धुरी और अर्धचंद्र सहित विश्व मानचित्र बनाएँ।</p><p><b>2. 1919 और 1943 के संशोधन:</b> हृदय-स्थल, पूर्वी यूरोप, विश्व-द्वीप कथन, मिडलैंड महासागर।</p><p><b>3. स्पाइकमैन का रिमलैंड:</b> मैकिंडर की आलोचना; रिमलैंड का मानचित्र।</p><p><b>4. मूल्यांकन:</b> दोनों विश्व युद्धों और शीत युद्ध में प्रासंगिकता; वायु शक्ति, मिसाइल, साइबर शक्ति के युग में सीमाएँ।</p><p><b>5. वर्तमान प्रासंगिकता:</b> मध्य एशिया, बेल्ट एंड रोड, हिंद-प्रशांत।</p><p><b>निष्कर्ष:</b> भूगोल आज भी महत्वपूर्ण है, यद्यपि प्रौद्योगिकी उसका अर्थ बदलती है।</p>'
    }
  });

  T.push({
    id: 'g7-t6',
    title: { en: 'Boundaries and Frontiers', hi: 'सीमाएँ एवं सीमांत' },
    concept: {
      en: '<p><b>Frontier vs boundary</b> (L.K.D. Kristof, 1959): a <b>frontier</b> is a <b>zone</b> (area), outward-looking, a region of contact or transition; a <b>boundary</b> is a <b>line</b>, inward-looking, that separates the territory of one state from another. Frontiers are older; boundaries are modern and legally defined.</p><p><b>Genetic classification (Richard Hartshorne, 1936)</b> — based on when the boundary was drawn compared with settlement:</p><ul><li><b>Antecedent</b> — drawn <b>before</b> the area was well settled; e.g., USA–Canada boundary along the 49th parallel (west), Malaysia–Indonesia boundary on Borneo.</li><li><b>Subsequent</b> — drawn <b>after</b> settlement, following existing cultural divides (language, religion); e.g., many boundaries in Western Europe, China–Vietnam.</li><li><b>Superimposed</b> — forced by an <b>outside power</b> on an already-settled landscape, ignoring cultural patterns; e.g., colonial boundaries of Africa (after the Berlin Conference 1884–85).</li><li><b>Relict</b> — no longer functions but still visible in the landscape; e.g., Great Wall of China, Hadrian’s Wall, former East–West German boundary.</li></ul><p><b>Morphological (physical) classification:</b> <b>physiographic/natural</b> (mountains, rivers — Pyrenees between France and Spain, Rio Grande between USA and Mexico), <b>geometric</b> (straight lines/latitudes — 49th parallel, many Saharan boundaries), <b>anthropogeographic/cultural</b> (ethnic, linguistic, religious).</p><p><b>India’s boundary lines:</b> <b>Durand Line</b> (1893, Afghanistan–British India; now Afghanistan–Pakistan), <b>McMahon Line</b> (1914, Simla Convention; India–Tibet/China in the east), <b>Radcliffe Line</b> (1947, India–Pakistan and India–East Pakistan/Bangladesh), <b>Line of Control</b> (India–Pakistan in J&K, under the 1972 Simla Agreement).</p><p><b>Maritime zones (UNCLOS, 1982):</b> territorial sea <b>12 nautical miles</b>, contiguous zone 24 nm, <b>Exclusive Economic Zone 200 nm</b>.</p>',
      hi: '<p><b>सीमांत बनाम सीमा</b> (एल.के.डी. क्रिस्टॉफ़, 1959): <b>सीमांत (Frontier)</b> एक <b>क्षेत्र (zone)</b> है, बाहर की ओर देखने वाला, संपर्क या संक्रमण का प्रदेश; <b>सीमा (Boundary)</b> एक <b>रेखा</b> है, भीतर की ओर देखने वाली, जो एक राज्य के क्षेत्र को दूसरे से अलग करती है। सीमांत पुराने हैं; सीमाएँ आधुनिक और कानूनी रूप से परिभाषित हैं।</p><p><b>जननिक वर्गीकरण (रिचर्ड हार्टशोर्न, 1936)</b> — बसावट की तुलना में सीमा कब खींची गई, इसके आधार पर:</p><ul><li><b>पूर्ववर्ती (Antecedent)</b> — क्षेत्र के अच्छी तरह बसने से <b>पहले</b> खींची गई; जैसे 49वें अक्षांश के साथ अमेरिका–कनाडा सीमा (पश्चिमी भाग), बोर्नियो पर मलेशिया–इंडोनेशिया सीमा।</li><li><b>अनुवर्ती (Subsequent)</b> — बसावट के <b>बाद</b> खींची गई, मौजूदा सांस्कृतिक विभाजनों (भाषा, धर्म) के अनुसार; जैसे पश्चिमी यूरोप की अनेक सीमाएँ, चीन–वियतनाम।</li><li><b>अध्यारोपित (Superimposed)</b> — किसी <b>बाहरी शक्ति</b> द्वारा पहले से बसे भूदृश्य पर सांस्कृतिक प्रतिरूपों की उपेक्षा कर थोपी गई; जैसे अफ्रीका की औपनिवेशिक सीमाएँ (बर्लिन सम्मेलन 1884–85 के बाद)।</li><li><b>अवशेष (Relict)</b> — अब कार्य नहीं करती पर भूदृश्य में दिखती है; जैसे चीन की महान दीवार, हैड्रियन की दीवार, पूर्व पूर्वी–पश्चिमी जर्मनी सीमा।</li></ul><p><b>आकारिकीय (भौतिक) वर्गीकरण:</b> <b>भौतिक/प्राकृतिक</b> (पर्वत, नदियाँ — फ्रांस और स्पेन के बीच पिरेनीज़, अमेरिका और मेक्सिको के बीच रियो ग्रांडे), <b>ज्यामितीय</b> (सीधी रेखाएँ/अक्षांश — 49वाँ अक्षांश, सहारा की अनेक सीमाएँ), <b>मानव-भौगोलिक/सांस्कृतिक</b> (नृजातीय, भाषाई, धार्मिक)।</p><p><b>भारत की सीमा रेखाएँ:</b> <b>डूरंड रेखा</b> (1893, अफ़गानिस्तान–ब्रिटिश भारत; अब अफ़गानिस्तान–पाकिस्तान), <b>मैकमोहन रेखा</b> (1914, शिमला सम्मेलन; पूर्व में भारत–तिब्बत/चीन), <b>रैडक्लिफ़ रेखा</b> (1947, भारत–पाकिस्तान और भारत–पूर्वी पाकिस्तान/बांग्लादेश), <b>नियंत्रण रेखा (LoC)</b> (जम्मू-कश्मीर में भारत–पाकिस्तान, 1972 के शिमला समझौते के अंतर्गत)।</p><p><b>समुद्री क्षेत्र (UNCLOS, 1982):</b> प्रादेशिक समुद्र <b>12 समुद्री मील</b>, संलग्न क्षेत्र 24 समुद्री मील, <b>अनन्य आर्थिक क्षेत्र (EEZ) 200 समुद्री मील</b>।</p>'
    },
    keyPoints: [
      { en: 'Frontier = zone, outward-oriented; boundary = line, inward-oriented (Kristof 1959).', hi: 'सीमांत = क्षेत्र, बहिर्मुखी; सीमा = रेखा, अंतर्मुखी (क्रिस्टॉफ़ 1959)।' },
      { en: 'Genetic classification of boundaries — Hartshorne (1936).', hi: 'सीमाओं का जननिक वर्गीकरण — हार्टशोर्न (1936)।' },
      { en: 'Antecedent: before settlement (49th parallel, US–Canada).', hi: 'पूर्ववर्ती: बसावट से पहले (49वाँ अक्षांश, अमेरिका–कनाडा)।' },
      { en: 'Superimposed: imposed by outside powers (colonial Africa).', hi: 'अध्यारोपित: बाहरी शक्तियों द्वारा थोपी गई (औपनिवेशिक अफ्रीका)।' },
      { en: 'Relict: no longer functional (Great Wall, old East–West German border).', hi: 'अवशेष: अब कार्यशील नहीं (महान दीवार, पुरानी पूर्व–पश्चिम जर्मन सीमा)।' },
      { en: 'Durand 1893, McMahon 1914, Radcliffe 1947.', hi: 'डूरंड 1893, मैकमोहन 1914, रैडक्लिफ़ 1947।' },
      { en: 'UNCLOS: territorial sea 12 nm; EEZ 200 nm.', hi: 'UNCLOS: प्रादेशिक समुद्र 12 समुद्री मील; EEZ 200 समुद्री मील।' }
    ],
    example: {
      en: 'The boundary between East and West Germany stopped functioning in 1990, but traces of the old fence line and watchtowers remain — a relict boundary. Many straight-line boundaries of Africa cut through ethnic homelands — superimposed boundaries that still cause conflicts.',
      hi: 'पूर्वी और पश्चिमी जर्मनी की सीमा 1990 में कार्य करना बंद कर चुकी, पर पुरानी बाड़ और निगरानी मीनारों के निशान बचे हैं — अवशेष सीमा। अफ्रीका की अनेक सीधी रेखा वाली सीमाएँ नृजातीय मातृभूमियों को काटती हैं — अध्यारोपित सीमाएँ जो आज भी संघर्ष का कारण हैं।'
    },
    table: {
      title: 'Genetic classification of boundaries (Hartshorne)',
      head: ['Type', 'When drawn', 'Example'],
      rows: [
        ['Antecedent', 'Before settlement', 'USA–Canada (49th parallel, west)'],
        ['Subsequent', 'After settlement, follows cultural divides', 'Western Europe; China–Vietnam'],
        ['Superimposed', 'After settlement, imposed by outsiders', 'Colonial Africa'],
        ['Relict', 'Abandoned but visible', 'Great Wall of China; old East–West Germany']
      ]
    },
    trick: {
      en: '“A-S-S-R” in time order: Antecedent (before people), Subsequent (after, by people), Superimposed (after, by outsiders), Relict (dead). Lines: “Durand-93, McMahon-14, Radcliffe-47” = “D-M-R”, alphabetical = chronological.',
      hi: '"A-S-S-R" समय क्रम में: पूर्ववर्ती (लोगों से पहले), अनुवर्ती (बाद में, लोगों द्वारा), अध्यारोपित (बाद में, बाहरी लोगों द्वारा), अवशेष (मृत)। रेखाएँ: "डूरंड-93, मैकमोहन-14, रैडक्लिफ़-47" = "D-M-R", वर्णक्रम = कालक्रम।'
    },
    mindmap: {
      label: 'Boundaries',
      children: [
        { label: 'Frontier vs boundary', children: [ { label: 'Zone vs line' }, { label: 'Kristof 1959' } ] },
        { label: 'Genetic (Hartshorne)', children: [ { label: 'Antecedent, Subsequent' }, { label: 'Superimposed, Relict' } ] },
        { label: 'Morphological', children: [ { label: 'Physiographic, geometric, cultural' } ] },
        { label: 'India', children: [ { label: 'Durand, McMahon, Radcliffe' } ] }
      ]
    },
    asked: {
      en: 'Match boundary type with example (very common), frontier vs boundary statements, Indian boundary lines with countries/years, and UNCLOS limits.',
      hi: 'सीमा प्रकार का उदाहरण से सुमेलन (बहुत सामान्य), सीमांत बनाम सीमा कथन, भारतीय सीमा रेखाओं का देशों/वर्षों से सुमेलन, और UNCLOS सीमाएँ।'
    },
    answer: {
      en: '<p><b>Intro:</b> Distinguish frontier and boundary (Kristof).</p><p><b>1. Evolution:</b> from frontier zones to linear boundaries; stages of boundary making — allocation, delimitation, demarcation, administration.</p><p><b>2. Classification:</b> genetic (Hartshorne) and morphological, with sketches and examples.</p><p><b>3. Functions and disputes:</b> territorial, positional, resource, functional disputes.</p><p><b>4. India’s boundaries:</b> Durand, McMahon, Radcliffe, LoC, LAC; map of India’s international borders.</p><p><b>5. Maritime boundaries:</b> UNCLOS zones diagram.</p><p><b>Conclusion:</b> Well-defined, accepted boundaries are basic for peace.</p>',
      hi: '<p><b>भूमिका:</b> सीमांत और सीमा में अंतर (क्रिस्टॉफ़)।</p><p><b>1. विकास:</b> सीमांत क्षेत्रों से रेखीय सीमाओं तक; सीमा निर्माण के चरण — आवंटन, परिसीमन, सीमांकन, प्रशासन।</p><p><b>2. वर्गीकरण:</b> जननिक (हार्टशोर्न) और आकारिकीय, रेखाचित्रों और उदाहरणों सहित।</p><p><b>3. कार्य और विवाद:</b> क्षेत्रीय, स्थितिगत, संसाधन, कार्यात्मक विवाद।</p><p><b>4. भारत की सीमाएँ:</b> डूरंड, मैकमोहन, रैडक्लिफ़, LoC, LAC; भारत की अंतरराष्ट्रीय सीमाओं का मानचित्र।</p><p><b>5. समुद्री सीमाएँ:</b> UNCLOS क्षेत्रों का आरेख।</p><p><b>निष्कर्ष:</b> सुपरिभाषित, स्वीकृत सीमाएँ शांति का आधार हैं।</p>'
    }
  });

  T.push({
    id: 'g7-t7',
    title: { en: 'Electoral Geography and Social Well-being', hi: 'निर्वाचन भूगोल एवं सामाजिक कल्याण' },
    concept: {
      en: '<p><b>Electoral geography</b> studies the spatial patterns of voting, the drawing of constituencies and how geography affects election results. <b>André Siegfried (1913)</b>, with his study of western France, is called the founder of electoral geography.</p><ul><li><b>Gerrymandering</b> — drawing constituency boundaries deliberately to favour one party. Named after Governor <b>Elbridge Gerry</b> of Massachusetts (1812), whose odd-shaped district looked like a salamander. Methods: <b>cracking</b> (splitting opponents’ voters across many districts) and <b>packing</b> (squeezing them into a few districts).</li><li><b>Malapportionment</b> — constituencies with very unequal populations, so one vote is worth more in one place than another.</li><li><b>Friends-and-neighbours effect</b> (V.O. Key, 1949) — candidates get extra votes near their home area.</li><li><b>India:</b> constituencies are redrawn by the <b>Delimitation Commission</b> (formed 1952, 1963, 1973, 2002). The number of Lok Sabha seats per state is frozen on the <b>1971 Census</b> until the first census after <b>2026</b> (84th Amendment, 2001); the 2002 Commission readjusted boundaries within states on the 2001 Census.</li></ul><p><b>Social well-being</b> — the welfare approach in geography asks <i>“who gets what, where, and how?”</i> (<b>D.M. Smith</b>; “The Geography of Social Well-being in the United States”, 1973). David Harvey’s “Social Justice and the City” (1973) took a radical view of urban inequality.</p><p><b>Measures:</b></p><ul><li><b>Human Development Index (HDI)</b> — UNDP, first report <b>1990</b>, conceived by <b>Mahbub ul Haq</b> with <b>Amartya Sen</b>’s capability approach. Three dimensions: <b>long and healthy life</b> (life expectancy at birth), <b>knowledge</b> (mean years and expected years of schooling), <b>decent standard of living</b> (GNI per capita, PPP $). Since 2010 combined by <b>geometric mean</b>.</li><li><b>PQLI</b> (Physical Quality of Life Index) — <b>Morris David Morris (1979)</b>: infant mortality, life expectancy at age one, basic literacy; scale 0–100.</li><li>Gender Inequality Index (2010), Multidimensional Poverty Index (2010, UNDP with Oxford’s OPHI).</li><li><b>Gross National Happiness</b> — Bhutan.</li><li>Madhya Pradesh published India’s first state Human Development Report (1995).</li></ul>',
      hi: '<p><b>निर्वाचन भूगोल</b> मतदान के स्थानिक प्रतिरूपों, निर्वाचन क्षेत्रों के निर्धारण और भूगोल के चुनाव परिणामों पर प्रभाव का अध्ययन करता है। पश्चिमी फ्रांस के अपने अध्ययन के कारण <b>आंद्रे सीगफ्रीड (1913)</b> को निर्वाचन भूगोल का संस्थापक कहा जाता है।</p><ul><li><b>गेरीमैंडरिंग (Gerrymandering)</b> — किसी दल को लाभ पहुँचाने के लिए जानबूझकर निर्वाचन क्षेत्र की सीमाएँ खींचना। नाम मैसाचुसेट्स के गवर्नर <b>एल्ब्रिज गेरी</b> (1812) पर, जिनका विचित्र आकार का क्षेत्र सैलामैंडर जैसा दिखता था। तरीके: <b>क्रैकिंग</b> (विरोधी मतदाताओं को अनेक क्षेत्रों में बाँटना) और <b>पैकिंग</b> (उन्हें कुछ क्षेत्रों में ठूँस देना)।</li><li><b>असमान प्रतिनिधित्व (Malapportionment)</b> — बहुत असमान जनसंख्या वाले निर्वाचन क्षेत्र, जिससे एक स्थान का वोट दूसरे से अधिक मूल्यवान हो जाता है।</li><li><b>मित्र-और-पड़ोसी प्रभाव</b> (वी.ओ. की, 1949) — उम्मीदवार को अपने गृह क्षेत्र के पास अतिरिक्त वोट मिलते हैं।</li><li><b>भारत:</b> निर्वाचन क्षेत्र <b>परिसीमन आयोग</b> द्वारा पुनः निर्धारित होते हैं (गठन 1952, 1963, 1973, 2002)। प्रत्येक राज्य की लोकसभा सीटों की संख्या <b>1971 की जनगणना</b> पर <b>2026</b> के बाद की पहली जनगणना तक स्थिर है (84वाँ संशोधन, 2001); 2002 के आयोग ने 2001 की जनगणना पर राज्यों के भीतर सीमाएँ समायोजित कीं।</li></ul><p><b>सामाजिक कल्याण</b> — भूगोल का कल्याण दृष्टिकोण पूछता है <i>"किसे क्या, कहाँ और कैसे मिलता है?"</i> (<b>डी.एम. स्मिथ</b>; "The Geography of Social Well-being in the United States", 1973)। डेविड हार्वे की "Social Justice and the City" (1973) ने नगरीय असमानता पर आमूल (radical) दृष्टि दी।</p><p><b>माप:</b></p><ul><li><b>मानव विकास सूचकांक (HDI)</b> — UNDP, पहली रिपोर्ट <b>1990</b>, <b>महबूब-उल-हक़</b> द्वारा <b>अमर्त्य सेन</b> के क्षमता दृष्टिकोण के साथ। तीन आयाम: <b>दीर्घ और स्वस्थ जीवन</b> (जन्म के समय जीवन प्रत्याशा), <b>ज्ञान</b> (स्कूली शिक्षा के औसत वर्ष और अपेक्षित वर्ष), <b>सभ्य जीवन स्तर</b> (प्रति व्यक्ति GNI, PPP $)। 2010 से <b>गुणोत्तर माध्य (Geometric mean)</b> से संयुक्त।</li><li><b>PQLI</b> (भौतिक जीवन गुणवत्ता सूचकांक) — <b>मॉरिस डेविड मॉरिस (1979)</b>: शिशु मृत्यु दर, एक वर्ष की आयु पर जीवन प्रत्याशा, मूल साक्षरता; पैमाना 0–100।</li><li>लैंगिक असमानता सूचकांक (2010), बहुआयामी गरीबी सूचकांक (2010, UNDP और ऑक्सफ़ोर्ड का OPHI)।</li><li><b>सकल राष्ट्रीय खुशहाली</b> — भूटान।</li><li>मध्य प्रदेश ने भारत की पहली राज्य मानव विकास रिपोर्ट (1995) प्रकाशित की।</li></ul>'
    },
    keyPoints: [
      { en: 'Founder of electoral geography: André Siegfried (1913).', hi: 'निर्वाचन भूगोल के संस्थापक: आंद्रे सीगफ्रीड (1913)।' },
      { en: 'Gerrymandering — Elbridge Gerry, Massachusetts, 1812.', hi: 'गेरीमैंडरिंग — एल्ब्रिज गेरी, मैसाचुसेट्स, 1812।' },
      { en: 'Malapportionment = unequal population across constituencies.', hi: 'असमान प्रतिनिधित्व = निर्वाचन क्षेत्रों में असमान जनसंख्या।' },
      { en: 'Lok Sabha seat allocation frozen on 1971 Census till first census after 2026.', hi: 'लोकसभा सीट आवंटन 1971 की जनगणना पर, 2026 के बाद पहली जनगणना तक स्थिर।' },
      { en: 'HDI: UNDP 1990; Mahbub ul Haq; health, education, income; geometric mean since 2010.', hi: 'HDI: UNDP 1990; महबूब-उल-हक़; स्वास्थ्य, शिक्षा, आय; 2010 से गुणोत्तर माध्य।' },
      { en: 'PQLI — Morris D. Morris (1979): infant mortality, life expectancy at age 1, literacy.', hi: 'PQLI — मॉरिस डी. मॉरिस (1979): शिशु मृत्यु दर, 1 वर्ष पर जीवन प्रत्याशा, साक्षरता।' },
      { en: '“Who gets what, where and how” — D.M. Smith’s welfare geography.', hi: '"किसे क्या, कहाँ और कैसे मिलता है" — डी.एम. स्मिथ का कल्याण भूगोल।' }
    ],
    example: {
      en: 'Kerala has had high HDI-type outcomes (literacy, life expectancy) despite moderate income — a classic example that social well-being depends on public health and education, not just income.',
      hi: 'केरल में मध्यम आय के बावजूद ऊँचे HDI-प्रकार के परिणाम (साक्षरता, जीवन प्रत्याशा) रहे हैं — यह क्लासिक उदाहरण है कि सामाजिक कल्याण केवल आय पर नहीं, सार्वजनिक स्वास्थ्य और शिक्षा पर निर्भर करता है।'
    },
    table: {
      title: 'Well-being indices',
      head: ['Index', 'By / year', 'Components'],
      rows: [
        ['PQLI', 'M.D. Morris, 1979', 'Infant mortality, life expectancy at age 1, literacy'],
        ['HDI', 'UNDP (Mahbub ul Haq), 1990', 'Life expectancy; mean & expected schooling; GNI per capita (PPP)'],
        ['GII', 'UNDP, 2010', 'Reproductive health, empowerment, labour market'],
        ['MPI', 'UNDP–OPHI, 2010', 'Health, education, living standards (10 indicators)'],
        ['GNH', 'Bhutan', 'Happiness / well-being domains']
      ]
    },
    trick: {
      en: 'HDI = “Long life, Learning, Living standard” (3 Ls). PQLI = “IMR, LE-1, Literacy” — no income in PQLI! Gerrymander = Gerry + salamander.',
      hi: 'HDI = "दीर्घ जीवन, ज्ञान, जीवन स्तर" (3 L)। PQLI = "शिशु मृत्यु, 1 वर्ष पर जीवन प्रत्याशा, साक्षरता" — PQLI में आय नहीं! गेरीमैंडर = गेरी + सैलामैंडर।'
    },
    mindmap: {
      label: 'Electoral & welfare',
      children: [
        { label: 'Electoral geography', children: [ { label: 'Siegfried 1913' }, { label: 'Gerrymandering, malapportionment' }, { label: 'Delimitation in India' } ] },
        { label: 'Well-being', children: [ { label: 'D.M. Smith — who gets what where' }, { label: 'HDI 1990' }, { label: 'PQLI 1979' } ] }
      ]
    },
    asked: {
      en: 'Definition of gerrymandering, components of HDI vs PQLI (“which is NOT a component”), year and authors of HDI, and statements on delimitation.',
      hi: 'गेरीमैंडरिंग की परिभाषा, HDI बनाम PQLI के घटक ("कौन-सा घटक नहीं है"), HDI का वर्ष और लेखक, तथा परिसीमन पर कथन।'
    },
    answer: {
      en: '<p><b>Intro:</b> Social well-being = quality of life and fair distribution of welfare over space.</p><p><b>1. Welfare approach:</b> D.M. Smith, “who gets what, where and how”; territorial social indicators.</p><p><b>2. Measures:</b> PQLI, HDI (dimensions, indicators, method), GII, MPI — comparison table.</p><p><b>3. Spatial pattern:</b> global HDI map; Indian states (Kerala vs Bihar) — choropleth map.</p><p><b>4. Causes of disparity:</b> historical, economic, social, governance.</p><p><b>5. Policy:</b> inclusive growth, aspirational districts, SDGs.</p><p><b>Conclusion:</b> Well-being is a better goal of development than GDP alone.</p>',
      hi: '<p><b>भूमिका:</b> सामाजिक कल्याण = जीवन की गुणवत्ता और स्थान पर कल्याण का न्यायपूर्ण वितरण।</p><p><b>1. कल्याण दृष्टिकोण:</b> डी.एम. स्मिथ, "किसे क्या, कहाँ और कैसे"; क्षेत्रीय सामाजिक संकेतक।</p><p><b>2. माप:</b> PQLI, HDI (आयाम, संकेतक, विधि), GII, MPI — तुलना तालिका।</p><p><b>3. स्थानिक प्रतिरूप:</b> वैश्विक HDI मानचित्र; भारतीय राज्य (केरल बनाम बिहार) — वर्णमात्री मानचित्र।</p><p><b>4. विषमता के कारण:</b> ऐतिहासिक, आर्थिक, सामाजिक, शासन।</p><p><b>5. नीति:</b> समावेशी विकास, आकांक्षी ज़िले, SDG।</p><p><b>निष्कर्ष:</b> केवल GDP की तुलना में कल्याण विकास का बेहतर लक्ष्य है।</p>'
    }
  });

  var U = window.NETDATA.units.find(function (u) { return u.id === 'g7'; });
  U.descriptive = [
    {
      q: { en: 'Critically examine Mackinder’s Heartland theory. How did Spykman’s Rimland theory challenge it?', hi: 'मैकिंडर के हृदय-स्थल सिद्धांत का आलोचनात्मक परीक्षण कीजिए। स्पाइकमैन के रिमलैंड सिद्धांत ने इसे कैसे चुनौती दी?' },
      outline: {
        en: '<ul><li>Mackinder 1904 pivot area; inner and outer crescents; map.</li><li>1919 Heartland and dictum; 1943 Midland Ocean.</li><li>Spykman 1942/1944: Rimland, dictum; map.</li><li>Comparison table: land vs amphibious power, population, resources.</li><li>Relevance: World Wars, Cold War containment, today’s Eurasia.</li><li>Criticism: technological change (air, nuclear, cyber).</li></ul>',
        hi: '<ul><li>मैकिंडर 1904 धुरी क्षेत्र; आंतरिक और बाह्य अर्धचंद्र; मानचित्र।</li><li>1919 हृदय-स्थल और कथन; 1943 मिडलैंड महासागर।</li><li>स्पाइकमैन 1942/1944: रिमलैंड, कथन; मानचित्र।</li><li>तुलना तालिका: स्थल बनाम उभयचर शक्ति, जनसंख्या, संसाधन।</li><li>प्रासंगिकता: विश्व युद्ध, शीत युद्ध की नियंत्रण नीति, आज का यूरेशिया।</li><li>आलोचना: तकनीकी परिवर्तन (वायु, परमाणु, साइबर)।</li></ul>'
      }
    },
    {
      q: { en: 'Distinguish between frontiers and boundaries. Classify boundaries with suitable examples.', hi: 'सीमांत और सीमा में अंतर स्पष्ट कीजिए। उपयुक्त उदाहरणों सहित सीमाओं का वर्गीकरण कीजिए।' },
      outline: {
        en: '<ul><li>Kristof 1959: zone vs line; outward vs inward orientation.</li><li>Genetic classification (Hartshorne): antecedent, subsequent, superimposed, relict — examples and sketches.</li><li>Morphological: physiographic, geometric, cultural.</li><li>Stages of boundary making: allocation, delimitation, demarcation, administration.</li><li>India’s boundary lines with map; conclusion.</li></ul>',
        hi: '<ul><li>क्रिस्टॉफ़ 1959: क्षेत्र बनाम रेखा; बहिर्मुखी बनाम अंतर्मुखी।</li><li>जननिक वर्गीकरण (हार्टशोर्न): पूर्ववर्ती, अनुवर्ती, अध्यारोपित, अवशेष — उदाहरण और रेखाचित्र।</li><li>आकारिकीय: भौतिक, ज्यामितीय, सांस्कृतिक।</li><li>सीमा निर्माण के चरण: आवंटन, परिसीमन, सीमांकन, प्रशासन।</li><li>मानचित्र सहित भारत की सीमा रेखाएँ; निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'Discuss the distribution of tribes in India and the problems faced by them.', hi: 'भारत में जनजातियों के वितरण तथा उनके सामने आने वाली समस्याओं की चर्चा कीजिए।' },
      outline: {
        en: '<ul><li>Census 2011: 8.6%; largest numbers and shares.</li><li>Tribal regions: NE, central-eastern belt, southern hills, islands — major tribes; map.</li><li>Economy: gathering, jhum, pastoralism, farming.</li><li>Problems: land alienation, displacement, health, education, identity, conflicts.</li><li>Safeguards: Fifth/Sixth Schedules, PESA, FRA 2006, PVTGs.</li><li>Conclusion.</li></ul>',
        hi: '<ul><li>जनगणना 2011: 8.6%; सबसे अधिक संख्या और हिस्सा।</li><li>जनजातीय प्रदेश: पूर्वोत्तर, मध्य-पूर्वी पट्टी, दक्षिणी पहाड़ियाँ, द्वीप — प्रमुख जनजातियाँ; मानचित्र।</li><li>अर्थव्यवस्था: संग्रहण, झूम, पशुचारण, कृषि।</li><li>समस्याएँ: भूमि हस्तांतरण, विस्थापन, स्वास्थ्य, शिक्षा, पहचान, संघर्ष।</li><li>सुरक्षा उपाय: पाँचवीं/छठी अनुसूची, PESA, FRA 2006, PVTG।</li><li>निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'Describe the racial and linguistic composition of the Indian population.', hi: 'भारतीय जनसंख्या की प्रजातीय और भाषाई संरचना का वर्णन कीजिए।' },
      outline: {
        en: '<ul><li>India as a melting pot.</li><li>Racial: Guha’s six elements with regions; Risley’s seven types; map.</li><li>Linguistic: four families with shares (Census 2011) and regions; linguistic map.</li><li>Eighth Schedule and linguistic reorganisation of states.</li><li>Unity in diversity; conclusion.</li></ul>',
        hi: '<ul><li>भारत एक मिश्रण पात्र (melting pot)।</li><li>प्रजातीय: प्रदेशों सहित गुहा के छह तत्व; रिज़ले के सात प्रकार; मानचित्र।</li><li>भाषाई: हिस्सों (जनगणना 2011) और प्रदेशों सहित चार परिवार; भाषाई मानचित्र।</li><li>आठवीं अनुसूची और राज्यों का भाषाई पुनर्गठन।</li><li>विविधता में एकता; निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'What is social well-being? Discuss the measures of well-being with special reference to HDI.', hi: 'सामाजिक कल्याण क्या है? HDI के विशेष संदर्भ में कल्याण के मापों की चर्चा कीजिए।' },
      outline: {
        en: '<ul><li>Concept; welfare geography (D.M. Smith).</li><li>PQLI (Morris 1979) — components and limits.</li><li>HDI (UNDP 1990): dimensions, indicators, geometric mean method.</li><li>GII, MPI, GNH.</li><li>Spatial pattern in India — map; reasons for disparity.</li><li>Conclusion.</li></ul>',
        hi: '<ul><li>संकल्पना; कल्याण भूगोल (डी.एम. स्मिथ)।</li><li>PQLI (मॉरिस 1979) — घटक और सीमाएँ।</li><li>HDI (UNDP 1990): आयाम, संकेतक, गुणोत्तर माध्य विधि।</li><li>GII, MPI, GNH।</li><li>भारत में स्थानिक प्रतिरूप — मानचित्र; विषमता के कारण।</li><li>निष्कर्ष।</li></ul>'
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
    id: 'g7-q1', unit: 'g7', topic: 'g7-t1', kind: 'practice',
    q: { en: 'Who defined culture as “that complex whole which includes knowledge, belief, art, morals, law, custom…”?', hi: 'संस्कृति को "वह जटिल समग्रता जिसमें ज्ञान, विश्वास, कला, नैतिकता, कानून, प्रथा… शामिल हैं" के रूप में किसने परिभाषित किया?' },
    options: [ { en: 'Carl O. Sauer', hi: 'कार्ल ओ. सॉअर' }, { en: 'E.B. Tylor', hi: 'ई.बी. टायलर' }, { en: 'A.L. Kroeber', hi: 'ए.एल. क्रोबर' }, { en: 'Friedrich Ratzel', hi: 'फ्रेडरिक रैट्ज़ेल' } ],
    answer: 1,
    explain: { en: 'This classic definition is from E.B. Tylor’s “Primitive Culture” (1871). Sauer is known for the cultural landscape, Kroeber was an anthropologist who later compiled many definitions, and Ratzel is linked with anthropogeography and the organic state.', hi: 'यह क्लासिक परिभाषा ई.बी. टायलर की "Primitive Culture" (1871) से है। सॉअर सांस्कृतिक भूदृश्य के लिए, क्रोबर बाद में अनेक परिभाषाएँ संकलित करने वाले मानवशास्त्री के रूप में, और रैट्ज़ेल मानव-भूगोल तथा जैविक राज्य के लिए जाने जाते हैं।' }
  });

  Q.push({
    id: 'g7-q2', unit: 'g7', topic: 'g7-t1', kind: 'practice',
    q: { en: 'A new fashion trend first appears in Mumbai and Delhi, then in state capitals, and later in small towns. This is an example of:', hi: 'एक नया फैशन पहले मुंबई और दिल्ली में, फिर राज्यों की राजधानियों में, और बाद में छोटे कस्बों में दिखता है। यह किसका उदाहरण है?' },
    options: [ { en: 'Contagious diffusion', hi: 'संक्रामक विसरण' }, { en: 'Relocation diffusion', hi: 'पुनर्स्थापन विसरण' }, { en: 'Hierarchical diffusion', hi: 'पदानुक्रमिक विसरण' }, { en: 'Stimulus diffusion', hi: 'उद्दीपन विसरण' } ],
    answer: 2,
    explain: { en: 'The trend jumps down the urban hierarchy — big city → medium city → small town — skipping the countryside in between. That is hierarchical diffusion. Contagious would spread evenly to nearby places; relocation needs people to move; stimulus means the idea is changed while spreading.', hi: 'प्रवृत्ति नगरीय पदानुक्रम में नीचे की ओर कूदती है — बड़ा नगर → मध्यम नगर → छोटा कस्बा — बीच के ग्रामीण क्षेत्र को छोड़कर। यही पदानुक्रमिक विसरण है। संक्रामक निकट स्थानों में समान रूप से फैलता; पुनर्स्थापन में लोगों का जाना ज़रूरी; उद्दीपन में विचार फैलते समय बदल जाता है।' }
  });

  Q.push({
    id: 'g7-q3', unit: 'g7', topic: 'g7-t1', kind: 'pyq',
    q: { en: '“The Morphology of Landscape” (1925), which made the cultural landscape central to geography, was written by:', hi: '"The Morphology of Landscape" (1925), जिसने सांस्कृतिक भूदृश्य को भूगोल का केंद्र बनाया, किसने लिखी?' },
    options: [ { en: 'Richard Hartshorne', hi: 'रिचर्ड हार्टशोर्न' }, { en: 'Vidal de la Blache', hi: 'विडाल डी ला ब्लाश' }, { en: 'Friedrich Ratzel', hi: 'फ्रेडरिक रैट्ज़ेल' }, { en: 'Carl O. Sauer', hi: 'कार्ल ओ. सॉअर' } ],
    answer: 3,
    explain: { en: 'Carl Sauer (Berkeley School) wrote it: “culture is the agent, the natural area the medium, the cultural landscape the result.” Hartshorne wrote “The Nature of Geography” (1939), Vidal de la Blache led French possibilism (genre de vie), and Ratzel wrote “Anthropogeographie” and “Politische Geographie”.', hi: 'इसे कार्ल सॉअर (बर्कले संप्रदाय) ने लिखा: "संस्कृति कारक है, प्राकृतिक क्षेत्र माध्यम, सांस्कृतिक भूदृश्य परिणाम।" हार्टशोर्न ने "The Nature of Geography" (1939) लिखी, विडाल डी ला ब्लाश ने फ्रांसीसी संभववाद (जीवन-शैली) का नेतृत्व किया, और रैट्ज़ेल ने "Anthropogeographie" व "Politische Geographie" लिखीं।' }
  });

  Q.push({
    id: 'g7-q4', unit: 'g7', topic: 'g7-t2', kind: 'pyq',
    q: { en: 'Which one of the following is NOT one of the racial elements of India identified by B.S. Guha?', hi: 'निम्नलिखित में से कौन-सा बी.एस. गुहा द्वारा पहचाने गए भारत के प्रजातीय तत्वों में से नहीं है?' },
    options: [ { en: 'Dravidian', hi: 'द्रविड़' }, { en: 'Negrito', hi: 'नीग्रिटो' }, { en: 'Nordic', hi: 'नॉर्डिक' }, { en: 'Western Brachycephals', hi: 'पश्चिमी पृथुकपाली' } ],
    answer: 0,
    explain: { en: 'Guha’s six elements are Negrito, Proto-Australoid, Mongoloid, Mediterranean, Western Brachycephals and Nordic. “Dravidian” appears in H.H. Risley’s seven types — and today it is understood as a language family, not a race.', hi: 'गुहा के छह तत्व हैं नीग्रिटो, प्रोटो-ऑस्ट्रेलॉयड, मंगोलॉयड, भूमध्यसागरीय, पश्चिमी पृथुकपाली और नॉर्डिक। "द्रविड़" एच.एच. रिज़ले के सात प्रकारों में आता है — और आज इसे प्रजाति नहीं, भाषा परिवार माना जाता है।' }
  });

  Q.push({
    id: 'g7-q5', unit: 'g7', topic: 'g7-t2', kind: 'practice',
    q: { en: 'The “Migration Zone” theory of the origin and spread of human races is associated with:', hi: 'मानव प्रजातियों की उत्पत्ति और प्रसार का "प्रवास कटिबंध (Migration Zone)" सिद्धांत किससे संबंधित है?' },
    options: [ { en: 'Ellsworth Huntington', hi: 'एल्सवर्थ हंटिंगटन' }, { en: 'Griffith Taylor', hi: 'ग्रिफ़िथ टेलर' }, { en: 'Ellen Churchill Semple', hi: 'एलेन चर्चिल सेंपल' }, { en: 'B.S. Guha', hi: 'बी.एस. गुहा' } ],
    answer: 1,
    explain: { en: 'Griffith Taylor (“Environment, Race and Migration”, 1937) proposed that races evolved in Central Asia and spread in waves, pushing older groups to the margins. Huntington is known for climate and civilisation, Semple for environmental determinism, and Guha for classifying India’s racial elements.', hi: 'ग्रिफ़िथ टेलर ("Environment, Race and Migration", 1937) ने कहा कि प्रजातियाँ मध्य एशिया में विकसित होकर लहरों में फैलीं और पुराने समूह किनारों पर धकेले गए। हंटिंगटन जलवायु और सभ्यता, सेंपल पर्यावरणीय निश्चयवाद, और गुहा भारत के प्रजातीय तत्वों के वर्गीकरण के लिए जाने जाते हैं।' }
  });

  Q.push({
    id: 'g7-q6', unit: 'g7', topic: 'g7-t3', kind: 'pyq',
    q: { en: 'Match List-I (Language) with List-II (Language family):<br>List-I: A. Santhali  B. Bodo  C. Kannada  D. Marathi<br>List-II: i. Dravidian  ii. Indo-Aryan  iii. Austro-Asiatic  iv. Tibeto-Burman', hi: 'सूची-I (भाषा) को सूची-II (भाषा परिवार) से सुमेलित कीजिए:<br>सूची-I: A. संथाली  B. बोडो  C. कन्नड़  D. मराठी<br>सूची-II: i. द्रविड़  ii. भारतीय-आर्य  iii. आस्ट्रो-एशियाटिक  iv. तिब्बती-बर्मी' },
    options: [ 'A-iv, B-iii, C-i, D-ii', 'A-iii, B-iv, C-ii, D-i', 'A-i, B-iv, C-iii, D-ii', 'A-iii, B-iv, C-i, D-ii' ],
    answer: 3,
    explain: { en: 'Santhali = Austro-Asiatic (Munda branch), Bodo = Tibeto-Burman, Kannada = Dravidian, Marathi = Indo-Aryan. Option 1 swaps Santhali and Bodo — a common slip since both are tribal languages of eastern India; option 2 swaps Kannada and Marathi.', hi: 'संथाली = आस्ट्रो-एशियाटिक (मुंडा शाखा), बोडो = तिब्बती-बर्मी, कन्नड़ = द्रविड़, मराठी = भारतीय-आर्य। विकल्प 1 में संथाली और बोडो उलटे हैं — दोनों पूर्वी भारत की जनजातीय भाषाएँ होने से आम भूल; विकल्प 2 में कन्नड़ और मराठी उलटे हैं।' }
  });

  Q.push({
    id: 'g7-q7', unit: 'g7', topic: 'g7-t3', kind: 'practice',
    q: { en: 'Which one of the following is generally classified as an ethnic (rather than universalising) religion?', hi: 'निम्नलिखित में से किसे सामान्यतः नृजातीय (सार्वभौमिक के बजाय) धर्म के रूप में वर्गीकृत किया जाता है?' },
    options: [ { en: 'Christianity', hi: 'ईसाई धर्म' }, { en: 'Islam', hi: 'इस्लाम' }, { en: 'Buddhism', hi: 'बौद्ध धर्म' }, { en: 'Hinduism', hi: 'हिंदू धर्म' } ],
    answer: 3,
    explain: { en: 'Hinduism is linked closely with one cultural region (South Asia) and does not actively seek converts, so geographers call it an ethnic religion (like Judaism and Shinto). Christianity, Islam and Buddhism are universalising — they spread far beyond their hearths through missionary activity.', hi: 'हिंदू धर्म एक सांस्कृतिक प्रदेश (दक्षिण एशिया) से गहराई से जुड़ा है और सक्रिय रूप से धर्मांतरण नहीं करता, इसलिए भूगोलवेत्ता इसे नृजातीय धर्म कहते हैं (यहूदी और शिंतो की तरह)। ईसाई, इस्लाम और बौद्ध सार्वभौमिक हैं — प्रचार द्वारा अपने उद्गम से बहुत दूर तक फैले।' }
  });

  Q.push({
    id: 'g7-q8', unit: 'g7', topic: 'g7-t3', kind: 'pyq',
    q: { en: 'Arrange the following events relating to the Eighth Schedule in chronological order:<br>a. Inclusion of Santhali<br>b. Inclusion of Sindhi<br>c. Inclusion of Nepali<br>d. Constitution comes into force with 14 languages', hi: 'आठवीं अनुसूची से संबंधित निम्नलिखित घटनाओं को कालक्रम में व्यवस्थित कीजिए:<br>a. संथाली का समावेश<br>b. सिंधी का समावेश<br>c. नेपाली का समावेश<br>d. संविधान 14 भाषाओं के साथ लागू' },
    options: [ 'd, b, c, a', 'b, d, c, a', 'd, c, b, a', 'd, b, a, c' ],
    answer: 0,
    explain: { en: '1950 — 14 languages (d); 1967 — Sindhi (b); 1992 — Konkani, Manipuri, Nepali (c); 2003 — Bodo, Dogri, Maithili, Santhali (a). Trick “1-3-4”: one, three, then four languages added.', hi: '1950 — 14 भाषाएँ (d); 1967 — सिंधी (b); 1992 — कोंकणी, मणिपुरी, नेपाली (c); 2003 — बोडो, डोगरी, मैथिली, संथाली (a)। ट्रिक "1-3-4": पहले एक, फिर तीन, फिर चार भाषाएँ जुड़ीं।' }
  });

  Q.push({
    id: 'g7-q9', unit: 'g7', topic: 'g7-t4', kind: 'pyq',
    q: { en: 'Match List-I (Tribe) with List-II (Region):<br>List-I: A. Toda  B. Khasi  C. Tharu  D. Bhil<br>List-II: i. Meghalaya  ii. Nilgiri hills  iii. Terai of Uttarakhand–Uttar Pradesh  iv. Western-central India (MP, Rajasthan, Gujarat)', hi: 'सूची-I (जनजाति) को सूची-II (प्रदेश) से सुमेलित कीजिए:<br>सूची-I: A. टोडा  B. खासी  C. थारू  D. भील<br>सूची-II: i. मेघालय  ii. नीलगिरि पहाड़ियाँ  iii. उत्तराखंड–उत्तर प्रदेश का तराई  iv. पश्चिम-मध्य भारत (म.प्र., राजस्थान, गुजरात)' },
    options: [ 'A-i, B-ii, C-iii, D-iv', 'A-ii, B-i, C-iii, D-iv', 'A-ii, B-iii, C-i, D-iv', 'A-ii, B-i, C-iv, D-iii' ],
    answer: 1,
    explain: { en: 'Toda — Nilgiris (Tamil Nadu); Khasi — Meghalaya (matrilineal); Tharu — Terai; Bhil — MP, Rajasthan, Gujarat, Maharashtra. Option 1 swaps Toda and Khasi; option 4 swaps Tharu and Bhil.', hi: 'टोडा — नीलगिरि (तमिलनाडु); खासी — मेघालय (मातृवंशीय); थारू — तराई; भील — म.प्र., राजस्थान, गुजरात, महाराष्ट्र। विकल्प 1 में टोडा और खासी उलटे हैं; विकल्प 4 में थारू और भील उलटे हैं।' }
  });

  Q.push({
    id: 'g7-q10', unit: 'g7', topic: 'g7-t4', kind: 'pyq',
    q: { en: 'According to Census 2011, which is the largest Scheduled Tribe of India by population?', hi: 'जनगणना 2011 के अनुसार जनसंख्या की दृष्टि से भारत की सबसे बड़ी अनुसूचित जनजाति कौन-सी है?' },
    options: [ { en: 'Gond', hi: 'गोंड' }, { en: 'Santhal', hi: 'संथाल' }, { en: 'Bhil', hi: 'भील' }, { en: 'Munda', hi: 'मुंडा' } ],
    answer: 2,
    explain: { en: 'In Census 2011 the Bhil were the largest tribe (about 1.7 crore), followed by the Gond (about 1.3 crore). Older books sometimes list Gond first, so read carefully. Santhal is third; Munda is much smaller.', hi: 'जनगणना 2011 में भील सबसे बड़ी जनजाति थी (लगभग 1.7 करोड़), उसके बाद गोंड (लगभग 1.3 करोड़)। पुरानी पुस्तकें कभी-कभी गोंड को पहले रखती हैं, इसलिए ध्यान से पढ़ें। संथाल तीसरे स्थान पर है; मुंडा बहुत छोटी है।' }
  });

  Q.push({
    id: 'g7-q11', unit: 'g7', topic: 'g7-t4', kind: 'practice',
    q: { en: 'Assertion (A): Punjab and Haryana have no notified Scheduled Tribes.<br>Reason (R): The Sixth Schedule of the Constitution applies to Punjab and Haryana.', hi: 'अभिकथन (A): पंजाब और हरियाणा में कोई अधिसूचित अनुसूचित जनजाति नहीं है।<br>कारण (R): संविधान की छठी अनुसूची पंजाब और हरियाणा पर लागू होती है।' },
    options: AR,
    answer: 2,
    explain: { en: 'A is true (also Delhi, Chandigarh and Puducherry have no notified STs). R is false: the Sixth Schedule applies only to tribal areas of Assam, Meghalaya, Tripura and Mizoram (“AMTM”).', hi: 'A सही है (दिल्ली, चंडीगढ़ और पुडुचेरी में भी कोई अधिसूचित ST नहीं)। R गलत है: छठी अनुसूची केवल असम, मेघालय, त्रिपुरा और मिज़ोरम ("AMTM") के जनजातीय क्षेत्रों पर लागू होती है।' }
  });

  Q.push({
    id: 'g7-q12', unit: 'g7', topic: 'g7-t4', kind: 'pyq',
    q: { en: 'Which one of the following pairs (Tribe — Region) is NOT correctly matched?', hi: 'निम्नलिखित में से कौन-सा युग्म (जनजाति — प्रदेश) सही सुमेलित नहीं है?' },
    options: [ { en: 'Jarawa — Andaman Islands', hi: 'जारवा — अंडमान द्वीप' }, { en: 'Chenchu — Nallamala hills', hi: 'चेंचू — नल्लामला पहाड़ियाँ' }, { en: 'Gaddi — Himachal Pradesh', hi: 'गद्दी — हिमाचल प्रदेश' }, { en: 'Lepcha — Nilgiri hills', hi: 'लेप्चा — नीलगिरि पहाड़ियाँ' } ],
    answer: 3,
    explain: { en: 'The Lepchas are the original inhabitants of Sikkim (and Darjeeling hills), not the Nilgiris — the Nilgiri tribes are Toda, Kota, Kurumba, Irula. The other three pairs are correct.', hi: 'लेप्चा सिक्किम (और दार्जिलिंग पहाड़ियों) के मूल निवासी हैं, नीलगिरि के नहीं — नीलगिरि की जनजातियाँ टोडा, कोटा, कुरुम्बा, इरुला हैं। बाकी तीनों युग्म सही हैं।' }
  });

  Q.push({
    id: 'g7-q13', unit: 'g7', topic: 'g7-t5', kind: 'pyq',
    q: { en: '“Who rules East Europe commands the Heartland; who rules the Heartland commands the World-Island; who rules the World-Island commands the World.” This was said by:', hi: '"जो पूर्वी यूरोप पर शासन करता है वह हृदय-स्थल पर अधिकार करता है; जो हृदय-स्थल पर शासन करता है वह विश्व-द्वीप पर अधिकार करता है; जो विश्व-द्वीप पर शासन करता है वह विश्व पर अधिकार करता है।" यह किसने कहा?' },
    options: [ { en: 'N.J. Spykman', hi: 'एन.जे. स्पाइकमैन' }, { en: 'H.J. Mackinder', hi: 'एच.जे. मैकिंडर' }, { en: 'A.T. Mahan', hi: 'ए.टी. महान' }, { en: 'Karl Haushofer', hi: 'कार्ल हौसहोफ़र' } ],
    answer: 1,
    explain: { en: 'Mackinder wrote this in “Democratic Ideals and Reality” (1919). Spykman’s dictum is about the Rimland (“Who controls the Rimland rules Eurasia…”), Mahan argued for sea power, and Haushofer developed German Geopolitik using Mackinder’s ideas.', hi: 'मैकिंडर ने यह "Democratic Ideals and Reality" (1919) में लिखा। स्पाइकमैन का कथन रिमलैंड के बारे में है ("जो रिमलैंड पर नियंत्रण करता है वह यूरेशिया पर शासन…"), महान ने समुद्री शक्ति का पक्ष लिया, और हौसहोफ़र ने मैकिंडर के विचारों से जर्मन Geopolitik विकसित की।' }
  });

  Q.push({
    id: 'g7-q14', unit: 'g7', topic: 'g7-t5', kind: 'pyq',
    q: { en: 'Arrange the following geopolitical ideas in chronological order:<br>a. Rimland theory (Spykman)<br>b. Air power theory (Seversky)<br>c. Pivot Area (Mackinder)<br>d. Sea power theory (Mahan)', hi: 'निम्नलिखित भू-राजनीतिक विचारों को कालक्रम में व्यवस्थित कीजिए:<br>a. रिमलैंड सिद्धांत (स्पाइकमैन)<br>b. वायु शक्ति सिद्धांत (सेवरस्की)<br>c. धुरी क्षेत्र (मैकिंडर)<br>d. समुद्री शक्ति सिद्धांत (महान)' },
    options: [ 'd, c, a, b', 'c, d, a, b', 'd, a, c, b', 'd, c, b, a' ],
    answer: 0,
    explain: { en: 'Mahan 1890 (d) → Mackinder 1904 (c) → Spykman 1942–44 (a) → Seversky 1950 (b). Think Sea → Land → Rim → Air. Option 2 puts Mackinder before Mahan; option 4 puts air power before Rimland.', hi: 'महान 1890 (d) → मैकिंडर 1904 (c) → स्पाइकमैन 1942–44 (a) → सेवरस्की 1950 (b)। सोचें समुद्र → स्थल → किनारा → वायु। विकल्प 2 मैकिंडर को महान से पहले रखता है; विकल्प 4 वायु शक्ति को रिमलैंड से पहले।' }
  });

  Q.push({
    id: 'g7-q15', unit: 'g7', topic: 'g7-t5', kind: 'pyq',
    q: { en: 'Match List-I (Thinker) with List-II (Contribution):<br>List-I: A. F. Ratzel  B. R. Kjellén  C. N.J. Spykman  D. A.T. Mahan<br>List-II: i. Rimland  ii. Sea power  iii. Coined the term “geopolitics”  iv. Organic theory of state / Lebensraum', hi: 'सूची-I (विचारक) को सूची-II (योगदान) से सुमेलित कीजिए:<br>सूची-I: A. एफ़. रैट्ज़ेल  B. आर. केलेन  C. एन.जे. स्पाइकमैन  D. ए.टी. महान<br>सूची-II: i. रिमलैंड  ii. समुद्री शक्ति  iii. "भू-राजनीति" शब्द दिया  iv. राज्य का जैविक सिद्धांत / लेबेन्सराउम' },
    options: [ 'A-iii, B-iv, C-i, D-ii', 'A-iv, B-iii, C-ii, D-i', 'A-iv, B-i, C-iii, D-ii', 'A-iv, B-iii, C-i, D-ii' ],
    answer: 3,
    explain: { en: 'Ratzel — organic state and Lebensraum; Kjellén — coined “geopolitics”; Spykman — Rimland; Mahan — sea power. Option 1 swaps Ratzel and Kjellén (both from the German/Nordic organic school, hence the confusion); option 2 swaps Spykman and Mahan.', hi: 'रैट्ज़ेल — जैविक राज्य और लेबेन्सराउम; केलेन — "भू-राजनीति" शब्द; स्पाइकमैन — रिमलैंड; महान — समुद्री शक्ति। विकल्प 1 में रैट्ज़ेल और केलेन उलटे हैं (दोनों जैविक संप्रदाय से, इसलिए भ्रम); विकल्प 2 में स्पाइकमैन और महान उलटे हैं।' }
  });

  Q.push({
    id: 'g7-q16', unit: 'g7', topic: 'g7-t5', kind: 'pyq',
    q: { en: 'Assertion (A): Spykman considered the Rimland more important than Mackinder’s Heartland for world power.<br>Reason (R): The Rimland holds most of Eurasia’s population and resources and can use both land and sea power.', hi: 'अभिकथन (A): स्पाइकमैन ने विश्व शक्ति के लिए रिमलैंड को मैकिंडर के हृदय-स्थल से अधिक महत्वपूर्ण माना।<br>कारण (R): रिमलैंड में यूरेशिया की अधिकांश जनसंख्या और संसाधन हैं और यह स्थल व समुद्री दोनों शक्तियों का उपयोग कर सकता है।' },
    options: AR,
    answer: 0,
    explain: { en: 'Both are true and R is exactly Spykman’s argument: the rim (Western Europe, Middle East, South and East Asia) is populous, resource-rich and “amphibious” — so whoever controls it rules Eurasia.', hi: 'दोनों सही हैं और R ही स्पाइकमैन का तर्क है: किनारा (पश्चिमी यूरोप, मध्य-पूर्व, दक्षिण और पूर्वी एशिया) घनी आबादी वाला, संसाधन-समृद्ध और "उभयचर" है — इसलिए जो इस पर नियंत्रण करता है वह यूरेशिया पर शासन करता है।' }
  });

  Q.push({
    id: 'g7-q17', unit: 'g7', topic: 'g7-t6', kind: 'pyq',
    q: { en: 'Match List-I (Boundary type) with List-II (Example/description):<br>List-I: A. Antecedent  B. Subsequent  C. Superimposed  D. Relict<br>List-II: i. Great Wall of China  ii. Colonial boundaries of Africa  iii. USA–Canada boundary along the 49th parallel (west)  iv. Drawn after settlement, following cultural divides', hi: 'सूची-I (सीमा प्रकार) को सूची-II (उदाहरण/विवरण) से सुमेलित कीजिए:<br>सूची-I: A. पूर्ववर्ती  B. अनुवर्ती  C. अध्यारोपित  D. अवशेष<br>सूची-II: i. चीन की महान दीवार  ii. अफ्रीका की औपनिवेशिक सीमाएँ  iii. 49वें अक्षांश के साथ अमेरिका–कनाडा सीमा (पश्चिम)  iv. बसावट के बाद, सांस्कृतिक विभाजनों के अनुसार खींची गई' },
    options: [ 'A-iv, B-iii, C-ii, D-i', 'A-iii, B-iv, C-ii, D-i', 'A-iii, B-ii, C-iv, D-i', 'A-i, B-iv, C-ii, D-iii' ],
    answer: 1,
    explain: { en: 'Antecedent = drawn before settlement (49th parallel west); Subsequent = after settlement along cultural lines; Superimposed = forced by colonial powers (Africa); Relict = no longer works but visible (Great Wall). Option 1 swaps antecedent and subsequent; option 3 swaps subsequent and superimposed.', hi: 'पूर्ववर्ती = बसावट से पहले (49वाँ अक्षांश, पश्चिम); अनुवर्ती = बसावट के बाद सांस्कृतिक रेखाओं पर; अध्यारोपित = औपनिवेशिक शक्तियों द्वारा थोपी गई (अफ्रीका); अवशेष = अब कार्यशील नहीं पर दिखती (महान दीवार)। विकल्प 1 में पूर्ववर्ती और अनुवर्ती उलटे हैं; विकल्प 3 में अनुवर्ती और अध्यारोपित।' }
  });

  Q.push({
    id: 'g7-q18', unit: 'g7', topic: 'g7-t6', kind: 'pyq',
    q: { en: 'Which one of the following is NOT correctly matched?', hi: 'निम्नलिखित में से कौन-सा सही सुमेलित नहीं है?' },
    options: [ { en: 'Durand Line — 1893', hi: 'डूरंड रेखा — 1893' }, { en: 'Radcliffe Line — 1947', hi: 'रैडक्लिफ़ रेखा — 1947' }, { en: 'McMahon Line — separates India and China (Tibet) in the east', hi: 'मैकमोहन रेखा — पूर्व में भारत और चीन (तिब्बत) को अलग करती है' }, { en: 'McMahon Line — 1947', hi: 'मैकमोहन रेखा — 1947' } ],
    answer: 3,
    explain: { en: 'The McMahon Line was drawn at the Simla Convention of 1914, not 1947. Durand Line (1893) and Radcliffe Line (1947) are correctly dated, and the McMahon Line does separate India (Arunachal Pradesh) from Tibet/China. Trick: D-M-R alphabetical = 1893, 1914, 1947.', hi: 'मैकमोहन रेखा 1914 के शिमला सम्मेलन में खींची गई थी, 1947 में नहीं। डूरंड रेखा (1893) और रैडक्लिफ़ रेखा (1947) के वर्ष सही हैं, और मैकमोहन रेखा भारत (अरुणाचल प्रदेश) को तिब्बत/चीन से अलग करती है। ट्रिक: D-M-R वर्णक्रम = 1893, 1914, 1947।' }
  });

  Q.push({
    id: 'g7-q19', unit: 'g7', topic: 'g7-t6', kind: 'practice',
    q: { en: 'Under UNCLOS (1982), the Exclusive Economic Zone of a coastal state extends up to:', hi: 'UNCLOS (1982) के अंतर्गत किसी तटीय राज्य का अनन्य आर्थिक क्षेत्र (EEZ) कितनी दूरी तक होता है?' },
    options: [ { en: '12 nautical miles', hi: '12 समुद्री मील' }, { en: '200 nautical miles', hi: '200 समुद्री मील' }, { en: '24 nautical miles', hi: '24 समुद्री मील' }, { en: '350 nautical miles', hi: '350 समुद्री मील' } ],
    answer: 1,
    explain: { en: 'EEZ = 200 nautical miles from the baseline. 12 nm is the territorial sea, 24 nm the contiguous zone, and 350 nm is the maximum possible outer limit of an extended continental shelf — not the EEZ.', hi: 'EEZ = आधार रेखा से 200 समुद्री मील। 12 समुद्री मील प्रादेशिक समुद्र है, 24 संलग्न क्षेत्र, और 350 विस्तारित महाद्वीपीय मग्नतट की अधिकतम संभव बाहरी सीमा है — EEZ नहीं।' }
  });

  Q.push({
    id: 'g7-q20', unit: 'g7', topic: 'g7-t7', kind: 'practice',
    q: { en: '“Gerrymandering” refers to:', hi: '"गेरीमैंडरिंग (Gerrymandering)" से क्या तात्पर्य है?' },
    options: [ { en: 'Drawing electoral constituency boundaries deliberately to favour a particular party', hi: 'किसी विशेष दल को लाभ पहुँचाने के लिए जानबूझकर निर्वाचन क्षेत्र की सीमाएँ खींचना' }, { en: 'Constituencies having very unequal populations', hi: 'बहुत असमान जनसंख्या वाले निर्वाचन क्षेत्र' }, { en: 'Voters supporting candidates from their home area', hi: 'मतदाताओं का अपने गृह क्षेत्र के उम्मीदवारों का समर्थन करना' }, { en: 'Redrawing international boundaries after a war', hi: 'युद्ध के बाद अंतरराष्ट्रीय सीमाएँ पुनः खींचना' } ],
    answer: 0,
    explain: { en: 'Gerrymandering (after Elbridge Gerry, 1812) is manipulating constituency shapes for party gain, e.g., by cracking or packing opposition voters. Unequal populations = malapportionment; home-area voting = friends-and-neighbours effect; international boundary changes are a different topic.', hi: 'गेरीमैंडरिंग (एल्ब्रिज गेरी, 1812 के नाम पर) दलीय लाभ हेतु निर्वाचन क्षेत्रों के आकार में हेरफेर है, जैसे विरोधी मतदाताओं की क्रैकिंग या पैकिंग। असमान जनसंख्या = असमान प्रतिनिधित्व (Malapportionment); गृह क्षेत्र मतदान = मित्र-और-पड़ोसी प्रभाव; अंतरराष्ट्रीय सीमा परिवर्तन अलग विषय है।' }
  });

  Q.push({
    id: 'g7-q21', unit: 'g7', topic: 'g7-t7', kind: 'pyq',
    q: { en: 'Assertion (A): Since 2010, the Human Development Index is calculated as the geometric mean of its three dimension indices.<br>Reason (R): In a geometric mean, a low score in one dimension can be fully compensated by a high score in another.', hi: 'अभिकथन (A): 2010 से मानव विकास सूचकांक उसके तीन आयाम सूचकांकों के गुणोत्तर माध्य के रूप में निकाला जाता है।<br>कारण (R): गुणोत्तर माध्य में एक आयाम का कम अंक दूसरे आयाम के ऊँचे अंक से पूरी तरह पूरा हो जाता है।' },
    options: AR,
    answer: 2,
    explain: { en: 'A is true. R is false — it describes the arithmetic mean. UNDP switched to the geometric mean precisely because it does NOT allow full substitution: poor health cannot be hidden by high income.', hi: 'A सही है। R गलत है — यह समांतर माध्य का वर्णन है। UNDP ने गुणोत्तर माध्य इसीलिए अपनाया क्योंकि यह पूर्ण प्रतिस्थापन नहीं होने देता: खराब स्वास्थ्य को ऊँची आय से छिपाया नहीं जा सकता।' }
  });

  Q.push({
    id: 'g7-q22', unit: 'g7', topic: 'g7-t7', kind: 'pyq',
    q: { en: 'Which one of the following is NOT an indicator used in the Human Development Index (HDI)?', hi: 'निम्नलिखित में से कौन-सा मानव विकास सूचकांक (HDI) में प्रयुक्त संकेतक नहीं है?' },
    options: [ { en: 'Life expectancy at birth', hi: 'जन्म के समय जीवन प्रत्याशा' }, { en: 'Mean years of schooling', hi: 'स्कूली शिक्षा के औसत वर्ष' }, { en: 'Infant mortality rate', hi: 'शिशु मृत्यु दर' }, { en: 'GNI per capita (PPP $)', hi: 'प्रति व्यक्ति GNI (PPP $)' } ],
    answer: 2,
    explain: { en: 'Infant mortality is a component of Morris’ PQLI (1979), not of HDI. HDI uses life expectancy at birth (health), mean and expected years of schooling (education), and GNI per capita in PPP dollars (income).', hi: 'शिशु मृत्यु दर मॉरिस के PQLI (1979) का घटक है, HDI का नहीं। HDI में जन्म के समय जीवन प्रत्याशा (स्वास्थ्य), स्कूली शिक्षा के औसत और अपेक्षित वर्ष (शिक्षा), और PPP डॉलर में प्रति व्यक्ति GNI (आय) प्रयुक्त होते हैं।' }
  });
})();
