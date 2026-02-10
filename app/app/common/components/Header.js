import { AnimateButton } from "./AnimateButton"

export const Header = () => {
    return (

        <div className="left-0 right-0  py-2 z-10000 w-full">
            <div className="flex justify-between bg-transparent items-center w-full px-10 mx-auto  ">
                <div className="flex gap-26 items-center">
                    <div className="">
                        <img src="/images/golden-sparrow-logo-only.png" alt="logo" className="object-contain w-full h-18" />
                    </div>
                    <div className="flex flex-col leading-0">
                        <div className="font-mono uppercase text-base text-white">
                            Palermo
                        </div>
                        <div className="font-mono uppercase text-base text-white">
                            27–28 June 2025
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-15 ">
                    {['Program', 'Event Hub', 'Schedule', 'Become a Partner'].map((item) => (
                        <div key={item} className="text-white cursor-pointer text-base font-medium">
                            {item}
                        </div>
                    ))}
                    <AnimateButton>
                        <div className="text-[#201a39] font-medium text-xs! gap-5  uppercase ">
                            Get tickets
                        </div>
                    </AnimateButton>
                </div>
            </div>
        </div>

    )
}