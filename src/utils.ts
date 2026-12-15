/**
 * Maakt een interne link die rekening houdt met de `base` uit astro.config.mjs.
 * Voorbeeld met base '/sterritsite':  url('/archief')  →  '/sterritsite/archief'
 * Gebruik dit voor ALLE interne links en bestanden uit /public.
 */
export function url(pad: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let schoon = pad.startsWith('/') ? pad : `/${pad}`;
  // Pagina's krijgen een "/" aan het eind (zo serveert GitHub Pages ze zonder omleiding).
  // Bestanden zoals /favicon.png of /boekjes/x.pdf niet.
  const laatsteDeel = schoon.split('/').pop() ?? '';
  if (!schoon.endsWith('/') && !laatsteDeel.includes('.')) schoon += '/';
  return `${base}${schoon}`;
}

/** Datum in het Nederlands, bijv. "zaterdag 12 juni 2027". */
export function formatDatum(datum: Date | string, metDag = true): string {
  const d = typeof datum === 'string' ? new Date(`${datum}T12:00:00`) : datum;
  return new Intl.DateTimeFormat('nl-NL', {
    weekday: metDag ? 'long' : undefined,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Amsterdam',
  }).format(d);
}

/** Dag van de maand van de laatste zondag in een maand (maand: 0 = januari). */
function laatsteZondag(jaar: number, maand: number): number {
  const laatste = new Date(Date.UTC(jaar, maand + 1, 0));
  return laatste.getUTCDate() - laatste.getUTCDay();
}

/**
 * Zet een datum ("2027-03-29") en tijd ("11:00 uur") in Nederlandse tijd om naar een echt
 * tijdstip. Houdt rekening met zomer- en wintertijd. Zonder leesbare tijd wordt het 00:00.
 */
export function nederlandseTijd(datum: string, tijd = ''): Date {
  const [jaar, maand, dag] = datum.split('-').map(Number);
  const delen = tijd.match(/(\d{1,2}):(\d{2})/);
  const uur = delen ? Number(delen[1]) : 0;
  const minuut = delen ? Number(delen[2]) : 0;

  const alsUtc = Date.UTC(jaar, maand - 1, dag, uur, minuut);
  const zomerStart = Date.UTC(jaar, 2, laatsteZondag(jaar, 2), 1); // 01:00 UTC
  const zomerEind = Date.UTC(jaar, 9, laatsteZondag(jaar, 9), 1);
  const zomertijd = alsUtc - 2 * 3_600_000 >= zomerStart && alsUtc - 2 * 3_600_000 < zomerEind;
  return new Date(alsUtc - (zomertijd ? 2 : 1) * 3_600_000);
}

/** Link naar Google Maps voor een adres (opent ook de route-app op een telefoon). */
export function routeUrl(adres: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adres)}`;
}
