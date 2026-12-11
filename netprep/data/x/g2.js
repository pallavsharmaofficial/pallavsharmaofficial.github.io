window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.extra = window.NETDATA.extra || {};
window.NETDATA.qlevel = window.NETDATA.qlevel || {};

// Teacher layer for Unit II — Climatology (g2)

Object.assign(window.NETDATA.extra, {
  'g2-t1': {
    level: 1,
    minutes: 25,
    before: {
      en: `This is the starting topic of Climatology. Just recall that air has weight and that temperature normally falls as you climb a mountain.`,
      hi: `यह जलवायु विज्ञान का आरंभिक टॉपिक है। बस याद रखें कि वायु का भार होता है और पर्वत पर चढ़ने पर सामान्यतः तापमान घटता है।`
    },
    goals: [
      { en: `State the main gases of dry air and the role of water vapour and dust.`, hi: `शुष्क वायु की मुख्य गैसें और जलवाष्प तथा धूलकणों की भूमिका बता सकें।` },
      { en: `Name the layers of the atmosphere in order with their heights and temperature trend.`, hi: `वायुमंडल की परतें ऊँचाई और तापमान प्रवृत्ति सहित क्रम से बता सकें।` },
      { en: `Explain why the troposphere is thicker at the equator and why the stratosphere warms with height.`, hi: `समझा सकें कि क्षोभमंडल भूमध्य रेखा पर मोटा क्यों है और समतापमंडल ऊँचाई के साथ गरम क्यों होता है।` },
      { en: `Draw the atmosphere layers with the temperature curve.`, hi: `तापमान वक्र सहित वायुमंडल की परतों का चित्र बना सकें।` }
    ],
    steps: [
      {
        title: { en: `A thin blanket`, hi: `एक पतला कंबल` },
        body: {
          en: `<p>If the Earth were an apple, the atmosphere would be thinner than its peel. About half of all the air lies within the lowest 5.5 km or so — lower than many Himalayan peaks. Yet this thin blanket does huge work: it gives us oxygen to breathe, blocks harmful ultraviolet rays, burns up most meteors, keeps nights from freezing, and carries the water that falls as rain. Every weather event you have ever seen happened inside it. To understand climate, we first ask two simple questions: <b>what is air made of</b>, and <b>how is it arranged in layers</b>?</p>`,
          hi: `<p>यदि पृथ्वी एक सेब होती, तो वायुमंडल उसके छिलके से भी पतला होता। सारी वायु का लगभग आधा भाग सबसे निचले लगभग 5.5 किमी में है — कई हिमालयी शिखरों से भी नीचे। फिर भी यह पतला कंबल बड़ा काम करता है: साँस के लिए ऑक्सीजन देता है, हानिकारक पराबैंगनी किरणें रोकता है, अधिकांश उल्काओं को जला देता है, रातों को जमने से बचाता है, और वह जल ढोता है जो वर्षा बनकर गिरता है। आपने जो भी मौसमी घटना देखी, वह इसी के अंदर हुई। जलवायु समझने के लिए पहले दो सरल प्रश्न: <b>वायु किससे बनी है</b>, और <b>यह परतों में कैसे व्यवस्थित है</b>?</p>`
        }
      },
      {
        title: { en: `What is air made of?`, hi: `वायु किससे बनी है?` },
        body: {
          en: `<p>Look at Diagram 2. By volume, dry air is about <b>78% nitrogen</b>, <b>21% oxygen</b>, <b>0.93% argon</b> and only about <b>0.04% carbon dioxide</b> — roughly 420 parts per million today, up from about 280 ppm before the Industrial Revolution. The rest is traces of neon, helium, ozone, hydrogen and others. Nitrogen is mostly inactive and dilutes oxygen; argon is an inert gas. Carbon dioxide is tiny in amount but very important: it lets sunlight in but absorbs outgoing heat, making it a key <b>greenhouse gas</b>. A good exam habit: remember the order <b>N₂ &gt; O₂ &gt; Ar &gt; CO₂</b>, because questions often test whether you know argon comes before CO₂.</p>`,
          hi: `<p>चित्र 2 देखिए। आयतन के अनुसार शुष्क वायु में लगभग <b>78% नाइट्रोजन</b>, <b>21% ऑक्सीजन</b>, <b>0.93% आर्गन</b> और केवल लगभग <b>0.04% कार्बन डाइऑक्साइड</b> है — आज लगभग 420 भाग प्रति दस लाख (ppm), जो औद्योगिक क्रांति से पहले लगभग 280 ppm थी। शेष नियॉन, हीलियम, ओज़ोन, हाइड्रोजन आदि की सूक्ष्म मात्राएँ हैं। नाइट्रोजन अधिकतर निष्क्रिय है और ऑक्सीजन को तनु करती है; आर्गन अक्रिय गैस है। कार्बन डाइऑक्साइड मात्रा में बहुत कम पर बहुत महत्वपूर्ण है: यह सूर्य-प्रकाश को अंदर आने देती है पर बाहर जाती ऊष्मा सोखती है, इसलिए प्रमुख <b>ग्रीनहाउस गैस</b> है। परीक्षा की अच्छी आदत: क्रम <b>N₂ &gt; O₂ &gt; Ar &gt; CO₂</b> याद रखें, क्योंकि प्रश्न अक्सर जाँचते हैं कि आर्गन CO₂ से पहले आती है।</p>`
        }
      },
      {
        title: { en: `The variable parts: water vapour and dust`, hi: `परिवर्ती घटक: जलवाष्प और धूलकण` },
        body: {
          en: `<p>Two components change a lot from place to place. <b>Water vapour</b> ranges from almost nothing in cold deserts to about 4% in the warm, humid tropics, and it decreases with height and towards the poles. It absorbs heat, releases <b>latent heat</b> when it condenses, and is the source of all clouds and rain. <b>Dust and aerosols</b> — sea salt, smoke, pollen, fine soil — act as <b>nuclei</b> on which water vapour condenses; without them clouds would form with great difficulty. Dust also scatters sunlight, which is why sunrise and sunset look red and orange. Both are concentrated in the lower troposphere, which is one reason weather happens only there.</p>`,
          hi: `<p>दो घटक जगह-जगह बहुत बदलते हैं। <b>जलवाष्प</b> ठंडे मरुस्थलों में लगभग शून्य से लेकर गरम, आर्द्र उष्ण कटिबंध में लगभग 4% तक होती है, और ऊँचाई तथा ध्रुवों की ओर घटती है। यह ऊष्मा सोखती है, संघनन पर <b>गुप्त ऊष्मा (latent heat)</b> छोड़ती है, और सभी बादलों तथा वर्षा का स्रोत है। <b>धूलकण और एरोसॉल</b> — समुद्री लवण, धुआँ, पराग, महीन मिट्टी — ऐसे <b>नाभिक</b> का काम करते हैं जिन पर जलवाष्प संघनित होती है; इनके बिना बादल बड़ी कठिनाई से बनते। धूल सूर्य-प्रकाश को प्रकीर्णित भी करती है, इसीलिए सूर्योदय और सूर्यास्त लाल-नारंगी दिखते हैं। दोनों निचले क्षोभमंडल में केंद्रित हैं — यही एक कारण है कि मौसम केवल वहीं होता है।</p>`
        }
      },
      {
        title: { en: `The troposphere: where weather lives`, hi: `क्षोभमंडल: जहाँ मौसम रहता है` },
        body: {
          en: `<p>Scientists divide the atmosphere into layers by how <b>temperature changes with height</b> (Diagram 1). The lowest is the <b>troposphere</b>. It is about 8 km thick over the poles and about 18 km over the equator, because strong heating and convection at the equator lift air higher. Temperature here <b>falls with height</b> at about <b>6.5°C per km</b> — the normal lapse rate — because the air is heated from the ground below. Almost all water vapour, dust, clouds, storms and rain are here. Its top is the <b>tropopause</b>, where the fall of temperature stops. Climbing from Delhi to Leh, you feel this lapse rate yourself.</p>`,
          hi: `<p>वैज्ञानिक वायुमंडल को इस आधार पर परतों में बाँटते हैं कि <b>ऊँचाई के साथ तापमान कैसे बदलता है</b> (चित्र 1)। सबसे निचली परत <b>क्षोभमंडल (troposphere)</b> है। यह ध्रुवों पर लगभग 8 किमी और भूमध्य रेखा पर लगभग 18 किमी मोटा है, क्योंकि भूमध्य रेखा पर तीव्र तापन और संवहन वायु को अधिक ऊपर उठाते हैं। यहाँ तापमान ऊँचाई के साथ लगभग <b>6.5°C प्रति किमी</b> <b>घटता</b> है — सामान्य ह्रास दर (lapse rate) — क्योंकि वायु नीचे धरातल से गरम होती है। लगभग सारी जलवाष्प, धूल, बादल, तूफ़ान और वर्षा यहीं हैं। इसकी ऊपरी सीमा <b>क्षोभसीमा (tropopause)</b> है, जहाँ तापमान का गिरना रुकता है। दिल्ली से लेह जाते हुए आप यह ह्रास दर स्वयं महसूस करते हैं।</p>`
        }
      },
      {
        title: { en: `The stratosphere and the ozone shield`, hi: `समतापमंडल और ओज़ोन कवच` },
        body: {
          en: `<p>Above the tropopause, up to about 50 km, is the <b>stratosphere</b>. Here something surprising happens: temperature <b>rises with height</b>. Why? The <b>ozone layer</b>, mostly between about 15 and 35 km, absorbs the Sun’s <b>ultraviolet</b> rays and warms the air. Warm air lying above cooler air is very stable, so the stratosphere is calm, with almost no clouds or vertical currents — that is why long-distance jet aircraft like to fly in its lower part. Ozone protects life from harmful UV radiation; its thinning over Antarctica by CFCs led to the Montreal Protocol (1987). The top of this layer is the stratopause.</p>`,
          hi: `<p>क्षोभसीमा के ऊपर, लगभग 50 किमी तक, <b>समतापमंडल (stratosphere)</b> है। यहाँ आश्चर्यजनक बात होती है: तापमान ऊँचाई के साथ <b>बढ़ता</b> है। क्यों? <b>ओज़ोन परत</b>, अधिकतर लगभग 15 से 35 किमी के बीच, सूर्य की <b>पराबैंगनी (UV)</b> किरणें सोखकर वायु को गरम करती है। ठंडी वायु के ऊपर गरम वायु बहुत स्थिर होती है, इसलिए समतापमंडल शांत है, लगभग बिना बादलों या ऊर्ध्वाधर धाराओं के — इसीलिए लंबी दूरी के जेट विमान इसके निचले भाग में उड़ना पसंद करते हैं। ओज़ोन जीवन को हानिकारक UV विकिरण से बचाती है; CFC से अंटार्कटिका के ऊपर इसके पतले होने पर मॉन्ट्रियल प्रोटोकॉल (1987) बना। इस परत की ऊपरी सीमा समताप सीमा (stratopause) है।</p>`
        }
      },
      {
        title: { en: `Mesosphere, thermosphere and beyond`, hi: `मध्यमंडल, तापमंडल और उससे आगे` },
        body: {
          en: `<p>From about 50 to 80 km is the <b>mesosphere</b>. Temperature falls again, to about −100°C near 80 km, making it the <b>coldest layer</b>. Most <b>meteors burn up</b> here as shooting stars. Its top is the mesopause. Above about 80 km is the <b>thermosphere</b>, where temperature rises sharply because the thin gases absorb very energetic solar radiation. Its lower part, the <b>ionosphere</b>, contains electrically charged layers that <b>reflect radio waves</b> back to Earth, and the <b>auroras</b> glow here. The outermost <b>exosphere</b> is extremely thin and merges into space; satellites orbit there. By composition, the lower 80–90 km where gases are well mixed is the <b>homosphere</b>; above it is the layered <b>heterosphere</b>.</p>`,
          hi: `<p>लगभग 50 से 80 किमी तक <b>मध्यमंडल (mesosphere)</b> है। तापमान फिर घटता है, 80 किमी के पास लगभग −100°C तक, जिससे यह <b>सबसे ठंडी परत</b> है। अधिकांश <b>उल्काएँ यहीं जलती हैं</b> — टूटते तारे। इसकी ऊपरी सीमा मध्य सीमा (mesopause) है। लगभग 80 किमी से ऊपर <b>तापमंडल (thermosphere)</b> है, जहाँ तापमान तेज़ी से बढ़ता है क्योंकि विरल गैसें अत्यधिक ऊर्जावान सौर विकिरण सोखती हैं। इसका निचला भाग <b>आयनमंडल (ionosphere)</b> विद्युत आवेशित परतों वाला है जो <b>रेडियो तरंगों को परावर्तित</b> कर पृथ्वी पर लौटाता है, और <b>ध्रुवीय ज्योति (aurora)</b> यहीं चमकती है। सबसे बाहरी <b>बहिर्मंडल (exosphere)</b> अत्यंत विरल है और अंतरिक्ष में मिल जाता है; उपग्रह वहाँ परिक्रमा करते हैं। संघटन के आधार पर, निचले 80–90 किमी जहाँ गैसें अच्छी तरह मिश्रित हैं <b>सममंडल (homosphere)</b> है; उसके ऊपर परतदार <b>विषममंडल (heterosphere)</b>।</p>`
        }
      },
      {
        title: { en: `Remember this in the exam`, hi: `परीक्षा में यह याद रखें` },
        body: {
          en: `<p>Order from the ground up: <b>Troposphere → Stratosphere → Mesosphere → Thermosphere → Exosphere</b>. A memory line: "<b>T</b>he <b>S</b>trong <b>M</b>an <b>T</b>hrows <b>E</b>verything." Temperature pattern with height: <b>falls, rises, falls, rises</b>. Link each layer to one fact: troposphere — weather and 6.5°C/km; stratosphere — ozone and warming; mesosphere — coldest, meteors; thermosphere — ionosphere, radio waves, auroras. In "which is NOT correct" questions, watch for false statements such as "the troposphere is thickest at the poles" or "temperature increases with height in the troposphere". In a long answer, always draw Diagram 1.</p>`,
          hi: `<p>धरातल से ऊपर का क्रम: <b>क्षोभमंडल → समतापमंडल → मध्यमंडल → तापमंडल → बहिर्मंडल</b>। याद रखने की पंक्ति: "<b>T</b>he <b>S</b>trong <b>M</b>an <b>T</b>hrows <b>E</b>verything." ऊँचाई के साथ तापमान का पैटर्न: <b>घटता, बढ़ता, घटता, बढ़ता</b>। हर परत को एक तथ्य से जोड़ें: क्षोभमंडल — मौसम और 6.5°C/किमी; समतापमंडल — ओज़ोन और तापन; मध्यमंडल — सबसे ठंडा, उल्काएँ; तापमंडल — आयनमंडल, रेडियो तरंगें, ध्रुवीय ज्योति। "कौन-सा सही नहीं है" प्रश्नों में ऐसे गलत कथनों पर ध्यान दें जैसे "क्षोभमंडल ध्रुवों पर सबसे मोटा है" या "क्षोभमंडल में ऊँचाई के साथ तापमान बढ़ता है"। लंबे उत्तर में हमेशा चित्र 1 बनाइए।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Layers of the atmosphere and temperature curve`, hi: `वायुमंडल की परतें और तापमान वक्र` },
        svg: `<svg class="dg" viewBox="0 0 400 430" xmlns="http://www.w3.org/2000/svg">
<rect class="f2" x="60" y="354" width="332" height="36"/><rect class="f1" x="60" y="240" width="332" height="114"/><rect class="f5" x="60" y="150" width="332" height="90"/><rect class="f4" x="60" y="30" width="332" height="120"/>
<rect class="f3" x="230" y="285" width="162" height="60"/>
<line class="ln2" x1="60" y1="354" x2="392" y2="354"/><line class="ln2" x1="60" y1="240" x2="392" y2="240"/><line class="ln2" x1="60" y1="150" x2="392" y2="150"/>
<line class="ln" x1="60" y1="390" x2="392" y2="390"/><line class="ln" x1="60" y1="390" x2="60" y2="24" marker-end="url(#arr)"/>
<polyline class="hot" points="310,390 168,354 168,330 276,240 90,150 120,105 230,30"/>
<text class="ts" x="8" y="20">Altitude (km)</text>
<text class="ts" x="54" y="394" text-anchor="end">0</text><text class="ts" x="54" y="358" text-anchor="end">12</text><text class="ts" x="54" y="244" text-anchor="end">50</text><text class="ts" x="54" y="154" text-anchor="end">80</text><text class="ts" x="54" y="34" text-anchor="end">120</text>
<text class="ts" x="80" y="404" text-anchor="middle">−100</text><text class="ts" x="180" y="404" text-anchor="middle">−50</text><text class="ts" x="280" y="404" text-anchor="middle">0</text><text class="ts" x="360" y="404" text-anchor="middle">+40</text>
<text class="ts" x="226" y="420" text-anchor="middle">Temperature (°C)</text>
<text class="tb" x="386" y="370" text-anchor="end">Troposphere</text><text class="ts" x="386" y="383" text-anchor="end">weather; −6.5°C per km</text>
<text class="tb" x="386" y="262" text-anchor="end">Stratosphere</text><text class="ts" x="386" y="276" text-anchor="end">calm; warms upward</text>
<text class="ts" x="386" y="312" text-anchor="end">Ozone layer</text><text class="ts" x="386" y="324" text-anchor="end">(~15–35 km)</text>
<text class="tb" x="386" y="196" text-anchor="end">Mesosphere</text><text class="ts" x="386" y="210" text-anchor="end">coldest; meteors burn</text>
<text class="tb" x="386" y="90" text-anchor="end">Thermosphere</text><text class="ts" x="386" y="104" text-anchor="end">ionosphere; auroras</text>
<text class="ts" x="66" y="350">Tropopause (8–18 km)</text>
<text class="ts" x="66" y="236">Stratopause</text>
<text class="ts" x="96" y="146">Mesopause</text>
<text class="ts" x="236" y="46">temperature curve</text>
</svg>`,
        caption: {
          en: `The red line shows average temperature with height: it falls in the troposphere, rises in the stratosphere (ozone absorbs UV), falls to the coldest values in the mesosphere and rises sharply in the thermosphere.`,
          hi: `लाल रेखा ऊँचाई के साथ औसत तापमान दिखाती है: क्षोभमंडल (Troposphere) में घटता, समतापमंडल (Stratosphere) में बढ़ता (ओज़ोन UV सोखती है), मध्यमंडल (Mesosphere) में सबसे कम होता और तापमंडल (Thermosphere) में तेज़ी से बढ़ता है। Tropopause = क्षोभसीमा, Ozone layer = ओज़ोन परत, Altitude = ऊँचाई।`
        }
      },
      {
        title: { en: `Composition of dry air (by volume)`, hi: `शुष्क वायु का संघटन (आयतन के अनुसार)` },
        svg: `<svg class="dg" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="20" y="40">Dry air by volume</text>
<rect class="F1" x="20" y="60" width="281" height="40"/><rect class="F2" x="301" y="60" width="75" height="40"/><rect class="F4" x="376" y="60" width="4" height="40"/>
<rect class="ln" x="20" y="60" width="360" height="40"/>
<text class="tw" x="160" y="85" text-anchor="middle">Nitrogen ~78%</text><text class="tw" x="338" y="85" text-anchor="middle">O₂ ~21%</text>
<line class="ln2" x1="378" y1="100" x2="378" y2="114"/>
<text class="ts" x="380" y="126" text-anchor="end">Argon ~0.93%</text>
<text class="ts" x="380" y="142" text-anchor="end">CO₂ ~0.04% (~420 ppm)</text>
<text class="ts" x="380" y="158" text-anchor="end">Ne, He, O₃, H₂: traces</text>
<text class="ts" x="20" y="126">Variable parts:</text>
<text class="ts" x="20" y="142">Water vapour 0–4%</text>
<text class="ts" x="20" y="158">Dust and aerosols</text>
<text class="ts" x="20" y="186">Pre-industrial CO₂ was ~280 ppm</text>
</svg>`,
        caption: {
          en: `Nitrogen and oxygen make up about 99% of dry air. Argon, carbon dioxide and other gases are only a tiny sliver at the right end. Water vapour and dust vary from place to place.`,
          hi: `नाइट्रोजन और ऑक्सीजन मिलकर शुष्क वायु का लगभग 99% हैं। आर्गन, कार्बन डाइऑक्साइड और अन्य गैसें दाएँ सिरे पर बहुत पतली पट्टी भर हैं। जलवाष्प (Water vapour) और धूलकण (Dust) जगह-जगह बदलते हैं। औद्योगिक युग से पहले CO₂ लगभग 280 ppm थी।`
        }
      }
    ],
    mistakes: [
      { en: `The ozone layer is in the stratosphere, not the troposphere or mesosphere.`, hi: `ओज़ोन परत समतापमंडल में है, क्षोभमंडल या मध्यमंडल में नहीं।` },
      { en: `The troposphere is thickest at the equator (~18 km) and thinnest at the poles (~8 km).`, hi: `क्षोभमंडल भूमध्य रेखा पर सबसे मोटा (~18 किमी) और ध्रुवों पर सबसे पतला (~8 किमी) है।` },
      { en: `The coldest layer is the mesosphere, not the stratosphere.`, hi: `सबसे ठंडी परत मध्यमंडल है, समतापमंडल नहीं।` },
      { en: `Argon (0.93%) is more abundant than carbon dioxide (0.04%).`, hi: `आर्गन (0.93%) कार्बन डाइऑक्साइड (0.04%) से अधिक है।` }
    ],
    check: [
      { q: { en: `What is the normal lapse rate?`, hi: `सामान्य ह्रास दर क्या है?` }, a: { en: `About 6.5°C per km (1000 m).`, hi: `लगभग 6.5°C प्रति किमी (1000 मीटर)।` } },
      { q: { en: `Why does temperature rise with height in the stratosphere?`, hi: `समतापमंडल में ऊँचाई के साथ तापमान क्यों बढ़ता है?` }, a: { en: `Ozone absorbs ultraviolet radiation and warms the air.`, hi: `ओज़ोन पराबैंगनी विकिरण सोखकर वायु को गरम करती है।` } },
      { q: { en: `In which layer do meteors burn?`, hi: `उल्काएँ किस परत में जलती हैं?` }, a: { en: `Mesosphere.`, hi: `मध्यमंडल।` } },
      { q: { en: `Which part of the atmosphere reflects radio waves?`, hi: `वायुमंडल का कौन-सा भाग रेडियो तरंगें परावर्तित करता है?` }, a: { en: `The ionosphere (in the thermosphere).`, hi: `आयनमंडल (तापमंडल में)।` } },
      { q: { en: `What is the role of dust particles in rainfall?`, hi: `वर्षा में धूलकणों की क्या भूमिका है?` }, a: { en: `They act as nuclei for condensation of water vapour.`, hi: `वे जलवाष्प के संघनन के लिए नाभिक का काम करते हैं।` } }
    ]
  }
});
