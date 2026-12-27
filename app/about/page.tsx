import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { CommitteeCarousel } from "@/components/committee-carousel";
import { SiteFrame } from "@/components/site-frame";
import { homeWorldStyles } from "@/components/home/home-world-styles";
import { pageStyles } from "@/components/site/page-styles";
import { PageHero } from "@/components/site/page-hero";
import { aboutStyles } from "@/components/about/about-styles";
import { reelStyles } from "@/components/about/reel-styles";
import { ReelRoom } from "@/components/about/reel-room";

export const metadata: Metadata = {
  title: "About us | Leicester ISoc",
  description: "The University of Leicester Islamic Society: the 2026/27 committee and a year of events on film.",
};


export default function About() {
  return (
    <SiteFrame active="about" flush>
      <div className="hx ab">
        <style>{homeWorldStyles + pageStyles + aboutStyles + reelStyles}</style>
        <PageHero
          first="About"
          second="us."
          lede="The University of Leicester Islamic Society is run by students, for Muslim students and anyone curious about Islam."
          photo={{ src: "/images/events/charity-week-dinner.jpg", alt: "ULISOC members celebrating together at a Charity Week dinner", caption: "Charity Week dinner" }}
        />

        <ReelRoom />

        <section className="wrap pz-sec cm" aria-labelledby="cm-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="cm-title">
              Meet the <span className="red">committee.</span>
            </h2>
            <p className="pz-intro">The students running ULISOC in 2026/27. Say salaam when you see them on campus.</p>
          </header>
          <div className="pz-body cm-frame" data-reveal>
            <div className="cm-card">
              <CommitteeCarousel />
            </div>
          </div>
        </section>
      </div>
    </SiteFrame>
  );
}
