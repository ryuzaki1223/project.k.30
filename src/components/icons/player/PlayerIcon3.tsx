
export function PlayerIcon3() {
    return (
        <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="pi3-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2E7D32" />
                    <stop offset="100%" stopColor="#1B5E20" />
                </linearGradient>
                <filter id="pi3-glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#pi3-glow)' }}>
                {/* Main Body */}
                <path d="M30,5 L55,50 L40,55 L20,55 L5,50 Z" fill="url(#pi3-body-grad)" stroke="#A5D6A7" strokeWidth="1.5" />
                {/* Nose */}
                <path d="M30,5 L35,20 L25,20 Z" fill="#4CAF50"/>
                {/* Cockpit */}
                <rect x="26" y="20" width="8" height="15" fill="hsl(var(--primary))" rx="2"/>
                 {/* Engines */}
                <path d="M10,50 L5,58 L20,58 L20,55" fill="#1B5E20" />
                <path d="M50,50 L55,58 L40,58 L40,55" fill="#1B5E20" />
            </g>
        </svg>
    );
}
