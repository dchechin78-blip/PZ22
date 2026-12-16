window.ALOG = window.ALOG || {};
window.ALOG.ART = window.ALOG.ART || {};

window.ALOG.ART.minecraft = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="mc-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3d1408"/>
  <stop offset="0.3" stop-color="#b91c1c"/>
  <stop offset="0.6" stop-color="#f97316"/>
  <stop offset="0.85" stop-color="#fbbf24"/>
  <stop offset="1" stop-color="#fff5b0"/>
</linearGradient>
</defs>
<rect width="800" height="480" fill="url(#mc-sky)"/>
<circle cx="400" cy="300" r="70" fill="#fff5b0"/>
<circle cx="400" cy="300" r="100" fill="#fbbf24" opacity="0.4"/>
<!-- облака блочные -->
<g fill="#fff5b0" opacity="0.7">
<rect x="120" y="80" width="60" height="24"/>
<rect x="180" y="80" width="40" height="24"/>
<rect x="140" y="104" width="60" height="20"/>
<rect x="500" y="60" width="80" height="24"/>
<rect x="580" y="60" width="40" height="24"/>
<rect x="520" y="84" width="80" height="20"/>
</g>
<!-- горы блочные -->
<path d="M0 280 L60 280 L60 240 L100 240 L100 220 L140 220 L140 240 L200 240 L200 280 L260 280 L260 240 L300 240 L300 200 L340 200 L340 240 L400 240 L400 280 L460 280 L460 220 L500 220 L500 200 L540 200 L540 220 L600 220 L600 240 L640 240 L640 280 L700 280 L700 220 L740 220 L740 260 L800 260 L800 340 L0 340 Z" fill="#7f2d12"/>
<path d="M0 300 L60 300 L60 270 L100 270 L100 300 L200 300 L200 280 L260 280 L260 300 L400 300 L400 280 L460 280 L460 300 L600 300 L600 270 L640 270 L640 300 L800 300 L800 340 L0 340 Z" fill="#3d1408"/>
<!-- земля -->
<path d="M0 340 L800 340 L800 480 L0 480 Z" fill="#3d2817"/>
<rect y="340" width="800" height="20" fill="#7f2d12"/>
<rect y="340" width="800" height="6" fill="#a8907c"/>
<!-- деревья блочные -->
<g>
<rect x="110" y="280" width="16" height="60" fill="#3d2817"/>
<rect x="80" y="240" width="76" height="50" fill="#3d1408"/>
<rect x="90" y="210" width="56" height="40" fill="#7f2d12"/>
<rect x="104" y="190" width="32" height="30" fill="#a8907c"/>
<rect x="630" y="290" width="14" height="50" fill="#3d2817"/>
<rect x="604" y="255" width="66" height="44" fill="#3d1408"/>
<rect x="612" y="230" width="50" height="36" fill="#7f2d12"/>
</g>
<!-- ручей -->
<path d="M0 410 Q200 400 300 415 Q500 430 800 410 L800 435 Q500 455 300 440 Q200 425 0 435 Z" fill="#9a3412" opacity="0.6"/>
<path d="M0 410 Q200 400 300 415 Q500 430 800 410" stroke="#fbbf24" stroke-width="2" fill="none" opacity="0.5"/>
<!-- каменные блоки -->
<rect x="240" y="435" width="42" height="30" fill="#a8907c"/>
<rect x="282" y="435" width="42" height="30" fill="#84705a"/>
<rect x="260" y="405" width="42" height="30" fill="#b8a48a"/>
<rect x="520" y="440" width="38" height="28" fill="#a8907c"/>
<rect x="558" y="440" width="38" height="28" fill="#84705a"/>
<!-- персонаж блочный -->
<g transform="translate(400 355)">
<rect x="-22" y="0" width="44" height="58" fill="#dc2626"/>
<rect x="-22" y="0" width="44" height="14" fill="#7f1d1d"/>
<rect x="-22" y="-42" width="44" height="42" fill="#f2e2cd"/>
<rect x="-22" y="-42" width="44" height="14" fill="#3d2817"/>
<rect x="-12" y="-26" width="6" height="6" fill="#0a0402"/>
<rect x="6" y="-26" width="6" height="6" fill="#0a0402"/>
<rect x="-30" y="0" width="8" height="42" fill="#f2e2cd"/>
<rect x="22" y="0" width="8" height="42" fill="#f2e2cd"/>
<rect x="-16" y="58" width="12" height="30" fill="#7f1d1d"/>
<rect x="4" y="58" width="12" height="30" fill="#7f1d1d"/>
</g>
</svg>`;

window.ALOG.ART.godofwar = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="gow-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1a0508"/>
  <stop offset="0.35" stop-color="#3d1408"/>
  <stop offset="0.6" stop-color="#7f2d12"/>
  <stop offset="0.85" stop-color="#c1440e"/>
  <stop offset="1" stop-color="#fbbf24"/>
</linearGradient>
<linearGradient id="gow-aurora" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#f97316" stop-opacity="0"/>
  <stop offset="0.4" stop-color="#f97316" stop-opacity="0.5"/>
  <stop offset="0.6" stop-color="#fbbf24" stop-opacity="0.5"/>
  <stop offset="1" stop-color="#fbbf24" stop-opacity="0"/>
</linearGradient>
<linearGradient id="gow-snow" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#f2e2cd"/>
  <stop offset="1" stop-color="#b8a48a"/>
</linearGradient>
</defs>
<rect width="800" height="480" fill="url(#gow-sky)"/>
<!-- звёзды -->
<g fill="#f2e2cd">
<circle cx="80" cy="50" r="2" opacity="0.6"/><circle cx="240" cy="80" r="1.5" opacity="0.4"/>
<circle cx="560" cy="60" r="2" opacity="0.5"/><circle cx="700" cy="110" r="1.5" opacity="0.6"/>
<circle cx="160" cy="130" r="1" opacity="0.4"/><circle cx="640" cy="40" r="1.5" opacity="0.5"/>
</g>
<!-- аврора -->
<ellipse cx="400" cy="130" rx="360" ry="70" fill="url(#gow-aurora)" opacity="0.7"/>
<ellipse cx="300" cy="110" rx="220" ry="45" fill="url(#gow-aurora)" opacity="0.5"/>
<!-- горы -->
<path d="M0 300 L120 220 L240 280 L360 200 L480 270 L600 230 L720 280 L800 240 L800 420 L0 420 Z" fill="#3d1408" opacity="0.9"/>
<path d="M0 360 L100 300 L200 350 L320 280 L440 350 L560 310 L680 360 L800 310 L800 450 L0 450 Z" fill="#1a0503"/>
<!-- снежные шапки -->
<path d="M120 220 L98 255 L120 250 L142 255 Z" fill="url(#gow-snow)" opacity="0.8"/>
<path d="M320 280 L296 320 L320 315 L344 320 Z" fill="url(#gow-snow)" opacity="0.8"/>
<path d="M560 310 L540 345 L560 340 L580 345 Z" fill="url(#gow-snow)" opacity="0.8"/>
<!-- земля -->
<path d="M0 420 Q200 405 400 415 Q600 425 800 415 L800 480 L0 480 Z" fill="#f2e2cd" opacity="0.15"/>
<!-- постамент -->
<ellipse cx="400" cy="440" rx="140" ry="22" fill="#1a0503"/>
<path d="M310 440 L330 395 L470 395 L490 440 Z" fill="#3d1408"/>
<path d="M320 405 Q360 398 400 405 L400 440 L320 440 Z" fill="#1a0503"/>
<!-- топор -->
<g transform="translate(400 355)">
<rect x="-9" y="-65" width="18" height="150" fill="#3d1408"/>
<rect x="-5" y="-65" width="10" height="150" fill="#7f2d12" opacity="0.7"/>
<g fill="#fbbf24" opacity="0.9">
<rect x="-4" y="-22" width="8" height="6"/><rect x="-4" y="0" width="8" height="6"/><rect x="-4" y="22" width="8" height="6"/>
</g>
<path d="M-9 -65 L-65 -85 L-82 -65 L-68 -45 L-9 -45 Z" fill="#a8907c"/>
<path d="M9 -65 L65 -85 L82 -65 L68 -45 L9 -45 Z" fill="#a8907c"/>
<path d="M-82 -65 L-68 -45 L-65 -48 L-77 -65 Z" fill="#f2e2cd"/>
<path d="M82 -65 L68 -45 L65 -48 L77 -65 Z" fill="#f2e2cd"/>
<g fill="#fbbf24" opacity="0.9">
<rect x="-55" y="-70" width="6" height="18"/><rect x="49" y="-70" width="6" height="18"/>
</g>
<rect x="-11" y="-70" width="22" height="6" fill="#1a0503"/>
</g>
<!-- снег -->
<g fill="#f2e2cd">
<circle cx="120" cy="360" r="3" opacity="0.8"/><circle cx="200" cy="320" r="2" opacity="0.6"/>
<circle cx="580" cy="340" r="3" opacity="0.7"/><circle cx="680" cy="380" r="2" opacity="0.6"/>
<circle cx="300" cy="460" r="2.5" opacity="0.7"/><circle cx="500" cy="450" r="2" opacity="0.5"/>
<circle cx="160" cy="410" r="2" opacity="0.6"/><circle cx="640" cy="430" r="2.5" opacity="0.7"/>
</g>
</svg>`;

