import {EventDevices} from "@/components/home/event-devices";
import {eventShowcaseStyles} from "@/components/home/event-showcase-styles";

export function EventShowcase(){return <section className="hx-sec ev" id="week" aria-labelledby="ev-title">
  <style>{eventShowcaseStyles}</style>
  <div className="wrap ev-grid">
    <div className="ev-head">
      <h2 className="hx-title" id="ev-title" data-reveal><span className="hx-line"><span>What we</span></span><span className="hx-line"><span className="hx-red">get up to.</span></span></h2>
      <p data-reveal>Jumu&apos;ah, iftars, circles, henna stalls and Charity Week.</p>
    </div>
    <EventDevices/>
  </div>
</section>}
