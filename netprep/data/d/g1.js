window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.dmore = window.NETDATA.dmore || {};

// Extra diagrams for Unit I — Geomorphology (g1)

Object.assign(window.NETDATA.dmore, {
  'g1-t1': [
    {
      title: { en: `Pangaea, Laurasia, Gondwanaland and Tethys`, hi: `पैंजिया, लॉरेशिया, गोंडवानालैंड और टेथिस` },
      svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="8" y="34" width="384" height="236" rx="10"/>
<polygon class="f2" points="80,62 300,52 336,84 330,116 270,120 220,126 160,132 100,130 70,100"/>
<polygon class="f3" points="96,142 160,140 220,152 290,172 320,180 300,214 248,244 160,248 100,222 76,180"/>
<polygon class="ln" points="80,62 300,52 336,84 330,116 270,120 220,126 160,132 100,130 70,100"/>
<polygon class="ln" points="96,142 160,140 220,152 290,172 320,180 300,214 248,244 160,248 100,222 76,180"/>
<text class="tt" x="200" y="22" text-anchor="middle">PANGAEA (one super-continent)</text>
<text class="tb" x="200" y="86" text-anchor="middle">Laurasia</text>
<text class="ts" x="200" y="102" text-anchor="middle">N. America, Europe, Asia</text>
<text class="tb" x="196" y="190" text-anchor="middle">Gondwanaland</text>
<text class="ts" x="196" y="206" text-anchor="middle">S. America, Africa, India,</text>
<text class="ts" x="196" y="219" text-anchor="middle">Australia, Antarctica</text>
<text class="tb" x="316" y="150" text-anchor="middle">Tethys Sea</text>
<line class="ln2" x1="290" y1="146" x2="250" y2="138"/>
<text class="tb" x="20" y="54">Panthalassa</text>
<text class="ts" x="20" y="262">(world ocean)</text>
<text class="ts" x="200" y="288" text-anchor="middle">Wegener (1912); break-up began about 200 million years ago</text>
</svg>`,
      caption: {
        en: `Schematic, not a true map. Wegener's Pangaea was surrounded by Panthalassa. It split into Laurasia (north) and Gondwanaland (south) with the Tethys Sea between them; sediments of the Tethys later rose as the Himalaya and Alps.`,
        hi: `यह योजनात्मक (schematic) चित्र है, सही मानचित्र नहीं। Pangaea = वेगनर का एक महा-महाद्वीप, Panthalassa = उसे घेरे विश्व महासागर। यह उत्तर में Laurasia (लॉरेशिया: उत्तरी अमेरिका, यूरोप, एशिया) और दक्षिण में Gondwanaland (गोंडवानालैंड: दक्षिण अमेरिका, अफ्रीका, भारत, ऑस्ट्रेलिया, अंटार्कटिका) में टूटा; बीच में Tethys Sea (टेथिस सागर) था, जिसके अवसाद बाद में हिमालय व आल्प्स बने।`
      }
    },
    {
      title: { en: `Ocean–ocean and continent–continent convergence`, hi: `महासागर–महासागर तथा महाद्वीप–महाद्वीप अभिसरण` },
      svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="110" width="188" height="120"/>
<rect class="f7" x="8" y="84" width="188" height="26"/>
<polygon class="f6" points="8,110 96,110 150,186 136,194 88,128 8,128"/>
<polygon class="f6" points="104,110 196,110 196,130 118,130"/>
<polygon class="f8" points="138,110 156,66 174,110"/>
<line class="hot" x1="155" y1="170" x2="156" y2="72"/>
<line class="ln" x1="30" y1="98" x2="70" y2="98" marker-end="url(#arr)"/>
<line class="ln2" x1="74" y1="74" x2="99" y2="106"/>
<text class="ts" x="66" y="70" text-anchor="middle">Trench</text>
<text class="ts" x="156" y="58" text-anchor="middle">Island arc</text>
<text class="ts" x="16" y="124">Oceanic plate</text>
<text class="ts" x="40" y="214">Slab melts at depth</text>
<text class="tb" x="102" y="20" text-anchor="middle">Ocean–ocean</text>
<text class="ts" x="102" y="34" text-anchor="middle">island arc + deep trench</text>
<text class="ts" x="102" y="248" text-anchor="middle">Japan, Mariana Islands</text>
<line class="dash" x1="200" y1="44" x2="200" y2="250"/>
<rect class="f4" x="204" y="140" width="188" height="90"/>
<polygon class="f6" points="292,170 304,170 330,224 318,228"/>
<polygon class="f8" points="204,110 284,110 296,74 304,66 312,78 320,70 326,110 392,110 392,140 318,140 304,178 290,140 204,140"/>
<line class="hot" x1="222" y1="126" x2="262" y2="126" marker-end="url(#arr)"/>
<line class="hot" x1="380" y1="126" x2="342" y2="126" marker-end="url(#arr)"/>
<text class="ts" x="304" y="58" text-anchor="middle">Fold mountains</text>
<text class="ts" x="240" y="156" text-anchor="middle">Indian plate</text>
<text class="ts" x="360" y="156" text-anchor="middle">Eurasian</text>
<text class="ts" x="350" y="208" text-anchor="middle">old ocean slab</text>
<text class="ts" x="262" y="196" text-anchor="middle">thick root,</text>
<text class="ts" x="262" y="208" text-anchor="middle">suture zone</text>
<text class="tb" x="298" y="20" text-anchor="middle">Continent–continent</text>
<text class="ts" x="298" y="34" text-anchor="middle">no deep subduction (too light)</text>
<text class="ts" x="298" y="248" text-anchor="middle">Himalaya, Alps</text>
</svg>`,
      caption: {
        en: `Left: where two oceanic plates meet, the older, denser one sinks; a trench forms and melting builds a curved chain of volcanic islands (island arc). Right: when two continents collide, neither sinks far because continental crust is light; the crust crumples and thickens into high fold mountains joined along a suture zone.`,
        hi: `बाएँ: दो महासागरीय प्लेटें मिलने पर पुरानी, घनी प्लेट नीचे धँसती है; Trench = गहरी खाई बनती है और पिघलन से ज्वालामुखी द्वीपों की चापाकार श्रृंखला = Island arc (द्वीप चाप) बनती है (जापान, मारियाना)। दाएँ: दो महाद्वीप टकराने पर हल्की महाद्वीपीय पर्पटी गहराई तक नहीं धँसती; वह सिकुड़कर मोटी होती है और Fold mountains (वलित पर्वत) बनते हैं। Suture zone = वह जोड़-क्षेत्र जहाँ दोनों प्लेटें जुड़ीं; old ocean slab = पुरानी समुद्री प्लेट का धँसा भाग।`
      }
    },
    {
      title: { en: `Mantle convection and plate-driving forces`, hi: `मैंटल संवहन तथा प्लेटों को चलाने वाले बल` },
      svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="78" width="384" height="150"/>
<polygon class="f6" points="40,58 190,58 200,48 210,58 360,58 360,78 40,78"/>
<polygon class="f6" points="40,58 40,78 32,132 20,128"/>
<polygon class="f6" points="360,58 360,78 368,132 380,128"/>
<line class="ln" x1="180" y1="50" x2="120" y2="50" marker-end="url(#arr)"/>
<line class="ln" x1="220" y1="50" x2="280" y2="50" marker-end="url(#arr)"/>
<line class="hot" x1="194" y1="200" x2="194" y2="100" marker-end="url(#arr)"/>
<line class="hot" x1="184" y1="92" x2="70" y2="92" marker-end="url(#arr)"/>
<line class="cool" x1="60" y1="102" x2="60" y2="192" marker-end="url(#arr)"/>
<line class="cool" x1="70" y1="204" x2="180" y2="204" marker-end="url(#arr)"/>
<line class="hot" x1="206" y1="200" x2="206" y2="100" marker-end="url(#arr)"/>
<line class="hot" x1="216" y1="92" x2="330" y2="92" marker-end="url(#arr)"/>
<line class="cool" x1="340" y1="102" x2="340" y2="192" marker-end="url(#arr)"/>
<line class="cool" x1="330" y1="204" x2="220" y2="204" marker-end="url(#arr)"/>
<text class="tb" x="200" y="22" text-anchor="middle">Convection cells under the plates</text>
<text class="ts" x="200" y="40" text-anchor="middle">Ridge</text>
<text class="ts" x="150" y="44" text-anchor="middle">ridge push</text>
<text class="ts" x="250" y="44" text-anchor="middle">ridge push</text>
<text class="ts" x="40" y="44" text-anchor="middle">Trench</text>
<text class="ts" x="360" y="44" text-anchor="middle">Trench</text>
<text class="ts" x="14" y="148">slab pull</text>
<text class="ts" x="386" y="148" text-anchor="end">slab pull</text>
<text class="t" x="128" y="146" text-anchor="middle">Convection</text>
<text class="t" x="128" y="160" text-anchor="middle">cell</text>
<text class="t" x="272" y="146" text-anchor="middle">Convection</text>
<text class="t" x="272" y="160" text-anchor="middle">cell</text>
<text class="ts" x="200" y="222" text-anchor="middle">hot mantle rises below ridge</text>
<text class="ts" x="200" y="242" text-anchor="middle">Lithosphere (grey) rides on the hot, soft asthenosphere</text>
</svg>`,
      caption: {
        en: `Arthur Holmes suggested that slow convection currents in the mantle move the plates: hot material rises under ridges and cooler material sinks at trenches. Today slab pull (the weight of the sinking plate) and ridge push are thought to be the main driving forces.`,
        hi: `आर्थर होम्स ने बताया कि मैंटल की धीमी संवहन धाराएँ (Convection cell) प्लेटों को खिसकाती हैं: गर्म पदार्थ कटक (Ridge) के नीचे ऊपर उठता है और ठंडा पदार्थ खाई (Trench) पर नीचे जाता है। आज माना जाता है कि slab pull (धँसती प्लेट का खिंचाव) और ridge push (कटक से धक्का) मुख्य चालक बल हैं। Lithosphere = स्थलमंडल, asthenosphere = दुर्बलतामंडल।`
      }
    }
  ],

  'g1-t2': [
    {
      title: { en: `Heiskanen's model: both thickness and density vary`, hi: `हेस्कानेन का मॉडल: मोटाई और घनत्व दोनों बदलते हैं` },
      svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="110" width="330" height="116"/>
<rect class="f3" x="60" y="60" width="80" height="60"/><rect class="f8" x="60" y="120" width="80" height="50"/><rect class="f6" x="60" y="170" width="80" height="40"/>
<rect class="f3" x="160" y="88" width="80" height="32"/><rect class="f8" x="160" y="120" width="80" height="50"/><rect class="f6" x="160" y="170" width="80" height="12"/>
<rect class="f3" x="260" y="112" width="70" height="8"/><rect class="f8" x="260" y="120" width="70" height="42"/>
<rect class="ln" x="60" y="60" width="80" height="150"/>
<rect class="ln" x="160" y="88" width="80" height="94"/>
<rect class="ln" x="260" y="112" width="70" height="50"/>
<line class="dash" x1="8" y1="120" x2="338" y2="120"/><line class="dash" x1="8" y1="170" x2="338" y2="170"/>
<text class="tt" x="200" y="22" text-anchor="middle">Heiskanen (1931–38)</text>
<text class="ts" x="200" y="38" text-anchor="middle">density rises with depth inside every column</text>
<text class="ts" x="100" y="94" text-anchor="middle">Mountain</text>
<text class="ts" x="200" y="108" text-anchor="middle">Plateau</text>
<text class="ts" x="295" y="106" text-anchor="middle">Plain</text>
<text class="ts" x="100" y="148" text-anchor="middle">deep root</text>
<text class="ts" x="295" y="200" text-anchor="middle">Substratum</text>
<line class="ln" x1="364" y1="70" x2="364" y2="200" marker-end="url(#arr)"/>
<text class="ts" x="364" y="62" text-anchor="middle">lighter</text>
<text class="ts" x="364" y="216" text-anchor="middle">denser</text>
<text class="ts" x="200" y="242" text-anchor="middle">A compromise between Airy (thickness) and Pratt (density)</text>
</svg>`,
      caption: {
        en: `Heiskanen combined the two older ideas: higher columns have deeper roots (as in Airy), and density also increases with depth (as in Pratt). Bands of colour show lighter rock above and denser rock below.`,
        hi: `हेस्कानेन ने दोनों पुराने विचार मिलाए: ऊँचे स्तंभों की जड़ें गहरी होती हैं (एयरी की तरह) और गहराई के साथ घनत्व भी बढ़ता है (प्रैट की तरह)। रंगों की पट्टियाँ ऊपर हल्की (lighter) और नीचे घनी (denser) चट्टान दिखाती हैं। Mountain = पर्वत, Plateau = पठार, Plain = मैदान, deep root = गहरी जड़, Substratum = नीचे का अधःस्तर।`
      }
    },
    {
      title: { en: `The Himalayan plumb-line puzzle`, hi: `हिमालय का साहुल-रेखा (plumb-line) रहस्य` },
      svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<rect class="f8" x="8" y="170" width="384" height="26"/>
<polygon class="f6" points="236,170 292,80 316,108 350,62 392,120 392,170"/>
<polygon class="ln" points="236,170 292,80 316,108 350,62 392,120 392,170"/>
<line class="dash" x1="200" y1="70" x2="200" y2="166"/>
<line class="ln2" x1="200" y1="70" x2="232" y2="156"/>
<circle class="f6" cx="233" cy="160" r="5"/>
<line class="ln" x1="200" y1="70" x2="210" y2="158"/>
<circle class="F4" cx="211" cy="162" r="5"/>
<circle class="ln" cx="200" cy="70" r="3"/>
<text class="tt" x="200" y="24" text-anchor="middle">Plumb-line near the Himalaya (1850s)</text>
<text class="tb" x="16" y="70">Kaliana (near hills)</text>
<text class="ts" x="16" y="90">dashed: true vertical</text>
<text class="ts" x="16" y="104">grey: pull expected ≈ 15.9″</text>
<text class="ts" x="16" y="118">red: pull observed ≈ 5.2″</text>
<text class="ts" x="16" y="140">vs. Kalianpur (plains)</text>
<text class="t" x="330" y="150" text-anchor="middle">Himalaya</text>
<text class="t" x="200" y="216" text-anchor="middle">The mountain pulls less than its visible mass,</text>
<text class="ts" x="200" y="234" text-anchor="middle">so light rock below must compensate it (isostasy)</text>
</svg>`,
      caption: {
        en: `During the Great Trigonometrical Survey the Himalaya deflected the plumb-bob only about one-third as much as Pratt calculated from the visible mass (about 5.2″ instead of 15.9″ between Kaliana and Kalianpur). Pratt and Airy explained this “missing mass” in two ways, giving rise to isostasy.`,
        hi: `ग्रेट ट्रिग्नोमेट्रिकल सर्वे में हिमालय ने साहुल (plumb-bob) को उसके दिखाई देने वाले द्रव्यमान से गणना (प्रैट) की तुलना में लगभग एक-तिहाई ही खींचा (कलियाना–कलियानपुर के बीच लगभग 15.9″ की जगह 5.2″)। dashed = वास्तविक ऊर्ध्वाधर, grey = अपेक्षित खिंचाव, red = देखा गया खिंचाव। इस "कम द्रव्यमान" को प्रैट और एयरी ने अलग-अलग ढंग से समझाया — यहीं से समस्थिति (isostasy) का विचार आया।`
      }
    },
    {
      title: { en: `Isostatic adjustment by erosion and deposition`, hi: `अपरदन और निक्षेपण से समस्थितिक समायोजन` },
      svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="120" width="384" height="110"/>
<polygon class="f8" points="8,110 40,110 80,50 120,42 160,70 200,110 392,110 392,140 200,140 172,196 66,196 34,140 8,140"/>
<polygon class="f3" points="250,110 370,110 358,128 262,128"/>
<polygon class="ln" points="8,110 40,110 80,50 120,42 160,70 200,110 392,110 392,140 200,140 172,196 66,196 34,140 8,140"/>
<path class="ln" d="M140,56 Q230,30 300,104" marker-end="url(#arr)"/>
<line class="hot" x1="118" y1="228" x2="118" y2="204" marker-end="url(#arr)"/>
<line class="cool" x1="310" y1="146" x2="310" y2="174" marker-end="url(#arr)"/>
<path class="cool" d="M300,200 Q250,224 186,206" marker-end="url(#arr)"/>
<text class="tt" x="200" y="22" text-anchor="middle">Isostatic adjustment</text>
<text class="ts" x="232" y="50">eroded material</text>
<text class="ts" x="310" y="137" text-anchor="middle">sediments deposited</text>
<text class="ts" x="128" y="222">mountain rises</text>
<text class="ts" x="318" y="166">basin sinks</text>
<text class="ts" x="250" y="232" text-anchor="middle">mantle flows in</text>
<text class="t" x="118" y="160" text-anchor="middle">Root</text>
<text class="ts" x="20" y="214">Mantle</text>
</svg>`,
      caption: {
        en: `Erosion removes load from a mountain and dumps it in a basin. To keep balance, the mountain block slowly rises while the loaded basin sinks, and the mantle flows sideways at depth. So isostasy is a continuous adjustment, not a one-time state.`,
        hi: `अपरदन पर्वत से भार हटाकर उसे बेसिन में जमा करता है (Sediments = अवसाद)। संतुलन बनाए रखने के लिए पर्वत खंड धीरे-धीरे ऊपर उठता है (mountain rises) और भारी हुआ बेसिन नीचे धँसता है (basin sinks), जबकि गहराई में मैंटल बगल की ओर बहता है (mantle flows in)। अतः समस्थिति एक लगातार चलने वाला समायोजन है। Root = पर्वत की जड़।`
      }
    }
  ],

  'g1-t3': [
    {
      title: { en: `Sources of knowledge about the interior`, hi: `पृथ्वी के आंतरिक भाग के ज्ञान के स्रोत` },
      svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<rect class="f5" x="120" y="14" width="160" height="30" rx="8"/>
<text class="tb" x="200" y="34" text-anchor="middle">Earth's interior</text>
<line class="ln" x1="200" y1="44" x2="200" y2="58"/><line class="ln" x1="100" y1="58" x2="300" y2="58"/>
<line class="ln" x1="100" y1="58" x2="100" y2="70" marker-end="url(#arr)"/><line class="ln" x1="300" y1="58" x2="300" y2="70" marker-end="url(#arr)"/>
<rect class="f3" x="20" y="72" width="160" height="28" rx="6"/>
<rect class="f1" x="220" y="72" width="160" height="28" rx="6"/>
<text class="tb" x="100" y="91" text-anchor="middle">Direct sources</text>
<text class="tb" x="300" y="91" text-anchor="middle">Indirect sources</text>
<text class="t" x="28" y="124">• Mines (a few km deep)</text>
<text class="t" x="28" y="144">• Deep drilling</text>
<text class="ts" x="40" y="158">Kola borehole ≈ 12 km</text>
<text class="t" x="28" y="178">• Volcanic lava and</text>
<text class="t" x="40" y="192">xenoliths</text>
<text class="t" x="228" y="124">• Seismic waves (best)</text>
<text class="t" x="228" y="144">• Meteorites</text>
<text class="t" x="228" y="164">• Gravity anomalies</text>
<text class="t" x="228" y="184">• Magnetic field</text>
<text class="t" x="228" y="204">• Temperature, pressure,</text>
<text class="t" x="240" y="218">density with depth</text>
<text class="ts" x="200" y="242" text-anchor="middle">Direct sources reach only the outer skin of the crust</text>
</svg>`,
      caption: {
        en: `Direct evidence (mines, boreholes, lava) covers only the top few kilometres; the deepest hole, the Kola borehole in Russia, is about 12 km. Almost everything we know about deeper layers comes from indirect evidence, above all from seismic waves.`,
        hi: `प्रत्यक्ष स्रोत (Direct sources: खदानें, गहरी ड्रिलिंग, ज्वालामुखी लावा व उसमें आए चट्टान-टुकड़े xenoliths) केवल ऊपरी कुछ किलोमीटर बताते हैं; सबसे गहरा छेद, रूस का कोला बोरहोल, लगभग 12 किमी है। गहरी परतों का लगभग सारा ज्ञान अप्रत्यक्ष स्रोतों (Indirect sources) से आता है — सबसे अधिक भूकंपीय तरंगों (Seismic waves) से; साथ ही उल्कापिंड (Meteorites), गुरुत्व विसंगतियाँ, चुंबकीय क्षेत्र, और गहराई के साथ ताप, दाब व घनत्व।`
      }
    },
    {
      title: { en: `How each seismic wave moves the ground`, hi: `हर भूकंपीय तरंग भूमि को कैसे हिलाती है` },
      svg: `<svg class="dg" viewBox="0 0 400 310" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="200" y="20" text-anchor="middle">Speed: P &gt; S &gt; surface waves (L)</text>
<text class="tb" x="14" y="60">P-wave</text><text class="ts" x="14" y="74">push–pull</text><text class="ts" x="14" y="87">(longitudinal)</text>
<g class="ln2"><line x1="110" y1="44" x2="110" y2="80"/><line x1="114" y1="44" x2="114" y2="80"/><line x1="118" y1="44" x2="118" y2="80"/><line x1="122" y1="44" x2="122" y2="80"/><line x1="136" y1="44" x2="136" y2="80"/><line x1="150" y1="44" x2="150" y2="80"/><line x1="164" y1="44" x2="164" y2="80"/><line x1="174" y1="44" x2="174" y2="80"/><line x1="178" y1="44" x2="178" y2="80"/><line x1="182" y1="44" x2="182" y2="80"/><line x1="186" y1="44" x2="186" y2="80"/><line x1="200" y1="44" x2="200" y2="80"/><line x1="214" y1="44" x2="214" y2="80"/><line x1="228" y1="44" x2="228" y2="80"/><line x1="238" y1="44" x2="238" y2="80"/><line x1="242" y1="44" x2="242" y2="80"/><line x1="246" y1="44" x2="246" y2="80"/><line x1="250" y1="44" x2="250" y2="80"/><line x1="264" y1="44" x2="264" y2="80"/><line x1="278" y1="44" x2="278" y2="80"/><line x1="292" y1="44" x2="292" y2="80"/><line x1="302" y1="44" x2="302" y2="80"/><line x1="306" y1="44" x2="306" y2="80"/><line x1="310" y1="44" x2="310" y2="80"/><line x1="314" y1="44" x2="314" y2="80"/><line x1="328" y1="44" x2="328" y2="80"/><line x1="342" y1="44" x2="342" y2="80"/><line x1="356" y1="44" x2="356" y2="80"/><line x1="366" y1="44" x2="366" y2="80"/><line x1="370" y1="44" x2="370" y2="80"/><line x1="374" y1="44" x2="374" y2="80"/><line x1="378" y1="44" x2="378" y2="80"/></g>
<line class="ln" x1="110" y1="92" x2="380" y2="92" marker-end="url(#arr)"/>
<text class="ts" x="245" y="104" text-anchor="middle">travel direction (squeeze and stretch)</text>
<text class="tb" x="14" y="134">S-wave</text><text class="ts" x="14" y="148">side-to-side</text><text class="ts" x="14" y="161">(transverse)</text>
<path class="ln" d="M110,140 Q127,116 144,140 T178,140 T212,140 T246,140 T280,140 T314,140 T348,140 T382,140"/>
<text class="ts" x="245" y="176" text-anchor="middle">solids only; stopped by liquid outer core</text>
<text class="tb" x="14" y="206">Love (L)</text><text class="ts" x="14" y="220">sideways shake</text><text class="ts" x="14" y="233">(plan view)</text>
<path class="ln" d="M110,206 Q127,194 144,206 T178,206 T212,206 T246,206 T280,206 T314,206 T348,206 T382,206"/>
<path class="ln2" d="M110,222 Q127,210 144,222 T178,222 T212,222 T246,222 T280,222 T314,222 T348,222 T382,222"/>
<text class="tb" x="14" y="268">Rayleigh (R)</text><text class="ts" x="14" y="282">rolling, like</text><text class="ts" x="14" y="295">sea waves</text>
<rect class="f8" x="110" y="270" width="272" height="26"/>
<path class="ln" d="M110,270 Q127,252 144,270 T178,270 T212,270 T246,270 T280,270 T314,270 T348,270 T382,270"/>
<ellipse class="ln2" cx="161" cy="280" rx="7" ry="10"/><ellipse class="ln2" cx="229" cy="280" rx="7" ry="10"/><ellipse class="ln2" cx="297" cy="280" rx="7" ry="10"/><ellipse class="ln2" cx="365" cy="280" rx="7" ry="10"/>
</svg>`,
      caption: {
        en: `P-waves compress and stretch rock along their path and pass through solids, liquids and gases. S-waves shake rock at right angles to their path and cannot cross liquids. Surface waves travel along the ground and do most damage: Love waves shake it sideways, Rayleigh waves roll it in ellipses.`,
        hi: `P-तरंगें (push–pull, अनुदैर्ध्य) अपने मार्ग की दिशा में चट्टान को दबाती-खींचती हैं और ठोस, द्रव, गैस सबसे गुजरती हैं। S-तरंगें (side-to-side, अनुप्रस्थ) मार्ग के लंबवत हिलाती हैं और द्रव (बाह्य क्रोड) पार नहीं कर पातीं। सतही तरंगें (L) धरातल पर चलती हैं और सर्वाधिक विनाश करती हैं: Love तरंगें भूमि को अगल-बगल हिलाती हैं (ऊपर से दृश्य = plan view), Rayleigh तरंगें समुद्री लहर की तरह दीर्घवृत्ताकार लुढ़कन देती हैं। गति: P > S > L।`
      }
    },
    {
      title: { en: `Reading a seismogram`, hi: `भूकंपलेख (seismogram) पढ़ना` },
      svg: `<svg class="dg" viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
<line class="ln2" x1="20" y1="120" x2="388" y2="120"/>
<path class="ln" d="M20,120 L80,120 L82,113 L86,126 L90,116 L94,126 L98,113 L102,126 L106,115 L110,127 L114,113 L118,125 L122,114 L126,127 L130,114 L134,124 L138,114 L142,127 L146,114 L150,125 L152,104 L157,137 L162,108 L167,138 L172,107 L177,137 L182,103 L187,133 L192,102 L197,132 L202,103 L207,136 L212,106 L217,138 L222,109 L227,137 L233,86 L240,160 L247,82 L254,149 L261,90 L268,158 L275,80 L282,153 L289,94 L296,156 L303,98 L310,140 L317,105 L324,138 L331,98 L338,141 L345,103 L352,136 L353,112 L359,127 L365,113 L371,126 L377,115 L388,120"/>
<line class="dash" x1="80" y1="56" x2="80" y2="150"/><line class="dash" x1="150" y1="56" x2="150" y2="150"/><line class="dash" x1="230" y1="70" x2="230" y2="170"/>
<text class="tt" x="200" y="22" text-anchor="middle">Reading a seismogram</text>
<text class="ts" x="80" y="50" text-anchor="middle">P arrives</text>
<text class="ts" x="150" y="50" text-anchor="middle">S arrives</text>
<text class="ts" x="230" y="50" text-anchor="middle">Surface (L) waves</text>
<text class="ts" x="230" y="64" text-anchor="middle">largest swings</text>
<line class="ln" x1="84" y1="164" x2="146" y2="164" marker-start="url(#arrs)" marker-end="url(#arr)"/>
<text class="tb" x="115" y="182" text-anchor="middle">S–P interval</text>
<text class="ts" x="115" y="196" text-anchor="middle">longer gap = farther away</text>
<text class="ts" x="384" y="160" text-anchor="end">time →</text>
<text class="ts" x="300" y="190" text-anchor="middle">3 stations' distances fix</text>
<text class="ts" x="300" y="204" text-anchor="middle">the epicentre (triangulation)</text>
</svg>`,
      caption: {
        en: `A seismograph records the fast P-waves first, then the S-waves, and finally the large surface waves. The time gap between P and S grows with distance, so each station knows how far away the quake was; circles from three stations meet at the epicentre.`,
        hi: `भूकंपमापी (seismograph) पहले तेज़ P-तरंगें (P arrives), फिर S-तरंगें (S arrives) और अंत में बड़ी सतही तरंगें (Surface L waves) दर्ज करता है। P और S के बीच का अंतर (S–P interval) दूरी के साथ बढ़ता है, इसलिए हर केंद्र भूकंप की दूरी जान लेता है; तीन केंद्रों के दूरी-वृत्त जहाँ मिलते हैं वही अधिकेंद्र (epicentre) है — इसे त्रिकोणन (triangulation) कहते हैं।`
      }
    },
    {
      title: { en: `Density with depth (approximate)`, hi: `गहराई के साथ घनत्व (लगभग)` },
      svg: `<svg class="dg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="50" y1="220" x2="380" y2="220" marker-end="url(#arr)"/>
<line class="ln" x1="50" y1="220" x2="50" y2="40" marker-end="url(#arr)"/>
<rect class="f3" x="50" y="40" width="10" height="180"/>
<rect class="f4" x="60" y="40" width="139" height="180"/>
<rect class="f6" x="199" y="40" width="110" height="180"/>
<rect class="f5" x="309" y="40" width="62" height="180"/>
<path class="hot" d="M50,190 L60,180 L60,173 L199,138 L199,96 L309,72 L309,64 L371,58"/>
<line class="dash" x1="50" y1="138" x2="199" y2="138"/>
<line class="dash" x1="50" y1="96" x2="199" y2="96"/>
<text class="ts" x="46" y="193" text-anchor="end">2.7</text>
<text class="ts" x="46" y="141" text-anchor="end">5.6</text>
<text class="ts" x="46" y="99" text-anchor="end">9.9</text>
<text class="ts" x="46" y="61" text-anchor="end">13</text>
<text class="ts" x="54" y="34">Density (g/cm³)</text>
<text class="ts" x="50" y="234" text-anchor="middle">0</text>
<text class="ts" x="199" y="234" text-anchor="middle">2900</text>
<text class="ts" x="309" y="234" text-anchor="middle">5150</text>
<text class="ts" x="371" y="234" text-anchor="middle">6371</text>
<text class="ts" x="215" y="250" text-anchor="middle">Depth (km) →</text>
<text class="t" x="130" y="208" text-anchor="middle">Mantle</text>
<text class="t" x="254" y="208" text-anchor="middle">Outer core</text>
<text class="ts" x="340" y="200" text-anchor="middle">Inner</text>
<text class="ts" x="340" y="212" text-anchor="middle">core</text>
<text class="ts" x="66" y="168">crust</text>
<text class="ts" x="204" y="118">big jump at</text>
<text class="ts" x="204" y="130">Gutenberg</text>
<text class="ts" x="254" y="160" text-anchor="middle">average Earth ≈ 5.5</text>
</svg>`,
      caption: {
        en: `Approximate values. Crustal rocks are about 2.7–3.0 g/cm³ but the whole Earth averages about 5.5, so the deep interior must be much denser. Density rises slowly through the mantle (about 3.3 to 5.6) and jumps to about 10 at the core boundary, reaching about 13 at the centre.`,
        hi: `मान लगभग हैं। पर्पटी की चट्टानें लगभग 2.7–3.0 ग्राम/सेमी³ हैं, जबकि पूरी पृथ्वी का औसत घनत्व लगभग 5.5 है — अतः भीतर का भाग बहुत घना होना चाहिए। मैंटल (Mantle) में घनत्व धीरे बढ़ता है (लगभग 3.3 से 5.6), गुटेनबर्ग असंबद्धता पर क्रोड (Outer core = बाह्य क्रोड) में अचानक लगभग 10 हो जाता है और केंद्र (Inner core = आंतरिक क्रोड) पर लगभग 13 पहुँचता है। Depth = गहराई, Density = घनत्व।`
      }
    }
  ],

  'g1-t4': [
    {
      title: { en: `Types of volcanoes by shape`, hi: `आकार के अनुसार ज्वालामुखी के प्रकार` },
      svg: `<svg class="dg" viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="12" x2="200" y2="270"/><line class="dash" x1="12" y1="142" x2="388" y2="142"/>
<polygon class="f6" points="18,116 70,96 96,90 104,90 130,96 182,116"/>
<polygon class="ln" points="18,116 70,96 96,90 104,90 130,96 182,116"/>
<line class="hot" x1="100" y1="91" x2="100" y2="120"/><ellipse class="F4" cx="100" cy="122" rx="18" ry="4"/>
<text class="tb" x="100" y="30" text-anchor="middle">Shield</text>
<text class="ts" x="100" y="44" text-anchor="middle">gentle slopes, runny basalt</text>
<text class="ts" x="100" y="138" text-anchor="middle">Mauna Loa (Hawaii)</text>
<polygon class="f6" points="232,116 294,62 302,62 364,116"/>
<polyline class="ln2" points="252,116 296,76 340,116"/><polyline class="ln2" points="272,116 298,92 322,116"/>
<polygon class="ln" points="232,116 294,62 302,62 364,116"/>
<line class="hot" x1="298" y1="63" x2="298" y2="120"/><ellipse class="F4" cx="298" cy="122" rx="14" ry="4"/>
<text class="tb" x="298" y="30" text-anchor="middle">Composite (strato)</text>
<text class="ts" x="298" y="44" text-anchor="middle">steep; ash + lava layers</text>
<text class="ts" x="298" y="138" text-anchor="middle">Fuji, Vesuvius</text>
<polygon class="f8" points="60,246 92,202 100,210 108,202 140,246"/>
<polygon class="ln" points="60,246 92,202 100,210 108,202 140,246"/>
<text class="tb" x="100" y="166" text-anchor="middle">Cinder cone</text>
<text class="ts" x="100" y="180" text-anchor="middle">small, steep, loose cinders</text>
<text class="ts" x="100" y="264" text-anchor="middle">Parícutin (Mexico)</text>
<polygon class="f6" points="220,246 262,204 276,222 324,222 338,204 380,246"/>
<polygon class="f7" points="272,217 328,217 324,222 276,222"/>
<polygon class="ln" points="220,246 262,204 276,222 324,222 338,204 380,246"/>
<text class="tb" x="300" y="166" text-anchor="middle">Caldera</text>
<text class="ts" x="300" y="180" text-anchor="middle">top collapses after eruption</text>
<text class="ts" x="300" y="200" text-anchor="middle">lake</text>
<text class="ts" x="300" y="264" text-anchor="middle">Crater Lake (USA), Toba</text>
</svg>`,
      caption: {
        en: `Runny basaltic lava spreads far and builds broad shield volcanoes. Alternating explosive ash and lava build steep composite cones. Cinder cones are small heaps of loose fragments. A caldera is a large basin formed when the summit collapses into an emptied magma chamber, often holding a lake.`,
        hi: `पतला बेसाल्टी लावा दूर तक फैलकर चौड़ा Shield (ढाल) ज्वालामुखी बनाता है (मौना लोआ)। विस्फोटक राख और लावा की बारी-बारी परतें खड़ी ढाल वाला Composite/strato (मिश्रित) शंकु बनाती हैं (फ़ूजी, विसुवियस)। Cinder cone (सिंडर शंकु) ढीले टुकड़ों का छोटा ढेर है। Caldera (काल्डेरा) बड़ा गर्त है जो खाली मैग्मा कक्ष में शिखर धँसने से बनता है, अक्सर उसमें झील (lake) होती है।`
      }
    },
    {
      title: { en: `Focus, epicentre and isoseismal lines`, hi: `उद्गम केंद्र (फोकस), अधिकेंद्र और समभूकंप रेखाएँ` },
      svg: `<svg class="dg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
<rect class="f8" x="8" y="80" width="244" height="170"/>
<circle class="dash" cx="130" cy="170" r="25"/><circle class="dash" cx="130" cy="170" r="50"/><circle class="dash" cx="130" cy="170" r="75"/>
<line class="ln" x1="130" y1="80" x2="130" y2="166"/>
<polygon class="F4" points="122,80 138,80 130,70"/>
<circle class="F4" cx="130" cy="170" r="6"/>
<text class="tb" x="130" y="62" text-anchor="middle">Epicentre</text>
<text class="ts" x="136" y="120">focal depth</text>
<text class="ts" x="16" y="244">Focus (hypocentre)</text>
<line class="ln2" x1="70" y1="234" x2="125" y2="175"/>
<text class="ts" x="214" y="100" text-anchor="middle">waves spread</text>
<text class="tt" x="130" y="24" text-anchor="middle">Section</text>
<rect class="f3" x="262" y="110" width="130" height="104"/>
<ellipse class="ln" cx="326" cy="162" rx="60" ry="45"/>
<ellipse class="ln" cx="326" cy="162" rx="40" ry="30"/>
<ellipse class="ln" cx="326" cy="162" rx="20" ry="15"/>
<circle class="F4" cx="326" cy="162" r="4"/>
<text class="tt" x="326" y="24" text-anchor="middle">Plan</text>
<text class="tb" x="326" y="80" text-anchor="middle">Isoseismals</text>
<text class="ts" x="326" y="96" text-anchor="middle">(lines of equal intensity)</text>
<text class="ts" x="326" y="232" text-anchor="middle">intensity falls outward</text>
</svg>`,
      caption: {
        en: `The focus (hypocentre) is the point inside the Earth where rock first breaks; the epicentre is the point on the surface directly above it, where shaking is usually strongest. Lines joining places of equal shaking intensity are isoseismals; they form rings around the epicentre.`,
        hi: `Focus/hypocentre (उद्गम केंद्र) पृथ्वी के भीतर वह बिंदु है जहाँ चट्टान पहले टूटती है; Epicentre (अधिकेंद्र) उसके ठीक ऊपर धरातल पर बिंदु है जहाँ प्रायः सबसे तेज़ झटके लगते हैं। focal depth = उद्गम की गहराई। समान तीव्रता वाले स्थानों को मिलाने वाली रेखाएँ Isoseismals (समभूकंप रेखाएँ) हैं, जो अधिकेंद्र के चारों ओर वलय बनाती हैं; बाहर की ओर तीव्रता घटती है। Section = अनुप्रस्थ काट, Plan = ऊपर से दृश्य।`
      }
    },
    {
      title: { en: `Parts of a fault (normal fault)`, hi: `भ्रंश के भाग (सामान्य भ्रंश)` },
      svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<polygon class="f8" points="40,60 190,60 250,200 40,200"/>
<polygon class="f8" points="207,100 360,100 360,200 250,200"/>
<polygon class="F3" points="40,110 211,110 218,125 40,125"/>
<polygon class="F3" points="229,150 360,150 360,165 235,165"/>
<polygon class="ln" points="40,60 190,60 250,200 40,200"/>
<polygon class="ln" points="207,100 360,100 360,200 250,200"/>
<line class="hot" x1="190" y1="60" x2="250" y2="200"/>
<line class="dash" x1="211" y1="110" x2="340" y2="110"/>
<line class="ln" x1="308" y1="113" x2="308" y2="147" marker-start="url(#arrs)" marker-end="url(#arr)"/>
<text class="ts" x="314" y="134">Throw</text>
<line class="dash" x1="190" y1="60" x2="240" y2="60"/>
<path class="ln2" d="M215,60 A25,25 0 0 1 200,83"/>
<text class="ts" x="218" y="78">Dip</text>
<text class="ts" x="252" y="50">Fault plane</text>
<line class="ln2" x1="258" y1="54" x2="222" y2="128"/>
<text class="tb" x="110" y="90" text-anchor="middle">Footwall</text>
<text class="tb" x="304" y="188" text-anchor="middle">Hanging wall</text>
<text class="ts" x="110" y="150" text-anchor="middle">same rock bed</text>
<line class="hot" x1="250" y1="116" x2="259" y2="138" marker-end="url(#arr)"/>
<text class="tt" x="200" y="24" text-anchor="middle">Parts of a fault</text>
<text class="ts" x="200" y="222" text-anchor="middle">Normal fault: hanging wall moves down (tension)</text>
<text class="ts" x="200" y="236" text-anchor="middle">Reverse fault: hanging wall moves up (compression)</text>
</svg>`,
      caption: {
        en: `The block above an inclined fault plane is the hanging wall; the block below is the footwall. Dip is the angle of the fault plane from the horizontal, and throw is the vertical displacement of the same rock bed. In a normal fault the hanging wall slides down; in a reverse fault it is pushed up.`,
        hi: `झुके हुए Fault plane (भ्रंश तल) के ऊपर वाला खंड Hanging wall (शीर्ष भित्ति) और नीचे वाला Footwall (पाद भित्ति) है। Dip (नति) भ्रंश तल का क्षैतिज से कोण है, और Throw (क्षेप) उसी चट्टान परत (same rock bed) का ऊर्ध्वाधर विस्थापन है। सामान्य भ्रंश (तनाव) में शीर्ष भित्ति नीचे खिसकती है; उत्क्रम भ्रंश (संपीडन) में ऊपर धकेली जाती है।`
      }
    },
    {
      title: { en: `More fold forms`, hi: `वलन के और रूप` },
      svg: `<svg class="dg" viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
<text class="tt" x="200" y="24" text-anchor="middle">More fold forms</text>
<path class="ln" d="M14,130 L40,130 C60,130 66,80 86,80 L100,80"/>
<path class="ln2" d="M14,144 L44,144 C64,144 70,94 90,94 L100,94"/>
<path class="ln" d="M102,140 L150,72 Q160,60 168,72 L178,140"/>
<path class="ln2" d="M120,140 L152,90 Q160,80 165,90 L170,140"/>
<path class="ln" d="M206,140 L206,80 Q216,62 226,80 L226,124 Q236,142 246,124 L246,80 Q256,62 266,80 L266,140"/>
<path class="ln" d="M316,140 C300,110 314,64 344,64 C374,64 388,110 372,140"/>
<path class="ln2" d="M328,140 C316,114 326,82 344,82 C362,82 372,114 360,140"/>
<text class="tb" x="56" y="168" text-anchor="middle">Monocline</text>
<text class="ts" x="56" y="182" text-anchor="middle">one step-like</text>
<text class="ts" x="56" y="195" text-anchor="middle">bend</text>
<text class="tb" x="146" y="168" text-anchor="middle">Asymmetrical</text>
<text class="ts" x="146" y="182" text-anchor="middle">one limb</text>
<text class="ts" x="146" y="195" text-anchor="middle">steeper</text>
<text class="tb" x="236" y="168" text-anchor="middle">Isoclinal</text>
<text class="ts" x="236" y="182" text-anchor="middle">limbs parallel,</text>
<text class="ts" x="236" y="195" text-anchor="middle">same dip</text>
<text class="tb" x="344" y="168" text-anchor="middle">Fan fold</text>
<text class="ts" x="344" y="182" text-anchor="middle">limbs bend</text>
<text class="ts" x="344" y="195" text-anchor="middle">outward</text>
<text class="ts" x="200" y="214" text-anchor="middle">Increasing compression → tighter folds</text>
</svg>`,
      caption: {
        en: `Besides the simple anticline–syncline: a monocline has only one step-like bend; an asymmetrical fold has one limb steeper than the other; in an isoclinal fold both limbs dip parallel in the same direction; a fan fold has limbs that bend outward like a fan.`,
        hi: `सरल अपनति–अभिनति के अलावा: Monocline (एकनत वलन) में केवल एक सीढ़ीनुमा मोड़ होता है; Asymmetrical (असममित) वलन में एक भुजा दूसरी से अधिक खड़ी होती है; Isoclinal (समनत) वलन में दोनों भुजाएँ समान दिशा में समानांतर झुकती हैं; Fan fold (पंखा वलन) में भुजाएँ पंखे की तरह बाहर की ओर मुड़ती हैं। अधिक संपीडन से वलन अधिक सघन होते हैं।`
      }
    }
  ],

  'g1-t5': [
    {
      title: { en: `Davis, Penck and Hack compared (schematic)`, hi: `डेविस, पेंक और हैक की तुलना (योजनात्मक)` },
      svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<g class="ln"><polyline points="20,60 20,190 125,190"/><polyline points="150,60 150,190 255,190"/><polyline points="280,60 280,190 385,190"/></g>
<path class="hot" d="M20,190 L26,70 C50,75 70,150 120,185"/>
<path class="hot" d="M150,190 C180,190 185,90 200,90 C215,90 220,190 250,188"/>
<path class="hot" d="M280,190 C295,190 300,100 320,100 L382,100"/>
<text class="tb" x="72" y="34" text-anchor="middle">Davis (1899)</text>
<text class="tb" x="202" y="34" text-anchor="middle">Penck (1924)</text>
<text class="tb" x="332" y="34" text-anchor="middle">Hack (1960)</text>
<text class="ts" x="24" y="56">height</text><text class="ts" x="154" y="56">height</text><text class="ts" x="284" y="56">height</text>
<text class="ts" x="122" y="204" text-anchor="end">time →</text><text class="ts" x="252" y="204" text-anchor="end">time →</text><text class="ts" x="382" y="204" text-anchor="end">time →</text>
<text class="ts" x="34" y="84">quick uplift</text>
<text class="ts" x="340" y="94" text-anchor="middle">steady state</text>
<text class="ts" x="72" y="224" text-anchor="middle">uplift first,</text>
<text class="ts" x="72" y="237" text-anchor="middle">then wearing down</text>
<text class="ts" x="202" y="224" text-anchor="middle">uplift and erosion</text>
<text class="ts" x="202" y="237" text-anchor="middle">act together</text>
<text class="ts" x="332" y="224" text-anchor="middle">uplift = erosion,</text>
<text class="ts" x="332" y="237" text-anchor="middle">form stays the same</text>
</svg>`,
      caption: {
        en: `Schematic curves of land height through time. Davis: rapid uplift, then a long still-stand while rivers lower the land in stages to a peneplain. Penck: uplift and erosion work at the same time, rising and slowing gradually. Hack: once uplift and erosion balance, the landscape keeps the same form (dynamic equilibrium), so there are no stages.`,
        hi: `समय के साथ भूमि की ऊँचाई (height) के योजनात्मक वक्र। डेविस: पहले तीव्र उत्थान (quick uplift), फिर लंबी स्थिरता जिसमें नदियाँ भूमि को अवस्थाओं में घिसकर समप्राय मैदान बनाती हैं। पेंक: उत्थान और अपरदन साथ-साथ चलते हैं (act together)। हैक: जब उत्थान = अपरदन हो जाता है तो भू-दृश्य का रूप वैसा ही बना रहता है (steady state = गतिक संतुलन), अतः कोई अवस्थाएँ नहीं।`
      }
    },
    {
      title: { en: `Hack's dynamic equilibrium`, hi: `हैक का गतिक संतुलन` },
      svg: `<svg class="dg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
<rect class="f3" x="20" y="160" width="40" height="50"/>
<polygon class="f6" points="60,210 60,160 72,92 108,92 120,160 120,210"/>
<rect class="f3" x="120" y="160" width="100" height="50"/>
<polygon class="f6" points="220,210 220,160 232,90 268,90 280,160 280,210"/>
<rect class="f3" x="280" y="160" width="100" height="50"/>
<path class="ln" d="M20,160 L60,160 L72,92 L108,92 L120,160 L220,160 L232,90 L268,90 L280,160 L380,160"/>
<line class="cool" x1="90" y1="58" x2="90" y2="84" marker-end="url(#arr)"/>
<line class="cool" x1="250" y1="58" x2="250" y2="82" marker-end="url(#arr)"/>
<line class="cool" x1="170" y1="128" x2="170" y2="152" marker-end="url(#arr)"/>
<line class="hot" x1="200" y1="250" x2="200" y2="216" marker-end="url(#arr)"/>
<text class="tt" x="200" y="22" text-anchor="middle">Hack: dynamic equilibrium (1960)</text>
<text class="ts" x="90" y="52" text-anchor="middle">Hard rock: high, steep</text>
<text class="ts" x="250" y="52" text-anchor="middle">Hard rock: high, steep</text>
<text class="ts" x="170" y="120" text-anchor="middle">Soft rock: low, gentle</text>
<text class="ts" x="330" y="150" text-anchor="middle">erosion everywhere</text>
<text class="ts" x="206" y="244">uplift</text>
<text class="ts" x="90" y="230" text-anchor="middle">uplift = erosion,</text>
<text class="ts" x="90" y="243" text-anchor="middle">so the form persists</text>
<text class="ts" x="330" y="230" text-anchor="middle">form depends on rock,</text>
<text class="ts" x="330" y="243" text-anchor="middle">not on stage or time</text>
</svg>`,
      caption: {
        en: `J.T. Hack (1960) saw landscapes as open systems. When uplift and erosion are in balance, every slope lowers at the same rate, so relief and shape stay constant. Differences in form come from rock resistance: hard rock stands as high, steep ridges; soft rock forms low, gentle ground.`,
        hi: `जे.टी. हैक (1960) ने भू-दृश्य को खुला तंत्र माना। जब उत्थान (uplift) और अपरदन (erosion) संतुलन में हों, हर ढाल समान दर से नीचे होता है, अतः उच्चावच और आकार स्थिर रहते हैं। आकार का अंतर चट्टान की प्रतिरोधकता से आता है: कठोर चट्टान (Hard rock) ऊँचे, खड़े कटक बनाती है; मुलायम चट्टान (Soft rock) नीची, मंद ढाल वाली भूमि। रूप अवस्था या समय पर नहीं, चट्टान पर निर्भर है।`
      }
    },
    {
      title: { en: `Rejuvenation: knickpoint and paired terraces`, hi: `पुनर्युवन: निक बिंदु और युग्मित वेदिकाएँ` },
      svg: `<svg class="dg" viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
<line class="ln2" x1="16" y1="40" x2="16" y2="190"/><line class="ln2" x1="16" y1="190" x2="196" y2="190"/>
<path class="ln" d="M20,60 C40,110 80,145 180,158"/>
<path class="hot" d="M86,132 L94,150 Q120,172 180,178"/>
<line class="dash" x1="150" y1="158" x2="196" y2="158"/><line class="dash" x1="150" y1="178" x2="196" y2="178"/>
<line class="cool" x1="190" y1="160" x2="190" y2="175" marker-end="url(#arr)"/>
<circle class="F4" cx="88" cy="134" r="4"/>
<text class="tb" x="100" y="28" text-anchor="middle">Long profile</text>
<text class="ts" x="22" y="154">Knickpoint</text>
<line class="ln2" x1="62" y1="146" x2="84" y2="136"/>
<text class="ts" x="150" y="140" text-anchor="middle">old profile</text>
<text class="ts" x="120" y="204" text-anchor="middle">new graded profile (red)</text>
<text class="ts" x="150" y="218" text-anchor="middle">base level falls ↓</text>
<line class="dash" x1="200" y1="40" x2="200" y2="220"/>
<polygon class="f8" points="210,70 240,70 255,110 270,110 280,150 290,170 306,170 316,150 326,110 341,110 356,70 386,70 386,200 210,200"/>
<polygon class="f7" points="290,164 306,164 306,170 290,170"/>
<polygon class="ln" points="210,70 240,70 255,110 270,110 280,150 290,170 306,170 316,150 326,110 341,110 356,70 386,70"/>
<text class="tb" x="298" y="28" text-anchor="middle">Valley-in-valley</text>
<text class="ts" x="298" y="90" text-anchor="middle">paired terraces</text>
<text class="ts" x="298" y="103" text-anchor="middle">(old floor)</text>
<line class="ln2" x1="262" y1="104" x2="262" y2="108"/><line class="ln2" x1="334" y1="104" x2="334" y2="108"/>
<text class="ts" x="298" y="56" text-anchor="middle">upland surface</text>
<text class="ts" x="298" y="192" text-anchor="middle">new incision</text>
</svg>`,
      caption: {
        en: `Rejuvenation interrupts the cycle when base level falls or land is uplifted. The river cuts a new, lower graded profile that meets the old one at a knickpoint (often a waterfall) which migrates upstream. Down-cutting leaves the old valley floor as terraces on both sides (paired terraces) and can produce incised meanders.`,
        hi: `जब आधार तल (base level) गिरता है या भूमि उठती है, तो पुनर्युवन (rejuvenation) चक्र को बाधित करता है। नदी नई, नीची प्रवणित परिच्छेदिका (new graded profile) काटती है जो पुरानी (old profile) से Knickpoint (निक बिंदु, प्रायः जलप्रपात) पर मिलती है; यह बिंदु ऊपर की ओर खिसकता है। निम्न कटाव से पुरानी घाटी का तल (old valley floor) दोनों ओर वेदिकाओं (paired terraces = युग्मित वेदिकाएँ) के रूप में बचता है — "घाटी में घाटी" (valley-in-valley); अधःकर्तित विसर्प (incised meanders) भी बनते हैं।`
      }
    }
  ],

  'g1-t6': [
    {
      title: { en: `Physical weathering processes`, hi: `भौतिक अपक्षय की प्रक्रियाएँ` },
      svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="10" x2="200" y2="256"/><line class="dash" x1="12" y1="140" x2="388" y2="140"/>
<path class="f8" d="M40,104 Q100,36 160,104 Z"/>
<path class="ln" d="M40,104 Q100,36 160,104 Z"/>
<path class="ln" d="M28,104 Q100,20 150,62"/>
<path class="ln2" d="M20,104 Q60,40 100,30"/>
<line class="ln" x1="16" y1="104" x2="184" y2="104"/>
<text class="tb" x="100" y="120" text-anchor="middle">Exfoliation</text>
<text class="ts" x="100" y="133" text-anchor="middle">hot days, cold nights: shells peel</text>
<rect class="f6" x="230" y="30" width="140" height="74"/>
<polygon class="f1" points="290,30 310,30 300,94"/>
<polygon class="ln" points="290,30 310,30 300,94"/>
<line class="hot" x1="292" y1="50" x2="268" y2="50" marker-end="url(#arr)"/>
<line class="hot" x1="308" y1="50" x2="332" y2="50" marker-end="url(#arr)"/>
<text class="ts" x="300" y="24" text-anchor="middle">ice in crack</text>
<text class="tb" x="300" y="120" text-anchor="middle">Frost wedging</text>
<text class="ts" x="300" y="133" text-anchor="middle">water expands ~9% on freezing</text>
<g class="f6"><rect x="40" y="152" width="36" height="18"/><rect x="80" y="152" width="36" height="18"/><rect x="120" y="152" width="40" height="18"/><rect x="40" y="174" width="50" height="18"/><rect x="94" y="174" width="30" height="18"/><rect x="128" y="174" width="32" height="18"/><rect x="40" y="196" width="36" height="18"/><rect x="80" y="196" width="44" height="18"/><rect x="128" y="196" width="32" height="18"/></g>
<rect class="f6" x="166" y="206" width="14" height="10"/>
<line class="ln" x1="30" y1="216" x2="186" y2="216"/>
<text class="tb" x="100" y="234" text-anchor="middle">Block disintegration</text>
<text class="ts" x="100" y="247" text-anchor="middle">rock splits along joints</text>
<g class="f3"><circle cx="252" cy="160" r="6"/><circle cx="276" cy="172" r="6"/><circle cx="300" cy="160" r="6"/><circle cx="324" cy="172" r="6"/><circle cx="348" cy="160" r="6"/><circle cx="264" cy="184" r="6"/><circle cx="312" cy="184" r="6"/><circle cx="336" cy="196" r="6"/></g>
<g class="f6"><circle cx="264" cy="160" r="6"/><circle cx="288" cy="172" r="6"/><circle cx="312" cy="160" r="6"/><circle cx="336" cy="172" r="6"/><circle cx="252" cy="184" r="6"/><circle cx="288" cy="196" r="6"/><circle cx="348" cy="184" r="6"/></g>
<g class="f8"><circle cx="276" cy="148" r="6"/><circle cx="324" cy="148" r="6"/><circle cx="300" cy="184" r="6"/><circle cx="264" cy="196" r="6"/><circle cx="312" cy="196" r="6"/><circle cx="360" cy="208" r="5"/><circle cx="372" cy="210" r="4"/></g>
<line class="ln" x1="236" y1="216" x2="384" y2="216"/>
<text class="tb" x="300" y="234" text-anchor="middle">Granular disintegration</text>
<text class="ts" x="300" y="247" text-anchor="middle">grains expand unequally, fall</text>
</svg>`,
      caption: {
        en: `Exfoliation: repeated heating and cooling makes outer shells of rock peel off (onion weathering, deserts). Frost wedging: water in cracks expands about 9% when it freezes and prises rock apart. Block disintegration: rock breaks into blocks along joints. Granular disintegration: coarse rocks with minerals of different colours expand unequally and crumble grain by grain.`,
        hi: `Exfoliation (अपशल्कन/प्याज़ी अपक्षय): बार-बार गर्म-ठंडा होने से चट्टान की बाहरी परतें छिलती हैं (मरुस्थल)। Frost wedging (तुषार वेजन): दरारों में पानी जमने पर लगभग 9% फैलता है और चट्टान को चीर देता है। Block disintegration (खंड विघटन): चट्टान संधियों (joints) के साथ खंडों में टूटती है। Granular disintegration (कणिकीय विघटन): अलग रंग के खनिज असमान रूप से फैलते हैं और चट्टान दाना-दाना होकर झड़ती है।`
      }
    },
    {
      title: { en: `Weathering and climate (after Peltier, schematic)`, hi: `अपक्षय और जलवायु (पेल्टियर के अनुसार, योजनात्मक)` },
      svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<polygon class="f1" points="50,50 160,50 160,130 200,200 50,200"/>
<polygon class="f3" points="160,50 250,50 250,120 300,200 200,200 160,130"/>
<polygon class="f2" points="250,50 380,50 380,200 300,200 250,120"/>
<rect class="f6" x="50" y="200" width="330" height="30"/>
<ellipse class="f5" cx="105" cy="128" rx="44" ry="24"/>
<line class="ln" x1="50" y1="230" x2="384" y2="230" marker-end="url(#arr)"/>
<line class="ln" x1="50" y1="230" x2="50" y2="42" marker-end="url(#arr)"/>
<text class="tb" x="200" y="22" text-anchor="middle">Weathering and climate (schematic)</text>
<text class="tb" x="105" y="76" text-anchor="middle">Frost action</text>
<text class="ts" x="105" y="90" text-anchor="middle">(mechanical)</text>
<text class="ts" x="105" y="132" text-anchor="middle">strongest near 0°C</text>
<text class="tb" x="205" y="100" text-anchor="middle">Moderate</text>
<text class="tb" x="205" y="114" text-anchor="middle">chemical</text>
<text class="tb" x="320" y="110" text-anchor="middle">Strong</text>
<text class="tb" x="320" y="124" text-anchor="middle">chemical</text>
<text class="ts" x="320" y="140" text-anchor="middle">hot + wet (tropics)</text>
<text class="ts" x="215" y="219" text-anchor="middle">Very slight weathering (dry; some mechanical)</text>
<text class="ts" x="215" y="250" text-anchor="middle">Mean annual temperature →</text>
<text class="ts" x="54" y="244">cold</text><text class="ts" x="380" y="244" text-anchor="end">hot</text>
<text class="ts" x="54" y="40">Annual rainfall</text>
<text class="ts" x="44" y="62" text-anchor="end">wet</text><text class="ts" x="44" y="222" text-anchor="end">dry</text>
</svg>`,
      caption: {
        en: `Schematic, after Peltier (1950). Chemical weathering increases with both heat and moisture and is strongest in the hot, wet tropics. Frost (mechanical) action dominates in cold, moist climates, strongest where temperatures swing around freezing. In very dry climates weathering is slight.`,
        hi: `योजनात्मक, पेल्टियर (1950) के अनुसार। रासायनिक अपक्षय (chemical) ताप और नमी दोनों के साथ बढ़ता है और गर्म-आर्द्र उष्ण कटिबंध में सबसे प्रबल (Strong) होता है। ठंडी, नम जलवायु में तुषार क्रिया (Frost action, यांत्रिक) प्रधान होती है, सबसे अधिक वहाँ जहाँ तापमान 0°C के आसपास ऊपर-नीचे होता है। बहुत शुष्क जलवायु में अपक्षय बहुत कम (Very slight) होता है। x-अक्ष = औसत वार्षिक तापमान, y-अक्ष = वार्षिक वर्षा।`
      }
    },
    {
      title: { en: `Mass movements as sketches`, hi: `बृहत् संचलन के रेखाचित्र` },
      svg: `<svg class="dg" viewBox="0 0 400 272" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="10" x2="200" y2="266"/><line class="dash" x1="12" y1="146" x2="388" y2="146"/>
<polygon class="f8" points="15,110 15,100 185,40 185,110"/>
<line class="ln" x1="15" y1="100" x2="185" y2="40"/>
<g class="ln"><line x1="60" y1="84" x2="52" y2="62"/><line x1="100" y1="70" x2="92" y2="48"/><line x1="140" y1="56" x2="132" y2="34"/></g>
<line class="ln2" x1="150" y1="68" x2="80" y2="93" marker-end="url(#arr)"/>
<text class="tb" x="100" y="128" text-anchor="middle">Soil creep</text>
<text class="ts" x="100" y="141" text-anchor="middle">slowest; posts and trees tilt</text>
<polygon class="f8" points="210,110 210,40 290,40 380,110"/>
<polygon class="f3" points="296,50 324,60 366,100 346,108 316,96"/>
<path class="hot" d="M290,40 Q298,90 360,106"/>
<path class="cool" d="M318,66 A20,20 0 0 0 330,94" marker-end="url(#arr)"/>
<line class="ln" x1="210" y1="110" x2="388" y2="110"/>
<text class="tb" x="300" y="128" text-anchor="middle">Slump</text>
<text class="ts" x="300" y="141" text-anchor="middle">rotational, curved surface</text>
<polygon class="f6" points="20,240 20,160 90,160 90,240"/>
<polygon class="f3" points="90,240 90,214 150,240"/>
<rect class="f6" x="102" y="176" width="10" height="9"/><rect class="ln" x="102" y="176" width="10" height="9"/>
<rect class="f6" x="112" y="198" width="8" height="8"/><rect class="ln" x="112" y="198" width="8" height="8"/>
<line class="dash" x1="96" y1="166" x2="116" y2="218"/>
<line class="ln" x1="16" y1="240" x2="186" y2="240"/>
<text class="ts" x="130" y="232">scree</text>
<text class="tb" x="100" y="256" text-anchor="middle">Rockfall</text>
<text class="ts" x="100" y="268" text-anchor="middle">free fall from a cliff → scree</text>
<polygon class="f2" points="210,240 210,165 386,240"/>
<polygon class="f8" points="228,172 250,182 320,222 352,240 296,240 268,222 232,190"/>
<line class="ln" x1="244" y1="190" x2="318" y2="232" marker-end="url(#arr)"/>
<line class="ln" x1="210" y1="240" x2="388" y2="240"/>
<text class="tb" x="300" y="256" text-anchor="middle">Mudflow</text>
<text class="ts" x="300" y="268" text-anchor="middle">fast, very wet (heavy rain)</text>
</svg>`,
      caption: {
        en: `Soil creep is the slowest movement and is seen in tilted fence posts and trees. In a slump a block slides and rotates backward on a curved surface. In a rockfall pieces drop freely from a cliff and pile up as scree (talus) at the foot. A mudflow is a fast, very wet tongue of fine debris, common after heavy rain.`,
        hi: `Soil creep (मृदा सर्पण) सबसे धीमा संचलन है — झुके खंभे और पेड़ इसका संकेत हैं। Slump (अवसर्पण) में खंड वक्र तल पर खिसकते हुए पीछे की ओर घूमता है। Rockfall (शैल पतन) में टुकड़े खड़ी चट्टान से सीधे गिरते हैं और तल पर scree/talus (टैलस) का ढेर बनाते हैं। Mudflow (पंक प्रवाह) महीन मलबे की तेज़, बहुत गीली जीभ है, जो भारी वर्षा के बाद आम है।`
      }
    }
  ],

  'g1-t7': [
    {
      title: { en: `V-shaped valley, gorge and canyon`, hi: `V-आकार घाटी, गॉर्ज (महाखड्ड) और कैनियन` },
      svg: `<svg class="dg" viewBox="0 0 400 214" xmlns="http://www.w3.org/2000/svg">
<polygon class="f8" points="14,60 40,60 66,150 74,150 100,60 126,60 126,170 14,170"/>
<polygon class="f7" points="64,144 76,144 74,150 66,150"/>
<polygon class="ln" points="14,60 40,60 66,150 74,150 100,60 126,60"/>
<polygon class="f8" points="142,60 190,60 194,150 206,150 210,60 258,60 258,170 142,170"/>
<polygon class="f7" points="194,144 206,144 206,150 194,150"/>
<polygon class="ln" points="142,60 190,60 194,150 206,150 210,60 258,60"/>
<polygon class="f8" points="276,60 296,60 300,80 310,80 314,105 320,105 324,150 338,150 342,105 348,105 352,80 362,80 366,60 386,60 386,170 276,170"/>
<line class="ln2" x1="276" y1="80" x2="300" y2="80"/><line class="ln2" x1="362" y1="80" x2="386" y2="80"/>
<line class="ln2" x1="276" y1="105" x2="314" y2="105"/><line class="ln2" x1="348" y1="105" x2="386" y2="105"/>
<polygon class="f7" points="324,144 338,144 338,150 324,150"/>
<polygon class="ln" points="276,60 296,60 300,80 310,80 314,105 320,105 324,150 338,150 342,105 348,105 352,80 362,80 366,60 386,60"/>
<text class="tb" x="70" y="40" text-anchor="middle">V-shaped valley</text>
<text class="tb" x="200" y="40" text-anchor="middle">Gorge</text>
<text class="tb" x="331" y="40" text-anchor="middle">Canyon</text>
<text class="ts" x="70" y="188" text-anchor="middle">down-cutting +</text>
<text class="ts" x="70" y="201" text-anchor="middle">weathering of sides</text>
<text class="ts" x="200" y="188" text-anchor="middle">very deep, narrow,</text>
<text class="ts" x="200" y="201" text-anchor="middle">near-vertical walls</text>
<text class="ts" x="331" y="188" text-anchor="middle">step-like sides in</text>
<text class="ts" x="331" y="201" text-anchor="middle">dry areas (Colorado)</text>
</svg>`,
      caption: {
        en: `In the upper course rivers cut down. Where side slopes are worn back by weathering, a V-shaped valley forms. In hard rock with fast down-cutting, the valley becomes a gorge with near-vertical walls (e.g. the Indus gorge). In dry regions with horizontal rock layers of different hardness, a very deep, step-sided canyon forms (Grand Canyon of the Colorado).`,
        hi: `ऊपरी मार्ग में नदियाँ नीचे की ओर काटती हैं (down-cutting)। जब ढालें अपक्षय से पीछे हटती हैं तो V-shaped valley (V-आकार घाटी) बनती है। कठोर चट्टान में तेज़ निम्न कटाव से लगभग खड़ी दीवारों वाला Gorge (गॉर्ज/महाखड्ड) बनता है (जैसे सिंधु गॉर्ज)। शुष्क क्षेत्रों में अलग कठोरता की क्षैतिज परतों में बहुत गहरा, सीढ़ीदार Canyon (कैनियन) बनता है (कोलोराडो का ग्रैंड कैनियन)।`
      }
    },
    {
      title: { en: `How a waterfall forms and retreats`, hi: `जलप्रपात कैसे बनता है और पीछे हटता है` },
      svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<polygon class="f3" points="8,110 215,110 205,170 215,215 260,215 290,200 392,200 392,240 8,240"/>
<polygon class="f6" points="8,80 232,80 232,110 8,110"/>
<polygon class="f7" points="8,72 230,72 232,80 8,80"/>
<polygon class="f7" points="230,72 238,76 248,200 236,204"/>
<polygon class="f7" points="212,196 262,196 260,215 215,215"/>
<rect class="f7" x="260" y="192" width="132" height="8"/>
<polyline class="ln" points="8,80 232,80 232,110 215,110 205,170 215,215 260,215 290,200 392,200"/>
<line class="hot" x1="200" y1="58" x2="130" y2="58" marker-end="url(#arr)"/>
<text class="tt" x="200" y="24" text-anchor="middle">How a waterfall forms and retreats</text>
<text class="ts" x="165" y="50" text-anchor="middle">fall retreats upstream</text>
<text class="ts" x="20" y="99">Hard rock (cap)</text>
<text class="ts" x="60" y="160">Soft rock</text>
<text class="ts" x="270" y="100">Overhang</text>
<line class="ln2" x1="268" y1="98" x2="234" y2="106"/>
<text class="ts" x="120" y="196">Undercutting</text>
<line class="ln2" x1="182" y1="192" x2="208" y2="160"/>
<text class="ts" x="268" y="232">Plunge pool</text>
<line class="ln2" x1="266" y1="228" x2="244" y2="210"/>
<text class="ts" x="330" y="186" text-anchor="middle">gorge left behind</text>
</svg>`,
      caption: {
        en: `Where hard rock lies over soft rock, the river wears away the soft rock faster. Swirling water at the foot digs a plunge pool and undercuts the soft layer, leaving an overhang of hard rock that eventually collapses. The fall therefore retreats upstream, leaving a gorge (e.g. Niagara).`,
        hi: `जहाँ कठोर चट्टान (Hard rock) मुलायम चट्टान (Soft rock) के ऊपर हो, वहाँ नदी मुलायम चट्टान को जल्दी काटती है। तल पर घूमता पानी Plunge pool (अवनमन कुंड) खोदता है और मुलायम परत को नीचे से काटता है (Undercutting), जिससे कठोर चट्टान का Overhang (आगे निकला छज्जा) बनता है जो अंततः टूट जाता है। अतः प्रपात ऊपर की ओर पीछे हटता है और पीछे गॉर्ज छोड़ता है (जैसे नियाग्रा)।`
      }
    },
    {
      title: { en: `Types of delta (plan view)`, hi: `डेल्टा के प्रकार (ऊपर से दृश्य)` },
      svg: `<svg class="dg" viewBox="0 0 400 292" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="12" x2="200" y2="286"/><line class="dash" x1="12" y1="156" x2="388" y2="156"/>
<rect class="f7" x="12" y="56" width="180" height="70"/>
<rect class="f2" x="12" y="20" width="180" height="40"/>
<polygon class="f3" points="50,60 150,60 170,80 150,100 100,110 50,100 30,80"/>
<g class="cool"><line x1="100" y1="20" x2="100" y2="60"/><line x1="100" y1="60" x2="64" y2="98"/><line x1="100" y1="60" x2="100" y2="108"/><line x1="100" y1="60" x2="138" y2="98"/></g>
<text class="tb" x="100" y="140" text-anchor="middle">Arcuate</text>
<text class="ts" x="100" y="152" text-anchor="middle">Nile, Ganga</text>
<rect class="f7" x="206" y="46" width="182" height="80"/>
<rect class="f2" x="206" y="20" width="182" height="30"/>
<polygon class="f3" points="292,50 304,50 304,88 334,116 328,122 298,98 268,122 262,116 292,88"/>
<polygon class="f3" points="295,90 301,90 301,122 295,122"/>
<g class="cool"><line x1="298" y1="20" x2="298" y2="92"/><line x1="298" y1="92" x2="330" y2="118"/><line x1="298" y1="92" x2="266" y2="118"/><line x1="298" y1="92" x2="298" y2="122"/></g>
<text class="tb" x="298" y="140" text-anchor="middle">Bird's-foot</text>
<text class="ts" x="298" y="152" text-anchor="middle">Mississippi</text>
<rect class="f7" x="12" y="186" width="180" height="64"/>
<rect class="f2" x="12" y="162" width="180" height="28"/>
<polygon class="f3" points="60,190 140,190 100,236"/>
<line class="cool" x1="100" y1="162" x2="100" y2="234"/>
<text class="tb" x="100" y="268" text-anchor="middle">Cuspate</text>
<text class="ts" x="100" y="281" text-anchor="middle">Tiber (Italy)</text>
<rect class="f2" x="206" y="162" width="182" height="64"/>
<rect class="f7" x="206" y="224" width="182" height="26"/>
<polygon class="f7" points="292,162 304,162 340,226 256,226"/>
<text class="tb" x="298" y="268" text-anchor="middle">Estuary (no delta)</text>
<text class="ts" x="298" y="281" text-anchor="middle">Narmada, Tapi</text>
<text class="ts" x="30" y="122">Sea</text>
<text class="ts" x="20" y="40">Land</text>
</svg>`,
      caption: {
        en: `Arcuate (fan-shaped) deltas have many distributaries and a curved front (Nile, Ganga). Bird's-foot deltas push long fingers of silt into calm sea (Mississippi). A cuspate delta is tooth-shaped where waves spread sediment to both sides (Tiber). Where tides and a sinking coast remove sediment, the mouth stays an open funnel — an estuary (Narmada, Tapi).`,
        hi: `Arcuate (चापाकार/पंखाकार) डेल्टा में अनेक वितरिकाएँ और वक्र अग्रभाग होता है (नील, गंगा)। Bird's-foot (पंजाकार) डेल्टा शांत समुद्र में गाद की लंबी उँगलियाँ बनाता है (मिसिसिपी)। Cuspate (दंताकार/नुकीला) डेल्टा तब बनता है जब लहरें अवसाद दोनों ओर फैलाती हैं (टाइबर)। जहाँ ज्वार और धँसता तट अवसाद हटा देते हैं, वहाँ मुहाना खुली कीप-सा रहता है — Estuary (ज्वारनदमुख), डेल्टा नहीं (नर्मदा, तापी)। Sea = समुद्र, Land = स्थल।`
      }
    },
    {
      title: { en: `Flood plain, levees and backswamp`, hi: `बाढ़ का मैदान, तटबंध (लेवी) और पश्च दलदल` },
      svg: `<svg class="dg" viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
<path class="f3" d="M8,112 L60,114 Q100,120 140,96 L160,90 L170,120 L210,120 L220,90 L240,96 Q300,120 340,114 L392,112 L392,190 L8,190 Z"/>
<polygon class="f7" points="168,106 212,106 210,120 170,120"/>
<polygon class="f7" points="76,116 112,116 104,119 82,119"/>
<path class="ln" d="M8,112 L60,114 Q100,120 140,96 L160,90 L170,120 L210,120 L220,90 L240,96 Q300,120 340,114 L392,112"/>
<line class="dash" x1="16" y1="82" x2="384" y2="82"/>
<text class="tt" x="200" y="24" text-anchor="middle">Flood plain in cross-section</text>
<text class="ts" x="20" y="76">flood level</text>
<text class="ts" x="200" y="56" text-anchor="middle">Natural levees</text>
<line class="ln2" x1="186" y1="60" x2="158" y2="88"/><line class="ln2" x1="214" y1="60" x2="222" y2="88"/>
<text class="ts" x="92" y="100" text-anchor="middle">Backswamp</text>
<text class="ts" x="330" y="104" text-anchor="middle">Flood plain</text>
<text class="ts" x="190" y="138" text-anchor="middle">channel</text>
<text class="ts" x="200" y="164" text-anchor="middle">coarse sand near the channel → fine silt and clay away</text>
<text class="ts" x="200" y="182" text-anchor="middle">Alluvium</text>
<text class="ts" x="200" y="204" text-anchor="middle">River bed can rise above the plain (Hwang Ho, Kosi)</text>
</svg>`,
      caption: {
        en: `When a river overflows, it drops its coarsest load right at the banks, building raised natural levees. Finer silt and clay settle farther away on the flood plain, and low, badly drained hollows behind the levees become backswamps. Repeated deposition can raise the bed above the surrounding plain.`,
        hi: `जब नदी किनारों से ऊपर बहती है, तो सबसे मोटा अवसाद किनारे पर ही गिराती है और ऊँचे Natural levees (प्राकृतिक तटबंध) बनाती है। महीन गाद व मिट्टी दूर Flood plain (बाढ़ मैदान) पर बैठती है, और तटबंधों के पीछे नीचे, खराब जल-निकास वाले गड्ढे Backswamp (पश्च दलदल) बनते हैं। बार-बार निक्षेपण से नदी तल आसपास के मैदान से ऊँचा हो सकता है (ह्वांग हो, कोसी)। flood level = बाढ़ का जल-स्तर, channel = नदी धारा, Alluvium = जलोढ़।`
      }
    }
  ],

  'g1-t8': [
    {
      title: { en: `Roche moutonnée, crag and tail, drumlin (profiles)`, hi: `रॉश मूटोने, क्रैग एंड टेल, ड्रमलिन (पार्श्व दृश्य)` },
      svg: `<svg class="dg" viewBox="0 0 400 222" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="60" y1="54" x2="340" y2="54" marker-end="url(#arr)"/>
<text class="tb" x="200" y="42" text-anchor="middle">Ice flow →</text>
<polygon class="f6" points="14,150 70,92 80,94 86,106 92,110 98,124 104,130 112,150"/>
<polygon class="ln" points="14,150 70,92 80,94 86,106 92,110 98,124 104,130 112,150"/>
<polygon class="f3" points="182,98 256,150 190,150 190,120"/>
<polygon class="f6" points="148,150 152,100 168,88 182,98 190,120 190,150"/>
<polyline class="ln" points="148,150 152,100 168,88 182,98 256,150"/>
<path class="f3" d="M276,150 Q284,96 314,96 Q350,100 386,150 Z"/>
<path class="ln" d="M276,150 Q284,96 314,96 Q350,100 386,150"/>
<line class="ln" x1="8" y1="150" x2="392" y2="150"/>
<text class="tb" x="64" y="172" text-anchor="middle">Roche moutonnée</text>
<text class="ts" x="64" y="186" text-anchor="middle">smooth gentle side</text>
<text class="ts" x="64" y="199" text-anchor="middle">up-ice; rough lee</text>
<text class="ts" x="64" y="212" text-anchor="middle">(plucked) down-ice</text>
<text class="tb" x="200" y="172" text-anchor="middle">Crag and tail</text>
<text class="ts" x="200" y="186" text-anchor="middle">hard crag faces ice;</text>
<text class="ts" x="200" y="199" text-anchor="middle">tail of softer rock</text>
<text class="ts" x="200" y="212" text-anchor="middle">or till behind it</text>
<text class="tb" x="331" y="172" text-anchor="middle">Drumlin</text>
<text class="ts" x="331" y="186" text-anchor="middle">blunt steep end</text>
<text class="ts" x="331" y="199" text-anchor="middle">up-ice; made of till</text>
<text class="ts" x="331" y="212" text-anchor="middle">("basket of eggs")</text>
<text class="ts" x="168" y="80" text-anchor="middle">crag</text>
<text class="ts" x="226" y="146" text-anchor="middle">tail</text>
</svg>`,
      caption: {
        en: `All three are streamlined by moving ice, but note which end faces the ice. A roche moutonnée (bare rock) has a smooth, gentle up-ice side and a rough, plucked down-ice side. A crag and tail has a steep hard-rock crag facing the ice with a tapering tail behind it (Edinburgh Castle rock). A drumlin (a hill of till) has its blunt, steep end up-ice and tapers down-ice.`,
        hi: `तीनों गतिशील हिम से सुव्यवस्थित (streamlined) होते हैं; ध्यान दें कि कौन-सा सिरा हिम की ओर है। Roche moutonnée (भेड़ पीठ शैल, नंगी चट्टान): हिम की ओर (up-ice) चिकनी मंद ढाल, विपरीत ओर (down-ice) खुरदरी उखाड़ी हुई ढाल। Crag and tail (क्रैग और पुच्छ): हिम की ओर कठोर चट्टान का खड़ा crag, पीछे पतली होती tail (एडिनबर्ग कैसल)। Drumlin (ड्रमलिन, हिमोढ़/till का टीला): कुंद, खड़ा सिरा हिम की ओर, पीछे पतला; झुंड को "अंडों की टोकरी" कहते हैं।`
      }
    },
    {
      title: { en: `Erosional landforms of wind`, hi: `पवन के अपरदनात्मक स्थलरूप` },
      svg: `<svg class="dg" viewBox="0 0 400 276" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="10" x2="200" y2="270"/><line class="dash" x1="12" y1="146" x2="388" y2="146"/>
<ellipse class="f8" cx="110" cy="52" rx="44" ry="18"/>
<polygon class="f8" points="96,66 124,66 116,92 120,110 100,110 104,92"/>
<ellipse class="ln" cx="110" cy="52" rx="44" ry="18"/>
<polyline class="ln" points="96,66 104,92 100,110"/><polyline class="ln" points="124,66 116,92 120,110"/>
<line class="ln" x1="16" y1="110" x2="186" y2="110"/>
<line class="ln" x1="20" y1="98" x2="66" y2="98" marker-end="url(#arr)"/>
<text class="ts" x="16" y="88">sand-laden wind</text>
<text class="tb" x="100" y="128" text-anchor="middle">Mushroom rock</text>
<text class="ts" x="100" y="141" text-anchor="middle">sand-blasting cuts the base</text>
<g class="f8"><path d="M226,40 Q330,30 372,46 Q330,56 226,48 Z"/><path d="M226,66 Q320,56 360,72 Q320,82 226,74 Z"/><path d="M226,92 Q336,82 376,98 Q336,108 226,100 Z"/></g>
<line class="ln" x1="220" y1="116" x2="290" y2="116" marker-end="url(#arr)"/>
<text class="ts" x="298" y="120">wind</text>
<text class="tb" x="300" y="134" text-anchor="middle">Yardangs (plan)</text>
<text class="ts" x="300" y="22" text-anchor="middle">ridges parallel to the wind</text>
<polygon class="f3" points="34,240 40,200 70,200 76,240"/><rect class="f6" x="28" y="186" width="54" height="16"/>
<polygon class="f3" points="114,240 120,200 150,200 156,240"/><rect class="f6" x="108" y="186" width="54" height="16"/>
<line class="ln" x1="16" y1="240" x2="186" y2="240"/>
<text class="ts" x="96" y="178" text-anchor="middle">hard cap</text>
<text class="ts" x="96" y="230" text-anchor="middle">soft</text>
<text class="tb" x="100" y="256" text-anchor="middle">Zeugen</text>
<text class="ts" x="100" y="269" text-anchor="middle">tabular blocks: hard over soft</text>
<path class="f8" d="M210,200 L250,200 Q270,232 300,234 Q330,232 350,200 L390,200 L390,240 L210,240 Z"/>
<path class="ln" d="M210,200 L250,200 Q270,232 300,234 Q330,232 350,200 L390,200"/>
<ellipse class="f7" cx="300" cy="230" rx="22" ry="4"/>
<path class="ln2" d="M270,196 Q300,170 340,162" marker-end="url(#arr)"/>
<line class="dash" x1="210" y1="230" x2="390" y2="230"/>
<text class="ts" x="386" y="226" text-anchor="end">water table</text>
<text class="ts" x="300" y="190" text-anchor="middle">sand blown away</text>
<text class="tb" x="300" y="256" text-anchor="middle">Deflation hollow</text>
<text class="ts" x="300" y="269" text-anchor="middle">oasis where it reaches water</text>
</svg>`,
      caption: {
        en: `Wind erodes by abrasion (sand-blasting, strongest within a metre or two of the ground) and deflation (blowing away loose sand). Abrasion undercuts rocks into mushroom rocks (gours). Yardangs are streamlined ridges of soft rock parallel to the wind. Zeugen are tabular blocks where a hard cap protects softer rock. Deflation lowers the ground into hollows; where it reaches the water table an oasis forms (Qattara Depression).`,
        hi: `पवन अपघर्षण (sand-blasting, धरातल के एक-दो मीटर के भीतर सबसे प्रबल) और अपवाहन (deflation, ढीली रेत उड़ाना) से अपरदन करती है। अपघर्षण चट्टान के आधार को काटकर Mushroom rock (छत्रक शिला/गारा) बनाता है। Yardangs (यारडांग) मुलायम चट्टान के पवन के समानांतर सुव्यवस्थित कटक हैं। Zeugen (ज़्यूजेन) मेज़नुमा खंड हैं जहाँ कठोर परत (hard cap) नीचे की मुलायम चट्टान (soft) को बचाती है। Deflation hollow (अपवाहन गर्त) — जहाँ गर्त भौम जल-स्तर (water table) तक पहुँचे वहाँ मरूद्यान (oasis) बनता है (क़त्तारा गर्त)।`
      }
    },
    {
      title: { en: `Coasts of submergence and emergence`, hi: `निमज्जन और उन्मज्जन के तट` },
      svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="10" x2="200" y2="294"/><line class="dash" x1="12" y1="160" x2="388" y2="160"/>
<rect class="f2" x="12" y="16" width="180" height="94"/>
<rect class="f7" x="12" y="90" width="180" height="20"/>
<polygon class="f7" points="70,90 130,90 110,66 116,40 108,40 102,62 90,48 84,50 94,70"/>
<polygon class="f7" points="150,90 176,90 166,70 168,54 162,54 158,72"/>
<text class="tb" x="100" y="126" text-anchor="middle">Ria</text>
<text class="ts" x="100" y="139" text-anchor="middle">drowned river valley</text>
<text class="ts" x="100" y="152" text-anchor="middle">SW Ireland, NW Spain</text>
<rect class="f2" x="208" y="16" width="180" height="94"/>
<rect class="f7" x="208" y="90" width="180" height="20"/>
<polygon class="f7" points="290,90 302,90 306,60 330,30 324,26 300,54 292,28 286,30 288,60"/>
<text class="tb" x="300" y="126" text-anchor="middle">Fjord</text>
<text class="ts" x="300" y="139" text-anchor="middle">drowned glacial trough</text>
<text class="ts" x="300" y="152" text-anchor="middle">Norway</text>
<rect class="f7" x="12" y="190" width="180" height="56"/>
<rect class="f2" x="12" y="168" width="180" height="24"/>
<g class="f2"><ellipse cx="72" cy="206" rx="50" ry="5"/><ellipse cx="128" cy="220" rx="54" ry="5"/><ellipse cx="82" cy="234" rx="44" ry="4"/></g>
<text class="tb" x="100" y="264" text-anchor="middle">Dalmatian</text>
<text class="ts" x="100" y="277" text-anchor="middle">drowned ridges parallel</text>
<text class="ts" x="100" y="290" text-anchor="middle">to the coast (Croatia)</text>
<rect class="f7" x="316" y="226" width="72" height="20"/>
<polygon class="f8" points="208,246 208,180 246,180 254,212 300,214 312,236 340,246"/>
<polyline class="ln" points="208,180 246,180 254,212 300,214 312,236 340,246"/>
<line class="dash" x1="230" y1="214" x2="388" y2="214"/>
<text class="ts" x="214" y="174">old cliff</text>
<text class="ts" x="284" y="206" text-anchor="middle">raised beach</text>
<text class="ts" x="384" y="208" text-anchor="end">old sea level</text>
<text class="ts" x="352" y="240" text-anchor="middle">sea now</text>
<text class="tb" x="300" y="264" text-anchor="middle">Emergence</text>
<text class="ts" x="300" y="277" text-anchor="middle">land rises or sea falls:</text>
<text class="ts" x="300" y="290" text-anchor="middle">raised beach above waves</text>
</svg>`,
      caption: {
        en: `When the sea rises or land sinks (submergence), valleys are drowned: a river valley becomes a branching, funnel-shaped ria; a glacial U-trough becomes a long, deep, steep-sided fjord; ridges parallel to the coast become long islands (Dalmatian coast). When land rises or the sea falls (emergence), old cliffs and beaches are left high above the present waves as raised beaches.`,
        hi: `जब समुद्र चढ़ता है या भूमि धँसती है (निमज्जन), घाटियाँ डूब जाती हैं: नदी घाटी शाखाओं वाली, कीपनुमा Ria (रिया) बनती है; हिमनदीय U-घाटी लंबा, गहरा, खड़ी दीवारों वाला Fjord (फ़्योर्ड) बनती है (नॉर्वे); तट के समानांतर कटक लंबे द्वीप बनते हैं — Dalmatian (डालमेशियन) तट (क्रोएशिया)। जब भूमि उठती है या समुद्र गिरता है (Emergence = उन्मज्जन), पुरानी खड़ी चट्टान (old cliff) और पुलिन लहरों से ऊपर रह जाते हैं — raised beach (उत्थित पुलिन)। old sea level = पुराना समुद्र तल, sea now = वर्तमान समुद्र।`
      }
    }
  ]
});
