window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p3',
  paper: 1,
  code: 'Unit III',
  title: { en: 'Comprehension', hi: 'बोधगम्यता (गद्यांश)' },
  tier: 2,
  weight: { en: '~5 questions (10 marks) — one passage', hi: '~5 प्रश्न (10 अंक) — एक गद्यांश' },
  hours: 1.5,
  overview: {
    en: 'NTA gives one unseen passage (usually 300–500 words, on environment, education, society, economy or science) followed by 5 questions. No syllabus to memorise — marks depend on method: reading speed, identifying the question type, and choosing answers strictly from the passage. Practise with a timer: aim for 6–8 minutes per passage.',
    hi: 'NTA एक अपठित गद्यांश देता है (प्रायः 300–500 शब्द, पर्यावरण, शिक्षा, समाज, अर्थव्यवस्था या विज्ञान पर) और उसके बाद 5 प्रश्न। रटने को कुछ नहीं — अंक विधि पर निर्भर हैं: पढ़ने की गति, प्रश्न का प्रकार पहचानना, और उत्तर केवल गद्यांश से चुनना। टाइमर के साथ अभ्यास करें: एक गद्यांश पर 6–8 मिनट का लक्ष्य रखें।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'Original practice passages written for this app'],
  topics: [
    {
      id: 'p3-t1',
      title: { en: 'Reading Strategy for NET Passages', hi: 'NET गद्यांश के लिए पठन रणनीति' },
      concept: {
        en: '<p>A reliable 4-step method:</p><ul><li><b>1. Glance at the questions first (30 seconds)</b> — just the stems, not options. Now you know what to look for.</li><li><b>2. Skim the passage</b> — read the first and last paragraph carefully and the first line of each middle paragraph. Find the <b>main idea</b> and the author\'s <b>tone</b>.</li><li><b>3. Read actively</b> — note signal words: <i>however, but, yet</i> (contrast — the author\'s real view often follows); <i>therefore, thus, hence</i> (conclusion); <i>for example</i> (supporting detail, rarely the main idea); <i>moreover, also</i> (addition).</li><li><b>4. Answer by evidence</b> — for each question, locate the line in the passage (<b>scanning</b>) and eliminate options.</li></ul><p><b>Skimming</b> = fast reading for the general idea. <b>Scanning</b> = searching for a specific fact (name, number, keyword).</p><p><b>Golden rule</b>: the answer must be supported by the passage — not by your own knowledge, even if your knowledge is correct. In Hindi medium, if a Hindi translation seems unclear, check the English version (NTA states the English version is final in case of doubt).</p>',
        hi: '<p>एक भरोसेमंद 4-चरणीय विधि:</p><ul><li><b>1. पहले प्रश्नों पर नज़र डालें (30 सेकंड)</b> — केवल प्रश्न, विकल्प नहीं। अब आपको पता है कि क्या खोजना है।</li><li><b>2. गद्यांश को सरसरी तौर पर पढ़ें (Skimming)</b> — पहला और अंतिम अनुच्छेद ध्यान से, और बीच के अनुच्छेदों की पहली पंक्ति। <b>मुख्य विचार</b> और लेखक का <b>स्वर (tone)</b> पहचानें।</li><li><b>3. सक्रिय पठन</b> — संकेत शब्दों पर ध्यान दें: <i>however, but, yet / परंतु, किंतु, फिर भी</i> (विरोध — लेखक का असली मत प्रायः इसके बाद आता है); <i>therefore, thus / अतः, इसलिए</i> (निष्कर्ष); <i>for example / उदाहरण के लिए</i> (सहायक विवरण, शायद ही मुख्य विचार); <i>moreover, also / इसके अतिरिक्त</i> (जोड़)।</li><li><b>4. प्रमाण से उत्तर दें</b> — हर प्रश्न के लिए गद्यांश में पंक्ति खोजें (<b>Scanning</b>) और विकल्पों को हटाते जाएँ।</li></ul><p><b>Skimming (सरसरी पठन)</b> = सामान्य विचार हेतु तेज़ पढ़ना। <b>Scanning (खोज पठन)</b> = किसी विशिष्ट तथ्य (नाम, संख्या, मुख्य शब्द) की खोज।</p><p><b>स्वर्ण नियम</b>: उत्तर गद्यांश से समर्थित होना चाहिए — आपके अपने ज्ञान से नहीं, भले ही आपका ज्ञान सही हो। हिंदी माध्यम में यदि अनुवाद अस्पष्ट लगे तो अंग्रेज़ी संस्करण देखें (NTA के अनुसार संदेह की स्थिति में अंग्रेज़ी संस्करण अंतिम माना जाता है)।</p>'
      },
      keyPoints: [
        { en: 'Read question stems first, then skim the passage.', hi: 'पहले प्रश्न पढ़ें, फिर गद्यांश को सरसरी तौर पर पढ़ें।' },
        { en: 'Skimming = general idea; scanning = specific fact.', hi: 'Skimming = सामान्य विचार; Scanning = विशिष्ट तथ्य।' },
        { en: 'The first and last paragraphs usually carry the main idea and conclusion.', hi: 'पहला और अंतिम अनुच्छेद प्रायः मुख्य विचार और निष्कर्ष रखते हैं।' },
        { en: 'After "however/but/yet", the author\'s real position usually appears.', hi: '"however/but/yet (परंतु/किंतु)" के बाद प्रायः लेखक का असली मत आता है।' },
        { en: 'Answer only from the passage; outside knowledge is a trap.', hi: 'उत्तर केवल गद्यांश से दें; बाहरी ज्ञान एक जाल है।' },
        { en: 'No negative marking: never leave a passage question blank.', hi: 'नकारात्मक अंकन नहीं: गद्यांश का कोई प्रश्न खाली न छोड़ें।' },
        { en: 'Target time: 6–8 minutes per passage of 5 questions.', hi: 'लक्ष्य समय: 5 प्रश्नों वाले गद्यांश पर 6–8 मिनट।' }
      ],
      example: {
        en: 'If a question asks "According to the passage, what reduces flood peaks?", scan for the word "flood" — do not reread the whole passage. If a question asks "The passage is mainly about…", use your skim of the first and last paragraphs.',
        hi: 'यदि प्रश्न है "गद्यांश के अनुसार बाढ़ के शिखर को क्या कम करता है?", तो "बाढ़" शब्द को खोजें — पूरा गद्यांश दोबारा न पढ़ें। यदि प्रश्न है "गद्यांश मुख्यतः किस बारे में है…", तो पहले और अंतिम अनुच्छेद की सरसरी पढ़ाई का उपयोग करें।'
      },
      table: {
        title: 'Signal words',
        head: ['Signal', 'Meaning', 'What to do'],
        rows: [
          ['however, but, yet, although', 'Contrast', 'Author\'s real view often follows'],
          ['therefore, thus, hence, so', 'Conclusion', 'Good source for main idea / inference'],
          ['for example, such as', 'Illustration', 'Supporting detail, not main idea'],
          ['moreover, furthermore, also', 'Addition', 'Same direction of argument'],
          ['because, since, due to', 'Cause', 'Use for "why" questions']
        ]
      },
      trick: {
        en: '"Q-S-R-E": Questions → Skim → Read actively → Evidence. "If it is not in the passage, it is not the answer."',
        hi: '"प्र-स-स-प्र": प्रश्न → सरसरी पठन → सक्रिय पठन → प्रमाण। "जो गद्यांश में नहीं, वह उत्तर नहीं।"'
      },
      mindmap: {
        label: 'Passage Strategy',
        children: [
          { label: 'Before', children: [{ label: 'Read question stems' }] },
          { label: 'Skim', children: [{ label: 'First & last paragraph' }, { label: 'Main idea, tone' }] },
          { label: 'Active reading', children: [{ label: 'Contrast words' }, { label: 'Conclusion words' }] },
          { label: 'Answer', children: [{ label: 'Scan for line' }, { label: 'Eliminate' }, { label: 'No outside knowledge' }] }
        ]
      },
      asked: {
        en: 'Every NET paper has one passage with 5 questions; usual mix: 1 main idea/title, 2 factual (according to the passage), 1 inference, 1 tone/vocabulary or "which is NOT stated".',
        hi: 'हर NET प्रश्नपत्र में 5 प्रश्नों वाला एक गद्यांश होता है; सामान्य मिश्रण: 1 मुख्य विचार/शीर्षक, 2 तथ्यात्मक (गद्यांश के अनुसार), 1 अनुमान, 1 स्वर/शब्दार्थ या "कौन-सा नहीं कहा गया"।'
      }
    },
    {
      id: 'p3-t2',
      title: { en: 'Question Types and Common Traps', hi: 'प्रश्नों के प्रकार और सामान्य जाल' },
      concept: {
        en: '<ul><li><b>Main idea / central theme</b>: choose the option that covers the <i>whole</i> passage. Traps: an option that is true but only a detail (too narrow), or one that goes beyond the passage (too broad).</li><li><b>Suitable title</b>: same as main idea, in short form. Avoid catchy titles that cover only one paragraph.</li><li><b>Factual / "according to the passage"</b>: scan and match. Trap: same words as the passage but changed meaning (e.g. "always" instead of "often").</li><li><b>Inference</b>: not directly stated but must follow logically. Choose the option the passage <i>supports</i>, not one that merely could be true. Trap: extreme words — <i>all, never, only, always</i>.</li><li><b>Tone / attitude</b>: common answers — analytical, critical, objective, concerned, optimistic, cautionary. Extreme tones (angry, sarcastic, indifferent) are rarely correct in academic passages.</li><li><b>Vocabulary in context</b>: meaning <i>as used in the passage</i>, not the dictionary\'s first meaning. Replace the word with each option and reread the sentence.</li><li><b>"Which is NOT stated / NOT true"</b>: tick off each option you find in the passage; the leftover is the answer.</li><li><b>Purpose of an example</b>: an example always supports a nearby claim — find that claim.</li></ul>',
        hi: '<ul><li><b>मुख्य विचार / केंद्रीय विषय</b>: वह विकल्प चुनें जो <i>पूरे</i> गद्यांश को समेटे। जाल: ऐसा विकल्प जो सही है पर केवल एक विवरण है (बहुत संकीर्ण), या जो गद्यांश से आगे जाता है (बहुत व्यापक)।</li><li><b>उपयुक्त शीर्षक</b>: मुख्य विचार ही, छोटे रूप में। केवल एक अनुच्छेद को समेटने वाले आकर्षक शीर्षकों से बचें।</li><li><b>तथ्यात्मक / "गद्यांश के अनुसार"</b>: खोजें और मिलाएँ। जाल: गद्यांश वाले शब्द पर बदला हुआ अर्थ (जैसे "प्रायः" की जगह "हमेशा")।</li><li><b>अनुमान (Inference)</b>: सीधे नहीं कहा गया पर तार्किक रूप से निकलता है। वह विकल्प चुनें जिसे गद्यांश <i>समर्थन</i> दे, न कि जो केवल सच हो सकता है। जाल: अतिवादी शब्द — <i>सभी, कभी नहीं, केवल, हमेशा</i>।</li><li><b>स्वर / दृष्टिकोण (Tone)</b>: सामान्य उत्तर — विश्लेषणात्मक, आलोचनात्मक, वस्तुनिष्ठ, चिंतित, आशावादी, सावधान करने वाला। अतिवादी स्वर (क्रोधित, व्यंग्यात्मक, उदासीन) शैक्षणिक गद्यांशों में शायद ही सही होते हैं।</li><li><b>संदर्भ में शब्दार्थ</b>: <i>गद्यांश में प्रयुक्त</i> अर्थ, शब्दकोश का पहला अर्थ नहीं। हर विकल्प को शब्द की जगह रखकर वाक्य दोबारा पढ़ें।</li><li><b>"कौन-सा नहीं कहा गया / सत्य नहीं"</b>: गद्यांश में मिलने वाले हर विकल्प पर निशान लगाएँ; बचा हुआ उत्तर है।</li><li><b>उदाहरण का उद्देश्य</b>: उदाहरण हमेशा पास के किसी दावे का समर्थन करता है — वह दावा खोजें।</li></ul>'
      },
      keyPoints: [
        { en: 'Main idea must cover the whole passage — not too narrow, not too broad.', hi: 'मुख्य विचार पूरे गद्यांश को समेटे — न बहुत संकीर्ण, न बहुत व्यापक।' },
        { en: 'Inference = what the passage supports, not what might be true in the real world.', hi: 'अनुमान = जिसे गद्यांश समर्थन दे, न कि जो वास्तविक संसार में सच हो सकता है।' },
        { en: 'Extreme words (always, never, only, all) usually signal wrong options.', hi: 'अतिवादी शब्द (हमेशा, कभी नहीं, केवल, सभी) प्रायः गलत विकल्प का संकेत हैं।' },
        { en: 'Academic passages usually have a balanced/analytical tone, not an extreme one.', hi: 'शैक्षणिक गद्यांशों का स्वर प्रायः संतुलित/विश्लेषणात्मक होता है, अतिवादी नहीं।' },
        { en: 'Vocabulary questions test meaning in context.', hi: 'शब्दार्थ प्रश्न संदर्भ में अर्थ परखते हैं।' },
        { en: 'For "NOT stated" questions, eliminate what is stated.', hi: '"नहीं कहा गया" प्रश्नों में जो कहा गया है उसे हटाएँ।' }
      ],
      example: {
        en: 'Passage says: "Restored wetlands rarely regain their full range of species." Option "Restored wetlands never support any species" = too extreme (wrong). Option "Restoration cannot fully replace natural wetlands" = supported inference (right).',
        hi: 'गद्यांश कहता है: "पुनर्स्थापित आर्द्रभूमियाँ शायद ही अपनी सभी प्रजातियाँ वापस पाती हैं।" विकल्प "पुनर्स्थापित आर्द्रभूमियों में कोई प्रजाति नहीं रहती" = अतिवादी (गलत)। विकल्प "पुनर्स्थापन प्राकृतिक आर्द्रभूमि की पूरी तरह भरपाई नहीं कर सकता" = समर्थित अनुमान (सही)।'
      },
      table: {
        title: 'Question type → approach',
        head: ['Type', 'Approach', 'Main trap'],
        rows: [
          ['Main idea / title', 'First + last paragraph', 'Detail posing as main idea'],
          ['Factual', 'Scan keyword', 'Changed qualifier (often → always)'],
          ['Inference', 'Must follow from text', 'Outside knowledge, extreme words'],
          ['Tone', 'Look at adjectives', 'Extreme emotions'],
          ['Vocabulary', 'Substitute in sentence', 'Dictionary meaning'],
          ['NOT stated', 'Tick off stated ones', 'Reading too fast']
        ]
      },
      trick: {
        en: '"Goldilocks rule" for main idea: not too narrow, not too broad — just right.',
        hi: 'मुख्य विचार का "सही नाप" नियम: न बहुत छोटा, न बहुत बड़ा — बिल्कुल सही।'
      },
      mindmap: {
        label: 'Question Types',
        children: [
          { label: 'Global', children: [{ label: 'Main idea' }, { label: 'Title' }, { label: 'Tone' }] },
          { label: 'Local', children: [{ label: 'Factual' }, { label: 'Vocabulary' }, { label: 'Purpose of example' }] },
          { label: 'Logic', children: [{ label: 'Inference' }, { label: 'NOT stated' }] }
        ]
      },
      asked: {
        en: 'NTA often frames: "The central idea of the passage is…", "Which of the following can be inferred…", "The author\'s attitude is…", "Which is NOT mentioned in the passage…".',
        hi: 'NTA प्रायः पूछता है: "गद्यांश का केंद्रीय विचार है…", "निम्न में से क्या अनुमान लगाया जा सकता है…", "लेखक का दृष्टिकोण है…", "गद्यांश में किसका उल्लेख नहीं है…"।'
      }
    },
    {
      id: 'p3-t3',
      title: { en: 'Practice Passage A: Wetlands — Kidneys of the Landscape', hi: 'अभ्यास गद्यांश A: आर्द्रभूमि — भू-दृश्य के गुर्दे' },
      concept: {
        en: '<p><b>Passage A</b></p><p>Wetlands are often called the kidneys of the landscape. Like kidneys, they filter water: as slow-moving water passes through reeds and mud, sediments settle and plants absorb excess nitrogen and phosphorus from farm runoff. Wetlands also act like sponges. During heavy rain they store floodwater and release it slowly, reducing flood peaks downstream and recharging groundwater in the dry months.</p><p>Yet for most of the last century, wetlands were seen as wasteland — breeding grounds for mosquitoes that should be drained and turned into farms or housing. As a result, a large share of the world\'s natural wetlands has been lost since 1900. The costs became visible only later: cities built on drained marshes now flood more often, and fisheries that depended on wetland nurseries have declined.</p><p>Restoring a wetland is possible, but it is slow and expensive, and the restored site rarely regains its full range of species. Protecting the wetlands that remain is therefore far cheaper than rebuilding them. The real challenge is not technical but perceptual: people must learn to value land that looks unproductive.</p>',
        hi: '<p><b>गद्यांश A</b></p><p>आर्द्रभूमियों (Wetlands) को प्रायः भू-दृश्य के गुर्दे कहा जाता है। गुर्दों की तरह वे जल को छानती हैं: जब धीमी गति से बहता जल सरकंडों और कीचड़ से होकर गुज़रता है, तो अवसाद नीचे बैठ जाते हैं और पौधे खेतों से बहकर आए अतिरिक्त नाइट्रोजन और फ़ॉस्फ़ोरस को सोख लेते हैं। आर्द्रभूमियाँ स्पंज की तरह भी काम करती हैं। भारी वर्षा के समय वे बाढ़ का जल संचित करती हैं और उसे धीरे-धीरे छोड़ती हैं, जिससे निचले भागों में बाढ़ का शिखर कम होता है और शुष्क महीनों में भूजल का पुनर्भरण होता है।</p><p>फिर भी पिछली शताब्दी के अधिकांश समय तक आर्द्रभूमियों को बंजर भूमि समझा गया — मच्छरों के प्रजनन स्थल, जिन्हें सुखाकर खेत या आवास बना देना चाहिए। परिणामस्वरूप 1900 के बाद से विश्व की प्राकृतिक आर्द्रभूमियों का एक बड़ा भाग नष्ट हो चुका है। इसकी कीमत बाद में दिखाई दी: सुखाए गए दलदलों पर बसे नगरों में अब अधिक बार बाढ़ आती है, और आर्द्रभूमि की नर्सरियों पर निर्भर मत्स्य-क्षेत्रों में गिरावट आई है।</p><p>आर्द्रभूमि को पुनर्स्थापित करना संभव है, पर यह धीमा और महँगा है, और पुनर्स्थापित स्थल शायद ही अपनी सभी प्रजातियाँ वापस पाता है। इसलिए बची हुई आर्द्रभूमियों की रक्षा करना उन्हें दोबारा बनाने से कहीं सस्ता है। असली चुनौती तकनीकी नहीं बल्कि धारणा-संबंधी (perceptual) है: लोगों को उस भूमि का मूल्य समझना सीखना होगा जो अनुत्पादक दिखती है।</p>'
      },
      keyPoints: [
        { en: 'Main idea: wetlands give valuable services; protecting them is wiser and cheaper than restoring them.', hi: 'मुख्य विचार: आर्द्रभूमियाँ मूल्यवान सेवाएँ देती हैं; उनकी रक्षा पुनर्स्थापन से अधिक समझदारी भरी और सस्ती है।' },
        { en: 'Two analogies: kidneys (filtering) and sponges (flood storage, groundwater recharge).', hi: 'दो उपमाएँ: गुर्दे (छानना) और स्पंज (बाढ़ संचय, भूजल पुनर्भरण)।' },
        { en: 'Turning word: "Yet" — introduces the past mistaken view of wetlands as wasteland.', hi: 'मोड़ शब्द: "फिर भी (Yet)" — आर्द्रभूमि को बंजर मानने की पुरानी गलत धारणा प्रस्तुत करता है।' },
        { en: 'Conclusion word: "therefore" — protection is cheaper than rebuilding.', hi: 'निष्कर्ष शब्द: "इसलिए (therefore)" — रक्षा दोबारा बनाने से सस्ती है।' },
        { en: 'Tone: concerned and advisory (not angry, not neutral-indifferent).', hi: 'स्वर: चिंतित और सलाह देने वाला (न क्रोधित, न उदासीन)।' }
      ],
      example: {
        en: 'Indian connection (outside the passage, for interest only): East Kolkata Wetlands treat a large part of the city\'s wastewater naturally and are a Ramsar site — a real example of the "kidney" role. In the exam, do not use such outside facts to answer.',
        hi: 'भारतीय संदर्भ (गद्यांश से बाहर, केवल रुचि हेतु): पूर्वी कोलकाता आर्द्रभूमि नगर के अपशिष्ट जल के बड़े भाग को प्राकृतिक रूप से साफ़ करती है और रामसर स्थल है — "गुर्दे" की भूमिका का वास्तविक उदाहरण। परीक्षा में ऐसे बाहरी तथ्यों से उत्तर न दें।'
      },
      trick: {
        en: 'Map the passage in 3 words: Value → Loss → Protect.',
        hi: 'गद्यांश को 3 शब्दों में बाँधें: मूल्य → हानि → रक्षा।'
      },
      mindmap: {
        label: 'Passage A — Wetlands',
        children: [
          { label: 'Value', children: [{ label: 'Kidneys — filter nutrients' }, { label: 'Sponges — flood, groundwater' }] },
          { label: 'Loss', children: [{ label: 'Seen as wasteland' }, { label: 'Urban floods, fishery decline' }] },
          { label: 'Way ahead', children: [{ label: 'Restoration slow, costly' }, { label: 'Protect remaining' }, { label: 'Change perception' }] }
        ]
      },
      asked: {
        en: 'Environment passages are common in NET. Expect: reason for an analogy, main idea, "NOT mentioned", the author\'s view of the real challenge, and an inference.',
        hi: 'NET में पर्यावरण गद्यांश सामान्य हैं। अपेक्षा करें: उपमा का कारण, मुख्य विचार, "उल्लेख नहीं", असली चुनौती पर लेखक का मत, और एक अनुमान।'
      }
    },
    {
      id: 'p3-t4',
      title: { en: 'Practice Passage B: Beyond Memorisation', hi: 'अभ्यास गद्यांश B: रटने से आगे' },
      concept: {
        en: '<p><b>Passage B</b></p><p>For decades, success in many classrooms has meant one thing: reproducing the textbook in the examination hall. Students who memorise well score well, and so memorisation becomes the goal. But research on learning suggests that information memorised without understanding fades quickly, often within weeks of the examination. What lasts is knowledge that has been connected to something the learner already knows, used to solve a problem, or explained to someone else. This is why a child who builds a simple rain gauge and records rainfall for a month often understands the monsoon better than one who has copied notes about it.</p><p>None of this means memory is useless. Multiplication tables, formulae and key dates need to be at the tip of the tongue so that the mind is free for higher thinking. The problem arises when memory is treated as the end rather than the beginning. Teachers can change this balance with small steps: asking "why" and "what if" questions, giving short projects, and setting examination questions that cannot be answered by copying. When assessment changes, teaching usually follows.</p>',
        hi: '<p><b>गद्यांश B</b></p><p>दशकों से अनेक कक्षाओं में सफलता का एक ही अर्थ रहा है: परीक्षा भवन में पाठ्यपुस्तक को ज्यों का त्यों लिख देना। जो छात्र अच्छी तरह रटते हैं, वे अच्छे अंक पाते हैं, और इस प्रकार रटना ही लक्ष्य बन जाता है। परंतु अधिगम पर हुए शोध बताते हैं कि बिना समझे रटी गई जानकारी जल्दी मिट जाती है, प्रायः परीक्षा के कुछ ही सप्ताह में। टिकता वही ज्ञान है जो शिक्षार्थी के पहले से ज्ञात किसी बात से जोड़ा गया हो, किसी समस्या को हल करने में प्रयोग हुआ हो, या किसी और को समझाया गया हो। इसी कारण जो बच्चा एक साधारण वर्षामापी बनाकर महीने भर वर्षा दर्ज करता है, वह प्रायः मानसून को उस बच्चे से बेहतर समझता है जिसने इसके बारे में नोट्स नकल किए हैं।</p><p>इसका अर्थ यह नहीं कि स्मृति बेकार है। पहाड़े, सूत्र और मुख्य तिथियाँ ज़ुबान पर होनी चाहिए ताकि मस्तिष्क उच्च चिंतन के लिए मुक्त रहे। समस्या तब होती है जब स्मृति को आरंभ के बजाय अंत मान लिया जाता है। शिक्षक छोटे कदमों से यह संतुलन बदल सकते हैं: "क्यों" और "यदि ऐसा हो तो" वाले प्रश्न पूछकर, छोटे प्रोजेक्ट देकर, और ऐसे परीक्षा प्रश्न बनाकर जिनका उत्तर नकल से न दिया जा सके। जब आकलन बदलता है, तो शिक्षण प्रायः उसके पीछे चलता है।</p>'
      },
      keyPoints: [
        { en: 'Main idea: understanding-based learning lasts; memory is a foundation, not the goal.', hi: 'मुख्य विचार: समझ पर आधारित अधिगम टिकता है; स्मृति नींव है, लक्ष्य नहीं।' },
        { en: 'Lasting knowledge = connected, used, or explained.', hi: 'टिकाऊ ज्ञान = जुड़ा हुआ, प्रयोग किया हुआ, या समझाया हुआ।' },
        { en: 'Rain gauge example supports learning by doing.', hi: 'वर्षामापी का उदाहरण करके सीखने का समर्थन करता है।' },
        { en: '"None of this means memory is useless" — balancing sentence; author is not anti-memory.', hi: '"इसका अर्थ यह नहीं कि स्मृति बेकार है" — संतुलन वाला वाक्य; लेखक स्मृति-विरोधी नहीं है।' },
        { en: 'Last line: assessment drives teaching (backwash effect).', hi: 'अंतिम पंक्ति: आकलन शिक्षण को दिशा देता है (बैकवॉश प्रभाव)।' }
      ],
      example: {
        en: 'Link to Unit I: this passage is really about moving from the memory level (Herbart) to the understanding and reflective levels (Morrison, Hunt) — but in the exam answer only from the passage text.',
        hi: 'इकाई I से संबंध: यह गद्यांश वास्तव में स्मृति स्तर (हरबर्ट) से बोध और चिंतन स्तर (मॉरिसन, हंट) की ओर बढ़ने के बारे में है — पर परीक्षा में केवल गद्यांश के पाठ से उत्तर दें।'
      },
      trick: {
        en: 'Map: Problem (rote) → Evidence (fades) → Balance (memory has a place) → Solution (change questions).',
        hi: 'मानचित्र: समस्या (रटना) → प्रमाण (भूल जाना) → संतुलन (स्मृति का स्थान) → समाधान (प्रश्न बदलना)।'
      },
      mindmap: {
        label: 'Passage B — Memorisation',
        children: [
          { label: 'Problem', children: [{ label: 'Exams reward copying' }, { label: 'Memorised info fades' }] },
          { label: 'What lasts', children: [{ label: 'Connected' }, { label: 'Used' }, { label: 'Explained' }] },
          { label: 'Balance', children: [{ label: 'Memory = beginning, not end' }] },
          { label: 'Solution', children: [{ label: 'Why / what-if questions' }, { label: 'Projects' }, { label: 'Change assessment' }] }
        ]
      },
      asked: {
        en: 'Education passages are frequent in Paper 1. Typical questions: author\'s attitude to memory, purpose of the example, best title, meaning of the last sentence.',
        hi: 'Paper 1 में शिक्षा गद्यांश प्रायः आते हैं। सामान्य प्रश्न: स्मृति के प्रति लेखक का दृष्टिकोण, उदाहरण का उद्देश्य, सर्वोत्तम शीर्षक, अंतिम वाक्य का अर्थ।'
      }
    }
  ]
});

