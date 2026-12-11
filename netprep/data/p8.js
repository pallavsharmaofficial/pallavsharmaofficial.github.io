window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p8',
  paper: 1,
  code: 'Unit VIII',
  title: { en: 'Information & Communication Technology (ICT)', hi: 'सूचना एवं संचार प्रौद्योगिकी (ICT)' },
  tier: 2,
  weight: { en: '~5 questions', hi: '~5 प्रश्न' },
  hours: 2,
  overview: {
    en: 'ICT questions are short and factual: full forms of abbreviations, internet and e-mail basics, memory units, number-system conversion, file extensions, and India’s digital initiatives in higher education (SWAYAM, NPTEL, Shodhganga, e-PG Pathshala, NDLI, ABC). A few cover ICT in governance. Pure memory — revise lists twice.',
    hi: 'ICT के प्रश्न छोटे और तथ्यात्मक होते हैं: संक्षिप्ताक्षरों के पूर्ण रूप, इंटरनेट और ई-मेल की मूल बातें, मेमोरी इकाइयाँ, संख्या-पद्धति रूपांतरण, फ़ाइल एक्सटेंशन, और उच्च शिक्षा में भारत की डिजिटल पहलें (SWAYAM, NPTEL, शोधगंगा, ई-पीजी पाठशाला, NDLI, ABC)। कुछ प्रश्न शासन में ICT से आते हैं। यह शुद्ध स्मरण है — सूचियाँ दो बार दोहराएँ।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'SWAYAM portal (swayam.gov.in) — national coordinators', 'INFLIBNET Centre — Shodhganga, e-PG Pathshala pages', 'UGC (Credit Framework for Online Learning Courses through SWAYAM) Regulations, 2021', 'Digital India programme — MeitY'],
  topics: [
    {
      id: 'p8-t1',
      title: { en: 'Computer Basics: Memory, Number Systems, File Extensions', hi: 'कंप्यूटर की मूल बातें: मेमोरी, संख्या पद्धति, फ़ाइल एक्सटेंशन' },
      concept: {
        en: '<p>A computer has <b>input</b> devices (keyboard, mouse, scanner, microphone), the <b>CPU</b> (ALU for calculation and logic + Control Unit + registers), <b>memory</b>, and <b>output</b> devices (monitor, printer, speaker).</p><p><b>Primary memory</b>: <b>RAM</b> — volatile, read/write, holds running programs; <b>ROM</b> — non-volatile, stores firmware such as BIOS; <b>Cache</b> — very fast memory between CPU and RAM. <b>Secondary memory</b>: hard disk, SSD, pen drive, CD/DVD — non-volatile, large.</p><p><b>Units</b>: 1 bit (0/1); 4 bits = 1 nibble; 8 bits = 1 byte; 1 KB = 1024 bytes; then MB, GB, TB, PB, EB, ZB, YB — each 1024 times the previous.</p><p><b>Number systems</b>: binary (base 2), octal (base 8), decimal (base 10), hexadecimal (base 16: 0–9, A=10 … F=15). Decimal → binary: divide repeatedly by 2 and read remainders bottom-up. Binary → decimal: add place values (1, 2, 4, 8, 16, 32…). Binary → octal: group 3 bits; binary → hex: group 4 bits.</p><p><b>Software</b>: system software (operating systems — Windows, Linux, macOS, Android) and application software (MS Word, browsers). Open-source example: Linux.</p>',
        hi: '<p>कंप्यूटर में <b>इनपुट</b> उपकरण (कीबोर्ड, माउस, स्कैनर, माइक्रोफ़ोन), <b>CPU</b> (गणना व तर्क हेतु ALU + नियंत्रण इकाई + रजिस्टर), <b>मेमोरी</b>, और <b>आउटपुट</b> उपकरण (मॉनिटर, प्रिंटर, स्पीकर) होते हैं।</p><p><b>प्राथमिक मेमोरी</b>: <b>RAM</b> — अस्थायी (Volatile), पढ़ना/लिखना, चल रहे प्रोग्राम रखती है; <b>ROM</b> — स्थायी (Non-volatile), BIOS जैसा फ़र्मवेयर रखती है; <b>कैश (Cache)</b> — CPU और RAM के बीच अति तीव्र मेमोरी। <b>द्वितीयक मेमोरी</b>: हार्ड डिस्क, SSD, पेन ड्राइव, CD/DVD — स्थायी, बड़ी क्षमता।</p><p><b>इकाइयाँ</b>: 1 बिट (0/1); 4 बिट = 1 निबल; 8 बिट = 1 बाइट; 1 KB = 1024 बाइट; फिर MB, GB, TB, PB, EB, ZB, YB — प्रत्येक पिछले का 1024 गुना।</p><p><b>संख्या पद्धतियाँ</b>: द्विआधारी/बाइनरी (आधार 2), अष्टक/ऑक्टल (आधार 8), दशमलव (आधार 10), षोडशआधारी/हेक्साडेसिमल (आधार 16: 0–9, A=10 … F=15)। दशमलव → बाइनरी: बार-बार 2 से भाग देकर शेषफल नीचे से ऊपर पढ़ें। बाइनरी → दशमलव: स्थानीय मान (1, 2, 4, 8, 16, 32…) जोड़ें। बाइनरी → ऑक्टल: 3-3 बिट के समूह; बाइनरी → हेक्स: 4-4 बिट के समूह।</p><p><b>सॉफ़्टवेयर</b>: सिस्टम सॉफ़्टवेयर (ऑपरेटिंग सिस्टम — Windows, Linux, macOS, Android) और एप्लिकेशन सॉफ़्टवेयर (MS Word, ब्राउज़र)। ओपन-सोर्स का उदाहरण: Linux।</p>'
      },
      keyPoints: [
        { en: '(25)₁₀ = (11001)₂; (101101)₂ = (45)₁₀ = (55)₈ = (2D)₁₆; (FF)₁₆ = (255)₁₀; (17)₈ = (15)₁₀.', hi: '(25)₁₀ = (11001)₂; (101101)₂ = (45)₁₀ = (55)₈ = (2D)₁₆; (FF)₁₆ = (255)₁₀; (17)₈ = (15)₁₀।' },
        { en: 'RAM is volatile (data lost when power is off); ROM is non-volatile.', hi: 'RAM अस्थायी है (बिजली जाने पर डेटा मिट जाता है); ROM स्थायी है।' },
        { en: 'Speed order: Registers > Cache > RAM > Secondary storage.', hi: 'गति क्रम: रजिस्टर > कैश > RAM > द्वितीयक भंडारण।' },
        { en: '1 byte = 8 bits; 1 nibble = 4 bits; 1 KB = 1024 bytes = 2¹⁰ bytes.', hi: '1 बाइट = 8 बिट; 1 निबल = 4 बिट; 1 KB = 1024 बाइट = 2¹⁰ बाइट।' },
        { en: 'Ascending order: KB < MB < GB < TB < PB < EB < ZB < YB.', hi: 'आरोही क्रम: KB < MB < GB < TB < PB < EB < ZB < YB।' },
        { en: 'File extensions: .docx (Word), .xlsx (Excel spreadsheet), .pptx (PowerPoint), .pdf (portable document), .jpg/.png/.gif (images), .mp3 (audio), .mp4 (video), .html (web page), .exe (executable), .zip (compressed), .csv (comma-separated values).', hi: 'फ़ाइल एक्सटेंशन: .docx (वर्ड), .xlsx (एक्सेल स्प्रेडशीट), .pptx (पावरपॉइंट), .pdf (पोर्टेबल दस्तावेज़), .jpg/.png/.gif (चित्र), .mp3 (ऑडियो), .mp4 (वीडियो), .html (वेब पेज), .exe (निष्पादन योग्य), .zip (संपीड़ित), .csv (अल्पविराम-पृथक मान)।' },
        { en: 'ASCII is a 7-bit code (128 characters); Unicode can represent the scripts of all languages, including Devanagari.', hi: 'ASCII 7-बिट कोड है (128 वर्ण); यूनिकोड देवनागरी सहित सभी भाषाओं की लिपियाँ दर्शा सकता है।' }
      ],
      example: {
        en: 'Convert 25 to binary: 25÷2 = 12 r1, 12÷2 = 6 r0, 6÷2 = 3 r0, 3÷2 = 1 r1, 1÷2 = 0 r1 → read upward: 11001.',
        hi: '25 को बाइनरी में बदलें: 25÷2 = 12 शेष 1, 12÷2 = 6 शेष 0, 6÷2 = 3 शेष 0, 3÷2 = 1 शेष 1, 1÷2 = 0 शेष 1 → नीचे से ऊपर पढ़ें: 11001।'
      },
      table: {
        title: 'Number system quick table',
        head: ['Decimal', 'Binary', 'Octal', 'Hex'],
        rows: [
          ['8', '1000', '10', '8'],
          ['10', '1010', '12', 'A'],
          ['15', '1111', '17', 'F'],
          ['16', '10000', '20', '10'],
          ['45', '101101', '55', '2D'],
          ['255', '11111111', '377', 'FF']
        ]
      },
      trick: {
        en: 'Memory ladder “King Mohan Gave Ten Pens Every Zero Year” — Kilo, Mega, Giga, Tera, Peta, Exa, Zetta, Yotta.',
        hi: 'मेमोरी सीढ़ी “King Mohan Gave Ten Pens Every Zero Year” — किलो, मेगा, गीगा, टेरा, पेटा, एक्सा, ज़ेटा, योटा।'
      },
      mindmap: {
        label: 'Computer basics',
        children: [
          { label: 'Hardware', children: [{ label: 'Input / CPU / Output' }, { label: 'ALU + CU' }] },
          { label: 'Memory', children: [{ label: 'RAM (volatile), ROM' }, { label: 'Cache; secondary' }, { label: 'bit → byte → KB…YB' }] },
          { label: 'Number systems', children: [{ label: 'Base 2, 8, 10, 16' }] },
          { label: 'Software', children: [{ label: 'System vs application' }] }
        ]
      },
      asked: {
        en: 'Asked as: convert a number between bases, arrange memory units, volatile vs non-volatile memory, and match file extensions with file types.',
        hi: 'ऐसे पूछा जाता है: संख्या को एक आधार से दूसरे में बदलना, मेमोरी इकाइयों का क्रम, अस्थायी बनाम स्थायी मेमोरी, और फ़ाइल एक्सटेंशन का प्रकार से मिलान।'
      }
    },
    {
      id: 'p8-t2',
      title: { en: 'Internet, Intranet, E-mail, Conferencing & Abbreviations', hi: 'इंटरनेट, इंट्रानेट, ई-मेल, कॉन्फ़्रेंसिंग एवं संक्षिप्ताक्षर' },
      concept: {
        en: '<p>The <b>Internet</b> is a global network of networks using the <b>TCP/IP</b> protocol suite. It grew from <b>ARPANET</b> (USA, 1969). The <b>World Wide Web</b> (invented by Tim Berners-Lee at CERN, 1989) is a service on the internet made of web pages linked by hyperlinks and accessed with a browser through <b>HTTP/HTTPS</b>.</p><p><b>Intranet</b>: a private network of an organisation using internet technology, accessible only to its members. <b>Extranet</b>: an intranet partly opened to selected outsiders (suppliers, partners).</p><p><b>E-mail</b>: address format user@domain. <b>SMTP</b> sends mail; <b>POP3</b> and <b>IMAP</b> receive mail (IMAP keeps mail synced on the server). <b>CC</b> = carbon copy (visible to all); <b>BCC</b> = blind carbon copy (hidden from other recipients). Attachments, spam (unwanted bulk mail), phishing (fraud mail to steal details).</p><p><b>Audio/video conferencing</b>: real-time communication over networks using <b>VoIP</b> (Voice over Internet Protocol); webinars and virtual classrooms are built on this.</p><p><b>Networks by size</b>: PAN < LAN < MAN < WAN. <b>IP address</b>: IPv4 is 32-bit, IPv6 is 128-bit. <b>DNS</b> converts domain names into IP addresses.</p>',
        hi: '<p><b>इंटरनेट</b> नेटवर्कों का वैश्विक नेटवर्क है जो <b>TCP/IP</b> प्रोटोकॉल समूह पर चलता है। इसका विकास <b>ARPANET</b> (अमेरिका, 1969) से हुआ। <b>वर्ल्ड वाइड वेब (WWW)</b> (टिम बर्नर्स-ली, CERN, 1989) इंटरनेट पर एक सेवा है — हाइपरलिंक से जुड़े वेब पेज, जिन्हें ब्राउज़र द्वारा <b>HTTP/HTTPS</b> से देखा जाता है।</p><p><b>इंट्रानेट</b>: किसी संगठन का निजी नेटवर्क जो इंटरनेट तकनीक पर चलता है, केवल सदस्यों के लिए। <b>एक्स्ट्रानेट</b>: इंट्रानेट जिसे चुने हुए बाहरी लोगों (आपूर्तिकर्ता, साझेदार) के लिए आंशिक रूप से खोला गया हो।</p><p><b>ई-मेल</b>: पते का प्रारूप user@domain। <b>SMTP</b> मेल भेजता है; <b>POP3</b> और <b>IMAP</b> मेल प्राप्त करते हैं (IMAP सर्वर पर मेल समकालिक रखता है)। <b>CC</b> = कार्बन कॉपी (सबको दिखती है); <b>BCC</b> = ब्लाइंड कार्बन कॉपी (अन्य प्राप्तकर्ताओं से छिपी)। संलग्नक (Attachment), स्पैम (अवांछित थोक मेल), फ़िशिंग (जानकारी चुराने हेतु धोखाधड़ी मेल)।</p><p><b>ऑडियो/वीडियो कॉन्फ़्रेंसिंग</b>: नेटवर्क पर वास्तविक-समय संचार, जो <b>VoIP</b> (वॉयस ओवर इंटरनेट प्रोटोकॉल) पर आधारित है; वेबिनार और आभासी कक्षाएँ इसी पर बनती हैं।</p><p><b>आकार के अनुसार नेटवर्क</b>: PAN < LAN < MAN < WAN। <b>IP पता</b>: IPv4 32-बिट, IPv6 128-बिट। <b>DNS</b> डोमेन नाम को IP पते में बदलता है।</p>'
      },
      keyPoints: [
        { en: 'Internet ≠ WWW: the web is one service on the internet (others: e-mail, FTP, VoIP).', hi: 'इंटरनेट ≠ WWW: वेब इंटरनेट की एक सेवा है (अन्य: ई-मेल, FTP, VoIP)।' },
        { en: 'First networked e-mail: Ray Tomlinson (1971), who introduced the @ sign.', hi: 'पहला नेटवर्क ई-मेल: रे टॉमलिंसन (1971), जिन्होंने @ चिह्न का प्रयोग शुरू किया।' },
        { en: 'SMTP = sending; POP3/IMAP = receiving; FTP = file transfer; HTTP = web pages; HTTPS = secure HTTP (SSL/TLS).', hi: 'SMTP = भेजना; POP3/IMAP = प्राप्त करना; FTP = फ़ाइल स्थानांतरण; HTTP = वेब पेज; HTTPS = सुरक्षित HTTP (SSL/TLS)।' },
        { en: 'URL = Uniform Resource Locator; HTML = HyperText Markup Language; ISP = Internet Service Provider.', hi: 'URL = यूनिफ़ॉर्म रिसोर्स लोकेटर; HTML = हाइपरटेक्स्ट मार्कअप लैंग्वेज; ISP = इंटरनेट सेवा प्रदाता।' },
        { en: 'BCC recipients are hidden from all other recipients.', hi: 'BCC प्राप्तकर्ता अन्य सभी प्राप्तकर्ताओं से छिपे रहते हैं।' },
        { en: 'Intranet is private and restricted; internet is public and global.', hi: 'इंट्रानेट निजी और सीमित है; इंटरनेट सार्वजनिक और वैश्विक है।' },
        { en: 'Other common terms: Wi-Fi (wireless LAN), Bluetooth (short-range PAN), MOOC (Massive Open Online Course), LMS (Learning Management System), cloud computing (SaaS, PaaS, IaaS).', hi: 'अन्य सामान्य शब्द: Wi-Fi (वायरलेस LAN), ब्लूटूथ (अल्प-दूरी PAN), MOOC (मैसिव ओपन ऑनलाइन कोर्स), LMS (लर्निंग मैनेजमेंट सिस्टम), क्लाउड कंप्यूटिंग (SaaS, PaaS, IaaS)।' }
      ],
      example: {
        en: 'A university’s internal portal for staff leave and salary slips is an intranet; its public website is on the internet; online PhD viva via video conferencing uses VoIP.',
        hi: 'विश्वविद्यालय का कर्मचारी अवकाश और वेतन-पर्ची वाला आंतरिक पोर्टल इंट्रानेट है; उसकी सार्वजनिक वेबसाइट इंटरनेट पर है; वीडियो कॉन्फ़्रेंसिंग से ऑनलाइन PhD मौखिकी VoIP का उपयोग करती है।'
      },
      table: {
        title: 'Must-know abbreviations',
        head: ['Abbreviation', 'Full form'],
        rows: [
          ['TCP/IP', 'Transmission Control Protocol / Internet Protocol'],
          ['HTTP(S)', 'HyperText Transfer Protocol (Secure)'],
          ['FTP', 'File Transfer Protocol'],
          ['SMTP', 'Simple Mail Transfer Protocol'],
          ['POP3', 'Post Office Protocol version 3'],
          ['IMAP', 'Internet Message Access Protocol'],
          ['DNS', 'Domain Name System'],
          ['VoIP', 'Voice over Internet Protocol'],
          ['LAN / MAN / WAN', 'Local / Metropolitan / Wide Area Network'],
          ['BIOS', 'Basic Input Output System'],
          ['USB', 'Universal Serial Bus'],
          ['JPEG', 'Joint Photographic Experts Group'],
          ['PDF', 'Portable Document Format'],
          ['GIF', 'Graphics Interchange Format']
        ]
      },
      trick: {
        en: '“S for Send”: SMTP sends; “P for Pick-up”: POP picks up mail. Network size “PLMW” — Personal, Local, Metropolitan, Wide.',
        hi: '“S = Send (भेजना)”: SMTP भेजता है; “P = Pick-up (उठाना)”: POP मेल उठाता है। नेटवर्क आकार “PLMW” — Personal, Local, Metropolitan, Wide।'
      },
      mindmap: {
        label: 'Networks & communication',
        children: [
          { label: 'Internet', children: [{ label: 'ARPANET 1969' }, { label: 'TCP/IP, DNS' }, { label: 'WWW 1989 — HTTP' }] },
          { label: 'Intranet / Extranet' },
          { label: 'E-mail', children: [{ label: 'SMTP send' }, { label: 'POP3/IMAP receive' }, { label: 'CC / BCC' }] },
          { label: 'Conferencing', children: [{ label: 'VoIP, webinars' }] }
        ]
      },
      asked: {
        en: 'Asked as: full form of an abbreviation, match protocol with function, CC vs BCC, internet vs intranet (often as Assertion–Reason).',
        hi: 'ऐसे पूछा जाता है: संक्षिप्ताक्षर का पूर्ण रूप, प्रोटोकॉल और कार्य का मिलान, CC बनाम BCC, इंटरनेट बनाम इंट्रानेट (प्रायः अभिकथन–कारण रूप में)।'
      }
    },
    {
      id: 'p8-t3',
      title: { en: 'Digital Initiatives in Higher Education', hi: 'उच्च शिक्षा में डिजिटल पहलें' },
      concept: {
        en: '<ul><li><b>SWAYAM</b> (Study Webs of Active-Learning for Young Aspiring Minds): Government of India’s MOOC platform, launched in July 2017, courses from Class 9 to PG, free to learn. Under UGC regulations (2021) a student can earn up to 40% of the courses of a semester through SWAYAM. National coordinators: AICTE (self-paced/international), NPTEL (engineering), UGC (non-technology PG), CEC (non-technology UG), NCERT and NIOS (school), IGNOU (out-of-school/diploma), IIM Bangalore (management), NITTTR (teacher training).</li><li><b>SWAYAM Prabha</b>: educational TV channels through DTH.</li><li><b>NPTEL</b> (National Programme on Technology Enhanced Learning): joint initiative of the IITs and IISc for engineering and science courses.</li><li><b>NDLI</b> (National Digital Library of India): a single-window digital library developed by IIT Kharagpur.</li><li><b>INFLIBNET</b> (Information and Library Network) Centre, Gandhinagar: an inter-university centre of UGC. It runs <b>Shodhganga</b> (repository of Indian PhD theses), <b>Shodhgangotri</b> (synopses of ongoing research), <b>e-ShodhSindhu</b> (e-journal consortium), <b>Vidwan</b> (database of experts) and hosts <b>e-PG Pathshala</b>.</li><li><b>e-PG Pathshala</b>: UGC’s e-content for postgraduate subjects, under the National Mission on Education through ICT (NME-ICT).</li><li><b>NAD</b> (National Academic Depository): online store of academic awards (degrees, mark-sheets), linked with DigiLocker.</li><li><b>ABC</b> (Academic Bank of Credits): digital bank that stores credits earned by students, enabling multiple entry–exit under NEP 2020.</li><li>Other: <b>Spoken Tutorial</b> (IIT Bombay, software training), <b>Virtual Labs</b>, <b>DIKSHA</b> (school teachers’ platform), <b>PM eVidya</b>.</li></ul>',
        hi: '<ul><li><b>स्वयं (SWAYAM)</b> (Study Webs of Active-Learning for Young Aspiring Minds): भारत सरकार का MOOC मंच, जुलाई 2017 में आरंभ, कक्षा 9 से स्नातकोत्तर तक के निःशुल्क पाठ्यक्रम। UGC विनियम (2021) के अनुसार विद्यार्थी एक सेमेस्टर के 40% तक पाठ्यक्रम SWAYAM से कर सकता है। राष्ट्रीय समन्वयक: AICTE (स्व-गति/अंतरराष्ट्रीय), NPTEL (अभियांत्रिकी), UGC (गैर-तकनीकी स्नातकोत्तर), CEC (गैर-तकनीकी स्नातक), NCERT और NIOS (विद्यालय), IGNOU (विद्यालय से बाहर/डिप्लोमा), IIM बेंगलुरु (प्रबंधन), NITTTR (शिक्षक प्रशिक्षण)।</li><li><b>स्वयं प्रभा</b>: DTH द्वारा शैक्षिक टीवी चैनल।</li><li><b>NPTEL</b> (प्रौद्योगिकी संवर्धित शिक्षा पर राष्ट्रीय कार्यक्रम): IITs और IISc की संयुक्त पहल, अभियांत्रिकी व विज्ञान पाठ्यक्रम।</li><li><b>NDLI</b> (भारतीय राष्ट्रीय डिजिटल पुस्तकालय): IIT खड़गपुर द्वारा विकसित एकल-खिड़की डिजिटल पुस्तकालय।</li><li><b>INFLIBNET</b> (सूचना एवं पुस्तकालय नेटवर्क) केंद्र, गांधीनगर: UGC का अंतर-विश्वविद्यालय केंद्र। यह <b>शोधगंगा</b> (भारतीय PhD शोध-प्रबंधों का भंडार), <b>शोधगंगोत्री</b> (चल रहे शोध के सारांश/सिनॉप्सिस), <b>ई-शोधसिंधु</b> (ई-जर्नल संघ), <b>विद्वान</b> (विशेषज्ञ डेटाबेस) चलाता है और <b>ई-पीजी पाठशाला</b> का होस्ट है।</li><li><b>ई-पीजी पाठशाला</b>: स्नातकोत्तर विषयों हेतु UGC की ई-सामग्री, ICT के माध्यम से शिक्षा पर राष्ट्रीय मिशन (NME-ICT) के अंतर्गत।</li><li><b>NAD</b> (राष्ट्रीय शैक्षणिक निक्षेपागार): शैक्षणिक पुरस्कारों (डिग्री, अंकपत्र) का ऑनलाइन भंडार, डिजिलॉकर से जुड़ा।</li><li><b>ABC</b> (एकेडमिक बैंक ऑफ़ क्रेडिट्स): विद्यार्थियों द्वारा अर्जित क्रेडिट संग्रहित करने वाला डिजिटल बैंक, जो NEP 2020 के अंतर्गत बहु-प्रवेश–निकास संभव बनाता है।</li><li>अन्य: <b>स्पोकन ट्यूटोरियल</b> (IIT बॉम्बे, सॉफ़्टवेयर प्रशिक्षण), <b>वर्चुअल लैब्स</b>, <b>दीक्षा (DIKSHA)</b> (विद्यालय शिक्षकों का मंच), <b>पीएम ई-विद्या</b>।</li></ul>'
      },
      keyPoints: [
        { en: 'Shodhganga = completed PhD theses; Shodhgangotri = synopses; both run by INFLIBNET.', hi: 'शोधगंगा = पूर्ण PhD शोध-प्रबंध; शोधगंगोत्री = सिनॉप्सिस; दोनों INFLIBNET द्वारा।' },
        { en: 'INFLIBNET Centre is located at Gandhinagar (Gujarat) and is an inter-university centre of UGC.', hi: 'INFLIBNET केंद्र गांधीनगर (गुजरात) में है और UGC का अंतर-विश्वविद्यालय केंद्र है।' },
        { en: 'NDLI is developed and hosted by IIT Kharagpur.', hi: 'NDLI, IIT खड़गपुर द्वारा विकसित एवं संचालित है।' },
        { en: 'NPTEL = IITs + IISc; it is SWAYAM’s coordinator for engineering.', hi: 'NPTEL = IITs + IISc; यह अभियांत्रिकी हेतु SWAYAM का समन्वयक है।' },
        { en: 'SWAYAM coordinators: UGC → non-tech PG; CEC → non-tech UG; NCERT/NIOS → school; IGNOU → out-of-school; IIMB → management; NITTTR → teacher training; AICTE → self-paced.', hi: 'SWAYAM समन्वयक: UGC → गैर-तकनीकी PG; CEC → गैर-तकनीकी UG; NCERT/NIOS → विद्यालय; IGNOU → विद्यालय से बाहर; IIMB → प्रबंधन; NITTTR → शिक्षक प्रशिक्षण; AICTE → स्व-गति।' },
        { en: 'NAD stores degrees digitally; ABC stores credits — do not confuse.', hi: 'NAD डिग्रियाँ डिजिटल रूप में रखता है; ABC क्रेडिट रखता है — भ्रमित न हों।' },
        { en: 'e-PG Pathshala is a UGC initiative under NME-ICT, not an NCERT initiative.', hi: 'ई-पीजी पाठशाला NME-ICT के अंतर्गत UGC की पहल है, NCERT की नहीं।' }
      ],
      example: {
        en: 'An MSc Geography student can take a SWAYAM course coordinated by UGC on remote sensing, transfer the credits to her university, read theses on Shodhganga and keep her degree in DigiLocker via NAD.',
        hi: 'MSc भूगोल की छात्रा UGC-समन्वित SWAYAM पाठ्यक्रम (सुदूर संवेदन) कर सकती है, उसके क्रेडिट अपने विश्वविद्यालय में स्थानांतरित कर सकती है, शोधगंगा पर शोध-प्रबंध पढ़ सकती है और NAD द्वारा अपनी डिग्री डिजिलॉकर में रख सकती है।'
      },
      table: {
        title: 'Digital initiatives at a glance',
        head: ['Initiative', 'What it is', 'Run by'],
        rows: [
          ['SWAYAM', 'MOOC platform (Class 9–PG)', 'Ministry of Education + 9 coordinators'],
          ['SWAYAM Prabha', 'DTH educational TV channels', 'Ministry of Education'],
          ['NPTEL', 'Engineering & science courses', 'IITs + IISc'],
          ['NDLI', 'National digital library', 'IIT Kharagpur'],
          ['Shodhganga', 'Repository of PhD theses', 'INFLIBNET'],
          ['Shodhgangotri', 'Repository of synopses', 'INFLIBNET'],
          ['e-ShodhSindhu', 'E-resources consortium', 'INFLIBNET'],
          ['e-PG Pathshala', 'PG e-content', 'UGC (via INFLIBNET), NME-ICT'],
          ['NAD', 'Digital degrees / mark-sheets', 'With DigiLocker'],
          ['ABC', 'Credit bank for multiple entry–exit', 'UGC / NEP 2020']
        ]
      },
      trick: {
        en: '“Ganga flows from Gangotri”: Shodhgangotri (synopsis — the beginning) → Shodhganga (full thesis — the river).',
        hi: '“गंगा गंगोत्री से निकलती है”: शोधगंगोत्री (सिनॉप्सिस — आरंभ) → शोधगंगा (पूर्ण शोध-प्रबंध — नदी)।'
      },
      mindmap: {
        label: 'Digital HE initiatives',
        children: [
          { label: 'Courses', children: [{ label: 'SWAYAM (MOOCs)' }, { label: 'NPTEL' }, { label: 'SWAYAM Prabha (TV)' }, { label: 'e-PG Pathshala' }] },
          { label: 'Libraries', children: [{ label: 'NDLI (IIT KGP)' }, { label: 'Shodhganga, Shodhgangotri' }, { label: 'e-ShodhSindhu' }] },
          { label: 'Records', children: [{ label: 'NAD + DigiLocker' }, { label: 'ABC (credits)' }] }
        ]
      },
      asked: {
        en: 'Very common: match initiative with purpose/agency, SWAYAM coordinators, “Shodhganga is a repository of…”, and “which is NOT correctly matched”.',
        hi: 'बहुत सामान्य: पहल का उद्देश्य/संस्था से मिलान, SWAYAM समन्वयक, “शोधगंगा किसका भंडार है…”, और “कौन-सा सही सुमेलित नहीं है”।'
      }
    },
    {
      id: 'p8-t4',
      title: { en: 'ICT and Governance', hi: 'ICT एवं शासन' },
      concept: {
        en: '<p><b>E-governance</b> means using ICT to deliver government services, exchange information and make administration transparent and efficient. Models: <b>G2C</b> (Government to Citizen — e.g., online certificates), <b>G2B</b> (Government to Business — e.g., GST portal, e-procurement), <b>G2G</b> (between government departments), <b>G2E</b> (Government to Employees).</p><p><b>India</b>: Information Technology Act, 2000 (legal recognition of electronic records and digital signatures; amended 2008); National e-Governance Plan (NeGP), 2006, with Mission Mode Projects; <b>Digital India</b> programme launched on 1 July 2015 with three vision areas — digital infrastructure as a utility to every citizen, governance and services on demand, and digital empowerment of citizens.</p><p>Platforms: <b>DigiLocker</b> (digital documents), <b>UMANG</b> (single app for many government services), <b>Aadhaar</b> (unique ID by UIDAI), <b>Common Service Centres</b> (village-level access points), <b>BHIM-UPI</b> (digital payments), <b>e-Hospital</b>, <b>GeM</b> (Government e-Marketplace).</p><p>Benefits: transparency, speed, less corruption, wider reach. Challenges: digital divide, cyber security, privacy, digital literacy.</p>',
        hi: '<p><b>ई-शासन (E-governance)</b> का अर्थ है सरकारी सेवाएँ देने, सूचना आदान-प्रदान और प्रशासन को पारदर्शी व कुशल बनाने के लिए ICT का उपयोग। मॉडल: <b>G2C</b> (सरकार से नागरिक — जैसे ऑनलाइन प्रमाण-पत्र), <b>G2B</b> (सरकार से व्यवसाय — जैसे GST पोर्टल, ई-प्रोक्योरमेंट), <b>G2G</b> (सरकारी विभागों के बीच), <b>G2E</b> (सरकार से कर्मचारी)।</p><p><b>भारत</b>: सूचना प्रौद्योगिकी अधिनियम, 2000 (इलेक्ट्रॉनिक अभिलेख और डिजिटल हस्ताक्षर को कानूनी मान्यता; 2008 में संशोधित); राष्ट्रीय ई-शासन योजना (NeGP), 2006, मिशन मोड परियोजनाओं सहित; <b>डिजिटल इंडिया</b> कार्यक्रम 1 जुलाई 2015 को आरंभ, तीन दृष्टि-क्षेत्र — हर नागरिक के लिए उपयोगिता के रूप में डिजिटल अवसंरचना, माँग पर शासन और सेवाएँ, नागरिकों का डिजिटल सशक्तीकरण।</p><p>मंच: <b>डिजिलॉकर</b> (डिजिटल दस्तावेज़), <b>उमंग (UMANG)</b> (अनेक सरकारी सेवाओं का एक ऐप), <b>आधार</b> (UIDAI द्वारा विशिष्ट पहचान), <b>सामान्य सेवा केंद्र (CSC)</b> (ग्राम-स्तरीय पहुँच बिंदु), <b>भीम-UPI</b> (डिजिटल भुगतान), <b>ई-हॉस्पिटल</b>, <b>GeM</b> (सरकारी ई-मार्केटप्लेस)।</p><p>लाभ: पारदर्शिता, गति, भ्रष्टाचार में कमी, व्यापक पहुँच। चुनौतियाँ: डिजिटल विभाजन, साइबर सुरक्षा, निजता, डिजिटल साक्षरता।</p>'
      },
      keyPoints: [
        { en: 'Digital India was launched on 1 July 2015.', hi: 'डिजिटल इंडिया 1 जुलाई 2015 को आरंभ हुआ।' },
        { en: 'IT Act 2000 gives legal validity to electronic records and digital signatures.', hi: 'IT अधिनियम 2000 इलेक्ट्रॉनिक अभिलेखों और डिजिटल हस्ताक्षरों को कानूनी मान्यता देता है।' },
        { en: 'G2C example: online passport, birth certificate; G2B: GST filing, e-tendering; G2G: inter-department file systems.', hi: 'G2C उदाहरण: ऑनलाइन पासपोर्ट, जन्म प्रमाण-पत्र; G2B: GST भरना, ई-टेंडरिंग; G2G: विभागों के बीच फ़ाइल प्रणाली।' },
        { en: 'UMANG = Unified Mobile Application for New-age Governance.', hi: 'UMANG = Unified Mobile Application for New-age Governance (नए युग के शासन हेतु एकीकृत मोबाइल ऐप)।' },
        { en: 'Aadhaar is issued by UIDAI (Unique Identification Authority of India).', hi: 'आधार UIDAI (भारतीय विशिष्ट पहचान प्राधिकरण) द्वारा जारी किया जाता है।' },
        { en: 'Common Service Centres deliver e-services in rural areas.', hi: 'सामान्य सेवा केंद्र ग्रामीण क्षेत्रों में ई-सेवाएँ पहुँचाते हैं।' }
      ],
      example: {
        en: 'A farmer receives PM-KISAN money directly into an Aadhaar-linked bank account (DBT) and downloads land records from the state portal — G2C e-governance.',
        hi: 'किसान को PM-KISAN की राशि सीधे आधार-लिंक्ड बैंक खाते में (DBT) मिलती है और वह राज्य पोर्टल से भू-अभिलेख डाउनलोड करता है — यह G2C ई-शासन है।'
      },
      trick: {
        en: 'Digital India date = “1-7-15” — 1 July 2015; IT Act = 2000 (start of the millennium).',
        hi: 'डिजिटल इंडिया तिथि = “1-7-15” — 1 जुलाई 2015; IT अधिनियम = 2000 (सहस्राब्दी का आरंभ)।'
      },
      mindmap: {
        label: 'ICT & Governance',
        children: [
          { label: 'Models', children: [{ label: 'G2C, G2B, G2G, G2E' }] },
          { label: 'Laws & plans', children: [{ label: 'IT Act 2000' }, { label: 'NeGP 2006' }, { label: 'Digital India 2015' }] },
          { label: 'Platforms', children: [{ label: 'DigiLocker, UMANG' }, { label: 'Aadhaar, CSC, UPI' }] },
          { label: 'Challenges', children: [{ label: 'Digital divide, privacy, cyber security' }] }
        ]
      },
      asked: {
        en: 'Asked as: identify G2C/G2B examples, full forms (UMANG, UIDAI), and statements about Digital India and the IT Act.',
        hi: 'ऐसे पूछा जाता है: G2C/G2B उदाहरण पहचानना, पूर्ण रूप (UMANG, UIDAI), और डिजिटल इंडिया व IT अधिनियम से संबंधित कथन।'
      }
    }
  ]
});

