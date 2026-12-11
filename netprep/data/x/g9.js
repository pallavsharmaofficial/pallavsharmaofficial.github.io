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

Object.assign(window.NETDATA.extra, {
 "g9-t2": {
  "level": 2,
  "minutes": 40,
  "before": {
   "en": "Recall latitude and longitude: parallels run east–west and shrink towards the poles; meridians run north–south and meet at the poles.",
   "hi": "अक्षांश-देशांतर याद करें: अक्षांश रेखाएँ (parallels) पूर्व-पश्चिम चलती हैं और ध्रुवों की ओर छोटी होती जाती हैं; देशांतर रेखाएँ (meridians) उत्तर-दक्षिण चलती हैं और ध्रुवों पर मिलती हैं।"
  },
  "goals": [
   {
    "en": "Explain why no flat map can keep area, shape, distance and direction all true.",
    "hi": "समझाना कि कोई भी समतल मानचित्र क्षेत्रफल, आकृति, दूरी और दिशा — चारों को एक साथ सही क्यों नहीं रख सकता।"
   },
   {
    "en": "Classify projections by developable surface, light source and preserved property.",
    "hi": "प्रक्षेपों को विकासनीय सतह, प्रकाश स्रोत और सुरक्षित गुण के आधार पर वर्गीकृत करना।"
   },
   {
    "en": "Match a projection to its use: Mercator, gnomonic, Mollweide, sinusoidal, Bonne, conical, polar zenithal.",
    "hi": "प्रक्षेप को उसके उपयोग से मिलाना: मर्केटर, नोमोनिक, मॉलवीड, सिनुसॉइडल, बॉन, शंक्वाकार, ध्रुवीय खमध्य।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Peel an orange",
     "hi": "संतरा छीलिए"
    },
    "body": {
     "en": "<p>Peel an orange and try to press the peel flat on the table. It tears or stretches — it will never lie flat without damage. The earth is the same: its surface is curved, so a sheet of paper cannot carry it without <b>distortion</b>. A <b>map projection</b> is a systematic method of transferring the <b>graticule</b> (network of parallels and meridians) from the globe onto a flat surface. Every projection must sacrifice something. The cartographer's job is to choose <b>which property to keep</b> — area, shape, direction or distance — according to the purpose of the map.</p>",
     "hi": "<p>एक संतरा छीलिए और छिलके को मेज़ पर सपाट दबाने की कोशिश कीजिए। वह फटेगा या खिंचेगा — बिना नुकसान के कभी सपाट नहीं होगा। पृथ्वी भी ऐसी ही है: उसकी सतह वक्र है, इसलिए कागज़ पर उतारने में <b>विकृति (distortion)</b> आती ही है। <b>मानचित्र प्रक्षेप (map projection)</b> ग्लोब के <b>अक्षांश-देशांतर जाल (graticule)</b> को समतल सतह पर उतारने की व्यवस्थित विधि है। हर प्रक्षेप कुछ न कुछ त्यागता है। मानचित्रकार का काम है उद्देश्य के अनुसार यह चुनना कि <b>कौन-सा गुण बचाना है</b> — क्षेत्रफल, आकृति, दिशा या दूरी।</p>"
    }
   },
   {
    "title": {
     "en": "Three paper shapes: cylinder, cone, plane",
     "hi": "तीन कागज़ी आकृतियाँ: बेलन, शंकु, समतल"
    },
    "body": {
     "en": "<p>Look at Diagram 1. Imagine wrapping paper round a transparent globe with a light inside. A <b>cylinder</b> touches the globe along the equator, so distortion is least near the equator — good for the <b>tropics and world maps</b>. A <b>cone</b> touches along one parallel (the <b>standard parallel</b>) — good for <b>mid-latitude</b> countries with an east–west spread. A flat <b>plane</b> touches at one point, usually a pole — this is the <b>zenithal (azimuthal)</b> family, good for <b>polar areas</b>. Cylinders and cones can be cut open and unrolled flat, so they are called <b>developable surfaces</b>. Remember the pairing: equator–cylinder, mid-latitude–cone, pole–plane.</p>",
     "hi": "<p>चित्र 1 देखिए। कल्पना कीजिए कि भीतर प्रकाश वाले पारदर्शी ग्लोब के चारों ओर कागज़ लपेटा है। <b>बेलन (cylinder)</b> ग्लोब को भूमध्य रेखा पर छूता है, इसलिए विकृति भूमध्य रेखा के पास सबसे कम — <b>उष्णकटिबंध और विश्व मानचित्रों</b> के लिए उपयुक्त। <b>शंकु (cone)</b> एक अक्षांश (<b>मानक अक्षांश, standard parallel</b>) पर छूता है — पूर्व-पश्चिम फैले <b>मध्य-अक्षांशीय</b> देशों के लिए। <b>समतल (plane)</b> एक बिंदु, प्रायः ध्रुव, पर छूता है — यह <b>खमध्य (zenithal/azimuthal)</b> वर्ग है, <b>ध्रुवीय क्षेत्रों</b> के लिए। बेलन और शंकु को काटकर सपाट फैलाया जा सकता है, इसलिए वे <b>विकासनीय सतह (developable surface)</b> कहलाते हैं। जोड़ी याद रखें: भूमध्य–बेलन, मध्य अक्षांश–शंकु, ध्रुव–समतल।</p>"
    }
   },
   {
    "title": {
     "en": "Where is the lamp? Gnomonic, stereographic, orthographic",
     "hi": "दीपक कहाँ है? नोमोनिक, स्टीरियोग्राफिक, ऑर्थोग्राफिक"
    },
    "body": {
     "en": "<p>For a perspective zenithal projection, the position of the imagined light decides the result (Diagram 3). Light at the <b>centre</b> of the globe gives the <b>gnomonic</b> projection: every <b>great circle</b> becomes a straight line, so it is used to find the <b>shortest route</b> for ships and aircraft. Light at the <b>antipode</b> — the opposite end of the diameter from the point of contact — gives the <b>stereographic</b> projection, which is conformal. Light at <b>infinity</b>, with parallel rays, gives the <b>orthographic</b> projection, which looks like a photograph of the globe from space. Mnemonic: <b>G</b>-centre, <b>S</b>-opposite side, <b>O</b>-out at infinity.</p>",
     "hi": "<p>संदर्श खमध्य प्रक्षेप में काल्पनिक प्रकाश की स्थिति परिणाम तय करती है (चित्र 3)। प्रकाश ग्लोब के <b>केंद्र</b> पर हो तो <b>नोमोनिक (gnomonic)</b> प्रक्षेप बनता है: हर <b>वृहत् वृत्त (great circle)</b> सीधी रेखा बन जाता है, इसलिए जहाज़ों और विमानों का <b>सबसे छोटा मार्ग</b> निकालने में प्रयोग होता है। प्रकाश <b>प्रतिध्रुव (antipode)</b> पर — स्पर्श बिंदु के व्यास के दूसरे छोर पर — हो तो <b>स्टीरियोग्राफिक</b> प्रक्षेप बनता है, जो शुद्ध-आकृतिक (conformal) है। प्रकाश <b>अनंत</b> पर, समांतर किरणों के साथ, हो तो <b>ऑर्थोग्राफिक</b> प्रक्षेप बनता है, जो अंतरिक्ष से ग्लोब की तस्वीर जैसा दिखता है। याद रखें: G-केंद्र, S-सामने का सिरा, O-अनंत।</p>"
    }
   },
   {
    "title": {
     "en": "Which property is kept?",
     "hi": "कौन-सा गुण सुरक्षित है?"
    },
    "body": {
     "en": "<p>The third classification is by property. <b>Equal-area (homolographic)</b> projections keep area correct, so they suit distribution maps of population or crops: Mollweide, sinusoidal, Bonne, Lambert's cylindrical equal-area, Goode's homolosine. <b>Conformal (orthomorphic)</b> projections keep shape correct for small areas: parallels and meridians cross at right angles and the scale at any point is the same in all directions; Mercator is the famous example. <b>Azimuthal</b> projections show true direction from the centre, and <b>equidistant</b> projections keep true distance along certain lines. A single projection cannot be both equal-area and conformal.</p>",
     "hi": "<p>तीसरा वर्गीकरण गुण के आधार पर है। <b>समक्षेत्र (equal-area/homolographic)</b> प्रक्षेप क्षेत्रफल सही रखते हैं, इसलिए जनसंख्या या फसल वितरण मानचित्रों के लिए उपयुक्त हैं: मॉलवीड, सिनुसॉइडल, बॉन, लैम्बर्ट का बेलनाकार समक्षेत्र, गुड का होमोलोसाइन। <b>शुद्ध-आकृतिक (conformal/orthomorphic)</b> प्रक्षेप छोटे क्षेत्रों की आकृति सही रखते हैं: अक्षांश-देशांतर समकोण पर कटते हैं और किसी बिंदु पर पैमाना हर दिशा में समान होता है; मर्केटर प्रसिद्ध उदाहरण है। <b>दिगंशीय (azimuthal)</b> प्रक्षेप केंद्र से सही दिशा दिखाते हैं और <b>समदूरस्थ (equidistant)</b> प्रक्षेप कुछ रेखाओं पर सही दूरी रखते हैं। कोई एक प्रक्षेप समक्षेत्र और शुद्ध-आकृतिक दोनों नहीं हो सकता।</p>"
    }
   },
   {
    "title": {
     "en": "Mercator versus equal-area, side by side",
     "hi": "मर्केटर बनाम समक्षेत्र, साथ-साथ"
    },
    "body": {
     "en": "<p>Look at Diagram 2. On <b>Mercator</b>, meridians are parallel straight lines, so at high latitudes the east–west scale is stretched. To keep shape, Mercator stretches the north–south scale by the same amount, so the <b>parallels move further apart</b> towards the poles. Shapes stay right locally, but areas swell: Greenland looks as large as South America, and the poles cannot be shown. In return, a line of constant compass bearing (<b>rhumb line or loxodrome</b>) is straight — perfect for <b>navigation</b>. On the <b>cylindrical equal-area</b> projection the parallels are pulled <b>closer together</b> towards the poles, so area stays true but shapes become flattened.</p>",
     "hi": "<p>चित्र 2 देखिए। <b>मर्केटर</b> पर देशांतर समांतर सीधी रेखाएँ हैं, इसलिए उच्च अक्षांशों पर पूर्व-पश्चिम पैमाना खिंच जाता है। आकृति बचाने के लिए मर्केटर उत्तर-दक्षिण पैमाना भी उतना ही खींचता है, इसलिए ध्रुवों की ओर <b>अक्षांश रेखाएँ दूर-दूर</b> होती जाती हैं। स्थानीय आकृति सही रहती है पर क्षेत्रफल फूल जाता है: ग्रीनलैंड दक्षिण अमेरिका जितना बड़ा दिखता है, और ध्रुव दिखाए नहीं जा सकते। बदले में स्थिर दिक्मान (compass bearing) वाली रेखा (<b>रंब रेखा/लॉक्सोड्रोम</b>) सीधी होती है — <b>नौसंचालन</b> के लिए आदर्श। <b>बेलनाकार समक्षेत्र</b> प्रक्षेप में ध्रुवों की ओर अक्षांश रेखाएँ <b>पास-पास</b> होती हैं, इसलिए क्षेत्रफल सही रहता है पर आकृतियाँ चपटी हो जाती हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Choosing the right projection — worked situations",
     "hi": "सही प्रक्षेप चुनना — उदाहरण"
    },
    "body": {
     "en": "<p><ul><li>A ship from Mumbai to Aden wants one fixed compass direction → <b>Mercator</b>.</li><li>An airline wants the shortest Delhi–New York path → draw a straight line on a <b>gnomonic</b> chart (great circle), then transfer it to Mercator, where it looks curved.</li><li>A world map of population density → an equal-area world projection such as <b>Mollweide</b>.</li><li>A map of Africa or South America (lying across the equator) → <b>sinusoidal</b>.</li><li>Europe or Asia → <b>Bonne's</b> (a modified conical equal-area projection).</li><li>Antarctica or the Arctic → <b>polar zenithal</b>.</li><li>Topographic mapping by zones → <b>UTM</b>, 60 zones of 6° longitude.</li></ul></p>",
     "hi": "<p><ul><li>मुंबई से अदन जाने वाला जहाज़ एक स्थिर दिशा चाहता है → <b>मर्केटर</b>।</li><li>विमान कंपनी को दिल्ली–न्यूयॉर्क का सबसे छोटा मार्ग चाहिए → <b>नोमोनिक</b> चार्ट पर सीधी रेखा (वृहत् वृत्त), फिर उसे मर्केटर पर उतारें, जहाँ वह वक्र दिखेगी।</li><li>विश्व जनसंख्या घनत्व मानचित्र → समक्षेत्र विश्व प्रक्षेप, जैसे <b>मॉलवीड</b>।</li><li>भूमध्य रेखा के आर-पार फैले अफ्रीका या दक्षिण अमेरिका का मानचित्र → <b>सिनुसॉइडल</b>।</li><li>यूरोप या एशिया → <b>बॉन (Bonne)</b> (संशोधित शंक्वाकार समक्षेत्र प्रक्षेप)।</li><li>अंटार्कटिका या आर्कटिक → <b>ध्रुवीय खमध्य</b>।</li><li>क्षेत्रवार स्थलाकृतिक मानचित्रण → <b>UTM</b>, 6° देशांतर के 60 क्षेत्र (zones)।</li></ul></p>"
    }
   },
   {
    "title": {
     "en": "Remember this in the exam",
     "hi": "परीक्षा में यह याद रखें"
    },
    "body": {
     "en": "<p>Rhumb line straight = <b>Mercator</b>; great circle straight = <b>gnomonic</b>. Conformal = right angles + equal scale in all directions at a point. Equal-area list: Mollweide, sinusoidal, Bonne, Lambert cylindrical equal-area, Goode's homolosine — Mercator and gnomonic are <b>not</b> equal-area. Gall's projection is a stereographic cylindrical compromise with standard parallels at 45° N and S. For descriptive answers, always draw the graticule sketch and write \"properties, merits, limitations, uses\".</p>",
     "hi": "<p>रंब रेखा सीधी = <b>मर्केटर</b>; वृहत् वृत्त सीधा = <b>नोमोनिक</b>। शुद्ध-आकृतिक = समकोण + किसी बिंदु पर हर दिशा में समान पैमाना। समक्षेत्र सूची: मॉलवीड, सिनुसॉइडल, बॉन, लैम्बर्ट बेलनाकार समक्षेत्र, गुड होमोलोसाइन — मर्केटर और नोमोनिक समक्षेत्र <b>नहीं</b> हैं। गॉल प्रक्षेप एक स्टीरियोग्राफिक बेलनाकार समझौता प्रक्षेप है जिसके मानक अक्षांश 45° उ. और द. हैं। वर्णनात्मक उत्तरों में जाल का रेखाचित्र बनाएँ और \"गुण, लाभ, सीमाएँ, उपयोग\" लिखें।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Developable surfaces: the three families",
     "hi": "विकासनीय सतहें: तीन वर्ग"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"70\" cy=\"115\" r=\"38\" class=\"f1\"/><circle cx=\"70\" cy=\"115\" r=\"38\" class=\"ln2\"/><line x1=\"32\" y1=\"115\" x2=\"108\" y2=\"115\" class=\"hot\"/><rect x=\"32\" y=\"50\" width=\"76\" height=\"130\" class=\"ln\"/><ellipse cx=\"70\" cy=\"50\" rx=\"38\" ry=\"7\" class=\"ln\"/><ellipse cx=\"70\" cy=\"180\" rx=\"38\" ry=\"7\" class=\"ln2\"/><text x=\"70\" y=\"36\" class=\"tb\" text-anchor=\"middle\">Cylindrical</text><circle cx=\"200\" cy=\"125\" r=\"38\" class=\"f1\"/><line x1=\"166\" y1=\"108\" x2=\"234\" y2=\"108\" class=\"hot\"/><path d=\"M 145 150 L 200 40 L 255 150\" class=\"ln\"/><ellipse cx=\"200\" cy=\"150\" rx=\"55\" ry=\"8\" class=\"ln2\"/><text x=\"200\" y=\"30\" class=\"tb\" text-anchor=\"middle\">Conical</text><circle cx=\"330\" cy=\"125\" r=\"38\" class=\"f1\"/><line x1=\"282\" y1=\"87\" x2=\"378\" y2=\"87\" class=\"ln\"/><circle cx=\"330\" cy=\"87\" r=\"3\" class=\"F4\"/><text x=\"330\" y=\"70\" class=\"tb\" text-anchor=\"middle\">Zenithal</text><text x=\"70\" y=\"198\" class=\"ts\" text-anchor=\"middle\">touches equator</text><text x=\"70\" y=\"212\" class=\"ts\" text-anchor=\"middle\">tropics, world maps</text><text x=\"200\" y=\"186\" class=\"ts\" text-anchor=\"middle\">touches a standard</text><text x=\"200\" y=\"198\" class=\"ts\" text-anchor=\"middle\">parallel (red)</text><text x=\"200\" y=\"212\" class=\"ts\" text-anchor=\"middle\">mid-latitudes</text><text x=\"330\" y=\"198\" class=\"ts\" text-anchor=\"middle\">plane touches a point</text><text x=\"330\" y=\"212\" class=\"ts\" text-anchor=\"middle\">polar areas</text><text x=\"200\" y=\"232\" class=\"ts\" text-anchor=\"middle\">red line / dot = line or point of contact (no distortion)</text></svg>",
    "caption": {
     "en": "Cylinder, cone and plane touching the globe. Distortion is zero along the line or point of contact and grows away from it.",
     "hi": "Cylindrical (बेलनाकार) — भूमध्य रेखा पर स्पर्श, उष्णकटिबंध व विश्व मानचित्र; Conical (शंक्वाकार) — मानक अक्षांश (standard parallel) पर स्पर्श, मध्य अक्षांश; Zenithal (खमध्य) — समतल एक बिंदु (ध्रुव) पर स्पर्श, ध्रुवीय क्षेत्र। लाल रेखा/बिंदु पर विकृति शून्य, दूर जाने पर बढ़ती है।"
    }
   },
   {
    "title": {
     "en": "Mercator vs cylindrical equal-area graticule",
     "hi": "मर्केटर बनाम बेलनाकार समक्षेत्र जाल"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 290\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"105\" y=\"22\" class=\"tb\" text-anchor=\"middle\">Mercator (conformal)</text><text x=\"295\" y=\"22\" class=\"tb\" text-anchor=\"middle\">Cylindrical equal-area</text><line x1=\"30\" y1=\"220\" x2=\"180\" y2=\"220\" class=\"ln\"/><line x1=\"30\" y1=\"197.90453270708412\" x2=\"180\" y2=\"197.90453270708412\" class=\"cool\"/><text x=\"26\" y=\"201.90453270708412\" class=\"ts\" text-anchor=\"end\">20°</text><line x1=\"30\" y1=\"172.69960157187015\" x2=\"180\" y2=\"172.69960157187015\" class=\"cool\"/><text x=\"26\" y=\"176.69960157187015\" class=\"ts\" text-anchor=\"end\">40°</text><line x1=\"30\" y1=\"138.3486103906614\" x2=\"180\" y2=\"138.3486103906614\" class=\"cool\"/><text x=\"26\" y=\"142.3486103906614\" class=\"ts\" text-anchor=\"end\">60°</text><line x1=\"30\" y1=\"68.95274466961558\" x2=\"180\" y2=\"68.95274466961558\" class=\"cool\"/><text x=\"26\" y=\"72.95274466961558\" class=\"ts\" text-anchor=\"end\">80°</text><line x1=\"30\" y1=\"220\" x2=\"30\" y2=\"68.95274466961558\" class=\"ln2\"/><line x1=\"60\" y1=\"220\" x2=\"60\" y2=\"68.95274466961558\" class=\"ln2\"/><line x1=\"90\" y1=\"220\" x2=\"90\" y2=\"68.95274466961558\" class=\"ln2\"/><line x1=\"120\" y1=\"220\" x2=\"120\" y2=\"68.95274466961558\" class=\"ln2\"/><line x1=\"150\" y1=\"220\" x2=\"150\" y2=\"68.95274466961558\" class=\"ln2\"/><line x1=\"180\" y1=\"220\" x2=\"180\" y2=\"68.95274466961558\" class=\"ln2\"/><text x=\"26\" y=\"224\" class=\"ts\" text-anchor=\"end\">0°</text><line x1=\"220\" y1=\"220\" x2=\"370\" y2=\"220\" class=\"ln\"/><line x1=\"220\" y1=\"178.95758280091974\" x2=\"370\" y2=\"178.95758280091974\" class=\"cool\"/><text x=\"216\" y=\"182.95758280091974\" class=\"ts\" text-anchor=\"end\">20°</text><line x1=\"220\" y1=\"142.8654868376153\" x2=\"370\" y2=\"142.8654868376153\" class=\"cool\"/><text x=\"216\" y=\"146.8654868376153\" class=\"ts\" text-anchor=\"end\">40°</text><line x1=\"220\" y1=\"116.07695154586737\" x2=\"370\" y2=\"116.07695154586737\" class=\"cool\"/><text x=\"216\" y=\"120.07695154586737\" class=\"ts\" text-anchor=\"end\">60°</text><line x1=\"220\" y1=\"101.82306963853503\" x2=\"370\" y2=\"101.82306963853503\" class=\"cool\"/><text x=\"374\" y=\"105.82306963853503\" class=\"ts\">80°</text><line x1=\"220\" y1=\"220\" x2=\"220\" y2=\"101.82306963853503\" class=\"ln2\"/><line x1=\"250\" y1=\"220\" x2=\"250\" y2=\"101.82306963853503\" class=\"ln2\"/><line x1=\"280\" y1=\"220\" x2=\"280\" y2=\"101.82306963853503\" class=\"ln2\"/><line x1=\"310\" y1=\"220\" x2=\"310\" y2=\"101.82306963853503\" class=\"ln2\"/><line x1=\"340\" y1=\"220\" x2=\"340\" y2=\"101.82306963853503\" class=\"ln2\"/><line x1=\"370\" y1=\"220\" x2=\"370\" y2=\"101.82306963853503\" class=\"ln2\"/><text x=\"216\" y=\"224\" class=\"ts\" text-anchor=\"end\">0°</text><circle cx=\"105\" cy=\"220\" r=\"6\" class=\"F3\"/><circle cx=\"105\" cy=\"138.3486103906614\" r=\"12\" class=\"F3\"/><ellipse cx=\"295\" cy=\"220\" rx=\"6\" ry=\"6\" class=\"F3\"/><ellipse cx=\"295\" cy=\"116.07695154586737\" rx=\"12\" ry=\"3\" class=\"F3\"/><text x=\"105\" y=\"242\" class=\"ts\" text-anchor=\"middle\">parallels spread apart →</text><text x=\"105\" y=\"256\" class=\"ts\" text-anchor=\"middle\">area exaggerated near poles</text><text x=\"105\" y=\"270\" class=\"ts\" text-anchor=\"middle\">rhumb lines straight</text><text x=\"295\" y=\"242\" class=\"ts\" text-anchor=\"middle\">parallels crowd together →</text><text x=\"295\" y=\"256\" class=\"ts\" text-anchor=\"middle\">area true, shapes flattened</text><text x=\"295\" y=\"270\" class=\"ts\" text-anchor=\"middle\">suits tropical areas</text><text x=\"200\" y=\"284\" class=\"ts\" text-anchor=\"middle\">yellow = same small circle on the globe at 0° and 60°</text></svg>",
    "caption": {
     "en": "Northern hemisphere graticules drawn to their formulas. A small circle on the globe stays a circle on Mercator but is enlarged (twice the width at 60°); on the equal-area projection it keeps its area but is squashed into an ellipse.",
     "hi": "उत्तरी गोलार्ध का जाल सूत्रों के अनुसार। Mercator: ध्रुवों की ओर अक्षांश दूर-दूर (parallels spread apart), क्षेत्रफल बढ़ा-चढ़ा, रंब रेखाएँ सीधी। Equal-area: अक्षांश पास-पास, क्षेत्रफल सही, आकृति चपटी। पीला वृत्त = ग्लोब पर 0° और 60° पर एक जैसा छोटा वृत्त — मर्केटर पर 60° पर दोगुना चौड़ा पर वृत्त ही; समक्षेत्र पर दीर्घवृत्त।"
    }
   },
   {
    "title": {
     "en": "Light source in perspective zenithal projections",
     "hi": "संदर्श खमध्य प्रक्षेप में प्रकाश स्रोत"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 280\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Plane touches the globe at the pole</text><line x1=\"20\" y1=\"80\" x2=\"380\" y2=\"80\" class=\"ln\"/><text x=\"376\" y=\"72\" class=\"ts\" text-anchor=\"end\">plane of projection</text><circle cx=\"140\" cy=\"140\" r=\"60\" class=\"f1\"/><circle cx=\"140\" cy=\"140\" r=\"60\" class=\"ln\"/><circle cx=\"140\" cy=\"80\" r=\"3\" class=\"F4\"/><text x=\"144\" y=\"72\" class=\"ts\">pole (contact)</text><line x1=\"96\" y1=\"270\" x2=\"96\" y2=\"84\" class=\"dash\" marker-end=\"url(#arr)\"/><line x1=\"120\" y1=\"270\" x2=\"120\" y2=\"84\" class=\"dash\" marker-end=\"url(#arr)\"/><circle cx=\"140\" cy=\"140\" r=\"4\" class=\"F4\"/><line x1=\"140\" y1=\"140\" x2=\"262\" y2=\"80\" class=\"hot\" marker-end=\"url(#arr)\"/><circle cx=\"140\" cy=\"200\" r=\"4\" class=\"F1\"/><line x1=\"140\" y1=\"200\" x2=\"214\" y2=\"80\" class=\"cool\" marker-end=\"url(#arr)\"/><line x1=\"146\" y1=\"140\" x2=\"226\" y2=\"140\" class=\"ln2\"/><line x1=\"146\" y1=\"200\" x2=\"226\" y2=\"200\" class=\"ln2\"/><line x1=\"124\" y1=\"256\" x2=\"226\" y2=\"256\" class=\"ln2\"/><text x=\"232\" y=\"138\" class=\"tb\">Gnomonic: light at centre</text><text x=\"232\" y=\"152\" class=\"ts\">great circles straight</text><text x=\"232\" y=\"198\" class=\"tb\">Stereographic: light</text><text x=\"232\" y=\"212\" class=\"ts\">at antipode, conformal</text><text x=\"232\" y=\"254\" class=\"tb\">Orthographic: light at</text><text x=\"232\" y=\"268\" class=\"ts\">infinity, parallel rays</text></svg>",
    "caption": {
     "en": "The same plane, three positions of the lamp. Red ray from the centre (gnomonic), blue ray from the opposite end of the diameter (stereographic), dashed parallel rays from infinity (orthographic).",
     "hi": "एक ही समतल, दीपक की तीन स्थितियाँ। केंद्र से लाल किरण — Gnomonic (नोमोनिक, वृहत् वृत्त सीधे); व्यास के दूसरे छोर (antipode) से नीली किरण — Stereographic (शुद्ध-आकृतिक); अनंत से समांतर धराशायी किरणें — Orthographic (ऑर्थोग्राफिक)।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Mercator is NOT equal-area; it is conformal. Area is exaggerated towards the poles.",
    "hi": "मर्केटर समक्षेत्र नहीं, शुद्ध-आकृतिक है। ध्रुवों की ओर क्षेत्रफल बढ़ा-चढ़ाकर दिखता है।"
   },
   {
    "en": "Great circles are straight on the gnomonic, not on Mercator; rhumb lines are straight on Mercator.",
    "hi": "वृहत् वृत्त नोमोनिक पर सीधे होते हैं, मर्केटर पर नहीं; मर्केटर पर रंब रेखाएँ सीधी होती हैं।"
   },
   {
    "en": "Stereographic has light at the antipode, not at the centre (that is gnomonic).",
    "hi": "स्टीरियोग्राफिक में प्रकाश प्रतिध्रुव पर होता है, केंद्र पर नहीं (वह नोमोनिक है)।"
   },
   {
    "en": "Conical projections are for mid-latitudes, not for the tropics.",
    "hi": "शंक्वाकार प्रक्षेप मध्य अक्षांशों के लिए हैं, उष्णकटिबंध के लिए नहीं।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Which projection would you use to plan the shortest air route?",
     "hi": "सबसे छोटे वायु मार्ग की योजना के लिए कौन-सा प्रक्षेप?"
    },
    "a": {
     "en": "Gnomonic — great circles appear straight.",
     "hi": "नोमोनिक — वृहत् वृत्त सीधे दिखते हैं।"
    }
   },
   {
    "q": {
     "en": "Name two properties of a conformal projection.",
     "hi": "शुद्ध-आकृतिक प्रक्षेप के दो गुण बताइए।"
    },
    "a": {
     "en": "Parallels and meridians meet at right angles; scale at a point is equal in all directions.",
     "hi": "अक्षांश-देशांतर समकोण पर मिलते हैं; किसी बिंदु पर पैमाना हर दिशा में समान।"
    }
   },
   {
    "q": {
     "en": "Why do parallels spread apart on Mercator?",
     "hi": "मर्केटर पर अक्षांश रेखाएँ दूर-दूर क्यों होती हैं?"
    },
    "a": {
     "en": "To match the east–west stretching at high latitudes and so keep shapes correct.",
     "hi": "उच्च अक्षांशों पर पूर्व-पश्चिम खिंचाव के बराबर उत्तर-दक्षिण खिंचाव करके आकृति सही रखने के लिए।"
    }
   },
   {
    "q": {
     "en": "Best projection for a map of Africa?",
     "hi": "अफ्रीका के मानचित्र के लिए उपयुक्त प्रक्षेप?"
    },
    "a": {
     "en": "Sinusoidal (equal-area, central meridian straight, suits areas across the equator).",
     "hi": "सिनुसॉइडल (समक्षेत्र, केंद्रीय देशांतर सीधा, भूमध्य रेखा के आर-पार क्षेत्रों के लिए)।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.extra, {
 "g9-t3": {
  "level": 1,
  "minutes": 30,
  "before": {
   "en": "Recall the difference between a count (number of people) and a ratio (people per km², % literate).",
   "hi": "गिनती (लोगों की संख्या) और अनुपात (प्रति वर्ग किमी व्यक्ति, % साक्षर) का अंतर याद करें।"
  },
  "goals": [
   {
    "en": "Choose the right method — dot, choropleth, isopleth, chorochromatic, flow — from the type of data.",
    "hi": "आँकड़ों के प्रकार से सही विधि चुनना — बिंदु, वर्णमात्री, सममान रेखा, वर्णारेख, प्रवाह।"
   },
   {
    "en": "Calculate pie-sector angles, dot numbers and proportional circle radii.",
    "hi": "वृत्त-आरेख के कोण, बिंदुओं की संख्या और आनुपातिक वृत्त की त्रिज्या निकालना।"
   },
   {
    "en": "Name the common isolines (isohyet, isohaline, isobath, isoneph, isochrone…).",
    "hi": "प्रमुख सममान रेखाओं के नाम बताना (समवर्षा, समलवणता, समगहराई, सममेघ, समकाल…)।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "First ask: what kind of data?",
     "hi": "पहले पूछें: आँकड़े किस प्रकार के हैं?"
    },
    "body": {
     "en": "<p>Before drawing any thematic map, a good cartographer asks three questions. Is the data <b>qualitative</b> (soil types, land use) or <b>quantitative</b> (numbers)? Is it <b>discrete</b> (people, cattle, villages — found at points) or <b>continuous</b> (temperature, rainfall, height — present everywhere)? Is it an <b>absolute</b> count or a <b>relative</b> value (ratio, density, percentage)? The answers decide the method. Look at Diagram 1 — four small maps of one imaginary district, each answering a different kind of data.</p>",
     "hi": "<p>कोई भी विषयक मानचित्र (thematic map) बनाने से पहले अच्छा मानचित्रकार तीन प्रश्न पूछता है। आँकड़े <b>गुणात्मक</b> (मिट्टी के प्रकार, भूमि उपयोग) हैं या <b>मात्रात्मक</b> (संख्याएँ)? वे <b>असतत</b> (discrete — लोग, पशु, गाँव, जो बिंदुओं पर मिलते हैं) हैं या <b>सतत</b> (continuous — तापमान, वर्षा, ऊँचाई, जो हर जगह हैं)? वे <b>निरपेक्ष</b> (absolute) गिनती हैं या <b>सापेक्ष</b> (relative — अनुपात, घनत्व, प्रतिशत)? उत्तर ही विधि तय करते हैं। चित्र 1 देखिए — एक काल्पनिक ज़िले के चार छोटे मानचित्र, हर एक अलग प्रकार के आँकड़ों के लिए।</p>"
    }
   },
   {
    "title": {
     "en": "Dot maps for counts",
     "hi": "गिनती के लिए बिंदु मानचित्र"
    },
    "body": {
     "en": "<p>A <b>dot map</b> shows <b>absolute, discrete</b> distributions: each dot stands for a fixed value, for example 1 dot = 5,000 persons. Its strength is that it shows where things <b>cluster</b> and where land is empty. <b>Worked example:</b> a tehsil has 2,50,000 people and 1 dot = 5,000 persons, so you place 2,50,000 ÷ 5,000 = <b>50 dots</b>, putting them where villages actually are, not spread evenly. Choosing dot value and dot size is the art: too small a value and dots merge into a black patch; too large and sparse areas look empty.</p>",
     "hi": "<p><b>बिंदु मानचित्र (dot map)</b> <b>निरपेक्ष, असतत</b> वितरण दिखाता है: हर बिंदु एक निश्चित मान दर्शाता है, जैसे 1 बिंदु = 5,000 व्यक्ति। इसकी ताकत यह है कि यह दिखाता है कि चीज़ें कहाँ <b>सघन (cluster)</b> हैं और कहाँ भूमि खाली है। <b>उदाहरण:</b> एक तहसील की जनसंख्या 2,50,000 है और 1 बिंदु = 5,000 व्यक्ति, तो 2,50,000 ÷ 5,000 = <b>50 बिंदु</b> लगाएँगे — वहीं जहाँ वास्तव में गाँव हैं, समान रूप से नहीं। बिंदु-मान और बिंदु-आकार चुनना ही कला है: मान बहुत छोटा हो तो बिंदु मिलकर काला धब्बा बन जाते हैं; बहुत बड़ा हो तो विरल क्षेत्र खाली दिखते हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Choropleth for ratios, isopleth for continuous surfaces",
     "hi": "अनुपात के लिए वर्णमात्री, सतत सतह के लिए सममान रेखा"
    },
    "body": {
     "en": "<p>A <b>choropleth</b> shades whole administrative units according to a <b>ratio</b> — population density, literacy rate, % irrigated area — darker shade for higher value. It is the right answer for \"district-wise population density\". Its weakness: it pretends the value is uniform inside each unit and changes suddenly at the boundary. An <b>isopleth</b> draws lines joining equal values for <b>continuous</b> phenomena, interpolating between stations: isotherms, isobars, isohyets (rainfall), contours. <b>Chorochromatic</b> maps use different colours for <b>qualitative</b> classes such as soils or land use; <b>choroschematic</b> maps use symbols or letters for them.</p>",
     "hi": "<p><b>वर्णमात्री (choropleth)</b> मानचित्र पूरी प्रशासनिक इकाइयों को <b>अनुपात</b> के अनुसार छायांकित करता है — जनसंख्या घनत्व, साक्षरता दर, % सिंचित क्षेत्र — अधिक मान पर गहरा रंग। \"ज़िलेवार जनसंख्या घनत्व\" का सही उत्तर यही है। कमज़ोरी: यह मान लेता है कि हर इकाई के भीतर मान एक-सा है और सीमा पर अचानक बदलता है। <b>सममान रेखा (isopleth)</b> मानचित्र <b>सतत</b> घटनाओं के लिए समान मान वाले स्थानों को रेखाओं से जोड़ता है, स्टेशनों के बीच अंतर्वेशन (interpolation) करके: समताप, समदाब, समवर्षा (isohyet), समोच्च। <b>वर्णारेखी (chorochromatic)</b> मानचित्र मिट्टी या भूमि उपयोग जैसे <b>गुणात्मक</b> वर्गों के लिए अलग रंग; <b>वर्णसंकेती (choroschematic)</b> मानचित्र प्रतीक या अक्षर प्रयोग करता है।</p>"
    }
   },
   {
    "title": {
     "en": "Flows and proportional symbols — with numbers",
     "hi": "प्रवाह और आनुपातिक प्रतीक — संख्याओं के साथ"
    },
    "body": {
     "en": "<p>A <b>flow map</b> shows movement — traffic, migration, trade — by bands whose <b>width is proportional to volume</b>. For proportional symbols, think about how the eye judges size. A bar's <b>length</b> ∝ value. A circle is judged by area, so its <b>radius ∝ √value</b>. <b>Worked example</b> (Diagram 2): town A has 1 lakh people, town B 4 lakh. √1 : √4 = 1 : 2, so if A's circle has radius 1 cm, B's has radius <b>2 cm</b> (not 4 cm!). Spheres or cubes are judged by volume, so radius or side ∝ <b>∛value</b>: 1 lakh and 8 lakh give sides 1 : 2.</p>",
     "hi": "<p><b>प्रवाह मानचित्र (flow map)</b> गतिविधि — यातायात, प्रवास, व्यापार — को ऐसी पट्टियों से दिखाता है जिनकी <b>चौड़ाई मात्रा के अनुपात</b> में हो। आनुपातिक प्रतीकों में सोचें कि आँख आकार को कैसे आँकती है। दंड की <b>लंबाई</b> ∝ मान। वृत्त को आँख क्षेत्रफल से आँकती है, इसलिए <b>त्रिज्या ∝ √मान</b>। <b>उदाहरण</b> (चित्र 2): नगर A की जनसंख्या 1 लाख, नगर B की 4 लाख। √1 : √4 = 1 : 2, अतः A के वृत्त की त्रिज्या 1 सेमी हो तो B की <b>2 सेमी</b> होगी (4 सेमी नहीं!)। गोले या घन आयतन से आँके जाते हैं, इसलिए त्रिज्या या भुजा ∝ <b>∛मान</b>: 1 लाख और 8 लाख पर भुजाएँ 1 : 2।</p>"
    }
   },
   {
    "title": {
     "en": "Pie diagrams, worked out",
     "hi": "वृत्त आरेख, हल सहित"
    },
    "body": {
     "en": "<p>A <b>pie diagram</b> divides a circle into sectors: <b>angle = (component ÷ total) × 360°</b>. <b>Worked example:</b> a village has 600 ha cropped area — wheat 150, rice 240, pulses 90, others 120. Wheat = 150/600 × 360 = <b>90°</b>; rice = 240/600 × 360 = <b>144°</b>; pulses = 90/600 × 360 = <b>54°</b>; others = 120/600 × 360 = <b>72°</b>. Check: 90 + 144 + 54 + 72 = 360°. Draw sectors clockwise from the 12 o'clock line, largest first by convention. Pies placed on districts of a map, with radius ∝ √total, give a \"divided proportional circle\" map.</p>",
     "hi": "<p><b>वृत्त आरेख (pie diagram)</b> वृत्त को खंडों में बाँटता है: <b>कोण = (घटक ÷ कुल) × 360°</b>। <b>उदाहरण:</b> एक गाँव का कुल फसल क्षेत्र 600 हेक्टेयर — गेहूँ 150, चावल 240, दालें 90, अन्य 120। गेहूँ = 150/600 × 360 = <b>90°</b>; चावल = 240/600 × 360 = <b>144°</b>; दालें = 90/600 × 360 = <b>54°</b>; अन्य = 120/600 × 360 = <b>72°</b>। जाँच: 90 + 144 + 54 + 72 = 360°। परंपरा के अनुसार 12 बजे की रेखा से घड़ी की दिशा में, सबसे बड़ा खंड पहले बनाएँ। मानचित्र के ज़िलों पर रखे वृत्त आरेख, जिनकी त्रिज्या ∝ √कुल हो, \"विभाजित आनुपातिक वृत्त\" मानचित्र बनाते हैं।</p>"
    }
   },
   {
    "title": {
     "en": "The isoline family and climatic graphs",
     "hi": "सममान रेखाओं का परिवार और जलवायु आलेख"
    },
    "body": {
     "en": "<p>Learn the isolines as pairs: isotherm — temperature; isobar — pressure; <b>isohyet</b> — rainfall; <b>isohaline</b> — salinity; <b>isobath</b> — depth of water; <b>isoneph</b> — cloudiness; <b>isohel</b> — sunshine; <b>isochrone</b> — equal travel time; <b>isotim</b> and <b>isodapane</b> — Weber's lines of equal transport cost. For climate there are graphs: the <b>climograph</b> of Griffith Taylor plots wet-bulb temperature against relative humidity, and the <b>hythergraph</b> plots temperature against rainfall. These are drawn for one station, month by month, as a closed 12-point polygon.</p>",
     "hi": "<p>सममान रेखाएँ जोड़ियों में याद करें: समताप (isotherm) — तापमान; समदाब (isobar) — वायुदाब; <b>समवर्षा (isohyet)</b> — वर्षा; <b>समलवणता (isohaline)</b> — लवणता; <b>समगहराई (isobath)</b> — जल की गहराई; <b>सममेघ (isoneph)</b> — मेघाच्छादन; <b>समधूप (isohel)</b> — धूप; <b>समकाल (isochrone)</b> — समान यात्रा समय; <b>आइसोटिम</b> और <b>आइसोडापेन</b> — वेबर की समान परिवहन लागत रेखाएँ। जलवायु के लिए आलेख: ग्रिफिथ टेलर का <b>क्लाइमोग्राफ</b> आर्द्र-बल्ब तापमान बनाम सापेक्ष आर्द्रता दिखाता है, और <b>हीदरग्राफ</b> तापमान बनाम वर्षा। ये एक स्टेशन के लिए, महीनेवार, 12 बिंदुओं के बंद बहुभुज के रूप में बनते हैं।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Four methods for four kinds of data",
     "hi": "चार प्रकार के आँकड़ों के लिए चार विधियाँ"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 300\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"40\" width=\"170\" height=\"100\" rx=\"6\" class=\"f6\"/><circle cx=\"40\" cy=\"70\" r=\"3\" class=\"F1\"/><circle cx=\"46\" cy=\"76\" r=\"3\" class=\"F1\"/><circle cx=\"52\" cy=\"68\" r=\"3\" class=\"F1\"/><circle cx=\"44\" cy=\"84\" r=\"3\" class=\"F1\"/><circle cx=\"56\" cy=\"80\" r=\"3\" class=\"F1\"/><circle cx=\"50\" cy=\"90\" r=\"3\" class=\"F1\"/><circle cx=\"62\" cy=\"74\" r=\"3\" class=\"F1\"/><circle cx=\"120\" cy=\"62\" r=\"3\" class=\"F1\"/><circle cx=\"140\" cy=\"96\" r=\"3\" class=\"F1\"/><circle cx=\"96\" cy=\"104\" r=\"3\" class=\"F1\"/><circle cx=\"150\" cy=\"70\" r=\"3\" class=\"F1\"/><circle cx=\"58\" cy=\"62\" r=\"3\" class=\"F1\"/><circle cx=\"38\" cy=\"92\" r=\"3\" class=\"F1\"/><circle cx=\"64\" cy=\"88\" r=\"3\" class=\"F1\"/><text x=\"105\" y=\"156\" class=\"tb\" text-anchor=\"middle\">Dot: absolute, discrete</text><text x=\"105\" y=\"30\" class=\"ts\" text-anchor=\"middle\">1 dot = 5,000 persons</text><rect x=\"210\" y=\"40\" width=\"56\" height=\"50\" class=\"f3\"/><rect x=\"266\" y=\"40\" width=\"58\" height=\"50\" class=\"F3\"/><rect x=\"324\" y=\"40\" width=\"56\" height=\"50\" class=\"f3\"/><rect x=\"210\" y=\"90\" width=\"85\" height=\"50\" class=\"F4\"/><rect x=\"295\" y=\"90\" width=\"85\" height=\"50\" class=\"F3\"/><rect x=\"210\" y=\"40\" width=\"170\" height=\"100\" class=\"ln\"/><text x=\"295\" y=\"156\" class=\"tb\" text-anchor=\"middle\">Choropleth: ratio per unit</text><text x=\"295\" y=\"30\" class=\"ts\" text-anchor=\"middle\">density per km² by district</text><rect x=\"20\" y=\"180\" width=\"170\" height=\"90\" rx=\"6\" class=\"f1\"/><path d=\"M 30 255 C 70 230 120 250 180 215\" class=\"cool\"/><path d=\"M 30 230 C 70 205 110 225 170 190\" class=\"cool\"/><path d=\"M 60 192 C 90 200 110 196 130 186\" class=\"cool\"/><text x=\"150\" y=\"245\" class=\"ts\">100 cm</text><text x=\"140\" y=\"214\" class=\"ts\">150</text><text x=\"74\" y=\"206\" class=\"ts\">200</text><text x=\"105\" y=\"286\" class=\"tb\" text-anchor=\"middle\">Isopleth: continuous</text><rect x=\"210\" y=\"180\" width=\"170\" height=\"90\" rx=\"6\" class=\"f6\"/><circle cx=\"230\" cy=\"225\" r=\"7\" class=\"F1\"/><circle cx=\"360\" cy=\"200\" r=\"7\" class=\"F1\"/><circle cx=\"355\" cy=\"255\" r=\"7\" class=\"F1\"/><path d=\"M 238 222 L 352 202\" class=\"ln\"/><line x1=\"238\" y1=\"225\" x2=\"352\" y2=\"202\" class=\"cool\"/><path d=\"M 237 222 L 352 198 L 352 206 L 238 229 Z\" class=\"F1\"/><line x1=\"238\" y1=\"230\" x2=\"348\" y2=\"253\" class=\"ln2\"/><text x=\"296\" y=\"198\" class=\"ts\" text-anchor=\"middle\">large flow</text><text x=\"300\" y=\"256\" class=\"ts\" text-anchor=\"middle\">small</text><text x=\"295\" y=\"286\" class=\"tb\" text-anchor=\"middle\">Flow: width ∝ volume</text></svg>",
    "caption": {
     "en": "The same imaginary district shown four ways. Dots for counts, choropleth shades for ratios per unit, isohyets (cm) for a continuous surface, and bands of varying width for movement.",
     "hi": "एक ही काल्पनिक ज़िला चार तरह से। Dot (बिंदु) — निरपेक्ष, असतत गिनती; Choropleth (वर्णमात्री) — प्रति इकाई अनुपात, गहरा रंग = अधिक मान; Isopleth (सममान रेखा) — सतत सतह, यहाँ समवर्षा रेखाएँ (सेमी); Flow (प्रवाह) — पट्टी की चौड़ाई ∝ मात्रा।"
    }
   },
   {
    "title": {
     "en": "Proportional circles and a pie diagram",
     "hi": "आनुपातिक वृत्त और वृत्त आरेख"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"100\" y=\"24\" class=\"tt\" text-anchor=\"middle\">Radius ∝ √value</text><circle cx=\"55\" cy=\"130\" r=\"20\" class=\"f1\"/><circle cx=\"55\" cy=\"130\" r=\"20\" class=\"ln\"/><circle cx=\"140\" cy=\"130\" r=\"40\" class=\"f1\"/><circle cx=\"140\" cy=\"130\" r=\"40\" class=\"ln\"/><line x1=\"55\" y1=\"130\" x2=\"75\" y2=\"130\" class=\"hot\"/><line x1=\"140\" y1=\"130\" x2=\"180\" y2=\"130\" class=\"hot\"/><text x=\"55\" y=\"190\" class=\"tb\" text-anchor=\"middle\">A: 1 lakh</text><text x=\"55\" y=\"204\" class=\"ts\" text-anchor=\"middle\">r = 1 cm</text><text x=\"140\" y=\"190\" class=\"tb\" text-anchor=\"middle\">B: 4 lakh</text><text x=\"140\" y=\"204\" class=\"ts\" text-anchor=\"middle\">r = 2 cm (√4 = 2)</text><line x1=\"205\" y1=\"36\" x2=\"205\" y2=\"230\" class=\"ln2\"/><text x=\"305\" y=\"24\" class=\"tt\" text-anchor=\"middle\">Pie: angle = share × 360°</text><circle cx=\"305\" cy=\"120\" r=\"62\" class=\"f3\"/><path d=\"M 305 120 L 305 58 A 62 62 0 0 1 367 120 Z\" class=\"F3\"/><path d=\"M 305 120 L 367 120 A 62 62 0 0 1 255.8 157.4 Z\" class=\"f2\"/><path d=\"M 305 120 L 255.8 157.4 A 62 62 0 0 1 246.0 100.8 Z\" class=\"f4\"/><circle cx=\"305\" cy=\"120\" r=\"62\" class=\"ln\"/><line x1=\"305\" y1=\"120\" x2=\"305\" y2=\"58\" class=\"ln\"/><line x1=\"305\" y1=\"120\" x2=\"367\" y2=\"120\" class=\"ln\"/><line x1=\"305\" y1=\"120\" x2=\"255.8\" y2=\"157.4\" class=\"ln\"/><line x1=\"305\" y1=\"120\" x2=\"246\" y2=\"100.8\" class=\"ln\"/><text x=\"326\" y=\"98\" class=\"tb\" text-anchor=\"middle\">Wheat</text><text x=\"326\" y=\"112\" class=\"ts\" text-anchor=\"middle\">90°</text><text x=\"318\" y=\"150\" class=\"tb\" text-anchor=\"middle\">Rice 144°</text><text x=\"264\" y=\"132\" class=\"ts\" text-anchor=\"middle\">Pulses</text><text x=\"264\" y=\"143\" class=\"ts\" text-anchor=\"middle\">54°</text><text x=\"278\" y=\"86\" class=\"ts\" text-anchor=\"middle\">Others</text><text x=\"278\" y=\"98\" class=\"ts\" text-anchor=\"middle\">72°</text><text x=\"305\" y=\"204\" class=\"ts\" text-anchor=\"middle\">Total 600 ha: wheat 150,</text><text x=\"305\" y=\"218\" class=\"ts\" text-anchor=\"middle\">rice 240, pulses 90, others 120</text></svg>",
    "caption": {
     "en": "Left: a town with four times the population gets a circle with only twice the radius, because the eye compares areas. Right: the worked pie diagram of a village’s 600 ha cropped area.",
     "hi": "बाएँ: चार गुनी जनसंख्या वाले नगर का वृत्त केवल दोगुनी त्रिज्या का, क्योंकि आँख क्षेत्रफल की तुलना करती है (त्रिज्या ∝ √मान)। दाएँ: गाँव के 600 हेक्टेयर फसल क्षेत्र का हल किया गया वृत्त आरेख — Wheat गेहूँ 90°, Rice चावल 144°, Pulses दालें 54°, Others अन्य 72°।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Using a choropleth for absolute numbers (total population) is wrong; use dots or proportional symbols. Choropleth is for ratios.",
    "hi": "निरपेक्ष संख्याओं (कुल जनसंख्या) के लिए वर्णमात्री गलत है; बिंदु या आनुपातिक प्रतीक लें। वर्णमात्री अनुपात के लिए है।"
   },
   {
    "en": "Circle radius is NOT proportional to the value itself; it is proportional to its square root.",
    "hi": "वृत्त की त्रिज्या मान के नहीं, उसके वर्गमूल के अनुपात में होती है।"
   },
   {
    "en": "Isobath = depth of water, isohaline = salinity, isoneph = cloud — these three are often swapped.",
    "hi": "समगहराई (isobath) = जल की गहराई, समलवणता (isohaline) = लवणता, सममेघ (isoneph) = बादल — ये तीनों अक्सर उलझते हैं।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Best method for district-wise literacy rate?",
     "hi": "ज़िलेवार साक्षरता दर के लिए सर्वोत्तम विधि?"
    },
    "a": {
     "en": "Choropleth (it is a ratio per areal unit).",
     "hi": "वर्णमात्री (यह प्रति क्षेत्रीय इकाई अनुपात है)।"
    }
   },
   {
    "q": {
     "en": "Rice is 240 ha out of 600 ha. Pie angle?",
     "hi": "600 हेक्टेयर में चावल 240 हेक्टेयर। वृत्त कोण?"
    },
    "a": {
     "en": "240/600 × 360 = 144°.",
     "hi": "240/600 × 360 = 144°।"
    }
   },
   {
    "q": {
     "en": "Town A 1 lakh, town B 9 lakh. If A’s circle has r = 1 cm, B’s r = ?",
     "hi": "नगर A 1 लाख, B 9 लाख। A की त्रिज्या 1 सेमी हो तो B की?"
    },
    "a": {
     "en": "√9 = 3 cm.",
     "hi": "√9 = 3 सेमी।"
    }
   },
   {
    "q": {
     "en": "What is an isochrone?",
     "hi": "समकाल रेखा (isochrone) क्या है?"
    },
    "a": {
     "en": "A line joining places reached in equal travel time.",
     "hi": "समान यात्रा समय में पहुँचे जाने वाले स्थानों को जोड़ने वाली रेखा।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.extra, {
 "g9-t4": {
  "level": 2,
  "minutes": 45,
  "before": {
   "en": "Recall that light is a wave: shorter wavelength means higher energy. Blue light is shorter than red light.",
   "hi": "याद करें कि प्रकाश एक तरंग है: छोटी तरंगदैर्घ्य = अधिक ऊर्जा। नीला प्रकाश लाल से छोटी तरंगदैर्घ्य का है।"
  },
  "goals": [
   {
    "en": "Describe the remote sensing process from energy source to user.",
    "hi": "ऊर्जा स्रोत से उपयोगकर्ता तक सुदूर संवेदन की प्रक्रिया बताना।"
   },
   {
    "en": "Place the RS bands on the EM spectrum and explain atmospheric windows and scattering.",
    "hi": "विद्युत-चुंबकीय स्पेक्ट्रम पर सुदूर संवेदन बैंड रखना तथा वायुमंडलीय खिड़कियाँ और प्रकीर्णन समझाना।"
   },
   {
    "en": "Distinguish the four resolutions and passive from active sensors.",
    "hi": "चार विभेदन (resolutions) तथा निष्क्रिय और सक्रिय संवेदकों में अंतर करना।"
   },
   {
    "en": "Read spectral signatures, a standard FCC, and compute NDVI.",
    "hi": "स्पेक्ट्रमी हस्ताक्षर और मानक FCC पढ़ना तथा NDVI की गणना करना।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Seeing without touching",
     "hi": "बिना छुए देखना"
    },
    "body": {
     "en": "<p>When you look at a mango tree from across the road, your eyes are doing remote sensing: sunlight hits the leaves, some is reflected, and your eye (the sensor) records it. <b>Remote sensing</b> is collecting information about objects <b>without physical contact</b>, by recording <b>electromagnetic radiation (EMR)</b> reflected or emitted by them. A satellite does the same as your eye, but it also \"sees\" wavelengths our eyes cannot, such as <b>near-infrared</b> and <b>microwave</b>. Look at Diagram 2: energy source → atmosphere → target → sensor → transmission to a ground station → processing and interpretation → users. Every exam answer on remote sensing should start with this chain.</p>",
     "hi": "<p>सड़क के उस पार से आम का पेड़ देखते समय आपकी आँखें सुदूर संवेदन ही करती हैं: सूर्य का प्रकाश पत्तियों पर पड़ता है, कुछ परावर्तित होता है और आँख (संवेदक) उसे दर्ज करती है। <b>सुदूर संवेदन (remote sensing)</b> वस्तुओं से परावर्तित या उत्सर्जित <b>विद्युत-चुंबकीय विकिरण (EMR)</b> को दर्ज करके, <b>बिना भौतिक संपर्क</b> के उनकी जानकारी एकत्र करना है। उपग्रह भी आँख जैसा काम करता है, पर वह ऐसी तरंगें भी \"देखता\" है जो हमारी आँखें नहीं देख पातीं, जैसे <b>निकट-अवरक्त (near-infrared)</b> और <b>सूक्ष्म तरंग (microwave)</b>। चित्र 2 देखिए: ऊर्जा स्रोत → वायुमंडल → लक्ष्य → संवेदक → भू-केंद्र को प्रेषण → संसाधन और व्याख्या → उपयोगकर्ता। सुदूर संवेदन का हर उत्तर इसी शृंखला से शुरू करें।</p>"
    }
   },
   {
    "title": {
     "en": "The EM spectrum: where RS works",
     "hi": "विद्युत-चुंबकीय स्पेक्ट्रम: सुदूर संवेदन कहाँ काम करता है"
    },
    "body": {
     "en": "<p>Look at Diagram 1. Wavelength increases to the right; energy increases to the left. The <b>visible</b> band is only 0.4–0.7 µm (blue 0.4–0.5, green 0.5–0.6, red 0.6–0.7). Beyond red comes <b>near-infrared (NIR) 0.7–1.3 µm</b> and short-wave IR (1.3–3 µm) — still <b>reflected</b> sunlight. Then <b>thermal IR</b>, which is energy <b>emitted</b> by the earth itself because it is warm; the main thermal window is <b>8–14 µm</b>. Finally <b>microwave</b>, 1 mm to 1 m, used by radar. So optical sensors measure reflection in the day; thermal sensors measure heat, even at night.</p>",
     "hi": "<p>चित्र 1 देखिए। दाईं ओर तरंगदैर्घ्य बढ़ती है; बाईं ओर ऊर्जा बढ़ती है। <b>दृश्य (visible)</b> पट्टी केवल 0.4–0.7 µm है (नीला 0.4–0.5, हरा 0.5–0.6, लाल 0.6–0.7)। लाल के बाद <b>निकट-अवरक्त (NIR) 0.7–1.3 µm</b> और लघु-तरंग अवरक्त (SWIR, 1.3–3 µm) — ये भी सूर्य का <b>परावर्तित</b> प्रकाश हैं। फिर <b>तापीय अवरक्त (thermal IR)</b>, जो पृथ्वी के गर्म होने से स्वयं <b>उत्सर्जित</b> ऊर्जा है; मुख्य तापीय खिड़की <b>8–14 µm</b> है। अंत में <b>सूक्ष्म तरंग (microwave)</b>, 1 मिमी से 1 मी, जिसे रडार प्रयोग करता है। अतः प्रकाशीय संवेदक दिन में परावर्तन मापते हैं; तापीय संवेदक ऊष्मा मापते हैं, रात में भी।</p>"
    }
   },
   {
    "title": {
     "en": "The atmosphere: windows and scattering",
     "hi": "वायुमंडल: खिड़कियाँ और प्रकीर्णन"
    },
    "body": {
     "en": "<p>Between the sun and the sensor lies the atmosphere. Gases such as water vapour, CO₂ and ozone <b>absorb</b> certain wavelengths; the ranges that pass through are <b>atmospheric windows</b>, and sensors are designed to work inside them. Particles also <b>scatter</b> light. <b>Rayleigh scattering</b> is by particles much smaller than the wavelength; it scatters short waves most, so the sky looks <b>blue</b>. <b>Mie scattering</b> is by particles about the same size as the wavelength — dust, smoke. <b>Non-selective scattering</b> is by large water droplets that scatter all wavelengths equally, so clouds look <b>white</b>. This is why blue-band images look hazy.</p>",
     "hi": "<p>सूर्य और संवेदक के बीच वायुमंडल है। जलवाष्प, CO₂ और ओज़ोन जैसी गैसें कुछ तरंगदैर्घ्यों को <b>अवशोषित</b> करती हैं; जो पट्टियाँ पार हो जाती हैं वे <b>वायुमंडलीय खिड़कियाँ (atmospheric windows)</b> हैं, और संवेदक इन्हीं में काम करने के लिए बनाए जाते हैं। कण प्रकाश का <b>प्रकीर्णन (scattering)</b> भी करते हैं। <b>रैले प्रकीर्णन</b> तरंगदैर्घ्य से बहुत छोटे कणों द्वारा होता है; यह छोटी तरंगों को सबसे अधिक बिखेरता है, इसलिए आकाश <b>नीला</b> दिखता है। <b>मी (Mie) प्रकीर्णन</b> तरंगदैर्घ्य के लगभग बराबर कणों — धूल, धुआँ — से होता है। <b>अचयनात्मक (non-selective) प्रकीर्णन</b> बड़ी जल-बूँदों से होता है जो सभी तरंगों को समान बिखेरती हैं, इसलिए बादल <b>सफ़ेद</b> दिखते हैं। इसी कारण नीली पट्टी के चित्र धुंधले लगते हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Passive and active sensors, two orbits",
     "hi": "निष्क्रिय और सक्रिय संवेदक, दो कक्षाएँ"
    },
    "body": {
     "en": "<p>A <b>passive</b> sensor records natural energy — reflected sunlight or emitted heat — like a camera without flash. An <b>active</b> sensor sends its own pulse and records the echo, like a camera with flash: <b>RADAR/SAR</b> (microwave) and <b>LiDAR</b> (laser). Microwaves pass through cloud, so radar images can be taken during the monsoon and at night. Satellites use two main orbits. <b>Geostationary</b>: about 36,000 km above the equator, period 24 hours, so the satellite seems fixed — used for weather and communication (INSAT). <b>Sun-synchronous polar</b>: roughly 600–900 km, crossing the equator at the same local time on every pass — used for earth resources (IRS, Landsat).</p>",
     "hi": "<p><b>निष्क्रिय (passive)</b> संवेदक प्राकृतिक ऊर्जा — परावर्तित सूर्य प्रकाश या उत्सर्जित ऊष्मा — दर्ज करता है, बिना फ्लैश वाले कैमरे जैसा। <b>सक्रिय (active)</b> संवेदक अपना स्पंद भेजकर प्रतिध्वनि दर्ज करता है, फ्लैश वाले कैमरे जैसा: <b>RADAR/SAR</b> (सूक्ष्म तरंग) और <b>LiDAR</b> (लेज़र)। सूक्ष्म तरंगें बादलों को पार कर जाती हैं, इसलिए मानसून में और रात में भी रडार चित्र लिए जा सकते हैं। उपग्रह मुख्यतः दो कक्षाओं में रहते हैं। <b>भूस्थिर (geostationary)</b>: भूमध्य रेखा के ऊपर लगभग 36,000 किमी, परिक्रमण काल 24 घंटे, इसलिए उपग्रह स्थिर दिखता है — मौसम और संचार (INSAT)। <b>सूर्य-तुल्यकालिक ध्रुवीय (sun-synchronous)</b>: लगभग 600–900 किमी, हर बार भूमध्य रेखा को एक ही स्थानीय समय पर पार करता है — पृथ्वी संसाधन (IRS, Landsat)।</p>"
    }
   },
   {
    "title": {
     "en": "Four resolutions, with numbers",
     "hi": "चार विभेदन, संख्याओं के साथ"
    },
    "body": {
     "en": "<p><ul><li><b>Spatial</b> — the ground size of one pixel. A 30 m pixel covers 30 × 30 = 900 m², so 1 km² (10,00,000 m²) holds about 1,111 pixels. IRS LISS-III has 23.5 m pixels; LISS-IV 5.8 m.</li><li><b>Spectral</b> — how many bands and how narrow. A panchromatic image has one broad band; hyperspectral sensors have hundreds of narrow bands.</li><li><b>Radiometric</b> — how finely brightness is recorded. n bits give 2ⁿ levels: 8-bit = 2⁸ = <b>256</b> levels (0–255); 10-bit = 1,024; 11-bit = 2,048.</li><li><b>Temporal</b> — revisit time, e.g. 16 days for Landsat. Geostationary satellites can image every few minutes.</li></ul>There is always a trade-off: finer spatial resolution usually means a narrower swath and longer revisit.</p>",
     "hi": "<p><ul><li><b>स्थानिक (spatial)</b> — एक पिक्सेल का धरातलीय आकार। 30 मी पिक्सेल = 30 × 30 = 900 मी², अतः 1 किमी² (10,00,000 मी²) में लगभग 1,111 पिक्सेल। IRS LISS-III के पिक्सेल 23.5 मी; LISS-IV के 5.8 मी।</li><li><b>स्पेक्ट्रमी (spectral)</b> — कितने बैंड और कितने संकरे। पैनक्रोमैटिक चित्र में एक चौड़ा बैंड; हाइपरस्पेक्ट्रल संवेदकों में सैकड़ों संकरे बैंड।</li><li><b>रेडियोमीट्रिक</b> — चमक कितनी बारीकी से दर्ज होती है। n बिट = 2ⁿ स्तर: 8-बिट = 2⁸ = <b>256</b> स्तर (0–255); 10-बिट = 1,024; 11-बिट = 2,048।</li><li><b>कालिक (temporal)</b> — पुनः आगमन समय, जैसे Landsat के लिए 16 दिन। भूस्थिर उपग्रह हर कुछ मिनट में चित्र ले सकते हैं।</li></ul>हमेशा समझौता होता है: बारीक स्थानिक विभेदन का अर्थ प्रायः संकरा पट्टा (swath) और लंबा पुनः आगमन समय।</p>"
    }
   },
   {
    "title": {
     "en": "Spectral signatures and the red trees of FCC",
     "hi": "स्पेक्ट्रमी हस्ताक्षर और FCC के लाल पेड़"
    },
    "body": {
     "en": "<p>Each surface reflects differently at different wavelengths — its <b>spectral signature</b> (Diagram 3). Healthy <b>vegetation</b> absorbs blue and red for photosynthesis (chlorophyll), reflects a little green (so leaves look green), and reflects <b>very strongly in NIR</b> because of the spongy internal leaf structure. <b>Water</b> reflects a little blue and green but absorbs almost all NIR, so it looks black in NIR. <b>Dry soil</b> reflectance rises steadily with wavelength. In a <b>standard False Colour Composite</b>, the NIR band is displayed in red, red band in green and green band in blue. Since vegetation is brightest in NIR, healthy vegetation appears <b>bright red</b>; clear water appears dark blue to black.</p>",
     "hi": "<p>हर सतह अलग-अलग तरंगदैर्घ्यों पर अलग परावर्तन करती है — यही उसका <b>स्पेक्ट्रमी हस्ताक्षर (spectral signature)</b> है (चित्र 3)। स्वस्थ <b>वनस्पति</b> प्रकाश-संश्लेषण के लिए नीला और लाल अवशोषित करती है (क्लोरोफिल), थोड़ा हरा परावर्तित करती है (इसलिए पत्तियाँ हरी दिखती हैं), और पत्ती की स्पंजी आंतरिक संरचना के कारण <b>NIR में बहुत अधिक</b> परावर्तन करती है। <b>जल</b> थोड़ा नीला-हरा परावर्तित करता है पर लगभग पूरा NIR सोख लेता है, इसलिए NIR में काला दिखता है। <b>सूखी मिट्टी</b> का परावर्तन तरंगदैर्घ्य के साथ लगातार बढ़ता है। <b>मानक मिथ्या वर्ण संयोजन (standard FCC)</b> में NIR बैंड लाल में, लाल बैंड हरे में और हरा बैंड नीले में दिखाया जाता है। वनस्पति NIR में सबसे चमकीली है, इसलिए स्वस्थ वनस्पति <b>चटक लाल</b> दिखती है; साफ़ जल गहरा नीला से काला।</p>"
    }
   },
   {
    "title": {
     "en": "NDVI — worked examples",
     "hi": "NDVI — हल किए गए उदाहरण"
    },
    "body": {
     "en": "<p>The <b>Normalised Difference Vegetation Index</b> uses exactly this red–NIR contrast: <b>NDVI = (NIR − Red) ÷ (NIR + Red)</b>, ranging from −1 to +1.</p><p><b>Pixel 1 (crop):</b> NIR = 0.6, Red = 0.2 → (0.6 − 0.2) ÷ (0.6 + 0.2) = 0.4 ÷ 0.8 = <b>0.5</b> — healthy green vegetation.</p><p><b>Pixel 2 (lake):</b> NIR = 0.02, Red = 0.05 → (0.02 − 0.05) ÷ 0.07 = −0.03 ÷ 0.07 ≈ <b>−0.43</b> — water gives negative values.</p><p>Bare soil and rock give values near zero to slightly positive. Because NDVI is a ratio, it partly cancels differences in illumination such as hill shadows. It is used to monitor crop health and drought.</p>",
     "hi": "<p><b>सामान्यीकृत अंतर वनस्पति सूचकांक (NDVI)</b> इसी लाल–NIR अंतर का उपयोग करता है: <b>NDVI = (NIR − Red) ÷ (NIR + Red)</b>, मान −1 से +1 तक।</p><p><b>पिक्सेल 1 (फसल):</b> NIR = 0.6, Red = 0.2 → (0.6 − 0.2) ÷ (0.6 + 0.2) = 0.4 ÷ 0.8 = <b>0.5</b> — स्वस्थ हरी वनस्पति।</p><p><b>पिक्सेल 2 (झील):</b> NIR = 0.02, Red = 0.05 → (0.02 − 0.05) ÷ 0.07 = −0.03 ÷ 0.07 ≈ <b>−0.43</b> — जल से ऋणात्मक मान।</p><p>नंगी मिट्टी और चट्टान शून्य के पास या थोड़ा धनात्मक मान देती हैं। NDVI अनुपात है, इसलिए यह पहाड़ी छाया जैसे प्रकाश-अंतर को आंशिक रूप से हटा देता है। इसका उपयोग फसल स्वास्थ्य और सूखे की निगरानी में होता है।</p>"
    }
   },
   {
    "title": {
     "en": "India in space — and the exam summary",
     "hi": "अंतरिक्ष में भारत — और परीक्षा सार"
    },
    "body": {
     "en": "<p>India's journey: <b>Aryabhata</b> (1975, first Indian satellite) → <b>Bhaskara-I</b> (1979, experimental earth observation) → <b>IRS-1A</b> (1988, first operational Indian remote sensing satellite) → thematic series: <b>Cartosat</b> (high-resolution mapping; Cartosat-1 gave stereo images for CartoDEM), <b>Resourcesat</b> (LISS and AWiFS for agriculture and land), <b>Oceansat</b> (ocean colour, winds), <b>RISAT</b> (radar, all-weather), and <b>INSAT</b> (geostationary meteorology and communication). Data are received and distributed by NRSC, Hyderabad. <b>Exam lines:</b> vegetation red in FCC; NDVI water negative; RADAR active and sees through clouds; 8-bit = 256 levels; geostationary ~36,000 km.</p>",
     "hi": "<p>भारत की यात्रा: <b>आर्यभट</b> (1975, पहला भारतीय उपग्रह) → <b>भास्कर-I</b> (1979, प्रायोगिक पृथ्वी अवलोकन) → <b>IRS-1A</b> (1988, पहला परिचालन भारतीय सुदूर संवेदन उपग्रह) → विषयगत श्रृंखलाएँ: <b>Cartosat</b> (उच्च विभेदन मानचित्रण; Cartosat-1 के त्रिविम चित्रों से CartoDEM बना), <b>Resourcesat</b> (कृषि और भूमि के लिए LISS और AWiFS), <b>Oceansat</b> (समुद्री रंग, पवन), <b>RISAT</b> (रडार, हर मौसम में), और <b>INSAT</b> (भूस्थिर मौसम विज्ञान और संचार)। आँकड़े NRSC, हैदराबाद प्राप्त और वितरित करता है। <b>परीक्षा पंक्तियाँ:</b> FCC में वनस्पति लाल; NDVI में जल ऋणात्मक; RADAR सक्रिय और बादलों के पार देखता है; 8-बिट = 256 स्तर; भूस्थिर ~36,000 किमी।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "The electromagnetic spectrum and RS bands",
     "hi": "विद्युत-चुंबकीय स्पेक्ट्रम और सुदूर संवेदन बैंड"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Electromagnetic spectrum (not to scale)</text><text x=\"30\" y=\"72\" class=\"ts\" text-anchor=\"middle\">γ, X</text><text x=\"60\" y=\"72\" class=\"ts\" text-anchor=\"middle\">UV</text><text x=\"105\" y=\"72\" class=\"tb\" text-anchor=\"middle\">Visible</text><text x=\"157\" y=\"72\" class=\"tb\" text-anchor=\"middle\">NIR</text><text x=\"202\" y=\"72\" class=\"tb\" text-anchor=\"middle\">SWIR</text><text x=\"255\" y=\"64\" class=\"tb\" text-anchor=\"middle\">Thermal</text><text x=\"255\" y=\"76\" class=\"tb\" text-anchor=\"middle\">IR</text><text x=\"315\" y=\"72\" class=\"tb\" text-anchor=\"middle\">Microwave</text><text x=\"366\" y=\"72\" class=\"ts\" text-anchor=\"middle\">Radio</text><rect x=\"15\" y=\"80\" width=\"30\" height=\"34\" class=\"f6\"/><text x=\"30\" y=\"101\" class=\"t\" text-anchor=\"middle\"></text><rect x=\"45\" y=\"80\" width=\"30\" height=\"34\" class=\"f5\"/><text x=\"60\" y=\"101\" class=\"t\" text-anchor=\"middle\"></text><rect x=\"75\" y=\"80\" width=\"20\" height=\"34\" class=\"F1\"/><rect x=\"95\" y=\"80\" width=\"20\" height=\"34\" class=\"F2\"/><rect x=\"115\" y=\"80\" width=\"20\" height=\"34\" class=\"F4\"/><text x=\"85\" y=\"101\" class=\"tw\" text-anchor=\"middle\">B</text><text x=\"105\" y=\"101\" class=\"tw\" text-anchor=\"middle\">G</text><text x=\"125\" y=\"101\" class=\"tw\" text-anchor=\"middle\">R</text><rect x=\"135\" y=\"80\" width=\"45\" height=\"34\" class=\"f4\"/><text x=\"157.5\" y=\"101\" class=\"t\" text-anchor=\"middle\"></text><rect x=\"180\" y=\"80\" width=\"45\" height=\"34\" class=\"f3\"/><text x=\"202.5\" y=\"101\" class=\"t\" text-anchor=\"middle\"></text><rect x=\"225\" y=\"80\" width=\"60\" height=\"34\" class=\"f8\"/><text x=\"255\" y=\"101\" class=\"t\" text-anchor=\"middle\"></text><rect x=\"285\" y=\"80\" width=\"60\" height=\"34\" class=\"f1\"/><text x=\"315\" y=\"101\" class=\"t\" text-anchor=\"middle\"></text><rect x=\"345\" y=\"80\" width=\"40\" height=\"34\" class=\"f6\"/><text x=\"365\" y=\"101\" class=\"t\" text-anchor=\"middle\"></text><rect x=\"15\" y=\"80\" width=\"370\" height=\"34\" class=\"ln\"/><line x1=\"75\" y1=\"114\" x2=\"75\" y2=\"122\" class=\"ln\"/><text x=\"75\" y=\"134\" class=\"ts\" text-anchor=\"middle\">0.4</text><line x1=\"135\" y1=\"114\" x2=\"135\" y2=\"122\" class=\"ln\"/><text x=\"135\" y=\"134\" class=\"ts\" text-anchor=\"middle\">0.7</text><line x1=\"180\" y1=\"114\" x2=\"180\" y2=\"122\" class=\"ln\"/><text x=\"180\" y=\"134\" class=\"ts\" text-anchor=\"middle\">1.3</text><line x1=\"225\" y1=\"114\" x2=\"225\" y2=\"122\" class=\"ln\"/><text x=\"225\" y=\"134\" class=\"ts\" text-anchor=\"middle\">3 µm</text><line x1=\"285\" y1=\"114\" x2=\"285\" y2=\"122\" class=\"ln\"/><text x=\"285\" y=\"134\" class=\"ts\" text-anchor=\"middle\">1 mm</text><line x1=\"345\" y1=\"114\" x2=\"345\" y2=\"122\" class=\"ln\"/><text x=\"345\" y=\"134\" class=\"ts\" text-anchor=\"middle\">1 m</text><line x1=\"60\" y1=\"152\" x2=\"340\" y2=\"152\" class=\"ln\" marker-end=\"url(#arr)\"/><text x=\"200\" y=\"147\" class=\"ts\" text-anchor=\"middle\">wavelength increases →</text><line x1=\"340\" y1=\"166\" x2=\"60\" y2=\"166\" class=\"ln2\" marker-end=\"url(#arr)\"/><text x=\"200\" y=\"180\" class=\"ts\" text-anchor=\"middle\">← energy and frequency increase</text><path d=\"M 75 196 L 75 202 L 225 202 L 225 196\" class=\"ln\"/><text x=\"150\" y=\"216\" class=\"tb\" text-anchor=\"middle\">reflected sunlight</text><text x=\"150\" y=\"230\" class=\"ts\" text-anchor=\"middle\">(optical RS, daytime)</text><path d=\"M 228 196 L 228 202 L 282 202 L 282 196\" class=\"ln\"/><text x=\"255\" y=\"216\" class=\"tb\" text-anchor=\"middle\">emitted heat</text><text x=\"255\" y=\"230\" class=\"ts\" text-anchor=\"middle\">8–14 µm</text><path d=\"M 288 196 L 288 202 L 342 202 L 342 196\" class=\"ln\"/><text x=\"315\" y=\"216\" class=\"tb\" text-anchor=\"middle\">RADAR</text><text x=\"315\" y=\"230\" class=\"ts\" text-anchor=\"middle\">(active)</text></svg>",
    "caption": {
     "en": "Band limits are approximate: visible 0.4–0.7 µm, NIR 0.7–1.3 µm, SWIR 1.3–3 µm, thermal IR beyond 3 µm (main window 8–14 µm), microwave 1 mm–1 m.",
     "hi": "बैंड सीमाएँ अनुमानित: Visible (दृश्य) 0.4–0.7 µm — B नीला, G हरा, R लाल; NIR (निकट-अवरक्त) 0.7–1.3 µm; SWIR (लघु-तरंग अवरक्त) 1.3–3 µm; Thermal IR (तापीय) 3 µm से आगे, मुख्य खिड़की 8–14 µm; Microwave (सूक्ष्म तरंग) 1 मिमी–1 मी। reflected sunlight = परावर्तित सूर्य प्रकाश; emitted heat = उत्सर्जित ऊष्मा; RADAR सक्रिय, बादल पार।"
    }
   },
   {
    "title": {
     "en": "The remote sensing process",
     "hi": "सुदूर संवेदन की प्रक्रिया"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 300\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"42\" cy=\"46\" r=\"18\" class=\"F3\"/><text x=\"42\" y=\"82\" class=\"tb\" text-anchor=\"middle\">A. Sun</text><text x=\"42\" y=\"94\" class=\"ts\" text-anchor=\"middle\">(energy source)</text><rect x=\"10\" y=\"108\" width=\"380\" height=\"34\" class=\"f1\"/><text x=\"158\" y=\"129\" class=\"tb\" text-anchor=\"middle\">B. Atmosphere</text><text x=\"268\" y=\"129\" class=\"ts\" text-anchor=\"middle\">absorbs, scatters</text><rect x=\"300\" y=\"30\" width=\"36\" height=\"20\" class=\"F1\"/><rect x=\"278\" y=\"35\" width=\"20\" height=\"10\" class=\"f6\"/><rect x=\"338\" y=\"35\" width=\"20\" height=\"10\" class=\"f6\"/><rect x=\"278\" y=\"35\" width=\"20\" height=\"10\" class=\"ln2\"/><rect x=\"338\" y=\"35\" width=\"20\" height=\"10\" class=\"ln2\"/><text x=\"318\" y=\"22\" class=\"tb\" text-anchor=\"middle\">D. Sensor</text><rect x=\"10\" y=\"196\" width=\"380\" height=\"14\" class=\"f8\"/><polygon points=\"120,196 132,168 144,196\" class=\"F2\"/><polygon points=\"140,196 154,160 168,196\" class=\"F2\"/><text x=\"144\" y=\"224\" class=\"tb\" text-anchor=\"middle\">C. Target</text><line x1=\"58\" y1=\"60\" x2=\"128\" y2=\"172\" class=\"hot\" marker-end=\"url(#arr)\"/><text x=\"76\" y=\"150\" class=\"ts\" text-anchor=\"end\">incident</text><line x1=\"160\" y1=\"170\" x2=\"300\" y2=\"54\" class=\"hot\" marker-end=\"url(#arr)\"/><text x=\"236\" y=\"162\" class=\"ts\" text-anchor=\"middle\">reflected / emitted</text><line x1=\"322\" y1=\"52\" x2=\"336\" y2=\"174\" class=\"cool\" marker-end=\"url(#arr)\"/><rect x=\"292\" y=\"176\" width=\"98\" height=\"20\" rx=\"4\" class=\"F1\"/><text x=\"341\" y=\"190\" class=\"tw\" text-anchor=\"middle\">E. Ground stn</text><rect x=\"258\" y=\"244\" width=\"128\" height=\"36\" rx=\"6\" class=\"f3\"/><text x=\"322\" y=\"259\" class=\"tb\" text-anchor=\"middle\">F. Processing &amp;</text><text x=\"322\" y=\"273\" class=\"ts\" text-anchor=\"middle\">interpretation</text><rect x=\"14\" y=\"244\" width=\"128\" height=\"36\" rx=\"6\" class=\"f2\"/><text x=\"78\" y=\"259\" class=\"tb\" text-anchor=\"middle\">G. Users</text><text x=\"78\" y=\"273\" class=\"ts\" text-anchor=\"middle\">maps, decisions</text><line x1=\"338\" y1=\"196\" x2=\"330\" y2=\"242\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"256\" y1=\"262\" x2=\"144\" y2=\"262\" class=\"ln\" marker-end=\"url(#arr)\"/></svg>",
    "caption": {
     "en": "A–G: energy source, atmosphere, target, sensor, ground receiving station, processing and interpretation, users. In active remote sensing (radar) the sensor itself is the energy source.",
     "hi": "A–G: Sun (ऊर्जा स्रोत), Atmosphere (वायुमंडल — अवशोषण, प्रकीर्णन), Target (लक्ष्य), Sensor (संवेदक), Ground station (भू-अभिग्राही केंद्र), Processing & interpretation (संसाधन व व्याख्या), Users (उपयोगकर्ता)। incident = आपतित, reflected/emitted = परावर्तित/उत्सर्जित। सक्रिय सुदूर संवेदन (रडार) में संवेदक स्वयं ऊर्जा स्रोत है।"
    }
   },
   {
    "title": {
     "en": "Spectral signatures of vegetation, soil and water",
     "hi": "वनस्पति, मिट्टी और जल के स्पेक्ट्रमी हस्ताक्षर"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 270\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"50\" y=\"52\" width=\"15.714285714285708\" height=\"168\" class=\"f1\"/><rect x=\"65.71428571428571\" y=\"52\" width=\"15.714285714285708\" height=\"168\" class=\"f2\"/><rect x=\"81.42857142857142\" y=\"52\" width=\"15.714285714285722\" height=\"168\" class=\"f4\"/><rect x=\"97.14285714285714\" y=\"52\" width=\"94.28571428571428\" height=\"168\" class=\"f6\"/><text x=\"57.857142857142854\" y=\"47\" class=\"ts\" text-anchor=\"middle\">B</text><text x=\"73.57142857142857\" y=\"47\" class=\"ts\" text-anchor=\"middle\">G</text><text x=\"89.28571428571428\" y=\"47\" class=\"ts\" text-anchor=\"middle\">R</text><text x=\"144.28571428571428\" y=\"47\" class=\"ts\" text-anchor=\"middle\">NIR</text><line x1=\"50\" y1=\"220\" x2=\"385\" y2=\"220\" class=\"ln\"/><line x1=\"50\" y1=\"220\" x2=\"50\" y2=\"46\" class=\"ln\"/><line x1=\"65.71428571428571\" y1=\"220\" x2=\"65.71428571428571\" y2=\"225\" class=\"ln\"/><text x=\"65.71428571428571\" y=\"237\" class=\"ts\" text-anchor=\"middle\">0.5</text><line x1=\"144.28571428571428\" y1=\"220\" x2=\"144.28571428571428\" y2=\"225\" class=\"ln\"/><text x=\"144.28571428571428\" y=\"237\" class=\"ts\" text-anchor=\"middle\">1</text><line x1=\"222.85714285714286\" y1=\"220\" x2=\"222.85714285714286\" y2=\"225\" class=\"ln\"/><text x=\"222.85714285714286\" y=\"237\" class=\"ts\" text-anchor=\"middle\">1.5</text><line x1=\"301.42857142857144\" y1=\"220\" x2=\"301.42857142857144\" y2=\"225\" class=\"ln\"/><text x=\"301.42857142857144\" y=\"237\" class=\"ts\" text-anchor=\"middle\">2</text><line x1=\"380\" y1=\"220\" x2=\"380\" y2=\"225\" class=\"ln\"/><text x=\"380\" y=\"237\" class=\"ts\" text-anchor=\"middle\">2.5</text><line x1=\"45\" y1=\"220\" x2=\"50\" y2=\"220\" class=\"ln\"/><text x=\"42\" y=\"224\" class=\"ts\" text-anchor=\"end\">0</text><line x1=\"45\" y1=\"164\" x2=\"50\" y2=\"164\" class=\"ln\"/><text x=\"42\" y=\"168\" class=\"ts\" text-anchor=\"end\">20</text><line x1=\"45\" y1=\"108\" x2=\"50\" y2=\"108\" class=\"ln\"/><text x=\"42\" y=\"112\" class=\"ts\" text-anchor=\"end\">40</text><line x1=\"45\" y1=\"52\" x2=\"50\" y2=\"52\" class=\"ln\"/><text x=\"42\" y=\"56\" class=\"ts\" text-anchor=\"end\">60</text><text x=\"218\" y=\"256\" class=\"ts\" text-anchor=\"middle\">Wavelength (µm)</text><text x=\"10\" y=\"22\" class=\"ts\">Reflectance %</text><path d=\"M 53.1 208.8 L 73.6 186.4 L 92.4 208.8 L 100.3 169.6 L 112.9 91.2 L 160.0 80.0 L 191.4 94.0 L 215.0 150.0 L 246.4 124.8 L 288.9 186.4 L 332.9 158.4 L 380.0 192.0\" class=\"hot\"/><path d=\"M 53.1 194.8 L 81.4 172.4 L 112.9 152.8 L 175.7 136.0 L 215.0 144.4 L 254.3 127.6 L 293.6 141.6 L 332.9 130.4 L 380.0 138.8\" class=\"dash\"/><path d=\"M 53.1 194.8 L 65.7 200.4 L 81.4 208.8 L 97.1 214.4 L 128.6 218.3 L 175.7 220.0 L 380.0 220.0\" class=\"cool\"/><text x=\"152.14285714285714\" y=\"72\" class=\"tb\" text-anchor=\"middle\">Healthy vegetation</text><text x=\"301.42857142857144\" y=\"119.60000000000001\" class=\"tb\" text-anchor=\"middle\">Dry soil</text><text x=\"238.57142857142858\" y=\"212\" class=\"tb\" text-anchor=\"middle\">Clear water</text></svg>",
    "caption": {
     "en": "Generalised curves (schematic values). Vegetation: chlorophyll absorbs blue and red, a small green peak, a sharp rise (\"red edge\") to high NIR, dips near 1.4 and 1.9 µm from leaf water. Water: absorbs NIR. Soil: rises steadily.",
     "hi": "सामान्यीकृत वक्र (योजनात्मक मान)। Healthy vegetation (स्वस्थ वनस्पति): क्लोरोफिल नीला व लाल सोखता है, हरे में छोटा शिखर, फिर NIR में तेज़ वृद्धि (\"red edge\"), 1.4 और 1.9 µm के पास पत्ती के जल से गिरावट। Clear water (साफ़ जल): NIR सोख लेता है। Dry soil (सूखी मिट्टी): लगातार बढ़ता परावर्तन। Reflectance = परावर्तन, Wavelength = तरंगदैर्घ्य।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "RADAR is active, not passive — it sends its own microwave pulses.",
    "hi": "RADAR सक्रिय है, निष्क्रिय नहीं — यह अपने सूक्ष्म-तरंग स्पंद भेजता है।"
   },
   {
    "en": "In a standard FCC vegetation is red, not green; water is dark blue/black.",
    "hi": "मानक FCC में वनस्पति लाल दिखती है, हरी नहीं; जल गहरा नीला/काला।"
   },
   {
    "en": "Thermal IR records emitted energy, not reflected sunlight — so it works at night.",
    "hi": "तापीय अवरक्त उत्सर्जित ऊर्जा दर्ज करता है, परावर्तित सूर्य प्रकाश नहीं — इसलिए रात में भी काम करता है।"
   },
   {
    "en": "Radiometric resolution is about bits/grey levels, not pixel size (that is spatial).",
    "hi": "रेडियोमीट्रिक विभेदन बिट/धूसर स्तरों से संबंधित है, पिक्सेल आकार से नहीं (वह स्थानिक है)।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "NIR = 0.5, Red = 0.1. NDVI?",
     "hi": "NIR = 0.5, Red = 0.1। NDVI?"
    },
    "a": {
     "en": "0.4 ÷ 0.6 ≈ 0.67.",
     "hi": "0.4 ÷ 0.6 ≈ 0.67।"
    }
   },
   {
    "q": {
     "en": "How many grey levels does a 7-bit sensor record?",
     "hi": "7-बिट संवेदक कितने धूसर स्तर दर्ज करता है?"
    },
    "a": {
     "en": "2⁷ = 128.",
     "hi": "2⁷ = 128।"
    }
   },
   {
    "q": {
     "en": "Why is the sky blue?",
     "hi": "आकाश नीला क्यों है?"
    },
    "a": {
     "en": "Rayleigh scattering scatters short (blue) wavelengths most.",
     "hi": "रैले प्रकीर्णन छोटी (नीली) तरंगों को सबसे अधिक बिखेरता है।"
    }
   },
   {
    "q": {
     "en": "Which Indian series gives all-weather radar images?",
     "hi": "कौन-सी भारतीय श्रृंखला हर मौसम में रडार चित्र देती है?"
    },
    "a": {
     "en": "RISAT.",
     "hi": "RISAT।"
    }
   },
   {
    "q": {
     "en": "Why does healthy vegetation reflect strongly in NIR?",
     "hi": "स्वस्थ वनस्पति NIR में अधिक परावर्तन क्यों करती है?"
    },
    "a": {
     "en": "Because of the spongy internal (mesophyll) structure of leaves.",
     "hi": "पत्तियों की स्पंजी आंतरिक (मेसोफिल) संरचना के कारण।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.extra, {
 "g9-t5": {
  "level": 2,
  "minutes": 40,
  "before": {
   "en": "Recall what a map layer is (roads, rivers, soils drawn separately) and the idea of latitude/longitude coordinates.",
   "hi": "याद करें कि मानचित्र परत (layer) क्या है (सड़कें, नदियाँ, मिट्टी अलग-अलग) और अक्षांश/देशांतर निर्देशांक का विचार।"
  },
  "goals": [
   {
    "en": "Define GIS, list its five components and explain spatial vs attribute data.",
    "hi": "GIS की परिभाषा देना, इसके पाँच घटक बताना और स्थानिक व गुण (attribute) आँकड़ों का अंतर समझाना।"
   },
   {
    "en": "Compare raster and vector models and choose one for a task.",
    "hi": "रास्टर और वेक्टर मॉडल की तुलना करना और कार्य के अनुसार चुनना।"
   },
   {
    "en": "Explain buffer, overlay, DEM/TIN and interpolation with an Indian site-selection example.",
    "hi": "भारतीय स्थल-चयन उदाहरण से बफ़र, ओवरले, DEM/TIN और अंतर्वेशन समझाना।"
   },
   {
    "en": "Explain how GNSS finds a position and name the world and Indian systems.",
    "hi": "GNSS स्थिति कैसे ज्ञात करता है, समझाना और विश्व व भारतीय प्रणालियों के नाम बताना।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "A question a map alone cannot answer",
     "hi": "एक प्रश्न जिसका उत्तर अकेला मानचित्र नहीं दे सकता"
    },
    "body": {
     "en": "<p>Suppose the district collector asks: \"Which villages are more than 5 km from any hospital, have more than 40% marginal farmers and lie on flood-prone land?\" A paper map cannot answer this quickly. A <b>Geographic Information System (GIS)</b> can. It is a computer-based system to <b>capture, store, manipulate, analyse and display spatially referenced data</b>. Its five components are <b>hardware, software, data, people and methods</b>. The first true GIS was the <b>Canada Geographic Information System</b> of the 1960s, led by <b>Roger Tomlinson</b>, the \"father of GIS\". Ian McHarg's book <i>Design with Nature</i> (1969) popularised the idea of overlaying map layers.</p>",
     "hi": "<p>मान लीजिए ज़िलाधिकारी पूछते हैं: \"कौन-से गाँव किसी भी अस्पताल से 5 किमी से अधिक दूर हैं, जहाँ 40% से अधिक सीमांत किसान हैं और जो बाढ़-प्रवण भूमि पर हैं?\" काग़ज़ी मानचित्र यह जल्दी नहीं बता सकता। <b>भौगोलिक सूचना तंत्र (GIS)</b> बता सकता है। यह <b>स्थानिक संदर्भ वाले आँकड़ों को एकत्र, संग्रहित, परिवर्तित, विश्लेषित और प्रदर्शित</b> करने वाला कंप्यूटर-आधारित तंत्र है। इसके पाँच घटक हैं — <b>हार्डवेयर, सॉफ़्टवेयर, आँकड़े, लोग और विधियाँ</b>। पहला सच्चा GIS 1960 के दशक का <b>कनाडा भौगोलिक सूचना तंत्र</b> था, जिसके नेता <b>रोजर टॉमलिंसन</b> \"GIS के जनक\" कहलाते हैं। इयान मैकहार्ग की पुस्तक <i>Design with Nature</i> (1969) ने परतों के अध्यारोपण (overlay) का विचार लोकप्रिय किया।</p>"
    }
   },
   {
    "title": {
     "en": "Where + what: spatial and attribute data",
     "hi": "कहाँ + क्या: स्थानिक और गुण आँकड़े"
    },
    "body": {
     "en": "<p>Every GIS feature has two parts. <b>Spatial data</b> tell <b>where</b> it is — coordinates of a well, the line of a road, the boundary of a village. <b>Attribute data</b> tell <b>what</b> it is — the well's depth, the road's type, the village's population — stored in an attribute table linked to each feature. Before a scanned toposheet or satellite image can be used, it must be <b>georeferenced</b>: assigned real-world coordinates using known control points. Features are then <b>digitised</b> (traced) into layers. Everything else in GIS — queries, buffers, overlays — works because each record knows both its \"where\" and its \"what\".</p>",
     "hi": "<p>GIS की हर वस्तु के दो भाग होते हैं। <b>स्थानिक आँकड़े (spatial data)</b> बताते हैं कि वह <b>कहाँ</b> है — कुएँ के निर्देशांक, सड़क की रेखा, गाँव की सीमा। <b>गुण आँकड़े (attribute data)</b> बताते हैं कि वह <b>क्या</b> है — कुएँ की गहराई, सड़क का प्रकार, गाँव की जनसंख्या — जो हर वस्तु से जुड़ी गुण-सारणी में रहते हैं। स्कैन की गई टोपोशीट या उपग्रह चित्र को उपयोग से पहले <b>भू-संदर्भित (georeference)</b> करना पड़ता है: ज्ञात नियंत्रण बिंदुओं की सहायता से वास्तविक निर्देशांक देना। फिर वस्तुओं को परतों में <b>अंकीकृत (digitise)</b> किया जाता है। GIS का बाकी सब — प्रश्न, बफ़र, ओवरले — इसीलिए काम करता है कि हर अभिलेख अपना \"कहाँ\" और \"क्या\" दोनों जानता है।</p>"
    }
   },
   {
    "title": {
     "en": "Raster and vector — two ways to store the world",
     "hi": "रास्टर और वेक्टर — दुनिया को संग्रहित करने के दो तरीके"
    },
    "body": {
     "en": "<p>Look at Diagram 1. The <b>vector</b> model stores features as <b>points</b> (well), <b>lines</b> (river, road) and <b>polygons</b> (lake, village) with exact coordinates, and it records <b>topology</b> — which lines connect, which polygons are neighbours. It is precise and compact, ideal for boundaries and networks. The <b>raster</b> model divides space into a grid of <b>cells</b>, each holding one value; cell size is the resolution. It suits <b>continuous</b> data like elevation, rainfall and satellite images, and overlay is simple cell-by-cell arithmetic. <b>Worked numbers:</b> a 10 km × 10 km area at 100 m cells needs 100 × 100 = <b>10,000</b> cells; at 10 m cells, 1,000 × 1,000 = <b>10,00,000</b> cells. Ten times finer resolution means a hundred times more cells.</p>",
     "hi": "<p>चित्र 1 देखिए। <b>वेक्टर</b> मॉडल वस्तुओं को सटीक निर्देशांकों के साथ <b>बिंदु</b> (कुआँ), <b>रेखा</b> (नदी, सड़क) और <b>बहुभुज</b> (झील, गाँव) के रूप में रखता है और <b>टोपोलॉजी</b> — कौन-सी रेखाएँ जुड़ी हैं, कौन-से बहुभुज पड़ोसी हैं — भी दर्ज करता है। यह सटीक और संक्षिप्त है, सीमाओं और जाल-तंत्रों के लिए आदर्श। <b>रास्टर</b> मॉडल स्थान को <b>कोशिकाओं (cells)</b> के ग्रिड में बाँटता है, हर कोशिका में एक मान; कोशिका का आकार ही विभेदन है। यह ऊँचाई, वर्षा और उपग्रह चित्र जैसे <b>सतत</b> आँकड़ों के लिए उपयुक्त है, और ओवरले सरल कोशिका-दर-कोशिका गणित है। <b>संख्याएँ:</b> 10 किमी × 10 किमी क्षेत्र 100 मी कोशिकाओं में = 100 × 100 = <b>10,000</b> कोशिकाएँ; 10 मी कोशिकाओं में 1,000 × 1,000 = <b>10,00,000</b>। दस गुना बारीक विभेदन = सौ गुना अधिक कोशिकाएँ।</p>"
    }
   },
   {
    "title": {
     "en": "Buffer and overlay — a site-selection example",
     "hi": "बफ़र और ओवरले — स्थल-चयन का उदाहरण"
    },
    "body": {
     "en": "<p>A <b>buffer</b> is a zone at a fixed distance around a feature — 500 m along a river, 1 km around a school (Diagram 2, right). <b>Overlay</b> combines layers of the same area: union, intersect, identity. <b>Worked example</b> — choosing a solid-waste site near Lucknow: (1) buffer rivers and settlements by 1 km and exclude those zones; (2) select wasteland from the land-use layer; (3) select slope less than 5° from the slope layer; (4) select suitable soil from the soil layer; (5) <b>intersect</b> all of them. The polygons that survive every condition are candidate sites. This is exactly McHarg's transparent-sheet idea, done by computer.</p>",
     "hi": "<p><b>बफ़र (buffer)</b> किसी वस्तु के चारों ओर निश्चित दूरी का क्षेत्र है — नदी के साथ 500 मी, विद्यालय के चारों ओर 1 किमी (चित्र 2, दाएँ)। <b>ओवरले (overlay)</b> एक ही क्षेत्र की परतों को मिलाता है: संघ (union), प्रतिच्छेद (intersect), पहचान (identity)। <b>उदाहरण</b> — लखनऊ के पास ठोस अपशिष्ट स्थल चुनना: (1) नदियों और बस्तियों के चारों ओर 1 किमी बफ़र बनाकर उन्हें बाहर करें; (2) भूमि उपयोग परत से बंजर भूमि चुनें; (3) ढाल परत से 5° से कम ढाल चुनें; (4) मिट्टी परत से उपयुक्त मिट्टी चुनें; (5) सबका <b>प्रतिच्छेद</b> करें। जो बहुभुज हर शर्त पूरी करें, वही संभावित स्थल हैं। यह मैकहार्ग का पारदर्शी-पन्नों वाला विचार ही है, कंप्यूटर से।</p>"
    }
   },
   {
    "title": {
     "en": "Terrain models and interpolation",
     "hi": "भू-भाग मॉडल और अंतर्वेशन"
    },
    "body": {
     "en": "<p>Height can be stored in two ways. A <b>DEM</b> (Digital Elevation Model) is a <b>raster</b> grid of heights — SRTM, or CartoDEM from Cartosat-1 stereo pairs. A <b>TIN</b> (Triangulated Irregular Network) is a <b>vector</b> model of non-overlapping triangles, usually built by <b>Delaunay triangulation</b>; triangles are dense where terrain is complex and sparse on flat land. From either we derive slope, aspect, hillshade, watersheds and viewsheds. When we know values only at some stations (rain gauges), <b>interpolation</b> — IDW, kriging, spline — estimates values in between. It rests on <b>Tobler's First Law</b> (1970): \"everything is related to everything else, but near things are more related than distant things.\"</p>",
     "hi": "<p>ऊँचाई दो तरह से रखी जाती है। <b>DEM</b> (डिजिटल उन्नयन मॉडल) ऊँचाइयों का <b>रास्टर</b> ग्रिड है — SRTM, या Cartosat-1 के त्रिविम युग्मों से CartoDEM। <b>TIN</b> (त्रिभुजित अनियमित जाल) न-अतिव्यापी त्रिभुजों का <b>वेक्टर</b> मॉडल है, प्रायः <b>डेलोने त्रिभुजन</b> से बना; जटिल भू-भाग में त्रिभुज घने और समतल भूमि पर विरल होते हैं। दोनों से ढाल, ढाल-दिशा (aspect), पर्वतीय छाया, जलसंभर और दृश्य-क्षेत्र (viewshed) निकलते हैं। जब मान केवल कुछ स्टेशनों (वर्षामापी) पर ज्ञात हों, तो <b>अंतर्वेशन (interpolation)</b> — IDW, क्रिगिंग, स्प्लाइन — बीच के मान अनुमानित करता है। इसका आधार <b>टॉबलर का प्रथम नियम</b> (1970) है: \"हर चीज़ हर चीज़ से संबंधित है, पर निकट की चीज़ें दूर की चीज़ों से अधिक संबंधित हैं।\"</p>"
    }
   },
   {
    "title": {
     "en": "GNSS: how a phone knows where you are",
     "hi": "GNSS: फ़ोन कैसे जानता है कि आप कहाँ हैं"
    },
    "body": {
     "en": "<p>A satellite navigation receiver measures how long a signal takes to arrive from each satellite; time × speed of light = distance. Knowing its distance from one satellite puts you somewhere on a sphere; two spheres cut in a circle; three narrow it to a point (Diagram 3 shows the flat version). This is <b>trilateration</b>. But the cheap clock in your phone is not accurate, so a <b>fourth satellite</b> is needed to solve for the clock error. Hence the rule: <b>minimum 4 satellites for a 3-D fix</b> (latitude, longitude, height + time). The American <b>GPS</b> baseline is 24 satellites in 6 orbital planes at about 20,200 km.</p>",
     "hi": "<p>उपग्रह नौवहन अभिग्राही मापता है कि हर उपग्रह से संकेत आने में कितना समय लगा; समय × प्रकाश की गति = दूरी। एक उपग्रह से दूरी जानने पर आप एक गोले पर कहीं हैं; दो गोले एक वृत्त में कटते हैं; तीन उसे एक बिंदु तक सीमित कर देते हैं (चित्र 3 में समतल रूप)। यह <b>त्रिपार्श्वन (trilateration)</b> है। पर फ़ोन की सस्ती घड़ी सटीक नहीं होती, इसलिए घड़ी की त्रुटि हल करने को <b>चौथा उपग्रह</b> चाहिए। नियम: <b>3-D स्थिति के लिए कम से कम 4 उपग्रह</b> (अक्षांश, देशांतर, ऊँचाई + समय)। अमेरिकी <b>GPS</b> का आधार 24 उपग्रह, 6 कक्षीय तल, लगभग 20,200 किमी ऊँचाई पर।</p>"
    }
   },
   {
    "title": {
     "en": "The world’s systems and India’s own",
     "hi": "विश्व की प्रणालियाँ और भारत की अपनी"
    },
    "body": {
     "en": "<p>Global systems: <b>GPS</b> (USA), <b>GLONASS</b> (Russia), <b>Galileo</b> (European Union), <b>BeiDou</b> (China). India's regional system is <b>NavIC</b> (IRNSS) with 7 satellites, covering India and about 1,500 km around it. <b>GAGAN</b> is India's satellite-based augmentation system (SBAS), built by ISRO and the Airports Authority of India, which improves GPS accuracy for aircraft landing. <b>Exam summary:</b> GIS = hardware, software, data, people, methods; vector = precise, topology; raster = cells, continuous data; TIN = vector, Delaunay; Tobler 1970; 4 satellites for 3-D fix; NavIC = 7 satellites.</p>",
     "hi": "<p>वैश्विक प्रणालियाँ: <b>GPS</b> (अमेरिका), <b>GLONASS</b> (रूस), <b>Galileo</b> (यूरोपीय संघ), <b>BeiDou</b> (चीन)। भारत की क्षेत्रीय प्रणाली <b>NavIC</b> (IRNSS) है — 7 उपग्रह, जो भारत और उसके लगभग 1,500 किमी आसपास को आच्छादित करती है। <b>GAGAN</b> भारत की उपग्रह-आधारित संवर्धन प्रणाली (SBAS) है, जिसे इसरो और भारतीय विमानपत्तन प्राधिकरण ने बनाया; यह विमान उतरने के लिए GPS की सटीकता बढ़ाती है। <b>परीक्षा सार:</b> GIS = हार्डवेयर, सॉफ़्टवेयर, आँकड़े, लोग, विधियाँ; वेक्टर = सटीक, टोपोलॉजी; रास्टर = कोशिकाएँ, सतत आँकड़े; TIN = वेक्टर, डेलोने; टॉबलर 1970; 3-D स्थिति हेतु 4 उपग्रह; NavIC = 7 उपग्रह।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Raster vs vector representation",
     "hi": "रास्टर बनाम वेक्टर निरूपण"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 270\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"100\" y=\"30\" class=\"tb\" text-anchor=\"middle\">Raster: grid of cells</text><text x=\"300\" y=\"30\" class=\"tb\" text-anchor=\"middle\">Vector: points, lines, polygons</text><rect x=\"20\" y=\"50\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"20\" y=\"70\" width=\"20\" height=\"20\" class=\"F1\"/><rect x=\"20\" y=\"90\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"20\" y=\"110\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"20\" y=\"130\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"20\" y=\"150\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"20\" y=\"170\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"20\" y=\"190\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"40\" y=\"50\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"40\" y=\"70\" width=\"20\" height=\"20\" class=\"F1\"/><rect x=\"40\" y=\"90\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"40\" y=\"110\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"40\" y=\"130\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"40\" y=\"150\" width=\"20\" height=\"20\" class=\"f7\"/><rect x=\"40\" y=\"170\" width=\"20\" height=\"20\" class=\"f7\"/><rect x=\"40\" y=\"190\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"60\" y=\"50\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"60\" y=\"70\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"60\" y=\"90\" width=\"20\" height=\"20\" class=\"F1\"/><rect x=\"60\" y=\"110\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"60\" y=\"130\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"60\" y=\"150\" width=\"20\" height=\"20\" class=\"f7\"/><rect x=\"60\" y=\"170\" width=\"20\" height=\"20\" class=\"f7\"/><rect x=\"60\" y=\"190\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"80\" y=\"50\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"80\" y=\"70\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"80\" y=\"90\" width=\"20\" height=\"20\" class=\"F1\"/><rect x=\"80\" y=\"110\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"80\" y=\"130\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"80\" y=\"150\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"80\" y=\"170\" width=\"20\" height=\"20\" class=\"f7\"/><rect x=\"80\" y=\"190\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"100\" y=\"50\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"100\" y=\"70\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"100\" y=\"90\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"100\" y=\"110\" width=\"20\" height=\"20\" class=\"F1\"/><rect x=\"100\" y=\"130\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"100\" y=\"150\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"100\" y=\"170\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"100\" y=\"190\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"120\" y=\"50\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"120\" y=\"70\" width=\"20\" height=\"20\" class=\"F4\"/><rect x=\"120\" y=\"90\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"120\" y=\"110\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"120\" y=\"130\" width=\"20\" height=\"20\" class=\"F1\"/><rect x=\"120\" y=\"150\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"120\" y=\"170\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"120\" y=\"190\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"140\" y=\"50\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"140\" y=\"70\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"140\" y=\"90\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"140\" y=\"110\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"140\" y=\"130\" width=\"20\" height=\"20\" class=\"F1\"/><rect x=\"140\" y=\"150\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"140\" y=\"170\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"140\" y=\"190\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"160\" y=\"50\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"160\" y=\"70\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"160\" y=\"90\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"160\" y=\"110\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"160\" y=\"130\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"160\" y=\"150\" width=\"20\" height=\"20\" class=\"F1\"/><rect x=\"160\" y=\"170\" width=\"20\" height=\"20\" class=\"f2\"/><rect x=\"160\" y=\"190\" width=\"20\" height=\"20\" class=\"f2\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"210\" class=\"ln2\"/><line x1=\"20\" y1=\"50\" x2=\"180\" y2=\"50\" class=\"ln2\"/><line x1=\"40\" y1=\"50\" x2=\"40\" y2=\"210\" class=\"ln2\"/><line x1=\"20\" y1=\"70\" x2=\"180\" y2=\"70\" class=\"ln2\"/><line x1=\"60\" y1=\"50\" x2=\"60\" y2=\"210\" class=\"ln2\"/><line x1=\"20\" y1=\"90\" x2=\"180\" y2=\"90\" class=\"ln2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"210\" class=\"ln2\"/><line x1=\"20\" y1=\"110\" x2=\"180\" y2=\"110\" class=\"ln2\"/><line x1=\"100\" y1=\"50\" x2=\"100\" y2=\"210\" class=\"ln2\"/><line x1=\"20\" y1=\"130\" x2=\"180\" y2=\"130\" class=\"ln2\"/><line x1=\"120\" y1=\"50\" x2=\"120\" y2=\"210\" class=\"ln2\"/><line x1=\"20\" y1=\"150\" x2=\"180\" y2=\"150\" class=\"ln2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"210\" class=\"ln2\"/><line x1=\"20\" y1=\"170\" x2=\"180\" y2=\"170\" class=\"ln2\"/><line x1=\"160\" y1=\"50\" x2=\"160\" y2=\"210\" class=\"ln2\"/><line x1=\"20\" y1=\"190\" x2=\"180\" y2=\"190\" class=\"ln2\"/><line x1=\"180\" y1=\"50\" x2=\"180\" y2=\"210\" class=\"ln2\"/><line x1=\"20\" y1=\"210\" x2=\"180\" y2=\"210\" class=\"ln2\"/><rect x=\"20\" y=\"50\" width=\"160\" height=\"160\" class=\"ln\"/><rect x=\"220\" y=\"50\" width=\"160\" height=\"160\" class=\"f2\"/><rect x=\"220\" y=\"50\" width=\"160\" height=\"160\" class=\"ln\"/><path d=\"M 220 80 L 250 82 L 270 100 L 300 112 L 320 132 L 345 140 L 380 158\" class=\"cool\"/><path d=\"M 240 158 C 250 150 280 152 292 165 C 300 180 270 192 252 186 C 238 182 232 166 240 158 Z\" class=\"f7\"/><path d=\"M 240 158 C 250 150 280 152 292 165 C 300 180 270 192 252 186 C 238 182 232 166 240 158 Z\" class=\"ln\"/><circle cx=\"330\" cy=\"78\" r=\"5\" class=\"F4\"/><text x=\"338\" y=\"72\" class=\"ts\">point</text><text x=\"350\" y=\"132\" class=\"ts\">line</text><text x=\"266\" y=\"202\" class=\"ts\" text-anchor=\"middle\">polygon</text><text x=\"100\" y=\"230\" class=\"ts\" text-anchor=\"middle\">continuous data, simple overlay,</text><text x=\"100\" y=\"244\" class=\"ts\" text-anchor=\"middle\">blocky edges, large files</text><text x=\"300\" y=\"230\" class=\"ts\" text-anchor=\"middle\">exact shape, topology,</text><text x=\"300\" y=\"244\" class=\"ts\" text-anchor=\"middle\">compact, complex overlay</text><text x=\"200\" y=\"262\" class=\"ts\" text-anchor=\"middle\">same river, lake and well in both models</text></svg>",
    "caption": {
     "en": "The same river (blue), lake and well (red) stored as cells (left) and as a line, polygon and point with exact coordinates (right).",
     "hi": "एक ही नदी (नीली), झील और कुआँ (लाल) — बाएँ Raster में कोशिकाओं के रूप में; दाएँ Vector में सटीक निर्देशांकों वाली line (रेखा), polygon (बहुभुज) और point (बिंदु) के रूप में। रास्टर: सतत आँकड़े, सरल ओवरले, किनारे सीढ़ीदार; वेक्टर: सटीक आकृति, टोपोलॉजी, संक्षिप्त।"
    }
   },
   {
    "title": {
     "en": "Overlay of layers and buffers",
     "hi": "परतों का ओवरले और बफ़र"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 280\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"110\" y=\"22\" class=\"tb\" text-anchor=\"middle\">Overlay (intersect)</text><polygon points=\"40,60 170,60 200,90 70,90\" class=\"f2\"/><polygon points=\"40,60 170,60 200,90 70,90\" class=\"ln\"/><text x=\"120\" y=\"79\" class=\"ts\" text-anchor=\"middle\">Land use</text><polygon points=\"40,105 170,105 200,135 70,135\" class=\"f3\"/><polygon points=\"40,105 170,105 200,135 70,135\" class=\"ln\"/><text x=\"120\" y=\"124\" class=\"ts\" text-anchor=\"middle\">Slope</text><polygon points=\"40,150 170,150 200,180 70,180\" class=\"f8\"/><polygon points=\"40,150 170,150 200,180 70,180\" class=\"ln\"/><text x=\"120\" y=\"169\" class=\"ts\" text-anchor=\"middle\">Soil</text><line x1=\"120\" y1=\"186\" x2=\"120\" y2=\"210\" class=\"ln\" marker-end=\"url(#arr)\"/><polygon points=\"40,215 170,215 200,245 70,245\" class=\"f6\"/><polygon points=\"100,222 140,222 150,238 110,238\" class=\"F2\"/><polygon points=\"40,215 170,215 200,245 70,245\" class=\"ln\"/><text x=\"120\" y=\"266\" class=\"ts\" text-anchor=\"middle\">suitable = meets all layers</text><line x1=\"222\" y1=\"30\" x2=\"222\" y2=\"270\" class=\"ln2\"/><text x=\"310\" y=\"22\" class=\"tb\" text-anchor=\"middle\">Buffers</text><path d=\"M 240 120 C 270 100 320 140 380 110\" class=\"ln2\"/><path d=\"M 240 96 C 270 76 320 116 380 86\" class=\"dash\"/><path d=\"M 240 144 C 270 124 320 164 380 134\" class=\"dash\"/><path d=\"M 240 120 C 270 100 320 140 380 110\" class=\"cool\"/><text x=\"310\" y=\"70\" class=\"ts\" text-anchor=\"middle\">500 m river buffer</text><circle cx=\"300\" cy=\"215\" r=\"34\" class=\"f4\"/><circle cx=\"300\" cy=\"215\" r=\"34\" class=\"dash\"/><circle cx=\"300\" cy=\"215\" r=\"4\" class=\"F4\"/><line x1=\"300\" y1=\"215\" x2=\"334\" y2=\"215\" class=\"ln\"/><text x=\"318\" y=\"209\" class=\"ts\" text-anchor=\"middle\">1 km</text><text x=\"300\" y=\"266\" class=\"ts\" text-anchor=\"middle\">point buffer around a school</text></svg>",
    "caption": {
     "en": "Left: three co-registered layers are intersected; only the green patch satisfies every condition. Right: a corridor buffer along a river and a circular buffer around a point.",
     "hi": "बाएँ: एक ही क्षेत्र की तीन परतें — Land use (भूमि उपयोग), Slope (ढाल), Soil (मिट्टी) — का प्रतिच्छेद (intersect); केवल हरा भाग हर शर्त पूरी करता है। दाएँ: नदी के साथ 500 मी की गलियारा बफ़र और विद्यालय (बिंदु) के चारों ओर 1 किमी का वृत्ताकार बफ़र।"
    }
   },
   {
    "title": {
     "en": "GNSS trilateration (flat sketch)",
     "hi": "GNSS त्रिपार्श्वन (समतल रेखाचित्र)"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 410\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"20\" class=\"tt\" text-anchor=\"middle\">Three ranges meet at the receiver</text><circle cx=\"120\" cy=\"135\" r=\"97.1\" class=\"dash\"/><circle cx=\"285\" cy=\"130\" r=\"104.0\" class=\"dash\"/><circle cx=\"215\" cy=\"278\" r=\"89.3\" class=\"dash\"/><rect x=\"112\" y=\"130\" width=\"16\" height=\"10\" class=\"F1\"/><text x=\"120\" y=\"125\" class=\"tb\" text-anchor=\"middle\">S1</text><rect x=\"277\" y=\"125\" width=\"16\" height=\"10\" class=\"F1\"/><text x=\"285\" y=\"120\" class=\"tb\" text-anchor=\"middle\">S2</text><rect x=\"207\" y=\"273\" width=\"16\" height=\"10\" class=\"F1\"/><text x=\"215\" y=\"268\" class=\"tb\" text-anchor=\"middle\">S3</text><line x1=\"120\" y1=\"135\" x2=\"200\" y2=\"190\" class=\"ln2\"/><line x1=\"285\" y1=\"130\" x2=\"200\" y2=\"190\" class=\"ln2\"/><line x1=\"215\" y1=\"278\" x2=\"200\" y2=\"190\" class=\"ln2\"/><circle cx=\"200\" cy=\"190\" r=\"6\" class=\"F4\"/><text x=\"210\" y=\"194\" class=\"tb\">receiver</text><text x=\"200\" y=\"390\" class=\"ts\" text-anchor=\"middle\">+ a 4th satellite corrects the receiver clock</text><text x=\"200\" y=\"404\" class=\"ts\" text-anchor=\"middle\">→ 3-D position (lat, long, height) + time</text></svg>",
    "caption": {
     "en": "Each satellite gives a distance (signal travel time × speed of light). In 3-D each distance is a sphere; three spheres fix the point and a fourth removes the receiver’s clock error.",
     "hi": "हर उपग्रह (S1, S2, S3) एक दूरी देता है (संकेत यात्रा समय × प्रकाश गति)। receiver = अभिग्राही। त्रिविम में हर दूरी एक गोला है; तीन गोले बिंदु तय करते हैं और चौथा उपग्रह अभिग्राही की घड़ी की त्रुटि हटाता है — इसलिए 3-D स्थिति के लिए न्यूनतम 4 उपग्रह।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "A TIN is a vector model (triangles), not a raster; a DEM grid is raster.",
    "hi": "TIN वेक्टर मॉडल (त्रिभुज) है, रास्टर नहीं; DEM ग्रिड रास्टर है।"
   },
   {
    "en": "Three satellites are not enough for a practical 3-D GPS fix; four are needed because of clock error.",
    "hi": "व्यावहारिक 3-D GPS स्थिति के लिए तीन उपग्रह पर्याप्त नहीं; घड़ी त्रुटि के कारण चार चाहिए।"
   },
   {
    "en": "Raster overlay is simpler than vector overlay — not the other way round.",
    "hi": "रास्टर ओवरले वेक्टर ओवरले से सरल है — उल्टा नहीं।"
   },
   {
    "en": "GAGAN is an augmentation system, not a separate constellation; NavIC is the constellation.",
    "hi": "GAGAN संवर्धन प्रणाली है, अलग उपग्रह समूह नहीं; उपग्रह समूह NavIC है।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Name the five components of GIS.",
     "hi": "GIS के पाँच घटक बताइए।"
    },
    "a": {
     "en": "Hardware, software, data, people, methods.",
     "hi": "हार्डवेयर, सॉफ़्टवेयर, आँकड़े, लोग, विधियाँ।"
    }
   },
   {
    "q": {
     "en": "Which model suits a rainfall surface: raster or vector?",
     "hi": "वर्षा सतह के लिए कौन-सा मॉडल: रास्टर या वेक्टर?"
    },
    "a": {
     "en": "Raster (continuous data).",
     "hi": "रास्टर (सतत आँकड़े)।"
    }
   },
   {
    "q": {
     "en": "A 5 km × 5 km area at 50 m cells has how many cells?",
     "hi": "5 किमी × 5 किमी क्षेत्र में 50 मी कोशिकाएँ कितनी होंगी?"
    },
    "a": {
     "en": "100 × 100 = 10,000.",
     "hi": "100 × 100 = 10,000।"
    }
   },
   {
    "q": {
     "en": "Which law underlies interpolation?",
     "hi": "अंतर्वेशन किस नियम पर आधारित है?"
    },
    "a": {
     "en": "Tobler’s First Law of Geography (1970).",
     "hi": "टॉबलर का भूगोल का प्रथम नियम (1970)।"
    }
   },
   {
    "q": {
     "en": "How many satellites does NavIC use?",
     "hi": "NavIC में कितने उपग्रह हैं?"
    },
    "a": {
     "en": "Seven.",
     "hi": "सात।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.extra, {
 "g9-t6": {
  "level": 3,
  "minutes": 50,
  "before": {
   "en": "Revise drainage patterns and the idea of a drainage basin (watershed) bounded by a water divide; keep a calculator ready.",
   "hi": "अपवाह प्रतिरूप और जल-विभाजक से घिरी अपवाह द्रोणी (जलसंभर) का विचार दोहराएँ; कैलकुलेटर पास रखें।"
  },
  "goals": [
   {
    "en": "Order a stream network by Strahler’s method and contrast it with Shreve’s magnitude.",
    "hi": "स्ट्रालर विधि से धारा जाल का क्रम निर्धारण करना और श्रीव के परिमाण (magnitude) से तुलना करना।"
   },
   {
    "en": "State Horton’s laws and compute bifurcation ratio, drainage density and stream frequency.",
    "hi": "हॉर्टन के नियम बताना तथा द्विशाखन अनुपात, अपवाह घनत्व और धारा आवृत्ति की गणना करना।"
   },
   {
    "en": "Compute and interpret form factor, circularity ratio, elongation ratio and relief ratio.",
    "hi": "आकृति गुणांक, वृत्ताकारता अनुपात, दीर्घीकरण अनुपात और उच्चावच अनुपात निकालना और समझाना।"
   },
   {
    "en": "Read a hypsometric curve and classify a basin’s stage from its integral.",
    "hi": "हिप्सोमीट्रिक वक्र पढ़ना और समाकल (integral) से द्रोणी की अवस्था बताना।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Why measure a river basin?",
     "hi": "नदी द्रोणी को मापें क्यों?"
    },
    "body": {
     "en": "<p>Two basins of the same area can behave very differently in a cloudburst: one floods in two hours, the other in ten. The difference lies in its <b>shape, network and relief</b>. <b>Morphometry</b> is the quantitative measurement of these properties, pioneered by <b>R.E. Horton (1945)</b> and developed by <b>A.N. Strahler</b>, Schumm and Miller. We study three groups of aspects: <b>linear</b> (stream order, number, length, bifurcation ratio), <b>areal</b> (drainage density, stream frequency, shape indices) and <b>relief</b> (relative relief, relief ratio, ruggedness, hypsometry). The data come from toposheets or a DEM in GIS. In this lesson we will work one imaginary basin all the way through.</p>",
     "hi": "<p>समान क्षेत्रफल की दो द्रोणियाँ बादल फटने पर बहुत अलग व्यवहार कर सकती हैं: एक में दो घंटे में बाढ़, दूसरी में दस घंटे में। अंतर उनकी <b>आकृति, जाल और उच्चावच</b> में है। <b>आकारमिति (morphometry)</b> इन गुणों का मात्रात्मक मापन है, जिसकी शुरुआत <b>आर.ई. हॉर्टन (1945)</b> ने की और <b>ए.एन. स्ट्रालर</b>, शूम (Schumm) और मिलर ने विकसित किया। हम तीन समूह पढ़ते हैं: <b>रैखिक</b> (धारा क्रम, संख्या, लंबाई, द्विशाखन अनुपात), <b>क्षेत्रीय</b> (अपवाह घनत्व, धारा आवृत्ति, आकृति सूचकांक) और <b>उच्चावच</b> (सापेक्ष उच्चावच, उच्चावच अनुपात, ऊबड़-खाबड़पन, हिप्सोमीट्री)। आँकड़े टोपोशीट या GIS में DEM से आते हैं। इस पाठ में हम एक काल्पनिक द्रोणी को शुरू से अंत तक हल करेंगे।</p>"
    }
   },
   {
    "title": {
     "en": "Stream ordering: Strahler and Shreve",
     "hi": "धारा क्रम: स्ट्रालर और श्रीव"
    },
    "body": {
     "en": "<p>Look at Diagram 1. In <b>Strahler’s method</b>, fingertip streams with no tributaries are <b>first order</b>. Two first-order streams join to make a second-order stream; two second-order streams make a third-order stream. The key rule: when a <b>lower-order stream joins a higher-order one, the order does not increase</b> — a 1 joining a 2 leaves it a 2; a 2 joining a 3 leaves it a 3. The highest order at the outlet is the order of the basin. <b>Shreve’s magnitude</b> instead <b>adds</b>: 1 + 1 = 2, 2 + 1 = 3, so the outlet’s magnitude equals the total number of first-order links. In Diagram 1 the basin is third order by Strahler, with 7 first-order streams, so its Shreve magnitude at the outlet is 7.</p>",
     "hi": "<p>चित्र 1 देखिए। <b>स्ट्रालर विधि</b> में बिना सहायक धाराओं वाली अंगुली-जैसी धाराएँ <b>प्रथम क्रम</b> की हैं। दो प्रथम-क्रम धाराएँ मिलकर द्वितीय क्रम बनाती हैं; दो द्वितीय-क्रम मिलकर तृतीय क्रम। मुख्य नियम: जब <b>निम्न क्रम की धारा उच्च क्रम की धारा से मिलती है, तो क्रम नहीं बढ़ता</b> — 1 का 2 से मिलना उसे 2 ही रखता है; 2 का 3 से मिलना 3 ही रखता है। निकास पर सबसे ऊँचा क्रम ही द्रोणी का क्रम है। <b>श्रीव (Shreve) परिमाण</b> इसके विपरीत <b>जोड़ता</b> है: 1 + 1 = 2, 2 + 1 = 3, इसलिए निकास का परिमाण प्रथम-क्रम कड़ियों की कुल संख्या के बराबर होता है। चित्र 1 में द्रोणी स्ट्रालर के अनुसार तृतीय क्रम की है, 7 प्रथम-क्रम धाराओं के साथ, अतः निकास पर श्रीव परिमाण 7 है।</p>"
    }
   },
   {
    "title": {
     "en": "Horton’s laws and the bifurcation ratio — worked",
     "hi": "हॉर्टन के नियम और द्विशाखन अनुपात — हल सहित"
    },
    "body": {
     "en": "<p>Horton noticed that stream numbers fall off in a <b>geometric series</b> as order rises (<b>law of stream numbers</b>), while mean stream length rises geometrically (<b>law of stream lengths</b>). Plot log N against order and you get nearly a straight line (Diagram 2). The ratio between successive orders is the <b>bifurcation ratio Rb = Nu ÷ Nu+1</b>.</p><p><b>Our basin:</b> N1 = 40, N2 = 10, N3 = 2, N4 = 1 (a fourth-order basin).<br>Rb(1/2) = 40 ÷ 10 = 4<br>Rb(2/3) = 10 ÷ 2 = 5<br>Rb(3/4) = 2 ÷ 1 = 2<br>Mean Rb = (4 + 5 + 2) ÷ 3 = 11 ÷ 3 ≈ <b>3.67</b>.</p><p>Values of about 3–5 are normal where geology does not dominate; much higher values point to strong structural control and elongated basins.</p>",
     "hi": "<p>हॉर्टन ने देखा कि क्रम बढ़ने पर धाराओं की संख्या <b>गुणोत्तर श्रेणी</b> में घटती है (<b>धारा संख्या का नियम</b>), जबकि औसत धारा लंबाई गुणोत्तर रूप से बढ़ती है (<b>धारा लंबाई का नियम</b>)। क्रम के सामने log N आलेखित करें तो लगभग सीधी रेखा मिलती है (चित्र 2)। क्रमागत क्रमों का अनुपात <b>द्विशाखन अनुपात Rb = Nu ÷ Nu+1</b> है।</p><p><b>हमारी द्रोणी:</b> N1 = 40, N2 = 10, N3 = 2, N4 = 1 (चतुर्थ क्रम द्रोणी)।<br>Rb(1/2) = 40 ÷ 10 = 4<br>Rb(2/3) = 10 ÷ 2 = 5<br>Rb(3/4) = 2 ÷ 1 = 2<br>औसत Rb = (4 + 5 + 2) ÷ 3 = 11 ÷ 3 ≈ <b>3.67</b>।</p><p>जहाँ भू-संरचना हावी न हो वहाँ लगभग 3–5 सामान्य है; बहुत अधिक मान प्रबल संरचनात्मक नियंत्रण और लंबी द्रोणी दर्शाते हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Areal aspects: drainage density and stream frequency",
     "hi": "क्षेत्रीय पक्ष: अपवाह घनत्व और धारा आवृत्ति"
    },
    "body": {
     "en": "<p>Now give the basin an area <b>A = 60 km²</b> and a total length of all streams <b>ΣL = 120 km</b>.</p><p><b>Drainage density Dd = ΣL ÷ A</b> = 120 ÷ 60 = <b>2.0 km/km²</b>.<br><b>Stream frequency Fs = ΣN ÷ A</b> = (40 + 10 + 2 + 1) ÷ 60 = 53 ÷ 60 ≈ <b>0.88 streams/km²</b>.</p><p>What controls Dd? Where water cannot sink in, it runs off and cuts more channels. So Dd is <b>high</b> on impermeable or soft rocks (shale, clay), with sparse vegetation, intense rain and steep slopes — the badlands of the Chambal are an extreme case. Dd is <b>low</b> on permeable rocks (sandstone, limestone) and under dense forest. High Dd means water reaches the channel quickly, so flood peaks are sharper.</p>",
     "hi": "<p>अब द्रोणी का क्षेत्रफल <b>A = 60 किमी²</b> और सभी धाराओं की कुल लंबाई <b>ΣL = 120 किमी</b> मानें।</p><p><b>अपवाह घनत्व Dd = ΣL ÷ A</b> = 120 ÷ 60 = <b>2.0 किमी/किमी²</b>।<br><b>धारा आवृत्ति Fs = ΣN ÷ A</b> = (40 + 10 + 2 + 1) ÷ 60 = 53 ÷ 60 ≈ <b>0.88 धाराएँ/किमी²</b>।</p><p>Dd को क्या नियंत्रित करता है? जहाँ जल भीतर नहीं रिस पाता, वह बहकर अधिक नालियाँ काटता है। अतः अपारगम्य या कोमल चट्टानों (शेल, मृत्तिका), विरल वनस्पति, तीव्र वर्षा और तीव्र ढाल पर Dd <b>अधिक</b> होता है — चंबल के बीहड़ चरम उदाहरण हैं। पारगम्य चट्टानों (बलुआ पत्थर, चूना पत्थर) और घने वन में Dd <b>कम</b> होता है। अधिक Dd का अर्थ है जल जल्दी नाली तक पहुँचता है, इसलिए बाढ़ शिखर तीखे होते हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Basin shape: three indices, worked",
     "hi": "द्रोणी आकृति: तीन सूचकांक, हल सहित"
    },
    "body": {
     "en": "<p>Let the basin length be <b>L = 12 km</b> and perimeter <b>P = 36 km</b> (A = 60 km²).</p><p><b>Form factor (Horton) Ff = A ÷ L²</b> = 60 ÷ 144 ≈ <b>0.42</b>.<br><b>Circularity ratio (Miller) Rc = 4πA ÷ P²</b> = (4 × 3.1416 × 60) ÷ 1296 = 753.98 ÷ 1296 ≈ <b>0.58</b>.<br><b>Elongation ratio (Schumm) Re = (2 ÷ L) × √(A ÷ π)</b> = (2 ÷ 12) × √19.10 = 0.1667 × 4.370 ≈ <b>0.73</b>.</p><p>For a perfect circle Rc = 1 and Re = 1; smaller values mean a more elongated basin. Our basin is moderately elongated. Why care? In a circular basin, water from all parts reaches the outlet at about the same time, giving a <b>quick, high flood peak</b>; an elongated basin delivers water gradually, giving a <b>lower, longer</b> peak.</p>",
     "hi": "<p>द्रोणी की लंबाई <b>L = 12 किमी</b> और परिधि <b>P = 36 किमी</b> मानें (A = 60 किमी²)।</p><p><b>आकृति गुणांक (हॉर्टन) Ff = A ÷ L²</b> = 60 ÷ 144 ≈ <b>0.42</b>।<br><b>वृत्ताकारता अनुपात (मिलर) Rc = 4πA ÷ P²</b> = (4 × 3.1416 × 60) ÷ 1296 = 753.98 ÷ 1296 ≈ <b>0.58</b>।<br><b>दीर्घीकरण अनुपात (शूम) Re = (2 ÷ L) × √(A ÷ π)</b> = (2 ÷ 12) × √19.10 = 0.1667 × 4.370 ≈ <b>0.73</b>।</p><p>पूर्ण वृत्त के लिए Rc = 1 और Re = 1; छोटे मान अधिक लंबी द्रोणी दर्शाते हैं। हमारी द्रोणी मध्यम रूप से लंबी है। क्यों महत्वपूर्ण? वृत्ताकार द्रोणी में सभी भागों का जल लगभग एक साथ निकास पर पहुँचता है, जिससे <b>तेज़, ऊँचा बाढ़ शिखर</b> बनता है; लंबी द्रोणी जल धीरे-धीरे देती है, जिससे <b>नीचा, लंबा</b> शिखर बनता है।</p>"
    }
   },
   {
    "title": {
     "en": "Relief aspects and the hypsometric integral",
     "hi": "उच्चावच पक्ष और हिप्सोमीट्रिक समाकल"
    },
    "body": {
     "en": "<p>Let the highest point be 1,000 m, the lowest (outlet) 400 m, and the mean elevation 640 m.</p><p><b>Basin relief H</b> = 1,000 − 400 = 600 m = 0.6 km.<br><b>Relief ratio (Schumm) Rh = H ÷ L</b> = 0.6 ÷ 12 = <b>0.05</b>.<br><b>Ruggedness number = H × Dd</b> = 0.6 × 2.0 = <b>1.2</b> (H in km).<br><b>Hypsometric integral</b> (elevation–relief ratio method) = (mean − min) ÷ (max − min) = (640 − 400) ÷ 600 = <b>0.40</b>.</p><p>The <b>hypsometric curve</b> (Diagram 3, Strahler) plots relative height against relative area above that height. A convex curve with integral above 0.6 shows a <b>youthful</b>, little-eroded basin; 0.35–0.6 an S-shaped <b>mature</b> basin; below 0.35 a concave <b>old</b> (monadnock) stage. Our 0.40 is mature.</p>",
     "hi": "<p>सबसे ऊँचा बिंदु 1,000 मी, सबसे निचला (निकास) 400 मी और औसत ऊँचाई 640 मी मानें।</p><p><b>द्रोणी उच्चावच H</b> = 1,000 − 400 = 600 मी = 0.6 किमी।<br><b>उच्चावच अनुपात (शूम) Rh = H ÷ L</b> = 0.6 ÷ 12 = <b>0.05</b>।<br><b>ऊबड़-खाबड़पन संख्या (ruggedness number) = H × Dd</b> = 0.6 × 2.0 = <b>1.2</b> (H किमी में)।<br><b>हिप्सोमीट्रिक समाकल</b> (उन्नयन–उच्चावच अनुपात विधि) = (औसत − न्यूनतम) ÷ (अधिकतम − न्यूनतम) = (640 − 400) ÷ 600 = <b>0.40</b>।</p><p><b>हिप्सोमीट्रिक वक्र</b> (चित्र 3, स्ट्रालर) सापेक्ष ऊँचाई के सामने उस ऊँचाई से ऊपर के सापेक्ष क्षेत्रफल को दिखाता है। 0.6 से अधिक समाकल वाला उत्तल वक्र <b>युवा</b>, कम अपरदित द्रोणी; 0.35–0.6 S-आकार <b>प्रौढ़</b> द्रोणी; 0.35 से कम अवतल <b>वृद्ध</b> (मोनाडनॉक) अवस्था। हमारा 0.40 प्रौढ़ है।</p>"
    }
   },
   {
    "title": {
     "en": "Putting it together — exam and field use",
     "hi": "सब एक साथ — परीक्षा और क्षेत्र में उपयोग"
    },
    "body": {
     "en": "<p>Morphometry is used to <b>prioritise micro-watersheds</b> for soil conservation, to estimate flood behaviour in ungauged basins, and to detect structural control. In a descriptive answer, give a table of linear, areal and relief parameters with formulas, a stream-order map and a hypsometric curve, then interpret. <b>For MCQs remember:</b> Strahler order rises only when equal orders meet; Rb normal 3–5; Dd = ΣL/A (high on impermeable rocks); form factor — Horton; elongation ratio — Schumm; circularity ratio — Miller; circle = 1; hypsometric integral &gt;0.6 youth, &lt;0.35 old.</p>",
     "hi": "<p>आकारमिति का उपयोग मृदा संरक्षण हेतु <b>सूक्ष्म-जलसंभरों की प्राथमिकता</b> तय करने, बिना मापक वाली द्रोणियों में बाढ़ व्यवहार का अनुमान लगाने और संरचनात्मक नियंत्रण पहचानने में होता है। वर्णनात्मक उत्तर में रैखिक, क्षेत्रीय और उच्चावच मापदंडों की सूत्र सहित सारणी, धारा-क्रम मानचित्र और हिप्सोमीट्रिक वक्र दें, फिर व्याख्या करें। <b>MCQ के लिए याद रखें:</b> स्ट्रालर क्रम तभी बढ़ता है जब समान क्रम मिलें; Rb सामान्यतः 3–5; Dd = ΣL/A (अपारगम्य चट्टानों पर अधिक); आकृति गुणांक — हॉर्टन; दीर्घीकरण अनुपात — शूम; वृत्ताकारता अनुपात — मिलर; वृत्त = 1; हिप्सोमीट्रिक समाकल &gt;0.6 युवा, &lt;0.35 वृद्ध।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Strahler stream ordering",
     "hi": "स्ट्रालर धारा क्रम"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 372\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M 60 40 C 20 120 40 250 200 310 C 360 250 380 120 340 40 C 280 20 120 20 60 40 Z\" class=\"dash\"/><line x1=\"80\" y1=\"60\" x2=\"130\" y2=\"130\" class=\"cool\"/><line x1=\"150\" y1=\"46\" x2=\"130\" y2=\"130\" class=\"cool\"/><line x1=\"240\" y1=\"46\" x2=\"270\" y2=\"130\" class=\"cool\"/><line x1=\"330\" y1=\"60\" x2=\"270\" y2=\"130\" class=\"cool\"/><line x1=\"70\" y1=\"200\" x2=\"165\" y2=\"165\" class=\"cool\"/><line x1=\"350\" y1=\"160\" x2=\"235\" y2=\"165\" class=\"cool\"/><line x1=\"320\" y1=\"236\" x2=\"200\" y2=\"248\" class=\"cool\"/><line x1=\"130\" y1=\"130\" x2=\"200\" y2=\"200\" class=\"ln\"/><line x1=\"270\" y1=\"130\" x2=\"200\" y2=\"200\" class=\"ln\"/><line x1=\"200\" y1=\"200\" x2=\"200\" y2=\"300\" class=\"hot\"/><text x=\"100\" y=\"90\" class=\"tb\" text-anchor=\"middle\">1</text><text x=\"148\" y=\"84\" class=\"tb\" text-anchor=\"middle\">1</text><text x=\"250\" y=\"84\" class=\"tb\" text-anchor=\"middle\">1</text><text x=\"304\" y=\"90\" class=\"tb\" text-anchor=\"middle\">1</text><text x=\"112\" y=\"176\" class=\"tb\" text-anchor=\"middle\">1</text><text x=\"300\" y=\"156\" class=\"tb\" text-anchor=\"middle\">1</text><text x=\"270\" y=\"236\" class=\"tb\" text-anchor=\"middle\">1</text><text x=\"158\" y=\"158\" class=\"tb\" text-anchor=\"middle\">2</text><text x=\"244\" y=\"158\" class=\"tb\" text-anchor=\"middle\">2</text><text x=\"212\" y=\"276\" class=\"tb\" text-anchor=\"middle\">3</text><circle cx=\"200\" cy=\"300\" r=\"4\" class=\"F4\"/><text x=\"208\" y=\"318\" class=\"ts\">outlet</text><text x=\"14\" y=\"338\" class=\"tb\">N1 = 7, N2 = 2, N3 = 1</text><text x=\"14\" y=\"352\" class=\"ts\">Rb: 7/2 = 3.5, 2/1 = 2</text><text x=\"14\" y=\"366\" class=\"ts\">Shreve magnitude = 7</text><text x=\"386\" y=\"338\" class=\"ts\" text-anchor=\"end\">blue = 1st order</text><text x=\"386\" y=\"352\" class=\"ts\" text-anchor=\"end\">black = 2nd order</text><text x=\"386\" y=\"366\" class=\"ts\" text-anchor=\"end\">red = 3rd order</text></svg>",
    "caption": {
     "en": "A third-order basin (dashed line = water divide). First-order streams that join a second- or third-order channel do not raise its order.",
     "hi": "तृतीय क्रम द्रोणी (धराशायी रेखा = जल-विभाजक)। blue = प्रथम क्रम, black = द्वितीय क्रम, red = तृतीय क्रम। जो प्रथम-क्रम धाराएँ द्वितीय या तृतीय क्रम की धारा से मिलती हैं, वे उसका क्रम नहीं बढ़ातीं। outlet = निकास; N = धाराओं की संख्या; Shreve magnitude = श्रीव परिमाण।"
    }
   },
   {
    "title": {
     "en": "Horton’s law of stream numbers",
     "hi": "हॉर्टन का धारा संख्या नियम"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 280\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"60\" y1=\"236\" x2=\"380\" y2=\"236\" class=\"ln\"/><line x1=\"60\" y1=\"236\" x2=\"60\" y2=\"40\" class=\"ln\"/><line x1=\"55\" y1=\"236\" x2=\"60\" y2=\"236\" class=\"ln\"/><text x=\"50\" y=\"240\" class=\"ts\" text-anchor=\"end\">1</text><line x1=\"60\" y1=\"236\" x2=\"380\" y2=\"236\" class=\"ln2\"/><line x1=\"55\" y1=\"156\" x2=\"60\" y2=\"156\" class=\"ln\"/><text x=\"50\" y=\"160\" class=\"ts\" text-anchor=\"end\">10</text><line x1=\"60\" y1=\"156\" x2=\"380\" y2=\"156\" class=\"ln2\"/><line x1=\"55\" y1=\"76\" x2=\"60\" y2=\"76\" class=\"ln\"/><text x=\"50\" y=\"80\" class=\"ts\" text-anchor=\"end\">100</text><line x1=\"60\" y1=\"76\" x2=\"380\" y2=\"76\" class=\"ln2\"/><line x1=\"80\" y1=\"236\" x2=\"80\" y2=\"241\" class=\"ln\"/><text x=\"80\" y=\"254\" class=\"ts\" text-anchor=\"middle\">1</text><line x1=\"170\" y1=\"236\" x2=\"170\" y2=\"241\" class=\"ln\"/><text x=\"170\" y=\"254\" class=\"ts\" text-anchor=\"middle\">2</text><line x1=\"260\" y1=\"236\" x2=\"260\" y2=\"241\" class=\"ln\"/><text x=\"260\" y=\"254\" class=\"ts\" text-anchor=\"middle\">3</text><line x1=\"350\" y1=\"236\" x2=\"350\" y2=\"241\" class=\"ln\"/><text x=\"350\" y=\"254\" class=\"ts\" text-anchor=\"middle\">4</text><line x1=\"62\" y1=\"103.06784000000002\" x2=\"368\" y2=\"252.80656000000002\" class=\"hot\"/><circle cx=\"80\" cy=\"107.835200693763\" r=\"5\" class=\"F1\"/><text x=\"89\" y=\"100.835200693763\" class=\"tb\">N=40</text><circle cx=\"170\" cy=\"156\" r=\"5\" class=\"F1\"/><text x=\"179\" y=\"149\" class=\"tb\">N=10</text><circle cx=\"260\" cy=\"211.9176003468815\" r=\"5\" class=\"F1\"/><text x=\"269\" y=\"204.9176003468815\" class=\"tb\">N=2</text><circle cx=\"350\" cy=\"236\" r=\"5\" class=\"F1\"/><text x=\"359\" y=\"229\" class=\"tb\">N=1</text><text x=\"220\" y=\"272\" class=\"ts\" text-anchor=\"middle\">Stream order (u)</text><text x=\"10\" y=\"30\" class=\"ts\">Number of streams (log scale)</text><text x=\"370\" y=\"70\" class=\"ts\" text-anchor=\"end\">straight line on</text><text x=\"370\" y=\"84\" class=\"ts\" text-anchor=\"end\">semi-log paper =</text><text x=\"370\" y=\"98\" class=\"ts\" text-anchor=\"end\">geometric series</text></svg>",
    "caption": {
     "en": "The worked basin (40, 10, 2, 1 streams) plotted on a semi-log graph. The points fall close to a straight line whose slope gives an average bifurcation ratio of about 3.5.",
     "hi": "हल की गई द्रोणी (40, 10, 2, 1 धाराएँ) अर्ध-लघुगणकीय (semi-log) आलेख पर। बिंदु लगभग एक सीधी रेखा पर आते हैं — यानी धारा संख्या गुणोत्तर श्रेणी में घटती है; रेखा का ढाल लगभग 3.5 का औसत द्विशाखन अनुपात देता है। Stream order = धारा क्रम; Number of streams = धाराओं की संख्या।"
    }
   },
   {
    "title": {
     "en": "Hypsometric curves and stages",
     "hi": "हिप्सोमीट्रिक वक्र और अवस्थाएँ"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 280\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"60\" y1=\"230\" x2=\"260\" y2=\"230\" class=\"ln\"/><line x1=\"60\" y1=\"230\" x2=\"60\" y2=\"40\" class=\"ln\"/><line x1=\"260\" y1=\"230\" x2=\"260\" y2=\"40\" class=\"ln2\"/><line x1=\"60\" y1=\"40\" x2=\"260\" y2=\"40\" class=\"ln2\"/><text x=\"60\" y=\"246\" class=\"ts\" text-anchor=\"middle\">0</text><text x=\"52\" y=\"234\" class=\"ts\" text-anchor=\"end\">0</text><text x=\"160\" y=\"246\" class=\"ts\" text-anchor=\"middle\">0.5</text><text x=\"52\" y=\"139\" class=\"ts\" text-anchor=\"end\">0.5</text><text x=\"260\" y=\"246\" class=\"ts\" text-anchor=\"middle\">1</text><text x=\"52\" y=\"44\" class=\"ts\" text-anchor=\"end\">1</text><path d=\"M 60.0 40.0 L 70.0 40.0 L 80.0 40.2 L 90.0 40.6 L 100.0 41.5 L 110.0 43.0 L 120.0 45.1 L 130.0 48.1 L 140.0 52.2 L 150.0 57.3 L 160.0 63.8 L 170.0 71.6 L 180.0 81.0 L 190.0 92.2 L 200.0 105.2 L 210.0 120.2 L 220.0 137.3 L 230.0 156.7 L 240.0 178.5 L 250.0 202.9 L 260.0 230.0\" class=\"cool\"/><path d=\"M 60.0 40.0 L 70.0 41.2 L 80.0 44.6 L 90.0 50.4 L 100.0 58.1 L 110.0 67.8 L 120.0 79.2 L 130.0 91.9 L 140.0 105.6 L 150.0 120.1 L 160.0 135.0 L 170.0 149.9 L 180.0 164.4 L 190.0 178.1 L 200.0 190.8 L 210.0 202.2 L 220.0 211.9 L 230.0 219.6 L 240.0 225.4 L 250.0 228.8 L 260.0 230.0\" class=\"ln\"/><path d=\"M 60.0 40.0 L 70.0 67.1 L 80.0 91.5 L 90.0 113.3 L 100.0 132.7 L 110.0 149.8 L 120.0 164.8 L 130.0 177.8 L 140.0 189.0 L 150.0 198.4 L 160.0 206.3 L 170.0 212.7 L 180.0 217.8 L 190.0 221.9 L 200.0 224.9 L 210.0 227.0 L 220.0 228.5 L 230.0 229.4 L 240.0 229.8 L 250.0 230.0 L 260.0 230.0\" class=\"hot\"/><line x1=\"274\" y1=\"70\" x2=\"298\" y2=\"70\" class=\"cool\"/><text x=\"304\" y=\"74\" class=\"tb\">Youth</text><text x=\"274\" y=\"90\" class=\"ts\">convex, HI &gt; 0.6</text><line x1=\"274\" y1=\"120\" x2=\"298\" y2=\"120\" class=\"ln\"/><text x=\"304\" y=\"124\" class=\"tb\">Mature</text><text x=\"274\" y=\"140\" class=\"ts\">S-shaped, 0.35–0.6</text><line x1=\"274\" y1=\"170\" x2=\"298\" y2=\"170\" class=\"hot\"/><text x=\"304\" y=\"174\" class=\"tb\">Old</text><text x=\"274\" y=\"190\" class=\"ts\">concave, HI &lt; 0.35</text><text x=\"274\" y=\"204\" class=\"ts\">(monadnock stage)</text><text x=\"160\" y=\"266\" class=\"ts\" text-anchor=\"middle\">Relative area a/A</text><text x=\"10\" y=\"30\" class=\"ts\">Relative height h/H</text></svg>",
    "caption": {
     "en": "Strahler’s hypsometric curves. The area under each curve is the hypsometric integral (HI): convex = youthful, S-shaped = mature, concave = old (monadnock) stage.",
     "hi": "स्ट्रालर के हिप्सोमीट्रिक वक्र। हर वक्र के नीचे का क्षेत्रफल हिप्सोमीट्रिक समाकल (HI) है: उत्तल = Youth (युवा, HI > 0.6), S-आकार = Mature (प्रौढ़, 0.35–0.6), अवतल = Old/monadnock (वृद्ध, < 0.35)। Relative height = सापेक्ष ऊँचाई; Relative area = सापेक्ष क्षेत्रफल।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "A first-order stream joining a second-order stream does NOT make it third order (Strahler).",
    "hi": "प्रथम-क्रम धारा का द्वितीय-क्रम से मिलना उसे तृतीय क्रम नहीं बनाता (स्ट्रालर)।"
   },
   {
    "en": "Rb is Nu ÷ Nu+1 (lower order on top), so it is normally greater than 1.",
    "hi": "Rb = Nu ÷ Nu+1 (निम्न क्रम अंश में), इसलिए सामान्यतः 1 से अधिक होता है।"
   },
   {
    "en": "Drainage density is LOW, not high, on permeable sandstone and limestone.",
    "hi": "पारगम्य बलुआ पत्थर और चूना पत्थर पर अपवाह घनत्व कम होता है, अधिक नहीं।"
   },
   {
    "en": "Name–index pairs get mixed up: form factor = Horton, elongation = Schumm, circularity = Miller.",
    "hi": "नाम–सूचकांक जोड़ियाँ उलझती हैं: आकृति गुणांक = हॉर्टन, दीर्घीकरण = शूम, वृत्ताकारता = मिलर।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "N1 = 36, N2 = 9. Rb?",
     "hi": "N1 = 36, N2 = 9। Rb?"
    },
    "a": {
     "en": "36 ÷ 9 = 4.",
     "hi": "36 ÷ 9 = 4।"
    }
   },
   {
    "q": {
     "en": "ΣL = 90 km, A = 45 km². Drainage density?",
     "hi": "ΣL = 90 किमी, A = 45 किमी²। अपवाह घनत्व?"
    },
    "a": {
     "en": "2 km/km².",
     "hi": "2 किमी/किमी²।"
    }
   },
   {
    "q": {
     "en": "A = 50 km², L = 10 km. Form factor?",
     "hi": "A = 50 किमी², L = 10 किमी। आकृति गुणांक?"
    },
    "a": {
     "en": "50 ÷ 100 = 0.5.",
     "hi": "50 ÷ 100 = 0.5।"
    }
   },
   {
    "q": {
     "en": "Two third-order streams meet. Order below the junction?",
     "hi": "दो तृतीय-क्रम धाराएँ मिलती हैं। संगम के नीचे क्रम?"
    },
    "a": {
     "en": "Fourth order.",
     "hi": "चतुर्थ क्रम।"
    }
   },
   {
    "q": {
     "en": "Hypsometric integral 0.7 indicates which stage?",
     "hi": "हिप्सोमीट्रिक समाकल 0.7 कौन-सी अवस्था दर्शाता है?"
    },
    "a": {
     "en": "Youthful (convex curve).",
     "hi": "युवा (उत्तल वक्र)।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.extra, {
 "g9-t7": {
  "level": 2,
  "minutes": 45,
  "before": {
   "en": "Recall how to arrange numbers in order and find a square root. Keep a calculator ready.",
   "hi": "संख्याओं को क्रम में लगाना और वर्गमूल निकालना याद करें। कैलकुलेटर पास रखें।"
  },
  "goals": [
   {
    "en": "Compute mean, median, mode and choose the right average for a data set.",
    "hi": "माध्य, माध्यिका, बहुलक निकालना और आँकड़ों के लिए सही औसत चुनना।"
   },
   {
    "en": "Compute standard deviation and coefficient of variation step by step and interpret them.",
    "hi": "मानक विचलन और विचरण गुणांक क्रमवार निकालना और उनकी व्याख्या करना।"
   },
   {
    "en": "Use the normal curve percentages and identify skewness from mean–median–mode order.",
    "hi": "प्रसामान्य वक्र के प्रतिशत प्रयोग करना और माध्य–माध्यिका–बहुलक के क्रम से विषमता पहचानना।"
   },
   {
    "en": "Draw a Lorenz curve, estimate a Gini coefficient and compute a location quotient.",
    "hi": "लॉरेंज़ वक्र बनाना, गिनी गुणांक का अनुमान लगाना और स्थानीयकरण भागफल निकालना।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "One number to describe many",
     "hi": "अनेक संख्याओं को एक संख्या से बताना"
    },
    "body": {
     "en": "<p>If someone asks \"how much rain does Jaipur get?\", you do not read out 50 years of records — you give one typical number, and then say how much it varies. Descriptive statistics does exactly these two jobs: <b>central tendency</b> (a typical value) and <b>dispersion</b> (spread around it). Geographers add a third: <b>concentration or inequality</b> across people or regions. We will use one small data set all through. <b>Annual rainfall (cm) of a station for five years: 80, 100, 120, 90, 110.</b></p>",
     "hi": "<p>कोई पूछे \"जयपुर में कितनी वर्षा होती है?\", तो आप 50 वर्षों के आँकड़े नहीं पढ़ते — एक प्रतिनिधि संख्या बताते हैं और फिर यह कि वह कितनी बदलती है। वर्णनात्मक सांख्यिकी यही दो काम करती है: <b>केंद्रीय प्रवृत्ति (central tendency)</b> — एक प्रतिनिधि मान, और <b>अपकिरण (dispersion)</b> — उसके चारों ओर फैलाव। भूगोलवेत्ता तीसरा जोड़ते हैं: लोगों या प्रदेशों के बीच <b>संकेंद्रण या असमानता</b>। हम पूरे पाठ में एक छोटा आँकड़ा-समूह प्रयोग करेंगे। <b>एक स्टेशन की पाँच वर्षों की वार्षिक वर्षा (सेमी): 80, 100, 120, 90, 110।</b></p>"
    }
   },
   {
    "title": {
     "en": "Mean, median, mode — and which to use",
     "hi": "माध्य, माध्यिका, बहुलक — और कौन-सा कब"
    },
    "body": {
     "en": "<p><b>Mean</b> = Σx ÷ n = (80 + 100 + 120 + 90 + 110) ÷ 5 = 500 ÷ 5 = <b>100 cm</b>.<br><b>Median</b>: arrange in order — 80, 90, 100, 110, 120 — the middle (3rd) value is <b>100 cm</b>. With an even count, average the two middle values.<br><b>Mode</b> is the most frequent value; it is the only average for <b>nominal</b> data (most common soil type).</p><p>The mean uses every value but is pulled by <b>extremes</b>: if one year had a 400 cm flood-rain, the mean would jump but the median would hardly move. So use the <b>median</b> for skewed data such as income or landholding, and for open-ended classes. For a moderately skewed distribution Karl Pearson’s relation holds: <b>Mode ≈ 3 Median − 2 Mean</b>. Example: mean 40, median 38 → mode ≈ 114 − 80 = <b>34</b>.</p>",
     "hi": "<p><b>माध्य (mean)</b> = Σx ÷ n = (80 + 100 + 120 + 90 + 110) ÷ 5 = 500 ÷ 5 = <b>100 सेमी</b>।<br><b>माध्यिका (median)</b>: क्रम में लगाएँ — 80, 90, 100, 110, 120 — बीच का (तीसरा) मान <b>100 सेमी</b>। सम संख्या हो तो बीच के दो मानों का औसत लें।<br><b>बहुलक (mode)</b> सबसे अधिक बार आने वाला मान है; <b>नामिक (nominal)</b> आँकड़ों (सबसे सामान्य मिट्टी प्रकार) के लिए यही एकमात्र औसत है।</p><p>माध्य हर मान का उपयोग करता है पर <b>चरम मानों</b> से खिंच जाता है: किसी वर्ष 400 सेमी वर्षा हो तो माध्य उछल जाएगा पर माध्यिका लगभग नहीं बदलेगी। इसलिए आय या जोत जैसे विषम आँकड़ों और खुले वर्गों के लिए <b>माध्यिका</b> लें। मध्यम विषम बंटन में कार्ल पियर्सन का संबंध: <b>बहुलक ≈ 3 माध्यिका − 2 माध्य</b>। उदाहरण: माध्य 40, माध्यिका 38 → बहुलक ≈ 114 − 80 = <b>34</b>।</p>"
    }
   },
   {
    "title": {
     "en": "Standard deviation — step by step",
     "hi": "मानक विचलन — क्रम से"
    },
    "body": {
     "en": "<p>How far do values usually stray from the mean (100)?</p><p><b>Step 1</b> deviations d = x − 100: −20, 0, +20, −10, +10.<br><b>Step 2</b> square them: 400, 0, 400, 100, 100.<br><b>Step 3</b> add: Σd² = 1,000.<br><b>Step 4</b> divide by n: variance σ² = 1,000 ÷ 5 = 200.<br><b>Step 5</b> square root: σ = √200 ≈ <b>14.14 cm</b>.</p><p>We square the deviations because plain deviations always add to zero (−20 + 0 + 20 − 10 + 10 = 0). Other, simpler measures of spread are the <b>range</b> (120 − 80 = 40) and the <b>quartile deviation</b> = (Q3 − Q1) ÷ 2, which ignores the extreme quarters.</p>",
     "hi": "<p>मान प्रायः माध्य (100) से कितने दूर भटकते हैं?</p><p><b>चरण 1</b> विचलन d = x − 100: −20, 0, +20, −10, +10।<br><b>चरण 2</b> वर्ग करें: 400, 0, 400, 100, 100।<br><b>चरण 3</b> जोड़ें: Σd² = 1,000।<br><b>चरण 4</b> n से भाग दें: प्रसरण (variance) σ² = 1,000 ÷ 5 = 200।<br><b>चरण 5</b> वर्गमूल: σ = √200 ≈ <b>14.14 सेमी</b>।</p><p>विचलनों का वर्ग इसलिए करते हैं कि सादे विचलनों का योग हमेशा शून्य होता है (−20 + 0 + 20 − 10 + 10 = 0)। फैलाव के अन्य सरल माप हैं <b>परास (range)</b> (120 − 80 = 40) और <b>चतुर्थक विचलन</b> = (Q3 − Q1) ÷ 2, जो चरम चौथाइयों को छोड़ देता है।</p>"
    }
   },
   {
    "title": {
     "en": "Coefficient of variation: comparing unlike series",
     "hi": "विचरण गुणांक: असमान श्रेणियों की तुलना"
    },
    "body": {
     "en": "<p>σ has units (cm), so it cannot fairly compare a wet and a dry station. The <b>coefficient of variation</b> removes units: <b>CV = (σ ÷ mean) × 100</b>.</p><p>Our station: CV = 14.14 ÷ 100 × 100 = <b>14.1%</b>.<br>A desert station with mean 50 cm and the same σ = 14.14 cm: CV = 14.14 ÷ 50 × 100 = <b>28.3%</b>.</p><p>Same σ, but the desert station’s rainfall is <b>twice as variable</b> relative to its mean. <b>Lower CV = more consistent / dependable.</b> This is why rainfall variability maps of India show high CV in western Rajasthan and low CV in Kerala and the north-east — the drier the place, the less reliable its rain.</p>",
     "hi": "<p>σ की इकाई (सेमी) होती है, इसलिए यह आर्द्र और शुष्क स्टेशन की उचित तुलना नहीं कर सकता। <b>विचरण गुणांक (CV)</b> इकाई हटा देता है: <b>CV = (σ ÷ माध्य) × 100</b>।</p><p>हमारा स्टेशन: CV = 14.14 ÷ 100 × 100 = <b>14.1%</b>।<br>मरुस्थलीय स्टेशन, माध्य 50 सेमी, वही σ = 14.14 सेमी: CV = 14.14 ÷ 50 × 100 = <b>28.3%</b>।</p><p>σ समान, पर मरुस्थलीय स्टेशन की वर्षा अपने माध्य के सापेक्ष <b>दोगुनी परिवर्तनशील</b> है। <b>कम CV = अधिक स्थिर/भरोसेमंद।</b> इसीलिए भारत के वर्षा परिवर्तनशीलता मानचित्र पश्चिमी राजस्थान में अधिक और केरल व उत्तर-पूर्व में कम CV दिखाते हैं — स्थान जितना शुष्क, वर्षा उतनी अविश्वसनीय।</p>"
    }
   },
   {
    "title": {
     "en": "The normal curve and skewness",
     "hi": "प्रसामान्य वक्र और विषमता"
    },
    "body": {
     "en": "<p>Many natural measurements, plotted as a frequency curve, form a symmetrical <b>bell</b> — the normal curve (Diagram 1). Mean = median = mode at the centre. About <b>68.27%</b> of values lie within mean ± 1σ, <b>95.45%</b> within ± 2σ and <b>99.73%</b> within ± 3σ. Example: if annual rainfall is normal with mean 100 cm and σ 15 cm, about 68% of years get 85–115 cm and about 95% get 70–130 cm. When a long tail stretches to the right (incomes, city sizes), the distribution is <b>positively skewed</b>: mode &lt; median &lt; mean (Diagram 2). A left tail gives negative skew: mean &lt; median &lt; mode. Peakedness is <b>kurtosis</b>: leptokurtic (peaked), mesokurtic (normal), platykurtic (flat).</p>",
     "hi": "<p>अनेक प्राकृतिक माप आवृत्ति वक्र के रूप में एक सममित <b>घंटी</b> बनाते हैं — प्रसामान्य वक्र (normal curve) (चित्र 1)। केंद्र पर माध्य = माध्यिका = बहुलक। लगभग <b>68.27%</b> मान माध्य ± 1σ में, <b>95.45%</b> ± 2σ में और <b>99.73%</b> ± 3σ में होते हैं। उदाहरण: वार्षिक वर्षा प्रसामान्य हो, माध्य 100 सेमी और σ 15 सेमी, तो लगभग 68% वर्षों में 85–115 सेमी और लगभग 95% में 70–130 सेमी वर्षा। जब लंबी पूँछ दाईं ओर फैले (आय, नगरों का आकार), तो बंटन <b>धनात्मक विषम</b> है: बहुलक &lt; माध्यिका &lt; माध्य (चित्र 2)। बाईं पूँछ ऋणात्मक विषमता देती है: माध्य &lt; माध्यिका &lt; बहुलक। शिखरता को <b>ककुदता (kurtosis)</b> कहते हैं: लेप्टोकर्टिक (नुकीला), मेसोकर्टिक (सामान्य), प्लैटीकर्टिक (चपटा)।</p>"
    }
   },
   {
    "title": {
     "en": "Inequality: Lorenz curve and Gini — worked",
     "hi": "असमानता: लॉरेंज़ वक्र और गिनी — हल सहित"
    },
    "body": {
     "en": "<p>Divide a village’s farmers into five equal groups (20% each) from smallest to largest holding. Their shares of land are 5%, 10%, 15%, 25%, 45%. <b>Cumulative</b> shares: 5, 15, 30, 55, 100%. Plot cumulative % of farmers (x) against cumulative % of land (y) — that is the <b>Lorenz curve</b> (Diagram 3). The diagonal is the line of perfect equality.</p><p><b>Gini coefficient</b> = area between diagonal and curve ÷ whole area under the diagonal = 1 − 2B, where B is the area under the curve. By trapeziums: B = 0.2 × [(0 + 0.05) + (0.05 + 0.15) + (0.15 + 0.30) + (0.30 + 0.55) + (0.55 + 1.00)] ÷ 2 = 0.2 × 3.10 ÷ 2 = <b>0.31</b>. Gini = 1 − 0.62 = <b>0.38</b>. 0 = perfect equality, 1 = perfect inequality.</p>",
     "hi": "<p>एक गाँव के किसानों को सबसे छोटी से सबसे बड़ी जोत तक पाँच समान समूहों (20% प्रत्येक) में बाँटें। उनकी भूमि में हिस्सेदारी 5%, 10%, 15%, 25%, 45% है। <b>संचयी</b> हिस्सा: 5, 15, 30, 55, 100%। किसानों का संचयी % (x) और भूमि का संचयी % (y) आलेखित करें — यही <b>लॉरेंज़ वक्र</b> है (चित्र 3)। विकर्ण पूर्ण समानता की रेखा है।</p><p><b>गिनी गुणांक</b> = विकर्ण और वक्र के बीच का क्षेत्रफल ÷ विकर्ण के नीचे का पूरा क्षेत्रफल = 1 − 2B, जहाँ B वक्र के नीचे का क्षेत्रफल है। समलंबों से: B = 0.2 × [(0 + 0.05) + (0.05 + 0.15) + (0.15 + 0.30) + (0.30 + 0.55) + (0.55 + 1.00)] ÷ 2 = 0.2 × 3.10 ÷ 2 = <b>0.31</b>। गिनी = 1 − 0.62 = <b>0.38</b>। 0 = पूर्ण समानता, 1 = पूर्ण असमानता।</p>"
    }
   },
   {
    "title": {
     "en": "Location quotient — worked, and the exam summary",
     "hi": "स्थानीयकरण भागफल — हल सहित, और परीक्षा सार"
    },
    "body": {
     "en": "<p>The <b>location quotient</b> compares a region’s share of an activity with the nation’s: <b>LQ = (eᵢ ÷ e) ÷ (Eᵢ ÷ E)</b>. Example: a district has 30,000 manufacturing workers out of 1,00,000 workers (30%); in India the share is 20%. LQ = 0.30 ÷ 0.20 = <b>1.5</b> → the district is <b>specialised</b> in manufacturing. LQ = 1 means the same as the nation; LQ &lt; 1 under-represented.</p><p><b>Summary:</b> mean — affected by extremes; median — skewed data; mode — nominal data; Mode = 3 Median − 2 Mean; CV = σ/mean × 100, lower = consistent; ±1σ 68.27%, ±2σ 95.45%, ±3σ 99.73%; positive skew mean &gt; median &gt; mode; Gini 0–1; LQ &gt; 1 specialisation.</p>",
     "hi": "<p><b>स्थानीयकरण भागफल (LQ)</b> किसी प्रदेश में एक क्रिया के हिस्से की तुलना राष्ट्र के हिस्से से करता है: <b>LQ = (eᵢ ÷ e) ÷ (Eᵢ ÷ E)</b>। उदाहरण: एक ज़िले में 1,00,000 श्रमिकों में 30,000 विनिर्माण में (30%); भारत में यह हिस्सा 20% है। LQ = 0.30 ÷ 0.20 = <b>1.5</b> → ज़िला विनिर्माण में <b>विशेषीकृत</b> है। LQ = 1 यानी राष्ट्र के समान; LQ &lt; 1 कम प्रतिनिधित्व।</p><p><b>सार:</b> माध्य — चरम मानों से प्रभावित; माध्यिका — विषम आँकड़े; बहुलक — नामिक आँकड़े; बहुलक = 3 माध्यिका − 2 माध्य; CV = σ/माध्य × 100, कम = स्थिर; ±1σ 68.27%, ±2σ 95.45%, ±3σ 99.73%; धनात्मक विषमता माध्य &gt; माध्यिका &gt; बहुलक; गिनी 0–1; LQ &gt; 1 विशेषीकरण।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Normal curve with mean ± SD",
     "hi": "माध्य ± मानक विचलन सहित प्रसामान्य वक्र"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 270\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M 35 200 L 35.0 198.4 L 37.8 198.1 L 40.5 197.9 L 43.2 197.5 L 46.0 197.2 L 48.7 196.7 L 51.5 196.2 L 54.2 195.7 L 57.0 195.1 L 59.7 194.4 L 62.5 193.7 L 65.2 192.9 L 68.0 191.9 L 70.7 190.9 L 73.5 189.8 L 76.2 188.6 L 79.0 187.2 L 81.7 185.8 L 84.5 184.2 L 87.2 182.4 L 90.0 180.6 L 92.7 178.5 L 95.5 176.4 L 98.2 174.1 L 101.0 171.6 L 103.7 168.9 L 106.5 166.1 L 109.2 163.2 L 112.0 160.1 L 114.7 156.8 L 117.5 153.4 L 120.2 149.8 L 123.0 146.1 L 125.7 142.3 L 128.5 138.3 L 131.2 134.2 L 134.0 130.1 L 136.7 125.9 L 139.5 121.6 L 142.2 117.2 L 145.0 112.9 L 147.7 108.5 L 150.5 104.2 L 153.2 99.9 L 156.0 95.7 L 158.7 91.6 L 161.5 87.6 L 164.2 83.7 L 167.0 80.0 L 169.7 76.5 L 172.5 73.3 L 175.2 70.2 L 178.0 67.4 L 180.7 64.9 L 183.5 62.7 L 186.2 60.8 L 189.0 59.2 L 191.7 58.0 L 194.5 57.1 L 197.2 56.6 L 200.0 56.4 L 202.7 56.6 L 205.5 57.1 L 208.2 58.0 L 211.0 59.2 L 213.7 60.8 L 216.5 62.7 L 219.2 64.9 L 222.0 67.4 L 224.7 70.2 L 227.5 73.3 L 230.2 76.5 L 233.0 80.0 L 235.7 83.7 L 238.5 87.6 L 241.2 91.6 L 244.0 95.7 L 246.7 99.9 L 249.5 104.2 L 252.2 108.5 L 255.0 112.9 L 257.7 117.2 L 260.5 121.6 L 263.2 125.9 L 266.0 130.1 L 268.7 134.2 L 271.5 138.3 L 274.2 142.3 L 277.0 146.1 L 279.7 149.8 L 282.5 153.4 L 285.2 156.8 L 288.0 160.1 L 290.7 163.2 L 293.5 166.1 L 296.2 168.9 L 299.0 171.6 L 301.7 174.1 L 304.5 176.4 L 307.2 178.5 L 310.0 180.6 L 312.7 182.4 L 315.5 184.2 L 318.2 185.8 L 321.0 187.2 L 323.7 188.6 L 326.5 189.8 L 329.2 190.9 L 332.0 191.9 L 334.7 192.9 L 337.5 193.7 L 340.2 194.4 L 343.0 195.1 L 345.7 195.7 L 348.5 196.2 L 351.2 196.7 L 354.0 197.2 L 356.7 197.5 L 359.5 197.9 L 362.2 198.1 L 365.0 198.4 L 365 200 Z\" class=\"f1\"/><path d=\"M 90 200 L 90.0 180.6 L 92.8 178.5 L 95.5 176.4 L 98.3 174.1 L 101.0 171.6 L 103.8 168.9 L 106.5 166.1 L 109.3 163.2 L 112.0 160.1 L 114.8 156.8 L 117.5 153.4 L 120.3 149.8 L 123.0 146.1 L 125.8 142.3 L 128.5 138.3 L 131.3 134.2 L 134.0 130.1 L 136.8 125.9 L 139.5 121.6 L 142.3 117.2 L 145.0 112.9 L 147.8 108.5 L 150.5 104.2 L 153.3 99.9 L 156.0 95.7 L 158.8 91.6 L 161.5 87.6 L 164.3 83.7 L 167.0 80.0 L 169.8 76.5 L 172.5 73.3 L 175.3 70.2 L 178.0 67.4 L 180.8 64.9 L 183.5 62.7 L 186.3 60.8 L 189.0 59.2 L 191.8 58.0 L 194.5 57.1 L 197.3 56.6 L 200.0 56.4 L 202.8 56.6 L 205.5 57.1 L 208.3 58.0 L 211.0 59.2 L 213.8 60.8 L 216.5 62.7 L 219.3 64.9 L 222.0 67.4 L 224.8 70.2 L 227.5 73.3 L 230.3 76.5 L 233.0 80.0 L 235.8 83.7 L 238.5 87.6 L 241.3 91.6 L 244.0 95.7 L 246.8 99.9 L 249.5 104.2 L 252.3 108.5 L 255.0 112.9 L 257.8 117.2 L 260.5 121.6 L 263.3 125.9 L 266.0 130.1 L 268.8 134.2 L 271.5 138.3 L 274.3 142.3 L 277.0 146.1 L 279.8 149.8 L 282.5 153.4 L 285.3 156.8 L 288.0 160.1 L 290.8 163.2 L 293.5 166.1 L 296.3 168.9 L 299.0 171.6 L 301.8 174.1 L 304.5 176.4 L 307.3 178.5 L 310.0 180.6 L 310 200 Z\" class=\"F1\"/><path d=\"M 145 200 L 145.0 112.9 L 147.8 108.5 L 150.5 104.2 L 153.3 99.9 L 156.0 95.7 L 158.8 91.6 L 161.5 87.6 L 164.3 83.7 L 167.0 80.0 L 169.8 76.5 L 172.5 73.3 L 175.3 70.2 L 178.0 67.4 L 180.8 64.9 L 183.5 62.7 L 186.3 60.8 L 189.0 59.2 L 191.8 58.0 L 194.5 57.1 L 197.3 56.6 L 200.0 56.4 L 202.8 56.6 L 205.5 57.1 L 208.3 58.0 L 211.0 59.2 L 213.8 60.8 L 216.5 62.7 L 219.3 64.9 L 222.0 67.4 L 224.8 70.2 L 227.5 73.3 L 230.3 76.5 L 233.0 80.0 L 235.8 83.7 L 238.5 87.6 L 241.3 91.6 L 244.0 95.7 L 246.8 99.9 L 249.5 104.2 L 252.3 108.5 L 255.0 112.9 L 255 200 Z\" class=\"f5\"/><path d=\"M 18.5 199.4 L 24.6 199.1 L 30.6 198.7 L 36.7 198.3 L 42.7 197.6 L 48.8 196.7 L 54.8 195.6 L 60.9 194.1 L 66.9 192.3 L 73.0 190.0 L 79.0 187.2 L 85.1 183.8 L 91.1 179.8 L 97.2 175.0 L 103.2 169.5 L 109.3 163.2 L 115.3 156.1 L 121.4 148.3 L 127.4 139.9 L 133.4 130.9 L 139.5 121.6 L 145.6 112.0 L 151.6 102.5 L 157.7 93.2 L 163.7 84.5 L 169.8 76.5 L 175.8 69.6 L 181.9 64.0 L 187.9 59.8 L 194.0 57.2 L 200.0 56.4 L 206.1 57.2 L 212.1 59.8 L 218.2 64.0 L 224.2 69.6 L 230.3 76.5 L 236.3 84.5 L 242.4 93.2 L 248.4 102.5 L 254.5 112.0 L 260.5 121.6 L 266.6 130.9 L 272.6 139.9 L 278.7 148.3 L 284.7 156.1 L 290.8 163.2 L 296.8 169.5 L 302.9 175.0 L 308.9 179.8 L 314.9 183.8 L 321.0 187.2 L 327.1 190.0 L 333.1 192.3 L 339.1 194.1 L 345.2 195.6 L 351.3 196.7 L 357.3 197.6 L 363.4 198.3 L 369.4 198.7 L 375.5 199.1 L 381.5 199.4\" class=\"ln\"/><line x1=\"20\" y1=\"200\" x2=\"380\" y2=\"200\" class=\"ln\"/><line x1=\"35\" y1=\"200\" x2=\"35\" y2=\"206\" class=\"ln\"/><text x=\"35\" y=\"219\" class=\"ts\" text-anchor=\"middle\">−3σ</text><line x1=\"90\" y1=\"200\" x2=\"90\" y2=\"206\" class=\"ln\"/><text x=\"90\" y=\"219\" class=\"ts\" text-anchor=\"middle\">−2σ</text><line x1=\"145\" y1=\"200\" x2=\"145\" y2=\"206\" class=\"ln\"/><text x=\"145\" y=\"219\" class=\"ts\" text-anchor=\"middle\">−1σ</text><line x1=\"200\" y1=\"200\" x2=\"200\" y2=\"206\" class=\"ln\"/><text x=\"200\" y=\"219\" class=\"ts\" text-anchor=\"middle\">mean</text><line x1=\"255\" y1=\"200\" x2=\"255\" y2=\"206\" class=\"ln\"/><text x=\"255\" y=\"219\" class=\"ts\" text-anchor=\"middle\">+1σ</text><line x1=\"310\" y1=\"200\" x2=\"310\" y2=\"206\" class=\"ln\"/><text x=\"310\" y=\"219\" class=\"ts\" text-anchor=\"middle\">+2σ</text><line x1=\"365\" y1=\"200\" x2=\"365\" y2=\"206\" class=\"ln\"/><text x=\"365\" y=\"219\" class=\"ts\" text-anchor=\"middle\">+3σ</text><line x1=\"200\" y1=\"52\" x2=\"200\" y2=\"200\" class=\"dash\"/><text x=\"200\" y=\"150\" class=\"tb\" text-anchor=\"middle\">68.27%</text><text x=\"200\" y=\"164\" class=\"ts\" text-anchor=\"middle\">(±1σ)</text><path d=\"M 90 236 L 90 242 L 310 242 L 310 236\" class=\"ln\"/><text x=\"200\" y=\"256\" class=\"tb\" text-anchor=\"middle\">±2σ = 95.45%</text><text x=\"57\" y=\"140\" class=\"ts\" text-anchor=\"middle\">±3σ =</text><text x=\"57\" y=\"154\" class=\"ts\" text-anchor=\"middle\">99.73%</text><text x=\"200\" y=\"30\" class=\"tb\" text-anchor=\"middle\">mean = median = mode</text></svg>",
    "caption": {
     "en": "A symmetrical normal (bell) curve. The purple band holds about 68% of values, the darker blue band out to ±2σ about 95%, and ±3σ almost all (99.73%).",
     "hi": "सममित प्रसामान्य (घंटी) वक्र। केंद्र पर mean = median = mode (माध्य = माध्यिका = बहुलक)। बैंगनी पट्टी (±1σ) में लगभग 68.27% मान, ±2σ तक लगभग 95.45%, ±3σ तक लगभग सभी (99.73%)। σ = मानक विचलन।"
    }
   },
   {
    "title": {
     "en": "Symmetrical and positively skewed distributions",
     "hi": "सममित और धनात्मक विषम बंटन"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 260\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"100\" y=\"24\" class=\"tb\" text-anchor=\"middle\">Symmetrical</text><text x=\"300\" y=\"24\" class=\"tb\" text-anchor=\"middle\">Positive skew</text><path d=\"M 20.0 198.6 L 24.0 197.8 L 28.0 196.6 L 32.0 195.0 L 36.0 192.7 L 40.0 189.7 L 44.0 185.7 L 48.0 180.6 L 52.0 174.3 L 56.0 166.7 L 60.0 157.8 L 64.0 147.7 L 68.0 136.7 L 72.0 125.1 L 76.0 113.3 L 80.0 101.9 L 84.0 91.4 L 88.0 82.5 L 92.0 75.7 L 96.0 71.5 L 100.0 70.0 L 104.0 71.5 L 108.0 75.7 L 112.0 82.5 L 116.0 91.4 L 120.0 101.9 L 124.0 113.3 L 128.0 125.1 L 132.0 136.7 L 136.0 147.7 L 140.0 157.8 L 144.0 166.7 L 148.0 174.3 L 152.0 180.6 L 156.0 185.7 L 160.0 189.7 L 164.0 192.7 L 168.0 195.0 L 172.0 196.6 L 176.0 197.8 L 180.0 198.6\" class=\"ln\"/><line x1=\"20\" y1=\"200\" x2=\"180\" y2=\"200\" class=\"ln\"/><line x1=\"100\" y1=\"70\" x2=\"100\" y2=\"200\" class=\"dash\"/><text x=\"100\" y=\"218\" class=\"ts\" text-anchor=\"middle\">mean = median</text><text x=\"100\" y=\"232\" class=\"ts\" text-anchor=\"middle\">= mode</text><path d=\"M 220.0 200.0 L 224.1 175.5 L 228.3 143.8 L 232.4 116.1 L 236.5 95.2 L 240.6 81.0 L 244.8 73.0 L 248.9 70.1 L 253.0 71.1 L 257.1 75.1 L 261.3 81.3 L 265.4 88.8 L 269.5 97.1 L 273.6 105.8 L 277.8 114.5 L 281.9 123.0 L 286.0 131.1 L 290.1 138.8 L 294.3 145.8 L 298.4 152.3 L 302.5 158.2 L 306.6 163.5 L 310.8 168.2 L 314.9 172.4 L 319.0 176.1 L 323.1 179.4 L 327.3 182.2 L 331.4 184.7 L 335.5 186.9 L 339.6 188.8 L 343.8 190.4 L 347.9 191.8 L 352.0 193.1 L 356.1 194.1 L 360.3 195.0 L 364.4 195.7 L 368.5 196.4 L 372.6 197.0 L 376.8 197.4 L 380.9 197.8 L 385.0 198.2\" class=\"ln\"/><line x1=\"220\" y1=\"200\" x2=\"385\" y2=\"200\" class=\"ln\"/><line x1=\"249.7\" y1=\"70\" x2=\"249.7\" y2=\"200\" class=\"hot\"/><line x1=\"262.9\" y1=\"84.13161278702276\" x2=\"262.9\" y2=\"200\" class=\"cool\"/><line x1=\"269.5\" y1=\"97.09843145612145\" x2=\"269.5\" y2=\"200\" class=\"dash\"/><text x=\"245.7\" y=\"216\" class=\"ts\" text-anchor=\"end\">mode</text><text x=\"262.9\" y=\"230\" class=\"ts\" text-anchor=\"middle\">median</text><text x=\"273.5\" y=\"216\" class=\"ts\">mean</text><text x=\"288\" y=\"116\" class=\"ts\">long right tail</text><text x=\"288\" y=\"130\" class=\"ts\">(income, city size)</text><text x=\"200\" y=\"252\" class=\"ts\" text-anchor=\"middle\">positive skew: mode &lt; median &lt; mean</text></svg>",
    "caption": {
     "en": "In a positively skewed distribution a few very large values drag the mean to the right of the median, and the median lies to the right of the mode.",
     "hi": "Symmetrical (सममित): माध्य = माध्यिका = बहुलक। Positive skew (धनात्मक विषमता): कुछ बहुत बड़े मान (लंबी दाहिनी पूँछ — आय, नगर आकार) माध्य को माध्यिका के दाईं ओर खींचते हैं, और माध्यिका बहुलक के दाईं ओर होती है: mode < median < mean।"
    }
   },
   {
    "title": {
     "en": "Lorenz curve and the Gini coefficient",
     "hi": "लॉरेंज़ वक्र और गिनी गुणांक"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 290\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M 80 240 L 80 240 L 120 230 L 160 210 L 200 180 L 240 130 L 280 40 L 80 240 Z\" class=\"f4\"/><rect x=\"80\" y=\"40\" width=\"200\" height=\"200\" class=\"ln\"/><line x1=\"80\" y1=\"240\" x2=\"280\" y2=\"40\" class=\"dash\"/><path d=\"M 80 240 L 120 230 L 160 210 L 200 180 L 240 130 L 280 40\" class=\"hot\"/><circle cx=\"120\" cy=\"230\" r=\"3\" class=\"F4\"/><circle cx=\"160\" cy=\"210\" r=\"3\" class=\"F4\"/><circle cx=\"200\" cy=\"180\" r=\"3\" class=\"F4\"/><circle cx=\"240\" cy=\"130\" r=\"3\" class=\"F4\"/><text x=\"80\" y=\"256\" class=\"ts\" text-anchor=\"middle\">0%</text><text x=\"74\" y=\"244\" class=\"ts\" text-anchor=\"end\">0%</text><text x=\"180\" y=\"256\" class=\"ts\" text-anchor=\"middle\">50%</text><text x=\"74\" y=\"144\" class=\"ts\" text-anchor=\"end\">50%</text><text x=\"280\" y=\"256\" class=\"ts\" text-anchor=\"middle\">100%</text><text x=\"74\" y=\"44\" class=\"ts\" text-anchor=\"end\">100%</text><text x=\"180\" y=\"274\" class=\"ts\" text-anchor=\"middle\">Cumulative % of farmers</text><text x=\"14\" y=\"30\" class=\"ts\">Cumulative % of land</text><text x=\"170\" y=\"120\" class=\"ts\" text-anchor=\"middle\">line of equality</text><text x=\"215\" y=\"136\" class=\"tb\" text-anchor=\"middle\">A</text><text x=\"240\" y=\"225\" class=\"tb\" text-anchor=\"middle\">B</text><text x=\"290\" y=\"90\" class=\"tb\">Gini = A ÷ (A + B)</text><text x=\"290\" y=\"106\" class=\"ts\">= 1 − 2B</text><text x=\"290\" y=\"122\" class=\"ts\">here B = 0.31,</text><text x=\"290\" y=\"138\" class=\"ts\">Gini = 0.38</text><text x=\"290\" y=\"170\" class=\"ts\">Equal: curve on</text><text x=\"290\" y=\"184\" class=\"ts\">diagonal, Gini 0</text></svg>",
    "caption": {
     "en": "The worked village data (land shares 5, 10, 15, 25, 45% for five equal groups of farmers). A is the gap between the equality line and the Lorenz curve; B is the area under the curve.",
     "hi": "हल किया गया गाँव का उदाहरण (पाँच समान किसान समूहों की भूमि हिस्सेदारी 5, 10, 15, 25, 45%)। line of equality = समानता रेखा; A = समानता रेखा और लॉरेंज़ वक्र के बीच का क्षेत्र (रंगीन); B = वक्र के नीचे का क्षेत्र। गिनी = A ÷ (A + B) = 1 − 2B = 0.38। Cumulative % = संचयी प्रतिशत।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Positive skew means mean > median > mode — not mode > mean.",
    "hi": "धनात्मक विषमता का अर्थ माध्य > माध्यिका > बहुलक — बहुलक > माध्य नहीं।"
   },
   {
    "en": "A smaller σ does not always mean more consistency when means differ — compare CV.",
    "hi": "जब माध्य अलग हों तो छोटा σ हमेशा अधिक स्थिरता नहीं दर्शाता — CV की तुलना करें।"
   },
   {
    "en": "Gini 1 is perfect INequality, Gini 0 perfect equality.",
    "hi": "गिनी 1 = पूर्ण असमानता, गिनी 0 = पूर्ण समानता।"
   },
   {
    "en": "The median, not the mean, is the best average for skewed or open-ended data.",
    "hi": "विषम या खुले वर्ग वाले आँकड़ों के लिए माध्य नहीं, माध्यिका सर्वोत्तम औसत है।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Values 4, 8, 6, 2, 10: mean and median?",
     "hi": "मान 4, 8, 6, 2, 10: माध्य और माध्यिका?"
    },
    "a": {
     "en": "Mean 30 ÷ 5 = 6; median 6.",
     "hi": "माध्य 30 ÷ 5 = 6; माध्यिका 6।"
    }
   },
   {
    "q": {
     "en": "Mean 50, σ 10. CV?",
     "hi": "माध्य 50, σ 10। CV?"
    },
    "a": {
     "en": "20%.",
     "hi": "20%।"
    }
   },
   {
    "q": {
     "en": "Mean 60, median 57. Mode (empirical)?",
     "hi": "माध्य 60, माध्यिका 57। बहुलक (अनुभवजन्य)?"
    },
    "a": {
     "en": "3 × 57 − 2 × 60 = 51.",
     "hi": "3 × 57 − 2 × 60 = 51।"
    }
   },
   {
    "q": {
     "en": "What % of values lie within mean ± 2σ?",
     "hi": "माध्य ± 2σ में कितने % मान होते हैं?"
    },
    "a": {
     "en": "About 95.45%.",
     "hi": "लगभग 95.45%।"
    }
   },
   {
    "q": {
     "en": "A region’s share of IT jobs is 6%, national share 3%. LQ?",
     "hi": "प्रदेश में IT रोज़गार का हिस्सा 6%, राष्ट्रीय 3%। LQ?"
    },
    "a": {
     "en": "2 — strong specialisation.",
     "hi": "2 — प्रबल विशेषीकरण।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.extra, {
 "g9-t8": {
  "level": 3,
  "minutes": 55,
  "before": {
   "en": "Finish the descriptive statistics lesson first (mean, deviations, σ). Keep a calculator ready.",
   "hi": "पहले वर्णनात्मक सांख्यिकी का पाठ (माध्य, विचलन, σ) पूरा करें। कैलकुलेटर पास रखें।"
  },
  "goals": [
   {
    "en": "Compute Pearson’s r and Spearman’s ρ from a small table and interpret r².",
    "hi": "छोटी सारणी से पियर्सन r और स्पीयरमैन ρ निकालना और r² की व्याख्या करना।"
   },
   {
    "en": "Fit a simple regression line Y = a + bX and use it to predict.",
    "hi": "सरल प्रतीपगमन रेखा Y = a + bX बनाना और उससे पूर्वानुमान करना।"
   },
   {
    "en": "Know when to use t-test and chi-square, and do a simple χ² test.",
    "hi": "जानना कि t-परीक्षण और काई-वर्ग कब प्रयोग करें, और एक सरल χ² परीक्षण करना।"
   },
   {
    "en": "Compute and interpret the nearest neighbour statistic Rn for settlements.",
    "hi": "बस्तियों के लिए निकटतम पड़ोसी सांख्यिकी Rn निकालना और समझाना।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Does more rain mean more rice?",
     "hi": "क्या अधिक वर्षा का अर्थ अधिक धान है?"
    },
    "body": {
     "en": "<p>A geographer often wants to know whether two things <b>move together</b>: rainfall and rice yield, distance from a city and land price, altitude and temperature. First draw a <b>scatter diagram</b> — one dot for each place, X on the horizontal axis and Y on the vertical (Diagram 3 shows the three basic shapes). If dots rise to the right, the relation is <b>positive</b>; if they fall, <b>negative</b>; if they form a shapeless cloud, there is no linear relation. <b>Correlation</b> puts a number on the strength and direction of that pattern; <b>regression</b> goes one step further and draws the best line to predict Y from X.</p>",
     "hi": "<p>भूगोलवेत्ता प्रायः जानना चाहता है कि क्या दो चीज़ें <b>साथ-साथ बदलती हैं</b>: वर्षा और धान की उपज, नगर से दूरी और भूमि मूल्य, ऊँचाई और तापमान। पहले <b>प्रकीर्ण आरेख (scatter diagram)</b> बनाइए — हर स्थान का एक बिंदु, X क्षैतिज अक्ष पर और Y ऊर्ध्वाधर पर (चित्र 3 में तीन मूल आकृतियाँ)। बिंदु दाईं ओर ऊपर उठें तो संबंध <b>धनात्मक</b>; गिरें तो <b>ऋणात्मक</b>; आकारहीन बादल बनें तो कोई रैखिक संबंध नहीं। <b>सहसंबंध (correlation)</b> इस प्रतिरूप की शक्ति और दिशा को संख्या देता है; <b>प्रतीपगमन (regression)</b> एक कदम आगे जाकर X से Y का पूर्वानुमान करने वाली सर्वोत्तम रेखा खींचता है।</p>"
    }
   },
   {
    "title": {
     "en": "Pearson’s r — fully worked",
     "hi": "पियर्सन r — पूरा हल"
    },
    "body": {
     "en": "<p>Five districts: rainfall X (×100 mm) = 1, 2, 3, 4, 5; rice yield Y (t/ha) = 2, 4, 5, 4, 5. Means: X̄ = 15 ÷ 5 = 3, Ȳ = 20 ÷ 5 = 4.</p><p>dx = X − 3: −2, −1, 0, 1, 2<br>dy = Y − 4: −2, 0, 1, 0, 1<br>dx·dy: 4, 0, 0, 0, 2 → Σdx·dy = <b>6</b><br>dx²: 4, 1, 0, 1, 4 → Σdx² = <b>10</b><br>dy²: 4, 0, 1, 0, 1 → Σdy² = <b>6</b></p><p><b>r = Σdx·dy ÷ √(Σdx² × Σdy²)</b> = 6 ÷ √60 = 6 ÷ 7.746 ≈ <b>0.77</b> — a fairly strong positive correlation. r always lies between −1 (perfect negative) and +1 (perfect positive); 0 means no linear relation. Pearson’s r needs <b>interval or ratio</b> data.</p>",
     "hi": "<p>पाँच ज़िले: वर्षा X (×100 मिमी) = 1, 2, 3, 4, 5; धान उपज Y (टन/हे.) = 2, 4, 5, 4, 5। माध्य: X̄ = 15 ÷ 5 = 3, Ȳ = 20 ÷ 5 = 4।</p><p>dx = X − 3: −2, −1, 0, 1, 2<br>dy = Y − 4: −2, 0, 1, 0, 1<br>dx·dy: 4, 0, 0, 0, 2 → Σdx·dy = <b>6</b><br>dx²: 4, 1, 0, 1, 4 → Σdx² = <b>10</b><br>dy²: 4, 0, 1, 0, 1 → Σdy² = <b>6</b></p><p><b>r = Σdx·dy ÷ √(Σdx² × Σdy²)</b> = 6 ÷ √60 = 6 ÷ 7.746 ≈ <b>0.77</b> — काफ़ी प्रबल धनात्मक सहसंबंध। r सदा −1 (पूर्ण ऋणात्मक) और +1 (पूर्ण धनात्मक) के बीच रहता है; 0 = कोई रैखिक संबंध नहीं। पियर्सन r के लिए <b>अंतराल या अनुपात</b> स्तर के आँकड़े चाहिए।</p>"
    }
   },
   {
    "title": {
     "en": "r², and why correlation is not causation",
     "hi": "r², और सहसंबंध कारण क्यों नहीं है"
    },
    "body": {
     "en": "<p>Square r to get the <b>coefficient of determination</b>: r² = 0.77² ≈ 0.60. It means about <b>60% of the variation in rice yield is explained</b> by rainfall in these districts; the other 40% comes from other factors — irrigation, seed, soil. If r = 0.8, r² = 0.64 (64%). Be careful: a high r does not prove that X <b>causes</b> Y. Ice-cream sales and drowning deaths are correlated because both rise in summer — a third factor (heat) drives both. In geography, always give a physical or social reason before claiming cause.</p>",
     "hi": "<p>r का वर्ग करें तो <b>निर्धारण गुणांक (coefficient of determination)</b> मिलता है: r² = 0.77² ≈ 0.60। अर्थात इन ज़िलों में <b>धान उपज के लगभग 60% परिवर्तन की व्याख्या</b> वर्षा से होती है; शेष 40% अन्य कारकों — सिंचाई, बीज, मिट्टी — से। r = 0.8 हो तो r² = 0.64 (64%)। सावधान: ऊँचा r यह सिद्ध नहीं करता कि X, Y का <b>कारण</b> है। आइसक्रीम की बिक्री और डूबने की घटनाएँ सहसंबद्ध हैं क्योंकि दोनों गर्मी में बढ़ती हैं — तीसरा कारक (गर्मी) दोनों को चलाता है। भूगोल में कारण का दावा करने से पहले हमेशा भौतिक या सामाजिक तर्क दें।</p>"
    }
   },
   {
    "title": {
     "en": "Spearman’s rank correlation — worked",
     "hi": "स्पीयरमैन कोटि सहसंबंध — हल सहित"
    },
    "body": {
     "en": "<p>When data are <b>ranks</b> (ordinal) or very skewed, use <b>Spearman’s ρ = 1 − 6Σd² ÷ n(n² − 1)</b>, where d is the difference between the two ranks of each item.</p><p>Five districts ranked by literacy and by urbanisation:<br>A (1, 2), B (2, 1), C (3, 4), D (4, 3), E (5, 5).<br>d = −1, 1, −1, 1, 0 → d² = 1, 1, 1, 1, 0 → Σd² = <b>4</b>.<br>ρ = 1 − (6 × 4) ÷ [5 × (25 − 1)] = 1 − 24 ÷ 120 = 1 − 0.2 = <b>0.8</b>.</p><p>A strong positive rank correlation: more literate districts tend to be more urbanised. Like r, ρ lies between −1 and +1.</p>",
     "hi": "<p>जब आँकड़े <b>कोटि (ranks)</b> (क्रमसूचक) हों या बहुत विषम हों, तो <b>स्पीयरमैन ρ = 1 − 6Σd² ÷ n(n² − 1)</b> लें, जहाँ d हर इकाई की दो कोटियों का अंतर है।</p><p>साक्षरता और नगरीकरण के अनुसार पाँच ज़िलों की कोटि:<br>A (1, 2), B (2, 1), C (3, 4), D (4, 3), E (5, 5)।<br>d = −1, 1, −1, 1, 0 → d² = 1, 1, 1, 1, 0 → Σd² = <b>4</b>।<br>ρ = 1 − (6 × 4) ÷ [5 × (25 − 1)] = 1 − 24 ÷ 120 = 1 − 0.2 = <b>0.8</b>।</p><p>प्रबल धनात्मक कोटि सहसंबंध: अधिक साक्षर ज़िले अधिक नगरीकृत होते हैं। r की तरह ρ भी −1 और +1 के बीच रहता है।</p>"
    }
   },
   {
    "title": {
     "en": "Regression: the line of best fit — worked",
     "hi": "प्रतीपगमन: सर्वोत्तम रेखा — हल सहित"
    },
    "body": {
     "en": "<p>Regression of Y on X: <b>Y = a + bX</b>, where b (the <b>regression coefficient</b>, slope) is the change in Y for one unit change in X, and a is the intercept. Using the same table: <b>b = Σdx·dy ÷ Σdx²</b> = 6 ÷ 10 = <b>0.6</b>; <b>a = Ȳ − bX̄</b> = 4 − 0.6 × 3 = <b>2.2</b>. So <b>Y = 2.2 + 0.6X</b> (Diagram 1). Prediction: for X = 6 (600 mm), Y = 2.2 + 3.6 = <b>5.8 t/ha</b>. The line always passes through the point of means (3, 4). The vertical gaps between dots and line are <b>residuals</b> (observed − predicted); mapping residuals shows districts doing better or worse than rainfall alone would suggest. The two regression lines (Y on X, X on Y) cross at the means and coincide only when r = ±1.</p>",
     "hi": "<p>X पर Y का प्रतीपगमन: <b>Y = a + bX</b>, जहाँ b (<b>प्रतीपगमन गुणांक</b>, ढाल) X में एक इकाई परिवर्तन पर Y का परिवर्तन है, और a अंतःखंड (intercept) है। उसी सारणी से: <b>b = Σdx·dy ÷ Σdx²</b> = 6 ÷ 10 = <b>0.6</b>; <b>a = Ȳ − bX̄</b> = 4 − 0.6 × 3 = <b>2.2</b>। अतः <b>Y = 2.2 + 0.6X</b> (चित्र 1)। पूर्वानुमान: X = 6 (600 मिमी) पर Y = 2.2 + 3.6 = <b>5.8 टन/हे.</b>। रेखा सदा माध्यों के बिंदु (3, 4) से गुज़रती है। बिंदुओं और रेखा के बीच ऊर्ध्वाधर अंतर <b>अवशिष्ट (residuals)</b> हैं (प्रेक्षित − अनुमानित); इनका मानचित्र दिखाता है कि कौन-से ज़िले केवल वर्षा की अपेक्षा से बेहतर या खराब हैं। दोनों प्रतीपगमन रेखाएँ (X पर Y, Y पर X) माध्यों पर कटती हैं और केवल r = ±1 पर संपाती होती हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Tests of significance — a chi-square example",
     "hi": "सार्थकता परीक्षण — काई-वर्ग उदाहरण"
    },
    "body": {
     "en": "<p>Is a result real or just chance? We start from a <b>null hypothesis H₀</b> — \"no difference / no relation\" — and test it, usually at the <b>0.05 (5%) level</b>. Use the <b>t-test</b> to compare means, especially of small samples (n &lt; 30); <b>chi-square (χ²)</b> to compare observed and expected <b>frequencies</b> of categories; the F-test/ANOVA for variances or several means.</p><p><b>χ² example:</b> 50 villages lie on two soil types of equal area. H₀: villages are spread evenly, so expected = 25 and 25. Observed = 30 on alluvium, 20 on laterite. χ² = Σ(O − E)² ÷ E = (5² ÷ 25) + (5² ÷ 25) = 1 + 1 = <b>2.0</b>. Degrees of freedom = 2 − 1 = 1; the table value at 0.05 is 3.84. Since 2.0 &lt; 3.84, we <b>cannot reject H₀</b> — the preference for alluvium could be chance.</p>",
     "hi": "<p>परिणाम वास्तविक है या संयोग? हम <b>शून्य परिकल्पना H₀</b> — \"कोई अंतर / कोई संबंध नहीं\" — से शुरू करते हैं और उसे प्रायः <b>0.05 (5%) स्तर</b> पर परखते हैं। माध्यों की तुलना, विशेषतः छोटे प्रतिदर्श (n &lt; 30) के लिए, <b>t-परीक्षण</b>; वर्गों की प्रेक्षित और अपेक्षित <b>आवृत्तियों</b> की तुलना के लिए <b>काई-वर्ग (χ²)</b>; प्रसरण या अनेक माध्यों के लिए F-परीक्षण/ANOVA।</p><p><b>χ² उदाहरण:</b> 50 गाँव समान क्षेत्रफल वाली दो मिट्टियों पर हैं। H₀: गाँव समान रूप से फैले हैं, अतः अपेक्षित = 25 और 25। प्रेक्षित = जलोढ़ पर 30, लैटेराइट पर 20। χ² = Σ(O − E)² ÷ E = (5² ÷ 25) + (5² ÷ 25) = 1 + 1 = <b>2.0</b>। स्वातंत्र्य कोटि = 2 − 1 = 1; 0.05 पर सारणी मान 3.84। चूँकि 2.0 &lt; 3.84, हम <b>H₀ अस्वीकार नहीं कर सकते</b> — जलोढ़ की ओर झुकाव संयोग हो सकता है।</p>"
    }
   },
   {
    "title": {
     "en": "Nearest neighbour analysis — worked",
     "hi": "निकटतम पड़ोसी विश्लेषण — हल सहित"
    },
    "body": {
     "en": "<p>Are villages clustered, random or evenly spaced? <b>Nearest neighbour analysis</b> (Clark and Evans, 1954) answers with one number: <b>Rn = 2d̄√(n ÷ A)</b>, where d̄ = mean observed distance from each point to its nearest neighbour, n = number of points, A = area.</p><p><b>Example:</b> 25 villages in 100 km², d̄ = 1.6 km.<br>n ÷ A = 25 ÷ 100 = 0.25; √0.25 = 0.5.<br>Rn = 2 × 1.6 × 0.5 = <b>1.6</b>.</p><p>Another way to see it: the expected mean distance for a random pattern is 0.5 ÷ √(n/A) = 0.5 ÷ 0.5 = 1.0 km, and 1.6 ÷ 1.0 = 1.6. Read the scale in Diagram 2: <b>0 = clustered</b>, <b>1.0 = random</b>, <b>2.15 = perfectly regular</b> (hexagonal). So 1.6 tends towards a regular pattern, common on flat alluvial plains where villages share land evenly.</p>",
     "hi": "<p>गाँव गुच्छित हैं, यादृच्छिक हैं या समान दूरी पर? <b>निकटतम पड़ोसी विश्लेषण</b> (क्लार्क और इवांस, 1954) एक संख्या से उत्तर देता है: <b>Rn = 2d̄√(n ÷ A)</b>, जहाँ d̄ = हर बिंदु से उसके निकटतम पड़ोसी तक की औसत प्रेक्षित दूरी, n = बिंदुओं की संख्या, A = क्षेत्रफल।</p><p><b>उदाहरण:</b> 100 किमी² में 25 गाँव, d̄ = 1.6 किमी।<br>n ÷ A = 25 ÷ 100 = 0.25; √0.25 = 0.5।<br>Rn = 2 × 1.6 × 0.5 = <b>1.6</b>।</p><p>दूसरी दृष्टि: यादृच्छिक प्रतिरूप में अपेक्षित औसत दूरी = 0.5 ÷ √(n/A) = 0.5 ÷ 0.5 = 1.0 किमी, और 1.6 ÷ 1.0 = 1.6। चित्र 2 का पैमाना पढ़ें: <b>0 = गुच्छित</b>, <b>1.0 = यादृच्छिक</b>, <b>2.15 = पूर्ण नियमित</b> (षट्कोणीय)। अतः 1.6 नियमित प्रतिरूप की ओर है, जो समतल जलोढ़ मैदानों में आम है जहाँ गाँव भूमि को समान रूप से बाँटते हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Remember this in the exam",
     "hi": "परीक्षा में यह याद रखें"
    },
    "body": {
     "en": "<p><ul><li>r: −1 to +1, interval/ratio data; r² = explained variation.</li><li>Spearman ρ = 1 − 6Σd²/n(n² − 1) for ranks.</li><li>Y = a + bX; b = slope (regression coefficient); lines meet at (X̄, Ȳ).</li><li>t-test — means of small samples; χ² — observed vs expected frequencies.</li><li>Type I error = rejecting a true H₀.</li><li>Rn = 2d̄√(n/A): 0 clustered, 1 random, 2.15 regular.</li><li>Other spatial tools: mean centre, standard distance, quadrat analysis, Moran’s I (spatial autocorrelation).</li></ul></p>",
     "hi": "<p><ul><li>r: −1 से +1, अंतराल/अनुपात आँकड़े; r² = व्याख्यायित परिवर्तन।</li><li>कोटियों के लिए स्पीयरमैन ρ = 1 − 6Σd²/n(n² − 1)।</li><li>Y = a + bX; b = ढाल (प्रतीपगमन गुणांक); रेखाएँ (X̄, Ȳ) पर मिलती हैं।</li><li>t-परीक्षण — छोटे प्रतिदर्श के माध्य; χ² — प्रेक्षित बनाम अपेक्षित आवृत्ति।</li><li>प्रथम प्रकार की त्रुटि (Type I) = सत्य H₀ को अस्वीकार करना।</li><li>Rn = 2d̄√(n/A): 0 गुच्छित, 1 यादृच्छिक, 2.15 नियमित।</li><li>अन्य स्थानिक साधन: माध्य केंद्र, मानक दूरी, क्वाड्रैट विश्लेषण, मोरान का I (स्थानिक स्वसहसंबंध)।</li></ul></p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Scatter diagram with regression line (worked data)",
     "hi": "प्रतीपगमन रेखा सहित प्रकीर्ण आरेख (हल किए आँकड़े)"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 270\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"60\" y1=\"226\" x2=\"370\" y2=\"226\" class=\"ln\"/><line x1=\"60\" y1=\"226\" x2=\"60\" y2=\"40\" class=\"ln\"/><line x1=\"110\" y1=\"226\" x2=\"110\" y2=\"231\" class=\"ln\"/><text x=\"110\" y=\"243\" class=\"ts\" text-anchor=\"middle\">1</text><line x1=\"160\" y1=\"226\" x2=\"160\" y2=\"231\" class=\"ln\"/><text x=\"160\" y=\"243\" class=\"ts\" text-anchor=\"middle\">2</text><line x1=\"210\" y1=\"226\" x2=\"210\" y2=\"231\" class=\"ln\"/><text x=\"210\" y=\"243\" class=\"ts\" text-anchor=\"middle\">3</text><line x1=\"260\" y1=\"226\" x2=\"260\" y2=\"231\" class=\"ln\"/><text x=\"260\" y=\"243\" class=\"ts\" text-anchor=\"middle\">4</text><line x1=\"310\" y1=\"226\" x2=\"310\" y2=\"231\" class=\"ln\"/><text x=\"310\" y=\"243\" class=\"ts\" text-anchor=\"middle\">5</text><line x1=\"360\" y1=\"226\" x2=\"360\" y2=\"231\" class=\"ln\"/><text x=\"360\" y=\"243\" class=\"ts\" text-anchor=\"middle\">6</text><line x1=\"55\" y1=\"196\" x2=\"60\" y2=\"196\" class=\"ln\"/><text x=\"50\" y=\"200\" class=\"ts\" text-anchor=\"end\">1</text><line x1=\"55\" y1=\"166\" x2=\"60\" y2=\"166\" class=\"ln\"/><text x=\"50\" y=\"170\" class=\"ts\" text-anchor=\"end\">2</text><line x1=\"55\" y1=\"136\" x2=\"60\" y2=\"136\" class=\"ln\"/><text x=\"50\" y=\"140\" class=\"ts\" text-anchor=\"end\">3</text><line x1=\"55\" y1=\"106\" x2=\"60\" y2=\"106\" class=\"ln\"/><text x=\"50\" y=\"110\" class=\"ts\" text-anchor=\"end\">4</text><line x1=\"55\" y1=\"76\" x2=\"60\" y2=\"76\" class=\"ln\"/><text x=\"50\" y=\"80\" class=\"ts\" text-anchor=\"end\">5</text><line x1=\"55\" y1=\"46\" x2=\"60\" y2=\"46\" class=\"ln\"/><text x=\"50\" y=\"50\" class=\"ts\" text-anchor=\"end\">6</text><line x1=\"110\" y1=\"166\" x2=\"110\" y2=\"142\" class=\"dash\"/><line x1=\"160\" y1=\"106\" x2=\"160\" y2=\"123.99999999999999\" class=\"dash\"/><line x1=\"210\" y1=\"76\" x2=\"210\" y2=\"106\" class=\"dash\"/><line x1=\"260\" y1=\"106\" x2=\"260\" y2=\"88\" class=\"dash\"/><line x1=\"310\" y1=\"76\" x2=\"310\" y2=\"70\" class=\"dash\"/><line x1=\"75\" y1=\"154.6\" x2=\"370\" y2=\"48.400000000000006\" class=\"hot\"/><circle cx=\"110\" cy=\"166\" r=\"5\" class=\"F1\"/><circle cx=\"160\" cy=\"106\" r=\"5\" class=\"F1\"/><circle cx=\"210\" cy=\"76\" r=\"5\" class=\"F1\"/><circle cx=\"260\" cy=\"106\" r=\"5\" class=\"F1\"/><circle cx=\"310\" cy=\"76\" r=\"5\" class=\"F1\"/><circle cx=\"210\" cy=\"106\" r=\"6\" class=\"ln\"/><text x=\"216\" y=\"126\" class=\"ts\">(X̄, Ȳ) = (3, 4)</text><text x=\"240\" y=\"53\" class=\"tb\" text-anchor=\"end\">Y = 2.2 + 0.6X</text><text x=\"240\" y=\"67\" class=\"ts\" text-anchor=\"end\">r = 0.77, r² = 0.60</text><text x=\"215\" y=\"262\" class=\"ts\" text-anchor=\"middle\">Rainfall X (×100 mm)</text><text x=\"10\" y=\"30\" class=\"ts\">Rice yield Y (t/ha)</text><text x=\"318\" y=\"91\" class=\"ts\">residual</text></svg>",
    "caption": {
     "en": "The five districts of the worked example. The red line is the least-squares regression of Y on X; dashed segments are residuals; the line passes through the point of means.",
     "hi": "हल किए उदाहरण के पाँच ज़िले। लाल रेखा X पर Y की न्यूनतम-वर्ग प्रतीपगमन रेखा Y = 2.2 + 0.6X है; धराशायी खंड residual (अवशिष्ट) हैं; रेखा माध्यों के बिंदु (3, 4) से गुज़रती है। Rainfall = वर्षा; Rice yield = धान उपज।"
    }
   },
   {
    "title": {
     "en": "Nearest neighbour patterns and the Rn scale",
     "hi": "निकटतम पड़ोसी प्रतिरूप और Rn पैमाना"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"24\" class=\"tb\" text-anchor=\"middle\">Same number of settlements, three patterns</text><rect x=\"15\" y=\"40\" width=\"110\" height=\"110\" rx=\"6\" class=\"f6\"/><circle cx=\"40\" cy=\"65\" r=\"3.5\" class=\"F1\"/><circle cx=\"46\" cy=\"61\" r=\"3.5\" class=\"F1\"/><circle cx=\"44\" cy=\"73\" r=\"3.5\" class=\"F1\"/><circle cx=\"36\" cy=\"71\" r=\"3.5\" class=\"F1\"/><circle cx=\"50\" cy=\"67\" r=\"3.5\" class=\"F1\"/><circle cx=\"42\" cy=\"79\" r=\"3.5\" class=\"F1\"/><circle cx=\"90\" cy=\"115\" r=\"3.5\" class=\"F1\"/><circle cx=\"96\" cy=\"111\" r=\"3.5\" class=\"F1\"/><circle cx=\"86\" cy=\"121\" r=\"3.5\" class=\"F1\"/><circle cx=\"100\" cy=\"123\" r=\"3.5\" class=\"F1\"/><circle cx=\"92\" cy=\"127\" r=\"3.5\" class=\"F1\"/><circle cx=\"82\" cy=\"113\" r=\"3.5\" class=\"F1\"/><circle cx=\"48\" cy=\"75\" r=\"3.5\" class=\"F1\"/><text x=\"70\" y=\"168\" class=\"tb\" text-anchor=\"middle\">Clustered</text><text x=\"70\" y=\"182\" class=\"ts\" text-anchor=\"middle\">Rn near 0</text><rect x=\"145\" y=\"40\" width=\"110\" height=\"110\" rx=\"6\" class=\"f6\"/><circle cx=\"162\" cy=\"63\" r=\"3.5\" class=\"F1\"/><circle cx=\"220\" cy=\"55\" r=\"3.5\" class=\"F1\"/><circle cx=\"190\" cy=\"75\" r=\"3.5\" class=\"F1\"/><circle cx=\"238\" cy=\"85\" r=\"3.5\" class=\"F1\"/><circle cx=\"170\" cy=\"100\" r=\"3.5\" class=\"F1\"/><circle cx=\"210\" cy=\"97\" r=\"3.5\" class=\"F1\"/><circle cx=\"185\" cy=\"123\" r=\"3.5\" class=\"F1\"/><circle cx=\"230\" cy=\"120\" r=\"3.5\" class=\"F1\"/><circle cx=\"160\" cy=\"135\" r=\"3.5\" class=\"F1\"/><circle cx=\"205\" cy=\"137\" r=\"3.5\" class=\"F1\"/><circle cx=\"242\" cy=\"140\" r=\"3.5\" class=\"F1\"/><circle cx=\"178\" cy=\"53\" r=\"3.5\" class=\"F1\"/><circle cx=\"216\" cy=\"75\" r=\"3.5\" class=\"F1\"/><text x=\"200\" y=\"168\" class=\"tb\" text-anchor=\"middle\">Random</text><text x=\"200\" y=\"182\" class=\"ts\" text-anchor=\"middle\">Rn ≈ 1.0</text><rect x=\"275\" y=\"40\" width=\"110\" height=\"110\" rx=\"6\" class=\"f6\"/><circle cx=\"290\" cy=\"57\" r=\"3.5\" class=\"F1\"/><circle cx=\"310\" cy=\"57\" r=\"3.5\" class=\"F1\"/><circle cx=\"330\" cy=\"57\" r=\"3.5\" class=\"F1\"/><circle cx=\"350\" cy=\"57\" r=\"3.5\" class=\"F1\"/><circle cx=\"370\" cy=\"57\" r=\"3.5\" class=\"F1\"/><circle cx=\"300\" cy=\"76\" r=\"3.5\" class=\"F1\"/><circle cx=\"320\" cy=\"76\" r=\"3.5\" class=\"F1\"/><circle cx=\"340\" cy=\"76\" r=\"3.5\" class=\"F1\"/><circle cx=\"360\" cy=\"76\" r=\"3.5\" class=\"F1\"/><circle cx=\"290\" cy=\"95\" r=\"3.5\" class=\"F1\"/><circle cx=\"310\" cy=\"95\" r=\"3.5\" class=\"F1\"/><circle cx=\"330\" cy=\"95\" r=\"3.5\" class=\"F1\"/><circle cx=\"350\" cy=\"95\" r=\"3.5\" class=\"F1\"/><circle cx=\"370\" cy=\"95\" r=\"3.5\" class=\"F1\"/><circle cx=\"300\" cy=\"114\" r=\"3.5\" class=\"F1\"/><circle cx=\"320\" cy=\"114\" r=\"3.5\" class=\"F1\"/><circle cx=\"340\" cy=\"114\" r=\"3.5\" class=\"F1\"/><circle cx=\"360\" cy=\"114\" r=\"3.5\" class=\"F1\"/><circle cx=\"290\" cy=\"133\" r=\"3.5\" class=\"F1\"/><circle cx=\"310\" cy=\"133\" r=\"3.5\" class=\"F1\"/><circle cx=\"330\" cy=\"133\" r=\"3.5\" class=\"F1\"/><circle cx=\"350\" cy=\"133\" r=\"3.5\" class=\"F1\"/><circle cx=\"370\" cy=\"133\" r=\"3.5\" class=\"F1\"/><text x=\"330\" y=\"168\" class=\"tb\" text-anchor=\"middle\">Regular</text><text x=\"330\" y=\"182\" class=\"ts\" text-anchor=\"middle\">Rn up to 2.15</text><line x1=\"30\" y1=\"214\" x2=\"370\" y2=\"214\" class=\"ln\"/><line x1=\"30\" y1=\"208\" x2=\"30\" y2=\"220\" class=\"ln\"/><text x=\"40\" y=\"238\" class=\"ts\">clustered 0</text><line x1=\"188\" y1=\"208\" x2=\"188\" y2=\"220\" class=\"ln\"/><text x=\"188\" y=\"238\" class=\"ts\" text-anchor=\"middle\">random 1.0</text><line x1=\"369.7\" y1=\"208\" x2=\"369.7\" y2=\"220\" class=\"ln\"/><text x=\"352\" y=\"238\" class=\"ts\" text-anchor=\"end\">regular 2.15</text><circle cx=\"282.8\" cy=\"214\" r=\"5\" class=\"F4\"/><text x=\"282.8\" y=\"202\" class=\"ts\" text-anchor=\"middle\">worked 1.6</text></svg>",
    "caption": {
     "en": "Rn = 2d̄√(n/A). The red dot marks the worked example (Rn = 1.6), which tends towards a regular pattern.",
     "hi": "Rn = 2d̄√(n/A)। Clustered (गुच्छित) — Rn शून्य के पास; Random (यादृच्छिक) — Rn ≈ 1.0; Regular (नियमित, षट्कोणीय) — अधिकतम 2.15। लाल बिंदु हल किया उदाहरण (Rn = 1.6) है, जो नियमित प्रतिरूप की ओर झुका है।"
    }
   },
   {
    "title": {
     "en": "Three kinds of correlation",
     "hi": "सहसंबंध के तीन प्रकार"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"15\" y=\"40\" width=\"110\" height=\"100\" rx=\"6\" class=\"f6\"/><line x1=\"25\" y1=\"130\" x2=\"115\" y2=\"130\" class=\"ln2\"/><line x1=\"25\" y1=\"130\" x2=\"25\" y2=\"50\" class=\"ln2\"/><circle cx=\"33\" cy=\"120\" r=\"3\" class=\"F1\"/><circle cx=\"45\" cy=\"108\" r=\"3\" class=\"F1\"/><circle cx=\"59\" cy=\"98\" r=\"3\" class=\"F1\"/><circle cx=\"71\" cy=\"84\" r=\"3\" class=\"F1\"/><circle cx=\"83\" cy=\"74\" r=\"3\" class=\"F1\"/><circle cx=\"95\" cy=\"60\" r=\"3\" class=\"F1\"/><circle cx=\"107\" cy=\"52\" r=\"3\" class=\"F1\"/><text x=\"70\" y=\"158\" class=\"tb\" text-anchor=\"middle\">r = +1 (positive)</text><rect x=\"145\" y=\"40\" width=\"110\" height=\"100\" rx=\"6\" class=\"f6\"/><line x1=\"155\" y1=\"130\" x2=\"245\" y2=\"130\" class=\"ln2\"/><line x1=\"155\" y1=\"130\" x2=\"155\" y2=\"50\" class=\"ln2\"/><circle cx=\"165\" cy=\"80\" r=\"3\" class=\"F1\"/><circle cx=\"175\" cy=\"115\" r=\"3\" class=\"F1\"/><circle cx=\"185\" cy=\"60\" r=\"3\" class=\"F1\"/><circle cx=\"197\" cy=\"95\" r=\"3\" class=\"F1\"/><circle cx=\"210\" cy=\"70\" r=\"3\" class=\"F1\"/><circle cx=\"221\" cy=\"110\" r=\"3\" class=\"F1\"/><circle cx=\"233\" cy=\"85\" r=\"3\" class=\"F1\"/><circle cx=\"239\" cy=\"58\" r=\"3\" class=\"F1\"/><text x=\"200\" y=\"158\" class=\"tb\" text-anchor=\"middle\">r ≈ 0 (none)</text><rect x=\"275\" y=\"40\" width=\"110\" height=\"100\" rx=\"6\" class=\"f6\"/><line x1=\"285\" y1=\"130\" x2=\"375\" y2=\"130\" class=\"ln2\"/><line x1=\"285\" y1=\"130\" x2=\"285\" y2=\"50\" class=\"ln2\"/><circle cx=\"293\" cy=\"54\" r=\"3\" class=\"F1\"/><circle cx=\"305\" cy=\"64\" r=\"3\" class=\"F1\"/><circle cx=\"317\" cy=\"72\" r=\"3\" class=\"F1\"/><circle cx=\"331\" cy=\"86\" r=\"3\" class=\"F1\"/><circle cx=\"343\" cy=\"96\" r=\"3\" class=\"F1\"/><circle cx=\"355\" cy=\"108\" r=\"3\" class=\"F1\"/><circle cx=\"367\" cy=\"120\" r=\"3\" class=\"F1\"/><text x=\"330\" y=\"158\" class=\"tb\" text-anchor=\"middle\">r = −1 (negative)</text><text x=\"70\" y=\"174\" class=\"ts\" text-anchor=\"middle\">rainfall – crop yield</text><text x=\"330\" y=\"174\" class=\"ts\" text-anchor=\"middle\">altitude – temperature</text></svg>",
    "caption": {
     "en": "Positive: both rise together. None: no linear pattern. Negative: one rises as the other falls (temperature falls with altitude).",
     "hi": "धनात्मक (positive): दोनों साथ बढ़ते हैं (वर्षा–फसल उपज)। शून्य (none): कोई रैखिक प्रतिरूप नहीं। ऋणात्मक (negative): एक बढ़े तो दूसरा घटे (ऊँचाई बढ़ने पर तापमान घटता है)।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "r = 0 means no LINEAR relation; a curved relation can still exist.",
    "hi": "r = 0 का अर्थ कोई रैखिक संबंध नहीं; वक्र संबंध फिर भी हो सकता है।"
   },
   {
    "en": "r² (not r) gives the proportion of variation explained; r = 0.8 explains 64%, not 80%.",
    "hi": "व्याख्यायित परिवर्तन का अनुपात r² देता है, r नहीं; r = 0.8 = 64%, 80% नहीं।"
   },
   {
    "en": "Rn = 2.15, not 2, is the maximum (perfectly regular) value.",
    "hi": "Rn का अधिकतम (पूर्ण नियमित) मान 2.15 है, 2 नहीं।"
   },
   {
    "en": "Chi-square is for frequencies (counts), not for comparing two means — that is the t-test.",
    "hi": "काई-वर्ग आवृत्तियों (गिनती) के लिए है, दो माध्यों की तुलना के लिए नहीं — वह t-परीक्षण है।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "r = 0.9. What is r²?",
     "hi": "r = 0.9। r² क्या है?"
    },
    "a": {
     "en": "0.81 — 81% of variation explained.",
     "hi": "0.81 — 81% परिवर्तन व्याख्यायित।"
    }
   },
   {
    "q": {
     "en": "n = 6, Σd² = 14. Spearman ρ?",
     "hi": "n = 6, Σd² = 14। स्पीयरमैन ρ?"
    },
    "a": {
     "en": "1 − 84/210 = 0.6.",
     "hi": "1 − 84/210 = 0.6।"
    }
   },
   {
    "q": {
     "en": "Y = 10 + 2X. Predict Y for X = 7.",
     "hi": "Y = 10 + 2X। X = 7 पर Y?"
    },
    "a": {
     "en": "24.",
     "hi": "24।"
    }
   },
   {
    "q": {
     "en": "d̄ = 1 km, n = 16, A = 64 km². Rn?",
     "hi": "d̄ = 1 किमी, n = 16, A = 64 किमी²। Rn?"
    },
    "a": {
     "en": "2 × 1 × √0.25 = 1.0 — random.",
     "hi": "2 × 1 × √0.25 = 1.0 — यादृच्छिक।"
    }
   },
   {
    "q": {
     "en": "Which test compares observed and expected frequencies?",
     "hi": "कौन-सा परीक्षण प्रेक्षित और अपेक्षित आवृत्तियों की तुलना करता है?"
    },
    "a": {
     "en": "Chi-square (χ²).",
     "hi": "काई-वर्ग (χ²)।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.extra, {
 "g9-t9": {
  "level": 1,
  "minutes": 30,
  "before": {
   "en": "Think of any small survey you have seen — a census enumerator, an exit poll. Who was asked, and why only them?",
   "hi": "कोई छोटा सर्वेक्षण याद करें — जनगणना कर्मी, एग्ज़िट पोल। किससे पूछा गया, और केवल उन्हीं से क्यों?"
  },
  "goals": [
   {
    "en": "List the steps of a research project in the correct order.",
    "hi": "शोध परियोजना के चरण सही क्रम में बताना।"
   },
   {
    "en": "Distinguish primary from secondary data and questionnaire from schedule.",
    "hi": "प्राथमिक और द्वितीयक आँकड़ों तथा प्रश्नावली और अनुसूची में अंतर करना।"
   },
   {
    "en": "Classify sampling methods and calculate systematic and stratified samples.",
    "hi": "प्रतिचयन विधियों को वर्गीकृत करना और क्रमबद्ध व स्तरीकृत प्रतिदर्श की गणना करना।"
   },
   {
    "en": "Name the four levels of measurement and the two types of hypothesis-testing error.",
    "hi": "मापन के चार स्तर और परिकल्पना परीक्षण की दो त्रुटियाँ बताना।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Research is an organised question",
     "hi": "शोध एक व्यवस्थित प्रश्न है"
    },
    "body": {
     "en": "<p>Research begins with curiosity — \"why are farmers in Bundelkhand leaving villages?\" — but it becomes research only when the question is answered <b>systematically</b>. Look at Diagram 1. The sequence is: <b>identify the problem → review literature → set objectives and hypotheses → research design → data collection → processing and analysis → interpretation and testing → report writing</b>. A <b>hypothesis</b> is a testable statement, e.g. \"out-migration is higher from villages with lower irrigation\". Two broad approaches exist: <b>inductive</b> (from observations to a general idea, as in classical field geography) and <b>deductive</b> (from a theory to a hypothesis to testing, as in the quantitative school).</p>",
     "hi": "<p>शोध जिज्ञासा से शुरू होता है — \"बुंदेलखंड के किसान गाँव क्यों छोड़ रहे हैं?\" — पर शोध तभी बनता है जब प्रश्न का उत्तर <b>व्यवस्थित ढंग</b> से खोजा जाए। चित्र 1 देखिए। क्रम है: <b>समस्या की पहचान → साहित्य समीक्षा → उद्देश्य और परिकल्पनाएँ → शोध अभिकल्प → आँकड़ा संग्रह → संसाधन और विश्लेषण → व्याख्या और परीक्षण → प्रतिवेदन लेखन</b>। <b>परिकल्पना (hypothesis)</b> एक परीक्षण-योग्य कथन है, जैसे \"कम सिंचाई वाले गाँवों से बाह्य प्रवास अधिक है\"। दो व्यापक उपागम हैं: <b>आगमनात्मक (inductive)</b> (प्रेक्षणों से सामान्य विचार, जैसे शास्त्रीय क्षेत्रीय भूगोल में) और <b>निगमनात्मक (deductive)</b> (सिद्धांत से परिकल्पना और परीक्षण, जैसे मात्रात्मक संप्रदाय में)।</p>"
    }
   },
   {
    "title": {
     "en": "Where data come from",
     "hi": "आँकड़े कहाँ से आते हैं"
    },
    "body": {
     "en": "<p><b>Primary data</b> are collected first-hand by the researcher: field observation, measurement, GPS survey, interviews, focus groups, and forms. A <b>questionnaire</b> is filled in by the <b>respondent</b> himself; a <b>schedule</b> is filled in by the <b>enumerator</b> while asking the questions — better where literacy is low. Before the main survey, a <b>pilot survey</b> tests the form. <b>Secondary data</b> are already collected by others: Census of India, NSSO/NSO reports, IMD records, district gazetteers, toposheets, satellite archives. Remember: Census data are primary for the Census office but <b>secondary</b> for a researcher who uses them.</p>",
     "hi": "<p><b>प्राथमिक आँकड़े</b> शोधकर्ता स्वयं एकत्र करता है: क्षेत्रीय प्रेक्षण, मापन, GPS सर्वेक्षण, साक्षात्कार, केंद्रित समूह चर्चा और प्रपत्र। <b>प्रश्नावली (questionnaire)</b> <b>उत्तरदाता</b> स्वयं भरता है; <b>अनुसूची (schedule)</b> <b>प्रगणक</b> प्रश्न पूछते हुए भरता है — कम साक्षरता वाले क्षेत्रों में बेहतर। मुख्य सर्वेक्षण से पहले <b>प्रायोगिक (pilot) सर्वेक्षण</b> प्रपत्र को परखता है। <b>द्वितीयक आँकड़े</b> दूसरों द्वारा पहले से एकत्र होते हैं: भारत की जनगणना, NSSO/NSO प्रतिवेदन, IMD अभिलेख, ज़िला गज़ेटियर, टोपोशीट, उपग्रह संग्रह। याद रखें: जनगणना आँकड़े जनगणना कार्यालय के लिए प्राथमिक पर उनका उपयोग करने वाले शोधकर्ता के लिए <b>द्वितीयक</b> हैं।</p>"
    }
   },
   {
    "title": {
     "en": "Four levels of measurement",
     "hi": "मापन के चार स्तर"
    },
    "body": {
     "en": "<p>S.S. Stevens gave four levels, each allowing more mathematics than the last:<ul><li><b>Nominal</b> — names or categories with no order: soil type, religion, land-use class. Only counting and the mode.</li><li><b>Ordinal</b> — ranks: city size rank, \"high/medium/low\" erosion. Median and Spearman’s ρ.</li><li><b>Interval</b> — equal steps but <b>no true zero</b>: temperature in °C (20 °C is not \"twice as hot\" as 10 °C).</li><li><b>Ratio</b> — equal steps and a <b>true zero</b>: rainfall, population, distance (200 mm is twice 100 mm).</li></ul>The level decides the statistic: Pearson’s r needs interval or ratio data.</p>",
     "hi": "<p>एस.एस. स्टीवंस ने चार स्तर दिए, हर अगला स्तर अधिक गणित की अनुमति देता है:<ul><li><b>नामिक (nominal)</b> — बिना क्रम के नाम या वर्ग: मिट्टी प्रकार, धर्म, भूमि-उपयोग वर्ग। केवल गिनती और बहुलक।</li><li><b>क्रमसूचक (ordinal)</b> — कोटियाँ: नगर आकार कोटि, \"उच्च/मध्यम/निम्न\" अपरदन। माध्यिका और स्पीयरमैन ρ।</li><li><b>अंतराल (interval)</b> — समान अंतर पर <b>वास्तविक शून्य नहीं</b>: °C में तापमान (20 °C, 10 °C से \"दोगुना गर्म\" नहीं)।</li><li><b>अनुपात (ratio)</b> — समान अंतर और <b>वास्तविक शून्य</b>: वर्षा, जनसंख्या, दूरी (200 मिमी, 100 मिमी का दोगुना है)।</li></ul>स्तर ही सांख्यिकी तय करता है: पियर्सन r के लिए अंतराल या अनुपात आँकड़े चाहिए।</p>"
    }
   },
   {
    "title": {
     "en": "Why sample, and probability sampling",
     "hi": "प्रतिचयन क्यों, और प्रायिकता प्रतिचयन"
    },
    "body": {
     "en": "<p>Interviewing all 2 lakh households of a district is costly and slow, so we study a <b>sample</b> and generalise to the <b>population</b>. In <b>probability sampling</b> every unit has a known chance of selection (Diagram 2):<ul><li><b>Simple random</b> — lottery or random-number table; every unit has an equal chance.</li><li><b>Systematic</b> — every k-th unit after a random start.</li><li><b>Stratified</b> — divide the population into <b>homogeneous strata</b> (farm size, caste, altitude zone), then sample randomly within each.</li><li><b>Cluster</b> — randomly choose whole groups (villages) and study everyone in them.</li><li><b>Multistage</b> — state → district → block → village → household.</li></ul></p>",
     "hi": "<p>किसी ज़िले के सभी 2 लाख परिवारों का साक्षात्कार महँगा और धीमा है, इसलिए हम <b>प्रतिदर्श (sample)</b> का अध्ययन करके <b>समष्टि (population)</b> पर सामान्यीकरण करते हैं। <b>प्रायिकता प्रतिचयन</b> में हर इकाई के चुने जाने की ज्ञात संभावना होती है (चित्र 2):<ul><li><b>सरल यादृच्छिक</b> — लॉटरी या यादृच्छिक संख्या सारणी; हर इकाई की समान संभावना।</li><li><b>क्रमबद्ध (systematic)</b> — यादृच्छिक आरंभ के बाद हर k-वीं इकाई।</li><li><b>स्तरीकृत (stratified)</b> — समष्टि को <b>समरूप स्तरों</b> (जोत आकार, जाति, ऊँचाई क्षेत्र) में बाँटकर हर स्तर में यादृच्छिक चयन।</li><li><b>गुच्छ (cluster)</b> — पूरे समूह (गाँव) यादृच्छिक चुनकर उनमें सभी का अध्ययन।</li><li><b>बहुचरणीय</b> — राज्य → ज़िला → प्रखंड → गाँव → परिवार।</li></ul></p>"
    }
   },
   {
    "title": {
     "en": "Worked sample calculations",
     "hi": "प्रतिदर्श की गणना — हल सहित"
    },
    "body": {
     "en": "<p><b>Systematic:</b> a village list has N = 500 households and you need n = 50. Sampling interval k = N ÷ n = 500 ÷ 50 = <b>10</b>. Pick a random start between 1 and 10, say 7; then take households 7, 17, 27, 37 … up to 497 — exactly 50.</p><p><b>Proportional stratified:</b> the same 500 households are 300 marginal, 150 small and 50 large farmers. Sampling fraction = 50 ÷ 500 = 10%. So take 300 × 0.1 = <b>30</b> marginal, 150 × 0.1 = <b>15</b> small and 50 × 0.1 = <b>5</b> large households, chosen randomly within each group. Check: 30 + 15 + 5 = 50. Stratifying guarantees that the small group of large farmers is not missed by chance.</p>",
     "hi": "<p><b>क्रमबद्ध:</b> गाँव की सूची में N = 500 परिवार हैं और n = 50 चाहिए। प्रतिचयन अंतराल k = N ÷ n = 500 ÷ 50 = <b>10</b>। 1 से 10 के बीच यादृच्छिक आरंभ लें, मान लें 7; फिर परिवार 7, 17, 27, 37 … 497 तक — ठीक 50।</p><p><b>आनुपातिक स्तरीकृत:</b> वही 500 परिवार — 300 सीमांत, 150 लघु और 50 बड़े किसान। प्रतिचयन अंश = 50 ÷ 500 = 10%। अतः 300 × 0.1 = <b>30</b> सीमांत, 150 × 0.1 = <b>15</b> लघु और 50 × 0.1 = <b>5</b> बड़े परिवार, हर समूह में यादृच्छिक रूप से। जाँच: 30 + 15 + 5 = 50। स्तरीकरण यह सुनिश्चित करता है कि बड़े किसानों का छोटा समूह संयोग से छूट न जाए।</p>"
    }
   },
   {
    "title": {
     "en": "Non-probability and spatial sampling",
     "hi": "अप्रायिकता और स्थानिक प्रतिचयन"
    },
    "body": {
     "en": "<p>In <b>non-probability sampling</b>, chance is not controlled: <b>purposive/judgement</b> (researcher picks typical cases), <b>quota</b> (fixed numbers from each group, chosen conveniently), <b>convenience</b> (whoever is available) and <b>snowball</b> (each respondent refers others — useful for hidden groups such as seasonal migrants). These are quick but results cannot be generalised with known error. Geographers also sample <b>space</b> itself (Diagram 3): <b>point</b> sampling (random points on a land-use map), <b>line</b> sampling (transects across a valley) and <b>area</b> sampling (quadrats in a forest), each done randomly, systematically or stratified.</p>",
     "hi": "<p><b>अप्रायिकता प्रतिचयन</b> में संयोग नियंत्रित नहीं होता: <b>सोद्देश्य/निर्णयात्मक</b> (शोधकर्ता विशिष्ट उदाहरण चुनता है), <b>कोटा</b> (हर समूह से निश्चित संख्या, सुविधा से चुनी), <b>सुविधाजनक</b> (जो उपलब्ध हो) और <b>स्नोबॉल</b> (हर उत्तरदाता दूसरों को बताता है — मौसमी प्रवासियों जैसे छिपे समूहों के लिए उपयोगी)। ये त्वरित हैं पर इनके परिणामों का ज्ञात त्रुटि के साथ सामान्यीकरण नहीं हो सकता। भूगोलवेत्ता <b>स्थान</b> का भी प्रतिचयन करते हैं (चित्र 3): <b>बिंदु</b> प्रतिचयन (भूमि-उपयोग मानचित्र पर यादृच्छिक बिंदु), <b>रेखा</b> प्रतिचयन (घाटी के आर-पार अनुप्रस्थ रेखाएँ, transect) और <b>क्षेत्र</b> प्रतिचयन (वन में क्वाड्रैट), हर एक यादृच्छिक, क्रमबद्ध या स्तरीकृत।</p>"
    }
   },
   {
    "title": {
     "en": "Hypothesis errors and the exam summary",
     "hi": "परिकल्पना त्रुटियाँ और परीक्षा सार"
    },
    "body": {
     "en": "<p>When testing H₀, two mistakes are possible. <b>Type I error</b>: rejecting H₀ when it is actually true (a false alarm). <b>Type II error</b>: accepting H₀ when it is actually false (a missed effect). The significance level (e.g. 0.05) is the risk of a Type I error we are willing to take. <b>Summary:</b> research steps start with the problem and end with the report; questionnaire — respondent, schedule — enumerator; Census = secondary for researchers; nominal–ordinal–interval–ratio; stratified = homogeneous strata; snowball, quota, purposive, convenience = non-probability; point–line–area spatial sampling.</p>",
     "hi": "<p>H₀ परखते समय दो गलतियाँ संभव हैं। <b>प्रथम प्रकार की त्रुटि (Type I)</b>: H₀ सत्य होने पर भी उसे अस्वीकार करना (झूठी चेतावनी)। <b>द्वितीय प्रकार की त्रुटि (Type II)</b>: H₀ असत्य होने पर भी उसे स्वीकार करना (प्रभाव छूट जाना)। सार्थकता स्तर (जैसे 0.05) वह जोखिम है जो हम Type I त्रुटि के लिए स्वीकार करते हैं। <b>सार:</b> शोध चरण समस्या से शुरू होकर प्रतिवेदन पर समाप्त; प्रश्नावली — उत्तरदाता, अनुसूची — प्रगणक; जनगणना = शोधकर्ता के लिए द्वितीयक; नामिक–क्रमसूचक–अंतराल–अनुपात; स्तरीकृत = समरूप स्तर; स्नोबॉल, कोटा, सोद्देश्य, सुविधाजनक = अप्रायिकता; बिंदु–रेखा–क्षेत्र स्थानिक प्रतिचयन।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Steps of a research project",
     "hi": "शोध परियोजना के चरण"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"40\" width=\"82\" height=\"50\" rx=\"6\" class=\"f1\"/><text x=\"53\" y=\"62\" class=\"tb\" text-anchor=\"middle\">1. Identify</text><text x=\"53\" y=\"76\" class=\"ts\" text-anchor=\"middle\">the problem</text><rect x=\"110\" y=\"40\" width=\"82\" height=\"50\" rx=\"6\" class=\"f1\"/><text x=\"151\" y=\"62\" class=\"tb\" text-anchor=\"middle\">2. Review</text><text x=\"151\" y=\"76\" class=\"ts\" text-anchor=\"middle\">literature</text><rect x=\"208\" y=\"40\" width=\"82\" height=\"50\" rx=\"6\" class=\"f2\"/><text x=\"249\" y=\"62\" class=\"tb\" text-anchor=\"middle\">3. Objectives</text><text x=\"249\" y=\"76\" class=\"ts\" text-anchor=\"middle\">&amp; hypotheses</text><rect x=\"306\" y=\"40\" width=\"82\" height=\"50\" rx=\"6\" class=\"f2\"/><text x=\"347\" y=\"62\" class=\"tb\" text-anchor=\"middle\">4. Research</text><text x=\"347\" y=\"76\" class=\"ts\" text-anchor=\"middle\">design</text><rect x=\"12\" y=\"140\" width=\"82\" height=\"50\" rx=\"6\" class=\"f4\"/><text x=\"53\" y=\"162\" class=\"tb\" text-anchor=\"middle\">8. Report</text><text x=\"53\" y=\"176\" class=\"ts\" text-anchor=\"middle\">writing</text><rect x=\"110\" y=\"140\" width=\"82\" height=\"50\" rx=\"6\" class=\"f4\"/><text x=\"151\" y=\"162\" class=\"tb\" text-anchor=\"middle\">7. Interpret,</text><text x=\"151\" y=\"176\" class=\"ts\" text-anchor=\"middle\">test H₀</text><rect x=\"208\" y=\"140\" width=\"82\" height=\"50\" rx=\"6\" class=\"f3\"/><text x=\"249\" y=\"162\" class=\"tb\" text-anchor=\"middle\">6. Process &amp;</text><text x=\"249\" y=\"176\" class=\"ts\" text-anchor=\"middle\">analyse</text><rect x=\"306\" y=\"140\" width=\"82\" height=\"50\" rx=\"6\" class=\"f3\"/><text x=\"347\" y=\"162\" class=\"tb\" text-anchor=\"middle\">5. Collect</text><text x=\"347\" y=\"176\" class=\"ts\" text-anchor=\"middle\">data</text><line x1=\"94\" y1=\"65\" x2=\"108\" y2=\"65\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"192\" y1=\"65\" x2=\"206\" y2=\"65\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"290\" y1=\"65\" x2=\"304\" y2=\"65\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"108\" y1=\"165\" x2=\"96\" y2=\"165\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"206\" y1=\"165\" x2=\"194\" y2=\"165\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"304\" y1=\"165\" x2=\"292\" y2=\"165\" class=\"ln\" marker-end=\"url(#arr)\"/><path d=\"M 335 90 L 335 136\" class=\"ln\" marker-end=\"url(#arr)\"/><text x=\"200\" y=\"24\" class=\"tt\" text-anchor=\"middle\">From question to report</text><text x=\"200\" y=\"212\" class=\"ts\" text-anchor=\"middle\">read the top row left → right, then the bottom row right → left</text></svg>",
    "caption": {
     "en": "The standard sequence: problem → literature → objectives and hypotheses → design → data collection → processing/analysis → interpretation and testing → report.",
     "hi": "मानक क्रम: समस्या की पहचान → साहित्य समीक्षा → उद्देश्य व परिकल्पनाएँ → शोध अभिकल्प → आँकड़ा संग्रह → संसाधन/विश्लेषण → व्याख्या व परिकल्पना परीक्षण (test H₀) → प्रतिवेदन लेखन। ऊपरी पंक्ति बाएँ से दाएँ, फिर निचली पंक्ति दाएँ से बाएँ पढ़ें।"
    }
   },
   {
    "title": {
     "en": "Four probability sampling designs",
     "hi": "चार प्रायिकता प्रतिचयन अभिकल्प"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"24\" class=\"tb\" text-anchor=\"middle\">Population of 36 units; red = selected</text><rect x=\"10\" y=\"40\" width=\"86\" height=\"86\" rx=\"4\" class=\"f6\"/><circle cx=\"18\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"32\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"46\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"60\" cy=\"48\" r=\"4.5\" class=\"F4\"/><circle cx=\"74\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"88\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"18\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"32\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"46\" cy=\"62\" r=\"4.5\" class=\"F4\"/><circle cx=\"60\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"74\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"88\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"18\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"32\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"46\" cy=\"76\" r=\"4.5\" class=\"F4\"/><circle cx=\"60\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"74\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"88\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"18\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"32\" cy=\"90\" r=\"4.5\" class=\"F4\"/><circle cx=\"46\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"60\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"74\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"88\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"18\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"32\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"46\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"60\" cy=\"104\" r=\"4.5\" class=\"F4\"/><circle cx=\"74\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"88\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"18\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"32\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"46\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"60\" cy=\"118\" r=\"4.5\" class=\"F4\"/><circle cx=\"74\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"88\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><text x=\"53\" y=\"142\" class=\"tb\" text-anchor=\"middle\">Simple random</text><rect x=\"108\" y=\"40\" width=\"86\" height=\"86\" rx=\"4\" class=\"f6\"/><circle cx=\"116\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"130\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"144\" cy=\"48\" r=\"4.5\" class=\"F4\"/><circle cx=\"158\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"172\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"186\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"116\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"130\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"144\" cy=\"62\" r=\"4.5\" class=\"F4\"/><circle cx=\"158\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"172\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"186\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"116\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"130\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"144\" cy=\"76\" r=\"4.5\" class=\"F4\"/><circle cx=\"158\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"172\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"186\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"116\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"130\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"144\" cy=\"90\" r=\"4.5\" class=\"F4\"/><circle cx=\"158\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"172\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"186\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"116\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"130\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"144\" cy=\"104\" r=\"4.5\" class=\"F4\"/><circle cx=\"158\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"172\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"186\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"116\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"130\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"144\" cy=\"118\" r=\"4.5\" class=\"F4\"/><circle cx=\"158\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"172\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"186\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><text x=\"151\" y=\"142\" class=\"tb\" text-anchor=\"middle\">Systematic</text><rect x=\"206\" y=\"40\" width=\"86\" height=\"86\" rx=\"4\" class=\"f6\"/><rect x=\"206\" y=\"40\" width=\"86\" height=\"28\" class=\"f2\"/><rect x=\"206\" y=\"68\" width=\"86\" height=\"30\" class=\"f3\"/><rect x=\"206\" y=\"98\" width=\"86\" height=\"28\" class=\"f4\"/><circle cx=\"214\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"228\" cy=\"48\" r=\"4.5\" class=\"F4\"/><circle cx=\"242\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"256\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"270\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"284\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"214\" cy=\"62\" r=\"4.5\" class=\"F4\"/><circle cx=\"228\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"242\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"256\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"270\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"284\" cy=\"62\" r=\"4.5\" class=\"F4\"/><circle cx=\"214\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"228\" cy=\"76\" r=\"4.5\" class=\"F4\"/><circle cx=\"242\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"256\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"270\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"284\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"214\" cy=\"90\" r=\"4.5\" class=\"F4\"/><circle cx=\"228\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"242\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"256\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"270\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"284\" cy=\"90\" r=\"4.5\" class=\"F4\"/><circle cx=\"214\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"228\" cy=\"104\" r=\"4.5\" class=\"F4\"/><circle cx=\"242\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"256\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"270\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"284\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"214\" cy=\"118\" r=\"4.5\" class=\"F4\"/><circle cx=\"228\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"242\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"256\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"270\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"284\" cy=\"118\" r=\"4.5\" class=\"F4\"/><text x=\"249\" y=\"142\" class=\"tb\" text-anchor=\"middle\">Stratified</text><rect x=\"304\" y=\"40\" width=\"86\" height=\"86\" rx=\"4\" class=\"f6\"/><circle cx=\"312\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"326\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"340\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"354\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"368\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"382\" cy=\"48\" r=\"2.5\" class=\"ln2\"/><circle cx=\"312\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"326\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"340\" cy=\"62\" r=\"4.5\" class=\"F4\"/><circle cx=\"354\" cy=\"62\" r=\"4.5\" class=\"F4\"/><circle cx=\"368\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"382\" cy=\"62\" r=\"2.5\" class=\"ln2\"/><circle cx=\"312\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"326\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"340\" cy=\"76\" r=\"4.5\" class=\"F4\"/><circle cx=\"354\" cy=\"76\" r=\"4.5\" class=\"F4\"/><circle cx=\"368\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"382\" cy=\"76\" r=\"2.5\" class=\"ln2\"/><circle cx=\"312\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"326\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"340\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"354\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"368\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"382\" cy=\"90\" r=\"2.5\" class=\"ln2\"/><circle cx=\"312\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"326\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"340\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"354\" cy=\"104\" r=\"2.5\" class=\"ln2\"/><circle cx=\"368\" cy=\"104\" r=\"4.5\" class=\"F4\"/><circle cx=\"382\" cy=\"104\" r=\"4.5\" class=\"F4\"/><circle cx=\"312\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"326\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"340\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"354\" cy=\"118\" r=\"2.5\" class=\"ln2\"/><circle cx=\"368\" cy=\"118\" r=\"4.5\" class=\"F4\"/><circle cx=\"382\" cy=\"118\" r=\"4.5\" class=\"F4\"/><text x=\"347\" y=\"142\" class=\"tb\" text-anchor=\"middle\">Cluster</text><text x=\"53\" y=\"158\" class=\"ts\" text-anchor=\"middle\">equal chance</text><text x=\"151\" y=\"158\" class=\"ts\" text-anchor=\"middle\">every k-th unit</text><text x=\"249\" y=\"158\" class=\"ts\" text-anchor=\"middle\">sample each stratum</text><text x=\"347\" y=\"158\" class=\"ts\" text-anchor=\"middle\">whole groups</text><text x=\"200\" y=\"186\" class=\"ts\" text-anchor=\"middle\">Stratified: coloured bands are homogeneous strata</text></svg>",
    "caption": {
     "en": "Simple random: any units by lottery. Systematic: every k-th unit after a random start. Stratified: random units within each homogeneous stratum (coloured bands). Cluster: whole groups are chosen.",
     "hi": "Simple random (सरल यादृच्छिक): लॉटरी से कोई भी इकाई। Systematic (क्रमबद्ध): यादृच्छिक आरंभ के बाद हर k-वीं इकाई। Stratified (स्तरीकृत): हर समरूप स्तर (रंगीन पट्टियाँ) में यादृच्छिक इकाइयाँ। Cluster (गुच्छ): पूरे समूह चुने जाते हैं। लाल = चुनी गई इकाई।"
    }
   },
   {
    "title": {
     "en": "Spatial sampling: point, line, area",
     "hi": "स्थानिक प्रतिचयन: बिंदु, रेखा, क्षेत्र"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"36\" width=\"116\" height=\"110\" rx=\"6\" class=\"f2\"/><path d=\"M 12 100 C 50 80 80 120 128 96\" class=\"cool\"/><rect x=\"142\" y=\"36\" width=\"116\" height=\"110\" rx=\"6\" class=\"f2\"/><path d=\"M 142 100 C 180 80 210 120 258 96\" class=\"cool\"/><rect x=\"272\" y=\"36\" width=\"116\" height=\"110\" rx=\"6\" class=\"f2\"/><path d=\"M 272 100 C 310 80 340 120 388 96\" class=\"cool\"/><circle cx=\"42\" cy=\"50\" r=\"4\" class=\"F4\"/><circle cx=\"102\" cy=\"60\" r=\"4\" class=\"F4\"/><circle cx=\"62\" cy=\"120\" r=\"4\" class=\"F4\"/><circle cx=\"112\" cy=\"130\" r=\"4\" class=\"F4\"/><circle cx=\"82\" cy=\"90\" r=\"4\" class=\"F4\"/><circle cx=\"38\" cy=\"88\" r=\"4\" class=\"F4\"/><line x1=\"142\" y1=\"40\" x2=\"258\" y2=\"70\" class=\"hot\"/><line x1=\"142\" y1=\"65\" x2=\"258\" y2=\"95\" class=\"hot\"/><line x1=\"142\" y1=\"90\" x2=\"258\" y2=\"120\" class=\"hot\"/><rect x=\"280\" y=\"40\" width=\"20\" height=\"20\" class=\"F4\"/><rect x=\"330\" y=\"50\" width=\"20\" height=\"20\" class=\"F4\"/><rect x=\"290\" y=\"100\" width=\"20\" height=\"20\" class=\"F4\"/><rect x=\"340\" y=\"106\" width=\"20\" height=\"20\" class=\"F4\"/><text x=\"70\" y=\"166\" class=\"tb\" text-anchor=\"middle\">Point sampling</text><text x=\"200\" y=\"166\" class=\"tb\" text-anchor=\"middle\">Line (transect)</text><text x=\"330\" y=\"166\" class=\"tb\" text-anchor=\"middle\">Area (quadrat)</text><text x=\"70\" y=\"182\" class=\"ts\" text-anchor=\"middle\">land-use at points</text><text x=\"200\" y=\"182\" class=\"ts\" text-anchor=\"middle\">across a valley</text><text x=\"330\" y=\"182\" class=\"ts\" text-anchor=\"middle\">plots in a forest</text><text x=\"200\" y=\"24\" class=\"tb\" text-anchor=\"middle\">Sampling space on a map (blue = river)</text></svg>",
    "caption": {
     "en": "Geographers sample locations, not only people: points, transect lines or small quadrats, placed randomly, systematically or by strata.",
     "hi": "भूगोलवेत्ता केवल लोगों का नहीं, स्थानों का भी प्रतिचयन करते हैं: Point (बिंदु) — बिंदुओं पर भूमि उपयोग; Line/transect (रेखा) — घाटी के आर-पार; Area/quadrat (क्षेत्र) — वन में छोटे भूखंड। इन्हें यादृच्छिक, क्रमबद्ध या स्तरीकृत ढंग से रखा जाता है। नीली रेखा = नदी।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "A questionnaire is filled by the respondent; a schedule by the enumerator — not the reverse.",
    "hi": "प्रश्नावली उत्तरदाता भरता है; अनुसूची प्रगणक — उल्टा नहीं।"
   },
   {
    "en": "Quota sampling is NOT probability sampling, although it looks like stratified sampling.",
    "hi": "कोटा प्रतिचयन प्रायिकता प्रतिचयन नहीं है, यद्यपि यह स्तरीकृत जैसा दिखता है।"
   },
   {
    "en": "Temperature in °C is interval, not ratio — it has no true zero.",
    "hi": "°C में तापमान अंतराल स्तर है, अनुपात नहीं — इसमें वास्तविक शून्य नहीं।"
   },
   {
    "en": "Type I = rejecting a TRUE H₀; Type II = accepting a FALSE H₀.",
    "hi": "Type I = सत्य H₀ को अस्वीकार करना; Type II = असत्य H₀ को स्वीकार करना।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "N = 1,200, n = 60. Systematic sampling interval?",
     "hi": "N = 1,200, n = 60। क्रमबद्ध प्रतिचयन अंतराल?"
    },
    "a": {
     "en": "k = 20.",
     "hi": "k = 20।"
    }
   },
   {
    "q": {
     "en": "Which sampling is best for hidden groups like migrants?",
     "hi": "प्रवासियों जैसे छिपे समूहों के लिए कौन-सा प्रतिचयन?"
    },
    "a": {
     "en": "Snowball sampling.",
     "hi": "स्नोबॉल प्रतिचयन।"
    }
   },
   {
    "q": {
     "en": "Is Census data primary or secondary for a researcher?",
     "hi": "शोधकर्ता के लिए जनगणना आँकड़े प्राथमिक हैं या द्वितीयक?"
    },
    "a": {
     "en": "Secondary.",
     "hi": "द्वितीयक।"
    }
   },
   {
    "q": {
     "en": "Rank of cities by population is which level of measurement?",
     "hi": "जनसंख्या के अनुसार नगरों की कोटि किस मापन स्तर पर है?"
    },
    "a": {
     "en": "Ordinal.",
     "hi": "क्रमसूचक।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.qlevel, {"g9-q1":2,"g9-q2":2,"g9-q3":3,"g9-q4":1,"g9-q5":3,"g9-q6":2,"g9-q7":3,"g9-q8":2,"g9-q9":2,"g9-q10":3,"g9-q11":2,"g9-q12":2,"g9-q13":2,"g9-q14":2,"g9-q15":3,"g9-q16":3,"g9-q17":1,"g9-q18":3,"g9-q19":2,"g9-q20":3,"g9-q21":1,"g9-q22":1,"g9-q23":2,"g9-q24":3,"g9-q25":2,"g9-q26":2,"g9-q27":2,"g9-q28":3,"g9-q29":3,"g9-q30":1});
