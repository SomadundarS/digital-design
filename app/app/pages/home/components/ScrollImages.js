'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const CARDS = [
  { id: 1, src: '/images/test.jpg', alt: 'scroll-image-1', margin: 'mt-0' },
  { id: 2, src: '/images/test.jpg', alt: 'scroll-image-2', margin: 'mt-50' },
  { id: 3, src: '/images/test.jpg', alt: 'scroll-image-3', margin: 'mt-100' },
  { id: 4, src: '/images/test.jpg', alt: 'scroll-image-4', margin: 'mt-150' },
  { id: 5, src: '/images/test.jpg', alt: 'scroll-image-5', margin: 'mt-200' },
];

export const ScrollImages = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const imagesRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const images = imagesRef.current.filter(Boolean);
    if (!section || !track) return;

    gsap.set(track, { xPercent: 0 });

    const PAD_PX = 24;

    const scrollMove = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.2,
      onUpdate: (self) => {
        if (typeof window === 'undefined') return;
        const vw = window.innerWidth;
        const firstCard = track.children[0];
        const lastCard = track.children[track.children.length - 1];
        const firstW = firstCard ? firstCard.offsetWidth : 400;
        const lastW = lastCard ? lastCard.offsetWidth : 400;
        const startX = vw / 2 - PAD_PX - firstW / 2;
        const lastCenterFromTrack = lastCard ? lastCard.offsetLeft + lastW / 2 : track.offsetWidth - lastW / 2;
        const endX = vw / 2 - lastCenterFromTrack;
        const progress = self.progress;
        gsap.set(track, { x: startX + (endX - startX) * progress });
      },
    });

    if (images.length) {
      gsap.fromTo(
        images,
        { opacity: 0, x: -80 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      scrollMove.kill();
      ScrollTrigger.getAll().forEach((t) => t.trigger === section && t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full -mt-[20rem] overflow-hidden" style={{ minHeight: '110vh' }}>
      <div
        ref={trackRef}
        className="relative flex items-center gap-5 w-max my-0"
        style={{ willChange: 'transform', marginLeft: 0, paddingLeft: '1.5rem' }}
      >
        {CARDS.map((card, i) => (
          <div
            key={card.id}
            ref={(el) => { imagesRef.current[i] = el; }}
            className={`w-98 min-w-[16rem] h-125 shrink-0 ${card.margin}`}
          >
            <img src={card.src} alt={card.alt} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
};
