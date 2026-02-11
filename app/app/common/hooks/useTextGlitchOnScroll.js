'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Hook: Triggers a text glitch animation when the element scrolls into view.
 * @param {React.RefObject} ref - Ref to the glitch container (must have .text-glitch__original and .text-glitch__layer children)
 * @param {Object} options - ScrollTrigger options
 * @param {string} [options.start='top 80%'] - ScrollTrigger start
 * @param {string} [options.end='top 50%'] - ScrollTrigger end (scrub range)
 * @param {boolean} [options.once=true] - Run glitch only once (toggleActions) or every scroll
 * @param {number} [options.duration=0.15] - Glitch flicker duration per phase
 */
export function useTextGlitchOnScroll(ref, options = {}) {
  const {
    start = 'top 80%',
    end = 'top 50%',
    once = true,
    duration = 0.15,
  } = options;

  useEffect(() => {
    const el = ref?.current;
    if (!el || typeof window === 'undefined') return;

    const original = el.querySelector('.text-glitch__original');
    const layers = el.querySelectorAll('.text-glitch__layer');

    if (!original || layers.length === 0) return;

    gsap.set(layers, { opacity: 0, x: 0, skewX: 0 });

    const runGlitch = () => {
      const tl = gsap.timeline();

      tl.set(layers, { opacity: 1 })
        .to(layers, {
          x: (i) => (i === 0 ? -3 : 3),
          skewX: (i) => (i === 0 ? 2 : -2),
          duration: duration,
          ease: 'power2.inOut',
        })
        .to(layers, {
          x: (i) => (i === 0 ? 2 : -2),
          skewX: (i) => (i === 0 ? -1 : 1),
          duration: duration,
          ease: 'power2.inOut',
        })
        .to(layers, {
          x: 0,
          skewX: 0,
          opacity: 0,
          duration: duration,
          ease: 'power2.out',
        });
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      end,
      onEnter: runGlitch,
      toggleActions: once ? 'play none none none' : 'play play play play',
    });

    ScrollTrigger.refresh();

    return () => {
      st.kill();
      ScrollTrigger.getAll().forEach((t) => t.trigger === el && t.kill());
    };
  }, [ref, start, end, once, duration]);
}
