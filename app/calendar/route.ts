export function GET() {
  const calendar = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Prince Adekunle Celebration//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT", "UID:prince-adekunle-20270516@celebration.local", "DTSTAMP:20261204T000000Z", "DTSTART:20270516T090000Z", "SUMMARY:Prince Adekunle Alowoeshin 50th Birthday", "LOCATION:Shaftesbury Room\\, 59-63 Botanic Avenue\\, Belfast", "DESCRIPTION:Owambe Style: Royal Blue and Gold. Starts at 10am Belfast time. End time to be confirmed.", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
  return new Response(calendar, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="prince-adekunle-celebration.ics"' } });
}
