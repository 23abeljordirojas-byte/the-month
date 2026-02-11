
import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    { title: 'Enter for 3€', description: 'Immediate access to the current temporal cycle.' },
    { title: 'Wait until Sunday', description: 'The weight of anticipation is part of the work.' },
    { title: 'One person wins', description: 'A physical object of high curation is dispatched.' },
    { title: 'Everyone receives something', description: 'A digital exclusive sent to your inbox.' }
  ];

  return (
    <section className="w-full max-w-4xl px-6 py-48 flex flex-col items-center">
      <motion.div
        {...({
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true },
          transition: { duration: 1.5 }
        } as any)}
        className="w-full"
      >
        <h2 className="text-[10px] uppercase tracking-[0.6em] text-white/20 mb-24 text-center">Process</h2>
        
        <div className="space-y-0 border-t border-white/5">
          {steps.map((step, idx) => (
            <div key={idx} className="group border-b border-white/5 py-14 flex flex-col md:flex-row items-baseline gap-8 md:gap-32">
              <span className="text-white/10 text-[10px] font-light">0{idx + 1}</span>
              <div className="flex flex-col md:flex-row md:items-center justify-between w-full gap-4">
                <h3 className="text-2xl md:text-3xl font-serif font-light text-white/80 group-hover:text-white transition-colors duration-700">{step.title}</h3>
                <p className="text-white/30 text-[11px] font-light leading-relaxed max-w-xs uppercase tracking-widest text-right">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HowItWorks;