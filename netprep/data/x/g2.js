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
<text class="tb" x="386" y="368" text-anchor="end">Troposphere</text><text class="ts" x="386" y="382" text-anchor="end">−6.5°C/km</text>
<text class="tb" x="386" y="262" text-anchor="end">Stratosphere</text><text class="ts" x="386" y="276" text-anchor="end">calm; warms upward</text>
<text class="ts" x="386" y="312" text-anchor="end">Ozone layer</text><text class="ts" x="386" y="324" text-anchor="end">(~15–35 km)</text>
<text class="tb" x="386" y="196" text-anchor="end">Mesosphere</text><text class="ts" x="386" y="210" text-anchor="end">coldest; meteors burn</text>
<text class="tb" x="386" y="90" text-anchor="end">Thermosphere</text><text class="ts" x="386" y="104" text-anchor="end">ionosphere; auroras</text>
<text class="ts" x="66" y="350">Tropopause</text>
<text class="ts" x="66" y="236">Stratopause</text>
<text class="ts" x="130" y="146">Mesopause</text>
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

Object.assign(window.NETDATA.extra, {
  'g2-t2': {
    level: 1,
    minutes: 35,
    before: {
      en: `Read the layers of the atmosphere (Topic 1) first. Remember: the Sun sends short waves, the Earth sends back long waves.`,
      hi: `पहले वायुमंडल की परतें (टॉपिक 1) पढ़ें। याद रखें: सूर्य लघु तरंगें भेजता है, पृथ्वी दीर्घ तरंगें लौटाती है।`
    },
    goals: [
      { en: `Explain insolation and the factors that control it.`, hi: `सूर्यातप (insolation) और उसे नियंत्रित करने वाले कारक समझा सकें।` },
      { en: `Draw and explain the NCERT heat budget of 100 units.`, hi: `NCERT का 100 इकाई वाला ऊष्मा बजट बनाकर समझा सकें।` },
      { en: `Explain the latitudinal heat surplus and deficit and how heat is transferred.`, hi: `अक्षांशीय ऊष्मा अधिशेष और कमी तथा ऊष्मा स्थानांतरण समझा सकें।` },
      { en: `Describe temperature distribution and temperature inversion.`, hi: `तापमान वितरण और तापमान व्युत्क्रमण (inversion) बता सकें।` }
    ],
    steps: [
      {
        title: { en: `A puzzle about July`, hi: `जुलाई की एक पहेली` },
        body: {
          en: `<p>The Earth is <b>nearest</b> to the Sun around <b>3 January</b> (perihelion, about 147 million km) and <b>farthest</b> around <b>4 July</b> (aphelion, about 152 million km). Yet Delhi is hot in June–July and cold in January. So distance is not the main control. The energy we receive from the Sun is called <b>insolation</b> (incoming solar radiation). At the top of the atmosphere a surface facing the Sun receives about <b>1361–1367 W/m²</b>, roughly 2 calories per cm² per minute — the <b>solar constant</b>. What changes from place to place and season to season is how much of this reaches the ground, and how concentrated it is.</p>`,
          hi: `<p>पृथ्वी लगभग <b>3 जनवरी</b> को सूर्य के <b>सबसे निकट</b> (उपसौर, लगभग 14.7 करोड़ किमी) और लगभग <b>4 जुलाई</b> को <b>सबसे दूर</b> (अपसौर, लगभग 15.2 करोड़ किमी) होती है। फिर भी दिल्ली जून–जुलाई में गरम और जनवरी में ठंडी है। तो दूरी मुख्य नियंत्रक नहीं है। सूर्य से मिलने वाली ऊर्जा को <b>सूर्यातप (insolation)</b> कहते हैं। वायुमंडल के शीर्ष पर सूर्य की ओर मुख वाली सतह लगभग <b>1361–1367 वाट/मी²</b>, यानी लगभग 2 कैलोरी प्रति सेमी² प्रति मिनट पाती है — यह <b>सौर स्थिरांक</b> है। जगह और ऋतु के साथ जो बदलता है, वह है कि इसमें से कितना धरातल तक पहुँचता है और कितना केंद्रित होता है।</p>`
        }
      },
      {
        title: { en: `What controls insolation`, hi: `सूर्यातप को क्या नियंत्रित करता है` },
        body: {
          en: `<p>Shine a torch straight down on a table: you get a small, bright circle. Tilt it: the same light spreads over a larger, dimmer oval. Sun rays behave the same way. The most important factor is the <b>angle of the Sun’s rays</b>: vertical rays near the tropics concentrate energy and pass through less air; slanting rays near the poles spread it out and lose more in the atmosphere. Other factors: <b>length of day</b> (long summer days add up), <b>transparency of the atmosphere</b> (clouds, dust, humidity), <b>distance from the Sun</b> (minor), the nature of the surface (land or water, snow or forest), and <b>slope aspect</b> — in the northern hemisphere, south-facing slopes are sunnier and warmer.</p>`,
          hi: `<p>टॉर्च को मेज़ पर सीधा नीचे चमकाइए: छोटा, चमकीला गोला बनता है। उसे तिरछा कीजिए: वही प्रकाश बड़े, धुँधले अंडाकार में फैलता है। सूर्य किरणें भी ऐसे ही व्यवहार करती हैं। सबसे महत्वपूर्ण कारक है <b>सूर्य किरणों का कोण</b>: उष्ण कटिबंध के पास लंबवत किरणें ऊर्जा केंद्रित करती हैं और कम वायु से गुज़रती हैं; ध्रुवों के पास तिरछी किरणें उसे फैला देती हैं और वायुमंडल में अधिक खोती हैं। अन्य कारक: <b>दिन की लंबाई</b> (लंबे ग्रीष्म दिन ऊर्जा जोड़ते हैं), <b>वायुमंडल की पारदर्शिता</b> (बादल, धूल, आर्द्रता), <b>सूर्य से दूरी</b> (गौण), सतह का स्वभाव (स्थल या जल, हिम या वन), और <b>ढाल का दिशामुख</b> — उत्तरी गोलार्ध में दक्षिणमुखी ढाल अधिक धूप वाले और गरम होते हैं।</p>`
        }
      },
      {
        title: { en: `The atmosphere is heated from below`, hi: `वायुमंडल नीचे से गरम होता है` },
        body: {
          en: `<p>Here is a key idea. Short-wave sunlight passes through the air quite easily, so the air is not heated much directly. Instead the <b>ground</b> absorbs it, warms up, and then gives off <b>long-wave terrestrial radiation</b>, which the air (especially water vapour and CO₂) absorbs well. So the atmosphere is heated mainly <b>from below</b> — that is why it is colder on a mountain top. Heat moves by <b>conduction</b> (contact with warm ground), <b>convection</b> (warm air rising), <b>advection</b> (horizontal movement of air — the hot <b>Loo</b> of north India is advection), and radiation. Trapping of long waves by the air is the natural <b>greenhouse effect</b>.</p>`,
          hi: `<p>यह मुख्य विचार है। लघु-तरंग सूर्य-प्रकाश वायु से काफ़ी आसानी से गुज़र जाता है, इसलिए वायु सीधे अधिक गरम नहीं होती। इसके बजाय <b>धरातल</b> उसे सोखकर गरम होता है और फिर <b>दीर्घ-तरंग पार्थिव विकिरण</b> छोड़ता है, जिसे वायु (विशेषकर जलवाष्प और CO₂) अच्छी तरह सोखती है। इसलिए वायुमंडल मुख्यतः <b>नीचे से</b> गरम होता है — इसीलिए पर्वत शिखर पर अधिक ठंड होती है। ऊष्मा <b>चालन (conduction)</b> — गरम धरातल के संपर्क से, <b>संवहन (convection)</b> — गरम वायु के ऊपर उठने से, <b>अभिवहन (advection)</b> — वायु की क्षैतिज गति से (उत्तर भारत की गरम <b>लू</b> अभिवहन है), और विकिरण से चलती है। वायु द्वारा दीर्घ तरंगों को रोकना प्राकृतिक <b>ग्रीनहाउस प्रभाव</b> है।</p>`
        }
      },
      {
        title: { en: `The heat budget: 100 units in, 100 out`, hi: `ऊष्मा बजट: 100 इकाई अंदर, 100 बाहर` },
        body: {
          en: `<p>Over many years the Earth neither keeps warming nor keeps cooling much, so incoming and outgoing energy must balance. NCERT explains this with 100 units of insolation (Diagram 1). <b>35 units</b> are reflected straight back to space — 27 by clouds, 2 by snow and ice, 6 by scattering; this is the Earth’s <b>albedo</b>. <b>14 units</b> are absorbed by the atmosphere and <b>51 units</b> by the surface. The surface sends its 51 units back: <b>17</b> go directly to space and <b>34</b> are absorbed by the atmosphere (6 by radiation, 9 by convection and turbulence, 19 as latent heat of condensation). The atmosphere then radiates <b>48 units</b> (14 + 34) to space. Out: 35 + 17 + 48 = <b>100</b>. Balanced.</p>`,
          hi: `<p>लंबे समय में पृथ्वी न लगातार गरम होती है न लगातार ठंडी, इसलिए आने और जाने वाली ऊर्जा बराबर होनी चाहिए। NCERT इसे सूर्यातप की 100 इकाइयों से समझाता है (चित्र 1)। <b>35 इकाइयाँ</b> सीधे अंतरिक्ष में परावर्तित होती हैं — 27 बादलों से, 2 हिम और बर्फ़ से, 6 प्रकीर्णन से; यह पृथ्वी का <b>एल्बिडो</b> है। <b>14 इकाइयाँ</b> वायुमंडल और <b>51 इकाइयाँ</b> धरातल सोखता है। धरातल अपनी 51 इकाइयाँ लौटाता है: <b>17</b> सीधे अंतरिक्ष में जाती हैं और <b>34</b> वायुमंडल सोखता है (6 विकिरण से, 9 संवहन और विक्षोभ से, 19 संघनन की गुप्त ऊष्मा के रूप में)। फिर वायुमंडल <b>48 इकाइयाँ</b> (14 + 34) अंतरिक्ष में विकिरित करता है। बाहर: 35 + 17 + 48 = <b>100</b>। संतुलित।</p>`
        }
      },
      {
        title: { en: `Surplus in the tropics, deficit at the poles`, hi: `उष्ण कटिबंध में अधिशेष, ध्रुवों पर कमी` },
        body: {
          en: `<p>The global budget balances, but not every latitude does. Look at Diagram 2. Between about <b>40°N and 40°S</b>, incoming solar energy is greater than outgoing terrestrial radiation — a <b>surplus</b>. Poleward of 40°, outgoing exceeds incoming — a <b>deficit</b>. If nothing moved heat, the tropics would get hotter every year and the poles colder. They do not, because <b>winds</b> (including cyclones) and <b>ocean currents</b> carry heat from the tropics towards the poles. This heat transfer is the engine behind the general circulation of the atmosphere, which you will study in the next topic on pressure and winds.</p>`,
          hi: `<p>वैश्विक बजट संतुलित है, पर हर अक्षांश नहीं। चित्र 2 देखिए। लगभग <b>40°उ और 40°द</b> के बीच आने वाली सौर ऊर्जा जाने वाले पार्थिव विकिरण से अधिक है — <b>अधिशेष (surplus)</b>। 40° से ध्रुवों की ओर जाने वाली ऊर्जा आने वाली से अधिक है — <b>कमी (deficit)</b>। यदि ऊष्मा का स्थानांतरण न होता तो उष्ण कटिबंध हर वर्ष और गरम तथा ध्रुव और ठंडे होते। ऐसा नहीं होता क्योंकि <b>पवनें</b> (चक्रवात सहित) और <b>महासागरीय धाराएँ</b> ऊष्मा को उष्ण कटिबंध से ध्रुवों की ओर ले जाती हैं। यही ऊष्मा स्थानांतरण वायुमंडल के सामान्य परिसंचरण का इंजन है, जिसे आप अगले टॉपिक (वायुदाब और पवनें) में पढ़ेंगे।</p>`
        }
      },
      {
        title: { en: `How temperature is spread over the globe`, hi: `पृथ्वी पर तापमान कैसे फैला है` },
        body: {
          en: `<p>Temperature is shown by <b>isotherms</b>, lines joining places of equal temperature. They run roughly east–west but bend where land meets sea, because land heats and cools faster than water. In <b>January</b> (northern winter) isotherms bend <b>equatorward over the continents</b> (land is colder) and poleward over the oceans; in <b>July</b> the pattern reverses. The <b>thermal equator</b>, the belt of highest temperature, lies <b>north of the geographic equator</b> because the northern hemisphere has much more land. The largest annual range is in the interior of Siberia (Verkhoyansk); the smallest is over equatorial oceans. Record extremes: Death Valley, USA (56.7°C) and Vostok, Antarctica (−89.2°C).</p>`,
          hi: `<p>तापमान <b>समताप रेखाओं (isotherms)</b> से दिखाया जाता है — समान तापमान वाले स्थानों को जोड़ने वाली रेखाएँ। ये लगभग पूर्व–पश्चिम चलती हैं पर स्थल और सागर के मिलन पर मुड़ती हैं, क्योंकि स्थल जल से जल्दी गरम और ठंडा होता है। <b>जनवरी</b> (उत्तरी शीत ऋतु) में समताप रेखाएँ <b>महाद्वीपों पर भूमध्य रेखा की ओर</b> (स्थल ठंडा) और महासागरों पर ध्रुवों की ओर मुड़ती हैं; <b>जुलाई</b> में उलटा। <b>तापीय विषुवत रेखा</b>, अधिकतम तापमान की पेटी, <b>भौगोलिक भूमध्य रेखा के उत्तर</b> में है क्योंकि उत्तरी गोलार्ध में स्थल बहुत अधिक है। सबसे अधिक वार्षिक तापांतर साइबेरिया के भीतरी भाग (वर्खोयांस्क) में, सबसे कम भूमध्यरेखीय महासागरों पर। रिकॉर्ड: डेथ वैली, अमेरिका (56.7°C) और वोस्तोक, अंटार्कटिका (−89.2°C)।</p>`
        }
      },
      {
        title: { en: `When the rule breaks: temperature inversion`, hi: `जब नियम टूटता है: तापमान व्युत्क्रमण` },
        body: {
          en: `<p>Normally temperature falls with height. Sometimes, near the ground, it <b>rises with height</b> instead — a <b>temperature inversion</b> (Diagram 3). It happens on <b>long winter nights</b> with <b>clear skies</b>, <b>calm</b> and <b>dry</b> air, especially over <b>snow</b>: the ground loses heat fast by radiation and chills the air touching it. In hilly areas, cold heavy air drains down slopes at night and collects in valley bottoms, causing <b>fog and frost</b> there — "frost pockets" — while the slopes above stay warmer; that is why orchards and tea gardens are planted on slopes. Inversions also trap smoke and dust near the ground, worsening winter smog in cities like Delhi. Exam trap: the thermal equator is north because of more land, not because the Earth is nearer the Sun in July (it is farthest).</p>`,
          hi: `<p>सामान्यतः तापमान ऊँचाई के साथ घटता है। कभी-कभी धरातल के पास यह ऊँचाई के साथ <b>बढ़ता</b> है — <b>तापमान व्युत्क्रमण (inversion)</b> (चित्र 3)। यह <b>लंबी शीत रातों</b> में, <b>साफ़ आकाश</b>, <b>शांत</b> और <b>शुष्क</b> वायु में, विशेषकर <b>हिम</b> के ऊपर होता है: धरातल विकिरण से जल्दी ऊष्मा खोकर अपने संपर्क की वायु को ठंडा कर देता है। पहाड़ी क्षेत्रों में ठंडी भारी वायु रात में ढालों से नीचे बहकर घाटी तल में जमा होती है, जिससे वहाँ <b>कोहरा और पाला</b> पड़ता है — "पाला गर्त" — जबकि ऊपर के ढाल गरम रहते हैं; इसीलिए बाग़ और चाय बागान ढालों पर लगाए जाते हैं। व्युत्क्रमण धुएँ और धूल को धरातल के पास फँसाकर दिल्ली जैसे नगरों में शीतकालीन धुंध (smog) बढ़ाता है। परीक्षा जाल: तापीय विषुवत रेखा अधिक स्थल के कारण उत्तर में है, जुलाई में पृथ्वी के सूर्य के निकट होने से नहीं (तब वह सबसे दूर होती है)।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Heat budget of the Earth (NCERT, 100 units)`, hi: `पृथ्वी का ऊष्मा बजट (NCERT, 100 इकाई)` },
        svg: `<svg class="dg" viewBox="0 0 400 380" xmlns="http://www.w3.org/2000/svg">
<rect class="f6" x="8" y="8" width="384" height="44"/><rect class="f1" x="8" y="70" width="384" height="190"/><rect class="f8" x="8" y="290" width="384" height="40"/>
<text class="ts" x="386" y="24" text-anchor="end">SPACE</text><text class="ts" x="160" y="78" text-anchor="middle">ATMOSPHERE</text><text class="ts" x="120" y="315" text-anchor="middle">EARTH’S SURFACE</text>
<line class="dash" x1="215" y1="56" x2="215" y2="330"/>
<text class="tb" x="40" y="32">100 units in</text>
<line class="hot" x1="30" y1="14" x2="30" y2="118"/>
<line class="cool" x1="34" y1="120" x2="88" y2="58" marker-end="url(#arr)"/>
<text class="tb" x="92" y="90">35 reflected</text><text class="ts" x="92" y="104">clouds 27, scatter 6,</text><text class="ts" x="92" y="118">snow 2 = albedo</text>
<line class="ln" x1="34" y1="122" x2="88" y2="172" marker-end="url(#arr)"/>
<text class="tb" x="94" y="180">14 absorbed</text><text class="ts" x="94" y="194">by atmosphere</text>
<line class="hot" x1="30" y1="120" x2="30" y2="286" marker-end="url(#arr)"/>
<text class="tb" x="40" y="236">51 absorbed</text><text class="ts" x="40" y="250">by surface</text>
<line class="ln" x1="245" y1="288" x2="245" y2="58" marker-end="url(#arr)"/>
<text class="tb" x="251" y="150">17</text><text class="ts" x="251" y="164">direct to space</text>
<line class="ln" x1="290" y1="288" x2="290" y2="192" marker-end="url(#arr)"/>
<text class="tb" x="296" y="210">34 to air</text><text class="ts" x="296" y="224">6 radiation</text><text class="ts" x="296" y="238">9 convection</text><text class="ts" x="296" y="252">19 latent heat</text>
<line class="ln" x1="382" y1="180" x2="382" y2="58" marker-end="url(#arr)"/>
<text class="tb" x="374" y="88" text-anchor="end">48 from air</text><text class="ts" x="374" y="102" text-anchor="end">to space (14 + 34)</text>
<text class="ts" x="110" y="350" text-anchor="middle">Shortwave (insolation)</text><text class="ts" x="305" y="350" text-anchor="middle">Longwave (terrestrial)</text>
<text class="tb" x="200" y="370" text-anchor="middle">Out: 35 + 17 + 48 = 100</text>
</svg>`,
        caption: {
          en: `Left: of 100 units of incoming sunlight, 35 are reflected (albedo), 14 absorbed by the air and 51 by the surface. Right: the surface returns 17 units directly to space and 34 to the air; the air radiates 48 units to space. Total out = 100.`,
          hi: `बाएँ: आने वाली 100 इकाइयों में से 35 परावर्तित (एल्बिडो — बादल 27, प्रकीर्णन 6, हिम 2), 14 वायुमंडल और 51 धरातल द्वारा अवशोषित। दाएँ: धरातल 17 इकाई सीधे अंतरिक्ष में और 34 वायु को लौटाता है (6 विकिरण, 9 संवहन, 19 गुप्त ऊष्मा); वायु 48 इकाई अंतरिक्ष में विकिरित करती है। कुल बाहर = 100। Shortwave = लघु तरंग, Longwave = दीर्घ तरंग।`
        }
      },
      {
        title: { en: `Latitudinal heat balance`, hi: `अक्षांशीय ऊष्मा संतुलन` },
        svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<polygon class="f4" points="134.4,115 172.2,70 210,60 247.8,70 285.6,115 247.8,103 210,100 172.2,103"/>
<polygon class="f1" points="40,212 58.9,205 96.7,170 134.4,115 96.7,135 58.9,150 40,155"/>
<polygon class="f1" points="380,212 361.1,205 323.3,170 285.6,115 323.3,135 361.1,150 380,155"/>
<polyline class="hot" points="40,212 58.9,205 96.7,170 134.4,115 172.2,70 210,60 247.8,70 285.6,115 323.3,170 361.1,205 380,212"/>
<polyline class="cool" points="40,155 58.9,150 96.7,135 134.4,115 172.2,103 210,100 247.8,103 285.6,115 323.3,135 361.1,150 380,155"/>
<line class="ln" x1="30" y1="230" x2="390" y2="230"/>
<line class="dash" x1="134.4" y1="115" x2="134.4" y2="230"/><line class="dash" x1="285.6" y1="115" x2="285.6" y2="230"/>
<text class="ts" x="14" y="246">90°S</text><text class="ts" x="134" y="246" text-anchor="middle">40°S</text><text class="ts" x="210" y="246" text-anchor="middle">0°</text><text class="ts" x="286" y="246" text-anchor="middle">40°N</text><text class="ts" x="386" y="246" text-anchor="end">90°N</text>
<line class="hot" x1="20" y1="20" x2="40" y2="20"/><text class="ts" x="46" y="24">Incoming solar</text>
<line class="cool" x1="200" y1="20" x2="220" y2="20"/><text class="ts" x="226" y="24">Outgoing terrestrial</text>
<text class="tb" x="210" y="90" text-anchor="middle">Surplus</text>
<text class="tb" x="80" y="172" text-anchor="middle">Deficit</text><text class="tb" x="340" y="172" text-anchor="middle">Deficit</text>
<line class="ln2" x1="160" y1="44" x2="110" y2="44" marker-end="url(#arr)"/><line class="ln2" x1="260" y1="44" x2="310" y2="44" marker-end="url(#arr)"/>
<text class="ts" x="210" y="48" text-anchor="middle">heat moves poleward</text>
<text class="ts" x="210" y="222" text-anchor="middle">by winds and ocean currents</text>
</svg>`,
        caption: {
          en: `Incoming solar radiation (red) exceeds outgoing terrestrial radiation (blue) between about 40°N and 40°S (surplus, orange). Poleward of 40° there is a deficit (blue). Winds and ocean currents carry the extra heat poleward.`,
          hi: `लगभग 40°उ और 40°द के बीच आने वाला सौर विकिरण (लाल) जाने वाले पार्थिव विकिरण (नीला) से अधिक है — अधिशेष (Surplus, नारंगी)। 40° से ध्रुवों की ओर कमी (Deficit, नीला) है। पवनें और महासागरीय धाराएँ अतिरिक्त ऊष्मा को ध्रुवों की ओर ले जाती हैं।`
        }
      },
      {
        title: { en: `Temperature inversion and the frost pocket`, hi: `तापमान व्युत्क्रमण और पाला गर्त` },
        svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="115" y="22" text-anchor="middle">Inversion profile</text><text class="tb" x="300" y="22" text-anchor="middle">Valley on a winter night</text>
<line class="ln" x1="40" y1="215" x2="195" y2="215" marker-end="url(#arr)"/><line class="ln" x1="40" y1="215" x2="40" y2="38" marker-end="url(#arr)"/>
<text class="ts" x="46" y="36">Height</text><text class="ts" x="195" y="234" text-anchor="end">Temperature →</text>
<line class="dash" x1="170" y1="215" x2="62" y2="45"/>
<polyline class="hot" points="85,215 140,150 70,45"/>
<line class="ln2" x1="44" y1="150" x2="190" y2="150"/>
<text class="ts" x="116" y="196">inversion</text><text class="ts" x="116" y="208">layer</text>
<text class="ts" x="150" y="120">normal</text><text class="ts" x="150" y="132">lapse</text>
<path class="f8" d="M210 60 L300 200 L392 60 L392 240 L210 240 Z"/><path class="ln" d="M210 60 L300 200 L392 60"/>
<polygon class="f1" points="281,170 319,170 300,200"/>
<line class="cool" x1="232" y1="95" x2="268" y2="152" marker-end="url(#arr)"/><line class="cool" x1="370" y1="95" x2="334" y2="152" marker-end="url(#arr)"/>
<text class="ts" x="300" y="105" text-anchor="middle">Warm belt (orchards)</text>
<text class="ts" x="300" y="132" text-anchor="middle">Cold air sinks</text>
<text class="tb" x="300" y="222" text-anchor="middle">Frost pocket, fog</text>
</svg>`,
        caption: {
          en: `Left: in an inversion, temperature rises with height near the ground instead of falling (dashed line = normal lapse rate). Right: on calm, clear winter nights, cold air drains into the valley bottom, giving fog and frost, while the slopes stay warmer.`,
          hi: `बाएँ: व्युत्क्रमण में धरातल के पास तापमान ऊँचाई के साथ घटने के बजाय बढ़ता है (डैश रेखा = सामान्य ह्रास दर)। दाएँ: शांत, साफ़ शीत रातों में ठंडी वायु घाटी तल में बह आती है, जिससे कोहरा और पाला (Frost pocket) बनता है, जबकि ढाल गरम रहते हैं (Warm belt — बाग़)।`
        }
      }
    ],
    mistakes: [
      { en: `The Earth is farthest from the Sun in July (aphelion), not nearest. Seasons depend on the angle of rays, not distance.`, hi: `जुलाई में पृथ्वी सूर्य से सबसे दूर (अपसौर) होती है, निकट नहीं। ऋतुएँ किरणों के कोण पर निर्भर हैं, दूरी पर नहीं।` },
      { en: `In the NCERT heat budget, 35 units are reflected (albedo); 51, not 35, are absorbed by the surface.`, hi: `NCERT ऊष्मा बजट में 35 इकाइयाँ परावर्तित (एल्बिडो) होती हैं; धरातल 51 इकाइयाँ सोखता है, 35 नहीं।` },
      { en: `The atmosphere is heated mainly from below by terrestrial radiation, not directly by sunlight.`, hi: `वायुमंडल मुख्यतः नीचे से पार्थिव विकिरण द्वारा गरम होता है, सीधे सूर्य-प्रकाश से नहीं।` },
      { en: `Cloudy, windy nights prevent inversion; inversion needs clear, calm, dry, long nights.`, hi: `बादल और हवादार रातें व्युत्क्रमण रोकती हैं; व्युत्क्रमण के लिए साफ़, शांत, शुष्क, लंबी रातें चाहिए।` }
    ],
    check: [
      { q: { en: `What is the approximate value of the solar constant?`, hi: `सौर स्थिरांक का अनुमानित मान क्या है?` }, a: { en: `About 1361–1367 W/m² (≈ 2 cal/cm²/min).`, hi: `लगभग 1361–1367 वाट/मी² (≈ 2 कैलोरी/सेमी²/मिनट)।` } },
      { q: { en: `Out of 100 units, how many are absorbed by the Earth’s surface?`, hi: `100 इकाइयों में से धरातल कितनी सोखता है?` }, a: { en: `51 units.`, hi: `51 इकाइयाँ।` } },
      { q: { en: `Between which latitudes is there a heat surplus?`, hi: `किन अक्षांशों के बीच ऊष्मा अधिशेष है?` }, a: { en: `Roughly 40°N and 40°S.`, hi: `लगभग 40°उ और 40°द।` } },
      { q: { en: `Why does the thermal equator lie north of the equator?`, hi: `तापीय विषुवत रेखा भूमध्य रेखा के उत्तर में क्यों है?` }, a: { en: `The northern hemisphere has more land, which heats more.`, hi: `उत्तरी गोलार्ध में अधिक स्थल है, जो अधिक गरम होता है।` } },
      { q: { en: `Why are orchards planted on slopes rather than valley floors in hills?`, hi: `पहाड़ों में बाग़ घाटी तल के बजाय ढालों पर क्यों लगाए जाते हैं?` }, a: { en: `Cold air drains into valleys at night causing frost; slopes stay warmer.`, hi: `रात में ठंडी वायु घाटी में बहकर पाला लाती है; ढाल गरम रहते हैं।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g2-t3': {
    level: 2,
    minutes: 45,
    before: {
      en: `Recall the latitudinal heat surplus and deficit (Topic 2). Winds and pressure belts are the atmosphere’s way of moving that heat.`,
      hi: `अक्षांशीय ऊष्मा अधिशेष और कमी (टॉपिक 2) याद करें। पवनें और वायुदाब पेटियाँ उस ऊष्मा को ले जाने का वायुमंडल का तरीका हैं।`
    },
    goals: [
      { en: `Explain the forces that drive and steer winds.`, hi: `पवनों को चलाने और मोड़ने वाले बलों को समझा सकें।` },
      { en: `Draw the pressure belts and planetary winds on a globe and the three-cell model.`, hi: `ग्लोब पर वायुदाब पेटियाँ व ग्रहीय पवनें और त्रि-कोशिकीय मॉडल बना सकें।` },
      { en: `Match local winds with their regions and explain the föhn effect.`, hi: `स्थानीय पवनों को उनके क्षेत्रों से मिला सकें और फ़ॉन प्रभाव समझा सकें।` },
      { en: `Describe the main jet streams and their importance.`, hi: `प्रमुख जेट धाराएँ और उनका महत्व बता सकें।` }
    ],
    steps: [
      {
        title: { en: `Air has weight`, hi: `वायु का भार होता है` },
        body: {
          en: `<p>The column of air above you presses down on every square centimetre of your body. This weight of air is <b>air pressure</b>. At sea level the average is about <b>1013.25 millibars</b>. Climb a hill and there is less air above you, so pressure falls — near the ground by roughly 1 mb for every 10 m. On weather maps, places of equal pressure are joined by <b>isobars</b>. Air always tries to move from <b>high pressure to low pressure</b>, just as water flows downhill; that moving air is <b>wind</b>. Think of a bicycle tyre: open the valve and air rushes out from high pressure inside to low pressure outside.</p>`,
          hi: `<p>आपके ऊपर की वायु का स्तंभ आपके शरीर के हर वर्ग सेंटीमीटर पर दबाव डालता है। वायु का यह भार <b>वायुदाब</b> है। समुद्र तल पर औसत लगभग <b>1013.25 मिलीबार</b> है। पहाड़ी पर चढ़ें तो ऊपर वायु कम होती है, इसलिए दाब घटता है — धरातल के पास लगभग हर 10 मीटर पर 1 मिलीबार। मौसम मानचित्रों पर समान दाब वाले स्थान <b>समदाब रेखाओं (isobars)</b> से जोड़े जाते हैं। वायु सदा <b>उच्च दाब से निम्न दाब</b> की ओर जाना चाहती है, जैसे पानी ढलान पर बहता है; यही चलती वायु <b>पवन</b> है। साइकिल के टायर को सोचिए: वाल्व खोलते ही अंदर के उच्च दाब से हवा बाहर के निम्न दाब की ओर दौड़ती है।</p>`
        }
      },
      {
        title: { en: `Three forces on the wind`, hi: `पवन पर तीन बल` },
        body: {
          en: `<p>The <b>pressure gradient force</b> starts the wind; where isobars are close together the gradient is steep and winds are strong. The <b>Coriolis force</b>, caused by the Earth’s rotation, deflects moving air to the <b>right in the northern hemisphere</b> and to the <b>left in the southern</b> (Ferrel’s law). It is zero at the equator and greatest at the poles. <b>Friction</b> with the ground slows surface winds, so they cross isobars at an angle. High above the ground, where friction is absent, the pressure gradient and Coriolis force balance, and the wind blows <b>parallel to the isobars</b> — the <b>geostrophic wind</b>. Buys Ballot’s law: in the northern hemisphere, stand with your back to the wind and low pressure is on your left.</p>`,
          hi: `<p><b>दाब प्रवणता बल</b> पवन को आरंभ करता है; जहाँ समदाब रेखाएँ पास-पास हों वहाँ प्रवणता तीव्र और पवनें तेज़ होती हैं। पृथ्वी के घूर्णन से उत्पन्न <b>कोरिऑलिस बल</b> चलती वायु को <b>उत्तरी गोलार्ध में दाईं ओर</b> और <b>दक्षिणी में बाईं ओर</b> मोड़ता है (फ़ेरल का नियम)। यह भूमध्य रेखा पर शून्य और ध्रुवों पर अधिकतम है। धरातल से <b>घर्षण</b> सतही पवनों को धीमा करता है, इसलिए वे समदाब रेखाओं को कोण पर काटती हैं। धरातल से बहुत ऊपर, जहाँ घर्षण नहीं, दाब प्रवणता और कोरिऑलिस बल संतुलित होते हैं और पवन <b>समदाब रेखाओं के समानांतर</b> चलती है — <b>भूविक्षेपी (geostrophic) पवन</b>। बाइज़ बैलट का नियम: उत्तरी गोलार्ध में पवन की ओर पीठ करके खड़े हों तो निम्न दाब बाईं ओर होता है।</p>`
        }
      },
      {
        title: { en: `The pressure belts`, hi: `वायुदाब पेटियाँ` },
        body: {
          en: `<p>Look at Diagram 1. At the equator, strong heating makes air rise, creating the <b>equatorial low</b> — a calm belt called the <b>doldrums</b>, where the trade winds meet in the <b>ITCZ</b>. This low is <b>thermal</b> (caused by heat). Around <b>30°–35°</b> the risen air sinks back, piling up as the <b>subtropical highs</b> — the <b>horse latitudes</b>, home of the world’s hot deserts. Around <b>60°–65°</b> lie the <b>subpolar lows</b>, where westerlies meet cold polar air. At the poles cold dense air forms the <b>polar highs</b>. Remember: equatorial low and polar high are thermal; subtropical high and subpolar low are <b>dynamic</b> (caused by air motion). All belts shift north in the northern summer and south in winter, following the Sun.</p>`,
          hi: `<p>चित्र 1 देखिए। भूमध्य रेखा पर तीव्र तापन से वायु ऊपर उठती है और <b>विषुवतीय निम्न दाब</b> बनता है — शांत पेटी जिसे <b>डोलड्रम</b> कहते हैं, जहाँ व्यापारिक पवनें <b>ITCZ</b> में मिलती हैं। यह निम्न दाब <b>तापीय</b> (ऊष्मा से बना) है। लगभग <b>30°–35°</b> पर ऊपर उठी वायु नीचे बैठकर <b>उपोष्ण उच्च दाब</b> बनाती है — <b>अश्व अक्षांश</b>, जहाँ संसार के गरम मरुस्थल हैं। लगभग <b>60°–65°</b> पर <b>उपध्रुवीय निम्न दाब</b> है, जहाँ पछुआ पवनें ठंडी ध्रुवीय वायु से मिलती हैं। ध्रुवों पर ठंडी घनी वायु <b>ध्रुवीय उच्च दाब</b> बनाती है। याद रखें: विषुवतीय निम्न और ध्रुवीय उच्च तापीय हैं; उपोष्ण उच्च और उपध्रुवीय निम्न <b>गतिक (dynamic)</b> — वायु की गति से बने। सभी पेटियाँ सूर्य के साथ उत्तरी ग्रीष्म में उत्तर और शीत में दक्षिण खिसकती हैं।</p>`
        }
      },
      {
        title: { en: `Planetary winds and the three cells`, hi: `ग्रहीय पवनें और तीन कोशिकाएँ` },
        body: {
          en: `<p>Between the belts blow the <b>planetary winds</b>. From the subtropical highs towards the equator blow the <b>trade winds</b> — deflected to become north-east trades in the northern hemisphere and south-east trades in the southern. From the subtropical highs towards the subpolar lows blow the <b>westerlies</b>; they are stronger and steadier in the southern hemisphere because there is little land to slow them — the "Roaring Forties, Furious Fifties, Shrieking Sixties". From the poles blow the <b>polar easterlies</b>. In the vertical, these form three cells (Diagram 2): the thermally driven <b>Hadley cell</b> (George Hadley, 1735) in the tropics, the <b>Ferrel cell</b> in mid-latitudes (an indirect cell driven by its neighbours), and the <b>Polar cell</b>. An east–west cell over the equatorial Pacific is the <b>Walker circulation</b>.</p>`,
          hi: `<p>पेटियों के बीच <b>ग्रहीय पवनें</b> चलती हैं। उपोष्ण उच्च दाब से भूमध्य रेखा की ओर <b>व्यापारिक पवनें</b> चलती हैं — मुड़कर उत्तरी गोलार्ध में उत्तर-पूर्वी और दक्षिणी में दक्षिण-पूर्वी व्यापारिक पवनें बनती हैं। उपोष्ण उच्च दाब से उपध्रुवीय निम्न दाब की ओर <b>पछुआ पवनें (westerlies)</b> चलती हैं; दक्षिणी गोलार्ध में ये अधिक तेज़ और स्थिर हैं क्योंकि उन्हें रोकने को स्थल कम है — "गरजता चालीसा, प्रचंड पचासा, चीखता साठा"। ध्रुवों से <b>ध्रुवीय पूर्वी पवनें</b> चलती हैं। ऊर्ध्वाधर रूप में ये तीन कोशिकाएँ बनाती हैं (चित्र 2): उष्ण कटिबंध में तापीय <b>हैडली कोशिका</b> (जॉर्ज हैडली, 1735), मध्य अक्षांशों में <b>फ़ेरल कोशिका</b> (पड़ोसी कोशिकाओं से चलने वाली अप्रत्यक्ष कोशिका), और <b>ध्रुवीय कोशिका</b>। विषुवतीय प्रशांत पर पूर्व–पश्चिम कोशिका <b>वॉकर परिसंचरण</b> है।</p>`
        }
      },
      {
        title: { en: `Local winds and the föhn effect`, hi: `स्थानीय पवनें और फ़ॉन प्रभाव` },
        body: {
          en: `<p>Local winds are favourite match-list items. <b>Hot, dry</b>: Loo (north India), Sirocco (Sahara to Italy), Khamsin (Egypt), Harmattan (dry north-east wind over West Africa, called "the doctor" because it relieves humid heat), Brickfielder (Australia), Santa Ana (California). <b>Warm, dry descending</b>: Föhn (Alps), <b>Chinook</b> ("snow eater", Rocky Mountains), Zonda (Argentina). Diagram 3 shows why they are warm: moist air rising on the windward side cools and drops its moisture as rain; descending on the lee side, the now-dry air is compressed and warms at the faster dry rate, so it arrives warmer and drier than it started. <b>Cold</b>: Mistral (Rhône valley, France), Bora (Adriatic coast), Blizzard (polar regions), Pampero (Argentina). Daily winds: land and sea breezes; valley breezes up-slope by day, mountain breezes down-slope at night.</p>`,
          hi: `<p>स्थानीय पवनें सुमेलन की प्रिय सामग्री हैं। <b>गरम, शुष्क</b>: लू (उत्तर भारत), सिरोको (सहारा से इटली), खमसिन (मिस्र), हरमट्टन (पश्चिम अफ्रीका पर शुष्क उत्तर-पूर्वी पवन, आर्द्र गर्मी से राहत देने के कारण "डॉक्टर"), ब्रिकफ़ील्डर (ऑस्ट्रेलिया), सांता एना (कैलिफ़ोर्निया)। <b>गरम, शुष्क अवरोही</b>: फ़ॉन (आल्प्स), <b>चिनूक</b> ("हिम भक्षक", रॉकी पर्वत), ज़ोंडा (अर्जेंटीना)। चित्र 3 दिखाता है कि ये गरम क्यों होती हैं: पवनमुखी ढाल पर ऊपर उठती नम वायु ठंडी होकर नमी वर्षा के रूप में गिरा देती है; पवनविमुखी ढाल पर उतरते हुए अब शुष्क वायु दबकर तेज़ शुष्क दर से गरम होती है, इसलिए वह आरंभ से अधिक गरम और शुष्क पहुँचती है। <b>ठंडी</b>: मिस्ट्रल (रोन घाटी, फ़्रांस), बोरा (एड्रियाटिक तट), ब्लिज़र्ड (ध्रुवीय क्षेत्र), पैम्पेरो (अर्जेंटीना)। दैनिक पवनें: स्थल और समुद्री समीर; दिन में घाटी समीर ढाल पर ऊपर, रात में पर्वत समीर ढाल से नीचे।</p>`
        }
      },
      {
        title: { en: `Jet streams: rivers of fast air`, hi: `जेट धाराएँ: तेज़ वायु की नदियाँ` },
        body: {
          en: `<p>High up, near the tropopause (about 9–14 km), flow narrow bands of very fast wind called <b>jet streams</b>; most are <b>westerly</b>. The <b>subtropical westerly jet (STJ)</b> lies around 30° latitude at about 12 km, near the top of the Hadley cell (see Diagram 2). The <b>polar front jet (PFJ)</b> lies around 40°–60°, a little lower, and swings in large waves called <b>Rossby waves</b>. A special <b>tropical easterly jet (TEJ)</b> develops over peninsular India in summer, around 15°N. Why do we care? Jets steer cyclones and western disturbances, control the timing of monsoon onset (Topic 6), and aircraft use them to save fuel when flying eastward.</p>`,
          hi: `<p>ऊपर, क्षोभसीमा के पास (लगभग 9–14 किमी), बहुत तेज़ पवन की संकरी पट्टियाँ बहती हैं जिन्हें <b>जेट धाराएँ</b> कहते हैं; अधिकांश <b>पछुआ (westerly)</b> हैं। <b>उपोष्ण पछुआ जेट (STJ)</b> लगभग 30° अक्षांश पर लगभग 12 किमी ऊँचाई पर, हैडली कोशिका के शीर्ष के पास है (चित्र 2)। <b>ध्रुवीय वाताग्र जेट (PFJ)</b> लगभग 40°–60° पर, थोड़ा नीचे, बड़ी लहरों में झूलती है जिन्हें <b>रॉस्बी तरंगें</b> कहते हैं। एक विशेष <b>उष्णकटिबंधीय पूर्वी जेट (TEJ)</b> ग्रीष्म में प्रायद्वीपीय भारत पर, लगभग 15°उ पर, बनती है। हमें क्यों परवाह है? जेट धाराएँ चक्रवातों और पश्चिमी विक्षोभों को दिशा देती हैं, मानसून के आगमन का समय नियंत्रित करती हैं (टॉपिक 6), और विमान पूर्व की ओर उड़ते समय ईंधन बचाने के लिए इनका उपयोग करते हैं।</p>`
        }
      },
      {
        title: { en: `Remember this in the exam`, hi: `परीक्षा में यह याद रखें` },
        body: {
          en: `<p>Four belts per hemisphere: <b>equatorial low (thermal) – subtropical high (dynamic) – subpolar low (dynamic) – polar high (thermal)</b>. Horse latitudes = subtropical high; doldrums = equatorial low. Coriolis: right in the north, left in the south, zero at the equator. Westerlies are stronger in the south because of less land — a classic Assertion–Reason pair where both are true and R explains A. Local-wind pairs: Chinook–Rockies, Mistral–Rhône, Harmattan–West Africa, Sirocco–Sahara/Italy. Jet streams are mostly westerly; the TEJ over India is the exception. In an answer, draw Diagram 1 or 2 — examiners expect a labelled globe or cell diagram here.</p>`,
          hi: `<p>हर गोलार्ध में चार पेटियाँ: <b>विषुवतीय निम्न (तापीय) – उपोष्ण उच्च (गतिक) – उपध्रुवीय निम्न (गतिक) – ध्रुवीय उच्च (तापीय)</b>। अश्व अक्षांश = उपोष्ण उच्च; डोलड्रम = विषुवतीय निम्न। कोरिऑलिस: उत्तर में दाएँ, दक्षिण में बाएँ, भूमध्य रेखा पर शून्य। कम स्थल के कारण दक्षिण में पछुआ अधिक प्रबल — अभिकथन–कारण का क्लासिक जोड़ा जहाँ दोनों सही हैं और R, A की व्याख्या करता है। स्थानीय पवन जोड़े: चिनूक–रॉकी, मिस्ट्रल–रोन, हरमट्टन–पश्चिम अफ्रीका, सिरोको–सहारा/इटली। जेट धाराएँ अधिकतर पछुआ हैं; भारत पर TEJ अपवाद है। उत्तर में चित्र 1 या 2 बनाइए — यहाँ परीक्षक नामांकित ग्लोब या कोशिका चित्र की अपेक्षा करते हैं।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Pressure belts and planetary winds`, hi: `वायुदाब पेटियाँ और ग्रहीय पवनें` },
        svg: `<svg class="dg" viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg">
<circle class="f1" cx="200" cy="210" r="180"/><circle class="ln" cx="200" cy="210" r="180"/>
<line class="ln" x1="20" y1="210" x2="122" y2="210"/><line class="ln" x1="278" y1="210" x2="380" y2="210"/>
<line class="dash" x1="44" y1="120" x2="140" y2="120"/><line class="dash" x1="260" y1="120" x2="356" y2="120"/>
<line class="dash" x1="44" y1="300" x2="140" y2="300"/><line class="dash" x1="260" y1="300" x2="356" y2="300"/>
<line class="dash" x1="110" y1="54" x2="155" y2="54"/><line class="dash" x1="245" y1="54" x2="290" y2="54"/>
<line class="dash" x1="110" y1="366" x2="155" y2="366"/><line class="dash" x1="245" y1="366" x2="290" y2="366"/>
<text class="tb" x="200" y="214" text-anchor="middle">Equatorial Low (ITCZ)</text>
<text class="ts" x="200" y="228" text-anchor="middle">(doldrums)</text>
<text class="tb" x="200" y="124" text-anchor="middle">Subtropical High</text><text class="ts" x="200" y="137" text-anchor="middle">(horse latitudes)</text>
<text class="tb" x="200" y="304" text-anchor="middle">Subtropical High</text><text class="ts" x="200" y="317" text-anchor="middle">(horse latitudes)</text>
<text class="tb" x="200" y="58" text-anchor="middle">Subpolar Low</text><text class="tb" x="200" y="370" text-anchor="middle">Subpolar Low</text>
<text class="ts" x="200" y="22" text-anchor="middle">Polar High (90°N)</text><text class="ts" x="200" y="406" text-anchor="middle">Polar High (90°S)</text>
<text class="ts" x="200" y="42" text-anchor="middle">Easterlies</text><text class="ts" x="200" y="386" text-anchor="middle">Easterlies</text>
<text class="tb" x="110" y="172" text-anchor="middle">NE Trades</text><text class="tb" x="110" y="258" text-anchor="middle">SE Trades</text>
<text class="tb" x="130" y="95" text-anchor="middle">Westerlies</text><text class="tb" x="130" y="340" text-anchor="middle">Westerlies</text>
<line class="ln" x1="310" y1="145" x2="270" y2="192" marker-end="url(#arr)"/><line class="ln" x1="260" y1="145" x2="220" y2="192" marker-end="url(#arr)"/>
<line class="ln" x1="310" y1="280" x2="270" y2="235" marker-end="url(#arr)"/><line class="ln" x1="355" y1="280" x2="318" y2="238" marker-end="url(#arr)"/>
<line class="ln" x1="230" y1="112" x2="262" y2="72" marker-end="url(#arr)"/><line class="ln" x1="280" y1="112" x2="310" y2="78" marker-end="url(#arr)"/>
<line class="ln" x1="240" y1="324" x2="268" y2="356" marker-end="url(#arr)"/><line class="ln" x1="285" y1="324" x2="310" y2="350" marker-end="url(#arr)"/>
<text class="ts" x="30" y="205">0°</text><text class="ts" x="50" y="114">30°N</text><text class="ts" x="50" y="294">30°S</text>
</svg>`,
        caption: {
          en: `Four pressure belts in each hemisphere and the winds between them. Arrows show the direction the winds blow after Coriolis deflection: NE and SE trades towards the ITCZ, westerlies towards the subpolar lows.`,
          hi: `हर गोलार्ध में चार वायुदाब पेटियाँ और उनके बीच की पवनें। तीर कोरिऑलिस विक्षेपण के बाद पवनों की दिशा दिखाते हैं: उत्तर-पूर्वी और दक्षिण-पूर्वी व्यापारिक पवनें (NE/SE Trades) ITCZ की ओर, पछुआ पवनें (Westerlies) उपध्रुवीय निम्न दाब (Subpolar Low) की ओर। Equatorial Low = विषुवतीय निम्न, Subtropical High = उपोष्ण उच्च (अश्व अक्षांश), Polar High = ध्रुवीय उच्च, Easterlies = ध्रुवीय पूर्वी पवनें।`
        }
      },
      {
        title: { en: `Three-cell model of general circulation (northern hemisphere)`, hi: `सामान्य परिसंचरण का त्रि-कोशिकीय मॉडल (उत्तरी गोलार्ध)` },
        svg: `<svg class="dg" viewBox="0 0 400 310" xmlns="http://www.w3.org/2000/svg">
<path class="dash" d="M30 40 L146 50"/><path class="dash" d="M150 75 L380 120"/>
<text class="ts" x="326" y="100">Tropopause</text>
<line class="ln" x1="30" y1="250" x2="388" y2="250"/>
<path class="hot" d="M45 225 L45 85" marker-end="url(#arr)"/><path class="ln" d="M52 72 L118 72" marker-end="url(#arr)"/><path class="ln" d="M132 85 L132 225" marker-end="url(#arr)"/><path class="ln" d="M120 238 L58 238" marker-end="url(#arr)"/>
<path class="ln" d="M160 112 L160 225" marker-end="url(#arr)"/><path class="ln" d="M172 238 L238 238" marker-end="url(#arr)"/><path class="hot" d="M250 225 L250 112" marker-end="url(#arr)"/><path class="ln" d="M238 100 L172 100" marker-end="url(#arr)"/>
<path class="hot" d="M276 225 L276 142" marker-end="url(#arr)"/><path class="ln" d="M288 130 L356 130" marker-end="url(#arr)"/><path class="cool" d="M368 142 L368 225" marker-end="url(#arr)"/><path class="ln" d="M356 238 L288 238" marker-end="url(#arr)"/>
<text class="tb" x="88" y="150" text-anchor="middle">Hadley</text><text class="ts" x="88" y="164" text-anchor="middle">cell</text>
<text class="tb" x="205" y="170" text-anchor="middle">Ferrel</text><text class="ts" x="205" y="184" text-anchor="middle">cell</text>
<text class="tb" x="322" y="185" text-anchor="middle">Polar</text><text class="ts" x="322" y="199" text-anchor="middle">cell</text>
<circle class="F4" cx="147" cy="56" r="6"/><text class="ts" x="157" y="52">STJ</text>
<circle class="F1" cx="263" cy="92" r="6"/><text class="ts" x="273" y="88">PFJ</text>
<text class="ts" x="88" y="264" text-anchor="middle">NE trades</text><text class="ts" x="205" y="264" text-anchor="middle">Westerlies</text><text class="ts" x="322" y="264" text-anchor="middle">Polar easterlies</text>
<text class="ts" x="30" y="282" text-anchor="middle">0°</text><text class="ts" x="147" y="282" text-anchor="middle">30°</text><text class="ts" x="263" y="282" text-anchor="middle">60°</text><text class="ts" x="386" y="282" text-anchor="end">90°N</text>
<text class="ts" x="14" y="298">ITCZ (Low)</text><text class="ts" x="147" y="298" text-anchor="middle">High</text><text class="ts" x="263" y="298" text-anchor="middle">Low</text><text class="ts" x="386" y="298" text-anchor="end">High</text>
</svg>`,
        caption: {
          en: `Air rises at the equator and at 60° (red arrows) and sinks at 30° and at the pole. The Hadley and Polar cells are thermally direct; the Ferrel cell in between turns the opposite way. Jet streams (STJ, PFJ) blow near the tropopause breaks.`,
          hi: `वायु भूमध्य रेखा और 60° पर ऊपर उठती है (लाल तीर) और 30° तथा ध्रुव पर नीचे बैठती है। हैडली (Hadley) और ध्रुवीय (Polar) कोशिकाएँ तापीय प्रत्यक्ष हैं; बीच की फ़ेरल (Ferrel) कोशिका उलटी दिशा में घूमती है। सतह पर: व्यापारिक पवनें, पछुआ, ध्रुवीय पूर्वी पवनें। जेट धाराएँ (STJ = उपोष्ण जेट, PFJ = ध्रुवीय वाताग्र जेट) क्षोभसीमा (Tropopause) के टूटने के पास बहती हैं।`
        }
      },
      {
        title: { en: `Föhn / Chinook effect`, hi: `फ़ॉन / चिनूक प्रभाव` },
        svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<polygon class="f8" points="100,220 200,60 300,220"/><polygon class="ln" points="100,220 200,60 300,220"/>
<line class="ln" x1="8" y1="220" x2="392" y2="220"/>
<ellipse class="f6" cx="150" cy="110" rx="40" ry="18"/>
<line class="cool" x1="132" y1="132" x2="126" y2="152"/><line class="cool" x1="148" y1="132" x2="142" y2="152"/><line class="cool" x1="164" y1="132" x2="158" y2="152"/>
<path class="cool" d="M20 200 L95 196 Q150 140 196 52"/>
<path class="hot" d="M204 52 Q250 140 305 196 L384 200" marker-end="url(#arr)"/>
<text class="ts" x="140" y="86" text-anchor="middle">Clouds + rain</text>
<text class="ts" x="20" y="170">Moist air rises,</text><text class="ts" x="20" y="184">cools, condenses</text>
<text class="tb" x="386" y="120" text-anchor="end">Föhn / Chinook</text>
<text class="ts" x="386" y="140" text-anchor="end">Dry air sinks,</text><text class="ts" x="386" y="154" text-anchor="end">warms (compression)</text>
<text class="ts" x="14" y="234">Windward side</text><text class="ts" x="386" y="234" text-anchor="end">Leeward: rain shadow</text>
</svg>`,
        caption: {
          en: `Moist air cools as it rises on the windward side and loses moisture as rain. On the lee side the dry air sinks and warms by compression at the faster dry rate, arriving as a warm, dry wind — Föhn in the Alps, Chinook in the Rockies.`,
          hi: `पवनमुखी ढाल (Windward side) पर ऊपर उठती नम वायु ठंडी होकर नमी वर्षा के रूप में खो देती है। पवनविमुखी ढाल (Leeward) पर शुष्क वायु नीचे उतरते हुए दबाव से तेज़ शुष्क दर पर गरम होती है और गरम, शुष्क पवन बनकर पहुँचती है — आल्प्स में फ़ॉन, रॉकी में चिनूक। Rain shadow = वृष्टि छाया।`
        }
      }
    ],
    mistakes: [
      { en: `Subtropical highs and subpolar lows are dynamic; equatorial low and polar highs are thermal.`, hi: `उपोष्ण उच्च और उपध्रुवीय निम्न गतिक हैं; विषुवतीय निम्न और ध्रुवीय उच्च तापीय हैं।` },
      { en: `Horse latitudes are the subtropical highs (~30°–35°), not the equatorial calms (doldrums).`, hi: `अश्व अक्षांश उपोष्ण उच्च दाब (~30°–35°) हैं, विषुवतीय शांत पेटी (डोलड्रम) नहीं।` },
      { en: `Chinook is a warm wind of the Rockies; Mistral is a cold wind of the Rhône valley. Do not mix hot and cold winds.`, hi: `चिनूक रॉकी की गरम पवन है; मिस्ट्रल रोन घाटी की ठंडी पवन। गरम और ठंडी पवनों को न मिलाएँ।` },
      { en: `Most jet streams are westerly; only the tropical easterly jet (TEJ) over India in summer is easterly.`, hi: `अधिकांश जेट धाराएँ पछुआ हैं; केवल ग्रीष्म में भारत पर उष्णकटिबंधीय पूर्वी जेट (TEJ) पूर्वी है।` }
    ],
    check: [
      { q: { en: `What is the average sea-level pressure?`, hi: `समुद्र तल पर औसत वायुदाब कितना है?` }, a: { en: `About 1013.25 mb.`, hi: `लगभग 1013.25 मिलीबार।` } },
      { q: { en: `Where is the Coriolis force zero?`, hi: `कोरिऑलिस बल कहाँ शून्य है?` }, a: { en: `At the equator.`, hi: `भूमध्य रेखा पर।` } },
      { q: { en: `Why are westerlies stronger in the southern hemisphere?`, hi: `दक्षिणी गोलार्ध में पछुआ पवनें अधिक प्रबल क्यों हैं?` }, a: { en: `Less land (more ocean), so less friction and obstruction.`, hi: `कम स्थल (अधिक महासागर), इसलिए कम घर्षण और रुकावट।` } },
      { q: { en: `Which local wind is called the "snow eater"?`, hi: `किस स्थानीय पवन को "हिम भक्षक" कहते हैं?` }, a: { en: `Chinook (Rocky Mountains).`, hi: `चिनूक (रॉकी पर्वत)।` } },
      { q: { en: `What is a geostrophic wind?`, hi: `भूविक्षेपी पवन क्या है?` }, a: { en: `Upper-air wind blowing parallel to isobars when pressure gradient and Coriolis force balance.`, hi: `ऊपरी वायु की पवन जो दाब प्रवणता और कोरिऑलिस बल के संतुलन पर समदाब रेखाओं के समानांतर चलती है।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g2-t4': {
    level: 2,
    minutes: 30,
    before: {
      en: `Recall the pressure belts and the meeting of westerlies and polar easterlies at about 60° (Topic 3) — that meeting zone is the polar front.`,
      hi: `वायुदाब पेटियाँ और लगभग 60° पर पछुआ तथा ध्रुवीय पूर्वी पवनों का मिलन (टॉपिक 3) याद करें — वही मिलन क्षेत्र ध्रुवीय वाताग्र है।`
    },
    goals: [
      { en: `Define an air mass and the conditions of a source region.`, hi: `वायुराशि और उद्गम क्षेत्र की दशाएँ परिभाषित कर सकें।` },
      { en: `Classify air masses (cP, mP, cT, mT) with source regions.`, hi: `वायुराशियों (cP, mP, cT, mT) का उद्गम क्षेत्रों सहित वर्गीकरण कर सकें।` },
      { en: `Compare cold and warm fronts by slope, clouds and rainfall, and draw both.`, hi: `ठंडे और गरम वाताग्रों की ढाल, बादल और वर्षा के आधार पर तुलना कर सकें और दोनों के चित्र बना सकें।` }
    ],
    steps: [
      {
        title: { en: `Air with a home address`, hi: `घर के पते वाली वायु` },
        body: {
          en: `<p>In winter, north India sometimes shivers in a cold wave, and at other times feels mild and damp. The air is different because it <b>came from different places</b>. When a huge body of air sits for days over a large, uniform surface — the snowy plains of Siberia, the hot Sahara, a warm tropical ocean — it takes on that surface’s temperature and moisture. Such a body, hundreds to thousands of kilometres across and fairly uniform at each level, is an <b>air mass</b>. The area where it forms is its <b>source region</b>. A good source region must be <b>large, uniform</b> (all land or all sea) and have <b>calm, slowly sinking air</b>, as under a high-pressure area, so the air has time to adjust.</p>`,
          hi: `<p>शीत ऋतु में उत्तर भारत कभी शीत लहर में काँपता है, तो कभी हल्की नम ठंड महसूस करता है। वायु अलग है क्योंकि वह <b>अलग-अलग स्थानों से आई</b> है। जब वायु का विशाल पिंड कई दिनों तक किसी बड़े, एकसमान धरातल पर टिकता है — साइबेरिया के बर्फ़ीले मैदान, गरम सहारा, गरम उष्णकटिबंधीय महासागर — तो वह उस धरातल का तापमान और नमी ग्रहण कर लेता है। सैकड़ों से हज़ारों किलोमीटर फैला और हर स्तर पर लगभग एकसमान ऐसा पिंड <b>वायुराशि (air mass)</b> है। जहाँ यह बनती है वह उसका <b>उद्गम क्षेत्र (source region)</b> है। अच्छा उद्गम क्षेत्र <b>विशाल, एकसमान</b> (पूरा स्थल या पूरा सागर) हो और वहाँ उच्च दाब की तरह <b>शांत, धीरे नीचे बैठती वायु</b> हो, ताकि वायु को समायोजित होने का समय मिले।</p>`
        }
      },
      {
        title: { en: `Naming air masses`, hi: `वायुराशियों का नामकरण` },
        body: {
          en: `<p>The Bergen school meteorologist <b>Tor Bergeron</b> gave a simple code (Diagram 3). The first small letter tells moisture: <b>c</b> = continental (dry), <b>m</b> = maritime (moist). The capital letter tells temperature: <b>T</b> = tropical, <b>P</b> = polar, <b>A</b> = Arctic/Antarctic, <b>E</b> = equatorial. So <b>cP</b> is cold and dry (Siberia, northern Canada); <b>mP</b> is cool and moist (northern Pacific and Atlantic); <b>cT</b> is hot and dry (Sahara, Arabia, Thar); <b>mT</b> is warm and moist (Gulf of Mexico, subtropical oceans). Extra letters: <b>k</b> means the air is colder than the surface it moves over, and <b>w</b> means it is warmer. Learn the four source regions — they appear in match-list questions.</p>`,
          hi: `<p>बर्गेन संप्रदाय के मौसम वैज्ञानिक <b>टॉर बर्जरॉन</b> ने एक सरल कोड दिया (चित्र 3)। पहला छोटा अक्षर नमी बताता है: <b>c</b> = महाद्वीपीय (शुष्क), <b>m</b> = सामुद्रिक (नम)। बड़ा अक्षर तापमान बताता है: <b>T</b> = उष्णकटिबंधीय, <b>P</b> = ध्रुवीय, <b>A</b> = आर्कटिक/अंटार्कटिक, <b>E</b> = विषुवतीय। इसलिए <b>cP</b> ठंडी और शुष्क (साइबेरिया, उत्तरी कनाडा); <b>mP</b> ठंडी और नम (उत्तरी प्रशांत और अटलांटिक); <b>cT</b> गरम और शुष्क (सहारा, अरब, थार); <b>mT</b> गरम और नम (मेक्सिको की खाड़ी, उपोष्ण महासागर)। अतिरिक्त अक्षर: <b>k</b> का अर्थ है वायु जिस धरातल पर चल रही है उससे ठंडी है, और <b>w</b> का अर्थ गरम। चार उद्गम क्षेत्र याद करें — ये सुमेलन प्रश्नों में आते हैं।</p>`
        }
      },
      {
        title: { en: `Air masses change as they travel`, hi: `यात्रा में वायुराशियाँ बदलती हैं` },
        body: {
          en: `<p>An air mass does not stay at home. As it moves, the surface below changes it. If <b>cold air moves over a warmer surface</b> (k type), it is heated from below, becomes <b>unstable</b>, and rising currents give cumulus clouds and showers. If <b>warm air moves over a colder surface</b> (w type), its lower layer is chilled, it becomes <b>stable</b>, and we get fog, low stratus and drizzle rather than storms. Think of hot tea: put a cold lid over it and steam condenses on the lid. This idea of stability explains much everyday weather — and it explains what happens when two very different air masses meet.</p>`,
          hi: `<p>वायुराशि घर पर नहीं रुकती। चलते हुए नीचे का धरातल उसे बदल देता है। यदि <b>ठंडी वायु गरम धरातल पर चले</b> (k प्रकार), तो वह नीचे से गरम होकर <b>अस्थिर</b> हो जाती है, और ऊपर उठती धाराएँ कपासी बादल और बौछारें देती हैं। यदि <b>गरम वायु ठंडे धरातल पर चले</b> (w प्रकार), तो उसकी निचली परत ठंडी होकर वह <b>स्थिर</b> हो जाती है, और तूफ़ान के बजाय कोहरा, नीचे स्तरी बादल और फुहार मिलती है। गरम चाय सोचिए: उस पर ठंडा ढक्कन रखें तो भाप ढक्कन पर संघनित होती है। स्थिरता का यह विचार रोज़ के बहुत से मौसम को समझाता है — और यह भी कि जब दो बहुत अलग वायुराशियाँ मिलती हैं तो क्या होता है।</p>`
        }
      },
      {
        title: { en: `Fronts and the cold front`, hi: `वाताग्र और ठंडा वाताग्र` },
        body: {
          en: `<p>Two air masses of different temperature and density do not mix easily; they meet along a sloping boundary called a <b>front</b>. Its formation is <b>frontogenesis</b> and its dying away is frontolysis. Fronts are mainly a <b>mid-latitude</b> feature, because tropical air masses are too similar to make sharp fronts. At a <b>cold front</b> (Diagram 1) heavy cold air pushes under warm air like a wedge or a snow-plough. The boundary is <b>steep</b>, so warm moist air is forced up quickly, building towering <b>cumulonimbus</b> clouds. The result is a narrow belt of <b>thunderstorms and short, heavy showers</b>, gusty winds, then a sharp drop in temperature and clearing skies after the front passes.</p>`,
          hi: `<p>भिन्न तापमान और घनत्व वाली दो वायुराशियाँ आसानी से नहीं मिलतीं; वे एक ढलवाँ सीमा पर मिलती हैं जिसे <b>वाताग्र (front)</b> कहते हैं। इसका बनना <b>वाताग्र-जनन (frontogenesis)</b> और मिटना वाताग्र-क्षय है। वाताग्र मुख्यतः <b>मध्य अक्षांशों</b> की विशेषता हैं, क्योंकि उष्णकटिबंधीय वायुराशियाँ तीखे वाताग्र बनाने के लिए बहुत समान होती हैं। <b>ठंडे वाताग्र</b> (चित्र 1) पर भारी ठंडी वायु गरम वायु के नीचे फन्नी या बर्फ़-हल की तरह घुसती है। सीमा <b>खड़ी</b> होती है, इसलिए गरम नम वायु तेज़ी से ऊपर धकेली जाती है और ऊँचे <b>कपासी-वर्षी (cumulonimbus)</b> बादल बनते हैं। परिणाम: <b>गरज-तूफ़ान और छोटी, भारी बौछारों</b> की संकरी पट्टी, झोंकेदार पवन, फिर वाताग्र गुज़रने पर तापमान में तेज़ गिरावट और साफ़ आकाश।</p>`
        }
      },
      {
        title: { en: `The warm front`, hi: `गरम वाताग्र` },
        body: {
          en: `<p>At a <b>warm front</b> (Diagram 2) warm air advances and slides <b>gently up</b> over the retreating cold air, like a car driving slowly up a long ramp. Because the slope is gentle, clouds spread over hundreds of kilometres ahead of the surface front, in a regular sequence: high, thin <b>cirrus</b> first, then <b>cirrostratus</b> (which may make a halo round the Sun), then <b>altostratus</b>, and finally low, thick <b>nimbostratus</b> near the front. Rain is <b>light to moderate, steady and long-lasting</b>, falling over a wide area. So if you see cirrus thickening into a grey sheet over a day, a warm front and steady rain are probably on the way — an old forecasting rule.</p>`,
          hi: `<p><b>गरम वाताग्र</b> (चित्र 2) पर गरम वायु आगे बढ़कर पीछे हटती ठंडी वायु के ऊपर <b>धीरे-धीरे</b> चढ़ती है, जैसे कार लंबी ढलान पर धीरे चढ़ती है। ढाल मंद होने से बादल सतही वाताग्र से सैकड़ों किलोमीटर आगे तक नियमित क्रम में फैलते हैं: पहले ऊँचे, पतले <b>पक्षाभ (cirrus)</b>, फिर <b>पक्षाभ-स्तरी (cirrostratus)</b> (जो सूर्य के चारों ओर प्रभामंडल बना सकते हैं), फिर <b>मध्य-स्तरी (altostratus)</b>, और अंत में वाताग्र के पास नीचे, मोटे <b>वर्षा-स्तरी (nimbostratus)</b>। वर्षा <b>हल्की से मध्यम, स्थिर और लंबी</b> होती है और विस्तृत क्षेत्र में गिरती है। इसलिए यदि एक दिन में पक्षाभ बादल मोटी धूसर चादर बनते दिखें, तो संभवतः गरम वाताग्र और लगातार वर्षा आने वाली है — एक पुराना पूर्वानुमान नियम।</p>`
        }
      },
      {
        title: { en: `Occluded and stationary fronts; the Bergen school`, hi: `अधिविष्ट और स्थिर वाताग्र; बर्गेन संप्रदाय` },
        body: {
          en: `<p>Cold fronts usually move faster than warm fronts. When a cold front catches up with a warm front, it lifts the warm air completely off the ground — an <b>occluded front</b>, the last stage of a temperate cyclone. When neither air mass advances, the boundary is a <b>stationary front</b>. On weather maps a cold front is drawn with blue triangles, a warm front with red semicircles, an occluded front with both on one line, and a stationary front with alternating triangles and semicircles on opposite sides. These ideas came from the <b>Bergen school</b> in Norway — Vilhelm and Jacob Bjerknes, Halvor Solberg and Tor Bergeron — around 1918–1922, whose <b>polar front theory</b> explained temperate cyclones as waves on the polar front (Topic 5).</p>`,
          hi: `<p>ठंडे वाताग्र प्रायः गरम वाताग्रों से तेज़ चलते हैं। जब ठंडा वाताग्र गरम वाताग्र को पकड़ लेता है, तो वह गरम वायु को पूरी तरह धरातल से ऊपर उठा देता है — <b>अधिविष्ट वाताग्र (occluded front)</b>, शीतोष्ण चक्रवात की अंतिम अवस्था। जब कोई भी वायुराशि आगे न बढ़े, तो सीमा <b>स्थिर वाताग्र</b> है। मौसम मानचित्र पर ठंडा वाताग्र नीले त्रिकोणों से, गरम वाताग्र लाल अर्धवृत्तों से, अधिविष्ट वाताग्र एक ही रेखा पर दोनों से, और स्थिर वाताग्र विपरीत ओर बारी-बारी त्रिकोण और अर्धवृत्त से दिखाया जाता है। ये विचार नॉर्वे के <b>बर्गेन संप्रदाय</b> — विल्हेम और जैकब ब्यर्कनेस, हाल्वोर सोलबर्ग और टॉर बर्जरॉन — से लगभग 1918–1922 में आए, जिनके <b>ध्रुवीय वाताग्र सिद्धांत</b> ने शीतोष्ण चक्रवातों को ध्रुवीय वाताग्र पर लहरों के रूप में समझाया (टॉपिक 5)।</p>`
        }
      },
      {
        title: { en: `Remember this in the exam`, hi: `परीक्षा में यह याद रखें` },
        body: {
          en: `<p>Make a two-column table in your head. <b>Cold front</b>: steep slope, cold air undercuts, cumulonimbus, thunderstorms, short heavy rain, temperature falls after passage. <b>Warm front</b>: gentle slope, warm air overrides, cirrus → cirrostratus → altostratus → nimbostratus, long steady rain. Occlusion = cold front overtakes warm front. Air-mass pairs: cP–Siberia/Canada, cT–Sahara/Thar, mT–Gulf of Mexico, mP–northern Pacific and Atlantic. Polar front theory = Bergen school (Bjerknes). In a descriptive answer, draw both fronts side by side; label the slope, cloud types and type of rain.</p>`,
          hi: `<p>मन में दो स्तंभ वाली तालिका बनाइए। <b>ठंडा वाताग्र</b>: खड़ी ढाल, ठंडी वायु नीचे घुसती है, कपासी-वर्षी, गरज-तूफ़ान, छोटी भारी वर्षा, गुज़रने के बाद तापमान गिरता है। <b>गरम वाताग्र</b>: मंद ढाल, गरम वायु ऊपर चढ़ती है, पक्षाभ → पक्षाभ-स्तरी → मध्य-स्तरी → वर्षा-स्तरी, लंबी स्थिर वर्षा। अधिविष्टन = ठंडा वाताग्र गरम को पकड़ लेता है। वायुराशि जोड़े: cP–साइबेरिया/कनाडा, cT–सहारा/थार, mT–मेक्सिको की खाड़ी, mP–उत्तरी प्रशांत और अटलांटिक। ध्रुवीय वाताग्र सिद्धांत = बर्गेन संप्रदाय (ब्यर्कनेस)। वर्णनात्मक उत्तर में दोनों वाताग्र साथ-साथ बनाइए; ढाल, बादलों के प्रकार और वर्षा का प्रकार नामांकित कीजिए।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Cold front in cross-section`, hi: `अनुप्रस्थ काट में ठंडा वाताग्र` },
        svg: `<svg class="dg" viewBox="0 0 400 244" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="30" width="384" height="190"/>
<path class="f1" d="M8 220 L225 220 Q190 212 170 160 L120 30 L8 30 Z"/>
<path class="ln" d="M225 220 Q190 212 170 160 L120 30"/>
<polygon class="f6" points="165,150 175,112 190,80 175,60 262,55 228,76 216,112 226,150"/>
<line class="cool" x1="180" y1="160" x2="174" y2="196"/><line class="cool" x1="195" y1="160" x2="189" y2="200"/><line class="cool" x1="210" y1="160" x2="204" y2="204"/>
<line class="ln" x1="40" y1="190" x2="130" y2="190" marker-end="url(#arr)"/>
<path class="hot" d="M330 205 L250 190 Q215 170 205 130" marker-end="url(#arr)"/>
<text class="tb" x="60" y="130" text-anchor="middle">Cold air</text><text class="ts" x="60" y="144" text-anchor="middle">(dense)</text>
<text class="tb" x="320" y="110" text-anchor="middle">Warm, moist air</text>
<text class="ts" x="215" y="46" text-anchor="middle">Cumulonimbus</text>
<text class="ts" x="14" y="60">Steep front</text><line class="ln2" x1="72" y1="57" x2="130" y2="57"/>
<text class="ts" x="320" y="160" text-anchor="middle">Heavy, short showers,</text><text class="ts" x="320" y="174" text-anchor="middle">thunderstorms</text>
<line class="ln" x1="8" y1="220" x2="392" y2="220"/>
<polygon class="F1" points="225,220 235,220 230,211"/>
<text class="ts" x="120" y="236" text-anchor="middle">front moves →</text>
</svg>`,
        caption: {
          en: `Dense cold air (blue) wedges under warm moist air (orange). The steep front forces rapid uplift, building cumulonimbus clouds with short, heavy showers and thunderstorms.`,
          hi: `घनी ठंडी वायु (नीली) गरम नम वायु (नारंगी) के नीचे फन्नी की तरह घुसती है। खड़ा वाताग्र (Steep front) तेज़ उत्थान कराता है, जिससे कपासी-वर्षी (Cumulonimbus) बादल और छोटी भारी बौछारें व गरज-तूफ़ान आते हैं। नीला त्रिकोण = ठंडे वाताग्र का मानचित्र चिह्न।`
        }
      },
      {
        title: { en: `Warm front in cross-section`, hi: `अनुप्रस्थ काट में गरम वाताग्र` },
        svg: `<svg class="dg" viewBox="0 0 400 244" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="30" width="384" height="190"/>
<polygon class="f1" points="90,220 392,80 392,220"/>
<line class="ln" x1="90" y1="220" x2="392" y2="80"/>
<ellipse class="f6" cx="160" cy="165" rx="45" ry="14"/><ellipse class="f6" cx="240" cy="128" rx="40" ry="9"/><ellipse class="f6" cx="305" cy="98" rx="35" ry="6"/><ellipse class="f6" cx="355" cy="64" rx="28" ry="5"/>
<text class="ts" x="160" y="169" text-anchor="middle">Nimbostratus</text><text class="ts" x="240" y="132" text-anchor="middle">Altostratus</text><text class="ts" x="305" y="86" text-anchor="middle">Cirrostratus</text><text class="ts" x="355" y="52" text-anchor="middle">Cirrus</text>
<line class="cool" x1="130" y1="182" x2="128" y2="210"/><line class="cool" x1="145" y1="182" x2="143" y2="204"/><line class="cool" x1="160" y1="182" x2="158" y2="198"/><line class="cool" x1="175" y1="182" x2="173" y2="192"/>
<path class="hot" d="M30 205 L95 200 L150 176" marker-end="url(#arr)"/>
<text class="tb" x="70" y="80" text-anchor="middle">Warm air</text><text class="ts" x="70" y="94" text-anchor="middle">rises gently</text>
<text class="tb" x="330" y="190" text-anchor="middle">Cold air (dense)</text>
<line class="ln" x1="8" y1="220" x2="392" y2="220"/>
<path class="F4" d="M84 220 A6 6 0 0 1 96 220 Z"/>
<text class="ts" x="150" y="236" text-anchor="middle">Long, steady rain over a wide area</text>
</svg>`,
        caption: {
          en: `Warm air slides gently up over the cold wedge. Ahead of the surface front the clouds lower and thicken in sequence: cirrus, cirrostratus, altostratus, nimbostratus, with long, steady rain near the front.`,
          hi: `गरम वायु ठंडी फन्नी के ऊपर धीरे-धीरे चढ़ती है। सतही वाताग्र से आगे बादल क्रम से नीचे और मोटे होते हैं: पक्षाभ (Cirrus), पक्षाभ-स्तरी (Cirrostratus), मध्य-स्तरी (Altostratus), वर्षा-स्तरी (Nimbostratus); वाताग्र के पास लंबी, स्थिर वर्षा। लाल अर्धवृत्त = गरम वाताग्र का मानचित्र चिह्न।`
        }
      },
      {
        title: { en: `Air mass classification (Bergeron)`, hi: `वायुराशि वर्गीकरण (बर्जरॉन)` },
        svg: `<svg class="dg" viewBox="0 0 400 244" xmlns="http://www.w3.org/2000/svg">
<rect class="f6" x="90" y="30" width="150" height="30"/><rect class="f6" x="240" y="30" width="150" height="30"/>
<rect class="f6" x="10" y="60" width="80" height="70"/><rect class="f6" x="10" y="130" width="80" height="70"/>
<rect class="f1" x="90" y="60" width="150" height="70"/><rect class="f7" x="240" y="60" width="150" height="70"/>
<rect class="f3" x="90" y="130" width="150" height="70"/><rect class="f4" x="240" y="130" width="150" height="70"/>
<rect class="ln" x="90" y="30" width="300" height="170"/><rect class="ln" x="10" y="60" width="80" height="140"/>
<line class="ln" x1="240" y1="30" x2="240" y2="200"/><line class="ln" x1="10" y1="130" x2="390" y2="130"/><line class="ln" x1="90" y1="60" x2="390" y2="60"/>
<text class="tb" x="165" y="50" text-anchor="middle">c: continental (dry)</text><text class="tb" x="315" y="50" text-anchor="middle">m: maritime (moist)</text>
<text class="tb" x="50" y="92" text-anchor="middle">P: Polar</text><text class="ts" x="50" y="106" text-anchor="middle">(cold)</text>
<text class="tb" x="50" y="162" text-anchor="middle">T: Tropical</text><text class="ts" x="50" y="176" text-anchor="middle">(warm)</text>
<text class="tb" x="165" y="90" text-anchor="middle">cP: cold, dry</text><text class="ts" x="165" y="108" text-anchor="middle">Siberia, N Canada</text>
<text class="tb" x="315" y="90" text-anchor="middle">mP: cool, moist</text><text class="ts" x="315" y="108" text-anchor="middle">N Pacific, N Atlantic</text>
<text class="tb" x="165" y="160" text-anchor="middle">cT: hot, dry</text><text class="ts" x="165" y="178" text-anchor="middle">Sahara, Arabia, Thar</text>
<text class="tb" x="315" y="160" text-anchor="middle">mT: warm, moist</text><text class="ts" x="315" y="178" text-anchor="middle">Gulf of Mexico</text>
<text class="ts" x="14" y="220">k: colder than surface</text><text class="ts" x="14" y="234">→ unstable, showers</text>
<text class="ts" x="210" y="220">w: warmer than surface</text><text class="ts" x="210" y="234">→ stable, fog, drizzle</text>
</svg>`,
        caption: {
          en: `First letter = moisture (c dry, m moist); capital letter = temperature (P polar, T tropical; also A Arctic, E equatorial). Each cell gives the character and a typical source region.`,
          hi: `पहला अक्षर = नमी (c शुष्क/महाद्वीपीय, m नम/सामुद्रिक); बड़ा अक्षर = तापमान (P ध्रुवीय, T उष्णकटिबंधीय; A आर्कटिक, E विषुवतीय भी)। हर खाने में स्वभाव और विशिष्ट उद्गम क्षेत्र दिया है। k = धरातल से ठंडी (अस्थिर), w = धरातल से गरम (स्थिर)।`
        }
      }
    ],
    mistakes: [
      { en: `A cold front has a steep slope and short heavy rain; a warm front has a gentle slope and long steady rain — not the other way round.`, hi: `ठंडे वाताग्र की ढाल खड़ी और वर्षा छोटी-भारी होती है; गरम वाताग्र की ढाल मंद और वर्षा लंबी-स्थिर — उलटा नहीं।` },
      { en: `"c" stands for continental (dry), not cold; "m" for maritime (moist).`, hi: `"c" का अर्थ महाद्वीपीय (शुष्क) है, ठंडा नहीं; "m" का अर्थ सामुद्रिक (नम)।` },
      { en: `Fronts are typical of middle latitudes, not the tropics.`, hi: `वाताग्र मध्य अक्षांशों की विशेषता हैं, उष्ण कटिबंध की नहीं।` }
    ],
    check: [
      { q: { en: `What is the source region of cT air?`, hi: `cT वायु का उद्गम क्षेत्र क्या है?` }, a: { en: `Hot deserts: Sahara, Arabia, Thar.`, hi: `गरम मरुस्थल: सहारा, अरब, थार।` } },
      { q: { en: `Which cloud dominates a cold front?`, hi: `ठंडे वाताग्र पर कौन-सा बादल प्रधान है?` }, a: { en: `Cumulonimbus.`, hi: `कपासी-वर्षी (cumulonimbus)।` } },
      { q: { en: `Give the cloud sequence ahead of a warm front.`, hi: `गरम वाताग्र से आगे बादलों का क्रम बताइए।` }, a: { en: `Cirrus → cirrostratus → altostratus → nimbostratus.`, hi: `पक्षाभ → पक्षाभ-स्तरी → मध्य-स्तरी → वर्षा-स्तरी।` } },
      { q: { en: `What is an occluded front?`, hi: `अधिविष्ट वाताग्र क्या है?` }, a: { en: `Where a cold front overtakes a warm front and lifts the warm air off the ground.`, hi: `जहाँ ठंडा वाताग्र गरम वाताग्र को पकड़कर गरम वायु को धरातल से ऊपर उठा दे।` } },
      { q: { en: `Who proposed the polar front theory?`, hi: `ध्रुवीय वाताग्र सिद्धांत किसने दिया?` }, a: { en: `The Bergen school (V. and J. Bjerknes and colleagues).`, hi: `बर्गेन संप्रदाय (वी. और जे. ब्यर्कनेस और साथी)।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g2-t5': {
    level: 2,
    minutes: 40,
    before: {
      en: `Recall the Coriolis force (Topic 3) and cold and warm fronts (Topic 4). Tropical cyclones need the first; temperate cyclones are built from the second.`,
      hi: `कोरिऑलिस बल (टॉपिक 3) और ठंडे व गरम वाताग्र (टॉपिक 4) याद करें। उष्णकटिबंधीय चक्रवातों को पहले की ज़रूरत है; शीतोष्ण चक्रवात दूसरे से बनते हैं।`
    },
    goals: [
      { en: `Explain wind direction in cyclones and anticyclones in each hemisphere.`, hi: `दोनों गोलार्धों में चक्रवात और प्रतिचक्रवात में पवन दिशा समझा सकें।` },
      { en: `List the conditions for tropical cyclones and draw their structure.`, hi: `उष्णकटिबंधीय चक्रवात बनने की दशाएँ बता सकें और उसकी संरचना बना सकें।` },
      { en: `Describe the life cycle of a temperate cyclone (polar front theory).`, hi: `शीतोष्ण चक्रवात का जीवन चक्र (ध्रुवीय वाताग्र सिद्धांत) बता सकें।` },
      { en: `Compare tropical and temperate cyclones point by point.`, hi: `उष्णकटिबंधीय और शीतोष्ण चक्रवातों की बिंदुवार तुलना कर सकें।` }
    ],
    steps: [
      {
        title: { en: `Two very different storms`, hi: `दो बहुत अलग तूफ़ान` },
        body: {
          en: `<p>Every few years a powerful cyclone from the Bay of Bengal strikes the coast of Odisha, Andhra Pradesh or West Bengal with fierce winds and a wall of sea water. Every winter, gentle "western disturbances" bring rain to Punjab and snow to Kashmir. Both are <b>cyclones</b> — areas of low pressure with winds spiralling inward — but they are born in completely different ways. In a cyclone, winds blow <b>anticlockwise in the northern hemisphere</b> and clockwise in the southern (Diagram 3). The opposite system, a high with winds spiralling outward (clockwise in the north), is an <b>anticyclone</b>, usually bringing calm, fair weather.</p>`,
          hi: `<p>हर कुछ वर्षों में बंगाल की खाड़ी से एक शक्तिशाली चक्रवात ओडिशा, आंध्र प्रदेश या पश्चिम बंगाल के तट पर प्रचंड पवनों और समुद्री जल की दीवार के साथ टकराता है। हर शीत ऋतु में हल्के "पश्चिमी विक्षोभ" पंजाब में वर्षा और कश्मीर में हिमपात लाते हैं। दोनों <b>चक्रवात</b> हैं — निम्न दाब के क्षेत्र जिनमें पवनें अंदर की ओर घूमती हैं — पर उनका जन्म बिल्कुल अलग तरीके से होता है। चक्रवात में पवनें <b>उत्तरी गोलार्ध में वामावर्त (anticlockwise)</b> और दक्षिणी में दक्षिणावर्त चलती हैं (चित्र 3)। विपरीत तंत्र, जिसमें उच्च दाब से पवनें बाहर की ओर घूमती हैं (उत्तर में दक्षिणावर्त), <b>प्रतिचक्रवात</b> है, जो प्रायः शांत, साफ़ मौसम लाता है।</p>`
        }
      },
      {
        title: { en: `Recipe for a tropical cyclone`, hi: `उष्णकटिबंधीय चक्रवात की विधि` },
        body: {
          en: `<p>A tropical cyclone is a heat engine fuelled by <b>latent heat</b> released when water vapour condenses. So it needs: (1) a large area of <b>warm sea</b>, with surface temperature above about <b>26.5–27°C</b>; (2) enough <b>Coriolis force</b> to start the spin — that is why they almost never form within about <b>5° of the equator</b>, where Coriolis is nearly zero; (3) <b>weak vertical wind shear</b>, so the storm’s tower is not torn apart; (4) a <b>pre-existing low or disturbance</b>; and (5) <b>divergence aloft</b> to pump air out at the top. Remove the warm water — by moving over land or cold sea — and the engine runs out of fuel and dies.</p>`,
          hi: `<p>उष्णकटिबंधीय चक्रवात एक ऊष्मा इंजन है जिसका ईंधन जलवाष्प के संघनन से मुक्त <b>गुप्त ऊष्मा</b> है। इसलिए इसे चाहिए: (1) <b>गरम सागर</b> का बड़ा क्षेत्र, सतही तापमान लगभग <b>26.5–27°C</b> से अधिक; (2) घूर्णन शुरू करने के लिए पर्याप्त <b>कोरिऑलिस बल</b> — इसीलिए ये भूमध्य रेखा के लगभग <b>5° के भीतर</b> लगभग कभी नहीं बनते, जहाँ कोरिऑलिस लगभग शून्य है; (3) <b>कमज़ोर ऊर्ध्वाधर पवन अपरूपण (wind shear)</b>, ताकि तूफ़ान का स्तंभ फटे नहीं; (4) <b>पहले से मौजूद निम्न दाब या विक्षोभ</b>; और (5) शीर्ष पर वायु बाहर निकालने के लिए <b>ऊपरी अपसरण</b>। गरम जल हटा दीजिए — स्थल या ठंडे सागर पर जाकर — तो इंजन का ईंधन खत्म और चक्रवात समाप्त।</p>`
        }
      },
      {
        title: { en: `Inside a tropical cyclone`, hi: `उष्णकटिबंधीय चक्रवात के अंदर` },
        body: {
          en: `<p>Look at Diagram 1. Near the sea surface, moist air spirals <b>inward</b> towards the centre. Close to the centre it rises violently in a ring of towering clouds — the <b>eye wall</b>, where winds are strongest and rain heaviest. At the top, air flows <b>outward</b>. In the very centre is the <b>eye</b>: a calm area of <b>sinking air</b> with light winds and often clear sky. People who experience the eye passing overhead sometimes think the storm is over — then the other side of the eye wall arrives with winds from the opposite direction. Further out, <b>spiral rain bands</b> bring bursts of heavy rain and gusts.</p>`,
          hi: `<p>चित्र 1 देखिए। समुद्र सतह के पास नम वायु केंद्र की ओर <b>अंदर</b> घूमती है। केंद्र के पास वह ऊँचे बादलों के एक वलय में तेज़ी से ऊपर उठती है — <b>अक्षु भित्ति (eye wall)</b>, जहाँ पवन सबसे तेज़ और वर्षा सबसे भारी होती है। शीर्ष पर वायु <b>बाहर</b> बहती है। ठीक केंद्र में <b>अक्षु (eye)</b> है: <b>नीचे बैठती वायु</b> का शांत क्षेत्र, हल्की पवन और प्रायः साफ़ आकाश। जिनके ऊपर से अक्षु गुज़रती है, वे कभी-कभी सोचते हैं कि तूफ़ान खत्म हो गया — फिर अक्षु भित्ति का दूसरा भाग विपरीत दिशा की पवनों के साथ आ जाता है। बाहर की ओर <b>सर्पिल वर्षा पट्टियाँ</b> भारी वर्षा और झोंकों के दौर लाती हैं।</p>`
        }
      },
      {
        title: { en: `Damage, names and seasons`, hi: `क्षति, नाम और ऋतुएँ` },
        body: {
          en: `<p>Cyclones damage by wind, by very heavy rain and floods, and above all by <b>storm surge</b> — a dome of sea water pushed onto low coasts, which causes most deaths. The same kind of storm has different names: <b>hurricane</b> (Atlantic, Caribbean, eastern Pacific), <b>typhoon</b> (western Pacific, China Sea), <b>cyclone</b> (Indian Ocean) and <b>willy-willy</b> (old name in north-west Australia). In the North Indian Ocean they peak in the <b>pre-monsoon (April–May)</b> and <b>post-monsoon (October–December)</b> seasons, and the <b>Bay of Bengal</b> gets many more than the Arabian Sea. Names for each storm are taken in turn from a list prepared by the countries of the region.</p>`,
          hi: `<p>चक्रवात पवन से, अति भारी वर्षा और बाढ़ से, और सबसे बढ़कर <b>तूफ़ानी महोर्मि (storm surge)</b> से क्षति करते हैं — निचले तटों पर धकेला गया समुद्री जल का उभार, जिससे सबसे अधिक मौतें होती हैं। एक ही प्रकार के तूफ़ान के अलग नाम हैं: <b>हरिकेन</b> (अटलांटिक, कैरिबियन, पूर्वी प्रशांत), <b>टाइफ़ून</b> (पश्चिमी प्रशांत, चीन सागर), <b>साइक्लोन</b> (हिंद महासागर) और <b>विली-विली</b> (उत्तर-पश्चिम ऑस्ट्रेलिया का पुराना नाम)। उत्तरी हिंद महासागर में ये <b>मानसून-पूर्व (अप्रैल–मई)</b> और <b>मानसून-पश्चात (अक्टूबर–दिसंबर)</b> ऋतुओं में चरम पर होते हैं, और <b>बंगाल की खाड़ी</b> में अरब सागर से कहीं अधिक आते हैं। हर तूफ़ान का नाम क्षेत्र के देशों द्वारा तैयार सूची से बारी-बारी लिया जाता है।</p>`
        }
      },
      {
        title: { en: `Temperate cyclones: waves on the polar front`, hi: `शीतोष्ण चक्रवात: ध्रुवीय वाताग्र पर लहरें` },
        body: {
          en: `<p>Between about <b>35° and 65°</b> latitude, cold polar air and warm tropical air meet along the <b>polar front</b>. The Bergen school (Bjerknes) explained how a cyclone grows there (Diagram 2). (1) The front is <b>stationary</b>, with winds blowing in opposite directions on either side. (2) A small <b>wave</b> or kink forms; warm air pushes poleward and cold air pushes equatorward. (3) In the <b>mature</b> stage a low centre forms at the tip, with a <b>warm front</b> ahead and a <b>cold front</b> behind, and a <b>warm sector</b> between them. (4) The faster cold front catches up with the warm front — <b>occlusion</b> — lifting the warm air off the ground. (5) Cut off from its warm air supply, the cyclone <b>dissipates</b>.</p>`,
          hi: `<p>लगभग <b>35° और 65°</b> अक्षांशों के बीच ठंडी ध्रुवीय वायु और गरम उष्णकटिबंधीय वायु <b>ध्रुवीय वाताग्र</b> पर मिलती हैं। बर्गेन संप्रदाय (ब्यर्कनेस) ने समझाया कि वहाँ चक्रवात कैसे बढ़ता है (चित्र 2)। (1) वाताग्र <b>स्थिर</b> है, दोनों ओर विपरीत दिशा में पवनें। (2) एक छोटी <b>लहर</b> या मोड़ बनता है; गरम वायु ध्रुव की ओर और ठंडी वायु भूमध्य रेखा की ओर धकेलती है। (3) <b>प्रौढ़</b> अवस्था में शीर्ष पर निम्न दाब केंद्र बनता है, आगे <b>गरम वाताग्र</b> और पीछे <b>ठंडा वाताग्र</b>, और उनके बीच <b>गरम क्षेत्र (warm sector)</b>। (4) तेज़ ठंडा वाताग्र गरम वाताग्र को पकड़ लेता है — <b>अधिविष्टन (occlusion)</b> — और गरम वायु धरातल से ऊपर उठ जाती है। (5) गरम वायु की आपूर्ति कटने से चक्रवात <b>समाप्त</b> हो जाता है।</p>`
        }
      },
      {
        title: { en: `Tropical versus temperate`, hi: `उष्णकटिबंधीय बनाम शीतोष्ण` },
        body: {
          en: `<p>Compare the two point by point. <b>Origin</b>: tropical — warm ocean, latent heat, no fronts; temperate — meeting of air masses along fronts. <b>Where</b>: tropical forms only over warm seas and dies over land; temperate forms over both land and sea. <b>Size</b>: temperate cyclones are much larger. <b>Movement</b>: tropical ones move westward with the trades and often curve poleward; temperate ones move <b>west to east</b> with the westerlies. <b>Weather</b>: tropical — violent winds, torrential rain, storm surge; temperate — changeable weather over several days as fronts pass. India’s <b>western disturbances</b> are temperate systems from the Mediterranean region; their winter rain is valuable for the rabi wheat crop.</p>`,
          hi: `<p>दोनों की बिंदुवार तुलना कीजिए। <b>उत्पत्ति</b>: उष्णकटिबंधीय — गरम महासागर, गुप्त ऊष्मा, कोई वाताग्र नहीं; शीतोष्ण — वाताग्रों पर वायुराशियों का मिलन। <b>कहाँ</b>: उष्णकटिबंधीय केवल गरम सागरों पर बनता है और स्थल पर समाप्त होता है; शीतोष्ण स्थल और सागर दोनों पर बनता है। <b>आकार</b>: शीतोष्ण चक्रवात बहुत बड़े होते हैं। <b>गति</b>: उष्णकटिबंधीय व्यापारिक पवनों के साथ पश्चिम की ओर चलते हैं और प्रायः ध्रुव की ओर मुड़ते हैं; शीतोष्ण पछुआ के साथ <b>पश्चिम से पूर्व</b> चलते हैं। <b>मौसम</b>: उष्णकटिबंधीय — प्रचंड पवन, मूसलाधार वर्षा, तूफ़ानी महोर्मि; शीतोष्ण — वाताग्रों के गुज़रने से कई दिनों तक बदलता मौसम। भारत के <b>पश्चिमी विक्षोभ</b> भूमध्यसागरीय क्षेत्र से आने वाले शीतोष्ण तंत्र हैं; उनकी शीतकालीन वर्षा रबी गेहूँ के लिए मूल्यवान है।</p>`
        }
      },
      {
        title: { en: `Tornadoes and the exam summary`, hi: `टॉरनेडो और परीक्षा सार` },
        body: {
          en: `<p>A <b>tornado</b> is tiny compared with a cyclone — tens to hundreds of metres across — but it is the most violent storm on Earth, a funnel of spinning air dropping from a thunderstorm. It is common in the Great Plains of the USA ("Tornado Alley"); over water it is called a waterspout. Exam summary: anticlockwise in the north, clockwise in the south; tropical cyclones need warm sea above about 26.5–27°C and Coriolis force, so none within about 5° of the equator (both statements true and the reason explains it); eye calm, eye wall strongest; storm surge kills most; temperate cyclones are frontal, larger and move west to east. Draw Diagram 1 for tropical and Diagram 2 for temperate cyclones.</p>`,
          hi: `<p><b>टॉरनेडो</b> चक्रवात की तुलना में बहुत छोटा है — दसियों से सैकड़ों मीटर चौड़ा — पर पृथ्वी का सबसे प्रचंड तूफ़ान है, गरज-मेघ से नीचे लटकती घूमती वायु की कीप। यह संयुक्त राज्य अमेरिका के ग्रेट प्लेन्स ("टॉरनेडो गली") में आम है; जल पर इसे जल-स्तंभ (waterspout) कहते हैं। परीक्षा सार: उत्तर में वामावर्त, दक्षिण में दक्षिणावर्त; उष्णकटिबंधीय चक्रवात को लगभग 26.5–27°C से गरम सागर और कोरिऑलिस बल चाहिए, इसलिए भूमध्य रेखा के लगभग 5° के भीतर नहीं बनते (दोनों कथन सही और कारण सही व्याख्या); अक्षु शांत, अक्षु भित्ति सबसे प्रचंड; सबसे अधिक मौतें तूफ़ानी महोर्मि से; शीतोष्ण चक्रवात वाताग्री, बड़े और पश्चिम से पूर्व चलने वाले। उष्णकटिबंधीय के लिए चित्र 1 और शीतोष्ण के लिए चित्र 2 बनाइए।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Structure of a tropical cyclone`, hi: `उष्णकटिबंधीय चक्रवात की संरचना` },
        svg: `<svg class="dg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="8" y="220" width="384" height="32"/>
<path class="f6" d="M140 218 L146 85 Q150 50 186 48 L186 218 Z"/><path class="ln" d="M140 218 L146 85 Q150 50 186 48 L186 218"/>
<path class="f6" d="M260 218 L254 85 Q250 50 214 48 L214 218 Z"/><path class="ln" d="M260 218 L254 85 Q250 50 214 48 L214 218"/>
<path class="f6" d="M60 218 Q62 140 90 130 Q118 140 120 218 Z"/><path class="f6" d="M280 218 Q282 140 310 130 Q338 140 340 218 Z"/>
<line class="cool" x1="40" y1="206" x2="135" y2="206" marker-end="url(#arr)"/><line class="cool" x1="360" y1="206" x2="265" y2="206" marker-end="url(#arr)"/>
<line class="hot" x1="166" y1="200" x2="166" y2="80" marker-end="url(#arr)"/><line class="hot" x1="234" y1="200" x2="234" y2="80" marker-end="url(#arr)"/>
<line class="ln" x1="175" y1="30" x2="70" y2="30" marker-end="url(#arr)"/><line class="ln" x1="225" y1="30" x2="330" y2="30" marker-end="url(#arr)"/>
<line class="dash" x1="200" y1="60" x2="200" y2="120" marker-end="url(#arr)"/>
<text class="tb" x="200" y="145" text-anchor="middle">Eye</text>
<text class="ts" x="96" y="56" text-anchor="middle">Eye wall</text><text class="ts" x="96" y="70" text-anchor="middle">strongest winds</text>
<line class="ln2" x1="118" y1="74" x2="146" y2="100"/>
<text class="ts" x="310" y="120" text-anchor="middle">Rain bands</text>
<text class="ts" x="60" y="198" text-anchor="middle">Inflow</text>
<text class="ts" x="120" y="22" text-anchor="middle">Outflow</text><text class="ts" x="280" y="22" text-anchor="middle">Outflow</text>
<text class="ts" x="200" y="240" text-anchor="middle">Eye: calm, sinking air</text>
<text class="ts" x="330" y="240" text-anchor="middle">Warm sea &gt;26.5°C</text>
</svg>`,
        caption: {
          en: `Moist air spirals inward at the surface, rises in the eye wall (strongest winds, heaviest rain) and flows out at the top. Air sinks in the calm eye. Spiral rain bands lie further out.`,
          hi: `सतह पर नम वायु अंदर की ओर घूमती है (Inflow), अक्षु भित्ति (Eye wall — सबसे तेज़ पवन, सबसे भारी वर्षा) में ऊपर उठती है और शीर्ष पर बाहर बहती है (Outflow)। शांत अक्षु (Eye) में वायु नीचे बैठती है। बाहर की ओर सर्पिल वर्षा पट्टियाँ (Rain bands) हैं। Warm sea = गरम सागर।`
        }
      },
      {
        title: { en: `Life cycle of a temperate cyclone (polar front theory)`, hi: `शीतोष्ण चक्रवात का जीवन चक्र (ध्रुवीय वाताग्र सिद्धांत)` },
        svg: `<svg class="dg" viewBox="0 0 400 226" xmlns="http://www.w3.org/2000/svg">
<rect class="f6" x="8" y="30" width="92" height="120"/><rect class="f6" x="104" y="30" width="92" height="120"/><rect class="f6" x="200" y="30" width="92" height="120"/><rect class="f6" x="296" y="30" width="92" height="120"/>
<text class="ts" x="54" y="48" text-anchor="middle">Cold (polar)</text><text class="ts" x="54" y="142" text-anchor="middle">Warm (tropical)</text>
<line class="ln" x1="13" y1="95" x2="95" y2="95"/>
<line class="ln2" x1="75" y1="80" x2="35" y2="80" marker-end="url(#arr)"/><line class="ln2" x1="35" y1="112" x2="75" y2="112" marker-end="url(#arr)"/>
<path class="cool" d="M109 100 L140 100 L150 78"/><path class="hot" d="M150 78 L162 100 L191 100"/>
<text class="tb" x="150" y="72" text-anchor="middle">L</text>
<path class="cool" d="M246 72 L228 100 L218 132"/><path class="hot" d="M246 72 L268 88 L286 104"/>
<text class="tb" x="246" y="66" text-anchor="middle">L</text>
<text class="ts" x="250" y="112" text-anchor="middle">Warm</text><text class="ts" x="250" y="124" text-anchor="middle">sector</text>
<path class="ln" d="M336 70 L346 100"/><path class="hot" d="M346 100 L382 116"/><path class="cool" d="M346 100 L330 136"/>
<text class="tb" x="336" y="64" text-anchor="middle">L</text>
<text class="ts" x="348" y="82">occluded</text>
<text class="tb" x="54" y="170" text-anchor="middle">1 Stationary</text><text class="tb" x="150" y="170" text-anchor="middle">2 Wave</text><text class="tb" x="246" y="170" text-anchor="middle">3 Mature</text><text class="tb" x="342" y="170" text-anchor="middle">4 Occluded</text>
<text class="ts" x="54" y="186" text-anchor="middle">front</text><text class="ts" x="150" y="186" text-anchor="middle">(kink forms)</text><text class="ts" x="246" y="186" text-anchor="middle">warm + cold fronts</text><text class="ts" x="342" y="186" text-anchor="middle">cold front</text><text class="ts" x="342" y="200" text-anchor="middle">overtakes warm</text>
<text class="ts" x="200" y="220" text-anchor="middle">Blue = cold front, red = warm front. Moves west to east.</text>
</svg>`,
        caption: {
          en: `1: a stationary polar front with opposite winds. 2: a wave forms and a low (L) appears at its tip. 3: mature stage with a warm sector between the warm front (red) and cold front (blue). 4: the cold front overtakes the warm front — occlusion — and the cyclone then dies.`,
          hi: `1: विपरीत पवनों वाला स्थिर ध्रुवीय वाताग्र। 2: लहर बनती है और उसके शीर्ष पर निम्न दाब (L) बनता है। 3: प्रौढ़ अवस्था — गरम वाताग्र (लाल) और ठंडे वाताग्र (नीला) के बीच गरम क्षेत्र (Warm sector)। 4: ठंडा वाताग्र गरम को पकड़ लेता है — अधिविष्टन (occluded, काली रेखा) — और फिर चक्रवात समाप्त होता है। चक्रवात पश्चिम से पूर्व चलता है।`
        }
      },
      {
        title: { en: `Cyclone and anticyclone winds (northern hemisphere)`, hi: `चक्रवात और प्रतिचक्रवात की पवनें (उत्तरी गोलार्ध)` },
        svg: `<svg class="dg" viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
<circle class="ln2" cx="100" cy="100" r="25"/><circle class="ln2" cx="100" cy="100" r="45"/><circle class="ln2" cx="100" cy="100" r="65"/>
<circle class="ln2" cx="300" cy="100" r="25"/><circle class="ln2" cx="300" cy="100" r="45"/><circle class="ln2" cx="300" cy="100" r="65"/>
<path class="hot" d="M125 42 Q100 36 80 50" marker-end="url(#arr)"/><path class="hot" d="M42 80 Q36 100 50 120" marker-end="url(#arr)"/><path class="hot" d="M75 158 Q100 164 120 150" marker-end="url(#arr)"/><path class="hot" d="M158 120 Q164 100 150 80" marker-end="url(#arr)"/>
<path class="cool" d="M275 58 Q300 40 322 42" marker-end="url(#arr)"/><path class="cool" d="M342 78 Q352 100 358 122" marker-end="url(#arr)"/><path class="cool" d="M325 142 Q300 160 278 158" marker-end="url(#arr)"/><path class="cool" d="M258 122 Q248 100 242 78" marker-end="url(#arr)"/>
<text class="tb" x="100" y="105" text-anchor="middle">L</text><text class="tb" x="300" y="105" text-anchor="middle">H</text>
<text class="tb" x="100" y="188" text-anchor="middle">Cyclone (Low)</text><text class="tb" x="300" y="188" text-anchor="middle">Anticyclone (High)</text>
<text class="ts" x="100" y="202" text-anchor="middle">inward, anticlockwise</text><text class="ts" x="300" y="202" text-anchor="middle">outward, clockwise</text>
</svg>`,
        caption: {
          en: `Northern hemisphere: winds spiral inward and anticlockwise round a low, outward and clockwise round a high. In the southern hemisphere both directions are reversed.`,
          hi: `उत्तरी गोलार्ध: निम्न दाब (L) के चारों ओर पवनें अंदर की ओर वामावर्त, उच्च दाब (H) के चारों ओर बाहर की ओर दक्षिणावर्त घूमती हैं। दक्षिणी गोलार्ध में दोनों दिशाएँ उलट जाती हैं। गोले = समदाब रेखाएँ।`
        }
      }
    ],
    mistakes: [
      { en: `Tropical cyclones do not form at the equator itself, because the Coriolis force there is almost zero.`, hi: `उष्णकटिबंधीय चक्रवात ठीक भूमध्य रेखा पर नहीं बनते, क्योंकि वहाँ कोरिऑलिस बल लगभग शून्य है।` },
      { en: `The eye is calm with sinking air; the strongest winds are in the eye wall.`, hi: `अक्षु शांत है, वहाँ वायु नीचे बैठती है; सबसे तेज़ पवन अक्षु भित्ति में है।` },
      { en: `Temperate cyclones move west to east and form over land and sea; tropical cyclones form only over warm seas.`, hi: `शीतोष्ण चक्रवात पश्चिम से पूर्व चलते हैं और स्थल व सागर दोनों पर बनते हैं; उष्णकटिबंधीय केवल गरम सागरों पर।` },
      { en: `Western disturbances are extratropical (temperate) systems, not tropical cyclones.`, hi: `पश्चिमी विक्षोभ बहिरुष्णकटिबंधीय (शीतोष्ण) तंत्र हैं, उष्णकटिबंधीय चक्रवात नहीं।` }
    ],
    check: [
      { q: { en: `What minimum sea-surface temperature do tropical cyclones need?`, hi: `उष्णकटिबंधीय चक्रवात को न्यूनतम कितना समुद्र सतह तापमान चाहिए?` }, a: { en: `About 26.5–27°C.`, hi: `लगभग 26.5–27°C।` } },
      { q: { en: `What causes most deaths in coastal cyclones?`, hi: `तटीय चक्रवातों में सबसे अधिक मौतें किससे होती हैं?` }, a: { en: `Storm surge.`, hi: `तूफ़ानी महोर्मि (storm surge)।` } },
      { q: { en: `What is a tropical cyclone called in the western Pacific?`, hi: `पश्चिमी प्रशांत में उष्णकटिबंधीय चक्रवात को क्या कहते हैं?` }, a: { en: `Typhoon.`, hi: `टाइफ़ून।` } },
      { q: { en: `What is the warm sector?`, hi: `गरम क्षेत्र (warm sector) क्या है?` }, a: { en: `The wedge of warm air between the warm and cold fronts of a mature temperate cyclone.`, hi: `प्रौढ़ शीतोष्ण चक्रवात में गरम और ठंडे वाताग्र के बीच गरम वायु का भाग।` } },
      { q: { en: `Which sea gets more cyclones: Bay of Bengal or Arabian Sea?`, hi: `किसमें अधिक चक्रवात आते हैं: बंगाल की खाड़ी या अरब सागर?` }, a: { en: `Bay of Bengal.`, hi: `बंगाल की खाड़ी।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g2-t6': {
    level: 3,
    minutes: 50,
    before: {
      en: `This is an advanced topic. Revise the ITCZ and pressure belts, the Coriolis force, jet streams and the Walker circulation (Topic 3) before you start.`,
      hi: `यह उन्नत टॉपिक है। शुरू करने से पहले ITCZ और वायुदाब पेटियाँ, कोरिऑलिस बल, जेट धाराएँ और वॉकर परिसंचरण (टॉपिक 3) दोहरा लें।`
    },
    goals: [
      { en: `Explain the thermal, dynamic (ITCZ) and jet-stream theories of the Indian monsoon and their limits.`, hi: `भारतीय मानसून के तापीय, गतिक (ITCZ) और जेट धारा सिद्धांत तथा उनकी सीमाएँ समझा सकें।` },
      { en: `Describe the onset, advance, breaks and retreat of the monsoon.`, hi: `मानसून का आगमन, विस्तार, विराम और वापसी बता सकें।` },
      { en: `Explain El Niño, La Niña, the Southern Oscillation and the IOD, and their effect on Indian rainfall.`, hi: `एल नीनो, ला नीना, दक्षिणी दोलन और IOD तथा भारतीय वर्षा पर उनका प्रभाव समझा सकें।` },
      { en: `Draw the monsoon circulation and the Walker circulation in normal and El Niño years.`, hi: `मानसून परिसंचरण और सामान्य व एल नीनो वर्ष में वॉकर परिसंचरण बना सकें।` }
    ],
    steps: [
      {
        title: { en: `Why the whole country waits for June`, hi: `पूरा देश जून की प्रतीक्षा क्यों करता है` },
        body: {
          en: `<p>Most of India’s yearly rain falls in four months, June to September. A good monsoon fills reservoirs, feeds the kharif crops and lifts the economy; a weak one brings drought. The word comes from the Arabic <b>mausim</b>, "season". A <b>monsoon</b> is a <b>seasonal reversal of winds</b>: in summer, moist winds blow from the sea to the land (south-west over India); in winter, dry winds blow from land to sea (north-east). Explaining why this happens, why it starts so suddenly, why it pauses, and why some years fail, has kept scientists busy for three centuries. We will build the answer layer by layer, as the science itself grew.</p>`,
          hi: `<p>भारत की अधिकांश वार्षिक वर्षा चार महीनों, जून से सितंबर, में होती है। अच्छा मानसून जलाशय भरता है, खरीफ़ फ़सलों को पोषण देता है और अर्थव्यवस्था उठाता है; कमज़ोर मानसून सूखा लाता है। यह शब्द अरबी <b>मौसिम</b> — "ऋतु" — से आया है। <b>मानसून</b> पवनों का <b>मौसमी उलटाव</b> है: ग्रीष्म में नम पवनें सागर से स्थल की ओर (भारत पर दक्षिण-पश्चिम से) चलती हैं; शीत में शुष्क पवनें स्थल से सागर की ओर (उत्तर-पूर्व से)। यह क्यों होता है, इतनी अचानक क्यों शुरू होता है, क्यों रुकता है, और कुछ वर्ष क्यों विफल होता है — इसे समझाने में वैज्ञानिक तीन शताब्दियों से लगे हैं। हम उत्तर को परत-दर-परत बनाएँगे, जैसे विज्ञान स्वयं बढ़ा।</p>`
        }
      },
      {
        title: { en: `Layer 1: the giant sea breeze (thermal theory)`, hi: `परत 1: विशाल समुद्री समीर (तापीय सिद्धांत)` },
        body: {
          en: `<p>In <b>1686 Edmund Halley</b> gave the first explanation. In summer the land heats much faster than the sea, so a <b>low pressure</b> forms over north-west India while the Indian Ocean stays relatively cool with higher pressure. Moist air flows from sea to land and gives rain. In winter the land cools faster, a high forms over land and dry winds blow out to sea. It is simply a land–sea breeze on a continental scale and a seasonal time scale. This idea is easy and partly true, but it cannot explain why the monsoon arrives with a sudden <b>burst</b>, why there are <b>breaks</b> of dry weeks in the middle, or why total rainfall varies so much from year to year.</p>`,
          hi: `<p><b>1686 में एडमंड हैली</b> ने पहली व्याख्या दी। ग्रीष्म में स्थल सागर से बहुत तेज़ी से गरम होता है, इसलिए उत्तर-पश्चिम भारत पर <b>निम्न दाब</b> बनता है जबकि हिंद महासागर अपेक्षाकृत ठंडा रहता है और वहाँ उच्च दाब होता है। नम वायु सागर से स्थल की ओर बहकर वर्षा देती है। शीत में स्थल जल्दी ठंडा होता है, स्थल पर उच्च दाब बनता है और शुष्क पवनें सागर की ओर चलती हैं। यह महाद्वीपीय पैमाने और मौसमी समय-पैमाने पर स्थल–समुद्र समीर ही है। यह विचार सरल और आंशिक रूप से सही है, पर यह नहीं समझा पाता कि मानसून अचानक <b>प्रस्फोट (burst)</b> के साथ क्यों आता है, बीच में सूखे सप्ताहों के <b>विराम (breaks)</b> क्यों होते हैं, या कुल वर्षा वर्ष-दर-वर्ष इतनी क्यों बदलती है।</p>`
        }
      },
      {
        title: { en: `Layer 2: the moving ITCZ (dynamic theory)`, hi: `परत 2: खिसकता ITCZ (गतिक सिद्धांत)` },
        body: {
          en: `<p><b>H. Flohn</b> linked the monsoon to the planetary pressure belts. In summer the <b>ITCZ</b> moves far north and settles over the Ganga plain as the <b>monsoon trough</b>. The south-east trade winds of the southern hemisphere are drawn across the equator towards it; as they cross, the Coriolis force deflects them to the <b>right</b>, so they arrive as the <b>south-west monsoon</b> (Diagram 1). Two helpers push them: the <b>Mascarene High</b>, a high-pressure cell over the southern Indian Ocean near Madagascar, and the low-level <b>Somali (Findlater) jet</b> off the coast of East Africa. In winter the ITCZ moves south of the equator, and north-east winds blow over India.</p>`,
          hi: `<p><b>एच. फ़्लोन</b> ने मानसून को ग्रहीय वायुदाब पेटियों से जोड़ा। ग्रीष्म में <b>ITCZ</b> बहुत उत्तर खिसककर गंगा मैदान पर <b>मानसून गर्त (monsoon trough)</b> के रूप में ठहरता है। दक्षिणी गोलार्ध की दक्षिण-पूर्वी व्यापारिक पवनें भूमध्य रेखा पार कर उसकी ओर खिंचती हैं; पार करते समय कोरिऑलिस बल उन्हें <b>दाईं ओर</b> मोड़ता है, इसलिए वे <b>दक्षिण-पश्चिम मानसून</b> बनकर पहुँचती हैं (चित्र 1)। दो सहायक उन्हें धकेलते हैं: मेडागास्कर के पास दक्षिणी हिंद महासागर पर उच्च दाब कोशिका <b>मैस्करीन उच्च दाब</b>, और पूर्वी अफ्रीका के तट से दूर निम्न-स्तरीय <b>सोमाली (फ़िंडलेटर) जेट</b>। शीत में ITCZ भूमध्य रेखा के दक्षिण चला जाता है और भारत पर उत्तर-पूर्वी पवनें चलती हैं।</p>`
        }
      },
      {
        title: { en: `Layer 3: Tibet and the jet streams`, hi: `परत 3: तिब्बत और जेट धाराएँ` },
        body: {
          en: `<p>The next clue came from the upper air. The huge <b>Tibetan Plateau</b>, about 4–5 km high, heats up strongly in summer and acts as an <b>elevated heat source</b>, warming the middle troposphere. In winter the <b>subtropical westerly jet</b> blows south of the Himalaya (Diagram 2, left), keeping sinking, dry air over north India. In early June the jet suddenly <b>shifts north of Tibet</b>; this shift is closely tied to the sudden <b>onset or burst</b> of the monsoon. At the same time a <b>tropical easterly jet</b> appears high over peninsular India — work by <b>P. Koteswaram</b> linked its strength to monsoon rainfall. So the monsoon is not just a surface breeze; it is a three-dimensional circulation reaching the top of the troposphere.</p>`,
          hi: `<p>अगला सुराग ऊपरी वायु से आया। लगभग 4–5 किमी ऊँचा विशाल <b>तिब्बती पठार</b> ग्रीष्म में बहुत गरम होकर <b>उन्नत ऊष्मा स्रोत</b> का काम करता है और मध्य क्षोभमंडल को गरम करता है। शीत में <b>उपोष्ण पछुआ जेट</b> हिमालय के दक्षिण बहती है (चित्र 2, बायाँ भाग), जिससे उत्तर भारत पर नीचे बैठती शुष्क वायु बनी रहती है। जून के आरंभ में जेट अचानक <b>तिब्बत के उत्तर खिसक</b> जाती है; यह खिसकना मानसून के अचानक <b>आगमन या प्रस्फोट</b> से निकटता से जुड़ा है। उसी समय प्रायद्वीपीय भारत के ऊपर ऊँचाई पर <b>उष्णकटिबंधीय पूर्वी जेट</b> बनती है — <b>पी. कोटेश्वरम</b> के कार्य ने इसकी शक्ति को मानसून वर्षा से जोड़ा। अतः मानसून केवल सतही समीर नहीं; यह क्षोभमंडल के शीर्ष तक पहुँचने वाला त्रि-आयामी परिसंचरण है।</p>`
        }
      },
      {
        title: { en: `The monsoon’s journey across India`, hi: `भारत भर में मानसून की यात्रा` },
        body: {
          en: `<p>The monsoon reaches Kerala around <b>1 June</b> and covers the whole country by about <b>8 July</b>. It comes in two branches. The <b>Arabian Sea branch</b> strikes the Western Ghats, giving heavy orographic rain on the windward side and a <b>rain-shadow</b> over the Deccan. The <b>Bay of Bengal branch</b> reaches north-east India (Mawsynram, Cherrapunji), then turns west along the Ganga plain, with rain decreasing westward. <b>Breaks</b> occur when the monsoon trough shifts to the Himalayan foothills. Withdrawal starts from north-west India in mid-September. The retreating <b>north-east monsoon</b> brings October–December rain to the Tamil Nadu coast. Before the monsoon come local storms: <b>mango showers</b> (Kerala, Karnataka), <b>Kalbaisakhi or Nor’westers</b> (West Bengal, Assam) and <b>blossom showers</b> for coffee (Karnataka).</p>`,
          hi: `<p>मानसून लगभग <b>1 जून</b> को केरल पहुँचता है और लगभग <b>8 जुलाई</b> तक पूरे देश को ढक लेता है। यह दो शाखाओं में आता है। <b>अरब सागर शाखा</b> पश्चिमी घाट से टकराकर पवनमुखी ओर भारी पर्वतीय वर्षा और दक्कन पर <b>वृष्टि-छाया</b> देती है। <b>बंगाल की खाड़ी शाखा</b> पूर्वोत्तर भारत (मॉसिनराम, चेरापूंजी) पहुँचकर गंगा मैदान के साथ पश्चिम मुड़ती है, और पश्चिम की ओर वर्षा घटती जाती है। <b>विराम</b> तब होते हैं जब मानसून गर्त हिमालय की तलहटी में खिसक जाता है। वापसी मध्य सितंबर में उत्तर-पश्चिम भारत से शुरू होती है। लौटता <b>उत्तर-पूर्वी मानसून</b> तमिलनाडु तट पर अक्टूबर–दिसंबर में वर्षा लाता है। मानसून से पहले स्थानीय तूफ़ान आते हैं: <b>आम्र वर्षा (mango showers)</b> (केरल, कर्नाटक), <b>कालबैसाखी या नॉर्वेस्टर</b> (पश्चिम बंगाल, असम) और कॉफ़ी के लिए <b>फूलों वाली बौछार</b> (कर्नाटक)।</p>`
        }
      },
      {
        title: { en: `El Niño, La Niña and the Southern Oscillation`, hi: `एल नीनो, ला नीना और दक्षिणी दोलन` },
        body: {
          en: `<p>Look at Diagram 3. In a normal year, strong easterly trade winds push warm surface water west across the equatorial Pacific, piling it up near Indonesia. There air rises and it rains; off Peru, cold water wells up from below. This east–west loop is the <b>Walker circulation</b>. In an <b>El Niño</b> year the trades weaken, warm water spreads east, upwelling off Peru stops and the fish catch collapses; the name ("the Christ child") comes from its appearance around Christmas. The rising limb of the Walker circulation shifts east, and air tends to <b>sink</b> over Indonesia and India — so El Niño years often bring a <b>weak monsoon</b>. <b>La Niña</b> is the opposite: a colder east Pacific, stronger trades, usually a good monsoon. <b>Gilbert Walker</b> identified the matching pressure see-saw, the <b>Southern Oscillation</b>; SOI = pressure at Tahiti minus Darwin, negative during El Niño.</p>`,
          hi: `<p>चित्र 3 देखिए। सामान्य वर्ष में प्रबल पूर्वी व्यापारिक पवनें विषुवतीय प्रशांत के गरम सतही जल को पश्चिम धकेलकर इंडोनेशिया के पास इकट्ठा करती हैं। वहाँ वायु ऊपर उठती है और वर्षा होती है; पेरू के पास नीचे से ठंडा जल ऊपर आता है (उत्प्रवाह)। यह पूर्व–पश्चिम चक्र <b>वॉकर परिसंचरण</b> है। <b>एल नीनो</b> वर्ष में व्यापारिक पवनें कमज़ोर होती हैं, गरम जल पूर्व की ओर फैलता है, पेरू के पास उत्प्रवाह रुकता है और मछली पकड़ना ढह जाता है; नाम ("शिशु ईसा") क्रिसमस के आसपास दिखने से आया। वॉकर परिसंचरण की ऊपर उठने वाली भुजा पूर्व खिसकती है, और इंडोनेशिया व भारत पर वायु <b>नीचे बैठने</b> लगती है — इसलिए एल नीनो वर्षों में प्रायः <b>कमज़ोर मानसून</b> होता है। <b>ला नीना</b> उलटा है: ठंडा पूर्वी प्रशांत, प्रबल व्यापारिक पवनें, प्रायः अच्छा मानसून। <b>गिल्बर्ट वॉकर</b> ने इससे जुड़ा दाब का झूला — <b>दक्षिणी दोलन</b> — पहचाना; SOI = ताहिती का दाब घटा डार्विन का दाब, एल नीनो में ऋणात्मक।</p>`
        }
      },
      {
        title: { en: `The Indian Ocean Dipole and the exam summary`, hi: `हिंद महासागर द्विध्रुव और परीक्षा सार` },
        body: {
          en: `<p>The Indian Ocean has its own see-saw, the <b>Indian Ocean Dipole (IOD)</b>, described by Saji and colleagues in 1999 (Diagram 4). In a <b>positive IOD</b>, the western Indian Ocean near Africa is warmer than the eastern part near Sumatra; this generally <b>helps</b> the Indian monsoon. A <b>negative IOD</b> does the opposite. A strong positive IOD can offset an El Niño, as happened in 1997. So a weak monsoon is likely, not certain, in an El Niño year. Exam summary: Halley 1686 thermal; Flohn ITCZ and Tibet heating; Koteswaram TEJ; jet jumps north of Tibet → burst; onset Kerala ~1 June, all India ~8 July; El Niño → negative SOI → often weak monsoon; positive IOD helps. Order of events: onset over Kerala → whole country covered → withdrawal → north-east monsoon rain in Tamil Nadu.</p>`,
          hi: `<p>हिंद महासागर का अपना झूला है — <b>हिंद महासागर द्विध्रुव (IOD)</b>, जिसे साजी और साथियों ने 1999 में बताया (चित्र 4)। <b>धनात्मक IOD</b> में अफ्रीका के पास पश्चिमी हिंद महासागर सुमात्रा के पास पूर्वी भाग से गरम होता है; यह सामान्यतः भारतीय मानसून की <b>सहायता</b> करता है। <b>ऋणात्मक IOD</b> उलटा करता है। प्रबल धनात्मक IOD एल नीनो के प्रभाव को संतुलित कर सकता है, जैसा 1997 में हुआ। इसलिए एल नीनो वर्ष में कमज़ोर मानसून संभावित है, निश्चित नहीं। परीक्षा सार: हैली 1686 तापीय; फ़्लोन ITCZ और तिब्बत तापन; कोटेश्वरम TEJ; जेट का तिब्बत के उत्तर कूदना → प्रस्फोट; केरल में आगमन ~1 जून, पूरा भारत ~8 जुलाई; एल नीनो → ऋणात्मक SOI → प्रायः कमज़ोर मानसून; धनात्मक IOD सहायक। घटनाओं का क्रम: केरल पर आगमन → पूरा देश आच्छादित → वापसी → तमिलनाडु में उत्तर-पूर्वी मानसून वर्षा।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Summer monsoon circulation (south–north cross-section)`, hi: `ग्रीष्मकालीन मानसून परिसंचरण (दक्षिण–उत्तर अनुप्रस्थ काट)` },
        svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="8" y="240" width="182" height="30"/>
<polygon class="f8" points="190,240 255,240 268,195 315,195 325,240 392,240 392,270 190,270"/><polyline class="ln" points="190,240 255,240 268,195 315,195 325,240 392,240"/>
<line class="ln" x1="8" y1="240" x2="190" y2="240"/>
<line class="dash" x1="150" y1="40" x2="150" y2="240"/>
<line class="cool" x1="70" y1="228" x2="228" y2="228" marker-end="url(#arr)"/>
<text class="ts" x="150" y="218" text-anchor="middle">SE trades → SW monsoon</text>
<line class="hot" x1="245" y1="225" x2="245" y2="80" marker-end="url(#arr)"/><line class="hot" x1="291" y1="190" x2="291" y2="80" marker-end="url(#arr)"/>
<line class="ln" x1="280" y1="62" x2="60" y2="62" marker-end="url(#arr)"/>
<text class="ts" x="170" y="54" text-anchor="middle">Tropical Easterly Jet (TEJ)</text>
<line class="ln" x1="50" y1="72" x2="50" y2="210" marker-end="url(#arr)"/>
<text class="tb" x="60" y="232" text-anchor="middle">H</text>
<text class="ts" x="60" y="262" text-anchor="middle">Mascarene High</text>
<text class="tb" x="260" y="236" text-anchor="middle">L</text>
<text class="ts" x="291" y="222" text-anchor="middle">Tibet</text><text class="ts" x="298" y="140">heat source</text>
<circle class="F1" cx="335" cy="70" r="6"/><text class="ts" x="345" y="66">STJ</text>
<text class="ts" x="56" y="140">sinking</text><text class="ts" x="238" y="140" text-anchor="end">rising, rain</text>
<text class="ts" x="150" y="290" text-anchor="middle">Equator</text><text class="ts" x="262" y="290" text-anchor="middle">Monsoon trough</text>
<text class="ts" x="14" y="290">S</text><text class="ts" x="386" y="290" text-anchor="end">N</text>
</svg>`,
        caption: {
          en: `South is on the left, north on the right. Air from the Mascarene High crosses the equator as SE trades and turns into the SW monsoon, flowing to the monsoon trough (L) over north India. Air rises over the trough and the heated Tibetan Plateau, returns south aloft as the Tropical Easterly Jet and sinks over the southern Indian Ocean. The STJ lies north of Tibet in summer.`,
          hi: `बाईं ओर दक्षिण, दाईं ओर उत्तर। मैस्करीन उच्च दाब (H) से वायु दक्षिण-पूर्वी व्यापारिक पवन के रूप में भूमध्य रेखा पार कर दक्षिण-पश्चिम मानसून बनती है और उत्तर भारत के मानसून गर्त (L) तक पहुँचती है। गर्त और गरम तिब्बती पठार के ऊपर वायु उठती है (rising, rain), ऊपर उष्णकटिबंधीय पूर्वी जेट (TEJ) के रूप में दक्षिण लौटती है और दक्षिणी हिंद महासागर पर नीचे बैठती है (sinking)। ग्रीष्म में STJ तिब्बत के उत्तर में होती है।`
        }
      },
      {
        title: { en: `Jet streams over India: winter and summer`, hi: `भारत पर जेट धाराएँ: शीत और ग्रीष्म` },
        svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="102" y="22" text-anchor="middle">Winter</text><text class="tb" x="298" y="22" text-anchor="middle">Summer (June onward)</text>
<line class="dash" x1="200" y1="30" x2="200" y2="236"/>
<polygon class="f8" points="10,200 100,200 112,160 175,160 185,200 190,200 190,215 10,215"/><polyline class="ln" points="10,200 100,200 112,160 175,160 185,200 190,200"/>
<polygon class="f8" points="210,200 300,200 312,160 375,160 385,200 390,200 390,215 210,215"/><polyline class="ln" points="210,200 300,200 312,160 375,160 385,200 390,200"/>
<text class="ts" x="143" y="186" text-anchor="middle">Tibet</text><text class="ts" x="340" y="186" text-anchor="middle">Tibet</text>
<text class="ts" x="55" y="194" text-anchor="middle">N India</text><text class="ts" x="250" y="194" text-anchor="middle">Peninsula</text>
<circle class="F1" cx="75" cy="70" r="8"/><text class="tb" x="88" y="66">STJ</text><text class="ts" x="88" y="80">westerly</text>
<line class="cool" x1="45" y1="95" x2="45" y2="170" marker-end="url(#arr)"/><text class="ts" x="54" y="135">dry, sinking</text>
<circle class="F1" cx="365" cy="60" r="8"/><text class="tb" x="352" y="56" text-anchor="end">STJ</text><text class="ts" x="352" y="70" text-anchor="end">north of Tibet</text>
<circle class="F4" cx="240" cy="60" r="8"/><text class="tb" x="253" y="56">TEJ</text><text class="ts" x="240" y="84" text-anchor="middle">easterly</text>
<line class="hot" x1="350" y1="150" x2="350" y2="95" marker-end="url(#arr)"/><line class="hot" x1="270" y1="185" x2="270" y2="100" marker-end="url(#arr)"/>
<text class="ts" x="102" y="232" text-anchor="middle">STJ south of Himalaya</text><text class="ts" x="298" y="232" text-anchor="middle">jet shift → monsoon burst</text>
<text class="ts" x="14" y="246">S</text><text class="ts" x="190" y="246" text-anchor="end">N</text><text class="ts" x="214" y="246">S</text><text class="ts" x="386" y="246" text-anchor="end">N</text>
</svg>`,
        caption: {
          en: `Winter: the subtropical westerly jet (STJ) flows south of the Himalaya and keeps dry, sinking air over north India. Summer: the STJ shifts north of Tibet, the heated plateau drives rising air, and the Tropical Easterly Jet (TEJ) forms over the peninsula; the shift coincides with the monsoon burst.`,
          hi: `शीत: उपोष्ण पछुआ जेट (STJ) हिमालय के दक्षिण बहती है और उत्तर भारत पर शुष्क, नीचे बैठती वायु बनाए रखती है। ग्रीष्म: STJ तिब्बत के उत्तर खिसक जाती है, गरम पठार वायु को ऊपर उठाता है, और प्रायद्वीप पर उष्णकटिबंधीय पूर्वी जेट (TEJ) बनती है; यही खिसकाव मानसून प्रस्फोट (burst) के साथ होता है।`
        }
      },
      {
        title: { en: `Walker circulation: normal year and El Niño`, hi: `वॉकर परिसंचरण: सामान्य वर्ष और एल नीनो` },
        svg: `<svg class="dg" viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="200" y="20" text-anchor="middle">Normal year (stronger in La Niña)</text>
<rect class="f8" x="8" y="100" width="45" height="50"/><rect class="f8" x="347" y="100" width="45" height="50"/>
<rect class="f7" x="53" y="110" width="294" height="40"/>
<polygon class="f4" points="53,110 345,110 345,113 230,121 53,132"/>
<path class="dash" d="M53 142 Q200 136 345 116"/>
<ellipse class="f6" cx="90" cy="38" rx="32" ry="9"/>
<line class="hot" x1="90" y1="95" x2="90" y2="50" marker-end="url(#arr)"/><line class="ln" x1="104" y1="40" x2="300" y2="40" marker-end="url(#arr)"/><line class="cool" x1="312" y1="45" x2="312" y2="92" marker-end="url(#arr)"/><line class="ln" x1="300" y1="100" x2="104" y2="100" marker-end="url(#arr)"/>
<text class="ts" x="200" y="94" text-anchor="middle">strong easterly trades</text>
<text class="ts" x="62" y="126">Warm pool</text><text class="ts" x="300" y="143" text-anchor="middle">cold upwelling</text>
<text class="ts" x="10" y="92">Indonesia</text><text class="ts" x="390" y="92" text-anchor="end">Peru</text>
<text class="ts" x="134" y="56">rain</text><text class="ts" x="320" y="70">dry</text>
<g transform="translate(0,160)">
<text class="tb" x="200" y="20" text-anchor="middle">El Niño year</text>
<rect class="f8" x="8" y="100" width="45" height="50"/><rect class="f8" x="347" y="100" width="45" height="50"/>
<rect class="f7" x="53" y="110" width="294" height="40"/>
<polygon class="f4" points="53,110 345,110 345,128 200,124 53,118"/>
<path class="dash" d="M53 135 L345 135"/>
<ellipse class="f6" cx="270" cy="38" rx="32" ry="9"/>
<line class="hot" x1="270" y1="95" x2="270" y2="50" marker-end="url(#arr)"/><line class="ln" x1="256" y1="40" x2="100" y2="40" marker-end="url(#arr)"/><line class="cool" x1="88" y1="45" x2="88" y2="92" marker-end="url(#arr)"/><line class="ln2" x1="110" y1="100" x2="250" y2="100" marker-end="url(#arr)"/>
<text class="ts" x="180" y="94" text-anchor="middle">trades weak or reversed</text>
<text class="ts" x="200" y="122" text-anchor="middle">warm water spreads east</text>
<text class="ts" x="10" y="92">Indonesia</text><text class="ts" x="390" y="92" text-anchor="end">Peru</text>
<text class="ts" x="96" y="70">sinking, dry</text><text class="ts" x="306" y="56">rain</text>
<text class="ts" x="200" y="146" text-anchor="middle">thermocline flattens; upwelling stops</text>
</g>
</svg>`,
        caption: {
          en: `Normal: easterly trades pile warm water in the west; air rises over Indonesia and sinks over the cold east Pacific, where cold water wells up (dashed line = thermocline). El Niño: trades weaken, warm water spreads east, rising air moves to the central–east Pacific and air sinks over Indonesia, often weakening the Indian monsoon.`,
          hi: `सामान्य: पूर्वी व्यापारिक पवनें गरम जल को पश्चिम में इकट्ठा करती हैं (Warm pool); इंडोनेशिया पर वायु उठती है और वर्षा होती है, ठंडे पूर्वी प्रशांत (पेरू) पर वायु बैठती है जहाँ ठंडा जल ऊपर आता है (cold upwelling; डैश रेखा = तापप्रवणता परत/thermocline)। एल नीनो: व्यापारिक पवनें कमज़ोर, गरम जल पूर्व फैलता है, उठती वायु मध्य–पूर्वी प्रशांत चली जाती है और इंडोनेशिया पर वायु बैठती है (sinking, dry), जिससे भारतीय मानसून प्रायः कमज़ोर होता है।`
        }
      },
      {
        title: { en: `Indian Ocean Dipole: positive and negative`, hi: `हिंद महासागर द्विध्रुव: धनात्मक और ऋणात्मक` },
        svg: `<svg class="dg" viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="102" y="22" text-anchor="middle">Positive IOD</text><text class="tb" x="298" y="22" text-anchor="middle">Negative IOD</text>
<rect class="f4" x="20" y="100" width="82" height="50"/><rect class="f1" x="102" y="100" width="83" height="50"/>
<rect class="f1" x="215" y="100" width="83" height="50"/><rect class="f4" x="298" y="100" width="82" height="50"/>
<rect class="ln" x="20" y="100" width="165" height="50"/><rect class="ln" x="215" y="100" width="165" height="50"/>
<ellipse class="f6" cx="60" cy="52" rx="28" ry="9"/><ellipse class="f6" cx="340" cy="52" rx="28" ry="9"/>
<line class="hot" x1="60" y1="95" x2="60" y2="64" marker-end="url(#arr)"/><line class="hot" x1="340" y1="95" x2="340" y2="64" marker-end="url(#arr)"/>
<line class="ln" x1="170" y1="90" x2="110" y2="90" marker-end="url(#arr)"/><line class="ln" x1="232" y1="90" x2="290" y2="90" marker-end="url(#arr)"/>
<text class="ts" x="61" y="130" text-anchor="middle">warmer</text><text class="ts" x="143" y="130" text-anchor="middle">cooler</text>
<text class="ts" x="256" y="130" text-anchor="middle">cooler</text><text class="ts" x="339" y="130" text-anchor="middle">warmer</text>
<text class="ts" x="22" y="166">Africa (W)</text><text class="ts" x="185" y="166" text-anchor="end">Sumatra (E)</text>
<text class="ts" x="217" y="166">Africa (W)</text><text class="ts" x="380" y="166" text-anchor="end">Sumatra (E)</text>
<text class="ts" x="102" y="190" text-anchor="middle">generally helps the monsoon</text><text class="ts" x="298" y="190" text-anchor="middle">generally weakens it</text>
</svg>`,
        caption: {
          en: `Positive IOD: the western Indian Ocean is warmer than the east, convection shifts west and the Indian monsoon generally benefits. Negative IOD: the east is warmer and the monsoon tends to weaken.`,
          hi: `धनात्मक IOD: पश्चिमी हिंद महासागर (अफ्रीका की ओर) पूर्व (सुमात्रा की ओर) से गरम होता है, संवहन पश्चिम खिसकता है और भारतीय मानसून को सामान्यतः लाभ होता है। ऋणात्मक IOD: पूर्व गरम होता है और मानसून कमज़ोर होने की प्रवृत्ति रहती है। warmer = गरम, cooler = ठंडा।`
        }
      }
    ],
    mistakes: [
      { en: `The Mascarene High is in the southern Indian Ocean near Madagascar, not over Tibet or the Arabian Sea.`, hi: `मैस्करीन उच्च दाब मेडागास्कर के पास दक्षिणी हिंद महासागर में है, तिब्बत या अरब सागर पर नहीं।` },
      { en: `SOI is Tahiti minus Darwin pressure; it is negative (not positive) during El Niño.`, hi: `SOI = ताहिती घटा डार्विन दाब; एल नीनो में यह ऋणात्मक होता है (धनात्मक नहीं)।` },
      { en: `El Niño makes a weak monsoon likely, not certain; a positive IOD can offset it.`, hi: `एल नीनो कमज़ोर मानसून को संभावित बनाता है, निश्चित नहीं; धनात्मक IOD उसे संतुलित कर सकता है।` },
      { en: `Tamil Nadu’s coast gets most of its rain from the north-east (retreating) monsoon in October–December, not from the south-west monsoon.`, hi: `तमिलनाडु तट को अधिकांश वर्षा अक्टूबर–दिसंबर में उत्तर-पूर्वी (लौटते) मानसून से मिलती है, दक्षिण-पश्चिम मानसून से नहीं।` }
    ],
    check: [
      { q: { en: `Who gave the thermal theory of the monsoon, and when?`, hi: `मानसून का तापीय सिद्धांत किसने और कब दिया?` }, a: { en: `Edmund Halley, 1686.`, hi: `एडमंड हैली, 1686।` } },
      { q: { en: `What happens to the subtropical westerly jet at monsoon onset?`, hi: `मानसून आगमन पर उपोष्ण पछुआ जेट का क्या होता है?` }, a: { en: `It shifts from south of the Himalaya to north of Tibet.`, hi: `यह हिमालय के दक्षिण से तिब्बत के उत्तर खिसक जाती है।` } },
      { q: { en: `How is the SOI calculated?`, hi: `SOI कैसे निकाला जाता है?` }, a: { en: `Pressure difference: Tahiti minus Darwin.`, hi: `दाब का अंतर: ताहिती घटा डार्विन।` } },
      { q: { en: `What is a positive IOD and how does it affect India?`, hi: `धनात्मक IOD क्या है और भारत पर कैसे प्रभाव डालता है?` }, a: { en: `West Indian Ocean warmer than east; generally helps the monsoon.`, hi: `पश्चिमी हिंद महासागर पूर्व से गरम; सामान्यतः मानसून की सहायता।` } },
      { q: { en: `When does the monsoon normally reach Kerala and cover all India?`, hi: `मानसून सामान्यतः केरल कब पहुँचता है और पूरे भारत को कब ढकता है?` }, a: { en: `About 1 June; about 8 July.`, hi: `लगभग 1 जून; लगभग 8 जुलाई।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g2-t7': {
    level: 2,
    minutes: 40,
    before: {
      en: `You should know what mean monthly temperature and annual precipitation mean, and have a rough idea of the world’s vegetation zones. Evapotranspiration (Topic 2 and hydrology) helps for Thornthwaite.`,
      hi: `आपको माध्य मासिक तापमान और वार्षिक वर्षण का अर्थ पता होना चाहिए, और विश्व के वनस्पति क्षेत्रों का मोटा अंदाज़ा होना चाहिए। थॉर्नथ्वेट के लिए वाष्पोत्सर्जन (टॉपिक 2 और जल-विज्ञान) सहायक है।`
    },
    goals: [
      { en: `State the criteria for Köppen’s five main groups A, B, C, D and E.`, hi: `कोपेन के पाँच मुख्य समूहों A, B, C, D और E की कसौटियाँ बता सकें।` },
      { en: `Decode Köppen symbols such as Amw, BWhw, Cwg and Dfc, with Indian examples.`, hi: `Amw, BWhw, Cwg और Dfc जैसे कोपेन प्रतीकों को भारतीय उदाहरणों सहित पढ़ सकें।` },
      { en: `Explain Thornthwaite’s 1931 and 1948 schemes and how they differ from Köppen.`, hi: `थॉर्नथ्वेट की 1931 और 1948 योजनाएँ और वे कोपेन से कैसे भिन्न हैं, समझा सकें।` }
    ],
    steps: [
      {
        title: { en: `Why classify climates at all?`, hi: `जलवायु का वर्गीकरण क्यों?` },
        body: {
          en: `<p>The world has countless local climates. To compare places, map them and link them to soils, vegetation and farming, we group them into a few types. There are two broad approaches. An <b>empirical</b> classification uses observed numbers such as temperature and rainfall; <b>Köppen</b> and <b>Thornthwaite</b> are both empirical. A <b>genetic</b> classification groups climates by their causes, such as air masses or wind systems. Köppen, a German botanist-climatologist, first published his scheme in 1900 and later revised it; its strength is that its boundaries were chosen to match the limits of major <b>vegetation</b> types. It uses only mean monthly temperature and precipitation, which are recorded almost everywhere, so it is easy to apply worldwide.</p>`,
          hi: `<p>विश्व में असंख्य स्थानीय जलवायु हैं। स्थानों की तुलना करने, मानचित्र बनाने और उन्हें मिट्टी, वनस्पति व खेती से जोड़ने के लिए हम उन्हें कुछ प्रकारों में बाँटते हैं। दो व्यापक दृष्टिकोण हैं। <b>आनुभविक (empirical)</b> वर्गीकरण तापमान और वर्षा जैसे प्रेक्षित आँकड़ों का उपयोग करता है; <b>कोपेन</b> और <b>थॉर्नथ्वेट</b> दोनों आनुभविक हैं। <b>जननिक (genetic)</b> वर्गीकरण जलवायु को उनके कारणों, जैसे वायुराशियों या पवन तंत्रों, के आधार पर बाँटता है। जर्मन वनस्पति-जलवायुविद् कोपेन ने अपनी योजना पहली बार 1900 में प्रकाशित की और बाद में संशोधित की; इसकी शक्ति यह है कि इसकी सीमाएँ प्रमुख <b>वनस्पति</b> प्रकारों की सीमाओं से मेल खाने के लिए चुनी गईं। यह केवल माध्य मासिक तापमान और वर्षण का उपयोग करती है, जो लगभग हर जगह दर्ज होते हैं, इसलिए इसे पूरे विश्व में लगाना आसान है।</p>`
        }
      },
      {
        title: { en: `Köppen’s five main groups`, hi: `कोपेन के पाँच मुख्य समूह` },
        body: {
          en: `<p>Follow Diagram 1 from top to bottom. First ask: is the place <b>dry</b>, with potential evaporation greater than precipitation? If yes, it is <b>B</b> (dry), whatever its temperature. If not, look at temperature. <b>A</b> (tropical humid): the coldest month is <b>18°C or more</b> — no real winter. <b>C</b> (warm temperate, mild winter): the coldest month is between <b>−3°C and 18°C</b>. <b>D</b> (cold, snowy forest): the coldest month is <b>−3°C or below</b> but the warmest month is above <b>10°C</b>. <b>E</b> (polar): the warmest month is <b>below 10°C</b>, so trees cannot grow. The 10°C summer line roughly matches the poleward limit of forest, and 18°C matches where certain tropical plants survive. A highland group <b>H</b> was added later for mountains.</p>`,
          hi: `<p>चित्र 1 को ऊपर से नीचे पढ़िए। पहले पूछिए: क्या स्थान <b>शुष्क</b> है, यानी संभावित वाष्पीकरण वर्षण से अधिक है? हाँ तो वह <b>B</b> (शुष्क) है, तापमान चाहे जो हो। नहीं तो तापमान देखिए। <b>A</b> (उष्णकटिबंधीय आर्द्र): सबसे ठंडा महीना <b>18°C या अधिक</b> — कोई वास्तविक शीत ऋतु नहीं। <b>C</b> (गर्म शीतोष्ण, मृदु शीत): सबसे ठंडा महीना <b>−3°C और 18°C</b> के बीच। <b>D</b> (ठंडे, हिमयुक्त वन): सबसे ठंडा महीना <b>−3°C या कम</b> पर सबसे गर्म महीना <b>10°C</b> से अधिक। <b>E</b> (ध्रुवीय): सबसे गर्म महीना <b>10°C से कम</b>, इसलिए पेड़ नहीं उग सकते। 10°C की ग्रीष्म रेखा लगभग वनों की ध्रुवीय सीमा से मेल खाती है, और 18°C वहाँ से जहाँ कुछ उष्णकटिबंधीय पौधे जीवित रहते हैं। पर्वतों के लिए उच्चभूमि समूह <b>H</b> बाद में जोड़ा गया।</p>`
        }
      },
      {
        title: { en: `Second letters: when does it rain?`, hi: `दूसरा अक्षर: वर्षा कब होती है?` },
        body: {
          en: `<p>The second letter usually describes the <b>rainfall season</b>. <b>f</b> (from German <i>feucht</i>, moist) means no dry season — rain in every month. <b>m</b> means monsoon: a short dry season, but so much rain overall that rainforest-like conditions persist. <b>w</b> means a dry <b>winter</b>. <b>s</b> means a dry <b>summer</b>. For the dry group B the second letter is different: <b>W</b> (from <i>Wüste</i>, desert) for arid and <b>S</b> for steppe or semi-arid. For the polar group, <b>T</b> means tundra (warmest month between 0°C and 10°C) and <b>F</b> means ice cap (warmest month below 0°C). So Af is tropical rainforest, Aw is tropical savanna, BWh is hot desert and Cs is the Mediterranean type.</p>`,
          hi: `<p>दूसरा अक्षर प्रायः <b>वर्षा ऋतु</b> बताता है। <b>f</b> (जर्मन <i>feucht</i> = नम) का अर्थ कोई शुष्क ऋतु नहीं — हर महीने वर्षा। <b>m</b> का अर्थ मानसून: छोटी शुष्क ऋतु, पर कुल वर्षा इतनी अधिक कि वर्षावन जैसी दशा बनी रहती है। <b>w</b> का अर्थ शुष्क <b>शीत ऋतु</b>। <b>s</b> का अर्थ शुष्क <b>ग्रीष्म ऋतु</b>। शुष्क समूह B के लिए दूसरा अक्षर अलग है: शुष्क (मरुस्थल) के लिए <b>W</b> (<i>Wüste</i> = मरुस्थल) और स्टेपी या अर्ध-शुष्क के लिए <b>S</b>। ध्रुवीय समूह में <b>T</b> = टुंड्रा (सबसे गर्म महीना 0°C और 10°C के बीच) और <b>F</b> = हिम टोपी (सबसे गर्म महीना 0°C से कम)। अतः Af उष्णकटिबंधीय वर्षावन, Aw उष्णकटिबंधीय सवाना, BWh गर्म मरुस्थल और Cs भूमध्यसागरीय प्रकार है।</p>`
        }
      },
      {
        title: { en: `Third letters and India’s Köppen map`, hi: `तीसरा अक्षर और भारत का कोपेन मानचित्र` },
        body: {
          en: `<p>Third letters add detail. <b>h</b> (<i>heiss</i>) means hot dry climate, <b>k</b> (<i>kalt</i>) cold dry climate. <b>g</b> (Ganges type) means the hottest month comes <b>before</b> the summer solstice and the monsoon. India’s main types, as given in NCERT (Diagram 2): <b>Amw</b> — monsoon with short dry season, west coast south of Goa; <b>As</b> — dry summer, Coromandel coast of Tamil Nadu, which gets its rain in the winter (north-east monsoon); <b>Aw</b> — tropical savanna, most of the peninsula; <b>BShw</b> — semi-arid steppe, parts of Rajasthan, Gujarat and the rain-shadow Deccan; <b>BWhw</b> — hot desert, extreme western Rajasthan; <b>Cwg</b> — dry winter, Ganga plain and much of north India; <b>Dfc</b> — cold humid winter, Arunachal Pradesh; <b>E</b> — polar type in the high Himalaya (Jammu and Kashmir, Ladakh, Himachal).</p>`,
          hi: `<p>तीसरा अक्षर विवरण जोड़ता है। <b>h</b> (<i>heiss</i>) = गर्म शुष्क जलवायु, <b>k</b> (<i>kalt</i>) = ठंडी शुष्क जलवायु। <b>g</b> (गंगा प्रकार) का अर्थ है सबसे गर्म महीना ग्रीष्म संक्रांति और मानसून से <b>पहले</b> आता है। NCERT के अनुसार भारत के मुख्य प्रकार (चित्र 2): <b>Amw</b> — छोटी शुष्क ऋतु वाला मानसून, गोवा के दक्षिण पश्चिमी तट; <b>As</b> — शुष्क ग्रीष्म, तमिलनाडु का कोरोमंडल तट, जिसे वर्षा शीत ऋतु में (उत्तर-पूर्वी मानसून से) मिलती है; <b>Aw</b> — उष्णकटिबंधीय सवाना, अधिकांश प्रायद्वीप; <b>BShw</b> — अर्ध-शुष्क स्टेपी, राजस्थान, गुजरात के भाग और वृष्टि-छाया वाला दक्कन; <b>BWhw</b> — गर्म मरुस्थल, सुदूर पश्चिमी राजस्थान; <b>Cwg</b> — शुष्क शीत, गंगा मैदान और अधिकांश उत्तर भारत; <b>Dfc</b> — ठंडी आर्द्र शीत, अरुणाचल प्रदेश; <b>E</b> — ऊँचे हिमालय (जम्मू-कश्मीर, लद्दाख, हिमाचल) में ध्रुवीय प्रकार।</p>`
        }
      },
      {
        title: { en: `Thornthwaite 1931: efficiency of rainfall`, hi: `थॉर्नथ्वेट 1931: वर्षा की प्रभाविता` },
        body: {
          en: `<p>C. W. Thornthwaite, an American climatologist, felt that the same rainfall means different things in a hot and a cold place, because much more is lost to evaporation in heat. In <b>1931</b> he used <b>precipitation effectiveness (P/E)</b>, comparing precipitation with evaporation month by month, and a <b>temperature efficiency (T/E)</b> index. By P/E he defined five humidity provinces with matching vegetation: <b>A wet</b> (rainforest), <b>B humid</b> (forest), <b>C subhumid</b> (grassland), <b>D semi-arid</b> (steppe) and <b>E arid</b> (desert). He also added letters for the season of rainfall. Combining humidity and temperature gave many climate types. The scheme was applied first to North America and was criticised for being complicated and for needing data that many stations did not have.</p>`,
          hi: `<p>अमेरिकी जलवायुविद् सी. डब्ल्यू. थॉर्नथ्वेट का मानना था कि एक ही वर्षा गर्म और ठंडे स्थान पर अलग अर्थ रखती है, क्योंकि गर्मी में बहुत अधिक जल वाष्पीकरण में खो जाता है। <b>1931</b> में उन्होंने <b>वर्षण प्रभाविता (P/E)</b>, यानी महीने-दर-महीने वर्षण की वाष्पीकरण से तुलना, और <b>तापीय प्रभाविता (T/E)</b> सूचकांक का उपयोग किया। P/E से उन्होंने मेल खाती वनस्पति सहित पाँच आर्द्रता प्रदेश बनाए: <b>A आर्द्र/wet</b> (वर्षावन), <b>B नम/humid</b> (वन), <b>C उप-आर्द्र</b> (घासभूमि), <b>D अर्ध-शुष्क</b> (स्टेपी) और <b>E शुष्क</b> (मरुस्थल)। उन्होंने वर्षा की ऋतु के लिए भी अक्षर जोड़े। आर्द्रता और तापमान को मिलाकर अनेक जलवायु प्रकार बने। यह योजना पहले उत्तरी अमेरिका पर लागू हुई और जटिल होने तथा ऐसे आँकड़े माँगने के लिए आलोचित हुई जो अनेक केंद्रों के पास नहीं थे।</p>`
        }
      },
      {
        title: { en: `Thornthwaite 1948: potential evapotranspiration`, hi: `थॉर्नथ्वेट 1948: संभावित वाष्पोत्सर्जन` },
        body: {
          en: `<p>In <b>1948</b> Thornthwaite introduced a new, more rational idea: <b>potential evapotranspiration (PE)</b> — the water that would be lost by evaporation and plant transpiration if water were always available. PE depends mainly on temperature and day length. Comparing precipitation with PE through a <b>water balance</b> gives a <b>moisture index</b>: positive where there is water surplus, negative where there is deficit. Moisture regions run from <b>A perhumid</b>, <b>B humid</b> (with sub-divisions), <b>C2 moist subhumid</b>, <b>C1 dry subhumid</b>, <b>D semi-arid</b>, to <b>E arid</b> (Diagram 3). A separate <b>thermal efficiency</b> index, based on PE itself, gives temperature types. The 1948 scheme’s great value is the water-balance method, now widely used in agriculture and hydrology, though its climatic boundaries are not linked to vegetation as directly as Köppen’s.</p>`,
          hi: `<p><b>1948</b> में थॉर्नथ्वेट ने नया, अधिक तर्कसंगत विचार दिया: <b>संभावित वाष्पोत्सर्जन (PE)</b> — वह जल जो वाष्पीकरण और पौधों के वाष्पोत्सर्जन से खोया जाएगा यदि जल सदा उपलब्ध हो। PE मुख्यतः तापमान और दिन की लंबाई पर निर्भर है। <b>जल संतुलन</b> द्वारा वर्षण की PE से तुलना करने पर <b>आर्द्रता सूचकांक</b> मिलता है: जहाँ जल अधिशेष है वहाँ धनात्मक, जहाँ कमी है वहाँ ऋणात्मक। आर्द्रता प्रदेश हैं <b>A अति-आर्द्र</b>, <b>B आर्द्र</b> (उप-विभाजनों सहित), <b>C2 नम उप-आर्द्र</b>, <b>C1 शुष्क उप-आर्द्र</b>, <b>D अर्ध-शुष्क</b>, और <b>E शुष्क</b> (चित्र 3)। PE पर ही आधारित अलग <b>तापीय प्रभाविता</b> सूचकांक तापमान प्रकार देता है। 1948 योजना का बड़ा मूल्य जल-संतुलन विधि है, जो अब कृषि और जल-विज्ञान में व्यापक रूप से प्रयुक्त है, यद्यपि इसकी जलवायु सीमाएँ कोपेन जितनी सीधे वनस्पति से नहीं जुड़ी हैं।</p>`
        }
      },
      {
        title: { en: `Köppen vs Thornthwaite: exam summary`, hi: `कोपेन बनाम थॉर्नथ्वेट: परीक्षा सार` },
        body: {
          en: `<p>Köppen: empirical, based on vegetation limits, uses mean monthly temperature and precipitation, letter codes, simple and the most widely used. Thornthwaite: empirical too, but focuses on the <b>efficiency</b> of moisture; 1931 used P/E and T/E indices; 1948 used potential evapotranspiration and a moisture index from a water balance. Remember the key thresholds: A coldest month ≥18°C; C coldest month between −3°C and 18°C; D coldest ≤−3°C and warmest >10°C; E warmest <10°C; ET warmest 0–10°C; EF warmest below 0°C. Typical exam trap: <b>As</b> in India is the Coromandel coast because its rain falls in winter, leaving summer relatively dry; and <b>g</b> means the hottest month comes before the solstice, as in the Ganga plain where May–June is hotter than July.</p>`,
          hi: `<p>कोपेन: आनुभविक, वनस्पति सीमाओं पर आधारित, माध्य मासिक तापमान और वर्षण का उपयोग, अक्षर कोड, सरल और सबसे अधिक प्रयुक्त। थॉर्नथ्वेट: यह भी आनुभविक, पर नमी की <b>प्रभाविता</b> पर केंद्रित; 1931 में P/E और T/E सूचकांक; 1948 में संभावित वाष्पोत्सर्जन और जल संतुलन से आर्द्रता सूचकांक। मुख्य सीमाएँ याद रखें: A सबसे ठंडा महीना ≥18°C; C सबसे ठंडा −3°C से 18°C; D सबसे ठंडा ≤−3°C और सबसे गर्म >10°C; E सबसे गर्म <10°C; ET सबसे गर्म 0–10°C; EF सबसे गर्म 0°C से कम। सामान्य परीक्षा जाल: भारत में <b>As</b> कोरोमंडल तट है क्योंकि वहाँ वर्षा शीत में होती है और ग्रीष्म अपेक्षाकृत शुष्क रहता है; और <b>g</b> का अर्थ सबसे गर्म महीना संक्रांति से पहले, जैसे गंगा मैदान में जहाँ मई–जून जुलाई से अधिक गर्म हैं।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `Köppen main groups: decision chart`, hi: `कोपेन के मुख्य समूह: निर्णय चार्ट` },
        svg: `<svg class="dg" viewBox="0 0 400 330" xmlns="http://www.w3.org/2000/svg">
<rect class="f6" x="110" y="12" width="180" height="36" rx="6"/><text class="t" x="200" y="28" text-anchor="middle">Evaporation more than</text><text class="t" x="200" y="42" text-anchor="middle">precipitation?</text>
<line class="ln" x1="290" y1="30" x2="322" y2="30" marker-end="url(#arr)"/><text class="ts" x="306" y="24" text-anchor="middle">yes</text>
<rect class="f3" x="326" y="14" width="64" height="32" rx="6"/><text class="tb" x="358" y="35" text-anchor="middle">B dry</text>
<line class="ln" x1="200" y1="48" x2="200" y2="74" marker-end="url(#arr)"/><text class="ts" x="208" y="66">no</text>
<rect class="f6" x="110" y="78" width="180" height="36" rx="6"/><text class="t" x="200" y="94" text-anchor="middle">Coldest month</text><text class="t" x="200" y="108" text-anchor="middle">18°C or more?</text>
<line class="ln" x1="290" y1="96" x2="322" y2="96" marker-end="url(#arr)"/><text class="ts" x="306" y="90" text-anchor="middle">yes</text>
<rect class="f1" x="326" y="80" width="64" height="32" rx="6"/><text class="tb" x="358" y="101" text-anchor="middle">A tropical</text>
<line class="ln" x1="200" y1="114" x2="200" y2="140" marker-end="url(#arr)"/><text class="ts" x="208" y="132">no</text>
<rect class="f6" x="110" y="144" width="180" height="36" rx="6"/><text class="t" x="200" y="160" text-anchor="middle">Coldest month</text><text class="t" x="200" y="174" text-anchor="middle">above −3°C?</text>
<line class="ln" x1="290" y1="162" x2="322" y2="162" marker-end="url(#arr)"/><text class="ts" x="306" y="156" text-anchor="middle">yes</text>
<rect class="f2" x="326" y="146" width="64" height="32" rx="6"/><text class="tb" x="358" y="167" text-anchor="middle">C mild</text>
<line class="ln" x1="200" y1="180" x2="200" y2="206" marker-end="url(#arr)"/><text class="ts" x="208" y="198">no</text>
<rect class="f6" x="110" y="210" width="180" height="36" rx="6"/><text class="t" x="200" y="226" text-anchor="middle">Warmest month</text><text class="t" x="200" y="240" text-anchor="middle">above 10°C?</text>
<line class="ln" x1="290" y1="228" x2="322" y2="228" marker-end="url(#arr)"/><text class="ts" x="306" y="222" text-anchor="middle">yes</text>
<rect class="f5" x="326" y="212" width="64" height="32" rx="6"/><text class="tb" x="358" y="233" text-anchor="middle">D cold</text>
<line class="ln" x1="200" y1="246" x2="200" y2="272" marker-end="url(#arr)"/><text class="ts" x="208" y="264">no</text>
<rect class="f4" x="140" y="276" width="120" height="32" rx="6"/><text class="tb" x="200" y="297" text-anchor="middle">E polar</text>
<text class="ts" x="270" y="290">ET: warmest 0–10°C</text><text class="ts" x="270" y="304">EF: warmest below 0°C</text>
<text class="ts" x="14" y="100">A: no winter</text><text class="ts" x="14" y="166">C: −3 to 18°C</text><text class="ts" x="14" y="232">D: snowy forest</text>
<text class="ts" x="14" y="322">H (highland) added later</text>
</svg>`,
        caption: {
          en: `Test dryness first: if evaporation exceeds precipitation the climate is B. Otherwise the coldest month separates A (18°C or more), C (between −3°C and 18°C) and D/E; the warmest month separates D (above 10°C) from E (below 10°C).`,
          hi: `पहले शुष्कता जाँचें: यदि वाष्पीकरण वर्षण से अधिक है तो जलवायु B है। अन्यथा सबसे ठंडा महीना A (18°C या अधिक), C (−3°C और 18°C के बीच) और D/E को अलग करता है; सबसे गर्म महीना D (10°C से अधिक) को E (10°C से कम) से अलग करता है। yes = हाँ, no = नहीं।`
        }
      },
      {
        title: { en: `Köppen letters and Indian examples`, hi: `कोपेन अक्षर और भारतीय उदाहरण` },
        svg: `<svg class="dg" viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg">
<rect class="f6" x="8" y="10" width="384" height="24"/>
<text class="tb" x="16" y="27">Type</text><text class="tb" x="70" y="27">Meaning</text><text class="tb" x="230" y="27">Region in India</text>
<line class="ln2" x1="8" y1="34" x2="392" y2="34"/>
<rect class="f1" x="8" y="38" width="52" height="28"/><text class="tb" x="16" y="57">Amw</text><text class="ts" x="70" y="57">monsoon, short dry season</text><text class="ts" x="230" y="57">West coast south of Goa</text>
<rect class="f1" x="8" y="70" width="52" height="28"/><text class="tb" x="16" y="89">As</text><text class="ts" x="70" y="89">dry summer, winter rain</text><text class="ts" x="230" y="89">Coromandel coast (TN)</text>
<rect class="f1" x="8" y="102" width="52" height="28"/><text class="tb" x="16" y="121">Aw</text><text class="ts" x="70" y="121">tropical savanna</text><text class="ts" x="230" y="121">Most of peninsula</text>
<rect class="f3" x="8" y="134" width="52" height="28"/><text class="tb" x="16" y="153">BShw</text><text class="ts" x="70" y="153">semi-arid steppe</text><text class="ts" x="230" y="153">Rajasthan, Gujarat, Deccan</text>
<rect class="f3" x="8" y="166" width="52" height="28"/><text class="tb" x="16" y="185">BWhw</text><text class="ts" x="70" y="185">hot desert</text><text class="ts" x="230" y="185">Extreme west Rajasthan</text>
<rect class="f2" x="8" y="198" width="52" height="28"/><text class="tb" x="16" y="217">Cwg</text><text class="ts" x="70" y="217">dry winter, hot pre-monsoon</text><text class="ts" x="230" y="217">Ganga plain</text>
<rect class="f5" x="8" y="230" width="52" height="28"/><text class="tb" x="16" y="249">Dfc</text><text class="ts" x="70" y="249">cold, humid winter</text><text class="ts" x="230" y="249">Arunachal Pradesh</text>
<rect class="f4" x="8" y="262" width="52" height="28"/><text class="tb" x="16" y="281">E</text><text class="ts" x="70" y="281">polar (ET/EF)</text><text class="ts" x="230" y="281">High Himalaya, Ladakh</text>
<text class="ts" x="16" y="310">f wet all year · m monsoon · w dry winter · s dry summer</text>
</svg>`,
        caption: {
          en: `Köppen types found in India (after NCERT). Capital letter = main group; second letter = rainfall season (or W/S for dry climates); third letter = extra detail (h hot, g hottest month before the solstice, c cool short summer).`,
          hi: `भारत में मिलने वाले कोपेन प्रकार (NCERT के अनुसार)। बड़ा अक्षर = मुख्य समूह; दूसरा अक्षर = वर्षा ऋतु (या शुष्क जलवायु के लिए W/S); तीसरा अक्षर = अतिरिक्त विवरण (h गर्म, g सबसे गर्म महीना संक्रांति से पहले, c ठंडा छोटा ग्रीष्म)। f सालभर वर्षा, m मानसून, w शुष्क शीत, s शुष्क ग्रीष्म।`
        }
      },
      {
        title: { en: `Thornthwaite’s two schemes compared`, hi: `थॉर्नथ्वेट की दो योजनाओं की तुलना` },
        svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="102" y="22" text-anchor="middle">1931: P/E index</text><text class="tb" x="298" y="22" text-anchor="middle">1948: moisture index (PE)</text>
<line class="dash" x1="200" y1="30" x2="200" y2="286"/>
<rect class="f4" x="20" y="34" width="164" height="34"/><text class="ts" x="30" y="55">A wet — rainforest</text>
<rect class="f5" x="20" y="72" width="164" height="34"/><text class="ts" x="30" y="93">B humid — forest</text>
<rect class="f2" x="20" y="110" width="164" height="34"/><text class="ts" x="30" y="131">C subhumid — grassland</text>
<rect class="f3" x="20" y="148" width="164" height="34"/><text class="ts" x="30" y="169">D semi-arid — steppe</text>
<rect class="f1" x="20" y="186" width="164" height="34"/><text class="ts" x="30" y="207">E arid — desert</text>
<rect class="f4" x="216" y="34" width="164" height="28"/><text class="ts" x="226" y="52">A perhumid</text>
<rect class="f5" x="216" y="66" width="164" height="28"/><text class="ts" x="226" y="84">B humid (B1–B4)</text>
<rect class="f2" x="216" y="98" width="164" height="28"/><text class="ts" x="226" y="116">C2 moist subhumid</text>
<rect class="f2" x="216" y="130" width="164" height="28"/><text class="ts" x="226" y="148">C1 dry subhumid</text>
<rect class="f3" x="216" y="162" width="164" height="28"/><text class="ts" x="226" y="180">D semi-arid</text>
<rect class="f1" x="216" y="194" width="164" height="28"/><text class="ts" x="226" y="212">E arid</text>
<line class="ln" x1="10" y1="40" x2="10" y2="214" marker-end="url(#arr)"/><line class="ln" x1="392" y1="40" x2="392" y2="216" marker-end="url(#arr)"/>
<text class="ts" x="102" y="244" text-anchor="middle">precipitation vs evaporation</text><text class="ts" x="102" y="258" text-anchor="middle">plus T/E for temperature</text>
<text class="ts" x="298" y="244" text-anchor="middle">precipitation vs potential</text><text class="ts" x="298" y="258" text-anchor="middle">evapotranspiration (water</text><text class="ts" x="298" y="272" text-anchor="middle">balance: surplus, deficit)</text>
</svg>`,
        caption: {
          en: `Left: the 1931 scheme ranks humidity by precipitation effectiveness, each province tied to a vegetation type. Right: the 1948 scheme uses a moisture index from a water balance of precipitation against potential evapotranspiration. Arrows point towards drier climates.`,
          hi: `बायाँ: 1931 योजना वर्षण प्रभाविता से आर्द्रता का क्रम बनाती है, हर प्रदेश एक वनस्पति प्रकार से जुड़ा (wet आर्द्र, humid नम, subhumid उप-आर्द्र, semi-arid अर्ध-शुष्क, arid शुष्क)। दायाँ: 1948 योजना वर्षण और संभावित वाष्पोत्सर्जन के जल संतुलन से बने आर्द्रता सूचकांक का उपयोग करती है (perhumid = अति-आर्द्र)। तीर अधिक शुष्क जलवायु की ओर संकेत करते हैं।`
        }
      }
    ],
    mistakes: [
      { en: `B is decided by dryness, not temperature; a hot desert is B, not A.`, hi: `B शुष्कता से तय होता है, तापमान से नहीं; गर्म मरुस्थल B है, A नहीं।` },
      { en: `As (dry summer) in India is the Coromandel coast, not the west coast.`, hi: `भारत में As (शुष्क ग्रीष्म) कोरोमंडल तट है, पश्चिमी तट नहीं।` },
      { en: `Potential evapotranspiration belongs to Thornthwaite’s 1948 scheme; the 1931 scheme used P/E and T/E indices.`, hi: `संभावित वाष्पोत्सर्जन थॉर्नथ्वेट की 1948 योजना का है; 1931 योजना में P/E और T/E सूचकांक थे।` }
    ],
    check: [
      { q: { en: `What is the coldest-month limit for Köppen’s A group?`, hi: `कोपेन के A समूह के लिए सबसे ठंडे महीने की सीमा क्या है?` }, a: { en: `18°C or more.`, hi: `18°C या अधिक।` } },
      { q: { en: `What does "g" mean in Cwg?`, hi: `Cwg में "g" का क्या अर्थ है?` }, a: { en: `The hottest month comes before the summer solstice (Ganges type).`, hi: `सबसे गर्म महीना ग्रीष्म संक्रांति से पहले आता है (गंगा प्रकार)।` } },
      { q: { en: `Which Köppen type covers Arunachal Pradesh?`, hi: `अरुणाचल प्रदेश पर कौन सा कोपेन प्रकार है?` }, a: { en: `Dfc.`, hi: `Dfc।` } },
      { q: { en: `What new concept did Thornthwaite introduce in 1948?`, hi: `थॉर्नथ्वेट ने 1948 में कौन सी नई अवधारणा दी?` }, a: { en: `Potential evapotranspiration and a water-balance moisture index.`, hi: `संभावित वाष्पोत्सर्जन और जल-संतुलन आर्द्रता सूचकांक।` } }
    ]
  }
});

Object.assign(window.NETDATA.extra, {
  'g2-t8': {
    level: 2,
    minutes: 40,
    before: {
      en: `Revise the heat budget (Topic 2): short-wave radiation in, long-wave radiation out, and how the atmosphere absorbs terrestrial radiation.`,
      hi: `ऊष्मा बजट (टॉपिक 2) दोहरा लें: लघु तरंग विकिरण अंदर, दीर्घ तरंग विकिरण बाहर, और वायुमंडल पार्थिव विकिरण को कैसे अवशोषित करता है।`
    },
    goals: [
      { en: `Explain the greenhouse effect and name the main greenhouse gases.`, hi: `ग्रीनहाउस प्रभाव समझा सकें और मुख्य ग्रीनहाउस गैसों के नाम बता सकें।` },
      { en: `Distinguish natural causes of climate change (Milankovitch cycles, solar output, volcanoes) from human causes.`, hi: `जलवायु परिवर्तन के प्राकृतिक कारणों (मिलांकोविच चक्र, सौर उत्पादन, ज्वालामुखी) को मानवीय कारणों से अलग कर सकें।` },
      { en: `List the major international agreements on ozone and climate in order.`, hi: `ओज़ोन और जलवायु पर प्रमुख अंतरराष्ट्रीय समझौतों को क्रम से बता सकें।` },
      { en: `Describe likely impacts of warming on India.`, hi: `भारत पर तापन के संभावित प्रभाव बता सकें।` }
    ],
    steps: [
      {
        title: { en: `Weather changes daily; climate changes slowly`, hi: `मौसम रोज़ बदलता है; जलवायु धीरे बदलती है` },
        body: {
          en: `<p>Climate is the long-term average of weather, usually over 30 years or more. It has always changed. In the geological past, the Earth went through warm periods and long <b>ice ages</b>; the most recent glacial period ended roughly 10,000 years ago, and since then we have lived in the warmer <b>Holocene</b>. Evidence comes from <b>ice cores</b> (trapped air bubbles record old atmospheres), <b>tree rings</b>, <b>pollen</b> in lake sediments, ocean sediments, corals and old glacial landforms. What worries scientists now is the <b>speed</b> of present warming and its clear link to human activity. To understand it, we first need the greenhouse effect, then the natural causes, and then the human ones.</p>`,
          hi: `<p>जलवायु मौसम का दीर्घकालिक औसत है, प्रायः 30 वर्ष या अधिक का। यह सदा बदलती रही है। भूवैज्ञानिक अतीत में पृथ्वी गर्म कालों और लंबे <b>हिमयुगों</b> से गुज़री; सबसे हाल का हिमनद काल लगभग 10,000 वर्ष पहले समाप्त हुआ, और तब से हम गर्म <b>होलोसीन</b> में रह रहे हैं। प्रमाण <b>हिम क्रोड (ice cores)</b> (फँसे वायु बुलबुले पुराने वायुमंडल को दर्ज करते हैं), <b>वृक्ष वलय</b>, झील अवसादों में <b>परागकण</b>, महासागरीय अवसाद, प्रवाल और पुराने हिमनदीय भू-आकृतियों से मिलते हैं। आज वैज्ञानिकों की चिंता वर्तमान तापन की <b>गति</b> और मानव गतिविधि से इसका स्पष्ट संबंध है। इसे समझने के लिए पहले ग्रीनहाउस प्रभाव, फिर प्राकृतिक कारण, और फिर मानवीय कारण समझने होंगे।</p>`
        }
      },
      {
        title: { en: `The greenhouse effect: a blanket, not a mirror`, hi: `ग्रीनहाउस प्रभाव: कंबल, दर्पण नहीं` },
        body: {
          en: `<p>Look at Diagram 1. Sunlight arrives mostly as <b>short-wave</b> radiation, which passes easily through the atmosphere and warms the ground. The warm ground gives off <b>long-wave (infrared)</b> radiation. Certain gases — <b>water vapour</b>, <b>carbon dioxide</b>, <b>methane</b>, <b>nitrous oxide</b>, <b>ozone</b> and the man-made <b>CFCs</b> — absorb much of this outgoing infrared and send part of it back down. So the lower atmosphere and surface stay warmer than they otherwise would. This <b>natural greenhouse effect</b> is good: without it, the Earth would be far too cold for most life. The problem is the <b>enhanced</b> greenhouse effect — adding extra gases thickens the blanket, so more heat is held and the planet warms.</p>`,
          hi: `<p>चित्र 1 देखिए। सूर्य का प्रकाश अधिकतर <b>लघु तरंग</b> विकिरण के रूप में आता है, जो वायुमंडल से आसानी से गुज़रकर भूमि को गरम करता है। गरम भूमि <b>दीर्घ तरंग (अवरक्त)</b> विकिरण छोड़ती है। कुछ गैसें — <b>जलवाष्प</b>, <b>कार्बन डाइऑक्साइड</b>, <b>मीथेन</b>, <b>नाइट्रस ऑक्साइड</b>, <b>ओज़ोन</b> और मानव-निर्मित <b>CFC</b> — इस बाहर जाते अवरक्त का बड़ा भाग अवशोषित कर उसका कुछ अंश वापस नीचे भेजती हैं। इसलिए निचला वायुमंडल और सतह अन्यथा की तुलना में अधिक गरम रहते हैं। यह <b>प्राकृतिक ग्रीनहाउस प्रभाव</b> अच्छा है: इसके बिना पृथ्वी अधिकांश जीवन के लिए बहुत ठंडी होती। समस्या <b>संवर्धित (enhanced)</b> ग्रीनहाउस प्रभाव है — अतिरिक्त गैसें जोड़ने से कंबल मोटा होता है, अधिक ऊष्मा रुकती है और ग्रह गरम होता है।</p>`
        }
      },
      {
        title: { en: `Natural causes: orbit, Sun and volcanoes`, hi: `प्राकृतिक कारण: कक्षा, सूर्य और ज्वालामुखी` },
        body: {
          en: `<p>The Serbian scientist <b>Milutin Milankovitch</b> showed that slow changes in the Earth’s orbit alter how sunlight is spread over the seasons (Diagram 2). <b>Eccentricity</b> — the orbit changes from nearly circular to more elliptical over about <b>100,000 years</b>. <b>Obliquity</b> — the tilt of the axis varies between about <b>22.1° and 24.5°</b> over about <b>41,000 years</b>. <b>Precession</b> — the axis wobbles like a spinning top over about <b>26,000 years</b>. Together these cycles pace the ice ages. Changes in <b>solar output</b>, such as sunspot activity, also matter. Large <b>volcanic eruptions</b> throw sulphur gases into the stratosphere, forming aerosols that reflect sunlight and cool the Earth for a year or two; Mount Pinatubo in 1991 is the classic example.</p>`,
          hi: `<p>सर्बियाई वैज्ञानिक <b>मिलुटिन मिलांकोविच</b> ने दिखाया कि पृथ्वी की कक्षा में धीमे परिवर्तन ऋतुओं में सूर्य प्रकाश के वितरण को बदलते हैं (चित्र 2)। <b>उत्केंद्रता (eccentricity)</b> — लगभग <b>1,00,000 वर्षों</b> में कक्षा लगभग वृत्ताकार से अधिक दीर्घवृत्ताकार होती है। <b>अक्षीय झुकाव (obliquity)</b> — अक्ष का झुकाव लगभग <b>41,000 वर्षों</b> में लगभग <b>22.1° और 24.5°</b> के बीच बदलता है। <b>पुरस्सरण (precession)</b> — अक्ष लगभग <b>26,000 वर्षों</b> में घूमते लट्टू की तरह डगमगाता है। ये चक्र मिलकर हिमयुगों की लय तय करते हैं। <b>सौर उत्पादन</b> में परिवर्तन, जैसे सौर कलंक गतिविधि, भी महत्त्वपूर्ण हैं। बड़े <b>ज्वालामुखी विस्फोट</b> सल्फ़र गैसें समतापमंडल में फेंकते हैं, जो एरोसोल बनाकर सूर्य प्रकाश परावर्तित करते हैं और पृथ्वी को एक-दो वर्ष ठंडा करते हैं; 1991 का माउंट पिनातुबो उत्कृष्ट उदाहरण है।</p>`
        }
      },
      {
        title: { en: `Human causes: the enhanced greenhouse effect`, hi: `मानवीय कारण: संवर्धित ग्रीनहाउस प्रभाव` },
        body: {
          en: `<p>Since the Industrial Revolution, people have burned coal, oil and gas, releasing <b>carbon dioxide</b>, the most important human-added greenhouse gas. <b>Deforestation</b> removes trees that would absorb CO₂. <b>Methane</b> comes from rice paddies, cattle, landfills and leaks from fossil-fuel use; <b>nitrous oxide</b> comes largely from fertilisers. Methane and nitrous oxide are present in smaller amounts but trap much more heat per molecule than CO₂. <b>CFCs</b>, once used in refrigerators and sprays, are both greenhouse gases and destroyers of stratospheric ozone. Land-use change also alters albedo, and cities create <b>urban heat islands</b>, though these are local. According to the IPCC’s Sixth Assessment Report, human activity has warmed the planet by about <b>1.1°C</b> above pre-industrial levels.</p>`,
          hi: `<p>औद्योगिक क्रांति के बाद से लोग कोयला, तेल और गैस जलाकर <b>कार्बन डाइऑक्साइड</b> छोड़ रहे हैं, जो मानव द्वारा जोड़ी गई सबसे महत्त्वपूर्ण ग्रीनहाउस गैस है। <b>वनोन्मूलन</b> उन पेड़ों को हटाता है जो CO₂ सोखते। <b>मीथेन</b> धान के खेतों, मवेशियों, कचरा भराव स्थलों और जीवाश्म ईंधन के रिसाव से आती है; <b>नाइट्रस ऑक्साइड</b> मुख्यतः उर्वरकों से। मीथेन और नाइट्रस ऑक्साइड कम मात्रा में हैं पर प्रति अणु CO₂ से कहीं अधिक ऊष्मा रोकती हैं। <b>CFC</b>, जो कभी रेफ़्रिजरेटरों और स्प्रे में प्रयुक्त होते थे, ग्रीनहाउस गैस भी हैं और समतापमंडलीय ओज़ोन के विनाशक भी। भूमि-उपयोग परिवर्तन ऐल्बिडो भी बदलता है, और शहर <b>नगरीय ऊष्मा द्वीप</b> बनाते हैं, यद्यपि ये स्थानीय हैं। IPCC की छठी आकलन रिपोर्ट के अनुसार मानव गतिविधि ने ग्रह को पूर्व-औद्योगिक स्तर से लगभग <b>1.1°C</b> गरम किया है।</p>`
        }
      },
      {
        title: { en: `Impacts, with India in focus`, hi: `प्रभाव, भारत पर ध्यान` },
        body: {
          en: `<p>A warmer world means more than higher temperatures. Glaciers and ice sheets melt and the oceans expand as they warm, so <b>sea level rises</b>, threatening low coasts and islands — for India, the Sundarbans, Mumbai, Kolkata and the Lakshadweep islands are often cited. <b>Himalayan glaciers</b> retreat, affecting rivers fed by snow and ice. Heavy-rain events and <b>heat waves</b> become more frequent, while monsoon rainfall becomes more erratic. Warmer seas favour stronger cyclones and cause <b>coral bleaching</b>. Agriculture faces heat stress and water shortages; diseases like malaria may spread to new areas. Oceans absorb CO₂ and become more acidic. The poor, who contribute least, often suffer most — the basis of the principle of <b>common but differentiated responsibilities</b>.</p>`,
          hi: `<p>गरम विश्व का अर्थ केवल ऊँचा तापमान नहीं। हिमनद और हिम चादरें पिघलती हैं और गरम होने पर महासागर फैलते हैं, इसलिए <b>समुद्र तल ऊपर उठता</b> है, जिससे निचले तटों और द्वीपों को ख़तरा है — भारत के लिए सुंदरबन, मुंबई, कोलकाता और लक्षद्वीप प्रायः उद्धृत होते हैं। <b>हिमालयी हिमनद</b> पीछे हटते हैं, जिससे हिम-पोषित नदियाँ प्रभावित होती हैं। भारी वर्षा की घटनाएँ और <b>लू (heat waves)</b> अधिक बार होती हैं, जबकि मानसून वर्षा अधिक अनियमित हो जाती है। गरम सागर प्रबल चक्रवातों को बढ़ावा देते हैं और <b>प्रवाल विरंजन</b> करते हैं। कृषि को ताप तनाव और जल कमी झेलनी पड़ती है; मलेरिया जैसे रोग नए क्षेत्रों में फैल सकते हैं। महासागर CO₂ सोखकर अधिक अम्लीय होते हैं। ग़रीब, जिनका योगदान सबसे कम है, प्रायः सबसे अधिक भुगतते हैं — यही <b>साझा पर विभेदित उत्तरदायित्व</b> के सिद्धांत का आधार है।</p>`
        }
      },
      {
        title: { en: `The world responds: a timeline`, hi: `विश्व की प्रतिक्रिया: एक समयरेखा` },
        body: {
          en: `<p>Follow Diagram 3. <b>1987 Montreal Protocol</b> — to phase out ozone-depleting substances such as CFCs; it is often called the most successful environmental treaty. <b>1988 IPCC</b> — the Intergovernmental Panel on Climate Change, set up by WMO and UNEP to assess the science. <b>1992 UNFCCC</b> — the climate convention signed at the Rio Earth Summit. <b>1997 Kyoto Protocol</b> — legally binding emission cuts for developed countries; it came into force in <b>2005</b>. <b>2008</b> — India’s <b>National Action Plan on Climate Change</b> with eight national missions, including the solar mission. <b>2015 Paris Agreement</b> — all countries submit their own pledges (Nationally Determined Contributions), aiming to keep warming well below 2°C and to pursue 1.5°C. <b>2021 COP26, Glasgow</b> — India announced a net-zero target for <b>2070</b>.</p>`,
          hi: `<p>चित्र 3 देखिए। <b>1987 मॉन्ट्रियल प्रोटोकॉल</b> — CFC जैसे ओज़ोन-क्षयकारी पदार्थों को चरणबद्ध रूप से समाप्त करने के लिए; इसे प्रायः सबसे सफल पर्यावरण संधि कहा जाता है। <b>1988 IPCC</b> — जलवायु परिवर्तन पर अंतर-सरकारी पैनल, विज्ञान के आकलन हेतु WMO और UNEP द्वारा स्थापित। <b>1992 UNFCCC</b> — रियो पृथ्वी सम्मेलन में हस्ताक्षरित जलवायु अभिसमय। <b>1997 क्योटो प्रोटोकॉल</b> — विकसित देशों के लिए क़ानूनी रूप से बाध्यकारी उत्सर्जन कटौती; यह <b>2005</b> में लागू हुआ। <b>2008</b> — सौर मिशन सहित आठ राष्ट्रीय मिशनों वाली भारत की <b>जलवायु परिवर्तन पर राष्ट्रीय कार्य योजना</b>। <b>2015 पेरिस समझौता</b> — सभी देश अपने संकल्प (राष्ट्रीय स्तर पर निर्धारित योगदान) देते हैं, तापन को 2°C से काफ़ी नीचे रखने और 1.5°C का प्रयास करने का लक्ष्य। <b>2021 COP26, ग्लासगो</b> — भारत ने <b>2070</b> तक नेट-ज़ीरो का लक्ष्य घोषित किया।</p>`
        }
      },
      {
        title: { en: `Mitigation, adaptation and exam summary`, hi: `शमन, अनुकूलन और परीक्षा सार` },
        body: {
          en: `<p>Responses are of two kinds. <b>Mitigation</b> reduces the cause: renewable energy, energy efficiency, protecting and planting forests (carbon sinks), cleaner transport, carbon pricing. <b>Adaptation</b> reduces the harm: drought-tolerant crops, early warning for cyclones and heat waves, coastal protection, better water storage. Exam summary: natural greenhouse effect is essential, the enhanced one is the problem; main gases CO₂, CH₄, N₂O, O₃, water vapour, CFCs; Milankovitch cycles ~100,000 (eccentricity), ~41,000 (tilt), ~26,000 years (precession); volcanic aerosols cool (Pinatubo 1991); Montreal 1987 is about ozone, not climate; Kyoto 1997, in force 2005; Paris 2015 uses NDCs; India net-zero 2070. Do not confuse the <b>ozone hole</b> (more UV reaching the ground) with <b>global warming</b> (more heat trapped) — linked by CFCs, but different processes.</p>`,
          hi: `<p>प्रतिक्रियाएँ दो प्रकार की हैं। <b>शमन (mitigation)</b> कारण घटाता है: नवीकरणीय ऊर्जा, ऊर्जा दक्षता, वनों की रक्षा और रोपण (कार्बन सिंक), स्वच्छ परिवहन, कार्बन मूल्य निर्धारण। <b>अनुकूलन (adaptation)</b> हानि घटाता है: सूखा-सहिष्णु फ़सलें, चक्रवात और लू की पूर्व चेतावनी, तटीय सुरक्षा, बेहतर जल भंडारण। परीक्षा सार: प्राकृतिक ग्रीनहाउस प्रभाव आवश्यक है, संवर्धित प्रभाव समस्या है; मुख्य गैसें CO₂, CH₄, N₂O, O₃, जलवाष्प, CFC; मिलांकोविच चक्र ~1,00,000 (उत्केंद्रता), ~41,000 (झुकाव), ~26,000 वर्ष (पुरस्सरण); ज्वालामुखी एरोसोल ठंडा करते हैं (पिनातुबो 1991); मॉन्ट्रियल 1987 ओज़ोन के बारे में है, जलवायु के नहीं; क्योटो 1997, लागू 2005; पेरिस 2015 में NDC; भारत नेट-ज़ीरो 2070। <b>ओज़ोन छिद्र</b> (भूमि तक अधिक UV) को <b>वैश्विक तापन</b> (अधिक ऊष्मा का रुकना) से न मिलाएँ — CFC से जुड़े हैं, पर प्रक्रियाएँ अलग हैं।</p>`
        }
      }
    ],
    diagrams: [
      {
        title: { en: `The greenhouse effect`, hi: `ग्रीनहाउस प्रभाव` },
        svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<circle class="F3" cx="40" cy="36" r="20"/><text class="ts" x="40" y="72" text-anchor="middle">Sun</text>
<rect class="f6" x="8" y="96" width="384" height="56"/>
<text class="tb" x="384" y="114" text-anchor="end">Greenhouse gases</text><text class="ts" x="384" y="128" text-anchor="end">CO₂, CH₄, N₂O, H₂O</text>
<rect class="f8" x="8" y="220" width="384" height="36"/><line class="ln" x1="8" y1="220" x2="392" y2="220"/>
<text class="tb" x="200" y="244" text-anchor="middle">Earth’s surface warms</text>
<line class="hot" x1="70" y1="50" x2="140" y2="214" marker-end="url(#arr)"/>
<text class="ts" x="122" y="200" text-anchor="end">short-wave in</text>
<line class="cool" x1="200" y1="214" x2="200" y2="20" marker-end="url(#arr)"/><text class="ts" x="208" y="30">some escapes to space</text>
<line class="cool" x1="260" y1="214" x2="276" y2="132" marker-end="url(#arr)"/>
<line class="cool" x1="290" y1="132" x2="306" y2="210" marker-end="url(#arr)"/>
<text class="ts" x="256" y="200" text-anchor="end">long-wave</text><text class="ts" x="256" y="212" text-anchor="end">out</text>
<text class="ts" x="312" y="180">sent back down</text>
<line class="ln2" x1="100" y1="96" x2="118" y2="70" marker-end="url(#arrs)"/><text class="ts" x="126" y="66">some reflected</text>
</svg>`,
        caption: {
          en: `Short-wave sunlight passes through the atmosphere and warms the surface. The surface emits long-wave (infrared) radiation; greenhouse gases absorb much of it and re-radiate part back down, keeping the surface warmer. Adding more gases strengthens this effect.`,
          hi: `लघु तरंग सूर्य प्रकाश (short-wave in) वायुमंडल से गुज़रकर सतह को गरम करता है। सतह दीर्घ तरंग (अवरक्त) विकिरण छोड़ती है (long-wave out); ग्रीनहाउस गैसें उसका बड़ा भाग अवशोषित कर कुछ अंश वापस नीचे भेजती हैं (sent back down), जिससे सतह अधिक गरम रहती है। कुछ विकिरण अंतरिक्ष में निकल जाता है। अधिक गैसें जोड़ने से यह प्रभाव बढ़ता है।`
        }
      },
      {
        title: { en: `Milankovitch cycles`, hi: `मिलांकोविच चक्र` },
        svg: `<svg class="dg" viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="70" y="22" text-anchor="middle">Eccentricity</text><text class="tb" x="200" y="22" text-anchor="middle">Obliquity (tilt)</text><text class="tb" x="330" y="22" text-anchor="middle">Precession</text>
<line class="dash" x1="135" y1="30" x2="135" y2="204"/><line class="dash" x1="265" y1="30" x2="265" y2="204"/>
<circle class="ln" cx="70" cy="100" r="44"/><ellipse class="ln2" cx="70" cy="100" rx="58" ry="34"/><circle class="F3" cx="70" cy="100" r="7"/>
<text class="ts" x="70" y="160" text-anchor="middle">circle ↔ ellipse</text><text class="tb" x="70" y="190" text-anchor="middle">~100,000 yr</text>
<circle class="F1" cx="200" cy="110" r="26"/><line class="ln" x1="200" y1="62" x2="200" y2="158"/><line class="ln2" x1="184" y1="66" x2="216" y2="154"/><line class="ln2" x1="179" y1="70" x2="221" y2="150"/>
<text class="ts" x="200" y="174" text-anchor="middle">22.1° to 24.5°</text><text class="tb" x="200" y="190" text-anchor="middle">~41,000 yr</text>
<circle class="F1" cx="330" cy="116" r="24"/><line class="ln" x1="318" y1="64" x2="342" y2="168"/><ellipse class="ln2" cx="318" cy="64" rx="22" ry="7"/>
<line class="ln2" x1="306" y1="60" x2="298" y2="66" marker-end="url(#arrs)"/>
<text class="ts" x="330" y="182" text-anchor="middle">axis wobbles</text><text class="tb" x="330" y="200" text-anchor="middle">~26,000 yr</text>
<text class="ts" x="200" y="222" text-anchor="middle">Together they pace the ice ages</text>
</svg>`,
        caption: {
          en: `Three slow orbital cycles change how sunlight is spread over the year: the orbit’s shape (eccentricity, about 100,000 years), the tilt of the axis between about 22.1° and 24.5° (about 41,000 years) and the wobble of the axis (precession, about 26,000 years).`,
          hi: `तीन धीमे कक्षीय चक्र वर्ष भर सूर्य प्रकाश के वितरण को बदलते हैं: कक्षा का आकार (उत्केंद्रता, लगभग 1,00,000 वर्ष; circle ↔ ellipse = वृत्त ↔ दीर्घवृत्त), अक्ष का झुकाव लगभग 22.1° से 24.5° (लगभग 41,000 वर्ष) और अक्ष का डगमगाना (पुरस्सरण, लगभग 26,000 वर्ष)। ये मिलकर हिमयुगों की लय तय करते हैं।`
        }
      },
      {
        title: { en: `Timeline of global action on ozone and climate`, hi: `ओज़ोन और जलवायु पर वैश्विक कार्रवाई की समयरेखा` },
        svg: `<svg class="dg" viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="14" y1="110" x2="390" y2="110" marker-end="url(#arr)"/>
<circle class="F1" cx="24" cy="110" r="5"/><text class="tb" x="18" y="86">1987</text><text class="ts" x="18" y="72">Montreal</text>
<circle class="F1" cx="70" cy="110" r="5"/><text class="tb" x="64" y="134">1988</text><text class="ts" x="64" y="148">IPCC</text>
<circle class="F1" cx="116" cy="110" r="5"/><text class="tb" x="108" y="86">1992</text><text class="ts" x="108" y="72">UNFCCC Rio</text><line class="ln2" x1="116" y1="90" x2="116" y2="105"/>
<circle class="F1" cx="164" cy="110" r="5"/><text class="tb" x="156" y="134">1997</text><text class="ts" x="156" y="148">Kyoto</text>
<circle class="F1" cx="212" cy="110" r="5"/><text class="tb" x="200" y="86">2005</text><text class="ts" x="200" y="72">Kyoto in force</text><line class="ln2" x1="212" y1="90" x2="212" y2="105"/>
<circle class="F1" cx="256" cy="110" r="5"/><text class="tb" x="246" y="134">2008</text><text class="ts" x="246" y="148">India NAPCC</text>
<circle class="F1" cx="308" cy="110" r="5"/><text class="tb" x="296" y="86">2015</text><text class="ts" x="296" y="72">Paris</text><line class="ln2" x1="308" y1="90" x2="308" y2="105"/>
<circle class="F1" cx="352" cy="110" r="5"/><text class="tb" x="386" y="134" text-anchor="end">2021</text><text class="ts" x="386" y="148" text-anchor="end">COP26: India</text><text class="ts" x="386" y="162" text-anchor="end">net zero 2070</text>
<text class="ts" x="18" y="196">Montreal = ozone (CFCs); the rest = climate</text>
</svg>`,
        caption: {
          en: `Key milestones: Montreal Protocol on ozone-depleting substances (1987), IPCC set up (1988), UNFCCC at Rio (1992), Kyoto Protocol (1997, in force 2005), India’s National Action Plan on Climate Change (2008), Paris Agreement (2015) and COP26 Glasgow where India announced net zero by 2070 (2021).`,
          hi: `मुख्य पड़ाव: ओज़ोन-क्षयकारी पदार्थों पर मॉन्ट्रियल प्रोटोकॉल (1987), IPCC की स्थापना (1988), रियो में UNFCCC (1992), क्योटो प्रोटोकॉल (1997, लागू 2005), भारत की जलवायु परिवर्तन पर राष्ट्रीय कार्य योजना (2008), पेरिस समझौता (2015) और COP26 ग्लासगो जहाँ भारत ने 2070 तक नेट-ज़ीरो की घोषणा की (2021)।`
        }
      }
    ],
    mistakes: [
      { en: `The greenhouse effect itself is natural and necessary; the problem is its enhancement by human emissions.`, hi: `ग्रीनहाउस प्रभाव स्वयं प्राकृतिक और आवश्यक है; समस्या मानवीय उत्सर्जन से इसका संवर्धन है।` },
      { en: `The Montreal Protocol deals with ozone-depleting substances, not with carbon dioxide.`, hi: `मॉन्ट्रियल प्रोटोकॉल ओज़ोन-क्षयकारी पदार्थों से संबंधित है, कार्बन डाइऑक्साइड से नहीं।` },
      { en: `Big volcanic eruptions cool the climate for a short time (sulphate aerosols), rather than warming it.`, hi: `बड़े ज्वालामुखी विस्फोट जलवायु को थोड़े समय के लिए ठंडा करते हैं (सल्फ़ेट एरोसोल), गरम नहीं।` },
      { en: `Obliquity is about 41,000 years and precession about 26,000 years; do not swap them.`, hi: `झुकाव (obliquity) लगभग 41,000 वर्ष और पुरस्सरण लगभग 26,000 वर्ष है; इन्हें आपस में न बदलें।` }
    ],
    check: [
      { q: { en: `Which radiation do greenhouse gases mainly absorb?`, hi: `ग्रीनहाउस गैसें मुख्यतः कौन सा विकिरण अवशोषित करती हैं?` }, a: { en: `Outgoing long-wave (infrared) radiation from the Earth.`, hi: `पृथ्वी से बाहर जाता दीर्घ तरंग (अवरक्त) विकिरण।` } },
      { q: { en: `Name the three Milankovitch cycles with their periods.`, hi: `तीनों मिलांकोविच चक्र उनकी अवधि सहित बताइए।` }, a: { en: `Eccentricity ~100,000 yr; obliquity ~41,000 yr; precession ~26,000 yr.`, hi: `उत्केंद्रता ~1,00,000 वर्ष; झुकाव ~41,000 वर्ष; पुरस्सरण ~26,000 वर्ष।` } },
      { q: { en: `When did the Kyoto Protocol come into force?`, hi: `क्योटो प्रोटोकॉल कब लागू हुआ?` }, a: { en: `2005 (adopted 1997).`, hi: `2005 (स्वीकृत 1997)।` } },
      { q: { en: `What net-zero year did India announce at COP26?`, hi: `भारत ने COP26 में कौन सा नेट-ज़ीरो वर्ष घोषित किया?` }, a: { en: `2070.`, hi: `2070।` } }
    ]
  }
});

Object.assign(window.NETDATA.qlevel, {
  'g2-q1': 1, 'g2-q2': 1, 'g2-q3': 2, 'g2-q4': 1, 'g2-q5': 3,
  'g2-q6': 2, 'g2-q7': 3, 'g2-q8': 1, 'g2-q9': 3, 'g2-q10': 2,
  'g2-q11': 3, 'g2-q12': 2, 'g2-q13': 1, 'g2-q14': 3, 'g2-q15': 3,
  'g2-q16': 2, 'g2-q17': 1, 'g2-q18': 3, 'g2-q19': 2, 'g2-q20': 1,
  'g2-q21': 3, 'g2-q22': 1, 'g2-q23': 1, 'g2-q24': 2, 'g2-q25': 2
});
