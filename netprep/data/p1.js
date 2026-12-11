window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p1',
  paper: 1,
  code: 'Unit I',
  title: { en: 'Teaching Aptitude', hi: 'शिक्षण अभिवृत्ति' },
  tier: 1,
  weight: { en: '~5 questions (10 marks)', hi: '~5 प्रश्न (10 अंक)' },
  hours: 2,
  overview: {
    en: 'Teaching Aptitude asks about levels of teaching, learner characteristics, teaching methods (offline and online), support systems and evaluation. With a B.Ed you already know the theory; the danger is NTA\'s wording traps — "most effective", "learner-centred", "NOT a characteristic". Questions are usually direct, match-the-list, or "select the correct set" from a list of 6 statements.',
    hi: 'शिक्षण अभिवृत्ति में शिक्षण के स्तर, शिक्षार्थी की विशेषताएँ, शिक्षण विधियाँ (ऑफलाइन व ऑनलाइन), सहायक प्रणालियाँ और मूल्यांकन पूछे जाते हैं। B.Ed होने से सिद्धांत आपको पता है; खतरा NTA के शब्द-जाल में है — "सबसे प्रभावी", "शिक्षार्थी-केंद्रित", "कौन-सी विशेषता नहीं है"। प्रश्न प्रायः सीधे, सूची-मिलान या 6 कथनों में से "सही समूह चुनिए" वाले होते हैं।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'SWAYAM / SWAYAM Prabha official portals (MoE)', 'Bloom (1956) and Anderson & Krathwohl (2001) taxonomy', 'Standard B.Ed texts on levels of teaching'],
  topics: [
    {
      id: 'p1-t1',
      title: { en: 'Teaching: Concept, Objectives & Levels of Teaching', hi: 'शिक्षण: अवधारणा, उद्देश्य एवं शिक्षण के स्तर' },
      concept: {
        en: '<p><b>Teaching</b> is a planned, interactive process whose aim is to bring desirable change in the learner\'s behaviour. Modern view: teaching is <b>facilitating learning</b>, not just telling. Teaching has three phases (Jackson): <b>pre-active</b> (planning), <b>interactive</b> (in class), <b>post-active</b> (evaluation, reflection).</p><p><b>Three levels of teaching</b> (from lowest to highest):</p><ul><li><b>Memory level</b> — Herbart. Rote memorisation of facts. Teacher dominant, learner passive. Thoughtless. Herbart\'s 5 steps: preparation, presentation, comparison/association, generalisation, application.</li><li><b>Understanding level</b> — Morrison. Grasping meaning, relationships, principles. "Memory + insight". Morrison\'s steps: exploration, presentation, assimilation, organisation, recitation.</li><li><b>Reflective level</b> — Hunt (also associated with Bigge). Problem-centred, highest level. Learner active, teacher creates a problem situation. Includes both memory and understanding.</li></ul><p>Order to remember: <b>M → U → R</b> (Memory → Understanding → Reflective) = Herbart → Morrison → Hunt.</p>',
        hi: '<p><b>शिक्षण (Teaching)</b> एक नियोजित, अंतःक्रियात्मक प्रक्रिया है जिसका लक्ष्य शिक्षार्थी के व्यवहार में वांछित परिवर्तन लाना है। आधुनिक दृष्टि: शिक्षण का अर्थ केवल बताना नहीं, बल्कि <b>अधिगम को सुगम बनाना</b> है। जैक्सन के अनुसार शिक्षण की तीन अवस्थाएँ हैं: <b>पूर्व-क्रियात्मक (Pre-active)</b> — योजना, <b>अंतःक्रियात्मक (Interactive)</b> — कक्षा में, <b>उत्तर-क्रियात्मक (Post-active)</b> — मूल्यांकन व चिंतन।</p><p><b>शिक्षण के तीन स्तर</b> (निम्न से उच्च):</p><ul><li><b>स्मृति स्तर (Memory level)</b> — हरबर्ट। तथ्यों को रटना। शिक्षक प्रधान, शिक्षार्थी निष्क्रिय। विचारहीन। हरबर्ट के 5 सोपान: तैयारी, प्रस्तुतीकरण, तुलना/संबंध, सामान्यीकरण, प्रयोग।</li><li><b>बोध स्तर (Understanding level)</b> — मॉरिसन। अर्थ, संबंध और सिद्धांत समझना। "स्मृति + अंतर्दृष्टि"। मॉरिसन के सोपान: अन्वेषण, प्रस्तुतीकरण, आत्मीकरण, संगठन, अभिव्यक्ति (recitation)।</li><li><b>चिंतन स्तर (Reflective level)</b> — हंट (बिग्गी से भी जुड़ा)। समस्या-केंद्रित, सबसे ऊँचा स्तर। शिक्षार्थी सक्रिय, शिक्षक समस्या की स्थिति बनाता है। इसमें स्मृति और बोध दोनों शामिल हैं।</li></ul><p>क्रम याद रखें: <b>स्मृति → बोध → चिंतन</b> = हरबर्ट → मॉरिसन → हंट।</p>'
      },
      keyPoints: [
        { en: 'Memory level = Herbart; Understanding level = Morrison; Reflective level = Hunt (and Bigge).', hi: 'स्मृति स्तर = हरबर्ट; बोध स्तर = मॉरिसन; चिंतन स्तर = हंट (और बिग्गी)।' },
        { en: 'Reflective level is the highest and is problem-centred; learner is most active.', hi: 'चिंतन स्तर सबसे ऊँचा और समस्या-केंद्रित है; इसमें शिक्षार्थी सबसे अधिक सक्रिय होता है।' },
        { en: 'Memory level is the lowest — teacher-centred, rote learning, "thoughtless".', hi: 'स्मृति स्तर सबसे निचला है — शिक्षक-केंद्रित, रटंत अधिगम, "विचारहीन"।' },
        { en: 'Phases of teaching (Jackson): pre-active → interactive → post-active.', hi: 'शिक्षण की अवस्थाएँ (जैक्सन): पूर्व-क्रियात्मक → अंतःक्रियात्मक → उत्तर-क्रियात्मक।' },
        { en: 'Planning/preparing a lesson = pre-active; asking questions in class = interactive; testing and reflecting = post-active.', hi: 'पाठ की योजना = पूर्व-क्रियात्मक; कक्षा में प्रश्न पूछना = अंतःक्रियात्मक; परीक्षण और चिंतन = उत्तर-क्रियात्मक।' },
        { en: 'Main objective of teaching: to bring desirable behavioural change / facilitate learning — not to "complete the syllabus".', hi: 'शिक्षण का मुख्य उद्देश्य: वांछित व्यवहार परिवर्तन / अधिगम सुगम करना — "पाठ्यक्रम पूरा करना" नहीं।' },
        { en: 'Teaching is both an art and a science; it is a triadic (teacher–learner–content) and bipolar/tripolar process.', hi: 'शिक्षण कला भी है और विज्ञान भी; यह त्रिध्रुवीय (शिक्षक–शिक्षार्थी–विषयवस्तु) प्रक्रिया है।' }
      ],
      example: {
        en: 'Geography class: Memory level — "List the major rivers of India." Understanding level — "Why do Himalayan rivers flow throughout the year but Peninsular rivers do not?" Reflective level — "Your town floods every monsoon; plan a solution using what you know about drainage and land use."',
        hi: 'भूगोल कक्षा: स्मृति स्तर — "भारत की प्रमुख नदियों के नाम लिखिए।" बोध स्तर — "हिमालयी नदियाँ वर्ष भर क्यों बहती हैं, पर प्रायद्वीपीय नदियाँ क्यों नहीं?" चिंतन स्तर — "आपके नगर में हर मानसून बाढ़ आती है; अपवाह और भूमि उपयोग के ज्ञान से समाधान की योजना बनाइए।"'
      },
      table: {
        title: 'Levels of Teaching',
        head: ['Feature', 'Memory', 'Understanding', 'Reflective'],
        rows: [
          ['Proponent', 'Herbart', 'Morrison', 'Hunt (Bigge)'],
          ['Focus', 'Facts, rote', 'Meaning, relations', 'Problem solving'],
          ['Teacher role', 'Dominant', 'Active, guide', 'Democratic, creates problem'],
          ['Learner role', 'Passive', 'Semi-active', 'Most active'],
          ['Evaluation', 'Recall/recognition tests', 'Objective + essay', 'Essay, open-ended'],
          ['Level', 'Lowest', 'Middle', 'Highest']
        ]
      },
      trick: {
        en: '"His Memory Made Understanding Hunt Reflection" → Herbart–Memory, Morrison–Understanding, Hunt–Reflective. Also alphabetical: H-M-H fits M-U-R.',
        hi: '"हर (हरबर्ट) स्मृति, मोर (मॉरिसन) बोध, हंट चिंतन" — हरबर्ट-स्मृति, मॉरिसन-बोध, हंट-चिंतन।'
      },
      mindmap: {
        label: 'Teaching',
        children: [
          { label: 'Phases (Jackson)', children: [{ label: 'Pre-active — planning' }, { label: 'Interactive — classroom' }, { label: 'Post-active — evaluation' }] },
          { label: 'Levels', children: [{ label: 'Memory — Herbart' }, { label: 'Understanding — Morrison' }, { label: 'Reflective — Hunt/Bigge' }] },
          { label: 'Objective', children: [{ label: 'Behavioural change' }, { label: 'Facilitate learning' }] }
        ]
      },
      asked: {
        en: 'Match proponent with level (Herbart/Morrison/Hunt); "highest level of teaching"; "which level is problem-centred"; placing teacher activities into pre-active/interactive/post-active phases.',
        hi: 'प्रवर्तक का स्तर से मिलान (हरबर्ट/मॉरिसन/हंट); "शिक्षण का सर्वोच्च स्तर"; "कौन-सा स्तर समस्या-केंद्रित है"; शिक्षक की गतिविधियों को पूर्व-क्रियात्मक/अंतःक्रियात्मक/उत्तर-क्रियात्मक में रखना।'
      }
    },
    {
      id: 'p1-t2',
      title: { en: 'Learner Characteristics & Factors Affecting Teaching', hi: 'शिक्षार्थी की विशेषताएँ एवं शिक्षण को प्रभावित करने वाले कारक' },
      concept: {
        en: '<p><b>Adolescent learners</b> (roughly 12–19 years): rapid physical change, identity search (Erikson: identity vs role confusion), peer influence, emotional ups and downs, idealism, abstract thinking begins (Piaget\'s formal operational stage from ~11–12 years), need for independence.</p><p><b>Adult learners</b> — Malcolm Knowles\' <b>Andragogy</b>: adults are self-directed, bring rich experience, learn what is relevant to their life/job, are problem-centred (not subject-centred), are internally motivated, and need to know <i>why</i> they are learning. <b>Pedagogy</b> = teaching children; <b>Andragogy</b> = teaching adults; <b>Heutagogy</b> = self-determined learning.</p><p><b>Individual differences</b>: learners differ in intelligence, aptitude, learning style (visual, auditory, kinaesthetic), pace, background.</p><p><b>Factors affecting teaching</b>:</p><ul><li><b>Teacher</b>: subject mastery, communication skill, personality, attitude, motivation.</li><li><b>Learner</b>: motivation, readiness, prior knowledge, health, socio-economic background.</li><li><b>Support material</b>: textbooks, ICT, labs, teaching aids.</li><li><b>Instructional facilities</b>: classroom size, seating, light, ventilation.</li><li><b>Learning environment</b>: classroom climate, discipline, peer group.</li><li><b>Institution</b>: management, policies, curriculum, timetable.</li></ul>',
        hi: '<p><b>किशोर शिक्षार्थी (Adolescent learners)</b> (लगभग 12–19 वर्ष): तीव्र शारीरिक परिवर्तन, पहचान की खोज (एरिक्सन: पहचान बनाम भूमिका भ्रम), साथियों का प्रभाव, भावनात्मक उतार-चढ़ाव, आदर्शवाद, अमूर्त चिंतन की शुरुआत (पियाजे की औपचारिक संक्रियात्मक अवस्था ~11–12 वर्ष से), स्वतंत्रता की चाह।</p><p><b>वयस्क शिक्षार्थी</b> — मैल्कम नोल्स का <b>प्रौढ़ शिक्षाशास्त्र (Andragogy)</b>: वयस्क स्व-निर्देशित होते हैं, समृद्ध अनुभव लाते हैं, वही सीखते हैं जो जीवन/काम के लिए प्रासंगिक हो, समस्या-केंद्रित होते हैं (विषय-केंद्रित नहीं), आंतरिक रूप से प्रेरित होते हैं, और जानना चाहते हैं कि <i>क्यों</i> सीख रहे हैं। <b>Pedagogy</b> = बच्चों का शिक्षण; <b>Andragogy</b> = वयस्कों का शिक्षण; <b>Heutagogy</b> = स्व-निर्धारित अधिगम।</p><p><b>वैयक्तिक भिन्नता</b>: शिक्षार्थी बुद्धि, अभिक्षमता, अधिगम शैली (दृश्य, श्रव्य, गतिक), गति और पृष्ठभूमि में भिन्न होते हैं।</p><p><b>शिक्षण को प्रभावित करने वाले कारक</b>:</p><ul><li><b>शिक्षक</b>: विषय पर पकड़, संप्रेषण कौशल, व्यक्तित्व, दृष्टिकोण, प्रेरणा।</li><li><b>शिक्षार्थी</b>: प्रेरणा, तत्परता, पूर्व ज्ञान, स्वास्थ्य, सामाजिक-आर्थिक पृष्ठभूमि।</li><li><b>सहायक सामग्री</b>: पाठ्यपुस्तकें, ICT, प्रयोगशाला, शिक्षण सहायक सामग्री।</li><li><b>अनुदेशात्मक सुविधाएँ</b>: कक्षा का आकार, बैठने की व्यवस्था, प्रकाश, हवा।</li><li><b>अधिगम वातावरण</b>: कक्षा का माहौल, अनुशासन, साथी समूह।</li><li><b>संस्था</b>: प्रबंधन, नीतियाँ, पाठ्यक्रम, समय-सारणी।</li></ul>'
      },
      keyPoints: [
        { en: 'Andragogy (adult learning) was popularised by Malcolm Knowles.', hi: 'प्रौढ़ शिक्षाशास्त्र (Andragogy) को मैल्कम नोल्स ने लोकप्रिय बनाया।' },
        { en: 'Adults are self-directed, experience-rich, problem-centred, and internally motivated.', hi: 'वयस्क स्व-निर्देशित, अनुभव-समृद्ध, समस्या-केंद्रित और आंतरिक रूप से प्रेरित होते हैं।' },
        { en: 'Adolescence: identity crisis (Erikson), peer pressure, abstract thinking (Piaget formal operational).', hi: 'किशोरावस्था: पहचान संकट (एरिक्सन), साथियों का दबाव, अमूर्त चिंतन (पियाजे की औपचारिक संक्रियात्मक अवस्था)।' },
        { en: 'Teacher-related factor is generally considered the most important factor affecting teaching.', hi: 'शिक्षक से जुड़ा कारक सामान्यतः शिक्षण को प्रभावित करने वाला सबसे महत्वपूर्ण कारक माना जाता है।' },
        { en: 'Motivation and readiness are learner-related factors; seating and lighting are instructional-facility factors.', hi: 'प्रेरणा और तत्परता शिक्षार्थी-संबंधी कारक हैं; बैठने की व्यवस्था और प्रकाश अनुदेशात्मक सुविधा के कारक हैं।' },
        { en: 'Learning styles VAK: Visual, Auditory, Kinaesthetic.', hi: 'अधिगम शैलियाँ VAK: दृश्य (Visual), श्रव्य (Auditory), गतिक (Kinaesthetic)।' },
        { en: 'A good teacher accepts individual differences and uses varied methods.', hi: 'अच्छा शिक्षक वैयक्तिक भिन्नताओं को स्वीकार करता है और विविध विधियों का उपयोग करता है।' }
      ],
      example: {
        en: 'An M.Sc evening class of working teachers learns best through case studies from their own schools (andragogy), while a Class IX group responds better to group projects and peer discussion that respect their need for independence and identity.',
        hi: 'कामकाजी शिक्षकों की M.Sc सांध्य कक्षा अपने विद्यालयों के केस स्टडी से सबसे अच्छा सीखती है (प्रौढ़ शिक्षाशास्त्र), जबकि कक्षा IX का समूह ऐसे समूह-प्रोजेक्ट और साथी चर्चा पर बेहतर प्रतिक्रिया देता है जो उनकी स्वतंत्रता और पहचान की आवश्यकता का सम्मान करें।'
      },
      table: {
        title: 'Pedagogy vs Andragogy',
        head: ['Aspect', 'Pedagogy (children)', 'Andragogy (adults)'],
        rows: [
          ['Learner', 'Dependent', 'Self-directed'],
          ['Experience', 'Little', 'Rich resource'],
          ['Orientation', 'Subject-centred', 'Problem/life-centred'],
          ['Motivation', 'External (marks, praise)', 'Internal'],
          ['Readiness', 'Set by age/curriculum', 'Need-based']
        ]
      },
      trick: {
        en: 'Adults = "SEPIN": Self-directed, Experience, Problem-centred, Internal motivation, Need to know why.',
        hi: 'वयस्क = "स्व-अनु-सम-आं-क्यों": स्व-निर्देशित, अनुभव, समस्या-केंद्रित, आंतरिक प्रेरणा, "क्यों" जानना।'
      },
      mindmap: {
        label: 'Learner & Factors',
        children: [
          { label: 'Adolescent', children: [{ label: 'Identity search' }, { label: 'Peer influence' }, { label: 'Abstract thinking' }] },
          { label: 'Adult (Knowles)', children: [{ label: 'Self-directed' }, { label: 'Experience' }, { label: 'Problem-centred' }] },
          { label: 'Factors', children: [{ label: 'Teacher' }, { label: 'Learner' }, { label: 'Support material' }, { label: 'Facilities' }, { label: 'Environment' }, { label: 'Institution' }] }
        ]
      },
      asked: {
        en: 'NTA gives a list of 6 statements and asks you to pick the ones that describe adult learners, or classify factors (teacher/learner/environment). Also "which is NOT a characteristic of adolescent learners".',
        hi: 'NTA 6 कथनों की सूची देकर वयस्क शिक्षार्थियों का वर्णन करने वाले कथन चुनने को कहता है, या कारकों का वर्गीकरण (शिक्षक/शिक्षार्थी/वातावरण) पूछता है। साथ ही "कौन-सी किशोर शिक्षार्थी की विशेषता नहीं है"।'
      }
    },
    {
      id: 'p1-t3',
      title: { en: 'Methods of Teaching & Support Systems (Offline and Online)', hi: 'शिक्षण विधियाँ एवं सहायक प्रणालियाँ (ऑफलाइन व ऑनलाइन)' },
      concept: {
        en: '<p><b>Teacher-centred methods</b>: lecture, demonstration, storytelling, team teaching (teacher plans), tutorial (partly). Teacher is the main source; learner is a receiver.</p><p><b>Learner-centred methods</b>: project method (Kilpatrick, based on Dewey), problem-solving, discussion, brainstorming, discovery/heuristic method (Armstrong), role play, case study, cooperative learning, flipped classroom, field trip, programmed instruction (Skinner — self-paced).</p><p><b>Offline vs Online</b>: offline = face-to-face classroom; online = through the internet (synchronous — live; asynchronous — recorded, any time). <b>Blended learning</b> mixes both.</p><p><b>Indian online initiatives (MoE)</b>:</p><ul><li><b>SWAYAM</b> (launched 2017): India\'s MOOC platform, courses from Class 9 to PG. Four quadrants: (1) e-tutorial (video), (2) e-content (text/reading), (3) self-assessment (quizzes), (4) discussion forum. National coordinators include UGC, CEC, NPTEL, IGNOU, NCERT, NIOS, AICTE, IIMB, NITTTR.</li><li><b>SWAYAM PRABHA</b>: group of DTH TV channels broadcasting educational content 24×7 (started with 32 channels, now expanded), using the GSAT satellite; uplinked from BISAG-N, Gandhinagar.</li><li><b>MOOC</b> = Massive Open Online Course (term coined 2008 by Dave Cormier). Examples: Coursera, edX, SWAYAM.</li><li>Others: NPTEL (IITs + IISc), e-PG Pathshala (UGC, PG e-content), Shodhganga (Indian theses, INFLIBNET), DIKSHA (school teachers), NDLI (National Digital Library).</li></ul><p><b>Teaching support systems</b>: traditional (blackboard, chalk, charts, models), modern (OHP, projector, audio-video), ICT-based (smart board, LMS, internet, simulations). Edgar Dale\'s <b>Cone of Experience</b>: direct purposeful experience (base, most concrete) → verbal symbols (top, most abstract).</p>',
        hi: '<p><b>शिक्षक-केंद्रित विधियाँ</b>: व्याख्यान, प्रदर्शन, कहानी कथन, दल शिक्षण (शिक्षक योजना बनाते हैं), ट्यूटोरियल (आंशिक)। शिक्षक मुख्य स्रोत है; शिक्षार्थी ग्रहणकर्ता।</p><p><b>शिक्षार्थी-केंद्रित विधियाँ</b>: परियोजना विधि (किलपैट्रिक, ड्यूई पर आधारित), समस्या-समाधान, चर्चा, विचार-मंथन (Brainstorming), अन्वेषण/ह्यूरिस्टिक विधि (आर्मस्ट्रांग), भूमिका निर्वाह, केस अध्ययन, सहकारी अधिगम, फ़्लिप्ड कक्षा, क्षेत्र भ्रमण, अभिक्रमित अनुदेशन (स्किनर — स्व-गति)।</p><p><b>ऑफलाइन बनाम ऑनलाइन</b>: ऑफलाइन = आमने-सामने कक्षा; ऑनलाइन = इंटरनेट द्वारा (सिंक्रोनस — लाइव; असिंक्रोनस — रिकॉर्डेड, कभी भी)। <b>मिश्रित अधिगम (Blended learning)</b> दोनों को मिलाता है।</p><p><b>भारत की ऑनलाइन पहलें (शिक्षा मंत्रालय)</b>:</p><ul><li><b>SWAYAM</b> (2017 में आरंभ): भारत का MOOC मंच, कक्षा 9 से स्नातकोत्तर तक के पाठ्यक्रम। चार चतुर्थांश (quadrants): (1) ई-ट्यूटोरियल (वीडियो), (2) ई-कंटेंट (पाठ्य सामग्री), (3) स्व-मूल्यांकन (क्विज़), (4) चर्चा मंच। राष्ट्रीय समन्वयक: UGC, CEC, NPTEL, IGNOU, NCERT, NIOS, AICTE, IIMB, NITTTR आदि।</li><li><b>SWAYAM PRABHA</b>: 24×7 शैक्षिक सामग्री प्रसारित करने वाले DTH टीवी चैनलों का समूह (32 चैनलों से शुरू, अब विस्तारित), GSAT उपग्रह द्वारा; BISAG-N, गांधीनगर से अपलिंक।</li><li><b>MOOC</b> = मैसिव ओपन ऑनलाइन कोर्स (शब्द 2008 में डेव कॉर्मियर ने दिया)। उदाहरण: Coursera, edX, SWAYAM।</li><li>अन्य: NPTEL (IITs + IISc), ई-पीजी पाठशाला (UGC, स्नातकोत्तर ई-सामग्री), शोधगंगा (भारतीय शोध-प्रबंध, INFLIBNET), DIKSHA (स्कूल शिक्षक), NDLI (राष्ट्रीय डिजिटल पुस्तकालय)।</li></ul><p><b>शिक्षण सहायक प्रणालियाँ</b>: पारंपरिक (श्यामपट्ट, चॉक, चार्ट, मॉडल), आधुनिक (OHP, प्रोजेक्टर, दृश्य-श्रव्य), ICT-आधारित (स्मार्ट बोर्ड, LMS, इंटरनेट, सिमुलेशन)। एडगर डेल का <b>अनुभव शंकु (Cone of Experience)</b>: प्रत्यक्ष उद्देश्यपूर्ण अनुभव (आधार, सबसे मूर्त) → शाब्दिक प्रतीक (शीर्ष, सबसे अमूर्त)।</p>'
      },
      keyPoints: [
        { en: 'Lecture = teacher-centred (best for large classes, low learner activity). Project, discussion, problem-solving = learner-centred.', hi: 'व्याख्यान = शिक्षक-केंद्रित (बड़ी कक्षा के लिए उपयुक्त, शिक्षार्थी कम सक्रिय)। परियोजना, चर्चा, समस्या-समाधान = शिक्षार्थी-केंद्रित।' },
        { en: 'Project method — W.H. Kilpatrick (based on Dewey\'s pragmatism). Heuristic method — H.E. Armstrong. Programmed instruction — B.F. Skinner.', hi: 'परियोजना विधि — डब्ल्यू.एच. किलपैट्रिक (ड्यूई के प्रयोजनवाद पर आधारित)। ह्यूरिस्टिक विधि — एच.ई. आर्मस्ट्रांग। अभिक्रमित अनुदेशन — बी.एफ. स्किनर।' },
        { en: 'SWAYAM = Study Webs of Active-Learning for Young Aspiring Minds; four quadrants.', hi: 'SWAYAM = Study Webs of Active-Learning for Young Aspiring Minds; चार चतुर्थांश।' },
        { en: 'SWAYAM PRABHA = DTH educational TV channels, 24×7, via GSAT satellite.', hi: 'SWAYAM PRABHA = DTH शैक्षिक टीवी चैनल, 24×7, GSAT उपग्रह द्वारा।' },
        { en: 'MOOC: Massive (unlimited enrolment), Open (anyone), Online, Course.', hi: 'MOOC: Massive (असीमित नामांकन), Open (कोई भी), Online, Course।' },
        { en: 'Flipped classroom: learners watch content at home, do activities/discussion in class.', hi: 'फ़्लिप्ड कक्षा: शिक्षार्थी घर पर सामग्री देखते हैं, कक्षा में गतिविधि/चर्चा करते हैं।' },
        { en: 'Edgar Dale\'s Cone: concrete (direct experience) at base, abstract (verbal symbols) at top.', hi: 'एडगर डेल का शंकु: आधार पर मूर्त (प्रत्यक्ष अनुभव), शीर्ष पर अमूर्त (शाब्दिक प्रतीक)।' },
        { en: 'Shodhganga = repository of Indian PhD theses (INFLIBNET); e-PG Pathshala = UGC PG content.', hi: 'शोधगंगा = भारतीय PhD शोध-प्रबंधों का भंडार (INFLIBNET); ई-पीजी पाठशाला = UGC स्नातकोत्तर सामग्री।' }
      ],
      example: {
        en: 'Teaching "soil erosion": lecture with slides (teacher-centred); a field visit to a gullied slope with students mapping rills (learner-centred, concrete experience on Dale\'s cone); a SWAYAM course on soil science for revision (online, asynchronous).',
        hi: '"मृदा अपरदन" पढ़ाना: स्लाइड सहित व्याख्यान (शिक्षक-केंद्रित); अवनालिका वाले ढलान पर क्षेत्र भ्रमण जहाँ विद्यार्थी क्षुद्र नालियों का मानचित्रण करें (शिक्षार्थी-केंद्रित, डेल के शंकु पर मूर्त अनुभव); पुनरावृत्ति के लिए मृदा विज्ञान का SWAYAM पाठ्यक्रम (ऑनलाइन, असिंक्रोनस)।'
      },
      table: {
        title: 'Method — Proponent — Type',
        head: ['Method', 'Associated with', 'Centred on'],
        rows: [
          ['Lecture', '—', 'Teacher'],
          ['Demonstration', '—', 'Teacher (with learner observation)'],
          ['Project', 'Kilpatrick (Dewey)', 'Learner'],
          ['Heuristic / Discovery', 'Armstrong / Bruner', 'Learner'],
          ['Programmed instruction', 'Skinner', 'Learner (self-paced)'],
          ['Brainstorming', 'Alex Osborn', 'Learner (group)'],
          ['Dalton Plan', 'Helen Parkhurst', 'Learner (individual assignments)']
        ]
      },
      trick: {
        en: 'SWAYAM quadrants = "VTQD": Video, Text, Quiz, Discussion. "PRABHA" = light/broadcast = TV channels.',
        hi: 'SWAYAM चतुर्थांश = "वी-पा-क्वि-च": वीडियो, पाठ, क्विज़, चर्चा। "प्रभा" = प्रकाश/प्रसारण = टीवी चैनल।'
      },
      mindmap: {
        label: 'Methods & Support',
        children: [
          { label: 'Teacher-centred', children: [{ label: 'Lecture' }, { label: 'Demonstration' }, { label: 'Storytelling' }] },
          { label: 'Learner-centred', children: [{ label: 'Project — Kilpatrick' }, { label: 'Heuristic — Armstrong' }, { label: 'Discussion, Case study' }] },
          { label: 'Online (India)', children: [{ label: 'SWAYAM — MOOCs' }, { label: 'SWAYAM PRABHA — DTH' }, { label: 'NPTEL, e-PG Pathshala' }] },
          { label: 'Support', children: [{ label: 'Traditional' }, { label: 'ICT' }, { label: 'Dale\'s Cone' }] }
        ]
      },
      asked: {
        en: 'Classify a list of methods into teacher- vs learner-centred; match SWAYAM, SWAYAM PRABHA, NPTEL, Shodhganga with their descriptions; "four quadrants of SWAYAM"; "most effective method for higher-order thinking".',
        hi: 'विधियों को शिक्षक- बनाम शिक्षार्थी-केंद्रित में वर्गीकृत करना; SWAYAM, SWAYAM PRABHA, NPTEL, शोधगंगा का विवरण से मिलान; "SWAYAM के चार चतुर्थांश"; "उच्च-स्तरीय चिंतन के लिए सबसे प्रभावी विधि"।'
      }
    },
    {
      id: 'p1-t4',
      title: { en: 'Evaluation Systems & Bloom\'s Taxonomy', hi: 'मूल्यांकन प्रणालियाँ एवं ब्लूम का वर्गीकरण' },
      concept: {
        en: '<p><b>Measurement</b> = quantitative (marks). <b>Assessment</b> = collecting evidence of learning. <b>Evaluation</b> = qualitative + quantitative judgment of value; it is broader. Evaluation = measurement + value judgement.</p><p><b>Types by purpose/time</b>:</p><ul><li><b>Placement</b> — before instruction, to place learner at the right level.</li><li><b>Formative</b> — during instruction; improves teaching-learning; feedback-based (Michael Scriven, 1967 coined formative/summative). "Assessment <i>for</i> learning".</li><li><b>Diagnostic</b> — finds the specific cause of persistent learning difficulty; followed by <b>remedial teaching</b>.</li><li><b>Summative</b> — at the end; grading, certification. "Assessment <i>of</i> learning".</li></ul><p><b>Norm-referenced</b> = compares a learner with the group (ranking, e.g. percentile). <b>Criterion-referenced</b> = compares with a fixed standard (mastery, e.g. driving test).</p><p><b>CBCS</b> (Choice Based Credit System, UGC 2015): students choose courses (core, elective, skill/ability enhancement), credit-based, semester system, grades and <b>SGPA/CGPA</b>, easy transfer of credits. <b>CCE</b> = Continuous and Comprehensive Evaluation (school; scholastic + co-scholastic). <b>CBE</b> = Computer Based Examination (e.g. NET itself) — fast, objective, quick results.</p><p><b>Bloom\'s Taxonomy (1956)</b> — three domains: <b>Cognitive</b> (knowledge — Bloom), <b>Affective</b> (feelings/values — Krathwohl), <b>Psychomotor</b> (skills — Simpson/Harrow/Dave).</p><p>Cognitive (original, low → high): Knowledge → Comprehension → Application → Analysis → Synthesis → Evaluation.<br>Revised (Anderson & Krathwohl, 2001, verbs): Remember → Understand → Apply → Analyse → Evaluate → <b>Create</b> (highest).</p><p>Affective (Krathwohl): Receiving → Responding → Valuing → Organisation → Characterisation (by a value).</p>',
        hi: '<p><b>मापन (Measurement)</b> = मात्रात्मक (अंक)। <b>आकलन (Assessment)</b> = अधिगम के प्रमाण एकत्र करना। <b>मूल्यांकन (Evaluation)</b> = गुणात्मक + मात्रात्मक मूल्य-निर्णय; यह व्यापक है। मूल्यांकन = मापन + मूल्य निर्णय।</p><p><b>उद्देश्य/समय के अनुसार प्रकार</b>:</p><ul><li><b>स्थापन (Placement)</b> — शिक्षण से पहले, शिक्षार्थी को सही स्तर पर रखने हेतु।</li><li><b>रचनात्मक (Formative)</b> — शिक्षण के दौरान; शिक्षण-अधिगम सुधारना; प्रतिपुष्टि आधारित (माइकल स्क्रिवेन, 1967 ने formative/summative शब्द दिए)। "अधिगम <i>के लिए</i> आकलन"।</li><li><b>निदानात्मक (Diagnostic)</b> — लगातार अधिगम कठिनाई का विशिष्ट कारण खोजना; इसके बाद <b>उपचारात्मक शिक्षण (Remedial)</b>।</li><li><b>योगात्मक (Summative)</b> — अंत में; ग्रेड देना, प्रमाणन। "अधिगम <i>का</i> आकलन"।</li></ul><p><b>मानक-संदर्भित (Norm-referenced)</b> = शिक्षार्थी की समूह से तुलना (रैंकिंग, जैसे परसेंटाइल)। <b>निकष-संदर्भित (Criterion-referenced)</b> = निश्चित मानक से तुलना (दक्षता, जैसे ड्राइविंग टेस्ट)।</p><p><b>CBCS</b> (विकल्प आधारित क्रेडिट प्रणाली, UGC 2015): छात्र पाठ्यक्रम चुनते हैं (कोर, ऐच्छिक, कौशल/योग्यता संवर्धन), क्रेडिट आधारित, सेमेस्टर प्रणाली, ग्रेड और <b>SGPA/CGPA</b>, क्रेडिट का आसान स्थानांतरण। <b>CCE</b> = सतत एवं व्यापक मूल्यांकन (विद्यालय; शैक्षिक + सह-शैक्षिक)। <b>CBE</b> = कंप्यूटर आधारित परीक्षा (जैसे स्वयं NET) — तेज़, वस्तुनिष्ठ, शीघ्र परिणाम।</p><p><b>ब्लूम का वर्गीकरण (1956)</b> — तीन क्षेत्र: <b>संज्ञानात्मक (Cognitive)</b> (ज्ञान — ब्लूम), <b>भावात्मक (Affective)</b> (भावनाएँ/मूल्य — क्रैथवोल), <b>मनोगत्यात्मक (Psychomotor)</b> (कौशल — सिम्पसन/हैरो/डेव)।</p><p>संज्ञानात्मक (मूल, निम्न → उच्च): ज्ञान → बोध → अनुप्रयोग → विश्लेषण → संश्लेषण → मूल्यांकन।<br>संशोधित (एंडरसन व क्रैथवोल, 2001, क्रियाएँ): स्मरण → समझ → अनुप्रयोग → विश्लेषण → मूल्यांकन → <b>सृजन (Create)</b> (सर्वोच्च)।</p><p>भावात्मक (क्रैथवोल): ग्रहण करना → अनुक्रिया → मूल्य देना → संगठन → चरित्रीकरण।</p>'
      },
      keyPoints: [
        { en: 'Formative = during, for improvement; Summative = end, for grading; Diagnostic = finds cause of difficulty → remedial.', hi: 'रचनात्मक = दौरान, सुधार हेतु; योगात्मक = अंत में, ग्रेड हेतु; निदानात्मक = कठिनाई का कारण → उपचारात्मक।' },
        { en: 'Formative and summative terms were introduced by Michael Scriven (1967); Bloom applied them to classroom assessment.', hi: 'रचनात्मक और योगात्मक शब्द माइकल स्क्रिवेन (1967) ने दिए; ब्लूम ने इन्हें कक्षा आकलन पर लागू किया।' },
        { en: 'Norm-referenced compares with peers; criterion-referenced compares with a fixed standard.', hi: 'मानक-संदर्भित साथियों से तुलना करता है; निकष-संदर्भित निश्चित मानक से।' },
        { en: 'Revised Bloom: Create is highest; original Bloom: Evaluation is highest.', hi: 'संशोधित ब्लूम: सृजन सर्वोच्च; मूल ब्लूम: मूल्यांकन सर्वोच्च।' },
        { en: 'Affective domain hierarchy is by Krathwohl: Receiving → Responding → Valuing → Organisation → Characterisation.', hi: 'भावात्मक क्षेत्र का पदानुक्रम क्रैथवोल का है: ग्रहण → अनुक्रिया → मूल्य देना → संगठन → चरित्रीकरण।' },
        { en: 'CBCS uses credits, grades, SGPA/CGPA and allows inter-disciplinary choice.', hi: 'CBCS में क्रेडिट, ग्रेड, SGPA/CGPA होते हैं और अंतर-विषयी विकल्प मिलता है।' },
        { en: 'Evaluation is broader than measurement: it adds value judgement.', hi: 'मूल्यांकन मापन से व्यापक है: इसमें मूल्य-निर्णय जुड़ता है।' },
        { en: 'Qualities of a good test: validity (measures what it intends), reliability (consistency), objectivity, usability.', hi: 'अच्छे परीक्षण के गुण: वैधता (जो मापना है वही मापे), विश्वसनीयता (संगति), वस्तुनिष्ठता, उपयोगिता।' }
      ],
      example: {
        en: 'In a geography unit on climate: a quick quiz after the lesson on monsoon (formative), a test to find why a student repeatedly confuses isobars and isotherms (diagnostic), and the semester-end exam (summative). The question "Design a crop calendar for a drought-prone district" is at the Create level.',
        hi: 'जलवायु पर भूगोल इकाई में: मानसून पाठ के बाद छोटा क्विज़ (रचनात्मक), यह जानने के लिए परीक्षण कि छात्र बार-बार समदाब रेखा और समताप रेखा में क्यों भ्रमित होता है (निदानात्मक), और सेमेस्टर-अंत परीक्षा (योगात्मक)। प्रश्न "सूखा-प्रवण ज़िले के लिए फसल कैलेंडर बनाइए" सृजन स्तर का है।'
      },
      table: {
        title: 'Types of Evaluation',
        head: ['Type', 'When', 'Purpose'],
        rows: [
          ['Placement', 'Before', 'Place learner at right level'],
          ['Formative', 'During', 'Feedback, improve learning'],
          ['Diagnostic', 'During (when problem persists)', 'Find cause → remedial'],
          ['Summative', 'End', 'Grade, certify'],
          ['Norm-referenced', '—', 'Rank vs group'],
          ['Criterion-referenced', '—', 'Mastery vs standard']
        ]
      },
      trick: {
        en: 'Revised Bloom: "Remember Understanding And Applying Analysis Evaluates Creativity" (R-U-Ap-An-E-C). Affective: "RRVOC" — "Ravi Really Values Our Character".',
        hi: 'संशोधित ब्लूम: "स्म-स-अनु-वि-मू-सृ" (स्मरण, समझ, अनुप्रयोग, विश्लेषण, मूल्यांकन, सृजन)। भावात्मक: "ग्र-अ-मू-सं-च" (ग्रहण, अनुक्रिया, मूल्य, संगठन, चरित्रीकरण)।'
      },
      mindmap: {
        label: 'Evaluation',
        children: [
          { label: 'By time', children: [{ label: 'Placement' }, { label: 'Formative' }, { label: 'Diagnostic' }, { label: 'Summative' }] },
          { label: 'By reference', children: [{ label: 'Norm — vs group' }, { label: 'Criterion — vs standard' }] },
          { label: 'Systems', children: [{ label: 'CBCS — credits, CGPA' }, { label: 'CCE' }, { label: 'CBE' }] },
          { label: 'Bloom', children: [{ label: 'Cognitive — Bloom' }, { label: 'Affective — Krathwohl' }, { label: 'Psychomotor — Simpson/Dave' }] }
        ]
      },
      asked: {
        en: 'Arrange Bloom\'s levels in order (sequence question); match evaluation type with its purpose; "which evaluation helps in remedial teaching" (diagnostic); "which is the highest level in revised taxonomy" (create).',
        hi: 'ब्लूम के स्तरों को क्रम में लगाना (अनुक्रम प्रश्न); मूल्यांकन प्रकार का उद्देश्य से मिलान; "कौन-सा मूल्यांकन उपचारात्मक शिक्षण में सहायक" (निदानात्मक); "संशोधित वर्गीकरण का सर्वोच्च स्तर" (सृजन)।'
      }
    }
  ]
});

