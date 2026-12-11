window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p2',
  paper: 1,
  code: 'Unit II',
  title: { en: 'Research Aptitude', hi: 'शोध अभिवृत्ति' },
  tier: 1,
  weight: { en: '~5 questions (10 marks)', hi: '~5 प्रश्न (10 अंक)' },
  hours: 3,
  overview: {
    en: 'Research Aptitude covers what research is, its types and paradigms (positivism vs post-positivism), methods, the steps of research, thesis and article format, referencing (APA/MLA), ICT tools and research ethics including the UGC 2018 plagiarism levels. NTA likes sequence questions (steps of research), matching (method–example, type–purpose), and statement-based questions on ethics, sampling and hypotheses.',
    hi: 'शोध अभिवृत्ति में शोध का अर्थ, प्रकार और प्रतिमान (प्रत्यक्षवाद बनाम उत्तर-प्रत्यक्षवाद), विधियाँ, शोध के चरण, शोध-प्रबंध व लेख का प्रारूप, संदर्भ शैली (APA/MLA), ICT उपकरण और शोध नैतिकता (UGC 2018 साहित्यिक चोरी स्तर सहित) आते हैं। NTA को क्रम-प्रश्न (शोध के चरण), मिलान (विधि–उदाहरण, प्रकार–उद्देश्य) और नैतिकता, प्रतिचयन व परिकल्पना पर कथन-आधारित प्रश्न पसंद हैं।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'UGC (Promotion of Academic Integrity and Prevention of Plagiarism in Higher Educational Institutions) Regulations, 2018', 'C.R. Kothari — Research Methodology: Methods and Techniques', 'APA Publication Manual (7th ed.) and MLA Handbook (9th ed.)'],
  topics: [
    {
      id: 'p2-t1',
      title: { en: 'Meaning, Types & Characteristics of Research; Positivism and Post-positivism', hi: 'शोध का अर्थ, प्रकार व विशेषताएँ; प्रत्यक्षवाद एवं उत्तर-प्रत्यक्षवाद' },
      concept: {
        en: '<p><b>Research</b> is a systematic, objective and logical search for new knowledge or for verifying existing knowledge. Word origin: French <i>recherche</i> = "to search again".</p><p><b>Characteristics</b>: systematic, logical, empirical (based on observation/data), replicable (can be repeated), objective, controlled, critical, generalisable, cyclical.</p><p><b>Types by purpose</b>:</p><ul><li><b>Fundamental / basic / pure</b> — to develop or test theory; knowledge for its own sake (e.g. testing a theory of urban growth).</li><li><b>Applied</b> — to solve an immediate practical problem (e.g. finding causes of waterlogging in a canal area).</li><li><b>Action research</b> — done by practitioners (teachers) to solve their own local, immediate problem and improve practice. Term by Kurt Lewin; brought to education by Stephen M. Corey. Cycle: plan → act → observe → reflect.</li><li><b>Evaluation research</b> — judges the effectiveness/worth of a programme or policy (e.g. evaluating the Mid-Day Meal scheme).</li></ul><p>Other classifications: descriptive vs analytical; conceptual vs empirical; cross-sectional vs longitudinal; qualitative vs quantitative.</p><p><b>Paradigms</b>:</p><ul><li><b>Positivism</b> — Auguste Comte. Only observable, measurable facts count. Reality is objective and single. Scientific method, quantitative, deductive, value-free, aims at universal laws.</li><li><b>Post-positivism</b> — Karl Popper (falsification). Reality exists but can be known only imperfectly and probabilistically; researcher\'s values can influence; uses multiple methods (triangulation). Theories are never proved, only not yet falsified.</li><li><b>Interpretivism / constructivism</b> — reality is socially constructed; qualitative, inductive, understanding meanings (Max Weber\'s <i>Verstehen</i>).</li></ul>',
        hi: '<p><b>शोध (Research)</b> नए ज्ञान की खोज या मौजूदा ज्ञान की पुष्टि के लिए व्यवस्थित, वस्तुनिष्ठ और तार्किक खोज है। शब्द-उत्पत्ति: फ्रेंच <i>recherche</i> = "फिर से खोजना"।</p><p><b>विशेषताएँ</b>: व्यवस्थित, तार्किक, आनुभविक (अवलोकन/आँकड़ों पर आधारित), पुनरावर्तनीय (दोहराया जा सके), वस्तुनिष्ठ, नियंत्रित, आलोचनात्मक, सामान्यीकरण योग्य, चक्रीय।</p><p><b>उद्देश्य के अनुसार प्रकार</b>:</p><ul><li><b>मौलिक / आधारभूत / शुद्ध (Fundamental)</b> — सिद्धांत विकसित या परखना; ज्ञान के लिए ज्ञान (जैसे नगरीय वृद्धि के किसी सिद्धांत की जाँच)।</li><li><b>अनुप्रयुक्त (Applied)</b> — तात्कालिक व्यावहारिक समस्या का समाधान (जैसे नहर क्षेत्र में जलभराव के कारण खोजना)।</li><li><b>क्रियात्मक शोध (Action research)</b> — व्यवहारकर्ताओं (शिक्षकों) द्वारा अपनी स्थानीय, तात्कालिक समस्या हल करने और कार्य सुधारने हेतु। शब्द कर्ट लेविन का; शिक्षा में स्टीफन एम. कोरी लाए। चक्र: योजना → क्रिया → अवलोकन → चिंतन।</li><li><b>मूल्यांकन शोध (Evaluation research)</b> — किसी कार्यक्रम या नीति की प्रभावशीलता का आकलन (जैसे मध्याह्न भोजन योजना का मूल्यांकन)।</li></ul><p>अन्य वर्गीकरण: वर्णनात्मक बनाम विश्लेषणात्मक; संकल्पनात्मक बनाम आनुभविक; अनुप्रस्थ (cross-sectional) बनाम अनुदैर्ध्य (longitudinal); गुणात्मक बनाम मात्रात्मक।</p><p><b>प्रतिमान (Paradigms)</b>:</p><ul><li><b>प्रत्यक्षवाद (Positivism)</b> — ऑगस्ट कॉम्ट। केवल अवलोकनीय, मापनीय तथ्य मान्य। वास्तविकता वस्तुनिष्ठ और एक है। वैज्ञानिक विधि, मात्रात्मक, निगमनात्मक, मूल्य-मुक्त, सार्वभौमिक नियमों का लक्ष्य।</li><li><b>उत्तर-प्रत्यक्षवाद (Post-positivism)</b> — कार्ल पॉपर (मिथ्याकरण / falsification)। वास्तविकता है पर उसे केवल अपूर्ण व संभाव्य रूप से जाना जा सकता है; शोधकर्ता के मूल्य प्रभाव डाल सकते हैं; कई विधियाँ (त्रिकोणीकरण)। सिद्धांत कभी सिद्ध नहीं होते, केवल अभी तक मिथ्या नहीं हुए।</li><li><b>व्याख्यावाद / रचनावाद (Interpretivism)</b> — वास्तविकता सामाजिक रूप से निर्मित; गुणात्मक, आगमनात्मक, अर्थ समझना (मैक्स वेबर का <i>Verstehen</i>)।</li></ul>'
      },
      keyPoints: [
        { en: 'Fundamental research = theory building; Applied = practical problem solving; Action = practitioner\'s own immediate problem; Evaluation = judging a programme.', hi: 'मौलिक शोध = सिद्धांत निर्माण; अनुप्रयुक्त = व्यावहारिक समस्या समाधान; क्रियात्मक = व्यवहारकर्ता की अपनी तात्कालिक समस्या; मूल्यांकन = कार्यक्रम का आकलन।' },
        { en: 'Action research: Kurt Lewin coined it; Stephen Corey introduced it in education. Least generalisable.', hi: 'क्रियात्मक शोध: कर्ट लेविन ने शब्द दिया; स्टीफन कोरी ने शिक्षा में लागू किया। सबसे कम सामान्यीकरण योग्य।' },
        { en: 'Positivism — Auguste Comte: objective, quantitative, deductive, value-free.', hi: 'प्रत्यक्षवाद — ऑगस्ट कॉम्ट: वस्तुनिष्ठ, मात्रात्मक, निगमनात्मक, मूल्य-मुक्त।' },
        { en: 'Post-positivism — Karl Popper: falsifiability; reality known imperfectly; probabilistic.', hi: 'उत्तर-प्रत्यक्षवाद — कार्ल पॉपर: मिथ्याकरणीयता; वास्तविकता अपूर्ण रूप से ज्ञात; संभाव्य।' },
        { en: 'Interpretivism is qualitative and inductive; seeks meaning (Verstehen — Weber).', hi: 'व्याख्यावाद गुणात्मक और आगमनात्मक है; अर्थ खोजता है (Verstehen — वेबर)।' },
        { en: 'Replicability and empiricism are core characteristics of scientific research.', hi: 'पुनरावर्तनीयता और आनुभविकता वैज्ञानिक शोध की मूल विशेषताएँ हैं।' },
        { en: 'Longitudinal = same group studied over a long time; cross-sectional = different groups at one point in time.', hi: 'अनुदैर्ध्य = एक ही समूह का लंबे समय तक अध्ययन; अनुप्रस्थ = एक समय पर भिन्न समूहों का अध्ययन।' }
      ],
      example: {
        en: 'A school teacher notices students cannot read topographical sheets; she tries a new map-reading activity for two weeks and checks improvement — action research. A study testing whether Christaller\'s central place theory fits Haryana towns — fundamental research. Evaluating whether PM-KUSUM solar pumps reduced diesel use — evaluation research.',
        hi: 'एक विद्यालय शिक्षिका देखती है कि छात्र स्थलाकृतिक पत्रक नहीं पढ़ पाते; वह दो सप्ताह तक नई मानचित्र-पठन गतिविधि अपनाकर सुधार जाँचती है — क्रियात्मक शोध। क्रिस्टालर का केंद्रीय स्थान सिद्धांत हरियाणा के नगरों पर लागू होता है या नहीं — मौलिक शोध। PM-KUSUM सौर पंपों से डीज़ल उपयोग घटा या नहीं — मूल्यांकन शोध।'
      },
      table: {
        title: 'Positivism vs Post-positivism vs Interpretivism',
        head: ['Aspect', 'Positivism', 'Post-positivism', 'Interpretivism'],
        rows: [
          ['Key name', 'Auguste Comte', 'Karl Popper', 'Max Weber'],
          ['Reality', 'Objective, single', 'Real but imperfectly known', 'Socially constructed, multiple'],
          ['Method', 'Quantitative', 'Mixed, triangulation', 'Qualitative'],
          ['Logic', 'Deductive, verification', 'Falsification', 'Inductive'],
          ['Values', 'Value-free', 'Values may influence', 'Value-laden']
        ]
      },
      trick: {
        en: '"Comte Counts, Popper Pops (falsifies), Weber Wonders (meaning)". Types: "FAAE" — Fundamental = theory, Applied = problem, Action = my class, Evaluation = programme.',
        hi: '"कॉम्ट गिनता है, पॉपर गलत सिद्ध करता है, वेबर अर्थ समझता है"। प्रकार: मौलिक = सिद्धांत, अनुप्रयुक्त = समस्या, क्रियात्मक = मेरी कक्षा, मूल्यांकन = कार्यक्रम।'
      },
      mindmap: {
        label: 'Research',
        children: [
          { label: 'Types', children: [{ label: 'Fundamental — theory' }, { label: 'Applied — practical' }, { label: 'Action — Lewin/Corey' }, { label: 'Evaluation — programme' }] },
          { label: 'Characteristics', children: [{ label: 'Systematic' }, { label: 'Empirical' }, { label: 'Replicable' }, { label: 'Objective' }] },
          { label: 'Paradigms', children: [{ label: 'Positivism — Comte' }, { label: 'Post-positivism — Popper' }, { label: 'Interpretivism — Weber' }] }
        ]
      },
      asked: {
        en: 'Match type of research with example; "action research is mainly aimed at…"; statement sets on positivism ("which are features of positivist research"); "who is associated with falsification".',
        hi: 'शोध के प्रकार का उदाहरण से मिलान; "क्रियात्मक शोध का मुख्य उद्देश्य…"; प्रत्यक्षवाद पर कथन-समूह ("कौन-से प्रत्यक्षवादी शोध की विशेषताएँ हैं"); "मिथ्याकरण से कौन जुड़ा है"।'
      }
    },
    {
      id: 'p2-t2',
      title: { en: 'Methods & Steps of Research; Hypothesis, Variables and Sampling', hi: 'शोध की विधियाँ एवं चरण; परिकल्पना, चर और प्रतिचयन' },
      concept: {
        en: '<p><b>Methods</b>:</p><ul><li><b>Experimental</b> — manipulate an independent variable, control others, observe effect on dependent variable; establishes cause–effect. Has control and experimental groups.</li><li><b>Descriptive (survey)</b> — describes "what is" now; questionnaires, interviews, observation. Includes case study, correlational, developmental studies. No manipulation.</li><li><b>Historical</b> — studies past events from primary sources (original documents, eyewitness) and secondary sources. Checks by <i>external criticism</i> (is the document genuine?) and <i>internal criticism</i> (is the content accurate/credible?).</li><li><b>Ex-post facto</b> — cause studied after the effect has already occurred (no manipulation possible).</li><li><b>Qualitative</b> — words, meanings, small samples, inductive (ethnography, phenomenology, grounded theory, case study).</li><li><b>Quantitative</b> — numbers, statistics, large samples, deductive.</li></ul><p><b>Steps of research</b>: (1) Identify/define the problem → (2) Review of literature → (3) Formulate hypothesis → (4) Research design → (5) Sampling → (6) Data collection → (7) Data analysis → (8) Hypothesis testing / interpretation → (9) Generalisation and report writing.</p><p><b>Hypothesis</b> = a tentative, testable statement of relationship between variables. <b>Null (H₀)</b> = no relationship/difference; <b>Alternative (H₁)</b> = there is a relationship. <b>Type I error</b> = rejecting a true H₀ (α, level of significance). <b>Type II error</b> = accepting a false H₀ (β). Exploratory and historical research may not need a hypothesis.</p><p><b>Variables</b>: <b>Independent</b> (cause, manipulated), <b>Dependent</b> (effect, measured), <b>Intervening</b> (unobservable link, e.g. motivation), <b>Moderator</b> (changes strength of relation, e.g. gender), <b>Extraneous/confounding</b> (unwanted, to be controlled).</p><p><b>Sampling</b>: <b>Probability</b> — simple random (lottery, random numbers), systematic (every k-th), stratified (divide into strata, sample each), cluster (select whole groups), multistage. <b>Non-probability</b> — convenience/accidental, purposive/judgemental, quota, snowball (for hidden groups, e.g. drug users).</p>',
        hi: '<p><b>विधियाँ</b>:</p><ul><li><b>प्रायोगिक (Experimental)</b> — स्वतंत्र चर में हेरफेर, अन्य को नियंत्रित, आश्रित चर पर प्रभाव देखना; कारण-प्रभाव स्थापित करता है। नियंत्रित और प्रायोगिक समूह होते हैं।</li><li><b>वर्णनात्मक (सर्वेक्षण)</b> — वर्तमान में "क्या है" का वर्णन; प्रश्नावली, साक्षात्कार, अवलोकन। केस अध्ययन, सहसंबंधात्मक, विकासात्मक अध्ययन शामिल। कोई हेरफेर नहीं।</li><li><b>ऐतिहासिक (Historical)</b> — प्राथमिक स्रोतों (मूल दस्तावेज़, प्रत्यक्षदर्शी) और द्वितीयक स्रोतों से अतीत का अध्ययन। जाँच: <i>बाह्य आलोचना</i> (दस्तावेज़ असली है?) और <i>आंतरिक आलोचना</i> (सामग्री सटीक/विश्वसनीय है?)।</li><li><b>कार्योत्तर (Ex-post facto)</b> — प्रभाव हो जाने के बाद कारण का अध्ययन (हेरफेर संभव नहीं)।</li><li><b>गुणात्मक (Qualitative)</b> — शब्द, अर्थ, छोटा प्रतिदर्श, आगमनात्मक (नृवंशविज्ञान, घटनाविज्ञान, ग्राउंडेड थ्योरी, केस अध्ययन)।</li><li><b>मात्रात्मक (Quantitative)</b> — संख्याएँ, सांख्यिकी, बड़ा प्रतिदर्श, निगमनात्मक।</li></ul><p><b>शोध के चरण</b>: (1) समस्या की पहचान/परिभाषा → (2) साहित्य समीक्षा → (3) परिकल्पना निर्माण → (4) शोध अभिकल्प → (5) प्रतिचयन → (6) आँकड़ा संग्रह → (7) आँकड़ा विश्लेषण → (8) परिकल्पना परीक्षण / व्याख्या → (9) सामान्यीकरण और प्रतिवेदन लेखन।</p><p><b>परिकल्पना (Hypothesis)</b> = चरों के बीच संबंध का अस्थायी, परीक्षण-योग्य कथन। <b>शून्य (H₀)</b> = कोई संबंध/अंतर नहीं; <b>वैकल्पिक (H₁)</b> = संबंध है। <b>प्रकार I त्रुटि</b> = सत्य H₀ को अस्वीकार करना (α, सार्थकता स्तर)। <b>प्रकार II त्रुटि</b> = असत्य H₀ को स्वीकार करना (β)। अन्वेषणात्मक और ऐतिहासिक शोध में परिकल्पना आवश्यक नहीं भी हो सकती।</p><p><b>चर (Variables)</b>: <b>स्वतंत्र</b> (कारण, हेरफेर किया जाता है), <b>आश्रित</b> (प्रभाव, मापा जाता है), <b>मध्यवर्ती (Intervening)</b> (अप्रेक्षणीय कड़ी, जैसे प्रेरणा), <b>मध्यस्थ/नियामक (Moderator)</b> (संबंध की तीव्रता बदलता है, जैसे लिंग), <b>बाह्य/भ्रामक (Extraneous)</b> (अवांछित, नियंत्रित करना है)।</p><p><b>प्रतिचयन (Sampling)</b>: <b>संभाव्यता</b> — सरल यादृच्छिक (लॉटरी, यादृच्छिक संख्या), व्यवस्थित (हर k-वाँ), स्तरीकृत (स्तरों में बाँटकर प्रत्येक से), गुच्छ (पूरे समूह चुनना), बहुचरणीय। <b>असंभाव्यता</b> — सुविधाजनक/आकस्मिक, उद्देश्यपूर्ण/निर्णयात्मक, कोटा, स्नोबॉल (छिपे समूहों हेतु, जैसे नशा करने वाले)।</p>'
      },
      keyPoints: [
        { en: 'Only the experimental method can establish cause–effect relationships directly.', hi: 'केवल प्रायोगिक विधि ही कारण-प्रभाव संबंध सीधे स्थापित कर सकती है।' },
        { en: 'Historical research: external criticism = authenticity of source; internal criticism = credibility of content.', hi: 'ऐतिहासिक शोध: बाह्य आलोचना = स्रोत की प्रामाणिकता; आंतरिक आलोचना = सामग्री की विश्वसनीयता।' },
        { en: 'First step of research = identifying the problem; review of literature comes before hypothesis.', hi: 'शोध का पहला चरण = समस्या की पहचान; साहित्य समीक्षा परिकल्पना से पहले आती है।' },
        { en: 'Type I error = rejecting a true null hypothesis (α); Type II = accepting a false null (β).', hi: 'प्रकार I त्रुटि = सत्य शून्य परिकल्पना को अस्वीकार करना (α); प्रकार II = असत्य शून्य को स्वीकार करना (β)।' },
        { en: 'Independent variable = cause; dependent variable = effect.', hi: 'स्वतंत्र चर = कारण; आश्रित चर = प्रभाव।' },
        { en: 'Stratified sampling gives best representation of a heterogeneous population.', hi: 'विषमांगी जनसंख्या का सबसे अच्छा प्रतिनिधित्व स्तरीकृत प्रतिचयन देता है।' },
        { en: 'Snowball sampling = for hard-to-reach groups; it is non-probability.', hi: 'स्नोबॉल प्रतिचयन = कठिनाई से मिलने वाले समूहों हेतु; यह असंभाव्यता प्रतिचयन है।' },
        { en: 'Ex-post facto = after the fact; no manipulation of the independent variable.', hi: 'कार्योत्तर = घटना के बाद; स्वतंत्र चर में कोई हेरफेर नहीं।' }
      ],
      example: {
        en: 'Study: "Does the use of GIS-based lessons improve map skills of Class XI students?" Independent variable = teaching method (GIS vs traditional); dependent variable = map-skill score; extraneous = prior ability (controlled by matching). H₀: "There is no significant difference in map-skill scores between the two groups." Selecting schools by dividing the district into rural/urban strata and drawing randomly from each = stratified random sampling.',
        hi: 'अध्ययन: "क्या GIS-आधारित पाठ कक्षा XI के छात्रों के मानचित्र कौशल को सुधारते हैं?" स्वतंत्र चर = शिक्षण विधि (GIS बनाम पारंपरिक); आश्रित चर = मानचित्र-कौशल अंक; बाह्य चर = पूर्व योग्यता (मिलान द्वारा नियंत्रित)। H₀: "दोनों समूहों के मानचित्र-कौशल अंकों में कोई सार्थक अंतर नहीं है।" ज़िले को ग्रामीण/नगरीय स्तरों में बाँटकर प्रत्येक से यादृच्छिक विद्यालय चुनना = स्तरीकृत यादृच्छिक प्रतिचयन।'
      },
      table: {
        title: 'Sampling Techniques',
        head: ['Probability', 'How', 'Non-probability', 'How'],
        rows: [
          ['Simple random', 'Lottery / random numbers', 'Convenience', 'Whoever is easily available'],
          ['Systematic', 'Every k-th unit', 'Purposive', 'Researcher\'s judgement'],
          ['Stratified', 'Strata, then random from each', 'Quota', 'Fixed numbers per category, non-random'],
          ['Cluster', 'Whole groups at random', 'Snowball', 'Respondents refer others']
        ]
      },
      trick: {
        en: 'Steps: "Please Read How Designers Sample, Collect, Analyse, Interpret & Report" (Problem, Review, Hypothesis, Design, Sample, Collect, Analyse, Interpret, Report). Type I = "I reject the Innocent" (true H₀ rejected).',
        hi: 'चरण: "स-सा-प-अ-प्र-सं-वि-व्या-प्र" (समस्या, साहित्य, परिकल्पना, अभिकल्प, प्रतिचयन, संग्रह, विश्लेषण, व्याख्या, प्रतिवेदन)। प्रकार I = "निर्दोष को सज़ा" (सत्य H₀ अस्वीकार)।'
      },
      mindmap: {
        label: 'Methods & Process',
        children: [
          { label: 'Methods', children: [{ label: 'Experimental — cause-effect' }, { label: 'Descriptive — survey' }, { label: 'Historical — criticism' }, { label: 'Qualitative / Quantitative' }] },
          { label: 'Hypothesis', children: [{ label: 'H₀ / H₁' }, { label: 'Type I (α) / Type II (β)' }] },
          { label: 'Variables', children: [{ label: 'Independent' }, { label: 'Dependent' }, { label: 'Intervening, Moderator, Extraneous' }] },
          { label: 'Sampling', children: [{ label: 'Probability' }, { label: 'Non-probability' }] }
        ]
      },
      asked: {
        en: 'Arrange steps of research in correct order; match sampling type with description; "Type I error means…"; identify independent/dependent variable in a given study; external vs internal criticism.',
        hi: 'शोध के चरणों को सही क्रम में लगाना; प्रतिचयन प्रकार का विवरण से मिलान; "प्रकार I त्रुटि का अर्थ…"; दिए गए अध्ययन में स्वतंत्र/आश्रित चर पहचानना; बाह्य बनाम आंतरिक आलोचना।'
      }
    },
    {
      id: 'p2-t3',
      title: { en: 'Thesis & Article Writing, Referencing Styles and ICT in Research', hi: 'शोध-प्रबंध व लेख लेखन, संदर्भ शैलियाँ एवं शोध में ICT' },
      concept: {
        en: '<p><b>Thesis format</b>:</p><ul><li><b>Preliminary pages</b>: title page, declaration, supervisor\'s certificate, acknowledgement, table of contents, list of tables/figures, abbreviations, abstract.</li><li><b>Main body</b>: Introduction (problem, objectives, hypotheses) → Review of literature → Research methodology → Results/data analysis → Discussion → Summary & conclusion (with limitations, suggestions).</li><li><b>End matter</b>: References/Bibliography → Appendices (questionnaire, raw data) → Index (optional).</li></ul><p><b>Research article</b>: <b>IMRaD</b> = Introduction, Methods, Results and Discussion, preceded by title, abstract (usually 150–250 words) and keywords, followed by references. <b>Abstract</b> = short summary of the whole work, written last but placed first.</p><p><b>References vs Bibliography</b>: references = only works cited in the text; bibliography = all works consulted (cited or not).</p><p><b>Referencing styles</b>:</p><ul><li><b>APA</b> (American Psychological Association, 7th ed.) — social sciences, education, psychology. Author–date. In-text: (Singh, 2019). List: Singh, S. (2019). <i>Geomorphology</i>. Prayag Pustak Bhawan.</li><li><b>MLA</b> (Modern Language Association, 9th ed.) — humanities, literature. Author–page. In-text: (Singh 45). List: Singh, Savindra. <i>Geomorphology</i>. Prayag Pustak Bhawan, 2019. Final list is called "Works Cited".</li><li><b>Chicago</b> — history; footnotes/endnotes or author–date. <b>Harvard</b> — author–date. <b>Vancouver</b> — numbered, medicine.</li></ul><p>Latin terms: <i>ibid.</i> = same source as just before; <i>op. cit.</i> = work already cited; <i>et al.</i> = and others; <i>loc. cit.</i> = same place already cited.</p><p><b>ICT in research</b>: literature search (Google Scholar, Shodhganga, Shodhgangotri, INFLIBNET N-LIST, e-ShodhSindhu), reference managers (Mendeley, Zotero, EndNote), statistical analysis (SPSS, R, Python, MS Excel), qualitative analysis (NVivo, ATLAS.ti), plagiarism checking (Turnitin, URKUND/Ouriginal; UGC provides DrillBit under ShodhShuddhi), GIS (QGIS, ArcGIS), online surveys (Google Forms). Metrics: <b>Impact factor</b> (Eugene Garfield; journal level), <b>h-index</b> (J.E. Hirsch; author level), <b>i10-index</b> (Google Scholar; papers with ≥10 citations). <b>UGC-CARE</b> list identifies quality journals.</p>',
        hi: '<p><b>शोध-प्रबंध (Thesis) का प्रारूप</b>:</p><ul><li><b>प्रारंभिक पृष्ठ</b>: शीर्षक पृष्ठ, घोषणा-पत्र, पर्यवेक्षक प्रमाण-पत्र, आभार, विषय-सूची, तालिकाओं/चित्रों की सूची, संक्षिप्ताक्षर, सार।</li><li><b>मुख्य भाग</b>: प्रस्तावना (समस्या, उद्देश्य, परिकल्पनाएँ) → साहित्य समीक्षा → शोध प्रविधि → परिणाम/आँकड़ा विश्लेषण → विवेचना → सारांश व निष्कर्ष (सीमाएँ, सुझाव सहित)।</li><li><b>अंतिम भाग</b>: संदर्भ/ग्रंथसूची → परिशिष्ट (प्रश्नावली, कच्चे आँकड़े) → अनुक्रमणिका (वैकल्पिक)।</li></ul><p><b>शोध लेख</b>: <b>IMRaD</b> = प्रस्तावना (Introduction), विधि (Methods), परिणाम (Results) और (and) विवेचना (Discussion); इससे पहले शीर्षक, सार (सामान्यतः 150–250 शब्द) और मुख्य शब्द, बाद में संदर्भ। <b>सार (Abstract)</b> = पूरे कार्य का संक्षिप्त सारांश, अंत में लिखा जाता है पर सबसे पहले रखा जाता है।</p><p><b>संदर्भ बनाम ग्रंथसूची</b>: संदर्भ (References) = केवल पाठ में उद्धृत कृतियाँ; ग्रंथसूची (Bibliography) = पढ़ी गई सभी कृतियाँ (उद्धृत हों या नहीं)।</p><p><b>संदर्भ शैलियाँ</b>:</p><ul><li><b>APA</b> (अमेरिकन साइकोलॉजिकल एसोसिएशन, 7वाँ संस्करण) — सामाजिक विज्ञान, शिक्षा, मनोविज्ञान। लेखक–वर्ष। पाठ में: (Singh, 2019)। सूची: Singh, S. (2019). <i>Geomorphology</i>. Prayag Pustak Bhawan.</li><li><b>MLA</b> (मॉडर्न लैंग्वेज एसोसिएशन, 9वाँ संस्करण) — मानविकी, साहित्य। लेखक–पृष्ठ। पाठ में: (Singh 45)। सूची: Singh, Savindra. <i>Geomorphology</i>. Prayag Pustak Bhawan, 2019. अंतिम सूची "Works Cited" कहलाती है।</li><li><b>शिकागो</b> — इतिहास; पादटिप्पणी/अंतटिप्पणी या लेखक–वर्ष। <b>हार्वर्ड</b> — लेखक–वर्ष। <b>वैंकूवर</b> — क्रमांकित, चिकित्सा।</li></ul><p>लैटिन शब्द: <i>ibid.</i> = ठीक पिछला स्रोत; <i>op. cit.</i> = पहले उद्धृत कृति; <i>et al.</i> = और अन्य; <i>loc. cit.</i> = पहले उद्धृत वही स्थान।</p><p><b>शोध में ICT</b>: साहित्य खोज (Google Scholar, शोधगंगा, शोधगंगोत्री, INFLIBNET N-LIST, e-ShodhSindhu), संदर्भ प्रबंधक (Mendeley, Zotero, EndNote), सांख्यिकीय विश्लेषण (SPSS, R, Python, MS Excel), गुणात्मक विश्लेषण (NVivo, ATLAS.ti), साहित्यिक चोरी जाँच (Turnitin, URKUND/Ouriginal; UGC शोधशुद्धि के अंतर्गत DrillBit देता है), GIS (QGIS, ArcGIS), ऑनलाइन सर्वेक्षण (Google Forms)। मापक: <b>इम्पैक्ट फ़ैक्टर</b> (यूजीन गारफ़ील्ड; पत्रिका स्तर), <b>h-index</b> (जे.ई. हर्श; लेखक स्तर), <b>i10-index</b> (Google Scholar; ≥10 उद्धरण वाले शोध-पत्र)। <b>UGC-CARE</b> सूची गुणवत्तापूर्ण पत्रिकाएँ पहचानती है।</p>'
      },
      keyPoints: [
        { en: 'Thesis order: Preliminary pages → Introduction → Review of literature → Methodology → Results → Discussion → Conclusion → References → Appendices.', hi: 'शोध-प्रबंध क्रम: प्रारंभिक पृष्ठ → प्रस्तावना → साहित्य समीक्षा → प्रविधि → परिणाम → विवेचना → निष्कर्ष → संदर्भ → परिशिष्ट।' },
        { en: 'Article structure = IMRaD; abstract is written last but placed first.', hi: 'लेख संरचना = IMRaD; सार अंत में लिखा जाता है पर पहले रखा जाता है।' },
        { en: 'APA = author–date (Singh, 2019), social sciences; MLA = author–page (Singh 45), humanities, list called "Works Cited".', hi: 'APA = लेखक–वर्ष (Singh, 2019), सामाजिक विज्ञान; MLA = लेखक–पृष्ठ (Singh 45), मानविकी, सूची "Works Cited" कहलाती है।' },
        { en: 'Ibid. = same source immediately preceding; op. cit. = work cited earlier.', hi: 'Ibid. = ठीक पिछला स्रोत; op. cit. = पहले उद्धृत कृति।' },
        { en: 'Impact factor = journal metric (Garfield); h-index = author metric (Hirsch).', hi: 'इम्पैक्ट फ़ैक्टर = पत्रिका मापक (गारफ़ील्ड); h-index = लेखक मापक (हर्श)।' },
        { en: 'Shodhganga = full theses; Shodhgangotri = synopses/research proposals (both INFLIBNET).', hi: 'शोधगंगा = पूर्ण शोध-प्रबंध; शोधगंगोत्री = सारांश/शोध प्रस्ताव (दोनों INFLIBNET)।' },
        { en: 'Mendeley, Zotero, EndNote = reference managers; SPSS, R = statistics; NVivo = qualitative.', hi: 'Mendeley, Zotero, EndNote = संदर्भ प्रबंधक; SPSS, R = सांख्यिकी; NVivo = गुणात्मक।' }
      ],
      example: {
        en: 'For your MSc dissertation on groundwater decline in a district: download earlier theses from Shodhganga, store references in Zotero (it formats APA automatically), run a trend test in R or SPSS, map wells in QGIS, and check similarity through the university\'s DrillBit account before submission.',
        hi: 'किसी ज़िले में भूजल गिरावट पर आपके MSc लघु शोध के लिए: शोधगंगा से पुराने शोध-प्रबंध डाउनलोड करें, संदर्भ Zotero में रखें (यह स्वतः APA प्रारूप बनाता है), R या SPSS में प्रवृत्ति परीक्षण चलाएँ, QGIS में कुओं का मानचित्र बनाएँ, और जमा करने से पहले विश्वविद्यालय के DrillBit खाते से समानता जाँचें।'
      },
      table: {
        title: 'APA vs MLA',
        head: ['Feature', 'APA (7th)', 'MLA (9th)'],
        rows: [
          ['Field', 'Social sciences, education', 'Humanities, literature'],
          ['In-text', '(Author, Year)', '(Author Page)'],
          ['List title', 'References', 'Works Cited'],
          ['Author name in list', 'Surname, Initials.', 'Surname, Full first name.'],
          ['Year position', 'Right after author', 'Near the end']
        ]
      },
      trick: {
        en: 'APA = "A Particular Age" → year comes first after author. MLA = "My Literature Article" → humanities, page number. IMRaD = "I Must Read and Discuss".',
        hi: 'APA = वर्ष लेखक के तुरंत बाद ("A = Age")। MLA = साहित्य, पृष्ठ संख्या। IMRaD = "प्र-वि-प-वि" (प्रस्तावना, विधि, परिणाम, विवेचना)।'
      },
      mindmap: {
        label: 'Writing & ICT',
        children: [
          { label: 'Thesis', children: [{ label: 'Preliminary' }, { label: 'Main body' }, { label: 'End matter' }] },
          { label: 'Article', children: [{ label: 'Abstract, Keywords' }, { label: 'IMRaD' }] },
          { label: 'Styles', children: [{ label: 'APA — author-date' }, { label: 'MLA — author-page' }, { label: 'Chicago — footnotes' }] },
          { label: 'ICT', children: [{ label: 'Shodhganga' }, { label: 'Zotero/Mendeley' }, { label: 'SPSS/R' }, { label: 'Turnitin/DrillBit' }] }
        ]
      },
      asked: {
        en: 'Arrange chapters of a thesis in sequence; identify which reference is in APA vs MLA; "the term ibid. means…"; match ICT tools with purpose; "h-index measures…".',
        hi: 'शोध-प्रबंध के अध्यायों को क्रम में लगाना; पहचानना कि कौन-सा संदर्भ APA है और कौन MLA; "ibid. का अर्थ…"; ICT उपकरणों का उद्देश्य से मिलान; "h-index क्या मापता है…"।'
      }
    },
    {
      id: 'p2-t4',
      title: { en: 'Research Ethics & UGC Plagiarism Regulations 2018', hi: 'शोध नैतिकता एवं UGC साहित्यिक चोरी विनियम 2018' },
      concept: {
        en: '<p><b>Research ethics</b> — principles: honesty, objectivity, integrity, openness, respect for intellectual property, confidentiality, responsible publication, social responsibility, non-discrimination, protection of human subjects.</p><p><b>With human participants</b>: <b>informed consent</b> (voluntary, after knowing purpose and risks), right to withdraw, <b>anonymity</b> (identity not known even to researcher) and <b>confidentiality</b> (identity known to researcher but not disclosed), no harm, no deception (or debriefing afterwards). Approval from an Institutional Ethics Committee.</p><p><b>Research misconduct — FFP</b>: <b>Fabrication</b> (making up data), <b>Falsification</b> (manipulating/altering data), <b>Plagiarism</b> (using others\' work without credit). Others: self-plagiarism (re-using your own published work without citing), duplicate publication, salami slicing (splitting one study into many small papers), gift/ghost authorship, publishing in predatory journals.</p><p><b>UGC (Promotion of Academic Integrity and Prevention of Plagiarism in HEIs) Regulations, 2018</b> — levels of similarity (for students\' theses/dissertations):</p><ul><li><b>Level 0</b>: up to 10% — minor, no penalty.</li><li><b>Level 1</b>: above 10% to 40% — submit revised script within <b>6 months</b>.</li><li><b>Level 2</b>: above 40% to 60% — debarred from submitting revised script for <b>1 year</b>.</li><li><b>Level 3</b>: above 60% — <b>registration cancelled</b>.</li></ul><p>For faculty (academic publications), penalties rise with level: Level 1 — withdraw manuscript; Level 2 — withdraw + no annual increment for 1 year + not allowed to supervise for 2 years; Level 3 — withdraw + no increment for 2 years + no supervision for 3 years. Repeat Level 3 offence can lead to suspension/termination.</p><p><b>Excluded</b> from similarity: quoted work with permission/citation, references/bibliography, table of contents, preface, acknowledgements, generic terms, laws, standard symbols and equations, common knowledge. Institutions have an <b>Academic Integrity Panel (AIP)</b> and a Departmental Academic Integrity Panel (DAIP).</p>',
        hi: '<p><b>शोध नैतिकता</b> — सिद्धांत: ईमानदारी, वस्तुनिष्ठता, सत्यनिष्ठा, खुलापन, बौद्धिक संपदा का सम्मान, गोपनीयता, उत्तरदायी प्रकाशन, सामाजिक दायित्व, भेदभाव-रहितता, मानव प्रतिभागियों की सुरक्षा।</p><p><b>मानव प्रतिभागियों के साथ</b>: <b>सूचित सहमति (Informed consent)</b> (उद्देश्य और जोखिम जानकर स्वैच्छिक), हटने का अधिकार, <b>अनामता (Anonymity)</b> (पहचान शोधकर्ता को भी ज्ञात नहीं) और <b>गोपनीयता (Confidentiality)</b> (पहचान शोधकर्ता को ज्ञात पर प्रकट नहीं), कोई हानि नहीं, कोई छल नहीं (या बाद में स्पष्टीकरण)। संस्थागत नैतिकता समिति से अनुमोदन।</p><p><b>शोध कदाचार — FFP</b>: <b>मनगढ़ंत (Fabrication)</b> (आँकड़े गढ़ना), <b>मिथ्याकरण (Falsification)</b> (आँकड़ों में हेरफेर/बदलाव), <b>साहित्यिक चोरी (Plagiarism)</b> (बिना श्रेय दिए दूसरों का कार्य उपयोग करना)। अन्य: स्व-साहित्यिक चोरी (अपना प्रकाशित कार्य बिना उद्धरण दोबारा उपयोग), दोहरा प्रकाशन, सलामी स्लाइसिंग (एक अध्ययन को कई छोटे शोध-पत्रों में बाँटना), उपहार/छाया लेखकत्व, शिकारी (predatory) पत्रिकाओं में प्रकाशन।</p><p><b>UGC (उच्च शिक्षण संस्थानों में शैक्षणिक सत्यनिष्ठा का संवर्धन और साहित्यिक चोरी की रोकथाम) विनियम, 2018</b> — समानता के स्तर (छात्रों के शोध-प्रबंध/लघु शोध हेतु):</p><ul><li><b>स्तर 0</b>: 10% तक — मामूली, कोई दंड नहीं।</li><li><b>स्तर 1</b>: 10% से अधिक 40% तक — <b>6 माह</b> में संशोधित प्रति जमा करें।</li><li><b>स्तर 2</b>: 40% से अधिक 60% तक — <b>1 वर्ष</b> तक संशोधित प्रति जमा करने से वंचित।</li><li><b>स्तर 3</b>: 60% से अधिक — <b>पंजीकरण रद्द</b>।</li></ul><p>शिक्षकों (शैक्षणिक प्रकाशन) के लिए दंड स्तर के साथ बढ़ता है: स्तर 1 — पांडुलिपि वापस; स्तर 2 — वापस + 1 वर्ष वार्षिक वेतन-वृद्धि नहीं + 2 वर्ष शोध-निर्देशन नहीं; स्तर 3 — वापस + 2 वर्ष वेतन-वृद्धि नहीं + 3 वर्ष निर्देशन नहीं। स्तर 3 की पुनरावृत्ति पर निलंबन/सेवा-समाप्ति हो सकती है।</p><p>समानता से <b>बाहर</b>: अनुमति/उद्धरण सहित उद्धृत कार्य, संदर्भ/ग्रंथसूची, विषय-सूची, प्राक्कथन, आभार, सामान्य शब्द, कानून, मानक प्रतीक और समीकरण, सामान्य ज्ञान। संस्थानों में <b>शैक्षणिक सत्यनिष्ठा पैनल (AIP)</b> और विभागीय शैक्षणिक सत्यनिष्ठा पैनल (DAIP) होते हैं।</p>'
      },
      keyPoints: [
        { en: 'UGC 2018: Level 0 ≤10%; Level 1 >10–40%; Level 2 >40–60%; Level 3 >60%.', hi: 'UGC 2018: स्तर 0 ≤10%; स्तर 1 >10–40%; स्तर 2 >40–60%; स्तर 3 >60%।' },
        { en: 'Student penalties: Level 1 — revise within 6 months; Level 2 — debarred 1 year; Level 3 — registration cancelled.', hi: 'छात्र दंड: स्तर 1 — 6 माह में संशोधन; स्तर 2 — 1 वर्ष वंचित; स्तर 3 — पंजीकरण रद्द।' },
        { en: 'FFP = Fabrication, Falsification, Plagiarism — the three main forms of research misconduct.', hi: 'FFP = मनगढ़ंत, मिथ्याकरण, साहित्यिक चोरी — शोध कदाचार के तीन मुख्य रूप।' },
        { en: 'Fabrication = inventing data; Falsification = altering real data.', hi: 'मनगढ़ंत = आँकड़े गढ़ना; मिथ्याकरण = वास्तविक आँकड़ों में बदलाव।' },
        { en: 'Anonymity: even researcher does not know identity; confidentiality: researcher knows but does not reveal.', hi: 'अनामता: शोधकर्ता को भी पहचान ज्ञात नहीं; गोपनीयता: शोधकर्ता जानता है पर प्रकट नहीं करता।' },
        { en: 'References, bibliography, acknowledgements, common knowledge, generic terms are excluded from similarity checks.', hi: 'संदर्भ, ग्रंथसूची, आभार, सामान्य ज्ञान, सामान्य शब्द समानता जाँच से बाहर हैं।' },
        { en: 'Re-using your own published text without citation = self-plagiarism (still misconduct).', hi: 'बिना उद्धरण अपना प्रकाशित पाठ दोबारा उपयोग = स्व-साहित्यिक चोरी (यह भी कदाचार)।' }
      ],
      example: {
        en: 'A PhD scholar\'s thesis shows 47% similarity after excluding references — this is Level 2, so she is debarred from submitting a revised script for one year. If it were 25%, it would be Level 1 and she would have to submit a revised thesis within six months.',
        hi: 'एक PhD शोधार्थी के शोध-प्रबंध में संदर्भ हटाने के बाद 47% समानता मिलती है — यह स्तर 2 है, इसलिए वह एक वर्ष तक संशोधित प्रति जमा नहीं कर सकती। यदि 25% होती तो स्तर 1 होता और छह माह में संशोधित शोध-प्रबंध जमा करना होता।'
      },
      table: {
        title: 'UGC Regulations 2018 — Plagiarism Levels (students)',
        head: ['Level', 'Similarity', 'Penalty'],
        rows: [
          ['Level 0', 'Up to 10%', 'No penalty'],
          ['Level 1', '>10% to 40%', 'Revised script within 6 months'],
          ['Level 2', '>40% to 60%', 'Debarred from submitting revised script for 1 year'],
          ['Level 3', 'Above 60%', 'Registration cancelled']
        ]
      },
      trick: {
        en: 'Numbers "10–40–60" and penalties "0 – 6 months – 1 year – cancel". Think of a cricket score: 10, 40, 60 → out!',
        hi: 'संख्याएँ "10–40–60" और दंड "कुछ नहीं – 6 माह – 1 वर्ष – रद्द"। जैसे क्रिकेट स्कोर: 10, 40, 60 → आउट!'
      },
      mindmap: {
        label: 'Research Ethics',
        children: [
          { label: 'Participants', children: [{ label: 'Informed consent' }, { label: 'Anonymity' }, { label: 'Confidentiality' }] },
          { label: 'Misconduct (FFP)', children: [{ label: 'Fabrication' }, { label: 'Falsification' }, { label: 'Plagiarism' }] },
          { label: 'UGC 2018', children: [{ label: 'L0 ≤10%' }, { label: 'L1 10–40%' }, { label: 'L2 40–60%' }, { label: 'L3 >60%' }] }
        ]
      },
      asked: {
        en: 'Match similarity range with level/penalty; "which is NOT excluded from similarity check"; statement sets on ethical practice; distinguish fabrication vs falsification.',
        hi: 'समानता सीमा का स्तर/दंड से मिलान; "कौन-सा समानता जाँच से बाहर नहीं है"; नैतिक व्यवहार पर कथन-समूह; मनगढ़ंत बनाम मिथ्याकरण में अंतर।'
      }
    }
  ]
});

