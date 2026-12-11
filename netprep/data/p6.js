window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p6',
  paper: 1,
  code: 'Unit VI',
  title: { en: 'Logical Reasoning', hi: 'तार्किक विवेचन (Logical Reasoning)' },
  tier: 1,
  weight: { en: '~5–6 questions', hi: '~5–6 प्रश्न' },
  hours: 3,
  overview: {
    en: 'This unit tests how well you can judge arguments. NTA asks about the structure of arguments, deductive vs inductive reasoning, the square of opposition, fallacies, syllogisms checked with Venn diagrams, analogies and — almost every time — Indian logic (pramanas, anumana, vyapti, hetvabhasa). Most questions are scoring once the rules are clear.',
    hi: 'यह इकाई तर्कों को परखने की क्षमता जाँचती है। NTA तर्क की संरचना, निगमनात्मक (Deductive) और आगमनात्मक (Inductive) तर्क, विरोध-वर्ग (Square of Opposition), तर्कदोष (Fallacies), वेन आरेख से न्याय-वाक्य (Syllogism) की जाँच, सादृश्य (Analogy) और लगभग हर बार भारतीय तर्कशास्त्र (प्रमाण, अनुमान, व्याप्ति, हेत्वाभास) से प्रश्न पूछता है। नियम स्पष्ट हों तो ये प्रश्न आसानी से अंक दिलाते हैं।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'Irving M. Copi & Carl Cohen — Introduction to Logic', 'S. C. Chatterjee & D. M. Datta — An Introduction to Indian Philosophy', 'Annambhatta — Tarkasangraha (Nyaya primer)'],
  topics: [
    {
      id: 'p6-t1',
      title: { en: 'Structure of Arguments; Deductive vs Inductive', hi: 'तर्क की संरचना; निगमन बनाम आगमन' },
      concept: {
        en: '<p>An <b>argument</b> is a group of statements in which some statements (<b>premises</b>) are offered as reasons for another statement (<b>conclusion</b>). Words like <i>therefore, hence, so, thus</i> signal a conclusion; <i>because, since, for, as</i> signal a premise.</p><p><b>Deductive argument</b>: claims that the conclusion follows <b>necessarily</b> from the premises. It is judged as <b>valid/invalid</b>. A valid argument with all true premises is <b>sound</b>. Validity depends only on <b>form</b>, not on whether the premises are actually true.</p><p><b>Inductive argument</b>: claims that the conclusion is only <b>probable</b>. It is judged as <b>strong/weak</b> (and cogent if strong with true premises). Generalisation from samples, prediction, causal reasoning and argument from analogy are inductive.</p><p>Statements are true or false; arguments are valid or invalid. A single statement is not an argument.</p>',
        hi: '<p><b>तर्क (Argument)</b> कथनों का ऐसा समूह है जिसमें कुछ कथन (<b>आधार-वाक्य / Premises</b>) किसी अन्य कथन (<b>निष्कर्ष / Conclusion</b>) के पक्ष में कारण के रूप में दिए जाते हैं। "इसलिए, अतः, अतएव" निष्कर्ष का संकेत देते हैं; "क्योंकि, चूँकि" आधार-वाक्य का संकेत देते हैं।</p><p><b>निगमनात्मक तर्क (Deductive)</b>: दावा करता है कि निष्कर्ष आधार-वाक्यों से <b>अनिवार्य रूप से</b> निकलता है। इसे <b>वैध/अवैध (Valid/Invalid)</b> कहा जाता है। सभी सत्य आधार-वाक्यों वाला वैध तर्क <b>युक्तियुक्त (Sound)</b> कहलाता है। वैधता केवल <b>आकार (Form)</b> पर निर्भर है, आधार-वाक्यों की वास्तविक सत्यता पर नहीं।</p><p><b>आगमनात्मक तर्क (Inductive)</b>: निष्कर्ष केवल <b>संभाव्य</b> होने का दावा करता है। इसे <b>सबल/निर्बल (Strong/Weak)</b> कहा जाता है। नमूनों से सामान्यीकरण, भविष्यवाणी, कारण-संबंधी तर्क और सादृश्य-तर्क आगमनात्मक हैं।</p><p>कथन सत्य या असत्य होते हैं; तर्क वैध या अवैध होते हैं। अकेला कथन तर्क नहीं होता।</p>'
      },
      keyPoints: [
        { en: 'Deduction: general → particular (usually); conclusion certain if valid. Induction: particular → general; conclusion probable.', hi: 'निगमन: सामान्य → विशेष (प्रायः); वैध हो तो निष्कर्ष निश्चित। आगमन: विशेष → सामान्य; निष्कर्ष संभाव्य।' },
        { en: 'Validity is about form; truth is about content. A valid argument can have false premises and a false conclusion.', hi: 'वैधता आकार से जुड़ी है; सत्यता विषय-वस्तु से। वैध तर्क में आधार-वाक्य और निष्कर्ष दोनों असत्य हो सकते हैं।' },
        { en: 'The only impossible case for a valid argument: all premises true and conclusion false.', hi: 'वैध तर्क में केवल एक स्थिति असंभव है: सभी आधार-वाक्य सत्य और निष्कर्ष असत्य।' },
        { en: 'Sound = valid + all premises true. Cogent = strong inductive + true premises.', hi: 'युक्तियुक्त (Sound) = वैध + सभी आधार-वाक्य सत्य। Cogent = सबल आगमन + सत्य आधार-वाक्य।' },
        { en: 'Adding new premises can weaken an inductive argument but cannot make a valid deductive argument invalid.', hi: 'नया आधार-वाक्य जोड़ने से आगमनात्मक तर्क कमजोर हो सकता है, पर वैध निगमनात्मक तर्क अवैध नहीं होता।' },
        { en: 'Argument from analogy is inductive: two things alike in some respects are inferred to be alike in another.', hi: 'सादृश्य-तर्क आगमनात्मक है: कुछ बातों में समान दो वस्तुओं को किसी अन्य बात में भी समान माना जाता है।' },
        { en: 'Indicator words: “therefore, hence, consequently” → conclusion; “because, since, given that” → premise.', hi: 'सूचक शब्द: “इसलिए, अतः, फलस्वरूप” → निष्कर्ष; “क्योंकि, चूँकि” → आधार-वाक्य।' }
      ],
      example: {
        en: 'Deductive: All metals conduct electricity; copper is a metal; so copper conducts electricity. Inductive: Every monsoon season observed so far has brought rain to Kerala in June; so next June too it will rain in Kerala.',
        hi: 'निगमन: सभी धातुएँ विद्युत की सुचालक हैं; ताँबा धातु है; अतः ताँबा विद्युत का सुचालक है। आगमन: अब तक हर वर्ष जून में केरल में मानसूनी वर्षा हुई है; अतः अगले जून भी केरल में वर्षा होगी।'
      },
      table: {
        title: 'Deductive vs Inductive',
        head: ['', 'Deductive', 'Inductive'],
        rows: [
          ['Claim', 'Conclusion necessarily follows', 'Conclusion probably follows'],
          ['Evaluated as', 'Valid / Invalid; Sound', 'Strong / Weak; Cogent'],
          ['Direction (usual)', 'General → Particular', 'Particular → General'],
          ['New information', 'Does not affect validity', 'Can strengthen or weaken'],
          ['Examples', 'Syllogism, mathematics', 'Generalisation, analogy, causal, prediction']
        ]
      },
      trick: {
        en: 'D for Deductive = D for “Definitely”; I for Inductive = I for “In all likelihood”.',
        hi: 'Deductive का D = “Definitely (निश्चित)”; Inductive का I = “In all likelihood (संभवतः)”।'
      },
      mindmap: {
        label: 'Argument',
        children: [
          { label: 'Parts', children: [{ label: 'Premises (reasons)' }, { label: 'Conclusion (claim)' }] },
          { label: 'Deductive', children: [{ label: 'Valid / Invalid' }, { label: 'Sound = valid + true premises' }] },
          { label: 'Inductive', children: [{ label: 'Strong / Weak' }, { label: 'Generalisation, analogy, causal' }] }
        ]
      },
      asked: {
        en: 'Asked as: identify premise/conclusion, “which statement about validity is correct”, Assertion–Reason on validity vs truth, and “which argument is inductive”.',
        hi: 'ऐसे पूछा जाता है: आधार-वाक्य/निष्कर्ष पहचानें, “वैधता के बारे में कौन-सा कथन सही है”, वैधता बनाम सत्यता पर अभिकथन–कारण, और “कौन-सा तर्क आगमनात्मक है”।'
      }
    },
    {
      id: 'p6-t2',
      title: { en: 'Categorical Propositions & Square of Opposition', hi: 'निरुपाधिक प्रतिज्ञप्तियाँ एवं विरोध-वर्ग' },
      concept: {
        en: '<p>Four standard categorical propositions:</p><ul><li><b>A</b> — Universal Affirmative: All S are P.</li><li><b>E</b> — Universal Negative: No S is P.</li><li><b>I</b> — Particular Affirmative: Some S are P.</li><li><b>O</b> — Particular Negative: Some S are not P.</li></ul><p><b>Square of opposition</b> (traditional):</p><ul><li><b>Contradictory</b> (A–O, E–I): exactly one is true, the other false. They can never both be true or both be false.</li><li><b>Contrary</b> (A–E): cannot both be true; can both be false.</li><li><b>Sub-contrary</b> (I–O): cannot both be false; can both be true.</li><li><b>Subalternation</b> (A→I, E→O): if the universal is true, the particular is true; if the particular is false, the universal is false.</li></ul><p><b>Distribution</b>: A distributes the subject; E distributes both terms; I distributes neither; O distributes only the predicate.</p>',
        hi: '<p>चार मानक निरुपाधिक प्रतिज्ञप्तियाँ:</p><ul><li><b>A</b> — सर्वव्यापी स्वीकारात्मक: सभी S, P हैं।</li><li><b>E</b> — सर्वव्यापी निषेधात्मक: कोई S, P नहीं है।</li><li><b>I</b> — अंशव्यापी स्वीकारात्मक: कुछ S, P हैं।</li><li><b>O</b> — अंशव्यापी निषेधात्मक: कुछ S, P नहीं हैं।</li></ul><p><b>विरोध-वर्ग (Square of Opposition)</b>:</p><ul><li><b>व्याघातक (Contradictory)</b> (A–O, E–I): एक सत्य तो दूसरा अवश्य असत्य; दोनों न एक साथ सत्य, न एक साथ असत्य।</li><li><b>विपरीत (Contrary)</b> (A–E): दोनों एक साथ सत्य नहीं हो सकते; दोनों असत्य हो सकते हैं।</li><li><b>उप-विपरीत (Sub-contrary)</b> (I–O): दोनों एक साथ असत्य नहीं हो सकते; दोनों सत्य हो सकते हैं।</li><li><b>उपाश्रयी (Subalternation)</b> (A→I, E→O): सर्वव्यापी सत्य हो तो अंशव्यापी सत्य; अंशव्यापी असत्य हो तो सर्वव्यापी असत्य।</li></ul><p><b>व्याप्यता (Distribution)</b>: A में उद्देश्य (Subject) व्याप्त; E में दोनों पद व्याप्त; I में कोई नहीं; O में केवल विधेय (Predicate) व्याप्त।</p>'
      },
      keyPoints: [
        { en: 'A true → I true, E false, O false.', hi: 'A सत्य → I सत्य, E असत्य, O असत्य।' },
        { en: 'E true → O true, A false, I false.', hi: 'E सत्य → O सत्य, A असत्य, I असत्य।' },
        { en: 'I false → E true, O true, A false.', hi: 'I असत्य → E सत्य, O सत्य, A असत्य।' },
        { en: 'O false → A true, I true, E false.', hi: 'O असत्य → A सत्य, I सत्य, E असत्य।' },
        { en: 'A false or E false or I true or O true → the others are mostly “undetermined” except the contradictory.', hi: 'A असत्य, E असत्य, I सत्य या O सत्य हो तो व्याघातक को छोड़ बाकी प्रायः “अनिश्चित” रहते हैं।' },
        { en: 'Contradictory of “All S are P” is “Some S are not P”, not “No S is P”.', hi: '“सभी S, P हैं” का व्याघातक “कुछ S, P नहीं हैं” है, “कोई S, P नहीं है” नहीं।' },
        { en: 'Distribution mnemonic: “Asebinop” — A: Subject, E: Both, I: None, O: Predicate.', hi: 'व्याप्यता याद रखें “Asebinop” — A: उद्देश्य, E: दोनों, I: कोई नहीं, O: विधेय।' }
      ],
      example: {
        en: '“All teachers are graduates” (A). Contradictory: “Some teachers are not graduates” (O). Contrary: “No teacher is a graduate” (E). Subaltern: “Some teachers are graduates” (I).',
        hi: '“सभी शिक्षक स्नातक हैं” (A)। व्याघातक: “कुछ शिक्षक स्नातक नहीं हैं” (O)। विपरीत: “कोई शिक्षक स्नातक नहीं है” (E)। उपाश्रित: “कुछ शिक्षक स्नातक हैं” (I)।'
      },
      table: {
        title: 'Truth-value inference on the square',
        head: ['Given', 'A', 'E', 'I', 'O'],
        rows: [
          ['A true', 'T', 'F', 'T', 'F'],
          ['E true', 'F', 'T', 'F', 'T'],
          ['I true', '?', 'F', 'T', '?'],
          ['O true', 'F', '?', '?', 'T'],
          ['A false', 'F', '?', '?', 'T'],
          ['E false', '?', 'F', 'T', '?'],
          ['I false', 'F', 'T', 'F', 'T'],
          ['O false', 'T', 'F', 'T', 'F']
        ]
      },
      trick: {
        en: 'A and I come from “AffIrmo” (I affirm); E and O from “nEgO” (I deny). Contradictories sit on the diagonals: A–O and E–I.',
        hi: 'A और I “AffIrmo” (मैं स्वीकार करता हूँ) से; E और O “nEgO” (मैं निषेध करता हूँ) से। व्याघातक विकर्णों पर: A–O और E–I।'
      },
      mindmap: {
        label: 'Square of Opposition',
        children: [
          { label: 'Contradictory', children: [{ label: 'A–O, E–I: one T, one F' }] },
          { label: 'Contrary', children: [{ label: 'A–E: not both true' }] },
          { label: 'Sub-contrary', children: [{ label: 'I–O: not both false' }] },
          { label: 'Subaltern', children: [{ label: 'A→I, E→O' }] }
        ]
      },
      asked: {
        en: 'Very frequent: “If A is true / I is false, which is true?”, “two propositions that cannot both be true but can both be false are…”, and the contradictory of a given statement.',
        hi: 'बहुत बार पूछा जाता है: “यदि A सत्य / I असत्य है तो कौन सत्य है?”, “जो दो प्रतिज्ञप्तियाँ एक साथ सत्य नहीं पर एक साथ असत्य हो सकती हैं…”, और दिए गए कथन का व्याघातक।'
      }
    },
    {
      id: 'p6-t3',
      title: { en: 'Fallacies, Syllogism with Venn Diagrams & Analogies', hi: 'तर्कदोष, वेन आरेख द्वारा न्याय-वाक्य एवं सादृश्य' },
      concept: {
        en: '<p><b>Categorical syllogism</b>: two premises and a conclusion with exactly three terms — major (predicate of conclusion), minor (subject of conclusion) and middle (in both premises, not in conclusion).</p><p><b>Rules of validity</b>: (1) exactly three terms; (2) the middle term must be distributed at least once; (3) a term distributed in the conclusion must be distributed in its premise; (4) no conclusion from two negative premises; (5) a negative premise needs a negative conclusion; (6) from two particular premises nothing follows.</p><p><b>Venn method</b>: draw three overlapping circles, shade empty areas for universal premises first, then put an “x” for particular premises; if the diagram already shows the conclusion, the syllogism is valid.</p><p><b>Formal fallacies</b> break a rule of form: undistributed middle, illicit major/minor, four terms, affirming the consequent, denying the antecedent. <b>Informal fallacies</b> lie in content/language: ad hominem, ad populum, ad verecundiam, ad ignorantiam, ad baculum, ad misericordiam, straw man, red herring, hasty generalisation, begging the question (petitio principii), false cause, slippery slope, equivocation, composition, division.</p><p><b>Analogy</b>: find the relation in the first pair (worker–tool, part–whole, study–subject, cause–effect) and apply it to the second.</p>',
        hi: '<p><b>निरुपाधिक न्याय-वाक्य (Syllogism)</b>: दो आधार-वाक्य और एक निष्कर्ष, जिनमें ठीक तीन पद हों — साध्य पद (Major, निष्कर्ष का विधेय), पक्ष पद (Minor, निष्कर्ष का उद्देश्य) और हेतु/मध्य पद (Middle, दोनों आधार-वाक्यों में, निष्कर्ष में नहीं)।</p><p><b>वैधता के नियम</b>: (1) ठीक तीन पद; (2) मध्य पद कम से कम एक बार व्याप्त हो; (3) जो पद निष्कर्ष में व्याप्त है, वह आधार-वाक्य में भी व्याप्त हो; (4) दो निषेधात्मक आधार-वाक्यों से निष्कर्ष नहीं; (5) एक निषेधात्मक आधार-वाक्य हो तो निष्कर्ष निषेधात्मक; (6) दो अंशव्यापी आधार-वाक्यों से निष्कर्ष नहीं।</p><p><b>वेन विधि</b>: तीन परस्पर-व्यापी वृत्त बनाइए; पहले सर्वव्यापी आधार-वाक्यों के खाली क्षेत्र छायांकित करें, फिर अंशव्यापी के लिए “x” लगाएँ; यदि आरेख में निष्कर्ष पहले से दिखे तो न्याय-वाक्य वैध है।</p><p><b>आकारिक तर्कदोष (Formal)</b> आकार के नियम तोड़ते हैं: अव्याप्त मध्य पद, अनुचित साध्य/पक्ष, चतुष्पद दोष, परिणामी की स्वीकृति, पूर्ववर्ती का निषेध। <b>अनाकारिक तर्कदोष (Informal)</b> विषय/भाषा में होते हैं: व्यक्ति पर आक्षेप (Ad hominem), जनमत की अपील (Ad populum), अनुचित प्राधिकार (Ad verecundiam), अज्ञान से तर्क (Ad ignorantiam), बल प्रयोग (Ad baculum), दया की अपील (Ad misericordiam), पुतला दोष (Straw man), भटकाव (Red herring), जल्दबाज़ी में सामान्यीकरण, चक्रक/आत्माश्रय (Petitio principii), मिथ्या कारण, फिसलन ढलान (Slippery slope), अनेकार्थकता (Equivocation), संयोजन व विभाजन दोष।</p><p><b>सादृश्य (Analogy)</b>: पहले युग्म का संबंध (कर्ता–उपकरण, अंश–पूर्ण, अध्ययन–विषय, कारण–कार्य) पहचानकर दूसरे युग्म पर लागू करें।</p>'
      },
      keyPoints: [
        { en: 'Undistributed middle: “All dogs are animals; all cats are animals; so all cats are dogs.”', hi: 'अव्याप्त मध्य पद: “सभी कुत्ते पशु हैं; सभी बिल्लियाँ पशु हैं; अतः सभी बिल्लियाँ कुत्ते हैं।”' },
        { en: 'Ad hominem attacks the person, not the argument; ad populum appeals to the crowd/majority.', hi: 'Ad hominem तर्क के बजाय व्यक्ति पर आक्रमण करता है; Ad populum भीड़/बहुमत की अपील करता है।' },
        { en: 'Ad verecundiam: appeal to an unqualified authority; ad ignorantiam: “not proved false, so true”.', hi: 'Ad verecundiam: अयोग्य प्राधिकार की अपील; Ad ignorantiam: “असत्य सिद्ध नहीं हुआ, अतः सत्य है”।' },
        { en: 'Petitio principii (begging the question): the conclusion is already assumed in a premise.', hi: 'Petitio principii (चक्रक दोष): निष्कर्ष पहले से ही आधार-वाक्य में मान लिया गया।' },
        { en: 'Composition: parts → whole wrongly; Division: whole → parts wrongly.', hi: 'संयोजन दोष: अंशों का गुण गलत ढंग से पूर्ण पर; विभाजन दोष: पूर्ण का गुण गलत ढंग से अंशों पर।' },
        { en: 'Affirming the consequent (If P then Q; Q; so P) and denying the antecedent (If P then Q; not P; so not Q) are invalid; modus ponens and modus tollens are valid.', hi: 'परिणामी की स्वीकृति (यदि P तो Q; Q; अतः P) और पूर्ववर्ती का निषेध (यदि P तो Q; P नहीं; अतः Q नहीं) अवैध हैं; Modus ponens और Modus tollens वैध हैं।' },
        { en: 'Two particular premises or two negative premises → no valid conclusion.', hi: 'दो अंशव्यापी या दो निषेधात्मक आधार-वाक्य → कोई वैध निष्कर्ष नहीं।' }
      ],
      example: {
        en: 'Analogy: Ornithology : Birds :: Entomology : Insects (study–subject). Fallacy: “This policy must be right because crores of people support it” — ad populum.',
        hi: 'सादृश्य: पक्षी-विज्ञान (Ornithology) : पक्षी :: कीट-विज्ञान (Entomology) : कीट (अध्ययन–विषय)। तर्कदोष: “यह नीति सही ही होगी क्योंकि करोड़ों लोग इसका समर्थन करते हैं” — Ad populum।'
      },
      table: {
        title: 'Common informal fallacies',
        head: ['Fallacy', 'Meaning'],
        rows: [
          ['Ad hominem', 'Attack on the person'],
          ['Ad populum', 'Appeal to popularity'],
          ['Ad verecundiam', 'Appeal to inappropriate authority'],
          ['Ad ignorantiam', 'Appeal to ignorance'],
          ['Ad baculum', 'Appeal to force/threat'],
          ['Ad misericordiam', 'Appeal to pity'],
          ['Petitio principii', 'Begging the question / circular'],
          ['Straw man', 'Distorting the opponent’s view'],
          ['Red herring', 'Diverting to an unrelated issue'],
          ['Post hoc', 'After this, therefore because of this']
        ]
      },
      trick: {
        en: 'Syllogism checklist “3-M-D-N-P”: 3 terms, Middle distributed, Distribution carried over legally, Negatives (not two; one → negative conclusion), Particulars (not two).',
        hi: 'न्याय-वाक्य जाँच सूची “3-M-D-N-P”: 3 पद, मध्य पद व्याप्त, व्याप्यता नियमानुसार, निषेधात्मक (दो नहीं; एक हो तो निष्कर्ष निषेधात्मक), अंशव्यापी (दो नहीं)।'
      },
      mindmap: {
        label: 'Reasoning errors & tests',
        children: [
          { label: 'Formal fallacies', children: [{ label: 'Undistributed middle' }, { label: 'Illicit major/minor' }, { label: 'Four terms' }] },
          { label: 'Informal fallacies', children: [{ label: 'Relevance: ad hominem, ad populum' }, { label: 'Presumption: begging question' }, { label: 'Ambiguity: equivocation' }] },
          { label: 'Venn test', children: [{ label: 'Shade universals first' }, { label: 'Then x for particulars' }] },
          { label: 'Analogy', children: [{ label: 'Find relation, apply' }] }
        ]
      },
      asked: {
        en: 'Asked as: two premises + conclusions (which follow), match fallacy names with descriptions, “which fallacy is committed”, and word analogies.',
        hi: 'ऐसे पूछा जाता है: दो आधार-वाक्य + निष्कर्ष (कौन-से निकलते हैं), तर्कदोषों के नाम और विवरण का मिलान, “कौन-सा तर्कदोष हुआ है”, और शब्द-सादृश्य।'
      }
    },
    {
      id: 'p6-t4',
      title: { en: 'Indian Logic: Pramanas, Anumana, Vyapti, Hetvabhasa', hi: 'भारतीय तर्कशास्त्र: प्रमाण, अनुमान, व्याप्ति, हेत्वाभास' },
      concept: {
        en: '<p><b>Pramana</b> = means of valid knowledge (prama). Six pramanas are discussed:</p><ul><li><b>Pratyaksha</b> — perception.</li><li><b>Anumana</b> — inference.</li><li><b>Upamana</b> — comparison/analogy (knowing a new thing through similarity with a known thing).</li><li><b>Shabda</b> — verbal testimony of a reliable person (apta) or scripture.</li><li><b>Arthapatti</b> — postulation/presumption (assuming a fact to explain an otherwise unexplainable fact).</li><li><b>Anupalabdhi</b> — non-perception/non-cognition (knowing absence).</li></ul><p><b>Schools</b>: Charvaka — 1 (pratyaksha); Buddhism and Vaisheshika — 2 (+anumana); Samkhya and Yoga — 3 (+shabda); Nyaya — 4 (+upamana); Prabhakara Mimamsa — 5 (+arthapatti); Bhatta Mimamsa and Advaita Vedanta — 6 (+anupalabdhi).</p><p><b>Anumana</b> (Nyaya): knowledge that follows other knowledge. Terms: <b>paksha</b> (minor term — the hill), <b>sadhya</b> (major term — fire), <b>hetu/linga</b> (middle term — smoke). The basis is <b>vyapti</b>: invariable concomitance between hetu and sadhya (“wherever there is smoke, there is fire”).</p><p><b>Five-membered syllogism (panchavayava)</b>: Pratijna (proposition) → Hetu (reason) → Udaharana (example with vyapti) → Upanaya (application) → Nigamana (conclusion).</p><p><b>Kinds of anumana</b>: Svarthanumana (for oneself) and Pararthanumana (for others, needs the five members); Purvavat (cause → effect), Sheshavat (effect → cause), Samanyatodrishta (based on general observation); Kevalanvayi, Kevalavyatireki, Anvayavyatireki (based on how vyapti is known).</p><p><b>Hetvabhasa</b> (fallacies of the reason) — five in Nyaya: Savyabhichara (irregular), Viruddha (contradictory), Satpratipaksha (counter-balanced), Asiddha (unproved), Badhita (contradicted/sublated).</p>',
        hi: '<p><b>प्रमाण</b> = यथार्थ ज्ञान (प्रमा) का साधन। छह प्रमाणों की चर्चा होती है:</p><ul><li><b>प्रत्यक्ष</b> — इन्द्रिय-अनुभव (Perception)।</li><li><b>अनुमान</b> — Inference।</li><li><b>उपमान</b> — तुलना/सादृश्य द्वारा ज्ञान (Comparison)।</li><li><b>शब्द</b> — आप्त (विश्वसनीय) व्यक्ति या शास्त्र का वचन (Testimony)।</li><li><b>अर्थापत्ति</b> — किसी अन्यथा अव्याख्येय तथ्य को समझाने हेतु कल्पना (Postulation)।</li><li><b>अनुपलब्धि</b> — अभाव का ज्ञान (Non-perception)।</li></ul><p><b>दर्शन और प्रमाण</b>: चार्वाक — 1 (प्रत्यक्ष); बौद्ध और वैशेषिक — 2 (+अनुमान); सांख्य और योग — 3 (+शब्द); न्याय — 4 (+उपमान); प्रभाकर मीमांसा — 5 (+अर्थापत्ति); भाट्ट मीमांसा और अद्वैत वेदान्त — 6 (+अनुपलब्धि)।</p><p><b>अनुमान</b> (न्याय): वह ज्ञान जो किसी पूर्व ज्ञान के बाद आता है। पद: <b>पक्ष</b> (पक्ष पद — पर्वत), <b>साध्य</b> (साध्य पद — अग्नि), <b>हेतु/लिंग</b> (मध्य पद — धुआँ)। आधार <b>व्याप्ति</b> है: हेतु और साध्य का नियत साहचर्य (“जहाँ-जहाँ धुआँ, वहाँ-वहाँ अग्नि”)।</p><p><b>पंचावयव वाक्य</b>: प्रतिज्ञा → हेतु → उदाहरण (व्याप्ति सहित) → उपनय → निगमन।</p><p><b>अनुमान के प्रकार</b>: स्वार्थानुमान (अपने लिए) और परार्थानुमान (दूसरों के लिए, पाँचों अवयव आवश्यक); पूर्ववत् (कारण → कार्य), शेषवत् (कार्य → कारण), सामान्यतोदृष्ट (सामान्य अवलोकन पर आधारित); केवलान्वयी, केवलव्यतिरेकी, अन्वयव्यतिरेकी (व्याप्ति जानने के ढंग पर)।</p><p><b>हेत्वाभास</b> (हेतु के दोष) — न्याय में पाँच: सव्यभिचार (अनैकान्तिक), विरुद्ध, सत्प्रतिपक्ष, असिद्ध, बाधित।</p>'
      },
      keyPoints: [
        { en: 'Charvaka accepts only perception; Nyaya accepts four; Bhatta Mimamsa and Advaita accept all six.', hi: 'चार्वाक केवल प्रत्यक्ष मानता है; न्याय चार; भाट्ट मीमांसा और अद्वैत वेदान्त सभी छह।' },
        { en: 'Anupalabdhi (non-perception) is accepted only by Bhatta Mimamsa and Advaita Vedanta.', hi: 'अनुपलब्धि केवल भाट्ट मीमांसा और अद्वैत वेदान्त मानते हैं।' },
        { en: 'Arthapatti example: “Fat Devadatta does not eat by day” → he must eat at night.', hi: 'अर्थापत्ति का उदाहरण: “मोटा देवदत्त दिन में नहीं खाता” → वह अवश्य रात में खाता है।' },
        { en: 'Upamana example: a person told “a gavaya (wild ox) is like a cow” recognises a gavaya in the forest.', hi: 'उपमान का उदाहरण: “गवय गाय जैसा होता है” सुनकर व्यक्ति जंगल में गवय को पहचान लेता है।' },
        { en: 'Hill = paksha, fire = sadhya, smoke = hetu (linga). Vyapti = invariable concomitance of hetu with sadhya.', hi: 'पर्वत = पक्ष, अग्नि = साध्य, धुआँ = हेतु (लिंग)। व्याप्ति = हेतु और साध्य का नियत साहचर्य।' },
        { en: 'Five members in order: Pratijna, Hetu, Udaharana, Upanaya, Nigamana.', hi: 'पाँच अवयव क्रम से: प्रतिज्ञा, हेतु, उदाहरण, उपनय, निगमन।' },
        { en: 'Viruddha: the reason proves the opposite — “Sound is eternal because it is produced.”', hi: 'विरुद्ध: हेतु उल्टा सिद्ध करे — “शब्द नित्य है क्योंकि वह उत्पन्न होता है।”' },
        { en: 'Savyabhichara: the reason goes with both sadhya and its absence — “The hill has fire because it is knowable.”', hi: 'सव्यभिचार: हेतु साध्य और उसके अभाव दोनों के साथ रहे — “पर्वत में अग्नि है क्योंकि वह ज्ञेय है।”' },
        { en: 'Badhita: the conclusion is contradicted by another pramana — “Fire is cold because it is a substance.”', hi: 'बाधित: निष्कर्ष किसी अन्य प्रमाण से खंडित — “अग्नि शीतल है क्योंकि वह द्रव्य है।”' }
      ],
      example: {
        en: 'Panchavayava: (1) The hill has fire. (2) Because it has smoke. (3) Wherever there is smoke there is fire, as in a kitchen. (4) This hill has smoke (which is always with fire). (5) Therefore the hill has fire.',
        hi: 'पंचावयव: (1) पर्वत में अग्नि है। (2) क्योंकि उसमें धुआँ है। (3) जहाँ-जहाँ धुआँ है वहाँ-वहाँ अग्नि है, जैसे रसोईघर में। (4) इस पर्वत में भी वैसा ही धुआँ है। (5) अतः पर्वत में अग्नि है।'
      },
      table: {
        title: 'Schools and pramanas accepted',
        head: ['School', 'No.', 'Pramanas'],
        rows: [
          ['Charvaka', '1', 'Pratyaksha'],
          ['Buddhism, Vaisheshika', '2', 'Pratyaksha, Anumana'],
          ['Samkhya, Yoga', '3', '+ Shabda'],
          ['Nyaya', '4', '+ Upamana'],
          ['Prabhakara Mimamsa', '5', '+ Arthapatti'],
          ['Bhatta Mimamsa, Advaita Vedanta', '6', '+ Anupalabdhi']
        ]
      },
      trick: {
        en: 'Count up “1-2-3-4-5-6” = “Charvaka – Bauddha/Vaisheshika – Samkhya/Yoga – Nyaya – Prabhakara – Bhatta/Advaita”, adding in order “Pratyaksha, Anumana, Shabda, Upamana, Arthapatti, Anupalabdhi” (PASUAA). Hetvabhasa: “SaVi-SA-B” — Savyabhichara, Viruddha, Satpratipaksha, Asiddha, Badhita.',
        hi: '“1-2-3-4-5-6” = “चार्वाक – बौद्ध/वैशेषिक – सांख्य/योग – न्याय – प्रभाकर – भाट्ट/अद्वैत”, क्रम से जोड़ें “प्रत्यक्ष, अनुमान, शब्द, उपमान, अर्थापत्ति, अनुपलब्धि”। हेत्वाभास: “सवि-सअ-बा” — सव्यभिचार, विरुद्ध, सत्प्रतिपक्ष, असिद्ध, बाधित।'
      },
      mindmap: {
        label: 'Indian Logic',
        children: [
          { label: 'Pramanas (6)', children: [{ label: 'Pratyaksha, Anumana, Upamana' }, { label: 'Shabda, Arthapatti, Anupalabdhi' }] },
          { label: 'Anumana', children: [{ label: 'Paksha–Sadhya–Hetu' }, { label: 'Vyapti' }, { label: 'Panchavayava' }] },
          { label: 'Kinds', children: [{ label: 'Svartha / Parartha' }, { label: 'Purvavat, Sheshavat, Samanyatodrishta' }] },
          { label: 'Hetvabhasa (5)', children: [{ label: 'Savyabhichara, Viruddha' }, { label: 'Satpratipaksha, Asiddha, Badhita' }] }
        ]
      },
      asked: {
        en: 'Nearly every paper has 1–2 questions: match school with number of pramanas, identify the pramana in an example (arthapatti/upamana), order of the five members, and identify a hetvabhasa.',
        hi: 'लगभग हर प्रश्नपत्र में 1–2 प्रश्न: दर्शन और प्रमाणों की संख्या का मिलान, उदाहरण में प्रमाण पहचानना (अर्थापत्ति/उपमान), पाँच अवयवों का क्रम, और हेत्वाभास पहचानना।'
      }
    }
  ]
});

