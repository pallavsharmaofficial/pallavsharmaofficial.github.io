window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p10',
  paper: 1,
  code: 'Unit X',
  title: { en: 'Higher Education System', hi: 'उच्च शिक्षा प्रणाली' },
  tier: 2,
  weight: { en: '~5 questions', hi: '~5 प्रश्न' },
  hours: 2.5,
  overview: {
    en: 'This unit covers ancient centres of learning, the growth of higher education after independence (commissions and policies), NEP 2020, types of learning (oriental, conventional, non-conventional), professional, technical and skill education, value education, and the governance of higher education (constitutional provisions and regulators). Questions are mostly factual — years, chairpersons, articles and NEP numbers.',
    hi: 'इस इकाई में प्राचीन शिक्षा केंद्र, स्वतंत्रता के बाद उच्च शिक्षा का विकास (आयोग और नीतियाँ), NEP 2020, अधिगम के प्रकार (प्राच्य, पारंपरिक, गैर-पारंपरिक), व्यावसायिक, तकनीकी और कौशल शिक्षा, मूल्य शिक्षा, और उच्च शिक्षा का शासन (संवैधानिक प्रावधान और नियामक) आते हैं। प्रश्न प्रायः तथ्यात्मक होते हैं — वर्ष, अध्यक्ष, अनुच्छेद और NEP के अंक।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'National Education Policy 2020 — Ministry of Education, Government of India', 'Report of the University Education Commission (1948–49)', 'Report of the Education Commission 1964–66 — Education and National Development', 'National Policy on Education 1986 (modified 1992) and Programme of Action 1992', 'Constitution of India — Articles 21A, 29, 30, 45, 46, 51A(k); Seventh Schedule', 'University Grants Commission Act, 1956'],
  topics: [
    {
      id: 'p10-t1',
      title: { en: 'Institutions of Learning in Ancient India', hi: 'प्राचीन भारत के शिक्षा संस्थान' },
      concept: {
        en: '<p>Ancient India had the <b>gurukula</b> system (pupil living with the teacher) and, later, large monastic centres, mostly Buddhist, that drew students from across Asia.</p><ul><li><b>Takshashila (Taxila)</b>: in ancient Gandhara (near present Rawalpindi, Pakistan). One of the oldest centres; no formal university structure — independent teachers taught advanced pupils. Famous for medicine, law and military science; associated with Chanakya (Kautilya) and the physician Jivaka. A UNESCO World Heritage Site.</li><li><b>Nalanda</b>: in Bihar; founded by the Gupta ruler <b>Kumaragupta I</b> (5th century CE); later patronised by Harsha and the Palas. A residential Mahayana Buddhist university with a famous library (Dharmaganja). The Chinese pilgrim <b>Xuanzang (Hiuen Tsang)</b> studied here in the 7th century under Shilabhadra; <b>I-Tsing</b> also stayed here. It was destroyed by Bakhtiyar Khilji (late 12th century). Its ruins are a UNESCO World Heritage Site (2016).</li><li><b>Vikramashila</b>: in Bhagalpur district, Bihar; founded by the Pala king <b>Dharmapala</b> (late 8th–early 9th century); centre of Vajrayana (Tantric) Buddhism; Atisha Dipankara was associated with it.</li><li><b>Valabhi</b>: in Saurashtra, Gujarat; flourished under the <b>Maitraka</b> kings; centre of Hinayana Buddhism; I-Tsing compared it with Nalanda.</li><li>Others: Odantapuri (Bihar), Somapura Mahavihara (now Bangladesh), Kanchi (Tamil Nadu).</li></ul>',
        hi: '<p>प्राचीन भारत में <b>गुरुकुल</b> प्रणाली थी (शिष्य गुरु के साथ रहता था) और बाद में बड़े मठ-आधारित केंद्र बने, अधिकतर बौद्ध, जहाँ पूरे एशिया से विद्यार्थी आते थे।</p><ul><li><b>तक्षशिला</b>: प्राचीन गांधार में (वर्तमान रावलपिंडी, पाकिस्तान के पास)। सबसे प्राचीन केंद्रों में से एक; औपचारिक विश्वविद्यालय ढाँचा नहीं — स्वतंत्र आचार्य उन्नत शिष्यों को पढ़ाते थे। चिकित्सा, विधि और सैन्य विज्ञान के लिए प्रसिद्ध; चाणक्य (कौटिल्य) और वैद्य जीवक से संबंधित। यूनेस्को विश्व धरोहर स्थल।</li><li><b>नालंदा</b>: बिहार में; गुप्त शासक <b>कुमारगुप्त प्रथम</b> (5वीं शताब्दी ई.) द्वारा स्थापित; बाद में हर्ष और पालों का संरक्षण। आवासीय महायान बौद्ध विश्वविद्यालय, प्रसिद्ध पुस्तकालय (धर्मगंज)। चीनी यात्री <b>ह्वेनसांग (Xuanzang)</b> ने 7वीं शताब्दी में शीलभद्र के अधीन यहाँ अध्ययन किया; <b>इत्सिंग (I-Tsing)</b> भी यहाँ रहे। बख्तियार खिलजी ने (12वीं शताब्दी के अंत में) इसे नष्ट किया। इसके अवशेष यूनेस्को विश्व धरोहर (2016) हैं।</li><li><b>विक्रमशिला</b>: भागलपुर जिला, बिहार; पाल राजा <b>धर्मपाल</b> द्वारा स्थापित (8वीं शताब्दी के अंत–9वीं के आरंभ); वज्रयान (तांत्रिक) बौद्ध धर्म का केंद्र; अतिश दीपंकर इससे जुड़े थे।</li><li><b>वलभी</b>: सौराष्ट्र, गुजरात; <b>मैत्रक</b> राजाओं के समय फला-फूला; हीनयान बौद्ध धर्म का केंद्र; इत्सिंग ने इसकी तुलना नालंदा से की।</li><li>अन्य: ओदंतपुरी (बिहार), सोमपुर महाविहार (अब बांग्लादेश), कांची (तमिलनाडु)।</li></ul>'
      },
      keyPoints: [
        { en: 'Nalanda – Kumaragupta I (Gupta), 5th century CE, Bihar; Xuanzang studied here.', hi: 'नालंदा – कुमारगुप्त प्रथम (गुप्त), 5वीं शताब्दी ई., बिहार; ह्वेनसांग ने यहाँ अध्ययन किया।' },
        { en: 'Vikramashila – Dharmapala (Pala dynasty), Bhagalpur, Bihar; Vajrayana Buddhism.', hi: 'विक्रमशिला – धर्मपाल (पाल वंश), भागलपुर, बिहार; वज्रयान बौद्ध धर्म।' },
        { en: 'Valabhi – Maitraka dynasty, Gujarat; Hinayana Buddhism.', hi: 'वलभी – मैत्रक वंश, गुजरात; हीनयान बौद्ध धर्म।' },
        { en: 'Takshashila – Gandhara (now in Pakistan); medicine; Chanakya and Jivaka.', hi: 'तक्षशिला – गांधार (अब पाकिस्तान); चिकित्सा; चाणक्य और जीवक।' },
        { en: 'Nalanda was destroyed by Bakhtiyar Khilji in the late 12th century.', hi: 'नालंदा को 12वीं शताब्दी के अंत में बख्तियार खिलजी ने नष्ट किया।' },
        { en: 'A new Nalanda University was set up at Rajgir by an Act of Parliament in 2010.', hi: 'राजगीर में संसद के अधिनियम (2010) द्वारा नया नालंदा विश्वविद्यालय स्थापित हुआ।' }
      ],
      example: {
        en: 'Xuanzang’s account describes Nalanda’s strict entrance test conducted by gatekeeper-scholars (dvarapandita) — an early example of admission screening.',
        hi: 'ह्वेनसांग के विवरण में नालंदा की कठोर प्रवेश परीक्षा का वर्णन है जो द्वार-पंडित (Dvarapandita) लेते थे — प्रवेश-छँटनी का प्रारंभिक उदाहरण।'
      },
      table: {
        title: 'Ancient centres of learning',
        head: ['Centre', 'Location', 'Patron / founder', 'Known for'],
        rows: [
          ['Takshashila', 'Gandhara (Pakistan)', '—', 'Medicine; Chanakya, Jivaka'],
          ['Nalanda', 'Bihar', 'Kumaragupta I (Gupta)', 'Mahayana; Xuanzang'],
          ['Vikramashila', 'Bhagalpur, Bihar', 'Dharmapala (Pala)', 'Vajrayana; Atisha'],
          ['Valabhi', 'Saurashtra, Gujarat', 'Maitrakas', 'Hinayana']
        ]
      },
      trick: {
        en: '“Kumar built Nalanda, Dharma built Vikram, Maitri built Valabhi” — Kumaragupta, Dharmapala, Maitrakas.',
        hi: '“कुमार ने नालंदा, धर्म ने विक्रम, मैत्री ने वलभी” — कुमारगुप्त, धर्मपाल, मैत्रक।'
      },
      mindmap: {
        label: 'Ancient learning',
        children: [
          { label: 'Gurukula' },
          { label: 'Takshashila — Gandhara' },
          { label: 'Nalanda — Gupta, Xuanzang' },
          { label: 'Vikramashila — Pala, Vajrayana' },
          { label: 'Valabhi — Maitraka, Hinayana' }
        ]
      },
      asked: {
        en: 'Asked as: match centre with founder/dynasty/location, which Chinese traveller studied at Nalanda, and which centre was famous for medicine.',
        hi: 'ऐसे पूछा जाता है: केंद्र का संस्थापक/वंश/स्थान से मिलान, नालंदा में किस चीनी यात्री ने अध्ययन किया, और कौन-सा केंद्र चिकित्सा के लिए प्रसिद्ध था।'
      }
    },
    {
      id: 'p10-t2',
      title: { en: 'Evolution of Higher Education after Independence', hi: 'स्वतंत्रता के बाद उच्च शिक्षा का विकास' },
      concept: {
        en: '<p><b>Colonial background</b>: Calcutta Madrasa (1781) and Benaras Sanskrit College (1791) for oriental learning; Macaulay’s Minute (1835) favoured English education; Wood’s Despatch (1854) led to the universities of Calcutta, Bombay and Madras (1857).</p><ul><li><b>University Education Commission (1948–49)</b> — chaired by <b>Dr. S. Radhakrishnan</b>; recommended a University Grants Commission on the UK model and rural universities. The UGC was set up in 1953 and became a statutory body by the <b>UGC Act, 1956</b>.</li><li><b>Secondary Education Commission (1952–53)</b> — Dr. A. Lakshmanaswami Mudaliar.</li><li><b>Education Commission (1964–66)</b> — chaired by <b>Dr. D. S. Kothari</b>; report “Education and National Development”; opened with “The destiny of India is now being shaped in her classrooms”; recommended the <b>10+2+3</b> pattern, spending <b>6% of national income</b> on education, a common school system and work experience.</li><li><b>National Policy on Education 1968</b> — first national policy, based on the Kothari Commission.</li><li><b>NPE 1986</b> — Operation Blackboard, Navodaya Vidyalayas, open universities, autonomous colleges, setting up of NAAC; <b>modified in 1992</b> with a revised <b>Programme of Action (POA) 1992</b>.</li><li>Later: National Knowledge Commission (2005, Sam Pitroda); Yash Pal Committee (2009) on renovation and rejuvenation of higher education; RUSA (2013); <b>NEP 2020</b> replaced NPE 1986.</li></ul>',
        hi: '<p><b>औपनिवेशिक पृष्ठभूमि</b>: प्राच्य शिक्षा हेतु कलकत्ता मदरसा (1781) और बनारस संस्कृत कॉलेज (1791); मैकाले का विवरण-पत्र (1835) अंग्रेज़ी शिक्षा के पक्ष में; वुड का घोषणा-पत्र (1854) से कलकत्ता, बंबई और मद्रास विश्वविद्यालय (1857) बने।</p><ul><li><b>विश्वविद्यालय शिक्षा आयोग (1948–49)</b> — अध्यक्ष <b>डॉ. एस. राधाकृष्णन</b>; ब्रिटेन के मॉडल पर विश्वविद्यालय अनुदान आयोग और ग्रामीण विश्वविद्यालयों की सिफ़ारिश। UGC 1953 में बना और <b>UGC अधिनियम, 1956</b> द्वारा वैधानिक निकाय बना।</li><li><b>माध्यमिक शिक्षा आयोग (1952–53)</b> — डॉ. ए. लक्ष्मणस्वामी मुदालियर।</li><li><b>शिक्षा आयोग (1964–66)</b> — अध्यक्ष <b>डॉ. डी. एस. कोठारी</b>; रिपोर्ट “शिक्षा और राष्ट्रीय विकास”; आरंभिक वाक्य “भारत का भविष्य उसकी कक्षाओं में आकार ले रहा है”; <b>10+2+3</b> ढाँचा, शिक्षा पर <b>राष्ट्रीय आय का 6%</b> व्यय, समान स्कूल प्रणाली और कार्यानुभव की सिफ़ारिश।</li><li><b>राष्ट्रीय शिक्षा नीति 1968</b> — पहली राष्ट्रीय नीति, कोठारी आयोग पर आधारित।</li><li><b>राष्ट्रीय शिक्षा नीति 1986</b> — ऑपरेशन ब्लैकबोर्ड, नवोदय विद्यालय, मुक्त विश्वविद्यालय, स्वायत्त महाविद्यालय, NAAC की स्थापना; <b>1992 में संशोधित</b>, साथ में संशोधित <b>कार्य योजना (POA) 1992</b>।</li><li>बाद में: राष्ट्रीय ज्ञान आयोग (2005, सैम पित्रोदा); यशपाल समिति (2009) उच्च शिक्षा के नवीनीकरण पर; RUSA (2013); <b>NEP 2020</b> ने NPE 1986 का स्थान लिया।</li></ul>'
      },
      keyPoints: [
        { en: 'Radhakrishnan Commission 1948–49 → UGC; UGC set up 1953, statutory by UGC Act 1956.', hi: 'राधाकृष्णन आयोग 1948–49 → UGC; UGC 1953 में बना, UGC अधिनियम 1956 से वैधानिक।' },
        { en: 'Mudaliar Commission 1952–53 dealt with secondary (not higher) education.', hi: 'मुदालियर आयोग 1952–53 माध्यमिक (उच्च नहीं) शिक्षा से संबंधित था।' },
        { en: 'Kothari Commission 1964–66: 10+2+3, 6% of national income, common school system.', hi: 'कोठारी आयोग 1964–66: 10+2+3, राष्ट्रीय आय का 6%, समान स्कूल प्रणाली।' },
        { en: 'NPE 1968 (based on Kothari) → NPE 1986 → modified 1992 with POA 1992 → NEP 2020.', hi: 'NPE 1968 (कोठारी पर आधारित) → NPE 1986 → 1992 में संशोधित, POA 1992 → NEP 2020।' },
        { en: 'NPE 1986 led to Operation Blackboard, Navodaya Vidyalayas and NAAC (1994).', hi: 'NPE 1986 से ऑपरेशन ब्लैकबोर्ड, नवोदय विद्यालय और NAAC (1994) आए।' },
        { en: 'Wood’s Despatch 1854 is called the “Magna Carta of English education in India”.', hi: 'वुड के घोषणा-पत्र 1854 को “भारत में अंग्रेज़ी शिक्षा का मैग्ना कार्टा” कहा जाता है।' }
      ],
      example: {
        en: 'The 10+2+3 structure recommended by the Kothari Commission became the national pattern and was replaced at school level by NEP 2020’s 5+3+3+4.',
        hi: 'कोठारी आयोग का सुझाया 10+2+3 ढाँचा राष्ट्रीय प्रतिरूप बना और विद्यालय स्तर पर NEP 2020 के 5+3+3+4 ने उसका स्थान लिया।'
      },
      table: {
        title: 'Commissions and policies',
        head: ['Year', 'Body / Policy', 'Chair / key point'],
        rows: [
          ['1948–49', 'University Education Commission', 'S. Radhakrishnan; UGC'],
          ['1952–53', 'Secondary Education Commission', 'A. L. Mudaliar'],
          ['1964–66', 'Education Commission', 'D. S. Kothari; 10+2+3, 6%'],
          ['1968', 'NPE', 'First national policy'],
          ['1986', 'NPE', 'Navodaya, Operation Blackboard'],
          ['1992', 'Modified NPE + POA', 'Revised action plan'],
          ['2020', 'NEP', 'K. Kasturirangan committee; 5+3+3+4']
        ]
      },
      trick: {
        en: '“Radha → Mudali → Kothari” = 48 → 52 → 64: University → Secondary → Whole system.',
        hi: '“राधा → मुदालि → कोठारी” = 48 → 52 → 64: विश्वविद्यालय → माध्यमिक → संपूर्ण प्रणाली।'
      },
      mindmap: {
        label: 'Post-1947 evolution',
        children: [
          { label: 'Commissions', children: [{ label: 'Radhakrishnan 1948–49' }, { label: 'Mudaliar 1952–53' }, { label: 'Kothari 1964–66' }] },
          { label: 'Policies', children: [{ label: 'NPE 1968' }, { label: 'NPE 1986 / POA 1992' }, { label: 'NEP 2020' }] },
          { label: 'Bodies', children: [{ label: 'UGC 1953/1956' }, { label: 'NAAC 1994' }] }
        ]
      },
      asked: {
        en: 'Chronology of commissions/policies, chairpersons, and “which commission recommended…” (UGC, 10+2+3, 6%) are common.',
        hi: 'आयोगों/नीतियों का कालक्रम, अध्यक्ष, और “किस आयोग ने सिफ़ारिश की…” (UGC, 10+2+3, 6%) सामान्य प्रश्न हैं।'
      }
    },
    {
      id: 'p10-t3',
      title: { en: 'National Education Policy 2020', hi: 'राष्ट्रीय शिक्षा नीति 2020' },
      concept: {
        en: '<p>NEP 2020 was approved by the Union Cabinet on 29 July 2020, based on the draft by the committee chaired by <b>Dr. K. Kasturirangan</b>. It replaced NPE 1986, and the MHRD was renamed the <b>Ministry of Education</b>.</p><p><b>School</b>: 10+2 replaced by <b>5+3+3+4</b> — Foundational (age 3–8: 3 years of pre-school/Anganwadi + Classes 1–2), Preparatory (Classes 3–5, age 8–11), Middle (Classes 6–8, age 11–14), Secondary (Classes 9–12, age 14–18). Mother tongue/local language as medium at least till Grade 5, preferably till Grade 8. 100% GER from pre-school to secondary by 2030. Vocational education with internships from Grade 6.</p><p><b>Higher education</b>:</p><ul><li>GER target <b>50% by 2035</b> (including vocational education).</li><li><b>HECI</b> (Higher Education Commission of India) — a single umbrella regulator for higher education, <b>excluding medical and legal education</b>, with four independent verticals: <b>NHERC</b> (National Higher Education Regulatory Council — regulation), <b>NAC</b> (National Accreditation Council — accreditation), <b>HEGC</b> (Higher Education Grants Council — funding), <b>GEC</b> (General Education Council — standard-setting / learning outcomes).</li><li>Multidisciplinary UG with <b>multiple entry and exit</b>: certificate after 1 year, diploma after 2 years, bachelor’s degree after 3 years, 4-year bachelor’s (with research) preferred.</li><li><b>Academic Bank of Credit</b> to store credits; <b>M.Phil discontinued</b>.</li><li><b>National Research Foundation (NRF)</b> to fund research; MERUs (Multidisciplinary Education and Research Universities).</li><li>College affiliation to be phased out over 15 years; all HEIs to aim to become multidisciplinary by 2040.</li><li>Public spending on education: <b>6% of GDP</b>. 4-year integrated B.Ed to be the minimum teacher qualification by 2030. NETF (National Educational Technology Forum); PARAKH (national assessment centre).</li></ul>',
        hi: '<p>NEP 2020 को केंद्रीय मंत्रिमंडल ने 29 जुलाई 2020 को स्वीकृति दी; यह <b>डॉ. के. कस्तूरीरंगन</b> की अध्यक्षता वाली समिति के प्रारूप पर आधारित है। इसने NPE 1986 का स्थान लिया, और MHRD का नाम बदलकर <b>शिक्षा मंत्रालय</b> किया गया।</p><p><b>विद्यालय</b>: 10+2 के स्थान पर <b>5+3+3+4</b> — आधारभूत (आयु 3–8: 3 वर्ष पूर्व-प्राथमिक/आँगनवाड़ी + कक्षा 1–2), प्रारंभिक (कक्षा 3–5, आयु 8–11), मध्य (कक्षा 6–8, आयु 11–14), माध्यमिक (कक्षा 9–12, आयु 14–18)। कम से कम कक्षा 5 तक, संभव हो तो कक्षा 8 तक मातृभाषा/स्थानीय भाषा माध्यम। 2030 तक पूर्व-प्राथमिक से माध्यमिक तक 100% GER। कक्षा 6 से इंटर्नशिप सहित व्यावसायिक शिक्षा।</p><p><b>उच्च शिक्षा</b>:</p><ul><li>GER लक्ष्य <b>2035 तक 50%</b> (व्यावसायिक शिक्षा सहित)।</li><li><b>HECI</b> (भारतीय उच्च शिक्षा आयोग) — उच्च शिक्षा का एकल शीर्ष नियामक, <b>चिकित्सा और विधि शिक्षा को छोड़कर</b>, चार स्वतंत्र अंगों (Verticals) सहित: <b>NHERC</b> (राष्ट्रीय उच्च शिक्षा नियामक परिषद — विनियमन), <b>NAC</b> (राष्ट्रीय प्रत्यायन परिषद — प्रत्यायन), <b>HEGC</b> (उच्च शिक्षा अनुदान परिषद — वित्तपोषण), <b>GEC</b> (सामान्य शिक्षा परिषद — मानक निर्धारण/अधिगम परिणाम)।</li><li><b>बहु-प्रवेश और निकास</b> सहित बहुविषयक स्नातक: 1 वर्ष बाद प्रमाणपत्र, 2 वर्ष बाद डिप्लोमा, 3 वर्ष बाद स्नातक उपाधि, 4-वर्षीय स्नातक (शोध सहित) वरीय।</li><li>क्रेडिट संग्रह हेतु <b>एकेडमिक बैंक ऑफ़ क्रेडिट</b>; <b>एम.फ़िल. समाप्त</b>।</li><li>शोध-वित्तपोषण हेतु <b>राष्ट्रीय शोध प्रतिष्ठान (NRF)</b>; MERU (बहुविषयक शिक्षा एवं शोध विश्वविद्यालय)।</li><li>महाविद्यालयों की संबद्धता 15 वर्षों में चरणबद्ध रूप से समाप्त; 2040 तक सभी HEIs बहुविषयक बनने का लक्ष्य।</li><li>शिक्षा पर सार्वजनिक व्यय: <b>GDP का 6%</b>। 2030 तक 4-वर्षीय एकीकृत B.Ed न्यूनतम शिक्षक योग्यता। NETF (राष्ट्रीय शैक्षिक प्रौद्योगिकी मंच); PARAKH (राष्ट्रीय मूल्यांकन केंद्र)।</li></ul>'
      },
      keyPoints: [
        { en: 'NEP 2020: Kasturirangan committee; approved 29 July 2020; replaced NPE 1986.', hi: 'NEP 2020: कस्तूरीरंगन समिति; 29 जुलाई 2020 को स्वीकृत; NPE 1986 का स्थान लिया।' },
        { en: '5+3+3+4: Foundational (3–8), Preparatory (8–11), Middle (11–14), Secondary (14–18).', hi: '5+3+3+4: आधारभूत (3–8), प्रारंभिक (8–11), मध्य (11–14), माध्यमिक (14–18)।' },
        { en: 'Higher education GER target: 50% by 2035.', hi: 'उच्च शिक्षा GER लक्ष्य: 2035 तक 50%।' },
        { en: 'HECI verticals: NHERC – regulation; NAC – accreditation; HEGC – funding; GEC – standards/learning outcomes.', hi: 'HECI के अंग: NHERC – विनियमन; NAC – प्रत्यायन; HEGC – वित्तपोषण; GEC – मानक/अधिगम परिणाम।' },
        { en: 'HECI will not cover medical and legal education.', hi: 'HECI चिकित्सा और विधि शिक्षा को शामिल नहीं करेगा।' },
        { en: 'Exit options: 1 yr certificate, 2 yr diploma, 3 yr degree, 4 yr degree with research.', hi: 'निकास विकल्प: 1 वर्ष प्रमाणपत्र, 2 वर्ष डिप्लोमा, 3 वर्ष उपाधि, 4 वर्ष शोध सहित उपाधि।' },
        { en: 'M.Phil discontinued; NRF for research; 6% of GDP on education.', hi: 'एम.फ़िल. समाप्त; शोध हेतु NRF; शिक्षा पर GDP का 6%।' }
      ],
      example: {
        en: 'Under NEP 2020, a student who leaves a BA after two years gets a diploma, with credits saved in the Academic Bank of Credits; she can re-enter later and complete the degree.',
        hi: 'NEP 2020 के अंतर्गत दो वर्ष बाद BA छोड़ने वाली छात्रा को डिप्लोमा मिलता है, उसके क्रेडिट एकेडमिक बैंक ऑफ़ क्रेडिट में सुरक्षित रहते हैं; वह बाद में पुनः प्रवेश लेकर उपाधि पूरी कर सकती है।'
      },
      table: {
        title: 'HECI — four verticals',
        head: ['Vertical', 'Full form', 'Function'],
        rows: [
          ['NHERC', 'National Higher Education Regulatory Council', 'Regulation (single regulator)'],
          ['NAC', 'National Accreditation Council', 'Accreditation (meta-accrediting body)'],
          ['HEGC', 'Higher Education Grants Council', 'Funding / grants'],
          ['GEC', 'General Education Council', 'Learning outcomes, standards (NHEQF)']
        ]
      },
      trick: {
        en: 'HECI verticals “R-A-F-S” = Regulate (NHERC), Accredit (NAC), Fund (HEGC), Standards (GEC). NEP numbers: “50 by 35, 100 by 30, 6% of GDP”.',
        hi: 'HECI अंग “R-A-F-S” = विनियमन (NHERC), प्रत्यायन (NAC), वित्त (HEGC), मानक (GEC)। NEP अंक: “35 तक 50, 30 तक 100, GDP का 6%”।'
      },
      mindmap: {
        label: 'NEP 2020',
        children: [
          { label: 'School', children: [{ label: '5+3+3+4' }, { label: 'Mother tongue till Gr 5' }] },
          { label: 'Higher Ed', children: [{ label: 'GER 50% by 2035' }, { label: 'Multiple entry–exit, ABC' }, { label: 'M.Phil discontinued' }] },
          { label: 'HECI', children: [{ label: 'NHERC, NAC, HEGC, GEC' }] },
          { label: 'Research & funding', children: [{ label: 'NRF' }, { label: '6% of GDP' }] }
        ]
      },
      asked: {
        en: 'Very frequent: match HECI verticals with functions, GER target and year, 5+3+3+4 age groups, exit options, and “which is NOT a recommendation of NEP 2020”.',
        hi: 'बहुत बार पूछा जाता है: HECI अंगों का कार्य से मिलान, GER लक्ष्य और वर्ष, 5+3+3+4 आयु-वर्ग, निकास विकल्प, और “कौन NEP 2020 की सिफ़ारिश नहीं है”।'
      }
    },
    {
      id: 'p10-t4',
      title: { en: 'Types of Learning; Professional, Technical, Skill and Value Education', hi: 'अधिगम के प्रकार; व्यावसायिक, तकनीकी, कौशल एवं मूल्य शिक्षा' },
      concept: {
        en: '<p><b>Oriental learning</b>: traditional Indian learning in Sanskrit, Pali, Prakrit, Arabic and Persian — gurukulas, tols/pathshalas, viharas, madrasas and maktabs; today Sanskrit universities and institutions for Indian knowledge systems continue it.</p><p><b>Conventional learning</b>: formal, face-to-face, classroom-based, fixed time and place, regular attendance.</p><p><b>Non-conventional learning</b>: open and distance learning (ODL), correspondence courses, online learning/MOOCs — flexible in time, place and pace. India’s first open university: <b>Andhra Pradesh Open University (1982)</b>, now Dr. B. R. Ambedkar Open University; <b>IGNOU</b> (1985) is the national open university; <b>NIOS</b> serves open schooling. Distance education is regulated by the UGC (Distance Education Bureau).</p><p><b>Professional and technical education</b>: engineering, medicine, law, management, teacher education, regulated by AICTE, NMC (replaced MCI in 2020), BCI, NCTE, PCI, INC, COA etc. First IIT: Kharagpur (1951).</p><p><b>Skill education</b>: National Skills Qualifications Framework (NSQF), Skill India Mission (2015), Pradhan Mantri Kaushal Vikas Yojana (PMKVY), National Skill Development Corporation (NSDC). NEP 2020 integrates vocational education with mainstream education.</p><p><b>Value education</b>: develops ethical, social, democratic and constitutional values (truth, non-violence, empathy, equality). Gandhi’s <b>Nai Talim</b> (Basic Education, Wardha scheme 1937) linked learning with productive work and values.</p>',
        hi: '<p><b>प्राच्य अधिगम (Oriental learning)</b>: संस्कृत, पालि, प्राकृत, अरबी और फ़ारसी में पारंपरिक भारतीय शिक्षा — गुरुकुल, टोल/पाठशालाएँ, विहार, मदरसे और मकतब; आज संस्कृत विश्वविद्यालय और भारतीय ज्ञान परंपरा के संस्थान इसे आगे बढ़ाते हैं।</p><p><b>पारंपरिक अधिगम (Conventional)</b>: औपचारिक, आमने-सामने, कक्षा-आधारित, निश्चित समय और स्थान, नियमित उपस्थिति।</p><p><b>गैर-पारंपरिक अधिगम (Non-conventional)</b>: मुक्त एवं दूरस्थ शिक्षा (ODL), पत्राचार पाठ्यक्रम, ऑनलाइन/MOOCs — समय, स्थान और गति में लचीलापन। भारत का पहला मुक्त विश्वविद्यालय: <b>आंध्र प्रदेश मुक्त विश्वविद्यालय (1982)</b>, अब डॉ. बी. आर. अंबेडकर मुक्त विश्वविद्यालय; <b>इग्नू (IGNOU)</b> (1985) राष्ट्रीय मुक्त विश्वविद्यालय है; <b>NIOS</b> मुक्त विद्यालयी शिक्षा देता है। दूरस्थ शिक्षा का विनियमन UGC (दूरस्थ शिक्षा ब्यूरो) करता है।</p><p><b>व्यावसायिक एवं तकनीकी शिक्षा</b>: अभियांत्रिकी, चिकित्सा, विधि, प्रबंधन, शिक्षक शिक्षा — नियामक AICTE, NMC (2020 में MCI का स्थान लिया), BCI, NCTE, PCI, INC, COA आदि। पहला IIT: खड़गपुर (1951)।</p><p><b>कौशल शिक्षा</b>: राष्ट्रीय कौशल योग्यता ढाँचा (NSQF), स्किल इंडिया मिशन (2015), प्रधानमंत्री कौशल विकास योजना (PMKVY), राष्ट्रीय कौशल विकास निगम (NSDC)। NEP 2020 व्यावसायिक शिक्षा को मुख्यधारा से जोड़ती है।</p><p><b>मूल्य शिक्षा</b>: नैतिक, सामाजिक, लोकतांत्रिक और संवैधानिक मूल्य (सत्य, अहिंसा, सहानुभूति, समानता) विकसित करती है। गांधीजी की <b>नई तालीम</b> (बुनियादी शिक्षा, वर्धा योजना 1937) ने अधिगम को उत्पादक कार्य और मूल्यों से जोड़ा।</p>'
      },
      keyPoints: [
        { en: 'First open university in India: Andhra Pradesh Open University, Hyderabad (1982).', hi: 'भारत का पहला मुक्त विश्वविद्यालय: आंध्र प्रदेश मुक्त विश्वविद्यालय, हैदराबाद (1982)।' },
        { en: 'IGNOU was established in 1985 by an Act of Parliament.', hi: 'इग्नू 1985 में संसद के अधिनियम द्वारा स्थापित हुआ।' },
        { en: 'Non-conventional = flexible time, place, pace; uses self-learning material and ICT.', hi: 'गैर-पारंपरिक = लचीला समय, स्थान, गति; स्व-अधिगम सामग्री और ICT का उपयोग।' },
        { en: 'National Medical Commission replaced the Medical Council of India in 2020.', hi: 'राष्ट्रीय आयुर्विज्ञान आयोग (NMC) ने 2020 में भारतीय चिकित्सा परिषद (MCI) का स्थान लिया।' },
        { en: 'Nai Talim (Wardha scheme, 1937): learning through craft and productive work.', hi: 'नई तालीम (वर्धा योजना, 1937): शिल्प और उत्पादक कार्य द्वारा अधिगम।' },
        { en: 'Skill India Mission launched in 2015; NSQF organises qualifications into levels by learning outcomes.', hi: 'स्किल इंडिया मिशन 2015 में आरंभ; NSQF योग्यताओं को अधिगम परिणामों के आधार पर स्तरों में बाँटता है।' }
      ],
      example: {
        en: 'A working teacher doing an M.A. through IGNOU uses non-conventional (ODL) learning; a student in a Sanskrit pathshala studying Vyakarana is in the oriental stream.',
        hi: 'इग्नू से M.A. करने वाला कार्यरत शिक्षक गैर-पारंपरिक (ODL) अधिगम में है; संस्कृत पाठशाला में व्याकरण पढ़ने वाला विद्यार्थी प्राच्य धारा में है।'
      },
      trick: {
        en: '“O-C-N”: Old (Oriental), Classroom (Conventional), No-walls (Non-conventional).',
        hi: '“प्रा-पा-गै”: प्राचीन भाषाएँ (प्राच्य), पाठशाला-कक्षा (पारंपरिक), गैर-दीवार (गैर-पारंपरिक)।'
      },
      mindmap: {
        label: 'Types of learning',
        children: [
          { label: 'Oriental', children: [{ label: 'Sanskrit, Pali, Arabic, Persian' }] },
          { label: 'Conventional', children: [{ label: 'Formal classroom' }] },
          { label: 'Non-conventional', children: [{ label: 'APOU 1982, IGNOU 1985' }, { label: 'MOOCs' }] },
          { label: 'Professional & skill', children: [{ label: 'AICTE, NMC, BCI' }, { label: 'NSQF, PMKVY' }] },
          { label: 'Value education', children: [{ label: 'Nai Talim 1937' }] }
        ]
      },
      asked: {
        en: 'Asked as: identify features of conventional vs non-conventional learning, first open university, match professional council with field.',
        hi: 'ऐसे पूछा जाता है: पारंपरिक बनाम गैर-पारंपरिक अधिगम की विशेषताएँ, पहला मुक्त विश्वविद्यालय, व्यावसायिक परिषद का क्षेत्र से मिलान।'
      }
    },
    {
      id: 'p10-t5',
      title: { en: 'Governance, Polity and Administration of Higher Education', hi: 'उच्च शिक्षा का शासन, राजव्यवस्था एवं प्रशासन' },
      concept: {
        en: '<p><b>Constitutional provisions</b>:</p><ul><li><b>Art. 21A</b> — free and compulsory education for children of 6–14 years (inserted by the <b>86th Amendment, 2002</b>; RTE Act 2009, in force from 1 April 2010).</li><li><b>Art. 45</b> — early childhood care and education for children below 6 years (as substituted by the 86th Amendment).</li><li><b>Art. 51A(k)</b> — fundamental duty of parents/guardians to provide opportunities for education to children of 6–14 years.</li><li><b>Art. 28</b> — no religious instruction in wholly state-funded institutions.</li><li><b>Art. 29</b> — protection of the language, script and culture of minorities; no denial of admission to state-aided institutions on grounds of religion, race, caste or language.</li><li><b>Art. 30</b> — right of minorities to establish and administer educational institutions.</li><li><b>Art. 46</b> — promotion of educational and economic interests of SCs, STs and weaker sections.</li><li><b>Art. 350A</b> — instruction in the mother tongue at the primary stage.</li></ul><p><b>Seventh Schedule</b>: education was moved from the State List to the <b>Concurrent List</b> (Entry 25) by the <b>42nd Amendment, 1976</b>. Union List <b>Entry 66</b> — coordination and determination of standards in higher education and research (basis for UGC/AICTE).</p><p><b>Regulators and bodies</b>: <b>UGC</b> (set up 1953; statutory under UGC Act 1956; grants and standards; Sec. 2(f) recognition, Sec. 12B eligibility for central grants, Sec. 3 deemed-to-be university status); <b>AICTE</b> (1945 advisory; statutory 1987); <b>NCTE</b> (statutory by NCTE Act 1993); <b>NAAC</b> (1994, Bengaluru, set up by UGC — assessment and accreditation); <b>NBA</b> (accreditation of technical programmes); <b>NIRF</b> (launched 2015 by MHRD; first ranking 2016; parameters: Teaching, Learning & Resources; Research & Professional Practice; Graduation Outcomes; Outreach & Inclusivity; Perception).</p><p><b>Types of universities</b>: Central (Act of Parliament), State (State Act), State private (State Act), Deemed-to-be (Sec. 3 of UGC Act), Institutions of National Importance (Act of Parliament, e.g., IITs, AIIMS).</p>',
        hi: '<p><b>संवैधानिक प्रावधान</b>:</p><ul><li><b>अनु. 21A</b> — 6–14 वर्ष के बच्चों हेतु निःशुल्क एवं अनिवार्य शिक्षा (<b>86वाँ संशोधन, 2002</b> द्वारा जोड़ा गया; RTE अधिनियम 2009, 1 अप्रैल 2010 से लागू)।</li><li><b>अनु. 45</b> — 6 वर्ष से कम आयु के बच्चों हेतु प्रारंभिक बाल्यावस्था देखभाल और शिक्षा (86वें संशोधन द्वारा प्रतिस्थापित)।</li><li><b>अनु. 51A(k)</b> — माता-पिता/अभिभावक का मौलिक कर्तव्य कि 6–14 वर्ष के बच्चों को शिक्षा के अवसर दें।</li><li><b>अनु. 28</b> — पूर्णतः राज्य-वित्तपोषित संस्थाओं में धार्मिक शिक्षा नहीं।</li><li><b>अनु. 29</b> — अल्पसंख्यकों की भाषा, लिपि और संस्कृति का संरक्षण; राज्य-सहायता प्राप्त संस्थाओं में धर्म, मूलवंश, जाति या भाषा के आधार पर प्रवेश से इनकार नहीं।</li><li><b>अनु. 30</b> — अल्पसंख्यकों को शिक्षा संस्थाएँ स्थापित और संचालित करने का अधिकार।</li><li><b>अनु. 46</b> — अनुसूचित जाति, जनजाति और कमज़ोर वर्गों के शैक्षिक और आर्थिक हितों की अभिवृद्धि।</li><li><b>अनु. 350A</b> — प्राथमिक स्तर पर मातृभाषा में शिक्षा।</li></ul><p><b>सातवीं अनुसूची</b>: <b>42वें संशोधन, 1976</b> द्वारा शिक्षा को राज्य सूची से <b>समवर्ती सूची</b> (प्रविष्टि 25) में डाला गया। संघ सूची <b>प्रविष्टि 66</b> — उच्च शिक्षा और शोध में मानकों का समन्वय और निर्धारण (UGC/AICTE का आधार)।</p><p><b>नियामक एवं निकाय</b>: <b>UGC</b> (1953 में स्थापित; UGC अधिनियम 1956 के अंतर्गत वैधानिक; अनुदान और मानक; धारा 2(f) मान्यता, धारा 12B केंद्रीय अनुदान की पात्रता, धारा 3 सम-विश्वविद्यालय/डीम्ड दर्जा); <b>AICTE</b> (1945 सलाहकारी; 1987 में वैधानिक); <b>NCTE</b> (NCTE अधिनियम 1993 द्वारा वैधानिक); <b>NAAC</b> (1994, बेंगलुरु, UGC द्वारा स्थापित — मूल्यांकन और प्रत्यायन); <b>NBA</b> (तकनीकी कार्यक्रमों का प्रत्यायन); <b>NIRF</b> (2015 में MHRD द्वारा आरंभ; पहली रैंकिंग 2016; मानदंड: शिक्षण, अधिगम एवं संसाधन; शोध एवं व्यावसायिक अभ्यास; स्नातक परिणाम; पहुँच एवं समावेशिता; धारणा)।</p><p><b>विश्वविद्यालयों के प्रकार</b>: केंद्रीय (संसद का अधिनियम), राज्य (राज्य अधिनियम), राज्य निजी (राज्य अधिनियम), सम-विश्वविद्यालय/डीम्ड (UGC अधिनियम की धारा 3), राष्ट्रीय महत्व के संस्थान (संसद का अधिनियम, जैसे IITs, AIIMS)।</p>'
      },
      keyPoints: [
        { en: '86th Amendment 2002: Art. 21A (right to education), new Art. 45, Art. 51A(k).', hi: '86वाँ संशोधन 2002: अनु. 21A (शिक्षा का अधिकार), नया अनु. 45, अनु. 51A(k)।' },
        { en: '42nd Amendment 1976: education moved to the Concurrent List.', hi: '42वाँ संशोधन 1976: शिक्षा समवर्ती सूची में।' },
        { en: 'Art. 30: minorities’ right to establish and administer educational institutions.', hi: 'अनु. 30: अल्पसंख्यकों का शिक्षा संस्थाएँ स्थापित और संचालित करने का अधिकार।' },
        { en: 'Union List Entry 66: coordination and determination of standards in higher education.', hi: 'संघ सूची प्रविष्टि 66: उच्च शिक्षा में मानकों का समन्वय और निर्धारण।' },
        { en: 'UGC Act 1956: Sec. 2(f) recognition, Sec. 3 deemed university, Sec. 12B central grants.', hi: 'UGC अधिनियम 1956: धारा 2(f) मान्यता, धारा 3 डीम्ड विश्वविद्यालय, धारा 12B केंद्रीय अनुदान।' },
        { en: 'NAAC: established 1994, headquartered in Bengaluru, autonomous body of UGC.', hi: 'NAAC: 1994 में स्थापित, मुख्यालय बेंगलुरु, UGC का स्वायत्त निकाय।' },
        { en: 'NIRF launched 2015 (first rankings 2016); 5 parameter groups: TLR, RP, GO, OI, Perception.', hi: 'NIRF 2015 में आरंभ (पहली रैंकिंग 2016); 5 मानदंड समूह: TLR, RP, GO, OI, धारणा।' }
      ],
      example: {
        en: 'A minority community trust running a college uses its Art. 30 right; the college needs UGC 12B status to receive central grants and NAAC accreditation for quality recognition.',
        hi: 'किसी अल्पसंख्यक समुदाय का ट्रस्ट महाविद्यालय चलाकर अनु. 30 के अधिकार का उपयोग करता है; केंद्रीय अनुदान हेतु उसे UGC 12B दर्जा और गुणवत्ता मान्यता हेतु NAAC प्रत्यायन चाहिए।'
      },
      table: {
        title: 'Regulators & bodies',
        head: ['Body', 'Year', 'Role'],
        rows: [
          ['UGC', '1953; Act 1956', 'Grants, standards in universities'],
          ['AICTE', '1945; statutory 1987', 'Technical education'],
          ['NCTE', 'Act 1993', 'Teacher education'],
          ['NAAC', '1994 (Bengaluru)', 'Assessment & accreditation of HEIs'],
          ['NIRF', '2015', 'Ranking framework'],
          ['IGNOU', '1985', 'National open university']
        ]
      },
      trick: {
        en: 'Articles “21A-45-51A(k)” all came together in the 86th Amendment (8+6 = 14 → age 6–14). Art. 29–30 = “Minority Twins”.',
        hi: 'अनुच्छेद “21A-45-51A(k)” तीनों 86वें संशोधन से (8+6 = 14 → आयु 6–14)। अनु. 29–30 = “अल्पसंख्यक जुड़वाँ”।'
      },
      mindmap: {
        label: 'Governance of HE',
        children: [
          { label: 'Constitution', children: [{ label: '21A, 45, 51A(k) — 86th Amdt' }, { label: '29, 30 — minorities' }, { label: '46 — SC/ST' }, { label: 'Concurrent List — 42nd Amdt' }] },
          { label: 'Regulators', children: [{ label: 'UGC 1956' }, { label: 'AICTE, NCTE' }] },
          { label: 'Quality', children: [{ label: 'NAAC 1994' }, { label: 'NBA' }, { label: 'NIRF 2015' }] },
          { label: 'University types', children: [{ label: 'Central, State, Private, Deemed, INI' }] }
        ]
      },
      asked: {
        en: 'Asked as: match article with provision, which amendment did what, year/HQ of NAAC, NIRF parameters, and which section of the UGC Act deals with deemed universities.',
        hi: 'ऐसे पूछा जाता है: अनुच्छेद–प्रावधान मिलान, किस संशोधन ने क्या किया, NAAC का वर्ष/मुख्यालय, NIRF मानदंड, और UGC अधिनियम की कौन-सी धारा डीम्ड विश्वविद्यालयों से संबंधित है।'
      }
    }
  ]
});

