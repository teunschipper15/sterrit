// Maakt het agendabestand /sterrit.ics van de volgende editie (komt uit src/config.ts).
import type { APIRoute } from 'astro';
import { contact, site, volgendeEditie } from '../config';
import { nederlandseTijd } from '../utils';

const tekst = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const tijdstip = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

// Regels langer dan 75 tekens moeten volgens de standaard worden afgebroken
const vouw = (regel: string) => {
  const delen = [regel.slice(0, 75)];
  for (let i = 75; i < regel.length; i += 74) delen.push(` ${regel.slice(i, i + 74)}`);
  return delen.join('\r\n');
};

export const GET: APIRoute = () => {
  const regels = ['BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${site.naam}//NL`, 'CALSCALE:GREGORIAN'];

  if (volgendeEditie.bekend) {
    const start = nederlandseTijd(volgendeEditie.datum, volgendeEditie.starttijd);
    const einde = new Date(start.getTime() + volgendeEditie.duurUren * 3_600_000);
    const jaar = volgendeEditie.datum.slice(0, 4);
    regels.push(
      'BEGIN:VEVENT',
      `UID:sterrit-${jaar}@sterritsibculo.nl`,
      `DTSTAMP:${tijdstip(new Date())}`,
      `DTSTART:${tijdstip(start)}`,
      `DTEND:${tijdstip(einde)}`,
      `SUMMARY:${tekst(`${site.naam} ${jaar}`)}`,
      `LOCATION:${tekst(`${volgendeEditie.locatie}, ${volgendeEditie.adres}`)}`,
      `DESCRIPTION:${tekst(`Puzzeltocht met de auto. Start en finish bij ${volgendeEditie.locatie}. Vragen? ${contact.email}`)}`,
      'END:VEVENT',
    );
  }
  regels.push('END:VCALENDAR');

  return new Response(regels.map(vouw).join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
