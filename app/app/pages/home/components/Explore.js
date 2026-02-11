import { AnimateButton } from "@/app/common/components/AnimateButton";
import { TextGlitch } from "@/app/common/components/TextGlitch";
import { TextType } from "@/app/common/components/TextType";
import { TextBlink } from "@/app/common/components/TextBlink";

export const Explore = () => {
    return (
        <section className="relative w-full h-fit">
            <video className="w-full h-full object-cover grayscale" src="/videos/demo.webm" autoPlay muted loop />
            <div className="absolute inset-0 bg-[#201A39]/40 pointer-events-none" aria-hidden />
            <div className="absolute text-white py-10 z-100 flex flex-col px-6 top-0 w-full">
                <div className="flex flex-col gap-20">
                    <div className="text-[4.5rem] leading-17  uppercase font-semibold">
                        <TextGlitch typing>27—28 June</TextGlitch><br />
                        <TextGlitch typing>Cantieri</TextGlitch><br />
                        <TextGlitch typing>Culturali</TextGlitch><br />
                        <TextGlitch typing>alla Zisa</TextGlitch>
                    </div>
                    <div>
                        <AnimateButton className=" pl-6! gap-10! text-xs! py-3.5!">
                            Explore venue and features
                        </AnimateButton>
                    </div>
                </div>
                <div className="flex flex-col pt-40">
                    <div className="flex w-full gap-10">
                        <div className="w-[10%] " />
                        <div className="w-[15%] font-mono uppercase text-sm leading-4">
                            <TextType lines={["DDDx palermo", "the venue"]} />
                        </div>
                        <div className="w-[75%] flex flex-col gap-10">
                            <div className="w-[50%] text-base">
                                <TextBlink
                                    lines={[
                                        "We are meeting the needs of our community in central and",
                                        "southern Italy, which are numerous. We didn't choose Palermo by",
                                        "chance: Sicily is one of Italy's most beautiful regions, offering",
                                        "speakers and participants the chance to explore the colours,",
                                        "flavours and scents of a wonderful land.",
                                    ]}
                                    scrollOptions={{ fadeIn: true, lineDelay: 0.02, fadeDuration: 0.12, duration: 0.02 }}
                                />
                            </div>
                            <div className=" text-base flex justify-end w-full">
                                <div className="w-[50%] text-base">
                                    <TextBlink
                                        lines={[
                                            "A place of production of cultural value born from an experimental",
                                            "model of urban and human regeneration. 55,000 m2 of creativity",
                                            "and 32 active spaces make up a cultural system characterized by a",
                                            "high rate of hybridization between the different functions.",
                                        ]}
                                        scrollOptions={{ fadeIn: true, lineDelay: 0.02, fadeDuration: 0.12, duration: 0.02 }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
