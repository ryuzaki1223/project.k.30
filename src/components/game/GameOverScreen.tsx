
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { HighScore } from '@/lib/firebase';
import { Loader2, Zap } from 'lucide-react';

interface GameOverScreenProps {
  score: number;
  isLoading: boolean;
  onRestart: () => void;
  aiExplanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  highScores: HighScore[];
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, isLoading, onRestart, aiExplanation, difficulty, highScores }) => {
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
          {isLoading ? (
            <div className="flex justify-center items-center h-24">
              <Loader2 className="animate-spin" />
            </div>
          ) : (
            aiExplanation && (
               <div className="mt-6 text-left p-3 bg-secondary rounded-lg border border-border">
                  <h4 className="font-semibold flex items-center gap-2"><Zap size={16} className="text-primary"/> AI Difficulty Tuning:</h4>
                  <p className="text-sm text-muted-foreground mt-1">{aiExplanation}</p>
               </div>
            )
          )}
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

    