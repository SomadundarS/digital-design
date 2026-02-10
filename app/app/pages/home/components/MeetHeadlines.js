import { Profiles } from "./Profiles"


export const MeetHeadlines = () => {
    return (
        <div className="w-full px-5 mx-auto py-14">
            <div className="w-full flex justify-between items-center text-[6rem] text-[#201a39] uppercase font-semibold ">
                <div className="">
                    Meet our
                </div>
                <div>
                    headliners
                </div>
            </div>
            <div className="w-full flex justify-between gap-5 pt-26 items-start">
                <div className="w-[20%] " />
                <div className="w-[50%]">
                    <p className="w-[68%] text-base font-medium">
                        Enjoy 18 exclusive and inspirational talks and keynotes by
                        world-renowned creative leaders and business visionaries, which
                        will enlighten us on key and trending topics such as Artificial
                        Intelligence, Digital Marketing, UX/UI, Branding Strategy, 3D Motion
                        and Animation, Web 3.0, Immersive Experiences, Business for
                        creatives and much more.
                    </p>
                </div>
                <div className="w-[30%] flex flex-col font-mono text-sm leading-4 justify-center items-center  font-medium uppercase" >
                    <span>Be inspired by the<br /> world's most creative<br /> and influential minds.</span>
                </div>
            </div>
            <div>
                <Profiles />
            </div>
        </div>
    )
}