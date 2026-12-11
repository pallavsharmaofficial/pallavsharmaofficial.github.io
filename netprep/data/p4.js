window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p4',
  paper: 1,
  code: 'Unit IV',
  title: { en: 'Communication', hi: 'संप्रेषण' },
  tier: 2,
  weight: { en: '~5 questions (10 marks)', hi: '~5 प्रश्न (10 अंक)' },
  hours: 2,
  overview: {
    en: 'Communication covers its meaning, types (verbal/non-verbal, intra/inter-cultural, group), characteristics, barriers, effective classroom communication, communication models and mass media & society. NTA asks matching (model–proponent, non-verbal term–meaning), sequence (elements of a model), "which is a barrier", and statement sets on classroom communication.',
    hi: 'संप्रेषण में इसका अर्थ, प्रकार (शाब्दिक/अशाब्दिक, अंतः/अंतर-सांस्कृतिक, समूह), विशेषताएँ, बाधाएँ, प्रभावी कक्षा संप्रेषण, संप्रेषण मॉडल और जनसंचार व समाज आते हैं। NTA मिलान (मॉडल–प्रवर्तक, अशाब्दिक शब्द–अर्थ), क्रम (मॉडल के तत्व), "कौन-सी बाधा है" और कक्षा संप्रेषण पर कथन-समूह पूछता है।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'Denis McQuail — McQuail\'s Mass Communication Theory', 'Standard communication models: Lasswell (1948), Shannon & Weaver (1949), Berlo (1960), Schramm (1954)'],
  topics: [
    {
      id: 'p4-t1',
      title: { en: 'Meaning, Types and Characteristics of Communication', hi: 'संप्रेषण का अर्थ, प्रकार और विशेषताएँ' },
      concept: {
        en: '<p><b>Communication</b> comes from the Latin <i>communis</i> ("common") / <i>communicare</i> ("to share, make common"). It is the process of sharing ideas, information and feelings to create common understanding. Elements: sender (source), encoding, message, channel, receiver, decoding, feedback, noise, context.</p><p><b>Types by mode</b>:</p><ul><li><b>Verbal</b> — uses words: oral (lecture, phone) and written (letter, email).</li><li><b>Non-verbal</b> — without words: <b>kinesics</b> (body movements, gestures, facial expressions), <b>proxemics</b> (use of space/distance — Edward T. Hall), <b>haptics</b> (touch), <b>chronemics</b> (use of time), <b>oculesics</b> (eye contact), <b>paralanguage</b> (tone, pitch, pause, volume — how something is said), <b>artifacts</b> (dress, objects).</li></ul><p><b>Types by number of people</b>: <b>intrapersonal</b> (with oneself — thinking, self-talk), <b>interpersonal</b> (two persons), <b>group</b> (small group discussion), <b>public</b> (speaker to audience), <b>mass</b> (through media to large scattered audience).</p><p><b>Cultural types</b>: <b>intracultural</b> = between people of the same culture; <b>intercultural</b> = between people of different cultures; <b>cross-cultural</b> = comparing communication across cultures.</p><p><b>Formal vs informal</b>: formal follows official lines (upward, downward, horizontal); informal = <b>grapevine</b>.</p><p><b>Characteristics</b>: it is a <b>process</b>, two-way, continuous, dynamic, <b>irreversible</b> (cannot be taken back), contextual, goal-oriented, both verbal and non-verbal, and you "cannot not communicate" (Watzlawick).</p>',
        hi: '<p><b>संप्रेषण (Communication)</b> लैटिन <i>communis</i> ("सामान्य/साझा") / <i>communicare</i> ("बाँटना, साझा करना") से बना है। यह विचारों, सूचनाओं और भावनाओं को साझा कर समान समझ बनाने की प्रक्रिया है। तत्व: प्रेषक (स्रोत), कूटन (encoding), संदेश, माध्यम (channel), प्राप्तकर्ता, विकूटन (decoding), प्रतिपुष्टि (feedback), शोर (noise), संदर्भ।</p><p><b>माध्यम के अनुसार प्रकार</b>:</p><ul><li><b>शाब्दिक (Verbal)</b> — शब्दों का प्रयोग: मौखिक (व्याख्यान, फ़ोन) और लिखित (पत्र, ईमेल)।</li><li><b>अशाब्दिक (Non-verbal)</b> — बिना शब्दों के: <b>काइनेसिक्स (Kinesics)</b> (शारीरिक गतिविधियाँ, हाव-भाव, चेहरे के भाव), <b>प्रॉक्सेमिक्स (Proxemics)</b> (स्थान/दूरी का प्रयोग — एडवर्ड टी. हॉल), <b>हैप्टिक्स (Haptics)</b> (स्पर्श), <b>क्रोनेमिक्स (Chronemics)</b> (समय का प्रयोग), <b>ऑक्यूलेसिक्स (Oculesics)</b> (नेत्र संपर्क), <b>पैरालैंग्वेज (Paralanguage)</b> (स्वर, तारत्व, विराम, आवाज़ — बात कैसे कही गई), <b>आर्टिफ़ैक्ट्स</b> (वेशभूषा, वस्तुएँ)।</li></ul><p><b>व्यक्तियों की संख्या के अनुसार</b>: <b>अंतःवैयक्तिक (Intrapersonal)</b> (स्वयं से — चिंतन, आत्म-संवाद), <b>अंतर्वैयक्तिक (Interpersonal)</b> (दो व्यक्ति), <b>समूह (Group)</b> (छोटी समूह चर्चा), <b>सार्वजनिक (Public)</b> (वक्ता से श्रोता), <b>जनसंचार (Mass)</b> (मीडिया द्वारा बड़े बिखरे श्रोता तक)।</p><p><b>सांस्कृतिक प्रकार</b>: <b>अंतः-सांस्कृतिक (Intracultural)</b> = एक ही संस्कृति के लोगों के बीच; <b>अंतर-सांस्कृतिक (Intercultural)</b> = भिन्न संस्कृतियों के लोगों के बीच; <b>पार-सांस्कृतिक (Cross-cultural)</b> = संस्कृतियों के बीच संप्रेषण की तुलना।</p><p><b>औपचारिक बनाम अनौपचारिक</b>: औपचारिक आधिकारिक मार्ग से (ऊपर, नीचे, क्षैतिज); अनौपचारिक = <b>ग्रेपवाइन (Grapevine)</b>।</p><p><b>विशेषताएँ</b>: यह एक <b>प्रक्रिया</b> है, द्विमार्गी, सतत, गतिशील, <b>अपरिवर्तनीय (Irreversible)</b> (वापस नहीं ली जा सकती), संदर्भ-आधारित, लक्ष्य-उन्मुख, शाब्दिक व अशाब्दिक दोनों, और "आप संप्रेषण न करना संभव नहीं कर सकते" (वाट्ज़लाविक)।</p>'
      },
      keyPoints: [
        { en: 'Communication — from Latin "communis" = common.', hi: 'संप्रेषण — लैटिन "communis" = सामान्य/साझा से।' },
        { en: 'Kinesics = body language; Proxemics = space; Haptics = touch; Chronemics = time; Paralanguage = tone/pitch.', hi: 'काइनेसिक्स = शारीरिक भाषा; प्रॉक्सेमिक्स = स्थान; हैप्टिक्स = स्पर्श; क्रोनेमिक्स = समय; पैरालैंग्वेज = स्वर/तारत्व।' },
        { en: 'Proxemics was developed by anthropologist Edward T. Hall (zones: intimate, personal, social, public).', hi: 'प्रॉक्सेमिक्स मानवशास्त्री एडवर्ड टी. हॉल ने विकसित किया (क्षेत्र: अंतरंग, व्यक्तिगत, सामाजिक, सार्वजनिक)।' },
        { en: 'Intrapersonal = with oneself; interpersonal = between two people.', hi: 'अंतःवैयक्तिक = स्वयं से; अंतर्वैयक्तिक = दो व्यक्तियों के बीच।' },
        { en: 'Intracultural = same culture; intercultural = different cultures.', hi: 'अंतः-सांस्कृतिक = समान संस्कृति; अंतर-सांस्कृतिक = भिन्न संस्कृतियाँ।' },
        { en: 'Communication is irreversible, continuous, dynamic and contextual.', hi: 'संप्रेषण अपरिवर्तनीय, सतत, गतिशील और संदर्भ-आधारित है।' },
        { en: 'Grapevine = informal communication network.', hi: 'ग्रेपवाइन = अनौपचारिक संप्रेषण तंत्र।' },
        { en: 'Mehrabian\'s 7–38–55: in expressing feelings/attitudes, words 7%, tone 38%, body language 55% (applies only to feelings, not all communication).', hi: 'मेहराबियन का 7–38–55: भावनाएँ/दृष्टिकोण व्यक्त करने में शब्द 7%, स्वर 38%, शारीरिक भाषा 55% (केवल भावनाओं पर लागू, सभी संप्रेषण पर नहीं)।' }
      ],
      example: {
        en: 'In a classroom: the teacher\'s explanation is verbal; her nod and smile (kinesics), walking closer to a distracted student (proxemics), changing her voice to stress a point (paralanguage) and starting class on time (chronemics) are non-verbal.',
        hi: 'कक्षा में: शिक्षिका की व्याख्या शाब्दिक है; उसका सिर हिलाना और मुस्कुराना (काइनेसिक्स), ध्यान भटके छात्र के पास जाना (प्रॉक्सेमिक्स), किसी बात पर बल देने हेतु आवाज़ बदलना (पैरालैंग्वेज) और समय पर कक्षा शुरू करना (क्रोनेमिक्स) अशाब्दिक हैं।'
      },
      table: {
        title: 'Non-verbal communication terms',
        head: ['Term', 'Meaning', 'Example'],
        rows: [
          ['Kinesics', 'Body movement, gestures, facial expression', 'Nodding, frowning'],
          ['Proxemics', 'Use of space/distance', 'Standing close or far'],
          ['Haptics', 'Touch', 'Handshake, pat on back'],
          ['Chronemics', 'Use of time', 'Punctuality, waiting time'],
          ['Oculesics', 'Eye behaviour', 'Eye contact'],
          ['Paralanguage', 'Vocal cues other than words', 'Tone, pitch, pause'],
          ['Artifacts', 'Objects, dress', 'Uniform, jewellery']
        ]
      },
      trick: {
        en: 'Kinesics = Kinetic (movement); Proxemics = Proximity (nearness); Haptics = "Hand" (touch); Chronemics = Chrono (time, as in chronology).',
        hi: 'काइनेसिक्स = गति (Kinetic); प्रॉक्सेमिक्स = निकटता (Proximity); हैप्टिक्स = हाथ (स्पर्श); क्रोनेमिक्स = काल (Chrono — समय)।'
      },
      mindmap: {
        label: 'Communication',
        children: [
          { label: 'Mode', children: [{ label: 'Verbal — oral, written' }, { label: 'Non-verbal — kinesics, proxemics, haptics, chronemics, paralanguage' }] },
          { label: 'Number', children: [{ label: 'Intrapersonal' }, { label: 'Interpersonal' }, { label: 'Group' }, { label: 'Public' }, { label: 'Mass' }] },
          { label: 'Culture', children: [{ label: 'Intracultural' }, { label: 'Intercultural' }] },
          { label: 'Characteristics', children: [{ label: 'Process, two-way' }, { label: 'Irreversible' }, { label: 'Contextual' }] }
        ]
      },
      asked: {
        en: 'Match non-verbal term with meaning (very frequent); "communication with oneself is called…"; "which is NOT a characteristic of communication"; intercultural vs intracultural.',
        hi: 'अशाब्दिक शब्द का अर्थ से मिलान (बहुत बार); "स्वयं से संप्रेषण क्या कहलाता है…"; "कौन-सी संप्रेषण की विशेषता नहीं है"; अंतर-सांस्कृतिक बनाम अंतः-सांस्कृतिक।'
      }
    },
    {
      id: 'p4-t2',
      title: { en: 'Barriers to Communication & Effective Classroom Communication', hi: 'संप्रेषण की बाधाएँ एवं प्रभावी कक्षा संप्रेषण' },
      concept: {
        en: '<p><b>Barriers</b> (anything that distorts the message is called <b>noise</b>):</p><ul><li><b>Physical / environmental</b>: external noise, poor acoustics, bad lighting, distance, faulty equipment.</li><li><b>Semantic / language</b>: different meanings of words, jargon, ambiguous words, poor translation. (E.g. "minute" = time or tiny.)</li><li><b>Psychological</b>: emotions, anger, anxiety, prejudice, closed mind, lack of attention, status consciousness.</li><li><b>Physiological</b>: hearing/speech/vision problems, fatigue, illness.</li><li><b>Cultural</b>: different customs, values, gestures (a gesture polite in one culture may be rude in another).</li><li><b>Organisational</b>: rigid hierarchy, too many levels, information overload.</li><li><b>Perceptual</b>: selective perception, stereotypes, filtering.</li></ul><p><b>Effective classroom communication</b>:</p><ul><li>Two-way and interactive; teacher encourages questions and gives <b>feedback</b>.</li><li>Clear, simple language matched to learners\' level; avoid jargon.</li><li>Use of non-verbal cues: eye contact with whole class, gestures, voice modulation, movement.</li><li><b>Active listening</b> by teacher and students.</li><li>Use of examples, teaching aids and ICT to support verbal messages.</li><li>Positive, democratic classroom climate; respect for learners.</li><li>Proper pace, pauses and summarising.</li></ul><p>The 7 Cs of effective communication: <b>Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous</b>.</p>',
        hi: '<p><b>बाधाएँ</b> (जो कुछ भी संदेश को विकृत करे उसे <b>शोर (Noise)</b> कहते हैं):</p><ul><li><b>भौतिक / पर्यावरणीय</b>: बाहरी शोर, खराब ध्वनिकी, कम प्रकाश, दूरी, खराब उपकरण।</li><li><b>अर्थगत / भाषा (Semantic)</b>: शब्दों के अलग-अलग अर्थ, तकनीकी शब्दजाल, अस्पष्ट शब्द, खराब अनुवाद। (जैसे "कल" = बीता हुआ या आने वाला दिन।)</li><li><b>मनोवैज्ञानिक</b>: भावनाएँ, क्रोध, चिंता, पूर्वाग्रह, बंद मन, ध्यान की कमी, पद-चेतना।</li><li><b>शारीरिक (Physiological)</b>: श्रवण/वाणी/दृष्टि दोष, थकान, बीमारी।</li><li><b>सांस्कृतिक</b>: भिन्न रीति-रिवाज, मूल्य, हाव-भाव (एक संस्कृति में विनम्र इशारा दूसरी में अशिष्ट हो सकता है)।</li><li><b>संगठनात्मक</b>: कठोर पदानुक्रम, बहुत सारे स्तर, सूचना का अतिभार।</li><li><b>प्रत्यक्षीकरण संबंधी</b>: चयनात्मक प्रत्यक्षीकरण, रूढ़िबद्ध धारणाएँ, छनाई।</li></ul><p><b>प्रभावी कक्षा संप्रेषण</b>:</p><ul><li>द्विमार्गी और अंतःक्रियात्मक; शिक्षक प्रश्नों को प्रोत्साहित करता है और <b>प्रतिपुष्टि</b> देता है।</li><li>शिक्षार्थियों के स्तर के अनुरूप स्पष्ट, सरल भाषा; शब्दजाल से बचना।</li><li>अशाब्दिक संकेतों का प्रयोग: पूरी कक्षा से नेत्र संपर्क, हाव-भाव, स्वर का उतार-चढ़ाव, गतिशीलता।</li><li>शिक्षक और छात्रों द्वारा <b>सक्रिय श्रवण</b>।</li><li>शाब्दिक संदेश के समर्थन में उदाहरण, शिक्षण सामग्री और ICT।</li><li>सकारात्मक, लोकतांत्रिक कक्षा वातावरण; शिक्षार्थियों का सम्मान।</li><li>उचित गति, विराम और सारांश।</li></ul><p>प्रभावी संप्रेषण के 7 C: <b>स्पष्ट (Clear), संक्षिप्त (Concise), ठोस (Concrete), सही (Correct), सुसंगत (Coherent), पूर्ण (Complete), शिष्ट (Courteous)</b>।</p>'
      },
      keyPoints: [
        { en: 'Noise = any interference that distorts the message; it can be physical, semantic or psychological.', hi: 'शोर = कोई भी व्यवधान जो संदेश को विकृत करे; यह भौतिक, अर्थगत या मनोवैज्ञानिक हो सकता है।' },
        { en: 'Semantic barrier = problem of word meaning, jargon, language.', hi: 'अर्थगत बाधा = शब्दार्थ, शब्दजाल, भाषा की समस्या।' },
        { en: 'Prejudice, anxiety, closed mind = psychological barriers.', hi: 'पूर्वाग्रह, चिंता, बंद मन = मनोवैज्ञानिक बाधाएँ।' },
        { en: 'Feedback is the key element that makes communication two-way and effective.', hi: 'प्रतिपुष्टि वह मुख्य तत्व है जो संप्रेषण को द्विमार्गी और प्रभावी बनाता है।' },
        { en: 'Effective classroom communication is learner-centred, interactive and uses both verbal and non-verbal cues.', hi: 'प्रभावी कक्षा संप्रेषण शिक्षार्थी-केंद्रित, अंतःक्रियात्मक होता है और शाब्दिक व अशाब्दिक दोनों संकेतों का प्रयोग करता है।' },
        { en: 'Active listening = full attention, no interrupting, paraphrasing, asking clarifying questions.', hi: 'सक्रिय श्रवण = पूरा ध्यान, बीच में न टोकना, अपने शब्दों में दोहराना, स्पष्टीकरण हेतु प्रश्न पूछना।' },
        { en: 'Hearing is physiological; listening is psychological (involves attention and interpretation).', hi: 'सुनना (Hearing) शारीरिक है; श्रवण (Listening) मनोवैज्ञानिक है (ध्यान और व्याख्या शामिल)।' }
      ],
      example: {
        en: 'A geography lecturer uses terms like "isohyet" and "orographic" with first-year students who don\'t know them (semantic barrier), in a hall next to a busy road (physical barrier), while a student who failed last test sits anxious (psychological barrier). Fix: define terms with a diagram, close windows/use a mic, and create a friendly climate with questions.',
        hi: 'एक भूगोल प्राध्यापक प्रथम वर्ष के छात्रों के साथ "समवर्षा रेखा" और "पर्वतकृत" जैसे शब्दों का प्रयोग करते हैं जिन्हें वे नहीं जानते (अर्थगत बाधा), व्यस्त सड़क के पास वाले कक्ष में (भौतिक बाधा), जबकि पिछली परीक्षा में असफल एक छात्र चिंतित बैठा है (मनोवैज्ञानिक बाधा)। समाधान: चित्र सहित शब्द समझाएँ, खिड़कियाँ बंद करें/माइक लें, और प्रश्नों से मित्रवत वातावरण बनाएँ।'
      },
      table: {
        title: 'Barriers to communication',
        head: ['Type', 'Examples'],
        rows: [
          ['Physical', 'Noise, distance, poor lighting, faulty mic'],
          ['Semantic', 'Jargon, ambiguous words, translation errors'],
          ['Psychological', 'Emotions, prejudice, anxiety, inattention'],
          ['Physiological', 'Hearing loss, fatigue, illness'],
          ['Cultural', 'Different gestures, values, norms'],
          ['Organisational', 'Rigid hierarchy, information overload']
        ]
      },
      trick: {
        en: 'Barriers = "PSPPCO" → "Please Speak Plainly, People Can Observe": Physical, Semantic, Psychological, Physiological, Cultural, Organisational.',
        hi: 'बाधाएँ = "भौ-अ-म-शा-सां-सं": भौतिक, अर्थगत, मनोवैज्ञानिक, शारीरिक, सांस्कृतिक, संगठनात्मक।'
      },
      mindmap: {
        label: 'Barriers & Classroom',
        children: [
          { label: 'Barriers', children: [{ label: 'Physical' }, { label: 'Semantic' }, { label: 'Psychological' }, { label: 'Physiological' }, { label: 'Cultural' }] },
          { label: 'Effective classroom', children: [{ label: 'Two-way, feedback' }, { label: 'Clear language' }, { label: 'Non-verbal cues' }, { label: 'Active listening' }] },
          { label: '7 Cs', children: [{ label: 'Clear, Concise, Concrete' }, { label: 'Correct, Coherent' }, { label: 'Complete, Courteous' }] }
        ]
      },
      asked: {
        en: 'Classify given examples as semantic/psychological/physical barriers; "which is NOT a feature of effective classroom communication"; statement sets on teacher\'s communication behaviour.',
        hi: 'दिए गए उदाहरणों को अर्थगत/मनोवैज्ञानिक/भौतिक बाधा में वर्गीकृत करना; "कौन-सी प्रभावी कक्षा संप्रेषण की विशेषता नहीं है"; शिक्षक के संप्रेषण व्यवहार पर कथन-समूह।'
      }
    },
    {
      id: 'p4-t3',
      title: { en: 'Models of Communication', hi: 'संप्रेषण के मॉडल' },
      concept: {
        en: '<p><b>Linear (one-way) models</b> — no or weak feedback:</p><ul><li><b>Aristotle</b> (oldest; rhetoric/public speaking): Speaker → Speech → Occasion → Audience → Effect. Persuasion through <b>ethos</b> (credibility), <b>pathos</b> (emotion), <b>logos</b> (logic). Speaker-centred.</li><li><b>Lasswell (1948)</b>: "<b>Who</b> says <b>What</b> in <b>Which channel</b> to <b>Whom</b> with <b>What effect</b>?" — five questions = communicator, message, medium, audience, effect. Used for mass communication analysis. No feedback, no noise.</li><li><b>Shannon–Weaver (1949)</b>: Information source → Transmitter (encoder) → Channel → Receiver (decoder) → Destination, with <b>noise</b>. A <b>mathematical</b> model developed for telephone/telecommunication (Bell Labs); called the "mother of all models"; first to introduce <b>noise</b>. Feedback was not in the original.</li><li><b>Berlo (1960) — SMCR</b>: <b>Source, Message, Channel, Receiver</b>. Source & receiver depend on communication skills, attitudes, knowledge, social system, culture; message = content, elements, treatment, structure, code; channel = the five senses (hearing, seeing, touching, smelling, tasting). Linear; no feedback or noise.</li></ul><p><b>Interactive / circular models</b>:</p><ul><li><b>Osgood–Schramm (1954)</b>: circular; both parties act as <b>encoder, interpreter and decoder</b> in turn; emphasises feedback; suited to interpersonal communication. Schramm also gave the idea of overlapping <b>field of experience</b>.</li><li><b>Westley–MacLean (1957)</b>: mass communication with gatekeeper (C role) and feedback.</li></ul><p><b>Transactional models</b>: Barnlund (1970) — sending and receiving simultaneously; Dance\'s <b>helical</b> model (1967) — communication evolves over time like a spiral.</p><p>Feedback as a concept comes from <b>Norbert Wiener</b>\'s cybernetics.</p>',
        hi: '<p><b>रेखीय (एकमार्गी) मॉडल</b> — प्रतिपुष्टि नहीं या कमज़ोर:</p><ul><li><b>अरस्तू (Aristotle)</b> (सबसे पुराना; वाक्पटुता/सार्वजनिक भाषण): वक्ता → भाषण → अवसर → श्रोता → प्रभाव। अनुनय: <b>ethos</b> (विश्वसनीयता), <b>pathos</b> (भावना), <b>logos</b> (तर्क)। वक्ता-केंद्रित।</li><li><b>लासवेल (1948)</b>: "<b>कौन</b> कहता है <b>क्या</b>, <b>किस माध्यम</b> से, <b>किसको</b>, <b>किस प्रभाव</b> के साथ?" — पाँच प्रश्न = संप्रेषक, संदेश, माध्यम, श्रोता, प्रभाव। जनसंचार विश्लेषण में प्रयुक्त। प्रतिपुष्टि और शोर नहीं।</li><li><b>शैनन–वीवर (1949)</b>: सूचना स्रोत → प्रेषित्र (कूटक) → माध्यम → ग्राही (विकूटक) → गंतव्य, <b>शोर</b> सहित। टेलीफ़ोन/दूरसंचार हेतु विकसित <b>गणितीय</b> मॉडल (बेल लैब्स); "सभी मॉडलों की जननी" कहलाता है; <b>शोर</b> को सबसे पहले जोड़ा। मूल मॉडल में प्रतिपुष्टि नहीं थी।</li><li><b>बर्लो (1960) — SMCR</b>: <b>स्रोत (Source), संदेश (Message), माध्यम (Channel), प्राप्तकर्ता (Receiver)</b>। स्रोत और प्राप्तकर्ता संप्रेषण कौशल, दृष्टिकोण, ज्ञान, सामाजिक व्यवस्था, संस्कृति पर निर्भर; संदेश = विषयवस्तु, तत्व, प्रस्तुति, संरचना, कोड; माध्यम = पाँच इंद्रियाँ (सुनना, देखना, छूना, सूँघना, चखना)। रेखीय; प्रतिपुष्टि या शोर नहीं।</li></ul><p><b>अंतःक्रियात्मक / वृत्ताकार मॉडल</b>:</p><ul><li><b>ऑसगुड–श्रैम (1954)</b>: वृत्ताकार; दोनों पक्ष बारी-बारी से <b>कूटक, व्याख्याता और विकूटक</b> बनते हैं; प्रतिपुष्टि पर बल; अंतर्वैयक्तिक संप्रेषण के लिए उपयुक्त। श्रैम ने अनुभव के अतिव्यापी <b>क्षेत्र (field of experience)</b> का विचार भी दिया।</li><li><b>वेस्टली–मैकलीन (1957)</b>: द्वारपाल (C भूमिका) और प्रतिपुष्टि सहित जनसंचार मॉडल।</li></ul><p><b>संव्यवहारात्मक (Transactional) मॉडल</b>: बार्नलंड (1970) — भेजना और प्राप्त करना एक साथ; डांस का <b>कुंडलित (Helical)</b> मॉडल (1967) — संप्रेषण समय के साथ सर्पिल की तरह विकसित होता है।</p><p>प्रतिपुष्टि की अवधारणा <b>नॉर्बर्ट वीनर</b> के साइबरनेटिक्स से आई।</p>'
      },
      keyPoints: [
        { en: 'Aristotle — oldest model; speaker-centred; ethos, pathos, logos.', hi: 'अरस्तू — सबसे पुराना मॉडल; वक्ता-केंद्रित; ethos, pathos, logos।' },
        { en: 'Lasswell (1948) — Who says What in Which channel to Whom with What effect.', hi: 'लासवेल (1948) — कौन, क्या, किस माध्यम से, किसको, किस प्रभाव के साथ।' },
        { en: 'Shannon–Weaver (1949) — mathematical/telephone model; introduced "noise"; "mother of all models".', hi: 'शैनन–वीवर (1949) — गणितीय/टेलीफ़ोन मॉडल; "शोर" जोड़ा; "सभी मॉडलों की जननी"।' },
        { en: 'Berlo (1960) — SMCR: Source, Message, Channel, Receiver; channel = five senses.', hi: 'बर्लो (1960) — SMCR: स्रोत, संदेश, माध्यम, प्राप्तकर्ता; माध्यम = पाँच इंद्रियाँ।' },
        { en: 'Osgood–Schramm (1954) — circular model; encoder–interpreter–decoder; feedback.', hi: 'ऑसगुड–श्रैम (1954) — वृत्ताकार मॉडल; कूटक–व्याख्याता–विकूटक; प्रतिपुष्टि।' },
        { en: 'Chronology: Aristotle → Lasswell (1948) → Shannon–Weaver (1949) → Osgood–Schramm (1954) → Berlo (1960).', hi: 'कालक्रम: अरस्तू → लासवेल (1948) → शैनन–वीवर (1949) → ऑसगुड–श्रैम (1954) → बर्लो (1960)।' },
        { en: 'Helical model — Frank Dance (1967); transactional — Barnlund (1970).', hi: 'कुंडलित मॉडल — फ्रैंक डांस (1967); संव्यवहारात्मक — बार्नलंड (1970)।' }
      ],
      example: {
        en: 'News on Doordarshan analysed with Lasswell: Who = news anchor/channel; What = budget news; Which channel = TV; To whom = viewers; What effect = public opinion. A one-to-one doubt-clearing session between teacher and student is best explained by the Osgood–Schramm circular model.',
        hi: 'दूरदर्शन समाचार का लासवेल से विश्लेषण: कौन = समाचार वाचक/चैनल; क्या = बजट समाचार; किस माध्यम से = टीवी; किसको = दर्शक; किस प्रभाव = जनमत। शिक्षक और छात्र के बीच आमने-सामने शंका-समाधान को ऑसगुड–श्रैम वृत्ताकार मॉडल सबसे अच्छा समझाता है।'
      },
      table: {
        title: 'Communication models',
        head: ['Model', 'Year', 'Type', 'Key feature'],
        rows: [
          ['Aristotle', 'c. 4th century BCE', 'Linear', 'Speaker, speech, occasion, audience, effect'],
          ['Lasswell', '1948', 'Linear', 'Who–What–Channel–Whom–Effect'],
          ['Shannon–Weaver', '1949', 'Linear', 'Noise; mathematical; telephone'],
          ['Osgood–Schramm', '1954', 'Circular', 'Encoder–interpreter–decoder; feedback'],
          ['Berlo', '1960', 'Linear', 'SMCR; five senses as channel'],
          ['Dance', '1967', 'Helical', 'Communication evolves over time'],
          ['Barnlund', '1970', 'Transactional', 'Simultaneous sending-receiving']
        ]
      },
      trick: {
        en: 'Order by year: "A Little Squirrel Ate Berries" — Aristotle, Lasswell (48), Shannon (49), Osgood–Schramm (54), Berlo (60). Shannon = "Sound/noise on the phone".',
        hi: 'वर्ष क्रम: "अ-ला-शै-श्रै-ब" — अरस्तू, लासवेल (48), शैनन (49), श्रैम (54), बर्लो (60)। शैनन = "फ़ोन पर शोर"।'
      },
      mindmap: {
        label: 'Models',
        children: [
          { label: 'Linear', children: [{ label: 'Aristotle — rhetoric' }, { label: 'Lasswell — 5 Ws' }, { label: 'Shannon–Weaver — noise' }, { label: 'Berlo — SMCR' }] },
          { label: 'Interactive', children: [{ label: 'Osgood–Schramm — circular' }, { label: 'Westley–MacLean — gatekeeper' }] },
          { label: 'Transactional', children: [{ label: 'Barnlund' }, { label: 'Dance — helical' }] }
        ]
      },
      asked: {
        en: 'Match model with proponent; chronological order of models; "which model introduced noise"; "SMCR stands for…"; "which model is circular".',
        hi: 'मॉडल का प्रवर्तक से मिलान; मॉडलों का कालक्रम; "किस मॉडल ने शोर जोड़ा"; "SMCR का अर्थ…"; "कौन-सा मॉडल वृत्ताकार है"।'
      }
    },
    {
      id: 'p4-t4',
      title: { en: 'Mass Media and Society', hi: 'जनसंचार माध्यम एवं समाज' },
      concept: {
        en: '<p><b>Mass communication</b> = messages sent through media to a large, heterogeneous, scattered and anonymous audience; feedback is delayed and limited.</p><p><b>Types of media</b>: print (newspapers, magazines, books), electronic/broadcast (radio, TV, film), new/digital media (internet, social media, OTT) — new media is interactive and allows user-generated content.</p><p><b>Functions</b> (Lasswell): <b>surveillance</b> of the environment (news), <b>correlation</b> (interpretation, editorials), <b>transmission of social heritage</b> (education, culture). Charles Wright added <b>entertainment</b>.</p><p><b>Key theories / ideas</b>:</p><ul><li><b>Hypodermic needle / magic bullet</b> — media has direct, powerful effect on a passive audience.</li><li><b>Two-step flow</b> — Lazarsfeld & Katz: media → opinion leaders → public.</li><li><b>Agenda-setting</b> — McCombs & Shaw (1972): media tells us <i>what to think about</i>, not what to think.</li><li><b>Uses and gratifications</b> — Katz, Blumler: active audience chooses media to satisfy needs.</li><li><b>Cultivation theory</b> — George Gerbner: long-term TV viewing shapes perception of reality ("mean world syndrome").</li><li><b>Spiral of silence</b> — Elisabeth Noelle-Neumann: people stay silent if they think their view is a minority.</li><li><b>Gatekeeping</b> — term by Kurt Lewin; applied to news by David Manning White.</li><li><b>Marshall McLuhan</b> — "The medium is the message", "global village", hot vs cool media.</li></ul><p><b>Indian milestones</b>: Hicky\'s Bengal Gazette (1780, first newspaper in India); Indian Broadcasting Service renamed All India Radio (1936); television began in Delhi (1959); SITE satellite TV experiment (1975–76); Prasar Bharati set up (1997) as autonomous public broadcaster.</p><p><b>Media and society</b>: informs, educates, sets agenda, shapes opinion, builds democracy (fourth estate). Concerns: fake news, paid news, sensationalism, digital divide, echo chambers.</p>',
        hi: '<p><b>जनसंचार (Mass communication)</b> = माध्यमों द्वारा बड़े, विषमांगी, बिखरे और अनाम श्रोता वर्ग तक संदेश भेजना; प्रतिपुष्टि विलंबित और सीमित।</p><p><b>माध्यमों के प्रकार</b>: मुद्रित (समाचार-पत्र, पत्रिकाएँ, पुस्तकें), इलेक्ट्रॉनिक/प्रसारण (रेडियो, टीवी, फ़िल्म), नव/डिजिटल माध्यम (इंटरनेट, सोशल मीडिया, OTT) — नव माध्यम अंतःक्रियात्मक है और उपयोगकर्ता-निर्मित सामग्री की अनुमति देता है।</p><p><b>कार्य</b> (लासवेल): पर्यावरण की <b>निगरानी (Surveillance)</b> (समाचार), <b>सहसंबंध (Correlation)</b> (व्याख्या, संपादकीय), <b>सामाजिक विरासत का हस्तांतरण</b> (शिक्षा, संस्कृति)। चार्ल्स राइट ने <b>मनोरंजन</b> जोड़ा।</p><p><b>मुख्य सिद्धांत / विचार</b>:</p><ul><li><b>हाइपोडर्मिक सुई / जादुई गोली</b> — मीडिया का निष्क्रिय श्रोता पर सीधा, शक्तिशाली प्रभाव।</li><li><b>द्वि-चरणीय प्रवाह (Two-step flow)</b> — लाज़र्सफ़ेल्ड व काट्ज़: मीडिया → जनमत नेता → जनता।</li><li><b>एजेंडा निर्धारण (Agenda-setting)</b> — मैककॉम्ब्स व शॉ (1972): मीडिया बताता है कि <i>किस बारे में सोचें</i>, यह नहीं कि क्या सोचें।</li><li><b>उपयोग और संतुष्टि (Uses and gratifications)</b> — काट्ज़, ब्लमलर: सक्रिय श्रोता अपनी आवश्यकता पूरी करने हेतु माध्यम चुनता है।</li><li><b>संवर्धन सिद्धांत (Cultivation)</b> — जॉर्ज गर्बनर: लंबे समय तक टीवी देखना वास्तविकता की धारणा को आकार देता है ("मीन वर्ल्ड सिंड्रोम")।</li><li><b>मौन का सर्पिल (Spiral of silence)</b> — एलिज़ाबेथ नोएल-न्यूमैन: लोग चुप रहते हैं यदि उन्हें लगे कि उनका मत अल्पमत है।</li><li><b>द्वारपाल (Gatekeeping)</b> — शब्द कर्ट लेविन का; समाचार पर डेविड मैनिंग व्हाइट ने लागू किया।</li><li><b>मार्शल मैकलुहान</b> — "माध्यम ही संदेश है", "वैश्विक गाँव", उष्ण (hot) बनाम शीतल (cool) माध्यम।</li></ul><p><b>भारतीय पड़ाव</b>: हिक्की का बंगाल गज़ट (1780, भारत का पहला समाचार-पत्र); इंडियन ब्रॉडकास्टिंग सर्विस का नाम ऑल इंडिया रेडियो (1936); दिल्ली में टेलीविज़न आरंभ (1959); SITE उपग्रह टीवी प्रयोग (1975–76); प्रसार भारती की स्थापना (1997) स्वायत्त लोक प्रसारक के रूप में।</p><p><b>मीडिया और समाज</b>: सूचना देता है, शिक्षित करता है, एजेंडा तय करता है, जनमत बनाता है, लोकतंत्र को मज़बूत करता है (चौथा स्तंभ)। चिंताएँ: फ़र्ज़ी समाचार, पेड न्यूज़, सनसनीखेज़ी, डिजिटल विभाजन, इको चैंबर।</p>'
      },
      keyPoints: [
        { en: 'Mass audience: large, heterogeneous, scattered, anonymous; feedback delayed.', hi: 'जन श्रोता: बड़ा, विषमांगी, बिखरा, अनाम; प्रतिपुष्टि विलंबित।' },
        { en: 'Agenda-setting — McCombs & Shaw: media decides what we think about.', hi: 'एजेंडा निर्धारण — मैककॉम्ब्स व शॉ: मीडिया तय करता है कि हम किस बारे में सोचें।' },
        { en: 'Two-step flow — Lazarsfeld & Katz: via opinion leaders.', hi: 'द्वि-चरणीय प्रवाह — लाज़र्सफ़ेल्ड व काट्ज़: जनमत नेताओं के माध्यम से।' },
        { en: 'Cultivation — Gerbner; Spiral of silence — Noelle-Neumann; Uses & gratifications — Katz & Blumler.', hi: 'संवर्धन — गर्बनर; मौन का सर्पिल — नोएल-न्यूमैन; उपयोग व संतुष्टि — काट्ज़ व ब्लमलर।' },
        { en: 'McLuhan: "medium is the message" and "global village".', hi: 'मैकलुहान: "माध्यम ही संदेश है" और "वैश्विक गाँव"।' },
        { en: 'Hicky\'s Bengal Gazette (1780) — first newspaper of India.', hi: 'हिक्की का बंगाल गज़ट (1780) — भारत का पहला समाचार-पत्र।' },
        { en: 'Prasar Bharati (1997) — autonomous body for AIR and Doordarshan.', hi: 'प्रसार भारती (1997) — आकाशवाणी और दूरदर्शन की स्वायत्त संस्था।' }
      ],
      example: {
        en: 'When TV channels repeatedly cover Delhi\'s winter smog, people start discussing air pollution as a top issue — agenda-setting. A villager who trusts the sarpanch\'s view on a new scheme, which the sarpanch learnt from the radio, shows two-step flow.',
        hi: 'जब टीवी चैनल बार-बार दिल्ली के शीतकालीन धुंध (स्मॉग) को दिखाते हैं, तो लोग वायु प्रदूषण को सबसे बड़ा मुद्दा मानकर चर्चा करने लगते हैं — एजेंडा निर्धारण। एक ग्रामीण जो नई योजना पर सरपंच की राय पर भरोसा करता है, और सरपंच ने यह रेडियो से जाना — द्वि-चरणीय प्रवाह।'
      },
      table: {
        title: 'Mass media theories',
        head: ['Theory', 'Proponent', 'Core idea'],
        rows: [
          ['Agenda-setting', 'McCombs & Shaw', 'What to think about'],
          ['Two-step flow', 'Lazarsfeld & Katz', 'Opinion leaders filter media'],
          ['Uses & gratifications', 'Katz, Blumler', 'Active audience picks media'],
          ['Cultivation', 'Gerbner', 'Heavy TV shapes reality view'],
          ['Spiral of silence', 'Noelle-Neumann', 'Minority views stay silent'],
          ['Medium is the message', 'McLuhan', 'Medium shapes meaning']
        ]
      },
      trick: {
        en: '"Gerbner Grows (cultivates) beliefs; McCombs makes the Menu (agenda); Noelle goes No-talk (silence)."',
        hi: '"गर्बनर = खेती (संवर्धन); मैककॉम्ब्स = मेन्यू (एजेंडा); नोएल = नो-बोल (मौन)।"'
      },
      mindmap: {
        label: 'Mass Media',
        children: [
          { label: 'Types', children: [{ label: 'Print' }, { label: 'Electronic' }, { label: 'New media' }] },
          { label: 'Functions', children: [{ label: 'Surveillance' }, { label: 'Correlation' }, { label: 'Transmission of heritage' }, { label: 'Entertainment' }] },
          { label: 'Theories', children: [{ label: 'Agenda-setting' }, { label: 'Two-step flow' }, { label: 'Cultivation' }, { label: 'Spiral of silence' }] },
          { label: 'India', children: [{ label: 'Hicky 1780' }, { label: 'AIR 1936' }, { label: 'Prasar Bharati 1997' }] }
        ]
      },
      asked: {
        en: 'Match theory with proponent; characteristics of mass audience; McLuhan quotes; functions of mass media; occasionally Indian media milestones.',
        hi: 'सिद्धांत का प्रवर्तक से मिलान; जन श्रोता की विशेषताएँ; मैकलुहान के कथन; जनसंचार के कार्य; कभी-कभी भारतीय मीडिया के पड़ाव।'
      }
    }
  ]
});

