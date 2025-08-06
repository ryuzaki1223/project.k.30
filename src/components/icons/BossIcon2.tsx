
export function BossIcon2() {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="boss2-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#004D40" />
                    <stop offset="100%" stopColor="#26A69A" />
                </linearGradient>
                 <filter id="boss2-glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g style={{ filter: 'url(#boss2-glow)' }}>
                {/* Main Body */}
                <path d="M50 5 L 90 60 L 50 95 L 10 60 Z" fill="url(#boss2-body-grad)" stroke="#B2DFDB" strokeWidth="2"/>
                {/* Side Pods */}
                <path d="M10 60 L 25 50 L 30 70 L 10 60" fill="#00695C"/>
                <path d="M90 60 L 75 50 L 70 70 L 90 60" fill="#00695C"/>
                {/* Central Eye/Core */}
                <circle cx="50" cy="55" r="10" fill="hsl(var(--primary))" stroke="white" strokeWidth="1.5" />
                <path d="M50 50 L 50 60" stroke="white" strokeWidth="2"/>

            </g>
        </svg>
    );
}

    