window.NETDATA.questions.push(
  {
    id: 'p6-q1', unit: 'p6', topic: 'p6-t2', kind: 'pyq',
    q: { en: 'What is the contradictory of the proposition “All students are honest”?', hi: '“सभी विद्यार्थी ईमानदार हैं” प्रतिज्ञप्ति का व्याघातक (Contradictory) क्या है?' },
    options: [
      { en: 'No student is honest', hi: 'कोई भी विद्यार्थी ईमानदार नहीं है' },
      { en: 'Some students are honest', hi: 'कुछ विद्यार्थी ईमानदार हैं' },
      { en: 'Some students are not honest', hi: 'कुछ विद्यार्थी ईमानदार नहीं हैं' },
      { en: 'All honest persons are students', hi: 'सभी ईमानदार व्यक्ति विद्यार्थी हैं' }
    ],
    answer: 2,
    explain: {
      en: 'The given statement is an A proposition; its contradictory is O (“Some S are not P”). “No student is honest” is E, the contrary of A (both can be false). “Some students are honest” is I, the subaltern. The last option is a converse, not an opposition.',
      hi: 'दिया गया कथन A प्रतिज्ञप्ति है; इसका व्याघातक O (“कुछ S, P नहीं हैं”) है। “कोई विद्यार्थी ईमानदार नहीं” E है, जो A का विपरीत (Contrary) है (दोनों असत्य हो सकते हैं)। “कुछ विद्यार्थी ईमानदार हैं” I है, उपाश्रित। अंतिम विकल्प परिवर्तन (Converse) है, विरोध नहीं।'
    }
  },
  {
    id: 'p6-q2', unit: 'p6', topic: 'p6-t2', kind: 'pyq',
    q: { en: 'If the proposition “Some politicians are honest” is false, which of the following must be true?<br>(a) No politician is honest<br>(b) Some politicians are not honest<br>(c) All politicians are honest', hi: 'यदि प्रतिज्ञप्ति “कुछ राजनेता ईमानदार हैं” असत्य है, तो निम्न में से कौन अवश्य सत्य होगा?<br>(a) कोई राजनेता ईमानदार नहीं है<br>(b) कुछ राजनेता ईमानदार नहीं हैं<br>(c) सभी राजनेता ईमानदार हैं' },
    options: [
      { en: '(a) only', hi: 'केवल (a)' },
      { en: '(a) and (b) only', hi: 'केवल (a) और (b)' },
      { en: '(b) and (c) only', hi: 'केवल (b) और (c)' },
      { en: '(c) only', hi: 'केवल (c)' }
    ],
    answer: 1,
    explain: {
      en: 'I is false → its contradictory E (“No politician is honest”) is true; E true → its subaltern O (“Some are not honest”) is true; A is false (if A were true, I would be true). So (a) and (b). Options with (c) are wrong because A must be false.',
      hi: 'I असत्य → उसका व्याघातक E (“कोई राजनेता ईमानदार नहीं”) सत्य; E सत्य → उसका उपाश्रित O (“कुछ ईमानदार नहीं”) सत्य; A असत्य (A सत्य होता तो I भी सत्य होता)। अतः (a) और (b)। (c) वाले विकल्प गलत हैं क्योंकि A असत्य है।'
    }
  },
  {
    id: 'p6-q3', unit: 'p6', topic: 'p6-t2', kind: 'practice',
    q: { en: 'Two propositions which cannot both be true but can both be false are called:', hi: 'वे दो प्रतिज्ञप्तियाँ जो एक साथ सत्य नहीं हो सकतीं, परंतु एक साथ असत्य हो सकती हैं, कहलाती हैं:' },
    options: [
      { en: 'Contrary', hi: 'विपरीत (Contrary)' },
      { en: 'Contradictory', hi: 'व्याघातक (Contradictory)' },
      { en: 'Sub-contrary', hi: 'उप-विपरीत (Sub-contrary)' },
      { en: 'Subaltern', hi: 'उपाश्रयी (Subaltern)' }
    ],
    answer: 0,
    explain: {
      en: 'Contraries (A and E) cannot both be true but can both be false. Contradictories can be neither both true nor both false. Sub-contraries (I and O) cannot both be false. Subalterns follow the universal-to-particular rule.',
      hi: 'विपरीत (A और E) एक साथ सत्य नहीं पर एक साथ असत्य हो सकते हैं। व्याघातक न एक साथ सत्य, न एक साथ असत्य। उप-विपरीत (I और O) एक साथ असत्य नहीं हो सकते। उपाश्रयी में सर्वव्यापी से अंशव्यापी का नियम है।'
    }
  },
  {
    id: 'p6-q4', unit: 'p6', topic: 'p6-t2', kind: 'practice',
    q: { en: 'In which categorical proposition is only the predicate term distributed?', hi: 'किस निरुपाधिक प्रतिज्ञप्ति में केवल विधेय पद (Predicate) व्याप्त होता है?' },
    options: ['A', 'E', 'I', 'O'],
    answer: 3,
    explain: {
      en: 'O (“Some S are not P”) distributes only P. A distributes only the subject, E distributes both terms, I distributes neither.',
      hi: 'O (“कुछ S, P नहीं हैं”) में केवल P व्याप्त है। A में केवल उद्देश्य, E में दोनों पद, और I में कोई पद व्याप्त नहीं।'
    }
  },
  {
    id: 'p6-q5', unit: 'p6', topic: 'p6-t1', kind: 'pyq',
    q: { en: '<b>Assertion (A):</b> A valid deductive argument may have false premises.<br><b>Reason (R):</b> Validity depends on the form of the argument, not on the actual truth of its premises.', hi: '<b>अभिकथन (A):</b> एक वैध निगमनात्मक तर्क में आधार-वाक्य असत्य हो सकते हैं।<br><b>कारण (R):</b> वैधता तर्क के आकार पर निर्भर करती है, आधार-वाक्यों की वास्तविक सत्यता पर नहीं।' },
    options: [
      { en: 'Both A and R are true and R is the correct explanation of A', hi: 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या है' },
      { en: 'Both A and R are true but R is not the correct explanation of A', hi: 'A और R दोनों सत्य हैं परंतु R, A की सही व्याख्या नहीं है' },
      { en: 'A is true but R is false', hi: 'A सत्य है परंतु R असत्य है' },
      { en: 'A is false but R is true', hi: 'A असत्य है परंतु R सत्य है' }
    ],
    answer: 0,
    explain: {
      en: 'Example: “All fish can fly; a crow is a fish; so a crow can fly” is valid though premises are false. This is possible exactly because validity is a matter of form (R). Hence both true and R explains A.',
      hi: 'उदाहरण: “सभी मछलियाँ उड़ सकती हैं; कौआ मछली है; अतः कौआ उड़ सकता है” — आधार-वाक्य असत्य होने पर भी तर्क वैध है। यह इसीलिए संभव है कि वैधता आकार का प्रश्न है (R)। अतः दोनों सत्य हैं और R, A की व्याख्या करता है।'
    }
  },
  {
    id: 'p6-q6', unit: 'p6', topic: 'p6-t1', kind: 'practice',
    q: { en: 'Which of the following is an inductive argument?', hi: 'निम्नलिखित में से कौन-सा आगमनात्मक तर्क है?' },
    options: [
      { en: 'All squares have four sides; this figure is a square; so it has four sides.', hi: 'सभी वर्गों की चार भुजाएँ होती हैं; यह आकृति वर्ग है; अतः इसकी चार भुजाएँ हैं।' },
      { en: 'If it rains the ground gets wet; it rained; so the ground is wet.', hi: 'यदि वर्षा होती है तो ज़मीन गीली होती है; वर्षा हुई; अतः ज़मीन गीली है।' },
      { en: 'Every crow observed so far is black; so the next crow seen will be black.', hi: 'अब तक देखा गया हर कौआ काला है; अतः अगला दिखने वाला कौआ भी काला होगा।' },
      { en: 'No mammal lays eggs except monotremes; a cow is not a monotreme; so a cow does not lay eggs.', hi: 'मोनोट्रीम को छोड़ कोई स्तनधारी अंडे नहीं देता; गाय मोनोट्रीम नहीं है; अतः गाय अंडे नहीं देती।' }
    ],
    answer: 2,
    explain: {
      en: 'Generalising from observed cases to a future case gives only a probable conclusion — induction. The other three claim the conclusion follows necessarily (a categorical syllogism, modus ponens and a deduction from a stated rule).',
      hi: 'देखे गए उदाहरणों से भविष्य के बारे में सामान्यीकरण केवल संभाव्य निष्कर्ष देता है — यह आगमन है। बाकी तीनों में निष्कर्ष अनिवार्य रूप से निकलने का दावा है (न्याय-वाक्य, Modus ponens और दिए गए नियम से निगमन)।'
    }
  },
  {
    id: 'p6-q7', unit: 'p6', topic: 'p6-t3', kind: 'pyq',
    q: { en: 'Premises: (i) All dogs are animals. (ii) Some animals are cats.<br>Conclusion: Some dogs are cats.<br>Which statement is correct?', hi: 'आधार-वाक्य: (i) सभी कुत्ते पशु हैं। (ii) कुछ पशु बिल्लियाँ हैं।<br>निष्कर्ष: कुछ कुत्ते बिल्लियाँ हैं।<br>कौन-सा कथन सही है?' },
    options: [
      { en: 'The argument is valid', hi: 'तर्क वैध है' },
      { en: 'It is invalid due to the fallacy of four terms', hi: 'चतुष्पद दोष के कारण अवैध है' },
      { en: 'It is invalid due to illicit major', hi: 'अनुचित साध्य दोष (Illicit major) के कारण अवैध है' },
      { en: 'It is invalid due to undistributed middle', hi: 'अव्याप्त मध्य पद दोष (Undistributed middle) के कारण अवैध है' }
    ],
    answer: 3,
    explain: {
      en: 'The middle term “animals” is the predicate of an A proposition (not distributed) and the subject of an I proposition (not distributed). It is never distributed → undistributed middle. There are only three terms, and no term is distributed in the conclusion (I), so illicit major is not the issue.',
      hi: 'मध्य पद “पशु” A प्रतिज्ञप्ति का विधेय (अव्याप्त) और I प्रतिज्ञप्ति का उद्देश्य (अव्याप्त) है — कहीं भी व्याप्त नहीं → अव्याप्त मध्य पद दोष। पद केवल तीन हैं, और निष्कर्ष (I) में कोई पद व्याप्त नहीं, अतः अनुचित साध्य दोष नहीं।'
    }
  },
  {
    id: 'p6-q8', unit: 'p6', topic: 'p6-t3', kind: 'pyq',
    q: { en: 'Match List-I (Fallacy) with List-II (Description):<br>List-I: (A) Ad hominem (B) Ad populum (C) Ad verecundiam (D) Petitio principii<br>List-II: (I) Appeal to an inappropriate authority (II) Conclusion assumed in the premise (III) Attack on the person (IV) Appeal to the masses', hi: 'सूची-I (तर्कदोष) को सूची-II (विवरण) से सुमेलित कीजिए:<br>सूची-I: (A) Ad hominem (B) Ad populum (C) Ad verecundiam (D) Petitio principii<br>सूची-II: (I) अनुचित प्राधिकार की अपील (II) निष्कर्ष आधार-वाक्य में पहले से मान लिया गया (III) व्यक्ति पर आक्षेप (IV) जनसमूह की अपील' },
    options: [
      'A-III, B-IV, C-II, D-I',
      'A-IV, B-III, C-I, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-I, B-IV, C-III, D-II'
    ],
    answer: 2,
    explain: {
      en: 'Ad hominem = against the person (III); ad populum = appeal to the people (IV); ad verecundiam = appeal to (misplaced) authority (I); petitio principii = begging the question (II). The other options swap these pairs.',
      hi: 'Ad hominem = व्यक्ति पर आक्षेप (III); Ad populum = जनता की अपील (IV); Ad verecundiam = अनुचित प्राधिकार (I); Petitio principii = चक्रक दोष (II)। अन्य विकल्पों में ये युग्म बदले हुए हैं।'
    }
  },
  {
    id: 'p6-q9', unit: 'p6', topic: 'p6-t3', kind: 'practice',
    q: { en: '“No one has proved that ghosts do not exist; therefore ghosts exist.” Which fallacy is committed?', hi: '“किसी ने सिद्ध नहीं किया कि भूत नहीं होते; अतः भूत होते हैं।” इसमें कौन-सा तर्कदोष है?' },
    options: [
      { en: 'Ad baculum', hi: 'Ad baculum (बल की अपील)' },
      { en: 'Ad ignorantiam', hi: 'Ad ignorantiam (अज्ञान से तर्क)' },
      { en: 'Ad misericordiam', hi: 'Ad misericordiam (दया की अपील)' },
      { en: 'Composition', hi: 'संयोजन दोष (Composition)' }
    ],
    answer: 1,
    explain: {
      en: 'Arguing that something is true because it has not been proved false is the appeal to ignorance. Ad baculum uses threat, ad misericordiam uses pity, and composition wrongly transfers a property from parts to the whole.',
      hi: 'किसी बात को इसलिए सत्य मानना कि वह असत्य सिद्ध नहीं हुई — अज्ञान से तर्क है। Ad baculum धमकी पर, Ad misericordiam दया पर आधारित है, और संयोजन दोष अंशों का गुण गलत ढंग से पूर्ण पर लगाता है।'
    }
  },
  {
    id: 'p6-q10', unit: 'p6', topic: 'p6-t3', kind: 'practice',
    q: { en: 'Ornithology : Birds :: Entomology : ?', hi: 'पक्षी-विज्ञान (Ornithology) : पक्षी :: कीट-विज्ञान (Entomology) : ?' },
    options: [
      { en: 'Words', hi: 'शब्द' },
      { en: 'Fishes', hi: 'मछलियाँ' },
      { en: 'Fossils', hi: 'जीवाश्म' },
      { en: 'Insects', hi: 'कीट' }
    ],
    answer: 3,
    explain: {
      en: 'Relation: science – what it studies. Entomology studies insects. Words relate to etymology, fishes to ichthyology, fossils to palaeontology.',
      hi: 'संबंध: विज्ञान – अध्ययन का विषय। Entomology कीटों का अध्ययन है। शब्द — Etymology, मछलियाँ — Ichthyology, जीवाश्म — Palaeontology से संबंधित हैं।'
    }
  },
  {
    id: 'p6-q11', unit: 'p6', topic: 'p6-t4', kind: 'pyq',
    q: { en: 'Match List-I (School) with List-II (Number of pramanas accepted):<br>List-I: (A) Charvaka (B) Vaisheshika (C) Samkhya (D) Nyaya<br>List-II: (I) Four (II) One (III) Three (IV) Two', hi: 'सूची-I (दर्शन) को सूची-II (स्वीकृत प्रमाणों की संख्या) से सुमेलित कीजिए:<br>सूची-I: (A) चार्वाक (B) वैशेषिक (C) सांख्य (D) न्याय<br>सूची-II: (I) चार (II) एक (III) तीन (IV) दो' },
    options: [
      'A-II, B-IV, C-III, D-I',
      'A-II, B-III, C-IV, D-I',
      'A-IV, B-II, C-III, D-I',
      'A-II, B-IV, C-I, D-III'
    ],
    answer: 0,
    explain: {
      en: 'Charvaka – 1 (perception); Vaisheshika – 2 (perception, inference); Samkhya – 3 (+ testimony); Nyaya – 4 (+ comparison). Other options misplace Vaisheshika/Samkhya/Nyaya.',
      hi: 'चार्वाक – 1 (प्रत्यक्ष); वैशेषिक – 2 (प्रत्यक्ष, अनुमान); सांख्य – 3 (+ शब्द); न्याय – 4 (+ उपमान)। अन्य विकल्प वैशेषिक/सांख्य/न्याय को गलत जोड़ते हैं।'
    }
  },
  {
    id: 'p6-q12', unit: 'p6', topic: 'p6-t4', kind: 'pyq',
    q: { en: '“Devadatta is fat but he does not eat during the day; hence he must be eating at night.” This knowledge is obtained through which pramana?', hi: '“देवदत्त मोटा है परंतु दिन में भोजन नहीं करता; अतः वह अवश्य रात में भोजन करता है।” यह ज्ञान किस प्रमाण से प्राप्त होता है?' },
    options: [
      { en: 'Upamana', hi: 'उपमान' },
      { en: 'Anupalabdhi', hi: 'अनुपलब्धि' },
      { en: 'Arthapatti', hi: 'अर्थापत्ति' },
      { en: 'Shabda', hi: 'शब्द' }
    ],
    answer: 2,
    explain: {
      en: 'Arthapatti (postulation) assumes a fact (eating at night) to explain an apparent conflict (fat yet not eating by day). Upamana is knowledge by similarity, anupalabdhi is knowledge of absence, shabda is reliable testimony.',
      hi: 'अर्थापत्ति में किसी विरोधाभास (मोटा पर दिन में नहीं खाता) को समझाने के लिए एक तथ्य (रात में खाना) की कल्पना की जाती है। उपमान सादृश्य से ज्ञान है, अनुपलब्धि अभाव का ज्ञान, शब्द आप्त वचन।'
    }
  },
  {
    id: 'p6-q13', unit: 'p6', topic: 'p6-t4', kind: 'pyq',
    q: { en: 'Arrange the five members (avayavas) of the Nyaya syllogism in the correct order:<br>(A) Upanaya (B) Pratijna (C) Nigamana (D) Hetu (E) Udaharana', hi: 'न्याय के पंचावयव वाक्य के अवयवों को सही क्रम में लगाइए:<br>(A) उपनय (B) प्रतिज्ञा (C) निगमन (D) हेतु (E) उदाहरण' },
    options: [
      'B, D, A, E, C',
      'D, B, E, A, C',
      'B, E, D, A, C',
      'B, D, E, A, C'
    ],
    answer: 3,
    explain: {
      en: 'Order: Pratijna (proposition) → Hetu (reason) → Udaharana (example with vyapti) → Upanaya (application) → Nigamana (conclusion). The other sequences place hetu, udaharana or upanaya wrongly.',
      hi: 'क्रम: प्रतिज्ञा → हेतु → उदाहरण (व्याप्ति सहित) → उपनय → निगमन। अन्य क्रमों में हेतु, उदाहरण या उपनय गलत स्थान पर हैं।'
    }
  },
  {
    id: 'p6-q14', unit: 'p6', topic: 'p6-t4', kind: 'pyq',
    q: { en: '“Sound is eternal because it is produced.” Which hetvabhasa is present here?', hi: '“शब्द नित्य है क्योंकि वह उत्पन्न होता है।” इसमें कौन-सा हेत्वाभास है?' },
    options: [
      { en: 'Viruddha', hi: 'विरुद्ध' },
      { en: 'Savyabhichara', hi: 'सव्यभिचार' },
      { en: 'Asiddha', hi: 'असिद्ध' },
      { en: 'Satpratipaksha', hi: 'सत्प्रतिपक्ष' }
    ],
    answer: 0,
    explain: {
      en: 'Whatever is produced is non-eternal, so the reason proves the opposite of the conclusion — viruddha (contradictory reason). Savyabhichara is an irregular reason found with both sadhya and its absence; asiddha is an unproved reason; satpratipaksha is a reason counter-balanced by another equally strong reason.',
      hi: 'जो उत्पन्न होता है वह अनित्य होता है, अतः हेतु निष्कर्ष का उल्टा सिद्ध करता है — विरुद्ध। सव्यभिचार में हेतु साध्य और उसके अभाव दोनों के साथ रहता है; असिद्ध में हेतु स्वयं असिद्ध है; सत्प्रतिपक्ष में समान बल वाला विरोधी हेतु उपस्थित होता है।'
    }
  },
  {
    id: 'p6-q15', unit: 'p6', topic: 'p6-t4', kind: 'practice',
    q: { en: 'In the inference “The hill has fire because it has smoke”, the term “smoke” is called:', hi: 'अनुमान “पर्वत में अग्नि है क्योंकि उसमें धुआँ है” में “धुआँ” को क्या कहते हैं?' },
    options: [
      { en: 'Paksha', hi: 'पक्ष' },
      { en: 'Hetu (linga)', hi: 'हेतु (लिंग)' },
      { en: 'Sadhya', hi: 'साध्य' },
      { en: 'Drishtanta', hi: 'दृष्टान्त' }
    ],
    answer: 1,
    explain: {
      en: 'Smoke is the mark (linga) or reason (hetu) — the middle term. The hill is paksha (minor term), fire is sadhya (major term), and the kitchen would be the drishtanta (example).',
      hi: 'धुआँ चिह्न (लिंग) या हेतु है — मध्य पद। पर्वत पक्ष (पक्ष पद), अग्नि साध्य (साध्य पद), और रसोईघर दृष्टान्त (उदाहरण) होगा।'
    }
  }
);
