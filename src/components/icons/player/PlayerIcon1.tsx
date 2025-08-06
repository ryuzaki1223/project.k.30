
export function PlayerIcon1() {
  return (
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="player-body-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(var(--secondary) / 0.8)" />
          <stop offset="50%" stopColor="hsl(var(--secondary))" />
          <stop offset="100%" stopColor="hsl(var(--secondary) / 0.8)" />
        </linearGradient>
        <linearGradient id="player-wing-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(var(--accent) / 0.9)" />
          <stop offset="100%" stopColor="hsl(var(--accent))" />
        </linearGradient>
        <filter id="player-glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        </filter>
      </defs>
      
      <g style={{ filter: 'url(#player-glow)' }}>
        {/* Left Wing */}
        <polygon points="5,50 28,35 28,55" fill="url(#player-wing-grad)" />
        
        {/* Right Wing */}
        <polygon points="55,50 32,35 32,55" fill="url(#player-wing-grad)" />
        
        {/* Main Fuselage */}
        <polygon points="30,5 20,60 40,60" fill="url(#player-body-grad)" />
        
        {/* Cockpit */}
        <polygon points="30,15 25,35 35,35" fill="hsl(var(--primary))" />

        {/* Engine Glow */}
        <ellipse cx="30" cy="58" rx="8" ry="4" fill="hsl(var(--primary) / 0.8)" />
      </g>
    </svg>
  );
}
