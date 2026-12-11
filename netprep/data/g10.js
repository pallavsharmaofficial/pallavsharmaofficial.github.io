window.NETDATA = window.NETDATA || { units: [], questions: [] };

/* ===== Unit X : Geography of India ===== */
window.NETDATA.units.push({
  id: 'g10',
  paper: 2,
  code: 'Unit X',
  title: { en: `Geography of India`, hi: `भारत का भूगोल` },
  tier: 1,
  weight: { en: `~10–12 questions`, hi: `~10–12 प्रश्न` },
  hours: 10,
  overview: {
    en: `Physical and human geography of India: physiography, drainage, monsoon and climatic regions, soils and vegetation, minerals and energy, agriculture and agro-climatic regions, industries, population (Census 2011), transport and regional planning. NTA loves matching: river–origin, pass–state, mineral–mine–state, crop–leading state, port–feature, soil–character, plus Census 2011 numbers and the 15 agro-climatic regions.`,
    hi: `भारत का भौतिक और मानव भूगोल: भू-आकृति, अपवाह, मानसून और जलवायु प्रदेश, मृदा और वनस्पति, खनिज और ऊर्जा, कृषि और कृषि-जलवायु प्रदेश, उद्योग, जनसंख्या (जनगणना 2011), परिवहन और प्रादेशिक नियोजन। NTA को मिलान बहुत पसंद है: नदी–उद्गम, दर्रा–राज्य, खनिज–खदान–राज्य, फ़सल–अग्रणी राज्य, पत्तन–विशेषता, मृदा–गुण, साथ ही जनगणना 2011 के आँकड़े और 15 कृषि-जलवायु प्रदेश।`
  },
  sources: [
    'D.R. Khullar — India: A Comprehensive Geography',
    'Majid Husain — Geography of India',
    'R.L. Singh (ed.) — India: A Regional Geography',
    'NCERT Class XI — India: Physical Environment',
    'NCERT Class XII — India: People and Economy',
    'Census of India 2011 — Primary Census Abstract'
  ],
  topics: [
  /* ---------- t1 ---------- */
  {
    id: 'g10-t1',
    title: { en: `Physiographic Divisions, Passes and Peaks`, hi: `भू-आकृतिक विभाग, दर्रे एवं शिखर` },
    concept: {
      en: `<p>India has <b>six physiographic divisions</b> (NCERT): (1) Northern and North-eastern Mountains, (2) Northern Plains, (3) Peninsular Plateau, (4) Indian Desert, (5) Coastal Plains, (6) Islands.</p>
<p><b>1. Himalaya</b> — young fold mountains formed by the collision of the Indian and Eurasian plates. Parallel ranges from north to south: <b>Trans-Himalaya</b> (Karakoram, Ladakh, Zaskar), <b>Greater Himalaya / Himadri</b> (highest peaks, average ~6,000 m), <b>Lesser Himalaya / Himachal</b> (Pir Panjal, Dhauladhar, Mahabharat; hill stations; longitudinal valleys like Kashmir, Kangra, Kullu), <b>Shiwaliks / Outer Himalaya</b> (youngest; flat valleys called <b>duns</b> — Dehradun). Regional division by rivers (Sir S. Burrard): <b>Punjab Himalaya</b> (Indus–Sutlej), <b>Kumaon Himalaya</b> (Sutlej–Kali), <b>Nepal Himalaya</b> (Kali–Tista), <b>Assam Himalaya</b> (Tista–Dihang). Purvanchal hills: Patkai, Naga, Mizo (Lushai), Garo–Khasi–Jaintia (Meghalaya plateau, part of the Peninsula).</p>
<p><b>2. Northern Plains</b> — alluvial plains of the Indus, Ganga and Brahmaputra. From the foothills: <b>bhabar</b> (porous pebble belt where streams disappear), <b>terai</b> (marshy, streams re-emerge), <b>bhangar</b> (older alluvium with kankar), <b>khadar</b> (newer flood-plain alluvium, renewed yearly).</p>
<p><b>3. Peninsular Plateau</b> — oldest landmass (Gondwana). Aravalli (among the oldest fold mountains; highest point <b>Guru Shikhar</b>, Mount Abu), Vindhya and Satpura (Narmada flows in a rift between them), Western Ghats / Sahyadri (continuous, higher; <b>Anamudi, 2,695 m</b>, highest peak of Peninsular India in the Anaimalai hills; Doddabetta in the Nilgiris), Eastern Ghats (discontinuous, cut by rivers), Deccan Trap (basalt — black soil), Chotanagpur plateau (minerals), Meghalaya plateau.</p>
<p><b>4. Thar Desert</b>, <b>5. Coastal plains</b> (western — narrow, Konkan, Kanara, Malabar with lagoons/kayals; eastern — wide, deltas of Mahanadi, Godavari, Krishna, Kaveri; Coromandel coast), <b>6. Islands</b> — Andaman & Nicobar (extension of Arakan Yoma; <b>Barren Island</b> — India's only active volcano) and Lakshadweep (coral).</p>
<p><b>Important passes</b>: Zoji La (Srinagar–Leh), Banihal (Jammu–Srinagar; Jawahar tunnel), Khardung La (Leh–Nubra), Rohtang (Kullu–Lahaul), Bara Lacha La (Manali–Leh road), Shipki La (Himachal–Tibet; Sutlej enters India), Lipulekh (Uttarakhand — Kailash Mansarovar route), Nathu La and Jelep La (Sikkim–Tibet), Bomdi La (Arunachal). Peninsular ghats: Thal ghat (Mumbai–Nashik), Bhor ghat (Mumbai–Pune), Pal ghat / Palakkad gap (Kerala–Tamil Nadu).</p>`,
      hi: `<p>भारत में <b>छह भू-आकृतिक विभाग</b> हैं (NCERT): (1) उत्तरी और उत्तर-पूर्वी पर्वत, (2) उत्तरी मैदान, (3) प्रायद्वीपीय पठार, (4) भारतीय मरुस्थल, (5) तटीय मैदान, (6) द्वीप।</p>
<p><b>1. हिमालय</b> — भारतीय और यूरेशियाई प्लेटों के टकराव से बने नवीन वलित पर्वत। उत्तर से दक्षिण समानांतर श्रेणियाँ: <b>ट्रांस-हिमालय</b> (काराकोरम, लद्दाख, ज़ास्कर), <b>महान हिमालय / हिमाद्रि</b> (सर्वोच्च शिखर, औसत ~6,000 मी), <b>लघु हिमालय / हिमाचल</b> (पीर पंजाल, धौलाधर, महाभारत; पर्वतीय नगर; कश्मीर, कांगड़ा, कुल्लू जैसी अनुदैर्ध्य घाटियाँ), <b>शिवालिक / बाह्य हिमालय</b> (सबसे नवीन; समतल घाटियाँ जिन्हें <b>दून</b> कहते हैं — देहरादून)। नदियों के आधार पर प्रादेशिक विभाजन (सर एस. बुरार्ड): <b>पंजाब हिमालय</b> (सिंधु–सतलुज), <b>कुमाऊँ हिमालय</b> (सतलुज–काली), <b>नेपाल हिमालय</b> (काली–तीस्ता), <b>असम हिमालय</b> (तीस्ता–दिहांग)। पूर्वांचल पहाड़ियाँ: पटकाई, नागा, मिज़ो (लुशाई), गारो–खासी–जयंतिया (मेघालय पठार, प्रायद्वीप का भाग)।</p>
<p><b>2. उत्तरी मैदान</b> — सिंधु, गंगा और ब्रह्मपुत्र के जलोढ़ मैदान। तलहटी से: <b>भाबर</b> (कंकड़-पत्थर की सरंध्र पट्टी जहाँ धाराएँ लुप्त हो जाती हैं), <b>तराई</b> (दलदली, धाराएँ फिर निकल आती हैं), <b>बांगर</b> (कंकड़ युक्त पुराना जलोढ़), <b>खादर</b> (नया बाढ़-मैदान जलोढ़, हर वर्ष नवीनीकृत)।</p>
<p><b>3. प्रायद्वीपीय पठार</b> — सबसे प्राचीन भूखंड (गोंडवाना)। अरावली (सबसे प्राचीन वलित पर्वतों में; सर्वोच्च बिंदु <b>गुरु शिखर</b>, माउंट आबू), विंध्य और सतपुड़ा (इनके बीच भ्रंश घाटी में नर्मदा बहती है), पश्चिमी घाट / सह्याद्रि (निरंतर, ऊँचे; <b>अनामुडी, 2,695 मी</b>, अन्नामलाई पहाड़ियों में प्रायद्वीपीय भारत का सर्वोच्च शिखर; नीलगिरि में दोदाबेट्टा), पूर्वी घाट (असतत, नदियों द्वारा कटे), दक्कन ट्रैप (बेसाल्ट — काली मृदा), छोटानागपुर पठार (खनिज), मेघालय पठार।</p>
<p><b>4. थार मरुस्थल</b>, <b>5. तटीय मैदान</b> (पश्चिमी — संकरे, कोंकण, कन्नड़, मालाबार, लैगून/कयाल सहित; पूर्वी — चौड़े, महानदी, गोदावरी, कृष्णा, कावेरी के डेल्टा; कोरोमंडल तट), <b>6. द्वीप</b> — अंडमान और निकोबार (अराकान योमा का विस्तार; <b>बैरन द्वीप</b> — भारत का एकमात्र सक्रिय ज्वालामुखी) और लक्षद्वीप (प्रवाल)।</p>
<p><b>महत्वपूर्ण दर्रे</b>: ज़ोजी ला (श्रीनगर–लेह), बनिहाल (जम्मू–श्रीनगर; जवाहर सुरंग), खारदुंग ला (लेह–नुब्रा), रोहतांग (कुल्लू–लाहौल), बारा लाचा ला (मनाली–लेह मार्ग), शिपकी ला (हिमाचल–तिब्बत; सतलुज भारत में प्रवेश करती है), लिपुलेख (उत्तराखंड — कैलाश मानसरोवर मार्ग), नाथू ला और जेलेप ला (सिक्किम–तिब्बत), बोमडी ला (अरुणाचल)। प्रायद्वीपीय घाट: थाल घाट (मुंबई–नासिक), भोर घाट (मुंबई–पुणे), पाल घाट / पालक्काड दर्रा (केरल–तमिलनाडु)।</p>`
    },
    keyPoints: [
      { en: `Himalayan ranges N→S: Trans-Himalaya, Himadri, Himachal, Shiwalik (youngest; duns).`, hi: `हिमालय श्रेणियाँ उ.→द.: ट्रांस-हिमालय, हिमाद्रि, हिमाचल, शिवालिक (सबसे नवीन; दून)।` },
      { en: `Burrard's division: Punjab (Indus–Sutlej), Kumaon (Sutlej–Kali), Nepal (Kali–Tista), Assam (Tista–Dihang).`, hi: `बुरार्ड का विभाजन: पंजाब (सिंधु–सतलुज), कुमाऊँ (सतलुज–काली), नेपाल (काली–तीस्ता), असम (तीस्ता–दिहांग)।` },
      { en: `Plains: bhabar (streams vanish) → terai (marshy) → bhangar (old, kankar) → khadar (new).`, hi: `मैदान: भाबर (धाराएँ लुप्त) → तराई (दलदली) → बांगर (पुराना, कंकड़) → खादर (नया)।` },
      { en: `Anamudi (2,695 m) — highest peak of Peninsular India; Guru Shikhar — highest in Aravalli.`, hi: `अनामुडी (2,695 मी) — प्रायद्वीपीय भारत का सर्वोच्च शिखर; गुरु शिखर — अरावली में सर्वोच्च।` },
      { en: `Narmada flows west through a rift valley between Vindhya and Satpura.`, hi: `नर्मदा विंध्य और सतपुड़ा के बीच भ्रंश घाटी में पश्चिम की ओर बहती है।` },
      { en: `Barren Island (Andaman) — India's only active volcano; Lakshadweep — coral islands.`, hi: `बैरन द्वीप (अंडमान) — भारत का एकमात्र सक्रिय ज्वालामुखी; लक्षद्वीप — प्रवाल द्वीप।` },
      { en: `Zoji La — Srinagar–Leh; Shipki La — Sutlej enters India; Nathu La — Sikkim; Bomdi La — Arunachal; Lipulekh — Uttarakhand.`, hi: `ज़ोजी ला — श्रीनगर–लेह; शिपकी ला — सतलुज का प्रवेश; नाथू ला — सिक्किम; बोमडी ला — अरुणाचल; लिपुलेख — उत्तराखंड।` },
      { en: `Bhor ghat — Mumbai–Pune; Thal ghat — Mumbai–Nashik; Palghat — Kerala–Tamil Nadu.`, hi: `भोर घाट — मुंबई–पुणे; थाल घाट — मुंबई–नासिक; पालघाट — केरल–तमिलनाडु।` }
    ],
    example: {
      en: `The Mumbai–Pune Expressway climbs the Western Ghats through the Bhor ghat, while the Mumbai–Nashik route uses the Thal ghat — both are scarp passes of the Sahyadri.`,
      hi: `मुंबई–पुणे एक्सप्रेसवे भोर घाट से पश्चिमी घाट पर चढ़ता है, जबकि मुंबई–नासिक मार्ग थाल घाट का उपयोग करता है — दोनों सह्याद्रि के कगार दर्रे हैं।`
    },
    table: {
      title: 'Passes — state — connects',
      head: ['Pass', 'State / UT', 'Connects / note'],
      rows: [
        ['Zoji La', 'Ladakh / J&K', 'Srinagar–Leh'],
        ['Banihal', 'J&K', 'Jammu–Srinagar (Jawahar tunnel)'],
        ['Khardung La', 'Ladakh', 'Leh–Nubra valley'],
        ['Rohtang', 'Himachal Pradesh', 'Kullu–Lahaul–Spiti'],
        ['Shipki La', 'Himachal Pradesh', 'To Tibet; Sutlej enters India'],
        ['Lipulekh', 'Uttarakhand', 'Kailash Mansarovar route'],
        ['Nathu La', 'Sikkim', 'Gangtok–Tibet trade route'],
        ['Jelep La', 'Sikkim', 'To Lhasa via Chumbi valley'],
        ['Bomdi La', 'Arunachal Pradesh', 'To Tawang / Tibet'],
        ['Bhor ghat', 'Maharashtra', 'Mumbai–Pune'],
        ['Thal ghat', 'Maharashtra', 'Mumbai–Nashik'],
        ['Palghat', 'Kerala–TN', 'Palakkad–Coimbatore']
      ]
    },
    trick: {
      en: `Burrard's rivers "I-S-K-T-D" = "India's Sun Kissed Tea Danced" (Indus, Sutlej, Kali, Tista, Dihang). Plains from hills "B-T-B-K" = "Bhabar Then Bhangar–Khadar" with Terai after Bhabar. Ghats "Thal to Nashik, Bhor to Pune".`,
      hi: `बुरार्ड की नदियाँ "सि-स-का-ती-दि" = सिंधु, सतलुज, काली, तीस्ता, दिहांग। पहाड़ से मैदान "भा-त-बां-खा" = भाबर, तराई, बांगर, खादर। घाट "थाल से नासिक, भोर से पुणे"।`
    },
    mindmap: { label: 'Physiography', children: [
      { label: 'Himalaya', children: [ { label: 'Himadri, Himachal, Shiwalik' }, { label: 'Burrard 4 divisions' }, { label: 'Passes' } ] },
      { label: 'Northern Plains', children: [ { label: 'Bhabar, Terai' }, { label: 'Bhangar, Khadar' } ] },
      { label: 'Peninsula', children: [ { label: 'Aravalli — Guru Shikhar' }, { label: 'W. Ghats — Anamudi' }, { label: 'Deccan Trap' } ] },
      { label: 'Others', children: [ { label: 'Thar' }, { label: 'Coasts' }, { label: 'Islands — Barren' } ] }
    ] },
    asked: {
      en: `Match pass–state, arrange ranges/passes from west to east or north to south, highest peaks of hill ranges, bhabar–terai–bhangar–khadar characteristics, Burrard's divisions.`,
      hi: `दर्रा–राज्य मिलान, श्रेणियों/दर्रों को पश्चिम से पूर्व या उत्तर से दक्षिण क्रम में लगाना, पर्वत श्रेणियों के सर्वोच्च शिखर, भाबर–तराई–बांगर–खादर की विशेषताएँ, बुरार्ड के विभाग।`
    },
    answer: {
      en: `<p><b>Intro:</b> India's physiography reflects its geological history — an ancient Gondwana plateau, young Himalayan folds and the alluvial trough between them.</p>
<p><b>1. Himalaya:</b> origin, longitudinal ranges, regional divisions, eastern hills; significance (climate barrier, rivers, passes).</p>
<p><b>2. Northern Plains:</b> formation, bhabar–terai–bhangar–khadar, deltas; agricultural importance.</p>
<p><b>3. Peninsular Plateau:</b> hill ranges, plateaus, Ghats, peaks; mineral wealth.</p>
<p><b>4. Desert, coastal plains and islands:</b> characteristics and contrasts (west vs east coast).</p>
<p><b>Map:</b> outline map of India marking the six divisions, major ranges, peaks and passes.</p>
<p><b>Conclusion:</b> Physiography controls India's climate, drainage, soils, agriculture and settlement patterns.</p>`,
      hi: `<p><b>भूमिका:</b> भारत की भू-आकृति उसके भूवैज्ञानिक इतिहास को दर्शाती है — प्राचीन गोंडवाना पठार, नवीन हिमालयी वलन और उनके बीच जलोढ़ द्रोणी।</p>
<p><b>1. हिमालय:</b> उत्पत्ति, अनुदैर्ध्य श्रेणियाँ, प्रादेशिक विभाग, पूर्वी पहाड़ियाँ; महत्व (जलवायु अवरोध, नदियाँ, दर्रे)।</p>
<p><b>2. उत्तरी मैदान:</b> निर्माण, भाबर–तराई–बांगर–खादर, डेल्टा; कृषि महत्व।</p>
<p><b>3. प्रायद्वीपीय पठार:</b> पर्वत श्रेणियाँ, पठार, घाट, शिखर; खनिज संपदा।</p>
<p><b>4. मरुस्थल, तटीय मैदान और द्वीप:</b> विशेषताएँ और विषमताएँ (पश्चिमी बनाम पूर्वी तट)।</p>
<p><b>मानचित्र:</b> भारत के रेखा-मानचित्र पर छह विभाग, प्रमुख श्रेणियाँ, शिखर और दर्रे अंकित करें।</p>
<p><b>निष्कर्ष:</b> भू-आकृति भारत की जलवायु, अपवाह, मृदा, कृषि और बस्ती प्रतिरूपों को नियंत्रित करती है।</p>`
    }
  },
  /* ---------- t2 ---------- */
  {
    id: 'g10-t2',
    title: { en: `Drainage Systems: Himalayan and Peninsular Rivers`, hi: `अपवाह तंत्र: हिमालयी एवं प्रायद्वीपीय नदियाँ` },
    concept: {
      en: `<p><b>Himalayan rivers</b> — perennial (snow + rain), long courses, deep gorges (antecedent rivers older than the mountains, e.g. Indus, Sutlej, Brahmaputra), meanders and shifting courses in the plains, big deltas.</p>
<p><b>Peninsular rivers</b> — mostly seasonal (rain-fed), shorter, flow in old graded, shallow valleys; most flow east to the Bay of Bengal; Narmada and Tapi flow west through <b>rift valleys</b> and form <b>estuaries</b>, not deltas.</p>
<p><b>Indus system</b>: Indus rises near <b>Bokhar Chu</b> glacier (Kailash range, Tibet). Tributaries: <b>Jhelum</b> — spring at <b>Verinag</b> (foot of Pir Panjal), flows through Wular lake; <b>Chenab</b> — formed by <b>Chandra and Bhaga</b> meeting at <b>Tandi</b> (near Keylong); <b>Ravi</b> — Kullu hills west of Rohtang; <b>Beas</b> — <b>Beas Kund</b> near Rohtang; <b>Sutlej</b> — <b>Rakas Tal</b> near Mansarovar, enters India at <b>Shipki La</b> (Bhakra dam). Indus Waters Treaty 1960: India uses the eastern rivers (Ravi, Beas, Sutlej).</p>
<p><b>Ganga system</b>: <b>Bhagirathi</b> from <b>Gaumukh (Gangotri glacier)</b> + <b>Alaknanda</b> (Satopanth glacier) meet at <b>Devprayag</b> to form the Ganga. Right-bank tributaries: <b>Yamuna</b> (Yamunotri glacier; joins at Prayagraj; its tributaries Chambal, Betwa, Ken, Sind), <b>Son</b> (Amarkantak). Left-bank: Ramganga, Gomti, <b>Ghaghara</b>, <b>Gandak</b>, <b>Kosi</b> ("Sorrow of Bihar" — shifting course). <b>Damodar</b> — "Sorrow of Bengal" (now tamed by DVC). Ganga–Brahmaputra form the Sundarbans delta.</p>
<p><b>Brahmaputra</b>: rises in the <b>Chemayungdung glacier</b> near Mansarovar; called <b>Tsangpo</b> in Tibet, <b>Siang/Dihang</b> on entering Arunachal Pradesh, joined by <b>Dibang and Lohit</b> to become the Brahmaputra in Assam; <b>Jamuna</b> in Bangladesh. Majuli — large river island.</p>
<p><b>Peninsular rivers (origins)</b>: <b>Mahanadi</b> — near <b>Sihawa</b>, Raipur district (Chhattisgarh), Hirakud dam; <b>Godavari</b> — <b>Trimbakeshwar</b>, Nashik (largest Peninsular river, "Dakshin Ganga"; tributaries Penganga, Wardha, Wainganga, Indravati, Manjra); <b>Krishna</b> — near <b>Mahabaleshwar</b> (tributaries Koyna, Bhima, Tungabhadra, Ghataprabha, Malaprabha, Musi); <b>Kaveri</b> — <b>Talakaveri, Brahmagiri hills</b>, Kodagu (Karnataka) (tributaries Kabini, Hemavati, Bhavani, Amaravati; Shivasamudram falls); <b>Narmada</b> — <b>Amarkantak</b> plateau (Dhuandhar falls at Jabalpur, Sardar Sarovar dam); <b>Tapi</b> — <b>Multai</b>, Betul (MP); Son also rises at Amarkantak. Luni (Rajasthan) ends in the Rann of Kutch.</p>
<p><b>Lakes & falls</b>: Wular (largest freshwater lake, J&K), Chilika (largest brackish-water lagoon, Odisha), Loktak (Manipur — floating <b>phumdis</b>), Sambhar (salt lake, Rajasthan), Vembanad (Kerala). Jog falls (Sharavati), Dhuandhar (Narmada), Shivasamudram (Kaveri), Hundru (Subarnarekha).</p>`,
      hi: `<p><b>हिमालयी नदियाँ</b> — सदावाहिनी (हिम + वर्षा), लंबा मार्ग, गहरे गॉर्ज (पूर्ववर्ती नदियाँ जो पर्वतों से पुरानी हैं, जैसे सिंधु, सतलुज, ब्रह्मपुत्र), मैदानों में विसर्प और मार्ग परिवर्तन, बड़े डेल्टा।</p>
<p><b>प्रायद्वीपीय नदियाँ</b> — अधिकांश मौसमी (वर्षा-पोषित), छोटी, पुरानी प्रवणित उथली घाटियों में; अधिकांश पूर्व की ओर बंगाल की खाड़ी में; नर्मदा और तापी <b>भ्रंश घाटियों</b> से पश्चिम की ओर बहकर <b>ज्वारनदमुख (Estuary)</b> बनाती हैं, डेल्टा नहीं।</p>
<p><b>सिंधु तंत्र</b>: सिंधु <b>बोखर चू</b> हिमनद (कैलाश श्रेणी, तिब्बत) के पास से निकलती है। सहायक: <b>झेलम</b> — <b>वेरीनाग</b> के झरने से (पीर पंजाल की तलहटी), वुलर झील से होकर; <b>चिनाब</b> — <b>चंद्रा और भागा</b> के <b>तांडी</b> (केलांग के पास) पर मिलने से बनती है; <b>रावी</b> — रोहतांग के पश्चिम में कुल्लू पहाड़ियाँ; <b>ब्यास</b> — रोहतांग के पास <b>ब्यास कुंड</b>; <b>सतलुज</b> — मानसरोवर के पास <b>राकस ताल</b>, <b>शिपकी ला</b> से भारत में प्रवेश (भाखड़ा बाँध)। सिंधु जल संधि 1960: भारत पूर्वी नदियों (रावी, ब्यास, सतलुज) का उपयोग करता है।</p>
<p><b>गंगा तंत्र</b>: <b>गौमुख (गंगोत्री हिमनद)</b> से <b>भागीरथी</b> + <b>अलकनंदा</b> (सतोपंथ हिमनद) <b>देवप्रयाग</b> में मिलकर गंगा बनाती हैं। दाहिने किनारे की सहायक: <b>यमुना</b> (यमुनोत्री हिमनद; प्रयागराज में मिलती है; इसकी सहायक चंबल, बेतवा, केन, सिंध), <b>सोन</b> (अमरकंटक)। बाएँ किनारे की: रामगंगा, गोमती, <b>घाघरा</b>, <b>गंडक</b>, <b>कोसी</b> ("बिहार का शोक" — मार्ग बदलती है)। <b>दामोदर</b> — "बंगाल का शोक" (अब DVC द्वारा नियंत्रित)। गंगा–ब्रह्मपुत्र सुंदरबन डेल्टा बनाती हैं।</p>
<p><b>ब्रह्मपुत्र</b>: मानसरोवर के पास <b>चेमायुंगडुंग हिमनद</b> से निकलती है; तिब्बत में <b>सांगपो</b>, अरुणाचल प्रदेश में प्रवेश पर <b>सियांग/दिहांग</b>, <b>दिबांग और लोहित</b> के मिलने पर असम में ब्रह्मपुत्र; बांग्लादेश में <b>जमुना</b>। माजुली — विशाल नदी द्वीप।</p>
<p><b>प्रायद्वीपीय नदियाँ (उद्गम)</b>: <b>महानदी</b> — रायपुर ज़िले (छत्तीसगढ़) में <b>सिहावा</b> के पास, हीराकुंड बाँध; <b>गोदावरी</b> — <b>त्र्यंबकेश्वर</b>, नासिक (सबसे बड़ी प्रायद्वीपीय नदी, "दक्षिण गंगा"; सहायक पेनगंगा, वर्धा, वैनगंगा, इंद्रावती, मांजरा); <b>कृष्णा</b> — <b>महाबलेश्वर</b> के पास (सहायक कोयना, भीमा, तुंगभद्रा, घटप्रभा, मालप्रभा, मूसी); <b>कावेरी</b> — <b>तलकावेरी, ब्रह्मगिरि पहाड़ियाँ</b>, कोडगु (कर्नाटक) (सहायक काबिनी, हेमावती, भवानी, अमरावती; शिवसमुद्रम प्रपात); <b>नर्मदा</b> — <b>अमरकंटक</b> पठार (जबलपुर में धुआँधार प्रपात, सरदार सरोवर बाँध); <b>तापी</b> — <b>मुलताई</b>, बैतूल (म.प्र.); सोन भी अमरकंटक से। लूनी (राजस्थान) कच्छ के रण में समाप्त होती है।</p>
<p><b>झीलें और प्रपात</b>: वुलर (सबसे बड़ी मीठे पानी की झील, J&K), चिल्का (सबसे बड़ा खारे पानी का लैगून, ओडिशा), लोकटक (मणिपुर — तैरते <b>फुमदी</b>), सांभर (खारी झील, राजस्थान), वेम्बनाड (केरल)। जोग प्रपात (शरावती), धुआँधार (नर्मदा), शिवसमुद्रम (कावेरी), हुंडरू (सुवर्णरेखा)।</p>`
    },
    keyPoints: [
      { en: `Jhelum — Verinag; Chenab — Chandra + Bhaga at Tandi; Beas — Beas Kund; Sutlej — Rakas Tal, enters at Shipki La.`, hi: `झेलम — वेरीनाग; चिनाब — तांडी पर चंद्रा + भागा; ब्यास — ब्यास कुंड; सतलुज — राकस ताल, शिपकी ला से प्रवेश।` },
      { en: `Bhagirathi (Gaumukh) + Alaknanda meet at Devprayag → Ganga.`, hi: `भागीरथी (गौमुख) + अलकनंदा देवप्रयाग में मिलकर → गंगा।` },
      { en: `Brahmaputra: Chemayungdung glacier; Tsangpo → Siang/Dihang → Brahmaputra → Jamuna.`, hi: `ब्रह्मपुत्र: चेमायुंगडुंग हिमनद; सांगपो → सियांग/दिहांग → ब्रह्मपुत्र → जमुना।` },
      { en: `Mahanadi — Sihawa; Godavari — Trimbakeshwar (Nashik); Krishna — Mahabaleshwar; Kaveri — Brahmagiri (Talakaveri).`, hi: `महानदी — सिहावा; गोदावरी — त्र्यंबकेश्वर (नासिक); कृष्णा — महाबलेश्वर; कावेरी — ब्रह्मगिरि (तलकावेरी)।` },
      { en: `Narmada and Son — Amarkantak; Tapi — Multai (Betul).`, hi: `नर्मदा और सोन — अमरकंटक; तापी — मुलताई (बैतूल)।` },
      { en: `Narmada & Tapi: west-flowing, rift valleys, estuaries.`, hi: `नर्मदा और तापी: पश्चिमवाहिनी, भ्रंश घाटियाँ, ज्वारनदमुख।` },
      { en: `Kosi — Sorrow of Bihar; Damodar — Sorrow of Bengal.`, hi: `कोसी — बिहार का शोक; दामोदर — बंगाल का शोक।` },
      { en: `Wular — largest freshwater lake; Chilika — largest brackish lagoon; Loktak — phumdis.`, hi: `वुलर — सबसे बड़ी मीठे पानी की झील; चिल्का — सबसे बड़ा खारा लैगून; लोकटक — फुमदी।` }
    ],
    example: {
      en: `The Sardar Sarovar dam on the Narmada (Gujarat) and the Bhakra dam on the Sutlej (Himachal) show the contrast: a west-flowing Peninsular rift-valley river vs an antecedent Himalayan river cutting through the ranges.`,
      hi: `नर्मदा पर सरदार सरोवर बाँध (गुजरात) और सतलुज पर भाखड़ा बाँध (हिमाचल) विरोधाभास दिखाते हैं: पश्चिमवाहिनी प्रायद्वीपीय भ्रंश-घाटी नदी बनाम श्रेणियों को काटती पूर्ववर्ती हिमालयी नदी।`
    },
    table: {
      title: 'River — origin — notes',
      head: ['River', 'Origin', 'Note'],
      rows: [
        ['Indus', 'Near Bokhar Chu glacier, Tibet', 'Antecedent'],
        ['Jhelum', 'Verinag spring', 'Through Wular lake'],
        ['Chenab', 'Chandra + Bhaga at Tandi', 'Largest tributary of the Indus (NCERT)'],
        ['Beas', 'Beas Kund (near Rohtang)', 'Joins Sutlej at Harike'],
        ['Sutlej', 'Rakas Tal', 'Enters India at Shipki La; Bhakra dam'],
        ['Ganga (Bhagirathi)', 'Gaumukh, Gangotri glacier', 'Joins Alaknanda at Devprayag'],
        ['Yamuna', 'Yamunotri glacier', 'Joins Ganga at Prayagraj'],
        ['Brahmaputra', 'Chemayungdung glacier', 'Tsangpo / Siang / Jamuna'],
        ['Mahanadi', 'Sihawa (Raipur, Chhattisgarh)', 'Hirakud dam'],
        ['Godavari', 'Trimbakeshwar (Nashik)', 'Largest Peninsular river'],
        ['Krishna', 'Mahabaleshwar', 'Nagarjuna Sagar dam'],
        ['Kaveri', 'Talakaveri, Brahmagiri hills', 'Shivasamudram falls; Mettur dam'],
        ['Narmada', 'Amarkantak', 'Rift valley; estuary'],
        ['Tapi', 'Multai (Betul, MP)', 'Rift valley; estuary']
      ]
    },
    trick: {
      en: `Amarkantak is the "mother of two": Narmada goes West, Son goes North. "Godavari — God at Trimbak (Shiva temple)". "Krishna — Maha-Bal (Mahabaleshwar)". "Kaveri — Brahma's hill (Brahmagiri)". Chenab = "Chand + Bhag" (moon + luck).`,
      hi: `अमरकंटक "दो की माँ": नर्मदा पश्चिम, सोन उत्तर। "गोदावरी — त्र्यंबक के भगवान"। "कृष्णा — महाबल (महाबलेश्वर)"। "कावेरी — ब्रह्मा की पहाड़ी (ब्रह्मगिरि)"। चिनाब = "चंद्र + भाग"।`
    },
    mindmap: { label: 'Drainage', children: [
      { label: 'Himalayan', children: [ { label: 'Indus — 5 tributaries' }, { label: 'Ganga — Devprayag' }, { label: 'Brahmaputra — Tsangpo' } ] },
      { label: 'Peninsular east', children: [ { label: 'Mahanadi — Sihawa' }, { label: 'Godavari — Nashik' }, { label: 'Krishna, Kaveri' } ] },
      { label: 'Peninsular west', children: [ { label: 'Narmada — Amarkantak' }, { label: 'Tapi — Multai' } ] },
      { label: 'Lakes', children: [ { label: 'Wular, Chilika, Loktak' } ] }
    ] },
    asked: {
      en: `Match river–origin (most common), tributary–main river, arrange tributaries west to east (Jhelum, Chenab, Ravi, Beas, Sutlej), lake–state, waterfall–river, A–R on west-flowing rivers forming estuaries.`,
      hi: `नदी–उद्गम मिलान (सबसे सामान्य), सहायक–मुख्य नदी, सहायकों को पश्चिम से पूर्व क्रम (झेलम, चिनाब, रावी, ब्यास, सतलुज), झील–राज्य, प्रपात–नदी, पश्चिमवाहिनी नदियों के ज्वारनदमुख बनाने पर अभिकथन–कारण।`
    },
    answer: {
      en: `<p><b>Intro:</b> India's rivers fall into two systems shaped by different relief and geological history.</p>
<p><b>1. Himalayan rivers:</b> Indus, Ganga, Brahmaputra systems — origins, tributaries, characteristics (perennial, antecedent, meanders, deltas).</p>
<p><b>2. Peninsular rivers:</b> east-flowing (Mahanadi, Godavari, Krishna, Kaveri) and west-flowing (Narmada, Tapi) — origins, features.</p>
<p><b>3. Comparison table:</b> source, regime, valley, erosion stage, mouth, navigability, irrigation.</p>
<p><b>4. Significance and problems:</b> irrigation, hydropower, floods (Kosi), inter-state disputes (Kaveri), pollution, river-linking.</p>
<p><b>Map:</b> India showing major rivers, origins and dams.</p>
<p><b>Conclusion:</b> Rivers are India's lifelines; integrated basin management is needed.</p>`,
      hi: `<p><b>भूमिका:</b> भारत की नदियाँ भिन्न उच्चावच और भूवैज्ञानिक इतिहास से बने दो तंत्रों में बँटी हैं।</p>
<p><b>1. हिमालयी नदियाँ:</b> सिंधु, गंगा, ब्रह्मपुत्र तंत्र — उद्गम, सहायक, विशेषताएँ (सदावाहिनी, पूर्ववर्ती, विसर्प, डेल्टा)।</p>
<p><b>2. प्रायद्वीपीय नदियाँ:</b> पूर्ववाहिनी (महानदी, गोदावरी, कृष्णा, कावेरी) और पश्चिमवाहिनी (नर्मदा, तापी) — उद्गम, विशेषताएँ।</p>
<p><b>3. तुलना तालिका:</b> स्रोत, प्रवाह व्यवस्था, घाटी, अपरदन अवस्था, मुहाना, नौगम्यता, सिंचाई।</p>
<p><b>4. महत्व और समस्याएँ:</b> सिंचाई, जलविद्युत, बाढ़ (कोसी), अंतर-राज्यीय विवाद (कावेरी), प्रदूषण, नदी-जोड़।</p>
<p><b>मानचित्र:</b> प्रमुख नदियाँ, उद्गम और बाँध दिखाता भारत।</p>
<p><b>निष्कर्ष:</b> नदियाँ भारत की जीवन-रेखाएँ हैं; समन्वित बेसिन प्रबंधन आवश्यक है।</p>`
    }
  },
  /* ---------- t3 ---------- */
  {
    id: 'g10-t3',
    title: { en: `Monsoon Mechanism, Seasons and Climatic Regions`, hi: `मानसून की क्रियाविधि, ऋतुएँ एवं जलवायु प्रदेश` },
    concept: {
      en: `<p>India has a <b>tropical monsoon</b> climate — seasonal reversal of winds.</p>
<p><b>Mechanism (modern view)</b>: differential heating of land and sea; northward shift of the <b>ITCZ</b> (monsoon trough) over the Ganga plain in summer; intense heating of the <b>Tibetan plateau</b>; the <b>subtropical westerly jet stream</b> shifts north of the Himalaya and the <b>tropical easterly jet</b> develops over peninsular India; the <b>Somali jet</b> off East Africa. <b>El Niño</b> years often weaken the Indian monsoon; a positive <b>Indian Ocean Dipole (IOD)</b> tends to help it.</p>
<p><b>Onset & retreat</b>: monsoon reaches the Kerala coast around <b>1 June</b>, covers the whole country by about mid-July. Two branches: <b>Arabian Sea branch</b> (heavy orographic rain on the Western Ghats; rain-shadow on the Deccan) and <b>Bay of Bengal branch</b> (deflected by the Himalaya westward along the Ganga plain; very heavy rain at <b>Mawsynram/Cherrapunji</b> in the funnel-shaped Khasi hills). Retreat Oct–Nov; the <b>Tamil Nadu (Coromandel) coast</b> gets most of its rain in Oct–Dec from the retreating/north-east monsoon.</p>
<p><b>Four seasons (IMD)</b>: cold weather (Dec–Feb), hot weather (Mar–May), south-west monsoon (Jun–Sep), retreating monsoon (Oct–Nov).</p>
<p><b>Local weather phenomena</b>: <b>Western disturbances</b> — winter rain in NW India (good for wheat); <b>Loo</b> — hot dry winds in the northern plains (May–June); <b>Kalbaisakhi / Nor'westers</b> — evening thunderstorms in West Bengal and Assam (in Assam called "tea showers"); <b>Mango showers</b> — pre-monsoon rain in Kerala and Karnataka (helps mango ripening); <b>Blossom showers</b> — coffee flowering in Kerala/Karnataka.</p>
<p><b>Köppen's climatic regions of India (NCERT)</b>: <b>Amw</b> — monsoon with short dry season: west coast south of Goa; <b>As</b> — monsoon with dry summer: Coromandel coast of Tamil Nadu; <b>Aw</b> — tropical savanna: most of the peninsular plateau; <b>BShw</b> — semi-arid steppe: NW Gujarat, parts of western Rajasthan and Punjab; <b>BWhw</b> — hot desert: extreme western Rajasthan; <b>Cwg</b> — monsoon with dry winter: Ganga plain, eastern Rajasthan, northern MP, most of the North-east; <b>Dfc</b> — cold humid winter with short summer: Arunachal Pradesh; <b>E</b> — polar type: high Himalaya (J&K/Ladakh, Himachal, Uttarakhand).</p>`,
      hi: `<p>भारत की जलवायु <b>उष्णकटिबंधीय मानसूनी</b> है — पवनों का मौसमी उलटाव।</p>
<p><b>क्रियाविधि (आधुनिक दृष्टिकोण)</b>: स्थल और समुद्र का असमान तापन; गर्मियों में <b>अंतः-उष्णकटिबंधीय अभिसरण क्षेत्र (ITCZ)</b> (मानसून द्रोणी) का गंगा मैदान पर उत्तर की ओर खिसकना; <b>तिब्बत पठार</b> का तीव्र तापन; <b>उपोष्ण पछुआ जेट धारा</b> हिमालय के उत्तर में चली जाती है और प्रायद्वीपीय भारत पर <b>उष्णकटिबंधीय पुरवा जेट</b> विकसित होती है; पूर्वी अफ्रीका के पास <b>सोमाली जेट</b>। <b>एल नीनो</b> वर्षों में भारतीय मानसून प्रायः कमज़ोर होता है; धनात्मक <b>हिंद महासागर द्विध्रुव (IOD)</b> इसकी सहायता करता है।</p>
<p><b>आगमन और वापसी</b>: मानसून लगभग <b>1 जून</b> को केरल तट पर पहुँचता है, लगभग मध्य जुलाई तक पूरे देश को ढक लेता है। दो शाखाएँ: <b>अरब सागर शाखा</b> (पश्चिमी घाट पर भारी पर्वतीय वर्षा; दक्कन पर वृष्टि-छाया) और <b>बंगाल की खाड़ी शाखा</b> (हिमालय द्वारा पश्चिम की ओर गंगा मैदान के साथ मोड़ी जाती है; कीप-आकार की खासी पहाड़ियों में <b>मासिनराम/चेरापूंजी</b> में अत्यधिक वर्षा)। वापसी अक्टूबर–नवंबर; <b>तमिलनाडु (कोरोमंडल) तट</b> पर अधिकांश वर्षा अक्टूबर–दिसंबर में लौटते/उत्तर-पूर्वी मानसून से होती है।</p>
<p><b>चार ऋतुएँ (IMD)</b>: शीत ऋतु (दिसंबर–फ़रवरी), ग्रीष्म ऋतु (मार्च–मई), दक्षिण-पश्चिम मानसून (जून–सितंबर), लौटता मानसून (अक्टूबर–नवंबर)।</p>
<p><b>स्थानीय मौसमी घटनाएँ</b>: <b>पश्चिमी विक्षोभ</b> — उत्तर-पश्चिम भारत में शीतकालीन वर्षा (गेहूँ के लिए लाभदायक); <b>लू</b> — उत्तरी मैदानों में गर्म शुष्क पवनें (मई–जून); <b>काल बैसाखी / नॉर्वेस्टर</b> — पश्चिम बंगाल और असम में शाम के तड़ित-झंझा (असम में "चाय वर्षा"); <b>आम्र वर्षा (Mango Showers)</b> — केरल और कर्नाटक में मानसून-पूर्व वर्षा (आम पकने में सहायक); <b>फूलों वाली बौछार (Blossom Showers)</b> — केरल/कर्नाटक में कॉफ़ी में फूल आना।</p>
<p><b>भारत के कोपेन जलवायु प्रदेश (NCERT)</b>: <b>Amw</b> — लघु शुष्क ऋतु वाला मानसून: गोवा के दक्षिण में पश्चिमी तट; <b>As</b> — शुष्क ग्रीष्म वाला मानसून: तमिलनाडु का कोरोमंडल तट; <b>Aw</b> — उष्णकटिबंधीय सवाना: अधिकांश प्रायद्वीपीय पठार; <b>BShw</b> — अर्ध-शुष्क स्टेपी: उत्तर-पश्चिम गुजरात, पश्चिमी राजस्थान और पंजाब के भाग; <b>BWhw</b> — उष्ण मरुस्थल: सुदूर पश्चिमी राजस्थान; <b>Cwg</b> — शुष्क शीत ऋतु वाला मानसून: गंगा मैदान, पूर्वी राजस्थान, उत्तरी म.प्र., अधिकांश उत्तर-पूर्व; <b>Dfc</b> — छोटी गर्मी वाली ठंडी आर्द्र शीत ऋतु: अरुणाचल प्रदेश; <b>E</b> — ध्रुवीय प्रकार: उच्च हिमालय (J&K/लद्दाख, हिमाचल, उत्तराखंड)।</p>`
    },
    keyPoints: [
      { en: `Monsoon onset over Kerala ~1 June; whole India covered by ~mid-July.`, hi: `केरल पर मानसून आगमन ~1 जून; पूरे भारत पर ~मध्य जुलाई तक।` },
      { en: `Subtropical westerly jet shifts north of the Himalaya; tropical easterly jet forms over the Peninsula in summer.`, hi: `गर्मियों में उपोष्ण पछुआ जेट हिमालय के उत्तर में खिसकती है; प्रायद्वीप पर उष्णकटिबंधीय पुरवा जेट बनती है।` },
      { en: `El Niño generally weakens the Indian monsoon.`, hi: `एल नीनो सामान्यतः भारतीय मानसून को कमज़ोर करता है।` },
      { en: `Tamil Nadu coast gets most rain in Oct–Dec (retreating / NE monsoon) — Köppen "As".`, hi: `तमिलनाडु तट पर अधिकांश वर्षा अक्टूबर–दिसंबर (लौटता / उ.-पू. मानसून) — कोपेन "As"।` },
      { en: `Western disturbances → winter rain for wheat in NW India.`, hi: `पश्चिमी विक्षोभ → उ.-प. भारत में गेहूँ हेतु शीतकालीन वर्षा।` },
      { en: `Mango showers — Kerala/Karnataka; Kalbaisakhi — West Bengal; "tea showers" — Assam; Loo — northern plains.`, hi: `आम्र वर्षा — केरल/कर्नाटक; काल बैसाखी — पश्चिम बंगाल; "चाय वर्षा" — असम; लू — उत्तरी मैदान।` },
      { en: `Köppen: Amw west coast south of Goa; BWhw extreme western Rajasthan; Cwg Ganga plain; Dfc Arunachal.`, hi: `कोपेन: Amw गोवा के दक्षिण पश्चिमी तट; BWhw सुदूर पश्चिमी राजस्थान; Cwg गंगा मैदान; Dfc अरुणाचल।` },
      { en: `Mawsynram (Meghalaya) — among the highest rainfall places in the world.`, hi: `मासिनराम (मेघालय) — विश्व के सर्वाधिक वर्षा वाले स्थानों में।` }
    ],
    example: {
      en: `Mumbai and Pune are only about 150 km apart, but Mumbai (windward of the Western Ghats) receives far more rain than Pune (in the rain-shadow) — a direct result of the Arabian Sea branch's orographic rainfall.`,
      hi: `मुंबई और पुणे केवल लगभग 150 किमी दूर हैं, पर मुंबई (पश्चिमी घाट के पवनमुखी ढाल पर) को पुणे (वृष्टि-छाया में) से कहीं अधिक वर्षा मिलती है — यह अरब सागर शाखा की पर्वतीय वर्षा का सीधा परिणाम है।`
    },
    table: {
      title: "Köppen's climatic regions of India (NCERT)",
      head: ['Type', 'Description', 'Area'],
      rows: [
        ['Amw', 'Monsoon with short dry season', 'West coast south of Goa'],
        ['As', 'Monsoon with dry summer', 'Coromandel coast of Tamil Nadu'],
        ['Aw', 'Tropical savanna', 'Most of peninsular plateau'],
        ['BShw', 'Semi-arid steppe', 'NW Gujarat, parts of W Rajasthan & Punjab'],
        ['BWhw', 'Hot desert', 'Extreme western Rajasthan'],
        ['Cwg', 'Monsoon with dry winter', 'Ganga plain, E Rajasthan, N MP, most of NE'],
        ['Dfc', 'Cold humid winter, short summer', 'Arunachal Pradesh'],
        ['E', 'Polar type', 'High Himalaya: J&K/Ladakh, HP, Uttarakhand']
      ]
    },
    trick: {
      en: `"As" = "Autumn showers" for Tamil Nadu (dry summer, rain in Oct–Dec). Local winds: "Mango in the South, Loo in the North, Kalbaisakhi in the East, Western Disturbance from the West".`,
      hi: `"As" = तमिलनाडु की "शरद वर्षा" (शुष्क ग्रीष्म, अक्टूबर–दिसंबर में वर्षा)। स्थानीय पवनें: "दक्षिण में आम्र, उत्तर में लू, पूर्व में काल बैसाखी, पश्चिम से पश्चिमी विक्षोभ"।`
    },
    mindmap: { label: 'Indian Climate', children: [
      { label: 'Mechanism', children: [ { label: 'ITCZ shift' }, { label: 'Jet streams' }, { label: 'Tibet heating' }, { label: 'El Niño, IOD' } ] },
      { label: 'Branches', children: [ { label: 'Arabian Sea — W Ghats' }, { label: 'Bay of Bengal — Mawsynram' } ] },
      { label: 'Local', children: [ { label: 'Loo, Kalbaisakhi' }, { label: 'Mango showers' }, { label: 'W. disturbances' } ] },
      { label: 'Köppen', children: [ { label: 'Amw, As, Aw' }, { label: 'BWhw, Cwg, Dfc, E' } ] }
    ] },
    asked: {
      en: `Match local wind/shower–region, Köppen type–area, jet stream role (A–R), El Niño effect, why Tamil Nadu gets winter rain.`,
      hi: `स्थानीय पवन/वर्षा–प्रदेश मिलान, कोपेन प्रकार–क्षेत्र, जेट धारा की भूमिका (अभिकथन–कारण), एल नीनो प्रभाव, तमिलनाडु में शीतकालीन वर्षा क्यों।`
    },
    answer: {
      en: `<p><b>Intro:</b> Define monsoon; India's economy depends on its timing and amount.</p>
<p><b>1. Theories:</b> classical thermal (Halley), dynamic (Flohn — ITCZ shift), jet-stream and Tibetan plateau, El Niño/ENSO and IOD.</p>
<p><b>2. Onset, advance, breaks and retreat:</b> branches, distribution of rainfall, variability.</p>
<p><b>3. Seasons and local phenomena:</b> western disturbances, loo, nor'westers, mango showers.</p>
<p><b>4. Climatic regions:</b> Köppen classification (table), Trewartha (optional).</p>
<p><b>Map/diagram:</b> isohyets of annual rainfall; monsoon onset isochrones; jet stream positions in winter and summer.</p>
<p><b>Conclusion:</b> Understanding monsoon variability is vital for agriculture, water and disaster planning.</p>`,
      hi: `<p><b>भूमिका:</b> मानसून की परिभाषा; भारत की अर्थव्यवस्था इसके समय और मात्रा पर निर्भर है।</p>
<p><b>1. सिद्धांत:</b> शास्त्रीय तापीय (हैली), गतिक (फ़्लोन — ITCZ विस्थापन), जेट धारा और तिब्बत पठार, एल नीनो/ENSO और IOD।</p>
<p><b>2. आगमन, प्रगति, विराम और वापसी:</b> शाखाएँ, वर्षा का वितरण, परिवर्तनशीलता।</p>
<p><b>3. ऋतुएँ और स्थानीय घटनाएँ:</b> पश्चिमी विक्षोभ, लू, नॉर्वेस्टर, आम्र वर्षा।</p>
<p><b>4. जलवायु प्रदेश:</b> कोपेन वर्गीकरण (तालिका), ट्रिवार्था (वैकल्पिक)।</p>
<p><b>मानचित्र/चित्र:</b> वार्षिक वर्षा की समवर्षा रेखाएँ; मानसून आगमन की समकाल रेखाएँ; शीत और ग्रीष्म में जेट धारा की स्थिति।</p>
<p><b>निष्कर्ष:</b> मानसून परिवर्तनशीलता की समझ कृषि, जल और आपदा नियोजन के लिए आवश्यक है।</p>`
    }
  },
  /* ---------- t4 ---------- */
  {
    id: 'g10-t4',
    title: { en: `Soils (ICAR Classification) and Natural Vegetation`, hi: `मृदा (ICAR वर्गीकरण) एवं प्राकृतिक वनस्पति` },
    concept: {
      en: `<p><b>ICAR classified Indian soils into 8 major groups</b>: alluvial, black, red & yellow, laterite, arid (desert), saline & alkaline, peaty & marshy, forest & mountain soils.</p>
<ul>
<li><b>Alluvial</b> — most widespread (northern plains, deltas, coasts); rich in potash, poor in phosphorus and nitrogen; <b>khadar</b> (new, fertile) and <b>bhangar</b> (old, with kankar nodules).</li>
<li><b>Black (regur / black cotton soil)</b> — formed from <b>Deccan Trap basalt</b>; Maharashtra, Gujarat, MP, Telangana, parts of Karnataka; clayey, high moisture retention, <b>swells when wet and cracks when dry ("self-ploughing")</b>; rich in iron, lime, magnesium, potash; poor in nitrogen, phosphorus and organic matter; best for <b>cotton</b>.</li>
<li><b>Red & yellow</b> — from crystalline/metamorphic rocks (granite, gneiss) in low-rainfall parts of the Peninsula; red due to <b>iron oxide</b> (yellow when hydrated); poor in N, P and humus.</li>
<li><b>Laterite</b> — formed by intense <b>leaching</b> under high temperature and heavy rainfall; rich in iron and aluminium oxides, poor in nitrogen, lime and organic matter; hardens on exposure — used as building bricks; suits <b>cashew</b>, tea, coffee with manuring (Kerala, Karnataka, Odisha hills, Meghalaya).</li>
<li><b>Arid</b> — Rajasthan; sandy, saline, low humus; <b>kankar</b> layer below.</li>
<li><b>Saline & alkaline</b> — called <b>reh, kallar, usar</b>; caused by poor drainage and over-irrigation (Punjab, Haryana, UP); reclaimed with <b>gypsum</b>.</li>
<li><b>Peaty & marshy</b> — high organic matter, waterlogged areas (Kerala's Kuttanad, Sundarbans, coastal Odisha).</li>
<li><b>Forest & mountain</b> — Himalayan slopes; acidic and humus-rich at higher altitudes.</li>
</ul>
<p><b>Natural vegetation</b> (by rainfall):</p>
<ul>
<li><b>Tropical evergreen</b> (&gt; 200 cm) — Western Ghats, North-east, Andaman & Nicobar; rosewood, ebony, mahogany; multi-layered canopy.</li>
<li><b>Tropical deciduous / monsoon</b> — most widespread; <b>moist</b> (100–200 cm: <b>sal, teak</b>, bamboo — NE foothills, eastern MP, Chhattisgarh, Odisha) and <b>dry</b> (70–100 cm: teak, tendu).</li>
<li><b>Tropical thorn</b> (&lt; 70 cm) — Rajasthan, Gujarat, Deccan rain-shadow; babool, khejri, ber, cacti.</li>
<li><b>Montane</b> — altitude zones: wet temperate (oak, chestnut) → temperate conifers (deodar, chir pine, spruce, fir) → alpine (birch, rhododendron, then meadows "bugyals/margs").</li>
<li><b>Littoral & swamp (mangroves)</b> — Sundarbans (<b>sundari</b> tree; Royal Bengal tiger), Mahanadi–Godavari–Krishna deltas, Andaman.</li>
</ul>
<p>National Forest Policy (1988) target: <b>33%</b> of geographical area under forest/tree cover. Madhya Pradesh has the largest forest area among states.</p>`,
      hi: `<p><b>ICAR ने भारतीय मृदाओं को 8 प्रमुख समूहों में बाँटा</b>: जलोढ़, काली, लाल और पीली, लैटेराइट, शुष्क (मरुस्थलीय), लवणीय और क्षारीय, पीटमय और दलदली, वन और पर्वतीय मृदा।</p>
<ul>
<li><b>जलोढ़</b> — सबसे विस्तृत (उत्तरी मैदान, डेल्टा, तट); पोटाश में समृद्ध, फ़ॉस्फ़ोरस और नाइट्रोजन में कमी; <b>खादर</b> (नई, उपजाऊ) और <b>बांगर</b> (पुरानी, कंकड़ ग्रंथियों सहित)।</li>
<li><b>काली (रेगुर / काली कपास मृदा)</b> — <b>दक्कन ट्रैप बेसाल्ट</b> से बनी; महाराष्ट्र, गुजरात, म.प्र., तेलंगाना, कर्नाटक के भाग; मृण्मय, अधिक नमी धारण, <b>गीली होने पर फूलती और सूखने पर दरारें ("स्वतः जुताई")</b>; लोहा, चूना, मैग्नीशियम, पोटाश में समृद्ध; नाइट्रोजन, फ़ॉस्फ़ोरस और जैव पदार्थ में कमी; <b>कपास</b> के लिए श्रेष्ठ।</li>
<li><b>लाल और पीली</b> — प्रायद्वीप के कम वर्षा वाले भागों में क्रिस्टलीय/कायांतरित चट्टानों (ग्रेनाइट, नीस) से; <b>लौह ऑक्साइड</b> के कारण लाल (जलयोजन पर पीली); N, P और ह्यूमस में कमी।</li>
<li><b>लैटेराइट</b> — उच्च तापमान और भारी वर्षा में तीव्र <b>निक्षालन (Leaching)</b> से बनी; लोहा और एल्यूमिनियम ऑक्साइड में समृद्ध, नाइट्रोजन, चूना और जैव पदार्थ में कमी; खुलने पर कठोर हो जाती है — ईंट के रूप में उपयोग; खाद देकर <b>काजू</b>, चाय, कॉफ़ी हेतु उपयुक्त (केरल, कर्नाटक, ओडिशा की पहाड़ियाँ, मेघालय)।</li>
<li><b>शुष्क</b> — राजस्थान; बलुई, लवणीय, कम ह्यूमस; नीचे <b>कंकड़</b> परत।</li>
<li><b>लवणीय और क्षारीय</b> — <b>रेह, कल्लर, ऊसर</b> कहलाती है; खराब जल-निकास और अति-सिंचाई से (पंजाब, हरियाणा, उ.प्र.); <b>जिप्सम</b> से सुधार।</li>
<li><b>पीटमय और दलदली</b> — अधिक जैव पदार्थ, जलभराव वाले क्षेत्र (केरल का कुट्टनाड, सुंदरबन, तटीय ओडिशा)।</li>
<li><b>वन और पर्वतीय</b> — हिमालयी ढाल; अधिक ऊँचाई पर अम्लीय और ह्यूमस-युक्त।</li>
</ul>
<p><b>प्राकृतिक वनस्पति</b> (वर्षा के आधार पर):</p>
<ul>
<li><b>उष्णकटिबंधीय सदाबहार</b> (&gt; 200 सेमी) — पश्चिमी घाट, उत्तर-पूर्व, अंडमान और निकोबार; रोज़वुड, आबनूस, महोगनी; बहुस्तरीय वितान।</li>
<li><b>उष्णकटिबंधीय पर्णपाती / मानसूनी</b> — सबसे विस्तृत; <b>आर्द्र</b> (100–200 सेमी: <b>साल, सागौन</b>, बाँस — उ.-पू. तलहटी, पूर्वी म.प्र., छत्तीसगढ़, ओडिशा) और <b>शुष्क</b> (70–100 सेमी: सागौन, तेंदू)।</li>
<li><b>उष्णकटिबंधीय कँटीले</b> (&lt; 70 सेमी) — राजस्थान, गुजरात, दक्कन वृष्टि-छाया; बबूल, खेजड़ी, बेर, नागफनी।</li>
<li><b>पर्वतीय</b> — ऊँचाई के अनुसार कटिबंध: आर्द्र शीतोष्ण (ओक, चेस्टनट) → शीतोष्ण शंकुधारी (देवदार, चीड़, स्प्रूस, फ़र) → अल्पाइन (भोजपत्र, बुरांश, फिर घास के मैदान "बुग्याल/मर्ग")।</li>
<li><b>तटीय और दलदली (मैंग्रोव)</b> — सुंदरबन (<b>सुंदरी</b> वृक्ष; रॉयल बंगाल टाइगर), महानदी–गोदावरी–कृष्णा डेल्टा, अंडमान।</li>
</ul>
<p>राष्ट्रीय वन नीति (1988) का लक्ष्य: भौगोलिक क्षेत्र का <b>33%</b> वन/वृक्ष आवरण। राज्यों में मध्य प्रदेश का वन क्षेत्र सबसे बड़ा है।</p>`
    },
    keyPoints: [
      { en: `ICAR — 8 major soil groups; alluvial is the most widespread.`, hi: `ICAR — 8 प्रमुख मृदा समूह; जलोढ़ सबसे विस्तृत।` },
      { en: `Black soil (regur) — from Deccan basalt; self-ploughing; best for cotton; poor in N, P.`, hi: `काली मृदा (रेगुर) — दक्कन बेसाल्ट से; स्वतः जुताई; कपास हेतु श्रेष्ठ; N, P में कमी।` },
      { en: `Red colour = iron oxide; laterite = leaching under heavy rain and high temperature.`, hi: `लाल रंग = लौह ऑक्साइड; लैटेराइट = भारी वर्षा और उच्च तापमान में निक्षालन।` },
      { en: `Saline/alkaline soils (reh, kallar, usar) reclaimed with gypsum.`, hi: `लवणीय/क्षारीय मृदा (रेह, कल्लर, ऊसर) जिप्सम से सुधारी जाती है।` },
      { en: `Laterite soil suits cashew; hardens into bricks.`, hi: `लैटेराइट मृदा काजू हेतु उपयुक्त; कठोर होकर ईंट बनती है।` },
      { en: `Tropical deciduous forests are most widespread; sal and teak are typical.`, hi: `उष्णकटिबंधीय पर्णपाती वन सबसे विस्तृत; साल और सागौन प्रमुख।` },
      { en: `Sundarbans mangroves — sundari tree; Forest Policy 1988 target 33%.`, hi: `सुंदरबन मैंग्रोव — सुंदरी वृक्ष; वन नीति 1988 का लक्ष्य 33%।` }
    ],
    example: {
      en: `The cotton belt of Vidarbha (Maharashtra) and Malwa (MP) lies on black regur soil; deep cracks in summer let air reach lower layers — the "self-ploughing" quality farmers rely on.`,
      hi: `विदर्भ (महाराष्ट्र) और मालवा (म.प्र.) की कपास पट्टी काली रेगुर मृदा पर है; गर्मियों की गहरी दरारें निचली परतों तक वायु पहुँचाती हैं — यही "स्वतः जुताई" गुण है जिस पर किसान निर्भर करते हैं।`
    },
    table: {
      title: 'Soils of India — key features',
      head: ['Soil', 'Parent material / process', 'Rich in', 'Poor in', 'Crops / use'],
      rows: [
        ['Alluvial', 'River deposits', 'Potash', 'N, P', 'Rice, wheat, sugarcane'],
        ['Black (regur)', 'Deccan basalt', 'Iron, lime, Mg, potash', 'N, P, humus', 'Cotton, soybean, jowar'],
        ['Red & yellow', 'Granite, gneiss', 'Iron oxide', 'N, P, humus', 'Millets, pulses, groundnut'],
        ['Laterite', 'Leaching', 'Iron & aluminium oxides', 'N, lime, humus', 'Cashew, tea; bricks'],
        ['Arid', 'Desert sand', 'Salts', 'Humus, water', 'Bajra with irrigation'],
        ['Saline/alkaline', 'Poor drainage, over-irrigation', 'Salts (Na)', 'N, Ca', 'Reclaim with gypsum'],
        ['Peaty/marshy', 'Waterlogging', 'Organic matter', '—', 'Rice (after drainage)']
      ]
    },
    trick: {
      en: `"Black = Basalt = Bale of cotton" (three B's). "Laterite = Leached by Lots of rain". "Saline = Sprinkle gypsum".`,
      hi: `"काली = बेसाल्ट = कपास की गाँठ"। "लैटेराइट = लगातार वर्षा से लीच"। "लवणीय = जिप्सम छिड़को"।`
    },
    mindmap: { label: 'Soils & Vegetation', children: [
      { label: 'ICAR 8 soils', children: [ { label: 'Alluvial — widest' }, { label: 'Black — cotton' }, { label: 'Laterite — leaching' }, { label: 'Saline — gypsum' } ] },
      { label: 'Forests', children: [ { label: 'Evergreen >200 cm' }, { label: 'Deciduous — sal, teak' }, { label: 'Thorn <70 cm' }, { label: 'Mangrove — sundari' } ] }
    ] },
    asked: {
      en: `Match soil–characteristic/crop, A–R on black soil's moisture retention or laterite formation, forest type–rainfall, "which is NOT a feature of black soil".`,
      hi: `मृदा–विशेषता/फ़सल मिलान, काली मृदा की नमी धारण या लैटेराइट निर्माण पर अभिकथन–कारण, वन प्रकार–वर्षा, "कौन काली मृदा की विशेषता नहीं है"।`
    },
    answer: {
      en: `<p><b>Intro:</b> Soil is the product of parent rock, climate, relief, organisms and time; India's diversity of these gives diverse soils.</p>
<p><b>1. Classification:</b> ICAR's 8 groups (and NBSS&LUP / USDA taxonomy briefly).</p>
<p><b>2. Description:</b> each soil — distribution, formation, properties, crops (use the table).</p>
<p><b>3. Soil problems:</b> erosion (gullies of Chambal), salinity, waterlogging, nutrient depletion; conservation methods.</p>
<p><b>4. Natural vegetation:</b> types linked to rainfall and altitude; forest cover and policy.</p>
<p><b>Map:</b> soil map of India; forest types map.</p>
<p><b>Conclusion:</b> Soil and forest health underpin food security and ecological balance; Soil Health Card and afforestation are key.</p>`,
      hi: `<p><b>भूमिका:</b> मृदा मूल चट्टान, जलवायु, उच्चावच, जीवों और समय का परिणाम है; भारत में इनकी विविधता से विविध मृदाएँ बनी हैं।</p>
<p><b>1. वर्गीकरण:</b> ICAR के 8 समूह (और संक्षेप में NBSS&LUP / USDA वर्गीकरण)।</p>
<p><b>2. विवरण:</b> प्रत्येक मृदा — वितरण, निर्माण, गुण, फ़सलें (तालिका का उपयोग करें)।</p>
<p><b>3. मृदा समस्याएँ:</b> अपरदन (चंबल के बीहड़), लवणता, जलभराव, पोषक तत्व ह्रास; संरक्षण विधियाँ।</p>
<p><b>4. प्राकृतिक वनस्पति:</b> वर्षा और ऊँचाई से जुड़े प्रकार; वन आवरण और नीति।</p>
<p><b>मानचित्र:</b> भारत का मृदा मानचित्र; वन प्रकार मानचित्र।</p>
<p><b>निष्कर्ष:</b> मृदा और वन का स्वास्थ्य खाद्य सुरक्षा और पारिस्थितिक संतुलन का आधार है; मृदा स्वास्थ्य कार्ड और वनीकरण प्रमुख हैं।</p>`
    }
  },
  /* ---------- t5 ---------- */
  {
    id: 'g10-t5',
    title: { en: `Mineral and Energy Resources and Belts`, hi: `खनिज एवं ऊर्जा संसाधन तथा पेटियाँ` },
    concept: {
      en: `<p>Most minerals occur in the old crystalline rocks of the Peninsula; coal in Gondwana basins; petroleum in sedimentary basins. Main mineral belts (NCERT): <b>North-eastern Plateau</b> (Chotanagpur, Odisha plateau — richest), <b>South-western Plateau</b> (Karnataka, Goa — iron, bauxite), <b>North-western</b> (Aravalli, Rajasthan — copper, zinc, building stones).</p>
<p><b>Metallic minerals</b></p>
<ul>
<li><b>Iron ore</b> (haematite, magnetite): Odisha–Jharkhand belt (<b>Noamundi, Gua</b> — Jharkhand; <b>Badampahar</b> (Mayurbhanj), Kendujhar — Odisha); Durg–Bastar–Chandrapur belt (<b>Bailadila</b>, Dalli-Rajhara — Chhattisgarh); Ballari–Chitradurga–Chikkamagaluru–Tumakuru belt (<b>Kudremukh</b> — Karnataka); Maharashtra–Goa belt (export via Marmagao).</li>
<li><b>Manganese</b>: Odisha, Karnataka, Madhya Pradesh (<b>Balaghat</b>), Maharashtra (Nagpur–Bhandara).</li>
<li><b>Bauxite</b>: Odisha (<b>Panchpatmali, Koraput</b> — NALCO), Jharkhand (Lohardaga), Gujarat, Chhattisgarh, MP.</li>
<li><b>Copper</b>: Jharkhand (Singhbhum), MP (<b>Malanjkhand</b>, Balaghat), Rajasthan (<b>Khetri</b>).</li>
<li><b>Lead–zinc</b>: Rajasthan (<b>Zawar</b> near Udaipur, Rampura Agucha).</li>
<li><b>Gold</b>: Karnataka (<b>Hutti</b>; Kolar Gold Fields, now closed).</li>
<li><b>Mica</b>: Jharkhand (<b>Koderma</b>–Gaya–Hazaribagh belt), Andhra Pradesh (Nellore), Rajasthan.</li>
</ul>
<p><b>Energy</b></p>
<ul>
<li><b>Coal</b>: about 98% is <b>Gondwana</b> coal — Damodar valley (<b>Jharia</b> — largest coking coal field, Raniganj, Bokaro, Giridih, Karanpura), Son valley (<b>Singrauli</b>), Mahanadi (<b>Talcher</b>, Ib), Godavari (<b>Singareni</b>), Wardha. <b>Tertiary</b> coal — Assam (Makum), Meghalaya, Arunachal. <b>Lignite</b> — <b>Neyveli</b> (Tamil Nadu), Gujarat, Rajasthan.</li>
<li><b>Petroleum</b>: <b>Digboi</b> (Assam; refinery 1901 — oldest), Naharkatiya, Moran; <b>Mumbai High</b> (offshore; discovered 1974); Ankleshwar and Kalol (Gujarat); Krishna–Godavari basin; Barmer (Rajasthan).</li>
<li><b>Nuclear</b>: <b>Tarapur</b> (Maharashtra, 1969 — first), Rawatbhata (Rajasthan), Kalpakkam (Tamil Nadu), Narora (UP), Kakrapar (Gujarat), Kaiga (Karnataka), Kudankulam (Tamil Nadu). Uranium — <b>Jaduguda</b> (Jharkhand); thorium — <b>monazite</b> sands of the Kerala coast.</li>
<li><b>Renewables</b>: wind (Tamil Nadu, Gujarat), solar (Rajasthan — Bhadla), small hydro, biomass.</li>
</ul>`,
      hi: `<p>अधिकांश खनिज प्रायद्वीप की प्राचीन क्रिस्टलीय चट्टानों में; कोयला गोंडवाना बेसिनों में; पेट्रोलियम अवसादी बेसिनों में मिलता है। मुख्य खनिज पेटियाँ (NCERT): <b>उत्तर-पूर्वी पठार</b> (छोटानागपुर, ओडिशा पठार — सबसे समृद्ध), <b>दक्षिण-पश्चिमी पठार</b> (कर्नाटक, गोवा — लोहा, बॉक्साइट), <b>उत्तर-पश्चिमी</b> (अरावली, राजस्थान — ताँबा, जस्ता, भवन पत्थर)।</p>
<p><b>धात्विक खनिज</b></p>
<ul>
<li><b>लौह अयस्क</b> (हेमेटाइट, मैग्नेटाइट): ओडिशा–झारखंड पेटी (<b>नोवामुंडी, गुआ</b> — झारखंड; <b>बादामपहाड़</b> (मयूरभंज), केंदुझर — ओडिशा); दुर्ग–बस्तर–चंद्रपुर पेटी (<b>बैलाडीला</b>, दल्ली-राजहरा — छत्तीसगढ़); बल्लारी–चित्रदुर्ग–चिक्कमगलुरु–तुमकुरु पेटी (<b>कुद्रेमुख</b> — कर्नाटक); महाराष्ट्र–गोवा पेटी (मरमागाओ से निर्यात)।</li>
<li><b>मैंगनीज़</b>: ओडिशा, कर्नाटक, मध्य प्रदेश (<b>बालाघाट</b>), महाराष्ट्र (नागपुर–भंडारा)।</li>
<li><b>बॉक्साइट</b>: ओडिशा (<b>पंचपटमाली, कोरापुट</b> — NALCO), झारखंड (लोहरदगा), गुजरात, छत्तीसगढ़, म.प्र.।</li>
<li><b>ताँबा</b>: झारखंड (सिंहभूम), म.प्र. (<b>मलांजखंड</b>, बालाघाट), राजस्थान (<b>खेतड़ी</b>)।</li>
<li><b>सीसा–जस्ता</b>: राजस्थान (उदयपुर के पास <b>ज़ावर</b>, रामपुरा आगुचा)।</li>
<li><b>सोना</b>: कर्नाटक (<b>हट्टी</b>; कोलार गोल्ड फ़ील्ड्स, अब बंद)।</li>
<li><b>अभ्रक</b>: झारखंड (<b>कोडरमा</b>–गया–हज़ारीबाग पेटी), आंध्र प्रदेश (नेल्लोर), राजस्थान।</li>
</ul>
<p><b>ऊर्जा</b></p>
<ul>
<li><b>कोयला</b>: लगभग 98% <b>गोंडवाना</b> कोयला — दामोदर घाटी (<b>झरिया</b> — सबसे बड़ा कोकिंग कोयला क्षेत्र, रानीगंज, बोकारो, गिरिडीह, करनपुरा), सोन घाटी (<b>सिंगरौली</b>), महानदी (<b>तालचेर</b>, ईब), गोदावरी (<b>सिंगरेनी</b>), वर्धा। <b>टर्शियरी</b> कोयला — असम (माकुम), मेघालय, अरुणाचल। <b>लिग्नाइट</b> — <b>नेवेली</b> (तमिलनाडु), गुजरात, राजस्थान।</li>
<li><b>पेट्रोलियम</b>: <b>डिगबोई</b> (असम; रिफ़ाइनरी 1901 — सबसे पुरानी), नहरकटिया, मोरान; <b>मुंबई हाई</b> (अपतटीय; 1974 में खोज); अंकलेश्वर और कलोल (गुजरात); कृष्णा–गोदावरी बेसिन; बाड़मेर (राजस्थान)।</li>
<li><b>परमाणु</b>: <b>तारापुर</b> (महाराष्ट्र, 1969 — पहला), रावतभाटा (राजस्थान), कलपक्कम (तमिलनाडु), नरोरा (उ.प्र.), काकरापार (गुजरात), कैगा (कर्नाटक), कुडनकुलम (तमिलनाडु)। यूरेनियम — <b>जादूगुड़ा</b> (झारखंड); थोरियम — केरल तट की <b>मोनाज़ाइट</b> रेत।</li>
<li><b>नवीकरणीय</b>: पवन (तमिलनाडु, गुजरात), सौर (राजस्थान — भड़ला), लघु जलविद्युत, जैव-ईंधन।</li>
</ul>`
    },
    keyPoints: [
      { en: `Bailadila — iron ore, Chhattisgarh; Kudremukh — iron ore, Karnataka; Noamundi — Jharkhand.`, hi: `बैलाडीला — लौह अयस्क, छत्तीसगढ़; कुद्रेमुख — लौह अयस्क, कर्नाटक; नोवामुंडी — झारखंड।` },
      { en: `Malanjkhand (MP) and Khetri (Rajasthan) — copper; Zawar (Rajasthan) — lead-zinc.`, hi: `मलांजखंड (म.प्र.) और खेतड़ी (राजस्थान) — ताँबा; ज़ावर (राजस्थान) — सीसा-जस्ता।` },
      { en: `Panchpatmali (Koraput, Odisha) — bauxite; Koderma (Jharkhand) — mica; Balaghat — manganese & copper.`, hi: `पंचपटमाली (कोरापुट, ओडिशा) — बॉक्साइट; कोडरमा (झारखंड) — अभ्रक; बालाघाट — मैंगनीज़ और ताँबा।` },
      { en: `About 98% of coal is Gondwana; Jharia — largest coking coal field; Neyveli — lignite.`, hi: `लगभग 98% कोयला गोंडवाना; झरिया — सबसे बड़ा कोकिंग कोयला क्षेत्र; नेवेली — लिग्नाइट।` },
      { en: `Digboi refinery (1901) oldest; Mumbai High discovered 1974.`, hi: `डिगबोई रिफ़ाइनरी (1901) सबसे पुरानी; मुंबई हाई की खोज 1974।` },
      { en: `Tarapur (1969) — first nuclear power station; Jaduguda — uranium; monazite (Kerala) — thorium.`, hi: `तारापुर (1969) — पहला परमाणु बिजलीघर; जादूगुड़ा — यूरेनियम; मोनाज़ाइट (केरल) — थोरियम।` },
      { en: `Hutti (Karnataka) — gold.`, hi: `हट्टी (कर्नाटक) — सोना।` }
    ],
    example: {
      en: `Jamshedpur's steel plant (Jharkhand) was located where Noamundi–Gua iron ore, Jharia coking coal and the Subarnarekha river water could be brought together cheaply — a textbook example of raw-material orientation.`,
      hi: `जमशेदपुर (झारखंड) का इस्पात संयंत्र वहाँ स्थापित हुआ जहाँ नोवामुंडी–गुआ का लौह अयस्क, झरिया का कोकिंग कोयला और सुवर्णरेखा नदी का जल सस्ते में एक साथ लाए जा सकते थे — कच्चे माल अभिमुखता का पाठ्यपुस्तकीय उदाहरण।`
    },
    table: {
      title: 'Mine / field — mineral — state',
      head: ['Mine / field', 'Mineral', 'State'],
      rows: [
        ['Bailadila', 'Iron ore', 'Chhattisgarh'],
        ['Kudremukh', 'Iron ore', 'Karnataka'],
        ['Noamundi, Gua', 'Iron ore', 'Jharkhand'],
        ['Badampahar', 'Iron ore', 'Odisha'],
        ['Panchpatmali', 'Bauxite', 'Odisha'],
        ['Malanjkhand', 'Copper', 'Madhya Pradesh'],
        ['Khetri', 'Copper', 'Rajasthan'],
        ['Zawar', 'Lead–zinc', 'Rajasthan'],
        ['Koderma', 'Mica', 'Jharkhand'],
        ['Hutti', 'Gold', 'Karnataka'],
        ['Jharia', 'Coking coal', 'Jharkhand'],
        ['Singareni', 'Coal', 'Telangana'],
        ['Talcher', 'Coal', 'Odisha'],
        ['Neyveli', 'Lignite', 'Tamil Nadu'],
        ['Digboi', 'Petroleum', 'Assam'],
        ['Jaduguda', 'Uranium', 'Jharkhand']
      ]
    },
    trick: {
      en: `"Bailadila = Bastar's Iron Dil (heart)". "Khetri — Copper Kettle". "Zawar — Zinc". "Koderma — Mica capital". "Neyveli — Never black, brown coal (lignite)".`,
      hi: `"बैलाडीला = बस्तर का लोहे का दिल"। "खेतड़ी — ताँबे की केतली"। "ज़ावर — ज़िंक (जस्ता)"। "कोडरमा — अभ्रक की राजधानी"। "नेवेली — भूरा कोयला (लिग्नाइट)"।`
    },
    mindmap: { label: 'Minerals & Energy', children: [
      { label: 'Metallic', children: [ { label: 'Iron — Bailadila, Kudremukh' }, { label: 'Copper — Khetri, Malanjkhand' }, { label: 'Bauxite — Koraput' } ] },
      { label: 'Coal', children: [ { label: 'Gondwana — Jharia' }, { label: 'Tertiary — Assam' }, { label: 'Lignite — Neyveli' } ] },
      { label: 'Oil & gas', children: [ { label: 'Digboi 1901' }, { label: 'Mumbai High 1974' } ] },
      { label: 'Nuclear', children: [ { label: 'Tarapur 1969' }, { label: 'Jaduguda — U' } ] }
    ] },
    asked: {
      en: `Match mine–mineral–state (most frequent), chronology (Digboi → Tarapur → Mumbai High), "which pair is NOT correctly matched", coal types and fields.`,
      hi: `खदान–खनिज–राज्य मिलान (सबसे अधिक), कालक्रम (डिगबोई → तारापुर → मुंबई हाई), "कौन-सा युग्म सही सुमेलित नहीं है", कोयले के प्रकार और क्षेत्र।`
    },
    answer: {
      en: `<p><b>Intro:</b> India is rich in iron ore, coal, bauxite and manganese but deficient in petroleum, copper and some non-ferrous minerals.</p>
<p><b>1. Geological basis and mineral belts:</b> Dharwar, Gondwana, Tertiary; three belts.</p>
<p><b>2. Metallic minerals:</b> iron, manganese, bauxite, copper — distribution with mines.</p>
<p><b>3. Energy resources:</b> coal (Gondwana vs Tertiary), petroleum and gas, nuclear, hydro, renewables.</p>
<p><b>4. Problems and conservation:</b> import dependence, mining impacts on tribal areas, sustainable mining, energy transition.</p>
<p><b>Map:</b> India showing iron ore belts, coal fields, oil fields and nuclear plants.</p>
<p><b>Conclusion:</b> Planned use and diversification to renewables are essential for energy security.</p>`,
      hi: `<p><b>भूमिका:</b> भारत लौह अयस्क, कोयला, बॉक्साइट और मैंगनीज़ में समृद्ध है, पर पेट्रोलियम, ताँबा और कुछ अलौह खनिजों में कमी है।</p>
<p><b>1. भूवैज्ञानिक आधार और खनिज पेटियाँ:</b> धारवाड़, गोंडवाना, टर्शियरी; तीन पेटियाँ।</p>
<p><b>2. धात्विक खनिज:</b> लोहा, मैंगनीज़, बॉक्साइट, ताँबा — खदानों सहित वितरण।</p>
<p><b>3. ऊर्जा संसाधन:</b> कोयला (गोंडवाना बनाम टर्शियरी), पेट्रोलियम और गैस, परमाणु, जलविद्युत, नवीकरणीय।</p>
<p><b>4. समस्याएँ और संरक्षण:</b> आयात निर्भरता, जनजातीय क्षेत्रों पर खनन प्रभाव, सतत खनन, ऊर्जा संक्रमण।</p>
<p><b>मानचित्र:</b> लौह अयस्क पेटियाँ, कोयला क्षेत्र, तेल क्षेत्र और परमाणु संयंत्र दिखाता भारत।</p>
<p><b>निष्कर्ष:</b> ऊर्जा सुरक्षा के लिए नियोजित उपयोग और नवीकरणीय की ओर विविधीकरण आवश्यक है।</p>`
    }
  },
  /* ---------- t6 ---------- */
  {
    id: 'g10-t6',
    title: { en: `Agriculture and Agro-climatic Regions`, hi: `कृषि एवं कृषि-जलवायु प्रदेश` },
    concept: {
      en: `<p><b>Cropping seasons</b>: <b>Kharif</b> (sown with the south-west monsoon, June–July; harvested Sept–Oct): rice, maize, jowar, bajra, cotton, groundnut, soybean, jute. <b>Rabi</b> (sown Oct–Dec; harvested March–April): wheat, barley, gram, mustard, peas. <b>Zaid</b> (short summer season between rabi and kharif): watermelon, muskmelon, cucumber, vegetables, fodder.</p>
<p><b>Leading states (well-established)</b>: rice — West Bengal; wheat — Uttar Pradesh; sugarcane — Uttar Pradesh; tea — Assam; coffee — Karnataka; jute — West Bengal; natural rubber — Kerala; bajra — Rajasthan; groundnut — Gujarat.</p>
<p><b>Agricultural revolutions</b>: <b>Green Revolution</b> (mid-1960s) — HYV seeds of wheat (and later rice), fertilisers, irrigation; first in Punjab, Haryana and western UP; associated with <b>M.S. Swaminathan</b> (and Norman Borlaug's dwarf wheat). <b>White Revolution</b> — <b>Operation Flood</b> (from 1970), <b>Verghese Kurien</b>, Amul/NDDB. <b>Blue Revolution</b> — fisheries. <b>Yellow Revolution</b> — oilseeds (Technology Mission on Oilseeds).</p>
<p><b>Planning Commission's 15 agro-climatic regions</b> (1988–89, for the 7th Plan mid-term; based on physiography, soils, climate, water resources):</p>
<ol>
<li>Western Himalayan</li><li>Eastern Himalayan</li><li>Lower Gangetic Plains</li><li>Middle Gangetic Plains</li><li>Upper Gangetic Plains</li><li>Trans-Gangetic Plains</li><li>Eastern Plateau & Hills</li><li>Central Plateau & Hills</li><li>Western Plateau & Hills</li><li>Southern Plateau & Hills</li><li>East Coast Plains & Hills</li><li>West Coast Plains & Ghats</li><li>Gujarat Plains & Hills</li><li>Western Dry Region</li><li>Islands Region</li>
</ol>
<p>Other schemes: ICAR's National Agricultural Research Project — <b>127 agro-climatic zones</b>; NBSS&LUP — <b>20 agro-ecological regions</b>.</p>
<p><b>Concepts</b>: cropping intensity = (gross cropped area ÷ net sown area) × 100; crop diversification; agricultural efficiency and crop combination (Weaver's method, 1954); dry-land farming; problems — small holdings, low productivity, water stress, soil degradation.</p>`,
      hi: `<p><b>फ़सल ऋतुएँ</b>: <b>खरीफ़</b> (दक्षिण-पश्चिम मानसून के साथ जून–जुलाई में बुआई; सितंबर–अक्टूबर में कटाई): चावल, मक्का, ज्वार, बाजरा, कपास, मूँगफली, सोयाबीन, जूट। <b>रबी</b> (अक्टूबर–दिसंबर में बुआई; मार्च–अप्रैल में कटाई): गेहूँ, जौ, चना, सरसों, मटर। <b>ज़ायद</b> (रबी और खरीफ़ के बीच छोटी ग्रीष्म ऋतु): तरबूज़, खरबूज़ा, खीरा, सब्ज़ियाँ, चारा।</p>
<p><b>अग्रणी राज्य (सुस्थापित)</b>: चावल — पश्चिम बंगाल; गेहूँ — उत्तर प्रदेश; गन्ना — उत्तर प्रदेश; चाय — असम; कॉफ़ी — कर्नाटक; जूट — पश्चिम बंगाल; प्राकृतिक रबर — केरल; बाजरा — राजस्थान; मूँगफली — गुजरात।</p>
<p><b>कृषि क्रांतियाँ</b>: <b>हरित क्रांति</b> (1960 के दशक का मध्य) — गेहूँ (और बाद में चावल) के उच्च उपज बीज (HYV), उर्वरक, सिंचाई; पहले पंजाब, हरियाणा और पश्चिमी उ.प्र. में; <b>एम.एस. स्वामीनाथन</b> (और नॉर्मन बोरलॉग के बौने गेहूँ) से संबद्ध। <b>श्वेत क्रांति</b> — <b>ऑपरेशन फ़्लड</b> (1970 से), <b>वर्गीज़ कुरियन</b>, अमूल/NDDB। <b>नीली क्रांति</b> — मत्स्य पालन। <b>पीली क्रांति</b> — तिलहन (तिलहन प्रौद्योगिकी मिशन)।</p>
<p><b>योजना आयोग के 15 कृषि-जलवायु प्रदेश</b> (1988–89, सातवीं योजना के मध्यावधि हेतु; भू-आकृति, मृदा, जलवायु, जल संसाधन पर आधारित):</p>
<ol>
<li>पश्चिमी हिमालयी</li><li>पूर्वी हिमालयी</li><li>निम्न गंगा मैदान</li><li>मध्य गंगा मैदान</li><li>ऊपरी गंगा मैदान</li><li>ट्रांस-गंगा मैदान</li><li>पूर्वी पठार और पहाड़ियाँ</li><li>मध्य पठार और पहाड़ियाँ</li><li>पश्चिमी पठार और पहाड़ियाँ</li><li>दक्षिणी पठार और पहाड़ियाँ</li><li>पूर्वी तटीय मैदान और पहाड़ियाँ</li><li>पश्चिमी तटीय मैदान और घाट</li><li>गुजरात मैदान और पहाड़ियाँ</li><li>पश्चिमी शुष्क प्रदेश</li><li>द्वीप प्रदेश</li>
</ol>
<p>अन्य योजनाएँ: ICAR की राष्ट्रीय कृषि अनुसंधान परियोजना — <b>127 कृषि-जलवायु क्षेत्र</b>; NBSS&LUP — <b>20 कृषि-पारिस्थितिक प्रदेश</b>।</p>
<p><b>संकल्पनाएँ</b>: शस्य गहनता = (सकल फ़सल क्षेत्र ÷ शुद्ध बोया क्षेत्र) × 100; फ़सल विविधीकरण; कृषि दक्षता और शस्य संयोजन (वीवर विधि, 1954); शुष्क भूमि कृषि; समस्याएँ — छोटी जोतें, कम उत्पादकता, जल संकट, मृदा क्षरण।</p>`
    },
    keyPoints: [
      { en: `Kharif: rice, cotton, maize, jowar, bajra, soybean; Rabi: wheat, barley, gram, mustard; Zaid: melons, vegetables.`, hi: `खरीफ़: चावल, कपास, मक्का, ज्वार, बाजरा, सोयाबीन; रबी: गेहूँ, जौ, चना, सरसों; ज़ायद: तरबूज़-खरबूज़, सब्ज़ियाँ।` },
      { en: `Tea — Assam; coffee — Karnataka; rubber — Kerala; jute — West Bengal; wheat & sugarcane — UP.`, hi: `चाय — असम; कॉफ़ी — कर्नाटक; रबर — केरल; जूट — पश्चिम बंगाल; गेहूँ और गन्ना — उ.प्र.।` },
      { en: `Planning Commission: 15 agro-climatic regions (1988–89).`, hi: `योजना आयोग: 15 कृषि-जलवायु प्रदेश (1988–89)।` },
      { en: `ICAR (NARP): 127 agro-climatic zones; NBSS&LUP: 20 agro-ecological regions.`, hi: `ICAR (NARP): 127 कृषि-जलवायु क्षेत्र; NBSS&LUP: 20 कृषि-पारिस्थितिक प्रदेश।` },
      { en: `Green Revolution — M.S. Swaminathan; White Revolution (Operation Flood) — Verghese Kurien.`, hi: `हरित क्रांति — एम.एस. स्वामीनाथन; श्वेत क्रांति (ऑपरेशन फ़्लड) — वर्गीज़ कुरियन।` },
      { en: `Cropping intensity = GCA/NSA × 100.`, hi: `शस्य गहनता = सकल फ़सल क्षेत्र/शुद्ध बोया क्षेत्र × 100।` },
      { en: `Crop combination method — J.C. Weaver (1954).`, hi: `शस्य संयोजन विधि — जे.सी. वीवर (1954)।` }
    ],
    example: {
      en: `A farmer with 2 ha net sown area who grows rice in kharif on 2 ha and wheat in rabi on 2 ha has gross cropped area 4 ha → cropping intensity = 4/2 × 100 = 200% — typical of irrigated Punjab.`,
      hi: `2 हेक्टेयर शुद्ध बोए क्षेत्र वाला किसान जो खरीफ़ में 2 हेक्टेयर पर चावल और रबी में 2 हेक्टेयर पर गेहूँ उगाता है, उसका सकल फ़सल क्षेत्र 4 हेक्टेयर है → शस्य गहनता = 4/2 × 100 = 200% — सिंचित पंजाब की विशेषता।`
    },
    table: {
      title: 'Crop seasons at a glance',
      head: ['Season', 'Sowing', 'Harvest', 'Main crops'],
      rows: [
        ['Kharif', 'June–July', 'Sept–Oct', 'Rice, maize, cotton, jowar, bajra, groundnut, soybean, jute'],
        ['Rabi', 'Oct–Dec', 'March–April', 'Wheat, barley, gram, mustard, peas'],
        ['Zaid', 'March', 'June', 'Watermelon, muskmelon, cucumber, vegetables, fodder']
      ]
    },
    trick: {
      en: `15 regions: "2 Himalayas, 4 Gangas, 4 Plateaus, 2 Coasts, then Gujarat, Dry West, Islands" (2+4+4+2+3 = 15). "Rabi = Rabbit in winter eating Wheat".`,
      hi: `15 प्रदेश: "2 हिमालय, 4 गंगा, 4 पठार, 2 तट, फिर गुजरात, शुष्क पश्चिम, द्वीप" (2+4+4+2+3 = 15)। "रबी = सर्दी की गेहूँ"।`
    },
    mindmap: { label: 'Agriculture', children: [
      { label: 'Seasons', children: [ { label: 'Kharif — rice' }, { label: 'Rabi — wheat' }, { label: 'Zaid — melons' } ] },
      { label: 'Revolutions', children: [ { label: 'Green — Swaminathan' }, { label: 'White — Kurien' } ] },
      { label: 'Regions', children: [ { label: 'Planning Comm. — 15' }, { label: 'ICAR — 127 zones' }, { label: 'NBSS&LUP — 20 AERs' } ] }
    ] },
    asked: {
      en: `Match crop–leading state, crop–season, number of agro-climatic regions/zones, "which is NOT one of the 15 regions", revolution–person.`,
      hi: `फ़सल–अग्रणी राज्य, फ़सल–ऋतु मिलान, कृषि-जलवायु प्रदेशों/क्षेत्रों की संख्या, "कौन 15 प्रदेशों में नहीं है", क्रांति–व्यक्ति।`
    },
    answer: {
      en: `<p><b>Intro:</b> Agriculture employs a large part of India's workforce; regionalisation helps plan it according to local conditions.</p>
<p><b>1. Bases of agro-climatic regionalisation:</b> climate, soils, relief, water.</p>
<p><b>2. Planning Commission's 15 regions:</b> list with key features (e.g. Trans-Gangetic — wheat–rice, high irrigation; Western Dry — bajra, pastoralism).</p>
<p><b>3. Other schemes:</b> ICAR 127 zones, NBSS&LUP 20 AERs.</p>
<p><b>4. Strategy:</b> region-specific crops, water management, diversification.</p>
<p><b>Map:</b> India showing the 15 agro-climatic regions.</p>
<p><b>Conclusion:</b> Agro-climatic planning promotes sustainable, regionally balanced agricultural growth.</p>`,
      hi: `<p><b>भूमिका:</b> कृषि भारत की कार्यशक्ति के बड़े भाग को रोज़गार देती है; प्रादेशीकरण इसे स्थानीय परिस्थितियों के अनुसार नियोजित करने में सहायक है।</p>
<p><b>1. कृषि-जलवायु प्रादेशीकरण के आधार:</b> जलवायु, मृदा, उच्चावच, जल।</p>
<p><b>2. योजना आयोग के 15 प्रदेश:</b> मुख्य विशेषताओं सहित सूची (जैसे ट्रांस-गंगा — गेहूँ–चावल, उच्च सिंचाई; पश्चिमी शुष्क — बाजरा, पशुपालन)।</p>
<p><b>3. अन्य योजनाएँ:</b> ICAR 127 क्षेत्र, NBSS&LUP 20 कृषि-पारिस्थितिक प्रदेश।</p>
<p><b>4. रणनीति:</b> प्रदेश-विशिष्ट फ़सलें, जल प्रबंधन, विविधीकरण।</p>
<p><b>मानचित्र:</b> 15 कृषि-जलवायु प्रदेश दिखाता भारत।</p>
<p><b>निष्कर्ष:</b> कृषि-जलवायु नियोजन सतत और प्रादेशिक रूप से संतुलित कृषि विकास को बढ़ावा देता है।</p>`
    }
  },
  /* ---------- t7 ---------- */
  {
    id: 'g10-t7',
    title: { en: `Industries and Industrial Regions`, hi: `उद्योग एवं औद्योगिक प्रदेश` },
    concept: {
      en: `<p><b>Location factors</b>: raw material, power, market, labour, capital, transport, government policy (Weber's least-cost theory explains many cases).</p>
<ul>
<li><b>Cotton textiles</b> — first successful mill at <b>Mumbai (1854)</b>; early concentration in Mumbai and Ahmedabad ("Manchester of India") because of black-soil cotton, humid climate, port, capital. Later spread to Coimbatore, Kanpur, Indore, Solapur etc.</li>
<li><b>Jute</b> — first mill at <b>Rishra (1855)</b> near Kolkata; concentrated along the <b>Hugli</b> (raw jute from the Ganga–Brahmaputra delta, water, cheap labour, port).</li>
<li><b>Iron & steel</b> — <b>TISCO, Jamshedpur (1907)</b>, private; IISCO (Burnpur–Kulti); Visvesvaraya (Bhadravati). Public sector plants with foreign help: <b>Bhilai</b> (USSR), <b>Rourkela</b> (West Germany), <b>Durgapur</b> (UK), <b>Bokaro</b> (USSR); later Visakhapatnam (coastal, first shore-based), Salem, Vijayanagar. Most lie in the Chotanagpur region near coal and iron ore.</li>
<li><b>Sugar</b> — UP and Maharashtra lead; shift towards the south (higher sucrose, longer crushing season, cooperatives).</li>
<li><b>Petrochemicals & refining</b> — Jamnagar (Gujarat), Mumbai, Vadodara; <b>IT / software</b> — Bengaluru, Hyderabad, Pune, Chennai, NCR.</li>
</ul>
<p><b>Major industrial regions (NCERT)</b>: (1) Mumbai–Pune, (2) Hugli, (3) Bengaluru–Tamil Nadu, (4) Gujarat, (5) Chotanagpur, (6) Visakhapatnam–Guntur, (7) Gurugram–Delhi–Meerut, (8) Kollam–Thiruvananthapuram. Policy milestones: Industrial Policy Resolutions 1948 and 1956; New Industrial Policy <b>1991</b> (liberalisation, privatisation, globalisation); SEZs; Make in India (2014).</p>`,
      hi: `<p><b>अवस्थिति कारक</b>: कच्चा माल, शक्ति, बाज़ार, श्रम, पूँजी, परिवहन, सरकारी नीति (वेबर का न्यूनतम-लागत सिद्धांत अनेक उदाहरण समझाता है)।</p>
<ul>
<li><b>सूती वस्त्र</b> — पहली सफल मिल <b>मुंबई (1854)</b> में; प्रारंभिक संकेंद्रण मुंबई और अहमदाबाद ("भारत का मैनचेस्टर") में — काली मृदा का कपास, आर्द्र जलवायु, पत्तन, पूँजी। बाद में कोयंबटूर, कानपुर, इंदौर, सोलापुर आदि में फैला।</li>
<li><b>जूट</b> — पहली मिल कोलकाता के पास <b>रिशरा (1855)</b> में; <b>हुगली</b> के किनारे संकेंद्रित (गंगा–ब्रह्मपुत्र डेल्टा का कच्चा जूट, जल, सस्ता श्रम, पत्तन)।</li>
<li><b>लोहा और इस्पात</b> — <b>टिस्को, जमशेदपुर (1907)</b>, निजी; इस्को (बर्नपुर–कुल्टी); विश्वेश्वरैया (भद्रावती)। विदेशी सहायता से सार्वजनिक क्षेत्र के संयंत्र: <b>भिलाई</b> (सोवियत संघ), <b>राउरकेला</b> (पश्चिम जर्मनी), <b>दुर्गापुर</b> (ब्रिटेन), <b>बोकारो</b> (सोवियत संघ); बाद में विशाखापत्तनम (तटीय, पहला तट-आधारित), सेलम, विजयनगर। अधिकांश छोटानागपुर क्षेत्र में कोयला और लौह अयस्क के पास।</li>
<li><b>चीनी</b> — उ.प्र. और महाराष्ट्र अग्रणी; दक्षिण की ओर स्थानांतरण (अधिक सुक्रोज़, लंबा पेराई काल, सहकारी समितियाँ)।</li>
<li><b>पेट्रो-रसायन और शोधन</b> — जामनगर (गुजरात), मुंबई, वडोदरा; <b>IT / सॉफ़्टवेयर</b> — बेंगलुरु, हैदराबाद, पुणे, चेन्नई, NCR।</li>
</ul>
<p><b>प्रमुख औद्योगिक प्रदेश (NCERT)</b>: (1) मुंबई–पुणे, (2) हुगली, (3) बेंगलुरु–तमिलनाडु, (4) गुजरात, (5) छोटानागपुर, (6) विशाखापत्तनम–गुंटूर, (7) गुरुग्राम–दिल्ली–मेरठ, (8) कोल्लम–तिरुवनंतपुरम। नीतिगत पड़ाव: औद्योगिक नीति प्रस्ताव 1948 और 1956; नई औद्योगिक नीति <b>1991</b> (उदारीकरण, निजीकरण, वैश्वीकरण); SEZ; मेक इन इंडिया (2014)।</p>`
    },
    keyPoints: [
      { en: `First cotton mill — Mumbai 1854; first jute mill — Rishra 1855.`, hi: `पहली सूती मिल — मुंबई 1854; पहली जूट मिल — रिशरा 1855।` },
      { en: `TISCO Jamshedpur — 1907 (private).`, hi: `टिस्को जमशेदपुर — 1907 (निजी)।` },
      { en: `Bhilai & Bokaro — USSR; Rourkela — West Germany; Durgapur — UK.`, hi: `भिलाई और बोकारो — सोवियत संघ; राउरकेला — पश्चिम जर्मनी; दुर्गापुर — ब्रिटेन।` },
      { en: `Ahmedabad — "Manchester of India"; jute industry along the Hugli.`, hi: `अहमदाबाद — "भारत का मैनचेस्टर"; हुगली के किनारे जूट उद्योग।` },
      { en: `Sugar industry shifting south — higher sucrose, longer crushing season.`, hi: `चीनी उद्योग दक्षिण की ओर — अधिक सुक्रोज़, लंबा पेराई काल।` },
      { en: `NCERT lists 8 major industrial regions; New Industrial Policy 1991 = LPG.`, hi: `NCERT 8 प्रमुख औद्योगिक प्रदेश बताती है; नई औद्योगिक नीति 1991 = LPG।` }
    ],
    example: {
      en: `Visakhapatnam steel plant is coast-based: it can import coking coal by sea and export steel, unlike Bhilai which depends on nearby Dalli-Rajhara iron ore and rail-borne coal.`,
      hi: `विशाखापत्तनम इस्पात संयंत्र तट-आधारित है: यह समुद्र मार्ग से कोकिंग कोयला आयात और इस्पात निर्यात कर सकता है, जबकि भिलाई पास के दल्ली-राजहरा लौह अयस्क और रेल से आने वाले कोयले पर निर्भर है।`
    },
    table: {
      title: 'Integrated steel plants',
      head: ['Plant', 'State', 'Collaboration / note'],
      rows: [
        ['TISCO, Jamshedpur', 'Jharkhand', 'Private, 1907'],
        ['Bhilai', 'Chhattisgarh', 'USSR'],
        ['Rourkela', 'Odisha', 'West Germany'],
        ['Durgapur', 'West Bengal', 'United Kingdom'],
        ['Bokaro', 'Jharkhand', 'USSR'],
        ['Visakhapatnam', 'Andhra Pradesh', 'Shore-based'],
        ['Burnpur (IISCO)', 'West Bengal', 'Old private, now SAIL']
      ]
    },
    trick: {
      en: `"Bhilai–Bokaro = B-B = Brothers from Russia"; "Rourkela = R for Rhine (Germany)"; "Durgapur = D for Dover (Britain)".`,
      hi: `"भिलाई–बोकारो = B-B = रूस के भाई"; "राउरकेला = R से राइन (जर्मनी)"; "दुर्गापुर = D से डोवर (ब्रिटेन)"।`
    },
    mindmap: { label: 'Industries', children: [
      { label: 'Agro-based', children: [ { label: 'Cotton — Mumbai 1854' }, { label: 'Jute — Rishra 1855' }, { label: 'Sugar — UP, Maharashtra' } ] },
      { label: 'Steel', children: [ { label: 'TISCO 1907' }, { label: 'Bhilai, Bokaro — USSR' }, { label: 'Rourkela — Germany' }, { label: 'Durgapur — UK' } ] },
      { label: 'Regions', children: [ { label: '8 NCERT regions' } ] }
    ] },
    asked: {
      en: `Match steel plant–collaborating country, chronology (cotton 1854 → jute 1855 → TISCO 1907 → NIP 1991), industry–centre, industrial regions.`,
      hi: `इस्पात संयंत्र–सहयोगी देश मिलान, कालक्रम (सूती 1854 → जूट 1855 → टिस्को 1907 → NIP 1991), उद्योग–केंद्र, औद्योगिक प्रदेश।`
    },
    answer: {
      en: `<p><b>Intro:</b> Industrialisation is central to India's development; location reflects resources, markets and policy.</p>
<p><b>1. Factors of location:</b> physical and human; Weberian ideas.</p>
<p><b>2. Major industries:</b> iron & steel, cotton, jute, sugar, IT — growth, distribution, problems.</p>
<p><b>3. Industrial regions:</b> eight regions with characteristics.</p>
<p><b>4. Policy and trends:</b> 1948, 1956, 1991; SEZs, corridors (DMIC).</p>
<p><b>Map:</b> industrial regions and steel plants.</p>
<p><b>Conclusion:</b> Balanced regional industrial growth and green industry are today's priorities.</p>`,
      hi: `<p><b>भूमिका:</b> औद्योगीकरण भारत के विकास का केंद्र है; अवस्थिति संसाधनों, बाज़ारों और नीति को दर्शाती है।</p>
<p><b>1. अवस्थिति के कारक:</b> भौतिक और मानवीय; वेबर के विचार।</p>
<p><b>2. प्रमुख उद्योग:</b> लोहा-इस्पात, सूती वस्त्र, जूट, चीनी, IT — विकास, वितरण, समस्याएँ।</p>
<p><b>3. औद्योगिक प्रदेश:</b> विशेषताओं सहित आठ प्रदेश।</p>
<p><b>4. नीति और प्रवृत्तियाँ:</b> 1948, 1956, 1991; SEZ, गलियारे (DMIC)।</p>
<p><b>मानचित्र:</b> औद्योगिक प्रदेश और इस्पात संयंत्र।</p>
<p><b>निष्कर्ष:</b> संतुलित प्रादेशिक औद्योगिक विकास और हरित उद्योग आज की प्राथमिकताएँ हैं।</p>`
    }
  },
  /* ---------- t8 ---------- */
  {
    id: 'g10-t8',
    title: { en: `Population: Census 2011 Facts, Growth and Distribution`, hi: `जनसंख्या: जनगणना 2011 के तथ्य, वृद्धि एवं वितरण` },
    concept: {
      en: `<p><b>Census of India</b>: first (non-synchronous) census <b>1872</b>; first synchronous census <b>1881</b>; held every 10 years. <b>Census 2011</b> was the 15th census (7th after Independence).</p>
<p><b>Census 2011 — key figures (India)</b></p>
<ul>
<li>Population: <b>121.09 crore</b> (about 1,210.9 million); decadal growth 2001–11: <b>17.7%</b>.</li>
<li>Density: <b>382</b> persons/km².</li>
<li>Sex ratio: <b>943</b> females per 1,000 males; child sex ratio (0–6 years): <b>919</b>.</li>
<li>Literacy: <b>74.04%</b> (male 82.14%, female 65.46%).</li>
<li>Urban population: about <b>31.1%</b>.</li>
<li>Scheduled Castes about 16.6%, Scheduled Tribes about 8.6% of population.</li>
</ul>
<p><b>State extremes (Census 2011)</b>: most populous — <b>Uttar Pradesh</b>; least populous — <b>Sikkim</b>; highest density — <b>Bihar (1,106)</b>; lowest density — <b>Arunachal Pradesh (17)</b>; highest sex ratio — <b>Kerala (1,084)</b>; lowest sex ratio — <b>Haryana (879)</b>; highest literacy — <b>Kerala (~94%)</b>; lowest literacy — <b>Bihar (~61.8%)</b>; most urbanised large state — <b>Goa (~62%)</b>; least urbanised — <b>Himachal Pradesh (~10%)</b>. Among UTs: highest sex ratio Puducherry, lowest Daman & Diu.</p>
<p><b>Phases of population growth</b> (NCERT): 1901–21 — <b>stagnant</b> (high birth and death rates; <b>1921 is the "year of great divide"</b> — the only decade of negative growth was 1911–21); 1921–51 — steady growth; 1951–81 — <b>population explosion</b> (rapid fall in death rate); 1981–2011 — high but declining growth rate.</p>
<p><b>Concepts</b>: demographic transition (high–high → falling deaths → falling births → low–low); dependency ratio; working population; migration (rural–rural migration is the largest stream, dominated by women due to marriage; Ravenstein's laws); population policy — National Family Planning Programme (1952 — India was among the first countries), National Population Policy 2000 (aim: replacement-level fertility, TFR 2.1).</p>`,
      hi: `<p><b>भारत की जनगणना</b>: पहली (असमकालिक) जनगणना <b>1872</b>; पहली समकालिक जनगणना <b>1881</b>; हर 10 वर्ष में। <b>जनगणना 2011</b> 15वीं जनगणना थी (स्वतंत्रता के बाद 7वीं)।</p>
<p><b>जनगणना 2011 — मुख्य आँकड़े (भारत)</b></p>
<ul>
<li>जनसंख्या: <b>121.09 करोड़</b> (लगभग 1,210.9 मिलियन); दशकीय वृद्धि 2001–11: <b>17.7%</b>।</li>
<li>घनत्व: <b>382</b> व्यक्ति/किमी²।</li>
<li>लिंगानुपात: प्रति 1,000 पुरुषों पर <b>943</b> स्त्रियाँ; शिशु लिंगानुपात (0–6 वर्ष): <b>919</b>।</li>
<li>साक्षरता: <b>74.04%</b> (पुरुष 82.14%, स्त्री 65.46%)।</li>
<li>नगरीय जनसंख्या: लगभग <b>31.1%</b>।</li>
<li>अनुसूचित जातियाँ लगभग 16.6%, अनुसूचित जनजातियाँ लगभग 8.6%।</li>
</ul>
<p><b>राज्यों की चरम स्थितियाँ (जनगणना 2011)</b>: सर्वाधिक जनसंख्या — <b>उत्तर प्रदेश</b>; न्यूनतम — <b>सिक्किम</b>; सर्वाधिक घनत्व — <b>बिहार (1,106)</b>; न्यूनतम घनत्व — <b>अरुणाचल प्रदेश (17)</b>; सर्वाधिक लिंगानुपात — <b>केरल (1,084)</b>; न्यूनतम लिंगानुपात — <b>हरियाणा (879)</b>; सर्वाधिक साक्षरता — <b>केरल (~94%)</b>; न्यूनतम साक्षरता — <b>बिहार (~61.8%)</b>; सर्वाधिक नगरीकृत बड़ा राज्य — <b>गोवा (~62%)</b>; न्यूनतम नगरीकृत — <b>हिमाचल प्रदेश (~10%)</b>। केंद्रशासित प्रदेशों में: सर्वाधिक लिंगानुपात पुदुच्चेरी, न्यूनतम दमन और दीव।</p>
<p><b>जनसंख्या वृद्धि के चरण</b> (NCERT): 1901–21 — <b>स्थिर/रुकी हुई</b> (उच्च जन्म और मृत्यु दर; <b>1921 "महाविभाजन वर्ष"</b> — ऋणात्मक वृद्धि वाला एकमात्र दशक 1911–21); 1921–51 — स्थिर वृद्धि; 1951–81 — <b>जनसंख्या विस्फोट</b> (मृत्यु दर में तेज़ गिरावट); 1981–2011 — ऊँची पर घटती वृद्धि दर।</p>
<p><b>संकल्पनाएँ</b>: जनांकिकीय संक्रमण (उच्च–उच्च → घटती मृत्यु → घटते जन्म → निम्न–निम्न); पराश्रितता अनुपात; कार्यशील जनसंख्या; प्रवास (ग्रामीण–ग्रामीण प्रवास सबसे बड़ी धारा, विवाह के कारण स्त्रियों का प्रभुत्व; रेवेन्स्टीन के नियम); जनसंख्या नीति — राष्ट्रीय परिवार नियोजन कार्यक्रम (1952 — भारत पहले देशों में), राष्ट्रीय जनसंख्या नीति 2000 (लक्ष्य: प्रतिस्थापन-स्तर प्रजनन, TFR 2.1)।</p>`
    },
    keyPoints: [
      { en: `Census 2011: 121.09 crore; growth 17.7%; density 382; sex ratio 943; child sex ratio 919; literacy 74.04%.`, hi: `जनगणना 2011: 121.09 करोड़; वृद्धि 17.7%; घनत्व 382; लिंगानुपात 943; शिशु लिंगानुपात 919; साक्षरता 74.04%।` },
      { en: `Highest density Bihar (1,106); lowest Arunachal (17).`, hi: `सर्वाधिक घनत्व बिहार (1,106); न्यूनतम अरुणाचल (17)।` },
      { en: `Highest sex ratio Kerala (1,084); lowest Haryana (879).`, hi: `सर्वाधिक लिंगानुपात केरल (1,084); न्यूनतम हरियाणा (879)।` },
      { en: `Highest literacy Kerala; lowest Bihar.`, hi: `सर्वाधिक साक्षरता केरल; न्यूनतम बिहार।` },
      { en: `Most urbanised state Goa; least Himachal Pradesh; India ~31% urban.`, hi: `सर्वाधिक नगरीकृत राज्य गोवा; न्यूनतम हिमाचल प्रदेश; भारत ~31% नगरीय।` },
      { en: `1921 = year of great divide; 1951–81 = population explosion.`, hi: `1921 = महाविभाजन वर्ष; 1951–81 = जनसंख्या विस्फोट।` },
      { en: `First census 1872; first synchronous 1881; family planning programme 1952.`, hi: `पहली जनगणना 1872; पहली समकालिक 1881; परिवार नियोजन कार्यक्रम 1952।` }
    ],
    example: {
      en: `Kerala shows the later stages of demographic transition — high literacy, sex ratio above 1,000, low fertility — while Bihar has the highest density and lowest literacy, showing how social development shapes population patterns.`,
      hi: `केरल जनांकिकीय संक्रमण की बाद की अवस्थाएँ दिखाता है — उच्च साक्षरता, 1,000 से अधिक लिंगानुपात, कम प्रजनन — जबकि बिहार में सर्वाधिक घनत्व और न्यूनतम साक्षरता है; यह दिखाता है कि सामाजिक विकास जनसंख्या प्रतिरूपों को कैसे आकार देता है।`
    },
    table: {
      title: 'Census 2011 — national figures and state extremes',
      head: ['Indicator', 'India', 'Highest', 'Lowest'],
      rows: [
        ['Population', '121.09 crore', 'Uttar Pradesh', 'Sikkim'],
        ['Density (per km²)', '382', 'Bihar (1,106)', 'Arunachal Pradesh (17)'],
        ['Sex ratio', '943', 'Kerala (1,084)', 'Haryana (879)'],
        ['Literacy', '74.04%', 'Kerala (~94%)', 'Bihar (~61.8%)'],
        ['Urbanisation', '~31.1%', 'Goa (~62%)', 'Himachal Pradesh (~10%)'],
        ['Decadal growth 2001–11', '17.7%', '—', '—'],
        ['Child sex ratio (0–6)', '919', '—', '—']
      ]
    },
    trick: {
      en: `Number chain "121 – 17.7 – 382 – 943 – 919 – 74": "One-Two-One crore people grew 17.7, packed 382 per km², 943 sisters, 919 baby girls, 74 can read". "Kerala Kings (sex ratio, literacy), Bihar Busy (density)".`,
      hi: `संख्या श्रृंखला "121 – 17.7 – 382 – 943 – 919 – 74": "121 करोड़ लोग, 17.7% बढ़े, 382 प्रति किमी², 943 बहनें, 919 बच्चियाँ, 74% साक्षर"। "केरल राजा (लिंगानुपात, साक्षरता), बिहार भीड़ (घनत्व)"।`
    },
    mindmap: { label: 'Population 2011', children: [
      { label: 'National', children: [ { label: '121.09 crore' }, { label: 'Density 382' }, { label: 'Sex ratio 943' }, { label: 'Literacy 74.04%' } ] },
      { label: 'Extremes', children: [ { label: 'Bihar — density' }, { label: 'Kerala — sex ratio, literacy' }, { label: 'Haryana — lowest sex ratio' } ] },
      { label: 'Growth phases', children: [ { label: '1921 great divide' }, { label: '1951–81 explosion' } ] }
    ] },
    asked: {
      en: `Census 2011 numbers (direct), state with highest/lowest indicator, match state–value, arrange states by density or sex ratio, growth phases, 1921 significance.`,
      hi: `जनगणना 2011 के आँकड़े (सीधे), सर्वाधिक/न्यूनतम सूचक वाला राज्य, राज्य–मान मिलान, घनत्व या लिंगानुपात के अनुसार राज्यों का क्रम, वृद्धि के चरण, 1921 का महत्व।`
    },
    answer: {
      en: `<p><b>Intro:</b> India is among the world's most populous countries; Census 2011 gives the latest complete picture.</p>
<p><b>1. Size and growth:</b> phases 1901–2011, causes, demographic transition.</p>
<p><b>2. Distribution and density:</b> physical, economic and historical factors; high, medium and low density regions.</p>
<p><b>3. Composition:</b> sex ratio, literacy, rural–urban, SC/ST, working population — regional patterns.</p>
<p><b>4. Problems and policy:</b> regional imbalance, adverse child sex ratio, NPP 2000, demographic dividend.</p>
<p><b>Map:</b> choropleth of population density by state; line graph of growth 1901–2011.</p>
<p><b>Conclusion:</b> India's population is a resource if health, education and employment improve.</p>`,
      hi: `<p><b>भूमिका:</b> भारत विश्व के सर्वाधिक जनसंख्या वाले देशों में है; जनगणना 2011 नवीनतम पूर्ण चित्र देती है।</p>
<p><b>1. आकार और वृद्धि:</b> 1901–2011 के चरण, कारण, जनांकिकीय संक्रमण।</p>
<p><b>2. वितरण और घनत्व:</b> भौतिक, आर्थिक और ऐतिहासिक कारक; उच्च, मध्यम और निम्न घनत्व प्रदेश।</p>
<p><b>3. संरचना:</b> लिंगानुपात, साक्षरता, ग्रामीण–नगरीय, SC/ST, कार्यशील जनसंख्या — प्रादेशिक प्रतिरूप।</p>
<p><b>4. समस्याएँ और नीति:</b> प्रादेशिक असंतुलन, प्रतिकूल शिशु लिंगानुपात, NPP 2000, जनांकिकीय लाभांश।</p>
<p><b>मानचित्र:</b> राज्यवार जनसंख्या घनत्व का वर्णमात्री; 1901–2011 वृद्धि का रेखा-आलेख।</p>
<p><b>निष्कर्ष:</b> स्वास्थ्य, शिक्षा और रोज़गार में सुधार हो तो भारत की जनसंख्या एक संसाधन है।</p>`
    }
  },
  /* ---------- t9 ---------- */
  {
    id: 'g10-t9',
    title: { en: `Transport, Ports and Regional Planning`, hi: `परिवहन, पत्तन एवं प्रादेशिक नियोजन` },
    concept: {
      en: `<p><b>Railways</b>: first train <b>Mumbai (Bori Bunder)–Thane, 16 April 1853</b> (34 km). Gauges: broad (1.676 m), metre, narrow. <b>Konkan Railway</b> (Roha in Maharashtra to near Mangaluru in Karnataka, about 740 km; opened 1998) — an engineering marvel across the Western Ghats coast. Dedicated Freight Corridors (Western, Eastern).</p>
<p><b>Roads</b>: <b>Golden Quadrilateral</b> joins <b>Delhi–Mumbai–Chennai–Kolkata</b>; <b>North–South corridor</b> (Srinagar–Kanyakumari) and <b>East–West corridor</b> (Silchar–Porbandar) — both under NHDP. Bharatmala (2017).</p>
<p><b>Inland waterways</b>: <b>NW-1</b> — Ganga–Bhagirathi–Hugli (Prayagraj–Haldia); <b>NW-2</b> — Brahmaputra (Dhubri–Sadiya); <b>NW-3</b> — West Coast Canal, Kerala (Kottapuram–Kollam).</p>
<p><b>Major ports</b> (west to east): <b>Deendayal (Kandla)</b> — tidal port in the Gulf of Kachchh, developed after Partition to replace Karachi; <b>Mumbai</b> — largest natural harbour; <b>Jawaharlal Nehru Port (Nhava Sheva)</b> — largest container port; <b>Marmagao</b> (Goa) — iron-ore export; <b>New Mangalore</b> — Kudremukh iron ore; <b>Kochi</b> — natural harbour at the head of the Vembanad lagoon ("Queen of the Arabian Sea"); <b>V.O. Chidambaranar (Tuticorin)</b>; <b>Chennai</b> — oldest artificial harbour on the east coast; <b>Kamarajar (Ennore)</b> — first corporatised major port; <b>Visakhapatnam</b> — deepest land-locked, well-protected harbour; <b>Paradip</b> (Odisha) — iron ore; <b>Kolkata–Haldia</b> — riverine port on the Hugli (silting problem).</p>
<p><b>Regional planning in India</b>: Five-Year Plans (from 1951); <b>NITI Aayog</b> replaced the Planning Commission on <b>1 January 2015</b>. <b>Damodar Valley Corporation (1948)</b> — first multipurpose river valley project, modelled on the <b>Tennessee Valley Authority (USA)</b>. Target-area programmes: Command Area Development (1974–75), <b>Drought Prone Areas Programme (1973)</b>, Desert Development Programme (1977–78), Hill Area Development, Tribal Sub-Plan (5th Plan). Growth-pole idea (<b>François Perroux</b>) and growth-centre approach (Boudeville); multi-level planning (district, block, panchayat after the 73rd and 74th Amendments, 1992). Aspirational Districts Programme (2018).</p>`,
      hi: `<p><b>रेलवे</b>: पहली रेलगाड़ी <b>मुंबई (बोरी बंदर)–ठाणे, 16 अप्रैल 1853</b> (34 किमी)। गेज: बड़ी (1.676 मी), मीटर, छोटी। <b>कोंकण रेलवे</b> (महाराष्ट्र के रोहा से कर्नाटक के मंगलुरु के पास तक, लगभग 740 किमी; 1998 में आरंभ) — पश्चिमी घाट तट पर अभियांत्रिकी का चमत्कार। समर्पित माल गलियारे (पश्चिमी, पूर्वी)।</p>
<p><b>सड़कें</b>: <b>स्वर्णिम चतुर्भुज</b> <b>दिल्ली–मुंबई–चेन्नई–कोलकाता</b> को जोड़ता है; <b>उत्तर–दक्षिण गलियारा</b> (श्रीनगर–कन्याकुमारी) और <b>पूर्व–पश्चिम गलियारा</b> (सिलचर–पोरबंदर) — दोनों NHDP के अंतर्गत। भारतमाला (2017)।</p>
<p><b>अंतर्देशीय जलमार्ग</b>: <b>NW-1</b> — गंगा–भागीरथी–हुगली (प्रयागराज–हल्दिया); <b>NW-2</b> — ब्रह्मपुत्र (धुबरी–सदिया); <b>NW-3</b> — पश्चिमी तट नहर, केरल (कोट्टापुरम–कोल्लम)।</p>
<p><b>प्रमुख पत्तन</b> (पश्चिम से पूर्व): <b>दीनदयाल (कांडला)</b> — कच्छ की खाड़ी में ज्वारीय पत्तन, विभाजन के बाद कराची की कमी पूरी करने हेतु विकसित; <b>मुंबई</b> — सबसे बड़ा प्राकृतिक पोताश्रय; <b>जवाहरलाल नेहरू पत्तन (न्हावा शेवा)</b> — सबसे बड़ा कंटेनर पत्तन; <b>मरमागाओ</b> (गोवा) — लौह अयस्क निर्यात; <b>न्यू मंगलौर</b> — कुद्रेमुख लौह अयस्क; <b>कोच्चि</b> — वेम्बनाड लैगून के शीर्ष पर प्राकृतिक पोताश्रय ("अरब सागर की रानी"); <b>वी.ओ. चिदंबरनार (तूतीकोरिन)</b>; <b>चेन्नई</b> — पूर्वी तट का सबसे पुराना कृत्रिम पोताश्रय; <b>कामराजार (एन्नोर)</b> — पहला निगमित प्रमुख पत्तन; <b>विशाखापत्तनम</b> — सबसे गहरा स्थल-रुद्ध, सुरक्षित पोताश्रय; <b>पारादीप</b> (ओडिशा) — लौह अयस्क; <b>कोलकाता–हल्दिया</b> — हुगली पर नदीय पत्तन (गाद की समस्या)।</p>
<p><b>भारत में प्रादेशिक नियोजन</b>: पंचवर्षीय योजनाएँ (1951 से); <b>1 जनवरी 2015</b> को <b>नीति आयोग</b> ने योजना आयोग का स्थान लिया। <b>दामोदर घाटी निगम (1948)</b> — पहली बहुउद्देशीय नदी घाटी परियोजना, <b>टेनेसी घाटी प्राधिकरण (अमेरिका)</b> के आदर्श पर। लक्ष्य-क्षेत्र कार्यक्रम: कमान क्षेत्र विकास (1974–75), <b>सूखा-प्रवण क्षेत्र कार्यक्रम (1973)</b>, मरुस्थल विकास कार्यक्रम (1977–78), पर्वतीय क्षेत्र विकास, जनजातीय उप-योजना (पाँचवीं योजना)। वृद्धि-ध्रुव विचार (<b>फ़्रांस्वा पेरू</b>) और वृद्धि-केंद्र उपागम (बूदविल); बहुस्तरीय नियोजन (73वें और 74वें संशोधन, 1992 के बाद ज़िला, प्रखंड, पंचायत)। आकांक्षी ज़िला कार्यक्रम (2018)।</p>`
    },
    keyPoints: [
      { en: `First train: Mumbai–Thane, 16 April 1853.`, hi: `पहली रेलगाड़ी: मुंबई–ठाणे, 16 अप्रैल 1853।` },
      { en: `Golden Quadrilateral: Delhi–Mumbai–Chennai–Kolkata; N–S: Srinagar–Kanyakumari; E–W: Silchar–Porbandar.`, hi: `स्वर्णिम चतुर्भुज: दिल्ली–मुंबई–चेन्नई–कोलकाता; उ.–द.: श्रीनगर–कन्याकुमारी; पू.–प.: सिलचर–पोरबंदर।` },
      { en: `NW-1 Prayagraj–Haldia; NW-2 Dhubri–Sadiya; NW-3 Kottapuram–Kollam.`, hi: `NW-1 प्रयागराज–हल्दिया; NW-2 धुबरी–सदिया; NW-3 कोट्टापुरम–कोल्लम।` },
      { en: `Kandla (Deendayal) — tidal port; Visakhapatnam — deepest land-locked; Kolkata — riverine; Kochi — on Vembanad lagoon; Marmagao — iron ore.`, hi: `कांडला (दीनदयाल) — ज्वारीय पत्तन; विशाखापत्तनम — सबसे गहरा स्थल-रुद्ध; कोलकाता — नदीय; कोच्चि — वेम्बनाड लैगून पर; मरमागाओ — लौह अयस्क।` },
      { en: `Damodar Valley Corporation (1948) — modelled on TVA (USA).`, hi: `दामोदर घाटी निगम (1948) — TVA (अमेरिका) के आदर्श पर।` },
      { en: `NITI Aayog replaced Planning Commission on 1 Jan 2015.`, hi: `नीति आयोग ने 1 जनवरी 2015 को योजना आयोग का स्थान लिया।` },
      { en: `Growth pole — Perroux; DPAP 1973; DDP 1977–78.`, hi: `वृद्धि ध्रुव — पेरू; DPAP 1973; DDP 1977–78।` }
    ],
    example: {
      en: `The Damodar valley — once called the "Sorrow of Bengal" because of floods — was developed by DVC with dams (Tilaiya, Maithon, Panchet), power plants and irrigation, turning a hazard zone into an industrial–agricultural region (a classic regional planning case).`,
      hi: `दामोदर घाटी — जिसे बाढ़ के कारण कभी "बंगाल का शोक" कहा जाता था — को DVC ने बाँधों (तिलैया, मैथन, पंचेत), बिजलीघरों और सिंचाई से विकसित किया और एक आपदा क्षेत्र को औद्योगिक–कृषि प्रदेश में बदल दिया (प्रादेशिक नियोजन का शास्त्रीय उदाहरण)।`
    },
    table: {
      title: 'Major ports — key feature',
      head: ['Port', 'State', 'Feature'],
      rows: [
        ['Deendayal (Kandla)', 'Gujarat', 'Tidal port; built after Partition'],
        ['Mumbai', 'Maharashtra', 'Largest natural harbour'],
        ['JNPT (Nhava Sheva)', 'Maharashtra', 'Largest container port'],
        ['Marmagao', 'Goa', 'Iron-ore export'],
        ['New Mangalore', 'Karnataka', 'Kudremukh iron ore'],
        ['Kochi', 'Kerala', 'Natural harbour, Vembanad lagoon'],
        ['V.O. Chidambaranar (Tuticorin)', 'Tamil Nadu', 'Serves southern Tamil Nadu'],
        ['Chennai', 'Tamil Nadu', 'Oldest artificial harbour (east coast)'],
        ['Kamarajar (Ennore)', 'Tamil Nadu', 'First corporatised major port'],
        ['Visakhapatnam', 'Andhra Pradesh', 'Deepest land-locked harbour'],
        ['Paradip', 'Odisha', 'Iron ore export'],
        ['Kolkata–Haldia', 'West Bengal', 'Riverine port; silting']
      ]
    },
    trick: {
      en: `"Kandla = Kutch tides", "Vizag = Very deep", "Kolkata = Kicked by silt (river port)", "Kochi = Queen on the lagoon". Waterways "1-2-3 = Ganga, Brahmaputra, Kerala canal".`,
      hi: `"कांडला = कच्छ का ज्वार", "विशाखापत्तनम = बहुत गहरा", "कोलकाता = गाद से परेशान (नदीय पत्तन)", "कोच्चि = लैगून की रानी"। जलमार्ग "1-2-3 = गंगा, ब्रह्मपुत्र, केरल नहर"।`
    },
    mindmap: { label: 'Transport & Planning', children: [
      { label: 'Rail & road', children: [ { label: 'Mumbai–Thane 1853' }, { label: 'Golden Quadrilateral' }, { label: 'Konkan Railway' } ] },
      { label: 'Water', children: [ { label: 'NW-1, 2, 3' }, { label: 'Ports — Kandla to Kolkata' } ] },
      { label: 'Planning', children: [ { label: 'DVC 1948 — TVA' }, { label: 'NITI Aayog 2015' }, { label: 'DPAP, DDP' } ] }
    ] },
    asked: {
      en: `Match port–feature, arrange ports north to south / west coast order, national waterway–stretch, DVC–TVA, chronology of planning milestones.`,
      hi: `पत्तन–विशेषता मिलान, पत्तनों को उत्तर से दक्षिण / पश्चिमी तट क्रम में लगाना, राष्ट्रीय जलमार्ग–खंड, DVC–TVA, नियोजन पड़ावों का कालक्रम।`
    },
    answer: {
      en: `<p><b>Intro:</b> Transport networks are the arteries of the economy; regional planning aims to reduce disparities.</p>
<p><b>1. Railways and roads:</b> development, corridors, problems.</p>
<p><b>2. Water transport and ports:</b> inland waterways, major ports and their hinterlands.</p>
<p><b>3. Regional disparities:</b> indicators and causes.</p>
<p><b>4. Regional planning experience:</b> river-valley (DVC), target-area and target-group programmes, growth centres, multi-level planning, NITI Aayog era.</p>
<p><b>Map:</b> Golden Quadrilateral, corridors, major ports and NW-1/2/3.</p>
<p><b>Conclusion:</b> Integrated transport and decentralised, region-specific planning are keys to balanced development.</p>`,
      hi: `<p><b>भूमिका:</b> परिवहन जाल अर्थव्यवस्था की धमनियाँ हैं; प्रादेशिक नियोजन विषमताओं को घटाने का लक्ष्य रखता है।</p>
<p><b>1. रेलवे और सड़कें:</b> विकास, गलियारे, समस्याएँ।</p>
<p><b>2. जल परिवहन और पत्तन:</b> अंतर्देशीय जलमार्ग, प्रमुख पत्तन और उनकी पृष्ठभूमि (Hinterland)।</p>
<p><b>3. प्रादेशिक विषमताएँ:</b> संकेतक और कारण।</p>
<p><b>4. प्रादेशिक नियोजन का अनुभव:</b> नदी-घाटी (DVC), लक्ष्य-क्षेत्र और लक्ष्य-समूह कार्यक्रम, वृद्धि केंद्र, बहुस्तरीय नियोजन, नीति आयोग युग।</p>
<p><b>मानचित्र:</b> स्वर्णिम चतुर्भुज, गलियारे, प्रमुख पत्तन और NW-1/2/3।</p>
<p><b>निष्कर्ष:</b> एकीकृत परिवहन और विकेंद्रीकृत, प्रदेश-विशिष्ट नियोजन संतुलित विकास की कुंजी हैं।</p>`
    }
  }
  ],
  descriptive: [
    {
      q: { en: `Compare the Himalayan and Peninsular drainage systems of India.`, hi: `भारत के हिमालयी और प्रायद्वीपीय अपवाह तंत्रों की तुलना कीजिए।` },
      outline: {
        en: `<ul><li>Intro: two systems, different geology and relief.</li><li>Himalayan: Indus, Ganga, Brahmaputra — origins, tributaries, antecedent nature, perennial, meanders, deltas.</li><li>Peninsular: east-flowing (Mahanadi, Godavari, Krishna, Kaveri) and west-flowing (Narmada, Tapi in rift valleys, estuaries).</li><li>Comparison table: origin, regime, age/stage, valley, mouth, navigation, hydropower, irrigation.</li><li>Map of rivers.</li><li>Conclusion: complementary resources; river linking debate.</li></ul>`,
        hi: `<ul><li>भूमिका: दो तंत्र, भिन्न भूविज्ञान और उच्चावच।</li><li>हिमालयी: सिंधु, गंगा, ब्रह्मपुत्र — उद्गम, सहायक, पूर्ववर्ती प्रकृति, सदावाहिनी, विसर्प, डेल्टा।</li><li>प्रायद्वीपीय: पूर्ववाहिनी (महानदी, गोदावरी, कृष्णा, कावेरी) और पश्चिमवाहिनी (नर्मदा, तापी — भ्रंश घाटियाँ, ज्वारनदमुख)।</li><li>तुलना तालिका: उद्गम, प्रवाह व्यवस्था, आयु/अवस्था, घाटी, मुहाना, नौवहन, जलविद्युत, सिंचाई।</li><li>नदियों का मानचित्र।</li><li>निष्कर्ष: पूरक संसाधन; नदी-जोड़ बहस।</li></ul>`
      }
    },
    {
      q: { en: `Explain the mechanism of the Indian monsoon and discuss its role in the economy of India.`, hi: `भारतीय मानसून की क्रियाविधि को समझाइए तथा भारत की अर्थव्यवस्था में इसकी भूमिका की विवेचना कीजिए।` },
      outline: {
        en: `<ul><li>Definition; seasonal reversal.</li><li>Theories: thermal, ITCZ shift, jet streams, Tibetan plateau, El Niño/IOD.</li><li>Onset, branches, breaks, retreat; rainfall distribution and variability.</li><li>Role: agriculture (kharif), water storage, hydropower, rural economy, floods and droughts.</li><li>Diagrams: jet stream positions; rainfall map.</li><li>Conclusion: forecasting and water management.</li></ul>`,
        hi: `<ul><li>परिभाषा; मौसमी उलटाव।</li><li>सिद्धांत: तापीय, ITCZ विस्थापन, जेट धाराएँ, तिब्बत पठार, एल नीनो/IOD।</li><li>आगमन, शाखाएँ, विराम, वापसी; वर्षा का वितरण और परिवर्तनशीलता।</li><li>भूमिका: कृषि (खरीफ़), जल भंडारण, जलविद्युत, ग्रामीण अर्थव्यवस्था, बाढ़ और सूखा।</li><li>चित्र: जेट धारा की स्थितियाँ; वर्षा मानचित्र।</li><li>निष्कर्ष: पूर्वानुमान और जल प्रबंधन।</li></ul>`
      }
    },
    {
      q: { en: `Classify the soils of India according to ICAR and describe the characteristics and distribution of black and laterite soils.`, hi: `ICAR के अनुसार भारत की मृदाओं का वर्गीकरण कीजिए तथा काली और लैटेराइट मृदाओं की विशेषताओं एवं वितरण का वर्णन कीजिए।` },
      outline: {
        en: `<ul><li>Soil-forming factors.</li><li>ICAR 8 groups — brief note on each.</li><li>Black soil: origin (Deccan basalt), properties (clay, moisture, self-ploughing, nutrients), distribution, crops.</li><li>Laterite: leaching process, iron–aluminium, distribution, uses (cashew, bricks).</li><li>Soil problems and conservation.</li><li>Soil map of India.</li><li>Conclusion.</li></ul>`,
        hi: `<ul><li>मृदा निर्माणकारी कारक।</li><li>ICAR के 8 समूह — प्रत्येक पर संक्षिप्त टिप्पणी।</li><li>काली मृदा: उत्पत्ति (दक्कन बेसाल्ट), गुण (मृण्मय, नमी, स्वतः जुताई, पोषक तत्व), वितरण, फ़सलें।</li><li>लैटेराइट: निक्षालन प्रक्रिया, लोहा–एल्यूमिनियम, वितरण, उपयोग (काजू, ईंटें)।</li><li>मृदा समस्याएँ और संरक्षण।</li><li>भारत का मृदा मानचित्र।</li><li>निष्कर्ष।</li></ul>`
      }
    },
    {
      q: { en: `Describe the agro-climatic regions of India proposed by the Planning Commission and explain their significance for agricultural planning.`, hi: `योजना आयोग द्वारा प्रस्तावित भारत के कृषि-जलवायु प्रदेशों का वर्णन कीजिए तथा कृषि नियोजन में उनके महत्व को समझाइए।` },
      outline: {
        en: `<ul><li>Need for regionalisation; bases (climate, soil, physiography, water).</li><li>15 regions — list with dominant crops and constraints (group them: Himalayan, Gangetic, plateau, coastal, Gujarat, dry, islands).</li><li>Other schemes: ICAR 127 zones, NBSS&LUP 20 AERs.</li><li>Significance: region-specific strategy, input planning, diversification, sustainability.</li><li>Map of 15 regions.</li><li>Conclusion.</li></ul>`,
        hi: `<ul><li>प्रादेशीकरण की आवश्यकता; आधार (जलवायु, मृदा, भू-आकृति, जल)।</li><li>15 प्रदेश — प्रमुख फ़सलों और बाधाओं सहित सूची (समूह: हिमालयी, गंगा, पठार, तटीय, गुजरात, शुष्क, द्वीप)।</li><li>अन्य योजनाएँ: ICAR 127 क्षेत्र, NBSS&LUP 20 कृषि-पारिस्थितिक प्रदेश।</li><li>महत्व: प्रदेश-विशिष्ट रणनीति, आगत नियोजन, विविधीकरण, सततता।</li><li>15 प्रदेशों का मानचित्र।</li><li>निष्कर्ष।</li></ul>`
      }
    },
    {
      q: { en: `Analyse the spatial distribution of population in India in the light of Census 2011 and discuss the factors responsible.`, hi: `जनगणना 2011 के आलोक में भारत में जनसंख्या के स्थानिक वितरण का विश्लेषण कीजिए तथा उत्तरदायी कारकों की विवेचना कीजिए।` },
      outline: {
        en: `<ul><li>Census 2011 headline figures (121.09 crore, 382/km², 17.7% growth).</li><li>Distribution: high (Ganga plains, coastal deltas, Kerala), moderate, low (Himalaya, Thar, NE hills) — state extremes (Bihar 1,106; Arunachal 17).</li><li>Factors: physical (relief, climate, water, soil), economic (agriculture, industry, urbanisation), social-historical.</li><li>Composition highlights: sex ratio, literacy, urbanisation.</li><li>Choropleth map of density.</li><li>Conclusion: planning for balanced distribution.</li></ul>`,
        hi: `<ul><li>जनगणना 2011 के मुख्य आँकड़े (121.09 करोड़, 382/किमी², 17.7% वृद्धि)।</li><li>वितरण: उच्च (गंगा मैदान, तटीय डेल्टा, केरल), मध्यम, निम्न (हिमालय, थार, उ.-पू. पहाड़ियाँ) — राज्य चरम (बिहार 1,106; अरुणाचल 17)।</li><li>कारक: भौतिक (उच्चावच, जलवायु, जल, मृदा), आर्थिक (कृषि, उद्योग, नगरीकरण), सामाजिक-ऐतिहासिक।</li><li>संरचना की मुख्य बातें: लिंगानुपात, साक्षरता, नगरीकरण।</li><li>घनत्व का वर्णमात्री मानचित्र।</li><li>निष्कर्ष: संतुलित वितरण हेतु नियोजन।</li></ul>`
      }
    }
  ]
});