window.ALOG.ART.re4 = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="re-bg" cx="0.55" cy="0.35" r="0.8">
  <stop offset="0" stop-color="#dc2626"/>
  <stop offset="0.3" stop-color="#7f1d1d"/>
  <stop offset="0.65" stop-color="#3d0806"/>
  <stop offset="1" stop-color="#0a0203"/>
</radialGradient>
<radialGradient id="re-moon" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.3" stop-color="#fbbf24"/>
  <stop offset="0.7" stop-color="#dc2626"/>
  <stop offset="1" stop-color="#7f1d1d" stop-opacity="0"/>
</radialGradient>
<linearGradient id="re-fog" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#7f1d1d" stop-opacity="0"/>
  <stop offset="1" stop-color="#7f1d1d" stop-opacity="0.4"/>
</linearGradient>
</defs>
<rect width="800" height="480" fill="url(#re-bg)"/>
<circle cx="520" cy="150" r="150" fill="url(#re-moon)" opacity="0.5"/>
<circle cx="520" cy="150" r="48" fill="#fff5b0"/>
<circle cx="508" cy="142" r="7" fill="#7f1d1d" opacity="0.4"/>
<circle cx="532" cy="158" r="5" fill="#7f1d1d" opacity="0.3"/>
<!-- деревья -->
<g fill="#0a0203">
<path d="M60 400 L80 300 L100 400 Z"/>
<path d="M120 400 L135 320 L150 400 Z"/>
<path d="M180 400 L195 310 L210 400 Z"/>
<path d="M620 400 L640 320 L660 400 Z"/>
<path d="M680 400 L700 290 L720 400 Z"/>
<path d="M740 400 L758 330 L776 400 Z"/>
</g>
<!-- дом -->
<g transform="translate(280 240)">
<path d="M0 140 L0 30 L40 0 L80 30 L80 140 Z" fill="#0a0203"/>
<path d="M-15 30 L40 -15 L95 30 Z" fill="#1a0605"/>
<rect x="30" y="60" width="26" height="26" fill="#fbbf24" opacity="0.9"/>
<rect x="30" y="60" width="26" height="26" fill="none" stroke="#0a0203" stroke-width="2"/>
<line x1="43" y1="60" x2="43" y2="86" stroke="#0a0203" stroke-width="2"/>
<line x1="30" y1="73" x2="56" y2="73" stroke="#0a0203" stroke-width="2"/>
<rect x="0" y="100" width="20" height="40" fill="#1a0605"/>
<circle cx="15" cy="120" r="1.5" fill="#fbbf24"/>
</g>
<!-- кривое дерево -->
<g stroke="#050101" stroke-width="10" fill="none">
<path d="M100 480 Q115 380 130 320 Q145 260 110 220"/>
<path d="M130 320 Q95 295 70 265"/>
<path d="M120 340 Q155 310 165 270"/>
<path d="M130 380 Q110 365 85 355"/>
</g>
<!-- фонарь -->
<g transform="translate(680 340)">
<rect x="-4" y="0" width="8" height="90" fill="#1a0605"/>
<path d="M-20 0 L-16 -20 L16 -20 L20 0 Z" fill="#1a0605"/>
<rect x="-14" y="-18" width="28" height="18" fill="#fbbf24" opacity="0.85"/>
<rect x="-14" y="-18" width="28" height="18" fill="none" stroke="#0a0203" stroke-width="1"/>
<circle cx="0" cy="-9" r="20" fill="#fbbf24" opacity="0.35"/>
</g>
<!-- вороны -->
<g fill="#050101">
<path d="M560 200 L568 194 L576 200 L568 206 Z"/>
<path d="M610 180 L616 174 L622 180 L616 186 Z"/>
<path d="M500 260 Q488 250 480 260 Q488 254 496 260 Q504 252 514 260 Q506 256 500 260 Z"/>
</g>
<!-- туман -->
<rect y="320" width="800" height="160" fill="url(#re-fog)"/>
<!-- земля -->
<path d="M0 430 Q200 420 400 430 Q600 440 800 430 L800 480 L0 480 Z" fill="#0a0203"/>
<!-- пятна -->
<ellipse cx="300" cy="460" rx="60" ry="8" fill="#7f1d1d" opacity="0.35"/>
<ellipse cx="600" cy="456" rx="40" ry="6" fill="#7f1d1d" opacity="0.3"/>
</svg>`;

window.ALOG.ART.hollowknight = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="hk-bg" cx="0.5" cy="0.5" r="1">
  <stop offset="0" stop-color="#3d0806"/>
  <stop offset="0.5" stop-color="#1a0508"/>
  <stop offset="1" stop-color="#050102"/>
</radialGradient>
<radialGradient id="hk-glow" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fbbf24"/>
  <stop offset="0.4" stop-color="#f97316" stop-opacity="0.7"/>
  <stop offset="1" stop-color="#dc2626" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="800" height="480" fill="url(#hk-bg)"/>
<!-- сталактиты -->
<g fill="#050102">
<path d="M40 0 L52 80 L64 0 Z"/>
<path d="M120 0 L127 50 L134 0 Z"/>
<path d="M200 0 L214 110 L228 0 Z"/>
<path d="M300 0 L306 40 L312 0 Z"/>
<path d="M440 0 L456 90 L472 0 Z"/>
<path d="M560 0 L566 60 L572 0 Z"/>
<path d="M660 0 L674 100 L688 0 Z"/>
<path d="M760 0 L766 50 L772 0 Z"/>
</g>
<!-- большой светящийся гриб по центру -->
<g transform="translate(400 340)">
<circle cx="0" cy="0" r="180" fill="url(#hk-glow)" opacity="0.4"/>
<ellipse cx="0" cy="-80" rx="110" ry="55" fill="#fbbf24" opacity="0.9"/>
<ellipse cx="0" cy="-80" rx="90" ry="42" fill="#fff5b0"/>
<ellipse cx="0" cy="-80" rx="60" ry="25" fill="#fff" opacity="0.7"/>
<rect x="-15" y="-30" width="30" height="150" fill="#fbbf24" opacity="0.5"/>
<rect x="-10" y="-30" width="20" height="150" fill="#fff5b0" opacity="0.4"/>
</g>
<!-- мелкие грибы -->
<g>
<ellipse cx="120" cy="380" rx="40" ry="18" fill="#f97316" opacity="0.6"/>
<ellipse cx="120" cy="380" rx="28" ry="12" fill="#fbbf24"/>
<rect x="116" y="380" width="8" height="30" fill="#fff5b0" opacity="0.4"/>
<ellipse cx="680" cy="360" rx="35" ry="16" fill="#f97316" opacity="0.5"/>
<ellipse cx="680" cy="360" rx="24" ry="10" fill="#fbbf24"/>
<rect x="676" y="360" width="8" height="25" fill="#fff5b0" opacity="0.4"/>
</g>
<!-- капли -->
<g fill="#fbbf24" opacity="0.5">
<ellipse cx="240" cy="120" rx="2" ry="6"/>
<ellipse cx="500" cy="180" rx="2" ry="6"/>
<ellipse cx="380" cy="100" rx="2" ry="6"/>
<ellipse cx="720" cy="160" rx="2" ry="6"/>
</g>
<!-- маленький рыцарь -->
<g transform="translate(400 380)" fill="#0a0203">
<path d="M-22 10 L-32 60 L-42 90 L0 80 L42 90 L32 60 L22 10 Z"/>
<ellipse cx="0" cy="20" rx="26" ry="38"/>
<ellipse cx="0" cy="-26" rx="22" ry="26"/>
<path d="M-18 -38 L-42 -72 L-26 -62 Z"/>
<path d="M18 -38 L42 -72 L26 -62 Z"/>
<ellipse cx="-11" cy="-26" rx="4" ry="8" fill="#fbbf24"/>
<ellipse cx="11" cy="-26" rx="4" ry="8" fill="#fbbf24"/>
<path d="M22 20 L52 30 L62 20 L58 16 L46 24 Z"/>
<rect x="58" y="10" width="42" height="6"/>
</g>
<!-- земля -->
<path d="M0 430 Q200 420 400 425 Q600 430 800 422 L800 480 L0 480 Z" fill="#050102"/>
<!-- споры -->
<g fill="#fbbf24" opacity="0.3">
<circle cx="160" cy="440" r="2"/><circle cx="320" cy="446" r="2"/>
<circle cx="560" cy="440" r="2"/><circle cx="700" cy="442" r="2"/>
</g>
</svg>`;

