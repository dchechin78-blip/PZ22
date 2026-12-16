window.ALOG = window.ALOG || {};
window.ALOG.ART = window.ALOG.ART || {};

window.ALOG.ART.eldenring = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="er-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1a0a04"/>
  <stop offset="0.3" stop-color="#3d1408"/>
  <stop offset="0.55" stop-color="#7f2d12"/>
  <stop offset="0.8" stop-color="#c1440e"/>
  <stop offset="1" stop-color="#fbbf24"/>
</linearGradient>
<radialGradient id="er-tree" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.3" stop-color="#fbbf24"/>
  <stop offset="0.7" stop-color="#f59e0b" stop-opacity="0.6"/>
  <stop offset="1" stop-color="#b45309" stop-opacity="0"/>
</radialGradient>
<radialGradient id="er-glow" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fbbf24" stop-opacity="0.5"/>
  <stop offset="1" stop-color="#fbbf24" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="800" height="480" fill="url(#er-sky)"/>
<!-- звёзды -->
<g fill="#fbbf24" opacity="0.6">
<circle cx="80" cy="50" r="1.5"/><circle cx="200" cy="30" r="2"/>
<circle cx="320" cy="70" r="1.5"/><circle cx="520" cy="40" r="2"/>
<circle cx="680" cy="60" r="1.5"/><circle cx="760" cy="100" r="2"/>
<circle cx="120" cy="140" r="1"/><circle cx="60" cy="180" r="1"/>
</g>
<!-- свечение дерева -->
<circle cx="400" cy="280" r="320" fill="url(#er-glow)"/>
<!-- эрддерево -->
<g transform="translate(400 280)">
<!-- ствол -->
<path d="M-30 200 Q-25 100 -15 20 L15 20 Q25 100 30 200 Z" fill="#3d1408"/>
<!-- основные ветви -->
<path d="M-15 20 Q-80 -60 -140 -100 L-120 -110 Q-60 -60 -10 5 Z" fill="#7f2d12"/>
<path d="M15 20 Q80 -60 140 -100 L120 -110 Q60 -60 10 5 Z" fill="#7f2d12"/>
<path d="M-8 10 Q-50 -80 -80 -160 L-60 -170 Q-30 -80 -3 -5 Z" fill="#7f2d12"/>
<path d="M8 10 Q50 -80 80 -160 L60 -170 Q30 -80 3 -5 Z" fill="#7f2d12"/>
<!-- светящиеся листья-облака -->
<circle cx="-130" cy="-105" r="35" fill="url(#er-tree)" opacity="0.9"/>
<circle cx="130" cy="-105" r="35" fill="url(#er-tree)" opacity="0.9"/>
<circle cx="-70" cy="-165" r="30" fill="url(#er-tree)" opacity="0.85"/>
<circle cx="70" cy="-165" r="30" fill="url(#er-tree)" opacity="0.85"/>
<circle cx="0" cy="-200" r="40" fill="url(#er-tree)" opacity="0.9"/>
<circle cx="-160" cy="-140" r="25" fill="url(#er-tree)" opacity="0.7"/>
<circle cx="160" cy="-140" r="25" fill="url(#er-tree)" opacity="0.7"/>
</g>
<!-- земля -->
<path d="M0 400 Q200 380 400 395 Q600 410 800 390 L800 480 L0 480 Z" fill="#0a0503"/>
<path d="M0 430 Q200 415 400 425 Q600 435 800 420 L800 480 L0 480 Z" fill="#050201"/>
<!-- силуэт всадника справа -->
<g transform="translate(650 400)" fill="#050201">
<circle cx="0" cy="-46" r="11"/>
<ellipse cx="0" cy="-32" rx="10" ry="16"/>
<path d="M-8 -16 L-22 20 L-14 22 L-4 -16 Z"/>
<path d="M8 -16 L20 20 L12 22 L4 -16 Z"/>
</g>
<!-- туман -->
<ellipse cx="400" cy="420" rx="500" ry="40" fill="#fbbf24" opacity="0.08"/>
</svg>`;

window.ALOG.ART.hogwarts = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="hw-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#0a0418"/>
  <stop offset="0.3" stop-color="#2a0f2e"/>
  <stop offset="0.6" stop-color="#5e1e2a"/>
  <stop offset="0.85" stop-color="#9a3412"/>
  <stop offset="1" stop-color="#fbbf24"/>
</linearGradient>
<radialGradient id="hw-moon" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.6" stop-color="#fbbf24"/>
  <stop offset="1" stop-color="#f97316" stop-opacity="0"/>
</radialGradient>
<linearGradient id="hw-lake" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1a0a12"/>
  <stop offset="1" stop-color="#050108"/>
</linearGradient>
<linearGradient id="hw-castle" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#050108"/>
  <stop offset="1" stop-color="#1a0a12"/>
</linearGradient>
</defs>
<rect width="800" height="480" fill="url(#hw-sky)"/>
<!-- звёзды -->
<g fill="#f2e2cd">
<circle cx="80" cy="60" r="2" opacity="0.7"/><circle cx="200" cy="40" r="1.5" opacity="0.5"/>
<circle cx="340" cy="80" r="2" opacity="0.6"/><circle cx="500" cy="30" r="1.5" opacity="0.7"/>
<circle cx="680" cy="60" r="2" opacity="0.6"/><circle cx="760" cy="120" r="1.5" opacity="0.5"/>
<circle cx="140" cy="140" r="1" opacity="0.5"/><circle cx="60" cy="180" r="1.5" opacity="0.4"/>
</g>
<!-- луна -->
<circle cx="620" cy="120" r="100" fill="url(#hw-moon)" opacity="0.5"/>
<circle cx="620" cy="120" r="36" fill="#fff5b0"/>
<circle cx="608" cy="112" r="5" fill="#b45309" opacity="0.4"/>
<circle cx="630" cy="128" r="3" fill="#b45309" opacity="0.3"/>
<!-- дальние горы -->
<path d="M0 320 L120 260 L240 300 L360 250 L480 290 L600 260 L800 310 L800 380 L0 380 Z" fill="#1a0a12" opacity="0.7"/>
<!-- деревья по бокам -->
<g fill="#050108">
<path d="M30 380 L50 320 L70 380 Z"/>
<path d="M90 380 L108 300 L126 380 Z"/>
<path d="M660 380 L680 310 L700 380 Z"/>
<path d="M710 380 L730 315 L750 380 Z"/>
</g>
<!-- замок -->
<path d="M180 380 L180 280 L200 280 L200 240 L220 240 L220 280 L240 280 L240 200 L270 200 L270 280 L290 280 L290 250 L320 250 L320 280 L340 280 L340 230 L370 230 L370 280 L390 280 L390 210 L420 210 L420 280 L440 280 L440 240 L470 240 L470 280 L490 280 L490 230 L520 230 L520 280 L540 280 L540 260 L570 260 L570 280 L580 280 L580 380 Z" fill="url(#hw-castle)"/>
<!-- шпили -->
<path d="M230 210 L245 165 L260 210 Z" fill="#050108"/>
<path d="M400 220 L415 175 L430 220 Z" fill="#050108"/>
<path d="M500 240 L515 200 L530 240 Z" fill="#050108"/>
<!-- окна тёплые -->
<g fill="#fbbf24">
<rect x="235" y="300" width="7" height="9" opacity="0.85"/>
<rect x="270" y="300" width="7" height="9" opacity="0.9"/>
<rect x="305" y="300" width="7" height="9" opacity="0.75"/>
<rect x="345" y="300" width="7" height="9" opacity="0.9"/>
<rect x="385" y="300" width="7" height="9" opacity="0.85"/>
<rect x="425" y="300" width="7" height="9" opacity="0.8"/>
<rect x="460" y="300" width="7" height="9" opacity="0.9"/>
<rect x="495" y="300" width="7" height="9" opacity="0.85"/>
<rect x="535" y="300" width="7" height="9" opacity="0.75"/>
<rect x="235" y="335" width="7" height="9" opacity="0.7"/>
<rect x="305" y="335" width="7" height="9" opacity="0.85"/>
<rect x="385" y="335" width="7" height="9" opacity="0.8"/>
<rect x="460" y="335" width="7" height="9" opacity="0.9"/>
<rect x="535" y="335" width="7" height="9" opacity="0.7"/>
</g>
<g fill="#fbbf24" opacity="0.9">
<circle cx="245" cy="215" r="3"/><circle cx="415" cy="225" r="3"/><circle cx="515" cy="250" r="2.5"/>
</g>
<!-- озеро -->
<rect y="380" width="800" height="100" fill="url(#hw-lake)"/>
<!-- отражение -->
<g opacity="0.22">
<path d="M180 380 L180 440 L200 440 L200 455 L240 455 L240 440 L340 440 L340 455 L390 455 L390 440 L490 440 L490 455 L540 455 L540 440 L580 440 L580 380 Z" fill="#050108"/>
</g>
<!-- блики -->
<g stroke="#fbbf24" stroke-width="2" opacity="0.45">
<line x1="250" y1="400" x2="290" y2="400"/>
<line x1="390" y1="415" x2="440" y2="415"/>
<line x1="490" y1="430" x2="540" y2="430"/>
<line x1="310" y1="450" x2="360" y2="450"/>
<line x1="450" y1="465" x2="500" y2="465"/>
</g>
<!-- снег -->
<g fill="#fff5b0" opacity="0.7">
<circle cx="120" cy="220" r="2"/><circle cx="180" cy="270" r="1.5"/>
<circle cx="600" cy="240" r="2"/><circle cx="680" cy="290" r="1.5"/>
<circle cx="60" cy="320" r="1.5"/><circle cx="740" cy="200" r="1.5"/>
</g>
</svg>`;

