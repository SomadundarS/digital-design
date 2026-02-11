import { TextGlitch } from "@/app/common/components/TextGlitch"
import { TextBlink } from "@/app/common/components/TextBlink"
import { TextType } from "@/app/common/components/TextType"
import { Tickets } from "./Tickets"

export const GetTickets = () => {
    return (
        <section className="w-full px-8 mx-auto py-15">
            <div className="text-[7.563rem] uppercase font-semibold tracking-[-.015em] text-center text-[#201a39]">
                <TextGlitch typing>Get Tickets</TextGlitch>
            </div>
            <div className="flex justify-center items-center w-full pt-25">
                <div className="w-[40%] text-[#201a39]">
                    <TextBlink
                        lines={[
                            "Get your Experience Pass to access conferences and networking",
                            "opportunities, or take advantage of the option that also includes a",
                            "workshop of your choice, or upgrade to the Business Pass for an",
                            "exclusive experience, which includes access to the Business",
                            "Lounge, private dinner with the speakers, front-row seating and",
                            "much more.",
                        ]}
                        scrollOptions={{ fadeIn: true, lineDelay: 0.02, fadeDuration: 0.12, duration: 0.02 }}
                    />
                </div>
            </div>
            <div className="pt-20 font-mono uppercase text-sm text-[#201a39] w-[15%] leading-4">
                <TextType lines={["Students' special rates", "please write to:", "palermo@ddd.it"]} />
            </div>
            <div className="pt-10">
                <Tickets />
            </div>
        </section>
    )
} 