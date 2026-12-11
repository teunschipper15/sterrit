// =====================================================================
// ALGEMENE INSTELLINGEN – pas deze aan op één plek
// Alles met "PLACEHOLDER" moet je nog vervangen door echte gegevens.
// =====================================================================

export const site = {
  naam: 'Sterrit Sibculo',
  slogan: 'Puzzelen, rijden en lachen – één dag lang!', // PLACEHOLDER
  beschrijving:
    'De Sterrit Sibculo is een jaarlijkse puzzeltocht met de auto: cryptische routeomschrijvingen, vragen onderweg en opdrachten bij de posten. Start en finish in de kantine van SVV\'56.',
};

export const volgendeEditie = {
  // Formaat: JJJJ-MM-DD. Tip: zet `bekend` op false zolang de datum nog niet vaststaat.
  bekend: true,
  datum: '2027-06-12', // PLACEHOLDER
  starttijd: '13:00 uur', // PLACEHOLDER
  inschrijvenVanaf: '12:30 uur', // PLACEHOLDER
  locatie: "Kantine SVV'56",
  adres: 'Sportparkweg 1, Sibculo', // PLACEHOLDER: controleer het adres
  kosten: '€ 15 per auto', // PLACEHOLDER
};

export const contact = {
  email: 'info@sterritsibculo.nl', // PLACEHOLDER
  telefoon: '06 12 34 56 78', // PLACEHOLDER
  organisatie: "Organisatie Sterrit Sibculo i.s.m. SVV'56",
};

// Laat een social-link leeg ('') om hem te verbergen.
export const socials = {
  facebook: 'https://www.facebook.com/', // PLACEHOLDER
  instagram: 'https://www.instagram.com/', // PLACEHOLDER
};

// Aanmeldformulier: zie README → "Formulier koppelen".
// Bij Formspree krijg je een URL als https://formspree.io/f/abcdwxyz
export const formulierActionUrl = 'https://formspree.io/f/JOUW-FORM-ID'; // PLACEHOLDER

export const navigatie = [
  { label: 'Home', href: '/' },
  { label: 'Over de Sterrit', href: '/over' },
  { label: 'Archief', href: '/archief' },
  { label: 'Aanmelden & contact', href: '/contact' },
];
