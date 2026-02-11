
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DartsGame: React.FC = () => {
  const [darts, setDarts] = useState<{ x: number; y: number; id: number; score: number }[]>([]);
  const [currentScore, setCurrentScore] = useState(0);
  const [isBotThinking, setIsBotThinking] = useState(false);
  const [turn, setTurn] = useState<'user' | 'bot'>('user');

  const handleThrow = (e: React.MouseEvent<HTMLDivElement>) => {
    if (turn !== 'user' || isBotThinking) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Simple distance-based score
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const dist = Math.sqrt((x - centerX)**2 + (y - centerY)**2);
    let score = Math.max(0, Math.floor(50 - dist / 2.5));

    const newDart = { x, y, id: Date.now(), score };
    setDarts(prev => [...prev.slice(-8), newDart]);
    setCurrentScore(s => s + score);
    
    setTurn('bot');
    setIsBotThinking(true);
  };

  useEffect(() => {
    if (turn === 'bot') {
        const timeout = setTimeout(() => {
            const botX = 160 + (Math.random() - 0.5) * 40;
            const botY = 160 + (Math.random() - 0.5) * 40;
            const score = Math.max(0, Math.floor(50 - Math.sqrt((botX-160)**2 + (botY-160)**2) / 2.5));
            setDarts(prev => [...prev.slice(-8), { x: botX, y: botY, id: Date.now(), score }]);
            setIsBotThinking(false);
            setTurn('user');
        }, 1500);
        return () => clearTimeout(timeout);
    }
  }, [turn]);

  return (
    <div className="flex flex-col items-center gap-12">
        <div className="flex justify-between w-full px-4 items-end">
            <div className="space-y-1">
                <p className="text-[7px] tracking-[0.5em] text-white/20 uppercase font-light">Scoreboard</p>
                <p className="font-serif text-3xl text-yellow-600/80">{currentScore}</p>
            </div>
            <div className="text-right">
                <p className="text-[7px] tracking-[0.5em] text-white/20 uppercase font-light">Status</p>
                <p className="font-serif text-lg italic text-white/40">{isBotThinking ? 'Oliver is aiming...' : 'Throw your dart'}</p>
            </div>
        </div>

        <div 
            onClick={handleThrow}
            className="relative w-80 h-80 border-8 border-[#27272a] rounded-full bg-[#064e3b] shadow-2xl cursor-crosshair overflow-hidden"
            style={{ backgroundImage: 'radial-gradient(circle, #000 10%, transparent 11%), radial-gradient(circle, #064e3b 20%, transparent 21%), radial-gradient(circle, #000 30%, transparent 31%)' }}
        >
            {/* Bullseye rings */}
            <div className="absolute inset-0 border border-white/5 rounded-full" />
            <div className="absolute inset-[25%] border border-white/5 rounded-full" />
            <div className="absolute inset-[40%] border border-white/5 rounded-full" />
            
            <AnimatePresence>
                {darts.map(d => (
                    <motion.div
                        key={d.id}
                        initial={{ scale: 3, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute w-1 h-1 bg-red-600 rounded-full"
                        style={{ left: d.x - 2, top: d.y - 2 }}
                    >
                        <div className="w-4 h-px bg-white/20 absolute -left-1.5 -top-1 rotate-45" />
                        <div className="absolute -top-6 -left-4 text-[6px] text-white/40 font-mono">+{d.score}</div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>

        <p className="text-[8px] tracking-[0.5em] text-white/10 uppercase">Aim for the center</p>
    </div>
  );
};

export default DartsGame;
