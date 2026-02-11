
import React from 'react';
import { motion } from 'framer-motion';

const PrizeSection: React.FC = () => {
  return (
    <section className="w-full max-w-screen-2xl px-8 py-64 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: [0.19, 1, 0.22, 1] }}
        className="mb-32"
      >
        <h2 className="font-serif text-6xl md:text-8xl font-light mb-8 tracking-tight">The Epic Reward</h2>
        <p className="text-white/10 text-[11px] uppercase tracking-[1em] font-medium">Digital Cycle 043 — March 1st</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.5 }}
        className="relative w-full aspect-[16/10] md:aspect-[21/9] flex items-center justify-center overflow-hidden border border-white/5 bg-zinc-950/20"
      >
        <div className="absolute inset-0 flex items-center justify-center">
           <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 15, -15, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="w-96 h-[40rem] bg-white/5 blur-[150px] rounded-[30%] rotate-12"
          />
           <motion.div 
            animate={{ 
              scale: [1.5, 1.2, 1.5],
              opacity: [0.05, 0.15, 0.05]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[800px] h-[800px] bg-yellow-600/[0.03] blur-[200px] rounded-full"
          />
          <div className="absolute inset-0 opacity-[0.02] mix-blend-screen pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
        </div>

        <div className="relative z-10 flex flex-col items-center px-6">
          <motion.div 
            animate={{ opacity: [0.1, 0.4, 0.1], height: [60, 100, 60] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="w-[1px] bg-white/40 mb-16" 
          />
          <div className="space-y-6">
            <p className="font-serif text-3xl md:text-5xl italic text-white/40 font-light tracking-tight">“One entity. Two companions. Absolute digital immersion.”</p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-[10px] uppercase tracking-[0.8em] text-white/20">
              <span>All members rewarded</span>
              <span className="hidden md:block">•</span>
              <span className="text-yellow-600/60">One 60€ Valuation</span>
            </div>
          </div>
          <p className="text-[11px] uppercase tracking-[1.2em] text-white/10 font-medium mt-16">Selection: March 1st 00:00:00</p>
        </div>
        
        <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(255,255,255,0.02)] pointer-events-none" />
      </motion.div>
    </section>
  );
};

export default PrizeSection;
