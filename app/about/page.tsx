import {CommitteeCarousel} from "@/components/committee-carousel";
import {SiteFrame} from "@/components/site-frame";
import {aboutStyles} from "@/components/about/about-styles";
import {reelStyles} from "@/components/about/reel-styles";
import {ReelRoom} from "@/components/about/reel-room";

const star = "M50 0 L61.8 21.5 L85.4 14.6 L78.5 38.2 L100 50 L78.5 61.8 L85.4 85.4 L61.8 78.5 L50 100 L38.2 78.5 L14.6 85.4 L21.5 61.8 L0 50 L21.5 38.2 L14.6 14.6 L38.2 21.5 Z";

export default function About(){return <SiteFrame active="about" flush><div className="ab">
  <style>{aboutStyles+reelStyles}</style>

  <ReelRoom/>

  <section className="cm" aria-labelledby="cm-title">
    <div className="cm-bg" aria-hidden="true">
      <span className="cm-glow"/>
      <span className="cm-ghost display">2026<br/>/27</span>
      <svg className="cm-pattern"><defs><pattern id="cm-stars" width="64" height="64" patternUnits="userSpaceOnUse"><path d={star} transform="translate(16 16) scale(.32)" fill="none" stroke="currentColor" strokeWidth="3"/></pattern></defs><rect width="100%" height="100%" fill="url(#cm-stars)"/></svg>
    </div>
    <div className="wrap cm-grid">
      <div className="cm-copy">
        <p className="eyebrow cm-eyebrow"><span/>The 2026/27 committee</p>
        <h1 className="display cm-title" id="cm-title"><span className="cm-line"><span>MEET THE</span></span><span className="cm-line"><span className="red">COMMITTEE</span></span></h1>
        <p className="cm-lede">The students who run ULISOC this year. Swipe through, put names to faces, and say salaam when you see them on campus.</p>
        <div className="cm-hint" aria-hidden="true"><span className="cm-hand">←→</span>Swipe or use the arrows</div>
      </div>
      <div className="cm-frame">
        <svg className="cm-star" viewBox="0 0 100 100" aria-hidden="true"><path d={star}/></svg>
        <span className="cm-stack s1" aria-hidden="true"/>
        <span className="cm-stack s2" aria-hidden="true"/>
        <div className="cm-card">
          <i className="cm-corner tl"/><i className="cm-corner tr"/><i className="cm-corner bl"/><i className="cm-corner br"/>
          <CommitteeCarousel/>
        </div>
      </div>
    </div>
  </section>

</div></SiteFrame>}
