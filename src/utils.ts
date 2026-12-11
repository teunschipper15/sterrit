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
