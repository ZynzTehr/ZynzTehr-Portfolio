import React from "react";

/*
 * ZYNGR Token Faucet: a Motoko canister holding the ZYNGR supply pipes tokens
 * to a tap, which drips them onto a pile beside the faucet panel's claim of
 * 10,000 ZYNGR while the balance fills.
 */
const ZyngrFaucetArt: React.FC = () => {
  return (
    <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 640 320"
        className="w-full h-full"
        style={{ width: "100%", height: "100%", display: "block" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="zyngr-bg" cx="50%" cy="42%" r="80%">
            <stop offset="0%" stopColor="#0b1328" />
            <stop offset="55%" stopColor="#060a18" />
            <stop offset="100%" stopColor="#020308" />
          </radialGradient>
          <pattern id="zyngr-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#4474ff" strokeWidth="0.6" />
          </pattern>
          <linearGradient id="zyngr-cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2c4fa8" />
            <stop offset="100%" stopColor="#18307a" />
          </linearGradient>
          <linearGradient id="zyngr-cubeLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#16265a" />
            <stop offset="100%" stopColor="#0a1430" />
          </linearGradient>
          <linearGradient id="zyngr-cubeRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1d3576" />
            <stop offset="100%" stopColor="#0d1c4c" />
          </linearGradient>
          <linearGradient id="zyngr-metal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="45%" stopColor="#4474ff" />
            <stop offset="100%" stopColor="#16265a" />
          </linearGradient>
          <linearGradient id="zyngr-panel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#17244f" />
            <stop offset="100%" stopColor="#0b1328" />
          </linearGradient>
          <radialGradient id="zyngr-coin" cx="38%" cy="32%" r="75%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </radialGradient>
          <filter id="zyngr-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="zyngr-softGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* One token: a hexagonal coin stamped with a Z. */}
          <g id="zyngr-token">
            <polygon
              points="0,-11 9.5,-5.5 9.5,5.5 0,11 -9.5,5.5 -9.5,-5.5"
              fill="url(#zyngr-coin)"
              stroke="#fde68a"
              strokeWidth="1"
            />
            <path
              d="M -4,-4 L 4,-4 L -4,4 L 4,4"
              fill="none"
              stroke="#7c2d12"
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        </defs>

        <style>{`
    @keyframes zyngrDrop { 0% { transform: translateY(0px); opacity: 0; } 12% { opacity: 1; } 80% { opacity: 1; } 100% { transform: translateY(92px); opacity: 0; } }
    @keyframes zyngrFill { 0%, 15% { transform: scaleX(0.35); } 85%, 100% { transform: scaleX(1); } }
    @keyframes zyngrFlow { to { stroke-dashoffset: -14; } }
    .zyngr-drop { animation: zyngrDrop 2.4s ease-in infinite; }
    .zyngr-drop-2 { animation-delay: 1.2s; }
    .zyngr-fill { transform-origin: 418px 208px; animation: zyngrFill 4.8s ease-in-out infinite; }
    .zyngr-flow { animation: zyngrFlow 0.9s linear infinite; }
    @media (prefers-reduced-motion: reduce) {
      .zyngr-drop, .zyngr-fill, .zyngr-flow { animation: none; }
    }
  `}</style>

        <rect width="640" height="320" fill="url(#zyngr-bg)" />
        <rect width="640" height="320" fill="url(#zyngr-grid)" opacity="0.07" />

        {/* ===== The canister that holds the supply ===== */}
        <g transform="translate(0 6)">
          <ellipse cx="128" cy="236" rx="92" ry="9" fill="#0d59ff" opacity="0.12" />
          {/* isometric cube */}
          <polygon
            points="128,70 206,112 128,154 50,112"
            fill="url(#zyngr-cubeTop)"
            stroke="#93c5fd"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polygon
            points="50,112 128,154 128,236 50,194"
            fill="url(#zyngr-cubeLeft)"
            stroke="#4474ff"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polygon
            points="128,154 206,112 206,194 128,236"
            fill="url(#zyngr-cubeRight)"
            stroke="#60a5fa"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* stacked tokens on the lid */}
          <g transform="translate(128 106) scale(1.15)">
            <use href="#zyngr-token" />
          </g>
          <g transform="translate(110 115) scale(0.95)" opacity="0.9">
            <use href="#zyngr-token" />
          </g>
          <g transform="translate(146 115) scale(0.95)" opacity="0.9">
            <use href="#zyngr-token" />
          </g>
          {/* labels on the faces */}
          <g transform="matrix(0.92 0.5 0 1 58 128)">
            <text
              x="0"
              y="16"
              fill="#93c5fd"
              fontSize="11"
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              fontWeight="700"
              letterSpacing="1.5"
            >
              ZYNGR
            </text>
            <text
              x="0"
              y="34"
              fill="#dbeafe"
              fontSize="7.5"
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              letterSpacing="0.6"
            >
              SUPPLY
            </text>
            <text
              x="0"
              y="46"
              fill="#dbeafe"
              fontSize="7.5"
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              letterSpacing="0.6"
            >
              1,000,000,000
            </text>
          </g>
          <g transform="matrix(0.92 -0.5 0 1 138 164)">
            <text
              x="0"
              y="16"
              fill="#60a5fa"
              fontSize="9"
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              fontWeight="700"
              letterSpacing="1"
            >
              MOTOKO
            </text>
            <text
              x="0"
              y="30"
              fill="#93c5fd"
              fontSize="7"
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              letterSpacing="0.8"
              opacity="0.8"
            >
              CANISTER
            </text>
          </g>
        </g>

        {/* ===== Pipe into the tap ===== */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 206,132 L 250,132 Q 262,132 262,120 L 262,92 Q 262,80 274,80 L 318,80"
            stroke="#16265a"
            strokeWidth="12"
          />
          <path
            d="M 206,132 L 250,132 Q 262,132 262,120 L 262,92 Q 262,80 274,80 L 318,80"
            stroke="url(#zyngr-metal)"
            strokeWidth="8"
          />
          <path
            className="zyngr-flow"
            d="M 206,132 L 250,132 Q 262,132 262,120 L 262,92 Q 262,80 274,80 L 318,80"
            stroke="#dbeafe"
            strokeWidth="1.6"
            strokeDasharray="4 10"
            opacity="0.8"
          />
        </g>

        {/* ===== The tap ===== */}
        <g>
          <rect
            x="312"
            y="68"
            width="16"
            height="24"
            rx="4"
            fill="url(#zyngr-metal)"
            stroke="#93c5fd"
            strokeWidth="1.2"
          />
          <path
            d="M 324,74 L 370,74 Q 390,74 390,94 L 390,110 L 376,110 L 376,96 Q 376,88 368,88 L 324,88 Z"
            fill="url(#zyngr-metal)"
            stroke="#93c5fd"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* handle */}
          <rect
            x="342"
            y="52"
            width="6"
            height="22"
            rx="2"
            fill="#1d3576"
            stroke="#60a5fa"
            strokeWidth="1.2"
          />
          <rect
            x="326"
            y="46"
            width="38"
            height="8"
            rx="4"
            fill="url(#zyngr-metal)"
            stroke="#93c5fd"
            strokeWidth="1.2"
          />
          <ellipse
            cx="383"
            cy="111"
            rx="8"
            ry="2.4"
            fill="#93c5fd"
            opacity="0.7"
            filter="url(#zyngr-softGlow)"
          />
        </g>

        {/* ===== The pile the drops land on ===== */}
        <g filter="url(#zyngr-softGlow)">
          <ellipse cx="383" cy="246" rx="28" ry="5" fill="#f59e0b" opacity="0.18" />
          <g transform="translate(368 238) scale(0.85)">
            <use href="#zyngr-token" />
          </g>
          <g transform="translate(398 238) scale(0.85)">
            <use href="#zyngr-token" />
          </g>
          <g transform="translate(383 236) scale(0.95)">
            <use href="#zyngr-token" />
          </g>
          <g transform="translate(383 222) scale(0.9)">
            <use href="#zyngr-token" />
          </g>
        </g>

        {/* ===== Falling tokens ===== */}
        <g filter="url(#zyngr-softGlow)">
          <g className="zyngr-drop">
            <g transform="translate(383 124)">
              <use href="#zyngr-token" />
            </g>
          </g>
          <g className="zyngr-drop zyngr-drop-2">
            <g transform="translate(383 124)">
              <use href="#zyngr-token" />
            </g>
          </g>
        </g>

        {/* ===== The faucet panel: claim and balance ===== */}
        <g>
          <rect
            x="404"
            y="128"
            width="204"
            height="112"
            rx="8"
            fill="url(#zyngr-panel)"
            stroke="#4474ff"
            strokeWidth="1.6"
          />
          <rect x="404" y="128" width="204" height="24" rx="8" fill="rgba(68, 116, 255, 0.18)" />
          <rect x="404" y="144" width="204" height="8" fill="rgba(68, 116, 255, 0.18)" />
          <text
            x="418"
            y="144"
            fill="#93c5fd"
            fontSize="9"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontWeight="700"
            letterSpacing="1.5"
          >
            FAUCET
          </text>
          <circle cx="590" cy="140" r="3" fill="#60a5fa" opacity="0.8" />
          <circle cx="578" cy="140" r="3" fill="#60a5fa" opacity="0.45" />
          <text
            x="418"
            y="178"
            fill="#fbbf24"
            fontSize="17"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontWeight="700"
            letterSpacing="0.5"
            filter="url(#zyngr-softGlow)"
          >
            +10,000 ZYNGR
          </text>
          <text
            x="418"
            y="196"
            fill="#93c5fd"
            fontSize="7.5"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            letterSpacing="1"
          >
            BALANCE
          </text>
          <rect
            x="418"
            y="204"
            width="176"
            height="8"
            rx="4"
            fill="#0a1430"
            stroke="#16265a"
            strokeWidth="1"
          />
          <rect
            className="zyngr-fill"
            x="418"
            y="204"
            width="176"
            height="8"
            rx="4"
            fill="#4474ff"
          />
          {/* the claim button */}
          <rect
            x="418"
            y="220"
            width="86"
            height="14"
            rx="4"
            fill="#0d59ff"
            stroke="#93c5fd"
            strokeWidth="1"
          />
          <text
            x="461"
            y="230"
            textAnchor="middle"
            fill="#eaf2ff"
            fontSize="7"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontWeight="700"
            letterSpacing="0.8"
          >
            GIMME GIMME
          </text>
        </g>

        {/* Caption */}
        <g transform="translate(225 272)">
          <rect
            width="190"
            height="28"
            rx="6"
            fill="rgba(13, 89, 255, 0.12)"
            stroke="#4474ff"
            strokeWidth="1.2"
          />
          <text
            x="95"
            y="14"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#93c5fd"
            fontSize="10"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontWeight="bold"
            letterSpacing="1"
          >
            ZYNGR // TOKEN FAUCET
          </text>
        </g>
      </svg>
    </div>
  );
};

export default ZyngrFaucetArt;
