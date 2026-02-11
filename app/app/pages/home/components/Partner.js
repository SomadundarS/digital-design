import { AnimateButton } from "@/app/common/components/AnimateButton"
import { CornerFrame } from "@/app/common/components/CornerFrame"
import { TextGlitch } from "@/app/common/components/TextGlitch"
import { TextType } from "@/app/common/components/TextType"
import { TextBlink } from "@/app/common/components/TextBlink"

export const Partner = () => {
    return (
        <section>
            <div className="max-auto w-full px-8 py-20">
                <div className="flex justify-between items-center">
                    <div className="text-[#201a39] text-[6rem] uppercase font-bold">
                        <TextGlitch typing>Become</TextGlitch>
                    </div>
                    <div className="text-[#201a39] text-[6rem] uppercase font-bold">
                        <TextGlitch typing>a partner</TextGlitch>
                    </div>
                </div>
                <div className="flex items-center justify-center w-full pt-20">
                    <div className="flex flex-col gap-20 w-[33%]">
                        <div className="text-[#201a39] font-medium text-base">
                            <TextBlink
                                lines={[
                                    "We are building with our Partners the future of innovation, driving",
                                    "cultural growth, authoritatively leading the way of digital revolution",
                                    "and innovation for all industries, to design together a better future.",
                                ]}
                                scrollOptions={{ fadeIn: true, lineDelay: 0.02, fadeDuration: 0.12, duration: 0.02 }}
                            />
                        </div>
                        <div>
                            <AnimateButton className="bg-[#201a39]/15! text-xs! px-6! py-3! gap-10!">
                                COntact us
                            </AnimateButton>
                        </div>
                    </div>
                </div>
                <div className="flex items-center w-full pt-20">
                    <div className="w-[20%]" />
                    <div className="w-[55%] text-[#201a39] text-[6rem] leading-24 uppercase font-bold tex">
                        <TextGlitch typing>Local</TextGlitch><br />
                        <TextGlitch typing>partner</TextGlitch>
                    </div>
                    <CornerFrame className="w-[25%] h-50">
                        <img src="/images/patner-5.png" alt="partner" className="w-50 h-full object-contain mix-blend-darken" />
                    </CornerFrame>
                </div>
                <div className="flex items-start w-full pt-24">
                    <div className="w-[30%]">
                        <div className="text-sm font-mono uppercase w-[34%] leading-4 text-[#201a39]">
                            <TextType lines={["The hub of", "professionals that", "accelerates your ideas."]} />
                        </div>
                    </div>
                    <div className="w-[70%]">
                        <div className="text-[#201a39] w-[50%] font-medium text-base leading-5.5 ">
                            <TextBlink
                                lines={[
                                    "We enhance the South as a protagonist of design and innovation, we",
                                    "believe in the strength of a territory rich in history, culture and creativity,",
                                    "a South capable of generating ideas and projects that bring real and",
                                    "lasting value. It is not just a physical place where designers, digital",
                                    "strategists, developers come together in a single collaborative fabric, it",
                                    "is the matrix in which projects intertwine and reach an unexpected",
                                    "intensity. Studio 151 is the generative space of a product that becomes",
                                    "future-proof thanks to design.",
                                ]}
                                scrollOptions={{ fadeIn: true, lineDelay: 0.02, fadeDuration: 0.12, duration: 0.02 }}
                            />
                        </div>
                    </div>
                </div>
                <div className="pt-30 w-full flex flex-col ">
                    <div className="text-[#201a39] font-medium text-sm font-mono uppercase ">
                       <TextType lines={["Patronages"]} />
                    </div>
                    <div className="flex items-center flex-wrap pt-20 ">
                        <CornerFrame className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showTopLeft={false} showBottomLeft={false} className="w-[25%]  h-50">
                            <img src="/images/patner-2.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showTopLeft={false} showBottomLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-3.jpg" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showTopLeft={false} showBottomLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-4.jpg" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showTopLeft={false} showTopRight={false} className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showBottomLeft={false} showTopRight={false} showTopLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showBottomLeft={false} showTopRight={false} showTopLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showBottomLeft={false} showTopRight={false} showTopLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                    </div>
                </div>

                <div className="pt-30 w-full flex flex-col ">
                    <div className="text-[#201a39] font-medium text-sm font-mono uppercase ">
                       <TextType lines={["Technical"]} />
                    </div>
                    <div className="flex items-center flex-wrap pt-20 ">
                        <CornerFrame className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showTopLeft={false} showBottomLeft={false} className="w-[25%]  h-50">
                            <img src="/images/patner-2.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showTopLeft={false} showBottomLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-3.jpg" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showTopLeft={false} showBottomLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-4.jpg" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showTopLeft={false} showTopRight={false} className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showBottomLeft={false} showTopRight={false} showTopLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showBottomLeft={false} showTopRight={false} showTopLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                        <CornerFrame showBottomLeft={false} showTopRight={false} showTopLeft={false} className="w-[25%] h-50">
                            <img src="/images/patner-5.png" alt="partner" className="w-50 h-full grayscale object-contain mix-blend-darken" />
                        </CornerFrame>
                    </div>
                </div>
            </div>
        </section>
    )
}