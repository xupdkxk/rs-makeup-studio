import { About, BookingCTA, Course, Footer, Hero, Process, Services, Testimonials } from "@/components/Sections";
import { FAQ } from "@/components/FAQ";
import { Header } from "@/components/Header";
import { Portfolio } from "@/components/Portfolio";
import { RevealObserver } from "@/components/RevealObserver";
import { siteContent } from "@/data/siteContent";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">跳至主要內容</a>
      <Header />
      <main id="main"><Hero /><About /><Services /><Course /><Portfolio /><Process /><FAQ /><Testimonials /><BookingCTA /></main>
      <Footer />
      <a href={siteContent.links.line} target="_blank" rel="noreferrer" className="mobile-booking" aria-label="前往 LINE 預約諮詢">LINE 預約諮詢</a>
      <RevealObserver />
    </>
  );
}
