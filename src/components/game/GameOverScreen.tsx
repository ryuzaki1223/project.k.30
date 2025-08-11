
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {

  const getTitle = () => {
    if (score >= 1000) {
      return "You're a Savior";
    }
    if (score >= 500) {
      return "You're a Genius";
    }
    if (score >= 200) {
      return "You're a Destroyer";
    }
    return 'Game Over';
  }


  return (
    <motion.div
      initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
      exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/50"
    >
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-4xl font-bold font-headline">{getTitle()}</CardTitle>
          <CardDescription>Your final score is:</CardDescription>
          <p className="text-5xl font-bold text-primary">{score}</p>
        </CardHeader>
        <CardContent>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" onClick={onRestart}>
            Restart Mission
          </Button>
          <Link href="/levels" passHref>
             <Button size="lg" variant="secondary">
                View Levels
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default GameOverScreen;

    