window.ALOG.ART.acmirage = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="ac-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1a0508"/>
  <stop offset="0.35" stop-color="#5e0f1e"/>
  <stop offset="0.65" stop-color="#b91c1c"/>
  <stop offset="0.85" stop-color="#f97316"/>
  <stop offset="1" stop-color="#fbbf24"/>
</linearGradient>
<radialGradient id="ac-sun" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.4" stop-color="#fbbf24" stop-opacity="0.9"/>
  <stop offset="1" stop-color="#f97316" stop-opacity="0"/>
</radialGradient>
<linearGradient id="ac-sand" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#9a3412"/>
  <stop offset="1" stop-color="#3d1408"/>
</linearGradient>
</defs>
<rect width="800" height="480" fill="url(#ac-sky)"/>
<circle cx="540" cy="270" r="140" fill="url(#ac-sun)"/>
<circle cx="540" cy="270" r="55" fill="#fff5b0"/>
<!-- минареты -->
<g fill="#0a0203" opacity="0.9">
<rect x="120" y="260" width="36" height="130"/>
<path d="M138 260 L120 260 L138 220 L156 260 Z"/>
<rect x="164" y="285" width="28" height="105"/>
<path d="M178 285 L164 285 L178 255 L192 285 Z"/>
<rect x="660" y="275" width="36" height="115"/>
<path d="M678 275 L660 275 L678 235 L696 275 Z"/>
<rect x="704" y="295" width="28" height="95"/>
<path d="M718 295 L704 295 L718 265 L732 295 Z"/>
</g>
<!-- купола -->
<g fill="#0a0203" opacity="0.85">
<ellipse cx="360" cy="340" rx="45" ry="40"/>
<path d="M315 340 L405 340 L395 375 L325 375 Z"/>
<ellipse cx="460" cy="350" rx="32" ry="30"/>
<path d="M428 350 L492 350 L486 375 L434 375 Z"/>
</g>
<!-- стена -->
<rect x="80" y="355" width="640" height="45" fill="#3d1408"/>
<g fill="#3d1408">
<rect x="80" y="335" width="22" height="30"/><rect x="140" y="335" width="22" height="30"/>
<rect x="200" y="335" width="22" height="30"/><rect x="260" y="335" width="22" height="30"/>
<rect x="320" y="335" width="22" height="30"/><rect x="380" y="335" width="22" height="30"/>
<rect x="440" y="335" width="22" height="30"/><rect x="500" y="335" width="22" height="30"/>
<rect x="560" y="335" width="22" height="30"/><rect x="620" y="335" width="22" height="30"/>
<rect x="680" y="335" width="22" height="30"/>
</g>
<!-- земля -->
<path d="M0 420 Q200 400 400 410 Q600 420 800 400 L800 480 L0 480 Z" fill="url(#ac-sand)"/>
<path d="M0 445 Q200 425 400 445 Q600 465 800 435 L800 480 L0 480 Z" fill="#1a0503"/>
<!-- фигура ассасина -->
<g transform="translate(400 410)" fill="#050101">
<path d="M-35 0 L-58 90 L-35 85 L0 94 L35 85 L58 90 L35 0 Z"/>
<path d="M-22 -12 Q-28 -48 0 -58 Q28 -48 22 -12 Z"/>
<path d="M-18 -12 Q0 0 18 -12 L14 -28 L-14 -28 Z" fill="#0a0402"/>
<path d="M-35 12 L-50 38 L-42 48 L-22 30 Z"/>
<path d="M35 12 L50 38 L42 48 L22 30 Z"/>
<rect x="42" y="25" width="7" height="48" fill="#7f2d12"/>
<rect x="40" y="20" width="11" height="7" fill="#3d1408"/>
</g>
<!-- пальмы -->
<g stroke="#0a0203" stroke-width="5" fill="none">
<path d="M120 400 Q120 350 116 310"/>
<path d="M116 310 Q100 300 88 294"/>
<path d="M116 310 Q132 294 140 286"/>
<path d="M116 310 Q104 286 100 270"/>
<path d="M116 310 Q132 290 136 274"/>
</g>
<!-- птицы -->
<g stroke="#0a0203" stroke-width="2" fill="none">
<path d="M360 130 Q366 124 372 130 Q378 124 384 130"/>
<path d="M460 150 Q466 144 472 150 Q478 144 484 150"/>
<path d="M300 180 Q306 174 312 180 Q318 174 324 180"/>
<path d="M640 120 Q646 114 652 120 Q658 114 664 120"/>
</g>
<!-- песчинки -->
<g fill="#fbbf24" opacity="0.4">
<circle cx="200" cy="380" r="2"/><circle cx="280" cy="370" r="2"/>
<circle cx="520" cy="380" r="2"/><circle cx="600" cy="390" r="2"/>
</g>
</svg>`;

window.ALOG.ART.civ = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="civ-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3d0806"/>
  <stop offset="0.35" stop-color="#7f1d1d"/>
  <stop offset="0.65" stop-color="#dc2626"/>
  <stop offset="0.85" stop-color="#f97316"/>
  <stop offset="1" stop-color="#fbbf24"/>
</linearGradient>
<radialGradient id="civ-sun" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.4" stop-color="#fbbf24" stop-opacity="0.9"/>
  <stop offset="1" stop-color="#dc2626" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="800" height="480" fill="url(#civ-sky)"/>
<circle cx="400" cy="310" r="160" fill="url(#civ-sun)"/>
<circle cx="400" cy="310" r="55" fill="#fff5b0"/>
<!-- лучи -->
<g stroke="#fbbf24" stroke-width="2" opacity="0.5">
<line x1="400" y1="100" x2="400" y2="180"/>
<line x1="200" y1="200" x2="280" y2="260"/>
<line x1="600" y1="200" x2="520" y2="260"/>
<line x1="100" y1="300" x2="220" y2="300"/>
<line x1="700" y1="300" x2="580" y2="300"/>
</g>
<!-- дальние башни -->
<path d="M80 380 L80 260 L110 260 L110 380 Z" fill="#0a0203"/>
<path d="M96 260 L96 230 L110 260 Z" fill="#0a0203"/>
<path d="M680 380 L680 270 L710 270 L710 380 Z" fill="#0a0203"/>
<path d="M696 270 L696 240 L710 270 Z" fill="#0a0203"/>
<!-- стена -->
<rect x="100" y="300" width="600" height="100" fill="#7f2d12"/>
<g fill="#7f2d12">
<rect x="100" y="280" width="30" height="30"/><rect x="160" y="280" width="30" height="30"/>
<rect x="220" y="280" width="30" height="30"/><rect x="280" y="280" width="30" height="30"/>
<rect x="340" y="280" width="30" height="30"/><rect x="400" y="280" width="30" height="30"/>
<rect x="460" y="280" width="30" height="30"/><rect x="520" y="280" width="30" height="30"/>
<rect x="580" y="280" width="30" height="30"/><rect x="640" y="280" width="30" height="30"/>
</g>
<g stroke="#3d1408" stroke-width="1" opacity="0.7">
<line x1="100" y1="330" x2="700" y2="330"/>
<line x1="100" y1="360" x2="700" y2="360"/>
<line x1="160" y1="300" x2="160" y2="330"/>
<line x1="240" y1="330" x2="240" y2="360"/>
<line x1="320" y1="300" x2="320" y2="330"/>
<line x1="400" y1="330" x2="400" y2="360"/>
<line x1="480" y1="300" x2="480" y2="330"/>
<line x1="560" y1="330" x2="560" y2="360"/>
<line x1="640" y1="300" x2="640" y2="330"/>
</g>
<!-- башни-близнецы -->
<path d="M330 300 L330 160 L370 160 L370 300 Z" fill="#7f2d12"/>
<path d="M350 160 L350 120 L370 160 Z" fill="#0a0203"/>
<path d="M430 300 L430 160 L470 160 L470 300 Z" fill="#7f2d12"/>
<path d="M450 160 L450 120 L470 160 Z" fill="#0a0203"/>
<!-- окна -->
<g fill="#0a0203">
<rect x="344" y="190" width="6" height="16"/><rect x="344" y="230" width="6" height="16"/>
<rect x="444" y="190" width="6" height="16"/><rect x="444" y="230" width="6" height="16"/>
</g>
<!-- ворота -->
<path d="M380 400 L380 340 Q400 320 420 340 L420 400 Z" fill="#0a0203"/>
<line x1="400" y1="324" x2="400" y2="400" stroke="#3d1408" stroke-width="1.5"/>
<!-- флаги -->
<path d="M350 130 L350 80 L390 90 L350 100 Z" fill="#dc2626"/>
<path d="M450 130 L450 80 L490 90 L450 100 Z" fill="#fbbf24"/>
<!-- герб -->
<g transform="translate(400 210)">
<path d="M-24 -24 L24 -24 L24 10 Q24 30 0 36 Q-24 30 -24 10 Z" fill="#fbbf24"/>
<path d="M-20 -20 L20 -20 L20 10 Q20 26 0 30 Q-20 26 -20 10 Z" fill="none" stroke="#7f1d1d" stroke-width="2"/>
<path d="M-16 -6 L-12 -16 L-6 -10 L0 -16 L6 -10 L12 -16 L16 -6 Z" fill="#7f1d1d"/>
</g>
<!-- земля -->
<rect y="400" width="800" height="80" fill="#1a0503"/>
<g fill="#3d1408" opacity="0.7">
<ellipse cx="80" cy="440" rx="40" ry="6"/><ellipse cx="720" cy="450" rx="50" ry="6"/>
</g>
<!-- птицы -->
<g stroke="#0a0203" stroke-width="2" fill="none">
<path d="M500 100 Q506 94 512 100 Q518 94 524 100"/>
<path d="M560 80 Q564 76 568 80 Q572 76 576 80"/>
<path d="M620 120 Q626 114 632 120 Q638 114 644 120"/>
</g>
</svg>`;