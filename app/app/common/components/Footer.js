import { AnimateButton } from "./AnimateButton"
import { TextGlitch } from "./TextGlitch"

export const Footer = () => {
    return (
        <footer className="w-full bg-[#201a39]  h-screen">
            <div className="py-7 px-8 mx-auto flex justify-between flex-col h-full w-full">
                <div className="flex flex-col w-full">
                    <div className="flex justify-between uppercase text-xs font-mono text-white items-center">
                        <div>
                            Follow us
                        </div>
                        <AnimateButton className="bg-transparent! text-white! py-0! text-xs! px-0! border-b leading-3! rounded-none! " showDots={false}>
                            Facebook
                        </AnimateButton>
                        <AnimateButton className="bg-transparent! text-white! py-0! text-xs! px-0! border-b leading-3! rounded-none! " showDots={false}>
                            Instagram
                        </AnimateButton>
                        <AnimateButton className="bg-transparent! text-white! py-0! text-xs! px-0! border-b leading-3! rounded-none! " showDots={false}>
                            Twitter
                        </AnimateButton>
                        <AnimateButton className="bg-transparent! text-white! py-0! text-xs! px-0! border-b leading-3! rounded-none! " showDots={false}>
                            LinkedIn
                        </AnimateButton>
                    </div>
                    <div className="flex flex-wrap items-start pt-20 gap-10">
                        <div className="text-white w-[calc(30%-1.25rem)]">
                            Join our DDD newsletter to stay updated!
                            By subscribing, you'll receive exclusive promotions on tickets, the
                            latest news, and invites to special events.
                        </div>
                        <div className="w-[calc(70%-1.25rem)] flex flex-col ">
                            <div className="text-[#ffffff99] text-[4.3rem] uppercase font-semibold leading-18">
                                <TextGlitch typing>Don't miss</TextGlitch><br />
                                <TextGlitch typing className="ml-14">anything</TextGlitch><br />
                                <TextGlitch typing ><span className="text-white">subscribe</span> to</TextGlitch><br />
                                <TextGlitch typing>our newsletter</TextGlitch>
                            </div>
                            <div className="pt-20">
                                <AnimateButton className="gap-7! bg-white! py-3! text-xs! ">
                                    Join the family
                                </AnimateButton>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full flex justify-between items-center">
                    <div className="text-white font-mono uppercase text-xs">
                        Local Partner
                    </div>
                    <div className="flex gap-5">
                        <div className="text-white text-xs font-medium cursor-pointer">
                            Privacy policy
                        </div>
                        <div className="text-white text-xs font-medium cursor-pointer">
                            Cookies policy
                        </div>
                        <div className="text-white text-xs font-medium cursor-pointer">
                            Terms & Conditions
                        </div>
                    </div>
                    <div className="text-white text-xs font-medium cursor-pointer">
                        Credits
                    </div>
                </div>
            </div>
        </footer>
    )
}
