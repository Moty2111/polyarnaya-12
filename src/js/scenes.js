// Двенадцать бумажных мини-сценок для окон дома.
// Каждая — самостоятельный SVG 100×120 в тёплой палитре; фон и виньетка берутся из <defs> в index.html.

const BG = '<rect width="100" height="120" fill="url(#gLit)"/><rect width="100" height="120" fill="url(#gVig)"/>';

const SCENES = {
  cat: `
    ${BG}
    <rect x="0" y="86" width="100" height="34" fill="#C97A3E"/>
    <rect x="0" y="83" width="100" height="7" fill="#F8E6C2"/>
    <path d="M0 0 H23 Q17 22 15 44 Q13 68 5 82 H0 Z" fill="#C0453A"/>
    <path d="M100 0 H77 Q83 22 85 44 Q87 68 95 82 H100 Z" fill="#C0453A"/>
    <g class="sc-cat">
      <path class="sc-cat__tail" d="M72 85 Q90 82 86 69" fill="none" stroke="#5B3223" stroke-width="7" stroke-linecap="round"/>
      <ellipse class="sc-cat__body" cx="53" cy="78" rx="27" ry="13" fill="#5B3223"/>
      <path d="M34 73 L29 59 L42 65 Z" fill="#5B3223"/>
      <path d="M49 66 L53 53 L61 64 Z" fill="#5B3223"/>
      <circle cx="41" cy="74" r="12" fill="#5B3223"/>
      <path d="M34 69 L32 63 L38 66 Z" fill="#E8A26A" opacity=".75"/>
      <path d="M48 66 L51 60 L55 66 Z" fill="#E8A26A" opacity=".75"/>
      <path d="M35 76 q3 3 6 0 M43 76 q3 3 6 0" fill="none" stroke="#FFE7B3" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M42 80 l-2 2 M44 80 l2 2" stroke="#FFE7B3" stroke-width="1.2" stroke-linecap="round" opacity=".75"/>
    </g>
    <circle cx="20" cy="28" r="2" fill="#FFF0D2" class="sc-dot"/>
    <circle cx="78" cy="22" r="1.6" fill="#FFF0D2" class="sc-dot sc-dot--2"/>`,

  tea: `
    ${BG}
    <rect x="0" y="87" width="100" height="33" fill="#B96B3A"/>
    <rect x="0" y="84" width="100" height="6" fill="#F8E6C2"/>
    <path d="M35 56 Q50 36 65 56" fill="none" stroke="#6B3320" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M27 87 Q20 66 31 54 Q50 42 69 54 Q80 66 73 87 Z" fill="#C6473A"/>
    <path d="M33 62 Q31 72 33 82" fill="none" stroke="#F08E7E" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M72 66 L88 51 L92 57 L78 77 Z" fill="#C6473A"/>
    <path d="M39 53 Q50 42 61 53 Z" fill="#A83830"/>
    <ellipse cx="50" cy="52" rx="16" ry="3.6" fill="#A83830"/>
    <circle cx="50" cy="46" r="3.6" fill="#FFE7B3"/>
    <path d="M90 45 q5 -7 0 -13 q-5 -6 1 -12" fill="none" stroke="#FFF3DA" stroke-width="2.5" stroke-linecap="round" class="sc-steam sc-steam--1"/>
    <path d="M84 40 q4 -6 0 -11" fill="none" stroke="#FFF3DA" stroke-width="2" stroke-linecap="round" class="sc-steam sc-steam--2"/>
    <ellipse cx="16" cy="90" rx="13" ry="3" fill="#F3D9B0"/>
    <path d="M8 76 h16 v9 q-8 7 -16 0 Z" fill="#FFF0D2"/>
    <path d="M24 79 q6 0 6 4 q-6 1 -6 -4" fill="none" stroke="#FFF0D2" stroke-width="2"/>
    <path d="M16 70 q4 -6 0 -10 q-4 -5 1 -9" fill="none" stroke="#FFF3DA" stroke-width="2" stroke-linecap="round" class="sc-steam sc-steam--3"/>
    <ellipse cx="84" cy="90" rx="13" ry="3" fill="#F3D9B0"/>
    <path d="M76 76 h16 v9 q-8 7 -16 0 Z" fill="#FFF0D2"/>
    <path d="M76 79 q-6 0 -6 4 q6 1 6 -4" fill="none" stroke="#FFF0D2" stroke-width="2"/>
    <path d="M84 70 q4 -6 0 -10 q-4 -5 1 -9" fill="none" stroke="#FFF3DA" stroke-width="2" stroke-linecap="round" class="sc-steam sc-steam--4"/>`,

  tree: `
    ${BG}
    <rect x="0" y="101" width="100" height="19" fill="#B96B3A"/>
    <rect x="0" y="98" width="100" height="6" fill="#F8E6C2"/>
    <rect x="46" y="92" width="8" height="14" fill="#5B3223"/>
    <path d="M50 22 L34 50 L66 50 Z" fill="#2F5D57"/>
    <path d="M50 42 L26 74 L74 74 Z" fill="#2A544F"/>
    <path d="M50 64 L17 101 L83 101 Z" fill="#244A47"/>
    <path d="M50 22 L44 33 L50 31 Z M34 50 L41 45 L45 50 Z M26 74 L36 66 L42 74 Z M17 101 L30 89 L38 101 Z" fill="#3C7169" opacity=".85"/>
    <path class="sc-star-top" d="M50 6 L52.6 15.4 L62 18 L52.6 20.6 L50 30 L47.4 20.6 L38 18 L47.4 15.4 Z" fill="#FFF3D0"/>
    <g class="sc-orn">
      <circle cx="40" cy="44" r="3.6" fill="#D24B3E"/>
      <circle cx="59" cy="56" r="4" fill="#FFE7B3" class="sc-orn sc-orn--2"/>
      <circle cx="34" cy="74" r="4.2" fill="#D24B3E" class="sc-orn sc-orn--3"/>
      <circle cx="66" cy="82" r="3.8" fill="#FFF3D0" class="sc-orn sc-orn--2"/>
      <circle cx="48" cy="88" r="3.4" fill="#D24B3E" class="sc-orn sc-orn--3"/>
      <circle cx="60" cy="35" r="2.8" fill="#FFF3D0" class="sc-orn sc-orn--2"/>
      <circle cx="27" cy="93" r="2.6" fill="#FFE7B3" class="sc-orn sc-orn--3"/>
    </g>
    <path d="M50 22 l-14 27 M50 42 l-22 31 M50 64 l-30 36" fill="none" stroke="#FFE7B3" stroke-width="1" opacity=".25"/>`,

  book: `
    ${BG}
    <rect x="0" y="100" width="100" height="20" fill="#B96B3A"/>
    <polygon points="76,48 54,86 100,86 92,48" fill="#FFF3DA" opacity=".22" class="sc-beam"/>
    <line x1="84" y1="44" x2="84" y2="95" stroke="#5B3223" stroke-width="2.5"/>
    <ellipse cx="84" cy="96" rx="11" ry="3" fill="#5B3223"/>
    <polygon points="70,30 98,30 93,48 75,48" fill="#D24B3E"/>
    <ellipse cx="84" cy="50" rx="5" ry="2.4" fill="#FFF3DA" class="sc-bulb"/>
    <path d="M8 102 V72 Q8 61 18 61 Q28 61 28 72 V79 H66 V72 Q66 61 76 61 Q86 61 86 72 V102 Z" fill="#9A5233"/>
    <path d="M8 102 V84 Q8 76 16 76 Q22 76 22 84 V102 Z" fill="#B4643F"/>
    <circle cx="47" cy="48" r="10.5" fill="#4B2A20"/>
    <path d="M39 44 Q47 32 55 44" fill="#6B3B2A"/>
    <path d="M30 86 Q32 64 47 58 Q62 64 64 86 Z" fill="#6B3B2A"/>
    <path d="M36 62 Q46 58 55 64 Q64 58 74 62 L74 78 Q64 74 55 80 Q46 74 36 78 Z" fill="#FFF6E4" stroke="#8C4A2F" stroke-width="1.2" stroke-linejoin="round" class="sc-book"/>
    <line x1="55" y1="64" x2="55" y2="80" stroke="#8C4A2F" stroke-width="1.2"/>
    <path d="M40 67 L51 69 M40 71 L51 73 M59 69 L70 67 M59 73 L70 71" stroke="#C9A77C" stroke-width=".9" opacity=".8"/>`,

  knit: `
    ${BG}
    <rect x="0" y="98" width="100" height="22" fill="#B96B3A"/>
    <rect x="0" y="94" width="100" height="6" fill="#F8E6C2"/>
    <g class="sc-knit">
      <path d="M66 76 Q76 68 82 78 L82 98 Q74 104 64 98 Z" fill="#F3E7D3" opacity=".85"/>
      <path d="M65 82 H82 M65 88 H82 M65 94 H81" stroke="#C6473A" stroke-width="2.4" opacity=".8"/>
      <circle cx="33" cy="82" r="18" fill="#C6473A"/>
      <path d="M16 78 Q33 66 50 82 M14 87 Q34 76 52 90 M25 67 Q32 80 40 96 M42 68 Q36 82 28 96" fill="none" stroke="#F3A08F" stroke-width="1.6" opacity=".8"/>
      <circle cx="67" cy="88" r="12" fill="#F3E7D3"/>
      <path d="M57 83 Q67 78 77 88 M58 92 Q67 86 76 94 M62 98 Q68 88 72 79" fill="none" stroke="#C6473A" stroke-width="1.4" opacity=".8"/>
      <g class="sc-needles">
        <line x1="16" y1="46" x2="76" y2="96" stroke="#5B3223" stroke-width="3" stroke-linecap="round"/>
        <line x1="84" y1="44" x2="24" y2="96" stroke="#5B3223" stroke-width="3" stroke-linecap="round"/>
        <circle cx="15" cy="45" r="4" fill="#FFE7B3"/>
        <circle cx="85" cy="43" r="4" fill="#FFE7B3"/>
      </g>
    </g>
    <path d="M78 24 q5 -6 0 -12 q-4 -5 1 -9" fill="none" stroke="#FFF3DA" stroke-width="2" stroke-linecap="round" opacity=".65"/>`,

  bird: `
    ${BG}
    <circle cx="72" cy="28" r="22" fill="#FFF3DA" opacity=".3"/>
    <path d="M0 86 Q28 79 58 83 Q80 85 100 77" fill="none" stroke="#5B3223" stroke-width="5" stroke-linecap="round"/>
    <path d="M6 81 Q30 75 56 79" fill="none" stroke="#F8F0E4" stroke-width="3" stroke-linecap="round"/>
    <g class="sc-bird">
      <path d="M46 87 v7 M57 87 v7" stroke="#5B3223" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M66 73 L87 80 L85 89 L64 84 Z" fill="#23222B"/>
      <ellipse cx="53" cy="70" rx="18" ry="16" fill="#2A2A35"/>
      <path d="M38 73 Q47 59 62 71 Q64 91 48 93 Q35 87 38 73 Z" fill="#D24B3E"/>
      <circle cx="39" cy="56" r="10" fill="#1F1F29"/>
      <path d="M29 55 L20 59 L30 62 Z" fill="#FFD98A"/>
      <circle cx="38" cy="54" r="1.5" fill="#FFF3DA"/>
      <ellipse cx="60" cy="72" rx="12" ry="7" transform="rotate(-18 60 72)" fill="#3B3F52"/>
      <path d="M53 70 Q61 74 67 80" fill="none" stroke="#5B607A" stroke-width="1.2" opacity=".8"/>
    </g>
    <path d="M20 78 v9 M20 87 l-5 3 M20 87 l5 3" stroke="#5B3223" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    <circle cx="16" cy="28" r="2" fill="#FFF3DA" class="sc-dot"/>
    <circle cx="30" cy="40" r="1.6" fill="#FFF3DA" class="sc-dot sc-dot--2"/>
    <circle cx="84" cy="48" r="1.8" fill="#FFF3DA" class="sc-dot sc-dot--3"/>`,

  candle: `
    ${BG}
    <circle cx="50.5" cy="44" r="27" fill="url(#gFlame)" class="sc-halo"/>
    <rect x="0" y="101" width="100" height="19" fill="#B96B3A"/>
    <rect x="0" y="98" width="100" height="5" fill="#F8E6C2"/>
    <rect x="44" y="56" width="13" height="42" rx="4" fill="#FFF0D2"/>
    <path d="M44 66 q4 5 3 11 M56 60 q-3 4 -2 9" fill="none" stroke="#F3D9B0" stroke-width="2" stroke-linecap="round"/>
    <line x1="50.5" y1="56" x2="50.5" y2="51" stroke="#5B3223" stroke-width="1.6"/>
    <g class="sc-flame">
      <path d="M50.5 29 Q60 43 50.5 55 Q41 43 50.5 29 Z" fill="#FFB347"/>
      <path d="M50.5 40 Q55 46 50.5 53 Q46 46 50.5 40 Z" fill="#FFF6D8"/>
    </g>
    <ellipse cx="50" cy="103" rx="38" ry="8" fill="#F3E7D3"/>
    <g class="sc-fruit">
      <circle cx="32" cy="95" r="9.5" fill="#F2903A"/>
      <path d="M25 92 q4 -5 10 -3" fill="none" stroke="#FFD9A0" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="37" cy="86" rx="4.2" ry="2" transform="rotate(-28 37 86)" fill="#2F5D57"/>
      <circle cx="50" cy="97" r="10.5" fill="#F59A3C"/>
      <path d="M42 94 q5 -5 11 -3" fill="none" stroke="#FFD9A0" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="55" cy="87" rx="4.4" ry="2" transform="rotate(-20 55 87)" fill="#2F5D57"/>
      <circle cx="68" cy="95" r="9.5" fill="#F2903A"/>
      <path d="M61 92 q4 -5 10 -3" fill="none" stroke="#FFD9A0" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="73" cy="86" rx="4.2" ry="2" transform="rotate(-30 73 86)" fill="#2F5D57"/>
    </g>`,

  game: `
    ${BG}
    <rect x="0" y="84" width="100" height="36" fill="#A85C34"/>
    <rect x="0" y="82" width="100" height="5" fill="#C97A3E"/>
    <path d="M0 88 Q4 58 15 57 Q25 61 26 88 Z" fill="#5B3223"/>
    <circle cx="12" cy="44" r="9.5" fill="#4B2A20"/>
    <path d="M6 40 Q12 31 19 40" fill="#6B3B2A"/>
    <path d="M100 88 Q96 60 85 59 Q74 63 74 88 Z" fill="#355E58"/>
    <circle cx="88" cy="46" r="9.5" fill="#4B2A20"/>
    <path d="M82 42 Q88 33 95 42" fill="#F3E7D3" opacity=".8"/>
    <polygon points="22,86 32,66 68,66 78,86" fill="#F3E7D3" stroke="#8C4A2F" stroke-width="1.5" stroke-linejoin="round"/>
    <g opacity=".9">
      <rect x="38" y="70" width="5" height="5" fill="#D24B3E" transform="rotate(20 40 72)"/>
      <rect x="47" y="75" width="5" height="5" fill="#2F5D57" transform="rotate(20 49 77)"/>
      <rect x="56" y="70" width="5" height="5" fill="#D24B3E" transform="rotate(20 58 72)"/>
      <circle cx="36" cy="80" r="2.4" fill="#D24B3E"/>
      <circle cx="50" cy="82" r="2.4" fill="#FFE7B3"/>
      <circle cx="64" cy="80" r="2.4" fill="#2F5D57"/>
    </g>
    <g class="sc-dice">
      <rect x="42" y="46" width="11" height="11" rx="2" fill="#FFF3DA" stroke="#8C4A2F" stroke-width="1"/>
      <circle cx="45.5" cy="49.5" r="1.1" fill="#C6473A"/><circle cx="49.5" cy="53.5" r="1.1" fill="#C6473A"/>
      <rect x="56" y="32" width="10" height="10" rx="2" fill="#FFF3DA" stroke="#8C4A2F" stroke-width="1" transform="rotate(14 61 37)"/>
      <circle cx="62" cy="36" r="1.1" fill="#C6473A"/>
    </g>`,

  wave: `
    ${BG}
    <rect x="0" y="104" width="100" height="16" fill="#B96B3A"/>
    <ellipse cx="50" cy="107" rx="34" ry="7" fill="#D24B3E" opacity=".55"/>
    <path d="M29 105 Q29 64 44 57 Q59 64 60 105 Z" fill="#2F5D57"/>
    <path d="M56 64 L64 86" stroke="#2F5D57" stroke-width="8" stroke-linecap="round" fill="none"/>
    <g class="sc-arm">
      <path d="M56 63 L73 43" stroke="#2F5D57" stroke-width="9" stroke-linecap="round" fill="none"/>
      <circle cx="75" cy="41" r="6.5" fill="#D24B3E"/>
      <path d="M71 39 q4 -3 8 0" stroke="#F08E7E" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    </g>
    <path d="M34 60 Q44 67 54 60 L55 67 Q44 74 33 67 Z" fill="#F3E7D3"/>
    <path d="M35 67 L28 92 L35 94 L41 69 Z" fill="#D24B3E"/>
    <circle cx="44" cy="36" r="12" fill="#E8B48A"/>
    <path d="M32 33 Q44 15 56 33 Z" fill="#D24B3E"/>
    <rect x="31" y="30" width="26" height="6.5" rx="3.2" fill="#F3E7D3"/>
    <circle cx="44" cy="14" r="4.2" fill="#FFF0D2"/>
    <path d="M38 38 q2.5 2.2 5 0 M46 38 q2.5 2.2 5 0" fill="none" stroke="#4B2A20" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M40 44 q4 3.5 8 0" fill="none" stroke="#4B2A20" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="36" cy="42" r="2" fill="#F0A08A" opacity=".6"/>
    <circle cx="52" cy="42" r="2" fill="#F0A08A" opacity=".6"/>`,

  song: `
    ${BG}
    <rect x="0" y="104" width="100" height="16" fill="#A85C34"/>
    <path d="M6 105 Q8 76 20 70 Q32 76 34 105 Z" fill="#7A3F2A"/>
    <circle cx="20" cy="58" r="9.5" fill="#4B2A20"/>
    <path d="M11 54 Q20 42 29 54 Z" fill="#D24B3E"/>
    <path d="M6 76 q6 8 4 18 M34 78 q-2 8 0 16" fill="none" stroke="#B4643F" stroke-width="2" opacity=".5"/>
    <path d="M66 105 Q68 78 80 72 Q92 78 94 105 Z" fill="#355E58"/>
    <circle cx="80" cy="60" r="9.5" fill="#4B2A20"/>
    <path d="M71 56 Q80 44 89 56 Z" fill="#F3E7D3"/>
    <g class="sc-guitar">
      <line x1="55" y1="64" x2="78" y2="33" stroke="#5B3223" stroke-width="5" stroke-linecap="round"/>
      <polygon points="76,22 85,19 88,27 80,33" fill="#4B2A20"/>
      <circle cx="78" cy="22" r="1.2" fill="#FFE7B3"/><circle cx="83" cy="20" r="1.2" fill="#FFE7B3"/><circle cx="86" cy="25" r="1.2" fill="#FFE7B3"/>
      <circle cx="48" cy="84" r="15" fill="#C07A3E" stroke="#8C4A2F" stroke-width="1.2"/>
      <circle cx="49" cy="68" r="11" fill="#C07A3E" stroke="#8C4A2F" stroke-width="1.2"/>
      <circle cx="49" cy="76" r="5" fill="#3B1F16"/>
      <rect x="43" y="88" width="11" height="3" rx="1" fill="#5B3223"/>
      <path d="M47 89 L79 29 M50 89 L81 30 M53 88 L82 32" stroke="#FFE7B3" stroke-width=".7" opacity=".8"/>
    </g>
    <g class="sc-note sc-note--1">
      <ellipse cx="24" cy="29" rx="4.2" ry="3.2" transform="rotate(-20 24 29)" fill="#FFF3DA"/>
      <path d="M28 28 V14 l7 3" fill="none" stroke="#FFF3DA" stroke-width="1.8" stroke-linecap="round"/>
    </g>
    <g class="sc-note sc-note--2">
      <ellipse cx="68" cy="20" rx="3.8" ry="2.9" transform="rotate(-20 68 20)" fill="#FFF3DA"/>
      <path d="M71.5 19 V7 l6 2.5" fill="none" stroke="#FFF3DA" stroke-width="1.7" stroke-linecap="round"/>
    </g>`,

  letter: `
    ${BG}
    <rect x="0" y="85" width="100" height="35" fill="#A85C34"/>
    <rect x="0" y="82" width="100" height="5" fill="#C97A3E"/>
    <path d="M28 31 L66 37 L62 85 L24 79 Z" fill="#FFF6E4" stroke="#D9BC94" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M33 45 L58 49 M32 53 L60 57 M31 61 L56 65 M30 69 L50 72" stroke="#C9A77C" stroke-width="1.5" stroke-linecap="round"/>
    <rect x="8" y="67" width="42" height="27" rx="2" fill="#F3E0BC" stroke="#B98A5A" stroke-width="1.5"/>
    <path d="M8 68 L29 83 L50 68" fill="none" stroke="#B98A5A" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="29" cy="83" r="5.6" fill="#C6473A"/>
    <path d="M29 79.6 L30.2 82 L32.6 82.3 L30.8 84 L31.3 86.4 L29 85.2 L26.7 86.4 L27.2 84 L25.4 82.3 L27.8 82 Z" fill="#FFE7B3"/>
    <g class="sc-quill">
      <path d="M74 78 Q83 49 96 26 Q77 38 70 68 Z" fill="#FFF6E4" stroke="#B98A5A" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M74 78 Q84 50 95 27" fill="none" stroke="#B98A5A" stroke-width="1"/>
      <path d="M80 56 l6 1 M84 46 l5 1 M76 66 l6 1" stroke="#D9BC94" stroke-width="1" stroke-linecap="round"/>
    </g>
    <path d="M68 80 h16 v10 q-8 4 -16 0 Z" fill="#2B3350"/>
    <ellipse cx="76" cy="80" rx="8" ry="2.6" fill="#1A2138"/>`,

  star: `
    ${BG}
    <circle cx="50" cy="46" r="32" fill="url(#gFlame)" opacity=".7"/>
    <line x1="50" y1="0" x2="50" y2="12" stroke="#5B3223" stroke-width="1.5"/>
    <g class="sc-star">
      <path d="M50 10 L58 36 L84 46 L58 54 L50 82 L42 54 L16 46 L42 36 Z" fill="#FFF3D0"/>
      <path d="M50 24 L56 40 L72 46 L56 51 L50 67 L44 51 L28 46 L44 40 Z" fill="#FFC56E"/>
      <circle cx="50" cy="46" r="3.4" fill="#FFF6DC"/>
    </g>
    <line x1="50" y1="82" x2="50" y2="88" stroke="#5B3223" stroke-width="1.5"/>
    <polygon points="38,90 50,82 62,90" fill="#C6473A"/>
    <rect x="41" y="90" width="18" height="20" rx="2" fill="#FFE7B3" stroke="#C6473A" stroke-width="2"/>
    <line x1="50" y1="91" x2="50" y2="109" stroke="#C6473A" stroke-width="1.4"/>
    <rect x="38" y="109" width="24" height="4" rx="2" fill="#A83830"/>
    <circle cx="22" cy="24" r="1.8" fill="#FFF3DA" class="sc-dot"/>
    <circle cx="80" cy="70" r="2" fill="#FFF3DA" class="sc-dot sc-dot--2"/>
    <circle cx="24" cy="90" r="1.5" fill="#FFF3DA" class="sc-dot sc-dot--3"/>`,
};

export function getScene(name) {
  return `<svg class="scene scene--${name}" viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${SCENES[name] || ''}</svg>`;
}
