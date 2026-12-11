window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.extra = window.NETDATA.extra || {};
window.NETDATA.qlevel = window.NETDATA.qlevel || {};

Object.assign(window.NETDATA.extra, {
 "g9-t1": {
  "level": 1,
  "minutes": 30,
  "before": {
   "en": "Recall what a ratio is (1:4 means one part to four parts) and that 1 km = 1,000 m = 1,00,000 cm.",
   "hi": "पहले याद करें कि अनुपात (ratio) क्या होता है (1:4 यानी एक भाग और चार भाग) और 1 किमी = 1,000 मी = 1,00,000 सेमी।"
  },
  "goals": [
   {
    "en": "Convert any statement scale into an RF and back, and measure real distances from a map.",
    "hi": "किसी भी कथन पैमाने को RF में और RF को कथन में बदलना तथा मानचित्र से वास्तविक दूरी निकालना।"
   },
   {
    "en": "Tell a large-scale map from a small-scale map without confusion.",
    "hi": "बड़े पैमाने और छोटे पैमाने के मानचित्र में बिना भ्रम के अंतर करना।"
   },
   {
    "en": "Explain how Survey of India sheets are divided (4° → 1° → 15′ → 7′30″) and read a sheet number like 63K/12.",
    "hi": "भारतीय सर्वेक्षण विभाग (SOI) की शीटों का विभाजन (4° → 1° → 15′ → 7′30″) समझाना और 63K/12 जैसी शीट संख्या पढ़ना।"
   },
   {
    "en": "Read relief from contours: slope, valley and spur.",
    "hi": "समोच्च रेखाओं (contours) से ढाल, घाटी और स्कंध (spur) पहचानना।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Why a map needs a scale",
     "hi": "मानचित्र को पैमाना क्यों चाहिए"
    },
    "body": {
     "en": "<p>Imagine drawing your college campus on one A4 sheet. You cannot draw it full size, so you shrink everything by the <b>same amount</b>. That fixed amount of shrinking is the <b>scale</b>: the ratio between a distance on the map and the same distance on the ground. A map without a scale is only a sketch, because no one can measure from it. A real map is also <b>selective</b> (only chosen features), <b>symbolised</b> (signs and colours) and <b>generalised</b> (simplified). Keep these three words in mind; examiners like them in the definition of a map.</p>",
     "hi": "<p>कल्पना कीजिए कि आप अपने कॉलेज परिसर को एक A4 कागज़ पर बना रहे हैं। पूरे आकार में बनाना संभव नहीं, इसलिए हर चीज़ को <b>एक ही अनुपात</b> में छोटा करते हैं। यही निश्चित अनुपात <b>पैमाना (scale)</b> है — मानचित्र पर दूरी और धरातल पर उसी दूरी का अनुपात। बिना पैमाने का मानचित्र केवल रेखाचित्र (sketch) है, क्योंकि उससे माप नहीं ले सकते। सच्चा मानचित्र <b>चयनात्मक</b> (selective), <b>प्रतीकात्मक</b> (symbolised) और <b>सामान्यीकृत</b> (generalised) भी होता है। परिभाषा में ये तीन शब्द ज़रूर लिखें।</p>"
    }
   },
   {
    "title": {
     "en": "Three ways to write the same scale",
     "hi": "एक ही पैमाने को लिखने के तीन तरीके"
    },
    "body": {
     "en": "<p>Look at Diagram 1. The same scale can be shown as a <b>statement</b> (\"1 cm represents 1 km\"), as a <b>Representative Fraction</b> (RF = 1:100,000) or as a <b>graphical (bar) scale</b>. RF has no units: 1 cm on the map = 1,00,000 cm on the ground, and 1 inch = 1,00,000 inches as well — that is why it is called universal. The bar scale has one special advantage: when a map is photocopied larger or smaller, the bar is enlarged or reduced along with it, so it <b>stays correct</b>. A statement or RF printed on the map becomes wrong after enlargement.</p>",
     "hi": "<p>चित्र 1 देखिए। एक ही पैमाना तीन रूपों में दिखाया जा सकता है — <b>कथन</b> (\"1 सेमी = 1 किमी\"), <b>प्रदर्शक भिन्न</b> (Representative Fraction, RF = 1:100,000) और <b>आलेखी (रेखीय) पैमाना</b> (graphical/bar scale)। RF में कोई इकाई नहीं होती: मानचित्र पर 1 सेमी = धरातल पर 1,00,000 सेमी, और 1 इंच = 1,00,000 इंच भी — इसलिए यह सार्वभौमिक है। रेखीय पैमाने का विशेष लाभ: मानचित्र की फोटोकॉपी बड़ी या छोटी करने पर यह भी उसी अनुपात में बदल जाता है, इसलिए <b>सही बना रहता है</b>। कथन या RF बड़ा करने के बाद गलत हो जाते हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Worked conversions, step by step",
     "hi": "हल किए गए उदाहरण, क्रम से"
    },
    "body": {
     "en": "<p><b>Example 1:</b> \"1 cm represents 2 km\". Make both sides the same unit: 2 km = 2 × 1,00,000 = 2,00,000 cm. So RF = <b>1:200,000</b>.</p><p><b>Example 2:</b> \"1 inch to 1 mile\". 1 mile = 63,360 inches, so RF = <b>1:63,360</b>.</p><p><b>Example 3 (distance):</b> On a 1:50,000 sheet two villages are 4.5 cm apart. Ground distance = 4.5 × 50,000 = 2,25,000 cm = <b>2.25 km</b>.</p><p><b>Example 4 (reduction):</b> A 1:50,000 map is photocopied to half its length. Each cm now shows twice the ground, so the new RF is <b>1:100,000</b>. Its area becomes one-quarter, because area changes with the square of the linear change.</p>",
     "hi": "<p><b>उदाहरण 1:</b> \"1 सेमी = 2 किमी\"। दोनों ओर एक ही इकाई करें: 2 किमी = 2 × 1,00,000 = 2,00,000 सेमी। अतः RF = <b>1:200,000</b>।</p><p><b>उदाहरण 2:</b> \"1 इंच = 1 मील\"। 1 मील = 63,360 इंच, अतः RF = <b>1:63,360</b>।</p><p><b>उदाहरण 3 (दूरी):</b> 1:50,000 शीट पर दो गाँव 4.5 सेमी दूर हैं। वास्तविक दूरी = 4.5 × 50,000 = 2,25,000 सेमी = <b>2.25 किमी</b>।</p><p><b>उदाहरण 4 (छोटा करना):</b> 1:50,000 मानचित्र की लंबाई आधी कर दी गई। अब हर सेमी दोगुनी ज़मीन दिखाता है, इसलिए नया RF <b>1:100,000</b> होगा। क्षेत्रफल एक-चौथाई रह जाएगा, क्योंकि क्षेत्रफल रेखीय परिवर्तन के वर्ग के अनुसार बदलता है।</p>"
    }
   },
   {
    "title": {
     "en": "Large scale or small scale? The trap",
     "hi": "बड़ा पैमाना या छोटा पैमाना? एक जाल"
    },
    "body": {
     "en": "<p>Students often think a \"large-scale map\" covers a large area. It is the opposite. Read the RF as a fraction: 1/5,000 is a <b>bigger fraction</b> than 1/1,000,000. So 1:5,000 is a <b>large scale</b> — it shows a <b>small area in great detail</b> (a cadastral map of field plots). 1:1,000,000 is a <b>small scale</b> — it shows a whole country with little detail (atlas or wall map). Simple rule: <b>bigger denominator = smaller scale</b>. Order by scale, largest first: cadastral → topographical (1:25,000, 1:50,000) → wall maps → atlas maps.</p>",
     "hi": "<p>विद्यार्थी अक्सर सोचते हैं कि \"बड़े पैमाने का मानचित्र\" बड़ा क्षेत्र दिखाता है। सच इसका उल्टा है। RF को भिन्न की तरह पढ़ें: 1/5,000, 1/1,000,000 से <b>बड़ी भिन्न</b> है। अतः 1:5,000 <b>बड़ा पैमाना</b> है — यह <b>छोटा क्षेत्र बहुत विस्तार</b> से दिखाता है (खेतों का भूकर/कैडस्ट्रल मानचित्र)। 1:1,000,000 <b>छोटा पैमाना</b> है — पूरा देश कम विस्तार से (एटलस या दीवार मानचित्र)। सरल नियम: <b>हर (denominator) बड़ा = पैमाना छोटा</b>। बड़े से छोटे पैमाने का क्रम: कैडस्ट्रल → स्थलाकृतिक (1:25,000, 1:50,000) → दीवार मानचित्र → एटलस मानचित्र।</p>"
    }
   },
   {
    "title": {
     "en": "How Survey of India sheets are cut",
     "hi": "भारतीय सर्वेक्षण विभाग की शीटें कैसे बँटती हैं"
    },
    "body": {
     "en": "<p>Look at Diagram 2. In the old India and Adjoining Countries series, a <b>4° × 4°</b> block (e.g. sheet 63) is at 1:1,000,000. Cut it into a 4 × 4 grid: 16 sheets of <b>1° × 1°</b> at <b>1:250,000</b>, lettered A to P (63K). Cut one 1° sheet again into 16: sheets of <b>15′ × 15′</b> at <b>1:50,000</b>, numbered 1 to 16 (63K/12). A 15′ sheet is split into four <b>7′30″</b> sheets at <b>1:25,000</b>. Notice the pattern: each time the side is divided by 4, the scale becomes 4 times larger (1:1,000,000 → 1:250,000). Only the last step divides the side by 2 (1:50,000 → 1:25,000).</p>",
     "hi": "<p>चित्र 2 देखिए। पुरानी \"भारत एवं समीपवर्ती देश\" श्रृंखला में <b>4° × 4°</b> का खंड (जैसे शीट 63) 1:1,000,000 पर होता है। इसे 4 × 4 ग्रिड में काटें: <b>1° × 1°</b> की 16 शीटें, पैमाना <b>1:250,000</b>, अक्षर A से P (63K)। एक 1° शीट को फिर 16 भागों में: <b>15′ × 15′</b> की शीटें, पैमाना <b>1:50,000</b>, संख्या 1 से 16 (63K/12)। 15′ शीट चार <b>7′30″</b> शीटों में बँटती है, पैमाना <b>1:25,000</b>। पैटर्न देखिए: भुजा 4 से भाग होने पर पैमाना 4 गुना बड़ा (1:1,000,000 → 1:250,000)। केवल अंतिम चरण में भुजा 2 से भाग होती है (1:50,000 → 1:25,000)।</p>"
    }
   },
   {
    "title": {
     "en": "Reading relief: contours",
     "hi": "उच्चावच पढ़ना: समोच्च रेखाएँ"
    },
    "body": {
     "en": "<p>A <b>contour</b> joins points of equal height above mean sea level; on SOI sheets contours are <b>brown</b>, water blue, forest green and cultivated land yellow. Look at Diagram 3. Where contours are <b>close together</b>, height changes quickly over a short distance — a steep slope; where they are wide apart, the slope is gentle. A <b>valley</b> shows V-shaped contours whose point faces <b>upslope</b> (towards higher values), usually with a stream running through the V. A <b>spur</b> is the reverse: the V points <b>downslope</b> (towards lower values). Other relief methods are hachures, hill shading, layer tints, spot heights and bench marks.</p>",
     "hi": "<p><b>समोच्च रेखा</b> (contour) माध्य समुद्र तल से समान ऊँचाई वाले बिंदुओं को जोड़ती है; SOI शीटों पर समोच्च रेखाएँ <b>भूरी</b>, जल नीला, वन हरा और कृषि भूमि पीली होती है। चित्र 3 देखिए। जहाँ समोच्च रेखाएँ <b>पास-पास</b> हों, वहाँ थोड़ी दूरी में ऊँचाई तेज़ी से बदलती है — तीव्र ढाल; दूर-दूर हों तो मंद ढाल। <b>घाटी</b> में V-आकार की रेखाओं की नोक <b>ऊपर की ओर</b> (अधिक ऊँचाई की ओर) होती है और प्रायः V के बीच से नदी बहती है। <b>स्कंध (spur)</b> में उल्टा: V की नोक <b>नीचे की ओर</b> (कम ऊँचाई की ओर)। अन्य विधियाँ: हैश्यूर (hachures), पर्वतीय छायाकरण, स्तर रंजन, स्थानिक ऊँचाई (spot height) और तल चिह्न (bench mark)।</p>"
    }
   },
   {
    "title": {
     "en": "Remember this in the exam",
     "hi": "परीक्षा में यह याद रखें"
    },
    "body": {
     "en": "<p><ul><li>RF = map distance ÷ ground distance, in the <b>same units</b>; no unit is written.</li><li>1 cm to 1 km = 1:100,000; 1 inch to 1 mile = 1:63,360.</li><li>Bar scale survives photocopy enlargement or reduction.</li><li>Large scale = small area, more detail.</li><li>SOI: 1:1,000,000 → 1:250,000 → 1:50,000 → 1:25,000 for 4°, 1°, 15′, 7′30″.</li><li>Close contours = steep; V upslope = valley; V downslope = spur.</li></ul></p>",
     "hi": "<p><ul><li>RF = मानचित्र दूरी ÷ धरातल दूरी, <b>एक ही इकाई</b> में; कोई इकाई नहीं लिखी जाती।</li><li>1 सेमी = 1 किमी = 1:100,000; 1 इंच = 1 मील = 1:63,360।</li><li>रेखीय पैमाना फोटोकॉपी से बड़ा/छोटा करने पर भी सही रहता है।</li><li>बड़ा पैमाना = छोटा क्षेत्र, अधिक विस्तार।</li><li>SOI: 4°, 1°, 15′, 7′30″ के लिए क्रमशः 1:1,000,000 → 1:250,000 → 1:50,000 → 1:25,000।</li><li>पास-पास रेखाएँ = तीव्र ढाल; V ऊपर की ओर = घाटी; V नीचे की ओर = स्कंध।</li></ul></p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Three ways of showing one scale",
     "hi": "एक ही पैमाने को दिखाने के तीन तरीके"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 230\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"24\" class=\"tt\" text-anchor=\"middle\">Same scale, three forms</text><rect x=\"20\" y=\"40\" width=\"170\" height=\"50\" rx=\"6\" class=\"f3\"/><text x=\"105\" y=\"62\" class=\"tb\" text-anchor=\"middle\">1. Statement scale</text><text x=\"105\" y=\"76\" class=\"ts\" text-anchor=\"middle\">\"1 cm represents 1 km\"</text><rect x=\"210\" y=\"40\" width=\"170\" height=\"50\" rx=\"6\" class=\"f2\"/><text x=\"295\" y=\"62\" class=\"tb\" text-anchor=\"middle\">2. Representative Fraction</text><text x=\"295\" y=\"76\" class=\"ts\" text-anchor=\"middle\">RF = 1 : 100,000 (no units)</text><text x=\"200\" y=\"120\" class=\"tb\" text-anchor=\"middle\">3. Graphical (bar) scale</text><text x=\"200\" y=\"138\" class=\"ts\" text-anchor=\"middle\">enlarges / shrinks with the map, stays true</text><rect x=\"46\" y=\"176\" width=\"312\" height=\"10\" class=\"ln\"/><rect x=\"110\" y=\"176\" width=\"62\" height=\"10\" class=\"F1\"/><rect x=\"172\" y=\"176\" width=\"62\" height=\"10\" class=\"f1\"/><rect x=\"234\" y=\"176\" width=\"62\" height=\"10\" class=\"F1\"/><rect x=\"296\" y=\"176\" width=\"62\" height=\"10\" class=\"f1\"/><rect x=\"46\" y=\"176\" width=\"16\" height=\"10\" class=\"f1\"/><rect x=\"62\" y=\"176\" width=\"16\" height=\"10\" class=\"F1\"/><rect x=\"78\" y=\"176\" width=\"16\" height=\"10\" class=\"f1\"/><rect x=\"94\" y=\"176\" width=\"16\" height=\"10\" class=\"F1\"/><text x=\"110\" y=\"200\" class=\"ts\" text-anchor=\"middle\">0</text><text x=\"172\" y=\"200\" class=\"ts\" text-anchor=\"middle\">1</text><text x=\"234\" y=\"200\" class=\"ts\" text-anchor=\"middle\">2</text><text x=\"296\" y=\"200\" class=\"ts\" text-anchor=\"middle\">3</text><text x=\"358\" y=\"200\" class=\"ts\" text-anchor=\"middle\">4 km</text><text x=\"46\" y=\"200\" class=\"ts\" text-anchor=\"middle\">1</text><text x=\"78\" y=\"166\" class=\"ts\" text-anchor=\"middle\">secondary part</text><text x=\"234\" y=\"166\" class=\"ts\" text-anchor=\"middle\">primary divisions (1 km each)</text><text x=\"200\" y=\"222\" class=\"ts\" text-anchor=\"middle\">Length 1 cm on the map = 1 km on the ground</text></svg>",
    "caption": {
     "en": "The same scale written as a statement, as an RF and drawn as a bar scale. The left (secondary) part of the bar is subdivided to read fractions of a kilometre.",
     "hi": "एक ही पैमाना — कथन (Statement), प्रदर्शक भिन्न (RF) और रेखीय पैमाना (bar scale) के रूप में। \"secondary part\" = बाएँ का उपविभाजित भाग जिससे किलोमीटर के अंश पढ़े जाते हैं; \"primary divisions\" = मुख्य भाग, हर एक 1 किमी।"
    }
   },
   {
    "title": {
     "en": "Survey of India sheet division",
     "hi": "भारतीय सर्वेक्षण विभाग की शीट का विभाजन"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 290\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"24\" class=\"tt\" text-anchor=\"middle\">Sheet 63 → 63K → 63K/12</text><rect x=\"20\" y=\"50\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"39\" y=\"74\" class=\"t\" text-anchor=\"middle\">A</text><rect x=\"20\" y=\"88\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"39\" y=\"112\" class=\"t\" text-anchor=\"middle\">B</text><rect x=\"20\" y=\"126\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"39\" y=\"150\" class=\"t\" text-anchor=\"middle\">C</text><rect x=\"20\" y=\"164\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"39\" y=\"188\" class=\"t\" text-anchor=\"middle\">D</text><rect x=\"58\" y=\"50\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"77\" y=\"74\" class=\"t\" text-anchor=\"middle\">E</text><rect x=\"58\" y=\"88\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"77\" y=\"112\" class=\"t\" text-anchor=\"middle\">F</text><rect x=\"58\" y=\"126\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"77\" y=\"150\" class=\"t\" text-anchor=\"middle\">G</text><rect x=\"58\" y=\"164\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"77\" y=\"188\" class=\"t\" text-anchor=\"middle\">H</text><rect x=\"96\" y=\"50\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"115\" y=\"74\" class=\"t\" text-anchor=\"middle\">I</text><rect x=\"96\" y=\"88\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"115\" y=\"112\" class=\"t\" text-anchor=\"middle\">J</text><rect x=\"96\" y=\"126\" width=\"38\" height=\"38\" class=\"f4\"/><text x=\"115\" y=\"150\" class=\"tb\" text-anchor=\"middle\">K</text><rect x=\"96\" y=\"164\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"115\" y=\"188\" class=\"t\" text-anchor=\"middle\">L</text><rect x=\"134\" y=\"50\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"153\" y=\"74\" class=\"t\" text-anchor=\"middle\">M</text><rect x=\"134\" y=\"88\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"153\" y=\"112\" class=\"t\" text-anchor=\"middle\">N</text><rect x=\"134\" y=\"126\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"153\" y=\"150\" class=\"t\" text-anchor=\"middle\">O</text><rect x=\"134\" y=\"164\" width=\"38\" height=\"38\" class=\"f1\"/><text x=\"153\" y=\"188\" class=\"t\" text-anchor=\"middle\">P</text><rect x=\"228\" y=\"50\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"247\" y=\"74\" class=\"t\" text-anchor=\"middle\">1</text><rect x=\"228\" y=\"88\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"247\" y=\"112\" class=\"t\" text-anchor=\"middle\">2</text><rect x=\"228\" y=\"126\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"247\" y=\"150\" class=\"t\" text-anchor=\"middle\">3</text><rect x=\"228\" y=\"164\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"247\" y=\"188\" class=\"t\" text-anchor=\"middle\">4</text><rect x=\"266\" y=\"50\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"285\" y=\"74\" class=\"t\" text-anchor=\"middle\">5</text><rect x=\"266\" y=\"88\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"285\" y=\"112\" class=\"t\" text-anchor=\"middle\">6</text><rect x=\"266\" y=\"126\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"285\" y=\"150\" class=\"t\" text-anchor=\"middle\">7</text><rect x=\"266\" y=\"164\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"285\" y=\"188\" class=\"t\" text-anchor=\"middle\">8</text><rect x=\"304\" y=\"50\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"323\" y=\"74\" class=\"t\" text-anchor=\"middle\">9</text><rect x=\"304\" y=\"88\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"323\" y=\"112\" class=\"t\" text-anchor=\"middle\">10</text><rect x=\"304\" y=\"126\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"323\" y=\"150\" class=\"t\" text-anchor=\"middle\">11</text><rect x=\"304\" y=\"164\" width=\"38\" height=\"38\" class=\"f4\"/><text x=\"323\" y=\"188\" class=\"tb\" text-anchor=\"middle\">12</text><rect x=\"342\" y=\"50\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"361\" y=\"74\" class=\"t\" text-anchor=\"middle\">13</text><rect x=\"342\" y=\"88\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"361\" y=\"112\" class=\"t\" text-anchor=\"middle\">14</text><rect x=\"342\" y=\"126\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"361\" y=\"150\" class=\"t\" text-anchor=\"middle\">15</text><rect x=\"342\" y=\"164\" width=\"38\" height=\"38\" class=\"f2\"/><text x=\"361\" y=\"188\" class=\"t\" text-anchor=\"middle\">16</text><rect x=\"20\" y=\"50\" width=\"152\" height=\"152\" class=\"ln\"/><rect x=\"228\" y=\"50\" width=\"152\" height=\"152\" class=\"ln\"/><path d=\"M 172 135 C 195 135 205 135 226 135\" class=\"ln\" marker-end=\"url(#arr)\"/><text x=\"96\" y=\"222\" class=\"tb\" text-anchor=\"middle\">4° × 4° sheet \"63\"</text><text x=\"96\" y=\"238\" class=\"ts\" text-anchor=\"middle\">1:1,000,000</text><text x=\"96\" y=\"254\" class=\"ts\" text-anchor=\"middle\">each square = 1° × 1°</text><text x=\"96\" y=\"270\" class=\"ts\" text-anchor=\"middle\">1:250,000 (A–P)</text><text x=\"304\" y=\"222\" class=\"tb\" text-anchor=\"middle\">1° × 1° sheet \"63K\"</text><text x=\"304\" y=\"238\" class=\"ts\" text-anchor=\"middle\">1:250,000</text><text x=\"304\" y=\"254\" class=\"ts\" text-anchor=\"middle\">each square = 15′ × 15′</text><text x=\"304\" y=\"270\" class=\"ts\" text-anchor=\"middle\">1:50,000 (1–16) → 63K/12</text></svg>",
    "caption": {
     "en": "Letters and numbers run down each column from the north-west corner. Each 15′ sheet is further divided into four 7′30″ sheets at 1:25,000 (NE, NW, SE, SW).",
     "hi": "अक्षर और संख्याएँ उत्तर-पश्चिमी कोने से हर स्तंभ में ऊपर से नीचे चलती हैं। 4° शीट (1:1,000,000) के 16 भाग = 1° शीटें (1:250,000, A–P); 1° शीट के 16 भाग = 15′ शीटें (1:50,000, 1–16)। हर 15′ शीट आगे चार 7′30″ शीटों (1:25,000) में बँटती है।"
    }
   },
   {
    "title": {
     "en": "Reading contours: valley, spur, slope",
     "hi": "समोच्च रेखाएँ पढ़ना: घाटी, स्कंध, ढाल"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"70\" y=\"22\" class=\"tb\" text-anchor=\"middle\">Valley</text><text x=\"70\" y=\"36\" class=\"ts\" text-anchor=\"middle\">V points upslope</text><path d=\"M 14 190 L 70 150 L 126 190\" class=\"hot\"/><path d=\"M 14 150 L 70 110 L 126 150\" class=\"hot\"/><path d=\"M 14 110 L 70 70 L 126 110\" class=\"hot\"/><text x=\"122\" y=\"202\" class=\"ts\" text-anchor=\"end\">100</text><text x=\"122\" y=\"162\" class=\"ts\" text-anchor=\"end\">200</text><text x=\"122\" y=\"122\" class=\"ts\" text-anchor=\"end\">300</text><path d=\"M 70 60 L 70 220\" class=\"cool\" marker-end=\"url(#arr)\"/><text x=\"76\" y=\"234\" class=\"ts\">stream</text><text x=\"200\" y=\"22\" class=\"tb\" text-anchor=\"middle\">Spur</text><text x=\"200\" y=\"36\" class=\"ts\" text-anchor=\"middle\">V points downslope</text><path d=\"M 144 70 L 200 110 L 256 70\" class=\"hot\"/><path d=\"M 144 110 L 200 150 L 256 110\" class=\"hot\"/><path d=\"M 144 150 L 200 190 L 256 150\" class=\"hot\"/><text x=\"252\" y=\"66\" class=\"ts\" text-anchor=\"end\">300</text><text x=\"252\" y=\"106\" class=\"ts\" text-anchor=\"end\">200</text><text x=\"252\" y=\"146\" class=\"ts\" text-anchor=\"end\">100</text><text x=\"200\" y=\"222\" class=\"ts\" text-anchor=\"middle\">higher ground at top</text><text x=\"330\" y=\"22\" class=\"tb\" text-anchor=\"middle\">Spacing</text><text x=\"330\" y=\"36\" class=\"ts\" text-anchor=\"middle\">close = steep</text><line x1=\"282\" y1=\"60\" x2=\"380\" y2=\"60\" class=\"hot\"/><line x1=\"282\" y1=\"68\" x2=\"380\" y2=\"68\" class=\"hot\"/><line x1=\"282\" y1=\"76\" x2=\"380\" y2=\"76\" class=\"hot\"/><line x1=\"282\" y1=\"84\" x2=\"380\" y2=\"84\" class=\"hot\"/><line x1=\"282\" y1=\"92\" x2=\"380\" y2=\"92\" class=\"hot\"/><text x=\"330\" y=\"108\" class=\"ts\" text-anchor=\"middle\">steep slope</text><line x1=\"282\" y1=\"130\" x2=\"380\" y2=\"130\" class=\"hot\"/><line x1=\"282\" y1=\"160\" x2=\"380\" y2=\"160\" class=\"hot\"/><line x1=\"282\" y1=\"190\" x2=\"380\" y2=\"190\" class=\"hot\"/><text x=\"330\" y=\"210\" class=\"ts\" text-anchor=\"middle\">gentle slope</text><line x1=\"136\" y1=\"46\" x2=\"136\" y2=\"240\" class=\"ln2\"/><line x1=\"268\" y1=\"46\" x2=\"268\" y2=\"240\" class=\"ln2\"/></svg>",
    "caption": {
     "en": "Brown contour lines with heights in metres. In a valley the V of the contours points towards higher ground and the stream flows through it; on a spur the V points towards lower ground.",
     "hi": "भूरी समोच्च रेखाएँ, ऊँचाई मीटर में। Valley (घाटी): V की नोक ऊँचाई की ओर, बीच से stream (नदी) बहती है। Spur (स्कंध): V की नोक निचाई की ओर। Spacing: पास-पास रेखाएँ = steep (तीव्र) ढाल, दूर-दूर = gentle (मंद) ढाल।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "\"Large-scale map = large area\" is wrong. Large scale (e.g. 1:5,000) shows a small area in more detail.",
    "hi": "\"बड़ा पैमाना = बड़ा क्षेत्र\" गलत है। बड़ा पैमाना (जैसे 1:5,000) छोटा क्षेत्र अधिक विस्तार से दिखाता है।"
   },
   {
    "en": "Writing \"1 cm : 1 km\" as an RF is wrong — an RF must be unit-free: 1:100,000.",
    "hi": "\"1 सेमी : 1 किमी\" को RF लिखना गलत है — RF इकाई-रहित होना चाहिए: 1:100,000।"
   },
   {
    "en": "After a photocopy reduction, the printed RF is no longer true; only the bar scale remains correct.",
    "hi": "फोटोकॉपी से छोटा करने के बाद छपा हुआ RF सही नहीं रहता; केवल रेखीय पैमाना सही रहता है।"
   },
   {
    "en": "Valley and spur get swapped: valley V points to higher contour values, spur V points to lower values.",
    "hi": "घाटी और स्कंध उलट जाते हैं: घाटी में V अधिक मान की ओर, स्कंध में V कम मान की ओर इशारा करता है।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Convert \"1 cm represents 5 km\" into an RF.",
     "hi": "\"1 सेमी = 5 किमी\" को RF में बदलिए।"
    },
    "a": {
     "en": "5 km = 5,00,000 cm, so RF = 1:500,000.",
     "hi": "5 किमी = 5,00,000 सेमी, अतः RF = 1:500,000।"
    }
   },
   {
    "q": {
     "en": "Which is the larger scale: 1:25,000 or 1:250,000?",
     "hi": "कौन-सा बड़ा पैमाना है: 1:25,000 या 1:250,000?"
    },
    "a": {
     "en": "1:25,000 — its denominator is smaller.",
     "hi": "1:25,000 — इसका हर छोटा है।"
    }
   },
   {
    "q": {
     "en": "What is the scale of a 15′ × 15′ SOI sheet?",
     "hi": "15′ × 15′ SOI शीट का पैमाना क्या है?"
    },
    "a": {
     "en": "1:50,000.",
     "hi": "1:50,000।"
    }
   },
   {
    "q": {
     "en": "Two points are 6 cm apart on a 1:50,000 map. Ground distance?",
     "hi": "1:50,000 मानचित्र पर दो बिंदु 6 सेमी दूर हैं। वास्तविक दूरी?"
    },
    "a": {
     "en": "6 × 50,000 = 3,00,000 cm = 3 km.",
     "hi": "6 × 50,000 = 3,00,000 सेमी = 3 किमी।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.qlevel, {});
