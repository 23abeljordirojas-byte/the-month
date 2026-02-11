
import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    { title: 'Secure Entry', description: 'Limited to 40 entities. A single payment of 3€ grants full access to the cycle.' },
    { title: 'The Temporal Wait', description: 'Anticipation builds until March 1st. Access keys are valid until the final second of February.' },
    { title: 'The Epic Reveal', description: 'One winner and two companions selected for a digital experience beyond standard reach.' },
    { title: 'Guaranteed Reward', description: 'Every participant receives an exclusive digital artifact. One select entity receives a 60€ valuation.' }
  ];

  return (
    <section className="w-full max-w-4xl px-6 py-48 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="w-full"
      >
        <h2 className="text-[10px] uppercase tracking-[0.6em] text-white/20 mb-24 text-center">Protocol</h2>
        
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
