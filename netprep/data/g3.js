window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'g3',
  paper: 2,
  code: 'Unit III',
  title: { en: 'Oceanography', hi: 'समुद्र विज्ञान' },
  tier: 3,
  weight: { en: '~4–6 questions', hi: '~4–6 प्रश्न' },
  hours: 4,
  overview: {
    en: 'Oceanography covers the relief of the ocean floor, temperature and salinity of sea water, currents, tides and waves, coral reefs, marine deposits, ocean resources and the law of the sea. NTA mostly asks factual and match-type questions: currents with their oceans (warm/cold), salinity values, coral reef theories and their authors, tide theories, ocean-floor features, and UNCLOS zone limits.',
    hi: 'समुद्र विज्ञान (Oceanography) में महासागरीय तल का उच्चावच, समुद्री जल का तापमान व लवणता, धाराएँ, ज्वार व लहरें, प्रवाल भित्तियाँ, समुद्री निक्षेप, महासागरीय संसाधन और समुद्री विधि आते हैं। NTA अधिकतर तथ्यात्मक व सुमेलन प्रश्न पूछता है: धाराएँ और उनके महासागर (गर्म/ठंडी), लवणता के मान, प्रवाल भित्ति सिद्धांत व प्रतिपादक, ज्वार सिद्धांत, महासागरीय तल की आकृतियाँ, और UNCLOS क्षेत्रों की सीमाएँ।'
  },
  sources: [
    'Savindra Singh — Oceanography (Prayag Pustak Bhawan)',
    'D.S. Lal — Oceanography',
    'A.N. Strahler & A.H. Strahler — Modern Physical Geography',
    'NCERT Class XI — Fundamentals of Physical Geography (Water — Oceans; Movements of Ocean Water)',
    'H.V. Thurman & A.P. Trujillo — Essentials of Oceanography',
    'Majid Husain — Physical Geography'
  ],
  topics: [
    {
      id: 'g3-t1',
      title: { en: 'Relief of the Ocean Floor', hi: 'महासागरीय तल का उच्चावच' },
      concept: {
        en: '<p>The ocean floor is not flat — it has mountains, plains and deep trenches, just like land. Major divisions from the coast outward:</p><ul><li><b>Continental shelf:</b> the gently sloping, shallow, submerged edge of the continent (gradient about 1° or less), ending at the shelf break at roughly 100–200 m depth. Average width ~80 km but very variable — very wide off Siberia, almost absent off Chile and Sumatra. Rich in fish, oil and gas, placer minerals (e.g. Bombay High on India’s western shelf).</li><li><b>Continental slope:</b> steeper (about 2°–5°), from the shelf edge down to ~3000 m; cut by <b>submarine canyons</b> (e.g. off the Hudson and Congo rivers).</li><li><b>Continental rise:</b> gentle apron of sediment at the base of the slope.</li><li><b>Deep-sea / abyssal plains:</b> very flat, 3000–6000 m deep, covered with fine sediments — the flattest surfaces on Earth.</li><li><b>Oceanic deeps / trenches:</b> long, narrow, very deep troughs near subduction zones, mostly around the Pacific. The deepest is the <b>Mariana Trench</b> (Challenger Deep, ~11,000 m). Atlantic’s deepest — Puerto Rico Trench; Indian Ocean’s — Java (Sunda) Trench.</li><li><b>Mid-ocean ridges:</b> the longest mountain system on Earth, with a central rift; sites of sea-floor spreading (Mid-Atlantic Ridge — Iceland is a part above sea; Carlsberg Ridge in the Arabian Sea).</li><li><b>Minor features:</b> <b>seamounts</b> (volcanic peaks not reaching the surface), <b>guyots</b> (flat-topped seamounts — tops planed by waves, then sunk; many in the Pacific), abyssal hills, atolls, fracture zones. The <b>Ninety East Ridge</b> in the Indian Ocean is a long aseismic ridge.</li></ul><p>The <b>hypsographic curve</b> shows the percentage of Earth’s surface at each height/depth. <b>Pacific</b> is the largest and deepest ocean; <b>Atlantic</b> is S-shaped with the Mid-Atlantic Ridge in the middle; <b>Indian</b> Ocean is bounded by land on the north.</p>',
        hi: '<p>महासागरीय तल समतल नहीं है — इसमें स्थल की तरह पर्वत, मैदान और गहरी खाइयाँ हैं। तट से बाहर की ओर प्रमुख विभाग:</p><ul><li><b>महाद्वीपीय मग्नतट (Continental shelf):</b> महाद्वीप का हल्के ढाल वाला, उथला, जलमग्न किनारा (ढाल लगभग 1° या कम), जो लगभग 100–200 मीटर गहराई पर मग्नतट-भंग पर समाप्त होता है। औसत चौड़ाई ~80 किमी पर बहुत परिवर्तनशील — साइबेरिया के पास बहुत चौड़ा, चिली व सुमात्रा के पास लगभग नहीं। मछली, तेल व गैस, प्लेसर खनिजों से समृद्ध (जैसे भारत के पश्चिमी मग्नतट पर बॉम्बे हाई)।</li><li><b>महाद्वीपीय ढाल (Continental slope):</b> अधिक खड़ा (लगभग 2°–5°), मग्नतट किनारे से ~3000 मीटर तक; <b>अंतःसमुद्री कैनियनों</b> से कटा (जैसे हडसन व कांगो नदियों के आगे)।</li><li><b>महाद्वीपीय उभार (Continental rise):</b> ढाल के तल पर अवसादों का हल्का ढलवाँ आवरण।</li><li><b>गहरे सागरीय / वितलीय मैदान (Abyssal plains):</b> अत्यंत समतल, 3000–6000 मीटर गहरे, महीन अवसादों से ढके — पृथ्वी की सबसे समतल सतहें।</li><li><b>महासागरीय गर्त / खाइयाँ (Trenches):</b> क्षेपण क्षेत्रों के पास लंबी, संकरी, बहुत गहरी द्रोणियाँ, अधिकांश प्रशांत के चारों ओर। सबसे गहरी — <b>मारियाना खाई</b> (चैलेंजर गर्त, ~11,000 मीटर)। अटलांटिक की सबसे गहरी — प्यूर्टो रिको खाई; हिंद महासागर की — जावा (सुंडा) खाई।</li><li><b>मध्य-महासागरीय कटक:</b> पृथ्वी का सबसे लंबा पर्वत तंत्र, बीच में भ्रंश घाटी; सागर-नितल प्रसरण के स्थल (मध्य-अटलांटिक कटक — आइसलैंड इसका समुद्र से ऊपर उठा भाग; अरब सागर में कार्ल्सबर्ग कटक)।</li><li><b>गौण आकृतियाँ:</b> <b>समुद्री टीला (Seamount)</b> (सतह तक न पहुँचने वाले ज्वालामुखी शिखर), <b>गयोट (Guyot)</b> (सपाट शीर्ष वाले समुद्री टीले — शीर्ष लहरों से घिसकर फिर धँसे; प्रशांत में अनेक), वितलीय पहाड़ियाँ, एटॉल, विभंग क्षेत्र। हिंद महासागर का <b>नाइंटी ईस्ट कटक</b> लंबा भूकंप-रहित कटक है।</li></ul><p><b>उच्चतादर्शी वक्र (Hypsographic curve)</b> प्रत्येक ऊँचाई/गहराई पर पृथ्वी की सतह का प्रतिशत दिखाता है। <b>प्रशांत</b> सबसे बड़ा व गहरा महासागर; <b>अटलांटिक</b> S-आकार का, बीच में मध्य-अटलांटिक कटक; <b>हिंद</b> महासागर उत्तर में स्थल से घिरा।</p>'
      },
      keyPoints: [
        { en: 'Order from coast: shelf → slope → rise → abyssal plain → (trench / ridge).', hi: 'तट से क्रम: मग्नतट → ढाल → उभार → वितलीय मैदान → (खाई / कटक)।' },
        { en: 'Shelf: gentle (≤1°), ends ~100–200 m; slope: steeper (2°–5°).', hi: 'मग्नतट: मंद (≤1°), ~100–200 मीटर पर समाप्त; ढाल: अधिक खड़ा (2°–5°)।' },
        { en: 'Deepest point: Challenger Deep, Mariana Trench (~11 km), Pacific.', hi: 'सबसे गहरा बिंदु: चैलेंजर गर्त, मारियाना खाई (~11 किमी), प्रशांत।' },
        { en: 'Deepest of Atlantic: Puerto Rico Trench; of Indian Ocean: Java (Sunda) Trench.', hi: 'अटलांटिक में सबसे गहरी: प्यूर्टो रिको खाई; हिंद महासागर में: जावा (सुंडा) खाई।' },
        { en: 'Guyot = flat-topped seamount.', hi: 'गयोट = सपाट शीर्ष वाला समुद्री टीला।' },
        { en: 'Abyssal plains are the flattest surfaces on Earth.', hi: 'वितलीय मैदान पृथ्वी की सबसे समतल सतहें हैं।' },
        { en: 'Mid-ocean ridges form the longest mountain chain; Iceland lies on the Mid-Atlantic Ridge.', hi: 'मध्य-महासागरीय कटक सबसे लंबी पर्वत शृंखला; आइसलैंड मध्य-अटलांटिक कटक पर।' }
      ],
      example: {
        en: 'India’s western continental shelf is much wider than the eastern one; that is why Bombay High (offshore oil field, discovered 1974) and rich fishing grounds lie off the west coast. The Andaman–Nicobar islands are peaks of a submarine ridge related to the Sunda subduction zone.',
        hi: 'भारत का पश्चिमी महाद्वीपीय मग्नतट पूर्वी से बहुत चौड़ा है; इसीलिए बॉम्बे हाई (अपतटीय तेल क्षेत्र, 1974 में खोजा गया) और समृद्ध मत्स्य क्षेत्र पश्चिमी तट के पास हैं। अंडमान–निकोबार द्वीप सुंडा क्षेपण क्षेत्र से जुड़े अंतःसमुद्री कटक के शिखर हैं।'
      },
      table: {
        title: 'Major ocean-floor divisions',
        head: ['Division', 'Depth / slope', 'Features'],
        rows: [
          ['Continental shelf', 'To ~100–200 m; ≤1°', 'Fishing, oil, placers'],
          ['Continental slope', '200 to ~3000 m; 2°–5°', 'Submarine canyons'],
          ['Continental rise', 'Base of slope', 'Sediment apron'],
          ['Abyssal plain', '3000–6000 m', 'Flattest, fine sediments'],
          ['Trench (deep)', 'Up to ~11,000 m', 'Subduction; mostly Pacific'],
          ['Mid-ocean ridge', 'Rises from abyssal floor', 'Rift, spreading centre']
        ]
      },
      trick: {
        en: 'From coast to deep: “Some Sharks Rarely Attack” — Shelf, Slope, Rise, Abyssal plain. Guyot = “Guy with a flat cap” (flat-topped). Trenches: “Mariana Most, Puerto Rico for Atlantic, Java for India(n Ocean).”',
        hi: 'तट से गहराई: "म-ढा-उ-वि" — मग्नतट, ढाल, उभार, वितलीय मैदान ("मछली ढूँढ़ती उथले विस्तार")। गयोट = "सपाट टोपी वाला"। खाइयाँ: "मारियाना सबसे गहरी, अटलांटिक में प्यूर्टो रिको, हिंद में जावा।"'
      },
      mindmap: {
        label: 'Ocean Floor',
        children: [
          { label: 'Continental margin', children: [ { label: 'Shelf' }, { label: 'Slope + canyons' }, { label: 'Rise' } ] },
          { label: 'Deep ocean basin', children: [ { label: 'Abyssal plain' }, { label: 'Trenches' }, { label: 'Mid-ocean ridges' } ] },
          { label: 'Minor relief', children: [ { label: 'Seamount' }, { label: 'Guyot' }, { label: 'Atoll' } ] }
        ]
      },
      asked: {
        en: 'Sequence of relief divisions, deepest trenches of each ocean, guyot/seamount definitions, and “which statement about the continental shelf is NOT correct”.',
        hi: 'उच्चावच विभागों का क्रम, प्रत्येक महासागर की सबसे गहरी खाई, गयोट/समुद्री टीले की परिभाषा, और "महाद्वीपीय मग्नतट के बारे में कौन-सा कथन सही नहीं है"।'
      },
      answer: {
        en: '<p><b>Q: Describe the major relief features of the ocean floor.</b></p><p><b>Intro:</b> echo-sounding and sonar revealed a varied ocean floor; relief is linked to plate tectonics.</p><p><b>1. Continental margin:</b> shelf (width, depth, origin, resources), slope (canyons), rise.</p><p><b>2. Deep ocean basins:</b> abyssal plains and hills.</p><p><b>3. Mid-ocean ridges:</b> structure, rift valley, link with sea-floor spreading; examples.</p><p><b>4. Trenches:</b> location at subduction zones, deepest examples in each ocean.</p><p><b>5. Minor features:</b> seamounts, guyots, atolls, fracture zones; ocean-wise relief (Pacific, Atlantic, Indian).</p><p><b>Diagram:</b> generalised profile from coast to mid-ocean ridge with all features labelled; optional hypsographic curve.</p><p><b>Conclusion:</b> ocean-floor relief is the result of tectonic and sedimentary processes and holds huge resources.</p>',
        hi: '<p><b>प्रश्न: महासागरीय तल की प्रमुख उच्चावच आकृतियों का वर्णन कीजिए।</b></p><p><b>भूमिका:</b> प्रतिध्वनि-मापन व सोनार ने विविध महासागरीय तल दिखाया; उच्चावच प्लेट विवर्तनिकी से जुड़ा है।</p><p><b>1. महाद्वीपीय सीमांत:</b> मग्नतट (चौड़ाई, गहराई, उत्पत्ति, संसाधन), ढाल (कैनियन), उभार।</p><p><b>2. गहरे महासागरीय बेसिन:</b> वितलीय मैदान व पहाड़ियाँ।</p><p><b>3. मध्य-महासागरीय कटक:</b> संरचना, भ्रंश घाटी, सागर-नितल प्रसरण से संबंध; उदाहरण।</p><p><b>4. खाइयाँ:</b> क्षेपण क्षेत्रों पर स्थिति, प्रत्येक महासागर के सबसे गहरे उदाहरण।</p><p><b>5. गौण आकृतियाँ:</b> समुद्री टीले, गयोट, एटॉल, विभंग क्षेत्र; महासागरवार उच्चावच (प्रशांत, अटलांटिक, हिंद)।</p><p><b>चित्र:</b> तट से मध्य-महासागरीय कटक तक सामान्यीकृत परिच्छेदिका, सभी आकृतियाँ नामांकित; वैकल्पिक उच्चतादर्शी वक्र।</p><p><b>निष्कर्ष:</b> महासागरीय तल का उच्चावच विवर्तनिक व अवसादी प्रक्रमों का परिणाम है और इसमें अपार संसाधन हैं।</p>'
      }
    },
    {
      id: 'g3-t2',
      title: { en: 'Temperature and Salinity of Ocean Water', hi: 'महासागरीय जल का तापमान एवं लवणता' },
      concept: {
        en: '<p><b>Temperature:</b> sea surface temperature falls from the equator towards the poles. The highest surface temperatures are found slightly <b>north of the equator</b> (more land in NH), and in enclosed tropical seas (Red Sea, Persian Gulf). NH oceans are on average warmer than SH oceans. Annual range is small compared to land. Controls: latitude, land–water distribution, prevailing winds (offshore winds cause <b>upwelling</b> of cold water), ocean currents.</p><p><b>Vertical layers (low latitudes):</b> (1) warm surface <b>mixed layer</b> (to ~500 m in NCERT’s generalisation); (2) <b>thermocline</b> — temperature <b>decreases rapidly</b> with depth (~500–1000 m thick); (3) deep cold layer, near 0–4°C down to the floor. In polar seas the water is cold throughout, with no clear thermocline.</p><p><b>Salinity</b> = total dissolved salts in grams per 1000 g of sea water, written in ‰ (parts per thousand). Average ocean salinity ≈ <b>35‰</b>. Lines joining equal salinity = <b>isohalines</b>; a layer of rapid salinity change with depth = <b>halocline</b>.</p><ul><li><b>Increase salinity:</b> evaporation (heat, dry winds, clear skies), formation of sea ice.</li><li><b>Decrease salinity:</b> rainfall, river inflow, melting ice.</li></ul><p><b>Distribution:</b> maximum not at the equator (heavy rain) but in the <b>subtropics (~20°–30°)</b> where evaporation is high and rain is low; it falls towards poles. Enclosed seas are extreme: <b>Red Sea</b> (~41‰ in the north), Persian Gulf and Mediterranean high; <b>Baltic Sea</b> very low (many rivers, cold, little evaporation). Inland water bodies (NCERT figures): <b>Lake Van</b> (Turkey) 330‰, <b>Dead Sea</b> 238‰, <b>Great Salt Lake</b> (USA) 220‰. In India the <b>Bay of Bengal is less salty than the Arabian Sea</b> because of huge river inflow.</p><p><b>Composition:</b> sodium chloride (~77.7% of salts) > magnesium chloride > magnesium sulphate > calcium sulphate > potassium sulphate. The ratio of the main salts is almost constant everywhere — <b>principle of constant proportions</b> (Dittmar, from Challenger expedition samples).</p><p><b>Density</b> rises when water is colder or saltier; dense water sinks and drives the deep <b>thermohaline circulation</b> (global conveyor belt — deep water forms in the North Atlantic and around Antarctica).</p>',
        hi: '<p><b>तापमान:</b> समुद्र-सतह का तापमान विषुवत से ध्रुवों की ओर घटता है। उच्चतम सतही तापमान विषुवत के <b>थोड़ा उत्तर</b> में (उत्तरी गोलार्ध में स्थल अधिक) और घिरे उष्णकटिबंधीय सागरों (लाल सागर, फ़ारस की खाड़ी) में मिलता है। उत्तरी गोलार्ध के महासागर औसतन दक्षिणी से गर्म हैं। स्थल की तुलना में वार्षिक तापांतर कम। नियंत्रक: अक्षांश, स्थल–जल वितरण, प्रचलित पवनें (अपतट पवनें ठंडे जल का <b>उत्प्रवाह / Upwelling</b> कराती हैं), महासागरीय धाराएँ।</p><p><b>ऊर्ध्वाधर परतें (निम्न अक्षांश):</b> (1) गर्म सतही <b>मिश्रित परत</b> (NCERT के सामान्यीकरण में ~500 मीटर तक); (2) <b>ताप-प्रवणता परत (Thermocline)</b> — गहराई के साथ तापमान <b>तेज़ी से घटता</b> है (~500–1000 मीटर मोटी); (3) गहरी ठंडी परत, तल तक लगभग 0–4°C। ध्रुवीय सागरों में जल ऊपर से नीचे तक ठंडा रहता है, स्पष्ट थर्मोक्लाइन नहीं।</p><p><b>लवणता (Salinity)</b> = 1000 ग्राम समुद्री जल में घुले कुल लवण ग्राम में, ‰ (प्रति हज़ार) में लिखा जाता है। महासागरों की औसत लवणता ≈ <b>35‰</b>। समान लवणता को मिलाने वाली रेखाएँ = <b>समलवण रेखाएँ (Isohalines)</b>; गहराई के साथ लवणता में तेज़ परिवर्तन की परत = <b>लवण-प्रवणता परत (Halocline)</b>।</p><ul><li><b>लवणता बढ़ाने वाले:</b> वाष्पीकरण (ताप, शुष्क पवनें, स्वच्छ आकाश), समुद्री बर्फ़ का बनना।</li><li><b>लवणता घटाने वाले:</b> वर्षा, नदी जल, बर्फ़ का पिघलना।</li></ul><p><b>वितरण:</b> अधिकतम विषुवत (भारी वर्षा) पर नहीं, बल्कि <b>उपोष्ण क्षेत्र (~20°–30°)</b> में जहाँ वाष्पीकरण अधिक व वर्षा कम है; ध्रुवों की ओर घटती है। घिरे सागर चरम हैं: <b>लाल सागर</b> (उत्तर में ~41‰), फ़ारस की खाड़ी व भूमध्य सागर अधिक; <b>बाल्टिक सागर</b> बहुत कम (अनेक नदियाँ, ठंड, कम वाष्पीकरण)। अंतर्देशीय जलाशय (NCERT आँकड़े): <b>वान झील</b> (तुर्की) 330‰, <b>मृत सागर</b> 238‰, <b>ग्रेट साल्ट लेक</b> (अमेरिका) 220‰। भारत में भारी नदी जल के कारण <b>बंगाल की खाड़ी अरब सागर से कम लवणीय</b> है।</p><p><b>संघटन:</b> सोडियम क्लोराइड (लवणों का ~77.7%) > मैग्नीशियम क्लोराइड > मैग्नीशियम सल्फ़ेट > कैल्शियम सल्फ़ेट > पोटैशियम सल्फ़ेट। मुख्य लवणों का अनुपात हर जगह लगभग स्थिर रहता है — <b>स्थिर अनुपात का सिद्धांत</b> (डिटमार, चैलेंजर अभियान के नमूनों से)।</p><p>जल ठंडा या अधिक लवणीय होने पर <b>घनत्व</b> बढ़ता है; घना जल डूबता है और गहरे <b>तापलवणीय परिसंचरण (Thermohaline circulation)</b> को चलाता है (वैश्विक कन्वेयर बेल्ट — गहरा जल उत्तरी अटलांटिक व अंटार्कटिका के पास बनता है)।</p>'
      },
      keyPoints: [
        { en: 'Average ocean salinity ≈ 35‰.', hi: 'महासागरों की औसत लवणता ≈ 35‰।' },
        { en: 'Highest open-ocean salinity in the subtropics, not at the equator.', hi: 'खुले महासागर में उच्चतम लवणता उपोष्ण क्षेत्र में, विषुवत पर नहीं।' },
        { en: 'Lake Van 330‰ > Dead Sea 238‰ > Great Salt Lake 220‰ (NCERT).', hi: 'वान झील 330‰ > मृत सागर 238‰ > ग्रेट साल्ट लेक 220‰ (NCERT)।' },
        { en: 'Red Sea is very saline (~41‰); Baltic Sea has very low salinity.', hi: 'लाल सागर अत्यधिक लवणीय (~41‰); बाल्टिक सागर की लवणता बहुत कम।' },
        { en: 'NaCl is ~77.7% of dissolved salts; ratios constant (Dittmar).', hi: 'घुले लवणों में NaCl ~77.7%; अनुपात स्थिर (डिटमार)।' },
        { en: 'Thermocline: zone of rapid temperature decrease with depth.', hi: 'थर्मोक्लाइन: गहराई के साथ तापमान में तेज़ गिरावट का क्षेत्र।' },
        { en: 'Bay of Bengal is less saline than the Arabian Sea (river inflow).', hi: 'बंगाल की खाड़ी अरब सागर से कम लवणीय (नदी जल)।' },
        { en: 'Cold + salty = dense → drives thermohaline circulation.', hi: 'ठंडा + लवणीय = घना → तापलवणीय परिसंचरण।' }
      ],
      example: {
        en: 'The Arabian Sea is saltier than the Bay of Bengal: the Arabian Sea has high evaporation and few big rivers, while the Bay receives the Ganga, Brahmaputra, Mahanadi, Godavari and Krishna. The low-salinity surface water of the Bay also keeps it warm, which helps cyclones form there more often.',
        hi: 'अरब सागर बंगाल की खाड़ी से अधिक लवणीय है: अरब सागर में वाष्पीकरण अधिक और बड़ी नदियाँ कम, जबकि खाड़ी में गंगा, ब्रह्मपुत्र, महानदी, गोदावरी व कृष्णा मिलती हैं। खाड़ी का कम लवणीय सतही जल इसे गर्म भी रखता है, जिससे वहाँ चक्रवात अधिक बनते हैं।'
      },
      table: {
        title: 'Salinity extremes',
        head: ['Water body', 'Salinity (‰)', 'Reason'],
        rows: [
          ['Lake Van (Turkey)', '330', 'Closed basin, high evaporation'],
          ['Dead Sea', '238', 'Closed basin, hot and dry'],
          ['Great Salt Lake (USA)', '220', 'Closed basin'],
          ['Red Sea (north)', '~41', 'High evaporation, no rivers'],
          ['Open ocean average', '~35', '—'],
          ['Baltic Sea', 'Very low', 'Many rivers, cold, low evaporation']
        ]
      },
      trick: {
        en: 'Inland salinity “Van–Dead–Salt = 330–238–220”: “Van carries 330 passengers, Dead Sea holds 238 bodies, Salt Lake has 220 shakers.” Average ocean = “35 — like a 35-mm film”.',
        hi: 'अंतर्देशीय लवणता "वान–मृत–साल्ट = 330–238–220": "वान में 330 यात्री, मृत सागर 238, साल्ट लेक 220"। औसत महासागर = 35।'
      },
      mindmap: {
        label: 'Temperature & Salinity',
        children: [
          { label: 'Temperature', children: [ { label: 'Equator → poles fall' }, { label: 'Thermocline' }, { label: 'Upwelling' } ] },
          { label: 'Salinity', children: [ { label: 'Avg 35‰' }, { label: 'Subtropical max' }, { label: 'Van, Dead Sea' }, { label: 'Baltic low' } ] },
          { label: 'Density', children: [ { label: 'Cold + salty' }, { label: 'Thermohaline' } ] }
        ]
      },
      asked: {
        en: 'Average salinity, match water body with salinity value, assertion–reason on equatorial vs subtropical salinity or Bay of Bengal vs Arabian Sea, thermocline definition (NOT-type), most abundant salt.',
        hi: 'औसत लवणता, जलाशय व लवणता मान का सुमेलन, विषुवतीय बनाम उपोष्ण लवणता या बंगाल की खाड़ी बनाम अरब सागर पर अभिकथन–कारण, थर्मोक्लाइन की परिभाषा ("सही नहीं" प्रकार), सबसे प्रचुर लवण।'
      },
      answer: {
        en: '<p><b>Q: Discuss the factors affecting the salinity of oceans and describe its horizontal and vertical distribution.</b></p><p><b>Intro:</b> definition of salinity (‰), average 35‰, composition and principle of constant proportions.</p><p><b>1. Factors:</b> evaporation, precipitation, river inflow, freezing/melting of ice, winds, currents, mixing.</p><p><b>2. Horizontal distribution:</b> latitudinal pattern (low at equator, maximum in subtropics, low near poles); ocean-wise; enclosed and marginal seas (Red Sea, Mediterranean, Baltic); inland lakes.</p><p><b>3. Vertical distribution:</b> halocline; differences between high and low latitudes.</p><p><b>4. Indian Ocean case:</b> Arabian Sea vs Bay of Bengal.</p><p><b>5. Significance:</b> density, thermohaline circulation, marine life, salt production.</p><p><b>Map/diagram:</b> world map of isohalines; graph of salinity vs latitude alongside evaporation minus precipitation.</p><p><b>Conclusion:</b> salinity reflects the water balance of each ocean region and drives deep circulation.</p>',
        hi: '<p><b>प्रश्न: महासागरों की लवणता को प्रभावित करने वाले कारकों की विवेचना कीजिए तथा इसके क्षैतिज व ऊर्ध्वाधर वितरण का वर्णन कीजिए।</b></p><p><b>भूमिका:</b> लवणता की परिभाषा (‰), औसत 35‰, संघटन व स्थिर अनुपात का सिद्धांत।</p><p><b>1. कारक:</b> वाष्पीकरण, वर्षा, नदी जल, बर्फ़ का जमना/पिघलना, पवनें, धाराएँ, मिश्रण।</p><p><b>2. क्षैतिज वितरण:</b> अक्षांशीय प्रतिरूप (विषुवत पर कम, उपोष्ण में अधिकतम, ध्रुवों के पास कम); महासागरवार; घिरे व सीमांत सागर (लाल सागर, भूमध्य सागर, बाल्टिक); अंतर्देशीय झीलें।</p><p><b>3. ऊर्ध्वाधर वितरण:</b> हैलोक्लाइन; उच्च व निम्न अक्षांशों में अंतर।</p><p><b>4. हिंद महासागर का उदाहरण:</b> अरब सागर बनाम बंगाल की खाड़ी।</p><p><b>5. महत्व:</b> घनत्व, तापलवणीय परिसंचरण, समुद्री जीवन, नमक उत्पादन।</p><p><b>मानचित्र/चित्र:</b> समलवण रेखाओं का विश्व मानचित्र; वाष्पीकरण-घटा-वर्षा के साथ लवणता बनाम अक्षांश का ग्राफ़।</p><p><b>निष्कर्ष:</b> लवणता प्रत्येक महासागरीय क्षेत्र के जल संतुलन को दर्शाती है और गहरे परिसंचरण को चलाती है।</p>'
      }
    },
    {
      id: 'g3-t3',
      title: { en: 'Ocean Currents', hi: 'महासागरीय धाराएँ' },
      concept: {
        en: '<p><b>Ocean currents</b> are large, steady flows of surface or deep water in a definite direction — like rivers in the ocean.</p><p><b>Causes:</b> <b>primary</b> — heating by the Sun (water expands near the equator), <b>planetary winds</b> (main driver of surface currents), gravity and the <b>Coriolis force</b> (deflects right in NH, left in SH); <b>secondary</b> — differences in <b>density</b> (temperature and salinity), which drive deep currents. Shape of coasts and the ocean floor also guide currents. Wind-driven water moves at an angle to the wind and the net transport is about 90° to the right of the wind in NH — <b>Ekman transport</b> (V.W. Ekman).</p><p><b>General pattern:</b> big circular loops called <b>gyres</b> — <b>clockwise in NH, anticlockwise in SH</b>. Warm currents flow from the equator poleward along the <b>east coasts</b> of continents in low and middle latitudes; cold currents flow equatorward along the <b>west coasts</b>. In the higher latitudes of NH, warm water reaches west coasts (North Atlantic Drift → ice-free Norwegian coast).</p><p><b>Atlantic Ocean:</b> warm — North Equatorial, <b>Gulf Stream</b> (Florida → Newfoundland), <b>North Atlantic Drift</b>, South Equatorial, <b>Brazil</b>, Equatorial Counter; cold — <b>Canary</b>, <b>Labrador</b>, East Greenland, <b>Benguela</b>, <b>Falkland</b>. The <b>Sargasso Sea</b> lies inside the North Atlantic gyre (a sea without a coast).</p><p><b>Pacific Ocean:</b> warm — North Equatorial, <b>Kuroshio</b> (Japan), North Pacific Drift, Alaska, South Equatorial, <b>East Australian</b>; cold — <b>California</b>, <b>Oyashio (Kurile)</b>, <b>Peru (Humboldt)</b>.</p><p><b>Indian Ocean:</b> north of the equator the currents <b>reverse with the monsoon</b> (SW monsoon drift in summer, NE monsoon drift in winter). Warm — <b>Agulhas</b>, <b>Mozambique</b>, South Equatorial; cold — <b>West Australian</b>. Around Antarctica flows the cold <b>West Wind Drift (Antarctic Circumpolar Current)</b>.</p><p><b>Effects:</b> warm currents raise coastal temperature and rainfall; cold currents make the air stable and dry — deserts on west coasts (Atacama–Peru current, Namib–Benguela, Sahara coast–Canary). Where warm and cold currents meet, plankton grows — great <b>fishing grounds</b>: Grand Banks (Gulf Stream + Labrador), off Japan (Kuroshio + Oyashio). Cold currents also bring <b>fog</b> (Newfoundland) and icebergs; upwelling along cold-current coasts (Peru) gives rich fisheries.</p>',
        hi: '<p><b>महासागरीय धाराएँ</b> सतही या गहरे जल का निश्चित दिशा में बड़ा, नियमित प्रवाह हैं — महासागर में नदियों जैसी।</p><p><b>कारण:</b> <b>प्राथमिक</b> — सूर्य द्वारा तापन (विषुवत के पास जल फैलता है), <b>ग्रहीय पवनें</b> (सतही धाराओं का मुख्य चालक), गुरुत्व और <b>कोरिऑलिस बल</b> (उत्तरी गोलार्ध में दाएँ, दक्षिणी में बाएँ मोड़ता है); <b>द्वितीयक</b> — <b>घनत्व</b> (तापमान व लवणता) में अंतर, जो गहरी धाराएँ चलाता है। तटों व महासागरीय तल का आकार भी धाराओं को दिशा देता है। पवन-चालित जल पवन से कोण बनाकर चलता है और उत्तरी गोलार्ध में शुद्ध परिवहन पवन के लगभग 90° दाईं ओर होता है — <b>एकमैन परिवहन</b> (वी.डब्ल्यू. एकमैन)।</p><p><b>सामान्य प्रतिरूप:</b> बड़े वृत्ताकार चक्र — <b>गायर (Gyres)</b> — <b>उत्तरी गोलार्ध में घड़ी की दिशा में, दक्षिणी में विपरीत</b>। निम्न व मध्य अक्षांशों में गर्म धाराएँ विषुवत से ध्रुवों की ओर महाद्वीपों के <b>पूर्वी तटों</b> के साथ बहती हैं; ठंडी धाराएँ <b>पश्चिमी तटों</b> के साथ विषुवत की ओर। उत्तरी गोलार्ध के उच्च अक्षांशों में गर्म जल पश्चिमी तटों तक पहुँचता है (उत्तरी अटलांटिक प्रवाह → नॉर्वे का हिम-मुक्त तट)।</p><p><b>अटलांटिक महासागर:</b> गर्म — उत्तरी विषुवतीय, <b>गल्फ़ स्ट्रीम</b> (फ़्लोरिडा → न्यूफ़ाउंडलैंड), <b>उत्तरी अटलांटिक प्रवाह</b>, दक्षिणी विषुवतीय, <b>ब्राज़ील</b>, विषुवतीय प्रतिधारा; ठंडी — <b>कैनरी</b>, <b>लैब्राडोर</b>, पूर्वी ग्रीनलैंड, <b>बेंगुएला</b>, <b>फ़ॉकलैंड</b>। <b>सारगैसो सागर</b> उत्तरी अटलांटिक गायर के भीतर है (बिना तट का सागर)।</p><p><b>प्रशांत महासागर:</b> गर्म — उत्तरी विषुवतीय, <b>क्यूरोशियो</b> (जापान), उत्तरी प्रशांत प्रवाह, अलास्का, दक्षिणी विषुवतीय, <b>पूर्वी ऑस्ट्रेलियाई</b>; ठंडी — <b>कैलिफ़ोर्निया</b>, <b>ओयाशियो (क्यूराइल)</b>, <b>पेरू (हम्बोल्ट)</b>।</p><p><b>हिंद महासागर:</b> विषुवत के उत्तर में धाराएँ <b>मानसून के साथ उलट जाती हैं</b> (ग्रीष्म में दक्षिण-पश्चिम मानसून प्रवाह, शीत में उत्तर-पूर्वी मानसून प्रवाह)। गर्म — <b>अगुलहास</b>, <b>मोज़ाम्बिक</b>, दक्षिणी विषुवतीय; ठंडी — <b>पश्चिमी ऑस्ट्रेलियाई</b>। अंटार्कटिका के चारों ओर ठंडी <b>पछुआ पवन प्रवाह (अंटार्कटिक परिध्रुवीय धारा)</b> बहती है।</p><p><b>प्रभाव:</b> गर्म धाराएँ तटीय तापमान व वर्षा बढ़ाती हैं; ठंडी धाराएँ वायु को स्थिर व शुष्क बनाती हैं — पश्चिमी तटों पर मरुस्थल (अटाकामा–पेरू धारा, नामिब–बेंगुएला, सहारा तट–कैनरी)। जहाँ गर्म व ठंडी धाराएँ मिलती हैं, प्लवक पनपते हैं — बड़े <b>मत्स्य क्षेत्र</b>: ग्रैंड बैंक्स (गल्फ़ स्ट्रीम + लैब्राडोर), जापान के पास (क्यूरोशियो + ओयाशियो)। ठंडी धाराएँ <b>कोहरा</b> (न्यूफ़ाउंडलैंड) और हिमशैल भी लाती हैं; ठंडी धारा वाले तटों पर उत्प्रवाह (पेरू) से समृद्ध मत्स्य।</p>'
      },
      keyPoints: [
        { en: 'Planetary winds are the main cause of surface currents; density differences drive deep currents.', hi: 'ग्रहीय पवनें सतही धाराओं का मुख्य कारण; घनत्व अंतर गहरी धाराएँ चलाते हैं।' },
        { en: 'Gyres: clockwise in NH, anticlockwise in SH.', hi: 'गायर: उत्तरी गोलार्ध में दक्षिणावर्त, दक्षिणी में वामावर्त।' },
        { en: 'Warm currents on east coasts, cold on west coasts (low–middle latitudes).', hi: 'गर्म धाराएँ पूर्वी तटों पर, ठंडी पश्चिमी तटों पर (निम्न–मध्य अक्षांश)।' },
        { en: 'Cold: Canary, Benguela, Labrador, Falkland, California, Peru, Oyashio, West Australian.', hi: 'ठंडी: कैनरी, बेंगुएला, लैब्राडोर, फ़ॉकलैंड, कैलिफ़ोर्निया, पेरू, ओयाशियो, पश्चिमी ऑस्ट्रेलियाई।' },
        { en: 'Warm: Gulf Stream, N. Atlantic Drift, Brazil, Kuroshio, East Australian, Agulhas, Mozambique, Alaska.', hi: 'गर्म: गल्फ़ स्ट्रीम, उ. अटलांटिक प्रवाह, ब्राज़ील, क्यूरोशियो, पूर्वी ऑस्ट्रेलियाई, अगुलहास, मोज़ाम्बिक, अलास्का।' },
        { en: 'North Indian Ocean currents reverse seasonally with the monsoon.', hi: 'उत्तरी हिंद महासागर की धाराएँ मानसून के साथ मौसमी रूप से उलटती हैं।' },
        { en: 'Grand Banks fishing ground: Gulf Stream meets Labrador current.', hi: 'ग्रैंड बैंक्स मत्स्य क्षेत्र: गल्फ़ स्ट्रीम और लैब्राडोर धारा का मिलन।' },
        { en: 'West-coast deserts are linked with cold currents (Atacama, Namib).', hi: 'पश्चिमी तट के मरुस्थल ठंडी धाराओं से जुड़े (अटाकामा, नामिब)।' }
      ],
      example: {
        en: 'Because of the North Atlantic Drift, ports of Norway stay ice-free in winter, while ports at similar latitudes in eastern Canada freeze. The Peru (Humboldt) current makes the Atacama one of the driest deserts on Earth but also gives Peru one of the richest anchovy fisheries — until an El Niño weakens the upwelling.',
        hi: 'उत्तरी अटलांटिक प्रवाह के कारण नॉर्वे के बंदरगाह सर्दियों में हिम-मुक्त रहते हैं, जबकि समान अक्षांश पर पूर्वी कनाडा के बंदरगाह जम जाते हैं। पेरू (हम्बोल्ट) धारा अटाकामा को पृथ्वी के सबसे शुष्क मरुस्थलों में बनाती है, पर पेरू को सबसे समृद्ध एंकोवी मत्स्य भी देती है — जब तक एल नीनो उत्प्रवाह को कमज़ोर न कर दे।'
      },
      table: {
        title: 'Major currents — warm and cold',
        head: ['Ocean', 'Warm currents', 'Cold currents'],
        rows: [
          ['North Atlantic', 'Gulf Stream, North Atlantic Drift, N. Equatorial', 'Canary, Labrador, East Greenland'],
          ['South Atlantic', 'Brazil, S. Equatorial', 'Benguela, Falkland'],
          ['North Pacific', 'Kuroshio, North Pacific Drift, Alaska', 'California, Oyashio (Kurile)'],
          ['South Pacific', 'East Australian, S. Equatorial', 'Peru (Humboldt)'],
          ['Indian', 'Agulhas, Mozambique, S. Equatorial', 'West Australian'],
          ['Southern Ocean', '—', 'West Wind Drift (Antarctic Circumpolar)']
        ]
      },
      trick: {
        en: 'Rule first: “West coast = Cold, East coast = Warm (in the tropics)”. Cold west-coast five: “Can Cal Ben Pay West?” — Canary, California, Benguela, Peru, West Australian. Cold from the poles: Labrador, Oyashio, Falkland. Brazil sits on an EAST coast, so it is WARM — classic trap!',
        hi: 'नियम: "पश्चिमी तट = ठंडी, पूर्वी तट = गर्म (उष्णकटिबंध में)"। ठंडी धाराएँ ज़्यादातर पश्चिमी तटों की हैं: कैनरी, कैलिफ़ोर्निया, बेंगुएला, पेरू, पश्चिमी ऑस्ट्रेलियाई; और ध्रुवों से आने वाली — लैब्राडोर, ओयाशियो, फ़ॉकलैंड। ब्राज़ील पूर्वी तट पर है, इसलिए गर्म — जाल से बचें!'
      },
      mindmap: {
        label: 'Ocean Currents',
        children: [
          { label: 'Causes', children: [ { label: 'Winds' }, { label: 'Coriolis, Ekman' }, { label: 'Density' } ] },
          { label: 'Pattern', children: [ { label: 'Gyres' }, { label: 'East warm / West cold' } ] },
          { label: 'By ocean', children: [ { label: 'Atlantic' }, { label: 'Pacific' }, { label: 'Indian — monsoon reversal' } ] },
          { label: 'Effects', children: [ { label: 'Climate, deserts' }, { label: 'Fishing grounds' }, { label: 'Fog, icebergs' } ] }
        ]
      },
      asked: {
        en: 'Match current with ocean or with warm/cold nature (very common), “which is NOT a cold current”, fishing grounds at meeting points, assertion–reason on west-coast deserts, gyre direction.',
        hi: 'धारा व महासागर या गर्म/ठंडी प्रकृति का सुमेलन (बहुत सामान्य), "कौन-सी ठंडी धारा नहीं है", मिलन-स्थलों पर मत्स्य क्षेत्र, पश्चिमी तट के मरुस्थलों पर अभिकथन–कारण, गायर की दिशा।'
      },
      answer: {
        en: '<p><b>Q: Describe the currents of the Atlantic Ocean (or Pacific / Indian) and explain their effects.</b></p><p><b>Intro:</b> define ocean currents; warm vs cold; general gyre pattern.</p><p><b>1. Causes:</b> planetary winds, Coriolis/Ekman, insolation, density (temperature, salinity), coastline shape.</p><p><b>2. North Atlantic currents:</b> N. Equatorial, Gulf Stream, N. Atlantic Drift, Canary, Labrador; Sargasso Sea.</p><p><b>3. South Atlantic currents:</b> S. Equatorial, Brazil, Benguela, Falkland, West Wind Drift; counter current.</p><p><b>4. Effects:</b> on climate (Western Europe mild, Namib desert), fishing grounds (Grand Banks), navigation, fog and icebergs.</p><p><b>5. Comparison:</b> brief note on the monsoon-reversing currents of the north Indian Ocean.</p><p><b>Map:</b> outline map of the Atlantic with warm currents (red/solid) and cold currents (blue/dashed) — essential.</p><p><b>Conclusion:</b> currents redistribute heat and shape coastal climates and economies.</p>',
        hi: '<p><b>प्रश्न: अटलांटिक महासागर (या प्रशांत / हिंद) की धाराओं का वर्णन कीजिए तथा उनके प्रभाव समझाइए।</b></p><p><b>भूमिका:</b> महासागरीय धाराओं की परिभाषा; गर्म बनाम ठंडी; सामान्य गायर प्रतिरूप।</p><p><b>1. कारण:</b> ग्रहीय पवनें, कोरिऑलिस/एकमैन, सूर्यातप, घनत्व (तापमान, लवणता), तटरेखा का आकार।</p><p><b>2. उत्तरी अटलांटिक धाराएँ:</b> उ. विषुवतीय, गल्फ़ स्ट्रीम, उ. अटलांटिक प्रवाह, कैनरी, लैब्राडोर; सारगैसो सागर।</p><p><b>3. दक्षिणी अटलांटिक धाराएँ:</b> द. विषुवतीय, ब्राज़ील, बेंगुएला, फ़ॉकलैंड, पछुआ पवन प्रवाह; प्रतिधारा।</p><p><b>4. प्रभाव:</b> जलवायु पर (पश्चिमी यूरोप मृदु, नामिब मरुस्थल), मत्स्य क्षेत्र (ग्रैंड बैंक्स), नौपरिवहन, कोहरा व हिमशैल।</p><p><b>5. तुलना:</b> उत्तरी हिंद महासागर की मानसून के साथ उलटने वाली धाराओं पर संक्षिप्त टिप्पणी।</p><p><b>मानचित्र:</b> अटलांटिक का रेखा-मानचित्र, गर्म धाराएँ (लाल/ठोस) और ठंडी धाराएँ (नीली/टूटी) — अनिवार्य।</p><p><b>निष्कर्ष:</b> धाराएँ ऊष्मा का पुनर्वितरण करती हैं और तटीय जलवायु व अर्थव्यवस्था को आकार देती हैं।</p>'
      }
    },
    {
      id: 'g3-t4',
      title: { en: 'Tides and Waves', hi: 'ज्वार-भाटा एवं लहरें' },
      concept: {
        en: '<p><b>Tides</b> = periodic rise and fall of sea level, mainly due to the <b>gravitational pull of the Moon and the Sun</b> together with the centrifugal force of the Earth–Moon system. Although the Sun is far bigger, the <b>Moon is much closer</b>, so its tide-producing force is a little more than <b>twice</b> that of the Sun (tidal force depends on the cube of distance).</p><ul><li>Two high tides occur at a place in about 24 h 50 min (a lunar day) — interval between successive high tides is about <b>12 h 25 min</b>; tides come ~50 minutes later each day.</li><li><b>Spring tides:</b> Sun, Moon and Earth in a straight line (<b>syzygy</b>) — at <b>new moon and full moon</b> — highest high tides and lowest low tides (maximum range).</li><li><b>Neap tides:</b> Sun and Moon at right angles (<b>quadrature</b>) — at the first and last quarter, about 7 days after spring tides — <b>lower</b> high tides (minimum range).</li><li><b>Perigean</b> tides (Moon nearest) are higher than <b>apogean</b> tides.</li><li>Types by frequency: <b>semi-diurnal</b> (two nearly equal highs and lows daily — most common), <b>diurnal</b> (one high, one low), <b>mixed</b> (two unequal).</li></ul><p><b>Theories of tides:</b> <b>Equilibrium theory</b> — Isaac Newton (1687); <b>Dynamic theory</b> — Laplace (1775); <b>Progressive wave theory</b> — William Whewell (1833); <b>Canal theory</b> — G.B. Airy; <b>Stationary wave theory</b> — R.A. Harris (early 20th century, explains tides of each basin as oscillations about nodal lines — amphidromic points).</p><p>Highest tidal range in the world: <b>Bay of Fundy</b> (Canada), about 15–16 m. In India the <b>Gulf of Khambhat</b> and <b>Gulf of Kutch</b> have the highest ranges (tidal energy potential); the Hooghly has a tidal bore. Tides help navigation (tidal ports like Kolkata, London), flush pollutants and can produce electricity (La Rance, France).</p><p><b>Waves</b> are mainly generated by <b>wind</b> blowing over water. Parts: crest, trough, wave height, wavelength, period. Water particles move in <b>circular orbits</b> — the energy moves forward, the water hardly does. Motion dies out at a depth of about half the wavelength (<b>wave base</b>). Wave size depends on wind speed, duration and <b>fetch</b> (distance of open water). Near the coast waves slow down, steepen and <b>break</b> (surf). <b>Swells</b> are long, regular waves that travel far from storms. <b>Tsunamis</b> (seismic sea waves) are caused by undersea earthquakes, landslides or volcanoes; they have very long wavelengths (often 100+ km), move at hundreds of km per hour in deep water with small height, and rise to great heights near the coast (Indian Ocean tsunami, 26 December 2004, off Sumatra).</p>',
        hi: '<p><b>ज्वार-भाटा (Tides)</b> = समुद्र-तल का नियमित उठना और गिरना, मुख्यतः <b>चंद्रमा और सूर्य के गुरुत्वाकर्षण</b> तथा पृथ्वी–चंद्रमा तंत्र के अपकेंद्री बल के कारण। सूर्य बहुत बड़ा है, पर <b>चंद्रमा बहुत निकट</b> है, इसलिए उसका ज्वार-उत्पादक बल सूर्य के बल से थोड़ा अधिक, लगभग <b>दोगुना</b> है (ज्वारीय बल दूरी के घन पर निर्भर)।</p><ul><li>किसी स्थान पर लगभग 24 घंटे 50 मिनट (चंद्र दिवस) में दो उच्च ज्वार आते हैं — दो उच्च ज्वारों के बीच अंतराल लगभग <b>12 घंटे 25 मिनट</b>; ज्वार प्रतिदिन ~50 मिनट देर से आता है।</li><li><b>दीर्घ ज्वार (Spring tide):</b> सूर्य, चंद्रमा व पृथ्वी एक सीध में (<b>युति-वियुति / Syzygy</b>) — <b>अमावस्या और पूर्णिमा</b> को — सबसे ऊँचे उच्च ज्वार व सबसे नीचे भाटे (अधिकतम परास)।</li><li><b>लघु ज्वार (Neap tide):</b> सूर्य व चंद्रमा समकोण पर (<b>समकोणिक स्थिति / Quadrature</b>) — शुक्ल व कृष्ण पक्ष की अष्टमी को, दीर्घ ज्वार के लगभग 7 दिन बाद — <b>कम</b> ऊँचे उच्च ज्वार (न्यूनतम परास)।</li><li><b>उपभू (Perigee)</b> ज्वार (चंद्रमा निकटतम) <b>अपभू (Apogee)</b> ज्वार से ऊँचे।</li><li>आवृत्ति के अनुसार प्रकार: <b>अर्ध-दैनिक</b> (प्रतिदिन लगभग बराबर दो उच्च व दो निम्न — सबसे सामान्य), <b>दैनिक</b> (एक उच्च, एक निम्न), <b>मिश्रित</b> (दो असमान)।</li></ul><p><b>ज्वार के सिद्धांत:</b> <b>संतुलन सिद्धांत</b> — आइज़क न्यूटन (1687); <b>गतिक सिद्धांत</b> — लाप्लास (1775); <b>प्रगामी तरंग सिद्धांत</b> — विलियम व्हेवेल (1833); <b>नहर सिद्धांत</b> — जी.बी. एयरी; <b>स्थैतिक तरंग सिद्धांत</b> — आर.ए. हैरिस (20वीं शताब्दी का आरंभ; प्रत्येक बेसिन के ज्वार को नोडल रेखाओं — एम्फ़िड्रोमिक बिंदुओं — के चारों ओर दोलन के रूप में समझाता है)।</p><p>विश्व में सर्वाधिक ज्वारीय परास: <b>फ़ंडी की खाड़ी</b> (कनाडा), लगभग 15–16 मीटर। भारत में <b>खंभात की खाड़ी</b> और <b>कच्छ की खाड़ी</b> में सर्वाधिक परास (ज्वारीय ऊर्जा की संभावना); हुगली में ज्वारीय भित्ति (bore)। ज्वार नौपरिवहन में सहायक (कोलकाता, लंदन जैसे ज्वारीय बंदरगाह), प्रदूषक बहा ले जाते हैं और बिजली बना सकते हैं (ला रांस, फ़्रांस)।</p><p><b>लहरें (Waves)</b> मुख्यतः जल पर बहती <b>पवन</b> से बनती हैं। भाग: शृंग (crest), गर्त (trough), लहर की ऊँचाई, तरंगदैर्ध्य, आवर्तकाल। जल-कण <b>वृत्ताकार कक्षाओं</b> में घूमते हैं — ऊर्जा आगे बढ़ती है, जल लगभग नहीं। लगभग आधे तरंगदैर्ध्य की गहराई पर गति समाप्त (<b>तरंग आधार</b>)। लहर का आकार पवन वेग, अवधि और <b>फ़ेच</b> (खुले जल की दूरी) पर निर्भर। तट के पास लहरें धीमी, खड़ी होकर <b>टूटती</b> हैं (सर्फ़)। <b>महातरंग (Swell)</b> तूफ़ानों से दूर तक जाने वाली लंबी, नियमित लहरें हैं। <b>सुनामी</b> (भूकंपीय समुद्री लहरें) समुद्र के नीचे भूकंप, भूस्खलन या ज्वालामुखी से बनती हैं; इनका तरंगदैर्ध्य बहुत लंबा (प्रायः 100+ किमी), गहरे जल में सैकड़ों किमी प्रति घंटे की गति व कम ऊँचाई, और तट के पास बहुत ऊँची हो जाती हैं (हिंद महासागर सुनामी, 26 दिसंबर 2004, सुमात्रा के पास)।</p>'
      },
      keyPoints: [
        { en: 'Moon’s tidal force ≈ a little over twice the Sun’s (Moon is much closer).', hi: 'चंद्रमा का ज्वारीय बल ≈ सूर्य से लगभग दोगुना (चंद्रमा बहुत निकट)।' },
        { en: 'Spring tide: new/full moon (syzygy); neap tide: quarters (quadrature).', hi: 'दीर्घ ज्वार: अमावस्या/पूर्णिमा (युति-वियुति); लघु ज्वार: अष्टमी (समकोणिक स्थिति)।' },
        { en: 'Interval between high tides ≈ 12 h 25 min; daily delay ≈ 50 min.', hi: 'उच्च ज्वारों के बीच अंतराल ≈ 12 घंटे 25 मिनट; दैनिक विलंब ≈ 50 मिनट।' },
        { en: 'Newton — equilibrium (1687); Laplace — dynamic (1775); Whewell — progressive wave (1833); Harris — stationary wave.', hi: 'न्यूटन — संतुलन (1687); लाप्लास — गतिक (1775); व्हेवेल — प्रगामी तरंग (1833); हैरिस — स्थैतिक तरंग।' },
        { en: 'Bay of Fundy has the world’s highest tidal range; Gulf of Khambhat the highest in India.', hi: 'फ़ंडी की खाड़ी में विश्व का सर्वाधिक ज्वारीय परास; भारत में खंभात की खाड़ी।' },
        { en: 'In a wave, energy moves; water particles move in circles.', hi: 'लहर में ऊर्जा आगे बढ़ती है; जल-कण वृत्तों में घूमते हैं।' },
        { en: 'Wave height depends on wind speed, duration and fetch.', hi: 'लहर की ऊँचाई पवन वेग, अवधि और फ़ेच पर निर्भर।' },
        { en: 'Tsunami: long wavelength, fast, low in open sea, very high at coast.', hi: 'सुनामी: लंबा तरंगदैर्ध्य, तेज़, खुले समुद्र में कम ऊँची, तट पर बहुत ऊँची।' }
      ],
      example: {
        en: 'Kolkata port lies about 128 km up the Hooghly and depends on tides for ships to enter. After the 2004 tsunami, India set up the Indian Tsunami Early Warning Centre at INCOIS, Hyderabad (2007).',
        hi: 'कोलकाता बंदरगाह हुगली नदी में समुद्र से लगभग 128 किमी अंदर है और जहाज़ों के प्रवेश के लिए ज्वार पर निर्भर है। 2004 की सुनामी के बाद भारत ने INCOIS, हैदराबाद में भारतीय सुनामी पूर्व-चेतावनी केंद्र (2007) स्थापित किया।'
      },
      table: {
        title: 'Spring vs neap tide',
        head: ['', 'Spring tide', 'Neap tide'],
        rows: [
          ['Position', 'Sun–Moon–Earth in line (syzygy)', 'Sun and Moon at right angles (quadrature)'],
          ['Moon phase', 'New moon and full moon', 'First and last quarter'],
          ['High tide', 'Higher than normal', 'Lower than normal'],
          ['Tidal range', 'Maximum', 'Minimum'],
          ['Frequency', 'Twice a month', 'Twice a month']
        ]
      },
      trick: {
        en: '“Spring = Straight line, Neap = Ninety degrees.” Tide theories in time order “N-L-W-H”: “Newton Liked Whewell’s Harmony” (1687, 1775, 1833, Harris). Wave base = “half the wavelength — waves feel the floor at half”.',
        hi: '"दीर्घ = सीधी रेखा, लघु = नब्बे अंश।" ज्वार सिद्धांत समय-क्रम "न्यू-ला-व्हे-है": न्यूटन (1687), लाप्लास (1775), व्हेवेल (1833), हैरिस। तरंग आधार = "आधा तरंगदैर्ध्य"।'
      },
      mindmap: {
        label: 'Tides & Waves',
        children: [
          { label: 'Tides', children: [ { label: 'Moon > Sun' }, { label: 'Spring / Neap' }, { label: '12 h 25 min' }, { label: 'Types' } ] },
          { label: 'Tide theories', children: [ { label: 'Newton' }, { label: 'Laplace' }, { label: 'Whewell' }, { label: 'Harris' } ] },
          { label: 'Waves', children: [ { label: 'Wind, fetch' }, { label: 'Orbital motion' }, { label: 'Swell, breakers' }, { label: 'Tsunami' } ] }
        ]
      },
      asked: {
        en: 'Spring/neap tide positions and moon phases, chronology or match of tide theories with authors, assertion–reason on Moon vs Sun, time interval of tides, and NOT-type statements on tsunamis.',
        hi: 'दीर्घ/लघु ज्वार की स्थितियाँ व चंद्र कलाएँ, ज्वार सिद्धांतों का कालक्रम या प्रतिपादकों से सुमेलन, चंद्रमा बनाम सूर्य पर अभिकथन–कारण, ज्वार का समय अंतराल, और सुनामी पर "सही नहीं" कथन।'
      },
      answer: {
        en: '<p><b>Q: What are tides? Explain their origin with reference to major theories, and discuss their types and significance.</b></p><p><b>Intro:</b> definition; causes — gravitational pull of Moon and Sun, centrifugal force.</p><p><b>1. Tide-producing forces:</b> role of Moon vs Sun (distance), two tidal bulges, lunar day.</p><p><b>2. Types:</b> spring and neap; perigean and apogean; semi-diurnal, diurnal, mixed.</p><p><b>3. Theories:</b> Newton’s equilibrium, Laplace’s dynamic, Whewell’s progressive wave, Airy’s canal, Harris’s stationary wave — idea and limitations of each.</p><p><b>4. Regional variation:</b> high tidal ranges in funnel-shaped bays (Fundy, Khambhat), tidal bores.</p><p><b>5. Significance:</b> navigation, fishing, flushing, tidal energy, salt making, coastal hazards.</p><p><b>Diagram:</b> Sun–Moon–Earth positions for spring and neap tides; tidal curve for semi-diurnal tide.</p><p><b>Conclusion:</b> tides are a complex response of real ocean basins to astronomical forces; modern theory combines Laplace’s dynamics with basin oscillation.</p>',
        hi: '<p><b>प्रश्न: ज्वार-भाटा क्या है? प्रमुख सिद्धांतों के संदर्भ में इसकी उत्पत्ति समझाइए तथा इसके प्रकार व महत्व की विवेचना कीजिए।</b></p><p><b>भूमिका:</b> परिभाषा; कारण — चंद्रमा व सूर्य का गुरुत्वाकर्षण, अपकेंद्री बल।</p><p><b>1. ज्वार-उत्पादक बल:</b> चंद्रमा बनाम सूर्य की भूमिका (दूरी), दो ज्वारीय उभार, चंद्र दिवस।</p><p><b>2. प्रकार:</b> दीर्घ व लघु; उपभू व अपभू; अर्ध-दैनिक, दैनिक, मिश्रित।</p><p><b>3. सिद्धांत:</b> न्यूटन का संतुलन, लाप्लास का गतिक, व्हेवेल का प्रगामी तरंग, एयरी का नहर, हैरिस का स्थैतिक तरंग — प्रत्येक का विचार व सीमाएँ।</p><p><b>4. क्षेत्रीय भिन्नता:</b> कीप-आकार खाड़ियों (फ़ंडी, खंभात) में अधिक परास, ज्वारीय भित्ति।</p><p><b>5. महत्व:</b> नौपरिवहन, मत्स्यन, सफ़ाई, ज्वारीय ऊर्जा, नमक निर्माण, तटीय संकट।</p><p><b>चित्र:</b> दीर्घ व लघु ज्वार के लिए सूर्य–चंद्रमा–पृथ्वी की स्थितियाँ; अर्ध-दैनिक ज्वार का वक्र।</p><p><b>निष्कर्ष:</b> ज्वार खगोलीय बलों के प्रति वास्तविक महासागरीय बेसिनों की जटिल प्रतिक्रिया है; आधुनिक सिद्धांत लाप्लास की गतिकी को बेसिन दोलन से जोड़ता है।</p>'
      }
    },
    {
      id: 'g3-t5',
      title: { en: 'Coral Reefs — Types and Theories of Origin', hi: 'प्रवाल भित्तियाँ — प्रकार एवं उत्पत्ति के सिद्धांत' },
      concept: {
        en: '<p><b>Corals</b> are tiny marine animals (<b>polyps</b>) that live in colonies and build skeletons of calcium carbonate. Inside them live tiny algae (<b>zooxanthellae</b>) that make food by photosynthesis and give corals their colour — so corals need sunlight.</p><p><b>Conditions for growth:</b> warm water (not below about <b>20°C</b>; best ~23–25°C), <b>shallow</b> depth (mostly within ~50–60 m — sunlight), clear, <b>sediment-free</b> water, normal sea salinity, and moving water bringing food and oxygen. Hence reefs lie mostly within ~30°N–30°S, are rare on <b>west coasts</b> of continents (cold currents, upwelling) and absent at the mouths of big muddy rivers.</p><p><b>Types:</b></p><ul><li><b>Fringing reef:</b> attached to or very close to the shore, with a narrow shallow lagoon or none (Gulf of Mannar, Andaman islands).</li><li><b>Barrier reef:</b> parallel to the coast but separated by a <b>wide, deep lagoon</b>. Largest: <b>Great Barrier Reef</b>, off Queensland, Australia (over 2000 km).</li><li><b>Atoll:</b> a ring or horseshoe of reef enclosing a central lagoon with no central island (Lakshadweep, Maldives, Funafuti).</li></ul><p><b>Theories of origin:</b></p><ul><li><b>Subsidence theory — Charles Darwin (1842, after the Beagle voyage; supported by Dana and later W.M. Davis in “The Coral Reef Problem”, 1928):</b> a fringing reef forms around a volcanic island; as the island slowly <b>subsides</b>, the corals keep growing upward → barrier reef; when the island sinks completely → atoll. Strong support came from drilling at <b>Enewetak (Eniwetok) atoll</b> (1952), which found volcanic rock below more than 1,000 m of reef limestone.</li><li><b>Antecedent platform / stand-still theory — John Murray (c. 1880):</b> no subsidence needed; reefs grew on submarine platforms (e.g. volcanic peaks) that had been built up by deposition to a suitable depth; lagoons formed by solution of the inner reef. Alexander Agassiz also held a stand-still view.</li><li><b>Glacial control theory — R.A. Daly (1910, 1915):</b> during Pleistocene glaciation sea level fell and water cooled; corals died and waves planed the islands into flat platforms. When the ice melted, the sea rose and warmed, and corals grew upward on the platform edges, forming barrier reefs and atolls of fairly uniform lagoon depth.</li></ul><p><b>Threats:</b> <b>coral bleaching</b> (warm water makes corals expel their algae), ocean acidification, pollution, sedimentation, overfishing, mining. Coral reefs are “rainforests of the sea”.</p>',
        hi: '<p><b>प्रवाल (Corals)</b> छोटे समुद्री जीव (<b>पॉलिप</b>) हैं जो बस्तियों में रहते हैं और कैल्शियम कार्बोनेट के कंकाल बनाते हैं। इनके अंदर सूक्ष्म शैवाल (<b>ज़ूज़ैंथेली</b>) रहते हैं जो प्रकाश-संश्लेषण से भोजन बनाते और प्रवाल को रंग देते हैं — इसलिए प्रवाल को सूर्य-प्रकाश चाहिए।</p><p><b>विकास की दशाएँ:</b> गर्म जल (लगभग <b>20°C</b> से कम नहीं; श्रेष्ठ ~23–25°C), <b>उथली</b> गहराई (अधिकतर ~50–60 मीटर के भीतर — सूर्य-प्रकाश), स्वच्छ, <b>अवसाद-रहित</b> जल, सामान्य समुद्री लवणता, और भोजन व ऑक्सीजन लाने वाला गतिशील जल। इसलिए भित्तियाँ अधिकतर ~30°उ–30°द के भीतर, महाद्वीपों के <b>पश्चिमी तटों</b> पर दुर्लभ (ठंडी धाराएँ, उत्प्रवाह) और बड़ी गादयुक्त नदियों के मुहानों पर अनुपस्थित।</p><p><b>प्रकार:</b></p><ul><li><b>तटीय प्रवाल भित्ति (Fringing reef):</b> तट से जुड़ी या बहुत पास, संकरा उथला लैगून या नहीं (मन्नार की खाड़ी, अंडमान द्वीप)।</li><li><b>अवरोधक प्रवाल भित्ति (Barrier reef):</b> तट के समानांतर पर <b>चौड़े, गहरे लैगून</b> से अलग। सबसे बड़ी: <b>ग्रेट बैरियर रीफ़</b>, क्वींसलैंड, ऑस्ट्रेलिया (2000 किमी से अधिक)।</li><li><b>प्रवाल वलय (Atoll):</b> केंद्रीय लैगून को घेरे वलय या घोड़े की नाल जैसी भित्ति, बीच में द्वीप नहीं (लक्षद्वीप, मालदीव, फ़ुनाफ़ुटी)।</li></ul><p><b>उत्पत्ति के सिद्धांत:</b></p><ul><li><b>अवतलन सिद्धांत (Subsidence theory) — चार्ल्स डार्विन (1842, बीगल यात्रा के बाद; डाना और बाद में डब्ल्यू.एम. डेविस ने "द कोरल रीफ़ प्रॉब्लम", 1928 में समर्थन किया):</b> ज्वालामुखी द्वीप के चारों ओर तटीय भित्ति बनती है; द्वीप धीरे-धीरे <b>धँसता</b> है और प्रवाल ऊपर बढ़ते रहते हैं → अवरोधक भित्ति; द्वीप पूरी तरह डूबने पर → एटॉल। <b>एनेवेटक (एनीवेटोक) एटॉल</b> (1952) में वेधन से 1,000 मीटर से अधिक प्रवाल चूना पत्थर के नीचे ज्वालामुखी चट्टान मिली — प्रबल समर्थन।</li><li><b>पूर्ववर्ती चबूतरा / स्थिरता सिद्धांत — जॉन मरे (लगभग 1880):</b> अवतलन आवश्यक नहीं; भित्तियाँ ऐसे अंतःसमुद्री चबूतरों (जैसे ज्वालामुखी शिखर) पर बढ़ीं जो निक्षेपण से उपयुक्त गहराई तक ऊँचे हो चुके थे; भीतरी भित्ति के विलयन से लैगून बने। अलेक्ज़ेंडर अगासिज़ भी स्थिरता मत के थे।</li><li><b>हिमानी नियंत्रण सिद्धांत (Glacial control theory) — आर.ए. डेली (1910, 1915):</b> प्लीस्टोसीन हिमयुग में समुद्र-तल गिरा और जल ठंडा हुआ; प्रवाल मर गए और लहरों ने द्वीपों को समतल चबूतरों में घिस दिया। बर्फ़ पिघलने पर समुद्र ऊँचा व गर्म हुआ, और प्रवाल चबूतरों के किनारों पर ऊपर बढ़े, जिससे लगभग समान लैगून गहराई वाली अवरोधक भित्तियाँ व एटॉल बने।</li></ul><p><b>खतरे:</b> <b>प्रवाल विरंजन (Coral bleaching)</b> (गर्म जल में प्रवाल अपने शैवाल निकाल देते हैं), महासागरीय अम्लीकरण, प्रदूषण, अवसादन, अति-मत्स्यन, खनन। प्रवाल भित्तियाँ "समुद्र के वर्षावन" हैं।</p>'
      },
      keyPoints: [
        { en: 'Corals need warm (≥ ~20°C), shallow, clear, sediment-free, saline water.', hi: 'प्रवाल को गर्म (≥ ~20°C), उथला, स्वच्छ, अवसाद-रहित, लवणीय जल चाहिए।' },
        { en: 'Fringing → barrier → atoll (Darwin’s sequence).', hi: 'तटीय → अवरोधक → एटॉल (डार्विन का क्रम)।' },
        { en: 'Darwin (1842): subsidence theory; Murray (c. 1880): antecedent platform/stand-still; Daly (1910/1915): glacial control.', hi: 'डार्विन (1842): अवतलन सिद्धांत; मरे (लगभग 1880): पूर्ववर्ती चबूतरा/स्थिरता; डेली (1910/1915): हिमानी नियंत्रण।' },
        { en: 'W.M. Davis supported Darwin in “The Coral Reef Problem” (1928).', hi: 'डब्ल्यू.एम. डेविस ने "द कोरल रीफ़ प्रॉब्लम" (1928) में डार्विन का समर्थन किया।' },
        { en: 'Enewetak drilling (1952) found volcanic rock under thick reef — supports Darwin.', hi: 'एनेवेटक वेधन (1952) में मोटी भित्ति के नीचे ज्वालामुखी चट्टान — डार्विन का समर्थन।' },
        { en: 'Great Barrier Reef (Australia) — largest barrier reef.', hi: 'ग्रेट बैरियर रीफ़ (ऑस्ट्रेलिया) — सबसे बड़ी अवरोधक भित्ति।' },
        { en: 'Lakshadweep islands are atolls; Gulf of Mannar has fringing reefs.', hi: 'लक्षद्वीप के द्वीप एटॉल हैं; मन्नार की खाड़ी में तटीय भित्तियाँ।' }
      ],
      example: {
        en: 'India’s four main reef areas: Gulf of Mannar and Palk Bay (Tamil Nadu), Gulf of Kutch (Gujarat), Andaman & Nicobar Islands, and Lakshadweep (atolls). Mass bleaching events linked to marine heatwaves have hit Lakshadweep and the Gulf of Mannar in recent years.',
        hi: 'भारत के चार प्रमुख भित्ति क्षेत्र: मन्नार की खाड़ी व पाक खाड़ी (तमिलनाडु), कच्छ की खाड़ी (गुजरात), अंडमान व निकोबार द्वीप, और लक्षद्वीप (एटॉल)। हाल के वर्षों में समुद्री लू से जुड़े व्यापक विरंजन ने लक्षद्वीप और मन्नार की खाड़ी को प्रभावित किया है।'
      },
      table: {
        title: 'Theories of coral reef origin',
        head: ['Theory', 'Scholar', 'Key idea', 'Sea level / land'],
        rows: [
          ['Subsidence', 'Charles Darwin (1842)', 'Fringing → barrier → atoll as island sinks', 'Land subsides'],
          ['Antecedent platform (stand-still)', 'John Murray (c. 1880)', 'Reefs grow on platforms built up by deposition; lagoon by solution', 'No change'],
          ['Glacial control', 'R.A. Daly (1910/1915)', 'Platforms planed during glacial low sea level; corals grew as sea rose', 'Sea level falls then rises'],
          ['Support for subsidence', 'W.M. Davis (1928)', 'Embayed coasts behind barrier reefs', 'Land subsides']
        ]
      },
      trick: {
        en: '“Darwin = Down (island sinks), Daly = Deep freeze (glacial), Murray = Mound (platform stands still).” Reef types by distance from land: “F-B-A = Friend, Buddy, Absent” — Fringing touches the land, Barrier keeps a gap, Atoll has no land at all.',
        hi: '"डार्विन = डूबना (द्वीप धँसता), डेली = ठंड (हिमानी), मरे = मंच (चबूतरा स्थिर)।" स्थल से दूरी के अनुसार प्रकार: "त-अ-ए" — तटीय स्थल को छूती, अवरोधक दूरी रखती, एटॉल में स्थल ही नहीं।'
      },
      mindmap: {
        label: 'Coral Reefs',
        children: [
          { label: 'Conditions', children: [ { label: 'Warm ≥20°C' }, { label: 'Shallow, clear' }, { label: 'Saline, no mud' } ] },
          { label: 'Types', children: [ { label: 'Fringing' }, { label: 'Barrier' }, { label: 'Atoll' } ] },
          { label: 'Theories', children: [ { label: 'Darwin — subsidence' }, { label: 'Murray — platform' }, { label: 'Daly — glacial control' } ] },
          { label: 'Threats', children: [ { label: 'Bleaching' }, { label: 'Acidification' } ] }
        ]
      },
      asked: {
        en: 'Match theory with scholar (very common), chronology of theories, conditions for coral growth (NOT-type), examples of reef types, and which theory needs a change in sea level.',
        hi: 'सिद्धांत व विद्वान का सुमेलन (बहुत सामान्य), सिद्धांतों का कालक्रम, प्रवाल वृद्धि की दशाएँ ("सही नहीं" प्रकार), भित्ति प्रकारों के उदाहरण, और किस सिद्धांत में समुद्र-तल परिवर्तन आवश्यक है।'
      },
      answer: {
        en: '<p><b>Q: Discuss the conditions necessary for coral growth and critically examine the theories of origin of coral reefs.</b></p><p><b>Intro:</b> corals as polyps with zooxanthellae; reefs as biogenic landforms.</p><p><b>1. Conditions:</b> temperature, depth/light, salinity, clear water, currents; resulting distribution.</p><p><b>2. Types:</b> fringing, barrier, atoll — with examples (and India).</p><p><b>3. Darwin’s subsidence theory:</b> stages, evidence (Enewetak drilling, embayed coasts), Davis’s support; criticism (uniform lagoon depths, no subsidence in some areas).</p><p><b>4. Murray’s stand-still theory:</b> platform build-up, solution lagoons; criticism.</p><p><b>5. Daly’s glacial control theory:</b> Pleistocene sea-level change, planation; merits (uniform lagoon depth) and criticism (reefs older than Pleistocene).</p><p><b>Diagram:</b> three-stage sketch of Darwin’s theory (fringing → barrier → atoll) and a Daly sketch showing low and high sea levels.</p><p><b>Conclusion:</b> a combination is accepted — long-term subsidence (Darwin) with Pleistocene sea-level changes (Daly) shaping present reefs.</p>',
        hi: '<p><b>प्रश्न: प्रवाल वृद्धि के लिए आवश्यक दशाओं की विवेचना कीजिए तथा प्रवाल भित्तियों की उत्पत्ति के सिद्धांतों का आलोचनात्मक परीक्षण कीजिए।</b></p><p><b>भूमिका:</b> ज़ूज़ैंथेली युक्त पॉलिप के रूप में प्रवाल; जैवजनित स्थलरूप के रूप में भित्तियाँ।</p><p><b>1. दशाएँ:</b> तापमान, गहराई/प्रकाश, लवणता, स्वच्छ जल, धाराएँ; परिणामी वितरण।</p><p><b>2. प्रकार:</b> तटीय, अवरोधक, एटॉल — उदाहरणों सहित (भारत भी)।</p><p><b>3. डार्विन का अवतलन सिद्धांत:</b> अवस्थाएँ, प्रमाण (एनेवेटक वेधन, खाड़ीयुक्त तट), डेविस का समर्थन; आलोचना (समान लैगून गहराई, कुछ क्षेत्रों में अवतलन नहीं)।</p><p><b>4. मरे का स्थिरता सिद्धांत:</b> चबूतरे का निर्माण, विलयन लैगून; आलोचना।</p><p><b>5. डेली का हिमानी नियंत्रण सिद्धांत:</b> प्लीस्टोसीन समुद्र-तल परिवर्तन, समतलन; गुण (समान लैगून गहराई) व आलोचना (प्लीस्टोसीन से पुरानी भित्तियाँ)।</p><p><b>चित्र:</b> डार्विन सिद्धांत का तीन-चरण रेखाचित्र (तटीय → अवरोधक → एटॉल) और निम्न व उच्च समुद्र-तल दिखाता डेली का रेखाचित्र।</p><p><b>निष्कर्ष:</b> संयुक्त मत मान्य है — दीर्घकालिक अवतलन (डार्विन) और प्लीस्टोसीन समुद्र-तल परिवर्तन (डेली) ने वर्तमान भित्तियों को आकार दिया।</p>'
      }
    },
    {
      id: 'g3-t6',
      title: { en: 'Marine Deposits, Ocean Resources and the Law of the Sea (UNCLOS)', hi: 'समुद्री निक्षेप, महासागरीय संसाधन एवं समुद्री विधि (UNCLOS)' },
      concept: {
        en: '<p><b>Marine deposits</b> are the sediments on the ocean floor. The classic study is by <b>Murray and Renard (1891)</b>, from samples of the <b>Challenger expedition (1872–76)</b>.</p><ul><li><b>Terrigenous (land-derived)</b> deposits — gravel, sand, mud — on the continental shelf and slope. Muds: <b>blue mud</b> (most widespread, iron sulphide and organic matter), <b>red mud</b> (iron oxides, e.g. off Brazil and in the Yellow Sea), <b>green mud</b> (glauconite). Also volcanic deposits near volcanic islands.</li><li><b>Pelagic (deep-sea)</b> deposits: <b>oozes</b> (at least ~30% skeletal remains of tiny organisms) and <b>red clay</b>.<br>— <b>Calcareous oozes:</b> <b>Globigerina ooze</b> (most widespread ooze, esp. Atlantic) and Pteropod ooze (limited, shallower).<br>— <b>Siliceous oozes:</b> <b>Diatom ooze</b> (cold high latitudes, a belt around Antarctica and in the North Pacific) and <b>Radiolarian ooze</b> (deep tropical Pacific and Indian Ocean).<br>— <b>Red clay:</b> the most extensive deep-sea deposit, covering the deepest parts, especially in the Pacific; includes wind-blown and volcanic dust, cosmic spherules, shark teeth, whale ear bones and <b>manganese nodules</b>.</li><li>Calcium carbonate shells dissolve below the <b>carbonate compensation depth (CCD)</b> (~4000–5000 m), so calcareous oozes are absent at great depths, where siliceous oozes and red clay dominate.</li><li><b>Cosmic</b> deposits (meteoric dust) are found mixed in, mostly in red clay.</li></ul><p><b>Ocean resources:</b> <b>biotic</b> — fisheries (Peru anchovy, North Sea, India’s Kerala sardine/mackerel), seaweeds, pharmaceuticals; <b>mineral</b> — oil and gas (Bombay High, KG basin), placer sands (ilmenite, monazite — Kerala coast), salt, <b>polymetallic (manganese) nodules</b> (Mn, Ni, Cu, Co), polymetallic sulphides at ridges, cobalt crusts; <b>energy</b> — tidal (La Rance, France), wave, offshore wind, <b>OTEC</b> (uses ~20°C difference between warm surface and cold deep water). India was registered as the <b>first “Pioneer Investor” (1987)</b> and holds a deep-sea exploration area in the <b>Central Indian Ocean Basin</b>; its <b>Deep Ocean Mission</b> (2021) includes the manned submersible project <b>Samudrayaan</b> (Matsya-6000).</p><p><b>UNCLOS — UN Convention on the Law of the Sea:</b> conferences UNCLOS I (1958), II (1960), III (1973–82); the Convention was signed at <b>Montego Bay, Jamaica, in 1982</b> and came into force in <b>1994</b>. India ratified it in 1995. Zones measured from the <b>baseline</b> (low-water line):</p><ul><li><b>Internal waters</b> — landward of baseline, full sovereignty.</li><li><b>Territorial sea — up to 12 nautical miles</b>: sovereignty, but foreign ships have <b>innocent passage</b>.</li><li><b>Contiguous zone — up to 24 nm</b>: control of customs, fiscal, immigration and sanitary laws.</li><li><b>Exclusive Economic Zone (EEZ) — up to 200 nm</b>: sovereign rights over living and non-living resources and energy; other states keep freedom of navigation and overflight. India’s EEZ is about 2 million km².</li><li><b>Continental shelf</b> — natural prolongation of land, up to 200 nm, extendable to a maximum of 350 nm (claims examined by the CLCS).</li><li><b>High seas</b> — beyond national jurisdiction; the deep-seabed “<b>Area</b>” and its minerals are the “<b>common heritage of mankind</b>”, managed by the <b>International Seabed Authority (ISA), Kingston, Jamaica</b>. Disputes: <b>ITLOS</b>, Hamburg. (1 nautical mile = 1.852 km.)</li></ul>',
        hi: '<p><b>समुद्री निक्षेप</b> महासागरीय तल के अवसाद हैं। मानक अध्ययन <b>मरे एवं रेनार्ड (1891)</b> का है, जो <b>चैलेंजर अभियान (1872–76)</b> के नमूनों पर आधारित है।</p><ul><li><b>स्थलजात (Terrigenous)</b> निक्षेप — बजरी, बालू, पंक — महाद्वीपीय मग्नतट व ढाल पर। पंक: <b>नीला पंक</b> (सबसे व्यापक, आयरन सल्फ़ाइड व जैव पदार्थ), <b>लाल पंक</b> (आयरन ऑक्साइड, जैसे ब्राज़ील तट व पीत सागर), <b>हरा पंक</b> (ग्लॉकोनाइट)। ज्वालामुखी द्वीपों के पास ज्वालामुखीय निक्षेप भी।</li><li><b>वेलापवर्ती (Pelagic / गहरे सागरीय)</b> निक्षेप: <b>सिंधु पंक (Oozes)</b> (कम से कम ~30% सूक्ष्म जीवों के कंकाल अवशेष) और <b>लाल मृत्तिका (Red clay)</b>।<br>— <b>चूनेदार सिंधु पंक:</b> <b>ग्लोबिजेराइना ऊज़</b> (सबसे व्यापक ऊज़, विशेषकर अटलांटिक) और टेरोपोड ऊज़ (सीमित, कम गहराई)।<br>— <b>सिलिकामय सिंधु पंक:</b> <b>डायटम ऊज़</b> (ठंडे उच्च अक्षांश, अंटार्कटिका के चारों ओर पेटी व उत्तरी प्रशांत) और <b>रेडियोलेरियन ऊज़</b> (गहरा उष्णकटिबंधीय प्रशांत व हिंद महासागर)।<br>— <b>लाल मृत्तिका:</b> सबसे विस्तृत गहरा सागरीय निक्षेप, सबसे गहरे भागों में, विशेषकर प्रशांत में; इसमें पवन-वाहित व ज्वालामुखी धूल, अंतरिक्षीय कण, शार्क के दाँत, व्हेल की कर्ण-अस्थियाँ और <b>मैंगनीज़ पिंड</b> मिलते हैं।</li><li><b>कार्बोनेट क्षतिपूर्ति गहराई (CCD)</b> (~4000–5000 मीटर) के नीचे कैल्शियम कार्बोनेट के खोल घुल जाते हैं, इसलिए बहुत गहराई पर चूनेदार ऊज़ अनुपस्थित और सिलिकामय ऊज़ व लाल मृत्तिका प्रधान।</li><li><b>अंतरिक्षीय (Cosmic)</b> निक्षेप (उल्का धूल) मिश्रित रूप में, अधिकतर लाल मृत्तिका में।</li></ul><p><b>महासागरीय संसाधन:</b> <b>जैविक</b> — मत्स्य (पेरू एंकोवी, उत्तरी सागर, भारत की केरल सार्डिन/मैकेरल), समुद्री शैवाल, औषधियाँ; <b>खनिज</b> — तेल व गैस (बॉम्बे हाई, KG बेसिन), प्लेसर बालू (इल्मेनाइट, मोनाज़ाइट — केरल तट), नमक, <b>बहुधात्विक (मैंगनीज़) पिंड</b> (Mn, Ni, Cu, Co), कटकों पर बहुधात्विक सल्फ़ाइड, कोबाल्ट पपड़ी; <b>ऊर्जा</b> — ज्वारीय (ला रांस, फ़्रांस), तरंग, अपतटीय पवन, <b>OTEC</b> (गर्म सतही व ठंडे गहरे जल के ~20°C अंतर का उपयोग)। भारत <b>प्रथम "अग्रणी निवेशक" (Pioneer Investor, 1987)</b> के रूप में पंजीकृत हुआ और <b>मध्य हिंद महासागर बेसिन</b> में गहन-समुद्र अन्वेषण क्षेत्र रखता है; इसके <b>डीप ओशन मिशन</b> (2021) में मानवयुक्त पनडुब्बी परियोजना <b>समुद्रयान</b> (मत्स्य-6000) शामिल है।</p><p><b>UNCLOS — संयुक्त राष्ट्र समुद्री विधि अभिसमय:</b> सम्मेलन UNCLOS I (1958), II (1960), III (1973–82); अभिसमय पर <b>1982 में मोंटेगो बे, जमैका</b> में हस्ताक्षर हुए और <b>1994</b> में लागू हुआ। भारत ने 1995 में अनुसमर्थन किया। <b>आधार रेखा</b> (निम्न-जल रेखा) से मापे गए क्षेत्र:</p><ul><li><b>आंतरिक जल</b> — आधार रेखा के भीतर, पूर्ण संप्रभुता।</li><li><b>प्रादेशिक समुद्र — 12 समुद्री मील तक</b>: संप्रभुता, पर विदेशी जहाज़ों को <b>निर्दोष गमन (Innocent passage)</b> का अधिकार।</li><li><b>संलग्न क्षेत्र (Contiguous zone) — 24 समुद्री मील तक</b>: सीमा शुल्क, राजकोषीय, आप्रवासन व स्वच्छता कानूनों का नियंत्रण।</li><li><b>अनन्य आर्थिक क्षेत्र (EEZ) — 200 समुद्री मील तक</b>: जैव व अजैव संसाधनों तथा ऊर्जा पर संप्रभु अधिकार; अन्य देशों को नौपरिवहन व ऊपर से उड़ान की स्वतंत्रता। भारत का EEZ लगभग 20 लाख वर्ग किमी।</li><li><b>महाद्वीपीय मग्नतट</b> — स्थल का प्राकृतिक विस्तार, 200 समुद्री मील तक, अधिकतम 350 समुद्री मील तक बढ़ाया जा सकता है (दावों की जाँच CLCS करता है)।</li><li><b>खुला समुद्र (High seas)</b> — राष्ट्रीय अधिकार क्षेत्र से परे; गहन समुद्र तल "<b>क्षेत्र (Area)</b>" व उसके खनिज "<b>मानवता की साझी विरासत</b>" हैं, जिनका प्रबंधन <b>अंतर्राष्ट्रीय समुद्र तल प्राधिकरण (ISA), किंग्स्टन, जमैका</b> करता है। विवाद: <b>ITLOS</b>, हैम्बर्ग। (1 समुद्री मील = 1.852 किमी।)</li></ul>'
      },
      keyPoints: [
        { en: 'Marine deposits classified by Murray & Renard (1891) from Challenger expedition (1872–76) samples.', hi: 'मरे व रेनार्ड (1891) ने चैलेंजर अभियान (1872–76) के नमूनों से समुद्री निक्षेपों का वर्गीकरण किया।' },
        { en: 'Globigerina ooze = most widespread ooze (calcareous).', hi: 'ग्लोबिजेराइना ऊज़ = सबसे व्यापक ऊज़ (चूनेदार)।' },
        { en: 'Diatom ooze — cold high latitudes; radiolarian ooze — deep tropical waters (both siliceous).', hi: 'डायटम ऊज़ — ठंडे उच्च अक्षांश; रेडियोलेरियन ऊज़ — गहरे उष्णकटिबंधीय जल (दोनों सिलिकामय)।' },
        { en: 'Red clay = most extensive deep-sea deposit, deepest Pacific; contains manganese nodules.', hi: 'लाल मृत्तिका = सबसे विस्तृत गहरा सागरीय निक्षेप, गहनतम प्रशांत; मैंगनीज़ पिंड युक्त।' },
        { en: 'Below CCD calcareous shells dissolve.', hi: 'CCD के नीचे चूनेदार खोल घुल जाते हैं।' },
        { en: 'UNCLOS signed 1982 (Montego Bay), in force 1994; India ratified 1995.', hi: 'UNCLOS पर 1982 (मोंटेगो बे) में हस्ताक्षर, 1994 में लागू; भारत ने 1995 में अनुसमर्थन किया।' },
        { en: 'Territorial sea 12 nm, contiguous zone 24 nm, EEZ 200 nm, shelf up to 350 nm.', hi: 'प्रादेशिक समुद्र 12 समुद्री मील, संलग्न क्षेत्र 24, EEZ 200, मग्नतट 350 तक।' },
        { en: 'ISA — Kingston (Jamaica); ITLOS — Hamburg.', hi: 'ISA — किंग्स्टन (जमैका); ITLOS — हैम्बर्ग।' },
        { en: 'India: first Pioneer Investor (1987) for nodules in Central Indian Ocean Basin.', hi: 'भारत: मध्य हिंद महासागर बेसिन में पिंडों हेतु प्रथम अग्रणी निवेशक (1987)।' }
      ],
      example: {
        en: 'India’s long coastline (~7,500 km) and island territories give it a large EEZ of about 2 million km². Bombay High oil, Kerala’s monazite beach sands and the deep-sea nodule site in the Central Indian Ocean Basin are key Indian ocean resources.',
        hi: 'भारत की लंबी तटरेखा (~7,500 किमी) और द्वीपीय क्षेत्र इसे लगभग 20 लाख वर्ग किमी का बड़ा EEZ देते हैं। बॉम्बे हाई का तेल, केरल की मोनाज़ाइट तटीय बालू और मध्य हिंद महासागर बेसिन का गहन-समुद्र पिंड स्थल भारत के प्रमुख महासागरीय संसाधन हैं।'
      },
      table: {
        title: 'UNCLOS maritime zones',
        head: ['Zone', 'Limit from baseline', 'Rights of coastal state'],
        rows: [
          ['Internal waters', 'Landward of baseline', 'Full sovereignty'],
          ['Territorial sea', '12 nm', 'Sovereignty; innocent passage for others'],
          ['Contiguous zone', '24 nm', 'Customs, fiscal, immigration, sanitary control'],
          ['EEZ', '200 nm', 'Sovereign rights over resources'],
          ['Continental shelf', '200 nm, up to 350 nm', 'Seabed and subsoil resources'],
          ['High seas / Area', 'Beyond national limits', 'Common heritage of mankind (ISA)']
        ]
      },
      trick: {
        en: 'UNCLOS numbers “12–24–200–350”: “1 dozen eggs, 2 dozen eggs, 200 hens, 350 is the ceiling.” Oozes: “Globi = Global (most widespread), Diatom = Deep-cold (high latitudes), Radio = tropical Radio station (tropics), Red clay = Really deep.”',
        hi: 'UNCLOS संख्याएँ "12–24–200–350": "एक दर्जन, दो दर्जन, 200 मुर्गियाँ, 350 अधिकतम छत"। ऊज़: "ग्लोबि = ग्लोबल (सबसे व्यापक), डायटम = ठंडे ध्रुवीय, रेडियो = उष्ण कटिबंध का रेडियो स्टेशन, लाल मृत्तिका = सबसे गहरी।"'
      },
      mindmap: {
        label: 'Deposits, Resources & Law',
        children: [
          { label: 'Deposits', children: [ { label: 'Terrigenous muds' }, { label: 'Calcareous oozes' }, { label: 'Siliceous oozes' }, { label: 'Red clay' } ] },
          { label: 'Resources', children: [ { label: 'Fisheries' }, { label: 'Oil, placers, nodules' }, { label: 'Tidal, OTEC' } ] },
          { label: 'UNCLOS', children: [ { label: '12 / 24 / 200 nm' }, { label: 'ISA, ITLOS' }, { label: 'India EEZ' } ] }
        ]
      },
      asked: {
        en: 'Match ooze type with region/composition, red clay facts, CCD (assertion–reason), UNCLOS zone limits (contiguous zone 24 nm, EEZ 200 nm), ISA/ITLOS headquarters, India as pioneer investor.',
        hi: 'ऊज़ प्रकार व क्षेत्र/संघटन का सुमेलन, लाल मृत्तिका तथ्य, CCD (अभिकथन–कारण), UNCLOS क्षेत्र सीमाएँ (संलग्न क्षेत्र 24, EEZ 200 समुद्री मील), ISA/ITLOS मुख्यालय, भारत अग्रणी निवेशक के रूप में।'
      },
      answer: {
        en: '<p><b>Q: Classify marine deposits and describe their distribution on the ocean floor.</b> (Also usable for “ocean resources and the law of the sea”.)</p><p><b>Intro:</b> definition; Challenger expedition and Murray & Renard’s classification.</p><p><b>1. Bases of classification:</b> origin (terrigenous, biogenic, volcanic, cosmic, hydrogenous) and depth (littoral, shallow-water, deep-sea).</p><p><b>2. Terrigenous deposits:</b> gravel, sand, blue/red/green muds — where and why.</p><p><b>3. Pelagic oozes:</b> calcareous (Globigerina, Pteropod) and siliceous (Diatom, Radiolarian) — composition, depth, latitude, ocean.</p><p><b>4. Red clay and nodules:</b> origin, extent in the Pacific, CCD control.</p><p><b>5. Economic aspect:</b> manganese nodules, placers, oil; UNCLOS framework (EEZ, ISA) for their use; India’s pioneer area.</p><p><b>Map/diagram:</b> world map of deep-sea deposits; profile showing CCD and where each deposit dominates.</p><p><b>Conclusion:</b> marine deposits record ocean history and hold future mineral wealth, which UNCLOS seeks to manage fairly.</p>',
        hi: '<p><b>प्रश्न: समुद्री निक्षेपों का वर्गीकरण कीजिए तथा महासागरीय तल पर उनके वितरण का वर्णन कीजिए।</b> ("महासागरीय संसाधन एवं समुद्री विधि" पर भी उपयोगी।)</p><p><b>भूमिका:</b> परिभाषा; चैलेंजर अभियान और मरे व रेनार्ड का वर्गीकरण।</p><p><b>1. वर्गीकरण के आधार:</b> उत्पत्ति (स्थलजात, जैवजात, ज्वालामुखीय, अंतरिक्षीय, जलजात) और गहराई (तटीय, उथले जल, गहरे सागर)।</p><p><b>2. स्थलजात निक्षेप:</b> बजरी, बालू, नीला/लाल/हरा पंक — कहाँ और क्यों।</p><p><b>3. वेलापवर्ती ऊज़:</b> चूनेदार (ग्लोबिजेराइना, टेरोपोड) और सिलिकामय (डायटम, रेडियोलेरियन) — संघटन, गहराई, अक्षांश, महासागर।</p><p><b>4. लाल मृत्तिका व पिंड:</b> उत्पत्ति, प्रशांत में विस्तार, CCD का नियंत्रण।</p><p><b>5. आर्थिक पक्ष:</b> मैंगनीज़ पिंड, प्लेसर, तेल; उनके उपयोग हेतु UNCLOS ढाँचा (EEZ, ISA); भारत का अग्रणी क्षेत्र।</p><p><b>मानचित्र/चित्र:</b> गहरे सागरीय निक्षेपों का विश्व मानचित्र; CCD व प्रत्येक निक्षेप की प्रधानता दिखाती परिच्छेदिका।</p><p><b>निष्कर्ष:</b> समुद्री निक्षेप महासागर का इतिहास दर्ज करते हैं और भविष्य की खनिज संपदा रखते हैं, जिसका न्यायसंगत प्रबंधन UNCLOS करना चाहता है।</p>'
      }
    }
  ],
  descriptive: [
    {
      q: { en: 'Describe the relief of the floor of the Atlantic (or Pacific / Indian) Ocean with a suitable diagram.', hi: 'उपयुक्त चित्र सहित अटलांटिक (या प्रशांत / हिंद) महासागर के तल के उच्चावच का वर्णन कीजिए।' },
      outline: {
        en: '<ul><li>Intro: size, shape (S-shaped Atlantic), methods of study (echo-sounding).</li><li>Continental shelves: wide off NW Europe and NE America (Grand Banks, Dogger Bank), narrow off Africa.</li><li>Mid-Atlantic Ridge: S-shaped, central rift, islands on it (Iceland, Azores, Ascension, St Helena, Tristan da Cunha).</li><li>Basins on either side; abyssal plains.</li><li>Deeps/trenches: Puerto Rico, South Sandwich, Romanche.</li><li>Comparison with Pacific (trenches, Ring of Fire) and Indian (Carlsberg, Ninety East Ridge, Java Trench).</li><li>Diagram: east–west profile across the Atlantic; map of ridge and basins.</li><li>Conclusion: relief reflects sea-floor spreading.</li></ul>',
        hi: '<ul><li>भूमिका: आकार, रूप (S-आकार अटलांटिक), अध्ययन विधियाँ (प्रतिध्वनि-मापन)।</li><li>महाद्वीपीय मग्नतट: उत्तर-पश्चिम यूरोप व उत्तर-पूर्व अमेरिका के पास चौड़े (ग्रैंड बैंक्स, डॉगर बैंक), अफ्रीका के पास संकरे।</li><li>मध्य-अटलांटिक कटक: S-आकार, मध्य भ्रंश, उस पर द्वीप (आइसलैंड, अज़ोर्स, असेंशन, सेंट हेलेना, ट्रिस्टन दा कुन्हा)।</li><li>दोनों ओर के बेसिन; वितलीय मैदान।</li><li>गर्त/खाइयाँ: प्यूर्टो रिको, दक्षिण सैंडविच, रोमांश।</li><li>प्रशांत (खाइयाँ, अग्नि-वलय) और हिंद (कार्ल्सबर्ग, नाइंटी ईस्ट कटक, जावा खाई) से तुलना।</li><li>चित्र: अटलांटिक के आर-पार पूर्व–पश्चिम परिच्छेदिका; कटक व बेसिनों का मानचित्र।</li><li>निष्कर्ष: उच्चावच सागर-नितल प्रसरण को दर्शाता है।</li></ul>'
      }
    },
    {
      q: { en: 'Explain the horizontal and vertical distribution of temperature and salinity in the oceans.', hi: 'महासागरों में तापमान एवं लवणता के क्षैतिज व ऊर्ध्वाधर वितरण की व्याख्या कीजिए।' },
      outline: {
        en: '<ul><li>Intro: importance of temperature and salinity for density, life and circulation.</li><li>Temperature: controls; horizontal (latitude, NH vs SH, currents, upwelling); vertical three-layer structure, thermocline; polar vs tropical.</li><li>Salinity: definition, average 35‰, composition; controls (evaporation, precipitation, rivers, ice).</li><li>Horizontal salinity: subtropical maxima, equatorial dip, enclosed seas (Red, Mediterranean, Baltic), inland lakes.</li><li>Vertical salinity: halocline.</li><li>Diagrams: temperature–depth curve (low vs high latitude); salinity vs latitude graph.</li><li>Conclusion: together they drive thermohaline circulation.</li></ul>',
        hi: '<ul><li>भूमिका: घनत्व, जीवन व परिसंचरण हेतु तापमान व लवणता का महत्व।</li><li>तापमान: नियंत्रक; क्षैतिज (अक्षांश, उत्तरी बनाम दक्षिणी गोलार्ध, धाराएँ, उत्प्रवाह); ऊर्ध्वाधर त्रि-परत संरचना, थर्मोक्लाइन; ध्रुवीय बनाम उष्णकटिबंधीय।</li><li>लवणता: परिभाषा, औसत 35‰, संघटन; नियंत्रक (वाष्पीकरण, वर्षा, नदियाँ, बर्फ़)।</li><li>क्षैतिज लवणता: उपोष्ण अधिकतम, विषुवत पर कमी, घिरे सागर (लाल, भूमध्य, बाल्टिक), अंतर्देशीय झीलें।</li><li>ऊर्ध्वाधर लवणता: हैलोक्लाइन।</li><li>चित्र: तापमान–गहराई वक्र (निम्न बनाम उच्च अक्षांश); लवणता बनाम अक्षांश ग्राफ़।</li><li>निष्कर्ष: दोनों मिलकर तापलवणीय परिसंचरण चलाते हैं।</li></ul>'
      }
    },
    {
      q: { en: 'What are ocean currents? Discuss their causes and describe the currents of the Indian Ocean.', hi: 'महासागरीय धाराएँ क्या हैं? उनके कारणों की विवेचना कीजिए तथा हिंद महासागर की धाराओं का वर्णन कीजिए।' },
      outline: {
        en: '<ul><li>Intro: definition, warm vs cold, surface vs deep.</li><li>Causes: planetary winds, Coriolis/Ekman, insolation, density (temperature, salinity), gravity, coastline and bottom topography.</li><li>Indian Ocean peculiarity: closed in the north; monsoon reversal — SW monsoon drift (summer, clockwise) and NE monsoon drift (winter, anticlockwise); Somali current.</li><li>Southern Indian Ocean: South Equatorial, Mozambique, Agulhas (warm), West Wind Drift, West Australian (cold) — anticlockwise gyre.</li><li>Effects on Indian monsoon, fisheries and shipping.</li><li>Map: Indian Ocean currents in summer and winter.</li><li>Conclusion: the Indian Ocean is the only ocean with seasonally reversing currents.</li></ul>',
        hi: '<ul><li>भूमिका: परिभाषा, गर्म बनाम ठंडी, सतही बनाम गहरी।</li><li>कारण: ग्रहीय पवनें, कोरिऑलिस/एकमैन, सूर्यातप, घनत्व (तापमान, लवणता), गुरुत्व, तटरेखा व तल की स्थलाकृति।</li><li>हिंद महासागर की विशेषता: उत्तर में बंद; मानसूनी उत्क्रमण — दक्षिण-पश्चिम मानसून प्रवाह (ग्रीष्म, दक्षिणावर्त) और उत्तर-पूर्वी मानसून प्रवाह (शीत, वामावर्त); सोमाली धारा।</li><li>दक्षिणी हिंद महासागर: दक्षिणी विषुवतीय, मोज़ाम्बिक, अगुलहास (गर्म), पछुआ पवन प्रवाह, पश्चिमी ऑस्ट्रेलियाई (ठंडी) — वामावर्त गायर।</li><li>भारतीय मानसून, मत्स्य व नौपरिवहन पर प्रभाव।</li><li>मानचित्र: ग्रीष्म व शीत में हिंद महासागर की धाराएँ।</li><li>निष्कर्ष: हिंद महासागर एकमात्र महासागर है जिसकी धाराएँ मौसमी रूप से उलटती हैं।</li></ul>'
      }
    },
    {
      q: { en: 'Critically examine the theories of origin of coral reefs proposed by Darwin, Murray and Daly.', hi: 'डार्विन, मरे और डेली द्वारा प्रस्तावित प्रवाल भित्तियों की उत्पत्ति के सिद्धांतों का आलोचनात्मक परीक्षण कीजिए।' },
      outline: {
        en: '<ul><li>Intro: coral polyps, conditions, types of reefs.</li><li>Darwin’s subsidence theory (1842): stages, diagram, evidence (Enewetak), Davis’s support (1928); criticism.</li><li>Murray’s antecedent platform theory (c. 1880): platform building, solution lagoons; criticism (no proof of solution lagoons, platforms not always available).</li><li>Daly’s glacial control theory (1910/1915): low sea level, planation, upward growth; merits and criticism.</li><li>Comparison table.</li><li>Diagrams: Darwin’s three stages; Daly’s glacial and post-glacial sea levels.</li><li>Conclusion: subsidence plus glacio-eustatic change best explain reefs.</li></ul>',
        hi: '<ul><li>भूमिका: प्रवाल पॉलिप, दशाएँ, भित्तियों के प्रकार।</li><li>डार्विन का अवतलन सिद्धांत (1842): अवस्थाएँ, चित्र, प्रमाण (एनेवेटक), डेविस का समर्थन (1928); आलोचना।</li><li>मरे का पूर्ववर्ती चबूतरा सिद्धांत (लगभग 1880): चबूतरा निर्माण, विलयन लैगून; आलोचना (विलयन लैगून का प्रमाण नहीं, चबूतरे सदा उपलब्ध नहीं)।</li><li>डेली का हिमानी नियंत्रण सिद्धांत (1910/1915): निम्न समुद्र-तल, समतलन, ऊर्ध्व वृद्धि; गुण व आलोचना।</li><li>तुलना-सारणी।</li><li>चित्र: डार्विन के तीन चरण; डेली के हिमानी व हिमोत्तर समुद्र-तल।</li><li>निष्कर्ष: अवतलन व हिमनद-सुस्थैतिक परिवर्तन मिलकर भित्तियों की सर्वोत्तम व्याख्या करते हैं।</li></ul>'
      }
    },
    {
      q: { en: 'Discuss the major ocean resources and the provisions of UNCLOS regarding their use, with reference to India.', hi: 'भारत के संदर्भ में प्रमुख महासागरीय संसाधनों तथा उनके उपयोग के संबंध में UNCLOS के प्रावधानों की विवेचना कीजिए।' },
      outline: {
        en: '<ul><li>Intro: oceans cover ~71% of Earth; blue economy.</li><li>Biotic resources: fisheries, seaweed, marine biotech; India’s marine fisheries.</li><li>Mineral resources: offshore oil and gas (Bombay High, KG basin), placers (Kerala monazite), polymetallic nodules and sulphides; India’s pioneer area and Deep Ocean Mission.</li><li>Energy: tidal (Gulf of Khambhat/Kutch potential), wave, OTEC, offshore wind.</li><li>UNCLOS: history, zones (12/24/200/350 nm), rights in each, high seas and the Area, ISA, ITLOS; India’s EEZ (~2 million km²).</li><li>Issues: overfishing, pollution, disputes, sustainable use.</li><li>Map: India’s maritime zones and resource sites.</li><li>Conclusion: UNCLOS gives the legal framework for a sustainable blue economy.</li></ul>',
        hi: '<ul><li>भूमिका: महासागर पृथ्वी के ~71% भाग पर; नीली अर्थव्यवस्था।</li><li>जैविक संसाधन: मत्स्य, समुद्री शैवाल, समुद्री जैव-प्रौद्योगिकी; भारत का समुद्री मत्स्य।</li><li>खनिज संसाधन: अपतटीय तेल व गैस (बॉम्बे हाई, KG बेसिन), प्लेसर (केरल मोनाज़ाइट), बहुधात्विक पिंड व सल्फ़ाइड; भारत का अग्रणी क्षेत्र व डीप ओशन मिशन।</li><li>ऊर्जा: ज्वारीय (खंभात/कच्छ की खाड़ी में संभावना), तरंग, OTEC, अपतटीय पवन।</li><li>UNCLOS: इतिहास, क्षेत्र (12/24/200/350 समुद्री मील), प्रत्येक में अधिकार, खुला समुद्र व "क्षेत्र", ISA, ITLOS; भारत का EEZ (~20 लाख वर्ग किमी)।</li><li>समस्याएँ: अति-मत्स्यन, प्रदूषण, विवाद, सतत उपयोग।</li><li>मानचित्र: भारत के समुद्री क्षेत्र व संसाधन स्थल।</li><li>निष्कर्ष: UNCLOS सतत नीली अर्थव्यवस्था का विधिक ढाँचा देता है।</li></ul>'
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
      id: 'g3-q1', unit: 'g3', topic: 'g3-t1', kind: 'pyq',
      q: { en: 'The Challenger Deep, the deepest known point of the oceans, lies in the:', hi: 'महासागरों का सबसे गहरा ज्ञात बिंदु चैलेंजर गर्त किसमें स्थित है?' },
      options: [ { en: 'Puerto Rico Trench', hi: 'प्यूर्टो रिको खाई' }, { en: 'Java (Sunda) Trench', hi: 'जावा (सुंडा) खाई' }, { en: 'Mariana Trench', hi: 'मारियाना खाई' }, { en: 'Tonga Trench', hi: 'टोंगा खाई' } ],
      answer: 2,
      explain: { en: 'Challenger Deep (~11,000 m) is in the Mariana Trench, western Pacific. Puerto Rico Trench is the deepest in the Atlantic, Java Trench the deepest in the Indian Ocean, and Tonga is another deep Pacific trench but shallower than the Mariana.', hi: 'चैलेंजर गर्त (~11,000 मीटर) पश्चिमी प्रशांत की मारियाना खाई में है। प्यूर्टो रिको अटलांटिक की, जावा हिंद महासागर की सबसे गहरी खाई है, और टोंगा प्रशांत की एक अन्य गहरी खाई है पर मारियाना से कम गहरी।' }
    },
    {
      id: 'g3-q2', unit: 'g3', topic: 'g3-t1', kind: 'pyq',
      q: { en: 'Arrange the following ocean-floor features from the coast towards the deep ocean:<br>A. Abyssal plain<br>B. Continental slope<br>C. Continental shelf<br>D. Continental rise', hi: 'निम्नलिखित महासागरीय तल आकृतियों को तट से गहरे महासागर की ओर व्यवस्थित कीजिए:<br>A. वितलीय मैदान<br>B. महाद्वीपीय ढाल<br>C. महाद्वीपीय मग्नतट<br>D. महाद्वीपीय उभार' },
      options: [ 'C, D, B, A', 'C, B, D, A', 'B, C, D, A', 'C, B, A, D' ],
      answer: 1,
      explain: { en: 'Shelf (shallow, gentle) → slope (steeper) → rise (sediment apron at the foot of the slope) → abyssal plain (deep, flat). Option 1 puts the rise before the slope; option 4 puts the abyssal plain before the rise.', hi: 'मग्नतट (उथला, मंद) → ढाल (अधिक खड़ा) → उभार (ढाल के तल पर अवसाद आवरण) → वितलीय मैदान (गहरा, समतल)। विकल्प 1 उभार को ढाल से पहले रखता है; विकल्प 4 वितलीय मैदान को उभार से पहले।' }
    },
    {
      id: 'g3-q3', unit: 'g3', topic: 'g3-t1', kind: 'pyq',
      q: { en: 'Which one of the following statements about the continental shelf is NOT correct?', hi: 'महाद्वीपीय मग्नतट के बारे में निम्नलिखित में से कौन-सा कथन सही नहीं है?' },
      options: [ { en: 'It is the gently sloping submerged extension of the continent', hi: 'यह महाद्वीप का मंद ढाल वाला जलमग्न विस्तार है' }, { en: 'It is rich in fishing grounds and petroleum', hi: 'यह मत्स्य क्षेत्रों और पेट्रोलियम से समृद्ध है' }, { en: 'Its width varies greatly from coast to coast', hi: 'इसकी चौड़ाई तट-दर-तट बहुत भिन्न होती है' }, { en: 'It is the steepest part of the ocean-floor relief', hi: 'यह महासागरीय तल उच्चावच का सबसे खड़ा भाग है' } ],
      answer: 3,
      explain: { en: 'The shelf is the GENTLEST part (≤1°); the continental slope (2°–5°) is much steeper, and trench walls are steeper still. The other three statements are true.', hi: 'मग्नतट सबसे मंद भाग है (≤1°); महाद्वीपीय ढाल (2°–5°) कहीं अधिक खड़ा है, और खाइयों की दीवारें उससे भी खड़ी। बाकी तीनों कथन सही हैं।' }
    },
    {
      id: 'g3-q4', unit: 'g3', topic: 'g3-t1', kind: 'practice',
      q: { en: 'A flat-topped submarine mountain (seamount) is called a:', hi: 'सपाट शीर्ष वाला अंतःसमुद्री पर्वत (समुद्री टीला) कहलाता है:' },
      options: [ { en: 'Guyot', hi: 'गयोट' }, { en: 'Atoll', hi: 'एटॉल' }, { en: 'Abyssal hill', hi: 'वितलीय पहाड़ी' }, { en: 'Submarine canyon', hi: 'अंतःसमुद्री कैनियन' } ],
      answer: 0,
      explain: { en: 'A guyot is a seamount whose top was flattened by waves when it was near sea level and which later subsided. An atoll is a ring-shaped coral reef, an abyssal hill is a small hill on the deep floor, and a canyon is a valley cut into the continental slope.', hi: 'गयोट वह समुद्री टीला है जिसका शीर्ष समुद्र-तल के पास रहते समय लहरों से समतल हुआ और बाद में वह धँस गया। एटॉल वलयाकार प्रवाल भित्ति है, वितलीय पहाड़ी गहरे तल की छोटी पहाड़ी है, और कैनियन महाद्वीपीय ढाल में कटी घाटी है।' }
    },
    {
      id: 'g3-q5', unit: 'g3', topic: 'g3-t2', kind: 'pyq',
      q: { en: 'The average salinity of ocean water is about:', hi: 'महासागरीय जल की औसत लवणता लगभग है:' },
      options: [ '25‰', '30‰', '35‰', '40‰' ],
      answer: 2,
      explain: { en: 'Average salinity is ~35‰ (35 g of salt in 1000 g of sea water). 40‰ is typical of very saline seas like the northern Red Sea; values near 25–30‰ occur where rivers or melting ice dilute the sea.', hi: 'औसत लवणता ~35‰ (1000 ग्राम समुद्री जल में 35 ग्राम लवण) है। 40‰ उत्तरी लाल सागर जैसे अति-लवणीय सागरों में; 25–30‰ जैसे मान वहाँ जहाँ नदियाँ या पिघलती बर्फ़ समुद्र को पतला करती हैं।' }
    },
    {
      id: 'g3-q6', unit: 'g3', topic: 'g3-t2', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Water body) — A. Lake Van, B. Dead Sea, C. Great Salt Lake, D. Red Sea (northern part)<br>List-II (Approx. salinity ‰) — i. 238, ii. 220, iii. 41, iv. 330', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (जलाशय) — A. वान झील, B. मृत सागर, C. ग्रेट साल्ट लेक, D. लाल सागर (उत्तरी भाग)<br>सूची-II (लगभग लवणता ‰) — i. 238, ii. 220, iii. 41, iv. 330' },
      options: [ 'A-i, B-iv, C-ii, D-iii', 'A-iv, B-ii, C-i, D-iii', 'A-iv, B-i, C-iii, D-ii', 'A-iv, B-i, C-ii, D-iii' ],
      answer: 3,
      explain: { en: 'NCERT values: Lake Van 330‰, Dead Sea 238‰, Great Salt Lake 220‰; the northern Red Sea ~41‰. Option 1 swaps Van and Dead Sea; option 2 swaps Dead Sea and Great Salt Lake.', hi: 'NCERT मान: वान झील 330‰, मृत सागर 238‰, ग्रेट साल्ट लेक 220‰; उत्तरी लाल सागर ~41‰। विकल्प 1 वान व मृत सागर उलटता है; विकल्प 2 मृत सागर व ग्रेट साल्ट लेक।' }
    },
    {
      id: 'g3-q7', unit: 'g3', topic: 'g3-t2', kind: 'pyq',
      q: { en: 'Assertion (A): The Bay of Bengal has lower surface salinity than the Arabian Sea.<br>Reason (R): The Bay of Bengal receives a large inflow of fresh water from the Ganga, Brahmaputra and other rivers.', hi: 'अभिकथन (A): बंगाल की खाड़ी की सतही लवणता अरब सागर से कम है।<br>कारण (R): बंगाल की खाड़ी में गंगा, ब्रह्मपुत्र तथा अन्य नदियों से भारी मात्रा में मीठा जल आता है।' },
      options: AR,
      answer: 0,
      explain: { en: 'Both true and R explains A. Fresh river water dilutes the Bay. The Arabian Sea gets fewer big rivers and has higher evaporation (dry winds from Arabia), so it is saltier.', hi: 'दोनों सही और R, A की व्याख्या करता है। नदियों का मीठा जल खाड़ी को पतला करता है। अरब सागर में बड़ी नदियाँ कम और वाष्पीकरण अधिक (अरब की शुष्क पवनें), इसलिए वह अधिक लवणीय है।' }
    },
    {
      id: 'g3-q8', unit: 'g3', topic: 'g3-t2', kind: 'practice',
      q: { en: 'Which one of the following statements about ocean temperature is NOT correct?', hi: 'महासागरीय तापमान के बारे में निम्नलिखित में से कौन-सा कथन सही नहीं है?' },
      options: [ { en: 'The surface layer in low latitudes is warm and well mixed', hi: 'निम्न अक्षांशों में सतही परत गर्म और भली-भाँति मिश्रित होती है' }, { en: 'The thermocline is a layer in which temperature increases rapidly with depth', hi: 'थर्मोक्लाइन वह परत है जिसमें गहराई के साथ तापमान तेज़ी से बढ़ता है' }, { en: 'Deep water below the thermocline is very cold', hi: 'थर्मोक्लाइन के नीचे का गहरा जल बहुत ठंडा होता है' }, { en: 'Highest surface temperatures are found slightly north of the equator', hi: 'उच्चतम सतही तापमान विषुवत के थोड़ा उत्तर में मिलता है' } ],
      answer: 1,
      explain: { en: 'In the thermocline temperature DECREASES rapidly with depth — warm surface water above, cold deep water below. The other statements are correct.', hi: 'थर्मोक्लाइन में गहराई के साथ तापमान तेज़ी से घटता है — ऊपर गर्म सतही जल, नीचे ठंडा गहरा जल। बाकी कथन सही हैं।' }
    },
    {
      id: 'g3-q9', unit: 'g3', topic: 'g3-t2', kind: 'practice',
      q: { en: 'Which salt forms the largest share of the dissolved salts in sea water?', hi: 'समुद्री जल में घुले लवणों में सबसे बड़ा भाग किस लवण का है?' },
      options: [ { en: 'Sodium chloride', hi: 'सोडियम क्लोराइड' }, { en: 'Magnesium chloride', hi: 'मैग्नीशियम क्लोराइड' }, { en: 'Magnesium sulphate', hi: 'मैग्नीशियम सल्फ़ेट' }, { en: 'Calcium sulphate', hi: 'कैल्शियम सल्फ़ेट' } ],
      answer: 0,
      explain: { en: 'Sodium chloride is ~77.7% of all dissolved salts. Next come magnesium chloride (~10.9%), magnesium sulphate and calcium sulphate.', hi: 'सोडियम क्लोराइड सभी घुले लवणों का ~77.7% है। इसके बाद मैग्नीशियम क्लोराइड (~10.9%), मैग्नीशियम सल्फ़ेट और कैल्शियम सल्फ़ेट आते हैं।' }
    },
    {
      id: 'g3-q10', unit: 'g3', topic: 'g3-t3', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Current) — A. Kuroshio, B. Benguela, C. Agulhas, D. Labrador<br>List-II (Ocean) — i. Indian Ocean, ii. North Atlantic, iii. South Atlantic, iv. North Pacific', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (धारा) — A. क्यूरोशियो, B. बेंगुएला, C. अगुलहास, D. लैब्राडोर<br>सूची-II (महासागर) — i. हिंद महासागर, ii. उत्तरी अटलांटिक, iii. दक्षिणी अटलांटिक, iv. उत्तरी प्रशांत' },
      options: [ 'A-iv, B-iii, C-i, D-ii', 'A-iv, B-i, C-iii, D-ii', 'A-ii, B-iii, C-i, D-iv', 'A-iii, B-iv, C-i, D-ii' ],
      answer: 0,
      explain: { en: 'Kuroshio = warm current off Japan (N. Pacific); Benguela = cold current off Namibia (S. Atlantic); Agulhas = warm current off SE Africa (Indian Ocean); Labrador = cold current off Canada (N. Atlantic). Option 2 swaps Benguela and Agulhas — both near southern Africa but on opposite coasts.', hi: 'क्यूरोशियो = जापान के पास गर्म धारा (उ. प्रशांत); बेंगुएला = नामीबिया के पास ठंडी धारा (द. अटलांटिक); अगुलहास = दक्षिण-पूर्व अफ्रीका के पास गर्म धारा (हिंद महासागर); लैब्राडोर = कनाडा के पास ठंडी धारा (उ. अटलांटिक)। विकल्प 2 बेंगुएला व अगुलहास उलटता है — दोनों दक्षिणी अफ्रीका के पास पर विपरीत तटों पर।' }
    },
    {
      id: 'g3-q11', unit: 'g3', topic: 'g3-t3', kind: 'pyq',
      q: { en: 'Which one of the following is NOT a cold current?', hi: 'निम्नलिखित में से कौन-सी ठंडी धारा नहीं है?' },
      options: [ { en: 'Canary current', hi: 'कैनरी धारा' }, { en: 'California current', hi: 'कैलिफ़ोर्निया धारा' }, { en: 'Brazil current', hi: 'ब्राज़ील धारा' }, { en: 'Humboldt (Peru) current', hi: 'हम्बोल्ट (पेरू) धारा' } ],
      answer: 2,
      explain: { en: 'The Brazil current flows south along the EAST coast of South America — a warm current. Canary, California and Humboldt all flow towards the equator along WEST coasts and are cold.', hi: 'ब्राज़ील धारा दक्षिण अमेरिका के पूर्वी तट के साथ दक्षिण की ओर बहती है — गर्म धारा। कैनरी, कैलिफ़ोर्निया व हम्बोल्ट तीनों पश्चिमी तटों के साथ विषुवत की ओर बहती ठंडी धाराएँ हैं।' }
    },
    {
      id: 'g3-q12', unit: 'g3', topic: 'g3-t3', kind: 'practice',
      q: { en: 'Assertion (A): Many hot deserts lie along the western coasts of continents in the subtropics.<br>Reason (R): Warm ocean currents flow along the western coasts of continents in the subtropics.', hi: 'अभिकथन (A): उपोष्ण क्षेत्र में अनेक गर्म मरुस्थल महाद्वीपों के पश्चिमी तटों के साथ स्थित हैं।<br>कारण (R): उपोष्ण क्षेत्र में महाद्वीपों के पश्चिमी तटों के साथ गर्म महासागरीय धाराएँ बहती हैं।' },
      options: AR,
      answer: 2,
      explain: { en: 'A is true (Atacama, Namib, Sahara’s west coast, Baja California). R is false — COLD currents (Peru, Benguela, Canary, California) flow along these coasts; they cool the air from below, make it stable and prevent rain.', hi: 'A सही है (अटाकामा, नामिब, सहारा का पश्चिमी तट, बाजा कैलिफ़ोर्निया)। R गलत है — इन तटों पर ठंडी धाराएँ (पेरू, बेंगुएला, कैनरी, कैलिफ़ोर्निया) बहती हैं; ये वायु को नीचे से ठंडा कर स्थिर बनाती हैं और वर्षा नहीं होने देतीं।' }
    },
    {
      id: 'g3-q13', unit: 'g3', topic: 'g3-t3', kind: 'pyq',
      q: { en: 'The rich fishing ground of the Grand Banks near Newfoundland is formed by the meeting of:', hi: 'न्यूफ़ाउंडलैंड के पास ग्रैंड बैंक्स का समृद्ध मत्स्य क्षेत्र किनके मिलन से बना है?' },
      options: [ { en: 'Kuroshio and Oyashio currents', hi: 'क्यूरोशियो और ओयाशियो धाराएँ' }, { en: 'Gulf Stream and Labrador current', hi: 'गल्फ़ स्ट्रीम और लैब्राडोर धारा' }, { en: 'Canary and North Equatorial currents', hi: 'कैनरी और उत्तरी विषुवतीय धाराएँ' }, { en: 'Brazil and Falkland currents', hi: 'ब्राज़ील और फ़ॉकलैंड धाराएँ' } ],
      answer: 1,
      explain: { en: 'At the Grand Banks the warm Gulf Stream meets the cold Labrador current, encouraging plankton (and also dense fog). Kuroshio–Oyashio meet off Japan; Brazil–Falkland meet off Argentina; Canary and N. Equatorial are part of the same gyre, not a warm–cold meeting point.', hi: 'ग्रैंड बैंक्स पर गर्म गल्फ़ स्ट्रीम ठंडी लैब्राडोर धारा से मिलती है, जिससे प्लवक पनपते हैं (और घना कोहरा भी)। क्यूरोशियो–ओयाशियो जापान के पास मिलती हैं; ब्राज़ील–फ़ॉकलैंड अर्जेंटीना के पास; कैनरी व उ. विषुवतीय एक ही गायर के भाग हैं, गर्म–ठंडी मिलन-स्थल नहीं।' }
    },
    {
      id: 'g3-q14', unit: 'g3', topic: 'g3-t3', kind: 'practice',
      q: { en: 'The large circular current systems (gyres) of the Northern Hemisphere oceans move:', hi: 'उत्तरी गोलार्ध के महासागरों के बड़े वृत्ताकार धारा तंत्र (गायर) किस दिशा में चलते हैं?' },
      options: [ { en: 'Clockwise', hi: 'घड़ी की दिशा में (दक्षिणावर्त)' }, { en: 'Anticlockwise', hi: 'घड़ी की विपरीत दिशा में (वामावर्त)' }, { en: 'Only from east to west', hi: 'केवल पूर्व से पश्चिम' }, { en: 'In a direction that reverses every six months', hi: 'हर छह महीने में उलटने वाली दिशा में' } ],
      answer: 0,
      explain: { en: 'Because the Coriolis force deflects water to the right in the NH, gyres turn clockwise there and anticlockwise in the SH. Seasonal reversal happens only in the north Indian Ocean (monsoon), not in the general gyre pattern.', hi: 'उत्तरी गोलार्ध में कोरिऑलिस बल जल को दाईं ओर मोड़ता है, इसलिए वहाँ गायर दक्षिणावर्त और दक्षिणी गोलार्ध में वामावर्त घूमते हैं। मौसमी उत्क्रमण केवल उत्तरी हिंद महासागर (मानसून) में होता है, सामान्य गायर प्रतिरूप में नहीं।' }
    },
    {
      id: 'g3-q15', unit: 'g3', topic: 'g3-t4', kind: 'pyq',
      q: { en: 'Spring tides occur on:', hi: 'दीर्घ ज्वार (Spring tides) कब आते हैं?' },
      options: [ { en: 'New moon and full moon days', hi: 'अमावस्या और पूर्णिमा को' }, { en: 'First and last quarter of the moon', hi: 'चंद्रमा की शुक्ल व कृष्ण अष्टमी को' }, { en: 'Only when the Moon is at perigee', hi: 'केवल जब चंद्रमा उपभू पर हो' }, { en: 'Only when the Earth is at aphelion', hi: 'केवल जब पृथ्वी अपसौर पर हो' } ],
      answer: 0,
      explain: { en: 'At new and full moon the Sun, Moon and Earth are in a line (syzygy), so their pulls add up — spring tides. At the quarters they are at right angles — neap tides. Perigee makes tides a bit higher but is not what defines spring tides; aphelion is unrelated.', hi: 'अमावस्या व पूर्णिमा को सूर्य, चंद्रमा व पृथ्वी एक सीध में (युति-वियुति) होते हैं, इसलिए आकर्षण जुड़ जाता है — दीर्घ ज्वार। अष्टमी को वे समकोण पर होते हैं — लघु ज्वार। उपभू ज्वार को थोड़ा ऊँचा करता है पर दीर्घ ज्वार की परिभाषा नहीं; अपसौर असंबंधित है।' }
    },
    {
      id: 'g3-q16', unit: 'g3', topic: 'g3-t4', kind: 'pyq',
      q: { en: 'Arrange the following theories of tides in chronological order:<br>A. Progressive wave theory (Whewell)<br>B. Equilibrium theory (Newton)<br>C. Stationary wave theory (Harris)<br>D. Dynamic theory (Laplace)', hi: 'ज्वार के निम्नलिखित सिद्धांतों को कालक्रम में व्यवस्थित कीजिए:<br>A. प्रगामी तरंग सिद्धांत (व्हेवेल)<br>B. संतुलन सिद्धांत (न्यूटन)<br>C. स्थैतिक तरंग सिद्धांत (हैरिस)<br>D. गतिक सिद्धांत (लाप्लास)' },
      options: [ 'B, A, D, C', 'D, B, A, C', 'B, D, C, A', 'B, D, A, C' ],
      answer: 3,
      explain: { en: 'Newton (1687) → Laplace (1775) → Whewell (1833) → Harris (early 20th century). Option 1 puts Whewell before Laplace; option 3 puts Harris before Whewell.', hi: 'न्यूटन (1687) → लाप्लास (1775) → व्हेवेल (1833) → हैरिस (20वीं शताब्दी का आरंभ)। विकल्प 1 व्हेवेल को लाप्लास से पहले रखता है; विकल्प 3 हैरिस को व्हेवेल से पहले।' }
    },
    {
      id: 'g3-q17', unit: 'g3', topic: 'g3-t4', kind: 'practice',
      q: { en: 'Assertion (A): Neap tides are higher than normal high tides.<br>Reason (R): Neap tides occur when the Sun and the Moon are at right angles to each other with respect to the Earth.', hi: 'अभिकथन (A): लघु ज्वार सामान्य उच्च ज्वार से अधिक ऊँचे होते हैं।<br>कारण (R): लघु ज्वार तब आते हैं जब पृथ्वी के सापेक्ष सूर्य और चंद्रमा एक-दूसरे से समकोण पर होते हैं।' },
      options: AR,
      answer: 3,
      explain: { en: 'R is true — neap tides occur at quadrature. But because the Sun’s pull partly cancels the Moon’s, neap high tides are LOWER than normal, so A is false.', hi: 'R सही है — लघु ज्वार समकोणिक स्थिति में आते हैं। पर सूर्य का आकर्षण चंद्रमा के आकर्षण को आंशिक रूप से काटता है, इसलिए लघु ज्वार सामान्य से नीचे होते हैं — अतः A गलत है।' }
    },
    {
      id: 'g3-q18', unit: 'g3', topic: 'g3-t4', kind: 'practice',
      q: { en: 'Which one of the following statements about tsunamis is NOT correct?', hi: 'सुनामी के बारे में निम्नलिखित में से कौन-सा कथन सही नहीं है?' },
      options: [ { en: 'They are mainly generated by submarine earthquakes', hi: 'ये मुख्यतः समुद्र के नीचे भूकंपों से उत्पन्न होती हैं' }, { en: 'They have very long wavelengths', hi: 'इनका तरंगदैर्ध्य बहुत लंबा होता है' }, { en: 'They travel very fast in the deep ocean', hi: 'ये गहरे महासागर में बहुत तेज़ चलती हैं' }, { en: 'They have great height in the open ocean', hi: 'खुले महासागर में इनकी ऊँचाई बहुत अधिक होती है' } ],
      answer: 3,
      explain: { en: 'In the open ocean a tsunami is often less than a metre high and ships may not notice it; it grows tall only when it slows down in shallow coastal water. The other statements are true.', hi: 'खुले महासागर में सुनामी प्रायः एक मीटर से भी कम ऊँची होती है और जहाज़ों को पता भी नहीं चलता; उथले तटीय जल में धीमी होने पर ही यह ऊँची उठती है। बाकी कथन सही हैं।' }
    },
    {
      id: 'g3-q19', unit: 'g3', topic: 'g3-t4', kind: 'practice',
      q: { en: 'The time interval between two successive high tides at a place is about:', hi: 'किसी स्थान पर दो क्रमिक उच्च ज्वारों के बीच समय अंतराल लगभग होता है:' },
      options: [ { en: '12 hours', hi: '12 घंटे' }, { en: '12 hours 25 minutes', hi: '12 घंटे 25 मिनट' }, { en: '24 hours', hi: '24 घंटे' }, { en: '6 hours 13 minutes', hi: '6 घंटे 13 मिनट' } ],
      answer: 1,
      explain: { en: 'A lunar day is ~24 h 50 min, with two high tides in it, so they are ~12 h 25 min apart. About 6 h 13 min is the gap between a high tide and the next low tide; exactly 12 or 24 hours would ignore the Moon’s movement.', hi: 'चंद्र दिवस ~24 घंटे 50 मिनट का है जिसमें दो उच्च ज्वार आते हैं, अतः अंतराल ~12 घंटे 25 मिनट। लगभग 6 घंटे 13 मिनट उच्च ज्वार और अगले भाटे के बीच का अंतर है; ठीक 12 या 24 घंटे चंद्रमा की गति की उपेक्षा करते हैं।' }
    },
    {
      id: 'g3-q20', unit: 'g3', topic: 'g3-t5', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Scholar) — A. Charles Darwin, B. R.A. Daly, C. John Murray, D. W.M. Davis<br>List-II (Contribution on coral reefs) — i. Glacial control theory, ii. Subsidence theory, iii. Antecedent platform (stand-still) theory, iv. “The Coral Reef Problem” supporting subsidence', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (विद्वान) — A. चार्ल्स डार्विन, B. आर.ए. डेली, C. जॉन मरे, D. डब्ल्यू.एम. डेविस<br>सूची-II (प्रवाल भित्ति पर योगदान) — i. हिमानी नियंत्रण सिद्धांत, ii. अवतलन सिद्धांत, iii. पूर्ववर्ती चबूतरा (स्थिरता) सिद्धांत, iv. अवतलन के समर्थन में "द कोरल रीफ़ प्रॉब्लम"' },
      options: [ 'A-ii, B-iii, C-i, D-iv', 'A-i, B-ii, C-iii, D-iv', 'A-ii, B-i, C-iii, D-iv', 'A-iv, B-i, C-iii, D-ii' ],
      answer: 2,
      explain: { en: 'Darwin = subsidence (1842); Daly = glacial control (1910/1915); Murray = antecedent platform/stand-still (c. 1880); Davis = “The Coral Reef Problem” (1928) supporting Darwin. Option 1 swaps Daly and Murray — the most common confusion.', hi: 'डार्विन = अवतलन (1842); डेली = हिमानी नियंत्रण (1910/1915); मरे = पूर्ववर्ती चबूतरा/स्थिरता (लगभग 1880); डेविस = डार्विन के समर्थन में "द कोरल रीफ़ प्रॉब्लम" (1928)। विकल्प 1 डेली व मरे को उलटता है — सबसे आम भ्रम।' }
    },
    {
      id: 'g3-q21', unit: 'g3', topic: 'g3-t5', kind: 'pyq',
      q: { en: 'Arrange the following explanations of coral reef formation in chronological order:<br>A. Daly’s glacial control theory<br>B. Darwin’s subsidence theory<br>C. Murray’s antecedent platform theory<br>D. Davis’s “The Coral Reef Problem”', hi: 'प्रवाल भित्ति निर्माण की निम्नलिखित व्याख्याओं को कालक्रम में व्यवस्थित कीजिए:<br>A. डेली का हिमानी नियंत्रण सिद्धांत<br>B. डार्विन का अवतलन सिद्धांत<br>C. मरे का पूर्ववर्ती चबूतरा सिद्धांत<br>D. डेविस की "द कोरल रीफ़ प्रॉब्लम"' },
      options: [ 'B, C, A, D', 'C, B, A, D', 'B, A, C, D', 'B, C, D, A' ],
      answer: 0,
      explain: { en: 'Darwin (1842) → Murray (c. 1880) → Daly (1910/1915) → Davis (1928). Option 2 puts Murray before Darwin; option 4 puts Davis before Daly.', hi: 'डार्विन (1842) → मरे (लगभग 1880) → डेली (1910/1915) → डेविस (1928)। विकल्प 2 मरे को डार्विन से पहले रखता है; विकल्प 4 डेविस को डेली से पहले।' }
    },
    {
      id: 'g3-q22', unit: 'g3', topic: 'g3-t5', kind: 'practice',
      q: { en: 'Which one of the following is NOT a favourable condition for the growth of coral reefs?', hi: 'निम्नलिखित में से कौन-सी प्रवाल भित्तियों की वृद्धि के लिए अनुकूल दशा नहीं है?' },
      options: [ { en: 'Water temperature above about 20°C', hi: 'लगभग 20°C से अधिक जल तापमान' }, { en: 'Shallow depth within the sunlit zone', hi: 'सूर्य-प्रकाशित क्षेत्र के भीतर उथली गहराई' }, { en: 'Muddy water with heavy sediment from rivers', hi: 'नदियों के भारी अवसाद वाला गादयुक्त जल' }, { en: 'Normal sea-water salinity', hi: 'सामान्य समुद्री जल लवणता' } ],
      answer: 2,
      explain: { en: 'Sediment clouds the water and smothers polyps, blocking sunlight for their algae — so reefs are absent at the mouths of muddy rivers like the Ganga. Warm, shallow, saline water is exactly what corals need.', hi: 'अवसाद जल को धुँधला कर पॉलिपों को ढक देता है और उनके शैवाल तक प्रकाश नहीं पहुँचता — इसलिए गंगा जैसी गादयुक्त नदियों के मुहानों पर भित्तियाँ नहीं होतीं। गर्म, उथला, लवणीय जल ही प्रवाल की आवश्यकता है।' }
    },
    {
      id: 'g3-q23', unit: 'g3', topic: 'g3-t6', kind: 'pyq',
      q: { en: 'Match List-I with List-II:<br>List-I (Deposit) — A. Globigerina ooze, B. Diatom ooze, C. Radiolarian ooze, D. Red clay<br>List-II (Feature) — i. Most extensive deep-sea deposit, deepest Pacific, ii. Calcareous; most widespread ooze, iii. Siliceous; cold high latitudes, iv. Siliceous; deep tropical Pacific and Indian Ocean', hi: 'सूची-I को सूची-II से सुमेलित कीजिए:<br>सूची-I (निक्षेप) — A. ग्लोबिजेराइना ऊज़, B. डायटम ऊज़, C. रेडियोलेरियन ऊज़, D. लाल मृत्तिका<br>सूची-II (विशेषता) — i. सबसे विस्तृत गहरा सागरीय निक्षेप, गहनतम प्रशांत, ii. चूनेदार; सबसे व्यापक ऊज़, iii. सिलिकामय; ठंडे उच्च अक्षांश, iv. सिलिकामय; गहरा उष्णकटिबंधीय प्रशांत व हिंद महासागर' },
      options: [ 'A-ii, B-iv, C-iii, D-i', 'A-i, B-iii, C-iv, D-ii', 'A-iii, B-ii, C-iv, D-i', 'A-ii, B-iii, C-iv, D-i' ],
      answer: 3,
      explain: { en: 'Globigerina = calcareous, most widespread ooze; diatom = siliceous, cold high latitudes (Southern Ocean belt); radiolarian = siliceous, deep tropical waters; red clay = most extensive deep-sea deposit in the deepest Pacific. Option 1 swaps the two siliceous oozes.', hi: 'ग्लोबिजेराइना = चूनेदार, सबसे व्यापक ऊज़; डायटम = सिलिकामय, ठंडे उच्च अक्षांश (दक्षिणी महासागर पेटी); रेडियोलेरियन = सिलिकामय, गहरे उष्णकटिबंधीय जल; लाल मृत्तिका = गहनतम प्रशांत में सबसे विस्तृत गहरा सागरीय निक्षेप। विकल्प 1 दोनों सिलिकामय ऊज़ उलटता है।' }
    },
    {
      id: 'g3-q24', unit: 'g3', topic: 'g3-t6', kind: 'pyq',
      q: { en: 'Under UNCLOS (1982), the contiguous zone of a coastal state extends up to how many nautical miles from the baseline?', hi: 'UNCLOS (1982) के अंतर्गत किसी तटीय राज्य का संलग्न क्षेत्र आधार रेखा से कितने समुद्री मील तक फैला होता है?' },
      options: [ '12', '24', '200', '350' ],
      answer: 1,
      explain: { en: 'Contiguous zone = up to 24 nm (customs, fiscal, immigration, sanitary control). 12 nm is the territorial sea, 200 nm the EEZ, and 350 nm the maximum outer limit of an extended continental shelf.', hi: 'संलग्न क्षेत्र = 24 समुद्री मील तक (सीमा शुल्क, राजकोषीय, आप्रवासन, स्वच्छता नियंत्रण)। 12 समुद्री मील प्रादेशिक समुद्र, 200 EEZ, और 350 विस्तारित महाद्वीपीय मग्नतट की अधिकतम बाहरी सीमा है।' }
    },
    {
      id: 'g3-q25', unit: 'g3', topic: 'g3-t6', kind: 'practice',
      q: { en: 'Assertion (A): Calcareous oozes are absent from the deepest parts of the ocean floor.<br>Reason (R): Red clay is the most extensive deep-sea deposit in the Pacific Ocean.', hi: 'अभिकथन (A): महासागरीय तल के सबसे गहरे भागों में चूनेदार ऊज़ अनुपस्थित होते हैं।<br>कारण (R): लाल मृत्तिका प्रशांत महासागर का सबसे विस्तृत गहरा सागरीय निक्षेप है।' },
      options: AR,
      answer: 1,
      explain: { en: 'Both statements are true, but R does not explain A. Calcareous oozes are missing at great depth because calcium carbonate shells DISSOLVE below the carbonate compensation depth (CCD) — that is the real reason. Red clay being widespread is a separate fact.', hi: 'दोनों कथन सही हैं, पर R, A की व्याख्या नहीं करता। अधिक गहराई पर चूनेदार ऊज़ इसलिए नहीं मिलते क्योंकि कार्बोनेट क्षतिपूर्ति गहराई (CCD) के नीचे कैल्शियम कार्बोनेट के खोल घुल जाते हैं — यही वास्तविक कारण है। लाल मृत्तिका का व्यापक होना अलग तथ्य है।' }
    }
  );
})();
