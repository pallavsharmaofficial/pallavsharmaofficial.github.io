window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p5',
  paper: 1,
  code: 'Unit V',
  title: { en: 'Mathematical Reasoning and Aptitude', hi: 'गणितीय तर्क एवं अभिक्षमता' },
  tier: 2,
  weight: { en: '~5 questions (10 marks)', hi: '~5 प्रश्न (10 अंक)' },
  hours: 3,
  overview: {
    en: 'This unit has two parts: reasoning (number series, letter series, codes, blood relations, classification) and aptitude (fractions, time & distance, ratio & proportion, percentages, profit & loss, interest, averages). Questions are Class 8–10 level; speed comes from shortcuts. There is no negative marking, so attempt every question — and verify by plugging the option back into the question when stuck.',
    hi: 'इस इकाई के दो भाग हैं: तर्क (संख्या श्रृंखला, अक्षर श्रृंखला, कूटलेखन, रक्त संबंध, वर्गीकरण) और अभिक्षमता (भिन्न, समय व दूरी, अनुपात व समानुपात, प्रतिशत, लाभ व हानि, ब्याज, औसत)। प्रश्न कक्षा 8–10 स्तर के होते हैं; गति शॉर्टकट से आती है। नकारात्मक अंकन नहीं है, इसलिए हर प्रश्न करें — और अटकने पर विकल्प को प्रश्न में रखकर जाँचें।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'R.S. Aggarwal — Quantitative Aptitude', 'R.S. Aggarwal — A Modern Approach to Verbal & Non-Verbal Reasoning'],
  topics: [
    {
      id: 'p5-t1',
      title: { en: 'Number Series and Letter Series', hi: 'संख्या श्रृंखला एवं अक्षर श्रृंखला' },
      concept: {
        en: '<p><b>Number series — check in this order</b>:</p><ul><li><b>1. Differences</b>: write differences between terms; if not constant, take differences again (second-order).</li><li><b>2. Multiplication/division</b>: ×2, ×3, or ×2+1, ×2−1 type.</li><li><b>3. Squares/cubes</b>: 1, 4, 9, 16… ; 1, 8, 27…; or n²±1, n³±1; n(n+1) = 2, 6, 12, 20, 30…</li><li><b>4. Primes</b>: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29…</li><li><b>5. Alternate series</b>: two series mixed (odd and even positions).</li><li><b>6. Sum of previous terms</b>: Fibonacci-type 1, 1, 2, 3, 5, 8…</li></ul><p><b>Letter series</b>: convert letters to positions. Learn <b>EJOTY</b> = 5, 10, 15, 20, 25. Reverse position = 27 − position (A↔Z, B↔Y…). Check gaps (+1, +2, +3…), skipping, and alternate patterns.</p>',
        hi: '<p><b>संख्या श्रृंखला — इस क्रम में जाँचें</b>:</p><ul><li><b>1. अंतर</b>: पदों के बीच अंतर लिखें; यदि स्थिर न हो तो फिर से अंतर लें (द्वितीय-क्रम)।</li><li><b>2. गुणा/भाग</b>: ×2, ×3, या ×2+1, ×2−1 प्रकार।</li><li><b>3. वर्ग/घन</b>: 1, 4, 9, 16… ; 1, 8, 27…; या n²±1, n³±1; n(n+1) = 2, 6, 12, 20, 30…</li><li><b>4. अभाज्य संख्याएँ</b>: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29…</li><li><b>5. एकांतर श्रृंखला</b>: दो श्रृंखलाएँ मिली हुई (विषम और सम स्थान)।</li><li><b>6. पिछले पदों का योग</b>: फ़िबोनाची प्रकार 1, 1, 2, 3, 5, 8…</li></ul><p><b>अक्षर श्रृंखला</b>: अक्षरों को स्थान-संख्या में बदलें। <b>EJOTY</b> = 5, 10, 15, 20, 25 याद करें। उलटा स्थान = 27 − स्थान (A↔Z, B↔Y…)। अंतर (+1, +2, +3…), छोड़ना और एकांतर पैटर्न जाँचें।</p>'
      },
      keyPoints: [
        { en: 'Always try differences first; most NET series are difference-based.', hi: 'हमेशा पहले अंतर देखें; NET की अधिकतर श्रृंखलाएँ अंतर-आधारित होती हैं।' },
        { en: 'If numbers grow very fast, think multiplication or squares/cubes.', hi: 'यदि संख्याएँ बहुत तेज़ी से बढ़ें, तो गुणा या वर्ग/घन सोचें।' },
        { en: 'n(n+1): 2, 6, 12, 20, 30, 42; n²−1: 0, 3, 8, 15, 24, 35.', hi: 'n(n+1): 2, 6, 12, 20, 30, 42; n²−1: 0, 3, 8, 15, 24, 35।' },
        { en: '2ⁿ−1: 1, 3, 7, 15, 31, 63, 127 (each term ×2 + 1).', hi: '2ⁿ−1: 1, 3, 7, 15, 31, 63, 127 (हर पद ×2 + 1)।' },
        { en: 'EJOTY = 5, 10, 15, 20, 25 for quick letter positions.', hi: 'तुरंत अक्षर स्थान के लिए EJOTY = 5, 10, 15, 20, 25।' },
        { en: 'Opposite letter: position sum = 27 (e.g. C=3 ↔ X=24).', hi: 'विपरीत अक्षर: स्थानों का योग = 27 (जैसे C=3 ↔ X=24)।' },
        { en: 'For a wrong-number question, find the pattern from most terms, then spot the misfit.', hi: 'गलत संख्या वाले प्रश्न में अधिकतर पदों से पैटर्न निकालें, फिर बेमेल पद खोजें।' }
      ],
      example: {
        en: 'Worked: 5, 11, 23, 47, 95, ? → differences 6, 12, 24, 48 (doubling) → next difference 96 → 95 + 96 = 191. Check with ×2+1: 5×2+1 = 11, 11×2+1 = 23 … 95×2+1 = 191 ✔.<br>Letter: B, E, I, N, ? → positions 2, 5, 9, 14 → gaps +3, +4, +5 → next +6 → 20 = T.',
        hi: 'हल: 5, 11, 23, 47, 95, ? → अंतर 6, 12, 24, 48 (दोगुना) → अगला अंतर 96 → 95 + 96 = 191। ×2+1 से जाँच: 5×2+1 = 11, 11×2+1 = 23 … 95×2+1 = 191 ✔।<br>अक्षर: B, E, I, N, ? → स्थान 2, 5, 9, 14 → अंतर +3, +4, +5 → अगला +6 → 20 = T।'
      },
      table: {
        title: 'Letter positions (forward / reverse)',
        head: ['Letter', 'A', 'E', 'J', 'O', 'T', 'Y', 'Z'],
        rows: [
          ['Forward', '1', '5', '10', '15', '20', '25', '26'],
          ['Reverse (27−n)', '26', '22', '17', '12', '7', '2', '1']
        ]
      },
      trick: {
        en: 'Series checklist "D-M-S-P-A-F": Difference, Multiply, Squares/cubes, Primes, Alternate, Fibonacci. Letters: "EJOTY".',
        hi: 'श्रृंखला जाँच-सूची "अं-गु-व-अ-ए-फ़ि": अंतर, गुणा, वर्ग/घन, अभाज्य, एकांतर, फ़िबोनाची। अक्षर: "EJOTY"।'
      },
      mindmap: {
        label: 'Series',
        children: [
          { label: 'Number', children: [{ label: 'Differences (1st, 2nd order)' }, { label: '×, ×±1' }, { label: 'Squares, cubes, n(n+1)' }, { label: 'Primes, alternate' }] },
          { label: 'Letter', children: [{ label: 'EJOTY positions' }, { label: 'Reverse = 27−n' }, { label: 'Increasing gaps' }] }
        ]
      },
      asked: {
        en: '"Find the next term", "find the missing term", or "find the wrong term" in number series; letter series with increasing gaps or letter groups (e.g. AZ, BY, CX…).',
        hi: 'संख्या श्रृंखला में "अगला पद", "लुप्त पद" या "गलत पद" ज्ञात करना; बढ़ते अंतर वाली अक्षर श्रृंखला या अक्षर-समूह (जैसे AZ, BY, CX…)।'
      }
    },
    {
      id: 'p5-t2',
      title: { en: 'Codes, Blood Relations and Classification', hi: 'कूटलेखन, रक्त संबंध एवं वर्गीकरण' },
      concept: {
        en: '<p><b>Coding–decoding</b>: find the rule by comparing word and code letter by letter.</p><ul><li><b>Shift</b>: each letter +1, −1, +2… (COLD → DPME is +1).</li><li><b>Reverse</b>: word written backwards, possibly with a shift.</li><li><b>Opposite letters</b>: A↔Z, B↔Y (sum 27).</li><li><b>Number coding</b>: letters replaced by positions, or sums of positions.</li><li><b>Substitution</b>: "if sky is called sea, sea is called water…" — answer is the new name of the thing asked.</li></ul><p><b>Blood relations</b>: draw a family tree — use <b>+</b> for male, <b>−</b> for female, horizontal line for siblings, vertical line for generations, double line for married couple. Start from the <i>end</i> of a "pointing to a photo" sentence ("my father\'s only son" = me/myself if speaker is male).</p><p>Key terms: father\'s/mother\'s brother = uncle; brother\'s/sister\'s son = nephew; daughter = niece; son\'s wife = daughter-in-law; wife\'s brother = brother-in-law; mother\'s/father\'s mother = grandmother.</p><p><b>Classification (odd one out)</b>: find the common property of three options — prime/even/square/cube numbers, divisibility, same letter-gap pattern, same category of words (e.g. rivers vs mountains). The one breaking the property is the answer.</p>',
        hi: '<p><b>कूटलेखन–कूटवाचन (Coding–decoding)</b>: शब्द और कोड को अक्षर-दर-अक्षर मिलाकर नियम खोजें।</p><ul><li><b>खिसकाना (Shift)</b>: हर अक्षर +1, −1, +2… (COLD → DPME में +1)।</li><li><b>उलटा</b>: शब्द उलटा लिखा गया, संभवतः खिसकाव के साथ।</li><li><b>विपरीत अक्षर</b>: A↔Z, B↔Y (योग 27)।</li><li><b>संख्या कूटलेखन</b>: अक्षरों के स्थान पर उनकी स्थान-संख्या, या स्थानों का योग।</li><li><b>प्रतिस्थापन</b>: "यदि आकाश को समुद्र कहें, समुद्र को जल कहें…" — उत्तर पूछी गई वस्तु का नया नाम है।</li></ul><p><b>रक्त संबंध</b>: वंश-वृक्ष बनाएँ — पुरुष के लिए <b>+</b>, स्त्री के लिए <b>−</b>, भाई-बहन के लिए क्षैतिज रेखा, पीढ़ी के लिए ऊर्ध्वाधर रेखा, पति-पत्नी के लिए दोहरी रेखा। "फ़ोटो की ओर इशारा" वाले वाक्य को <i>अंत</i> से हल करें ("मेरे पिता का इकलौता पुत्र" = मैं स्वयं, यदि वक्ता पुरुष है)।</p><p>मुख्य शब्द: पिता/माता का भाई = चाचा/मामा (uncle); भाई/बहन का पुत्र = भतीजा/भांजा (nephew); पुत्री = भतीजी/भांजी (niece); पुत्र की पत्नी = पुत्रवधू; पत्नी का भाई = साला (brother-in-law); माता/पिता की माता = दादी/नानी।</p><p><b>वर्गीकरण (विषम को चुनना)</b>: तीन विकल्पों का सामान्य गुण खोजें — अभाज्य/सम/वर्ग/घन संख्याएँ, विभाज्यता, समान अक्षर-अंतर पैटर्न, शब्दों की समान श्रेणी (जैसे नदियाँ बनाम पर्वत)। जो गुण तोड़ता है वह उत्तर है।</p>'
      },
      keyPoints: [
        { en: 'In coding, compare the first and last letters first — they reveal shift or reversal quickly.', hi: 'कूटलेखन में पहले पहला और अंतिम अक्षर मिलाएँ — इनसे खिसकाव या उलटापन जल्दी पता चलता है।' },
        { en: 'Opposite letter pairs: A–Z, B–Y, C–X, D–W, E–V, F–U, G–T, H–S, I–R, J–Q, K–P, L–O, M–N.', hi: 'विपरीत अक्षर जोड़े: A–Z, B–Y, C–X, D–W, E–V, F–U, G–T, H–S, I–R, J–Q, K–P, L–O, M–N।' },
        { en: 'Blood relations: always draw the tree; never solve in the head.', hi: 'रक्त संबंध: हमेशा वंश-वृक्ष बनाएँ; मन में हल न करें।' },
        { en: 'Gender cannot be assumed from a name in strict questions — check if the data says "he/she".', hi: 'कठोर प्रश्नों में नाम से लिंग न मानें — देखें कि आँकड़ों में "वह (पुरुष/स्त्री)" दिया है या नहीं।' },
        { en: '"Only son of my grandfather" = my father (if no other son is mentioned).', hi: '"मेरे दादा का इकलौता पुत्र" = मेरे पिता (यदि कोई अन्य पुत्र न बताया हो)।' },
        { en: 'Classification: test number properties — prime, square, cube, even/odd, divisibility.', hi: 'वर्गीकरण: संख्या गुण जाँचें — अभाज्य, वर्ग, घन, सम/विषम, विभाज्यता।' }
      ],
      example: {
        en: 'Worked coding: If MONKEY is coded as XDJMNL, code TIGER.<br>Step 1: MONKEY − 1 each = LNMJDX.<br>Step 2: reverse = XDJMNL ✔ (rule found).<br>Step 3: TIGER − 1 each = SHFDQ → reverse = QDFHS.<br><br>Worked blood relation: "A is B\'s sister; C is B\'s mother; D is C\'s father. How is A related to D?" → A and B are children of C; D is C\'s father → A is D\'s granddaughter (A is female, "sister").',
        hi: 'हल (कूटलेखन): यदि MONKEY को XDJMNL लिखा जाता है, तो TIGER का कोड?<br>चरण 1: MONKEY में हर अक्षर − 1 = LNMJDX।<br>चरण 2: उलटा = XDJMNL ✔ (नियम मिल गया)।<br>चरण 3: TIGER − 1 = SHFDQ → उलटा = QDFHS।<br><br>हल (रक्त संबंध): "A, B की बहन है; C, B की माता है; D, C का पिता है। A का D से क्या संबंध है?" → A और B, C की संतान हैं; D, C का पिता है → A, D की नातिन/पोती (granddaughter) है (A स्त्री है, "बहन")।'
      },
      table: {
        title: 'Family tree symbols',
        head: ['Symbol', 'Meaning'],
        rows: [
          ['+ / −', 'Male / Female'],
          ['— (horizontal)', 'Siblings (same generation)'],
          ['| (vertical)', 'Parent–child (next generation)'],
          ['= (double line)', 'Married couple']
        ]
      },
      trick: {
        en: 'Opposite pairs memory words: "AZad", "BoY", "CruX", "DeW", "EVen", "FUn", "GiT", "HiS", "IRon", "JQ", "KeeP", "LOve", "MaN".',
        hi: 'विपरीत जोड़ों के स्मरण शब्द: "AZ-आज़ाद", "BY-बाय", "CX", "DW", "EV", "FU-फ़ुल", "GT", "HS", "IR", "JQ", "KP", "LO", "MN"।'
      },
      mindmap: {
        label: 'Reasoning',
        children: [
          { label: 'Coding', children: [{ label: 'Shift ±n' }, { label: 'Reverse' }, { label: 'Opposite (27)' }, { label: 'Number codes' }] },
          { label: 'Blood relations', children: [{ label: 'Draw tree' }, { label: '+ male, − female' }, { label: 'Solve from end' }] },
          { label: 'Classification', children: [{ label: 'Number property' }, { label: 'Letter pattern' }, { label: 'Word category' }] }
        ]
      },
      asked: {
        en: 'Letter-shift and reverse coding, "pointing to a photograph" blood-relation puzzles, and odd-one-out among numbers or letter groups.',
        hi: 'अक्षर-खिसकाव और उलटा कूटलेखन, "फ़ोटो की ओर इशारा" वाले रक्त संबंध प्रश्न, और संख्याओं या अक्षर-समूहों में विषम चुनना।'
      }
    },
    {
      id: 'p5-t3',
      title: { en: 'Fractions, Percentages, Ratio & Proportion, Profit & Loss', hi: 'भिन्न, प्रतिशत, अनुपात व समानुपात, लाभ व हानि' },
      concept: {
        en: '<p><b>Fractions ↔ percentages</b> (memorise): 1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.67%, 1/8 = 12.5%, 1/10 = 10%, 1/12 = 8.33%, 1/20 = 5%. To compare fractions, convert to decimals or cross-multiply.</p><p><b>Percentages</b>:</p><ul><li>If A is r% more than B, then B is <b>r/(100+r) × 100</b>% less than A.</li><li>If A is r% less than B, then B is <b>r/(100−r) × 100</b>% more than A.</li><li>Successive change a% and b%: net = <b>a + b + ab/100</b> (use minus sign for decrease).</li></ul><p><b>Ratio & proportion</b>: to divide amount T in ratio a : b : c → share of a = T × a/(a+b+c). If a : b = c : d then ad = bc. Combine ratios A:B and B:C by making B equal.</p><p><b>Profit & loss</b>: Profit% = (Profit/CP) × 100 (always on CP unless stated). SP = CP × (100 + P%)/100. Marked price with discount: SP = MP × (100 − d%)/100. Marking up m% and discount d% → net profit% = m − d − md/100. Two items sold at the same SP, one at x% profit and the other at x% loss → always a <b>loss of x²/100 %</b>.</p>',
        hi: '<p><b>भिन्न ↔ प्रतिशत</b> (याद करें): 1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.67%, 1/8 = 12.5%, 1/10 = 10%, 1/12 = 8.33%, 1/20 = 5%। भिन्नों की तुलना हेतु दशमलव में बदलें या तिर्यक गुणा करें।</p><p><b>प्रतिशत</b>:</p><ul><li>यदि A, B से r% अधिक है, तो B, A से <b>r/(100+r) × 100</b>% कम है।</li><li>यदि A, B से r% कम है, तो B, A से <b>r/(100−r) × 100</b>% अधिक है।</li><li>क्रमिक परिवर्तन a% और b%: शुद्ध = <b>a + b + ab/100</b> (कमी के लिए ऋण चिह्न)।</li></ul><p><b>अनुपात व समानुपात</b>: राशि T को a : b : c में बाँटना → a का भाग = T × a/(a+b+c)। यदि a : b = c : d तो ad = bc। A:B और B:C को मिलाने के लिए B को बराबर करें।</p><p><b>लाभ व हानि</b>: लाभ% = (लाभ/क्रय मूल्य) × 100 (जब तक न कहा जाए, सदा क्रय मूल्य पर)। विक्रय मूल्य = क्रय मूल्य × (100 + लाभ%)/100। अंकित मूल्य पर छूट: विक्रय मूल्य = अंकित मूल्य × (100 − छूट%)/100। m% अधिक अंकित कर d% छूट → शुद्ध लाभ% = m − d − md/100। दो वस्तुएँ समान विक्रय मूल्य पर, एक x% लाभ और दूसरी x% हानि पर → सदा <b>x²/100 % हानि</b>।</p>'
      },
      keyPoints: [
        { en: 'A is 25% more than B → B is 20% less than A (25/125).', hi: 'A, B से 25% अधिक → B, A से 20% कम (25/125)।' },
        { en: 'Successive changes: a + b + ab/100. E.g. +10% then −10% = −1%.', hi: 'क्रमिक परिवर्तन: a + b + ab/100। जैसे +10% फिर −10% = −1%।' },
        { en: 'Share in ratio = Total × (own part / sum of parts).', hi: 'अनुपात में भाग = कुल × (अपना भाग / भागों का योग)।' },
        { en: 'Profit and loss percentages are on cost price; discount is on marked price.', hi: 'लाभ और हानि प्रतिशत क्रय मूल्य पर; छूट अंकित मूल्य पर।' },
        { en: 'Mark-up 20%, discount 10% → profit 20 − 10 − 2 = 8%.', hi: '20% अधिक अंकन, 10% छूट → लाभ 20 − 10 − 2 = 8%।' },
        { en: 'Same SP, x% gain and x% loss → net loss x²/100 %.', hi: 'समान विक्रय मूल्य, x% लाभ और x% हानि → शुद्ध हानि x²/100 %।' },
        { en: 'Largest fraction: convert to decimals — e.g. 2/3 = 0.667 > 7/11 = 0.636 > 5/8 = 0.625 > 3/5 = 0.6.', hi: 'सबसे बड़ा भिन्न: दशमलव में बदलें — जैसे 2/3 = 0.667 > 7/11 = 0.636 > 5/8 = 0.625 > 3/5 = 0.6।' }
      ],
      example: {
        en: 'Worked 1: A shopkeeper buys a bag for ₹800 and sells it for ₹920. Profit = 120; Profit% = 120/800 × 100 = 15%.<br>Worked 2: Price of rice rises by 25%. By what % must a family reduce consumption to keep expenditure same? = 25/(100+25) × 100 = 20%.<br>Worked 3: A : B = 2 : 3 and B : C = 4 : 5. Make B equal (LCM 12): A : B = 8 : 12, B : C = 12 : 15 → A : B : C = 8 : 12 : 15.',
        hi: 'हल 1: दुकानदार एक बैग ₹800 में खरीदकर ₹920 में बेचता है। लाभ = 120; लाभ% = 120/800 × 100 = 15%।<br>हल 2: चावल का मूल्य 25% बढ़ता है। व्यय समान रखने के लिए परिवार को उपभोग कितने % घटाना होगा? = 25/(100+25) × 100 = 20%।<br>हल 3: A : B = 2 : 3 और B : C = 4 : 5। B बराबर करें (LCM 12): A : B = 8 : 12, B : C = 12 : 15 → A : B : C = 8 : 12 : 15।'
      },
      table: {
        title: 'Fraction–percentage table',
        head: ['Fraction', '1/2', '1/3', '1/4', '1/5', '1/6', '1/8', '1/12'],
        rows: [
          ['Percent', '50%', '33.33%', '25%', '20%', '16.67%', '12.5%', '8.33%']
        ]
      },
      trick: {
        en: 'Percent "more → less" flip: divide by the bigger base (100 + r). Profit on CP, Discount on MP — "C for Cost, M for Marked".',
        hi: 'प्रतिशत "अधिक → कम" उलट: बड़े आधार (100 + r) से भाग दें। लाभ क्रय मूल्य पर, छूट अंकित मूल्य पर।'
      },
      mindmap: {
        label: 'Arithmetic I',
        children: [
          { label: 'Fractions', children: [{ label: 'Fraction ↔ %' }, { label: 'Compare by decimal' }] },
          { label: 'Percentage', children: [{ label: 'r/(100±r)' }, { label: 'a + b + ab/100' }] },
          { label: 'Ratio', children: [{ label: 'Share = T × part/sum' }, { label: 'Combine via common term' }] },
          { label: 'Profit & Loss', children: [{ label: 'On CP' }, { label: 'Discount on MP' }, { label: 'x²/100 loss' }] }
        ]
      },
      asked: {
        en: 'NET often gives a short data set (table) and asks percentage change, ratio between two values or average — so percentage and ratio speed also helps in Data Interpretation (Unit VII). Direct word problems on profit/discount and ratio division also appear.',
        hi: 'NET प्रायः एक छोटा आँकड़ा-समूह (तालिका) देकर प्रतिशत परिवर्तन, दो मानों का अनुपात या औसत पूछता है — इसलिए प्रतिशत और अनुपात की गति आँकड़ा व्याख्या (इकाई VII) में भी काम आती है। लाभ/छूट और अनुपात विभाजन पर सीधे प्रश्न भी आते हैं।'
      }
    },
    {
      id: 'p5-t4',
      title: { en: 'Time & Distance, Interest and Averages', hi: 'समय व दूरी, ब्याज एवं औसत' },
      concept: {
        en: '<p><b>Time & distance</b>: Speed = Distance / Time. km/h → m/s: × <b>5/18</b>; m/s → km/h: × <b>18/5</b>.</p><ul><li>Average speed for equal distances at speeds x and y = <b>2xy/(x + y)</b> (not the simple average).</li><li>Train crossing a pole/man: distance = length of train. Crossing a platform/bridge: distance = train length + platform length.</li><li>Relative speed: same direction = difference; opposite direction = sum.</li></ul><p><b>Interest</b>:</p><ul><li>Simple interest SI = <b>P × R × T / 100</b>.</li><li>Compound amount A = <b>P(1 + R/100)ᵀ</b>; CI = A − P.</li><li>CI − SI for 2 years = <b>P(R/100)²</b>; for 3 years = P(R/100)²(3 + R/100).</li><li>Money doubles in T years at SI → R = 100/T.</li></ul><p><b>Averages</b>: Average = Sum / Number. Sum = Average × Number. When an item is removed or added, work with sums: removed value = old sum − new sum. Average of consecutive numbers = (first + last)/2. Average of first n natural numbers = (n + 1)/2.</p>',
        hi: '<p><b>समय व दूरी</b>: चाल = दूरी / समय। km/h → m/s: × <b>5/18</b>; m/s → km/h: × <b>18/5</b>।</p><ul><li>समान दूरी x और y चाल से तय करने पर औसत चाल = <b>2xy/(x + y)</b> (साधारण औसत नहीं)।</li><li>रेलगाड़ी द्वारा खंभा/व्यक्ति पार करना: दूरी = रेलगाड़ी की लंबाई। प्लेटफ़ॉर्म/पुल पार करना: दूरी = रेलगाड़ी की लंबाई + प्लेटफ़ॉर्म की लंबाई।</li><li>सापेक्ष चाल: एक ही दिशा = अंतर; विपरीत दिशा = योग।</li></ul><p><b>ब्याज</b>:</p><ul><li>साधारण ब्याज SI = <b>P × R × T / 100</b>।</li><li>चक्रवृद्धि मिश्रधन A = <b>P(1 + R/100)ᵀ</b>; CI = A − P।</li><li>2 वर्ष के लिए CI − SI = <b>P(R/100)²</b>; 3 वर्ष के लिए = P(R/100)²(3 + R/100)।</li><li>साधारण ब्याज पर धन T वर्ष में दोगुना → R = 100/T।</li></ul><p><b>औसत</b>: औसत = योग / संख्या। योग = औसत × संख्या। कोई पद हटाने या जोड़ने पर योग से काम करें: हटाया गया मान = पुराना योग − नया योग। क्रमागत संख्याओं का औसत = (पहला + अंतिम)/2। पहली n प्राकृत संख्याओं का औसत = (n + 1)/2।</p>'
      },
      keyPoints: [
        { en: 'km/h × 5/18 = m/s (72 km/h = 20 m/s; 54 km/h = 15 m/s; 36 km/h = 10 m/s).', hi: 'km/h × 5/18 = m/s (72 km/h = 20 m/s; 54 km/h = 15 m/s; 36 km/h = 10 m/s)।' },
        { en: 'Equal distances at x and y → average speed 2xy/(x+y). 40 and 60 → 48 km/h.', hi: 'समान दूरी x और y चाल पर → औसत चाल 2xy/(x+y)। 40 और 60 → 48 km/h।' },
        { en: 'Train + platform: add both lengths.', hi: 'रेलगाड़ी + प्लेटफ़ॉर्म: दोनों लंबाइयाँ जोड़ें।' },
        { en: 'SI = PRT/100; CI amount = P(1+R/100)ᵀ.', hi: 'SI = PRT/100; CI मिश्रधन = P(1+R/100)ᵀ।' },
        { en: 'CI − SI (2 years) = P(R/100)². ₹10,000 at 10% → ₹100.', hi: 'CI − SI (2 वर्ष) = P(R/100)²। ₹10,000 पर 10% → ₹100।' },
        { en: 'Averages: always convert to sums before adding/removing items.', hi: 'औसत: पद जोड़ने/हटाने से पहले सदा योग में बदलें।' },
        { en: 'Average of first n natural numbers = (n+1)/2.', hi: 'पहली n प्राकृत संख्याओं का औसत = (n+1)/2।' }
      ],
      example: {
        en: 'Worked 1: A 200 m train at 72 km/h crosses a 300 m platform. Speed = 72 × 5/18 = 20 m/s; distance = 200 + 300 = 500 m; time = 500/20 = 25 s.<br>Worked 2: SI on ₹5,000 at 8% for 3 years = 5000 × 8 × 3/100 = ₹1,200.<br>Worked 3: Average of 5 numbers = 20 → sum 100. After removing one, average of 4 = 18 → sum 72. Removed number = 100 − 72 = 28.',
        hi: 'हल 1: 200 m लंबी रेलगाड़ी 72 km/h से 300 m प्लेटफ़ॉर्म पार करती है। चाल = 72 × 5/18 = 20 m/s; दूरी = 200 + 300 = 500 m; समय = 500/20 = 25 s।<br>हल 2: ₹5,000 पर 8% की दर से 3 वर्ष का साधारण ब्याज = 5000 × 8 × 3/100 = ₹1,200।<br>हल 3: 5 संख्याओं का औसत = 20 → योग 100। एक हटाने पर 4 का औसत = 18 → योग 72। हटाई गई संख्या = 100 − 72 = 28।'
      },
      table: {
        title: 'Key formulas',
        head: ['Topic', 'Formula'],
        rows: [
          ['Speed conversion', 'km/h × 5/18 = m/s'],
          ['Average speed (equal distance)', '2xy/(x+y)'],
          ['Simple interest', 'PRT/100'],
          ['Compound amount', 'P(1+R/100)^T'],
          ['CI − SI (2 yrs)', 'P(R/100)²'],
          ['Average', 'Sum / Count']
        ]
      },
      trick: {
        en: '"5/18 to make it smaller (to m/s), 18/5 to make it bigger (to km/h)." Average speed is a harmonic mean — always a little less than the simple average.',
        hi: '"छोटा करना हो (m/s में) तो 5/18, बड़ा करना हो (km/h में) तो 18/5।" औसत चाल हरात्मक माध्य है — साधारण औसत से सदा थोड़ी कम।'
      },
      mindmap: {
        label: 'Arithmetic II',
        children: [
          { label: 'Time & Distance', children: [{ label: '×5/18, ×18/5' }, { label: '2xy/(x+y)' }, { label: 'Train + platform' }, { label: 'Relative speed' }] },
          { label: 'Interest', children: [{ label: 'SI = PRT/100' }, { label: 'CI = P(1+R/100)^T − P' }, { label: 'CI−SI = P(R/100)²' }] },
          { label: 'Averages', children: [{ label: 'Sum = avg × n' }, { label: 'Removed = old sum − new sum' }] }
        ]
      },
      asked: {
        en: 'Average speed for a round trip, train crossing problems, CI − SI difference, simple interest doubling time, and average-change problems (one value removed/replaced).',
        hi: 'आने-जाने की औसत चाल, रेलगाड़ी पार करने के प्रश्न, CI − SI अंतर, साधारण ब्याज पर दोगुना होने का समय, और औसत परिवर्तन के प्रश्न (एक मान हटाना/बदलना)।'
      }
    }
  ]
});

