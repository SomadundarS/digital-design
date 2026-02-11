import { EventCard } from "./EventCard"
import { ScrollImages } from "./ScrollImages"
import { TextType } from "@/app/common/components/TextType"
import { TextGlitch } from "@/app/common/components/TextGlitch"
import { TextBlink } from "@/app/common/components/TextBlink"


export const HeroBanner = () => {
    return (
        <div className="w-full min-h-full bg-[linear-gradient(135deg,#ff7ac8_0%,#e44bd6_25%,#b84de3_50%,#7b4de3_75%,#4b5bdc_100%)]">
            <div className="w-full  min-h-full pb-20 flex flex-col pt-44">
                {/* top  */}
                <div className="w-full px-10 mx-auto flex items-center justify-between">
                    <div className="flex flex-col leading-27 relative z-0">
                        <div className="uppercase text-white text-[7rem] font-semibold">
                            <TextGlitch typing>Digital</TextGlitch>
                        </div>
                        <div className="uppercase ml-20 text-white text-[7rem] font-semibold">
                            <TextGlitch typing>Design</TextGlitch>
                        </div>
                        <div className="uppercase flex items-start text-white text-[7rem] font-semibold">
                            <TextGlitch typing>Days</TextGlitch>
                        </div>
                    </div>
                    <div className="text-base text-white w-[22%]">
                        <TextBlink
                            lines={[
                                "A live experience that brings together",
                                "professional designers, the brightest creative",
                                "minds in the industry, and the most innovative",
                                "brands."
                            ]}
                            scrollOptions={{ lineDelay: 0.06 }}
                        />
                    </div>
                </div>
                {/* center text  */}
                <div className="flex px-10 mx-auto items-center font-mono pt-16 font-medium text-white text-sm uppercase justify-between w-full">
                    <TextType
                        words={['Global', 'Center', 'of', 'Digital', 'Design', 'Community']}
                        scrollOptions={{ start: 'top 90%', lineDelay: 0.35, stagger: 0.06, duration: 0.06 }}
                    />
                </div>
                {/* Event card  */}
                <div className="flex px-10 mx-auto justify-between items-center pt-12 w-full">
                    <EventCard />
                    <div className="uppercase text-white text-[7.5rem] font-semibold">
                       <TextGlitch typing>Palermo</TextGlitch>
                    </div>
                </div>

                {/* animate text  */}
                <div className="flex px-10 mx-auto justify-between items-start w-full pt-20">
                    <div className="text-white font-mono uppercase leading-4 flex flex-col font-medium">
                        <TextType
                            lines={["Sicily!", "Here we come!"]}
                            scrollOptions={{ start: 'top 90%', lineDelay: 0.2 }}
                        />
                    </div>
                    <div className="w-[78%] flex flex-col">
                        <div className="text-white  w-full flex flex-col justify-end text-[1.6rem] font-semibold leading-4">
                            <span className="text-end ">DDDx is an itinerant event created as part of DDD’s mission,</span><br />
                            <span className="text-end ">organized to provide local communities, organizations, and professionals with the same</span><br />
                            <span className="text-end ">opportunities for inspiration, education, and networking just like the main DDD event in Milan.</span><br />
                        </div>
                        <div className="w-[35%] text-white text-base pt-20 ">
                            <TextBlink
                                lines={[
                                    "We foster cultural growth and authoritatively drive",
                                    "innovation and digital transformation across all",
                                    "sectors. DDD is more than just world-class talks:",
                                    "it's a moment to grow, share, and evolve – to get",
                                    "inspired and embrace opportunity"
                                ]}
                                scrollOptions={{ lineDelay: 0.08 }}
                            />
                        </div>
                        <div className="flex pt-20 ">
                            <div className="w-[35%]" />
                            <div className="w-[35%] text-base text-white font-medium ">
                                <TextBlink lines={["It allows you to engage with industry leaders for",
                                "what comes next in design, connect with brands",
                                "and future collaborators, and build meaningful",
                                "relationships. DDD is the event where the future",
                                "is built: we aren’t just talking about it, we are",
                                "actively designing and shaping it."
                                    ]}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                {/* Scroll image strip (same as reference: staggered, overlapping, GSAP scroll) */}
                  <div className="">
                    <ScrollImages />
                  </div>
            </div>
        </div>
    )
}