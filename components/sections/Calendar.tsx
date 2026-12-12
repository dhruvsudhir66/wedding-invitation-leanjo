'use client';
import { CalendarDays, Download } from 'lucide-react';

export function Calendar({ title, date, description }: { title: string; date: string; description: string }) {
  const parsedDate = new Date(date);
  const validDate = !Number.isNaN(parsedDate.getTime());
  const day = validDate ? parsedDate.toLocaleDateString('en-IN', { day: '2-digit', timeZone: 'Asia/Kolkata' }) : '--';
  const month = validDate ? parsedDate.toLocaleDateString('en-IN', { month: 'long', timeZone: 'Asia/Kolkata' }).toUpperCase() : 'DATE';
  const weekdayYear = validDate ? parsedDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).toUpperCase() : 'TO BE ANNOUNCED';

  const addToCalendar = () => {
    if (!validDate) return;
    const start = new Date(date);
    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
    const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const escapeText = (s: string) => s.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//EverAfter//Wedding Invitation//EN', 'BEGIN:VEVENT', `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, `SUMMARY:${escapeText(title)}`, `DESCRIPTION:${escapeText(description)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wedding-date.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="calendar-section" aria-label="Add the wedding date to your calendar">
      <div className="calendar-card">
        <div className="calendar-copy">
          <span className="eyebrow">KEEP THE DATE CLOSE</span>
          <h2>Save it in your <em>calendar.</em></h2>
          <p>We would love to have you with us. Add the date so you can celebrate every moment with us.</p>
          <button className="calendar-button" onClick={addToCalendar} disabled={!validDate}>
            <CalendarDays size={16} /> ADD TO CALENDAR <Download size={14} />
          </button>
        </div>
        <div className="calendar-date" aria-label={`${month} ${day}, ${weekdayYear}`}>
          <span>{month}</span>
          <strong>{day}</strong>
          <i>{weekdayYear}</i>
          <div className="calendar-rule" />
          <small>THE WEDDING DAY</small>
        </div>
      </div>
    </section>
  );
}
