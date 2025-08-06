
"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Mouse, Move, Zap, Shield, Heart } from 'lucide-react';


export default function WelcomePage() {

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-2xl mt-8">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline">Instructions</CardTitle>
          <CardDescription>Everything you need to know to become a Project K-30 ace!</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mt-4 p-4 border rounded-md">
                <h3 className="text-xl font-bold mb-4">Objective</h3>
                <p className="text-muted-foreground mb-6">Survive the asteroid field for as long as possible, destroy enemies, and defeat the powerful bosses that appear at every 200 points to achieve the highest score!</p>
                
                <h3 className="text-xl font-bold mb-4">Controls</h3>
                <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center gap-3"><Mouse className="text-primary"/> Move your <kbd>Mouse</kbd> to control the ship's position.</li>
                    <li className="flex items-center gap-3"><Mouse className="text-primary"/> <kbd>Left-click</kbd> your mouse to fire your ship's laser cannons.</li>
                </ul>

                <h3 className="text-xl font-bold mt-6 mb-4">Power-Ups</h3>
                 <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center gap-3"><Heart className="text-red-500"/> The Health pack restores one point of health.</li>
                    <li className="flex items-center gap-3"><Shield className="text-cyan-400"/> The Shield protects you from a single hit. Lasts for 10 seconds.</li>
                </ul>

                <h3 className="text-xl font-bold mt-6 mb-4">The Boss</h3>
                 <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center gap-3"><Zap className="text-yellow-400"/> A powerful boss will appear every 200 points.</li>
                     <li className="flex items-center gap-3"><Zap className="text-yellow-400"/> Each boss is stronger than the last. Defeat it to earn a massive score bonus!</li>
                </ul>
            </div>
        </CardContent>
      </Card>
      <Link href="/game" passHref className="mt-6">
        <Button size="lg" variant="default">Start Mission</Button>
      </Link>
    </div>
  );
}

    