window.ALOG.ART.witcher = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="wt-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1a0508"/>
  <stop offset="0.35" stop-color="#3d0806"/>
  <stop offset="0.6" stop-color="#7f1d1d"/>
  <stop offset="0.82" stop-color="#c1440e"/>
  <stop offset="1" stop-color="#fbbf24"/>
</linearGradient>
<radialGradient id="wt-sun" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.35" stop-color="#fbbf24" stop-opacity="0.9"/>
  <stop offset="1" stop-color="#dc2626" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="800" height="480" fill="url(#wt-sky)"/>
<circle cx="400" cy="360" r="190" fill="url(#wt-sun)"/>
<circle cx="400" cy="360" r="70" fill="#fff5b0" opacity="0.95"/>
<!-- звёзды -->
<g fill="#f2e2cd" opacity="0.5">
<circle cx="100" cy="80" r="1.5"/><circle cx="240" cy="50" r="2"/>
<circle cx="380" cy="70" r="1.5"/><circle cx="540" cy="40" r="2"/>
<circle cx="700" cy="60" r="1.5"/>
</g>
<!-- ёлки -->
<g fill="#0a0203">
<path d="M30 420 L55 300 L80 420 Z"/>
<path d="M90 420 L115 340 L140 420 Z"/>
<path d="M660 420 L685 320 L710 420 Z"/>
<path d="M710 420 L735 290 L760 420 Z"/>
</g>
<!-- снег на ёлках -->
<g fill="#f2e2cd" opacity="0.4">
<path d="M42 355 L55 340 L68 355 Z"/><path d="M100 375 L115 365 L130 375 Z"/>
<path d="M672 375 L685 360 L698 375 Z"/><path d="M720 365 L735 345 L750 365 Z"/>
</g>
<!-- silhouette волка на скале -->
<g transform="translate(400 380)" fill="#0a0203">
<!-- скала -->
<path d="M-200 40 L-180 -10 L-140 -20 L-100 -5 L-60 -25 L0 -15 L60 -30 L120 -10 L160 -25 L200 20 L200 100 L-200 100 Z"/>
<!-- волк -->
<g transform="translate(0 -50)">
<!-- тело -->
<ellipse cx="0" cy="0" rx="55" ry="26"/>
<!-- хвост -->
<path d="M-55 0 Q-75 -8 -70 -22 Q-78 -18 -72 -4 Q-62 8 -50 6 Z"/>
<!-- голова -->
<ellipse cx="-58" cy="-18" rx="22" ry="18"/>
<!-- морда -->
<path d="M-80 -18 L-95 -12 L-88 -6 L-78 -8 Z"/>
<!-- уши -->
<path d="M-70 -32 L-72 -48 L-62 -38 Z"/>
<path d="M-50 -32 L-46 -48 L-40 -38 Z"/>
<!-- глаза светящиеся -->
<circle cx="-66" cy="-18" r="2.5" fill="#fbbf24"/>
<circle cx="-54" cy="-18" r="2.5" fill="#fbbf24"/>
<!-- лапы -->
<rect x="-30" y="22" width="6" height="26" fill="#0a0203"/>
<rect x="-15" y="22" width="6" height="26" fill="#0a0203"/>
<rect x="15" y="22" width="6" height="26" fill="#0a0203"/>
<rect x="30" y="22" width="6" height="26" fill="#0a0203"/>
</g>
</g>
<!-- земля -->
<path d="M0 430 Q200 420 400 426 Q600 432 800 422 L800 480 L0 480 Z" fill="#0a0203"/>
<!-- снег -->
<g fill="#f2e2cd">
<circle cx="120" cy="150" r="2.5" opacity="0.8"/><circle cx="200" cy="220" r="2" opacity="0.6"/>
<circle cx="280" cy="120" r="2.5" opacity="0.7"/><circle cx="560" cy="180" r="2" opacity="0.7"/>
<circle cx="660" cy="240" r="2.5" opacity="0.6"/><circle cx="720" cy="150" r="2" opacity="0.8"/>
<circle cx="140" cy="280" r="2" opacity="0.6"/><circle cx="680" cy="330" r="2.5" opacity="0.7"/>
</g>
</svg>`;

window.ALOG.ART.starfield = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="sf-bg" cx="0.3" cy="0.4" r="1">
  <stop offset="0" stop-color="#3d0806"/>
  <stop offset="0.4" stop-color="#1a0508"/>
  <stop offset="1" stop-color="#050102"/>
</radialGradient>
<radialGradient id="sf-nebula" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#f97316" stop-opacity="0.5"/>
  <stop offset="0.5" stop-color="#b91c1c" stop-opacity="0.3"/>
  <stop offset="1" stop-color="#7f1d1d" stop-opacity="0"/>
</radialGradient>
<radialGradient id="sf-planet" cx="0.35" cy="0.35" r="0.7">
  <stop offset="0" stop-color="#fbbf24"/>
  <stop offset="0.4" stop-color="#c1440e"/>
  <stop offset="0.8" stop-color="#7f2d12"/>
  <stop offset="1" stop-color="#3d1408"/>
</radialGradient>
<radialGradient id="sf-moon" cx="0.35" cy="0.35" r="0.7">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="1" stop-color="#b45309"/>
</radialGradient>
</defs>
<rect width="800" height="480" fill="url(#sf-bg)"/>
<!-- туманности -->
<ellipse cx="400" cy="240" rx="400" ry="180" fill="url(#sf-nebula)"/>
<ellipse cx="600" cy="160" rx="200" ry="90" fill="url(#sf-nebula)" opacity="0.7"/>
<ellipse cx="200" cy="360" rx="180" ry="70" fill="url(#sf-nebula)" opacity="0.5"/>
<!-- звёзды -->
<g fill="#fff5b0">
<circle cx="60" cy="60" r="2.5"/><circle cx="140" cy="30" r="2"/>
<circle cx="240" cy="80" r="3"/><circle cx="340" cy="40" r="2"/>
<circle cx="440" cy="90" r="2.5"/><circle cx="540" cy="50" r="2"/>
<circle cx="640" cy="110" r="3"/><circle cx="740" cy="60" r="2"/>
<circle cx="100" cy="140" r="1.5"/><circle cx="280" cy="160" r="2"/>
<circle cx="480" cy="140" r="1.5"/><circle cx="680" cy="180" r="2"/>
<circle cx="120" cy="280" r="2.5"/><circle cx="720" cy="380" r="2"/>
<circle cx="400" cy="420" r="2"/><circle cx="60" cy="400" r="1.5"/>
</g>
<!-- газовый гигант -->
<g transform="translate(560 320)">
<ellipse cx="0" cy="0" rx="150" ry="28" fill="none" stroke="#fbbf24" stroke-width="3" opacity="0.45" transform="rotate(-15)"/>
<ellipse cx="0" cy="0" rx="115" ry="20" fill="none" stroke="#fbbf24" stroke-width="1.5" opacity="0.3" transform="rotate(-15)"/>
<circle cx="0" cy="0" r="75" fill="url(#sf-planet)"/>
<ellipse cx="-18" cy="-18" rx="28" ry="11" fill="#fbbf24" opacity="0.3"/>
<ellipse cx="22" cy="14" rx="32" ry="9" fill="#3d1408" opacity="0.4"/>
<ellipse cx="0" cy="-32" rx="36" ry="7" fill="#fff5b0" opacity="0.25"/>
</g>
<!-- луна -->
<g transform="translate(180 180)">
<circle cx="0" cy="0" r="36" fill="url(#sf-moon)"/>
<circle cx="-10" cy="-10" r="6" fill="#7f2d12" opacity="0.4"/>
<circle cx="12" cy="10" r="4" fill="#7f2d12" opacity="0.3"/>
<circle cx="0" cy="0" r="38" fill="none" stroke="#fbbf24" stroke-width="1" opacity="0.3"/>
</g>
<!-- корабль -->
<g transform="translate(400 240) rotate(-20)">
<path d="M-45 0 L45 0 L60 12 L45 24 L-45 24 L-60 12 Z" fill="#a8907c"/>
<rect x="-10" y="6" width="20" height="10" fill="#fbbf24"/>
<rect x="-24" y="9" width="6" height="3" fill="#fff5b0"/>
<rect x="18" y="9" width="6" height="3" fill="#fff5b0"/>
<path d="M-45 12 L-68 12 L-45 18 Z" fill="#f97316" opacity="0.8"/>
<path d="M-50 12 L-90 12 L-50 15 Z" fill="#fbbf24" opacity="0.5"/>
</g>
<!-- астероиды -->
<g fill="#7f2d12">
<circle cx="300" cy="90" r="3"/><circle cx="500" cy="120" r="2"/>
<circle cx="650" cy="200" r="4"/><circle cx="720" cy="280" r="2"/>
<circle cx="200" cy="400" r="3"/><circle cx="420" cy="380" r="2"/>
</g>
</svg>`;