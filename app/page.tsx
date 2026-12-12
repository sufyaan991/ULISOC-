import {SiteFrame} from "@/components/site-frame";
import {Hero} from "@/components/home/hero";
import {JoinPanels,Marquee,WeekByWeek} from "@/components/home/home-sections";
import {homeStyles} from "@/components/home/home-styles";
import {RamadanAppeal} from "@/components/home/ramadan-appeal";
import {PrayerDashboard} from "@/components/prayer-dashboard";
import {currentLondonMonth,getPrayerTimetable} from "@/lib/prayer-times";

export const dynamic="force-dynamic";

export default async function Home(){const {year,month}=currentLondonMonth();const timetable=await getPrayerTimetable(year,month).catch(()=>null);return <SiteFrame active="home" flush><div className="home"><style>{homeStyles}</style><Hero/><Marquee/><RamadanAppeal/><PrayerDashboard timetable={timetable} compact/><WeekByWeek/><JoinPanels/></div></SiteFrame>}
