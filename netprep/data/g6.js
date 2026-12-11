window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'g6',
  paper: 2,
  code: 'Unit VI',
  title: { en: 'Geography of Economic Activities and Regional Development', hi: 'आर्थिक क्रियाओं का भूगोल एवं प्रादेशिक विकास' },
  tier: 2,
  weight: { en: '~8–10 questions (theory–author–year heavy)', hi: '~8–10 प्रश्न (सिद्धांत–लेखक–वर्ष पर अधिक)' },
  hours: 5,
  overview: {
    en: 'This unit explains where economic activities locate and why — agricultural location (Von Thünen), agricultural regions (Whittlesey), industrial location (Weber, Hoover, Lösch, Smith) — and how regions grow unequally (Perroux, Boudeville, Myrdal, Hirschman, Friedmann, Rostow). It ends with regional planning in India (Five Year Plans, NITI Aayog, multi-level planning), economic sectors and transport models. NTA asks author–theory–year matches, chronology of plans, and statement/assertion questions on Weber and growth poles.',
    hi: 'यह इकाई बताती है कि आर्थिक क्रियाएँ कहाँ और क्यों स्थित होती हैं — कृषि अवस्थिति (वॉन थ्यूनेन), कृषि प्रदेश (व्हिटलसी), औद्योगिक अवस्थिति (वेबर, हूवर, लॉश, स्मिथ) — और प्रदेश असमान रूप से कैसे बढ़ते हैं (पेरू, बूडविल, मिर्डल, हर्शमैन, फ्रीडमैन, रोस्टो)। अंत में भारत में प्रादेशिक नियोजन (पंचवर्षीय योजनाएँ, नीति आयोग, बहुस्तरीय नियोजन), आर्थिक क्षेत्रक और परिवहन मॉडल। NTA लेखक–सिद्धांत–वर्ष सुमेलन, योजनाओं का कालक्रम, तथा वेबर और विकास ध्रुव पर कथन/अभिकथन प्रश्न पूछता है।'
  },
  sources: [
    'Majid Husain — Systematic Agricultural Geography',
    'Truman A. Hartshorne & John W. Alexander — Economic Geography',
    'Peter Haggett — Locational Analysis in Human Geography',
    'D.M. Smith — Industrial Location: An Economic Geographical Analysis',
    'R.P. Misra (ed.) — Regional Planning: Concepts, Techniques, Policies and Case Studies',
    'Goh Cheng Leong & Gillian C. Morgan — Human and Economic Geography',
    'NCERT XII — Fundamentals of Human Geography'
  ],
  topics: []
});