window.NETDATA.questions.push(
  {
    id: 'p10-q1', unit: 'p10', topic: 'p10-t1', kind: 'pyq',
    q: { en: 'Match List-I (Ancient centre of learning) with List-II (Founder/patron dynasty):<br>List-I: (A) Nalanda (B) Vikramashila (C) Valabhi (D) Takshashila<br>List-II: (I) Maitrakas (II) Ancient Gandhara region (III) Kumaragupta I (Gupta) (IV) Dharmapala (Pala)', hi: 'सूची-I (प्राचीन शिक्षा केंद्र) को सूची-II (संस्थापक/संरक्षक वंश) से सुमेलित कीजिए:<br>सूची-I: (A) नालंदा (B) विक्रमशिला (C) वलभी (D) तक्षशिला<br>सूची-II: (I) मैत्रक (II) प्राचीन गांधार क्षेत्र (III) कुमारगुप्त प्रथम (गुप्त) (IV) धर्मपाल (पाल)' },
    options: [
      'A-IV, B-III, C-I, D-II',
      'A-III, B-IV, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 2,
    explain: {
      en: 'Nalanda – Kumaragupta I; Vikramashila – Dharmapala; Valabhi – Maitrakas (Gujarat); Takshashila – Gandhara region. Swapping Nalanda and Vikramashila founders is the common trap.',
      hi: 'नालंदा – कुमारगुप्त प्रथम; विक्रमशिला – धर्मपाल; वलभी – मैत्रक (गुजरात); तक्षशिला – गांधार क्षेत्र। नालंदा और विक्रमशिला के संस्थापकों को उलटना सामान्य जाल है।'
    }
  },
  {
    id: 'p10-q2', unit: 'p10', topic: 'p10-t1', kind: 'practice',
    q: { en: 'Which Chinese pilgrim studied at Nalanda in the 7th century CE under the teacher Shilabhadra?', hi: 'किस चीनी यात्री ने 7वीं शताब्दी ई. में आचार्य शीलभद्र के अधीन नालंदा में अध्ययन किया?' },
    options: [
      { en: 'Fa-Hien (Faxian)', hi: 'फ़ाह्यान (Faxian)' },
      { en: 'Xuanzang (Hiuen Tsang)', hi: 'ह्वेनसांग (Xuanzang)' },
      { en: 'Megasthenes', hi: 'मेगस्थनीज़' },
      { en: 'Al-Biruni', hi: 'अल-बिरूनी' }
    ],
    answer: 1,
    explain: {
      en: 'Xuanzang studied at Nalanda under Shilabhadra during Harsha’s time. Fa-Hien visited India around 400 CE (before Nalanda’s rise); Megasthenes was a Greek envoy in Mauryan times; Al-Biruni came with Mahmud of Ghazni in the 11th century.',
      hi: 'ह्वेनसांग ने हर्ष के समय शीलभद्र के अधीन नालंदा में अध्ययन किया। फ़ाह्यान लगभग 400 ई. में आया (नालंदा के उत्कर्ष से पहले); मेगस्थनीज़ मौर्यकाल में यूनानी राजदूत था; अल-बिरूनी 11वीं शताब्दी में महमूद गज़नवी के साथ आया।'
    }
  },
  {
    id: 'p10-q3', unit: 'p10', topic: 'p10-t2', kind: 'pyq',
    q: { en: 'Arrange the following in chronological order:<br>(A) Kothari Education Commission (B) National Policy on Education 1986 (C) University Education Commission (D) Secondary Education Commission (E) National Education Policy 2020', hi: 'निम्नलिखित को कालानुक्रम में लगाइए:<br>(A) कोठारी शिक्षा आयोग (B) राष्ट्रीय शिक्षा नीति 1986 (C) विश्वविद्यालय शिक्षा आयोग (D) माध्यमिक शिक्षा आयोग (E) राष्ट्रीय शिक्षा नीति 2020' },
    options: [
      'C, D, A, B, E',
      'D, C, A, B, E',
      'C, A, D, B, E',
      'C, D, B, A, E'
    ],
    answer: 0,
    explain: {
      en: 'University Education Commission 1948–49 → Secondary Education Commission 1952–53 → Kothari Commission 1964–66 → NPE 1986 → NEP 2020, i.e., C, D, A, B, E.',
      hi: 'विश्वविद्यालय शिक्षा आयोग 1948–49 → माध्यमिक शिक्षा आयोग 1952–53 → कोठारी आयोग 1964–66 → NPE 1986 → NEP 2020, अर्थात C, D, A, B, E।'
    }
  },
  {
    id: 'p10-q4', unit: 'p10', topic: 'p10-t2', kind: 'pyq',
    q: { en: 'The establishment of the University Grants Commission was recommended by:', hi: 'विश्वविद्यालय अनुदान आयोग की स्थापना की सिफ़ारिश किसने की थी?' },
    options: [
      { en: 'Kothari Commission', hi: 'कोठारी आयोग' },
      { en: 'Mudaliar Commission', hi: 'मुदालियर आयोग' },
      { en: 'National Knowledge Commission', hi: 'राष्ट्रीय ज्ञान आयोग' },
      { en: 'Radhakrishnan Commission', hi: 'राधाकृष्णन आयोग' }
    ],
    answer: 3,
    explain: {
      en: 'The University Education Commission (1948–49) chaired by Dr. S. Radhakrishnan recommended a UGC on the British model; UGC was set up in 1953 and made statutory in 1956. Kothari (1964–66) and the NKC (2005) came later; Mudaliar dealt with secondary education.',
      hi: 'डॉ. एस. राधाकृष्णन की अध्यक्षता वाले विश्वविद्यालय शिक्षा आयोग (1948–49) ने ब्रिटिश मॉडल पर UGC की सिफ़ारिश की; UGC 1953 में बना और 1956 में वैधानिक हुआ। कोठारी (1964–66) और NKC (2005) बाद में आए; मुदालियर माध्यमिक शिक्षा से संबंधित था।'
    }
  },
  {
    id: 'p10-q5', unit: 'p10', topic: 'p10-t2', kind: 'practice',
    q: { en: '“The destiny of India is now being shaped in her classrooms.” This famous opening line belongs to the report of:', hi: '“भारत का भविष्य अब उसकी कक्षाओं में आकार ले रहा है।” यह प्रसिद्ध आरंभिक पंक्ति किसकी रिपोर्ट की है?' },
    options: [
      { en: 'Education Commission 1964–66 (Kothari)', hi: 'शिक्षा आयोग 1964–66 (कोठारी)' },
      { en: 'University Education Commission 1948–49', hi: 'विश्वविद्यालय शिक्षा आयोग 1948–49' },
      { en: 'Yash Pal Committee 2009', hi: 'यशपाल समिति 2009' },
      { en: 'Kasturirangan Committee 2019', hi: 'कस्तूरीरंगन समिति 2019' }
    ],
    answer: 0,
    explain: {
      en: 'The Kothari Commission report “Education and National Development” opens with this line. The other bodies produced different reports (university education, higher education renovation, draft NEP).',
      hi: 'कोठारी आयोग की रिपोर्ट “शिक्षा और राष्ट्रीय विकास” इसी पंक्ति से आरंभ होती है। अन्य निकायों की रिपोर्टें अलग हैं (विश्वविद्यालय शिक्षा, उच्च शिक्षा नवीनीकरण, NEP प्रारूप)।'
    }
  },
  {
    id: 'p10-q6', unit: 'p10', topic: 'p10-t3', kind: 'pyq',
    q: { en: 'Match List-I (Vertical of HECI under NEP 2020) with List-II (Function):<br>List-I: (A) NHERC (B) NAC (C) HEGC (D) GEC<br>List-II: (I) Funding (II) Setting learning outcomes / standards (III) Accreditation (IV) Regulation', hi: 'सूची-I (NEP 2020 के अंतर्गत HECI का अंग) को सूची-II (कार्य) से सुमेलित कीजिए:<br>सूची-I: (A) NHERC (B) NAC (C) HEGC (D) GEC<br>सूची-II: (I) वित्तपोषण (II) अधिगम परिणाम / मानक निर्धारण (III) प्रत्यायन (IV) विनियमन' },
    options: [
      'A-IV, B-III, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-I, C-III, D-II',
      'A-IV, B-III, C-I, D-II'
    ],
    answer: 3,
    explain: {
      en: 'NHERC = regulation; NAC = accreditation; HEGC = grants/funding; GEC = standard-setting (learning outcomes, NHEQF). The other options swap funding and standards or regulation and accreditation.',
      hi: 'NHERC = विनियमन; NAC = प्रत्यायन; HEGC = अनुदान/वित्तपोषण; GEC = मानक निर्धारण (अधिगम परिणाम, NHEQF)। अन्य विकल्प वित्त और मानक या विनियमन और प्रत्यायन को उलट देते हैं।'
    }
  },
  {
    id: 'p10-q7', unit: 'p10', topic: 'p10-t3', kind: 'pyq',
    q: { en: 'NEP 2020 aims to raise the Gross Enrolment Ratio (GER) in higher education, including vocational education, to:', hi: 'NEP 2020 का लक्ष्य उच्च शिक्षा (व्यावसायिक शिक्षा सहित) में सकल नामांकन अनुपात (GER) को बढ़ाकर करना है:' },
    options: [
      { en: '50% by 2030', hi: '2030 तक 50%' },
      { en: '50% by 2035', hi: '2035 तक 50%' },
      { en: '100% by 2030', hi: '2030 तक 100%' },
      { en: '60% by 2040', hi: '2040 तक 60%' }
    ],
    answer: 1,
    explain: {
      en: 'The higher education GER target is 50% by 2035 (from 26.3% in 2018). 100% by 2030 is the GER target for pre-school to secondary school; 2040 is the year by which all HEIs should become multidisciplinary.',
      hi: 'उच्च शिक्षा GER लक्ष्य 2035 तक 50% है (2018 में 26.3% से)। 2030 तक 100% पूर्व-प्राथमिक से माध्यमिक का लक्ष्य है; 2040 वह वर्ष है जब तक सभी HEIs को बहुविषयक बनना है।'
    }
  },
  {
    id: 'p10-q8', unit: 'p10', topic: 'p10-t3', kind: 'pyq',
    q: { en: 'Under the 5+3+3+4 school structure of NEP 2020, the Foundational Stage covers children of age:', hi: 'NEP 2020 के 5+3+3+4 विद्यालय ढाँचे में आधारभूत चरण (Foundational Stage) किस आयु के बच्चों को शामिल करता है?' },
    options: [
      { en: '3–8 years', hi: '3–8 वर्ष' },
      { en: '6–11 years', hi: '6–11 वर्ष' },
      { en: '3–6 years', hi: '3–6 वर्ष' },
      { en: '8–11 years', hi: '8–11 वर्ष' }
    ],
    answer: 0,
    explain: {
      en: 'Foundational = 5 years: 3 years of pre-school (age 3–6) + Classes 1–2 (age 6–8), i.e., 3–8 years. 8–11 is the Preparatory stage; 3–6 is only the pre-school part.',
      hi: 'आधारभूत = 5 वर्ष: 3 वर्ष पूर्व-प्राथमिक (आयु 3–6) + कक्षा 1–2 (आयु 6–8), अर्थात 3–8 वर्ष। 8–11 प्रारंभिक चरण है; 3–6 केवल पूर्व-प्राथमिक भाग है।'
    }
  },
  {
    id: 'p10-q9', unit: 'p10', topic: 'p10-t3', kind: 'pyq',
    q: { en: 'Which of the following is NOT a recommendation of NEP 2020?', hi: 'निम्नलिखित में से कौन NEP 2020 की सिफ़ारिश नहीं है?' },
    options: [
      { en: 'Discontinuation of the M.Phil programme', hi: 'एम.फ़िल. कार्यक्रम को बंद करना' },
      { en: 'Setting up a National Research Foundation', hi: 'राष्ट्रीय शोध प्रतिष्ठान की स्थापना' },
      { en: 'Bringing medical and legal education under HECI', hi: 'चिकित्सा और विधि शिक्षा को HECI के अंतर्गत लाना' },
      { en: 'Multiple entry and exit in undergraduate programmes', hi: 'स्नातक कार्यक्रमों में बहु-प्रवेश और निकास' }
    ],
    answer: 2,
    explain: {
      en: 'NEP 2020 keeps medical and legal education outside HECI. Discontinuing M.Phil, creating the NRF and multiple entry–exit are all NEP recommendations.',
      hi: 'NEP 2020 चिकित्सा और विधि शिक्षा को HECI से बाहर रखती है। एम.फ़िल. बंद करना, NRF बनाना और बहु-प्रवेश–निकास सभी NEP की सिफ़ारिशें हैं।'
    }
  },
  {
    id: 'p10-q10', unit: 'p10', topic: 'p10-t3', kind: 'practice',
    q: { en: 'Under NEP 2020, a student who exits an undergraduate programme after completing two years will receive:', hi: 'NEP 2020 के अंतर्गत स्नातक कार्यक्रम के दो वर्ष पूरे कर निकलने वाले विद्यार्थी को मिलेगा:' },
    options: [
      { en: 'A certificate', hi: 'प्रमाणपत्र' },
      { en: 'A bachelor’s degree', hi: 'स्नातक उपाधि' },
      { en: 'Nothing; credits lapse', hi: 'कुछ नहीं; क्रेडिट समाप्त' },
      { en: 'A diploma', hi: 'डिप्लोमा' }
    ],
    answer: 3,
    explain: {
      en: '1 year → certificate; 2 years → diploma; 3 years → bachelor’s degree; 4 years → bachelor’s with research. Credits are not lost; they stay in the Academic Bank of Credit.',
      hi: '1 वर्ष → प्रमाणपत्र; 2 वर्ष → डिप्लोमा; 3 वर्ष → स्नातक उपाधि; 4 वर्ष → शोध सहित स्नातक। क्रेडिट समाप्त नहीं होते; वे एकेडमिक बैंक ऑफ़ क्रेडिट में रहते हैं।'
    }
  },
  {
    id: 'p10-q11', unit: 'p10', topic: 'p10-t5', kind: 'pyq',
    q: { en: 'Match List-I (Article of the Constitution) with List-II (Provision):<br>List-I: (A) Article 21A (B) Article 30 (C) Article 46 (D) Article 51A(k)<br>List-II: (I) Promotion of educational interests of SCs, STs and weaker sections (II) Duty of parents to provide opportunities for education to children aged 6–14 (III) Right to free and compulsory education for children aged 6–14 (IV) Right of minorities to establish and administer educational institutions', hi: 'सूची-I (संविधान का अनुच्छेद) को सूची-II (प्रावधान) से सुमेलित कीजिए:<br>सूची-I: (A) अनुच्छेद 21A (B) अनुच्छेद 30 (C) अनुच्छेद 46 (D) अनुच्छेद 51A(k)<br>सूची-II: (I) अनुसूचित जाति, जनजाति और कमज़ोर वर्गों के शैक्षिक हितों की अभिवृद्धि (II) 6–14 वर्ष के बच्चों को शिक्षा के अवसर देने का माता-पिता का कर्तव्य (III) 6–14 वर्ष के बच्चों हेतु निःशुल्क एवं अनिवार्य शिक्षा का अधिकार (IV) अल्पसंख्यकों का शिक्षा संस्थाएँ स्थापित व संचालित करने का अधिकार' },
    options: [
      'A-III, B-IV, C-II, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-I, D-II',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 1,
    explain: {
      en: 'Art. 21A – right to education (6–14); Art. 30 – minority educational institutions; Art. 46 – educational and economic interests of SCs/STs (DPSP); Art. 51A(k) – parents’ fundamental duty. Other options swap these.',
      hi: 'अनु. 21A – शिक्षा का अधिकार (6–14); अनु. 30 – अल्पसंख्यक शिक्षा संस्थाएँ; अनु. 46 – अनु. जाति/जनजाति के शैक्षिक और आर्थिक हित (नीति-निदेशक तत्व); अनु. 51A(k) – माता-पिता का मौलिक कर्तव्य। अन्य विकल्प इन्हें बदल देते हैं।'
    }
  },
  {
    id: 'p10-q12', unit: 'p10', topic: 'p10-t5', kind: 'pyq',
    q: { en: 'Education was transferred from the State List to the Concurrent List by which Constitutional Amendment?', hi: 'किस संविधान संशोधन द्वारा शिक्षा को राज्य सूची से समवर्ती सूची में स्थानांतरित किया गया?' },
    options: [
      { en: '44th Amendment, 1978', hi: '44वाँ संशोधन, 1978' },
      { en: '86th Amendment, 2002', hi: '86वाँ संशोधन, 2002' },
      { en: '42nd Amendment, 1976', hi: '42वाँ संशोधन, 1976' },
      { en: '73rd Amendment, 1992', hi: '73वाँ संशोधन, 1992' }
    ],
    answer: 2,
    explain: {
      en: 'The 42nd Amendment (1976) placed education in the Concurrent List. The 86th Amendment (2002) added Art. 21A; the 44th dealt mainly with property rights and emergency safeguards; the 73rd created Panchayati Raj institutions.',
      hi: '42वें संशोधन (1976) ने शिक्षा को समवर्ती सूची में रखा। 86वें संशोधन (2002) ने अनु. 21A जोड़ा; 44वाँ मुख्यतः संपत्ति अधिकार और आपातकाल सुरक्षा उपायों से संबंधित था; 73वें ने पंचायती राज संस्थाएँ बनाईं।'
    }
  },
  {
    id: 'p10-q13', unit: 'p10', topic: 'p10-t5', kind: 'pyq',
    q: { en: 'Which of the following statements about NAAC is correct?', hi: 'NAAC के बारे में निम्नलिखित में से कौन-सा कथन सही है?' },
    options: [
      { en: 'It was established by AICTE in 1987 at New Delhi', hi: 'इसकी स्थापना AICTE ने 1987 में नई दिल्ली में की' },
      { en: 'It ranks institutions under the NIRF', hi: 'यह NIRF के अंतर्गत संस्थानों की रैंकिंग करता है' },
      { en: 'It accredits only technical programmes', hi: 'यह केवल तकनीकी कार्यक्रमों का प्रत्यायन करता है' },
      { en: 'It was established by UGC in 1994 and is headquartered in Bengaluru', hi: 'इसकी स्थापना UGC ने 1994 में की और इसका मुख्यालय बेंगलुरु में है' }
    ],
    answer: 3,
    explain: {
      en: 'NAAC (National Assessment and Accreditation Council) is an autonomous body set up by UGC in 1994, based in Bengaluru, following NPE 1986. NIRF ranking is done separately by the Ministry of Education; technical programmes are accredited by NBA; 1987 is when AICTE became statutory.',
      hi: 'NAAC (राष्ट्रीय मूल्यांकन एवं प्रत्यायन परिषद) NPE 1986 के अनुसार UGC द्वारा 1994 में स्थापित स्वायत्त निकाय है, मुख्यालय बेंगलुरु। NIRF रैंकिंग शिक्षा मंत्रालय अलग से करता है; तकनीकी कार्यक्रमों का प्रत्यायन NBA करता है; 1987 में AICTE वैधानिक बना था।'
    }
  },
  {
    id: 'p10-q14', unit: 'p10', topic: 'p10-t5', kind: 'practice',
    q: { en: 'An institution is declared a “deemed-to-be university” under which section of the UGC Act, 1956?', hi: 'किसी संस्थान को UGC अधिनियम, 1956 की किस धारा के अंतर्गत “सम-विश्वविद्यालय (Deemed-to-be university)” घोषित किया जाता है?' },
    options: [
      { en: 'Section 2(f)', hi: 'धारा 2(f)' },
      { en: 'Section 3', hi: 'धारा 3' },
      { en: 'Section 12B', hi: 'धारा 12B' },
      { en: 'Section 26', hi: 'धारा 26' }
    ],
    answer: 1,
    explain: {
      en: 'Section 3 allows the Central Government, on UGC’s advice, to declare an institution a deemed-to-be university. Section 2(f) defines/recognises universities, Section 12B relates to eligibility for central grants, and Section 26 empowers UGC to make regulations.',
      hi: 'धारा 3 के अंतर्गत केंद्र सरकार UGC की सलाह पर किसी संस्थान को सम-विश्वविद्यालय घोषित कर सकती है। धारा 2(f) विश्वविद्यालय की परिभाषा/मान्यता, धारा 12B केंद्रीय अनुदान की पात्रता, और धारा 26 UGC को विनियम बनाने का अधिकार देती है।'
    }
  },
  {
    id: 'p10-q15', unit: 'p10', topic: 'p10-t4', kind: 'pyq',
    q: { en: '<b>Assertion (A):</b> Open and distance learning is a non-conventional mode of education.<br><b>Reason (R):</b> It offers flexibility of time, place and pace of learning and does not require regular face-to-face classroom attendance.', hi: '<b>अभिकथन (A):</b> मुक्त एवं दूरस्थ शिक्षा, शिक्षा का गैर-पारंपरिक माध्यम है।<br><b>कारण (R):</b> यह अधिगम के समय, स्थान और गति में लचीलापन देती है और नियमित आमने-सामने कक्षा उपस्थिति की आवश्यकता नहीं होती।' },
    options: [
      { en: 'Both A and R are true and R is the correct explanation of A', hi: 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या है' },
      { en: 'Both A and R are true but R is not the correct explanation of A', hi: 'A और R दोनों सत्य हैं परंतु R, A की सही व्याख्या नहीं है' },
      { en: 'A is true but R is false', hi: 'A सत्य है परंतु R असत्य है' },
      { en: 'A is false but R is true', hi: 'A असत्य है परंतु R सत्य है' }
    ],
    answer: 0,
    explain: {
      en: 'Conventional education means fixed-time, face-to-face classroom teaching. ODL is called non-conventional precisely because it removes these constraints, so R explains A.',
      hi: 'पारंपरिक शिक्षा का अर्थ है निश्चित समय पर आमने-सामने कक्षा-शिक्षण। ODL को गैर-पारंपरिक इसीलिए कहा जाता है कि यह इन बंधनों को हटाती है, अतः R, A की व्याख्या करता है।'
    }
  },
  {
    id: 'p10-q16', unit: 'p10', topic: 'p10-t4', kind: 'practice',
    q: { en: 'Which was the first open university established in India?', hi: 'भारत में स्थापित पहला मुक्त विश्वविद्यालय कौन-सा था?' },
    options: [
      { en: 'Indira Gandhi National Open University', hi: 'इंदिरा गांधी राष्ट्रीय मुक्त विश्वविद्यालय' },
      { en: 'Yashwantrao Chavan Maharashtra Open University', hi: 'यशवंतराव चव्हाण महाराष्ट्र मुक्त विश्वविद्यालय' },
      { en: 'Andhra Pradesh Open University (now Dr. B. R. Ambedkar Open University)', hi: 'आंध्र प्रदेश मुक्त विश्वविद्यालय (अब डॉ. बी. आर. अंबेडकर मुक्त विश्वविद्यालय)' },
      { en: 'Kota Open University (now Vardhman Mahaveer Open University)', hi: 'कोटा मुक्त विश्वविद्यालय (अब वर्धमान महावीर मुक्त विश्वविद्यालय)' }
    ],
    answer: 2,
    explain: {
      en: 'Andhra Pradesh Open University, Hyderabad (1982) was India’s first open university. IGNOU followed in 1985 as the national open university; the Kota and Maharashtra open universities were set up later.',
      hi: 'आंध्र प्रदेश मुक्त विश्वविद्यालय, हैदराबाद (1982) भारत का पहला मुक्त विश्वविद्यालय था। इग्नू 1985 में राष्ट्रीय मुक्त विश्वविद्यालय के रूप में आया; कोटा और महाराष्ट्र के मुक्त विश्वविद्यालय बाद में बने।'
    }
  }
);
