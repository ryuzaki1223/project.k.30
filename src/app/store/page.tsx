
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { availableShips } from '@/lib/ships';
import { cn } from '@/lib/utils';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import StarfieldBackground from '@/components/game/StarfieldBackground';

export default function StorePage() {
  const router = useRouter();
  const [selectedShipId, setSelectedShipId] = useState<string>('stinger');

  useEffect(() => {
    const savedShip = localStorage.getItem('selectedShip');
    if (savedShip) {
      setSelectedShipId(savedShip);
    }
  }, []);

  const handleSelectShip = (shipId: string) => {
    setSelectedShipId(shipId);
    localStorage.setItem('selectedShip', shipId);
  };

  const handleStartGame = () => {
    router.push('/game');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 relative overflow-hidden">
        <StarfieldBackground animate={true} />
        <div className="z-10 flex flex-col items-center w-full">
            <Card className="w-full max-w-4xl bg-card/70 backdrop-blur-sm">
                <CardHeader className="text-center relative">
                  <Button variant="ghost" size="icon" onClick={() => router.back()} className="absolute left-4 top-4">
                      <ArrowLeft />
                  </Button>
                  <CardTitle className="text-4xl font-bold font-headline">Select Your Ship</CardTitle>
                </CardHeader>
                <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-4">
                    {availableShips.map((ship) => {
                    const isSelected = selectedShipId === ship.id;
                    return (
                        <div
                        key={ship.id}
                        onClick={() => handleSelectShip(ship.id)}
                        className={cn(
                            "relative border-2 rounded-lg p-4 flex flex-col items-center gap-4 cursor-pointer transition-all duration-200",
                            isSelected ? "border-primary shadow-lg shadow-primary/50" : "border-muted hover:border-primary/50"
                        )}
                        >
                        {isSelected && (
                            <div className="absolute top-2 right-2 text-primary">
                            <CheckCircle size={24} />
                            </div>
                        )}
                        <div className="w-24 h-24">
                           <ship.component />
                        </div>
                        <h3 className="font-bold font-headline text-lg text-foreground">{ship.name}</h3>
                        </div>
                    );
                    })}
                </div>
                </CardContent>
            </Card>
            <div className="flex gap-4 mt-6">
                <Button size="lg" onClick={handleStartGame}>
                    Start Game
                </Button>
                <Button size="lg" variant="secondary" onClick={() => router.push('/instructions')}>
                    How to Play
                </Button>
            </div>
        </div>
    </div>
  );
}

    