window.NETDATA.questions.push(
  {
    id: 'p8-q1', unit: 'p8', topic: 'p8-t1', kind: 'pyq',
    q: { en: 'The binary number (101101)₂ is equal to which decimal number?', hi: 'द्विआधारी संख्या (101101)₂ किस दशमलव संख्या के बराबर है?' },
    options: ['43', '45', '47', '55'],
    answer: 1,
    explain: {
      en: '101101 = 32 + 0 + 8 + 4 + 0 + 1 = 45. 55 is its octal form (101 101 → 5 5), not decimal; 43 and 47 come from mis-adding place values.',
      hi: '101101 = 32 + 0 + 8 + 4 + 0 + 1 = 45। 55 इसका ऑक्टल रूप है (101 101 → 5 5), दशमलव नहीं; 43 और 47 स्थानीय मान गलत जोड़ने से आते हैं।'
    }
  },
  {
    id: 'p8-q2', unit: 'p8', topic: 'p8-t1', kind: 'pyq',
    q: { en: 'What is the binary equivalent of the decimal number 25?', hi: 'दशमलव संख्या 25 का द्विआधारी (Binary) समतुल्य क्या है?' },
    options: ['11011', '10011', '11001', '10101'],
    answer: 2,
    explain: {
      en: '25 = 16 + 8 + 1 → 11001. 11011 = 27, 10011 = 19, 10101 = 21.',
      hi: '25 = 16 + 8 + 1 → 11001। 11011 = 27, 10011 = 19, 10101 = 21।'
    }
  },
  {
    id: 'p8-q3', unit: 'p8', topic: 'p8-t1', kind: 'practice',
    q: { en: 'The hexadecimal number (FF)₁₆ equals which decimal number?', hi: 'षोडशआधारी संख्या (FF)₁₆ किस दशमलव संख्या के बराबर है?' },
    options: ['255', '256', '240', '225'],
    answer: 0,
    explain: {
      en: 'F = 15, so FF = 15 × 16 + 15 = 240 + 15 = 255. 256 is 16² (= 100 in hex); 240 is F0.',
      hi: 'F = 15, अतः FF = 15 × 16 + 15 = 240 + 15 = 255। 256, 16² है (हेक्स में 100); 240, F0 है।'
    }
  },
  {
    id: 'p8-q4', unit: 'p8', topic: 'p8-t1', kind: 'pyq',
    q: { en: 'Arrange the following units of memory in ascending order:<br>(A) Terabyte (B) Megabyte (C) Petabyte (D) Kilobyte (E) Gigabyte', hi: 'मेमोरी की निम्न इकाइयों को आरोही क्रम में लगाइए:<br>(A) टेराबाइट (B) मेगाबाइट (C) पेटाबाइट (D) किलोबाइट (E) गीगाबाइट' },
    options: [
      'D, B, A, E, C',
      'B, D, E, A, C',
      'D, E, B, A, C',
      'D, B, E, A, C'
    ],
    answer: 3,
    explain: {
      en: 'KB < MB < GB < TB < PB, i.e., D, B, E, A, C. The other sequences misplace GB/TB or KB/MB.',
      hi: 'KB < MB < GB < TB < PB, अर्थात D, B, E, A, C। अन्य क्रमों में GB/TB या KB/MB गलत स्थान पर हैं।'
    }
  },
  {
    id: 'p8-q5', unit: 'p8', topic: 'p8-t1', kind: 'practice',
    q: { en: 'Which of the following memories is volatile?', hi: 'निम्नलिखित में से कौन-सी मेमोरी अस्थायी (Volatile) है?' },
    options: [
      { en: 'ROM', hi: 'ROM' },
      { en: 'Hard disk', hi: 'हार्ड डिस्क' },
      { en: 'Pen drive', hi: 'पेन ड्राइव' },
      { en: 'RAM', hi: 'RAM' }
    ],
    answer: 3,
    explain: {
      en: 'RAM loses its contents when power is switched off. ROM, hard disk and pen drive (flash memory) retain data without power.',
      hi: 'बिजली बंद होने पर RAM की सामग्री मिट जाती है। ROM, हार्ड डिस्क और पेन ड्राइव (फ़्लैश मेमोरी) बिना बिजली के भी डेटा रखते हैं।'
    }
  },
  {
    id: 'p8-q6', unit: 'p8', topic: 'p8-t2', kind: 'pyq',
    q: { en: 'Match List-I (Protocol) with List-II (Function):<br>List-I: (A) SMTP (B) POP3 (C) FTP (D) HTTP<br>List-II: (I) Transfer of web pages (II) Transfer of files (III) Receiving e-mail (IV) Sending e-mail', hi: 'सूची-I (प्रोटोकॉल) को सूची-II (कार्य) से सुमेलित कीजिए:<br>सूची-I: (A) SMTP (B) POP3 (C) FTP (D) HTTP<br>सूची-II: (I) वेब पेजों का स्थानांतरण (II) फ़ाइलों का स्थानांतरण (III) ई-मेल प्राप्त करना (IV) ई-मेल भेजना' },
    options: [
      'A-IV, B-III, C-II, D-I',
      'A-III, B-IV, C-II, D-I',
      'A-IV, B-III, C-I, D-II',
      'A-II, B-III, C-IV, D-I'
    ],
    answer: 0,
    explain: {
      en: 'SMTP sends mail (IV), POP3 receives mail (III), FTP transfers files (II), HTTP transfers web pages (I). The other options swap send/receive or files/web pages.',
      hi: 'SMTP मेल भेजता है (IV), POP3 मेल प्राप्त करता है (III), FTP फ़ाइल स्थानांतरित करता है (II), HTTP वेब पेज (I)। अन्य विकल्प भेजना/प्राप्त करना या फ़ाइल/वेब पेज को उलट देते हैं।'
    }
  },
  {
    id: 'p8-q7', unit: 'p8', topic: 'p8-t2', kind: 'practice',
    q: { en: 'When an e-mail is sent with some addresses in the BCC field:', hi: 'जब किसी ई-मेल में कुछ पते BCC क्षेत्र में डाले जाते हैं, तो:' },
    options: [
      { en: 'The BCC recipients can see all other BCC recipients', hi: 'BCC प्राप्तकर्ता अन्य सभी BCC प्राप्तकर्ताओं को देख सकते हैं' },
      { en: 'The BCC recipients are hidden from the other recipients', hi: 'BCC प्राप्तकर्ता अन्य प्राप्तकर्ताओं से छिपे रहते हैं' },
      { en: 'The mail is not delivered to BCC recipients', hi: 'मेल BCC प्राप्तकर्ताओं तक नहीं पहुँचता' },
      { en: 'Only the BCC recipients can reply', hi: 'केवल BCC प्राप्तकर्ता ही उत्तर दे सकते हैं' }
    ],
    answer: 1,
    explain: {
      en: 'BCC = blind carbon copy: the mail reaches them, but their addresses are not shown to others. It does not stop delivery or restrict replies; CC addresses, unlike BCC, are visible to all.',
      hi: 'BCC = ब्लाइंड कार्बन कॉपी: मेल उन तक पहुँचता है, पर उनके पते दूसरों को नहीं दिखते। यह न वितरण रोकता है, न उत्तर सीमित करता है; CC के पते, BCC के विपरीत, सबको दिखते हैं।'
    }
  },
  {
    id: 'p8-q8', unit: 'p8', topic: 'p8-t2', kind: 'pyq',
    q: { en: '<b>Assertion (A):</b> An intranet is accessible only to the members of an organisation.<br><b>Reason (R):</b> An intranet uses the same TCP/IP protocols and web browsers as the internet.', hi: '<b>अभिकथन (A):</b> इंट्रानेट केवल संगठन के सदस्यों के लिए सुलभ होता है।<br><b>कारण (R):</b> इंट्रानेट इंटरनेट के समान TCP/IP प्रोटोकॉल और वेब ब्राउज़र का उपयोग करता है।' },
    options: [
      { en: 'Both A and R are true and R is the correct explanation of A', hi: 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या है' },
      { en: 'Both A and R are true but R is not the correct explanation of A', hi: 'A और R दोनों सत्य हैं परंतु R, A की सही व्याख्या नहीं है' },
      { en: 'A is true but R is false', hi: 'A सत्य है परंतु R असत्य है' },
      { en: 'A is false but R is true', hi: 'A असत्य है परंतु R सत्य है' }
    ],
    answer: 1,
    explain: {
      en: 'Both statements are true. Restricted access (A) comes from the network being private (behind firewalls/log-ins); using the same TCP/IP technology as the internet (R) does not explain why access is restricted. Hence R is not the correct explanation.',
      hi: 'दोनों कथन सत्य हैं। सीमित पहुँच (A) नेटवर्क के निजी होने (फ़ायरवॉल/लॉग-इन) से आती है; इंटरनेट जैसी TCP/IP तकनीक का उपयोग (R) यह नहीं समझाता कि पहुँच सीमित क्यों है। अतः R सही व्याख्या नहीं है।'
    }
  },
  {
    id: 'p8-q9', unit: 'p8', topic: 'p8-t2', kind: 'practice',
    q: { en: 'What does “VoIP”, used in audio/video conferencing, stand for?', hi: 'ऑडियो/वीडियो कॉन्फ़्रेंसिंग में प्रयुक्त “VoIP” का पूर्ण रूप क्या है?' },
    options: [
      { en: 'Video over Internet Protocol', hi: 'Video over Internet Protocol' },
      { en: 'Voice over Intranet Path', hi: 'Voice over Intranet Path' },
      { en: 'Voice over Internet Protocol', hi: 'Voice over Internet Protocol' },
      { en: 'Virtual online Internet Phone', hi: 'Virtual online Internet Phone' }
    ],
    answer: 2,
    explain: {
      en: 'VoIP = Voice over Internet Protocol: voice (and video) are carried as data packets over IP networks. The other expansions are not standard terms.',
      hi: 'VoIP = Voice over Internet Protocol: आवाज़ (और वीडियो) IP नेटवर्क पर डेटा पैकेट के रूप में भेजी जाती है। अन्य विस्तार मानक शब्द नहीं हैं।'
    }
  },
  {
    id: 'p8-q10', unit: 'p8', topic: 'p8-t3', kind: 'pyq',
    q: { en: 'Shodhganga, maintained by the INFLIBNET Centre, is a digital repository of:', hi: 'INFLIBNET केंद्र द्वारा संचालित शोधगंगा किसका डिजिटल भंडार है?' },
    options: [
      { en: 'Synopses of ongoing research', hi: 'चल रहे शोध के सिनॉप्सिस' },
      { en: 'E-journals subscribed by universities', hi: 'विश्वविद्यालयों द्वारा सब्सक्राइब किए गए ई-जर्नल' },
      { en: 'Profiles of experts and faculty', hi: 'विशेषज्ञों और शिक्षकों की प्रोफ़ाइल' },
      { en: 'Theses and dissertations submitted by researchers', hi: 'शोधार्थियों द्वारा जमा किए गए शोध-प्रबंध (Theses)' }
    ],
    answer: 3,
    explain: {
      en: 'Shodhganga holds full-text PhD theses submitted to Indian universities. Synopses go to Shodhgangotri, e-journals are accessed via e-ShodhSindhu, and expert profiles are in Vidwan — all INFLIBNET services.',
      hi: 'शोधगंगा में भारतीय विश्वविद्यालयों में जमा पूर्ण PhD शोध-प्रबंध रहते हैं। सिनॉप्सिस शोधगंगोत्री में, ई-जर्नल ई-शोधसिंधु से, और विशेषज्ञ प्रोफ़ाइल विद्वान में — सभी INFLIBNET की सेवाएँ हैं।'
    }
  },
  {
    id: 'p8-q11', unit: 'p8', topic: 'p8-t3', kind: 'pyq',
    q: { en: 'Match List-I (SWAYAM national coordinator) with List-II (Area):<br>List-I: (A) NPTEL (B) UGC (C) CEC (D) IIM Bangalore<br>List-II: (I) Management studies (II) Non-technical undergraduate (III) Engineering (IV) Non-technical postgraduate', hi: 'सूची-I (SWAYAM राष्ट्रीय समन्वयक) को सूची-II (क्षेत्र) से सुमेलित कीजिए:<br>सूची-I: (A) NPTEL (B) UGC (C) CEC (D) IIM बेंगलुरु<br>सूची-II: (I) प्रबंधन अध्ययन (II) गैर-तकनीकी स्नातक (III) अभियांत्रिकी (IV) गैर-तकनीकी स्नातकोत्तर' },
    options: [
      'A-III, B-II, C-IV, D-I',
      'A-III, B-IV, C-II, D-I',
      'A-IV, B-III, C-II, D-I',
      'A-III, B-IV, C-I, D-II'
    ],
    answer: 1,
    explain: {
      en: 'NPTEL – engineering; UGC – non-technical PG; CEC (Consortium for Educational Communication) – non-technical UG; IIM Bangalore – management. Swapping UGC and CEC is the common trap.',
      hi: 'NPTEL – अभियांत्रिकी; UGC – गैर-तकनीकी PG; CEC (शैक्षिक संचार संघ) – गैर-तकनीकी UG; IIM बेंगलुरु – प्रबंधन। UGC और CEC को उलटना सामान्य जाल है।'
    }
  },
  {
    id: 'p8-q12', unit: 'p8', topic: 'p8-t3', kind: 'pyq',
    q: { en: 'Which of the following pairs is NOT correctly matched?', hi: 'निम्नलिखित में से कौन-सा युग्म सही सुमेलित नहीं है?' },
    options: [
      { en: 'National Digital Library of India — IIT Kharagpur', hi: 'भारतीय राष्ट्रीय डिजिटल पुस्तकालय — IIT खड़गपुर' },
      { en: 'e-PG Pathshala — NCERT', hi: 'ई-पीजी पाठशाला — NCERT' },
      { en: 'NPTEL — IITs and IISc', hi: 'NPTEL — IITs और IISc' },
      { en: 'INFLIBNET Centre — Gandhinagar', hi: 'INFLIBNET केंद्र — गांधीनगर' }
    ],
    answer: 1,
    explain: {
      en: 'e-PG Pathshala is a UGC initiative (under NME-ICT, hosted by INFLIBNET) for postgraduate e-content; NCERT deals with school education. The other three pairs are correct.',
      hi: 'ई-पीजी पाठशाला स्नातकोत्तर ई-सामग्री हेतु UGC की पहल है (NME-ICT के अंतर्गत, INFLIBNET द्वारा होस्ट); NCERT विद्यालयी शिक्षा से जुड़ा है। अन्य तीनों युग्म सही हैं।'
    }
  },
  {
    id: 'p8-q13', unit: 'p8', topic: 'p8-t3', kind: 'practice',
    q: { en: 'Which digital initiative stores the credits earned by a student so that they can be used for multiple entry and exit under NEP 2020?', hi: 'कौन-सी डिजिटल पहल विद्यार्थी द्वारा अर्जित क्रेडिट संग्रहित करती है ताकि NEP 2020 के अंतर्गत बहु-प्रवेश और निकास में उनका उपयोग हो सके?' },
    options: [
      { en: 'Academic Bank of Credits (ABC)', hi: 'एकेडमिक बैंक ऑफ़ क्रेडिट्स (ABC)' },
      { en: 'National Academic Depository (NAD)', hi: 'राष्ट्रीय शैक्षणिक निक्षेपागार (NAD)' },
      { en: 'SWAYAM Prabha', hi: 'स्वयं प्रभा' },
      { en: 'Shodhgangotri', hi: 'शोधगंगोत्री' }
    ],
    answer: 0,
    explain: {
      en: 'ABC is the credit bank. NAD stores awarded degrees and mark-sheets, SWAYAM Prabha is DTH educational TV, and Shodhgangotri stores research synopses.',
      hi: 'ABC क्रेडिट बैंक है। NAD प्रदत्त डिग्रियाँ और अंकपत्र रखता है, स्वयं प्रभा DTH शैक्षिक टीवी है, और शोधगंगोत्री शोध-सिनॉप्सिस रखता है।'
    }
  },
  {
    id: 'p8-q14', unit: 'p8', topic: 'p8-t4', kind: 'practice',
    q: { en: 'Filing GST returns on the government portal by a company is an example of which e-governance model?', hi: 'किसी कंपनी द्वारा सरकारी पोर्टल पर GST रिटर्न भरना किस ई-शासन मॉडल का उदाहरण है?' },
    options: ['G2C', 'G2G', 'G2B', 'G2E'],
    answer: 2,
    explain: {
      en: 'Interaction between government and businesses is G2B. G2C serves individual citizens, G2G is between government bodies, and G2E is with government employees.',
      hi: 'सरकार और व्यवसाय के बीच अंतःक्रिया G2B है। G2C व्यक्तिगत नागरिकों के लिए, G2G सरकारी निकायों के बीच, और G2E सरकारी कर्मचारियों के साथ है।'
    }
  },
  {
    id: 'p8-q15', unit: 'p8', topic: 'p8-t1', kind: 'pyq',
    q: { en: 'Match List-I (File extension) with List-II (File type):<br>List-I: (A) .xlsx (B) .pptx (C) .mp3 (D) .exe<br>List-II: (I) Executable program (II) Audio (III) Presentation (IV) Spreadsheet', hi: 'सूची-I (फ़ाइल एक्सटेंशन) को सूची-II (फ़ाइल प्रकार) से सुमेलित कीजिए:<br>सूची-I: (A) .xlsx (B) .pptx (C) .mp3 (D) .exe<br>सूची-II: (I) निष्पादन योग्य प्रोग्राम (II) ऑडियो (III) प्रस्तुति (IV) स्प्रेडशीट' },
    options: [
      'A-III, B-IV, C-II, D-I',
      'A-IV, B-II, C-III, D-I',
      'A-IV, B-III, C-I, D-II',
      'A-IV, B-III, C-II, D-I'
    ],
    answer: 3,
    explain: {
      en: '.xlsx = Excel spreadsheet; .pptx = PowerPoint presentation; .mp3 = audio; .exe = executable program. Other options swap these.',
      hi: '.xlsx = एक्सेल स्प्रेडशीट; .pptx = पावरपॉइंट प्रस्तुति; .mp3 = ऑडियो; .exe = निष्पादन योग्य प्रोग्राम। अन्य विकल्प इन्हें बदल देते हैं।'
    }
  }
);
