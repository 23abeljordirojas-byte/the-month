
import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Different spring configs for trailing effect
  const mainSpring = { damping: 50, stiffness: 600, mass: 0.5 };
  const trailSpring = { damping: 30, stiffness: 200, mass: 0.8 };

  const cursorX = useSpring(mouseX, mainSpring);
  const cursorY = useSpring(mouseY, mainSpring);
  
  const trailX = useSpring(mouseX, trailSpring);
  const trailY = useSpring(mouseY, trailSpring);

  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      setIsHovering(
        target.tagName.toLowerCase() === 'button' || 
        target.tagName.toLowerCase() === 'a' || 
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.classList.contains('cursor-pointer') ||
        target.classList.contains('select-none')
      );
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Outer Ring / Trail */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/10 pointer-events-none z-[9999]"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        {...({
          animate: {
            scale: isHovering ? 2 : (isClicking ? 0.8 : 1),
            opacity: isClicking ? 0.6 : 1,
            borderWidth: isHovering ? '1px' : '0.5px'
          }
        } as any)}
      />
      
      {/* Main Core Dot */}
      <motion.div
        className="fixed top-0 left-0 w-[4px] h-[4px] bg-white rounded-full pointer-events-none z-[9999]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        {...({
          animate: {
            scale: isHovering ? 0.5 : 1,
          }
        } as any)}
      />
      
      {/* Background Ambience Glow */}
      <motion.div
        className="fixed top-0 left-0 w-[600px] h-[600px] bg-white/[0.012] blur-[150px] rounded-full pointer-events-none z-[-1]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
};

export default CustomCursor;