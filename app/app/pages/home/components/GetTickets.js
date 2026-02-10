import { Tickets } from "./Tickets"

export const GetTickets = () => {
    return (
        <section className="w-full px-8 mx-auto py-15">
            <div className="text-[7.563rem] uppercase font-semibold tracking-[-.015em] text-center text-[#201a39]">
                Get Tickets
            </div>
            <div className="flex justify-center items-center w-full pt-25">
                <div className="w-[30%] text-[#201a39]">
                    Get your Experience Pass to access conferences and networking
                    opportunities, or take advantage of the option that also includes a
                    workshop of your choice, or upgrade to the Business Pass for an
                    exclusive experience, which includes access to the Business
                    Lounge, private dinner with the speakers, front-row seating and
                    much more.
                </div>
            </div>
            <div className="pt-20 font-mono uppercase text-sm text-[#201a39] w-[15%] leading-4">
                Students' special rates
                please write to: palermo@ddd.it
            </div>
            <div className="pt-10">
                <Tickets/>
            </div>
        </section>
    )
} 