import { currentLondonMonth, getPrayerTimetable, TIMETABLE_COMING_SOON } from "@/lib/prayer-times";

export const dynamic = "force-dynamic";

// GET /api/prayer-times            → this month (UK time)
// GET /api/prayer-times?month=2026-11 → a specific month
export async function GET(request: Request) {
  const requested = new URL(request.url).searchParams.get("month")?.match(/^(\d{4})-(0[1-9]|1[0-2])$/);
  const { year, month } = requested ? { year: Number(requested[1]), month: Number(requested[2]) } : currentLondonMonth();
  // Disabled Dec 2026: using hardcoded timetable
  // const timetable = await getPrayerTimetable(year, month);
  const timetable = getPrayerTimetable(year, month);
  if (!timetable) {
    return Response.json({ error: TIMETABLE_COMING_SOON }, { status: 404, headers: { "cache-control": "no-store" } });
  }
  // Not cached, so one month's times are never served in the next.
  return Response.json(timetable, { headers: { "cache-control": "no-store" } });
}
