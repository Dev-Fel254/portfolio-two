"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    const touchMove = (e: TouchEvent) => {
        if (e.touches.length > 0) {
            setMousePosition({
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
            });
        }
    };


    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("touchmove", touchMove, { passive: true });


    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("touchmove", touchMove);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      transition: {
        type: "spring",
        mass: 0.1,
        stiffness: 800,
        damping: 30
      }
    },
    hover: {
      height: 60,
      width: 60,
      x: mousePosition.x - 30,
      y: mousePosition.y - 30,
      backgroundColor: "rgba(255, 107, 107, 0.5)",
      // Remove mixBlendMode from variants and apply it directly in the style prop
      transition: {
        type: "spring",
        mass: 0.1,
        stiffness: 800,
        damping: 30
      }
    }
  };

  const springConfig = { damping: 25, stiffness: 120 };

  return (
    <>
      <motion.div
        className="cursor-dot"
        variants={variants}
        animate={cursorVariant}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          zIndex: 9999,
          pointerEvents: 'none',
          height: 32,
          width: 32,
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 126, 95, 0.6)',
          mixBlendMode: 'difference'
        }}
      />
      <motion.div
        className="cursor-ring"
        style={{
          position: 'fixed',
          left: mousePosition.x - 24,
          top: mousePosition.y - 24,
          zIndex: 9998,
          pointerEvents: 'none',
          height: 48,
          width: 48,
          borderRadius: '50%',
          border: '1px solid rgba(255, 126, 95, 0.4)',
          mixBlendMode: 'difference'
        }}
        animate={{
          left: mousePosition.x - 24,
          top: mousePosition.y - 24,
        }}
        transition={springConfig}
      />
      <motion.div
        className="cursor-trail"
        style={{
          position: 'fixed',
          left: mousePosition.x - 4,
          top: mousePosition.y - 4,
          zIndex: 9997,
          pointerEvents: 'none',
          height: 8,
          width: 8,
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 126, 95, 0.8)',
          mixBlendMode: 'difference'
        }}
        animate={{
          left: mousePosition.x - 4,
          top: mousePosition.y - 4,
          scale: [1, 1.5, 0],
          opacity: [1, 0.8, 0]
        }}
        transition={{
          duration: 0.8,
          ease: "easeOut"
        }}
      />
    </>
  );
};

export default CustomCursor;
