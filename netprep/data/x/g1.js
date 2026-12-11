window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.extra = window.NETDATA.extra || {};
window.NETDATA.qlevel = window.NETDATA.qlevel || {};

// Teacher layer for Unit I — Geomorphology (g1)

Object.assign(window.NETDATA.extra, {
  'g1-t1': {
    level: 2,
    minutes: 35,
    before: {
      en: `Recall the layers of the Earth first (crust, lithosphere, asthenosphere — Topic 3). Plates are pieces of the lithosphere that glide on the soft asthenosphere.`,
      hi: `पहले पृथ्वी की परतें याद करें (पर्पटी, स्थलमंडल, दुर्बलतामंडल — टॉपिक 3)। प्लेटें स्थलमंडल के टुकड़े हैं जो नरम दुर्बलतामंडल पर खिसकती हैं।`
    },
    goals: [
      { en: `Explain Wegener’s continental drift, its evidence and why it was rejected at first.`, hi: `वेगनर का महाद्वीपीय विस्थापन, उसके प्रमाण और उसके पहले अस्वीकार होने का कारण समझा सकें।` },
      { en: `Show how sea-floor spreading and magnetic stripes proved that the ocean floor moves.`, hi: `दिखा सकें कि सागर-नितल प्रसरण और चुंबकीय पट्टियों ने कैसे सिद्ध किया कि समुद्री तल खिसकता है।` },
      { en: `Classify plate boundaries and name the landform and example of each.`, hi: `प्लेट सीमाओं का वर्गीकरण कर सकें और हर एक की भू-आकृति व उदाहरण बता सकें।` },
      { en: `Draw a ridge and a subduction cross-section in an answer.`, hi: `उत्तर में कटक (ridge) और अधोगमन (subduction) का अनुप्रस्थ चित्र बना सकें।` }
    ],
    steps: [
      {
        title: { en: `Start with a puzzle`, hi: `एक पहेली से शुरुआत` },
        body: {
          en: `<p>Look at a world map. The bulge of Brazil seems to fit into the Gulf of Guinea of Africa like two pieces of a jigsaw. Now a second puzzle: fossils of the same fern-like plant, <b>Glossopteris</b>, are found in India, Africa, South America, Australia and even Antarctica. Seeds of a land plant cannot float across thousands of kilometres of ocean. So either land bridges existed and sank, or the <b>continents themselves moved</b>. In 1912 a German meteorologist, Alfred Wegener, chose the bold second answer. This whole topic is the story of how that bold guess became the accepted theory of plate tectonics.</p>`,
          hi: `<p>विश्व मानचित्र देखिए। ब्राज़ील का उभार अफ्रीका की गिनी की खाड़ी में ऐसे बैठता है जैसे जिग-सॉ के दो टुकड़े। दूसरी पहेली: एक ही पौधे <b>ग्लोसोप्टेरिस (Glossopteris)</b> के जीवाश्म भारत, अफ्रीका, दक्षिण अमेरिका, ऑस्ट्रेलिया और अंटार्कटिका तक में मिलते हैं। स्थलीय पौधे के बीज हज़ारों किलोमीटर समुद्र पार नहीं तैर सकते। तो या तो स्थल-पुल थे जो डूब गए, या <b>महाद्वीप स्वयं खिसके</b>। 1912 में जर्मन मौसम वैज्ञानिक अल्फ्रेड वेगनर ने यह साहसी दूसरा उत्तर चुना। यह पूरा टॉपिक इसी की कहानी है कि वह साहसी अनुमान कैसे स्वीकृत प्लेट विवर्तनिकी सिद्धांत बना।</p>`
        }
      },
      {
        title: { en: `Wegener: right idea, wrong engine`, hi: `वेगनर: सही विचार, गलत इंजन` },
        body: {
          en: `<p>Wegener said all continents were once one super-continent, <b>Pangaea</b>, surrounded by one ocean, Panthalassa. Pangaea split into <b>Laurasia</b> in the north and <b>Gondwanaland</b> in the south, with the Tethys Sea between them. His evidence was strong: the jigsaw fit, matching rocks and fossils (Glossopteris, Mesosaurus), tillite (old glacial deposits) in now-tropical India and Africa, and placer gold of Ghana linked to Brazil. But to move continents he proposed the <b>pole-fleeing force</b> and the <b>tidal force</b>. Physicists showed these were far too weak. So the theory was rejected — good observation, but no believable engine.</p>`,
          hi: `<p>वेगनर ने कहा कि सभी महाद्वीप पहले एक महा-महाद्वीप <b>पैंजिया (Pangaea)</b> थे, जिसके चारों ओर एक महासागर पैंथालासा था। पैंजिया उत्तर में <b>लॉरेशिया</b> और दक्षिण में <b>गोंडवानालैंड</b> में टूटा, बीच में टेथिस सागर था। उसके प्रमाण मज़बूत थे: जिग-सॉ मिलान, समान चट्टानें और जीवाश्म (ग्लोसोप्टेरिस, मेसोसॉरस), आज के उष्ण भारत-अफ्रीका में टिलाइट (पुराने हिमनदीय निक्षेप), और घाना का प्लेसर सोना ब्राज़ील से जुड़ा। लेकिन महाद्वीपों को खिसकाने के लिए उसने <b>ध्रुव-पलायन बल</b> और <b>ज्वारीय बल</b> बताए। भौतिकविदों ने दिखाया कि ये बहुत कमज़ोर हैं। इसलिए सिद्धांत अस्वीकार हुआ — अवलोकन अच्छा, पर विश्वसनीय इंजन नहीं।</p>`
        }
      },
      {
        title: { en: `Holmes finds an engine`, hi: `होम्स ने इंजन खोजा` },
        body: {
          en: `<p>Think of a pot of dal boiling on the stove. The hot liquid rises in the middle, spreads to the sides at the top, cools and sinks at the edges. In 1928–29 <b>Arthur Holmes</b> said the mantle behaves like this, very slowly: heat from <b>radioactive decay</b> drives <b>convection currents</b>. Where currents rise and spread, the crust above could be pulled apart; where they sink, crust could be dragged down. This gave drift a possible driving force. Still, there was no direct proof, because nobody had yet mapped the ocean floor. That proof came only after the Second World War, with echo-sounding and magnetic surveys of the oceans.</p>`,
          hi: `<p>चूल्हे पर उबलती दाल की हाँडी सोचिए। गरम द्रव बीच में ऊपर उठता है, ऊपर किनारों की ओर फैलता है, ठंडा होकर किनारों पर नीचे बैठता है। 1928–29 में <b>आर्थर होम्स</b> ने कहा कि मैंटल भी ऐसा ही, बहुत धीरे, व्यवहार करता है: <b>रेडियोधर्मी क्षय</b> की ऊष्मा से <b>संवहन धाराएँ (convection currents)</b> चलती हैं। जहाँ धाराएँ ऊपर उठकर फैलती हैं, वहाँ ऊपर की पर्पटी खिंचकर टूट सकती है; जहाँ वे नीचे जाती हैं, वहाँ पर्पटी नीचे खींची जा सकती है। इससे विस्थापन को एक संभावित बल मिला। फिर भी सीधा प्रमाण नहीं था, क्योंकि समुद्री तल का मानचित्र अभी बना ही नहीं था। वह प्रमाण द्वितीय विश्व युद्ध के बाद प्रतिध्वनि-मापन (echo-sounding) और चुंबकीय सर्वेक्षणों से आया।</p>`
        }
      },
      {
        title: { en: `The ocean floor is a tape recorder`, hi: `समुद्री तल एक टेप रिकॉर्डर है` },
        body: {
          en: `<p>Mapping revealed long <b>mid-ocean ridges</b> and deep trenches. <b>Harry Hess (1960–62)</b> explained them: magma rises at the ridge, forms new oceanic crust and pushes it away on both sides — <b>sea-floor spreading</b>. Look at Diagram 1. When lava cools, iron minerals freeze the direction of the Earth’s magnetic field at that moment. The field has reversed many times, so the ocean floor shows <b>stripes</b> of normal and reversed polarity, and the pattern on one side of the ridge is a <b>mirror image</b> of the other (Vine and Matthews, 1963). Rocks are youngest at the ridge and older away from it, and nowhere is the ocean floor older than about 200 million years.</p>`,
          hi: `<p>मानचित्रण से लंबी <b>मध्य-महासागरीय कटकें</b> और गहरी खाइयाँ दिखीं। <b>हैरी हेस (1960–62)</b> ने समझाया: कटक पर मैग्मा ऊपर आता है, नई महासागरीय पर्पटी बनाता है और उसे दोनों ओर धकेलता है — <b>सागर-नितल प्रसरण</b>। चित्र 1 देखिए। लावा ठंडा होने पर लौह खनिज उस समय के पृथ्वी के चुंबकीय क्षेत्र की दिशा "जमा" लेते हैं। क्षेत्र कई बार उलटा है, इसलिए समुद्री तल पर सामान्य और उलटी ध्रुवता की <b>पट्टियाँ</b> बनती हैं, और कटक के एक ओर का पैटर्न दूसरी ओर का <b>दर्पण-प्रतिबिंब</b> होता है (वाइन व मैथ्यूज़, 1963)। चट्टानें कटक पर सबसे नई और दूर जाने पर पुरानी हैं, और समुद्री तल कहीं भी लगभग 20 करोड़ वर्ष से पुराना नहीं है।</p>`
        }
      },
      {
        title: { en: `Plate tectonics: the complete picture`, hi: `प्लेट विवर्तनिकी: पूरी तस्वीर` },
        body: {
          en: `<p>In the late 1960s scientists (McKenzie, Parker, Morgan, Le Pichon) joined drift and spreading into <b>plate tectonics</b>. The rigid <b>lithosphere</b> is broken into plates — seven major ones: Pacific, North American, South American, Eurasian, African, Indo-Australian and Antarctic. They move over the soft <b>asthenosphere</b> by only a few centimetres a year, about the speed at which your fingernails grow. Almost all the action happens at plate edges. Diagram 3 shows the three kinds: <b>divergent</b> (plates move apart, crust created), <b>convergent</b> (plates collide, crust destroyed) and <b>transform</b> (plates slide past, crust neither made nor destroyed). Driving forces today include mantle convection, ridge push and slab pull.</p>`,
          hi: `<p>1960 के दशक के अंत में वैज्ञानिकों (मैकेंज़ी, पार्कर, मॉर्गन, ले पिचोन) ने विस्थापन और प्रसरण को मिलाकर <b>प्लेट विवर्तनिकी</b> बनाई। कठोर <b>स्थलमंडल</b> प्लेटों में टूटा है — सात बड़ी प्लेटें: प्रशांत, उत्तर अमेरिकी, दक्षिण अमेरिकी, यूरेशियाई, अफ्रीकी, इंडो-ऑस्ट्रेलियाई और अंटार्कटिक। ये नरम <b>दुर्बलतामंडल</b> पर साल में केवल कुछ सेंटीमीटर खिसकती हैं, लगभग उतना जितना आपके नाखून बढ़ते हैं। लगभग सारी हलचल प्लेटों के किनारों पर होती है। चित्र 3 में तीन प्रकार हैं: <b>अपसारी (divergent)</b> — प्लेटें दूर जाती हैं, पर्पटी बनती है; <b>अभिसारी (convergent)</b> — प्लेटें टकराती हैं, पर्पटी नष्ट होती है; <b>रूपांतर (transform)</b> — प्लेटें बगल से सरकती हैं, पर्पटी न बनती न नष्ट होती। आज के माने गए बल हैं: मैंटल संवहन, कटक-धक्का (ridge push) और स्लैब-खिंचाव (slab pull)।</p>`
        }
      },
      {
        title: { en: `What happens when plates collide`, hi: `प्लेटें टकराएँ तो क्या होता है` },
        body: {
          en: `<p>Convergence has three cases. <b>Ocean–ocean:</b> the older, denser plate sinks, making a trench and a curved chain of volcanic islands (Mariana Trench, Japan). <b>Ocean–continent:</b> the heavier oceanic plate dives under the continent (Diagram 2). Earthquake foci lie along the sinking slab and get deeper inland — the <b>Wadati–Benioff zone</b>. The slab melts at depth, magma rises, and we get volcanoes plus fold mountains like the <b>Andes</b>. <b>Continent–continent:</b> both are light, neither sinks far, so the crust crumples and thickens into the highest fold mountains — the <b>Himalaya</b>. At a <b>transform</b> boundary (concept by J. Tuzo Wilson, 1965) plates grind sideways, as along the San Andreas Fault, giving shallow earthquakes but no volcanoes.</p>`,
          hi: `<p>अभिसरण के तीन रूप हैं। <b>महासागर–महासागर:</b> पुरानी, अधिक घनी प्लेट नीचे धँसती है, जिससे खाई और ज्वालामुखी द्वीपों की चापाकार शृंखला बनती है (मारियाना खाई, जापान)। <b>महासागर–महाद्वीप:</b> भारी महासागरीय प्लेट महाद्वीप के नीचे गोता लगाती है (चित्र 2)। भूकंप के उद्गम केंद्र धँसती प्लेट के साथ होते हैं और महाद्वीप की ओर गहरे होते जाते हैं — यह <b>वदाती–बेनिऑफ़ क्षेत्र</b> है। गहराई पर प्लेट पिघलती है, मैग्मा ऊपर आता है और ज्वालामुखी व <b>एंडीज़</b> जैसे वलित पर्वत बनते हैं। <b>महाद्वीप–महाद्वीप:</b> दोनों हल्की हैं, कोई ज़्यादा नहीं धँसती, इसलिए पर्पटी सिकुड़कर मोटी होती है और सबसे ऊँचे वलित पर्वत बनते हैं — <b>हिमालय</b>। <b>रूपांतर</b> सीमा पर (संकल्पना जे. टूज़ो विल्सन, 1965) प्लेटें बगल से रगड़ती हैं, जैसे सैन एंड्रियास भ्रंश पर — उथले भूकंप, पर ज्वालामुखी नहीं।</p>`
        }
      },
      {
        title: { en: `India’s journey and the exam summary`, hi: `भारत की यात्रा और परीक्षा सार` },
        body: {
          en: `<p>India is the best example. The Indian plate broke away from Gondwanaland and moved north. On the way it passed over the <b>Réunion hot spot</b>, whose lava built the <b>Deccan Traps</b>. It then collided with the Eurasian plate; sediments of the Tethys Sea were squeezed up to form the Himalaya, which is still rising and still has earthquakes. Hot spots stay fixed while plates move over them, leaving chains like Hawaii. Remember the chain of ideas in order: <b>drift (Wegener) → engine (Holmes) → proof (Hess; Vine and Matthews) → complete theory (plate tectonics)</b>. In an MSc answer, draw Diagrams 1 and 2 and name one example for every boundary type.</p>`,
          hi: `<p>भारत सबसे अच्छा उदाहरण है। भारतीय प्लेट गोंडवानालैंड से अलग होकर उत्तर की ओर बढ़ी। रास्ते में वह <b>रीयूनियन हॉट स्पॉट</b> के ऊपर से गुज़री, जिसके लावा से <b>दक्कन ट्रैप</b> बने। फिर वह यूरेशियाई प्लेट से टकराई; टेथिस सागर के अवसाद दबकर ऊपर उठे और हिमालय बना, जो आज भी ऊँचा हो रहा है और जहाँ भूकंप आते हैं। हॉट स्पॉट स्थिर रहते हैं और प्लेट उनके ऊपर से खिसकती है, जिससे हवाई जैसी द्वीप-शृंखलाएँ बनती हैं। विचारों का क्रम याद रखें: <b>विस्थापन (वेगनर) → इंजन (होम्स) → प्रमाण (हेस; वाइन व मैथ्यूज़) → पूर्ण सिद्धांत (प्लेट विवर्तनिकी)</b>। MSc उत्तर में चित्र 1 और 2 बनाइए और हर सीमा का एक उदाहरण लिखिए।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Sea-floor spreading and magnetic stripes`, hi: `सागर-नितल प्रसरण और चुंबकीय पट्टियाँ` },
        svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="200" y="20" text-anchor="middle">Mid-ocean ridge</text>
<rect class="f7" x="8" y="30" width="384" height="65"/>
<text class="ts" x="16" y="88">Older</text><text class="ts" x="384" y="88" text-anchor="end">Older</text>
<line class="ln" x1="165" y1="60" x2="75" y2="60" marker-end="url(#arr)"/><line class="ln" x1="235" y1="60" x2="325" y2="60" marker-end="url(#arr)"/>
<text class="ts" x="120" y="52" text-anchor="middle">plate moves away</text><text class="ts" x="280" y="52" text-anchor="middle">plate moves away</text>
<rect class="F1" x="8" y="95" width="56" height="30"/><rect class="f6" x="64" y="95" width="24" height="30"/><rect class="F1" x="88" y="95" width="37" height="30"/><rect class="f6" x="125" y="95" width="17" height="30"/><rect class="F1" x="142" y="95" width="26" height="30"/><rect class="f6" x="168" y="95" width="17" height="30"/>
<rect class="f6" x="215" y="95" width="17" height="30"/><rect class="F1" x="232" y="95" width="26" height="30"/><rect class="f6" x="258" y="95" width="17" height="30"/><rect class="F1" x="275" y="95" width="37" height="30"/><rect class="f6" x="312" y="95" width="24" height="30"/><rect class="F1" x="336" y="95" width="56" height="30"/>
<polygon class="F1" points="185,125 185,95 189,78 197,88 203,88 211,78 215,95 215,125"/>
<rect class="ln" x="8" y="95" width="384" height="30"/>
<rect class="f4" x="8" y="125" width="384" height="75"/>
<line class="hot" x1="200" y1="195" x2="200" y2="132" marker-end="url(#arr)"/>
<line class="hot" x1="205" y1="140" x2="320" y2="140" marker-end="url(#arr)"/><line class="hot" x1="195" y1="140" x2="80" y2="140" marker-end="url(#arr)"/>
<text class="ts" x="208" y="170">Rising magma</text>
<text class="t" x="300" y="188" text-anchor="middle">Asthenosphere</text>
<text class="t" x="80" y="188" text-anchor="middle">Convection</text>
<text class="ts" x="200" y="216" text-anchor="middle">Youngest rock at the ridge, older on both sides</text>
<rect class="F1" x="60" y="226" width="12" height="10"/><text class="ts" x="78" y="235">Normal polarity</text>
<rect class="f6" x="210" y="226" width="12" height="10"/><rect class="ln2" x="210" y="226" width="12" height="10"/><text class="ts" x="228" y="235">Reversed polarity</text>
<text class="ts" x="200" y="254" text-anchor="middle">Stripes are mirror images (Vine and Matthews, 1963)</text>
</svg>`,
        caption: {
          en: `New crust forms at the ridge and moves away on both sides. Blue = normal magnetic polarity, grey = reversed. The stripe pattern is symmetrical about the ridge.`,
          hi: `कटक पर नई पर्पटी बनती है और दोनों ओर खिसकती है। नीला = सामान्य चुंबकीय ध्रुवता (normal polarity), धूसर = उलटी (reversed)। पट्टियों का पैटर्न कटक के दोनों ओर सममित है। Asthenosphere = दुर्बलतामंडल, Rising magma = ऊपर उठता मैग्मा, Older = पुरानी चट्टान।`
        }
      },
      {
        title: { en: `Ocean–continent convergence (subduction)`, hi: `महासागर–महाद्वीप अभिसरण (अधोगमन)` },
        svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="80" width="384" height="174"/>
<polygon class="f7" points="8,80 250,80 212,110 205,105 8,105"/>
<polygon class="f6" points="8,105 205,105 250,135 330,215 310,228 235,152 195,127 8,127"/>
<polygon class="f8" points="212,110 250,80 268,80 280,52 287,58 294,52 306,80 318,80 332,58 346,80 392,80 392,150 265,150 250,135"/>
<polygon class="F4" points="298,186 302,186 283,56 280,56"/>
<circle class="F4" cx="300" cy="188" r="6"/>
<line class="ln" x1="100" y1="93" x2="160" y2="93" marker-end="url(#arr)"/>
<text class="ts" x="16" y="98">Ocean</text>
<text class="t" x="20" y="121">Oceanic plate</text>
<text class="t" x="320" y="122">Continental</text><text class="t" x="320" y="136">plate</text>
<text class="ts" x="172" y="70" text-anchor="middle">Trench</text><line class="ln2" x1="176" y1="73" x2="210" y2="106"/>
<text class="tb" x="290" y="24" text-anchor="middle">Volcanoes + fold mountains</text>
<text class="ts" x="290" y="38" text-anchor="middle">(Andes)</text>
<circle class="F3" cx="230" cy="125" r="3"/><circle class="F3" cx="255" cy="146" r="3"/><circle class="F3" cx="275" cy="166" r="3"/><circle class="F3" cx="296" cy="200" r="3"/><circle class="F3" cx="314" cy="208" r="3"/>
<text class="t" x="100" y="190" text-anchor="middle">Wadati–Benioff zone</text>
<text class="ts" x="100" y="204" text-anchor="middle">(earthquake foci deepen inland)</text>
<line class="ln2" x1="165" y1="184" x2="270" y2="167"/>
<text class="ts" x="308" y="172">Slab melts,</text><text class="ts" x="308" y="184">magma rises</text>
<text class="ts" x="20" y="244">Asthenosphere</text>
</svg>`,
        caption: {
          en: `The denser oceanic plate sinks below the lighter continental plate. A trench forms at the junction; earthquakes along the slab mark the Wadati–Benioff zone; melting at depth feeds volcanoes in the mountains above.`,
          hi: `घनी महासागरीय प्लेट हल्की महाद्वीपीय प्लेट के नीचे धँसती है। जोड़ पर खाई (trench) बनती है; धँसती प्लेट के साथ भूकंप-केंद्र (पीले बिंदु) वदाती–बेनिऑफ़ क्षेत्र बनाते हैं; गहराई पर पिघलन से ऊपर पर्वतों में ज्वालामुखी बनते हैं (एंडीज़)।`
        }
      },
      {
        title: { en: `Three types of plate boundary`, hi: `प्लेट सीमा के तीन प्रकार` },
        svg: `<svg class="dg" viewBox="0 0 400 214" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="70" y="24" text-anchor="middle">Divergent</text><text class="tb" x="200" y="24" text-anchor="middle">Convergent</text><text class="tb" x="330" y="24" text-anchor="middle">Transform</text>
<rect class="f3" x="15" y="40" width="50" height="100"/><rect class="f3" x="75" y="40" width="50" height="100"/>
<line class="hot" x1="70" y1="40" x2="70" y2="140"/>
<line class="ln" x1="55" y1="90" x2="25" y2="90" marker-end="url(#arr)"/><line class="ln" x1="85" y1="90" x2="115" y2="90" marker-end="url(#arr)"/>
<rect class="f2" x="145" y="40" width="55" height="100"/><rect class="f3" x="200" y="40" width="55" height="100"/>
<line class="hot" x1="200" y1="40" x2="200" y2="140"/>
<polygon class="F4" points="200,52 208,57 200,62"/><polygon class="F4" points="200,82 208,87 200,92"/><polygon class="F4" points="200,112 208,117 200,122"/>
<line class="ln" x1="155" y1="75" x2="188" y2="75" marker-end="url(#arr)"/><line class="ln" x1="245" y1="105" x2="215" y2="105" marker-end="url(#arr)"/>
<rect class="f3" x="275" y="40" width="55" height="100"/><rect class="f2" x="330" y="40" width="55" height="100"/>
<line class="hot" x1="330" y1="40" x2="330" y2="140"/>
<line class="ln" x1="302" y1="125" x2="302" y2="58" marker-end="url(#arr)"/><line class="ln" x1="357" y1="58" x2="357" y2="125" marker-end="url(#arr)"/>
<text class="ts" x="70" y="160" text-anchor="middle">Constructive</text><text class="ts" x="70" y="175" text-anchor="middle">Mid-Atlantic Ridge</text><text class="ts" x="70" y="190" text-anchor="middle">East African Rift</text>
<text class="ts" x="200" y="160" text-anchor="middle">Destructive</text><text class="ts" x="200" y="175" text-anchor="middle">Himalaya, Andes</text><text class="ts" x="200" y="190" text-anchor="middle">Mariana Trench</text>
<text class="ts" x="330" y="160" text-anchor="middle">Conservative</text><text class="ts" x="330" y="175" text-anchor="middle">San Andreas Fault</text><text class="ts" x="330" y="190" text-anchor="middle">(Tuzo Wilson, 1965)</text>
<text class="ts" x="200" y="207" text-anchor="middle">Plan view: arrows show plate motion</text>
</svg>`,
        caption: {
          en: `Divergent: plates move apart and new crust forms. Convergent: plates move together and crust is consumed (teeth show the overriding side). Transform: plates slide past each other; crust is conserved.`,
          hi: `अपसारी (Divergent/Constructive): प्लेटें दूर जाती हैं, नई पर्पटी बनती है। अभिसारी (Convergent/Destructive): प्लेटें पास आती हैं, पर्पटी नष्ट होती है (त्रिकोण ऊपर चढ़ने वाली प्लेट की ओर)। रूपांतर (Transform/Conservative): प्लेटें बगल से सरकती हैं, पर्पटी सुरक्षित रहती है। यह ऊपर से देखा गया (plan view) चित्र है।`
        }
      }
    ],
    mistakes: [
      { en: `Convection currents are Holmes’s idea, not Wegener’s. Wegener’s forces were the pole-fleeing force and the tidal force.`, hi: `संवहन धाराएँ होम्स का विचार हैं, वेगनर का नहीं। वेगनर के बल ध्रुव-पलायन बल और ज्वारीय बल थे।` },
      { en: `Rocks are youngest at ridges because new crust is made there — not because oceanic crust is denser. In Assertion–Reason, both statements can be true while R does not explain A.`, hi: `कटक पर चट्टानें इसलिए सबसे नई हैं क्योंकि नई पर्पटी वहीं बनती है — इसलिए नहीं कि महासागरीय पर्पटी घनी है। अभिकथन–कारण में दोनों कथन सही हो सकते हैं पर R, A की व्याख्या न करे।` },
      { en: `The Himalaya is a continent–continent collision: it has no deep trench and no active volcanic arc like the Andes.`, hi: `हिमालय महाद्वीप–महाद्वीप टक्कर है: वहाँ एंडीज़ जैसी गहरी खाई और सक्रिय ज्वालामुखी चाप नहीं है।` },
      { en: `Transform boundary = conservative. Do not call it destructive just because it causes big earthquakes.`, hi: `रूपांतर सीमा = संरक्षी (conservative)। बड़े भूकंपों के कारण इसे विनाशी न कहें।` }
    ],
    check: [
      { q: { en: `Who proposed sea-floor spreading?`, hi: `सागर-नितल प्रसरण किसने प्रस्तावित किया?` }, a: { en: `Harry Hess (1960–62).`, hi: `हैरी हेस (1960–62)।` } },
      { q: { en: `What did Vine and Matthews show?`, hi: `वाइन और मैथ्यूज़ ने क्या दिखाया?` }, a: { en: `Magnetic stripes on either side of a ridge are mirror images — proof of spreading.`, hi: `कटक के दोनों ओर चुंबकीय पट्टियाँ दर्पण-प्रतिबिंब हैं — प्रसरण का प्रमाण।` } },
      { q: { en: `Why is no ocean floor older than about 200 million years?`, hi: `कोई समुद्री तल लगभग 20 करोड़ वर्ष से पुराना क्यों नहीं?` }, a: { en: `Old oceanic crust is destroyed at subduction zones; it is constantly recycled.`, hi: `पुरानी महासागरीय पर्पटी अधोगमन क्षेत्रों में नष्ट हो जाती है; उसका लगातार पुनर्चक्रण होता है।` } },
      { q: { en: `What is the Wadati–Benioff zone?`, hi: `वदाती–बेनिऑफ़ क्षेत्र क्या है?` }, a: { en: `The inclined zone of earthquake foci along a subducting plate, deepening towards the continent.`, hi: `धँसती प्लेट के साथ भूकंप-केंद्रों का झुका हुआ क्षेत्र, जो महाद्वीप की ओर गहरा होता जाता है।` } },
      { q: { en: `Which hot spot is linked to the Deccan Traps?`, hi: `दक्कन ट्रैप किस हॉट स्पॉट से जुड़ा है?` }, a: { en: `The Réunion hot spot.`, hi: `रीयूनियन हॉट स्पॉट।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g1-t2': {
    level: 2,
    minutes: 25,
    before: {
      en: `Recall that the crust is lighter than the mantle below it, and remember how a block of wood or an ice cube floats in water.`,
      hi: `याद करें कि पर्पटी अपने नीचे के मैंटल से हल्की है, और पानी में लकड़ी का टुकड़ा या बर्फ़ का टुकड़ा कैसे तैरता है।`
    },
    goals: [
      { en: `Explain the idea of isostasy and the Himalayan plumb-line problem that started it.`, hi: `समस्थिति (Isostasy) का विचार और उसे शुरू करने वाली हिमालयी साहुल-रेखा समस्या समझा सकें।` },
      { en: `Compare Airy’s and Pratt’s models and draw both.`, hi: `एयरी और प्रैट के मॉडलों की तुलना कर सकें और दोनों के चित्र बना सकें।` },
      { en: `Give real examples of isostatic adjustment such as post-glacial rebound.`, hi: `समस्थितिक समायोजन के वास्तविक उदाहरण दे सकें, जैसे हिमनदोत्तर उत्थान।` }
    ],
    steps: [
      {
        title: { en: `Floating blocks`, hi: `तैरते हुए टुकड़े` },
        body: {
          en: `<p>Drop a small and a large ice cube into a glass of water. The large one sticks up higher, but it also goes <b>deeper</b> below the surface. Floating objects balance their weight with the water they push aside. Geologists think the light crust "floats" on the denser, slowly yielding mantle in the same way. This state of balance is called <b>isostasy</b>, meaning "equal standing". The word was coined by the American geologist <b>C.E. Dutton in 1889</b>. The big idea: high land must be balanced by something underneath — either a deep root or lighter rock.</p>`,
          hi: `<p>पानी के गिलास में एक छोटा और एक बड़ा बर्फ़ का टुकड़ा डालिए। बड़ा टुकड़ा ऊपर ज़्यादा निकलता है, पर सतह के नीचे <b>गहरा</b> भी जाता है। तैरती वस्तु अपना भार उतने पानी से संतुलित करती है जितना वह हटाती है। भूवैज्ञानिक मानते हैं कि हल्की पर्पटी घने, धीरे-धीरे बहने वाले मैंटल पर इसी तरह "तैरती" है। इस संतुलन की अवस्था को <b>समस्थिति (Isostasy)</b> कहते हैं, अर्थ "समान खड़ा होना"। यह शब्द अमेरिकी भूवैज्ञानिक <b>सी.ई. डटन ने 1889</b> में दिया। मुख्य विचार: ऊँची भूमि के नीचे कुछ न कुछ संतुलन होना चाहिए — या तो गहरी जड़ या हल्की चट्टान।</p>`
        }
      },
      {
        title: { en: `The Himalayan puzzle`, hi: `हिमालय की पहेली` },
        body: {
          en: `<p>During the Great Trigonometrical Survey of India under George Everest, surveyors used a <b>plumb line</b> (a hanging weight) to find the vertical. Near the Himalaya, the huge mass of the mountains should have pulled the plumb bob strongly sideways. It was pulled, but <b>much less than calculated</b>. So the mountains behaved as if they had less mass than their size suggested — their extra mass was <b>compensated</b> by a deficiency of mass below. In <b>1855</b> two explanations appeared: one by <b>J.H. Pratt</b> and one by <b>G.B. Airy</b>. Both accept compensation; they differ only in how it happens.</p>`,
          hi: `<p>जॉर्ज एवरेस्ट के अधीन भारत के महान त्रिकोणमितीय सर्वेक्षण में सर्वेक्षक ऊर्ध्वाधर दिशा जानने के लिए <b>साहुल (plumb line)</b> — लटकता भार — प्रयोग करते थे। हिमालय के पास पर्वतों का विशाल द्रव्यमान साहुल को ज़ोर से अपनी ओर खींचना चाहिए था। वह खिंचा, पर <b>गणना से बहुत कम</b>। यानी पर्वत ऐसे व्यवहार कर रहे थे मानो उनका द्रव्यमान आकार से कम हो — उनका अतिरिक्त द्रव्यमान नीचे द्रव्यमान की कमी से <b>संतुलित (compensated)</b> था। <b>1855</b> में दो व्याख्याएँ आईं: एक <b>जे.एच. प्रैट</b> की और एक <b>जी.बी. एयरी</b> की। दोनों संतुलन मानते हैं; अंतर केवल इसमें है कि संतुलन कैसे होता है।</p>`
        }
      },
      {
        title: { en: `Airy: mountains have roots`, hi: `एयरी: पर्वतों की जड़ें होती हैं` },
        body: {
          en: `<p>Airy said all crustal blocks have the <b>same density</b> but different thickness. A taller block must also sink deeper, exactly like the large ice cube. So under every mountain there is a thick <b>root</b> of light crust pushing down into the denser mantle — "mountains have roots". Look at Diagram 1: the tallest block has the longest root; a plain has a short one. Think of wooden blocks of the same wood but different lengths floating in water. Modern seismic studies show the crust is much thicker under the Himalaya and Tibet than under the plains, which strongly supports Airy.</p>`,
          hi: `<p>एयरी ने कहा कि पर्पटी के सभी खंडों का <b>घनत्व समान</b> है, पर मोटाई अलग। ऊँचा खंड गहरा भी धँसेगा, ठीक बड़े बर्फ़ के टुकड़े की तरह। इसलिए हर पर्वत के नीचे हल्की पर्पटी की मोटी <b>जड़ (root)</b> घने मैंटल में धँसी होती है — "पर्वतों की जड़ें होती हैं"। चित्र 1 देखिए: सबसे ऊँचे खंड की जड़ सबसे लंबी है; मैदान की जड़ छोटी। एक ही लकड़ी के अलग-अलग लंबाई के टुकड़े पानी में तैरते सोचिए। आधुनिक भूकंपीय अध्ययन दिखाते हैं कि हिमालय और तिब्बत के नीचे पर्पटी मैदानों से कहीं मोटी है, जो एयरी का प्रबल समर्थन है।</p>`
        }
      },
      {
        title: { en: `Pratt: same base, different density`, hi: `प्रैट: समान आधार, अलग घनत्व` },
        body: {
          en: `<p>Pratt imagined it differently. The bases of all crustal columns lie at one depth, the <b>level of compensation</b>. Columns stand at different heights because they are made of rocks of <b>different density</b>: a mountain is high because its rock is light; the ocean floor is low because its rock is dense. Diagram 2 shows this: the higher the column, the lower its density. Pratt’s analogy: bars of different metals, all of equal weight, standing in mercury — the lightest metal makes the tallest bar, yet all bottoms are at the same level. So for Pratt, height depends on density; for Airy, height depends on thickness.</p>`,
          hi: `<p>प्रैट ने अलग कल्पना की। पर्पटी के सभी स्तंभों का आधार एक ही गहराई पर है — <b>संतुलन तल (level of compensation)</b>। स्तंभ अलग-अलग ऊँचाई पर इसलिए हैं क्योंकि वे <b>अलग घनत्व</b> की चट्टानों से बने हैं: पर्वत ऊँचा है क्योंकि उसकी चट्टान हल्की है; समुद्री तल नीचा है क्योंकि उसकी चट्टान घनी है। चित्र 2 यही दिखाता है: स्तंभ जितना ऊँचा, घनत्व उतना कम। प्रैट की उपमा: अलग-अलग धातुओं की बराबर भार वाली छड़ें पारे में खड़ी — सबसे हल्की धातु की छड़ सबसे ऊँची, पर सबके निचले सिरे एक ही तल पर। अतः प्रैट के लिए ऊँचाई घनत्व पर निर्भर है; एयरी के लिए मोटाई पर।</p>`
        }
      },
      {
        title: { en: `Heiskanen and the middle path`, hi: `हिस्कानेन और मध्य मार्ग` },
        body: {
          en: `<p>Nature rarely follows one neat model. <b>Heiskanen</b> combined both: density changes from place to place <b>and</b> mountains also have roots. Others who worked on isostasy include Hayford and Bowie, Joly and Holmes. Today we know the crust under continents is light granitic rock and under oceans heavier basalt (a Pratt-like difference), while mountain belts also sit on thick roots (Airy-like). So in an answer, do not say one model is simply wrong: say Airy explains mountain roots, Pratt explains the continent–ocean contrast, and the truth combines both.</p>`,
          hi: `<p>प्रकृति शायद ही किसी एक साफ़ मॉडल पर चलती है। <b>हिस्कानेन</b> ने दोनों को मिलाया: घनत्व जगह-जगह बदलता है <b>और</b> पर्वतों की जड़ें भी होती हैं। समस्थिति पर काम करने वाले अन्य विद्वान: हेफ़र्ड और बोवी, जोली और होम्स। आज हम जानते हैं कि महाद्वीपों के नीचे पर्पटी हल्की ग्रेनाइटी है और महासागरों के नीचे भारी बेसाल्टी (प्रैट जैसा अंतर), जबकि पर्वत-पट्टियाँ मोटी जड़ों पर भी टिकी हैं (एयरी जैसा)। इसलिए उत्तर में किसी एक मॉडल को सीधे गलत न कहें: कहें कि एयरी पर्वतीय जड़ें समझाता है, प्रैट महाद्वीप–महासागर का अंतर, और सच्चाई दोनों का मेल है।</p>`
        }
      },
      {
        title: { en: `Isostasy in action`, hi: `समस्थिति क्रिया में` },
        body: {
          en: `<p>Balance is not fixed; it keeps adjusting. During the last Ice Age thick ice sheets pressed down Scandinavia and Canada. When the ice melted, the load was removed and the land began to rise slowly — <b>glacio-isostatic rebound</b> (Diagram 3). Scandinavia and the Hudson Bay region are still rising today. The same idea works for erosion and deposition: as rivers wear a mountain down, the lighter load lets the crust rise a little, so mountains are lowered more slowly than erosion alone suggests; where thick sediment piles up, as in large deltas, the crust sinks. This is why isostasy is linked with landscape evolution.</p>`,
          hi: `<p>संतुलन स्थिर नहीं है; यह लगातार समायोजित होता है। अंतिम हिमयुग में मोटी हिम-चादरों ने स्कैंडिनेविया और कनाडा को नीचे दबा दिया। बर्फ़ पिघलने पर भार हटा और भूमि धीरे-धीरे ऊपर उठने लगी — <b>हिमनद-समस्थितिक उत्थान (glacio-isostatic rebound)</b> (चित्र 3)। स्कैंडिनेविया और हडसन खाड़ी क्षेत्र आज भी ऊपर उठ रहे हैं। यही विचार अपरदन और निक्षेपण पर भी लागू है: नदियाँ पर्वत को घिसती हैं तो भार कम होने से पर्पटी थोड़ी ऊपर उठती है, इसलिए पर्वत केवल अपरदन से जितना लगे उससे धीरे नीचे होते हैं; जहाँ मोटे अवसाद जमा होते हैं, जैसे बड़े डेल्टा, वहाँ पर्पटी धँसती है। इसीलिए समस्थिति भू-दृश्य विकास से जुड़ी है।</p>`
        }
      },
      {
        title: { en: `Remember this in the exam`, hi: `परीक्षा में यह याद रखें` },
        body: {
          en: `<p>A one-line key: <b>Airy = same density, different thickness (roots). Pratt = different density, same depth (level of compensation).</b> Dutton coined the word (1889); Airy and Pratt both wrote in 1855; Heiskanen combined them. Watch the Assertion–Reason trap: Scandinavia is rising because of post-glacial rebound, not because it lies on a plate boundary. For a 10–15 mark answer, start with the plumb-line story, draw Diagrams 1 and 2 side by side, add a comparison table, give rebound as evidence, and end by saying isostasy is a tendency towards balance, not a perfect state everywhere.</p>`,
          hi: `<p>एक पंक्ति की कुंजी: <b>एयरी = समान घनत्व, अलग मोटाई (जड़ें)। प्रैट = अलग घनत्व, समान गहराई (संतुलन तल)।</b> डटन ने शब्द दिया (1889); एयरी और प्रैट दोनों ने 1855 में लिखा; हिस्कानेन ने दोनों को मिलाया। अभिकथन–कारण का जाल देखें: स्कैंडिनेविया हिमनदोत्तर उत्थान के कारण ऊपर उठ रहा है, प्लेट सीमा पर होने के कारण नहीं। 10–15 अंक के उत्तर में साहुल-रेखा की कहानी से शुरू करें, चित्र 1 और 2 साथ-साथ बनाएँ, तुलना तालिका दें, प्रमाण के रूप में उत्थान बताएँ, और अंत में लिखें कि समस्थिति संतुलन की ओर एक प्रवृत्ति है, हर जगह पूर्ण अवस्था नहीं।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Airy’s model: same density, unequal thickness`, hi: `एयरी का मॉडल: समान घनत्व, असमान मोटाई` },
        svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="110" width="384" height="135"/>
<rect class="f8" x="40" y="90" width="55" height="52"/><rect class="f8" x="105" y="70" width="55" height="104"/><rect class="f8" x="170" y="40" width="55" height="182"/><rect class="f8" x="235" y="60" width="55" height="130"/><rect class="f8" x="300" y="80" width="55" height="78"/>
<rect class="ln" x="40" y="90" width="55" height="52"/><rect class="ln" x="105" y="70" width="55" height="104"/><rect class="ln" x="170" y="40" width="55" height="182"/><rect class="ln" x="235" y="60" width="55" height="130"/><rect class="ln" x="300" y="80" width="55" height="78"/>
<line class="dash" x1="8" y1="110" x2="392" y2="110"/>
<text class="ts" x="386" y="104" text-anchor="end">Surface</text>
<text class="tb" x="197" y="32" text-anchor="middle">Mountain</text>
<text class="ts" x="67" y="84" text-anchor="middle">Plain</text>
<text class="ts" x="300" y="226">Deep root</text><line class="ln2" x1="298" y1="222" x2="228" y2="214"/>
<text class="ts" x="14" y="238">Denser mantle</text>
<text class="tb" x="386" y="22" text-anchor="end">Airy (1855)</text>
<text class="ts" x="386" y="36" text-anchor="end">Same density, unequal depth</text>
<text class="ts" x="200" y="256" text-anchor="middle">Higher block = deeper root</text>
</svg>`,
        caption: {
          en: `All blocks have the same density. The higher a block stands, the deeper its root goes into the denser mantle, like ice cubes of different sizes in water.`,
          hi: `सभी खंडों का घनत्व समान है। जो खंड जितना ऊँचा, उसकी जड़ (Deep root) घने मैंटल (Denser mantle) में उतनी गहरी — जैसे पानी में अलग-अलग आकार के बर्फ़ के टुकड़े। Mountain = पर्वत, Plain = मैदान, Surface = सतह।`
        }
      },
      {
        title: { en: `Pratt’s model: same base, unequal density`, hi: `प्रैट का मॉडल: समान आधार, असमान घनत्व` },
        svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="210" width="384" height="34"/>
<rect class="f7" x="285" y="120" width="70" height="30"/>
<rect class="f3" x="30" y="50" width="70" height="160"/><rect class="f8" x="115" y="85" width="70" height="125"/><rect class="F3" x="200" y="115" width="70" height="95"/><rect class="f6" x="285" y="150" width="70" height="60"/>
<rect class="ln" x="30" y="50" width="70" height="160"/><rect class="ln" x="115" y="85" width="70" height="125"/><rect class="ln" x="200" y="115" width="70" height="95"/><rect class="ln" x="285" y="150" width="70" height="60"/>
<text class="tb" x="65" y="135" text-anchor="middle">ρ1</text><text class="tb" x="150" y="150" text-anchor="middle">ρ2</text><text class="tb" x="235" y="165" text-anchor="middle">ρ3</text><text class="tb" x="320" y="185" text-anchor="middle">ρ4</text>
<text class="ts" x="65" y="42" text-anchor="middle">Mountain</text><text class="ts" x="150" y="77" text-anchor="middle">Plateau</text><text class="ts" x="235" y="107" text-anchor="middle">Plain</text><text class="ts" x="320" y="139" text-anchor="middle">Ocean</text>
<line class="dash" x1="8" y1="210" x2="392" y2="210"/>
<text class="ts" x="200" y="230" text-anchor="middle">Level of compensation</text>
<text class="tb" x="386" y="22" text-anchor="end">Pratt (1855)</text>
<text class="ts" x="386" y="36" text-anchor="end">Same base, unequal density</text>
<text class="ts" x="200" y="256" text-anchor="middle">ρ1 &lt; ρ2 &lt; ρ3 &lt; ρ4 : higher column = lighter rock</text>
</svg>`,
        caption: {
          en: `All columns end at the same level of compensation. Columns of lighter rock stand higher (mountains); denser columns stand lower (ocean floor). ρ = density.`,
          hi: `सभी स्तंभ एक ही संतुलन तल (Level of compensation) पर समाप्त होते हैं। हल्की चट्टान के स्तंभ ऊँचे (पर्वत), घने स्तंभ नीचे (समुद्री तल)। ρ = घनत्व; ρ1 सबसे कम, ρ4 सबसे अधिक।`
        }
      },
      {
        title: { en: `Glacio-isostatic rebound`, hi: `हिमनद-समस्थितिक उत्थान` },
        svg: `<svg class="dg" viewBox="0 0 400 222" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="70" y="22" text-anchor="middle">1. Ice load</text><text class="tb" x="200" y="22" text-anchor="middle">2. Ice melts</text><text class="tb" x="330" y="22" text-anchor="middle">3. Rebound</text>
<rect class="f4" x="10" y="100" width="120" height="70"/><rect class="f4" x="140" y="100" width="120" height="70"/><rect class="f4" x="270" y="100" width="120" height="70"/>
<path class="f8" d="M10 90 Q70 130 130 90 L130 115 Q70 155 10 115 Z"/>
<path class="f1" d="M22 96 Q70 50 118 96 Q70 121 22 96 Z"/><path class="ln" d="M22 96 Q70 50 118 96"/>
<line class="ln" x1="70" y1="36" x2="70" y2="60" marker-end="url(#arr)"/>
<path class="f8" d="M140 90 Q200 130 260 90 L260 115 Q200 155 140 115 Z"/>
<path class="f7" d="M160 99 Q200 118 240 99 Z"/>
<rect class="f8" x="270" y="90" width="120" height="25"/>
<line class="hot" x1="330" y1="140" x2="330" y2="60" marker-end="url(#arr)"/>
<line class="ln2" x1="50" y1="150" x2="20" y2="150" marker-end="url(#arr)"/><line class="ln2" x1="90" y1="150" x2="120" y2="150" marker-end="url(#arr)"/>
<line class="ln2" x1="300" y1="160" x2="320" y2="145" marker-end="url(#arr)"/><line class="ln2" x1="360" y1="160" x2="340" y2="145" marker-end="url(#arr)"/>
<text class="ts" x="70" y="88" text-anchor="middle">Ice sheet</text>
<text class="ts" x="70" y="190" text-anchor="middle">Crust pressed down;</text><text class="ts" x="70" y="204" text-anchor="middle">mantle flows out</text>
<text class="ts" x="200" y="190" text-anchor="middle">Load removed, land</text><text class="ts" x="200" y="204" text-anchor="middle">still depressed</text>
<text class="ts" x="330" y="190" text-anchor="middle">Land rises slowly:</text><text class="ts" x="330" y="204" text-anchor="middle">Scandinavia, Hudson Bay</text>
</svg>`,
        caption: {
          en: `An ice sheet presses the crust down and pushes mantle aside. After melting, the depressed land slowly rises back as mantle flows in again.`,
          hi: `हिम-चादर (Ice sheet) पर्पटी को नीचे दबाती है और मैंटल को किनारे धकेलती है। पिघलने के बाद दबी हुई भूमि धीरे-धीरे ऊपर उठती है क्योंकि मैंटल फिर से नीचे बहकर आता है (Rebound = पुनः उत्थान)। उदाहरण: स्कैंडिनेविया, हडसन खाड़ी।`
        }
      }
    ],
    mistakes: [
      { en: `Do not swap the models: Airy = equal density + roots; Pratt = unequal density + equal depth of compensation.`, hi: `मॉडल आपस में न बदलें: एयरी = समान घनत्व + जड़ें; प्रैट = असमान घनत्व + समान संतुलन गहराई।` },
      { en: `The word "isostasy" was coined by Dutton (1889), not by Airy or Pratt.`, hi: `"समस्थिति" शब्द डटन (1889) ने दिया, एयरी या प्रैट ने नहीं।` },
      { en: `Scandinavia rises due to post-glacial rebound, not because of a divergent plate boundary.`, hi: `स्कैंडिनेविया हिमनदोत्तर उत्थान से ऊपर उठ रहा है, अपसारी प्लेट सीमा के कारण नहीं।` }
    ],
    check: [
      { q: { en: `Who said "mountains have roots"?`, hi: `"पर्वतों की जड़ें होती हैं" किसने कहा?` }, a: { en: `G.B. Airy (1855).`, hi: `जी.बी. एयरी (1855)।` } },
      { q: { en: `In whose model do all columns end at one level of compensation?`, hi: `किसके मॉडल में सभी स्तंभ एक ही संतुलन तल पर समाप्त होते हैं?` }, a: { en: `J.H. Pratt.`, hi: `जे.एच. प्रैट।` } },
      { q: { en: `Why was the plumb bob near the Himalaya deflected less than expected?`, hi: `हिमालय के पास साहुल अपेक्षा से कम क्यों विचलित हुआ?` }, a: { en: `The extra mass of the mountains is compensated by lighter material (or roots) below.`, hi: `पर्वतों का अतिरिक्त द्रव्यमान नीचे हल्के पदार्थ (या जड़ों) से संतुलित है।` } },
      { q: { en: `Give two regions still rising after the Ice Age.`, hi: `हिमयुग के बाद अभी भी ऊपर उठ रहे दो क्षेत्र बताइए।` }, a: { en: `Scandinavia and the Hudson Bay region.`, hi: `स्कैंडिनेविया और हडसन खाड़ी क्षेत्र।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g1-t3': {
    level: 1,
    minutes: 30,
    before: {
      en: `No previous topic is needed. Just remember that the Earth’s mean radius is about 6371 km and that waves change speed when they enter a different material.`,
      hi: `किसी पिछले टॉपिक की ज़रूरत नहीं। बस याद रखें कि पृथ्वी की औसत त्रिज्या लगभग 6371 किमी है और तरंगें अलग पदार्थ में जाने पर अपनी गति बदलती हैं।`
    },
    goals: [
      { en: `Explain how seismic waves (P, S, L) tell us about the Earth’s interior.`, hi: `समझा सकें कि भूकंपीय तरंगें (P, S, L) पृथ्वी के आंतरिक भाग के बारे में कैसे बताती हैं।` },
      { en: `Explain the shadow zone and why it proves a liquid outer core.`, hi: `छाया क्षेत्र और उससे तरल बाह्य क्रोड कैसे सिद्ध होता है, समझा सकें।` },
      { en: `List the layers and discontinuities in order with their depths.`, hi: `परतें और असंबद्धताएँ (discontinuities) गहराई सहित क्रम से बता सकें।` },
      { en: `Draw the layered structure and the shadow-zone diagram.`, hi: `परतदार संरचना और छाया क्षेत्र का चित्र बना सकें।` }
    ],
    steps: [
      {
        title: { en: `We have only scratched the skin`, hi: `हमने केवल छिलका खरोंचा है` },
        body: {
          en: `<p>The deepest hole humans have drilled, the Kola borehole in Russia, is only about 12 km deep. Compared with the Earth’s radius of about 6371 km, that is like a pin-prick on the skin of an apple. So how do we know what is inside? Two kinds of sources. <b>Direct sources</b>: mines, drilling, and lava from volcanoes. <b>Indirect sources</b>: changes of temperature, pressure and density with depth, meteorites (which are made of the same material as the planets), gravity and magnetism, and above all <b>earthquake (seismic) waves</b>. Seismic waves are our X-ray machine.</p>`,
          hi: `<p>मनुष्य द्वारा खोदा गया सबसे गहरा छेद, रूस का कोला बोरहोल, केवल लगभग 12 किमी गहरा है। पृथ्वी की लगभग 6371 किमी त्रिज्या की तुलना में यह सेब के छिलके पर सुई की चुभन जैसा है। तो हम अंदर के बारे में कैसे जानते हैं? दो प्रकार के स्रोत। <b>प्रत्यक्ष स्रोत</b>: खदानें, ड्रिलिंग, और ज्वालामुखी का लावा। <b>अप्रत्यक्ष स्रोत</b>: गहराई के साथ तापमान, दबाव और घनत्व में बदलाव, उल्कापिंड (जो ग्रहों जैसे ही पदार्थ से बने हैं), गुरुत्व और चुंबकत्व, और सबसे बढ़कर <b>भूकंपीय तरंगें (seismic waves)</b>। भूकंपीय तरंगें हमारी एक्स-रे मशीन हैं।</p>`
        }
      },
      {
        title: { en: `Three kinds of earthquake waves`, hi: `भूकंपीय तरंगों के तीन प्रकार` },
        body: {
          en: `<p>Push one end of a long spring (slinky) and a squeeze travels along it — that is like a <b>P-wave</b> (primary): push–pull, the fastest, able to pass through solids, liquids and gases. Now shake a rope up and down — the wave moves sideways to its direction of travel; that is like an <b>S-wave</b> (secondary): slower, and it travels <b>only through solids</b>, because a liquid has no rigidity to pass on a sideways shake. <b>L-waves</b> (surface waves) come last, travel along the surface and cause most of the damage. Remember: waves speed up in denser, more rigid material and bend (refract) or reflect at boundaries — that bending is what reveals the layers.</p>`,
          hi: `<p>लंबी स्प्रिंग (स्लिंकी) के एक सिरे को धक्का दें तो दबाव आगे बढ़ता है — यह <b>P-तरंग</b> (प्राथमिक) जैसा है: धक्का–खिंचाव वाली, सबसे तेज़, ठोस, द्रव और गैस तीनों से गुज़रने वाली। अब रस्सी को ऊपर-नीचे झटकें — तरंग अपनी गति की दिशा के लंबवत हिलती है; यह <b>S-तरंग</b> (द्वितीयक) जैसा है: धीमी, और <b>केवल ठोस से</b> गुज़रती है, क्योंकि द्रव में बगल के झटके को आगे पहुँचाने की कठोरता नहीं होती। <b>L-तरंगें</b> (धरातलीय तरंगें) सबसे बाद आती हैं, सतह पर चलती हैं और सबसे अधिक विनाश करती हैं। याद रखें: तरंगें घने, कठोर पदार्थ में तेज़ होती हैं और सीमाओं पर मुड़ती (अपवर्तन) या परावर्तित होती हैं — यही मुड़ना परतों का पता देता है।</p>`
        }
      },
      {
        title: { en: `The shadow zone`, hi: `छाया क्षेत्र` },
        body: {
          en: `<p>Look at Diagram 2. When a big earthquake happens, seismographs all over the world record it — except in a ring-shaped belt. Measured as an angle from the epicentre, <b>between about 105° and 145°</b> no direct P or S waves arrive: this is the <b>shadow zone</b>. Beyond 105°, <b>S-waves are never recorded</b>. Beyond 145°, P-waves appear again, but late, because they have been bent while passing through the core. What does this tell us? S-waves are stopped by a large central body, so the outer part of the core must be <b>liquid</b>. The size of the shadow even lets us calculate the size of the core.</p>`,
          hi: `<p>चित्र 2 देखिए। बड़े भूकंप को दुनिया भर के भूकंपमापी दर्ज करते हैं — एक वलयाकार पट्टी को छोड़कर। अधिकेंद्र से कोण के रूप में मापें तो <b>लगभग 105° से 145° के बीच</b> कोई सीधी P या S तरंग नहीं पहुँचती: यही <b>छाया क्षेत्र (shadow zone)</b> है। 105° के बाद <b>S-तरंगें कभी दर्ज नहीं होतीं</b>। 145° के बाद P-तरंगें फिर दिखती हैं, पर देर से, क्योंकि क्रोड से गुज़रते हुए वे मुड़ जाती हैं। इससे क्या पता चलता है? S-तरंगें एक बड़े केंद्रीय भाग से रुक जाती हैं, अतः क्रोड का बाहरी भाग <b>तरल</b> होना चाहिए। छाया के आकार से क्रोड का आकार भी निकाला जा सकता है।</p>`
        }
      },
      {
        title: { en: `The crust and the Moho`, hi: `पर्पटी और मोहो` },
        body: {
          en: `<p>The <b>crust</b> is the thin outer skin: about 5 km under the oceans, 30–35 km under continents, and up to about 70 km under great mountains. Its upper part is granitic, rich in silica and aluminium — <b>Sial</b>; the lower part is basaltic, rich in silica and magnesium — <b>Sima</b>. These names were given by Eduard Suess. Between them lies the <b>Conrad discontinuity</b>. In 1909 Andrija Mohorovičić noticed that seismic waves suddenly speed up below the crust. That boundary between crust and mantle is the <b>Mohorovičić (Moho) discontinuity</b>. Diagram 1 shows the full order.</p>`,
          hi: `<p><b>पर्पटी (crust)</b> पतली बाहरी परत है: महासागरों के नीचे लगभग 5 किमी, महाद्वीपों के नीचे 30–35 किमी, और बड़े पर्वतों के नीचे लगभग 70 किमी तक। ऊपरी भाग ग्रेनाइटी, सिलिका और एल्युमिनियम से भरपूर — <b>सियाल (Sial)</b>; निचला भाग बेसाल्टी, सिलिका और मैग्नीशियम से भरपूर — <b>सीमा (Sima)</b>। ये नाम एडुआर्ड स्वेस ने दिए। दोनों के बीच <b>कोनराड असंबद्धता</b> है। 1909 में आंद्रिया मोहोरोविचिच ने देखा कि पर्पटी के नीचे भूकंपीय तरंगें अचानक तेज़ हो जाती हैं। पर्पटी और मैंटल के बीच की यह सीमा <b>मोहोरोविचिच (मोहो) असंबद्धता</b> है। चित्र 1 में पूरा क्रम है।</p>`
        }
      },
      {
        title: { en: `The mantle and the soft layer`, hi: `मैंटल और नरम परत` },
        body: {
          en: `<p>Below the Moho the <b>mantle</b> extends to about 2900 km. It is solid rock, but over millions of years it can flow very slowly, like very stiff toffee. In its upper part, roughly 100–400 km deep, seismic waves slow down: this <b>low-velocity zone</b> is the <b>asthenosphere</b>, partly molten and weak, the source of much magma. Above it, the crust plus the rigid uppermost mantle form the <b>lithosphere</b> (about 100 km thick) — this is what is broken into plates. Indian books also mark the <b>Repetti discontinuity</b> at about 700 km, between the upper and lower mantle. Note: lithosphere is not the same as crust.</p>`,
          hi: `<p>मोहो के नीचे <b>मैंटल</b> लगभग 2900 किमी तक है। यह ठोस चट्टान है, पर लाखों वर्षों में बहुत धीरे बह सकता है, जैसे बहुत सख़्त टॉफ़ी। इसके ऊपरी भाग में, लगभग 100–400 किमी गहराई पर, भूकंपीय तरंगें धीमी हो जाती हैं: यह <b>निम्न-वेग क्षेत्र</b> ही <b>दुर्बलतामंडल (asthenosphere)</b> है — आंशिक रूप से पिघला और कमज़ोर, बहुत से मैग्मा का स्रोत। इसके ऊपर पर्पटी और कठोर ऊपरी मैंटल मिलकर <b>स्थलमंडल (lithosphere)</b> बनाते हैं (लगभग 100 किमी मोटा) — यही प्लेटों में टूटा है। भारतीय पुस्तकें ऊपरी और निचले मैंटल के बीच लगभग 700 किमी पर <b>रेपेटी असंबद्धता</b> भी बताती हैं। ध्यान दें: स्थलमंडल और पर्पटी एक नहीं हैं।</p>`
        }
      },
      {
        title: { en: `The core: liquid outside, solid inside`, hi: `क्रोड: बाहर तरल, अंदर ठोस` },
        body: {
          en: `<p>At about <b>2900 km</b> lies the <b>Gutenberg discontinuity</b> (1914), the boundary between mantle and core. Here P-waves suddenly slow down and S-waves disappear — look at the graph in Diagram 3. The <b>outer core</b> is liquid iron and nickel (Suess’s <b>Nife</b>); the swirling of this liquid metal produces the Earth’s <b>magnetic field</b>. In 1936 the Danish scientist <b>Inge Lehmann</b> found that P-waves speed up again at about <b>5150 km</b>: the <b>inner core</b> is solid. It is extremely hot, but the enormous pressure keeps it solid. Density, pressure and temperature all increase towards the centre at about 6371 km.</p>`,
          hi: `<p>लगभग <b>2900 किमी</b> पर <b>गुटेनबर्ग असंबद्धता</b> (1914) है — मैंटल और क्रोड की सीमा। यहाँ P-तरंगें अचानक धीमी होती हैं और S-तरंगें गायब हो जाती हैं — चित्र 3 का ग्राफ़ देखिए। <b>बाह्य क्रोड</b> तरल लोहा और निकल है (स्वेस का <b>निफ़े (Nife)</b>); इस तरल धातु के घूमने से पृथ्वी का <b>चुंबकीय क्षेत्र</b> बनता है। 1936 में डेनिश वैज्ञानिक <b>इंगे लेहमन</b> ने पाया कि लगभग <b>5150 किमी</b> पर P-तरंगें फिर तेज़ होती हैं: <b>आंतरिक क्रोड</b> ठोस है। यह अत्यंत गरम है, पर भारी दबाव इसे ठोस रखता है। केंद्र (लगभग 6371 किमी) की ओर घनत्व, दबाव और तापमान तीनों बढ़ते हैं।</p>`
        }
      },
      {
        title: { en: `Remember this in the exam`, hi: `परीक्षा में यह याद रखें` },
        body: {
          en: `<p>Order of discontinuities from the surface: <b>Conrad → Moho → Repetti → Gutenberg → Lehmann</b>. A simple memory line: "<b>C</b>an <b>M</b>y <b>R</b>abbit <b>G</b>o <b>L</b>eaping?" Pair each with what it separates: Conrad (Sial | Sima), Moho (crust | mantle), Repetti (upper | lower mantle), Gutenberg (mantle | outer core, ~2900 km), Lehmann (outer | inner core, ~5150 km). Key proofs: S-waves absent beyond 105° → liquid outer core; P-waves speed up at Lehmann → solid inner core. In a descriptive answer, draw Diagram 1 with depths and Diagram 2 with the shadow zone; that alone earns many marks.</p>`,
          hi: `<p>सतह से असंबद्धताओं का क्रम: <b>कोनराड → मोहो → रेपेटी → गुटेनबर्ग → लेहमन</b>। याद रखने की पंक्ति: "<b>C</b>an <b>M</b>y <b>R</b>abbit <b>G</b>o <b>L</b>eaping?" हर एक के साथ याद करें कि वह किसे अलग करती है: कोनराड (सियाल | सीमा), मोहो (पर्पटी | मैंटल), रेपेटी (ऊपरी | निचला मैंटल), गुटेनबर्ग (मैंटल | बाह्य क्रोड, ~2900 किमी), लेहमन (बाह्य | आंतरिक क्रोड, ~5150 किमी)। मुख्य प्रमाण: 105° के बाद S-तरंगें नहीं → बाह्य क्रोड तरल; लेहमन पर P-तरंगें तेज़ → आंतरिक क्रोड ठोस। वर्णनात्मक उत्तर में गहराइयों सहित चित्र 1 और छाया क्षेत्र वाला चित्र 2 बनाइए; इसी से बहुत अंक मिलते हैं।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Layers of the Earth and discontinuities`, hi: `पृथ्वी की परतें और असंबद्धताएँ` },
        svg: `<svg class="dg" viewBox="0 0 400 430" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="160" y="24" text-anchor="middle">Layers of the Earth</text><text class="ts" x="392" y="24" text-anchor="end">not to scale</text>
<rect class="f3" x="95" y="40" width="130" height="25"/><rect class="f8" x="95" y="65" width="130" height="25"/>
<rect class="f4" x="95" y="90" width="130" height="80"/><rect class="f5" x="95" y="106" width="130" height="28"/>
<rect class="f4" x="95" y="170" width="130" height="80"/>
<rect class="F3" x="95" y="250" width="130" height="80"/><rect class="F4" x="95" y="330" width="130" height="70"/>
<rect class="ln" x="95" y="40" width="130" height="360"/>
<line class="ln2" x1="95" y1="65" x2="231" y2="65"/><line class="ln" x1="95" y1="90" x2="231" y2="90"/><line class="ln2" x1="95" y1="170" x2="231" y2="170"/><line class="ln" x1="95" y1="250" x2="231" y2="250"/><line class="ln" x1="95" y1="330" x2="231" y2="330"/>
<text class="ts" x="160" y="57" text-anchor="middle">Sial (granitic)</text><text class="ts" x="160" y="82" text-anchor="middle">Sima (basaltic)</text>
<text class="ts" x="160" y="124" text-anchor="middle">Asthenosphere</text><text class="t" x="160" y="156" text-anchor="middle">Upper mantle</text>
<text class="t" x="160" y="215" text-anchor="middle">Lower mantle</text>
<text class="tw" x="160" y="290" text-anchor="middle">Outer core (liquid)</text><text class="tw" x="160" y="308" text-anchor="middle">Fe–Ni (Nife)</text>
<text class="tw" x="160" y="370" text-anchor="middle">Inner core (solid)</text>
<text class="ts" x="89" y="44" text-anchor="end">0 km</text><text class="ts" x="89" y="94" text-anchor="end">5–70 km</text><text class="ts" x="89" y="122" text-anchor="end">~100–400</text><text class="ts" x="89" y="174" text-anchor="end">~700 km</text><text class="ts" x="89" y="254" text-anchor="end">~2900 km</text><text class="ts" x="89" y="334" text-anchor="end">~5150 km</text><text class="ts" x="89" y="404" text-anchor="end">~6371 km</text><text class="ts" x="89" y="416" text-anchor="end">(centre)</text>
<text class="tb" x="235" y="69">Conrad</text>
<text class="tb" x="235" y="94">Mohorovičić (Moho)</text><text class="ts" x="235" y="106">crust | mantle, 1909</text>
<text class="tb" x="235" y="174">Repetti</text><text class="ts" x="235" y="186">upper | lower mantle</text>
<text class="tb" x="235" y="254">Gutenberg</text><text class="ts" x="235" y="266">mantle | core, 1914</text>
<text class="tb" x="235" y="334">Lehmann</text><text class="ts" x="235" y="346">outer | inner core, 1936</text>
<text class="ts" x="290" y="69">Sial | Sima</text>
</svg>`,
        caption: {
          en: `Layers from the surface to the centre with approximate depths (left) and the discontinuity at each boundary (right). Bands are not drawn to scale.`,
          hi: `सतह से केंद्र तक परतें, बाईं ओर अनुमानित गहराई और दाईं ओर हर सीमा की असंबद्धता। Sial = सियाल (ग्रेनाइटी ऊपरी पर्पटी), Sima = सीमा (बेसाल्टी निचली पर्पटी), Asthenosphere = दुर्बलतामंडल, Upper/Lower mantle = ऊपरी/निचला मैंटल, Outer core (liquid) = बाह्य क्रोड (तरल), Inner core (solid) = आंतरिक क्रोड (ठोस)। पट्टियाँ पैमाने पर नहीं हैं।`
        }
      },
      {
        title: { en: `Paths of P and S waves and the shadow zone`, hi: `P और S तरंगों के पथ तथा छाया क्षेत्र` },
        svg: `<svg class="dg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
<circle class="f4" cx="200" cy="200" r="150"/><circle class="ln" cx="200" cy="200" r="150"/>
<circle class="F3" cx="200" cy="200" r="82"/><circle class="ln" cx="200" cy="200" r="82"/>
<circle class="F4" cx="200" cy="200" r="30"/>
<path class="hot" d="M344.9 238.8 A150 150 0 0 1 286 322.9"/><path class="hot" d="M55.1 238.8 A150 150 0 0 0 114 322.9"/>
<line class="ln2" x1="200" y1="50" x2="275" y2="70.1"/><line class="ln2" x1="200" y1="50" x2="329.9" y2="125"/><line class="ln2" x1="200" y1="50" x2="344.9" y2="238.8"/>
<line class="ln2" x1="200" y1="50" x2="125" y2="70.1"/><line class="ln2" x1="200" y1="50" x2="70.1" y2="125"/><line class="ln2" x1="200" y1="50" x2="55.1" y2="238.8"/>
<path class="ln" d="M200 50 L245 128 Q252 220 215 280 L125 330"/><path class="ln" d="M200 50 L155 128 Q148 220 185 280 L275 330"/>
<circle class="F1" cx="200" cy="50" r="5"/>
<text class="tb" x="200" y="38" text-anchor="middle">Epicentre</text>
<text class="ts" x="200" y="150" text-anchor="middle">Outer core</text><text class="ts" x="200" y="162" text-anchor="middle">(liquid)</text>
<text class="tw" x="200" y="197" text-anchor="middle">Inner</text><text class="tw" x="200" y="211" text-anchor="middle">core</text>
<text class="ts" x="352" y="242">105°</text><text class="ts" x="48" y="242" text-anchor="end">105°</text>
<text class="ts" x="292" y="338">145°</text><text class="ts" x="108" y="338" text-anchor="end">145°</text>
<text class="tb" x="334" y="282">Shadow</text><text class="tb" x="334" y="296">zone</text>
<text class="tb" x="66" y="282" text-anchor="end">Shadow</text><text class="tb" x="66" y="296" text-anchor="end">zone</text>
<text class="ts" x="300" y="138">P + S</text><text class="ts" x="100" y="138" text-anchor="end">P + S</text>
<text class="ts" x="200" y="372" text-anchor="middle">Beyond 145°: only P (bent by the core)</text>
<text class="ts" x="200" y="388" text-anchor="middle">Beyond 105°: no S-waves at all</text>
</svg>`,
        caption: {
          en: `Thin lines: direct P and S waves reach up to about 105°. Between 105° and 145° (red arcs) no direct waves arrive. P-waves bent by the liquid outer core emerge beyond 145°; S-waves cannot cross it.`,
          hi: `पतली रेखाएँ: सीधी P और S तरंगें लगभग 105° तक पहुँचती हैं। 105° से 145° (लाल चाप) के बीच कोई सीधी तरंग नहीं पहुँचती — यह छाया क्षेत्र (Shadow zone) है। तरल बाह्य क्रोड से मुड़ी P-तरंगें 145° के बाद निकलती हैं; S-तरंगें उसे पार नहीं कर पातीं। Epicentre = अधिकेंद्र।`
        }
      },
      {
        title: { en: `Seismic wave speed with depth (schematic)`, hi: `गहराई के साथ भूकंपीय तरंगों की गति (योजनात्मक)` },
        svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="60" y1="40" x2="385" y2="40" marker-end="url(#arr)"/><line class="ln" x1="60" y1="40" x2="60" y2="290" marker-end="url(#arr)"/>
<text class="ts" x="385" y="30" text-anchor="end">Wave speed →</text><text class="ts" x="8" y="30">Depth (km)</text>
<text class="ts" x="54" y="44" text-anchor="end">0</text><text class="ts" x="54" y="153" text-anchor="end">2900</text><text class="ts" x="54" y="238" text-anchor="end">5150</text><text class="ts" x="54" y="284" text-anchor="end">6371</text>
<line class="dash" x1="60" y1="149" x2="380" y2="149"/><line class="dash" x1="60" y1="234" x2="380" y2="234"/>
<polyline class="hot" points="192,40 236,43 230,52 361,149 236,149 287,234 302,234 309,280"/>
<polyline class="cool" points="137,40 159,43 154,52 221,149 60,149 60,234 137,234 141,280"/>
<text class="tb" x="300" y="205">P-wave</text>
<text class="tb" x="120" y="100" text-anchor="end">S-wave</text>
<text class="ts" x="70" y="195">S = 0 (liquid)</text>
<text class="ts" x="290" y="145" text-anchor="middle">Gutenberg</text>
<text class="ts" x="200" y="230" text-anchor="middle">Lehmann</text>
<text class="ts" x="386" y="62" text-anchor="end">small dip: asthenosphere</text>
</svg>`,
        caption: {
          en: `P-waves (red) slow down sharply at the Gutenberg discontinuity and speed up again at Lehmann. S-waves (blue) vanish in the liquid outer core and reappear in the solid inner core. The small dip near the top is the low-velocity asthenosphere. Speeds are not to scale.`,
          hi: `P-तरंगें (लाल) गुटेनबर्ग असंबद्धता पर अचानक धीमी होती हैं और लेहमन पर फिर तेज़। S-तरंगें (नीली) तरल बाह्य क्रोड में शून्य हो जाती हैं और ठोस आंतरिक क्रोड में फिर दिखती हैं। ऊपर का छोटा झुकाव निम्न-वेग दुर्बलतामंडल है। गतियाँ पैमाने पर नहीं हैं। Depth = गहराई, Wave speed = तरंग गति।`
        }
      }
    ],
    mistakes: [
      { en: `The outer core is liquid, not solid; the inner core is solid. In the A–R question, A ("outer core is solid") is false while R (S-waves do not pass) is true.`, hi: `बाह्य क्रोड तरल है, ठोस नहीं; आंतरिक क्रोड ठोस है। अभिकथन–कारण प्रश्न में A ("बाह्य क्रोड ठोस है") गलत और R (S-तरंगें नहीं गुज़रतीं) सही है।` },
      { en: `Gutenberg (~2900 km) is mantle–core; Lehmann (~5150 km) is outer–inner core. Do not mix the two depths.`, hi: `गुटेनबर्ग (~2900 किमी) मैंटल–क्रोड है; लेहमन (~5150 किमी) बाह्य–आंतरिक क्रोड। दोनों गहराइयाँ न मिलाएँ।` },
      { en: `Lithosphere is crust plus the rigid uppermost mantle; it is not just the crust. The asthenosphere is in the upper mantle.`, hi: `स्थलमंडल = पर्पटी + कठोर ऊपरी मैंटल; यह केवल पर्पटी नहीं है। दुर्बलतामंडल ऊपरी मैंटल में है।` },
      { en: `The shadow zone is 105°–145° for direct P and S together; S-waves are absent everywhere beyond 105°.`, hi: `सीधी P और S दोनों के लिए छाया क्षेत्र 105°–145° है; S-तरंगें 105° के बाद हर जगह अनुपस्थित हैं।` }
    ],
    check: [
      { q: { en: `At what depth is the Gutenberg discontinuity?`, hi: `गुटेनबर्ग असंबद्धता किस गहराई पर है?` }, a: { en: `About 2900 km (mantle–core boundary).`, hi: `लगभग 2900 किमी (मैंटल–क्रोड सीमा)।` } },
      { q: { en: `Which wave cannot pass through liquids?`, hi: `कौन-सी तरंग द्रव से नहीं गुज़र सकती?` }, a: { en: `The S-wave (secondary, transverse).`, hi: `S-तरंग (द्वितीयक, अनुप्रस्थ)।` } },
      { q: { en: `Who discovered the inner core, and when?`, hi: `आंतरिक क्रोड की खोज किसने और कब की?` }, a: { en: `Inge Lehmann, 1936.`, hi: `इंगे लेहमन, 1936।` } },
      { q: { en: `Who gave the names Sial, Sima and Nife?`, hi: `सियाल, सीमा और निफ़े नाम किसने दिए?` }, a: { en: `Eduard Suess.`, hi: `एडुआर्ड स्वेस।` } },
      { q: { en: `Why is the inner core solid though very hot?`, hi: `बहुत गरम होते हुए भी आंतरिक क्रोड ठोस क्यों है?` }, a: { en: `Because of the enormous pressure at that depth.`, hi: `उस गहराई पर अत्यधिक दबाव के कारण।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g1-t4': {
    level: 2,
    minutes: 40,
    before: {
      en: `Recall plate boundaries (Topic 1): most folding, faulting, earthquakes and volcanoes happen where plates meet.`,
      hi: `प्लेट सीमाएँ याद करें (टॉपिक 1): अधिकांश वलन, भ्रंशन, भूकंप और ज्वालामुखी वहीं होते हैं जहाँ प्लेटें मिलती हैं।`
    },
    goals: [
      { en: `Distinguish slow (diastrophic) and sudden endogenetic forces.`, hi: `धीमे (पटल-विरूपणी) और आकस्मिक अंतर्जात बलों में अंतर कर सकें।` },
      { en: `Identify fold and fault types, horst and graben, with examples.`, hi: `वलन और भ्रंश के प्रकार, होर्स्ट और ग्राबेन उदाहरण सहित पहचान सकें।` },
      { en: `Outline theories of mountain building and the ages of fold mountains.`, hi: `पर्वत निर्माण के सिद्धांत और वलित पर्वतों की आयु का क्रम बता सकें।` },
      { en: `Describe earthquake measurement, volcano types and intrusive igneous forms.`, hi: `भूकंप मापन, ज्वालामुखी के प्रकार और अंतर्वेधी आग्नेय आकृतियाँ बता सकें।` }
    ],
    steps: [
      {
        title: { en: `Builders and destroyers`, hi: `निर्माता और विनाशक` },
        body: {
          en: `<p>The Earth’s surface is a tug of war. <b>Endogenetic forces</b> come from inside the Earth and build relief: they raise, bend and break the crust. <b>Exogenetic forces</b> (rivers, wind, ice, waves) come from outside and wear the relief down. Endogenetic forces are of two speeds. Slow ones, acting over millions of years, are called <b>diastrophism</b>: <b>epeirogenic</b> (continent-building — slow vertical rise or sinking of large areas) and <b>orogenic</b> (mountain-building — mainly horizontal compression or tension). Sudden ones are <b>earthquakes and volcanoes</b>. Push a carpet from one side and it wrinkles — that is folding; bend a dry stick until it snaps — that is faulting.</p>`,
          hi: `<p>पृथ्वी की सतह पर रस्साकशी चलती है। <b>अंतर्जात बल (endogenetic)</b> पृथ्वी के अंदर से आते हैं और उच्चावच बनाते हैं: वे पर्पटी को उठाते, मोड़ते और तोड़ते हैं। <b>बहिर्जात बल (exogenetic)</b> — नदी, पवन, हिम, लहरें — बाहर से आते हैं और उच्चावच को घिसते हैं। अंतर्जात बल दो गति के हैं। धीमे बल, जो लाखों वर्षों में काम करते हैं, <b>पटल-विरूपण (diastrophism)</b> कहलाते हैं: <b>महाद्वीप-निर्माणकारी (epeirogenic)</b> — बड़े क्षेत्रों का धीमा ऊर्ध्वाधर उठना या धँसना — और <b>पर्वत-निर्माणकारी (orogenic)</b> — मुख्यतः क्षैतिज संपीडन या तनाव। आकस्मिक बल हैं <b>भूकंप और ज्वालामुखी</b>। कालीन को एक ओर से धकेलिए, उसमें सिलवटें पड़ती हैं — यह वलन है; सूखी टहनी को मोड़ते जाइए, वह टूटती है — यह भ्रंशन है।</p>`
        }
      },
      {
        title: { en: `Folds`, hi: `वलन (Folds)` },
        body: {
          en: `<p>When layers of rock are squeezed, they bend into waves (Diagram 1). An up-fold is an <b>anticline</b>; a down-fold is a <b>syncline</b>. The sides are <b>limbs</b>, and the imaginary plane dividing a fold into two halves is the <b>axial plane</b>. As squeezing increases, folds change shape: symmetrical → asymmetrical → <b>overturned</b> (both limbs dip the same way) → <b>recumbent</b> (lying on its side, axial plane nearly horizontal) → isoclinal (limbs parallel). If a recumbent fold breaks along a thrust and is pushed far forward over younger rocks, it becomes a <b>nappe</b>. The Alps and the Himalaya contain great nappes, which tells us how intense the compression was.</p>`,
          hi: `<p>जब चट्टानों की परतें दबती हैं तो वे लहरों में मुड़ जाती हैं (चित्र 1)। ऊपर उठा मोड़ <b>अपनति (anticline)</b> और नीचे का मोड़ <b>अभिनति (syncline)</b> है। किनारे <b>भुजाएँ (limbs)</b> हैं, और वलन को दो आधे भागों में बाँटने वाला काल्पनिक तल <b>अक्षीय तल (axial plane)</b> है। दबाव बढ़ने पर वलन का रूप बदलता है: सममित → असममित → <b>उलटा (overturned)</b> (दोनों भुजाएँ एक ही ओर झुकी) → <b>परिवलित (recumbent)</b> (करवट लेटा, अक्षीय तल लगभग क्षैतिज) → समनत (isoclinal, भुजाएँ समानांतर)। यदि परिवलित वलन क्षेप (thrust) पर टूटकर नई चट्टानों के ऊपर दूर तक धकेल दिया जाए तो वह <b>ग्रीवा खंड (nappe)</b> बनता है। आल्प्स और हिमालय में बड़े नैप हैं, जो बताते हैं कि संपीडन कितना तीव्र था।</p>`
        }
      },
      {
        title: { en: `Faults, horsts and rift valleys`, hi: `भ्रंश, होर्स्ट और भ्रंश घाटियाँ` },
        body: {
          en: `<p>When rocks break and the blocks move along the break, we get a <b>fault</b> (Diagram 2). Under <b>tension</b> (pulling apart) the block above the fault plane slides down: a <b>normal fault</b>. Under <b>compression</b> it is pushed up: a <b>reverse fault</b>, and if the plane is gentle, a <b>thrust</b>. If blocks slide sideways, it is a <b>strike-slip</b> fault. Two parallel faults create two famous forms. A block raised between them is a <b>horst</b> or block mountain (Vosges, Black Forest). A block dropped between them is a <b>graben</b> or <b>rift valley</b> (Rhine valley, East African Rift). In India the <b>Narmada and Tapi</b> flow in rift valleys — that is why they flow west and make estuaries, not deltas.</p>`,
          hi: `<p>जब चट्टानें टूटती हैं और खंड उस दरार के साथ खिसकते हैं, तो <b>भ्रंश (fault)</b> बनता है (चित्र 2)। <b>तनाव</b> (खिंचाव) में भ्रंश तल के ऊपर वाला खंड नीचे सरकता है: <b>सामान्य भ्रंश (normal fault)</b>। <b>संपीडन</b> में वह ऊपर धकेला जाता है: <b>उत्क्रम भ्रंश (reverse fault)</b>, और तल कम ढाल वाला हो तो <b>क्षेप (thrust)</b>। खंड बगल में सरकें तो <b>नतिलंब-सर्पी (strike-slip)</b> भ्रंश। दो समानांतर भ्रंशों से दो प्रसिद्ध आकृतियाँ बनती हैं। उनके बीच ऊपर उठा खंड <b>होर्स्ट</b> या ब्लॉक पर्वत है (वॉस्जेस, ब्लैक फ़ॉरेस्ट)। बीच में धँसा खंड <b>ग्राबेन</b> या <b>भ्रंश घाटी (rift valley)</b> है (राइन घाटी, पूर्वी अफ्रीकी रिफ़्ट)। भारत में <b>नर्मदा और तापी</b> भ्रंश घाटियों में बहती हैं — इसीलिए वे पश्चिम की ओर बहकर डेल्टा नहीं, ज्वारनदमुख (estuary) बनाती हैं।</p>`
        }
      },
      {
        title: { en: `How do mountains rise? Theories`, hi: `पर्वत कैसे उठते हैं? सिद्धांत` },
        body: {
          en: `<p>Many scholars tried to explain fold mountains. <b>Kober</b> (geosynclinal theory): a long sea trough, the <b>geosyncline</b> or <b>orogen</b>, filled with sediment and was squeezed between two rigid forelands called <b>kratogens</b>; the unfolded middle part is the median mass. <b>Jeffreys</b>: a cooling, contracting Earth wrinkles like a drying apple. <b>Daly</b>: sliding of crust; <b>Joly</b>: cycles of heating by radioactivity; <b>Holmes</b>: convection currents. Today <b>plate tectonics</b> explains them best: the Himalaya rose when India collided with Eurasia. Fold mountains by age, oldest to youngest: <b>Aravalli (Precambrian) → Caledonian → Hercynian → Alpine</b> (Himalaya, Alps, Andes, Rockies).</p>`,
          hi: `<p>कई विद्वानों ने वलित पर्वतों को समझाने का प्रयास किया। <b>कोबर</b> (भूसन्नति सिद्धांत): एक लंबा समुद्री गर्त, <b>भूसन्नति (geosyncline)</b> या <b>ओरोजेन</b>, अवसादों से भरा और दो कठोर अग्रभूमियों, <b>क्रेटोजेन</b>, के बीच दबा; बिना मुड़ा बीच का भाग मध्य पिंड (median mass) है। <b>जेफ़्रीज़</b>: ठंडी होती, सिकुड़ती पृथ्वी सूखते सेब की तरह झुर्रियाँ बनाती है। <b>डेली</b>: पर्पटी का फिसलना; <b>जोली</b>: रेडियोधर्मिता से तापन के चक्र; <b>होम्स</b>: संवहन धाराएँ। आज <b>प्लेट विवर्तनिकी</b> इन्हें सबसे अच्छे से समझाती है: भारत के यूरेशिया से टकराने पर हिमालय उठा। आयु के अनुसार वलित पर्वत, सबसे पुराने से नए: <b>अरावली (प्रीकैम्ब्रियन) → कैलेडोनियन → हर्सीनियन → अल्पाइन</b> (हिमालय, आल्प्स, एंडीज़, रॉकीज़)।</p>`
        }
      },
      {
        title: { en: `Earthquakes: focus, epicentre, scales`, hi: `भूकंप: उद्गम केंद्र, अधिकेंद्र, मापक` },
        body: {
          en: `<p>An earthquake is the sudden release of energy stored in rocks, usually along a fault. The point inside the Earth where it starts is the <b>focus</b> (hypocentre); the point on the surface directly above it is the <b>epicentre</b>, where shaking is usually strongest. <b>Magnitude</b> (energy released) is measured on the <b>Richter scale</b> (C.F. Richter, 1935). It is logarithmic: one step up means 10 times the wave amplitude and about 32 times the energy. <b>Intensity</b> (damage felt at a place) is measured on the <b>Modified Mercalli</b> scale, I to XII. About two-thirds of earthquakes occur in the <b>Circum-Pacific belt</b>; next comes the Alpine–Himalayan belt. India’s seismic zone map has zones II to V, with V the most hazardous.</p>`,
          hi: `<p>भूकंप चट्टानों में संचित ऊर्जा का अचानक मुक्त होना है, प्रायः किसी भ्रंश के साथ। पृथ्वी के अंदर जहाँ से यह शुरू होता है वह <b>उद्गम केंद्र (focus/hypocentre)</b> है; उसके ठीक ऊपर सतह का बिंदु <b>अधिकेंद्र (epicentre)</b> है, जहाँ कंपन प्रायः सबसे तेज़ होता है। <b>परिमाण (magnitude)</b> — मुक्त ऊर्जा — <b>रिक्टर पैमाने</b> (सी.एफ़. रिक्टर, 1935) पर मापा जाता है। यह लघुगणकीय है: एक अंक बढ़ने का अर्थ तरंग आयाम 10 गुना और ऊर्जा लगभग 32 गुना। <b>तीव्रता (intensity)</b> — किसी स्थान पर महसूस हुई क्षति — <b>संशोधित मरकैली</b> पैमाने पर, I से XII तक। लगभग दो-तिहाई भूकंप <b>परि-प्रशांत पेटी</b> में आते हैं; उसके बाद आल्प्स–हिमालय पेटी। भारत के भूकंप क्षेत्र मानचित्र में क्षेत्र II से V हैं, V सबसे अधिक संकटपूर्ण।</p>`
        }
      },
      {
        title: { en: `Volcanoes and their shapes`, hi: `ज्वालामुखी और उनके आकार` },
        body: {
          en: `<p>A volcano forms where magma reaches the surface. The shape depends on how runny the lava is. Thin, hot <b>basaltic</b> lava flows far and builds a broad, gentle <b>shield volcano</b> (Mauna Loa, Hawaii). Alternate layers of lava and ash build a steep <b>composite (strato) volcano</b> (Fuji, Vesuvius). A <b>cinder cone</b> is a small heap of fragments; a <b>caldera</b> is a huge crater made when the top collapses (Krakatoa). Eruption styles from quiet to violent: <b>Hawaiian → Strombolian → Vulcanian → Pelean → Plinian</b>. Lava pouring out of long cracks without a cone is a <b>fissure eruption</b>; it builds lava plateaus like the <b>Deccan Traps</b>. India’s only active volcano is <b>Barren Island</b> in the Andaman Sea; Stromboli is called the "Lighthouse of the Mediterranean".</p>`,
          hi: `<p>ज्वालामुखी वहाँ बनता है जहाँ मैग्मा सतह तक पहुँचता है। आकार लावा के पतलेपन पर निर्भर है। पतला, गरम <b>बेसाल्टी</b> लावा दूर तक बहकर चौड़ा, मंद ढाल वाला <b>शील्ड ज्वालामुखी</b> बनाता है (मौना लोआ, हवाई)। लावा और राख की बारी-बारी परतें खड़ी ढाल वाला <b>मिश्रित (स्ट्रैटो) ज्वालामुखी</b> बनाती हैं (फ़्यूजी, विसुवियस)। <b>सिंडर शंकु</b> टुकड़ों का छोटा ढेर है; <b>काल्डेरा</b> शिखर धँसने से बना विशाल गड्ढा है (क्राकाटोआ)। शांत से विस्फोटक उद्गार प्रकार: <b>हवाईयन → स्ट्रॉम्बोलियन → वल्कैनियन → पीलियन → प्लिनियन</b>। लंबी दरारों से बिना शंकु के बहता लावा <b>दरारी उद्गार (fissure eruption)</b> है; यह <b>दक्कन ट्रैप</b> जैसे लावा पठार बनाता है। भारत का एकमात्र सक्रिय ज्वालामुखी अंडमान सागर में <b>बैरन द्वीप</b> है; स्ट्रॉम्बोली को "भूमध्य सागर का प्रकाश-स्तंभ" कहते हैं।</p>`
        }
      },
      {
        title: { en: `Magma that never reached the surface`, hi: `सतह तक न पहुँचा मैग्मा` },
        body: {
          en: `<p>Much magma cools underground and forms <b>intrusive</b> bodies, seen only after erosion removes the rocks above (Diagram 3). The largest is the <b>batholith</b>, a huge dome-shaped mass at depth, usually granite. A <b>laccolith</b> is a dome or mushroom that arches the layers above it; a <b>lopolith</b> is saucer-shaped (sagging down); a <b>phacolith</b> is lens-shaped in the crest or trough of folds. A <b>sill</b> is a horizontal sheet parallel to the layers; a <b>dyke</b> is a vertical wall cutting across them. Memory trick: a sill <b>sleeps</b> (lies flat), a dyke <b>stands</b>; lopo = low saucer, lacco = lifted dome. Summary of this topic: slow forces fold and fault, sudden forces shake and erupt, and plate boundaries are where all of them meet.</p>`,
          hi: `<p>बहुत-सा मैग्मा भूमि के नीचे ही ठंडा होकर <b>अंतर्वेधी (intrusive)</b> पिंड बनाता है, जो ऊपर की चट्टानें अपरदित होने पर ही दिखते हैं (चित्र 3)। सबसे बड़ा <b>बैथोलिथ</b> है — गहराई पर विशाल गुंबदाकार पिंड, प्रायः ग्रेनाइट। <b>लैकोलिथ</b> गुंबद या छतरी जैसा है जो ऊपर की परतों को उठा देता है; <b>लोपोलिथ</b> तश्तरी जैसा (नीचे धँसा) है; <b>फैकोलिथ</b> वलनों के शिखर या गर्त में लेंस जैसा है। <b>सिल</b> परतों के समानांतर क्षैतिज चादर है; <b>डाइक</b> उन्हें काटती ऊर्ध्वाधर दीवार है। याद रखने की युक्ति: सिल <b>सोती</b> है (लेटी), डाइक <b>खड़ी</b> है; लोपो = नीची तश्तरी, लैको = उठा गुंबद। सार: धीमे बल मोड़ते और तोड़ते हैं, आकस्मिक बल हिलाते और फटते हैं, और प्लेट सीमाओं पर ये सब मिलते हैं।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Parts and types of folds`, hi: `वलन के भाग और प्रकार` },
        svg: `<svg class="dg" viewBox="0 0 400 330" xmlns="http://www.w3.org/2000/svg">
<path class="ln" d="M20 100 C60 100 70 40 100 40 C130 40 140 100 180 100 C220 100 230 160 260 160 C290 160 300 100 340 100 L380 100"/>
<path class="ln" transform="translate(0,18)" d="M20 100 C60 100 70 40 100 40 C130 40 140 100 180 100 C220 100 230 160 260 160 C290 160 300 100 340 100 L380 100"/>
<path class="ln" transform="translate(0,36)" d="M20 100 C60 100 70 40 100 40 C130 40 140 100 180 100 C220 100 230 160 260 160 C290 160 300 100 340 100 L380 100"/>
<line class="dash" x1="100" y1="24" x2="100" y2="150"/><line class="dash" x1="260" y1="128" x2="260" y2="205"/>
<text class="tb" x="100" y="20" text-anchor="middle">Anticline</text>
<text class="tb" x="260" y="220" text-anchor="middle">Syncline</text>
<text class="ts" x="106" y="160">Axial plane</text>
<text class="ts" x="150" y="186">Limb</text><line class="ln2" x1="165" y1="178" x2="182" y2="130"/>
<line class="ln2" x1="8" y1="226" x2="392" y2="226"/>
<text class="ts" x="72" y="244" text-anchor="middle">Overturned</text><text class="ts" x="205" y="244" text-anchor="middle">Recumbent</text><text class="ts" x="340" y="244" text-anchor="middle">Nappe</text>
<path class="ln" d="M20 315 Q50 255 80 250 Q118 246 102 280 Q94 300 128 318"/>
<path class="ln" d="M32 318 Q58 268 82 264 Q106 262 92 285 Q84 302 112 320"/>
<path class="ln" d="M145 312 L232 312 Q268 312 268 282 Q268 252 232 252 L150 252"/>
<path class="ln" d="M145 300 L230 300 Q256 300 256 282 Q256 264 230 264 L150 264"/>
<line class="dash" x1="150" y1="282" x2="274" y2="282"/>
<path class="ln" d="M290 252 L355 252 Q388 252 388 282 Q388 312 355 312 L335 312"/>
<path class="ln" d="M290 264 L353 264 Q376 264 376 282 Q376 300 353 300 L340 300"/>
<line class="hot" x1="285" y1="322" x2="385" y2="322" marker-end="url(#arr)"/>
<text class="ts" x="290" y="316">Thrust</text>
</svg>`,
        caption: {
          en: `Top: an anticline (up-fold) and syncline (down-fold) with limbs and axial planes. Bottom: increasing compression gives overturned and recumbent folds; a recumbent fold torn and thrust forward is a nappe.`,
          hi: `ऊपर: अपनति (Anticline, ऊपर का मोड़) और अभिनति (Syncline, नीचे का मोड़), भुजा (Limb) और अक्षीय तल (Axial plane) सहित। नीचे: बढ़ते दबाव से उलटा (Overturned) और परिवलित (Recumbent) वलन; परिवलित वलन टूटकर क्षेप (Thrust) के साथ आगे धकेला जाए तो ग्रीवा खंड (Nappe) बनता है।`
        }
      },
      {
        title: { en: `Faults, horst and graben`, hi: `भ्रंश, होर्स्ट और ग्राबेन` },
        svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="70" y="28" text-anchor="middle">Normal fault</text><text class="tb" x="200" y="28" text-anchor="middle">Reverse fault</text><text class="tb" x="330" y="28" text-anchor="middle">Strike-slip</text>
<polygon class="f3" points="15,64 67,64 55,120 15,120"/><polygon class="f8" points="70,50 125,50 125,120 55,120"/>
<line class="hot" x1="70" y1="50" x2="55" y2="120"/>
<line class="ln" x1="45" y1="134" x2="15" y2="134" marker-end="url(#arr)"/><line class="ln" x1="95" y1="134" x2="125" y2="134" marker-end="url(#arr)"/>
<polygon class="f3" points="140,38 197.6,38 180,120 140,120"/><polygon class="f8" points="195,50 260,50 260,120 180,120"/>
<line class="hot" x1="197.6" y1="38" x2="180" y2="120"/>
<line class="ln" x1="140" y1="134" x2="165" y2="134" marker-end="url(#arr)"/><line class="ln" x1="260" y1="134" x2="235" y2="134" marker-end="url(#arr)"/>
<rect class="f3" x="280" y="45" width="105" height="37"/><rect class="f8" x="280" y="82" width="105" height="38"/>
<line class="hot" x1="280" y1="82" x2="385" y2="82"/>
<line class="ln" x1="300" y1="63" x2="360" y2="63" marker-end="url(#arr)"/><line class="ln" x1="360" y1="101" x2="300" y2="101" marker-end="url(#arr)"/>
<text class="ts" x="70" y="152" text-anchor="middle">Tension</text><text class="ts" x="200" y="152" text-anchor="middle">Compression</text><text class="ts" x="330" y="152" text-anchor="middle">Sideways (plan view)</text>
<polygon class="f8" points="12,205 96,205 110,285 12,285"/>
<polygon class="f3" points="102,240 166,240 160,285 110,285"/>
<polygon class="f8" points="173,190 256,190 270,285 160,285"/>
<polygon class="f3" points="262,230 330,230 320,285 270,285"/>
<polygon class="f8" points="334,212 388,212 388,285 320,285"/>
<line class="hot" x1="96" y1="205" x2="110" y2="285"/><line class="hot" x1="174" y1="186" x2="160" y2="285"/><line class="hot" x1="256" y1="190" x2="270" y2="285"/><line class="hot" x1="334" y1="212" x2="320" y2="285"/>
<line class="ln" x1="70" y1="185" x2="20" y2="185" marker-end="url(#arr)"/><line class="ln" x1="330" y1="185" x2="380" y2="185" marker-end="url(#arr)"/>
<text class="ts" x="45" y="178" text-anchor="middle">tension</text><text class="ts" x="355" y="178" text-anchor="middle">tension</text>
<text class="tb" x="134" y="233" text-anchor="middle">Graben</text><text class="ts" x="134" y="265" text-anchor="middle">Rift valley</text>
<text class="tb" x="215" y="182" text-anchor="middle">Horst</text><text class="ts" x="215" y="230" text-anchor="middle">Block mountain</text>
<text class="ts" x="296" y="265" text-anchor="middle">Graben</text>
</svg>`,
        caption: {
          en: `Normal fault (tension): the hanging-wall block slides down. Reverse fault (compression): it is pushed up. Strike-slip: blocks slide sideways. Below: a horst (raised block, e.g. Vosges) between grabens (sunken blocks, e.g. Rhine, Narmada rift valleys).`,
          hi: `सामान्य भ्रंश (Normal fault, तनाव): ऊपरी खंड नीचे सरकता है। उत्क्रम भ्रंश (Reverse fault, संपीडन): वह ऊपर धकेला जाता है। नतिलंब-सर्पी (Strike-slip): खंड बगल में सरकते हैं। नीचे: ग्राबेनों (धँसे खंड, जैसे राइन, नर्मदा भ्रंश घाटी) के बीच होर्स्ट (उठा खंड/ब्लॉक पर्वत, जैसे वॉस्जेस)। लाल रेखा = भ्रंश तल।`
        }
      },
      {
        title: { en: `Intrusive and extrusive igneous forms`, hi: `अंतर्वेधी और बहिर्वेधी आग्नेय आकृतियाँ` },
        svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<rect class="f3" x="8" y="90" width="384" height="200"/>
<path class="ln2" d="M8 120 L22 120 Q65 82 108 120 L118 120"/><path class="ln2" d="M8 150 L22 150 Q65 100 108 150 L118 150"/>
<line class="ln2" x1="118" y1="120" x2="392" y2="120"/><line class="ln2" x1="118" y1="150" x2="392" y2="150"/><line class="ln2" x1="8" y1="180" x2="392" y2="180"/><line class="ln2" x1="8" y1="210" x2="392" y2="210"/>
<path class="F4" d="M60 290 C80 230 200 220 260 250 C300 270 330 260 360 290 Z"/>
<rect class="F4" x="63" y="176" width="4" height="106"/>
<path class="F4" d="M30 178 Q65 120 100 178 Z"/>
<rect class="F4" x="120" y="92" width="8" height="150"/>
<rect class="F4" x="128" y="147" width="92" height="6"/>
<path class="F4" d="M150 196 Q195 232 240 196 Q195 212 150 196 Z"/>
<polygon class="f6" points="240,90 292,44 308,44 360,90"/><polygon class="ln" points="240,90 292,44 308,44 360,90"/>
<polygon class="F4" points="296,262 304,262 304,46 296,46"/>
<line class="ln" x1="8" y1="90" x2="392" y2="90"/>
<text class="ts" x="12" y="84">Surface</text>
<text class="ts" x="330" y="56">Volcano</text>
<text class="ts" x="310" y="180">Pipe</text>
<text class="ts" x="132" y="112">Dyke (vertical)</text>
<text class="ts" x="175" y="143" text-anchor="middle">Sill</text>
<text class="ts" x="195" y="192" text-anchor="middle">Lopolith</text>
<text class="ts" x="12" y="238">Laccolith</text><line class="ln2" x1="40" y1="229" x2="55" y2="172"/>
<text class="tw" x="210" y="275" text-anchor="middle">Batholith</text>
</svg>`,
        caption: {
          en: `Magma from a deep batholith feeds a dyke (vertical), a sill (horizontal), a laccolith (dome lifting the layers), a lopolith (saucer) and a volcanic pipe that reaches the surface.`,
          hi: `गहरे बैथोलिथ (Batholith) का मैग्मा डाइक (Dyke, ऊर्ध्वाधर), सिल (Sill, क्षैतिज), लैकोलिथ (Laccolith, परतें उठाता गुंबद), लोपोलिथ (Lopolith, तश्तरी) और सतह तक जाती ज्वालामुखी नली (Pipe) को भरता है। Volcano = ज्वालामुखी, Surface = धरातल।`
        }
      }
    ],
    mistakes: [
      { en: `Richter measures magnitude (energy); Mercalli measures intensity (damage). One earthquake has one magnitude but different intensities at different places.`, hi: `रिक्टर परिमाण (ऊर्जा) मापता है; मरकैली तीव्रता (क्षति)। एक भूकंप का एक परिमाण होता है पर अलग स्थानों पर अलग तीव्रता।` },
      { en: `Horst = raised block (block mountain); graben = sunken block (rift valley). Do not reverse them.`, hi: `होर्स्ट = उठा खंड (ब्लॉक पर्वत); ग्राबेन = धँसा खंड (भ्रंश घाटी)। इन्हें उलटें नहीं।` },
      { en: `Kratogen and orogen belong to Kober’s geosynclinal theory, not to Holmes or plate tectonics.`, hi: `क्रेटोजेन और ओरोजेन कोबर के भूसन्नति सिद्धांत के शब्द हैं, होम्स या प्लेट विवर्तनिकी के नहीं।` },
      { en: `Mauna Loa is a shield volcano, not composite; Fuji and Vesuvius are composite.`, hi: `मौना लोआ शील्ड ज्वालामुखी है, मिश्रित नहीं; फ़्यूजी और विसुवियस मिश्रित हैं।` }
    ],
    check: [
      { q: { en: `What is a graben? Give an Indian example.`, hi: `ग्राबेन क्या है? भारतीय उदाहरण दीजिए।` }, a: { en: `A block sunk between two faults (rift valley); Narmada or Tapi valley.`, hi: `दो भ्रंशों के बीच धँसा खंड (भ्रंश घाटी); नर्मदा या तापी घाटी।` } },
      { q: { en: `Arrange: Hercynian, Aravalli, Alpine, Caledonian (oldest first).`, hi: `क्रम दीजिए: हर्सीनियन, अरावली, अल्पाइन, कैलेडोनियन (सबसे पुराना पहले)।` }, a: { en: `Aravalli → Caledonian → Hercynian → Alpine.`, hi: `अरावली → कैलेडोनियन → हर्सीनियन → अल्पाइन।` } },
      { q: { en: `A one-point rise on the Richter scale means how much more energy?`, hi: `रिक्टर पैमाने पर एक अंक बढ़ने से कितनी अधिक ऊर्जा?` }, a: { en: `About 32 times (10 times amplitude).`, hi: `लगभग 32 गुना (आयाम 10 गुना)।` } },
      { q: { en: `Which intrusive body is saucer-shaped?`, hi: `कौन-सा अंतर्वेधी पिंड तश्तरी के आकार का है?` }, a: { en: `Lopolith.`, hi: `लोपोलिथ।` } },
      { q: { en: `What landform does a fissure eruption build?`, hi: `दरारी उद्गार कौन-सी आकृति बनाता है?` }, a: { en: `A lava plateau, e.g. the Deccan Traps.`, hi: `लावा पठार, जैसे दक्कन ट्रैप।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g1-t5': {
    level: 3,
    minutes: 45,
    before: {
      en: `Read the river landforms of Topic 7 (V-valley, meander, flood plain) and the idea of isostasy (Topic 2) first; these models use both.`,
      hi: `पहले टॉपिक 7 की नदी आकृतियाँ (V-घाटी, विसर्प, बाढ़ मैदान) और समस्थिति (टॉपिक 2) पढ़ लें; ये मॉडल दोनों का उपयोग करते हैं।`
    },
    goals: [
      { en: `Explain Davis’s geographical cycle with its assumptions, stages and criticism.`, hi: `डेविस के भौगोलिक चक्र को उसकी मान्यताओं, अवस्थाओं और आलोचना सहित समझा सकें।` },
      { en: `Explain Penck’s idea of simultaneous uplift and erosion and his three slope forms.`, hi: `पेंक का एक साथ उत्थान–अपरदन का विचार और उसके तीन ढाल रूप समझा सकें।` },
      { en: `Explain King’s pediplanation and Hack’s dynamic equilibrium.`, hi: `किंग का पेडीप्लेनेशन और हैक का गतिक संतुलन समझा सकें।` },
      { en: `Compare the four models on slope evolution, end-product and time.`, hi: `चारों मॉडलों की ढाल विकास, अंतिम रूप और समय के आधार पर तुलना कर सकें।` }
    ],
    steps: [
      {
        title: { en: `Do landscapes grow old?`, hi: `क्या भू-दृश्य बूढ़े होते हैं?` },
        body: {
          en: `<p>Travel from the Himalaya to the Chota Nagpur plateau. In the Himalaya you see deep V-shaped gorges and roaring waterfalls; on the old plateau you see low rounded hills and broad valleys. Is one landscape "young" and the other "old"? In 1899 the American geographer <b>W.M. Davis</b> said yes. He wrote that a landscape is a function of <b>structure, process and stage</b>: the rock and its arrangement, the agent of erosion, and how long the agent has worked. This topic compares four big answers to the question "how do landscapes evolve?" — Davis, Penck, King and Hack. Examiners love comparing them, so keep a table in your mind as we go.</p>`,
          hi: `<p>हिमालय से छोटा नागपुर पठार तक यात्रा कीजिए। हिमालय में गहरे V-आकार के महाखड्ड और गरजते जलप्रपात दिखते हैं; पुराने पठार पर नीची गोल पहाड़ियाँ और चौड़ी घाटियाँ। क्या एक भू-दृश्य "युवा" और दूसरा "वृद्ध" है? 1899 में अमेरिकी भूगोलवेत्ता <b>डब्ल्यू.एम. डेविस</b> ने कहा, हाँ। उन्होंने लिखा कि भू-दृश्य <b>संरचना, प्रक्रम और अवस्था (structure, process, stage)</b> का फलन है: चट्टान और उसकी व्यवस्था, अपरदन का कारक, और कारक ने कितने समय काम किया। यह टॉपिक "भू-दृश्य कैसे विकसित होते हैं?" के चार बड़े उत्तरों — डेविस, पेंक, किंग और हैक — की तुलना करता है। परीक्षक इनकी तुलना पसंद करते हैं, इसलिए साथ-साथ मन में एक तालिका बनाते चलें।</p>`
        }
      },
      {
        title: { en: `Davis: the assumptions and the graph`, hi: `डेविस: मान्यताएँ और ग्राफ़` },
        body: {
          en: `<p>Davis assumed: (1) a land mass is <b>uplifted rapidly</b>; (2) then it <b>stands still</b> (no more tectonic movement) while (3) running water in a humid temperate climate wears it down towards <b>base level</b> (sea level). Diagram 1 is his famous graph. The upper line is the height of the <b>divides</b> (summits); the lower line is the height of the <b>valley floors</b>. At first rivers cut down fast while summits stay high, so relief (the gap) grows — this is <b>youth</b>. Relief is greatest early in <b>maturity</b>. Then the summits are lowered too, and both lines creep towards base level in <b>old age</b>. Slopes become gentler with time — <b>slope decline</b>.</p>`,
          hi: `<p>डेविस की मान्यताएँ: (1) भू-भाग का <b>तीव्र उत्थान</b> होता है; (2) फिर वह <b>स्थिर</b> रहता है (आगे कोई विवर्तनिक हलचल नहीं) और (3) आर्द्र शीतोष्ण जलवायु में बहता जल उसे <b>आधार तल (base level)</b> — समुद्र तल — की ओर घिसता है। चित्र 1 उनका प्रसिद्ध ग्राफ़ है। ऊपरी रेखा <b>जल-विभाजकों</b> (शिखरों) की ऊँचाई है; निचली रेखा <b>घाटी तलों</b> की। शुरू में नदियाँ तेज़ी से नीचे काटती हैं जबकि शिखर ऊँचे रहते हैं, इसलिए उच्चावच (अंतर) बढ़ता है — यह <b>युवावस्था</b> है। उच्चावच <b>प्रौढ़ावस्था</b> के आरंभ में सबसे अधिक होता है। फिर शिखर भी नीचे होते हैं और <b>वृद्धावस्था</b> में दोनों रेखाएँ आधार तल की ओर सरकती हैं। समय के साथ ढाल मंद होते हैं — <b>ढाल ह्रास (slope decline)</b>।</p>`
        }
      },
      {
        title: { en: `Davis: the stages on the ground`, hi: `डेविस: धरातल पर अवस्थाएँ` },
        body: {
          en: `<p>Diagram 2 shows what you would see. <b>Youth</b>: deep V-valleys, waterfalls and rapids, but wide flat uplands between rivers. <b>Maturity</b>: valleys widen, divides become sharp ridges, rivers become graded and start to meander on narrow flood plains. <b>Old age</b>: very low relief, broad flood plains, ox-bow lakes, and finally an almost flat <b>peneplain</b> ("almost a plain") with a few resistant hills, the <b>monadnocks</b>. If the land is uplifted again before the cycle ends, rivers start cutting afresh — <b>rejuvenation</b>, shown by knickpoints, incised meanders and river terraces. Criticism: rapid uplift followed by a long still-stand is rare, the model is time-bound, and it ignores changes of climate.</p>`,
          hi: `<p>चित्र 2 दिखाता है कि धरातल पर क्या दिखेगा। <b>युवावस्था</b>: गहरी V-घाटियाँ, जलप्रपात और क्षिप्रिकाएँ, पर नदियों के बीच चौड़े समतल उच्च भाग। <b>प्रौढ़ावस्था</b>: घाटियाँ चौड़ी, जल-विभाजक तीखे कटक, नदियाँ प्रवणित (graded) होकर संकरे बाढ़ मैदानों पर विसर्प बनाने लगती हैं। <b>वृद्धावस्था</b>: बहुत कम उच्चावच, चौड़े बाढ़ मैदान, गोखुर झीलें, और अंत में लगभग समतल <b>समप्राय मैदान (peneplain)</b> जिस पर कुछ कठोर पहाड़ियाँ — <b>मोनाडनॉक</b> — बचती हैं। चक्र पूरा होने से पहले फिर उत्थान हो जाए तो नदियाँ नए सिरे से काटती हैं — <b>पुनर्युवन (rejuvenation)</b>, जिसके चिह्न हैं निक-पॉइंट, कटे हुए विसर्प और नदी वेदिकाएँ। आलोचना: तीव्र उत्थान के बाद लंबी स्थिरता दुर्लभ है, मॉडल समय-बद्ध है, और जलवायु परिवर्तन की उपेक्षा करता है।</p>`
        }
      },
      {
        title: { en: `Penck: uplift and erosion together`, hi: `पेंक: उत्थान और अपरदन साथ-साथ` },
        body: {
          en: `<p>The German <b>Walther Penck</b> (work published in 1924, after his death) disagreed. Uplift does not happen all at once and then stop; <b>uplift and erosion go on at the same time</b>. So landforms depend on the <b>ratio of the rate of uplift to the rate of erosion</b>, not on age. Look at Diagram 3. When uplift is faster (<b>Aufsteigende Entwicklung</b>, waxing development) valleys deepen quickly and slopes become <b>convex</b>. When the two rates are equal (<b>Gleichförmige</b>, uniform) slopes stay <b>straight</b>. When erosion wins (<b>Absteigende</b>, waning) slopes become <b>concave</b>. The landscape begins as a <b>Primärrumpf</b> and ends as an <b>Endrumpf</b>. Slopes evolve by <b>slope replacement</b>: gentler slope units grow from below and replace steeper ones.</p>`,
          hi: `<p>जर्मन <b>वाल्टर पेंक</b> (कार्य 1924 में, उनकी मृत्यु के बाद प्रकाशित) असहमत थे। उत्थान एक बार में होकर रुकता नहीं; <b>उत्थान और अपरदन एक साथ चलते हैं</b>। इसलिए भू-आकृतियाँ आयु पर नहीं, <b>उत्थान की दर और अपरदन की दर के अनुपात</b> पर निर्भर हैं। चित्र 3 देखिए। जब उत्थान तेज़ हो (<b>आउफ़स्टाइगेंडे एंटविकलुंग</b>, वर्धमान विकास) घाटियाँ जल्दी गहरी होती हैं और ढाल <b>उत्तल (convex)</b> बनते हैं। जब दोनों दरें बराबर हों (<b>ग्लाइशफ़ॉर्मिगे</b>, समान विकास) ढाल <b>सीधे</b> रहते हैं। जब अपरदन जीते (<b>आबस्टाइगेंडे</b>, क्षीयमान विकास) ढाल <b>अवतल (concave)</b> बनते हैं। भू-दृश्य <b>प्राइमररुम्फ़ (Primärrumpf)</b> से शुरू होकर <b>एंडरुम्फ़ (Endrumpf)</b> पर समाप्त होता है। ढाल <b>ढाल प्रतिस्थापन (slope replacement)</b> से विकसित होते हैं: नीचे से मंद ढाल-खंड बढ़कर खड़े खंडों की जगह लेते हैं।</p>`
        }
      },
      {
        title: { en: `King: slopes that walk backwards`, hi: `किंग: पीछे खिसकते ढाल` },
        body: {
          en: `<p><b>L.C. King</b> (1948, 1953) studied southern Africa, a land of semi-arid plains with steep isolated hills. He saw that slopes do not get gentler; a steep scarp keeps its angle and <b>retreats parallel to itself</b>, like a wall being pushed back step by step (Diagram 4). At its foot it leaves a gently sloping rock surface, the <b>pediment</b>. Many pediments join to form a <b>pediplain</b>, above which stand steep residual hills, the <b>inselbergs</b> (bornhardts). King’s standard hillslope has four parts: <b>crest</b> (waxing slope), <b>scarp</b> (free face), <b>debris slope</b>, and <b>pediment</b> (waning slope). So: Davis — slope decline; Penck — slope replacement; King — <b>parallel retreat</b>.</p>`,
          hi: `<p><b>एल.सी. किंग</b> (1948, 1953) ने दक्षिणी अफ्रीका का अध्ययन किया — अर्ध-शुष्क मैदानों और खड़ी अलग-थलग पहाड़ियों का प्रदेश। उन्होंने देखा कि ढाल मंद नहीं होते; खड़ा कगार अपना कोण बनाए रखता है और <b>अपने समानांतर पीछे हटता है</b>, जैसे दीवार को कदम-दर-कदम पीछे धकेला जाए (चित्र 4)। उसके पैर में वह मंद ढाल वाली चट्टानी सतह छोड़ता है — <b>पेडिमेंट</b>। कई पेडिमेंट मिलकर <b>पेडीप्लेन</b> बनाते हैं, जिस पर खड़ी अवशिष्ट पहाड़ियाँ — <b>इन्सेलबर्ग</b> (बॉर्नहार्ट) — खड़ी रहती हैं। किंग के मानक पहाड़ी ढाल के चार भाग हैं: <b>शिखर (crest)</b> — वर्धमान ढाल, <b>कगार (scarp)</b> — मुक्त फलक, <b>मलबा ढाल</b>, और <b>पेडिमेंट</b> — क्षीयमान ढाल। तो: डेविस — ढाल ह्रास; पेंक — ढाल प्रतिस्थापन; किंग — <b>समानांतर निवर्तन (parallel retreat)</b>।</p>`
        }
      },
      {
        title: { en: `Hack: no stages at all`, hi: `हैक: कोई अवस्था ही नहीं` },
        body: {
          en: `<p><b>J.T. Hack</b> (1960), building on the earlier ideas of G.K. Gilbert and his own work in the Appalachians, went further. He said landscapes are in <b>dynamic equilibrium</b>: every slope and channel adjusts to the resistance of its rock and to the energy of the processes acting on it. Once adjusted, the landscape keeps the <b>same form</b> even while it is being lowered, as long as conditions stay the same. Hard rock stays as ridges, soft rock as valleys. So the model is <b>time-independent</b>: there are no youth, maturity or old age, and no final end-product. Think of a river that is always eroding and depositing, yet its shape stays steady — that is equilibrium in motion.</p>`,
          hi: `<p><b>जे.टी. हैक</b> (1960) ने जी.के. गिल्बर्ट के पुराने विचारों और एपेलेशियन में अपने कार्य के आधार पर और आगे बढ़कर कहा कि भू-दृश्य <b>गतिक संतुलन (dynamic equilibrium)</b> में हैं: हर ढाल और नदी-मार्ग अपनी चट्टान के प्रतिरोध और उस पर काम करने वाले प्रक्रमों की ऊर्जा के अनुसार समायोजित होता है। समायोजन के बाद, परिस्थितियाँ समान रहें तो, भू-दृश्य नीचे होते हुए भी <b>वही रूप</b> बनाए रखता है। कठोर चट्टान कटक बनकर, कोमल चट्टान घाटी बनकर रहती है। इसलिए यह मॉडल <b>समय-निरपेक्ष (time-independent)</b> है: न युवा, न प्रौढ़, न वृद्ध अवस्था, और न कोई अंतिम रूप। सोचिए एक नदी जो लगातार अपरदन और निक्षेपण कर रही है, फिर भी उसका आकार स्थिर है — यही गति में संतुलन है।</p>`
        }
      },
      {
        title: { en: `Putting it together for the exam`, hi: `परीक्षा के लिए सब एक साथ` },
        body: {
          en: `<p>Chronology: <b>Davis 1899 → Penck 1924 → King 1948/1953 → Hack 1960</b>. End-products: Davis — peneplain with monadnocks; Penck — Endrumpf; King — pediplain with inselbergs; Hack — none. Slopes: decline / replacement / parallel retreat / adjusted form. Other cycles you may be asked: karst cycle — Cvijić; marine cycle — Johnson; arid cycle — Davis. A favourite Assertion–Reason: "Penck said landforms depend on the ratio of uplift to erosion" is true, but "Penck assumed rapid uplift followed by a still-stand" is false — that is Davis. In a long answer, draw Diagram 1 for Davis and Diagram 3 for Penck, then add a comparison table.</p>`,
          hi: `<p>कालक्रम: <b>डेविस 1899 → पेंक 1924 → किंग 1948/1953 → हैक 1960</b>। अंतिम रूप: डेविस — मोनाडनॉक सहित समप्राय मैदान; पेंक — एंडरुम्फ़; किंग — इन्सेलबर्ग सहित पेडीप्लेन; हैक — कोई नहीं। ढाल: ह्रास / प्रतिस्थापन / समानांतर निवर्तन / समायोजित रूप। अन्य चक्र जो पूछे जा सकते हैं: कार्स्ट चक्र — स्वीजिक (Cvijić); सागरीय चक्र — जॉनसन; शुष्क चक्र — डेविस। प्रिय अभिकथन–कारण: "पेंक के अनुसार भू-आकृतियाँ उत्थान और अपरदन के अनुपात पर निर्भर हैं" सही है, पर "पेंक ने तीव्र उत्थान के बाद स्थिरता मानी" गलत है — यह डेविस है। लंबे उत्तर में डेविस के लिए चित्र 1 और पेंक के लिए चित्र 3 बनाइए, फिर तुलना तालिका जोड़िए।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Davis’s geographical cycle (relief through time)`, hi: `डेविस का भौगोलिक चक्र (समय के साथ उच्चावच)` },
        svg: `<svg class="dg" viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="50" y1="240" x2="388" y2="240" marker-end="url(#arr)"/><line class="ln" x1="50" y1="240" x2="50" y2="22" marker-end="url(#arr)"/>
<text class="ts" x="56" y="22">Altitude</text><text class="ts" x="388" y="272" text-anchor="end">Time →</text>
<line class="dash" x1="50" y1="220" x2="385" y2="220"/>
<line class="dash" x1="145" y1="40" x2="145" y2="240"/><line class="dash" x1="260" y1="40" x2="260" y2="240"/>
<line class="hot" x1="60" y1="220" x2="60" y2="66" marker-end="url(#arr)"/>
<path class="ln" d="M60 60 L130 62 C180 66 220 120 260 170 C300 205 340 212 380 214"/>
<path class="cool" d="M60 60 C75 140 100 190 140 205 C200 215 300 216 380 217"/>
<line class="ln2" x1="135" y1="64" x2="135" y2="202" marker-start="url(#arrs)" marker-end="url(#arr)"/>
<text class="ts" x="141" y="140">Max. relief</text>
<text class="ts" x="160" y="56">Divides (summits)</text>
<text class="ts" x="200" y="205" text-anchor="middle">Valley floors</text>
<text class="ts" x="64" y="52">Rapid uplift</text>
<text class="ts" x="70" y="234">Base level</text>
<text class="ts" x="330" y="196" text-anchor="middle">Peneplain</text>
<text class="tb" x="100" y="256" text-anchor="middle">Youth</text><text class="tb" x="202" y="256" text-anchor="middle">Maturity</text><text class="tb" x="322" y="256" text-anchor="middle">Old age</text>
</svg>`,
        caption: {
          en: `After rapid uplift, valley floors (blue) are cut down quickly while divides (black) stay high, so relief increases in youth and is greatest in early maturity. Then both are lowered towards base level, ending in a peneplain.`,
          hi: `तीव्र उत्थान (Rapid uplift) के बाद घाटी तल (Valley floors, नीली रेखा) तेज़ी से नीचे कटते हैं जबकि जल-विभाजक (Divides, काली रेखा) ऊँचे रहते हैं, इसलिए युवावस्था (Youth) में उच्चावच बढ़ता है और प्रौढ़ावस्था (Maturity) के आरंभ में अधिकतम (Max. relief) होता है। फिर दोनों आधार तल (Base level) की ओर नीचे आते हैं और वृद्धावस्था (Old age) में समप्राय मैदान (Peneplain) बनता है।`
        }
      },
      {
        title: { en: `Davisian stages in cross-profile`, hi: `अनुप्रस्थ परिच्छेदिका में डेविस की अवस्थाएँ` },
        svg: `<svg class="dg" viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="70" y="28" text-anchor="middle">Youth</text><text class="tb" x="200" y="28" text-anchor="middle">Maturity</text><text class="tb" x="330" y="28" text-anchor="middle">Old age</text>
<polygon class="f8" points="12,60 45,60 58,120 71,60 95,60 105,110 115,60 128,60 128,150 12,150"/><polyline class="ln" points="12,60 45,60 58,120 71,60 95,60 105,110 115,60 128,60"/>
<polygon class="f8" points="142,120 165,58 188,122 211,60 234,122 258,80 258,150 142,150"/><polyline class="ln" points="142,120 165,58 188,122 211,60 234,122 258,80"/>
<path class="f8" d="M272 125 Q300 118 315 122 Q330 100 345 122 Q365 128 388 125 L388 150 L272 150 Z"/><path class="ln" d="M272 125 Q300 118 315 122 Q330 100 345 122 Q365 128 388 125"/>
<line class="dash" x1="12" y1="135" x2="388" y2="135"/>
<text class="ts" x="330" y="96" text-anchor="middle">Monadnock</text>
<text class="ts" x="70" y="170" text-anchor="middle">Flat interfluves,</text><text class="ts" x="70" y="184" text-anchor="middle">deep V-valleys</text>
<text class="ts" x="200" y="170" text-anchor="middle">Sharp divides,</text><text class="ts" x="200" y="184" text-anchor="middle">maximum relief</text>
<text class="ts" x="330" y="170" text-anchor="middle">Peneplain near</text><text class="ts" x="330" y="184" text-anchor="middle">base level (dashed)</text>
</svg>`,
        caption: {
          en: `Youth: narrow V-valleys cut into flat uplands. Maturity: the land is all slope, with sharp divides. Old age: a low, gently rolling peneplain with resistant monadnocks.`,
          hi: `युवावस्था: समतल उच्च भागों (Flat interfluves) में संकरी V-घाटियाँ। प्रौढ़ावस्था: पूरा भू-भाग ढाल ही ढाल, तीखे जल-विभाजक (Sharp divides), अधिकतम उच्चावच। वृद्धावस्था: आधार तल (डैश रेखा) के पास नीचा, हल्का लहरदार समप्राय मैदान (Peneplain) और कठोर अवशिष्ट पहाड़ी मोनाडनॉक (Monadnock)।`
        }
      },
      {
        title: { en: `Penck’s three slope forms`, hi: `पेंक के तीन ढाल रूप` },
        svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="70" y="30" text-anchor="middle">Convex</text><text class="tb" x="200" y="30" text-anchor="middle">Straight</text><text class="tb" x="330" y="30" text-anchor="middle">Concave</text>
<path class="f8" d="M15 60 Q95 60 120 150 L15 150 Z"/><path class="ln" d="M15 60 Q95 60 120 150"/>
<path class="f8" d="M145 60 L250 150 L145 150 Z"/><path class="ln" d="M145 60 L250 150"/>
<path class="f8" d="M275 60 Q295 150 388 150 L275 150 Z"/><path class="ln" d="M275 60 Q295 150 388 150"/>
<text class="ts" x="70" y="172" text-anchor="middle">Waxing development</text><text class="ts" x="70" y="186" text-anchor="middle">(Aufsteigende)</text><text class="ts" x="70" y="200" text-anchor="middle">uplift &gt; erosion</text>
<text class="ts" x="200" y="172" text-anchor="middle">Uniform development</text><text class="ts" x="200" y="186" text-anchor="middle">(Gleichförmige)</text><text class="ts" x="200" y="200" text-anchor="middle">uplift = erosion</text>
<text class="ts" x="330" y="172" text-anchor="middle">Waning development</text><text class="ts" x="330" y="186" text-anchor="middle">(Absteigende)</text><text class="ts" x="330" y="200" text-anchor="middle">erosion &gt; uplift</text>
<text class="ts" x="200" y="228" text-anchor="middle">Slopes evolve by slope replacement (Penck, 1924)</text>
</svg>`,
        caption: {
          en: `Penck linked slope shape to the ratio of uplift to erosion: convex when uplift is faster, straight when the two are equal, concave when erosion is faster.`,
          hi: `पेंक ने ढाल के आकार को उत्थान और अपरदन के अनुपात से जोड़ा: उत्थान तेज़ हो तो उत्तल (Convex, वर्धमान विकास), दोनों बराबर हों तो सीधा (Straight, समान विकास), अपरदन तेज़ हो तो अवतल (Concave, क्षीयमान विकास)। ढाल प्रतिस्थापन (slope replacement) से विकसित होते हैं।`
        }
      },
      {
        title: { en: `King’s hillslope, parallel retreat and pediment`, hi: `किंग का पहाड़ी ढाल, समानांतर निवर्तन और पेडिमेंट` },
        svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<path class="f8" d="M10 60 L150 60 Q160 60 165 66 L185 130 L200 150 Q230 172 280 180 L310 184 Q320 140 340 138 Q358 140 368 186 L392 188 L392 232 L10 232 Z"/>
<path class="ln" d="M10 60 L150 60 Q160 60 165 66 L185 130 L200 150 Q230 172 280 180 L310 184 Q320 140 340 138 Q358 140 368 186 L392 188"/>
<path class="dash" d="M165 60 L190 60 L205 66 L225 135 L235 165"/><path class="dash" d="M205 60 L230 60 L245 66 L265 140 L272 178"/>
<line class="ln" x1="255" y1="45" x2="175" y2="45" marker-end="url(#arr)"/>
<text class="ts" x="215" y="38" text-anchor="middle">Parallel retreat</text>
<text class="ts" x="150" y="52" text-anchor="end">Crest (waxing)</text>
<text class="ts" x="120" y="104" text-anchor="end">Free face (scarp)</text><line class="ln2" x1="123" y1="100" x2="174" y2="100"/>
<text class="ts" x="150" y="146" text-anchor="end">Debris slope</text><line class="ln2" x1="153" y1="142" x2="191" y2="140"/>
<text class="ts" x="250" y="210" text-anchor="middle">Pediment (waning slope)</text>
<text class="tb" x="340" y="128" text-anchor="middle">Inselberg</text>
</svg>`,
        caption: {
          en: `The scarp keeps its steepness and retreats parallel to itself (dashed = earlier positions), leaving a gently sloping rock pediment. Residual steep hills on the pediplain are inselbergs.`,
          hi: `कगार (Free face/scarp) अपनी खड़ी ढाल बनाए रखते हुए अपने समानांतर पीछे हटता है (डैश रेखाएँ = पहले की स्थितियाँ), और मंद ढाल वाला चट्टानी पेडिमेंट (Pediment) छोड़ता है। पेडीप्लेन पर बची खड़ी पहाड़ियाँ इन्सेलबर्ग (Inselberg) हैं। Crest = शिखर (वर्धमान ढाल), Debris slope = मलबा ढाल।`
        }
      }
    ],
    mistakes: [
      { en: `Rapid uplift followed by a still-stand is Davis’s assumption, not Penck’s. Penck’s uplift and erosion are simultaneous.`, hi: `तीव्र उत्थान के बाद स्थिरता डेविस की मान्यता है, पेंक की नहीं। पेंक में उत्थान और अपरदन साथ-साथ हैं।` },
      { en: `Penck’s waxing = convex, uniform = straight, waning = concave. Students often swap convex and concave.`, hi: `पेंक का वर्धमान = उत्तल, समान = सीधा, क्षीयमान = अवतल। विद्यार्थी अक्सर उत्तल और अवतल को उलट देते हैं।` },
      { en: `Peneplain (Davis) is not pediplain (King); monadnock (humid, Davis) is not inselberg (semi-arid, King).`, hi: `पेनीप्लेन (डेविस) पेडीप्लेन (किंग) नहीं है; मोनाडनॉक (आर्द्र, डेविस) इन्सेलबर्ग (अर्ध-शुष्क, किंग) नहीं है।` },
      { en: `Hack’s dynamic equilibrium is time-independent — it has no stages and no end-product.`, hi: `हैक का गतिक संतुलन समय-निरपेक्ष है — इसमें न अवस्थाएँ हैं, न अंतिम रूप।` }
    ],
    check: [
      { q: { en: `What three factors did Davis say shape a landscape?`, hi: `डेविस के अनुसार भू-दृश्य को कौन-से तीन कारक बनाते हैं?` }, a: { en: `Structure, process and stage.`, hi: `संरचना, प्रक्रम और अवस्था।` } },
      { q: { en: `In Davis’s graph, when is relief greatest?`, hi: `डेविस के ग्राफ़ में उच्चावच कब सबसे अधिक है?` }, a: { en: `In early maturity.`, hi: `प्रौढ़ावस्था के आरंभ में।` } },
      { q: { en: `What slope form results when uplift is faster than erosion (Penck)?`, hi: `पेंक के अनुसार उत्थान अपरदन से तेज़ हो तो कैसा ढाल बनता है?` }, a: { en: `Convex (waxing development).`, hi: `उत्तल (वर्धमान विकास)।` } },
      { q: { en: `Name King’s four hillslope elements.`, hi: `किंग के चार पहाड़ी-ढाल तत्व बताइए।` }, a: { en: `Crest (waxing), scarp (free face), debris slope, pediment (waning).`, hi: `शिखर (वर्धमान), कगार (मुक्त फलक), मलबा ढाल, पेडिमेंट (क्षीयमान)।` } },
      { q: { en: `Whose ideas did Hack build on?`, hi: `हैक ने किसके विचारों पर आधार रखा?` }, a: { en: `G.K. Gilbert’s.`, hi: `जी.के. गिल्बर्ट के।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g1-t6': {
    level: 1,
    minutes: 30,
    before: {
      en: `No earlier topic is needed. Keep in mind the difference between endogenetic forces (build relief) and exogenetic forces (wear it down) from Topic 4.`,
      hi: `किसी पिछले टॉपिक की ज़रूरत नहीं। टॉपिक 4 से अंतर्जात बल (उच्चावच बनाते) और बहिर्जात बल (उसे घिसते) का अंतर ध्यान में रखें।`
    },
    goals: [
      { en: `Distinguish weathering from erosion and classify weathering processes.`, hi: `अपक्षय और अपरदन में अंतर कर सकें और अपक्षय प्रक्रियाओं का वर्गीकरण कर सकें।` },
      { en: `Relate the type of weathering to climate.`, hi: `अपक्षय के प्रकार को जलवायु से जोड़ सकें।` },
      { en: `Arrange mass movements by speed and water content.`, hi: `बृहत् संचलन को गति और जल की मात्रा के आधार पर क्रम में रख सकें।` },
      { en: `Name the four slope elements and uses of applied geomorphology.`, hi: `ढाल के चार तत्व और अनुप्रयुक्त भू-आकृति विज्ञान के उपयोग बता सकें।` }
    ],
    steps: [
      {
        title: { en: `Rocks also get tired`, hi: `चट्टानें भी थकती हैं` },
        body: {
          en: `<p>Look at an old stone statue in a temple courtyard: the sharp nose and fingers have become rounded. Look at a fresh road cut in the hills: after a few monsoons the rock face is crumbling. This slow breaking and rotting of rock <b>in place</b> is <b>weathering</b>. Nothing is carried away yet. When the broken material is removed and transported by water, wind or ice, that is <b>erosion</b>. A useful line: <b>weathering prepares, erosion carries</b>. Weathering is the first step of almost every landform and of every soil. Without it, rivers would have little to carry and plants nothing to grow in.</p>`,
          hi: `<p>मंदिर के आँगन की किसी पुरानी पत्थर की मूर्ति को देखिए: तीखी नाक और उँगलियाँ गोल हो गई हैं। पहाड़ों में सड़क के ताज़ा कटाव को देखिए: कुछ मानसूनों के बाद चट्टान का चेहरा भुरभुराने लगता है। चट्टान का <b>अपने स्थान पर</b> यह धीमा टूटना और सड़ना <b>अपक्षय (weathering)</b> है। अभी कुछ बहाकर नहीं ले जाया गया। जब टूटा पदार्थ जल, पवन या हिम द्वारा हटाया और ले जाया जाता है, तो वह <b>अपरदन (erosion)</b> है। उपयोगी पंक्ति: <b>अपक्षय तैयार करता है, अपरदन ले जाता है</b>। अपक्षय लगभग हर भू-आकृति और हर मिट्टी का पहला कदम है। इसके बिना नदियों के पास ले जाने को कम होता और पौधों के उगने को कुछ नहीं।</p>`
        }
      },
      {
        title: { en: `Physical weathering: breaking without changing`, hi: `भौतिक अपक्षय: बिना बदले टूटना` },
        body: {
          en: `<p>In <b>physical (mechanical)</b> weathering the rock breaks into pieces but its minerals do not change. In hot deserts, rock heats strongly by day and cools at night; the outer shell expands and contracts more than the inside and peels off like an onion — <b>exfoliation</b>. In cold mountains, water in cracks freezes and expands by about 9%, prying the rock apart — <b>frost wedging</b>. Rocks of many coloured minerals heat unevenly and fall apart grain by grain — <b>granular disintegration</b>. Salt crystals growing in pores do the same — <b>salt weathering</b>. When overlying rock is eroded, the release of pressure makes deep rock crack in sheets — <b>unloading</b>.</p>`,
          hi: `<p><b>भौतिक (यांत्रिक)</b> अपक्षय में चट्टान टुकड़ों में टूटती है पर उसके खनिज नहीं बदलते। गरम मरुस्थलों में चट्टान दिन में बहुत गरम और रात में ठंडी होती है; बाहरी परत अंदर से अधिक फैलती-सिकुड़ती है और प्याज़ की तरह उतरती है — <b>अपशल्कन (exfoliation)</b>। ठंडे पर्वतों में दरारों का पानी जमकर लगभग 9% फैलता है और चट्टान को चीर देता है — <b>तुषार अपक्षय (frost wedging)</b>। कई रंग के खनिजों वाली चट्टानें असमान गरम होकर कण-कण बिखरती हैं — <b>कणिकामय विघटन</b>। छिद्रों में बढ़ते लवण क्रिस्टल भी ऐसा करते हैं — <b>लवण अपक्षय</b>। ऊपर की चट्टान अपरदित होने पर दबाव हटने से गहरी चट्टान चादरों में चटकती है — <b>भार-मुक्ति (unloading)</b>।</p>`
        }
      },
      {
        title: { en: `Chemical weathering: rock that rots`, hi: `रासायनिक अपक्षय: सड़ती चट्टान` },
        body: {
          en: `<p>In <b>chemical</b> weathering the minerals themselves change. Rainwater takes up carbon dioxide and becomes a weak acid; it dissolves limestone — <b>carbonation</b>, the main process behind karst caves. Some minerals simply dissolve — <b>solution</b>. Iron reacts with oxygen and rusts — <b>oxidation</b>, which gives laterite its red colour. Minerals absorb water and swell, as when anhydrite becomes gypsum — <b>hydration</b>. Water reacts with feldspar in granite and turns it into clay — <b>hydrolysis</b>. Chemical weathering is fastest where it is <b>hot and wet</b>, so tropical lands have deep weathered layers, laterite and bauxite. <b>Biological</b> weathering is done by roots, burrowing animals, lichens and people.</p>`,
          hi: `<p><b>रासायनिक</b> अपक्षय में खनिज स्वयं बदल जाते हैं। वर्षा का जल कार्बन डाइऑक्साइड लेकर हल्का अम्ल बनता है और चूना पत्थर को घोलता है — <b>कार्बोनेशन</b>, कार्स्ट गुफाओं की मुख्य प्रक्रिया। कुछ खनिज सीधे घुल जाते हैं — <b>विलयन (solution)</b>। लोहा ऑक्सीजन से मिलकर जंग खाता है — <b>ऑक्सीकरण</b>, जिससे लैटेराइट लाल होता है। खनिज पानी सोखकर फूलते हैं, जैसे एनहाइड्राइट से जिप्सम — <b>जलयोजन (hydration)</b>। पानी ग्रेनाइट के फ़ेल्डस्पार से क्रिया कर उसे मृत्तिका (clay) में बदलता है — <b>जल-अपघटन (hydrolysis)</b>। रासायनिक अपक्षय <b>गरम और आर्द्र</b> जगह सबसे तेज़ है, इसलिए उष्ण कटिबंध में गहरी अपक्षयित परतें, लैटेराइट और बॉक्साइट मिलते हैं। <b>जैविक</b> अपक्षय जड़ें, बिल बनाने वाले जीव, लाइकेन और मनुष्य करते हैं।</p>`
        }
      },
      {
        title: { en: `Climate decides the winner`, hi: `जलवायु तय करती है विजेता` },
        body: {
          en: `<p>Diagram 1 sorts all the processes. Which type dominates depends mostly on <b>temperature and moisture</b> — L.C. Peltier showed this in his weathering regions. <b>Hot and wet</b> (Kerala, Northeast, Amazon): chemical weathering dominates, regolith is deep. <b>Cold</b> (Ladakh, high Himalaya): frost action dominates. <b>Hot and dry</b> (Thar): exfoliation and salt weathering, with little chemical change. Rock type matters too: limestone yields to carbonation, granite to hydrolysis and exfoliation. Remember the match-list pairs: exfoliation — temperature change; carbonation — limestone; hydrolysis — feldspar to clay; frost wedging — freeze–thaw.</p>`,
          hi: `<p>चित्र 1 सभी प्रक्रियाओं को छाँटता है। कौन-सा प्रकार प्रधान होगा, यह मुख्यतः <b>तापमान और आर्द्रता</b> पर निर्भर है — एल.सी. पेल्टियर ने अपने अपक्षय प्रदेशों में यही दिखाया। <b>गरम और आर्द्र</b> (केरल, पूर्वोत्तर, अमेज़न): रासायनिक अपक्षय प्रधान, अपक्षयित परत (regolith) गहरी। <b>ठंडा</b> (लद्दाख, ऊँचा हिमालय): तुषार क्रिया प्रधान। <b>गरम और शुष्क</b> (थार): अपशल्कन और लवण अपक्षय, रासायनिक बदलाव कम। चट्टान का प्रकार भी मायने रखता है: चूना पत्थर कार्बोनेशन से, ग्रेनाइट जल-अपघटन और अपशल्कन से टूटता है। सुमेलन के जोड़े याद रखें: अपशल्कन — तापांतर; कार्बोनेशन — चूना पत्थर; जल-अपघटन — फ़ेल्डस्पार से मृत्तिका; तुषार अपक्षय — जमना-पिघलना।</p>`
        }
      },
      {
        title: { en: `Mass wasting: gravity at work`, hi: `बृहत् क्षरण: गुरुत्व का काम` },
        body: {
          en: `<p>Weathered debris on a slope is pulled down by <b>gravity</b> alone, without a river or glacier carrying it — this is <b>mass wasting</b> (mass movement). Diagram 2 arranges the types by speed and water. Slowest is <b>soil creep</b>: you notice it only from tilted poles, fences and tree trunks. In periglacial areas, thawed soil saturated with water flows over frozen ground — <b>solifluction</b>. Wetter and faster are <b>earthflow</b> and <b>mudflow</b>. In a <b>slump</b>, a block rotates backwards along a curved surface. <b>Landslides</b> and rock slides move fast along a plane, and <b>rockfall</b> — free fall from a cliff — is the fastest. In India, the Himalaya and the Western Ghats suffer landslides every monsoon.</p>`,
          hi: `<p>ढाल पर पड़ा अपक्षयित मलबा केवल <b>गुरुत्व</b> से नीचे खिंचता है, बिना किसी नदी या हिमनद के ले जाए — यह <b>बृहत् क्षरण (mass wasting)</b> या बृहत् संचलन है। चित्र 2 प्रकारों को गति और जल के आधार पर रखता है। सबसे धीमा <b>मृदा सर्पण (soil creep)</b> है: इसका पता केवल झुके खंभों, बाड़ों और पेड़ों के तनों से चलता है। परिहिमनदीय क्षेत्रों में पिघली, पानी से संतृप्त मिट्टी जमी हुई भूमि पर बहती है — <b>मृदा प्रवाह (solifluction)</b>। अधिक गीले और तेज़ हैं <b>भू-प्रवाह (earthflow)</b> और <b>पंक प्रवाह (mudflow)</b>। <b>अवसर्पण (slump)</b> में खंड वक्र सतह पर पीछे की ओर घूमता है। <b>भूस्खलन</b> और शैल-स्खलन तल के साथ तेज़ी से खिसकते हैं, और <b>शैल-पतन (rockfall)</b> — खड़ी चट्टान से मुक्त गिरना — सबसे तेज़ है। भारत में हिमालय और पश्चिमी घाट हर मानसून में भूस्खलन झेलते हैं।</p>`
        }
      },
      {
        title: { en: `The anatomy of a hillslope`, hi: `पहाड़ी ढाल की संरचना` },
        body: {
          en: `<p>Walk down a hill and the slope changes as you go. <b>Alan Wood (1942)</b> divided a full hillslope into four units (Diagram 3). At the top is the rounded <b>waxing slope</b> (convex), where soil creep dominates. Next is the <b>free face</b>, a steep bare rock cliff that sheds fragments. Below it is the <b>constant (debris) slope</b>, a straight slope at the angle of rest of the fallen debris. At the bottom is the <b>waning slope</b> (concave), gentle, where fine material is washed and deposited. How these units change over time is exactly what Davis (slope decline), Penck (slope replacement) and King (parallel retreat) argued about in Topic 5.</p>`,
          hi: `<p>पहाड़ी से नीचे उतरिए, ढाल बदलता जाता है। <b>एलन वुड (1942)</b> ने पूर्ण पहाड़ी ढाल को चार इकाइयों में बाँटा (चित्र 3)। सबसे ऊपर गोल <b>वर्धमान ढाल (waxing slope)</b> — उत्तल — जहाँ मृदा सर्पण प्रधान है। फिर <b>मुक्त फलक (free face)</b>, खड़ी नंगी चट्टानी दीवार जिससे टुकड़े गिरते हैं। उसके नीचे <b>स्थिर (मलबा) ढाल</b>, गिरे मलबे के विश्राम कोण पर सीधा ढाल। सबसे नीचे <b>क्षीयमान ढाल (waning slope)</b> — अवतल, मंद — जहाँ महीन पदार्थ बहकर जमता है। समय के साथ ये इकाइयाँ कैसे बदलती हैं, इसी पर डेविस (ढाल ह्रास), पेंक (ढाल प्रतिस्थापन) और किंग (समानांतर निवर्तन) ने टॉपिक 5 में बहस की।</p>`
        }
      },
      {
        title: { en: `Applied geomorphology and exam summary`, hi: `अनुप्रयुक्त भू-आकृति विज्ञान और परीक्षा सार` },
        body: {
          en: `<p><b>Applied geomorphology</b> uses knowledge of landforms to solve human problems. Examples: <b>landslide hazard zonation</b> for hill roads and towns; <b>flood-plain mapping and zoning</b>; choosing sites for <b>dams, bridges, roads and cities</b> (urban geomorphology); <b>coastal management</b>; soil-erosion control through <b>watershed management</b>; finding minerals and groundwater; and environmental impact assessment. The tools are remote sensing, GIS, digital elevation models and morphometric analysis. Exam summary: weathering is in place; physical in cold or dry lands, chemical in hot-wet lands; creep is slowest, rockfall fastest; slump is rotational; Wood gave four slope units.</p>`,
          hi: `<p><b>अनुप्रयुक्त भू-आकृति विज्ञान</b> भू-आकृतियों के ज्ञान से मानवीय समस्याएँ हल करता है। उदाहरण: पहाड़ी सड़कों और नगरों के लिए <b>भूस्खलन संकट क्षेत्र-निर्धारण (hazard zonation)</b>; <b>बाढ़ मैदान मानचित्रण और क्षेत्रीकरण</b>; <b>बाँध, पुल, सड़क और नगरों</b> के लिए स्थल चयन (नगरीय भू-आकृति विज्ञान); <b>तटीय प्रबंधन</b>; <b>जलसंभर प्रबंधन (watershed management)</b> द्वारा मृदा अपरदन नियंत्रण; खनिज और भूजल की खोज; और पर्यावरण प्रभाव आकलन। साधन हैं सुदूर संवेदन, GIS, डिजिटल उन्नयन मॉडल (DEM) और आकृतिमितीय विश्लेषण। परीक्षा सार: अपक्षय अपने स्थान पर होता है; ठंडे या शुष्क क्षेत्रों में भौतिक, गरम-आर्द्र में रासायनिक; सर्पण सबसे धीमा, शैल-पतन सबसे तेज़; अवसर्पण घूर्णी है; वुड ने चार ढाल इकाइयाँ दीं।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Types of weathering`, hi: `अपक्षय के प्रकार` },
        svg: `<svg class="dg" viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">
<rect class="f2" x="125" y="12" width="150" height="28" rx="6"/><rect class="ln" x="125" y="12" width="150" height="28" rx="6"/>
<text class="tb" x="200" y="31" text-anchor="middle">Weathering (in situ)</text>
<line class="ln" x1="200" y1="40" x2="200" y2="55"/><line class="ln" x1="70" y1="55" x2="330" y2="55"/>
<line class="ln" x1="70" y1="55" x2="70" y2="70"/><line class="ln" x1="200" y1="55" x2="200" y2="70"/><line class="ln" x1="330" y1="55" x2="330" y2="70"/>
<rect class="f3" x="12" y="70" width="116" height="26" rx="5"/><rect class="f1" x="142" y="70" width="116" height="26" rx="5"/><rect class="f5" x="272" y="70" width="116" height="26" rx="5"/>
<text class="tb" x="70" y="88" text-anchor="middle">Physical</text><text class="tb" x="200" y="88" text-anchor="middle">Chemical</text><text class="tb" x="330" y="88" text-anchor="middle">Biological</text>
<text class="ts" x="16" y="116">Exfoliation (deserts)</text><text class="ts" x="16" y="132">Frost wedging (cold)</text><text class="ts" x="16" y="148">Granular disintegration</text><text class="ts" x="16" y="164">Salt crystallisation</text><text class="ts" x="16" y="180">Unloading (sheeting)</text>
<text class="ts" x="146" y="116">Solution</text><text class="ts" x="150" y="132">Carbonation (karst)</text><text class="ts" x="146" y="148">Oxidation (rusting)</text><text class="ts" x="146" y="164">Hydration (swelling)</text><text class="ts" x="146" y="180">Hydrolysis (feldspar)</text>
<text class="ts" x="276" y="116">Roots widen cracks</text><text class="ts" x="276" y="132">Burrowing animals</text><text class="ts" x="276" y="148">Lichens (weak acids)</text><text class="ts" x="276" y="164">Human activity</text>
<text class="ts" x="200" y="208" text-anchor="middle">Hot and wet → chemical dominates</text>
<text class="ts" x="200" y="224" text-anchor="middle">Cold or dry → physical dominates</text>
</svg>`,
        caption: {
          en: `Three groups of weathering processes. Physical breaks rock without changing minerals; chemical changes the minerals; biological is done by living things. Climate decides which group dominates.`,
          hi: `अपक्षय प्रक्रियाओं के तीन समूह। भौतिक (Physical) — खनिज बदले बिना चट्टान तोड़ता है; रासायनिक (Chemical) — खनिज बदलता है; जैविक (Biological) — जीवों द्वारा। Exfoliation = अपशल्कन, Frost wedging = तुषार अपक्षय, Carbonation = कार्बोनेशन, Hydrolysis = जल-अपघटन। गरम-आर्द्र में रासायनिक, ठंडे या शुष्क में भौतिक अपक्षय प्रधान।`
        }
      },
      {
        title: { en: `Mass movements by speed and water content`, hi: `गति और जल के आधार पर बृहत् संचलन` },
        svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="50" y1="230" x2="388" y2="230" marker-end="url(#arr)"/><line class="ln" x1="50" y1="230" x2="50" y2="22" marker-end="url(#arr)"/>
<text class="ts" x="44" y="34" text-anchor="end">Fast</text><text class="ts" x="44" y="226" text-anchor="end">Slow</text>
<text class="ts" x="56" y="248">Dry</text><text class="ts" x="215" y="248" text-anchor="middle">Water content</text><text class="ts" x="386" y="248" text-anchor="end">Wet</text>
<rect class="F4" x="64" y="38" width="70" height="22" rx="10"/><text class="tw" x="99" y="53" text-anchor="middle">Rockfall</text>
<rect class="f4" x="96" y="80" width="84" height="22" rx="10"/><text class="t" x="138" y="95" text-anchor="middle">Rock slide</text>
<rect class="f4" x="218" y="50" width="118" height="22" rx="10"/><text class="t" x="277" y="65" text-anchor="middle">Debris avalanche</text>
<rect class="f1" x="300" y="92" width="72" height="22" rx="10"/><text class="t" x="336" y="107" text-anchor="middle">Mudflow</text>
<rect class="f3" x="140" y="132" width="56" height="22" rx="10"/><text class="t" x="168" y="147" text-anchor="middle">Slump</text>
<rect class="f1" x="236" y="140" width="80" height="22" rx="10"/><text class="t" x="276" y="155" text-anchor="middle">Earthflow</text>
<rect class="f2" x="78" y="194" width="84" height="22" rx="10"/><text class="t" x="120" y="209" text-anchor="middle">Soil creep</text>
<rect class="f2" x="262" y="190" width="98" height="22" rx="10"/><text class="t" x="311" y="205" text-anchor="middle">Solifluction</text>
<text class="ts" x="311" y="224" text-anchor="middle">(periglacial)</text>
<text class="ts" x="120" y="186" text-anchor="middle">slowest</text><text class="ts" x="99" y="32" text-anchor="middle">fastest</text>
</svg>`,
        caption: {
          en: `Speed rises upwards and water content to the right. Rockfall is fastest and driest; soil creep is slowest; solifluction is slow but wet (over frozen ground); mudflows are fast and wet.`,
          hi: `ऊपर की ओर गति और दाईं ओर जल की मात्रा बढ़ती है। शैल-पतन (Rockfall) सबसे तेज़ और शुष्क; मृदा सर्पण (Soil creep) सबसे धीमा; मृदा प्रवाह (Solifluction) धीमा पर गीला (जमी भूमि पर); पंक प्रवाह (Mudflow) तेज़ और गीला। Slump = अवसर्पण, Earthflow = भू-प्रवाह, Rock slide = शैल-स्खलन, Debris avalanche = मलबा हिमस्खलन।`
        }
      },
      {
        title: { en: `Wood’s four slope elements`, hi: `वुड के चार ढाल तत्व` },
        svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<path class="f8" d="M10 50 L90 50 Q125 50 140 75 L150 125 L250 175 Q300 198 390 200 L390 235 L10 235 Z"/>
<path class="ln" d="M10 50 L90 50 Q125 50 140 75 L150 125 L250 175 Q300 198 390 200"/>
<text class="ts" x="12" y="20">Alan Wood (1942)</text>
<text class="tb" x="115" y="38" text-anchor="middle">Waxing slope (convex)</text>
<text class="tb" x="160" y="98">Free face (cliff)</text>
<text class="tb" x="215" y="140">Constant (debris) slope</text>
<text class="tb" x="320" y="224" text-anchor="middle">Waning slope (concave)</text>
<line class="ln2" x1="320" y1="212" x2="320" y2="197"/>
</svg>`,
        caption: {
          en: `From top to bottom: a convex waxing slope, a steep rock free face, a straight constant slope of fallen debris, and a gentle concave waning slope.`,
          hi: `ऊपर से नीचे: उत्तल वर्धमान ढाल (Waxing slope), खड़ा चट्टानी मुक्त फलक (Free face), गिरे मलबे का सीधा स्थिर ढाल (Constant/debris slope), और मंद अवतल क्षीयमान ढाल (Waning slope)।`
        }
      }
    ],
    mistakes: [
      { en: `Weathering is in situ (no transport); erosion includes removal and transport.`, hi: `अपक्षय अपने स्थान पर होता है (परिवहन नहीं); अपरदन में हटाना और ले जाना शामिल है।` },
      { en: `Exfoliation is physical weathering (temperature change), not chemical.`, hi: `अपशल्कन भौतिक अपक्षय (तापांतर) है, रासायनिक नहीं।` },
      { en: `Hydrolysis = feldspar to clay; carbonation = limestone dissolving. Do not swap them in match lists.`, hi: `जल-अपघटन = फ़ेल्डस्पार से मृत्तिका; कार्बोनेशन = चूना पत्थर का घुलना। सुमेलन में इन्हें न बदलें।` },
      { en: `Soil creep is the slowest mass movement, not solifluction; solifluction is tied to periglacial (frozen-ground) areas.`, hi: `सबसे धीमा बृहत् संचलन मृदा सर्पण है, मृदा प्रवाह नहीं; मृदा प्रवाह परिहिमनदीय (जमी भूमि) क्षेत्रों से जुड़ा है।` }
    ],
    check: [
      { q: { en: `Which weathering process turns feldspar into clay?`, hi: `कौन-सी अपक्षय प्रक्रिया फ़ेल्डस्पार को मृत्तिका में बदलती है?` }, a: { en: `Hydrolysis.`, hi: `जल-अपघटन (Hydrolysis)।` } },
      { q: { en: `Why is frost wedging powerful?`, hi: `तुषार अपक्षय शक्तिशाली क्यों है?` }, a: { en: `Water expands by about 9% when it freezes in cracks.`, hi: `दरारों में जमने पर पानी लगभग 9% फैलता है।` } },
      { q: { en: `What evidence shows soil creep?`, hi: `मृदा सर्पण का प्रमाण क्या है?` }, a: { en: `Tilted poles, fences and curved tree trunks on slopes.`, hi: `ढालों पर झुके खंभे, बाड़ें और मुड़े पेड़ों के तने।` } },
      { q: { en: `What is a slump?`, hi: `अवसर्पण (slump) क्या है?` }, a: { en: `A block sliding with backward rotation along a curved (concave) surface.`, hi: `वक्र (अवतल) सतह पर पीछे की ओर घूमते हुए खिसकता खंड।` } },
      { q: { en: `Name Wood’s four slope elements.`, hi: `वुड के चार ढाल तत्व बताइए।` }, a: { en: `Waxing slope, free face, constant (debris) slope, waning slope.`, hi: `वर्धमान ढाल, मुक्त फलक, स्थिर (मलबा) ढाल, क्षीयमान ढाल।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g1-t7': {
    level: 2,
    minutes: 40,
    before: {
      en: `Recall weathering and carbonation (Topic 6) and the idea of base level (Topic 5). Rivers can only cut down to base level.`,
      hi: `अपक्षय और कार्बोनेशन (टॉपिक 6) तथा आधार तल का विचार (टॉपिक 5) याद करें। नदियाँ केवल आधार तल तक ही नीचे काट सकती हैं।`
    },
    goals: [
      { en: `Link each river landform to the upper, middle or lower course and to erosion or deposition.`, hi: `हर नदी आकृति को ऊपरी, मध्य या निचले मार्ग तथा अपरदन या निक्षेपण से जोड़ सकें।` },
      { en: `Explain how a meander becomes an ox-bow lake and name delta types.`, hi: `समझा सकें कि विसर्प गोखुर झील कैसे बनता है और डेल्टा के प्रकार बता सकें।` },
      { en: `Identify drainage patterns, antecedent and superimposed rivers, and stream orders.`, hi: `अपवाह प्रतिरूप, पूर्ववर्ती व अध्यारोपित नदियाँ और सरिता क्रम पहचान सकें।` },
      { en: `Describe surface and underground karst landforms.`, hi: `सतही और भूमिगत कार्स्ट आकृतियाँ बता सकें।` }
    ],
    steps: [
      {
        title: { en: `Follow one river from source to sea`, hi: `एक नदी को स्रोत से सागर तक देखिए` },
        body: {
          en: `<p>Imagine walking along the Ganga from Gangotri to the Sundarbans. Near the source it rushes down steep gorges; across the plains it winds lazily; near the sea it splits into many channels. <b>Running water</b> is the most important agent shaping the land. Its long profile is <b>concave</b>: steep near the source, gentle near the mouth (Diagram 1). A river does three jobs — <b>erosion, transport, deposition</b>. It erodes by hydraulic action (force of water), <b>abrasion</b> (scraping with its load), <b>attrition</b> (pebbles knocking each other smaller) and solution. In the upper course it cuts down; in the lower course it mostly builds up.</p>`,
          hi: `<p>गंगोत्री से सुंदरबन तक गंगा के साथ चलने की कल्पना कीजिए। स्रोत के पास वह खड़े महाखड्डों में दौड़ती है; मैदानों में आलस से मुड़ती है; सागर के पास कई धाराओं में बँट जाती है। <b>बहता जल</b> भूमि को आकार देने वाला सबसे महत्वपूर्ण कारक है। इसकी अनुदैर्ध्य परिच्छेदिका <b>अवतल</b> है: स्रोत के पास खड़ी, मुहाने के पास मंद (चित्र 1)। नदी तीन काम करती है — <b>अपरदन, परिवहन, निक्षेपण</b>। वह जलगति क्रिया (पानी का बल), <b>अपघर्षण (abrasion)</b> — अपने भार से रगड़ना, <b>सन्निघर्षण (attrition)</b> — कंकड़ों का आपस में टकराकर छोटा होना — और विलयन से अपरदन करती है। ऊपरी मार्ग में वह नीचे काटती है; निचले मार्ग में मुख्यतः जमाती है।</p>`
        }
      },
      {
        title: { en: `Upper course: cutting down`, hi: `ऊपरी मार्ग: नीचे की ओर काटना` },
        body: {
          en: `<p>Here the slope is steep and the river cuts mainly <b>downwards</b>, making a <b>V-shaped valley</b>. Where cutting is very fast in hard rock, the valley becomes a <b>gorge</b> — deep and narrow with steep sides, like the gorges of the Indus, Sutlej and Brahmaputra in the Himalaya. A <b>canyon</b> is a very deep gorge with step-like sides, typical of dry areas — the Grand Canyon of the Colorado. Where hard rock lies over soft rock, a <b>waterfall</b> forms (Jog Falls on the Sharavati); smaller steps make <b>rapids</b>. Swirling pebbles drill round <b>potholes</b> in the bed, and a deep <b>plunge pool</b> forms at the foot of a fall. The river winds between <b>interlocking spurs</b>.</p>`,
          hi: `<p>यहाँ ढाल खड़ा है और नदी मुख्यतः <b>नीचे की ओर</b> काटती है, जिससे <b>V-आकार की घाटी</b> बनती है। कठोर चट्टान में बहुत तेज़ कटाव से घाटी <b>महाखड्ड (gorge)</b> बनती है — गहरी, संकरी, खड़े किनारों वाली, जैसे हिमालय में सिंधु, सतलुज और ब्रह्मपुत्र के महाखड्ड। <b>कैनियन</b> सीढ़ीनुमा किनारों वाला बहुत गहरा महाखड्ड है, शुष्क क्षेत्रों में विशेष — कोलोराडो का ग्रैंड कैनियन। जहाँ कठोर चट्टान कोमल चट्टान के ऊपर हो, वहाँ <b>जलप्रपात</b> बनता है (शरावती पर जोग प्रपात); छोटी सीढ़ियाँ <b>क्षिप्रिकाएँ (rapids)</b> बनाती हैं। घूमते कंकड़ तल में गोल <b>जलगर्तिकाएँ (potholes)</b> बनाते हैं, और प्रपात के नीचे गहरा <b>अवनमन कुंड (plunge pool)</b> बनता है। नदी <b>पारस्परिक बद्ध स्कंधों (interlocking spurs)</b> के बीच घूमती है।</p>`
        }
      },
      {
        title: { en: `Middle and lower course: meanders and flood plains`, hi: `मध्य और निचला मार्ग: विसर्प और बाढ़ मैदान` },
        body: {
          en: `<p>Where a mountain stream suddenly reaches flat land, it drops its coarse load in a fan — an <b>alluvial fan</b> (the bhabar belt at the foot of the Himalaya). On the plains the river swings from side to side in loops called <b>meanders</b>. Look at Diagram 2. Water flows fastest on the outside of a bend and erodes a steep <b>cut bank</b>; on the inside it is slow and deposits a <b>point bar</b>. Loops grow until only a narrow <b>neck</b> is left. During a flood the river cuts straight across the neck, and the abandoned loop, sealed off by silt, becomes an <b>ox-bow lake</b>. Floods also spread silt to build <b>flood plains</b> and raised banks called <b>natural levees</b>. Overloaded rivers split into <b>braided</b> channels.</p>`,
          hi: `<p>जहाँ पहाड़ी धारा अचानक समतल भूमि पर पहुँचती है, वहाँ वह अपना मोटा भार पंखे के रूप में गिराती है — <b>जलोढ़ पंख (alluvial fan)</b> (हिमालय के पैर में भाबर पट्टी)। मैदानों में नदी फंदों के रूप में दाएँ-बाएँ झूलती है जिन्हें <b>विसर्प (meanders)</b> कहते हैं। चित्र 2 देखिए। मोड़ के बाहरी भाग पर पानी सबसे तेज़ बहता है और खड़ा <b>कटाव तट (cut bank)</b> बनाता है; भीतरी भाग पर धीमा होकर <b>बिंदु रोधिका (point bar)</b> जमाता है। फंदे बढ़ते जाते हैं जब तक केवल संकरी <b>ग्रीवा (neck)</b> न बचे। बाढ़ में नदी ग्रीवा को सीधा काट देती है, और छूटा हुआ फंदा गाद से बंद होकर <b>गोखुर झील (ox-bow lake)</b> बन जाता है। बाढ़ गाद फैलाकर <b>बाढ़ मैदान</b> और ऊँचे किनारे — <b>प्राकृतिक तटबंध (levees)</b> — बनाती है। भार से लदी नदियाँ <b>गुंफित (braided)</b> धाराओं में बँट जाती हैं।</p>`
        }
      },
      {
        title: { en: `At the mouth: deltas and estuaries`, hi: `मुहाने पर: डेल्टा और ज्वारनदमुख` },
        body: {
          en: `<p>When a river enters calm sea water, it slows down and drops its load in a <b>delta</b>. Shapes differ: <b>arcuate</b> or fan-shaped (Nile, Ganga), <b>bird’s-foot</b> with long fingers of levees (Mississippi), and <b>cuspate</b>, tooth-shaped, where waves shape the deposits (Tiber). The Ganga–Brahmaputra delta, with the Sundarbans, is the largest in the world. But where tides and currents are strong and the river carries little sediment, the mouth stays open as a funnel — an <b>estuary</b>. In India the west-flowing <b>Narmada and Tapi</b> form estuaries, not deltas; most east-flowing rivers (Mahanadi, Godavari, Krishna, Kaveri) build deltas on the Bay of Bengal.</p>`,
          hi: `<p>जब नदी शांत सागर में प्रवेश करती है, तो धीमी होकर अपना भार <b>डेल्टा</b> के रूप में जमा देती है। आकार अलग-अलग हैं: <b>चापाकार</b> या पंखाकार (नील, गंगा), तटबंधों की लंबी उँगलियों वाला <b>पंजाकार (bird’s-foot)</b> (मिसिसिपी), और लहरों से आकार लिया दाँत जैसा <b>नुकीला (cuspate)</b> (टाइबर)। सुंदरबन सहित गंगा–ब्रह्मपुत्र डेल्टा विश्व का सबसे बड़ा डेल्टा है। पर जहाँ ज्वार और धाराएँ प्रबल हों और नदी कम अवसाद लाए, वहाँ मुहाना कीप जैसा खुला रहता है — <b>ज्वारनदमुख (estuary)</b>। भारत में पश्चिम की ओर बहने वाली <b>नर्मदा और तापी</b> डेल्टा नहीं, ज्वारनदमुख बनाती हैं; अधिकांश पूर्व-वाहिनी नदियाँ (महानदी, गोदावरी, कृष्णा, कावेरी) बंगाल की खाड़ी में डेल्टा बनाती हैं।</p>`
        }
      },
      {
        title: { en: `Drainage patterns tell you the rocks`, hi: `अपवाह प्रतिरूप चट्टानें बताते हैं` },
        body: {
          en: `<p>Seen from above, a river and its tributaries form a pattern that reveals the rock below (Diagram 3). <b>Dendritic</b> (tree-like): uniform rock. <b>Trellis</b>: tributaries join at right angles in folded rocks of alternate hard and soft bands (Appalachians, Singhbhum). <b>Rectangular</b>: jointed rock. <b>Radial</b>: streams run outward from a dome or volcano (Amarkantak, Sri Lanka). <b>Centripetal</b>: streams flow inward into a basin (Loktak lake in Manipur). <b>Annular</b>: around an eroded dome. Two special cases: an <b>antecedent</b> river is older than the mountain and kept cutting while it rose (Indus, Sutlej, Brahmaputra); a <b>superimposed</b> river developed on a cover rock and was let down onto different structures below.</p>`,
          hi: `<p>ऊपर से देखने पर नदी और उसकी सहायक नदियाँ एक प्रतिरूप बनाती हैं जो नीचे की चट्टान बताता है (चित्र 3)। <b>द्रुमाकृतिक (dendritic)</b> — पेड़ जैसा: एकसमान चट्टान। <b>जालीनुमा (trellis)</b>: कठोर और कोमल पट्टियों वाली वलित चट्टानों में सहायक नदियाँ समकोण पर मिलती हैं (एपेलेशियन, सिंहभूम)। <b>आयताकार</b>: संधियुक्त चट्टान। <b>अरीय (radial)</b>: गुंबद या ज्वालामुखी से बाहर की ओर बहती धाराएँ (अमरकंटक, श्रीलंका)। <b>अभिकेंद्री (centripetal)</b>: द्रोणी में अंदर की ओर बहती धाराएँ (मणिपुर की लोकटक झील)। <b>वलयाकार (annular)</b>: अपरदित गुंबद के चारों ओर। दो विशेष रूप: <b>पूर्ववर्ती (antecedent)</b> नदी पर्वत से पुरानी है और पर्वत उठते समय भी काटती रही (सिंधु, सतलुज, ब्रह्मपुत्र); <b>अध्यारोपित (superimposed)</b> नदी ऊपरी आवरण चट्टान पर विकसित हुई और फिर नीचे की भिन्न संरचना पर उतर आई।</p>`
        }
      },
      {
        title: { en: `Counting streams: stream order`, hi: `धाराओं की गिनती: सरिता क्रम` },
        body: {
          en: `<p>To compare river basins, geographers number their streams. <b>R.E. Horton (1945)</b> gave laws relating the number and length of streams to their order. <b>A.N. Strahler (1952)</b> gave the method used today: a stream with no tributary is <b>first order</b>; two first-order streams join to make a <b>second-order</b> stream; two second-order streams make a third order, and so on. If a first-order stream joins a second-order one, the order does <b>not</b> rise. The number of streams falls as order rises. Such <b>morphometric analysis</b> of basins (stream order, drainage density, bifurcation ratio) is used in watershed planning and flood studies — a link to applied geomorphology.</p>`,
          hi: `<p>नदी द्रोणियों की तुलना के लिए भूगोलवेत्ता धाराओं को क्रमांक देते हैं। <b>आर.ई. हॉर्टन (1945)</b> ने धाराओं की संख्या और लंबाई को उनके क्रम से जोड़ने वाले नियम दिए। <b>ए.एन. स्ट्रालर (1952)</b> ने आज प्रयुक्त विधि दी: बिना सहायक वाली धारा <b>प्रथम क्रम</b> की है; दो प्रथम क्रम मिलकर <b>द्वितीय क्रम</b> बनाती हैं; दो द्वितीय क्रम मिलकर तृतीय क्रम, इत्यादि। यदि प्रथम क्रम की धारा द्वितीय क्रम में मिले तो क्रम <b>नहीं</b> बढ़ता। क्रम बढ़ने पर धाराओं की संख्या घटती है। द्रोणियों का ऐसा <b>आकृतिमितीय विश्लेषण (morphometric analysis)</b> — सरिता क्रम, अपवाह घनत्व, द्विशाखन अनुपात — जलसंभर नियोजन और बाढ़ अध्ययन में प्रयोग होता है; यह अनुप्रयुक्त भू-आकृति विज्ञान से जुड़ता है।</p>`
        }
      },
      {
        title: { en: `Karst: when rain dissolves the land`, hi: `कार्स्ट: जब वर्षा भूमि को घोल दे` },
        body: {
          en: `<p>On limestone, rainwater with dissolved CO₂ eats the rock by <b>carbonation</b>. The landforms are named after the <b>Karst</b> region of Slovenia–Croatia and were studied by <b>Jovan Cvijić</b>. Look at Diagram 4. On the surface: grooved rock called <b>lapies (karren)</b>; holes where streams vanish, <b>swallow holes</b>; funnel-shaped <b>sinkholes or dolines</b>; several dolines joined into an <b>uvala</b>; and the largest closed, flat-floored depression, the <b>polje</b> (doline &lt; uvala &lt; polje). Underground: <b>caves</b>, where dripping water deposits calcite — <b>stalactites</b> hang from the ceiling, <b>stalagmites</b> rise from the floor, and they join as <b>pillars</b>. Indian examples: Borra Caves (Andhra Pradesh) and the caves of Meghalaya. Trick: stala<b>c</b>tite — <b>c</b>eiling; stala<b>g</b>mite — <b>g</b>round.</p>`,
          hi: `<p>चूना पत्थर पर घुली CO₂ वाला वर्षा जल <b>कार्बोनेशन</b> से चट्टान को खा जाता है। ये आकृतियाँ स्लोवेनिया–क्रोएशिया के <b>कार्स्ट</b> प्रदेश के नाम पर हैं और <b>योवान स्वीजिक (Cvijić)</b> ने इनका अध्ययन किया। चित्र 4 देखिए। सतह पर: खाँचेदार चट्टान — <b>लैपीज़ (karren)</b>; जहाँ धाराएँ गायब होती हैं — <b>घोल रंध्र (swallow holes)</b>; कीप जैसे <b>घोल गर्त या डोलाइन</b>; कई डोलाइन मिलकर <b>उवाला</b>; और सबसे बड़ा बंद, समतल तल वाला गर्त — <b>पोल्जे</b> (डोलाइन &lt; उवाला &lt; पोल्जे)। भूमिगत: <b>गुफाएँ</b>, जहाँ टपकता जल कैल्साइट जमाता है — <b>स्टैलैक्टाइट</b> छत से लटकते, <b>स्टैलैग्माइट</b> फ़र्श से उठते, और मिलकर <b>स्तंभ (pillars)</b> बनते हैं। भारतीय उदाहरण: बोरा गुफाएँ (आंध्र प्रदेश) और मेघालय की गुफाएँ। युक्ति: stala<b>c</b>tite — <b>c</b>eiling (छत); stala<b>g</b>mite — <b>g</b>round (फ़र्श)।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Long profile of a river and its landforms`, hi: `नदी की अनुदैर्ध्य परिच्छेदिका और उसकी आकृतियाँ` },
        svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<path class="f8" d="M20 40 C60 140 140 185 350 205 L350 232 L20 232 Z"/>
<rect class="f7" x="350" y="205" width="42" height="27"/>
<path class="ln" d="M20 40 C60 140 140 185 350 205"/>
<line class="dash" x1="120" y1="30" x2="120" y2="232"/><line class="dash" x1="240" y1="30" x2="240" y2="232"/>
<text class="tb" x="70" y="22" text-anchor="middle">Upper course</text><text class="tb" x="180" y="22" text-anchor="middle">Middle course</text><text class="tb" x="300" y="22" text-anchor="middle">Lower course</text>
<text class="ts" x="24" y="168">V-shaped valley</text><text class="ts" x="24" y="182">Gorge, waterfall</text><text class="ts" x="24" y="196">Rapids, potholes</text>
<text class="ts" x="126" y="56">Alluvial fan</text><text class="ts" x="126" y="70">Meanders</text><text class="ts" x="126" y="84">Flood plain</text><text class="ts" x="126" y="98">Point bars</text>
<text class="ts" x="246" y="56">Ox-bow lakes</text><text class="ts" x="246" y="70">Levees, braiding</text><text class="ts" x="246" y="84">Delta or estuary</text>
<text class="ts" x="70" y="222" text-anchor="middle">Erosion dominant</text>
<text class="ts" x="300" y="130" text-anchor="middle">Deposition</text>
<text class="ts" x="371" y="224" text-anchor="middle">Sea</text>
</svg>`,
        caption: {
          en: `The long profile is concave: steep near the source, gentle near the sea (base level). Erosion dominates the upper course, deposition the lower course.`,
          hi: `अनुदैर्ध्य परिच्छेदिका अवतल है: स्रोत के पास खड़ी, सागर (आधार तल) के पास मंद। ऊपरी मार्ग (Upper course) में अपरदन, निचले मार्ग (Lower course) में निक्षेपण प्रधान। V-shaped valley = V-घाटी, Gorge = महाखड्ड, Meanders = विसर्प, Ox-bow lake = गोखुर झील, Levees = तटबंध।`
        }
      },
      {
        title: { en: `How an ox-bow lake forms`, hi: `गोखुर झील कैसे बनती है` },
        svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="72" y="20" text-anchor="middle">1. Meander loop</text><text class="tb" x="200" y="20" text-anchor="middle">2. Neck cut</text><text class="tb" x="328" y="20" text-anchor="middle">3. Ox-bow lake</text>
<path class="cool" d="M48 30 L48 115 A40 40 0 1 1 48 145 L48 238" marker-end="url(#arr)"/>
<text class="ts" x="85" y="134" text-anchor="middle">Point bar</text>
<text class="ts" x="44" y="134" text-anchor="end">Neck</text>
<text class="ts" x="84" y="200" text-anchor="middle">Cut bank</text><text class="ts" x="84" y="212" text-anchor="middle">(erosion)</text>
<line class="ln2" x1="96" y1="192" x2="118" y2="160"/>
<path class="cool" d="M176 30 L176 115 A40 40 0 1 1 176 145 L176 238" marker-end="url(#arr)"/>
<line class="hot" x1="176" y1="113" x2="176" y2="147"/>
<text class="ts" x="212" y="200" text-anchor="middle">Flood cuts</text><text class="ts" x="212" y="212" text-anchor="middle">through neck</text>
<line class="cool" x1="304" y1="30" x2="304" y2="238" marker-end="url(#arr)"/>
<path class="f7" d="M312 113 A40 40 0 1 1 312 147 L312 139 A30 30 0 1 0 312 121 Z"/>
<path class="ln2" d="M312 113 A40 40 0 1 1 312 147"/>
<text class="ts" x="348" y="128" text-anchor="middle">Ox-bow</text><text class="ts" x="348" y="140" text-anchor="middle">lake</text>
<text class="ts" x="340" y="200" text-anchor="middle">Silt seals</text><text class="ts" x="340" y="212" text-anchor="middle">the ends</text>
</svg>`,
        caption: {
          en: `1: Erosion on the outer bank (cut bank) and deposition on the inner bank (point bar) make the loop grow and the neck narrow. 2: A flood cuts through the neck. 3: The river flows straight; the cut-off loop becomes an ox-bow lake.`,
          hi: `1: बाहरी किनारे पर अपरदन (Cut bank) और भीतरी किनारे पर निक्षेपण (Point bar) से फंदा बढ़ता है और ग्रीवा (Neck) संकरी होती है। 2: बाढ़ ग्रीवा को काट देती है। 3: नदी सीधी बहती है; कटा हुआ फंदा गोखुर झील (Ox-bow lake) बन जाता है, जिसके सिरे गाद से बंद हो जाते हैं।`
        }
      },
      {
        title: { en: `Common drainage patterns`, hi: `सामान्य अपवाह प्रतिरूप` },
        svg: `<svg class="dg" viewBox="0 0 400 226" xmlns="http://www.w3.org/2000/svg">
<path class="ln" d="M53 175 L53 120 L38 90 L28 60"/><path class="ln2" d="M53 120 L70 92 L82 62"/><path class="ln2" d="M38 90 L20 75"/><path class="ln2" d="M38 90 L46 55"/><path class="ln2" d="M70 92 L62 60"/><path class="ln2" d="M70 92 L90 82"/><path class="ln2" d="M53 150 L30 132"/><path class="ln2" d="M53 145 L78 128"/><path class="ln2" d="M28 60 L18 42"/><path class="ln2" d="M28 60 L36 40"/>
<line class="ln" x1="151" y1="40" x2="151" y2="175"/>
<line class="ln2" x1="121" y1="60" x2="181" y2="60"/><line class="ln2" x1="121" y1="90" x2="181" y2="90"/><line class="ln2" x1="121" y1="120" x2="181" y2="120"/><line class="ln2" x1="121" y1="150" x2="181" y2="150"/>
<line class="dash" x1="121" y1="75" x2="181" y2="75"/><line class="dash" x1="121" y1="105" x2="181" y2="105"/><line class="dash" x1="121" y1="135" x2="181" y2="135"/>
<circle class="f8" cx="249" cy="105" r="13"/>
<line class="ln" x1="249" y1="90" x2="249" y2="45" marker-end="url(#arr)"/><line class="ln" x1="249" y1="120" x2="249" y2="168" marker-end="url(#arr)"/><line class="ln" x1="234" y1="105" x2="212" y2="105" marker-end="url(#arr)"/><line class="ln" x1="264" y1="105" x2="288" y2="105" marker-end="url(#arr)"/>
<line class="ln" x1="259" y1="95" x2="282" y2="66" marker-end="url(#arr)"/><line class="ln" x1="239" y1="95" x2="216" y2="66" marker-end="url(#arr)"/><line class="ln" x1="259" y1="115" x2="282" y2="146" marker-end="url(#arr)"/><line class="ln" x1="239" y1="115" x2="216" y2="146" marker-end="url(#arr)"/>
<circle class="f7" cx="347" cy="105" r="15"/>
<line class="ln" x1="347" y1="45" x2="347" y2="88" marker-end="url(#arr)"/><line class="ln" x1="347" y1="168" x2="347" y2="122" marker-end="url(#arr)"/><line class="ln" x1="308" y1="105" x2="330" y2="105" marker-end="url(#arr)"/><line class="ln" x1="386" y1="105" x2="364" y2="105" marker-end="url(#arr)"/>
<line class="ln" x1="314" y1="68" x2="335" y2="93" marker-end="url(#arr)"/><line class="ln" x1="380" y1="68" x2="359" y2="93" marker-end="url(#arr)"/><line class="ln" x1="314" y1="146" x2="335" y2="118" marker-end="url(#arr)"/><line class="ln" x1="380" y1="146" x2="359" y2="118" marker-end="url(#arr)"/>
<text class="tb" x="53" y="198" text-anchor="middle">Dendritic</text><text class="tb" x="151" y="198" text-anchor="middle">Trellis</text><text class="tb" x="249" y="198" text-anchor="middle">Radial</text><text class="tb" x="347" y="198" text-anchor="middle">Centripetal</text>
<text class="ts" x="53" y="214" text-anchor="middle">uniform rock</text><text class="ts" x="151" y="214" text-anchor="middle">folded rocks</text><text class="ts" x="249" y="214" text-anchor="middle">dome: Amarkantak</text><text class="ts" x="347" y="214" text-anchor="middle">basin: Loktak</text>
</svg>`,
        caption: {
          en: `Dendritic: branching like a tree on uniform rock. Trellis: tributaries join at right angles between parallel ridges (dashed). Radial: streams flow outward from a dome. Centripetal: streams flow inward to a lake or basin.`,
          hi: `द्रुमाकृतिक (Dendritic): एकसमान चट्टान पर पेड़ जैसी शाखाएँ। जालीनुमा (Trellis): समानांतर कटकों (डैश रेखाएँ) के बीच सहायक नदियाँ समकोण पर मिलती हैं। अरीय (Radial): गुंबद से बाहर की ओर बहती धाराएँ (अमरकंटक)। अभिकेंद्री (Centripetal): झील या द्रोणी की ओर अंदर बहती धाराएँ (लोकटक)।`
        }
      },
      {
        title: { en: `Karst landforms in cross-section`, hi: `अनुप्रस्थ काट में कार्स्ट आकृतियाँ` },
        svg: `<svg class="dg" viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
<path class="f6" d="M8 70 L20 70 L25 62 L30 70 L35 62 L40 70 L45 62 L50 70 L70 70 Q78 70 80 90 L84 90 Q86 70 94 70 L120 70 Q140 100 160 70 L180 70 Q195 95 210 82 Q225 95 240 70 L260 70 L268 100 L360 100 L368 70 L392 70 L392 270 L8 270 Z"/>
<path class="ln" d="M8 70 L20 70 L25 62 L30 70 L35 62 L40 70 L45 62 L50 70 L70 70 Q78 70 80 90 L84 90 Q86 70 94 70 L120 70 Q140 100 160 70 L180 70 Q195 95 210 82 Q225 95 240 70 L260 70 L268 100 L360 100 L368 70 L392 70"/>
<path class="f1" d="M120 170 Q200 120 300 170 Q200 200 120 170 Z"/><path class="ln" d="M120 170 Q200 120 300 170 Q200 200 120 170 Z"/>
<polygon class="F3" points="160,153 172,152 166,170"/><polygon class="F3" points="178,149 188,148 183,164"/><polygon class="F3" points="232,148 242,149 237,165"/>
<polygon class="F3" points="234,183 246,182 240,165"/><polygon class="F3" points="170,180 180,181 175,168"/>
<rect class="F3" x="201" y="145" width="8" height="40"/>
<path class="dash" d="M82 92 Q100 130 125 166"/>
<text class="ts" x="35" y="34" text-anchor="middle">Lapies</text><line class="ln2" x1="35" y1="38" x2="35" y2="58"/>
<text class="ts" x="140" y="34" text-anchor="middle">Doline</text><line class="ln2" x1="140" y1="38" x2="140" y2="80"/>
<text class="ts" x="314" y="34" text-anchor="middle">Polje (flat floor)</text><line class="ln2" x1="314" y1="38" x2="314" y2="96"/>
<text class="ts" x="90" y="54" text-anchor="middle">Swallow hole</text>
<text class="ts" x="210" y="56" text-anchor="middle">Uvala</text><line class="ln2" x1="210" y1="60" x2="210" y2="80"/>
<text class="ts" x="14" y="128">Underground</text><text class="ts" x="14" y="140">stream</text>
<text class="ts" x="330" y="150">Cave</text><line class="ln2" x1="328" y1="148" x2="295" y2="164"/>
<text class="ts" x="150" y="222" text-anchor="middle">Stalactite</text><line class="ln2" x1="155" y1="212" x2="166" y2="168"/>
<text class="ts" x="210" y="222" text-anchor="middle">Pillar</text><line class="ln2" x1="207" y1="212" x2="205" y2="187"/>
<text class="ts" x="270" y="222" text-anchor="middle">Stalagmite</text><line class="ln2" x1="262" y1="212" x2="242" y2="180"/>
<text class="ts" x="330" y="256" text-anchor="middle">Limestone</text>
</svg>`,
        caption: {
          en: `Surface: lapies (grooved rock), swallow hole, doline, uvala (merged dolines) and polje (large flat-floored depression). Underground: a cave with stalactites from the roof, stalagmites from the floor and a pillar where they join.`,
          hi: `सतह: लैपीज़ (Lapies, खाँचेदार चट्टान), घोल रंध्र (Swallow hole), डोलाइन (Doline), उवाला (Uvala, मिले हुए डोलाइन) और पोल्जे (Polje, बड़ा समतल तल वाला गर्त)। भूमिगत: गुफा (Cave) जिसमें छत से स्टैलैक्टाइट, फ़र्श से स्टैलैग्माइट और दोनों के मिलने से स्तंभ (Pillar)। Limestone = चूना पत्थर।`
        }
      }
    ],
    mistakes: [
      { en: `Gorge = deep, narrow, steep-sided; canyon = very deep with step-like sides, usually in dry regions.`, hi: `महाखड्ड = गहरा, संकरा, खड़े किनारे; कैनियन = बहुत गहरा, सीढ़ीनुमा किनारे, प्रायः शुष्क क्षेत्रों में।` },
      { en: `Antecedent rivers are older than the uplift (Indus, Sutlej, Brahmaputra); superimposed rivers came down from an overlying cover rock.`, hi: `पूर्ववर्ती नदियाँ उत्थान से पुरानी हैं (सिंधु, सतलुज, ब्रह्मपुत्र); अध्यारोपित नदियाँ ऊपरी आवरण चट्टान से नीचे उतरीं।` },
      { en: `Narmada and Tapi make estuaries, not deltas.`, hi: `नर्मदा और तापी डेल्टा नहीं, ज्वारनदमुख बनाती हैं।` },
      { en: `Stalactites hang from the ceiling; stalagmites grow from the ground. Polje is the largest karst depression, not doline.`, hi: `स्टैलैक्टाइट छत से लटकते हैं; स्टैलैग्माइट फ़र्श से उगते हैं। सबसे बड़ा कार्स्ट गर्त पोल्जे है, डोलाइन नहीं।` }
    ],
    check: [
      { q: { en: `Which delta type does the Mississippi form?`, hi: `मिसिसिपी किस प्रकार का डेल्टा बनाती है?` }, a: { en: `Bird’s-foot delta.`, hi: `पंजाकार (bird’s-foot) डेल्टा।` } },
      { q: { en: `What is deposited on the inner bank of a meander?`, hi: `विसर्प के भीतरी किनारे पर क्या जमा होता है?` }, a: { en: `A point bar.`, hi: `बिंदु रोधिका (point bar)।` } },
      { q: { en: `Give an example of radial drainage in India.`, hi: `भारत में अरीय अपवाह का उदाहरण दीजिए।` }, a: { en: `Amarkantak.`, hi: `अमरकंटक।` } },
      { q: { en: `Two first-order streams join. What is the order of the new stream (Strahler)?`, hi: `दो प्रथम क्रम की धाराएँ मिलती हैं। नई धारा का क्रम (स्ट्रालर) क्या होगा?` }, a: { en: `Second order.`, hi: `द्वितीय क्रम।` } },
      { q: { en: `Arrange by size: uvala, polje, doline.`, hi: `आकार के क्रम में रखें: उवाला, पोल्जे, डोलाइन।` }, a: { en: `Doline < uvala < polje.`, hi: `डोलाइन < उवाला < पोल्जे।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g1-t8': {
    level: 2,
    minutes: 45,
    before: {
      en: `Read river landforms (Topic 7) first: the same logic of erosion upstream and deposition downstream applies to ice, wind and waves.`,
      hi: `पहले नदी आकृतियाँ (टॉपिक 7) पढ़ें: ऊपर अपरदन और नीचे निक्षेपण का वही तर्क हिम, पवन और लहरों पर भी लागू होता है।`
    },
    goals: [
      { en: `Name and sketch glacial erosional and depositional landforms.`, hi: `हिमनदीय अपरदनात्मक और निक्षेपणात्मक आकृतियों के नाम और रेखाचित्र दे सकें।` },
      { en: `Distinguish dune types by shape and wind direction.`, hi: `आकार और पवन दिशा के आधार पर बालुका स्तूपों के प्रकार पहचान सकें।` },
      { en: `Explain the cave–arch–stack–stump sequence and depositional coastal forms.`, hi: `गुफा–मेहराब–स्तंभ–ठूँठ क्रम और निक्षेपणात्मक तटीय आकृतियाँ समझा सकें।` },
      { en: `Match each landform to its agent in exam match-lists.`, hi: `परीक्षा के सुमेलन में हर आकृति को उसके कारक से मिला सकें।` }
    ],
    steps: [
      {
        title: { en: `Three more sculptors`, hi: `तीन और शिल्पकार` },
        body: {
          en: `<p>Rivers are not the only sculptors. Think of <b>ice</b> as a slow, heavy bulldozer that scrapes and carries everything; <b>wind</b> as a sand-blaster at work in deserts; and <b>waves</b> as a hammer pounding the coast day and night. Each agent both <b>erodes</b> and <b>deposits</b>, and each leaves its own signature. In exams these landforms come mostly as <b>match-the-agent</b> questions — barchan (wind), drumlin (ice), stack (waves), stalagmite (groundwater). If you learn each landform with a picture in your mind, these questions become easy marks. We will take ice first, then wind, then the sea.</p>`,
          hi: `<p>नदियाँ अकेली शिल्पकार नहीं हैं। <b>हिम</b> को एक धीमा, भारी बुलडोज़र सोचिए जो सब कुछ खुरचता और ढोता है; <b>पवन</b> को मरुस्थल में काम करता रेत-फुहारा (sand-blaster); और <b>लहरों</b> को दिन-रात तट पर चोट करता हथौड़ा। हर कारक <b>अपरदन</b> भी करता है और <b>निक्षेपण</b> भी, और हर एक अपनी अलग छाप छोड़ता है। परीक्षा में ये आकृतियाँ अधिकतर <b>कारक-सुमेलन</b> प्रश्नों में आती हैं — बारखान (पवन), ड्रमलिन (हिम), स्तंभ (लहरें), स्टैलैग्माइट (भूजल)। हर आकृति को मन में चित्र के साथ सीखें तो ये आसान अंक हैं। पहले हिम, फिर पवन, फिर सागर।</p>`
        }
      },
      {
        title: { en: `Glacial erosion`, hi: `हिमनदीय अपरदन` },
        body: {
          en: `<p>A glacier erodes by <b>plucking</b> (ice freezes onto rock and pulls blocks out) and <b>abrasion</b> (rock fragments in the ice scour the bed). At the head of a valley it carves an armchair-shaped hollow, the <b>cirque</b>; a small lake in it is a <b>tarn</b>. Two cirques back to back leave a knife-edge ridge, the <b>arête</b>; three or more cirques around one peak leave a pyramid, the <b>horn</b> (Matterhorn). The glacier turns a V-shaped river valley into a <b>U-shaped valley</b> (Diagram 1). Tributary glaciers cut less deeply, leaving <b>hanging valleys</b> with waterfalls. A <b>roche moutonnée</b> is a rock knob, smooth on the side facing the ice and rough, plucked on the down-ice side. Drowned U-valleys on coasts are <b>fjords</b> (Norway).</p>`,
          hi: `<p>हिमनद <b>उत्पाटन (plucking)</b> — बर्फ़ चट्टान से चिपककर टुकड़े उखाड़ती है — और <b>अपघर्षण (abrasion)</b> — बर्फ़ में फँसे टुकड़े तल को घिसते हैं — से अपरदन करता है। घाटी के शीर्ष पर वह आरामकुर्सी जैसा गड्ढा बनाता है — <b>सर्क (cirque)</b>; उसमें छोटी झील <b>टार्न</b> है। दो सर्क पीठ से पीठ मिलाकर चाकू-धार कटक छोड़ते हैं — <b>अरेत (arête)</b>; एक शिखर के चारों ओर तीन या अधिक सर्क पिरामिड छोड़ते हैं — <b>हॉर्न</b> (मैटरहॉर्न)। हिमनद नदी की V-घाटी को <b>U-आकार की घाटी</b> बना देता है (चित्र 1)। सहायक हिमनद कम गहरा काटते हैं, जिससे जलप्रपात वाली <b>लटकती घाटियाँ (hanging valleys)</b> बनती हैं। <b>रोश मूटोने</b> एक चट्टानी टीला है जो हिम की ओर वाले भाग पर चिकना और विपरीत भाग पर खुरदरा (उखड़ा) होता है। तटों पर डूबी U-घाटियाँ <b>फ़ियोर्ड</b> हैं (नॉर्वे)।</p>`
        }
      },
      {
        title: { en: `Glacial deposition: sorted or not?`, hi: `हिमनदीय निक्षेपण: छँटा या नहीं?` },
        body: {
          en: `<p>Ice drops everything together — boulders, gravel, clay — so its deposit, <b>till</b>, is <b>unsorted</b>. Ridges of till are <b>moraines</b>: lateral (sides), medial (where two glaciers join), terminal (at the snout) and ground moraine (a sheet under the ice). <b>Drumlins</b> are egg- or spoon-shaped till hills; their <b>blunt end faces the oncoming ice</b>, and groups make "basket of eggs" topography. Meltwater, however, <b>sorts</b> what it carries. Streams flowing in tunnels beneath the ice leave long winding ridges of sand and gravel — <b>eskers</b>. In front of the glacier, meltwater spreads sorted gravel in an <b>outwash plain</b>; buried ice blocks melt to leave <b>kettle holes</b>. Look at Diagram 2. Rule: <b>ice = unsorted; meltwater = sorted</b>.</p>`,
          hi: `<p>हिम सब कुछ एक साथ गिराता है — गोलाश्म, बजरी, मृत्तिका — इसलिए उसका निक्षेप, <b>टिल (till)</b>, <b>अछँटा</b> होता है। टिल के कटक <b>हिमोढ़ (moraines)</b> हैं: पार्श्विक (किनारों पर), मध्यवर्ती (दो हिमनद मिलने पर), अंतिम (हिमनद के मुख पर) और तलीय (बर्फ़ के नीचे चादर)। <b>ड्रमलिन</b> अंडे या चम्मच के आकार की टिल पहाड़ियाँ हैं; उनका <b>कुंद सिरा आते हिम की ओर</b> होता है, और समूह "अंडों की टोकरी" स्थलाकृति बनाते हैं। पर पिघला पानी अपने भार को <b>छाँटता</b> है। बर्फ़ के नीचे सुरंगों में बहती धाराएँ रेत और बजरी के लंबे टेढ़े-मेढ़े कटक छोड़ती हैं — <b>एस्कर</b>। हिमनद के आगे पिघला पानी छँटी बजरी का <b>हिमानी धौत मैदान (outwash plain)</b> फैलाता है; दबे बर्फ़-खंड पिघलकर <b>केतली गर्त (kettle holes)</b> छोड़ते हैं। चित्र 2 देखिए। नियम: <b>हिम = अछँटा; पिघला जल = छँटा</b>।</p>`
        }
      },
      {
        title: { en: `Wind erosion in deserts`, hi: `मरुस्थल में पवन अपरदन` },
        body: {
          en: `<p>Wind is weak compared with water, but in deserts there is little vegetation or moisture to hold loose grains. Wind works by <b>deflation</b> — blowing away loose sand and dust, scooping out deflation hollows (if they reach groundwater, an oasis may form) — and by <b>abrasion</b> — sand-blasting rocks. Sand is carried mostly close to the ground, so a rock is cut most at its base, leaving a <b>mushroom (pedestal) rock</b>. Long ridges cut in soft rock parallel to the wind are <b>yardangs</b>; tabular ridges where hard rock caps soft rock are <b>zeugens</b>. Isolated steep residual hills are <b>inselbergs</b>, and wind-faceted pebbles are <b>ventifacts</b>. The Thar desert of Rajasthan shows many of these forms.</p>`,
          hi: `<p>पवन जल की तुलना में कमज़ोर है, पर मरुस्थल में ढीले कणों को रोकने के लिए वनस्पति या नमी कम होती है। पवन <b>अपवाहन (deflation)</b> — ढीली रेत और धूल उड़ाकर अपवाहन गर्त बनाना (भूजल तक पहुँचे तो मरूद्यान बन सकता है) — और <b>अपघर्षण</b> — चट्टानों पर रेत की बौछार — से काम करती है। रेत मुख्यतः ज़मीन के पास उड़ती है, इसलिए चट्टान नीचे से सबसे अधिक कटती है और <b>छत्रक शिला (mushroom rock)</b> बनती है। कोमल चट्टान में पवन के समानांतर कटे लंबे कटक <b>यारडांग</b> हैं; जहाँ कठोर चट्टान कोमल चट्टान को ढके, वहाँ मेज़ जैसे कटक <b>ज़्यूजेन</b> हैं। अलग-थलग खड़ी अवशिष्ट पहाड़ियाँ <b>इन्सेलबर्ग</b> हैं, और पवन से कटे फलकों वाले कंकड़ <b>वेंटिफ़ैक्ट</b>। राजस्थान का थार मरुस्थल इनमें से कई रूप दिखाता है।</p>`
        }
      },
      {
        title: { en: `Sand dunes and loess`, hi: `बालुका स्तूप और लोएस` },
        body: {
          en: `<p>Where wind drops sand, dunes form. Look at Diagram 3. A <b>barchan</b> is a crescent whose <b>horns point downwind</b>; it forms where sand is limited and wind blows from one direction, with a steep slip face on the inner side. A <b>parabolic</b> dune is the reverse: its <b>horns point upwind</b> because plants hold the arms while the middle is blown forward. <b>Seif</b> or longitudinal dunes are long ridges <b>parallel</b> to the wind; <b>transverse</b> dunes lie at right angles to it where sand is plentiful; <b>star</b> dunes form where winds come from many directions. Fine wind-blown silt settles far from deserts as <b>loess</b>; the thickest deposits are in North China (Huang He basin).</p>`,
          hi: `<p>जहाँ पवन रेत गिराती है, वहाँ स्तूप बनते हैं। चित्र 3 देखिए। <b>बारखान</b> अर्धचंद्राकार है जिसके <b>सींग पवन की दिशा में (downwind)</b> होते हैं; यह वहाँ बनता है जहाँ रेत सीमित हो और पवन एक दिशा से चले, भीतरी ओर खड़ा फिसलन फलक होता है। <b>परवलयिक (parabolic)</b> स्तूप उलटा है: उसके <b>सींग पवन के विरुद्ध (upwind)</b> होते हैं क्योंकि पौधे भुजाओं को पकड़े रहते हैं जबकि बीच का भाग आगे उड़ जाता है। <b>सीफ़</b> या अनुदैर्ध्य स्तूप पवन के <b>समानांतर</b> लंबे कटक हैं; <b>अनुप्रस्थ</b> स्तूप भरपूर रेत में पवन के समकोण पर होते हैं; <b>तारा</b> स्तूप वहाँ बनते हैं जहाँ पवन कई दिशाओं से चले। महीन उड़ी गाद मरुस्थल से दूर <b>लोएस</b> के रूप में जमती है; सबसे मोटे निक्षेप उत्तरी चीन (ह्वांग हो द्रोणी) में हैं।</p>`
        }
      },
      {
        title: { en: `Waves attack the coast`, hi: `लहरें तट पर प्रहार करती हैं` },
        body: {
          en: `<p>Waves hit the base of a rocky coast with water, air pressure and thrown pebbles. They cut a <b>notch</b> at the foot; the rock above eventually collapses and the coast retreats as a steep <b>cliff</b>, leaving a flat rocky <b>wave-cut platform</b> at its base. On a headland, waves attack lines of weakness from both sides. Follow Diagram 4: a crack is enlarged into a <b>sea cave</b>; caves from two sides meet to form an <b>arch</b>; the arch roof falls, leaving a pillar of rock standing in the sea — a <b>stack</b>; the stack is worn down to a low <b>stump</b>, covered at high tide. Air compressed in a cave may burst up through the roof as a <b>blowhole</b>. Sequence to remember: <b>cave → arch → stack → stump</b>.</p>`,
          hi: `<p>लहरें चट्टानी तट के आधार पर पानी, वायु-दाब और फेंके कंकड़ों से प्रहार करती हैं। वे नीचे एक <b>खाँच (notch)</b> काटती हैं; ऊपर की चट्टान अंततः गिरती है और तट खड़ी <b>भृगु (cliff)</b> के रूप में पीछे हटता है, आधार पर समतल चट्टानी <b>तरंग-घर्षित मंच (wave-cut platform)</b> छोड़ते हुए। अंतरीप पर लहरें दोनों ओर से कमज़ोर रेखाओं पर प्रहार करती हैं। चित्र 4 देखिए: दरार बढ़कर <b>समुद्री गुफा</b> बनती है; दोनों ओर की गुफाएँ मिलकर <b>मेहराब (arch)</b> बनाती हैं; मेहराब की छत गिरने पर समुद्र में खड़ा चट्टानी स्तंभ बचता है — <b>स्टैक</b>; स्टैक घिसकर नीचा <b>ठूँठ (stump)</b> बनता है, जो ज्वार में डूब जाता है। गुफा में दबी हवा छत फोड़कर <b>वात छिद्र (blowhole)</b> बना सकती है। याद रखने का क्रम: <b>गुफा → मेहराब → स्टैक → ठूँठ</b>।</p>`
        }
      },
      {
        title: { en: `Coastal deposition and types of coast`, hi: `तटीय निक्षेपण और तट के प्रकार` },
        body: {
          en: `<p>Where waves lose energy they build <b>beaches</b>. Longshore currents carry sand along the coast and extend it as a <b>spit</b>, a ridge attached to land at one end (Diagram 5). A ridge built across the mouth of a bay is a <b>bar</b>; water trapped behind it is a <b>lagoon</b> — Chilika, Pulicat and Vembanad. A bar joining an island to the mainland is a <b>tombolo</b>. D.W. Johnson classified shorelines (1919). <b>Emergent</b> coasts (land rose or sea fell) are flat with bars and lagoons, like much of India’s east coast; <b>submergent</b> coasts (land sank or sea rose) have rias, fjords and estuaries, like the Konkan. Summary: ice leaves unsorted till, meltwater sorted gravel; barchan horns downwind; cave–arch–stack–stump.</p>`,
          hi: `<p>जहाँ लहरें ऊर्जा खोती हैं, वहाँ <b>पुलिन (beach)</b> बनते हैं। तट के समानांतर धाराएँ रेत को तट के साथ ले जाकर <b>स्पिट</b> बनाती हैं — एक सिरे पर स्थल से जुड़ा कटक (चित्र 5)। खाड़ी के मुहाने के पार बना कटक <b>रोधिका (bar)</b> है; उसके पीछे घिरा जल <b>लैगून</b> है — चिल्का, पुलिकट और वेम्बनाड। द्वीप को मुख्य भूमि से जोड़ने वाली रोधिका <b>टोम्बोलो</b> है। डी.डब्ल्यू. जॉनसन ने तटरेखाओं का वर्गीकरण किया (1919)। <b>निर्गत (emergent)</b> तट (भूमि उठी या सागर गिरा) समतल, रोधिकाओं और लैगूनों वाले होते हैं, जैसे भारत का अधिकांश पूर्वी तट; <b>निमग्न (submergent)</b> तट (भूमि धँसी या सागर उठा) पर रिया, फ़ियोर्ड और ज्वारनदमुख होते हैं, जैसे कोंकण। सार: हिम अछँटा टिल, पिघला जल छँटी बजरी छोड़ता है; बारखान के सींग पवन की दिशा में; गुफा–मेहराब–स्टैक–ठूँठ।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Glacial erosional landforms`, hi: `हिमनदीय अपरदनात्मक आकृतियाँ` },
        svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<path class="f6" d="M10 150 L60 90 L100 40 L118 90 Q125 168 150 172 Q175 172 188 158 L230 205 L230 240 L10 240 Z"/>
<path class="ln" d="M10 150 L60 90 L100 40 L118 90 Q125 168 150 172 Q175 172 188 158 L230 205"/>
<path class="f7" d="M128 160 Q150 178 184 161 Z"/>
<text class="tb" x="100" y="30" text-anchor="middle">Horn</text>
<text class="ts" x="20" y="70">Arête</text><line class="ln2" x1="40" y1="74" x2="64" y2="86"/>
<text class="tb" x="165" y="120" text-anchor="middle">Cirque</text>
<text class="ts" x="155" y="196" text-anchor="middle">Tarn</text>
<text class="ts" x="198" y="150">Rock lip</text>
<line class="dash" x1="236" y1="40" x2="236" y2="240"/>
<path class="f6" d="M240 70 L246 70 Q256 200 315 200 Q374 200 384 70 L392 70 L392 240 L240 240 Z"/>
<path class="ln" d="M240 70 L246 70 Q256 200 315 200 Q374 200 384 70 L392 70"/>
<path class="dash" d="M272 90 L315 196 L358 90"/>
<text class="tb" x="315" y="56" text-anchor="middle">U-shaped valley</text>
<text class="ts" x="315" y="82" text-anchor="middle">(glacial trough)</text>
<text class="ts" x="315" y="222" text-anchor="middle">dashed: pre-glacial V</text>
</svg>`,
        caption: {
          en: `Left: a horn (peak), an arête (knife-edge ridge) and a cirque with a tarn behind a rock lip. Right: a glacier widens and deepens a V-shaped river valley into a U-shaped trough.`,
          hi: `बाएँ: हॉर्न (Horn, पिरामिड शिखर), अरेत (Arête, चाकू-धार कटक) और चट्टानी किनारे (Rock lip) के पीछे टार्न (Tarn, झील) वाला सर्क (Cirque)। दाएँ: हिमनद नदी की V-घाटी (डैश रेखा) को चौड़ा और गहरा करके U-आकार की घाटी (U-shaped valley) बनाता है।`
        }
      },
      {
        title: { en: `Glacial and meltwater deposits`, hi: `हिमनदीय और हिमद्रव निक्षेप` },
        svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<path class="f8" d="M8 130 L145 130 Q175 92 205 130 L290 132 Q305 148 320 132 L392 134 L392 175 L8 175 Z"/>
<path class="f1" d="M8 60 Q90 60 142 128 L8 130 Z"/><path class="ln" d="M8 60 Q90 60 142 128"/>
<path class="ln" d="M8 130 L145 130 Q175 92 205 130 L290 132 Q305 148 320 132 L392 134"/>
<path class="f7" d="M293 134 Q305 145 317 134 Z"/>
<text class="t" x="20" y="104">Glacier (ice)</text>
<text class="tb" x="175" y="84" text-anchor="middle">Terminal moraine</text>
<text class="ts" x="255" y="122" text-anchor="middle">Outwash plain</text>
<text class="ts" x="305" y="166" text-anchor="middle">Kettle lake</text>
<text class="ts" x="14" y="152">Ground moraine (till)</text>
<line class="ln2" x1="8" y1="186" x2="392" y2="186"/>
<line class="ln" x1="20" y1="202" x2="70" y2="202" marker-end="url(#arr)"/><text class="ts" x="76" y="206">ice flow</text>
<path class="f8" d="M20 245 Q28 212 60 212 Q110 216 160 245 Z"/><path class="ln" d="M20 245 Q28 212 60 212 Q110 216 160 245"/>
<text class="tb" x="80" y="236" text-anchor="middle">Drumlin</text>
<line class="ln2" x1="8" y1="245" x2="175" y2="245"/>
<path class="ln" d="M215 236 C245 206 265 256 295 226 S345 206 385 231"/>
<path class="ln" d="M215 246 C245 216 265 266 295 236 S345 216 385 241"/>
<text class="tb" x="300" y="206" text-anchor="middle">Esker (plan view)</text>
<text class="ts" x="300" y="258" text-anchor="middle">winding ridge of sorted gravel</text>
</svg>`,
        caption: {
          en: `Top: unsorted till forms ground and terminal moraines; meltwater spreads sorted outwash, with kettle lakes where buried ice melted. Bottom: a drumlin with its blunt end facing the ice, and an esker left by a stream beneath the ice.`,
          hi: `ऊपर: अछँटा टिल तलीय हिमोढ़ (Ground moraine) और अंतिम हिमोढ़ (Terminal moraine) बनाता है; पिघला जल छँटा हिमानी धौत मैदान (Outwash plain) फैलाता है, जहाँ दबी बर्फ़ पिघली वहाँ केतली झील (Kettle lake)। नीचे: ड्रमलिन (Drumlin) — कुंद सिरा हिम की ओर; और बर्फ़ के नीचे बहती धारा द्वारा छोड़ा एस्कर (Esker) — छँटी बजरी का टेढ़ा कटक। Ice flow = हिम प्रवाह दिशा।`
        }
      },
      {
        title: { en: `Types of sand dunes (plan view)`, hi: `बालुका स्तूपों के प्रकार (ऊपर से)` },
        svg: `<svg class="dg" viewBox="0 0 400 226" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="140" y1="26" x2="280" y2="26" marker-end="url(#arr)"/><text class="tb" x="130" y="30" text-anchor="end">Wind</text>
<path class="f3" d="M95 55 C30 60 30 150 95 155 C60 135 60 75 95 55 Z"/><path class="ln" d="M95 55 C30 60 30 150 95 155 C60 135 60 75 95 55 Z"/>
<path class="f3" d="M155 55 C220 60 220 150 155 155 C190 135 190 75 155 55 Z"/><path class="ln" d="M155 55 C220 60 220 150 155 155 C190 135 190 75 155 55 Z"/>
<circle class="F2" cx="158" cy="58" r="5"/><circle class="F2" cx="158" cy="152" r="5"/>
<path class="f3" d="M280 70 Q335 60 388 72 Q335 80 280 70 Z"/><path class="ln" d="M280 70 Q335 60 388 72 Q335 80 280 70 Z"/>
<path class="f3" d="M280 104 Q335 94 388 106 Q335 114 280 104 Z"/><path class="ln" d="M280 104 Q335 94 388 106 Q335 114 280 104 Z"/>
<path class="f3" d="M280 138 Q335 128 388 140 Q335 148 280 138 Z"/><path class="ln" d="M280 138 Q335 128 388 140 Q335 148 280 138 Z"/>
<text class="ts" x="102" y="108">slip face</text><line class="ln2" x1="100" y1="105" x2="72" y2="105"/>
<text class="tb" x="65" y="182" text-anchor="middle">Barchan</text><text class="tb" x="185" y="182" text-anchor="middle">Parabolic</text><text class="tb" x="334" y="182" text-anchor="middle">Seif (longitudinal)</text>
<text class="ts" x="65" y="198" text-anchor="middle">horns point downwind</text><text class="ts" x="185" y="198" text-anchor="middle">horns point upwind</text><text class="ts" x="334" y="198" text-anchor="middle">parallel to the wind</text>
<text class="ts" x="185" y="214" text-anchor="middle">(held by plants)</text>
</svg>`,
        caption: {
          en: `Wind blows from left to right. Barchan horns point downwind; parabolic dune horns point upwind because plants (green dots) anchor them; seif dunes are long ridges parallel to the wind.`,
          hi: `पवन बाएँ से दाएँ बह रही है। बारखान (Barchan) के सींग पवन की दिशा में; परवलयिक (Parabolic) स्तूप के सींग पवन के विरुद्ध, क्योंकि पौधे (हरे बिंदु) उन्हें पकड़े रहते हैं; सीफ़ (Seif) स्तूप पवन के समानांतर लंबे कटक हैं। Slip face = फिसलन फलक।`
        }
      },
      {
        title: { en: `Coastal erosion: cliff to stump`, hi: `तटीय अपरदन: भृगु से ठूँठ तक` },
        svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="112" y="170" width="280" height="20"/>
<polygon class="f8" points="8,60 110,60 115,150 105,160 108,175 116,190 8,190"/><polyline class="ln" points="8,60 110,60 115,150 105,160 108,175 116,190"/>
<path class="f8" d="M165 95 L245 95 L245 190 L228 190 L228 140 Q205 115 182 140 L182 190 L165 190 Z"/><path class="ln" d="M165 95 L245 95 L245 190 L228 190 L228 140 Q205 115 182 140 L182 190 L165 190 Z"/>
<polygon class="f8" points="270,110 296,110 300,190 266,190"/><polygon class="ln" points="270,110 296,110 300,190 266,190"/>
<polygon class="f8" points="335,165 360,165 362,190 333,190"/><polygon class="ln" points="335,165 360,165 362,190 333,190"/>
<rect class="f6" x="8" y="190" width="384" height="40"/><line class="ln" x1="8" y1="190" x2="392" y2="190"/>
<text class="tb" x="60" y="52" text-anchor="middle">Cliff</text>
<text class="ts" x="58" y="160" text-anchor="middle">Notch / cave</text>
<text class="tb" x="205" y="86" text-anchor="middle">Arch</text>
<text class="tb" x="283" y="100" text-anchor="middle">Stack</text>
<text class="tb" x="348" y="155" text-anchor="middle">Stump</text>
<text class="ts" x="140" y="184" text-anchor="middle">Sea</text>
<text class="ts" x="250" y="214" text-anchor="middle">Wave-cut platform</text>
<text class="ts" x="260" y="30" text-anchor="middle">cave → arch → stack → stump</text>
</svg>`,
        caption: {
          en: `Waves cut a notch and cave at the cliff foot. Caves meet through a headland to form an arch; its roof collapses leaving a stack, which is worn to a stump. The flat rock surface left behind is the wave-cut platform.`,
          hi: `लहरें भृगु (Cliff) के नीचे खाँच और गुफा (Notch/cave) काटती हैं। अंतरीप के आर-पार गुफाएँ मिलकर मेहराब (Arch) बनाती हैं; उसकी छत गिरने पर स्टैक (Stack) बचता है, जो घिसकर ठूँठ (Stump) बनता है। पीछे बची समतल चट्टानी सतह तरंग-घर्षित मंच (Wave-cut platform) है।`
        }
      },
      {
        title: { en: `Coastal deposition: spit, bar and tombolo`, hi: `तटीय निक्षेपण: स्पिट, रोधिका और टोम्बोलो` },
        svg: `<svg class="dg" viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="70" y="22" text-anchor="middle">Spit</text><text class="tb" x="200" y="22" text-anchor="middle">Bar and lagoon</text><text class="tb" x="330" y="22" text-anchor="middle">Tombolo</text>
<rect class="f7" x="10" y="32" width="120" height="148"/><rect class="f7" x="140" y="32" width="120" height="148"/><rect class="f7" x="270" y="32" width="120" height="148"/>
<path class="f2" d="M10 180 L10 120 L50 120 Q55 165 80 165 L130 165 L130 180 Z"/>
<path class="f3" d="M48 120 L105 112 Q118 110 115 120 L110 118 L50 126 Z"/><path class="ln" d="M48 120 L105 112 Q118 110 115 120 L110 118 L50 126"/>
<path class="f2" d="M140 180 L140 112 L158 112 Q200 175 242 112 L260 112 L260 180 Z"/>
<path class="f1" d="M158 118 Q200 168 242 118 Z"/>
<rect class="f3" x="156" y="110" width="88" height="8"/><rect class="ln" x="156" y="110" width="88" height="8"/>
<path class="f2" d="M270 180 L270 160 L390 160 L390 180 Z"/>
<circle class="f2" cx="330" cy="70" r="18"/><circle class="ln" cx="330" cy="70" r="18"/>
<polygon class="f3" points="325,87 335,87 340,160 320,160"/><polygon class="ln" points="325,87 335,87 340,160 320,160"/>
<text class="ts" x="20" y="48">Sea</text><text class="ts" x="150" y="48">Sea</text><text class="ts" x="280" y="48">Sea</text>
<text class="ts" x="200" y="140" text-anchor="middle">Lagoon</text>
<text class="ts" x="330" y="74" text-anchor="middle">Island</text>
<text class="ts" x="70" y="200" text-anchor="middle">one end on land</text><text class="ts" x="200" y="200" text-anchor="middle">bar closes a bay</text><text class="ts" x="330" y="200" text-anchor="middle">island tied to land</text>
<text class="ts" x="200" y="216" text-anchor="middle">Chilika, Pulicat</text>
</svg>`,
        caption: {
          en: `Sand ridges (yellow) built by waves and currents. A spit is attached to land at one end; a bar closes a bay and traps a lagoon; a tombolo ties an island to the mainland.`,
          hi: `लहरों और धाराओं से बने रेत के कटक (पीले)। स्पिट (Spit) एक सिरे पर स्थल से जुड़ा है; रोधिका (Bar) खाड़ी को बंद कर लैगून (Lagoon) घेरती है — जैसे चिल्का, पुलिकट; टोम्बोलो (Tombolo) द्वीप (Island) को मुख्य भूमि से जोड़ता है। हरा = स्थल, नीला = सागर (Sea)।`
        }
      }
    ],
    mistakes: [
      { en: `Esker = sorted sand and gravel from a stream under the ice; drumlin and moraine = unsorted till.`, hi: `एस्कर = बर्फ़ के नीचे की धारा से छँटी रेत-बजरी; ड्रमलिन और हिमोढ़ = अछँटा टिल।` },
      { en: `Barchan horns point downwind; parabolic dune horns point upwind.`, hi: `बारखान के सींग पवन की दिशा में; परवलयिक स्तूप के सींग पवन के विरुद्ध।` },
      { en: `Roche moutonnée: smooth side faces the ice (upstream), rough plucked side downstream. Drumlin: blunt end faces the ice.`, hi: `रोश मूटोने: चिकना भाग हिम की ओर (ऊपर की ओर), खुरदरा उखड़ा भाग नीचे की ओर। ड्रमलिन: कुंद सिरा हिम की ओर।` },
      { en: `Seif dunes are parallel to the wind; transverse dunes are perpendicular to it.`, hi: `सीफ़ स्तूप पवन के समानांतर; अनुप्रस्थ स्तूप पवन के लंबवत होते हैं।` }
    ],
    check: [
      { q: { en: `What forms where three or more cirques meet?`, hi: `तीन या अधिक सर्क मिलने पर क्या बनता है?` }, a: { en: `A horn (pyramidal peak), e.g. Matterhorn.`, hi: `हॉर्न (पिरामिड शिखर), जैसे मैटरहॉर्न।` } },
      { q: { en: `A long winding ridge of sorted gravel left by meltwater under a glacier is called?`, hi: `हिमनद के नीचे पिघले जल द्वारा छोड़ा छँटी बजरी का लंबा टेढ़ा कटक क्या कहलाता है?` }, a: { en: `An esker.`, hi: `एस्कर।` } },
      { q: { en: `Why are mushroom rocks narrow at the base?`, hi: `छत्रक शिलाएँ आधार पर पतली क्यों होती हैं?` }, a: { en: `Wind-blown sand moves close to the ground, so abrasion is strongest there.`, hi: `उड़ती रेत ज़मीन के पास चलती है, इसलिए वहीं अपघर्षण सबसे अधिक होता है।` } },
      { q: { en: `Give the sequence of coastal erosion forms on a headland.`, hi: `अंतरीप पर तटीय अपरदन आकृतियों का क्रम बताइए।` }, a: { en: `Cave → arch → stack → stump.`, hi: `गुफा → मेहराब → स्टैक → ठूँठ।` } },
      { q: { en: `What is a tombolo?`, hi: `टोम्बोलो क्या है?` }, a: { en: `A sand bar joining an island to the mainland.`, hi: `द्वीप को मुख्य भूमि से जोड़ने वाली रेत की रोधिका।` } }
    ]
  }
});

Object.assign(window.NETDATA.qlevel, {
  'g1-q1': 1, 'g1-q2': 3, 'g1-q3': 3, 'g1-q4': 2, 'g1-q5': 2,
  'g1-q6': 1, 'g1-q7': 2, 'g1-q8': 3, 'g1-q9': 2, 'g1-q10': 3,
  'g1-q11': 3, 'g1-q12': 1, 'g1-q13': 3, 'g1-q14': 2, 'g1-q15': 2,
  'g1-q16': 1, 'g1-q17': 3, 'g1-q18': 3, 'g1-q19': 2, 'g1-q20': 2,
  'g1-q21': 1, 'g1-q22': 3, 'g1-q23': 3, 'g1-q24': 1, 'g1-q25': 3
});
