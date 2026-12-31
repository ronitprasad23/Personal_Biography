/**
 * Minimalist dark-studio vector artwork matching the #151515 / #202020 / #36B9E9 / #A879D8
 * aesthetic for analytics projects and Business Analysis practice case studies.
 */
export default function ProjectArtwork({ variant }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#141414] transition-transform duration-500 ease-out group-hover:scale-105"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`glow-blue-${variant}`} cx="32%" cy="38%" r="55%">
            <stop offset="0%" stopColor="#36B9E9" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#141414" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`glow-purple-${variant}`} cx="72%" cy="62%" r="52%">
            <stop offset="0%" stopColor="#A879D8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#141414" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`line-grad-${variant}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#36B9E9" />
            <stop offset="100%" stopColor="#A879D8" />
          </linearGradient>
          <linearGradient id={`glass-fill-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.015" />
          </linearGradient>
        </defs>

        <rect width="640" height="360" fill="#141414" />
        <rect width="640" height="360" fill={`url(#glow-blue-${variant})`} />
        <rect width="640" height="360" fill={`url(#glow-purple-${variant})`} />

        {/* Subtle studio grid */}
        <g stroke="#FFFFFF" strokeOpacity="0.04" strokeWidth="1">
          <line x1="80" y1="0" x2="80" y2="360" />
          <line x1="200" y1="0" x2="200" y2="360" />
          <line x1="320" y1="0" x2="320" y2="360" />
          <line x1="440" y1="0" x2="440" y2="360" />
          <line x1="560" y1="0" x2="560" y2="360" />
          <line x1="0" y1="90" x2="640" y2="90" />
          <line x1="0" y1="180" x2="640" y2="180" />
          <line x1="0" y1="270" x2="640" y2="270" />
        </g>

        {variant === 'sales-forecasting' && (
          <g>
            {/* Confidence band */}
            <path
              d="M60 265 C150 245, 210 215, 290 205 C355 196, 390 120, 440 122 C495 124, 520 148, 585 92 L585 170 C525 196, 480 185, 430 190 C365 196, 320 240, 240 250 C170 258, 120 278, 60 288 Z"
              fill={`url(#line-grad-${variant})`}
              fillOpacity="0.14"
            />
            {/* Historical + forecast curve */}
            <path
              d="M60 275 C140 252, 210 228, 285 218 C345 210, 390 112, 435 112 C462 112, 476 168, 510 156 C540 145, 560 116, 585 98"
              stroke={`url(#line-grad-${variant})`}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Dashed forecast horizon */}
            <line x1="435" y1="68" x2="435" y2="295" stroke="#A879D8" strokeOpacity="0.32" strokeDasharray="5 6" />
            {/* Highlighted anomaly spike */}
            <circle cx="435" cy="112" r="18" fill="#A879D8" fillOpacity="0.18" />
            <circle cx="435" cy="112" r="8" fill="#151515" stroke="#A879D8" strokeWidth="3" />
            <circle cx="285" cy="218" r="5" fill="#36B9E9" />
            <circle cx="585" cy="98" r="5" fill="#FFFFFF" />
          </g>
        )}

        {variant === 'ba-requirements' && (
          <g>
            {/* Layered isometric blueprint panes */}
            <polygon points="180,220 320,150 460,220 320,290" fill={`url(#glass-fill-${variant})`} stroke="#383838" strokeWidth="1.5" />
            <polygon points="180,180 320,110 460,180 320,250" fill={`url(#glass-fill-${variant})`} stroke="#36B9E9" strokeOpacity="0.48" strokeWidth="1.5" />
            <polygon points="180,140 320,70 460,140 320,210" fill={`url(#glass-fill-${variant})`} stroke="#A879D8" strokeOpacity="0.58" strokeWidth="1.6" />
            {/* Fine connector lines */}
            <line x1="320" y1="70" x2="320" y2="150" stroke="#36B9E9" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="320" cy="140" r="6" fill="#36B9E9" />
            <circle cx="265" cy="140" r="3.5" fill="#FFFFFF" fillOpacity="0.8" />
            <circle cx="375" cy="140" r="3.5" fill="#A879D8" />
            <line x1="265" y1="140" x2="375" y2="140" stroke={`url(#line-grad-${variant})`} strokeWidth="1.6" strokeOpacity="0.85" />
          </g>
        )}

        {variant === 'ba-ecommerce-process' && (
          <g>
            {/* Connected modular workflow nodes */}
            <path d="M120 180 L255 180 L255 130 L385 130 L385 215 L520 215" stroke={`url(#line-grad-${variant})`} strokeWidth="2.5" strokeOpacity="0.78" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="82" y="148" width="76" height="64" rx="14" fill="#202020" stroke="#36B9E9" strokeOpacity="0.6" strokeWidth="1.6" />
            <rect x="217" y="98" width="76" height="64" rx="14" fill="#202020" stroke="#383838" strokeWidth="1.6" />
            <rect x="347" y="183" width="76" height="64" rx="14" fill="#202020" stroke="#A879D8" strokeOpacity="0.65" strokeWidth="1.6" />
            <rect x="482" y="183" width="76" height="64" rx="14" fill="#202020" stroke="#36B9E9" strokeOpacity="0.6" strokeWidth="1.6" />
            <circle cx="120" cy="180" r="7" fill="#36B9E9" />
            <rect x="242" y="122" width="26" height="16" rx="4" fill="#36B9E9" fillOpacity="0.28" />
            <circle cx="385" cy="215" r="7" fill="#A879D8" />
            <path d="M510 215 L517 222 L530 208" stroke="#36B9E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {variant === 'ba-customer-journey' && (
          <g>
            {/* Winding journey arc */}
            <path
              d="M65 250 C145 250, 155 120, 245 120 C335 120, 325 235, 415 235 C500 235, 515 110, 580 110"
              stroke={`url(#line-grad-${variant})`}
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* 4 milestone rings */}
            <g>
              <circle cx="132" cy="222" r="24" fill="#181818" stroke="#36B9E9" strokeOpacity="0.35" strokeWidth="1.5" />
              <circle cx="132" cy="222" r="7" fill="#36B9E9" />
              <circle cx="245" cy="120" r="28" fill="#181818" stroke="#36B9E9" strokeOpacity="0.55" strokeWidth="1.5" />
              <circle cx="245" cy="120" r="8" fill="#FFFFFF" />
              <circle cx="415" cy="235" r="28" fill="#181818" stroke="#A879D8" strokeOpacity="0.55" strokeWidth="1.5" />
              <circle cx="415" cy="235" r="8" fill="#A879D8" />
              <circle cx="556" cy="116" r="22" fill="#181818" stroke="#36B9E9" strokeOpacity="0.45" strokeWidth="1.5" />
              <circle cx="556" cy="116" r="6" fill="#36B9E9" />
            </g>
          </g>
        )}

        {variant === 'ba-process-improvement' && (
          <g>
            {/* Complex muted left path transforming to sleek ascending line */}
            <path
              d="M70 220 C120 120, 160 280, 210 175 C245 105, 270 245, 315 190"
              stroke="#686868"
              strokeWidth="2"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <circle cx="320" cy="184" r="22" fill="#202020" stroke="#A879D8" strokeOpacity="0.65" strokeWidth="1.8" />
            <circle cx="320" cy="184" r="7" fill="#A879D8" />
            <path
              d="M342 180 L558 102"
              stroke={`url(#line-grad-${variant})`}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path d="M538 96 L562 100 L550 122" stroke="#36B9E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {/* Subtle base rings */}
            <circle cx="195" cy="184" r="54" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1.5" />
            <circle cx="475" cy="135" r="46" stroke="#36B9E9" strokeOpacity="0.14" strokeWidth="1.5" />
          </g>
        )}

        {variant === 'ba-user-stories' && (
          <g>
            {/* Fanned smoked-glass story cards */}
            <g transform="rotate(-9 275 190)">
              <rect x="175" y="96" width="190" height="148" rx="16" fill="#1C1C1C" stroke="#383838" strokeWidth="1.4" />
            </g>
            <g transform="rotate(6 345 190)">
              <rect x="265" y="98" width="190" height="148" rx="16" fill="#1D1D22" stroke="#A879D8" strokeOpacity="0.45" strokeWidth="1.4" />
            </g>
            <g>
              <rect x="218" y="88" width="204" height="162" rx="18" fill="#202020" stroke="#36B9E9" strokeOpacity="0.58" strokeWidth="1.6" />
              <rect x="242" y="116" width="56" height="8" rx="4" fill="#36B9E9" fillOpacity="0.85" />
              <rect x="242" y="140" width="152" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.22" />
              <rect x="242" y="158" width="128" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.16" />
              <rect x="242" y="176" width="140" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.16" />
              <rect x="242" y="206" width="76" height="18" rx="9" fill="#A879D8" fillOpacity="0.22" stroke="#A879D8" strokeOpacity="0.45" strokeWidth="1" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
