
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface CelestialObject {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
  hasRing?: boolean;
}

const Star = React.memo(({ x, y, size, opacity }: { x: number; y: number; size: number; opacity: number; }) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: 'white',
    borderRadius: '50%',
    opacity: opacity,
    transition: 'top 2s linear' 
  };
  return <div style={style}></div>;
});
Star.displayName = 'Star';


const PlanetaryBackground = ({ animate, planetColor, ringColor }: { animate: boolean, planetColor: string, ringColor?: string }) => {
  const [stars, setStars] = useState<any[]>([]);
  const [planet, setPlanet] = useState<CelestialObject | null>(null);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    let initialStars: any[] = [];
    for (let i = 0; i < 100; i++) {
        initialStars.push({ 
            id: `star-${i}`,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.4 + 0.1
        });
    }
    setStars(initialStars);

    setPlanet({ 
        id: 1, 
        x: 50, 
        y: -40, 
        size: 300, 
        color: planetColor, 
        speed: 0.02, 
        hasRing: !!ringColor 
    });

  }, [planetColor, ringColor]);

  const moveElements = useCallback(() => {
    setStars(prevStars => 
      prevStars.map(star => {
        let newY = star.y + star.size * 0.03;
        if (newY > 110) {
          newY = -10;
          star.x = Math.random() * 100;
        }
        return { ...star, y: newY };
      })
    );
    setPlanet(p => {
        if (!p) return null;
        let newY = p.y + p.speed;
        if (newY > 150) {
          newY = -80 - Math.random() * 30;
        }
        return { ...p, y: newY };
      });
    animationFrameRef.current = requestAnimationFrame(moveElements);
  }, []);

  useEffect(() => {
    if (animate) {
      animationFrameRef.current = requestAnimationFrame(moveElements);
    } else {
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
        }
    }
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [animate, moveElements]);

  return (
    <div className="absolute inset-0 w-full h-full bg-slate-900 overflow-hidden">
      {stars.map(star => (
        <Star key={star.id} x={star.x} y={star.y} size={star.size} opacity={star.opacity} />
      ))}
      {planet && (
        <div 
          key={planet.id} 
          className="absolute rounded-full"
          style={{
            top: `${planet.y}%`,
            left: '50%',
            transform: 'translateX(-50%)',
            width: `${planet.size}px`,
            height: `${planet.size}px`,
            backgroundColor: planet.color,
            boxShadow: `inset -20px -20px 40px rgba(0,0,0,0.4)`,
            transition: 'top 4s linear'
          }}
        >
          {planet.hasRing && ringColor && (
            <div 
              className="absolute border-4 rounded-full"
              style={{
                top: '50%',
                left: '-25%',
                width: '150%',
                height: '20%',
                borderColor: ringColor,
                transform: 'translateY(-50%) rotate(-30deg)'
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default PlanetaryBackground;

    