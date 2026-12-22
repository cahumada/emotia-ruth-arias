import "./home.css";
import { ClosingSection } from "@/features/home/ClosingSection";
import { HomeIntro } from "@/features/home/HomeIntro";
import { HomeRest } from "@/features/home/HomeRest";
import { SiteFooter } from "@/features/home/SiteFooter";
import { SiteHeader } from "@/features/home/SiteHeader";
import { homeChrome } from "@/features/home/messages";
import { homeIds } from "@/features/home/home-ids";
import { dmSans } from "@/lib/fonts";

export function HomePage() {
  return (
    <div className={`home ${dmSans.variable}`}>
      <a className="skip" href={`#${homeIds.inicio}`}>
        {homeChrome.skip}
      </a>
      <SiteHeader />
      <main id={homeIds.inicio}>
        <HomeIntro />
        <HomeRest />
      </main>
      <ClosingSection />
      <SiteFooter />
    </div>
  );
}
