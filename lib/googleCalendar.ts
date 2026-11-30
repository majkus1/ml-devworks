import { google } from "googleapis";

/**
 * Kalendarz Google jako jedyne źródło prawdy dla rezerwacji konsultacji:
 * zajętość (freebusy) obejmuje i rezerwacje ze strony, i Twoje własne wydarzenia.
 */
function getCalendar() {
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!calendarId || !serviceAccountEmail || !privateKey) {
    throw new Error("Missing Google Calendar configuration");
  }

  const auth = new google.auth.JWT({
    email: serviceAccountEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/calendar", "https://www.googleapis.com/auth/calendar.events"],
  });

  return { calendar: google.calendar({ version: "v3", auth }), calendarId };
}

/** Zajęte przedziały w kalendarzu między timeMin a timeMax. */
export async function getBusyIntervals(timeMin: Date, timeMax: Date): Promise<{ start: Date; end: Date }[]> {
  const { calendar, calendarId } = getCalendar();
  const response = await calendar.freebusy.query({
    requestBody: { timeMin: timeMin.toISOString(), timeMax: timeMax.toISOString(), items: [{ id: calendarId }] },
  });
  const entry = response.data.calendars?.[calendarId];
  if (!entry || entry.errors?.length) {
    throw new Error(`Free/busy unavailable: ${JSON.stringify(entry?.errors ?? "no calendar")}`);
  }
  return (entry.busy ?? []).map((b) => ({ start: new Date(b.start!), end: new Date(b.end!) }));
}

/** Tworzy wydarzenie w kalendarzu. Uczestnik w opisie (konto serwisowe nie zaprasza bez delegacji domeny). */
export async function createCalendarEvent(
  summary: string,
  description: string,
  startTime: Date,
  endTime: Date,
  attendeeEmail: string,
): Promise<{ eventId: string }> {
  const { calendar, calendarId } = getCalendar();

  try {
    const response = await calendar.events.insert({
      calendarId,
      requestBody: {
        summary,
        description: `${description}\n\nEmail uczestnika: ${attendeeEmail}`,
        start: { dateTime: startTime.toISOString(), timeZone: "Europe/Warsaw" },
        end: { dateTime: endTime.toISOString(), timeZone: "Europe/Warsaw" },
        reminders: {
          useDefault: false,
          overrides: [
            { method: "email", minutes: 24 * 60 },
            { method: "popup", minutes: 15 },
          ],
        },
      },
    });
    return { eventId: response.data.id! };
  } catch (error) {
    console.error("Error creating calendar event:", error);
    throw new Error("Failed to create calendar event");
  }
}
