export interface CalendarEventInput {
  uid: string;
  dateIso: string; // YYYY-MM-DD (all-day civil event)
  summary: string;
  description?: string;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function toIcsDate(dateIso: string): string {
  return dateIso.replace(/-/g, '');
}

/**
 * Generates an RFC 5545 compliant .ics file compatible with iOS Calendar,
 * Google Calendar, and Outlook using all-day civil dates.
 */
export function buildIcsCalendar(events: CalendarEventInput[], calendarName = 'Bushra Health'): string {
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bushra Health Platform//Oman//AR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(calendarName)}`,
  ];

  for (const ev of events) {
    const start = toIcsDate(ev.dateIso);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${escapeIcsText(ev.uid)}@bushra.local`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `SUMMARY:${escapeIcsText(ev.summary)}`,
      ...(ev.description ? [`DESCRIPTION:${escapeIcsText(ev.description)}`] : []),
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');
  return `${lines.join('\r\n')}\r\n`;
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
