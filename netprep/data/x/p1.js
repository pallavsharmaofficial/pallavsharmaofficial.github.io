window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.extra = window.NETDATA.extra || {};
window.NETDATA.qlevel = window.NETDATA.qlevel || {};

Object.assign(window.NETDATA.extra, {
 "p1-t1": {
  "level": 1,
  "minutes": 25,
  "before": {
   "en": "Recall your own school days: some teachers made you memorise, some made you understand, a few made you think. That is this whole lesson.",
   "hi": "अपने स्कूल के दिन याद कीजिए: कुछ शिक्षक रटवाते थे, कुछ समझाते थे और कुछ सोचने पर मजबूर करते थे। यही पूरा पाठ है।"
  },
  "goals": [
   {
    "en": "Define teaching in its modern sense and state its main objective.",
    "hi": "शिक्षण की आधुनिक परिभाषा और उसका मुख्य उद्देश्य बता सकेंगे।"
   },
   {
    "en": "Arrange the three phases of teaching and place any classroom activity in the right phase.",
    "hi": "शिक्षण की तीन अवस्थाओं को क्रम में रख सकेंगे और किसी भी कक्षा-गतिविधि को सही अवस्था में रख सकेंगे।"
   },
   {
    "en": "Match memory, understanding and reflective levels with Herbart, Morrison and Hunt.",
    "hi": "स्मृति, बोध और चिंतन स्तर को हरबर्ट, मॉरिसन और हंट से मिला सकेंगे।"
   },
   {
    "en": "Identify the level of a teaching example from its question type.",
    "hi": "प्रश्न के प्रकार से किसी शिक्षण उदाहरण का स्तर पहचान सकेंगे।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Start with a question",
     "hi": "एक प्रश्न से शुरुआत"
    },
    "body": {
     "en": "<p>Suppose a teacher reads the textbook aloud for 45 minutes and leaves. Did teaching happen? The modern answer is: only if <b>learning</b> happened. Teaching is not \"telling\"; it is a planned, interactive process whose aim is a <b>desirable change in the learner's behaviour</b> — in knowledge, skills and attitudes. So if NTA asks for the main objective of teaching, \"completing the syllabus\" or \"maintaining discipline\" is a trap; \"bringing desirable change / facilitating learning\" is the answer. Teaching is also called a triadic process because it links three things: the teacher, the learner and the content.</p>",
     "hi": "<p>मान लीजिए एक शिक्षक 45 मिनट तक किताब पढ़कर चला गया। क्या शिक्षण हुआ? आधुनिक उत्तर है: तभी, जब <b>अधिगम (learning)</b> हुआ हो। शिक्षण केवल \"बताना\" नहीं है; यह एक योजनाबद्ध, अंतःक्रियात्मक प्रक्रिया है जिसका लक्ष्य <b>शिक्षार्थी के व्यवहार में वांछनीय परिवर्तन</b> है — ज्ञान, कौशल और दृष्टिकोण में। इसलिए यदि NTA शिक्षण का मुख्य उद्देश्य पूछे तो \"पाठ्यक्रम पूरा करना\" या \"अनुशासन बनाए रखना\" जाल है; \"वांछनीय परिवर्तन लाना / अधिगम को सुगम बनाना\" सही उत्तर है। शिक्षण को त्रिध्रुवीय प्रक्रिया भी कहते हैं क्योंकि यह शिक्षक, शिक्षार्थी और विषय-वस्तु तीनों को जोड़ता है।</p>"
    }
   },
   {
    "title": {
     "en": "Three phases: before, during, after",
     "hi": "तीन अवस्थाएँ: पहले, दौरान, बाद में"
    },
    "body": {
     "en": "<p>Look at Diagram 2. Philip Jackson divided teaching into three phases. <b>Pre-active</b> is everything before entering class: fixing objectives, choosing content, preparing teaching aids, writing the lesson plan. <b>Interactive</b> is what happens in class: explaining, asking questions, giving examples, praising, managing the group. <b>Post-active</b> comes after: testing, checking homework, reflecting on what worked and changing the plan. The trick is to ask \"is the teacher with the students right now?\" If not, and it is before class, it is pre-active; if after, post-active. The dashed arrow shows that post-active reflection feeds the next pre-active plan.</p>",
     "hi": "<p>चित्र 2 देखिए। फिलिप जैक्सन ने शिक्षण को तीन अवस्थाओं में बाँटा। <b>पूर्व-क्रिया (Pre-active)</b> कक्षा में जाने से पहले का सब कुछ है: उद्देश्य तय करना, विषय-वस्तु चुनना, सहायक सामग्री तैयार करना, पाठ-योजना लिखना। <b>अंतःक्रिया (Interactive)</b> कक्षा में होने वाला काम है: समझाना, प्रश्न पूछना, उदाहरण देना, प्रशंसा करना, समूह को सँभालना। <b>उत्तर-क्रिया (Post-active)</b> बाद में आती है: परीक्षण, गृहकार्य जाँचना, क्या सफल रहा इस पर चिंतन और योजना बदलना। तरकीब: पूछिए \"क्या शिक्षक अभी छात्रों के साथ है?\" नहीं, और कक्षा से पहले — तो पूर्व-क्रिया; बाद में — तो उत्तर-क्रिया। बिंदीदार तीर बताता है कि उत्तर-क्रिया का चिंतन अगली योजना में जाता है।</p>"
    }
   },
   {
    "title": {
     "en": "Memory level — the ground floor",
     "hi": "स्मृति स्तर — भूतल"
    },
    "body": {
     "en": "<p>Now the three levels (Diagram 1). The lowest is the <b>memory level</b>, linked with <b>Herbart</b>. Here the aim is to store facts: names, dates, definitions. The teacher dominates, the learner is passive, and testing is by recall or recognition. It is often called \"thoughtless\" teaching because no insight is needed. Herbart's five formal steps are preparation, presentation, comparison/association, generalisation and application. Do not think memory level is useless — facts are the raw material for every higher level. It only becomes a problem when teaching stops here.</p>",
     "hi": "<p>अब तीन स्तर (चित्र 1)। सबसे नीचे <b>स्मृति स्तर (Memory level)</b> है, जो <b>हरबर्ट</b> से जुड़ा है। यहाँ लक्ष्य तथ्य याद करना है: नाम, तिथियाँ, परिभाषाएँ। शिक्षक हावी रहता है, शिक्षार्थी निष्क्रिय, और परीक्षण स्मरण या पहचान से होता है। इसे \"विचारहीन\" शिक्षण भी कहते हैं क्योंकि इसमें अंतर्दृष्टि की आवश्यकता नहीं होती। हरबर्ट के पाँच औपचारिक सोपान हैं: तैयारी, प्रस्तुतीकरण, तुलना/संबंध, सामान्यीकरण और प्रयोग। यह मत सोचिए कि स्मृति स्तर बेकार है — तथ्य ही हर ऊँचे स्तर का कच्चा माल हैं। समस्या तब है जब शिक्षण यहीं रुक जाए।</p>"
    }
   },
   {
    "title": {
     "en": "Understanding level — seeing the \"why\"",
     "hi": "बोध स्तर — \"क्यों\" को देखना"
    },
    "body": {
     "en": "<p>One step up is the <b>understanding level</b>, linked with <b>Morrison</b>. The learner now grasps meanings, relationships and principles, so it is described as \"memory plus insight\". The teacher is active and guides; the learner is semi-active. Morrison's steps are exploration, presentation, assimilation, organisation and recitation. Example from your own subject: \"List the rivers of India\" is memory; \"Why do Himalayan rivers flow all year while many Peninsular rivers dry up in summer?\" is understanding — the student must connect glaciers, rainfall and river regime.</p>",
     "hi": "<p>एक सीढ़ी ऊपर <b>बोध स्तर (Understanding level)</b> है, जो <b>मॉरिसन</b> से जुड़ा है। अब शिक्षार्थी अर्थ, संबंध और सिद्धांत समझता है, इसलिए इसे \"स्मृति + अंतर्दृष्टि\" कहा जाता है। शिक्षक सक्रिय होकर मार्गदर्शन करता है; शिक्षार्थी अर्ध-सक्रिय रहता है। मॉरिसन के सोपान हैं: अन्वेषण, प्रस्तुतीकरण, आत्मसातीकरण, संगठन और अभिव्यक्ति (recitation)। आपके अपने विषय से उदाहरण: \"भारत की नदियों के नाम लिखिए\" स्मृति है; \"हिमालयी नदियाँ वर्ष भर क्यों बहती हैं जबकि कई प्रायद्वीपीय नदियाँ गर्मी में सूख जाती हैं?\" बोध है — छात्र को हिमनद, वर्षा और नदी-प्रवाह को जोड़ना पड़ता है।</p>"
    }
   },
   {
    "title": {
     "en": "Reflective level — solving a real problem",
     "hi": "चिंतन स्तर — वास्तविक समस्या का हल"
    },
    "body": {
     "en": "<p>The top step is the <b>reflective level</b>, linked with <b>Hunt</b> (and Bigge). It is <b>problem-centred</b>: the teacher creates a problem situation and the learner thinks, collects evidence, forms and tests ideas. The learner is most active; the teacher is democratic. Because it uses facts (memory) and relations (understanding), the reflective level <b>includes both lower levels</b>. Example: \"Your town floods every monsoon — suggest a plan using drainage and land-use ideas.\" Evaluation is through essay and open-ended questions. If a question says \"highest level\", \"problem-centred\" or \"learner most active\", choose reflective.</p>",
     "hi": "<p>सबसे ऊपर <b>चिंतन स्तर (Reflective level)</b> है, जो <b>हंट</b> (और बिग्गी) से जुड़ा है। यह <b>समस्या-केंद्रित</b> है: शिक्षक एक समस्या-स्थिति बनाता है और शिक्षार्थी सोचता है, प्रमाण इकट्ठा करता है, विचार बनाता और परखता है। शिक्षार्थी सबसे अधिक सक्रिय होता है; शिक्षक लोकतांत्रिक। क्योंकि यह तथ्यों (स्मृति) और संबंधों (बोध) का उपयोग करता है, चिंतन स्तर <b>दोनों निचले स्तरों को शामिल करता है</b>। उदाहरण: \"आपका शहर हर मानसून में डूबता है — अपवाह और भूमि-उपयोग के आधार पर योजना सुझाइए।\" मूल्यांकन निबंधात्मक व मुक्त-उत्तर प्रश्नों से होता है। प्रश्न में \"सर्वोच्च स्तर\", \"समस्या-केंद्रित\" या \"शिक्षार्थी सर्वाधिक सक्रिय\" हो तो चिंतन स्तर चुनें।</p>"
    }
   },
   {
    "title": {
     "en": "Teaching as art and science",
     "hi": "कला और विज्ञान के रूप में शिक्षण"
    },
    "body": {
     "en": "<p>Teaching is called both an <b>art</b> and a <b>science</b>. It is a science because it has principles, can be planned, observed and measured (objectives, evaluation). It is an art because the same plan works differently with different classes — the teacher's creativity, voice and judgement matter. Good teaching is also <b>diagnostic and remedial</b>: the teacher notices where learners fail and helps them. These ideas connect directly with the next topics — learner characteristics (who you teach), methods (how you teach) and evaluation (how you know it worked).</p>",
     "hi": "<p>शिक्षण को <b>कला</b> और <b>विज्ञान</b> दोनों कहा जाता है। विज्ञान इसलिए क्योंकि इसके सिद्धांत हैं, इसकी योजना बन सकती है, इसे देखा और मापा जा सकता है (उद्देश्य, मूल्यांकन)। कला इसलिए क्योंकि एक ही योजना अलग-अलग कक्षाओं में अलग असर करती है — शिक्षक की रचनात्मकता, आवाज़ और विवेक मायने रखते हैं। अच्छा शिक्षण <b>निदानात्मक और उपचारात्मक</b> भी होता है: शिक्षक देखता है कि शिक्षार्थी कहाँ असफल हो रहे हैं और उनकी मदद करता है। ये विचार अगले विषयों से सीधे जुड़ते हैं — शिक्षार्थी की विशेषताएँ (किसे पढ़ाते हैं), विधियाँ (कैसे पढ़ाते हैं) और मूल्यांकन (कैसे जानें कि सफल रहा)।</p>"
    }
   },
   {
    "title": {
     "en": "Remember this in the exam",
     "hi": "परीक्षा में यह याद रखें"
    },
    "body": {
     "en": "<ul><li>Order of levels: <b>M → U → R</b> = Herbart → Morrison → Hunt. Reflective is highest and includes the others.</li><li>Phases: pre-active (plan) → interactive (class) → post-active (evaluate, reflect).</li><li>Objective of teaching = desirable behaviour change / facilitating learning.</li><li>Recognise the level by the question asked: \"what/list\" = memory, \"why/explain\" = understanding, \"solve/plan\" = reflective.</li></ul>",
     "hi": "<ul><li>स्तरों का क्रम: <b>स्मृति → बोध → चिंतन</b> = हरबर्ट → मॉरिसन → हंट। चिंतन सर्वोच्च है और बाकी दोनों को शामिल करता है।</li><li>अवस्थाएँ: पूर्व-क्रिया (योजना) → अंतःक्रिया (कक्षा) → उत्तर-क्रिया (मूल्यांकन, चिंतन)।</li><li>शिक्षण का उद्देश्य = वांछनीय व्यवहार परिवर्तन / अधिगम को सुगम बनाना।</li><li>पूछे गए प्रश्न से स्तर पहचानें: \"क्या/सूची\" = स्मृति, \"क्यों/समझाइए\" = बोध, \"हल/योजना\" = चिंतन।</li></ul>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Levels of teaching staircase",
     "hi": "शिक्षण के स्तरों की सीढ़ी"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 284\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Three levels of teaching (low → high)</text><text x=\"20\" y=\"50\" class=\"ts\" text-anchor=\"start\">Thinking and learner</text><text x=\"20\" y=\"63\" class=\"ts\" text-anchor=\"start\">activity increase</text><line x1=\"30\" y1=\"170\" x2=\"250\" y2=\"72\" class=\"hot\" marker-end=\"url(#arr)\"/><rect x=\"20\" y=\"180\" width=\"120\" height=\"76\" rx=\"6\" class=\"ln f3\"/><text x=\"80\" y=\"195\" class=\"tb\" text-anchor=\"middle\">Memory</text><text x=\"80\" y=\"209\" class=\"t\" text-anchor=\"middle\">Herbart</text><text x=\"80\" y=\"223\" class=\"ts\" text-anchor=\"middle\">rote facts</text><text x=\"80\" y=\"237\" class=\"ts\" text-anchor=\"middle\">teacher dominant</text><rect x=\"140\" y=\"130\" width=\"120\" height=\"126\" rx=\"6\" class=\"ln f2\"/><text x=\"200\" y=\"145\" class=\"tb\" text-anchor=\"middle\">Understanding</text><text x=\"200\" y=\"159\" class=\"t\" text-anchor=\"middle\">Morrison</text><text x=\"200\" y=\"173\" class=\"ts\" text-anchor=\"middle\">meaning, insight</text><text x=\"200\" y=\"187\" class=\"ts\" text-anchor=\"middle\">memory + insight</text><rect x=\"260\" y=\"80\" width=\"120\" height=\"176\" rx=\"6\" class=\"ln f1\"/><text x=\"320\" y=\"95\" class=\"tb\" text-anchor=\"middle\">Reflective</text><text x=\"320\" y=\"109\" class=\"t\" text-anchor=\"middle\">Hunt (Bigge)</text><text x=\"320\" y=\"123\" class=\"ts\" text-anchor=\"middle\">problem-centred</text><text x=\"320\" y=\"137\" class=\"ts\" text-anchor=\"middle\">learner most active</text><text x=\"200\" y=\"274\" class=\"ts\" text-anchor=\"middle\">Each higher level includes the lower ones</text></svg>",
    "caption": {
     "en": "Each step is a level: Memory (Herbart) at the bottom, Understanding (Morrison) in the middle, Reflective (Hunt) at the top. The red arrow shows thinking and learner activity rising.",
     "hi": "हर सीढ़ी एक स्तर है: नीचे स्मृति (हरबर्ट), बीच में बोध (मॉरिसन), ऊपर चिंतन (हंट)। लाल तीर दिखाता है कि ऊपर जाने पर चिंतन और शिक्षार्थी की सक्रियता बढ़ती है। Memory = स्मृति, Understanding = बोध, Reflective = चिंतन।"
    }
   },
   {
    "title": {
     "en": "Three phases of teaching",
     "hi": "शिक्षण की तीन अवस्थाएँ"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Phases of teaching (Jackson)</text><rect x=\"12\" y=\"42\" width=\"116\" height=\"46\" rx=\"6\" class=\"ln F1\"/><text x=\"70\" y=\"62\" class=\"tw\" text-anchor=\"middle\">Pre-active</text><text x=\"70\" y=\"76\" class=\"tw\" text-anchor=\"middle\">(planning)</text><rect x=\"142\" y=\"42\" width=\"116\" height=\"46\" rx=\"6\" class=\"ln F2\"/><text x=\"200\" y=\"62\" class=\"tw\" text-anchor=\"middle\">Interactive</text><text x=\"200\" y=\"76\" class=\"tw\" text-anchor=\"middle\">(in the class)</text><rect x=\"272\" y=\"42\" width=\"116\" height=\"46\" rx=\"6\" class=\"ln F3\"/><text x=\"330\" y=\"62\" class=\"tw\" text-anchor=\"middle\">Post-active</text><text x=\"330\" y=\"76\" class=\"tw\" text-anchor=\"middle\">(after class)</text><line x1=\"128\" y1=\"65\" x2=\"141\" y2=\"65\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"258\" y1=\"65\" x2=\"271\" y2=\"65\" class=\"ln\" marker-end=\"url(#arr)\"/><text x=\"70\" y=\"109\" class=\"ts\" text-anchor=\"middle\">set objectives</text><text x=\"70\" y=\"124\" class=\"ts\" text-anchor=\"middle\">select content, aids</text><text x=\"70\" y=\"139\" class=\"ts\" text-anchor=\"middle\">write lesson plan</text><text x=\"200\" y=\"109\" class=\"ts\" text-anchor=\"middle\">present, explain</text><text x=\"200\" y=\"124\" class=\"ts\" text-anchor=\"middle\">ask questions</text><text x=\"200\" y=\"139\" class=\"ts\" text-anchor=\"middle\">reinforce, manage</text><text x=\"330\" y=\"109\" class=\"ts\" text-anchor=\"middle\">evaluate learning</text><text x=\"330\" y=\"124\" class=\"ts\" text-anchor=\"middle\">reflect on teaching</text><text x=\"330\" y=\"139\" class=\"ts\" text-anchor=\"middle\">revise the plan</text><path d=\"M330 160 C 330 198 70 198 70 164\" class=\"dash\" marker-end=\"url(#arr)\"/><text x=\"200\" y=\"214\" class=\"ts\" text-anchor=\"middle\">feedback goes into the next lesson plan</text></svg>",
    "caption": {
     "en": "Pre-active (planning) → Interactive (in class) → Post-active (evaluation and reflection). The dashed arrow: reflection improves the next plan.",
     "hi": "Pre-active = पूर्व-क्रिया (योजना), Interactive = अंतःक्रिया (कक्षा में), Post-active = उत्तर-क्रिया (मूल्यांकन व चिंतन)। बिंदीदार तीर: चिंतन से अगली योजना सुधरती है।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Thinking the memory level is linked with Morrison. Correct: Herbart = memory, Morrison = understanding, Hunt = reflective.",
    "hi": "स्मृति स्तर को मॉरिसन से जोड़ना। सही: हरबर्ट = स्मृति, मॉरिसन = बोध, हंट = चिंतन।"
   },
   {
    "en": "Putting \"preparing a test\" in post-active. Preparing (before class) is pre-active; conducting and analysing the test after teaching is post-active.",
    "hi": "\"टेस्ट तैयार करना\" को उत्तर-क्रिया मानना। कक्षा से पहले की तैयारी पूर्व-क्रिया है; पढ़ाने के बाद टेस्ट लेना और विश्लेषण उत्तर-क्रिया है।"
   },
   {
    "en": "Believing the levels are separate. Each higher level contains the lower ones; reflective uses both memory and understanding.",
    "hi": "स्तरों को अलग-अलग मानना। हर ऊँचा स्तर निचले स्तरों को शामिल करता है; चिंतन स्तर स्मृति और बोध दोनों का उपयोग करता है।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Which level of teaching is problem-centred?",
     "hi": "कौन-सा शिक्षण स्तर समस्या-केंद्रित है?"
    },
    "a": {
     "en": "Reflective level (Hunt).",
     "hi": "चिंतन स्तर (हंट)।"
    }
   },
   {
    "q": {
     "en": "A teacher asks questions and praises answers during the lesson. Which phase?",
     "hi": "शिक्षक पाठ के दौरान प्रश्न पूछता और उत्तरों की प्रशंसा करता है। कौन-सी अवस्था?"
    },
    "a": {
     "en": "Interactive phase.",
     "hi": "अंतःक्रिया अवस्था।"
    }
   },
   {
    "q": {
     "en": "Who is associated with the understanding level?",
     "hi": "बोध स्तर किससे जुड़ा है?"
    },
    "a": {
     "en": "Morrison (\"memory + insight\").",
     "hi": "मॉरिसन (\"स्मृति + अंतर्दृष्टि\")।"
    }
   },
   {
    "q": {
     "en": "What is the main objective of teaching?",
     "hi": "शिक्षण का मुख्य उद्देश्य क्या है?"
    },
    "a": {
     "en": "To bring desirable change in learner behaviour / facilitate learning.",
     "hi": "शिक्षार्थी के व्यवहार में वांछनीय परिवर्तन लाना / अधिगम को सुगम बनाना।"
    }
   }
  ]
 },
 "p1-t2": {
  "level": 2,
  "minutes": 25,
  "before": {
   "en": "Recall the difference between how a Class IX student and a working adult in an evening MSc class learn — keep both in mind.",
   "hi": "याद कीजिए कि कक्षा नौ का छात्र और शाम की MSc कक्षा में आने वाला कामकाजी वयस्क कैसे अलग ढंग से सीखते हैं — दोनों को ध्यान में रखिए।"
  },
  "goals": [
   {
    "en": "Describe the main characteristics of adolescent and adult learners.",
    "hi": "किशोर और वयस्क शिक्षार्थियों की मुख्य विशेषताएँ बता सकेंगे।"
   },
   {
    "en": "Compare pedagogy and andragogy point by point.",
    "hi": "शिक्षाशास्त्र (pedagogy) और प्रौढ़ शिक्षाशास्त्र (andragogy) की बिंदुवार तुलना कर सकेंगे।"
   },
   {
    "en": "Classify any factor affecting teaching as teacher, learner, support, facility, environment or institutional.",
    "hi": "शिक्षण को प्रभावित करने वाले किसी भी कारक को शिक्षक, शिक्षार्थी, सहायक सामग्री, सुविधा, वातावरण या संस्थागत वर्ग में रख सकेंगे।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "One class, many learners",
     "hi": "एक कक्षा, अनेक शिक्षार्थी"
    },
    "body": {
     "en": "<p>Picture forty students in one room. One learns best from a map, another from listening, a third only when she can touch and do. Some are quick, some slow; some come from homes full of books, some are first-generation learners. These are <b>individual differences</b> — in intelligence, aptitude, pace, background and learning style. A common style model is <b>VAK</b>: Visual, Auditory, Kinaesthetic. The lesson for a teacher is simple: one method cannot fit all, so a good teacher accepts differences and <b>varies methods</b>. NTA likes options such as \"treat all students exactly the same\" — that is the wrong one.</p>",
     "hi": "<p>एक कमरे में चालीस छात्रों की कल्पना कीजिए। एक नक्शे से सबसे अच्छा सीखता है, दूसरा सुनकर, तीसरी तभी जब वह छूकर करके देखे। कोई तेज़ है, कोई धीमा; किसी के घर में किताबें भरी हैं, कोई पहली पीढ़ी का शिक्षार्थी है। ये <b>वैयक्तिक भिन्नताएँ (individual differences)</b> हैं — बुद्धि, अभिक्षमता, गति, पृष्ठभूमि और अधिगम-शैली में। एक प्रचलित शैली-मॉडल <b>VAK</b> है: दृश्य (Visual), श्रव्य (Auditory), गतिक (Kinaesthetic)। शिक्षक के लिए सीख सरल है: एक विधि सब पर लागू नहीं होती, इसलिए अच्छा शिक्षक भिन्नताएँ स्वीकार करता है और <b>विधियाँ बदलता है</b>। NTA \"सभी छात्रों के साथ बिल्कुल एक जैसा व्यवहार करें\" जैसा विकल्प देता है — वही गलत है।</p>"
    }
   },
   {
    "title": {
     "en": "The adolescent learner",
     "hi": "किशोर शिक्षार्थी"
    },
    "body": {
     "en": "<p>Adolescence (roughly 12–19 years) is a time of fast body change and strong emotions. Erikson called its central task <b>identity vs role confusion</b> — the young person asks \"who am I?\". Peer group becomes very important, and so does the wish for independence. Thinking also changes: Piaget's <b>formal operational stage</b> begins around 11–12 years, so abstract and hypothetical reasoning (\"what if…\") becomes possible. For the teacher this means: give responsibility, use group projects and discussion, respect their opinions, and channel idealism into meaningful tasks rather than lecturing them about discipline.</p>",
     "hi": "<p>किशोरावस्था (लगभग 12–19 वर्ष) तेज़ शारीरिक परिवर्तन और प्रबल भावनाओं का समय है। एरिक्सन ने इसका मुख्य कार्य <b>पहचान बनाम भूमिका-भ्रम (identity vs role confusion)</b> बताया — युवा पूछता है \"मैं कौन हूँ?\"। साथी-समूह बहुत महत्वपूर्ण हो जाता है, और स्वतंत्रता की इच्छा भी। सोच भी बदलती है: पियाजे की <b>औपचारिक संक्रियात्मक अवस्था (formal operational stage)</b> लगभग 11–12 वर्ष से शुरू होती है, इसलिए अमूर्त और काल्पनिक तर्क (\"अगर ऐसा हो तो…\") संभव हो जाता है। शिक्षक के लिए अर्थ: ज़िम्मेदारी दें, समूह-परियोजना और चर्चा अपनाएँ, उनकी राय का सम्मान करें, और उनके आदर्शवाद को सार्थक कार्यों में लगाएँ, अनुशासन पर भाषण देने के बजाय।</p>"
    }
   },
   {
    "title": {
     "en": "The adult learner and andragogy",
     "hi": "वयस्क शिक्षार्थी और प्रौढ़ शिक्षाशास्त्र"
    },
    "body": {
     "en": "<b>Malcolm Knowles</b> popularised <b>andragogy</b> — the art and science of helping adults learn. His adults are <b>self-directed</b>, bring a rich store of <b>experience</b>, are <b>problem-centred</b> (they want to solve a life or job problem, not cover a subject), are mostly <b>internally motivated</b>, and <b>need to know why</b> they should learn something. Memory aid: SEPIN. So for working teachers in an evening class, use case studies from their own schools, discussion and real problems — not a long lecture of definitions. Compare the two columns in Diagram 1.",
     "hi": "<b>मैल्कम नोल्स</b> ने <b>प्रौढ़ शिक्षाशास्त्र (andragogy)</b> को लोकप्रिय बनाया — वयस्कों को सीखने में मदद करने की कला और विज्ञान। उनके अनुसार वयस्क <b>स्व-निर्देशित</b> होते हैं, <b>अनुभव</b> का समृद्ध भंडार लाते हैं, <b>समस्या-केंद्रित</b> होते हैं (वे जीवन या नौकरी की समस्या हल करना चाहते हैं, विषय पूरा करना नहीं), अधिकतर <b>आंतरिक रूप से प्रेरित</b> होते हैं और उन्हें <b>जानना होता है कि क्यों</b> सीखें। स्मृति-सूत्र: SEPIN। इसलिए शाम की कक्षा के कामकाजी शिक्षकों के लिए उनके अपने स्कूलों के केस-स्टडी, चर्चा और वास्तविक समस्याएँ अपनाएँ — परिभाषाओं का लंबा व्याख्यान नहीं। चित्र 1 के दोनों स्तंभों की तुलना कीजिए।"
    }
   },
   {
    "title": {
     "en": "Pedagogy, andragogy, heutagogy",
     "hi": "पेडागॉजी, एंड्रागॉजी, ह्यूटागॉजी"
    },
    "body": {
     "en": "<p>Three words, three degrees of learner control. <b>Pedagogy</b> (teaching children): the teacher decides what, when and how; the learner is dependent and motivated by marks and praise. <b>Andragogy</b> (adults): the learner shares decisions and uses experience. <b>Heutagogy</b>: <b>self-determined</b> learning, where the learner decides even what to learn and how to judge it — the most learner-controlled. Think of a ladder of independence: pedagogy → andragogy → heutagogy. In the exam, \"self-directed\" points to andragogy, \"self-determined\" to heutagogy, \"dependent learner\" to pedagogy.</p>",
     "hi": "<p>तीन शब्द, शिक्षार्थी के नियंत्रण की तीन मात्राएँ। <b>पेडागॉजी (Pedagogy)</b> (बच्चों का शिक्षण): क्या, कब, कैसे — शिक्षक तय करता है; शिक्षार्थी आश्रित है और अंक व प्रशंसा से प्रेरित होता है। <b>एंड्रागॉजी (Andragogy)</b> (वयस्क): शिक्षार्थी निर्णय में भागीदार होता है और अनुभव का उपयोग करता है। <b>ह्यूटागॉजी (Heutagogy)</b>: <b>स्व-निर्धारित</b> अधिगम, जहाँ शिक्षार्थी यह भी तय करता है कि क्या सीखे और कैसे परखे — सबसे अधिक शिक्षार्थी-नियंत्रित। इसे स्वतंत्रता की सीढ़ी समझिए: पेडागॉजी → एंड्रागॉजी → ह्यूटागॉजी। परीक्षा में \"स्व-निर्देशित\" = एंड्रागॉजी, \"स्व-निर्धारित\" = ह्यूटागॉजी, \"आश्रित शिक्षार्थी\" = पेडागॉजी।</p>"
    }
   },
   {
    "title": {
     "en": "Six groups of factors",
     "hi": "कारकों के छह समूह"
    },
    "body": {
     "en": "<p>Look at Diagram 2. Whether teaching succeeds depends on six groups of factors. <b>Teacher</b>: subject mastery, communication, personality, attitude. <b>Learner</b>: motivation, readiness, prior knowledge, health, home background. <b>Support material</b>: textbooks, ICT, labs, teaching aids. <b>Instructional facilities</b>: class size, seating, light, ventilation. <b>Learning environment</b>: classroom climate, discipline, peer group. <b>Institution</b>: management, policies, curriculum, timetable. The teacher factor is generally treated as the most important, because a good teacher can partly make up for weak facilities, but excellent facilities cannot replace a poor teacher.</p>",
     "hi": "<p>चित्र 2 देखिए। शिक्षण सफल होगा या नहीं, यह कारकों के छह समूहों पर निर्भर है। <b>शिक्षक</b>: विषय-ज्ञान, संप्रेषण, व्यक्तित्व, दृष्टिकोण। <b>शिक्षार्थी</b>: प्रेरणा, तत्परता, पूर्व-ज्ञान, स्वास्थ्य, पारिवारिक पृष्ठभूमि। <b>सहायक सामग्री</b>: पाठ्यपुस्तकें, ICT, प्रयोगशाला, शिक्षण सहायक। <b>अनुदेशात्मक सुविधाएँ</b>: कक्षा का आकार, बैठने की व्यवस्था, रोशनी, हवा। <b>अधिगम वातावरण</b>: कक्षा का माहौल, अनुशासन, साथी-समूह। <b>संस्था</b>: प्रबंधन, नीतियाँ, पाठ्यक्रम, समय-सारणी। शिक्षक कारक को सामान्यतः सबसे महत्वपूर्ण माना जाता है, क्योंकि अच्छा शिक्षक कमज़ोर सुविधाओं की कुछ भरपाई कर सकता है, पर उत्तम सुविधाएँ खराब शिक्षक की जगह नहीं ले सकतीं।</p>"
    }
   },
   {
    "title": {
     "en": "Practise classifying",
     "hi": "वर्गीकरण का अभ्यास"
    },
    "body": {
     "en": "<p>NTA often asks \"which is NOT a learner-related factor?\". Practise: <ul><li>Motivation, readiness, intelligence, health → <b>learner</b>.</li><li>Teacher's voice, mastery, enthusiasm → <b>teacher</b>.</li><li>Seating, lighting, crowded room → <b>instructional facility</b>.</li><li>Rigid timetable, exam policy → <b>institution</b>.</li><li>Friendly, democratic atmosphere → <b>learning environment</b>.</li></ul>So if the options are motivation, readiness, prior knowledge and \"classroom seating\", the odd one is seating. Ask: does this factor live inside the learner or outside?</p>",
     "hi": "<p>NTA अक्सर पूछता है \"कौन-सा शिक्षार्थी-संबंधी कारक नहीं है?\"। अभ्यास करें: <ul><li>प्रेरणा, तत्परता, बुद्धि, स्वास्थ्य → <b>शिक्षार्थी</b>।</li><li>शिक्षक की आवाज़, विषय-ज्ञान, उत्साह → <b>शिक्षक</b>।</li><li>बैठने की व्यवस्था, रोशनी, भीड़भाड़ वाला कमरा → <b>अनुदेशात्मक सुविधा</b>।</li><li>कठोर समय-सारणी, परीक्षा-नीति → <b>संस्था</b>।</li><li>मैत्रीपूर्ण, लोकतांत्रिक माहौल → <b>अधिगम वातावरण</b>।</li></ul>यदि विकल्प हों प्रेरणा, तत्परता, पूर्व-ज्ञान और \"कक्षा में बैठने की व्यवस्था\", तो अलग वाला बैठने की व्यवस्था है। पूछिए: यह कारक शिक्षार्थी के भीतर है या बाहर?</p>"
    }
   },
   {
    "title": {
     "en": "Remember this in the exam",
     "hi": "परीक्षा में यह याद रखें"
    },
    "body": {
     "en": "<ul><li>Andragogy = Malcolm Knowles; adults are self-directed, experienced, problem-centred, internally motivated, need to know why.</li><li>Adolescence: identity vs role confusion (Erikson); formal operations begin ~11–12 (Piaget); peer influence.</li><li>Heutagogy = self-determined learning.</li><li>Individual differences → varied methods; VAK learning styles.</li><li>Teacher factor is usually the most important factor affecting teaching.</li></ul>",
     "hi": "<ul><li>एंड्रागॉजी = मैल्कम नोल्स; वयस्क स्व-निर्देशित, अनुभवी, समस्या-केंद्रित, आंतरिक रूप से प्रेरित होते हैं और \"क्यों\" जानना चाहते हैं।</li><li>किशोरावस्था: पहचान बनाम भूमिका-भ्रम (एरिक्सन); औपचारिक संक्रियाएँ ~11–12 वर्ष से (पियाजे); साथियों का प्रभाव।</li><li>ह्यूटागॉजी = स्व-निर्धारित अधिगम।</li><li>वैयक्तिक भिन्नताएँ → विविध विधियाँ; VAK अधिगम-शैलियाँ।</li><li>शिक्षक कारक सामान्यतः शिक्षण को प्रभावित करने वाला सबसे महत्वपूर्ण कारक है।</li></ul>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Pedagogy vs Andragogy",
     "hi": "पेडागॉजी बनाम एंड्रागॉजी"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 262\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Pedagogy vs Andragogy</text><rect x=\"108\" y=\"36\" width=\"136\" height=\"30\" rx=\"6\" class=\"ln F1\"/><text x=\"176\" y=\"55\" class=\"tw\" text-anchor=\"middle\">Pedagogy (child)</text><rect x=\"252\" y=\"36\" width=\"136\" height=\"30\" rx=\"6\" class=\"ln F2\"/><text x=\"320\" y=\"55\" class=\"tw\" text-anchor=\"middle\">Andragogy (adult)</text><text x=\"14\" y=\"93\" class=\"tb\" text-anchor=\"start\">Learner</text><rect x=\"108\" y=\"76\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f1\"/><text x=\"176\" y=\"93\" class=\"t\" text-anchor=\"middle\">Dependent</text><rect x=\"252\" y=\"76\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f2\"/><text x=\"320\" y=\"93\" class=\"t\" text-anchor=\"middle\">Self-directed</text><text x=\"14\" y=\"125\" class=\"tb\" text-anchor=\"start\">Experience</text><rect x=\"108\" y=\"108\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f1\"/><text x=\"176\" y=\"125\" class=\"t\" text-anchor=\"middle\">Little</text><rect x=\"252\" y=\"108\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f2\"/><text x=\"320\" y=\"125\" class=\"t\" text-anchor=\"middle\">Rich resource</text><text x=\"14\" y=\"157\" class=\"tb\" text-anchor=\"start\">Orientation</text><rect x=\"108\" y=\"140\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f1\"/><text x=\"176\" y=\"157\" class=\"t\" text-anchor=\"middle\">Subject-centred</text><rect x=\"252\" y=\"140\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f2\"/><text x=\"320\" y=\"157\" class=\"t\" text-anchor=\"middle\">Problem-centred</text><text x=\"14\" y=\"189\" class=\"tb\" text-anchor=\"start\">Motivation</text><rect x=\"108\" y=\"172\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f1\"/><text x=\"176\" y=\"189\" class=\"t\" text-anchor=\"middle\">External (marks)</text><rect x=\"252\" y=\"172\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f2\"/><text x=\"320\" y=\"189\" class=\"t\" text-anchor=\"middle\">Internal</text><text x=\"14\" y=\"221\" class=\"tb\" text-anchor=\"start\">Readiness</text><rect x=\"108\" y=\"204\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f1\"/><text x=\"176\" y=\"221\" class=\"t\" text-anchor=\"middle\">Set by syllabus</text><rect x=\"252\" y=\"204\" width=\"136\" height=\"26\" rx=\"6\" class=\"ln f2\"/><text x=\"320\" y=\"221\" class=\"t\" text-anchor=\"middle\">When need arises</text><text x=\"200\" y=\"250\" class=\"ts\" text-anchor=\"middle\">Andragogy popularised by Malcolm Knowles</text></svg>",
    "caption": {
     "en": "Row by row comparison of how children (pedagogy) and adults (andragogy) learn, as described by Malcolm Knowles.",
     "hi": "बच्चों (Pedagogy) और वयस्कों (Andragogy) के सीखने की पंक्तिवार तुलना। Learner = शिक्षार्थी, Experience = अनुभव, Orientation = झुकाव, Motivation = प्रेरणा, Readiness = तत्परता।"
    }
   },
   {
    "title": {
     "en": "Factors affecting teaching",
     "hi": "शिक्षण को प्रभावित करने वाले कारक"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 282\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"20\" class=\"tt\" text-anchor=\"middle\">Factors affecting teaching</text><line x1=\"140\" y1=\"60\" x2=\"170\" y2=\"120\" class=\"ln2\"/><line x1=\"260\" y1=\"60\" x2=\"230\" y2=\"120\" class=\"ln2\"/><line x1=\"140\" y1=\"142\" x2=\"150\" y2=\"142\" class=\"ln2\"/><line x1=\"260\" y1=\"142\" x2=\"250\" y2=\"142\" class=\"ln2\"/><line x1=\"140\" y1=\"224\" x2=\"170\" y2=\"166\" class=\"ln2\"/><line x1=\"260\" y1=\"224\" x2=\"230\" y2=\"166\" class=\"ln2\"/><rect x=\"12\" y=\"34\" width=\"128\" height=\"52\" rx=\"6\" class=\"ln F4\"/><text x=\"76\" y=\"51\" class=\"tw\" text-anchor=\"middle\">Teacher</text><text x=\"76\" y=\"64\" class=\"tw\" text-anchor=\"middle\">subject mastery,</text><text x=\"76\" y=\"77\" class=\"tw\" text-anchor=\"middle\">communication</text><rect x=\"260\" y=\"34\" width=\"128\" height=\"52\" rx=\"6\" class=\"ln f2\"/><text x=\"324\" y=\"51\" class=\"tb\" text-anchor=\"middle\">Learner</text><text x=\"324\" y=\"64\" class=\"ts\" text-anchor=\"middle\">motivation,</text><text x=\"324\" y=\"77\" class=\"ts\" text-anchor=\"middle\">readiness, ability</text><rect x=\"12\" y=\"116\" width=\"128\" height=\"52\" rx=\"6\" class=\"ln f3\"/><text x=\"76\" y=\"133\" class=\"tb\" text-anchor=\"middle\">Support material</text><text x=\"76\" y=\"146\" class=\"ts\" text-anchor=\"middle\">books, ICT,</text><text x=\"76\" y=\"159\" class=\"ts\" text-anchor=\"middle\">teaching aids</text><rect x=\"260\" y=\"116\" width=\"128\" height=\"52\" rx=\"6\" class=\"ln f1\"/><text x=\"324\" y=\"133\" class=\"tb\" text-anchor=\"middle\">Instructional</text><text x=\"324\" y=\"146\" class=\"tb\" text-anchor=\"middle\">facilities</text><text x=\"324\" y=\"159\" class=\"ts\" text-anchor=\"middle\">seating, light, size</text><rect x=\"12\" y=\"198\" width=\"128\" height=\"52\" rx=\"6\" class=\"ln f5\"/><text x=\"76\" y=\"215\" class=\"tb\" text-anchor=\"middle\">Learning</text><text x=\"76\" y=\"228\" class=\"tb\" text-anchor=\"middle\">environment</text><text x=\"76\" y=\"241\" class=\"ts\" text-anchor=\"middle\">climate, peer group</text><rect x=\"260\" y=\"198\" width=\"128\" height=\"52\" rx=\"6\" class=\"ln f6\"/><text x=\"324\" y=\"215\" class=\"tb\" text-anchor=\"middle\">Institution</text><text x=\"324\" y=\"228\" class=\"ts\" text-anchor=\"middle\">policy, curriculum,</text><text x=\"324\" y=\"241\" class=\"ts\" text-anchor=\"middle\">timetable</text><circle cx=\"200\" cy=\"142\" r=\"50\" class=\"ln f7\"/><text x=\"200\" y=\"139\" class=\"tb\" text-anchor=\"middle\">Effective</text><text x=\"200\" y=\"153\" class=\"tb\" text-anchor=\"middle\">teaching</text><text x=\"200\" y=\"272\" class=\"ts\" text-anchor=\"middle\">Teacher factor: generally the most important</text></svg>",
    "caption": {
     "en": "Six groups of factors surround effective teaching; the teacher (red) is generally the most important.",
     "hi": "प्रभावी शिक्षण के चारों ओर कारकों के छह समूह: Teacher = शिक्षक (लाल, सबसे महत्वपूर्ण), Learner = शिक्षार्थी, Support material = सहायक सामग्री, Instructional facilities = अनुदेशात्मक सुविधाएँ, Learning environment = अधिगम वातावरण, Institution = संस्था।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Calling andragogy \"teaching children\". Pedagogy = children; andragogy = adults; heutagogy = self-determined learning.",
    "hi": "एंड्रागॉजी को \"बच्चों का शिक्षण\" कहना। पेडागॉजी = बच्चे; एंड्रागॉजी = वयस्क; ह्यूटागॉजी = स्व-निर्धारित अधिगम।"
   },
   {
    "en": "Saying adults depend fully on the teacher or are mainly motivated by marks. Adults are self-directed and internally motivated.",
    "hi": "कहना कि वयस्क पूरी तरह शिक्षक पर निर्भर हैं या मुख्यतः अंकों से प्रेरित होते हैं। वयस्क स्व-निर्देशित और आंतरिक रूप से प्रेरित होते हैं।"
   },
   {
    "en": "Treating seating or lighting as a learner factor. They are instructional-facility factors.",
    "hi": "बैठने की व्यवस्था या रोशनी को शिक्षार्थी कारक मानना। ये अनुदेशात्मक सुविधा के कारक हैं।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Who popularised andragogy?",
     "hi": "एंड्रागॉजी को किसने लोकप्रिय बनाया?"
    },
    "a": {
     "en": "Malcolm Knowles.",
     "hi": "मैल्कम नोल्स।"
    }
   },
   {
    "q": {
     "en": "Erikson's crisis of adolescence?",
     "hi": "एरिक्सन के अनुसार किशोरावस्था का संकट?"
    },
    "a": {
     "en": "Identity vs role confusion.",
     "hi": "पहचान बनाम भूमिका-भ्रम।"
    }
   },
   {
    "q": {
     "en": "Is \"readiness\" a teacher factor or learner factor?",
     "hi": "\"तत्परता\" शिक्षक कारक है या शिक्षार्थी कारक?"
    },
    "a": {
     "en": "Learner factor.",
     "hi": "शिक्षार्थी कारक।"
    }
   },
   {
    "q": {
     "en": "What does VAK stand for?",
     "hi": "VAK का पूरा रूप?"
    },
    "a": {
     "en": "Visual, Auditory, Kinaesthetic.",
     "hi": "दृश्य, श्रव्य, गतिक (Visual, Auditory, Kinaesthetic)।"
    }
   }
  ]
 },
 "p1-t3": {
  "level": 2,
  "minutes": 30,
  "before": {
   "en": "Recall the phrase \"teacher-centred vs learner-centred\" — ask who is doing most of the thinking in the room.",
   "hi": "\"शिक्षक-केंद्रित बनाम शिक्षार्थी-केंद्रित\" याद कीजिए — पूछिए कि कक्षा में अधिकांश सोचने का काम कौन कर रहा है।"
  },
  "goals": [
   {
    "en": "Sort teaching methods into teacher-centred and learner-centred, with their proponents.",
    "hi": "शिक्षण विधियों को शिक्षक-केंद्रित और शिक्षार्थी-केंद्रित में उनके प्रवर्तकों सहित बाँट सकेंगे।"
   },
   {
    "en": "Explain offline, online (synchronous/asynchronous), blended and flipped learning.",
    "hi": "ऑफलाइन, ऑनलाइन (समकालिक/असमकालिक), मिश्रित और फ्लिप्ड अधिगम समझा सकेंगे।"
   },
   {
    "en": "Match Indian e-learning platforms — SWAYAM, SWAYAM PRABHA, NPTEL, Shodhganga, e-PG Pathshala — with their roles.",
    "hi": "भारतीय ई-लर्निंग मंचों — स्वयं, स्वयं प्रभा, NPTEL, शोधगंगा, ई-पीजी पाठशाला — को उनकी भूमिका से मिला सकेंगे।"
   },
   {
    "en": "Use Edgar Dale's Cone to say which experience is most concrete.",
    "hi": "एडगर डेल के शंकु से बता सकेंगे कि कौन-सा अनुभव सबसे मूर्त है।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Who is doing the work?",
     "hi": "काम कौन कर रहा है?"
    },
    "body": {
     "en": "<p>Walk into two geography classes. In the first, the teacher explains soil erosion with slides; students listen and copy. In the second, students go to a gullied slope, measure rills and present a report. Both are teaching, but the centre of activity is different. In <b>teacher-centred</b> methods the teacher is the main source and the learner a receiver: lecture, demonstration, storytelling, team teaching. In <b>learner-centred</b> methods the learner explores, discusses and creates: project, problem-solving, discussion, brainstorming, heuristic, role play, case study, field trip. Diagram 1 lays them out.</p>",
     "hi": "<p>दो भूगोल कक्षाओं में चलिए। पहली में शिक्षक स्लाइड से मृदा अपरदन समझाता है; छात्र सुनते और लिखते हैं। दूसरी में छात्र नालीदार ढलान पर जाते हैं, रिल नापते हैं और रिपोर्ट प्रस्तुत करते हैं। दोनों शिक्षण हैं, पर गतिविधि का केंद्र अलग है। <b>शिक्षक-केंद्रित</b> विधियों में शिक्षक मुख्य स्रोत है और शिक्षार्थी ग्रहणकर्ता: व्याख्यान, प्रदर्शन, कहानी-कथन, दल-शिक्षण। <b>शिक्षार्थी-केंद्रित</b> विधियों में शिक्षार्थी खोजता, चर्चा करता और रचता है: परियोजना, समस्या-समाधान, चर्चा, विचार-मंथन, ह्यूरिस्टिक, भूमिका-निर्वाह, केस-स्टडी, क्षेत्र-भ्रमण। चित्र 1 इन्हें दिखाता है।</p>"
    }
   },
   {
    "title": {
     "en": "The lecture: strengths and limits",
     "hi": "व्याख्यान: शक्तियाँ और सीमाएँ"
    },
    "body": {
     "en": "<p>The <b>lecture</b> is the most common teacher-centred method. It is economical, covers a lot of content quickly and suits <b>large classes</b>. Its weakness is low learner activity and little feedback — attention drops after a while. A <b>demonstration</b> adds seeing: the teacher shows how a rain gauge works while students observe. To improve a lecture, a teacher can mix in questions, visuals and short discussions — this moves it towards the learner-centred side. In MCQs, \"best for a large class with limited time\" usually points to lecture; \"maximum learner participation\" points to project, discussion or problem-solving.</p>",
     "hi": "<b>व्याख्यान</b> सबसे सामान्य शिक्षक-केंद्रित विधि है। यह किफ़ायती है, बहुत सामग्री जल्दी पूरी करती है और <b>बड़ी कक्षाओं</b> के लिए उपयुक्त है। इसकी कमज़ोरी है शिक्षार्थी की कम सक्रियता और कम प्रतिपुष्टि — कुछ समय बाद ध्यान घटता है। <b>प्रदर्शन (demonstration)</b> इसमें देखना जोड़ता है: शिक्षक दिखाता है कि वर्षामापी कैसे काम करता है और छात्र देखते हैं। व्याख्यान सुधारने के लिए शिक्षक प्रश्न, दृश्य सामग्री और छोटी चर्चाएँ मिला सकता है — इससे वह शिक्षार्थी-केंद्रित दिशा में बढ़ता है। MCQ में \"सीमित समय में बड़ी कक्षा के लिए सर्वोत्तम\" प्रायः व्याख्यान; \"शिक्षार्थी की अधिकतम भागीदारी\" परियोजना, चर्चा या समस्या-समाधान।"
    }
   },
   {
    "title": {
     "en": "Learner-centred methods and their names",
     "hi": "शिक्षार्थी-केंद्रित विधियाँ और उनके नाम"
    },
    "body": {
     "en": "<p>NTA loves matching a method with a person. <ul><li><b>Project method</b> — W.H. Kilpatrick, built on John Dewey's pragmatism (\"learning by doing\").</li><li><b>Heuristic / discovery</b> — H.E. Armstrong: the learner finds out for himself.</li><li><b>Programmed instruction</b> — B.F. Skinner: small steps, immediate feedback, self-paced.</li><li><b>Brainstorming</b> — Alex Osborn: many ideas, no criticism at first.</li><li><b>Dalton Plan</b> — Helen Parkhurst: individual assignments.</li></ul>Notice the pattern: all of these put the learner in action, which is why they sit on the right side of Diagram 1.</p>",
     "hi": "<p>NTA विधि को व्यक्ति से मिलाना पसंद करता है। <ul><li><b>परियोजना विधि</b> — डब्ल्यू.एच. किलपैट्रिक, जॉन ड्यूई के प्रयोजनवाद (\"करके सीखना\") पर आधारित।</li><li><b>ह्यूरिस्टिक / खोज विधि</b> — एच.ई. आर्मस्ट्रांग: शिक्षार्थी स्वयं खोजता है।</li><li><b>अभिक्रमित अनुदेशन (programmed instruction)</b> — बी.एफ. स्किनर: छोटे सोपान, तत्काल प्रतिपुष्टि, अपनी गति से।</li><li><b>विचार-मंथन (brainstorming)</b> — एलेक्स ऑसबॉर्न: पहले बिना आलोचना के अनेक विचार।</li><li><b>डाल्टन योजना</b> — हेलेन पार्कहर्स्ट: व्यक्तिगत कार्य।</li></ul>पैटर्न देखिए: ये सभी शिक्षार्थी को सक्रिय करती हैं, इसलिए चित्र 1 के दाईं ओर हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Offline, online, blended, flipped",
     "hi": "ऑफलाइन, ऑनलाइन, मिश्रित, फ्लिप्ड"
    },
    "body": {
     "en": "<b>Offline</b> teaching is face-to-face. <b>Online</b> teaching uses the internet and is of two kinds: <b>synchronous</b> (live, at the same time — a Zoom class) and <b>asynchronous</b> (recorded, learn any time — a video lecture or forum). <b>Blended learning</b> mixes offline and online. The <b>flipped classroom</b> reverses the usual order: students watch the content at home first, and class time is used for discussion, problem-solving and activities. So if a question says \"students watch lecture videos before class and solve problems in class\", the answer is flipped classroom, not simply online learning.",
     "hi": "<b>ऑफलाइन</b> शिक्षण आमने-सामने होता है। <b>ऑनलाइन</b> शिक्षण इंटरनेट से होता है और दो प्रकार का है: <b>समकालिक (synchronous)</b> (लाइव, एक ही समय — ज़ूम कक्षा) और <b>असमकालिक (asynchronous)</b> (रिकॉर्डेड, कभी भी सीखें — वीडियो व्याख्यान या फ़ोरम)। <b>मिश्रित अधिगम (blended learning)</b> ऑफलाइन और ऑनलाइन को मिलाता है। <b>फ्लिप्ड कक्षा</b> सामान्य क्रम उलट देती है: छात्र पहले घर पर सामग्री देखते हैं, और कक्षा का समय चर्चा, समस्या-समाधान और गतिविधियों में लगता है। यदि प्रश्न कहे \"छात्र कक्षा से पहले व्याख्यान-वीडियो देखते हैं और कक्षा में समस्याएँ हल करते हैं\", तो उत्तर फ्लिप्ड कक्षा है, केवल ऑनलाइन अधिगम नहीं।"
    }
   },
   {
    "title": {
     "en": "SWAYAM and its family",
     "hi": "स्वयं और उसका परिवार"
    },
    "body": {
     "en": "<b>SWAYAM</b> (Study Webs of Active-Learning for Young Aspiring Minds, launched 2017) is India's MOOC platform, from Class 9 to postgraduate level. Every course has <b>four quadrants</b> (Diagram 2): e-tutorial (video), e-content (reading material), self-assessment (quizzes) and discussion forum. <b>SWAYAM PRABHA</b> is different — a group of DTH educational TV channels broadcasting 24×7 via the GSAT satellite. <b>NPTEL</b> gives engineering and science courses from the IITs and IISc. <b>e-PG Pathshala</b> (UGC) gives postgraduate e-content; <b>Shodhganga</b> (INFLIBNET) stores Indian PhD theses. MOOC means Massive Open Online Course.",
     "hi": "<b>स्वयं (SWAYAM)</b> (Study Webs of Active-Learning for Young Aspiring Minds, 2017 में शुरू) भारत का MOOC मंच है, कक्षा 9 से स्नातकोत्तर तक। हर पाठ्यक्रम के <b>चार चतुर्थांश</b> होते हैं (चित्र 2): ई-ट्यूटोरियल (वीडियो), ई-कंटेंट (पठन सामग्री), स्व-मूल्यांकन (क्विज़) और चर्चा मंच। <b>स्वयं प्रभा</b> अलग है — DTH शैक्षिक टीवी चैनलों का समूह जो GSAT उपग्रह से 24×7 प्रसारण करता है। <b>NPTEL</b> IITs और IISc के इंजीनियरिंग व विज्ञान पाठ्यक्रम देता है। <b>ई-पीजी पाठशाला</b> (UGC) स्नातकोत्तर ई-सामग्री देती है; <b>शोधगंगा</b> (INFLIBNET) भारतीय PhD शोध-प्रबंध रखता है। MOOC = Massive Open Online Course।"
    }
   },
   {
    "title": {
     "en": "Support systems and Dale's Cone",
     "hi": "सहायक प्रणालियाँ और डेल का शंकु"
    },
    "body": {
     "en": "<p>Teaching support systems range from <b>traditional</b> (blackboard, charts, models, globes) to <b>modern</b> (projector, audio-video) to <b>ICT-based</b> (smart board, learning management system, simulations, internet). Which aid gives the strongest learning? <b>Edgar Dale's Cone of Experience</b> answers: at the broad base is <b>direct, purposeful experience</b> (most concrete), and at the narrow top are <b>verbal symbols</b> (most abstract — just words). In between come contrived and dramatised experiences, demonstrations, field trips, exhibits, motion pictures and pictures. A field trip is therefore more concrete than a lecture; a model more concrete than a definition.</p>",
     "hi": "<p>शिक्षण सहायक प्रणालियाँ <b>पारंपरिक</b> (श्यामपट्ट, चार्ट, मॉडल, ग्लोब) से <b>आधुनिक</b> (प्रोजेक्टर, ऑडियो-वीडियो) और <b>ICT-आधारित</b> (स्मार्ट बोर्ड, लर्निंग मैनेजमेंट सिस्टम, सिमुलेशन, इंटरनेट) तक हैं। कौन-सा साधन सबसे मज़बूत अधिगम देता है? <b>एडगर डेल का अनुभव-शंकु</b> उत्तर देता है: चौड़े आधार पर <b>प्रत्यक्ष, उद्देश्यपूर्ण अनुभव</b> (सबसे मूर्त) और सँकरे शिखर पर <b>मौखिक प्रतीक</b> (सबसे अमूर्त — केवल शब्द)। बीच में कृत्रिम व नाटकीय अनुभव, प्रदर्शन, क्षेत्र-भ्रमण, प्रदर्शनी, चलचित्र और चित्र आते हैं। इसलिए क्षेत्र-भ्रमण व्याख्यान से अधिक मूर्त है; मॉडल परिभाषा से अधिक मूर्त।</p>"
    }
   },
   {
    "title": {
     "en": "Remember this in the exam",
     "hi": "परीक्षा में यह याद रखें"
    },
    "body": {
     "en": "<ul><li>Lecture, demonstration = teacher-centred; project, discussion, problem-solving, brainstorming = learner-centred.</li><li>Kilpatrick–project (Dewey); Armstrong–heuristic; Skinner–programmed instruction; Osborn–brainstorming; Parkhurst–Dalton Plan.</li><li>SWAYAM quadrants: video, text, quiz, discussion (\"VTQD\"). SWAYAM PRABHA = DTH TV channels.</li><li>Flipped = content at home, activity in class. Synchronous = live; asynchronous = any time.</li><li>Dale's Cone: concrete base, abstract top.</li></ul>",
     "hi": "<ul><li>व्याख्यान, प्रदर्शन = शिक्षक-केंद्रित; परियोजना, चर्चा, समस्या-समाधान, विचार-मंथन = शिक्षार्थी-केंद्रित।</li><li>किलपैट्रिक–परियोजना (ड्यूई); आर्मस्ट्रांग–ह्यूरिस्टिक; स्किनर–अभिक्रमित अनुदेशन; ऑसबॉर्न–विचार-मंथन; पार्कहर्स्ट–डाल्टन योजना।</li><li>स्वयं के चतुर्थांश: वीडियो, पाठ, क्विज़, चर्चा (\"VTQD\")। स्वयं प्रभा = DTH टीवी चैनल।</li><li>फ्लिप्ड = सामग्री घर पर, गतिविधि कक्षा में। समकालिक = लाइव; असमकालिक = कभी भी।</li><li>डेल का शंकु: आधार मूर्त, शिखर अमूर्त।</li></ul>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Teacher-centred vs learner-centred methods",
     "hi": "शिक्षक-केंद्रित बनाम शिक्षार्थी-केंद्रित विधियाँ"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 272\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"20\" class=\"tt\" text-anchor=\"middle\">Methods of teaching</text><rect x=\"14\" y=\"34\" width=\"176\" height=\"30\" rx=\"6\" class=\"ln F4\"/><text x=\"102\" y=\"53\" class=\"tw\" text-anchor=\"middle\">Teacher-centred</text><rect x=\"210\" y=\"34\" width=\"176\" height=\"30\" rx=\"6\" class=\"ln F2\"/><text x=\"298\" y=\"53\" class=\"tw\" text-anchor=\"middle\">Learner-centred</text><rect x=\"14\" y=\"72\" width=\"176\" height=\"160\" rx=\"6\" class=\"ln f4\"/><rect x=\"210\" y=\"72\" width=\"176\" height=\"160\" rx=\"6\" class=\"ln f2\"/><text x=\"102\" y=\"96\" class=\"t\" text-anchor=\"middle\">Lecture</text><text x=\"102\" y=\"114\" class=\"t\" text-anchor=\"middle\">Demonstration</text><text x=\"102\" y=\"132\" class=\"t\" text-anchor=\"middle\">Storytelling</text><text x=\"102\" y=\"150\" class=\"t\" text-anchor=\"middle\">Team teaching</text><text x=\"102\" y=\"186\" class=\"ts\" text-anchor=\"middle\">teacher = main source</text><text x=\"102\" y=\"200\" class=\"ts\" text-anchor=\"middle\">learner = receiver</text><text x=\"102\" y=\"214\" class=\"ts\" text-anchor=\"middle\">suits large classes</text><text x=\"298\" y=\"92\" class=\"t\" text-anchor=\"middle\">Project — Kilpatrick</text><text x=\"298\" y=\"110\" class=\"t\" text-anchor=\"middle\">Heuristic — Armstrong</text><text x=\"298\" y=\"128\" class=\"t\" text-anchor=\"middle\">Programmed — Skinner</text><text x=\"298\" y=\"146\" class=\"t\" text-anchor=\"middle\">Brainstorming — Osborn</text><text x=\"298\" y=\"164\" class=\"t\" text-anchor=\"middle\">Problem-solving</text><text x=\"298\" y=\"182\" class=\"t\" text-anchor=\"middle\">Discussion, role play</text><text x=\"298\" y=\"200\" class=\"t\" text-anchor=\"middle\">Case study, field trip</text><text x=\"298\" y=\"218\" class=\"t\" text-anchor=\"middle\">Flipped classroom</text><line x1=\"24\" y1=\"248\" x2=\"376\" y2=\"248\" class=\"ln\" marker-start=\"url(#arrs)\" marker-end=\"url(#arr)\"/><text x=\"200\" y=\"264\" class=\"ts\" text-anchor=\"middle\">learner activity: low  →  high</text></svg>",
    "caption": {
     "en": "Left: methods where the teacher is the main source. Right: methods where the learner is active, with their proponents. The arrow shows learner activity rising from left to right.",
     "hi": "बाएँ: विधियाँ जिनमें शिक्षक मुख्य स्रोत है (Lecture = व्याख्यान, Demonstration = प्रदर्शन)। दाएँ: शिक्षार्थी-सक्रिय विधियाँ, प्रवर्तकों सहित (Project = परियोजना, Heuristic = खोज, Programmed = अभिक्रमित अनुदेशन)। तीर: बाएँ से दाएँ शिक्षार्थी की सक्रियता बढ़ती है।"
    }
   },
   {
    "title": {
     "en": "SWAYAM four quadrants",
     "hi": "स्वयं के चार चतुर्थांश"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 252\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"20\" class=\"tt\" text-anchor=\"middle\">SWAYAM: four quadrants</text><rect x=\"30\" y=\"36\" width=\"166\" height=\"88\" rx=\"6\" class=\"ln f1\"/><text x=\"100\" y=\"69\" class=\"tb\" text-anchor=\"middle\">1. e-Tutorial</text><text x=\"100\" y=\"83\" class=\"ts\" text-anchor=\"middle\">video lectures</text><rect x=\"204\" y=\"36\" width=\"166\" height=\"88\" rx=\"6\" class=\"ln f2\"/><text x=\"300\" y=\"69\" class=\"tb\" text-anchor=\"middle\">2. e-Content</text><text x=\"300\" y=\"83\" class=\"ts\" text-anchor=\"middle\">text, PDFs, readings</text><rect x=\"30\" y=\"132\" width=\"166\" height=\"88\" rx=\"6\" class=\"ln f3\"/><text x=\"100\" y=\"181\" class=\"tb\" text-anchor=\"middle\">3. Self-assessment</text><text x=\"100\" y=\"195\" class=\"ts\" text-anchor=\"middle\">quizzes, assignments</text><rect x=\"204\" y=\"132\" width=\"166\" height=\"88\" rx=\"6\" class=\"ln f5\"/><text x=\"300\" y=\"181\" class=\"tb\" text-anchor=\"middle\">4. Discussion</text><text x=\"300\" y=\"195\" class=\"ts\" text-anchor=\"middle\">forum for doubts</text><circle cx=\"200\" cy=\"128\" r=\"34\" class=\"ln F1\"/><text x=\"200\" y=\"125\" class=\"tw\" text-anchor=\"middle\">SWAYAM</text><text x=\"200\" y=\"139\" class=\"tw\" text-anchor=\"middle\">MOOC</text><text x=\"200\" y=\"240\" class=\"ts\" text-anchor=\"middle\">Launched 2017 · Class 9 to PG · free to learn</text></svg>",
    "caption": {
     "en": "Every SWAYAM course has four parts: video lectures, reading material, self-assessment and a discussion forum.",
     "hi": "हर स्वयं पाठ्यक्रम के चार भाग: e-Tutorial = वीडियो व्याख्यान, e-Content = पठन सामग्री, Self-assessment = स्व-मूल्यांकन (क्विज़), Discussion = चर्चा मंच।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Calling demonstration learner-centred. The teacher performs and learners watch, so it is teacher-centred.",
    "hi": "प्रदर्शन को शिक्षार्थी-केंद्रित मानना। इसमें शिक्षक करता है और शिक्षार्थी देखते हैं, इसलिए यह शिक्षक-केंद्रित है।"
   },
   {
    "en": "Mixing SWAYAM and SWAYAM PRABHA. SWAYAM = online MOOC platform; SWAYAM PRABHA = DTH TV channels.",
    "hi": "स्वयं और स्वयं प्रभा को मिलाना। स्वयं = ऑनलाइन MOOC मंच; स्वयं प्रभा = DTH टीवी चैनल।"
   },
   {
    "en": "Thinking a flipped classroom means no teacher. The teacher is present in class and guides activities; only the content delivery moves home.",
    "hi": "सोचना कि फ्लिप्ड कक्षा में शिक्षक नहीं होता। शिक्षक कक्षा में रहकर गतिविधियों का मार्गदर्शन करता है; केवल सामग्री-प्रस्तुति घर चली जाती है।"
   },
   {
    "en": "Linking the project method with Skinner. Project = Kilpatrick; Skinner = programmed instruction.",
    "hi": "परियोजना विधि को स्किनर से जोड़ना। परियोजना = किलपैट्रिक; स्किनर = अभिक्रमित अनुदेशन।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Name the four quadrants of SWAYAM.",
     "hi": "स्वयं के चार चतुर्थांश बताइए।"
    },
    "a": {
     "en": "e-Tutorial, e-Content, self-assessment, discussion forum.",
     "hi": "ई-ट्यूटोरियल, ई-कंटेंट, स्व-मूल्यांकन, चर्चा मंच।"
    }
   },
   {
    "q": {
     "en": "Who gave the heuristic method?",
     "hi": "ह्यूरिस्टिक विधि किसने दी?"
    },
    "a": {
     "en": "H.E. Armstrong.",
     "hi": "एच.ई. आर्मस्ट्रांग।"
    }
   },
   {
    "q": {
     "en": "A recorded video course you can watch at any time is ___ learning.",
     "hi": "कभी भी देखा जा सकने वाला रिकॉर्डेड वीडियो पाठ्यक्रम ___ अधिगम है।"
    },
    "a": {
     "en": "Asynchronous.",
     "hi": "असमकालिक।"
    }
   },
   {
    "q": {
     "en": "What lies at the base of Dale's Cone?",
     "hi": "डेल के शंकु के आधार पर क्या है?"
    },
    "a": {
     "en": "Direct, purposeful experience (most concrete).",
     "hi": "प्रत्यक्ष, उद्देश्यपूर्ण अनुभव (सबसे मूर्त)।"
    }
   }
  ]
 },
 "p1-t4": {
  "level": 3,
  "minutes": 35,
  "before": {
   "en": "Recall any test you took: when it happened (start, middle, end of course) and why it was given. That decides its type.",
   "hi": "कोई भी परीक्षा याद कीजिए: वह कब हुई (पाठ्यक्रम की शुरुआत, बीच, अंत) और क्यों ली गई। यही उसका प्रकार तय करता है।"
  },
  "goals": [
   {
    "en": "Distinguish measurement, assessment and evaluation.",
    "hi": "मापन, आकलन और मूल्यांकन में अंतर कर सकेंगे।"
   },
   {
    "en": "Classify evaluation as placement, formative, diagnostic or summative, and as norm- or criterion-referenced.",
    "hi": "मूल्यांकन को स्थापन, रचनात्मक, निदानात्मक या योगात्मक, तथा मानक- या निकष-संदर्भित में वर्गीकृत कर सकेंगे।"
   },
   {
    "en": "Arrange the levels of original and revised Bloom's cognitive domain and Krathwohl's affective domain.",
    "hi": "मूल और संशोधित ब्लूम संज्ञानात्मक क्षेत्र तथा क्रैथवोल के भावात्मक क्षेत्र के स्तरों को क्रम में रख सकेंगे।"
   },
   {
    "en": "State the qualities of a good test and the main features of CBCS.",
    "hi": "अच्छे परीक्षण के गुण और CBCS की मुख्य विशेषताएँ बता सकेंगे।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Marks are not the whole story",
     "hi": "अंक ही पूरी कहानी नहीं"
    },
    "body": {
     "en": "<p>A student scores 62 out of 100. That number is <b>measurement</b> — purely quantitative. Collecting such evidence through tests, assignments and observation is <b>assessment</b>. When the teacher says \"62 is good progress for her, but map work is still weak\", she adds a judgement of value — that is <b>evaluation</b>. So: <b>evaluation = measurement + value judgement</b>, and it can use both quantitative and qualitative information. Evaluation is the broadest of the three. NTA often asks which is \"broader\" or \"includes value judgement\" — the answer is evaluation.</p>",
     "hi": "<p>एक छात्रा 100 में 62 अंक लाती है। यह संख्या <b>मापन (measurement)</b> है — पूरी तरह मात्रात्मक। परीक्षा, असाइनमेंट और अवलोकन से ऐसे प्रमाण इकट्ठा करना <b>आकलन (assessment)</b> है। जब शिक्षिका कहती है \"उसके लिए 62 अच्छी प्रगति है, पर मानचित्र-कार्य अभी कमज़ोर है\", तो वह मूल्य-निर्णय जोड़ती है — यह <b>मूल्यांकन (evaluation)</b> है। अर्थात <b>मूल्यांकन = मापन + मूल्य-निर्णय</b>, और यह मात्रात्मक व गुणात्मक दोनों सूचनाएँ उपयोग कर सकता है। तीनों में मूल्यांकन सबसे व्यापक है। NTA पूछता है कि कौन \"अधिक व्यापक\" है या \"मूल्य-निर्णय शामिल करता है\" — उत्तर मूल्यांकन।</p>"
    }
   },
   {
    "title": {
     "en": "Four types by timing and purpose",
     "hi": "समय और उद्देश्य से चार प्रकार"
    },
    "body": {
     "en": "<p>Follow Diagram 2 from left to right. <b>Placement</b> evaluation comes before teaching, to put a learner at the right starting level (an entrance or bridge test). <b>Formative</b> evaluation happens during teaching — quizzes, oral questions, class work — to give feedback and improve learning: \"assessment <b>for</b> learning\". If a learner keeps failing in spite of this, <b>diagnostic</b> evaluation digs out the specific cause, followed by <b>remedial teaching</b>. <b>Summative</b> evaluation comes at the end, to grade and certify: \"assessment <b>of</b> learning\". The terms formative and summative were introduced by <b>Michael Scriven (1967)</b>; Bloom later applied them to classroom assessment.</p>",
     "hi": "<p>चित्र 2 को बाएँ से दाएँ देखिए। <b>स्थापन (placement)</b> मूल्यांकन पढ़ाने से पहले होता है, ताकि शिक्षार्थी को सही प्रारंभिक स्तर पर रखा जाए (प्रवेश या ब्रिज टेस्ट)। <b>रचनात्मक (formative)</b> मूल्यांकन पढ़ाने के दौरान होता है — क्विज़, मौखिक प्रश्न, कक्षा-कार्य — प्रतिपुष्टि देकर अधिगम सुधारने के लिए: \"अधिगम <b>के लिए</b> आकलन\"। यदि इसके बावजूद शिक्षार्थी बार-बार असफल हो, तो <b>निदानात्मक (diagnostic)</b> मूल्यांकन विशिष्ट कारण खोजता है, जिसके बाद <b>उपचारात्मक शिक्षण</b> होता है। <b>योगात्मक (summative)</b> मूल्यांकन अंत में ग्रेड और प्रमाणपत्र देने के लिए होता है: \"अधिगम <b>का</b> आकलन\"। रचनात्मक और योगात्मक शब्द <b>माइकल स्क्रिवेन (1967)</b> ने दिए; ब्लूम ने बाद में इन्हें कक्षा-आकलन पर लागू किया।</p>"
    }
   },
   {
    "title": {
     "en": "Norm-referenced vs criterion-referenced",
     "hi": "मानक-संदर्भित बनाम निकष-संदर्भित"
    },
    "body": {
     "en": "<p>There is a second, independent way to classify a test: what is your score compared with? In a <b>norm-referenced</b> test you are compared with other candidates — rank and percentile. In a <b>criterion-referenced</b> test you are compared with a fixed standard of mastery, regardless of others. A <b>driving licence test</b> is the classic example: you pass if you can drive safely, even if everyone else also passes. Remember: norm = \"better than whom?\", criterion = \"good enough or not?\".</p>",
     "hi": "<p>परीक्षण को वर्गीकृत करने का दूसरा, स्वतंत्र तरीका है: आपके अंक की तुलना किससे है? <b>मानक-संदर्भित (norm-referenced)</b> परीक्षण में आपकी तुलना दूसरे अभ्यर्थियों से होती है — रैंक और पर्सेंटाइल। <b>निकष-संदर्भित (criterion-referenced)</b> परीक्षण में तुलना निपुणता के एक निश्चित मानदंड से होती है, दूसरों से नहीं। <b>ड्राइविंग लाइसेंस परीक्षण</b> क्लासिक उदाहरण है: यदि आप सुरक्षित चला सकते हैं तो पास, भले ही बाकी सब भी पास हों। याद रखें: मानक = \"किससे बेहतर?\", निकष = \"पर्याप्त है या नहीं?\"।</p>"
    }
   },
   {
    "title": {
     "en": "Bloom: three domains",
     "hi": "ब्लूम: तीन क्षेत्र"
    },
    "body": {
     "en": "<p>Benjamin Bloom and colleagues (1956) classified educational objectives into three domains. The <b>cognitive</b> domain is about knowing and thinking (Bloom). The <b>affective</b> domain is about feelings, attitudes and values — developed mainly by <b>Krathwohl</b>, with levels Receiving → Responding → Valuing → Organisation → Characterisation by a value (\"RRVOC\"). The <b>psychomotor</b> domain is about physical skills — versions by Simpson, Harrow and Dave. A simple test: \"explain monsoon\" is cognitive; \"appreciates the need to save water\" is affective; \"draws a neat cross-section\" is psychomotor.</p>",
     "hi": "<p>बेंजामिन ब्लूम और साथियों (1956) ने शैक्षिक उद्देश्यों को तीन क्षेत्रों में बाँटा। <b>संज्ञानात्मक (cognitive)</b> क्षेत्र जानने और सोचने से जुड़ा है (ब्लूम)। <b>भावात्मक (affective)</b> क्षेत्र भावनाओं, दृष्टिकोण और मूल्यों से जुड़ा है — मुख्यतः <b>क्रैथवोल</b> द्वारा विकसित, स्तर: ग्रहण करना → अनुक्रिया → मूल्य देना → संगठन → मूल्य द्वारा चरित्रीकरण (\"RRVOC\")। <b>मनोगत्यात्मक (psychomotor)</b> क्षेत्र शारीरिक कौशल से जुड़ा है — सिम्पसन, हैरो और डेव के संस्करण। सरल परीक्षण: \"मानसून समझाइए\" संज्ञानात्मक; \"जल बचाने की आवश्यकता की सराहना करता है\" भावात्मक; \"साफ़ अनुप्रस्थ-काट बनाता है\" मनोगत्यात्मक।</p>"
    }
   },
   {
    "title": {
     "en": "Original vs revised cognitive ladder",
     "hi": "मूल बनाम संशोधित संज्ञानात्मक सीढ़ी"
    },
    "body": {
     "en": "<p>Look at Diagram 1. The <b>original (1956)</b> cognitive levels, low to high, are nouns: Knowledge → Comprehension → Application → Analysis → Synthesis → Evaluation. The <b>revised (2001)</b> version by <b>Anderson and Krathwohl</b> uses verbs: Remember → Understand → Apply → Analyse → Evaluate → <b>Create</b>. Two changes matter for MCQs: nouns became verbs, and the top two were swapped — Synthesis became Create and moved to the very top, above Evaluate. So \"highest level in revised Bloom\" = Create; \"highest in original\" = Evaluation. Example: \"Design a crop calendar for a drought-prone district\" is Create.</p>",
     "hi": "<p>चित्र 1 देखिए। <b>मूल (1956)</b> संज्ञानात्मक स्तर, नीचे से ऊपर, संज्ञा रूप में हैं: ज्ञान → बोध → अनुप्रयोग → विश्लेषण → संश्लेषण → मूल्यांकन। <b>संशोधित (2001)</b> संस्करण, <b>एंडरसन और क्रैथवोल</b> द्वारा, क्रियाएँ उपयोग करता है: स्मरण → समझना → लागू करना → विश्लेषण करना → मूल्यांकन करना → <b>सृजन करना (Create)</b>। MCQ के लिए दो बदलाव ज़रूरी हैं: संज्ञाएँ क्रियाएँ बनीं, और ऊपर के दो स्तर बदले — संश्लेषण \"सृजन\" बना और सबसे ऊपर, मूल्यांकन के ऊपर, चला गया। इसलिए \"संशोधित ब्लूम का सर्वोच्च स्तर\" = सृजन; \"मूल का सर्वोच्च\" = मूल्यांकन। उदाहरण: \"सूखा-प्रवण ज़िले के लिए फ़सल-कैलेंडर बनाइए\" सृजन है।</p>"
    }
   },
   {
    "title": {
     "en": "Qualities of a good test; CBCS",
     "hi": "अच्छे परीक्षण के गुण; CBCS"
    },
    "body": {
     "en": "<p>A good test must have <b>validity</b> (it measures what it claims to measure), <b>reliability</b> (it gives consistent results on repetition), <b>objectivity</b> (scoring does not depend on who checks) and <b>usability</b> (practical in time and cost). A test can be reliable without being valid — a clock that is always 10 minutes fast is consistent but wrong. At university level, UGC's <b>Choice Based Credit System (CBCS)</b> uses semesters, credits, grades and SGPA/CGPA, lets students choose core, elective and skill courses, and allows transfer of credits. Schools used <b>CCE</b> (continuous and comprehensive evaluation) covering scholastic and co-scholastic areas.</p>",
     "hi": "<p>अच्छे परीक्षण में <b>वैधता (validity)</b> (जो मापने का दावा करे वही मापे), <b>विश्वसनीयता (reliability)</b> (दोहराने पर समान परिणाम), <b>वस्तुनिष्ठता (objectivity)</b> (अंक इस पर निर्भर न हों कि कौन जाँचता है) और <b>उपयोगिता (usability)</b> (समय और लागत में व्यावहारिक) होनी चाहिए। परीक्षण वैध हुए बिना भी विश्वसनीय हो सकता है — हमेशा 10 मिनट आगे चलने वाली घड़ी संगत है, पर गलत। विश्वविद्यालय स्तर पर UGC की <b>विकल्प-आधारित क्रेडिट प्रणाली (CBCS)</b> सेमेस्टर, क्रेडिट, ग्रेड और SGPA/CGPA उपयोग करती है, छात्रों को कोर, ऐच्छिक और कौशल पाठ्यक्रम चुनने देती है और क्रेडिट-स्थानांतरण की अनुमति देती है। स्कूलों में <b>CCE</b> (सतत एवं व्यापक मूल्यांकन) था, जिसमें शैक्षिक और सह-शैक्षिक दोनों क्षेत्र आते थे।</p>"
    }
   },
   {
    "title": {
     "en": "Remember this in the exam",
     "hi": "परीक्षा में यह याद रखें"
    },
    "body": {
     "en": "<ul><li>Evaluation = measurement + value judgement (broadest).</li><li>Placement (before) → formative (during, FOR learning) → diagnostic (persistent difficulty → remedial) → summative (end, OF learning). Scriven, 1967.</li><li>Norm = compare with group; criterion = compare with fixed standard (driving test).</li><li>Revised Bloom (Anderson &amp; Krathwohl 2001): Remember → Understand → Apply → Analyse → Evaluate → Create.</li><li>Affective (Krathwohl): Receiving → Responding → Valuing → Organisation → Characterisation.</li><li>Validity = measures the right thing; reliability = consistency.</li></ul>",
     "hi": "<ul><li>मूल्यांकन = मापन + मूल्य-निर्णय (सबसे व्यापक)।</li><li>स्थापन (पहले) → रचनात्मक (दौरान, अधिगम के लिए) → निदानात्मक (लगातार कठिनाई → उपचार) → योगात्मक (अंत, अधिगम का)। स्क्रिवेन, 1967।</li><li>मानक = समूह से तुलना; निकष = निश्चित मानदंड से तुलना (ड्राइविंग टेस्ट)।</li><li>संशोधित ब्लूम (एंडरसन व क्रैथवोल 2001): स्मरण → समझना → लागू करना → विश्लेषण → मूल्यांकन → सृजन।</li><li>भावात्मक (क्रैथवोल): ग्रहण → अनुक्रिया → मूल्य देना → संगठन → चरित्रीकरण।</li><li>वैधता = सही चीज़ मापना; विश्वसनीयता = संगति।</li></ul>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Revised Bloom's taxonomy pyramid",
     "hi": "संशोधित ब्लूम वर्गीकरण पिरामिड"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 298\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Revised Bloom's taxonomy (2001)</text><rect x=\"150\" y=\"40\" width=\"100\" height=\"34\" rx=\"4\" class=\"ln f4\"/><text x=\"200\" y=\"55\" class=\"tb\" text-anchor=\"middle\">Create</text><text x=\"200\" y=\"68\" class=\"ts\" text-anchor=\"middle\">(Synthesis)</text><rect x=\"130\" y=\"78\" width=\"140\" height=\"34\" rx=\"4\" class=\"ln f5\"/><text x=\"200\" y=\"93\" class=\"tb\" text-anchor=\"middle\">Evaluate</text><text x=\"200\" y=\"106\" class=\"ts\" text-anchor=\"middle\">(Evaluation)</text><rect x=\"110\" y=\"116\" width=\"180\" height=\"34\" rx=\"4\" class=\"ln f3\"/><text x=\"200\" y=\"131\" class=\"tb\" text-anchor=\"middle\">Analyse</text><text x=\"200\" y=\"144\" class=\"ts\" text-anchor=\"middle\">(Analysis)</text><rect x=\"90\" y=\"154\" width=\"220\" height=\"34\" rx=\"4\" class=\"ln f2\"/><text x=\"200\" y=\"169\" class=\"tb\" text-anchor=\"middle\">Apply</text><text x=\"200\" y=\"182\" class=\"ts\" text-anchor=\"middle\">(Application)</text><rect x=\"70\" y=\"192\" width=\"260\" height=\"34\" rx=\"4\" class=\"ln f7\"/><text x=\"200\" y=\"207\" class=\"tb\" text-anchor=\"middle\">Understand</text><text x=\"200\" y=\"220\" class=\"ts\" text-anchor=\"middle\">(Comprehension)</text><rect x=\"50\" y=\"230\" width=\"300\" height=\"34\" rx=\"4\" class=\"ln f1\"/><text x=\"200\" y=\"245\" class=\"tb\" text-anchor=\"middle\">Remember</text><text x=\"200\" y=\"258\" class=\"ts\" text-anchor=\"middle\">(Knowledge)</text><path d=\"M302 42 h8 v106 h-8\" class=\"ln2\"/><text x=\"316\" y=\"92\" class=\"ts\" text-anchor=\"start\">higher-</text><text x=\"316\" y=\"105\" class=\"ts\" text-anchor=\"start\">order</text><path d=\"M342 156 h8 v106 h-8\" class=\"ln2\"/><text x=\"356\" y=\"206\" class=\"ts\" text-anchor=\"start\">lower-</text><text x=\"356\" y=\"219\" class=\"ts\" text-anchor=\"start\">order</text><text x=\"200\" y=\"286\" class=\"ts\" text-anchor=\"middle\">brackets: old 1956 names; top = most complex</text></svg>",
    "caption": {
     "en": "Six cognitive levels from Remember (base) to Create (top), with the original 1956 names in brackets. The top three are higher-order thinking.",
     "hi": "छह संज्ञानात्मक स्तर: Remember = स्मरण (आधार), Understand = समझना, Apply = लागू करना, Analyse = विश्लेषण, Evaluate = मूल्यांकन, Create = सृजन (शिखर)। कोष्ठक में 1956 के पुराने नाम। ऊपर के तीन उच्च-स्तरीय चिंतन (higher-order) हैं।"
    }
   },
   {
    "title": {
     "en": "Types of evaluation on a timeline",
     "hi": "समय-रेखा पर मूल्यांकन के प्रकार"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 246\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"20\" class=\"tt\" text-anchor=\"middle\">Evaluation across a course</text><rect x=\"12\" y=\"36\" width=\"96\" height=\"58\" rx=\"6\" class=\"ln f6\"/><text x=\"60\" y=\"55\" class=\"tb\" text-anchor=\"middle\">Placement</text><text x=\"60\" y=\"69\" class=\"ts\" text-anchor=\"middle\">place learner</text><text x=\"60\" y=\"83\" class=\"ts\" text-anchor=\"middle\">at right level</text><rect x=\"122\" y=\"36\" width=\"156\" height=\"58\" rx=\"6\" class=\"ln f2\"/><text x=\"200\" y=\"55\" class=\"tb\" text-anchor=\"middle\">Formative</text><text x=\"200\" y=\"69\" class=\"ts\" text-anchor=\"middle\">feedback to improve</text><text x=\"200\" y=\"83\" class=\"ts\" text-anchor=\"middle\">FOR learning</text><rect x=\"292\" y=\"36\" width=\"96\" height=\"58\" rx=\"6\" class=\"ln f4\"/><text x=\"340\" y=\"55\" class=\"tb\" text-anchor=\"middle\">Summative</text><text x=\"340\" y=\"69\" class=\"ts\" text-anchor=\"middle\">grade, certify</text><text x=\"340\" y=\"83\" class=\"ts\" text-anchor=\"middle\">OF learning</text><text x=\"60\" y=\"112\" class=\"ts\" text-anchor=\"middle\">Before</text><text x=\"200\" y=\"112\" class=\"ts\" text-anchor=\"middle\">During instruction</text><text x=\"340\" y=\"112\" class=\"ts\" text-anchor=\"middle\">End</text><line x1=\"14\" y1=\"124\" x2=\"388\" y2=\"124\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"112\" y1=\"118\" x2=\"112\" y2=\"130\" class=\"ln\"/><line x1=\"288\" y1=\"118\" x2=\"288\" y2=\"130\" class=\"ln\"/><rect x=\"130\" y=\"144\" width=\"140\" height=\"40\" rx=\"6\" class=\"ln f3\"/><text x=\"200\" y=\"161\" class=\"tb\" text-anchor=\"middle\">Diagnostic</text><text x=\"200\" y=\"175\" class=\"ts\" text-anchor=\"middle\">finds cause of difficulty</text><line x1=\"200\" y1=\"184\" x2=\"200\" y2=\"198\" class=\"ln\" marker-end=\"url(#arr)\"/><rect x=\"130\" y=\"198\" width=\"140\" height=\"34\" rx=\"6\" class=\"ln f5\"/><text x=\"200\" y=\"219\" class=\"tb\" text-anchor=\"middle\">Remedial teaching</text><path d=\"M270 215 C 320 215 330 140 268 98\" class=\"dash\" marker-end=\"url(#arr)\"/><text x=\"54\" y=\"160\" class=\"ts\" text-anchor=\"middle\">Diagnosis only when</text><text x=\"54\" y=\"173\" class=\"ts\" text-anchor=\"middle\">a problem persists</text></svg>",
    "caption": {
     "en": "Placement before instruction, formative during, summative at the end. Diagnostic evaluation is used during instruction when a difficulty persists, and leads to remedial teaching, which feeds back into formative work.",
     "hi": "Placement = स्थापन (पहले), Formative = रचनात्मक (दौरान), Summative = योगात्मक (अंत में)। Diagnostic = निदानात्मक मूल्यांकन लगातार कठिनाई होने पर होता है और Remedial teaching = उपचारात्मक शिक्षण की ओर ले जाता है, जो फिर रचनात्मक कार्य में लौटता है।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Saying Evaluate is the highest level of revised Bloom. In the revised version Create is highest; Evaluation was highest only in the original.",
    "hi": "संशोधित ब्लूम का सर्वोच्च स्तर \"मूल्यांकन\" बताना। संशोधित में सृजन सर्वोच्च है; मूल्यांकन केवल मूल संस्करण में सर्वोच्च था।"
   },
   {
    "en": "Confusing diagnostic with formative. Formative is routine feedback for all; diagnostic finds the specific cause of a persistent difficulty and leads to remedial teaching.",
    "hi": "निदानात्मक को रचनात्मक समझना। रचनात्मक सबके लिए नियमित प्रतिपुष्टि है; निदानात्मक लगातार कठिनाई का विशिष्ट कारण खोजता है और उपचारात्मक शिक्षण की ओर ले जाता है।"
   },
   {
    "en": "Crediting the affective domain to Bloom alone. It was developed mainly by Krathwohl.",
    "hi": "भावात्मक क्षेत्र का श्रेय केवल ब्लूम को देना। इसे मुख्यतः क्रैथवोल ने विकसित किया।"
   },
   {
    "en": "Treating reliability and validity as the same. A test can be consistent (reliable) yet measure the wrong thing (not valid).",
    "hi": "विश्वसनीयता और वैधता को एक मानना। परीक्षण संगत (विश्वसनीय) होकर भी गलत चीज़ माप सकता है (अवैध)।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Highest level of revised Bloom's cognitive domain?",
     "hi": "संशोधित ब्लूम संज्ञानात्मक क्षेत्र का सर्वोच्च स्तर?"
    },
    "a": {
     "en": "Create.",
     "hi": "सृजन (Create)।"
    }
   },
   {
    "q": {
     "en": "Who introduced the terms formative and summative evaluation?",
     "hi": "रचनात्मक और योगात्मक मूल्यांकन शब्द किसने दिए?"
    },
    "a": {
     "en": "Michael Scriven (1967).",
     "hi": "माइकल स्क्रिवेन (1967)।"
    }
   },
   {
    "q": {
     "en": "A driving test is ___-referenced.",
     "hi": "ड्राइविंग परीक्षण ___-संदर्भित है।"
    },
    "a": {
     "en": "Criterion-referenced.",
     "hi": "निकष-संदर्भित।"
    }
   },
   {
    "q": {
     "en": "First and last levels of the affective domain?",
     "hi": "भावात्मक क्षेत्र का पहला और अंतिम स्तर?"
    },
    "a": {
     "en": "Receiving; characterisation by a value.",
     "hi": "ग्रहण करना; मूल्य द्वारा चरित्रीकरण।"
    }
   },
   {
    "q": {
     "en": "Evaluation = measurement + ?",
     "hi": "मूल्यांकन = मापन + ?"
    },
    "a": {
     "en": "Value judgement.",
     "hi": "मूल्य-निर्णय।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.qlevel, {"p1-q1":3,"p1-q2":1,"p1-q3":2,"p1-q4":2,"p1-q5":1,"p1-q6":2,"p1-q7":2,"p1-q8":3,"p1-q9":1,"p1-q10":1,"p1-q11":3,"p1-q12":1,"p1-q13":3,"p1-q14":1,"p1-q15":2});
