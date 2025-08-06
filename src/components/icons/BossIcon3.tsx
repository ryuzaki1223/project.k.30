
export function BossIcon3() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <radialGradient id="boss3-body-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#BF360C" />
                    <stop offset="100%" stopColor="#FF7043" />
                </radialGradient>
                 <filter id="boss3-glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#boss3-glow)' }}>
                {/* Heavy plating */}
                <rect x="15" y="15" width="70" height="70" rx="10" fill="url(#boss3-body-grad)" stroke="#FFCCBC" strokeWidth="2"/>
                {/* Wings */}
                <path d="M15 25 L -5 40 L 15 55 Z" fill="#D84315" stroke="#FFAB91" strokeWidth="1.5"/>
                <path d="M85 25 L 105 40 L 85 55 Z" fill="#D84315" stroke="#FFAB91" strokeWidth="1.5"/>
                 {/* Central cannon */}
                <rect x="40" y="5" width="20" height="30" fill="#BF360C" />
                <circle cx="50" cy="45" r="12" fill="hsl(var(--accent))" stroke="#FFE0B2" strokeWidth="2" />
                
            </g>
        </svg>
    );
}

    