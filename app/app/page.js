
import { ScrollHeader } from "./common/components/ScrollHeader";
import { HeroBanner } from "./pages/home/components/HeroBanner";
import { MeetHeadlines } from "./pages/home/components/MeetHeadlines";
import { Explore } from "./pages/home/components/Explore";
import { Topics } from "./pages/home/components/Topics";
import { GetTickets } from "./pages/home/components/GetTickets";
import { Partner } from "./pages/home/components/Partner";
import { Questions } from "./pages/home/components/Questions";
import { Footer } from "./common/components/Footer";


export default function Home() {
  return (
    <div className="flex flex-col">
      <ScrollHeader />
      <HeroBanner />
      <MeetHeadlines />
      <Explore/>
      <Topics/>
      <GetTickets/>
      <Partner/>
      <Questions/>
      <Footer/>
    </div>
  );
}
