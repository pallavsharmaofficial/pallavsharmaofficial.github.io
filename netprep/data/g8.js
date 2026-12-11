window.NETDATA = window.NETDATA || { units: [], questions: [] };

/* ===== Unit VIII : Geographic Thought ===== */
window.NETDATA.units.push({
  id: 'g8',
  paper: 2,
  code: 'Unit VIII',
  title: { en: `Geographic Thought`, hi: `भौगोलिक चिंतन` },
  tier: 1,
  weight: { en: `~8–12 questions`, hi: `~8–12 प्रश्न` },
  hours: 8,
  overview: {
    en: `The history and philosophy of geography: from Greek and Arab scholars, through the German and French schools, to the quantitative revolution and the modern approaches (behavioural, humanistic, radical, feminist, postmodern). NTA loves match-the-book-with-author, match-the-concept-with-thinker, chronology of thinkers or books, and assertion–reason on determinism vs possibilism. Memorise names, books, years and key terms.`,
    hi: `भूगोल का इतिहास और दर्शन: यूनानी और अरब विद्वानों से लेकर जर्मन और फ्रांसीसी संप्रदाय, फिर मात्रात्मक क्रांति (Quantitative Revolution) और आधुनिक उपागम (व्यवहारवादी, मानववादी, आमूलवादी, नारीवादी, उत्तर-आधुनिक)। NTA पुस्तक–लेखक मिलान, विचार–विचारक मिलान, विचारकों या पुस्तकों का कालक्रम और नियतिवाद बनाम संभववाद पर अभिकथन–कारण प्रश्न बहुत पूछता है। नाम, पुस्तकें, वर्ष और मुख्य शब्द याद करें।`
  },
  sources: [
    'Majid Husain — Evolution of Geographical Thought',
    'R.D. Dikshit — Geographical Thought: A Contextual History of Ideas',
    'R.J. Johnston — Geography and Geographers: Anglo-American Human Geography since 1945',
    'Richard Hartshorne — The Nature of Geography',
    'Preston E. James & G.J. Martin — All Possible Worlds: A History of Geographical Ideas',
    'NCERT Class XII — Fundamentals of Human Geography (Chapter 1)'
  ],
  topics: [
  /* ---------- t1 ---------- */
  {
    id: 'g8-t1',
    title: { en: `Ancient Greek, Roman, Indian and Arab Geography`, hi: `प्राचीन यूनानी, रोमन, भारतीय एवं अरब भूगोल` },
    concept: {
      en: `<p>Geography as a written discipline began with the <b>Greeks</b>. They gave two traditions: the <b>mathematical</b> tradition (shape and size of the earth, latitude–longitude, maps) and the <b>literary/descriptive</b> tradition (description of places and peoples).</p>
<ul>
<li><b>Thales</b> and <b>Anaximander</b> (Miletus school): Anaximander is credited with the first world map.</li>
<li><b>Hecataeus</b>: wrote <i>Ges Periodos</i> (Travels round the Earth); some call him the father of geography.</li>
<li><b>Herodotus</b> (5th c. BC): "father of history"; travelled widely; his <i>Histories</i> describe places, peoples and the Nile. He saw history and geography as linked.</li>
<li><b>Aristotle</b>: gave proofs that the earth is a sphere (curved shadow on the moon during a lunar eclipse); discussed habitable zones.</li>
<li><b>Eratosthenes</b> (3rd c. BC, librarian at Alexandria): first used the word <b>"Geographica"</b>; measured the earth's circumference using the sun's angle at Syene and Alexandria — remarkably close to the true value. Often called the <b>father of geography</b>.</li>
<li><b>Hipparchus</b>: divided the circle into 360 degrees and proposed a grid of latitude and longitude.</li>
</ul>
<p><b>Romans</b> were practical: <b>Strabo</b> wrote <i>Geographica</i> in 17 books — a regional, descriptive account of the known world (the literary tradition). <b>Ptolemy</b> (2nd c. AD, Alexandria) wrote <i>Guide to Geography (Geographike Hyphegesis)</i> in 8 books, listing coordinates of thousands of places, and the astronomical work <i>Almagest</i> (earth-centred universe). He used a smaller value of the earth's size, a mistake that later encouraged Columbus. Strabo = descriptive/regional; Ptolemy = mathematical/cartographic.</p>
<p><b>Ancient India</b>: Puranas describe the earth as seven concentric continents (dvipas) with Jambudvipa at the centre; Aryabhata stated that the earth rotates on its axis; Varahamihira wrote <i>Brihat Samhita</i>.</p>
<p><b>Arab geographers</b> (8th–14th c.) preserved Greek knowledge in the European "Dark Ages" and added travel accounts: <b>Al-Masudi</b> ("Herodotus of the Arabs"), <b>Al-Biruni</b> (<i>Kitab-ul-Hind</i>, on India), <b>Al-Idrisi</b> (map for King Roger II of Sicily — "Book of Roger"), <b>Ibn Battuta</b> (traveller, <i>Rihla</i>, visited India under Muhammad bin Tughlaq), <b>Ibn Khaldun</b> (<i>Muqaddimah</i>; environment shapes human character, cyclic rise and fall of dynasties).</p>`,
      hi: `<p>लिखित विषय के रूप में भूगोल की शुरुआत <b>यूनानियों</b> से हुई। उन्होंने दो परंपराएँ दीं: <b>गणितीय परंपरा</b> (पृथ्वी का आकार और माप, अक्षांश–देशांतर, मानचित्र) और <b>साहित्यिक/वर्णनात्मक परंपरा</b> (स्थानों और लोगों का वर्णन)।</p>
<ul>
<li><b>थेल्स</b> और <b>एनेक्सीमेंडर</b> (मिलेटस संप्रदाय): एनेक्सीमेंडर को पहला विश्व मानचित्र बनाने का श्रेय दिया जाता है।</li>
<li><b>हिकेटियस</b>: <i>गेस पीरियोडस</i> (पृथ्वी का भ्रमण) लिखी; कुछ लोग इन्हें भूगोल का जनक कहते हैं।</li>
<li><b>हेरोडोटस</b> (5वीं सदी ई.पू.): "इतिहास के जनक"; खूब यात्राएँ कीं; उनकी <i>हिस्ट्रीज़</i> में स्थानों, लोगों और नील नदी का वर्णन है। वे इतिहास और भूगोल को जुड़ा मानते थे।</li>
<li><b>अरस्तू</b>: पृथ्वी के गोलाकार होने के प्रमाण दिए (चंद्रग्रहण में चंद्रमा पर पृथ्वी की गोल छाया); रहने योग्य कटिबंधों की चर्चा की।</li>
<li><b>इरेटोस्थनीज़</b> (तीसरी सदी ई.पू., अलेक्ज़ेंड्रिया के पुस्तकालयाध्यक्ष): <b>"ज्योग्राफ़िका"</b> शब्द का पहली बार प्रयोग किया; साइने और अलेक्ज़ेंड्रिया में सूर्य के कोण से पृथ्वी की परिधि मापी — जो वास्तविक मान के काफ़ी निकट थी। इन्हें प्रायः <b>भूगोल का जनक</b> कहा जाता है।</li>
<li><b>हिपार्कस</b>: वृत्त को 360 अंशों में बाँटा और अक्षांश–देशांतर की जाली का सुझाव दिया।</li>
</ul>
<p><b>रोमन</b> व्यावहारिक थे: <b>स्ट्रैबो</b> ने 17 खंडों में <i>ज्योग्राफ़िका</i> लिखी — ज्ञात विश्व का प्रादेशिक, वर्णनात्मक विवरण (साहित्यिक परंपरा)। <b>टॉलेमी</b> (दूसरी सदी ई., अलेक्ज़ेंड्रिया) ने 8 खंडों में <i>गाइड टू ज्योग्राफ़ी (Geographike Hyphegesis)</i> लिखी, जिसमें हज़ारों स्थानों के निर्देशांक हैं, और खगोल ग्रंथ <i>अलमागेस्ट</i> (पृथ्वी-केंद्रित ब्रह्मांड)। उन्होंने पृथ्वी का छोटा माप अपनाया — इसी भूल ने बाद में कोलंबस को प्रोत्साहित किया। स्ट्रैबो = वर्णनात्मक/प्रादेशिक; टॉलेमी = गणितीय/मानचित्रीय।</p>
<p><b>प्राचीन भारत</b>: पुराणों में पृथ्वी को सात संकेंद्रित द्वीपों के रूप में बताया गया है, जिनके केंद्र में जम्बूद्वीप है; आर्यभट ने कहा कि पृथ्वी अपनी धुरी पर घूमती है; वराहमिहिर ने <i>बृहत्संहिता</i> लिखी।</p>
<p><b>अरब भूगोलवेत्ताओं</b> (8वीं–14वीं सदी) ने यूरोप के "अंधकार युग" में यूनानी ज्ञान को बचाए रखा और यात्रा-वृत्तांत जोड़े: <b>अल-मसूदी</b> ("अरबों का हेरोडोटस"), <b>अल-बिरूनी</b> (<i>किताब-उल-हिंद</i>, भारत पर), <b>अल-इदरीसी</b> (सिसिली के राजा रोजर द्वितीय के लिए मानचित्र — "रोजर की पुस्तक"), <b>इब्न बतूता</b> (यात्री, <i>रिहला</i>, मुहम्मद बिन तुगलक के समय भारत आए), <b>इब्न खल्दून</b> (<i>मुक़द्दिमा</i>; पर्यावरण मानव स्वभाव को प्रभावित करता है, राजवंशों का चक्रीय उत्थान-पतन)।</p>`
    },
    keyPoints: [
      { en: `Eratosthenes first used the term "Geographica" and measured the earth's circumference (Syene–Alexandria method).`, hi: `इरेटोस्थनीज़ ने पहली बार "ज्योग्राफ़िका" शब्द प्रयोग किया और पृथ्वी की परिधि मापी (साइने–अलेक्ज़ेंड्रिया विधि)।` },
      { en: `Herodotus = "father of history"; Hecataeus and Eratosthenes are both called "father of geography" in different books.`, hi: `हेरोडोटस = "इतिहास के जनक"; अलग-अलग पुस्तकों में हिकेटियस और इरेटोस्थनीज़ दोनों को "भूगोल का जनक" कहा गया है।` },
      { en: `Strabo — Geographica (17 books), descriptive/regional; Ptolemy — Guide to Geography (8 books) and Almagest, mathematical.`, hi: `स्ट्रैबो — ज्योग्राफ़िका (17 खंड), वर्णनात्मक/प्रादेशिक; टॉलेमी — गाइड टू ज्योग्राफ़ी (8 खंड) और अलमागेस्ट, गणितीय।` },
      { en: `Hipparchus — 360° circle and the latitude–longitude grid.`, hi: `हिपार्कस — 360° का वृत्त और अक्षांश–देशांतर जाली।` },
      { en: `Aristotle proved the earth is spherical from the curved shadow during lunar eclipses.`, hi: `अरस्तू ने चंद्रग्रहण की वक्र छाया से पृथ्वी को गोलाकार सिद्ध किया।` },
      { en: `Al-Idrisi made the world map for King Roger II of Sicily ("Book of Roger").`, hi: `अल-इदरीसी ने सिसिली के राजा रोजर द्वितीय के लिए विश्व मानचित्र बनाया ("रोजर की पुस्तक")।` },
      { en: `Al-Biruni — Kitab-ul-Hind; Ibn Battuta — Rihla; Ibn Khaldun — Muqaddimah; Al-Masudi — "Herodotus of the Arabs".`, hi: `अल-बिरूनी — किताब-उल-हिंद; इब्न बतूता — रिहला; इब्न खल्दून — मुक़द्दिमा; अल-मसूदी — "अरबों का हेरोडोटस"।` },
      { en: `Arabs preserved and translated Greek works (e.g. Ptolemy) during Europe's Dark Ages.`, hi: `यूरोप के अंधकार युग में अरबों ने यूनानी ग्रंथों (जैसे टॉलेमी) को संरक्षित और अनूदित किया।` }
    ],
    example: {
      en: `Eratosthenes noticed that at noon on the summer solstice the sun shone straight down a well at Syene (near modern Aswan, Egypt), but at Alexandria it made an angle of about 7.2° (1/50 of a circle). Multiplying the Syene–Alexandria distance by 50 gave the earth's circumference.`,
      hi: `इरेटोस्थनीज़ ने देखा कि ग्रीष्म संक्रांति की दोपहर को साइने (आज के असवान, मिस्र के पास) में सूर्य कुएँ में सीधा चमकता था, पर अलेक्ज़ेंड्रिया में लगभग 7.2° (वृत्त का 1/50) का कोण बनाता था। साइने–अलेक्ज़ेंड्रिया दूरी को 50 से गुणा करने पर पृथ्वी की परिधि मिली।`
    },
    table: {
      title: 'Classical & Arab scholars at a glance',
      head: ['Scholar', 'Work / contribution', 'Tradition'],
      rows: [
        ['Hecataeus', 'Ges Periodos', 'Descriptive'],
        ['Herodotus', 'Histories; father of history', 'Descriptive'],
        ['Eratosthenes', 'Coined Geographica; earth circumference', 'Mathematical'],
        ['Hipparchus', '360°, lat–long grid', 'Mathematical'],
        ['Strabo', 'Geographica (17 books)', 'Descriptive / regional'],
        ['Ptolemy', 'Guide to Geography (8 books), Almagest', 'Mathematical / cartographic'],
        ['Al-Masudi', 'Herodotus of the Arabs', 'Arab'],
        ['Al-Biruni', 'Kitab-ul-Hind', 'Arab'],
        ['Al-Idrisi', 'Map for Roger II of Sicily', 'Arab'],
        ['Ibn Battuta', 'Rihla (travels)', 'Arab'],
        ['Ibn Khaldun', 'Muqaddimah', 'Arab']
      ]
    },
    trick: {
      en: `"Strabo Stories, Ptolemy Points" — Strabo told stories of regions (descriptive), Ptolemy plotted points (coordinates). And "E for Earth-measure": Eratosthenes measured the Earth.`,
      hi: `"स्ट्रैबो की कहानियाँ, टॉलेमी के बिंदु" — स्ट्रैबो ने प्रदेशों की कहानियाँ (वर्णन) लिखीं, टॉलेमी ने बिंदु (निर्देशांक) अंकित किए। और "इ से पृथ्वी का माप": इरेटोस्थनीज़ ने पृथ्वी मापी।`
    },
    mindmap: { label: 'Early Geography', children: [
      { label: 'Greek', children: [ { label: 'Anaximander — first map' }, { label: 'Herodotus — Histories' }, { label: 'Eratosthenes — circumference' }, { label: 'Hipparchus — 360°' } ] },
      { label: 'Roman era', children: [ { label: 'Strabo — 17 books' }, { label: 'Ptolemy — 8 books, Almagest' } ] },
      { label: 'Arab', children: [ { label: 'Al-Idrisi — Roger II' }, { label: 'Al-Biruni — Kitab-ul-Hind' }, { label: 'Ibn Khaldun — Muqaddimah' }, { label: 'Ibn Battuta — Rihla' } ] },
      { label: 'Indian', children: [ { label: 'Puranas — 7 dvipas' }, { label: 'Aryabhata — rotation' } ] }
    ] },
    asked: {
      en: `Usually 1 question: match scholar with work (Strabo–Geographica, Ptolemy–Almagest, Al-Biruni–Kitab-ul-Hind), "who first used the term Geography / measured the earth", or chronology (Herodotus → Eratosthenes → Strabo → Ptolemy).`,
      hi: `प्रायः 1 प्रश्न: विद्वान का कृति से मिलान (स्ट्रैबो–ज्योग्राफ़िका, टॉलेमी–अलमागेस्ट, अल-बिरूनी–किताब-उल-हिंद), "भूगोल शब्द पहले किसने प्रयोग किया / पृथ्वी किसने मापी", या कालक्रम (हेरोडोटस → इरेटोस्थनीज़ → स्ट्रैबो → टॉलेमी)।`
    },
    answer: {
      en: `<p><b>Intro:</b> Classical geography laid the two foundations of the subject — mathematical and descriptive — and Arab scholars carried it through the medieval period.</p>
<p><b>1. Greek contribution:</b> Miletus school, Hecataeus, Herodotus; Aristotle's proofs of sphericity; Eratosthenes' measurement and the term Geographica; Hipparchus' grid.</p>
<p><b>2. Roman period:</b> Strabo's regional description (17 books) vs Ptolemy's coordinates and projection (8 books) — the beginning of the regional vs systematic/mathematical split.</p>
<p><b>3. Ancient Indian ideas:</b> Puranic dvipas, Aryabhata, Varahamihira.</p>
<p><b>4. Arab contribution:</b> translation and preservation; travel (Ibn Battuta, Al-Masudi); regional study (Al-Biruni); cartography (Al-Idrisi); man–environment (Ibn Khaldun).</p>
<p><b>Diagram:</b> Eratosthenes' Syene–Alexandria sketch (sun rays, well, angle 7.2°).</p>
<p><b>Conclusion:</b> These ideas were rediscovered in Renaissance Europe (Ptolemy's maps were reprinted) and formed the base of modern geography.</p>`,
      hi: `<p><b>भूमिका:</b> शास्त्रीय भूगोल ने विषय की दो नींवें रखीं — गणितीय और वर्णनात्मक — और अरब विद्वानों ने इसे मध्यकाल तक आगे बढ़ाया।</p>
<p><b>1. यूनानी योगदान:</b> मिलेटस संप्रदाय, हिकेटियस, हेरोडोटस; अरस्तू के गोलाकारता के प्रमाण; इरेटोस्थनीज़ का माप और "ज्योग्राफ़िका" शब्द; हिपार्कस की जाली।</p>
<p><b>2. रोमन काल:</b> स्ट्रैबो का प्रादेशिक वर्णन (17 खंड) बनाम टॉलेमी के निर्देशांक और प्रक्षेप (8 खंड) — प्रादेशिक बनाम क्रमबद्ध/गणितीय विभाजन की शुरुआत।</p>
<p><b>3. प्राचीन भारतीय विचार:</b> पुराणों के द्वीप, आर्यभट, वराहमिहिर।</p>
<p><b>4. अरब योगदान:</b> अनुवाद और संरक्षण; यात्राएँ (इब्न बतूता, अल-मसूदी); प्रादेशिक अध्ययन (अल-बिरूनी); मानचित्रकला (अल-इदरीसी); मानव–पर्यावरण (इब्न खल्दून)।</p>
<p><b>चित्र:</b> इरेटोस्थनीज़ का साइने–अलेक्ज़ेंड्रिया रेखाचित्र (सूर्य किरणें, कुआँ, 7.2° का कोण)।</p>
<p><b>निष्कर्ष:</b> पुनर्जागरण काल के यूरोप में इन विचारों की पुनः खोज हुई (टॉलेमी के मानचित्र दोबारा छपे) और ये आधुनिक भूगोल का आधार बने।</p>`
    }
  },
  /* ---------- t2 ---------- */
  {
    id: 'g8-t2',
    title: { en: `German School: Varenius, Kant, Humboldt, Ritter, Ratzel, Richthofen, Hettner`, hi: `जर्मन संप्रदाय: वेरेनियस, कांट, हम्बोल्ट, रिटर, रैटज़ेल, रिचथोफ़ेन, हेटनर` },
    concept: {
      en: `<p>Modern scientific geography was born in Germany.</p>
<ul>
<li><b>Bernhardus Varenius</b> — <i>Geographia Generalis</i> (1650): divided geography into <b>general</b> (laws applicable to the whole earth) and <b>special</b> (description of particular regions). This is the root of the <b>systematic vs regional dualism</b>.</li>
<li><b>Immanuel Kant</b> — the philosopher lectured on physical geography at Königsberg. He said <b>history</b> studies things in <b>time</b> (chronological science) while <b>geography</b> studies things in <b>space</b> (chorological science).</li>
<li><b>Alexander von Humboldt</b> (1769–1859) — explored Latin America (1799–1804) with Bonpland, climbed Chimborazo, drew <b>isotherms</b>, linked altitude with vegetation zones. Masterpiece: <b>Kosmos</b> (5 volumes). Method: <b>empirical, inductive, systematic</b>. Called a founder of modern (physical/systematic) geography.</li>
<li><b>Carl Ritter</b> (1779–1859) — first chair of geography at Berlin University (1820). Masterpiece: <b>Die Erdkunde</b> (19 volumes). Method: <b>regional</b>, comparative, <b>teleological</b> (the earth was designed by God for man). Saw the earth as the "home of man" — founder of regional/human geography.</li>
<li>Both Humboldt and Ritter died in <b>1859</b>, the year Darwin published <i>On the Origin of Species</i>. This ends the "classical period" of modern geography.</li>
<li><b>Friedrich Ratzel</b> (1844–1904) — <b>Anthropogeographie</b> (Vol. I 1882, Vol. II 1891) and <b>Politische Geographie</b> (1897). Influenced by Darwin; viewed the <b>state as a living organism</b> that needs <b>Lebensraum</b> (living space) and grows or dies. Father of modern human geography; his ideas were taken by his student Ellen Semple to America as <b>environmental determinism</b>.</li>
<li><b>Ferdinand von Richthofen</b> (1833–1905) — studied China; coined the term <b>"Silk Road"</b>; stressed geomorphology and <b>chorology</b>; teacher of Hettner, Sven Hedin and others.</li>
<li><b>Alfred Hettner</b> (1859–1941) — developed geography as a <b>chorological science</b> (study of areal differences); founded the journal <i>Geographische Zeitschrift</i> (1895). His ideas strongly influenced <b>Hartshorne</b>.</li>
</ul>`,
      hi: `<p>आधुनिक वैज्ञानिक भूगोल का जन्म जर्मनी में हुआ।</p>
<ul>
<li><b>बर्नहार्डस वेरेनियस</b> — <i>ज्योग्राफ़िया जनरलिस</i> (1650): भूगोल को <b>सामान्य</b> (पूरी पृथ्वी पर लागू नियम) और <b>विशिष्ट</b> (किसी विशेष प्रदेश का वर्णन) में बाँटा। यही <b>क्रमबद्ध बनाम प्रादेशिक द्वैतवाद</b> की जड़ है।</li>
<li><b>इमैनुएल कांट</b> — इस दार्शनिक ने कोनिग्सबर्ग में भौतिक भूगोल पढ़ाया। उन्होंने कहा कि <b>इतिहास</b> वस्तुओं का <b>समय</b> में अध्ययन करता है (कालानुक्रमिक विज्ञान), जबकि <b>भूगोल</b> वस्तुओं का <b>स्थान</b> में अध्ययन करता है (क्षेत्रवर्णनी/कोरोलॉजिकल विज्ञान)।</li>
<li><b>अलेक्ज़ेंडर वॉन हम्बोल्ट</b> (1769–1859) — बोनप्लां के साथ लैटिन अमेरिका की खोज (1799–1804), चिम्बोराज़ो पर चढ़ाई, <b>समताप रेखाएँ (Isotherms)</b> बनाईं, ऊँचाई और वनस्पति कटिबंधों का संबंध बताया। महान कृति: <b>कॉसमॉस (Kosmos)</b> (5 खंड)। विधि: <b>आनुभविक, आगमनात्मक, क्रमबद्ध</b>। आधुनिक (भौतिक/क्रमबद्ध) भूगोल के संस्थापक।</li>
<li><b>कार्ल रिटर</b> (1779–1859) — बर्लिन विश्वविद्यालय में भूगोल की पहली पीठ (1820)। महान कृति: <b>डी अर्डकुंडे (Die Erdkunde)</b> (19 खंड)। विधि: <b>प्रादेशिक</b>, तुलनात्मक, <b>उद्देश्यवादी (Teleological)</b> (ईश्वर ने पृथ्वी को मनुष्य के लिए बनाया)। पृथ्वी को "मनुष्य का घर" माना — प्रादेशिक/मानव भूगोल के संस्थापक।</li>
<li>हम्बोल्ट और रिटर दोनों की मृत्यु <b>1859</b> में हुई — उसी वर्ष डार्विन की <i>ऑन द ओरिजिन ऑफ़ स्पीशीज़</i> छपी। इससे आधुनिक भूगोल का "शास्त्रीय काल" समाप्त होता है।</li>
<li><b>फ़्रेडरिक रैटज़ेल</b> (1844–1904) — <b>एंथ्रोपोज्योग्राफ़ी</b> (खंड I 1882, खंड II 1891) और <b>पॉलिटिशे ज्योग्राफ़ी</b> (1897)। डार्विन से प्रभावित; <b>राज्य को एक जीवित जीव</b> माना जिसे <b>लेबेन्सराउम (Lebensraum — रहने का स्थान)</b> चाहिए और जो बढ़ता या मरता है। आधुनिक मानव भूगोल के जनक; उनकी शिष्या एलेन सेम्पल ने उनके विचारों को अमेरिका में <b>पर्यावरणीय नियतिवाद</b> के रूप में फैलाया।</li>
<li><b>फ़र्डिनेंड वॉन रिचथोफ़ेन</b> (1833–1905) — चीन का अध्ययन; <b>"सिल्क रोड" (रेशम मार्ग)</b> शब्द गढ़ा; भू-आकृति विज्ञान और <b>क्षेत्रवर्णन (Chorology)</b> पर बल; हेटनर, स्वेन हेडिन आदि के गुरु।</li>
<li><b>अल्फ़्रेड हेटनर</b> (1859–1941) — भूगोल को <b>क्षेत्रवर्णनी विज्ञान</b> (क्षेत्रीय भिन्नताओं का अध्ययन) के रूप में विकसित किया; पत्रिका <i>ज्योग्राफ़िशे ज़ाइटश्रिफ़्ट</i> (1895) की स्थापना की। उनके विचारों ने <b>हार्टशोर्न</b> को गहराई से प्रभावित किया।</li>
</ul>`
    },
    keyPoints: [
      { en: `Varenius (Geographia Generalis, 1650): general vs special geography — first dualism.`, hi: `वेरेनियस (ज्योग्राफ़िया जनरलिस, 1650): सामान्य बनाम विशिष्ट भूगोल — पहला द्वैतवाद।` },
      { en: `Kant: history = chronological science; geography = chorological (spatial) science.`, hi: `कांट: इतिहास = कालानुक्रमिक विज्ञान; भूगोल = क्षेत्रवर्णनी (स्थानिक) विज्ञान।` },
      { en: `Humboldt — Kosmos; systematic, empirical, inductive; isotherms; Latin America travels 1799–1804.`, hi: `हम्बोल्ट — कॉसमॉस; क्रमबद्ध, आनुभविक, आगमनात्मक; समताप रेखाएँ; लैटिन अमेरिका यात्रा 1799–1804।` },
      { en: `Ritter — Die Erdkunde (19 vols); regional, comparative, teleological; Berlin chair 1820.`, hi: `रिटर — डी अर्डकुंडे (19 खंड); प्रादेशिक, तुलनात्मक, उद्देश्यवादी; बर्लिन पीठ 1820।` },
      { en: `Humboldt and Ritter both died in 1859 — Darwin's Origin of Species also appeared in 1859.`, hi: `हम्बोल्ट और रिटर दोनों की मृत्यु 1859 में — डार्विन की ओरिजिन ऑफ़ स्पीशीज़ भी 1859 में छपी।` },
      { en: `Ratzel — Anthropogeographie (1882, 1891), Politische Geographie (1897), Lebensraum, organic theory of state.`, hi: `रैटज़ेल — एंथ्रोपोज्योग्राफ़ी (1882, 1891), पॉलिटिशे ज्योग्राफ़ी (1897), लेबेन्सराउम, राज्य का जैविक सिद्धांत।` },
      { en: `Richthofen coined "Silk Road"; worked on China and chorology.`, hi: `रिचथोफ़ेन ने "सिल्क रोड" शब्द गढ़ा; चीन और क्षेत्रवर्णन पर कार्य किया।` },
      { en: `Hettner — chorological concept; journal Geographische Zeitschrift (1895); influenced Hartshorne.`, hi: `हेटनर — क्षेत्रवर्णनी संकल्पना; पत्रिका ज्योग्राफ़िशे ज़ाइटश्रिफ़्ट (1895); हार्टशोर्न को प्रभावित किया।` }
    ],
    example: {
      en: `Ratzel's Lebensraum idea was later misused by Nazi geopoliticians (Haushofer) to justify German expansion — a classic warning about how geographic ideas can be used politically.`,
      hi: `रैटज़ेल के लेबेन्सराउम विचार का बाद में नाज़ी भू-राजनीतिज्ञों (हाउसहोफ़र) ने जर्मन विस्तार को सही ठहराने के लिए दुरुपयोग किया — यह इस बात की चेतावनी है कि भौगोलिक विचारों का राजनीतिक उपयोग कैसे हो सकता है।`
    },
    table: {
      title: 'Humboldt vs Ritter',
      head: ['', 'Humboldt', 'Ritter'],
      rows: [
        ['Life', '1769–1859', '1779–1859'],
        ['Main work', 'Kosmos (5 vols)', 'Die Erdkunde (19 vols)'],
        ['Approach', 'Systematic', 'Regional'],
        ['Method', 'Empirical, inductive', 'Comparative, teleological'],
        ['Focus', 'Nature / physical unity', 'Earth as home of man'],
        ['Base', 'Field travels (Latin America)', 'Library / university (Berlin chair 1820)']
      ]
    },
    trick: {
      en: `"Humboldt Hiked, Ritter Read" — Humboldt was the field traveller (systematic), Ritter the armchair regional scholar. "K-H, E-R": Kosmos–Humboldt, Erdkunde–Ritter. "Ratzel's Rat needs Room" = Lebensraum.`,
      hi: `"हम्बोल्ट घूमे, रिटर पढ़े" — हम्बोल्ट क्षेत्र-यात्री (क्रमबद्ध), रिटर पुस्तकालय वाले प्रादेशिक विद्वान। "K-H, E-R": कॉसमॉस–हम्बोल्ट, अर्डकुंडे–रिटर। "रैटज़ेल के चूहे (Rat) को कमरा (Room) चाहिए" = लेबेन्सराउम।`
    },
    mindmap: { label: 'German School', children: [
      { label: 'Forerunners', children: [ { label: 'Varenius — general/special' }, { label: 'Kant — chorology' } ] },
      { label: 'Classical (d. 1859)', children: [ { label: 'Humboldt — Kosmos' }, { label: 'Ritter — Erdkunde' } ] },
      { label: 'Post-1859', children: [ { label: 'Ratzel — Lebensraum' }, { label: 'Richthofen — Silk Road' }, { label: 'Hettner — chorology' } ] }
    ] },
    asked: {
      en: `Very high yield. Match book–author (Kosmos, Erdkunde, Anthropogeographie, Geographia Generalis), "who coined Lebensraum / Silk Road", chorology concept (Kant–Hettner–Hartshorne line), and chronology of thinkers.`,
      hi: `बहुत महत्वपूर्ण। पुस्तक–लेखक मिलान (कॉसमॉस, अर्डकुंडे, एंथ्रोपोज्योग्राफ़ी, ज्योग्राफ़िया जनरलिस), "लेबेन्सराउम / सिल्क रोड किसने गढ़ा", क्षेत्रवर्णन संकल्पना (कांट–हेटनर–हार्टशोर्न श्रृंखला), और विचारकों का कालक्रम।`
    },
    answer: {
      en: `<p><b>Intro:</b> Germany gave geography its modern scientific base in the 18th–19th centuries.</p>
<p><b>1. Forerunners:</b> Varenius (general–special), Kant (chorological science).</p>
<p><b>2. Humboldt:</b> travels, Kosmos, systematic and inductive method, isotherms, altitudinal zonation.</p>
<p><b>3. Ritter:</b> Erdkunde, regional and comparative method, teleology, earth as home of man.</p>
<p><b>4. Ratzel:</b> Darwinian influence, Anthropogeographie, organic state, Lebensraum, determinism.</p>
<p><b>5. Richthofen and Hettner:</b> chorology, regional concept, Geographische Zeitschrift, influence on Hartshorne.</p>
<p><b>Table:</b> Humboldt vs Ritter comparison.</p>
<p><b>Conclusion:</b> The German school created both systematic and regional traditions and gave determinism, which shaped Anglo-American geography for 50 years.</p>`,
      hi: `<p><b>भूमिका:</b> 18वीं–19वीं सदी में जर्मनी ने भूगोल को आधुनिक वैज्ञानिक आधार दिया।</p>
<p><b>1. अग्रदूत:</b> वेरेनियस (सामान्य–विशिष्ट), कांट (क्षेत्रवर्णनी विज्ञान)।</p>
<p><b>2. हम्बोल्ट:</b> यात्राएँ, कॉसमॉस, क्रमबद्ध और आगमनात्मक विधि, समताप रेखाएँ, ऊँचाई के अनुसार कटिबंधन।</p>
<p><b>3. रिटर:</b> अर्डकुंडे, प्रादेशिक और तुलनात्मक विधि, उद्देश्यवाद, पृथ्वी मनुष्य का घर।</p>
<p><b>4. रैटज़ेल:</b> डार्विन का प्रभाव, एंथ्रोपोज्योग्राफ़ी, जैविक राज्य, लेबेन्सराउम, नियतिवाद।</p>
<p><b>5. रिचथोफ़ेन और हेटनर:</b> क्षेत्रवर्णन, प्रादेशिक संकल्पना, ज्योग्राफ़िशे ज़ाइटश्रिफ़्ट, हार्टशोर्न पर प्रभाव।</p>
<p><b>तालिका:</b> हम्बोल्ट बनाम रिटर तुलना।</p>
<p><b>निष्कर्ष:</b> जर्मन संप्रदाय ने क्रमबद्ध और प्रादेशिक दोनों परंपराएँ और नियतिवाद दिया, जिसने 50 वर्षों तक आंग्ल-अमेरिकी भूगोल को आकार दिया।</p>`
    }
  },
  /* ---------- t3 ---------- */
  {
    id: 'g8-t3',
    title: { en: `French School: Vidal de la Blache, Brunhes, Demangeon and Possibilism`, hi: `फ्रांसीसी संप्रदाय: विडाल डी ला ब्लाश, ब्रून्स, डिमांजियाँ और संभववाद` },
    concept: {
      en: `<p>The French school reacted against German determinism and built <b>possibilism</b>: nature offers many possibilities, and <b>man chooses</b> among them according to his culture and history.</p>
<ul>
<li><b>Paul Vidal de la Blache</b> (1845–1918) — founder of the French school. Key ideas: <b>genre de vie</b> (way/mode of life — the set of habits and techniques of a group, shaped by both nature and culture), <b>pays</b> (small, distinctive local regions of France), and <b>milieu</b>. Works: <i>Tableau de la Géographie de la France</i> (1903) and <i>Principes de Géographie Humaine</i> — <b>Principles of Human Geography</b>, published after his death (1922), edited by his son-in-law Emmanuel de Martonne. He founded the journal <i>Annales de Géographie</i> (1891).</li>
<li><b>Lucien Febvre</b> (a historian) coined the word <b>"possibilism"</b> in <i>A Geographical Introduction to History</i>: "There are no necessities, but everywhere possibilities; and man, as master of the possibilities, is the judge of their use."</li>
<li><b>Jean Brunhes</b> (1869–1930) — student of Vidal; <i>La Géographie Humaine</i> (1910). Classified the <b>essential facts of human geography</b> into three groups: (1) <b>unproductive occupation of the soil</b> — houses and roads; (2) <b>conquest of plant and animal life</b> — cultivated fields and domestic animals; (3) <b>destructive economy (robber economy)</b> — mining, deforestation, over-hunting.</li>
<li><b>Albert Demangeon</b> (1872–1940) — regional monograph <i>La Plaine Picarde</i> (1905), works on rural settlement types and on the British Isles.</li>
<li><b>Emmanuel de Martonne</b> — physical geography (<i>Traité de Géographie Physique</i>), aridity index.</li>
<li><b>Max Sorre</b> — human ecology, <i>Les Fondements de la Géographie Humaine</i>.</li>
<li><b>Élisée Reclus</b> — <i>Nouvelle Géographie Universelle</i> (19 volumes); an anarchist thinker, an early radical voice.</li>
</ul>
<p>Regional monographs of small French <b>pays</b> became the trademark of this school.</p>`,
      hi: `<p>फ्रांसीसी संप्रदाय ने जर्मन नियतिवाद के विरुद्ध प्रतिक्रिया की और <b>संभववाद (Possibilism)</b> विकसित किया: प्रकृति अनेक संभावनाएँ देती है, और <b>मनुष्य</b> अपनी संस्कृति और इतिहास के अनुसार उनमें से <b>चुनाव करता है</b>।</p>
<ul>
<li><b>पॉल विडाल डी ला ब्लाश</b> (1845–1918) — फ्रांसीसी संप्रदाय के संस्थापक। मुख्य विचार: <b>जीवन-शैली (Genre de vie)</b> (किसी समूह की आदतों और तकनीकों का समुच्चय, जो प्रकृति और संस्कृति दोनों से बनता है), <b>पे (Pays)</b> (फ्रांस के छोटे, विशिष्ट स्थानीय प्रदेश), और <b>मिल्यू (Milieu)</b>। कृतियाँ: <i>ताब्लो डी ला ज्योग्राफ़ी डी ला फ्रांस</i> (1903) और <i>प्रिंसिपल्स ऑफ़ ह्यूमन ज्योग्राफ़ी (Principes de Géographie Humaine)</i> — उनकी मृत्यु के बाद (1922) उनके दामाद इमैनुएल डी मार्तोन ने संपादित कर प्रकाशित की। उन्होंने पत्रिका <i>आनाल डी ज्योग्राफ़ी</i> (1891) शुरू की।</li>
<li><b>लूसिएं फ़ेब्रे</b> (इतिहासकार) ने <i>ए ज्योग्राफ़िकल इंट्रोडक्शन टू हिस्ट्री</i> में <b>"संभववाद"</b> शब्द गढ़ा: "कहीं भी अनिवार्यताएँ नहीं हैं, बल्कि हर जगह संभावनाएँ हैं; और मनुष्य, संभावनाओं का स्वामी होने के नाते, उनके उपयोग का निर्णायक है।"</li>
<li><b>ज्याँ ब्रून्स</b> (1869–1930) — विडाल के शिष्य; <i>ला ज्योग्राफ़ी ह्यूमेन</i> (1910)। मानव भूगोल के <b>आवश्यक तथ्यों</b> को तीन समूहों में बाँटा: (1) <b>मिट्टी का अनुत्पादक उपयोग</b> — मकान और सड़कें; (2) <b>पौधों और पशुओं पर विजय</b> — खेत और पालतू पशु; (3) <b>विनाशकारी अर्थव्यवस्था (लुटेरी अर्थव्यवस्था)</b> — खनन, वन-कटाई, अति-शिकार।</li>
<li><b>अल्बर्ट डिमांजियाँ</b> (1872–1940) — प्रादेशिक अध्ययन <i>ला प्लेन पिकार्ड</i> (1905), ग्रामीण बस्ती प्रकारों और ब्रिटिश द्वीपों पर कार्य।</li>
<li><b>इमैनुएल डी मार्तोन</b> — भौतिक भूगोल (<i>त्रैते डी ज्योग्राफ़ी फ़िज़िक</i>), शुष्कता सूचकांक।</li>
<li><b>मैक्स सोर</b> — मानव पारिस्थितिकी, <i>ले फ़ोंदमाँ डी ला ज्योग्राफ़ी ह्यूमेन</i>।</li>
<li><b>एलिज़े रेक्लू</b> — <i>नूवेल ज्योग्राफ़ी यूनिवर्सेल</i> (19 खंड); अराजकतावादी विचारक, आरंभिक आमूलवादी स्वर।</li>
</ul>
<p>छोटे फ्रांसीसी <b>पे</b> पर प्रादेशिक अध्ययन (Monographs) इस संप्रदाय की पहचान बन गए।</p>`
    },
    keyPoints: [
      { en: `Vidal de la Blache — founder of French school; genre de vie, pays, milieu; possibilism.`, hi: `विडाल डी ला ब्लाश — फ्रांसीसी संप्रदाय के संस्थापक; जीवन-शैली, पे, मिल्यू; संभववाद।` },
      { en: `Principles of Human Geography (Vidal) was published posthumously in 1922, edited by de Martonne.`, hi: `प्रिंसिपल्स ऑफ़ ह्यूमन ज्योग्राफ़ी (विडाल) 1922 में मरणोपरांत छपी, डी मार्तोन द्वारा संपादित।` },
      { en: `The word "possibilism" was coined by historian Lucien Febvre.`, hi: `"संभववाद" शब्द इतिहासकार लूसिएं फ़ेब्रे ने गढ़ा।` },
      { en: `Brunhes — La Géographie Humaine (1910); three groups of essential facts incl. "destructive economy".`, hi: `ब्रून्स — ला ज्योग्राफ़ी ह्यूमेन (1910); आवश्यक तथ्यों के तीन समूह, जिनमें "विनाशकारी अर्थव्यवस्था" शामिल।` },
      { en: `Demangeon — La Plaine Picarde (1905); rural settlement studies.`, hi: `डिमांजियाँ — ला प्लेन पिकार्ड (1905); ग्रामीण बस्ती अध्ययन।` },
      { en: `Vidal founded Annales de Géographie (1891).`, hi: `विडाल ने आनाल डी ज्योग्राफ़ी (1891) की स्थापना की।` },
      { en: `Possibilism is a reaction to Ratzel/Semple's environmental determinism.`, hi: `संभववाद रैटज़ेल/सेम्पल के पर्यावरणीय नियतिवाद की प्रतिक्रिया है।` }
    ],
    example: {
      en: `A river valley can be used for rice paddies, orchards, a dam or a city — the environment offers options, and the group's genre de vie decides. Rice terraces of the Philippines and rainfed orchards of Himachal show different human choices in hill environments.`,
      hi: `एक नदी घाटी में धान के खेत, बाग़, बाँध या शहर — कुछ भी बन सकता है; पर्यावरण विकल्प देता है और समूह की जीवन-शैली निर्णय करती है। फिलीपींस के धान के सीढ़ीदार खेत और हिमाचल के बाग़ पहाड़ी पर्यावरण में अलग-अलग मानवीय चुनाव दिखाते हैं।`
    },
    table: {
      title: 'Brunhes — essential facts of human geography',
      head: ['Group', 'Meaning', 'Examples'],
      rows: [
        ['1. Unproductive occupation of soil', 'Occupying land without producing from it', 'Houses, roads'],
        ['2. Conquest of plant & animal life', 'Productive use of living resources', 'Cultivated fields, domestic animals'],
        ['3. Destructive (robber) economy', 'Exploitation that exhausts resources', 'Mining, deforestation, over-hunting']
      ]
    },
    trick: {
      en: `"Vidal = Variety of choices" (possibilism). "Febvre Forged the word". Brunhes' three groups = "Houses, Harvests, Havoc".`,
      hi: `"विडाल = विकल्पों की विविधता" (संभववाद)। "फ़ेब्रे ने शब्द फ़ॉर्ज (गढ़ा) किया"। ब्रून्स के तीन समूह = "घर, फ़सल, विनाश"।`
    },
    mindmap: { label: 'French School', children: [
      { label: 'Vidal de la Blache', children: [ { label: 'Genre de vie' }, { label: 'Pays' }, { label: 'Principles of Human Geog. (1922)' } ] },
      { label: 'Febvre', children: [ { label: 'Coined possibilism' } ] },
      { label: 'Brunhes', children: [ { label: 'La Géographie Humaine 1910' }, { label: '3 essential facts' } ] },
      { label: 'Others', children: [ { label: 'Demangeon — Picardy' }, { label: 'de Martonne — physical' }, { label: 'Reclus — anarchist' } ] }
    ] },
    asked: {
      en: `Match concept–thinker (genre de vie–Vidal, possibilism term–Febvre, destructive economy–Brunhes), book–author, and assertion–reason on possibilism being a reaction against determinism.`,
      hi: `विचार–विचारक मिलान (जीवन-शैली–विडाल, संभववाद शब्द–फ़ेब्रे, विनाशकारी अर्थव्यवस्था–ब्रून्स), पुस्तक–लेखक, और संभववाद के नियतिवाद की प्रतिक्रिया होने पर अभिकथन–कारण।`
    },
    answer: {
      en: `<p><b>Intro:</b> The French school (late 19th–early 20th c.) shifted focus from "nature controls man" to "man chooses within nature".</p>
<p><b>1. Background:</b> reaction to German determinism; French historical tradition; regional monographs.</p>
<p><b>2. Vidal de la Blache:</b> genre de vie, pays, milieu; Tableau (1903); Principles of Human Geography; Annales de Géographie.</p>
<p><b>3. Possibilism:</b> Febvre's term and quote; man as active agent.</p>
<p><b>4. Brunhes and Demangeon:</b> essential facts; rural settlement and regional studies.</p>
<p><b>5. Critique:</b> over-emphasis on man's freedom; still limited by nature (led to neo-determinism).</p>
<p><b>Diagram:</b> a flow chart: Nature → many possibilities → human choice (culture, technology) → landscape.</p>
<p><b>Conclusion:</b> The French school made human and regional geography humane and culture-centred, and still influences cultural geography.</p>`,
      hi: `<p><b>भूमिका:</b> फ्रांसीसी संप्रदाय (19वीं सदी के अंत–20वीं सदी के प्रारंभ) ने "प्रकृति मनुष्य को नियंत्रित करती है" से ध्यान हटाकर "मनुष्य प्रकृति के भीतर चुनाव करता है" पर केंद्रित किया।</p>
<p><b>1. पृष्ठभूमि:</b> जर्मन नियतिवाद की प्रतिक्रिया; फ्रांसीसी ऐतिहासिक परंपरा; प्रादेशिक अध्ययन।</p>
<p><b>2. विडाल डी ला ब्लाश:</b> जीवन-शैली, पे, मिल्यू; ताब्लो (1903); प्रिंसिपल्स ऑफ़ ह्यूमन ज्योग्राफ़ी; आनाल डी ज्योग्राफ़ी।</p>
<p><b>3. संभववाद:</b> फ़ेब्रे का शब्द और कथन; मनुष्य एक सक्रिय कारक।</p>
<p><b>4. ब्रून्स और डिमांजियाँ:</b> आवश्यक तथ्य; ग्रामीण बस्ती और प्रादेशिक अध्ययन।</p>
<p><b>5. आलोचना:</b> मानव स्वतंत्रता पर अति-बल; फिर भी प्रकृति की सीमाएँ (इसी से नव-नियतिवाद आया)।</p>
<p><b>चित्र:</b> प्रवाह-चित्र: प्रकृति → अनेक संभावनाएँ → मानव चुनाव (संस्कृति, तकनीक) → भूदृश्य।</p>
<p><b>निष्कर्ष:</b> फ्रांसीसी संप्रदाय ने मानव और प्रादेशिक भूगोल को मानवीय और संस्कृति-केंद्रित बनाया, और यह आज भी सांस्कृतिक भूगोल को प्रभावित करता है।</p>`
    }
  },
  /* ---------- t4 ---------- */
  {
    id: 'g8-t4',
    title: { en: `British and American Schools`, hi: `ब्रिटिश एवं अमेरिकी संप्रदाय` },
    concept: {
      en: `<p><b>British school</b> — practical, regional and imperial in outlook.</p>
<ul>
<li><b>Halford Mackinder</b> (1861–1947) — first Reader in Geography at Oxford (1887). Paper <b>"The Geographical Pivot of History"</b> (1904, Royal Geographical Society) gave the <b>Heartland theory</b> (Eurasian pivot area). In <i>Democratic Ideals and Reality</i> (1919): "Who rules East Europe commands the Heartland; who rules the Heartland commands the World-Island; who rules the World-Island commands the World."</li>
<li><b>A.J. Herbertson</b> (1865–1915) — divided the world into <b>natural regions</b> (1905) based mainly on climate and vegetation.</li>
<li><b>H.J. Fleure</b> — <b>human regions</b> (regions of hunger, debilitation, effort, etc.).</li>
<li><b>L. Dudley Stamp</b> — led the <b>Land Utilisation Survey of Britain</b> (1930s).</li>
</ul>
<p><b>American school</b></p>
<ul>
<li><b>William Morris Davis</b> (1850–1934) — <b>cycle of erosion / geographical cycle</b> (1899): landscape is a function of <b>structure, process and stage</b> (youth, maturity, old age; peneplain). Founder of the <b>Association of American Geographers</b> (1904).</li>
<li><b>Ellen Churchill Semple</b> (1863–1932) — student of Ratzel; <i>American History and its Geographic Conditions</i> (1903) and <b><i>Influences of Geographic Environment</i></b> (1911): "Man is a product of the earth's surface." Chief American voice of <b>environmental determinism</b>.</li>
<li><b>Ellsworth Huntington</b> (1876–1947) — <i>The Pulse of Asia</i> (1907), <b><i>Civilization and Climate</i></b> (1915), <i>Mainsprings of Civilization</i> (1945): <b>climatic determinism</b> — climate controls human energy and civilisation.</li>
<li><b>Carl O. Sauer</b> (1889–1975) — <b>Berkeley school</b> of cultural geography; paper <b>"The Morphology of Landscape"</b> (1925): "Culture is the agent, the natural area is the medium, the <b>cultural landscape</b> the result." Also <i>Agricultural Origins and Dispersals</i> (1952).</li>
<li><b>Harlan H. Barrows</b> — "Geography as Human Ecology" (1923).</li>
<li><b>Richard Hartshorne</b> (1899–1992) — <b><i>The Nature of Geography</i></b> (1939) and <i>Perspective on the Nature of Geography</i> (1959). Following Kant and Hettner, defined geography as the study of <b>areal differentiation</b> — a chorological, idiographic science. Attacked by Schaefer (1953) for "exceptionalism".</li>
</ul>`,
      hi: `<p><b>ब्रिटिश संप्रदाय</b> — व्यावहारिक, प्रादेशिक और साम्राज्यवादी दृष्टिकोण।</p>
<ul>
<li><b>हैलफ़र्ड मैकिंडर</b> (1861–1947) — ऑक्सफ़ोर्ड में भूगोल के पहले रीडर (1887)। लेख <b>"द ज्योग्राफ़िकल पिवट ऑफ़ हिस्ट्री"</b> (1904, रॉयल ज्योग्राफ़िकल सोसाइटी) में <b>हृदय-स्थल सिद्धांत (Heartland Theory)</b> (यूरेशियाई धुरी क्षेत्र) दिया। <i>डेमोक्रेटिक आइडियल्स एंड रियलिटी</i> (1919) में: "जो पूर्वी यूरोप पर शासन करता है वह हृदय-स्थल पर नियंत्रण करता है; जो हृदय-स्थल पर शासन करता है वह विश्व-द्वीप पर नियंत्रण करता है; जो विश्व-द्वीप पर शासन करता है वह विश्व पर नियंत्रण करता है।"</li>
<li><b>ए.जे. हर्बर्टसन</b> (1865–1915) — विश्व को मुख्यतः जलवायु और वनस्पति के आधार पर <b>प्राकृतिक प्रदेशों</b> (1905) में बाँटा।</li>
<li><b>एच.जे. फ़्ल्यूर</b> — <b>मानव प्रदेश</b> (भूख, दुर्बलता, प्रयास आदि के प्रदेश)।</li>
<li><b>एल. डडले स्टाम्प</b> — <b>ब्रिटेन का भूमि उपयोग सर्वेक्षण</b> (1930 का दशक)।</li>
</ul>
<p><b>अमेरिकी संप्रदाय</b></p>
<ul>
<li><b>विलियम मॉरिस डेविस</b> (1850–1934) — <b>अपरदन चक्र / भौगोलिक चक्र</b> (1899): भूदृश्य <b>संरचना, प्रक्रम और अवस्था</b> का फलन है (युवा, प्रौढ़, जीर्ण; समप्राय मैदान/Peneplain)। <b>एसोसिएशन ऑफ़ अमेरिकन ज्योग्राफ़र्स</b> (1904) के संस्थापक।</li>
<li><b>एलेन चर्चिल सेम्पल</b> (1863–1932) — रैटज़ेल की शिष्या; <i>अमेरिकन हिस्ट्री एंड इट्स ज्योग्राफ़िक कंडीशंस</i> (1903) और <b><i>इन्फ़्लुएंसेज़ ऑफ़ ज्योग्राफ़िक एनवायरनमेंट</i></b> (1911): "मनुष्य पृथ्वी की सतह की उपज है।" <b>पर्यावरणीय नियतिवाद</b> की प्रमुख अमेरिकी प्रवक्ता।</li>
<li><b>एल्सवर्थ हंटिंगटन</b> (1876–1947) — <i>द पल्स ऑफ़ एशिया</i> (1907), <b><i>सिविलाइज़ेशन एंड क्लाइमेट</i></b> (1915), <i>मेनस्प्रिंग्स ऑफ़ सिविलाइज़ेशन</i> (1945): <b>जलवायु नियतिवाद</b> — जलवायु मानव ऊर्जा और सभ्यता को नियंत्रित करती है।</li>
<li><b>कार्ल ओ. सॉअर</b> (1889–1975) — सांस्कृतिक भूगोल का <b>बर्कले संप्रदाय</b>; लेख <b>"द मॉर्फ़ोलॉजी ऑफ़ लैंडस्केप"</b> (1925): "संस्कृति कारक है, प्राकृतिक क्षेत्र माध्यम है, <b>सांस्कृतिक भूदृश्य</b> परिणाम है।" साथ ही <i>एग्रीकल्चरल ओरिजिन्स एंड डिस्पर्सल्स</i> (1952)।</li>
<li><b>हार्लन एच. बैरोज़</b> — "ज्योग्राफ़ी ऐज़ ह्यूमन इकोलॉजी" (1923)।</li>
<li><b>रिचर्ड हार्टशोर्न</b> (1899–1992) — <b><i>द नेचर ऑफ़ ज्योग्राफ़ी</i></b> (1939) और <i>पर्सपेक्टिव ऑन द नेचर ऑफ़ ज्योग्राफ़ी</i> (1959)। कांट और हेटनर के अनुसरण में भूगोल को <b>क्षेत्रीय विभेदन (Areal Differentiation)</b> का अध्ययन बताया — क्षेत्रवर्णनी, विशिष्टतावादी (Idiographic) विज्ञान। शेफ़र (1953) ने "अपवादवाद" के लिए उनकी आलोचना की।</li>
</ul>`
    },
    keyPoints: [
      { en: `Mackinder — "The Geographical Pivot of History" (1904), Heartland; Democratic Ideals and Reality (1919).`, hi: `मैकिंडर — "द ज्योग्राफ़िकल पिवट ऑफ़ हिस्ट्री" (1904), हृदय-स्थल; डेमोक्रेटिक आइडियल्स एंड रियलिटी (1919)।` },
      { en: `Herbertson — natural regions of the world (1905).`, hi: `हर्बर्टसन — विश्व के प्राकृतिक प्रदेश (1905)।` },
      { en: `Davis — cycle of erosion (1899): structure, process, stage; founded AAG (1904).`, hi: `डेविस — अपरदन चक्र (1899): संरचना, प्रक्रम, अवस्था; AAG की स्थापना (1904)।` },
      { en: `Semple — Influences of Geographic Environment (1911); determinism; pupil of Ratzel.`, hi: `सेम्पल — इन्फ़्लुएंसेज़ ऑफ़ ज्योग्राफ़िक एनवायरनमेंट (1911); नियतिवाद; रैटज़ेल की शिष्या।` },
      { en: `Huntington — Civilization and Climate (1915), Pulse of Asia, Mainsprings of Civilization; climatic determinism.`, hi: `हंटिंगटन — सिविलाइज़ेशन एंड क्लाइमेट (1915), पल्स ऑफ़ एशिया, मेनस्प्रिंग्स ऑफ़ सिविलाइज़ेशन; जलवायु नियतिवाद।` },
      { en: `Sauer — Morphology of Landscape (1925), cultural landscape, Berkeley school.`, hi: `सॉअर — मॉर्फ़ोलॉजी ऑफ़ लैंडस्केप (1925), सांस्कृतिक भूदृश्य, बर्कले संप्रदाय।` },
      { en: `Hartshorne — The Nature of Geography (1939): areal differentiation; idiographic, chorological.`, hi: `हार्टशोर्न — द नेचर ऑफ़ ज्योग्राफ़ी (1939): क्षेत्रीय विभेदन; विशिष्टतावादी, क्षेत्रवर्णनी।` },
      { en: `Barrows — "Geography as Human Ecology" (1923).`, hi: `बैरोज़ — "ज्योग्राफ़ी ऐज़ ह्यूमन इकोलॉजी" (1923)।` }
    ],
    example: {
      en: `Sauer's idea of cultural landscape: the terraced tea gardens of Darjeeling are not "natural" — they are the hill environment reshaped by a culture (plantation economy). Reading such landscapes is the Berkeley method.`,
      hi: `सॉअर का सांस्कृतिक भूदृश्य विचार: दार्जिलिंग के सीढ़ीदार चाय बागान "प्राकृतिक" नहीं हैं — ये एक संस्कृति (बागान अर्थव्यवस्था) द्वारा बदला गया पहाड़ी पर्यावरण हैं। ऐसे भूदृश्यों को पढ़ना ही बर्कले विधि है।`
    },
    table: {
      title: 'British & American thinkers — key work',
      head: ['Thinker', 'Key work / idea', 'Year'],
      rows: [
        ['W.M. Davis', 'Geographical cycle', '1899'],
        ['Semple', 'American History and its Geographic Conditions', '1903'],
        ['Mackinder', 'The Geographical Pivot of History (Heartland)', '1904'],
        ['Herbertson', 'Natural regions', '1905'],
        ['Semple', 'Influences of Geographic Environment', '1911'],
        ['Huntington', 'Civilization and Climate', '1915'],
        ['Mackinder', 'Democratic Ideals and Reality', '1919'],
        ['Barrows', 'Geography as Human Ecology', '1923'],
        ['Sauer', 'The Morphology of Landscape', '1925'],
        ['Hartshorne', 'The Nature of Geography', '1939']
      ]
    },
    trick: {
      en: `"Semple Says Soil Shapes Society" (determinism). "Huntington Hunts the Heat" (climate). "Sauer Sees Culture" (cultural landscape). "Hartshorne's Horn sounds Difference" (areal differentiation).`,
      hi: `"सेम्पल कहे — सतह समाज बनाए" (नियतिवाद)। "हंटिंगटन गर्मी का शिकारी" (जलवायु)। "सॉअर संस्कृति देखे" (सांस्कृतिक भूदृश्य)। "हार्टशोर्न का हॉर्न अंतर बजाए" (क्षेत्रीय विभेदन)।`
    },
    mindmap: { label: 'Anglo-American', children: [
      { label: 'British', children: [ { label: 'Mackinder — Heartland 1904' }, { label: 'Herbertson — natural regions' }, { label: 'Stamp — land use survey' } ] },
      { label: 'American determinists', children: [ { label: 'Semple — Influences 1911' }, { label: 'Huntington — Climate 1915' } ] },
      { label: 'American others', children: [ { label: 'Davis — cycle 1899' }, { label: 'Sauer — cultural landscape' }, { label: 'Hartshorne — Nature of Geog. 1939' } ] }
    ] },
    asked: {
      en: `Book–author matching (Semple, Huntington, Hartshorne, Mackinder), chronology of works (Davis 1899 → Mackinder 1904 → Semple 1911 → Hartshorne 1939), and concept–thinker (cultural landscape–Sauer, areal differentiation–Hartshorne, heartland–Mackinder).`,
      hi: `पुस्तक–लेखक मिलान (सेम्पल, हंटिंगटन, हार्टशोर्न, मैकिंडर), कृतियों का कालक्रम (डेविस 1899 → मैकिंडर 1904 → सेम्पल 1911 → हार्टशोर्न 1939), और विचार–विचारक (सांस्कृतिक भूदृश्य–सॉअर, क्षेत्रीय विभेदन–हार्टशोर्न, हृदय-स्थल–मैकिंडर)।`
    },
    answer: {
      en: `<p><b>Intro:</b> In the early 20th century the centre of geography moved to Britain and the USA, where it grew in universities and societies.</p>
<p><b>1. British school:</b> Mackinder (Heartland, Oxford), Herbertson (natural regions), Fleure, Stamp.</p>
<p><b>2. American determinists:</b> Semple and Huntington — ideas, books, criticism (racial and climatic bias).</p>
<p><b>3. Davis and physical geography:</b> geographical cycle; AAG.</p>
<p><b>4. Cultural and regional traditions:</b> Sauer's Berkeley school vs Hartshorne's areal differentiation (Midwest).</p>
<p><b>Map/diagram:</b> Mackinder's Heartland–Inner Crescent–Outer Crescent sketch.</p>
<p><b>Conclusion:</b> The Anglo-American schools moved from determinism to regional and cultural study, setting the stage for the quantitative revolution after 1950.</p>`,
      hi: `<p><b>भूमिका:</b> 20वीं सदी के प्रारंभ में भूगोल का केंद्र ब्रिटेन और अमेरिका में आ गया, जहाँ यह विश्वविद्यालयों और संस्थाओं में बढ़ा।</p>
<p><b>1. ब्रिटिश संप्रदाय:</b> मैकिंडर (हृदय-स्थल, ऑक्सफ़ोर्ड), हर्बर्टसन (प्राकृतिक प्रदेश), फ़्ल्यूर, स्टाम्प।</p>
<p><b>2. अमेरिकी नियतिवादी:</b> सेम्पल और हंटिंगटन — विचार, पुस्तकें, आलोचना (नस्लीय और जलवायु पूर्वाग्रह)।</p>
<p><b>3. डेविस और भौतिक भूगोल:</b> भौगोलिक चक्र; AAG।</p>
<p><b>4. सांस्कृतिक और प्रादेशिक परंपराएँ:</b> सॉअर का बर्कले संप्रदाय बनाम हार्टशोर्न का क्षेत्रीय विभेदन (मध्य-पश्चिम)।</p>
<p><b>मानचित्र/चित्र:</b> मैकिंडर का हृदय-स्थल–आंतरिक अर्धचंद्र–बाह्य अर्धचंद्र रेखाचित्र।</p>
<p><b>निष्कर्ष:</b> आंग्ल-अमेरिकी संप्रदाय नियतिवाद से प्रादेशिक और सांस्कृतिक अध्ययन की ओर बढ़े और 1950 के बाद की मात्रात्मक क्रांति की पृष्ठभूमि तैयार की।</p>`
    }
  },
  /* ---------- t5 ---------- */
  {
    id: 'g8-t5',
    title: { en: `Dualisms: Determinism vs Possibilism, Neo-determinism, Regional vs Systematic, Physical vs Human`, hi: `द्वैतवाद: नियतिवाद बनाम संभववाद, नव-नियतिवाद, प्रादेशिक बनाम क्रमबद्ध, भौतिक बनाम मानव` },
    concept: {
      en: `<p>A <b>dualism</b> is a pair of opposite viewpoints that divided geographers.</p>
<p><b>1. Environmental determinism</b> — nature controls man; human activities, culture, even character are decided by physical environment. Roots: Hippocrates, Aristotle, Ibn Khaldun, Montesquieu; modern: Ratzel, Semple, Huntington. Criticised as racist and oversimplified.</p>
<p><b>2. Possibilism</b> — nature offers possibilities; man chooses (Vidal de la Blache, Febvre, Brunhes; later Bowman, Sauer in a cultural sense).</p>
<p><b>3. Neo-determinism / "Stop-and-Go determinism"</b> — <b>Griffith Taylor</b> (Australian geographer). Man can change the pace of development, like a traffic policeman who can speed up, slow down or stop traffic, but <b>cannot change the direction</b> set by nature. A middle path. Also called scientific determinism.</p>
<p><b>4. Probabilism</b> — <b>O.H.K. Spate</b>: nature does not decide, but makes some human responses <b>more probable</b> than others.</p>
<p><b>5. Regional vs Systematic</b> — rooted in Varenius (special vs general). Regional geography studies all phenomena of one area (Ritter, Vidal, Hartshorne); systematic geography studies one phenomenon over the whole earth (Humboldt; e.g. climatology, population geography). Both are complementary.</p>
<p><b>6. Physical vs Human</b> — whether geography is a natural science or a social science; Humboldt more physical, Ritter more human.</p>
<p><b>7. Idiographic vs Nomothetic</b> — idiographic = studying unique places (Hartshorne, exceptionalism); nomothetic = seeking general laws (Schaefer, quantitative school).</p>`,
      hi: `<p><b>द्वैतवाद</b> दो विपरीत दृष्टिकोणों की जोड़ी है जिसने भूगोलवेत्ताओं को बाँटा।</p>
<p><b>1. पर्यावरणीय नियतिवाद (Environmental Determinism)</b> — प्रकृति मनुष्य को नियंत्रित करती है; मानव क्रियाएँ, संस्कृति, यहाँ तक कि स्वभाव भी भौतिक पर्यावरण तय करता है। जड़ें: हिप्पोक्रेटीज़, अरस्तू, इब्न खल्दून, मॉन्टेस्क्यू; आधुनिक: रैटज़ेल, सेम्पल, हंटिंगटन। नस्लवादी और अति-सरल होने की आलोचना।</p>
<p><b>2. संभववाद (Possibilism)</b> — प्रकृति संभावनाएँ देती है; मनुष्य चुनता है (विडाल डी ला ब्लाश, फ़ेब्रे, ब्रून्स; बाद में बोमन, सांस्कृतिक अर्थ में सॉअर)।</p>
<p><b>3. नव-नियतिवाद / "रुको और जाओ नियतिवाद" (Stop-and-Go Determinism)</b> — <b>ग्रिफ़िथ टेलर</b> (ऑस्ट्रेलियाई भूगोलवेत्ता)। मनुष्य विकास की गति बदल सकता है, जैसे ट्रैफ़िक पुलिस यातायात को तेज़, धीमा या रोक सकती है, पर प्रकृति द्वारा तय <b>दिशा नहीं बदल सकता</b>। यह मध्य मार्ग है। इसे वैज्ञानिक नियतिवाद भी कहते हैं।</p>
<p><b>4. संभाव्यवाद (Probabilism)</b> — <b>ओ.एच.के. स्पेट</b>: प्रकृति निर्णय नहीं करती, पर कुछ मानवीय प्रतिक्रियाओं को दूसरों से <b>अधिक संभावित</b> बनाती है।</p>
<p><b>5. प्रादेशिक बनाम क्रमबद्ध</b> — जड़ वेरेनियस में (विशिष्ट बनाम सामान्य)। प्रादेशिक भूगोल एक क्षेत्र की सभी घटनाओं का अध्ययन करता है (रिटर, विडाल, हार्टशोर्न); क्रमबद्ध भूगोल एक घटना का पूरी पृथ्वी पर अध्ययन करता है (हम्बोल्ट; जैसे जलवायु विज्ञान, जनसंख्या भूगोल)। दोनों पूरक हैं।</p>
<p><b>6. भौतिक बनाम मानव</b> — भूगोल प्राकृतिक विज्ञान है या सामाजिक विज्ञान; हम्बोल्ट अधिक भौतिक, रिटर अधिक मानवीय।</p>
<p><b>7. विशिष्टतावादी बनाम नियमवादी (Idiographic vs Nomothetic)</b> — विशिष्टतावादी = अद्वितीय स्थानों का अध्ययन (हार्टशोर्न, अपवादवाद); नियमवादी = सामान्य नियमों की खोज (शेफ़र, मात्रात्मक संप्रदाय)।</p>`
    },
    keyPoints: [
      { en: `Determinism: Ratzel, Semple, Huntington (earlier roots: Hippocrates, Aristotle, Montesquieu, Ibn Khaldun).`, hi: `नियतिवाद: रैटज़ेल, सेम्पल, हंटिंगटन (पुरानी जड़ें: हिप्पोक्रेटीज़, अरस्तू, मॉन्टेस्क्यू, इब्न खल्दून)।` },
      { en: `Possibilism: Vidal de la Blache (founder), Febvre (coined term), Brunhes.`, hi: `संभववाद: विडाल डी ला ब्लाश (संस्थापक), फ़ेब्रे (शब्द गढ़ा), ब्रून्स।` },
      { en: `Neo-determinism = stop-and-go determinism = Griffith Taylor (traffic-signal analogy).`, hi: `नव-नियतिवाद = रुको और जाओ नियतिवाद = ग्रिफ़िथ टेलर (ट्रैफ़िक-सिग्नल उदाहरण)।` },
      { en: `Probabilism — O.H.K. Spate.`, hi: `संभाव्यवाद — ओ.एच.के. स्पेट।` },
      { en: `Regional vs systematic dualism traces back to Varenius (special vs general geography).`, hi: `प्रादेशिक बनाम क्रमबद्ध द्वैतवाद की जड़ वेरेनियस (विशिष्ट बनाम सामान्य भूगोल) में है।` },
      { en: `Idiographic (unique) — Hartshorne; Nomothetic (law-seeking) — Schaefer.`, hi: `विशिष्टतावादी (अद्वितीय) — हार्टशोर्न; नियमवादी (नियम खोजने वाला) — शेफ़र।` },
      { en: `NCERT XII calls neo-determinism "stop and go determinism".`, hi: `NCERT XII नव-नियतिवाद को "रुको और जाओ नियतिवाद" कहती है।` }
    ],
    example: {
      en: `The Indira Gandhi Canal brought farming to the Thar desert (possibilism), but waterlogging and salinity soon followed — nature "stopped" over-use, as Griffith Taylor's neo-determinism would predict.`,
      hi: `इंदिरा गांधी नहर ने थार मरुस्थल में खेती पहुँचाई (संभववाद), पर जल्द ही जलभराव और लवणता आ गई — प्रकृति ने अति-उपयोग को "रोका", जैसा ग्रिफ़िथ टेलर का नव-नियतिवाद बताता है।`
    },
    table: {
      title: 'Man–environment schools',
      head: ['School', 'Core idea', 'Key thinkers'],
      rows: [
        ['Environmental determinism', 'Nature controls man', 'Ratzel, Semple, Huntington'],
        ['Possibilism', 'Nature offers choices; man decides', 'Vidal de la Blache, Febvre, Brunhes'],
        ['Neo-determinism (stop-and-go)', 'Man controls pace, not direction', 'Griffith Taylor'],
        ['Probabilism', 'Nature makes some choices more likely', 'O.H.K. Spate']
      ]
    },
    trick: {
      en: `Traffic light = Taylor ("T for Traffic, T for Taylor"). "Spate = Some Probability". D-P-N-P ladder: Determinism → Possibilism → Neo-determinism → Probabilism.`,
      hi: `ट्रैफ़िक लाइट = टेलर ("T से ट्रैफ़िक, T से टेलर")। "स्पेट = संभावना"। सीढ़ी: नियतिवाद → संभववाद → नव-नियतिवाद → संभाव्यवाद।`
    },
    mindmap: { label: 'Dualisms', children: [
      { label: 'Man–Nature', children: [ { label: 'Determinism — Semple' }, { label: 'Possibilism — Vidal' }, { label: 'Neo-determinism — Taylor' }, { label: 'Probabilism — Spate' } ] },
      { label: 'Method', children: [ { label: 'Regional vs Systematic' }, { label: 'Idiographic vs Nomothetic' } ] },
      { label: 'Content', children: [ { label: 'Physical vs Human' } ] }
    ] },
    asked: {
      en: `Assertion–reason (e.g. "Possibilism arose as a reaction to determinism"), match school–thinker, "stop-and-go determinism was given by", and NOT-type ("Which is NOT a determinist?").`,
      hi: `अभिकथन–कारण (जैसे "संभववाद नियतिवाद की प्रतिक्रिया के रूप में उभरा"), संप्रदाय–विचारक मिलान, "रुको और जाओ नियतिवाद किसने दिया", और NOT-प्रकार ("इनमें से कौन नियतिवादी नहीं है?")।`
    },
    answer: {
      en: `<p><b>Intro:</b> Define dualism; geography's identity has been shaped by debates between opposing approaches.</p>
<p><b>1. Determinism:</b> meaning, classical roots, Ratzel–Semple–Huntington, examples, criticism.</p>
<p><b>2. Possibilism:</b> Vidal, Febvre, Brunhes; man as active agent; criticism.</p>
<p><b>3. Neo-determinism and probabilism:</b> Griffith Taylor's traffic analogy; Spate.</p>
<p><b>4. Regional vs systematic & physical vs human:</b> Varenius, Humboldt–Ritter; complementary nature.</p>
<p><b>5. Evaluation:</b> dualisms are false opposites; modern geography integrates them (systems approach, sustainability).</p>
<p><b>Diagram:</b> a line spectrum: Determinism — Neo-determinism — Probabilism — Possibilism, with thinkers below.</p>
<p><b>Conclusion:</b> The truth lies in man–environment interaction; today's sustainable development is the practical form of neo-determinism.</p>`,
      hi: `<p><b>भूमिका:</b> द्वैतवाद को परिभाषित करें; विरोधी उपागमों के बीच बहसों ने भूगोल की पहचान बनाई है।</p>
<p><b>1. नियतिवाद:</b> अर्थ, शास्त्रीय जड़ें, रैटज़ेल–सेम्पल–हंटिंगटन, उदाहरण, आलोचना।</p>
<p><b>2. संभववाद:</b> विडाल, फ़ेब्रे, ब्रून्स; मनुष्य सक्रिय कारक; आलोचना।</p>
<p><b>3. नव-नियतिवाद और संभाव्यवाद:</b> ग्रिफ़िथ टेलर का ट्रैफ़िक उदाहरण; स्पेट।</p>
<p><b>4. प्रादेशिक बनाम क्रमबद्ध और भौतिक बनाम मानव:</b> वेरेनियस, हम्बोल्ट–रिटर; पूरक स्वरूप।</p>
<p><b>5. मूल्यांकन:</b> द्वैतवाद झूठे विरोध हैं; आधुनिक भूगोल इन्हें जोड़ता है (तंत्र उपागम, सतत विकास)।</p>
<p><b>चित्र:</b> एक रेखीय स्पेक्ट्रम: नियतिवाद — नव-नियतिवाद — संभाव्यवाद — संभववाद, नीचे विचारकों के नाम।</p>
<p><b>निष्कर्ष:</b> सत्य मानव–पर्यावरण अंतःक्रिया में है; आज का सतत विकास नव-नियतिवाद का व्यावहारिक रूप है।</p>`
    }
  },
  /* ---------- t6 ---------- */
  {
    id: 'g8-t6',
    title: { en: `Quantitative Revolution, Positivism and Systems Approach`, hi: `मात्रात्मक क्रांति, प्रत्यक्षवाद एवं तंत्र उपागम` },
    concept: {
      en: `<p>In the 1950s–60s geographers felt regional description was unscientific. The <b>quantitative revolution</b> made geography a <b>spatial science</b> using statistics, models and theories, with a <b>positivist</b> philosophy (Auguste Comte: only observable, testable facts count; aim = general laws).</p>
<ul>
<li><b>Fred K. Schaefer</b> — paper <b>"Exceptionalism in Geography: A Methodological Examination"</b> (1953, <i>Annals of the AAG</i>). Attacked Hartshorne's view that geography is a unique, idiographic science; argued geography must search for <b>morphological laws</b> of spatial patterns (nomothetic). Began the <b>Schaefer–Hartshorne debate</b>.</li>
<li><b>Ian Burton</b> — "The Quantitative Revolution and Theoretical Geography" (1963), declared the revolution was over and successful.</li>
<li><b>William Bunge</b> — <i>Theoretical Geography</i> (1962): geography as the science of spatial relations, based on geometry.</li>
<li><b>Peter Haggett</b> — <i>Locational Analysis in Human Geography</i> (1965): movements, networks, nodes, hierarchies, surfaces.</li>
<li><b>Richard Chorley & Peter Haggett</b> — <i>Frontiers in Geographical Teaching</i> (1965) and <i>Models in Geography</i> (1967).</li>
<li><b>David Harvey</b> — <i>Explanation in Geography</i> (1969): philosophy of scientific (positivist) method in geography. (He later turned Marxist.)</li>
<li><b>Torsten Hägerstrand</b> (Lund, Sweden) — diffusion of innovations (Monte Carlo simulation); later time-geography.</li>
<li>Centres: University of Washington (Seattle, William Garrison), Iowa (Schaefer, McCarty), Lund (Hägerstrand), Cambridge (Chorley, Haggett).</li>
<li>Rediscovered location theories: von Thünen (1826), Weber (1909), Christaller (1933), Lösch (1940).</li>
</ul>
<p><b>Systems approach</b>: <b>L. von Bertalanffy</b>'s general systems theory; in geography <b>Chorley & Kennedy</b>, <i>Physical Geography: A Systems Approach</i> (1971). Open vs closed systems, feedback, equilibrium. <b>Critique</b> (1970s): ignored values, feelings, power and inequality → behavioural, humanistic and radical geographies.</p>`,
      hi: `<p>1950–60 के दशक में भूगोलवेत्ताओं को लगा कि प्रादेशिक वर्णन अवैज्ञानिक है। <b>मात्रात्मक क्रांति</b> ने सांख्यिकी, मॉडल और सिद्धांतों के प्रयोग से भूगोल को <b>स्थानिक विज्ञान (Spatial Science)</b> बनाया, जिसका दर्शन <b>प्रत्यक्षवाद (Positivism)</b> था (ऑगस्ट कॉम्ट: केवल देखे और परखे जा सकने वाले तथ्य मान्य; लक्ष्य = सामान्य नियम)।</p>
<ul>
<li><b>फ़्रेड के. शेफ़र</b> — लेख <b>"एक्सेप्शनलिज़्म इन ज्योग्राफ़ी: ए मेथडोलॉजिकल एग्ज़ामिनेशन"</b> (1953, <i>एनाल्स ऑफ़ द AAG</i>)। हार्टशोर्न के इस विचार पर प्रहार किया कि भूगोल एक अद्वितीय, विशिष्टतावादी विज्ञान है; तर्क दिया कि भूगोल को स्थानिक प्रतिरूपों के <b>आकारिक नियम (Morphological Laws)</b> खोजने चाहिए (नियमवादी)। इससे <b>शेफ़र–हार्टशोर्न विवाद</b> शुरू हुआ।</li>
<li><b>इयान बर्टन</b> — "द क्वांटिटेटिव रिवोल्यूशन एंड थ्योरेटिकल ज्योग्राफ़ी" (1963), घोषणा की कि क्रांति पूरी और सफल हो चुकी है।</li>
<li><b>विलियम बुंगे</b> — <i>थ्योरेटिकल ज्योग्राफ़ी</i> (1962): ज्यामिति पर आधारित, स्थानिक संबंधों का विज्ञान।</li>
<li><b>पीटर हैगेट</b> — <i>लोकेशनल एनालिसिस इन ह्यूमन ज्योग्राफ़ी</i> (1965): गतियाँ, जाल (Networks), नोड, पदानुक्रम, सतहें।</li>
<li><b>रिचर्ड चोर्ले और पीटर हैगेट</b> — <i>फ़्रंटियर्स इन ज्योग्राफ़िकल टीचिंग</i> (1965) और <i>मॉडल्स इन ज्योग्राफ़ी</i> (1967)।</li>
<li><b>डेविड हार्वे</b> — <i>एक्सप्लेनेशन इन ज्योग्राफ़ी</i> (1969): भूगोल में वैज्ञानिक (प्रत्यक्षवादी) विधि का दर्शन। (बाद में वे मार्क्सवादी बने।)</li>
<li><b>टॉर्स्टन हैगरस्ट्रैंड</b> (लुंड, स्वीडन) — नवाचारों का विसरण (मोंटे कार्लो अनुकरण); बाद में समय-भूगोल।</li>
<li>केंद्र: वॉशिंगटन विश्वविद्यालय (सिएटल, विलियम गैरिसन), आयोवा (शेफ़र, मैकार्टी), लुंड (हैगरस्ट्रैंड), कैम्ब्रिज (चोर्ले, हैगेट)।</li>
<li>अवस्थिति सिद्धांतों की पुनः खोज: वॉन थ्यूनेन (1826), वेबर (1909), क्रिस्टालर (1933), लॉश (1940)।</li>
</ul>
<p><b>तंत्र उपागम (Systems Approach)</b>: <b>एल. वॉन बर्टलान्फ़ी</b> का सामान्य तंत्र सिद्धांत; भूगोल में <b>चोर्ले और कैनेडी</b>, <i>फ़िज़िकल ज्योग्राफ़ी: ए सिस्टम्स एप्रोच</i> (1971)। खुले बनाम बंद तंत्र, पुनर्निवेश (Feedback), संतुलन। <b>आलोचना</b> (1970 का दशक): मूल्यों, भावनाओं, शक्ति और असमानता की उपेक्षा → व्यवहारवादी, मानववादी और आमूलवादी भूगोल।</p>`
    },
    keyPoints: [
      { en: `Schaefer (1953) "Exceptionalism in Geography" — trigger of the quantitative revolution; attacked Hartshorne.`, hi: `शेफ़र (1953) "एक्सेप्शनलिज़्म इन ज्योग्राफ़ी" — मात्रात्मक क्रांति का प्रारंभक; हार्टशोर्न पर प्रहार।` },
      { en: `Burton (1963) — "The Quantitative Revolution and Theoretical Geography".`, hi: `बर्टन (1963) — "द क्वांटिटेटिव रिवोल्यूशन एंड थ्योरेटिकल ज्योग्राफ़ी"।` },
      { en: `Bunge — Theoretical Geography (1962); Haggett — Locational Analysis (1965).`, hi: `बुंगे — थ्योरेटिकल ज्योग्राफ़ी (1962); हैगेट — लोकेशनल एनालिसिस (1965)।` },
      { en: `Chorley & Haggett — Models in Geography (1967); Harvey — Explanation in Geography (1969).`, hi: `चोर्ले और हैगेट — मॉडल्स इन ज्योग्राफ़ी (1967); हार्वे — एक्सप्लेनेशन इन ज्योग्राफ़ी (1969)।` },
      { en: `Positivism (Auguste Comte) is the philosophy behind the quantitative revolution.`, hi: `मात्रात्मक क्रांति के पीछे का दर्शन प्रत्यक्षवाद (ऑगस्ट कॉम्ट) है।` },
      { en: `Hägerstrand (Lund) — spatial diffusion of innovation; time geography.`, hi: `हैगरस्ट्रैंड (लुंड) — नवाचार का स्थानिक विसरण; समय भूगोल।` },
      { en: `Systems approach: Bertalanffy (general systems theory); Chorley & Kennedy (1971).`, hi: `तंत्र उपागम: बर्टलान्फ़ी (सामान्य तंत्र सिद्धांत); चोर्ले और कैनेडी (1971)।` }
    ],
    example: {
      en: `Using nearest-neighbour analysis to test whether villages in the Ganga plain are clustered, random or uniform is a typical quantitative-revolution style study — hypothesis, measurement, law-like generalisation.`,
      hi: `गंगा मैदान के गाँव गुच्छित, यादृच्छिक या समान वितरित हैं — यह निकटतम-पड़ोसी विश्लेषण से जाँचना मात्रात्मक-क्रांति शैली का विशिष्ट अध्ययन है — परिकल्पना, मापन, नियम-जैसा सामान्यीकरण।`
    },
    table: {
      title: 'Quantitative revolution — landmark works',
      head: ['Year', 'Author', 'Work'],
      rows: [
        ['1953', 'F.K. Schaefer', 'Exceptionalism in Geography (Annals AAG)'],
        ['1962', 'W. Bunge', 'Theoretical Geography'],
        ['1963', 'I. Burton', 'The Quantitative Revolution and Theoretical Geography'],
        ['1965', 'P. Haggett', 'Locational Analysis in Human Geography'],
        ['1965', 'Chorley & Haggett', 'Frontiers in Geographical Teaching'],
        ['1967', 'Chorley & Haggett', 'Models in Geography'],
        ['1969', 'D. Harvey', 'Explanation in Geography'],
        ['1971', 'Chorley & Kennedy', 'Physical Geography: A Systems Approach']
      ]
    },
    trick: {
      en: `Order "S-B-B-H-C-H" = "Schaefer Bunged Burton, Haggett Chose Harvey" → 1953, 1962, 1963, 1965, 1967, 1969.`,
      hi: `क्रम "S-B-B-H-C-H" = "शेफ़र, बुंगे, बर्टन, हैगेट, चोर्ले-हैगेट, हार्वे" → 1953, 1962, 1963, 1965, 1967, 1969। याद रखें: "शेफ़र ने शुरू किया, हार्वे ने समझाया"।`
    },
    mindmap: { label: 'Quantitative Rev.', children: [
      { label: 'Trigger', children: [ { label: 'Schaefer 1953' }, { label: 'vs Hartshorne' } ] },
      { label: 'Works', children: [ { label: 'Bunge 1962' }, { label: 'Haggett 1965' }, { label: 'Models 1967' }, { label: 'Harvey 1969' } ] },
      { label: 'Philosophy', children: [ { label: 'Positivism — Comte' }, { label: 'Nomothetic' } ] },
      { label: 'Systems', children: [ { label: 'Bertalanffy' }, { label: 'Chorley & Kennedy' } ] }
    ] },
    asked: {
      en: `Chronology of works (very common), book–author match, "Exceptionalism in Geography was written by", positivism–quantitative link, and A–R on criticism of quantification.`,
      hi: `कृतियों का कालक्रम (बहुत सामान्य), पुस्तक–लेखक मिलान, "एक्सेप्शनलिज़्म इन ज्योग्राफ़ी किसने लिखा", प्रत्यक्षवाद–मात्रात्मक संबंध, और मात्रीकरण की आलोचना पर अभिकथन–कारण।`
    },
    answer: {
      en: `<p><b>Intro:</b> The quantitative revolution (1950s–60s) transformed geography from a descriptive to a theoretical, model-based spatial science.</p>
<p><b>1. Causes:</b> dissatisfaction with regional description; post-war science; computers; Schaefer's 1953 critique.</p>
<p><b>2. Philosophy:</b> positivism, hypothesis testing, nomothetic laws, deductive method.</p>
<p><b>3. Pioneers and centres:</b> Schaefer, Garrison, Bunge, Haggett, Chorley, Harvey, Hägerstrand; Washington, Iowa, Lund, Cambridge.</p>
<p><b>4. Achievements:</b> location models, statistics, systems approach, later GIS.</p>
<p><b>5. Criticism:</b> economic man assumption, ignored values and inequality, "number-crunching".</p>
<p><b>Diagram:</b> flow of scientific method — observation → hypothesis → testing → theory → law.</p>
<p><b>Conclusion:</b> Though criticised, it gave geography rigour; modern GIS and spatial analysis are its heirs.</p>`,
      hi: `<p><b>भूमिका:</b> मात्रात्मक क्रांति (1950–60 का दशक) ने भूगोल को वर्णनात्मक से सैद्धांतिक, मॉडल-आधारित स्थानिक विज्ञान में बदल दिया।</p>
<p><b>1. कारण:</b> प्रादेशिक वर्णन से असंतोष; युद्धोत्तर विज्ञान; कंप्यूटर; शेफ़र की 1953 की आलोचना।</p>
<p><b>2. दर्शन:</b> प्रत्यक्षवाद, परिकल्पना परीक्षण, नियमवादी नियम, निगमनात्मक विधि।</p>
<p><b>3. अग्रणी और केंद्र:</b> शेफ़र, गैरिसन, बुंगे, हैगेट, चोर्ले, हार्वे, हैगरस्ट्रैंड; वॉशिंगटन, आयोवा, लुंड, कैम्ब्रिज।</p>
<p><b>4. उपलब्धियाँ:</b> अवस्थिति मॉडल, सांख्यिकी, तंत्र उपागम, बाद में GIS।</p>
<p><b>5. आलोचना:</b> आर्थिक मानव की मान्यता, मूल्यों और असमानता की उपेक्षा, "केवल आँकड़ों का खेल"।</p>
<p><b>चित्र:</b> वैज्ञानिक विधि का प्रवाह — अवलोकन → परिकल्पना → परीक्षण → सिद्धांत → नियम।</p>
<p><b>निष्कर्ष:</b> आलोचना के बावजूद इसने भूगोल को कठोरता दी; आधुनिक GIS और स्थानिक विश्लेषण इसके उत्तराधिकारी हैं।</p>`
    }
  },
  /* ---------- t7 ---------- */
  {
    id: 'g8-t7',
    title: { en: `Behavioural and Humanistic Geography`, hi: `व्यवहारवादी एवं मानववादी भूगोल` },
    concept: {
      en: `<p>Both arose in the late 1960s–70s as reactions to the "economic man" of the quantitative school.</p>
<p><b>Behavioural geography</b> — people act on the environment <b>as they perceive it</b>, not as it objectively is. Still scientific (uses surveys, statistics) but studies perception, cognition and decision-making.</p>
<ul>
<li><b>W. Kirk</b> — distinguished the <b>phenomenal environment</b> (real) from the <b>behavioural environment</b> (perceived).</li>
<li><b>Herbert Simon</b> — "bounded rationality"; people are <b>satisficers</b>, not optimisers.</li>
<li><b>Julian Wolpert</b> (1964) — Swedish farmers were not optimisers; place utility and migration decisions.</li>
<li><b>David Lowenthal</b> — "Geography, Experience and Imagination" (1961).</li>
<li><b>Kevin Lynch</b> — <i>The Image of the City</i> (1960): five elements of mental image — <b>paths, edges, districts, nodes, landmarks</b>.</li>
<li><b>Peter Gould & Rodney White</b> — <i>Mental Maps</i> (1974).</li>
<li>Natural hazard perception studies — Gilbert White.</li>
</ul>
<p><b>Humanistic geography</b> — puts human <b>experience, meaning, values and feelings</b> at the centre; rejects positivism. Philosophies: <b>phenomenology</b> (Husserl), <b>existentialism</b>, <b>idealism</b> (Leonard Guelke), pragmatism.</p>
<ul>
<li><b>Yi-Fu Tuan</b> — coined the term in his paper "Humanistic Geography" (1976); books <b><i>Topophilia</i></b> (1974 — "love of place") and <b><i>Space and Place: The Perspective of Experience</i></b> (1977). Space becomes place when it is filled with meaning.</li>
<li><b>Edward Relph</b> — <i>Place and Placelessness</i> (1976): insideness/outsideness; "placelessness" of standardised modern landscapes.</li>
<li><b>Anne Buttimer</b> — lifeworld ("Grasping the dynamism of lifeworld", 1976).</li>
<li><b>David Ley & Marwyn Samuels</b> — edited <i>Humanistic Geography: Prospects and Problems</i> (1978).</li>
</ul>`,
      hi: `<p>दोनों 1960 के दशक के अंत–1970 के दशक में मात्रात्मक संप्रदाय के "आर्थिक मानव (Economic Man)" की प्रतिक्रिया में उभरे।</p>
<p><b>व्यवहारवादी भूगोल (Behavioural Geography)</b> — लोग पर्यावरण पर वैसे ही कार्य करते हैं <b>जैसा वे उसे समझते (प्रत्यक्षीकरण करते) हैं</b>, न कि जैसा वह वास्तव में है। यह अब भी वैज्ञानिक है (सर्वेक्षण, सांख्यिकी), पर प्रत्यक्षण, संज्ञान और निर्णय-प्रक्रिया का अध्ययन करता है।</p>
<ul>
<li><b>डब्ल्यू. किर्क</b> — <b>दृश्य/वास्तविक पर्यावरण (Phenomenal Environment)</b> और <b>व्यवहारिक पर्यावरण (Behavioural Environment)</b> (अनुभूत) में अंतर किया।</li>
<li><b>हर्बर्ट साइमन</b> — "सीमित तार्किकता (Bounded Rationality)"; लोग <b>संतोषकर्ता (Satisficer)</b> होते हैं, अधिकतमकर्ता नहीं।</li>
<li><b>जूलियन वोल्पर्ट</b> (1964) — स्वीडिश किसान अधिकतमकर्ता नहीं थे; स्थान उपयोगिता और प्रवास निर्णय।</li>
<li><b>डेविड लोवेन्थल</b> — "ज्योग्राफ़ी, एक्सपीरियंस एंड इमैजिनेशन" (1961)।</li>
<li><b>केविन लिंच</b> — <i>द इमेज ऑफ़ द सिटी</i> (1960): मानसिक छवि के पाँच तत्व — <b>पथ, किनारे, ज़िले, नोड, भू-चिह्न (Landmarks)</b>।</li>
<li><b>पीटर गूल्ड और रॉडनी व्हाइट</b> — <i>मेंटल मैप्स</i> (1974)।</li>
<li>प्राकृतिक आपदा प्रत्यक्षण अध्ययन — गिल्बर्ट व्हाइट।</li>
</ul>
<p><b>मानववादी भूगोल (Humanistic Geography)</b> — मानव <b>अनुभव, अर्थ, मूल्य और भावनाओं</b> को केंद्र में रखता है; प्रत्यक्षवाद को अस्वीकार करता है। दर्शन: <b>घटना-क्रिया विज्ञान (Phenomenology)</b> (हुसर्ल), <b>अस्तित्ववाद (Existentialism)</b>, <b>आदर्शवाद (Idealism)</b> (लियोनार्ड गुएल्के), व्यवहारवाद/उपयोगितावाद (Pragmatism)।</p>
<ul>
<li><b>यी-फ़ू तुआन</b> — अपने लेख "ह्यूमनिस्टिक ज्योग्राफ़ी" (1976) में यह शब्द प्रयोग किया; पुस्तकें <b><i>टोपोफ़िलिया</i></b> (1974 — "स्थान से प्रेम") और <b><i>स्पेस एंड प्लेस: द पर्सपेक्टिव ऑफ़ एक्सपीरियंस</i></b> (1977)। अर्थ भर जाने पर स्थान (Space) "जगह (Place)" बन जाता है।</li>
<li><b>एडवर्ड रेल्फ़</b> — <i>प्लेस एंड प्लेसलेसनेस</i> (1976): अंतःस्थता/बाह्यता; मानकीकृत आधुनिक भूदृश्यों की "स्थानहीनता"।</li>
<li><b>ऐन बटिमर</b> — जीवन-जगत (Lifeworld) ("ग्रास्पिंग द डायनेमिज़्म ऑफ़ लाइफ़वर्ल्ड", 1976)।</li>
<li><b>डेविड ले और मारविन सैमुअल्स</b> — संपादित <i>ह्यूमनिस्टिक ज्योग्राफ़ी: प्रॉस्पेक्ट्स एंड प्रॉब्लम्स</i> (1978)।</li>
</ul>`
    },
    keyPoints: [
      { en: `Behavioural geography: perceived (behavioural) environment vs real (phenomenal) environment — Kirk.`, hi: `व्यवहारवादी भूगोल: अनुभूत (व्यवहारिक) पर्यावरण बनाम वास्तविक (दृश्य) पर्यावरण — किर्क।` },
      { en: `Satisficer / bounded rationality — Herbert Simon; Wolpert (1964) applied it to Swedish farmers.`, hi: `संतोषकर्ता / सीमित तार्किकता — हर्बर्ट साइमन; वोल्पर्ट (1964) ने इसे स्वीडिश किसानों पर लागू किया।` },
      { en: `Kevin Lynch — The Image of the City (1960): paths, edges, districts, nodes, landmarks.`, hi: `केविन लिंच — द इमेज ऑफ़ द सिटी (1960): पथ, किनारे, ज़िले, नोड, भू-चिह्न।` },
      { en: `Gould & White — Mental Maps (1974).`, hi: `गूल्ड और व्हाइट — मेंटल मैप्स (1974)।` },
      { en: `Yi-Fu Tuan — Topophilia (1974), Space and Place (1977), coined "humanistic geography" (1976).`, hi: `यी-फ़ू तुआन — टोपोफ़िलिया (1974), स्पेस एंड प्लेस (1977), "मानववादी भूगोल" शब्द (1976)।` },
      { en: `Relph — Place and Placelessness (1976); Buttimer — lifeworld; Ley & Samuels (1978).`, hi: `रेल्फ़ — प्लेस एंड प्लेसलेसनेस (1976); बटिमर — जीवन-जगत; ले और सैमुअल्स (1978)।` },
      { en: `Humanistic philosophies: phenomenology, existentialism, idealism — anti-positivist.`, hi: `मानववादी दर्शन: घटना-क्रिया विज्ञान, अस्तित्ववाद, आदर्शवाद — प्रत्यक्षवाद-विरोधी।` }
    ],
    example: {
      en: `Ask Varanasi residents and tourists to sketch the city: residents draw lanes and local temples, tourists draw ghats and Kashi Vishwanath. These "mental maps" differ — a behavioural study. Why the ghats feel sacred and emotional to a pilgrim is a humanistic (topophilia) question.`,
      hi: `वाराणसी के निवासियों और पर्यटकों से शहर का रेखाचित्र बनवाएँ: निवासी गलियाँ और स्थानीय मंदिर बनाते हैं, पर्यटक घाट और काशी विश्वनाथ। ये "मानसिक मानचित्र" अलग होते हैं — यह व्यवहारवादी अध्ययन है। तीर्थयात्री को घाट पवित्र और भावनात्मक क्यों लगते हैं — यह मानववादी (टोपोफ़िलिया) प्रश्न है।`
    },
    table: {
      title: 'Behavioural vs Humanistic',
      head: ['', 'Behavioural', 'Humanistic'],
      rows: [
        ['Focus', 'Perception, cognition, decisions', 'Experience, meaning, values'],
        ['Method', 'Still scientific (surveys, statistics)', 'Interpretive, qualitative'],
        ['Philosophy', 'Modified positivism, psychology', 'Phenomenology, existentialism, idealism'],
        ['Key names', 'Kirk, Wolpert, Lynch, Gould', 'Tuan, Relph, Buttimer, Ley'],
        ['Key term', 'Mental map, satisficer', 'Sense of place, topophilia']
      ]
    },
    trick: {
      en: `"Tuan Tunes the heart" — Topophilia & place. Lynch's five: "PEN-DL" = Paths, Edges, Nodes, Districts, Landmarks.`,
      hi: `"तुआन दिल की धुन (Tune)" — टोपोफ़िलिया और जगह। लिंच के पाँच: "PEN-DL" = पथ, किनारे, नोड, ज़िले, भू-चिह्न।`
    },
    mindmap: { label: 'People-centred', children: [
      { label: 'Behavioural', children: [ { label: 'Kirk — behavioural env.' }, { label: 'Simon — satisficer' }, { label: 'Lynch — city image' }, { label: 'Gould & White — mental maps' } ] },
      { label: 'Humanistic', children: [ { label: 'Tuan — Topophilia' }, { label: 'Relph — placelessness' }, { label: 'Buttimer — lifeworld' } ] },
      { label: 'Philosophy', children: [ { label: 'Phenomenology' }, { label: 'Existentialism' }, { label: 'Idealism' } ] }
    ] },
    asked: {
      en: `Book–author (Topophilia, Space and Place, Place and Placelessness, Mental Maps, Image of the City), concept–thinker (satisficer, behavioural environment), and "which is NOT a humanistic geographer".`,
      hi: `पुस्तक–लेखक (टोपोफ़िलिया, स्पेस एंड प्लेस, प्लेस एंड प्लेसलेसनेस, मेंटल मैप्स, इमेज ऑफ़ द सिटी), विचार–विचारक (संतोषकर्ता, व्यवहारिक पर्यावरण), और "कौन मानववादी भूगोलवेत्ता नहीं है"।`
    },
    answer: {
      en: `<p><b>Intro:</b> Both approaches put people back into geography after the abstract "economic man" of spatial science.</p>
<p><b>1. Behavioural geography:</b> origin, assumptions (perceived environment, bounded rationality), thinkers, methods (mental maps, questionnaires), applications (hazard perception, migration).</p>
<p><b>2. Humanistic geography:</b> philosophical base, place vs space, Tuan, Relph, Buttimer, Ley & Samuels.</p>
<p><b>3. Comparison:</b> table of focus, method and philosophy.</p>
<p><b>4. Criticism:</b> subjectivity, small samples, ignores structural power (radical critique).</p>
<p><b>Diagram:</b> Kirk's model: real environment → perception filter (culture, experience) → behavioural environment → decision → action.</p>
<p><b>Conclusion:</b> These approaches enriched planning, tourism and cultural geography by showing that meaning matters as much as distance.</p>`,
      hi: `<p><b>भूमिका:</b> स्थानिक विज्ञान के अमूर्त "आर्थिक मानव" के बाद दोनों उपागमों ने मनुष्य को फिर से भूगोल में स्थान दिया।</p>
<p><b>1. व्यवहारवादी भूगोल:</b> उत्पत्ति, मान्यताएँ (अनुभूत पर्यावरण, सीमित तार्किकता), विचारक, विधियाँ (मानसिक मानचित्र, प्रश्नावली), उपयोग (आपदा प्रत्यक्षण, प्रवास)।</p>
<p><b>2. मानववादी भूगोल:</b> दार्शनिक आधार, जगह बनाम स्थान, तुआन, रेल्फ़, बटिमर, ले और सैमुअल्स।</p>
<p><b>3. तुलना:</b> केंद्र, विधि और दर्शन की तालिका।</p>
<p><b>4. आलोचना:</b> व्यक्तिनिष्ठता, छोटे प्रतिदर्श, संरचनात्मक शक्ति की उपेक्षा (आमूलवादी आलोचना)।</p>
<p><b>चित्र:</b> किर्क का मॉडल: वास्तविक पर्यावरण → प्रत्यक्षण छलनी (संस्कृति, अनुभव) → व्यवहारिक पर्यावरण → निर्णय → क्रिया।</p>
<p><b>निष्कर्ष:</b> इन उपागमों ने दिखाया कि अर्थ उतना ही महत्वपूर्ण है जितनी दूरी, और नियोजन, पर्यटन व सांस्कृतिक भूगोल को समृद्ध किया।</p>`
    }
  },
  /* ---------- t8 ---------- */
  {
    id: 'g8-t8',
    title: { en: `Radical (Marxist), Welfare, Feminist and Postmodern Geography`, hi: `आमूलवादी (मार्क्सवादी), कल्याण, नारीवादी एवं उत्तर-आधुनिक भूगोल` },
    concept: {
      en: `<p><b>Radical geography</b> (late 1960s) — born from anger at poverty, racism, the Vietnam war and urban crisis in the USA. It said spatial science described patterns but ignored the <b>capitalist structures</b> that create inequality.</p>
<ul>
<li>Journal <b><i>Antipode: A Radical Journal of Geography</i></b> — started in <b>1969</b> at <b>Clark University</b> (Richard Peet and others).</li>
<li><b>William Bunge</b> (once a quantifier) led the <b>Detroit Geographical Expedition</b> — working with poor Black neighbourhoods.</li>
<li><b>David Harvey</b> — <b><i>Social Justice and the City</i></b> (1973): moved from "liberal formulations" to "socialist formulations"; later <i>The Limits to Capital</i> (1982) and <i>The Condition of Postmodernity</i> (1989). Key Marxist geographer.</li>
<li>Marxist geography uses Marx's ideas: mode of production, class, capital accumulation, uneven development.</li>
</ul>
<p><b>Welfare geography</b> — <b>D.M. Smith</b>, <i>Human Geography: A Welfare Approach</i> (1977). Central question: <b>"Who gets what, where, and how?"</b> — territorial social justice, quality of life, social indicators.</p>
<p><b>Feminist geography</b> (1970s–80s) — geography had ignored women ("half of humanity"). <b>Janice Monk & Susan Hanson</b>, "On not excluding half of the human in human geography" (1982); <b>Women and Geography Study Group</b> of the IBG, <i>Geography and Gender</i> (1984); <b>Gillian Rose</b>, <i>Feminism and Geography</i> (1993); <b>Doreen Massey</b> (<i>Space, Place and Gender</i>, 1994). Themes: gendered spaces, public/private division, women's work and mobility.</p>
<p><b>Postmodernism</b> (1980s–) — rejects grand theories (metanarratives) such as positivism and even Marxism; celebrates difference, plurality, local knowledge, "the other". Philosophers: <b>Lyotard</b> (<i>The Postmodern Condition</i>, 1979 — "incredulity towards metanarratives"), <b>Derrida</b> (deconstruction), <b>Foucault</b> (power–knowledge). Geographers: <b>Edward Soja</b> (<i>Postmodern Geographies</i>, 1989), <b>Michael Dear</b>, Harvey's critical study <i>The Condition of Postmodernity</i> (1989), <b>Derek Gregory</b> (<i>Geographical Imaginations</i>, 1994). Related: structuration theory (<b>Anthony Giddens</b>), critical realism (<b>Andrew Sayer</b>), time-geography (<b>Hägerstrand</b>).</p>`,
      hi: `<p><b>आमूलवादी भूगोल (Radical Geography)</b> (1960 के दशक का अंत) — अमेरिका में गरीबी, नस्लवाद, वियतनाम युद्ध और नगरीय संकट के प्रति आक्रोश से जन्मा। इसने कहा कि स्थानिक विज्ञान प्रतिरूपों का वर्णन करता है, पर असमानता पैदा करने वाली <b>पूँजीवादी संरचनाओं</b> की उपेक्षा करता है।</p>
<ul>
<li>पत्रिका <b><i>एंटीपोड: ए रैडिकल जर्नल ऑफ़ ज्योग्राफ़ी</i></b> — <b>1969</b> में <b>क्लार्क विश्वविद्यालय</b> में शुरू (रिचर्ड पीट और अन्य)।</li>
<li><b>विलियम बुंगे</b> (पहले मात्रात्मकवादी) ने <b>डेट्रॉयट ज्योग्राफ़िकल एक्सपेडिशन</b> का नेतृत्व किया — गरीब अश्वेत बस्तियों के साथ कार्य।</li>
<li><b>डेविड हार्वे</b> — <b><i>सोशल जस्टिस एंड द सिटी</i></b> (1973): "उदारवादी सूत्रीकरण" से "समाजवादी सूत्रीकरण" की ओर; बाद में <i>द लिमिट्स टू कैपिटल</i> (1982) और <i>द कंडीशन ऑफ़ पोस्टमॉडर्निटी</i> (1989)। प्रमुख मार्क्सवादी भूगोलवेत्ता।</li>
<li>मार्क्सवादी भूगोल मार्क्स के विचारों का प्रयोग करता है: उत्पादन प्रणाली, वर्ग, पूँजी संचय, असमान विकास।</li>
</ul>
<p><b>कल्याण भूगोल (Welfare Geography)</b> — <b>डी.एम. स्मिथ</b>, <i>ह्यूमन ज्योग्राफ़ी: ए वेलफ़ेयर एप्रोच</i> (1977)। केंद्रीय प्रश्न: <b>"किसे क्या, कहाँ और कैसे मिलता है?"</b> — क्षेत्रीय सामाजिक न्याय, जीवन की गुणवत्ता, सामाजिक संकेतक।</p>
<p><b>नारीवादी भूगोल (Feminist Geography)</b> (1970–80 का दशक) — भूगोल ने स्त्रियों ("आधी मानवता") की उपेक्षा की थी। <b>जैनिस मोंक और सूज़न हैन्सन</b>, "ऑन नॉट एक्सक्लूडिंग हाफ़ ऑफ़ द ह्यूमन इन ह्यूमन ज्योग्राफ़ी" (1982); IBG का <b>वीमेन एंड ज्योग्राफ़ी स्टडी ग्रुप</b>, <i>ज्योग्राफ़ी एंड जेंडर</i> (1984); <b>गिलियन रोज़</b>, <i>फ़ेमिनिज़्म एंड ज्योग्राफ़ी</i> (1993); <b>डोरीन मैसी</b> (<i>स्पेस, प्लेस एंड जेंडर</i>, 1994)। विषय: लैंगिक स्थान, सार्वजनिक/निजी विभाजन, स्त्रियों का कार्य और गतिशीलता।</p>
<p><b>उत्तर-आधुनिकतावाद (Postmodernism)</b> (1980 के दशक से) — महा-आख्यानों (Metanarratives) जैसे प्रत्यक्षवाद और मार्क्सवाद तक को अस्वीकार करता है; भिन्नता, बहुलता, स्थानीय ज्ञान, "अन्य" का सम्मान करता है। दार्शनिक: <b>ल्योतार</b> (<i>द पोस्टमॉडर्न कंडीशन</i>, 1979 — "महा-आख्यानों के प्रति अविश्वास"), <b>देरिदा</b> (विखंडन/Deconstruction), <b>फ़ूको</b> (शक्ति–ज्ञान)। भूगोलवेत्ता: <b>एडवर्ड सोजा</b> (<i>पोस्टमॉडर्न ज्योग्राफ़ीज़</i>, 1989), <b>माइकल डियर</b>, हार्वे का आलोचनात्मक अध्ययन <i>द कंडीशन ऑफ़ पोस्टमॉडर्निटी</i> (1989), <b>डेरेक ग्रेगरी</b> (<i>ज्योग्राफ़िकल इमैजिनेशंस</i>, 1994)। संबंधित: संरचनाकरण सिद्धांत (<b>एंथनी गिडेन्स</b>), आलोचनात्मक यथार्थवाद (<b>एंड्रयू सेयर</b>), समय-भूगोल (<b>हैगरस्ट्रैंड</b>)।</p>`
    },
    keyPoints: [
      { en: `Antipode — radical geography journal, 1969, Clark University.`, hi: `एंटीपोड — आमूलवादी भूगोल की पत्रिका, 1969, क्लार्क विश्वविद्यालय।` },
      { en: `Harvey — Social Justice and the City (1973), Limits to Capital (1982), Condition of Postmodernity (1989).`, hi: `हार्वे — सोशल जस्टिस एंड द सिटी (1973), लिमिट्स टू कैपिटल (1982), कंडीशन ऑफ़ पोस्टमॉडर्निटी (1989)।` },
      { en: `Bunge — Detroit Geographical Expedition (radical phase).`, hi: `बुंगे — डेट्रॉयट ज्योग्राफ़िकल एक्सपेडिशन (आमूलवादी चरण)।` },
      { en: `Welfare geography — D.M. Smith (1977): "Who gets what, where and how?"`, hi: `कल्याण भूगोल — डी.एम. स्मिथ (1977): "किसे क्या, कहाँ और कैसे मिलता है?"` },
      { en: `Feminist — Monk & Hanson (1982), Geography and Gender (1984), Gillian Rose (1993), Doreen Massey.`, hi: `नारीवादी — मोंक और हैन्सन (1982), ज्योग्राफ़ी एंड जेंडर (1984), गिलियन रोज़ (1993), डोरीन मैसी।` },
      { en: `Postmodern — Soja, Postmodern Geographies (1989); Lyotard: incredulity towards metanarratives.`, hi: `उत्तर-आधुनिक — सोजा, पोस्टमॉडर्न ज्योग्राफ़ीज़ (1989); ल्योतार: महा-आख्यानों के प्रति अविश्वास।` },
      { en: `Structuration — Giddens; critical realism — Sayer.`, hi: `संरचनाकरण — गिडेन्स; आलोचनात्मक यथार्थवाद — सेयर।` }
    ],
    example: {
      en: `Slums like Dharavi next to Mumbai's Bandra-Kurla business district: a radical geographer explains this through land markets and capital; a welfare geographer measures who gets water, schools and health care; a feminist geographer asks how women in the slum travel to work and use public toilets.`,
      hi: `मुंबई के बांद्रा-कुर्ला व्यावसायिक केंद्र के पास धारावी जैसी झुग्गी: आमूलवादी भूगोलवेत्ता इसे भूमि बाज़ार और पूँजी से समझाता है; कल्याण भूगोलवेत्ता मापता है कि पानी, स्कूल और स्वास्थ्य सेवा किसे मिलती है; नारीवादी भूगोलवेत्ता पूछता है कि झुग्गी की स्त्रियाँ काम पर कैसे जाती हैं और सार्वजनिक शौचालय कैसे उपयोग करती हैं।`
    },
    table: {
      title: 'Critical approaches compared',
      head: ['Approach', 'Key question', 'Key names'],
      rows: [
        ['Radical / Marxist', 'How does capitalism produce uneven space?', 'Harvey, Peet, Bunge'],
        ['Welfare', 'Who gets what, where and how?', 'D.M. Smith'],
        ['Feminist', 'How is space gendered?', 'Monk & Hanson, Rose, Massey'],
        ['Postmodern', 'Whose voice? Many truths, no grand theory', 'Soja, Dear, Gregory'],
        ['Structuration', 'Agency and structure shape each other', 'Giddens']
      ]
    },
    trick: {
      en: `Harvey's journey "E-S-L-C" = Explanation (1969, positivist) → Social Justice (1973, Marxist) → Limits to Capital (1982) → Condition of Postmodernity (1989). "Smith asks Who-What-Where-How".`,
      hi: `हार्वे की यात्रा "E-S-L-C" = एक्सप्लेनेशन (1969, प्रत्यक्षवादी) → सोशल जस्टिस (1973, मार्क्सवादी) → लिमिट्स टू कैपिटल (1982) → कंडीशन ऑफ़ पोस्टमॉडर्निटी (1989)। "स्मिथ पूछे — किसे, क्या, कहाँ, कैसे"।`
    },
    mindmap: { label: 'Critical Geographies', children: [
      { label: 'Radical', children: [ { label: 'Antipode 1969' }, { label: 'Harvey 1973' }, { label: 'Bunge — Detroit' } ] },
      { label: 'Welfare', children: [ { label: 'D.M. Smith 1977' } ] },
      { label: 'Feminist', children: [ { label: 'Monk & Hanson 1982' }, { label: 'Rose 1993' } ] },
      { label: 'Postmodern', children: [ { label: 'Soja 1989' }, { label: 'Lyotard — metanarratives' } ] }
    ] },
    asked: {
      en: `Book–author (Social Justice and the City, Postmodern Geographies, Feminism and Geography), journal Antipode, "who gets what, where and how" (Smith), chronology of approaches (quantitative → behavioural → radical → postmodern).`,
      hi: `पुस्तक–लेखक (सोशल जस्टिस एंड द सिटी, पोस्टमॉडर्न ज्योग्राफ़ीज़, फ़ेमिनिज़्म एंड ज्योग्राफ़ी), पत्रिका एंटीपोड, "किसे क्या, कहाँ और कैसे" (स्मिथ), उपागमों का कालक्रम (मात्रात्मक → व्यवहारवादी → आमूलवादी → उत्तर-आधुनिक)।`
    },
    answer: {
      en: `<p><b>Intro:</b> From the late 1960s, critical geographies questioned the "neutral" science of spatial analysis and asked about justice, power and difference.</p>
<p><b>1. Radical/Marxist:</b> context (Vietnam, civil rights), Antipode, Harvey's shift, key concepts (capital, class, uneven development).</p>
<p><b>2. Welfare:</b> D.M. Smith; social indicators; territorial justice.</p>
<p><b>3. Feminist:</b> invisibility of women; gendered space; key authors.</p>
<p><b>4. Postmodern:</b> rejection of metanarratives; difference; Soja, Dear; critique by Harvey.</p>
<p><b>5. Evaluation:</b> enriched social relevance; criticised for relativism (postmodern) or economic reductionism (Marxist).</p>
<p><b>Diagram:</b> timeline 1950–2000 showing paradigm shifts.</p>
<p><b>Conclusion:</b> Today geography is pluralistic — these approaches coexist and inform development and planning debates in India too.</p>`,
      hi: `<p><b>भूमिका:</b> 1960 के दशक के अंत से आलोचनात्मक भूगोलों ने स्थानिक विश्लेषण के "तटस्थ" विज्ञान पर प्रश्न उठाए और न्याय, शक्ति और भिन्नता के बारे में पूछा।</p>
<p><b>1. आमूलवादी/मार्क्सवादी:</b> संदर्भ (वियतनाम, नागरिक अधिकार), एंटीपोड, हार्वे का परिवर्तन, मुख्य संकल्पनाएँ (पूँजी, वर्ग, असमान विकास)।</p>
<p><b>2. कल्याण:</b> डी.एम. स्मिथ; सामाजिक संकेतक; क्षेत्रीय न्याय।</p>
<p><b>3. नारीवादी:</b> स्त्रियों की अदृश्यता; लैंगिक स्थान; मुख्य लेखक।</p>
<p><b>4. उत्तर-आधुनिक:</b> महा-आख्यानों की अस्वीकृति; भिन्नता; सोजा, डियर; हार्वे की आलोचना।</p>
<p><b>5. मूल्यांकन:</b> सामाजिक प्रासंगिकता बढ़ी; सापेक्षवाद (उत्तर-आधुनिक) या आर्थिक न्यूनीकरण (मार्क्सवादी) की आलोचना।</p>
<p><b>चित्र:</b> 1950–2000 की समयरेखा, प्रतिमान परिवर्तन दिखाते हुए।</p>
<p><b>निष्कर्ष:</b> आज भूगोल बहुलवादी है — ये उपागम साथ-साथ चलते हैं और भारत में भी विकास व नियोजन बहसों को दिशा देते हैं।</p>`
    }
  },
  /* ---------- t9 ---------- */
  {
    id: 'g8-t9',
    title: { en: `Indian Geography Tradition and the Book–Author Master Table`, hi: `भारतीय भूगोल परंपरा एवं पुस्तक–लेखक मुख्य तालिका` },
    concept: {
      en: `<p><b>Modern geography in India</b> grew in the 20th century through universities, societies and survey organisations.</p>
<ul>
<li><b>Survey of India</b> — set up in <b>1767</b>; the <b>Great Trigonometrical Survey</b> began under <b>William Lambton</b> (1802) and was continued by <b>George Everest</b>.</li>
<li><b>Indian Geographical Society</b> — founded at <b>Madras (Chennai) in 1926</b>; <b>Geographical Society of India</b> — <b>Calcutta (Kolkata), 1933</b>; <b>National Geographical Society of India</b> — <b>Varanasi (BHU), 1946</b>.</li>
<li><b>S.P. Chatterjee</b> — founder of the <b>National Atlas Organisation (1956)</b>, now <b>NATMO</b> (National Atlas & Thematic Mapping Organisation), Kolkata.</li>
<li><b>R.L. Singh</b> — Banaras Hindu University; edited <i>India: A Regional Geography</i> (1971); urban geography of Banaras.</li>
<li><b>Moonis Raza</b> — Centre for the Study of Regional Development (CSRD), JNU; regional development.</li>
<li><b>Mohammad Shafi</b> (Aligarh) — agricultural geography, land use and agricultural efficiency.</li>
<li><b>V.L.S. Prakasa Rao</b> — regional planning and planning regions of India.</li>
<li><b>O.H.K. Spate</b> (not Indian, but wrote <i>India and Pakistan: A General and Regional Geography</i>, 1954) and <b>Majid Husain</b> (textbooks on geographical thought, agriculture).</li>
</ul>
<p><b>Master Book–Author table</b> (below) — revise this the night before the exam; it covers most matching questions in this unit.</p>`,
      hi: `<p><b>भारत में आधुनिक भूगोल</b> 20वीं सदी में विश्वविद्यालयों, संस्थाओं और सर्वेक्षण संगठनों के माध्यम से विकसित हुआ।</p>
<ul>
<li><b>भारतीय सर्वेक्षण विभाग (Survey of India)</b> — <b>1767</b> में स्थापित; <b>महान त्रिकोणमितीय सर्वेक्षण (Great Trigonometrical Survey)</b> <b>विलियम लैम्बटन</b> के अधीन (1802) शुरू हुआ और <b>जॉर्ज एवरेस्ट</b> ने इसे आगे बढ़ाया।</li>
<li><b>इंडियन ज्योग्राफ़िकल सोसाइटी</b> — <b>मद्रास (चेन्नई), 1926</b>; <b>ज्योग्राफ़िकल सोसाइटी ऑफ़ इंडिया</b> — <b>कलकत्ता (कोलकाता), 1933</b>; <b>नेशनल ज्योग्राफ़िकल सोसाइटी ऑफ़ इंडिया</b> — <b>वाराणसी (BHU), 1946</b>।</li>
<li><b>एस.पी. चटर्जी</b> — <b>राष्ट्रीय एटलस संगठन (1956)</b> के संस्थापक, जो अब <b>NATMO</b> (राष्ट्रीय एटलस एवं थीमैटिक मानचित्रण संगठन), कोलकाता है।</li>
<li><b>आर.एल. सिंह</b> — बनारस हिंदू विश्वविद्यालय; <i>इंडिया: ए रीजनल ज्योग्राफ़ी</i> (1971) का संपादन; बनारस का नगरीय भूगोल।</li>
<li><b>मूनिस रज़ा</b> — प्रादेशिक विकास अध्ययन केंद्र (CSRD), JNU; प्रादेशिक विकास।</li>
<li><b>मोहम्मद शफ़ी</b> (अलीगढ़) — कृषि भूगोल, भूमि उपयोग और कृषि दक्षता।</li>
<li><b>वी.एल.एस. प्रकाश राव</b> — प्रादेशिक नियोजन और भारत के नियोजन प्रदेश।</li>
<li><b>ओ.एच.के. स्पेट</b> (भारतीय नहीं, पर <i>इंडिया एंड पाकिस्तान: ए जनरल एंड रीजनल ज्योग्राफ़ी</i>, 1954 लिखी) और <b>माजिद हुसैन</b> (भौगोलिक चिंतन, कृषि पर पाठ्यपुस्तकें)।</li>
</ul>
<p><b>मुख्य पुस्तक–लेखक तालिका</b> (नीचे) — परीक्षा से पहली रात इसे दोहराएँ; इस इकाई के अधिकांश मिलान प्रश्न इसी से आते हैं।</p>`
    },
    keyPoints: [
      { en: `Survey of India — 1767; Great Trigonometrical Survey started by Lambton (1802), continued by Everest.`, hi: `भारतीय सर्वेक्षण विभाग — 1767; महान त्रिकोणमितीय सर्वेक्षण लैम्बटन (1802) ने शुरू किया, एवरेस्ट ने आगे बढ़ाया।` },
      { en: `Indian Geographical Society — Madras 1926; Geographical Society of India — Calcutta 1933; NGSI — Varanasi 1946.`, hi: `इंडियन ज्योग्राफ़िकल सोसाइटी — मद्रास 1926; ज्योग्राफ़िकल सोसाइटी ऑफ़ इंडिया — कलकत्ता 1933; NGSI — वाराणसी 1946।` },
      { en: `S.P. Chatterjee — National Atlas Organisation (1956), now NATMO.`, hi: `एस.पी. चटर्जी — राष्ट्रीय एटलस संगठन (1956), अब NATMO।` },
      { en: `R.L. Singh (ed.) — India: A Regional Geography (1971).`, hi: `आर.एल. सिंह (सं.) — इंडिया: ए रीजनल ज्योग्राफ़ी (1971)।` },
      { en: `Spate — India and Pakistan (1954); also gave probabilism.`, hi: `स्पेट — इंडिया एंड पाकिस्तान (1954); संभाव्यवाद भी दिया।` },
      { en: `Moonis Raza — CSRD, JNU; Mohammad Shafi — agricultural geography (AMU).`, hi: `मूनिस रज़ा — CSRD, JNU; मोहम्मद शफ़ी — कृषि भूगोल (AMU)।` }
    ],
    example: {
      en: `NATMO's National Atlas of India and thematic maps (population, agriculture) that you use in practical classes come from the organisation founded by S.P. Chatterjee.`,
      hi: `प्रायोगिक कक्षाओं में उपयोग होने वाला NATMO का भारत का राष्ट्रीय एटलस और विषयगत मानचित्र (जनसंख्या, कृषि) एस.पी. चटर्जी द्वारा स्थापित संगठन से आते हैं।`
    },
    table: {
      title: 'MASTER TABLE — Book / Paper → Author',
      head: ['Book / Paper', 'Author', 'Year'],
      rows: [
        ['Geographica (17 books)', 'Strabo', 'c. 1st c. AD'],
        ['Almagest; Guide to Geography', 'Ptolemy', '2nd c. AD'],
        ['Kitab-ul-Hind', 'Al-Biruni', '11th c.'],
        ['Muqaddimah', 'Ibn Khaldun', '14th c.'],
        ['Geographia Generalis', 'Varenius', '1650'],
        ['Kosmos', 'Alexander von Humboldt', '1845 onwards'],
        ['Die Erdkunde', 'Carl Ritter', '19 vols, from 1817'],
        ['Anthropogeographie', 'Friedrich Ratzel', '1882 & 1891'],
        ['Politische Geographie', 'Friedrich Ratzel', '1897'],
        ['The Geographical Cycle', 'W.M. Davis', '1899'],
        ['Tableau de la Géographie de la France', 'Vidal de la Blache', '1903'],
        ['The Geographical Pivot of History', 'H. Mackinder', '1904'],
        ['La Géographie Humaine', 'Jean Brunhes', '1910'],
        ['Influences of Geographic Environment', 'Ellen C. Semple', '1911'],
        ['Civilization and Climate', 'Ellsworth Huntington', '1915'],
        ['Democratic Ideals and Reality', 'H. Mackinder', '1919'],
        ['Principles of Human Geography', 'Vidal de la Blache', '1922 (posthumous)'],
        ['Geography as Human Ecology', 'H.H. Barrows', '1923'],
        ['The Morphology of Landscape', 'Carl Sauer', '1925'],
        ['Central Places in Southern Germany', 'W. Christaller', '1933'],
        ['The Nature of Geography', 'Richard Hartshorne', '1939'],
        ['Exceptionalism in Geography', 'F.K. Schaefer', '1953'],
        ['India and Pakistan', 'O.H.K. Spate', '1954'],
        ['Perspective on the Nature of Geography', 'Richard Hartshorne', '1959'],
        ['The Image of the City', 'Kevin Lynch', '1960'],
        ['Theoretical Geography', 'William Bunge', '1962'],
        ['Locational Analysis in Human Geography', 'Peter Haggett', '1965'],
        ['Models in Geography', 'Chorley & Haggett', '1967'],
        ['Explanation in Geography', 'David Harvey', '1969'],
        ['Social Justice and the City', 'David Harvey', '1973'],
        ['Topophilia', 'Yi-Fu Tuan', '1974'],
        ['Mental Maps', 'Gould & White', '1974'],
        ['Place and Placelessness', 'Edward Relph', '1976'],
        ['Space and Place', 'Yi-Fu Tuan', '1977'],
        ['Human Geography: A Welfare Approach', 'D.M. Smith', '1977'],
        ['The Limits to Capital', 'David Harvey', '1982'],
        ['Postmodern Geographies', 'Edward Soja', '1989'],
        ['The Condition of Postmodernity', 'David Harvey', '1989'],
        ['Feminism and Geography', 'Gillian Rose', '1993']
      ]
    },
    trick: {
      en: `Harvey wrote the most books in the table — if an option pairs Harvey with "Explanation", "Social Justice", "Limits to Capital" or "Condition of Postmodernity", it is correct. Tuan = two "T/S" titles: Topophilia, Space and Place.`,
      hi: `तालिका में सबसे ज़्यादा पुस्तकें हार्वे की हैं — यदि कोई विकल्प हार्वे को "एक्सप्लेनेशन", "सोशल जस्टिस", "लिमिट्स टू कैपिटल" या "कंडीशन ऑफ़ पोस्टमॉडर्निटी" से जोड़े, तो वह सही है। तुआन = टोपोफ़िलिया और स्पेस एंड प्लेस।`
    },
    mindmap: { label: 'India & Books', children: [
      { label: 'Institutions', children: [ { label: 'Survey of India 1767' }, { label: 'IGS Madras 1926' }, { label: 'NATMO — S.P. Chatterjee' } ] },
      { label: 'Geographers', children: [ { label: 'R.L. Singh — BHU' }, { label: 'Moonis Raza — JNU' }, { label: 'M. Shafi — AMU' } ] },
      { label: 'Book clusters', children: [ { label: 'Harvey — 4 books' }, { label: 'Tuan — 2 books' }, { label: 'Hartshorne — 1939, 1959' } ] }
    ] },
    asked: {
      en: `Almost every NET paper has at least one book–author List-I/List-II match from this unit. Indian institutions (NATMO, Survey of India) appear occasionally.`,
      hi: `लगभग हर NET प्रश्नपत्र में इस इकाई से कम से कम एक पुस्तक–लेखक सूची-I/सूची-II मिलान आता है। भारतीय संस्थाएँ (NATMO, भारतीय सर्वेक्षण विभाग) कभी-कभी पूछी जाती हैं।`
    },
    answer: {
      en: `<p><b>Intro:</b> Geography in India has ancient roots (Puranic cosmography, Aryabhata) and a modern history linked with surveys and universities.</p>
<p><b>1. Ancient and medieval:</b> Puranas, Arthashastra, Al-Biruni and Ibn Battuta's accounts of India.</p>
<p><b>2. Colonial surveys:</b> Survey of India (1767), Great Trigonometrical Survey, Census (from 1872/1881), Geological Survey.</p>
<p><b>3. Institutions:</b> university departments; societies of 1926, 1933, 1946; NATMO 1956.</p>
<p><b>4. Major Indian geographers and their fields:</b> S.P. Chatterjee, R.L. Singh, Moonis Raza, Mohammad Shafi, Prakasa Rao.</p>
<p><b>5. Present trends:</b> remote sensing (ISRO), regional planning, GIS.</p>
<p><b>Conclusion:</b> Indian geography moved from description to planning-oriented and technology-driven study.</p>`,
      hi: `<p><b>भूमिका:</b> भारत में भूगोल की जड़ें प्राचीन हैं (पौराणिक ब्रह्मांड-विवरण, आर्यभट) और इसका आधुनिक इतिहास सर्वेक्षणों और विश्वविद्यालयों से जुड़ा है।</p>
<p><b>1. प्राचीन और मध्यकालीन:</b> पुराण, अर्थशास्त्र, अल-बिरूनी और इब्न बतूता के भारत संबंधी विवरण।</p>
<p><b>2. औपनिवेशिक सर्वेक्षण:</b> भारतीय सर्वेक्षण विभाग (1767), महान त्रिकोणमितीय सर्वेक्षण, जनगणना (1872/1881 से), भूवैज्ञानिक सर्वेक्षण।</p>
<p><b>3. संस्थाएँ:</b> विश्वविद्यालय विभाग; 1926, 1933, 1946 की संस्थाएँ; NATMO 1956।</p>
<p><b>4. प्रमुख भारतीय भूगोलवेत्ता और उनके क्षेत्र:</b> एस.पी. चटर्जी, आर.एल. सिंह, मूनिस रज़ा, मोहम्मद शफ़ी, प्रकाश राव।</p>
<p><b>5. वर्तमान प्रवृत्तियाँ:</b> सुदूर संवेदन (ISRO), प्रादेशिक नियोजन, GIS।</p>
<p><b>निष्कर्ष:</b> भारतीय भूगोल वर्णन से नियोजन-उन्मुख और तकनीक-आधारित अध्ययन की ओर बढ़ा है।</p>`
    }
  }
  ],
  descriptive: [
    {
      q: { en: `Critically examine the contributions of Humboldt and Ritter to the development of modern geography.`, hi: `आधुनिक भूगोल के विकास में हम्बोल्ट और रिटर के योगदान का आलोचनात्मक परीक्षण कीजिए।` },
      outline: {
        en: `<ul><li>Intro: German classical period; both died 1859.</li><li>Humboldt: travels, Kosmos, systematic/inductive, isotherms, plant geography, unity of nature.</li><li>Ritter: Erdkunde, regional/comparative, teleology, earth as home of man, Berlin chair.</li><li>Comparison table (approach, method, philosophy).</li><li>Criticism: Humboldt's encyclopaedic breadth; Ritter's religious teleology.</li><li>Legacy: systematic vs regional traditions; foundation of modern geography.</li></ul>`,
        hi: `<ul><li>भूमिका: जर्मन शास्त्रीय काल; दोनों की मृत्यु 1859।</li><li>हम्बोल्ट: यात्राएँ, कॉसमॉस, क्रमबद्ध/आगमनात्मक, समताप रेखाएँ, वनस्पति भूगोल, प्रकृति की एकता।</li><li>रिटर: अर्डकुंडे, प्रादेशिक/तुलनात्मक, उद्देश्यवाद, पृथ्वी मनुष्य का घर, बर्लिन पीठ।</li><li>तुलना तालिका (उपागम, विधि, दर्शन)।</li><li>आलोचना: हम्बोल्ट की विश्वकोशीय व्यापकता; रिटर का धार्मिक उद्देश्यवाद।</li><li>विरासत: क्रमबद्ध बनाम प्रादेशिक परंपराएँ; आधुनिक भूगोल की नींव।</li></ul>`
      }
    },
    {
      q: { en: `"Man is a product of the earth's surface." Discuss this statement in the light of the determinism–possibilism debate, and explain neo-determinism.`, hi: `"मनुष्य पृथ्वी की सतह की उपज है।" नियतिवाद–संभववाद बहस के संदर्भ में इस कथन की विवेचना कीजिए और नव-नियतिवाद को समझाइए।` },
      outline: {
        en: `<ul><li>Intro: quote by Semple; man–environment relation is the core of geography.</li><li>Determinism: roots, Ratzel, Semple, Huntington; examples; criticism.</li><li>Possibilism: Vidal, Febvre, Brunhes; genre de vie; criticism.</li><li>Neo-determinism: Griffith Taylor's stop-and-go; probabilism (Spate).</li><li>Spectrum diagram.</li><li>Conclusion: interaction view; sustainability.</li></ul>`,
        hi: `<ul><li>भूमिका: सेम्पल का कथन; मानव–पर्यावरण संबंध भूगोल का केंद्र।</li><li>नियतिवाद: जड़ें, रैटज़ेल, सेम्पल, हंटिंगटन; उदाहरण; आलोचना।</li><li>संभववाद: विडाल, फ़ेब्रे, ब्रून्स; जीवन-शैली; आलोचना।</li><li>नव-नियतिवाद: ग्रिफ़िथ टेलर का रुको और जाओ; संभाव्यवाद (स्पेट)।</li><li>स्पेक्ट्रम चित्र।</li><li>निष्कर्ष: अंतःक्रिया दृष्टिकोण; सततता।</li></ul>`
      }
    },
    {
      q: { en: `What was the quantitative revolution in geography? Discuss its causes, main features and limitations.`, hi: `भूगोल में मात्रात्मक क्रांति क्या थी? इसके कारणों, मुख्य विशेषताओं और सीमाओं की विवेचना कीजिए।` },
      outline: {
        en: `<ul><li>Definition; period 1950s–60s; positivism.</li><li>Causes: Schaefer 1953 vs Hartshorne; post-war science; computers.</li><li>Features: models, statistics, hypothesis testing, nomothetic laws, systems approach.</li><li>Pioneers and centres; landmark books with years.</li><li>Limitations: economic man, value-free claim, ignored inequality → behavioural, humanistic, radical responses.</li><li>Conclusion: legacy in GIS and spatial analysis.</li></ul>`,
        hi: `<ul><li>परिभाषा; काल 1950–60 का दशक; प्रत्यक्षवाद।</li><li>कारण: शेफ़र 1953 बनाम हार्टशोर्न; युद्धोत्तर विज्ञान; कंप्यूटर।</li><li>विशेषताएँ: मॉडल, सांख्यिकी, परिकल्पना परीक्षण, नियमवादी नियम, तंत्र उपागम।</li><li>अग्रणी और केंद्र; वर्षों सहित प्रमुख पुस्तकें।</li><li>सीमाएँ: आर्थिक मानव, मूल्य-मुक्त होने का दावा, असमानता की उपेक्षा → व्यवहारवादी, मानववादी, आमूलवादी प्रतिक्रियाएँ।</li><li>निष्कर्ष: GIS और स्थानिक विश्लेषण में विरासत।</li></ul>`
      }
    },
    {
      q: { en: `Compare behavioural and humanistic approaches in human geography.`, hi: `मानव भूगोल में व्यवहारवादी और मानववादी उपागमों की तुलना कीजिए।` },
      outline: {
        en: `<ul><li>Intro: reactions to spatial science (1960s–70s).</li><li>Behavioural: perceived environment, satisficer, mental maps; Kirk, Wolpert, Lynch, Gould & White.</li><li>Humanistic: phenomenology, existentialism, idealism; Tuan, Relph, Buttimer.</li><li>Comparison table.</li><li>Kirk's perception model diagram.</li><li>Conclusion: both put people at the centre; differ in method.</li></ul>`,
        hi: `<ul><li>भूमिका: स्थानिक विज्ञान की प्रतिक्रियाएँ (1960–70 का दशक)।</li><li>व्यवहारवादी: अनुभूत पर्यावरण, संतोषकर्ता, मानसिक मानचित्र; किर्क, वोल्पर्ट, लिंच, गूल्ड और व्हाइट।</li><li>मानववादी: घटना-क्रिया विज्ञान, अस्तित्ववाद, आदर्शवाद; तुआन, रेल्फ़, बटिमर।</li><li>तुलना तालिका।</li><li>किर्क का प्रत्यक्षण मॉडल चित्र।</li><li>निष्कर्ष: दोनों मनुष्य को केंद्र में रखते हैं; विधि में भिन्न।</li></ul>`
      }
    },
    {
      q: { en: `Discuss the rise of radical and welfare approaches in geography with special reference to David Harvey.`, hi: `डेविड हार्वे के विशेष संदर्भ में भूगोल में आमूलवादी और कल्याण उपागमों के उदय की विवेचना कीजिए।` },
      outline: {
        en: `<ul><li>Context: late 1960s USA — civil rights, Vietnam, urban poverty.</li><li>Antipode (1969, Clark University); Bunge's Detroit expedition.</li><li>Harvey: Explanation (1969) → Social Justice and the City (1973) → Limits to Capital (1982); Marxist concepts.</li><li>Welfare geography: D.M. Smith (1977), "who gets what, where and how", social indicators.</li><li>Indian relevance: regional disparity, slums.</li><li>Criticism and conclusion.</li></ul>`,
        hi: `<ul><li>संदर्भ: 1960 के दशक के अंत का अमेरिका — नागरिक अधिकार, वियतनाम, नगरीय गरीबी।</li><li>एंटीपोड (1969, क्लार्क विश्वविद्यालय); बुंगे का डेट्रॉयट अभियान।</li><li>हार्वे: एक्सप्लेनेशन (1969) → सोशल जस्टिस एंड द सिटी (1973) → लिमिट्स टू कैपिटल (1982); मार्क्सवादी संकल्पनाएँ।</li><li>कल्याण भूगोल: डी.एम. स्मिथ (1977), "किसे क्या, कहाँ और कैसे", सामाजिक संकेतक।</li><li>भारतीय प्रासंगिकता: प्रादेशिक विषमता, झुग्गियाँ।</li><li>आलोचना और निष्कर्ष।</li></ul>`
      }
    }
  ]
});

