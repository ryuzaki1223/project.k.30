
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  return (
    <motion.div
      initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
      exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/50"
    >
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-4xl font-bold font-headline">Game Over</CardTitle>
          <CardDescription>Your final score is:</CardDescription>
          <p className="text-5xl font-bold text-primary">{score}</p>
        </CardHeader>
        <CardContent>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button size="lg" onClick={onRestart}>
            Restart Mission
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default GameOverScreen;

    