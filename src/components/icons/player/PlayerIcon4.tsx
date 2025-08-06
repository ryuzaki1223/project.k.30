
export function PlayerIcon4() {
    return (
        <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="pi4-body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F57C00" />
                    <stop offset="100%" stopColor="#E65100" />
                </linearGradient>
                <filter id="pi4-glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#pi4-glow)' }}>
                {/* Fuselage */}
                <path d="M30,10 C 40,10 40,50 30,55 C 20,50 20,10 30,10 Z" fill="url(#pi4-body-grad)" stroke="#FFE0B2" strokeWidth="1.5" />
                {/* Wings */}
                <path d="M40,25 C 55,20 55,40 40,35" fill="#FB8C00" />
                <path d="M20,25 C 5,20 5,40 20,35" fill="#FB8C00" />
                {/* Cockpit */}
                <circle cx="30" cy="22" r="5" fill="#FFF" />
                <circle cx="30" cy="22" r="3" fill="hsl(var(--primary))" />
                 {/* Cannons */}
                <rect x="5" y="28" width="5" height="4" fill="#E65100" />
                <rect x="50" y="28" width="5" height="4" fill="#E65100" />
            </g>
        </svg>
    );
}
