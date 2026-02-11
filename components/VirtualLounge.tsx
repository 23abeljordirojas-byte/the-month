
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import BilliardTable from './BilliardTable';
import DartsGame from './DartsGame';

interface VirtualLoungeProps {
  userName: string;
  allParticipants: string[];
  onExit: () => void;
}

const VirtualLounge: React.FC<VirtualLoungeProps> = ({ userName, allParticipants, onExit }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: containerRef });
  const [activeSection, setActiveSection] = useState(0);

  const sections = [
    { id: 'entry', title: 'The Entrance' },
    { id: 'billiards', title: 'Billiard Parlour' },
    { id: 'darts', title: 'Dart Board Room' },
    { id: 'terminal', title: 'Selection Terminal' }
  ];

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollLeft, clientWidth } = containerRef.current;
    setActiveSection(Math.round(scrollLeft / clientWidth));
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#020202] z-[100] flex flex-col cursor-auto overflow-hidden font-inter"
    >
      {/* Background Ambience Layer: Simulating a deep, dark British pub/club scene */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
        <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
        
        {/* Atmospheric lights */}
        <motion.div 
            animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.1, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-1/4 -left-1/4 w-[120vw] h-[120vh] bg-emerald-900/10 blur-[180px] rounded-full"
        />
        <motion.div 
            animate={{ opacity: [0.05, 0.15, 0.05], scale: [1.1, 1, 1.1] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -bottom-1/4 -right-1/4 w-[100vw] h-[100vh] bg-yellow-900/10 blur-[200px] rounded-full"
        />
      </div>

      {/* Persistent UI Header */}
      <div className="absolute top-12 left-12 right-12 flex justify-between items-start z-[110] pointer-events-none">
        <div className="space-y-2">
          <AnimatePresence mode="wait">
            <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
            >
                <p className="text-[8px] tracking-[0.6em] text-yellow-600/40 uppercase font-light mb-1">Room {101 + activeSection}</p>
                <h2 className="font-serif text-3xl tracking-[0.2em] text-white/80 uppercase font-light">{sections[activeSection].title}</h2>
            </motion.div>
          </AnimatePresence>
          <p className="text-[7px] tracking-[0.4em] text-white/10 uppercase font-light">Identity: {userName}</p>
        </div>
        
        <button 
          onClick={onExit}
          className="pointer-events-auto text-[9px] tracking-[0.6em] text-white/20 hover:text-white transition-all duration-700 uppercase group flex items-center gap-3"
        >
          <span className="w-4 h-px bg-white/10 group-hover:bg-white/40 transition-colors" />
          Leave Club
        </button>
      </div>

      {/* First-Person Navigation Container */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="relative flex-1 flex overflow-x-auto snap-x snap-mandatory scrollbar-none scroll-smooth z-10"
      >
        {/* SECTION 1: THE ENTRANCE (Atmospheric Arrival) */}
        <div className="min-w-full h-full snap-start flex flex-col items-center justify-center relative p-24 overflow-hidden">
            <div className="absolute inset-0 bg-black/40 z-0" />
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="z-10 text-center max-w-2xl space-y-12"
            >
                <div className="space-y-6">
                    <p className="text-[10px] tracking-[1.2em] text-white/20 uppercase font-light">Verification Complete</p>
                    <h1 className="font-serif text-6xl md:text-9xl font-light italic text-white/90 leading-none">The Sanctum</h1>
                </div>
                <div className="w-12 h-px bg-yellow-600/30 mx-auto" />
                <p className="text-[11px] tracking-[0.4em] text-white/30 leading-loose uppercase max-w-md mx-auto">
                    A private space for the forty.<br/>Immerse yourself in the club's amenities.<br/>Challenge the regulars.
                </p>
                <div className="pt-12 animate-bounce">
                    <p className="text-[8px] tracking-[0.8em] text-yellow-600/40 uppercase font-light">Scroll to walk through</p>
                </div>
            </motion.div>
            
            {/* Visual bot shadows/presences */}
            <div className="absolute bottom-24 right-24 opacity-10">
                <p className="text-[6px] tracking-[0.5em] text-white uppercase mb-2">In Attendance</p>
                <div className="flex gap-4">
                    <div className="w-px h-8 bg-white/40" />
                    <div className="w-px h-12 bg-white/40" />
                    <div className="w-px h-10 bg-white/40" />
                </div>
            </div>
        </div>

        {/* SECTION 2: BILLIARD PARLOUR */}
        <div className="min-w-full h-full snap-start flex items-center justify-center p-24 relative">
             <div className="absolute top-1/2 left-0 w-32 h-[1px] bg-white/5" />
             <div className="absolute top-1/2 right-0 w-32 h-[1px] bg-white/5" />
             
             <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5 }}
                className="z-10"
             >
                <BilliardTable />
             </motion.div>
        </div>

        {/* SECTION 3: DART ROOM */}
        <div className="min-w-full h-full snap-start flex items-center justify-center p-24 relative">
            <div className="absolute bottom-12 right-24 text-right">
                <p className="text-[8px] tracking-[0.4em] text-white/20 uppercase">Dart Pro X 2000</p>
                <p className="text-[6px] tracking-[0.4em] text-white/5 uppercase mt-1 italic">Made in Sheffield</p>
            </div>
            
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="z-10"
             >
                <DartsGame />
             </motion.div>
        </div>

        {/* SECTION 4: TERMINAL */}
        <div className="min-w-full h-full snap-start flex items-center justify-center px-24">
             <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-32 items-center">
                <div className="space-y-16">
                    <div className="space-y-6">
                        <p className="text-[9px] tracking-[0.8em] text-yellow-600/40 uppercase font-light">The Selection Algorithm</p>
                        <h3 className="font-serif text-5xl md:text-7xl text-white/90 font-light italic">The Final Turn</h3>
                    </div>
                    
                    <div className="p-12 border border-white/5 bg-zinc-950/40 backdrop-blur-3xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4">
                            <div className="w-2 h-2 rounded-full bg-yellow-600/20 animate-pulse" />
                        </div>
                        <p className="text-[8px] tracking-[0.6em] text-white/20 uppercase mb-6">Registered Member</p>
                        <p className="text-3xl tracking-[0.3em] font-light text-white uppercase font-serif italic mb-8">{userName}</p>
                        <div className="h-px w-full bg-white/5 mb-8" />
                        <div className="flex justify-between items-center">
                            <p className="text-[7px] tracking-[0.4em] text-white/10 uppercase">Identity Hash Verified</p>
                            <p className="text-[7px] tracking-[0.4em] text-yellow-600/40 uppercase">Cycle 042</p>
                        </div>
                    </div>
                </div>

                <div className="relative aspect-[3/4] border border-white/5 bg-zinc-950/60 overflow-hidden flex flex-col p-12">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-0" />
                    
                    <div className="z-10 flex flex-col h-full justify-between">
                        <div>
                            <p className="text-[8px] tracking-[0.8em] text-white/10 uppercase mb-8">Participant Pool</p>
                            <div className="space-y-4">
                                {allParticipants.slice(0, 5).map((p, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0.1, 0.4, 0.1] }}
                                        transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
                                        className="text-[10px] tracking-[0.3em] text-white/40 uppercase font-light"
                                    >
                                        {p}
                                    </motion.div>
                                ))}
                                <div className="text-[10px] tracking-[0.3em] text-white/10 uppercase italic font-light">...and 35 others</div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex justify-between items-end border-b border-white/5 pb-4">
                                <p className="text-[7px] tracking-[0.5em] text-white/20 uppercase">Capacity</p>
                                <p className="text-lg font-serif italic text-white/60">{allParticipants.length} / 40</p>
                            </div>
                            <p className="text-[8px] tracking-[0.6em] text-yellow-600/40 uppercase text-center py-4 bg-yellow-600/[0.03]">Randomization Engine Active</p>
                        </div>
                    </div>
                </div>
             </div>
        </div>
      </div>

      {/* Persistent Navigation Dots */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-12 z-[110]">
        {sections.map((_, i) => (
          <button 
            key={i} 
            onClick={() => {
                if (containerRef.current) {
                    containerRef.current.scrollTo({ left: i * containerRef.current.clientWidth, behavior: 'smooth' });
                }
            }}
            className={`w-2 h-2 rounded-full transition-all duration-700 ${i === activeSection ? 'bg-yellow-600 scale-125' : 'bg-white/10 hover:bg-white/30'}`} 
          />
        ))}
      </div>

      <style>{`
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </motion.section>
  );
};

export default VirtualLounge;
