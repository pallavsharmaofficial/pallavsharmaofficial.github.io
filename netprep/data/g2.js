window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'g2',
  paper: 2,
  code: 'Unit II',
  title: { en: 'Climatology', hi: 'जलवायु विज्ञान' },
  tier: 2,
  weight: { en: '~6–8 questions', hi: '~6–8 प्रश्न' },
  hours: 6,
  overview: {
    en: 'Climatology studies the atmosphere and the long-term patterns of weather — heat, pressure, winds, moisture, storms and climate types. NTA asks factual questions (layers, heat budget, jet streams), match-the-list on local winds, air masses and Köppen types, assertion–reason on monsoon/ENSO mechanisms, and sequence questions on atmospheric layers and climate agreements.',
    hi: 'जलवायु विज्ञान (Climatology) वायुमंडल और मौसम के दीर्घकालिक प्रतिरूपों का अध्ययन है — ऊष्मा, दाब, पवनें, आर्द्रता, तूफ़ान और जलवायु प्रकार। NTA तथ्यात्मक प्रश्न (परतें, ऊष्मा बजट, जेट धाराएँ), स्थानीय पवनों, वायुराशियों व कोपेन प्रकारों का सुमेलन, मानसून/ENSO क्रियाविधि पर अभिकथन–कारण, तथा वायुमंडलीय परतों व जलवायु समझौतों के क्रम पर प्रश्न पूछता है।'
  },
  sources: [
    'H.J. Critchfield — General Climatology',
    'D.S. Lal — Climatology',
    'Savindra Singh — Climatology (Prayag Pustak Bhawan)',
    'A.N. Strahler & A.H. Strahler — Modern Physical Geography',
    'R.G. Barry & R.J. Chorley — Atmosphere, Weather and Climate',
    'NCERT Class XI — Fundamentals of Physical Geography; India: Physical Environment'
  ],
  topics: [
    {
      id: 'g2-t1',
      title: { en: 'Composition and Structure of the Atmosphere', hi: 'वायुमंडल का संघटन एवं संरचना' },
      concept: {
        en: '<p><b>Composition (dry air, by volume):</b> Nitrogen ~78.08%, Oxygen ~20.95%, Argon ~0.93%, Carbon dioxide ~0.04% (about 420 ppm today, ~280 ppm before the Industrial Revolution), plus neon, helium, ozone, hydrogen etc. <b>Water vapour</b> varies from almost 0 to about 4% (most in warm, humid tropics) and <b>dust/aerosols</b> act as nuclei for condensation. CO₂ and water vapour are key <b>greenhouse gases</b> — they let sunlight in but trap outgoing heat.</p><p><b>Layers (by temperature change):</b></p><ul><li><b>Troposphere:</b> lowest layer; ~8 km at poles, ~18 km at equator (thicker due to strong convection). All weather happens here. Temperature falls with height at about <b>6.5°C per km</b> (normal lapse rate). Top = <b>tropopause</b>.</li><li><b>Stratosphere:</b> up to ~50 km. Temperature <b>rises</b> with height because the <b>ozone layer</b> (mostly ~15–35 km) absorbs ultraviolet rays. Calm, good for jet aircraft. Top = stratopause.</li><li><b>Mesosphere:</b> ~50–80 km. Temperature falls again to about −100°C at ~80 km — <b>coldest layer</b>. Meteors burn here. Top = mesopause.</li><li><b>Thermosphere (with ionosphere):</b> ~80–400 km+. Temperature rises sharply. The <b>ionosphere</b> has charged layers that reflect radio waves; auroras occur here.</li><li><b>Exosphere:</b> outermost, very thin, merges with space; satellites orbit.</li></ul><p>By composition: <b>homosphere</b> (lower ~80–90 km, gases well mixed) and <b>heterosphere</b> (above, gases in layers by weight).</p>',
        hi: '<p><b>संघटन (शुष्क वायु, आयतन के अनुसार):</b> नाइट्रोजन ~78.08%, ऑक्सीजन ~20.95%, आर्गन ~0.93%, कार्बन डाइऑक्साइड ~0.04% (आज लगभग 420 ppm, औद्योगिक क्रांति से पहले ~280 ppm), साथ ही नियॉन, हीलियम, ओज़ोन, हाइड्रोजन आदि। <b>जलवाष्प</b> लगभग 0 से 4% तक बदलती है (सबसे अधिक गर्म, आर्द्र उष्णकटिबंध में) और <b>धूलकण/एरोसॉल</b> संघनन के केंद्रक बनते हैं। CO₂ और जलवाष्प प्रमुख <b>ग्रीनहाउस गैसें</b> हैं — सूर्य का प्रकाश अंदर आने देती हैं पर बाहर जाती ऊष्मा रोकती हैं।</p><p><b>परतें (तापमान परिवर्तन के अनुसार):</b></p><ul><li><b>क्षोभमंडल (Troposphere):</b> सबसे निचली परत; ध्रुवों पर ~8 किमी, विषुवत पर ~18 किमी (तीव्र संवहन के कारण मोटी)। सारा मौसम यहीं होता है। ऊँचाई के साथ तापमान लगभग <b>6.5°C प्रति किमी</b> घटता है (सामान्य ह्रास दर)। ऊपरी सीमा = <b>क्षोभसीमा (Tropopause)</b>।</li><li><b>समतापमंडल (Stratosphere):</b> ~50 किमी तक। ऊँचाई के साथ तापमान <b>बढ़ता</b> है क्योंकि <b>ओज़ोन परत</b> (मुख्यतः ~15–35 किमी) पराबैंगनी किरणें सोखती है। शांत, जेट विमानों के लिए अच्छा। ऊपरी सीमा = समताप सीमा।</li><li><b>मध्यमंडल (Mesosphere):</b> ~50–80 किमी। तापमान फिर घटकर ~80 किमी पर लगभग −100°C — <b>सबसे ठंडी परत</b>। उल्काएँ यहीं जलती हैं। ऊपरी सीमा = मध्यसीमा।</li><li><b>तापमंडल (Thermosphere) व आयनमंडल:</b> ~80–400 किमी से ऊपर। तापमान तेज़ी से बढ़ता है। <b>आयनमंडल (Ionosphere)</b> की आवेशित परतें रेडियो तरंगों को परावर्तित करती हैं; ध्रुवीय ज्योति (Aurora) यहीं।</li><li><b>बहिर्मंडल (Exosphere):</b> सबसे बाहरी, अत्यंत विरल, अंतरिक्ष में विलीन; उपग्रह यहाँ परिक्रमा करते हैं।</li></ul><p>संघटन के आधार पर: <b>सममंडल (Homosphere)</b> (निचले ~80–90 किमी, गैसें मिश्रित) और <b>विषममंडल (Heterosphere)</b> (ऊपर, गैसें भार के अनुसार परतों में)।</p>'
      },
      keyPoints: [
        { en: 'N₂ 78% > O₂ 21% > Ar 0.93% > CO₂ 0.04%.', hi: 'N₂ 78% > O₂ 21% > Ar 0.93% > CO₂ 0.04%।' },
        { en: 'Troposphere is thickest at the equator (~18 km) and thinnest at the poles (~8 km).', hi: 'क्षोभमंडल विषुवत पर सबसे मोटा (~18 किमी), ध्रुवों पर सबसे पतला (~8 किमी)।' },
        { en: 'Normal lapse rate = 6.5°C per 1000 m.', hi: 'सामान्य ह्रास दर = 6.5°C प्रति 1000 मीटर।' },
        { en: 'Ozone layer lies in the stratosphere; temperature increases with height there.', hi: 'ओज़ोन परत समतापमंडल में; वहाँ ऊँचाई के साथ तापमान बढ़ता है।' },
        { en: 'Mesosphere is the coldest layer; meteors burn there.', hi: 'मध्यमंडल सबसे ठंडी परत; उल्काएँ वहीं जलती हैं।' },
        { en: 'Ionosphere reflects radio waves; auroras occur in the thermosphere.', hi: 'आयनमंडल रेडियो तरंगें परावर्तित करता है; ध्रुवीय ज्योति तापमंडल में।' },
        { en: 'Water vapour and dust are concentrated in the lower troposphere.', hi: 'जलवाष्प और धूलकण निचले क्षोभमंडल में केंद्रित।' }
      ],
      example: {
        en: 'The Antarctic “ozone hole” (reported in 1985) forms each southern spring because CFC-derived chlorine destroys stratospheric ozone on polar stratospheric clouds. The Montreal Protocol (1987) phased out CFCs, and the ozone layer is slowly recovering.',
        hi: 'अंटार्कटिका का "ओज़ोन छिद्र" (1985 में बताया गया) हर दक्षिणी वसंत में बनता है क्योंकि ध्रुवीय समतापमंडलीय बादलों पर CFC से निकला क्लोरीन ओज़ोन नष्ट करता है। मॉन्ट्रियल प्रोटोकॉल (1987) ने CFC को समाप्त किया और ओज़ोन परत धीरे-धीरे सुधर रही है।'
      },
      table: {
        title: 'Layers of the atmosphere',
        head: ['Layer', 'Approx. height', 'Temperature trend', 'Special feature'],
        rows: [
          ['Troposphere', '0 – 8/18 km', 'Falls (6.5°C/km)', 'Weather, clouds, jet streams near top'],
          ['Stratosphere', 'up to ~50 km', 'Rises', 'Ozone layer, calm air'],
          ['Mesosphere', '50 – 80 km', 'Falls (coldest ~ −100°C)', 'Meteors burn'],
          ['Thermosphere / Ionosphere', '80 – 400+ km', 'Rises sharply', 'Radio waves reflected, auroras'],
          ['Exosphere', 'above thermosphere', '—', 'Very thin, merges with space']
        ]
      },
      trick: {
        en: 'Order of layers: “The Strong Man Throws Everything” — Troposphere, Stratosphere, Mesosphere, Thermosphere, Exosphere. Temperature pattern is a zig-zag: Falls–Rises–Falls–Rises (“F-R-F-R”).',
        hi: 'परतों का क्रम: "क्षो-स-म-ता-ब" — "क्षोभ से समता, मध्य से तापक बहार" — क्षोभमंडल, समतापमंडल, मध्यमंडल, तापमंडल, बहिर्मंडल। तापमान टेढ़ा-मेढ़ा: घटे–बढ़े–घटे–बढ़े।'
      },
      mindmap: {
        label: 'Atmosphere',
        children: [
          { label: 'Composition', children: [ { label: 'N₂, O₂, Ar, CO₂' }, { label: 'Water vapour' }, { label: 'Aerosols' } ] },
          { label: 'Layers', children: [ { label: 'Troposphere — weather' }, { label: 'Stratosphere — ozone' }, { label: 'Mesosphere — coldest' }, { label: 'Thermosphere — ionosphere' } ] },
          { label: 'Composition zones', children: [ { label: 'Homosphere' }, { label: 'Heterosphere' } ] }
        ]
      },
      asked: {
        en: 'Sequence of layers, location of ozone layer/ionosphere, percentage of gases, lapse rate value, and “which statement about the troposphere is NOT correct”.',
        hi: 'परतों का क्रम, ओज़ोन परत/आयनमंडल की स्थिति, गैसों का प्रतिशत, ह्रास दर का मान, और "क्षोभमंडल के बारे में कौन-सा कथन सही नहीं है"।'
      },
      answer: {
        en: '<p><b>Q: Describe the composition and vertical structure of the atmosphere.</b></p><p><b>Intro:</b> atmosphere = envelope of gases held by gravity; essential for life, weather and heat balance.</p><p><b>1. Composition:</b> permanent gases with percentages, variable gases (water vapour, CO₂, ozone), aerosols and their roles.</p><p><b>2. Basis of layering:</b> temperature change with height; also composition (homosphere/heterosphere) and electrical properties (ionosphere).</p><p><b>3. Layers:</b> troposphere, stratosphere, mesosphere, thermosphere, exosphere — height, temperature trend, features; the pauses.</p><p><b>4. Significance:</b> weather in troposphere, UV shield in stratosphere, radio communication via ionosphere, satellites in exosphere.</p><p><b>5. Human impact:</b> rising CO₂, ozone depletion, air pollution.</p><p><b>Diagram:</b> vertical profile — height on y-axis, temperature on x-axis — showing the zig-zag curve and labelled layers.</p><p><b>Conclusion:</b> the layered atmosphere protects life and controls climate, and human activities are now changing its composition.</p>',
        hi: '<p><b>प्रश्न: वायुमंडल के संघटन एवं ऊर्ध्वाधर संरचना का वर्णन कीजिए।</b></p><p><b>भूमिका:</b> वायुमंडल = गुरुत्व द्वारा थमा गैसों का आवरण; जीवन, मौसम व ऊष्मा संतुलन के लिए आवश्यक।</p><p><b>1. संघटन:</b> स्थायी गैसें प्रतिशत सहित, परिवर्ती गैसें (जलवाष्प, CO₂, ओज़ोन), एरोसॉल और उनकी भूमिका।</p><p><b>2. परतों का आधार:</b> ऊँचाई के साथ तापमान परिवर्तन; संघटन (सममंडल/विषममंडल) व विद्युत गुण (आयनमंडल) भी।</p><p><b>3. परतें:</b> क्षोभमंडल, समतापमंडल, मध्यमंडल, तापमंडल, बहिर्मंडल — ऊँचाई, तापमान प्रवृत्ति, विशेषताएँ; सीमाएँ (pauses)।</p><p><b>4. महत्व:</b> क्षोभमंडल में मौसम, समतापमंडल में UV कवच, आयनमंडल से रेडियो संचार, बहिर्मंडल में उपग्रह।</p><p><b>5. मानव प्रभाव:</b> बढ़ता CO₂, ओज़ोन क्षय, वायु प्रदूषण।</p><p><b>चित्र:</b> ऊर्ध्वाधर परिच्छेदिका — y-अक्ष पर ऊँचाई, x-अक्ष पर तापमान — टेढ़ा-मेढ़ा वक्र व नामांकित परतें।</p><p><b>निष्कर्ष:</b> परतदार वायुमंडल जीवन की रक्षा करता है और जलवायु नियंत्रित करता है; मानव गतिविधियाँ अब इसका संघटन बदल रही हैं।</p>'
      }
    },
    {
      id: 'g2-t2',
      title: { en: 'Insolation, Heat Budget and Distribution of Temperature', hi: 'सूर्यातप, ऊष्मा बजट एवं तापमान का वितरण' },
      concept: {
        en: '<p><b>Insolation</b> = incoming solar radiation (shortwave). The Earth receives only a tiny fraction of the Sun’s output. The <b>solar constant</b> (energy at top of atmosphere) is about <b>1361–1367 W/m²</b> (≈ 2 cal/cm²/min). Earth is nearest the Sun (<b>perihelion</b>, ~147 million km) around <b>3 January</b> and farthest (<b>aphelion</b>, ~152 million km) around <b>4 July</b> — yet NH is hotter in July, so distance matters less than the angle of rays.</p><p><b>Factors:</b> angle of the Sun’s rays (latitude), length of day, transparency of the atmosphere, distance from the Sun, land/water and slope aspect.</p><p><b>Heat budget (NCERT model, 100 units of insolation):</b> <b>35</b> units reflected back to space before heating anything (this is the Earth’s <b>albedo</b>: 27 by clouds, 2 by snow/ice, 6 by scattering); <b>14</b> absorbed by the atmosphere; <b>51</b> absorbed by the Earth’s surface. The Earth then gives off 51 units: 17 go straight to space, 34 are absorbed by the atmosphere (6 by direct absorption, 9 by convection and turbulence, 19 by latent heat of condensation). The atmosphere sends 48 units (14 + 34) to space. Total out = 35 + 17 + 48 = 100 → balance.</p><p><b>Latitudinal imbalance:</b> there is a <b>surplus</b> of radiation between about 40°N and 40°S and a <b>deficit</b> towards the poles; winds and ocean currents carry heat poleward.</p><p><b>Heating processes:</b> conduction, convection (vertical), <b>advection</b> (horizontal — e.g. the Loo), and terrestrial radiation (longwave). The atmosphere is heated mainly from <b>below</b> by terrestrial radiation.</p><p><b>Temperature distribution:</b> shown by <b>isotherms</b>. They run roughly east–west but bend over land and sea: in January (NH winter) they bend <b>equatorward over continents</b> and poleward over oceans; in July the opposite. The <b>thermal equator</b> lies north of the geographic equator because the NH has more land. Highest annual range: interior of Siberia (Verkhoyansk); lowest: equatorial oceans. Highest recorded air temperature: Death Valley, USA (56.7°C); lowest: Vostok, Antarctica (−89.2°C).</p><p><b>Temperature inversion:</b> temperature increases with height instead of decreasing. Conditions: long winter nights, clear skies, calm air, dry air, snow cover. Causes fog and frost in valleys (<b>frost pockets</b> — why orchards are planted on slopes).</p>',
        hi: '<p><b>सूर्यातप (Insolation)</b> = आने वाला सौर विकिरण (लघु तरंग)। पृथ्वी सूर्य की ऊर्जा का अत्यंत छोटा अंश पाती है। <b>सौर स्थिरांक</b> (वायुमंडल के शीर्ष पर ऊर्जा) लगभग <b>1361–1367 W/m²</b> (≈ 2 कैलोरी/सेमी²/मिनट) है। पृथ्वी <b>3 जनवरी</b> के आसपास सूर्य के सबसे निकट (<b>उपसौर / Perihelion</b>, ~14.7 करोड़ किमी) और <b>4 जुलाई</b> के आसपास सबसे दूर (<b>अपसौर / Aphelion</b>, ~15.2 करोड़ किमी) होती है — फिर भी उत्तरी गोलार्ध जुलाई में गर्म है, अतः दूरी से अधिक महत्वपूर्ण किरणों का कोण है।</p><p><b>कारक:</b> सूर्य किरणों का कोण (अक्षांश), दिन की अवधि, वायुमंडल की पारदर्शिता, सूर्य से दूरी, स्थल/जल व ढाल का दिक्-विन्यास।</p><p><b>ऊष्मा बजट (NCERT मॉडल, सूर्यातप की 100 इकाइयाँ):</b> <b>35</b> इकाइयाँ बिना गर्म किए अंतरिक्ष में परावर्तित (यही पृथ्वी का <b>एल्बिडो</b>: 27 बादलों से, 2 हिम/बर्फ़ से, 6 प्रकीर्णन से); <b>14</b> वायुमंडल द्वारा अवशोषित; <b>51</b> पृथ्वी की सतह द्वारा अवशोषित। पृथ्वी 51 इकाइयाँ छोड़ती है: 17 सीधे अंतरिक्ष में, 34 वायुमंडल द्वारा अवशोषित (6 सीधे अवशोषण, 9 संवहन व विक्षोभ, 19 संघनन की गुप्त ऊष्मा)। वायुमंडल 48 इकाइयाँ (14 + 34) अंतरिक्ष में भेजता है। कुल बाहर = 35 + 17 + 48 = 100 → संतुलन।</p><p><b>अक्षांशीय असंतुलन:</b> लगभग 40°उ और 40°द के बीच विकिरण का <b>आधिक्य</b> और ध्रुवों की ओर <b>कमी</b>; पवनें व महासागरीय धाराएँ ऊष्मा ध्रुवों की ओर ले जाती हैं।</p><p><b>तापन प्रक्रम:</b> चालन, संवहन (ऊर्ध्वाधर), <b>अभिवहन (Advection)</b> (क्षैतिज — जैसे लू), और पार्थिव विकिरण (दीर्घ तरंग)। वायुमंडल मुख्यतः <b>नीचे से</b> पार्थिव विकिरण द्वारा गर्म होता है।</p><p><b>तापमान वितरण:</b> <b>समताप रेखाओं (Isotherms)</b> से दर्शाया जाता है। ये लगभग पूर्व–पश्चिम चलती हैं पर स्थल व जल पर मुड़ती हैं: जनवरी (उत्तरी शीत ऋतु) में <b>महाद्वीपों पर विषुवत की ओर</b> और महासागरों पर ध्रुव की ओर; जुलाई में उलटा। <b>तापीय विषुवत रेखा</b> भौगोलिक विषुवत के उत्तर में है क्योंकि उत्तरी गोलार्ध में स्थल अधिक है। सबसे अधिक वार्षिक तापांतर: साइबेरिया का भीतरी भाग (वर्खोयांस्क); सबसे कम: विषुवतीय महासागर। उच्चतम दर्ज वायु तापमान: डेथ वैली, अमेरिका (56.7°C); न्यूनतम: वोस्तोक, अंटार्कटिका (−89.2°C)।</p><p><b>तापमान व्युत्क्रमण (Temperature inversion):</b> ऊँचाई के साथ तापमान घटने के बजाय बढ़ता है। दशाएँ: लंबी शीत रातें, स्वच्छ आकाश, शांत वायु, शुष्क वायु, हिम आवरण। घाटियों में कोहरा और पाला (<b>पाला गर्त / Frost pockets</b> — इसीलिए बाग़ ढालों पर लगाए जाते हैं)।</p>'
      },
      keyPoints: [
        { en: 'Solar constant ≈ 1361–1367 W/m² (≈ 2 cal/cm²/min).', hi: 'सौर स्थिरांक ≈ 1361–1367 W/m² (≈ 2 कैलोरी/सेमी²/मिनट)।' },
        { en: 'Perihelion ~3 January; aphelion ~4 July.', hi: 'उपसौर ~3 जनवरी; अपसौर ~4 जुलाई।' },
        { en: 'NCERT heat budget: 35 reflected (albedo), 14 absorbed by atmosphere, 51 by surface.', hi: 'NCERT ऊष्मा बजट: 35 परावर्तित (एल्बिडो), 14 वायुमंडल द्वारा, 51 सतह द्वारा अवशोषित।' },
        { en: 'Atmosphere is heated mainly from below (terrestrial longwave radiation).', hi: 'वायुमंडल मुख्यतः नीचे से गर्म होता है (पार्थिव दीर्घ तरंग विकिरण)।' },
        { en: 'Surplus of heat between ~40°N–40°S; deficit poleward.', hi: '~40°उ–40°द के बीच ऊष्मा आधिक्य; ध्रुवों की ओर कमी।' },
        { en: 'Thermal equator lies north of the geographic equator.', hi: 'तापीय विषुवत रेखा भौगोलिक विषुवत के उत्तर में।' },
        { en: 'Inversion needs long nights, clear sky, calm and dry air.', hi: 'व्युत्क्रमण के लिए लंबी रातें, स्वच्छ आकाश, शांत व शुष्क वायु।' },
        { en: 'Fresh snow has very high albedo; dark forests and oceans have low albedo.', hi: 'ताज़ी बर्फ़ का एल्बिडो बहुत अधिक; घने वन व महासागर का कम।' }
      ],
      example: {
        en: 'In winter, Delhi and the Indo-Gangetic plain often have dense fog in the morning because of temperature inversion near the ground on calm, clear nights. In Himachal and Kashmir, apple orchards are kept on valley slopes to escape frost that collects in valley bottoms.',
        hi: 'सर्दियों में दिल्ली और सिंधु-गंगा मैदान में प्रायः सुबह घना कोहरा रहता है, क्योंकि शांत, स्वच्छ रातों में भूमि के पास तापमान व्युत्क्रमण होता है। हिमाचल और कश्मीर में सेब के बाग़ घाटी के ढालों पर लगाए जाते हैं ताकि घाटी तल में जमा पाले से बचें।'
      },
      table: {
        title: 'NCERT heat budget (100 units)',
        head: ['Item', 'Units'],
        rows: [
          ['Reflected to space (albedo) — clouds 27, snow/ice 2, scattering 6', '35'],
          ['Absorbed by atmosphere directly', '14'],
          ['Absorbed by Earth’s surface', '51'],
          ['Earth → space directly', '17'],
          ['Earth → atmosphere (6 radiation + 9 convection + 19 latent heat)', '34'],
          ['Atmosphere → space (14 + 34)', '48']
        ]
      },
      trick: {
        en: 'Heat budget “35–14–51”: think of a cricket score — 35 runs lost, 14 to the umpire (atmosphere), 51 to the batsman (ground). Out: 17 + 48 = 65 = 100 − 35. Perihelion = “P for Pause in January cold” (closest, yet cold in NH).',
        hi: 'ऊष्मा बजट "35–14–51": क्रिकेट स्कोर जैसा — 35 रन व्यर्थ, 14 अंपायर (वायुमंडल) को, 51 बल्लेबाज़ (धरती) को। बाहर: 17 + 48 = 65 = 100 − 35। उपसौर जनवरी में — "पास होकर भी ठंड"।'
      },
      mindmap: {
        label: 'Heat & Temperature',
        children: [
          { label: 'Insolation', children: [ { label: 'Solar constant' }, { label: 'Angle of rays' }, { label: 'Perihelion / Aphelion' } ] },
          { label: 'Heat budget', children: [ { label: '35 albedo' }, { label: '14 atmosphere' }, { label: '51 surface' } ] },
          { label: 'Distribution', children: [ { label: 'Isotherms' }, { label: 'Thermal equator' }, { label: 'Annual range' } ] },
          { label: 'Inversion', children: [ { label: 'Clear calm nights' }, { label: 'Frost pockets' } ] }
        ]
      },
      asked: {
        en: 'Heat budget values (albedo 35), perihelion/aphelion dates, conditions of inversion (NOT-type), isotherm behaviour in January/July, and assertion–reason on the thermal equator.',
        hi: 'ऊष्मा बजट के मान (एल्बिडो 35), उपसौर/अपसौर की तिथियाँ, व्युत्क्रमण की दशाएँ ("सही नहीं" प्रकार), जनवरी/जुलाई में समताप रेखाओं का व्यवहार, और तापीय विषुवत पर अभिकथन–कारण।'
      },
      answer: {
        en: '<p><b>Q: Explain the heat budget of the Earth and discuss the factors controlling the distribution of temperature.</b></p><p><b>Intro:</b> Earth’s average temperature stays nearly constant because incoming and outgoing energy balance.</p><p><b>1. Insolation:</b> meaning, solar constant, factors (angle, day length, transparency, distance).</p><p><b>2. Heat budget:</b> 100-unit model — reflection (albedo 35), absorption (14 + 51), terrestrial radiation, latent heat, sensible heat; balance at 100.</p><p><b>3. Latitudinal heat balance:</b> surplus/deficit zones and poleward heat transfer by winds and currents.</p><p><b>4. Controls on temperature:</b> latitude, altitude (lapse rate), distance from sea (continentality), ocean currents, relief and aspect, prevailing winds.</p><p><b>5. Horizontal and vertical distribution:</b> January and July isotherms, thermal equator, annual range; inversion.</p><p><b>Diagram:</b> heat budget flow diagram with units; world maps of January and July isotherms (sketch).</p><p><b>Conclusion:</b> the heat budget drives the general circulation; changes in greenhouse gases alter the balance and cause warming.</p>',
        hi: '<p><b>प्रश्न: पृथ्वी के ऊष्मा बजट को समझाइए तथा तापमान के वितरण को नियंत्रित करने वाले कारकों की विवेचना कीजिए।</b></p><p><b>भूमिका:</b> आने वाली और जाने वाली ऊर्जा संतुलित रहने से पृथ्वी का औसत तापमान लगभग स्थिर रहता है।</p><p><b>1. सूर्यातप:</b> अर्थ, सौर स्थिरांक, कारक (कोण, दिन की अवधि, पारदर्शिता, दूरी)।</p><p><b>2. ऊष्मा बजट:</b> 100 इकाई मॉडल — परावर्तन (एल्बिडो 35), अवशोषण (14 + 51), पार्थिव विकिरण, गुप्त ऊष्मा, संवेद्य ऊष्मा; 100 पर संतुलन।</p><p><b>3. अक्षांशीय ऊष्मा संतुलन:</b> आधिक्य/कमी क्षेत्र और पवनों व धाराओं द्वारा ध्रुवों की ओर ऊष्मा स्थानांतरण।</p><p><b>4. तापमान के नियंत्रक:</b> अक्षांश, ऊँचाई (ह्रास दर), समुद्र से दूरी (महाद्वीपीयता), महासागरीय धाराएँ, उच्चावच व दिक्-विन्यास, प्रचलित पवनें।</p><p><b>5. क्षैतिज व ऊर्ध्वाधर वितरण:</b> जनवरी व जुलाई की समताप रेखाएँ, तापीय विषुवत, वार्षिक तापांतर; व्युत्क्रमण।</p><p><b>चित्र:</b> इकाइयों सहित ऊष्मा बजट प्रवाह आरेख; जनवरी व जुलाई समताप रेखाओं के विश्व मानचित्र (रेखाचित्र)।</p><p><b>निष्कर्ष:</b> ऊष्मा बजट सामान्य परिसंचरण को चलाता है; ग्रीनहाउस गैसों में परिवर्तन संतुलन बिगाड़कर तापन लाता है।</p>'
      }
    },
    {
      id: 'g2-t3',
      title: { en: 'Pressure Belts, Planetary & Local Winds, Jet Streams', hi: 'वायुदाब पेटियाँ, ग्रहीय एवं स्थानीय पवनें, जेट धाराएँ' },
      concept: {
        en: '<p><b>Air pressure</b> = weight of the air column. Mean sea-level pressure ≈ <b>1013.25 mb</b>. Pressure falls with height (about 1 mb per 10 m near the ground). Lines of equal pressure = <b>isobars</b>.</p><p><b>Pressure belts:</b></p><ul><li><b>Equatorial low</b> (0°–5°/10°): thermally caused; calm, rising air — <b>doldrums</b>; zone where trade winds meet = <b>ITCZ</b>.</li><li><b>Subtropical highs</b> (~30°–35°): dynamically caused (sinking air) — <b>horse latitudes</b>; world’s hot deserts lie here.</li><li><b>Subpolar lows</b> (~60°–65°): dynamically caused; meeting of westerlies and polar easterlies (polar front).</li><li><b>Polar highs</b> (90°): thermally caused, cold dense air.</li></ul><p>The belts shift north in the northern summer and south in the northern winter, following the Sun.</p><p><b>Forces on winds:</b> <b>pressure gradient force</b> (starts the wind; strong where isobars are close), <b>Coriolis force</b> (deflects winds to the <b>right in NH</b>, left in SH — <b>Ferrel’s law</b>; zero at equator, maximum at poles), <b>friction</b>. When pressure gradient and Coriolis balance, the wind blows parallel to isobars — <b>geostrophic wind</b> (upper air). <b>Buys Ballot’s law:</b> in NH, if you stand with your back to the wind, low pressure is on your left.</p><p><b>Planetary winds:</b> <b>trade winds</b> (subtropical high → equator; NE in NH, SE in SH), <b>westerlies</b> (subtropical high → subpolar low; stronger in SH — “Roaring Forties, Furious Fifties, Shrieking Sixties”), <b>polar easterlies</b>. <b>Three-cell model:</b> <b>Hadley cell</b> (George Hadley, 1735; thermal, tropics), <b>Ferrel cell</b> (mid-latitudes; indirect, driven by the other two), <b>Polar cell</b>. <b>Walker circulation</b> = east–west cell over the equatorial Pacific.</p><p><b>Local winds:</b> hot — <b>Loo</b> (N India), <b>Sirocco</b> (Sahara → Italy), <b>Khamsin</b> (Egypt), <b>Harmattan</b> (dry NE wind over West Africa, “the doctor”), <b>Brickfielder</b> (Australia), <b>Santa Ana</b> (California). Warm dry descending (föhn type) — <b>Föhn</b> (Alps), <b>Chinook</b> (“snow eater”, Rockies), <b>Zonda</b> (Argentina). Cold — <b>Mistral</b> (Rhône valley, France), <b>Bora</b> (Adriatic coast), <b>Blizzard</b> (polar), <b>Pampero</b> (Argentina). Daily: land and sea breezes, mountain and valley winds.</p><p><b>Jet streams:</b> narrow bands of very fast westerly winds near the tropopause (~9–14 km). <b>Subtropical westerly jet (STJ)</b> around 30° latitude, ~12 km; <b>Polar front jet (PFJ)</b> around 40°–60°, lower (~9–10 km), wavy (<b>Rossby waves</b>). <b>Tropical easterly jet (TEJ)</b> develops over peninsular India in <b>summer</b> (~15°N). Jets guide cyclones, control monsoon onset and are used by aircraft.</p>',
        hi: '<p><b>वायुदाब</b> = वायु स्तंभ का भार। माध्य समुद्र-तल दाब ≈ <b>1013.25 मिलीबार</b>। ऊँचाई के साथ दाब घटता है (भूमि के पास लगभग 1 मिलीबार प्रति 10 मीटर)। समान दाब की रेखाएँ = <b>समदाब रेखाएँ (Isobars)</b>।</p><p><b>वायुदाब पेटियाँ:</b></p><ul><li><b>विषुवतीय निम्न दाब</b> (0°–5°/10°): तापजन्य; शांत, ऊपर उठती वायु — <b>डोलड्रम</b>; व्यापारिक पवनों का मिलन क्षेत्र = <b>अंतःउष्णकटिबंधीय अभिसरण क्षेत्र (ITCZ)</b>।</li><li><b>उपोष्ण उच्च दाब</b> (~30°–35°): गतिजन्य (नीचे उतरती वायु) — <b>अश्व अक्षांश (Horse latitudes)</b>; विश्व के गर्म मरुस्थल यहीं।</li><li><b>उपध्रुवीय निम्न दाब</b> (~60°–65°): गतिजन्य; पछुआ और ध्रुवीय पुरवा का मिलन (ध्रुवीय वाताग्र)।</li><li><b>ध्रुवीय उच्च दाब</b> (90°): तापजन्य, ठंडी घनी वायु।</li></ul><p>सूर्य के साथ ये पेटियाँ उत्तरी ग्रीष्म में उत्तर और उत्तरी शीत में दक्षिण खिसकती हैं।</p><p><b>पवनों पर बल:</b> <b>दाब प्रवणता बल</b> (पवन शुरू करता है; समदाब रेखाएँ पास हों तो प्रबल), <b>कोरिऑलिस बल</b> (पवनों को <b>उत्तरी गोलार्ध में दाईं ओर</b>, दक्षिणी में बाईं ओर मोड़ता है — <b>फ़ेरल का नियम</b>; विषुवत पर शून्य, ध्रुवों पर अधिकतम), <b>घर्षण</b>। दाब प्रवणता और कोरिऑलिस संतुलित हों तो पवन समदाब रेखाओं के समानांतर बहती है — <b>भू-विक्षेपी पवन (Geostrophic wind)</b> (ऊपरी वायु)। <b>बाइस बैलट का नियम:</b> उत्तरी गोलार्ध में पवन की ओर पीठ करके खड़े हों तो निम्न दाब बाईं ओर होगा।</p><p><b>ग्रहीय पवनें:</b> <b>व्यापारिक पवनें</b> (उपोष्ण उच्च → विषुवत; उत्तरी गोलार्ध में उत्तर-पूर्वी, दक्षिणी में दक्षिण-पूर्वी), <b>पछुआ पवनें</b> (उपोष्ण उच्च → उपध्रुवीय निम्न; दक्षिणी गोलार्ध में अधिक प्रबल — "गरजती चालीसा, प्रचंड पचासा, चीखता साठा"), <b>ध्रुवीय पुरवा पवनें</b>। <b>त्रि-कोशिका मॉडल:</b> <b>हैडली कोशिका</b> (जॉर्ज हैडली, 1735; तापीय, उष्णकटिबंध), <b>फ़ेरल कोशिका</b> (मध्य अक्षांश; अप्रत्यक्ष, अन्य दो से चालित), <b>ध्रुवीय कोशिका</b>। <b>वॉकर परिसंचरण</b> = विषुवतीय प्रशांत पर पूर्व–पश्चिम कोशिका।</p><p><b>स्थानीय पवनें:</b> गर्म — <b>लू</b> (उत्तर भारत), <b>सिरॉको</b> (सहारा → इटली), <b>खमसिन</b> (मिस्र), <b>हरमट्टन</b> (पश्चिम अफ्रीका की शुष्क उत्तर-पूर्वी पवन, "डॉक्टर"), <b>ब्रिकफ़ील्डर</b> (ऑस्ट्रेलिया), <b>सांता एना</b> (कैलिफ़ोर्निया)। गर्म शुष्क अवरोही (फ़ॉन प्रकार) — <b>फ़ॉन</b> (आल्प्स), <b>चिनूक</b> ("हिम-भक्षी", रॉकीज़), <b>ज़ोंडा</b> (अर्जेंटीना)। ठंडी — <b>मिस्ट्रल</b> (रोन घाटी, फ़्रांस), <b>बोरा</b> (एड्रियाटिक तट), <b>ब्लिज़र्ड</b> (ध्रुवीय), <b>पम्पेरो</b> (अर्जेंटीना)। दैनिक: स्थल व समुद्र समीर, पर्वत व घाटी समीर।</p><p><b>जेट धाराएँ (Jet streams):</b> क्षोभसीमा के पास (~9–14 किमी) अत्यंत तीव्र पछुआ पवनों की संकरी पट्टियाँ। <b>उपोष्ण पछुआ जेट (STJ)</b> ~30° अक्षांश, ~12 किमी; <b>ध्रुवीय वाताग्र जेट (PFJ)</b> ~40°–60°, नीचे (~9–10 किमी), लहरदार (<b>रॉस्बी तरंगें</b>)। <b>उष्णकटिबंधीय पूर्वी जेट (TEJ)</b> <b>ग्रीष्म</b> में प्रायद्वीपीय भारत पर (~15°उ) विकसित होता है। जेट चक्रवातों को दिशा देते हैं, मानसून आगमन नियंत्रित करते हैं और विमान इनका उपयोग करते हैं।</p>'
      },
      keyPoints: [
        { en: 'Equatorial low and polar high are thermal; subtropical high and subpolar low are dynamic.', hi: 'विषुवतीय निम्न व ध्रुवीय उच्च तापजन्य; उपोष्ण उच्च व उपध्रुवीय निम्न गतिजन्य।' },
        { en: 'Horse latitudes = subtropical high (~30°–35°); doldrums = equatorial low.', hi: 'अश्व अक्षांश = उपोष्ण उच्च (~30°–35°); डोलड्रम = विषुवतीय निम्न।' },
        { en: 'Coriolis: right in NH, left in SH (Ferrel’s law); zero at the equator.', hi: 'कोरिऑलिस: उत्तरी गोलार्ध में दाएँ, दक्षिणी में बाएँ (फ़ेरल का नियम); विषुवत पर शून्य।' },
        { en: 'Geostrophic wind blows parallel to isobars (upper air, no friction).', hi: 'भू-विक्षेपी पवन समदाब रेखाओं के समानांतर (ऊपरी वायु, घर्षण नहीं)।' },
        { en: 'Westerlies are stronger in SH: Roaring Forties, Furious Fifties, Shrieking Sixties.', hi: 'दक्षिणी गोलार्ध में पछुआ प्रबल: गरजती चालीसा, प्रचंड पचासा, चीखता साठा।' },
        { en: 'Chinook (Rockies) and Föhn (Alps) are warm, dry descending winds; Mistral and Bora are cold.', hi: 'चिनूक (रॉकीज़) व फ़ॉन (आल्प्स) गर्म शुष्क अवरोही पवनें; मिस्ट्रल व बोरा ठंडी।' },
        { en: 'STJ ~30°, PFJ ~40°–60° (wavy, Rossby waves), TEJ over India in summer.', hi: 'STJ ~30°, PFJ ~40°–60° (लहरदार, रॉस्बी तरंगें), TEJ ग्रीष्म में भारत पर।' }
      ],
      example: {
        en: 'In May–June the Loo, a hot dry westerly, blows over Punjab, Haryana, Delhi and UP, causing heat-stroke deaths. In winter the subtropical westerly jet lies south of the Himalaya and steers western disturbances into north-west India, giving winter rain useful for rabi wheat.',
        hi: 'मई–जून में लू — गर्म शुष्क पछुआ पवन — पंजाब, हरियाणा, दिल्ली और उत्तर प्रदेश पर चलती है और लू लगने से मौतें होती हैं। सर्दियों में उपोष्ण पछुआ जेट हिमालय के दक्षिण में रहता है और पश्चिमी विक्षोभों को उत्तर-पश्चिम भारत में लाता है, जिससे रबी गेहूँ के लिए उपयोगी शीतकालीन वर्षा होती है।'
      },
      table: {
        title: 'Famous local winds',
        head: ['Wind', 'Type', 'Region'],
        rows: [
          ['Loo', 'Hot, dry', 'North India (May–June)'],
          ['Chinook', 'Warm, dry, descending (“snow eater”)', 'East slopes of Rockies'],
          ['Föhn', 'Warm, dry, descending', 'Northern slopes of Alps'],
          ['Sirocco', 'Hot, dusty', 'Sahara → Italy'],
          ['Harmattan', 'Dry, dusty (“doctor”)', 'West Africa'],
          ['Mistral', 'Cold', 'Rhône valley, France'],
          ['Bora', 'Cold', 'Adriatic coast'],
          ['Santa Ana', 'Hot, dry', 'Southern California']
        ]
      },
      trick: {
        en: 'Belts from equator: “Low–High–Low–High” at 0°, 30°, 60°, 90° (“LHLH — Like Hot Lemon Honey”). Cold local winds start with sounds you make when cold: “Brr-ora” (Bora), “Miss-tral” makes you shiver. Chinook = “Chin-up snow-eater”.',
        hi: 'विषुवत से पेटियाँ: "निम्न–उच्च–निम्न–उच्च" 0°, 30°, 60°, 90° पर। ठंडी पवनें: "बोरा = बर्र्र (ठिठुरन)", "मिस्ट्रल = मिस्ट (धुंध भरी ठंड)"। चिनूक = "हिम खाने वाला"।'
      },
      mindmap: {
        label: 'Pressure & Winds',
        children: [
          { label: 'Pressure belts', children: [ { label: 'Equatorial low' }, { label: 'Subtropical high' }, { label: 'Subpolar low' }, { label: 'Polar high' } ] },
          { label: 'Forces', children: [ { label: 'Pressure gradient' }, { label: 'Coriolis' }, { label: 'Friction' } ] },
          { label: 'Winds', children: [ { label: 'Trades, Westerlies, Easterlies' }, { label: 'Local winds' }, { label: '3-cell model' } ] },
          { label: 'Jet streams', children: [ { label: 'STJ' }, { label: 'PFJ' }, { label: 'TEJ' } ] }
        ]
      },
      asked: {
        en: 'Match local winds with regions (very frequent), Coriolis/Ferrel’s law, thermal vs dynamic belts, jet stream positions, and assertion–reason on westerlies of the SH.',
        hi: 'स्थानीय पवनों व क्षेत्रों का सुमेलन (बहुत बार), कोरिऑलिस/फ़ेरल का नियम, तापजन्य बनाम गतिजन्य पेटियाँ, जेट धाराओं की स्थिति, और दक्षिणी गोलार्ध की पछुआ पर अभिकथन–कारण।'
      },
      answer: {
        en: '<p><b>Q: Describe the planetary pressure belts and wind systems of the Earth.</b></p><p><b>Intro:</b> unequal heating and Earth’s rotation create a global pattern of pressure belts and winds.</p><p><b>1. Pressure belts:</b> four belts per hemisphere, thermal vs dynamic origin, seasonal shifting.</p><p><b>2. Forces controlling winds:</b> pressure gradient, Coriolis, friction, centripetal; geostrophic wind; Buys Ballot’s law.</p><p><b>3. Planetary winds:</b> trades, westerlies, polar easterlies — direction, strength, weather.</p><p><b>4. General circulation:</b> Hadley, Ferrel and Polar cells; ITCZ; Walker circulation.</p><p><b>5. Upper-air winds:</b> jet streams and Rossby waves and their role in weather.</p><p><b>Diagram:</b> idealised globe showing pressure belts, winds and the three cells (a must-draw diagram).</p><p><b>Conclusion:</b> the planetary system is modified by land–sea contrast, seasons and relief, giving monsoons and local winds.</p>',
        hi: '<p><b>प्रश्न: पृथ्वी की ग्रहीय वायुदाब पेटियों और पवन तंत्रों का वर्णन कीजिए।</b></p><p><b>भूमिका:</b> असमान तापन और पृथ्वी के घूर्णन से वायुदाब पेटियों व पवनों का वैश्विक प्रतिरूप बनता है।</p><p><b>1. वायुदाब पेटियाँ:</b> प्रत्येक गोलार्ध में चार पेटियाँ, तापजन्य बनाम गतिजन्य उत्पत्ति, मौसमी खिसकाव।</p><p><b>2. पवनों के नियंत्रक बल:</b> दाब प्रवणता, कोरिऑलिस, घर्षण, अभिकेंद्री; भू-विक्षेपी पवन; बाइस बैलट का नियम।</p><p><b>3. ग्रहीय पवनें:</b> व्यापारिक, पछुआ, ध्रुवीय पुरवा — दिशा, प्रबलता, मौसम।</p><p><b>4. सामान्य परिसंचरण:</b> हैडली, फ़ेरल व ध्रुवीय कोशिकाएँ; ITCZ; वॉकर परिसंचरण।</p><p><b>5. ऊपरी वायु पवनें:</b> जेट धाराएँ और रॉस्बी तरंगें तथा मौसम में उनकी भूमिका।</p><p><b>चित्र:</b> पेटियों, पवनों व तीनों कोशिकाओं वाला आदर्श ग्लोब (अवश्य बनाएँ)।</p><p><b>निष्कर्ष:</b> ग्रहीय तंत्र स्थल–जल विरोधाभास, ऋतुओं और उच्चावच से परिवर्तित होकर मानसून व स्थानीय पवनें बनाता है।</p>'
      }
    },
    {
      id: 'g2-t4',
      title: { en: 'Air Masses and Fronts', hi: 'वायुराशियाँ एवं वाताग्र' },
      concept: {
        en: '<p>An <b>air mass</b> is a huge body of air (hundreds to thousands of km across) with nearly uniform temperature and humidity at each level. It forms when air stays for a long time over a large, uniform <b>source region</b> (e.g. Siberian plains, Sahara, tropical oceans).</p><p><b>Classification (Tor Bergeron, Bergen school):</b> first letter for moisture — <b>c</b> (continental, dry) or <b>m</b> (maritime, moist); second for temperature — <b>T</b> (tropical), <b>P</b> (polar), <b>A</b> (Arctic/Antarctic), <b>E</b> (equatorial). So: cP (Siberia, northern Canada — cold, dry), mP (northern Pacific and Atlantic — cool, moist), cT (Sahara, Arabia, Thar — hot, dry), mT (Gulf of Mexico, subtropical oceans — warm, moist), cA/A (Arctic ice — very cold). Extra letters <b>k</b> (air colder than the surface it moves over — unstable) and <b>w</b> (warmer — stable).</p><p><b>Fronts</b> = boundary zones between two air masses of different temperature/density. Formation = <b>frontogenesis</b>; dying = frontolysis. Fronts are mainly a <b>mid-latitude</b> feature (air masses in the tropics are too similar).</p><ul><li><b>Cold front:</b> cold air pushes under warm air; <b>steep</b> slope; warm air rises fast → <b>cumulonimbus</b> clouds, thunderstorms, short heavy rain; temperature drops after passage.</li><li><b>Warm front:</b> warm air slides up over cold air; <b>gentle</b> slope; clouds in sequence cirrus → cirrostratus → altostratus → <b>nimbostratus</b>; long, steady light rain over a wide area.</li><li><b>Occluded front:</b> the faster cold front catches the warm front and lifts the warm air off the ground — final stage of a temperate cyclone.</li><li><b>Stationary front:</b> neither air mass advances.</li></ul><p>The <b>polar front theory</b> (Bergen school — Vilhelm and Jacob Bjerknes, Halvor Solberg, Tor Bergeron, c. 1918–1922) explained temperate cyclones as waves on the polar front.</p>',
        hi: '<p><b>वायुराशि (Air mass)</b> विशाल वायु पिंड (सैकड़ों से हज़ारों किमी चौड़ा) है जिसमें प्रत्येक स्तर पर तापमान व आर्द्रता लगभग समान होती है। यह तब बनती है जब वायु लंबे समय तक किसी बड़े, समरूप <b>उद्गम क्षेत्र (Source region)</b> पर ठहरती है (जैसे साइबेरिया के मैदान, सहारा, उष्णकटिबंधीय महासागर)।</p><p><b>वर्गीकरण (टॉर बर्जरॉन, बर्गेन संप्रदाय):</b> पहला अक्षर आर्द्रता के लिए — <b>c</b> (महाद्वीपीय, शुष्क) या <b>m</b> (सामुद्रिक, आर्द्र); दूसरा तापमान के लिए — <b>T</b> (उष्णकटिबंधीय), <b>P</b> (ध्रुवीय), <b>A</b> (आर्कटिक/अंटार्कटिक), <b>E</b> (विषुवतीय)। अतः: cP (साइबेरिया, उत्तरी कनाडा — ठंडी, शुष्क), mP (उत्तरी प्रशांत व अटलांटिक — शीतल, आर्द्र), cT (सहारा, अरब, थार — गर्म, शुष्क), mT (मैक्सिको की खाड़ी, उपोष्ण महासागर — गर्म, आर्द्र), cA/A (आर्कटिक बर्फ़ — अत्यंत ठंडी)। अतिरिक्त अक्षर <b>k</b> (जिस सतह पर चल रही उससे ठंडी — अस्थिर) और <b>w</b> (गर्म — स्थिर)।</p><p><b>वाताग्र (Fronts)</b> = भिन्न तापमान/घनत्व वाली दो वायुराशियों के बीच सीमा-क्षेत्र। बनना = <b>वाताग्र-जनन (Frontogenesis)</b>; समाप्त होना = वाताग्र-क्षय। वाताग्र मुख्यतः <b>मध्य अक्षांशों</b> की विशेषता हैं (उष्णकटिबंध में वायुराशियाँ बहुत मिलती-जुलती होती हैं)।</p><ul><li><b>शीत वाताग्र (Cold front):</b> ठंडी वायु गर्म वायु के नीचे घुसती है; <b>तीव्र</b> ढाल; गर्म वायु तेज़ी से उठती है → <b>कपासी-वर्षी (Cumulonimbus)</b> बादल, तड़ित झंझा, अल्पकालिक भारी वर्षा; गुज़रने के बाद तापमान गिरता है।</li><li><b>उष्ण वाताग्र (Warm front):</b> गर्म वायु ठंडी वायु के ऊपर चढ़ती है; <b>मंद</b> ढाल; बादलों का क्रम पक्षाभ → पक्षाभ-स्तरी → मध्य-स्तरी → <b>वर्षा-स्तरी (Nimbostratus)</b>; विस्तृत क्षेत्र में लंबी, लगातार हल्की वर्षा।</li><li><b>अधिविष्ट वाताग्र (Occluded front):</b> तेज़ शीत वाताग्र उष्ण वाताग्र को पकड़ लेता है और गर्म वायु को भूमि से ऊपर उठा देता है — शीतोष्ण चक्रवात की अंतिम अवस्था।</li><li><b>स्थिर वाताग्र (Stationary front):</b> कोई वायुराशि आगे नहीं बढ़ती।</li></ul><p><b>ध्रुवीय वाताग्र सिद्धांत</b> (बर्गेन संप्रदाय — विल्हेम व जैकब बर्कनीज़, हाल्वोर सोलबर्ग, टॉर बर्जरॉन, लगभग 1918–1922) ने शीतोष्ण चक्रवातों को ध्रुवीय वाताग्र पर लहरों के रूप में समझाया।</p>'
      },
      keyPoints: [
        { en: 'Source region must be large, uniform and with stagnant air.', hi: 'उद्गम क्षेत्र बड़ा, समरूप और ठहरी वायु वाला होना चाहिए।' },
        { en: 'c = continental (dry), m = maritime (moist); T, P, A, E for temperature.', hi: 'c = महाद्वीपीय (शुष्क), m = सामुद्रिक (आर्द्र); तापमान हेतु T, P, A, E।' },
        { en: 'cP: Siberia/Canada; cT: Sahara/Thar; mT: Gulf of Mexico; mP: N. Pacific & N. Atlantic.', hi: 'cP: साइबेरिया/कनाडा; cT: सहारा/थार; mT: मैक्सिको की खाड़ी; mP: उत्तरी प्रशांत व अटलांटिक।' },
        { en: 'Cold front: steep, cumulonimbus, short heavy showers.', hi: 'शीत वाताग्र: तीव्र ढाल, कपासी-वर्षी, अल्पकालिक भारी बौछार।' },
        { en: 'Warm front: gentle, nimbostratus, long steady drizzle.', hi: 'उष्ण वाताग्र: मंद ढाल, वर्षा-स्तरी, लंबी लगातार फुहार।' },
        { en: 'Occlusion = cold front overtakes warm front.', hi: 'अधिविष्टन = शीत वाताग्र उष्ण वाताग्र को पकड़ लेता है।' },
        { en: 'Polar front theory — Bergen school (Bjerknes).', hi: 'ध्रुवीय वाताग्र सिद्धांत — बर्गेन संप्रदाय (बर्कनीज़)।' }
      ],
      example: {
        en: 'In winter, cold dry cP air from Siberia is mostly blocked by the Himalaya, which is why north India is warmer than places at the same latitude in China. In summer, moist mT/mE air from the Indian Ocean brings the south-west monsoon.',
        hi: 'सर्दियों में साइबेरिया की ठंडी शुष्क cP वायु को हिमालय अधिकांशतः रोक देता है, इसीलिए उत्तर भारत चीन के समान अक्षांश वाले स्थानों से गर्म रहता है। ग्रीष्म में हिंद महासागर की आर्द्र mT/mE वायु दक्षिण-पश्चिम मानसून लाती है।'
      },
      table: {
        title: 'Cold front vs warm front',
        head: ['', 'Cold front', 'Warm front'],
        rows: [
          ['Slope', 'Steep', 'Gentle'],
          ['Speed', 'Faster', 'Slower'],
          ['Clouds', 'Cumulonimbus', 'Cirrus → altostratus → nimbostratus'],
          ['Rain', 'Short, heavy, thunderstorms', 'Long, steady, light, wide area'],
          ['After passage', 'Temperature falls, sky clears', 'Temperature rises']
        ]
      },
      trick: {
        en: '“Cold front = Cricket bouncer (steep, quick, violent). Warm front = Slow leg-spinner (gentle, long).” Air mass code: small letter = moisture (c/m), CAPITAL = temperature (T/P/A/E).',
        hi: '"शीत वाताग्र = क्रिकेट का बाउंसर (तेज़, खड़ा, प्रचंड)। उष्ण वाताग्र = धीमा लेग-स्पिनर (मंद, लंबा)।" वायुराशि कोड: छोटा अक्षर = आर्द्रता (c/m), बड़ा अक्षर = तापमान (T/P/A/E)।'
      },
      mindmap: {
        label: 'Air Masses & Fronts',
        children: [
          { label: 'Air masses', children: [ { label: 'Source region' }, { label: 'cP, mP, cT, mT, A, E' }, { label: 'Bergeron' } ] },
          { label: 'Fronts', children: [ { label: 'Cold — steep' }, { label: 'Warm — gentle' }, { label: 'Occluded' }, { label: 'Stationary' } ] },
          { label: 'Theory', children: [ { label: 'Polar front — Bergen school' } ] }
        ]
      },
      asked: {
        en: 'Match air mass with source region, compare cold and warm fronts (cloud types), occlusion, and author of polar front theory.',
        hi: 'वायुराशि व उद्गम क्षेत्र का सुमेलन, शीत व उष्ण वाताग्र की तुलना (बादल प्रकार), अधिविष्टन, और ध्रुवीय वाताग्र सिद्धांत के प्रतिपादक।'
      },
      answer: {
        en: '<p><b>Q: What are air masses? Classify them and explain the formation and types of fronts.</b></p><p><b>Intro:</b> define air mass and source region; importance for weather forecasting.</p><p><b>1. Conditions for formation:</b> extensive uniform surface, stable/stagnant air, long residence time.</p><p><b>2. Classification:</b> Bergeron’s scheme (c/m, T/P/A/E, k/w) with source regions and properties.</p><p><b>3. Modification:</b> heating/cooling from below, addition/removal of moisture as air masses travel.</p><p><b>4. Fronts:</b> frontogenesis; cold, warm, occluded, stationary fronts — slope, clouds, weather.</p><p><b>5. Role in weather:</b> temperate cyclones, polar front theory; Indian examples (western disturbances).</p><p><b>Diagram:</b> cross-sections of cold front and warm front showing cloud sequence; world map of air mass source regions.</p><p><b>Conclusion:</b> air masses and fronts are the building blocks of mid-latitude weather.</p>',
        hi: '<p><b>प्रश्न: वायुराशियाँ क्या हैं? इनका वर्गीकरण कीजिए तथा वाताग्रों के निर्माण व प्रकार समझाइए।</b></p><p><b>भूमिका:</b> वायुराशि व उद्गम क्षेत्र की परिभाषा; मौसम पूर्वानुमान में महत्व।</p><p><b>1. निर्माण की दशाएँ:</b> विस्तृत समरूप सतह, स्थिर/ठहरी वायु, लंबा ठहराव।</p><p><b>2. वर्गीकरण:</b> बर्जरॉन की योजना (c/m, T/P/A/E, k/w) उद्गम क्षेत्रों व गुणों सहित।</p><p><b>3. रूपांतरण:</b> चलते समय नीचे से तापन/शीतलन, आर्द्रता का जुड़ना/घटना।</p><p><b>4. वाताग्र:</b> वाताग्र-जनन; शीत, उष्ण, अधिविष्ट, स्थिर वाताग्र — ढाल, बादल, मौसम।</p><p><b>5. मौसम में भूमिका:</b> शीतोष्ण चक्रवात, ध्रुवीय वाताग्र सिद्धांत; भारतीय उदाहरण (पश्चिमी विक्षोभ)।</p><p><b>चित्र:</b> बादल-क्रम सहित शीत व उष्ण वाताग्र के अनुप्रस्थ काट; वायुराशि उद्गम क्षेत्रों का विश्व मानचित्र।</p><p><b>निष्कर्ष:</b> वायुराशियाँ और वाताग्र मध्य अक्षांशीय मौसम की आधारशिला हैं।</p>'
      }
    },
    {
      id: 'g2-t5',
      title: { en: 'Tropical and Temperate Cyclones', hi: 'उष्णकटिबंधीय एवं शीतोष्ण चक्रवात' },
      concept: {
        en: '<p>A <b>cyclone</b> is a low-pressure system with winds spiralling inward — <b>anticlockwise in NH</b>, clockwise in SH. An <b>anticyclone</b> is a high with outward, clockwise (NH) winds and fair weather.</p><p><b>Tropical cyclones</b> — conditions for formation:</p><ul><li>Large warm sea surface, temperature above about <b>26.5–27°C</b> (latent heat is their fuel).</li><li><b>Coriolis force</b> strong enough to start spinning — so they do <b>not form within ~5° of the equator</b>.</li><li>Weak vertical wind shear, a pre-existing low/disturbance, and upper-level divergence.</li></ul><p>Structure: calm <b>eye</b> with sinking air in the centre, a ring of violent winds and towering clouds — the <b>eye wall</b> — and spiral rain bands. They weaken on reaching land (moisture cut off) or cold water. Main damage: winds, very heavy rain and <b>storm surge</b>. Names: <b>hurricane</b> (Atlantic, Caribbean, East Pacific), <b>typhoon</b> (West Pacific, China Sea), <b>cyclone</b> (Indian Ocean), <b>willy-willy</b> (old name in NW Australia). North Indian Ocean cyclones peak in the pre-monsoon (April–May) and post-monsoon (October–December) seasons; the <b>Bay of Bengal</b> gets many more than the Arabian Sea.</p><p><b>Temperate (extratropical / frontal) cyclones</b> form along the <b>polar front</b> between 35° and 65° latitude, where cold polar and warm tropical air meet (Bjerknes’ polar front theory). Stages: stationary front → wave (incipient) → mature with warm sector between warm and cold fronts → <b>occlusion</b> → dissipation. They are much larger, move <b>west to east</b> with the westerlies, form over <b>both land and sea</b>, and bring changeable weather over days.</p><p><b>Tornadoes</b> are small (tens to hundreds of metres) but the most violent storms, common in the US Great Plains (“Tornado Alley”); over water they are waterspouts.</p>',
        hi: '<p><b>चक्रवात (Cyclone)</b> निम्न दाब तंत्र है जिसमें पवनें अंदर की ओर घूमती हैं — <b>उत्तरी गोलार्ध में घड़ी की विपरीत दिशा में</b>, दक्षिणी में घड़ी की दिशा में। <b>प्रतिचक्रवात (Anticyclone)</b> उच्च दाब है जिसमें पवनें बाहर की ओर (उत्तरी गोलार्ध में घड़ी की दिशा में) बहती हैं और मौसम साफ़ रहता है।</p><p><b>उष्णकटिबंधीय चक्रवात</b> — निर्माण की दशाएँ:</p><ul><li>बड़ी गर्म समुद्री सतह, तापमान लगभग <b>26.5–27°C</b> से अधिक (गुप्त ऊष्मा इनका ईंधन है)।</li><li>घूर्णन शुरू करने लायक <b>कोरिऑलिस बल</b> — इसलिए ये <b>विषुवत के ~5° के भीतर नहीं बनते</b>।</li><li>कमज़ोर ऊर्ध्वाधर पवन-अपरूपण, पहले से मौजूद निम्न दाब/विक्षोभ, और ऊपरी स्तर पर अपसरण।</li></ul><p>संरचना: केंद्र में शांत <b>चक्षु (Eye)</b> जिसमें वायु नीचे उतरती है, उसके चारों ओर प्रचंड पवनों व ऊँचे बादलों का वलय — <b>चक्षु-भित्ति (Eye wall)</b> — और सर्पिल वर्षा पट्टियाँ। स्थल पर पहुँचकर (नमी कटने से) या ठंडे जल पर ये कमज़ोर पड़ते हैं। मुख्य क्षति: पवनें, अति भारी वर्षा और <b>तूफ़ानी महोर्मि (Storm surge)</b>। नाम: <b>हरिकेन</b> (अटलांटिक, कैरिबियन, पूर्वी प्रशांत), <b>टाइफ़ून</b> (पश्चिमी प्रशांत, चीन सागर), <b>साइक्लोन</b> (हिंद महासागर), <b>विली-विली</b> (उत्तर-पश्चिम ऑस्ट्रेलिया का पुराना नाम)। उत्तरी हिंद महासागर में चक्रवात मानसून-पूर्व (अप्रैल–मई) और मानसून-पश्चात (अक्टूबर–दिसंबर) में अधिक; <b>बंगाल की खाड़ी</b> में अरब सागर से कहीं अधिक।</p><p><b>शीतोष्ण (बहिरूष्ण / वाताग्री) चक्रवात</b> 35° से 65° अक्षांश के बीच <b>ध्रुवीय वाताग्र</b> पर बनते हैं, जहाँ ठंडी ध्रुवीय और गर्म उष्णकटिबंधीय वायु मिलती है (बर्कनीज़ का ध्रुवीय वाताग्र सिद्धांत)। अवस्थाएँ: स्थिर वाताग्र → तरंग (आरंभिक) → उष्ण व शीत वाताग्र के बीच उष्ण खंड वाली परिपक्व अवस्था → <b>अधिविष्टन</b> → क्षय। ये बहुत बड़े होते हैं, पछुआ के साथ <b>पश्चिम से पूर्व</b> चलते हैं, <b>स्थल और समुद्र दोनों</b> पर बनते हैं, और कई दिनों तक परिवर्तनशील मौसम लाते हैं।</p><p><b>टॉरनेडो</b> छोटे (दसियों से सैकड़ों मीटर) पर सबसे प्रचंड तूफ़ान हैं, अमेरिका के विशाल मैदानों ("टॉरनेडो गली") में आम; जल पर इन्हें जल-स्तंभ (waterspout) कहते हैं।</p>'
      },
      keyPoints: [
        { en: 'Cyclone winds: anticlockwise in NH, clockwise in SH.', hi: 'चक्रवात की पवनें: उत्तरी गोलार्ध में वामावर्त, दक्षिणी में दक्षिणावर्त।' },
        { en: 'Tropical cyclones need SST > ~26.5–27°C and Coriolis force; none within ~5° of equator.', hi: 'उष्णकटिबंधीय चक्रवात को SST > ~26.5–27°C व कोरिऑलिस बल चाहिए; विषुवत के ~5° भीतर नहीं।' },
        { en: 'Eye = calm, sinking air; eye wall = strongest winds.', hi: 'चक्षु = शांत, अवरोही वायु; चक्षु-भित्ति = सबसे तेज़ पवनें।' },
        { en: 'Hurricane (Atlantic), typhoon (W Pacific), cyclone (Indian Ocean), willy-willy (NW Australia).', hi: 'हरिकेन (अटलांटिक), टाइफ़ून (पश्चिमी प्रशांत), साइक्लोन (हिंद महासागर), विली-विली (उ.प. ऑस्ट्रेलिया)।' },
        { en: 'Temperate cyclones: frontal, larger, move W → E, form over land and sea.', hi: 'शीतोष्ण चक्रवात: वाताग्री, बड़े, पश्चिम → पूर्व, स्थल व समुद्र दोनों पर।' },
        { en: 'Western disturbances affecting India are temperate (extratropical) systems from the Mediterranean region.', hi: 'भारत को प्रभावित करने वाले पश्चिमी विक्षोभ भूमध्यसागरीय क्षेत्र से आने वाले शीतोष्ण तंत्र हैं।' },
        { en: 'Storm surge causes most deaths in coastal cyclones.', hi: 'तटीय चक्रवातों में अधिकांश मौतें तूफ़ानी महोर्मि से।' }
      ],
      example: {
        en: 'The 1999 Odisha Super Cyclone killed about 10,000 people; after it, Odisha built cyclone shelters and early-warning systems, so Cyclone Phailin (2013) and Fani (2019) caused far fewer deaths through mass evacuation — a model of disaster management.',
        hi: '1999 के ओडिशा महाचक्रवात में लगभग 10,000 लोग मारे गए; इसके बाद ओडिशा ने चक्रवात आश्रय और पूर्व-चेतावनी तंत्र बनाए, जिससे चक्रवात फैलिन (2013) और फणि (2019) में बड़े पैमाने पर निकासी से मौतें बहुत कम हुईं — आपदा प्रबंधन का आदर्श।'
      },
      table: {
        title: 'Tropical vs temperate cyclone',
        head: ['', 'Tropical', 'Temperate'],
        rows: [
          ['Latitude', '~5°–30°', '~35°–65°'],
          ['Origin', 'Warm ocean, latent heat (thermal)', 'Fronts — polar front (dynamic)'],
          ['Fronts', 'None', 'Warm and cold fronts'],
          ['Size', 'Smaller (few hundred km)', 'Larger (up to ~2000 km)'],
          ['Wind speed', 'Very high', 'Moderate'],
          ['Movement', 'East → West (with trades), then recurve', 'West → East (with westerlies)'],
          ['Over land', 'Weakens quickly', 'Can form and persist'],
          ['Eye', 'Calm eye present', 'No eye']
        ]
      },
      trick: {
        en: 'Names: “Hurry to America, Tie-phone in China, Cycle in India, Willy in Australia.” Tropical cyclone needs “WARM C”: Warm water, Atmospheric instability, Rotation (Coriolis), Moisture, Calm upper winds (low shear).',
        hi: 'नाम: "अमेरिका में हरिकेन, चीन में टाइफ़ून, भारत में साइक्लोन, ऑस्ट्रेलिया में विली-विली।" उष्णकटिबंधीय चक्रवात के लिए: "गर्म पानी, घूमना (कोरिऑलिस), नमी, शांत ऊपरी पवनें"।'
      },
      mindmap: {
        label: 'Cyclones',
        children: [
          { label: 'Tropical', children: [ { label: 'SST > 26.5°C' }, { label: 'Eye & eye wall' }, { label: 'Storm surge' }, { label: 'Regional names' } ] },
          { label: 'Temperate', children: [ { label: 'Polar front' }, { label: 'Warm sector' }, { label: 'Occlusion' } ] },
          { label: 'Others', children: [ { label: 'Anticyclone' }, { label: 'Tornado' } ] }
        ]
      },
      asked: {
        en: 'Match regional names of tropical cyclones, conditions of formation, why none at the equator (A–R), comparison tropical vs temperate (NOT-type statements), stages of a temperate cyclone.',
        hi: 'उष्णकटिबंधीय चक्रवातों के क्षेत्रीय नामों का सुमेलन, निर्माण की दशाएँ, विषुवत पर क्यों नहीं (अभिकथन–कारण), उष्णकटिबंधीय बनाम शीतोष्ण तुलना ("सही नहीं" कथन), शीतोष्ण चक्रवात की अवस्थाएँ।'
      },
      answer: {
        en: '<p><b>Q: Compare the origin and characteristics of tropical and temperate cyclones.</b></p><p><b>Intro:</b> define cyclone; two broad families by latitude and origin.</p><p><b>1. Tropical cyclones — origin:</b> conditions (SST, Coriolis, low shear, disturbance, divergence); energy from latent heat.</p><p><b>2. Tropical cyclones — structure and behaviour:</b> eye, eye wall, rain bands; tracks and recurvature; regional names; hazards and Indian examples.</p><p><b>3. Temperate cyclones — origin:</b> polar front theory (Bergen school); stages of life cycle.</p><p><b>4. Temperate cyclones — characteristics:</b> fronts, warm sector, weather sequence, movement with westerlies; western disturbances in India.</p><p><b>5. Comparison table:</b> latitude, origin, size, wind speed, fronts, movement, eye, over land.</p><p><b>Diagram:</b> plan and cross-section of a tropical cyclone (eye, eye wall); stages of a frontal cyclone in plan.</p><p><b>Conclusion:</b> both redistribute heat and moisture; tropical cyclones are the bigger hazard for India’s coasts.</p>',
        hi: '<p><b>प्रश्न: उष्णकटिबंधीय एवं शीतोष्ण चक्रवातों की उत्पत्ति व विशेषताओं की तुलना कीजिए।</b></p><p><b>भूमिका:</b> चक्रवात की परिभाषा; अक्षांश व उत्पत्ति के आधार पर दो बड़े वर्ग।</p><p><b>1. उष्णकटिबंधीय चक्रवात — उत्पत्ति:</b> दशाएँ (SST, कोरिऑलिस, कम अपरूपण, विक्षोभ, अपसरण); गुप्त ऊष्मा से ऊर्जा।</p><p><b>2. उष्णकटिबंधीय चक्रवात — संरचना व व्यवहार:</b> चक्षु, चक्षु-भित्ति, वर्षा पट्टियाँ; मार्ग व पुनर्वक्रण; क्षेत्रीय नाम; आपदाएँ व भारतीय उदाहरण।</p><p><b>3. शीतोष्ण चक्रवात — उत्पत्ति:</b> ध्रुवीय वाताग्र सिद्धांत (बर्गेन संप्रदाय); जीवन-चक्र की अवस्थाएँ।</p><p><b>4. शीतोष्ण चक्रवात — विशेषताएँ:</b> वाताग्र, उष्ण खंड, मौसम का क्रम, पछुआ के साथ गति; भारत में पश्चिमी विक्षोभ।</p><p><b>5. तुलना-सारणी:</b> अक्षांश, उत्पत्ति, आकार, पवन वेग, वाताग्र, गति, चक्षु, स्थल पर व्यवहार।</p><p><b>चित्र:</b> उष्णकटिबंधीय चक्रवात का योजना व अनुप्रस्थ काट (चक्षु, चक्षु-भित्ति); वाताग्री चक्रवात की अवस्थाएँ।</p><p><b>निष्कर्ष:</b> दोनों ऊष्मा व आर्द्रता का पुनर्वितरण करते हैं; भारत के तटों के लिए उष्णकटिबंधीय चक्रवात बड़ा खतरा हैं।</p>'
      }
    },
    {
      id: 'g2-t6',
      title: { en: 'Indian Monsoon Mechanism, ENSO, La Niña and IOD', hi: 'भारतीय मानसून की क्रियाविधि, ENSO, ला नीना एवं IOD' },
      concept: {
        en: '<p><b>Monsoon</b> (from Arabic <i>mausim</i> = season) = seasonal reversal of winds, with wet summers and dry winters.</p><p><b>Theories:</b></p><ul><li><b>Classical thermal theory</b> (Edmund Halley, 1686): in summer the land heats more than the sea, a low forms over land and moist sea winds blow in — like a giant sea breeze. Simple but cannot explain breaks and year-to-year variation.</li><li><b>Dynamic / ITCZ theory</b> (H. Flohn): the ITCZ shifts north to the Ganga plain in summer (the <b>monsoon trough</b>); SE trades of the SH cross the equator and are deflected to the right (Coriolis) becoming the <b>south-west monsoon</b>.</li><li><b>Tibetan plateau and jet streams</b> (Flohn; P. Koteswaram): the heated Tibetan plateau acts as an elevated heat source; the <b>subtropical westerly jet</b> shifts from south of the Himalaya to north of Tibet in early June → sudden <b>onset/burst</b>; a <b>tropical easterly jet</b> forms over peninsular India.</li><li>Other factors: <b>Mascarene High</b> near Madagascar pushing air across the equator; the low-level <b>Somali (Findlater) jet</b> off East Africa; <b>ENSO</b>; <b>IOD</b>; MJO.</li></ul><p><b>Course of the monsoon:</b> onset over Kerala around <b>1 June</b>; two branches — <b>Arabian Sea</b> (heavy orographic rain on the Western Ghats, rain-shadow on the Deccan) and <b>Bay of Bengal</b> (hits NE India — Mawsynram/Cherrapunji, then turns west along the Ganga plain, rain decreasing westward); covers all of India by about <b>8 July</b>; <b>breaks</b> occur when the monsoon trough shifts to the Himalayan foothills; withdrawal from NW India from mid-September; <b>retreating/NE monsoon</b> brings Oct–Dec rain to the Tamil Nadu coast. Pre-monsoon local storms: <b>Mango showers</b> (Kerala, Karnataka), <b>Kalbaisakhi / Nor’westers</b> (West Bengal, Assam), <b>blossom (coffee) showers</b> (Karnataka). Winter rain in NW India from <b>western disturbances</b>.</p><p><b>ENSO:</b> <b>El Niño</b> = abnormal warming of the central and eastern equatorial Pacific (off Peru/Ecuador), appearing around Christmas; trade winds weaken, upwelling of the cold Peru current stops, fish catch collapses. The <b>Southern Oscillation</b> (identified by <b>Gilbert Walker</b>, 1920s) is the see-saw of pressure between the eastern Pacific (<b>Tahiti</b>) and the Indonesia–Australia region (<b>Darwin</b>); SOI = Tahiti minus Darwin — <b>negative during El Niño</b>. During El Niño the rising limb of the Walker circulation shifts east, so sinking air over India → often a <b>weak monsoon/drought</b>. <b>La Niña</b> = colder-than-normal eastern Pacific, stronger trades → usually a good monsoon.</p><p><b>Indian Ocean Dipole (IOD)</b> (Saji et al., 1999): <b>positive IOD</b> = western Indian Ocean (near Africa) warmer than eastern (near Sumatra) → generally <b>helps</b> the Indian monsoon; negative IOD does the opposite. A positive IOD can offset an El Niño (e.g. 1997).</p>',
        hi: '<p><b>मानसून</b> (अरबी <i>मौसिम</i> = ऋतु) = पवनों का मौसमी उत्क्रमण, आर्द्र ग्रीष्म और शुष्क शीत।</p><p><b>सिद्धांत:</b></p><ul><li><b>प्राचीन तापीय सिद्धांत</b> (एडमंड हैली, 1686): ग्रीष्म में स्थल समुद्र से अधिक गर्म होता है, स्थल पर निम्न दाब बनता है और आर्द्र समुद्री पवनें आती हैं — विशाल समुद्र समीर जैसा। सरल, पर विराम और वर्ष-दर-वर्ष परिवर्तन नहीं समझा पाता।</li><li><b>गतिक / ITCZ सिद्धांत</b> (एच. फ़्लोन): ग्रीष्म में ITCZ उत्तर की ओर गंगा मैदान तक खिसक जाता है (<b>मानसून द्रोणी / Monsoon trough</b>); दक्षिणी गोलार्ध की दक्षिण-पूर्वी व्यापारिक पवनें विषुवत पार करके दाईं ओर मुड़ती (कोरिऑलिस) और <b>दक्षिण-पश्चिम मानसून</b> बन जाती हैं।</li><li><b>तिब्बत पठार व जेट धाराएँ</b> (फ़्लोन; पी. कोटेश्वरम): गर्म तिब्बत पठार ऊँचाई पर ऊष्मा स्रोत का काम करता है; जून के आरंभ में <b>उपोष्ण पछुआ जेट</b> हिमालय के दक्षिण से हटकर तिब्बत के उत्तर चला जाता है → अचानक <b>आगमन/प्रस्फोट (Burst)</b>; प्रायद्वीपीय भारत पर <b>उष्णकटिबंधीय पूर्वी जेट</b> बनता है।</li><li>अन्य कारक: मेडागास्कर के पास <b>मस्कारेन उच्च दाब</b> जो वायु को विषुवत पार धकेलता है; पूर्वी अफ्रीका के पास निम्न-स्तरीय <b>सोमाली (फ़िंडलेटर) जेट</b>; <b>ENSO</b>; <b>IOD</b>; MJO।</li></ul><p><b>मानसून का क्रम:</b> केरल पर आगमन लगभग <b>1 जून</b>; दो शाखाएँ — <b>अरब सागर शाखा</b> (पश्चिमी घाट पर भारी पर्वतीय वर्षा, दक्कन पर वृष्टि-छाया) और <b>बंगाल की खाड़ी शाखा</b> (पूर्वोत्तर भारत — मॉसिनराम/चेरापूंजी, फिर गंगा मैदान के साथ पश्चिम की ओर, वर्षा पश्चिम की ओर घटती); लगभग <b>8 जुलाई</b> तक पूरे भारत में; मानसून द्रोणी हिमालय की तलहटी में खिसकने पर <b>विराम (Break)</b>; मध्य सितंबर से उत्तर-पश्चिम भारत से वापसी; <b>लौटता/उत्तर-पूर्वी मानसून</b> अक्टूबर–दिसंबर में तमिलनाडु तट पर वर्षा देता है। मानसून-पूर्व स्थानीय तूफ़ान: <b>आम्र वर्षा (Mango showers)</b> (केरल, कर्नाटक), <b>काल बैसाखी / नॉर्वेस्टर</b> (पश्चिम बंगाल, असम), <b>फूलों वाली (कॉफ़ी) बौछार</b> (कर्नाटक)। उत्तर-पश्चिम भारत में शीतकालीन वर्षा <b>पश्चिमी विक्षोभों</b> से।</p><p><b>ENSO:</b> <b>एल नीनो</b> = मध्य व पूर्वी विषुवतीय प्रशांत (पेरू/इक्वाडोर तट) का असामान्य गर्म होना, क्रिसमस के आसपास प्रकट; व्यापारिक पवनें कमज़ोर, ठंडी पेरू धारा का उत्प्रवाह (upwelling) रुकता, मछली उत्पादन गिरता है। <b>दक्षिणी दोलन (Southern Oscillation)</b> (<b>गिल्बर्ट वॉकर</b>, 1920 के दशक) = पूर्वी प्रशांत (<b>ताहिती</b>) और इंडोनेशिया–ऑस्ट्रेलिया क्षेत्र (<b>डार्विन</b>) के बीच दाब का झूला; SOI = ताहिती घटा डार्विन — <b>एल नीनो में ऋणात्मक</b>। एल नीनो में वॉकर परिसंचरण की आरोही भुजा पूर्व की ओर खिसकती है, भारत पर अवरोही वायु → प्रायः <b>कमज़ोर मानसून/सूखा</b>। <b>ला नीना</b> = पूर्वी प्रशांत सामान्य से ठंडा, व्यापारिक पवनें प्रबल → प्रायः अच्छा मानसून।</p><p><b>हिंद महासागर द्विध्रुव (IOD)</b> (साजी आदि, 1999): <b>धनात्मक IOD</b> = पश्चिमी हिंद महासागर (अफ्रीका के पास) पूर्वी (सुमात्रा के पास) से गर्म → सामान्यतः भारतीय मानसून को <b>सहायता</b>; ऋणात्मक IOD उलटा। धनात्मक IOD एल नीनो के प्रभाव को संतुलित कर सकता है (जैसे 1997)।</p>'
      },
      keyPoints: [
        { en: 'Halley (1686) — thermal theory; Flohn — ITCZ/dynamic and Tibet heating; Koteswaram — TEJ link.', hi: 'हैली (1686) — तापीय सिद्धांत; फ़्लोन — ITCZ/गतिक व तिब्बत तापन; कोटेश्वरम — TEJ संबंध।' },
        { en: 'STJ jumps north of Tibet in early June → sudden onset (burst).', hi: 'जून के आरंभ में STJ तिब्बत के उत्तर खिसकता है → अचानक आगमन (प्रस्फोट)।' },
        { en: 'Onset over Kerala ~1 June; whole country ~8 July.', hi: 'केरल पर आगमन ~1 जून; पूरे देश में ~8 जुलाई।' },
        { en: 'Mascarene High (near Madagascar) and Somali jet strengthen the SW monsoon.', hi: 'मस्कारेन उच्च दाब (मेडागास्कर के पास) व सोमाली जेट दक्षिण-पश्चिम मानसून को प्रबल करते हैं।' },
        { en: 'Tamil Nadu coast gets most rain from the NE (retreating) monsoon in Oct–Dec.', hi: 'तमिलनाडु तट को अधिकांश वर्षा अक्टूबर–दिसंबर में उत्तर-पूर्वी (लौटते) मानसून से।' },
        { en: 'El Niño → warm E. Pacific, negative SOI, often weak Indian monsoon; La Niña → opposite.', hi: 'एल नीनो → गर्म पूर्वी प्रशांत, ऋणात्मक SOI, प्रायः कमज़ोर भारतीय मानसून; ला नीना → उलटा।' },
        { en: 'Southern Oscillation: Gilbert Walker; SOI = Tahiti − Darwin pressure.', hi: 'दक्षिणी दोलन: गिल्बर्ट वॉकर; SOI = ताहिती − डार्विन दाब।' },
        { en: 'Positive IOD (warm west Indian Ocean) supports the Indian monsoon.', hi: 'धनात्मक IOD (गर्म पश्चिमी हिंद महासागर) भारतीय मानसून का समर्थन करता है।' }
      ],
      example: {
        en: 'In 2009 and 2015 (El Niño years) India had a drought or deficient monsoon. In 1997, despite a very strong El Niño, the monsoon was normal — a strong positive IOD is believed to have balanced it. In 2019, a positive IOD also contributed to above-normal rainfall.',
        hi: '2009 और 2015 (एल नीनो वर्ष) में भारत में सूखा या कमज़ोर मानसून रहा। 1997 में बहुत प्रबल एल नीनो के बावजूद मानसून सामान्य रहा — माना जाता है कि प्रबल धनात्मक IOD ने इसे संतुलित किया। 2019 में भी धनात्मक IOD ने सामान्य से अधिक वर्षा में योगदान दिया।'
      },
      table: {
        title: 'El Niño vs La Niña',
        head: ['', 'El Niño', 'La Niña'],
        rows: [
          ['Eastern Pacific SST', 'Warmer than normal', 'Colder than normal'],
          ['Trade winds', 'Weaken', 'Strengthen'],
          ['Peru upwelling / fishing', 'Suppressed, fish catch falls', 'Strong, good catch'],
          ['SOI (Tahiti − Darwin)', 'Negative', 'Positive'],
          ['Walker circulation', 'Weakens / shifts east', 'Strengthens'],
          ['Indian monsoon (usual)', 'Weak / drought', 'Normal to excess']
        ]
      },
      trick: {
        en: '“El Niño = Naughty boy who steals India’s rain; La Niña = Nice girl who brings it.” IOD: “Positive = Plenty of rain.” SOI sign: “El Niño Negative” (both N).',
        hi: '"एल नीनो = शरारती लड़का जो भारत की वर्षा चुराता है; ला नीना = अच्छी लड़की जो वर्षा लाती है।" IOD: "धनात्मक = भरपूर वर्षा"। SOI: "एल नीनो में ऋण (Negative)"।'
      },
      mindmap: {
        label: 'Indian Monsoon',
        children: [
          { label: 'Theories', children: [ { label: 'Thermal — Halley' }, { label: 'ITCZ — Flohn' }, { label: 'Jet streams — Tibet' } ] },
          { label: 'Course', children: [ { label: 'Onset 1 June' }, { label: 'Two branches' }, { label: 'Breaks' }, { label: 'Retreat / NE monsoon' } ] },
          { label: 'Teleconnections', children: [ { label: 'El Niño / La Niña' }, { label: 'Southern Oscillation' }, { label: 'IOD' } ] },
          { label: 'Local storms', children: [ { label: 'Mango showers' }, { label: 'Kalbaisakhi' }, { label: 'Western disturbances' } ] }
        ]
      },
      asked: {
        en: 'Assertion–reason on El Niño and monsoon, sequence of monsoon events, Mascarene High/Somali jet/TEJ facts, match local pre-monsoon storms with states, SOI stations (Tahiti–Darwin).',
        hi: 'एल नीनो व मानसून पर अभिकथन–कारण, मानसून घटनाओं का क्रम, मस्कारेन उच्च दाब/सोमाली जेट/TEJ तथ्य, मानसून-पूर्व स्थानीय तूफ़ानों व राज्यों का सुमेलन, SOI स्टेशन (ताहिती–डार्विन)।'
      },
      answer: {
        en: '<p><b>Q: Discuss the mechanism of the Indian monsoon in the light of modern theories.</b></p><p><b>Intro:</b> meaning of monsoon; India receives ~75% of its annual rain from the SW monsoon (June–September).</p><p><b>1. Classical thermal concept:</b> Halley; differential heating; limitations.</p><p><b>2. ITCZ / dynamic concept:</b> northward shift of ITCZ, monsoon trough, deflection of SE trades.</p><p><b>3. Upper-air circulation:</b> Tibetan heating, shift of STJ, TEJ, sudden onset.</p><p><b>4. Teleconnections:</b> El Niño, La Niña, Southern Oscillation, IOD, MJO; Mascarene High, Somali jet.</p><p><b>5. Rhythm of seasons:</b> onset, advance, breaks, withdrawal, NE monsoon; spatial rainfall distribution.</p><p><b>Diagram/map:</b> India map with monsoon branches, onset isochrones and rainfall belts; sketch of jet stream positions in winter vs summer.</p><p><b>Conclusion:</b> the monsoon is a coupled ocean–land–atmosphere system; no single theory explains it fully, which is why forecasting is still challenging.</p>',
        hi: '<p><b>प्रश्न: आधुनिक सिद्धांतों के आलोक में भारतीय मानसून की क्रियाविधि की विवेचना कीजिए।</b></p><p><b>भूमिका:</b> मानसून का अर्थ; भारत को वार्षिक वर्षा का ~75% दक्षिण-पश्चिम मानसून (जून–सितंबर) से मिलता है।</p><p><b>1. प्राचीन तापीय संकल्पना:</b> हैली; विभेदी तापन; सीमाएँ।</p><p><b>2. ITCZ / गतिक संकल्पना:</b> ITCZ का उत्तर की ओर खिसकना, मानसून द्रोणी, दक्षिण-पूर्वी व्यापारिक पवनों का विक्षेपण।</p><p><b>3. ऊपरी वायु परिसंचरण:</b> तिब्बत तापन, STJ का खिसकना, TEJ, अचानक आगमन।</p><p><b>4. दूरसंबंध (Teleconnections):</b> एल नीनो, ला नीना, दक्षिणी दोलन, IOD, MJO; मस्कारेन उच्च दाब, सोमाली जेट।</p><p><b>5. ऋतुओं की लय:</b> आगमन, प्रगति, विराम, वापसी, उत्तर-पूर्वी मानसून; वर्षा का स्थानिक वितरण।</p><p><b>चित्र/मानचित्र:</b> मानसून शाखाओं, आगमन तिथि-रेखाओं व वर्षा पेटियों सहित भारत का मानचित्र; शीत बनाम ग्रीष्म में जेट धारा की स्थिति का रेखाचित्र।</p><p><b>निष्कर्ष:</b> मानसून महासागर–स्थल–वायुमंडल का युग्मित तंत्र है; कोई एक सिद्धांत इसे पूरी तरह नहीं समझाता, इसलिए पूर्वानुमान अभी भी चुनौतीपूर्ण है।</p>'
      }
    },
    {
      id: 'g2-t7',
      title: { en: 'Climatic Classification — Köppen and Thornthwaite', hi: 'जलवायु वर्गीकरण — कोपेन एवं थॉर्नथ्वेट' },
      concept: {
        en: '<p><b>Wladimir Köppen</b> (first scheme 1900, major revision 1918, final 1936) gave the most widely used <b>empirical</b> classification. It uses <b>mean monthly temperature and precipitation</b>, with boundaries chosen to match <b>natural vegetation</b> zones. Letters (capital = main group):</p><ul><li><b>A — Tropical humid:</b> coolest month ≥ 18°C. Af (rainforest, no dry season), Am (monsoon), Aw (savanna, dry winter).</li><li><b>B — Dry:</b> evaporation exceeds precipitation. BW (desert), BS (steppe); h = hot, k = cold.</li><li><b>C — Warm temperate (mesothermal):</b> coldest month between 18°C and −3°C. Cs (Mediterranean, dry summer), Cw (dry winter), Cf (no dry season).</li><li><b>D — Cold snow-forest (microthermal):</b> coldest month ≤ −3°C, warmest > 10°C. Df, Dw.</li><li><b>E — Polar:</b> warmest month < 10°C. ET (tundra, 0–10°C), EF (ice cap, below 0°C).</li><li>(<b>H</b> for highlands was added later by others, e.g. Trewartha.)</li></ul><p>Small letters: <b>f</b> = no dry season, <b>m</b> = monsoon (short dry season), <b>w</b> = dry winter, <b>s</b> = dry summer; third letters a, b, c, d for summer heat.</p><p><b>Köppen types in India (NCERT):</b> Amw — west coast south of Goa; As — Coromandel coast of Tamil Nadu; Aw — most of the peninsular plateau; BShw — semi-arid parts of NW Gujarat, W Rajasthan, Punjab; BWhw — extreme western Rajasthan (Thar); Cwg — Ganga plain, E Rajasthan, N Madhya Pradesh, most of NE India; Dfc — Arunachal Pradesh; E — high mountains of J&K/Ladakh, Himachal, Uttarakhand.</p><p><b>C.W. Thornthwaite:</b> <b>1931</b> scheme used <b>precipitation effectiveness (P/E index)</b> and <b>temperature efficiency (T/E index)</b>, giving humidity provinces A (wet, rainforest), B (humid, forest), C (subhumid, grassland), D (semi-arid, steppe), E (arid, desert) and temperature provinces A′ (tropical) to F′ (frost). His <b>1948</b> scheme introduced <b>potential evapotranspiration (PE)</b> and a <b>moisture index</b> based on water surplus and deficit (water balance) — moisture regions from A (perhumid) through B (humid), C2 (moist subhumid), C1 (dry subhumid), D (semi-arid) to E (arid).</p><p>Other schemes: Trewartha (modified Köppen), Strahler (genetic — based on air masses).</p>',
        hi: '<p><b>व्लादिमीर कोपेन</b> (पहली योजना 1900, प्रमुख संशोधन 1918, अंतिम 1936) ने सबसे अधिक प्रयुक्त <b>आनुभविक (Empirical)</b> वर्गीकरण दिया। इसमें <b>मासिक औसत तापमान व वर्षा</b> का उपयोग है, और सीमाएँ <b>प्राकृतिक वनस्पति</b> क्षेत्रों से मेल खाने के लिए चुनी गईं। अक्षर (बड़ा अक्षर = मुख्य वर्ग):</p><ul><li><b>A — उष्णकटिबंधीय आर्द्र:</b> सबसे ठंडा महीना ≥ 18°C। Af (वर्षावन, शुष्क ऋतु नहीं), Am (मानसूनी), Aw (सवाना, शुष्क शीत)।</li><li><b>B — शुष्क:</b> वाष्पीकरण वर्षा से अधिक। BW (मरुस्थल), BS (स्टेपी); h = गर्म, k = ठंडा।</li><li><b>C — उष्ण शीतोष्ण (मध्यतापी):</b> सबसे ठंडा महीना 18°C और −3°C के बीच। Cs (भूमध्यसागरीय, शुष्क ग्रीष्म), Cw (शुष्क शीत), Cf (शुष्क ऋतु नहीं)।</li><li><b>D — शीत हिम-वन (सूक्ष्मतापी):</b> सबसे ठंडा महीना ≤ −3°C, सबसे गर्म > 10°C। Df, Dw।</li><li><b>E — ध्रुवीय:</b> सबसे गर्म महीना < 10°C। ET (टुंड्रा, 0–10°C), EF (हिम टोपी, 0°C से नीचे)।</li><li>(उच्चभूमि हेतु <b>H</b> बाद में अन्य विद्वानों, जैसे ट्रिवार्था, ने जोड़ा।)</li></ul><p>छोटे अक्षर: <b>f</b> = शुष्क ऋतु नहीं, <b>m</b> = मानसूनी (छोटी शुष्क ऋतु), <b>w</b> = शुष्क शीत, <b>s</b> = शुष्क ग्रीष्म; तीसरे अक्षर a, b, c, d ग्रीष्म ताप हेतु।</p><p><b>भारत में कोपेन प्रकार (NCERT):</b> Amw — गोवा के दक्षिण पश्चिमी तट; As — तमिलनाडु का कोरोमंडल तट; Aw — अधिकांश प्रायद्वीपीय पठार; BShw — उत्तर-पश्चिम गुजरात, पश्चिमी राजस्थान, पंजाब के अर्ध-शुष्क भाग; BWhw — सुदूर पश्चिमी राजस्थान (थार); Cwg — गंगा मैदान, पूर्वी राजस्थान, उत्तरी मध्य प्रदेश, अधिकांश पूर्वोत्तर भारत; Dfc — अरुणाचल प्रदेश; E — जम्मू-कश्मीर/लद्दाख, हिमाचल, उत्तराखंड के ऊँचे पर्वत।</p><p><b>सी.डब्ल्यू. थॉर्नथ्वेट:</b> <b>1931</b> की योजना में <b>वर्षण प्रभाविता (P/E सूचकांक)</b> और <b>तापीय दक्षता (T/E सूचकांक)</b> का उपयोग — आर्द्रता प्रांत A (आर्द्र, वर्षावन), B (नम, वन), C (उप-आर्द्र, घास भूमि), D (अर्ध-शुष्क, स्टेपी), E (शुष्क, मरुस्थल) तथा तापीय प्रांत A′ (उष्णकटिबंधीय) से F′ (तुषार) तक। <b>1948</b> की योजना में <b>संभाव्य वाष्पोत्सर्जन (Potential Evapotranspiration — PE)</b> और जल आधिक्य व कमी (जल संतुलन) पर आधारित <b>आर्द्रता सूचकांक</b> — आर्द्रता प्रदेश A (अति आर्द्र) से B (आर्द्र), C2 (नम उप-आर्द्र), C1 (शुष्क उप-आर्द्र), D (अर्ध-शुष्क) होते हुए E (शुष्क) तक।</p><p>अन्य योजनाएँ: ट्रिवार्था (संशोधित कोपेन), स्ट्रेलर (जननिक — वायुराशियों पर आधारित)।</p>'
      },
      keyPoints: [
        { en: 'Köppen: empirical, based on temperature, precipitation and vegetation; 5 main groups A–E.', hi: 'कोपेन: आनुभविक, तापमान, वर्षा व वनस्पति पर आधारित; 5 मुख्य वर्ग A–E।' },
        { en: 'A: coldest month ≥ 18°C; E: warmest month < 10°C; B: defined by dryness, not temperature.', hi: 'A: सबसे ठंडा महीना ≥ 18°C; E: सबसे गर्म महीना < 10°C; B: शुष्कता से परिभाषित, तापमान से नहीं।' },
        { en: 'f = no dry season, m = monsoon, w = dry winter, s = dry summer.', hi: 'f = शुष्क ऋतु नहीं, m = मानसूनी, w = शुष्क शीत, s = शुष्क ग्रीष्म।' },
        { en: 'Cs = Mediterranean climate (dry summer, winter rain).', hi: 'Cs = भूमध्यसागरीय जलवायु (शुष्क ग्रीष्म, शीतकालीन वर्षा)।' },
        { en: 'India: As = Coromandel coast; Amw = west coast south of Goa; Dfc = Arunachal; BWhw = W Rajasthan.', hi: 'भारत: As = कोरोमंडल तट; Amw = गोवा के दक्षिण पश्चिमी तट; Dfc = अरुणाचल; BWhw = पश्चिमी राजस्थान।' },
        { en: 'Thornthwaite 1931: P/E and T/E indices; 1948: potential evapotranspiration and moisture index.', hi: 'थॉर्नथ्वेट 1931: P/E व T/E सूचकांक; 1948: संभाव्य वाष्पोत्सर्जन व आर्द्रता सूचकांक।' },
        { en: 'Strahler’s classification is genetic (air masses).', hi: 'स्ट्रेलर का वर्गीकरण जननिक (वायुराशियाँ) है।' }
      ],
      example: {
        en: 'Chennai (As) gets its main rain in October–December from the NE monsoon, unlike Mumbai (Amw) which gets it in June–September — that is why Köppen gives Tamil Nadu’s coast the letter “s” (dry summer).',
        hi: 'चेन्नई (As) को मुख्य वर्षा अक्टूबर–दिसंबर में उत्तर-पूर्वी मानसून से मिलती है, जबकि मुंबई (Amw) को जून–सितंबर में — इसीलिए कोपेन ने तमिलनाडु तट को "s" (शुष्क ग्रीष्म) अक्षर दिया।'
      },
      table: {
        title: 'Köppen main groups',
        head: ['Group', 'Criterion', 'Sub-types / example'],
        rows: [
          ['A Tropical humid', 'Coldest month ≥ 18°C', 'Af (Amazon), Am (Kerala coast), Aw (savanna)'],
          ['B Dry', 'Evaporation > precipitation', 'BWh (Sahara, Thar), BSh, BWk, BSk'],
          ['C Warm temperate', 'Coldest month 18°C to −3°C', 'Cs (Mediterranean), Cwg (Ganga plain), Cfb (W Europe)'],
          ['D Cold snow-forest', 'Coldest ≤ −3°C, warmest > 10°C', 'Df (Siberia, Canada), Dw (NE Asia)'],
          ['E Polar', 'Warmest month < 10°C', 'ET (tundra), EF (ice cap)']
        ]
      },
      trick: {
        en: 'Köppen groups from equator to pole: “A Big Cold Dog Escapes” — A, B, C, D, E. Small letters: “f = full (rain all year), w = winter dry, s = summer dry, m = monsoon.” Thornthwaite 1948 = “PE” — think “Physical Education of plants: how much water they could sweat”.',
        hi: 'विषुवत से ध्रुव तक कोपेन वर्ग: "A B C D E" — "अब चलो दादा ऍक्सप्रेस"। छोटे अक्षर: "f = full (वर्ष भर वर्षा), w = winter शुष्क, s = summer शुष्क, m = मानसून"। थॉर्नथ्वेट 1948 = "PE" — "पौधे कितना पसीना (वाष्पोत्सर्जन) बहा सकते हैं"।'
      },
      mindmap: {
        label: 'Climate Classification',
        children: [
          { label: 'Köppen', children: [ { label: 'A B C D E' }, { label: 'f, m, w, s' }, { label: 'Vegetation-based' }, { label: 'India types' } ] },
          { label: 'Thornthwaite', children: [ { label: '1931: P/E, T/E' }, { label: '1948: PE, moisture index' } ] },
          { label: 'Others', children: [ { label: 'Trewartha' }, { label: 'Strahler genetic' } ] }
        ]
      },
      asked: {
        en: 'Match Köppen type with Indian region (very frequent), meaning of letters (s, w, m, f), group thresholds (18°C, 10°C), and Thornthwaite’s PE/P-E index basis.',
        hi: 'कोपेन प्रकार व भारतीय क्षेत्र का सुमेलन (बहुत बार), अक्षरों का अर्थ (s, w, m, f), वर्ग सीमाएँ (18°C, 10°C), और थॉर्नथ्वेट के PE/P-E सूचकांक का आधार।'
      },
      answer: {
        en: '<p><b>Q: Critically examine Köppen’s scheme of climatic classification.</b></p><p><b>Intro:</b> need for classifying climates; empirical vs genetic approaches; Köppen’s scheme is the most widely used.</p><p><b>1. Basis:</b> mean monthly temperature and precipitation; vegetation boundaries (de Candolle’s plant groups); revisions 1918, 1936.</p><p><b>2. Major groups and criteria:</b> A, B, C, D, E with thresholds.</p><p><b>3. Sub-types and symbols:</b> f, m, w, s; BW/BS; ET/EF; a–d; examples worldwide.</p><p><b>4. Application to India:</b> Amw, As, Aw, BShw, BWhw, Cwg, Dfc, E with regions.</p><p><b>5. Merits and criticism:</b> simple, quantitative, data easily available; but ignores causes (air masses), boundaries arbitrary, P/E effect not considered properly, mountains not handled. Compare with Thornthwaite (PE-based) and Strahler (genetic).</p><p><b>Map:</b> world or India map of Köppen climatic regions.</p><p><b>Conclusion:</b> despite limitations, Köppen remains the standard reference scheme in geography and climate science.</p>',
        hi: '<p><b>प्रश्न: कोपेन की जलवायु वर्गीकरण योजना का आलोचनात्मक परीक्षण कीजिए।</b></p><p><b>भूमिका:</b> जलवायु वर्गीकरण की आवश्यकता; आनुभविक बनाम जननिक उपागम; कोपेन की योजना सर्वाधिक प्रयुक्त।</p><p><b>1. आधार:</b> मासिक औसत तापमान व वर्षा; वनस्पति सीमाएँ (डी कैंडोल के पादप समूह); संशोधन 1918, 1936।</p><p><b>2. मुख्य वर्ग व मानदंड:</b> A, B, C, D, E सीमाओं सहित।</p><p><b>3. उप-प्रकार व प्रतीक:</b> f, m, w, s; BW/BS; ET/EF; a–d; विश्व के उदाहरण।</p><p><b>4. भारत पर अनुप्रयोग:</b> Amw, As, Aw, BShw, BWhw, Cwg, Dfc, E क्षेत्रों सहित।</p><p><b>5. गुण व आलोचना:</b> सरल, मात्रात्मक, आँकड़े सुलभ; पर कारणों (वायुराशियों) की उपेक्षा, सीमाएँ मनमानी, वाष्पीकरण प्रभाव पर्याप्त नहीं, पर्वतों का उचित समावेश नहीं। थॉर्नथ्वेट (PE-आधारित) व स्ट्रेलर (जननिक) से तुलना।</p><p><b>मानचित्र:</b> कोपेन जलवायु प्रदेशों का विश्व या भारत मानचित्र।</p><p><b>निष्कर्ष:</b> सीमाओं के बावजूद कोपेन भूगोल व जलवायु विज्ञान में मानक संदर्भ योजना बनी हुई है।</p>'
      }
    },
    {
      id: 'g2-t8',
      title: { en: 'Climate Change', hi: 'जलवायु परिवर्तन' },
      concept: {
        en: '<p><b>Climate change</b> = long-term change in average weather (decades or longer). The Earth has had ice ages and warm periods throughout its history, but present warming is unusually fast and mainly human-caused.</p><p><b>Evidence of past climates:</b> ice cores (trapped air bubbles), tree rings (<b>dendrochronology</b>), pollen in lake sediments, corals, glacial deposits, ocean sediments, historical records. Recent past: <b>Medieval Warm Period</b> and <b>Little Ice Age</b> (roughly 14th–19th century).</p><p><b>Natural causes:</b></p><ul><li><b>Milankovitch cycles</b> (astronomical): eccentricity of orbit (~100,000 years), obliquity/tilt of axis (~41,000 years, between about 22.1° and 24.5°), precession of the axis (~26,000 years). They explain the timing of Pleistocene glacial–interglacial cycles.</li><li>Changes in solar output (sunspot cycles).</li><li>Volcanic eruptions — sulphate aerosols cool the Earth for a year or two (e.g. Mt Pinatubo, 1991).</li><li>Movement of continents and ocean circulation changes (over millions of years).</li></ul><p><b>Human causes:</b> burning fossil fuels and deforestation raise <b>greenhouse gases</b> — CO₂ (from ~280 ppm pre-industrial to ~420 ppm), methane (rice paddies, cattle, wetlands, leaks), nitrous oxide (fertilisers), CFCs/HFCs. This strengthens the greenhouse effect. IPCC AR6 (2021) found the world about <b>1.1°C warmer</b> than 1850–1900 and called human influence “unequivocal”.</p><p><b>Impacts:</b> glacier retreat (Himalayan glaciers — “Third Pole”), sea-level rise (thermal expansion + ice melt), more intense heatwaves, extreme rainfall, droughts, coral bleaching, shifting crop zones, threats to low islands (Maldives, Lakshadweep, Sundarbans).</p><p><b>Global response (chronology):</b> <b>IPCC</b> set up in <b>1988</b> by WMO and UNEP → <b>UNFCCC</b> adopted at the <b>Rio Earth Summit, 1992</b> → <b>Kyoto Protocol 1997</b> (binding targets for developed countries; in force 2005) → <b>Paris Agreement 2015</b> (keep warming well below 2°C, try for 1.5°C; countries submit NDCs). India: National Action Plan on Climate Change (NAPCC, 2008) with 8 missions; net-zero target 2070 (announced at COP26, Glasgow, 2021). Note: the <b>Montreal Protocol (1987)</b> is about the ozone layer, though phasing out CFCs also helped the climate.</p>',
        hi: '<p><b>जलवायु परिवर्तन</b> = औसत मौसम में दीर्घकालिक (दशकों या अधिक) परिवर्तन। पृथ्वी के इतिहास में हिमयुग और उष्ण काल आते रहे, पर वर्तमान तापन असामान्य रूप से तेज़ और मुख्यतः मानवजनित है।</p><p><b>पुरा-जलवायु के प्रमाण:</b> हिम क्रोड (फँसे वायु बुलबुले), वृक्ष वलय (<b>वृक्षकालानुक्रम / Dendrochronology</b>), झील अवसादों में पराग, प्रवाल, हिमनदीय निक्षेप, महासागरीय अवसाद, ऐतिहासिक अभिलेख। निकट अतीत: <b>मध्ययुगीन उष्ण काल</b> और <b>लघु हिमयुग</b> (लगभग 14वीं–19वीं शताब्दी)।</p><p><b>प्राकृतिक कारण:</b></p><ul><li><b>मिलानकोविच चक्र</b> (खगोलीय): कक्षा की उत्केंद्रता (~1,00,000 वर्ष), अक्ष का झुकाव (~41,000 वर्ष, लगभग 22.1° से 24.5° के बीच), अक्ष का पुरस्सरण (~26,000 वर्ष)। ये प्लीस्टोसीन हिमनद–अंतर्हिमनद चक्रों का समय समझाते हैं।</li><li>सौर ऊर्जा उत्पादन में परिवर्तन (सौर कलंक चक्र)।</li><li>ज्वालामुखी उद्गार — सल्फ़ेट एरोसॉल एक-दो वर्ष के लिए पृथ्वी को ठंडा करते हैं (जैसे माउंट पिनाटुबो, 1991)।</li><li>महाद्वीपों का खिसकना व महासागरीय परिसंचरण में परिवर्तन (लाखों वर्षों में)।</li></ul><p><b>मानवीय कारण:</b> जीवाश्म ईंधन जलाना और वनोन्मूलन <b>ग्रीनहाउस गैसें</b> बढ़ाते हैं — CO₂ (औद्योगिक-पूर्व ~280 ppm से ~420 ppm), मीथेन (धान के खेत, पशु, आर्द्रभूमि, रिसाव), नाइट्रस ऑक्साइड (उर्वरक), CFC/HFC। इससे ग्रीनहाउस प्रभाव प्रबल होता है। IPCC AR6 (2021) के अनुसार विश्व 1850–1900 की तुलना में लगभग <b>1.1°C गर्म</b> है और मानव प्रभाव "असंदिग्ध" है।</p><p><b>प्रभाव:</b> हिमनदों का पीछे हटना (हिमालयी हिमनद — "तीसरा ध्रुव"), समुद्र-तल वृद्धि (तापीय प्रसार + बर्फ़ पिघलना), अधिक तीव्र लू, अति वर्षा, सूखा, प्रवाल विरंजन, फ़सल क्षेत्रों का खिसकना, निचले द्वीपों (मालदीव, लक्षद्वीप, सुंदरबन) को खतरा।</p><p><b>वैश्विक प्रतिक्रिया (कालक्रम):</b> WMO व UNEP द्वारा <b>1988</b> में <b>IPCC</b> की स्थापना → <b>रियो पृथ्वी सम्मेलन, 1992</b> में <b>UNFCCC</b> स्वीकृत → <b>क्योटो प्रोटोकॉल 1997</b> (विकसित देशों हेतु बाध्यकारी लक्ष्य; 2005 में लागू) → <b>पेरिस समझौता 2015</b> (तापन 2°C से काफ़ी नीचे, 1.5°C का प्रयास; देश NDC प्रस्तुत करते हैं)। भारत: जलवायु परिवर्तन पर राष्ट्रीय कार्य योजना (NAPCC, 2008) 8 मिशनों सहित; नेट-ज़ीरो लक्ष्य 2070 (COP26, ग्लासगो, 2021 में घोषित)। ध्यान दें: <b>मॉन्ट्रियल प्रोटोकॉल (1987)</b> ओज़ोन परत से संबंधित है, यद्यपि CFC हटाने से जलवायु को भी लाभ हुआ।</p>'
      },
      keyPoints: [
        { en: 'Milankovitch: eccentricity ~100,000 yr, obliquity ~41,000 yr, precession ~26,000 yr.', hi: 'मिलानकोविच: उत्केंद्रता ~1,00,000 वर्ष, झुकाव ~41,000 वर्ष, पुरस्सरण ~26,000 वर्ष।' },
        { en: 'Big volcanic eruptions cause short-term cooling (Pinatubo 1991).', hi: 'बड़े ज्वालामुखी उद्गार अल्पकालिक शीतलन लाते हैं (पिनाटुबो 1991)।' },
        { en: 'CO₂ rose from ~280 ppm (pre-industrial) to ~420 ppm.', hi: 'CO₂ ~280 ppm (औद्योगिक-पूर्व) से ~420 ppm तक बढ़ा।' },
        { en: 'IPCC AR6: ~1.1°C warming; human influence unequivocal.', hi: 'IPCC AR6: ~1.1°C तापन; मानव प्रभाव असंदिग्ध।' },
        { en: 'IPCC 1988 → UNFCCC 1992 → Kyoto 1997 → Paris 2015.', hi: 'IPCC 1988 → UNFCCC 1992 → क्योटो 1997 → पेरिस 2015।' },
        { en: 'Montreal Protocol (1987) is for ozone, not directly climate.', hi: 'मॉन्ट्रियल प्रोटोकॉल (1987) ओज़ोन के लिए है, सीधे जलवायु के लिए नहीं।' },
        { en: 'India: NAPCC 2008 (8 missions); net zero by 2070.', hi: 'भारत: NAPCC 2008 (8 मिशन); 2070 तक नेट ज़ीरो।' }
      ],
      example: {
        en: 'The Gangotri glacier has been retreating for decades; the 2013 Kedarnath disaster and the 2023 Sikkim glacial lake outburst (South Lhonak) show how warming and extreme rain raise Himalayan hazards.',
        hi: 'गंगोत्री हिमनद दशकों से पीछे हट रहा है; 2013 की केदारनाथ आपदा और 2023 का सिक्किम हिमनद झील विस्फोट (दक्षिण ल्होनक) दिखाते हैं कि तापन और अति वर्षा हिमालयी आपदाओं को कैसे बढ़ाते हैं।'
      },
      table: {
        title: 'Milestones in climate governance',
        head: ['Year', 'Event', 'Key point'],
        rows: [
          ['1987', 'Montreal Protocol', 'Ozone-depleting substances (CFCs)'],
          ['1988', 'IPCC set up', 'By WMO and UNEP; assessment reports'],
          ['1992', 'UNFCCC (Rio Earth Summit)', 'Framework convention; COPs yearly'],
          ['1997', 'Kyoto Protocol', 'Binding targets for developed countries'],
          ['2015', 'Paris Agreement', 'Well below 2°C, aim 1.5°C; NDCs'],
          ['2021', 'COP26 Glasgow', 'India’s net-zero 2070 pledge']
        ]
      },
      trick: {
        en: 'Milankovitch “E-O-P = 100–41–26 (thousand years)” — “Every Orbit Pauses: 100, 41, 26”. Climate treaties “I-U-K-P” = “I Understand Kyoto’s Promise” → IPCC 1988, UNFCCC 1992, Kyoto 1997, Paris 2015.',
        hi: 'मिलानकोविच "उ-झु-पु = 100–41–26 (हज़ार वर्ष)"। जलवायु संधियाँ "I-U-K-P" → IPCC 88, UNFCCC 92, क्योटो 97, पेरिस 15 — "इंडिया यूज़ करे कम पेट्रोल"।'
      },
      mindmap: {
        label: 'Climate Change',
        children: [
          { label: 'Evidence', children: [ { label: 'Ice cores' }, { label: 'Tree rings' }, { label: 'Pollen, corals' } ] },
          { label: 'Natural causes', children: [ { label: 'Milankovitch' }, { label: 'Solar output' }, { label: 'Volcanoes' } ] },
          { label: 'Human causes', children: [ { label: 'GHGs' }, { label: 'Deforestation' } ] },
          { label: 'Response', children: [ { label: 'IPCC, UNFCCC' }, { label: 'Kyoto, Paris' }, { label: 'NAPCC' } ] }
        ]
      },
      asked: {
        en: 'Chronology of climate agreements, Milankovitch periods, “which is NOT a natural cause”, greenhouse gases, IPCC facts.',
        hi: 'जलवायु समझौतों का कालक्रम, मिलानकोविच अवधियाँ, "कौन-सा प्राकृतिक कारण नहीं है", ग्रीनहाउस गैसें, IPCC तथ्य।'
      },
      answer: {
        en: '<p><b>Q: Examine the causes and consequences of climate change with special reference to India.</b></p><p><b>Intro:</b> define climate change vs variability; IPCC AR6 finding (~1.1°C warming).</p><p><b>1. Evidence:</b> instrumental records, ice cores, tree rings, glacier retreat, sea-level rise.</p><p><b>2. Natural causes:</b> Milankovitch cycles, solar variation, volcanism, plate movements.</p><p><b>3. Anthropogenic causes:</b> GHG emissions by sector, land-use change, aerosols.</p><p><b>4. Consequences:</b> global (sea level, extremes, ecosystems) and Indian (monsoon variability, heatwaves, Himalayan glaciers, coastal cities, agriculture, health).</p><p><b>5. Mitigation and adaptation:</b> IPCC, UNFCCC, Kyoto, Paris; India’s NAPCC, renewable energy targets, net zero 2070.</p><p><b>Diagram:</b> graph of rising CO₂ and temperature; sketch map of vulnerable regions of India.</p><p><b>Conclusion:</b> climate change is a development issue; equity (“common but differentiated responsibilities”) and local adaptation are key.</p>',
        hi: '<p><b>प्रश्न: भारत के विशेष संदर्भ में जलवायु परिवर्तन के कारणों और परिणामों का परीक्षण कीजिए।</b></p><p><b>भूमिका:</b> जलवायु परिवर्तन बनाम परिवर्तनशीलता की परिभाषा; IPCC AR6 निष्कर्ष (~1.1°C तापन)।</p><p><b>1. प्रमाण:</b> उपकरणीय अभिलेख, हिम क्रोड, वृक्ष वलय, हिमनदों का पीछे हटना, समुद्र-तल वृद्धि।</p><p><b>2. प्राकृतिक कारण:</b> मिलानकोविच चक्र, सौर परिवर्तन, ज्वालामुखी, प्लेट गति।</p><p><b>3. मानवजनित कारण:</b> क्षेत्रवार GHG उत्सर्जन, भूमि-उपयोग परिवर्तन, एरोसॉल।</p><p><b>4. परिणाम:</b> वैश्विक (समुद्र-तल, चरम घटनाएँ, पारितंत्र) और भारतीय (मानसून परिवर्तनशीलता, लू, हिमालयी हिमनद, तटीय नगर, कृषि, स्वास्थ्य)।</p><p><b>5. शमन व अनुकूलन:</b> IPCC, UNFCCC, क्योटो, पेरिस; भारत की NAPCC, नवीकरणीय ऊर्जा लक्ष्य, 2070 नेट ज़ीरो।</p><p><b>चित्र:</b> बढ़ते CO₂ व तापमान का ग्राफ़; भारत के सुभेद्य क्षेत्रों का रेखा-मानचित्र।</p><p><b>निष्कर्ष:</b> जलवायु परिवर्तन विकास का प्रश्न है; समता ("साझा पर विभेदित उत्तरदायित्व") और स्थानीय अनुकूलन आवश्यक हैं।</p>'
      }
    }
  ],
  descriptive: [
    {
      q: { en: 'Describe the vertical structure of the atmosphere and explain the significance of each layer.', hi: 'वायुमंडल की ऊर्ध्वाधर संरचना का वर्णन कीजिए तथा प्रत्येक परत का महत्व समझाइए।' },
      outline: {
        en: '<ul><li>Intro: atmosphere, composition in brief.</li><li>Basis of layering — thermal profile.</li><li>Troposphere: thickness variation, lapse rate, weather, tropopause.</li><li>Stratosphere: ozone, temperature rise, jet aircraft.</li><li>Mesosphere: coldest, meteors; thermosphere/ionosphere: radio waves, auroras; exosphere.</li><li>Homosphere vs heterosphere.</li><li>Diagram: temperature–height curve with layers.</li><li>Conclusion: human impact (ozone hole, GHGs).</li></ul>',
        hi: '<ul><li>भूमिका: वायुमंडल, संक्षिप्त संघटन।</li><li>परतों का आधार — तापीय परिच्छेदिका।</li><li>क्षोभमंडल: मोटाई में भिन्नता, ह्रास दर, मौसम, क्षोभसीमा।</li><li>समतापमंडल: ओज़ोन, तापमान वृद्धि, जेट विमान।</li><li>मध्यमंडल: सबसे ठंडा, उल्काएँ; तापमंडल/आयनमंडल: रेडियो तरंगें, ध्रुवीय ज्योति; बहिर्मंडल।</li><li>सममंडल बनाम विषममंडल।</li><li>चित्र: परतों सहित तापमान–ऊँचाई वक्र।</li><li>निष्कर्ष: मानव प्रभाव (ओज़ोन छिद्र, GHG)।</li></ul>'
      }
    },
    {
      q: { en: 'Explain the general circulation of the atmosphere with the help of the three-cell model.', hi: 'त्रि-कोशिका मॉडल की सहायता से वायुमंडल के सामान्य परिसंचरण की व्याख्या कीजिए।' },
      outline: {
        en: '<ul><li>Intro: need for heat transfer from surplus to deficit latitudes.</li><li>Pressure belts and their origin (thermal/dynamic).</li><li>Hadley cell (1735), Ferrel cell, Polar cell — rising/sinking zones, surface winds.</li><li>Role of Coriolis force; trades, westerlies, polar easterlies.</li><li>Upper-air westerlies, jet streams and Rossby waves; Walker circulation.</li><li>Seasonal shift of belts; modifications by land–sea (monsoons).</li><li>Diagram: three-cell globe.</li><li>Conclusion: model is idealised but explains global climate zones.</li></ul>',
        hi: '<ul><li>भूमिका: आधिक्य से कमी वाले अक्षांशों तक ऊष्मा स्थानांतरण की आवश्यकता।</li><li>वायुदाब पेटियाँ व उनकी उत्पत्ति (तापजन्य/गतिजन्य)।</li><li>हैडली कोशिका (1735), फ़ेरल कोशिका, ध्रुवीय कोशिका — आरोही/अवरोही क्षेत्र, धरातलीय पवनें।</li><li>कोरिऑलिस बल की भूमिका; व्यापारिक, पछुआ, ध्रुवीय पुरवा।</li><li>ऊपरी वायु पछुआ, जेट धाराएँ व रॉस्बी तरंगें; वॉकर परिसंचरण।</li><li>पेटियों का मौसमी खिसकाव; स्थल–जल द्वारा परिवर्तन (मानसून)।</li><li>चित्र: त्रि-कोशिका ग्लोब।</li><li>निष्कर्ष: मॉडल आदर्शीकृत है पर वैश्विक जलवायु क्षेत्रों को समझाता है।</li></ul>'
      }
    },
    {
      q: { en: 'Discuss the role of jet streams and ENSO in the mechanism of the Indian monsoon.', hi: 'भारतीय मानसून की क्रियाविधि में जेट धाराओं और ENSO की भूमिका की विवेचना कीजिए।' },
      outline: {
        en: '<ul><li>Intro: limitations of the thermal theory.</li><li>Jet streams: STJ position in winter (south of Himalaya, western disturbances) and June shift north of Tibet; TEJ formation and its link with monsoon strength.</li><li>Tibetan plateau as elevated heat source.</li><li>ENSO: El Niño, La Niña, Southern Oscillation (Walker), Walker circulation shift; effects on Indian rainfall with examples.</li><li>IOD as a moderating factor (1997, 2019).</li><li>Diagrams: jet positions winter vs summer; Walker circulation normal vs El Niño.</li><li>Conclusion: monsoon forecasting by IMD uses these teleconnections.</li></ul>',
        hi: '<ul><li>भूमिका: तापीय सिद्धांत की सीमाएँ।</li><li>जेट धाराएँ: शीत में STJ की स्थिति (हिमालय के दक्षिण, पश्चिमी विक्षोभ) और जून में तिब्बत के उत्तर खिसकना; TEJ का बनना और मानसून की प्रबलता से संबंध।</li><li>ऊँचाई पर ऊष्मा स्रोत के रूप में तिब्बत पठार।</li><li>ENSO: एल नीनो, ला नीना, दक्षिणी दोलन (वॉकर), वॉकर परिसंचरण का खिसकना; उदाहरणों सहित भारतीय वर्षा पर प्रभाव।</li><li>संतुलनकारी कारक के रूप में IOD (1997, 2019)।</li><li>चित्र: शीत बनाम ग्रीष्म में जेट स्थिति; सामान्य बनाम एल नीनो वॉकर परिसंचरण।</li><li>निष्कर्ष: IMD का मानसून पूर्वानुमान इन दूरसंबंधों का उपयोग करता है।</li></ul>'
      }
    },
    {
      q: { en: 'Compare the climatic classifications of Köppen and Thornthwaite.', hi: 'कोपेन और थॉर्नथ्वेट के जलवायु वर्गीकरणों की तुलना कीजिए।' },
      outline: {
        en: '<ul><li>Intro: empirical vs genetic classifications.</li><li>Köppen: basis, groups A–E, symbols, Indian types.</li><li>Thornthwaite 1931: P/E and T/E indices, humidity and temperature provinces.</li><li>Thornthwaite 1948: potential evapotranspiration, water balance, moisture index and regions.</li><li>Comparison table: basis, variables, vegetation link, complexity, data needs, usefulness for agriculture.</li><li>Map: Köppen regions of India.</li><li>Conclusion: Köppen is simpler and global; Thornthwaite is more scientific for water resources and agriculture.</li></ul>',
        hi: '<ul><li>भूमिका: आनुभविक बनाम जननिक वर्गीकरण।</li><li>कोपेन: आधार, वर्ग A–E, प्रतीक, भारतीय प्रकार।</li><li>थॉर्नथ्वेट 1931: P/E व T/E सूचकांक, आर्द्रता व तापीय प्रांत।</li><li>थॉर्नथ्वेट 1948: संभाव्य वाष्पोत्सर्जन, जल संतुलन, आर्द्रता सूचकांक व प्रदेश।</li><li>तुलना-सारणी: आधार, चर, वनस्पति संबंध, जटिलता, आँकड़ों की आवश्यकता, कृषि हेतु उपयोगिता।</li><li>मानचित्र: भारत के कोपेन प्रदेश।</li><li>निष्कर्ष: कोपेन सरल व वैश्विक; थॉर्नथ्वेट जल संसाधन व कृषि हेतु अधिक वैज्ञानिक।</li></ul>'
      }
    },
    {
      q: { en: 'What are tropical cyclones? Discuss their origin, structure and impact on the coasts of India.', hi: 'उष्णकटिबंधीय चक्रवात क्या हैं? इनकी उत्पत्ति, संरचना तथा भारत के तटों पर प्रभाव की विवेचना कीजिए।' },
      outline: {
        en: '<ul><li>Intro: definition, regional names.</li><li>Conditions of origin: warm SST, Coriolis, low shear, pre-existing disturbance, upper divergence.</li><li>Life cycle: formation, intensification, maturity, decay.</li><li>Structure: eye, eye wall, spiral bands; wind and pressure profile.</li><li>Indian scenario: Bay of Bengal vs Arabian Sea frequency, seasons, landfall states; storm surge; examples (Odisha 1999, Phailin, Fani, Amphan).</li><li>Management: IMD warnings, naming, shelters, mangroves.</li><li>Diagram: cyclone cross-section; map of cyclone tracks over India.</li><li>Conclusion: better warning has cut deaths but economic losses rise with coastal development.</li></ul>',
        hi: '<ul><li>भूमिका: परिभाषा, क्षेत्रीय नाम।</li><li>उत्पत्ति की दशाएँ: गर्म SST, कोरिऑलिस, कम अपरूपण, पूर्ववर्ती विक्षोभ, ऊपरी अपसरण।</li><li>जीवन-चक्र: निर्माण, तीव्रीकरण, परिपक्वता, क्षय।</li><li>संरचना: चक्षु, चक्षु-भित्ति, सर्पिल पट्टियाँ; पवन व दाब परिच्छेदिका।</li><li>भारतीय परिदृश्य: बंगाल की खाड़ी बनाम अरब सागर आवृत्ति, ऋतुएँ, तट से टकराने वाले राज्य; तूफ़ानी महोर्मि; उदाहरण (ओडिशा 1999, फैलिन, फणि, अम्फान)।</li><li>प्रबंधन: IMD चेतावनी, नामकरण, आश्रय, मैंग्रोव।</li><li>चित्र: चक्रवात अनुप्रस्थ काट; भारत पर चक्रवात मार्गों का मानचित्र।</li><li>निष्कर्ष: बेहतर चेतावनी से मौतें घटी हैं पर तटीय विकास से आर्थिक हानि बढ़ रही है।</li></ul>'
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
      id: 'g2-q1', unit: 'g2', topic: 'g2-t1', kind: 'pyq',
      q: { en: 'In which layer of the atmosphere is the ozone layer mainly found?', hi: 'ओज़ोन परत मुख्यतः वायुमंडल की किस परत में पाई जाती है?' },
      options: [ { en: 'Troposphere', hi: 'क्षोभमंडल' }, { en: 'Mesosphere', hi: 'मध्यमंडल' }, { en: 'Stratosphere', hi: 'समतापमंडल' }, { en: 'Thermosphere', hi: 'तापमंडल' } ],
      answer: 2,
      explain: { en: 'The ozone layer (mostly ~15–35 km) lies in the stratosphere; by absorbing UV it makes temperature rise with height there. The troposphere has weather, the mesosphere is the coldest layer, and the thermosphere contains the ionosphere.', hi: 'ओज़ोन परत (मुख्यतः ~15–35 किमी) समतापमंडल में है; UV सोखकर यह वहाँ ऊँचाई के साथ तापमान बढ़ाती है। क्षोभमंडल में मौसम, मध्यमंडल सबसे ठंडी परत, और तापमंडल में आयनमंडल है।' }
    },
    {
      id: 'g2-q2', unit: 'g2', topic: 'g2-t1', kind: 'pyq',
      q: { en: 'Arrange the following layers of the atmosphere from the Earth’s surface upward:<br>A. Mesosphere<br>B. Troposphere<br>C. Thermosphere<br>D. Stratosphere', hi: 'वायुमंडल की निम्नलिखित परतों को पृथ्वी की सतह से ऊपर की ओर व्यवस्थित कीजिए:<br>A. मध्यमंडल<br>B. क्षोभमंडल<br>C. तापमंडल<br>D. समतापमंडल' },
      options: [ 'B, D, A, C', 'B, A, D, C', 'D, B, A, C', 'B, D, C, A' ],
      answer: 0,
      explain: { en: 'Troposphere → Stratosphere → Mesosphere → Thermosphere (then exosphere). Trick: “The Strong Man Throws Everything”. The other options swap the mesosphere/stratosphere or the thermosphere/mesosphere.', hi: 'क्षोभमंडल → समतापमंडल → मध्यमंडल → तापमंडल (फिर बहिर्मंडल)। अन्य विकल्प मध्यमंडल/समतापमंडल या तापमंडल/मध्यमंडल का क्रम उलटते हैं।' }
    },
    {
      id: 'g2-q3', unit: 'g2', topic: 'g2-t1', kind: 'pyq',
      q: { en: 'Which one of the following statements about the troposphere is NOT correct?', hi: 'क्षोभमंडल के बारे में निम्नलिखित में से कौन-सा कथन सही नहीं है?' },
      options: [ { en: 'It contains almost all the water vapour of the atmosphere', hi: 'इसमें वायुमंडल की लगभग समस्त जलवाष्प होती है' }, { en: 'Its height is greatest over the equator', hi: 'इसकी ऊँचाई विषुवत पर सबसे अधिक है' }, { en: 'Weather phenomena occur in it', hi: 'मौसम की घटनाएँ इसी में होती हैं' }, { en: 'Temperature increases with height in it', hi: 'इसमें ऊँचाई के साथ तापमान बढ़ता है' } ],
      answer: 3,
      explain: { en: 'In the troposphere temperature DECREASES with height (~6.5°C/km). Temperature increases with height in the stratosphere (ozone) and thermosphere. The other three statements are true — it is ~18 km thick at the equator and holds the moisture that makes weather.', hi: 'क्षोभमंडल में ऊँचाई के साथ तापमान घटता है (~6.5°C/किमी)। तापमान ऊँचाई के साथ समतापमंडल (ओज़ोन) और तापमंडल में बढ़ता है। बाकी तीनों कथन सही हैं — विषुवत पर यह ~18 किमी मोटा है और मौसम बनाने वाली नमी इसी में है।' }
    },
    {
      id: 'g2-q4', unit: 'g2', topic: 'g2-t2', kind: 'pyq',
      q: { en: 'In the heat budget of the Earth, out of 100 units of insolation, how many units are reflected back to space as albedo (NCERT model)?', hi: 'पृथ्वी के ऊष्मा बजट में सूर्यातप की 100 इकाइयों में से कितनी इकाइयाँ एल्बिडो के रूप में अंतरिक्ष में परावर्तित हो जाती हैं (NCERT मॉडल)?' },
      options: [ '14', '35', '51', '17' ],
      answer: 1,
      explain: { en: '35 units are reflected (27 clouds, 2 snow/ice, 6 scattering). 14 units are absorbed by the atmosphere, 51 by the surface, and 17 is the part of terrestrial radiation that escapes directly to space.', hi: '35 इकाइयाँ परावर्तित होती हैं (27 बादल, 2 हिम/बर्फ़, 6 प्रकीर्णन)। 14 इकाइयाँ वायुमंडल, 51 सतह सोखती है, और 17 पार्थिव विकिरण का वह भाग है जो सीधे अंतरिक्ष में जाता है।' }
    },
    {
      id: 'g2-q5', unit: 'g2', topic: 'g2-t2', kind: 'practice',
      q: { en: 'Assertion (A): The thermal equator lies north of the geographic equator.<br>Reason (R): The Earth is nearest to the Sun in July.', hi: 'अभिकथन (A): तापीय विषुवत रेखा भौगोलिक विषुवत के उत्तर में स्थित है।<br>कारण (R): पृथ्वी जुलाई में सूर्य के सबसे निकट होती है।' },
      options: AR,
      answer: 2,
      explain: { en: 'A is true — because the Northern Hemisphere has more land, which heats up more. R is false — Earth is nearest the Sun (perihelion) around 3 January and farthest (aphelion) around 4 July.', hi: 'A सही है — क्योंकि उत्तरी गोलार्ध में स्थल अधिक है जो अधिक गर्म होता है। R गलत है — पृथ्वी लगभग 3 जनवरी को सूर्य के सबसे निकट (उपसौर) और 4 जुलाई को सबसे दूर (अपसौर) होती है।' }
    },
    {
      id: 'g2-q6', unit: 'g2', topic: 'g2-t2', kind: 'practice',
      q: { en: 'Which one of the following is NOT a favourable condition for surface temperature inversion?', hi: 'निम्नलिखित में से कौन-सी धरातलीय तापमान व्युत्क्रमण के लिए अनुकूल दशा नहीं है?' },
      options: [ { en: 'Long winter nights', hi: 'लंबी शीत रातें' }, { en: 'Clear, cloudless sky', hi: 'स्वच्छ, मेघरहित आकाश' }, { en: 'Cloudy sky with strong winds', hi: 'तेज़ पवनों के साथ मेघाच्छादित आकाश' }, { en: 'Calm and dry air', hi: 'शांत और शुष्क वायु' } ],
      answer: 2,
      explain: { en: 'Inversion needs the ground to lose heat fast: long nights, clear skies (no cloud blanket) and calm dry air. Clouds trap outgoing heat and strong winds mix the air, so they prevent inversion.', hi: 'व्युत्क्रमण के लिए भूमि को तेज़ी से ऊष्मा खोनी चाहिए: लंबी रातें, स्वच्छ आकाश (बादलों का कंबल नहीं) और शांत शुष्क वायु। बादल ऊष्मा रोकते हैं और तेज़ पवनें वायु को मिला देती हैं, इसलिए ये व्युत्क्रमण नहीं होने देते।' }
    },
    {
      id: 'g2-q7', unit: 'g2', topic: 'g2-t3', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Local wind) — A. Chinook, B. Mistral, C. Harmattan, D. Sirocco<br>List-II (Region) — i. West Africa, ii. Rocky Mountains, iii. Rhône valley (France), iv. Sahara to Italy', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (स्थानीय पवन) — A. चिनूक, B. मिस्ट्रल, C. हरमट्टन, D. सिरॉको<br>सूची-II (क्षेत्र) — i. पश्चिम अफ्रीका, ii. रॉकी पर्वत, iii. रोन घाटी (फ़्रांस), iv. सहारा से इटली' },
      options: [ 'A-iii, B-ii, C-i, D-iv', 'A-ii, B-i, C-iii, D-iv', 'A-ii, B-iii, C-iv, D-i', 'A-ii, B-iii, C-i, D-iv' ],
      answer: 3,
      explain: { en: 'Chinook = warm “snow-eater” on the Rockies; Mistral = cold wind down the Rhône valley; Harmattan = dry dusty wind of West Africa; Sirocco = hot dusty wind from the Sahara to Italy. Option 3 swaps Harmattan and Sirocco — both are African, so read carefully.', hi: 'चिनूक = रॉकीज़ की गर्म "हिम-भक्षी"; मिस्ट्रल = रोन घाटी की ठंडी पवन; हरमट्टन = पश्चिम अफ्रीका की शुष्क धूल भरी पवन; सिरॉको = सहारा से इटली की गर्म धूल भरी पवन। विकल्प 3 हरमट्टन व सिरॉको को उलटता है — दोनों अफ्रीकी हैं, ध्यान से पढ़ें।' }
    },
    {
      id: 'g2-q8', unit: 'g2', topic: 'g2-t3', kind: 'practice',
      q: { en: 'The “horse latitudes” refer to:', hi: '"अश्व अक्षांश" किसे कहते हैं?' },
      options: [ { en: 'The equatorial low-pressure belt', hi: 'विषुवतीय निम्न दाब पेटी' }, { en: 'The subtropical high-pressure belt (~30°–35°)', hi: 'उपोष्ण उच्च दाब पेटी (~30°–35°)' }, { en: 'The subpolar low-pressure belt', hi: 'उपध्रुवीय निम्न दाब पेटी' }, { en: 'The polar high-pressure belt', hi: 'ध्रुवीय उच्च दाब पेटी' } ],
      answer: 1,
      explain: { en: 'Horse latitudes are the calm subtropical highs with sinking air near 30°–35°. The equatorial low is the doldrums; the subpolar low is where westerlies meet polar easterlies; the polar high is a cold thermal high.', hi: 'अश्व अक्षांश ~30°–35° के पास अवरोही वायु वाली शांत उपोष्ण उच्च दाब पेटियाँ हैं। विषुवतीय निम्न दाब डोलड्रम है; उपध्रुवीय निम्न दाब पर पछुआ व ध्रुवीय पुरवा मिलती हैं; ध्रुवीय उच्च दाब ठंडी तापजन्य पेटी है।' }
    },
    {
      id: 'g2-q9', unit: 'g2', topic: 'g2-t3', kind: 'pyq',
      q: { en: 'Assertion (A): The westerlies are more vigorous and constant in the Southern Hemisphere than in the Northern Hemisphere.<br>Reason (R): The Southern Hemisphere has a much larger ocean surface, offering less friction.', hi: 'अभिकथन (A): पछुआ पवनें उत्तरी गोलार्ध की तुलना में दक्षिणी गोलार्ध में अधिक प्रबल व स्थिर हैं।<br>कारण (R): दक्षिणी गोलार्ध में महासागरीय सतह बहुत अधिक है, जिससे घर्षण कम होता है।' },
      options: AR,
      answer: 0,
      explain: { en: 'Both true and R explains A: over the open Southern Ocean there are few landmasses to slow the winds, giving the Roaring Forties, Furious Fifties and Shrieking Sixties.', hi: 'दोनों सही हैं और R, A की व्याख्या करता है: खुले दक्षिणी महासागर पर पवनों को धीमा करने वाले स्थलखंड कम हैं, जिससे गरजती चालीसा, प्रचंड पचासा और चीखता साठा बनते हैं।' }
    },
    {
      id: 'g2-q10', unit: 'g2', topic: 'g2-t3', kind: 'practice',
      q: { en: 'Which one of the following statements about jet streams is NOT correct?', hi: 'जेट धाराओं के बारे में निम्नलिखित में से कौन-सा कथन सही नहीं है?' },
      options: [ { en: 'Jet streams blow near the tropopause', hi: 'जेट धाराएँ क्षोभसीमा के पास बहती हैं' }, { en: 'The tropical easterly jet develops over peninsular India in winter', hi: 'उष्णकटिबंधीय पूर्वी जेट शीत ऋतु में प्रायद्वीपीय भारत पर विकसित होता है' }, { en: 'The polar front jet shows large meanders called Rossby waves', hi: 'ध्रुवीय वाताग्र जेट में बड़े मोड़ होते हैं जिन्हें रॉस्बी तरंगें कहते हैं' }, { en: 'The subtropical westerly jet lies south of the Himalaya in winter', hi: 'शीत ऋतु में उपोष्ण पछुआ जेट हिमालय के दक्षिण में रहता है' } ],
      answer: 1,
      explain: { en: 'The tropical easterly jet forms over peninsular India in SUMMER (monsoon season), not winter. The other statements are correct: jets lie near the tropopause, the PFJ meanders as Rossby waves, and the STJ is south of the Himalaya in winter.', hi: 'उष्णकटिबंधीय पूर्वी जेट प्रायद्वीपीय भारत पर ग्रीष्म (मानसून ऋतु) में बनता है, शीत में नहीं। अन्य कथन सही हैं: जेट क्षोभसीमा के पास, PFJ रॉस्बी तरंगों के रूप में मुड़ता है, और शीत में STJ हिमालय के दक्षिण में रहता है।' }
    },
    {
      id: 'g2-q11', unit: 'g2', topic: 'g2-t4', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Air mass) — A. cP, B. cT, C. mT, D. mP<br>List-II (Source region) — i. Siberia, ii. Sahara, iii. Gulf of Mexico, iv. Northern North Pacific', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (वायुराशि) — A. cP, B. cT, C. mT, D. mP<br>सूची-II (उद्गम क्षेत्र) — i. साइबेरिया, ii. सहारा, iii. मैक्सिको की खाड़ी, iv. उत्तरी प्रशांत का उत्तरी भाग' },
      options: [ 'A-i, B-ii, C-iii, D-iv', 'A-ii, B-i, C-iii, D-iv', 'A-i, B-iii, C-ii, D-iv', 'A-iv, B-ii, C-iii, D-i' ],
      answer: 0,
      explain: { en: 'c = continental (dry land), m = maritime (sea); P = polar (cold), T = tropical (warm). So cP = Siberia, cT = Sahara, mT = Gulf of Mexico, mP = cold northern oceans. The wrong options mix land with sea or warm with cold.', hi: 'c = महाद्वीपीय (शुष्क स्थल), m = सामुद्रिक (समुद्र); P = ध्रुवीय (ठंडा), T = उष्णकटिबंधीय (गर्म)। अतः cP = साइबेरिया, cT = सहारा, mT = मैक्सिको की खाड़ी, mP = ठंडे उत्तरी महासागर। गलत विकल्प स्थल व समुद्र या गर्म व ठंडे को मिला देते हैं।' }
    },
    {
      id: 'g2-q12', unit: 'g2', topic: 'g2-t4', kind: 'practice',
      q: { en: 'Which one of the following correctly describes a cold front?', hi: 'निम्नलिखित में से कौन-सा शीत वाताग्र का सही वर्णन करता है?' },
      options: [ { en: 'It has a gentler slope than a warm front', hi: 'इसका ढाल उष्ण वाताग्र से मंद होता है' }, { en: 'It brings long, steady drizzle over a wide area', hi: 'यह विस्तृत क्षेत्र में लंबी, लगातार फुहार लाता है' }, { en: 'Nimbostratus clouds are typical of it', hi: 'वर्षा-स्तरी बादल इसकी विशेषता हैं' }, { en: 'It has a steep slope and produces cumulonimbus clouds with short, heavy showers', hi: 'इसका ढाल तीव्र होता है और यह कपासी-वर्षी बादलों के साथ अल्पकालिक भारी बौछारें देता है' } ],
      answer: 3,
      explain: { en: 'Cold air wedges under warm air sharply, forcing it up fast → cumulonimbus, thunderstorms, short heavy rain. Gentle slope, long drizzle and nimbostratus all describe a WARM front.', hi: 'ठंडी वायु गर्म वायु के नीचे तेज़ी से घुसकर उसे ऊपर धकेलती है → कपासी-वर्षी, तड़ित झंझा, अल्पकालिक भारी वर्षा। मंद ढाल, लंबी फुहार और वर्षा-स्तरी — ये सब उष्ण वाताग्र के लक्षण हैं।' }
    },
    {
      id: 'g2-q13', unit: 'g2', topic: 'g2-t4', kind: 'pyq',
      q: { en: 'The polar front theory of the origin of temperate cyclones was put forward by:', hi: 'शीतोष्ण चक्रवातों की उत्पत्ति का ध्रुवीय वाताग्र सिद्धांत किसने प्रस्तुत किया?' },
      options: [ { en: 'Bjerknes (Bergen school)', hi: 'बर्कनीज़ (बर्गेन संप्रदाय)' }, { en: 'W. Köppen', hi: 'डब्ल्यू. कोपेन' }, { en: 'C.W. Thornthwaite', hi: 'सी.डब्ल्यू. थॉर्नथ्वेट' }, { en: 'George Hadley', hi: 'जॉर्ज हैडली' } ],
      answer: 0,
      explain: { en: 'The Norwegian Bergen school (V. and J. Bjerknes, Solberg, Bergeron) developed the polar front theory around 1918–22. Köppen and Thornthwaite are known for climate classification; Hadley (1735) for the tropical circulation cell.', hi: 'नॉर्वे के बर्गेन संप्रदाय (वी. व जे. बर्कनीज़, सोलबर्ग, बर्जरॉन) ने लगभग 1918–22 में ध्रुवीय वाताग्र सिद्धांत विकसित किया। कोपेन व थॉर्नथ्वेट जलवायु वर्गीकरण के लिए, हैडली (1735) उष्णकटिबंधीय परिसंचरण कोशिका के लिए जाने जाते हैं।' }
    },
    {
      id: 'g2-q14', unit: 'g2', topic: 'g2-t5', kind: 'pyq',
      q: { en: 'Assertion (A): Tropical cyclones do not form within about 5° of the equator.<br>Reason (R): The Coriolis force is nearly zero near the equator.', hi: 'अभिकथन (A): उष्णकटिबंधीय चक्रवात विषुवत के लगभग 5° के भीतर नहीं बनते।<br>कारण (R): विषुवत के पास कोरिऑलिस बल लगभग शून्य होता है।' },
      options: AR,
      answer: 0,
      explain: { en: 'Both true and R explains A. A cyclone needs a spin; the Coriolis force provides it. Near the equator Coriolis is almost zero, so air just flows straight into the low and fills it instead of spiralling.', hi: 'दोनों सही और R, A की व्याख्या करता है। चक्रवात को घूर्णन चाहिए, जो कोरिऑलिस बल देता है। विषुवत के पास कोरिऑलिस लगभग शून्य है, इसलिए वायु घूमने के बजाय सीधे निम्न दाब में भरकर उसे समाप्त कर देती है।' }
    },
    {
      id: 'g2-q15', unit: 'g2', topic: 'g2-t5', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Local name of tropical cyclone) — A. Hurricane, B. Typhoon, C. Willy-willy, D. Cyclone<br>List-II (Region) — i. Bay of Bengal, ii. North-west Australia, iii. Caribbean Sea / Atlantic, iv. South China Sea / West Pacific', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (उष्णकटिबंधीय चक्रवात का स्थानीय नाम) — A. हरिकेन, B. टाइफ़ून, C. विली-विली, D. साइक्लोन<br>सूची-II (क्षेत्र) — i. बंगाल की खाड़ी, ii. उत्तर-पश्चिम ऑस्ट्रेलिया, iii. कैरिबियन सागर / अटलांटिक, iv. दक्षिण चीन सागर / पश्चिमी प्रशांत' },
      options: [ 'A-iv, B-iii, C-ii, D-i', 'A-iii, B-iv, C-i, D-ii', 'A-iii, B-iv, C-ii, D-i', 'A-ii, B-iv, C-iii, D-i' ],
      answer: 2,
      explain: { en: 'Hurricane = Atlantic/Caribbean; typhoon = West Pacific/China Sea; willy-willy = NW Australia (old name); cyclone = Indian Ocean (Bay of Bengal). Option 1 swaps hurricane/typhoon; option 2 swaps willy-willy/cyclone.', hi: 'हरिकेन = अटलांटिक/कैरिबियन; टाइफ़ून = पश्चिमी प्रशांत/चीन सागर; विली-विली = उत्तर-पश्चिम ऑस्ट्रेलिया (पुराना नाम); साइक्लोन = हिंद महासागर (बंगाल की खाड़ी)। विकल्प 1 हरिकेन/टाइफ़ून उलटता है; विकल्प 2 विली-विली/साइक्लोन।' }
    },
    {
      id: 'g2-q16', unit: 'g2', topic: 'g2-t5', kind: 'pyq',
      q: { en: 'Which one of the following is NOT a characteristic of temperate (extratropical) cyclones?', hi: 'निम्नलिखित में से कौन-सी शीतोष्ण (बहिरूष्ण) चक्रवातों की विशेषता नहीं है?' },
      options: [ { en: 'They form along the polar front', hi: 'ये ध्रुवीय वाताग्र पर बनते हैं' }, { en: 'They move from west to east with the westerlies', hi: 'ये पछुआ के साथ पश्चिम से पूर्व चलते हैं' }, { en: 'They can form over both land and sea', hi: 'ये स्थल और समुद्र दोनों पर बन सकते हैं' }, { en: 'They have a calm eye and draw energy mainly from latent heat of warm oceans', hi: 'इनमें शांत चक्षु होता है और ये मुख्यतः गर्म महासागरों की गुप्त ऊष्मा से ऊर्जा लेते हैं' } ],
      answer: 3,
      explain: { en: 'A calm eye and dependence on warm-ocean latent heat are features of TROPICAL cyclones. Temperate cyclones are frontal, have no eye, move west to east and can develop over land or sea.', hi: 'शांत चक्षु और गर्म महासागर की गुप्त ऊष्मा पर निर्भरता उष्णकटिबंधीय चक्रवातों की विशेषता है। शीतोष्ण चक्रवात वाताग्री होते हैं, इनमें चक्षु नहीं होता, ये पश्चिम से पूर्व चलते हैं और स्थल या समुद्र पर बन सकते हैं।' }
    },
    {
      id: 'g2-q17', unit: 'g2', topic: 'g2-t6', kind: 'pyq',
      q: { en: 'The Mascarene High, which helps drive the south-west monsoon towards India, is located:', hi: 'मस्कारेन उच्च दाब, जो दक्षिण-पश्चिम मानसून को भारत की ओर धकेलने में सहायक है, कहाँ स्थित है?' },
      options: [ { en: 'Over the Tibetan plateau', hi: 'तिब्बत पठार पर' }, { en: 'Near Madagascar in the southern Indian Ocean', hi: 'दक्षिणी हिंद महासागर में मेडागास्कर के पास' }, { en: 'Over the Arabian peninsula', hi: 'अरब प्रायद्वीप पर' }, { en: 'Near Sumatra in the eastern Indian Ocean', hi: 'पूर्वी हिंद महासागर में सुमात्रा के पास' } ],
      answer: 1,
      explain: { en: 'The Mascarene High is a subtropical high near Madagascar (Mascarene Islands). Air from it crosses the equator and turns into the SW monsoon. Tibet acts as a summer heat source (low at surface); Sumatra is the eastern pole of the IOD.', hi: 'मस्कारेन उच्च दाब मेडागास्कर (मस्कारेन द्वीप) के पास उपोष्ण उच्च दाब है। इसकी वायु विषुवत पार करके दक्षिण-पश्चिम मानसून बनती है। तिब्बत ग्रीष्म में ऊष्मा स्रोत है (सतह पर निम्न दाब); सुमात्रा IOD का पूर्वी ध्रुव है।' }
    },
    {
      id: 'g2-q18', unit: 'g2', topic: 'g2-t6', kind: 'pyq',
      q: { en: 'Assertion (A): El Niño years are often associated with deficient Indian monsoon rainfall.<br>Reason (R): El Niño is a warm current that appears off the coast of Peru around Christmas.', hi: 'अभिकथन (A): एल नीनो वर्ष प्रायः भारतीय मानसून की कम वर्षा से जुड़े होते हैं।<br>कारण (R): एल नीनो एक गर्म धारा है जो क्रिसमस के आसपास पेरू के तट पर प्रकट होती है।' },
      options: AR,
      answer: 1,
      explain: { en: 'Both are true, but R only describes what El Niño is; it does not explain WHY Indian rain falls. The real reason: warming of the eastern Pacific shifts the rising limb of the Walker circulation east, so air sinks over the Indian region and weakens the monsoon.', hi: 'दोनों सही हैं, पर R केवल बताता है कि एल नीनो क्या है; यह नहीं समझाता कि भारत में वर्षा क्यों घटती है। वास्तविक कारण: पूर्वी प्रशांत के गर्म होने से वॉकर परिसंचरण की आरोही भुजा पूर्व खिसकती है, भारत पर वायु नीचे उतरती है और मानसून कमज़ोर होता है।' }
    },
    {
      id: 'g2-q19', unit: 'g2', topic: 'g2-t6', kind: 'practice',
      q: { en: 'Arrange the following monsoon events in their normal order of occurrence:<br>A. Monsoon covers the entire country<br>B. Onset over Kerala<br>C. North-east monsoon rain on the Tamil Nadu coast<br>D. Withdrawal begins from north-west India', hi: 'निम्नलिखित मानसून घटनाओं को उनके सामान्य घटना-क्रम में व्यवस्थित कीजिए:<br>A. मानसून पूरे देश में छा जाता है<br>B. केरल पर आगमन<br>C. तमिलनाडु तट पर उत्तर-पूर्वी मानसून वर्षा<br>D. उत्तर-पश्चिम भारत से वापसी आरंभ' },
      options: [ 'B, D, A, C', 'A, B, D, C', 'B, A, C, D', 'B, A, D, C' ],
      answer: 3,
      explain: { en: 'Onset over Kerala (~1 June) → covers the whole country (~8 July) → withdrawal starts from NW India (mid-September) → NE monsoon rain in Tamil Nadu (October–December). Option 3 puts NE monsoon before withdrawal, which is wrong.', hi: 'केरल पर आगमन (~1 जून) → पूरे देश में (~8 जुलाई) → उत्तर-पश्चिम भारत से वापसी (मध्य सितंबर) → तमिलनाडु में उत्तर-पूर्वी मानसून वर्षा (अक्टूबर–दिसंबर)। विकल्प 3 उत्तर-पूर्वी मानसून को वापसी से पहले रखता है, जो गलत है।' }
    },
    {
      id: 'g2-q20', unit: 'g2', topic: 'g2-t6', kind: 'practice',
      q: { en: 'The Southern Oscillation Index (SOI) is calculated from the pressure difference between:', hi: 'दक्षिणी दोलन सूचकांक (SOI) किनके बीच दाब अंतर से निकाला जाता है?' },
      options: [ { en: 'Lima and Jakarta', hi: 'लीमा और जकार्ता' }, { en: 'Tahiti and Darwin', hi: 'ताहिती और डार्विन' }, { en: 'Honolulu and Manila', hi: 'होनोलूलू और मनीला' }, { en: 'Galápagos and Perth', hi: 'गैलापागोस और पर्थ' } ],
      answer: 1,
      explain: { en: 'SOI = sea-level pressure at Tahiti (central/eastern Pacific) minus Darwin (northern Australia). It turns strongly negative during El Niño. The other pairs are not used for the standard index.', hi: 'SOI = ताहिती (मध्य/पूर्वी प्रशांत) का समुद्र-तल दाब घटा डार्विन (उत्तरी ऑस्ट्रेलिया) का दाब। एल नीनो में यह तीव्र ऋणात्मक हो जाता है। अन्य जोड़े मानक सूचकांक में प्रयुक्त नहीं होते।' }
    },
    {
      id: 'g2-q21', unit: 'g2', topic: 'g2-t7', kind: 'pyq',
      q: { en: 'Match List-I with List-II (Köppen’s climatic types of India):<br>List-I — A. Amw, B. As, C. BWhw, D. Dfc<br>List-II — i. Arunachal Pradesh, ii. Coromandel coast of Tamil Nadu, iii. West coast south of Goa, iv. Western Rajasthan', hi: 'सूची-I को सूची-II से सुमेलित कीजिए (भारत के कोपेन जलवायु प्रकार):<br>सूची-I — A. Amw, B. As, C. BWhw, D. Dfc<br>सूची-II — i. अरुणाचल प्रदेश, ii. तमिलनाडु का कोरोमंडल तट, iii. गोवा के दक्षिण पश्चिमी तट, iv. पश्चिमी राजस्थान' },
      options: [ 'A-ii, B-iii, C-iv, D-i', 'A-iii, B-ii, C-i, D-iv', 'A-iii, B-ii, C-iv, D-i', 'A-iv, B-ii, C-iii, D-i' ],
      answer: 2,
      explain: { en: 'Amw (monsoon, short dry season) = Malabar/Konkan coast south of Goa; As (dry summer, winter rain) = Coromandel coast; BWhw (hot desert) = western Rajasthan; Dfc (cold humid winter, short summer) = Arunachal. Option 1 swaps the two coasts — remember “s” = summer dry = Tamil Nadu.', hi: 'Amw (मानसूनी, छोटी शुष्क ऋतु) = गोवा के दक्षिण मालाबार/कोंकण तट; As (शुष्क ग्रीष्म, शीत वर्षा) = कोरोमंडल तट; BWhw (गर्म मरुस्थल) = पश्चिमी राजस्थान; Dfc (ठंडी आर्द्र शीत, छोटी ग्रीष्म) = अरुणाचल। विकल्प 1 दोनों तटों को उलटता है — याद रखें "s" = ग्रीष्म शुष्क = तमिलनाडु।' }
    },
    {
      id: 'g2-q22', unit: 'g2', topic: 'g2-t7', kind: 'pyq',
      q: { en: 'In Köppen’s classification, climates in which the mean temperature of the coldest month is 18°C or above belong to:', hi: 'कोपेन के वर्गीकरण में जिन जलवायुओं में सबसे ठंडे महीने का औसत तापमान 18°C या अधिक हो, वे किस वर्ग में आती हैं?' },
      options: [ { en: 'Group B', hi: 'वर्ग B' }, { en: 'Group C', hi: 'वर्ग C' }, { en: 'Group D', hi: 'वर्ग D' }, { en: 'Group A', hi: 'वर्ग A' } ],
      answer: 3,
      explain: { en: 'Group A (tropical humid) = coldest month ≥ 18°C. Group B is defined by dryness (evaporation > precipitation), C has coldest month between 18°C and −3°C, D has coldest month ≤ −3°C.', hi: 'वर्ग A (उष्णकटिबंधीय आर्द्र) = सबसे ठंडा महीना ≥ 18°C। वर्ग B शुष्कता (वाष्पीकरण > वर्षा) से परिभाषित, C में सबसे ठंडा महीना 18°C और −3°C के बीच, D में ≤ −3°C।' }
    },
    {
      id: 'g2-q23', unit: 'g2', topic: 'g2-t7', kind: 'practice',
      q: { en: 'The concept of potential evapotranspiration (PE) was used as the basis of climatic classification by:', hi: 'संभाव्य वाष्पोत्सर्जन (PE) की संकल्पना को जलवायु वर्गीकरण का आधार किसने बनाया?' },
      options: [ { en: 'C.W. Thornthwaite (1948)', hi: 'सी.डब्ल्यू. थॉर्नथ्वेट (1948)' }, { en: 'W. Köppen (1918)', hi: 'डब्ल्यू. कोपेन (1918)' }, { en: 'G.T. Trewartha', hi: 'जी.टी. ट्रिवार्था' }, { en: 'A.N. Strahler', hi: 'ए.एन. स्ट्रेलर' } ],
      answer: 0,
      explain: { en: 'Thornthwaite’s 1948 scheme is built on PE and a moisture index (water balance). Köppen used temperature, rainfall and vegetation; Trewartha modified Köppen; Strahler’s scheme is genetic, based on air masses.', hi: 'थॉर्नथ्वेट की 1948 की योजना PE और आर्द्रता सूचकांक (जल संतुलन) पर आधारित है। कोपेन ने तापमान, वर्षा व वनस्पति का उपयोग किया; ट्रिवार्था ने कोपेन को संशोधित किया; स्ट्रेलर की योजना जननिक है, वायुराशियों पर आधारित।' }
    },
    {
      id: 'g2-q24', unit: 'g2', topic: 'g2-t8', kind: 'pyq',
      q: { en: 'Arrange the following in chronological order:<br>A. Paris Agreement<br>B. Kyoto Protocol<br>C. Establishment of IPCC<br>D. Adoption of UNFCCC', hi: 'निम्नलिखित को कालक्रम में व्यवस्थित कीजिए:<br>A. पेरिस समझौता<br>B. क्योटो प्रोटोकॉल<br>C. IPCC की स्थापना<br>D. UNFCCC को अपनाना' },
      options: [ 'D, C, B, A', 'C, B, D, A', 'C, D, B, A', 'C, D, A, B' ],
      answer: 2,
      explain: { en: 'IPCC (1988) → UNFCCC (1992, Rio) → Kyoto Protocol (1997) → Paris Agreement (2015). Option 1 puts UNFCCC before IPCC; option 2 puts Kyoto before UNFCCC — Kyoto is a protocol under UNFCCC, so it must come after it.', hi: 'IPCC (1988) → UNFCCC (1992, रियो) → क्योटो प्रोटोकॉल (1997) → पेरिस समझौता (2015)। विकल्प 1 UNFCCC को IPCC से पहले रखता है; विकल्प 2 क्योटो को UNFCCC से पहले — क्योटो UNFCCC के अंतर्गत प्रोटोकॉल है, इसलिए उसके बाद ही आएगा।' }
    },
    {
      id: 'g2-q25', unit: 'g2', topic: 'g2-t8', kind: 'practice',
      q: { en: 'Which one of the following is NOT a natural cause of climate change?', hi: 'निम्नलिखित में से कौन-सा जलवायु परिवर्तन का प्राकृतिक कारण नहीं है?' },
      options: [ { en: 'Milankovitch cycles', hi: 'मिलानकोविच चक्र' }, { en: 'Volcanic eruptions', hi: 'ज्वालामुखी उद्गार' }, { en: 'Variation in sunspot activity', hi: 'सौर कलंक गतिविधि में परिवर्तन' }, { en: 'Burning of fossil fuels', hi: 'जीवाश्म ईंधनों का दहन' } ],
      answer: 3,
      explain: { en: 'Burning fossil fuels is an anthropogenic (human) cause. Milankovitch orbital cycles, volcanic aerosols and changes in solar output are natural causes.', hi: 'जीवाश्म ईंधन जलाना मानवजनित कारण है। मिलानकोविच कक्षीय चक्र, ज्वालामुखी एरोसॉल और सौर ऊर्जा में परिवर्तन प्राकृतिक कारण हैं।' }
    }
  );
})();
