const title = "Prince Adekunle Alowoeshin — 50th Birthday";
const location = "Shaftesbury Room, 59-63 Botanic Avenue, Belfast";
const google = `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: title, dates: "20270516T090000Z/20270516T090000Z", location, details: "Owambe Style: Royal Blue and Gold. Starts at 10am Belfast time. End time to be confirmed." })}`;

export default function CalendarLinks() {
  return <div className="flex flex-wrap gap-3 text-sm font-bold"><a href={google} target="_blank" rel="noreferrer" className="rounded-full border border-gold/60 px-4 py-2 text-accent hover:bg-gold/10">Google Calendar</a><a href="/calendar" download="prince-adekunle-celebration.ics" className="rounded-full border border-line px-4 py-2 hover:bg-party-sky/40">Apple / Outlook calendar</a></div>;
}
