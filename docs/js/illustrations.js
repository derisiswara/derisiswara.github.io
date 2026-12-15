/**
 * ============================================================================
 * BESPOKE EDITORIAL ILLUSTRATIONS (GENDER-NEUTRAL SAGE / TERRACOTTA / FOREST)
 * Rendered directly as crisp inline SVGs so they work identically everywhere
 * (GitHub Pages, local Python server, file://, Nginx) with zero MIME issues.
 * ============================================================================
 */
window.PORTFOLIO_ILLUSTRATIONS = {
  desk: `<svg class="ec-slide__bg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sunlit econometrician desk illustration">
  <defs>
    <linearGradient id="bgSageWarm" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1A2922"/>
      <stop offset="52%" stop-color="#275B4D"/>
      <stop offset="100%" stop-color="#8EB99D"/>
    </linearGradient>
    <linearGradient id="sunBeam" x1="0.8" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#F5CA45" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#FFFDF8" stop-opacity="0"/>
    </linearGradient>
    <pattern id="dotGrid" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.4" fill="#1E2A24" opacity="0.18"/>
    </pattern>
    <filter id="softShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="7" dy="7" stdDeviation="0" flood-color="#1E2A24" flood-opacity="0.9"/>
    </filter>
  </defs>
  <rect width="1280" height="720" fill="url(#bgSageWarm)"/>
  <path d="M0 175 L1280 95 L1280 720 L0 720 Z" fill="#DCEADF" opacity="0.22"/>
  <polygon points="780,0 1280,0 1280,580 420,720" fill="url(#sunBeam)"/>
  <circle cx="970" cy="210" r="240" fill="none" stroke="#FFFDF8" stroke-width="2" stroke-dasharray="7 9" opacity="0.32"/>
  <circle cx="970" cy="210" r="165" fill="none" stroke="#F5CA45" stroke-width="2.5" opacity="0.45"/>

  <!-- Sky Window Frame top-right -->
  <g transform="translate(880, 36)" filter="url(#softShadow)">
    <rect x="0" y="0" width="330" height="205" rx="22" fill="#C5DFEC" stroke="#1E2A24" stroke-width="4.5"/>
    <circle cx="248" cy="64" r="34" fill="#F5CA45" stroke="#1E2A24" stroke-width="3.5"/>
    <path d="M46 118 Q62 92 92 98 Q112 72 148 88 Q174 86 184 110 Q202 114 196 132 L46 132 Z" fill="#FFFDF8" stroke="#1E2A24" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M188 156 Q204 136 232 142 Q256 126 280 144 Q298 148 292 164 L188 164 Z" fill="#FFFDF8" stroke="#1E2A24" stroke-width="3" stroke-linejoin="round"/>
    <line x1="165" y1="0" x2="165" y2="205" stroke="#1E2A24" stroke-width="4.5"/>
    <line x1="0" y1="108" x2="330" y2="108" stroke="#1E2A24" stroke-width="4.5"/>
  </g>

  <!-- Stack of Econometrics Books -->
  <g transform="translate(960, 495) rotate(-5)" filter="url(#softShadow)">
    <rect x="0" y="76" width="235" height="52" rx="10" fill="#C5DFEC" stroke="#1E2A24" stroke-width="4"/>
    <rect x="24" y="92" width="82" height="10" rx="5" fill="#1E2A24" opacity="0.35"/>
    <rect x="14" y="34" width="218" height="46" rx="10" fill="#F5CA45" stroke="#1E2A24" stroke-width="4"/>
    <rect x="38" y="51" width="110" height="9" rx="4.5" fill="#1E2A24" opacity="0.4"/>
    <rect x="28" y="-6" width="196" height="44" rx="10" fill="#C95B34" stroke="#1E2A24" stroke-width="4"/>
    <rect x="52" y="10" width="94" height="9" rx="4.5" fill="#FFFDF8" opacity="0.72"/>
  </g>

  <!-- Open Econometrics Spiral Notebook -->
  <g transform="translate(615, 228) rotate(-3.5)" filter="url(#softShadow)">
    <rect x="0" y="0" width="420" height="330" rx="22" fill="#FFFDF8" stroke="#1E2A24" stroke-width="4.5"/>
    <rect x="14" y="14" width="392" height="302" rx="14" fill="url(#dotGrid)"/>
    <line x1="210" y1="0" x2="210" y2="330" stroke="#1E2A24" stroke-width="3.5" stroke-dasharray="10 8"/>
    <g fill="#F5CA45" stroke="#1E2A24" stroke-width="3">
      <rect x="196" y="34" width="28" height="12" rx="6"/>
      <rect x="196" y="84" width="28" height="12" rx="6"/>
      <rect x="196" y="134" width="28" height="12" rx="6"/>
      <rect x="196" y="184" width="28" height="12" rx="6"/>
      <rect x="196" y="234" width="28" height="12" rx="6"/>
      <rect x="196" y="284" width="28" height="12" rx="6"/>
    </g>

    <!-- Left Page: Regression Scatter Plot -->
    <rect x="28" y="34" width="154" height="18" rx="9" fill="#DCEADF" stroke="#1E2A24" stroke-width="2.5"/>
    <path d="M40 245 L40 84 M40 245 L182 245" fill="none" stroke="#1E2A24" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M48 228 Q112 184 176 112 L176 150 Q112 204 48 242 Z" fill="#9AC4A9" opacity="0.58"/>
    <path d="M48 235 L176 130" stroke="#C95B34" stroke-width="4.5" stroke-linecap="round"/>
    <g fill="#1E2A24">
      <circle cx="62" cy="218" r="5"/><circle cx="78" cy="226" r="5"/><circle cx="89" cy="196" r="5"/>
      <circle cx="106" cy="204" r="5"/><circle cx="118" cy="172" r="5"/><circle cx="132" cy="182" r="5"/>
      <circle cx="148" cy="148" r="5"/><circle cx="163" cy="134" r="5"/><circle cx="171" cy="154" r="5"/>
    </g>
    <line x1="40" y1="274" x2="155" y2="274" stroke="#1E2A24" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
    <line x1="40" y1="292" x2="120" y2="292" stroke="#1E2A24" stroke-width="3" stroke-linecap="round" opacity="0.45"/>

    <!-- Right Page: Causal Network & Bell Curve -->
    <rect x="240" y="34" width="146" height="18" rx="9" fill="#C5DFEC" stroke="#1E2A24" stroke-width="2.5"/>
    <circle cx="266" cy="112" r="22" fill="#F5CA45" stroke="#1E2A24" stroke-width="3.5"/>
    <circle cx="328" cy="112" r="22" fill="#9AC4A9" stroke="#1E2A24" stroke-width="3.5"/>
    <circle cx="378" cy="176" r="22" fill="#C5DFEC" stroke="#1E2A24" stroke-width="3.5"/>
    <path d="M289 112 L303 112" stroke="#1E2A24" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M342 130 L363 156" stroke="#1E2A24" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M242 268 C268 268, 282 204, 314 204 C346 204, 360 268, 388 268" fill="#DCEADF" stroke="#1E2A24" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="238" y1="268" x2="392" y2="268" stroke="#1E2A24" stroke-width="3" stroke-linecap="round"/>
    <line x1="314" y1="204" x2="314" y2="268" stroke="#C95B34" stroke-width="2.5" stroke-dasharray="5 5"/>
    <line x1="242" y1="292" x2="358" y2="292" stroke="#1E2A24" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
  </g>

  <!-- Steaming Ceramic Coffee Mug -->
  <g transform="translate(1078, 288)" filter="url(#softShadow)">
    <path d="M44 -14 Q32 -36 46 -56 Q60 -76 46 -94" fill="none" stroke="#FFFDF8" stroke-width="4.5" stroke-linecap="round" opacity="0.9"/>
    <path d="M74 -8 Q62 -30 76 -48 Q88 -66 76 -84" fill="none" stroke="#F5CA45" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
    <path d="M110 38 C144 38, 144 102, 110 102" fill="none" stroke="#1E2A24" stroke-width="11" stroke-linecap="round"/>
    <path d="M110 38 C144 38, 144 102, 110 102" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>
    <rect x="6" y="16" width="106" height="118" rx="20" fill="#FFFDF8" stroke="#1E2A24" stroke-width="4.5"/>
    <rect x="6" y="54" width="106" height="44" fill="#F5CA45" stroke="#1E2A24" stroke-width="3.5"/>
    <ellipse cx="59" cy="18" rx="52" ry="15" fill="#1E2A24" stroke="#1E2A24" stroke-width="4"/>
    <ellipse cx="59" cy="18" rx="40" ry="9" fill="#5D3A28"/>
  </g>

  <!-- Brass Fountain Pen -->
  <g transform="translate(650, 610) rotate(-14)" filter="url(#softShadow)">
    <rect x="0" y="0" width="215" height="22" rx="11" fill="#F5CA45" stroke="#1E2A24" stroke-width="3.5"/>
    <polygon points="215,2 252,11 215,20" fill="#FFFDF8" stroke="#1E2A24" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="230" cy="11" r="2.6" fill="#1E2A24"/>
    <rect x="44" y="0" width="14" height="22" fill="#C95B34" stroke="#1E2A24" stroke-width="3"/>
  </g>

  <!-- Potted Plant in Terracotta Pot -->
  <g transform="translate(888, 594)">
    <path d="M18 32 C-12 -18, 16 -46, 36 -8 C40 -54, 78 -44, 62 12 C94 -22, 112 8, 72 36 Z" fill="#77B988" stroke="#1E2A24" stroke-width="4" stroke-linejoin="round"/>
    <path d="M14 34 L82 34 L72 96 L24 96 Z" fill="#C95B34" stroke="#1E2A24" stroke-width="4" stroke-linejoin="round"/>
    <rect x="8" y="22" width="80" height="16" rx="8" fill="#E39B7E" stroke="#1E2A24" stroke-width="4"/>
  </g>

  <!-- Whimsical Sparkles -->
  <g fill="#F5CA45" stroke="#1E2A24" stroke-width="2.5">
    <path d="M620 120 L628 138 L646 146 L628 154 L620 172 L612 154 L594 146 L612 138 Z"/>
    <path d="M1195 450 L1201 462 L1213 468 L1201 474 L1195 486 L1189 474 L1177 468 L1189 462 Z" fill="#FFFDF8"/>
  </g>
</svg>`,

  city: `<svg class="ec-slide__bg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Indonesian regional economy and street corner cafe illustration">
  <defs>
    <linearGradient id="skyEarthy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1A2922"/>
      <stop offset="46%" stop-color="#28564D"/>
      <stop offset="80%" stop-color="#7FAEA2"/>
      <stop offset="100%" stop-color="#F5CA45"/>
    </linearGradient>
    <filter id="dropHard" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="6" dy="6" stdDeviation="0" flood-color="#1E2A24" flood-opacity="0.88"/>
    </filter>
  </defs>
  <rect width="1280" height="720" fill="url(#skyEarthy)"/>
  <circle cx="965" cy="185" r="118" fill="#F5CA45" stroke="#1E2A24" stroke-width="4.5"/>
  <circle cx="965" cy="185" r="154" fill="none" stroke="#FFFDF8" stroke-width="2.5" stroke-dasharray="10 10" opacity="0.48"/>
  <path d="M510 210 Q600 185 670 218 T830 142 T1020 112 T1220 74" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round" opacity="0.85"/>
  <g fill="#F5CA45" stroke="#1E2A24" stroke-width="3">
    <circle cx="670" cy="218" r="8"/><circle cx="830" cy="142" r="8"/><circle cx="1020" cy="112" r="8"/><circle cx="1220" cy="74" r="9"/>
  </g>
  <g fill="#FFFDF8" stroke="#1E2A24" stroke-width="3.5" stroke-linejoin="round">
    <path d="M620 112 Q640 80 676 90 Q704 66 742 86 Q768 88 764 114 Z"/>
    <path d="M1070 226 Q1086 202 1116 208 Q1138 188 1170 206 Q1190 210 1186 228 Z"/>
  </g>
  <rect x="0" y="555" width="1280" height="165" fill="#DCEADF" stroke="#1E2A24" stroke-width="4.5"/>
  <line x1="0" y1="628" x2="1280" y2="628" stroke="#1E2A24" stroke-width="3" stroke-dasharray="26 18" opacity="0.45"/>
  <g fill="#26433B" stroke="#1E2A24" stroke-width="3.5">
    <rect x="520" y="340" width="95" height="215" rx="8"/>
    <rect x="605" y="295" width="110" height="260" rx="8"/>
    <rect x="1090" y="280" width="130" height="275" rx="8"/>
  </g>
  <g transform="translate(690, 265)" filter="url(#dropHard)">
    <rect x="0" y="42" width="380" height="248" rx="18" fill="#FFFDF8" stroke="#1E2A24" stroke-width="4.5"/>
    <polygon points="-24,52 190,-26 404,52" fill="#C95B34" stroke="#1E2A24" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="42" y="78" width="76" height="62" rx="12" fill="#C5DFEC" stroke="#1E2A24" stroke-width="3.5"/>
    <rect x="152" y="78" width="76" height="62" rx="12" fill="#F5CA45" stroke="#1E2A24" stroke-width="3.5"/>
    <rect x="262" y="78" width="76" height="62" rx="12" fill="#C5DFEC" stroke="#1E2A24" stroke-width="3.5"/>
    <g stroke="#1E2A24" stroke-width="3.5" stroke-linejoin="round">
      <path d="M18 164 L362 164 L374 202 L6 202 Z" fill="#F5CA45"/>
      <path d="M64 164 L112 164 L112 202 L64 202 Z" fill="#1F6E5C"/>
      <path d="M166 164 L214 164 L214 202 L166 202 Z" fill="#1F6E5C"/>
      <path d="M268 164 L316 164 L316 202 L268 202 Z" fill="#1F6E5C"/>
    </g>
    <rect x="34" y="202" width="144" height="88" fill="#1E2A24" stroke="#1E2A24" stroke-width="3.5"/>
    <rect x="46" y="216" width="120" height="44" rx="8" fill="#DCEADF"/>
    <rect x="64" y="226" width="32" height="24" rx="5" fill="#C95B34" stroke="#1E2A24" stroke-width="2.5"/>
    <rect x="208" y="202" width="76" height="88" rx="6" fill="#9AC4A9" stroke="#1E2A24" stroke-width="3.5"/>
    <circle cx="270" cy="248" r="4.5" fill="#1E2A24"/>
    <rect x="298" y="202" width="56" height="64" rx="8" fill="#C5DFEC" stroke="#1E2A24" stroke-width="3.5"/>
    <rect x="309" y="240" width="8" height="16" fill="#1E2A24"/>
    <rect x="321" y="228" width="8" height="28" fill="#C95B34"/>
    <rect x="333" y="218" width="8" height="38" fill="#F5CA45"/>
  </g>
  <g transform="translate(612, 438)">
    <path d="M28 60 C-8 14, 10 -12, 36 22 C44 -20, 82 -10, 62 32 C98 10, 102 44, 62 64 Z" fill="#6BB884" stroke="#1E2A24" stroke-width="4" stroke-linejoin="round"/>
    <path d="M22 64 L72 64 L64 118 L30 118 Z" fill="#F5CA45" stroke="#1E2A24" stroke-width="4"/>
  </g>
  <g transform="translate(1110, 424)">
    <path d="M32 66 C-8 12, 14 -16, 42 22 C52 -24, 92 -12, 70 36 C108 12, 114 52, 70 70 Z" fill="#6BB884" stroke="#1E2A24" stroke-width="4" stroke-linejoin="round"/>
    <path d="M26 70 L82 70 L72 132 L36 132 Z" fill="#C95B34" stroke="#1E2A24" stroke-width="4"/>
  </g>
  <g transform="translate(792, 536)" stroke="#1E2A24" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="28" cy="54" r="28" fill="#FFFDF8"/>
    <circle cx="134" cy="54" r="28" fill="#FFFDF8"/>
    <path d="M28 54 L70 16 L124 16 L84 54 Z"/>
    <path d="M134 54 L118 4 L138 4"/>
    <path d="M64 16 L82 16"/>
    <rect x="122" y="12" width="28" height="22" rx="4" fill="#F5CA45"/>
  </g>
  <g transform="translate(990, 492)" stroke="#1E2A24" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="24" cy="20" r="14" fill="#F4C7A6"/>
    <path d="M8 76 C8 44, 40 44, 40 76 Z" fill="#1F6E5C"/>
    <line x1="18" y1="76" x2="14" y2="108"/>
    <line x1="30" y1="76" x2="36" y2="108"/>
    <rect x="38" y="54" width="18" height="22" rx="4" fill="#F5CA45"/>
  </g>
</svg>`,

  portrait: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" style="width:100%; height:auto; display:block;" role="img" aria-label="Editorial portrait illustration of Deri Siswara">
  <defs>
    <pattern id="portraitDots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="5" cy="5" r="1.8" fill="#1F6E5C" opacity="0.18"/>
    </pattern>
  </defs>
  <rect width="640" height="640" fill="#DCEADF"/>
  <rect width="640" height="640" fill="url(#portraitDots)"/>
  <path d="M110 560 L110 260 A210 210 0 0 1 530 260 L530 560 Z" fill="#FFFDF8" stroke="#1E2A24" stroke-width="5"/>
  <circle cx="465" cy="145" r="46" fill="#F5CA45" stroke="#1E2A24" stroke-width="4.5"/>
  <g transform="translate(68, 92) rotate(-8)">
    <rect x="0" y="0" width="114" height="74" rx="16" fill="#C5DFEC" stroke="#1E2A24" stroke-width="4"/>
    <path d="M16 54 C34 54, 42 18, 57 18 C72 18, 80 54, 98 54" fill="none" stroke="#1E2A24" stroke-width="4" stroke-linecap="round"/>
    <line x1="16" y1="54" x2="98" y2="54" stroke="#1E2A24" stroke-width="3"/>
  </g>
  <g transform="translate(492, 248) rotate(9)">
    <rect x="0" y="0" width="92" height="82" rx="16" fill="#F5CA45" stroke="#1E2A24" stroke-width="4"/>
    <rect x="16" y="44" width="14" height="24" rx="3" fill="#FFFDF8" stroke="#1E2A24" stroke-width="3"/>
    <rect x="39" y="28" width="14" height="40" rx="3" fill="#C95B34" stroke="#1E2A24" stroke-width="3"/>
    <rect x="62" y="18" width="14" height="50" rx="3" fill="#C5DFEC" stroke="#1E2A24" stroke-width="3"/>
  </g>
  <g stroke="#1E2A24" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M174 495 C182 378, 244 352, 320 352 C396 352, 458 378, 466 495 Z" fill="#1F6E5C"/>
    <path d="M276 352 L320 412 L364 352 Z" fill="#FFFDF8"/>
    <rect x="296" y="308" width="48" height="54" rx="18" fill="#F4C7A6"/>
    <circle cx="242" cy="252" r="18" fill="#F4C7A6"/>
    <circle cx="398" cy="252" r="18" fill="#F4C7A6"/>
    <rect x="246" y="168" width="148" height="162" rx="68" fill="#F4C7A6"/>
    <path d="M242 232 C236 168, 282 132, 336 136 C386 140, 412 178, 400 232 C386 202, 360 186, 326 190 C288 194, 260 206, 242 232 Z" fill="#1E2A24"/>
    <circle cx="288" cy="248" r="24" fill="#FFFDF8" fill-opacity="0.38"/>
    <circle cx="352" cy="248" r="24" fill="#FFFDF8" fill-opacity="0.38"/>
    <line x1="312" y1="248" x2="328" y2="248"/>
    <circle cx="288" cy="248" r="5" fill="#1E2A24"/>
    <circle cx="352" cy="248" r="5" fill="#1E2A24"/>
    <path d="M302 286 Q320 302 338 286" fill="none"/>
  </g>
  <rect x="34" y="476" width="572" height="130" rx="22" fill="#F5CA45" stroke="#1E2A24" stroke-width="5"/>
  <g transform="translate(208, 392)" stroke="#1E2A24" stroke-width="4.5" stroke-linejoin="round">
    <rect x="0" y="0" width="224" height="134" rx="16" fill="#C5DFEC"/>
    <circle cx="112" cy="67" r="24" fill="#9AC4A9"/>
    <path d="M98 73 L108 61 L116 68 L126 56" fill="none" stroke="#1E2A24" stroke-width="4" stroke-linecap="round"/>
    <rect x="-16" y="130" width="256" height="16" rx="8" fill="#FFFDF8"/>
  </g>
  <g transform="translate(96, 404)" stroke="#1E2A24" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M48 8 L64 -26 L78 -26" fill="none" stroke="#C95B34" stroke-width="6"/>
    <path d="M16 14 L76 14 L68 122 L24 122 Z" fill="#FFFDF8"/>
    <path d="M20 48 L72 48 L68 122 L24 122 Z" fill="#6F442E"/>
    <rect x="28" y="34" width="16" height="16" rx="4" fill="#C5DFEC"/>
    <rect x="46" y="42" width="15" height="15" rx="4" fill="#C5DFEC"/>
  </g>
  <g transform="translate(454, 460) rotate(7)" stroke="#1E2A24" stroke-width="4" stroke-linejoin="round">
    <rect x="0" y="0" width="110" height="84" rx="12" fill="#FFFDF8"/>
    <line x1="18" y1="26" x2="90" y2="26"/>
    <line x1="18" y1="46" x2="82" y2="46"/>
    <line x1="18" y1="64" x2="64" y2="64"/>
  </g>
</svg>`
};
