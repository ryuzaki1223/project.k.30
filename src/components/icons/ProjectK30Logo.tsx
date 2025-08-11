
export function ProjectK30Logo() {
    return (
        <svg viewBox="0 0 450 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="project-k30-blue-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#00AEEF" />
                </linearGradient>
                <linearGradient id="project-k30-subtitle-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFD700" />
                    <stop offset="100%" stopColor="#FF8C00" />
                </linearGradient>
                <filter id="project-k30-glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                 <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap');
                    `}
                </style>
            </defs>

            <g transform="translate(0, 20)">
                {/* Main Title */}
                <g style={{ filter: 'url(#project-k30-glow)' }}>
                     <text
                        x="50%"
                        y="80"
                        fontFamily="'Orbitron', sans-serif"
                        fontSize="80"
                        fontWeight="900"
                        fill="white"
                        stroke="url(#project-k30-blue-grad)"
                        strokeWidth="5"
                        strokeLinejoin="round"
                        textAnchor="middle"
                        paintOrder="stroke"
                    >
                        PROJECT
                    </text>
                </g>
                 <text
                    x="50%"
                    y="80"
                    fontFamily="'Orbitron', sans-serif"
                    fontSize="80"
                    fontWeight="900"
                    fill="white"
                    textAnchor="middle"
                >
                    PROJECT
                </text>

                {/* Subtitle Container */}
                <g transform="translate(100, 115)">
                    <path 
                        d="M 0 12.5 L 12.5 0 H 237.5 L 250 12.5 L 250 37.5 L 237.5 50 H 12.5 L 0 37.5 Z" 
                        fill="url(#project-k30-subtitle-grad)" 
                        stroke="black"
                        strokeWidth="2"
                    />
                     <text
                        x="125"
                        y="35"
                        fontFamily="'Orbitron', sans-serif"
                        fontSize="35"
                        fontWeight="900"
                        fill="black"
                        textAnchor="middle"
                    >
                        K-30
                    </text>
                </g>
            </g>
        </svg>
    );
}