window.NETDATA.questions.push(
  {
    id: 'p1-q1', unit: 'p1', topic: 'p1-t1', kind: 'pyq',
    q: { en: 'Match List-I (Level of teaching) with List-II (Proponent):<br>A. Memory level<br>B. Understanding level<br>C. Reflective level<br><br>I. Morrison<br>II. Hunt<br>III. Herbart', hi: 'सूची-I (शिक्षण का स्तर) को सूची-II (प्रवर्तक) से मिलाइए:<br>A. स्मृति स्तर<br>B. बोध स्तर<br>C. चिंतन स्तर<br><br>I. मॉरिसन<br>II. हंट<br>III. हरबर्ट' },
    options: ['A-I, B-II, C-III', 'A-III, B-II, C-I', 'A-II, B-III, C-I', 'A-III, B-I, C-II'],
    answer: 3,
    explain: { en: 'Memory level = Herbart (III), Understanding = Morrison (I), Reflective = Hunt (II). The other options swap Morrison and Hunt or put Herbart at the wrong level.', hi: 'स्मृति स्तर = हरबर्ट (III), बोध = मॉरिसन (I), चिंतन = हंट (II)। अन्य विकल्पों में मॉरिसन और हंट को उलट दिया गया है या हरबर्ट को गलत स्तर पर रखा गया है।' }
  },
  {
    id: 'p1-q2', unit: 'p1', topic: 'p1-t1', kind: 'practice',
    q: { en: 'Which level of teaching is problem-centred and makes the learner most active?', hi: 'शिक्षण का कौन-सा स्तर समस्या-केंद्रित है और शिक्षार्थी को सबसे अधिक सक्रिय बनाता है?' },
    options: [{ en: 'Reflective level', hi: 'चिंतन स्तर' }, { en: 'Understanding level', hi: 'बोध स्तर' }, { en: 'Memory level', hi: 'स्मृति स्तर' }, { en: 'Autonomous development level', hi: 'स्वायत्त विकास स्तर' }],
    answer: 0,
    explain: { en: 'The reflective level (Hunt) presents a problem and the learner thinks critically — learner is most active. Memory level is rote and teacher-dominant; understanding level focuses on meaning but is less learner-driven. "Autonomous development" is not one of the three levels.', hi: 'चिंतन स्तर (हंट) में समस्या प्रस्तुत की जाती है और शिक्षार्थी आलोचनात्मक सोचता है — सबसे अधिक सक्रिय। स्मृति स्तर रटंत और शिक्षक-प्रधान है; बोध स्तर अर्थ पर केंद्रित है पर कम शिक्षार्थी-संचालित है। "स्वायत्त विकास" तीन स्तरों में नहीं है।' }
  },
  {
    id: 'p1-q3', unit: 'p1', topic: 'p1-t1', kind: 'pyq',
    q: { en: 'A teacher prepares the lesson plan, selects teaching aids and decides objectives before entering the class. This belongs to which phase of teaching?', hi: 'एक शिक्षक कक्षा में जाने से पहले पाठ योजना बनाता है, शिक्षण सामग्री चुनता है और उद्देश्य तय करता है। यह शिक्षण की किस अवस्था से संबंधित है?' },
    options: [{ en: 'Interactive phase', hi: 'अंतःक्रियात्मक अवस्था' }, { en: 'Post-active phase', hi: 'उत्तर-क्रियात्मक अवस्था' }, { en: 'Pre-active phase', hi: 'पूर्व-क्रियात्मक अवस्था' }, { en: 'Evaluative phase', hi: 'मूल्यांकन अवस्था' }],
    answer: 2,
    explain: { en: 'All planning before the class is the pre-active phase (Jackson). Interactive = what happens in the class; post-active = evaluation and reflection after class. "Evaluative phase" is not Jackson\'s term.', hi: 'कक्षा से पहले की सारी योजना पूर्व-क्रियात्मक अवस्था है (जैक्सन)। अंतःक्रियात्मक = कक्षा के भीतर; उत्तर-क्रियात्मक = कक्षा के बाद मूल्यांकन और चिंतन। "मूल्यांकन अवस्था" जैक्सन का शब्द नहीं है।' }
  },
  {
    id: 'p1-q4', unit: 'p1', topic: 'p1-t2', kind: 'pyq',
    q: { en: 'Which of the following are characteristics of adult learners?<br>(a) They are self-directed<br>(b) They depend fully on the teacher<br>(c) They bring rich life experience<br>(d) They are problem-centred<br>(e) They are mainly motivated by external rewards<br>Choose the correct answer:', hi: 'निम्नलिखित में से कौन-सी वयस्क शिक्षार्थियों की विशेषताएँ हैं?<br>(a) वे स्व-निर्देशित होते हैं<br>(b) वे पूरी तरह शिक्षक पर निर्भर होते हैं<br>(c) वे समृद्ध जीवन अनुभव लाते हैं<br>(d) वे समस्या-केंद्रित होते हैं<br>(e) वे मुख्यतः बाहरी पुरस्कारों से प्रेरित होते हैं<br>सही उत्तर चुनिए:' },
    options: ['(a), (b), (c) only', '(a), (c), (d) only', '(b), (d), (e) only', '(c), (d), (e) only'],
    answer: 1,
    explain: { en: 'Knowles\' andragogy: adults are self-directed (a), experience-rich (c) and problem-centred (d). Dependence on the teacher (b) and external motivation (e) are features of child learners (pedagogy), so every other option is wrong.', hi: 'नोल्स का प्रौढ़ शिक्षाशास्त्र: वयस्क स्व-निर्देशित (a), अनुभव-समृद्ध (c) और समस्या-केंद्रित (d) होते हैं। शिक्षक पर निर्भरता (b) और बाहरी प्रेरणा (e) बाल शिक्षार्थियों (पेडागॉजी) की विशेषताएँ हैं, इसलिए अन्य सभी विकल्प गलत हैं।' }
  },
  {
    id: 'p1-q5', unit: 'p1', topic: 'p1-t2', kind: 'practice',
    q: { en: 'The term "Andragogy" in its modern sense is most associated with:', hi: 'आधुनिक अर्थ में "प्रौढ़ शिक्षाशास्त्र (Andragogy)" शब्द सबसे अधिक किससे जुड़ा है?' },
    options: [{ en: 'Jean Piaget', hi: 'जीन पियाजे' }, { en: 'B.F. Skinner', hi: 'बी.एफ. स्किनर' }, { en: 'Benjamin Bloom', hi: 'बेंजामिन ब्लूम' }, { en: 'Malcolm Knowles', hi: 'मैल्कम नोल्स' }],
    answer: 3,
    explain: { en: 'Malcolm Knowles popularised andragogy (adult learning theory). Piaget = cognitive development stages; Skinner = operant conditioning/programmed instruction; Bloom = taxonomy of objectives.', hi: 'मैल्कम नोल्स ने प्रौढ़ शिक्षाशास्त्र (वयस्क अधिगम सिद्धांत) को लोकप्रिय बनाया। पियाजे = संज्ञानात्मक विकास की अवस्थाएँ; स्किनर = क्रियाप्रसूत अनुबंधन/अभिक्रमित अनुदेशन; ब्लूम = उद्देश्यों का वर्गीकरण।' }
  },
  {
    id: 'p1-q6', unit: 'p1', topic: 'p1-t2', kind: 'pyq',
    q: { en: 'Which of the following is NOT a learner-related factor affecting teaching?', hi: 'निम्न में से कौन-सा शिक्षण को प्रभावित करने वाला शिक्षार्थी-संबंधी कारक नहीं है?' },
    options: [{ en: 'Motivation of the student', hi: 'छात्र की प्रेरणा' }, { en: 'Prior knowledge of the student', hi: 'छात्र का पूर्व ज्ञान' }, { en: 'Seating arrangement and ventilation of the classroom', hi: 'कक्षा की बैठक व्यवस्था और वायु-संचार' }, { en: 'Readiness of the student to learn', hi: 'छात्र की सीखने की तत्परता' }],
    answer: 2,
    explain: { en: 'Seating and ventilation are instructional-facility (physical environment) factors. Motivation, prior knowledge and readiness all belong to the learner.', hi: 'बैठक व्यवस्था और वायु-संचार अनुदेशात्मक सुविधा (भौतिक वातावरण) के कारक हैं। प्रेरणा, पूर्व ज्ञान और तत्परता सभी शिक्षार्थी से संबंधित हैं।' }
  },
  {
    id: 'p1-q7', unit: 'p1', topic: 'p1-t3', kind: 'pyq',
    q: { en: 'Which of the following methods are learner-centred?<br>(a) Lecture<br>(b) Project method<br>(c) Problem-solving<br>(d) Demonstration by teacher<br>(e) Brainstorming<br>Choose the correct answer:', hi: 'निम्न में से कौन-सी विधियाँ शिक्षार्थी-केंद्रित हैं?<br>(a) व्याख्यान<br>(b) परियोजना विधि<br>(c) समस्या-समाधान<br>(d) शिक्षक द्वारा प्रदर्शन<br>(e) विचार-मंथन<br>सही उत्तर चुनिए:' },
    options: ['(b), (c), (e) only', '(a), (b), (c) only', '(a), (d), (e) only', '(c), (d), (e) only'],
    answer: 0,
    explain: { en: 'Project, problem-solving and brainstorming put the learner at the centre. Lecture (a) and teacher demonstration (d) are teacher-centred, so options containing them are wrong.', hi: 'परियोजना, समस्या-समाधान और विचार-मंथन में शिक्षार्थी केंद्र में होता है। व्याख्यान (a) और शिक्षक का प्रदर्शन (d) शिक्षक-केंद्रित हैं, इसलिए जिन विकल्पों में ये हैं वे गलत हैं।' }
  },
  {
    id: 'p1-q8', unit: 'p1', topic: 'p1-t3', kind: 'pyq',
    q: { en: 'Match List-I with List-II:<br>A. SWAYAM<br>B. SWAYAM PRABHA<br>C. Shodhganga<br>D. NPTEL<br><br>I. Repository of Indian PhD theses<br>II. Indian MOOC platform with four quadrants<br>III. Online courses in engineering & science by IITs and IISc<br>IV. 24×7 educational DTH channels', hi: 'सूची-I को सूची-II से मिलाइए:<br>A. SWAYAM<br>B. SWAYAM PRABHA<br>C. शोधगंगा<br>D. NPTEL<br><br>I. भारतीय PhD शोध-प्रबंधों का भंडार<br>II. चार चतुर्थांश वाला भारतीय MOOC मंच<br>III. IITs और IISc द्वारा अभियांत्रिकी व विज्ञान के ऑनलाइन पाठ्यक्रम<br>IV. 24×7 शैक्षिक DTH चैनल' },
    options: ['A-II, B-I, C-IV, D-III', 'A-IV, B-II, C-I, D-III', 'A-II, B-IV, C-I, D-III', 'A-III, B-IV, C-I, D-II'],
    answer: 2,
    explain: { en: 'SWAYAM = MOOC platform (II); SWAYAM PRABHA = DTH channels (IV); Shodhganga = theses repository by INFLIBNET (I); NPTEL = IITs + IISc courses (III). Other options swap SWAYAM with SWAYAM PRABHA or NPTEL.', hi: 'SWAYAM = MOOC मंच (II); SWAYAM PRABHA = DTH चैनल (IV); शोधगंगा = INFLIBNET का शोध-प्रबंध भंडार (I); NPTEL = IITs + IISc पाठ्यक्रम (III)। अन्य विकल्पों में SWAYAM को SWAYAM PRABHA या NPTEL से बदल दिया गया है।' }
  },
  {
    id: 'p1-q9', unit: 'p1', topic: 'p1-t3', kind: 'practice',
    q: { en: 'In a flipped classroom:', hi: 'फ़्लिप्ड कक्षा (Flipped classroom) में:' },
    options: [
      { en: 'The teacher lectures in class and students do homework at home', hi: 'शिक्षक कक्षा में व्याख्यान देता है और छात्र घर पर गृहकार्य करते हैं' },
      { en: 'Students study content (e.g. videos) at home and use class time for activities and discussion', hi: 'छात्र घर पर सामग्री (जैसे वीडियो) पढ़ते हैं और कक्षा का समय गतिविधियों व चर्चा में लगाते हैं' },
      { en: 'Only online exams are conducted', hi: 'केवल ऑनलाइन परीक्षाएँ होती हैं' },
      { en: 'Students teach the teacher', hi: 'छात्र शिक्षक को पढ़ाते हैं' }
    ],
    answer: 1,
    explain: { en: 'Flipping reverses the traditional order: content at home, active learning in class. Option 1 describes the traditional class; exams and "students teach the teacher" are not what flipping means.', hi: 'फ़्लिप करने का अर्थ पारंपरिक क्रम को उलटना है: सामग्री घर पर, सक्रिय अधिगम कक्षा में। पहला विकल्प पारंपरिक कक्षा है; परीक्षाएँ और "छात्र शिक्षक को पढ़ाते हैं" इसका अर्थ नहीं है।' }
  },
  {
    id: 'p1-q10', unit: 'p1', topic: 'p1-t3', kind: 'practice',
    q: { en: 'The four quadrants of SWAYAM courses are:', hi: 'SWAYAM पाठ्यक्रमों के चार चतुर्थांश हैं:' },
    options: [
      { en: 'Lecture, textbook, exam, certificate', hi: 'व्याख्यान, पाठ्यपुस्तक, परीक्षा, प्रमाणपत्र' },
      { en: 'Video, audio, radio, TV', hi: 'वीडियो, ऑडियो, रेडियो, टीवी' },
      { en: 'Admission, teaching, exam, result', hi: 'प्रवेश, शिक्षण, परीक्षा, परिणाम' },
      { en: 'E-tutorial, e-content, self-assessment, discussion forum', hi: 'ई-ट्यूटोरियल, ई-कंटेंट, स्व-मूल्यांकन, चर्चा मंच' }
    ],
    answer: 3,
    explain: { en: 'SWAYAM\'s four-quadrant approach: (1) e-tutorial (video lectures), (2) e-content (reading material), (3) self-assessment (quizzes/assignments), (4) discussion forum. The other lists are generic stages, not the quadrants.', hi: 'SWAYAM का चतुर्थांश दृष्टिकोण: (1) ई-ट्यूटोरियल (वीडियो व्याख्यान), (2) ई-कंटेंट (पठन सामग्री), (3) स्व-मूल्यांकन (क्विज़/असाइनमेंट), (4) चर्चा मंच। अन्य सूचियाँ सामान्य चरण हैं, चतुर्थांश नहीं।' }
  },
  {
    id: 'p1-q11', unit: 'p1', topic: 'p1-t4', kind: 'pyq',
    q: { en: 'Arrange the levels of the revised Bloom\'s taxonomy (cognitive domain) from lowest to highest:<br>(a) Analyse (b) Remember (c) Create (d) Apply (e) Understand (f) Evaluate', hi: 'संशोधित ब्लूम वर्गीकरण (संज्ञानात्मक क्षेत्र) के स्तरों को निम्न से उच्च क्रम में लगाइए:<br>(a) विश्लेषण (b) स्मरण (c) सृजन (d) अनुप्रयोग (e) समझ (f) मूल्यांकन' },
    options: ['(b), (e), (d), (a), (c), (f)', '(b), (e), (d), (a), (f), (c)', '(e), (b), (d), (a), (f), (c)', '(b), (d), (e), (a), (f), (c)'],
    answer: 1,
    explain: { en: 'Revised order: Remember → Understand → Apply → Analyse → Evaluate → Create. Option 1 puts Create before Evaluate (that is the old confusion); options 3 and 4 swap Remember/Understand or Understand/Apply.', hi: 'संशोधित क्रम: स्मरण → समझ → अनुप्रयोग → विश्लेषण → मूल्यांकन → सृजन। पहले विकल्प में सृजन मूल्यांकन से पहले है (पुरानी भ्रांति); तीसरे और चौथे में स्मरण/समझ या समझ/अनुप्रयोग उलटे हैं।' }
  },
  {
    id: 'p1-q12', unit: 'p1', topic: 'p1-t4', kind: 'pyq',
    q: { en: 'Which type of evaluation is used to identify the specific causes of a learner\'s persistent learning difficulties so that remedial teaching can be planned?', hi: 'शिक्षार्थी की लगातार अधिगम कठिनाइयों के विशिष्ट कारणों की पहचान के लिए, ताकि उपचारात्मक शिक्षण की योजना बने, किस प्रकार का मूल्यांकन उपयोग होता है?' },
    options: [{ en: 'Diagnostic evaluation', hi: 'निदानात्मक मूल्यांकन' }, { en: 'Summative evaluation', hi: 'योगात्मक मूल्यांकन' }, { en: 'Placement evaluation', hi: 'स्थापन मूल्यांकन' }, { en: 'Norm-referenced evaluation', hi: 'मानक-संदर्भित मूल्यांकन' }],
    answer: 0,
    explain: { en: 'Diagnostic evaluation pinpoints causes and leads to remedial teaching. Summative grades at the end; placement decides entry level; norm-referenced ranks learners against a group — none finds causes.', hi: 'निदानात्मक मूल्यांकन कारणों की पहचान करता है और उपचारात्मक शिक्षण की ओर ले जाता है। योगात्मक अंत में ग्रेड देता है; स्थापन प्रवेश स्तर तय करता है; मानक-संदर्भित समूह से तुलना कर रैंक देता है — कोई भी कारण नहीं खोजता।' }
  },
  {
    id: 'p1-q13', unit: 'p1', topic: 'p1-t4', kind: 'pyq',
    q: { en: 'Assertion (A): Formative evaluation is conducted during the teaching-learning process.<br>Reason (R): Its main purpose is to provide feedback to improve teaching and learning.', hi: 'अभिकथन (A): रचनात्मक मूल्यांकन शिक्षण-अधिगम प्रक्रिया के दौरान किया जाता है।<br>तर्क (R): इसका मुख्य उद्देश्य शिक्षण और अधिगम को सुधारने के लिए प्रतिपुष्टि देना है।' },
    options: [
      { en: 'Both A and R are true and R is the correct explanation of A', hi: 'A और R दोनों सही हैं और R, A की सही व्याख्या है' },
      { en: 'Both A and R are true but R is NOT the correct explanation of A', hi: 'A और R दोनों सही हैं परंतु R, A की सही व्याख्या नहीं है' },
      { en: 'A is true but R is false', hi: 'A सही है परंतु R गलत है' },
      { en: 'A is false but R is true', hi: 'A गलत है परंतु R सही है' }
    ],
    answer: 0,
    explain: { en: 'Formative evaluation happens during instruction precisely because its purpose is feedback for improvement — feedback is only useful while learning is still going on. So R explains A. Options 3 and 4 are wrong since both statements are true.', hi: 'रचनात्मक मूल्यांकन शिक्षण के दौरान इसीलिए होता है क्योंकि इसका उद्देश्य सुधार हेतु प्रतिपुष्टि है — प्रतिपुष्टि तभी उपयोगी है जब अधिगम जारी हो। अतः R, A की व्याख्या करता है। विकल्प 3 और 4 गलत हैं क्योंकि दोनों कथन सही हैं।' }
  },
  {
    id: 'p1-q14', unit: 'p1', topic: 'p1-t4', kind: 'practice',
    q: { en: 'The affective domain of the taxonomy of educational objectives was mainly developed by:', hi: 'शैक्षिक उद्देश्यों के वर्गीकरण का भावात्मक क्षेत्र मुख्यतः किसने विकसित किया?' },
    options: [{ en: 'E.J. Simpson', hi: 'ई.जे. सिम्पसन' }, { en: 'Michael Scriven', hi: 'माइकल स्क्रिवेन' }, { en: 'David Krathwohl', hi: 'डेविड क्रैथवोल' }, { en: 'Robert Glaser', hi: 'रॉबर्ट ग्लेसर' }],
    answer: 2,
    explain: { en: 'Krathwohl (with Bloom and Masia, 1964) developed the affective domain. Simpson is linked to the psychomotor domain; Scriven coined formative/summative; Glaser is known for criterion-referenced testing.', hi: 'क्रैथवोल (ब्लूम और मासिया के साथ, 1964) ने भावात्मक क्षेत्र विकसित किया। सिम्पसन मनोगत्यात्मक क्षेत्र से जुड़ी हैं; स्क्रिवेन ने रचनात्मक/योगात्मक शब्द दिए; ग्लेसर निकष-संदर्भित परीक्षण के लिए जाने जाते हैं।' }
  },
  {
    id: 'p1-q15', unit: 'p1', topic: 'p1-t4', kind: 'practice',
    q: { en: 'A driving licence test where a candidate passes only if he meets a fixed standard, regardless of how others perform, is an example of:', hi: 'ड्राइविंग लाइसेंस परीक्षा, जिसमें उम्मीदवार तभी पास होता है जब वह एक निश्चित मानक पूरा करे, चाहे दूसरे कैसा भी करें, किसका उदाहरण है?' },
    options: [{ en: 'Norm-referenced test', hi: 'मानक-संदर्भित परीक्षण' }, { en: 'Placement test', hi: 'स्थापन परीक्षण' }, { en: 'Aptitude test', hi: 'अभिक्षमता परीक्षण' }, { en: 'Criterion-referenced test', hi: 'निकष-संदर्भित परीक्षण' }],
    answer: 3,
    explain: { en: 'Comparison with a fixed standard (mastery) = criterion-referenced. Norm-referenced would compare with other candidates; placement and aptitude tests have other purposes (entry level, future potential).', hi: 'निश्चित मानक (दक्षता) से तुलना = निकष-संदर्भित। मानक-संदर्भित में दूसरे उम्मीदवारों से तुलना होती; स्थापन और अभिक्षमता परीक्षण के उद्देश्य अलग हैं (प्रवेश स्तर, भविष्य की क्षमता)।' }
  }
);
