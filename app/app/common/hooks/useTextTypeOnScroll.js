'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}
  
export function useTextTypeOnScroll(ref, options = {}) {
  const {
    start = 'top 85%',
    once = false,
    duration = 0.04,
    stagger = 0.035,
    lineDelay = 0.15,
    ease = 'power2.out',
    sequential = false,
    showCursor = true,
  } = options;

  useEffect(() => {
    const el = ref?.current;
    if (!el || typeof window === 'undefined') return;

    const cursors = el.querySelectorAll('[data-text-type="cursor"]');
    const allChars = el.querySelectorAll('[data-text-type="char"]');
    if (allChars.length === 0) return;

    const reset = () => {
      gsap.set(allChars, { opacity: 0 });
      if (showCursor && cursors.length) gsap.set(cursors, { opacity: 0 });
    };

    const play = () => {
      reset();
      if (showCursor && cursors.length) gsap.set(cursors[0], { opacity: 1 });

      const tl = gsap.timeline({ paused: true });

      if (sequential && cursors.length > 0) {
        const lineGroups = {};
        allChars.forEach((ch) => {
          const lineIdx = ch.getAttribute('data-line') ?? '0';
          if (!lineGroups[lineIdx]) lineGroups[lineIdx] = [];
          lineGroups[lineIdx].push(ch);
        });
        const lineIndices = Object.keys(lineGroups).sort((a, b) => Number(a) - Number(b));

        lineIndices.forEach((lineIdx, i) => {
          const chars = lineGroups[lineIdx];
          const cursorForLine = cursors[i];
          if (i > 0 && cursorForLine) {
            tl.set(cursors[i - 1], { opacity: 0 });
            tl.set(cursorForLine, { opacity: 1 });
            tl.to({}, { duration: lineDelay });
          }
          tl.to(chars, { opacity: 1, duration, stagger, ease });
        });
        if (cursors.length) tl.call(() => gsap.set(cursors, { opacity: 0 }), undefined, '+=0.05');
      } else {
        tl.to(allChars, { opacity: 1, duration, stagger, ease });
        if (showCursor && cursors.length) tl.call(() => gsap.to(cursors[0], { opacity: 0, duration: 0.2 }), undefined, '+=0.05');
      }

      tl.play();
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      onEnter: play,
      onEnterBack: once ? undefined : play,
    });

    ScrollTrigger.refresh();

    return () => {
      st.kill();
      ScrollTrigger.getAll().forEach((t) => t.trigger === el && t.kill());
    };
  }, [ref, start, once, duration, stagger, lineDelay, ease, sequential, showCursor]);
}
