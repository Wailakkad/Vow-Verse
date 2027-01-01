import React from 'react';

/** Fine antique-gold botanical V crest used above the Vow & Verse wordmark */
export const BrandCrest: React.FC<{ className?: string }> = ({ className = 'w-10 h-8' }) => (
  <svg
    viewBox="0 0 64 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle olive sprig left */}
    <path
      d="M20 35C15 29 13 21 15 13"
      stroke="#C6AD79"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M14.8 25.5C11.2 24.4 9.2 21.8 9.2 19.6C12 19.8 14.3 21.7 14.8 25.5Z"
      stroke="#C6AD79"
      strokeWidth="1"
      fill="rgba(198,173,121,0.16)"
    />
    <path
      d="M14.6 18.8C11.8 17.5 10.6 15.1 10.9 12.9C13.3 13.7 14.8 15.9 14.6 18.8Z"
      stroke="#C6AD79"
      strokeWidth="1"
      fill="rgba(198,173,121,0.16)"
    />
    <path
      d="M16.8 29.8C19.8 28.4 21.2 25.8 20.9 23.4C18.3 24.1 16.5 26.5 16.8 29.8Z"
      stroke="#C6AD79"
      strokeWidth="1"
      fill="rgba(198,173,121,0.16)"
    />

    {/* Subtle olive sprig right */}
    <path
      d="M44 35C49 29 51 21 49 13"
      stroke="#C6AD79"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M49.2 25.5C52.8 24.4 54.8 21.8 54.8 19.6C52 19.8 49.7 21.7 49.2 25.5Z"
      stroke="#C6AD79"
      strokeWidth="1"
      fill="rgba(198,173,121,0.16)"
    />
    <path
      d="M49.4 18.8C52.2 17.5 53.4 15.1 53.1 12.9C50.7 13.7 49.2 15.9 49.4 18.8Z"
      stroke="#C6AD79"
      strokeWidth="1"
      fill="rgba(198,173,121,0.16)"
    />
    <path
      d="M47.2 29.8C44.2 28.4 42.8 25.8 43.1 23.4C45.7 24.1 47.5 26.5 47.2 29.8Z"
      stroke="#C6AD79"
      strokeWidth="1"
      fill="rgba(198,173,121,0.16)"
    />

    {/* Center serif V monogram */}
    <path
      d="M22.5 13.5H27.2M36.8 13.5H41.5M24.8 13.5L32 33.5L39.2 13.5"
      stroke="#D7C091"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M26 17.5L32 34L38 17.5"
      stroke="#C6AD79"
      strokeWidth="0.9"
      strokeOpacity="0.6"
    />
    <circle cx="32" cy="9.5" r="1.4" fill="#D7C091" />
  </svg>
);

/** Sculpted oxblood wax seal with laurel wreath, V&V monogram, and subtle natural twine */
export const WaxSeal: React.FC<{
  size?: 'lg' | 'sm';
  withTwine?: boolean;
  className?: string;
}> = ({ size = 'lg', withTwine = true, className = '' }) => {
  const dimension = size === 'lg' ? 'w-32 h-32 sm:w-36 sm:h-36' : 'w-14 h-14';
  return (
    <div className={`relative select-none ${dimension} ${className}`}>
      {withTwine && (
        <svg
          viewBox="0 0 180 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
          aria-hidden="true"
        >
          {/* Twine tails peeking behind bottom-right of seal */}
          <path
            d="M108 106C124 122 136 132 152 138"
            stroke="#BBA786"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M108 106C124 122 136 132 152 138"
            stroke="#7B6A50"
            strokeWidth="1"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
          <path
            d="M103 114C112 132 117 148 122 162"
            stroke="#C7B596"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M103 114C112 132 117 148 122 162"
            stroke="#7D6C52"
            strokeWidth="0.9"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
        </svg>
      )}

      <svg
        viewBox="0 0 160 160"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full wax-seal-shadow"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`waxOuter-${size}`} cx="38%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#933443" />
            <stop offset="40%" stopColor="#72202E" />
            <stop offset="82%" stopColor="#52141F" />
            <stop offset="100%" stopColor="#3B0D16" />
          </radialGradient>
          <radialGradient id={`waxInner-${size}`} cx="58%" cy="62%" r="60%">
            <stop offset="0%" stopColor="#7D2634" />
            <stop offset="65%" stopColor="#5A1723" />
            <stop offset="100%" stopColor="#3E0F18" />
          </radialGradient>
          <linearGradient id={`waxRim-${size}`} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#B85665" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#74212F" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#2D0910" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Organic hand-poured melted wax silhouette */}
        <path
          d="M78 10C96 8 112 15 123 26C136 39 149 52 148 73C147 93 152 108 138 123C124 138 109 148 88 148C67 148 53 152 37 139C20 126 11 112 12 90C13 69 10 53 24 36C38 19 57 12 78 10Z"
          fill={`url(#waxOuter-${size})`}
        />

        {/* Secondary soft poured rim mound */}
        <path
          d="M79 18C94 16 108 23 118 33C128 43 139 55 139 74C139 91 141 106 129 119C118 131 105 139 87 139C69 139 55 141 42 130C29 119 20 107 21 89C22 72 20 57 32 42C44 27 61 20 79 18Z"
          fill="none"
          stroke={`url(#waxRim-${size})`}
          strokeWidth="6"
        />

        {/* Specular melted wax ridges */}
        <path
          d="M36 48C46 31 63 23 82 22"
          fill="none"
          stroke="#C26E7B"
          strokeOpacity="0.36"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M124 114C114 128 97 136 78 137"
          fill="none"
          stroke="#2A090F"
          strokeOpacity="0.45"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Recessed circular die stamp */}
        <circle
          cx="80"
          cy="79"
          r="46"
          fill={`url(#waxInner-${size})`}
          stroke="#3E0F18"
          strokeWidth="2.2"
        />
        <circle
          cx="80"
          cy="79"
          r="42.5"
          fill="none"
          stroke="#A84A59"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />

        {/* Embossed laurel wreath left */}
        <path
          d="M74 112C57 107 47 93 48 75C49 62 56 51 67 45"
          fill="none"
          stroke="#A44D5A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {[
          'M48.5 89L42 84L49.5 83',
          'M47 78L40 74L48 72',
          'M49 67L43 62L51 61',
          'M55 56L51 50L59 51',
          'M54 98L48 97L54 93',
          'M62 106L58 107L62 102',
        ].map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="rgba(164,77,90,0.28)"
            stroke="#431018"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        ))}

        {/* Embossed laurel wreath right */}
        <path
          d="M86 112C103 107 113 93 112 75C111 62 104 51 93 45"
          fill="none"
          stroke="#A44D5A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {[
          'M111.5 89L118 84L110.5 83',
          'M113 78L120 74L112 72',
          'M111 67L117 62L109 61',
          'M105 56L109 50L101 51',
          'M106 98L112 97L106 93',
          'M98 106L102 107L98 102',
        ].map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="rgba(164,77,90,0.28)"
            stroke="#431018"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        ))}

        {/* Debossed V&V serif mark */}
        <text
          x="80"
          y="87"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="31"
          fontWeight="500"
          letterSpacing="-0.5"
          fill="#401018"
        >
          V&amp;V
        </text>
        <text
          x="79.2"
          y="86.1"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="31"
          fontWeight="500"
          letterSpacing="-0.5"
          fill="#B15B69"
          fillOpacity="0.62"
        >
          V&amp;V
        </text>
      </svg>
    </div>
  );
};