window.NETDATA.questions.push(
  {
    id: 'p4-q1', unit: 'p4', topic: 'p4-t1', kind: 'pyq',
    q: { en: 'Match List-I with List-II:<br>A. Kinesics<br>B. Proxemics<br>C. Haptics<br>D. Chronemics<br><br>I. Use of time<br>II. Touch<br>III. Body movements and gestures<br>IV. Use of space and distance', hi: 'सूची-I को सूची-II से मिलाइए:<br>A. काइनेसिक्स<br>B. प्रॉक्सेमिक्स<br>C. हैप्टिक्स<br>D. क्रोनेमिक्स<br><br>I. समय का प्रयोग<br>II. स्पर्श<br>III. शारीरिक गतिविधियाँ और हाव-भाव<br>IV. स्थान और दूरी का प्रयोग' },
    options: ['A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-II, D-I', 'A-III, B-IV, C-I, D-II', 'A-II, B-IV, C-III, D-I'],
    answer: 0,
    explain: { en: 'Kinesics = body movement (III); Proxemics = space (IV); Haptics = touch (II); Chronemics = time (I). Option 2 swaps kinesics and proxemics; option 3 swaps haptics and chronemics; option 4 swaps kinesics and haptics.', hi: 'काइनेसिक्स = शारीरिक गतिविधि (III); प्रॉक्सेमिक्स = स्थान (IV); हैप्टिक्स = स्पर्श (II); क्रोनेमिक्स = समय (I)। विकल्प 2 में काइनेसिक्स-प्रॉक्सेमिक्स उलटे; विकल्प 3 में हैप्टिक्स-क्रोनेमिक्स; विकल्प 4 में काइनेसिक्स-हैप्टिक्स।' }
  },
  {
    id: 'p4-q2', unit: 'p4', topic: 'p4-t1', kind: 'practice',
    q: { en: 'Communication between a Japanese professor and an Indian research scholar who come from different cultural backgrounds is called:', hi: 'भिन्न सांस्कृतिक पृष्ठभूमि वाले एक जापानी प्रोफ़ेसर और एक भारतीय शोधार्थी के बीच संप्रेषण क्या कहलाता है?' },
    options: [{ en: 'Intracultural communication', hi: 'अंतः-सांस्कृतिक संप्रेषण' }, { en: 'Intrapersonal communication', hi: 'अंतःवैयक्तिक संप्रेषण' }, { en: 'Intercultural communication', hi: 'अंतर-सांस्कृतिक संप्रेषण' }, { en: 'Mass communication', hi: 'जनसंचार' }],
    answer: 2,
    explain: { en: 'Different cultures = intercultural. Intracultural is within the same culture; intrapersonal is with oneself; mass communication uses media to reach large audiences.', hi: 'भिन्न संस्कृतियाँ = अंतर-सांस्कृतिक। अंतः-सांस्कृतिक एक ही संस्कृति के भीतर होता है; अंतःवैयक्तिक स्वयं से; जनसंचार मीडिया द्वारा बड़े श्रोता वर्ग तक।' }
  },
  {
    id: 'p4-q3', unit: 'p4', topic: 'p4-t1', kind: 'pyq',
    q: { en: 'Which of the following is NOT a characteristic of communication?', hi: 'निम्न में से कौन-सी संप्रेषण की विशेषता नहीं है?' },
    options: [{ en: 'It is a continuous process', hi: 'यह एक सतत प्रक्रिया है' }, { en: 'It is reversible — a message once sent can be fully taken back', hi: 'यह प्रतिवर्ती है — एक बार भेजा गया संदेश पूरी तरह वापस लिया जा सकता है' }, { en: 'It is contextual', hi: 'यह संदर्भ-आधारित है' }, { en: 'It can be verbal as well as non-verbal', hi: 'यह शाब्दिक भी हो सकता है और अशाब्दिक भी' }],
    answer: 1,
    explain: { en: 'Communication is irreversible — once something is said, its effect cannot be fully undone. It is continuous, contextual, and both verbal and non-verbal.', hi: 'संप्रेषण अपरिवर्तनीय है — एक बार कही गई बात का प्रभाव पूरी तरह मिटाया नहीं जा सकता। यह सतत, संदर्भ-आधारित, और शाब्दिक व अशाब्दिक दोनों है।' }
  },
  {
    id: 'p4-q4', unit: 'p4', topic: 'p4-t1', kind: 'practice',
    q: { en: 'The tone, pitch, pause and loudness of voice used while speaking are studied under:', hi: 'बोलते समय आवाज़ का स्वर, तारत्व, विराम और तीव्रता किसके अंतर्गत अध्ययन किए जाते हैं?' },
    options: [{ en: 'Kinesics', hi: 'काइनेसिक्स' }, { en: 'Haptics', hi: 'हैप्टिक्स' }, { en: 'Proxemics', hi: 'प्रॉक्सेमिक्स' }, { en: 'Paralanguage', hi: 'पैरालैंग्वेज (परा-भाषा)' }],
    answer: 3,
    explain: { en: 'Paralanguage covers vocal cues beyond the words themselves. Kinesics = body movement; haptics = touch; proxemics = space.', hi: 'पैरालैंग्वेज शब्दों से परे आवाज़ के संकेतों को समेटती है। काइनेसिक्स = शारीरिक गति; हैप्टिक्स = स्पर्श; प्रॉक्सेमिक्स = स्थान।' }
  },
  {
    id: 'p4-q5', unit: 'p4', topic: 'p4-t2', kind: 'pyq',
    q: { en: 'A teacher uses highly technical terms that the students do not understand. This is an example of:', hi: 'एक शिक्षक अत्यधिक तकनीकी शब्दों का प्रयोग करता है जिन्हें छात्र नहीं समझते। यह किसका उदाहरण है?' },
    options: [{ en: 'Semantic barrier', hi: 'अर्थगत बाधा' }, { en: 'Physical barrier', hi: 'भौतिक बाधा' }, { en: 'Physiological barrier', hi: 'शारीरिक बाधा' }, { en: 'Organisational barrier', hi: 'संगठनात्मक बाधा' }],
    answer: 0,
    explain: { en: 'Jargon and problems of word meaning are semantic barriers. Physical = noise/distance; physiological = hearing or health problems; organisational = hierarchy and structure.', hi: 'शब्दजाल और शब्दार्थ की समस्याएँ अर्थगत बाधाएँ हैं। भौतिक = शोर/दूरी; शारीरिक = श्रवण या स्वास्थ्य समस्याएँ; संगठनात्मक = पदानुक्रम और संरचना।' }
  },
  {
    id: 'p4-q6', unit: 'p4', topic: 'p4-t2', kind: 'pyq',
    q: { en: 'Which of the following contribute to effective classroom communication?<br>(a) Two-way interaction with feedback<br>(b) Using jargon to impress students<br>(c) Maintaining eye contact with the whole class<br>(d) Active listening to students\' questions<br>(e) Speaking in a monotonous voice<br>Choose the correct answer:', hi: 'निम्न में से कौन-से प्रभावी कक्षा संप्रेषण में योगदान देते हैं?<br>(a) प्रतिपुष्टि सहित द्विमार्गी अंतःक्रिया<br>(b) छात्रों को प्रभावित करने हेतु शब्दजाल का प्रयोग<br>(c) पूरी कक्षा से नेत्र संपर्क बनाए रखना<br>(d) छात्रों के प्रश्नों को सक्रियता से सुनना<br>(e) एकरस आवाज़ में बोलना<br>सही उत्तर चुनिए:' },
    options: ['(a), (b), (c) only', '(b), (d), (e) only', '(c), (d), (e) only', '(a), (c), (d) only'],
    answer: 3,
    explain: { en: 'Feedback (a), eye contact (c) and active listening (d) improve communication. Jargon (b) creates a semantic barrier and a monotonous voice (e) reduces attention — so any option including them is wrong.', hi: 'प्रतिपुष्टि (a), नेत्र संपर्क (c) और सक्रिय श्रवण (d) संप्रेषण सुधारते हैं। शब्दजाल (b) अर्थगत बाधा बनाता है और एकरस आवाज़ (e) ध्यान घटाती है — इसलिए इन्हें शामिल करने वाला कोई भी विकल्प गलत है।' }
  },
  {
    id: 'p4-q7', unit: 'p4', topic: 'p4-t2', kind: 'practice',
    q: { en: 'A student is so anxious about failing that she cannot concentrate on what the teacher says. This is a:', hi: 'एक छात्रा असफल होने की चिंता में इतनी डूबी है कि वह शिक्षक की बात पर ध्यान नहीं दे पाती। यह है:' },
    options: [{ en: 'Semantic barrier', hi: 'अर्थगत बाधा' }, { en: 'Psychological barrier', hi: 'मनोवैज्ञानिक बाधा' }, { en: 'Cultural barrier', hi: 'सांस्कृतिक बाधा' }, { en: 'Physical barrier', hi: 'भौतिक बाधा' }],
    answer: 1,
    explain: { en: 'Anxiety, emotions and lack of attention are psychological barriers. No word-meaning, cultural or environmental problem is described.', hi: 'चिंता, भावनाएँ और ध्यान की कमी मनोवैज्ञानिक बाधाएँ हैं। यहाँ शब्दार्थ, संस्कृति या पर्यावरण की कोई समस्या नहीं है।' }
  },
  {
    id: 'p4-q8', unit: 'p4', topic: 'p4-t3', kind: 'pyq',
    q: { en: 'Match List-I (Model) with List-II (Feature):<br>A. Lasswell<br>B. Shannon–Weaver<br>C. Berlo<br>D. Osgood–Schramm<br><br>I. Source–Message–Channel–Receiver<br>II. Circular model; encoder–interpreter–decoder<br>III. Who says what in which channel to whom with what effect<br>IV. Mathematical model that introduced noise', hi: 'सूची-I (मॉडल) को सूची-II (विशेषता) से मिलाइए:<br>A. लासवेल<br>B. शैनन–वीवर<br>C. बर्लो<br>D. ऑसगुड–श्रैम<br><br>I. स्रोत–संदेश–माध्यम–प्राप्तकर्ता<br>II. वृत्ताकार मॉडल; कूटक–व्याख्याता–विकूटक<br>III. कौन, क्या, किस माध्यम से, किसको, किस प्रभाव के साथ<br>IV. गणितीय मॉडल जिसने शोर जोड़ा' },
    options: ['A-IV, B-III, C-I, D-II', 'A-III, B-IV, C-II, D-I', 'A-III, B-IV, C-I, D-II', 'A-I, B-IV, C-III, D-II'],
    answer: 2,
    explain: { en: 'Lasswell = 5 questions (III); Shannon–Weaver = noise (IV); Berlo = SMCR (I); Osgood–Schramm = circular (II). Option 1 swaps Lasswell and Shannon; option 2 swaps Berlo and Schramm; option 4 swaps Lasswell and Berlo.', hi: 'लासवेल = 5 प्रश्न (III); शैनन–वीवर = शोर (IV); बर्लो = SMCR (I); ऑसगुड–श्रैम = वृत्ताकार (II)। विकल्प 1 में लासवेल-शैनन उलटे; विकल्प 2 में बर्लो-श्रैम; विकल्प 4 में लासवेल-बर्लो।' }
  },
  {
    id: 'p4-q9', unit: 'p4', topic: 'p4-t3', kind: 'pyq',
    q: { en: 'Arrange the following communication models in chronological order (earliest first):<br>(a) Berlo\'s SMCR model<br>(b) Aristotle\'s model<br>(c) Shannon–Weaver model<br>(d) Lasswell\'s model<br>(e) Osgood–Schramm model', hi: 'निम्नलिखित संप्रेषण मॉडलों को कालक्रम में लगाइए (सबसे पहले वाला पहले):<br>(a) बर्लो का SMCR मॉडल<br>(b) अरस्तू का मॉडल<br>(c) शैनन–वीवर मॉडल<br>(d) लासवेल का मॉडल<br>(e) ऑसगुड–श्रैम मॉडल' },
    options: ['(b), (c), (d), (e), (a)', '(b), (d), (c), (a), (e)', '(d), (b), (c), (e), (a)', '(b), (d), (c), (e), (a)'],
    answer: 3,
    explain: { en: 'Aristotle (ancient) → Lasswell (1948) → Shannon–Weaver (1949) → Osgood–Schramm (1954) → Berlo (1960). Option 1 puts Shannon before Lasswell; option 2 puts Berlo before Schramm; option 3 puts Lasswell before Aristotle.', hi: 'अरस्तू (प्राचीन) → लासवेल (1948) → शैनन–वीवर (1949) → ऑसगुड–श्रैम (1954) → बर्लो (1960)। विकल्प 1 में शैनन लासवेल से पहले; विकल्प 2 में बर्लो श्रैम से पहले; विकल्प 3 में लासवेल अरस्तू से पहले।' }
  },
  {
    id: 'p4-q10', unit: 'p4', topic: 'p4-t3', kind: 'practice',
    q: { en: 'In Berlo\'s SMCR model, the "Channel" refers to:', hi: 'बर्लो के SMCR मॉडल में "माध्यम (Channel)" का अर्थ है:' },
    options: [{ en: 'Only television and radio', hi: 'केवल टेलीविज़न और रेडियो' }, { en: 'The five human senses', hi: 'मनुष्य की पाँच इंद्रियाँ' }, { en: 'The feedback loop', hi: 'प्रतिपुष्टि चक्र' }, { en: 'The noise in the system', hi: 'तंत्र में शोर' }],
    answer: 1,
    explain: { en: 'Berlo described the channel as the five senses — hearing, seeing, touching, smelling, tasting. It is not limited to mass media, and Berlo\'s model does not include feedback or noise explicitly.', hi: 'बर्लो ने माध्यम को पाँच इंद्रियों के रूप में बताया — सुनना, देखना, छूना, सूँघना, चखना। यह केवल जनसंचार माध्यमों तक सीमित नहीं है, और बर्लो के मॉडल में प्रतिपुष्टि या शोर स्पष्ट रूप से नहीं है।' }
  },
  {
    id: 'p4-q11', unit: 'p4', topic: 'p4-t3', kind: 'pyq',
    q: { en: 'Assertion (A): The Shannon–Weaver model is called a linear model of communication.<br>Reason (R): It was developed to improve the efficiency of telephone/technical transmission and in its original form did not include feedback.', hi: 'अभिकथन (A): शैनन–वीवर मॉडल को संप्रेषण का रेखीय मॉडल कहा जाता है।<br>तर्क (R): इसे टेलीफ़ोन/तकनीकी संचरण की दक्षता सुधारने के लिए विकसित किया गया था और इसके मूल रूप में प्रतिपुष्टि नहीं थी।' },
    options: [
      { en: 'Both A and R are true and R is the correct explanation of A', hi: 'A और R दोनों सही हैं और R, A की सही व्याख्या है' },
      { en: 'Both A and R are true but R is NOT the correct explanation of A', hi: 'A और R दोनों सही हैं परंतु R, A की सही व्याख्या नहीं है' },
      { en: 'A is true but R is false', hi: 'A सही है परंतु R गलत है' },
      { en: 'A is false but R is true', hi: 'A गलत है परंतु R सही है' }
    ],
    answer: 0,
    explain: { en: 'A model is linear because the message flows one way without feedback — which is exactly what R states. So both are true and R explains A.', hi: 'मॉडल रेखीय इसलिए है क्योंकि संदेश बिना प्रतिपुष्टि के एक ही दिशा में बहता है — ठीक यही R कहता है। अतः दोनों सही हैं और R, A की व्याख्या करता है।' }
  },
  {
    id: 'p4-q12', unit: 'p4', topic: 'p4-t4', kind: 'pyq',
    q: { en: 'Match List-I (Theory) with List-II (Proponent):<br>A. Agenda-setting<br>B. Cultivation theory<br>C. Spiral of silence<br>D. Two-step flow<br><br>I. Elisabeth Noelle-Neumann<br>II. Lazarsfeld and Katz<br>III. McCombs and Shaw<br>IV. George Gerbner', hi: 'सूची-I (सिद्धांत) को सूची-II (प्रवर्तक) से मिलाइए:<br>A. एजेंडा निर्धारण<br>B. संवर्धन सिद्धांत<br>C. मौन का सर्पिल<br>D. द्वि-चरणीय प्रवाह<br><br>I. एलिज़ाबेथ नोएल-न्यूमैन<br>II. लाज़र्सफ़ेल्ड और काट्ज़<br>III. मैककॉम्ब्स और शॉ<br>IV. जॉर्ज गर्बनर' },
    options: ['A-IV, B-III, C-I, D-II', 'A-III, B-IV, C-I, D-II', 'A-III, B-I, C-IV, D-II', 'A-II, B-IV, C-I, D-III'],
    answer: 1,
    explain: { en: 'Agenda-setting = McCombs & Shaw (III); Cultivation = Gerbner (IV); Spiral of silence = Noelle-Neumann (I); Two-step flow = Lazarsfeld & Katz (II). The other options swap these pairs.', hi: 'एजेंडा निर्धारण = मैककॉम्ब्स व शॉ (III); संवर्धन = गर्बनर (IV); मौन का सर्पिल = नोएल-न्यूमैन (I); द्वि-चरणीय प्रवाह = लाज़र्सफ़ेल्ड व काट्ज़ (II)। अन्य विकल्पों में ये जोड़े उलटे हैं।' }
  },
  {
    id: 'p4-q13', unit: 'p4', topic: 'p4-t4', kind: 'practice',
    q: { en: '"The medium is the message" was said by:', hi: '"माध्यम ही संदेश है (The medium is the message)" किसने कहा?' },
    options: [{ en: 'Harold Lasswell', hi: 'हैरोल्ड लासवेल' }, { en: 'Wilbur Schramm', hi: 'विल्बर श्रैम' }, { en: 'Marshall McLuhan', hi: 'मार्शल मैकलुहान' }, { en: 'Noam Chomsky', hi: 'नोम चॉम्स्की' }],
    answer: 2,
    explain: { en: 'Marshall McLuhan (Understanding Media, 1964) also coined "global village". Lasswell gave the 5-question model; Schramm the circular model; Chomsky is known for linguistics and the propaganda model.', hi: 'मार्शल मैकलुहान (Understanding Media, 1964) ने "वैश्विक गाँव" शब्द भी दिया। लासवेल ने 5-प्रश्न मॉडल दिया; श्रैम ने वृत्ताकार मॉडल; चॉम्स्की भाषाविज्ञान और प्रोपेगैंडा मॉडल के लिए जाने जाते हैं।' }
  },
  {
    id: 'p4-q14', unit: 'p4', topic: 'p4-t4', kind: 'practice',
    q: { en: 'Which of the following is NOT a characteristic of a mass communication audience?', hi: 'निम्न में से कौन-सी जनसंचार श्रोता वर्ग की विशेषता नहीं है?' },
    options: [{ en: 'Large in size', hi: 'बड़ा आकार' }, { en: 'Heterogeneous', hi: 'विषमांगी' }, { en: 'Anonymous to the sender', hi: 'प्रेषक के लिए अनाम' }, { en: 'Gives immediate face-to-face feedback', hi: 'तुरंत आमने-सामने प्रतिपुष्टि देता है' }],
    answer: 3,
    explain: { en: 'Mass audiences give delayed, indirect and limited feedback (letters, ratings, comments). They are large, heterogeneous and anonymous.', hi: 'जन श्रोता विलंबित, अप्रत्यक्ष और सीमित प्रतिपुष्टि देते हैं (पत्र, रेटिंग, टिप्पणियाँ)। वे बड़े, विषमांगी और अनाम होते हैं।' }
  },
  {
    id: 'p4-q15', unit: 'p4', topic: 'p4-t4', kind: 'practice',
    q: { en: 'According to agenda-setting theory, mass media mainly:', hi: 'एजेंडा निर्धारण सिद्धांत के अनुसार जनसंचार माध्यम मुख्यतः:' },
    options: [
      { en: 'Tell people what to think about', hi: 'लोगों को बताते हैं कि किस बारे में सोचें' },
      { en: 'Tell people exactly what opinion to hold', hi: 'लोगों को ठीक-ठीक बताते हैं कि कौन-सा मत रखें' },
      { en: 'Have no influence on the public', hi: 'जनता पर कोई प्रभाव नहीं डालते' },
      { en: 'Only entertain the audience', hi: 'केवल श्रोताओं का मनोरंजन करते हैं' }
    ],
    answer: 0,
    explain: { en: 'McCombs and Shaw: media are not always successful in telling people what to think, but very successful in telling them what to think about (issue salience). Option 2 is closer to the hypodermic model; options 3 and 4 contradict the theory.', hi: 'मैककॉम्ब्स और शॉ: मीडिया यह बताने में हमेशा सफल नहीं कि क्या सोचें, पर यह बताने में बहुत सफल है कि किस बारे में सोचें (मुद्दे की प्रमुखता)। विकल्प 2 हाइपोडर्मिक मॉडल के निकट है; विकल्प 3 और 4 सिद्धांत के विपरीत हैं।' }
  }
);
