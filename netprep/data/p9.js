window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p9',
  paper: 1,
  code: 'Unit IX',
  title: { en: 'People, Development and Environment', hi: 'जन, विकास एवं पर्यावरण' },
  tier: 2,
  weight: { en: '~5 questions', hi: '~5 प्रश्न' },
  hours: 2.5,
  overview: {
    en: 'This unit overlaps strongly with Geography: development goals (MDGs/SDGs), human–environment interaction, pollution and its health effects, climate change and international agreements, natural hazards and disaster risk reduction, energy and India’s climate missions. NTA asks direct facts, chronology of conventions and match-the-following on pollutants and diseases.',
    hi: 'यह इकाई भूगोल से बहुत मेल खाती है: विकास लक्ष्य (MDGs/SDGs), मानव–पर्यावरण अंतःक्रिया, प्रदूषण और स्वास्थ्य पर प्रभाव, जलवायु परिवर्तन और अंतरराष्ट्रीय समझौते, प्राकृतिक आपदाएँ और आपदा जोखिम न्यूनीकरण, ऊर्जा और भारत के जलवायु मिशन। NTA सीधे तथ्य, सम्मेलनों का कालक्रम, और प्रदूषक–रोग का मिलान पूछता है।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'UN General Assembly Resolution 70/1 — Transforming our World: the 2030 Agenda for Sustainable Development', 'Sendai Framework for Disaster Risk Reduction 2015–2030 (UNDRR)', 'CPCB — National Ambient Air Quality Standards (2009) and Noise Pollution (Regulation and Control) Rules, 2000', 'National Action Plan on Climate Change (2008), Government of India', 'UNFCCC — Kyoto Protocol and Paris Agreement texts'],
  topics: [
    {
      id: 'p9-t1',
      title: { en: 'Development Goals and Human–Environment Interaction', hi: 'विकास लक्ष्य एवं मानव–पर्यावरण अंतःक्रिया' },
      concept: {
        en: '<p><b>Human–environment interaction</b>: <b>Environmental determinism</b> (Ratzel, Ellen Semple — nature controls humans); <b>Possibilism</b> (Vidal de la Blache, Lucien Febvre — humans choose among possibilities); <b>Neo-determinism / stop-and-go determinism</b> (Griffith Taylor — humans can modify nature within limits). Rapid population growth, urbanisation and industrialisation increase pressure on resources.</p><p><b>Sustainable development</b>: “development that meets the needs of the present without compromising the ability of future generations to meet their own needs” — Brundtland Commission report <i>Our Common Future</i> (1987).</p><p><b>MDGs</b> (Millennium Development Goals): 8 goals adopted after the UN Millennium Summit (2000), for 2000–2015 — poverty and hunger, universal primary education, gender equality, child mortality, maternal health, HIV/AIDS–malaria, environmental sustainability, global partnership.</p><p><b>SDGs</b> (Sustainable Development Goals): 17 goals and 169 targets, adopted by the UN General Assembly in September 2015 as the <i>2030 Agenda</i>, for 2016–2030. They apply to all countries and follow the principle “leave no one behind”.</p>',
        hi: '<p><b>मानव–पर्यावरण अंतःक्रिया</b>: <b>पर्यावरणीय निश्चयवाद (Determinism)</b> (रैटज़ेल, एलेन सेम्पल — प्रकृति मनुष्य को नियंत्रित करती है); <b>संभववाद (Possibilism)</b> (विडाल डी ला ब्लाश, लूसियन फ़ेब्रे — मनुष्य संभावनाओं में से चुनता है); <b>नव-निश्चयवाद / रुको और जाओ निश्चयवाद</b> (ग्रिफ़िथ टेलर — मनुष्य सीमाओं में रहकर प्रकृति को बदल सकता है)। तीव्र जनसंख्या वृद्धि, नगरीकरण और औद्योगीकरण संसाधनों पर दबाव बढ़ाते हैं।</p><p><b>सतत विकास (Sustainable development)</b>: “ऐसा विकास जो भावी पीढ़ियों की अपनी आवश्यकताएँ पूरी करने की क्षमता से समझौता किए बिना वर्तमान की आवश्यकताएँ पूरी करे” — ब्रंटलैंड आयोग की रिपोर्ट <i>Our Common Future</i> (1987)।</p><p><b>MDGs</b> (सहस्राब्दी विकास लक्ष्य): संयुक्त राष्ट्र सहस्राब्दी शिखर सम्मेलन (2000) के बाद अपनाए गए 8 लक्ष्य, 2000–2015 के लिए — गरीबी और भूख, सार्वभौमिक प्राथमिक शिक्षा, लैंगिक समानता, शिशु मृत्यु दर, मातृ स्वास्थ्य, HIV/AIDS–मलेरिया, पर्यावरणीय स्थिरता, वैश्विक साझेदारी।</p><p><b>SDGs</b> (सतत विकास लक्ष्य): 17 लक्ष्य और 169 उप-लक्ष्य (Targets), सितंबर 2015 में संयुक्त राष्ट्र महासभा द्वारा <i>2030 एजेंडा</i> के रूप में अपनाए गए, 2016–2030 के लिए। ये सभी देशों पर लागू हैं और “कोई पीछे न छूटे (Leave no one behind)” सिद्धांत पर आधारित हैं।</p>'
      },
      keyPoints: [
        { en: 'MDGs: 8 goals, 2000–2015. SDGs: 17 goals, 169 targets, 2016–2030.', hi: 'MDGs: 8 लक्ष्य, 2000–2015। SDGs: 17 लक्ष्य, 169 उप-लक्ष्य, 2016–2030।' },
        { en: 'SDG 1 No Poverty; 2 Zero Hunger; 3 Good Health & Well-being; 4 Quality Education; 5 Gender Equality; 6 Clean Water & Sanitation.', hi: 'SDG 1 गरीबी उन्मूलन; 2 शून्य भुखमरी; 3 उत्तम स्वास्थ्य एवं कल्याण; 4 गुणवत्तापूर्ण शिक्षा; 5 लैंगिक समानता; 6 स्वच्छ जल एवं स्वच्छता।' },
        { en: 'SDG 7 Affordable & Clean Energy; 8 Decent Work & Economic Growth; 9 Industry, Innovation & Infrastructure; 10 Reduced Inequalities; 11 Sustainable Cities & Communities.', hi: 'SDG 7 सस्ती एवं स्वच्छ ऊर्जा; 8 सभ्य कार्य एवं आर्थिक वृद्धि; 9 उद्योग, नवाचार एवं अवसंरचना; 10 असमानता में कमी; 11 सतत शहर एवं समुदाय।' },
        { en: 'SDG 12 Responsible Consumption & Production; 13 Climate Action; 14 Life Below Water; 15 Life on Land; 16 Peace, Justice & Strong Institutions; 17 Partnerships for the Goals.', hi: 'SDG 12 उत्तरदायी उपभोग एवं उत्पादन; 13 जलवायु कार्रवाई; 14 जल के नीचे जीवन; 15 थल पर जीवन; 16 शांति, न्याय एवं सशक्त संस्थाएँ; 17 लक्ष्यों हेतु साझेदारी।' },
        { en: 'Brundtland Report “Our Common Future” (1987) defined sustainable development.', hi: 'ब्रंटलैंड रिपोर्ट “Our Common Future” (1987) ने सतत विकास को परिभाषित किया।' },
        { en: 'In India, NITI Aayog publishes the SDG India Index to track states’ progress.', hi: 'भारत में नीति आयोग राज्यों की प्रगति मापने हेतु SDG इंडिया इंडेक्स प्रकाशित करता है।' },
        { en: 'Determinism – Ratzel/Semple; Possibilism – Vidal de la Blache; Stop-and-go determinism – Griffith Taylor.', hi: 'निश्चयवाद – रैटज़ेल/सेम्पल; संभववाद – विडाल डी ला ब्लाश; रुको और जाओ निश्चयवाद – ग्रिफ़िथ टेलर।' }
      ],
      example: {
        en: 'Swachh Bharat Mission supports SDG 6 (sanitation); Ujjwala (LPG for poor households) supports SDG 7 and SDG 3 by cutting indoor air pollution from chulhas.',
        hi: 'स्वच्छ भारत मिशन SDG 6 (स्वच्छता) में सहायक है; उज्ज्वला (गरीब परिवारों को LPG) चूल्हे के घरेलू वायु प्रदूषण को घटाकर SDG 7 और SDG 3 में सहायक है।'
      },
      table: {
        title: 'MDGs vs SDGs',
        head: ['', 'MDGs', 'SDGs'],
        rows: [
          ['Number of goals', '8', '17 (169 targets)'],
          ['Period', '2000–2015', '2016–2030'],
          ['Applies to', 'Mainly developing countries', 'All countries'],
          ['Adopted', 'After Millennium Summit 2000', 'UNGA, September 2015']
        ]
      },
      trick: {
        en: 'SDG 13 = Climate (13 is “unlucky” — climate crisis); SDG 14 water then 15 land (sea first, then land); SDG 4 = Education (4 walls of a classroom).',
        hi: 'SDG 13 = जलवायु (13 “अशुभ” — जलवायु संकट); SDG 14 जल फिर 15 थल (पहले समुद्र, फिर भूमि); SDG 4 = शिक्षा (कक्षा की 4 दीवारें)।'
      },
      mindmap: {
        label: 'People & Development',
        children: [
          { label: 'Thought', children: [{ label: 'Determinism' }, { label: 'Possibilism' }, { label: 'Neo-determinism' }] },
          { label: 'Sustainable development', children: [{ label: 'Brundtland 1987' }] },
          { label: 'MDGs', children: [{ label: '8 goals, 2000–2015' }] },
          { label: 'SDGs', children: [{ label: '17 goals, 169 targets, 2030' }] }
        ]
      },
      asked: {
        en: 'Asked as: number of SDGs/targets, which goal number deals with what, MDG vs SDG periods, and the Brundtland definition.',
        hi: 'ऐसे पूछा जाता है: SDGs/उप-लक्ष्यों की संख्या, कौन-सा लक्ष्य किस विषय से है, MDG बनाम SDG अवधि, और ब्रंटलैंड परिभाषा।'
      }
    },
    {
      id: 'p9-t2',
      title: { en: 'Pollution, Air Quality Standards and Health', hi: 'प्रदूषण, वायु गुणवत्ता मानक एवं स्वास्थ्य' },
      concept: {
        en: '<p><b>Air pollution</b>: primary pollutants are emitted directly (SO₂, NOx, CO, particulate matter); secondary pollutants form in the air (ground-level ozone, smog, acid rain). Sources: vehicles, thermal power plants, industry, crop-residue burning, construction dust, household biomass burning.</p><p><b>NAAQS (2009)</b> in India cover <b>12 pollutants</b>: SO₂, NO₂, PM₁₀, PM₂.₅, O₃, Pb (lead), CO, NH₃ (ammonia), benzene, benzo(a)pyrene, arsenic and nickel. The <b>National Air Quality Index</b> (2014) uses 8 pollutants (PM₁₀, PM₂.₅, NO₂, SO₂, CO, O₃, NH₃, Pb) and six categories: Good (0–50), Satisfactory (51–100), Moderately polluted (101–200), Poor (201–300), Very poor (301–400), Severe (401–500).</p><p><b>Water pollution</b>: sewage (high BOD), industrial effluents (heavy metals), agricultural run-off (nitrates, phosphates → eutrophication). <b>Soil pollution</b>: pesticides, fertilisers, solid and e-waste. <b>Noise pollution</b>: measured in decibels dB(A); Noise Pollution (Regulation and Control) Rules, 2000.</p><p><b>Health effects</b>: Minamata disease (mercury), Itai-itai (cadmium), blue baby syndrome (nitrate in water), fluorosis (fluoride), arsenicosis/black-foot disease (arsenic), silicosis (silica dust), asbestosis (asbestos), respiratory and heart diseases (PM₂.₅). Bhopal gas tragedy (1984): methyl isocyanate (MIC) leak.</p>',
        hi: '<p><b>वायु प्रदूषण</b>: प्राथमिक प्रदूषक सीधे उत्सर्जित होते हैं (SO₂, NOx, CO, कणीय पदार्थ); द्वितीयक प्रदूषक वायु में बनते हैं (भू-स्तरीय ओज़ोन, धूम-कोहरा/स्मॉग, अम्ल वर्षा)। स्रोत: वाहन, ताप विद्युत संयंत्र, उद्योग, पराली जलाना, निर्माण धूल, घरेलू जैव-ईंधन।</p><p>भारत के <b>NAAQS (2009)</b> में <b>12 प्रदूषक</b> हैं: SO₂, NO₂, PM₁₀, PM₂.₅, O₃, Pb (सीसा), CO, NH₃ (अमोनिया), बेंज़ीन, बेंज़ो(a)पाइरीन, आर्सेनिक और निकल। <b>राष्ट्रीय वायु गुणवत्ता सूचकांक (AQI)</b> (2014) में 8 प्रदूषक (PM₁₀, PM₂.₅, NO₂, SO₂, CO, O₃, NH₃, Pb) और छह श्रेणियाँ हैं: अच्छा (0–50), संतोषजनक (51–100), मध्यम प्रदूषित (101–200), खराब (201–300), बहुत खराब (301–400), गंभीर (401–500)।</p><p><b>जल प्रदूषण</b>: सीवेज (उच्च BOD), औद्योगिक बहिःस्राव (भारी धातुएँ), कृषि अपवाह (नाइट्रेट, फ़ॉस्फ़ेट → सुपोषण/Eutrophication)। <b>मृदा प्रदूषण</b>: कीटनाशक, उर्वरक, ठोस एवं ई-कचरा। <b>ध्वनि प्रदूषण</b>: डेसिबल dB(A) में मापा जाता है; ध्वनि प्रदूषण (विनियमन एवं नियंत्रण) नियम, 2000।</p><p><b>स्वास्थ्य प्रभाव</b>: मिनामाटा रोग (पारा), इटाई-इटाई (कैडमियम), ब्लू बेबी सिंड्रोम (जल में नाइट्रेट), फ़्लोरोसिस (फ़्लोराइड), आर्सेनिकोसिस/ब्लैक-फ़ुट रोग (आर्सेनिक), सिलिकोसिस (सिलिका धूल), एस्बेस्टोसिस (एस्बेस्टस), श्वसन व हृदय रोग (PM₂.₅)। भोपाल गैस त्रासदी (1984): मिथाइल आइसोसाइनेट (MIC) का रिसाव।</p>'
      },
      keyPoints: [
        { en: 'NAAQS 2009: 12 pollutants; AQI 2014: 8 pollutants, 6 categories.', hi: 'NAAQS 2009: 12 प्रदूषक; AQI 2014: 8 प्रदूषक, 6 श्रेणियाँ।' },
        { en: 'Mercury is NOT among the 12 NAAQS pollutants; arsenic, nickel and lead are.', hi: 'पारा (Mercury) NAAQS के 12 प्रदूषकों में नहीं है; आर्सेनिक, निकल और सीसा हैं।' },
        { en: 'Ground-level ozone is a secondary pollutant formed from NOx + VOCs in sunlight (photochemical smog).', hi: 'भू-स्तरीय ओज़ोन द्वितीयक प्रदूषक है, जो सूर्यप्रकाश में NOx + VOCs से बनता है (प्रकाश-रासायनिक धूम-कोहरा)।' },
        { en: 'High BOD means more organic pollution and less dissolved oxygen.', hi: 'उच्च BOD का अर्थ है अधिक कार्बनिक प्रदूषण और कम घुलित ऑक्सीजन।' },
        { en: 'Ambient noise limits (day/night, dB(A)): Industrial 75/70, Commercial 65/55, Residential 55/45, Silence zone 50/40.', hi: 'परिवेशी ध्वनि सीमा (दिन/रात, dB(A)): औद्योगिक 75/70, वाणिज्यिक 65/55, आवासीय 55/45, शांत क्षेत्र 50/40।' },
        { en: 'Acid rain is caused mainly by SO₂ and NOx; the Taj Mahal’s marble yellowing is linked to air pollution.', hi: 'अम्ल वर्षा मुख्यतः SO₂ और NOx से होती है; ताजमहल के संगमरमर का पीलापन वायु प्रदूषण से जुड़ा है।' },
        { en: 'Bhopal gas tragedy (December 1984) — methyl isocyanate from the Union Carbide plant.', hi: 'भोपाल गैस त्रासदी (दिसंबर 1984) — यूनियन कार्बाइड संयंत्र से मिथाइल आइसोसाइनेट।' }
      ],
      example: {
        en: 'Delhi’s winter smog combines vehicle and industrial emissions, crop-residue burning in Punjab–Haryana and temperature inversion; AQI often reaches the “severe” category.',
        hi: 'दिल्ली का शीतकालीन स्मॉग वाहन व औद्योगिक उत्सर्जन, पंजाब–हरियाणा में पराली जलाने और तापमान व्युत्क्रमण का मिश्रित परिणाम है; AQI प्रायः “गंभीर” श्रेणी तक पहुँचता है।'
      },
      table: {
        title: 'Pollutant – disease',
        head: ['Pollutant', 'Disease / effect'],
        rows: [
          ['Mercury', 'Minamata disease'],
          ['Cadmium', 'Itai-itai disease'],
          ['Nitrate (water)', 'Blue baby syndrome (methaemoglobinaemia)'],
          ['Fluoride', 'Fluorosis'],
          ['Arsenic', 'Arsenicosis, black-foot disease'],
          ['Silica dust', 'Silicosis'],
          ['Asbestos', 'Asbestosis'],
          ['Lead', 'Nervous system damage, anaemia']
        ]
      },
      trick: {
        en: '“Mad Cats In Blue Flats”: Minamata–Mercury, Cadmium–Itai-itai, Blue baby–nitrate, Fluorosis–Fluoride.',
        hi: '“मि-पा, इ-कै, ब्लू-ना, फ़्लो-फ़्लो”: मिनामाटा–पारा, इटाई–कैडमियम, ब्लू बेबी–नाइट्रेट, फ़्लोरोसिस–फ़्लोराइड।'
      },
      mindmap: {
        label: 'Pollution',
        children: [
          { label: 'Air', children: [{ label: 'NAAQS 12, AQI 8' }, { label: 'Primary vs secondary' }] },
          { label: 'Water', children: [{ label: 'BOD, eutrophication' }, { label: 'Heavy metals' }] },
          { label: 'Soil', children: [{ label: 'Pesticides, e-waste' }] },
          { label: 'Noise', children: [{ label: 'dB(A); Rules 2000' }] },
          { label: 'Health', children: [{ label: 'Minamata, Itai-itai, fluorosis' }] }
        ]
      },
      asked: {
        en: 'Asked as: “which is NOT in NAAQS”, match pollutant with disease, AQI categories, primary vs secondary pollutant (often Assertion–Reason).',
        hi: 'ऐसे पूछा जाता है: “कौन NAAQS में नहीं है”, प्रदूषक–रोग मिलान, AQI श्रेणियाँ, प्राथमिक बनाम द्वितीयक प्रदूषक (प्रायः अभिकथन–कारण)।'
      }
    },
    {
      id: 'p9-t3',
      title: { en: 'Climate Change and International Environmental Agreements', hi: 'जलवायु परिवर्तन एवं अंतरराष्ट्रीय पर्यावरण समझौते' },
      concept: {
        en: '<p><b>Climate change</b>: long-term change in climate, now driven mainly by greenhouse gases (GHGs) from fossil fuels and land-use change. Kyoto basket of six GHGs: CO₂, CH₄, N₂O, HFCs, PFCs, SF₆ (NF₃ added later by the Doha Amendment). Ozone depletion in the stratosphere is a different problem, caused mainly by CFCs.</p><ul><li><b>Stockholm 1972</b> — UN Conference on the Human Environment; led to UNEP; 5 June = World Environment Day.</li><li><b>Vienna Convention 1985</b> and <b>Montreal Protocol 1987</b> — protect the ozone layer by phasing out ozone-depleting substances (CFCs etc.). <b>Kigali Amendment 2016</b> — phase-down of HFCs.</li><li><b>Brundtland Report 1987</b> — sustainable development.</li><li><b>Rio Earth Summit 1992</b> (UNCED) — Agenda 21, Rio Declaration, Forest Principles; UNFCCC and CBD opened for signature.</li><li><b>Kyoto Protocol 1997</b> (COP3) — legally binding emission cuts for developed (Annex I) countries; in force 2005; first commitment period 2008–2012; market mechanisms (CDM, emissions trading, joint implementation).</li><li><b>Rio+20 2012</b> — “The Future We Want”; started the SDG process.</li><li><b>Paris Agreement 2015</b> (COP21) — keep warming well below 2°C and pursue 1.5°C above pre-industrial levels; all countries submit Nationally Determined Contributions (NDCs).</li></ul><p><b>India’s commitments</b>: updated NDC (2022) — reduce emissions intensity of GDP by 45% by 2030 from the 2005 level and about 50% of installed electric power capacity from non-fossil sources by 2030; net-zero target by 2070 (announced at COP26, Glasgow, 2021).</p>',
        hi: '<p><b>जलवायु परिवर्तन</b>: जलवायु में दीर्घकालिक बदलाव, जो अब मुख्यतः जीवाश्म ईंधन और भूमि-उपयोग परिवर्तन से निकली ग्रीनहाउस गैसों (GHGs) के कारण है। क्योटो की छह GHGs: CO₂, CH₄, N₂O, HFCs, PFCs, SF₆ (बाद में दोहा संशोधन द्वारा NF₃ जोड़ी गई)। समतापमंडल में ओज़ोन क्षरण अलग समस्या है, जो मुख्यतः CFCs से होती है।</p><ul><li><b>स्टॉकहोम 1972</b> — मानव पर्यावरण पर संयुक्त राष्ट्र सम्मेलन; UNEP की स्थापना; 5 जून = विश्व पर्यावरण दिवस।</li><li><b>वियना अभिसमय 1985</b> और <b>मॉन्ट्रियल प्रोटोकॉल 1987</b> — ओज़ोन-क्षयकारी पदार्थों (CFCs आदि) को समाप्त कर ओज़ोन परत की रक्षा। <b>किगाली संशोधन 2016</b> — HFCs में चरणबद्ध कमी।</li><li><b>ब्रंटलैंड रिपोर्ट 1987</b> — सतत विकास।</li><li><b>रियो पृथ्वी सम्मेलन 1992</b> (UNCED) — एजेंडा 21, रियो घोषणा, वन सिद्धांत; UNFCCC और CBD हस्ताक्षर हेतु खुले।</li><li><b>क्योटो प्रोटोकॉल 1997</b> (COP3) — विकसित (Annex I) देशों हेतु कानूनी रूप से बाध्यकारी उत्सर्जन कटौती; 2005 में लागू; प्रथम प्रतिबद्धता अवधि 2008–2012; बाज़ार तंत्र (CDM, उत्सर्जन व्यापार, संयुक्त कार्यान्वयन)।</li><li><b>रियो+20 2012</b> — “The Future We Want”; SDG प्रक्रिया आरंभ।</li><li><b>पेरिस समझौता 2015</b> (COP21) — तापवृद्धि को पूर्व-औद्योगिक स्तर से 2°C से काफ़ी नीचे रखना और 1.5°C तक सीमित करने का प्रयास; सभी देश राष्ट्रीय स्तर पर निर्धारित योगदान (NDCs) देते हैं।</li></ul><p><b>भारत की प्रतिबद्धताएँ</b>: अद्यतन NDC (2022) — 2030 तक GDP की उत्सर्जन तीव्रता 2005 स्तर से 45% घटाना और 2030 तक लगभग 50% स्थापित विद्युत क्षमता गैर-जीवाश्म स्रोतों से; 2070 तक नेट-ज़ीरो लक्ष्य (COP26, ग्लासगो, 2021 में घोषित)।</p>'
      },
      keyPoints: [
        { en: 'Chronology: Stockholm 1972 → Montreal 1987 → Rio 1992 → Kyoto 1997 → Rio+20 2012 → Paris 2015.', hi: 'कालक्रम: स्टॉकहोम 1972 → मॉन्ट्रियल 1987 → रियो 1992 → क्योटो 1997 → रियो+20 2012 → पेरिस 2015।' },
        { en: 'Montreal Protocol = ozone layer (CFCs); Kigali Amendment 2016 = HFC phase-down.', hi: 'मॉन्ट्रियल प्रोटोकॉल = ओज़ोन परत (CFCs); किगाली संशोधन 2016 = HFC में कमी।' },
        { en: 'Kyoto Protocol: binding targets only for developed countries; in force from 2005.', hi: 'क्योटो प्रोटोकॉल: बाध्यकारी लक्ष्य केवल विकसित देशों के लिए; 2005 से लागू।' },
        { en: 'Paris Agreement: well below 2°C, pursue 1.5°C; bottom-up NDCs from every country.', hi: 'पेरिस समझौता: 2°C से काफ़ी नीचे, 1.5°C का प्रयास; हर देश से नीचे से ऊपर (Bottom-up) NDCs।' },
        { en: 'UNEP was created after the Stockholm Conference 1972; its headquarters is in Nairobi.', hi: 'स्टॉकहोम सम्मेलन 1972 के बाद UNEP बना; इसका मुख्यालय नैरोबी में है।' },
        { en: 'Other conventions: Ramsar (wetlands) 1971, CITES 1973, Basel (hazardous waste) 1989, Stockholm Convention (POPs) 2001, Minamata Convention (mercury) 2013.', hi: 'अन्य अभिसमय: रामसर (आर्द्रभूमि) 1971, CITES 1973, बेसल (खतरनाक अपशिष्ट) 1989, स्टॉकहोम अभिसमय (POPs) 2001, मिनामाटा अभिसमय (पारा) 2013।' },
        { en: 'India: net zero by 2070; 45% cut in emissions intensity (2005 base) by 2030.', hi: 'भारत: 2070 तक नेट-ज़ीरो; 2030 तक उत्सर्जन तीव्रता में 45% कमी (2005 आधार)।' }
      ],
      example: {
        en: 'India and France launched the International Solar Alliance at COP21 in Paris (2015) to promote solar energy in sunshine-rich countries.',
        hi: 'भारत और फ्रांस ने पेरिस (2015) में COP21 के दौरान सूर्य-समृद्ध देशों में सौर ऊर्जा बढ़ाने हेतु अंतरराष्ट्रीय सौर गठबंधन (ISA) आरंभ किया।'
      },
      table: {
        title: 'Key environmental milestones',
        head: ['Year', 'Event', 'Key outcome'],
        rows: [
          ['1972', 'Stockholm Conference', 'UNEP; World Environment Day'],
          ['1987', 'Montreal Protocol', 'Phase-out of ozone-depleting substances'],
          ['1987', 'Brundtland Report', 'Definition of sustainable development'],
          ['1992', 'Rio Earth Summit', 'Agenda 21, UNFCCC, CBD'],
          ['1997', 'Kyoto Protocol', 'Binding cuts for developed countries'],
          ['2012', 'Rio+20', 'The Future We Want'],
          ['2015', 'Paris Agreement', 'Well below 2°C; NDCs'],
          ['2016', 'Kigali Amendment', 'HFC phase-down']
        ]
      },
      trick: {
        en: '“Stock Market Rises, Kites Pass” — Stockholm 72, Montreal 87, Rio 92, Kyoto 97, Paris 2015 (gaps: 15, 5, 5, 18).',
        hi: '“Stock Market Rises, Kites Pass” — स्टॉकहोम 72, मॉन्ट्रियल 87, रियो 92, क्योटो 97, पेरिस 2015 (अंतर: 15, 5, 5, 18)।'
      },
      mindmap: {
        label: 'Climate & Conventions',
        children: [
          { label: 'Ozone', children: [{ label: 'Vienna 1985' }, { label: 'Montreal 1987' }, { label: 'Kigali 2016 (HFCs)' }] },
          { label: 'Climate', children: [{ label: 'UNFCCC 1992' }, { label: 'Kyoto 1997' }, { label: 'Paris 2015' }] },
          { label: 'Summits', children: [{ label: 'Stockholm 1972' }, { label: 'Rio 1992' }, { label: 'Rio+20 2012' }] },
          { label: 'India', children: [{ label: 'Net zero 2070' }, { label: 'NDC 2030' }] }
        ]
      },
      asked: {
        en: 'Chronology of conventions is a favourite; also match convention with subject, Kigali/HFC, Paris targets and India’s net-zero year.',
        hi: 'सम्मेलनों का कालक्रम सबसे प्रिय प्रश्न है; साथ ही अभिसमय–विषय मिलान, किगाली/HFC, पेरिस लक्ष्य और भारत का नेट-ज़ीरो वर्ष।'
      }
    },
    {
      id: 'p9-t4',
      title: { en: 'Natural Hazards and Disaster Mitigation', hi: 'प्राकृतिक संकट एवं आपदा न्यूनीकरण' },
      concept: {
        en: '<p>A <b>hazard</b> is a potentially damaging event (earthquake, cyclone, flood, drought, landslide, tsunami); a <b>disaster</b> happens when a hazard hits a vulnerable community beyond its coping capacity. <b>Risk = Hazard × Vulnerability ÷ Capacity</b> (commonly used expression).</p><p><b>Disaster management cycle</b>: Mitigation → Preparedness → Response → Recovery (rehabilitation and reconstruction).</p><p><b>Global frameworks</b>: Yokohama Strategy (1994) → Hyogo Framework for Action (2005–2015) → <b>Sendai Framework for Disaster Risk Reduction (2015–2030)</b>, adopted at the Third UN World Conference on DRR, Sendai (Japan), March 2015. It has <b>7 global targets</b> and <b>4 priorities</b>: (1) understanding disaster risk; (2) strengthening disaster risk governance; (3) investing in disaster risk reduction for resilience; (4) enhancing disaster preparedness for effective response and to “Build Back Better” in recovery, rehabilitation and reconstruction.</p><p><b>India</b>: Disaster Management Act, 2005 → <b>NDMA</b> (chaired by the Prime Minister), SDMAs (Chief Ministers), DDMAs (District Collector/Magistrate); <b>NDRF</b> (specialised response force); <b>NIDM</b> (training and research). India Meteorological Department (IMD) issues cyclone warnings; INCOIS issues tsunami warnings.</p>',
        hi: '<p><b>संकट (Hazard)</b> संभावित रूप से हानिकारक घटना है (भूकंप, चक्रवात, बाढ़, सूखा, भूस्खलन, सुनामी); <b>आपदा (Disaster)</b> तब होती है जब संकट किसी सुभेद्य समुदाय पर उसकी सहन क्षमता से अधिक प्रहार करता है। <b>जोखिम = संकट × सुभेद्यता ÷ क्षमता</b> (प्रचलित अभिव्यक्ति)।</p><p><b>आपदा प्रबंधन चक्र</b>: न्यूनीकरण (Mitigation) → तैयारी (Preparedness) → प्रतिक्रिया (Response) → पुनर्प्राप्ति (Recovery: पुनर्वास और पुनर्निर्माण)।</p><p><b>वैश्विक ढाँचे</b>: योकोहामा रणनीति (1994) → ह्योगो कार्य ढाँचा (2005–2015) → <b>सेंदाई आपदा जोखिम न्यूनीकरण ढाँचा (2015–2030)</b>, मार्च 2015 में सेंदाई (जापान) में तीसरे संयुक्त राष्ट्र विश्व DRR सम्मेलन में अपनाया गया। इसमें <b>7 वैश्विक लक्ष्य</b> और <b>4 प्राथमिकताएँ</b> हैं: (1) आपदा जोखिम को समझना; (2) आपदा जोखिम शासन को सुदृढ़ करना; (3) लचीलेपन (Resilience) हेतु आपदा जोखिम न्यूनीकरण में निवेश; (4) प्रभावी प्रतिक्रिया हेतु तैयारी बढ़ाना और पुनर्प्राप्ति, पुनर्वास व पुनर्निर्माण में “पहले से बेहतर निर्माण (Build Back Better)”।</p><p><b>भारत</b>: आपदा प्रबंधन अधिनियम, 2005 → <b>NDMA</b> (अध्यक्ष: प्रधानमंत्री), SDMA (मुख्यमंत्री), DDMA (जिला कलेक्टर/मजिस्ट्रेट); <b>NDRF</b> (विशेष प्रतिक्रिया बल); <b>NIDM</b> (प्रशिक्षण एवं शोध)। भारत मौसम विज्ञान विभाग (IMD) चक्रवात चेतावनी देता है; INCOIS सुनामी चेतावनी देता है।</p>'
      },
      keyPoints: [
        { en: 'Sendai Framework: 2015–2030, 7 targets, 4 priorities; successor of Hyogo (2005–2015).', hi: 'सेंदाई ढाँचा: 2015–2030, 7 लक्ष्य, 4 प्राथमिकताएँ; ह्योगो (2005–2015) का उत्तराधिकारी।' },
        { en: '“Build Back Better” is part of Sendai Priority 4.', hi: '“Build Back Better” सेंदाई की प्राथमिकता 4 का भाग है।' },
        { en: 'Disaster Management Act 2005: NDMA chaired by the Prime Minister.', hi: 'आपदा प्रबंधन अधिनियम 2005: NDMA के अध्यक्ष प्रधानमंत्री।' },
        { en: 'Mitigation = long-term risk reduction (building codes, embankments); preparedness = early warning, drills, stockpiles.', hi: 'न्यूनीकरण = दीर्घकालिक जोखिम घटाना (भवन संहिता, तटबंध); तैयारी = पूर्व चेतावनी, अभ्यास, भंडारण।' },
        { en: 'Structural measures: dams, embankments, cyclone shelters; non-structural: land-use zoning, awareness, insurance.', hi: 'संरचनात्मक उपाय: बाँध, तटबंध, चक्रवात आश्रय; गैर-संरचनात्मक: भूमि-उपयोग क्षेत्रीकरण, जागरूकता, बीमा।' },
        { en: 'Most of India’s area is prone to earthquakes; Seismic Zone V is the highest-risk zone.', hi: 'भारत का अधिकांश क्षेत्र भूकंप-प्रवण है; भूकंपीय क्षेत्र V सर्वाधिक जोखिम वाला है।' }
      ],
      example: {
        en: 'Odisha’s early warning, cyclone shelters and mass evacuation sharply reduced deaths in cyclones Phailin (2013) and Fani (2019) compared with the 1999 super cyclone.',
        hi: 'ओडिशा की पूर्व चेतावनी, चक्रवात आश्रयों और बड़े पैमाने पर निकासी ने 1999 के महाचक्रवात की तुलना में फैलिन (2013) और फ़ानी (2019) चक्रवातों में मृत्यु बहुत घटा दी।'
      },
      trick: {
        en: 'Sendai priorities “U-G-I-P” — Understand, Govern, Invest, Prepare (& Build Back Better).',
        hi: 'सेंदाई प्राथमिकताएँ “स-शा-नि-तै” — समझना, शासन, निवेश, तैयारी (और Build Back Better)।'
      },
      mindmap: {
        label: 'Disaster Management',
        children: [
          { label: 'Cycle', children: [{ label: 'Mitigation, Preparedness' }, { label: 'Response, Recovery' }] },
          { label: 'Global', children: [{ label: 'Yokohama 1994' }, { label: 'Hyogo 2005–15' }, { label: 'Sendai 2015–30' }] },
          { label: 'India', children: [{ label: 'DM Act 2005' }, { label: 'NDMA (PM), NDRF, NIDM' }] }
        ]
      },
      asked: {
        en: 'Asked as: Sendai period/targets/priorities, order of the disaster management cycle, NDMA chairperson, and hazard vs disaster.',
        hi: 'ऐसे पूछा जाता है: सेंदाई अवधि/लक्ष्य/प्राथमिकताएँ, आपदा प्रबंधन चक्र का क्रम, NDMA अध्यक्ष, और संकट बनाम आपदा।'
      }
    },
    {
      id: 'p9-t5',
      title: { en: 'Energy Sources and the National Action Plan on Climate Change', hi: 'ऊर्जा स्रोत एवं जलवायु परिवर्तन पर राष्ट्रीय कार्य योजना' },
      concept: {
        en: '<p><b>Conventional / non-renewable</b>: coal, petroleum, natural gas (fossil fuels), and nuclear (uranium, thorium). <b>Non-conventional / renewable</b>: solar, wind, small hydro, biomass, geothermal, tidal, wave and green hydrogen. Coal still supplies the largest share of India’s electricity generation. India targets 500 GW of non-fossil electricity capacity by 2030.</p><p><b>NAPCC</b> was released on 30 June 2008 under the Prime Minister’s Council on Climate Change. It has <b>8 National Missions</b>:</p><ol><li>National Solar Mission</li><li>National Mission for Enhanced Energy Efficiency</li><li>National Mission on Sustainable Habitat</li><li>National Water Mission</li><li>National Mission for Sustaining the Himalayan Ecosystem</li><li>National Mission for a Green India</li><li>National Mission for Sustainable Agriculture</li><li>National Mission on Strategic Knowledge for Climate Change</li></ol><p>States prepare State Action Plans on Climate Change (SAPCC) in line with NAPCC.</p>',
        hi: '<p><b>पारंपरिक / अनवीकरणीय</b>: कोयला, पेट्रोलियम, प्राकृतिक गैस (जीवाश्म ईंधन), और नाभिकीय (यूरेनियम, थोरियम)। <b>गैर-पारंपरिक / नवीकरणीय</b>: सौर, पवन, लघु जलविद्युत, बायोमास, भूतापीय, ज्वारीय, तरंग और हरित हाइड्रोजन। भारत के विद्युत उत्पादन में आज भी सबसे बड़ा हिस्सा कोयले का है। भारत का लक्ष्य 2030 तक 500 GW गैर-जीवाश्म विद्युत क्षमता है।</p><p><b>NAPCC</b> (जलवायु परिवर्तन पर राष्ट्रीय कार्य योजना) 30 जून 2008 को प्रधानमंत्री की जलवायु परिवर्तन परिषद के अंतर्गत जारी हुई। इसमें <b>8 राष्ट्रीय मिशन</b> हैं:</p><ol><li>राष्ट्रीय सौर मिशन</li><li>संवर्धित ऊर्जा दक्षता हेतु राष्ट्रीय मिशन</li><li>सतत आवास (Sustainable Habitat) पर राष्ट्रीय मिशन</li><li>राष्ट्रीय जल मिशन</li><li>हिमालयी पारितंत्र को बनाए रखने हेतु राष्ट्रीय मिशन</li><li>हरित भारत हेतु राष्ट्रीय मिशन</li><li>सतत कृषि हेतु राष्ट्रीय मिशन</li><li>जलवायु परिवर्तन हेतु रणनीतिक ज्ञान पर राष्ट्रीय मिशन</li></ol><p>राज्य NAPCC के अनुरूप राज्य जलवायु परिवर्तन कार्य योजनाएँ (SAPCC) बनाते हैं।</p>'
      },
      keyPoints: [
        { en: 'NAPCC: released 30 June 2008; 8 missions.', hi: 'NAPCC: 30 जून 2008 को जारी; 8 मिशन।' },
        { en: 'National Solar Mission is also called the Jawaharlal Nehru National Solar Mission (launched 2010).', hi: 'राष्ट्रीय सौर मिशन को जवाहरलाल नेहरू राष्ट्रीय सौर मिशन भी कहते हैं (2010 में आरंभ)।' },
        { en: 'There is no separate “wind mission” or “nuclear mission” among the original 8 NAPCC missions.', hi: 'मूल 8 NAPCC मिशनों में अलग “पवन मिशन” या “नाभिकीय मिशन” नहीं है।' },
        { en: 'Renewables: solar, wind, hydro, biomass, geothermal, tidal. Nuclear is non-renewable but low-carbon.', hi: 'नवीकरणीय: सौर, पवन, जल, बायोमास, भूतापीय, ज्वारीय। नाभिकीय ऊर्जा अनवीकरणीय पर निम्न-कार्बन है।' },
        { en: 'Indoor air pollution from biomass chulhas harms mainly women and children — a health–energy link.', hi: 'बायोमास चूल्हों से घरेलू वायु प्रदूषण मुख्यतः महिलाओं और बच्चों को हानि पहुँचाता है — ऊर्जा–स्वास्थ्य संबंध।' },
        { en: 'India target: 500 GW non-fossil capacity by 2030; net zero by 2070.', hi: 'भारत का लक्ष्य: 2030 तक 500 GW गैर-जीवाश्म क्षमता; 2070 तक नेट-ज़ीरो।' }
      ],
      example: {
        en: 'Rajasthan and Gujarat lead in solar parks under the National Solar Mission; the Green India Mission funds afforestation and degraded forest restoration.',
        hi: 'राष्ट्रीय सौर मिशन के अंतर्गत राजस्थान और गुजरात सौर पार्कों में अग्रणी हैं; हरित भारत मिशन वनरोपण और क्षरित वनों की पुनर्बहाली को वित्त देता है।'
      },
      table: {
        title: 'NAPCC missions (8)',
        head: ['Mission', 'Focus'],
        rows: [
          ['Solar', 'Solar power capacity'],
          ['Enhanced Energy Efficiency', 'Industry efficiency (PAT scheme)'],
          ['Sustainable Habitat', 'Energy-efficient buildings, urban waste, transport'],
          ['Water', 'Increase water-use efficiency'],
          ['Himalayan Ecosystem', 'Glaciers, mountain ecology'],
          ['Green India', 'Afforestation, forest quality'],
          ['Sustainable Agriculture', 'Climate-resilient farming'],
          ['Strategic Knowledge', 'Climate research and data']
        ]
      },
      trick: {
        en: '“SEW-HAGS + Knowledge”: Solar, Energy efficiency, Water, Habitat, Agriculture, Green India, Sustaining Himalaya + Strategic Knowledge.',
        hi: '“SEW-HAGS + Knowledge”: सौर, ऊर्जा दक्षता, जल, आवास, कृषि, हरित भारत, हिमालय + रणनीतिक ज्ञान।'
      },
      mindmap: {
        label: 'Energy & NAPCC',
        children: [
          { label: 'Non-renewable', children: [{ label: 'Coal, oil, gas, nuclear' }] },
          { label: 'Renewable', children: [{ label: 'Solar, wind, hydro, biomass, geothermal, tidal' }] },
          { label: 'NAPCC 2008', children: [{ label: '8 missions' }, { label: 'SAPCC in states' }] }
        ]
      },
      asked: {
        en: 'Asked as: “which is NOT a NAPCC mission”, count of missions, renewable vs non-renewable classification.',
        hi: 'ऐसे पूछा जाता है: “कौन NAPCC मिशन नहीं है”, मिशनों की संख्या, नवीकरणीय बनाम अनवीकरणीय वर्गीकरण।'
      }
    }
  ]
});

