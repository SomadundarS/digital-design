import { TabsButton } from "./TabsButton"
import { TicketCard } from "./TicketCard"

export const Tickets = () => {
    return(
        <div className="w-full flex flex-col ">
           <div className="flex gap-1">
           <TabsButton label="Single" hoverLabel="Single"/>
           <TabsButton label="Bundle / Discount" hoverLabel="Bundle / Discount"/>
           <TabsButton label="Daily" hoverLabel="Daily"/>
           </div>
           <div className="flex flex-wrap w-full gap-5 items-stretch pt-10 ">
             <div className="w-[calc(33.33%-1.25rem)]  ">
             <TicketCard/>
             </div>
             <div className="w-[calc(33.33%-1.25rem)]  ">
             <TicketCard/>
             </div>
             <div className="w-[calc(33.33%-1.25rem)]  ">
             <TicketCard/>
             </div>
           </div>
        </div>
    )
}