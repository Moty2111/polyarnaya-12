// Двенадцать бумажных мини-сценок для окон дома.
// Каждая — самостоятельный SVG 100×120 в единой палитре: тёплый фон, чернильно-бирюзовые
// силуэты, рябиновый и янтарный акценты. Фон и виньетка берутся из <defs> в index.html.

const BG = '<rect width="100" height="120" fill="url(#gLit)"/><rect width="100" height="120" fill="url(#gVig)"/>';

const SCENES = {
  // 1. Кот спит клубком на подушке
  cat: `
    ${BG}
    <path d="M0 0 H18 Q12 30 14 62 Q15 88 8 120 H0 Z" fill="#E9A64C"/>
    <path d="M100 0 H82 Q88 30 86 62 Q85 88 92 120 H100 Z" fill="#E9A64C"/>
    <rect x="0" y="96" width="100" height="24" fill="#2F6058"/>
    <rect x="0" y="96" width="100" height="3" fill="#3E756C"/>
    <ellipse cx="52" cy="95" rx="32" ry="8" fill="#FFF6E4"/>
    <ellipse cx="52" cy="93" rx="32" ry="7" fill="#F6E3C4"/>
    <g class="sc-cat">
      <path class="sc-cat__tail" d="M72 90 Q92 88 88 72" fill="none" stroke="#1D3A40" stroke-width="7" stroke-linecap="round"/>
      <ellipse class="sc-cat__body" cx="57" cy="79" rx="24" ry="13" fill="#1D3A40"/>
      <path d="M35 73 L30 59 L43 65 Z" fill="#1D3A40"/>
      <path d="M50 64 L55 51 L62 63 Z" fill="#1D3A40"/>
      <circle cx="41" cy="74" r="12.5" fill="#1D3A40"/>
      <path d="M35 70 L33.5 63.5 L39 66.5 Z" fill="#E9A64C" opacity=".7"/>
      <path d="M48 66.5 L51 60.5 L55 67 Z" fill="#E9A64C" opacity=".7"/>
      <path d="M35 76 q3 3.2 6 0 M43 76 q3 3.2 6 0" fill="none" stroke="#FFF6E4" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M40.5 80.5 l-1.6 1.6 M44.5 80.5 l1.6 1.6" stroke="#FFF6E4" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>
      <path d="M70 76 q6 2 10 8" fill="none" stroke="#2F555C" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    </g>
    <circle cx="22" cy="26" r="2" fill="#FFF6E4" class="sc-dot"/>
    <circle cx="80" cy="20" r="1.6" fill="#FFF6E4" class="sc-dot sc-dot--2"/>
    <path d="M84 40 L86 45 L91 47 L86 49 L84 54 L82 49 L77 47 L82 45 Z" fill="#FFF6E4" opacity=".85" class="sc-dot sc-dot--3"/>`,

  // 2. Чайник и две чашки
  tea: `
    ${BG}
    <rect x="0" y="0" width="100" height="120" fill="none"/>
    <path d="M0 0 H100 V22 Q80 30 60 24 Q40 18 20 26 Q10 29 0 25 Z" fill="#E9A64C" opacity=".65"/>
    <rect x="0" y="88" width="100" height="32" fill="#6E412E"/>
    <rect x="0" y="86" width="100" height="5" fill="#F6E7CE"/>
    <rect x="0" y="88" width="100" height="2.5" fill="#4E2C1E" opacity=".55"/>
    <ellipse cx="15" cy="92" rx="15" ry="3.4" fill="#4E2C1E" opacity=".45"/>
    <path d="M7 77 h16 v8 q-8 7 -16 0 Z" fill="#FFF6E4"/>
    <path d="M7 77 h16 v2.5 h-16 Z" fill="#F3E2C8"/>
    <path d="M23 79.5 q6 0 6 3.6 q-6 1.2 -6 -3.6" fill="none" stroke="#FFF6E4" stroke-width="2"/>
    <ellipse cx="15" cy="78.4" rx="7" ry="1.7" fill="#D98B3A"/>
    <path d="M15 70 q4 -6 0 -10 q-4 -5 1 -9" fill="none" stroke="#FFF6E4" stroke-width="2" stroke-linecap="round" class="sc-steam sc-steam--3"/>
    <ellipse cx="85" cy="92" rx="15" ry="3.4" fill="#4E2C1E" opacity=".45"/>
    <path d="M77 77 h16 v8 q-8 7 -16 0 Z" fill="#FFF6E4"/>
    <path d="M77 77 h16 v2.5 h-16 Z" fill="#F3E2C8"/>
    <path d="M77 79.5 q-6 0 -6 3.6 q6 1.2 6 -3.6" fill="none" stroke="#FFF6E4" stroke-width="2"/>
    <ellipse cx="85" cy="78.4" rx="7" ry="1.7" fill="#D98B3A"/>
    <path d="M85 70 q4 -6 0 -10 q-4 -5 1 -9" fill="none" stroke="#FFF6E4" stroke-width="2" stroke-linecap="round" class="sc-steam sc-steam--4"/>
    <path d="M29 62 Q22 62 23 72" fill="none" stroke="#C9483A" stroke-width="4" stroke-linecap="round"/>
    <path d="M71 61 L84 50 L88 55 L76 70 Z" fill="#C9483A"/>
    <path d="M33 87 Q30 66 41 55 Q50 48 59 55 Q70 66 67 87 Z" fill="#C9483A"/>
    <path d="M38 64 Q35 74 37 83" fill="none" stroke="#EE8A76" stroke-width="3" stroke-linecap="round" opacity=".65"/>
    <path d="M40 55 Q50 44 60 55 Z" fill="#A83A30"/>
    <ellipse cx="50" cy="55" rx="12" ry="3" fill="#A83A30"/>
    <circle cx="50" cy="48.5" r="3.6" fill="#FFF6E4"/>
    <path d="M50 88 h0" stroke="none"/>
    <ellipse cx="50" cy="88" rx="20" ry="3.4" fill="#4E2C1E" opacity=".5"/>
    <path d="M72 30 q5 -7 0 -13 q-5 -6 1 -11" fill="none" stroke="#FFF6E4" stroke-width="2.4" stroke-linecap="round" class="sc-steam sc-steam--1"/>
    <path d="M62 35 q4 -6 0 -11" fill="none" stroke="#FFF6E4" stroke-width="1.9" stroke-linecap="round" class="sc-steam sc-steam--2"/>
    <circle cx="24" cy="22" r="1.8" fill="#FFF6E4" class="sc-dot"/>
    <circle cx="82" cy="18" r="1.5" fill="#FFF6E4" class="sc-dot sc-dot--2"/>`,

  // 3. Ёлка с бумажными шарами и подарками
  tree: `
    ${BG}
    <rect x="0" y="100" width="100" height="20" fill="#6E412E"/>
    <rect x="0" y="98" width="100" height="5" fill="#F6E7CE"/>
    <rect x="45" y="90" width="10" height="12" fill="#4E2C1E"/>
    <path d="M50 20 L36 46 L64 46 Z" fill="#356B62"/>
    <path d="M50 40 L27 71 L73 71 Z" fill="#2F6058"/>
    <path d="M50 63 L16 100 L84 100 Z" fill="#27514B"/>
    <path d="M50 20 L50 46 M50 40 L50 71 M50 63 L50 100" stroke="#214640" stroke-width="1.2" opacity=".55"/>
    <path class="sc-star-top" d="M50 5 L52.7 14.4 L62 17 L52.7 19.6 L50 29 L47.3 19.6 L38 17 L47.3 14.4 Z" fill="#FFF6E4"/>
    <path d="M50 31 Q40 38 30 36 M50 38 Q62 46 72 42 M46 56 Q34 64 24 62 M54 66 Q66 74 78 70 M44 82 Q32 90 22 88" fill="none" stroke="#F9D48A" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>
    <g class="sc-orn">
      <circle cx="41" cy="43" r="3.8" fill="#C9483A"/>
      <circle cx="59" cy="54" r="4.1" fill="#FFF6E4" class="sc-orn sc-orn--2"/>
      <circle cx="35" cy="66" r="4.3" fill="#F3B24E" class="sc-orn sc-orn--3"/>
      <circle cx="64" cy="80" r="4" fill="#C9483A" class="sc-orn sc-orn--2"/>
      <circle cx="46" cy="86" r="3.5" fill="#FFF6E4" class="sc-orn sc-orn--3"/>
      <circle cx="61" cy="33" r="2.8" fill="#F9D48A" class="sc-orn sc-orn--2"/>
      <circle cx="26" cy="92" r="2.8" fill="#F9D48A" class="sc-orn sc-orn--3"/>
      <circle cx="73" cy="93" r="2.6" fill="#FFF6E4"/>
    </g>
    <g>
      <rect x="20" y="102" width="15" height="12" rx="1.5" fill="#C9483A"/>
      <rect x="26" y="102" width="3" height="12" fill="#FFF6E4"/>
      <rect x="23" y="99" width="9" height="4" rx="1.5" fill="#FFF6E4"/>
      <rect x="65" y="103" width="14" height="11" rx="1.5" fill="#FFF6E4"/>
      <rect x="71" y="103" width="3" height="11" fill="#C9483A"/>
      <rect x="68" y="100" width="8" height="4" rx="1.5" fill="#C9483A"/>
      <rect x="44" y="105" width="11" height="9" rx="1.5" fill="#F3B24E"/>
      <rect x="48.5" y="105" width="2.4" height="9" fill="#2F6058"/>
    </g>`,

  // 4. Кто-то читает под лампой в кресле
  book: `
    ${BG}
    <rect x="0" y="98" width="100" height="22" fill="#6E412E"/>
    <rect x="0" y="96" width="100" height="4" fill="#8A573C"/>
    <polygon points="76,44 50,98 96,98 90,44" fill="#FFF6E4" opacity=".3" class="sc-beam"/>
    <line x1="84" y1="42" x2="84" y2="96" stroke="#1D3A40" stroke-width="2.4"/>
    <ellipse cx="84" cy="96" rx="11" ry="2.8" fill="#1D3A40"/>
    <polygon points="70,27 98,27 92,46 76,46" fill="#C9483A"/>
    <polygon points="70,27 98,27 97,31 71,31" fill="#A83A30"/>
    <ellipse cx="84" cy="48" rx="5" ry="2.4" fill="#FFF6E4" class="sc-bulb"/>
    <path d="M8 100 V69 Q8 59 18 59 Q28 59 28 69 V76 H62 V70 Q62 60 71 60 Q80 60 80 70 V100 Z" fill="#2F6058"/>
    <path d="M8 100 V84 Q8 76 15 76 Q21 76 21 84 V100 Z" fill="#3B766C"/>
    <path d="M68 100 V85 Q68 78 74 78 Q80 78 80 85 V100 Z" fill="#3B766C"/>
    <circle cx="45" cy="48" r="10.5" fill="#1D3A40"/>
    <path d="M36 44 Q45 31 54 44 Z" fill="#1D3A40"/>
    <path d="M36 44 Q45 39 54 44" fill="none" stroke="#C9483A" stroke-width="2.2"/>
    <path d="M29 84 Q31 63 45 57 Q59 63 61 84 Z" fill="#E9A64C"/>
    <path d="M36 61 Q45 57 54 62 Q63 57 72 61 L72 76 Q63 72 54 78 Q45 72 36 76 Z" fill="#FFF6E4" stroke="#B98A5A" stroke-width="1.2" stroke-linejoin="round" class="sc-book"/>
    <line x1="54" y1="62" x2="54" y2="78" stroke="#B98A5A" stroke-width="1.2"/>
    <path d="M40 66 L50 67 M40 70 L50 71 M58 67 L68 66 M58 71 L68 70" stroke="#C9A77C" stroke-width=".9" opacity=".85"/>
    <circle cx="55" cy="52" r="1.6" fill="#FFF6E4" opacity=".8" class="sc-dot"/>`,

  // 5. Клубок, спицы и вязаный плед
  knit: `
    ${BG}
    <rect x="0" y="99" width="100" height="21" fill="#6E412E"/>
    <rect x="0" y="96" width="100" height="5" fill="#F6E7CE"/>
    <g class="sc-knit">
      <path d="M64 74 Q76 66 84 78 L84 97 Q74 104 62 97 Z" fill="#FFF6E4"/>
      <path d="M63 80 H84 M63 86 H84 M63 92 H83" stroke="#C9483A" stroke-width="3" opacity=".85"/>
      <path d="M64 74 Q76 66 84 78" fill="none" stroke="#E9D6B8" stroke-width="2"/>
      <circle cx="32" cy="82" r="18" fill="#C9483A"/>
      <path d="M17 75 Q30 66 46 76 M14 85 Q32 76 50 88 M23 68 Q32 80 36 97 M43 68 Q36 82 26 98" fill="none" stroke="#EE8A76" stroke-width="1.5" opacity=".8"/>
      <path d="M47 84 Q58 82 63 92" fill="none" stroke="#C9483A" stroke-width="2" stroke-linecap="round"/>
      <circle cx="62" cy="92" r="12" fill="#FFF6E4"/>
      <path d="M53 87 Q62 82 71 92 M53 96 Q62 90 71 98 M58 101 Q63 92 67 83" fill="none" stroke="#C9483A" stroke-width="1.4" opacity=".8"/>
      <g class="sc-needles">
        <line x1="15" y1="47" x2="74" y2="97" stroke="#1D3A40" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="85" y1="45" x2="26" y2="97" stroke="#1D3A40" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="14" cy="46" r="4" fill="#F3B24E"/>
        <circle cx="86" cy="44" r="4" fill="#F3B24E"/>
      </g>
    </g>
    <path d="M78 22 q5 -6 0 -12 q-4 -5 1 -8" fill="none" stroke="#FFF6E4" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <circle cx="20" cy="30" r="1.8" fill="#FFF6E4" class="sc-dot sc-dot--2"/>`,

  // 6. Снегирь на ветке рябины
  bird: `
    ${BG}
    <circle cx="72" cy="30" r="24" fill="#FFF6E4" opacity=".35"/>
    <circle cx="72" cy="30" r="15" fill="#FFF6E4" opacity=".4"/>
    <path d="M-4 92 Q26 82 56 86 Q82 88 104 78" fill="none" stroke="#4E2C1E" stroke-width="5" stroke-linecap="round"/>
    <path d="M-2 89 Q26 79 55 83" fill="none" stroke="#FFF6E4" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M76 85 Q86 82 96 80" fill="none" stroke="#FFF6E4" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M22 84 v9 M22 93 l-5 3 M22 93 l5 3" stroke="#4E2C1E" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    <g class="sc-bird">
      <path d="M47 90 v7 M58 90 v7" stroke="#1D3A40" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M66 74 L89 82 L86 92 L63 86 Z" fill="#1D3A40"/>
      <ellipse cx="54" cy="72" rx="19" ry="17" fill="#1D3A40"/>
      <path d="M38 76 Q46 60 63 72 Q64 94 49 97 Q35 90 38 76 Z" fill="#C9483A"/>
      <path d="M42 80 Q48 74 56 76" fill="none" stroke="#EE8A76" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <circle cx="39" cy="56" r="10.5" fill="#1D3A40"/>
      <path d="M29 55 L19 59 L30 63 Z" fill="#F3B24E"/>
      <circle cx="38" cy="54" r="1.7" fill="#FFF6E4"/>
      <ellipse cx="60" cy="72" rx="12" ry="7" transform="rotate(-18 60 72)" fill="#2F555C"/>
      <path d="M53 70 Q61 74 67 81" fill="none" stroke="#4E7F86" stroke-width="1.2" opacity=".9"/>
      <path d="M44 93 l3 4 M52 94 l2 4" stroke="#1D3A40" stroke-width="1.4" stroke-linecap="round"/>
    </g>
    <g>
      <circle cx="14" cy="70" r="3.4" fill="#C9483A"/>
      <circle cx="21" cy="74" r="3.2" fill="#C9483A"/>
      <circle cx="15" cy="79" r="3" fill="#A83A30"/>
      <circle cx="88" cy="66" r="3.2" fill="#C9483A"/>
      <circle cx="94" cy="72" r="3" fill="#C9483A"/>
    </g>
    <circle cx="18" cy="26" r="2" fill="#FFF6E4" class="sc-dot"/>
    <circle cx="34" cy="40" r="1.6" fill="#FFF6E4" class="sc-dot sc-dot--2"/>
    <circle cx="84" cy="46" r="1.8" fill="#FFF6E4" class="sc-dot sc-dot--3"/>
    <path d="M50 18 L52 23 L57 25 L52 27 L50 32 L48 27 L43 25 L48 23 Z" fill="#FFF6E4" opacity=".85" class="sc-dot sc-dot--2"/>`,

  // 7. Свеча, мандарины и еловая ветка
  candle: `
    ${BG}
    <circle cx="50" cy="46" r="30" fill="url(#gFlame)" class="sc-halo"/>
    <rect x="0" y="100" width="100" height="20" fill="#6E412E"/>
    <rect x="0" y="98" width="100" height="4" fill="#F6E7CE"/>
    <rect x="42" y="68" width="16" height="30" rx="2.5" fill="#FFF6E4"/>
    <path d="M42 72 q4 5 3 9 M58 70 q-2 4 -2 7" fill="none" stroke="#EEDAB9" stroke-width="2" stroke-linecap="round"/>
    <path d="M39 98 h22 l-3 -5 h-16 Z" fill="#1D3A40"/>
    <line x1="50" y1="68" x2="50" y2="62" stroke="#1D3A40" stroke-width="1.8"/>
    <g class="sc-flame">
      <path d="M50 33 Q59 47 50 61 Q41 47 50 33 Z" fill="#F3B24E"/>
      <path d="M50 44 Q54.5 51 50 59 Q45.5 51 50 44 Z" fill="#FFF6E4"/>
    </g>
    <path d="M10 100 Q14 78 30 77 Q38 88 34 100 Z" fill="#2F6058"/>
    <path d="M10 100 q6 -10 12 -6 M15 88 q6 -4 11 1" fill="none" stroke="#3E756C" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="52" cy="100" rx="34" ry="6" fill="#FFF6E4" opacity=".85"/>
    <ellipse cx="52" cy="100" rx="34" ry="6" fill="none" stroke="#E3CFAE" stroke-width="1.2"/>
    <g class="sc-fruit">
      <circle cx="37" cy="93" r="9.5" fill="#F0902F"/>
      <path d="M31 90 q4 -5 10 -3" fill="none" stroke="#FFD79A" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="42" cy="84" rx="4.4" ry="2.1" transform="rotate(-28 42 84)" fill="#2F6058"/>
      <circle cx="55" cy="95" r="10.5" fill="#F5A03A"/>
      <path d="M48 92 q5 -5 11 -3" fill="none" stroke="#FFD79A" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="60" cy="85" rx="4.6" ry="2.2" transform="rotate(-20 60 85)" fill="#2F6058"/>
      <circle cx="73" cy="93" r="9.5" fill="#F0902F"/>
      <path d="M67 90 q4 -5 10 -3" fill="none" stroke="#FFD79A" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="78" cy="84" rx="4.4" ry="2.1" transform="rotate(-30 78 84)" fill="#2F6058"/>
    </g>
    <circle cx="24" cy="28" r="1.8" fill="#FFF6E4" class="sc-dot"/>
    <circle cx="80" cy="22" r="1.5" fill="#FFF6E4" class="sc-dot sc-dot--3"/>`,

  // 8. Двое за настольной игрой
  game: `
    ${BG}
    <rect x="0" y="12" width="100" height="2" fill="#E9A64C" opacity=".6"/>
    <circle cx="24" cy="13" r="2.6" fill="#C9483A"/>
    <circle cx="50" cy="13" r="2.6" fill="#FFF6E4"/>
    <circle cx="76" cy="13" r="2.6" fill="#F3B24E"/>
    <path d="M0 90 Q5 60 16 59 Q27 63 28 90 Z" fill="#1D3A40"/>
    <circle cx="13" cy="44" r="10" fill="#1D3A40"/>
    <path d="M6 40 Q13 30 21 40" fill="#E9A64C"/>
    <path d="M100 90 Q95 62 84 61 Q73 65 72 90 Z" fill="#C9483A"/>
    <circle cx="87" cy="46" r="10" fill="#1D3A40"/>
    <path d="M80 42 Q87 32 95 42 Z" fill="#FFF6E4"/>
    <polygon points="21,88 31,67 69,67 79,88" fill="#FFF6E4" stroke="#B98A5A" stroke-width="1.5" stroke-linejoin="round"/>
    <g opacity=".92">
      <rect x="37" y="71" width="5.5" height="5.5" fill="#C9483A" transform="rotate(18 40 74)"/>
      <rect x="47" y="77" width="5.5" height="5.5" fill="#2F6058" transform="rotate(18 50 80)"/>
      <rect x="56" y="71" width="5.5" height="5.5" fill="#C9483A" transform="rotate(18 59 74)"/>
      <circle cx="35" cy="82" r="2.5" fill="#C9483A"/>
      <circle cx="50" cy="84" r="2.5" fill="#F3B24E"/>
      <circle cx="65" cy="82" r="2.5" fill="#2F6058"/>
      <path d="M31 67 L69 67 M21 88 L79 88" stroke="#B98A5A" stroke-width="1.2"/>
    </g>
    <g class="sc-dice">
      <rect x="42" y="46" width="11.5" height="11.5" rx="2" fill="#FFF6E4" stroke="#B98A5A" stroke-width="1"/>
      <circle cx="45.8" cy="49.8" r="1.15" fill="#C9483A"/>
      <circle cx="49.8" cy="53.8" r="1.15" fill="#C9483A"/>
      <rect x="57" y="31" width="10.5" height="10.5" rx="2" fill="#FFF6E4" stroke="#B98A5A" stroke-width="1" transform="rotate(14 62 36)"/>
      <circle cx="62.5" cy="36" r="1.15" fill="#C9483A"/>
    </g>
    <path d="M44 58 q6 -4 12 0" fill="none" stroke="#FFF6E4" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`,

  // 9. Человек в пальто и шапке машет рукой
  wave: `
    ${BG}
    <circle cx="76" cy="26" r="19" fill="#FFF6E4" opacity=".4"/>
    <path d="M0 104 Q20 92 44 97 Q70 92 100 102 V120 H0 Z" fill="#FFF6E4" opacity=".85"/>
    <rect x="0" y="106" width="100" height="14" fill="#2F6058"/>
    <path d="M28 107 Q28 66 44 59 Q60 66 61 107 Z" fill="#C9483A"/>
    <path d="M56 67 L64 88" stroke="#C9483A" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M33 62 Q44 70 55 62 L56 70 Q44 78 32 70 Z" fill="#FFF6E4"/>
    <path d="M35 70 L27 98 L35 100 L42 72 Z" fill="#FFF6E4"/>
    <g class="sc-arm">
      <path d="M56 65 L74 44" stroke="#C9483A" stroke-width="9.5" stroke-linecap="round" fill="none"/>
      <circle cx="77" cy="41" r="7" fill="#F3B24E"/>
      <path d="M72 39 q5 -3 9 1" stroke="#C9483A" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M74 44 l-1.5 5 M78 42 l3 4" stroke="#E9A64C" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    </g>
    <circle cx="44" cy="37" r="12" fill="#F2C9A2"/>
    <path d="M31 35 Q44 15 57 35 Z" fill="#C9483A"/>
    <rect x="30" y="31" width="28" height="7" rx="3.5" fill="#FFF6E4"/>
    <circle cx="44" cy="14" r="4.6" fill="#FFF6E4"/>
    <path d="M38 39 q2.6 2.2 5.2 0 M46 39 q2.6 2.2 5.2 0" fill="none" stroke="#1D3A40" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M40 45 q4.5 3.6 9 0" fill="none" stroke="#1D3A40" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="35.5" cy="43" r="2.1" fill="#E89078" opacity=".65"/>
    <circle cx="53" cy="43" r="2.1" fill="#E89078" opacity=".65"/>
    <circle cx="16" cy="24" r="1.8" fill="#FFF6E4" class="sc-dot"/>
    <circle cx="24" cy="52" r="1.5" fill="#FFF6E4" class="sc-dot sc-dot--2"/>
    <path d="M86 62 L87.6 66.4 L92 68 L87.6 69.6 L86 74 L84.4 69.6 L80 68 L84.4 66.4 Z" fill="#FFF6E4" opacity=".85" class="sc-dot sc-dot--3"/>`,

  // 10. Гитара и поющие силуэты
  song: `
    ${BG}
    <rect x="0" y="105" width="100" height="15" fill="#6E412E"/>
    <rect x="0" y="103" width="100" height="3" fill="#F6E7CE"/>
    <path d="M5 106 Q7 78 19 72 Q31 78 33 106 Z" fill="#1D3A40"/>
    <circle cx="19" cy="60" r="9.5" fill="#1D3A40"/>
    <path d="M10 56 Q19 44 28 56 Z" fill="#C9483A"/>
    <path d="M6 78 q6 8 4 18 M33 80 q-2 8 0 16" fill="none" stroke="#2F555C" stroke-width="2" opacity=".8"/>
    <path d="M67 106 Q69 80 81 74 Q93 80 95 106 Z" fill="#E9A64C"/>
    <circle cx="81" cy="62" r="9.5" fill="#1D3A40"/>
    <path d="M72 58 Q81 46 90 58 Z" fill="#2F6058"/>
    <path d="M68 80 q-2 8 0 16 M94 82 q2 8 0 14" fill="none" stroke="#C9853A" stroke-width="2" opacity=".8"/>
    <circle cx="19" cy="62" r="2.6" fill="#FFF6E4" opacity=".9"/>
    <circle cx="81" cy="64" r="2.6" fill="#FFF6E4" opacity=".9"/>
    <g class="sc-guitar">
      <line x1="56" y1="64" x2="79" y2="34" stroke="#4E2C1E" stroke-width="5" stroke-linecap="round"/>
      <polygon points="77,22 87,18 90,27 81,33" fill="#4E2C1E"/>
      <circle cx="79" cy="22" r="1.2" fill="#FFF6E4"/><circle cx="84" cy="20" r="1.2" fill="#FFF6E4"/><circle cx="87" cy="25" r="1.2" fill="#FFF6E4"/>
      <circle cx="48" cy="85" r="15" fill="#F3B24E" stroke="#B98A5A" stroke-width="1.4"/>
      <circle cx="49" cy="69" r="11" fill="#F3B24E" stroke="#B98A5A" stroke-width="1.4"/>
      <circle cx="49" cy="77" r="5" fill="#3B1F16"/>
      <rect x="43" y="90" width="11" height="3" rx="1" fill="#4E2C1E"/>
      <path d="M47 90 L80 30 M50 91 L82 31 M53 89 L84 33" stroke="#FFF6E4" stroke-width=".7" opacity=".85"/>
    </g>
    <g class="sc-note sc-note--1">
      <ellipse cx="30" cy="30" rx="4.4" ry="3.3" transform="rotate(-20 30 30)" fill="#FFF6E4"/>
      <path d="M34 29 V14 l7 3" fill="none" stroke="#FFF6E4" stroke-width="1.8" stroke-linecap="round"/>
    </g>
    <g class="sc-note sc-note--2">
      <ellipse cx="58" cy="20" rx="3.9" ry="3" transform="rotate(-20 58 20)" fill="#FFF6E4"/>
      <path d="M61.5 19 V7 l6 2.5" fill="none" stroke="#FFF6E4" stroke-width="1.7" stroke-linecap="round"/>
    </g>`,

  // 11. Конверт, письмо и перо на столе
  letter: `
    ${BG}
    <rect x="0" y="84" width="100" height="36" fill="#6E412E"/>
    <rect x="0" y="82" width="100" height="4" fill="#8A573C"/>
    <path d="M27 29 L66 35 L62 84 L23 78 Z" fill="#FFF9EE" stroke="#D9BC94" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M32 43 L58 47 M31 51 L60 55 M30 59 L56 63 M29 67 L49 70" stroke="#C9A77C" stroke-width="1.5" stroke-linecap="round"/>
    <rect x="7" y="65" width="44" height="28" rx="2" fill="#F6E7CE" stroke="#B98A5A" stroke-width="1.5"/>
    <path d="M7 66 L29 82 L51 66" fill="none" stroke="#B98A5A" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="29" cy="82" r="6" fill="#C9483A"/>
    <path d="M29 78.4 L30.3 81 L33 81.3 L31 83.1 L31.6 85.7 L29 84.4 L26.4 85.7 L27 83.1 L25 81.3 L27.7 81 Z" fill="#FFF6E4"/>
    <path d="M60 79 h18 v11 q-9 4.5 -18 0 Z" fill="#1D3A40"/>
    <ellipse cx="69" cy="79" rx="9" ry="2.8" fill="#12292E"/>
    <g class="sc-quill">
      <path d="M65 79 Q76 48 96 22 Q74 36 63 68 Z" fill="#FFF6E4" stroke="#B98A5A" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M65 79 Q77 50 95 23" fill="none" stroke="#B98A5A" stroke-width="1"/>
      <path d="M72 56 l7 1 M77 45 l6 1 M68 66 l7 1" stroke="#D9BC94" stroke-width="1" stroke-linecap="round"/>
    </g>
    <path d="M8 12 H38" stroke="#FFF6E4" stroke-width="1.4" opacity=".45"/>
    <path d="M44 12 H60" stroke="#FFF6E4" stroke-width="1.4" opacity=".28"/>
    <circle cx="76" cy="12" r="2" fill="#FFF6E4" class="sc-dot"/>
    <circle cx="24" cy="20" r="1.4" fill="#FFF6E4" class="sc-dot sc-dot--2"/>`,

  // 12. Бумажная звезда и фонарик
  star: `
    ${BG}
    <circle cx="50" cy="46" r="34" fill="url(#gFlame)" opacity=".75"/>
    <path d="M50 0 V12" stroke="#4E2C1E" stroke-width="1.6"/>
    <g class="sc-star">
      <path d="M50 10 L58 35 L85 46 L58 55 L50 84 L42 55 L15 46 L42 35 Z" fill="#FFF6E4"/>
      <path d="M50 24 L56 39 L73 46 L56 51 L50 68 L44 51 L27 46 L44 39 Z" fill="#F3B24E"/>
      <circle cx="50" cy="46" r="3.6" fill="#FFF6E4"/>
      <path d="M50 10 L50 84 M15 46 H85" stroke="#E3CFAE" stroke-width=".8" opacity=".5"/>
    </g>
    <path d="M50 84 V89" stroke="#4E2C1E" stroke-width="1.5"/>
    <path d="M72 16 V24 M64 20 L72 24 L64 28 Z" fill="none" stroke="#4E2C1E" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <polygon points="64,88 72,80 80,88" fill="#C9483A"/>
    <rect x="66" y="88" width="12" height="19" rx="1.5" fill="#FFF6E4" stroke="#C9483A" stroke-width="1.6"/>
    <line x1="72" y1="89" x2="72" y2="106" stroke="#C9483A" stroke-width="1.2"/>
    <line x1="66" y1="98" x2="78" y2="98" stroke="#C9483A" stroke-width="1.2"/>
    <rect x="63" y="106" width="18" height="3.5" rx="1.6" fill="#A83A30"/>
    <path d="M68 107 v7 M72 107 v9 M76 107 v7" stroke="#C9483A" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="22" cy="22" r="1.9" fill="#FFF6E4" class="sc-dot"/>
    <circle cx="84" cy="62" r="2" fill="#FFF6E4" class="sc-dot sc-dot--2"/>
    <circle cx="22" cy="88" r="1.6" fill="#FFF6E4" class="sc-dot sc-dot--3"/>
    <circle cx="88" cy="22" r="1.5" fill="#FFF6E4" class="sc-dot sc-dot--3"/>`,
};

export function getScene(name) {
  return `<svg class="scene scene--${name}" viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${SCENES[name] || ''}</svg>`;
}
