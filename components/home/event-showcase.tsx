import {EventDevices} from "@/components/home/event-devices";
import {eventShowcaseStyles} from "@/components/home/event-showcase-styles";

export function EventShowcase(){return <section className="ev" id="week" aria-labelledby="ev-title">
  <style>{eventShowcaseStyles}</style>
  <div className="wrap ev-grid">
    <div className="ev-head" data-reveal>
      <p className="eyebrow">Events</p>
      <h2 className="display section-title" id="ev-title">WHAT WE<br/><span className="red">GET UP TO.</span></h2>
      <p>Jumu&apos;ah, iftars, circles, henna stalls, Charity Week. This is what it looks like when ULISOC gets together.</p>
    </div>
    <EventDevices/>
  </div>
</section>}