(function () {
  var T = window.NETDATA.units.find(function (u) { return u.id === 'g6'; }).topics;

  T.push({
    id: 'g6-t1',
    title: { en: 'Agricultural Location Theory: Von Thünen', hi: 'कृषि अवस्थिति सिद्धांत: वॉन थ्यूनेन' },
    concept: {
      en: '<p><b>J.H. von Thünen</b>, a German landowner, published <b>“The Isolated State” (Der isolierte Staat) in 1826</b>. He asked: why do different crops grow at different distances from a market town? His answer: <b>economic (location) rent</b> falls as distance and transport cost rise.</p><p><b>Assumptions:</b> one isolated state with a single central city (the only market); a flat, uniform plain (isotropic surface) with same soil and climate; transport only by horse-cart, cost proportional to distance; farmers try to maximise profit.</p><p><b>Location rent formula:</b> <b>R = Y(p − c) − Y·f·d</b> (Y = yield per unit area, p = market price, c = production cost, f = freight rate per unit distance, d = distance to market).</p><p><b>The rings (from the city outward):</b><br>1. Free cash cropping — market gardening (vegetables) and dairying (milk): perishable, heavy, needs fresh delivery.<br>2. Forestry — firewood and timber: bulky, heavy, needed daily in the city.<br>3. Crop alternation — intensive arable (grain with root crops, no fallow).<br>4. Improved/convertible husbandry — grain with pasture rotation.<br>5. Three-field system — grain, pasture, fallow.<br>6. Stock raising / ranching — animals can walk to market.<br>Beyond: wilderness.</p><p><b>Modification:</b> a navigable river (cheaper transport) stretches the rings along it; a second smaller city creates its own small ring system.</p><p><b>Relevance:</b> the same intensity-falls-with-distance idea appears around modern cities (vegetable and dairy belts near Delhi, Kolkata) and in urban bid-rent theory (Alonso, 1964).</p>',
      hi: '<p>जर्मन ज़मींदार <b>जे.एच. वॉन थ्यूनेन</b> ने <b>1826 में "द आइसोलेटेड स्टेट" (Der isolierte Staat)</b> प्रकाशित किया। उनका प्रश्न था: बाज़ार नगर से अलग-अलग दूरी पर अलग फसलें क्यों उगती हैं? उत्तर: दूरी और परिवहन लागत बढ़ने के साथ <b>आर्थिक (अवस्थिति) लगान</b> घटता है।</p><p><b>मान्यताएँ:</b> एक पृथक राज्य जिसमें एक ही केंद्रीय नगर (एकमात्र बाज़ार); समतल, एकसमान मैदान (समदैशिक सतह) जिसमें समान मिट्टी और जलवायु; परिवहन केवल घोड़ा-गाड़ी से, लागत दूरी के समानुपाती; किसान लाभ अधिकतम करना चाहते हैं।</p><p><b>अवस्थिति लगान सूत्र:</b> <b>R = Y(p − c) − Y·f·d</b> (Y = प्रति इकाई क्षेत्र उपज, p = बाज़ार मूल्य, c = उत्पादन लागत, f = प्रति इकाई दूरी भाड़ा दर, d = बाज़ार से दूरी)।</p><p><b>वलय (नगर से बाहर की ओर):</b><br>1. मुक्त नकदी खेती — सब्ज़ी उत्पादन और डेयरी (दूध): जल्दी खराब होने वाले, भारी, ताज़ा पहुँचाना ज़रूरी।<br>2. वानिकी — जलाऊ लकड़ी और इमारती लकड़ी: भारी, भारी-भरकम, नगर में रोज़ चाहिए।<br>3. फसल-चक्र — गहन कृषि (अनाज और कंद फसलें, परती नहीं)।<br>4. उन्नत/परिवर्तनीय कृषि — अनाज और चरागाह का चक्र।<br>5. त्रि-क्षेत्र प्रणाली — अनाज, चरागाह, परती।<br>6. पशुपालन / रैंचिंग — पशु स्वयं चलकर बाज़ार पहुँच सकते हैं।<br>उसके बाद: बंजर/वन्य भूमि।</p><p><b>संशोधन:</b> नौगम्य नदी (सस्ता परिवहन) वलयों को अपने साथ खींचकर लंबा कर देती है; एक दूसरा छोटा नगर अपना छोटा वलय तंत्र बनाता है।</p><p><b>प्रासंगिकता:</b> दूरी के साथ गहनता घटने का यही विचार आधुनिक नगरों के आसपास (दिल्ली, कोलकाता के पास सब्ज़ी और डेयरी पेटियाँ) और नगरीय बोली-किराया सिद्धांत (अलोंसो, 1964) में दिखता है।</p>'
    },
    keyPoints: [
      { en: 'Von Thünen: “The Isolated State”, 1826.', hi: 'वॉन थ्यूनेन: "द आइसोलेटेड स्टेट", 1826।' },
      { en: 'Key variable: distance from market → transport cost → location (economic) rent.', hi: 'मुख्य चर: बाज़ार से दूरी → परिवहन लागत → अवस्थिति (आर्थिक) लगान।' },
      { en: 'Innermost ring: market gardening and dairying.', hi: 'सबसे भीतरी वलय: सब्ज़ी उत्पादन और डेयरी।' },
      { en: 'Second ring: forestry (because wood was heavy and used daily for fuel/building).', hi: 'दूसरा वलय: वानिकी (क्योंकि लकड़ी भारी थी और ईंधन/निर्माण में रोज़ लगती थी)।' },
      { en: 'Outermost farmed ring: livestock ranching.', hi: 'सबसे बाहरी कृषि वलय: पशुपालन (रैंचिंग)।' },
      { en: 'A navigable river distorts the rings into elongated belts.', hi: 'नौगम्य नदी वलयों को लंबी पट्टियों में बदल देती है।' },
      { en: 'Rent formula: R = Y(p − c) − Yfd.', hi: 'लगान सूत्र: R = Y(p − c) − Yfd।' }
    ],
    example: {
      en: 'Around Delhi, villages close to the city grow vegetables and keep dairy animals for daily supply, while farther areas of Haryana grow wheat and mustard — a modern echo of Von Thünen’s rings.',
      hi: 'दिल्ली के आसपास, नगर के निकट के गाँव रोज़ की आपूर्ति के लिए सब्ज़ियाँ उगाते और दुधारू पशु पालते हैं, जबकि हरियाणा के दूर के क्षेत्र गेहूँ और सरसों उगाते हैं — वॉन थ्यूनेन के वलयों की आधुनिक झलक।'
    },
    table: {
      title: 'Von Thünen’s rings',
      head: ['Ring', 'Land use', 'Why here?'],
      rows: [
        ['1', 'Market gardening & dairying', 'Perishable, needs quick delivery'],
        ['2', 'Forestry', 'Heavy, bulky fuel and timber'],
        ['3', 'Crop alternation (intensive arable)', 'High yield grain + roots'],
        ['4', 'Improved husbandry (grain + pasture)', 'Less intensive'],
        ['5', 'Three-field system', 'Fallow included'],
        ['6', 'Stock raising (ranching)', 'Animals walk to market'],
        ['Beyond', 'Wilderness', 'No profit']
      ]
    },
    trick: {
      en: '“Milk, Wood, Bread, Meat” — Dairy (1), Forest (2), Grain rings (3–5), Ranching (6). Year: “18-26 — Thünen was eighteen and twenty-six.”',
      hi: '"दूध, लकड़ी, रोटी, मांस" — डेयरी (1), वन (2), अनाज वलय (3–5), पशुपालन (6)। वर्ष: "1826 — थ्यूनेन अठारह छब्बीस।"'
    },
    mindmap: {
      label: 'Von Thünen 1826',
      children: [
        { label: 'Assumptions', children: [ { label: 'Isolated state, one city' }, { label: 'Isotropic plain' }, { label: 'Horse-cart transport' } ] },
        { label: 'Rings', children: [ { label: 'Dairy & vegetables' }, { label: 'Forestry' }, { label: 'Grain systems' }, { label: 'Ranching' } ] },
        { label: 'Modifications', children: [ { label: 'Navigable river' }, { label: 'Second city' } ] }
      ]
    },
    asked: {
      en: 'Which land use occupies the second ring (forestry), year of the Isolated State, assertion–reason on rent and distance, and the effect of a navigable river.',
      hi: 'दूसरे वलय में कौन-सा भूमि उपयोग (वानिकी), Isolated State का वर्ष, लगान और दूरी पर अभिकथन–कारण, और नौगम्य नदी का प्रभाव।'
    },
    answer: {
      en: '<p><b>Intro:</b> Von Thünen (1826) — first formal model of agricultural land use.</p><p><b>1. Assumptions</b> of the isolated state.</p><p><b>2. Economic rent:</b> formula and rent-gradient graph (rent lines for different crops crossing each other).</p><p><b>3. The rings:</b> describe with reasons; draw concentric ring diagram and the modified diagram with a river and a second town.</p><p><b>4. Criticism:</b> unrealistic assumptions, horse-cart era, ignores government policy, technology, refrigeration.</p><p><b>5. Modern relevance:</b> milk sheds and vegetable belts around Indian cities; world-scale application (Europe as global city).</p><p><b>Conclusion:</b> Distance-decay of land-use intensity remains valid.</p>',
      hi: '<p><b>भूमिका:</b> वॉन थ्यूनेन (1826) — कृषि भूमि उपयोग का पहला औपचारिक मॉडल।</p><p><b>1. पृथक राज्य की मान्यताएँ।</b></p><p><b>2. आर्थिक लगान:</b> सूत्र और लगान-प्रवणता ग्राफ़ (विभिन्न फसलों की लगान रेखाएँ एक-दूसरे को काटती हुई)।</p><p><b>3. वलय:</b> कारणों सहित वर्णन; संकेंद्रीय वलय आरेख और नदी व दूसरे नगर सहित संशोधित आरेख बनाएँ।</p><p><b>4. आलोचना:</b> अवास्तविक मान्यताएँ, घोड़ा-गाड़ी का युग, सरकारी नीति, प्रौद्योगिकी, प्रशीतन की उपेक्षा।</p><p><b>5. आधुनिक प्रासंगिकता:</b> भारतीय नगरों के आसपास दुग्ध क्षेत्र और सब्ज़ी पेटियाँ; विश्व-स्तरीय अनुप्रयोग (यूरोप को वैश्विक नगर मानकर)।</p><p><b>निष्कर्ष:</b> भूमि उपयोग गहनता का दूरी-क्षय आज भी मान्य है।</p>'
    }
  });

  T.push({
    id: 'g6-t2',
    title: { en: 'Agricultural Regions (Whittlesey) & Crop Combination', hi: 'कृषि प्रदेश (व्हिटलसी) एवं शस्य संयोजन' },
    concept: {
      en: '<p><b>Derwent Whittlesey (1936)</b>, in “Major Agricultural Regions of the Earth”, divided world agriculture into <b>13 regions</b> using <b>5 criteria</b>:</p><ol><li>Crop and livestock combination</li><li>Intensity of land use</li><li>Processing and marketing of farm produce</li><li>Degree of mechanisation</li><li>Types and association of buildings and structures</li></ol><p><b>The 13 types:</b> nomadic herding; livestock ranching; shifting cultivation; rudimental sedentary tillage; intensive subsistence (rice dominant); intensive subsistence (without paddy); commercial plantation; Mediterranean agriculture; commercial grain farming; commercial livestock and crop farming (mixed farming); subsistence crop and livestock farming; commercial dairy farming; specialised horticulture.</p><p><b>Shifting cultivation names:</b> jhum (NE India), milpa (Central America, Mexico), ladang (Malaysia/Indonesia), roca (Brazil), conuco (Venezuela), masole (Congo basin), ray (Vietnam).</p><p><b>Crop combination analysis:</b> <b>J.C. Weaver (1954)</b> — least-squares (standard deviation) method for the American Middle West; refined by Doi (1959, Japan) and Rafiullah (1956, maximum positive deviation). <b>Kendall (1939)</b> — ranking coefficient for agricultural efficiency.</p>',
      hi: '<p><b>डरवेंट व्हिटलसी (1936)</b> ने "Major Agricultural Regions of the Earth" में विश्व कृषि को <b>5 मानदंडों</b> के आधार पर <b>13 प्रदेशों</b> में बाँटा:</p><ol><li>फसल और पशुधन संयोजन</li><li>भूमि उपयोग की गहनता</li><li>कृषि उपज का प्रसंस्करण और विपणन</li><li>यंत्रीकरण की मात्रा</li><li>भवनों और संरचनाओं के प्रकार व संगति</li></ol><p><b>13 प्रकार:</b> चलवासी पशुचारण; वाणिज्यिक पशुपालन (रैंचिंग); स्थानांतरी कृषि; आदिम स्थायी कृषि; गहन जीविका (चावल प्रधान); गहन जीविका (चावल रहित); वाणिज्यिक बागानी कृषि; भूमध्यसागरीय कृषि; वाणिज्यिक अनाज कृषि; वाणिज्यिक पशुधन और फसल कृषि (मिश्रित कृषि); जीविका फसल और पशुधन कृषि; वाणिज्यिक डेयरी कृषि; विशिष्ट बागवानी।</p><p><b>स्थानांतरी कृषि के नाम:</b> झूम (पूर्वोत्तर भारत), मिल्पा (मध्य अमेरिका, मेक्सिको), लदांग (मलेशिया/इंडोनेशिया), रोका (ब्राज़ील), कोनुको (वेनेज़ुएला), मसोले (कांगो बेसिन), रे (वियतनाम)।</p><p><b>शस्य संयोजन विश्लेषण:</b> <b>जे.सी. वीवर (1954)</b> — अमेरिकी मध्य-पश्चिम के लिए न्यूनतम वर्ग (मानक विचलन) विधि; डोई (1959, जापान) और रफ़ीउल्लाह (1956, अधिकतम धनात्मक विचलन) ने परिष्कृत किया। <b>केंडल (1939)</b> — कृषि दक्षता के लिए कोटि गुणांक।</p>'
    },
    keyPoints: [
      { en: 'Whittlesey 1936: 13 agricultural regions, 5 criteria.', hi: 'व्हिटलसी 1936: 13 कृषि प्रदेश, 5 मानदंड।' },
      { en: 'Climate/rainfall is NOT one of Whittlesey’s five criteria — they are all about the farming system itself.', hi: 'जलवायु/वर्षा व्हिटलसी के पाँच मानदंडों में नहीं है — सभी मानदंड स्वयं कृषि प्रणाली से जुड़े हैं।' },
      { en: 'Weaver (1954): crop combination regions of the Middle West, USA.', hi: 'वीवर (1954): अमेरिका के मध्य-पश्चिम के शस्य संयोजन प्रदेश।' },
      { en: 'Kendall (1939): ranking coefficient for agricultural efficiency.', hi: 'केंडल (1939): कृषि दक्षता हेतु कोटि गुणांक।' },
      { en: 'Shifting cultivation: jhum (India), milpa (Mexico), ladang (Malaysia), roca (Brazil).', hi: 'स्थानांतरी कृषि: झूम (भारत), मिल्पा (मेक्सिको), लदांग (मलेशिया), रोका (ब्राज़ील)।' },
      { en: 'Mediterranean agriculture is famous for citrus fruits, grapes (viticulture) and olives.', hi: 'भूमध्यसागरीय कृषि खट्टे फलों, अंगूर (द्राक्षा कृषि) और जैतून के लिए प्रसिद्ध है।' },
      { en: 'Commercial grain farming: Prairies, Pampas, Steppes, Downs — large mechanised wheat farms.', hi: 'वाणिज्यिक अनाज कृषि: प्रेयरी, पम्पास, स्टेपी, डाउन्स — बड़े यंत्रीकृत गेहूँ फ़ार्म।' }
    ],
    example: {
      en: 'The Ganga–Brahmaputra delta and coastal Kerala are intensive subsistence (rice-dominant) farming; tea estates of Assam are commercial plantation; jhum is practised in Mizoram and Nagaland.',
      hi: 'गंगा–ब्रह्मपुत्र डेल्टा और तटीय केरल गहन जीविका (चावल प्रधान) कृषि के क्षेत्र हैं; असम के चाय बागान वाणिज्यिक बागानी कृषि हैं; मिज़ोरम और नागालैंड में झूम होती है।'
    },
    table: {
      title: 'Agricultural geography — author, year, contribution',
      head: ['Author', 'Year', 'Contribution'],
      rows: [
        ['J.H. von Thünen', '1826', 'Isolated State — agricultural location rings'],
        ['D. Whittlesey', '1936', '13 world agricultural regions'],
        ['M.G. Kendall', '1939', 'Ranking coefficient (agricultural efficiency)'],
        ['J.C. Weaver', '1954', 'Crop combination — Middle West USA'],
        ['Rafiullah', '1956', 'Maximum positive deviation method'],
        ['K. Doi', '1959', 'Simplified crop combination (Japan)']
      ]
    },
    trick: {
      en: 'Whittlesey’s 5 criteria = “CIPMB”: Crops–livestock, Intensity, Processing–marketing, Mechanisation, Buildings. “13 regions in ’36” — 1+3 = 4, 3+6 = 9, just remember 13 & 36.',
      hi: 'व्हिटलसी के 5 मानदंड = "CIPMB": Crops–पशुधन, Intensity (गहनता), Processing–विपणन, Mechanisation (यंत्रीकरण), Buildings (भवन)। "’36 में 13 प्रदेश"।'
    },
    mindmap: {
      label: 'Agricultural regions',
      children: [
        { label: 'Whittlesey 1936', children: [ { label: '5 criteria' }, { label: '13 regions' } ] },
        { label: 'Crop combination', children: [ { label: 'Weaver 1954' }, { label: 'Doi 1959, Rafiullah 1956' } ] },
        { label: 'Shifting cultivation names', children: [ { label: 'Jhum, Milpa' }, { label: 'Ladang, Roca' } ] }
      ]
    },
    asked: {
      en: '“Which is NOT a criterion of Whittlesey”, number of regions, match shifting-cultivation names with countries, and author of crop-combination method.',
      hi: '"व्हिटलसी का कौन-सा मानदंड नहीं है", प्रदेशों की संख्या, स्थानांतरी कृषि के नामों का देशों से सुमेलन, और शस्य संयोजन विधि के लेखक।'
    },
    answer: {
      en: '<p><b>Intro:</b> Agricultural regionalisation groups areas with similar farming systems.</p><p><b>1. Whittlesey’s criteria</b> — explain all five.</p><p><b>2. The 13 regions</b> — group them as subsistence vs commercial; describe 4–5 major ones with location and features; draw a world map.</p><p><b>3. Evaluation:</b> strengths (comprehensive, functional) and limits (dated, static, ignores newer types).</p><p><b>4. Indian application:</b> crop combination regions (Weaver’s method).</p><p><b>Conclusion:</b> Still the base of world agricultural typology.</p>',
      hi: '<p><b>भूमिका:</b> कृषि प्रादेशीकरण समान कृषि प्रणालियों वाले क्षेत्रों को समूहित करता है।</p><p><b>1. व्हिटलसी के मानदंड</b> — पाँचों समझाएँ।</p><p><b>2. 13 प्रदेश</b> — जीविका बनाम वाणिज्यिक में समूहित करें; 4–5 प्रमुख का स्थिति और विशेषताओं सहित वर्णन; विश्व मानचित्र बनाएँ।</p><p><b>3. मूल्यांकन:</b> शक्तियाँ (व्यापक, कार्यात्मक) और सीमाएँ (पुराना, स्थिर, नए प्रकारों की उपेक्षा)।</p><p><b>4. भारतीय अनुप्रयोग:</b> शस्य संयोजन प्रदेश (वीवर की विधि)।</p><p><b>निष्कर्ष:</b> आज भी विश्व कृषि वर्गीकरण का आधार।</p>'
    }
  });

  T.push({
    id: 'g6-t3',
    title: { en: 'Industrial Location Theories: Weber, Hoover, Lösch, Smith', hi: 'औद्योगिक अवस्थिति सिद्धांत: वेबर, हूवर, लॉश, स्मिथ' },
    concept: {
      en: '<p><b>Alfred Weber (1909)</b>, “Über den Standort der Industrien” (English translation by C.J. Friedrich, 1929) — the <b>least-cost theory</b>. An industry locates where total cost is lowest. Three factors: <b>transport cost</b> (main), <b>labour cost</b>, and <b>agglomeration/deglomeration</b>.</p><ul><li><b>Ubiquitous materials</b> are found everywhere (water, air, clay); <b>localised materials</b> are found in a few places (coal, iron ore).</li><li><b>Pure materials</b> lose no weight in processing; <b>gross (weight-losing) materials</b> lose weight (sugarcane, iron ore, coal).</li><li><b>Material Index (MI)</b> = weight of localised materials ÷ weight of finished product. <b>MI &gt; 1 → locate near raw material</b>; <b>MI &lt; 1 → locate near market</b>; MI = 1 → free to locate anywhere along the route.</li><li><b>Locational triangle</b>: two raw material sources + one market; the least-transport-cost point lies inside.</li><li><b>Isodapanes</b> = lines joining points of equal total transport cost. The <b>critical isodapane</b> marks how far an industry can move away for cheaper labour — if labour savings exceed extra transport cost, it shifts.</li></ul><p><b>E.M. Hoover (1937, 1948 “The Location of Economic Activity”)</b>: refined transport costs — <b>terminal costs</b> (loading/unloading, fixed) + <b>line-haul costs</b> (rise with distance); freight rates <b>taper</b> with distance; <b>break-of-bulk points</b> (ports, where goods change mode) are attractive locations.</p><p><b>August Lösch (1940)</b>: <b>maximum profit / market-area approach</b> — demand varies over space (demand cone); industries choose locations commanding the largest market; hexagonal market areas.</p><p><b>D.M. Smith (1966, 1971)</b>: <b>spatial margins of profitability</b> — draw a space-cost curve and a space-revenue curve; where revenue is above cost, the firm can make profit; the margins are the limits of that area (idea first given by <b>Rawstron, 1958</b>).</p><p>Others: <b>W. Isard (1956)</b> “Location and Space-Economy” (substitution analysis); <b>Greenhut</b> (personal factors); <b>Allan Pred (1967)</b> behavioural matrix (information and ability of decision-makers).</p>',
      hi: '<p><b>अल्फ्रेड वेबर (1909)</b>, "Über den Standort der Industrien" (अंग्रेज़ी अनुवाद सी.जे. फ्रेडरिक, 1929) — <b>न्यूनतम लागत सिद्धांत</b>। उद्योग वहाँ स्थापित होता है जहाँ कुल लागत न्यूनतम हो। तीन कारक: <b>परिवहन लागत</b> (मुख्य), <b>श्रम लागत</b>, और <b>संकेंद्रण/विकेंद्रण (Agglomeration/Deglomeration)</b>।</p><ul><li><b>सर्वसुलभ (Ubiquitous) पदार्थ</b> हर जगह मिलते हैं (जल, वायु, मिट्टी); <b>स्थानीयकृत पदार्थ</b> कुछ ही स्थानों पर (कोयला, लौह अयस्क)।</li><li><b>शुद्ध पदार्थ</b> प्रसंस्करण में भार नहीं खोते; <b>सकल (भार-ह्रासी) पदार्थ</b> भार खोते हैं (गन्ना, लौह अयस्क, कोयला)।</li><li><b>पदार्थ सूचकांक (Material Index, MI)</b> = स्थानीयकृत पदार्थों का भार ÷ तैयार उत्पाद का भार। <b>MI &gt; 1 → कच्चे माल के निकट</b>; <b>MI &lt; 1 → बाज़ार के निकट</b>; MI = 1 → मार्ग पर कहीं भी।</li><li><b>अवस्थिति त्रिभुज</b>: दो कच्चे माल के स्रोत + एक बाज़ार; न्यूनतम परिवहन लागत बिंदु भीतर स्थित।</li><li><b>समपरिवहन-लागत रेखाएँ (Isodapanes)</b> = समान कुल परिवहन लागत वाले बिंदुओं को मिलाने वाली रेखाएँ। <b>क्रांतिक समपरिवहन-लागत रेखा (Critical isodapane)</b> बताती है कि सस्ते श्रम के लिए उद्योग कितनी दूर जा सकता है — यदि श्रम में बचत अतिरिक्त परिवहन लागत से अधिक हो तो उद्योग खिसक जाता है।</li></ul><p><b>ई.एम. हूवर (1937, 1948 "The Location of Economic Activity")</b>: परिवहन लागत को परिष्कृत किया — <b>अंतस्थ लागत (Terminal costs)</b> (लदान/उतराई, स्थिर) + <b>मार्ग लागत (Line-haul costs)</b> (दूरी के साथ बढ़ती); भाड़ा दरें दूरी के साथ <b>घटती (taper)</b> हैं; <b>माल-विभंजन बिंदु (Break-of-bulk points)</b> (बंदरगाह, जहाँ परिवहन साधन बदलता है) आकर्षक स्थल हैं।</p><p><b>ऑगस्ट लॉश (1940)</b>: <b>अधिकतम लाभ / बाज़ार-क्षेत्र दृष्टिकोण</b> — माँग स्थान के साथ बदलती है (माँग शंकु); उद्योग सबसे बड़े बाज़ार वाला स्थान चुनते हैं; षट्भुजाकार बाज़ार क्षेत्र।</p><p><b>डी.एम. स्मिथ (1966, 1971)</b>: <b>लाभप्रदता की स्थानिक सीमाएँ (Spatial margins of profitability)</b> — स्थान-लागत वक्र और स्थान-आय वक्र बनाइए; जहाँ आय लागत से ऊपर है वहाँ लाभ संभव है; सीमाएँ उस क्षेत्र की हद हैं (विचार पहले <b>रॉस्ट्रॉन, 1958</b> ने दिया)।</p><p>अन्य: <b>डब्ल्यू. आइसार्ड (1956)</b> "Location and Space-Economy" (प्रतिस्थापन विश्लेषण); <b>ग्रीनहट</b> (व्यक्तिगत कारक); <b>एलन प्रेड (1967)</b> व्यवहारपरक आव्यूह (निर्णयकर्ताओं की सूचना और क्षमता)।</p>'
    },
    keyPoints: [
      { en: 'Weber 1909 — least-cost theory; English translation 1929 (Friedrich).', hi: 'वेबर 1909 — न्यूनतम लागत सिद्धांत; अंग्रेज़ी अनुवाद 1929 (फ्रेडरिक)।' },
      { en: 'Material Index > 1 → raw-material-oriented (e.g., iron & steel, sugar).', hi: 'पदार्थ सूचकांक > 1 → कच्चा माल उन्मुख (जैसे लोहा-इस्पात, चीनी)।' },
      { en: 'Material Index < 1 → market-oriented (ubiquitous materials added, e.g., soft drinks, bakery).', hi: 'पदार्थ सूचकांक < 1 → बाज़ार उन्मुख (सर्वसुलभ पदार्थ जुड़ते हैं, जैसे शीतल पेय, बेकरी)।' },
      { en: 'Isodapane = line of equal total transport cost; critical isodapane decides labour-based shift.', hi: 'समपरिवहन-लागत रेखा = समान कुल परिवहन लागत की रेखा; क्रांतिक रेखा श्रम-आधारित खिसकाव तय करती है।' },
      { en: 'Hoover: terminal + line-haul costs; tapering freight rates; break-of-bulk points.', hi: 'हूवर: अंतस्थ + मार्ग लागत; घटती भाड़ा दरें; माल-विभंजन बिंदु।' },
      { en: 'Lösch: maximum profit / market area, not least cost.', hi: 'लॉश: अधिकतम लाभ / बाज़ार क्षेत्र, न्यूनतम लागत नहीं।' },
      { en: 'D.M. Smith: spatial margins of profitability (space-cost vs space-revenue curves).', hi: 'डी.एम. स्मिथ: लाभप्रदता की स्थानिक सीमाएँ (स्थान-लागत बनाम स्थान-आय वक्र)।' },
      { en: 'Pred (1967): behavioural matrix.', hi: 'प्रेड (1967): व्यवहारपरक आव्यूह।' }
    ],
    example: {
      en: 'Sugar mills in India are located in cane-growing areas (UP, Maharashtra) because cane loses much weight and dries quickly — MI > 1. Soft-drink bottling plants stay near cities because they add water (a ubiquity) — MI < 1. Visakhapatnam steel plant at a port shows Hoover’s break-of-bulk advantage.',
      hi: 'भारत में चीनी मिलें गन्ना उत्पादक क्षेत्रों (उ.प्र., महाराष्ट्र) में हैं क्योंकि गन्ना बहुत भार खोता है और जल्दी सूखता है — MI > 1। शीतल पेय बॉटलिंग संयंत्र नगरों के पास हैं क्योंकि उनमें पानी (सर्वसुलभ) जुड़ता है — MI < 1। बंदरगाह पर स्थित विशाखापत्तनम इस्पात संयंत्र हूवर के माल-विभंजन लाभ को दिखाता है।'
    },
    table: {
      title: 'Industrial location theories',
      head: ['Theorist', 'Year', 'Approach', 'Key tool'],
      rows: [
        ['Alfred Weber', '1909', 'Least cost', 'Locational triangle, material index, isodapanes'],
        ['E.M. Hoover', '1937 / 1948', 'Transport cost structure', 'Terminal & line-haul costs, break-of-bulk'],
        ['August Lösch', '1940', 'Maximum profit / market area', 'Demand cone, hexagons'],
        ['W. Isard', '1956', 'Substitution analysis', 'Location and Space-Economy'],
        ['M.L. Greenhut', '1956', 'Profit + personal factors', 'Plant location in theory and practice'],
        ['E.M. Rawstron', '1958', 'Spatial margins', 'Margins of profitability'],
        ['D.M. Smith', '1966 / 1971', 'Area of profitability', 'Space-cost & space-revenue curves'],
        ['A. Pred', '1967', 'Behavioural', 'Behavioural matrix']
      ]
    },
    trick: {
      en: '“Weber Was Cheap (least cost), Lösch Loved Profit (max profit), Smith Set Margins.” MI: “More than one, go to the mine; less than one, go to the market.”',
      hi: '"वेबर = सस्ता (न्यूनतम लागत), लॉश = लाभ (अधिकतम लाभ), स्मिथ = सीमाएँ।" MI: "एक से ज़्यादा — खदान की ओर; एक से कम — बाज़ार की ओर।"'
    },
    mindmap: {
      label: 'Industrial location',
      children: [
        { label: 'Weber 1909', children: [ { label: 'Transport, labour, agglomeration' }, { label: 'Material index' }, { label: 'Isodapanes' } ] },
        { label: 'Hoover 1948', children: [ { label: 'Terminal + line-haul' }, { label: 'Break-of-bulk' } ] },
        { label: 'Lösch 1940', children: [ { label: 'Max profit, market area' } ] },
        { label: 'Smith 1971', children: [ { label: 'Spatial margins' } ] }
      ]
    },
    asked: {
      en: 'Material index interpretation, match theorist–approach, assertion–reason on weight-losing materials, definition of isodapane, chronology of theories.',
      hi: 'पदार्थ सूचकांक की व्याख्या, सिद्धांतकार–दृष्टिकोण सुमेलन, भार-ह्रासी पदार्थों पर अभिकथन–कारण, समपरिवहन-लागत रेखा की परिभाषा, सिद्धांतों का कालक्रम।'
    },
    answer: {
      en: '<p><b>Intro:</b> Weber (1909) gave the first systematic theory of industrial location.</p><p><b>1. Assumptions:</b> isolated country, known raw material and market sites, fixed labour locations, transport cost ∝ weight × distance.</p><p><b>2. Transport orientation:</b> material classification, material index, locational triangle (draw it).</p><p><b>3. Labour orientation:</b> isodapanes and critical isodapane (draw it).</p><p><b>4. Agglomeration</b> economies and deglomeration.</p><p><b>5. Criticism and later theories:</b> Hoover, Lösch, Smith, behavioural approach.</p><p><b>6. Indian example:</b> iron and steel in the Chota Nagpur plateau.</p><p><b>Conclusion:</b> Least cost still explains heavy industry; modern footloose industries need newer theories.</p>',
      hi: '<p><b>भूमिका:</b> वेबर (1909) ने औद्योगिक अवस्थिति का पहला क्रमबद्ध सिद्धांत दिया।</p><p><b>1. मान्यताएँ:</b> पृथक देश, कच्चे माल और बाज़ार के स्थल ज्ञात, श्रम स्थल निश्चित, परिवहन लागत ∝ भार × दूरी।</p><p><b>2. परिवहन अभिविन्यास:</b> पदार्थ वर्गीकरण, पदार्थ सूचकांक, अवस्थिति त्रिभुज (बनाएँ)।</p><p><b>3. श्रम अभिविन्यास:</b> समपरिवहन-लागत रेखाएँ और क्रांतिक रेखा (बनाएँ)।</p><p><b>4. संकेंद्रण</b> मितव्ययिताएँ और विकेंद्रण।</p><p><b>5. आलोचना और बाद के सिद्धांत:</b> हूवर, लॉश, स्मिथ, व्यवहारपरक दृष्टिकोण।</p><p><b>6. भारतीय उदाहरण:</b> छोटा नागपुर पठार में लोहा-इस्पात।</p><p><b>निष्कर्ष:</b> न्यूनतम लागत आज भी भारी उद्योग को समझाती है; आधुनिक स्वच्छंद (footloose) उद्योगों के लिए नए सिद्धांत चाहिए।</p>'
    }
  });

  T.push({
    id: 'g6-t4',
    title: { en: 'Theories of Regional Development', hi: 'प्रादेशिक विकास के सिद्धांत' },
    concept: {
      en: '<p>These theories explain why growth is uneven across space and how it spreads.</p><ul><li><b>François Perroux (1955) — Growth Pole:</b> growth does not appear everywhere at once; it appears at “poles” with varying intensity. A pole is built around a <b>propulsive (leading) industry</b> with strong linkages. Perroux spoke of <b>abstract economic space</b>, not geographical space.</li><li><b>J.R. Boudeville (1966) — Growth Centre:</b> transferred Perroux’s idea into <b>geographical (regional) space</b> — a growth pole is an urban centre with propulsive industries that drives its hinterland. This made the concept usable for regional planning.</li><li><b>Gunnar Myrdal (1957) — Cumulative Causation</b> (“Economic Theory and Under-developed Regions”): once a region starts growing, it keeps attracting capital and skilled people — <b>backwash effects</b> (harm to lagging regions) usually outweigh <b>spread effects</b> (benefits flowing out). Free markets widen regional inequality, so the state must intervene.</li><li><b>A.O. Hirschman (1958) — Unbalanced Growth</b> (“The Strategy of Economic Development”): invest in key sectors with strong <b>forward and backward linkages</b>; growth reaches poor regions through <b>trickling-down effects</b>, against <b>polarisation effects</b>. More optimistic than Myrdal: in the long run trickle-down wins.</li><li><b>John Friedmann (1966) — Core–Periphery Model</b>: regions are <b>core</b>, <b>upward-transition</b>, <b>resource-frontier</b> and <b>downward-transition</b> regions. Four stages of spatial organisation: pre-industrial (independent local centres) → transitional (single strong core) → industrial (multiple cores, sub-cores) → post-industrial (integrated system).</li><li><b>W.W. Rostow (1960) — Stages of Economic Growth</b> (“A Non-Communist Manifesto”): traditional society → preconditions for take-off → take-off → drive to maturity → age of high mass consumption.</li><li><b>J.G. Williamson (1965)</b>: regional inequality first rises and then falls with development (inverted-U).</li></ul>',
      hi: '<p>ये सिद्धांत बताते हैं कि विकास स्थान पर असमान क्यों है और कैसे फैलता है।</p><ul><li><b>फ्रांस्वा पेरू (1955) — विकास ध्रुव (Growth Pole):</b> विकास हर जगह एक साथ नहीं होता; वह अलग-अलग तीव्रता से "ध्रुवों" पर प्रकट होता है। ध्रुव एक <b>प्रेरक (अग्रणी) उद्योग</b> के चारों ओर बनता है जिसकी मज़बूत कड़ियाँ हों। पेरू ने <b>अमूर्त आर्थिक स्थान</b> की बात की, भौगोलिक स्थान की नहीं।</li><li><b>जे.आर. बूडविल (1966) — विकास केंद्र (Growth Centre):</b> पेरू के विचार को <b>भौगोलिक (प्रादेशिक) स्थान</b> में बदला — विकास ध्रुव प्रेरक उद्योगों वाला नगरीय केंद्र है जो अपने पृष्ठप्रदेश को आगे बढ़ाता है। इससे यह संकल्पना प्रादेशिक नियोजन में उपयोगी बनी।</li><li><b>गुन्नार मिर्डल (1957) — संचयी कारणता (Cumulative Causation)</b> ("Economic Theory and Under-developed Regions"): एक बार कोई प्रदेश बढ़ने लगे तो वह पूँजी और कुशल लोगों को खींचता रहता है — <b>प्रतिक्षेप प्रभाव (Backwash effects)</b> (पिछड़े प्रदेशों को हानि) प्रायः <b>प्रसार प्रभाव (Spread effects)</b> (बाहर जाने वाले लाभ) से अधिक होते हैं। मुक्त बाज़ार प्रादेशिक असमानता बढ़ाता है, इसलिए राज्य को हस्तक्षेप करना चाहिए।</li><li><b>ए.ओ. हर्शमैन (1958) — असंतुलित विकास</b> ("The Strategy of Economic Development"): मज़बूत <b>अग्र और पश्च कड़ियों (forward and backward linkages)</b> वाले प्रमुख क्षेत्रों में निवेश करें; विकास गरीब प्रदेशों तक <b>रिसाव प्रभाव (Trickling-down)</b> से पहुँचता है, <b>ध्रुवीकरण प्रभाव (Polarisation)</b> के विरुद्ध। मिर्डल से अधिक आशावादी: दीर्घकाल में रिसाव जीतता है।</li><li><b>जॉन फ्रीडमैन (1966) — क्रोड–परिधि मॉडल (Core–Periphery)</b>: प्रदेश हैं <b>क्रोड (core)</b>, <b>ऊर्ध्वगामी संक्रमण</b>, <b>संसाधन-सीमांत</b> और <b>अधोगामी संक्रमण</b> प्रदेश। स्थानिक संगठन की चार अवस्थाएँ: पूर्व-औद्योगिक (स्वतंत्र स्थानीय केंद्र) → संक्रमणकालीन (एक मज़बूत क्रोड) → औद्योगिक (कई क्रोड, उप-क्रोड) → उत्तर-औद्योगिक (एकीकृत तंत्र)।</li><li><b>डब्ल्यू.डब्ल्यू. रोस्टो (1960) — आर्थिक विकास की अवस्थाएँ</b> ("A Non-Communist Manifesto"): पारंपरिक समाज → उड़ान की पूर्व-शर्तें → उड़ान (Take-off) → परिपक्वता की ओर अभियान → उच्च सामूहिक उपभोग का युग।</li><li><b>जे.जी. विलियमसन (1965)</b>: विकास के साथ प्रादेशिक असमानता पहले बढ़ती और फिर घटती है (उल्टा-U)।</li></ul>'
    },
    keyPoints: [
      { en: 'Perroux 1955: growth pole in abstract economic space; propulsive industry.', hi: 'पेरू 1955: अमूर्त आर्थिक स्थान में विकास ध्रुव; प्रेरक उद्योग।' },
      { en: 'Boudeville 1966: growth centre — geographical space.', hi: 'बूडविल 1966: विकास केंद्र — भौगोलिक स्थान।' },
      { en: 'Myrdal 1957: cumulative causation; backwash > spread.', hi: 'मिर्डल 1957: संचयी कारणता; प्रतिक्षेप > प्रसार।' },
      { en: 'Hirschman 1958: unbalanced growth; trickling-down vs polarisation; linkages.', hi: 'हर्शमैन 1958: असंतुलित विकास; रिसाव बनाम ध्रुवीकरण; कड़ियाँ।' },
      { en: 'Friedmann 1966: core–periphery; four region types and four stages.', hi: 'फ्रीडमैन 1966: क्रोड–परिधि; चार प्रदेश प्रकार और चार अवस्थाएँ।' },
      { en: 'Rostow 1960: five stages — traditional to high mass consumption.', hi: 'रोस्टो 1960: पाँच अवस्थाएँ — पारंपरिक से उच्च सामूहिक उपभोग।' },
      { en: 'Myrdal’s “spread” ≈ Hirschman’s “trickle-down”; Myrdal’s “backwash” ≈ Hirschman’s “polarisation”.', hi: 'मिर्डल का "प्रसार" ≈ हर्शमैन का "रिसाव"; मिर्डल का "प्रतिक्षेप" ≈ हर्शमैन का "ध्रुवीकरण"।' }
    ],
    example: {
      en: 'Bhilai, Rourkela and Durgapur steel plants (Second Plan) were set up as growth poles in backward areas; they created industrial towns but the spread to surrounding tribal villages stayed weak — Myrdal’s backwash in action.',
      hi: 'भिलाई, राउरकेला और दुर्गापुर इस्पात संयंत्र (द्वितीय योजना) पिछड़े क्षेत्रों में विकास ध्रुव के रूप में स्थापित किए गए; इनसे औद्योगिक नगर बने पर आसपास के जनजातीय गाँवों तक प्रसार कमज़ोर रहा — मिर्डल का प्रतिक्षेप प्रभाव।'
    },
    table: {
      title: 'Regional development theories — author, year, key terms',
      head: ['Theory', 'Author', 'Year', 'Key terms'],
      rows: [
        ['Growth pole', 'F. Perroux', '1955', 'Propulsive industry, economic space'],
        ['Cumulative causation', 'G. Myrdal', '1957', 'Backwash, spread effects'],
        ['Unbalanced growth', 'A.O. Hirschman', '1958', 'Trickling-down, polarisation, linkages'],
        ['Stages of growth', 'W.W. Rostow', '1960', 'Take-off'],
        ['Regional inequality (inverted U)', 'J.G. Williamson', '1965', 'Convergence after divergence'],
        ['Growth centre', 'J.R. Boudeville', '1966', 'Geographical space'],
        ['Core–periphery', 'J. Friedmann', '1966', 'Core, resource frontier']
      ]
    },
    trick: {
      en: 'Chronology “Pa-Ma-Hi-Ro-Bo-Fri” = Perroux 55, Myrdal 57, Hirschman 58, Rostow 60, Boudeville & Friedmann 66. Myrdal = “My dull” (pessimist, backwash); Hirschman = “Hope” (trickle-down).',
      hi: 'कालक्रम "Pa-Ma-Hi-Ro-Bo-Fri" = पेरू 55, मिर्डल 57, हर्शमैन 58, रोस्टो 60, बूडविल और फ्रीडमैन 66। मिर्डल = "निराशावादी" (प्रतिक्षेप); हर्शमैन = "आशा" (रिसाव)।'
    },
    mindmap: {
      label: 'Regional development',
      children: [
        { label: 'Pole & centre', children: [ { label: 'Perroux 1955 — economic space' }, { label: 'Boudeville 1966 — geographic space' } ] },
        { label: 'Inequality', children: [ { label: 'Myrdal 1957 — backwash/spread' }, { label: 'Hirschman 1958 — trickle/polarise' } ] },
        { label: 'Stages', children: [ { label: 'Rostow 1960 — take-off' }, { label: 'Friedmann 1966 — core–periphery' } ] }
      ]
    },
    asked: {
      en: 'Match theorist–term (backwash, trickle-down, propulsive industry, take-off), chronology, assertion–reason on Perroux vs Boudeville, sequence of Rostow’s stages.',
      hi: 'सिद्धांतकार–शब्द सुमेलन (प्रतिक्षेप, रिसाव, प्रेरक उद्योग, उड़ान), कालक्रम, पेरू बनाम बूडविल पर अभिकथन–कारण, रोस्टो की अवस्थाओं का क्रम।'
    },
    answer: {
      en: '<p><b>Intro:</b> Regional imbalance is a feature of development; theories explain its causes and remedies.</p><p><b>1. Growth pole (Perroux) and growth centre (Boudeville):</b> concepts, propulsive industry, polarisation; diagram of pole and hinterland.</p><p><b>2. Myrdal:</b> cumulative causation, backwash vs spread.</p><p><b>3. Hirschman:</b> unbalanced growth, linkages, trickle-down.</p><p><b>4. Friedmann:</b> core–periphery regions and stages (draw four-stage diagram).</p><p><b>5. Indian application:</b> growth centre strategy, backward area programmes, industrial corridors.</p><p><b>Conclusion:</b> Planned intervention is needed for balanced regional development.</p>',
      hi: '<p><b>भूमिका:</b> प्रादेशिक असंतुलन विकास की विशेषता है; सिद्धांत इसके कारण और उपाय बताते हैं।</p><p><b>1. विकास ध्रुव (पेरू) और विकास केंद्र (बूडविल):</b> संकल्पनाएँ, प्रेरक उद्योग, ध्रुवीकरण; ध्रुव और पृष्ठप्रदेश का आरेख।</p><p><b>2. मिर्डल:</b> संचयी कारणता, प्रतिक्षेप बनाम प्रसार।</p><p><b>3. हर्शमैन:</b> असंतुलित विकास, कड़ियाँ, रिसाव।</p><p><b>4. फ्रीडमैन:</b> क्रोड–परिधि प्रदेश और अवस्थाएँ (चार-अवस्था आरेख बनाएँ)।</p><p><b>5. भारतीय अनुप्रयोग:</b> विकास केंद्र रणनीति, पिछड़ा क्षेत्र कार्यक्रम, औद्योगिक गलियारे।</p><p><b>निष्कर्ष:</b> संतुलित प्रादेशिक विकास के लिए नियोजित हस्तक्षेप आवश्यक है।</p>'
    }
  });

  T.push({
    id: 'g6-t5',
    title: { en: 'Regional Planning in India: Five Year Plans, NITI Aayog & Multi-level Planning', hi: 'भारत में प्रादेशिक नियोजन: पंचवर्षीय योजनाएँ, नीति आयोग एवं बहुस्तरीय नियोजन' },
    concept: {
      en: '<p><b>Planning Commission</b> was set up on <b>15 March 1950</b> (chaired by the Prime Minister). It was replaced by <b>NITI Aayog</b> (National Institution for Transforming India) on <b>1 January 2015</b> — a policy think-tank based on cooperative federalism, also chaired by the PM, with no power to allocate funds.</p><p><b>Five Year Plans (key focus):</b></p><ul><li>1st (1951–56): agriculture, irrigation; based on the Harrod–Domar model.</li><li>2nd (1956–61): heavy industry; <b>Mahalanobis model</b>; Bhilai, Rourkela, Durgapur steel plants.</li><li>3rd (1961–66): self-reliance; disturbed by wars and drought.</li><li>Plan holiday (1966–69): three annual plans; Green Revolution begins.</li><li>4th (1969–74): growth with stability and self-reliance; <b>Gadgil formula</b> for central assistance to states.</li><li>5th (1974–79): “Garibi Hatao”, Minimum Needs Programme; ended early in 1978 → Rolling Plan (1978–80).</li><li>6th (1980–85), 7th (1985–90): food, work, productivity.</li><li>Annual plans (1990–92).</li><li>8th (1992–97): liberalisation era, human development.</li><li>9th (1997–2002): growth with social justice and equality.</li><li>10th (2002–07), 11th (2007–12): <b>faster and more inclusive growth</b>.</li><li>12th (2012–17): <b>faster, more inclusive and sustainable growth</b> — the last plan.</li></ul><p><b>Regional/area programmes:</b> Command Area Development (1974–75), Drought Prone Areas Programme (1973), Desert Development Programme (1977–78), Hill Area Development, Tribal Sub-Plan (5th Plan), Aspirational Districts Programme (2018). The Planning Commission divided India into <b>15 agro-climatic regions</b> (late 1980s) for agro-climatic regional planning.</p><p><b>Multi-level planning:</b> planning at national, state, district, block and village levels so that local needs shape plans. Committees: Dantwala (block-level planning, 1978), Hanumantha Rao (district planning, 1984). The <b>73rd</b> (Panchayati Raj) and <b>74th</b> (urban local bodies) Constitutional Amendments of <b>1992</b> created the constitutional base: <b>District Planning Committee (Article 243ZD)</b> and <b>Metropolitan Planning Committee (Article 243ZE)</b>.</p>',
      hi: '<p><b>योजना आयोग</b> की स्थापना <b>15 मार्च 1950</b> को हुई (अध्यक्ष प्रधानमंत्री)। <b>1 जनवरी 2015</b> को इसके स्थान पर <b>नीति आयोग</b> (National Institution for Transforming India) बना — सहकारी संघवाद पर आधारित नीति थिंक-टैंक, अध्यक्ष प्रधानमंत्री, धन आवंटन की शक्ति नहीं।</p><p><b>पंचवर्षीय योजनाएँ (मुख्य ध्यान):</b></p><ul><li>पहली (1951–56): कृषि, सिंचाई; हैरोड–डोमर मॉडल पर आधारित।</li><li>दूसरी (1956–61): भारी उद्योग; <b>महालनोबिस मॉडल</b>; भिलाई, राउरकेला, दुर्गापुर इस्पात संयंत्र।</li><li>तीसरी (1961–66): आत्मनिर्भरता; युद्धों और सूखे से बाधित।</li><li>योजना अवकाश (1966–69): तीन वार्षिक योजनाएँ; हरित क्रांति की शुरुआत।</li><li>चौथी (1969–74): स्थिरता के साथ विकास और आत्मनिर्भरता; राज्यों को केंद्रीय सहायता हेतु <b>गाडगिल सूत्र</b>।</li><li>पाँचवीं (1974–79): "गरीबी हटाओ", न्यूनतम आवश्यकता कार्यक्रम; 1978 में समय से पहले समाप्त → अनवरत योजना (Rolling Plan, 1978–80)।</li><li>छठी (1980–85), सातवीं (1985–90): भोजन, काम, उत्पादकता।</li><li>वार्षिक योजनाएँ (1990–92)।</li><li>आठवीं (1992–97): उदारीकरण का दौर, मानव विकास।</li><li>नौवीं (1997–2002): सामाजिक न्याय और समानता के साथ विकास।</li><li>दसवीं (2002–07), ग्यारहवीं (2007–12): <b>तीव्र और अधिक समावेशी विकास</b>।</li><li>बारहवीं (2012–17): <b>तीव्र, अधिक समावेशी और सतत विकास</b> — अंतिम योजना।</li></ul><p><b>प्रादेशिक/क्षेत्र कार्यक्रम:</b> कमान क्षेत्र विकास (1974–75), सूखा प्रवण क्षेत्र कार्यक्रम (1973), मरुभूमि विकास कार्यक्रम (1977–78), पर्वतीय क्षेत्र विकास, जनजातीय उप-योजना (पाँचवीं योजना), आकांक्षी ज़िला कार्यक्रम (2018)। योजना आयोग ने कृषि-जलवायु प्रादेशिक नियोजन हेतु भारत को <b>15 कृषि-जलवायु प्रदेशों</b> में बाँटा (1980 के दशक के अंत में)।</p><p><b>बहुस्तरीय नियोजन (Multi-level planning):</b> राष्ट्रीय, राज्य, ज़िला, प्रखंड और ग्राम स्तर पर नियोजन ताकि स्थानीय आवश्यकताएँ योजनाओं को आकार दें। समितियाँ: दांतवाला (प्रखंड स्तरीय नियोजन, 1978), हनुमंत राव (ज़िला नियोजन, 1984)। <b>1992</b> के <b>73वें</b> (पंचायती राज) और <b>74वें</b> (नगरीय स्थानीय निकाय) संविधान संशोधनों ने संवैधानिक आधार दिया: <b>ज़िला योजना समिति (अनुच्छेद 243ZD)</b> और <b>महानगर योजना समिति (अनुच्छेद 243ZE)</b>।</p>'
    },
    keyPoints: [
      { en: 'Planning Commission: 15 March 1950; NITI Aayog: 1 January 2015.', hi: 'योजना आयोग: 15 मार्च 1950; नीति आयोग: 1 जनवरी 2015।' },
      { en: 'Second Plan (1956–61) = Mahalanobis model, heavy industry.', hi: 'दूसरी योजना (1956–61) = महालनोबिस मॉडल, भारी उद्योग।' },
      { en: 'Plan holiday: 1966–69; Rolling Plan: 1978–80.', hi: 'योजना अवकाश: 1966–69; अनवरत योजना: 1978–80।' },
      { en: '11th Plan theme: faster and more inclusive growth; 12th adds “sustainable”.', hi: '11वीं योजना का विषय: तीव्र और अधिक समावेशी विकास; 12वीं में "सतत" जुड़ा।' },
      { en: '12th Plan (2012–17) was the last Five Year Plan.', hi: '12वीं योजना (2012–17) अंतिम पंचवर्षीय योजना थी।' },
      { en: 'District Planning Committee: Article 243ZD (74th Amendment, 1992).', hi: 'ज़िला योजना समिति: अनुच्छेद 243ZD (74वाँ संशोधन, 1992)।' },
      { en: 'Planning Commission’s 15 agro-climatic regions for regional planning.', hi: 'प्रादेशिक नियोजन हेतु योजना आयोग के 15 कृषि-जलवायु प्रदेश।' }
    ],
    example: {
      en: 'Under multi-level planning, a district in Madhya Pradesh prepares its own district plan through the District Planning Committee by combining gram panchayat and municipal plans, which then feeds into the state plan.',
      hi: 'बहुस्तरीय नियोजन में मध्य प्रदेश का कोई ज़िला ग्राम पंचायत और नगरपालिका योजनाओं को मिलाकर ज़िला योजना समिति के माध्यम से अपनी ज़िला योजना बनाता है, जो फिर राज्य योजना में जाती है।'
    },
    table: {
      title: 'Five Year Plans — quick reference',
      head: ['Plan', 'Period', 'Key focus / model'],
      rows: [
        ['1st', '1951–56', 'Agriculture; Harrod–Domar'],
        ['2nd', '1956–61', 'Heavy industry; Mahalanobis'],
        ['3rd', '1961–66', 'Self-reliance'],
        ['Plan holiday', '1966–69', '3 annual plans'],
        ['4th', '1969–74', 'Growth with stability; Gadgil formula'],
        ['5th', '1974–79 (ended 1978)', 'Garibi Hatao; MNP'],
        ['Rolling Plan', '1978–80', 'Janata govt.'],
        ['8th', '1992–97', 'Liberalisation; human development'],
        ['9th', '1997–2002', 'Growth with social justice'],
        ['11th', '2007–12', 'Faster & more inclusive growth'],
        ['12th', '2012–17', 'Faster, more inclusive & sustainable growth']
      ]
    },
    trick: {
      en: '“1-Agri, 2-Iron (Mahalanobis), 4-Gadgil, 5-Garibi.” Inclusive came in 11; “sustainable” (S) joins in 12. 243ZD = “Z for Zila, D for District”; 243ZE = “E for mEtro”.',
      hi: '"1-कृषि, 2-लोहा (महालनोबिस), 4-गाडगिल, 5-गरीबी।" समावेशी 11 में; "सतत" 12 में जुड़ा। 243ZD = "Z = ज़िला, D = District"; 243ZE = "E = मेट्रो"।'
    },
    mindmap: {
      label: 'Planning in India',
      children: [
        { label: 'Institutions', children: [ { label: 'Planning Commission 1950' }, { label: 'NITI Aayog 2015' } ] },
        { label: 'Plans', children: [ { label: '2nd — Mahalanobis' }, { label: '11th — inclusive' }, { label: '12th — last' } ] },
        { label: 'Multi-level', children: [ { label: '73rd & 74th Amendments 1992' }, { label: 'DPC 243ZD, MPC 243ZE' } ] }
      ]
    },
    asked: {
      en: 'Chronology of plan themes, match plan–focus, NITI Aayog date, Article for DPC, and statements on multi-level planning.',
      hi: 'योजना विषयों का कालक्रम, योजना–लक्ष्य सुमेलन, नीति आयोग की तिथि, DPC का अनुच्छेद, और बहुस्तरीय नियोजन पर कथन।'
    },
    answer: {
      en: '<p><b>Intro:</b> Regional planning aims to reduce regional disparities and use resources efficiently.</p><p><b>1. Evolution in India:</b> sectoral focus in early plans → regional concern from the 4th–5th plans (backward area programmes, tribal sub-plan).</p><p><b>2. Area programmes:</b> CADP, DPAP, DDP, HADP — objectives and results.</p><p><b>3. Multi-level planning:</b> levels, committees, 73rd/74th Amendments, DPC; draw a hierarchy chart of planning levels.</p><p><b>4. NITI Aayog era:</b> cooperative federalism, Aspirational Districts, SDG index.</p><p><b>5. Assessment:</b> persistent disparities (map of per capita income by state).</p><p><b>Conclusion:</b> Decentralised, bottom-up and region-specific planning is the way forward.</p>',
      hi: '<p><b>भूमिका:</b> प्रादेशिक नियोजन का उद्देश्य प्रादेशिक विषमता घटाना और संसाधनों का कुशल उपयोग है।</p><p><b>1. भारत में विकास-क्रम:</b> प्रारंभिक योजनाओं में क्षेत्रकीय ध्यान → चौथी–पाँचवीं योजना से प्रादेशिक चिंता (पिछड़ा क्षेत्र कार्यक्रम, जनजातीय उप-योजना)।</p><p><b>2. क्षेत्र कार्यक्रम:</b> CADP, DPAP, DDP, HADP — उद्देश्य और परिणाम।</p><p><b>3. बहुस्तरीय नियोजन:</b> स्तर, समितियाँ, 73वाँ/74वाँ संशोधन, DPC; नियोजन स्तरों का पदानुक्रम चार्ट बनाएँ।</p><p><b>4. नीति आयोग का दौर:</b> सहकारी संघवाद, आकांक्षी ज़िले, SDG सूचकांक।</p><p><b>5. मूल्यांकन:</b> बनी हुई विषमताएँ (राज्यवार प्रति व्यक्ति आय का मानचित्र)।</p><p><b>निष्कर्ष:</b> विकेंद्रीकृत, नीचे से ऊपर और प्रदेश-विशिष्ट नियोजन ही आगे का मार्ग है।</p>'
    }
  });

  T.push({
    id: 'g6-t6',
    title: { en: 'Economic Sectors & Transport Models', hi: 'आर्थिक क्षेत्रक एवं परिवहन मॉडल' },
    concept: {
      en: '<p><b>Economic sectors:</b></p><ul><li><b>Primary</b> — taking from nature: farming, fishing, forestry, mining, gathering (“red-collar” workers in NCERT).</li><li><b>Secondary</b> — manufacturing, processing, construction (“blue-collar”).</li><li><b>Tertiary</b> — services: trade, transport, communication, banking.</li><li><b>Quaternary</b> — knowledge-based services: research, information technology, data, education, consultancy.</li><li><b>Quinary</b> — highest-level decision-makers and policy-makers: top executives, senior officials (“gold-collar”).</li></ul><p>As economies develop, the share of workers shifts from primary → secondary → tertiary (Fisher–Clark idea of sectoral shift).</p><p><b>Transport models:</b></p><ul><li><b>Taaffe, Morrill & Gould (1963)</b> — ideal-typical sequence of transport development, based on <b>Ghana and Nigeria</b>: (1) scattered small ports, (2) penetration lines inland and port concentration, (3) feeder routes and interconnection, (4) high-priority main routes (“main streets”).</li><li><b>K.J. Kansky (1963)</b> — graph-theory measures of network connectivity: <b>Beta index = e ÷ v</b> (edges per vertex; above 1 = complex network), <b>Gamma index</b> = e ÷ 3(v − 2) for planar networks, <b>Alpha index</b> = (e − v + 1) ÷ (2v − 5), and the <b>cyclomatic number</b> = e − v + p (p = number of separate sub-graphs).</li><li><b>E.L. Ullman (1956)</b> — bases of spatial interaction: <b>complementarity</b>, <b>intervening opportunity</b>, <b>transferability</b>.</li><li><b>Gravity model</b> — interaction ∝ (P₁ × P₂) ÷ d².</li><li><b>Detour index</b> = (actual route distance ÷ straight-line distance) × 100.</li></ul>',
      hi: '<p><b>आर्थिक क्षेत्रक:</b></p><ul><li><b>प्राथमिक</b> — प्रकृति से लेना: कृषि, मत्स्यन, वानिकी, खनन, संग्रहण (NCERT में "लाल कॉलर" कामगार)।</li><li><b>द्वितीयक</b> — विनिर्माण, प्रसंस्करण, निर्माण कार्य ("नीला कॉलर")।</li><li><b>तृतीयक</b> — सेवाएँ: व्यापार, परिवहन, संचार, बैंकिंग।</li><li><b>चतुर्थक</b> — ज्ञान-आधारित सेवाएँ: अनुसंधान, सूचना प्रौद्योगिकी, आँकड़े, शिक्षा, परामर्श।</li><li><b>पंचम (Quinary)</b> — सर्वोच्च स्तर के निर्णयकर्ता और नीति-निर्माता: शीर्ष अधिकारी, वरिष्ठ पदाधिकारी ("स्वर्ण कॉलर")।</li></ul><p>अर्थव्यवस्था के विकास के साथ कामगारों का हिस्सा प्राथमिक → द्वितीयक → तृतीयक की ओर खिसकता है (फ़िशर–क्लार्क का क्षेत्रकीय बदलाव विचार)।</p><p><b>परिवहन मॉडल:</b></p><ul><li><b>टाफ़, मॉरिल और गूल्ड (1963)</b> — परिवहन विकास का आदर्श-प्रारूपिक क्रम, <b>घाना और नाइजीरिया</b> पर आधारित: (1) बिखरे छोटे बंदरगाह, (2) भीतर की ओर प्रवेश मार्ग और बंदरगाह संकेंद्रण, (3) पोषक मार्ग और अंतर्संबंध, (4) उच्च-प्राथमिकता मुख्य मार्ग ("मेन स्ट्रीट")।</li><li><b>के.जे. कैन्स्की (1963)</b> — जाल संयोजकता के ग्राफ़-सिद्धांत माप: <b>बीटा सूचकांक = e ÷ v</b> (प्रति शीर्ष कोर; 1 से अधिक = जटिल जाल), <b>गामा सूचकांक</b> = e ÷ 3(v − 2) समतलीय जाल हेतु, <b>अल्फा सूचकांक</b> = (e − v + 1) ÷ (2v − 5), और <b>चक्रीय संख्या (Cyclomatic number)</b> = e − v + p (p = अलग उप-ग्राफ़ों की संख्या)।</li><li><b>ई.एल. उलमैन (1956)</b> — स्थानिक अन्योन्यक्रिया के आधार: <b>पूरकता (Complementarity)</b>, <b>मध्यवर्ती अवसर</b>, <b>स्थानांतरणीयता (Transferability)</b>।</li><li><b>गुरुत्व मॉडल</b> — अन्योन्यक्रिया ∝ (P₁ × P₂) ÷ d²।</li><li><b>चक्कर सूचकांक (Detour index)</b> = (वास्तविक मार्ग दूरी ÷ सीधी रेखा दूरी) × 100।</li></ul>'
    },
    keyPoints: [
      { en: 'Quaternary = knowledge/information services; Quinary = top decision-makers (gold collar).', hi: 'चतुर्थक = ज्ञान/सूचना सेवाएँ; पंचम = शीर्ष निर्णयकर्ता (स्वर्ण कॉलर)।' },
      { en: 'Taaffe, Morrill & Gould (1963): four-stage transport model from Ghana and Nigeria.', hi: 'टाफ़, मॉरिल और गूल्ड (1963): घाना और नाइजीरिया से चार-अवस्था परिवहन मॉडल।' },
      { en: 'Kansky (1963): Beta index = edges ÷ vertices.', hi: 'कैन्स्की (1963): बीटा सूचकांक = कोर ÷ शीर्ष।' },
      { en: 'Ullman (1956): complementarity, intervening opportunity, transferability.', hi: 'उलमैन (1956): पूरकता, मध्यवर्ती अवसर, स्थानांतरणीयता।' },
      { en: 'Detour index = route distance ÷ straight-line distance × 100 (100 = perfectly direct).', hi: 'चक्कर सूचकांक = मार्ग दूरी ÷ सीधी दूरी × 100 (100 = पूर्णतः सीधा)।' },
      { en: 'Higher beta index = better-connected network.', hi: 'उच्च बीटा सूचकांक = बेहतर जुड़ा जाल।' }
    ],
    example: {
      en: 'A road network with 12 links (edges) joining 8 towns (vertices) has beta index = 12 ÷ 8 = 1.5 — a well-connected network with circuits. India’s railway map began with lines from ports (Mumbai, Kolkata, Chennai) inland — like stage 2 of Taaffe’s model.',
      hi: '8 नगरों (शीर्ष) को जोड़ने वाले 12 मार्गों (कोर) वाले सड़क जाल का बीटा सूचकांक = 12 ÷ 8 = 1.5 — परिपथों वाला अच्छा जुड़ा जाल। भारत का रेल मानचित्र बंदरगाहों (मुंबई, कोलकाता, चेन्नई) से भीतर की ओर जाती लाइनों से शुरू हुआ — टाफ़ मॉडल की अवस्था 2 जैसा।'
    },
    table: {
      title: 'Kansky’s network indices (e = edges, v = vertices)',
      head: ['Index', 'Formula', 'Meaning'],
      rows: [
        ['Beta (β)', 'e ÷ v', '< 1 tree-like; > 1 has circuits'],
        ['Gamma (γ)', 'e ÷ 3(v − 2)', 'Share of maximum possible edges (planar)'],
        ['Alpha (α)', '(e − v + 1) ÷ (2v − 5)', 'Share of maximum possible circuits'],
        ['Cyclomatic number (μ)', 'e − v + p', 'Number of circuits']
      ]
    },
    trick: {
      en: '“Beta = Bridges ÷ Buildings” (edges ÷ vertices). Ullman’s three = “CIT”: Complementarity, Intervening opportunity, Transferability. Taaffe’s stages = “Ports, Penetrate, Plug-in, Priority”.',
      hi: '"बीटा = पुल ÷ भवन" (कोर ÷ शीर्ष)। उलमैन के तीन = "CIT": Complementarity, Intervening opportunity, Transferability। टाफ़ की अवस्थाएँ = "बंदरगाह, प्रवेश, जुड़ाव, प्राथमिकता"।'
    },
    mindmap: {
      label: 'Sectors & transport',
      children: [
        { label: 'Sectors', children: [ { label: 'Primary → Secondary → Tertiary' }, { label: 'Quaternary — knowledge' }, { label: 'Quinary — decision-makers' } ] },
        { label: 'Transport models', children: [ { label: 'Taaffe et al. 1963' }, { label: 'Kansky 1963 — indices' }, { label: 'Ullman 1956 — CIT' } ] }
      ]
    },
    asked: {
      en: 'Beta index numericals, match sector–activity, Ullman’s three bases, and the area on which Taaffe, Morrill and Gould based their model.',
      hi: 'बीटा सूचकांक के संख्यात्मक प्रश्न, क्षेत्रक–क्रिया सुमेलन, उलमैन के तीन आधार, और टाफ़, मॉरिल और गूल्ड का मॉडल किस क्षेत्र पर आधारित था।'
    },
    answer: {
      en: '<p><b>Intro:</b> Transport networks shape regional development and interaction.</p><p><b>1. Bases of interaction:</b> Ullman’s complementarity, intervening opportunity, transferability.</p><p><b>2. Network analysis:</b> graph theory, Kansky’s indices with a worked example (draw a small network).</p><p><b>3. Development model:</b> Taaffe, Morrill & Gould — four stages with diagrams.</p><p><b>4. Indian case:</b> evolution of railways from ports; Golden Quadrilateral, Bharatmala, dedicated freight corridors.</p><p><b>Conclusion:</b> Connectivity is a key driver of balanced regional growth.</p>',
      hi: '<p><b>भूमिका:</b> परिवहन जाल प्रादेशिक विकास और अन्योन्यक्रिया को आकार देते हैं।</p><p><b>1. अन्योन्यक्रिया के आधार:</b> उलमैन की पूरकता, मध्यवर्ती अवसर, स्थानांतरणीयता।</p><p><b>2. जाल विश्लेषण:</b> ग्राफ़ सिद्धांत, कैन्स्की के सूचकांक हल किए उदाहरण सहित (छोटा जाल बनाएँ)।</p><p><b>3. विकास मॉडल:</b> टाफ़, मॉरिल और गूल्ड — आरेखों सहित चार अवस्थाएँ।</p><p><b>4. भारतीय उदाहरण:</b> बंदरगाहों से रेलवे का विकास; स्वर्णिम चतुर्भुज, भारतमाला, समर्पित मालवाहक गलियारे।</p><p><b>निष्कर्ष:</b> संयोजकता संतुलित प्रादेशिक विकास का प्रमुख चालक है।</p>'
    }
  });

  var U = window.NETDATA.units.find(function (u) { return u.id === 'g6'; });
  U.descriptive = [
    {
      q: { en: 'Explain Von Thünen’s model of agricultural location. Is it relevant today?', hi: 'वॉन थ्यूनेन के कृषि अवस्थिति मॉडल की व्याख्या कीजिए। क्या यह आज प्रासंगिक है?' },
      outline: {
        en: '<ul><li>Von Thünen 1826, Isolated State; assumptions.</li><li>Location rent formula and rent-gradient graph.</li><li>Six rings with reasons; ring diagram and modified diagram (river, second town).</li><li>Criticism.</li><li>Relevance: milk sheds, vegetable belts around Indian cities; global scale.</li><li>Conclusion.</li></ul>',
        hi: '<ul><li>वॉन थ्यूनेन 1826, Isolated State; मान्यताएँ।</li><li>अवस्थिति लगान सूत्र और लगान-प्रवणता ग्राफ़।</li><li>कारणों सहित छह वलय; वलय आरेख और संशोधित आरेख (नदी, दूसरा नगर)।</li><li>आलोचना।</li><li>प्रासंगिकता: भारतीय नगरों के आसपास दुग्ध क्षेत्र, सब्ज़ी पेटियाँ; वैश्विक स्तर।</li><li>निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'Critically evaluate Weber’s theory of industrial location.', hi: 'वेबर के औद्योगिक अवस्थिति सिद्धांत का आलोचनात्मक मूल्यांकन कीजिए।' },
      outline: {
        en: '<ul><li>Weber 1909; least-cost approach; assumptions.</li><li>Transport: material classification, material index, locational triangle (diagram).</li><li>Labour: isodapanes, critical isodapane (diagram).</li><li>Agglomeration.</li><li>Criticism: static, ignores demand, unrealistic transport costs; later theories (Hoover, Lösch, Smith).</li><li>Indian examples; conclusion.</li></ul>',
        hi: '<ul><li>वेबर 1909; न्यूनतम लागत दृष्टिकोण; मान्यताएँ।</li><li>परिवहन: पदार्थ वर्गीकरण, पदार्थ सूचकांक, अवस्थिति त्रिभुज (आरेख)।</li><li>श्रम: समपरिवहन-लागत रेखाएँ, क्रांतिक रेखा (आरेख)।</li><li>संकेंद्रण।</li><li>आलोचना: स्थिर, माँग की उपेक्षा, अवास्तविक परिवहन लागत; बाद के सिद्धांत (हूवर, लॉश, स्मिथ)।</li><li>भारतीय उदाहरण; निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'Discuss the growth pole theory of Perroux and its application in Indian regional planning.', hi: 'पेरू के विकास ध्रुव सिद्धांत तथा भारतीय प्रादेशिक नियोजन में इसके अनुप्रयोग की चर्चा कीजिए।' },
      outline: {
        en: '<ul><li>Perroux 1955 — economic space, propulsive industry, polarisation.</li><li>Boudeville 1966 — geographical growth centre.</li><li>Hierarchy of growth foci (growth pole, growth centre, growth point, service centre) — diagram.</li><li>Indian application: steel towns, industrial estates, growth centre scheme, industrial corridors.</li><li>Evaluation: enclave growth, weak spread effects.</li><li>Conclusion.</li></ul>',
        hi: '<ul><li>पेरू 1955 — आर्थिक स्थान, प्रेरक उद्योग, ध्रुवीकरण।</li><li>बूडविल 1966 — भौगोलिक विकास केंद्र।</li><li>विकास केंद्रों का पदानुक्रम (विकास ध्रुव, विकास केंद्र, विकास बिंदु, सेवा केंद्र) — आरेख।</li><li>भारतीय अनुप्रयोग: इस्पात नगर, औद्योगिक संपदाएँ, विकास केंद्र योजना, औद्योगिक गलियारे।</li><li>मूल्यांकन: द्वीपीय (enclave) विकास, कमज़ोर प्रसार प्रभाव।</li><li>निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'Compare the views of Myrdal and Hirschman on regional inequalities.', hi: 'प्रादेशिक असमानताओं पर मिर्डल और हर्शमैन के विचारों की तुलना कीजिए।' },
      outline: {
        en: '<ul><li>Context: why regions grow unequally.</li><li>Myrdal 1957: cumulative causation, backwash and spread; state intervention.</li><li>Hirschman 1958: unbalanced growth, linkages, polarisation and trickle-down; long-run optimism.</li><li>Comparison table: similarities and differences.</li><li>Friedmann and Williamson as extensions; Indian evidence.</li><li>Conclusion.</li></ul>',
        hi: '<ul><li>संदर्भ: प्रदेश असमान रूप से क्यों बढ़ते हैं।</li><li>मिर्डल 1957: संचयी कारणता, प्रतिक्षेप और प्रसार; राज्य हस्तक्षेप।</li><li>हर्शमैन 1958: असंतुलित विकास, कड़ियाँ, ध्रुवीकरण और रिसाव; दीर्घकालीन आशावाद।</li><li>तुलना तालिका: समानताएँ और अंतर।</li><li>विस्तार के रूप में फ्रीडमैन और विलियमसन; भारतीय साक्ष्य।</li><li>निष्कर्ष।</li></ul>'
      }
    },
    {
      q: { en: 'What is multi-level planning? Examine its evolution and working in India.', hi: 'बहुस्तरीय नियोजन क्या है? भारत में इसके विकास और कार्यप्रणाली का परीक्षण कीजिए।' },
      outline: {
        en: '<ul><li>Definition: planning at national, state, district, block and village levels.</li><li>Need: diversity, local participation, regional balance.</li><li>Evolution: community development, Dantwala and Hanumantha Rao committees, 73rd/74th Amendments 1992, DPC (243ZD), MPC (243ZE).</li><li>Hierarchy chart of planning levels.</li><li>Problems: weak capacity, funds, data; NITI Aayog era.</li><li>Conclusion.</li></ul>',
        hi: '<ul><li>परिभाषा: राष्ट्रीय, राज्य, ज़िला, प्रखंड और ग्राम स्तर पर नियोजन।</li><li>आवश्यकता: विविधता, स्थानीय भागीदारी, प्रादेशिक संतुलन।</li><li>विकास: सामुदायिक विकास, दांतवाला और हनुमंत राव समितियाँ, 73वाँ/74वाँ संशोधन 1992, DPC (243ZD), MPC (243ZE)।</li><li>नियोजन स्तरों का पदानुक्रम चार्ट।</li><li>समस्याएँ: कमज़ोर क्षमता, धन, आँकड़े; नीति आयोग का दौर।</li><li>निष्कर्ष।</li></ul>'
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
    id: 'g6-q1', unit: 'g6', topic: 'g6-t1', kind: 'practice',
    q: { en: 'Von Thünen’s “The Isolated State” was published in:', hi: 'वॉन थ्यूनेन की "द आइसोलेटेड स्टेट" कब प्रकाशित हुई?' },
    options: [ '1798', '1826', '1909', '1933' ],
    answer: 1,
    explain: { en: 'The Isolated State came out in 1826. 1798 is Malthus’ essay, 1909 is Weber’s industrial location theory, and 1933 is Christaller’s central place theory — all common distractors.', hi: 'द आइसोलेटेड स्टेट 1826 में प्रकाशित हुई। 1798 माल्थस का निबंध, 1909 वेबर का औद्योगिक अवस्थिति सिद्धांत, और 1933 क्रिस्टालर का केंद्रीय स्थान सिद्धांत है — सभी सामान्य भ्रामक विकल्प।' }
  });

  Q.push({
    id: 'g6-q2', unit: 'g6', topic: 'g6-t1', kind: 'pyq',
    q: { en: 'In Von Thünen’s model, which land use occupies the second ring from the central city?', hi: 'वॉन थ्यूनेन के मॉडल में केंद्रीय नगर से दूसरे वलय में कौन-सा भूमि उपयोग है?' },
    options: [ { en: 'Market gardening and dairying', hi: 'सब्ज़ी उत्पादन और डेयरी' }, { en: 'Three-field system', hi: 'त्रि-क्षेत्र प्रणाली' }, { en: 'Forestry', hi: 'वानिकी' }, { en: 'Livestock ranching', hi: 'पशुपालन (रैंचिंग)' } ],
    answer: 2,
    explain: { en: 'Forestry was the second ring because wood (fuel and timber) was heavy, bulky and needed daily in the city, so it had to be close. Market gardening/dairying is the first ring, the three-field system the fifth, and ranching the outermost (sixth).', hi: 'वानिकी दूसरा वलय था क्योंकि लकड़ी (ईंधन और इमारती) भारी, भारी-भरकम थी और नगर में रोज़ चाहिए थी, इसलिए पास होना ज़रूरी था। सब्ज़ी/डेयरी पहला वलय, त्रि-क्षेत्र प्रणाली पाँचवाँ, और रैंचिंग सबसे बाहरी (छठा) है।' }
  });

  Q.push({
    id: 'g6-q3', unit: 'g6', topic: 'g6-t1', kind: 'pyq',
    q: { en: 'Assertion (A): In Von Thünen’s model, market gardening and dairying are located nearest to the city.<br>Reason (R): Their products are perishable and bulky, so transport cost and spoilage rise sharply with distance.', hi: 'अभिकथन (A): वॉन थ्यूनेन के मॉडल में सब्ज़ी उत्पादन और डेयरी नगर के सबसे निकट स्थित हैं।<br>कारण (R): इनके उत्पाद जल्दी खराब होने वाले और भारी होते हैं, इसलिए दूरी के साथ परिवहन लागत और नुकसान तेज़ी से बढ़ते हैं।' },
    options: AR,
    answer: 0,
    explain: { en: 'Both are true and R explains A. Milk and vegetables spoil fast (no refrigeration in 1826) and their rent line falls steeply with distance, so they win the bid only close to the market.', hi: 'दोनों सही हैं और R, A को समझाता है। दूध और सब्ज़ियाँ जल्दी खराब होती हैं (1826 में प्रशीतन नहीं था) और इनकी लगान रेखा दूरी के साथ तेज़ी से गिरती है, इसलिए वे केवल बाज़ार के पास ही बोली जीतते हैं।' }
  });

  Q.push({
    id: 'g6-q4', unit: 'g6', topic: 'g6-t1', kind: 'practice',
    q: { en: 'When Von Thünen introduced a navigable river into his model, the rings:', hi: 'जब वॉन थ्यूनेन ने अपने मॉडल में नौगम्य नदी जोड़ी, तो वलय:' },
    options: [ { en: 'Disappeared completely', hi: 'पूरी तरह समाप्त हो गए' }, { en: 'Became smaller perfect circles', hi: 'छोटे पूर्ण वृत्त बन गए' }, { en: 'Reversed their order', hi: 'उनका क्रम उलट गया' }, { en: 'Became elongated along the river', hi: 'नदी के साथ लंबे हो गए' } ],
    answer: 3,
    explain: { en: 'River transport was cheaper, so land along the river had lower transport cost and higher rent — each ring stretched out along the river into a belt. The rings did not vanish, stay circular, or reverse order.', hi: 'नदी परिवहन सस्ता था, इसलिए नदी के किनारे की भूमि की परिवहन लागत कम और लगान अधिक था — हर वलय नदी के साथ एक पट्टी में खिंच गया। वलय न समाप्त हुए, न वृत्ताकार रहे, न उनका क्रम उलटा।' }
  });

  Q.push({
    id: 'g6-q5', unit: 'g6', topic: 'g6-t2', kind: 'pyq',
    q: { en: 'Which one of the following is NOT a criterion used by Whittlesey (1936) to delimit agricultural regions?', hi: 'निम्नलिखित में से कौन-सा व्हिटलसी (1936) द्वारा कृषि प्रदेशों के सीमांकन में प्रयुक्त मानदंड नहीं है?' },
    options: [ { en: 'Crop and livestock combination', hi: 'फसल और पशुधन संयोजन' }, { en: 'Climatic conditions', hi: 'जलवायु दशाएँ' }, { en: 'Degree of mechanisation', hi: 'यंत्रीकरण की मात्रा' }, { en: 'Types and association of buildings', hi: 'भवनों के प्रकार और संगति' } ],
    answer: 1,
    explain: { en: 'Whittlesey’s five criteria describe the farming system itself: crop–livestock combination, intensity of land use, processing and marketing, mechanisation, and buildings. Climate is not among them (trick “CIPMB” has no C for climate — C is for crops).', hi: 'व्हिटलसी के पाँच मानदंड स्वयं कृषि प्रणाली का वर्णन करते हैं: फसल–पशुधन संयोजन, भूमि उपयोग की गहनता, प्रसंस्करण और विपणन, यंत्रीकरण, और भवन। जलवायु इनमें नहीं है ("CIPMB" में C = Crops, Climate नहीं)।' }
  });

  Q.push({
    id: 'g6-q6', unit: 'g6', topic: 'g6-t2', kind: 'pyq',
    q: { en: 'Match List-I (Local name of shifting cultivation) with List-II (Country):<br>List-I: A. Milpa  B. Ladang  C. Roca  D. Jhum<br>List-II: i. Brazil  ii. India  iii. Mexico  iv. Malaysia', hi: 'सूची-I (स्थानांतरी कृषि का स्थानीय नाम) को सूची-II (देश) से सुमेलित कीजिए:<br>सूची-I: A. मिल्पा  B. लदांग  C. रोका  D. झूम<br>सूची-II: i. ब्राज़ील  ii. भारत  iii. मेक्सिको  iv. मलेशिया' },
    options: [ 'A-iii, B-iv, C-i, D-ii', 'A-iv, B-iii, C-i, D-ii', 'A-iii, B-i, C-iv, D-ii', 'A-i, B-iv, C-iii, D-ii' ],
    answer: 0,
    explain: { en: 'Milpa = Mexico/Central America, Ladang = Malaysia/Indonesia, Roca = Brazil, Jhum = NE India. Option 2 swaps Milpa and Ladang; option 3 swaps Ladang and Roca; option 4 swaps Milpa and Roca.', hi: 'मिल्पा = मेक्सिको/मध्य अमेरिका, लदांग = मलेशिया/इंडोनेशिया, रोका = ब्राज़ील, झूम = पूर्वोत्तर भारत। विकल्प 2 में मिल्पा और लदांग उलटे हैं; विकल्प 3 में लदांग और रोका; विकल्प 4 में मिल्पा और रोका।' }
  });

  Q.push({
    id: 'g6-q7', unit: 'g6', topic: 'g6-t2', kind: 'practice',
    q: { en: 'How many major agricultural regions of the world did Whittlesey identify?', hi: 'व्हिटलसी ने विश्व के कितने प्रमुख कृषि प्रदेश पहचाने?' },
    options: [ '9', '11', '13', '15' ],
    answer: 2,
    explain: { en: 'Whittlesey (1936) identified 13 agricultural regions using 5 criteria. 15 is the number of agro-climatic regions of India made by the Planning Commission — a different classification.', hi: 'व्हिटलसी (1936) ने 5 मानदंडों से 13 कृषि प्रदेश पहचाने। 15 योजना आयोग द्वारा बनाए भारत के कृषि-जलवायु प्रदेशों की संख्या है — एक अलग वर्गीकरण।' }
  });

  Q.push({
    id: 'g6-q8', unit: 'g6', topic: 'g6-t3', kind: 'pyq',
    q: { en: 'According to Weber, if the material index of an industry is greater than 1, the industry will tend to locate:', hi: 'वेबर के अनुसार, यदि किसी उद्योग का पदार्थ सूचकांक 1 से अधिक है, तो उद्योग की प्रवृत्ति कहाँ स्थापित होने की होगी?' },
    options: [ { en: 'Near the market', hi: 'बाज़ार के निकट' }, { en: 'Anywhere between source and market', hi: 'स्रोत और बाज़ार के बीच कहीं भी' }, { en: 'Near the source of raw material', hi: 'कच्चे माल के स्रोत के निकट' }, { en: 'Near the source of cheap labour only', hi: 'केवल सस्ते श्रम के स्रोत के निकट' } ],
    answer: 2,
    explain: { en: 'MI = weight of localised materials ÷ weight of product. MI > 1 means raw materials are heavier than the product (weight is lost), so it is cheaper to process at the source. MI < 1 → market; MI = 1 → anywhere along the route. Labour is a separate deviation factor, not decided by MI.', hi: 'MI = स्थानीयकृत पदार्थों का भार ÷ उत्पाद का भार। MI > 1 का अर्थ है कच्चा माल उत्पाद से भारी है (भार घटता है), इसलिए स्रोत पर ही प्रसंस्करण सस्ता है। MI < 1 → बाज़ार; MI = 1 → मार्ग पर कहीं भी। श्रम अलग विचलन कारक है, MI से तय नहीं होता।' }
  });

  Q.push({
    id: 'g6-q9', unit: 'g6', topic: 'g6-t3', kind: 'pyq',
    q: { en: 'Match List-I (Theorist) with List-II (Approach/concept):<br>List-I: A. Alfred Weber  B. August Lösch  C. D.M. Smith  D. Allan Pred<br>List-II: i. Spatial margins of profitability  ii. Behavioural matrix  iii. Least-cost location  iv. Maximum profit / market area', hi: 'सूची-I (सिद्धांतकार) को सूची-II (दृष्टिकोण/संकल्पना) से सुमेलित कीजिए:<br>सूची-I: A. अल्फ्रेड वेबर  B. ऑगस्ट लॉश  C. डी.एम. स्मिथ  D. एलन प्रेड<br>सूची-II: i. लाभप्रदता की स्थानिक सीमाएँ  ii. व्यवहारपरक आव्यूह  iii. न्यूनतम लागत अवस्थिति  iv. अधिकतम लाभ / बाज़ार क्षेत्र' },
    options: [ 'A-iv, B-iii, C-i, D-ii', 'A-iii, B-iv, C-ii, D-i', 'A-iii, B-i, C-iv, D-ii', 'A-iii, B-iv, C-i, D-ii' ],
    answer: 3,
    explain: { en: '“Weber was Cheap (least cost), Lösch loved Profit (market area), Smith set Margins, Pred = behaviour.” Option 1 swaps Weber and Lösch; option 2 swaps Smith and Pred; option 3 swaps Lösch and Smith.', hi: '"वेबर = सस्ता (न्यूनतम लागत), लॉश = लाभ (बाज़ार क्षेत्र), स्मिथ = सीमाएँ, प्रेड = व्यवहार।" विकल्प 1 में वेबर और लॉश उलटे हैं; विकल्प 2 में स्मिथ और प्रेड; विकल्प 3 में लॉश और स्मिथ।' }
  });

  Q.push({
    id: 'g6-q10', unit: 'g6', topic: 'g6-t3', kind: 'pyq',
    q: { en: 'Assertion (A): Sugar mills in India are generally located in sugarcane-growing areas.<br>Reason (R): Sugarcane is a weight-losing raw material and its sucrose content falls quickly after harvesting.', hi: 'अभिकथन (A): भारत में चीनी मिलें प्रायः गन्ना उत्पादक क्षेत्रों में स्थित होती हैं।<br>कारण (R): गन्ना भार-ह्रासी कच्चा माल है और कटाई के बाद इसकी सुक्रोज़ मात्रा जल्दी घटती है।' },
    options: AR,
    answer: 0,
    explain: { en: 'Both are true and R explains A. Cane loses most of its weight as bagasse and water (MI much greater than 1), and it must be crushed within about a day to keep sugar content — so mills sit in cane fields of UP, Maharashtra, Karnataka.', hi: 'दोनों सही हैं और R, A को समझाता है। गन्ना अपना अधिकांश भार खोई और पानी के रूप में खोता है (MI 1 से बहुत अधिक), और चीनी मात्रा बचाने के लिए लगभग एक दिन में पेरना ज़रूरी है — इसलिए मिलें उ.प्र., महाराष्ट्र, कर्नाटक के गन्ना क्षेत्रों में हैं।' }
  });

  Q.push({
    id: 'g6-q11', unit: 'g6', topic: 'g6-t3', kind: 'practice',
    q: { en: 'In Weber’s theory, an “isodapane” is a line joining points of equal:', hi: 'वेबर के सिद्धांत में "आइसोडापेन (Isodapane)" समान किसको मिलाने वाली रेखा है?' },
    options: [ { en: 'Labour cost', hi: 'श्रम लागत' }, { en: 'Total transport cost', hi: 'कुल परिवहन लागत' }, { en: 'Market demand', hi: 'बाज़ार माँग' }, { en: 'Production cost of raw material', hi: 'कच्चे माल की उत्पादन लागत' } ],
    answer: 1,
    explain: { en: 'Isodapanes join points of equal TOTAL transport cost (raw materials in + product out). The critical isodapane is the one where extra transport cost equals labour savings. Lines of equal transport cost from a single source are called isotims — not isodapanes. Demand and labour cost are not what isodapanes show.', hi: 'आइसोडापेन समान कुल परिवहन लागत (कच्चा माल लाना + उत्पाद भेजना) वाले बिंदुओं को मिलाती है। क्रांतिक आइसोडापेन वह है जहाँ अतिरिक्त परिवहन लागत श्रम बचत के बराबर हो। एक ही स्रोत से समान परिवहन लागत की रेखाएँ आइसोटिम कहलाती हैं — आइसोडापेन नहीं। माँग और श्रम लागत आइसोडापेन नहीं दिखाती।' }
  });

  Q.push({
    id: 'g6-q12', unit: 'g6', topic: 'g6-t3', kind: 'pyq',
    q: { en: 'Which one of the following concepts is NOT associated with E.M. Hoover’s work on location?', hi: 'निम्नलिखित में से कौन-सी संकल्पना ई.एम. हूवर के अवस्थिति संबंधी कार्य से संबद्ध नहीं है?' },
    options: [ { en: 'Terminal costs', hi: 'अंतस्थ लागत' }, { en: 'Line-haul costs', hi: 'मार्ग लागत' }, { en: 'Break-of-bulk points', hi: 'माल-विभंजन बिंदु' }, { en: 'Demand cone', hi: 'माँग शंकु' } ],
    answer: 3,
    explain: { en: 'The demand cone belongs to Lösch’s market-area theory (demand falls with distance from the plant). Hoover analysed transport cost structure: fixed terminal costs, distance-based line-haul costs, tapering freight rates, and the advantage of break-of-bulk points like ports.', hi: 'माँग शंकु लॉश के बाज़ार-क्षेत्र सिद्धांत का है (संयंत्र से दूरी के साथ माँग घटती है)। हूवर ने परिवहन लागत संरचना का विश्लेषण किया: स्थिर अंतस्थ लागत, दूरी-आधारित मार्ग लागत, घटती भाड़ा दरें, और बंदरगाह जैसे माल-विभंजन बिंदुओं का लाभ।' }
  });

  Q.push({
    id: 'g6-q13', unit: 'g6', topic: 'g6-t4', kind: 'pyq',
    q: { en: 'Arrange the following theories of regional development in chronological order:<br>a. Core–periphery model (Friedmann)<br>b. Cumulative causation (Myrdal)<br>c. Growth pole (Perroux)<br>d. Unbalanced growth (Hirschman)', hi: 'प्रादेशिक विकास के निम्नलिखित सिद्धांतों को कालक्रम में व्यवस्थित कीजिए:<br>a. क्रोड–परिधि मॉडल (फ्रीडमैन)<br>b. संचयी कारणता (मिर्डल)<br>c. विकास ध्रुव (पेरू)<br>d. असंतुलित विकास (हर्शमैन)' },
    options: [ 'b, c, d, a', 'c, d, b, a', 'c, b, d, a', 'c, b, a, d' ],
    answer: 2,
    explain: { en: 'Perroux 1955 (c) → Myrdal 1957 (b) → Hirschman 1958 (d) → Friedmann 1966 (a). Trick “Pa-Ma-Hi … Fri”. Option 2 puts Hirschman before Myrdal — they are one year apart, Myrdal first.', hi: 'पेरू 1955 (c) → मिर्डल 1957 (b) → हर्शमैन 1958 (d) → फ्रीडमैन 1966 (a)। ट्रिक "Pa-Ma-Hi … Fri"। विकल्प 2 हर्शमैन को मिर्डल से पहले रखता है — दोनों में एक वर्ष का अंतर है, मिर्डल पहले।' }
  });

  Q.push({
    id: 'g6-q14', unit: 'g6', topic: 'g6-t4', kind: 'pyq',
    q: { en: 'Match List-I (Thinker) with List-II (Concept):<br>List-I: A. G. Myrdal  B. A.O. Hirschman  C. F. Perroux  D. W.W. Rostow<br>List-II: i. Take-off  ii. Propulsive industry  iii. Backwash effect  iv. Trickling-down effect', hi: 'सूची-I (विचारक) को सूची-II (संकल्पना) से सुमेलित कीजिए:<br>सूची-I: A. जी. मिर्डल  B. ए.ओ. हर्शमैन  C. एफ. पेरू  D. डब्ल्यू.डब्ल्यू. रोस्टो<br>सूची-II: i. उड़ान (Take-off)  ii. प्रेरक उद्योग  iii. प्रतिक्षेप प्रभाव  iv. रिसाव प्रभाव' },
    options: [ 'A-iii, B-iv, C-ii, D-i', 'A-iv, B-iii, C-ii, D-i', 'A-iii, B-ii, C-iv, D-i', 'A-iii, B-iv, C-i, D-ii' ],
    answer: 0,
    explain: { en: 'Myrdal = backwash (pessimist), Hirschman = trickle-down (optimist), Perroux = propulsive industry at the growth pole, Rostow = take-off stage. Option 2 swaps Myrdal and Hirschman — the most common trap.', hi: 'मिर्डल = प्रतिक्षेप (निराशावादी), हर्शमैन = रिसाव (आशावादी), पेरू = विकास ध्रुव पर प्रेरक उद्योग, रोस्टो = उड़ान अवस्था। विकल्प 2 में मिर्डल और हर्शमैन उलटे हैं — सबसे आम जाल।' }
  });

  Q.push({
    id: 'g6-q15', unit: 'g6', topic: 'g6-t4', kind: 'pyq',
    q: { en: 'Assertion (A): Myrdal held that free market forces automatically reduce regional inequalities.<br>Reason (R): According to Myrdal, backwash effects are generally stronger than spread effects.', hi: 'अभिकथन (A): मिर्डल का मत था कि मुक्त बाज़ार शक्तियाँ स्वतः प्रादेशिक असमानताएँ घटा देती हैं।<br>कारण (R): मिर्डल के अनुसार प्रतिक्षेप प्रभाव सामान्यतः प्रसार प्रभावों से अधिक प्रबल होते हैं।' },
    options: AR,
    answer: 3,
    explain: { en: 'A is false: Myrdal said the opposite — market forces INCREASE inequality, so the state must intervene. R is true: backwash (capital, skilled people drained from poor regions) usually beats spread. In fact R is the reason why A is wrong.', hi: 'A गलत है: मिर्डल ने उलटा कहा — बाज़ार शक्तियाँ असमानता बढ़ाती हैं, इसलिए राज्य को हस्तक्षेप करना चाहिए। R सही है: प्रतिक्षेप (गरीब प्रदेशों से पूँजी, कुशल लोगों का निकलना) प्रायः प्रसार से अधिक होता है। वास्तव में R ही कारण है कि A गलत है।' }
  });

  Q.push({
    id: 'g6-q16', unit: 'g6', topic: 'g6-t4', kind: 'practice',
    q: { en: 'Arrange Rostow’s stages of economic growth in the correct sequence:<br>a. Take-off<br>b. Drive to maturity<br>c. Preconditions for take-off<br>d. Age of high mass consumption<br>e. Traditional society', hi: 'रोस्टो की आर्थिक विकास की अवस्थाओं को सही क्रम में व्यवस्थित कीजिए:<br>a. उड़ान (Take-off)<br>b. परिपक्वता की ओर अभियान<br>c. उड़ान की पूर्व-शर्तें<br>d. उच्च सामूहिक उपभोग का युग<br>e. पारंपरिक समाज' },
    options: [ 'e, a, c, b, d', 'c, e, a, b, d', 'e, c, a, b, d', 'e, c, b, a, d' ],
    answer: 2,
    explain: { en: 'Traditional society → preconditions for take-off → take-off → drive to maturity → age of high mass consumption. Logic: a plane needs preparation before take-off, then it climbs (maturity), then cruises (mass consumption). Option 1 puts take-off before its preconditions; option 4 puts maturity before take-off.', hi: 'पारंपरिक समाज → उड़ान की पूर्व-शर्तें → उड़ान → परिपक्वता की ओर अभियान → उच्च सामूहिक उपभोग का युग। तर्क: विमान को उड़ान से पहले तैयारी चाहिए, फिर वह ऊपर चढ़ता है (परिपक्वता), फिर स्थिर उड़ान (सामूहिक उपभोग)। विकल्प 1 उड़ान को पूर्व-शर्तों से पहले रखता है; विकल्प 4 परिपक्वता को उड़ान से पहले।' }
  });

  Q.push({
    id: 'g6-q17', unit: 'g6', topic: 'g6-t5', kind: 'pyq',
    q: { en: 'NITI Aayog replaced the Planning Commission with effect from:', hi: 'नीति आयोग ने योजना आयोग का स्थान किस तिथि से लिया?' },
    options: [ { en: '1 January 2015', hi: '1 जनवरी 2015' }, { en: '15 August 2014', hi: '15 अगस्त 2014' }, { en: '1 April 2017', hi: '1 अप्रैल 2017' }, { en: '26 January 2016', hi: '26 जनवरी 2016' } ],
    answer: 0,
    explain: { en: 'NITI Aayog was formed on 1 January 2015. The end of planning was announced on 15 August 2014 (Independence Day speech), and 1 April 2017 is when the 12th Plan ended and the plan system closed — both are traps. 26 January 2016 has no link.', hi: 'नीति आयोग 1 जनवरी 2015 को बना। योजना आयोग की समाप्ति की घोषणा 15 अगस्त 2014 (स्वतंत्रता दिवस भाषण) में हुई, और 1 अप्रैल 2017 से 12वीं योजना समाप्त होकर योजना प्रणाली बंद हुई — दोनों जाल हैं। 26 जनवरी 2016 का कोई संबंध नहीं।' }
  });

  Q.push({
    id: 'g6-q18', unit: 'g6', topic: 'g6-t5', kind: 'pyq',
    q: { en: 'Match List-I (Five Year Plan) with List-II (Theme/feature):<br>List-I: A. Second Plan  B. Fourth Plan  C. Eleventh Plan  D. Twelfth Plan<br>List-II: i. Faster and more inclusive growth  ii. Heavy industry — Mahalanobis model  iii. Faster, more inclusive and sustainable growth  iv. Growth with stability; Gadgil formula', hi: 'सूची-I (पंचवर्षीय योजना) को सूची-II (विषय/विशेषता) से सुमेलित कीजिए:<br>सूची-I: A. दूसरी योजना  B. चौथी योजना  C. ग्यारहवीं योजना  D. बारहवीं योजना<br>सूची-II: i. तीव्र और अधिक समावेशी विकास  ii. भारी उद्योग — महालनोबिस मॉडल  iii. तीव्र, अधिक समावेशी और सतत विकास  iv. स्थिरता के साथ विकास; गाडगिल सूत्र' },
    options: [ 'A-ii, B-iv, C-iii, D-i', 'A-ii, B-iv, C-i, D-iii', 'A-iv, B-ii, C-i, D-iii', 'A-ii, B-i, C-iv, D-iii' ],
    answer: 1,
    explain: { en: '2nd = Mahalanobis heavy industry; 4th = growth with stability + Gadgil formula; 11th = faster and more inclusive; 12th adds “sustainable”. Option 1 swaps 11th and 12th — remember S (sustainable) arrives last.', hi: 'दूसरी = महालनोबिस भारी उद्योग; चौथी = स्थिरता के साथ विकास + गाडगिल सूत्र; 11वीं = तीव्र और अधिक समावेशी; 12वीं में "सतत" जुड़ा। विकल्प 1 में 11वीं और 12वीं उलटी हैं — याद रखें "सतत" अंत में आया।' }
  });

  Q.push({
    id: 'g6-q19', unit: 'g6', topic: 'g6-t5', kind: 'pyq',
    q: { en: 'Which one of the following statements regarding planning in India is NOT correct?', hi: 'भारत में नियोजन के संबंध में निम्नलिखित में से कौन-सा कथन सही नहीं है?' },
    options: [ { en: 'The District Planning Committee is provided under Article 243ZD.', hi: 'ज़िला योजना समिति का प्रावधान अनुच्छेद 243ZD में है।' }, { en: 'The 73rd and 74th Constitutional Amendments were passed in 1992.', hi: '73वाँ और 74वाँ संविधान संशोधन 1992 में पारित हुए।' }, { en: 'The Metropolitan Planning Committee is provided under Article 243ZE.', hi: 'महानगर योजना समिति का प्रावधान अनुच्छेद 243ZE में है।' }, { en: 'NITI Aayog allocates plan funds to the states.', hi: 'नीति आयोग राज्यों को योजना निधि आवंटित करता है।' } ],
    answer: 3,
    explain: { en: 'NITI Aayog is an advisory think-tank; unlike the old Planning Commission it does NOT allocate funds to states (devolution is through the Finance Commission and ministries). The other three statements are correct constitutional facts.', hi: 'नीति आयोग एक सलाहकार थिंक-टैंक है; पुराने योजना आयोग के विपरीत यह राज्यों को निधि आवंटित नहीं करता (हस्तांतरण वित्त आयोग और मंत्रालयों के माध्यम से होता है)। बाकी तीनों कथन सही संवैधानिक तथ्य हैं।' }
  });

  Q.push({
    id: 'g6-q20', unit: 'g6', topic: 'g6-t6', kind: 'practice',
    q: { en: 'A transport network has 8 vertices (nodes) and 12 edges (links). Its Beta index is:', hi: 'एक परिवहन जाल में 8 शीर्ष (नोड) और 12 कोर (कड़ियाँ) हैं। इसका बीटा सूचकांक है:' },
    options: [ '0.67', '1.5', '4', '20' ],
    answer: 1,
    explain: { en: 'Beta index = edges ÷ vertices = 12 ÷ 8 = 1.5 (above 1, so the network has circuits). 0.67 is vertices ÷ edges (upside down), 4 is the difference (12 − 8), and 20 is the sum.', hi: 'बीटा सूचकांक = कोर ÷ शीर्ष = 12 ÷ 8 = 1.5 (1 से अधिक, अतः जाल में परिपथ हैं)। 0.67 शीर्ष ÷ कोर (उल्टा) है, 4 अंतर (12 − 8) है, और 20 योग है।' }
  });

  Q.push({
    id: 'g6-q21', unit: 'g6', topic: 'g6-t6', kind: 'practice',
    q: { en: 'The ideal-typical sequence of transport development by Taaffe, Morrill and Gould (1963) was based on the study of:', hi: 'टाफ़, मॉरिल और गूल्ड (1963) का परिवहन विकास का आदर्श-प्रारूपिक क्रम किसके अध्ययन पर आधारित था?' },
    options: [ { en: 'USA and Canada', hi: 'अमेरिका और कनाडा' }, { en: 'India and Pakistan', hi: 'भारत और पाकिस्तान' }, { en: 'Ghana and Nigeria', hi: 'घाना और नाइजीरिया' }, { en: 'Brazil and Argentina', hi: 'ब्राज़ील और अर्जेंटीना' } ],
    answer: 2,
    explain: { en: 'Taaffe, Morrill and Gould studied colonial-era transport growth in Ghana and Nigeria (West Africa), where routes began at scattered ports and pushed inland. The model is often applied elsewhere, but its base was these two countries.', hi: 'टाफ़, मॉरिल और गूल्ड ने घाना और नाइजीरिया (पश्चिम अफ्रीका) में औपनिवेशिक काल के परिवहन विकास का अध्ययन किया, जहाँ मार्ग बिखरे बंदरगाहों से शुरू होकर भीतर गए। मॉडल अन्यत्र भी लागू होता है, पर इसका आधार ये दो देश थे।' }
  });

  Q.push({
    id: 'g6-q22', unit: 'g6', topic: 'g6-t6', kind: 'pyq',
    q: { en: 'Which one of the following is NOT one of Ullman’s bases of spatial interaction?', hi: 'निम्नलिखित में से कौन-सा उलमैन के स्थानिक अन्योन्यक्रिया के आधारों में से नहीं है?' },
    options: [ { en: 'Agglomeration', hi: 'संकेंद्रण' }, { en: 'Complementarity', hi: 'पूरकता' }, { en: 'Intervening opportunity', hi: 'मध्यवर्ती अवसर' }, { en: 'Transferability', hi: 'स्थानांतरणीयता' } ],
    answer: 0,
    explain: { en: 'Ullman (1956) gave three bases — “CIT”: Complementarity (one place has what another needs), Intervening opportunity (no closer alternative), Transferability (movement cost is bearable). Agglomeration is a Weberian location factor, not one of Ullman’s bases.', hi: 'उलमैन (1956) ने तीन आधार दिए — "CIT": पूरकता (एक स्थान के पास वह है जो दूसरे को चाहिए), मध्यवर्ती अवसर (कोई निकट विकल्प नहीं), स्थानांतरणीयता (परिवहन लागत सहनीय)। संकेंद्रण वेबर का अवस्थिति कारक है, उलमैन का आधार नहीं।' }
  });
})();
