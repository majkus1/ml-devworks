import { NextRequest, NextResponse } from "next/server";
import { bookingConfig, getSlotsForDate, overlapsBusy } from "@/lib/bookingConfig";
import { getBusyIntervals } from "@/lib/googleCalendar";

export const dynamic = "force-dynamic";

/** Wolne terminy w danym dniu (YYYY-MM-DD, czas polski): sloty 16:00–20:00 minus zajętość w Kalendarzu Google. */
export async function GET(request: NextRequest) {
  const dateStr = request.nextUrl.searchParams.get("date") ?? "";
  const slots = getSlotsForDate(dateStr);
  if (slots.length === 0) {
    return NextResponse.json({ date: dateStr, availableSlots: [] });
  }

  try {
    const end = new Date(slots[slots.length - 1].getTime() + bookingConfig.meetingDuration * 60_000);
    const busy = await getBusyIntervals(slots[0], end);
    const availableSlots = slots.filter((slot) => !overlapsBusy(slot, busy)).map((slot) => slot.toISOString());
    return NextResponse.json({ date: dateStr, availableSlots }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Availability check error:", error);
    return NextResponse.json({ error: "calendar_unavailable" }, { status: 503 });
  }
}
