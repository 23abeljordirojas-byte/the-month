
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
      {/* Immersive Atmospheric "Video" Layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Deep, smoky background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#050505] to-[#020202]" />
        
        {/* Simulated smoky light rays and disco flares */}
        <motion.div 
          animate={{ 
            x: ['-10%', '10%', '-10%'],
            y: ['-5%', '5%', '-5%'],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[20%] w-[140%] h-[140%] bg-gradient-radial from-emerald-900/10 via-transparent to-transparent blur-[120px]"
        />
        <motion.div 
          animate={{ 
            x: ['10%', '-10%', '10%'],
            y: ['5%', '-5%', '5%'],
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[30%] -right-[30%] w-[150%] h-[150%] bg-gradient-radial from-yellow-900/10 via-transparent to-transparent blur-[150px]"
        />

        {/* Floating dust/smoke particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: Math.random() * 2 + 1 }}
            animate={{ 
              opacity: [0, 0.1, 0],
              y: ['110vh', '-10vh'],
              x: [Math.random() * 100 + 'vw', (Math.random() * 100 + 10) + 'vw']
            }}
            transition={{ duration: Math.random() * 20 + 15, repeat: Infinity, ease: "linear", delay: Math.random() * 10 }}
            className="absolute w-24 h-24 bg-white/[0.03] blur-[40px] rounded-full"
          />
        ))}

        {/* "Crowd" Silhouettes - subtle and abstract */}
        <div className="absolute bottom-0 left-0 w-full h-[40vh] bg-gradient-to-t from-black to-transparent opacity-60 z-1" />
        <div className="absolute bottom-0 left-[10%] w-32 h-64 bg-black/40 blur-3xl rounded-t-full" />
        <div className="absolute bottom-0 left-[40%] w-48 h-80 bg-black/30 blur-[80px] rounded-t-full" />
        <div className="absolute bottom-0 right-[20%] w-40 h-72 bg-black/50 blur-[100px] rounded-t-full" />
        
        {/* Moving light sweep (like a disco light) */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[2px] bg-white/[0.02] blur-xl"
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
        </div>

        {/* SECTION 2: BILLIARD PARLOUR */}
        <div className="min-w-full h-full snap-start flex items-center justify-center p-24 relative">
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
                            <p className="text-[7px] tracking-[0.4em] text-yellow-600/40 uppercase">Cycle 043</p>
                        </div>
                    </div>
                </div>

                <div className="relative aspect-[3/4] border border-white/5 bg-zinc-950/60 overflow-hidden flex flex-col p-12">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-0" />
                    
                    <div className="z-10 flex flex-col h-full justify-between">
                        <div>
                            <p className="text-[8px] tracking-[0.8em] text-white/10 uppercase mb-8">Participant Pool</p>
                            <div className="space-y-4">
                                {allParticipants.length > 0 ? allParticipants.slice(0, 5).map((p, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0.1, 0.4, 0.1] }}
                                        transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
                                        className="text-[10px] tracking-[0.3em] text-white/40 uppercase font-light"
                                    >
                                        {p}
                                    </motion.div>
                                )) : (
                                  <p className="text-[10px] tracking-[0.3em] text-white/10 uppercase font-light">Synchronizing identities...</p>
                                )}
                                {allParticipants.length > 5 && (
                                  <div className="text-[10px] tracking-[0.3em] text-white/10 uppercase italic font-light">...and {allParticipants.length - 5} others</div>
                                )}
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
