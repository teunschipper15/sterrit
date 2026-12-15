// =====================================================================
// ALGEMENE INSTELLINGEN – pas deze aan op één plek
// =====================================================================

export const site = {
  naam: 'Sterrit Sibculo',
  type: 'Puzzeltocht met de auto', // verschijnt in de titel van de homepage
  beschrijving:
    'De Sterrit Sibculo is een jaarlijkse puzzeltocht met de auto: cryptische routeomschrijvingen, vragen onderweg en opdrachten bij de posten. Start en finish in de kantine van SVV\'56.',
};

export const volgendeEditie = {
  // Formaat: JJJJ-MM-DD. Tip: zet `bekend` op false zolang de datum nog niet vaststaat.
  bekend: true,
  datum: '2027-03-29',
  starttijd: '10:30 - 12:30 uur', // starten kan binnen dit tijdvak; de afteller en agenda gebruiken de eerste tijd
  locatie: "Kantine SVV'56",
  adres: 'Gemeenteweg 8, Sibculo',
  duurUren: 5, // hoe lang het evenement in de agenda staat (start t/m prijsuitreiking)
  kosten: '€5 per persoon',
  kostenKinderen: 'kinderen €2,50', // leeg laten ('') om weg te laten
};

export const contact = {
  email: 'sterritsibculo@gmail.com',
  organisatie: "Organisatie Sterrit Sibculo",
};

// Laat een social-link leeg ('') om hem te verbergen.
export const socials = {
  facebook: 'https://www.facebook.com/sterritsibculo',
  instagram: 'https://www.instagram.com/sterrit.sibculo/',
};

// Contactformulier: zie README → "Formulier koppelen".
// Berichten gaan via Web3Forms (gratis) naar het e-mailadres waaraan de toegangssleutel is gekoppeld.
// De sleutel is niet geheim: hij mag in de formuliercode staan.
export const formulierActionUrl = 'https://api.web3forms.com/submit';
export const formulierSleutel = 'c637ba57-d844-4d50-bfcc-7a74077ddf6d';

export const navigatie = [
  { label: 'Home', href: '/' },
  { label: 'Over de Sterrit', href: '/over' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Archief', href: '/archief' },
  { label: "Foto's", href: '/fotos' },
  { label: 'Contact', href: '/contact' },
];
