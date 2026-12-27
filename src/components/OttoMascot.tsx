import { useId } from 'react';

interface OttoBadgeProps {
  size?: number;
  className?: string;
}

/** Compact circular coral Otto mark with cream wave and blinking/glancing eyes */
export function OttoBadge({ size = 34, className = '' }: OttoBadgeProps) {
  const clipId = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`block shrink-0 ${className}`}
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`otto-clip-${clipId}`}>
          <circle cx="50" cy="50" r="46" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="46" fill="var(--ot-coral)" />
      <g clipPath={`url(#otto-clip-${clipId})`}>
        <path
          d="M0 70 Q16 57 30 70 Q44 83 54 70 Q66 56 80 70 Q90 79 100 68 L100 104 L0 104 Z"
          fill="var(--ot-cream)"
        />
      </g>
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke="var(--ot-navy)"
        strokeWidth="3.5"
        strokeOpacity="0.12"
      />
      <g className="badge-blink">
        <circle cx="34" cy="41" r="11" fill="#ffffff" />
        <circle cx="66" cy="41" r="11" fill="#ffffff" />
        <g className="badge-look">
          <circle cx="36" cy="42" r="6" fill="var(--ot-navy)" />
          <circle cx="68" cy="42" r="6" fill="var(--ot-navy)" />
          <circle cx="38" cy="40" r="2" fill="#ffffff" opacity="0.85" />
          <circle cx="70" cy="40" r="2" fill="#ffffff" opacity="0.85" />
        </g>
      </g>
    </svg>
  );
}

interface OttoHeroProps {
  className?: string;
}

/** Full playful coral octopus mascot with navy outline and animated tentacles */
export function OttoHero({ className = '' }: OttoHeroProps) {
  return (
    <svg
      viewBox="-26 -20 252 246"
      className={`block overflow-visible ${className}`}
      role="img"
      aria-label="Otto the coral octopus mascot"
    >
      <g className="otto-bob">
        {/* Back / swaying arms with bold navy outline and coral core */}
        <g className="otto-arm" style={{ transformOrigin: '50px 124px', animationDelay: '0s' }}>
          <path
            d="M50 124 C22 134 8 152 16 172"
            fill="none"
            stroke="var(--ot-navy)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M50 124 C22 134 8 152 16 172"
            fill="none"
            stroke="var(--ot-coral)"
            strokeWidth="18"
            strokeLinecap="round"
          />
        </g>

        <g className="otto-arm" style={{ transformOrigin: '72px 138px', animationDelay: '-0.35s' }}>
          <path
            d="M72 138 C56 156 54 176 66 186"
            fill="none"
            stroke="var(--ot-navy)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M72 138 C56 156 54 176 66 186"
            fill="none"
            stroke="var(--ot-coral)"
            strokeWidth="18"
            strokeLinecap="round"
          />
        </g>

        <g className="otto-arm" style={{ transformOrigin: '96px 144px', animationDelay: '-0.7s' }}>
          <path
            d="M96 144 C92 164 100 182 114 186"
            fill="none"
            stroke="var(--ot-navy)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M96 144 C92 164 100 182 114 186"
            fill="none"
            stroke="var(--ot-coral)"
            strokeWidth="18"
            strokeLinecap="round"
          />
        </g>

        <g className="otto-arm" style={{ transformOrigin: '124px 140px', animationDelay: '-0.25s' }}>
          <path
            d="M124 140 C138 160 142 178 134 186"
            fill="none"
            stroke="var(--ot-navy)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M124 140 C138 160 142 178 134 186"
            fill="none"
            stroke="var(--ot-coral)"
            strokeWidth="18"
            strokeLinecap="round"
          />
        </g>

        <g className="otto-arm" style={{ transformOrigin: '150px 124px', animationDelay: '-0.55s' }}>
          <path
            d="M150 124 C178 134 192 152 184 172"
            fill="none"
            stroke="var(--ot-navy)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M150 124 C178 134 192 152 184 172"
            fill="none"
            stroke="var(--ot-coral)"
            strokeWidth="18"
            strokeLinecap="round"
          />
        </g>

        {/* Main raised juggling side arms */}
        <g className="otto-arm" style={{ transformOrigin: '42px 104px', animationDelay: '-0.4s' }}>
          <path
            d="M42 104 C16 98 2 76 10 56"
            fill="none"
            stroke="var(--ot-navy)"
            strokeWidth="28"
            strokeLinecap="round"
          />
          <path
            d="M42 104 C16 98 2 76 10 56"
            fill="none"
            stroke="var(--ot-coral)"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </g>

        <g className="otto-arm" style={{ transformOrigin: '158px 104px', animationDelay: '-0.15s' }}>
          <path
            d="M158 104 C184 98 198 76 190 56"
            fill="none"
            stroke="var(--ot-navy)"
            strokeWidth="28"
            strokeLinecap="round"
          />
          <path
            d="M158 104 C184 98 198 76 190 56"
            fill="none"
            stroke="var(--ot-coral)"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </g>

        {/* Body dome */}
        <ellipse
          cx="100"
          cy="86"
          rx="62"
          ry="58"
          fill="var(--ot-coral)"
          stroke="var(--ot-navy)"
          strokeWidth="6.5"
        />

        {/* Soft crown highlight */}
        <path
          d="M66 44 C78 36 96 34 114 38"
          fill="none"
          stroke="#ffd2c2"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Scalloped cream belly patch */}
        <path
          d="M54 118 Q68 106 82 117 Q96 128 110 116 Q124 105 144 117 C136 135 119 144 100 144 C80 144 62 135 54 118 Z"
          fill="var(--ot-cream)"
        />

        {/* Eyes */}
        <g className="otto-blink">
          <circle cx="76" cy="78" r="16" fill="#ffffff" stroke="var(--ot-navy)" strokeWidth="4.5" />
          <circle
            cx="124"
            cy="78"
            r="16"
            fill="#ffffff"
            stroke="var(--ot-navy)"
            strokeWidth="4.5"
          />
          <g className="otto-look">
            <circle cx="79" cy="79" r="8.5" fill="var(--ot-navy)" />
            <circle cx="127" cy="79" r="8.5" fill="var(--ot-navy)" />
            <circle cx="82" cy="75.5" r="2.8" fill="#ffffff" />
            <circle cx="130" cy="75.5" r="2.8" fill="#ffffff" />
          </g>
        </g>

        {/* Warm rosy cheeks */}
        <ellipse cx="56" cy="96" rx="8" ry="4.5" fill="#e06a47" opacity="0.45" />
        <ellipse cx="144" cy="96" rx="8" ry="4.5" fill="#e06a47" opacity="0.45" />

        {/* Friendly smile */}
        <path
          d="M91 96 Q100 105 109 96"
          fill="none"
          stroke="var(--ot-navy)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
