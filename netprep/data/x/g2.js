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
