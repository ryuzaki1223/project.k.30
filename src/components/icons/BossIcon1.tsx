
export function BossIcon1() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="boss1-body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#4A148C" />
                    <stop offset="100%" stopColor="#9C27B0" />
                </linearGradient>
                <linearGradient id="boss1-wing-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#7B1FA2" />
                    <stop offset="100%" stopColor="#BA68C8" />
                </linearGradient>
                <filter id="boss1-glow">
                    <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#boss1-glow)' }}>
                {/* Main Hull */}
                <path d="M50 10 C 40 30, 60 30, 50 10 L 80 40 L 75 80 L 25 80 L 20 40 Z" fill="url(#boss1-body-grad)" stroke="#E1BEE7" strokeWidth="2" />
                {/* Wings */}
                <path d="M20 40 L 5 60 L 25 80" fill="url(#boss1-wing-grad)" stroke="#CE93D8" strokeWidth="1.5"/>
                <path d="M80 40 L 95 60 L 75 80" fill="url(#boss1-wing-grad)" stroke="#CE93D8" strokeWidth="1.5"/>
                {/* Cockpit */}
                <path d="M50 20 L 60 45 L 40 45 Z" fill="hsl(var(--destructive))" stroke="#F3E5F5" strokeWidth="1.5" />
                 {/* Cannons */}
                <rect x="15" y="80" width="10" height="15" fill="#4A148C" stroke="#E1BEE7" strokeWidth="1"/>
                <rect x="75" y="80" width="10" height="15" fill="#4A148C" stroke="#E1BEE7" strokeWidth="1"/>
            </g>
        </svg>
    );
}

    