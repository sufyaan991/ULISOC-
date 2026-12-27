import {SiteFrame} from "@/components/site-frame";
import {Hero} from "@/components/home/hero";
import {Faq} from "@/components/home/home-sections";
import {JoinCards,Welcome,WelcomeBand,WhoTurnsUp} from "@/components/home/home-friendly";
import {homeFriendlyStyles} from "@/components/home/home-friendly-styles";
import {homeWorldStyles} from "@/components/home/home-world-styles";
import {EventShowcase} from "@/components/home/event-showcase";
import {Partners} from "@/components/home/partners";
import {RamadanAppeal} from "@/components/home/ramadan-appeal";
import {PrayerDashboard} from "@/components/prayer-dashboard";
import {AyahOfTheDay} from "@/components/home/ayah-of-the-day";
import {ayahIndexFor} from "@/lib/ayat";
import {currentLondonMonth,getPrayerTimetable} from "@/lib/prayer-times";
import {JummahStrip,jummahStripStyles} from "@/components/prayer/jummah-section";
import {databaseFeaturesEnabled} from "@/lib/features";
import type {JummahSchedule} from "@/lib/jummah";

async function loadJummah():Promise<JummahSchedule|null>{
  if(!databaseFeaturesEnabled)return null;
  try{const {getCurrentJummah}=await import("@/lib/jummah");return await getCurrentJummah()}catch{return null}
}

export const dynamic="force-dynamic";

export default async function Home(){
  const {year,month}=currentLondonMonth();
  /* Disabled Dec 2026: using hardcoded timetable: const timetable=await getPrayerTimetable(year,month).catch(()=>null); */
  const timetable=getPrayerTimetable(year,month);
  const jummah=await loadJummah();
  const now=new Date();
  const ayahDate=now.toLocaleDateString("en-GB",{day:"numeric",month:"long",timeZone:"Europe/London"});
  return <SiteFrame active="home" flush>
    <div className="hx">
      <style>{homeWorldStyles+homeFriendlyStyles+jummahStripStyles}</style>
      <Hero/>
      <WelcomeBand/>
      <Welcome/>
      <Partners/>
      <RamadanAppeal/>
      <PrayerDashboard timetable={timetable} compact jummah={<JummahStrip schedule={jummah}/>}/>
      <AyahOfTheDay initial={ayahIndexFor(now)} dateLabel={ayahDate}/>
      <EventShowcase/>
      <WhoTurnsUp/>
      <Faq/>
      <JoinCards/>
    </div>
  </SiteFrame>;
}
