'use client';

import { TextBlink } from '@/app/common/components/TextBlink';
import { TextGlitch } from '@/app/common/components/TextGlitch';
import { TextType } from '@/app/common/components/TextType';
import { useRef, useEffect, useState } from 'react';

const TOPIC_LINES = [
    { text: 'Design / Responsive Design / Design Thinking / Metaverse / Brand Identity / Product DesignDesign / Responsive Design / Design Thinking / Metaverse / Brand Identity / Product Design/Design / Responsive Design / Design Thinking / Metaverse / Brand Identity / Product Design/Design / Responsive Design / Design Thinking / Metaverse / Brand Identity / Product Design', speed: 7 },
    { text: 'Marketing Strategy / UI/UX / Digital Marketing / Creative Coding / Web Design / TypographyMarketing Strategy / UI/UX / Digital Marketing / Creative Coding / Web Design / Typography/Marketing Strategy / UI/UX / Digital Marketing / Creative Coding / Web Design / Typography/Marketing Strategy / UI/UX / Digital Marketing / Creative Coding / Web Design / Typography', speed: 10 },
    { text: 'Motion Animation / Service Design / Sound Design / Graphic Design / Experience Design / InnovationMotion Animation / Service Design / Sound Design / Graphic Design / Experience Design / Innovation/Motion Animation / Service Design / Sound Design / Graphic Design / Experience Design / Innovation/Motion Animation / Service Design / Sound Design / Graphic Design / Experience Design / Innovation', speed: 7 },
];

const SPLIT = ' / ';

const TOPIC_FOOTER_LABELS = ['Topics', 'Highlight','Topics', 'Highlight','Topics', 'Highlight'];

function TopicSegments({ lineText, baseClass, onHover }) {
    const segments = lineText.split(SPLIT).filter(Boolean);
    return (
        <>
            {segments.map((segment, j) => (
                <span key={j}>
                    {j > 0 && <span data-topic-sep className={`${baseClass} transition-opacity duration-300 ease-in-out`}>{SPLIT}</span>}
                    <span
                        data-topic-segment={segment}
                        className={`${baseClass} transition-opacity duration-300 ease-in-out cursor-default`}
                        // onMouseEnter={() => onHover?.(segment)}
                        // onMouseLeave={() => onHover?.(null)}
                    >
                        {segment}
                    </span>
                </span>
            ))}
        </>
    );
}

function MarqueeRow({ line, baseClass, onHover, trackRef, unitRef, isVisible }) {
    return (
        <div className="overflow-hidden min-h-[2.5rem] [contain:paint]">
            <div
                ref={trackRef}
                className="flex flex-nowrap shrink-0 items-center leading-15"
                style={{
                    willChange: isVisible ? 'transform' : 'auto',
                    backfaceVisibility: 'hidden',
                }}
            >
                <div ref={unitRef} className="marquee-unit shrink-0 pr-12 whitespace-nowrap">
                    <TopicSegments lineText={line.text} baseClass={baseClass} onHover={onHover} />
                </div>
                <div className="marquee-unit shrink-0 pr-12 whitespace-nowrap" aria-hidden="true">
                    <TopicSegments lineText={line.text} baseClass={baseClass} onHover={onHover} />
                </div>
            </div>
        </div>
    );
}

export const Topics = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(true);
    const trackRefs = useRef([]);
    const unitRefs = useRef([]);
    const startRef = useRef(null);
    const rafRef = useRef(null);
    const baseClass = 'text-[#615d73] font-semibold text-[3.938rem] tracking-tight whitespace-nowrap';

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const obs = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { threshold: 0.05, rootMargin: '50px' }
        );
        obs.observe(section);
        return () => obs.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        const tracks = trackRefs.current.filter(Boolean);
        const units = unitRefs.current.filter(Boolean);
        if (tracks.length === 0 || units.length === 0) return;

        const durations = TOPIC_LINES.map((l) => l.speed * 8000);
        const widths = [0, 0, 0];

        const tick = (timestamp) => {
            if (!startRef.current) startRef.current = timestamp;
            const elapsed = timestamp - startRef.current;

            for (let i = 0; i < tracks.length; i++) {
                if (units[i] && widths[i] <= 0) widths[i] = units[i].offsetWidth;
                const progress = (elapsed / durations[i]) % 1;
                const x = -progress * widths[i];
                tracks[i].style.transform = `translate3d(${x}px, 0, 0)`;
            }

            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [isVisible]);

    // Hover: dim other segments, highlight hovered one
    // const handleHover = (segment) => {
    //     const section = sectionRef.current;
    //     if (!section) return;
    //     const segments = section.querySelectorAll('[data-topic-segment]');
    //     const seps = section.querySelectorAll('[data-topic-sep]');
    //     if (segment === null) {
    //         segments.forEach((el) => { el.style.opacity = '1'; });
    //         seps.forEach((el) => { el.style.opacity = '1'; });
    //     } else {
    //         segments.forEach((el) => {
    //             el.style.opacity = el.getAttribute('data-topic-segment') === segment ? '1' : '0.25';
    //         });
    //         seps.forEach((el) => { el.style.opacity = '0.25'; });
    //     }
    // };

    return (
        <section ref={sectionRef} className="bg-[#201a39] relative w-full overflow-x-hidden py-16">
            <div className='px-5 mx-auto w-full'>
                <div className='text-white text-[7rem] w-[50%] text-end pb-15 uppercase font-semibold tracking-[-.015em]'>
                    <TextGlitch typing>Topics</TextGlitch>
                </div>
                <div className='w-full flex pb-30'>
                    <div className='w-[30%]'>
                        <div className='text-white w-[50%] leading-4 uppercase font-mono text-sm'>
                            <TextType lines={["Join the conversation", "where digital design fuels", "global change."]} />
                        </div>
                    </div>
                    <div className='w-[70%]'>
                        <div className='text-white w-[45%]'>
                            <TextBlink
                                lines={[
                                    "Digital design represents the cutting edge of the design industry,",
                                    "playing an ever-growing and crucial role in the commercial success",
                                    "of products and services across all industries today.",
                                ]}
                                scrollOptions={{ fadeIn: true, lineDelay: 0.02, fadeDuration: 0.12, duration: 0.02 }}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col">
                {TOPIC_LINES.map((line, i) => (
                    <MarqueeRow
                        key={i}
                        line={line}
                        baseClass={baseClass}
                        onHover={undefined}
                        trackRef={(el) => { trackRefs.current[i] = el; }}
                        unitRef={(el) => { unitRefs.current[i] = el; }}
                        isVisible={isVisible}
                    />
                ))}
            </div>
            <div className="absolute text-white bottom-5 px-5 w-full">
              <div className="flex justify-between items-center w-full gap-4">
                <TextType
                  words={TOPIC_FOOTER_LABELS}
                  className="text-white uppercase font-mono text-xs w-full"
                  scrollOptions={{ start: 'top 90%', lineDelay: 0.35, stagger: 0.06, duration: 0.06 }}
                />
              </div>
            </div>
        </section>
    );
};
