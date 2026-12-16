window.ALOG = window.ALOG || {};
window.ALOG.ART = window.ALOG.ART || {};

window.ALOG.ART.cyberpunk = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="cp-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#0f0619"/>
  <stop offset="0.35" stop-color="#3d0f28"/>
  <stop offset="0.55" stop-color="#7f1d1d"/>
  <stop offset="0.78" stop-color="#dc2626"/>
  <stop offset="0.92" stop-color="#f97316"/>
  <stop offset="1" stop-color="#fbbf24"/>
</linearGradient>
<radialGradient id="cp-sun" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.3" stop-color="#fbbf24" stop-opacity="0.9"/>
  <stop offset="0.7" stop-color="#f97316" stop-opacity="0.5"/>
  <stop offset="1" stop-color="#dc2626" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="800" height="480" fill="url(#cp-sky)"/>
<circle cx="400" cy="360" r="180" fill="url(#cp-sun)" opacity="0.7"/>
<circle cx="400" cy="360" r="55" fill="#fff5b0"/>
<circle cx="400" cy="360" r="80" fill="none" stroke="#fbbf24" stroke-width="1" opacity="0.4"/>
<!-- дальний город -->
<path d="M0 380 L30 380 L30 340 L50 340 L50 360 L75 360 L75 300 L95 300 L95 350 L125 350 L125 315 L150 315 L150 370 L180 370 L180 270 L210 270 L210 340 L240 340 L240 320 L265 320 L265 375 L295 375 L295 290 L325 290 L325 350 L355 350 L355 330 L385 330 L385 375 L800 375 L800 480 L0 480 Z" fill="#0f0408" opacity="0.6"/>
<!-- ближний город -->
<path d="M0 420 L20 420 L20 360 L45 360 L45 400 L75 400 L75 340 L105 340 L105 400 L130 400 L130 370 L165 370 L165 420 L195 420 L195 320 L225 320 L225 400 L255 400 L255 375 L290 375 L290 420 L320 420 L320 350 L355 350 L355 410 L385 410 L385 380 L420 380 L420 420 L450 420 L450 340 L485 340 L485 405 L520 405 L520 370 L555 370 L555 420 L590 420 L590 330 L625 330 L625 400 L660 400 L660 370 L695 370 L695 420 L730 420 L730 350 L765 350 L765 420 L800 420 L800 480 L0 480 Z" fill="#050102"/>
<!-- окна -->
<g fill="#fbbf24" opacity="0.9">
<rect x="85" y="355" width="6" height="7"/><rect x="85" y="370" width="6" height="7"/>
<rect x="205" y="335" width="6" height="7"/><rect x="205" y="350" width="6" height="7"/>
<rect x="315" y="360" width="6" height="7"/>
<rect x="470" y="355" width="6" height="7"/><rect x="470" y="370" width="6" height="7"/>
<rect x="605" y="345" width="6" height="7"/><rect x="605" y="360" width="6" height="7"/>
<rect x="740" y="365" width="6" height="7"/>
</g>
<!-- фигура на крыше -->
<g transform="translate(400 380)">
<rect x="-60" y="0" width="120" height="6" fill="#000"/>
<g transform="translate(0 0)" fill="#000">
  <circle cx="0" cy="-46" r="13"/>
  <path d="M-13 -33 L13 -33 L16 -6 L-16 -6 Z"/>
  <path d="M-16 -6 L-20 22 L-13 22 L-10 -6 Z"/>
  <path d="M16 -6 L20 22 L13 22 L10 -6 Z"/>
  <path d="M15 -30 L32 -20 L30 -14 L12 -22 Z"/>
