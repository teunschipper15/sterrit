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
  starttijd: '10:30 - 12:30 uur', // starten kan binnen dit tijdvak; de afteller en agenda gebruiken de eerste tijd
  locatie: "Kantine SVV'56",
  adres: 'Gemeenteweg 8, Sibculo',
  duurUren: 5, // hoe lang het evenement in de agenda staat (start t/m prijsuitreiking)
  kosten: '€5 per persoon',
  kostenKinderen: 'kinderen €2,50', // leeg laten ('') om weg te laten
};

export const contact = {
  email: 'sterritsibculo@gmail.com', // PLACEHOLDER
  organisatie: "Organisatie Sterrit Sibculo",
};

// Laat een social-link leeg ('') om hem te verbergen.
export const socials = {
  facebook: 'https://www.facebook.com/sterritsibculo', // PLACEHOLDER
  instagram: 'https://www.instagram.com/sterrit.sibculo/', // PLACEHOLDER
};

// Contactformulier: zie README → "Formulier koppelen".
// Berichten gaan via FormSubmit.co naar contact.email; de afzender krijgt automatisch een bevestiging.
// Na activatie kun je het e-mailadres vervangen door de geheime code die FormSubmit je mailt,
// bijv. 'https://formsubmit.co/a1b2c3d4e5f6...' (dan staat je adres niet in de broncode).
export const formulierActionUrl = `https://formsubmit.co/${contact.email}`;

export const navigatie = [
  { label: 'Home', href: '/' },
  { label: 'Over de Sterrit', href: '/over' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Archief', href: '/archief' },
  { label: "Foto's", href: '/fotos' },
  { label: 'Contact', href: '/contact' },
];
