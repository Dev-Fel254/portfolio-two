"use client";

import React, { useEffect, useState } from 'react';
import CustomCursor from './CustomCursor';
import RocketAnimation from './RocketAnimation';
import GlitterEffect from './GlitterEffect';

interface EffectsProviderProps {
  children: React.ReactNode;
}

const EffectsProvider: React.FC<EffectsProviderProps> = ({ children }) => {
  const [showRocket, setShowRocket] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
    
    // Add cursor-none class to html element to hide the default cursor
    document.documentElement.classList.add('cursor-none');
    
    // Handle page reload/navigation
    const handleBeforeUnload = () => {
      setShowRocket(true);
      setShowContent(false);
    };
    
    const timer = setTimeout(() => {
      setShowRocket(false);
      handleRocketAnimationComplete();
    }, 1250);
    
    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      document.documentElement.classList.remove('cursor-none');
      window.removeEventListener('beforeunload', handleBeforeUnload);
      clearTimeout(timer);
    };
  }, []);
  
  const handleRocketAnimationComplete = () => {
    setShowRocket(false);
    setShowContent(true);
  };
  
  if (!isMounted) return null;
  
  return (
    <>
      {showRocket && <RocketAnimation onAnimationComplete={handleRocketAnimationComplete} />}
      {showContent && (
        <>
          <CustomCursor />
          <GlitterEffect>{children}</GlitterEffect>
        </>
      )}
    </>
  );
};

export default EffectsProvider;
