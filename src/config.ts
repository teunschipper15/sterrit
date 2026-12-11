// =====================================================================
// ALGEMENE INSTELLINGEN – pas deze aan op één plek
// Alles met "PLACEHOLDER" moet je nog vervangen door echte gegevens.
// =====================================================================

export const site = {
  naam: 'Sterrit Sibculo',
  slogan: 'Puzzelen, rijden en lachen op tweede paasdag!', // PLACEHOLDER
  beschrijving:
    'De Sterrit Sibculo is een jaarlijkse puzzeltocht met de auto: cryptische routeomschrijvingen, vragen onderweg en opdrachten bij de posten. Start en finish in de kantine van SVV\'56.',
};

export const volgendeEditie = {
  // Formaat: JJJJ-MM-DD. Tip: zet `bekend` op false zolang de datum nog niet vaststaat.
  bekend: true,
  datum: '2027-03-29', // PLACEHOLDER
  starttijd: '11:00 uur', // PLACEHOLDER
  inschrijvenVanaf: '11:00 uur', // PLACEHOLDER
  locatie: "Kantine SVV'56",
  adres: 'Gemeentweg 8, Sibculo', // PLACEHOLDER: controleer het adres
  kosten: '€5 per persoon', // PLACEHOLDER
};

export const contact = {
  email: 'sterritsibculo@gmail.com', // PLACEHOLDER
  telefoon: '06 42 19 84 73', // PLACEHOLDER
  organisatie: "Organisatie Sterrit Sibculo",
};

// Laat een social-link leeg ('') om hem te verbergen.
export const socials = {
  facebook: 'https://www.facebook.com/sterritsibculo', // PLACEHOLDER
  instagram: 'https://www.instagram.com/sterrit.sibculo/', // PLACEHOLDER
};

// Aanmeldformulier: zie README → "Formulier koppelen".
// Aanmeldingen gaan via FormSubmit.co naar contact.email; de inzender krijgt automatisch een bevestiging.
// Na activatie kun je het e-mailadres vervangen door de geheime code die FormSubmit je mailt,
// bijv. 'https://formsubmit.co/a1b2c3d4e5f6...' (dan staat je adres niet in de broncode).
export const formulierActionUrl = `https://formsubmit.co/${contact.email}`;

export const navigatie = [
  { label: 'Home', href: '/' },
  { label: 'Over de Sterrit', href: '/over' },
  { label: 'Archief', href: '/archief' },
  { label: 'Aanmelden & contact', href: '/contact' },
];
