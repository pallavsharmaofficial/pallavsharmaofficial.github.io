window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.extra = window.NETDATA.extra || {};
window.NETDATA.qlevel = window.NETDATA.qlevel || {};

Object.assign(window.NETDATA.extra, {
 "p5-t1": {
  "level": 1,
  "minutes": 30,
  "before": {
   "en": "Keep squares up to 20², cubes up to 10³ and primes up to 50 ready. Most series are built from these.",
   "hi": "20² तक के वर्ग, 10³ तक के घन और 50 तक की अभाज्य संख्याएँ तैयार रखिए। अधिकांश श्रेणियाँ इन्हीं से बनती हैं।"
  },
  "goals": [
   {
    "en": "Solve number series using differences, multiplication, squares/cubes, primes and alternation, in that order.",
    "hi": "अंतर, गुणा, वर्ग/घन, अभाज्य और एकांतर — इसी क्रम में जाँचकर संख्या श्रेणी हल कर सकेंगे।"
   },
   {
    "en": "Convert letters to positions instantly using EJOTY and the 27-rule.",
    "hi": "EJOTY और 27-नियम से अक्षरों को तुरंत स्थान-संख्या में बदल सकेंगे।"
   },
   {
    "en": "Find the wrong term in a series.",
    "hi": "श्रेणी में गलत पद खोज सकेंगे।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Example 1: differences, then differences again",
     "hi": "उदाहरण 1: अंतर, फिर अंतर का अंतर"
    },
    "body": {
     "en": "<p>Find the next term: <b>3, 5, 9, 15, 23, ?</b><br>Step 1 — first differences: 5−3 = 2, 9−5 = 4, 15−9 = 6, 23−15 = 8.<br>Step 2 — the differences 2, 4, 6, 8 are not constant, so take differences again: 2, 2, 2. Constant — pattern found.<br>Step 3 — work upward (Diagram 1): next first difference = 8 + 2 = 10.<br>Step 4 — next term = 23 + 10 = <b>33</b>.<br><b>Shortcut:</b> always try differences first; if the first differences themselves form an easy pattern (+2 each time, doubling, squares), you are done in under a minute.</p>",
     "hi": "<p>अगला पद ज्ञात कीजिए: <b>3, 5, 9, 15, 23, ?</b><br>चरण 1 — पहले अंतर: 5−3 = 2, 9−5 = 4, 15−9 = 6, 23−15 = 8।<br>चरण 2 — अंतर 2, 4, 6, 8 स्थिर नहीं, इसलिए फिर अंतर लीजिए: 2, 2, 2। स्थिर — पैटर्न मिल गया।<br>चरण 3 — ऊपर की ओर चलिए (चित्र 1): अगला पहला अंतर = 8 + 2 = 10।<br>चरण 4 — अगला पद = 23 + 10 = <b>33</b>।<br><b>शॉर्टकट:</b> हमेशा पहले अंतर आज़माइए; यदि पहले अंतर स्वयं आसान पैटर्न बनाते हैं (हर बार +2, दोगुना, वर्ग), तो एक मिनट से कम में हल।</p>"
    }
   },
   {
    "title": {
     "en": "Example 2: fast growth means multiplication",
     "hi": "उदाहरण 2: तेज़ बढ़त यानी गुणा"
    },
    "body": {
     "en": "<p>Find the next term: <b>2, 5, 11, 23, 47, ?</b><br>Step 1 — differences: 3, 6, 12, 24. Each difference doubles — a hint that multiplication by 2 is involved.<br>Step 2 — test \"×2 + 1\": 2×2+1 = 5 ✔, 5×2+1 = 11 ✔, 11×2+1 = 23 ✔, 23×2+1 = 47 ✔.<br>Step 3 — next term = 47×2 + 1 = <b>95</b>. (Check by differences: next difference 48, and 47 + 48 = 95 ✔.)<br><b>Shortcut:</b> when terms roughly double, try ×2 ± small number; when they roughly triple, try ×3 ± small number. Two different methods giving the same answer is your proof.</p>",
     "hi": "<p>अगला पद ज्ञात कीजिए: <b>2, 5, 11, 23, 47, ?</b><br>चरण 1 — अंतर: 3, 6, 12, 24। हर अंतर दोगुना — संकेत कि 2 से गुणा शामिल है।<br>चरण 2 — \"×2 + 1\" परखिए: 2×2+1 = 5 ✔, 5×2+1 = 11 ✔, 11×2+1 = 23 ✔, 23×2+1 = 47 ✔।<br>चरण 3 — अगला पद = 47×2 + 1 = <b>95</b>। (अंतर से जाँच: अगला अंतर 48, और 47 + 48 = 95 ✔।)<br><b>शॉर्टकट:</b> पद लगभग दोगुने हों तो ×2 ± छोटी संख्या आज़माइए; लगभग तिगुने हों तो ×3 ± छोटी संख्या। दो अलग विधियों से एक ही उत्तर आना आपका प्रमाण है।</p>"
    }
   },
   {
    "title": {
     "en": "Example 3: squares and cubes in disguise",
     "hi": "उदाहरण 3: छिपे हुए वर्ग और घन"
    },
    "body": {
     "en": "<p>Find the next term: <b>3, 8, 15, 24, 35, ?</b><br>Step 1 — each term is close to a square: 4, 9, 16, 25, 36.<br>Step 2 — each term is one less: 2²−1 = 3, 3²−1 = 8, 4²−1 = 15, 5²−1 = 24, 6²−1 = 35.<br>Step 3 — next = 7² − 1 = 49 − 1 = <b>48</b>.<br>Same idea with cubes: 2, 9, 28, 65, 126, ? = 1³+1, 2³+1, 3³+1, 4³+1, 5³+1 → next 6³+1 = <b>217</b>.<br><b>Shortcut:</b> if a term sits just beside a perfect square or cube (24 beside 25, 126 beside 125), test n² ± 1 or n³ ± 1. Also know n(n+1): 2, 6, 12, 20, 30, 42.</p>",
     "hi": "<p>अगला पद ज्ञात कीजिए: <b>3, 8, 15, 24, 35, ?</b><br>चरण 1 — हर पद किसी वर्ग के पास है: 4, 9, 16, 25, 36।<br>चरण 2 — हर पद एक कम है: 2²−1 = 3, 3²−1 = 8, 4²−1 = 15, 5²−1 = 24, 6²−1 = 35।<br>चरण 3 — अगला = 7² − 1 = 49 − 1 = <b>48</b>।<br>यही विचार घन के साथ: 2, 9, 28, 65, 126, ? = 1³+1, 2³+1, 3³+1, 4³+1, 5³+1 → अगला 6³+1 = <b>217</b>।<br><b>शॉर्टकट:</b> यदि पद किसी पूर्ण वर्ग या घन के ठीक पास हो (24 के पास 25, 126 के पास 125), तो n² ± 1 या n³ ± 1 परखिए। n(n+1) भी याद रखिए: 2, 6, 12, 20, 30, 42।</p>"
    }
   },
   {
    "title": {
     "en": "Example 4: two series woven together",
     "hi": "उदाहरण 4: दो श्रेणियाँ एक साथ गुँथी"
    },
    "body": {
     "en": "<p>Find the next term: <b>2, 10, 3, 9, 5, 8, 7, 7, ?</b><br>Step 1 — the terms jump up and down: no single pattern. Split by position.<br>Step 2 — odd positions (1st, 3rd, 5th, 7th): 2, 3, 5, 7 — the <b>prime numbers</b>.<br>Step 3 — even positions (2nd, 4th, 6th, 8th): 10, 9, 8, 7 — falling by 1.<br>Step 4 — the 9th term is an odd position, so it is the next prime after 7 = <b>11</b>.<br><b>Shortcut:</b> a long series (8 or more terms) that rises and falls is almost always two alternate series. Remember primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.</p>",
     "hi": "<p>अगला पद ज्ञात कीजिए: <b>2, 10, 3, 9, 5, 8, 7, 7, ?</b><br>चरण 1 — पद ऊपर-नीचे कूदते हैं: कोई एक पैटर्न नहीं। स्थान के अनुसार बाँटिए।<br>चरण 2 — विषम स्थान (1, 3, 5, 7वाँ): 2, 3, 5, 7 — <b>अभाज्य संख्याएँ</b>।<br>चरण 3 — सम स्थान (2, 4, 6, 8वाँ): 10, 9, 8, 7 — 1-1 घटते।<br>चरण 4 — 9वाँ पद विषम स्थान पर है, इसलिए 7 के बाद की अभाज्य संख्या = <b>11</b>।<br><b>शॉर्टकट:</b> लंबी श्रेणी (8 या अधिक पद) जो चढ़ती-उतरती हो, लगभग हमेशा दो एकांतर श्रेणियाँ होती है। अभाज्य याद रखिए: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47।</p>"
    }
   },
   {
    "title": {
     "en": "Example 5: letter series by positions",
     "hi": "उदाहरण 5: स्थान-संख्या से अक्षर श्रेणी"
    },
    "body": {
     "en": "<p>Find the next letter: <b>C, F, J, O, ?</b><br>Step 1 — convert to positions using EJOTY (E=5, J=10, O=15, T=20, Y=25): C = 3, F = 6, J = 10, O = 15.<br>Step 2 — gaps: +3, +4, +5 → next gap +6.<br>Step 3 — 15 + 6 = 21 → T is 20, so 21 = <b>U</b>.<br>Backward example: <b>Z, X, U, Q, ?</b> → 26, 24, 21, 17 → gaps −2, −3, −4 → next −5 → 12 = <b>L</b>.<br><b>Shortcut:</b> never count A, B, C… on your fingers. Jump to the nearest EJOTY anchor and count one or two steps. For the reverse position use 27 − n (Diagram 2): opposite of F (6) is 21 = U.</p>",
     "hi": "<p>अगला अक्षर ज्ञात कीजिए: <b>C, F, J, O, ?</b><br>चरण 1 — EJOTY (E=5, J=10, O=15, T=20, Y=25) से स्थान-संख्या: C = 3, F = 6, J = 10, O = 15।<br>चरण 2 — अंतर: +3, +4, +5 → अगला अंतर +6।<br>चरण 3 — 15 + 6 = 21 → T = 20, इसलिए 21 = <b>U</b>।<br>उलटा उदाहरण: <b>Z, X, U, Q, ?</b> → 26, 24, 21, 17 → अंतर −2, −3, −4 → अगला −5 → 12 = <b>L</b>।<br><b>शॉर्टकट:</b> A, B, C… उँगलियों पर कभी मत गिनिए। निकटतम EJOTY पड़ाव पर जाइए और एक-दो कदम गिनिए। उल्टे स्थान के लिए 27 − n (चित्र 2): F (6) का विपरीत 21 = U।</p>"
    }
   },
   {
    "title": {
     "en": "Example 6: spot the wrong number",
     "hi": "उदाहरण 6: गलत संख्या पहचानिए"
    },
    "body": {
     "en": "<p>Which term is wrong? <b>2, 6, 14, 30, 64, 126</b><br>Step 1 — find the rule from the terms that agree: 2×2+2 = 6, 6×2+2 = 14, 14×2+2 = 30 — rule \"×2 + 2\".<br>Step 2 — continue it: 30×2+2 = 62, but the series shows 64.<br>Step 3 — check the next term with the corrected value: 62×2+2 = 126 ✔ (it matches the given last term).<br>So the wrong number is <b>64</b> (it should be 62).<br><b>Shortcut:</b> in \"wrong number\" questions, build the rule from the first three or four terms, then check forward. The misfit is the one where the rule breaks but the following term still fits the corrected value.</p>",
     "hi": "<p>कौन-सा पद गलत है? <b>2, 6, 14, 30, 64, 126</b><br>चरण 1 — मेल खाने वाले पदों से नियम खोजिए: 2×2+2 = 6, 6×2+2 = 14, 14×2+2 = 30 — नियम \"×2 + 2\"।<br>चरण 2 — आगे बढ़ाइए: 30×2+2 = 62, पर श्रेणी में 64 है।<br>चरण 3 — सुधरे मान से अगला पद जाँचिए: 62×2+2 = 126 ✔ (दिए गए अंतिम पद से मेल)।<br>इसलिए गलत संख्या <b>64</b> है (होना चाहिए 62)।<br><b>शॉर्टकट:</b> \"गलत संख्या\" प्रश्नों में पहले तीन-चार पदों से नियम बनाइए, फिर आगे जाँचिए। गलत वह है जहाँ नियम टूटे पर अगला पद सुधरे मान से मेल खाए।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Difference table (pyramid)",
     "hi": "अंतर तालिका (पिरामिड)"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 212\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Difference table: 3, 5, 9, 15, 23, ?</text><text x=\"10\" y=\"64\" class=\"ts\" text-anchor=\"start\">terms</text><text x=\"10\" y=\"114\" class=\"ts\" text-anchor=\"start\">1st diff</text><text x=\"10\" y=\"164\" class=\"ts\" text-anchor=\"start\">2nd diff</text><line x1=\"80\" y1=\"60\" x2=\"109\" y2=\"110\" class=\"ln2\"/><line x1=\"138\" y1=\"60\" x2=\"109\" y2=\"110\" class=\"ln2\"/><line x1=\"138\" y1=\"60\" x2=\"167\" y2=\"110\" class=\"ln2\"/><line x1=\"196\" y1=\"60\" x2=\"167\" y2=\"110\" class=\"ln2\"/><line x1=\"196\" y1=\"60\" x2=\"225\" y2=\"110\" class=\"ln2\"/><line x1=\"254\" y1=\"60\" x2=\"225\" y2=\"110\" class=\"ln2\"/><line x1=\"254\" y1=\"60\" x2=\"283\" y2=\"110\" class=\"ln2\"/><line x1=\"312\" y1=\"60\" x2=\"283\" y2=\"110\" class=\"ln2\"/><line x1=\"312\" y1=\"60\" x2=\"341\" y2=\"110\" class=\"ln2\"/><line x1=\"370\" y1=\"60\" x2=\"341\" y2=\"110\" class=\"ln2\"/><line x1=\"109\" y1=\"110\" x2=\"138\" y2=\"160\" class=\"ln2\"/><line x1=\"167\" y1=\"110\" x2=\"138\" y2=\"160\" class=\"ln2\"/><line x1=\"167\" y1=\"110\" x2=\"196\" y2=\"160\" class=\"ln2\"/><line x1=\"225\" y1=\"110\" x2=\"196\" y2=\"160\" class=\"ln2\"/><line x1=\"225\" y1=\"110\" x2=\"254\" y2=\"160\" class=\"ln2\"/><line x1=\"283\" y1=\"110\" x2=\"254\" y2=\"160\" class=\"ln2\"/><line x1=\"283\" y1=\"110\" x2=\"312\" y2=\"160\" class=\"ln2\"/><line x1=\"341\" y1=\"110\" x2=\"312\" y2=\"160\" class=\"ln2\"/><circle cx=\"80\" cy=\"60\" r=\"18\" class=\"ln f1\"/><text x=\"80\" y=\"64\" class=\"tb\" text-anchor=\"middle\">3</text><circle cx=\"138\" cy=\"60\" r=\"18\" class=\"ln f1\"/><text x=\"138\" y=\"64\" class=\"tb\" text-anchor=\"middle\">5</text><circle cx=\"196\" cy=\"60\" r=\"18\" class=\"ln f1\"/><text x=\"196\" y=\"64\" class=\"tb\" text-anchor=\"middle\">9</text><circle cx=\"254\" cy=\"60\" r=\"18\" class=\"ln f1\"/><text x=\"254\" y=\"64\" class=\"tb\" text-anchor=\"middle\">15</text><circle cx=\"312\" cy=\"60\" r=\"18\" class=\"ln f1\"/><text x=\"312\" y=\"64\" class=\"tb\" text-anchor=\"middle\">23</text><circle cx=\"370\" cy=\"60\" r=\"18\" class=\"ln F4\"/><text x=\"370\" y=\"64\" class=\"tw\" text-anchor=\"middle\">33</text><rect x=\"95\" y=\"98\" width=\"28\" height=\"24\" rx=\"6\" class=\"ln f3\"/><text x=\"109\" y=\"114\" class=\"tb\" text-anchor=\"middle\">2</text><rect x=\"153\" y=\"98\" width=\"28\" height=\"24\" rx=\"6\" class=\"ln f3\"/><text x=\"167\" y=\"114\" class=\"tb\" text-anchor=\"middle\">4</text><rect x=\"211\" y=\"98\" width=\"28\" height=\"24\" rx=\"6\" class=\"ln f3\"/><text x=\"225\" y=\"114\" class=\"tb\" text-anchor=\"middle\">6</text><rect x=\"269\" y=\"98\" width=\"28\" height=\"24\" rx=\"6\" class=\"ln f3\"/><text x=\"283\" y=\"114\" class=\"tb\" text-anchor=\"middle\">8</text><rect x=\"327\" y=\"98\" width=\"28\" height=\"24\" rx=\"6\" class=\"ln F4\"/><text x=\"341\" y=\"114\" class=\"tw\" text-anchor=\"middle\">10</text><rect x=\"124\" y=\"148\" width=\"28\" height=\"24\" rx=\"6\" class=\"ln f2\"/><text x=\"138\" y=\"164\" class=\"tb\" text-anchor=\"middle\">2</text><rect x=\"182\" y=\"148\" width=\"28\" height=\"24\" rx=\"6\" class=\"ln f2\"/><text x=\"196\" y=\"164\" class=\"tb\" text-anchor=\"middle\">2</text><rect x=\"240\" y=\"148\" width=\"28\" height=\"24\" rx=\"6\" class=\"ln f2\"/><text x=\"254\" y=\"164\" class=\"tb\" text-anchor=\"middle\">2</text><rect x=\"298\" y=\"148\" width=\"28\" height=\"24\" rx=\"6\" class=\"ln f4\"/><text x=\"312\" y=\"164\" class=\"tb\" text-anchor=\"middle\">2</text><text x=\"200\" y=\"200\" class=\"ts\" text-anchor=\"middle\">Work upward: 8 + 2 = 10, then 23 + 10 = 33</text></svg>",
    "caption": {
     "en": "Top row: the terms. Middle: first differences. Bottom: second differences, all 2. Red boxes show how the missing values are built back upward.",
     "hi": "ऊपर: पद (terms)। बीच में: पहले अंतर (1st diff)। नीचे: दूसरे अंतर (2nd diff), सभी 2। लाल खाने दिखाते हैं कि लुप्त मान ऊपर की ओर कैसे बनते हैं: 8 + 2 = 10, 23 + 10 = 33।"
    }
   },
   {
    "title": {
     "en": "Letter positions and opposite pairs",
     "hi": "अक्षरों के स्थान और विपरीत जोड़े"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Positions and opposite pairs (sum = 27)</text><text x=\"32\" y=\"44\" class=\"ts\" text-anchor=\"middle\">1</text><rect x=\"18\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"32\" y=\"68\" class=\"tb\" text-anchor=\"middle\">A</text><rect x=\"18\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"32\" y=\"102\" class=\"tb\" text-anchor=\"middle\">Z</text><text x=\"32\" y=\"126\" class=\"ts\" text-anchor=\"middle\">26</text><text x=\"60\" y=\"44\" class=\"ts\" text-anchor=\"middle\">2</text><rect x=\"46\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"60\" y=\"68\" class=\"tb\" text-anchor=\"middle\">B</text><rect x=\"46\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln F3\"/><text x=\"60\" y=\"102\" class=\"tw\" text-anchor=\"middle\">Y</text><text x=\"60\" y=\"126\" class=\"ts\" text-anchor=\"middle\">25</text><text x=\"88\" y=\"44\" class=\"ts\" text-anchor=\"middle\">3</text><rect x=\"74\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"88\" y=\"68\" class=\"tb\" text-anchor=\"middle\">C</text><rect x=\"74\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"88\" y=\"102\" class=\"tb\" text-anchor=\"middle\">X</text><text x=\"88\" y=\"126\" class=\"ts\" text-anchor=\"middle\">24</text><text x=\"116\" y=\"44\" class=\"ts\" text-anchor=\"middle\">4</text><rect x=\"102\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"116\" y=\"68\" class=\"tb\" text-anchor=\"middle\">D</text><rect x=\"102\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"116\" y=\"102\" class=\"tb\" text-anchor=\"middle\">W</text><text x=\"116\" y=\"126\" class=\"ts\" text-anchor=\"middle\">23</text><text x=\"144\" y=\"44\" class=\"ts\" text-anchor=\"middle\">5</text><rect x=\"130\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln F3\"/><text x=\"144\" y=\"68\" class=\"tw\" text-anchor=\"middle\">E</text><rect x=\"130\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"144\" y=\"102\" class=\"tb\" text-anchor=\"middle\">V</text><text x=\"144\" y=\"126\" class=\"ts\" text-anchor=\"middle\">22</text><text x=\"172\" y=\"44\" class=\"ts\" text-anchor=\"middle\">6</text><rect x=\"158\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"172\" y=\"68\" class=\"tb\" text-anchor=\"middle\">F</text><rect x=\"158\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"172\" y=\"102\" class=\"tb\" text-anchor=\"middle\">U</text><text x=\"172\" y=\"126\" class=\"ts\" text-anchor=\"middle\">21</text><text x=\"200\" y=\"44\" class=\"ts\" text-anchor=\"middle\">7</text><rect x=\"186\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"200\" y=\"68\" class=\"tb\" text-anchor=\"middle\">G</text><rect x=\"186\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln F3\"/><text x=\"200\" y=\"102\" class=\"tw\" text-anchor=\"middle\">T</text><text x=\"200\" y=\"126\" class=\"ts\" text-anchor=\"middle\">20</text><text x=\"228\" y=\"44\" class=\"ts\" text-anchor=\"middle\">8</text><rect x=\"214\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"228\" y=\"68\" class=\"tb\" text-anchor=\"middle\">H</text><rect x=\"214\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"228\" y=\"102\" class=\"tb\" text-anchor=\"middle\">S</text><text x=\"228\" y=\"126\" class=\"ts\" text-anchor=\"middle\">19</text><text x=\"256\" y=\"44\" class=\"ts\" text-anchor=\"middle\">9</text><rect x=\"242\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"256\" y=\"68\" class=\"tb\" text-anchor=\"middle\">I</text><rect x=\"242\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"256\" y=\"102\" class=\"tb\" text-anchor=\"middle\">R</text><text x=\"256\" y=\"126\" class=\"ts\" text-anchor=\"middle\">18</text><text x=\"284\" y=\"44\" class=\"ts\" text-anchor=\"middle\">10</text><rect x=\"270\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln F3\"/><text x=\"284\" y=\"68\" class=\"tw\" text-anchor=\"middle\">J</text><rect x=\"270\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"284\" y=\"102\" class=\"tb\" text-anchor=\"middle\">Q</text><text x=\"284\" y=\"126\" class=\"ts\" text-anchor=\"middle\">17</text><text x=\"312\" y=\"44\" class=\"ts\" text-anchor=\"middle\">11</text><rect x=\"298\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"312\" y=\"68\" class=\"tb\" text-anchor=\"middle\">K</text><rect x=\"298\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"312\" y=\"102\" class=\"tb\" text-anchor=\"middle\">P</text><text x=\"312\" y=\"126\" class=\"ts\" text-anchor=\"middle\">16</text><text x=\"340\" y=\"44\" class=\"ts\" text-anchor=\"middle\">12</text><rect x=\"326\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"340\" y=\"68\" class=\"tb\" text-anchor=\"middle\">L</text><rect x=\"326\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln F3\"/><text x=\"340\" y=\"102\" class=\"tw\" text-anchor=\"middle\">O</text><text x=\"340\" y=\"126\" class=\"ts\" text-anchor=\"middle\">15</text><text x=\"368\" y=\"44\" class=\"ts\" text-anchor=\"middle\">13</text><rect x=\"354\" y=\"50\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"368\" y=\"68\" class=\"tb\" text-anchor=\"middle\">M</text><rect x=\"354\" y=\"84\" width=\"28\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"368\" y=\"102\" class=\"tb\" text-anchor=\"middle\">N</text><text x=\"368\" y=\"126\" class=\"ts\" text-anchor=\"middle\">14</text><text x=\"200\" y=\"154\" class=\"tb\" text-anchor=\"middle\">EJOTY = 5, 10, 15, 20, 25 (gold)</text><text x=\"200\" y=\"172\" class=\"ts\" text-anchor=\"middle\">Each column is an opposite pair: C (3) ↔ X (24)</text><text x=\"200\" y=\"186\" class=\"ts\" text-anchor=\"middle\">reverse position = 27 − position</text></svg>",
    "caption": {
     "en": "Top row A–M (1–13), bottom row Z–N (26–14). Each column is an opposite pair adding to 27. Gold letters are the EJOTY anchors.",
     "hi": "ऊपर A–M (1–13), नीचे Z–N (26–14)। हर स्तंभ एक विपरीत जोड़ा है जिसका योग 27 है। सुनहरे अक्षर EJOTY पड़ाव हैं (5, 10, 15, 20, 25)।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Jumping to complicated rules first. Check differences first — most NET series are difference-based.",
    "hi": "पहले जटिल नियमों पर कूदना। पहले अंतर जाँचिए — अधिकांश NET श्रेणियाँ अंतर-आधारित होती हैं।"
   },
   {
    "en": "Counting letters one by one. Use EJOTY anchors and 27 − n for reverse positions.",
    "hi": "अक्षर एक-एक करके गिनना। EJOTY पड़ाव और उल्टे स्थान के लिए 27 − n उपयोग कीजिए।"
   },
   {
    "en": "Treating a zig-zag series as one series. Split odd and even positions.",
    "hi": "टेढ़ी-मेढ़ी श्रेणी को एक ही श्रेणी मानना। विषम और सम स्थान अलग कीजिए।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "Next term: 1, 3, 7, 15, 31, ?",
     "hi": "अगला पद: 1, 3, 7, 15, 31, ?"
    },
    "a": {
     "en": "63 (×2 + 1).",
     "hi": "63 (×2 + 1)।"
    }
   },
   {
    "q": {
     "en": "Position of the letter opposite to D?",
     "hi": "D के विपरीत अक्षर का स्थान?"
    },
    "a": {
     "en": "27 − 4 = 23 → W.",
     "hi": "27 − 4 = 23 → W।"
    }
   },
   {
    "q": {
     "en": "Next term: 2, 6, 12, 20, 30, ?",
     "hi": "अगला पद: 2, 6, 12, 20, 30, ?"
    },
    "a": {
     "en": "42 (n(n+1), n = 6).",
     "hi": "42 (n(n+1), n = 6)।"
    }
   },
   {
    "q": {
     "en": "Next letter: B, E, I, N, ?",
     "hi": "अगला अक्षर: B, E, I, N, ?"
    },
    "a": {
     "en": "T (gaps +3, +4, +5, +6 → 20).",
     "hi": "T (अंतर +3, +4, +5, +6 → 20)।"
    }
   }
  ]
 },
 "p5-t2": {
  "level": 2,
  "minutes": 35,
  "before": {
   "en": "Revise letter positions (EJOTY) and opposite pairs from the series lesson — coding questions use exactly these.",
   "hi": "श्रेणी पाठ से अक्षरों के स्थान (EJOTY) और विपरीत जोड़े दोहराइए — कूट प्रश्न ठीक इन्हीं का उपयोग करते हैं।"
  },
  "goals": [
   {
    "en": "Decode shift, reverse, opposite-letter and number codes and apply them to a new word.",
    "hi": "शिफ़्ट, उलटा, विपरीत-अक्षर और संख्या कूट पढ़कर नए शब्द पर लागू कर सकेंगे।"
   },
   {
    "en": "Draw a family tree with standard symbols and read any relation from it.",
    "hi": "मानक चिह्नों से वंश-वृक्ष बनाकर कोई भी संबंध पढ़ सकेंगे।"
   },
   {
    "en": "Find the odd one out by testing number and letter properties.",
    "hi": "संख्या और अक्षर गुणों को परखकर अलग पद खोज सकेंगे।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Example 1: a simple shift code",
     "hi": "उदाहरण 1: सरल शिफ़्ट कूट"
    },
    "body": {
     "en": "<p>If <b>PEN</b> is coded as <b>QFO</b>, how is <b>BOOK</b> coded?<br>Step 1 — compare letter by letter: P(16) → Q(17), E(5) → F(6), N(14) → O(15). Each letter moves <b>+1</b>.<br>Step 2 — apply to BOOK: B → C, O → P, O → P, K → L.<br><b>Answer: CPPL</b>.<br><b>Shortcut:</b> check only the first and the last letters first. If both show the same shift, test one middle letter and apply. If the first letter of the word matches the <b>last</b> letter of the code, the word has been reversed — go to Example 2.</p>",
     "hi": "<p>यदि <b>PEN</b> को <b>QFO</b> लिखा जाता है, तो <b>BOOK</b> को कैसे लिखेंगे?<br>चरण 1 — अक्षर-दर-अक्षर तुलना: P(16) → Q(17), E(5) → F(6), N(14) → O(15)। हर अक्षर <b>+1</b> खिसकता है।<br>चरण 2 — BOOK पर लगाइए: B → C, O → P, O → P, K → L।<br><b>उत्तर: CPPL</b>।<br><b>शॉर्टकट:</b> पहले केवल पहला और अंतिम अक्षर जाँचिए। दोनों में समान खिसकाव हो तो एक बीच का अक्षर परखिए और लगा दीजिए। यदि शब्द का पहला अक्षर कूट के <b>अंतिम</b> अक्षर से मेल खाए, तो शब्द उलटा गया है — उदाहरण 2 देखिए।</p>"
    }
   },
   {
    "title": {
     "en": "Example 2: reverse plus shift",
     "hi": "उदाहरण 2: उलटा और शिफ़्ट"
    },
    "body": {
     "en": "<p>If <b>RAIN</b> is coded as <b>OJBS</b>, how is <b>CLOUD</b> coded? (Diagram 2)<br>Step 1 — direct comparison fails: R → O is −3, but A → J is +9. No single shift.<br>Step 2 — try reversing: RAIN backwards = N I A R.<br>Step 3 — compare NIAR with OJBS: N→O, I→J, A→B, R→S — each <b>+1</b>. Rule: reverse, then +1.<br>Step 4 — CLOUD reversed = D U O L C; +1 each → E V P M D.<br><b>Answer: EVPMD</b>.<br><b>Shortcut:</b> when shifts are irregular, reverse the word and test again before trying anything exotic.</p>",
     "hi": "<p>यदि <b>RAIN</b> को <b>OJBS</b> लिखा जाता है, तो <b>CLOUD</b> को कैसे लिखेंगे? (चित्र 2)<br>चरण 1 — सीधी तुलना असफल: R → O = −3, पर A → J = +9। कोई एक खिसकाव नहीं।<br>चरण 2 — उलटकर देखिए: RAIN उलटा = N I A R।<br>चरण 3 — NIAR की OJBS से तुलना: N→O, I→J, A→B, R→S — हर एक <b>+1</b>। नियम: उलटो, फिर +1।<br>चरण 4 — CLOUD उलटा = D U O L C; हर एक +1 → E V P M D।<br><b>उत्तर: EVPMD</b>।<br><b>शॉर्टकट:</b> खिसकाव अनियमित हों तो कुछ अनोखा आज़माने से पहले शब्द उलटकर फिर परखिए।</p>"
    }
   },
   {
    "title": {
     "en": "Example 3: opposite letters and number codes",
     "hi": "उदाहरण 3: विपरीत अक्षर और संख्या कूट"
    },
    "body": {
     "en": "<p>(a) If <b>SKY</b> is coded as <b>HPB</b>, code <b>MAP</b>.<br>Step 1 — S(19)+H(8) = 27, K(11)+P(16) = 27, Y(25)+B(2) = 27 → each letter is replaced by its <b>opposite</b>.<br>Step 2 — M(13) → 27−13 = 14 = N; A → Z; P(16) → 11 = K. <b>Answer: NZK</b>.<br>(b) If <b>CAT = 24</b>, then <b>DOG = ?</b><br>Step 1 — C+A+T = 3+1+20 = 24 → code = sum of positions.<br>Step 2 — D+O+G = 4+15+7 = <b>26</b>.<br><b>Shortcut:</b> if code letters sit far from the word letters, add the pairs — a sum of 27 means opposites.</p>",
     "hi": "<p>(क) यदि <b>SKY</b> को <b>HPB</b> लिखा जाता है, तो <b>MAP</b> का कूट?<br>चरण 1 — S(19)+H(8) = 27, K(11)+P(16) = 27, Y(25)+B(2) = 27 → हर अक्षर अपने <b>विपरीत</b> से बदला गया।<br>चरण 2 — M(13) → 27−13 = 14 = N; A → Z; P(16) → 11 = K। <b>उत्तर: NZK</b>।<br>(ख) यदि <b>CAT = 24</b>, तो <b>DOG = ?</b><br>चरण 1 — C+A+T = 3+1+20 = 24 → कूट = स्थान-संख्याओं का योग।<br>चरण 2 — D+O+G = 4+15+7 = <b>26</b>।<br><b>शॉर्टकट:</b> यदि कूट के अक्षर शब्द के अक्षरों से बहुत दूर हों, तो जोड़ों को जोड़िए — योग 27 हो तो विपरीत अक्षर।</p>"
    }
   },
   {
    "title": {
     "en": "Example 4: build the family tree",
     "hi": "उदाहरण 4: वंश-वृक्ष बनाइए"
    },
    "body": {
     "en": "<p>\"A is the brother of B. B is the daughter of C. D is the husband of C. E is D's mother. How is A related to E?\"<br>Step 1 — draw as you read (Diagram 1): A(+) and B(−) on one horizontal line as siblings.<br>Step 2 — B is the daughter of C(−): put C one generation above. A, being B's brother, is also C's child.<br>Step 3 — D(+) is C's husband: double line D = C. So D is the father of A and B.<br>Step 4 — E is D's mother: E(−) one generation above D.<br>Step 5 — A is two generations below E, through his father, and A is male → <b>grandson</b>.<br><b>Shortcut:</b> mark gender with + and − as soon as it is stated.</p>",
     "hi": "<p>\"A, B का भाई है। B, C की बेटी है। D, C का पति है। E, D की माँ है। A का E से क्या संबंध है?\"<br>चरण 1 — पढ़ते-पढ़ते बनाइए (चित्र 1): A(+) और B(−) भाई-बहन के रूप में एक क्षैतिज रेखा पर।<br>चरण 2 — B, C(−) की बेटी: C को एक पीढ़ी ऊपर रखिए। A भी B का भाई होने से C की संतान है।<br>चरण 3 — D(+), C का पति: दोहरी रेखा D = C। अतः D, A और B का पिता है।<br>चरण 4 — E, D की माँ: E(−) को D से एक पीढ़ी ऊपर।<br>चरण 5 — A, पिता के माध्यम से E से दो पीढ़ी नीचे है, और A पुरुष है → <b>पोता (grandson)</b>।<br><b>शॉर्टकट:</b> लिंग बताते ही + और − लगा दीजिए।</p>"
    }
   },
   {
    "title": {
     "en": "Example 5: \"pointing to a photograph\"",
     "hi": "उदाहरण 5: \"फ़ोटो की ओर इशारा करते हुए\""
    },
    "body": {
     "en": "<p>Pointing to a photograph, Arun says, \"She is the daughter of my grandfather's only son.\" How is she related to Arun?<br>Step 1 — start from the <b>end</b> of the sentence: \"my grandfather\" = Arun's grandfather.<br>Step 2 — \"grandfather's only son\" = Arun's father (no other son is mentioned).<br>Step 3 — \"daughter of my father\" = Arun's <b>sister</b>.<br>Change one word and the answer changes: \"son of my grandfather's only son\" — if the speaker is male, it could be himself or his brother; questions usually say \"pointing to a man\", making it his brother.<br><b>Shortcut:</b> unpack from the speaker outward (\"my …\"), one link at a time.</p>",
     "hi": "<p>फ़ोटो की ओर इशारा करते हुए अरुण कहता है, \"यह मेरे दादा के इकलौते बेटे की बेटी है।\" वह अरुण की क्या लगती है?<br>चरण 1 — वाक्य के <b>अंत</b> से शुरू कीजिए: \"मेरे दादा\" = अरुण के दादा।<br>चरण 2 — \"दादा का इकलौता बेटा\" = अरुण के पिता (कोई और बेटा नहीं बताया)।<br>चरण 3 — \"मेरे पिता की बेटी\" = अरुण की <b>बहन</b>।<br>एक शब्द बदलिए तो उत्तर बदल जाता है: \"मेरे दादा के इकलौते बेटे का बेटा\" — वक्ता पुरुष हो तो वह स्वयं या उसका भाई हो सकता है; प्रश्न प्रायः \"एक आदमी की ओर इशारा\" कहते हैं, जिससे उत्तर भाई बनता है।<br><b>शॉर्टकट:</b> वक्ता (\"मेरे …\") से बाहर की ओर, एक-एक कड़ी खोलिए।</p>"
    }
   },
   {
    "title": {
     "en": "Example 6: odd one out",
     "hi": "उदाहरण 6: अलग पद पहचानिए"
    },
    "body": {
     "en": "<p>(a) Find the odd one: <b>27, 64, 125, 144, 216</b>.<br>Step 1 — test properties: 27 = 3³, 64 = 4³, 125 = 5³, 216 = 6³ — cubes.<br>Step 2 — 144 = 12², a square, not a cube. <b>Odd one: 144</b>. (Careful: 64 is both 8² and 4³ — it still fits \"cube\".)<br>(b) Find the odd one: <b>ACE, BDF, GIK, MOQ, PRU</b>.<br>Step 1 — positions: ACE 1-3-5, BDF 2-4-6, GIK 7-9-11, MOQ 13-15-17 — gaps +2, +2.<br>Step 2 — PRU = 16-18-21 — gaps +2, +3. <b>Odd one: PRU</b>.<br><b>Shortcut:</b> test in order — even/odd, prime, square, cube, divisibility, letter gaps.</p>",
     "hi": "<p>(क) अलग पद ज्ञात कीजिए: <b>27, 64, 125, 144, 216</b>।<br>चरण 1 — गुण परखिए: 27 = 3³, 64 = 4³, 125 = 5³, 216 = 6³ — घन।<br>चरण 2 — 144 = 12², वर्ग है, घन नहीं। <b>अलग: 144</b>। (सावधान: 64, 8² भी है और 4³ भी — यह \"घन\" में फिट है।)<br>(ख) अलग पद ज्ञात कीजिए: <b>ACE, BDF, GIK, MOQ, PRU</b>।<br>चरण 1 — स्थान: ACE 1-3-5, BDF 2-4-6, GIK 7-9-11, MOQ 13-15-17 — अंतर +2, +2।<br>चरण 2 — PRU = 16-18-21 — अंतर +2, +3। <b>अलग: PRU</b>।<br><b>शॉर्टकट:</b> क्रम से परखिए — सम/विषम, अभाज्य, वर्ग, घन, विभाज्यता, अक्षर-अंतर।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Blood-relation family tree",
     "hi": "रक्त-संबंध वंश-वृक्ष"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 258\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"20\" class=\"tt\" text-anchor=\"middle\">Family tree: how is A related to E?</text><text x=\"14\" y=\"59\" class=\"ts\" text-anchor=\"start\">Gen 1</text><text x=\"14\" y=\"129\" class=\"ts\" text-anchor=\"start\">Gen 2</text><text x=\"14\" y=\"209\" class=\"ts\" text-anchor=\"start\">Gen 3</text><line x1=\"130\" y1=\"70\" x2=\"130\" y2=\"110\" class=\"ln\"/><line x1=\"155\" y1=\"121\" x2=\"205\" y2=\"121\" class=\"ln\"/><line x1=\"155\" y1=\"129\" x2=\"205\" y2=\"129\" class=\"ln\"/><line x1=\"180\" y1=\"129\" x2=\"180\" y2=\"170\" class=\"ln\"/><line x1=\"130\" y1=\"170\" x2=\"230\" y2=\"170\" class=\"ln\"/><line x1=\"130\" y1=\"170\" x2=\"130\" y2=\"190\" class=\"ln\"/><line x1=\"230\" y1=\"170\" x2=\"230\" y2=\"190\" class=\"ln\"/><rect x=\"105\" y=\"40\" width=\"50\" height=\"30\" rx=\"6\" class=\"ln f5\"/><text x=\"130\" y=\"59\" class=\"tb\" text-anchor=\"middle\">E  −</text><rect x=\"105\" y=\"110\" width=\"50\" height=\"30\" rx=\"6\" class=\"ln f1\"/><text x=\"130\" y=\"129\" class=\"tb\" text-anchor=\"middle\">D  +</text><rect x=\"205\" y=\"110\" width=\"50\" height=\"30\" rx=\"6\" class=\"ln f5\"/><text x=\"230\" y=\"129\" class=\"tb\" text-anchor=\"middle\">C  −</text><rect x=\"105\" y=\"190\" width=\"50\" height=\"30\" rx=\"6\" class=\"ln f1\"/><text x=\"130\" y=\"209\" class=\"tb\" text-anchor=\"middle\">A  +</text><rect x=\"205\" y=\"190\" width=\"50\" height=\"30\" rx=\"6\" class=\"ln f5\"/><text x=\"230\" y=\"209\" class=\"tb\" text-anchor=\"middle\">B  −</text><text x=\"180\" y=\"108\" class=\"ts\" text-anchor=\"middle\">married</text><text x=\"180\" y=\"186\" class=\"ts\" text-anchor=\"middle\">siblings</text><rect x=\"282\" y=\"104\" width=\"106\" height=\"58\" rx=\"6\" class=\"ln F2\"/><text x=\"335\" y=\"130\" class=\"tw\" text-anchor=\"middle\">A is E's</text><text x=\"335\" y=\"144\" class=\"tw\" text-anchor=\"middle\">grandson</text><text x=\"200\" y=\"242\" class=\"ts\" text-anchor=\"middle\">+ male · − female · = couple · — siblings · | child</text></svg>",
    "caption": {
     "en": "E (female) is at the top; her son D is married to C; their children are A (male) and B (female). A is two generations below E through a son, so A is E's grandson.",
     "hi": "सबसे ऊपर E (स्त्री); उसका बेटा D, C से विवाहित (married); उनकी संतानें A (पुरुष) और B (स्त्री) — भाई-बहन (siblings)। A, बेटे के माध्यम से E से दो पीढ़ी नीचे है, इसलिए A, E का पोता (grandson) है। + = पुरुष, − = स्त्री।"
    }
   },
   {
    "title": {
     "en": "Coding: find the rule, apply it",
     "hi": "कूट: नियम खोजिए, लागू कीजिए"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 234\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Find the rule, then apply it</text><text x=\"70\" y=\"44\" class=\"ts\" text-anchor=\"middle\">Given: RAIN → OJBS</text><text x=\"265\" y=\"44\" class=\"ts\" text-anchor=\"middle\">Asked: CLOUD → ?</text><rect x=\"18\" y=\"52\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"30\" y=\"70\" class=\"tb\" text-anchor=\"middle\">R</text><rect x=\"44\" y=\"52\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"56\" y=\"70\" class=\"tb\" text-anchor=\"middle\">A</text><rect x=\"70\" y=\"52\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"82\" y=\"70\" class=\"tb\" text-anchor=\"middle\">I</text><rect x=\"96\" y=\"52\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"108\" y=\"70\" class=\"tb\" text-anchor=\"middle\">N</text><rect x=\"200\" y=\"52\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"212\" y=\"70\" class=\"tb\" text-anchor=\"middle\">C</text><rect x=\"226\" y=\"52\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"238\" y=\"70\" class=\"tb\" text-anchor=\"middle\">L</text><rect x=\"252\" y=\"52\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"264\" y=\"70\" class=\"tb\" text-anchor=\"middle\">O</text><rect x=\"278\" y=\"52\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"290\" y=\"70\" class=\"tb\" text-anchor=\"middle\">U</text><rect x=\"304\" y=\"52\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f1\"/><text x=\"316\" y=\"70\" class=\"tb\" text-anchor=\"middle\">D</text><line x1=\"70\" y1=\"82\" x2=\"70\" y2=\"106\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"265\" y1=\"82\" x2=\"265\" y2=\"106\" class=\"ln\" marker-end=\"url(#arr)\"/><text x=\"78\" y=\"98\" class=\"ts\" text-anchor=\"start\">reverse</text><text x=\"273\" y=\"98\" class=\"ts\" text-anchor=\"start\">reverse</text><rect x=\"18\" y=\"108\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f3\"/><text x=\"30\" y=\"126\" class=\"tb\" text-anchor=\"middle\">N</text><rect x=\"44\" y=\"108\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f3\"/><text x=\"56\" y=\"126\" class=\"tb\" text-anchor=\"middle\">I</text><rect x=\"70\" y=\"108\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f3\"/><text x=\"82\" y=\"126\" class=\"tb\" text-anchor=\"middle\">A</text><rect x=\"96\" y=\"108\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f3\"/><text x=\"108\" y=\"126\" class=\"tb\" text-anchor=\"middle\">R</text><rect x=\"200\" y=\"108\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f3\"/><text x=\"212\" y=\"126\" class=\"tb\" text-anchor=\"middle\">D</text><rect x=\"226\" y=\"108\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f3\"/><text x=\"238\" y=\"126\" class=\"tb\" text-anchor=\"middle\">U</text><rect x=\"252\" y=\"108\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f3\"/><text x=\"264\" y=\"126\" class=\"tb\" text-anchor=\"middle\">O</text><rect x=\"278\" y=\"108\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f3\"/><text x=\"290\" y=\"126\" class=\"tb\" text-anchor=\"middle\">L</text><rect x=\"304\" y=\"108\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f3\"/><text x=\"316\" y=\"126\" class=\"tb\" text-anchor=\"middle\">C</text><line x1=\"70\" y1=\"138\" x2=\"70\" y2=\"162\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"265\" y1=\"138\" x2=\"265\" y2=\"162\" class=\"ln\" marker-end=\"url(#arr)\"/><text x=\"78\" y=\"154\" class=\"ts\" text-anchor=\"start\">+1 each</text><text x=\"273\" y=\"154\" class=\"ts\" text-anchor=\"start\">+1 each</text><rect x=\"18\" y=\"164\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"30\" y=\"182\" class=\"tb\" text-anchor=\"middle\">O</text><rect x=\"44\" y=\"164\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"56\" y=\"182\" class=\"tb\" text-anchor=\"middle\">J</text><rect x=\"70\" y=\"164\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"82\" y=\"182\" class=\"tb\" text-anchor=\"middle\">B</text><rect x=\"96\" y=\"164\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"108\" y=\"182\" class=\"tb\" text-anchor=\"middle\">S</text><rect x=\"200\" y=\"164\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"212\" y=\"182\" class=\"tb\" text-anchor=\"middle\">E</text><rect x=\"226\" y=\"164\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"238\" y=\"182\" class=\"tb\" text-anchor=\"middle\">V</text><rect x=\"252\" y=\"164\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"264\" y=\"182\" class=\"tb\" text-anchor=\"middle\">P</text><rect x=\"278\" y=\"164\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"290\" y=\"182\" class=\"tb\" text-anchor=\"middle\">M</text><rect x=\"304\" y=\"164\" width=\"24\" height=\"28\" rx=\"3\" class=\"ln f2\"/><text x=\"316\" y=\"182\" class=\"tb\" text-anchor=\"middle\">D</text><text x=\"70\" y=\"212\" class=\"ts\" text-anchor=\"middle\">matches the code ✔</text><text x=\"265\" y=\"212\" class=\"tb\" text-anchor=\"middle\">answer: EVPMD</text></svg>",
    "caption": {
     "en": "Left: RAIN is reversed (NIAR) and each letter shifted +1 to give OJBS. Right: the same two steps turn CLOUD into EVPMD.",
     "hi": "बायाँ: RAIN को उलटा (NIAR) और हर अक्षर +1 खिसकाकर OJBS बना। दायाँ: वही दो चरण CLOUD को EVPMD बनाते हैं। reverse = उलटना, +1 each = हर अक्षर एक आगे।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Assuming gender from a name. Use only \"he/she\", \"son/daughter\", \"brother/sister\" given in the question.",
    "hi": "नाम से लिंग मान लेना। केवल प्रश्न में दिए \"वह (पु./स्त्री)\", \"बेटा/बेटी\", \"भाई/बहन\" का उपयोग कीजिए।"
   },
   {
    "en": "Testing a constant shift and giving up when it fails. Try reversing the word before anything else.",
    "hi": "स्थिर खिसकाव परखकर असफल होने पर छोड़ देना। उससे पहले शब्द उलटकर देखिए।"
   },
   {
    "en": "Solving blood relations in your head. Always draw the tree with + / − and generation lines.",
    "hi": "रक्त-संबंध मन में हल करना। हमेशा + / − और पीढ़ी-रेखाओं के साथ वृक्ष बनाइए।"
   },
   {
    "en": "Calling 64 the odd one among cubes because it is also a square. It is still a cube; look for a number that breaks the common property.",
    "hi": "64 को घनों में अलग मानना क्योंकि वह वर्ग भी है। वह फिर भी घन है; वह संख्या खोजिए जो साझा गुण तोड़े।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "If GOLD → HPME, then RAIN → ?",
     "hi": "यदि GOLD → HPME, तो RAIN → ?"
    },
    "a": {
     "en": "SBJO (+1 each).",
     "hi": "SBJO (हर अक्षर +1)।"
    }
   },
   {
    "q": {
     "en": "Opposite letter of K?",
     "hi": "K का विपरीत अक्षर?"
    },
    "a": {
     "en": "P (11 + 16 = 27).",
     "hi": "P (11 + 16 = 27)।"
    }
   },
   {
    "q": {
     "en": "My mother's only brother's son is my ___.",
     "hi": "मेरी माँ के इकलौते भाई का बेटा मेरा ___ है।"
    },
    "a": {
     "en": "Cousin (maternal uncle's son).",
     "hi": "ममेरा भाई (मामा का बेटा)।"
    }
   },
   {
    "q": {
     "en": "Odd one: 11, 13, 17, 21, 23",
     "hi": "अलग पद: 11, 13, 17, 21, 23"
    },
    "a": {
     "en": "21 (not prime: 3 × 7).",
     "hi": "21 (अभाज्य नहीं: 3 × 7)।"
    }
   }
  ]
 },
 "p5-t3": {
  "level": 2,
  "minutes": 40,
  "before": {
   "en": "Memorise the fraction–percent table (1/2 to 1/12) before starting. Every shortcut here is faster if you can switch 1/8 ↔ 12.5% without thinking.",
   "hi": "शुरू करने से पहले भिन्न–प्रतिशत तालिका (1/2 से 1/12) याद कीजिए। यदि आप बिना सोचे 1/8 ↔ 12.5% बदल सकें, तो यहाँ का हर शॉर्टकट तेज़ होगा।"
  },
  "goals": [
   {
    "en": "Compare fractions quickly by decimals or cross-multiplication.",
    "hi": "दशमलव या तिर्यक गुणन से भिन्नों की तुलना जल्दी कर सकेंगे।"
   },
   {
    "en": "Convert \"more than\" into \"less than\" percentages and handle successive changes.",
    "hi": "\"अधिक\" को \"कम\" प्रतिशत में बदल सकेंगे और क्रमिक परिवर्तन हल कर सकेंगे।"
   },
   {
    "en": "Divide amounts in a ratio and combine two ratios.",
    "hi": "राशि को अनुपात में बाँट सकेंगे और दो अनुपात जोड़ सकेंगे।"
   },
   {
    "en": "Solve profit, loss and discount questions with the m − d − md/100 shortcut.",
    "hi": "m − d − md/100 शॉर्टकट से लाभ, हानि और छूट के प्रश्न हल कर सकेंगे।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Example 1: which fraction is largest?",
     "hi": "उदाहरण 1: सबसे बड़ी भिन्न कौन?"
    },
    "body": {
     "en": "<p>Which is largest: <b>3/7, 5/11, 4/9, 2/5</b>?<br>Method A — decimals: 3/7 = 0.429, 5/11 = 0.455, 4/9 = 0.444, 2/5 = 0.400.<br>Largest = <b>5/11</b>.<br>Method B — cross-multiply two at a time: 5/11 vs 4/9 → 5×9 = 45 and 4×11 = 44; 45 &gt; 44, so 5/11 &gt; 4/9. 5/11 vs 3/7 → 35 vs 33 → 5/11 bigger.<br><b>Shortcut:</b> compare each fraction with 1/2 first. Here all are just below 1/2, so ask \"how far below?\": 5/11 is short of half by 0.5/11, the smallest gap. Cross-multiplication never needs a calculator.</p>",
     "hi": "<p>सबसे बड़ी कौन: <b>3/7, 5/11, 4/9, 2/5</b>?<br>विधि A — दशमलव: 3/7 = 0.429, 5/11 = 0.455, 4/9 = 0.444, 2/5 = 0.400।<br>सबसे बड़ी = <b>5/11</b>।<br>विधि B — दो-दो का तिर्यक गुणन: 5/11 बनाम 4/9 → 5×9 = 45 और 4×11 = 44; 45 &gt; 44, इसलिए 5/11 &gt; 4/9। 5/11 बनाम 3/7 → 35 बनाम 33 → 5/11 बड़ी।<br><b>शॉर्टकट:</b> पहले हर भिन्न की 1/2 से तुलना कीजिए। यहाँ सब 1/2 से थोड़ी कम हैं, तो पूछिए \"कितनी कम?\": 5/11 आधे से केवल 0.5/11 कम है, सबसे छोटा अंतर। तिर्यक गुणन में कैलकुलेटर नहीं चाहिए।</p>"
    }
   },
   {
    "title": {
     "en": "Example 2: \"more than\" flipped to \"less than\"",
     "hi": "उदाहरण 2: \"अधिक\" को \"कम\" में पलटना"
    },
    "body": {
     "en": "<p>Ravi's income is <b>20% more</b> than Sita's. By what percent is Sita's income <b>less</b> than Ravi's?<br>Step 1 — take Sita = 100, so Ravi = 120.<br>Step 2 — difference = 20, but now compare with <b>Ravi's</b> income (the new base): 20/120 × 100.<br>Step 3 — = 1/6 × 100 = <b>16.67%</b>.<br>Formula: r/(100 + r) × 100. Same idea: if the price of sugar rises 25%, to keep spending the same a family must cut consumption by 25/125 × 100 = <b>20%</b>.<br><b>Shortcut:</b> \"more → less\" divide by the bigger base (100 + r); \"less → more\" divide by the smaller base (100 − r).</p>",
     "hi": "<p>रवि की आय सीता से <b>20% अधिक</b> है। सीता की आय रवि से कितने प्रतिशत <b>कम</b> है?<br>चरण 1 — सीता = 100 मानिए, तो रवि = 120।<br>चरण 2 — अंतर = 20, पर अब तुलना <b>रवि</b> की आय (नया आधार) से: 20/120 × 100।<br>चरण 3 — = 1/6 × 100 = <b>16.67%</b>।<br>सूत्र: r/(100 + r) × 100। यही विचार: यदि चीनी का दाम 25% बढ़े, तो खर्च वही रखने के लिए परिवार को खपत 25/125 × 100 = <b>20%</b> घटानी होगी।<br><b>शॉर्टकट:</b> \"अधिक → कम\" में बड़े आधार (100 + r) से भाग; \"कम → अधिक\" में छोटे आधार (100 − r) से भाग।</p>"
    }
   },
   {
    "title": {
     "en": "Example 3: successive percentage changes",
     "hi": "उदाहरण 3: क्रमिक प्रतिशत परिवर्तन"
    },
    "body": {
     "en": "<p>A price rises <b>20%</b> and then falls <b>10%</b>. Net change? (Diagram 2)<br>Step 1 — start at 100. After +20%: 120.<br>Step 2 — 10% of 120 = 12, so 120 − 12 = 108.<br>Step 3 — net = 108 − 100 = <b>+8%</b>.<br>Formula: a + b + ab/100 = 20 + (−10) + (20 × −10)/100 = 20 − 10 − 2 = 8%.<br>Population example: a town of 50,000 grows 10% a year for 2 years → net 10 + 10 + 1 = 21% → 50,000 × 1.21 = <b>60,500</b>.<br><b>Shortcut:</b> +10% then −10% is never zero — it is −1% (10 − 10 − 1).</p>",
     "hi": "<p>दाम <b>20%</b> बढ़ता है और फिर <b>10%</b> घटता है। शुद्ध परिवर्तन? (चित्र 2)<br>चरण 1 — 100 से शुरू। +20% के बाद: 120।<br>चरण 2 — 120 का 10% = 12, तो 120 − 12 = 108।<br>चरण 3 — शुद्ध = 108 − 100 = <b>+8%</b>।<br>सूत्र: a + b + ab/100 = 20 + (−10) + (20 × −10)/100 = 20 − 10 − 2 = 8%।<br>जनसंख्या उदाहरण: 50,000 का कस्बा 2 वर्ष तक हर वर्ष 10% बढ़े → शुद्ध 10 + 10 + 1 = 21% → 50,000 × 1.21 = <b>60,500</b>।<br><b>शॉर्टकट:</b> +10% फिर −10% कभी शून्य नहीं — यह −1% है (10 − 10 − 1)।</p>"
    }
   },
   {
    "title": {
     "en": "Example 4: dividing and combining ratios",
     "hi": "उदाहरण 4: अनुपात में बाँटना और जोड़ना"
    },
    "body": {
     "en": "<p>(a) Divide <b>₹2,400</b> among A, B, C in the ratio <b>3 : 4 : 5</b>. (Diagram 1)<br>Step 1 — total parts = 3 + 4 + 5 = 12.<br>Step 2 — one part = 2,400 ÷ 12 = ₹200.<br>Step 3 — A = 3 × 200 = <b>₹600</b>, B = <b>₹800</b>, C = <b>₹1,000</b>. Check: 600 + 800 + 1,000 = 2,400 ✔.<br>(b) A : B = 3 : 4 and B : C = 6 : 5. Find A : B : C.<br>Step 1 — B appears as 4 and 6; LCM = 12.<br>Step 2 — A : B = 9 : 12 (×3), B : C = 12 : 10 (×2).<br>Step 3 — A : B : C = <b>9 : 12 : 10</b>.<br><b>Shortcut:</b> find the value of one part first.</p>",
     "hi": "<p>(क) <b>₹2,400</b> को A, B, C में <b>3 : 4 : 5</b> के अनुपात में बाँटिए। (चित्र 1)<br>चरण 1 — कुल भाग = 3 + 4 + 5 = 12।<br>चरण 2 — एक भाग = 2,400 ÷ 12 = ₹200।<br>चरण 3 — A = 3 × 200 = <b>₹600</b>, B = <b>₹800</b>, C = <b>₹1,000</b>। जाँच: 600 + 800 + 1,000 = 2,400 ✔।<br>(ख) A : B = 3 : 4 और B : C = 6 : 5। A : B : C ज्ञात कीजिए।<br>चरण 1 — B, 4 और 6 के रूप में है; LCM = 12।<br>चरण 2 — A : B = 9 : 12 (×3), B : C = 12 : 10 (×2)।<br>चरण 3 — A : B : C = <b>9 : 12 : 10</b>।<br><b>शॉर्टकट:</b> पहले एक भाग का मान निकालिए।</p>"
    }
   },
   {
    "title": {
     "en": "Example 5: profit with mark-up and discount",
     "hi": "उदाहरण 5: अंकन और छूट के साथ लाभ"
    },
    "body": {
     "en": "<p>(a) A bag bought for <b>₹640</b> is sold for <b>₹720</b>. Profit %?<br>Profit = 80; profit % = 80/640 × 100 = <b>12.5%</b> (always on cost price).<br>(b) A trader marks goods <b>25%</b> above cost and gives a <b>12%</b> discount. Profit %? (Diagram 3)<br>Step 1 — CP = 100, so MP = 125.<br>Step 2 — discount = 12% of 125 = 15, so SP = 110.<br>Step 3 — profit = 10 on CP 100 = <b>10%</b>.<br>Formula: m − d − md/100 = 25 − 12 − 3 = 10%.<br><b>Shortcut:</b> profit and loss are on <b>C</b>ost price; discount is on <b>M</b>arked price — \"C for cost, M for marked\".</p>",
     "hi": "<p>(क) <b>₹640</b> में खरीदा बैग <b>₹720</b> में बेचा। लाभ %?<br>लाभ = 80; लाभ % = 80/640 × 100 = <b>12.5%</b> (हमेशा क्रय मूल्य पर)।<br>(ख) व्यापारी माल पर लागत से <b>25%</b> अधिक अंकित करता है और <b>12%</b> छूट देता है। लाभ %? (चित्र 3)<br>चरण 1 — क्रय मूल्य = 100, तो अंकित मूल्य = 125।<br>चरण 2 — छूट = 125 का 12% = 15, तो विक्रय मूल्य = 110।<br>चरण 3 — लाभ = 100 पर 10 = <b>10%</b>।<br>सूत्र: m − d − md/100 = 25 − 12 − 3 = 10%।<br><b>शॉर्टकट:</b> लाभ और हानि <b>क्रय मूल्य (CP)</b> पर; छूट <b>अंकित मूल्य (MP)</b> पर — \"C for cost, M for marked\"।</p>"
    }
   },
   {
    "title": {
     "en": "Example 6: same selling price, gain and loss",
     "hi": "उदाहरण 6: समान विक्रय मूल्य, लाभ और हानि"
    },
    "body": {
     "en": "<p>Two phones are sold for <b>₹960 each</b>, one at <b>20% gain</b> and the other at <b>20% loss</b>. Overall result?<br>Step 1 — CP of first = 960 ÷ 1.2 = ₹800.<br>Step 2 — CP of second = 960 ÷ 0.8 = ₹1,200.<br>Step 3 — total CP = 2,000; total SP = 1,920; loss = 80.<br>Step 4 — loss % = 80/2,000 × 100 = <b>4% loss</b>.<br>Formula: when SP is the same and gain% = loss% = x, the result is always a <b>loss of x²/100 %</b> = 20²/100 = 4%.<br><b>Shortcut:</b> the answer is never \"no profit, no loss\"; the item sold at a loss had the bigger cost.</p>",
     "hi": "<p>दो फ़ोन <b>₹960 प्रत्येक</b> में बेचे गए, एक <b>20% लाभ</b> पर और दूसरा <b>20% हानि</b> पर। कुल परिणाम?<br>चरण 1 — पहले का क्रय मूल्य = 960 ÷ 1.2 = ₹800।<br>चरण 2 — दूसरे का क्रय मूल्य = 960 ÷ 0.8 = ₹1,200।<br>चरण 3 — कुल क्रय मूल्य = 2,000; कुल विक्रय मूल्य = 1,920; हानि = 80।<br>चरण 4 — हानि % = 80/2,000 × 100 = <b>4% हानि</b>।<br>सूत्र: जब विक्रय मूल्य समान हो और लाभ% = हानि% = x, तो परिणाम हमेशा <b>x²/100 % हानि</b> = 20²/100 = 4%।<br><b>शॉर्टकट:</b> उत्तर कभी \"न लाभ न हानि\" नहीं; हानि पर बिकी वस्तु का क्रय मूल्य बड़ा था।</p>"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Ratio bar model",
     "hi": "अनुपात पट्टी मॉडल"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">₹2,400 shared in the ratio 3 : 4 : 5</text><text x=\"200\" y=\"46\" class=\"ts\" text-anchor=\"middle\">3 + 4 + 5 = 12 parts → ₹2,400 ÷ 12 = ₹200 per part</text><rect x=\"20\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f1\"/><text x=\"35\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"50\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f1\"/><text x=\"65\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"80\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f1\"/><text x=\"95\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"110\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f2\"/><text x=\"125\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"140\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f2\"/><text x=\"155\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"170\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f2\"/><text x=\"185\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"200\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f2\"/><text x=\"215\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"230\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f3\"/><text x=\"245\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"260\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f3\"/><text x=\"275\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"290\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f3\"/><text x=\"305\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"320\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f3\"/><text x=\"335\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><rect x=\"350\" y=\"56\" width=\"30\" height=\"36\" rx=\"2\" class=\"ln f3\"/><text x=\"365\" y=\"78\" class=\"ts\" text-anchor=\"middle\">200</text><path d=\"M22 100 v6 h86 v-6\" class=\"ln\"/><path d=\"M112 100 v6 h116 v-6\" class=\"ln\"/><path d=\"M232 100 v6 h146 v-6\" class=\"ln\"/><text x=\"65\" y=\"124\" class=\"tb\" text-anchor=\"middle\">A: 3 × 200</text><text x=\"65\" y=\"139\" class=\"t\" text-anchor=\"middle\">= ₹600</text><text x=\"170\" y=\"124\" class=\"tb\" text-anchor=\"middle\">B: 4 × 200</text><text x=\"170\" y=\"139\" class=\"t\" text-anchor=\"middle\">= ₹800</text><text x=\"305\" y=\"124\" class=\"tb\" text-anchor=\"middle\">C: 5 × 200</text><text x=\"305\" y=\"139\" class=\"t\" text-anchor=\"middle\">= ₹1,000</text><text x=\"200\" y=\"166\" class=\"ts\" text-anchor=\"middle\">share = total × own parts ÷ sum of parts</text></svg>",
    "caption": {
     "en": "₹2,400 drawn as 12 equal blocks of ₹200; A takes 3 blocks, B 4 and C 5.",
     "hi": "₹2,400 को ₹200 के 12 बराबर खानों में दिखाया गया; A को 3 खाने (₹600), B को 4 (₹800) और C को 5 (₹1,000)। share = हिस्सा।"
    }
   },
   {
    "title": {
     "en": "Percentage change flow",
     "hi": "प्रतिशत परिवर्तन प्रवाह"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Successive change: +20% then −10%</text><circle cx=\"60\" cy=\"90\" r=\"30\" class=\"ln f6\"/><text x=\"60\" y=\"95\" class=\"tb\" text-anchor=\"middle\">100</text><circle cx=\"200\" cy=\"90\" r=\"30\" class=\"ln f2\"/><text x=\"200\" y=\"95\" class=\"tb\" text-anchor=\"middle\">120</text><circle cx=\"340\" cy=\"90\" r=\"30\" class=\"ln f3\"/><text x=\"340\" y=\"95\" class=\"tb\" text-anchor=\"middle\">108</text><line x1=\"90\" y1=\"90\" x2=\"169\" y2=\"90\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"230\" y1=\"90\" x2=\"309\" y2=\"90\" class=\"ln\" marker-end=\"url(#arr)\"/><text x=\"130\" y=\"80\" class=\"tb\" text-anchor=\"middle\">+20%</text><text x=\"130\" y=\"110\" class=\"ts\" text-anchor=\"middle\">+20</text><text x=\"270\" y=\"80\" class=\"tb\" text-anchor=\"middle\">−10% of 120</text><text x=\"270\" y=\"110\" class=\"ts\" text-anchor=\"middle\">−12</text><text x=\"200\" y=\"148\" class=\"tb\" text-anchor=\"middle\">net = 20 − 10 + (20 × −10) ÷ 100 = +8%</text><text x=\"200\" y=\"170\" class=\"ts\" text-anchor=\"middle\">start from 100: the final number is the answer</text></svg>",
    "caption": {
     "en": "Start at 100, add 20% to reach 120, take 10% of 120 away to reach 108: the net change is +8%.",
     "hi": "100 से शुरू, 20% जोड़कर 120, फिर 120 का 10% घटाकर 108: शुद्ध परिवर्तन (net) +8%।"
    }
   },
   {
    "title": {
     "en": "CP, SP and MP on a number line",
     "hi": "संख्या रेखा पर CP, SP और MP"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Cost price → marked price → selling price</text><text x=\"200\" y=\"42\" class=\"ts\" text-anchor=\"middle\">mark-up 25% on CP, then discount 12% on MP</text><line x1=\"24\" y1=\"110\" x2=\"382\" y2=\"110\" class=\"ln\" marker-end=\"url(#arr)\"/><line x1=\"30\" y1=\"104\" x2=\"30\" y2=\"116\" class=\"ln\"/><text x=\"30\" y=\"132\" class=\"ts\" text-anchor=\"middle\">90</text><line x1=\"115\" y1=\"104\" x2=\"115\" y2=\"116\" class=\"ln\"/><text x=\"115\" y=\"132\" class=\"ts\" text-anchor=\"middle\">100</text><line x1=\"200\" y1=\"104\" x2=\"200\" y2=\"116\" class=\"ln\"/><text x=\"200\" y=\"132\" class=\"ts\" text-anchor=\"middle\">110</text><line x1=\"285\" y1=\"104\" x2=\"285\" y2=\"116\" class=\"ln\"/><text x=\"285\" y=\"132\" class=\"ts\" text-anchor=\"middle\">120</text><line x1=\"370\" y1=\"104\" x2=\"370\" y2=\"116\" class=\"ln\"/><text x=\"370\" y=\"132\" class=\"ts\" text-anchor=\"middle\">130</text><path d=\"M115 80 v-6 h85 v6\" class=\"ln2\"/><text x=\"157.5\" y=\"66\" class=\"ts\" text-anchor=\"middle\">profit 10 = 10% of CP</text><circle cx=\"115\" cy=\"110\" r=\"7\" class=\"ln F1\"/><circle cx=\"200\" cy=\"110\" r=\"7\" class=\"ln F2\"/><circle cx=\"328\" cy=\"110\" r=\"7\" class=\"ln F4\"/><text x=\"115\" y=\"96\" class=\"tb\" text-anchor=\"middle\">CP</text><text x=\"200\" y=\"96\" class=\"tb\" text-anchor=\"middle\">SP</text><text x=\"328\" y=\"96\" class=\"tb\" text-anchor=\"middle\">MP</text><path d=\"M200 142 v6 h128 v-6\" class=\"ln2\"/><text x=\"264\" y=\"164\" class=\"ts\" text-anchor=\"middle\">discount 15 = 12% of MP</text><text x=\"200\" y=\"188\" class=\"ts\" text-anchor=\"middle\">shortcut: 25 − 12 − (25 × 12) ÷ 100 = 10%</text></svg>",
    "caption": {
     "en": "With CP = 100: marked price 125, selling price 110 after a 12% discount. Profit is measured on CP; discount on MP.",
     "hi": "क्रय मूल्य (CP) = 100: अंकित मूल्य (MP) 125, 12% छूट के बाद विक्रय मूल्य (SP) 110। लाभ CP पर मापा जाता है; छूट (discount) MP पर।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Thinking 25% more means the other is 25% less. It is 25/125 = 20% less.",
    "hi": "मानना कि 25% अधिक का अर्थ दूसरा 25% कम है। यह 25/125 = 20% कम है।"
   },
   {
    "en": "Adding successive percentages directly (+10% then −10% = 0). Use a + b + ab/100: result −1%.",
    "hi": "क्रमिक प्रतिशत सीधे जोड़ना (+10% फिर −10% = 0)। a + b + ab/100 लगाइए: परिणाम −1%।"
   },
   {
    "en": "Calculating profit % on selling price. Profit and loss are on cost price unless stated.",
    "hi": "लाभ % विक्रय मूल्य पर निकालना। जब तक न कहा जाए, लाभ-हानि क्रय मूल्य पर होते हैं।"
   },
   {
    "en": "Combining ratios without making the common term equal. Bring B to the LCM first.",
    "hi": "साझा पद बराबर किए बिना अनुपात जोड़ना। पहले B को LCM पर लाइए।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "A is 25% less than B. By what % is B more than A?",
     "hi": "A, B से 25% कम है। B, A से कितने % अधिक है?"
    },
    "a": {
     "en": "25/75 × 100 = 33.33%.",
     "hi": "25/75 × 100 = 33.33%।"
    }
   },
   {
    "q": {
     "en": "+30% then −20%: net change?",
     "hi": "+30% फिर −20%: शुद्ध परिवर्तन?"
    },
    "a": {
     "en": "30 − 20 − 6 = +4%.",
     "hi": "30 − 20 − 6 = +4%।"
    }
   },
   {
    "q": {
     "en": "₹900 in ratio 2 : 7. Larger share?",
     "hi": "₹900 का 2 : 7 में बँटवारा। बड़ा हिस्सा?"
    },
    "a": {
     "en": "900 × 7/9 = ₹700.",
     "hi": "900 × 7/9 = ₹700।"
    }
   },
   {
    "q": {
     "en": "1/8 as a percentage?",
     "hi": "1/8 प्रतिशत में?"
    },
    "a": {
     "en": "12.5%.",
     "hi": "12.5%।"
    }
   }
  ]
 },
 "p5-t4": {
  "level": 3,
  "minutes": 40,
  "before": {
   "en": "Recall: speed = distance ÷ time, and 1 km/h = 5/18 m/s. Keep 36, 54, 72 and 90 km/h = 10, 15, 20, 25 m/s ready.",
   "hi": "याद कीजिए: चाल = दूरी ÷ समय, और 1 किमी/घं = 5/18 मी/से। 36, 54, 72 और 90 किमी/घं = 10, 15, 20, 25 मी/से तैयार रखिए।"
  },
  "goals": [
   {
    "en": "Use the speed–distance–time triangle and unit conversion without error.",
    "hi": "चाल–दूरी–समय त्रिभुज और इकाई रूपांतरण बिना त्रुटि उपयोग कर सकेंगे।"
   },
   {
    "en": "Find average speed for equal distances and solve train and relative-speed problems.",
    "hi": "समान दूरी की औसत चाल निकाल सकेंगे और रेलगाड़ी व सापेक्ष चाल के प्रश्न हल कर सकेंगे।"
   },
   {
    "en": "Compute simple and compound interest and their 2-year difference.",
    "hi": "साधारण और चक्रवृद्धि ब्याज तथा 2 वर्ष का अंतर निकाल सकेंगे।"
   },
   {
    "en": "Solve average problems by working with sums.",
    "hi": "योगफल से काम करके औसत के प्रश्न हल कर सकेंगे।"
   }
  ],
  "steps": [
   {
    "title": {
     "en": "Example 1: the triangle and unit conversion",
     "hi": "उदाहरण 1: त्रिभुज और इकाई रूपांतरण"
    },
    "body": {
     "en": "<p>(a) A car covers <b>150 km in 2.5 hours</b>. Speed?<br>Cover S in the triangle (Diagram 1): S = D ÷ T = 150 ÷ 2.5 = <b>60 km/h</b>.<br>(b) Convert <b>90 km/h</b> to m/s.<br>90 × 5/18 = 450/18 = <b>25 m/s</b>.<br>(c) Convert <b>15 m/s</b> to km/h: 15 × 18/5 = <b>54 km/h</b>.<br><b>Shortcut:</b> going to m/s the number gets smaller, so multiply by the smaller fraction 5/18; going to km/h it gets bigger, so use 18/5. Before calculating, make all units match — metres with seconds, kilometres with hours. Most wrong answers in this topic come from mixed units, not from wrong arithmetic.</p>",
     "hi": "<p>(क) एक कार <b>2.5 घंटे में 150 किमी</b> चलती है। चाल?<br>त्रिभुज में S ढकिए (चित्र 1): S = D ÷ T = 150 ÷ 2.5 = <b>60 किमी/घं</b>।<br>(ख) <b>90 किमी/घं</b> को मी/से में बदलिए।<br>90 × 5/18 = 450/18 = <b>25 मी/से</b>।<br>(ग) <b>15 मी/से</b> को किमी/घं में: 15 × 18/5 = <b>54 किमी/घं</b>।<br><b>शॉर्टकट:</b> मी/से में जाने पर संख्या छोटी होती है, इसलिए छोटी भिन्न 5/18 से गुणा; किमी/घं में बड़ी होती है, इसलिए 18/5। गणना से पहले सभी इकाइयाँ मिलाइए — मीटर के साथ सेकंड, किलोमीटर के साथ घंटा। इस विषय की अधिकांश गलतियाँ मिली-जुली इकाइयों से आती हैं, गलत अंकगणित से नहीं।</p>"
    }
   },
   {
    "title": {
     "en": "Example 2: average speed is not the simple average",
     "hi": "उदाहरण 2: औसत चाल साधारण औसत नहीं"
    },
    "body": {
     "en": "<p>A cyclist goes to a village at <b>30 km/h</b> and returns the same way at <b>50 km/h</b>. Average speed?<br>Wrong: (30 + 50)/2 = 40.<br>Right formula for equal distances: 2xy/(x + y) = 2 × 30 × 50 / 80 = 3,000/80 = <b>37.5 km/h</b>.<br>Check with an easy distance, 150 km each way: going takes 150/30 = 5 h, returning 150/50 = 3 h; total 300 km in 8 h = 37.5 km/h ✔.<br><b>Why?</b> The cyclist spends more <b>time</b> at the slower speed, so the average leans towards 30. Average speed is always total distance ÷ total time, and for equal distances it is the harmonic mean — always a little less than the simple average.</p>",
     "hi": "<p>एक साइकिल सवार गाँव <b>30 किमी/घं</b> से जाता है और उसी रास्ते <b>50 किमी/घं</b> से लौटता है। औसत चाल?<br>गलत: (30 + 50)/2 = 40।<br>समान दूरी के लिए सही सूत्र: 2xy/(x + y) = 2 × 30 × 50 / 80 = 3,000/80 = <b>37.5 किमी/घं</b>।<br>आसान दूरी से जाँच, हर तरफ़ 150 किमी: जाने में 150/30 = 5 घं, लौटने में 150/50 = 3 घं; कुल 300 किमी 8 घं में = 37.5 किमी/घं ✔।<br><b>क्यों?</b> सवार धीमी चाल पर अधिक <b>समय</b> बिताता है, इसलिए औसत 30 की ओर झुकता है। औसत चाल हमेशा कुल दूरी ÷ कुल समय है, और समान दूरी के लिए यह हरात्मक माध्य है — हमेशा साधारण औसत से थोड़ा कम।</p>"
    }
   },
   {
    "title": {
     "en": "Example 3: trains crossing a pole and a bridge",
     "hi": "उदाहरण 3: खंभा और पुल पार करती रेलगाड़ी"
    },
    "body": {
     "en": "<p>A train <b>240 m</b> long runs at <b>54 km/h</b>.<br>Step 1 — speed in m/s: 54 × 5/18 = 15 m/s.<br>(a) Time to pass a pole: the train must move its own length. 240 ÷ 15 = <b>16 s</b>.<br>(b) Time to cross a <b>360 m</b> bridge: the front enters, and the rear must leave the far end (Diagram 2). Distance = 240 + 360 = 600 m. Time = 600 ÷ 15 = <b>40 s</b>.<br><b>Shortcut:</b> a pole, a man or a signal post has no length — distance = train length. A platform, bridge or tunnel has length — add it. Convert speed to m/s first, because lengths are in metres.</p>",
     "hi": "<b>240 मी</b> लंबी रेलगाड़ी <b>54 किमी/घं</b> से चल रही है।<br>चरण 1 — चाल मी/से में: 54 × 5/18 = 15 मी/से।<br>(क) खंभा पार करने का समय: रेलगाड़ी को अपनी लंबाई जितना चलना है। 240 ÷ 15 = <b>16 से</b>।<br>(ख) <b>360 मी</b> पुल पार करने का समय: आगे का भाग प्रवेश करता है, और पिछले भाग को दूसरे छोर से निकलना होता है (चित्र 2)। दूरी = 240 + 360 = 600 मी। समय = 600 ÷ 15 = <b>40 से</b>।<br><b>शॉर्टकट:</b> खंभा, आदमी या सिग्नल-खंभा की लंबाई नहीं होती — दूरी = रेलगाड़ी की लंबाई। प्लेटफ़ॉर्म, पुल या सुरंग की लंबाई होती है — जोड़िए। पहले चाल को मी/से में बदलिए, क्योंकि लंबाइयाँ मीटर में हैं।"
    }
   },
   {
    "title": {
     "en": "Example 4: relative speed",
     "hi": "उदाहरण 4: सापेक्ष चाल"
    },
    "body": {
     "en": "<p>Two trains, <b>150 m</b> and <b>100 m</b> long, run at <b>60 km/h</b> and <b>30 km/h</b>.<br>(a) Opposite directions: relative speed = 60 + 30 = 90 km/h = 90 × 5/18 = 25 m/s. Distance to cross each other = 150 + 100 = 250 m. Time = 250 ÷ 25 = <b>10 s</b>.<br>(b) Same direction: relative speed = 60 − 30 = 30 km/h = 30 × 5/18 = 25/3 m/s. Time = 250 ÷ (25/3) = 250 × 3/25 = <b>30 s</b>.<br><b>Shortcut:</b> opposite directions — add speeds; same direction — subtract. When two trains cross each other, the distance is always the sum of both lengths.</p>",
     "hi": "<p>दो रेलगाड़ियाँ, <b>150 मी</b> और <b>100 मी</b> लंबी, <b>60 किमी/घं</b> और <b>30 किमी/घं</b> से चल रही हैं।<br>(क) विपरीत दिशा: सापेक्ष चाल = 60 + 30 = 90 किमी/घं = 90 × 5/18 = 25 मी/से। एक-दूसरे को पार करने की दूरी = 150 + 100 = 250 मी। समय = 250 ÷ 25 = <b>10 से</b>।<br>(ख) एक ही दिशा: सापेक्ष चाल = 60 − 30 = 30 किमी/घं = 30 × 5/18 = 25/3 मी/से। समय = 250 ÷ (25/3) = 250 × 3/25 = <b>30 से</b>।<br><b>शॉर्टकट:</b> विपरीत दिशा — चालें जोड़िए; एक दिशा — घटाइए। जब दो रेलगाड़ियाँ एक-दूसरे को पार करें, तो दूरी हमेशा दोनों लंबाइयों का योग होती है।</p>"
    }
   },
   {
    "title": {
     "en": "Example 5: simple vs compound interest",
     "hi": "उदाहरण 5: साधारण बनाम चक्रवृद्धि ब्याज"
    },
    "body": {
     "en": "<b>₹8,000</b> at <b>5%</b> per annum for <b>2 years</b>. (Diagram 3)<br>SI = P × R × T / 100 = 8,000 × 5 × 2 / 100 = <b>₹800</b>.<br>CI: amount = 8,000 × (1.05)² = 8,000 × 1.1025 = ₹8,820, so CI = <b>₹820</b>.<br>Difference = 820 − 800 = <b>₹20</b>.<br>Shortcut formula: CI − SI (2 years) = P(R/100)² = 8,000 × (0.05)² = 8,000 × 0.0025 = 20 ✔. The ₹20 is simply interest earned on the first year's ₹400 interest (5% of 400).<br>Bonus: money doubles at SI in 8 years → interest = P in 8 years → R = 100/8 = <b>12.5%</b>.",
     "hi": "<b>₹8,000</b> पर <b>5%</b> वार्षिक दर से <b>2 वर्ष</b>। (चित्र 3)<br>साधारण ब्याज = P × R × T / 100 = 8,000 × 5 × 2 / 100 = <b>₹800</b>।<br>चक्रवृद्धि: मिश्रधन = 8,000 × (1.05)² = 8,000 × 1.1025 = ₹8,820, इसलिए CI = <b>₹820</b>।<br>अंतर = 820 − 800 = <b>₹20</b>।<br>शॉर्टकट सूत्र: CI − SI (2 वर्ष) = P(R/100)² = 8,000 × (0.05)² = 8,000 × 0.0025 = 20 ✔। ये ₹20 बस पहले वर्ष के ₹400 ब्याज पर मिला ब्याज है (400 का 5%)।<br>बोनस: साधारण ब्याज पर धन 8 वर्ष में दोगुना → 8 वर्ष में ब्याज = P → R = 100/8 = <b>12.5%</b>।"
    }
   },
   {
    "title": {
     "en": "Example 6: averages through sums",
     "hi": "उदाहरण 6: योगफल से औसत"
    },
    "body": {
     "en": "<p>The average of <b>6 numbers is 15</b>. When one more number is added, the average becomes <b>16</b>. Find the new number.<br>Step 1 — old sum = 6 × 15 = 90.<br>Step 2 — new sum = 7 × 16 = 112.<br>Step 3 — new number = 112 − 90 = <b>22</b>.<br>Quick check by \"balance\": the new number must lift 7 numbers by 1 each (7) above the old average 15 → 15 + 7 = 22 ✔.<br>Also remember: average of the first n natural numbers = (n + 1)/2, so for 1 to 50 it is <b>25.5</b>; average of evenly spaced numbers = (first + last)/2.<br><b>Shortcut:</b> never average the averages — convert to sums, add or remove, then divide.</p>",
     "hi": "<b>6 संख्याओं का औसत 15</b> है। एक और संख्या जोड़ने पर औसत <b>16</b> हो जाता है। नई संख्या ज्ञात कीजिए।<br>चरण 1 — पुराना योग = 6 × 15 = 90।<br>चरण 2 — नया योग = 7 × 16 = 112।<br>चरण 3 — नई संख्या = 112 − 90 = <b>22</b>।<br>\"संतुलन\" से त्वरित जाँच: नई संख्या को 7 संख्याओं को 1-1 बढ़ाना है (7), पुराने औसत 15 के ऊपर → 15 + 7 = 22 ✔।<br>यह भी याद रखें: पहली n प्राकृत संख्याओं का औसत = (n + 1)/2, तो 1 से 50 का <b>25.5</b>; समान अंतराल वाली संख्याओं का औसत = (पहली + अंतिम)/2।<br><b>शॉर्टकट:</b> औसतों का औसत कभी मत लीजिए — योग में बदलिए, जोड़िए या घटाइए, फिर भाग दीजिए।"
    }
   }
  ],
  "diagrams": [
   {
    "title": {
     "en": "Speed–distance–time triangle",
     "hi": "चाल–दूरी–समय त्रिभुज"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 232\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Speed–distance–time triangle</text><path d=\"M110 40 L30 190 L190 190 Z\" class=\"ln f1\"/><line x1=\"67\" y1=\"120\" x2=\"153\" y2=\"120\" class=\"ln\"/><line x1=\"110\" y1=\"120\" x2=\"110\" y2=\"190\" class=\"ln\"/><text x=\"110\" y=\"102\" class=\"tt\" text-anchor=\"middle\">D</text><text x=\"80\" y=\"165\" class=\"tt\" text-anchor=\"middle\">S</text><text x=\"140\" y=\"165\" class=\"tt\" text-anchor=\"middle\">T</text><text x=\"110\" y=\"212\" class=\"ts\" text-anchor=\"middle\">cover the letter you need</text><text x=\"220\" y=\"70\" class=\"tb\" text-anchor=\"start\">D = S × T</text><text x=\"220\" y=\"94\" class=\"tb\" text-anchor=\"start\">S = D ÷ T</text><text x=\"220\" y=\"118\" class=\"tb\" text-anchor=\"start\">T = D ÷ S</text><text x=\"220\" y=\"156\" class=\"t\" text-anchor=\"start\">km/h × 5/18 = m/s</text><text x=\"220\" y=\"176\" class=\"t\" text-anchor=\"start\">m/s × 18/5 = km/h</text><text x=\"220\" y=\"198\" class=\"ts\" text-anchor=\"start\">72 km/h = 20 m/s</text></svg>",
    "caption": {
     "en": "Distance on top, speed and time below. Cover the quantity you want: what is left shows the formula (side by side = multiply, one above the other = divide).",
     "hi": "ऊपर D = दूरी, नीचे S = चाल और T = समय। जो चाहिए उसे ढकिए: जो बचे वही सूत्र है (अगल-बगल = गुणा, ऊपर-नीचे = भाग)। साथ में इकाई रूपांतरण: किमी/घं × 5/18 = मी/से।"
    }
   },
   {
    "title": {
     "en": "Train crossing a bridge",
     "hi": "पुल पार करती रेलगाड़ी"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 214\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">Train crossing a bridge</text><text x=\"200\" y=\"44\" class=\"ts\" text-anchor=\"middle\">speed 54 km/h = 15 m/s</text><rect x=\"20\" y=\"84\" width=\"144\" height=\"22\" rx=\"6\" class=\"ln F1\"/><text x=\"92\" y=\"99\" class=\"tw\" text-anchor=\"middle\">train 240 m</text><circle cx=\"44\" cy=\"110\" r=\"4\" class=\"ln f6\"/><circle cx=\"140\" cy=\"110\" r=\"4\" class=\"ln f6\"/><rect x=\"164\" y=\"114\" width=\"216\" height=\"14\" rx=\"2\" class=\"ln f8\"/><text x=\"272\" y=\"146\" class=\"t\" text-anchor=\"middle\">bridge 360 m</text><line x1=\"164\" y1=\"60\" x2=\"164\" y2=\"128\" class=\"dash\"/><line x1=\"380\" y1=\"60\" x2=\"380\" y2=\"128\" class=\"dash\"/><text x=\"160\" y=\"70\" class=\"ts\" text-anchor=\"end\">start</text><text x=\"372\" y=\"70\" class=\"ts\" text-anchor=\"end\">far end</text><line x1=\"20\" y1=\"168\" x2=\"378\" y2=\"168\" class=\"hot\" marker-end=\"url(#arr)\"/><text x=\"20\" y=\"160\" class=\"ts\" text-anchor=\"start\">rear of train</text><text x=\"200\" y=\"188\" class=\"tb\" text-anchor=\"middle\">rear travels 240 + 360 = 600 m</text><text x=\"200\" y=\"205\" class=\"ts\" text-anchor=\"middle\">time = 600 ÷ 15 = 40 s</text></svg>",
    "caption": {
     "en": "The crossing ends only when the rear of the train leaves the far end, so the distance is train length plus bridge length (drawn to scale: 0.6 px per metre).",
     "hi": "पार करना तभी पूरा होता है जब रेलगाड़ी का पिछला भाग (rear) पुल के दूसरे छोर (far end) से निकल जाए, इसलिए दूरी = रेलगाड़ी की लंबाई + पुल की लंबाई = 600 मी; समय = 40 से।"
    }
   },
   {
    "title": {
     "en": "Simple vs compound interest over two years",
     "hi": "दो वर्षों में साधारण बनाम चक्रवृद्धि ब्याज"
    },
    "svg": "<svg class=\"dg\" viewBox=\"0 0 400 214\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"22\" class=\"tt\" text-anchor=\"middle\">₹8,000 at 5% for 2 years</text><text x=\"40\" y=\"74\" class=\"tt\" text-anchor=\"middle\">SI</text><rect x=\"70\" y=\"56\" width=\"140\" height=\"30\" rx=\"6\" class=\"ln f2\"/><text x=\"140\" y=\"75\" class=\"t\" text-anchor=\"middle\">Year 1: 400</text><rect x=\"210\" y=\"56\" width=\"140\" height=\"30\" rx=\"6\" class=\"ln f2\"/><text x=\"280\" y=\"75\" class=\"t\" text-anchor=\"middle\">Year 2: 400</text><text x=\"370\" y=\"76\" class=\"tb\" text-anchor=\"start\">800</text><text x=\"40\" y=\"134\" class=\"tt\" text-anchor=\"middle\">CI</text><rect x=\"70\" y=\"116\" width=\"140\" height=\"30\" rx=\"6\" class=\"ln f1\"/><text x=\"140\" y=\"135\" class=\"t\" text-anchor=\"middle\">Year 1: 400</text><rect x=\"210\" y=\"116\" width=\"140\" height=\"30\" rx=\"6\" class=\"ln f1\"/><text x=\"280\" y=\"135\" class=\"t\" text-anchor=\"middle\">Year 2: 400</text><rect x=\"350\" y=\"116\" width=\"14\" height=\"30\" rx=\"2\" class=\"ln F4\"/><text x=\"357\" y=\"108\" class=\"tb\" text-anchor=\"middle\">+20</text><text x=\"370\" y=\"160\" class=\"tb\" text-anchor=\"end\">820</text><text x=\"200\" y=\"184\" class=\"ts\" text-anchor=\"middle\">CI − SI (2 years) = interest on year-1 interest</text><text x=\"200\" y=\"200\" class=\"tb\" text-anchor=\"middle\">= 5% of 400 = ₹20 = P(R/100)²</text></svg>",
    "caption": {
     "en": "Both earn ₹400 a year on the principal. Under compound interest the second year also earns 5% on the first year's ₹400 — the extra ₹20 (red, enlarged).",
     "hi": "दोनों में मूलधन पर हर वर्ष ₹400 मिलते हैं। चक्रवृद्धि (CI) में दूसरे वर्ष पहले वर्ष के ₹400 ब्याज पर भी 5% मिलता है — अतिरिक्त ₹20 (लाल, बड़ा करके दिखाया)। SI = साधारण ब्याज।"
    }
   }
  ],
  "mistakes": [
   {
    "en": "Taking the simple average of two speeds for equal distances. Use 2xy/(x + y).",
    "hi": "समान दूरी के लिए दो चालों का साधारण औसत लेना। 2xy/(x + y) लगाइए।"
   },
   {
    "en": "Forgetting to add platform or bridge length. Only a pole or a man has no length.",
    "hi": "प्लेटफ़ॉर्म या पुल की लंबाई जोड़ना भूलना। केवल खंभे या आदमी की लंबाई नहीं होती।"
   },
   {
    "en": "Mixing km/h with metres. Convert to m/s (× 5/18) before using lengths in metres.",
    "hi": "किमी/घं को मीटर के साथ मिलाना। मीटर वाली लंबाई के साथ पहले मी/से (× 5/18) में बदलिए।"
   },
   {
    "en": "Adding or removing a number by averaging averages. Always work with sums.",
    "hi": "औसतों का औसत लेकर संख्या जोड़ना या घटाना। हमेशा योगफल से काम कीजिए।"
   }
  ],
  "check": [
   {
    "q": {
     "en": "36 km/h in m/s?",
     "hi": "36 किमी/घं मी/से में?"
    },
    "a": {
     "en": "10 m/s.",
     "hi": "10 मी/से।"
    }
   },
   {
    "q": {
     "en": "Average speed for equal distances at 40 and 60 km/h?",
     "hi": "40 और 60 किमी/घं पर समान दूरी की औसत चाल?"
    },
    "a": {
     "en": "2 × 40 × 60 / 100 = 48 km/h.",
     "hi": "2 × 40 × 60 / 100 = 48 किमी/घं।"
    }
   },
   {
    "q": {
     "en": "CI − SI on ₹5,000 at 10% for 2 years?",
     "hi": "₹5,000 पर 10% से 2 वर्ष का CI − SI?"
    },
    "a": {
     "en": "5,000 × (0.1)² = ₹50.",
     "hi": "5,000 × (0.1)² = ₹50।"
    }
   },
   {
    "q": {
     "en": "Average of 1 to 99?",
     "hi": "1 से 99 का औसत?"
    },
    "a": {
     "en": "(1 + 99)/2 = 50.",
     "hi": "(1 + 99)/2 = 50।"
    }
   },
   {
    "q": {
     "en": "SI on ₹2,000 at 6% for 3 years?",
     "hi": "₹2,000 पर 6% से 3 वर्ष का साधारण ब्याज?"
    },
    "a": {
     "en": "2,000 × 6 × 3 / 100 = ₹360.",
     "hi": "2,000 × 6 × 3 / 100 = ₹360।"
    }
   }
  ]
 }
});

Object.assign(window.NETDATA.qlevel, {"p5-q1":1,"p5-q2":1,"p5-q3":2,"p5-q4":1,"p5-q5":3,"p5-q6":2,"p5-q7":2,"p5-q8":2,"p5-q9":2,"p5-q10":3,"p5-q11":1,"p5-q12":2,"p5-q13":3,"p5-q14":3,"p5-q15":2,"p5-q16":2});
