import { AnimateButton } from "@/app/common/components/AnimateButton"
import { TextGlitch } from "@/app/common/components/TextGlitch"
import { TextBlink } from "@/app/common/components/TextBlink"

export const Questions = () => {
    return (
        <section className="bg-[#eeedef] w-full">
            <div className="py-20 mx-auto px-8 w-full">
                <div className="text-[6rem] text-[#201a39] font-semibold leading-22 uppercase">
                    <TextGlitch typing>Got</TextGlitch><br />
                    <TextGlitch typing>questions?</TextGlitch>
                </div>
                <div className="flex pt-10 w-full">
                    <div className="w-[40%] " />
                    <div className="w-[60%] flex items-center">
                        <div className="w-[50%]">
                                <div className="text-[#201a39] font-medium text-base leading-6">
                                    <TextBlink
                                        lines={[
                                            "Don't hesitate to reach out to us on WhatsApp! Our team is",
                                            "always here to assist you with any questions or concerns you",
                                            "may have. We're just a message away!",
                                        ]}
                                        scrollOptions={{ fadeIn: true, lineDelay: 0.02, fadeDuration: 0.12, duration: 0.02 }}
                                    />
                                </div>
                        </div>
                        <div className="w-[50%] pt-50 flex gap-5 justify-end">
                            <AnimateButton className="gap-5! py-3! bg-[#201a39]/15! " >
                                Email us
                            </AnimateButton>
                            <AnimateButton className="gap-5! py-3!">
                                WhatsApp
                            </AnimateButton>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}