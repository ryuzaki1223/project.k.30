
"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectK30Logo } from '@/components/icons/ProjectK30Logo';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import UniverseBackground from '@/components/game/UniverseBackground';

export default function SplashPage() {
    const router = useRouter();

    const handleGo = () => {
        router.push('/instructions');
    }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background select-none overflow-hidden">
      <UniverseBackground animate={true} />
      <AnimatePresence>
        <motion.div
          key="splash"
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8, transition: { duration: 0.5 } }}
          className="flex flex-col items-center justify-center z-10"
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <div className="w-[300px] md:w-[450px]">
            <ProjectK30Logo />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 1, duration: 0.8 } }}
          >
              <Button onClick={handleGo} size="lg" variant="default" className="mt-8 text-xl font-bold px-12 py-8 rounded-full shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-shadow">
                GO!
              </Button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
