
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-7xl px-10 py-32 border-t border-white/5 mt-auto relative z-10 mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start gap-24">
        <div className="space-y-8">
          <h3 className="font-serif text-3xl tracking-[0.2em] font-light">THE MONTH.</h3>
          <p className="text-[9px] uppercase tracking-[0.5em] text-white/10 font-light max-w-xs leading-[2.2]">
            A private temporal club limited to 40 curated entities.
          </p>
        </div>

        <div className="flex gap-24 text-[9px] uppercase tracking-[0.5em] text-white/20 font-light">
          <div className="flex flex-col gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
          </div>
          <div className="flex flex-col gap-6">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;