</g>
</g>
<!-- дождь тонкий -->
<g stroke="#f97316" stroke-width="0.8" opacity="0.25">
<line x1="80" y1="50" x2="75" y2="110"/><line x1="220" y1="30" x2="215" y2="90"/>
<line x1="360" y1="60" x2="355" y2="120"/><line x1="500" y1="40" x2="495" y2="100"/>
<line x1="640" y1="70" x2="635" y2="130"/><line x1="760" y1="50" x2="755" y2="110"/>
</g>
<!-- звёзды -->
<g fill="#fff">
<circle cx="80" cy="60" r="1.5" opacity="0.5"/><circle cx="250" cy="90" r="1" opacity="0.4"/>
<circle cx="620" cy="50" r="1.5" opacity="0.5"/><circle cx="720" cy="110" r="1" opacity="0.4"/>
</g>
</svg>`;

window.ALOG.ART.gta = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="gta-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1a0620"/>
  <stop offset="0.3" stop-color="#5e0f2a"/>
  <stop offset="0.55" stop-color="#b91c1c"/>
  <stop offset="0.75" stop-color="#f97316"/>
  <stop offset="0.9" stop-color="#fbbf24"/>
  <stop offset="1" stop-color="#fff5b0"/>
</linearGradient>
<radialGradient id="gta-sun" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.35" stop-color="#fbbf24" stop-opacity="0.9"/>
  <stop offset="1" stop-color="#dc2626" stop-opacity="0"/>
</radialGradient>
<linearGradient id="gta-water" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#7f1d1d"/>
  <stop offset="1" stop-color="#1a0612"/>
</linearGradient>
</defs>
<rect width="800" height="480" fill="url(#gta-sky)"/>
<circle cx="400" cy="310" r="200" fill="url(#gta-sun)"/>
<circle cx="400" cy="310" r="75" fill="#fff5b0"/>
<circle cx="400" cy="310" r="110" fill="none" stroke="#fbbf24" stroke-width="1.5" opacity="0.35"/>
<!-- облака -->
<ellipse cx="180" cy="110" rx="110" ry="14" fill="#7f1d1d" opacity="0.5"/>
<ellipse cx="620" cy="140" rx="130" ry="16" fill="#b91c1c" opacity="0.4"/>
<ellipse cx="400" cy="80" rx="90" ry="10" fill="#5e0f2a" opacity="0.4"/>
<!-- силуэт Vice City -->
<path d="M0 340 L30 340 L30 300 L55 300 L55 330 L85 330 L85 270 L110 270 L110 330 L140 330 L140 295 L165 295 L165 340 L200 340 L200 280 L230 280 L230 340 L265 340 L265 310 L290 310 L290 340 L325 340 L325 275 L355 275 L355 340 L390 340 L390 300 L415 300 L415 340 L450 340 L450 285 L480 285 L480 340 L515 340 L515 305 L545 305 L545 340 L580 340 L580 275 L610 275 L610 340 L645 340 L645 300 L670 300 L670 340 L705 340 L705 290 L735 290 L735 340 L770 340 L770 315 L800 315 L800 380 L0 380 Z" fill="#1a0612" opacity="0.92"/>
<!-- окна -->
<g fill="#fbbf24" opacity="0.85">
<rect x="95" y="285" width="5" height="6"/><rect x="215" y="295" width="5" height="6"/>
<rect x="340" y="290" width="5" height="6"/><rect x="465" y="300" width="5" height="6"/>
<rect x="595" y="290" width="5" height="6"/><rect x="720" y="305" width="5" height="6"/>
</g>
<!-- пальмы -->
<g stroke="#0a0206" stroke-width="5" fill="none">
<path d="M110 380 Q110 320 105 270"/>
<path d="M105 270 Q85 262 65 252"/>
<path d="M105 270 Q125 260 145 248"/>
<path d="M105 270 Q95 245 90 225"/>
<path d="M105 270 Q125 240 130 220"/>
</g>
<g stroke="#0a0206" stroke-width="5" fill="none">
<path d="M690 380 Q690 320 695 270"/>
<path d="M695 270 Q675 262 655 252"/>
<path d="M695 270 Q715 260 735 248"/>
<path d="M695 270 Q705 245 710 225"/>
<path d="M695 270 Q675 240 670 220"/>
</g>
<g stroke="#0a0206" stroke-width="3.5" fill="none">
<path d="M220 380 Q220 340 217 310"/>
<path d="M217 310 Q205 305 195 300"/>
<path d="M217 310 Q230 300 238 295"/>
</g>
<!-- вода -->
<rect y="380" width="800" height="60" fill="url(#gta-water)"/>
<g stroke="#fbbf24" stroke-width="2" opacity="0.5">
<line x1="300" y1="395" x2="360" y2="395"/>
<line x1="430" y1="410" x2="510" y2="410"/>
<line x1="360" y1="425" x2="440" y2="425"/>
<line x1="540" y1="400" x2="600" y2="400"/>
<line x1="200" y1="420" x2="260" y2="420"/>
</g>
<!-- дорога -->
<rect y="440" width="800" height="40" fill="#0a0206"/>
<line x1="0" y1="460" x2="800" y2="460" stroke="#fbbf24" stroke-width="2" stroke-dasharray="30 20" opacity="0.8"/>
<!-- машина -->
<g transform="translate(340 425)">
<path d="M0 15 L10 0 L55 0 L70 8 L95 8 L110 25 L110 35 L0 35 Z" fill="#5e0f1e"/>
<path d="M15 6 L45 6 L55 16 L10 16 Z" fill="#1a0612"/>
<path d="M70 6 L85 6 L95 16 L68 16 Z" fill="#1a0612"/>
<circle cx="25" cy="37" r="9" fill="#000"/><circle cx="25" cy="37" r="4" fill="#3a1a0a"/>
<circle cx="88" cy="37" r="9" fill="#000"/><circle cx="88" cy="37" r="4" fill="#3a1a0a"/>
<rect x="105" y="13" width="4" height="3" fill="#fff5b0"/>
</g>
<!-- GTA VI текст -->
<text x="400" y="210" font-family="Arial Black, sans-serif" font-size="160" font-weight="900" fill="#fff5b0" text-anchor="middle" letter-spacing="-10" opacity="0.92">VI</text>
<!-- птицы -->
<g stroke="#0a0206" stroke-width="2" fill="none" opacity="0.8">
<path d="M150 180 Q158 172 166 180 Q174 172 182 180"/>
<path d="M620 160 Q628 152 636 160 Q644 152 652 160"/>
<path d="M280 100 Q286 94 292 100 Q298 94 304 100"/>
</g>
</svg>`;

