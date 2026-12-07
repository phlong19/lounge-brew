import { NextResponse } from "next/server";
import { apiFailure, requireStaff } from "@/lib/server/admin-api";
import { getPublicEventSchedule } from "@/lib/server/event-extras";
import { privateReservationHeaders } from "@/lib/server/reservations";

const pageSize = 12;

export async function GET(request: Request) {
  try {
    await requireStaff(request);
    const requestedPage = Number(new URL(request.url).searchParams.get("page"));
    const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
    const schedule = await getPublicEventSchedule();
    const start = (page - 1) * pageSize;
    const items = schedule.slice(start, start + pageSize).map(({ event }) => ({
      id: event.public_id ?? event.id,
      performer: event.performer_name,
      date: event.event_date,
    }));
    return NextResponse.json(
      { items, nextPage: start + items.length < schedule.length ? page + 1 : null },
      { headers: privateReservationHeaders() },
    );
  } catch (error) {
    return apiFailure(error);
  }
}
