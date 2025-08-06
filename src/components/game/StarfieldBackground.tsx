
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface StarProps {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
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

const StarfieldBackground = ({ animate }: { animate: boolean }) => {
  const [stars, setStars] = useState<StarProps[]>([]);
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
    </div>
  );
};

export default StarfieldBackground;
