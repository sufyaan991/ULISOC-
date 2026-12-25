import type {Metadata} from "next";
import {SiteFrame} from "@/components/site-frame";
import {PrayerDashboard} from "@/components/prayer-dashboard";
import {PrayerHero} from "@/components/prayer/prayer-hero";
import {JummahSection} from "@/components/prayer/jummah-section";
import {PrayerGuide} from "@/components/prayer/prayer-guide";
import {databaseFeaturesEnabled} from "@/lib/features";
import type {JummahSchedule} from "@/lib/jummah";
import {currentLondonMonth,getPrayerTimetable} from "@/lib/prayer-times";

export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Prayer times | Leicester ISoc",description:"Today's prayer times in Leicester, Jumu'ah on campus, the monthly timetable and where to pray at the University of Leicester."};

async function loadJummah():Promise<JummahSchedule|null>{
  if(!databaseFeaturesEnabled)return null;
  try{const {getCurrentJummah}=await import("@/lib/jummah");return await getCurrentJummah()}catch{return null}
}

export default async function Prayer(){
  const {year,month}=currentLondonMonth();
  // Disabled Dec 2026: using hardcoded timetable
  // const [timetable,jummah]=await Promise.all([getPrayerTimetable(year,month).catch(()=>null),loadJummah()]);
  const timetable=getPrayerTimetable(year,month);
  const jummah=await loadJummah();
  return <SiteFrame active="prayer" flush><PrayerDashboard timetable={timetable} hero={<PrayerHero schedule={jummah}/>} jummah={<JummahSection schedule={jummah}/>} after={<PrayerGuide/>}/></SiteFrame>;
}
