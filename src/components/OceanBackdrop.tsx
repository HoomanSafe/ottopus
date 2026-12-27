export function OceanBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Sunlit diagonal shafts */}
      <div
        className="ot-shaft left-[12%] h-[82%] w-[160px]"
        style={{ ['--ot-shaft-tilt' as string]: '14deg' }}
      />
      <div
        className="ot-shaft left-[44%] h-[90%] w-[210px]"
        style={{ ['--ot-shaft-tilt' as string]: '8deg', animationDelay: '-6s' }}
      />
      <div
        className="ot-shaft right-[14%] h-[78%] w-[150px]"
        style={{ ['--ot-shaft-tilt' as string]: '-10deg', animationDelay: '-11s' }}
      />

      {/* Rising bubbles */}
      <span
        className="ot-bubble"
        style={{ left: '8%', bottom: '8%', width: 9, height: 9, animationDelay: '0s', animationDuration: '7s' }}
      />
      <span
        className="ot-bubble"
        style={{ left: '22%', bottom: '12%', width: 6, height: 6, animationDelay: '1.8s', animationDuration: '6.2s' }}
      />
      <span
        className="ot-bubble"
        style={{ left: '46%', bottom: '6%', width: 5, height: 5, animationDelay: '2.6s', animationDuration: '8s' }}
      />
      <span
        className="ot-bubble"
        style={{ left: '66%', bottom: '14%', width: 11, height: 11, animationDelay: '1.1s', animationDuration: '7.6s' }}
      />
      <span
        className="ot-bubble"
        style={{ left: '88%', bottom: '10%', width: 7, height: 7, animationDelay: '4.4s', animationDuration: '6.5s' }}
      />
      <span
        className="ot-bubble"
        style={{ left: '78%', bottom: '28%', width: 8, height: 8, animationDelay: '3.2s', animationDuration: '8.4s' }}
      />

      {/* Swimming sea creatures */}
      <svg
        viewBox="0 0 23 14"
        width="26"
        height="16"
        className="ot-sea-life"
        style={{
          left: '86%',
          top: '16%',
          animationDelay: '0s',
          ['--ot-sea-travel' as string]: '-180px',
          ['--ot-sea-lift' as string]: '-14px',
          ['--ot-sea-dur' as string]: '48s',
          ['--ot-sea-opacity' as string]: '0.85',
        }}
      >
        <ellipse cx="9" cy="7" rx="7" ry="4.4" fill="currentColor" />
        <path d="M15.4 7 22.5 2.8v8.4L15.4 7Z" fill="currentColor" opacity=".8" />
        <path d="M9 2.7 11.7.7l.5 2.6Z" fill="currentColor" opacity=".65" />
      </svg>

      <svg
        viewBox="0 0 23 14"
        width="17"
        height="10"
        className="ot-sea-life"
        style={{
          left: '52%',
          top: '28%',
          animationDelay: '-18s',
          ['--ot-sea-travel' as string]: '150px',
          ['--ot-sea-lift' as string]: '12px',
          ['--ot-sea-dur' as string]: '56s',
          ['--ot-sea-opacity' as string]: '0.6',
        }}
      >
        <ellipse cx="9" cy="7" rx="7" ry="4.4" fill="currentColor" />
        <path d="M15.4 7 22.5 2.8v8.4L15.4 7Z" fill="currentColor" opacity=".8" />
        <path d="M9 2.7 11.7.7l.5 2.6Z" fill="currentColor" opacity=".65" />
      </svg>

      {/* Warm coral jellyfish */}
      <svg
        viewBox="0 0 18 24"
        width="21"
        height="28"
        className="ot-sea-life ot-sea-life--jelly ot-sea-life--warm"
        style={{
          left: '93%',
          top: '54%',
          animationDelay: '-2s',
          ['--ot-sea-opacity' as string]: '0.78',
        }}
      >
        <path
          d="M1 10.5C1 5.8 4.6 2 9 2s8 3.8 8 8.5v1.4c0 .6-.5 1.1-1.1 1.1H2.1A1.1 1.1 0 0 1 1 11.9v-1.4Z"
          fill="currentColor"
        />
        <path
          d="M4.4 13.8c0 3-1.3 4.3-1.3 7.1M7.5 13.8c0 3.6.8 5 .2 7.9M10.5 13.8c0 3.6-.8 5-.2 7.9M13.6 13.8c0 3 1.3 4.3 1.3 7.1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity=".75"
        />
      </svg>

      <svg
        viewBox="0 0 18 24"
        width="14"
        height="19"
        className="ot-sea-life ot-sea-life--jelly ot-sea-life--warm"
        style={{
          left: '48%',
          top: '64%',
          animationDelay: '-5s',
          ['--ot-sea-opacity' as string]: '0.52',
        }}
      >
        <path
          d="M1 10.5C1 5.8 4.6 2 9 2s8 3.8 8 8.5v1.4c0 .6-.5 1.1-1.1 1.1H2.1A1.1 1.1 0 0 1 1 11.9v-1.4Z"
          fill="currentColor"
        />
        <path
          d="M4.4 13.8c0 3-1.3 4.3-1.3 7.1M7.5 13.8c0 3.6.8 5 .2 7.9M10.5 13.8c0 3.6-.8 5-.2 7.9M13.6 13.8c0 3 1.3 4.3 1.3 7.1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity=".75"
        />
      </svg>

      {/* Sea turtle */}
      <svg
        viewBox="0 0 28 16"
        width="36"
        height="20"
        className="ot-sea-life"
        style={{
          left: '28%',
          top: '82%',
          animationDelay: '-12s',
          ['--ot-sea-travel' as string]: '220px',
          ['--ot-sea-lift' as string]: '-16px',
          ['--ot-sea-dur' as string]: '72s',
          ['--ot-sea-opacity' as string]: '0.75',
        }}
      >
        <ellipse cx="12" cy="8" rx="8.2" ry="5.4" fill="currentColor" />
        <circle cx="22.6" cy="8.2" r="2.7" fill="currentColor" opacity=".9" />
        <path
          d="M7 3.4 3.6 1.2M7 12.6 3.6 14.8M17 3.6l3.2-2.2M17 12.4l3.2 2.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".8"
        />
      </svg>

      {/* Little coral crab */}
      <svg
        viewBox="0 0 22 14"
        width="24"
        height="15"
        className="ot-sea-life ot-sea-life--warm"
        style={{
          left: '16%',
          top: '91%',
          animationDelay: '-3s',
          ['--ot-sea-travel' as string]: '100px',
          ['--ot-sea-lift' as string]: '0px',
          ['--ot-sea-dur' as string]: '42s',
          ['--ot-sea-opacity' as string]: '0.88',
        }}
      >
        <ellipse cx="11" cy="8.2" rx="5.6" ry="3.8" fill="currentColor" />
        <path
          d="M5 4.8A2.3 2.3 0 1 0 3.2 8.4M17 4.8A2.3 2.3 0 1 1 18.8 8.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="m6.7 11.2-2 2.1M9.1 12v1.6M12.9 12v1.6M15.3 11.2l2 2.1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity=".85"
        />
      </svg>

      {/* Seabed layered waves and swaying kelp fronds */}
      <svg
        viewBox="0 0 1440 170"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-[120px] w-full sm:h-[170px]"
      >
        <path
          d="M0 90 C 180 60 320 120 520 96 S 900 50 1100 88 S 1340 120 1440 80 L1440 170 L0 170 Z"
          fill="color-mix(in srgb, var(--ot-plan) 24%, var(--ot-water-3))"
        />
        <path
          d="M0 130 C 240 110 420 150 700 128 S 1160 110 1440 136 L1440 170 L0 170 Z"
          fill="color-mix(in srgb, var(--ot-plan) 36%, var(--ot-water-3))"
          opacity="0.65"
        />
        <g
          fill="none"
          stroke="color-mix(in srgb, var(--ot-plan) 44%, var(--ot-water-3))"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <path className="ot-kelp" d="M130 124 C 120 92 146 72 132 42" />
          <path
            className="ot-kelp"
            style={{ animationDelay: '-2s' }}
            d="M150 128 C 162 98 140 82 156 58"
          />
          <path
            className="ot-kelp"
            style={{ animationDelay: '-1s' }}
            d="M1180 110 C 1170 80 1196 60 1182 26"
          />
          <path
            className="ot-kelp"
            style={{ animationDelay: '-3s' }}
            d="M1202 114 C 1212 86 1190 70 1206 44"
          />
          <path
            className="ot-kelp"
            style={{ animationDelay: '-2.4s' }}
            d="M1224 118 C 1216 96 1234 84 1226 64"
          />
        </g>
      </svg>
    </div>
  );
}
