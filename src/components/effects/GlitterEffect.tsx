"use client";

import React, { useRef, useEffect } from 'react';

interface GlitterEffectProps {
  children: React.ReactNode;
}

const GlitterEffect: React.FC<GlitterEffectProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    
    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = container.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      
      // Create glitter particle
      const particle = document.createElement('div');
      particle.className = 'glitter-particle';
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      
      // Random size between 3px and 6px
      const size = Math.random() * 3 + 3;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // Random color from orange-pink gradient
      const hue = Math.random() * 30 + 15; // 15-45 (orange to pink)
      const saturation = Math.random() * 20 + 80; // 80-100%
      const lightness = Math.random() * 20 + 60; // 60-80%
      particle.style.backgroundColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
      
      // Add to container
      container.appendChild(particle);
      
      // Animate and remove
      setTimeout(() => {
        particle.style.opacity = '0';
        particle.style.transform = `translate(${(Math.random() - 0.5) * 20}px, ${(Math.random() - 0.5) * 20}px) scale(0)`;
        
        setTimeout(() => {
          if (container.contains(particle)) {
            container.removeChild(particle);
          }
        }, 600);
      }, 50);
    };
    
    container.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  return (
    <div ref={containerRef} className="glitter-container relative">
      {children}
    </div>
  );
};

export default GlitterEffect;
