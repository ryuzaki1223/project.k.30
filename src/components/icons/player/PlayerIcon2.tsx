
export function PlayerIcon2() {
    return (
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
            <linearGradient id="pi2-body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c0c0c0" />
            <stop offset="100%" stopColor="#808080" />
            </linearGradient>
            <linearGradient id="pi2-wing-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a0a0a0" />
            <stop offset="100%" stopColor="#606060" />
            </linearGradient>
            <filter id="pi2-glow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>
        <g style={{ filter: 'url(#pi2-glow)' }}>
            {/* Main Hull */}
            <path d="M 30 5 L 45 40 L 30 60 L 15 40 Z" fill="url(#pi2-body-grad)" stroke="#f0f0f0" strokeWidth="1.5" />
            {/* Wings */}
            <path d="M 15 40 L 5 30 L 15 50 Z" fill="url(#pi2-wing-grad)" />
            <path d="M 45 40 L 55 30 L 45 50 Z" fill="url(#pi2-wing-grad)" />
            {/* Cockpit */}
            <circle cx="30" cy="30" r="6" fill="hsl(var(--primary))" stroke="white" strokeWidth="1" />
            {/* Engine */}
            <rect x="25" y="55" width="10" height="5" fill="#f0f0f0" />
        </g>
      </svg>
    );
  }
