'use client';

import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimateButton } from '@/app/common/components/AnimateButton';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const PROFILES = [
    { id: 1, name: 'David Carson', label: 'TAL DESIGNER', number: '0.10', image: '/images/profile.jpg' },
    { id: 2, name: 'Betty Zhiqin Lu', label: 'TAL DESIGNER', number: '0.10', image: '/images/profile-2.jpg' },
    { id: 3, name: 'Ash Thorp', label: 'TAL DESIGNER', number: '0.10', image: '/images/profile-3.jpg' },
    { id: 4, name: 'Dust LeBlanc', label: 'TAL DESIGNER', number: '0.10', image: '/images/profile-4.jpg' },
    { id: 5, name: 'Dot Lung', label: 'TAL DESIGNER', number: '0.10', image: '/images/profile-5.jpg' },
    { id: 6, name: 'Ferdi Alici', label: 'TAL DESIGNER', number: '0.10', image: '/images/profile.jpg' },
];

export const Profiles = () => {
    const [hoveredId, setHoveredId] = useState(null);
    const activeProfile = hoveredId ? PROFILES.find((p) => p.id === hoveredId) : null;
    const sectionRef = useRef(null);
    const imageWrapRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        const imageWrap = imageWrapRef.current;
        if (!section || !imageWrap) return;

        gsap.set(imageWrap, { y: 0, force3D: true });

        const tween = gsap.to(imageWrap, {
            y: 150,
            ease: 'none',
            scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
                invalidateOnRefresh: true,
            },
        });

        ScrollTrigger.refresh();

        return () => {
            tween.kill();
            ScrollTrigger.getAll().forEach((t) => t.trigger === section && t.kill());
        };
    }, []);

    return (
        <div>
            <div ref={sectionRef} className="w-full flex pt-20 ">
                <div className="flex-1 flex flex-col">
                    {PROFILES.map((profile) => {
                        const isActive = hoveredId === profile.id;
                        return (
                            <div
                                key={profile.id}
                                className="flex items-center l group"
                                onMouseEnter={() => setHoveredId(profile.id)}
                                onMouseLeave={() => setHoveredId(null)}
                            >
                                <div className='w-[20%]'>
                                    <div className="hidden group-hover:flex 
                                 flex-col text-[0.65rem] uppercase tracking-wider text-[#999]">
                                        <span>{profile.label}</span>
                                        <span>{profile.number}</span>
                                    </div>
                                </div>
                                <div
                                    className={`text-[5.063rem] cursor-pointer leading-22 w-[60%] font-semibold tracking-[-.015em] uppercase transition-all duration-300 ease-in-out ${isActive
                                        ? 'opacity-100 text-[#201a39] translate-x-8'
                                        : 'opacity-[0.35] text-[#171717] translate-x-0'
                                        }`}
                                >
                                    {profile.name.toUpperCase()}
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="w-[25%] flex-shrink-0 flex items-start justify-end overflow-visible">
                    <div
                        ref={imageWrapRef}
                        className="w-full  aspect-3/4 h-[30rem]  overflow-hidden will-change-transform"
                    >
                        {activeProfile ? (
                            <img
                                src={activeProfile.image}
                                alt={activeProfile.name}
                                className="w-full h-full object-cover grayscale"
                            />
                        ) : null}
                    </div>
                </div>
            </div>
            <div className='flex w-full pt-20'>
               <div className='w-[15%]'/>
               <div>
                <AnimateButton className='bg-[#d0cfd4]! pl-5! gap-7! text-xs! py-3!'>
                View all speakers 
                </AnimateButton>
               </div>
            </div> 
        </div>
    );
};
