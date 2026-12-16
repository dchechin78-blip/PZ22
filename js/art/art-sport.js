window.ALOG = window.ALOG || {};
window.ALOG.ART = window.ALOG.ART || {};

window.ALOG.ART.fifa = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="fifa-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1a0a04"/>
  <stop offset="0.3" stop-color="#5e1e0a"/>
  <stop offset="0.6" stop-color="#b91c1c"/>
  <stop offset="0.85" stop-color="#f97316"/>
  <stop offset="1" stop-color="#fbbf24"/>
</linearGradient>
<linearGradient id="fifa-pitch" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#4a2410"/>
  <stop offset="1" stop-color="#1a0a04"/>
</linearGradient>
<radialGradient id="fifa-light" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.5" stop-color="#fbbf24" stop-opacity="0.5"/>
  <stop offset="1" stop-color="#fbbf24" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="800" height="480" fill="url(#fifa-sky)"/>
<!-- трибуны силуэт -->
<path d="M0 220 L800 220 L800 300 L0 300 Z" fill="#0a0402"/>
<g fill="#1a0a04" opacity="0.9">
<circle cx="40" cy="240" r="8"/><circle cx="70" cy="245" r="8"/><circle cx="100" cy="240" r="8"/>
<circle cx="130" cy="246" r="8"/><circle cx="160" cy="240" r="8"/><circle cx="190" cy="245" r="8"/>
<circle cx="220" cy="242" r="8"/><circle cx="250" cy="246" r="8"/><circle cx="280" cy="240" r="8"/>
<circle cx="310" cy="245" r="8"/><circle cx="340" cy="240" r="8"/><circle cx="370" cy="246" r="8"/>
<circle cx="400" cy="242" r="8"/><circle cx="430" cy="245" r="8"/><circle cx="460" cy="240" r="8"/>
<circle cx="490" cy="246" r="8"/><circle cx="520" cy="242" r="8"/><circle cx="550" cy="240" r="8"/>
<circle cx="580" cy="245" r="8"/><circle cx="610" cy="240" r="8"/><circle cx="640" cy="246" r="8"/>
<circle cx="670" cy="242" r="8"/><circle cx="700" cy="240" r="8"/><circle cx="730" cy="245" r="8"/>
<circle cx="760" cy="242" r="8"/>
</g>
<!-- прожекторы -->
<circle cx="100" cy="270" r="70" fill="url(#fifa-light)"/>
<circle cx="700" cy="270" r="70" fill="url(#fifa-light)"/>
<circle cx="100" cy="270" r="10" fill="#fff5b0"/>
<circle cx="700" cy="270" r="10" fill="#fff5b0"/>
<!-- поле -->
<path d="M0 300 L800 300 L800 480 L0 480 Z" fill="url(#fifa-pitch)"/>
<g stroke="#fbbf24" stroke-width="2" opacity="0.65" fill="none">
<line x1="0" y1="370" x2="800" y2="370"/>
<line x1="0" y1="440" x2="800" y2="440"/>
<circle cx="400" cy="400" r="55"/>
<line x1="400" y1="300" x2="400" y2="460"/>
<rect x="30" y="380" width="90" height="80"/>
<rect x="680" y="380" width="90" height="80"/>
</g>
<!-- тени травы -->
<g fill="#0a0402" opacity="0.3">
<rect y="335" width="800" height="6"/><rect y="395" width="800" height="6"/>
<rect y="450" width="800" height="6"/>
</g>
<!-- мяч -->
<g transform="translate(400 400)">
<circle cx="0" cy="0" r="32" fill="#f2e2cd"/>
<path d="M-15 -17 L-6 -6 L-17 0 Z" fill="#0a0402"/>
<path d="M15 -17 L6 -6 L17 0 Z" fill="#0a0402"/>
<path d="M0 11 L-9 21 L9 21 Z" fill="#0a0402"/>
<path d="M-23 -5 L-25 6 L-13 10 Z" fill="#0a0402"/>
<path d="M23 -5 L25 6 L13 10 Z" fill="#0a0402"/>
</g>
<!-- снег -->
<g fill="#fff5b0" opacity="0.8">
<circle cx="70" cy="120" r="3"/><circle cx="180" cy="160" r="2"/>
<circle cx="300" cy="100" r="3"/><circle cx="420" cy="140" r="2"/>
<circle cx="540" cy="110" r="3"/><circle cx="640" cy="170" r="2"/>
<circle cx="740" cy="120" r="3"/><circle cx="130" cy="200" r="2"/>
<circle cx="360" cy="180" r="2"/><circle cx="490" cy="200" r="2"/>
</g>
</svg>`;

window.ALOG.ART.forza = `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="fz-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3d0806"/>
  <stop offset="0.28" stop-color="#7f1d1d"/>
  <stop offset="0.5" stop-color="#b91c1c"/>
  <stop offset="0.72" stop-color="#f97316"/>
  <stop offset="0.9" stop-color="#fbbf24"/>
  <stop offset="1" stop-color="#fff5b0"/>
