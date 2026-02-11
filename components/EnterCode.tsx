
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EnterCodeProps {
  remaining: number;
  validKeys: string[];
  participants: Record<string, string>;
  onClaim: (key: string) => void;
  onEnterLounge: () => void;
  onBack: () => void;
}

const EnterCode: React.FC<EnterCodeProps> = ({ remaining, validKeys, participants, onClaim, onEnterLounge, onBack }) => {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'unregistered' | 'invalid' | 'closed'>('idle');

  const handleUnlock = () => {
    const formatted = code.toUpperCase().trim();
    
    if (!validKeys.includes(formatted)) {
      setStatus('invalid');
      return;
    }

    if (!participants[formatted]) {
      setStatus('unregistered');
      return;
    }

    setStatus('success');
    onClaim(formatted);
  };

  const resetState = () => {
    setStatus('idle');
    setCode('');
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {status === 'idle' ? (
          <motion.div 
            key="input-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full max-w-lg flex flex-col items-center text-center"
          >
            <button 
              onClick={onBack}
              className="absolute top-12 left-12 text-[10px] uppercase tracking-[0.5em] text-white/30 hover:text-white transition-colors"
            >
              ← Back
            </button>

            <motion.p 
              className="font-serif text-3xl md:text-5xl font-light mb-24 italic text-white/90"
            >
              “Verify your identity.”
            </motion.p>

            <div className="w-full space-y-12">
              <input 
                type="text"
                placeholder="TM-XXXX-XXXX"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 py-6 text-center outline-none text-xl md:text-3xl tracking-[0.3em] font-light placeholder:text-white/5 focus:border-white/30 transition-all uppercase"
              />
              <button 
                onClick={handleUnlock}
                className="group relative px-20 py-5 border border-white/20 transition-all duration-700 hover:border-white/60"
              >
                <span className="relative z-10 text-[10px] tracking-[0.6em] font-light uppercase text-white/80 group-hover:text-white">
                  VALIDATE
                </span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="status-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center text-center max-w-2xl px-6"
          >
            <div className="space-y-6 mb-20">
              <h2 className="font-serif text-3xl md:text-5xl font-light italic text-white/90 leading-snug">
                {status === 'success' && `Welcome back, ${participants[code.toUpperCase().trim()]}.`}
                {status === 'unregistered' && "This key exists but lacks identity."}
                {status === 'invalid' && "The system does not recognize this key."}
              </h2>
              <p className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-light">
                {status === 'invalid' && "Access denied."}
                {status === 'unregistered' && "Please register via the purchase gateway."}
              </p>
            </div>

            {status === 'success' ? (
              <motion.button 
                whileTap={{ scale: 0.96 }}
                onClick={onEnterLounge}
                className="group relative px-24 py-6 border border-white/20 overflow-hidden transition-all duration-700 hover:border-yellow-600/50"
              >
                <div className="absolute inset-0 bg-yellow-600/0 group-hover:bg-yellow-600/5 transition-all duration-1000" />
                <span className="relative z-10 text-[10px] tracking-[0.7em] font-medium group-hover:text-yellow-600 transition-colors uppercase">
                  ENTER LOUNGE
                </span>
              </motion.button>
            ) : (
              <button 
                onClick={resetState}
                className="px-24 py-6 border border-white/20 hover:border-white/50 transition-all duration-700 text-[10px] tracking-[0.7em] font-light uppercase text-white/40 hover:text-white/80"
              >
                OK
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default EnterCode;
