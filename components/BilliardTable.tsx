
import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BALL_RADIUS = 7;
const FRICTION = 0.988;
const TABLE_WIDTH = 560;
const TABLE_HEIGHT = 280;
const POCKET_RADIUS = 18;

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  id: number;
  isPocketed: boolean;
}

const BilliardTable: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [balls, setBalls] = useState<Ball[]>([]);
  const [isAiming, setIsAiming] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [turn, setTurn] = useState<'user' | 'bot'>('user');
  const [isMoving, setIsMoving] = useState(false);
  const [message, setMessage] = useState('Your shot, sir.');

  const pockets = [
    { x: 0, y: 0 }, { x: TABLE_WIDTH / 2, y: 0 }, { x: TABLE_WIDTH, y: 0 },
    { x: 0, y: TABLE_HEIGHT }, { x: TABLE_WIDTH / 2, y: TABLE_HEIGHT }, { x: TABLE_WIDTH, y: TABLE_HEIGHT }
  ];

  useEffect(() => {
    const initialBalls: Ball[] = [
      { x: 140, y: 140, vx: 0, vy: 0, color: '#ffffff', id: 0, isPocketed: false }, // Cue
      { x: 400, y: 140, vx: 0, vy: 0, color: '#facc15', id: 1, isPocketed: false },
      { x: 414, y: 132, vx: 0, vy: 0, color: '#ef4444', id: 2, isPocketed: false },
      { x: 414, y: 148, vx: 0, vy: 0, color: '#3b82f6', id: 3, isPocketed: false },
      { x: 428, y: 124, vx: 0, vy: 0, color: '#22c55e', id: 4, isPocketed: false },
      { x: 428, y: 140, vx: 0, vy: 0, color: '#000000', id: 5, isPocketed: false },
      { x: 428, y: 156, vx: 0, vy: 0, color: '#a855f7', id: 6, isPocketed: false },
    ];
    setBalls(initialBalls);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const update = () => {
      let moving = false;
      setBalls((prevBalls) => {
        const nextBalls = prevBalls.map(b => ({ ...b }));

        for (let b of nextBalls) {
          if (b.isPocketed) continue;
          
          b.x += b.vx;
          b.y += b.vy;
          b.vx *= FRICTION;
          b.vy *= FRICTION;

          if (Math.abs(b.vx) < 0.05) b.vx = 0;
          if (Math.abs(b.vy) < 0.05) b.vy = 0;
          if (b.vx !== 0 || b.vy !== 0) moving = true;

          // Wall bounces
          if (b.x - BALL_RADIUS < 0 || b.x + BALL_RADIUS > TABLE_WIDTH) {
            b.vx *= -0.7;
            b.x = b.x - BALL_RADIUS < 0 ? BALL_RADIUS : TABLE_WIDTH - BALL_RADIUS;
          }
          if (b.y - BALL_RADIUS < 0 || b.y + BALL_RADIUS > TABLE_HEIGHT) {
            b.vy *= -0.7;
            b.y = b.y - BALL_RADIUS < 0 ? BALL_RADIUS : TABLE_HEIGHT - BALL_RADIUS;
          }

          // Pocket check
          for (const p of pockets) {
            const dist = Math.sqrt((b.x - p.x)**2 + (b.y - p.y)**2);
            if (dist < POCKET_RADIUS) {
              b.isPocketed = true;
              b.vx = 0; b.vy = 0;
              if (b.id === 0) { // Scratch
                setTimeout(() => {
                    setBalls(curr => curr.map(ball => ball.id === 0 ? { ...ball, x: 140, y: 140, vx: 0, vy: 0, isPocketed: false } : ball));
                }, 1000);
              }
            }
          }
        }

        // Collisions
        for (let i = 0; i < nextBalls.length; i++) {
          for (let j = i + 1; j < nextBalls.length; j++) {
            const b1 = nextBalls[i];
            const b2 = nextBalls[j];
            if (b1.isPocketed || b2.isPocketed) continue;

            const dx = b2.x - b1.x;
            const dy = b2.y - b1.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < BALL_RADIUS * 2) {
              const angle = Math.atan2(dy, dx);
              const sin = Math.sin(angle);
              const cos = Math.cos(angle);
              const overlap = BALL_RADIUS * 2 - distance;
              b1.x -= (overlap / 2) * cos;
              b1.y -= (overlap / 2) * sin;
              b2.x += (overlap / 2) * cos;
              b2.y += (overlap / 2) * sin;
              const vx1 = b1.vx * cos + b1.vy * sin;
              const vy1 = b1.vy * cos - b1.vx * sin;
              const vx2 = b2.vx * cos + b2.vy * sin;
              const vy2 = b2.vy * cos - b2.vx * sin;
              const vx1Final = vx2;
              const vx2Final = vx1;
              b1.vx = vx1Final * cos - vy1 * sin;
              b1.vy = vy1 * cos + vx1Final * sin;
              b2.vx = vx2Final * cos - vy2 * sin;
              b2.vy = vy2 * cos + vx2Final * sin;
              moving = true;
            }
          }
        }
        return nextBalls;
      });

      setIsMoving(moving);

      // Rendering
      ctx.clearRect(0, 0, TABLE_WIDTH, TABLE_HEIGHT);
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(0, 0, TABLE_WIDTH, TABLE_HEIGHT);

      // Pockets
      ctx.fillStyle = '#000000';
      pockets.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, POCKET_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      });

      // Balls
      balls.forEach(b => {
        if (b.isPocketed) return;
        ctx.beginPath();
        ctx.arc(b.x, b.y, BALL_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.2)';
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(b.x - 2, b.y - 2, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.fill();
      });

      // User UI
      if (isAiming && turn === 'user' && !isMoving && balls[0]) {
        const cue = balls[0];
        const dx = mousePos.x - cue.x;
        const dy = mousePos.y - cue.y;
        const angle = Math.atan2(dy, dx);
        
        // Cue Stick
        ctx.save();
        ctx.translate(cue.x, cue.y);
        ctx.rotate(angle);
        ctx.fillStyle = '#451a03';
        ctx.fillRect(15, -3, 220, 6);
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(15, -3, 10, 6);
        ctx.restore();

        // Guide line
        ctx.beginPath();
        ctx.setLineDash([5, 5]);
        ctx.moveTo(cue.x, cue.y);
        ctx.lineTo(cue.x - dx * 2, cue.y - dy * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.stroke();
        ctx.setLineDash([]);
      }

      animationFrameId = requestAnimationFrame(update);
    };

    animationFrameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrameId);
  }, [balls, isAiming, mousePos, turn, isMoving]);

  // Handle Bot Turn
  useEffect(() => {
    if (turn === 'bot' && !isMoving) {
      setMessage('Arthur is thinking...');
      const timeout = setTimeout(() => {
        const cue = balls.find(b => b.id === 0);
        const target = balls.find(b => !b.isPocketed && b.id !== 0);
        if (cue && target) {
          const dx = target.x - cue.x;
          const dy = target.y - cue.y;
          const angle = Math.atan2(dy, dx);
          const power = 5 + Math.random() * 8;
          setBalls(prev => {
            const next = [...prev];
            const c = next.find(b => b.id === 0);
            if (c) {
                c.vx = Math.cos(angle) * power;
                c.vy = Math.sin(angle) * power;
            }
            return next;
          });
          setTurn('user');
          setMessage('Your turn, sir.');
        } else {
            setTurn('user');
            setMessage('The table is clear. Splendid.');
        }
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [turn, isMoving, balls]);

  const handleMouseDown = () => {
    if (turn === 'user' && !isMoving) setIsAiming(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isAiming) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isAiming) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cue = balls[0];
    const dx = x - cue.x;
    const dy = y - cue.y;
    const angle = Math.atan2(dy, dx);
    const power = Math.min(Math.sqrt(dx*dx + dy*dy) / 8, 14);

    setBalls(prev => {
        const next = [...prev];
        next[0].vx = -Math.cos(angle) * power;
        next[0].vy = -Math.sin(angle) * power;
        return next;
    });

    setIsAiming(false);
    setTimeout(() => setTurn('bot'), 100);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex justify-between w-full px-2 items-end">
        <div className="space-y-1">
            <p className="text-[7px] tracking-[0.5em] text-white/20 uppercase font-light">Billiard Room 104</p>
            <p className="font-serif text-lg italic text-yellow-600/60">{message}</p>
        </div>
        <div className="text-right">
            <p className="text-[7px] tracking-[0.5em] text-white/20 uppercase font-light">Opponent</p>
            <p className="font-serif text-lg text-white/60">Arthur (AI)</p>
        </div>
      </div>
      
      <div className="relative p-6 border-[16px] border-[#451a03] bg-[#064e3b] shadow-2xl rounded-sm">
        <canvas
          ref={canvasRef}
          width={TABLE_WIDTH}
          height={TABLE_HEIGHT}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          className="bg-transparent cursor-crosshair"
        />
        {/* Brass corner accents */}
        <div className="absolute top-0 left-0 w-4 h-4 bg-yellow-600/20" />
        <div className="absolute top-0 right-0 w-4 h-4 bg-yellow-600/20" />
        <div className="absolute bottom-0 left-0 w-4 h-4 bg-yellow-600/20" />
        <div className="absolute bottom-0 right-0 w-4 h-4 bg-yellow-600/20" />
      </div>

      <p className="text-[8px] tracking-[0.6em] text-white/10 uppercase">Gentleman's Rules Apply</p>
    </div>
  );
};

export default BilliardTable;