</linearGradient>
<radialGradient id="fz-sun" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#fff5b0"/>
  <stop offset="0.4" stop-color="#fbbf24" stop-opacity="0.9"/>
  <stop offset="1" stop-color="#dc2626" stop-opacity="0"/>
</radialGradient>
<linearGradient id="fz-ground" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3d1408"/>
  <stop offset="1" stop-color="#0a0203"/>
</linearGradient>
<linearGradient id="fz-car" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#dc2626"/>
  <stop offset="0.5" stop-color="#b91c1c"/>
  <stop offset="1" stop-color="#7f1d1d"/>
</linearGradient>
</defs>
<rect width="800" height="480" fill="url(#fz-sky)"/>
<circle cx="400" cy="330" r="200" fill="url(#fz-sun)"/>
<circle cx="400" cy="330" r="70" fill="#fff5b0"/>
<!-- облака -->
<ellipse cx="200" cy="100" rx="120" ry="14" fill="#7f1d1d" opacity="0.5"/>
<ellipse cx="600" cy="130" rx="140" ry="16" fill="#b91c1c" opacity="0.4"/>
<ellipse cx="400" cy="70" rx="100" ry="10" fill="#5e1e0a" opacity="0.5"/>
<!-- пальмы -->
<g stroke="#0a0203" stroke-width="6" fill="none">
<path d="M80 340 Q80 270 76 220"/>
<path d="M76 220 Q55 210 40 205"/>
<path d="M76 220 Q100 205 115 200"/>
<path d="M76 220 Q62 195 55 178"/>
<path d="M76 220 Q100 195 105 178"/>
</g>
<g stroke="#0a0203" stroke-width="6" fill="none">
<path d="M720 340 Q720 280 724 235"/>
<path d="M724 235 Q705 222 688 218"/>
<path d="M724 235 Q748 220 762 215"/>
<path d="M724 235 Q715 210 708 195"/>
<path d="M724 235 Q745 215 755 198"/>
</g>
<!-- земля -->
<path d="M0 340 L800 340 L800 480 L0 480 Z" fill="url(#fz-ground)"/>
<!-- дорога -->
<path d="M0 380 L800 380 L800 460 L0 460 Z" fill="#1a0605"/>
<line x1="0" y1="420" x2="800" y2="420" stroke="#fbbf24" stroke-width="3" stroke-dasharray="35 25" opacity="0.8"/>
<!-- спорткар -->
<g transform="translate(400 355)">
<path d="M-150 25 L-140 -10 L-85 -32 L-40 -55 L40 -55 L85 -32 L125 -10 L150 25 L150 45 L-150 45 Z" fill="url(#fz-car)"/>
<path d="M-30 -48 L10 -48 L30 -22 L-40 -22 Z" fill="#0a0203"/>
<path d="M40 -48 L70 -38 L90 -18 L40 -18 Z" fill="#0a0203"/>
<path d="M-55 -45 L-30 -48 L-42 -18 L-85 -18 Z" fill="#0a0203" opacity="0.7"/>
<ellipse cx="-140" cy="12" rx="9" ry="7" fill="#fff5b0"/>
<ellipse cx="140" cy="12" rx="9" ry="7" fill="#ef4444"/>
<rect x="-146" y="32" width="14" height="10" fill="#0a0203"/>
<rect x="132" y="32" width="14" height="10" fill="#0a0203"/>
<circle cx="-90" cy="45" r="30" fill="#050101"/>
<circle cx="-90" cy="45" r="17" fill="#3d1408"/>
<circle cx="-90" cy="45" r="8" fill="#a8907c"/>
<circle cx="90" cy="45" r="30" fill="#050101"/>
<circle cx="90" cy="45" r="17" fill="#3d1408"/>
<circle cx="90" cy="45" r="8" fill="#a8907c"/>
</g>
<!-- линии скорости -->
<g stroke="#fbbf24" stroke-width="3" opacity="0.35">
<line x1="30" y1="370" x2="200" y2="370"/>
<line x1="50" y1="390" x2="180" y2="390"/>
<line x1="10" y1="410" x2="220" y2="410"/>
<line x1="620" y1="380" x2="780" y2="380"/>
<line x1="640" y1="400" x2="770" y2="400"/>
</g>
<!-- пыль -->
<g fill="#fbbf24" opacity="0.5">
<circle cx="300" cy="440" r="5"/><circle cx="260" cy="450" r="4"/>
<circle cx="540" cy="434" r="5"/><circle cx="500" cy="450" r="4"/>
</g>
</svg>`;