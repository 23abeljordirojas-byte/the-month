
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppView } from '../App';

interface PurchaseProps {
  onBack: () => void;
  onNavigate: (view: AppView) => void;
  getAvailableKey: () => string | null;
  onRegister: (key: string, name: string) => void;
}

const Purchase: React.FC<PurchaseProps> = ({ onBack, onNavigate, getAvailableKey, onRegister }) => {
  const [step, setStep] = useState<'init' | 'verifying' | 'name' | 'revealed'>('init');
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const [name, setName] = useState('');

  const handlePaymentClick = () => {
    window.open('https://buy.stripe.com/test_14A7sN8aFdzldiDcoS3VC00', '_blank');
    setStep('verifying');
  };

  const handleVerify = () => {
    const key = getAvailableKey();
    if (key) {
      setRevealedKey(key);
      setStep('name');
    }
  };

  const handleRegistration = () => {
    if (name.trim().length < 2) return;
    if (revealedKey) {
      onRegister(revealedKey, name);
      setStep('revealed');
    }
  };

  const copyToClipboard = () => {
    if (revealedKey) {
      navigator.clipboard.writeText(revealedKey);
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1.2 }}
      className="fixed inset-0 bg-black z-[60] flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      <button 
        onClick={onBack}
        className="absolute top-12 left-12 text-[10px] uppercase tracking-[0.5em] text-white/30 hover:text-white transition-colors"
      >
        ← Back
      </button>

      <AnimatePresence mode="wait">
        {step === 'init' && (
          <motion.div 
            key="init"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-sm p-14 relative border border-white/5 bg-zinc-950/20 backdrop-blur-3xl text-center"
          >
            <div className="mb-16">
              <h2 className="font-serif text-4xl mb-6 font-light tracking-tight uppercase">Secure Entry</h2>
              <div className="w-8 h-[1px] bg-white/20 mx-auto mb-6" />
              <p className="text-[11px] tracking-[0.5em] text-white/50 uppercase">Access Key — 3€</p>
            </div>

            <div className="space-y-8 mb-16 text-[9px] uppercase tracking-[0.4em] text-white/20 font-light leading-relaxed">
              <p>Your unique key will be generated immediately after payment confirmation.</p>
              <p>You must register your name for the weekly prize draw.</p>
            </div>

            <button 
              onClick={handlePaymentClick}
              className="w-full py-6 bg-white text-black text-[11px] uppercase tracking-[0.7em] font-medium hover:bg-zinc-200 transition-all duration-500"
            >
              PAY 3€
            </button>
          </motion.div>
        )}

        {step === 'verifying' && (
          <motion.div 
            key="verifying"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center text-center max-w-md"
          >
            <h2 className="font-serif text-3xl mb-8 font-light italic">Confirming payment...</h2>
            <button 
              onClick={handleVerify}
              className="px-16 py-5 border border-white/10 text-[10px] uppercase tracking-[0.6em] text-white/40 hover:text-white hover:border-white transition-all duration-700"
            >
              I HAVE PAID
            </button>
          </motion.div>
        )}

        {step === 'name' && (
          <motion.div 
            key="name"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-md flex flex-col items-center text-center"
          >
            <h2 className="font-serif text-3xl mb-12 font-light italic">Who are you?</h2>
            <p className="text-[10px] uppercase tracking-[0.5em] text-white/20 mb-12">Register your identity for the draw.</p>
            <input 
              type="text"
              placeholder="YOUR NAME"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-b border-white/10 py-6 text-center outline-none text-2xl tracking-[0.2em] font-light placeholder:text-white/5 focus:border-white/30 transition-all uppercase mb-16"
            />
            <button 
              onClick={handleRegistration}
              className="px-20 py-5 bg-white text-black text-[10px] uppercase tracking-[0.7em] font-medium hover:bg-zinc-200 transition-all duration-500"
            >
              FINALIZE REGISTRATION
            </button>
          </motion.div>
        )}

        {step === 'revealed' && (
          <motion.div 
            key="revealed"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center max-w-xl"
          >
            <h2 className="font-serif text-2xl mb-4 font-light italic text-white/40">Identity Linked</h2>
            <p className="text-4xl md:text-6xl tracking-[0.2em] font-light text-white font-inter mb-20">
              {revealedKey}
            </p>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <button 
                onClick={copyToClipboard}
                className="px-12 py-4 border border-white/10 text-[9px] uppercase tracking-[0.5em] text-white/40 hover:text-white hover:border-white transition-all duration-500"
              >
                Copy Key
              </button>
              <button 
                onClick={() => onNavigate('enter')}
                className="px-20 py-5 bg-white text-black text-[10px] uppercase tracking-[0.7em] font-medium hover:bg-zinc-200 transition-all duration-500"
              >
                Enter Lounge
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default Purchase;
