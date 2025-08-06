
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface StarProps {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
}

interface Planet {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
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

const PlanetComponent = React.memo(({ x, y, size, color }: { x: number; y: number; size: number; color: string; }) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: color,
    borderRadius: '50%',
    boxShadow: `inset -10px -10px 20px rgba(0,0,0,0.3)`,
    transition: 'top 4s linear'
  };
  return <div style={style}></div>;
});
PlanetComponent.displayName = 'Planet';


const UniverseBackground = ({ animate }: { animate: boolean }) => {
  const [stars, setStars] = useState<StarProps[]>([]);
  const [planets, setPlanets] = useState<Planet[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    let initialStars: StarProps[] = [];
    for (let i = 0; i < 150; i++) {
        initialStars.push({ 
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 0.5,
            opacity: Math.random() * 0.5 + 0.2
        });
    }
    setStars(initialStars);

    const planetColors = ['#F59E0B', '#E53E3E', '#4A5568', '#667EEA'];
    let initialPlanets: Planet[] = [];
    for (let i = 0; i < 5; i++) {
        initialPlanets.push({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 120 - 20, // Start some off-screen
            size: Math.random() * 40 + 20, // Smaller planets
            color: planetColors[Math.floor(Math.random() * planetColors.length)],
            speed: Math.random() * 0.02 + 0.01
        });
    }
    setPlanets(initialPlanets);
  }, []);

  const moveElements = useCallback(() => {
    setStars(prevStars => 
      prevStars.map(star => {
        let newY = star.y + star.size * 0.05;
        if (newY > 100) {
          newY = -1;
          star.x = Math.random() * 100;
        }
        return { ...star, y: newY };
      })
    );
     setPlanets(prevPlanets => 
      prevPlanets.map(planet => {
        let newY = planet.y + planet.speed;
        if (newY > 110) {
          newY = -10;
          planet.x = Math.random() * 100;
        }
        return { ...planet, y: newY };
      })
    );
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
      {planets.map(planet => (
        <PlanetComponent key={planet.id} x={planet.x} y={planet.y} size={planet.size} color={planet.color} />
      ))}
    </div>
  );
};

export default UniverseBackground;