window.NETDATA.questions.push(
  {
    id: 'p2-q1', unit: 'p2', topic: 'p2-t1', kind: 'pyq',
    q: { en: 'A teacher conducts a study to find out why students in her own class are frequently absent and tries out a solution to reduce absenteeism. This is an example of:', hi: 'एक शिक्षिका यह जानने के लिए अध्ययन करती है कि उसकी अपनी कक्षा के छात्र बार-बार अनुपस्थित क्यों रहते हैं और अनुपस्थिति घटाने हेतु एक समाधान आज़माती है। यह किसका उदाहरण है?' },
    options: [{ en: 'Fundamental research', hi: 'मौलिक शोध' }, { en: 'Action research', hi: 'क्रियात्मक शोध' }, { en: 'Historical research', hi: 'ऐतिहासिक शोध' }, { en: 'Ex-post facto research', hi: 'कार्योत्तर शोध' }],
    answer: 1,
    explain: { en: 'A practitioner solving her own immediate, local problem and improving practice = action research. Fundamental research builds theory; historical research studies the past; ex-post facto studies causes after effects without trying any solution.', hi: 'व्यवहारकर्ता द्वारा अपनी तात्कालिक, स्थानीय समस्या हल करना और कार्य सुधारना = क्रियात्मक शोध। मौलिक शोध सिद्धांत बनाता है; ऐतिहासिक शोध अतीत का अध्ययन करता है; कार्योत्तर शोध बिना समाधान आज़माए प्रभाव के बाद कारण खोजता है।' }
  },
  {
    id: 'p2-q2', unit: 'p2', topic: 'p2-t1', kind: 'pyq',
    q: { en: 'Which of the following are features of the positivist paradigm?<br>(a) Reality is objective and measurable<br>(b) Knowledge is socially constructed<br>(c) Use of quantitative methods<br>(d) Value-free research<br>(e) Emphasis on subjective meanings<br>Choose the correct answer:', hi: 'निम्न में से कौन-सी प्रत्यक्षवादी प्रतिमान की विशेषताएँ हैं?<br>(a) वास्तविकता वस्तुनिष्ठ और मापनीय है<br>(b) ज्ञान सामाजिक रूप से निर्मित है<br>(c) मात्रात्मक विधियों का उपयोग<br>(d) मूल्य-मुक्त शोध<br>(e) व्यक्तिपरक अर्थों पर बल<br>सही उत्तर चुनिए:' },
    options: ['(a), (b), (c) only', '(b), (c), (e) only', '(a), (c), (d) only', '(c), (d), (e) only'],
    answer: 2,
    explain: { en: 'Positivism (Comte): objective reality (a), quantitative methods (c), value-free (d). Social construction (b) and subjective meanings (e) belong to interpretivism/constructivism.', hi: 'प्रत्यक्षवाद (कॉम्ट): वस्तुनिष्ठ वास्तविकता (a), मात्रात्मक विधियाँ (c), मूल्य-मुक्त (d)। सामाजिक निर्माण (b) और व्यक्तिपरक अर्थ (e) व्याख्यावाद/रचनावाद के हैं।' }
  },
  {
    id: 'p2-q3', unit: 'p2', topic: 'p2-t1', kind: 'practice',
    q: { en: 'The principle of "falsifiability" as the mark of a scientific theory, central to post-positivism, was proposed by:', hi: 'वैज्ञानिक सिद्धांत की पहचान के रूप में "मिथ्याकरणीयता" का सिद्धांत, जो उत्तर-प्रत्यक्षवाद का केंद्र है, किसने प्रस्तुत किया?' },
    options: [{ en: 'Auguste Comte', hi: 'ऑगस्ट कॉम्ट' }, { en: 'Max Weber', hi: 'मैक्स वेबर' }, { en: 'Thomas Kuhn', hi: 'थॉमस कुन' }, { en: 'Karl Popper', hi: 'कार्ल पॉपर' }],
    answer: 3,
    explain: { en: 'Karl Popper argued theories can never be proved, only falsified. Comte founded positivism; Weber gave Verstehen (interpretive understanding); Kuhn is known for paradigm shifts.', hi: 'कार्ल पॉपर ने कहा कि सिद्धांत कभी सिद्ध नहीं होते, केवल मिथ्या सिद्ध हो सकते हैं। कॉम्ट ने प्रत्यक्षवाद दिया; वेबर ने Verstehen (व्याख्यात्मक बोध); कुन प्रतिमान परिवर्तन (paradigm shift) के लिए जाने जाते हैं।' }
  },
  {
    id: 'p2-q4', unit: 'p2', topic: 'p2-t2', kind: 'pyq',
    q: { en: 'Arrange the following steps of research in the correct sequence:<br>(a) Formulation of hypothesis<br>(b) Identification of the problem<br>(c) Data collection<br>(d) Review of literature<br>(e) Data analysis and interpretation', hi: 'शोध के निम्नलिखित चरणों को सही क्रम में लगाइए:<br>(a) परिकल्पना निर्माण<br>(b) समस्या की पहचान<br>(c) आँकड़ा संग्रह<br>(d) साहित्य समीक्षा<br>(e) आँकड़ा विश्लेषण और व्याख्या' },
    options: ['(b), (d), (a), (c), (e)', '(b), (a), (d), (c), (e)', '(d), (b), (a), (c), (e)', '(b), (d), (c), (a), (e)'],
    answer: 0,
    explain: { en: 'Problem → literature review → hypothesis → data collection → analysis. Hypothesis needs the literature first (so option 2 is wrong); literature review needs a problem area (option 3 wrong); hypothesis must come before data collection (option 4 wrong).', hi: 'समस्या → साहित्य समीक्षा → परिकल्पना → आँकड़ा संग्रह → विश्लेषण। परिकल्पना से पहले साहित्य चाहिए (विकल्प 2 गलत); साहित्य समीक्षा के लिए समस्या क्षेत्र चाहिए (विकल्प 3 गलत); परिकल्पना आँकड़ा संग्रह से पहले आती है (विकल्प 4 गलत)।' }
  },
  {
    id: 'p2-q5', unit: 'p2', topic: 'p2-t2', kind: 'pyq',
    q: { en: 'A Type I error occurs when the researcher:', hi: 'प्रकार I त्रुटि (Type I error) तब होती है जब शोधकर्ता:' },
    options: [
      { en: 'Accepts a false null hypothesis', hi: 'असत्य शून्य परिकल्पना को स्वीकार करता है' },
      { en: 'Accepts a true null hypothesis', hi: 'सत्य शून्य परिकल्पना को स्वीकार करता है' },
      { en: 'Rejects a true null hypothesis', hi: 'सत्य शून्य परिकल्पना को अस्वीकार करता है' },
      { en: 'Rejects a false null hypothesis', hi: 'असत्य शून्य परिकल्पना को अस्वीकार करता है' }
    ],
    answer: 2,
    explain: { en: 'Type I error = rejecting a true H₀ (its probability is α, the level of significance). Accepting a false H₀ is Type II error. Accepting a true H₀ and rejecting a false H₀ are correct decisions.', hi: 'प्रकार I त्रुटि = सत्य H₀ को अस्वीकार करना (इसकी प्रायिकता α, सार्थकता स्तर)। असत्य H₀ स्वीकार करना प्रकार II त्रुटि है। सत्य H₀ स्वीकार करना और असत्य H₀ अस्वीकार करना सही निर्णय हैं।' }
  },
  {
    id: 'p2-q6', unit: 'p2', topic: 'p2-t2', kind: 'pyq',
    q: { en: 'Match List-I (Sampling) with List-II (Description):<br>A. Stratified sampling<br>B. Snowball sampling<br>C. Systematic sampling<br>D. Quota sampling<br><br>I. Every k-th unit selected from a list<br>II. Respondents refer other respondents<br>III. Population divided into homogeneous groups, random selection from each<br>IV. Fixed numbers from each category chosen non-randomly', hi: 'सूची-I (प्रतिचयन) को सूची-II (विवरण) से मिलाइए:<br>A. स्तरीकृत प्रतिचयन<br>B. स्नोबॉल प्रतिचयन<br>C. व्यवस्थित प्रतिचयन<br>D. कोटा प्रतिचयन<br><br>I. सूची से हर k-वीं इकाई का चयन<br>II. उत्तरदाता अन्य उत्तरदाताओं का संदर्भ देते हैं<br>III. जनसंख्या को समांगी समूहों में बाँटकर प्रत्येक से यादृच्छिक चयन<br>IV. प्रत्येक श्रेणी से निश्चित संख्या का गैर-यादृच्छिक चयन' },
    options: ['A-III, B-I, C-II, D-IV', 'A-IV, B-II, C-I, D-III', 'A-I, B-II, C-III, D-IV', 'A-III, B-II, C-I, D-IV'],
    answer: 3,
    explain: { en: 'Stratified = strata + random (III); Snowball = referrals (II); Systematic = every k-th (I); Quota = fixed numbers, non-random (IV). Option 2 confuses stratified with quota — the key difference is random vs non-random selection within groups.', hi: 'स्तरीकृत = स्तर + यादृच्छिक (III); स्नोबॉल = संदर्भ (II); व्यवस्थित = हर k-वीं (I); कोटा = निश्चित संख्या, गैर-यादृच्छिक (IV)। विकल्प 2 स्तरीकृत और कोटा को भ्रमित करता है — मुख्य अंतर समूह के भीतर यादृच्छिक बनाम गैर-यादृच्छिक चयन है।' }
  },
  {
    id: 'p2-q7', unit: 'p2', topic: 'p2-t2', kind: 'practice',
    q: { en: 'In a study on "Effect of irrigation on crop yield", crop yield is the:', hi: '"सिंचाई का फसल उपज पर प्रभाव" अध्ययन में फसल उपज है:' },
    options: [{ en: 'Dependent variable', hi: 'आश्रित चर' }, { en: 'Independent variable', hi: 'स्वतंत्र चर' }, { en: 'Moderator variable', hi: 'मध्यस्थ (नियामक) चर' }, { en: 'Extraneous variable', hi: 'बाह्य चर' }],
    answer: 0,
    explain: { en: 'Crop yield is the effect being measured = dependent variable. Irrigation is the cause = independent. A moderator (e.g. soil type) changes the strength of the relation; extraneous variables are unwanted influences to be controlled.', hi: 'फसल उपज मापा जाने वाला प्रभाव है = आश्रित चर। सिंचाई कारण है = स्वतंत्र। मध्यस्थ चर (जैसे मृदा प्रकार) संबंध की तीव्रता बदलता है; बाह्य चर अवांछित प्रभाव हैं जिन्हें नियंत्रित करना होता है।' }
  },
  {
    id: 'p2-q8', unit: 'p2', topic: 'p2-t2', kind: 'practice',
    q: { en: 'In historical research, checking whether a document is genuine (not forged) is called:', hi: 'ऐतिहासिक शोध में यह जाँचना कि दस्तावेज़ असली है (जाली नहीं), क्या कहलाता है?' },
    options: [{ en: 'Internal criticism', hi: 'आंतरिक आलोचना' }, { en: 'Content analysis', hi: 'विषयवस्तु विश्लेषण' }, { en: 'External criticism', hi: 'बाह्य आलोचना' }, { en: 'Triangulation', hi: 'त्रिकोणीकरण' }],
    answer: 2,
    explain: { en: 'External criticism tests the authenticity of the source itself. Internal criticism tests whether the content is accurate and credible. Content analysis and triangulation are general techniques, not the name for authenticity checking.', hi: 'बाह्य आलोचना स्रोत की प्रामाणिकता जाँचती है। आंतरिक आलोचना जाँचती है कि सामग्री सटीक और विश्वसनीय है या नहीं। विषयवस्तु विश्लेषण और त्रिकोणीकरण सामान्य तकनीकें हैं, प्रामाणिकता जाँच का नाम नहीं।' }
  },
  {
    id: 'p2-q9', unit: 'p2', topic: 'p2-t3', kind: 'pyq',
    q: { en: 'Which of the following reference entries is written in APA style?', hi: 'निम्न में से कौन-सी संदर्भ प्रविष्टि APA शैली में लिखी है?' },
    options: [
      'Singh, Savindra. Geomorphology. Prayag Pustak Bhawan, 2019.',
      'Singh, S. (2019). Geomorphology. Prayag Pustak Bhawan.',
      'Geomorphology, Singh S., 2019, Prayag Pustak Bhawan.',
      '1. S. Singh, Geomorphology (Prayag Pustak Bhawan, 2019), 45.'
    ],
    answer: 1,
    explain: { en: 'APA puts surname + initials, then year in brackets right after the author. Option 1 is MLA (full first name, year at end). Option 3 follows no standard style. Option 4 is a Chicago-style footnote.', hi: 'APA में उपनाम + आद्याक्षर, फिर लेखक के तुरंत बाद कोष्ठक में वर्ष आता है। विकल्प 1 MLA है (पूरा प्रथम नाम, वर्ष अंत में)। विकल्प 3 किसी मानक शैली में नहीं है। विकल्प 4 शिकागो शैली की पादटिप्पणी है।' }
  },
  {
    id: 'p2-q10', unit: 'p2', topic: 'p2-t3', kind: 'pyq',
    q: { en: 'Arrange the following parts of a thesis in the order they appear:<br>(a) Review of literature<br>(b) Appendices<br>(c) Abstract<br>(d) Research methodology<br>(e) Bibliography', hi: 'शोध-प्रबंध के निम्नलिखित भागों को उनके आने के क्रम में लगाइए:<br>(a) साहित्य समीक्षा<br>(b) परिशिष्ट<br>(c) सार<br>(d) शोध प्रविधि<br>(e) ग्रंथसूची' },
    options: ['(a), (c), (d), (e), (b)', '(c), (d), (a), (e), (b)', '(c), (a), (d), (b), (e)', '(c), (a), (d), (e), (b)'],
    answer: 3,
    explain: { en: 'Abstract (preliminary pages) → literature review → methodology → bibliography → appendices. Option 3 puts appendices before bibliography; option 2 puts methodology before the literature review; option 1 starts with the review instead of the abstract.', hi: 'सार (प्रारंभिक पृष्ठ) → साहित्य समीक्षा → प्रविधि → ग्रंथसूची → परिशिष्ट। विकल्प 3 में परिशिष्ट ग्रंथसूची से पहले है; विकल्प 2 में प्रविधि साहित्य समीक्षा से पहले; विकल्प 1 सार के बजाय समीक्षा से शुरू होता है।' }
  },
  {
    id: 'p2-q11', unit: 'p2', topic: 'p2-t3', kind: 'practice',
    q: { en: 'Match List-I (Tool) with List-II (Use):<br>A. Zotero<br>B. SPSS<br>C. Turnitin<br>D. Shodhganga<br><br>I. Plagiarism detection<br>II. Statistical analysis<br>III. Repository of Indian theses<br>IV. Reference management', hi: 'सूची-I (उपकरण) को सूची-II (उपयोग) से मिलाइए:<br>A. Zotero<br>B. SPSS<br>C. Turnitin<br>D. शोधगंगा<br><br>I. साहित्यिक चोरी की पहचान<br>II. सांख्यिकीय विश्लेषण<br>III. भारतीय शोध-प्रबंधों का भंडार<br>IV. संदर्भ प्रबंधन' },
    options: ['A-IV, B-II, C-I, D-III', 'A-II, B-IV, C-I, D-III', 'A-IV, B-I, C-II, D-III', 'A-III, B-II, C-I, D-IV'],
    answer: 0,
    explain: { en: 'Zotero = reference manager (IV); SPSS = statistics (II); Turnitin = plagiarism check (I); Shodhganga = theses repository (III). The others swap SPSS/Zotero, SPSS/Turnitin or Zotero/Shodhganga.', hi: 'Zotero = संदर्भ प्रबंधक (IV); SPSS = सांख्यिकी (II); Turnitin = साहित्यिक चोरी जाँच (I); शोधगंगा = शोध-प्रबंध भंडार (III)। अन्य विकल्पों में SPSS/Zotero, SPSS/Turnitin या Zotero/शोधगंगा उलटे हैं।' }
  },
  {
    id: 'p2-q12', unit: 'p2', topic: 'p2-t3', kind: 'practice',
    q: { en: 'In footnotes, the abbreviation "ibid." is used when:', hi: 'पादटिप्पणियों में संक्षिप्ताक्षर "ibid." का प्रयोग कब होता है?' },
    options: [
      { en: 'Referring to a work cited much earlier, with other references in between', hi: 'बहुत पहले उद्धृत कृति का उल्लेख, बीच में अन्य संदर्भ हों' },
      { en: 'There are more than three authors', hi: 'तीन से अधिक लेखक हों' },
      { en: 'The source is the same as the one cited immediately before', hi: 'स्रोत वही हो जो ठीक पहले उद्धृत किया गया' },
      { en: 'The year of publication is unknown', hi: 'प्रकाशन वर्ष अज्ञात हो' }
    ],
    answer: 2,
    explain: { en: 'Ibid. (ibidem, "in the same place") = same source as the immediately preceding note. A work cited earlier with others in between = op. cit.; many authors = et al.; unknown year = n.d.', hi: 'Ibid. (ibidem, "उसी स्थान पर") = ठीक पिछली टिप्पणी वाला स्रोत। बीच में अन्य संदर्भों के बाद पहले उद्धृत कृति = op. cit.; कई लेखक = et al.; अज्ञात वर्ष = n.d.।' }
  },
  {
    id: 'p2-q13', unit: 'p2', topic: 'p2-t4', kind: 'pyq',
    q: { en: 'As per the UGC Regulations 2018 on plagiarism, a similarity level "above 40% and up to 60%" in a student\'s thesis falls under:', hi: 'साहित्यिक चोरी पर UGC विनियम 2018 के अनुसार, छात्र के शोध-प्रबंध में "40% से अधिक और 60% तक" समानता किस स्तर में आती है?' },
    options: [{ en: 'Level 0', hi: 'स्तर 0' }, { en: 'Level 1', hi: 'स्तर 1' }, { en: 'Level 3', hi: 'स्तर 3' }, { en: 'Level 2', hi: 'स्तर 2' }],
    answer: 3,
    explain: { en: 'Level 0 = up to 10%; Level 1 = >10–40%; Level 2 = >40–60% (debarred for 1 year); Level 3 = >60% (registration cancelled).', hi: 'स्तर 0 = 10% तक; स्तर 1 = >10–40%; स्तर 2 = >40–60% (1 वर्ष वंचित); स्तर 3 = >60% (पंजीकरण रद्द)।' }
  },
  {
    id: 'p2-q14', unit: 'p2', topic: 'p2-t4', kind: 'pyq',
    q: { en: 'Assertion (A): Changing real data to make results look better is a form of research misconduct.<br>Reason (R): Fabrication means changing or manipulating existing data.', hi: 'अभिकथन (A): परिणाम बेहतर दिखाने के लिए वास्तविक आँकड़ों को बदलना शोध कदाचार है।<br>तर्क (R): मनगढ़ंत (Fabrication) का अर्थ मौजूदा आँकड़ों को बदलना या उनमें हेरफेर करना है।' },
    options: [
      { en: 'Both A and R are true and R is the correct explanation of A', hi: 'A और R दोनों सही हैं और R, A की सही व्याख्या है' },
      { en: 'Both A and R are true but R is NOT the correct explanation of A', hi: 'A और R दोनों सही हैं परंतु R, A की सही व्याख्या नहीं है' },
      { en: 'A is true but R is false', hi: 'A सही है परंतु R गलत है' },
      { en: 'A is false but R is true', hi: 'A गलत है परंतु R सही है' }
    ],
    answer: 2,
    explain: { en: 'A is true — altering real data is misconduct (falsification). R is false — changing existing data is falsification; fabrication means inventing data that never existed.', hi: 'A सही है — वास्तविक आँकड़े बदलना कदाचार है (मिथ्याकरण)। R गलत है — मौजूदा आँकड़े बदलना मिथ्याकरण (Falsification) है; मनगढ़ंत का अर्थ ऐसे आँकड़े गढ़ना है जो कभी थे ही नहीं।' }
  },
  {
    id: 'p2-q15', unit: 'p2', topic: 'p2-t4', kind: 'pyq',
    q: { en: 'Which of the following is NOT excluded from the similarity check under the UGC Regulations 2018?', hi: 'UGC विनियम 2018 के अंतर्गत निम्न में से कौन-सा समानता जाँच से बाहर नहीं है?' },
    options: [
      { en: 'References and bibliography', hi: 'संदर्भ और ग्रंथसूची' },
      { en: 'Paraphrased paragraphs from another author without citation', hi: 'बिना उद्धरण के दूसरे लेखक के अनुच्छेदों का पुनर्लेखन' },
      { en: 'Acknowledgements', hi: 'आभार' },
      { en: 'Generic terms and standard equations', hi: 'सामान्य शब्द और मानक समीकरण' }
    ],
    answer: 1,
    explain: { en: 'Paraphrasing someone else\'s work without citing it is plagiarism and is counted. References/bibliography, acknowledgements, generic terms and standard equations are explicitly excluded.', hi: 'बिना उद्धरण किसी अन्य के कार्य का पुनर्लेखन साहित्यिक चोरी है और गिना जाता है। संदर्भ/ग्रंथसूची, आभार, सामान्य शब्द और मानक समीकरण स्पष्ट रूप से बाहर रखे गए हैं।' }
  }
);