window.NETDATA.questions.push(
  {
    id: 'p9-q1', unit: 'p9', topic: 'p9-t1', kind: 'pyq',
    q: { en: 'The Sustainable Development Goals (SDGs) adopted by the UN in 2015 consist of:', hi: 'संयुक्त राष्ट्र द्वारा 2015 में अपनाए गए सतत विकास लक्ष्यों (SDGs) में शामिल हैं:' },
    options: [
      { en: '8 goals and 21 targets', hi: '8 लक्ष्य और 21 उप-लक्ष्य' },
      { en: '17 goals and 169 targets', hi: '17 लक्ष्य और 169 उप-लक्ष्य' },
      { en: '17 goals and 196 targets', hi: '17 लक्ष्य और 196 उप-लक्ष्य' },
      { en: '15 goals and 169 targets', hi: '15 लक्ष्य और 169 उप-लक्ष्य' }
    ],
    answer: 1,
    explain: {
      en: 'The 2030 Agenda has 17 SDGs and 169 targets. 8 goals belonged to the MDGs (2000–2015); 196 is a jumbled distractor; 15 is wrong.',
      hi: '2030 एजेंडा में 17 SDGs और 169 उप-लक्ष्य हैं। 8 लक्ष्य MDGs (2000–2015) के थे; 196 अंकों को उलटकर बनाया गया भ्रामक विकल्प है; 15 गलत है।'
    }
  },
  {
    id: 'p9-q2', unit: 'p9', topic: 'p9-t1', kind: 'pyq',
    q: { en: 'Match List-I (SDG number) with List-II (Goal):<br>List-I: (A) SDG 4 (B) SDG 6 (C) SDG 13 (D) SDG 14<br>List-II: (I) Life below water (II) Climate action (III) Clean water and sanitation (IV) Quality education', hi: 'सूची-I (SDG संख्या) को सूची-II (लक्ष्य) से सुमेलित कीजिए:<br>सूची-I: (A) SDG 4 (B) SDG 6 (C) SDG 13 (D) SDG 14<br>सूची-II: (I) जल के नीचे जीवन (II) जलवायु कार्रवाई (III) स्वच्छ जल एवं स्वच्छता (IV) गुणवत्तापूर्ण शिक्षा' },
    options: [
      'A-IV, B-II, C-III, D-I',
      'A-III, B-IV, C-II, D-I',
      'A-IV, B-III, C-I, D-II',
      'A-IV, B-III, C-II, D-I'
    ],
    answer: 3,
    explain: {
      en: 'SDG 4 = Quality Education; SDG 6 = Clean Water and Sanitation; SDG 13 = Climate Action; SDG 14 = Life Below Water (SDG 15 is Life on Land). Other options swap these.',
      hi: 'SDG 4 = गुणवत्तापूर्ण शिक्षा; SDG 6 = स्वच्छ जल एवं स्वच्छता; SDG 13 = जलवायु कार्रवाई; SDG 14 = जल के नीचे जीवन (SDG 15 थल पर जीवन है)। अन्य विकल्प इन्हें बदल देते हैं।'
    }
  },
  {
    id: 'p9-q3', unit: 'p9', topic: 'p9-t2', kind: 'pyq',
    q: { en: 'Which of the following is NOT one of the 12 pollutants covered under India’s National Ambient Air Quality Standards (2009)?', hi: 'निम्नलिखित में से कौन भारत के राष्ट्रीय परिवेशी वायु गुणवत्ता मानकों (2009) के 12 प्रदूषकों में शामिल नहीं है?' },
    options: [
      { en: 'Benzo(a)pyrene', hi: 'बेंज़ो(a)पाइरीन' },
      { en: 'Ammonia', hi: 'अमोनिया' },
      { en: 'Mercury', hi: 'पारा (Mercury)' },
      { en: 'Nickel', hi: 'निकल' }
    ],
    answer: 2,
    explain: {
      en: 'NAAQS 2009 lists SO₂, NO₂, PM₁₀, PM₂.₅, O₃, Pb, CO, NH₃, benzene, benzo(a)pyrene, arsenic and nickel. Mercury is not included; the other three are.',
      hi: 'NAAQS 2009 में SO₂, NO₂, PM₁₀, PM₂.₅, O₃, Pb, CO, NH₃, बेंज़ीन, बेंज़ो(a)पाइरीन, आर्सेनिक और निकल हैं। पारा शामिल नहीं है; बाकी तीनों शामिल हैं।'
    }
  },
  {
    id: 'p9-q4', unit: 'p9', topic: 'p9-t2', kind: 'pyq',
    q: { en: 'Match List-I (Disease) with List-II (Causative pollutant):<br>List-I: (A) Minamata disease (B) Itai-itai disease (C) Blue baby syndrome (D) Fluorosis<br>List-II: (I) Nitrate (II) Fluoride (III) Mercury (IV) Cadmium', hi: 'सूची-I (रोग) को सूची-II (कारक प्रदूषक) से सुमेलित कीजिए:<br>सूची-I: (A) मिनामाटा रोग (B) इटाई-इटाई रोग (C) ब्लू बेबी सिंड्रोम (D) फ़्लोरोसिस<br>सूची-II: (I) नाइट्रेट (II) फ़्लोराइड (III) पारा (IV) कैडमियम' },
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-I, D-II',
      'A-III, B-IV, C-II, D-I',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 0,
    explain: {
      en: 'Minamata (Japan) – mercury; Itai-itai (Japan) – cadmium; blue baby syndrome – nitrate in drinking water; fluorosis – excess fluoride. Swapping mercury and cadmium is the usual trap.',
      hi: 'मिनामाटा (जापान) – पारा; इटाई-इटाई (जापान) – कैडमियम; ब्लू बेबी सिंड्रोम – पेयजल में नाइट्रेट; फ़्लोरोसिस – अधिक फ़्लोराइड। पारा और कैडमियम को उलटना सामान्य जाल है।'
    }
  },
  {
    id: 'p9-q5', unit: 'p9', topic: 'p9-t2', kind: 'pyq',
    q: { en: '<b>Assertion (A):</b> Ground-level ozone is a secondary air pollutant.<br><b>Reason (R):</b> It is formed by photochemical reactions between nitrogen oxides and volatile organic compounds in the presence of sunlight.', hi: '<b>अभिकथन (A):</b> भू-स्तरीय ओज़ोन एक द्वितीयक वायु प्रदूषक है।<br><b>कारण (R):</b> यह सूर्यप्रकाश की उपस्थिति में नाइट्रोजन ऑक्साइडों और वाष्पशील कार्बनिक यौगिकों की प्रकाश-रासायनिक अभिक्रिया से बनता है।' },
    options: [
      { en: 'Both A and R are true and R is the correct explanation of A', hi: 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या है' },
      { en: 'Both A and R are true but R is not the correct explanation of A', hi: 'A और R दोनों सत्य हैं परंतु R, A की सही व्याख्या नहीं है' },
      { en: 'A is true but R is false', hi: 'A सत्य है परंतु R असत्य है' },
      { en: 'A is false but R is true', hi: 'A असत्य है परंतु R सत्य है' }
    ],
    answer: 0,
    explain: {
      en: 'A pollutant is “secondary” when it forms in the atmosphere instead of being emitted directly. Ozone forms from NOx + VOCs in sunlight, so R directly explains A.',
      hi: 'जो प्रदूषक सीधे उत्सर्जित न होकर वायुमंडल में बनता है, वह “द्वितीयक” कहलाता है। ओज़ोन सूर्यप्रकाश में NOx + VOCs से बनता है, अतः R सीधे A की व्याख्या करता है।'
    }
  },
  {
    id: 'p9-q6', unit: 'p9', topic: 'p9-t2', kind: 'practice',
    q: { en: 'As per the Noise Pollution (Regulation and Control) Rules, 2000, the permissible daytime ambient noise limit in a silence zone is:', hi: 'ध्वनि प्रदूषण (विनियमन एवं नियंत्रण) नियम, 2000 के अनुसार शांत क्षेत्र (Silence zone) में दिन के समय परिवेशी ध्वनि की अनुमेय सीमा है:' },
    options: ['40 dB(A)', '55 dB(A)', '65 dB(A)', '50 dB(A)'],
    answer: 3,
    explain: {
      en: 'Silence zone: 50 dB(A) by day and 40 dB(A) by night. 55 is the residential daytime limit and 65 the commercial daytime limit.',
      hi: 'शांत क्षेत्र: दिन में 50 dB(A) और रात में 40 dB(A)। 55 आवासीय क्षेत्र की दिन की सीमा और 65 वाणिज्यिक क्षेत्र की दिन की सीमा है।'
    }
  },
  {
    id: 'p9-q7', unit: 'p9', topic: 'p9-t3', kind: 'pyq',
    q: { en: 'Arrange the following in chronological order:<br>(A) Kyoto Protocol (B) Stockholm Conference on the Human Environment (C) Paris Agreement (D) Montreal Protocol (E) Rio Earth Summit', hi: 'निम्नलिखित को कालानुक्रम में लगाइए:<br>(A) क्योटो प्रोटोकॉल (B) मानव पर्यावरण पर स्टॉकहोम सम्मेलन (C) पेरिस समझौता (D) मॉन्ट्रियल प्रोटोकॉल (E) रियो पृथ्वी सम्मेलन' },
    options: [
      'B, E, D, A, C',
      'B, D, E, A, C',
      'D, B, E, A, C',
      'B, D, A, E, C'
    ],
    answer: 1,
    explain: {
      en: 'Stockholm 1972 → Montreal 1987 → Rio 1992 → Kyoto 1997 → Paris 2015, i.e., B, D, E, A, C. Other orders put Rio before Montreal or Kyoto before Rio.',
      hi: 'स्टॉकहोम 1972 → मॉन्ट्रियल 1987 → रियो 1992 → क्योटो 1997 → पेरिस 2015, अर्थात B, D, E, A, C। अन्य क्रम रियो को मॉन्ट्रियल से पहले या क्योटो को रियो से पहले रखते हैं।'
    }
  },
  {
    id: 'p9-q8', unit: 'p9', topic: 'p9-t3', kind: 'pyq',
    q: { en: 'The Kigali Amendment (2016) to the Montreal Protocol aims at the phase-down of:', hi: 'मॉन्ट्रियल प्रोटोकॉल में किगाली संशोधन (2016) का उद्देश्य किसमें चरणबद्ध कमी करना है?' },
    options: [
      { en: 'Hydrofluorocarbons (HFCs)', hi: 'हाइड्रोफ़्लोरोकार्बन (HFCs)' },
      { en: 'Carbon dioxide', hi: 'कार्बन डाइऑक्साइड' },
      { en: 'Persistent organic pollutants', hi: 'स्थायी कार्बनिक प्रदूषक (POPs)' },
      { en: 'Mercury compounds', hi: 'पारे के यौगिक' }
    ],
    answer: 0,
    explain: {
      en: 'HFCs replaced CFCs but are powerful greenhouse gases; Kigali brings them under the Montreal Protocol. CO₂ is handled under UNFCCC/Paris, POPs under the Stockholm Convention (2001), mercury under the Minamata Convention (2013).',
      hi: 'HFCs ने CFCs का स्थान लिया पर ये शक्तिशाली ग्रीनहाउस गैसें हैं; किगाली इन्हें मॉन्ट्रियल प्रोटोकॉल के अंतर्गत लाता है। CO₂ UNFCCC/पेरिस के अंतर्गत, POPs स्टॉकहोम अभिसमय (2001) और पारा मिनामाटा अभिसमय (2013) के अंतर्गत आते हैं।'
    }
  },
  {
    id: 'p9-q9', unit: 'p9', topic: 'p9-t3', kind: 'practice',
    q: { en: 'Which of the following was NOT an outcome of the Rio Earth Summit, 1992?', hi: 'निम्नलिखित में से कौन रियो पृथ्वी सम्मेलन, 1992 का परिणाम नहीं था?' },
    options: [
      { en: 'Agenda 21', hi: 'एजेंडा 21' },
      { en: 'Convention on Biological Diversity', hi: 'जैव विविधता अभिसमय (CBD)' },
      { en: 'UN Framework Convention on Climate Change', hi: 'जलवायु परिवर्तन पर संयुक्त राष्ट्र फ्रेमवर्क अभिसमय (UNFCCC)' },
      { en: 'Kyoto Protocol', hi: 'क्योटो प्रोटोकॉल' }
    ],
    answer: 3,
    explain: {
      en: 'The Kyoto Protocol was adopted in 1997 at COP3 of the UNFCCC. Agenda 21, the CBD and the UNFCCC all came out of Rio 1992.',
      hi: 'क्योटो प्रोटोकॉल 1997 में UNFCCC के COP3 में अपनाया गया। एजेंडा 21, CBD और UNFCCC तीनों रियो 1992 से निकले।'
    }
  },
  {
    id: 'p9-q10', unit: 'p9', topic: 'p9-t3', kind: 'practice',
    q: { en: 'The Paris Agreement (2015) aims to limit the rise in global average temperature to:', hi: 'पेरिस समझौता (2015) वैश्विक औसत तापमान वृद्धि को किस सीमा तक रखने का लक्ष्य रखता है?' },
    options: [
      { en: 'Below 3°C, pursuing 2°C', hi: '3°C से नीचे, 2°C का प्रयास' },
      { en: 'Exactly 2.5°C above 1990 levels', hi: '1990 स्तर से ठीक 2.5°C' },
      { en: 'Well below 2°C above pre-industrial levels, pursuing 1.5°C', hi: 'पूर्व-औद्योगिक स्तर से 2°C से काफ़ी नीचे, 1.5°C का प्रयास' },
      { en: 'Below 1°C above present levels', hi: 'वर्तमान स्तर से 1°C से नीचे' }
    ],
    answer: 2,
    explain: {
      en: 'Article 2 of the Paris Agreement: hold warming well below 2°C above pre-industrial levels and pursue efforts to limit it to 1.5°C. The other options state wrong baselines or numbers.',
      hi: 'पेरिस समझौते का अनुच्छेद 2: तापवृद्धि को पूर्व-औद्योगिक स्तर से 2°C से काफ़ी नीचे रखना और 1.5°C तक सीमित करने का प्रयास। अन्य विकल्पों में आधार या संख्या गलत है।'
    }
  },
  {
    id: 'p9-q11', unit: 'p9', topic: 'p9-t4', kind: 'pyq',
    q: { en: 'Which of the following statements about the Sendai Framework for Disaster Risk Reduction is correct?', hi: 'सेंदाई आपदा जोखिम न्यूनीकरण ढाँचे के बारे में कौन-सा कथन सही है?' },
    options: [
      { en: 'It covers 2005–2015 and has 5 priorities', hi: 'यह 2005–2015 के लिए है और इसमें 5 प्राथमिकताएँ हैं' },
      { en: 'It covers 2015–2030, with 7 global targets and 4 priorities for action', hi: 'यह 2015–2030 के लिए है, जिसमें 7 वैश्विक लक्ष्य और 4 कार्य-प्राथमिकताएँ हैं' },
      { en: 'It was adopted at Yokohama in 1994', hi: 'यह 1994 में योकोहामा में अपनाया गया' },
      { en: 'It is a legally binding treaty under the UNFCCC', hi: 'यह UNFCCC के अंतर्गत कानूनी रूप से बाध्यकारी संधि है' }
    ],
    answer: 1,
    explain: {
      en: 'Sendai (March 2015, Japan) runs 2015–2030 with 7 targets and 4 priorities. 2005–2015 with 5 priorities describes the Hyogo Framework; Yokohama 1994 was an earlier strategy; Sendai is a voluntary, non-binding framework, not part of the UNFCCC.',
      hi: 'सेंदाई (मार्च 2015, जापान) 2015–2030 के लिए है, 7 लक्ष्य और 4 प्राथमिकताएँ। 2005–2015 और 5 प्राथमिकताएँ ह्योगो ढाँचे की हैं; योकोहामा 1994 पहले की रणनीति थी; सेंदाई स्वैच्छिक, गैर-बाध्यकारी ढाँचा है, UNFCCC का भाग नहीं।'
    }
  },
  {
    id: 'p9-q12', unit: 'p9', topic: 'p9-t4', kind: 'practice',
    q: { en: 'Under the Disaster Management Act, 2005, the National Disaster Management Authority (NDMA) is chaired by:', hi: 'आपदा प्रबंधन अधिनियम, 2005 के अंतर्गत राष्ट्रीय आपदा प्रबंधन प्राधिकरण (NDMA) के अध्यक्ष होते हैं:' },
    options: [
      { en: 'The Union Home Minister', hi: 'केंद्रीय गृह मंत्री' },
      { en: 'The President of India', hi: 'भारत के राष्ट्रपति' },
      { en: 'The Prime Minister', hi: 'प्रधानमंत्री' },
      { en: 'The Cabinet Secretary', hi: 'कैबिनेट सचिव' }
    ],
    answer: 2,
    explain: {
      en: 'The Prime Minister is the ex-officio chairperson of NDMA; Chief Ministers chair SDMAs. The Home Ministry is the nodal ministry, and the Cabinet Secretary heads the National Crisis Management Committee — neither chairs NDMA.',
      hi: 'प्रधानमंत्री NDMA के पदेन अध्यक्ष हैं; मुख्यमंत्री SDMA के अध्यक्ष होते हैं। गृह मंत्रालय नोडल मंत्रालय है और कैबिनेट सचिव राष्ट्रीय संकट प्रबंधन समिति के प्रमुख हैं — दोनों NDMA के अध्यक्ष नहीं।'
    }
  },
  {
    id: 'p9-q13', unit: 'p9', topic: 'p9-t5', kind: 'pyq',
    q: { en: 'Which of the following is NOT one of the eight missions under India’s National Action Plan on Climate Change (2008)?', hi: 'निम्नलिखित में से कौन भारत की जलवायु परिवर्तन पर राष्ट्रीय कार्य योजना (2008) के आठ मिशनों में नहीं है?' },
    options: [
      { en: 'National Mission for Sustaining the Himalayan Ecosystem', hi: 'हिमालयी पारितंत्र को बनाए रखने हेतु राष्ट्रीय मिशन' },
      { en: 'National Wind Energy Mission', hi: 'राष्ट्रीय पवन ऊर्जा मिशन' },
      { en: 'National Mission on Sustainable Habitat', hi: 'सतत आवास पर राष्ट्रीय मिशन' },
      { en: 'National Mission on Strategic Knowledge for Climate Change', hi: 'जलवायु परिवर्तन हेतु रणनीतिक ज्ञान पर राष्ट्रीय मिशन' }
    ],
    answer: 1,
    explain: {
      en: 'The eight missions are Solar, Enhanced Energy Efficiency, Sustainable Habitat, Water, Himalayan Ecosystem, Green India, Sustainable Agriculture and Strategic Knowledge. Wind energy is not a separate NAPCC mission.',
      hi: 'आठ मिशन हैं: सौर, संवर्धित ऊर्जा दक्षता, सतत आवास, जल, हिमालयी पारितंत्र, हरित भारत, सतत कृषि और रणनीतिक ज्ञान। पवन ऊर्जा अलग NAPCC मिशन नहीं है।'
    }
  },
  {
    id: 'p9-q14', unit: 'p9', topic: 'p9-t3', kind: 'practice',
    q: { en: 'At COP26 (Glasgow, 2021), India announced its target year for achieving net-zero emissions as:', hi: 'COP26 (ग्लासगो, 2021) में भारत ने नेट-ज़ीरो उत्सर्जन प्राप्त करने का लक्ष्य वर्ष घोषित किया:' },
    options: ['2050', '2060', '2065', '2070'],
    answer: 3,
    explain: {
      en: 'India’s net-zero target year is 2070. 2050 is the target of many developed countries such as the UK and the EU, and 2060 is China’s announced year.',
      hi: 'भारत का नेट-ज़ीरो लक्ष्य वर्ष 2070 है। 2050 ब्रिटेन और यूरोपीय संघ जैसे कई विकसित देशों का लक्ष्य है, और 2060 चीन का घोषित वर्ष है।'
    }
  },
  {
    id: 'p9-q15', unit: 'p9', topic: 'p9-t2', kind: 'practice',
    q: { en: 'The Bhopal gas tragedy of 1984 was caused by the leakage of:', hi: '1984 की भोपाल गैस त्रासदी किसके रिसाव से हुई थी?' },
    options: [
      { en: 'Phosgene', hi: 'फ़ॉस्जीन' },
      { en: 'Methyl isocyanate', hi: 'मिथाइल आइसोसाइनेट' },
      { en: 'Hydrogen sulphide', hi: 'हाइड्रोजन सल्फ़ाइड' },
      { en: 'Sulphur dioxide', hi: 'सल्फ़र डाइऑक्साइड' }
    ],
    answer: 1,
    explain: {
      en: 'Methyl isocyanate (MIC) leaked from the Union Carbide pesticide plant in December 1984. Phosgene was used in making MIC but was not the gas that leaked; H₂S and SO₂ are unrelated.',
      hi: 'दिसंबर 1984 में यूनियन कार्बाइड के कीटनाशक संयंत्र से मिथाइल आइसोसाइनेट (MIC) का रिसाव हुआ। फ़ॉस्जीन MIC बनाने में प्रयुक्त होती थी पर रिसने वाली गैस नहीं थी; H₂S और SO₂ असंबद्ध हैं।'
    }
  }
);
