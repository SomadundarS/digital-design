import { ArrowRightIcon, BuildingIcon } from "@/app/icon/Icon"

export const EventCard = () => {
    return (
        <div className="flex w-fit h-20 rounded-[6px] overflow-hidden">
            <div className="w-20 flex items-center justify-center   bg-[#362b60]">
                <BuildingIcon className="text-[#4bdcd6]" width="2.4rem" height="2.4rem" />
            </div>
            <div className="bg-[#ffffff33] px-4 py-2 w-[16rem] h-full flex justify-between items-center">
                <div className="flex flex-col gap-3 ">
                    <div className="text-white text-xs font-semibold font-mono uppercase">
                        <div className="">
                            Next event: Milano
                        </div>
                        <div>
                            7-9  May 2026
                        </div>
                    </div>
                    <div className="text-white text-xs font-semibold font-mono uppercase">
                        Get tickets
                    </div>
                </div>
                <div>
                    <ArrowRightIcon className="text-white" width="1.5rem" height="1.5rem"/>
                </div>
            </div>
        </div>
    )
}