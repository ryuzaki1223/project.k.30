
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import StarfieldBackground from '@/components/game/StarfieldBackground';
import PlanetaryBackground from '@/components/game/PlanetaryBackground';
import GameUI from '@/components/game/GameUI';
import GameOverScreen from '@/components/game/GameOverScreen';
import { PlayerIcon } from '@/components/icons/PlayerIcon';
import { EnemyIcon } from '@/components/icons/EnemyIcon';
import { MonsterBossIcon } from '@/components/icons/MonsterBossIcon';
import { SaviorBossIcon } from '@/components/icons/SaviorBossIcon';
import { HealthIcon } from '@/components/icons/HealthIcon';
import { ShieldIcon } from '@/components/icons/ShieldIcon';
import type { GameObject, PowerUp, Enemy } from '@/types';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { textToSpeechMulti, TextToSpeechMultiInput, TextToSpeechMultiOutput } from '@/ai/flows/tts-multi-sound-flow';


const GAME_WIDTH = 480;
const GAME_HEIGHT = 640;
const PLAYER_WIDTH = 50;
const PLAYER_HEIGHT = 50;
const ENEMY_WIDTH = 50;
const ENEMY_HEIGHT = 50;
const BOSS_WIDTH = 80;
const BOSS_HEIGHT = 80;
const POWERUP_WIDTH = 30;
const POWERUP_HEIGHT = 30;
const BULLET_SPEED = 10;
const ENEMY_BULLET_SPEED = 5;
const POWERUP_SPEED = 3;
const PLAYER_SHOOT_DELAY = 300; 
const ENEMY_SHOOT_DELAY = 1500;
const BOSS_SHOOT_DELAY = 800;
const POWERUP_SPAWN_DELAY = 10000;
const MAX_PLAYER_HEALTH = 3;
const BOSS_SPAWN_INTERVAL = 200;
const SHIELD_DURATION = 10000;

type GameState = 'menu' | 'playing' | 'gameOver';
type Difficulty = 'easy' | 'medium' | 'hard';

const difficultySettings = {
  easy: { initialSpawnDelay: 120, minSpawnDelay: 70, maxSpawnDelay: 150, enemySpeed: 3 },
  medium: { initialSpawnDelay: 100, minSpawnDelay: 50, maxSpawnDelay: 120, enemySpeed: 4 },
  hard: { initialSpawnDelay: 80, minSpawnDelay: 30, maxSpawnDelay: 100, enemySpeed: 5 },
};

const bossIcons = [MonsterBossIcon, SaviorBossIcon];
const planetLevels = [
    { planetColor: '#A0AEC0' }, // Moon-like
    { planetColor: '#F59E0B' }, // Jupiter-like
    { planetColor: '#E53E3E', ringColor: '#FBBF24' }, // Mars-like with rings
    { planetColor: '#4A5568' }, // Dark rocky planet
    { planetColor: '#667EEA', ringColor: '#A3BFFA' }, // Neptune-like
];



