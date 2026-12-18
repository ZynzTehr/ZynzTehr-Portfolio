import React from "react";

/*
 * Pocketstead: a release card rises out of a stitched denim back
 * pocket, in front of a folded plan and the first-week guide; beside it a week
 * of money left at the end of each day runs down to the first short day, and a
 * printed return code is pinned to its corner.
 */
const PocketsteadArt: React.FC = () => {
  return (
    <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 640 320"
        className="w-full h-full"
        style={{ width: "100%", height: "100%", display: "block" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="pocketstead-bg" cx="45%" cy="42%" r="80%">
            <stop offset="0%" stopColor="#0b1328" />
            <stop offset="55%" stopColor="#060a18" />
            <stop offset="100%" stopColor="#020308" />
          </radialGradient>
          <pattern id="pocketstead-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#4474ff" strokeWidth="0.6" />
          </pattern>
          <pattern
            id="pocketstead-twill"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-35)"
          >
            <line x1="0" y1="0" x2="0" y2="6" stroke="#4474ff" strokeWidth="1.4" />
          </pattern>
          <linearGradient id="pocketstead-denim" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#16265a" />
            <stop offset="100%" stopColor="#080f27" />
          </linearGradient>
          <linearGradient id="pocketstead-card" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2c4fa8" />
            <stop offset="55%" stopColor="#18307a" />
            <stop offset="100%" stopColor="#0d1c4c" />
          </linearGradient>
          <linearGradient id="pocketstead-paper" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1d2f63" />
            <stop offset="100%" stopColor="#121f45" />
          </linearGradient>
          <linearGradient id="pocketstead-book" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0f1c46" />
            <stop offset="100%" stopColor="#16285e" />
          </linearGradient>
          <linearGradient id="pocketstead-bar" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0d59ff" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
          <filter id="pocketstead-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="pocketstead-softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="pocketstead-pocketClip">
            <path d="M 92,126 L 288,126 L 284,236 Q 283,246 273,250 L 196,276 Q 190,278 184,276 L 107,250 Q 97,246 96,236 Z" />
          </clipPath>
        </defs>

        <style>{`
    @keyframes pocketsteadLift { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-7px); } }
    @keyframes pocketsteadCursor { 0% { transform: translateX(0px); } 100% { transform: translateX(210px); } }
    @keyframes pocketsteadShort { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
    .pocketstead-card { animation: pocketsteadLift 6s ease-in-out infinite; }
    .pocketstead-cursor { animation: pocketsteadCursor 7s steps(7, end) infinite; }
    .pocketstead-short { animation: pocketsteadShort 2.4s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .pocketstead-card, .pocketstead-cursor, .pocketstead-short { animation: none; }
    }
  `}</style>

        <rect width="640" height="320" fill="url(#pocketstead-bg)" />
        <rect width="640" height="320" fill="url(#pocketstead-grid)" opacity="0.07" />

        {/* ===== The pocket: what a person carries home ===== */}
        <g>
          <ellipse cx="190" cy="268" rx="120" ry="10" fill="#0d59ff" opacity="0.1" />

          {/* The guide, tucked in behind (right) */}
          <g transform="rotate(9 244 100)">
            <rect
              x="204"
              y="36"
              width="80"
              height="124"
              rx="4"
              fill="url(#pocketstead-book)"
              stroke="#4474ff"
              strokeWidth="1.8"
            />
            <line
              x1="212"
              y1="38"
              x2="212"
              y2="158"
              stroke="#4474ff"
              strokeWidth="1"
              opacity="0.6"
            />
            <text
              x="221"
              y="56"
              fill="#dbeafe"
              fontSize="11"
              fontFamily="'Archivo', system-ui, sans-serif"
              fontWeight="800"
              fontStretch="125%"
              letterSpacing="0.2"
            >
              FIRST
            </text>
            <text
              x="221"
              y="69"
              fill="#dbeafe"
              fontSize="11"
              fontFamily="'Archivo', system-ui, sans-serif"
              fontWeight="800"
              fontStretch="125%"
              letterSpacing="0.2"
            >
              WEEK
            </text>
            <text
              x="221"
              y="82"
              fill="#93c5fd"
              fontSize="11"
              fontFamily="'Archivo', system-ui, sans-serif"
              fontWeight="800"
              fontStretch="125%"
              letterSpacing="0.2"
            >
              HOME
            </text>
          </g>

          {/* The plan note, folded (left) */}
          <g transform="rotate(-12 132 104)">
            <path
              d="M 92,46 L 162,46 L 174,58 L 174,166 L 92,166 Z"
              fill="url(#pocketstead-paper)"
              stroke="#60a5fa"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M 162,46 L 162,58 L 174,58"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="1.2"
              opacity="0.8"
            />
            <text
              x="101"
              y="64"
              fill="#93c5fd"
              fontSize="8.5"
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              fontWeight="700"
              letterSpacing="1"
            >
              MY PLAN
            </text>
            <g fill="none" stroke="#93c5fd" strokeWidth="1.3" strokeLinecap="round" opacity="0.65">
              <path d="M 101,78 q 6,-4 12,0 t 12,0 t 12,0 t 12,0" />
              <path d="M 101,90 q 6,-4 12,0 t 12,0 t 12,0" />
              <path d="M 101,102 q 6,-4 12,0 t 12,0 t 12,0 t 12,0 t 6,0" />
            </g>
          </g>

          {/* The release card, rising from the pocket */}
          <g className="pocketstead-card">
            <g transform="rotate(4 194 128)">
              <rect
                x="126"
                y="88"
                width="138"
                height="88"
                rx="9"
                fill="url(#pocketstead-card)"
                stroke="#93c5fd"
                strokeWidth="1.8"
              />
              <text
                x="138"
                y="107"
                fill="#dbeafe"
                fontSize="9"
                fontFamily="'IBM Plex Mono', ui-monospace, monospace"
                fontWeight="700"
                letterSpacing="1.2"
              >
                RELEASE CARD
              </text>
              {/* chip */}
              <rect
                x="138"
                y="114"
                width="22"
                height="16"
                rx="3"
                fill="#0d1a3a"
                stroke="#93c5fd"
                strokeWidth="1.2"
              />
              <g stroke="#93c5fd" strokeWidth="0.8" opacity="0.7">
                <line x1="138" y1="122" x2="160" y2="122" />
                <line x1="149" y1="114" x2="149" y2="130" />
              </g>
              {/* contactless */}
              <g fill="none" stroke="#93c5fd" strokeWidth="1.3" strokeLinecap="round" opacity="0.8">
                <path d="M 238,112 q 4,6 0,12" />
                <path d="M 243,109 q 6,9 0,18" />
                <path d="M 248,106 q 8,12 0,24" />
              </g>
            </g>
          </g>

          {/* Pocket panel over the items */}
          <path
            d="M 92,126 L 288,126 L 284,236 Q 283,246 273,250 L 196,276 Q 190,278 184,276 L 107,250 Q 97,246 96,236 Z"
            fill="url(#pocketstead-denim)"
            stroke="#4474ff"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect
            x="80"
            y="120"
            width="220"
            height="170"
            fill="url(#pocketstead-twill)"
            opacity="0.13"
            clipPath="url(#pocketstead-pocketClip)"
          />
          {/* hem and double stitching */}
          <line
            x1="94"
            y1="138"
            x2="286"
            y2="138"
            stroke="#60a5fa"
            strokeWidth="1.2"
            strokeDasharray="4 3"
            opacity="0.75"
          />
          <path
            d="M 103,146 L 277,146 L 274,232 Q 273,240 265,243 L 195,266 Q 190,268 185,266 L 115,243 Q 107,240 106,232 Z"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="1.1"
            strokeDasharray="4 3"
            opacity="0.6"
          />
          <path
            d="M 109,151 L 271,151 L 268,229 Q 267,236 260,238 L 194,260 Q 190,261 186,260 L 120,238 Q 113,236 112,229 Z"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="1"
            strokeDasharray="4 3"
            opacity="0.35"
          />
          {/* rivets */}
          <g>
            <circle cx="100" cy="131" r="4.2" fill="#0d1a3a" stroke="#60a5fa" strokeWidth="1.6" />
            <circle cx="100" cy="131" r="1.5" fill="#dbeafe" />
            <circle cx="280" cy="131" r="4.2" fill="#0d1a3a" stroke="#60a5fa" strokeWidth="1.6" />
            <circle cx="280" cy="131" r="1.5" fill="#dbeafe" />
          </g>
          {/* dawn patch: a new day */}
          <g transform="translate(190 206)">
            <circle r="21" fill="#0d1a3a" stroke="#60a5fa" strokeWidth="1.6" />
            <circle
              r="17"
              fill="none"
              stroke="#93c5fd"
              strokeWidth="0.8"
              strokeDasharray="2 2"
              opacity="0.7"
            />
            <path
              d="M -11,5 A 11 11 0 0 1 11,5 Z"
              fill="#60a5fa"
              opacity="0.9"
              filter="url(#pocketstead-softGlow)"
            />
            <g stroke="#93c5fd" strokeWidth="1.3" strokeLinecap="round">
              <line x1="0" y1="-9" x2="0" y2="-13" />
              <line x1="-8" y1="-5" x2="-11" y2="-8" />
              <line x1="8" y1="-5" x2="11" y2="-8" />
            </g>
            <line x1="-15" y1="7" x2="15" y2="7" stroke="#93c5fd" strokeWidth="1.2" />
          </g>
        </g>

        {/* ===== Money left at the end of each day ===== */}
        <g>
          <rect
            x="344"
            y="58"
            width="264"
            height="152"
            rx="10"
            fill="rgba(13, 26, 58, 0.55)"
            stroke="#4474ff"
            strokeWidth="1.4"
          />
          {/* notebook rings */}
          <g fill="#060a18" stroke="#60a5fa" strokeWidth="1.2">
            <circle cx="368" cy="58" r="3.2" />
            <circle cx="398" cy="58" r="3.2" />
            <circle cx="428" cy="58" r="3.2" />
            <circle cx="458" cy="58" r="3.2" />
            <circle cx="488" cy="58" r="3.2" />
            <circle cx="518" cy="58" r="3.2" />
            <circle cx="548" cy="58" r="3.2" />
            <circle cx="578" cy="58" r="3.2" />
          </g>
          <text
            x="362"
            y="82"
            fill="#93c5fd"
            fontSize="8"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontWeight="700"
            letterSpacing="1"
          >
            MONEY LEFT · END OF DAY
          </text>

          {/* day cursor */}
          <rect
            className="pocketstead-cursor"
            x="368"
            y="92"
            width="22"
            height="104"
            rx="5"
            fill="#60a5fa"
            opacity="0.1"
          />

          {/* first short day */}
          <g className="pocketstead-short">
            <rect
              x="518"
              y="92"
              width="22"
              height="104"
              rx="5"
              fill="rgba(245, 158, 11, 0.08)"
              stroke="#f59e0b"
              strokeWidth="1.2"
            />
          </g>
          <text
            x="529"
            y="89"
            textAnchor="middle"
            fill="#f59e0b"
            fontSize="7"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontWeight="700"
            letterSpacing="0.8"
          >
            SHORT
          </text>

          {/* bars (baseline y=164) */}
          <g>
            <rect x="372" y="104" width="14" height="60" rx="3" fill="url(#pocketstead-bar)" />
            <rect x="402" y="114" width="14" height="50" rx="3" fill="url(#pocketstead-bar)" />
            <rect x="432" y="124" width="14" height="40" rx="3" fill="url(#pocketstead-bar)" />
            <rect x="462" y="135" width="14" height="29" rx="3" fill="url(#pocketstead-bar)" />
            <rect x="492" y="148" width="14" height="16" rx="3" fill="url(#pocketstead-bar)" />
            <rect
              x="522"
              y="164"
              width="14"
              height="12"
              rx="3"
              fill="#f59e0b"
              filter="url(#pocketstead-softGlow)"
            />
            <rect x="552" y="164" width="14" height="19" rx="3" fill="#f59e0b" opacity="0.55" />
          </g>
          <line
            x1="362"
            y1="164"
            x2="592"
            y2="164"
            stroke="#93c5fd"
            strokeWidth="0.9"
            strokeDasharray="3 3"
            opacity="0.6"
          />
          <text
            x="596"
            y="167"
            fill="#93c5fd"
            fontSize="7"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            opacity="0.8"
          >
            $0
          </text>
          <g
            fill="#93c5fd"
            fontSize="8"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            textAnchor="middle"
            opacity="0.85"
          >
            <text x="379" y="204">
              1
            </text>
            <text x="409" y="204">
              2
            </text>
            <text x="439" y="204">
              3
            </text>
            <text x="469" y="204">
              4
            </text>
            <text x="499" y="204">
              5
            </text>
            <text x="529" y="204" fill="#f59e0b">
              6
            </text>
            <text x="559" y="204">
              7
            </text>
          </g>
        </g>

        {/* ===== The printed return code ===== */}
        <g transform="rotate(-5 560 238)">
          <rect
            x="516"
            y="206"
            width="88"
            height="62"
            rx="4"
            fill="url(#pocketstead-paper)"
            stroke="#60a5fa"
            strokeWidth="1.4"
          />
          <circle cx="560" cy="210" r="2.6" fill="#93c5fd" />
          <g fill="#93c5fd">
            {/* finder squares */}
            <path d="M 524,216 h 15 v 15 h -15 Z M 527,219 v 9 h 9 v -9 Z" fillRule="evenodd" />
            <rect x="529" y="221" width="5" height="5" />
            <path d="M 524,244 h 15 v 15 h -15 Z M 527,247 v 9 h 9 v -9 Z" fillRule="evenodd" />
            <rect x="529" y="249" width="5" height="5" />
            <path d="M 552,216 h 15 v 15 h -15 Z M 555,219 v 9 h 9 v -9 Z" fillRule="evenodd" />
            <rect x="557" y="221" width="5" height="5" />
            {/* data cells */}
            <rect x="542" y="216" width="3" height="3" />
            <rect x="545" y="222" width="3" height="3" />
            <rect x="542" y="228" width="3" height="3" />
            <rect x="542" y="236" width="3" height="3" />
            <rect x="548" y="236" width="3" height="3" />
            <rect x="554" y="236" width="3" height="3" />
            <rect x="560" y="236" width="3" height="3" />
            <rect x="545" y="242" width="3" height="3" />
            <rect x="551" y="245" width="3" height="3" />
            <rect x="557" y="242" width="3" height="3" />
            <rect x="563" y="248" width="3" height="3" />
            <rect x="548" y="251" width="3" height="3" />
            <rect x="554" y="254" width="3" height="3" />
            <rect x="542" y="256" width="3" height="3" />
            <rect x="560" y="256" width="3" height="3" />
            <rect x="566" y="236" width="3" height="3" />
          </g>
          <text
            x="574"
            y="222"
            fill="#dbeafe"
            fontSize="6.5"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontWeight="700"
            letterSpacing="0.6"
          >
            RETURN
          </text>
          <text
            x="574"
            y="230"
            fill="#dbeafe"
            fontSize="6.5"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontWeight="700"
            letterSpacing="0.6"
          >
            CODE
          </text>
          <g stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" opacity="0.6">
            <line x1="574" y1="242" x2="598" y2="242" />
            <line x1="574" y1="250" x2="592" y2="250" />
            <line x1="574" y1="258" x2="596" y2="258" />
          </g>
        </g>

        {/* Caption */}
        <g transform="translate(200 282)">
          <rect
            width="240"
            height="28"
            rx="6"
            fill="rgba(13, 89, 255, 0.12)"
            stroke="#4474ff"
            strokeWidth="1.2"
          />
          <text
            x="120"
            y="14"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#93c5fd"
            fontSize="10"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontWeight="bold"
            letterSpacing="1"
          >
            POCKETSTEAD // FIRST WEEK HOME
          </text>
        </g>
      </svg>
    </div>
  );
};

export default PocketsteadArt;
