'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const THUNDER_GLOW = '0 0 8px rgba(253,216,41,1), 0 0 16px rgba(253,216,41,0.9), 0 0 32px rgba(253,216,41,0.8), 0 0 48px rgba(253,216,41,0.6)';


export function useTextBlinkOnScroll(ref, options = {}) {
  const {
    start = 'top 85%',
    once = false,
    duration = 0.04,
    minOpacity = 0.3,
    thunder = true,
    sequential = false,
    lineDelay = 0.05,
    fadeIn = false,
    fadeDuration = 0.4,
  } = options;

  useEffect(() => {
    const el = ref?.current;
    if (!el || typeof window === 'undefined') return;

    const runBlink = () => {
      const tl = gsap.timeline();

      const blinkOne = (target) => {
        tl.to(target, { opacity: minOpacity, duration, ease: 'power2.inOut' });
        if (thunder) {
          tl.to(target, {
            opacity: 1,
            textShadow: THUNDER_GLOW,
            filter: 'brightness(1.4)',
            duration: duration * 0.8,
            ease: 'power2.out',
          });
          tl.to(target, {
            textShadow: 'none',
            filter: 'brightness(1)',
            duration: duration * 2,
            ease: 'power2.out',
          });
        } else {
          tl.to(target, { opacity: 1, duration, ease: 'power2.out' });
        }
      };

      if (sequential) {
        const lines = el.querySelectorAll('[data-text-blink-line]');
        if (fadeIn && lines.length) gsap.set(lines, { opacity: 0 });
        lines.forEach((line, i) => {
          if (i > 0) tl.to({}, { duration: lineDelay });
          if (fadeIn) tl.to(line, { opacity: 1, duration: fadeDuration, ease: 'power2.out' });
          blinkOne(line);
        });
      } else {
        if (fadeIn) gsap.set(el, { opacity: 0 });
        if (fadeIn) tl.to(el, { opacity: 1, duration: fadeDuration, ease: 'power2.out' });
        blinkOne(el);
      }
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      onEnter: runBlink,
      onEnterBack: once ? undefined : runBlink,
    });

    ScrollTrigger.refresh();

    return () => {
      st.kill();
      ScrollTrigger.getAll().forEach((t) => t.trigger === el && t.kill());
    };
  }, [ref, start, once, duration, minOpacity, thunder, sequential, lineDelay, fadeIn, fadeDuration]);
}
