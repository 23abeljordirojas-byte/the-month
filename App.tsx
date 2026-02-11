
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import EnterCode from './components/EnterCode';
import Purchase from './components/Purchase';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import VirtualLounge from './components/VirtualLounge';
import PrizeSection from './components/PrizeSection';
import HowItWorks from './components/HowItWorks';

const VALID_KEYS = [
  "TM-01A7-XK29", "TM-02B4-LQ83", "TM-03C9-ZT17", "TM-04D2-PL64", "TM-05E8-KM91", 
  "TM-06F3-YR25", "TM-07G6-WX48", "TM-08H1-QN73", "TM-09J5-VL20", "TM-10K7-BR59",
  "TM-11L2-MX84", "TM-12N9-ZP31", "TM-13P4-KT66", "TM-14Q8-HV92", "TM-15R1-YM47", 
  "TM-16S6-XD28", "TM-17T3-LF75", "TM-18U9-WK13", "TM-19V2-QM80", "TM-20X5-ZR46",
  "TM-21A8-KL37", "TM-22B1-XP94", "TM-23C6-MT52", "TM-24D9-YQ18", "TM-25E3-VK77", 
  "TM-26F7-WR24", "TM-27G2-HM65", "TM-28H8-ZL90", "TM-29J4-QT36", "TM-30K6-XM81",
  "TM-31L9-VP42", "TM-32N3-KR75", "TM-33P7-YL16", "TM-34Q2-WT58", "TM-35R8-XN93", 
  "TM-36S4-MQ27", "TM-37T1-ZK64", "TM-38U6-VR39", "TM-39V9-HL82", "TM-40X3-QP51"
];

export type AppView = 'hero' | 'enter' | 'purchase' | 'lounge';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('hero');
  const [participants, setParticipants] = useState<Record<string, string>>({}); 
  const [currentUserKey, setCurrentUserKey] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedParts = localStorage.getItem('the_month_participants');
    const savedCurrent = localStorage.getItem('the_month_current_user');
    
    if (savedParts) setParticipants(JSON.parse(savedParts));
    if (savedCurrent) {
        setCurrentUserKey(savedCurrent);
    }
    setIsLoaded(true);
  }, []);

  const claimKey = (key: string, name: string) => {
    const newParticipants = { ...participants, [key]: name };
    setParticipants(newParticipants);
    setCurrentUserKey(key);
    localStorage.setItem('the_month_participants', JSON.stringify(newParticipants));
    localStorage.setItem('the_month_current_user', key);
  };

  const logout = () => {
    setCurrentUserKey(null);
    localStorage.removeItem('the_month_current_user');
    setView('hero');
  };

  const getAvailableKey = () => {
    const available = VALID_KEYS.filter(key => !participants[key]);
    if (available.length === 0) return null;
    return available[Math.floor(Math.random() * available.length)];
  };

  const usedKeys = Object.keys(participants);
  const remaining = Math.max(0, 40 - usedKeys.length);

  // Strict check for lounge access: must have a key AND that key must be registered
  const isAuthorized = currentUserKey && participants[currentUserKey];

  return (
    <div className="relative min-h-screen w-full bg-black text-white selection:bg-white selection:text-black overflow-x-hidden">
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {isLoaded && view === 'hero' && (
          <motion.div 
            key="landing-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <Hero remaining={remaining} onNavigate={setView} />
            <PrizeSection />
            <HowItWorks />
            <Footer />
          </motion.div>
        )}

        {view === 'enter' && (
          <EnterCode 
            key="enter"
            remaining={remaining}
            validKeys={VALID_KEYS}
            participants={participants}
            onClaim={(key) => {
                setCurrentUserKey(key);
                localStorage.setItem('the_month_current_user', key);
            }}
            onEnterLounge={() => setView('lounge')}
            onBack={() => setView('hero')} 
          />
        )}

        {view === 'purchase' && (
          <Purchase 
            key="purchase"
            onBack={() => setView('hero')}
            onNavigate={setView}
            getAvailableKey={getAvailableKey}
            onRegister={claimKey}
          />
        )}

        {view === 'lounge' && (
          isAuthorized ? (
            <VirtualLounge 
              key="lounge"
              userName={participants[currentUserKey as string]}
              allParticipants={Object.values(participants)}
              onExit={logout}
            />
          ) : (
            <div key="unauthorized" className="fixed inset-0 flex flex-col items-center justify-center bg-black z-[200] text-center p-6">
                <p className="text-[10px] tracking-[1em] text-white/20 uppercase mb-8">Access Unauthorized.</p>
                <p className="font-serif text-xl italic text-white/40 mb-12">Only verified keyholders may enter the Sanctum.</p>
                <button 
                  onClick={() => setView('hero')} 
                  className="px-12 py-4 border border-white/10 text-[8px] tracking-[0.5em] text-white/40 hover:text-white uppercase transition-all duration-700"
                >
                  Return to Gateway
                </button>
            </div>
          )
        )}
      </AnimatePresence>

      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-radial from-white to-transparent blur-[160px]" />
      </div>
    </div>
  );
};

export default App;