export default function AstroDefenderPage() {
  const [gameState, setGameState] = useState<GameState>('menu');

  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  
  const [score, setScore] = useState(0);
  const [playerHealth, setPlayerHealth] = useState(MAX_PLAYER_HEALTH);
  const [playerHasShield, setPlayerHasShield] = useState(false);
  const [shieldTimeLeft, setShieldTimeLeft] = useState(0);
  const [playerPos, setPlayerPos] = useState({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: GAME_HEIGHT - 70 });
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [bullets, setBullets] = useState<GameObject[]>([]);
  const [enemyBullets, setEnemyBullets] = useState<GameObject[]>([]);
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [boss, setBoss] = useState<Enemy | null>(null);
  const [showBossWarning, setShowBossWarning] = useState(false);
  
  const [sounds, setSounds] = useState<TextToSpeechMultiOutput["sounds"]>({});

  const bossLevel = useRef(1);
  const [enemySpawnDelay, setEnemySpawnDelay] = useState(difficultySettings.medium.initialSpawnDelay);

  const keysPressed = useRef<Record<string, boolean>>({});
  const playerTouchRef = useRef<{x: number, y: number} | null>(null);
  const lastPlayerShotTime = useRef(0);
  const lastEnemySpawnTime = useRef(0);
  const lastEnemyShotTime = useRef(0);
  const lastBossShotTime = useRef(0);
  const lastPowerUpSpawnTime = useRef(0);
  const shieldTimeoutRef = useRef<NodeJS.Timeout>();
  const shieldIntervalRef = useRef<NodeJS.Timer>();
  const gameLoopRef = useRef<number>();

  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({
    bossWarning: null,
    shoot: null,
    explosion: null,
    powerup: null,
  });

  const playSound = useCallback((sound: keyof typeof audioRefs.current) => {
    const audio = audioRefs.current[sound];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.error("Audio play failed:", e));
    }
  }, []);

  const generateSounds = useCallback(async () => {
    const soundRequests: TextToSpeechMultiInput = {
      sounds: [
        { key: "bossWarning", text: "Warning, a powerful enemy is approaching" },
        { key: "shoot", text: "pew" },
        { key: "explosion", text: "boom" },
        { key: "powerup", text: "ding" },
      ]
    };
    try {
      const response = await textToSpeechMulti(soundRequests);
      setSounds(response.sounds);
    } catch (error) {
      console.error(`Failed to generate sounds, gameplay will continue without them. Error:`, error);
    }
  }, []);

  useEffect(() => {
    generateSounds();
  }, [generateSounds]);


  useEffect(() => {
    if (showBossWarning && sounds.bossWarning) {
      playSound('bossWarning');
    }
  }, [showBossWarning, sounds.bossWarning, playSound]);

  const triggerBossWarning = useCallback(() => {
    setShowBossWarning(true);
  }, []);

  const resetGame = useCallback(() => {
    setScore(0);
    setPlayerHealth(MAX_PLAYER_HEALTH);
    setPlayerHasShield(false);
    setShieldTimeLeft(0);
    if (shieldTimeoutRef.current) clearTimeout(shieldTimeoutRef.current);
    if (shieldIntervalRef.current) clearInterval(shieldIntervalRef.current);
    setPlayerPos({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: GAME_HEIGHT - 70 });
    setEnemies([]);
    setBullets([]);
    setEnemyBullets([]);
    setPowerUps([]);
    setBoss(null);
    setShowBossWarning(false);
    bossLevel.current = 1;
    setEnemySpawnDelay(difficultySettings[difficulty].initialSpawnDelay);
    lastPlayerShotTime.current = 0;
    lastEnemySpawnTime.current = 0;
    lastEnemyShotTime.current = 0;
    lastPowerUpSpawnTime.current = 0;
    setGameState('playing');
  }, [difficulty]);
  
  const handleGameOver = useCallback(() => {
    setGameState('gameOver');
    if (shieldTimeoutRef.current) clearTimeout(shieldTimeoutRef.current);
    if (shieldIntervalRef.current) clearInterval(shieldIntervalRef.current);
  }, []);

  const gameLoop = useCallback(() => {
    if (gameState !== 'playing') return;

    // Player Movement
    setPlayerPos(prev => {
        let newX = prev.x;
        const playerSpeed = 7;

        if (playerTouchRef.current) {
            newX = playerTouchRef.current.x - PLAYER_WIDTH / 2;
        } else {
            if (keysPressed.current['ArrowLeft']) newX -= playerSpeed;
            if (keysPressed.current['ArrowRight']) newX += playerSpeed;
        }

        return {
            x: Math.max(0, Math.min(GAME_WIDTH - PLAYER_WIDTH, newX)),
            y: prev.y // Y position is fixed
        };
    });

    // Player Shooting
    if ((keysPressed.current[' '] || playerTouchRef.current) && Date.now() - lastPlayerShotTime.current > PLAYER_SHOOT_DELAY) {
      lastPlayerShotTime.current = Date.now();
      setBullets(b => [...b, { id: Date.now(), x: playerPos.x + PLAYER_WIDTH / 2 - 2.5, y: playerPos.y, width: 5, height: 20 }]);
      playSound('shoot');
    }
    
    // Enemy Spawning
    if (!boss && Date.now() - lastEnemySpawnTime.current > enemySpawnDelay * 10) {
        lastEnemySpawnTime.current = Date.now();
        const yPos = -ENEMY_HEIGHT - Math.random() * 200; // spawn further up
        setEnemies(e => [...e, { id: Date.now(), x: Math.random() * (GAME_WIDTH - ENEMY_WIDTH), y: yPos, width: ENEMY_WIDTH, height: ENEMY_HEIGHT, type: 'asteroid' }]);
    }

    const nextBossScore = bossLevel.current * BOSS_SPAWN_INTERVAL;
    if (!boss && !showBossWarning && score >= nextBossScore - 10 && score < nextBossScore) {
        triggerBossWarning();
    }

     // Boss Spawning
    if (!boss && score > 0 && score >= nextBossScore) {
        setShowBossWarning(false);
        setEnemies([]);
        const bossHealth = (3 * MAX_PLAYER_HEALTH) * bossLevel.current;
        setBoss({
            id: Date.now(),
            x: GAME_WIDTH / 2 - BOSS_WIDTH / 2,
            y: -BOSS_HEIGHT,
            width: BOSS_WIDTH,
            height: BOSS_HEIGHT,
            health: bossHealth,
            maxHealth: bossHealth,
            type: 'boss',
        });
    }
    
    // PowerUp Spawning
    if (Date.now() - lastPowerUpSpawnTime.current > POWERUP_SPAWN_DELAY) {
      lastPowerUpSpawnTime.current = Date.now();
      const type = Math.random() > 0.5 ? 'health' : 'shield';
      setPowerUps(p => [...p, { id: Date.now(), type, x: Math.random() * (GAME_WIDTH - POWERUP_WIDTH), y: -POWERUP_HEIGHT, width: POWERUP_WIDTH, height: POWERUP_HEIGHT }]);
    }

    // Enemy Movement & Shooting
    if (Date.now() - lastEnemyShotTime.current > ENEMY_SHOOT_DELAY && enemies.length > 0) {
      lastEnemyShotTime.current = Date.now();
      const randomEnemy = enemies[Math.floor(Math.random() * enemies.length)];
      if(randomEnemy.y > 0) {
         setEnemyBullets(eb => [...eb, { id: Date.now(), x: randomEnemy.x + ENEMY_WIDTH / 2 - 2.5, y: randomEnemy.y + ENEMY_HEIGHT, width: 5, height: 25 }]);
      }
    }

    setBoss(b => {
        if (!b) return null;
        let newX = b.x;
        if (!b.vx) b.vx = 2;
        newX += b.vx;
        if (newX <= 0 || newX >= GAME_WIDTH - b.width) {
            b.vx *= -1;
        }
        let newY = b.y < 50 ? b.y + 1 : 50;
        
        if (Date.now() - lastBossShotTime.current > BOSS_SHOOT_DELAY) {
            lastBossShotTime.current = Date.now();
            setEnemyBullets(eb => [...eb, { id: Date.now(), x: b.x + b.width / 2 - 2.5, y: b.y + b.height, width: 5, height: 25 }]);
        }

        return { ...b, x: newX, y: newY };
    });
    
    setEnemies(e => e.map(en => ({ ...en, y: en.y + difficultySettings[difficulty].enemySpeed })).filter(en => en.y < GAME_HEIGHT));
    setBullets(b => b.map(bu => ({ ...bu, y: bu.y - BULLET_SPEED })).filter(bu => bu.y > -bu.height));
    setEnemyBullets(eb => eb.map(bu => ({ ...bu, y: bu.y + ENEMY_BULLET_SPEED })).filter(bu => bu.y < GAME_HEIGHT));
    setPowerUps(p => p.map(pu => ({ ...pu, y: pu.y + POWERUP_SPEED })).filter(pu => pu.y < GAME_HEIGHT));
    
    // Collision Detection
    const newBullets: GameObject[] = [];

    setEnemies(prevEnemies => {
      return prevEnemies.filter(enemy => {
        const hit = bullets.some(bullet => {
          const collision = bullet.x < enemy.x + enemy.width &&
            bullet.x + bullet.width > enemy.x &&
            bullet.y < enemy.y + enemy.height &&
            bullet.y + bullet.height > enemy.y;
          if (collision) newBullets.push(bullet);
          return collision;
        });
        if (hit) {
          setScore(s => s + 2);
          playSound('explosion');
        }
        return !hit;
      });
    });

    if (boss) {
        bullets.forEach(bullet => {
            const collision = bullet.x < boss.x + boss.width &&
                bullet.x + bullet.width > boss.x &&
                bullet.y < boss.y + boss.height &&
                bullet.y + bullet.height > boss.y;
            
            if (collision) {
                newBullets.push(bullet);
                setBoss(b => {
                    if (!b) return null;
                    const newHealth = (b.health || 0) - 1;
                    if (newHealth <= 0) {
                        setScore(s => s + 10);
                        bossLevel.current += 1;
                        playSound('explosion');
                        return null;
                    }
                    return { ...b, health: newHealth };
                });
            }
        });
    }


    setBullets(b => b.filter(bu => !newBullets.find(nb => nb.id === bu.id)));

    const playerRect = { ...playerPos, width: PLAYER_WIDTH, height: PLAYER_HEIGHT };

    const handlePlayerHit = () => {
      if (playerHasShield) {
        setPlayerHasShield(false);
        setShieldTimeLeft(0);
        if(shieldTimeoutRef.current) clearTimeout(shieldTimeoutRef.current);
        if(shieldIntervalRef.current) clearInterval(shieldIntervalRef.current);
        return;
      }
      const newHealth = playerHealth - 1;
      setPlayerHealth(newHealth);
      if (newHealth <= 0) {
        playSound('explosion');
        handleGameOver();
      }
    };
    
    enemies.forEach(enemy => {
      if (playerRect.x < enemy.x + enemy.width && playerRect.x + playerRect.width > enemy.x &&
          playerRect.y < enemy.y + enemy.height && playerRect.y + playerRect.height > enemy.y) {
        handlePlayerHit();
        setEnemies(e => e.filter(en => en.id !== enemy.id));
      }
    });

    if (boss && playerRect.x < boss.x + boss.width && playerRect.x + playerRect.width > boss.x &&
        playerRect.y < boss.y + boss.height && playerRect.y + playerRect.height > boss.y) {
        // No health lost on boss collision, it's just a pusher
    }


    enemyBullets.forEach(bullet => {
      if (playerRect.x < bullet.x + bullet.width && playerRect.x + playerRect.width > bullet.x &&
          playerRect.y < bullet.y + bullet.height && playerRect.y + bullet.height > bullet.y) {
        handlePlayerHit();
        setEnemyBullets(eb => eb.filter(b => b.id !== bullet.id));
      }
    });

    powerUps.forEach(powerUp => {
       if (playerRect.x < powerUp.x + powerUp.width && playerRect.x + playerRect.width > powerUp.x &&
          playerRect.y < powerUp.y + powerUp.height && playerRect.y + playerRect.height > powerUp.y) {
        if(powerUp.type === 'health') {
            setPlayerHealth(h => Math.min(MAX_PLAYER_HEALTH, h + 1));
        } else if (powerUp.type === 'shield') {
            setPlayerHasShield(true);
            setShieldTimeLeft(SHIELD_DURATION / 1000);
            if(shieldTimeoutRef.current) clearTimeout(shieldTimeoutRef.current);
            if(shieldIntervalRef.current) clearInterval(shieldIntervalRef.current);

            shieldIntervalRef.current = setInterval(() => {
                setShieldTimeLeft(prevTime => prevTime - 1);
            }, 1000);

            shieldTimeoutRef.current = setTimeout(() => {
                setPlayerHasShield(false);
                setShieldTimeLeft(0);
                if(shieldIntervalRef.current) clearInterval(shieldIntervalRef.current);
            }, SHIELD_DURATION);
        }
        playSound('powerup');
        setPowerUps(p => p.filter(pu => pu.id !== powerUp.id));
      }
    });

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, playerPos, bullets, enemies, enemyBullets, enemySpawnDelay, handleGameOver, playerHealth, playerHasShield, powerUps, difficulty, boss, score, showBossWarning, triggerBossWarning, playSound]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keysPressed.current[e.key] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keysPressed.current[e.key] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    const gameContainer = document.getElementById('game-container');

    const handleTouchStart = (e: TouchEvent) => {
        if (e.touches[0] && gameContainer) {
            const rect = gameContainer.getBoundingClientRect();
            playerTouchRef.current = {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top,
            };
        }
    };
    const handleTouchMove = (e: TouchEvent) => {
        if (e.touches[0] && gameContainer) {
            e.preventDefault();
            const rect = gameContainer.getBoundingClientRect();
             playerTouchRef.current = {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top,
            };
        }
    };
    const handleTouchEnd = () => {
        playerTouchRef.current = null;
    };


    if (gameContainer) {
      gameContainer.addEventListener('touchstart', handleTouchStart, { passive: false });
      gameContainer.addEventListener('touchmove', handleTouchMove, { passive: false });
      gameContainer.addEventListener('touchend', handleTouchEnd);
      gameContainer.addEventListener('touchcancel', handleTouchEnd);
    }

    if (gameState === 'playing') {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (gameContainer) {
        gameContainer.removeEventListener('touchstart', handleTouchStart);
        gameContainer.removeEventListener('touchmove', handleTouchMove);
        gameContainer.removeEventListener('touchend', handleTouchEnd);
        gameContainer.removeEventListener('touchcancel', handleTouchEnd);
      }
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
      if(shieldTimeoutRef.current) clearTimeout(shieldTimeoutRef.current);
      if(shieldIntervalRef.current) clearInterval(shieldIntervalRef.current);
    };
  }, [gameState, gameLoop]);
  
  const BossComponent = bossIcons[(bossLevel.current - 1) % bossIcons.length];
  const backgroundLevel = Math.floor(score / 100);

  const renderBackground = () => {
    const animate = gameState !== 'menu';
    if (backgroundLevel === 0) {
        return <StarfieldBackground animate={animate} />
    }
    const planet = planetLevels[(backgroundLevel -1) % planetLevels.length];
    return <PlanetaryBackground animate={animate} planetColor={planet.planetColor} ringColor={planet.ringColor} />
  }


  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background select-none overflow-hidden">
      <AnimatePresence>
        {gameState === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 0.5 } }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center text-center z-10 p-8 bg-card/50 backdrop-blur-sm rounded-xl shadow-2xl"
          >
             <h1 className="text-6xl font-bold font-headline text-primary-foreground mb-2">Project K-30</h1>
            <p className="text-muted-foreground mb-4 max-w-sm">
              Use <kbd>Arrow Keys</kbd> to move and <kbd>Spacebar</kbd> to shoot.
              <br />
              On mobile, drag to move and shoot.
              <br />
              Survive the asteroid field and defeat the boss that appears every 200 points!
            </p>
            
            <div className="flex flex-col gap-4 mb-6">
                <div>
                    <Label className="mb-2 block">Difficulty</Label>
                    <Tabs defaultValue={difficulty} onValueChange={(v) => setDifficulty(v as Difficulty)} className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="easy">Easy</TabsTrigger>
                            <TabsTrigger value="medium">Medium</TabsTrigger>
                            <TabsTrigger value="hard">Hard</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>
            </div>
            <div className="flex gap-4">
              <Button size="lg" onClick={resetGame}>Start Mission</Button>
              <Link href="/instructions" passHref>
                <Button size="lg" variant="secondary">Instructions</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {Object.entries(sounds).map(([key, sound]) => (
        <audio key={key} ref={el => audioRefs.current[key as keyof typeof audioRefs.current] = el} src={sound?.media} />
      ))}


      <div
        id="game-container"
        className="relative overflow-hidden rounded-lg shadow-2xl shadow-primary/20 border-2 border-primary/50"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT, touchAction: 'none' }}
      >
        {renderBackground()}
        
        <AnimatePresence>
        {gameState === 'playing' && (
          <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
            <GameUI score={score} health={playerHealth} hasShield={playerHasShield} shieldTimeLeft={shieldTimeLeft} maxHealth={MAX_PLAYER_HEALTH} />
            <div style={{ position: 'absolute', left: playerPos.x, top: playerPos.y, width: PLAYER_WIDTH, height: PLAYER_HEIGHT }}>
              <PlayerIcon />
              {playerHasShield && <div className="absolute inset-[-8px] border-2 border-cyan-400 rounded-full animate-pulse" style={{boxShadow: '0 0 15px cyan'}} />}
            </div>
            {boss && (
                <div key={boss.id} style={{ position: 'absolute', left: boss.x, top: boss.y, width: boss.width, height: boss.height }}>
                    <BossComponent />
                    {boss.health !== undefined && boss.maxHealth !== undefined && (
                        <div className="absolute -top-6 w-full">
                           <Progress value={(boss.health / boss.maxHealth) * 100} className="h-2" />
                        </div>
                    )}
                </div>
            )}
            {enemies.map(enemy => (
              <div key={enemy.id} style={{ position: 'absolute', left: enemy.x, top: enemy.y, width: enemy.width, height: enemy.height }}>
                <EnemyIcon />
              </div>
            ))}
            {bullets.map(bullet => (
              <div key={bullet.id} className="bg-primary-foreground rounded-full" style={{ position: 'absolute', left: bullet.x, top: bullet.y, width: bullet.width, height: bullet.height, boxShadow: '0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary))' }} />
            ))}
            {enemyBullets.map(bullet => (
              <div key={bullet.id} className="bg-destructive rounded-sm" style={{ position: 'absolute', left: bullet.x, top: bullet.y, width: bullet.width, height: bullet.height, boxShadow: '0 0 8px hsl(var(--destructive))' }} />
            ))}
            {powerUps.map(p => (
              <div key={p.id} style={{ position: 'absolute', left: p.x, top: p.y, width: p.width, height: p.height }}>
                {p.type === 'health' ? <HealthIcon /> : <ShieldIcon />}
              </div>
            ))}
          </motion.div>
        )}
        </AnimatePresence>
         <AnimatePresence>
          {showBossWarning && (
            <motion.div
              key="boss-warning"
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
            >
              <h2 className="text-4xl font-extrabold font-headline text-destructive-foreground animate-pulse" style={{ textShadow: '0 0 15px hsl(var(--destructive))' }}>
                BOSS IS ARRIVING
              </h2>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {gameState === 'gameOver' && (
             <GameOverScreen
              score={score}
              onRestart={resetGame}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