/* ===== Unit X questions ===== */
(function () {
  var AR = [
    { en: `Both A and R are true, and R is the correct explanation of A`, hi: `A और R दोनों सही हैं, और R, A की सही व्याख्या है` },
    { en: `Both A and R are true, but R is NOT the correct explanation of A`, hi: `A और R दोनों सही हैं, परंतु R, A की सही व्याख्या नहीं है` },
    { en: `A is true, but R is false`, hi: `A सही है, परंतु R गलत है` },
    { en: `A is false, but R is true`, hi: `A गलत है, परंतु R सही है` }
  ];
  window.NETDATA.questions.push(
  {
    id: 'g10-q1', unit: 'g10', topic: 'g10-t1', kind: 'pyq',
    q: { en: `Match List-I (Pass) with List-II (State):<br>List-I: A. Shipki La  B. Nathu La  C. Bomdi La  D. Lipulekh<br>List-II: I. Uttarakhand  II. Arunachal Pradesh  III. Sikkim  IV. Himachal Pradesh`, hi: `सूची-I (दर्रा) को सूची-II (राज्य) से सुमेलित कीजिए:<br>सूची-I: A. शिपकी ला  B. नाथू ला  C. बोमडी ला  D. लिपुलेख<br>सूची-II: I. उत्तराखंड  II. अरुणाचल प्रदेश  III. सिक्किम  IV. हिमाचल प्रदेश` },
    options: [ 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-II, D-I', 'A-IV, B-II, C-III, D-I', 'A-I, B-III, C-II, D-IV' ],
    answer: 1,
    explain: { en: `Shipki La — Himachal (Sutlej enters India); Nathu La — Sikkim; Bomdi La — Arunachal; Lipulekh — Uttarakhand (Kailash Mansarovar route). Option 1 swaps Shipki La and Nathu La; option 3 swaps Sikkim and Arunachal.`, hi: `शिपकी ला — हिमाचल (सतलुज का प्रवेश); नाथू ला — सिक्किम; बोमडी ला — अरुणाचल; लिपुलेख — उत्तराखंड (कैलाश मानसरोवर मार्ग)। पहला विकल्प शिपकी ला और नाथू ला को उलटता है; तीसरा सिक्किम और अरुणाचल को।` }
  },
  {
    id: 'g10-q2', unit: 'g10', topic: 'g10-t1', kind: 'pyq',
    q: { en: `According to Sir S. Burrard's regional division, the Kumaon Himalaya lies between the rivers:`, hi: `सर एस. बुरार्ड के प्रादेशिक विभाजन के अनुसार कुमाऊँ हिमालय किन नदियों के बीच स्थित है?` },
    options: [ { en: `Indus and Sutlej`, hi: `सिंधु और सतलुज` }, { en: `Kali and Tista`, hi: `काली और तीस्ता` }, { en: `Sutlej and Kali`, hi: `सतलुज और काली` }, { en: `Tista and Dihang`, hi: `तीस्ता और दिहांग` } ],
    answer: 2,
    explain: { en: `Punjab Himalaya — Indus to Sutlej; Kumaon — Sutlej to Kali; Nepal — Kali to Tista; Assam — Tista to Dihang. The other options are the other three sections.`, hi: `पंजाब हिमालय — सिंधु से सतलुज; कुमाऊँ — सतलुज से काली; नेपाल — काली से तीस्ता; असम — तीस्ता से दिहांग। अन्य विकल्प बाकी तीन खंड हैं।` }
  },
  {
    id: 'g10-q3', unit: 'g10', topic: 'g10-t1', kind: 'pyq',
    q: { en: `Arrange the following belts of the Northern Plains in sequence from the Himalayan foothills towards the river:<br>A. Terai  B. Khadar  C. Bhabar  D. Bhangar`, hi: `उत्तरी मैदान की निम्नलिखित पट्टियों को हिमालय की तलहटी से नदी की ओर क्रम में व्यवस्थित कीजिए:<br>A. तराई  B. खादर  C. भाबर  D. बांगर` },
    options: [ 'C, A, D, B', 'A, C, D, B', 'C, A, B, D', 'C, D, A, B' ],
    answer: 0,
    explain: { en: `Bhabar (pebbly belt at the foot of the Shiwaliks, streams disappear) → Terai (streams re-emerge, marshy) → Bhangar (older alluvium on higher ground) → Khadar (new flood-plain alluvium next to the river).`, hi: `भाबर (शिवालिक की तलहटी में कंकड़ पट्टी, धाराएँ लुप्त) → तराई (धाराएँ फिर निकलती हैं, दलदली) → बांगर (ऊँची भूमि पर पुराना जलोढ़) → खादर (नदी के पास नया बाढ़-मैदान जलोढ़)।` }
  },
  {
    id: 'g10-q4', unit: 'g10', topic: 'g10-t1', kind: 'practice',
    q: { en: `The highest peak of Peninsular India is:`, hi: `प्रायद्वीपीय भारत का सर्वोच्च शिखर है:` },
    options: [ { en: `Doddabetta`, hi: `दोदाबेट्टा` }, { en: `Guru Shikhar`, hi: `गुरु शिखर` }, { en: `Dhupgarh`, hi: `धूपगढ़` }, { en: `Anamudi`, hi: `अनामुडी` } ],
    answer: 3,
    explain: { en: `Anamudi (2,695 m) in the Anaimalai hills of Kerala is the highest. Doddabetta is the highest in the Nilgiris; Guru Shikhar in the Aravalli; Dhupgarh in the Satpura (Mahadeo hills).`, hi: `केरल की अन्नामलाई पहाड़ियों में अनामुडी (2,695 मी) सर्वोच्च है। दोदाबेट्टा नीलगिरि में, गुरु शिखर अरावली में और धूपगढ़ सतपुड़ा (महादेव पहाड़ियाँ) में सर्वोच्च है।` }
  },
  {
    id: 'g10-q5', unit: 'g10', topic: 'g10-t1', kind: 'practice',
    q: { en: `The Bhor ghat in the Western Ghats provides a route between:`, hi: `पश्चिमी घाट का भोर घाट किनके बीच मार्ग प्रदान करता है?` },
    options: [ { en: `Mumbai and Nashik`, hi: `मुंबई और नासिक` }, { en: `Mumbai and Pune`, hi: `मुंबई और पुणे` }, { en: `Palakkad and Coimbatore`, hi: `पालक्काड और कोयंबटूर` }, { en: `Mangaluru and Bengaluru`, hi: `मंगलुरु और बेंगलुरु` } ],
    answer: 1,
    explain: { en: `Bhor ghat — Mumbai–Pune. Thal ghat — Mumbai–Nashik. Palghat (Palakkad gap) — Kerala–Tamil Nadu (Palakkad–Coimbatore).`, hi: `भोर घाट — मुंबई–पुणे। थाल घाट — मुंबई–नासिक। पालघाट (पालक्काड दर्रा) — केरल–तमिलनाडु (पालक्काड–कोयंबटूर)।` }
  },
  {
    id: 'g10-q6', unit: 'g10', topic: 'g10-t2', kind: 'pyq',
    q: { en: `Match List-I (River) with List-II (Origin):<br>List-I: A. Godavari  B. Krishna  C. Kaveri  D. Mahanadi<br>List-II: I. Sihawa  II. Brahmagiri hills  III. Mahabaleshwar  IV. Trimbakeshwar (Nashik)`, hi: `सूची-I (नदी) को सूची-II (उद्गम) से सुमेलित कीजिए:<br>सूची-I: A. गोदावरी  B. कृष्णा  C. कावेरी  D. महानदी<br>सूची-II: I. सिहावा  II. ब्रह्मगिरि पहाड़ियाँ  III. महाबलेश्वर  IV. त्र्यंबकेश्वर (नासिक)` },
    options: [ 'A-IV, B-III, C-II, D-I', 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-I, D-II', 'A-IV, B-II, C-III, D-I' ],
    answer: 0,
    explain: { en: `Godavari — Trimbakeshwar (Nashik); Krishna — Mahabaleshwar; Kaveri — Brahmagiri hills (Talakaveri, Kodagu); Mahanadi — Sihawa (Raipur district, Chhattisgarh). Option 2 swaps the two Maharashtra sources — a common trap.`, hi: `गोदावरी — त्र्यंबकेश्वर (नासिक); कृष्णा — महाबलेश्वर; कावेरी — ब्रह्मगिरि पहाड़ियाँ (तलकावेरी, कोडगु); महानदी — सिहावा (रायपुर ज़िला, छत्तीसगढ़)। दूसरा विकल्प महाराष्ट्र के दोनों उद्गमों को उलटता है — सामान्य जाल।` }
  },
  {
    id: 'g10-q7', unit: 'g10', topic: 'g10-t2', kind: 'pyq',
    q: { en: `Arrange the following tributaries of the Indus from west to east:<br>A. Ravi  B. Jhelum  C. Sutlej  D. Chenab`, hi: `सिंधु की निम्नलिखित सहायक नदियों को पश्चिम से पूर्व क्रम में व्यवस्थित कीजिए:<br>A. रावी  B. झेलम  C. सतलुज  D. चिनाब` },
    options: [ 'D, B, A, C', 'B, D, C, A', 'B, D, A, C', 'B, A, D, C' ],
    answer: 2,
    explain: { en: `West to east: Jhelum → Chenab → Ravi → (Beas) → Sutlej. Remember "J-C-R-B-S".`, hi: `पश्चिम से पूर्व: झेलम → चिनाब → रावी → (ब्यास) → सतलुज। याद रखें "झे-चि-रा-ब्या-स"।` }
  },
  {
    id: 'g10-q8', unit: 'g10', topic: 'g10-t2', kind: 'pyq',
    q: { en: `Assertion (A): The Narmada and the Tapi form estuaries rather than deltas.<br>Reason (R): They flow westward through rift valleys and carry relatively little sediment to their mouths.`, hi: `अभिकथन (A): नर्मदा और तापी डेल्टा के स्थान पर ज्वारनदमुख बनाती हैं।<br>कारण (R): वे भ्रंश घाटियों से पश्चिम की ओर बहती हैं और अपने मुहानों तक अपेक्षाकृत कम अवसाद ले जाती हैं।` },
    options: AR,
    answer: 0,
    explain: { en: `Both true, and R explains A: confined rift valleys over hard rocks and short, steep courses mean little silt deposition at the mouth, so tides keep the mouths open as estuaries. East-flowing rivers build large deltas.`, hi: `दोनों सही हैं और R, A की व्याख्या करता है: कठोर चट्टानों पर संकरी भ्रंश घाटियों और छोटे, तीव्र मार्ग के कारण मुहाने पर कम गाद जमती है, अतः ज्वार मुहानों को ज्वारनदमुख के रूप में खुला रखते हैं। पूर्ववाहिनी नदियाँ बड़े डेल्टा बनाती हैं।` }
  },
  {
    id: 'g10-q9', unit: 'g10', topic: 'g10-t2', kind: 'practice',
    q: { en: `The Chenab river is formed by the confluence of:`, hi: `चिनाब नदी किनके संगम से बनती है?` },
    options: [ { en: `Bhagirathi and Alaknanda`, hi: `भागीरथी और अलकनंदा` }, { en: `Dibang and Lohit`, hi: `दिबांग और लोहित` }, { en: `Beas and Sutlej`, hi: `ब्यास और सतलुज` }, { en: `Chandra and Bhaga`, hi: `चंद्रा और भागा` } ],
    answer: 3,
    explain: { en: `Chandra and Bhaga meet at Tandi near Keylong (Himachal) to form the Chenab. Bhagirathi + Alaknanda = Ganga (Devprayag); Dibang and Lohit join the Siang to form the Brahmaputra; Beas joins the Sutlej at Harike.`, hi: `चंद्रा और भागा केलांग (हिमाचल) के पास तांडी में मिलकर चिनाब बनाती हैं। भागीरथी + अलकनंदा = गंगा (देवप्रयाग); दिबांग और लोहित सियांग से मिलकर ब्रह्मपुत्र बनाती हैं; ब्यास हरिके में सतलुज से मिलती है।` }
  },
  {
    id: 'g10-q10', unit: 'g10', topic: 'g10-t2', kind: 'pyq',
    q: { en: `Which one of the following lake–state pairs is NOT correctly matched?`, hi: `निम्नलिखित में से कौन-सा झील–राज्य युग्म सही सुमेलित नहीं है?` },
    options: [ { en: `Wular — Jammu & Kashmir`, hi: `वुलर — जम्मू और कश्मीर` }, { en: `Chilika — Odisha`, hi: `चिल्का — ओडिशा` }, { en: `Loktak — Mizoram`, hi: `लोकटक — मिज़ोरम` }, { en: `Sambhar — Rajasthan`, hi: `सांभर — राजस्थान` } ],
    answer: 2,
    explain: { en: `Loktak lake, famous for floating phumdis and Keibul Lamjao National Park, is in Manipur, not Mizoram. The other three pairs are correct.`, hi: `तैरते फुमदी और केइबुल लामजाओ राष्ट्रीय उद्यान के लिए प्रसिद्ध लोकटक झील मणिपुर में है, मिज़ोरम में नहीं। बाकी तीनों युग्म सही हैं।` }
  },
  {
    id: 'g10-q11', unit: 'g10', topic: 'g10-t3', kind: 'practice',
    q: { en: `"Mango showers" — pre-monsoon rains that help the ripening of mangoes — occur mainly in:`, hi: `"आम्र वर्षा" — मानसून-पूर्व वर्षा जो आम पकने में सहायक होती है — मुख्यतः कहाँ होती है?` },
    options: [ { en: `Punjab and Haryana`, hi: `पंजाब और हरियाणा` }, { en: `Kerala and coastal Karnataka`, hi: `केरल और तटीय कर्नाटक` }, { en: `West Bengal and Assam`, hi: `पश्चिम बंगाल और असम` }, { en: `Rajasthan and Gujarat`, hi: `राजस्थान और गुजरात` } ],
    answer: 1,
    explain: { en: `Mango showers are pre-monsoon showers of Kerala and coastal Karnataka. West Bengal and Assam get Kalbaisakhi/nor'westers; Punjab–Haryana get western disturbances in winter and loo in summer.`, hi: `आम्र वर्षा केरल और तटीय कर्नाटक की मानसून-पूर्व बौछारें हैं। पश्चिम बंगाल और असम में काल बैसाखी/नॉर्वेस्टर; पंजाब–हरियाणा में शीत ऋतु में पश्चिमी विक्षोभ और गर्मी में लू।` }
  },
  {
    id: 'g10-q12', unit: 'g10', topic: 'g10-t3', kind: 'pyq',
    q: { en: `Match List-I (Köppen climate type) with List-II (Region of India):<br>List-I: A. Amw  B. As  C. BWhw  D. Dfc<br>List-II: I. Arunachal Pradesh  II. Extreme western Rajasthan  III. Coromandel coast of Tamil Nadu  IV. West coast south of Goa`, hi: `सूची-I (कोपेन जलवायु प्रकार) को सूची-II (भारत का प्रदेश) से सुमेलित कीजिए:<br>सूची-I: A. Amw  B. As  C. BWhw  D. Dfc<br>सूची-II: I. अरुणाचल प्रदेश  II. सुदूर पश्चिमी राजस्थान  III. तमिलनाडु का कोरोमंडल तट  IV. गोवा के दक्षिण में पश्चिमी तट` },
    options: [ 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-I, D-II', 'A-IV, B-II, C-III, D-I', 'A-IV, B-III, C-II, D-I' ],
    answer: 3,
    explain: { en: `Amw (monsoon, short dry season) — west coast south of Goa; As (dry summer) — Coromandel coast; BWhw (hot desert) — extreme western Rajasthan; Dfc (cold humid winter) — Arunachal Pradesh.`, hi: `Amw (लघु शुष्क ऋतु वाला मानसून) — गोवा के दक्षिण में पश्चिमी तट; As (शुष्क ग्रीष्म) — कोरोमंडल तट; BWhw (उष्ण मरुस्थल) — सुदूर पश्चिमी राजस्थान; Dfc (ठंडी आर्द्र शीत ऋतु) — अरुणाचल प्रदेश।` }
  },
  {
    id: 'g10-q13', unit: 'g10', topic: 'g10-t3', kind: 'pyq',
    q: { en: `Assertion (A): The Coromandel coast of Tamil Nadu receives most of its rainfall during October–December.<br>Reason (R): The south-west monsoon brings its heaviest rainfall to the Tamil Nadu coast in July.`, hi: `अभिकथन (A): तमिलनाडु के कोरोमंडल तट पर अधिकांश वर्षा अक्टूबर–दिसंबर में होती है।<br>कारण (R): दक्षिण-पश्चिम मानसून तमिलनाडु तट पर सबसे भारी वर्षा जुलाई में करता है।` },
    options: AR,
    answer: 2,
    explain: { en: `A is true — rain comes from the retreating/north-east monsoon in Oct–Dec. R is false — during the SW monsoon the Tamil Nadu coast lies in the rain-shadow of the Western Ghats and runs parallel to the Bay of Bengal winds, so it stays relatively dry.`, hi: `A सही है — वर्षा अक्टूबर–दिसंबर में लौटते/उत्तर-पूर्वी मानसून से होती है। R गलत है — दक्षिण-पश्चिम मानसून के समय तमिलनाडु तट पश्चिमी घाट की वृष्टि-छाया में रहता है और बंगाल की खाड़ी की पवनों के समानांतर है, इसलिए अपेक्षाकृत शुष्क रहता है।` }
  },
  {
    id: 'g10-q14', unit: 'g10', topic: 'g10-t3', kind: 'practice',
    q: { en: `An El Niño event in the Pacific Ocean is generally associated with which effect on India?`, hi: `प्रशांत महासागर में एल नीनो घटना का भारत पर सामान्यतः कौन-सा प्रभाव जुड़ा होता है?` },
    options: [ { en: `Weaker monsoon and below-normal rainfall`, hi: `कमज़ोर मानसून और सामान्य से कम वर्षा` }, { en: `Stronger monsoon and floods everywhere`, hi: `प्रबल मानसून और हर जगह बाढ़` }, { en: `Early onset of monsoon over Kerala every time`, hi: `हर बार केरल पर मानसून का जल्दी आगमन` }, { en: `More western disturbances in summer`, hi: `गर्मियों में अधिक पश्चिमी विक्षोभ` } ],
    answer: 0,
    explain: { en: `El Niño (warming of the eastern Pacific) usually weakens the Indian monsoon, often causing droughts (though not in every El Niño year). It does not guarantee early onset, and western disturbances are mainly a winter feature.`, hi: `एल नीनो (पूर्वी प्रशांत का गर्म होना) सामान्यतः भारतीय मानसून को कमज़ोर करता है, प्रायः सूखा लाता है (हालाँकि हर एल नीनो वर्ष में नहीं)। यह जल्दी आगमन की गारंटी नहीं देता, और पश्चिमी विक्षोभ मुख्यतः शीत ऋतु की घटना है।` }
  },
  {
    id: 'g10-q15', unit: 'g10', topic: 'g10-t4', kind: 'pyq',
    q: { en: `Which one of the following is NOT a characteristic of black (regur) soil?`, hi: `निम्नलिखित में से कौन-सी काली (रेगुर) मृदा की विशेषता नहीं है?` },
    options: [ { en: `It is formed from Deccan Trap basalt`, hi: `यह दक्कन ट्रैप बेसाल्ट से बनती है` }, { en: `It is rich in nitrogen and phosphorus`, hi: `यह नाइट्रोजन और फ़ॉस्फ़ोरस में समृद्ध है` }, { en: `It develops deep cracks when dry`, hi: `सूखने पर इसमें गहरी दरारें पड़ती हैं` }, { en: `It has high moisture-retaining capacity`, hi: `इसकी नमी धारण क्षमता अधिक है` } ],
    answer: 1,
    explain: { en: `Black soil is POOR in nitrogen, phosphorus and organic matter; it is rich in iron, lime, magnesium and potash. The other three statements are true features.`, hi: `काली मृदा नाइट्रोजन, फ़ॉस्फ़ोरस और जैव पदार्थ में निर्धन है; यह लोहा, चूना, मैग्नीशियम और पोटाश में समृद्ध है। बाकी तीन कथन सही विशेषताएँ हैं।` }
  },
  {
    id: 'g10-q16', unit: 'g10', topic: 'g10-t4', kind: 'pyq',
    q: { en: `Match List-I (Soil) with List-II (Feature):<br>List-I: A. Black  B. Laterite  C. Saline-alkaline  D. Red<br>List-II: I. Colour due to iron oxide  II. Reclaimed by gypsum  III. Formed by intense leaching  IV. Self-ploughing`, hi: `सूची-I (मृदा) को सूची-II (विशेषता) से सुमेलित कीजिए:<br>सूची-I: A. काली  B. लैटेराइट  C. लवणीय-क्षारीय  D. लाल<br>सूची-II: I. लौह ऑक्साइड के कारण रंग  II. जिप्सम से सुधार  III. तीव्र निक्षालन से निर्मित  IV. स्वतः जुताई` },
    options: [ 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-I, D-II', 'A-IV, B-III, C-II, D-I', 'A-IV, B-II, C-III, D-I' ],
    answer: 2,
    explain: { en: `Black — self-ploughing (swells and cracks); laterite — leaching under heavy rain; saline-alkaline (reh, kallar, usar) — reclaimed with gypsum; red — colour from iron oxide.`, hi: `काली — स्वतः जुताई (फूलना और दरारें); लैटेराइट — भारी वर्षा में निक्षालन; लवणीय-क्षारीय (रेह, कल्लर, ऊसर) — जिप्सम से सुधार; लाल — लौह ऑक्साइड से रंग।` }
  },
  {
    id: 'g10-q17', unit: 'g10', topic: 'g10-t4', kind: 'practice',
    q: { en: `The mangrove forests of the Sundarbans are named after which characteristic tree?`, hi: `सुंदरबन के मैंग्रोव वनों का नाम किस विशिष्ट वृक्ष पर पड़ा है?` },
    options: [ { en: `Sal`, hi: `साल` }, { en: `Teak`, hi: `सागौन` }, { en: `Deodar`, hi: `देवदार` }, { en: `Sundari`, hi: `सुंदरी` } ],
    answer: 3,
    explain: { en: `The sundari tree gives the Sundarbans its name. Sal and teak are tropical deciduous trees; deodar is a Himalayan conifer.`, hi: `सुंदरी वृक्ष से सुंदरबन का नाम पड़ा। साल और सागौन उष्णकटिबंधीय पर्णपाती वृक्ष हैं; देवदार हिमालयी शंकुधारी है।` }
  },
  {
    id: 'g10-q18', unit: 'g10', topic: 'g10-t5', kind: 'pyq',
    q: { en: `Match List-I (Mine) with List-II (Mineral):<br>List-I: A. Bailadila  B. Khetri  C. Koderma  D. Zawar<br>List-II: I. Lead–zinc  II. Mica  III. Copper  IV. Iron ore`, hi: `सूची-I (खदान) को सूची-II (खनिज) से सुमेलित कीजिए:<br>सूची-I: A. बैलाडीला  B. खेतड़ी  C. कोडरमा  D. ज़ावर<br>सूची-II: I. सीसा–जस्ता  II. अभ्रक  III. ताँबा  IV. लौह अयस्क` },
    options: [ 'A-IV, B-III, C-II, D-I', 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-I, D-II', 'A-IV, B-II, C-III, D-I' ],
    answer: 0,
    explain: { en: `Bailadila (Chhattisgarh) — iron ore; Khetri (Rajasthan) — copper; Koderma (Jharkhand) — mica; Zawar (Rajasthan) — lead–zinc.`, hi: `बैलाडीला (छत्तीसगढ़) — लौह अयस्क; खेतड़ी (राजस्थान) — ताँबा; कोडरमा (झारखंड) — अभ्रक; ज़ावर (राजस्थान) — सीसा–जस्ता।` }
  },
  {
    id: 'g10-q19', unit: 'g10', topic: 'g10-t5', kind: 'pyq',
    q: { en: `Arrange the following in chronological order:<br>A. Discovery of oil at Mumbai High<br>B. Start of Digboi refinery<br>C. Commissioning of Tarapur atomic power station<br>D. Establishment of TISCO at Jamshedpur`, hi: `निम्नलिखित को कालक्रम में व्यवस्थित कीजिए:<br>A. मुंबई हाई में तेल की खोज<br>B. डिगबोई रिफ़ाइनरी का आरंभ<br>C. तारापुर परमाणु बिजलीघर का प्रारंभ<br>D. जमशेदपुर में टिस्को की स्थापना` },
    options: [ 'B, C, D, A', 'B, D, C, A', 'D, B, C, A', 'B, D, A, C' ],
    answer: 1,
    explain: { en: `Digboi refinery (1901) → TISCO (1907) → Tarapur (1969) → Mumbai High oil discovery (1974).`, hi: `डिगबोई रिफ़ाइनरी (1901) → टिस्को (1907) → तारापुर (1969) → मुंबई हाई में तेल की खोज (1974)।` }
  },
  {
    id: 'g10-q20', unit: 'g10', topic: 'g10-t5', kind: 'practice',
    q: { en: `India's largest coking coal field is:`, hi: `भारत का सबसे बड़ा कोकिंग कोयला क्षेत्र है:` },
    options: [ { en: `Raniganj`, hi: `रानीगंज` }, { en: `Jharia`, hi: `झरिया` }, { en: `Singareni`, hi: `सिंगरेनी` }, { en: `Talcher`, hi: `तालचेर` } ],
    answer: 1,
    explain: { en: `Jharia (Damodar valley, Jharkhand) is the main store of coking coal for steel plants. Raniganj is also in the Damodar valley (West Bengal); Singareni (Telangana) and Talcher (Odisha) mainly supply non-coking/thermal coal.`, hi: `झरिया (दामोदर घाटी, झारखंड) इस्पात संयंत्रों के लिए कोकिंग कोयले का मुख्य भंडार है। रानीगंज भी दामोदर घाटी (पश्चिम बंगाल) में है; सिंगरेनी (तेलंगाना) और तालचेर (ओडिशा) मुख्यतः गैर-कोकिंग/तापीय कोयला देते हैं।` }
  },
  {
    id: 'g10-q21', unit: 'g10', topic: 'g10-t9', kind: 'practice',
    q: { en: `The Damodar Valley Corporation (1948) was modelled on:`, hi: `दामोदर घाटी निगम (1948) किसके आदर्श पर बनाया गया?` },
    options: [ { en: `Hoover Dam project of Colorado`, hi: `कोलोराडो की हूवर बाँध परियोजना` }, { en: `Aswan High Dam of Egypt`, hi: `मिस्र का असवान उच्च बाँध` }, { en: `Three Gorges project of China`, hi: `चीन की थ्री गॉर्जेस परियोजना` }, { en: `Tennessee Valley Authority of the USA`, hi: `अमेरिका का टेनेसी घाटी प्राधिकरण` } ],
    answer: 3,
    explain: { en: `DVC, India's first multipurpose river valley project, was based on the Tennessee Valley Authority (1933), an integrated regional development model. The Aswan and Three Gorges dams came later; Hoover Dam is a single dam, not a regional authority.`, hi: `भारत की पहली बहुउद्देशीय नदी घाटी परियोजना DVC, टेनेसी घाटी प्राधिकरण (1933) — एक समन्वित प्रादेशिक विकास मॉडल — पर आधारित थी। असवान और थ्री गॉर्जेस बाद में बने; हूवर एक अकेला बाँध है, प्रादेशिक प्राधिकरण नहीं।` }
  },
  {
    id: 'g10-q22', unit: 'g10', topic: 'g10-t6', kind: 'pyq',
    q: { en: `The Planning Commission divided India into how many agro-climatic regions?`, hi: `योजना आयोग ने भारत को कितने कृषि-जलवायु प्रदेशों में बाँटा?` },
    options: [ '20', '127', '15', '8' ],
    answer: 2,
    explain: { en: `Planning Commission (1988–89) — 15 agro-climatic regions. 127 is the number of ICAR's NARP agro-climatic zones; 20 is NBSS&LUP's agro-ecological regions; 8 is ICAR's soil groups.`, hi: `योजना आयोग (1988–89) — 15 कृषि-जलवायु प्रदेश। 127 ICAR के NARP कृषि-जलवायु क्षेत्रों की संख्या है; 20 NBSS&LUP के कृषि-पारिस्थितिक प्रदेश; 8 ICAR के मृदा समूह।` }
  },
  {
    id: 'g10-q23', unit: 'g10', topic: 'g10-t6', kind: 'pyq',
    q: { en: `Which one of the following is NOT one of the Planning Commission's 15 agro-climatic regions?`, hi: `निम्नलिखित में से कौन-सा योजना आयोग के 15 कृषि-जलवायु प्रदेशों में से नहीं है?` },
    options: [ { en: `Trans-Gangetic Plains Region`, hi: `ट्रांस-गंगा मैदान प्रदेश` }, { en: `Western Dry Region`, hi: `पश्चिमी शुष्क प्रदेश` }, { en: `Islands Region`, hi: `द्वीप प्रदेश` }, { en: `North-Eastern Hills Region`, hi: `उत्तर-पूर्वी पहाड़ी प्रदेश` } ],
    answer: 3,
    explain: { en: `There is no separate "North-Eastern Hills Region" — the North-east falls mainly in the Eastern Himalayan Region. Trans-Gangetic Plains, Western Dry and Islands are all among the 15.`, hi: `कोई अलग "उत्तर-पूर्वी पहाड़ी प्रदेश" नहीं है — उत्तर-पूर्व मुख्यतः पूर्वी हिमालयी प्रदेश में आता है। ट्रांस-गंगा मैदान, पश्चिमी शुष्क और द्वीप — तीनों 15 में शामिल हैं।` }
  },
  {
    id: 'g10-q24', unit: 'g10', topic: 'g10-t6', kind: 'pyq',
    q: { en: `Match List-I (Crop) with List-II (Leading producing state):<br>List-I: A. Tea  B. Coffee  C. Natural rubber  D. Jute<br>List-II: I. West Bengal  II. Kerala  III. Karnataka  IV. Assam`, hi: `सूची-I (फ़सल) को सूची-II (अग्रणी उत्पादक राज्य) से सुमेलित कीजिए:<br>सूची-I: A. चाय  B. कॉफ़ी  C. प्राकृतिक रबर  D. जूट<br>सूची-II: I. पश्चिम बंगाल  II. केरल  III. कर्नाटक  IV. असम` },
    options: [ 'A-I, B-III, C-II, D-IV', 'A-IV, B-II, C-III, D-I', 'A-IV, B-III, C-I, D-II', 'A-IV, B-III, C-II, D-I' ],
    answer: 3,
    explain: { en: `Tea — Assam; coffee — Karnataka; natural rubber — Kerala; jute — West Bengal. Option 2 swaps Karnataka and Kerala; option 1 swaps Assam and West Bengal (both grow tea, but Assam leads; WB leads jute).`, hi: `चाय — असम; कॉफ़ी — कर्नाटक; प्राकृतिक रबर — केरल; जूट — पश्चिम बंगाल। दूसरा विकल्प कर्नाटक और केरल को उलटता है; पहला असम और पश्चिम बंगाल को (दोनों चाय उगाते हैं, पर असम अग्रणी है; जूट में प. बंगाल अग्रणी)।` }
  },
  {
    id: 'g10-q25', unit: 'g10', topic: 'g10-t7', kind: 'practice',
    q: { en: `The Rourkela steel plant was set up with the collaboration of:`, hi: `राउरकेला इस्पात संयंत्र किसके सहयोग से स्थापित हुआ?` },
    options: [ { en: `West Germany`, hi: `पश्चिम जर्मनी` }, { en: `USSR`, hi: `सोवियत संघ` }, { en: `United Kingdom`, hi: `ब्रिटेन` }, { en: `Japan`, hi: `जापान` } ],
    answer: 0,
    explain: { en: `Rourkela (Odisha) — West Germany. Bhilai and Bokaro — USSR. Durgapur — United Kingdom.`, hi: `राउरकेला (ओडिशा) — पश्चिम जर्मनी। भिलाई और बोकारो — सोवियत संघ। दुर्गापुर — ब्रिटेन।` }
  },
  {
    id: 'g10-q26', unit: 'g10', topic: 'g10-t7', kind: 'pyq',
    q: { en: `Arrange the following in chronological order:<br>A. New Industrial Policy (liberalisation)<br>B. Establishment of TISCO, Jamshedpur<br>C. First jute mill at Rishra<br>D. First successful cotton mill at Mumbai`, hi: `निम्नलिखित को कालक्रम में व्यवस्थित कीजिए:<br>A. नई औद्योगिक नीति (उदारीकरण)<br>B. टिस्को, जमशेदपुर की स्थापना<br>C. रिशरा में पहली जूट मिल<br>D. मुंबई में पहली सफल सूती मिल` },
    options: [ 'C, D, B, A', 'D, B, C, A', 'D, C, B, A', 'D, C, A, B' ],
    answer: 2,
    explain: { en: `Cotton mill, Mumbai (1854) → jute mill, Rishra (1855) → TISCO (1907) → New Industrial Policy (1991). The cotton and jute mills are only a year apart — cotton came first.`, hi: `सूती मिल, मुंबई (1854) → जूट मिल, रिशरा (1855) → टिस्को (1907) → नई औद्योगिक नीति (1991)। सूती और जूट मिलें केवल एक वर्ष के अंतर पर हैं — सूती पहले आई।` }
  },
  {
    id: 'g10-q27', unit: 'g10', topic: 'g10-t8', kind: 'pyq',
    q: { en: `According to Census 2011, the sex ratio of India (females per 1,000 males) is:`, hi: `जनगणना 2011 के अनुसार भारत का लिंगानुपात (प्रति 1,000 पुरुषों पर स्त्रियाँ) है:` },
    options: [ '943', '933', '940', '919' ],
    answer: 0,
    explain: { en: `Census 2011: overall sex ratio 943. 933 was the 2001 figure; 919 is the 2011 child sex ratio (0–6 years); 940 was the provisional (not final) 2011 figure.`, hi: `जनगणना 2011: समग्र लिंगानुपात 943। 933 वर्ष 2001 का आँकड़ा था; 919 वर्ष 2011 का शिशु लिंगानुपात (0–6 वर्ष) है; 940 वर्ष 2011 का अनंतिम (अंतिम नहीं) आँकड़ा था।` }
  },
  {
    id: 'g10-q28', unit: 'g10', topic: 'g10-t8', kind: 'pyq',
    q: { en: `Which state had the highest population density according to Census 2011?`, hi: `जनगणना 2011 के अनुसार किस राज्य का जनसंख्या घनत्व सर्वाधिक था?` },
    options: [ { en: `West Bengal`, hi: `पश्चिम बंगाल` }, { en: `Kerala`, hi: `केरल` }, { en: `Uttar Pradesh`, hi: `उत्तर प्रदेश` }, { en: `Bihar`, hi: `बिहार` } ],
    answer: 3,
    explain: { en: `Bihar — 1,106 persons/km² (highest). West Bengal is second; Kerala and UP follow. UP has the largest population, but not the highest density.`, hi: `बिहार — 1,106 व्यक्ति/किमी² (सर्वाधिक)। पश्चिम बंगाल दूसरे स्थान पर; फिर केरल और उ.प्र.। उ.प्र. की जनसंख्या सबसे अधिक है, पर घनत्व सर्वाधिक नहीं।` }
  },
  {
    id: 'g10-q29', unit: 'g10', topic: 'g10-t8', kind: 'pyq',
    q: { en: `Assertion (A): The year 1921 is called the "year of great divide" in India's demographic history.<br>Reason (R): The first synchronous census of India was conducted in 1881.`, hi: `अभिकथन (A): भारत के जनांकिकीय इतिहास में वर्ष 1921 को "महाविभाजन वर्ष" कहा जाता है।<br>कारण (R): भारत की पहली समकालिक जनगणना 1881 में हुई।` },
    options: AR,
    answer: 1,
    explain: { en: `Both statements are true, but R does not explain A. 1921 is the "great divide" because 1911–21 was the last decade of population decline; after 1921 the population has grown continuously.`, hi: `दोनों कथन सही हैं, पर R, A की व्याख्या नहीं करता। 1921 "महाविभाजन" इसलिए है क्योंकि 1911–21 जनसंख्या घटने वाला अंतिम दशक था; 1921 के बाद जनसंख्या लगातार बढ़ी है।` }
  },
  {
    id: 'g10-q30', unit: 'g10', topic: 'g10-t9', kind: 'pyq',
    q: { en: `Match List-I (Port) with List-II (Feature):<br>List-I: A. Deendayal (Kandla)  B. Visakhapatnam  C. Kochi  D. Kolkata<br>List-II: I. Riverine port with silting problem  II. Natural harbour on a lagoon  III. Deepest land-locked harbour  IV. Tidal port`, hi: `सूची-I (पत्तन) को सूची-II (विशेषता) से सुमेलित कीजिए:<br>सूची-I: A. दीनदयाल (कांडला)  B. विशाखापत्तनम  C. कोच्चि  D. कोलकाता<br>सूची-II: I. गाद की समस्या वाला नदीय पत्तन  II. लैगून पर प्राकृतिक पोताश्रय  III. सबसे गहरा स्थल-रुद्ध पोताश्रय  IV. ज्वारीय पत्तन` },
    options: [ 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-I, D-II', 'A-IV, B-III, C-II, D-I', 'A-II, B-III, C-IV, D-I' ],
    answer: 2,
    explain: { en: `Kandla — tidal port in the Gulf of Kachchh; Visakhapatnam — deepest land-locked, protected harbour; Kochi — natural harbour at the Vembanad lagoon; Kolkata — riverine port on the Hugli with heavy silting.`, hi: `कांडला — कच्छ की खाड़ी में ज्वारीय पत्तन; विशाखापत्तनम — सबसे गहरा स्थल-रुद्ध, सुरक्षित पोताश्रय; कोच्चि — वेम्बनाड लैगून पर प्राकृतिक पोताश्रय; कोलकाता — हुगली पर भारी गाद वाला नदीय पत्तन।` }
  }
  );
})();
