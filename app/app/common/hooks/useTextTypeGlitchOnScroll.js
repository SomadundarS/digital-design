'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useTextTypeGlitchOnScroll(ref, options = {}) {
  const {
    start = 'top 85%',
    once = false,
    typing = false,
    typeDuration = 0.04,
    typeStagger = 0.035,
    glitchDuration = 0.08,
  } = options;

  useEffect(() => {
    const el = ref?.current;
    if (!el || typeof window === 'undefined') return;

    const chars = el.querySelectorAll('[data-text-type="char"]');
    const original = el.querySelector('.text-glitch__original');

    if (!original) return;
    if (typing && chars.length === 0) return;

    const play = () => {
      gsap.set(original, { x: 0, skewX: 0, scaleX: 1, scaleY: 1 });
      if (typing && chars.length) gsap.set(chars, { opacity: 0 });

      const tl = gsap.timeline();

      if (typing && chars.length > 0) {
        tl.to(chars, { opacity: 1, duration: typeDuration, stagger: typeStagger, ease: 'power2.out' });
      }

      tl.to(original, {
        x: -4,
        skewX: 3,
        scaleX: 1.02,
        duration: glitchDuration,
        ease: 'power2.inOut',
      })
        .to(original, {
          x: 3,
          skewX: -2,
          scaleX: 0.98,
          duration: glitchDuration,
          ease: 'power2.inOut',
        })
        .to(original, {
          x: 0,
          skewX: 0,
          scaleX: 1,
          scaleY: 1,
          duration: glitchDuration,
          ease: 'power2.out',
        });
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      scroller: document.body,
      onEnter: play,
      onEnterBack: once ? undefined : play,
    });

    ScrollTrigger.refresh();
    // If footer/bottom content is already in view when triggers mount, onEnter won't fire
    if (st.progress > 0) play();

    return () => {
      st.kill();
      ScrollTrigger.getAll().forEach((t) => t.trigger === el && t.kill());
    };
  }, [ref, start, once, typing, typeDuration, typeStagger, glitchDuration]);
}
