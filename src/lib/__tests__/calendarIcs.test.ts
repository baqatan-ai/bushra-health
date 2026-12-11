import { describe, expect, it } from 'vitest';
import { buildIcsCalendar } from '../calendarIcs';

describe('Phase 4 RFC 5545 .ics Calendar Export', () => {
  it('generates valid VCALENDAR with VEVENT entries for iOS & Google Calendar', () => {
    const ics = buildIcsCalendar(
      [
        {
          uid: 'vac-2m',
          dateIso: '2026-03-15',
          summary: 'تطعيم عمر شهرين — نوف',
          description: 'المركز الصحي',
        },
      ],
      'Bushra Reminders'
    );
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('DTSTART;VALUE=DATE:20260315');
    expect(ics).toContain('SUMMARY:تطعيم عمر شهرين — نوف');
    expect(ics).toContain('END:VCALENDAR');
  });
});
