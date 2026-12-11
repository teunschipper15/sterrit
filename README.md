# Sterrit Sibculo – website

De website van de **Sterrit Sibculo**: een jaarlijkse puzzeltocht met de auto, met cryptische
routeomschrijvingen, vragen onderweg en opdrachten bij de posten. Start en finish zijn in de
kantine van SVV'56 in Sibculo.

De site is gebouwd met [Astro](https://astro.build) als **statische site**. Er is dus geen server en
geen database nodig, en hosten op GitHub Pages is gratis.

---

## Mappenstructuur

```
sterritsite/
├─ .github/workflows/deploy.yml  → publiceert automatisch naar GitHub Pages
├─ public/                       → wordt ongewijzigd gekopieerd
│  ├─ boekjes/                   → routeboekjes (PDF)
│  ├─ favicon.png                → icoontje in het browsertabblad
│  └─ og-image.jpg               → plaatje als je een link deelt (WhatsApp/Facebook)
├─ src/
│  ├─ assets/
│  │  ├─ logo.png                → het logo
│  │  └─ edities/<jaar>/         → foto's per editie (worden automatisch geoptimaliseerd)
│  ├─ components/                → herbruikbare bouwstenen (header, footer, kaart, podium, galerij)
│  ├─ content/edities/           → één Markdown-bestand per editie (2024.md, …)
│  ├─ layouts/BaseLayout.astro   → gemeenschappelijke HTML + SEO-tags
│  ├─ pages/                     → elke file = een pagina/URL
│  ├─ styles/global.css          → kleuren (CSS-variabelen) en basisstijl
│  ├─ config.ts                  → ALGEMENE INSTELLINGEN (naam, datum, contact, socials)
│  ├─ content.config.ts          → schema: welke velden een editie heeft
│  ├─ edities.ts                 → edities ophalen en sorteren
│  └─ utils.ts                   → hulpfuncties (links, datums)
└─ astro.config.mjs              → Astro-instellingen (site-URL, base, sitemap)
```

## Installeren en lokaal draaien

Je hebt [Node.js](https://nodejs.org) **versie 22.23 of hoger** nodig (de LTS-versie 24 is aanbevolen).

```bash
npm install      # eenmalig: alle pakketten installeren
npm run dev      # ontwikkelserver starten → http://localhost:4321/sterritsite/
npm run build    # controleren (TypeScript) en de site bouwen in de map dist/
npm run preview  # de gebouwde site lokaal bekijken
```

Tijdens `npm run dev` worden wijzigingen direct zichtbaar in de browser.

---

## Stappenplan: nieuwe editie toevoegen

Voorbeeld voor de editie van **2025**:

1. **Foto's klaarzetten**
   Maak de map `src/assets/edities/2025/` en zet daar de (verkleinde, zie hieronder) foto's in,
   bijv. `omslag.jpg`, `foto-01.jpg`, `foto-02.jpg`, …
2. **Markdown-bestand kopiëren**
   Kopieer `src/content/edities/2024.md` naar `src/content/edities/2025.md`.
   De bestandsnaam bepaalt de URL: `/archief/2025`.
3. **Velden invullen** (bovenaan, tussen de `---`):
   | Veld        | Uitleg                                                           |
   | ----------- | ---------------------------------------------------------------- |
   | `jaar`      | `2025`                                                           |
   | `datum`     | `2025-06-14` (formaat JJJJ-MM-DD)                                |
   | `thema`     | optioneel, bijv. `Onder water`                                   |
   | `omslag`    | `../../assets/edities/2025/omslag.jpg`                           |
   | `omslagAlt` | optioneel: korte beschrijving van de omslagfoto                  |
   | `uitslag`   | lijst met `{ plaats: 1, team: Teamnaam, punten: 180 }`           |
   | `fotos`     | lijst met `- src: ../../assets/edities/2025/foto-01.jpg` + `alt` |
   | `boekje`    | optioneel: `boekjes/2025-routeboekje.pdf`                        |
   | `albumUrl`  | optioneel: link naar extern fotoalbum (Google Foto's e.d.)       |
   | `concept`   | `true` zolang je er nog mee bezig bent                           |
4. **Verslag schrijven** onder de tweede `---` (gewone Markdown: `**vet**`, `*schuin*`, `## kopje`).
5. **Routeboekje** (optioneel): zet de PDF in `public/boekjes/` en vul het pad in bij `boekje`.
6. **Controleren**: `npm run dev` en kijk op `/archief/2025`. Conceptedities zie je alleen lokaal
   (met het label "Concept"), nooit op de echte site.
7. **Publiceren**: zet `concept: false`, commit en push naar `main`. De site wordt automatisch bijgewerkt.

> Maak je een fout in een veld (bijv. tekst waar een getal hoort, of een foto die niet bestaat),
> dan stopt `npm run build` met een melding welk veld in welk bestand niet klopt.

### Tips voor foto's

- Kies per editie **20–40 foto's**: de mooiste momenten, niet alles. Zet de rest in een extern
  album en vul `albumUrl` in.
- **Verklein foto's vooraf** tot ongeveer **2000 pixels breed** en **max. 500 kB** per foto
  (bijv. met [Squoosh](https://squoosh.app) of de batchfunctie van IrfanView).
  Astro maakt er daarna zelf WebP-versies in de juiste maten van.
- **Geen enorme bestanden in de repo**: telefoonfoto's van 5–10 MB maken de repository traag en
  GitHub heeft limieten. Houd originelen buiten de projectmap (de map `originelen/` wordt
  sowieso genegeerd door git).
- Geef foto's een korte `alt`-tekst ("Team De Kaartlezers bij de post bij de kerk"): handig
  voor mensen met een schermlezer en voor zoekmachines.

---

## Formulier koppelen

Een statische site kan zelf geen formulieren verwerken. Daarom gebruik je een externe dienst.

**FormSubmit.co (huidige keuze, gratis, geen account nodig)**

- Elke aanmelding komt als e-mail (met een tabel van alle velden) binnen op `contact.email`
  uit `src/config.ts`.
- De inzender krijgt automatisch een bevestigingsmail met zijn/haar gegevens, de datum, de
  locatie en de kosten. De tekst staat bovenaan `src/pages/contact.astro` (`bevestiging`).
- Na het versturen komt de bezoeker op de pagina `/bedankt`.

Eenmalig activeren:

1. Zet de site online en doe een testaanmelding.
2. FormSubmit stuurt een activatiemail naar `contact.email`: klik op de link.
3. Doe nog een testaanmelding; nu komt de aanmelding binnen en krijgt de inzender een bevestiging.
4. (Optioneel) FormSubmit mailt je ook een geheime code. Zet in `src/config.ts`
   `formulierActionUrl = 'https://formsubmit.co/<code>'`, dan staat je e-mailadres niet in de broncode.

Het formulier heeft een onzichtbare spamval (`_honey`).

**Netlify Forms** (alleen als je op Netlify host): zie het commentaar in `src/pages/contact.astro`.

---

## Publiceren op GitHub Pages

1. Maak op GitHub een nieuwe repository, bijv. `sterritsite`.
2. Pas in `astro.config.mjs` aan:
   - `site: 'https://<jouw-gebruikersnaam>.github.io'`
   - `base: '/<naam-van-de-repository>'`
3. Koppel en push (eenmalig):
   ```bash
   git remote add origin https://github.com/<gebruikersnaam>/sterritsite.git
   git push -u origin main
   ```
4. Ga op GitHub naar **Settings → Pages** en kies bij **Source**: **GitHub Actions**.
5. Bij elke push naar `main` bouwt en publiceert de workflow de site (zie het tabblad **Actions**).
   Na een paar minuten staat de site op `https://<gebruikersnaam>.github.io/sterritsite/`.

### Later een eigen domein koppelen (bijv. sterritsibculo.nl)

1. In `astro.config.mjs`: `site: 'https://sterritsibculo.nl'` en **verwijder** de `base`-regel.
2. Maak het bestand `public/CNAME` met als enige regel: `sterritsibculo.nl`
3. Bij je domeinprovider (DNS):
   - voor `sterritsibculo.nl`: vier **A-records** naar `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153` en `185.199.111.153`
   - voor `www.sterritsibculo.nl`: een **CNAME-record** naar `<gebruikersnaam>.github.io`
4. Op GitHub: **Settings → Pages → Custom domain** invullen en (na een tijdje) **Enforce HTTPS** aanzetten.

Controleer de actuele IP-adressen in de
[GitHub-documentatie](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).

---

## AVG en privacy

De Sterrit gaat over mensen, dus ook over persoonsgegevens. Een paar aandachtspunten:

- **Toestemming voor foto's**: vermeld bij de aanmelding (en op de dag zelf) dat er foto's worden
  gemaakt die op de website komen. Geef mensen de mogelijkheid om bezwaar te maken en
  **verwijder een foto direct** als iemand daarom vraagt.
- **Teamnamen en namen**: publiceer bij voorkeur alleen teamnamen, geen volledige namen van
  deelnemers. Vraag toestemming als je wel namen noemt.
- **Kinderen**: wees extra voorzichtig. Voor kinderen onder de 16 is toestemming van een ouder of
  verzorger nodig. Kies liever groepsfoto's of foto's van achteren, en noem nooit namen van kinderen.
- **Aanmeldgegevens** (e-mail, telefoon) gebruik je alleen voor de organisatie van de Sterrit.
  Verwijder ze na afloop als je ze niet meer nodig hebt, en deel ze niet met anderen.
- Overweeg een korte **privacyverklaring** op de site (bijvoorbeeld onder de FAQ of in de footer).

---

## Placeholders die je nog moet vervangen

| Wat                                     | Waar                                                    |
| --------------------------------------- | ------------------------------------------------------- |
| GitHub-gebruikersnaam (`site`) + `base` | `astro.config.mjs`                                      |
| Slogan                                  | `src/config.ts` → `site.slogan`                         |
| Datum, starttijd, kosten volgende editie | `src/config.ts` → `volgendeEditie`                      |
| Adres van de kantine van SVV'56         | `src/config.ts` → `volgendeEditie.adres`                |
| Contactmail en telefoonnummer           | `src/config.ts` → `contact`                             |
| Links naar Facebook / Instagram         | `src/config.ts` → `socials` (leeg = verborgen)          |
| Formspree-URL                           | `src/config.ts` → `formulierActionUrl`                  |
| Deelafbeelding (1200×630)               | `public/og-image.jpg`                                   |
| Uitleg, regels, meenemen, FAQ           | `src/pages/over.astro`                                  |
| Voorbeeld-edities 2022–2024             | `src/content/edities/*.md`                              |
| Placeholderfoto's                       | `src/assets/edities/<jaar>/`                            |
| Placeholder-routeboekje                 | `public/boekjes/2024-routeboekje.pdf`                   |

Tip: zoek in VS Code op `PLACEHOLDER` (Ctrl+Shift+F) om alles snel te vinden.

### Kleuren aanpassen

Alle kleuren staan bovenaan `src/styles/global.css`. Let bij het aanpassen op voldoende
**contrast** (bijv. met de [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)):
gewone tekst minimaal 4,5:1. Daarom staat er donkere tekst op oranje vlakken, en wordt voor oranje
tekst op wit een donkerdere tint (`--kleur-oranje-donker`) gebruikt.
