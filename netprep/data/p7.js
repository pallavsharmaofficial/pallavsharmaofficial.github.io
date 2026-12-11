window.NETDATA = window.NETDATA || { units: [], questions: [] };

window.NETDATA.units.push({
  id: 'p7',
  paper: 1,
  code: 'Unit VII',
  title: { en: 'Data Interpretation', hi: 'आँकड़ों की व्याख्या (Data Interpretation)' },
  tier: 1,
  weight: { en: '~5 questions (usually one DI set)', hi: '~5 प्रश्न (प्रायः एक DI सेट)' },
  hours: 2.5,
  overview: {
    en: 'NTA usually gives one data set — a table, bar graph, pie chart or line graph — followed by about five questions on percentages, ratios, averages and growth. One or two theory questions come from sources of data, types of data, graphs, mapping and data in governance. Speed with percentages and fractions is the key skill.',
    hi: 'NTA प्रायः एक आँकड़ा-सेट — तालिका, दंड आरेख, वृत्त आरेख या रेखा आरेख — देकर लगभग पाँच प्रश्न प्रतिशत, अनुपात, औसत और वृद्धि पर पूछता है। एक-दो सैद्धांतिक प्रश्न आँकड़ों के स्रोत, प्रकार, आरेख, मानचित्रण और शासन में आँकड़ों से आते हैं। प्रतिशत और भिन्न की तेज़ गणना मुख्य कौशल है।'
  },
  sources: ['NTA UGC NET Paper 1 official syllabus', 'NCERT Class XI — Statistics for Economics', 'NCERT Class XII — Practical Work in Geography (Part II)', 'National Data Sharing and Accessibility Policy (NDSAP), Government of India'],
  topics: [
    {
      id: 'p7-t1',
      title: { en: 'Sources and Types of Data', hi: 'आँकड़ों के स्रोत एवं प्रकार' },
      concept: {
        en: '<p><b>Data</b> are recorded facts or figures. <b>Primary data</b> are collected first-hand by the investigator (survey, interview, observation, experiment). <b>Secondary data</b> are already collected by someone else (Census, NSS reports, RBI bulletins, published research).</p><p><b>Quantitative data</b> are numerical (height, income, rainfall) — <i>discrete</i> (counted: number of students) or <i>continuous</i> (measured: temperature). <b>Qualitative data</b> describe qualities or categories (gender, religion, opinion).</p><p><b>Levels (scales) of measurement</b> (S. S. Stevens): <b>Nominal</b> — names/categories only; <b>Ordinal</b> — order/rank; <b>Interval</b> — equal intervals but no true zero (temperature in °C); <b>Ratio</b> — equal intervals with a true zero (income, weight).</p><p><b>Cross-sectional</b> data: many units at one time; <b>time-series</b> data: one unit over time; <b>panel</b> data: many units over time.</p>',
        hi: '<p><b>आँकड़े (Data)</b> दर्ज किए गए तथ्य या संख्याएँ हैं। <b>प्राथमिक आँकड़े</b> अन्वेषक स्वयं एकत्र करता है (सर्वेक्षण, साक्षात्कार, अवलोकन, प्रयोग)। <b>द्वितीयक आँकड़े</b> किसी अन्य द्वारा पहले से एकत्रित होते हैं (जनगणना, NSS रिपोर्ट, RBI बुलेटिन, प्रकाशित शोध)।</p><p><b>मात्रात्मक आँकड़े (Quantitative)</b> संख्यात्मक होते हैं (ऊँचाई, आय, वर्षा) — <i>असतत (Discrete)</i> (गिने जाते हैं: विद्यार्थियों की संख्या) या <i>सतत (Continuous)</i> (मापे जाते हैं: तापमान)। <b>गुणात्मक आँकड़े (Qualitative)</b> गुण या श्रेणी बताते हैं (लिंग, धर्म, मत)।</p><p><b>मापन के स्तर</b> (एस. एस. स्टीवेंस): <b>नामिक (Nominal)</b> — केवल नाम/श्रेणी; <b>क्रमसूचक (Ordinal)</b> — क्रम/श्रेणीकरण; <b>अंतराल (Interval)</b> — समान अंतर पर वास्तविक शून्य नहीं (°C में तापमान); <b>अनुपात (Ratio)</b> — समान अंतर और वास्तविक शून्य (आय, भार)।</p><p><b>अनुप्रस्थ (Cross-sectional)</b>: एक समय पर अनेक इकाइयाँ; <b>काल-श्रेणी (Time-series)</b>: एक इकाई समय के साथ; <b>पैनल</b>: अनेक इकाइयाँ समय के साथ।</p>'
      },
      keyPoints: [
        { en: 'Census of India is a secondary source for a researcher, though the Census office collects it as primary data.', hi: 'शोधकर्ता के लिए भारत की जनगणना द्वितीयक स्रोत है, यद्यपि जनगणना कार्यालय इसे प्राथमिक आँकड़ों के रूप में एकत्र करता है।' },
        { en: 'Nominal → mode only; ordinal → median and mode; interval/ratio → mean, median, mode.', hi: 'नामिक → केवल बहुलक; क्रमसूचक → माध्यिका व बहुलक; अंतराल/अनुपात → माध्य, माध्यिका, बहुलक।' },
        { en: 'Only the ratio scale has a true (absolute) zero, so “twice as much” makes sense only there.', hi: 'केवल अनुपात स्तर में वास्तविक शून्य होता है, इसलिए “दोगुना” कहना वहीं सार्थक है।' },
        { en: 'Qualitative data can be coded into numbers, but the codes have no arithmetic meaning.', hi: 'गुणात्मक आँकड़ों को अंकों में कूटबद्ध किया जा सकता है, पर उन अंकों का गणितीय अर्थ नहीं होता।' },
        { en: 'Questionnaire, schedule, interview and observation are tools for primary data.', hi: 'प्रश्नावली, अनुसूची, साक्षात्कार और अवलोकन प्राथमिक आँकड़ों के उपकरण हैं।' },
        { en: 'Time-series data are best shown by a line graph.', hi: 'काल-श्रेणी आँकड़े रेखा आरेख से सबसे अच्छे दिखाए जाते हैं।' }
      ],
      example: {
        en: 'A student surveying 100 households in her village collects primary data; using village-wise literacy from the Census of India 2011 is using secondary data.',
        hi: 'अपने गाँव के 100 परिवारों का सर्वेक्षण करने वाली छात्रा प्राथमिक आँकड़े एकत्र करती है; जनगणना 2011 से गाँववार साक्षरता लेना द्वितीयक आँकड़ों का उपयोग है।'
      },
      table: {
        title: 'Levels of measurement',
        head: ['Level', 'Property', 'Example'],
        rows: [
          ['Nominal', 'Categories only', 'Gender, blood group'],
          ['Ordinal', 'Order / rank', 'Class rank, grades A/B/C'],
          ['Interval', 'Equal gaps, no true zero', 'Temperature °C, IQ'],
          ['Ratio', 'Equal gaps + true zero', 'Income, height, rainfall']
        ]
      },
      trick: {
        en: 'NOIR (French for black): Nominal → Ordinal → Interval → Ratio, from least to most information.',
        hi: 'NOIR: Nominal → Ordinal → Interval → Ratio — कम से अधिक जानकारी के क्रम में।'
      },
      mindmap: {
        label: 'Data',
        children: [
          { label: 'Source', children: [{ label: 'Primary — survey, interview' }, { label: 'Secondary — Census, NSS' }] },
          { label: 'Nature', children: [{ label: 'Quantitative — discrete/continuous' }, { label: 'Qualitative — categories' }] },
          { label: 'Scale', children: [{ label: 'Nominal, Ordinal, Interval, Ratio' }] }
        ]
      },
      asked: {
        en: 'Asked as: classify a variable (nominal/ordinal/interval/ratio), identify primary vs secondary source, and match data type with example.',
        hi: 'ऐसे पूछा जाता है: चर का वर्गीकरण (नामिक/क्रमसूचक/अंतराल/अनुपात), प्राथमिक बनाम द्वितीयक स्रोत, और आँकड़ों के प्रकार का उदाहरण से मिलान।'
      }
    },
    {
      id: 'p7-t2',
      title: { en: 'Graphical Representation & Mapping', hi: 'आलेखी निरूपण एवं मानचित्रण' },
      concept: {
        en: '<p><b>Bar diagram</b>: compares values of categories (simple, multiple, sub-divided/component, percentage bars). <b>Histogram</b>: frequency of continuous class intervals; bars touch each other. <b>Pie chart</b>: shows parts of a whole; sector angle = (value ÷ total) × 360°. <b>Line graph</b>: shows change over time (trend). <b>Frequency polygon/ogive</b>: from grouped data; the ogive (cumulative frequency curve) helps find the median.</p><p><b>Thematic maps</b>: <b>Choropleth</b> — shades/colours for values per administrative unit (e.g., district literacy rate); <b>Dot map</b> — each dot = fixed quantity (population distribution); <b>Isopleth</b> — lines joining equal values (isotherms, isobars, isohyets); <b>Flow map</b> — movement (traffic, migration); <b>Proportional symbols</b> — circles/spheres sized by value.</p><p>Geographic data today are handled by <b>GIS</b> (Geographic Information System), with <b>remote sensing</b> and <b>GPS/GNSS</b> as data sources.</p>',
        hi: '<p><b>दंड आरेख (Bar diagram)</b>: श्रेणियों के मानों की तुलना (सरल, बहु, उप-विभाजित, प्रतिशत दंड)। <b>आयतचित्र (Histogram)</b>: सतत वर्ग-अंतरालों की आवृत्ति; दंड आपस में सटे रहते हैं। <b>वृत्त आरेख (Pie chart)</b>: पूर्ण के अंश दर्शाता है; त्रिज्यखंड कोण = (मान ÷ कुल) × 360°। <b>रेखा आरेख (Line graph)</b>: समय के साथ परिवर्तन (प्रवृत्ति)। <b>आवृत्ति बहुभुज/तोरण (Ogive)</b>: वर्गीकृत आँकड़ों से; तोरण (संचयी आवृत्ति वक्र) से माध्यिका निकलती है।</p><p><b>विषयक मानचित्र</b>: <b>वर्णमात्री (Choropleth)</b> — प्रशासनिक इकाई के मान के अनुसार छाया/रंग (जैसे जिलेवार साक्षरता); <b>बिंदु मानचित्र (Dot map)</b> — प्रत्येक बिंदु = निश्चित मात्रा (जनसंख्या वितरण); <b>सममान रेखा (Isopleth)</b> — समान मान वाले स्थानों को मिलाती रेखाएँ (समताप, समदाब, समवर्षा रेखाएँ); <b>प्रवाह मानचित्र (Flow map)</b> — आवागमन (यातायात, प्रवास); <b>आनुपातिक प्रतीक</b> — मान के अनुसार आकार वाले वृत्त/गोले।</p><p>आज भौगोलिक आँकड़े <b>GIS</b> (भौगोलिक सूचना तंत्र) में संभाले जाते हैं; <b>सुदूर संवेदन (Remote sensing)</b> और <b>GPS/GNSS</b> इसके स्रोत हैं।</p>'
      },
      keyPoints: [
        { en: 'Pie chart: 1% = 3.6°; 25% = 90°; 50% = 180°.', hi: 'वृत्त आरेख: 1% = 3.6°; 25% = 90°; 50% = 180°।' },
        { en: 'Histogram is for continuous data (no gaps); bar diagram is for discrete categories (gaps).', hi: 'आयतचित्र सतत आँकड़ों के लिए (बिना अंतर); दंड आरेख असतत श्रेणियों के लिए (अंतर सहित)।' },
        { en: 'Line graph is best for trends over time; pie chart for composition at one point of time.', hi: 'समय के साथ प्रवृत्ति के लिए रेखा आरेख; किसी एक समय की संरचना के लिए वृत्त आरेख।' },
        { en: 'Ogive (cumulative frequency curve) is used to locate median, quartiles graphically.', hi: 'तोरण (संचयी आवृत्ति वक्र) से माध्यिका और चतुर्थक आलेखी रूप से निकाले जाते हैं।' },
        { en: 'Choropleth uses areal units; isopleth uses lines of equal value; dot map shows distribution.', hi: 'वर्णमात्री में क्षेत्रीय इकाइयाँ; सममान रेखा में समान मान की रेखाएँ; बिंदु मानचित्र में वितरण।' },
        { en: 'Percentage change = (New − Old) ÷ Old × 100. Percentage point change is a simple difference of two percentages.', hi: 'प्रतिशत परिवर्तन = (नया − पुराना) ÷ पुराना × 100। प्रतिशत बिंदु परिवर्तन दो प्रतिशतों का सीधा अंतर है।' },
        { en: '“A is what % more than B” = (A − B) ÷ B × 100 — always divide by the base (B).', hi: '“A, B से कितने % अधिक है” = (A − B) ÷ B × 100 — हमेशा आधार (B) से भाग दें।' }
      ],
      example: {
        en: 'Isohyets on a map of India show that rainfall decreases from the Western Ghats towards the rain-shadow Deccan; a choropleth of Census 2011 literacy shows Kerala in the darkest shade.',
        hi: 'भारत के मानचित्र पर समवर्षा रेखाएँ दिखाती हैं कि पश्चिमी घाट से वृष्टि-छाया दक्कन की ओर वर्षा घटती है; जनगणना 2011 साक्षरता के वर्णमात्री मानचित्र में केरल सबसे गहरी छाया में दिखता है।'
      },
      table: {
        title: 'Which graph for which data?',
        head: ['Purpose', 'Best choice'],
        rows: [
          ['Part of a whole', 'Pie chart / sub-divided bar'],
          ['Trend over time', 'Line graph'],
          ['Compare categories', 'Bar diagram'],
          ['Frequency of continuous classes', 'Histogram'],
          ['Value by district/state', 'Choropleth map'],
          ['Equal-value lines', 'Isopleth (isotherm, isohyet)']
        ]
      },
      trick: {
        en: 'For DI speed, learn fraction–percent pairs: 1/2=50, 1/3=33.33, 1/4=25, 1/5=20, 1/6=16.67, 1/7≈14.29, 1/8=12.5, 1/9≈11.11, 1/10=10, 1/11≈9.09, 1/12≈8.33.',
        hi: 'DI की गति के लिए भिन्न–प्रतिशत याद करें: 1/2=50, 1/3=33.33, 1/4=25, 1/5=20, 1/6=16.67, 1/7≈14.29, 1/8=12.5, 1/9≈11.11, 1/10=10, 1/11≈9.09, 1/12≈8.33।'
      },
      mindmap: {
        label: 'Representation',
        children: [
          { label: 'Graphs', children: [{ label: 'Bar — compare' }, { label: 'Pie — share (×360°)' }, { label: 'Line — trend' }, { label: 'Histogram — continuous' }] },
          { label: 'Maps', children: [{ label: 'Choropleth' }, { label: 'Dot' }, { label: 'Isopleth' }, { label: 'Flow' }] },
          { label: 'Tools', children: [{ label: 'GIS, Remote sensing, GPS' }] }
        ]
      },
      asked: {
        en: 'Asked as: one full DI set (table/pie/bar/line) with ~5 calculation questions, plus occasional theory on the right graph or map type.',
        hi: 'ऐसे पूछा जाता है: एक पूरा DI सेट (तालिका/वृत्त/दंड/रेखा) जिसमें ~5 गणना-प्रश्न, साथ में कभी-कभी उपयुक्त आरेख या मानचित्र प्रकार पर सैद्धांतिक प्रश्न।'
      }
    },
    {
      id: 'p7-t3',
      title: { en: 'Data Interpretation Techniques', hi: 'आँकड़ा व्याख्या की तकनीकें' },
      concept: {
        en: '<p>Most DI questions need only five tools:</p><ul><li><b>Percentage</b> = part ÷ whole × 100.</li><li><b>Percentage change</b> = (new − old) ÷ old × 100.</li><li><b>Ratio</b>: simplify by the HCF (e.g., 240 : 270 = 8 : 9).</li><li><b>Average</b> = sum ÷ number of items.</li><li><b>Weighted / overall percentage</b>: add the parts and the wholes first, then divide (do <b>not</b> average the percentages).</li></ul><p><b>Method</b>: (1) read the title, units (thousands, lakhs, crore, %) and years; (2) note what the base is; (3) approximate before calculating — options are often far apart; (4) for “highest growth” compare ratios, not absolute differences.</p><p>Answering “cannot be determined” is right only when data needed are truly missing (for example, a pie chart of percentages without the total amount cannot give absolute values).</p>',
        hi: '<p>अधिकांश DI प्रश्नों के लिए केवल पाँच उपकरण चाहिए:</p><ul><li><b>प्रतिशत</b> = भाग ÷ पूर्ण × 100।</li><li><b>प्रतिशत परिवर्तन</b> = (नया − पुराना) ÷ पुराना × 100।</li><li><b>अनुपात</b>: महत्तम समापवर्तक से सरल करें (जैसे 240 : 270 = 8 : 9)।</li><li><b>औसत</b> = योग ÷ पदों की संख्या।</li><li><b>भारित / समग्र प्रतिशत</b>: पहले भाग और पूर्ण अलग-अलग जोड़ें, फिर भाग दें (प्रतिशतों का औसत <b>न</b> निकालें)।</li></ul><p><b>विधि</b>: (1) शीर्षक, इकाई (हज़ार, लाख, करोड़, %) और वर्ष पढ़ें; (2) आधार क्या है, नोट करें; (3) गणना से पहले अनुमान लगाएँ — विकल्प प्रायः दूर-दूर होते हैं; (4) “सबसे अधिक वृद्धि” के लिए अनुपात की तुलना करें, केवल अंतर की नहीं।</p><p>“निर्धारित नहीं किया जा सकता” तभी सही है जब आवश्यक आँकड़ा सचमुच न हो (जैसे कुल राशि के बिना प्रतिशत वाला वृत्त आरेख निरपेक्ष मान नहीं दे सकता)।</p>'
      },
      keyPoints: [
        { en: 'A 10% rise followed by a 10% fall gives a net 1% fall (1.1 × 0.9 = 0.99).', hi: '10% वृद्धि के बाद 10% कमी से कुल 1% कमी होती है (1.1 × 0.9 = 0.99)।' },
        { en: 'Successive changes a% and b%: net = a + b + ab/100.', hi: 'क्रमिक परिवर्तन a% और b%: कुल = a + b + ab/100।' },
        { en: 'If A is 25% more than B, then B is 20% less than A.', hi: 'यदि A, B से 25% अधिक है, तो B, A से 20% कम है।' },
        { en: 'Overall pass % = total passed ÷ total appeared × 100, not the mean of individual pass percentages.', hi: 'समग्र उत्तीर्ण % = कुल उत्तीर्ण ÷ कुल सम्मिलित × 100, न कि अलग-अलग प्रतिशतों का माध्य।' },
        { en: 'Read units carefully: 1 lakh = 100 thousand; 1 crore = 100 lakh = 10 million.', hi: 'इकाइयाँ ध्यान से पढ़ें: 1 लाख = 100 हज़ार; 1 करोड़ = 100 लाख = 10 मिलियन।' },
        { en: 'Compound annual growth: final = initial × (1 + r)^n.', hi: 'चक्रवृद्धि वार्षिक वृद्धि: अंतिम = प्रारंभिक × (1 + r)^n।' }
      ],
      example: {
        en: 'If a state’s wheat output rose from 40 to 54 lakh tonnes, the increase is 14 ÷ 40 × 100 = 35%; the 2022 value is 135% of the base year.',
        hi: 'यदि किसी राज्य का गेहूँ उत्पादन 40 से 54 लाख टन हुआ, तो वृद्धि 14 ÷ 40 × 100 = 35% है; 2022 का मान आधार वर्ष का 135% है।'
      },
      trick: {
        en: 'Base rule: the word after “than” or “over” is the denominator. “Increase over 2020” → divide by the 2020 value.',
        hi: 'आधार नियम: “से/की तुलना में/के ऊपर” के बाद वाला मान हर (Denominator) होता है। “2020 की तुलना में वृद्धि” → 2020 के मान से भाग दें।'
      },
      mindmap: {
        label: 'DI toolkit',
        children: [
          { label: 'Percent & % change' },
          { label: 'Ratio (HCF)' },
          { label: 'Average' },
          { label: 'Overall % (sum first)' },
          { label: 'Approximate, check units' }
        ]
      },
      asked: {
        en: 'Calculation questions: highest/lowest percentage, ratio of two values, percentage increase/decrease, average, central angle of a pie sector, and “how many years above average”.',
        hi: 'गणना-प्रश्न: सर्वाधिक/न्यूनतम प्रतिशत, दो मानों का अनुपात, प्रतिशत वृद्धि/कमी, औसत, वृत्त आरेख का केंद्रीय कोण, और “कितने वर्ष औसत से अधिक”।'
      }
    },
    {
      id: 'p7-t4',
      title: { en: 'Data and Governance', hi: 'आँकड़े एवं शासन' },
      concept: {
        en: '<p>Good governance needs reliable data for planning, targeting welfare and measuring results (evidence-based policy).</p><ul><li><b>Official statistics in India</b>: Census of India (decennial, Office of the Registrar General & Census Commissioner, under the Ministry of Home Affairs); National Statistical Office (NSO) under the Ministry of Statistics and Programme Implementation (MoSPI) — runs NSS surveys such as the Periodic Labour Force Survey (PLFS); National Family Health Survey (NFHS) under the Ministry of Health & Family Welfare.</li><li><b>Open data</b>: the National Data Sharing and Accessibility Policy (NDSAP), 2012, led to the Open Government Data platform <b>data.gov.in</b>, where ministries publish non-sensitive datasets.</li><li><b>Digital public data</b>: Aadhaar-based Direct Benefit Transfer (DBT), dashboards for schemes, GIS-based planning (e.g., Bhuvan geoportal of ISRO).</li><li><b>Concerns</b>: privacy and data protection (Digital Personal Data Protection Act, 2023), data quality, digital divide.</li></ul>',
        hi: '<p>सुशासन के लिए योजना, कल्याण के लक्ष्यीकरण और परिणाम-मापन (साक्ष्य-आधारित नीति) हेतु विश्वसनीय आँकड़े आवश्यक हैं।</p><ul><li><b>भारत के आधिकारिक आँकड़े</b>: भारत की जनगणना (दशकीय, महापंजीयक एवं जनगणना आयुक्त कार्यालय, गृह मंत्रालय के अधीन); राष्ट्रीय सांख्यिकी कार्यालय (NSO), सांख्यिकी एवं कार्यक्रम कार्यान्वयन मंत्रालय (MoSPI) के अधीन — आवधिक श्रम बल सर्वेक्षण (PLFS) जैसे NSS सर्वेक्षण करता है; राष्ट्रीय परिवार स्वास्थ्य सर्वेक्षण (NFHS), स्वास्थ्य एवं परिवार कल्याण मंत्रालय के अधीन।</li><li><b>खुले आँकड़े (Open data)</b>: राष्ट्रीय आँकड़ा साझाकरण एवं सुलभता नीति (NDSAP), 2012 के बाद Open Government Data मंच <b>data.gov.in</b> बना, जहाँ मंत्रालय गैर-संवेदनशील आँकड़े प्रकाशित करते हैं।</li><li><b>डिजिटल सार्वजनिक आँकड़े</b>: आधार-आधारित प्रत्यक्ष लाभ अंतरण (DBT), योजनाओं के डैशबोर्ड, GIS-आधारित नियोजन (जैसे इसरो का भुवन जियोपोर्टल)।</li><li><b>चिंताएँ</b>: निजता और डेटा संरक्षण (डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023), आँकड़ों की गुणवत्ता, डिजिटल विभाजन।</li></ul>'
      },
      keyPoints: [
        { en: 'Census of India is conducted every ten years; the last completed Census was 2011.', hi: 'भारत की जनगणना हर दस वर्ष में होती है; अंतिम पूर्ण जनगणना 2011 की है।' },
        { en: 'NSO functions under MoSPI; NSS rounds give data on consumption, employment, education, health.', hi: 'NSO, MoSPI के अधीन है; NSS के दौर उपभोग, रोज़गार, शिक्षा, स्वास्थ्य के आँकड़े देते हैं।' },
        { en: 'data.gov.in is India’s Open Government Data platform under NDSAP 2012.', hi: 'data.gov.in, NDSAP 2012 के अंतर्गत भारत का Open Government Data मंच है।' },
        { en: 'Bhuvan is ISRO’s geoportal for satellite imagery and thematic maps.', hi: 'भुवन (Bhuvan) उपग्रह चित्रों और विषयक मानचित्रों हेतु इसरो का जियोपोर्टल है।' },
        { en: 'Big data, data analytics and dashboards support evidence-based governance.', hi: 'बिग डेटा, डेटा विश्लेषण और डैशबोर्ड साक्ष्य-आधारित शासन में सहायक हैं।' }
      ],
      example: {
        en: 'District-wise NFHS data on child stunting help the government target nutrition programmes to the worst-affected districts.',
        hi: 'बाल ठिगनेपन (Stunting) पर जिलेवार NFHS आँकड़े सरकार को सबसे अधिक प्रभावित जिलों में पोषण कार्यक्रम लक्षित करने में मदद करते हैं।'
      },
      trick: {
        en: '“C-N-N-O”: Census (Home Affairs), NSO (MoSPI), NFHS (Health), Open data (data.gov.in).',
        hi: '“C-N-N-O”: जनगणना (गृह), NSO (MoSPI), NFHS (स्वास्थ्य), Open data (data.gov.in)।'
      },
      mindmap: {
        label: 'Data & Governance',
        children: [
          { label: 'Producers', children: [{ label: 'Census' }, { label: 'NSO / NSS' }, { label: 'NFHS' }] },
          { label: 'Access', children: [{ label: 'NDSAP 2012' }, { label: 'data.gov.in' }] },
          { label: 'Use', children: [{ label: 'DBT, dashboards, GIS' }] },
          { label: 'Concerns', children: [{ label: 'Privacy (DPDP Act 2023)' }] }
        ]
      },
      asked: {
        en: 'Occasional theory question: role of data in governance, which agency produces which data, open data platform.',
        hi: 'कभी-कभी सैद्धांतिक प्रश्न: शासन में आँकड़ों की भूमिका, कौन-सी संस्था कौन-से आँकड़े देती है, खुले आँकड़ों का मंच।'
      }
    }
  ]
});

