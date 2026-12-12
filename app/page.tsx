import {SiteFrame} from "@/components/site-frame";
import {Hero} from "@/components/home/hero";
import {JoinPanels,Marquee} from "@/components/home/home-sections";
import {homeStyles} from "@/components/home/home-styles";
import {EventShowcase} from "@/components/home/event-showcase";
import {RamadanAppeal} from "@/components/home/ramadan-appeal";
import {PrayerDashboard} from "@/components/prayer-dashboard";
import {currentLondonMonth,getPrayerTimetable} from "@/lib/prayer-times";

export const dynamic="force-dynamic";

export default async function Home(){const {year,month}=currentLondonMonth();const timetable=await getPrayerTimetable(year,month).catch(()=>null);return <SiteFrame active="home" flush><div className="home"><style>{homeStyles}</style><Hero/><Marquee/><RamadanAppeal/><PrayerDashboard timetable={timetable} compact/><EventShowcase/><JoinPanels/></div></SiteFrame>}
