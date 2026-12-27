import React from "react";

// Byte, the guide character. The audio engine animates the mouth (`.b-talking`) while speaking.
export default function Byte() {
  return (
    <svg viewBox="0 0 154 164" aria-hidden="true" fill="none" stroke="#11202c" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="b-shell" x2=".35" y2="1">
          <stop stopColor="#f8ffdb" />
          <stop offset=".38" stopColor="#d7ff84" />
          <stop offset="1" stopColor="#94d85c" />
        </linearGradient>
        <linearGradient id="b-mask" x2="0" y2="1">
          <stop stopColor="#344763" />
          <stop offset=".46" stopColor="#162639" />
          <stop offset="1" stopColor="#0c1d29" />
        </linearGradient>
      </defs>
      <g className="b-sparks" fill="#ffda66" strokeWidth="2.4">
        <path d="M22 24Q24 34 33 36Q24 38 22 48Q20 38 11 36Q20 34 22 24Z" />
        <path d="M129 14Q130 21 137 22Q130 24 129 31Q127 24 121 22Q127 21 129 14Z" fill="#d2ff9c" />
      </g>
      <g>
        <path d="M35 83L28 102Q15 122 32 125L45 118L55 131L66 144L78 144L86 133L108 108L100 83Z" stroke="white" strokeWidth="7" fill="white" />
        <path className="b-flame" d="M59 126Q59 139 71 152Q84 141 83 126" stroke="#fff" strokeWidth="10" />
        <path className="b-flame" d="M59 126Q59 139 71 152Q84 141 83 126" fill="#ffb644" />
        <path d="M65 126Q65 134 71 140L77 126" stroke="none" fill="#fff4b6" />
        <path d="M53 116L56 130Q70 136 86 130L90 115Z" fill="#50647c" />
        <path d="M48 90Q37 104 51 122Q69 131 91 121Q105 105 94 89Z" fill="url(#b-shell)" />
        <path d="M46 105Q65 114 98 103" stroke="#7fb858" strokeWidth="4" />
        <rect x="58" y="103" width="28" height="15" rx="6" fill="#162b38" strokeWidth="2.4" />
        <path d="M68 108L64 111L68 114M76 108L80 111L76 114" stroke="#bff98e" strokeWidth="2.2" />
        <g className="b-hand">
          <path d="M42 99Q29 98 26 112Q24 121 32 122Q42 123 47 107Z" fill="#c3f385" />
          <path d="M28 108L40 113" strokeWidth="2.5" />
        </g>
        <g className="b-wave">
          <path d="M99 101L111 86L114 69L120 78L129 70L130 84L137 83L127 99L112 109L100 105" stroke="white" fill="white" strokeWidth="12" />
          <path d="M97 106Q113 114 121 94L112 89Q107 98 98 95" fill="#70889c" />
          <path d="M112 97L104 89Q101 82 106 81L111 84L111 71Q114 64 118 70L121 80L125 69Q130 64 132 71L129 83Q136 77 139 83Q139 92 126 101Q118 106 112 97Z" fill="#f8fff0" />
          <path d="M109 97L119 102L114 110L104 105Z" fill="#aff075" />
        </g>
        <g className="b-head">
          <path d="M21 52Q33 9 96 29Q110 36 116 51L123 60L121 80L106 90L79 96L48 95L29 86L14 79L14 59Z" fill="#fff" stroke="#fff" strokeWidth="6" />
          <path d="M72 33L79 15" stroke="white" strokeWidth="11" />
          <circle cx="80" cy="13" r="11.5" fill="white" stroke="none" />
          <path d="M72 33L79 15" strokeWidth="5" />
          <circle cx="80" cy="13" r="7.4" fill="#ffcf52" />
          <path d="M77 11L79 10" stroke="#fff7ba" strokeWidth="2.5" />
          <rect x="15" y="54" width="19" height="29" rx="9" fill="#82b652" />
          <rect x="103" y="54" width="18" height="29" rx="8" fill="#add874" />
          <path d="M22 65Q22 28 65 27Q113 25 114 64Q116 97 75 99Q23 103 22 65Z" fill="url(#b-shell)" />
          <path d="M35 47Q41 35 61 34" stroke="white" strokeWidth="4" />
          <path d="M34 68Q34 45 69 45Q104 44 104 67Q106 90 70 90Q34 91 34 68Z" fill="url(#b-mask)" />
          <path d="M42 60Q48 52 59 52" stroke="#637892" strokeWidth="2.5" />
          <g className="b-gaze">
            <g className="b-eyes" strokeWidth="7" stroke="#baffaf">
              <path d="M55 61V70M85 61V70" />
            </g>
            <path className="b-grin" d="M49 68Q55 57 61 68M79 68Q85 57 91 68" stroke="#cfff98" strokeWidth="4" />
            <ellipse className="b-talking" cx="70" cy="76" rx="4.5" ry="2" stroke="none" fill="#f0ffbe" />
            <path className="b-smile" d="M65 73Q70 80 75 73" stroke="#efffc5" strokeWidth="3" />
            <path d="M47 75H51M89 75H93" stroke="#ff9c88" strokeWidth="3.5" />
          </g>
        </g>
      </g>
    </svg>
  );
}
