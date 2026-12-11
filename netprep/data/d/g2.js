window.NETDATA = window.NETDATA || { units: [], questions: [] };
window.NETDATA.dmore = window.NETDATA.dmore || {};

// Extra diagrams for Unit II — Climatology (g2)

Object.assign(window.NETDATA.dmore, {
  'g2-t1': [
    {
      title: { en: `Ionosphere layers and radio waves`, hi: `आयनमंडल की परतें और रेडियो तरंगें` },
      svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<rect class="f5" x="50" y="40" width="342" height="85"/>
<rect class="f1" x="50" y="125" width="342" height="34"/>
<rect class="f3" x="50" y="168" width="342" height="19"/>
<rect class="f6" x="50" y="187" width="342" height="15"/>
<rect class="f2" x="8" y="230" width="384" height="12"/>
<line class="ln" x1="46" y1="230" x2="46" y2="34" marker-end="url(#arr)"/>
<text class="ts" x="42" y="185" text-anchor="end">100</text>
<text class="ts" x="42" y="138" text-anchor="end">200</text>
<text class="ts" x="42" y="90" text-anchor="end">300</text>
<text class="ts" x="42" y="43" text-anchor="end">400</text>
<text class="ts" x="42" y="26" text-anchor="end">km</text>
<path class="hot" d="M90,228 L180,110 L262,226" marker-end="url(#arr)"/>
<text class="tb" x="200" y="22" text-anchor="middle">Ionosphere (schematic heights)</text>
<text class="ts" x="388" y="70" text-anchor="end">F2 layer</text>
<text class="ts" x="388" y="84" text-anchor="end">F1 + F2 = Appleton layer</text>
<text class="ts" x="388" y="146" text-anchor="end">F1 layer (~150–220 km)</text>
<text class="ts" x="388" y="181" text-anchor="end">E: Kennelly–Heaviside</text>
<text class="ts" x="388" y="198" text-anchor="end">D (~60–90 km)</text>
<text class="ts" x="180" y="102" text-anchor="middle">radio wave reflected</text>
<text class="ts" x="90" y="256" text-anchor="middle">Transmitter</text>
<text class="ts" x="262" y="256" text-anchor="middle">Receiver</text>
</svg>`,
      caption: {
        en: `Heights are approximate and change between day and night. In the ionosphere (roughly 60/80 to 400+ km) the Sun's ultraviolet and X-rays ionise the thin air. The D layer is lowest; the E layer is the Kennelly–Heaviside layer; the F layer (F1, F2) is the Appleton layer. Ionised layers reflect radio waves back to Earth, allowing long-distance radio communication.`,
        hi: `ऊँचाइयाँ लगभग हैं और दिन-रात में बदलती हैं। आयनमंडल (लगभग 60/80 से 400+ किमी) में सूर्य की पराबैंगनी व X-किरणें विरल वायु को आयनित करती हैं। D सबसे नीची परत है; E परत = केनेली–हेविसाइड परत; F परत (F1, F2) = एप्लटन परत। आयनित परतें रेडियो तरंगों को पृथ्वी पर वापस परावर्तित करती हैं (radio wave reflected), जिससे दूर तक रेडियो संचार होता है। Transmitter = प्रेषक, Receiver = ग्राही।`
      }
    },
    {
      title: { en: `Height of the tropopause with latitude`, hi: `अक्षांश के साथ क्षोभसीमा की ऊँचाई` },
      svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<rect class="f5" x="50" y="40" width="336" height="170"/>
<polygon class="f1" points="50,74 180,78 180,96 160,100 386,146 386,210 50,210"/>
<line class="ln" x1="50" y1="74" x2="182" y2="78"/>
<line class="ln" x1="156" y1="98" x2="386" y2="146"/>
<circle class="F4" cx="172" cy="88" r="5"/>
<rect class="f2" x="50" y="210" width="336" height="6"/>
<line class="ln" x1="46" y1="210" x2="46" y2="40"/>
<text class="ts" x="42" y="213" text-anchor="end">0</text>
<text class="ts" x="42" y="133" text-anchor="end">10</text>
<text class="ts" x="42" y="53" text-anchor="end">20 km</text>
<text class="tb" x="200" y="24" text-anchor="middle">Tropopause is high at the equator, low at the poles</text>
<text class="ts" x="100" y="64" text-anchor="middle">~16–18 km, about −80°C</text>
<text class="ts" x="330" y="156" text-anchor="middle">~8 km, about −45°C</text>
<text class="ts" x="196" y="84">tropopause break</text>
<text class="ts" x="196" y="96">+ subtropical jet</text>
<text class="t" x="300" y="70" text-anchor="middle">Stratosphere</text>
<text class="t" x="180" y="170" text-anchor="middle">Troposphere</text>
<text class="ts" x="54" y="230">Equator</text>
<text class="ts" x="180" y="230" text-anchor="middle">~30°</text>
<text class="ts" x="384" y="230" text-anchor="end">Pole</text>
</svg>`,
      caption: {
        en: `The troposphere is thickest over the equator (about 16–18 km), because strong heating and convection lift air high, and thinnest over the poles (about 8 km). So the tropopause is colder over the equator (about −80°C) than over the poles (about −45°C). Near the subtropics the tropopause breaks, and the subtropical jet stream flows in this gap.`,
        hi: `क्षोभमंडल (Troposphere) भूमध्य रेखा (Equator) पर सबसे मोटा है (लगभग 16–18 किमी), क्योंकि तीव्र तापन और संवहन वायु को ऊँचा उठाते हैं; ध्रुवों (Pole) पर सबसे पतला (लगभग 8 किमी)। इसलिए क्षोभसीमा भूमध्य रेखा पर (लगभग −80°C) ध्रुवों (लगभग −45°C) से अधिक ठंडी है। उपोष्ण क्षेत्र के पास क्षोभसीमा टूटती है (tropopause break) और इसी अंतराल में उपोष्ण जेट धारा बहती है। Stratosphere = समतापमंडल।`
      }
    },
    {
      title: { en: `Homosphere and heterosphere`, hi: `सममंडल और विषममंडल` },
      svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<rect class="f6" x="130" y="50" width="150" height="30"/>
<rect class="f3" x="130" y="80" width="150" height="30"/>
<rect class="f5" x="130" y="110" width="150" height="30"/>
<rect class="f1" x="130" y="140" width="150" height="30"/>
<rect class="f2" x="130" y="170" width="150" height="80"/>
<rect class="f4" x="130" y="212" width="150" height="14"/>
<g class="ln"><rect x="130" y="50" width="150" height="200"/><line x1="130" y1="170" x2="280" y2="170"/></g>
<text class="tt" x="200" y="24" text-anchor="middle">Atmosphere by composition</text>
<text class="ts" x="200" y="40" text-anchor="middle">not to scale</text>
<text class="t" x="205" y="69" text-anchor="middle">Atomic hydrogen</text>
<text class="t" x="205" y="99" text-anchor="middle">Helium</text>
<text class="t" x="205" y="129" text-anchor="middle">Atomic oxygen</text>
<text class="t" x="205" y="159" text-anchor="middle">Molecular nitrogen</text>
<text class="tb" x="205" y="192" text-anchor="middle">N₂, O₂, Ar mixed</text>
<text class="ts" x="205" y="223" text-anchor="middle">ozone layer ~15–35 km</text>
<text class="ts" x="286" y="69">3,500–10,000 km</text>
<text class="ts" x="286" y="99">1,100–3,500 km</text>
<text class="ts" x="286" y="129">200–1,100 km</text>
<text class="ts" x="286" y="159">~90–200 km</text>
<text class="ts" x="286" y="214">0 – ~90 km</text>
<text class="tb" x="66" y="104" text-anchor="middle">Heterosphere</text>
<text class="ts" x="66" y="118" text-anchor="middle">layered by weight</text>
<text class="ts" x="66" y="131" text-anchor="middle">(light gases on top)</text>
<text class="tb" x="66" y="206" text-anchor="middle">Homosphere</text>
<text class="ts" x="66" y="220" text-anchor="middle">uniformly mixed</text>
<line class="ln2" x1="122" y1="54" x2="122" y2="166"/><line class="ln2" x1="122" y1="174" x2="122" y2="246"/>
</svg>`,
      caption: {
        en: `By composition the atmosphere has two parts. In the homosphere (up to about 90 km) winds and turbulence keep the gases evenly mixed, so the proportions of nitrogen, oxygen and argon stay the same. Above it, in the heterosphere, gases separate by weight into layers: molecular nitrogen, atomic oxygen, helium and atomic hydrogen (heights approximate, after Nicolet).`,
        hi: `संघटन के आधार पर वायुमंडल के दो भाग हैं। Homosphere (सममंडल, लगभग 90 किमी तक) में पवन और विक्षोभ गैसों को समान रूप से मिलाए रखते हैं, इसलिए नाइट्रोजन, ऑक्सीजन, आर्गन का अनुपात एक-सा रहता है; ozone layer = ओज़ोन परत (लगभग 15–35 किमी)। उसके ऊपर Heterosphere (विषममंडल) में गैसें भार के अनुसार परतों में बँट जाती हैं: Molecular nitrogen (आणविक नाइट्रोजन), Atomic oxygen (परमाणविक ऑक्सीजन), Helium (हीलियम), Atomic hydrogen (परमाणविक हाइड्रोजन) — ऊँचाइयाँ लगभग, निकोलेट के अनुसार।`
      }
    }
  ],

  'g2-t2': [
    {
      title: { en: `Angle of the Sun's rays and heating`, hi: `सूर्य किरणों का कोण और तापन` },
      svg: `<svg class="dg" viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
<rect class="f8" x="8" y="180" width="384" height="14"/>
<line class="dash" x1="8" y1="70" x2="392" y2="70"/>
<polygon class="f3" points="70,34 110,34 110,180 70,180"/>
<line class="ln2" x1="70" y1="34" x2="70" y2="180"/><line class="ln2" x1="110" y1="34" x2="110" y2="180"/>
<polygon class="f3" points="319,50 371,50 262,180 210,180"/>
<line class="ln2" x1="319" y1="50" x2="210" y2="180"/><line class="ln2" x1="371" y1="50" x2="262" y2="180"/>
<line class="hot" x1="70" y1="180" x2="110" y2="180"/>
<line class="hot" x1="210" y1="180" x2="262" y2="180"/>
<line class="ln" x1="90" y1="40" x2="90" y2="170" marker-end="url(#arr)"/>
<line class="ln" x1="340" y1="60" x2="240" y2="170" marker-end="url(#arr)"/>
<text class="tb" x="90" y="22" text-anchor="middle">High Sun (tropics)</text>
<text class="tb" x="300" y="22" text-anchor="middle">Low Sun (high latitudes)</text>
<text class="ts" x="170" y="64" text-anchor="middle">top of atmosphere</text>
<text class="ts" x="90" y="210" text-anchor="middle">small area: strong heating</text>
<text class="ts" x="90" y="224" text-anchor="middle">short path through air</text>
<text class="ts" x="270" y="210" text-anchor="middle">same energy over a larger area</text>
<text class="ts" x="270" y="224" text-anchor="middle">longer path: more is lost</text>
</svg>`,
      caption: {
        en: `Two beams carry the same energy. When the Sun is high (near the equator) the beam falls on a small area and passes through less atmosphere, so heating is strong. When the Sun is low (high latitudes, winter, morning and evening) the same energy is spread over a larger area and more is absorbed or reflected on its longer path through the air.`,
        hi: `दोनों किरण-पुंज समान ऊर्जा लाते हैं। जब सूर्य ऊँचा हो (High Sun, भूमध्य रेखा के पास), तो पुंज छोटे क्षेत्र पर पड़ता है और कम वायुमंडल पार करता है, अतः तापन तीव्र होता है। जब सूर्य नीचा हो (Low Sun: उच्च अक्षांश, शीत ऋतु, सुबह-शाम), वही ऊर्जा बड़े क्षेत्र पर फैलती है और लंबे मार्ग में अधिक अवशोषित या परावर्तित हो जाती है। top of atmosphere = वायुमंडल की ऊपरी सीमा।`
      }
    },
    {
      title: { en: `Lapse rates: ELR, DALR and SALR`, hi: `ह्रास दरें: ELR, DALR और SALR` },
      svg: `<svg class="dg" viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="60" y1="240" x2="380" y2="240" marker-end="url(#arr)"/>
<line class="ln" x1="60" y1="240" x2="60" y2="50" marker-end="url(#arr)"/>
<g class="dash"><line x1="60" y1="180" x2="370" y2="180"/><line x1="60" y1="120" x2="370" y2="120"/><line x1="60" y1="60" x2="370" y2="60"/></g>
<line class="hot" x1="360" y1="240" x2="66" y2="64"/>
<line class="ln" x1="360" y1="240" x2="165" y2="60"/>
<line class="cool" x1="360" y1="240" x2="210" y2="60"/>
<text class="ts" x="54" y="184" text-anchor="end">1</text>
<text class="ts" x="54" y="124" text-anchor="end">2</text>
<text class="ts" x="54" y="64" text-anchor="end">3 km</text>
<text class="ts" x="60" y="256" text-anchor="middle">0</text>
<text class="ts" x="160" y="256" text-anchor="middle">10</text>
<text class="ts" x="260" y="256" text-anchor="middle">20</text>
<text class="ts" x="360" y="256" text-anchor="middle">30</text>
<text class="ts" x="210" y="272" text-anchor="middle">Temperature (°C) →</text>
<text class="tt" x="200" y="24" text-anchor="middle">Lapse rates (air at 30°C on the ground)</text>
<line class="hot" x1="244" y1="74" x2="264" y2="74"/><text class="ts" x="270" y="78">DALR ≈ 9.8°C/km (dry)</text>
<line class="ln" x1="244" y1="92" x2="264" y2="92"/><text class="ts" x="270" y="96">ELR ≈ 6.5°C/km (average)</text>
<line class="cool" x1="244" y1="110" x2="264" y2="110"/><text class="ts" x="270" y="114">SALR ≈ 4–7°C/km (wet)</text>
<text class="ts" x="62" y="76">0°C</text>
<text class="ts" x="146" y="54">10.5°C</text>
<text class="ts" x="204" y="54">~15°C</text>
</svg>`,
      caption: {
        en: `The environmental lapse rate (ELR) is the actual fall of temperature with height in still air, on average about 6.5°C per km. A rising parcel of unsaturated air cools faster, at the dry adiabatic lapse rate (DALR, about 9.8°C ≈ 10°C per km). Once saturated, condensation releases latent heat, so it cools more slowly at the saturated rate (SALR, roughly 4–7°C per km; the 15°C end-point uses an illustrative 5°C/km).`,
        hi: `ELR (पर्यावरणीय ह्रास दर) = शांत वायु में ऊँचाई के साथ तापमान की वास्तविक गिरावट, औसत लगभग 6.5°C प्रति किमी। ऊपर उठता असंतृप्त वायु-पार्सल तेज़ी से ठंडा होता है — DALR (शुष्क रुद्धोष्म ह्रास दर) लगभग 9.8°C ≈ 10°C प्रति किमी। संतृप्त होने पर संघनन से गुप्त ऊष्मा निकलती है, अतः वह धीरे ठंडा होता है — SALR (संतृप्त/आर्द्र रुद्धोष्म दर) लगभग 4–7°C प्रति किमी (चित्र में उदाहरण हेतु 5°C/किमी)। x-अक्ष = तापमान, y-अक्ष = ऊँचाई।`
      }
    },
    {
      title: { en: `Stability of air: three cases`, hi: `वायु की स्थिरता: तीन स्थितियाँ` },
      svg: `<svg class="dg" viewBox="0 0 400 264" xmlns="http://www.w3.org/2000/svg">
<text class="ts" x="200" y="20" text-anchor="middle">dashed = DALR · blue = SALR · red = ELR (actual air)</text>
<text class="ts" x="200" y="34" text-anchor="middle">x-axis: temperature → · y-axis: height</text>
<g class="ln2"><polyline points="20,50 20,190 128,190"/><polyline points="148,50 148,190 256,190"/><polyline points="276,50 276,190 384,190"/></g>
<line class="dash" x1="118" y1="190" x2="58" y2="60"/><line class="cool" x1="118" y1="190" x2="88" y2="60"/><line class="hot" x1="118" y1="190" x2="104" y2="60"/>
<line class="dash" x1="246" y1="190" x2="186" y2="60"/><line class="cool" x1="246" y1="190" x2="216" y2="60"/><line class="hot" x1="246" y1="190" x2="156" y2="60"/>
<line class="dash" x1="374" y1="190" x2="314" y2="60"/><line class="cool" x1="374" y1="190" x2="344" y2="60"/><line class="hot" x1="374" y1="190" x2="330" y2="60"/>
<text class="tb" x="72" y="210" text-anchor="middle">Absolute</text><text class="tb" x="72" y="224" text-anchor="middle">stability</text>
<text class="ts" x="72" y="240" text-anchor="middle">ELR &lt; SALR</text>
<text class="ts" x="72" y="254" text-anchor="middle">parcel sinks back</text>
<text class="tb" x="200" y="210" text-anchor="middle">Absolute</text><text class="tb" x="200" y="224" text-anchor="middle">instability</text>
<text class="ts" x="200" y="240" text-anchor="middle">ELR &gt; DALR</text>
<text class="ts" x="200" y="254" text-anchor="middle">parcel keeps rising</text>
<text class="tb" x="330" y="210" text-anchor="middle">Conditional</text><text class="tb" x="330" y="224" text-anchor="middle">instability</text>
<text class="ts" x="330" y="240" text-anchor="middle">SALR &lt; ELR &lt; DALR</text>
<text class="ts" x="330" y="254" text-anchor="middle">rises only if saturated</text>
</svg>`,
      caption: {
        en: `Compare the actual air (ELR) with how a rising parcel cools. If the air cools more slowly than even saturated air (ELR < SALR), any lifted parcel becomes colder than its surroundings and sinks back: stable, clear skies or fog. If the air cools faster than dry air (ELR > DALR), a lifted parcel stays warmer and keeps rising: unstable, cumulonimbus and thunderstorms. In between, air is stable when dry but becomes unstable once it is saturated (conditional instability).`,
        hi: `वास्तविक वायु (ELR, लाल) की तुलना ऊपर उठते पार्सल के ठंडा होने से करें। Absolute stability (पूर्ण स्थिरता): यदि वायु संतृप्त वायु से भी धीमे ठंडी हो (ELR < SALR), तो उठाया गया पार्सल आसपास से ठंडा होकर वापस नीचे आता है — साफ़ आकाश या कोहरा। Absolute instability (पूर्ण अस्थिरता): यदि वायु शुष्क दर से तेज़ ठंडी हो (ELR > DALR), पार्सल गर्म रहकर उठता ही जाता है — कपासी-वर्षी मेघ, तड़ित झंझा। Conditional instability (सशर्त अस्थिरता): बीच की स्थिति — शुष्क रहने तक स्थिर, संतृप्त होते ही अस्थिर। height = ऊँचाई, temp = तापमान।`
      }
    },
    {
      title: { en: `Perihelion and aphelion`, hi: `उपसौर (पेरिहीलियन) और अपसौर (एफ़ीलियन)` },
      svg: `<svg class="dg" viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
<ellipse class="ln" cx="200" cy="115" rx="150" ry="66"/>
<circle class="F3" cx="236" cy="115" r="14"/>
<circle class="F1" cx="350" cy="115" r="7"/>
<circle class="F1" cx="50" cy="115" r="7"/>
<line class="dash" x1="57" y1="115" x2="343" y2="115"/>
<path class="ln" d="M240,49 Q270,52 290,58" marker-end="url(#arr)"/>
<text class="tt" x="200" y="24" text-anchor="middle">Earth's orbit (shape exaggerated)</text>
<text class="ts" x="236" y="94" text-anchor="middle">Sun</text>
<text class="tb" x="338" y="94" text-anchor="end">Perihelion</text>
<text class="ts" x="322" y="134" text-anchor="end">~3 January</text>
<text class="ts" x="322" y="147" text-anchor="end">~147 million km</text>
<text class="tb" x="64" y="94">Aphelion</text>
<text class="ts" x="80" y="134">~4 July</text>
<text class="ts" x="80" y="147">~152 million km</text>
<text class="ts" x="200" y="202" text-anchor="middle">Seasons come from the 23.5° tilt of the axis, not from distance</text>
</svg>`,
      caption: {
        en: `The orbit is only slightly elliptical (drawn exaggerated). Earth is nearest the Sun (perihelion, about 147 million km) around 3 January and farthest (aphelion, about 152 million km) around 4 July. The northern hemisphere is still hot in July, which shows that the tilt of the axis and the angle of the rays, not distance, cause the seasons.`,
        hi: `कक्षा केवल थोड़ी दीर्घवृत्ताकार है (चित्र में बढ़ा-चढ़ाकर)। पृथ्वी लगभग 3 जनवरी को सूर्य के सबसे निकट (Perihelion = उपसौर, लगभग 14.7 करोड़ किमी) और लगभग 4 जुलाई को सबसे दूर (Aphelion = अपसौर, लगभग 15.2 करोड़ किमी) होती है। फिर भी जुलाई में उत्तरी गोलार्ध गर्म रहता है — अर्थात ऋतुएँ दूरी से नहीं, अक्ष के 23.5° झुकाव और किरणों के कोण से बनती हैं।`
      }
    }
  ],

  'g2-t3': [
    {
      title: { en: `Coriolis force and Ferrel's law`, hi: `कोरिऑलिस बल और फ़ेरल का नियम` },
      svg: `<svg class="dg" viewBox="0 0 400 290" xmlns="http://www.w3.org/2000/svg">
<circle class="f1" cx="200" cy="150" r="100"/>
<circle class="ln" cx="200" cy="150" r="100"/>
<line class="ln2" x1="100" y1="150" x2="300" y2="150"/>
<line class="dash" x1="150" y1="122" x2="150" y2="66"/>
<path class="hot" d="M150,122 Q152,82 186,66" marker-end="url(#arr)"/>
<line class="dash" x1="150" y1="178" x2="150" y2="234"/>
<path class="hot" d="M150,178 Q152,218 186,234" marker-end="url(#arr)"/>
<line class="dash" x1="262" y1="74" x2="262" y2="130"/>
<path class="hot" d="M262,74 Q260,114 226,132" marker-end="url(#arr)"/>
<line class="dash" x1="262" y1="226" x2="262" y2="170"/>
<path class="hot" d="M262,226 Q260,186 226,168" marker-end="url(#arr)"/>
<text class="tb" x="200" y="22" text-anchor="middle">NH: deflected to the RIGHT</text>
<text class="ts" x="200" y="38" text-anchor="middle">dashed = intended path · red = actual path</text>
<text class="tb" x="200" y="282" text-anchor="middle">SH: deflected to the LEFT</text>
<text class="tb" x="200" y="64" text-anchor="middle">N</text>
<text class="tb" x="200" y="244" text-anchor="middle">S</text>
<text class="ts" x="140" y="146" text-anchor="middle">Equator</text>
<text class="ts" x="306" y="146">no deflection</text>
<text class="ts" x="306" y="160">at the equator</text>
<text class="ts" x="20" y="96">strongest</text>
<text class="ts" x="20" y="108">near poles</text>
</svg>`,
      caption: {
        en: `Because the Earth rotates, freely moving air (and water) is deflected to the right of its path in the northern hemisphere and to the left in the southern hemisphere (Ferrel's law). The Coriolis force is zero at the equator and greatest at the poles (it depends on the sine of latitude), which is why cyclones do not form within about 5° of the equator.`,
        hi: `पृथ्वी के घूर्णन के कारण स्वतंत्र रूप से चलती वायु (और जल) उत्तरी गोलार्ध (NH) में अपने मार्ग के दाईं ओर (RIGHT) और दक्षिणी गोलार्ध (SH) में बाईं ओर (LEFT) मुड़ जाती है — फ़ेरल का नियम। dashed = इच्छित मार्ग, red = वास्तविक मार्ग। कोरिऑलिस बल भूमध्य रेखा पर शून्य (no deflection) और ध्रुवों पर अधिकतम (strongest near poles) होता है (अक्षांश की साइन पर निर्भर), इसलिए भूमध्य रेखा के लगभग 5° के भीतर चक्रवात नहीं बनते।`
      }
    },
    {
      title: { en: `Land breeze and sea breeze`, hi: `स्थल समीर और समुद्र समीर` },
      svg: `<svg class="dg" viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="12" x2="200" y2="214"/>
<rect class="f8" x="8" y="170" width="92" height="22"/><rect class="f7" x="100" y="174" width="92" height="18"/>
<line class="ln" x1="170" y1="156" x2="44" y2="156" marker-end="url(#arr)"/>
<line class="ln" x1="34" y1="150" x2="34" y2="86" marker-end="url(#arr)"/>
<line class="ln" x1="44" y1="78" x2="170" y2="78" marker-end="url(#arr)"/>
<line class="ln" x1="180" y1="86" x2="180" y2="148" marker-end="url(#arr)"/>
<text class="tb" x="100" y="24" text-anchor="middle">Sea breeze (day)</text>
<circle class="F3" cx="170" cy="40" r="9"/>
<text class="tb" x="62" y="134" text-anchor="middle">L</text>
<text class="tb" x="150" y="134" text-anchor="middle">H</text>
<text class="ts" x="106" y="148" text-anchor="middle">cool sea air</text>
<text class="t" x="54" y="186" text-anchor="middle">Land</text>
<text class="t" x="146" y="188" text-anchor="middle">Sea</text>
<text class="ts" x="100" y="210" text-anchor="middle">land heats faster by day</text>
<rect class="f8" x="208" y="170" width="92" height="22"/><rect class="f7" x="300" y="174" width="92" height="18"/>
<line class="ln" x1="234" y1="156" x2="360" y2="156" marker-end="url(#arr)"/>
<line class="ln" x1="370" y1="150" x2="370" y2="86" marker-end="url(#arr)"/>
<line class="ln" x1="360" y1="78" x2="234" y2="78" marker-end="url(#arr)"/>
<line class="ln" x1="224" y1="86" x2="224" y2="148" marker-end="url(#arr)"/>
<text class="tb" x="300" y="24" text-anchor="middle">Land breeze (night)</text>
<path class="F1" d="M236,32 A10,10 0 1 0 246,48 A8,8 0 1 1 236,32 Z"/>
<text class="tb" x="254" y="134" text-anchor="middle">H</text>
<text class="tb" x="342" y="134" text-anchor="middle">L</text>
<text class="ts" x="298" y="148" text-anchor="middle">cool land air</text>
<text class="t" x="254" y="186" text-anchor="middle">Land</text>
<text class="t" x="346" y="188" text-anchor="middle">Sea</text>
<text class="ts" x="300" y="210" text-anchor="middle">land cools faster at night</text>
<text class="ts" x="200" y="228" text-anchor="middle">Air always blows from high (H) to low (L) pressure near the ground</text>
</svg>`,
      caption: {
        en: `By day the land heats faster than the sea, so air rises over the land (low pressure) and cool air blows in from the sea: sea breeze. At night the land cools faster, the sea is relatively warm (low pressure), and air blows from land to sea: land breeze. Each is a small convection cell with a return flow aloft.`,
        hi: `दिन में स्थल (Land) समुद्र (Sea) से जल्दी गर्म होता है, अतः स्थल पर वायु उठती है (L = निम्न दाब) और समुद्र से ठंडी हवा आती है — Sea breeze (समुद्र समीर)। रात में स्थल जल्दी ठंडा होता है, समुद्र अपेक्षाकृत गर्म रहता है (निम्न दाब), और हवा स्थल से समुद्र की ओर चलती है — Land breeze (स्थल समीर)। हर एक छोटा संवहन चक्र है जिसमें ऊपर उल्टी दिशा में वापसी प्रवाह होता है। H = उच्च दाब।`
      }
    },
    {
      title: { en: `Valley breeze and mountain breeze`, hi: `घाटी समीर और पर्वत समीर` },
      svg: `<svg class="dg" viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="12" x2="200" y2="230"/>
<polygon class="f8" points="14,60 54,60 95,170 105,170 146,60 186,60 186,190 14,190"/>
<polyline class="ln" points="14,60 54,60 95,170 105,170 146,60 186,60"/>
<line class="hot" x1="98" y1="146" x2="76" y2="86" marker-end="url(#arr)"/>
<line class="hot" x1="102" y1="146" x2="124" y2="86" marker-end="url(#arr)"/>
<ellipse class="f6" cx="40" cy="44" rx="20" ry="8"/><ellipse class="f6" cx="160" cy="44" rx="20" ry="8"/>
<text class="tb" x="100" y="22" text-anchor="middle">Valley breeze (day)</text>
<text class="ts" x="100" y="36" text-anchor="middle">anabatic: upslope</text>
<text class="ts" x="100" y="206" text-anchor="middle">sunny slopes heat air;</text>
<text class="ts" x="100" y="220" text-anchor="middle">it rises, clouds on peaks</text>
<polygon class="f8" points="214,60 254,60 295,170 305,170 346,60 386,60 386,190 214,190"/>
<ellipse class="f6" cx="300" cy="160" rx="18" ry="8"/>
<polyline class="ln" points="214,60 254,60 295,170 305,170 346,60 386,60"/>
<line class="cool" x1="276" y1="86" x2="296" y2="144" marker-end="url(#arr)"/>
<line class="cool" x1="324" y1="86" x2="304" y2="144" marker-end="url(#arr)"/>
<text class="tb" x="300" y="22" text-anchor="middle">Mountain breeze (night)</text>
<text class="ts" x="300" y="36" text-anchor="middle">katabatic: downslope</text>
<text class="ts" x="300" y="206" text-anchor="middle">cold dense air drains down;</text>
<text class="ts" x="300" y="220" text-anchor="middle">fog and frost in valley</text>
</svg>`,
      caption: {
        en: `By day, slopes facing the sun heat the air next to them and it flows up the valley sides (valley or anabatic breeze), often building clouds over the peaks. At night the slopes cool quickly, the chilled, dense air slides down into the valley floor (mountain or katabatic breeze), causing temperature inversion, fog and frost there.`,
        hi: `दिन में धूप वाली ढालें पास की वायु को गर्म करती हैं और वह घाटी की ढालों पर ऊपर चढ़ती है — Valley breeze (घाटी समीर, anabatic = ऊर्ध्वढाल पवन), प्रायः चोटियों पर बादल बनते हैं। रात में ढालें जल्दी ठंडी होती हैं; ठंडी, भारी वायु घाटी तल में नीचे सरकती है — Mountain breeze (पर्वत समीर, katabatic = अधोढाल पवन), जिससे वहाँ तापमान व्युत्क्रमण, कोहरा (fog) और पाला (frost) होते हैं।`
      }
    },
    {
      title: { en: `Jet stream meanders: Rossby waves (index cycle)`, hi: `जेट धारा के विसर्प: रॉस्बी तरंगें (सूचकांक चक्र)` },
      svg: `<svg class="dg" viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">
<text class="tb" x="200" y="22" text-anchor="middle">Upper westerlies, northern hemisphere (plan)</text>
<rect class="f1" x="80" y="40" width="308" height="60"/>
<path class="f4" d="M80,70 Q105.7,58 131.3,70 T182.7,70 T234,70 T285.3,70 T336.7,70 T388,70 L388,100 L80,100 Z"/>
<path class="hot" d="M80,70 Q105.7,58 131.3,70 T182.7,70 T234,70 T285.3,70 T336.7,70 T388,70" marker-end="url(#arr)"/>
<text class="ts" x="234" y="54" text-anchor="middle">Cold polar air</text>
<text class="ts" x="234" y="94" text-anchor="middle">Warm tropical air</text>
<rect class="f1" x="80" y="110" width="308" height="60"/>
<path class="f4" d="M80,140 Q105.7,104 131.3,140 T182.7,140 T234,140 T285.3,140 T336.7,140 T388,140 L388,170 L80,170 Z"/>
<path class="hot" d="M80,140 Q105.7,104 131.3,140 T182.7,140 T234,140 T285.3,140 T336.7,140 T388,140" marker-end="url(#arr)"/>
<text class="ts" x="208" y="118" text-anchor="middle">Ridge</text>
<text class="ts" x="260" y="167" text-anchor="middle">Trough</text>
<rect class="f1" x="80" y="180" width="308" height="80"/>
<path class="f4" d="M80,220 Q118.5,180 157,220 T234,220 T311,220 T388,220 L388,260 L80,260 Z"/>
<path class="hot" d="M80,220 Q118.5,180 157,220 T234,220 T311,220 T388,220" marker-end="url(#arr)"/>
<ellipse class="f1" cx="195" cy="251" rx="16" ry="6"/><ellipse class="ln" cx="195" cy="251" rx="16" ry="6"/>
<ellipse class="f4" cx="272" cy="189" rx="16" ry="6"/><ellipse class="ln" cx="272" cy="189" rx="16" ry="6"/>
<text class="tb" x="195" y="255" text-anchor="middle">L</text>
<text class="tb" x="272" y="193" text-anchor="middle">H</text>
<text class="tb" x="10" y="66">1. Zonal</text><text class="ts" x="10" y="80">high index</text>
<text class="tb" x="10" y="136">2. Waves</text><text class="ts" x="10" y="150">grow</text>
<text class="tb" x="10" y="216">3. Cut-off</text><text class="ts" x="10" y="230">low index</text>
</svg>`,
      caption: {
        en: `Seen from above, the polar-front jet and upper westerlies form long waves (Rossby waves) between cold polar air and warm tropical air. In the index cycle the flow is first nearly straight (high zonal index), then the waves grow into deep ridges (poleward bulges) and troughs (equatorward bulges), and finally break into cut-off cold lows and warm highs (low index), which bring blocking and unusual weather. Schematic.`,
        hi: `ऊपर से देखने पर ध्रुवीय-वाताग्र जेट और ऊपरी पछुआ पवनें ठंडी ध्रुवीय वायु (Cold polar air) और गर्म उष्णकटिबंधीय वायु (Warm tropical air) के बीच लंबी तरंगें (रॉस्बी तरंगें) बनाती हैं। सूचकांक चक्र में: 1. पहले प्रवाह लगभग सीधा (Zonal, उच्च सूचकांक); 2. फिर तरंगें बढ़कर गहरे Ridge (कटक, ध्रुव की ओर उभार) और Trough (गर्त, भूमध्य रेखा की ओर उभार) बनती हैं; 3. अंत में टूटकर अलग ठंडे निम्न दाब (L) और गर्म उच्च दाब (H) कोष्ठ बनते हैं (Cut-off, निम्न सूचकांक), जो अवरोधन (blocking) और असामान्य मौसम लाते हैं। योजनात्मक।`
      }
    }
  ],

  'g2-t4': [
    {
      title: { en: `Occluded fronts: cold and warm occlusion`, hi: `अधिविष्ट वाताग्र: शीत और उष्ण अधिविष्टि` },
      svg: `<svg class="dg" viewBox="0 0 400 224" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="12" x2="200" y2="218"/>
<rect class="f4" x="8" y="46" width="188" height="144"/>
<polygon class="f6" points="8,190 196,190 196,150 60,86 8,90"/>
<polygon class="F1" points="8,190 8,96 40,94 150,190"/>
<polyline class="ln" points="40,94 150,190"/><polyline class="ln" points="60,86 196,150"/>
<rect class="f8" x="8" y="190" width="188" height="6"/>
<line class="ln" x1="16" y1="176" x2="44" y2="176" marker-end="url(#arr)"/>
<text class="tb" x="100" y="22" text-anchor="middle">Cold occlusion</text>
<text class="ts" x="100" y="36" text-anchor="middle">air behind is colder</text>
<text class="ts" x="100" y="62" text-anchor="middle">Warm air lifted aloft</text>
<text class="tw" x="40" y="160" text-anchor="middle">Colder</text>
<text class="ts" x="170" y="178" text-anchor="middle">Cool air</text>
<text class="ts" x="150" y="210" text-anchor="middle">occluded front</text>
<rect class="f4" x="204" y="46" width="188" height="144"/>
<polygon class="f6" points="204,190 250,190 340,152 290,120 204,98"/>
<polygon class="F1" points="250,190 392,190 392,130"/>
<polyline class="ln" points="204,98 290,120 340,152"/><polyline class="ln" points="250,190 392,130"/>
<rect class="f8" x="204" y="190" width="188" height="6"/>
<line class="ln" x1="212" y1="176" x2="240" y2="176" marker-end="url(#arr)"/>
<text class="tb" x="300" y="22" text-anchor="middle">Warm occlusion</text>
<text class="ts" x="300" y="36" text-anchor="middle">air ahead is colder</text>
<text class="ts" x="300" y="62" text-anchor="middle">Warm air lifted aloft</text>
<text class="ts" x="250" y="150" text-anchor="middle">Cool air</text>
<text class="tw" x="360" y="180" text-anchor="middle">Colder</text>
<text class="ts" x="250" y="210" text-anchor="middle">occluded front</text>
</svg>`,
      caption: {
        en: `An occlusion forms when the faster cold front overtakes the warm front and lifts the whole warm sector off the ground. In a cold occlusion the air behind the cold front is colder than the air ahead, so it undercuts both. In a warm occlusion the air behind is less cold, so it rides up over the colder air ahead. Either way the warm air is lifted aloft and the cyclone begins to die.`,
        hi: `जब तेज़ शीत वाताग्र उष्ण वाताग्र को पकड़ लेता है और पूरा उष्ण खंड धरातल से ऊपर उठ जाता है, तब अधिविष्टि (occlusion) बनती है। Cold occlusion (शीत अधिविष्टि): शीत वाताग्र के पीछे की वायु (Colder) आगे की वायु (Cool air) से अधिक ठंडी होती है, अतः दोनों के नीचे घुसती है। Warm occlusion (उष्ण अधिविष्टि): पीछे की वायु कम ठंडी होती है, अतः आगे की अधिक ठंडी वायु के ऊपर चढ़ती है। दोनों में गर्म वायु ऊपर उठा दी जाती है (Warm air lifted aloft) और चक्रवात समाप्त होने लगता है। occluded front = अधिविष्ट वाताग्र।`
      }
    },
    {
      title: { en: `Weather-map symbols for fronts`, hi: `मौसम मानचित्र पर वाताग्रों के प्रतीक` },
      svg: `<svg class="dg" viewBox="0 0 400 214" xmlns="http://www.w3.org/2000/svg">
<text class="tt" x="200" y="22" text-anchor="middle">Weather-map symbols for fronts</text>
<line class="cool" x1="130" y1="58" x2="380" y2="58"/>
<g class="F1"><polygon points="140,58 156,58 148,44"/><polygon points="190,58 206,58 198,44"/><polygon points="240,58 256,58 248,44"/><polygon points="290,58 306,58 298,44"/><polygon points="340,58 356,58 348,44"/></g>
<text class="tb" x="14" y="56">Cold front</text><text class="ts" x="14" y="70">cold air advances</text>
<line class="hot" x1="130" y1="102" x2="380" y2="102"/>
<g class="F4"><path d="M140,102 A8,8 0 0 1 156,102 Z"/><path d="M190,102 A8,8 0 0 1 206,102 Z"/><path d="M240,102 A8,8 0 0 1 256,102 Z"/><path d="M290,102 A8,8 0 0 1 306,102 Z"/><path d="M340,102 A8,8 0 0 1 356,102 Z"/></g>
<text class="tb" x="14" y="100">Warm front</text><text class="ts" x="14" y="114">warm air advances</text>
<line class="ln" x1="130" y1="146" x2="380" y2="146"/>
<g class="F1"><polygon points="140,146 156,146 148,158"/><polygon points="240,146 256,146 248,158"/><polygon points="340,146 356,146 348,158"/></g>
<g class="F4"><path d="M190,146 A8,8 0 0 1 206,146 Z"/><path d="M290,146 A8,8 0 0 1 306,146 Z"/></g>
<text class="tb" x="14" y="144">Stationary</text><text class="ts" x="14" y="158">neither side advances</text>
<line class="ln" x1="130" y1="190" x2="380" y2="190"/>
<g class="F1"><polygon points="140,190 156,190 148,176"/><polygon points="240,190 256,190 248,176"/><polygon points="340,190 356,190 348,176"/></g>
<g class="F4"><path d="M190,190 A8,8 0 0 1 206,190 Z"/><path d="M290,190 A8,8 0 0 1 306,190 Z"/></g>
<text class="tb" x="14" y="188">Occluded</text><text class="ts" x="14" y="202">cold front caught up</text>
<text class="ts" x="386" y="40" text-anchor="end">symbols point the way the front moves ↑</text>
</svg>`,
      caption: {
        en: `On weather maps a cold front is a blue line with triangles, a warm front a red line with semicircles, both drawn on the side towards which the front is moving. A stationary front has triangles and semicircles on opposite sides. An occluded front (drawn purple on real maps) has both symbols on the same side.`,
        hi: `मौसम मानचित्र पर Cold front (शीत वाताग्र) नीली रेखा पर त्रिभुज, Warm front (उष्ण वाताग्र) लाल रेखा पर अर्धवृत्त से दिखाया जाता है; प्रतीक उसी ओर बनते हैं जिधर वाताग्र बढ़ रहा है। Stationary (स्थिर वाताग्र) में त्रिभुज और अर्धवृत्त विपरीत ओर होते हैं। Occluded (अधिविष्ट वाताग्र; वास्तविक मानचित्र पर बैंगनी) में दोनों प्रतीक एक ही ओर होते हैं।`
      }
    },
    {
      title: { en: `Frontogenesis: how a front forms`, hi: `वाताग्र-जनन: वाताग्र कैसे बनता है` },
      svg: `<svg class="dg" viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">
<line class="dash" x1="200" y1="12" x2="200" y2="216"/>
<rect class="f1" x="12" y="40" width="180" height="70"/>
<rect class="f4" x="12" y="110" width="180" height="70"/>
<g class="ln2"><line x1="12" y1="62" x2="192" y2="62"/><line x1="12" y1="86" x2="192" y2="86"/><line x1="12" y1="110" x2="192" y2="110"/><line x1="12" y1="134" x2="192" y2="134"/><line x1="12" y1="158" x2="192" y2="158"/></g>
<text class="ts" x="16" y="58">0°C</text><text class="ts" x="16" y="82">4°C</text><text class="ts" x="16" y="106">8°C</text><text class="ts" x="16" y="130">12°C</text><text class="ts" x="16" y="154">16°C</text>
<text class="tb" x="100" y="22" text-anchor="middle">1. Before</text>
<text class="ts" x="100" y="198" text-anchor="middle">isotherms far apart:</text>
<text class="ts" x="100" y="212" text-anchor="middle">gradual change</text>
<rect class="f1" x="208" y="40" width="180" height="70"/>
<rect class="f4" x="208" y="110" width="180" height="70"/>
<g class="ln2"><line x1="208" y1="98" x2="388" y2="98"/><line x1="208" y1="104" x2="388" y2="104"/><line x1="208" y1="116" x2="388" y2="116"/><line x1="208" y1="122" x2="388" y2="122"/></g>
<line class="hot" x1="208" y1="110" x2="388" y2="110"/>
<line class="cool" x1="298" y1="46" x2="298" y2="90" marker-end="url(#arr)"/>
<line class="hot" x1="298" y1="174" x2="298" y2="130" marker-end="url(#arr)"/>
<text class="tb" x="300" y="22" text-anchor="middle">2. Front formed</text>
<text class="ts" x="250" y="62" text-anchor="middle">cold air</text>
<text class="ts" x="250" y="164" text-anchor="middle">warm air</text>
<text class="ts" x="346" y="94" text-anchor="middle">Front</text>
<text class="ts" x="300" y="198" text-anchor="middle">air streams converge:</text>
<text class="ts" x="300" y="212" text-anchor="middle">isotherms crowd into a front</text>
<text class="ts" x="200" y="230" text-anchor="middle">Reverse process (front weakens) = frontolysis</text>
</svg>`,
      caption: {
        en: `Isotherm values are illustrative. Frontogenesis happens when converging winds bring cold and warm air masses together, crowding the isotherms into a narrow zone of sharp temperature change: a front. When the contrast weakens and the isotherms spread apart again, the front dies (frontolysis).`,
        hi: `समताप रेखाओं के मान उदाहरण मात्र हैं। वाताग्र-जनन (frontogenesis) तब होता है जब अभिसारी पवनें ठंडी (cold air) और गर्म (warm air) वायुराशियों को पास लाती हैं, जिससे समताप रेखाएँ (isotherms) सिमटकर तीव्र ताप-परिवर्तन की संकरी पट्टी — वाताग्र (Front) — बनाती हैं। जब अंतर घटता है और समताप रेखाएँ फिर दूर हो जाती हैं, तो वाताग्र समाप्त होता है — वाताग्र-क्षय (frontolysis)। Before = पहले, isotherms far apart = समताप रेखाएँ दूर-दूर।`
      }
    }
  ],

  'g2-t5': [
    {
      title: { en: `Tropical cyclone from above (northern hemisphere)`, hi: `ऊपर से उष्णकटिबंधीय चक्रवात (उत्तरी गोलार्ध)` },
      svg: `<svg class="dg" viewBox="0 0 400 282" xmlns="http://www.w3.org/2000/svg">
<path class="f4" d="M190,50 A100,100 0 0 1 190,250 Z"/>
<path class="f1" d="M190,50 A100,100 0 0 0 190,250 Z"/>
<g class="ln2"><path d="M282,150 L273,123 L257,101 L236,86 L213,79 L190,80 L170,88 L154,100 L144,117 L140,134 L142,150 L149,163 L158,173 L170,178 L181,179 L190,176" marker-end="url(#arr)"/><path d="M144,70 L125,91 L114,116 L112,142 L117,165 L129,185 L146,199 L165,206 L184,206 L201,201 L214,192 L222,179 L226,166 L225,154 L220,144 L213,137" marker-end="url(#arr)"/><path d="M144,230 L172,236 L199,233 L222,222 L240,205 L251,185 L254,164 L251,144 L242,127 L229,115 L214,108 L199,107 L186,111 L176,118 L170,127 L167,137" marker-end="url(#arr)"/></g>
<circle class="ln" cx="190" cy="150" r="20"/>
<circle class="f7" cx="190" cy="150" r="9"/>
<line class="hot" x1="190" y1="140" x2="190" y2="36" marker-end="url(#arr)"/>
<text class="tt" x="200" y="22" text-anchor="middle">Tropical cyclone (plan, NH)</text>
<text class="ts" x="196" y="40">track</text>
<text class="tb" x="346" y="120" text-anchor="middle">Dangerous</text>
<text class="tb" x="346" y="134" text-anchor="middle">semicircle</text>
<text class="ts" x="346" y="150" text-anchor="middle">(wind + motion</text>
<text class="ts" x="346" y="163" text-anchor="middle">add up)</text>
<text class="tb" x="46" y="120" text-anchor="middle">Navigable</text>
<text class="tb" x="46" y="134" text-anchor="middle">semicircle</text>
<text class="ts" x="46" y="150" text-anchor="middle">(weaker)</text>
<text class="ts" x="300" y="246">Eye: calm, clear</text>
<line class="ln2" x1="298" y1="242" x2="194" y2="156"/>
<text class="ts" x="16" y="246">Eyewall: strongest</text>
<text class="ts" x="16" y="258">winds, heaviest rain</text>
<line class="ln2" x1="80" y1="238" x2="176" y2="164"/>
<text class="ts" x="200" y="276" text-anchor="middle">Spiral rain bands turn anticlockwise inward (NH)</text>
</svg>`,
      caption: {
        en: `Seen from above, spiral rain bands wind anticlockwise into the cyclone in the northern hemisphere (clockwise in the southern). The calm, clear eye is ringed by the eyewall, where winds and rain are strongest. On the right-hand side of the track (NH) the cyclone's winds add to its forward motion, so this "dangerous semicircle" has the strongest winds and storm surge.`,
        hi: `ऊपर से देखने पर सर्पिल वर्षा पट्टियाँ (rain bands) उत्तरी गोलार्ध में वामावर्त (anticlockwise) अंदर की ओर घूमती हैं (दक्षिणी में दक्षिणावर्त)। शांत, साफ़ Eye (चक्षु) के चारों ओर Eyewall (चक्षु भित्ति) है जहाँ सबसे तेज़ हवाएँ और भारी वर्षा होती है। track = चक्रवात का मार्ग। उत्तरी गोलार्ध में मार्ग के दाईं ओर चक्रवात की हवाएँ उसकी आगे की गति से जुड़ जाती हैं, इसलिए यह Dangerous semicircle (खतरनाक अर्धवृत्त) सबसे तेज़ हवा और तूफ़ानी लहर वाला होता है; बाईं ओर Navigable semicircle (नौगम्य अर्धवृत्त) अपेक्षाकृत कमज़ोर है।`
      }
    },
    {
      title: { en: `Weather as a temperate cyclone passes`, hi: `शीतोष्ण चक्रवात गुजरते समय मौसम` },
      svg: `<svg class="dg" viewBox="0 0 400 252" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="8" y="40" width="384" height="160"/>
<polygon class="f1" points="8,200 120,200 100,160 70,110 8,96"/>
<polygon class="f1" points="250,200 392,200 392,110"/>
<polyline class="ln" points="8,96 70,110 100,160 120,200"/>
<line class="ln" x1="250" y1="200" x2="392" y2="110"/>
<rect class="f8" x="8" y="200" width="384" height="6"/>
<g class="f6"><ellipse cx="364" cy="62" rx="22" ry="4"/><ellipse cx="324" cy="84" rx="26" ry="6"/><ellipse cx="294" cy="112" rx="30" ry="9"/><ellipse cx="268" cy="148" rx="26" ry="14"/><rect x="96" y="70" width="34" height="90" rx="12"/><ellipse cx="113" cy="66" rx="40" ry="9"/></g>
<g class="cool"><line x1="258" y1="166" x2="254" y2="190"/><line x1="268" y1="166" x2="264" y2="190"/><line x1="278" y1="166" x2="274" y2="190"/><line x1="104" y1="164" x2="100" y2="190"/><line x1="114" y1="164" x2="110" y2="190"/><line x1="124" y1="164" x2="120" y2="190"/></g>
<text class="tt" x="200" y="24" text-anchor="middle">Cross-section through a temperate cyclone</text>
<text class="ts" x="364" y="54" text-anchor="middle">Ci</text>
<text class="ts" x="324" y="74" text-anchor="middle">Cs</text>
<text class="ts" x="294" y="98" text-anchor="middle">As</text>
<text class="ts" x="268" y="152" text-anchor="middle">Ns</text>
<text class="ts" x="113" y="70" text-anchor="middle">Cb</text>
<text class="t" x="185" y="100" text-anchor="middle">Warm sector</text>
<text class="ts" x="185" y="116" text-anchor="middle">milder, cloud breaks,</text>
<text class="ts" x="185" y="129" text-anchor="middle">drizzle possible</text>
<text class="ts" x="40" y="190" text-anchor="middle">Cold air</text>
<text class="ts" x="350" y="190" text-anchor="middle">Cold air</text>
<text class="ts" x="120" y="220" text-anchor="middle">Cold front: heavy showers</text>
<text class="ts" x="300" y="220" text-anchor="middle">Warm front: steady rain</text>
<line class="ln" x1="160" y1="240" x2="240" y2="240" marker-end="url(#arr)"/>
<text class="ts" x="154" y="244" text-anchor="end">system moves east</text>
</svg>`,
      caption: {
        en: `As a temperate cyclone moves west to east, a place first sees high cirrus (Ci), then cirrostratus (Cs), altostratus (As) and nimbostratus (Ns) with long, steady rain as the warm front passes. In the warm sector it becomes milder with broken cloud. The cold front then brings towering cumulonimbus (Cb), heavy showers, a sudden fall of temperature and clearing skies.`,
        hi: `जब शीतोष्ण चक्रवात पश्चिम से पूर्व की ओर बढ़ता है (system moves east), किसी स्थान पर पहले ऊँचे पक्षाभ (Ci = cirrus), फिर पक्षाभ-स्तरी (Cs), मध्य-स्तरी (As) और वर्षा-स्तरी (Ns) मेघ आते हैं और उष्ण वाताग्र (Warm front) के गुजरने पर लंबी, लगातार वर्षा (steady rain) होती है। Warm sector (उष्ण खंड) में मौसम नरम होता है, बादल छितराते हैं। फिर शीत वाताग्र (Cold front) ऊँचे कपासी-वर्षी (Cb) मेघ, भारी बौछारें (heavy showers), तापमान में अचानक गिरावट और फिर साफ़ आकाश लाता है। Cold air = ठंडी वायु।`
      }
    },
    {
      title: { en: `Tropical and temperate cyclones compared`, hi: `उष्णकटिबंधीय और शीतोष्ण चक्रवात की तुलना` },
      svg: `<svg class="dg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<rect class="f6" x="8" y="12" width="384" height="28"/>
<rect class="f6" x="8" y="66" width="384" height="26"/><rect class="f6" x="8" y="118" width="384" height="26"/><rect class="f6" x="8" y="170" width="384" height="26"/><rect class="f6" x="8" y="222" width="384" height="26"/>
<g class="ln2"><line x1="104" y1="12" x2="104" y2="274"/><line x1="248" y1="12" x2="248" y2="274"/><rect x="8" y="12" width="384" height="262"/></g>
<text class="tb" x="176" y="31" text-anchor="middle">Tropical</text>
<text class="tb" x="320" y="31" text-anchor="middle">Temperate</text>
<text class="tb" x="14" y="58">Latitude</text><text class="ts" x="110" y="58">~5°–30°</text><text class="ts" x="254" y="58">~35°–65°</text>
<text class="tb" x="14" y="84">Energy</text><text class="ts" x="110" y="84">latent heat of warm sea</text><text class="ts" x="254" y="84">contrast of air masses</text>
<text class="tb" x="14" y="110">Fronts</text><text class="ts" x="110" y="110">none</text><text class="ts" x="254" y="110">warm and cold fronts</text>
<text class="tb" x="14" y="136">Eye</text><text class="ts" x="110" y="136">calm eye at centre</text><text class="ts" x="254" y="136">no eye</text>
<text class="tb" x="14" y="162">Size</text><text class="ts" x="110" y="162">smaller, very intense</text><text class="ts" x="254" y="162">larger, gentler gradient</text>
<text class="tb" x="14" y="188">Winds</text><text class="ts" x="110" y="188">very strong, destructive</text><text class="ts" x="254" y="188">moderate</text>
<text class="tb" x="14" y="214">Movement</text><text class="ts" x="110" y="214">east → west (trades)</text><text class="ts" x="254" y="214">west → east (westerlies)</text>
<text class="tb" x="14" y="240">Over land</text><text class="ts" x="110" y="240">weakens fast</text><text class="ts" x="254" y="240">over land and sea</text>
<text class="tb" x="14" y="266">Season</text><text class="ts" x="110" y="266">late summer, autumn</text><text class="ts" x="254" y="266">mostly winter</text>
<text class="ts" x="200" y="292" text-anchor="middle">Tropical cyclones later recurve and may join the westerlies</text>
</svg>`,
      caption: {
        en: `Tropical cyclones are fed by the latent heat of warm oceans, have no fronts, a calm eye, very strong winds, move westward with the trades and die over land. Temperate (extra-tropical, frontal) cyclones form where cold and warm air masses meet, have warm and cold fronts, cover larger areas with gentler pressure gradients, and move eastward with the westerlies over both land and sea.`,
        hi: `Tropical (उष्णकटिबंधीय) चक्रवात गर्म महासागर की गुप्त ऊष्मा (latent heat) से ऊर्जा पाते हैं, उनमें वाताग्र (Fronts) नहीं होते, केंद्र में शांत चक्षु (Eye) होता है, हवाएँ बहुत तीव्र होती हैं, व्यापारिक पवनों के साथ पश्चिम की ओर चलते हैं और स्थल पर जल्दी कमज़ोर पड़ते हैं। Temperate (शीतोष्ण/वाताग्री) चक्रवात ठंडी व गर्म वायुराशियों के मिलन से बनते हैं, उनमें उष्ण व शीत वाताग्र होते हैं, क्षेत्र बड़ा और दाब-प्रवणता मंद होती है, और पछुआ पवनों के साथ पूर्व की ओर स्थल व समुद्र दोनों पर चलते हैं। Latitude = अक्षांश, Energy = ऊर्जा, Size = आकार, Movement = गति, Season = ऋतु।`
      }
    },
    {
      title: { en: `Regional names of tropical cyclones (schematic)`, hi: `उष्णकटिबंधीय चक्रवातों के क्षेत्रीय नाम (योजनात्मक)` },
      svg: `<svg class="dg" viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="8" y="40" width="384" height="160"/>
<rect class="f6" x="8" y="108" width="384" height="24"/>
<line class="dash" x1="8" y1="120" x2="392" y2="120"/>
<polygon class="f8" points="70,40 110,40 100,95 120,120 115,195 100,195 92,130 78,95"/>
<polygon class="f8" points="173,50 223,50 230,110 213,180 198,180 193,120 173,100"/>
<polygon class="f8" points="235,40 345,40 345,56 304,60 292,96 280,60 250,56"/>
<polygon class="f8" points="300,150 345,148 352,175 315,186 300,170"/>
<text class="tb" x="200" y="24" text-anchor="middle">Same storm, different names</text>
<text class="tb" x="40" y="80" text-anchor="middle">Hurricane</text>
<text class="ts" x="40" y="94" text-anchor="middle">NE Pacific</text>
<text class="tb" x="140" y="70" text-anchor="middle">Hurricane</text>
<text class="ts" x="140" y="84" text-anchor="middle">Atlantic,</text>
<text class="ts" x="140" y="96" text-anchor="middle">Caribbean</text>
<text class="tb" x="254" y="80" text-anchor="middle">Cyclone</text>
<text class="ts" x="254" y="93" text-anchor="middle">N Indian</text>
<text class="ts" x="254" y="104" text-anchor="middle">Ocean</text>
<text class="tb" x="360" y="80" text-anchor="middle">Typhoon</text>
<text class="ts" x="360" y="94" text-anchor="middle">NW Pacific</text>
<text class="tb" x="262" y="160" text-anchor="middle">Cyclone</text>
<text class="ts" x="262" y="174" text-anchor="middle">S Indian Ocean</text>
<text class="tb" x="326" y="142" text-anchor="middle">Willy-willy</text>
<text class="ts" x="326" y="198" text-anchor="middle">NW Australia</text>
<text class="ts" x="384" y="128" text-anchor="end">Equator</text>
<text class="ts" x="150" y="160" text-anchor="middle">very rare in</text>
<text class="ts" x="150" y="172" text-anchor="middle">S Atlantic</text>
<text class="ts" x="200" y="216" text-anchor="middle">Grey band: almost none within ~5° of the equator (Coriolis ≈ 0)</text>
</svg>`,
      caption: {
        en: `Schematic, not a true map. The same kind of storm is called a hurricane in the Atlantic, Caribbean and NE Pacific, a typhoon in the NW Pacific (China Sea, Japan), a cyclone in the Indian Ocean (Bay of Bengal, Arabian Sea) and traditionally a willy-willy off NW Australia. They are almost absent near the equator and very rare in the South Atlantic.`,
        hi: `योजनात्मक, सही मानचित्र नहीं। एक ही प्रकार के तूफ़ान को अटलांटिक, कैरिबियन और उत्तर-पूर्वी प्रशांत में Hurricane (हरिकेन), उत्तर-पश्चिमी प्रशांत (चीन सागर, जापान) में Typhoon (टाइफ़ून), हिंद महासागर (बंगाल की खाड़ी, अरब सागर) में Cyclone (चक्रवात) और उत्तर-पश्चिमी ऑस्ट्रेलिया के पास परंपरागत रूप से Willy-willy (विली-विली) कहते हैं। भूमध्य रेखा (Equator) के पास ये लगभग नहीं बनते (धूसर पट्टी) और दक्षिण अटलांटिक में बहुत दुर्लभ हैं।`
      }
    }
  ],

  'g2-t6': [
    {
      title: { en: `Seasonal shift of the ITCZ over India`, hi: `भारत पर ITCZ का मौसमी खिसकाव` },
      svg: `<svg class="dg" viewBox="0 0 400 256" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="40" y="40" width="352" height="192"/>
<polygon class="f3" points="40,40 392,40 392,90 250,90 202,132 150,90 40,90"/>
<g class="dash"><line x1="40" y1="90" x2="392" y2="90"/><line x1="40" y1="160" x2="392" y2="160"/><line x1="40" y1="195" x2="392" y2="195"/></g>
<text class="ts" x="36" y="93" text-anchor="end">20°N</text>
<text class="ts" x="36" y="163" text-anchor="end">0°</text>
<text class="ts" x="36" y="198" text-anchor="end">10°S</text>
<path class="hot" d="M40,74 Q120,64 200,76 T392,70"/>
<path class="cool" d="M40,186 Q120,196 200,188 T392,192"/>
<path class="ln" d="M110,228 Q118,170 160,140" marker-end="url(#arr)"/>
<path class="ln" d="M270,228 Q278,170 320,140" marker-end="url(#arr)"/>
<text class="tb" x="200" y="24" text-anchor="middle">ITCZ moves with the overhead Sun</text>
<text class="ts" x="300" y="62" text-anchor="middle">July ITCZ ≈ 20–25°N (monsoon trough)</text>
<text class="ts" x="204" y="110" text-anchor="middle">India</text>
<text class="ts" x="300" y="210" text-anchor="middle">January ITCZ: south of the equator</text>
<text class="ts" x="200" y="248" text-anchor="middle">SE trades cross the equator, turn right → SW monsoon</text>
</svg>`,
      caption: {
        en: `Schematic. In January the ITCZ lies south of the equator. As the overhead Sun moves north, the ITCZ shifts north and by July lies over the Ganga plain at about 20–25°N as the monsoon trough. The SE trades of the southern hemisphere are pulled across the equator and, deflected to the right by the Coriolis force, reach India as the SW monsoon.`,
        hi: `योजनात्मक। जनवरी में ITCZ (अंतर-उष्णकटिबंधीय अभिसरण क्षेत्र) भूमध्य रेखा के दक्षिण में होता है। जैसे-जैसे शिरोबिंदु सूर्य उत्तर की ओर जाता है, ITCZ भी उत्तर खिसकता है और जुलाई तक लगभग 20–25°N पर गंगा मैदान के ऊपर मानसून गर्त (monsoon trough) के रूप में होता है। दक्षिणी गोलार्ध की दक्षिण-पूर्वी व्यापारिक पवनें (SE trades) भूमध्य रेखा पार करती हैं और कोरिऑलिस बल से दाईं ओर मुड़कर दक्षिण-पश्चिमी मानसून (SW monsoon) के रूप में भारत पहुँचती हैं।`
      }
    },
    {
      title: { en: `Two branches of the SW monsoon (schematic map)`, hi: `दक्षिण-पश्चिमी मानसून की दो शाखाएँ (योजनात्मक मानचित्र)` },
      svg: `<svg class="dg" viewBox="0 0 400 290" xmlns="http://www.w3.org/2000/svg">
<rect class="f6" x="8" y="10" width="384" height="272"/>
<polygon class="f7" points="8,140 47,137 64,155 91,155 95,173 108,209 132,254 146,271 172,254 176,227 196,196 218,182 245,164 273,146 300,150 330,160 392,160 392,282 8,282"/>
<polygon class="f3" points="119,20 174,56 218,92 262,101 306,97 361,92 339,128 306,142 273,146 245,164 218,182 196,196 176,227 172,254 146,271 132,254 108,209 95,173 91,155 64,155 47,137 64,119 75,92 108,65 108,38"/>
<polygon class="ln" points="119,20 174,56 218,92 262,101 306,97 361,92 339,128 306,142 273,146 245,164 218,182 196,196 176,227 172,254 146,271 132,254 108,209 95,173 91,155 64,155 47,137 64,119 75,92 108,65 108,38"/>
<g class="cool"><line x1="16" y1="236" x2="112" y2="222" marker-end="url(#arr)"/><line x1="16" y1="200" x2="96" y2="190" marker-end="url(#arr)"/><line x1="16" y1="168" x2="82" y2="160" marker-end="url(#arr)"/><line x1="16" y1="136" x2="46" y2="128" marker-end="url(#arr)"/></g>
<path class="cool" d="M232,284 Q250,220 290,160" marker-end="url(#arr)"/>
<path class="cool" d="M292,146 Q300,118 270,114 L170,92" marker-end="url(#arr)"/>
<text class="tb" x="290" y="30" text-anchor="middle">SW monsoon: two branches</text>
<text class="ts" x="290" y="44" text-anchor="middle">(schematic)</text>
<text class="tb" x="54" y="262" text-anchor="middle">Arabian Sea</text>
<text class="tb" x="54" y="276" text-anchor="middle">branch</text>
<text class="tb" x="330" y="236" text-anchor="middle">Bay of Bengal</text>
<text class="tb" x="330" y="250" text-anchor="middle">branch</text>
<text class="ts" x="116" y="200">W. Ghats:</text>
<text class="ts" x="116" y="212">heavy rain</text>
<text class="ts" x="150" y="172">Deccan: rain</text>
<text class="ts" x="150" y="184">shadow</text>
<text class="ts" x="218" y="124">turned west</text>
<text class="ts" x="218" y="136">by Himalaya</text>
<text class="ts" x="250" y="88" text-anchor="middle">Himalaya</text>
<text class="ts" x="322" y="112" text-anchor="middle">Meghalaya</text>
</svg>`,
      caption: {
        en: `Very simplified outline. The Arabian Sea branch strikes the Western Ghats and gives heavy rain on the windward west coast, leaving the Deccan in a rain shadow; part of it moves north over Gujarat and Rajasthan with little rain. The Bay of Bengal branch reaches the North-East (Meghalaya's Mawsynram–Cherrapunji, the wettest places) and is turned west by the Himalaya along the Ganga plain, with rainfall decreasing westward.`,
        hi: `बहुत सरल रूपरेखा। Arabian Sea branch (अरब सागर शाखा) पश्चिमी घाट (W. Ghats) से टकराकर पवनाभिमुख पश्चिमी तट पर भारी वर्षा देती है और दक्कन (Deccan) वृष्टि-छाया (rain shadow) में रहता है; इसका एक भाग गुजरात-राजस्थान से कम वर्षा के साथ उत्तर बढ़ता है। Bay of Bengal branch (बंगाल की खाड़ी शाखा) उत्तर-पूर्व (मेघालय: मौसिनराम–चेरापूंजी, सबसे आर्द्र स्थान) पहुँचती है और हिमालय से पश्चिम की ओर मोड़ दी जाती है (turned west by Himalaya), गंगा मैदान में पश्चिम की ओर वर्षा घटती जाती है।`
      }
    },
    {
      title: { en: `Normal dates of the SW monsoon (IMD)`, hi: `दक्षिण-पश्चिमी मानसून की सामान्य तिथियाँ (IMD)` },
      svg: `<svg class="dg" viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
<rect class="f2" x="40" y="92" width="82" height="16"/>
<rect class="f1" x="122" y="92" width="158" height="16"/>
<rect class="f3" x="280" y="92" width="62" height="16"/>
<line class="ln" x1="40" y1="108" x2="384" y2="108"/>
<g class="ln2"><line x1="107" y1="108" x2="107" y2="114"/><line x1="175" y1="108" x2="175" y2="114"/><line x1="244" y1="108" x2="244" y2="114"/><line x1="311" y1="108" x2="311" y2="114"/></g>
<g class="F4"><circle cx="40" cy="100" r="4"/><circle cx="62" cy="100" r="4"/><circle cx="98" cy="100" r="4"/><circle cx="122" cy="100" r="4"/><circle cx="280" cy="100" r="4"/><circle cx="342" cy="100" r="4"/></g>
<text class="tt" x="200" y="22" text-anchor="middle">Normal dates of the SW monsoon (IMD)</text>
<text class="ts" x="40" y="66" text-anchor="middle">Kerala</text><text class="ts" x="40" y="79" text-anchor="middle">1 Jun</text>
<text class="ts" x="102" y="66" text-anchor="middle">Delhi</text><text class="ts" x="102" y="79" text-anchor="middle">~27 Jun</text>
<text class="ts" x="62" y="130" text-anchor="middle">Mumbai</text><text class="ts" x="62" y="143" text-anchor="middle">~11 Jun</text>
<text class="ts" x="128" y="130" text-anchor="middle">Whole India</text><text class="ts" x="128" y="143" text-anchor="middle">~8 Jul</text>
<text class="ts" x="280" y="52" text-anchor="middle">Withdrawal starts</text><text class="ts" x="280" y="66" text-anchor="middle">~17 Sep</text><text class="ts" x="280" y="79" text-anchor="middle">(W. Rajasthan)</text>
<text class="ts" x="342" y="130" text-anchor="middle">Fully withdrawn</text><text class="ts" x="342" y="143" text-anchor="middle">~15 Oct</text>
<text class="ts" x="200" y="104" text-anchor="middle">monsoon over all India</text>
<text class="tb" x="73" y="170" text-anchor="middle">Jun</text><text class="tb" x="141" y="170" text-anchor="middle">Jul</text><text class="tb" x="210" y="170" text-anchor="middle">Aug</text><text class="tb" x="278" y="170" text-anchor="middle">Sep</text><text class="tb" x="346" y="170" text-anchor="middle">Oct</text>
<text class="ts" x="200" y="194" text-anchor="middle">green = advance · blue = full monsoon · yellow = retreat</text>
</svg>`,
      caption: {
        en: `Normal dates from IMD (revised in 2020), rounded: onset over Kerala about 1 June, Mumbai about 11 June, Delhi about 27 June, whole country about 8 July. Withdrawal begins from west Rajasthan about 17 September and the monsoon leaves the whole country by about 15 October. Actual dates vary by a week or more each year.`,
        hi: `IMD की सामान्य तिथियाँ (2020 में संशोधित), लगभग: केरल में आगमन लगभग 1 जून, मुंबई लगभग 11 जून, दिल्ली लगभग 27 जून, पूरे देश में लगभग 8 जुलाई। वापसी (Withdrawal) पश्चिमी राजस्थान से लगभग 17 सितंबर को शुरू होती है और लगभग 15 अक्टूबर तक पूरे देश से मानसून लौट जाता है (Fully withdrawn)। वास्तविक तिथियाँ हर वर्ष एक सप्ताह या अधिक आगे-पीछे होती हैं। हरा = आगे बढ़ना, नीला = पूर्ण मानसून, पीला = वापसी।`
      }
    },
    {
      title: { en: `Southern Oscillation: Tahiti–Darwin seesaw`, hi: `दक्षिणी दोलन: ताहिती–डार्विन झूला` },
      svg: `<svg class="dg" viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">
<rect class="f7" x="8" y="36" width="384" height="84" rx="6"/>
<rect class="f7" x="8" y="128" width="384" height="84" rx="6"/>
<text class="tb" x="200" y="54" text-anchor="middle">Normal / La Niña: SOI positive (+)</text>
<text class="tt" x="70" y="88" text-anchor="middle">L</text>
<text class="ts" x="70" y="108" text-anchor="middle">Darwin: low, rain</text>
<text class="tt" x="330" y="88" text-anchor="middle">H</text>
<text class="ts" x="330" y="108" text-anchor="middle">Tahiti: high, dry</text>
<line class="ln" x1="290" y1="84" x2="110" y2="84" marker-end="url(#arr)"/>
<text class="ts" x="200" y="78" text-anchor="middle">strong easterly trades</text>
<text class="tb" x="200" y="146" text-anchor="middle">El Niño: SOI negative (−)</text>
<text class="tt" x="70" y="180" text-anchor="middle">H</text>
<text class="ts" x="70" y="200" text-anchor="middle">Darwin: high, drought</text>
<text class="tt" x="330" y="180" text-anchor="middle">L</text>
<text class="ts" x="330" y="200" text-anchor="middle">Tahiti: low, rain</text>
<line class="dash" x1="110" y1="176" x2="290" y2="176" marker-end="url(#arr)"/>
<text class="ts" x="200" y="170" text-anchor="middle">trades weaken or reverse</text>
<text class="ts" x="200" y="20" text-anchor="middle">West Pacific (Australia) ← → East Pacific</text>
<text class="ts" x="200" y="228" text-anchor="middle">SOI based on pressure: Tahiti minus Darwin (Walker, 1920s)</text>
</svg>`,
      caption: {
        en: `Sir Gilbert Walker found a pressure seesaw across the tropical Pacific. When pressure is high at Tahiti and low at Darwin (SOI positive), trade winds are strong (normal or La Niña). When pressure rises at Darwin and falls at Tahiti (SOI negative), trades weaken and El Niño develops; Australia and often India get less rain. ENSO = El Niño + Southern Oscillation.`,
        hi: `सर गिल्बर्ट वॉकर ने उष्णकटिबंधीय प्रशांत के आर-पार दाब का "झूला" खोजा। जब ताहिती (Tahiti) पर दाब उच्च (H) और डार्विन (Darwin) पर निम्न (L) हो (SOI धनात्मक), व्यापारिक पवनें प्रबल होती हैं (सामान्य या ला नीना)। जब डार्विन पर दाब बढ़े और ताहिती पर घटे (SOI ऋणात्मक), व्यापारिक पवनें कमज़ोर या उलटी हो जाती हैं और एल नीनो विकसित होता है; ऑस्ट्रेलिया और प्रायः भारत में वर्षा कम होती है। SOI = दक्षिणी दोलन सूचकांक; ENSO = एल नीनो + दक्षिणी दोलन।`
      }
    }
  ],

  'g2-t7': [
    {
      title: { en: `Köppen types on an ideal continent (schematic)`, hi: `आदर्श महाद्वीप पर कोपेन प्रकार (योजनात्मक)` },
      svg: `<svg class="dg" viewBox="0 0 400 340" xmlns="http://www.w3.org/2000/svg">
<g class="ln2"><line x1="40" y1="70" x2="392" y2="70"/><line x1="40" y1="130" x2="392" y2="130"/><line x1="40" y1="190" x2="392" y2="190"/><line x1="40" y1="250" x2="392" y2="250"/></g>
<rect class="f6" x="100" y="40" width="230" height="20"/>
<rect class="f5" x="96" y="60" width="230" height="20"/>
<rect class="f7" x="90" y="80" width="40" height="30"/><rect class="f5" x="130" y="80" width="190" height="30"/>
<rect class="f8" x="120" y="110" width="30" height="20"/><rect class="f3" x="150" y="110" width="90" height="20"/><rect class="f1" x="240" y="110" width="60" height="20"/>
<rect class="f4" x="120" y="130" width="80" height="20"/><rect class="f3" x="200" y="130" width="50" height="20"/><rect class="f1" x="250" y="130" width="50" height="20"/>
<rect class="f3" x="150" y="150" width="20" height="20"/><rect class="f2" x="170" y="150" width="100" height="20"/>
<rect class="F2" x="150" y="170" width="120" height="20"/><rect class="F2" x="160" y="190" width="100" height="20"/>
<rect class="f3" x="160" y="210" width="20" height="20"/><rect class="f2" x="180" y="210" width="80" height="20"/>
<rect class="f4" x="175" y="230" width="30" height="20"/><rect class="f1" x="205" y="230" width="35" height="20"/>
<rect class="f8" x="175" y="250" width="20" height="20"/><rect class="f3" x="195" y="250" width="20" height="20"/><rect class="f1" x="215" y="250" width="25" height="20"/>
<rect class="f7" x="190" y="270" width="30" height="30"/>
<text class="ts" x="36" y="73" text-anchor="end">60°N</text><text class="ts" x="36" y="133" text-anchor="end">30°N</text><text class="ts" x="36" y="193" text-anchor="end">0°</text><text class="ts" x="36" y="253" text-anchor="end">30°S</text>
<text class="tb" x="200" y="24" text-anchor="middle">Köppen types on an ideal continent</text>
<g class="ts"><text x="215" y="54" text-anchor="middle">ET (tundra)</text><text x="211" y="68" text-anchor="middle">Dfc (subarctic)</text><text x="110" y="99" text-anchor="middle">Cfb</text><text x="225" y="99" text-anchor="middle">Dfb / Dfa</text><text x="135" y="124" text-anchor="middle">Cs</text><text x="195" y="124" text-anchor="middle">BS</text><text x="270" y="124" text-anchor="middle">Cfa</text><text x="160" y="144" text-anchor="middle">BW</text><text x="225" y="144" text-anchor="middle">BS</text><text x="275" y="144" text-anchor="middle">Cfa</text><text x="220" y="164" text-anchor="middle">Aw</text><text x="220" y="223" text-anchor="middle">Aw</text><text x="190" y="244" text-anchor="middle">BW</text><text x="222" y="244" text-anchor="middle">Cfa</text><text x="185" y="264" text-anchor="middle">Cs</text><text x="227" y="264" text-anchor="middle">Cfa</text><text x="205" y="290" text-anchor="middle">Cfb</text></g>
<text class="tw" x="210" y="194" text-anchor="middle">Af</text>
<text class="ts" x="200" y="318" text-anchor="middle">West coasts: Cs then Cfb poleward · East coasts: Cfa</text>
<text class="ts" x="200" y="332" text-anchor="middle">Deserts (BW) on west sides of 15–30° · D only in the north</text>
</svg>`,
      caption: {
        en: `Schematic, simplified from the classic Köppen “ideal continent”. Af straddles the equator with Aw on either side. Hot deserts (BW) and steppes (BS) lie on the western and interior sides of the subtropics. West coasts have Mediterranean Cs, then marine west-coast Cfb farther poleward; east coasts have humid subtropical Cfa. Snow climates (D) occur only in the northern hemisphere, because the southern continents are narrow at those latitudes; tundra (ET) lies on the Arctic fringe.`,
        hi: `योजनात्मक, कोपेन के प्रसिद्ध "आदर्श महाद्वीप" का सरल रूप। Af (उष्ण आर्द्र वर्षावन) भूमध्य रेखा पर, दोनों ओर Aw (सवाना)। उपोष्ण क्षेत्र के पश्चिमी व भीतरी भागों में गर्म मरुस्थल (BW) और स्टेपी (BS)। पश्चिमी तटों पर भूमध्यसागरीय Cs, उससे ध्रुव की ओर पश्चिमी यूरोपीय Cfb; पूर्वी तटों पर आर्द्र उपोष्ण Cfa। हिम जलवायु (D: Dfa, Dfb, Dfc) केवल उत्तरी गोलार्ध में, क्योंकि दक्षिणी महाद्वीप उन अक्षांशों पर संकरे हैं; आर्कटिक किनारे पर टुंड्रा (ET)।`
      }
    },
    {
      title: { en: `Thornthwaite water balance (schematic)`, hi: `थॉर्नथ्वेट जल-संतुलन (योजनात्मक)` },
      svg: `<svg class="dg" viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg">
<polygon class="f1" points="50,130 80,140 110,135 140,140 150,136.7 140,150 110,180 80,195 50,200"/>
<polygon class="f3" points="150,136.7 170,130 200,135 227,144 227,66.5 200,80 170,110"/>
<polygon class="f4" points="227,144 230,145 260,150 290,140 302,136 290,120 260,85 230,65 227,66.5"/>
<polygon class="f2" points="302,136 320,130 350,125 370,125 370,194.7 350,188 320,160"/>
<polygon class="f1" points="370,125 380,125 380,198 370,194.7"/>
<line class="ln" x1="46" y1="200" x2="386" y2="200"/>
<line class="ln" x1="46" y1="200" x2="46" y2="44" marker-end="url(#arr)"/>
<path class="cool" d="M50,130 L80,140 L110,135 L140,140 L170,130 L200,135 L230,145 L260,150 L290,140 L320,130 L350,125 L380,125"/>
<path class="hot" d="M50,200 L80,195 L110,180 L140,150 L170,110 L200,80 L230,65 L260,85 L290,120 L320,160 L350,188 L380,198"/>
<line class="dash" x1="227" y1="60" x2="227" y2="200"/>
<text class="tt" x="200" y="22" text-anchor="middle">Thornthwaite water balance</text>
<text class="ts" x="50" y="40">mm</text>
<text class="tb" x="80" y="160" text-anchor="middle">Surplus</text>
<text class="ts" x="80" y="173" text-anchor="middle">(P &gt; PE)</text>
<text class="ts" x="206" y="104" text-anchor="middle">soil</text>
<text class="ts" x="206" y="116" text-anchor="middle">moisture</text>
<text class="ts" x="206" y="128" text-anchor="middle">use</text>
<text class="tb" x="262" y="116" text-anchor="middle">Deficit</text>
<text class="ts" x="345" y="150" text-anchor="middle">Recharge</text>
<g class="ts"><text x="50" y="216" text-anchor="middle">J</text><text x="80" y="216" text-anchor="middle">F</text><text x="110" y="216" text-anchor="middle">M</text><text x="140" y="216" text-anchor="middle">A</text><text x="170" y="216" text-anchor="middle">M</text><text x="200" y="216" text-anchor="middle">J</text><text x="230" y="216" text-anchor="middle">J</text><text x="260" y="216" text-anchor="middle">A</text><text x="290" y="216" text-anchor="middle">S</text><text x="320" y="216" text-anchor="middle">O</text><text x="350" y="216" text-anchor="middle">N</text><text x="380" y="216" text-anchor="middle">D</text></g>
<line class="cool" x1="70" y1="240" x2="92" y2="240"/><text class="ts" x="98" y="244">P = precipitation</text>
<line class="hot" x1="200" y1="240" x2="222" y2="240"/><text class="ts" x="228" y="244">PE = potential</text>
<text class="ts" x="228" y="256">evapotranspiration</text>
</svg>`,
      caption: {
        en: `Schematic mid-latitude station (values illustrative). In winter precipitation (P) exceeds potential evapotranspiration (PE), so the soil is full and the extra water is a surplus (runoff). In late spring PE rises above P and plants draw on stored soil moisture; when this store is used up a water deficit follows. In autumn P exceeds PE again and first recharges the soil before a new surplus begins.`,
        hi: `योजनात्मक मध्य-अक्षांशीय स्टेशन (मान उदाहरण हेतु)। शीत ऋतु में वर्षा (P) संभाव्य वाष्पोत्सर्जन (PE) से अधिक होती है, मिट्टी भरी रहती है और अतिरिक्त जल अधिशेष (Surplus, अपवाह) बनता है। वसंत के अंत में PE, P से अधिक हो जाता है और पौधे मिट्टी में संचित नमी का उपयोग करते हैं (Soil-moisture use); यह भंडार समाप्त होने पर जल की कमी (Deficit) होती है। शरद में P फिर PE से अधिक होता है और पहले मिट्टी की नमी पुनः भरता है (Recharge), फिर नया अधिशेष शुरू होता है।`
      }
    },
    {
      title: { en: `Thornthwaite moisture index scale (1948)`, hi: `थॉर्नथ्वेट आर्द्रता सूचकांक पैमाना (1948)` },
      svg: `<svg class="dg" viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="20" y="84" width="40" height="40"/>
<rect class="f8" x="60" y="84" width="40" height="40"/>
<rect class="f3" x="100" y="84" width="40" height="40"/>
<rect class="f6" x="140" y="84" width="40" height="40"/>
<rect class="f2" x="180" y="84" width="40" height="40"/><rect class="f2" x="220" y="84" width="40" height="40"/><rect class="f2" x="260" y="84" width="40" height="40"/><rect class="f2" x="300" y="84" width="40" height="40"/>
<rect class="F2" x="340" y="84" width="44" height="40"/>
<g class="ln2"><rect x="20" y="84" width="364" height="40"/><line x1="60" y1="84" x2="60" y2="124"/><line x1="100" y1="84" x2="100" y2="124"/><line x1="140" y1="84" x2="140" y2="124"/><line x1="180" y1="84" x2="180" y2="124"/><line x1="220" y1="84" x2="220" y2="124"/><line x1="260" y1="84" x2="260" y2="124"/><line x1="300" y1="84" x2="300" y2="124"/><line x1="340" y1="84" x2="340" y2="124"/></g>
<g class="tb"><text x="40" y="108" text-anchor="middle">E</text><text x="80" y="108" text-anchor="middle">D</text><text x="120" y="108" text-anchor="middle">C1</text><text x="160" y="108" text-anchor="middle">C2</text><text x="200" y="108" text-anchor="middle">B1</text><text x="240" y="108" text-anchor="middle">B2</text><text x="280" y="108" text-anchor="middle">B3</text><text x="320" y="108" text-anchor="middle">B4</text></g>
<text class="tw" x="362" y="108" text-anchor="middle">A</text>
<g class="ts"><text x="20" y="140" text-anchor="middle">−60</text><text x="60" y="140" text-anchor="middle">−40</text><text x="100" y="140" text-anchor="middle">−20</text><text x="140" y="140" text-anchor="middle">0</text><text x="180" y="140" text-anchor="middle">20</text><text x="220" y="140" text-anchor="middle">40</text><text x="260" y="140" text-anchor="middle">60</text><text x="300" y="140" text-anchor="middle">80</text><text x="340" y="140" text-anchor="middle">100</text></g>
<g class="ts"><text x="40" y="74" text-anchor="middle">Arid</text><text x="80" y="58" text-anchor="middle">Semi-arid</text><text x="120" y="74" text-anchor="middle">Dry subhumid</text><text x="168" y="58" text-anchor="middle">Moist subhumid</text><text x="260" y="74" text-anchor="middle">Humid</text><text x="362" y="58" text-anchor="middle">Perhumid</text></g>
<line class="ln2" x1="182" y1="78" x2="338" y2="78"/>
<text class="tt" x="200" y="24" text-anchor="middle">Moisture index (Im) and climate types</text>
<text class="ts" x="200" y="160" text-anchor="middle">Im = Ih − 0.6 Ia (humidity index minus 0.6 × aridity index)</text>
<line class="ln" x1="30" y1="178" x2="374" y2="178" marker-end="url(#arr)"/>
<text class="ts" x="30" y="196">drier</text><text class="ts" x="374" y="196" text-anchor="end">wetter</text>
<text class="ts" x="200" y="196" text-anchor="middle">C1 and drier: water deficit</text>
</svg>`,
      caption: {
        en: `Thornthwaite's 1948 scheme uses a moisture index (Im) calculated from the water balance: humidity index minus 0.6 times the aridity index. Boundaries: A perhumid 100 and above; B4 to B1 humid (80–100, 60–80, 40–60, 20–40); C2 moist subhumid 0 to 20; C1 dry subhumid −20 to 0; D semi-arid −40 to −20; E arid −60 to −40. (The later 1955 revision rescaled the dry classes.)`,
        hi: `थॉर्नथ्वेट की 1948 की योजना जल-संतुलन से निकाले गए आर्द्रता सूचकांक (Im) पर आधारित है: Im = आर्द्रता सूचकांक (Ih) − 0.6 × शुष्कता सूचकांक (Ia)। सीमाएँ: A अति-आर्द्र (Perhumid) 100 और अधिक; B4 से B1 आर्द्र (Humid: 80–100, 60–80, 40–60, 20–40); C2 नम उप-आर्द्र (Moist subhumid) 0 से 20; C1 शुष्क उप-आर्द्र (Dry subhumid) −20 से 0; D अर्ध-शुष्क (Semi-arid) −40 से −20; E शुष्क (Arid) −60 से −40। (बाद के 1955 के संशोधन में शुष्क वर्गों का पैमाना बदला गया।) drier = अधिक शुष्क, wetter = अधिक आर्द्र।`
      }
    }
  ],

  'g2-t8': [
    {
      title: { en: `Rising carbon dioxide: the Keeling curve`, hi: `बढ़ती कार्बन डाइऑक्साइड: कीलिंग वक्र` },
      svg: `<svg class="dg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
<line class="ln" x1="46" y1="196" x2="384" y2="196" marker-end="url(#arr)"/>
<line class="ln" x1="46" y1="196" x2="46" y2="40" marker-end="url(#arr)"/>
<g class="dash"><line x1="46" y1="166" x2="376" y2="166"/><line x1="46" y1="117" x2="376" y2="117"/><line x1="46" y1="68" x2="376" y2="68"/></g>
<text class="ts" x="42" y="169" text-anchor="end">330</text><text class="ts" x="42" y="120" text-anchor="end">370</text><text class="ts" x="42" y="71" text-anchor="end">410</text>
<text class="ts" x="50" y="40">CO₂ (ppm)</text>
<polyline class="hot" points="50,182 52,182 53,187 55,181 57,181 58,186 60,180 61,179 63,185 65,179 66,178 68,184 70,178 71,177 73,182 75,177 76,176 78,181 80,176 81,175 83,180 84,175 86,174 88,179 89,173 91,173 93,178 94,172 96,172 98,177 99,171 101,171 103,176 104,170 106,170 107,175 109,169 111,168 112,173 114,168 116,167 117,172 119,166 121,165 122,170 124,164 125,164 127,169 129,163 130,162 132,167 134,161 135,160 137,166 139,160 140,159 142,164 144,158 145,157 147,162 148,156 150,156 152,161 153,155 155,154 157,159 158,153 160,152 162,157 163,151 165,151 167,155 168,149 170,149 171,154 173,147 175,147 176,152 178,146 180,145 181,150 183,144 185,143 186,148 188,142 189,141 191,146 193,140 194,139 196,144 198,138 199,137 201,142 203,136 204,135 206,140 208,134 209,133 211,138 212,132 214,132 216,136 217,130 219,130 221,135 222,129 224,128 226,133 227,127 229,126 231,131 232,125 234,124 235,129 237,123 239,122 240,127 242,121 244,120 245,125 247,119 249,119 250,123 252,117 253,117 255,122 257,116 258,115 260,119 262,113 263,112 265,117 267,111 268,110 270,114 272,108 273,107 275,112 276,106 278,105 280,109 281,103 283,102 285,107 286,101 288,100 290,105 291,98 293,97 295,102 296,96 298,95 299,100 301,93 303,92 304,97 306,91 308,90 309,94 311,88 313,87 314,91 316,85 317,84 319,88 321,82 322,81 324,86 326,79 327,78 329,83 331,76 332,75 334,80 336,73 337,72 339,77 340,70 342,69 344,74 345,67 347,66 349,71 350,64 352,63 354,68 355,61 357,61 359,65 360,59 362,58 363,63 365,57 367,56 368,61 370,55"/>
<g class="ts"><text x="50" y="210" text-anchor="middle">1958</text><text x="128" y="210" text-anchor="middle">1975</text><text x="226" y="210" text-anchor="middle">1995</text><text x="325" y="210" text-anchor="middle">2015</text></g>
<text class="tt" x="210" y="22" text-anchor="middle">CO₂ at Mauna Loa, Hawaii</text>
<text class="ts" x="60" y="150">~315 ppm (1958)</text>
<text class="ts" x="300" y="48">~420 ppm</text>
<text class="ts" x="300" y="60">(2023)</text>
<text class="ts" x="130" y="92" text-anchor="middle">yearly zig-zag: plants take</text>
<text class="ts" x="130" y="104" text-anchor="middle">up CO₂ in NH summer</text>
<text class="ts" x="200" y="230" text-anchor="middle">Pre-industrial level was about 280 ppm (off this scale)</text>
</svg>`,
      caption: {
        en: `Charles Keeling began measuring CO₂ at Mauna Loa in 1958 (about 315 ppm). The level has risen every year, to about 420 ppm by 2023, and the rise is speeding up. The small yearly zig-zag happens because northern-hemisphere plants absorb CO₂ in summer and release it in winter. The curve is drawn from rounded values.`,
        hi: `चार्ल्स कीलिंग ने 1958 में मौना लोआ (हवाई) पर CO₂ मापना शुरू किया (लगभग 315 ppm)। तब से स्तर हर वर्ष बढ़ा है — 2023 तक लगभग 420 ppm — और वृद्धि तेज़ हो रही है। हर वर्ष का छोटा टेढ़ा-मेढ़ा उतार-चढ़ाव (zig-zag) इसलिए है कि उत्तरी गोलार्ध के पौधे गर्मियों में CO₂ सोखते और सर्दियों में छोड़ते हैं। औद्योगिक युग से पहले स्तर लगभग 280 ppm था। वक्र गोल-मोल मानों से बनाया गया है।`
      }
    },
    {
      title: { en: `Share of greenhouse-gas emissions (IPCC AR5, 2010)`, hi: `ग्रीनहाउस गैस उत्सर्जन में हिस्सा (IPCC AR5, 2010)` },
      svg: `<svg class="dg" viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">
<rect class="F4" x="20" y="60" width="234" height="40"/>
<rect class="f4" x="254" y="60" width="40" height="40"/>
<rect class="F3" x="294" y="60" width="58" height="40"/>
<rect class="F1" x="352" y="60" width="22" height="40"/>
<rect class="F2" x="374" y="60" width="7" height="40"/>
<rect class="ln" x="20" y="60" width="361" height="40"/>
<text class="tt" x="200" y="24" text-anchor="middle">Greenhouse-gas emissions (CO₂-equivalent)</text>
<text class="ts" x="200" y="44" text-anchor="middle">share in 2010, IPCC AR5 (rounded)</text>
<text class="tw" x="137" y="84" text-anchor="middle">CO₂ fossil fuel + industry 65%</text>
<text class="ts" x="274" y="118" text-anchor="middle">CO₂ land</text>
<text class="ts" x="274" y="130" text-anchor="middle">use 11%</text>
<text class="tw" x="323" y="84" text-anchor="middle">CH₄</text>
<text class="ts" x="323" y="118" text-anchor="middle">16%</text>
<text class="ts" x="363" y="118" text-anchor="middle">N₂O</text>
<text class="ts" x="363" y="130" text-anchor="middle">6%</text>
<text class="ts" x="384" y="146" text-anchor="end">F-gases 2%</text>
<line class="ln2" x1="377" y1="102" x2="377" y2="136"/>
<rect class="f6" x="20" y="160" width="360" height="66" rx="6"/>
<text class="tb" x="34" y="180">Global warming potential (100 yr)</text>
<text class="t" x="34" y="200">CO₂ = 1 · CH₄ ≈ 28 · N₂O ≈ 265</text>
<text class="ts" x="34" y="217">F-gases: hundreds to thousands (SF₆ highest)</text>
</svg>`,
      caption: {
        en: `Shares of global emissions in 2010 weighted by warming effect (IPCC AR5, rounded): CO₂ from fossil fuels and industry about 65%, CO₂ from forestry and land use about 11%, methane about 16%, nitrous oxide about 6%, fluorinated gases about 2%. Per kilogram, methane traps about 28 times and nitrous oxide about 265 times as much heat as CO₂ over 100 years (AR5 values).`,
        hi: `तापन प्रभाव से भारित 2010 के वैश्विक उत्सर्जन में हिस्सा (IPCC AR5, गोल-मोल): जीवाश्म ईंधन व उद्योग से CO₂ लगभग 65%, वन व भूमि-उपयोग (land use) से CO₂ लगभग 11%, मीथेन (CH₄) लगभग 16%, नाइट्रस ऑक्साइड (N₂O) लगभग 6%, फ्लोरीनयुक्त गैसें (F-gases) लगभग 2%। प्रति किलोग्राम, 100 वर्षों में मीथेन CO₂ से लगभग 28 गुना और नाइट्रस ऑक्साइड लगभग 265 गुना अधिक ऊष्मा रोकती है — इसे वैश्विक तापन क्षमता (GWP) कहते हैं (AR5 मान)।`
      }
    },
    {
      title: { en: `Ice–albedo feedback (positive feedback)`, hi: `हिम–ऐल्बीडो पुनर्भरण (धनात्मक फ़ीडबैक)` },
      svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<rect class="f4" x="140" y="34" width="120" height="36" rx="8"/>
<rect class="f1" x="270" y="106" width="120" height="40" rx="8"/>
<rect class="f7" x="140" y="180" width="120" height="40" rx="8"/>
<rect class="f3" x="10" y="106" width="120" height="40" rx="8"/>
<text class="tb" x="200" y="57" text-anchor="middle">Warming</text>
<text class="tb" x="330" y="123" text-anchor="middle">Snow and ice</text>
<text class="tb" x="330" y="138" text-anchor="middle">melt</text>
<text class="tb" x="200" y="197" text-anchor="middle">Darker sea, land</text>
<text class="ts" x="200" y="211" text-anchor="middle">lower albedo</text>
<text class="tb" x="70" y="123" text-anchor="middle">More sunlight</text>
<text class="tb" x="70" y="138" text-anchor="middle">absorbed</text>
<path class="hot" d="M262,56 Q320,64 328,102" marker-end="url(#arr)"/>
<path class="hot" d="M328,150 Q320,192 264,200" marker-end="url(#arr)"/>
<path class="hot" d="M138,200 Q80,192 72,150" marker-end="url(#arr)"/>
<path class="hot" d="M72,102 Q80,64 136,56" marker-end="url(#arr)"/>
<text class="tt" x="200" y="130" text-anchor="middle">+</text>
<text class="ts" x="200" y="148" text-anchor="middle">self-reinforcing</text>
<text class="ts" x="200" y="242" text-anchor="middle">Fresh snow reflects most sunlight; open ocean absorbs most</text>
<text class="tb" x="200" y="22" text-anchor="middle">Ice–albedo feedback</text>
</svg>`,
      caption: {
        en: `A positive (self-reinforcing) feedback. Warming melts bright snow and sea ice, exposing darker ocean and land with a lower albedo. These absorb more sunlight, which causes more warming and more melting. This is a major reason why the Arctic is warming several times faster than the global average.`,
        hi: `धनात्मक (स्व-प्रबलक) फ़ीडबैक। तापन (Warming) चमकीली बर्फ़ और समुद्री हिम को पिघलाता है (Snow and ice melt), जिससे कम ऐल्बीडो (परावर्तकता) वाला गहरा समुद्र और स्थल (Darker sea, land) खुल जाता है। ये अधिक धूप सोखते हैं (More sunlight absorbed), जिससे और तापन व और पिघलन होता है। यही एक बड़ा कारण है कि आर्कटिक वैश्विक औसत से कई गुना तेज़ी से गर्म हो रहा है। ताज़ा हिम अधिकांश धूप लौटाता है, खुला समुद्र अधिकांश सोख लेता है।`
      }
    },
    {
      title: { en: `How CFCs destroy ozone`, hi: `CFC ओज़ोन को कैसे नष्ट करते हैं` },
      svg: `<svg class="dg" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
<rect class="f5" x="8" y="30" width="384" height="140" rx="6"/>
<rect class="f2" x="8" y="210" width="384" height="14"/>
<text class="tb" x="20" y="48">Stratosphere (ozone layer)</text>
<line class="ln" x1="60" y1="206" x2="60" y2="120" marker-end="url(#arr)"/>
<text class="ts" x="68" y="196">CFCs from sprays,</text>
<text class="ts" x="68" y="208">fridges, ACs rise</text>
<text class="t" x="60" y="110" text-anchor="middle">CFC</text>
<line class="ln" x1="80" y1="106" x2="120" y2="106" marker-end="url(#arr)"/>
<text class="ts" x="100" y="98" text-anchor="middle">UV</text>
<text class="tb" x="140" y="110" text-anchor="middle">Cl</text>
<rect class="f3" x="170" y="64" width="200" height="28" rx="6"/>
<text class="t" x="270" y="83" text-anchor="middle">Cl + O₃ → ClO + O₂</text>
<rect class="f3" x="170" y="112" width="200" height="28" rx="6"/>
<text class="t" x="270" y="131" text-anchor="middle">ClO + O → Cl + O₂</text>
<path class="ln" d="M150,100 Q160,80 168,78" marker-end="url(#arr)"/>
<path class="hot" d="M372,128 Q392,104 372,80" marker-end="url(#arr)"/>
<text class="ts" x="270" y="158" text-anchor="middle">Cl is set free again → repeats</text>
<text class="ts" x="270" y="186" text-anchor="middle">one Cl atom can destroy</text>
<text class="ts" x="270" y="198" text-anchor="middle">thousands of O₃ molecules</text>
<text class="tt" x="200" y="20" text-anchor="middle">Chlorine chain reaction</text>
<text class="ts" x="200" y="242" text-anchor="middle">Antarctic ozone hole: spring (Sep–Oct), polar stratospheric clouds</text>
</svg>`,
      caption: {
        en: `CFCs are stable near the ground but slowly reach the stratosphere, where ultraviolet light breaks them and releases chlorine (Cl). A chlorine atom breaks an ozone molecule, and the ClO formed reacts with free oxygen to release the Cl again, so one atom can destroy thousands of ozone molecules. Over Antarctica, cold polar stratospheric clouds speed this up each spring (September–October). The Montreal Protocol (1987) phased out CFCs.`,
        hi: `CFC धरातल के पास स्थिर रहते हैं पर धीरे-धीरे समतापमंडल (Stratosphere) तक पहुँचते हैं, जहाँ पराबैंगनी (UV) प्रकाश उन्हें तोड़कर क्लोरीन (Cl) मुक्त करता है। एक क्लोरीन परमाणु ओज़ोन (O₃) अणु तोड़ता है; बना ClO मुक्त ऑक्सीजन से क्रिया करके Cl को फिर मुक्त कर देता है (repeats), अतः एक परमाणु हज़ारों ओज़ोन अणु नष्ट कर सकता है। अंटार्कटिका पर ठंडे ध्रुवीय समतापमंडलीय मेघ हर वसंत (सितंबर–अक्टूबर) इसे तेज़ करते हैं — ओज़ोन छिद्र। मॉन्ट्रियल प्रोटोकॉल (1987) ने CFC को चरणबद्ध रूप से समाप्त किया। sprays, fridges, ACs = स्प्रे, फ्रिज, एसी।`
      }
    }
  ]
});