window.NETDATA.questions.push(
  {
    id: 'p3-q1', unit: 'p3', topic: 'p3-t3', kind: 'practice',
    q: { en: 'Passage A (Wetlands): Why does the author call wetlands the "kidneys of the landscape"?', hi: 'गद्यांश A (आर्द्रभूमि): लेखक आर्द्रभूमियों को "भू-दृश्य के गुर्दे" क्यों कहता है?' },
    options: [
      { en: 'Because they are shaped like kidneys', hi: 'क्योंकि उनका आकार गुर्दे जैसा होता है' },
      { en: 'Because they store floodwater', hi: 'क्योंकि वे बाढ़ का जल संचित करती हैं' },
      { en: 'Because they filter water by trapping sediments and absorbing excess nutrients', hi: 'क्योंकि वे अवसाद रोककर और अतिरिक्त पोषक तत्व सोखकर जल को छानती हैं' },
      { en: 'Because they breed mosquitoes', hi: 'क्योंकि उनमें मच्छर पनपते हैं' }
    ],
    answer: 2,
    explain: { en: '"Like kidneys, they filter water…" — the analogy is about filtering. Storing floodwater is the sponge analogy (option 2). Shape is never mentioned; mosquitoes relate to the old negative view, not the kidney analogy.', hi: '"गुर्दों की तरह वे जल को छानती हैं…" — उपमा छानने से संबंधित है। बाढ़ जल संचय स्पंज वाली उपमा है (विकल्प 2)। आकार का उल्लेख नहीं है; मच्छर पुरानी नकारात्मक धारणा से जुड़े हैं, गुर्दे की उपमा से नहीं।' }
  },
  {
    id: 'p3-q2', unit: 'p3', topic: 'p3-t3', kind: 'practice',
    q: { en: 'Passage A (Wetlands): Which of the following is NOT mentioned as a benefit of wetlands?', hi: 'गद्यांश A (आर्द्रभूमि): निम्न में से किसका उल्लेख आर्द्रभूमियों के लाभ के रूप में नहीं है?' },
    options: [
      { en: 'Reducing flood peaks downstream', hi: 'निचले भागों में बाढ़ के शिखर को कम करना' },
      { en: 'Recharging groundwater', hi: 'भूजल का पुनर्भरण' },
      { en: 'Serving as nurseries for fisheries', hi: 'मत्स्य-क्षेत्रों के लिए नर्सरी का काम करना' },
      { en: 'Generating hydroelectric power', hi: 'जलविद्युत उत्पन्न करना' }
    ],
    answer: 3,
    explain: { en: 'Flood peaks, groundwater recharge and fishery nurseries are all in the passage. Hydroelectric power is never mentioned — it is outside knowledge and the "NOT stated" answer.', hi: 'बाढ़ शिखर, भूजल पुनर्भरण और मत्स्य नर्सरी — तीनों गद्यांश में हैं। जलविद्युत का कोई उल्लेख नहीं — यह बाहरी ज्ञान है और "नहीं कहा गया" का उत्तर है।' }
  },
  {
    id: 'p3-q3', unit: 'p3', topic: 'p3-t3', kind: 'practice',
    q: { en: 'Passage A (Wetlands): According to the author, the real challenge in saving wetlands is:', hi: 'गद्यांश A (आर्द्रभूमि): लेखक के अनुसार आर्द्रभूमि बचाने की असली चुनौती है:' },
    options: [
      { en: 'Changing how people perceive and value such land', hi: 'लोगों द्वारा ऐसी भूमि को देखने और मूल्य देने का तरीका बदलना' },
      { en: 'Developing new restoration technology', hi: 'नई पुनर्स्थापन तकनीक विकसित करना' },
      { en: 'Controlling mosquitoes', hi: 'मच्छरों पर नियंत्रण' },
      { en: 'Finding money to drain them', hi: 'उन्हें सुखाने के लिए धन जुटाना' }
    ],
    answer: 0,
    explain: { en: 'The last line: "The real challenge is not technical but perceptual." So option 2 (technology) is directly denied. Mosquito control and draining are part of the old view the author criticises.', hi: 'अंतिम पंक्ति: "असली चुनौती तकनीकी नहीं बल्कि धारणा-संबंधी है।" अतः विकल्प 2 (तकनीक) का सीधा खंडन है। मच्छर नियंत्रण और सुखाना उस पुरानी सोच का भाग हैं जिसकी लेखक आलोचना करता है।' }
  },
  {
    id: 'p3-q4', unit: 'p3', topic: 'p3-t3', kind: 'practice',
    q: { en: 'Passage A (Wetlands): Which of the following can be inferred from the passage?', hi: 'गद्यांश A (आर्द्रभूमि): गद्यांश से निम्न में से क्या अनुमान लगाया जा सकता है?' },
    options: [
      { en: 'Restored wetlands never support any species', hi: 'पुनर्स्थापित आर्द्रभूमियों में कभी कोई प्रजाति नहीं रहती' },
      { en: 'Restoration cannot fully replace a natural wetland', hi: 'पुनर्स्थापन प्राकृतिक आर्द्रभूमि की पूरी तरह भरपाई नहीं कर सकता' },
      { en: 'All cities in the world are built on drained marshes', hi: 'विश्व के सभी नगर सुखाए गए दलदलों पर बसे हैं' },
      { en: 'Wetland loss stopped after 1900', hi: '1900 के बाद आर्द्रभूमि का ह्रास रुक गया' }
    ],
    answer: 1,
    explain: { en: '"Rarely regains its full range of species" + "slow and expensive" supports option 2. Option 1 is extreme ("never… any"); option 3 is extreme ("all cities"); option 4 contradicts the passage (loss happened since 1900).', hi: '"शायद ही सभी प्रजातियाँ वापस पाता है" + "धीमा और महँगा" विकल्प 2 का समर्थन करते हैं। विकल्प 1 अतिवादी है ("कभी… कोई"); विकल्प 3 अतिवादी है ("सभी नगर"); विकल्प 4 गद्यांश के विपरीत है (ह्रास 1900 के बाद हुआ)।' }
  },
  {
    id: 'p3-q5', unit: 'p3', topic: 'p3-t3', kind: 'practice',
    q: { en: 'Passage A (Wetlands): The central idea of the passage is best expressed as:', hi: 'गद्यांश A (आर्द्रभूमि): गद्यांश का केंद्रीय विचार सबसे अच्छे रूप में है:' },
    options: [
      { en: 'Wetlands are breeding grounds for mosquitoes and should be drained', hi: 'आर्द्रभूमियाँ मच्छरों के प्रजनन स्थल हैं और उन्हें सुखा देना चाहिए' },
      { en: 'Wetland restoration is a cheap and quick solution', hi: 'आर्द्रभूमि पुनर्स्थापन सस्ता और त्वरित समाधान है' },
      { en: 'Fisheries have declined in the last century', hi: 'पिछली शताब्दी में मत्स्य-क्षेत्रों में गिरावट आई है' },
      { en: 'Wetlands provide vital services, so protecting the remaining ones is wiser than rebuilding lost ones', hi: 'आर्द्रभूमियाँ महत्वपूर्ण सेवाएँ देती हैं, इसलिए बची हुई की रक्षा खोई हुई को दोबारा बनाने से अधिक समझदारी है' }
    ],
    answer: 3,
    explain: { en: 'Option 4 covers all three paragraphs (value, loss, protection). Option 1 is the old view the author rejects; option 2 contradicts the passage ("slow and expensive"); option 3 is a true detail but too narrow.', hi: 'विकल्प 4 तीनों अनुच्छेदों (मूल्य, हानि, रक्षा) को समेटता है। विकल्प 1 वह पुरानी सोच है जिसे लेखक नकारता है; विकल्प 2 गद्यांश के विपरीत है ("धीमा और महँगा"); विकल्प 3 सही विवरण है पर बहुत संकीर्ण।' }
  },
  {
    id: 'p3-q6', unit: 'p3', topic: 'p3-t4', kind: 'practice',
    q: { en: 'Passage B (Beyond Memorisation): According to the passage, which kind of knowledge lasts longest?', hi: 'गद्यांश B (रटने से आगे): गद्यांश के अनुसार किस प्रकार का ज्ञान सबसे अधिक टिकता है?' },
    options: [
      { en: 'Knowledge memorised just before the examination', hi: 'परीक्षा से ठीक पहले रटा गया ज्ञान' },
      { en: 'Knowledge connected to prior knowledge, used in problem-solving, or explained to others', hi: 'पूर्व ज्ञान से जुड़ा, समस्या-समाधान में प्रयुक्त, या दूसरों को समझाया गया ज्ञान' },
      { en: 'Knowledge copied as notes', hi: 'नोट्स के रूप में नकल किया गया ज्ञान' },
      { en: 'Knowledge of multiplication tables only', hi: 'केवल पहाड़ों का ज्ञान' }
    ],
    answer: 1,
    explain: { en: '"What lasts is knowledge that has been connected…, used…, or explained…" — option 2 restates this. Memorised knowledge "fades quickly"; copied notes are contrasted unfavourably; tables are mentioned only as useful basics, and "only" makes option 4 wrong.', hi: '"टिकता वही ज्ञान है जो जोड़ा गया…, प्रयोग हुआ…, या समझाया गया…" — विकल्प 2 यही कहता है। रटा गया ज्ञान "जल्दी मिट जाता है"; नकल किए नोट्स की तुलना नकारात्मक है; पहाड़े केवल उपयोगी आधार के रूप में आए हैं, और "केवल" शब्द विकल्प 4 को गलत बनाता है।' }
  },
  {
    id: 'p3-q7', unit: 'p3', topic: 'p3-t4', kind: 'practice',
    q: { en: 'Passage B (Beyond Memorisation): The author\'s attitude towards memory is best described as:', hi: 'गद्यांश B (रटने से आगे): स्मृति के प्रति लेखक का दृष्टिकोण सबसे अच्छे रूप में है:' },
    options: [
      { en: 'Completely hostile — memory should be removed from education', hi: 'पूर्णतः विरोधी — शिक्षा से स्मृति हटा देनी चाहिए' },
      { en: 'Indifferent — memory does not matter either way', hi: 'उदासीन — स्मृति से कोई फ़र्क नहीं पड़ता' },
      { en: 'Balanced — memory is a useful foundation but should not be the final goal', hi: 'संतुलित — स्मृति उपयोगी नींव है पर अंतिम लक्ष्य नहीं होनी चाहिए' },
      { en: 'Enthusiastic — memory is the highest form of learning', hi: 'उत्साही — स्मृति अधिगम का सर्वोच्च रूप है' }
    ],
    answer: 2,
    explain: { en: '"None of this means memory is useless… The problem arises when memory is treated as the end rather than the beginning." This is balanced. Hostile and enthusiastic are extreme; indifferent ignores that the author clearly cares.', hi: '"इसका अर्थ यह नहीं कि स्मृति बेकार है… समस्या तब होती है जब स्मृति को आरंभ के बजाय अंत मान लिया जाता है।" यह संतुलित दृष्टिकोण है। विरोधी और उत्साही अतिवादी हैं; उदासीन गलत है क्योंकि लेखक स्पष्ट रूप से चिंतित है।' }
  },
  {
    id: 'p3-q8', unit: 'p3', topic: 'p3-t4', kind: 'practice',
    q: { en: 'Passage B (Beyond Memorisation): The example of the child who builds a rain gauge is used to show that:', hi: 'गद्यांश B (रटने से आगे): वर्षामापी बनाने वाले बच्चे का उदाहरण यह दिखाने के लिए दिया गया है कि:' },
    options: [
      { en: 'Hands-on use of knowledge leads to deeper understanding than copying notes', hi: 'ज्ञान का व्यावहारिक प्रयोग नोट्स नकल करने से अधिक गहरी समझ देता है' },
      { en: 'Every child should become a meteorologist', hi: 'हर बच्चे को मौसम वैज्ञानिक बनना चाहिए' },
      { en: 'Rainfall data in India is unreliable', hi: 'भारत में वर्षा के आँकड़े अविश्वसनीय हैं' },
      { en: 'Monsoon is the most important topic in geography', hi: 'मानसून भूगोल का सबसे महत्वपूर्ण विषय है' }
    ],
    answer: 0,
    explain: { en: 'An example supports the nearby claim: knowledge "used to solve a problem" lasts. Options 2–4 go beyond the passage; nothing is said about careers, data reliability or ranking topics.', hi: 'उदाहरण पास के दावे का समर्थन करता है: "समस्या हल करने में प्रयुक्त" ज्ञान टिकता है। विकल्प 2–4 गद्यांश से आगे जाते हैं; करियर, आँकड़ों की विश्वसनीयता या विषयों की रैंकिंग पर कुछ नहीं कहा गया।' }
  },
  {
    id: 'p3-q9', unit: 'p3', topic: 'p3-t4', kind: 'practice',
    q: { en: 'Passage B (Beyond Memorisation): "When assessment changes, teaching usually follows." This sentence suggests that:', hi: 'गद्यांश B (रटने से आगे): "जब आकलन बदलता है, तो शिक्षण प्रायः उसके पीछे चलता है।" यह वाक्य संकेत देता है कि:' },
    options: [
      { en: 'Teachers never change their methods', hi: 'शिक्षक कभी अपनी विधियाँ नहीं बदलते' },
      { en: 'Assessment should be abolished', hi: 'आकलन समाप्त कर देना चाहिए' },
      { en: 'Teaching has no effect on assessment', hi: 'शिक्षण का आकलन पर कोई प्रभाव नहीं होता' },
      { en: 'The type of examination questions strongly shapes how teachers teach', hi: 'परीक्षा प्रश्नों का प्रकार शिक्षकों के पढ़ाने के तरीके को बहुत प्रभावित करता है' }
    ],
    answer: 3,
    explain: { en: 'If teaching "follows" assessment, assessment drives teaching (option 4). Option 1 contradicts it ("never change"); option 2 is not suggested — the author wants assessment changed, not removed; option 3 is about a reverse direction the passage does not discuss.', hi: 'यदि शिक्षण आकलन के "पीछे चलता है", तो आकलन शिक्षण को दिशा देता है (विकल्प 4)। विकल्प 1 इसके विपरीत है ("कभी नहीं"); विकल्प 2 नहीं कहा गया — लेखक आकलन बदलना चाहता है, हटाना नहीं; विकल्प 3 उलटी दिशा की बात है जिस पर गद्यांश चर्चा नहीं करता।' }
  },
  {
    id: 'p3-q10', unit: 'p3', topic: 'p3-t4', kind: 'practice',
    q: { en: 'Passage B (Beyond Memorisation): The most suitable title for the passage is:', hi: 'गद्यांश B (रटने से आगे): गद्यांश का सबसे उपयुक्त शीर्षक है:' },
    options: [
      { en: 'How to Build a Rain Gauge', hi: 'वर्षामापी कैसे बनाएँ' },
      { en: 'Learning That Lasts: Moving Beyond Rote Memorisation', hi: 'टिकाऊ अधिगम: रटने से आगे बढ़ना' },
      { en: 'The Importance of Multiplication Tables', hi: 'पहाड़ों का महत्व' },
      { en: 'Why Examinations Should Be Abolished', hi: 'परीक्षाएँ क्यों समाप्त होनी चाहिए' }
    ],
    answer: 1,
    explain: { en: 'Option 2 covers the whole argument. Options 1 and 3 are single details (too narrow). Option 4 misreads the passage — it asks to change exam questions, not abolish exams.', hi: 'विकल्प 2 पूरे तर्क को समेटता है। विकल्प 1 और 3 एकल विवरण हैं (बहुत संकीर्ण)। विकल्प 4 गद्यांश को गलत पढ़ता है — वह परीक्षा प्रश्न बदलने को कहता है, परीक्षा समाप्त करने को नहीं।' }
  },
  {
    id: 'p3-q11', unit: 'p3', topic: 'p3-t1', kind: 'practice',
    q: { en: 'Searching a passage quickly to locate a specific name, number or keyword is called:', hi: 'किसी विशिष्ट नाम, संख्या या मुख्य शब्द को खोजने के लिए गद्यांश को तेज़ी से देखना क्या कहलाता है?' },
    options: [{ en: 'Skimming', hi: 'स्किमिंग (सरसरी पठन)' }, { en: 'Intensive reading', hi: 'गहन पठन' }, { en: 'Scanning', hi: 'स्कैनिंग (खोज पठन)' }, { en: 'Extensive reading', hi: 'विस्तृत पठन' }],
    answer: 2,
    explain: { en: 'Scanning = looking for a specific item. Skimming = reading fast for the general idea. Intensive reading = careful detailed reading; extensive reading = reading large amounts for general understanding/pleasure.', hi: 'Scanning = किसी विशिष्ट वस्तु की खोज। Skimming = सामान्य विचार हेतु तेज़ पढ़ना। गहन पठन = ध्यानपूर्वक विस्तृत पढ़ना; विस्तृत पठन = सामान्य समझ/आनंद हेतु अधिक मात्रा में पढ़ना।' }
  },
  {
    id: 'p3-q12', unit: 'p3', topic: 'p3-t2', kind: 'practice',
    q: { en: 'In an inference question, which option is most likely to be WRONG?', hi: 'अनुमान (Inference) प्रश्न में कौन-सा विकल्प सबसे अधिक गलत होने की संभावना रखता है?' },
    options: [
      { en: 'One that follows logically from a sentence in the passage', hi: 'जो गद्यांश के किसी वाक्य से तार्किक रूप से निकलता हो' },
      { en: 'One that restates the author\'s conclusion in other words', hi: 'जो लेखक के निष्कर्ष को अन्य शब्दों में कहता हो' },
      { en: 'One that is supported by two different parts of the passage', hi: 'जिसे गद्यांश के दो अलग भाग समर्थन देते हों' },
      { en: 'One that uses extreme words like "always" or "never" not found in the passage', hi: 'जो "हमेशा" या "कभी नहीं" जैसे अतिवादी शब्दों का प्रयोग करे जो गद्यांश में नहीं हैं' }
    ],
    answer: 3,
    explain: { en: 'Extreme qualifiers that the passage does not use go beyond the evidence and are usually wrong. The other three describe exactly what a correct inference looks like.', hi: 'गद्यांश में न प्रयुक्त अतिवादी शब्द प्रमाण से आगे जाते हैं और प्रायः गलत होते हैं। अन्य तीन विकल्प ठीक वही बताते हैं जो सही अनुमान होता है।' }
  },
  {
    id: 'p3-q13', unit: 'p3', topic: 'p3-t1', kind: 'practice',
    q: { en: 'A passage on climate change contains a fact you know from your Geography studies, but the passage does not mention it. One option states this fact. You should:', hi: 'जलवायु परिवर्तन पर एक गद्यांश में एक ऐसा तथ्य नहीं है जो आप भूगोल अध्ययन से जानते हैं। एक विकल्प यही तथ्य बताता है। आपको चाहिए:' },
    options: [
      { en: 'Choose it, since it is factually correct', hi: 'इसे चुनें, क्योंकि यह तथ्यतः सही है' },
      { en: 'Not choose it unless the passage supports it', hi: 'इसे तब तक न चुनें जब तक गद्यांश इसका समर्थन न करे' },
      { en: 'Leave the question blank', hi: 'प्रश्न खाली छोड़ दें' },
      { en: 'Choose the longest option', hi: 'सबसे लंबा विकल्प चुनें' }
    ],
    answer: 1,
    explain: { en: 'Comprehension tests the passage, not your general knowledge — an unsupported option is wrong even if true in reality. Leaving blank wastes a chance (no negative marking), and length is not a reliable clue.', hi: 'बोधगम्यता गद्यांश की परीक्षा है, आपके सामान्य ज्ञान की नहीं — असमर्थित विकल्प गलत है भले वास्तविकता में सही हो। खाली छोड़ना अवसर गँवाना है (नकारात्मक अंकन नहीं), और लंबाई विश्वसनीय संकेत नहीं है।' }
  },
  {
    id: 'p3-q14', unit: 'p3', topic: 'p3-t2', kind: 'practice',
    q: { en: 'Which of the following tones is LEAST likely to be the correct answer for an academic NET passage on education policy?', hi: 'शिक्षा नीति पर एक शैक्षणिक NET गद्यांश के लिए कौन-सा स्वर सबसे कम सही होने की संभावना रखता है?' },
    options: [{ en: 'Analytical', hi: 'विश्लेषणात्मक' }, { en: 'Sarcastic and abusive', hi: 'व्यंग्यात्मक और अपमानजनक' }, { en: 'Cautiously optimistic', hi: 'सावधानीपूर्वक आशावादी' }, { en: 'Critical but constructive', hi: 'आलोचनात्मक पर रचनात्मक' }],
    answer: 1,
    explain: { en: 'Academic passages are measured and reasoned; extreme emotional tones like sarcastic/abusive are almost never correct. Analytical, cautiously optimistic and constructively critical are typical academic tones.', hi: 'शैक्षणिक गद्यांश संयमित और तर्कपूर्ण होते हैं; व्यंग्यात्मक/अपमानजनक जैसे अतिवादी भावनात्मक स्वर लगभग कभी सही नहीं होते। विश्लेषणात्मक, सावधान आशावादी और रचनात्मक आलोचनात्मक सामान्य शैक्षणिक स्वर हैं।' }
  },
  {
    id: 'p3-q15', unit: 'p3', topic: 'p3-t2', kind: 'practice',
    q: { en: 'For a "main idea" question, the best option is one that:', hi: '"मुख्य विचार" प्रश्न के लिए सबसे अच्छा विकल्प वह है जो:' },
    options: [
      { en: 'Covers the whole passage — neither a single detail nor wider than the passage', hi: 'पूरे गद्यांश को समेटे — न एक विवरण मात्र, न गद्यांश से व्यापक' },
      { en: 'Repeats the most striking example in the passage', hi: 'गद्यांश के सबसे आकर्षक उदाहरण को दोहराए' },
      { en: 'Uses the most technical vocabulary', hi: 'सबसे तकनीकी शब्दावली का प्रयोग करे' },
      { en: 'Comes from the second paragraph only', hi: 'केवल दूसरे अनुच्छेद से आए' }
    ],
    answer: 0,
    explain: { en: 'The main idea spans the full passage. A striking example is a detail; technical vocabulary is no guide; a single paragraph is too narrow.', hi: 'मुख्य विचार पूरे गद्यांश में फैला होता है। आकर्षक उदाहरण एक विवरण है; तकनीकी शब्दावली कोई संकेत नहीं; एक अनुच्छेद बहुत संकीर्ण है।' }
  }
);