(function () {
  var T1en = '<table border="1" cellpadding="4"><tr><th>College</th><th>Appeared</th><th>Qualified</th></tr><tr><td>A</td><td>1200</td><td>300</td></tr><tr><td>B</td><td>800</td><td>240</td></tr><tr><td>C</td><td>1500</td><td>375</td></tr><tr><td>D</td><td>600</td><td>210</td></tr><tr><td>E</td><td>900</td><td>270</td></tr></table>';
  var T1hi = '<table border="1" cellpadding="4"><tr><th>महाविद्यालय</th><th>सम्मिलित</th><th>उत्तीर्ण</th></tr><tr><td>A</td><td>1200</td><td>300</td></tr><tr><td>B</td><td>800</td><td>240</td></tr><tr><td>C</td><td>1500</td><td>375</td></tr><tr><td>D</td><td>600</td><td>210</td></tr><tr><td>E</td><td>900</td><td>270</td></tr></table>';
  var S1en = 'The table shows the number of students who appeared and qualified in an examination from five colleges.<br>' + T1en + '<br>';
  var S1hi = 'तालिका में पाँच महाविद्यालयों से एक परीक्षा में सम्मिलित और उत्तीर्ण विद्यार्थियों की संख्या दी गई है।<br>' + T1hi + '<br>';

  var T2en = '<table border="1" cellpadding="4"><tr><th>Item</th><th>Share of expenditure (%)</th></tr><tr><td>Food</td><td>30</td></tr><tr><td>Rent</td><td>20</td></tr><tr><td>Education</td><td>15</td></tr><tr><td>Transport</td><td>10</td></tr><tr><td>Health</td><td>5</td></tr><tr><td>Savings</td><td>20</td></tr></table>';
  var T2hi = '<table border="1" cellpadding="4"><tr><th>मद</th><th>व्यय का हिस्सा (%)</th></tr><tr><td>भोजन</td><td>30</td></tr><tr><td>किराया</td><td>20</td></tr><tr><td>शिक्षा</td><td>15</td></tr><tr><td>परिवहन</td><td>10</td></tr><tr><td>स्वास्थ्य</td><td>5</td></tr><tr><td>बचत</td><td>20</td></tr></table>';
  var S2en = 'A family’s total monthly income of ₹40,000 is distributed as shown (data of a pie chart).<br>' + T2en + '<br>';
  var S2hi = 'एक परिवार की कुल मासिक आय ₹40,000 का वितरण नीचे दिखाया गया है (वृत्त आरेख के आँकड़े)।<br>' + T2hi + '<br>';

  var T3en = '<table border="1" cellpadding="4"><tr><th>Year</th><th>2018</th><th>2019</th><th>2020</th><th>2021</th><th>2022</th></tr><tr><td>Wheat production (lakh tonnes)</td><td>40</td><td>44</td><td>50</td><td>45</td><td>54</td></tr></table>';
  var T3hi = '<table border="1" cellpadding="4"><tr><th>वर्ष</th><th>2018</th><th>2019</th><th>2020</th><th>2021</th><th>2022</th></tr><tr><td>गेहूँ उत्पादन (लाख टन)</td><td>40</td><td>44</td><td>50</td><td>45</td><td>54</td></tr></table>';
  var S3en = 'The table (data of a line graph) shows wheat production of a state over five years (hypothetical data).<br>' + T3en + '<br>';
  var S3hi = 'तालिका (रेखा आरेख के आँकड़े) में एक राज्य का पाँच वर्षों का गेहूँ उत्पादन दिया गया है (काल्पनिक आँकड़े)।<br>' + T3hi + '<br>';

  window.NETDATA.questions.push(
    {
      id: 'p7-q1', unit: 'p7', topic: 'p7-t3', kind: 'pyq',
      q: { en: S1en + 'Which college has the highest qualifying percentage?', hi: S1hi + 'किस महाविद्यालय का उत्तीर्ण प्रतिशत सबसे अधिक है?' },
      options: ['B', 'D', 'E', 'C'],
      answer: 1,
      explain: {
        en: 'Qualifying %: A = 300/1200 = 25%, B = 240/800 = 30%, C = 375/1500 = 25%, D = 210/600 = 35%, E = 270/900 = 30%. D is highest. C has the most qualified students in number, but not the highest percentage.',
        hi: 'उत्तीर्ण %: A = 300/1200 = 25%, B = 240/800 = 30%, C = 375/1500 = 25%, D = 210/600 = 35%, E = 270/900 = 30%। D सबसे अधिक है। C में संख्या में सबसे अधिक उत्तीर्ण हैं, पर प्रतिशत सबसे अधिक नहीं।'
      }
    },
    {
      id: 'p7-q2', unit: 'p7', topic: 'p7-t3', kind: 'pyq',
      q: { en: S1en + 'What is the overall qualifying percentage of all five colleges taken together?', hi: S1hi + 'पाँचों महाविद्यालयों को मिलाकर समग्र उत्तीर्ण प्रतिशत कितना है?' },
      options: ['27.9%', '29.0%', '28.5%', '26.4%'],
      answer: 0,
      explain: {
        en: 'Total appeared = 1200+800+1500+600+900 = 5000; total qualified = 300+240+375+210+270 = 1395. Overall = 1395/5000 × 100 = 27.9%. The simple average of the five percentages is 29%, which is wrong because colleges have different sizes.',
        hi: 'कुल सम्मिलित = 1200+800+1500+600+900 = 5000; कुल उत्तीर्ण = 300+240+375+210+270 = 1395। समग्र = 1395/5000 × 100 = 27.9%। पाँच प्रतिशतों का सरल औसत 29% है, जो गलत है क्योंकि महाविद्यालयों का आकार अलग-अलग है।'
      }
    },
    {
      id: 'p7-q3', unit: 'p7', topic: 'p7-t3', kind: 'pyq',
      q: { en: S1en + 'What is the ratio of qualified students of college B to those of college E?', hi: S1hi + 'महाविद्यालय B और महाविद्यालय E के उत्तीर्ण विद्यार्थियों का अनुपात क्या है?' },
      options: ['9 : 8', '4 : 5', '8 : 9', '3 : 4'],
      answer: 2,
      explain: {
        en: 'B : E = 240 : 270; dividing by 30 gives 8 : 9. 9 : 8 is the reverse order; 4 : 5 and 3 : 4 do not match.',
        hi: 'B : E = 240 : 270; 30 से भाग देने पर 8 : 9। 9 : 8 उल्टा क्रम है; 4 : 5 और 3 : 4 मेल नहीं खाते।'
      }
    },
    {
      id: 'p7-q4', unit: 'p7', topic: 'p7-t3', kind: 'pyq',
      q: { en: S1en + 'The number of qualified students of college C is what percent more than that of college A?', hi: S1hi + 'महाविद्यालय C के उत्तीर्ण विद्यार्थी, महाविद्यालय A के उत्तीर्ण विद्यार्थियों से कितने प्रतिशत अधिक हैं?' },
      options: ['20%', '75%', '30%', '25%'],
      answer: 3,
      explain: {
        en: '(375 − 300) ÷ 300 × 100 = 75 ÷ 300 × 100 = 25%. 20% would be the answer if we wrongly divided by 375; 75 is the absolute difference, not a percentage.',
        hi: '(375 − 300) ÷ 300 × 100 = 75 ÷ 300 × 100 = 25%। 375 से गलत भाग देने पर 20% आता; 75 निरपेक्ष अंतर है, प्रतिशत नहीं।'
      }
    },
    {
      id: 'p7-q5', unit: 'p7', topic: 'p7-t2', kind: 'pyq',
      q: { en: S2en + 'What is the central angle of the sector representing Education in the pie chart?', hi: S2hi + 'वृत्त आरेख में शिक्षा को दर्शाने वाले त्रिज्यखंड का केंद्रीय कोण कितना है?' },
      options: ['54°', '45°', '60°', '36°'],
      answer: 0,
      explain: {
        en: 'Angle = 15% × 360° = 0.15 × 360 = 54°. 36° is for 10% (Transport), 72° would be 20%; 45° and 60° do not correspond to 15%.',
        hi: 'कोण = 15% × 360° = 0.15 × 360 = 54°। 36°, 10% (परिवहन) का है; 45° और 60° 15% से मेल नहीं खाते।'
      }
    },
    {
      id: 'p7-q6', unit: 'p7', topic: 'p7-t3', kind: 'pyq',
      q: { en: S2en + 'How much does the family spend on Rent and Transport together per month?', hi: S2hi + 'परिवार प्रति माह किराया और परिवहन पर कुल मिलाकर कितना व्यय करता है?' },
      options: ['₹10,000', '₹12,000', '₹14,000', '₹8,000'],
      answer: 1,
      explain: {
        en: 'Rent + Transport = 20% + 10% = 30% of ₹40,000 = ₹12,000. ₹8,000 is rent alone; ₹4,000 would be transport alone.',
        hi: 'किराया + परिवहन = 20% + 10% = ₹40,000 का 30% = ₹12,000। ₹8,000 केवल किराया है; ₹4,000 केवल परिवहन होगा।'
      }
    },
    {
      id: 'p7-q7', unit: 'p7', topic: 'p7-t3', kind: 'pyq',
      q: { en: S2en + 'By how much do the monthly Savings exceed the expenditure on Health?', hi: S2hi + 'मासिक बचत, स्वास्थ्य पर व्यय से कितनी अधिक है?' },
      options: ['₹5,000', '₹8,000', '₹4,000', '₹6,000'],
      answer: 3,
      explain: {
        en: 'Savings 20% − Health 5% = 15% of ₹40,000 = ₹6,000. ₹8,000 is total savings and ₹2,000 is total health spending.',
        hi: 'बचत 20% − स्वास्थ्य 5% = ₹40,000 का 15% = ₹6,000। ₹8,000 कुल बचत है और ₹2,000 स्वास्थ्य पर कुल व्यय।'
      }
    },
    {
      id: 'p7-q8', unit: 'p7', topic: 'p7-t3', kind: 'practice',
      q: { en: S2en + 'If expenditure on Food increases by 10% and all other amounts remain the same, what will be the new total of all the items?', hi: S2hi + 'यदि भोजन पर व्यय 10% बढ़ जाए और अन्य सभी राशियाँ समान रहें, तो सभी मदों का नया कुल योग कितना होगा?' },
      options: ['₹44,000', '₹41,200', '₹43,000', '₹40,400'],
      answer: 1,
      explain: {
        en: 'Food = 30% of 40,000 = ₹12,000; a 10% rise adds ₹1,200. New total = 40,000 + 1,200 = ₹41,200. ₹44,000 wrongly applies 10% to the whole income.',
        hi: 'भोजन = 40,000 का 30% = ₹12,000; 10% वृद्धि से ₹1,200 बढ़ेंगे। नया योग = 40,000 + 1,200 = ₹41,200। ₹44,000 पूरी आय पर 10% लगाने की गलती है।'
      }
    },
    {
      id: 'p7-q9', unit: 'p7', topic: 'p7-t3', kind: 'pyq',
      q: { en: S3en + 'In which year was the percentage increase in production over the previous year the highest?', hi: S3hi + 'किस वर्ष उत्पादन में पिछले वर्ष की तुलना में प्रतिशत वृद्धि सबसे अधिक थी?' },
      options: ['2019', '2020', '2021', '2022'],
      answer: 3,
      explain: {
        en: '2019: 4/40 = 10%; 2020: 6/44 ≈ 13.6%; 2021: −5/50 = −10% (a fall); 2022: 9/45 = 20%. Highest is 2022.',
        hi: '2019: 4/40 = 10%; 2020: 6/44 ≈ 13.6%; 2021: −5/50 = −10% (कमी); 2022: 9/45 = 20%। सबसे अधिक 2022 में।'
      }
    },
    {
      id: 'p7-q10', unit: 'p7', topic: 'p7-t3', kind: 'pyq',
      q: { en: S3en + 'What is the average annual production over the five years?', hi: S3hi + 'पाँच वर्षों का औसत वार्षिक उत्पादन कितना है?' },
      options: ['45.0 lakh tonnes', '47.2 lakh tonnes', '46.6 lakh tonnes', '48.0 lakh tonnes'],
      answer: 2,
      explain: {
        en: 'Sum = 40 + 44 + 50 + 45 + 54 = 233; average = 233 ÷ 5 = 46.6 lakh tonnes. 45.0 is the median and 47 is the midpoint of 40 and 54 — neither is the mean.',
        hi: 'योग = 40 + 44 + 50 + 45 + 54 = 233; औसत = 233 ÷ 5 = 46.6 लाख टन। 45.0 माध्यिका है और 47, 40 व 54 का मध्य-बिंदु — कोई भी माध्य नहीं।'
      }
    },
    {
      id: 'p7-q11', unit: 'p7', topic: 'p7-t3', kind: 'pyq',
      q: { en: S3en + 'What was the percentage decrease in production in 2021 compared with 2020?', hi: S3hi + '2020 की तुलना में 2021 में उत्पादन में कितने प्रतिशत की कमी हुई?' },
      options: ['10%', '5%', '11.1%', '12.5%'],
      answer: 0,
      explain: {
        en: 'Decrease = (50 − 45) ÷ 50 × 100 = 10%. 11.1% would result from wrongly dividing by 45; 5 is the absolute fall in lakh tonnes.',
        hi: 'कमी = (50 − 45) ÷ 50 × 100 = 10%। 45 से गलत भाग देने पर 11.1% आता; 5 लाख टन निरपेक्ष कमी है।'
      }
    },
    {
      id: 'p7-q12', unit: 'p7', topic: 'p7-t3', kind: 'practice',
      q: { en: S3en + 'In how many years was the production above the five-year average?', hi: S3hi + 'कितने वर्षों में उत्पादन पाँच-वर्षीय औसत से अधिक था?' },
      options: ['One', 'Two', 'Three', 'Four'],
      answer: 1,
      explain: {
        en: 'Average = 46.6 lakh tonnes. Years above it: 2020 (50) and 2022 (54) = two years. 2018 (40), 2019 (44) and 2021 (45) are below.',
        hi: 'औसत = 46.6 लाख टन। इससे अधिक: 2020 (50) और 2022 (54) = दो वर्ष। 2018 (40), 2019 (44) और 2021 (45) औसत से कम हैं।'
      }
    },
    {
      id: 'p7-q13', unit: 'p7', topic: 'p7-t1', kind: 'pyq',
      q: { en: 'Match List-I (Variable) with List-II (Level of measurement):<br>List-I: (A) Blood group (B) Rank in a class (C) Temperature in °C (D) Monthly income<br>List-II: (I) Ratio (II) Interval (III) Nominal (IV) Ordinal', hi: 'सूची-I (चर) को सूची-II (मापन का स्तर) से सुमेलित कीजिए:<br>सूची-I: (A) रक्त समूह (B) कक्षा में स्थान (C) °C में तापमान (D) मासिक आय<br>सूची-II: (I) अनुपात (II) अंतराल (III) नामिक (IV) क्रमसूचक' },
    options: [
        'A-IV, B-III, C-II, D-I',
        'A-III, B-IV, C-I, D-II',
        'A-III, B-II, C-IV, D-I',
        'A-III, B-IV, C-II, D-I'
      ],
      answer: 3,
      explain: {
        en: 'Blood group is a category (nominal); rank shows order (ordinal); °C has equal intervals but no true zero (interval); income has a true zero (ratio). Other options mix up interval and ratio or nominal and ordinal.',
        hi: 'रक्त समूह श्रेणी है (नामिक); स्थान क्रम बताता है (क्रमसूचक); °C में समान अंतर पर वास्तविक शून्य नहीं (अंतराल); आय में वास्तविक शून्य है (अनुपात)। अन्य विकल्प अंतराल-अनुपात या नामिक-क्रमसूचक को उलझाते हैं।'
      }
    },
    {
      id: 'p7-q14', unit: 'p7', topic: 'p7-t2', kind: 'practice',
      q: { en: 'Which type of map shows district-wise literacy rates by using different shades of a colour for each administrative unit?', hi: 'कौन-सा मानचित्र प्रत्येक प्रशासनिक इकाई के लिए रंग की विभिन्न छायाओं द्वारा जिलेवार साक्षरता दर दर्शाता है?' },
      options: [
        { en: 'Dot map', hi: 'बिंदु मानचित्र (Dot map)' },
        { en: 'Isopleth map', hi: 'सममान रेखा मानचित्र (Isopleth)' },
        { en: 'Choropleth map', hi: 'वर्णमात्री मानचित्र (Choropleth)' },
        { en: 'Flow map', hi: 'प्रवाह मानचित्र (Flow map)' }
      ],
      answer: 2,
      explain: {
        en: 'A choropleth shades whole areal units according to a value such as literacy rate. Dot maps show distribution by dots, isopleths join places of equal value with lines, and flow maps show movement.',
        hi: 'वर्णमात्री मानचित्र पूरी क्षेत्रीय इकाई को मान (जैसे साक्षरता दर) के अनुसार छायांकित करता है। बिंदु मानचित्र बिंदुओं से वितरण, सममान रेखा समान मान वाले स्थानों को रेखाओं से जोड़ती है, और प्रवाह मानचित्र आवागमन दिखाता है।'
      }
    },
    {
      id: 'p7-q15', unit: 'p7', topic: 'p7-t2', kind: 'practice',
      q: { en: 'Which of the following statements is NOT correct?', hi: 'निम्नलिखित में से कौन-सा कथन सही नहीं है?' },
      options: [
        { en: 'A pie chart is suitable to show the composition of a whole.', hi: 'पूर्ण की संरचना दिखाने के लिए वृत्त आरेख उपयुक्त है।' },
        { en: 'A line graph is suitable to show a trend over time.', hi: 'समय के साथ प्रवृत्ति दिखाने के लिए रेखा आरेख उपयुक्त है।' },
        { en: 'In a histogram, bars are drawn with gaps between them.', hi: 'आयतचित्र में दंडों के बीच अंतर छोड़कर दंड बनाए जाते हैं।' },
        { en: 'An ogive can be used to find the median graphically.', hi: 'तोरण (Ogive) से माध्यिका आलेखी रूप से ज्ञात की जा सकती है।' }
      ],
      answer: 2,
      explain: {
        en: 'Histogram bars touch each other because class intervals are continuous; gaps are a feature of bar diagrams. The other three statements are correct.',
        hi: 'आयतचित्र के दंड आपस में सटे होते हैं क्योंकि वर्ग-अंतराल सतत होते हैं; अंतर दंड आरेख की विशेषता है। बाकी तीनों कथन सही हैं।'
      }
    }
  );
})();
