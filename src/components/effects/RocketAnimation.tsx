"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaRocket } from 'react-icons/fa';

interface RocketAnimationProps {
  onAnimationComplete: () => void;
}

const RocketAnimation: React.FC<RocketAnimationProps> = ({ onAnimationComplete }) => {
  const [showRocket, setShowRocket] = useState(true);
  
  useEffect(() => {
    // Hide the rocket after animation completes
    const timer = setTimeout(() => {
      setShowRocket(false);
      onAnimationComplete();
    }, 2500);
    
    return () => clearTimeout(timer);
  }, [onAnimationComplete]);

  if (!showRocket) return null;

  // Calculate center position
  const centerX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;

  return (
    <div className="fixed inset-0 z-50 bg-[#0b1329] flex items-center justify-center">
      <motion.div
        className="text-orange-500 relative"
        initial={{ 
          y: 100,
          scale: 0.5
        }}
        animate={{ 
          y: -300,
          scale: [0.5, 1, 1, 0.5]
        }}
        transition={{ 
          duration: 1.25,
          times: [0, 0.2, 0.5, 1],
          ease: "easeInOut"
        }}
        style={{ 
          filter: "drop-shadow(0 0 10px rgba(255, 126, 95, 0.7))"
        }}
      >
        <FaRocket size={50} />
        <motion.div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 origin-top"
          style={{
            background: "linear-gradient(to bottom, rgba(255, 126, 95, 0.8), rgba(255, 126, 95, 0))",
            borderRadius: "50%",
          }}
          animate={{
            height: [0, 100, 150, 200],
            opacity: [0, 0.8, 0.6, 0]
          }}
          transition={{
            duration: 1.25,
            times: [0, 0.2, 0.5, 1],
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </div>
  );
};

export default RocketAnimation;
