
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CountdownProps {
  isHolding?: boolean;
}

const Countdown: React.FC<CountdownProps> = ({ isHolding }) => {
  const [timeLeft, setTimeLeft] = useState({
    months: 0,
    days: 0,
    hours: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      let targetYear = now.getFullYear();
      
      // Target is March 1st at 00:00:00 (Month 2 in 0-indexed JS Date)
      let target = new Date(targetYear, 2, 1, 0, 0, 0);

      // If March 1st has passed this year, target next year
      if (now > target) {
        target = new Date(targetYear + 1, 2, 1, 0, 0, 0);
      }

      const diff = target.getTime() - now.getTime();
      
      if (diff > 0) {
        // Precise month calculation
        let months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth());
        if (now.getDate() > 1) {
          months--;
        }

        const totalSeconds = Math.floor(diff / 1000);
        const seconds = totalSeconds % 60;
        const totalMinutes = Math.floor(totalSeconds / 60);
        const minutes = totalMinutes % 60;
        const totalHours = Math.floor(totalMinutes / 60);
        const hours = totalHours % 24;
        const totalDays = Math.floor(totalHours / 24);
        
        // Days remaining within the current "month" block
        const days = totalDays % 30; // Approximation for UI consistency

        setTimeLeft({
          months: Math.max(0, months),
          days: Math.max(0, days),
          hours,
          seconds
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="relative w-full flex items-center justify-center py-12">
      <AnimatePresence mode="wait">
        {isHolding ? (
          <motion.div
            key="mysterious-msg"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            className="text-white text-[12px] tracking-[1em] uppercase font-light text-center"
          >
            THE SELECTION IS APPROACHING.
          </motion.div>
        ) : (
          <motion.div 
            key="timer"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-8 md:gap-16 font-serif"
          >
            {[
              { label: 'Months', value: formatNumber(timeLeft.months) },
              { label: 'Days', value: formatNumber(timeLeft.days) },
              { label: 'Hours', value: formatNumber(timeLeft.hours) },
              { label: 'Seconds', value: formatNumber(timeLeft.seconds) }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                className="flex flex-col items-center group"
              >
                <div className="relative">
                  <span className="text-5xl md:text-8xl font-light tabular-nums tracking-tighter text-white group-hover:text-yellow-600/80 transition-colors duration-1000">
                    {item.value}
                  </span>
                  {/* Subtle Glow Background */}
                  <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                </div>
                <div className="flex flex-col items-center mt-6">
                  <div className="w-4 h-[1px] bg-white/10 mb-3 group-hover:w-8 group-hover:bg-yellow-600/40 transition-all duration-700" />
                  <span className="text-[9px] md:text-[10px] tracking-[0.6em] text-white/20 uppercase font-inter font-light">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Countdown;
