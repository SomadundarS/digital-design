import { ScrollHeader } from "./common/components/ScrollHeader";
import { HeroBanner } from "./pages/home/components/HeroBanner";
import { MeetHeadlines } from "./pages/home/MeetHeadlines";

export default function Home() {
  return (
    <div className="flex flex-col">
      <ScrollHeader />
      <HeroBanner />
      <MeetHeadlines />
    </div>
  );
}
