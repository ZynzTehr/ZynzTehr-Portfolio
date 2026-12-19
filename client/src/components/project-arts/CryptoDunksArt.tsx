import React from "react";

/*
 * CryptoDunks / OpenD: three NFT cards under OpenD's own tabs, one per tab.
 * A pixel portrait scans into being in the Minter, the middle one is listed for
 * sale in Discover, and the last sits in My NFTs.
 */

// 12x12 pixel portraits in the site's palette; "." is empty.
const SPRITES: Record<string, string[]> = {
  beanie: [
    "....hhhh....",
    "...hhhhhh...",
    "..hHhhhhhh..",
    "..hhhhhhhh..",
    "..ffffffff..",
    "..fweffwef..",
    "..ffffffff..",
    "..ffffsfff..",
    "..ffmmmmff..",
    "...ffffff...",
    "....cccc....",
    "...cccccc...",
  ],
  mohawk: [
    ".....HH.....",
    ".....hh.....",
    "....hhhh....",
    "...ffhhff...",
    "..ffffffff..",
    "..fewffewf..",
    "..ffffffff..",
    "..fffssfff..",
    "..ffmmmmff..",
    "...ffaaff...",
    "....cccc....",
    "...cccccc...",
  ],
  long: [
    "...hh..hh...",
    "..hHhhhhHh..",
    "..hhffffhh..",
    ".hhffffffhh.",
    ".hfweffwefh.",
    ".hhffffffhh.",
    ".hhfffsffhh.",
    ".hhffmmffhh.",
    "..hffffffh..",
    "..hhffffhh..",
    "...cccccc...",
    "..cccccccc..",
  ],
};

const COLORS: Record<string, string> = {
  h: "#7cc4f5",
  H: "#dbeafe",
  f: "#2c62ef",
  s: "#1c49d4",
  e: "#03060f",
  w: "#dbeafe",
  m: "#0a1430",
  c: "#1d3576",
  a: "#f59e0b",
};

const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const PX = 6;

const Sprite: React.FC<{ name: string; x: number; y: number }> = ({ name, x, y }) => (
  <g filter="url(#dunks-pixelGlow)">
    {SPRITES[name].flatMap((row, r) =>
      row
        .split("")
        .map((ch, c) =>
          ch === "." ? null : (
            <rect
              key={`${r}-${c}`}
              x={x + c * PX}
              y={y + r * PX}
              width={PX}
              height={PX}
              fill={COLORS[ch]}
            />
          ),
        ),
    )}
  </g>
);

interface CardProps {
  cx: number;
  top: number;
  sprite: string;
  label: string;
  badge: string;
  tone: "ice" | "sale";
  tilt: number;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ cx, top, sprite, label, badge, tone, tilt, children }) => {
  const x = cx - 54;
  const sale = tone === "sale";
  return (
    <g transform={`rotate(${tilt} ${cx} ${top + 79})`}>
      <rect
        x={x}
        y={top}
        width="108"
        height="158"
        rx="8"
        fill="url(#dunks-card)"
        stroke="#4474ff"
        strokeWidth="1.6"
      />
      <rect
        x={x + 8}
        y={top + 8}
        width="92"
        height="92"
        rx="5"
        fill="#060a18"
        stroke="#16265a"
        strokeWidth="1"
      />
      <Sprite name={sprite} x={x + 18} y={top + 18} />
      {children}
      <text
        x={x + 10}
        y={top + 118}
        fill="#dbeafe"
        fontSize="8.5"
        fontFamily={MONO}
        fontWeight="700"
        letterSpacing="0.6"
      >
        {label}
      </text>
      <rect
        className={sale ? "dunks-sale" : undefined}
        x={x + 10}
        y={top + 128}
        width={badge.length * 5.4 + 12}
        height="16"
        rx="4"
        fill={sale ? "rgba(245, 158, 11, 0.14)" : "rgba(68, 116, 255, 0.18)"}
        stroke={sale ? "#fbbf24" : "#93c5fd"}
        strokeWidth="1"
      />
      <text
        x={x + 16}
        y={top + 139}
        fill={sale ? "#fbbf24" : "#93c5fd"}
        fontSize="7.5"
        fontFamily={MONO}
        fontWeight="700"
        letterSpacing="0.8"
      >
        {badge}
      </text>
    </g>
  );
};

