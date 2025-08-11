
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import StarfieldBackground from '@/components/game/StarfieldBackground';
import { Lock, Unlock, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const levelNames = ["C", "C#", "C++", "PHP", "Ruby", "Java", "Swift", "Python", "Golang", "JavaScript"];
const scorePerLevel = 500;

export default function LevelsPage() {
  const router = useRouter();
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const savedHighScore = parseInt(localStorage.getItem('highScore') || '0', 10);
    setHighScore(savedHighScore);
  }, []);

  const handlePlayLevel = (level: number) => {
    // This could be used to start the game at a specific level in the future.
    // For now, it just starts a new game.
    router.push('/game');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 relative overflow-hidden">
      <StarfieldBackground animate={true} />
      <div className="z-10 flex flex-col items-center w-full max-w-4xl">
        <Card className="w-full bg-card/70 backdrop-blur-sm">
          <CardHeader className="text-center relative">
            <Link href="/instructions" passHref className="absolute left-4 top-4">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft />
                </Button>
            </Link>
            <CardTitle className="text-4xl font-bold font-headline">Select Level</CardTitle>
            <CardDescription>Your Highest Score: {highScore}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-4">
              {levelNames.map((name, i) => {
                const level = i + 1;
                const scoreNeeded = (level - 1) * scorePerLevel;
                const isUnlocked = highScore >= scoreNeeded;

                return (
                  <div
                    key={level}
                    className={cn(
                      "border-2 rounded-lg p-4 flex flex-col items-center justify-between gap-4 transition-all duration-200",
                      isUnlocked ? "border-primary/50 bg-card/70" : "border-muted/30 bg-card/30 text-muted-foreground"
                    )}
                  >
                    <div className="flex flex-col items-center gap-2">
                        {isUnlocked ? <Unlock className="text-primary" /> : <Lock />}
                        <h3 className="font-bold font-headline text-xl">{name}</h3>
                        <p className="text-xs">
                        {isUnlocked ? "Unlocked" : `Needs ${scoreNeeded} score`}
                        </p>
                    </div>
                    <Button
                      onClick={() => handlePlayLevel(level)}
                      disabled={!isUnlocked}
                      className="w-full"
                    >
                      Play
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