/* ===== Unit VIII questions ===== */
(function () {
  var AR = [
    { en: `Both A and R are true, and R is the correct explanation of A`, hi: `A और R दोनों सही हैं, और R, A की सही व्याख्या है` },
    { en: `Both A and R are true, but R is NOT the correct explanation of A`, hi: `A और R दोनों सही हैं, परंतु R, A की सही व्याख्या नहीं है` },
    { en: `A is true, but R is false`, hi: `A सही है, परंतु R गलत है` },
    { en: `A is false, but R is true`, hi: `A गलत है, परंतु R सही है` }
  ];
  window.NETDATA.questions.push(
  {
    id: 'g8-q1', unit: 'g8', topic: 'g8-t1', kind: 'pyq',
    q: { en: `Who first used the term "Geographica" and also measured the circumference of the earth?`, hi: `"ज्योग्राफ़िका" शब्द का सबसे पहले प्रयोग किसने किया और पृथ्वी की परिधि भी मापी?` },
    options: [ { en: `Herodotus`, hi: `हेरोडोटस` }, { en: `Strabo`, hi: `स्ट्रैबो` }, { en: `Eratosthenes`, hi: `इरेटोस्थनीज़` }, { en: `Ptolemy`, hi: `टॉलेमी` } ],
    answer: 2,
    explain: { en: `Eratosthenes, librarian at Alexandria, coined "Geographica" and measured the earth using the sun's angle at Syene and Alexandria. Herodotus was a historian-traveller; Strabo wrote a descriptive Geographica later; Ptolemy is known for coordinates and the Almagest, and he actually used a smaller (wrong) earth size.`, hi: `अलेक्ज़ेंड्रिया के पुस्तकालयाध्यक्ष इरेटोस्थनीज़ ने "ज्योग्राफ़िका" शब्द गढ़ा और साइने–अलेक्ज़ेंड्रिया में सूर्य के कोण से पृथ्वी मापी। हेरोडोटस इतिहासकार-यात्री थे; स्ट्रैबो ने बाद में वर्णनात्मक ज्योग्राफ़िका लिखी; टॉलेमी निर्देशांक और अलमागेस्ट के लिए प्रसिद्ध हैं और उन्होंने पृथ्वी का छोटा (गलत) माप अपनाया।` }
  },
  {
    id: 'g8-q2', unit: 'g8', topic: 'g8-t1', kind: 'pyq',
    q: { en: `Match List-I (Scholar) with List-II (Work):<br>List-I: A. Strabo  B. Ptolemy  C. Al-Biruni  D. Ibn Khaldun<br>List-II: I. Muqaddimah  II. Almagest  III. Geographica (17 books)  IV. Kitab-ul-Hind`, hi: `सूची-I (विद्वान) को सूची-II (कृति) से सुमेलित कीजिए:<br>सूची-I: A. स्ट्रैबो  B. टॉलेमी  C. अल-बिरूनी  D. इब्न खल्दून<br>सूची-II: I. मुक़द्दिमा  II. अलमागेस्ट  III. ज्योग्राफ़िका (17 खंड)  IV. किताब-उल-हिंद` },
    options: [ 'A-III, B-II, C-IV, D-I', 'A-II, B-III, C-IV, D-I', 'A-III, B-II, C-I, D-IV', 'A-IV, B-II, C-III, D-I' ],
    answer: 0,
    explain: { en: `Strabo — Geographica in 17 books (descriptive); Ptolemy — Almagest (astronomy) and Guide to Geography; Al-Biruni — Kitab-ul-Hind (on India); Ibn Khaldun — Muqaddimah. Option 2 swaps Strabo and Ptolemy; option 3 swaps the two Arab works; option 4 gives Strabo the Arab book.`, hi: `स्ट्रैबो — 17 खंडों में ज्योग्राफ़िका (वर्णनात्मक); टॉलेमी — अलमागेस्ट (खगोल) और गाइड टू ज्योग्राफ़ी; अल-बिरूनी — किताब-उल-हिंद (भारत पर); इब्न खल्दून — मुक़द्दिमा। दूसरा विकल्प स्ट्रैबो और टॉलेमी को उलट देता है; तीसरा दोनों अरब कृतियों को उलटता है; चौथा स्ट्रैबो को अरब पुस्तक दे देता है।` }
  },
  {
    id: 'g8-q3', unit: 'g8', topic: 'g8-t1', kind: 'pyq',
    q: { en: `Arrange the following scholars in chronological order (earliest first):<br>A. Ptolemy  B. Herodotus  C. Strabo  D. Eratosthenes`, hi: `निम्नलिखित विद्वानों को कालक्रम में व्यवस्थित कीजिए (सबसे पहले वाला पहले):<br>A. टॉलेमी  B. हेरोडोटस  C. स्ट्रैबो  D. इरेटोस्थनीज़` },
    options: [ 'B, C, D, A', 'D, B, C, A', 'B, D, A, C', 'B, D, C, A' ],
    answer: 3,
    explain: { en: `Herodotus (5th c. BC) → Eratosthenes (3rd c. BC) → Strabo (around the turn of BC/AD) → Ptolemy (2nd c. AD). Remember: Strabo came before Ptolemy, and both came after the Greek Eratosthenes.`, hi: `हेरोडोटस (5वीं सदी ई.पू.) → इरेटोस्थनीज़ (तीसरी सदी ई.पू.) → स्ट्रैबो (ई.पू./ईसवी के संधिकाल में) → टॉलेमी (दूसरी सदी ई.)। याद रखें: स्ट्रैबो टॉलेमी से पहले थे, और दोनों यूनानी इरेटोस्थनीज़ के बाद।` }
  },
  {
    id: 'g8-q4', unit: 'g8', topic: 'g8-t1', kind: 'practice',
    q: { en: `Al-Idrisi prepared his famous world map and geography ("Book of Roger") for:`, hi: `अल-इदरीसी ने अपना प्रसिद्ध विश्व मानचित्र और भूगोल ("रोजर की पुस्तक") किसके लिए तैयार किया?` },
    options: [ { en: `Muhammad bin Tughlaq`, hi: `मुहम्मद बिन तुगलक` }, { en: `King Roger II of Sicily`, hi: `सिसिली के राजा रोजर द्वितीय` }, { en: `Caliph Harun al-Rashid`, hi: `खलीफ़ा हारून अल-रशीद` }, { en: `Mahmud of Ghazni`, hi: `महमूद गज़नवी` } ],
    answer: 1,
    explain: { en: `Al-Idrisi worked at the Norman court of Roger II in Sicily. Muhammad bin Tughlaq is linked with Ibn Battuta (who served in his court); Mahmud of Ghazni is linked with Al-Biruni, who came to India with him.`, hi: `अल-इदरीसी ने सिसिली में रोजर द्वितीय के नॉर्मन दरबार में कार्य किया। मुहम्मद बिन तुगलक का संबंध इब्न बतूता से है (जो उनके दरबार में रहे); महमूद गज़नवी का संबंध अल-बिरूनी से है, जो उसके साथ भारत आए।` }
  },
  {
    id: 'g8-q5', unit: 'g8', topic: 'g8-t2', kind: 'pyq',
    q: { en: `Match List-I (Book) with List-II (Author):<br>List-I: A. Kosmos  B. Die Erdkunde  C. Anthropogeographie  D. Geographia Generalis<br>List-II: I. Varenius  II. Ratzel  III. Ritter  IV. Humboldt`, hi: `सूची-I (पुस्तक) को सूची-II (लेखक) से सुमेलित कीजिए:<br>सूची-I: A. कॉसमॉस  B. डी अर्डकुंडे  C. एंथ्रोपोज्योग्राफ़ी  D. ज्योग्राफ़िया जनरलिस<br>सूची-II: I. वेरेनियस  II. रैटज़ेल  III. रिटर  IV. हम्बोल्ट` },
    options: [ 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-I, D-II', 'A-IV, B-II, C-III, D-I', 'A-IV, B-III, C-II, D-I' ],
    answer: 3,
    explain: { en: `Kosmos — Humboldt; Erdkunde — Ritter; Anthropogeographie — Ratzel; Geographia Generalis (1650) — Varenius. Trick "K-H, E-R". The first option swaps Humboldt and Ritter (the most common trap).`, hi: `कॉसमॉस — हम्बोल्ट; अर्डकुंडे — रिटर; एंथ्रोपोज्योग्राफ़ी — रैटज़ेल; ज्योग्राफ़िया जनरलिस (1650) — वेरेनियस। ट्रिक "K-H, E-R"। पहला विकल्प हम्बोल्ट और रिटर को उलट देता है (सबसे सामान्य जाल)।` }
  },
  {
    id: 'g8-q6', unit: 'g8', topic: 'g8-t9', kind: 'pyq',
    q: { en: `Which one of the following pairs is NOT correctly matched?`, hi: `निम्नलिखित में से कौन-सा युग्म सही सुमेलित नहीं है?` },
    options: [ { en: `Theoretical Geography — Peter Haggett`, hi: `थ्योरेटिकल ज्योग्राफ़ी — पीटर हैगेट` }, { en: `Explanation in Geography — David Harvey`, hi: `एक्सप्लेनेशन इन ज्योग्राफ़ी — डेविड हार्वे` }, { en: `Topophilia — Yi-Fu Tuan`, hi: `टोपोफ़िलिया — यी-फ़ू तुआन` }, { en: `The Nature of Geography — Richard Hartshorne`, hi: `द नेचर ऑफ़ ज्योग्राफ़ी — रिचर्ड हार्टशोर्न` } ],
    answer: 0,
    explain: { en: `Theoretical Geography (1962) was written by William Bunge. Haggett wrote Locational Analysis in Human Geography (1965). The other three pairs are correct.`, hi: `थ्योरेटिकल ज्योग्राफ़ी (1962) विलियम बुंगे ने लिखी। हैगेट ने लोकेशनल एनालिसिस इन ह्यूमन ज्योग्राफ़ी (1965) लिखी। बाकी तीनों युग्म सही हैं।` }
  },
  {
    id: 'g8-q7', unit: 'g8', topic: 'g8-t2', kind: 'pyq',
    q: { en: `Assertion (A): Carl Ritter's Die Erdkunde follows a systematic approach.<br>Reason (R): Ritter held the chair of geography at Berlin University.`, hi: `अभिकथन (A): कार्ल रिटर की डी अर्डकुंडे क्रमबद्ध उपागम का अनुसरण करती है।<br>कारण (R): रिटर बर्लिन विश्वविद्यालय में भूगोल की पीठ पर थे।` },
    options: AR,
    answer: 3,
    explain: { en: `A is false: Ritter's approach was regional and comparative; the systematic approach is linked with Humboldt. R is true: Ritter got the Berlin chair in 1820.`, hi: `A गलत है: रिटर का उपागम प्रादेशिक और तुलनात्मक था; क्रमबद्ध उपागम हम्बोल्ट से जुड़ा है। R सही है: रिटर को 1820 में बर्लिन पीठ मिली।` }
  },
  {
    id: 'g8-q8', unit: 'g8', topic: 'g8-t2', kind: 'practice',
    q: { en: `Immanuel Kant classified geography as a:`, hi: `इमैनुएल कांट ने भूगोल को किस प्रकार का विज्ञान माना?` },
    options: [ { en: `Chronological science`, hi: `कालानुक्रमिक विज्ञान` }, { en: `Chorological science`, hi: `क्षेत्रवर्णनी (कोरोलॉजिकल) विज्ञान` }, { en: `Nomothetic science`, hi: `नियमवादी विज्ञान` }, { en: `Teleological science`, hi: `उद्देश्यवादी विज्ञान` } ],
    answer: 1,
    explain: { en: `Kant said history studies phenomena in time (chronological) and geography studies them in space (chorological). Hettner and Hartshorne later built on this. "Nomothetic" is the law-seeking label of the quantitative school; "teleological" describes Ritter's religious view.`, hi: `कांट ने कहा कि इतिहास घटनाओं का समय में (कालानुक्रमिक) और भूगोल स्थान में (क्षेत्रवर्णनी) अध्ययन करता है। बाद में हेटनर और हार्टशोर्न ने इसी पर आधार बनाया। "नियमवादी" मात्रात्मक संप्रदाय का लेबल है; "उद्देश्यवादी" रिटर के धार्मिक दृष्टिकोण का।` }
  },
  {
    id: 'g8-q9', unit: 'g8', topic: 'g8-t2', kind: 'practice',
    q: { en: `The term "Silk Road" was coined by:`, hi: `"सिल्क रोड (रेशम मार्ग)" शब्द किसने गढ़ा?` },
    options: [ { en: `Alfred Hettner`, hi: `अल्फ़्रेड हेटनर` }, { en: `Friedrich Ratzel`, hi: `फ़्रेडरिक रैटज़ेल` }, { en: `Ferdinand von Richthofen`, hi: `फ़र्डिनेंड वॉन रिचथोफ़ेन` }, { en: `Carl Ritter`, hi: `कार्ल रिटर` } ],
    answer: 2,
    explain: { en: `Richthofen, who studied China in detail, coined "Seidenstrasse" (Silk Road). Hettner is known for chorology and Geographische Zeitschrift; Ratzel for Lebensraum; Ritter for Erdkunde.`, hi: `चीन का विस्तृत अध्ययन करने वाले रिचथोफ़ेन ने "ज़ाइडेनश्ट्रासे" (सिल्क रोड) शब्द गढ़ा। हेटनर क्षेत्रवर्णन और ज्योग्राफ़िशे ज़ाइटश्रिफ़्ट के लिए, रैटज़ेल लेबेन्सराउम के लिए, रिटर अर्डकुंडे के लिए प्रसिद्ध हैं।` }
  },
  {
    id: 'g8-q10', unit: 'g8', topic: 'g8-t3', kind: 'pyq',
    q: { en: `The concept of "genre de vie" (way of life) is associated with:`, hi: `"जीवन-शैली (Genre de vie)" की संकल्पना किससे संबंधित है?` },
    options: [ { en: `Jean Brunhes`, hi: `ज्याँ ब्रून्स` }, { en: `Friedrich Ratzel`, hi: `फ़्रेडरिक रैटज़ेल` }, { en: `Albert Demangeon`, hi: `अल्बर्ट डिमांजियाँ` }, { en: `Vidal de la Blache`, hi: `विडाल डी ला ब्लाश` } ],
    answer: 3,
    explain: { en: `Genre de vie is the key concept of Vidal de la Blache, founder of the French school. Brunhes (his student) gave the essential facts of human geography; Demangeon did regional and rural settlement studies; Ratzel was a German determinist.`, hi: `जीवन-शैली फ्रांसीसी संप्रदाय के संस्थापक विडाल डी ला ब्लाश की मुख्य संकल्पना है। ब्रून्स (उनके शिष्य) ने मानव भूगोल के आवश्यक तथ्य दिए; डिमांजियाँ ने प्रादेशिक और ग्रामीण बस्ती अध्ययन किए; रैटज़ेल जर्मन नियतिवादी थे।` }
  },
  {
    id: 'g8-q11', unit: 'g8', topic: 'g8-t3', kind: 'practice',
    q: { en: `The word "possibilism" was coined by:`, hi: `"संभववाद" शब्द किसने गढ़ा?` },
    options: [ { en: `Vidal de la Blache`, hi: `विडाल डी ला ब्लाश` }, { en: `Lucien Febvre`, hi: `लूसिएं फ़ेब्रे` }, { en: `Jean Brunhes`, hi: `ज्याँ ब्रून्स` }, { en: `Isaiah Bowman`, hi: `इसायाह बोमन` } ],
    answer: 1,
    explain: { en: `Vidal founded the idea, but the historian Lucien Febvre gave it the name "possibilism" in A Geographical Introduction to History. A favourite trap — students pick Vidal.`, hi: `विचार विडाल ने दिया, पर इतिहासकार लूसिएं फ़ेब्रे ने ए ज्योग्राफ़िकल इंट्रोडक्शन टू हिस्ट्री में इसे "संभववाद" नाम दिया। यह प्रिय जाल है — छात्र विडाल चुन लेते हैं।` }
  },
  {
    id: 'g8-q12', unit: 'g8', topic: 'g8-t3', kind: 'pyq',
    q: { en: `Which one of the following is NOT one of Jean Brunhes' three groups of essential facts of human geography?`, hi: `निम्नलिखित में से कौन-सा ज्याँ ब्रून्स के मानव भूगोल के आवश्यक तथ्यों के तीन समूहों में से नहीं है?` },
    options: [ { en: `Unproductive occupation of the soil`, hi: `मिट्टी का अनुत्पादक उपयोग` }, { en: `Conquest of plant and animal life`, hi: `पौधों और पशुओं पर विजय` }, { en: `Destructive (robber) economy`, hi: `विनाशकारी (लुटेरी) अर्थव्यवस्था` }, { en: `Circulation and exchange of goods`, hi: `वस्तुओं का संचलन और विनिमय` } ],
    answer: 3,
    explain: { en: `Brunhes' three groups: (1) unproductive occupation of soil — houses, roads; (2) conquest of plant and animal life — fields, domestic animals; (3) destructive economy — mining, deforestation. Circulation of goods is not one of the groups.`, hi: `ब्रून्स के तीन समूह: (1) मिट्टी का अनुत्पादक उपयोग — मकान, सड़कें; (2) पौधों और पशुओं पर विजय — खेत, पालतू पशु; (3) विनाशकारी अर्थव्यवस्था — खनन, वन-कटाई। वस्तुओं का संचलन इन समूहों में नहीं है।` }
  },
  {
    id: 'g8-q13', unit: 'g8', topic: 'g8-t4', kind: 'pyq',
    q: { en: `Match List-I (Geographer) with List-II (Work):<br>List-I: A. Ellen Semple  B. Ellsworth Huntington  C. Carl Sauer  D. Richard Hartshorne<br>List-II: I. The Nature of Geography  II. The Morphology of Landscape  III. Civilization and Climate  IV. Influences of Geographic Environment`, hi: `सूची-I (भूगोलवेत्ता) को सूची-II (कृति) से सुमेलित कीजिए:<br>सूची-I: A. एलेन सेम्पल  B. एल्सवर्थ हंटिंगटन  C. कार्ल सॉअर  D. रिचर्ड हार्टशोर्न<br>सूची-II: I. द नेचर ऑफ़ ज्योग्राफ़ी  II. द मॉर्फ़ोलॉजी ऑफ़ लैंडस्केप  III. सिविलाइज़ेशन एंड क्लाइमेट  IV. इन्फ़्लुएंसेज़ ऑफ़ ज्योग्राफ़िक एनवायरनमेंट` },
    options: [ 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-I, D-II', 'A-IV, B-III, C-II, D-I', 'A-II, B-III, C-IV, D-I' ],
    answer: 2,
    explain: { en: `Semple — Influences of Geographic Environment (1911); Huntington — Civilization and Climate (1915); Sauer — Morphology of Landscape (1925); Hartshorne — The Nature of Geography (1939). Option 1 swaps the two determinists; option 2 swaps Sauer and Hartshorne.`, hi: `सेम्पल — इन्फ़्लुएंसेज़ ऑफ़ ज्योग्राफ़िक एनवायरनमेंट (1911); हंटिंगटन — सिविलाइज़ेशन एंड क्लाइमेट (1915); सॉअर — मॉर्फ़ोलॉजी ऑफ़ लैंडस्केप (1925); हार्टशोर्न — द नेचर ऑफ़ ज्योग्राफ़ी (1939)। पहला विकल्प दोनों नियतिवादियों को उलटता है; दूसरा सॉअर और हार्टशोर्न को।` }
  },
  {
    id: 'g8-q14', unit: 'g8', topic: 'g8-t4', kind: 'practice',
    q: { en: `"The Geographical Pivot of History" (1904), which gave the Heartland idea, was presented by:`, hi: `हृदय-स्थल का विचार देने वाला लेख "द ज्योग्राफ़िकल पिवट ऑफ़ हिस्ट्री" (1904) किसने प्रस्तुत किया?` },
    options: [ { en: `Halford Mackinder`, hi: `हैलफ़र्ड मैकिंडर` }, { en: `A.J. Herbertson`, hi: `ए.जे. हर्बर्टसन` }, { en: `Friedrich Ratzel`, hi: `फ़्रेडरिक रैटज़ेल` }, { en: `Isaiah Bowman`, hi: `इसायाह बोमन` } ],
    answer: 0,
    explain: { en: `Mackinder read this paper at the Royal Geographical Society in 1904. Herbertson gave natural regions (1905); Ratzel gave the organic state and Lebensraum; Bowman wrote The New World.`, hi: `मैकिंडर ने यह लेख 1904 में रॉयल ज्योग्राफ़िकल सोसाइटी में पढ़ा। हर्बर्टसन ने प्राकृतिक प्रदेश (1905) दिए; रैटज़ेल ने जैविक राज्य और लेबेन्सराउम; बोमन ने द न्यू वर्ल्ड लिखी।` }
  },
  {
    id: 'g8-q15', unit: 'g8', topic: 'g8-t4', kind: 'pyq',
    q: { en: `Arrange the following in chronological order:<br>A. Influences of Geographic Environment (Semple)<br>B. The Nature of Geography (Hartshorne)<br>C. The Geographical Cycle (Davis)<br>D. The Geographical Pivot of History (Mackinder)`, hi: `निम्नलिखित को कालक्रम में व्यवस्थित कीजिए:<br>A. इन्फ़्लुएंसेज़ ऑफ़ ज्योग्राफ़िक एनवायरनमेंट (सेम्पल)<br>B. द नेचर ऑफ़ ज्योग्राफ़ी (हार्टशोर्न)<br>C. द ज्योग्राफ़िकल साइकिल (डेविस)<br>D. द ज्योग्राफ़िकल पिवट ऑफ़ हिस्ट्री (मैकिंडर)` },
    options: [ 'D, C, A, B', 'C, D, A, B', 'C, A, D, B', 'A, C, D, B' ],
    answer: 1,
    explain: { en: `Davis 1899 → Mackinder 1904 → Semple 1911 → Hartshorne 1939. Hartshorne is clearly the latest; the confusion is usually between Davis (1899) and Mackinder (1904).`, hi: `डेविस 1899 → मैकिंडर 1904 → सेम्पल 1911 → हार्टशोर्न 1939। हार्टशोर्न स्पष्ट रूप से सबसे बाद में हैं; भ्रम प्रायः डेविस (1899) और मैकिंडर (1904) के बीच होता है।` }
  },
  {
    id: 'g8-q16', unit: 'g8', topic: 'g8-t4', kind: 'practice',
    q: { en: `"Culture is the agent, the natural area is the medium, the cultural landscape the result." This statement belongs to:`, hi: `"संस्कृति कारक है, प्राकृतिक क्षेत्र माध्यम है, सांस्कृतिक भूदृश्य परिणाम है।" यह कथन किसका है?` },
    options: [ { en: `Richard Hartshorne`, hi: `रिचर्ड हार्टशोर्न` }, { en: `Vidal de la Blache`, hi: `विडाल डी ला ब्लाश` }, { en: `Carl Sauer`, hi: `कार्ल सॉअर` }, { en: `Ellen Semple`, hi: `एलेन सेम्पल` } ],
    answer: 2,
    explain: { en: `Carl Sauer wrote this in The Morphology of Landscape (1925), founding the Berkeley school of cultural geography. Semple's quote is "Man is a product of the earth's surface"; Hartshorne spoke of areal differentiation.`, hi: `कार्ल सॉअर ने यह द मॉर्फ़ोलॉजी ऑफ़ लैंडस्केप (1925) में लिखा और सांस्कृतिक भूगोल के बर्कले संप्रदाय की नींव रखी। सेम्पल का कथन है "मनुष्य पृथ्वी की सतह की उपज है"; हार्टशोर्न ने क्षेत्रीय विभेदन की बात की।` }
  },
  {
    id: 'g8-q17', unit: 'g8', topic: 'g8-t5', kind: 'pyq',
    q: { en: `"Stop-and-go determinism" (neo-determinism) was propounded by:`, hi: `"रुको और जाओ नियतिवाद" (नव-नियतिवाद) किसने प्रतिपादित किया?` },
    options: [ { en: `O.H.K. Spate`, hi: `ओ.एच.के. स्पेट` }, { en: `Ellsworth Huntington`, hi: `एल्सवर्थ हंटिंगटन` }, { en: `Lucien Febvre`, hi: `लूसिएं फ़ेब्रे` }, { en: `Griffith Taylor`, hi: `ग्रिफ़िथ टेलर` } ],
    answer: 3,
    explain: { en: `Griffith Taylor compared man to a traffic controller who can change the speed but not the direction of development. Spate gave probabilism; Huntington was a climatic determinist; Febvre named possibilism.`, hi: `ग्रिफ़िथ टेलर ने मनुष्य की तुलना ट्रैफ़िक नियंत्रक से की जो विकास की गति बदल सकता है पर दिशा नहीं। स्पेट ने संभाव्यवाद दिया; हंटिंगटन जलवायु नियतिवादी थे; फ़ेब्रे ने संभववाद को नाम दिया।` }
  },
  {
    id: 'g8-q18', unit: 'g8', topic: 'g8-t5', kind: 'pyq',
    q: { en: `Which one of the following is NOT an environmental determinist?`, hi: `निम्नलिखित में से कौन पर्यावरणीय नियतिवादी नहीं है?` },
    options: [ { en: `Friedrich Ratzel`, hi: `फ़्रेडरिक रैटज़ेल` }, { en: `Vidal de la Blache`, hi: `विडाल डी ला ब्लाश` }, { en: `Ellen Churchill Semple`, hi: `एलेन चर्चिल सेम्पल` }, { en: `Ellsworth Huntington`, hi: `एल्सवर्थ हंटिंगटन` } ],
    answer: 1,
    explain: { en: `Vidal de la Blache founded possibilism, the opposite view. Ratzel, his pupil Semple, and Huntington (climatic determinism) are the classic determinists.`, hi: `विडाल डी ला ब्लाश ने संभववाद की स्थापना की, जो विपरीत दृष्टिकोण है। रैटज़ेल, उनकी शिष्या सेम्पल और हंटिंगटन (जलवायु नियतिवाद) प्रमुख नियतिवादी हैं।` }
  },
  {
    id: 'g8-q19', unit: 'g8', topic: 'g8-t5', kind: 'pyq',
    q: { en: `Assertion (A): Neo-determinism is also called "stop-and-go determinism".<br>Reason (R): According to Griffith Taylor, man can speed up, slow down or stop the pace of development but cannot change the direction set by nature.`, hi: `अभिकथन (A): नव-नियतिवाद को "रुको और जाओ नियतिवाद" भी कहते हैं।<br>कारण (R): ग्रिफ़िथ टेलर के अनुसार मनुष्य विकास की गति तेज़, धीमी या रोक सकता है, पर प्रकृति द्वारा तय दिशा नहीं बदल सकता।` },
    options: AR,
    answer: 0,
    explain: { en: `Both are true, and R explains the name: like a traffic signal, man controls stop/go (pace) but the road (direction) is set by nature.`, hi: `दोनों सही हैं, और R नाम की व्याख्या करता है: ट्रैफ़िक सिग्नल की तरह मनुष्य रुकना/चलना (गति) नियंत्रित करता है, पर रास्ता (दिशा) प्रकृति तय करती है।` }
  },
  {
    id: 'g8-q20', unit: 'g8', topic: 'g8-t5', kind: 'pyq',
    q: { en: `Assertion (A): The concept of probabilism was put forward by O.H.K. Spate.<br>Reason (R): Probabilism holds that the physical environment completely determines human actions.`, hi: `अभिकथन (A): संभाव्यवाद की संकल्पना ओ.एच.के. स्पेट ने दी।<br>कारण (R): संभाव्यवाद मानता है कि भौतिक पर्यावरण मानव क्रियाओं को पूरी तरह निर्धारित करता है।` },
    options: AR,
    answer: 2,
    explain: { en: `A is true. R is false: "complete control" is determinism. Probabilism says the environment only makes some responses more probable than others.`, hi: `A सही है। R गलत है: "पूर्ण नियंत्रण" नियतिवाद है। संभाव्यवाद कहता है कि पर्यावरण केवल कुछ प्रतिक्रियाओं को दूसरों से अधिक संभावित बनाता है।` }
  },
  {
    id: 'g8-q21', unit: 'g8', topic: 'g8-t6', kind: 'pyq',
    q: { en: `"Exceptionalism in Geography: A Methodological Examination" (1953), which triggered the quantitative revolution, was written by:`, hi: `मात्रात्मक क्रांति को प्रारंभ करने वाला लेख "एक्सेप्शनलिज़्म इन ज्योग्राफ़ी: ए मेथडोलॉजिकल एग्ज़ामिनेशन" (1953) किसने लिखा?` },
    options: [ { en: `Richard Hartshorne`, hi: `रिचर्ड हार्टशोर्न` }, { en: `Fred K. Schaefer`, hi: `फ़्रेड के. शेफ़र` }, { en: `Ian Burton`, hi: `इयान बर्टन` }, { en: `William Bunge`, hi: `विलियम बुंगे` } ],
    answer: 1,
    explain: { en: `Schaefer's paper in the Annals of the AAG attacked Hartshorne's "exceptionalist" (idiographic) view. Hartshorne was the target, not the author. Burton wrote "The Quantitative Revolution and Theoretical Geography" (1963); Bunge wrote Theoretical Geography (1962).`, hi: `एनाल्स ऑफ़ द AAG में छपे शेफ़र के लेख ने हार्टशोर्न के "अपवादवादी" (विशिष्टतावादी) दृष्टिकोण पर प्रहार किया। हार्टशोर्न लक्ष्य थे, लेखक नहीं। बर्टन ने "द क्वांटिटेटिव रिवोल्यूशन एंड थ्योरेटिकल ज्योग्राफ़ी" (1963) लिखा; बुंगे ने थ्योरेटिकल ज्योग्राफ़ी (1962)।` }
  },
  {
    id: 'g8-q22', unit: 'g8', topic: 'g8-t6', kind: 'pyq',
    q: { en: `Arrange the following books in chronological order:<br>A. Models in Geography<br>B. Explanation in Geography<br>C. Theoretical Geography<br>D. Locational Analysis in Human Geography`, hi: `निम्नलिखित पुस्तकों को कालक्रम में व्यवस्थित कीजिए:<br>A. मॉडल्स इन ज्योग्राफ़ी<br>B. एक्सप्लेनेशन इन ज्योग्राफ़ी<br>C. थ्योरेटिकल ज्योग्राफ़ी<br>D. लोकेशनल एनालिसिस इन ह्यूमन ज्योग्राफ़ी` },
    options: [ 'D, C, A, B', 'C, A, D, B', 'C, D, A, B', 'C, D, B, A' ],
    answer: 2,
    explain: { en: `Theoretical Geography (Bunge, 1962) → Locational Analysis (Haggett, 1965) → Models in Geography (Chorley & Haggett, 1967) → Explanation in Geography (Harvey, 1969).`, hi: `थ्योरेटिकल ज्योग्राफ़ी (बुंगे, 1962) → लोकेशनल एनालिसिस (हैगेट, 1965) → मॉडल्स इन ज्योग्राफ़ी (चोर्ले और हैगेट, 1967) → एक्सप्लेनेशन इन ज्योग्राफ़ी (हार्वे, 1969)।` }
  },
  {
    id: 'g8-q23', unit: 'g8', topic: 'g8-t6', kind: 'practice',
    q: { en: `The philosophical basis of the quantitative revolution in geography was:`, hi: `भूगोल में मात्रात्मक क्रांति का दार्शनिक आधार क्या था?` },
    options: [ { en: `Positivism`, hi: `प्रत्यक्षवाद (Positivism)` }, { en: `Phenomenology`, hi: `घटना-क्रिया विज्ञान (Phenomenology)` }, { en: `Marxism`, hi: `मार्क्सवाद` }, { en: `Existentialism`, hi: `अस्तित्ववाद` } ],
    answer: 0,
    explain: { en: `Positivism (Auguste Comte) — only observable, measurable facts and general laws. Phenomenology and existentialism are bases of humanistic geography; Marxism is the base of radical geography.`, hi: `प्रत्यक्षवाद (ऑगस्ट कॉम्ट) — केवल देखे और मापे जा सकने वाले तथ्य और सामान्य नियम। घटना-क्रिया विज्ञान और अस्तित्ववाद मानववादी भूगोल के आधार हैं; मार्क्सवाद आमूलवादी भूगोल का आधार है।` }
  },
  {
    id: 'g8-q24', unit: 'g8', topic: 'g8-t6', kind: 'pyq',
    q: { en: `Assertion (A): Hartshorne regarded geography as an idiographic science concerned with areal differentiation.<br>Reason (R): Fred Schaefer's paper "Exceptionalism in Geography" was published in 1953.`, hi: `अभिकथन (A): हार्टशोर्न ने भूगोल को क्षेत्रीय विभेदन से संबंधित विशिष्टतावादी विज्ञान माना।<br>कारण (R): फ़्रेड शेफ़र का लेख "एक्सेप्शनलिज़्म इन ज्योग्राफ़ी" 1953 में प्रकाशित हुआ।` },
    options: AR,
    answer: 1,
    explain: { en: `Both statements are true facts, but R (a later criticism by Schaefer) does not explain why Hartshorne held his view. Hartshorne's view came from Kant and Hettner's chorological idea.`, hi: `दोनों कथन सही तथ्य हैं, पर R (शेफ़र की बाद की आलोचना) यह नहीं बताता कि हार्टशोर्न ने यह दृष्टिकोण क्यों अपनाया। हार्टशोर्न का दृष्टिकोण कांट और हेटनर के क्षेत्रवर्णनी विचार से आया।` }
  },
  {
    id: 'g8-q25', unit: 'g8', topic: 'g8-t7', kind: 'practice',
    q: { en: `The book "Topophilia" (love of place) was written by:`, hi: `"टोपोफ़िलिया" (स्थान से प्रेम) पुस्तक किसने लिखी?` },
    options: [ { en: `Edward Relph`, hi: `एडवर्ड रेल्फ़` }, { en: `Anne Buttimer`, hi: `ऐन बटिमर` }, { en: `David Ley`, hi: `डेविड ले` }, { en: `Yi-Fu Tuan`, hi: `यी-फ़ू तुआन` } ],
    answer: 3,
    explain: { en: `Yi-Fu Tuan wrote Topophilia (1974) and Space and Place (1977). Relph wrote Place and Placelessness; Buttimer worked on lifeworld; Ley co-edited Humanistic Geography — all humanists, but not the authors of Topophilia.`, hi: `यी-फ़ू तुआन ने टोपोफ़िलिया (1974) और स्पेस एंड प्लेस (1977) लिखीं। रेल्फ़ ने प्लेस एंड प्लेसलेसनेस लिखी; बटिमर ने जीवन-जगत पर कार्य किया; ले ने ह्यूमनिस्टिक ज्योग्राफ़ी का सह-संपादन किया — सभी मानववादी हैं, पर टोपोफ़िलिया के लेखक नहीं।` }
  },
  {
    id: 'g8-q26', unit: 'g8', topic: 'g8-t7', kind: 'pyq',
    q: { en: `Match List-I (Thinker) with List-II (Concept / Work):<br>List-I: A. Kevin Lynch  B. Gould & White  C. Edward Relph  D. Herbert Simon<br>List-II: I. Satisficer  II. Place and Placelessness  III. Mental Maps  IV. The Image of the City`, hi: `सूची-I (विचारक) को सूची-II (संकल्पना / कृति) से सुमेलित कीजिए:<br>सूची-I: A. केविन लिंच  B. गूल्ड और व्हाइट  C. एडवर्ड रेल्फ़  D. हर्बर्ट साइमन<br>सूची-II: I. संतोषकर्ता (Satisficer)  II. प्लेस एंड प्लेसलेसनेस  III. मेंटल मैप्स  IV. द इमेज ऑफ़ द सिटी` },
    options: [ 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-II, D-I', 'A-IV, B-II, C-III, D-I', 'A-I, B-III, C-II, D-IV' ],
    answer: 1,
    explain: { en: `Lynch — The Image of the City (1960); Gould & White — Mental Maps (1974); Relph — Place and Placelessness (1976); Simon — satisficer / bounded rationality. Option 1 swaps Lynch and Gould & White, both of whom worked on mental images.`, hi: `लिंच — द इमेज ऑफ़ द सिटी (1960); गूल्ड और व्हाइट — मेंटल मैप्स (1974); रेल्फ़ — प्लेस एंड प्लेसलेसनेस (1976); साइमन — संतोषकर्ता / सीमित तार्किकता। पहला विकल्प लिंच और गूल्ड-व्हाइट को उलटता है, क्योंकि दोनों ने मानसिक छवियों पर काम किया।` }
  },
  {
    id: 'g8-q27', unit: 'g8', topic: 'g8-t7', kind: 'pyq',
    q: { en: `Which one of the following philosophies is NOT a basis of humanistic geography?`, hi: `निम्नलिखित में से कौन-सा दर्शन मानववादी भूगोल का आधार नहीं है?` },
    options: [ { en: `Phenomenology`, hi: `घटना-क्रिया विज्ञान` }, { en: `Existentialism`, hi: `अस्तित्ववाद` }, { en: `Positivism`, hi: `प्रत्यक्षवाद` }, { en: `Idealism`, hi: `आदर्शवाद` } ],
    answer: 2,
    explain: { en: `Humanistic geography arose AGAINST positivism. Its bases are phenomenology (Husserl), existentialism and idealism (Guelke). Positivism is the base of the quantitative revolution.`, hi: `मानववादी भूगोल प्रत्यक्षवाद के विरोध में उभरा। इसके आधार घटना-क्रिया विज्ञान (हुसर्ल), अस्तित्ववाद और आदर्शवाद (गुएल्के) हैं। प्रत्यक्षवाद मात्रात्मक क्रांति का आधार है।` }
  },
  {
    id: 'g8-q28', unit: 'g8', topic: 'g8-t8', kind: 'practice',
    q: { en: `"Antipode", the journal of radical geography, was started in 1969 at:`, hi: `आमूलवादी भूगोल की पत्रिका "एंटीपोड" 1969 में कहाँ शुरू हुई?` },
    options: [ { en: `University of California, Berkeley`, hi: `कैलिफ़ोर्निया विश्वविद्यालय, बर्कले` }, { en: `University of Chicago`, hi: `शिकागो विश्वविद्यालय` }, { en: `University of Cambridge`, hi: `कैम्ब्रिज विश्वविद्यालय` }, { en: `Clark University`, hi: `क्लार्क विश्वविद्यालय` } ],
    answer: 3,
    explain: { en: `Antipode began at Clark University (Worcester, USA) in 1969. Berkeley is linked with Sauer's cultural geography; Chicago with urban ecology; Cambridge with Chorley and Haggett's quantitative work.`, hi: `एंटीपोड 1969 में क्लार्क विश्वविद्यालय (वूस्टर, अमेरिका) में शुरू हुई। बर्कले सॉअर के सांस्कृतिक भूगोल से जुड़ा है; शिकागो नगरीय पारिस्थितिकी से; कैम्ब्रिज चोर्ले और हैगेट के मात्रात्मक कार्य से।` }
  },
  {
    id: 'g8-q29', unit: 'g8', topic: 'g8-t8', kind: 'pyq',
    q: { en: `Match List-I (Book) with List-II (Author):<br>List-I: A. Social Justice and the City  B. Postmodern Geographies  C. Human Geography: A Welfare Approach  D. Feminism and Geography<br>List-II: I. David Harvey  II. Gillian Rose  III. D.M. Smith  IV. Edward Soja`, hi: `सूची-I (पुस्तक) को सूची-II (लेखक) से सुमेलित कीजिए:<br>सूची-I: A. सोशल जस्टिस एंड द सिटी  B. पोस्टमॉडर्न ज्योग्राफ़ीज़  C. ह्यूमन ज्योग्राफ़ी: ए वेलफ़ेयर एप्रोच  D. फ़ेमिनिज़्म एंड ज्योग्राफ़ी<br>सूची-II: I. डेविड हार्वे  II. गिलियन रोज़  III. डी.एम. स्मिथ  IV. एडवर्ड सोजा` },
    options: [ 'A-I, B-IV, C-III, D-II', 'A-I, B-III, C-IV, D-II', 'A-IV, B-I, C-III, D-II', 'A-I, B-IV, C-II, D-III' ],
    answer: 0,
    explain: { en: `Harvey — Social Justice and the City (1973); Soja — Postmodern Geographies (1989); D.M. Smith — Welfare Approach (1977); Gillian Rose — Feminism and Geography (1993). Note Harvey also wrote The Condition of Postmodernity, but Postmodern Geographies is Soja's.`, hi: `हार्वे — सोशल जस्टिस एंड द सिटी (1973); सोजा — पोस्टमॉडर्न ज्योग्राफ़ीज़ (1989); डी.एम. स्मिथ — वेलफ़ेयर एप्रोच (1977); गिलियन रोज़ — फ़ेमिनिज़्म एंड ज्योग्राफ़ी (1993)। ध्यान दें, हार्वे ने द कंडीशन ऑफ़ पोस्टमॉडर्निटी लिखी, पर पोस्टमॉडर्न ज्योग्राफ़ीज़ सोजा की है।` }
  },
  {
    id: 'g8-q30', unit: 'g8', topic: 'g8-t9', kind: 'practice',
    q: { en: `The National Atlas Organisation (now NATMO) was founded in 1956 under the leadership of:`, hi: `राष्ट्रीय एटलस संगठन (अब NATMO) की स्थापना 1956 में किसके नेतृत्व में हुई?` },
    options: [ { en: `S.P. Chatterjee`, hi: `एस.पी. चटर्जी` }, { en: `R.L. Singh`, hi: `आर.एल. सिंह` }, { en: `Moonis Raza`, hi: `मूनिस रज़ा` }, { en: `Mohammad Shafi`, hi: `मोहम्मद शफ़ी` } ],
    answer: 0,
    explain: { en: `S.P. Chatterjee founded the National Atlas Organisation, Kolkata. R.L. Singh is linked with BHU and India: A Regional Geography; Moonis Raza with CSRD, JNU; Mohammad Shafi with agricultural geography at Aligarh.`, hi: `एस.पी. चटर्जी ने कोलकाता में राष्ट्रीय एटलस संगठन की स्थापना की। आर.एल. सिंह BHU और इंडिया: ए रीजनल ज्योग्राफ़ी से; मूनिस रज़ा CSRD, JNU से; मोहम्मद शफ़ी अलीगढ़ में कृषि भूगोल से जुड़े हैं।` }
  }
  );
})();