window.NETDATA.questions.push(
  {
    id: 'p5-q1', unit: 'p5', topic: 'p5-t1', kind: 'pyq',
    q: { en: 'Find the next term: 2, 6, 12, 20, 30, ?', hi: 'अगला पद ज्ञात कीजिए: 2, 6, 12, 20, 30, ?' },
    options: ['40', '42', '44', '48'],
    answer: 1,
    explain: { en: 'Differences: 4, 6, 8, 10 → next 12 → 30 + 12 = 42. Also n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42. 40, 44, 48 do not fit either pattern.', hi: 'अंतर: 4, 6, 8, 10 → अगला 12 → 30 + 12 = 42। n(n+1) से भी: 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42। 40, 44, 48 किसी पैटर्न में नहीं बैठते।' }
  },
  {
    id: 'p5-q2', unit: 'p5', topic: 'p5-t1', kind: 'pyq',
    q: { en: 'Find the next term: 3, 7, 15, 31, 63, ?', hi: 'अगला पद ज्ञात कीजिए: 3, 7, 15, 31, 63, ?' },
    options: ['124', '126', '127', '128'],
    answer: 2,
    explain: { en: 'Each term = previous × 2 + 1: 3→7→15→31→63→127. (Differences 4, 8, 16, 32, 64 also give 63 + 64 = 127.) 126 is ×2 only; 128 is ×2+2.', hi: 'हर पद = पिछला × 2 + 1: 3→7→15→31→63→127। (अंतर 4, 8, 16, 32, 64 से भी 63 + 64 = 127।) 126 केवल ×2 है; 128 = ×2+2।' }
  },
  {
    id: 'p5-q3', unit: 'p5', topic: 'p5-t1', kind: 'pyq',
    q: { en: 'Find the next letter: A, C, F, J, O, ?', hi: 'अगला अक्षर ज्ञात कीजिए: A, C, F, J, O, ?' },
    options: ['S', 'T', 'V', 'U'],
    answer: 3,
    explain: { en: 'Positions 1, 3, 6, 10, 15 → gaps +2, +3, +4, +5 → next +6 → 21 = U. T (20) would need +5 again; S and V do not fit.', hi: 'स्थान 1, 3, 6, 10, 15 → अंतर +2, +3, +4, +5 → अगला +6 → 21 = U। T (20) के लिए फिर +5 चाहिए; S और V नहीं बैठते।' }
  },
  {
    id: 'p5-q4', unit: 'p5', topic: 'p5-t2', kind: 'pyq',
    q: { en: 'If COLD is coded as DPME, how will WARM be coded?', hi: 'यदि COLD को DPME लिखा जाता है, तो WARM को कैसे लिखा जाएगा?' },
    options: ['XBSN', 'VZQL', 'XBTN', 'YCSO'],
    answer: 0,
    explain: { en: 'Each letter moves +1 (C→D, O→P, L→M, D→E). W→X, A→B, R→S, M→N = XBSN. VZQL is −1; XBTN has R→T (+2); YCSO is +2 for most letters.', hi: 'हर अक्षर +1 (C→D, O→P, L→M, D→E)। W→X, A→B, R→S, M→N = XBSN। VZQL में −1 है; XBTN में R→T (+2); YCSO में अधिकतर +2।' }
  },
  {
    id: 'p5-q5', unit: 'p5', topic: 'p5-t2', kind: 'pyq',
    q: { en: 'If MONKEY is coded as XDJMNL, then TIGER is coded as:', hi: 'यदि MONKEY को XDJMNL लिखा जाता है, तो TIGER को लिखा जाएगा:' },
    options: ['SHFDQ', 'QDFHS', 'UJHFS', 'SFHDQ'],
    answer: 1,
    explain: { en: 'Rule: each letter −1, then reverse. MONKEY − 1 = LNMJDX → reversed XDJMNL ✔. TIGER − 1 = SHFDQ → reversed QDFHS. Option 1 is not reversed; option 3 is +1; option 4 is a wrong arrangement.', hi: 'नियम: हर अक्षर −1, फिर उलटा। MONKEY − 1 = LNMJDX → उलटा XDJMNL ✔। TIGER − 1 = SHFDQ → उलटा QDFHS। विकल्प 1 उलटा नहीं है; विकल्प 3 में +1; विकल्प 4 गलत क्रम है।' }
  },
  {
    id: 'p5-q6', unit: 'p5', topic: 'p5-t2', kind: 'pyq',
    q: { en: 'Pointing to a man, Reena said, "He is the son of my grandfather\'s only son." How is the man related to Reena?', hi: 'एक व्यक्ति की ओर इशारा करते हुए रीना ने कहा, "वह मेरे दादा के इकलौते पुत्र का पुत्र है।" वह व्यक्ति रीना का क्या लगता है?' },
    options: [{ en: 'Father', hi: 'पिता' }, { en: 'Uncle', hi: 'चाचा' }, { en: 'Brother', hi: 'भाई' }, { en: 'Cousin', hi: 'चचेरा भाई' }],
    answer: 2,
    explain: { en: 'Grandfather\'s only son = Reena\'s father. Father\'s son = Reena\'s brother. Uncle and cousin are impossible because the grandfather has only one son.', hi: 'दादा का इकलौता पुत्र = रीना के पिता। पिता का पुत्र = रीना का भाई। चाचा और चचेरा भाई संभव नहीं क्योंकि दादा का केवल एक ही पुत्र है।' }
  },
  {
    id: 'p5-q7', unit: 'p5', topic: 'p5-t2', kind: 'practice',
    q: { en: 'A is B\'s sister. C is B\'s mother. D is C\'s father. How is A related to D?', hi: 'A, B की बहन है। C, B की माता है। D, C का पिता है। A का D से क्या संबंध है?' },
    options: [{ en: 'Daughter', hi: 'पुत्री' }, { en: 'Niece', hi: 'भतीजी/भांजी' }, { en: 'Grandmother', hi: 'दादी/नानी' }, { en: 'Granddaughter', hi: 'नातिन (पुत्री की पुत्री)' }],
    answer: 3,
    explain: { en: 'A and B are C\'s children; D is C\'s father, so D is A\'s (maternal) grandfather. A is female → granddaughter. Daughter would be one generation too close; niece needs a sibling link; grandmother is the reverse direction.', hi: 'A और B, C की संतान हैं; D, C का पिता है, अतः D, A के नाना हैं। A स्त्री है → नातिन। पुत्री एक पीढ़ी कम होगी; भतीजी/भांजी के लिए भाई-बहन का संबंध चाहिए; दादी/नानी उलटी दिशा है।' }
  },
  {
    id: 'p5-q8', unit: 'p5', topic: 'p5-t2', kind: 'practice',
    q: { en: 'Find the odd one out: 210, 121, 169, 196', hi: 'विषम संख्या चुनिए: 210, 121, 169, 196' },
    options: ['210', '121', '169', '196'],
    answer: 0,
    explain: { en: '121 = 11², 169 = 13², 196 = 14² are perfect squares; 210 is not (14² = 196, 15² = 225).', hi: '121 = 11², 169 = 13², 196 = 14² पूर्ण वर्ग हैं; 210 नहीं है (14² = 196, 15² = 225)।' }
  },
  {
    id: 'p5-q9', unit: 'p5', topic: 'p5-t3', kind: 'pyq',
    q: { en: 'A\'s salary is 25% more than B\'s salary. By what percent is B\'s salary less than A\'s?', hi: 'A का वेतन B के वेतन से 25% अधिक है। B का वेतन A के वेतन से कितने प्रतिशत कम है?' },
    options: ['25%', '20%', '15%', '22.5%'],
    answer: 1,
    explain: { en: 'Let B = 100, A = 125. Difference 25 on base 125 = 25/125 × 100 = 20%. 25% is the trap (wrong base).', hi: 'मान लें B = 100, A = 125। अंतर 25, आधार 125 पर = 25/125 × 100 = 20%। 25% जाल है (गलत आधार)।' }
  },
  {
    id: 'p5-q10', unit: 'p5', topic: 'p5-t3', kind: 'pyq',
    q: { en: 'A shopkeeper marks his goods 20% above the cost price and allows a discount of 10% on the marked price. His profit percent is:', hi: 'एक दुकानदार अपने माल पर क्रय मूल्य से 20% अधिक मूल्य अंकित करता है और अंकित मूल्य पर 10% छूट देता है। उसका लाभ प्रतिशत है:' },
    options: ['10%', '12%', '8%', '2%'],
    answer: 2,
    explain: { en: 'CP = 100 → MP = 120 → SP = 120 × 0.9 = 108 → profit 8%. Shortcut: 20 − 10 − (20×10)/100 = 8%. 10% wrongly subtracts percentages directly.', hi: 'क्रय मूल्य = 100 → अंकित = 120 → विक्रय = 120 × 0.9 = 108 → लाभ 8%। शॉर्टकट: 20 − 10 − (20×10)/100 = 8%। 10% प्रतिशतों को सीधे घटाने की गलती है।' }
  },
  {
    id: 'p5-q11', unit: 'p5', topic: 'p5-t3', kind: 'practice',
    q: { en: '₹1,800 is divided among A, B and C in the ratio 2 : 3 : 4. What is C\'s share?', hi: '₹1,800 को A, B और C में 2 : 3 : 4 के अनुपात में बाँटा जाता है। C का भाग क्या है?' },
    options: ['₹600', '₹400', '₹900', '₹800'],
    answer: 3,
    explain: { en: 'Sum of parts = 9. C = 1800 × 4/9 = 800. ₹400 is A\'s share, ₹600 is B\'s share; ₹900 would be half the total.', hi: 'भागों का योग = 9। C = 1800 × 4/9 = 800। ₹400 A का भाग है, ₹600 B का; ₹900 कुल का आधा होगा।' }
  },
  {
    id: 'p5-q12', unit: 'p5', topic: 'p5-t3', kind: 'practice',
    q: { en: 'Which of the following fractions is the largest?', hi: 'निम्न में से कौन-सा भिन्न सबसे बड़ा है?' },
    options: ['2/3', '7/11', '5/8', '3/5'],
    answer: 0,
    explain: { en: 'Decimals: 2/3 = 0.667, 7/11 = 0.636, 5/8 = 0.625, 3/5 = 0.600. So 2/3 is largest.', hi: 'दशमलव: 2/3 = 0.667, 7/11 = 0.636, 5/8 = 0.625, 3/5 = 0.600। अतः 2/3 सबसे बड़ा है।' }
  },
  {
    id: 'p5-q13', unit: 'p5', topic: 'p5-t4', kind: 'pyq',
    q: { en: 'A car covers the first half of a journey at 40 km/h and the second half (equal distance) at 60 km/h. Its average speed for the whole journey is:', hi: 'एक कार यात्रा का पहला आधा भाग 40 km/h से और दूसरा आधा भाग (समान दूरी) 60 km/h से तय करती है। पूरी यात्रा की औसत चाल है:' },
    options: ['48 km/h', '50 km/h', '52 km/h', '45 km/h'],
    answer: 0,
    explain: { en: 'Equal distances → 2xy/(x+y) = 2×40×60/100 = 48 km/h. 50 is the simple average — wrong because more time is spent at the slower speed.', hi: 'समान दूरी → 2xy/(x+y) = 2×40×60/100 = 48 km/h। 50 साधारण औसत है — गलत, क्योंकि धीमी चाल पर अधिक समय लगता है।' }
  },
  {
    id: 'p5-q14', unit: 'p5', topic: 'p5-t4', kind: 'pyq',
    q: { en: 'A train 200 m long running at 72 km/h crosses a platform 300 m long. The time taken is:', hi: '72 km/h से चल रही 200 m लंबी रेलगाड़ी 300 m लंबे प्लेटफ़ॉर्म को पार करती है। लगा समय है:' },
    options: ['15 s', '20 s', '25 s', '30 s'],
    answer: 2,
    explain: { en: '72 km/h = 72 × 5/18 = 20 m/s. Distance = 200 + 300 = 500 m. Time = 500/20 = 25 s. 10 s would be crossing a pole (200/20); 15 s uses only the platform (300/20).', hi: '72 km/h = 72 × 5/18 = 20 m/s। दूरी = 200 + 300 = 500 m। समय = 500/20 = 25 s। केवल खंभा पार करने में 10 s (200/20); केवल प्लेटफ़ॉर्म लेने पर 15 s (300/20)।' }
  },
  {
    id: 'p5-q15', unit: 'p5', topic: 'p5-t4', kind: 'pyq',
    q: { en: 'The difference between compound interest and simple interest on ₹10,000 for 2 years at 10% per annum is:', hi: '₹10,000 पर 10% वार्षिक दर से 2 वर्ष के चक्रवृद्धि ब्याज और साधारण ब्याज का अंतर है:' },
    options: ['₹50', '₹200', '₹210', '₹100'],
    answer: 3,
    explain: { en: 'CI − SI = P(R/100)² = 10000 × (0.1)² = ₹100. Check: CI = 10000 × 1.21 − 10000 = 2100; SI = 2000; difference 100. ₹2,100 / ₹2,000 are the interests themselves, not the difference.', hi: 'CI − SI = P(R/100)² = 10000 × (0.1)² = ₹100। जाँच: CI = 10000 × 1.21 − 10000 = 2100; SI = 2000; अंतर 100। ₹2,100 / ₹2,000 स्वयं ब्याज हैं, अंतर नहीं।' }
  },
  {
    id: 'p5-q16', unit: 'p5', topic: 'p5-t4', kind: 'practice',
    q: { en: 'The average of 5 numbers is 20. If one number is removed, the average of the remaining numbers becomes 18. The number removed is:', hi: '5 संख्याओं का औसत 20 है। यदि एक संख्या हटा दी जाए तो शेष संख्याओं का औसत 18 हो जाता है। हटाई गई संख्या है:' },
    options: ['20', '28', '26', '30'],
    answer: 1,
    explain: { en: 'Sum of 5 = 5 × 20 = 100. Sum of 4 = 4 × 18 = 72. Removed = 100 − 72 = 28.', hi: '5 का योग = 5 × 20 = 100। 4 का योग = 4 × 18 = 72। हटाई गई = 100 − 72 = 28।' }
  }
);
