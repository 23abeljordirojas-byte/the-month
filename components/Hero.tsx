
import React from 'react';
import { motion } from 'framer-motion';
import { AppView } from '../App';
import Countdown from './Countdown';

interface HeroProps {
  remaining: number;
  onNavigate: (view: AppView) => void;
}

const Hero: React.FC<HeroProps> = ({ remaining, onNavigate }) => {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center z-10 w-full overflow-hidden pt-24 pb-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, delay: 0.3 }}
        className="flex flex-col items-center w-full max-w-6xl"
      >
        <div className="mb-8">
           <p className="text-[10px] tracking-[1.2em] text-yellow-600/40 uppercase font-light mb-4">The Temporal Cycle</p>
           <h1 className="font-serif text-[14vw] md:text-[10rem] font-light tracking-[-0.03em] select-none leading-none">
            THE MONTH.
          </h1>
        </div>

        {/* Large Counter Section */}
        <div className="w-full mb-16">
          <Countdown />
        </div>

        <div className="space-y-4 mb-16">
          <p className="text-xs md:text-lg font-light text-white/40 uppercase tracking-[0.6em]">
            RAFFLE DATE: MARCH 1ST 00:00:00
          </p>
          <div className="flex items-center justify-center gap-4">
             <div className="w-12 h-[1px] bg-white/5" />
             <p className="text-[9px] tracking-[0.8em] text-white/20 uppercase font-medium">ENTRY SECURED VIA CRYPTOGRAPHIC KEY</p>
             <div className="w-12 h-[1px] bg-white/5" />
          </div>
        </div>

        <div className="mb-20 flex flex-col items-center">
          <span className="text-4xl md:text-5xl font-serif font-light tabular-nums tracking-tighter text-white/80">
            {remaining} / 40
          </span>
          <span className="text-[9px] tracking-[0.5em] text-white/10 mt-4 uppercase">Identity Slots Remaining</span>
        </div>

        <div className="flex flex-col items-center gap-12">
          <button 
            disabled={remaining === 0}
            onClick={() => onNavigate('enter')}
            className="group relative px-28 py-6 border border-white/10 overflow-hidden transition-all duration-1000 hover:border-white/30 disabled:opacity-30 disabled:hover:border-white/10"
          >
            <div className="absolute inset-0 bg-white/[0.02] translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
            <span className="relative z-10 text-[11px] tracking-[0.8em] font-light group-hover:text-white transition-colors uppercase">
              {remaining === 0 ? "ACCESS CLOSED" : "VALIDATE KEY"}
            </span>
          </button>
          
          <button 
            onClick={() => onNavigate('purchase')}
            className="text-[9px] uppercase tracking-[0.5em] text-white/30 hover:text-white transition-all duration-500 font-light border-b border-white/0 hover:border-white/20 pb-1"
          >
            Claim Access — 3€
          </button>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