window.ALOG.ART.rdr2 = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="rdr-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3d1e0e"/>
  <stop offset="0.28" stop-color="#7f2d12"/>
  <stop offset="0.52" stop-color="#c1440e"/>
  <stop offset="0.75" stop-color="#f97316"/>
  <stop offset="0.92" stop-color="#fbbf24"/>
  <stop offset="1" stop-color="#fff5b0"/>
</linearGradient>
<radialGradient id="rdr-sun" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.4" stop-color="#fbbf24" stop-opacity="0.85"/>
  <stop offset="1" stop-color="#f97316" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="800" height="480" fill="url(#rdr-sky)"/>
<circle cx="400" cy="340" r="180" fill="url(#rdr-sun)"/>
<circle cx="400" cy="340" r="55" fill="#fff5b0"/>
<!-- облака -->
<ellipse cx="200" cy="90" rx="140" ry="16" fill="#7f2d12" opacity="0.5"/>
<ellipse cx="600" cy="120" rx="170" ry="18" fill="#c1440e" opacity="0.4"/>
<ellipse cx="400" cy="60" rx="120" ry="12" fill="#5e1e0a" opacity="0.4"/>
<!-- дальние горы -->
<path d="M0 300 L80 240 L160 280 L240 210 L320 260 L400 220 L480 270 L560 240 L640 285 L720 250 L800 300 L800 400 L0 400 Z" fill="#3d1e0a" opacity="0.85"/>
<!-- средние горы -->
<path d="M0 360 L100 310 L200 340 L300 280 L400 330 L500 290 L600 330 L700 300 L800 340 L800 430 L0 430 Z" fill="#1f0a05"/>
<!-- снежные шапки -->
<path d="M240 210 L215 245 L240 240 L265 245 Z" fill="#f2e2cd" opacity="0.7"/>
<path d="M500 290 L480 320 L500 316 L520 320 Z" fill="#f2e2cd" opacity="0.7"/>
<!-- земля -->
<path d="M0 400 L800 400 L800 480 L0 480 Z" fill="#1a0a04"/>
<path d="M0 435 Q200 425 400 430 Q600 435 800 428 L800 480 L0 480 Z" fill="#0a0402"/>
<!-- деревья -->
<g fill="#0a0402">
<path d="M30 400 L42 340 L54 400 Z"/>
<path d="M70 400 L80 355 L90 400 Z"/>
<path d="M120 400 L132 335 L144 400 Z"/>
<path d="M660 400 L672 340 L684 400 Z"/>
<path d="M710 400 L720 355 L730 400 Z"/>
<path d="M755 400 L765 345 L775 400 Z"/>
</g>
<!-- всадник -->
<g transform="translate(400 385)" fill="#0a0206">
<!-- конь тело -->
<ellipse cx="0" cy="0" rx="60" ry="28"/>
<path d="M-55 -8 L-72 -18 L-78 -6 L-58 8 Z"/>
<path d="M48 -12 L64 -24 L72 -14 L52 8 Z"/>
<rect x="-48" y="18" width="6" height="32"/>
<rect x="-32" y="18" width="6" height="32"/>
<rect x="26" y="18" width="6" height="32"/>
<rect x="42" y="18" width="6" height="32"/>
<!-- хвост -->
<path d="M-58 0 Q-75 6 -72 22 Q-80 26 -68 32 Q-62 26 -56 6 Z"/>
<!-- человек -->
<ellipse cx="-6" cy="-54" rx="13" ry="19"/>
<circle cx="-6" cy="-78" r="11"/>
<!-- шляпа -->
<ellipse cx="-8" cy="-87" rx="20" ry="4"/>
<path d="M-15 -87 L-15 -98 L1 -98 L1 -87 Z"/>
<!-- винтовка -->
<rect x="-55" y="-60" width="80" height="4"/>
</g>
<!-- птицы -->
<g stroke="#0a0206" stroke-width="2" fill="none">
<path d="M120 130 Q128 122 136 130 Q144 122 152 130"/>
<path d="M580 120 Q588 112 596 120 Q604 112 612 120"/>
<path d="M680 90 Q688 82 696 90 Q704 82 712 90"/>
<path d="M340 80 Q346 74 352 80 Q358 74 364 80"/>
</g>
<!-- пыль/блики -->
<g fill="#fbbf24" opacity="0.35">
<circle cx="280" cy="430" r="6"/><circle cx="320" cy="440" r="4"/>
<circle cx="480" cy="435" r="6"/><circle cx="520" cy="445" r="4"/>
</g>
<!-- кусты -->
<ellipse cx="80" cy="450" rx="70" ry="14" fill="#0a0206"/>
<ellipse cx="720" cy="455" rx="60" ry="12" fill="#0a0206"/>
</svg>`;

window.ALOG.ART.cod = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="cod-bg" cx="0.65" cy="0.5" r="0.8">
  <stop offset="0" stop-color="#fbbf24"/>
  <stop offset="0.25" stop-color="#f97316"/>
  <stop offset="0.55" stop-color="#b91c1c"/>
  <stop offset="0.8" stop-color="#3d0806"/>
  <stop offset="1" stop-color="#0a0203"/>
</radialGradient>
<radialGradient id="cod-core" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.5" stop-color="#fbbf24" stop-opacity="0.9"/>
  <stop offset="1" stop-color="#dc2626" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="800" height="480" fill="url(#cod-bg)"/>
<!-- огромная вспышка -->
<circle cx="540" cy="230" r="230" fill="url(#cod-core)" opacity="0.7"/>
<circle cx="540" cy="230" r="110" fill="#fff5b0" opacity="0.85"/>
<circle cx="540" cy="230" r="50" fill="#fff"/>
<!-- столб дыма -->
<ellipse cx="380" cy="60" rx="200" ry="50" fill="#1a0605" opacity="0.7"/>
<ellipse cx="180" cy="80" rx="150" ry="40" fill="#1a0605" opacity="0.6"/>
<ellipse cx="660" cy="40" rx="150" ry="35" fill="#1a0605" opacity="0.5"/>
<!-- силуэт солдата -->
<g transform="translate(360 250)" fill="#050101">
<ellipse cx="0" cy="-24" rx="28" ry="20"/>
<path d="M-28 -6 L28 -6 L24 88 L-24 88 Z"/>
<path d="M-24 15 L-65 40 L-60 55 L-20 42 Z"/>
<path d="M24 15 L68 42 L63 58 L20 45 Z"/>
<rect x="52" y="30" width="90" height="9" fill="#1a0605"/>
<rect x="28" y="26" width="30" height="18" fill="#0a0302"/>
<path d="M-24 88 L-20 140 L-10 140 L-6 88 Z"/>
<path d="M6 88 L10 140 L20 140 L24 88 Z"/>
</g>
<!-- второй солдат справа далеко -->
<g transform="translate(700 340) scale(0.42)" fill="#1a0605" opacity="0.8">
<ellipse cx="0" cy="-24" rx="28" ry="20"/>
<path d="M-28 -6 L28 -6 L24 88 L-24 88 Z"/>
<rect x="28" y="30" width="80" height="9"/>
</g>
<!-- осколки -->
<g fill="#050101">
<circle cx="440" cy="130" r="4"/><circle cx="500" cy="100" r="3"/>
<circle cx="620" cy="120" r="4"/><circle cx="660" cy="170" r="3"/>
<circle cx="420" cy="240" r="3"/><circle cx="630" cy="260" r="4"/>
</g>
<!-- земля -->
<path d="M0 400 L800 400 L800 480 L0 480 Z" fill="#0a0302"/>
<path d="M0 415 Q200 405 400 415 Q600 425 800 415 L800 480 L0 480 Z" fill="#050101"/>
<!-- искры -->
<g fill="#fff5b0" opacity="0.9">
<circle cx="380" cy="150" r="2.5"/><circle cx="560" cy="180" r="2"/>
<circle cx="660" cy="140" r="3"/><circle cx="600" cy="280" r="2"/>
<circle cx="480" cy="320" r="2"/><circle cx="700" cy="220" r="2"/>
</g>
</svg>`;