/** Delicate watercolor-style botanical olive branch used inside the Olive Seal invitation card */
export const OliveBranch: React.FC<{ className?: string; tone?: string }> = ({
  className = 'w-28 h-12',
  tone = '#6E7A5D',
}) => (
  <svg
    viewBox="0 0 180 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Main curving stem */}
    <path
      d="M22 52C52 38 89 34 148 31"
      stroke={tone}
      strokeOpacity="0.8"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M68 38C82 28 96 22 118 16"
      stroke={tone}
      strokeOpacity="0.65"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    {/* Olive leaves */}
    <ellipse cx="44" cy="40" rx="11" ry="4.3" transform="rotate(-32 44 40)" fill={tone} fillOpacity="0.68" />
    <ellipse cx="52" cy="52" rx="12" ry="4.2" transform="rotate(24 52 52)" fill={tone} fillOpacity="0.52" />
    <ellipse cx="76" cy="28" rx="12.5" ry="4.5" transform="rotate(-38 76 28)" fill={tone} fillOpacity="0.72" />
    <ellipse cx="86" cy="47" rx="13" ry="4.5" transform="rotate(18 86 47)" fill={tone} fillOpacity="0.64" />
    <ellipse cx="104" cy="20" rx="11" ry="4" transform="rotate(-24 104 20)" fill={tone} fillOpacity="0.56" />
    <ellipse cx="116" cy="39" rx="13" ry="4.4" transform="rotate(-14 116 39)" fill={tone} fillOpacity="0.74" />
    <ellipse cx="122" cy="50" rx="11" ry="3.8" transform="rotate(28 122 50)" fill={tone} fillOpacity="0.48" />
    <ellipse cx="143" cy="27" rx="11.5" ry="4" transform="rotate(-20 143 27)" fill={tone} fillOpacity="0.68" />
    <ellipse cx="152" cy="35" rx="9" ry="3.4" transform="rotate(10 152 35)" fill={tone} fillOpacity="0.54" />
    {/* Subtle olives */}
    <circle cx="98" cy="35" r="3.4" fill="#465239" fillOpacity="0.68" />
    <circle cx="64" cy="46" r="2.9" fill="#465239" fillOpacity="0.52" />
  </svg>
);

/** Blind-embossed ogee arch double border for the envelope & Olive Seal phone card */
export const OgeeFrameSvg: React.FC<{
  className?: string;
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
}> = ({
  className = '',
  stroke = '#BFA26A',
  strokeOpacity = 0.55,
  strokeWidth = 1.2,
}) => (
  <svg
    viewBox="0 0 320 560"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M160 12C176 34 218 44 268 78C290 92 302 108 302 134V544H18V134C18 108 30 92 52 78C102 44 144 34 160 12Z"
      stroke={stroke}
      strokeOpacity={strokeOpacity}
      strokeWidth={strokeWidth}
    />
    <path
      d="M160 26C174 45 212 54 256 84C276 97 288 112 288 136V532H32V136C32 112 44 97 64 84C108 54 146 45 160 26Z"
      stroke={stroke}
      strokeOpacity={strokeOpacity * 0.68}
      strokeWidth={strokeWidth * 0.8}
    />
  </svg>
);
