interface AzGoldSealProps {
  className?: string;
  size?: number;
}

export function AzGoldSeal({ className = '', size = 130 }: AzGoldSealProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label="AZ Digital Alchemy Gold Seal — ختم AZ الذهبي الفاخر"
    >
      {/* Ambient soft gold aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full blur-xl opacity-60"
        style={{
          background: 'radial-gradient(circle, rgba(243,211,117,0.45) 0%, rgba(212,175,55,0.25) 50%, transparent 75%)',
        }}
      />

      <svg
        viewBox="0 0 160 160"
        width={size}
        height={size}
        className="relative transition-transform duration-300 hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Radial metallic gold gradient */}
          <radialGradient id="seal-plate" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1C180E" />
            <stop offset="70%" stopColor="#0B0A08" />
            <stop offset="100%" stopColor="#060608" />
          </radialGradient>

          {/* 3D Gold Rim Gradient */}
          <linearGradient id="gold-rim-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2BE" />
            <stop offset="25%" stopColor="#E2BE4B" />
            <stop offset="50%" stopColor="#AA820A" />
            <stop offset="75%" stopColor="#F5DB7E" />
            <stop offset="100%" stopColor="#8A6705" />
          </linearGradient>

          {/* Monogram Gold Gradient */}
          <linearGradient id="monogram-gold" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#FFF9E0" />
            <stop offset="35%" stopColor="#F0CE68" />
            <stop offset="70%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9C7718" />
          </linearGradient>

          {/* Text Path Circle */}
          <path
            id="seal-text-path-top"
            d="M 28 80 A 52 52 0 1 1 132 80"
            fill="none"
          />
          <path
            id="seal-text-path-bottom"
            d="M 132 80 A 52 52 0 0 1 28 80"
            fill="none"
          />
        </defs>

        {/* Outer Circular Shadow Base */}
        <circle cx="80" cy="80" r="76" fill="#060608" stroke="url(#gold-rim-grad)" strokeWidth="1.8" />

        {/* Beaded Pearls Track */}
        <circle
          cx="80"
          cy="80"
          r="71"
          stroke="#D4AF37"
          strokeWidth="1.4"
          strokeDasharray="2.5 3.5"
          strokeOpacity="0.85"
        />

        {/* Secondary Concentric Gold Ring */}
        <circle cx="80" cy="80" r="66" stroke="url(#gold-rim-grad)" strokeWidth="1.2" strokeOpacity="0.7" />

        {/* Inner Seal Dark Plate */}
        <circle cx="80" cy="80" r="64" fill="url(#seal-plate)" />

        {/* Faint Islamic 8-Point Star Guilloche in Background */}
        <g stroke="#D4AF37" strokeWidth="0.6" strokeOpacity="0.25">
          <rect x="52" y="52" width="56" height="56" rx="4" transform="rotate(45 80 80)" />
          <rect x="52" y="52" width="56" height="56" rx="4" />
          <circle cx="80" cy="80" r="28" strokeDasharray="3 3" />
        </g>

        {/* Micro-Engraved Circular Typography */}
        <text
          fill="#ECD078"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
          letterSpacing="2.8"
          opacity="0.9"
        >
          <textPath href="#seal-text-path-top" startOffset="50%" textAnchor="middle">
            AZ DIGITAL ALCHEMY
          </textPath>
        </text>

        <text
          fill="#ECD078"
          fontSize="6.8"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="500"
          letterSpacing="2.4"
          opacity="0.85"
        >
          <textPath href="#seal-text-path-bottom" startOffset="50%" textAnchor="middle">
            · MADINAH 2026 ·
          </textPath>
        </text>

        {/* 8-Point Gold Accent Diamonds on the Rim */}
        <g fill="#F3D375">
          <polygon points="80,12 82,14 80,16 78,14" />
          <polygon points="80,144 82,146 80,148 78,146" />
          <polygon points="14,80 16,82 18,80 16,78" />
          <polygon points="142,80 144,82 146,80 144,78" />
        </g>

        {/* Inner Core Medallion Ring */}
        <circle cx="80" cy="80" r="38" stroke="url(#gold-rim-grad)" strokeWidth="1.6" />
        <circle cx="80" cy="80" r="35.5" stroke="#D4AF37" strokeWidth="0.7" strokeOpacity="0.6" strokeDasharray="2 2" />

        {/* Central Prestigious AZ Monogram */}
        <g id="az-center-monogram">
          {/* Architectural 'A' */}
          <path
            d="M 52 100 L 72 54 L 92 100 M 59 86 L 85 86"
            stroke="url(#monogram-gold)"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Precision 'Z' */}
          <path
            d="M 82 56 L 108 56 L 84 98 L 110 98"
            stroke="#FFF6D8"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Saudi Emerald Base Accent Gem Bar */}
          <line
            x1="62"
            y1="107"
            x2="98"
            y2="107"
            stroke="#169351"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="80" cy="107" r="2.2" fill="#F3D375" />
        </g>
      </svg>
    </div>
  );
}
