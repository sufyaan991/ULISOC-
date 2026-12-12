import {SiteFrame} from "@/components/site-frame";
import {LinksHub} from "@/components/contact/links-hub";
import {contactStyles} from "@/components/contact/contact-styles";

export default function Contact(){return <SiteFrame active="contact" flush><div className="ct">
  <style>{contactStyles}</style>
  <header className="ct-hero">
    <div className="ct-hero-bg" aria-hidden="true"><span className="ct-orb"/><span className="ct-grid"/></div>
    <div className="wrap">
      <p className="eyebrow ct-crumb">ULISOC <span>/</span> Contact &amp; links</p>
      <h1 className="display ct-title"><span className="ct-l"><span>EVERY LINK.</span></span><span className="ct-l"><span className="red">ONE PAGE.</span></span></h1>
      <p className="ct-lede">Join a team, volunteer for Ramadan, find the group chats or just message us. Bookmark this instead of digging through our story highlights.</p>
      <nav className="ct-jump" aria-label="Jump to">
        <a href="#involved">Get involved</a><a href="#updated">Stay updated</a><a href="#join">Join &amp; support</a><a href="#help">On campus &amp; help</a>
      </nav>
    </div>
  </header>
  <div className="wrap"><LinksHub/></div>
</div></SiteFrame>}
