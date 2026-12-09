import { WEDDING_INFO } from '../data/weddingData';

export function downloadWeddingIcs(): void {
  const startUtc = '20270514T170000Z'; // 7:00 PM Cairo (UTC+2)
  const endUtc = '20270514T220000Z';   // Midnight Cairo (UTC+2)

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//FarahAndAhmed//WeddingInvitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:farah-ahmed-20270514@wedding.local',
    'DTSTAMP:20261208T120000Z',
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${WEDDING_INFO.coupleDisplay} Wedding Celebration`,
    `LOCATION:${WEDDING_INFO.venueName} - ${WEDDING_INFO.hotelName}`,
    `DESCRIPTION:You are warmly invited to celebrate the wedding of ${WEDDING_INFO.coupleDisplay}. Date: ${WEDDING_INFO.dateEnglish}, ${WEDDING_INFO.timeEnglish}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Farah-and-Ahmed-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildWhatsAppShareUrl(): string {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const text = `You are invited to the wedding of ${WEDDING_INFO.coupleDisplay} on ${WEDDING_INFO.dateEnglish} at ${WEDDING_INFO.venueName} (${WEDDING_INFO.hotelName}, Cairo). View details & RSVP:\n${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