const CryptoDunksArt: React.FC = () => {
  return (
    <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 640 320"
        className="w-full h-full"
        style={{ width: "100%", height: "100%", display: "block" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="dunks-bg" cx="50%" cy="45%" r="80%">
            <stop offset="0%" stopColor="#0b1328" />
            <stop offset="55%" stopColor="#060a18" />
            <stop offset="100%" stopColor="#020308" />
          </radialGradient>
          <pattern id="dunks-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#4474ff" strokeWidth="0.6" />
          </pattern>
          <linearGradient id="dunks-card" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#17244f" />
            <stop offset="100%" stopColor="#0b1328" />
          </linearGradient>
          <filter id="dunks-glow" x="-30%" y="-300%" width="160%" height="700%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="dunks-pixelGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="dunks-scanClip">
            <rect x="94" y="86" width="92" height="92" rx="5" />
          </clipPath>
        </defs>

        <style>{`
          @keyframes dunksScan { 0% { transform: translateY(0px); } 100% { transform: translateY(89px); } }
          @keyframes dunksSale { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
          @keyframes dunksFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
          .dunks-scan { animation: dunksScan 2.4s linear infinite; }
          .dunks-sale { animation: dunksSale 2.4s ease-in-out infinite; }
          .dunks-float { animation: dunksFloat 6s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) {
            .dunks-scan, .dunks-sale, .dunks-float { animation: none; }
          }
        `}</style>

        <rect width="640" height="320" fill="url(#dunks-bg)" />
        <rect width="640" height="320" fill="url(#dunks-grid)" opacity="0.07" />

        {/* OpenD's own bar: the three tabs the cards below stand for */}
        <line x1="40" y1="56" x2="600" y2="56" stroke="#4474ff" strokeWidth="1" opacity="0.35" />
        <text
          x="40"
          y="44"
          fill="#93c5fd"
          fontSize="11"
          fontFamily={MONO}
          fontWeight="700"
          letterSpacing="2"
        >
          OPEND
        </text>
        <text
          x="600"
          y="44"
          textAnchor="end"
          fill="#60a5fa"
          fontSize="8.5"
          fontFamily={MONO}
          letterSpacing="1.2"
        >
          MINTER · DISCOVER · MY NFTS
        </text>

        <ellipse cx="320" cy="236" rx="200" ry="8" fill="#0d59ff" opacity="0.1" />

        <Card
          cx={140}
          top={78}
          sprite="beanie"
          label="CRYPTODUNK #1"
          badge="MINTING"
          tone="ice"
          tilt={-6}
        >
          {/* The Minter prints the portrait: a scan line runs down it. */}
          <g clipPath="url(#dunks-scanClip)">
            <rect
              className="dunks-scan"
              x="94"
              y="86"
              width="92"
              height="3"
              fill="#dbeafe"
              filter="url(#dunks-glow)"
              opacity="0.9"
            />
          </g>
        </Card>
        <Card
          cx={500}
          top={78}
          sprite="long"
          label="CRYPTODUNK #3"
          badge="OWNED"
          tone="ice"
          tilt={6}
        />
        <g className="dunks-float">
          <Card
            cx={320}
            top={68}
            sprite="mohawk"
            label="CRYPTODUNK #2"
            badge="FOR SALE"
            tone="sale"
            tilt={0}
          />
        </g>

        {/* Caption */}
        <g transform="translate(220 272)">
          <rect
            width="200"
            height="28"
            rx="6"
            fill="rgba(13, 89, 255, 0.12)"
            stroke="#4474ff"
            strokeWidth="1.2"
          />
          <text
            x="100"
            y="14"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#93c5fd"
            fontSize="10"
            fontFamily={MONO}
            fontWeight="bold"
            letterSpacing="1"
          >
            OPEND // NFT MARKETPLACE
          </text>
        </g>
      </svg>
    </div>
  );
};

export default CryptoDunksArt;
