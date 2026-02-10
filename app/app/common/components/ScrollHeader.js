'use client';

import { useState, useEffect } from 'react';
import { Header } from './Header';

const SCROLL_THRESHOLD = 60;
const TOP_THRESHOLD = 10;

export function ScrollHeader() {
  const [isHidden, setIsHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY ?? window.pageYOffset;
        if (y <= TOP_THRESHOLD) {
          setIsHidden(false);
        } else if (y > lastY && y > SCROLL_THRESHOLD) {
          setIsHidden(true);
        } else if (y < lastY) {
          setIsHidden(false);
        }
        setLastY(y);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastY]);

  const atTop = lastY <= TOP_THRESHOLD;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-10000  transition-transform duration-300 ease-out ${!atTop ? 'backdrop-blur-[32px] bg-[#19182366]' : ''}`}
      style={{
        transform: isHidden ? 'translateY(-100%)' : 'translateY(0)',
      }}
    >
      <Header />
    </div>
  );
}
